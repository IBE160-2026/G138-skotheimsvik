/**
 * Morse-specific pieces of the lesson runner: the signal panel (lamp + play button), the tap-key
 * pad, glyph rendering (• and ▬ drawn with CSS), the sound settings and the reference chart.
 * The pure Morse rules live in src/core/morse.js; this file only does DOM and sound.
 */
import {
  DAH,
  DIT,
  MAX_TONE_HZ,
  MAX_WPM,
  MIN_TONE_HZ,
  MIN_WPM,
  MORSE_DIGITS,
  MORSE_LETTERS,
  MORSE_PUNCTUATION,
  classifyPress,
  normalizeMorsePrefs,
  soundOut,
  tapThresholdMs,
} from '../core/morse.js';
import { el, render } from './dom.js';
import { createMorseAudio, isMorseAudioSupported } from './morse-audio.js';

const GLYPH_TEXT = /^[•▬ ]+$/;
const MAX_TAPPED_SYMBOLS = 12;

/* ------------------------------------------------------------------ */
/* Session: preferences + audio + the lamps currently on screen        */
/* ------------------------------------------------------------------ */

export function createMorseSession({ learningPath = null } = {}) {
  let prefs = normalizeMorsePrefs(learningPath?.getMorsePrefs?.() ?? {});
  const lamps = new Set();

  const audio = createMorseAudio({
    getPrefs: () => prefs,
    onLamp: (on) => {
      for (const lamp of lamps) {
        if (lamp.isConnected) lamp.classList.toggle('is-on', on);
        else lamps.delete(lamp);
      }
    },
  });

  return {
    audio,
    get prefs() {
      return prefs;
    },
    registerLamp(node) {
      lamps.add(node);
      return node;
    },
    setPrefs(partial) {
      prefs = normalizeMorsePrefs({ ...prefs, ...partial });
      learningPath?.setMorsePrefs?.(partial);
      return prefs;
    },
    dispose() {
      audio.dispose();
      lamps.clear();
    },
  };
}

/* ------------------------------------------------------------------ */
/* Glyphs                                                              */
/* ------------------------------------------------------------------ */

/** True for text that is only • and ▬ (an option or match tile that shows a Morse pattern). */
export function isGlyphText(text) {
  return typeof text === 'string' && GLYPH_TEXT.test(text) && /[•▬]/.test(text);
}

/** "•▬" → ".-" (spaces stay). */
export function glyphsToPattern(text) {
  return String(text ?? '')
    .replace(/•/g, DIT)
    .replace(/▬/g, DAH);
}

/** Screen-reader text for a pattern: "di-dah · dah-di-dit". */
export function patternAriaLabel(pattern) {
  return String(pattern ?? '')
    .split(/\s*\/\s*/)
    .map((word) =>
      word
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map((letter) => soundOut(letter))
        .join(' · '),
    )
    .filter(Boolean)
    .join(' / ');
}

/** Dots and bars drawn with CSS. Letters never break in the middle, words get a wider gap. */
export function buildGlyphs(pattern, { large = false } = {}) {
  const raw = glyphsToPattern(pattern);
  const words = raw
    .split(/\s*\/\s*/)
    .map((word) => word.trim())
    .filter(Boolean);
  return el(
    'span',
    {
      class: `lp-morse-glyphs${large ? ' is-large' : ''}`,
      role: 'img',
      'aria-label': patternAriaLabel(raw),
    },
    words.map((word) =>
      el(
        'span',
        { class: 'lp-morse-word' },
        word
          .split(/\s+/)
          .filter(Boolean)
          .map((letter) =>
            el(
              'span',
              { class: 'lp-morse-letter' },
              letter
                .replace(/[^.-]/g, '')
                .split('')
                .map((symbol) => el('i', { class: `lp-morse-sym ${symbol === DAH ? 'is-dah' : 'is-dit'}` })),
            ),
          ),
      ),
    ),
  );
}

/** Content for an option or match tile: drawn glyphs for a pattern, plain text otherwise. */
export function buildOptionContent(text) {
  return isGlyphText(text) ? buildGlyphs(text) : el('span', { text });
}

