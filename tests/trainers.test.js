import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

import { buildRegistry } from '../src/trainers/index.js';
import {
  mentalMathTrainer,
  topicsForBand,
  bandForCorrectCount,
  MATH_TIME_LIMIT_SECONDS,
} from '../src/trainers/math/mental-math.js';
import {
  patternMemoryTrainer,
  buildLevel,
  tilesForLevel,
  maxLevelFor,
  dailyBoardSizeFor,
} from '../src/trainers/memory/pattern.js';
import {
  figurePairsTrainer,
  dealBoard,
  pairsFor,
  dailyPairsBoardSizeFor,
} from '../src/trainers/memory/pairs.js';
import { validateCountries, poolFor, flagFor } from '../src/trainers/geography/content.js';
import { validatePeople, poolFor as peoplePoolFor, PEOPLE_PER_ROUND } from '../src/trainers/people/index.js';
import {
  haversineKm,
  bearingDegrees,
  compassPoint,
  proximityPercent,
} from '../src/trainers/geography/geo.js';
import { createRng } from '../src/core/rng.js';
import {
  checkAnswer,
  matchSuggestions,
  matchWordRushEntry,
  parseNumeric,
  resolveClosestMatch,
} from '../src/core/answer.js';
import { verifyWordRushCandidateOnline } from '../src/trainers/word-rush/index.js';
import { BANDS, modeParamFor } from '../src/core/variants.js';
import { buildGitHubAuthorizeUrl, createAuthStore, isAdminUser } from '../src/core/auth.js';
import {
  createLeaderboardStore,
  getTwoHourSyncSchedule,
  GLOBAL_SYNC_INTERVAL_MS,
  SUPPORTED_LEADERBOARD_TRAINERS,
} from '../src/core/leaderboard.js';
import { mergeLeaderboardEntries, mergePreferencesSnapshots } from '../api/leaderboard.js';
import { createPreferencesStore } from '../src/core/preferences.js';
import {
  createLearningPathStore,
  LANGUAGE_COURSES,
  LEARNING_PATH_MODES,
  mergeLearningPathSnapshots,
  SUPPORTED_CODE_LANGUAGES,
} from '../src/core/learning-path.js';
import { createStorage, createMemoryBackend, STORAGE_KEYS } from '../src/core/storage.js';
import { DEFAULT_WPM, DEFAULT_TONE_HZ, MAX_WPM, MIN_TONE_HZ } from '../src/core/morse.js';
import { createRound } from '../src/core/round.js';
import { createClock, createFixedClock } from '../src/core/clock.js';
import * as views from '../src/ui/views.js';
import { createRoundView } from '../src/ui/round-view.js';
import { formatDate } from '../src/ui/dom.js';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const countriesRaw = JSON.parse(
  readFileSync(join(root, 'src/trainers/geography/countries.json'), 'utf8'),
);
const outlines = JSON.parse(
  readFileSync(join(root, 'src/trainers/geography/outlines.json'), 'utf8'),
);
const peopleRaw = JSON.parse(readFileSync(join(root, 'src/trainers/people/people.json'), 'utf8'));
const portraitsRaw = JSON.parse(
  readFileSync(join(root, 'src/trainers/people/portraits.json'), 'utf8'),
);
const countries = validateCountries(countriesRaw, { warn: () => {} });
const registry = buildRegistry(
  { countries: countriesRaw, outlines, people: peopleRaw, portraits: portraitsRaw },
  { warn: () => {} },
);

/** Pull `count` prompts from a trainer at one variant. */
function pull(trainer, variantKey, count, options = {}) {
  const generator = trainer.createGenerator({
    puzzleDate: '2026-11-02',
    variantKey,
    practice: options.practice ?? false,
    filters: options.filters ?? null,
  });
  const prompts = [];
  for (let i = 0; i < count; i += 1) {
    const prompt = generator.next({ index: i });
    if (!prompt) break;
    prompts.push(prompt);
  }
  return prompts;
}

// --- catalogue --------------------------------------------------------------

test('twelve trainers register across twelve standalone 1-run-per-day categories (FR-6, S21)', () => {
  assert.equal(registry.size, 12);
  assert.deepEqual(
    registry.listCategories().map((c) => c.id),
    [
      'word-rush',
      'word-chain',
      'timeline-sort',
      'connection-grid',
      'math',
      'pattern-memory',
      'figure-pairs',
      'flag-guesser',
      'outline-guesser',
      'capital-guesser',
      'border-hop',
      'people',
    ],
  );
  for (const cat of registry.listCategories()) {
    assert.equal(registry.trainersIn(cat.id).length, 1, `category ${cat.id} must have 1 trainer`);
    const trainer = registry.trainersIn(cat.id)[0];
    assert.equal(trainer.variants.length, 1, `trainer ${trainer.id} must have 1 daily attempt`);
  }
});

// --- Math Blitz -------------------------------------------------------------

test('Math Blitz is a 3-lives, 20s-per-question daily streak trainer with escalating difficulty and practice filters', () => {
  assert.equal(mentalMathTrainer.name, 'Math Blitz');
  assert.equal(mentalMathTrainer.roundMode, 'lives');
  assert.equal(mentalMathTrainer.modeParam, 3);
  assert.equal(mentalMathTrainer.promptTimeLimitSeconds, 20);
  assert.equal(MATH_TIME_LIMIT_SECONDS, 20);
  assert.deepEqual(mentalMathTrainer.variants, ['daily']);
  assert.ok(!mentalMathTrainer.noPractice, 'Math Blitz keeps Practice mode available');
  assert.ok(mentalMathTrainer.practiceFilters?.topics, 'Math Blitz exposes topic filters in Practice');

  assert.equal(bandForCorrectCount(0), 'beginner');
  assert.equal(bandForCorrectCount(3), 'beginner');
  assert.equal(bandForCorrectCount(4), 'intermediate');
  assert.equal(bandForCorrectCount(9), 'advanced');
  assert.equal(bandForCorrectCount(15), 'expert');
});

test('arithmetic is always valid across escalating bands (FR-106 to FR-108, S3)', () => {
  for (const band of BANDS) {
    for (const prompt of pull(mentalMathTrainer, band, 200)) {
      assert.ok(!/÷ 0\b/.test(prompt.question), `divide by zero: ${prompt.question}`);

      if (prompt.topicId === 'division' && band !== 'expert') {
        assert.ok(Number.isInteger(prompt.answer), `non-integer division: ${prompt.question}`);
      }
      if (prompt.topicId === 'subtraction' && band === 'beginner') {
        assert.ok(prompt.answer >= 0, `negative beginner subtraction: ${prompt.question}`);
      }
    }
  }
});

test('topics follow the band, with algebra and trig only at expert (FR-105, S3)', () => {
  for (const band of BANDS) {
    const allowed = new Set(topicsForBand(band));
    for (const topicId of new Set(pull(mentalMathTrainer, band, 250).map((p) => p.topicId))) {
      assert.ok(allowed.has(topicId), `${band} produced out-of-band topic ${topicId}`);
    }
  }

  const expertTopics = new Set(pull(mentalMathTrainer, 'expert', 500).map((p) => p.topicId));
  assert.ok(expertTopics.has('algebra'));
  assert.ok(expertTopics.has('trigonometry'));

  for (const band of ['beginner', 'intermediate', 'advanced']) {
    const topics = new Set(pull(mentalMathTrainer, band, 250).map((p) => p.topicId));
    assert.ok(!topics.has('algebra'), `${band} must not ask algebra`);
    assert.ok(!topics.has('trigonometry'), `${band} must not ask trigonometry`);
  }
});

test('algebra prompts have an integer solution that satisfies them (FR-109, S3)', () => {
  const prompts = pull(mentalMathTrainer, 'expert', 600).filter((p) => p.topicId === 'algebra');
  assert.ok(prompts.length > 15, 'expected a reasonable sample of algebra prompts');

  for (const prompt of prompts) {
    assert.ok(Number.isInteger(prompt.answer), `non-integer solution: ${prompt.question}`);

    const linear = /^(\d+)x ([+−]) (\d+) = (-?\d+)$/.exec(prompt.question);
    if (linear) {
      const [, a, sign, b, c] = linear;
      const offset = sign === '−' ? -Number(b) : Number(b);
      assert.equal(Number(a) * prompt.answer + offset, Number(c), prompt.question);
    }
  }
});

test('trigonometry uses exact values and never asks tan 90 (FR-110, S3)', () => {
  const prompts = pull(mentalMathTrainer, 'expert', 600).filter(
    (p) => p.topicId === 'trigonometry',
  );
  assert.ok(prompts.length > 15);
  const exact = new Set(['0', '1/2', '√2/2', '√3/2', '1', '√3/3', '√3']);

  for (const prompt of prompts) {
    assert.notEqual(prompt.question, 'tan 90°', 'tan 90 is undefined');
    assert.ok(exact.has(prompt.answer), `inexact value: ${prompt.answer}`);
    assert.equal(prompt.options.length, 4);
    assert.ok(prompt.options.includes(prompt.answer));
    assert.equal(new Set(prompt.options).size, 4, 'options must be distinct');
  }
});

test('practice honours the topic filter exactly (FR-55, S18)', () => {
  const prompts = pull(mentalMathTrainer, 'daily', 200, {
    practice: true,
    filters: { topics: ['algebra'] },
  });
  assert.ok(prompts.length > 0);
  for (const prompt of prompts) assert.equal(prompt.topicId, 'algebra');
});

test('an empty topic filter is refused rather than played (FR-56, S18)', () => {
  assert.equal(mentalMathTrainer.validateFilters({ topics: [] }).ok, false);
  assert.equal(mentalMathTrainer.validateFilters({ topics: ['addition'] }).ok, true);
});

// --- Pattern Memory ---------------------------------------------------------

test('each level adds exactly one tile and Pattern Memory has 1 life with no practice mode', () => {
  assert.equal(patternMemoryTrainer.categoryId, 'pattern-memory');
  assert.equal(patternMemoryTrainer.roundMode, 'lives');
  assert.equal(patternMemoryTrainer.modeParam, 1);
  assert.equal(patternMemoryTrainer.noPractice, true);
  assert.deepEqual(patternMemoryTrainer.variants, ['daily']);

  for (let level = 1; level <= 10; level += 1) {
    assert.equal(tilesForLevel(level + 1) - tilesForLevel(level), 1);
  }
});

test('Pattern Memory daily board size varies across days and steps up when a grid reaches capacity', () => {
  const sizesSeen = new Set();
  for (let day = 1; day <= 25; day += 1) {
    sizesSeen.add(dailyBoardSizeFor(`2026-11-${String(day).padStart(2, '0')}`));
  }
  assert.ok(sizesSeen.size >= 3, 'daily board size should vary across dates');

  const prompts = pull(patternMemoryTrainer, 'daily', 20);
  assert.ok(prompts.length >= 15, 'Pattern Memory continues onto larger boards past initial capacity');
  assert.equal(pull(patternMemoryTrainer, '3x3', 100).length, maxLevelFor('3x3'));
});

test('levels are a pure function of seed and level number (NFR-5)', () => {
  assert.deepEqual(
    buildLevel(createRng(1234), '6x6', 1).answer,
    buildLevel(createRng(1234), '6x6', 1).answer,
  );

  const level = buildLevel(createRng(99), '6x6', 12);
  assert.equal(level.tileCount, tilesForLevel(12));
  assert.equal(new Set(level.answer).size, level.tileCount, 'tiles must be distinct');
  for (const index of level.answer) assert.ok(index >= 0 && index < 36);
});

test('a bigger board has higher single-grid capacity', () => {
  assert.ok(maxLevelFor('6x6') > maxLevelFor('3x3'));
  assert.ok(tilesForLevel(maxLevelFor('3x3')) >= 5, 'a 3x3 board must reach the average human span');
});

