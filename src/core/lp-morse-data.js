/**
 * The Morse Code learning path: from "What is Morse code?" to a final capstone, 35 levels.
 *
 * Course shape (a person learning from age 0 — nothing is assumed):
 *   1. Getting started   — what Morse is, dit/dah, rhythm, learning by ear, the key
 *   2. The alphabet      — 26 letters in the Koch-style "Morse tree" order, with two checkpoints
 *   3. Numbers           — the digits (they follow a rule) and numbers in real messages
 *   4. Punctuation       — punctuation marks and prosigns
 *   5. Reading           — words, sentences and mixed messages
 *   6. Radio and reality — speed, ham radio language, Q-codes, call signs, real-world use
 *   7. Capstone
 *
 * Letters are taught in tree order (E T I A N M S U R W D K G O H V F L P J B X C Y Z Q): every
 * letter is its tree parent plus one dit or dah, so each new character is "almost known".
 * Levels are built once at module load and never mention their own number; ids are positional.
 */

import { encodeMorse, patternFor, soundOut, symbolFor, toGlyphs } from './morse.js';
import {
  choice,
  labelFor,
  listenChoice,
  matchSymbols,
  matchTerms,
  matchWords,
  morseEntry,
  optionsFor,
  patternChoice,
  readChoice,
  rotate,
  sayFor,
  similarSymbols,
  tapPattern,
  tapStep,
  teachStep,
  wordChoice,
} from './lp-morse-helpers.js';
import { CONCEPT_LEVELS, MEANING_LEVELS, WORD_LEVELS } from './lp-morse-concepts.js';

export const MORSE_MODE_ID = 'morse-code';

export const MORSE_LETTER_ORDER = Object.freeze('ETIANMSURWDKGOHVFLPJBXCYZQ'.split(''));

export const MORSE_UNITS = Object.freeze([
  Object.freeze({ number: 1, id: 'morse-unit-1', title: 'Getting started' }),
  Object.freeze({ number: 2, id: 'morse-unit-2', title: 'The alphabet' }),
  Object.freeze({ number: 3, id: 'morse-unit-3', title: 'Numbers' }),
  Object.freeze({ number: 4, id: 'morse-unit-4', title: 'Punctuation and prosigns' }),
  Object.freeze({ number: 5, id: 'morse-unit-5', title: 'Reading words and sentences' }),
  Object.freeze({ number: 6, id: 'morse-unit-6', title: 'Radio and the real world' }),
  Object.freeze({ number: 7, id: 'morse-unit-7', title: 'Capstone' }),
]);

/* ------------------------------------------------------------------ */
/* Letters                                                             */
/* ------------------------------------------------------------------ */