/* ------------------------------------------------------------------ */
/* Sound settings                                                      */
/* ------------------------------------------------------------------ */

let settingsCounter = 0;

export function buildMorseSettings(session, { open = false } = {}) {
  settingsCounter += 1;
  const uid = `lp-morse-set-${settingsCounter}`;
  const prefs = session.prefs;

  const speedValue = el('span', { class: 'lp-morse-set-value', text: `${prefs.wpm} wpm` });
  const toneValue = el('span', { class: 'lp-morse-set-value', text: `${prefs.tone} Hz` });

  const soundBox = el('input', {
    id: `${uid}-sound`,
    type: 'checkbox',
    checked: prefs.sound ? 'checked' : null,
    onChange: (event) => {
      session.setPrefs({ sound: event.currentTarget.checked });
      if (event.currentTarget.checked) session.audio.unlock();
    },
  });

  const speed = el('input', {
    id: `${uid}-wpm`,
    type: 'range',
    min: String(MIN_WPM),
    max: String(MAX_WPM),
    step: '1',
    value: String(prefs.wpm),
    onInput: (event) => {
      const next = session.setPrefs({ wpm: Number(event.currentTarget.value) });
      speedValue.textContent = `${next.wpm} wpm`;
    },
  });

  const tone = el('input', {
    id: `${uid}-tone`,
    type: 'range',
    min: String(MIN_TONE_HZ),
    max: String(MAX_TONE_HZ),
    step: '10',
    value: String(prefs.tone),
    onInput: (event) => {
      const next = session.setPrefs({ tone: Number(event.currentTarget.value) });
      toneValue.textContent = `${next.tone} Hz`;
    },
  });

  return el('details', { class: 'lp-morse-settings', open: open ? 'open' : null }, [
    el('summary', { text: '🔧 Sound & speed' }),
    el('div', { class: 'lp-morse-settings-body' }, [
      el('label', { class: 'lp-morse-set-row', for: `${uid}-sound` }, [
        soundBox,
        el('span', { text: 'Play sound (when off, a light flashes instead)' }),
      ]),
      el('div', { class: 'lp-morse-set-row' }, [
        el('label', { for: `${uid}-wpm`, text: 'Speed' }),
        speed,
        speedValue,
      ]),
      el('p', {
        class: 'muted small',
        text: 'Slow speeds keep each letter fast and only stretch the gaps (Farnsworth), so you learn to hear whole letters.',
      }),
      el('div', { class: 'lp-morse-set-row' }, [
        el('label', { for: `${uid}-tone`, text: 'Pitch' }),
        tone,
        toneValue,
      ]),
      isMorseAudioSupported()
        ? null
        : el('p', { class: 'muted small', text: 'Your browser cannot play sound here, so the light is used instead.' }),
      el('button', {
        type: 'button',
        class: 'ghost small',
        text: '▶ Test sound',
        onClick: () => {
          session.audio.unlock();
          session.audio.play('.-');
        },
      }),
    ]),
  ]);
}

/* ------------------------------------------------------------------ */
/* Signal panel (multiple-choice steps that carry a Morse signal)      */
/* ------------------------------------------------------------------ */

/**
 * `ex.morse` is the pattern. In `listen` mode it is played and the glyphs stay hidden until
 * `reveal()` (after the answer). With sound off the glyphs are shown straight away so the
 * learner is never stuck. In `read` mode the glyphs are always visible.
 */