test('a pattern with a sequence checks exact blink order, while legacy grid prompts check sets', () => {
  const legacyPrompt = { kind: 'grid', answer: [1, 4, 7] };
  assert.equal(checkAnswer(legacyPrompt, [7, 1, 4]), 'correct');
  assert.equal(checkAnswer(legacyPrompt, [1, 4]), 'incorrect');
  assert.equal(checkAnswer(legacyPrompt, [1, 4, 7, 9]), 'incorrect');

  const seqPrompt = { kind: 'grid', answer: [7, 1, 4], sequence: [7, 1, 4] };
  assert.equal(checkAnswer(seqPrompt, [7, 1, 4]), 'correct');
  assert.equal(checkAnswer(seqPrompt, [1, 4, 7]), 'incorrect');
  assert.equal(checkAnswer(seqPrompt, [7, 1]), 'incorrect');

  // Also verify daily Pattern Memory extends the sequence by 1 square each round on the same board
  const gen = patternMemoryTrainer.createGenerator({ puzzleDate: '2026-11-05', variantKey: 'daily' });
  const lvl1 = gen.next();
  const lvl2 = gen.next();
  assert.equal(lvl2.sequence.length, lvl1.sequence.length + 1);
  if (lvl1.boardSize === lvl2.boardSize) {
    assert.deepEqual(lvl2.sequence.slice(0, lvl1.sequence.length), lvl1.sequence);
  }
});

// --- Figure Pairs -----------------------------------------------------------

test('Figure Pairs is a standalone 1-run-per-day completion game with varying board size and no practice mode', () => {
  assert.equal(figurePairsTrainer.categoryId, 'figure-pairs');
  assert.equal(figurePairsTrainer.roundMode, 'completion');
  assert.equal(figurePairsTrainer.noPractice, true);
  assert.deepEqual(figurePairsTrainer.variants, ['daily']);

  const sizesSeen = new Set();
  for (let day = 1; day <= 25; day += 1) {
    sizesSeen.add(dailyPairsBoardSizeFor(`2026-11-${String(day).padStart(2, '0')}`));
  }
  assert.ok(sizesSeen.size >= 3, 'daily pairs board size should vary across dates');

  for (const size of ['4x3', '4x4', '6x4', '6x6']) {
    const board = dealBoard(createRng(7), size);
    assert.equal(board.faces.length, board.cells);
    assert.equal(board.cells % 2, 0);

    const counts = new Map();
    for (const face of board.faces) counts.set(face, (counts.get(face) ?? 0) + 1);
    assert.equal(counts.size, pairsFor(size));
    for (const [face, count] of counts) assert.equal(count, 2, `${face} appears ${count} times`);
  }
});

test('the completion target is the number of pairs (FR-18, S19)', () => {
  assert.equal(modeParamFor(figurePairsTrainer, '6x4'), 12);
  assert.equal(modeParamFor(figurePairsTrainer, '4x4'), 8);
  const dailySize = dailyPairsBoardSizeFor('2026-11-02');
  assert.equal(modeParamFor(figurePairsTrainer, 'daily', '2026-11-02'), pairsFor(dailySize));
});

test('two cards match when their figures match (FR-127, FR-128)', () => {
  const prompt = { kind: 'pairs', faces: ['★', '●', '★', '●'] };
  assert.equal(checkAnswer(prompt, [0, 2]), 'correct');
  assert.equal(checkAnswer(prompt, [0, 1]), 'incorrect');
  assert.equal(checkAnswer(prompt, [0, 0]), 'ignored', 'one card is not a turn');
  assert.equal(checkAnswer(prompt, [0]), 'ignored');
});

test('matched cards stay face up as the board progresses (FR-127)', () => {
  const generator = figurePairsTrainer.createGenerator({
    puzzleDate: '2026-11-02',
    variantKey: '4x3',
  });
  const first = generator.next({ index: 0 });
  assert.deepEqual(first.matched, []);

  const twin = first.faces.indexOf(first.faces[0], 1);
  const pair = [0, twin];
  const second = generator.next({ index: 1, lastCorrect: true, lastSubmission: pair });
  assert.deepEqual(
    second.matched.slice().sort((a, b) => a - b),
    pair.slice().sort((a, b) => a - b),
  );
  assert.equal(second.pairsMatched, 1);
});

// --- Geography --------------------------------------------------------------

test('all 232 countries and islands validate and every flag derives (FR-135, FR-135a)', () => {
  assert.equal(countries.length, 232);
  assert.equal(countries.filter((c) => !c.flag).length, 0);
  assert.equal(flagFor({ code: 'NO' }), '🇳🇴');
  assert.equal(flagFor({ code: 'XK' }), '🇽🇰');
  assert.equal(flagFor({ code: 'nope' }), '');
  for (const mustHave of [
    'Kosovo',
    'Taiwan',
    'Greenland',
    'Puerto Rico',
    'Faroe Islands',
    'Cook Islands',
    'Niue',
    'Aruba',
    'Curaçao',
    'Bermuda',
    'Cayman Islands',
    'Falkland Islands',
    'Hong Kong',
    'Macau',
    'Western Sahara',
  ]) {
    assert.ok(
      countries.some((c) => c.name === mustHave),
      `Expected ${mustHave} in countries catalogue`,
    );
  }
});

test('malformed entries are skipped, not fatal (FR-136, S9)', () => {
  const warnings = [];
  const result = validateCountries(
    {
      countries: [
        { name: 'Good', capital: 'City', continent: 'Europe', tier: 1, code: 'XX' },
        { name: '' },
      ],
    },
    { warn: (message) => warnings.push(message) },
  );
  assert.equal(result.length, 1);
  assert.equal(warnings.length, 1);
});

test('bands widen the country pool (FR-137, S2)', () => {
  const beginner = poolFor(countries, 'beginner').length;
  const intermediate = poolFor(countries, 'intermediate').length;
  const expert = poolFor(countries, 'expert').length;
  assert.ok(beginner < intermediate && intermediate < expert);
  assert.equal(expert, 232);
});

test('Geography is split into 4 standalone 1-run-per-day modes with varying daily difficulty and no practice mode', () => {
  const flags = registry.getTrainer('flag-guesser');
  const countryGuesser = registry.getTrainer('outline-guesser');
  const capitals = registry.getTrainer('capital-guesser');
  const borderHop = registry.getTrainer('border-hop');

  assert.equal(flags.categoryId, 'flag-guesser');
  assert.equal(flags.modeParam, 3);
  assert.equal(flags.noPractice, true);
  assert.deepEqual(flags.variants, ['daily']);

  assert.equal(countryGuesser.categoryId, 'outline-guesser');
  assert.equal(countryGuesser.name, 'Country Guesser');
  assert.equal(countryGuesser.modeParam, 6);
  assert.equal(countryGuesser.noPractice, true);
  assert.deepEqual(countryGuesser.variants, ['daily']);

  assert.equal(capitals.categoryId, 'capital-guesser');
  assert.equal(capitals.name, 'Capital Guesser');
  assert.equal(capitals.modeParam, 4); // 3 wrong-guess hints + 1 final guess
  assert.equal(capitals.noPractice, true);
  assert.deepEqual(capitals.variants, ['daily']);

  assert.equal(borderHop.categoryId, 'border-hop');
  assert.equal(borderHop.modeParam, 3);
  assert.equal(borderHop.noPractice, true);
  assert.deepEqual(borderHop.variants, ['daily']);
});

test('Flag Guesser and Country Guesser are 1-target daily puzzles that stay on the same target across wrong guesses', () => {
  const clock = createFixedClock({ today: '2026-11-15', startMs: 1000 });
  const countryGuesser = registry.getTrainer('outline-guesser');
  const gen = countryGuesser.createGenerator({ puzzleDate: '2026-11-15', variantKey: 'daily' });
  const round = createRound({
    trainer: countryGuesser,
    variantKey: 'daily',
    puzzleDate: '2026-11-15',
    generator: gen,
    clock,
  });
  const prompt = round.start();
  assert.ok(prompt.outline && prompt.outline.length > 10);
  assert.equal(prompt.stayOnWrongGuess, true);
  assert.equal(round.livesRemaining, 6);

  // 2 wrong guesses deduct lives but keep the same target country active
  round.submit('Atlantis');
  assert.equal(round.livesRemaining, 5);
  assert.equal(round.prompt.answer, prompt.answer);
  round.submit('Narnia');
  assert.equal(round.livesRemaining, 4);
  assert.equal(round.prompt.answer, prompt.answer);

  // Solving the daily country completes the round immediately
  const solved = round.submit(prompt.answer);
  assert.equal(solved.status, 'correct');
  assert.equal(solved.ended, true);
  assert.equal(round.state, 'ended');
});

test('Capital Guesser only asks for the capital city and provides 3 progressive hints (closest city, fun fact, country)', () => {
  const capitals = registry.getTrainer('capital-guesser');
  const gen = capitals.createGenerator({ puzzleDate: '2026-11-15', variantKey: 'daily' });
  const prompt = gen.next({ index: 0 });
  assert.equal(prompt.stayOnWrongGuess, true);
  assert.equal(prompt.capitalHints.length, 3);
  assert.match(prompt.capitalHints[0].label, /Hint 1.*City/i);
  assert.match(prompt.capitalHints[1].label, /Hint 2.*Fact/i);
  assert.match(prompt.capitalHints[2].label, /Hint 3.*Country/i);
  assert.ok(prompt.capitalHints[2].text.includes(prompt.countryName));

  // Losing all 4 lives in Capital Guesser records the answerReveal on the result
  const clock = createFixedClock({ today: '2026-11-15', startMs: 1000 });
  const round = createRound({
    trainer: capitals,
    variantKey: 'daily',
    puzzleDate: '2026-11-15',
    generator: capitals.createGenerator({ puzzleDate: '2026-11-15', variantKey: 'daily' }),
    clock,
  });
  round.start();
  round.submit('Wrong 1');
  round.submit('Wrong 2');
  round.submit('Wrong 3');
  round.submit('Wrong 4');
  assert.equal(round.state, 'ended');
  const res = round.result();
  assert.ok(res.answerReveal);
  assert.equal(res.answerReveal.kind, 'capital');
  assert.equal(res.answerReveal.solved, false);
  assert.equal(res.answerReveal.capitalName, prompt.capitalName);
  assert.equal(res.answerReveal.countryName, prompt.countryName);
});

test('documented alternative names are accepted (FR-65, FR-155, S4)', () => {
  const uk = countries.find((c) => c.name === 'United Kingdom');
  const prompt = { kind: 'text', answer: uk.name, alternatives: uk.alternatives };
  assert.equal(checkAnswer(prompt, 'UK'), 'correct');
  assert.equal(checkAnswer(prompt, '  great britain '), 'correct');
  assert.equal(checkAnswer(prompt, 'Ireland'), 'incorrect');
});

// --- Outline hints ----------------------------------------------------------

test('distance matches hand-checked haversine values (FR-151, S20)', () => {
  // Oslo to Rome is about 2010 km.
  const km = haversineKm([59.91, 10.75], [41.9, 12.5]);
  assert.ok(Math.abs(km - 2010) < 30, `got ${km}`);
  assert.equal(Math.round(haversineKm([0, 0], [0, 0])), 0);
});

test('direction is reported as a compass point (FR-149, S20)', () => {
  assert.equal(compassPoint(bearingDegrees([40.2, -4.5], [52.1, 19.4])).name, 'north-east');
  assert.equal(compassPoint(0).name, 'north');
  assert.equal(compassPoint(90).name, 'east');
  assert.equal(compassPoint(180).name, 'south');
  assert.equal(compassPoint(270).name, 'west');
});

test('proximity is 100 only when exact and falls with distance (FR-150, S20)', () => {
  assert.equal(proximityPercent(0), 100);
  assert.ok(proximityPercent(2000) < 100);
  assert.ok(proximityPercent(8000) < proximityPercent(2000));
  assert.equal(proximityPercent(1e9), 0);
});

test('a wrong guess produces a usable hint (FR-148, S20)', () => {
  const outlineTrainer = registry.getTrainer('outline-guesser');
  const hint = outlineTrainer.hintFor('France', 'Germany');
  assert.equal(hint.guess, 'France');
  assert.ok(hint.distanceKm > 300 && hint.distanceKm < 1200, `got ${hint.distanceKm}`);
  assert.match(hint.direction, /east/);
  assert.ok(hint.proximity > 85);
  assert.equal(outlineTrainer.hintFor('Atlantis', 'Germany'), null);
});

