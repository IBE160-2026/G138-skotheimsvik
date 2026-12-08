/**
 * Exercise factories for the Morse Code learning path.
 *
 * Everything here is deterministic (no Math.random) so lessons are reproducible and testable.
 * Shape contract for the runner (see `src/ui/morse-ui.js`):
 * - multiple-choice may carry `morse` (a pattern such as ".- -..." or "... --- ...") and
 *   `morseMode: 'listen' | 'read'`. In listen mode the pattern is played and hidden until answered
 *   (with sound off it is shown instead). Options that are dit/dah glyph strings ("•▬") render as patterns.
 * - morse-tap: `{ prompt, target, answer }` where `answer` is one dit/dah pattern like ".-".
 * - teach cards may carry `morse: [{ symbol, pattern, say?, hint? }]`.
 */

import { encodeMorse, patternFor, soundOut, toGlyphs } from './morse.js';

export const SYMBOL_NAMES = Object.freeze({
  '.': 'full stop',
  ',': 'comma',
  '?': 'question mark',
  '/': 'slash',
  '@': 'at sign',
  ':': 'colon',
  ';': 'semicolon',
  '!': 'exclamation mark',
  '-': 'hyphen',
  '=': 'equals',
  "'": 'apostrophe',
  '"': 'quote',
  '(': 'open bracket',
  ')': 'close bracket',
  '+': 'plus',
  '&': 'and sign',
  _: 'underscore',
  $: 'dollar sign',
});

export function labelFor(symbol) {
  const name = SYMBOL_NAMES[symbol];
  return name ? `${symbol} (${name})` : String(symbol);
}

export function rotate(list, shift) {
  if (list.length <= 1) return [...list];
  const amount = ((shift % list.length) + list.length) % list.length;
  return [...list.slice(amount), ...list.slice(0, amount)];
}