/** Groups follow MORSE_LETTER_ORDER; every bank word uses only letters known by that level. */
export const MORSE_LETTER_GROUPS = Object.freeze([
  {
    letters: ['E', 'T', 'I'],
    title: 'E, T and I',
    subtitle: 'The shortest signals',
    intro:
      'E is a single dit and T is a single dah — the two shortest characters, because they are the most common letters in English. Add one more dit to E and you get I.',
    tip: 'Say them out loud as you listen: “dit”, “dah”, “di-dit”. You are learning sounds, not dots.',
    words: [],
  },
  {
    letters: ['A', 'N', 'M'],
    title: 'A, N and M',
    subtitle: 'The two-signal letters',
    intro:
      'A is E plus a dah: “di-dah”. N is T plus a dit: “dah-dit”, the mirror image of A. M is T plus a dah: “dah-dah”.',
    tip: 'A and N are mirror images — “di-dah” and “dah-dit”. Hearing them one after the other is the best way to keep them apart.',
    words: ['TEA', 'MEAT', 'NAME', 'MINT', 'TIME', 'MAIN'],
  },
  {
    letters: ['S', 'U', 'R'],
    title: 'S, U and R',
    subtitle: 'Three signals, starting with dits',
    intro:
      'S is I plus a dit: three dits. U is I plus a dah: “di-di-dah”. R is A plus a dit: “di-dah-dit”.',
    tip: 'S is all dits, and U is S with the last dit swapped for a dah.',
    words: ['SUN', 'RAIN', 'STAR', 'TRUE', 'SEAT', 'MUST'],
  },
  {
    letters: ['W', 'D', 'K'],
    title: 'W, D and K',
    subtitle: 'More three-signal letters',
    intro:
      'W is A plus a dah: “di-dah-dah”. D is N plus a dit: “dah-di-dit”. K is N plus a dah: “dah-di-dah”.',
    tip: 'D and K both start with N’s “dah-dit” — only the last signal is different.',
    words: ['DARK', 'WEST', 'WIND', 'DRINK', 'DAWN', 'TASK'],
  },
  {
    letters: ['G', 'O', 'H'],
    title: 'G, O and H',
    subtitle: 'Dahs and a long row of dits',
    intro:
      'G is M plus a dit: “dah-dah-dit”. O is M plus a dah: three dahs. H is S plus a dit: four dits.',
    tip: 'O is three dahs in a row. H is four dits — the longest row of dits among the letters.',
    words: ['GOOD', 'MOON', 'SOUND', 'NIGHT', 'WORD', 'HOUSE'],
  },
  {
    letters: ['V', 'F', 'L'],
    title: 'V, F and L',
    subtitle: 'Letters with four signals',
    intro:
      'V is S plus a dah: three dits and a dah. F is U plus a dit: “di-di-dah-dit”. L is R plus a dit: “di-dah-di-dit”.',
    tip: 'V is the start of Beethoven’s Fifth Symphony: three short notes and one long one. In the Second World War it stood for Victory.',
    words: ['HELLO', 'FALL', 'LIVE', 'FIVE', 'VALUE', 'FOLD'],
  },
  {
    letters: ['P', 'J', 'B'],
    title: 'P, J and B',
    subtitle: 'More four-signal letters',
    intro:
      'P is W plus a dit: “di-dah-dah-dit”. J is W plus a dah: “di-dah-dah-dah”. B is D plus a dit: “dah-di-di-dit”.',
    tip: 'P and J both start with W’s “di-dah-dah”; the last signal tells them apart.',
    words: ['HELP', 'JUMP', 'BOLD', 'PLAN', 'BLUE', 'JOB'],
  },
  {
    letters: ['X', 'C', 'Y'],
    title: 'X, C and Y',
    subtitle: 'Letters that start with a dah',
    intro:
      'X is D plus a dah: “dah-di-di-dah”. C is K plus a dit: “dah-di-dah-dit”. Y is K plus a dah: “dah-di-dah-dah”.',
    tip: 'C and Y share K’s tune “dah-di-dah” at the start — listen for the last signal.',
    words: ['TAXI', 'CITY', 'EXACT', 'SIXTY', 'YELLOW', 'COOK'],
  },
  {
    letters: ['Z', 'Q'],
    title: 'Z and Q',
    subtitle: 'The last two letters',
    intro:
      'Z is G plus a dit: “dah-dah-di-dit”. Q is G plus a dah: “dah-dah-di-dah”. After this level you know the whole alphabet!',
    tip: 'Both start with G’s “dah-dah-dit”. Z adds a dit and Q adds a dah — listen for the last signal.',
    words: ['QUIZ', 'ZERO', 'QUICK', 'CRAZY', 'QUEEN', 'ZONE'],
  },
]);

const CHECKPOINTS = Object.freeze({
  first: {
    title: 'Checkpoint: your first 15 letters',
    subtitle: 'Read your first real words',
    xpReward: 30,
    intro:
      'You know 15 letters — more than half of the alphabet — and you can already read plenty of words with them. This level teaches nothing new: just listen, tap and read.',
    tip: 'If a letter slips past you, keep listening. The next letter matters more than the one you missed.',
    examples: ['DREAM', 'THUNDER'],
    words: ['STORM', 'MORNING', 'WINTER', 'GARDEN', 'SUNRISE', 'DREAM', 'THUNDER', 'HORSE'],
    listen: ['H', 'U', 'K'],
    tap: ['R'],
    read: ['G'],
    listenWords: ['STORM', 'MORNING', 'WINTER'],
    readWords: ['GARDEN', 'SUNRISE'],
    match: ['S', 'H', 'U', 'R', 'D', 'K'],
  },
  final: {
    title: 'Checkpoint: the whole alphabet',
    subtitle: 'All 26 letters',
    xpReward: 30,
    intro:
      'That is every letter! This checkpoint mixes all 26, so you can see how far you have come. Take it slowly — speed comes later.',
    tip: 'Letters that sound alike (F and L, B and X, C and Y, Z and Q) are the ones to practise most.',
    examples: ['BANJO', 'WIZARD'],
    words: ['QUIET', 'JACKET', 'ZEBRA', 'VOLCANO', 'PUZZLE', 'BANJO', 'WIZARD', 'SQUEEZE'],
    listen: ['V', 'P', 'C'],
    tap: ['Q'],
    read: ['X', 'Y'],
    listenWords: ['QUIET', 'JACKET', 'ZEBRA'],
    readWords: ['VOLCANO', 'PUZZLE'],
    match: ['B', 'F', 'J', 'L', 'X', 'Z'],
  },
});

