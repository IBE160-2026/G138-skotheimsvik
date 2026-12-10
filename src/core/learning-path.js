/**
 * Learning Path store (Duolingo-inspired long-term courses).
 *
 * Five gamemodes: Language Learning, Eras of World History, Chess & Tactical Patterns,
 * Code & Logic Foundations and Morse Code. Every course starts "from age 0" with teach-first
 * Foundations and then grows level by level, so nothing is assumed (see `lp-curriculum.js`).
 *
 * Supports:
 * - Selecting BOTH "Language I Speak" (`sourceLang`) and "Language I Want to Learn" (`targetLang`)
 *   across 12 languages (`en`, `no`, `fr`, `es`, `de`, `it`, `pt`, `sv`, `da`, `nl`, `pl`, `ar`).
 * - Prompts, hints, word banks, and explanations adapt dynamically to the learner's chosen `sourceLang`.
 * - Future locked levels are hidden until the user beats the current level (no spoilers).
 * - 1 new level per day per track (completed levels can be replayed for practice anytime;
 *   Admin Mode unlocks all levels and bypasses the daily cap and the lives).
 * - Infinite time per lesson, but only `LIVES_PER_DAY` (5) lives a day in each gamemode: the first
 *   wrong answer on a step costs a life, and a level that runs out of lives must be redone tomorrow.
 * - `curriculumVersion` migration: progress saved under an older level layout is backed up and reset,
 *   so nobody is credited with levels they never took.
 */

import { STORAGE_KEYS } from './storage.js';
import {
  CURRICULUM_LEVELS,
  LANGUAGE_BY_ID,
  SUPPORTED_LANGUAGES,
  UI_PROMPTS_BY_LANG,
} from './learning-path-data.js';
import { WORLD_HISTORY_LEVELS } from './lp-history-data.js';
import { CHESS_TACTICS_LEVELS } from './lp-chess-data.js';
import {
  CODE_CURRICULUM_TOPICS,
  CODE_LANGUAGE_BY_ID,
  SUPPORTED_CODE_LANGUAGES,
  VSCODE_STARTER_TASKS,
} from './lp-code-data.js';
import {
  CHESS_COURSE_LEVELS,
  CODE_COURSE_LEVELS,
  CURRICULUM_VERSION,
  HISTORY_COURSE_LEVELS,
  LANGUAGE_COURSE_LEVELS,
  buildChessCourseLesson,
  buildCodeCourseLesson,
  buildHistoryCourseLesson,
  buildLanguageFoundationLesson,
  courseLevelForLegacy,
  deriveLanguageTeachStep,
} from './lp-curriculum.js';
import { MORSE_LEVELS, MORSE_MODE_ID } from './lp-morse-data.js';
import { normalizeMorsePrefs } from './morse.js';

/** Lives a learner gets each day in every gamemode. */
export const LIVES_PER_DAY = 5;
export const MAX_LESSON_HEARTS = LIVES_PER_DAY;
export {
  SUPPORTED_LANGUAGES,
  LANGUAGE_BY_ID,
  CURRICULUM_LEVELS,
  WORLD_HISTORY_LEVELS,
  CHESS_TACTICS_LEVELS,
  SUPPORTED_CODE_LANGUAGES,
  CODE_LANGUAGE_BY_ID,
  CODE_CURRICULUM_TOPICS,
  VSCODE_STARTER_TASKS,
};

/**
 * Learning Path gamemodes catalog (displayed in the Learning Path card grid,
 * matching the visual card layout of Daily Drills).
 */
export const LEARNING_PATH_MODES = Object.freeze([
  {
    id: 'language-learning',
    name: 'Language Learning',
    tagline:
      `Choose the language you speak and the language you want to learn. Start from your very first words and grow to full sentences over ${LANGUAGE_COURSE_LEVELS.length} levels. ${LIVES_PER_DAY} lives a day — unlock Level 2 by beating Level 1.`,
    icon: '🌍',
    available: true,
    totalLevels: LANGUAGE_COURSE_LEVELS.length,
  },
  {
    id: 'world-history',
    name: 'Eras of World History',
    tagline:
      `Start with what history even is, then journey from the dawn of Earth to the digital era across ${HISTORY_COURSE_LEVELS.length} levels. Animated visuals, Timeline Sort, roleplay decisions and quizzes — ${LIVES_PER_DAY} lives a day.`,
    icon: '🏛️',
    available: true,
    totalLevels: HISTORY_COURSE_LEVELS.length,
  },
  {
    id: 'chess-tactics',
    name: 'Chess & Tactical Patterns',
    tagline:
      `Begin with the board and how every piece moves, then master forks, pins, skewers, mates and endgames across ${CHESS_COURSE_LEVELS.length} levels on an interactive board with Coach Bot explanations. ${LIVES_PER_DAY} lives a day.`,
    icon: '♞',
    available: true,
    totalLevels: CHESS_COURSE_LEVELS.length,
  },
  {
    id: 'code-logic',
    name: 'Code & Logic Foundations',
    tagline:
      `Choose Python, JavaScript, HTML & CSS, C#, Java, or C++. Start from "what is code?" and build up over ${CODE_COURSE_LEVELS.length} levels, then unlock VS Code setup tips and hands-on Starter Tasks. ${LIVES_PER_DAY} lives a day.`,
    icon: '💻',
    available: true,
    totalLevels: CODE_COURSE_LEVELS.length,
  },
  {
    id: MORSE_MODE_ID,
    name: 'Morse Code',
    tagline:
      `Learn Morse code from "what is it?" all the way to reading real radio messages. ${MORSE_LEVELS.length} levels with sound, a tapping key and ${LIVES_PER_DAY} lives a day.`,
    icon: '📡',
    available: true,
    totalLevels: MORSE_LEVELS.length,
  },
]);

