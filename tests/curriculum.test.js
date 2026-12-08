import test from 'node:test';
import assert from 'node:assert/strict';

import { CURRICULUM_LEVELS } from '../src/core/learning-path-data.js';
import { CODE_CURRICULUM_TOPICS } from '../src/core/lp-code-data.js';
import { CHESS_TACTICS_LEVELS } from '../src/core/lp-chess-data.js';
import { WORLD_HISTORY_LEVELS } from '../src/core/lp-history-data.js';
import {
  CHESS_COURSE_LEVELS,
  CODE_COURSE_LEVELS,
  HISTORY_COURSE_LEVELS,
  LANGUAGE_COURSE_LEVELS,
  buildChessCourseLesson,
  buildCodeCourseLesson,
  buildHistoryCourseLesson,
  buildLanguageFoundationLesson,
  courseLevelForLegacy,
} from '../src/core/lp-curriculum.js';
import { LANGUAGE_FOUNDATIONS } from '../src/core/lp-language-foundations.js';
import { CODE_FOUNDATIONS, CODE_LEVEL_ORDER, CODE_DROPPED_LEVELS } from '../src/core/lp-code-foundations.js';
import { CHESS_FOUNDATIONS, CHESS_LEVEL_ORDER, CHESS_DROPPED_LEVELS } from '../src/core/lp-chess-foundations.js';
import {
  HISTORY_FOUNDATIONS,
  HISTORY_LEVEL_ORDER,
  HISTORY_DROPPED_LEVELS,
} from '../src/core/lp-history-foundations.js';
import { buildLessonForPair } from '../src/core/learning-path.js';
import {
  CODE_LANGUAGE_IDS,
  LANGUAGE_IDS,
  validateChessMoves,
  validateFoundationSpec,
  validateLanguageFoundation,
  validateLesson,
} from './helpers/lesson-validator.js';

function assertNoProblems(problems, heading) {
  assert.deepEqual(problems, [], `${heading}:\n${problems.slice(0, 25).join('\n')}`);
}

function assertOrderCoversBank({ order, dropped, bank, name }) {
  const numbers = bank.map((level) => level.levelNumber);
  assert.equal(new Set(order).size, order.length, `${name}: level order has duplicates`);
  const droppedNumbers = Object.keys(dropped).map(Number);
  for (const [number, reason] of Object.entries(dropped)) {
    assert.ok(String(reason).trim().length > 8, `${name}: dropped level ${number} needs a reason`);
  }
  for (const number of order) {
    assert.ok(numbers.includes(number), `${name}: unknown legacy level ${number} in order`);
    assert.ok(!droppedNumbers.includes(number), `${name}: legacy level ${number} is both ordered and dropped`);
  }
  const covered = new Set([...order, ...droppedNumbers]);
  const missing = numbers.filter((number) => !covered.has(number));
  assert.deepEqual(missing, [], `${name}: legacy levels neither ordered nor dropped: ${missing.join(', ')}`);
  assert.ok(droppedNumbers.length <= 14, `${name}: only true duplicates may be dropped (got ${droppedNumbers.length})`);
}

function assertContiguousLevels(levels, name) {
  levels.forEach((level, index) => {
    assert.equal(level.levelNumber, index + 1, `${name}: level numbers must be contiguous`);
    assert.equal(level.id, `level-${index + 1}`, `${name}: ids must be level-N`);
  });
}

/* ---------------------------- language ---------------------------- */

test('language: foundations start the course and every word exists in all 12 languages', () => {
  assert.ok(LANGUAGE_FOUNDATIONS.length >= 10, `expected 10+ language foundations, got ${LANGUAGE_FOUNDATIONS.length}`);
  const keys = LANGUAGE_FOUNDATIONS.map((spec) => spec.key);
  assert.equal(new Set(keys).size, keys.length, 'language foundation keys must be unique');
  const problems = LANGUAGE_FOUNDATIONS.flatMap((spec) => validateLanguageFoundation(spec, `language/${spec.key}`));
  assertNoProblems(problems, 'language foundation problems');
});

test('language: composed course is foundations + the whole legacy bank, renumbered', () => {
  assert.equal(LANGUAGE_COURSE_LEVELS.length, LANGUAGE_FOUNDATIONS.length + CURRICULUM_LEVELS.length);
  assertContiguousLevels(LANGUAGE_COURSE_LEVELS, 'language');
  assert.equal(LANGUAGE_COURSE_LEVELS[0].kind, 'foundation', 'level 1 must be a foundation');
  const firstStandard = LANGUAGE_COURSE_LEVELS[LANGUAGE_FOUNDATIONS.length];
  assert.equal(firstStandard.sourceLevel, 1);
});