function editDistance(a, b) {
  const rows = a.length + 1;
  const cols = b.length + 1;
  const table = Array.from({ length: rows }, (_, i) => {
    const row = new Array(cols).fill(0);
    row[0] = i;
    return row;
  });
  for (let j = 0; j < cols; j += 1) table[0][j] = j;
  for (let i = 1; i < rows; i += 1) {
    for (let j = 1; j < cols; j += 1) {
      table[i][j] = Math.min(
        table[i - 1][j] + 1,
        table[i][j - 1] + 1,
        table[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
  }
  return table[a.length][b.length];
}

/** The characters whose patterns look most like `symbol`'s pattern, so wrong answers are plausible. */
export function similarSymbols(symbol, pool, count = 3, seed = 0) {
  const own = patternFor(symbol);
  const ranked = [...new Set(pool)]
    .filter((candidate) => candidate !== symbol && patternFor(candidate))
    .map((candidate) => ({ candidate, distance: editDistance(own, patternFor(candidate)) }))
    .sort((x, y) => x.distance - y.distance || (x.candidate < y.candidate ? -1 : 1))
    .map((item) => item.candidate);
  return rotate(ranked.slice(0, Math.min(ranked.length, count + 2)), seed).slice(0, count);
}

/** Answer plus distractors (deduplicated), rotated by `seed` so the answer does not always sit first. */
export function optionsFor(answer, distractors, seed = 0) {
  const options = [answer];
  for (const item of distractors) {
    if (!options.includes(item)) options.push(item);
  }
  return rotate(options, seed);
}

/** Spoken "di-dah" form of a pattern; several characters are joined with " · ". */
export function sayFor(pattern) {
  return String(pattern ?? '')
    .trim()
    .split(/\s+/)
    .filter((group) => group !== '/')
    .map((group) => soundOut(group))
    .join(' · ');
}

export function explainSymbol(symbol) {
  const pattern = patternFor(symbol);
  return `${labelFor(symbol)} is ${toGlyphs(pattern)} — “${soundOut(pattern)}”.`;
}

/** Hear (or see) a character and pick it. */
export function listenChoice(symbol, pool, seed = 0) {
  return {
    type: 'multiple-choice',
    prompt: 'Which character is this?',
    morse: patternFor(symbol),
    morseMode: 'listen',
    options: optionsFor(labelFor(symbol), similarSymbols(symbol, pool, 3, seed).map(labelFor), seed),
    answer: labelFor(symbol),
    explanation: explainSymbol(symbol),
  };
}

/** See the pattern and pick the character. */
export function readChoice(symbol, pool, seed = 0) {
  return { ...listenChoice(symbol, pool, seed), morseMode: 'read' };
}

/** See the character and pick its pattern. */
export function patternChoice(symbol, pool, seed = 0) {
  const distractors = similarSymbols(symbol, pool, 3, seed).map((item) => toGlyphs(patternFor(item)));
  return {
    type: 'multiple-choice',
    prompt: `Which pattern is ${labelFor(symbol)}?`,
    options: optionsFor(toGlyphs(patternFor(symbol)), distractors, seed),
    answer: toGlyphs(patternFor(symbol)),
    explanation: explainSymbol(symbol),
  };
}

export function tapStep(symbol) {
  return {
    type: 'morse-tap',
    prompt: `Tap the Morse code for ${labelFor(symbol)}`,
    target: labelFor(symbol),
    answer: patternFor(symbol),
    explanation: explainSymbol(symbol),
  };
}

/** Tap an arbitrary single pattern (e.g. a prosign) with a custom target label. */
export function tapPattern(target, pattern, explanation, prompt = null) {
  return {
    type: 'morse-tap',
    prompt: prompt ?? `Tap the Morse code for ${target}`,
    target,
    answer: pattern,
    explanation,
  };
}

/** Decode a whole word (or sentence/number): the pattern is played/shown, the learner picks the text. */
export function wordChoice(word, wordPool, seed = 0, mode = 'listen', noun = 'word') {
  const others = [...new Set(wordPool)]
    .filter((candidate) => candidate !== word)
    .sort(
      (x, y) =>
        Math.abs(x.length - word.length) - Math.abs(y.length - word.length) || (x < y ? -1 : 1),
    );
  const distractors = rotate(others.slice(0, Math.min(others.length, 5)), seed).slice(0, 3);
  return {
    type: 'multiple-choice',
    prompt: mode === 'listen' ? `Decode the ${noun} you hear` : `Decode this ${noun}`,
    morse: encodeMorse(word),
    morseMode: mode,
    options: optionsFor(word, distractors, seed),
    answer: word,
    explanation: `${word} = ${toGlyphs(encodeMorse(word)).replace(/ \/ /g, '   ')}`,
  };
}

/** Plain multiple-choice with an optional Morse signal attached. */
export function choice({ prompt, options, answer, explanation, morse, mode = 'read' }) {
  const step = { type: 'multiple-choice', prompt, options, answer, explanation };
  if (morse !== undefined) {
    step.morse = morse;
    step.morseMode = mode;
  }
  return step;
}

export function matchSymbols(symbols, prompt = 'Match each character with its Morse pattern') {
  return {
    type: 'match-pairs',
    prompt,
    pairs: symbols.map((symbol) => ({ left: labelFor(symbol), right: toGlyphs(patternFor(symbol)) })),
    explanation: symbols.map((symbol) => `${labelFor(symbol)} ${toGlyphs(patternFor(symbol))}`).join('  ·  '),
  };
}

/** Match short words/characters with their patterns (long phrases would not fit a button). */
export function matchWords(words, prompt = 'Match each one with its Morse pattern') {
  const pairs = words.map((word) => ({ left: labelFor(word), right: toGlyphs(encodeMorse(word)) }));
  return {
    type: 'match-pairs',
    prompt,
    pairs,
    explanation: pairs.map((pair) => `${pair.left} ${pair.right}`).join('  ·  '),
  };
}

export function matchTerms(pairs, prompt, explanation) {
  return {
    type: 'match-pairs',
    prompt,
    pairs: pairs.map(([left, right]) => ({ left, right })),
    explanation: explanation ?? pairs.map(([left, right]) => `${left} = ${right}`).join('  ·  '),
  };
}

export function teachStep(cards, title = 'Learn it first') {
  return { type: 'teach', title, cards };
}

/** A teach-card entry for one character. */
export function morseEntry(symbol, hint = null) {
  const pattern = patternFor(symbol);
  const entry = { symbol: String(symbol), pattern, say: soundOut(pattern) };
  if (SYMBOL_NAMES[symbol]) entry.name = SYMBOL_NAMES[symbol];
  if (hint) entry.hint = hint;
  return entry;
}
