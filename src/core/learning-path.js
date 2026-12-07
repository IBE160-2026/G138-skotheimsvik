/**
 * Language Learning Path (Duolingo-inspired long-term curriculum).
 *
 * Supports:
 * - Selecting BOTH "Language I Speak" (`sourceLang`) and "Language I Want to Learn" (`targetLang`)
 *   across 12 languages (`en`, `no`, `fr`, `es`, `de`, `it`, `pt`, `sv`, `da`, `nl`, `pl`, `ar`).
 * - Prompts, hints, word banks, and explanations adapt dynamically to the learner's chosen `sourceLang`.
 * - 20 progressive levels per target language.
 * - Future locked levels are hidden until the user beats the current level (no spoilers).
 * - 1 new level per day per target language (completed levels can be replayed for practice anytime;
 *   Admin Mode unlocks all levels and bypasses the daily cap).
 * - Infinite time per lesson and 5 hearts (`MAX_LESSON_HEARTS = 5`).
 */

import { STORAGE_KEYS } from './storage.js';
import {
  CURRICULUM_LEVELS,
  LANGUAGE_BY_ID,
  SUPPORTED_LANGUAGES,
  UI_PROMPTS_BY_LANG,
} from './learning-path-data.js';
import { WORLD_HISTORY_LEVELS, buildWorldHistoryLesson } from './lp-history-data.js';
import { CHESS_TACTICS_LEVELS, buildChessTacticsLesson } from './lp-chess-data.js';
import {
  CODE_CURRICULUM_TOPICS,
  CODE_LANGUAGE_BY_ID,
  SUPPORTED_CODE_LANGUAGES,
  VSCODE_STARTER_TASKS,
  buildCodeLogicLesson,
} from './lp-code-data.js';

export const MAX_LESSON_HEARTS = 5;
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
      `Choose the language you speak and the language you want to learn. ${CURRICULUM_LEVELS.length} progressive levels, unlimited time, stress-free coaching — unlock Level 2 by beating Level 1.`,
    icon: '🌍',
    available: true,
    totalLevels: CURRICULUM_LEVELS.length,
  },
  {
    id: 'world-history',
    name: 'Eras of World History',
    tagline:
      'Journey from the dawn of Earth & early humans to the modern digital era. Includes animated visuals, educational videos, Timeline Sort & Roleplay mini-games, and quizzes.',
    icon: '🏛️',
    available: true,
    totalLevels: WORLD_HISTORY_LEVELS.length,
  },
  {
    id: 'chess-tactics',
    name: 'Chess & Tactical Patterns',
    tagline:
      'Master forks, pins, skewers, mates, and endgames on an interactive board — then play yourself vs. Coach Bot with live explanations whenever you make a mistake.',
    icon: '♞',
    available: true,
    totalLevels: CHESS_TACTICS_LEVELS.length,
  },
  {
    id: 'code-logic',
    name: 'Code & Logic Foundations',
    tagline:
      'Choose Python, JavaScript, HTML & CSS, C#, Java, or C++. Start from the absolute beginning, then unlock VS Code setup tips and hands-on Starter Tasks.',
    icon: '💻',
    available: true,
    totalLevels: CODE_CURRICULUM_TOPICS.length,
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

  const allTargetPhrases = [];
  const allSourcePhrases = [];
  const allTargetWords = [];
  const allSourceWords = [];

  for (const lvl of CURRICULUM_LEVELS) {
    for (const c of lvl.concepts) {
      const tText = c[safeTarget] ?? c.en;
      const sText = c[safeSource] ?? c.en;
      allTargetPhrases.push(tText);
      allSourcePhrases.push(sText);
      for (const w of tokenizeSentence(tText)) {
        if (w.length > 2 && !allTargetWords.includes(w)) allTargetWords.push(w);
      }
      for (const w of tokenizeSentence(sText)) {
        if (w.length > 2 && !allSourceWords.includes(w)) allSourceWords.push(w);
      }
    }
  }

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
        tagline: `${CURRICULUM_LEVELS.length} progressive levels in ${lang.nativeName} — unlimited time, Coaching Mode.`,
        totalLevels: CURRICULUM_LEVELS.length,
      },
    ]),
  ),
);

function normalizeLessonId(lessonId) {
  if (!lessonId) return 'level-1';
  const str = String(lessonId);
  if (CURRICULUM_LEVELS.some((l) => l.id === str)) return str;
  const legacyMatch = str.match(/u(\d+)-l(\d+)$/);
  if (legacyMatch) {
    const u = Number(legacyMatch[1]);
    const l = Number(legacyMatch[2]);
    const mapped = Math.min(CURRICULUM_LEVELS.length, (u - 1) * 3 + l);
    return `level-${mapped}`;
  }
  return str;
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
    sourceLanguage: 'en',
    activeLanguage: 'no',
    activeCodeLanguage: 'python',
    modeThemes: {
      'language-learning': true,
      'world-history': true,
      'chess-tactics': true,
      'code-logic': true,
    },
    languages,
    historyTrack: defaultLanguageState(),
    chessTrack: defaultLanguageState(),
    codeTracks,
  };
}

