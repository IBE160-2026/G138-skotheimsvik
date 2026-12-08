/**
 * Morse code core (pure — no DOM, no audio).
 *
 * Holds the International Morse table, encode/decode helpers, the ITU timing model (including
 * Farnsworth spacing) and the dit/dah classifier used by the tapping exercise. `src/ui/morse-audio.js`
 * turns a timeline built here into sound and a flashing lamp.
 */

export const DIT = '.';
export const DAH = '-';
export const WORD_SEPARATOR = '/';

export const MORSE_LETTERS = Object.freeze({
  A: '.-',
  B: '-...',
  C: '-.-.',
  D: '-..',
  E: '.',
  F: '..-.',
  G: '--.',
  H: '....',
  I: '..',
  J: '.---',
  K: '-.-',
  L: '.-..',
  M: '--',
  N: '-.',
  O: '---',
  P: '.--.',
  Q: '--.-',
  R: '.-.',
  S: '...',
  T: '-',
  U: '..-',
  V: '...-',
  W: '.--',
  X: '-..-',
  Y: '-.--',
  Z: '--..',
});

export const MORSE_DIGITS = Object.freeze({
  0: '-----',
  1: '.----',
  2: '..---',
  3: '...--',
  4: '....-',
  5: '.....',
  6: '-....',
  7: '--...',
  8: '---..',
  9: '----.',
});

export const MORSE_PUNCTUATION = Object.freeze({
  '.': '.-.-.-',
  ',': '--..--',
  '?': '..--..',
  "'": '.----.',
  '!': '-.-.--',
  '/': '-..-.',
  '(': '-.--.',
  ')': '-.--.-',
  '&': '.-...',
  ':': '---...',
  ';': '-.-.-.',
  '=': '-...-',
  '+': '.-.-.',
  '-': '-....-',
  _: '..--.-',
  '"': '.-..-.',
  $: '...-..-',
  '@': '.--.-.',
});

/** Prosigns are sent as one run-together character, so they have no gap inside them. */
export const MORSE_PROSIGNS = Object.freeze({
  AR: '.-.-.',
  AS: '.-...',
  BT: '-...-',
  CT: '-.-.-',
  KN: '-.--.',
  SK: '...-.-',
  SOS: '...---...',
  HH: '........',
});

export const MORSE_TABLE = Object.freeze({ ...MORSE_LETTERS, ...MORSE_DIGITS, ...MORSE_PUNCTUATION });

const REVERSE_TABLE = Object.freeze(
  Object.fromEntries(Object.entries(MORSE_TABLE).map(([symbol, pattern]) => [pattern, symbol])),
);
const REVERSE_PROSIGNS = Object.freeze(
  Object.fromEntries(Object.entries(MORSE_PROSIGNS).map(([name, pattern]) => [pattern, name])),
);

export const MORSE_PATTERN_RE = /^[.-]+$/;

export function isMorsePattern(value) {
  return typeof value === 'string' && MORSE_PATTERN_RE.test(value);
}

/** Pattern for one character, or `null` when Morse has no symbol for it. */
export function patternFor(symbol) {
  const key = String(symbol ?? '').toUpperCase();
  return MORSE_TABLE[key] ?? null;
}

/** Character for one pattern, or `null`. Prosigns that share a pattern (e.g. BT/=) resolve to the character. */
export function symbolFor(pattern) {
  return REVERSE_TABLE[pattern] ?? null;
}

/**
 * Encodes text. Letters inside a word are separated by a space, words by " / ".
 * A prosign is written in angle brackets, for example `<SOS>` or `<AR>`.
 * Characters Morse cannot express are skipped.
 */
export function encodeMorse(text) {
  const words = String(text ?? '')
    .toUpperCase()
    .split(/\s+/)
    .filter(Boolean);
  const encoded = [];
  for (const word of words) {
    const letters = [];
    const parts = word.match(/<[A-Z]+>|[^<]/g) ?? [];
    for (const part of parts) {
      if (part.length > 1) {
        const prosign = MORSE_PROSIGNS[part.slice(1, -1)];
        if (prosign) letters.push(prosign);
      } else {
        const pattern = MORSE_TABLE[part];
        if (pattern) letters.push(pattern);
      }
    }
    if (letters.length > 0) encoded.push(letters.join(' '));
  }
  return encoded.join(` ${WORD_SEPARATOR} `);
}

/** Decodes a pattern string. Unknown groups become "?". */
export function decodeMorse(pattern) {
  return String(pattern ?? '')
    .trim()
    .split(/\s*\/\s*/)
    .filter((word) => word.length > 0)
    .map((word) =>
      word
        .split(/\s+/)
        .map((group) => REVERSE_TABLE[group] ?? (REVERSE_PROSIGNS[group] ? `<${REVERSE_PROSIGNS[group]}>` : '?'))
        .join(''),
    )
    .join(' ');
}

