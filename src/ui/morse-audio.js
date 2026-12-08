/**
 * Morse sound for the browser.
 *
 * - `play(pattern)` sounds a whole pattern through a Web Audio oscillator with soft attack/release
 *   ramps (no clicks) and flashes the lamp in time with it. With sound switched off, or when the
 *   browser has no Web Audio, the lamp still flashes so the lesson stays usable in silence.
 * - `keyDown()` / `keyUp()` drive a held tone for the tap pad.
 * - Audio can only start after a user gesture, so the context is created lazily from `unlock()`
 *   or the first `play()`/`keyDown()` call, which always happen inside a click or key press.
 */
import { buildTimeline, clampTone } from '../core/morse.js';

const ATTACK_S = 0.006;
const RELEASE_S = 0.008;
const TONE_GAIN = 0.32;
const LEAD_IN_MS = 60;

let sharedContext = null;

function getContext() {
  if (sharedContext) {
    if (sharedContext.state === 'suspended') sharedContext.resume?.().catch(() => {});
    return sharedContext;
  }
  const Ctor = globalThis.AudioContext ?? globalThis.webkitAudioContext;
  if (!Ctor) return null;
  try {
    sharedContext = new Ctor();
    if (sharedContext.state === 'suspended') sharedContext.resume?.().catch(() => {});
  } catch {
    sharedContext = null;
  }
  return sharedContext;
}

export function isMorseAudioSupported() {
  return Boolean(globalThis.AudioContext ?? globalThis.webkitAudioContext);
}

export function createMorseAudio({ getPrefs, onLamp = () => {} }) {
  let token = 0;
  let timers = [];
  let playing = null;
  let held = null;
  let pendingResolve = null;

  function clearTimers() {
    for (const id of timers) clearTimeout(id);
    timers = [];
  }

  function silence(nodes, ctx) {
    if (!nodes || !ctx) return;
    try {
      const now = ctx.currentTime;
      nodes.gain.gain.cancelScheduledValues(now);
      nodes.gain.gain.setTargetAtTime(0, now, 0.01);
      nodes.osc.stop(now + 0.1);
    } catch {
      /* the oscillator may already have ended */
    }
  }

  function stop() {
    token += 1;
    clearTimers();
    silence(playing, sharedContext);
    playing = null;
    onLamp(false);
    if (pendingResolve) {
      const resolve = pendingResolve;
      pendingResolve = null;
      resolve(false);
    }
  }

  function unlock() {
    if (getPrefs().sound !== false) getContext();
  }

  /** Plays (or just flashes) a pattern. Resolves `true` when it ran to the end, `false` when stopped. */
  function play(pattern) {
    stop();
    const myToken = token;
    const prefs = getPrefs();
    const segments = buildTimeline(pattern, prefs.wpm);
    if (segments.length === 0) return Promise.resolve(true);

    const ctx = prefs.sound !== false ? getContext() : null;
    if (ctx) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = clampTone(prefs.tone);
      gain.gain.value = 0;
      osc.connect(gain);
      gain.connect(ctx.destination);
      const start = ctx.currentTime + LEAD_IN_MS / 1000;
      let at = start;
      for (const segment of segments) {
        const length = segment.ms / 1000;
        if (segment.on) {
          gain.gain.setValueAtTime(0, at);
          gain.gain.linearRampToValueAtTime(TONE_GAIN, at + ATTACK_S);
          gain.gain.setValueAtTime(TONE_GAIN, at + length - RELEASE_S);
          gain.gain.linearRampToValueAtTime(0, at + length);
        }
        at += length;
      }
      osc.start(Math.max(0, start - 0.01));
      osc.stop(at + 0.05);
      playing = { osc, gain };
    }

    return new Promise((resolve) => {
      pendingResolve = resolve;
      let offset = ctx ? LEAD_IN_MS : 0;
      for (const segment of segments) {
        if (segment.on) {
          timers.push(
            setTimeout(() => {
              if (myToken === token) onLamp(true);
            }, offset),
          );
          timers.push(
            setTimeout(() => {
              if (myToken === token) onLamp(false);
            }, offset + segment.ms),
          );
        }
        offset += segment.ms;
      }
      timers.push(
        setTimeout(() => {
          if (myToken !== token) return;
          playing = null;
          pendingResolve = null;
          resolve(true);
        }, offset + 40),
      );
    });
  }

  function releaseKeyTone(immediate = false) {
    const nodes = held;
    held = null;
    if (!nodes || !sharedContext) return;
    try {
      const now = sharedContext.currentTime;
      const release = immediate ? 0.002 : RELEASE_S;
      nodes.gain.gain.cancelScheduledValues(now);
      nodes.gain.gain.setValueAtTime(nodes.gain.gain.value, now);
      nodes.gain.gain.linearRampToValueAtTime(0, now + release);
      nodes.osc.stop(now + release + 0.02);
    } catch {
      /* already stopped */
    }
  }

  /** Starts a held tone (and lights the lamp) while the learner presses the key. */
  function keyDown() {
    stop();
    onLamp(true);
    if (getPrefs().sound === false) return;
    const ctx = getContext();
    if (!ctx) return;
    releaseKeyTone(true);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = clampTone(getPrefs().tone);
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(TONE_GAIN, ctx.currentTime + ATTACK_S);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    held = { osc, gain };
  }

  function keyUp() {
    onLamp(false);
    releaseKeyTone();
  }

  /** Stops everything. The shared context is kept for the next lesson. */
  function dispose() {
    stop();
    releaseKeyTone(true);
  }

  return { play, stop, keyDown, keyUp, unlock, dispose };
}