export function buildSignalPanel(ex, session) {
  const pattern = ex.morse;
  const listenMode = ex.morseMode === 'listen';
  const soundOn = session.prefs.sound !== false;
  const hideGlyphs = listenMode && soundOn;
  let revealed = !hideGlyphs;

  const lamp = session.registerLamp(el('span', { class: 'lp-morse-lamp', 'aria-hidden': 'true' }));
  const readout = el('div', { class: 'lp-morse-readout' });

  function paintReadout() {
    if (revealed) {
      render(readout, [
        buildGlyphs(pattern, { large: true }),
        el('span', { class: 'lp-morse-say muted small', text: patternAriaLabel(pattern) }),
      ]);
    } else {
      render(
        readout,
        el('span', {
          class: 'muted',
          text: '🎧 Listen carefully — replay it as often as you like, then choose.',
        }),
      );
    }
  }
  paintReadout();

  const playButton = el('button', {
    type: 'button',
    class: 'primary lp-morse-play',
    text: soundOn ? '🔊 Play the signal' : '💡 Flash the signal',
    onClick: () => {
      session.audio.unlock();
      session.audio.play(pattern);
    },
  });

  const node = el('div', { class: 'lp-morse-signal', 'data-mode': listenMode ? 'listen' : 'read' }, [
    el('div', { class: 'lp-morse-lamp-wrap' }, [lamp]),
    el('div', { class: 'lp-morse-signal-main' }, [playButton, readout]),
  ]);

  return {
    node,
    play: () => session.audio.play(pattern),
    autoplay() {
      if (!listenMode || !soundOn) return;
      setTimeout(() => {
        if (node.isConnected) session.audio.play(pattern);
      }, 350);
    },
    reveal() {
      if (revealed) return;
      revealed = true;
      paintReadout();
    },
  };
}

/* ------------------------------------------------------------------ */
/* Tap pad (morse-tap steps)                                           */
/* ------------------------------------------------------------------ */

/**
 * Tap the answer on a key: a quick press is a dit, a longer press a dah. The dit/dah buttons do
 * the same without needing timing, so the step also works on a keyboard or with sound off.
 * `onResult(ok, enteredPattern)` is called once, when the learner presses Check.
 */
export function buildTapBody(ex, session, { onResult }) {
  let entered = '';
  let locked = false;
  let pressStart = null;

  const lamp = session.registerLamp(el('span', { class: 'lp-morse-lamp', 'aria-hidden': 'true' }));
  const enteredArea = el('div', { class: 'lp-morse-entered', 'aria-live': 'polite' });
  const checkButton = el('button', {
    type: 'button',
    class: 'primary lp-check-btn',
    text: 'Check Answer',
    disabled: 'disabled',
    onClick: () => submit(),
  });

  function paintEntered() {
    if (entered.length === 0) {
      render(
        enteredArea,
        el('span', {
          class: 'muted small lp-tray-placeholder',
          text: 'Press the key below — tap for •, hold a little longer for ▬',
        }),
      );
    } else {
      render(enteredArea, buildGlyphs(entered, { large: true }));
    }
    checkButton.disabled = locked || entered.length === 0;
  }

  function append(symbol) {
    if (locked || entered.length >= MAX_TAPPED_SYMBOLS) return;
    entered += symbol;
    paintEntered();
  }

  function submit() {
    if (locked || entered.length === 0) return;
    locked = true;
    checkButton.hidden = true;
    pad.disabled = true;
    for (const button of controls) button.disabled = true;
    const ok = entered === ex.answer;
    enteredArea.classList.add(ok ? 'is-correct' : 'is-wrong');
    paintEntered();
    onResult(ok, entered);
  }

  function pressDown(event) {
    if (locked || pressStart !== null) return;
    event.preventDefault();
    pressStart = performance.now();
    session.audio.unlock();
    session.audio.keyDown();
    pad.classList.add('is-down');
  }

  function pressUp() {
    if (pressStart === null) return;
    const held = performance.now() - pressStart;
    pressStart = null;
    session.audio.keyUp();
    pad.classList.remove('is-down');
    append(classifyPress(held, session.prefs.wpm));
  }

  const pad = el(
    'button',
    {
      type: 'button',
      class: 'lp-morse-key',
      'aria-label': 'Morse key. Tap for dit, hold longer for dah. The space bar also works.',
      onPointerdown: (event) => {
        pad.setPointerCapture?.(event.pointerId);
        pressDown(event);
      },
      onPointerup: pressUp,
      onPointercancel: pressUp,
      onKeydown: (event) => {
        if (event.key === ' ' || event.key === 'Enter') {
          if (!event.repeat) pressDown(event);
          else event.preventDefault();
        }
      },
      onKeyup: (event) => {
        if (event.key === ' ' || event.key === 'Enter') {
          event.preventDefault();
          pressUp();
        }
      },
      onBlur: pressUp,
    },
    [
      el('span', { class: 'lp-morse-key-label', text: 'KEY' }),
      el('span', { class: 'muted small', text: 'tap = • · hold = ▬' }),
    ],
  );

  const controls = [
    el('button', { type: 'button', class: 'ghost', text: '• dit', onClick: () => append(DIT) }),
    el('button', { type: 'button', class: 'ghost', text: '▬ dah', onClick: () => append(DAH) }),
    el('button', {
      type: 'button',
      class: 'ghost',
      text: '⌫ Clear',
      onClick: () => {
        if (locked) return;
        entered = '';
        paintEntered();
      },
    }),
  ];

  paintEntered();

  const threshold = Math.round(tapThresholdMs(session.prefs.wpm));

  return el('div', { class: 'lp-exercise-body lp-morse-tap' }, [
    el('div', { class: 'lp-morse-target' }, [
      el('span', { class: 'muted small', text: 'Send this' }),
      el('strong', { class: 'lp-morse-target-label', text: ex.target }),
    ]),
    el('div', { class: 'lp-morse-keyrow' }, [el('div', { class: 'lp-morse-lamp-wrap' }, [lamp]), pad]),
    el('p', {
      class: 'muted small lp-morse-tap-help',
      text: `A press shorter than ${threshold} ms is a dit; longer is a dah.`,
    }),
    enteredArea,
    el('div', { class: 'lp-morse-tap-controls' }, controls),
    el('div', { class: 'lp-check-row' }, [checkButton]),
  ]);
}