/* ------------------------------------------------------------------ */
/* Digits and punctuation                                              */
/* ------------------------------------------------------------------ */

const DIGIT_LEVELS = Object.freeze([
  {
    digits: ['1', '2', '3', '4', '5'],
    title: 'Digits 1 to 5',
    subtitle: 'Count the dits',
    xpReward: 25,
    intro:
      'The digits follow a rule, so you do not have to memorise each one. Digit 1 starts with one dit, 2 starts with two dits, and so on up to 5, which is five dits. Fill the rest of the five signals with dahs.',
    tip: 'Use the rule as a shortcut: count the dits, then add dahs until there are five signals.',
    rule: {
      prompt: 'How many dits does the digit 3 start with?',
      options: ['1', '2', '3', '4'],
      answer: '3',
      explanation: '3 is •••▬▬ — three dits followed by two dahs.',
    },
    plan: [
      ['pattern', '4'],
      ['listen', '2'],
      ['listen', '5'],
      ['tap', '1'],
      ['tap', '3'],
      ['listen', '4'],
    ],
    numbers: [
      { value: '12', mode: 'listen', pool: ['12', '21', '13', '52'] },
      { value: '345', mode: 'read', pool: ['345', '354', '435', '344'] },
    ],
  },
  {
    digits: ['6', '7', '8', '9', '0'],
    title: 'Digits 6 to 0',
    subtitle: 'Now the dahs come first',
    xpReward: 25,
    intro:
      'The second half mirrors the first: digit 6 starts with one dah, 7 with two dahs, 8 with three and 9 with four. Fill the rest with dits. Zero is five dahs.',
    tip: 'Same rule, flipped: count the dahs, then add dits until there are five signals.',
    rule: {
      prompt: 'How many dahs does the digit 8 start with?',
      options: ['1', '2', '3', '4'],
      answer: '3',
      explanation: '8 is ▬▬▬•• — three dahs followed by two dits.',
    },
    plan: [
      ['pattern', '7'],
      ['listen', '6'],
      ['listen', '9'],
      ['listen', '0'],
      ['tap', '8'],
      ['tap', '0'],
      ['listen', '3'],
    ],
    numbers: [
      { value: '68', mode: 'listen', pool: ['68', '86', '69', '58'] },
      { value: '2090', mode: 'read', pool: ['2090', '2009', '2900', '2080'] },
    ],
  },
]);

const NUMBER_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five'];

function digitHint(digit) {
  const pattern = patternFor(digit);
  const lead = pattern.match(/^(\.+|-+)/)[0].length;
  const leadWord = pattern[0] === '.' ? 'dit' : 'dah';
  const restWord = pattern[0] === '.' ? 'dah' : 'dit';
  const rest = pattern.length - lead;
  const head = `${NUMBER_WORDS[lead]} ${leadWord}${lead > 1 ? 's' : ''}`;
  const text = rest > 0 ? `${head}, then ${NUMBER_WORDS[rest]} ${restWord}${rest > 1 ? 's' : ''}` : head;
  return text.charAt(0).toUpperCase() + text.slice(1);
}