/**
 * Creates the persistent Learning Path store.
 * Accepts either `createLearningPathStore(storage)` or `createLearningPathStore({ storage })`.
 */
export function createLearningPathStore(storageOrOpts) {
  const storage = storageOrOpts?.read ? storageOrOpts : storageOrOpts?.storage;
  const loaded = storage.read(STORAGE_KEYS.learningPath, defaultRootState());

  const initialLanguages = {};
  for (const lang of SUPPORTED_LANGUAGES) {
    const rawLangState = loaded?.languages?.[lang.id] ?? {};
    const normalizedCompleted = {};
    for (const [k, v] of Object.entries(rawLangState.completedLessons ?? {})) {
      normalizedCompleted[normalizeLessonId(k)] = v;
    }
    initialLanguages[lang.id] = {
      ...defaultLanguageState(),
      ...rawLangState,
      completedLessons: normalizedCompleted,
    };
  }

  const initialCodeTracks = {};
  for (const codeLang of SUPPORTED_CODE_LANGUAGES) {
    const rawCodeState = loaded?.codeTracks?.[codeLang.id] ?? {};
    const normalizedCompleted = {};
    for (const [k, v] of Object.entries(rawCodeState.completedLessons ?? {})) {
      normalizedCompleted[normalizeLessonId(k)] = v;
    }
    initialCodeTracks[codeLang.id] = {
      ...defaultLanguageState(),
      ...rawCodeState,
      completedLessons: normalizedCompleted,
    };
  }

  const rawHistory = loaded?.historyTrack ?? {};
  const initialHistoryTrack = {
    ...defaultLanguageState(),
    ...rawHistory,
    completedLessons: { ...(rawHistory.completedLessons ?? {}) },
  };

  const rawChess = loaded?.chessTrack ?? {};
  const initialChessTrack = {
    ...defaultLanguageState(),
    ...rawChess,
    completedLessons: { ...(rawChess.completedLessons ?? {}) },
  };

  let initialActive = LANGUAGE_BY_ID[loaded?.activeLanguage] ? loaded.activeLanguage : 'no';
  let initialSource = LANGUAGE_BY_ID[loaded?.sourceLanguage] ? loaded.sourceLanguage : 'en';
  if (initialSource === initialActive) {
    initialSource = initialActive === 'en' ? 'no' : 'en';
  }
  const initialActiveCode = CODE_LANGUAGE_BY_ID[loaded?.activeCodeLanguage]
    ? loaded.activeCodeLanguage
    : 'python';

  const defaultThemes = {
    'language-learning': true,
    'world-history': true,
    'chess-tactics': true,
    'code-logic': true,
  };
  const initialModeThemes = {
    ...defaultThemes,
    ...(loaded?.modeThemes && typeof loaded.modeThemes === 'object' ? loaded.modeThemes : {}),
  };

  const state = {
    sourceLanguage: initialSource,
    activeLanguage: initialActive,
    activeCodeLanguage: initialActiveCode,
    modeThemes: initialModeThemes,
    languages: initialLanguages,
    historyTrack: initialHistoryTrack,
    chessTrack: initialChessTrack,
    codeTracks: initialCodeTracks,
  };

  function save() {
    storage.write(STORAGE_KEYS.learningPath, state);
  }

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
    const lessons = CURRICULUM_LEVELS.map((lvl) =>
      buildLessonForPair(lvl, sourceMeta.id, targetMeta.id),
    );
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
      totalLevels: CURRICULUM_LEVELS.length,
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
   * Checks whether the player can play a given lesson today:
   * - Admin Mode always allows playing any lesson.
   * - Already completed lessons can always be replayed for practice!
   * - A brand-new unlocked level can be played once per day per target language.
   */
  function canPlayToday(langId = state.activeLanguage, todayIso, adminUnlocked = false, lessonId = null) {
    if (adminUnlocked) return true;
    const prog = getLanguageProgress(langId);
    if (lessonId) {
      const normId = normalizeLessonId(lessonId);
      if (prog.completedLessons?.[normId]) return true;
    }
    return prog.lastCompletedDate !== todayIso;
  }

  function getLessonStatuses(langId = state.activeLanguage, adminUnlocked = false) {
    const prog = getLanguageProgress(langId);
    const map = {};
    let foundCurrent = false;

    for (const lvl of CURRICULUM_LEVELS) {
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
   * (When Admin Mode is ON, all 20 levels are accessible.)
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
    const totalLessons = CURRICULUM_LEVELS.length;
    const canPlay = todayIso ? canPlayToday(langId, todayIso, false) : true;
    return {
      completedCount,
      totalLessons,
      xp: prog.xp || 0,
      crowns: prog.crowns || 0,
      streak: prog.streak || 0,
      canPlayToday: canPlay,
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

    if (prog.lastCompletedDate !== todayIso) {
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
      lesson.levelNumber < CURRICULUM_LEVELS.length ? lesson.levelNumber + 1 : null;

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
   * Resolves the progress state bucket and lesson list for any of the 4 Learning Path modes:
   * - `language-learning` (keyed by target `langId` + `sourceLang`)
   * - `world-history`
   * - `chess-tactics`
   * - `code-logic` (keyed by `codeLangId`)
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
    if (modeId === 'code-logic') {
      const safeCode = CODE_LANGUAGE_BY_ID[trackId] ? trackId : state.activeCodeLanguage;
      if (!state.codeTracks[safeCode]) state.codeTracks[safeCode] = defaultLanguageState();
      return state.codeTracks[safeCode];
    }
    return getLanguageProgress(trackId || state.activeLanguage);
  }

  function getModeCourse(modeId, trackId = null) {
    if (modeId === 'world-history') {
      const lessons = WORLD_HISTORY_LEVELS.map((lvl) => buildWorldHistoryLesson(lvl));
      return {
        id: 'world-history',
        modeId: 'world-history',
        name: 'Eras of World History',
        shortName: 'World History',
        nativeName: '4.5B BCE → Present',
        flag: '🏛️',
        badgeCode: 'HIST',
        tagline:
          'From the Dawn of Earth to the 21st century — with roleplay decisions, animated visuals, video explainers, Timeline Sort mini-games, and quizzes.',
        lessons,
        totalLevels: lessons.length,
      };
    }
    if (modeId === 'chess-tactics') {
      const lessons = CHESS_TACTICS_LEVELS.map((lvl) => buildChessTacticsLesson(lvl));
      return {
        id: 'chess-tactics',
        modeId: 'chess-tactics',
        name: 'Chess & Tactical Patterns',
        shortName: 'Chess Tactics',
        nativeName: 'Interactive Board & Coach Bot',
        flag: '♟️',
        badgeCode: 'CHESS',
        tagline:
          'Learn forks, pins, skewers, sacrifices, and endgames — then play yourself vs. Coach Bot with instant feedback on why a move is a mistake and what is better.',
        lessons,
        totalLevels: lessons.length,
      };
    }
    if (modeId === 'code-logic') {
      const safeCode = CODE_LANGUAGE_BY_ID[trackId] ? trackId : state.activeCodeLanguage;
      const codeMeta = CODE_LANGUAGE_BY_ID[safeCode];
      const lessons = CODE_CURRICULUM_TOPICS.map((topic) =>
        buildCodeLogicLesson(topic, safeCode),
      );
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
        starterTasks: VSCODE_STARTER_TASKS[safeCode] ?? [],
        lessons,
        totalLevels: lessons.length,
      };
    }
    return getCourse(trackId || state.activeLanguage, state.sourceLanguage);
  }

  function canPlayModeToday(modeId, trackId = null, todayIso = null, adminUnlocked = false, lessonId = null) {
    if (adminUnlocked || !todayIso) return true;
    const prog = getModeTrackProgress(modeId, trackId);
    if (lessonId) {
      const normId = normalizeLessonId(lessonId);
      if (prog.completedLessons?.[normId]) return true;
    }
    return prog.lastCompletedDate !== todayIso;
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
    const canPlay = todayIso ? canPlayModeToday(modeId, trackId, todayIso, false) : true;
    return {
      completedCount,
      totalLessons,
      xp: prog.xp || 0,
      crowns: prog.crowns || 0,
      streak: prog.streak || 0,
      canPlayToday: canPlay,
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

    if (prog.lastCompletedDate !== todayIso) {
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

  function resetAll() {
    const fresh = defaultRootState();
    state.sourceLanguage = fresh.sourceLanguage;
    state.activeLanguage = fresh.activeLanguage;
    state.activeCodeLanguage = fresh.activeCodeLanguage;
    state.modeThemes = fresh.modeThemes;
    state.languages = fresh.languages;
    state.historyTrack = fresh.historyTrack;
    state.chessTrack = fresh.chessTrack;
    state.codeTracks = fresh.codeTracks;
    save();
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
    resetAll,
  };
}