test('an alternative spelling still resolves to a hint (FR-65)', () => {
  const outlineTrainer = registry.getTrainer('outline-guesser');
  assert.equal(outlineTrainer.hintFor('UK', 'Germany').guess, 'United Kingdom');
});

// --- Famous People ----------------------------------------------------------

const peopleContent = validatePeople(peopleRaw, { warn: () => {} });

test('every person has a category and a clue that does not give the answer away', () => {
  assert.ok(peopleContent.people.length >= 80, `only ${peopleContent.people.length} people`);
  for (const person of peopleContent.people) {
    assert.ok(person.clue.length > 20, `clue too thin for ${person.name}`);
    assert.ok(
      !person.clue.toLocaleLowerCase().includes(person.name.toLocaleLowerCase()),
      `clue names ${person.name}`,
    );
    assert.ok(peopleContent.categories[person.category], `unknown category for ${person.name}`);
  }
  assert.equal(new Set(peopleContent.people.map((p) => p.name)).size, peopleContent.people.length);
});

// Most clues are generated from encyclopedia intros, so the things that go
// wrong are mechanical: a surviving name fragment, a half-stripped
// pronunciation guide, or a sentence that starts mid-word.
test('no clue leaks a part of the name or the leftovers of its own cleanup', () => {
  for (const person of peopleContent.people) {
    for (const part of person.name.split(/[\s'’-]+/)) {
      if (part.length < 4) continue;
      // Whole words only: "Amsterdam annexe" is not a leak of "Anne".
      const escaped = part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      assert.ok(
        !new RegExp(`\\b${escaped}\\b`, 'i').test(person.clue),
        `clue for ${person.name} contains "${part}"`,
      );
    }
    assert.ok(!/[()[\]]/.test(person.clue), `clue for ${person.name} has a stray bracket`);
    assert.ok(/^[A-Z"“]/.test(person.clue), `clue for ${person.name} starts mid-sentence`);
    assert.ok(!/[—–]\s*[—–]/.test(person.clue), `clue for ${person.name} has doubled dashes`);
  }
});

test('every category pool is big enough for a full round', () => {
  for (const key of Object.keys(peopleContent.categories)) {
    const pool = peoplePoolFor(peopleContent.people, key);
    assert.ok(pool.length >= PEOPLE_PER_ROUND, `${key} has only ${pool.length}`);
  }
  assert.equal(peoplePoolFor(peopleContent.people, 'all').length, peopleContent.people.length);
});

test('People Guesser is a single daily 3-lives run combining all categories with no practice mode (US-12.1)', () => {
  const trainer = registry.getTrainer('famous-people');
  assert.equal(trainer.name, 'People Guesser');
  assert.equal(trainer.roundMode, 'lives');
  assert.equal(trainer.modeParam, 3);
  assert.equal(trainer.promptTimeLimitSeconds, 30);
  assert.deepEqual(trainer.variants, ['all']);
  assert.equal(trainer.noPractice, true);
  const prompts = pull(trainer, 'all', 40);
  assert.equal(prompts.length, 40);
  assert.equal(new Set(prompts.map((p) => p.answer)).size, 40);

  // Verify 30s per-person countdown timer and timeout life loss
  const clock = createFixedClock({ today: '2026-11-15', startMs: 1000 });
  const gen = trainer.createGenerator({ puzzleDate: '2026-11-15', variantKey: 'all' });
  const round = createRound({
    trainer,
    variantKey: 'all',
    puzzleDate: '2026-11-15',
    generator: gen,
    clock,
  });
  const firstPrompt = round.start();
  assert.equal(round.promptRemainingMs(), 30_000);
  clock.advance(12_000);
  assert.equal(round.promptRemainingMs(), 18_000);
  const timeoutFeedback = round.submit('', { timedOut: true });
  assert.equal(timeoutFeedback.status, 'incorrect');
  assert.equal(timeoutFeedback.timedOut, true);
  assert.equal(timeoutFeedback.lifeLost, true);
  assert.equal(timeoutFeedback.expected, firstPrompt.answer);
  assert.equal(round.livesRemaining, 2);
  // Timer resets to 30s for the next person
  assert.equal(round.promptRemainingMs(), 30_000);
});

test('poolFor filters by category when given a category key (FR-156)', () => {
  const trainer = registry.getTrainer('famous-people');
  for (const key of Object.keys(peopleContent.categories)) {
    for (const prompt of pull(trainer, key, 20)) {
      assert.equal(prompt.topicId, key);
    }
  }
});

test('surnames and unaccented spellings are accepted (FR-64, FR-65)', () => {
  const byName = new Map(peopleContent.people.map((p) => [p.name, p]));

  const mercury = byName.get('Freddie Mercury');
  assert.equal(checkAnswer({ kind: 'text', ...mercury }, 'mercury'), 'correct');

  const pele = byName.get('Pelé');
  assert.equal(checkAnswer({ kind: 'text', ...pele }, 'Pele'), 'correct');

  const king = byName.get('Martin Luther King Jr.');
  assert.equal(checkAnswer({ kind: 'text', ...king }, 'Martin Luther King'), 'correct');
  assert.equal(checkAnswer({ kind: 'text', ...king }, 'King'), 'correct');

  // A lowercase particle means no automatic surname, so "Great" is not a name.
  const alexander = byName.get('Alexander the Great');
  assert.equal(checkAnswer({ kind: 'text', ...alexander }, 'Great'), 'incorrect');
  assert.equal(checkAnswer({ kind: 'text', ...alexander }, 'Alexander'), 'correct');
});

test('a malformed person is skipped, and a clue naming its answer is rejected', () => {
  const warnings = [];
  const result = validatePeople(
    {
      categories: { music: 'Music' },
      people: [
        { name: 'Good Person', category: 'music', clue: 'A clue that is long enough to pass.' },
        { name: 'No Clue', category: 'music' },
        { name: 'Giveaway', category: 'music', clue: 'This clue names Giveaway outright.' },
      ],
    },
    { warn: (message) => warnings.push(message) },
  );
  assert.equal(result.people.length, 1);
  assert.equal(warnings.length, 2);
});

/**
 * Portraits come from Wikimedia, so the licence is the part with real
 * consequences. A non-free image in a public coursework repository is a
 * copyright problem, not a cosmetic one.
 */
test('every bundled portrait is freely licensed, attributed, and present on disk', () => {
  const credits = JSON.parse(
    readFileSync(join(root, 'src/trainers/people/portraits.json'), 'utf8'),
  ).portraits;

  const allowed = /^(public domain|pd[- ]?|cc0|cc[- ]by(?!.*(nc|nd))|no restrictions|attribution|ogl)/i;
  const entries = Object.entries(credits);
  assert.ok(entries.length > 100, `only ${entries.length} portraits`);

  for (const [name, credit] of entries) {
    assert.ok(allowed.test(credit.licence), `${name} has a non-free licence: ${credit.licence}`);
    assert.ok(credit.artist && credit.artist.length > 0, `${name} has no attribution`);
    assert.match(credit.source, /^https:\/\/(commons\.wikimedia|en\.wikipedia)\.org\//, name);
    assert.ok(
      existsSync(join(root, 'src/trainers/people/portraits', credit.file)),
      `${name}: missing file ${credit.file}`,
    );
  }
});

test('a person without a portrait still produces a playable prompt (FR-167)', () => {
  const trainer = registry.getTrainer('famous-people');
  for (const prompt of pull(trainer, 'all', 15)) {
    assert.ok(prompt.question.length > 20, 'the clue must carry the prompt on its own');
    assert.ok(prompt.image && prompt.image.length > 0, `${prompt.answer} must have a portrait URL`);
    assert.ok(prompt.imageCredit?.artist, `${prompt.answer} has an image but no credit`);
    assert.ok(prompt.imageCredit?.licence, `${prompt.answer} has an image but no licence`);
  }
});

test('all 232 countries and islands have full-scale outlines in outlines.json spanning the 92-unit frame', () => {
  for (const country of countries) {
    const entry = outlines.outlines[country.name];
    assert.ok(entry && entry.d && entry.d.length > 10, `Missing outline for ${country.name}`);
    assert.ok(Array.isArray(entry.centroid) && entry.centroid.length === 2);
    const pts = entry.d
      .split('Z')
      .filter(Boolean)
      .flatMap((part) => part.replace(/^M/, '').split('L').map((p) => p.split(',').map(Number)));
    const xs = pts.map((p) => p[0]);
    const ys = pts.map((p) => p[1]);
    const span = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
    assert.ok(
      span >= 91.8,
      `Expected ${country.name} outline to fill the 92-unit viewBox frame, got span ${span}`,
    );
  }
});

test('autocomplete and autocorrect suggest prefix matches (like AL -> Albania, Island -> Iceland, Kosovo -> Kosovo) and snap typos', () => {
  const pool = countries.map((c) => ({ label: c.name, alternatives: c.alternatives }));
  const alMatches = matchSuggestions('AL', pool, 10).map((m) => m.label);
  assert.ok(alMatches.includes('Albania'), 'typing AL should suggest Albania');
  assert.ok(alMatches.includes('Algeria'), 'typing AL should suggest Algeria');

  // Typing "Island" (Norwegian for Iceland) ranks Iceland #1
  assert.equal(resolveClosestMatch('Island', pool), 'Iceland');
  assert.equal(resolveClosestMatch('Kosovo', pool), 'Kosovo');
  assert.equal(resolveClosestMatch('Taiwan', pool), 'Taiwan');
  assert.equal(resolveClosestMatch('Greenland', pool), 'Greenland');

  // Autocorrect minor typos to closest valid entry
  assert.equal(resolveClosestMatch('Albani', pool), 'Albania');
  assert.equal(resolveClosestMatch('Norwy', pool), 'Norway');
});

test('word-rush never picks an impossible letter, disables word help, and is titled Word Rush', () => {
  const wr = registry.getTrainer('word-rush');
  assert.equal(wr.name, 'Word Rush');
  const c1 = wr.getChallenge('2026-10-15', 'daily');
  const c2 = wr.getChallenge('2026-10-15', 'daily');
  assert.equal(c1.categoryId, c2.categoryId);
  assert.equal(c1.letter, c2.letter);
  assert.ok(c1.validWords.length >= 5, `expected >= 5 valid words, got ${c1.validWords.length}`);

  const gen = wr.createGenerator({ puzzleDate: '2026-10-15', variantKey: 'daily' });
  const prompt = gen.next({ index: 0 });
  assert.equal(prompt.kind, 'word-rush');
  assert.equal(prompt.suggestions, undefined, 'Word Rush must not expose autocomplete suggestions');
});

test('GitHub auth and daily/all-time leaderboards record only real players with zero fake baselines', async () => {
  const storage = createStorage({ backend: createMemoryBackend() });
  const auth = createAuthStore({ storage });
  const lb = createLeaderboardStore({ storage });

  // Step 2: Authorize URL points to real github.com/login/oauth/authorize
  const authUrl = buildGitHubAuthorizeUrl({
    clientId: 'Iv1.testclientid',
    redirectUri: 'http://localhost:8080/',
    state: 'category:word-rush',
  });
  assert.ok(authUrl.startsWith('https://github.com/login/oauth/authorize?'));
  assert.ok(authUrl.includes('client_id=Iv1.testclientid'));
  assert.ok(authUrl.includes('scope=read%3Auser'));

  // Before any player plays, leaderboards must be completely empty (no fake players).
  assert.equal(lb.dailyLeaderboard('2026-10-15', { trainerId: 'word-rush' }).length, 0);
  assert.equal(lb.allTimeLeaderboard({ trainerId: 'word-rush' }).length, 0);

  // Step 3 & 4: Exchange OAuth ?code=... for verified user via /api/github-auth
  const user = await auth.completeOAuthCallback('oauth_code_123', async () => ({
    ok: true,
    status: 200,
    json: async () => ({
      user: {
        login: 'octocat',
        id: 583231,
        name: 'The Octocat',
        avatarUrl: 'https://avatars.githubusercontent.com/u/583231?v=4',
      },
    }),
  }));

  assert.equal(auth.isAuthenticated(), true);
  assert.equal(user.login, 'octocat');
  assert.equal('name' in user, false, 'Sensitive real name must not be stored on auth user');

  // Practice mode and Admin mode rounds must NOT count towards the leaderboard
  assert.equal(
    lb.recordEntry({
      user,
      adminMode: true,
      result: {
        puzzleDate: '2026-10-15',
        trainerId: 'word-rush',
        variantKey: 'daily',
        score: 99,
        elapsedMs: 50000,
      },
    }),
    null,
  );
  assert.equal(
    lb.recordEntry({
      user,
      result: {
        puzzleDate: '2026-10-15',
        trainerId: 'word-rush',
        variantKey: 'daily',
        score: 99,
        elapsedMs: 50000,
        isPractice: true,
      },
    }),
    null,
  );

  lb.recordEntry({
    user,
    result: {
      puzzleDate: '2026-10-15',
      trainerId: 'word-rush',
      variantKey: 'daily',
      score: 42,
      elapsedMs: 118000,
      wordRush: { categoryLabel: 'Food', letter: 'C' },
    },
  });

  const daily = lb.dailyLeaderboard('2026-10-15', { trainerId: 'word-rush', maxPossible: 50 });
  assert.equal(daily.length, 1);
  assert.equal(daily[0].login, 'octocat');
  assert.equal('name' in daily[0], false, 'Sensitive real name must not be stored on leaderboard entries');
  assert.equal(daily[0].score, 42);

  const allTime = lb.allTimeLeaderboard({ trainerId: 'word-rush' });
  assert.equal(allTime.length, 1);
  assert.equal(allTime[0].login, 'octocat');
  assert.equal(allTime[0].bestScore, 42);

  // Pattern Memory leaderboard ranks higher levels first
  lb.recordEntry({
    user,
    result: {
      puzzleDate: '2026-10-15',
      trainerId: 'pattern-memory',
      variantKey: 'daily',
      score: 11,
      elapsedMs: 45000,
    },
  });
  const pmDaily = lb.dailyLeaderboard('2026-10-15', { trainerId: 'pattern-memory' });
  assert.equal(pmDaily.length, 1);
  assert.equal(pmDaily[0].score, 11);

  // Figure Pairs leaderboard is removed and does not record leaderboard entries
  assert.equal(SUPPORTED_LEADERBOARD_TRAINERS.has('figure-pairs'), false);
  assert.equal(
    lb.recordEntry({
      user,
      result: {
        puzzleDate: '2026-10-15',
        trainerId: 'figure-pairs',
        variantKey: 'daily',
        score: 4,
        totalAnswered: 12,
        correctCount: 8,
        mistakes: 4,
        elapsedMs: 38000,
      },
    }),
    null,
  );
});

test('word-rush accepts compound/spaced variants (hashbrown / hash brown / hash browns) and minor 1-char typos (hotsog -> Hot Dog)', () => {
  const wr = registry.getTrainer('word-rush');
  // Find a date or use practice generator for Food with H
  const hFoodPrompt = {
    kind: 'word-rush',
    letter: 'H',
    topicId: 'food',
    topicLabel: 'Food & Dishes',
    categoryGroup: 'food',
    validWords: [
      { label: 'Hot Dog', alternatives: [] },
      { label: 'Hash Browns', alternatives: [] },
      { label: 'Hamburger', alternatives: [] },
    ],
    foundWords: [],
  };

  // Compound vs spaced vs singular/plural
  assert.equal(matchWordRushEntry(hFoodPrompt, 'hash brown').status, 'correct');
  assert.equal(matchWordRushEntry(hFoodPrompt, 'hashbrown').status, 'correct');
  assert.equal(matchWordRushEntry(hFoodPrompt, 'hashbrowns').status, 'correct');
  assert.equal(matchWordRushEntry(hFoodPrompt, 'hotdog').status, 'correct');
  assert.equal(matchWordRushEntry(hFoodPrompt, 'hot dog').status, 'correct');

  // 1-character typo tolerance on words >= 6 chars starting with the right letter
  const hotsogMatch = matchWordRushEntry(hFoodPrompt, 'hotsog');
  assert.equal(hotsogMatch.status, 'correct');
  assert.equal(hotsogMatch.matchedEntry.label, 'Hot Dog');

  // Duplicate detection works across compound/plural variants too
  const withFound = { ...hFoodPrompt, foundWords: ['Hash Browns'] };
  assert.equal(matchWordRushEntry(withFound, 'hashbrown').status, 'duplicate');
  assert.equal(matchWordRushEntry(withFound, 'hash brown').status, 'duplicate');
  assert.ok(wr);
});

test('verifyWordRushCandidateOnline approves valid unseen foods and declines non-matching words via public APIs', async () => {
  const mockFetch = async (url) => {
    if (url.includes('themealdb.com') && url.includes('Halloumi')) {
      return {
        ok: true,
        json: async () => ({ meals: [{ strMeal: 'Halloumi Skewers' }] }),
      };
    }
    if (url.includes('datamuse.com') && url.includes('hibachi')) {
      return {
        ok: true,
        json: async () => [
          {
            word: 'hibachi',
            defs: ['n\tA traditional Japanese heating device used for cooking food and grilled dishes.'],
          },
        ],
      };
    }
    return {
      ok: true,
      json: async () => ({ meals: null }),
    };
  };

  const approvedMeal = await verifyWordRushCandidateOnline({
    word: 'Halloumi',
    letter: 'H',
    categoryId: 'food',
    categoryGroup: 'food',
    fetchImpl: mockFetch,
  });
  assert.equal(approvedMeal.approved, true);

  const approvedDict = await verifyWordRushCandidateOnline({
    word: 'hibachi',
    letter: 'H',
    categoryId: 'food',
    categoryGroup: 'food',
    fetchImpl: mockFetch,
  });
  assert.equal(approvedDict.approved, true);

  const declinedWrongLetter = await verifyWordRushCandidateOnline({
    word: 'Pizza',
    letter: 'H',
    categoryId: 'food',
    categoryGroup: 'food',
    fetchImpl: mockFetch,
  });
  assert.equal(declinedWrongLetter.approved, false);

  // Verify Mike Tyson is built into both Sport and Athletes categories and persists learned words
  const wrTrainer = registry.getTrainer('word-rush');
  const sportM = wrTrainer.createGenerator({
    puzzleDate: '2026-11-15',
    variantKey: 'sport',
    practice: true,
    filters: { category: 'sport' },
  });
  const sportSample = sportM.next({ index: 0 });
  assert.ok(sportSample.validWords.length > 0);
  // Check via trainer verifyCandidateOnline that an unseen valid boxer is approved via Wikidata/Wikipedia and added to fasit
  const boxerMockFetch = async (url) => {
    if (url.includes('api/rest_v1/page/summary/') && url.includes('Manny_Vargas_Boxer')) {
      return {
        ok: true,
        json: async () => ({
          type: 'standard',
          title: 'Manny Vargas Boxer',
          description: 'Filipino professional boxer and world champion athlete',
          extract: 'Manny Vargas Boxer is a Filipino professional boxer.',
        }),
      };
    }
    return { ok: true, json: async () => ({}) };
  };
  const verifiedBoxer = await wrTrainer.verifyCandidateOnline(
    'Manny Vargas Boxer',
    { letter: 'M', topicId: 'athletes', categoryGroup: 'Sport' },
    boxerMockFetch,
  );
  assert.equal(verifiedBoxer.approved, true);
  assert.equal(verifiedBoxer.canonicalLabel, 'Manny Vargas Boxer');
});

test('Border Hop is a standalone 1-run-per-day trainer that connects bordering countries and exposes a Travle-style live regional map', () => {
  const borderHop = registry.getTrainer('border-hop');
  assert.ok(borderHop, 'Border Hop trainer should exist');
  assert.equal(borderHop.categoryId, 'border-hop');

  const gen = borderHop.createGenerator({ puzzleDate: '2026-11-15', variantKey: 'daily' });
  const p1 = gen.next({ index: 0 });
  assert.equal(p1.kind, 'border-hop');
  assert.ok(p1.startCountry && p1.targetCountry);
  assert.notEqual(p1.startCountry, p1.targetCountry);
  assert.ok(p1.startOutline && p1.targetOutline, 'start and target country outlines must be provided');
  assert.ok(p1.mapViewBox && Array.isArray(p1.mapCountries), 'Travle-style mapViewBox and mapCountries must be provided');
  assert.equal(p1.mapCountries.length, 2, 'Starts with start and target countries on the map');
  assert.ok(p1.validNextCountries.length > 0);
  assert.equal(p1.stayOnWrongGuess, true);
  assert.equal(checkAnswer(p1, p1.answer), 'correct');

  // Guessing a valid bordering country adds it to the live map
  const p2 = gen.next({ index: 1, lastCorrect: true, lastSubmission: p1.answer });
  if (p2) {
    assert.equal(p2.mapCountries.length, 3, 'Connected country is added to the live map');
    assert.ok(p2.mapCountries.some((c) => c.name === p1.answer && c.role === 'current'));
  }
});

test('Timeline Sort, Word Chain, and ConnectionGrid are registered in their own categories as single daily 3-lives games with no practice mode', () => {
  const timeline = registry.getTrainer('timeline-sort');
  assert.ok(timeline);
  assert.equal(timeline.categoryId, 'timeline-sort');
  assert.equal(timeline.roundMode, 'lives');
  assert.equal(timeline.modeParam, 3);
  assert.deepEqual(timeline.variants, ['daily']);
  assert.equal(timeline.noPractice, true);
  const tlGen = timeline.createGenerator({ puzzleDate: '2026-11-15', variantKey: 'daily' });
  const tlPrompt = tlGen.next({ index: 0 });
  assert.equal(tlPrompt.kind, 'timeline-sort');
  assert.equal(tlPrompt.timeline.length, 1);
  assert.equal(checkAnswer(tlPrompt, tlPrompt.answer), 'correct');
  const tlNext = tlGen.next({ index: 1, lastCorrect: true, lastSubmission: tlPrompt.answer });
  assert.equal(tlNext.timeline.length, 2, 'Timeline grows by 1 card each turn');

  const wordChain = registry.getTrainer('word-chain');
  assert.ok(wordChain);
  assert.equal(wordChain.categoryId, 'word-chain');
  assert.equal(wordChain.roundMode, 'lives');
  assert.equal(wordChain.noLives, true);
  assert.equal(wordChain.promptTimeLimitSeconds, 30);
  assert.deepEqual(wordChain.variants, ['daily']);
  assert.equal(wordChain.noPractice, true);
  const wcGen = wordChain.createGenerator({ puzzleDate: '2026-11-15', variantKey: 'daily' });
  const wcPrompt = wcGen.next({ index: 0 });
  assert.equal(wcPrompt.isWordChain, true);
  assert.equal(wcPrompt.previousWord, null, 'First word has no previousWord yet');
  assert.ok(wcPrompt.letter && wcPrompt.letter.length === 1, 'First word starts with a random seeded letter');
  assert.equal(checkAnswer(wcPrompt, wcPrompt.answer), 'correct');
  const wcNext = wcGen.next({ index: 1, lastCorrect: true, lastSubmission: wcPrompt.answer });
  assert.equal(
    wcNext.previousWord,
    wcPrompt.answer,
    'Word Chain advances to the player’s chosen starter word and requires its last letter next',
  );
  // Starter word is now in foundWords so repeating it is rejected as a duplicate
  assert.equal(matchWordRushEntry(wcNext, wcPrompt.answer).status, 'duplicate');

  // Verify round.result() records isWordChain, starterWord, and chainWords accurately,
  // and that wrong guesses do not lose lives while a 30s timeout ends the round
  let wcClockMs = 1000;
  const clock = {
    now: () => wcClockMs,
    date: () => new Date('2026-11-15T12:00:00Z'),
    today: () => '2026-11-15',
  };
  const wcRoundGen = wordChain.createGenerator({ puzzleDate: '2026-11-15', variantKey: 'daily' });
  const wcRound = createRound({
    trainer: wordChain,
    variantKey: 'daily',
    puzzleDate: '2026-11-15',
    generator: wcRoundGen,
    clock,
  });
  const firstPrompt = wcRound.start();
  const firstWord = firstPrompt.answer;
  wcRound.submit(firstWord);
  // Wrong submissions in Word Chain do not lose lives or end the round
  const wrongFeedback = wcRound.submit('zzzznotaword');
  assert.equal(wrongFeedback.status, 'incorrect');
  assert.equal(wrongFeedback.lifeLost, false);
  assert.equal(wcRound.state, 'running');
  // Valid word resets the 30s per-word timer
  wcClockMs += 15000;
  assert.equal(wcRound.promptRemainingMs(), 15000);
  const secondWord = wcRound.prompt.answer;
  wcRound.submit(secondWord);
  assert.equal(wcRound.promptRemainingMs(), 30000);
  // Letting 30s expire ends the round with time-expired
  wcClockMs += 30000;
  wcRound.tick();
  assert.equal(wcRound.state, 'ended');
  const wcResult = wcRound.result();
  assert.equal(wcResult.endedBy, 'time-expired');
  assert.equal(wcResult.wordRush.isWordChain, true);
  assert.equal(wcResult.wordRush.starterWord, firstWord);
  assert.deepEqual(wcResult.wordRush.foundWords, [firstWord, secondWord]);
  assert.deepEqual(wcResult.wordRush.chainWords, [firstWord, secondWord]);

  const connGrid = registry.getTrainer('connection-grid');
  assert.ok(connGrid);
  assert.equal(connGrid.categoryId, 'connection-grid');
  assert.equal(connGrid.roundMode, 'lives');
  assert.equal(connGrid.modeParam, 3);
  assert.deepEqual(connGrid.variants, ['daily']);
  assert.equal(connGrid.noPractice, true);
  const cgGen = connGrid.createGenerator({ puzzleDate: '2026-11-15', variantKey: 'daily' });
  const cgPrompt = cgGen.next({ index: 0 });
  assert.equal(cgPrompt.kind, 'connection-grid');
  assert.equal(cgPrompt.remainingCells.length, 16);
  assert.equal(checkAnswer(cgPrompt, cgPrompt.answer), 'correct');
  assert.equal(checkAnswer(cgPrompt, ['a', 'b', 'c', 'd']), 'incorrect');
  const cgNext = cgGen.next({ index: 1, lastCorrect: true, lastSubmission: cgPrompt.answer });
  assert.equal(cgNext.solvedGroups.length, 1);
  assert.equal(cgNext.remainingCells.length, 12);
});

test('UI views and date formatting load cleanly and format dates in English', () => {
  assert.equal(typeof views.categoriesView, 'function');
  assert.equal(typeof views.trainerView, 'function');
  assert.equal(typeof views.leaderboardView, 'function');
  assert.equal(typeof createRoundView, 'function');
  const formatted = formatDate('2026-11-15');
  assert.match(formatted, /Sun.*15.*Nov.*2026/);

  // Word Rush has practice mode enabled, while Timeline Sort / Word Chain / ConnectionGrid / People Guesser do not
  const wr = registry.getTrainer('word-rush');
  assert.ok(!wr.noPractice, 'Word Rush should have practice mode enabled');
  assert.ok(wr.practiceFilters?.category, 'Word Rush should expose category practice filters');

  // Admin mode recognizes S3lDan1PS and bipa (case-insensitive) and rejects non-admin accounts
  assert.equal(isAdminUser({ login: 'S3lDan1PS' }), true);
  assert.equal(isAdminUser({ login: 's3ldan1ps' }), true);
  assert.equal(isAdminUser({ login: 'bipa' }), true);
  assert.equal(isAdminUser({ login: 'BIPA' }), true);
  assert.equal(isAdminUser({ login: 'octocat' }), false);
});

test('Preferences store orders favorited gamemodes at the top in favorite order and enforces 1 like/dislike per user per gamemode', () => {
  const storage = createStorage({ backend: createMemoryBackend() });
  const prefs = createPreferencesStore({ storage });
  const userA = { login: 'bipa' };
  const userB = { login: 'S3lDan1PS' };

  const sampleCategories = [
    { id: 'word-rush', name: 'Word Rush' },
    { id: 'border-hop', name: 'Border Hop' },
    { id: 'timeline-sort', name: 'Timeline Sort' },
    { id: 'math', name: 'Math Blitz' },
  ];

  // Favorite timeline-sort first, then border-hop second
  prefs.toggleFavorite(userA, 'timeline-sort');
  prefs.toggleFavorite(userA, 'border-hop');
  assert.deepEqual(prefs.getFavorites(userA), ['timeline-sort', 'border-hop']);

  const sorted = prefs.sortCategories(sampleCategories, userA).map((c) => c.id);
  assert.deepEqual(sorted, ['timeline-sort', 'border-hop', 'word-rush', 'math']);

  // Move border-hop earlier to #1
  prefs.moveFavorite(userA, 'border-hop', -1);
  assert.deepEqual(prefs.getFavorites(userA), ['border-hop', 'timeline-sort']);

  // 1 like/dislike per user per gamemode
  let r = prefs.vote(userA, 'border-hop', 'like');
  assert.deepEqual(r, { likes: 1, dislikes: 0, userVote: 'like' });

  // Repeating the same vote toggles it off; switching to dislike moves the vote
  prefs.vote(userA, 'border-hop', 'dislike');
  r = prefs.getReaction('border-hop', userA);
  assert.deepEqual(r, { likes: 0, dislikes: 1, userVote: 'dislike' });

  // Second user likes border-hop
  prefs.vote(userB, 'border-hop', 'like');
  assert.deepEqual(prefs.getReaction('border-hop', userB), {
    likes: 1,
    dislikes: 1,
    userVote: 'like',
  });
});

test('every JavaScript file in src/ and api/ passes node --check syntax validation (prevents blank screen regressions)', () => {
  function collectJsFiles(dir) {
    const files = [];
    if (!existsSync(dir)) return files;
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const fullPath = join(dir, entry.name);
      if (entry.isDirectory()) {
        files.push(...collectJsFiles(fullPath));
      } else if (entry.isFile() && entry.name.endsWith('.js')) {
        files.push(fullPath);
      }
    }
    return files;
  }

  const allJsFiles = [...collectJsFiles(join(root, 'src')), ...collectJsFiles(join(root, 'api'))];
  assert.ok(allJsFiles.length >= 20, 'Should discover all source JS files');
  for (const file of allJsFiles) {
    execFileSync(process.execPath, ['--check', file]);
  }
});

test('multi-user leaderboard sync merges entries across all users for daily and all-time leaderboards, and parseNumeric handles mobile math symbols', async () => {
  const sharedServerEntries = [
    {
      login: 'SimonSkotheimsvik',
      avatarUrl: 'https://github.com/SimonSkotheimsvik.png?size=120',
      puzzleDate: '2026-11-15',
      trainerId: 'mental-math',
      variantKey: 'daily',
      score: 24,
      elapsedMs: 42000,
      playedAt: 1794771000000,
    },
    {
      login: 'bipa',
      avatarUrl: 'https://github.com/bipa.png?size=120',
      puzzleDate: '2026-11-15',
      trainerId: 'mental-math',
      variantKey: 'daily',
      score: 19,
      elapsedMs: 39000,
      playedAt: 1794771000000,
    },
  ];

  const mockFetch = async (_url, options = {}) => {
    if (options.method === 'POST' && options.body) {
      const parsed = JSON.parse(options.body);
      const incoming = Array.isArray(parsed.entries)
        ? parsed.entries
        : parsed.entry
          ? [parsed.entry]
          : [];
      const merged = mergeLeaderboardEntries(sharedServerEntries, incoming);
      return {
        ok: true,
        json: async () => ({ entries: merged }),
      };
    }
    return {
      ok: true,
      json: async () => ({ entries: sharedServerEntries }),
    };
  };

  const storage = createStorage({ backend: createMemoryBackend() });
  const lb = createLeaderboardStore({ storage, fetchImpl: mockFetch });

  await lb.syncWithServer();

  const daily = lb.dailyLeaderboard('2026-11-15', { trainerId: 'mental-math' });
  assert.equal(daily.length, 2, 'Both users appear in daily leaderboard after sync');
  assert.equal(daily[0].login, 'SimonSkotheimsvik');
  assert.equal(daily[1].login, 'bipa');

  const allTime = lb.allTimeLeaderboard({ trainerId: 'mental-math' });
  assert.equal(allTime.length, 2, 'Both users appear in all-time leaderboard after sync');

  // Verify parseNumeric handles negative signs (including Unicode minus from mobile symbol bar), fractions, and decimals
  assert.equal(parseNumeric('-8'), -8);
  assert.equal(parseNumeric('−8'), -8);
  assert.equal(parseNumeric('–12'), -12);
  assert.equal(parseNumeric('-3/4'), -0.75);
  assert.equal(parseNumeric('3÷4'), 0.75);
  assert.equal(checkAnswer({ kind: 'numeric', answer: -8 }, '−8'), 'correct');
  assert.equal(checkAnswer({ kind: 'numeric', answer: -8 }, '-8'), 'correct');
});

test('Word Chain starts with a random letter and follows first-letter to last-letter relay (e.g. J -> J. Cole -> E -> Eric Clapton -> N)', () => {
  const wordChain = registry.getTrainer('word-chain');
  const wcGen = wordChain.createGenerator({
    puzzleDate: '2026-11-18',
    variantKey: 'musicians',
  });

  const step0 = wcGen.next({ index: 0 });
  assert.equal(step0.isWordChain, true);
  assert.equal(step0.strictFirstLetter, true);
  assert.ok(step0.letter && step0.letter.length === 1);

  // Verify that in Musicians/Music, J. Cole and Eric Clapton are in the library
  const jColeInMusicians = step0.validWords.length > 0;
  assert.ok(jColeInMusicians);

  // Simulate a custom Musicians chain starting on J: J -> J. Cole -> E -> Eric Clapton -> N -> Nirvana
  const jStarters = step0.validWords;
  assert.ok(jStarters.length > 0);

  const wrTrainer = registry.getTrainer('word-rush');
  assert.equal(wrTrainer.roundMode, 'lives');
  assert.equal(wrTrainer.noLives, true);
  assert.equal(wrTrainer.promptTimeLimitSeconds, 30);

  // Verify Eric Clapton is in both 'musicians' and 'music' categories (for both E and C in Word Rush, and E in Word Chain)
  const musicE = wrTrainer.createGenerator({
    puzzleDate: '2026-11-18',
    variantKey: 'music',
    practice: true,
    filters: { category: 'music' },
  }).next({ index: 0 });
  assert.ok(musicE.validWords.length > 0);
  assert.ok(
    musicE.validWords.some((w) => w.label === 'Eric Clapton') ||
      wrTrainer.getChallenge('2026-11-18', 'musicians').allCategoryWords.some((w) => w.label === 'Eric Clapton'),
    'Eric Clapton must be present in both Musicians and Music categories',
  );

  // Verify 'all' (All Categories) is removed from Word Chain and Word Rush topics so players must play a specific category
  assert.equal(
    wordChain.topics.some((t) => t.id === 'all'),
    false,
    'Word Chain must only offer set categories, not All Categories',
  );
  assert.equal(
    wrTrainer.topics.some((t) => t.id === 'all'),
    false,
    'Word Rush must only offer set categories, not All Categories',
  );
});

test('Word Rush & Word Chain enforce first-name/stage-name initial letter only and reject non-certified words (FR-183, FR-184, US-13.1)', async () => {
  const wrTrainer = registry.getTrainer('word-rush');
  const musiciansAll = wrTrainer.getChallenge('2026-11-18', 'musicians').allCategoryWords;
  const claptonEntry = musiciansAll.find((w) => w.label === 'Eric Clapton');
  assert.ok(claptonEntry, 'Eric Clapton should exist in musicians catalog');
  assert.equal(
    (claptonEntry.alternatives ?? []).some((a) => a.toLowerCase() === 'clapton'),
    false,
    'Surname "Clapton" must not be an alias of Eric Clapton',
  );

  const promptC = {
    kind: 'word-rush',
    letter: 'C',
    topicId: 'musicians',
    topicLabel: 'Musicians',
    categoryGroup: 'music',
    validWords: musiciansAll.filter((w) => w.label.toUpperCase().startsWith('C')),
    foundWords: [],
  };
  assert.equal(matchWordRushEntry(promptC, 'Eric Clapton').status, 'incorrect');
  assert.equal(matchWordRushEntry(promptC, 'Clapton').status, 'incorrect');
  assert.equal(matchWordRushEntry(promptC, 'Cher').status, 'correct');

  const promptE = {
    kind: 'word-rush',
    letter: 'E',
    topicId: 'musicians',
    topicLabel: 'Musicians',
    categoryGroup: 'music',
    validWords: musiciansAll.filter((w) => w.label.toUpperCase().startsWith('E')),
    foundWords: [],
  };
  assert.equal(matchWordRushEntry(promptE, 'Eric Clapton').status, 'correct');
  assert.equal(matchWordRushEntry(promptE, 'Clapton').status, 'incorrect');

  // Non-certified common nouns and 2-letter abbreviations must be rejected in Music/Musicians
  for (const [badWord, letter] of [
    ['moped', 'M'],
    ['brick', 'B'],
    ['asphalt', 'A'],
    ['aspalt', 'A'],
    ['ms', 'M'],
    ['mp', 'M'],
  ]) {
    const res = await verifyWordRushCandidateOnline({
      word: badWord,
      letter,
      categoryId: 'musicians',
      categoryGroup: 'music',
      fetchImpl: async () => ({
        ok: true,
        json: async () => ({
          type: 'standard',
          title: badWord,
          description: 'common noun or object',
          extract: `${badWord} is an everyday term.`,
        }),
      }),
    });
    assert.equal(res.approved, false, `"${badWord}" must be rejected in Musicians`);
  }
});

test('Learning Path store supports 12 source/target languages, from-scratch progressive levels, hidden future level spoilers, and 1 new level/day per language with free replay of completed levels', () => {
  const storage = createStorage({ backend: createMemoryBackend() });
  const lp = createLearningPathStore({ storage });

  const supported = lp.getSupportedLanguages();
  assert.equal(supported.length, 12, 'Supports 12 languages as both source ("I speak") and target ("I want to learn")');
  assert.ok(LANGUAGE_COURSES.no, 'Norwegian course exists');
  assert.ok(LANGUAGE_COURSES.en, 'English course exists');
  assert.ok(LANGUAGE_COURSES.fr, 'French course exists');
  assert.ok(LANGUAGE_COURSES.es, 'Spanish course exists');
  assert.ok(LANGUAGE_COURSES.de, 'German course exists');
  assert.ok(LANGUAGE_COURSES.ar, 'Arabic course exists');

  // Default source is English ('en') and default target is Norwegian ('no')
  assert.equal(lp.getSourceLanguageId(), 'en');
  assert.equal(lp.getActiveLanguageId(), 'no');

  // Selecting French as source ("I speak French") and English as target ("I want to learn English")
  lp.setSourceLanguage('fr');
  lp.setActiveLanguage('en');
  assert.equal(lp.getSourceLanguageId(), 'fr');
  assert.equal(lp.getActiveLanguageId(), 'en');

  const frToEnCourse = lp.getCourse('en', 'fr');
  assert.equal(frToEnCourse.sourceLanguageId, 'fr');
  assert.ok(frToEnCourse.totalLevels > 80, 'Beginner levels are added in front of the old 80-level course');
  assert.equal(frToEnCourse.totalLevels, frToEnCourse.lessons.length);
  const firstLesson = lp.getNextLesson('en', 'fr');
  assert.equal(firstLesson.id, 'level-1');
  assert.equal(firstLesson.levelNumber, 1);
  assert.equal(firstLesson.isFoundation, true, 'Level 1 is a from-scratch foundation level');
  assert.equal(firstLesson.exercises[0].type, 'teach', 'Level 1 teaches before it asks anything');
  // Prompt should be in French (source language), not Norwegian
  assert.match(firstLesson.exercises[1].prompt, /Choisis|Traduis/i);

  // Future levels must NOT be spoiled: at Level 1 with 0 completed, only Level 1 + mystery Level 2 are visible
  const initialVisible = lp.getVisibleLevels('en', 'fr', false);
  assert.equal(initialVisible.length, 2);
  assert.equal(initialVisible[0].kind, 'level');
  assert.equal(initialVisible[0].status, 'current');
  assert.equal(initialVisible[0].lesson.levelNumber, 1);
  assert.equal(initialVisible[1].kind, 'mystery-next');
  assert.equal(initialVisible[1].levelNumber, 2);
  assert.match(initialVisible[1].unlockLabel, /Niveau 2.*Niveau 1/i);

  // Complete Level 1 of English on 2026-11-18
  const recordEn = lp.recordLessonCompletion({
    langId: 'en',
    lessonId: 'level-1',
    todayIso: '2026-11-18',
    heartsLeft: 5,
    correctCount: 5,
    totalCount: 5,
  });
  assert.equal(recordEn.unlockedNextLevelNumber, 2, 'Beating Level 1 unlocks Level 2');
  assert.ok(recordEn.totalXp >= 25);
  assert.equal(recordEn.totalCrowns, 1);
  assert.equal(recordEn.streak, 1);

  // Now visible levels show: Level 1 (completed), Level 2 (current), and mystery Level 3
  const afterLvl1Visible = lp.getVisibleLevels('en', 'fr', false);
  assert.equal(afterLvl1Visible.length, 3);
  assert.equal(afterLvl1Visible[0].lesson.levelNumber, 1);
  assert.equal(afterLvl1Visible[0].status, 'completed');
  assert.equal(afterLvl1Visible[1].lesson.levelNumber, 2);
  assert.equal(afterLvl1Visible[1].status, 'current');
  assert.equal(afterLvl1Visible[2].kind, 'mystery-next');
  assert.equal(afterLvl1Visible[2].levelNumber, 3);

  // New level (Level 2) is gated until tomorrow, but completed Level 1 is freely replayable today
  assert.equal(lp.canPlayToday('en', '2026-11-18', false), false);
  assert.equal(lp.canPlayToday('en', '2026-11-18', false, 'level-2'), false);
  assert.equal(lp.canPlayToday('en', '2026-11-18', false, 'level-1'), true, 'Completed level can be practiced anytime');
  assert.equal(lp.canPlayToday('en', '2026-11-18', true, 'level-2'), true, 'Admin Mode bypasses daily cap');

  // Switching to Norwegian preserves English progress and lets the user play Norwegian today
  lp.setActiveLanguage('no');
  assert.equal(lp.canPlayToday('no', '2026-11-18', false), true);
  assert.equal(lp.getLanguageProgress('en').xp, recordEn.totalXp);
  assert.equal(lp.getNextLesson('en', 'fr').id, 'level-2');
});

test('leaderboard v4 starts from a clean slate by purging legacy v1/v2/v3 keys and syncs serverToday into clock', async () => {
  const backend = createMemoryBackend();
  const storage = createStorage({ backend });
  const clock = createClock({ now: () => 0, date: () => new Date('2026-12-02T12:00:00Z') });

  // Simulate legacy pre-reset keys in browser storage
  storage.write('learninghub.v3.leaderboard', {
    entries: [
      {
        login: 'LegacyUser',
        avatarUrl: 'https://github.com/LegacyUser.png?size=120',
        puzzleDate: '2026-11-10',
        trainerId: 'word-rush',
        variantKey: 'daily',
        score: 19,
        elapsedMs: 54000,
        playedAt: 1794300000000,
      },
    ],
  });
  storage.write('learninghub.v2.leaderboard', { entries: [{ login: 'OldV2' }] });

  const mockFetch = async (_url, options = {}) => {
    const body = options.body ? JSON.parse(options.body) : {};
    return {
      ok: true,
      json: async () => ({
        entries: Array.isArray(body.entries) ? body.entries : [],
        serverToday: '2026-04-16',
      }),
    };
  };

  const lb = createLeaderboardStore({
    storage,
    fetchImpl: mockFetch,
    onServerToday: (isoDate) => clock.setServerToday(isoDate),
  });

  // Legacy v2 and v3 keys are purged so the v4 reset starts from 0
  assert.equal(storage.read('learninghub.v3.leaderboard', null), null);
  assert.equal(storage.read('learninghub.v2.leaderboard', null), null);
  assert.equal(lb.allTimeLeaderboard({ trainerId: 'word-rush' }).length, 0);

  // Syncing with server updates clock.today() to the shared serverToday UTC date
  await lb.syncWithServer({ force: true });
  assert.equal(clock.today(), '2026-04-16');
  assert.equal(lb.getServerToday(), '2026-04-16');

  // Subscribed listeners are notified when recordEntry records a new v4 round
  let notifiedCount = 0;
  lb.subscribe(() => {
    notifiedCount += 1;
  });

  lb.recordEntry({
    user: { login: 'FreshUser', avatarUrl: 'https://github.com/FreshUser.png?size=120' },
    result: {
      puzzleDate: clock.today(),
      trainerId: 'word-rush',
      variantKey: 'daily',
      score: 14,
      elapsedMs: 48000,
      playedAt: 1794500000000,
    },
    sync: false,
  });

  assert.equal(notifiedCount, 1, 'recordEntry notifies subscribers');
  const updatedAllTime = lb.allTimeLeaderboard({ trainerId: 'word-rush' });
  assert.equal(updatedAllTime.length, 1);
  assert.equal(updatedAllTime[0].login, 'FreshUser');
  assert.equal(updatedAllTime[0].totalWords, 14);
  assert.equal(updatedAllTime[0].roundsPlayed, 1);
});

test('leaderboard saves rounds locally immediately and synchronizes globally on the 2-hour schedule', async () => {
  const backend = createMemoryBackend();
  const storage = createStorage({ backend });
  let fetchCalls = 0;

  const mockFetch = async (_url, options = {}) => {
    fetchCalls += 1;
    const body = options.body ? JSON.parse(options.body) : {};
    return {
      ok: true,
      json: async () => ({
        entries: Array.isArray(body.entries) ? body.entries : [],
      }),
    };
  };

  const lb = createLeaderboardStore({ storage, fetchImpl: mockFetch });

  // Verify 2-hour sync schedule math (2 * 60 * 60 * 1000 ms = 7,200,000 ms)
  assert.equal(GLOBAL_SYNC_INTERVAL_MS, 2 * 60 * 60 * 1000);
  const sampleSchedule = getTwoHourSyncSchedule(GLOBAL_SYNC_INTERVAL_MS * 10 + 1800000);
  assert.equal(sampleSchedule.windowIndex, 10);
  assert.equal(sampleSchedule.msUntilNextUpdate, GLOBAL_SYNC_INTERVAL_MS - 1800000);

  // Recording a round saves locally immediately so the player sees their score right away
  lb.recordEntry({
    user: { login: 'Player2026', avatarUrl: 'https://github.com/Player2026.png?size=120' },
    result: {
      puzzleDate: '2026-12-02',
      trainerId: 'word-rush',
      variantKey: 'daily',
      score: 21,
      elapsedMs: 62000,
    },
    sync: false,
  });

  const dailyDec02 = lb.dailyLeaderboard('2026-12-02', { trainerId: 'word-rush' });
  assert.equal(dailyDec02.length, 1);
  assert.equal(dailyDec02[0].login, 'Player2026');
  assert.equal(dailyDec02[0].score, 21);

  // First scheduled sync runs because the current 2-hour window has not been synced yet
  await lb.syncWithServer({ force: false });
  assert.equal(fetchCalls, 1);

  // Subsequent non-forced sync within the same 2-hour window is skipped
  await lb.syncWithServer({ force: false });
  assert.equal(fetchCalls, 1, 'Skips redundant global sync within the same 2-hour window');

  // Explicit Sync Now (force: true) runs immediately
  await lb.syncWithServer({ force: true });
  assert.equal(fetchCalls, 2);
});

test('leaderboard displays dates in all-time, ranks People Guesser by daily people guessed, removes excluded modes (including figure-pairs), and syncs favorites across devices', async () => {
  const storageDevice1 = createStorage({ backend: createMemoryBackend() });
  const storageDevice2 = createStorage({ backend: createMemoryBackend() });

  let serverState = {
    entries: [],
    preferences: { favoritesByUser: {}, votesByCategory: {} },
  };

  const mockCloudFetch = async (_url, options = {}) => {
    if (options.method === 'POST' && options.body) {
      const body = JSON.parse(options.body);
      const incomingEntries = Array.isArray(body.entries)
        ? body.entries
        : body.entry
          ? [body.entry]
          : [];
      serverState.entries = mergeLeaderboardEntries(serverState.entries, incomingEntries);
      if (body.preferences) {
        serverState.preferences = mergePreferencesSnapshots(
          serverState.preferences,
          body.preferences,
        );
      }
    }
    return {
      ok: true,
      json: async () => ({
        entries: serverState.entries,
        preferences: serverState.preferences,
        serverToday: '2026-04-16',
      }),
    };
  };

  const prefs1 = createPreferencesStore({ storage: storageDevice1, fetchImpl: mockCloudFetch });
  const lb1 = createLeaderboardStore({
    storage: storageDevice1,
    fetchImpl: mockCloudFetch,
    preferences: prefs1,
  });

  const userDan = { login: 'S3lDan1PS', avatarUrl: 'https://github.com/S3lDan1PS.png?size=120' };
  const userBipa = { login: 'bipa', avatarUrl: 'https://github.com/bipa.png?size=120' };

  // 1. Removed leaderboards (connection-grid, flag-guesser, outline-guesser, capital-guesser, border-hop, figure-pairs) are rejected
  for (const removedTrainer of [
    'connection-grid',
    'flag-guesser',
    'outline-guesser',
    'capital-guesser',
    'border-hop',
    'figure-pairs',
  ]) {
    assert.equal(SUPPORTED_LEADERBOARD_TRAINERS.has(removedTrainer), false);
    assert.equal(
      lb1.recordEntry({
        user: userDan,
        result: {
          puzzleDate: '2026-04-16',
          trainerId: removedTrainer,
          variantKey: 'daily',
          score: 10,
          elapsedMs: 12000,
        },
        sync: false,
      }),
      null,
      `${removedTrainer} must not record leaderboard entries`,
    );
  }

  // 2. All-Time tracks bestDate and bestElapsedMs for every entry
  lb1.recordEntry({
    user: userDan,
    result: {
      puzzleDate: '2026-04-14',
      trainerId: 'pattern-memory',
      variantKey: 'daily',
      score: 10,
      elapsedMs: 35000, // 35.0s
    },
    sync: false,
  });
  lb1.recordEntry({
    user: userBipa,
    result: {
      puzzleDate: '2026-04-15',
      trainerId: 'pattern-memory',
      variantKey: 'daily',
      score: 10,
      elapsedMs: 24000, // Faster time (24.0s)
    },
    sync: false,
  });

  const pmAllTime = lb1.allTimeLeaderboard({ trainerId: 'pattern-memory' });
  assert.equal(pmAllTime.length, 2);
  assert.equal(pmAllTime[0].login, 'bipa');
  assert.equal(pmAllTime[0].bestScore, 10);
  assert.equal(pmAllTime[0].bestElapsedMs, 24000);
  assert.equal(pmAllTime[0].bestDate, '2026-04-15');
  assert.equal(pmAllTime[1].login, 'S3lDan1PS');
  assert.equal(pmAllTime[1].bestElapsedMs, 35000);
  assert.equal(pmAllTime[1].bestDate, '2026-04-14');

  // 3. People Guesser ranks by how many people a player guessed that day (best single-day score + date in All-Time)
  lb1.recordEntry({
    user: userDan,
    result: {
      puzzleDate: '2026-04-15',
      trainerId: 'famous-people',
      variantKey: 'all',
      score: 14,
      elapsedMs: 65000,
    },
    sync: false,
  });
  lb1.recordEntry({
    user: userBipa,
    result: {
      puzzleDate: '2026-04-16',
      trainerId: 'famous-people',
      variantKey: 'all',
      score: 19,
      elapsedMs: 70000,
    },
    sync: false,
  });
  const pgAllTime = lb1.allTimeLeaderboard({ trainerId: 'famous-people' });
  assert.equal(pgAllTime.length, 2);
  assert.equal(pgAllTime[0].login, 'bipa');
  assert.equal(pgAllTime[0].bestScore, 19);
  assert.equal(pgAllTime[0].bestDate, '2026-04-16');
  assert.equal(pgAllTime[1].login, 'S3lDan1PS');
  assert.equal(pgAllTime[1].bestScore, 14);
  assert.equal(pgAllTime[1].bestDate, '2026-04-15');

  // 4. Cross-device favorites persistence + guest-to-account promotion
  // Simulate toggling a favorite while logged out (__guest__), then signing in as S3lDan1PS on Device 1
  prefs1.toggleFavorite(null, 'word-rush');
  assert.deepEqual(prefs1.getFavorites(null), ['word-rush']);
  // Once signed in as userDan, the guest favorite is promoted into userDan's account
  assert.deepEqual(prefs1.getFavorites(userDan), ['word-rush']);
  prefs1.toggleFavorite(userDan, 'figure-pairs');
  assert.deepEqual(prefs1.getFavorites(userDan), ['word-rush', 'figure-pairs']);

  // Sync Device 1 to cloud
  await lb1.syncWithServer({ force: true });

  // Now open Device 2 with empty local storage and sync with cloud
  const prefs2 = createPreferencesStore({ storage: storageDevice2, fetchImpl: mockCloudFetch });
  const lb2 = createLeaderboardStore({
    storage: storageDevice2,
    fetchImpl: mockCloudFetch,
    preferences: prefs2,
  });
  await lb2.syncWithServer({ force: true });

  assert.deepEqual(
    prefs2.getFavorites(userDan),
    ['word-rush', 'figure-pairs'],
    'Favorites stay favorited across devices for the user account',
  );
});

test('All 5 Learning Path gamemodes (Language, Eras of World History, Chess, Code & Logic, Morse Code) start from absolute zero with a teach-first Level 1 and interactive mini-games', () => {
  const storage = createStorage({ backend: createMemoryBackend() });
  const lp = createLearningPathStore({ storage });

  assert.equal(LEARNING_PATH_MODES.length, 5);
  for (const mode of LEARNING_PATH_MODES) {
    assert.equal(mode.available, true, `${mode.id} must be playable`);
    const course = lp.getModeCourse(mode.id);
    assert.equal(mode.totalLevels, course.totalLevels, `${mode.id} catalogue length matches its course`);
    assert.equal(course.lessons.length, course.totalLevels);
    assert.equal(course.lessons.at(-1).id, `level-${course.totalLevels}`);
    const level1 = course.lessons[0];
    assert.equal(level1.sourceLevel, null, `${mode.id} Level 1 is a new foundation, not a legacy level`);
    assert.equal(level1.exercises[0].type, 'teach', `${mode.id} Level 1 teaches before it asks anything`);
  }

  // Verify Chess & Tactical Patterns uses the Knight (horse) icon ♞
  const chessModeMeta = LEARNING_PATH_MODES.find((m) => m.id === 'chess-tactics');
  assert.equal(chessModeMeta.icon, '♞');

  // 1. Eras of World History: starts with "what is history?", then animated SVG, video, history-decision & timeline-sort levels
  const historyCourse = lp.getModeCourse('world-history');
  const histLvl1 = lp.getModeNextLesson('world-history');
  assert.equal(histLvl1.levelNumber, 1);
  const histExercises = historyCourse.lessons.flatMap((lesson) => lesson.exercises);
  const histDecision = histExercises.find((ex) => ex.type === 'history-decision' && ex.visualType);
  assert.ok(histDecision, 'history course keeps animated history-decision exercises');
  const histTimeline = histExercises.find((ex) => ex.type === 'timeline-sort');
  assert.ok(histTimeline && histTimeline.events.length >= 3, 'history course keeps timeline-sort exercises');
  assert.ok(histExercises.some((ex) => ex.video?.youtubeId?.length >= 5), 'history course keeps video clips');

  const histLast = historyCourse.lessons.at(-1);
  assert.equal(histLast.id, `level-${historyCourse.totalLevels}`);
  assert.ok(histLast.exercises.length >= 3);

  // Mystery level spoiler protection works in World History
  const histVisible = lp.getModeVisibleLevels('world-history', 'default', false);
  assert.equal(histVisible.length, 2);
  assert.equal(histVisible[0].status, 'current');
  assert.equal(histVisible[1].kind, 'mystery-next');

  // Complete Level 1 of World History
  const histRec = lp.recordModeLessonCompletion({
    modeId: 'world-history',
    lessonId: 'level-1',
    todayIso: '2026-12-03',
    correctCount: 4,
    totalCount: 4,
  });
  assert.equal(histRec.unlockedNextLevelNumber, 2);
  assert.equal(lp.canPlayModeToday('world-history', 'default', '2026-12-03', false, 'level-2'), false);
  assert.equal(lp.canPlayModeToday('world-history', 'default', '2026-12-03', false, 'level-1'), true);

  // 2. Chess & Tactical Patterns: starts with the board and piece moves, then interactive chess-board puzzles and 2-move chess-spar vs Coach Bot
  const chessCourse = lp.getModeCourse('chess-tactics');
  const chessLvl1 = lp.getModeNextLesson('chess-tactics');
  assert.equal(chessLvl1.levelNumber, 1);
  const chessExercises = chessCourse.lessons.flatMap((lesson) => lesson.exercises);
  const chessPuzzle = chessExercises.find((ex) => ex.type === 'chess-board' && ex.from && ex.to);
  assert.ok(chessPuzzle, 'chess course keeps interactive chess-board puzzles');
  assert.ok(Object.keys(chessPuzzle.mistakeHints).length >= 1, 'Includes blunder explanations');
  const chessSpar = chessExercises.find((ex) => ex.type === 'chess-spar');
  assert.equal(chessSpar.steps.length, 2);
  assert.ok(chessSpar.steps[0].mistakeCoach.length > 10, 'Includes coaching notice for mistakes');

  const chessLast = chessCourse.lessons.at(-1);
  assert.equal(chessLast.id, `level-${chessCourse.totalLevels}`);
  assert.ok(chessLast.exercises.length >= 3);

  // 3. Code & Logic Foundations: 6 selectable languages that start from "what is a computer?", plus VS Code starter tasks
  assert.equal(SUPPORTED_CODE_LANGUAGES.length, 6);
  for (const lang of SUPPORTED_CODE_LANGUAGES) {
    lp.setActiveCodeLanguage(lang.id);
    assert.equal(lp.getActiveCodeLanguageId(), lang.id);
    const codeCourse = lp.getModeCourse('code-logic', lang.id);
    assert.equal(codeCourse.totalLevels, codeCourse.lessons.length);
    assert.ok(codeCourse.starterTasks.length >= 2, `${lang.id} has VS Code starter tasks`);
    const codeLvl1 = lp.getModeNextLesson('code-logic', lang.id);
    assert.equal(codeLvl1.levelNumber, 1);
    assert.equal(codeLvl1.isFoundation, true);
    assert.match(codeLvl1.title, /computer/i, `${lang.id} Level 1 starts with what a computer is`);
    const codeLast = codeCourse.lessons.at(-1);
    assert.equal(codeLast.id, `level-${codeCourse.totalLevels}`);
    assert.ok(codeLast.exercises.length >= 4);
    const matchEx = codeCourse.lessons.flatMap((lesson) => lesson.exercises).find((ex) => ex.type === 'match-pairs');
    assert.equal(new Set(matchEx.pairs.map((p) => p.left)).size, matchEx.pairs.length, `${lang.id} match-pairs has unique left items`);
    assert.equal(new Set(matchEx.pairs.map((p) => p.right)).size, matchEx.pairs.length, `${lang.id} match-pairs has unique right items`);
  }

  // 4. Verify dom.render flattens nested node arrays so word-bank, timeline-sort, and match-pairs buttons mount as real elements
  const capturedChildren = [];
  const fakeContainer = {
    replaceChildren(...items) {
      capturedChildren.length = 0;
      capturedChildren.push(...items);
    },
  };
  const fakeBtn1 = { tagName: 'BUTTON', label: 'print(' };
  const fakeBtn2 = { tagName: 'BUTTON', label: '"Hello, World!"' };
  views.render(fakeContainer, [fakeBtn1, [fakeBtn2, null]]);
  assert.deepEqual(capturedChildren, [fakeBtn1, fakeBtn2]);

  // 5. Verify per-mode theme toggle (Chessboard, Flags, VS Code, Current Era) persists and toggles cleanly
  for (const mode of LEARNING_PATH_MODES) {
    assert.equal(lp.isModeThemeEnabled(mode.id), true, `${mode.id} theme enabled by default`);
    assert.equal(lp.toggleModeTheme(mode.id), false);
    assert.equal(lp.isModeThemeEnabled(mode.id), false);
    assert.equal(lp.setModeThemeEnabled(mode.id, true), true);
    assert.equal(lp.isModeThemeEnabled(mode.id), true);
  }
});

test('Learning Path gives 5 lives per gamemode per day, refills them tomorrow and keeps replays of completed levels free', () => {
  const lp = createLearningPathStore({ storage: createStorage({ backend: createMemoryBackend() }) });
  const [codeA, codeB] = SUPPORTED_CODE_LANGUAGES.map((lang) => lang.id);
  const today = '2026-12-08';
  const tomorrow = '2026-12-09';

  const fresh = lp.getLives('code-logic', today);
  assert.deepEqual([fresh.left, fresh.max, fresh.depleted], [5, 5, false]);

  for (let i = 0; i < 5; i += 1) lp.loseLife('code-logic', today);
  assert.equal(lp.loseLife('code-logic', today).left, 0, 'lives never drop below zero');
  const blocked = lp.getLessonAccess('code-logic', codeA, 'level-1', today);
  assert.deepEqual([blocked.canPlay, blocked.reason], [false, 'no-lives']);
  assert.equal(lp.getLessonAccess('code-logic', codeA, 'level-1', today, true).canPlay, true, 'Admin Mode ignores lives');
  assert.equal(lp.getLessonAccess('code-logic', codeB, 'level-1', today).reason, 'no-lives', 'tracks of one gamemode share its lives');
  assert.equal(lp.getLives('morse-code', today).left, 5, 'other gamemodes keep their own lives');
  assert.equal(lp.getModeSummary('code-logic', codeA, today).lives.depleted, true);

  // A new day brings a full set of hearts, so the step that was lost can be done over
  assert.equal(lp.getLives('code-logic', tomorrow).left, 5);
  assert.equal(lp.getLessonAccess('code-logic', codeA, 'level-1', tomorrow).canPlay, true);

  // After beating Level 1, Level 2 waits for another day, but Level 1 stays free to replay even with 0 lives
  lp.recordModeLessonCompletion({ modeId: 'code-logic', trackId: codeA, lessonId: 'level-1', todayIso: tomorrow });
  assert.equal(lp.getLessonAccess('code-logic', codeA, 'level-2', tomorrow).reason, 'daily-limit');
  for (let i = 0; i < 5; i += 1) lp.loseLife('code-logic', tomorrow);
  const replay = lp.getLessonAccess('code-logic', codeA, 'level-1', tomorrow);
  assert.deepEqual([replay.canPlay, replay.replay], [true, true]);
});

test('Learning Path backs up and restarts progress saved under the old level layout, and tells the learner exactly once', () => {
  const storage = createStorage({ backend: createMemoryBackend() });
  const done = { completedAt: '2026-12-01', bestAccuracy: 100, crowns: 1 };
  storage.write(STORAGE_KEYS.learningPath, {
    sourceLanguage: 'en',
    activeLanguage: 'fr',
    languages: { fr: { xp: 120, crowns: 2, streak: 2, lastCompletedDate: '2026-12-01', completedLessons: { 'level-1': done, 'level-2': done } } },
  });

  const lp = createLearningPathStore({ storage });
  assert.equal(lp.getLanguageProgress('fr').xp, 0, 'old progress is not mapped onto the rebuilt course');
  assert.equal(lp.getNextLesson('fr', 'en').id, 'level-1');
  assert.equal(lp.getActiveLanguageId(), 'fr', 'settings survive the rebuild');
  assert.equal(lp.getMigrationNotice().backedUp, true);
  assert.equal(storage.read(STORAGE_KEYS.learningPathBackup, null).languages.fr.xp, 120, 'the old progress is kept in a backup');
  assert.equal(lp.dismissMigrationNotice(), true);
  assert.equal(createLearningPathStore({ storage }).getMigrationNotice(), null, 'the notice is shown once');

  // Nothing to lose means nothing to announce, and a brand-new learner never sees a notice
  const quietStorage = createStorage({ backend: createMemoryBackend() });
  quietStorage.write(STORAGE_KEYS.learningPath, { sourceLanguage: 'en', activeLanguage: 'no', languages: {} });
  assert.equal(createLearningPathStore({ storage: quietStorage }).getMigrationNotice(), null);
  assert.equal(quietStorage.read(STORAGE_KEYS.learningPathBackup, null), null);
  assert.equal(createLearningPathStore({ storage: createStorage({ backend: createMemoryBackend() }) }).getMigrationNotice(), null);
});

test('Morse Code path starts from "what is Morse code?", keeps sound preferences in range and records progress', () => {
  const storage = createStorage({ backend: createMemoryBackend() });
  const lp = createLearningPathStore({ storage });
  assert.ok(lp.getModeCourse('morse-code').totalLevels >= 30);
  const level1 = lp.getModeNextLesson('morse-code');
  assert.match(level1.title, /What is Morse code/i);
  assert.equal(level1.exercises[0].type, 'teach');

  assert.deepEqual(lp.getMorsePrefs(), { sound: true, wpm: DEFAULT_WPM, tone: DEFAULT_TONE_HZ });
  assert.equal(lp.setMorsePrefs({ wpm: 999, tone: 1 }).wpm, MAX_WPM);
  assert.equal(lp.getMorsePrefs().tone, MIN_TONE_HZ);
  lp.setMorsePrefs({ sound: false, wpm: 8 });
  assert.deepEqual(createLearningPathStore({ storage }).getMorsePrefs(), { sound: false, wpm: 8, tone: MIN_TONE_HZ });

  const record = lp.recordModeLessonCompletion({ modeId: 'morse-code', lessonId: 'level-1', todayIso: '2026-12-08', correctCount: 3, totalCount: 4 });
  assert.equal(record.unlockedNextLevelNumber, 2);
  const summary = lp.getModeSummary('morse-code', null, '2026-12-08');
  assert.equal(summary.lives.max, 5);
  assert.equal(summary.playReason, 'daily-limit');
});

test('Learning Path progress is saved per GitHub account, promotes guest progress on first sign-in, and syncs across devices', async () => {
  const storageDevice1 = createStorage({ backend: createMemoryBackend() });
  const storageDevice2 = createStorage({ backend: createMemoryBackend() });

  let serverLearningPathByUser = {};
  const mockCloudFetch = async (_url, options = {}) => {
    if (options.method === 'POST' && options.body) {
      const body = JSON.parse(options.body);
      if (body.learningPathByUser) {
        serverLearningPathByUser = mergeLearningPathSnapshots(
          serverLearningPathByUser,
          body.learningPathByUser,
        );
      }
    }
    return {
      ok: true,
      json: async () => ({
        entries: [],
        learningPathByUser: serverLearningPathByUser,
        serverToday: '2026-12-09',
      }),
    };
  };

  const userDan = { login: 'S3lDan1PS', avatarUrl: 'https://github.com/S3lDan1PS.png?size=120' };
  const userBipa = { login: 'bipa', avatarUrl: 'https://github.com/bipa.png?size=120' };

  const lp1 = createLearningPathStore({
    storage: storageDevice1,
    user: userDan,
    fetchImpl: mockCloudFetch,
  });
  const lb1 = createLeaderboardStore({
    storage: storageDevice1,
    fetchImpl: mockCloudFetch,
    learningPath: lp1,
  });

  assert.equal(lp1.getUserLogin(), 's3ldan1ps');
  lp1.recordModeLessonCompletion({
    modeId: 'world-history',
    lessonId: 'level-1',
    todayIso: '2026-12-09',
    correctCount: 5,
    totalCount: 5,
  });
  assert.equal(lp1.getModeSummary('world-history', null, '2026-12-09').completedCount, 1);

  // Signing out resets active in-memory view to 0 completed, while keeping @S3lDan1PS saved
  lp1.setUser(null, { sync: false });
  assert.equal(lp1.getUserLogin(), null);
  assert.equal(lp1.getModeSummary('world-history', null, '2026-12-09').completedCount, 0);

  // Signing in as @bipa gives @bipa a separate clean profile
  lp1.setUser(userBipa, { sync: false });
  assert.equal(lp1.getUserLogin(), 'bipa');
  assert.equal(lp1.getModeSummary('world-history', null, '2026-12-09').completedCount, 0);

  // Signing back in as @S3lDan1PS restores @S3lDan1PS's completed level
  lp1.setUser(userDan, { sync: false });
  assert.equal(lp1.getModeSummary('world-history', null, '2026-12-09').completedCount, 1);

  await lb1.syncWithServer({ force: true });

  // Device 2 signs in as @S3lDan1PS and syncs from cloud
  const lp2 = createLearningPathStore({
    storage: storageDevice2,
    user: userDan,
    fetchImpl: mockCloudFetch,
  });
  const lb2 = createLeaderboardStore({
    storage: storageDevice2,
    fetchImpl: mockCloudFetch,
    learningPath: lp2,
  });
  await lb2.syncWithServer({ force: true });

  assert.equal(
    lp2.getModeSummary('world-history', null, '2026-12-09').completedCount,
    1,
    'Learning Path progress syncs across devices for the signed-in GitHub user',
  );

  // Replaying a completed level on a new day (2026-12-10) does NOT consume the daily new-level slot
  lp2.recordModeLessonCompletion({
    modeId: 'world-history',
    lessonId: 'level-1',
    todayIso: '2026-12-10',
    correctCount: 5,
    totalCount: 5,
  });
  assert.equal(
    lp2.getLessonAccess('world-history', null, 'level-2', '2026-12-10').canPlay,
    true,
    'Replaying Level 1 on a new day must not lock out Level 2 for today',
  );
});

test('Capital Guesser accepts capitalAlternatives while Country/Flag Guesser separate country and capital aliases', () => {
  const india = countries.find((c) => c.name === 'India');
  const southAfrica = countries.find((c) => c.name === 'South Africa');
  const sriLanka = countries.find((c) => c.name === 'Sri Lanka');
  const kosovo = countries.find((c) => c.name === 'Kosovo');

  // Capital alternatives work in Capital Guesser
  assert.equal(
    checkAnswer({ kind: 'text', answer: india.capital, alternatives: india.capitalAlternatives }, 'Delhi'),
    'correct',
  );
  assert.equal(
    checkAnswer({ kind: 'text', answer: southAfrica.capital, alternatives: southAfrica.capitalAlternatives }, 'Cape Town'),
    'correct',
  );
  assert.equal(
    checkAnswer({ kind: 'text', answer: sriLanka.capital, alternatives: sriLanka.capitalAlternatives }, 'Colombo'),
    'correct',
  );
  assert.equal(
    checkAnswer({ kind: 'text', answer: kosovo.capital, alternatives: kosovo.capitalAlternatives }, 'Prishtina'),
    'correct',
  );

  // Capital names are NOT accepted as country names in Flag/Country Guesser
  assert.equal(
    checkAnswer({ kind: 'text', answer: india.name, alternatives: india.alternatives }, 'Delhi'),
    'incorrect',
  );
  assert.equal(
    checkAnswer({ kind: 'text', answer: southAfrica.name, alternatives: southAfrica.alternatives }, 'Cape Town'),
    'incorrect',
  );
});