const PUNCTUATION_LEVELS = Object.freeze([
  {
    symbols: ['.', ',', '?', '/'],
    hints: {
      '.': 'The letter A three times (AAA)',
      ',': 'M, I, M — “dah-dah, di-dit, dah-dah”',
      '?': 'I, M, I — “di-dit, dah-dah, di-dit”',
      '/': 'X followed by E',
    },
    title: 'Punctuation 1: . , ? /',
    subtitle: 'Full stop, comma, question mark and slash',
    xpReward: 30,
    intro:
      'Punctuation marks are longer — five or six signals — but each is a recognisable tune, and many are easiest to remember as two or three letters run together.',
    tip: 'Learn them as tunes. The full stop is three “di-dah”s in a row — the letter A three times.',
    plan: [
      ['listen', '.'],
      ['listen', '?'],
      ['pattern', ','],
      ['tap', '.'],
      ['tap', '?'],
      ['listen', '/'],
    ],
    words: [
      { value: 'WHO?', mode: 'listen', pool: ['WHO?', 'WHO.', 'WHO,', 'WHO/'] },
      { value: 'AND/OR', mode: 'read', pool: ['AND/OR', 'AND.OR', 'AND,OR', 'AND?OR'] },
    ],
  },
  {
    symbols: ["'", '!', '-', ':', '@'],
    hints: {
      "'": 'The digit 1 plus a dit',
      '!': 'K followed by W',
      '-': 'The digit 6 plus a dah',
      ':': 'O followed by S',
      '@': 'A and C run together — added in 2004 for email addresses',
    },
    reference: {
      body: 'You will rarely need these, but here they are for reference.',
      symbols: ['(', ')', '"', ';', '_', '$'],
      hints: {
        '(': 'Same signal as the KN prosign',
        ')': 'Like ( with a dah added',
        '"': 'Quotation mark',
        ';': 'Semicolon',
        _: 'Underscore',
        $: 'Dollar sign',
      },
    },
    title: 'Punctuation 2: \' ! - : @',
    subtitle: 'Apostrophe, exclamation mark, hyphen, colon and at sign',
    xpReward: 30,
    intro:
      'Five more marks, again easiest to learn as tunes or as signals you already know. The at sign was added in 2004 so that email addresses could be sent.',
    tip: 'The apostrophe is the digit 1 with an extra dit, and the hyphen is the digit 6 with an extra dah.',
    plan: [
      ['listen', "'"],
      ['listen', '-'],
      ['listen', ':'],
      ['pattern', '@'],
      ['tap', '-'],
    ],
    words: [
      { value: "IT'S", mode: 'listen', pool: ["IT'S", 'IT-S', 'IT:S', 'IT!S'] },
      { value: 'HELLO!', mode: 'read', pool: ['HELLO!', 'HELLO?', 'HELLO.', 'HELLO,'] },
      { value: 'ME@MAIL.COM', mode: 'read', pool: ['ME@MAIL.COM', 'ME@MAIL.NET', 'MI@MAIL.COM', 'ME@MALL.COM'] },
    ],
  },
]);

/* ------------------------------------------------------------------ */
/* Generators                                                          */
/* ------------------------------------------------------------------ */

/** Tree-parent hint: every letter is another letter plus one dit or dah. */
function treeHint(symbol) {
  const pattern = patternFor(symbol);
  if (pattern.length === 1) return pattern === '.' ? 'A single dit' : 'A single dah';
  const parent = symbolFor(pattern.slice(0, -1));
  return `${parent} + ${pattern.endsWith('.') ? 'dit' : 'dah'}`;
}

function planStep([kind, symbol], pool, seed) {
  switch (kind) {
    case 'listen':
      return listenChoice(symbol, pool, seed);
    case 'read':
      return readChoice(symbol, pool, seed);
    case 'pattern':
      return patternChoice(symbol, pool, seed);
    case 'tap':
      return tapStep(symbol);
    default:
      throw new Error(`Unknown Morse plan step: ${kind}`);
  }
}

function pickOthers(list, exclude, count, seed) {
  return rotate(
    [...new Set(list)].filter((item) => item !== exclude),
    seed,
  ).slice(0, count);
}

function symbolVocabulary(symbols) {
  return symbols.map((symbol) => ({ target: labelFor(symbol), translation: toGlyphs(patternFor(symbol)) }));
}

function exampleEntries(words, hint) {
  return words.map((word) => ({ symbol: word, pattern: encodeMorse(word), hint }));
}

function reviewLettersFor(letters, learned, count = 2) {
  const picks = [];
  for (const letter of letters) {
    const [closest] = similarSymbols(letter, learned, 1);
    if (closest && !picks.includes(closest)) picks.push(closest);
  }
  return picks.slice(0, count);
}