/** "di-dah" style spoken form: the last dit of a character is a "dit", every other dit a "di". */
export function soundOut(pattern) {
  const symbols = String(pattern ?? '').replace(/[^.-]/g, '').split('');
  return symbols
    .map((symbol, index) => {
      if (symbol === DAH) return 'dah';
      return index === symbols.length - 1 ? 'dit' : 'di';
    })
    .join('-');
}

/** Pretty glyphs for display: • for a dit and ▬ for a dah. */
export function toGlyphs(pattern) {
  return String(pattern ?? '')
    .replace(/\./g, '•')
    .replace(/-/g, '▬');
}

/* ------------------------------------------------------------------ */
/* Timing                                                              */
/* ------------------------------------------------------------------ */

export const MIN_WPM = 5;
export const MAX_WPM = 30;
export const DEFAULT_WPM = 12;
/** Below this character speed the characters stay fast and only the gaps stretch (Farnsworth). */
export const FARNSWORTH_CHARACTER_WPM = 15;
export const MIN_TONE_HZ = 400;
export const MAX_TONE_HZ = 900;
export const DEFAULT_TONE_HZ = 600;

export function clampWpm(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return DEFAULT_WPM;
  return Math.min(MAX_WPM, Math.max(MIN_WPM, Math.round(number)));
}

export function clampTone(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return DEFAULT_TONE_HZ;
  return Math.min(MAX_TONE_HZ, Math.max(MIN_TONE_HZ, Math.round(number)));
}

/** Length of one dit in milliseconds at `wpm` words per minute (the "PARIS" standard: 50 units a word). */
export function unitMs(wpm = DEFAULT_WPM) {
  return 1200 / clampWpm(wpm);
}

/**
 * Timing for a chosen speed. At or above the Farnsworth character speed everything runs at `wpm`;
 * below it the characters are sent at the faster speed and the gaps are stretched so the overall
 * speed still equals `wpm`. This trains you to hear whole characters instead of counting dots.
 */
export function timingFor(wpm = DEFAULT_WPM) {
  const effective = clampWpm(wpm);
  const characterWpm = Math.max(effective, FARNSWORTH_CHARACTER_WPM);
  const dit = 1200 / characterWpm;
  const gapUnit = effective >= characterWpm ? dit : (60000 / effective - 31 * dit) / 19;
  return {
    wpm: effective,
    characterWpm,
    dit,
    dah: dit * 3,
    symbolGap: dit,
    letterGap: gapUnit * 3,
    wordGap: gapUnit * 7,
  };
}

/**
 * Turns a pattern string into on/off segments: `{ on, ms, symbol }`.
 * `symbol` is "." or "-" for tone segments and `null` for silence.
 */
export function buildTimeline(pattern, wpm = DEFAULT_WPM) {
  const timing = timingFor(wpm);
  const words = String(pattern ?? '')
    .trim()
    .split(/\s*\/\s*/)
    .map((word) => word.trim())
    .filter(Boolean);
  const segments = [];
  words.forEach((word, wordIndex) => {
    const letters = word.split(/\s+/).filter(Boolean);
    letters.forEach((letter, letterIndex) => {
      const symbols = letter.replace(/[^.-]/g, '').split('');
      symbols.forEach((symbol, symbolIndex) => {
        segments.push({ on: true, ms: symbol === DAH ? timing.dah : timing.dit, symbol });
        if (symbolIndex < symbols.length - 1) segments.push({ on: false, ms: timing.symbolGap, symbol: null });
      });
      if (letterIndex < letters.length - 1) segments.push({ on: false, ms: timing.letterGap, symbol: null });
    });
    if (wordIndex < words.length - 1) segments.push({ on: false, ms: timing.wordGap, symbol: null });
  });
  return segments;
}

export function timelineDurationMs(segments) {
  return segments.reduce((total, segment) => total + segment.ms, 0);
}

/**
 * Classifies how long a key was held. Anything shorter than two dit-lengths is a dit.
 * Slow learners keep a generous floor so a relaxed "short press" is never read as a dah.
 */
export function tapThresholdMs(wpm = DEFAULT_WPM) {
  return Math.max(2 * timingFor(wpm).dit, 200);
}

export function classifyPress(durationMs, wpm = DEFAULT_WPM) {
  return durationMs < tapThresholdMs(wpm) ? DIT : DAH;
}

/** Normalises stored/typed learner preferences. */
export function normalizeMorsePrefs(raw = {}) {
  return {
    sound: raw?.sound !== false,
    wpm: clampWpm(raw?.wpm ?? DEFAULT_WPM),
    tone: clampTone(raw?.tone ?? DEFAULT_TONE_HZ),
  };
}