/* ------------------------------------------------------------------ */
/* Teach-card rows and the reference chart                             */
/* ------------------------------------------------------------------ */

function chipButton(symbol, pattern, session) {
  return el(
    'button',
    {
      type: 'button',
      class: 'lp-morse-chip',
      'aria-label': `${symbol}: ${patternAriaLabel(pattern)}. Press to play.`,
      onClick: () => {
        session.audio.unlock();
        session.audio.play(pattern);
      },
    },
    [el('strong', { text: symbol }), buildGlyphs(pattern)],
  );
}

/** Entries of a teach card: `{ symbol, name?, pattern, say?, hint? }`. Long lists become a compact chart. */
export function buildMorseEntries(entries, session) {
  if (entries.length > 8) {
    return el(
      'div',
      { class: 'lp-morse-chart-grid' },
      entries.map((entry) => chipButton(entry.symbol, entry.pattern, session)),
    );
  }
  return el(
    'ul',
    { class: 'lp-morse-entries' },
    entries.map((entry) =>
      el('li', { class: 'lp-morse-entry' }, [
        el('div', { class: 'lp-morse-entry-symbol' }, [
          el('strong', { text: entry.symbol }),
          entry.name ? el('span', { class: 'muted small', text: entry.name }) : null,
        ]),
        el('div', { class: 'lp-morse-entry-pattern' }, [
          buildGlyphs(entry.pattern, { large: true }),
          el('span', { class: 'muted small', text: entry.say ?? patternAriaLabel(entry.pattern) }),
        ]),
        el('button', {
          type: 'button',
          class: 'ghost small lp-morse-chip-play',
          'aria-label': `Play ${entry.symbol}`,
          title: 'Play',
          text: '🔊',
          onClick: () => {
            session.audio.unlock();
            session.audio.play(entry.pattern);
          },
        }),
        entry.hint ? el('p', { class: 'small lp-morse-entry-hint', text: entry.hint }) : null,
      ]),
    ),
  );
}

function chartGroup(title, table, session) {
  return el('section', { class: 'lp-morse-chart-group' }, [
    el('h3', { class: 'section-label', text: title }),
    el(
      'div',
      { class: 'lp-morse-chart-grid' },
      Object.entries(table).map(([symbol, pattern]) => chipButton(symbol, pattern, session)),
    ),
  ]);
}

/** Every character with its pattern; pressing one plays it. Handy next to the level map. */
export function buildReferenceChart(session) {
  return el('div', { class: 'lp-morse-chart' }, [
    chartGroup('Letters', MORSE_LETTERS, session),
    chartGroup('Numbers', MORSE_DIGITS, session),
    chartGroup('Punctuation', MORSE_PUNCTUATION, session),
  ]);
}