function buildLetterLevel(group, learned) {
  const { letters, words } = group;
  const known = [...learned, ...letters];
  const review = reviewLettersFor(letters, learned);
  const exercises = [
    teachStep([
      {
        icon: '📡',
        title: group.title,
        body: group.intro,
        morse: letters.map((letter) => morseEntry(letter, treeHint(letter))),
      },
      { icon: '💡', title: 'How to remember them', body: group.tip },
    ]),
    ...letters.map((letter, index) => listenChoice(letter, known, index)),
    ...letters.map((letter, index) =>
      index % 2 === 0 ? tapStep(letter) : patternChoice(letter, known, index),
    ),
  ];
  if (review[0]) exercises.push(listenChoice(review[0], known, letters.length));
  if (review[1]) exercises.push(readChoice(review[1], known, letters.length + 1));
  if (words.length >= 3) {
    exercises.push(wordChoice(words[0], words, 0, 'listen'));
    exercises.push(wordChoice(words[1], words, 1, 'read'));
  }
  exercises.push(matchSymbols([...letters, ...review]));
  return { exercises, vocabulary: symbolVocabulary(letters), taught: letters, known };
}

function buildCheckpoint(spec, learned) {
  const exercises = [
    teachStep([
      { icon: '🏁', title: spec.title, body: spec.intro },
      {
        icon: '📖',
        title: 'Reading words',
        body: 'Listen to the whole word first. Then say the letters out loud one by one, and finally say the word.',
        morse: exampleEntries(spec.examples, 'Press play and follow along'),
      },
      { icon: '💡', title: 'Remember', body: spec.tip },
    ]),
    ...spec.listen.map((letter, index) => listenChoice(letter, learned, index)),
    ...spec.tap.map((letter) => tapStep(letter)),
    ...spec.read.map((letter, index) => readChoice(letter, learned, index + 1)),
    ...spec.listenWords.map((word, index) => wordChoice(word, spec.words, index, 'listen')),
    ...spec.readWords.map((word, index) => wordChoice(word, spec.words, index + 2, 'read')),
    matchSymbols(spec.match),
  ];
  return {
    exercises,
    vocabulary: symbolVocabulary(spec.match),
    taught: [],
    known: [...learned],
  };
}

function buildDigitLevel(def, learnedDigits) {
  const pool = [...learnedDigits, ...def.digits];
  const exercises = [
    teachStep([
      { icon: '🔢', title: def.title, body: def.intro },
      {
        icon: '📡',
        title: 'The digits',
        morse: def.digits.map((digit) => morseEntry(digit, digitHint(digit))),
      },
      { icon: '💡', title: 'A shortcut', body: def.tip },
    ]),
    choice(def.rule),
    ...def.plan.map((step, index) => planStep(step, pool, index)),
    ...def.numbers.map((item, index) => wordChoice(item.value, item.pool, index, item.mode, 'number')),
    matchSymbols(def.digits, 'Match each digit with its Morse pattern'),
  ];
  return { exercises, vocabulary: symbolVocabulary(def.digits), taught: def.digits };
}

function buildPunctuationLevel(def, learnedMarks) {
  const pool = [...learnedMarks, ...def.symbols];
  const cards = [
    { icon: '✍️', title: def.title, body: def.intro },
    {
      icon: '📡',
      title: 'The marks',
      morse: def.symbols.map((symbol) => morseEntry(symbol, def.hints[symbol])),
    },
  ];
  if (def.reference) {
    cards.push({
      icon: '📚',
      title: 'Rarer marks (for reference)',
      body: def.reference.body,
      morse: def.reference.symbols.map((symbol) => morseEntry(symbol, def.reference.hints[symbol])),
    });
  }
  cards.push({ icon: '💡', title: 'Remember', body: def.tip });
  const exercises = [
    teachStep(cards),
    ...def.plan.map((step, index) => planStep(step, pool, index)),
    ...def.words.map((item, index) => wordChoice(item.value, item.pool, index, item.mode, 'message')),
    matchSymbols(def.symbols, 'Match each mark with its Morse pattern'),
  ];
  return {
    exercises,
    vocabulary: symbolVocabulary(def.symbols),
    taught: [...def.symbols, ...(def.reference?.symbols ?? [])],
  };
}

function buildConceptLevel(def) {
  const exercises = [
    teachStep(def.teach),
    ...def.quiz,
    matchTerms(def.match, def.matchPrompt ?? 'Match each term with its meaning'),
  ];
  return { exercises, vocabulary: def.vocabulary ?? [], taught: [] };
}