test('language: every foundation + legacy level builds a valid teach-first lesson for sampled language pairs', () => {
  const pairs = [];
  for (const target of LANGUAGE_IDS) pairs.push(['en', target === 'en' ? 'no' : target]);
  pairs.push(['no', 'en'], ['ar', 'fr'], ['de', 'pl']);
  const problems = [];
  for (const [source, target] of pairs) {
    for (const entry of LANGUAGE_COURSE_LEVELS) {
      if (entry.kind !== 'foundation') continue;
      const lesson = buildLanguageFoundationLesson(entry, source, target);
      problems.push(...validateLesson(lesson, `language ${source}->${target} ${entry.id}`));
    }
  }
  assertNoProblems(problems, 'language foundation lesson problems');
  // Legacy standard builder keeps working with renumbered ids.
  const firstStandard = LANGUAGE_COURSE_LEVELS[LANGUAGE_FOUNDATIONS.length];
  const lesson = buildLessonForPair(firstStandard, 'en', 'no');
  assert.equal(lesson.levelNumber, firstStandard.levelNumber);
});

/* ------------------------------ code ------------------------------ */

test('code: foundations are complete, placeholder-safe and valid for all 6 languages', () => {
  assert.ok(CODE_FOUNDATIONS.length >= 8, `expected 8+ code foundations, got ${CODE_FOUNDATIONS.length}`);
  const keys = CODE_FOUNDATIONS.map((spec) => spec.key);
  assert.equal(new Set(keys).size, keys.length, 'code foundation keys must be unique');
  assertNoProblems(
    CODE_FOUNDATIONS.flatMap((spec) => validateFoundationSpec(spec, `code/${spec.key}`)),
    'code foundation spec problems',
  );
  const problems = [];
  for (const langId of CODE_LANGUAGE_IDS) {
    for (const entry of CODE_COURSE_LEVELS) {
      if (entry.kind !== 'foundation') continue;
      problems.push(...validateLesson(buildCodeCourseLesson(entry, langId), `code ${langId} ${entry.id}`));
    }
  }
  assertNoProblems(problems, 'code foundation lesson problems');
});

test('code: legacy levels are each ordered once or dropped with a reason, and the course is contiguous', () => {
  assertOrderCoversBank({
    order: CODE_LEVEL_ORDER,
    dropped: CODE_DROPPED_LEVELS,
    bank: CODE_CURRICULUM_TOPICS,
    name: 'code',
  });
  assert.equal(CODE_COURSE_LEVELS.length, CODE_FOUNDATIONS.length + CODE_LEVEL_ORDER.length);
  assertContiguousLevels(CODE_COURSE_LEVELS, 'code');
  assert.equal(CODE_COURSE_LEVELS[0].kind, 'foundation', 'level 1 must be a foundation');
  const last = CODE_COURSE_LEVELS[CODE_COURSE_LEVELS.length - 1];
  assert.equal(last.sourceLevel, 80, 'the grand capstone (legacy 80) must stay last');
});

test('code: every composed level builds a valid teach-first lesson in every language', () => {
  const problems = [];
  for (const langId of CODE_LANGUAGE_IDS) {
    for (const entry of CODE_COURSE_LEVELS) {
      problems.push(...validateLesson(buildCodeCourseLesson(entry, langId), `code ${langId} ${entry.id}`));
    }
  }
  assertNoProblems(problems, 'code lesson problems');
});

/* ------------------------------ chess ----------------------------- */

test('chess: foundations are complete and valid', () => {
  assert.ok(CHESS_FOUNDATIONS.length >= 9, `expected 9+ chess foundations, got ${CHESS_FOUNDATIONS.length}`);
  const keys = CHESS_FOUNDATIONS.map((spec) => spec.key);
  assert.equal(new Set(keys).size, keys.length, 'chess foundation keys must be unique');
  assertNoProblems(
    CHESS_FOUNDATIONS.flatMap((spec) => validateFoundationSpec(spec, `chess/${spec.key}`)),
    'chess foundation spec problems',
  );
  assert.ok(
    CHESS_FOUNDATIONS.some((spec) => spec.quiz.some((q) => q.type === 'chess-board')),
    'at least some chess foundations must make the learner move a piece',
  );
});

test('chess: legacy levels are each ordered once or dropped with a reason, and the course is contiguous', () => {
  assertOrderCoversBank({
    order: CHESS_LEVEL_ORDER,
    dropped: CHESS_DROPPED_LEVELS,
    bank: CHESS_TACTICS_LEVELS,
    name: 'chess',
  });
  assert.equal(CHESS_COURSE_LEVELS.length, CHESS_FOUNDATIONS.length + CHESS_LEVEL_ORDER.length);
  assertContiguousLevels(CHESS_COURSE_LEVELS, 'chess');
  assert.equal(CHESS_COURSE_LEVELS[0].kind, 'foundation');
  assert.equal(CHESS_COURSE_LEVELS[CHESS_COURSE_LEVELS.length - 1].sourceLevel, 80);
});

test('chess: every composed level builds a valid teach-first lesson', () => {
  const problems = CHESS_COURSE_LEVELS.flatMap((entry) =>
    validateLesson(buildChessCourseLesson(entry), `chess ${entry.id}`),
  );
  assertNoProblems(problems, 'chess lesson problems');
});