function tokenizeSentence(text) {
  return String(text ?? '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

/**
 * Deterministic distraction picker so exercise options are stable and reproducible.
 */
function pickDistractors(pool, excludeText, count, seedOffset = 0) {
  const filtered = pool.filter((item) => item && item !== excludeText);
  const result = [];
  for (let i = 0; i < filtered.length && result.length < count; i += 1) {
    const idx = (i * 3 + seedOffset) % filtered.length;
    const candidate = filtered[idx];
    if (candidate && !result.includes(candidate)) {
      result.push(candidate);
    }
  }
  for (const item of filtered) {
    if (result.length >= count) break;
    if (!result.includes(item)) result.push(item);
  }
  return result;
}

function rotateOptions(options, offset = 0) {
  if (options.length <= 1) return options;
  const shift = offset % options.length;
  return [...options.slice(shift), ...options.slice(0, shift)];
}

/**
 * Distractor pools for a language pair. They only depend on the static legacy bank, so they are
 * built once per pair instead of once per lesson (rebuilding them cost ~8 ms for every level).
 */
const distractorPoolCache = new Map();

function distractorPoolsFor(safeSource, safeTarget) {
  const key = `${safeSource}>${safeTarget}`;
  const cached = distractorPoolCache.get(key);
  if (cached) return cached;

  const allTargetPhrases = [];
  const allTargetWords = [];
  const allSourceWords = [];
  const seenTargetWords = new Set();
  const seenSourceWords = new Set();

  for (const lvl of CURRICULUM_LEVELS) {
    for (const c of lvl.concepts) {
      const tText = c[safeTarget] ?? c.en;
      const sText = c[safeSource] ?? c.en;
      allTargetPhrases.push(tText);
      for (const w of tokenizeSentence(tText)) {
        if (w.length > 2 && !seenTargetWords.has(w)) {
          seenTargetWords.add(w);
          allTargetWords.push(w);
        }
      }
      for (const w of tokenizeSentence(sText)) {
        if (w.length > 2 && !seenSourceWords.has(w)) {
          seenSourceWords.add(w);
          allSourceWords.push(w);
        }
      }
    }
  }

  const pools = Object.freeze({
    allTargetPhrases: Object.freeze(allTargetPhrases),
    allTargetWords: Object.freeze(allTargetWords),
    allSourceWords: Object.freeze(allSourceWords),
  });
  distractorPoolCache.set(key, pools);
  return pools;
}

/**
 * Dynamically builds a 5-exercise Duolingo-style lesson for `levelDef`
 * tailored to `{ sourceLang, targetLang }`.
 */
export function buildLessonForPair(levelDef, sourceLang = 'en', targetLang = 'no') {
  const safeSource = LANGUAGE_BY_ID[sourceLang] ? sourceLang : 'en';
  const safeTarget = LANGUAGE_BY_ID[targetLang] ? targetLang : safeSource === 'no' ? 'en' : 'no';
  const sourceMeta = LANGUAGE_BY_ID[safeSource];
  const targetMeta = LANGUAGE_BY_ID[safeTarget];
  const ui = UI_PROMPTS_BY_LANG[safeSource] ?? UI_PROMPTS_BY_LANG.en;

  const levelNum = levelDef.levelNumber;
  const concepts = levelDef.concepts ?? [];

  const { allTargetPhrases, allTargetWords, allSourceWords } = distractorPoolsFor(safeSource, safeTarget);
  const c0 = concepts[0] ?? {};
  const c1 = concepts[1] ?? c0;
  const c2 = concepts[2] ?? c0;
  const c3 = concepts[3] ?? c1;

  const target0 = c0[safeTarget] ?? c0.en;
  const source0 = c0[safeSource] ?? c0.en;

  const target1 = c1[safeTarget] ?? c1.en;
  const source1 = c1[safeSource] ?? c1.en;

  const target2 = c2[safeTarget] ?? c2.en;
  const source2 = c2[safeSource] ?? c2.en;

  const target3 = c3[safeTarget] ?? c3.en;
  const source3 = c3[safeSource] ?? c3.en;

  const mc1Distractors = pickDistractors(allTargetPhrases, target0, 3, levelNum + 1);
  const mc1Options = rotateOptions([target0, ...mc1Distractors], levelNum);

  const wb1AnswerTokens = tokenizeSentence(target1);
  const wb1Distractors = pickDistractors(
    allTargetWords.filter((w) => !wb1AnswerTokens.includes(w)),
    '',
    3,
    levelNum + 2,
  );
  const wb1Tokens = rotateOptions([...wb1AnswerTokens, ...wb1Distractors], levelNum + 1);

  const fbTokens = tokenizeSentence(target2);
  const blankIdx = fbTokens.length > 2 ? Math.floor(fbTokens.length / 2) : 0;
  const blankAnswer = fbTokens[blankIdx] ?? target2;
  const sentenceBefore = fbTokens.slice(0, blankIdx).join(' ');
  const sentenceAfter = fbTokens.slice(blankIdx + 1).join(' ');
  const fbDistractors = pickDistractors(
    allTargetWords.filter((w) => w.toLowerCase() !== blankAnswer.toLowerCase()),
    blankAnswer,
    3,
    levelNum + 3,
  );
  const fbOptions = rotateOptions([blankAnswer, ...fbDistractors], levelNum + 2);

  const wb2AnswerTokens = tokenizeSentence(source3);
  const wb2Distractors = pickDistractors(
    allSourceWords.filter((w) => !wb2AnswerTokens.includes(w)),
    '',
    3,
    levelNum + 4,
  );
  const wb2Tokens = rotateOptions([...wb2AnswerTokens, ...wb2Distractors], levelNum + 3);

  const pairs = concepts.map((c) => ({
    left: c[safeTarget] ?? c.en,
    right: c[safeSource] ?? c.en,
  }));

  const localizedTitle = levelDef.titles?.[safeSource] ?? levelDef.titles?.en ?? `Level ${levelNum}`;
  const targetTitle = levelDef.titles?.[safeTarget] ?? levelDef.titles?.en ?? localizedTitle;

  const vocabulary = concepts.map((c) => ({
    target: c[safeTarget] ?? c.en,
    translation: c[safeSource] ?? c.en,
  }));

  return {
    id: levelDef.id,
    levelNumber: levelNum,
    unitId: `unit-${Math.ceil(levelNum / 5)}`,
    unitNumber: Math.ceil(levelNum / 5),
    title: `${ui.levelLabel(levelNum)} · ${localizedTitle}`,
    shortTitle: localizedTitle,
    targetTitle,
    subtitle: `${target0} · ${target1}`,
    xpReward: levelDef.xpReward ?? 25,
    tip: `${source0} → ${target0}`,
    vocabulary,
    exercises: [
      {
        type: 'multiple-choice',
        prompt: ui.chooseTranslation(targetMeta.nativeName),
        sourcePhrase: source0,
        options: mc1Options,
        answer: target0,
        explanation: ui.explanationPrefix(target0, source0),
      },
      {
        type: 'word-bank',
        prompt: ui.buildTargetSentence(targetMeta.nativeName),
        sourcePhrase: source1,
        tokens: wb1Tokens,
        answerTokens: wb1AnswerTokens,
        explanation: ui.explanationPrefix(target1, source1),
      },
      {
        type: 'fill-blank',
        prompt: ui.fillBlank(targetMeta.nativeName),
        sentenceBefore,
        sentenceAfter,
        translationHint: source2,
        options: fbOptions,
        answer: blankAnswer,
        explanation: ui.explanationPrefix(target2, source2),
      },
      {
        type: 'word-bank',
        prompt: ui.buildSourceSentence(sourceMeta.nativeName),
        sourcePhrase: target3,
        tokens: wb2Tokens,
        answerTokens: wb2AnswerTokens,
        explanation: ui.explanationPrefix(target3, source3),
      },
      {
        type: 'match-pairs',
        prompt: ui.matchPairs(targetMeta.nativeName, sourceMeta.nativeName),
        pairs,
        explanation: `${ui.levelLabel(levelNum)} — ${localizedTitle}`,
      },
    ],
  };
}

export const LANGUAGE_COURSES = Object.freeze(
  Object.fromEntries(
    SUPPORTED_LANGUAGES.map((lang) => [
      lang.id,
      {
        id: lang.id,
        name: lang.name,
        nativeName: lang.nativeName,
        flag: lang.flag,
        badgeCode: lang.badgeCode,
        tagline: `${LANGUAGE_COURSE_LEVELS.length} progressive levels in ${lang.nativeName}, from your very first words — ${LIVES_PER_DAY} lives a day.`,
        totalLevels: LANGUAGE_COURSE_LEVELS.length,
      },
    ]),
  ),
);

function normalizeLessonId(lessonId) {
  if (!lessonId) return 'level-1';
  const str = String(lessonId);
  if (/^level-\d+$/.test(str)) return str;
  const legacyMatch = str.match(/u(\d+)-l(\d+)$/);
  if (legacyMatch) {
    const u = Number(legacyMatch[1]);
    const l = Number(legacyMatch[2]);
    return `level-${(u - 1) * 3 + l}`;
  }
  return str;
}

/** Builds one composed language level: a foundation (single words) or a legacy level with a teach step in front. */
function buildLanguageLesson(entry, sourceId, targetId) {
  if (entry.kind === 'foundation') return buildLanguageFoundationLesson(entry, sourceId, targetId);
  const lesson = buildLessonForPair(entry, sourceId, targetId);
  return {
    ...lesson,
    sourceLevel: entry.sourceLevel,
    exercises: [deriveLanguageTeachStep(lesson, targetId), ...lesson.exercises],
  };
}

const languageLessonCache = new Map();
let cachedHistoryLessons = null;
let cachedChessLessons = null;
const codeLessonCache = new Map();

function historyLessonsFor() {
  if (!cachedHistoryLessons) {
    cachedHistoryLessons = Object.freeze(
      HISTORY_COURSE_LEVELS.map((entry) => buildHistoryCourseLesson(entry)),
    );
  }
  return cachedHistoryLessons;
}

function chessLessonsFor() {
  if (!cachedChessLessons) {
    cachedChessLessons = Object.freeze(
      CHESS_COURSE_LEVELS.map((entry) => buildChessCourseLesson(entry)),
    );
  }
  return cachedChessLessons;
}

function codeLessonsFor(safeCode) {
  let lessons = codeLessonCache.get(safeCode);
  if (!lessons) {
    lessons = Object.freeze(
      CODE_COURSE_LEVELS.map((entry) => buildCodeCourseLesson(entry, safeCode)),
    );
    codeLessonCache.set(safeCode, lessons);
  }
  return lessons;
}

/** The whole language course for a pair. Lessons are plain data that never change, so build them once. */
function languageLessonsFor(sourceId, targetId) {
  const key = `${sourceId}>${targetId}`;
  let lessons = languageLessonCache.get(key);
  if (!lessons) {
    lessons = Object.freeze(
      LANGUAGE_COURSE_LEVELS.map((entry) => buildLanguageLesson(entry, sourceId, targetId)),
    );
    languageLessonCache.set(key, lessons);
  }
  return lessons;
}

function defaultLanguageState() {
  return {
    xp: 0,
    crowns: 0,
    streak: 0,
    lastCompletedDate: null,
    completedLessons: {},
    masteredWords: [],
  };
}

const DEFAULT_MODE_THEMES = Object.freeze({
  'language-learning': true,
  'world-history': true,
  'chess-tactics': true,
  'code-logic': true,
  [MORSE_MODE_ID]: true,
});

function clampLives(value) {
  const number = Math.round(Number(value));
  if (!Number.isFinite(number)) return LIVES_PER_DAY;
  return Math.min(LIVES_PER_DAY, Math.max(0, number));
}

/** Keeps only well-formed `{ date, left }` records, one per gamemode. */
function normalizeLivesState(raw) {
  const lives = {};
  if (!raw || typeof raw !== 'object') return lives;
  for (const [modeId, record] of Object.entries(raw)) {
    if (record && typeof record.date === 'string' && record.date) {
      lives[modeId] = { date: record.date, left: clampLives(record.left) };
    }
  }
  return lives;
}

function trackHasProgress(track) {
  return (
    Boolean(track) &&
    ((Number(track.xp) || 0) > 0 || Object.keys(track.completedLessons ?? {}).length > 0)
  );
}

function hasAnyProgress(raw) {
  if (!raw || typeof raw !== 'object') return false;
  return [
    ...Object.values(raw.languages ?? {}),
    ...Object.values(raw.codeTracks ?? {}),
    raw.historyTrack,
    raw.chessTrack,
    raw.morseTrack,
  ].some(trackHasProgress);
}

function defaultRootState() {
  const languages = {};
  for (const lang of SUPPORTED_LANGUAGES) {
    languages[lang.id] = defaultLanguageState();
  }
  const codeTracks = {};
  for (const codeLang of SUPPORTED_CODE_LANGUAGES) {
    codeTracks[codeLang.id] = defaultLanguageState();
  }
  return {
    curriculumVersion: CURRICULUM_VERSION,
    sourceLanguage: 'en',
    activeLanguage: 'no',
    activeCodeLanguage: 'python',
    modeThemes: { ...DEFAULT_MODE_THEMES },
    languages,
    historyTrack: defaultLanguageState(),
    chessTrack: defaultLanguageState(),
    morseTrack: defaultLanguageState(),
    codeTracks,
    lives: {},
    morsePrefs: normalizeMorsePrefs(),
    migrationNotice: null,
  };
}

/** A fresh root that keeps the learner's settings but none of the level progress. */
function restartedRoot(old) {
  const fresh = defaultRootState();
  return {
    ...fresh,
    sourceLanguage: old.sourceLanguage ?? fresh.sourceLanguage,
    activeLanguage: old.activeLanguage ?? fresh.activeLanguage,
    activeCodeLanguage: old.activeCodeLanguage ?? fresh.activeCodeLanguage,
    modeThemes: {
      ...fresh.modeThemes,
      ...(old.modeThemes && typeof old.modeThemes === 'object' ? old.modeThemes : {}),
    },
  };
}

function normaliseLogin(user) {
  const raw = typeof user === 'string' ? user : user?.login;
  const clean = String(raw ?? '').trim().toLowerCase();
  return clean || null;
}

function hydrateTrackState(rawTrack) {
  const raw = rawTrack && typeof rawTrack === 'object' ? rawTrack : {};
  const normalizedCompleted = {};
  for (const [k, v] of Object.entries(raw.completedLessons ?? {})) {
    if (v && typeof v === 'object') {
      normalizedCompleted[normalizeLessonId(k)] = {
        completedAt: v.completedAt ?? null,
        bestAccuracy: Number.isFinite(Number(v.bestAccuracy)) ? Number(v.bestAccuracy) : 100,
        crowns: Number.isFinite(Number(v.crowns)) ? Number(v.crowns) : 1,
      };
    }
  }
  return {
    ...defaultLanguageState(),
    xp: Number.isFinite(Number(raw.xp)) ? Number(raw.xp) : 0,
    crowns: Number.isFinite(Number(raw.crowns)) ? Number(raw.crowns) : 0,
    streak: Number.isFinite(Number(raw.streak)) ? Number(raw.streak) : 0,
    lastCompletedDate: typeof raw.lastCompletedDate === 'string' ? raw.lastCompletedDate : null,
    completedLessons: normalizedCompleted,
    masteredWords: Array.isArray(raw.masteredWords) ? [...raw.masteredWords] : [],
  };
}

function hydrateRootState(loaded, migrationNotice = null) {
  const initialLanguages = {};
  for (const lang of SUPPORTED_LANGUAGES) {
    initialLanguages[lang.id] = hydrateTrackState(loaded?.languages?.[lang.id]);
  }

  const initialCodeTracks = {};
  for (const codeLang of SUPPORTED_CODE_LANGUAGES) {
    initialCodeTracks[codeLang.id] = hydrateTrackState(loaded?.codeTracks?.[codeLang.id]);
  }

  const initialHistoryTrack = hydrateTrackState(loaded?.historyTrack);
  const initialChessTrack = hydrateTrackState(loaded?.chessTrack);
  const initialMorseTrack = hydrateTrackState(loaded?.morseTrack);

  let initialActive = LANGUAGE_BY_ID[loaded?.activeLanguage] ? loaded.activeLanguage : 'no';
  let initialSource = LANGUAGE_BY_ID[loaded?.sourceLanguage] ? loaded.sourceLanguage : 'en';
  if (initialSource === initialActive) {
    initialSource = initialActive === 'en' ? 'no' : 'en';
  }
  const initialActiveCode = CODE_LANGUAGE_BY_ID[loaded?.activeCodeLanguage]
    ? loaded.activeCodeLanguage
    : 'python';

  const initialModeThemes = {
    ...DEFAULT_MODE_THEMES,
    ...(loaded?.modeThemes && typeof loaded.modeThemes === 'object' ? loaded.modeThemes : {}),
  };

  return {
    curriculumVersion: CURRICULUM_VERSION,
    sourceLanguage: initialSource,
    activeLanguage: initialActive,
    activeCodeLanguage: initialActiveCode,
    modeThemes: initialModeThemes,
    languages: initialLanguages,
    historyTrack: initialHistoryTrack,
    chessTrack: initialChessTrack,
    morseTrack: initialMorseTrack,
    codeTracks: initialCodeTracks,
    lives: normalizeLivesState(loaded?.lives),
    morsePrefs: normalizeMorsePrefs(loaded?.morsePrefs),
    migrationNotice: migrationNotice ?? loaded?.migrationNotice ?? null,
    updatedAt: Number.isFinite(Number(loaded?.updatedAt)) ? Number(loaded.updatedAt) : 0,
  };
}

function mergeTrackState(curRaw, incRaw) {
  const cur = hydrateTrackState(curRaw);
  const inc = hydrateTrackState(incRaw);
  const completedLessons = { ...cur.completedLessons };
  for (const [lessonId, incRec] of Object.entries(inc.completedLessons)) {
    const curRec = completedLessons[lessonId];
    if (!curRec) {
      completedLessons[lessonId] = { ...incRec };
    } else {
      completedLessons[lessonId] = {
        completedAt:
          incRec.completedAt && (!curRec.completedAt || incRec.completedAt >= curRec.completedAt)
            ? incRec.completedAt
            : curRec.completedAt,
        bestAccuracy: Math.max(curRec.bestAccuracy ?? 0, incRec.bestAccuracy ?? 0),
        crowns: Math.max(curRec.crowns ?? 1, incRec.crowns ?? 1),
      };
    }
  }

  const masteredWords = [...cur.masteredWords];
  const seenTargets = new Set(masteredWords.map((w) => w?.target).filter(Boolean));
  for (const w of inc.masteredWords) {
    if (w?.target && !seenTargets.has(w.target)) {
      masteredWords.push(w);
      seenTargets.add(w.target);
    }
  }

  const latestDate =
    inc.lastCompletedDate &&
    (!cur.lastCompletedDate || inc.lastCompletedDate >= cur.lastCompletedDate)
      ? inc.lastCompletedDate
      : cur.lastCompletedDate;

  const completedCount = Object.keys(completedLessons).length;
  return {
    xp: Math.max(cur.xp, inc.xp, completedCount * 25),
    crowns: Math.max(cur.crowns, inc.crowns, completedCount),
    streak:
      latestDate === inc.lastCompletedDate && inc.streak > 0
        ? Math.max(cur.streak, inc.streak)
        : Math.max(cur.streak, inc.streak),
    lastCompletedDate: latestDate,
    completedLessons,
    masteredWords,
  };
}

export function mergeUserLearningPathState(curRaw, incRaw) {
  const cur = hydrateRootState(curRaw);
  const inc = hydrateRootState(incRaw);
  const incNewer = (inc.updatedAt ?? 0) >= (cur.updatedAt ?? 0);
  const newer = incNewer ? inc : cur;

  const languages = {};
  for (const lang of SUPPORTED_LANGUAGES) {
    languages[lang.id] = mergeTrackState(cur.languages[lang.id], inc.languages[lang.id]);
  }
  const codeTracks = {};
  for (const codeLang of SUPPORTED_CODE_LANGUAGES) {
    codeTracks[codeLang.id] = mergeTrackState(
      cur.codeTracks[codeLang.id],
      inc.codeTracks[codeLang.id],
    );
  }

  const lives = { ...cur.lives };
  for (const [modeId, incLife] of Object.entries(inc.lives ?? {})) {
    const curLife = lives[modeId];
    if (!curLife || incLife.date > curLife.date) {
      lives[modeId] = { ...incLife };
    } else if (incLife.date === curLife.date) {
      lives[modeId] = { date: incLife.date, left: Math.min(curLife.left, incLife.left) };
    }
  }

  return {
    curriculumVersion: CURRICULUM_VERSION,
    sourceLanguage: newer.sourceLanguage,
    activeLanguage: newer.activeLanguage,
    activeCodeLanguage: newer.activeCodeLanguage,
    modeThemes: { ...cur.modeThemes, ...newer.modeThemes },
    languages,
    historyTrack: mergeTrackState(cur.historyTrack, inc.historyTrack),
    chessTrack: mergeTrackState(cur.chessTrack, inc.chessTrack),
    morseTrack: mergeTrackState(cur.morseTrack, inc.morseTrack),
    codeTracks,
    lives,
    morsePrefs: normalizeMorsePrefs(newer.morsePrefs),
    migrationNotice: cur.migrationNotice ?? inc.migrationNotice ?? null,
    updatedAt: Math.max(cur.updatedAt ?? 0, inc.updatedAt ?? 0),
  };
}

export function mergeLearningPathSnapshots(existingByUser = {}, incomingByUser = {}) {
  const out = {};
  if (existingByUser && typeof existingByUser === 'object') {
    for (const [rawLogin, rawState] of Object.entries(existingByUser)) {
      const login = normaliseLogin(rawLogin);
      if (!login || !rawState || typeof rawState !== 'object') continue;
      if (rawState.curriculumVersion && rawState.curriculumVersion !== CURRICULUM_VERSION) continue;
      out[login] = hydrateRootState(rawState);
    }
  }
  if (incomingByUser && typeof incomingByUser === 'object') {
    for (const [rawLogin, rawState] of Object.entries(incomingByUser)) {
      const login = normaliseLogin(rawLogin);
      if (!login || !rawState || typeof rawState !== 'object') continue;
      if (rawState.curriculumVersion && rawState.curriculumVersion !== CURRICULUM_VERSION) continue;
      out[login] = out[login]
        ? mergeUserLearningPathState(out[login], rawState)
        : hydrateRootState(rawState);
    }
  }
  return out;
}

/**
 * Creates the persistent Learning Path store.
 * Accepts either `createLearningPathStore(storage)` or `createLearningPathStore({ storage, user, fetchImpl })`.
 */
export function createLearningPathStore(storageOrOpts) {
  const storage = storageOrOpts?.read ? storageOrOpts : storageOrOpts?.storage;
  const fetchImpl =
    storageOrOpts && !storageOrOpts.read && 'fetchImpl' in storageOrOpts
      ? storageOrOpts.fetchImpl
      : globalThis.fetch;
  let activeLogin = normaliseLogin(storageOrOpts?.user);
  const listeners = new Set();

  const stored = storage.read(STORAGE_KEYS.learningPath, null);
  let loaded = stored ?? defaultRootState();
  let migrationNotice = stored?.migrationNotice ?? null;
  let needsSave = false;

  // Progress saved under an older level layout would be mis-mapped onto the new from-scratch courses,
  // so keep a copy of it, restart the paths and tell the learner once.
  if (stored && stored.curriculumVersion !== CURRICULUM_VERSION) {
    needsSave = true;
    if (hasAnyProgress(stored)) {
      const backedUp = storage.write(STORAGE_KEYS.learningPathBackup, stored);
      loaded = restartedRoot(stored);
      migrationNotice = {
        fromVersion: Number(stored.curriculumVersion) || 1,
        toVersion: CURRICULUM_VERSION,
        backedUp: backedUp !== false,
      };
    }
  }

  const byUser = mergeLearningPathSnapshots({}, stored?.byUser);
  let baseUnscopedState = hydrateRootState(loaded, migrationNotice);

  if (activeLogin) {
    if (!byUser[activeLogin] && hasAnyProgress(baseUnscopedState)) {
      byUser[activeLogin] = hydrateRootState({
        ...baseUnscopedState,
        updatedAt: Date.now(),
      });
      baseUnscopedState = defaultRootState();
      needsSave = true;
    } else if (!byUser[activeLogin]) {
      byUser[activeLogin] = hydrateRootState(baseUnscopedState);
    }
  }

  const defaultThemes = { ...DEFAULT_MODE_THEMES };
  const state = hydrateRootState(
    activeLogin ? byUser[activeLogin] : baseUnscopedState,
    migrationNotice,
  );

  function applyStateFrom(sourceObj) {
    const next = hydrateRootState(sourceObj);
    state.curriculumVersion = next.curriculumVersion;
    state.sourceLanguage = next.sourceLanguage;
    state.activeLanguage = next.activeLanguage;
    state.activeCodeLanguage = next.activeCodeLanguage;
    state.modeThemes = next.modeThemes;
    state.languages = next.languages;
    state.historyTrack = next.historyTrack;
    state.chessTrack = next.chessTrack;
    state.morseTrack = next.morseTrack;
    state.codeTracks = next.codeTracks;
    state.lives = next.lives;
    state.morsePrefs = next.morsePrefs;
    state.migrationNotice = next.migrationNotice;
    state.updatedAt = next.updatedAt;
  }

  function notifyListeners() {
    for (const fn of listeners) {
      try {
        fn(state);
      } catch {
        /* ignore listener errors */
      }
    }
  }

  function pushToServer() {
    if (!activeLogin || typeof fetchImpl !== 'function') return;
    const userSnapshot = byUser[activeLogin];
    if (!userSnapshot) return;
    fetchImpl('/api/leaderboard', {
      method: 'POST',
      cache: 'no-store',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        learningPathByUser: { [activeLogin]: userSnapshot },
      }),
    })
      .then((r) => (r?.ok ? r.json() : null))
      .then((data) => {
        if (data?.learningPathByUser) {
          mergeRemoteLearningPath(data.learningPathByUser);
        }
      })
      .catch(() => {});
  }

  function save({ sync = true } = {}) {
    state.updatedAt = Date.now();
    if (activeLogin) {
      byUser[activeLogin] = hydrateRootState(state);
    } else {
      baseUnscopedState = hydrateRootState(state);
    }
    storage.write(STORAGE_KEYS.learningPath, {
      ...state,
      byUser,
    });
    if (sync && activeLogin) {
      pushToServer();
    }
  }

  if (needsSave) save({ sync: false });

  function getSourceLanguageId() {
    return state.sourceLanguage;
  }

  function setSourceLanguage(langId) {
    if (!LANGUAGE_BY_ID[langId]) return false;
    state.sourceLanguage = langId;
    if (state.activeLanguage === langId) {
      const fallback = SUPPORTED_LANGUAGES.find((l) => l.id !== langId);
      if (fallback) state.activeLanguage = fallback.id;
    }
    save();
    return true;
  }

  function getActiveLanguageId() {
    return state.activeLanguage;
  }

  function getActiveLanguage() {
    return state.activeLanguage;
  }

  function setActiveLanguage(langId) {
    if (!LANGUAGE_BY_ID[langId]) return false;
    state.activeLanguage = langId;
    if (state.sourceLanguage === langId) {
      const fallback = SUPPORTED_LANGUAGES.find((l) => l.id !== langId);
      if (fallback) state.sourceLanguage = fallback.id;
    }
    save();
    return true;
  }

  function getActiveCodeLanguageId() {
    return state.activeCodeLanguage;
  }

  function setActiveCodeLanguage(codeLangId) {
    if (!CODE_LANGUAGE_BY_ID[codeLangId]) return false;
    state.activeCodeLanguage = codeLangId;
    save();
    return true;
  }

  function isModeThemeEnabled(modeId = 'language-learning') {
    if (!state.modeThemes || typeof state.modeThemes !== 'object') {
      state.modeThemes = { ...defaultThemes };
    }
    return state.modeThemes[modeId] !== false;
  }

  function setModeThemeEnabled(modeId, enabled) {
    if (!state.modeThemes || typeof state.modeThemes !== 'object') {
      state.modeThemes = { ...defaultThemes };
    }
    state.modeThemes[modeId] = Boolean(enabled);
    save();
    return state.modeThemes[modeId];
  }

  function toggleModeTheme(modeId = 'language-learning') {
    return setModeThemeEnabled(modeId, !isModeThemeEnabled(modeId));
  }

  function getSupportedCodeLanguages() {
    return SUPPORTED_CODE_LANGUAGES;
  }

  function getSupportedLanguages() {
    return SUPPORTED_LANGUAGES;
  }

  function getLearningModes() {
    return LEARNING_PATH_MODES;
  }

  function getLanguageMeta(langId) {
    return LANGUAGE_BY_ID[langId] ?? LANGUAGE_BY_ID.en;
  }

  function getCourse(langId = state.activeLanguage, sourceLang = state.sourceLanguage) {
    const targetMeta = getLanguageMeta(langId);
    const sourceMeta = getLanguageMeta(sourceLang);
    const lessons = languageLessonsFor(sourceMeta.id, targetMeta.id);
    return {
      id: targetMeta.id,
      modeId: 'language-learning',
      name: `${targetMeta.name} (${targetMeta.nativeName})`,
      shortName: targetMeta.name,
      nativeName: targetMeta.nativeName,
      flag: targetMeta.flag,
      badgeCode: targetMeta.badgeCode,
      sourceLanguageId: sourceMeta.id,
      sourceLanguageName: sourceMeta.name,
      sourceLanguageNativeName: sourceMeta.nativeName,
      sourceLanguageFlag: sourceMeta.flag,
      tagline: `Learn ${targetMeta.name} with explanations and translations in ${sourceMeta.nativeName}.`,
      lessons,
      totalLevels: lessons.length,
    };
  }

  function getAllCourses() {
    return SUPPORTED_LANGUAGES.map((lang) => ({
      id: lang.id,
      name: `${lang.name} (${lang.nativeName})`,
      shortName: lang.name,
      nativeName: lang.nativeName,
      flag: lang.flag,
      badgeCode: lang.badgeCode,
      totalLevels: LANGUAGE_COURSE_LEVELS.length,
    }));
  }

  function getLanguageProgress(langId = state.activeLanguage) {
    const safeId = LANGUAGE_BY_ID[langId] ? langId : state.activeLanguage;
    if (!state.languages[safeId]) {
      state.languages[safeId] = defaultLanguageState();
    }
    return state.languages[safeId];
  }

  function getAllLessonsFlat(langId = state.activeLanguage, sourceLang = state.sourceLanguage) {
    return getCourse(langId, sourceLang).lessons;
  }

  /**
   * Lives left today in a gamemode (shared by every track of that gamemode, e.g. all code languages).
   * A record from an earlier day simply means a fresh set of lives.
   */
  function getLives(modeId = 'language-learning', todayIso = null) {
    const record = state.lives[modeId];
    const fresh = !record || Boolean(todayIso && record.date !== todayIso);
    const left = fresh ? LIVES_PER_DAY : clampLives(record.left);
    return {
      modeId,
      left,
      max: LIVES_PER_DAY,
      depleted: left <= 0,
      date: todayIso ?? record?.date ?? null,
    };
  }

  /** Spends one life (never below zero). It is saved at once, so leaving a level never refunds it. */
  function loseLife(modeId = 'language-learning', todayIso = null) {
    if (!todayIso) return getLives(modeId, null);
    const { left } = getLives(modeId, todayIso);
    state.lives[modeId] = { date: todayIso, left: Math.max(0, left - 1) };
    save();
    return getLives(modeId, todayIso);
  }

  /**
   * Whether a level may be started today, and why not:
   * - Admin Mode (or an unknown date) always allows it.
   * - Completed levels can be replayed any time, for free (a replay never costs lives).
   * - A new level needs a free daily slot (`daily-limit`) and at least one life (`no-lives`).
   * @returns {{ canPlay: boolean, reason: 'ok'|'daily-limit'|'no-lives', replay: boolean, lives: object }}
   */
  function getLessonAccess(
    modeId = 'language-learning',
    trackId = null,
    lessonId = null,
    todayIso = null,
    adminUnlocked = false,
  ) {
    const lives = getLives(modeId, todayIso);
    const prog = getModeTrackProgress(modeId, trackId);
    const replay = Boolean(lessonId && prog.completedLessons?.[normalizeLessonId(lessonId)]);
    if (adminUnlocked || !todayIso || replay) return { canPlay: true, reason: 'ok', replay, lives };
    if (prog.lastCompletedDate === todayIso) return { canPlay: false, reason: 'daily-limit', replay, lives };
    if (lives.depleted) return { canPlay: false, reason: 'no-lives', replay, lives };
    return { canPlay: true, reason: 'ok', replay, lives };
  }

  /**
   * Checks whether the player can play a given language lesson today (see `getLessonAccess`).
   */
  function canPlayToday(langId = state.activeLanguage, todayIso, adminUnlocked = false, lessonId = null) {
    return getLessonAccess('language-learning', langId, lessonId, todayIso, adminUnlocked).canPlay;
  }

  function getLessonStatuses(langId = state.activeLanguage, adminUnlocked = false) {
    const prog = getLanguageProgress(langId);
    const map = {};
    let foundCurrent = false;

    for (const lvl of LANGUAGE_COURSE_LEVELS) {
      const done = Boolean(prog.completedLessons?.[lvl.id]);
      if (done) {
        map[lvl.id] = 'completed';
      } else if (!foundCurrent) {
        map[lvl.id] = 'current';
        foundCurrent = true;
      } else {
        map[lvl.id] = adminUnlocked ? 'current' : 'locked';
      }
    }
    return map;
  }

  /**
   * Returns only the levels that should be visible in the UI without spoiling future content:
   * - All completed levels
   * - The current unlocked active level
   * - A single mystery placeholder for the immediate next level ("Unlock Level N+1 by beating Level N")
   * (When Admin Mode is ON, every level is accessible.)
   */
  function getVisibleLevels(langId = state.activeLanguage, sourceLang = state.sourceLanguage, adminUnlocked = false) {
    const lessons = getAllLessonsFlat(langId, sourceLang);
    const statuses = getLessonStatuses(langId, adminUnlocked);
    const prog = getLanguageProgress(langId);
    const ui = UI_PROMPTS_BY_LANG[sourceLang] ?? UI_PROMPTS_BY_LANG.en;

    const visible = [];
    let currentLevelNumber = null;

    for (const lesson of lessons) {
      const status = statuses[lesson.id] ?? 'locked';
      if (status === 'completed' || status === 'current') {
        visible.push({
          kind: 'level',
          status,
          lesson,
          record: prog.completedLessons?.[lesson.id] ?? null,
        });
        if (status === 'current' && currentLevelNumber === null) {
          currentLevelNumber = lesson.levelNumber;
        }
      } else if (!adminUnlocked && currentLevelNumber !== null && lesson.levelNumber === currentLevelNumber + 1) {
        visible.push({
          kind: 'mystery-next',
          status: 'locked',
          levelNumber: lesson.levelNumber,
          unlockLabel: ui.lockedNextLabel(lesson.levelNumber, currentLevelNumber),
          remainingAfterThis: lessons.length - lesson.levelNumber,
        });
        break;
      }
    }

    return visible;
  }

  function getNextLesson(langId = state.activeLanguage, sourceLang = state.sourceLanguage) {
    const flat = getAllLessonsFlat(langId, sourceLang);
    const prog = getLanguageProgress(langId);
    for (const lesson of flat) {
      if (!prog.completedLessons?.[lesson.id]) {
        return lesson;
      }
    }
    return flat[0] ?? null;
  }

  function getLessonById(langId, lessonId, sourceLang = state.sourceLanguage) {
    const normId = normalizeLessonId(lessonId);
    const flat = getAllLessonsFlat(langId, sourceLang);
    return flat.find((l) => l.id === normId) ?? null;
  }

  function getSummary(langId = state.activeLanguage, todayIso = null) {
    const prog = getLanguageProgress(langId);
    const completedCount = Object.keys(prog.completedLessons ?? {}).length;
    const totalLessons = LANGUAGE_COURSE_LEVELS.length;
    const access = getLessonAccess('language-learning', langId, null, todayIso, false);
    return {
      completedCount,
      totalLessons,
      xp: prog.xp || 0,
      crowns: prog.crowns || 0,
      streak: prog.streak || 0,
      canPlayToday: access.canPlay,
      playReason: access.reason,
      lives: access.lives,
    };
  }

  /**
   * Records a completed language level.
   */
  function recordLessonCompletion({
    langId = state.activeLanguage,
    sourceLang = state.sourceLanguage,
    lessonId,
    todayIso,
    correctCount,
    totalCount,
    heartsLeft,
  }) {
    const normId = normalizeLessonId(lessonId);
    const prog = getLanguageProgress(langId);
    const lesson = getLessonById(langId, normId, sourceLang);
    if (!lesson) return null;

    const accuracy = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 100;
    const baseXp = lesson.xpReward ?? 25;
    const heartBonus = Math.max(0, heartsLeft) * 2;
    const earnedXp = baseXp + heartBonus;

    const prevLessonRecord = prog.completedLessons[normId];
    const isFirstCompletion = !prevLessonRecord;
    const newCrowns = isFirstCompletion ? 1 : 0;

    if (isFirstCompletion && prog.lastCompletedDate !== todayIso) {
      if (prog.lastCompletedDate) {
        const prev = new Date(`${prog.lastCompletedDate}T00:00:00Z`);
        const curr = new Date(`${todayIso}T00:00:00Z`);
        const diffDays = Math.round((curr - prev) / 86400000);
        prog.streak = diffDays === 1 ? (prog.streak || 0) + 1 : 1;
      } else {
        prog.streak = 1;
      }
      prog.lastCompletedDate = todayIso;
    }

    prog.xp = (prog.xp || 0) + earnedXp;
    prog.crowns = (prog.crowns || 0) + newCrowns;
    prog.completedLessons[normId] = {
      completedAt: todayIso,
      bestAccuracy: Math.max(accuracy, prevLessonRecord?.bestAccuracy ?? 0),
      crowns: Math.min(3, (prevLessonRecord?.crowns ?? 0) + 1),
    };

    const existingSet = new Set((prog.masteredWords ?? []).map((w) => w.target));
    for (const vocab of lesson.vocabulary ?? []) {
      if (!existingSet.has(vocab.target)) {
        prog.masteredWords.push({
          target: vocab.target,
          translation: vocab.translation,
          sourceLang,
          lessonId: normId,
          levelNumber: lesson.levelNumber,
        });
        existingSet.add(vocab.target);
      }
    }

    const unlockedNextLevelNumber =
      lesson.levelNumber < LANGUAGE_COURSE_LEVELS.length ? lesson.levelNumber + 1 : null;

    save();
    return {
      earnedXp,
      accuracy,
      streak: prog.streak,
      totalXp: prog.xp,
      totalCrowns: prog.crowns,
      isFirstCompletion,
      completedLevelNumber: lesson.levelNumber,
      unlockedNextLevelNumber,
    };
  }

  /**
   * Resolves the progress state bucket and lesson list for any of the 5 Learning Path modes:
   * - `language-learning` (keyed by target `langId` + `sourceLang`)
   * - `world-history`
   * - `chess-tactics`
   * - `code-logic` (keyed by `codeLangId`)
   * - `morse-code`
   */
  function getModeTrackProgress(modeId, trackId = null) {
    if (modeId === 'world-history') {
      if (!state.historyTrack) state.historyTrack = defaultLanguageState();
      return state.historyTrack;
    }
    if (modeId === 'chess-tactics') {
      if (!state.chessTrack) state.chessTrack = defaultLanguageState();
      return state.chessTrack;
    }
    if (modeId === MORSE_MODE_ID) {
      if (!state.morseTrack) state.morseTrack = defaultLanguageState();
      return state.morseTrack;
    }
    if (modeId === 'code-logic') {
      const safeCode = CODE_LANGUAGE_BY_ID[trackId] ? trackId : state.activeCodeLanguage;
      if (!state.codeTracks[safeCode]) state.codeTracks[safeCode] = defaultLanguageState();
      return state.codeTracks[safeCode];
    }
    return getLanguageProgress(trackId || state.activeLanguage);
  }

  function getModeCourse(modeId, trackId = null) {
    if (modeId === 'world-history') {
      const lessons = historyLessonsFor();
      return {
        id: 'world-history',
        modeId: 'world-history',
        name: 'Eras of World History',
        shortName: 'World History',
        nativeName: '4.5B BCE → Present',
        flag: '🏛️',
        badgeCode: 'HIST',
        tagline:
          'From "what is history?" to the 21st century — with roleplay decisions, animated visuals, video explainers, Timeline Sort mini-games, and quizzes.',
        lessons,
        totalLevels: lessons.length,
      };
    }
    if (modeId === 'chess-tactics') {
      const lessons = chessLessonsFor();
      return {
        id: 'chess-tactics',
        modeId: 'chess-tactics',
        name: 'Chess & Tactical Patterns',
        shortName: 'Chess Tactics',
        nativeName: 'Interactive Board & Coach Bot',
        flag: '♟️',
        badgeCode: 'CHESS',
        tagline:
          'Start with the board and the pieces, then learn forks, pins, skewers, sacrifices, and endgames — with instant feedback on why a move is a mistake and what is better.',
        lessons,
        totalLevels: lessons.length,
      };
    }
    if (modeId === MORSE_MODE_ID) {
      return {
        id: MORSE_MODE_ID,
        modeId: MORSE_MODE_ID,
        name: 'Morse Code',
        shortName: 'Morse',
        nativeName: 'Listen · Tap · Decode',
        flag: '📡',
        badgeCode: 'CW',
        tagline:
          'From "what is Morse code?" to reading real radio messages — listen, tap and decode with sound.',
        lessons: MORSE_LEVELS,
        totalLevels: MORSE_LEVELS.length,
      };
    }
    if (modeId === 'code-logic') {
      const safeCode = CODE_LANGUAGE_BY_ID[trackId] ? trackId : state.activeCodeLanguage;
      const codeMeta = CODE_LANGUAGE_BY_ID[safeCode];
      const lessons = codeLessonsFor(safeCode);
      return {
        id: safeCode,
        modeId: 'code-logic',
        name: `${codeMeta.name} Foundations`,
        shortName: codeMeta.name,
        nativeName: codeMeta.fileExt,
        flag: codeMeta.icon,
        badgeCode: codeMeta.badgeCode,
        runCmd: codeMeta.runCmd,
        vscodeExtension: codeMeta.vscodeExtension,
        tagline: codeMeta.tagline,
        starterTasks: (VSCODE_STARTER_TASKS[safeCode] ?? []).map((task) => ({
          ...task,
          minLevel: courseLevelForLegacy('code-logic', task.minLevel),
        })),
        lessons,
        totalLevels: lessons.length,
      };
    }
    return getCourse(trackId || state.activeLanguage, state.sourceLanguage);
  }

  function canPlayModeToday(modeId, trackId = null, todayIso = null, adminUnlocked = false, lessonId = null) {
    return getLessonAccess(modeId, trackId, lessonId, todayIso, adminUnlocked).canPlay;
  }

  function getModeLessonStatuses(modeId, trackId = null, adminUnlocked = false) {
    const course = getModeCourse(modeId, trackId);
    const prog = getModeTrackProgress(modeId, trackId);
    const map = {};
    let foundCurrent = false;

    for (const lesson of course.lessons) {
      const done = Boolean(prog.completedLessons?.[lesson.id]);
      if (done) {
        map[lesson.id] = 'completed';
      } else if (!foundCurrent) {
        map[lesson.id] = 'current';
        foundCurrent = true;
      } else {
        map[lesson.id] = adminUnlocked ? 'current' : 'locked';
      }
    }
    return map;
  }

  function getModeVisibleLevels(modeId, trackId = null, adminUnlocked = false) {
    if (modeId === 'language-learning') {
      return getVisibleLevels(trackId || state.activeLanguage, state.sourceLanguage, adminUnlocked);
    }
    const course = getModeCourse(modeId, trackId);
    const statuses = getModeLessonStatuses(modeId, trackId, adminUnlocked);
    const prog = getModeTrackProgress(modeId, trackId);

    const visible = [];
    let currentLevelNumber = null;

    for (const lesson of course.lessons) {
      const status = statuses[lesson.id] ?? 'locked';
      if (status === 'completed' || status === 'current') {
        visible.push({
          kind: 'level',
          status,
          lesson,
          record: prog.completedLessons?.[lesson.id] ?? null,
        });
        if (status === 'current' && currentLevelNumber === null) {
          currentLevelNumber = lesson.levelNumber;
        }
      } else if (
        !adminUnlocked &&
        currentLevelNumber !== null &&
        lesson.levelNumber === currentLevelNumber + 1
      ) {
        visible.push({
          kind: 'mystery-next',
          status: 'locked',
          levelNumber: lesson.levelNumber,
          unlockLabel: `Unlock Level ${lesson.levelNumber} by beating Level ${currentLevelNumber}`,
          remainingAfterThis: course.lessons.length - lesson.levelNumber,
        });
        break;
      }
    }
    return visible;
  }

  function getModeNextLesson(modeId, trackId = null) {
    const course = getModeCourse(modeId, trackId);
    const prog = getModeTrackProgress(modeId, trackId);
    for (const lesson of course.lessons) {
      if (!prog.completedLessons?.[lesson.id]) {
        return lesson;
      }
    }
    return course.lessons[0] ?? null;
  }

  function getModeLessonById(modeId, lessonId, trackId = null) {
    const normId = normalizeLessonId(lessonId);
    const course = getModeCourse(modeId, trackId);
    return course.lessons.find((l) => l.id === normId) ?? null;
  }

  function getModeSummary(modeId, trackId = null, todayIso = null) {
    if (modeId === 'language-learning') {
      return getSummary(trackId || state.activeLanguage, todayIso);
    }
    const course = getModeCourse(modeId, trackId);
    const prog = getModeTrackProgress(modeId, trackId);
    const completedCount = Object.keys(prog.completedLessons ?? {}).length;
    const totalLessons = course.lessons.length;
    const access = getLessonAccess(modeId, trackId, null, todayIso, false);
    return {
      completedCount,
      totalLessons,
      xp: prog.xp || 0,
      crowns: prog.crowns || 0,
      streak: prog.streak || 0,
      canPlayToday: access.canPlay,
      playReason: access.reason,
      lives: access.lives,
    };
  }

  function recordModeLessonCompletion({
    modeId = 'language-learning',
    trackId = null,
    lessonId,
    todayIso,
    correctCount = 4,
    totalCount = 4,
  }) {
    if (modeId === 'language-learning') {
      return recordLessonCompletion({
        langId: trackId || state.activeLanguage,
        sourceLang: state.sourceLanguage,
        lessonId,
        todayIso,
        correctCount,
        totalCount,
        heartsLeft: 0,
      });
    }
    const normId = normalizeLessonId(lessonId);
    const prog = getModeTrackProgress(modeId, trackId);
    const course = getModeCourse(modeId, trackId);
    const lesson = course.lessons.find((l) => l.id === normId);
    if (!lesson) return null;

    const accuracy = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 100;
    const earnedXp = lesson.xpReward ?? 30;

    const prevLessonRecord = prog.completedLessons[normId];
    const isFirstCompletion = !prevLessonRecord;
    const newCrowns = isFirstCompletion ? 1 : 0;

    if (isFirstCompletion && prog.lastCompletedDate !== todayIso) {
      if (prog.lastCompletedDate) {
        const prev = new Date(`${prog.lastCompletedDate}T00:00:00Z`);
        const curr = new Date(`${todayIso}T00:00:00Z`);
        const diffDays = Math.round((curr - prev) / 86400000);
        prog.streak = diffDays === 1 ? (prog.streak || 0) + 1 : 1;
      } else {
        prog.streak = 1;
      }
      prog.lastCompletedDate = todayIso;
    }

    prog.xp = (prog.xp || 0) + earnedXp;
    prog.crowns = (prog.crowns || 0) + newCrowns;
    prog.completedLessons[normId] = {
      completedAt: todayIso,
      bestAccuracy: Math.max(accuracy, prevLessonRecord?.bestAccuracy ?? 0),
      crowns: Math.min(3, (prevLessonRecord?.crowns ?? 0) + 1),
    };

    const existingSet = new Set((prog.masteredWords ?? []).map((w) => w.target));
    for (const vocab of lesson.vocabulary ?? []) {
      if (!existingSet.has(vocab.target)) {
        prog.masteredWords.push({
          target: vocab.target,
          translation: vocab.translation,
          lessonId: normId,
          levelNumber: lesson.levelNumber,
        });
        existingSet.add(vocab.target);
      }
    }

    const unlockedNextLevelNumber =
      lesson.levelNumber < course.lessons.length ? lesson.levelNumber + 1 : null;

    save();
    return {
      earnedXp,
      accuracy,
      streak: prog.streak,
      totalXp: prog.xp,
      totalCrowns: prog.crowns,
      isFirstCompletion,
      completedLevelNumber: lesson.levelNumber,
      unlockedNextLevelNumber,
    };
  }

  function getMorsePrefs() {
    return { ...state.morsePrefs };
  }

  /** Merges and re-clamps sound / speed / tone preferences for the Morse gamemode. */
  function setMorsePrefs(partial = {}) {
    state.morsePrefs = normalizeMorsePrefs({ ...state.morsePrefs, ...partial });
    save();
    return getMorsePrefs();
  }

  /** `{ fromVersion, toVersion, backedUp }` while the "your paths were rebuilt" notice is unread, else `null`. */
  function getMigrationNotice() {
    return state.migrationNotice ? { ...state.migrationNotice } : null;
  }

  function dismissMigrationNotice() {
    if (!state.migrationNotice) return false;
    state.migrationNotice = null;
    save();
    return true;
  }

  function resetAll() {
    const fresh = defaultRootState();
    applyStateFrom(fresh);
    if (activeLogin) {
      byUser[activeLogin] = hydrateRootState(fresh);
    } else {
      baseUnscopedState = hydrateRootState(fresh);
    }
    save();
  }

  /**
   * Bind the Learning Path store to the currently signed-in GitHub user (`@login`).
   * Any pre-existing unscoped local progress is promoted to the user's account
   * on first sign-in, and signing out resets the active view while keeping
   * all GitHub accounts' saved progress intact.
   */
  function setUser(user, { sync = true } = {}) {
    const nextLogin = normaliseLogin(user);
    if (nextLogin === activeLogin) return state;
    activeLogin = nextLogin;
    if (activeLogin) {
      if (!byUser[activeLogin] && hasAnyProgress(baseUnscopedState)) {
        byUser[activeLogin] = hydrateRootState({
          ...baseUnscopedState,
          updatedAt: Date.now(),
        });
        baseUnscopedState = defaultRootState();
      } else if (!byUser[activeLogin]) {
        byUser[activeLogin] = defaultRootState();
      }
      applyStateFrom(byUser[activeLogin]);
      save({ sync });
    } else {
      applyStateFrom(defaultRootState());
      storage.write(STORAGE_KEYS.learningPath, {
        ...state,
        byUser,
      });
    }
    notifyListeners();
    return state;
  }

  function mergeRemoteLearningPath(remoteByUser) {
    if (!remoteByUser || typeof remoteByUser !== 'object') return byUser;
    let changed = false;
    for (const [rawLogin, rawState] of Object.entries(remoteByUser)) {
      const login = normaliseLogin(rawLogin);
      if (!login || !rawState || typeof rawState !== 'object') continue;
      if (rawState.curriculumVersion && rawState.curriculumVersion !== CURRICULUM_VERSION) continue;
      const before = JSON.stringify(byUser[login] ?? null);
      byUser[login] = byUser[login]
        ? mergeUserLearningPathState(byUser[login], rawState)
        : hydrateRootState(rawState);
      if (JSON.stringify(byUser[login]) !== before) {
        changed = true;
      }
    }
    if (changed) {
      if (activeLogin && byUser[activeLogin]) {
        applyStateFrom(byUser[activeLogin]);
      }
      storage.write(STORAGE_KEYS.learningPath, {
        ...state,
        byUser,
      });
      notifyListeners();
    }
    return byUser;
  }

  return {
    getSourceLanguageId,
    setSourceLanguage,
    getActiveLanguageId,
    getActiveLanguage,
    setActiveLanguage,
    getActiveCodeLanguageId,
    setActiveCodeLanguage,
    isModeThemeEnabled,
    setModeThemeEnabled,
    toggleModeTheme,
    getSupportedCodeLanguages,
    getSupportedLanguages,
    getLearningModes,
    getLanguageMeta,
    getCourse,
    getAllCourses,
    getLanguageProgress,
    getAllLessonsFlat,
    getLessonStatuses,
    getVisibleLevels,
    getNextLesson,
    getLessonById,
    getSummary,
    canPlayToday,
    recordLessonCompletion,
    getModeTrackProgress,
    getModeCourse,
    canPlayModeToday,
    getModeLessonStatuses,
    getModeVisibleLevels,
    getModeNextLesson,
    getModeLessonById,
    getModeSummary,
    recordModeLessonCompletion,
    getLives,
    loseLife,
    getLessonAccess,
    getMorsePrefs,
    setMorsePrefs,
    getMigrationNotice,
    dismissMigrationNotice,
    resetAll,
    setUser,
    getUserLogin: () => activeLogin,
    getAllUsersState: () => ({ ...byUser }),
    mergeRemoteLearningPath,
    subscribe(listener) {
      if (typeof listener === 'function') {
        listeners.add(listener);
      }
      return () => listeners.delete(listener);
    },
  };
}