function buildMeaningLevel(def, extraItems) {
  const { items } = def;
  const everything = [...items, ...extraItems];
  const patternOf = (item) => item.pattern ?? encodeMorse(item.code);
  const cards = [
    { icon: '📖', title: def.title, body: def.intro },
    {
      icon: '🔊',
      title: 'Hear them',
      morse: items.map((item) => ({
        symbol: item.code,
        pattern: patternOf(item),
        say: sayFor(patternOf(item)),
        hint: item.meaning,
      })),
    },
  ];
  if (def.also) {
    cards.push({
      icon: '🔁',
      title: def.also.title,
      body: def.also.body,
      morse: def.also.symbols.map((symbol) => morseEntry(symbol, def.also.hints[symbol])),
    });
  }
  cards.push({ icon: '💡', title: 'Remember', body: def.tip });

  const exercises = [teachStep(cards)];
  items.forEach((item, index) => {
    exercises.push(
      choice({
        prompt: item.pattern ? 'What does this signal mean?' : 'What does this message mean?',
        morse: patternOf(item),
        mode: 'listen',
        options: optionsFor(
          item.meaning,
          pickOthers(
            everything.map((entry) => entry.meaning),
            item.meaning,
            3,
            index,
          ),
          index,
        ),
        answer: item.meaning,
        explanation: `${item.code} means “${item.meaning}”.`,
      }),
    );
  });
  let reversed = 0;
  items.forEach((item, index) => {
    if (index % 2 === 1 && reversed < 3) {
      reversed += 1;
      exercises.push(
        choice({
          prompt: `Which one means “${item.meaning}”?`,
          options: optionsFor(
            item.code,
            pickOthers(
              everything.map((entry) => entry.code),
              item.code,
              3,
              index + 1,
            ),
            index + 1,
          ),
          answer: item.code,
          explanation: `${item.code} means “${item.meaning}”.`,
        }),
      );
    }
  });
  for (const code of def.tapCodes ?? []) {
    const item = items.find((entry) => entry.code === code);
    exercises.push(
      tapPattern(
        item.code,
        item.pattern,
        `${item.code} is ${toGlyphs(item.pattern)} — “${soundOut(item.pattern)}”, sent as one signal with no gaps.`,
        `Tap ${item.code} as one signal — no gaps inside`,
      ),
    );
  }
  exercises.push(
    matchTerms(
      items.map((item) => [item.code, item.meaning]),
      'Match each code with its meaning',
    ),
  );
  return {
    exercises,
    vocabulary: items.map((item) => ({ target: item.code, translation: item.meaning })),
    taught: def.also?.symbols ?? [],
  };
}

function buildWordLevel(def) {
  const noun = def.noun ?? 'word';
  const examples = def.words.filter((word) => !def.listen.includes(word) && !def.read.includes(word)).slice(0, 2);
  const exercises = [
    teachStep([
      { icon: '📖', title: def.title, body: def.intro },
      {
        icon: '🎧',
        title: 'How it sounds',
        body: 'Characters are 3 units apart and words are 7 units apart. Press play and follow along.',
        morse: exampleEntries(examples, `Try to hear the ${noun} as one tune`),
      },
      { icon: '💡', title: 'Remember', body: def.tip },
    ]),
    ...def.listen.map((word, index) => wordChoice(word, def.words, index, 'listen', noun)),
    ...def.read.map((word, index) => wordChoice(word, def.words, index + 1, 'read', noun)),
    matchWords(def.match, def.matchPrompt ?? 'Match each word with its Morse pattern'),
  ];
  return {
    exercises,
    vocabulary: def.words
      .filter((word) => word.length <= 8)
      .slice(0, 6)
      .map((word) => ({ target: word, translation: toGlyphs(encodeMorse(word)) })),
    taught: [],
  };
}

/* ------------------------------------------------------------------ */
/* Composition                                                         */
/* ------------------------------------------------------------------ */

