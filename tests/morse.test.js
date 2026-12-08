import test from 'node:test';
import assert from 'node:assert/strict';

import {
  MORSE_DIGITS,
  MORSE_LETTERS,
  MORSE_PROSIGNS,
  MORSE_PUNCTUATION,
  buildTimeline,
  classifyPress,
  clampTone,
  clampWpm,
  decodeMorse,
  encodeMorse,
  normalizeMorsePrefs,
  patternFor,
  soundOut,
  symbolFor,
  tapThresholdMs,
  timelineDurationMs,
  timingFor,
  toGlyphs,
  unitMs,
} from '../src/core/morse.js';
import {
  MORSE_LETTER_GROUPS,
  MORSE_LETTER_ORDER,
  MORSE_LEVELS,
  MORSE_LEVEL_COUNT,
  buildMorseLessons,
} from '../src/core/lp-morse-data.js';
import { validateLesson } from './helpers/lesson-validator.js';

/* ------------------------------------------------------------------ */
/* Morse core                                                          */
/* ------------------------------------------------------------------ */

test('morse: every character has its own unique pattern', () => {
  const table = { ...MORSE_LETTERS, ...MORSE_DIGITS, ...MORSE_PUNCTUATION };
  const patterns = Object.values(table);
  assert.equal(new Set(patterns).size, patterns.length);
  assert.equal(Object.keys(MORSE_LETTERS).length, 26);
  assert.equal(Object.keys(MORSE_DIGITS).length, 10);
  assert.equal(patternFor('s'), '...');
  assert.equal(symbolFor('---'), 'O');
  assert.equal(patternFor('§'), null);
});

test('morse: encode and decode round-trip words, digits, punctuation and prosigns', () => {
  assert.equal(encodeMorse('SOS'), '... --- ...');
  assert.equal(encodeMorse('sos'), '... --- ...');
  assert.equal(encodeMorse('HI ALL'), '.... .. / .- .-.. .-..');
  assert.equal(encodeMorse('<SOS>'), MORSE_PROSIGNS.SOS);
  assert.equal(encodeMorse('K <AR>'), `-.- / ${MORSE_PROSIGNS.AR}`);
  assert.equal(encodeMorse('a § b'), '.- / -...');
  for (const text of ['HELLO WORLD', 'CQ CQ DE K1ABC K', 'MEET AT 5 PM', 'WHERE ARE YOU?', 'IT COSTS 12.50', "IT'S 6-7"]) {
    assert.equal(decodeMorse(encodeMorse(text)), text);
  }
  assert.equal(decodeMorse('... --- ...'), 'SOS');
  assert.equal(decodeMorse(MORSE_PROSIGNS.HH), '<HH>');
  assert.equal(decodeMorse('...--- .-'), '?A');
});

test('morse: sound-out and glyph helpers', () => {
  assert.equal(soundOut('.'), 'dit');
  assert.equal(soundOut('.-'), 'di-dah');
  assert.equal(soundOut('-..'), 'dah-di-dit');
  assert.equal(soundOut('....'), 'di-di-di-dit');
  assert.equal(toGlyphs('.-'), '•▬');
});

test('morse timing: PARIS is 50 units at any speed, with Farnsworth gaps below 15 WPM', () => {
  assert.equal(unitMs(12), 100);
  assert.equal(unitMs(20), 60);
  for (const wpm of [5, 8, 10, 12, 15, 20, 30]) {
    const timing = timingFor(wpm);
    const duration = timelineDurationMs(buildTimeline(encodeMorse('PARIS PARIS'), wpm)) + timing.wordGap;
    assert.ok(Math.abs(duration - 2 * (60000 / wpm)) < 0.001, `PARIS timing at ${wpm} WPM was ${duration}`);
  }
  const slow = timingFor(8);
  assert.equal(slow.characterWpm, 15, 'characters stay at the fast Farnsworth speed');
  assert.equal(slow.dit, 80);
  assert.ok(slow.letterGap > slow.dit * 3, 'gaps stretch below the character speed');
  const fast = timingFor(20);
  assert.equal(fast.dit, 60);
  assert.equal(fast.letterGap, 180);
  assert.equal(fast.wordGap, 420);
});