test('chess: every White move asked for in every exercise is geometrically possible', () => {
  const problems = CHESS_COURSE_LEVELS.flatMap((entry) =>
    buildChessCourseLesson(entry).exercises.flatMap((exercise, index) =>
      validateChessMoves(exercise, `chess ${entry.id} (legacy ${entry.sourceLevel ?? 'foundation'}) step ${index + 1}`),
    ),
  );
  assertNoProblems(problems, 'chess move problems');
});

/* ----------------------------- history ---------------------------- */

test('history: foundations are complete and valid', () => {
  assert.ok(HISTORY_FOUNDATIONS.length >= 4, `expected 4+ history foundations, got ${HISTORY_FOUNDATIONS.length}`);
  const keys = HISTORY_FOUNDATIONS.map((spec) => spec.key);
  assert.equal(new Set(keys).size, keys.length, 'history foundation keys must be unique');
  assertNoProblems(
    HISTORY_FOUNDATIONS.flatMap((spec) => validateFoundationSpec(spec, `history/${spec.key}`)),
    'history foundation spec problems',
  );
});

test('history: legacy levels are each ordered once or dropped with a reason, and the course is contiguous', () => {
  assertOrderCoversBank({
    order: HISTORY_LEVEL_ORDER,
    dropped: HISTORY_DROPPED_LEVELS,
    bank: WORLD_HISTORY_LEVELS,
    name: 'history',
  });
  assert.equal(HISTORY_COURSE_LEVELS.length, HISTORY_FOUNDATIONS.length + HISTORY_LEVEL_ORDER.length);
  assertContiguousLevels(HISTORY_COURSE_LEVELS, 'history');
  assert.equal(HISTORY_COURSE_LEVELS[0].kind, 'foundation');
  assert.equal(HISTORY_COURSE_LEVELS[HISTORY_COURSE_LEVELS.length - 1].sourceLevel, 80);
});

test('history: every composed level builds a valid teach-first lesson', () => {
  const problems = HISTORY_COURSE_LEVELS.flatMap((entry) =>
    validateLesson(buildHistoryCourseLesson(entry), `history ${entry.id}`),
  );
  assertNoProblems(problems, 'history lesson problems');
});

/* ------------------------------ shared ---------------------------- */

test('courseLevelForLegacy maps kept levels exactly and dropped levels to an earlier kept level', () => {
  const first = CODE_COURSE_LEVELS.find((level) => level.kind === 'standard');
  assert.equal(courseLevelForLegacy('code-logic', first.sourceLevel), first.levelNumber);
  assert.equal(courseLevelForLegacy('code-logic', 0), 1);
});

const LEVEL_REFERENCE = /\bLevel \d+\b|\b(all|across|completed?|finished?) (\d+|eighty|forty) levels\b|\b\d+-level\b/i;

function findLevelReferences(label, value, offenders, skipKeys = ['pairTopic', 'outputQuiz']) {
  if (typeof value === 'string') {
    if (LEVEL_REFERENCE.test(value)) offenders.push(`${label}: ${value.slice(0, 110)}`);
  } else if (Array.isArray(value)) {
    value.forEach((item, index) => findLevelReferences(`${label}[${index}]`, item, offenders, skipKeys));
  } else if (value && typeof value === 'object') {
    for (const [key, item] of Object.entries(value)) {
      if (!skipKeys.includes(key)) findLevelReferences(`${label}.${key}`, item, offenders, skipKeys);
    }
  }
  return offenders;
}

// Courses are re-sequenced, so text must never say "Level 19", "all 80 levels" and the like.
// Code samples (program text) are exempt: they are demo data, not references to the course.
const CODE_SAMPLE_KEYS = ['pairTopic', 'outputQuiz', 'cmd', 'tokens', 'answerTokens', 'blankBefore', 'blankAnswer', 'blankAfter', 'blankOptions'];
for (const [name, levels, skipKeys] of [
  ['code', CODE_COURSE_LEVELS, CODE_SAMPLE_KEYS],
  ['chess', CHESS_COURSE_LEVELS, undefined],
  ['history', HISTORY_COURSE_LEVELS, undefined],
]) {
  test(`${name}: course text never hard-codes a level position`, () => {
    const offenders = [];
    for (const entry of levels) findLevelReferences(`${name} ${entry.id}`, entry, offenders, skipKeys);
    assert.deepEqual(offenders, [], offenders.slice(0, 60).join('\n'));
  });
}

test('language: course text never hard-codes a level position (any of the 12 languages)', () => {
  const offenders = [];
  const numberOrWord = /\b(40|80)\b|\b(eighty|forty|halfway)\b/i;
  for (const entry of LANGUAGE_COURSE_LEVELS) {
    const strings = [
      ...Object.values(entry.titles ?? {}),
      ...(entry.concepts ?? []).flatMap((concept) => Object.values(concept)),
    ].filter((value) => typeof value === 'string');
    for (const text of strings) {
      if (numberOrWord.test(text)) offenders.push(`language ${entry.id}: ${text.slice(0, 110)}`);
    }
  }
  assert.deepEqual(offenders, [], offenders.slice(0, 60).join('\n'));
});