export function buildMorseLessons() {
  const lessons = [];
  const known = [];

  const add = (unit, kind, def, built, { tracksKnown = true } = {}) => {
    for (const symbol of built.taught) {
      if (!known.includes(symbol)) known.push(symbol);
    }
    const number = lessons.length + 1;
    lessons.push({
      id: `level-${number}`,
      modeId: MORSE_MODE_ID,
      levelNumber: number,
      unitId: MORSE_UNITS[unit - 1].id,
      unitNumber: unit,
      unitTitle: MORSE_UNITS[unit - 1].title,
      kind,
      title: `Level ${number} · ${def.title}`,
      shortTitle: def.title,
      subtitle: def.subtitle,
      xpReward: def.xpReward,
      tip: def.tip,
      vocabulary: built.vocabulary,
      sourceLevel: null,
      morseKnown: tracksKnown ? [...known] : null,
      morseTaught: [...built.taught],
      exercises: built.exercises,
    });
  };

  // 1. Getting started — pure signals, no characters yet
  for (const key of ['intro', 'signals', 'rhythm', 'byEar', 'keys']) {
    add(1, 'concept', CONCEPT_LEVELS[key], buildConceptLevel(CONCEPT_LEVELS[key]), { tracksKnown: false });
  }

  // 2. The alphabet
  const learnedLetters = [];
  MORSE_LETTER_GROUPS.forEach((group, index) => {
    const built = buildLetterLevel(group, learnedLetters);
    add(2, 'letters', { ...group, xpReward: 25 }, built);
    learnedLetters.push(...group.letters);
    if (index === 4) add(2, 'checkpoint', CHECKPOINTS.first, buildCheckpoint(CHECKPOINTS.first, learnedLetters));
    if (index === MORSE_LETTER_GROUPS.length - 1) {
      add(2, 'checkpoint', CHECKPOINTS.final, buildCheckpoint(CHECKPOINTS.final, learnedLetters));
    }
  });

  // 3. Numbers
  const learnedDigits = [];
  for (const def of DIGIT_LEVELS) {
    add(3, 'digits', def, buildDigitLevel(def, learnedDigits));
    learnedDigits.push(...def.digits);
  }
  add(3, 'concept', CONCEPT_LEVELS.numbersInUse, buildConceptLevel(CONCEPT_LEVELS.numbersInUse));

  // 4. Punctuation and prosigns
  const learnedMarks = [];
  for (const def of PUNCTUATION_LEVELS) {
    add(4, 'punctuation', def, buildPunctuationLevel(def, learnedMarks));
    learnedMarks.push(...def.symbols);
  }
  add(4, 'meaning', MEANING_LEVELS.prosigns, buildMeaningLevel(MEANING_LEVELS.prosigns, []));
  add(
    4,
    'meaning',
    MEANING_LEVELS.alarms,
    buildMeaningLevel(MEANING_LEVELS.alarms, MEANING_LEVELS.prosigns.items),
  );

  // 5. Reading words and sentences
  for (const key of ['shortWords', 'everydayWords', 'sentences', 'messages']) {
    add(5, 'words', WORD_LEVELS[key], buildWordLevel(WORD_LEVELS[key]));
  }

  // 6. Radio and the real world
  add(6, 'concept', CONCEPT_LEVELS.wpm, buildConceptLevel(CONCEPT_LEVELS.wpm));
  add(6, 'meaning', MEANING_LEVELS.radioBasics, buildMeaningLevel(MEANING_LEVELS.radioBasics, []));
  add(6, 'meaning', MEANING_LEVELS.qCodes, buildMeaningLevel(MEANING_LEVELS.qCodes, []));
  add(
    6,
    'meaning',
    MEANING_LEVELS.everydayAbbreviations,
    buildMeaningLevel(MEANING_LEVELS.everydayAbbreviations, []),
  );
  add(6, 'concept', CONCEPT_LEVELS.phonetic, buildConceptLevel(CONCEPT_LEVELS.phonetic));
  add(6, 'concept', CONCEPT_LEVELS.conversation, buildConceptLevel(CONCEPT_LEVELS.conversation));
  add(6, 'concept', CONCEPT_LEVELS.realWorld, buildConceptLevel(CONCEPT_LEVELS.realWorld));

  // 7. Capstone
  add(7, 'capstone', CONCEPT_LEVELS.capstone, buildConceptLevel(CONCEPT_LEVELS.capstone));

  return lessons;
}

function deepFreeze(value) {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.freeze(value);
    for (const item of Object.values(value)) deepFreeze(item);
  }
  return value;
}

/** Shared, read-only lessons: the runner never mutates them, and a frozen tree makes any such bug loud. */
export const MORSE_LEVELS = deepFreeze(buildMorseLessons());
export const MORSE_LEVEL_COUNT = MORSE_LEVELS.length;