test('morse timeline: dits, dahs and gaps follow the standard proportions', () => {
  const timeline = buildTimeline('.- / -', 20);
  assert.deepEqual(
    timeline.map((segment) => [segment.on, segment.ms, segment.symbol]),
    [
      [true, 60, '.'],
      [false, 60, null],
      [true, 180, '-'],
      [false, 420, null],
      [true, 180, '-'],
    ],
  );
  assert.deepEqual(buildTimeline('', 12), []);
});

test('morse keying: short presses are dits and long presses are dahs', () => {
  assert.ok(tapThresholdMs(5) >= 200, 'slow learners get a generous floor');
  assert.equal(classifyPress(60, 12), '.');
  assert.equal(classifyPress(120, 12), '.');
  assert.equal(classifyPress(400, 12), '-');
  assert.equal(classifyPress(tapThresholdMs(20), 20), '-');
});

test('morse preferences are clamped to sensible ranges', () => {
  assert.deepEqual(normalizeMorsePrefs(), { sound: true, wpm: 12, tone: 600 });
  assert.deepEqual(normalizeMorsePrefs({ sound: false, wpm: 999, tone: 1 }), { sound: false, wpm: 30, tone: 400 });
  assert.equal(normalizeMorsePrefs({ wpm: 'fast' }).wpm, 12);
  assert.equal(clampWpm(1), 5);
  assert.equal(clampTone(5000), 900);
});

/* ------------------------------------------------------------------ */
/* Morse curriculum                                                    */
/* ------------------------------------------------------------------ */

const PROSIGN_PATTERNS = new Set(Object.values(MORSE_PROSIGNS));

function forEachMorseGroup(pattern, visit) {
  for (const group of String(pattern).split(/[\s/]+/).filter(Boolean)) visit(group);
}

test('morse curriculum: ordered, complete, validated levels from zero to capstone', () => {
  assert.equal(MORSE_LEVEL_COUNT, MORSE_LEVELS.length);
  assert.ok(MORSE_LEVEL_COUNT >= 30, 'a full path, not a sampler');
  MORSE_LEVELS.forEach((lesson, index) => {
    assert.equal(lesson.id, `level-${index + 1}`);
    assert.equal(lesson.levelNumber, index + 1);
    assert.equal(lesson.modeId, 'morse-code');
    assert.deepEqual(validateLesson(lesson, lesson.id), []);
    assert.ok(lesson.exercises.filter((step) => step.type !== 'teach').length >= 5, `${lesson.id} has enough practice`);
    assert.doesNotMatch(JSON.stringify(lesson.exercises), /\bLevel \d+\b/, `${lesson.id} must not hard-code level numbers`);
  });
  // Starts from nothing: the first level explains what Morse code is, before anything is tested.
  assert.equal(MORSE_LEVELS[0].kind, 'concept');
  assert.equal(MORSE_LEVELS[0].exercises[0].type, 'teach');
  assert.match(MORSE_LEVELS[0].shortTitle, /What is Morse code/i);
  assert.equal(MORSE_LEVELS.at(-1).kind, 'capstone');
});

test('morse curriculum: building twice gives equal but independent lessons', () => {
  const again = buildMorseLessons();
  assert.deepEqual(again, MORSE_LEVELS);
  assert.notEqual(again[0], MORSE_LEVELS[0]);
});

test('morse curriculum: letters are taught in tree order, each built from an already-known letter', () => {
  const taughtOrder = MORSE_LEVELS.filter((lesson) => lesson.kind === 'letters').flatMap((lesson) => lesson.morseTaught);
  assert.deepEqual(taughtOrder, [...MORSE_LETTER_ORDER]);
  assert.deepEqual(
    MORSE_LETTER_GROUPS.flatMap((group) => group.letters),
    [...MORSE_LETTER_ORDER],
  );

  const known = new Set();
  for (const lesson of MORSE_LEVELS.filter((level) => level.kind === 'letters')) {
    for (const letter of lesson.morseTaught) known.add(letter);
    for (const letter of lesson.morseTaught) {
      const pattern = patternFor(letter);
      if (pattern.length > 1) {
        assert.ok(known.has(symbolFor(pattern.slice(0, -1))), `${letter} builds on a letter learned by then`);
      }
    }
  }

  const hints = MORSE_LEVELS.filter((level) => level.kind === 'letters')
    .flatMap((level) => level.exercises[0].cards[0].morse)
    .filter((entry) => / \+ (dit|dah)$/.test(entry.hint ?? ''));
  assert.equal(hints.length, 24, 'every letter except E and T explains its tree parent');
  for (const entry of hints) {
    const [parent, , signal] = entry.hint.split(' ');
    assert.equal(patternFor(parent) + (signal === 'dit' ? '.' : '-'), entry.pattern, `${entry.symbol} hint ${entry.hint}`);
  }
});

test('morse curriculum: every character is shown in a teach card before the path ends', () => {
  const taught = new Set(
    MORSE_LEVELS.flatMap((lesson) => lesson.exercises)
      .filter((step) => step.type === 'teach')
      .flatMap((step) => step.cards.flatMap((card) => (card.morse ?? []).map((entry) => entry.symbol))),
  );
  const everything = [
    ...Object.keys(MORSE_LETTERS),
    ...Object.keys(MORSE_DIGITS),
    ...Object.keys(MORSE_PUNCTUATION),
    ...Object.keys(MORSE_PROSIGNS),
  ];
  const missing = everything.filter((symbol) => !taught.has(symbol));
  assert.deepEqual(missing, []);
});

test('morse curriculum: no level plays a character the learner has not met yet', () => {
  for (const lesson of MORSE_LEVELS) {
    if (lesson.morseKnown === null) continue;
    const known = new Set(lesson.morseKnown);
    const check = (pattern, where) =>
      forEachMorseGroup(pattern, (group) => {
        if (PROSIGN_PATTERNS.has(group)) return;
        const symbol = symbolFor(group);
        assert.ok(symbol && known.has(symbol), `${lesson.id} ${where}: "${group}" (${symbol}) is not known yet`);
      });
    for (const step of lesson.exercises) {
      if (step.type === 'teach') {
        step.cards.forEach((card) => (card.morse ?? []).forEach((entry) => check(entry.pattern, `card ${entry.symbol}`)));
      }
      if (step.type === 'multiple-choice' && step.morse) check(step.morse, `question "${step.prompt}"`);
      if (step.type === 'morse-tap') check(step.answer, `tap "${step.target}"`);
    }
  }
});

test('morse curriculum: every question has the right answer', () => {
  for (const lesson of MORSE_LEVELS) {
    for (const step of lesson.exercises) {
      if (step.type === 'morse-tap') {
        const single = /^(\S)(?: \(.+\))?$/.exec(step.target);
        if (single) assert.equal(step.answer, patternFor(single[1]), `${lesson.id} tap ${step.target}`);
        assert.doesNotMatch(step.answer, /[ /]/);
      }
      if (step.type !== 'multiple-choice') continue;
      if (step.prompt === 'Which character is this?') {
        assert.equal(symbolFor(step.morse), step.answer[0], `${lesson.id}: ${step.morse} → ${step.answer}`);
      }
      if (step.morse) {
        const decoded = decodeMorse(step.morse);
        if (step.options.includes(decoded)) assert.equal(step.answer, decoded, `${lesson.id}: ${step.morse}`);
      }
      if (step.prompt.startsWith('Which pattern is ')) {
        const symbol = step.prompt.slice('Which pattern is '.length).split(' ')[0].replace(/\?$/, '');
        assert.equal(step.answer, toGlyphs(patternFor(symbol)), `${lesson.id}: ${step.prompt}`);
      }
    }
  }
});

test('morse curriculum: prosign levels carry the right signals', () => {
  const prosignLevels = MORSE_LEVELS.filter((lesson) => lesson.kind === 'meaning');
  assert.ok(prosignLevels.length >= 5);
  const cards = prosignLevels.flatMap((lesson) => lesson.exercises[0].cards.flatMap((card) => card.morse ?? []));
  for (const entry of cards) {
    if (MORSE_PROSIGNS[entry.symbol]) assert.equal(entry.pattern, MORSE_PROSIGNS[entry.symbol], entry.symbol);
  }
  for (const code of ['AR', 'SK', 'BT', 'KN', 'AS', 'SOS', 'HH', 'CT']) {
    assert.ok(cards.some((entry) => entry.symbol === code), `${code} is taught`);
  }
});
