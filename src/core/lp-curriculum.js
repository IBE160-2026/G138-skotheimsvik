/**
 * Learning Path curriculum composer.
 *
 * Every course now starts "from age 0": a short Foundations block (teach-first, zero assumed knowledge)
 * followed by the legacy level banks re-sequenced into learning order with exact duplicates removed.
 * Composed lists are renumbered `level-1 … level-N`, so progress ids, unlock rules and the UI keep
 * working off `levelNumber` while `sourceLevel` remembers where a level came from in the legacy bank.
 *
 * Pure data + builders: no DOM, no storage, and no imports from `learning-path.js` (the store imports us).
 */

import { LANGUAGE_BY_ID, UI_PROMPTS_BY_LANG, CURRICULUM_LEVELS } from './learning-path-data.js';
import { WORLD_HISTORY_LEVELS, buildWorldHistoryLesson } from './lp-history-data.js';
import { CHESS_TACTICS_LEVELS, buildChessTacticsLesson } from './lp-chess-data.js';
import { CODE_CURRICULUM_TOPICS, CODE_LANGUAGE_BY_ID, buildCodeLogicLesson } from './lp-code-data.js';
import { LANGUAGE_FOUNDATIONS } from './lp-language-foundations.js';
import { CODE_FOUNDATIONS, CODE_LEVEL_ORDER } from './lp-code-foundations.js';
import { CHESS_FOUNDATIONS, CHESS_LEVEL_ORDER } from './lp-chess-foundations.js';
import { HISTORY_FOUNDATIONS, HISTORY_LEVEL_ORDER } from './lp-history-foundations.js';

/** Bump when level ids/meaning change so stored progress is migrated instead of mis-mapped. */
export const CURRICULUM_VERSION = 2;

export const TEACH_STEP_TITLE = 'Learn it first';

const PLACEHOLDER_RE = /\{(lang|file|runCmd|ext)\}/g;

/** Replaces `{lang}`, `{file}`, `{runCmd}` and `{ext}` anywhere inside strings of a value. */
export function fillPlaceholders(value, vars = {}) {
  if (typeof value === 'string') {
    return value.replace(PLACEHOLDER_RE, (match, key) => vars[key] ?? match);
  }
  if (Array.isArray(value)) return value.map((item) => fillPlaceholders(item, vars));
  if (value && typeof value === 'object') {
    const out = {};
    for (const [key, item] of Object.entries(value)) out[key] = fillPlaceholders(item, vars);
    return out;
  }
  return value;
}

function codeFor(code, langId) {
  if (code === undefined || code === null) return undefined;
  if (typeof code === 'string') return code;
  return code[langId] ?? code.python ?? Object.values(code)[0];
}

function extensionOf(fileName = '') {
  const dot = String(fileName).lastIndexOf('.');
  return dot >= 0 ? String(fileName).slice(dot) : '';
}

function composeLevels(foundations, order, bank) {
  const byNumber = new Map(bank.map((level) => [level.levelNumber, level]));
  const sequence = Array.isArray(order) && order.length > 0 ? order : bank.map((level) => level.levelNumber);
  const entries = [];
  for (const spec of foundations) entries.push({ ...spec, kind: 'foundation', sourceLevel: null });
  for (const number of sequence) {
    const def = byNumber.get(number);
    if (def) entries.push({ ...def, kind: 'standard', sourceLevel: def.levelNumber });
  }
  return entries.map((entry, index) =>
    Object.freeze({ ...entry, levelNumber: index + 1, id: `level-${index + 1}` }),
  );
}

function withPairTopics(entries) {
  const standard = entries.filter((entry) => entry.kind === 'standard');
  return entries.map((entry) => {
    if (entry.kind !== 'standard') return entry;
    const index = standard.indexOf(entry);
    return Object.freeze({ ...entry, pairTopic: standard[index - 1] ?? standard[index + 1] ?? entry });
  });
}

export const LANGUAGE_COURSE_LEVELS = Object.freeze(
  composeLevels(LANGUAGE_FOUNDATIONS, null, CURRICULUM_LEVELS),
);
export const CODE_COURSE_LEVELS = Object.freeze(
  withPairTopics(composeLevels(CODE_FOUNDATIONS, CODE_LEVEL_ORDER, CODE_CURRICULUM_TOPICS)),
);
export const CHESS_COURSE_LEVELS = Object.freeze(
  composeLevels(CHESS_FOUNDATIONS, CHESS_LEVEL_ORDER, CHESS_TACTICS_LEVELS),
);
export const HISTORY_COURSE_LEVELS = Object.freeze(
  composeLevels(HISTORY_FOUNDATIONS, HISTORY_LEVEL_ORDER, WORLD_HISTORY_LEVELS),
);

const COURSE_LEVELS_BY_MODE = Object.freeze({
  'language-learning': LANGUAGE_COURSE_LEVELS,
  'code-logic': CODE_COURSE_LEVELS,
  'chess-tactics': CHESS_COURSE_LEVELS,
  'world-history': HISTORY_COURSE_LEVELS,
});

export function getCourseLevels(modeId) {
  return COURSE_LEVELS_BY_MODE[modeId] ?? [];
}

/**
 * Maps a legacy level number to its position in the composed course.
 * Dropped levels fall back to the closest earlier kept level so unlock gates never move backwards.
 */
export function courseLevelForLegacy(modeId, legacyNumber) {
  const levels = getCourseLevels(modeId);
  const exact = levels.find((level) => level.sourceLevel === legacyNumber);
  if (exact) return exact.levelNumber;
  let best = null;
  for (const level of levels) {
    if (level.sourceLevel !== null && level.sourceLevel < legacyNumber) {
      if (!best || level.sourceLevel > best.sourceLevel) best = level;
    }
  }
  return best ? best.levelNumber : 1;
}

export function buildTeachStep(cards, title = TEACH_STEP_TITLE) {
  return { type: 'teach', title, cards };
}

function resolveTeachCards(cards, langId, vars) {
  return (cards ?? []).map((card) => {
    const resolved = { ...card };
    if (card.code !== undefined) resolved.code = codeFor(card.code, langId);
    return fillPlaceholders(resolved, vars);
  });
}

/**
 * Generic foundation lesson (Code / Chess / History):
 * teach cards → the spec's own quiz → vocabulary match.
 */
export function buildFoundationLesson(entry, { modeId, unitPrefix, langId = null, vars = {}, extra = {} }) {
  const number = entry.levelNumber;
  const vocabulary = fillPlaceholders(entry.vocabulary ?? [], vars);
  const quiz = (entry.quiz ?? []).map((item) =>
    fillPlaceholders(typeof item === 'function' ? item(langId, vars) : item, vars),
  );
  const exercises = [
    buildTeachStep(resolveTeachCards(entry.teach, langId, vars)),
    ...quiz,
    {
      type: 'match-pairs',
      prompt: entry.matchPrompt ?? `Match each new term from "${entry.title}" with its meaning`,
      pairs: vocabulary.map((item) => ({ left: item.target, right: item.translation })),
      explanation: fillPlaceholders(entry.title, vars),
    },
  ];
  return {
    id: entry.id,
    modeId,
    levelNumber: number,
    unitId: `${unitPrefix}-${Math.ceil(number / 5)}`,
    unitNumber: Math.ceil(number / 5),
    title: `Level ${number} · ${fillPlaceholders(entry.title, vars)}`,
    shortTitle: fillPlaceholders(entry.title, vars),
    targetTitle: fillPlaceholders(entry.targetTitle ?? 'Foundations', vars),
    subtitle: fillPlaceholders(entry.subtitle ?? '', vars),
    xpReward: entry.xpReward ?? 20,
    tip: fillPlaceholders(entry.tip ?? '', vars),
    vocabulary,
    isFoundation: true,
    sourceLevel: null,
    exercises,
    ...extra,
  };
}

/* ------------------------------------------------------------------ */
/* Teach-card derivation for existing (legacy) levels                  */
/* ------------------------------------------------------------------ */

export function deriveLanguageTeachStep(lesson, targetLangId) {
  const phrases = (lesson.vocabulary ?? []).map((item) => ({
    target: item.target,
    translation: item.translation,
    lang: targetLangId,
  }));
  return buildTeachStep([
    {
      icon: '🗣️',
      title: lesson.shortTitle,
      body: 'Read each phrase, listen to it, and say it out loud. Then you will practise them.',
      phrases,
    },
  ]);
}

function deriveCodeTeachStep(entry, langData, langMeta) {
  return buildTeachStep([
    { icon: '📖', title: entry.title, body: entry.concept, code: langData.cmd },
    { icon: '💡', title: `How ${langMeta.name} does it`, body: langData.tip },
  ]);
}

function deriveChessTeachStep(entry) {
  return buildTeachStep([
    {
      icon: '♟️',
      title: entry.motif,
      body: entry.conceptSummary,
      terms: (entry.vocabulary ?? []).map((item) => ({ term: item.target, meaning: item.translation })),
    },
    { icon: '💡', title: 'Coach tip', body: entry.tip },
  ]);
}

function deriveHistoryTeachStep(entry) {
  return buildTeachStep([
    { icon: '🏛️', title: entry.title, body: entry.story, note: entry.eraSpan },
    {
      icon: '📚',
      title: 'Key words',
      body: 'These are the ideas and objects you will meet in this level.',
      terms: (entry.vocabulary ?? []).map((item) => ({ term: item.target, meaning: item.translation })),
    },
    { icon: '💡', title: 'Remember', body: entry.tip },
  ]);
}

/* ------------------------------------------------------------------ */
/* Course lesson builders                                              */
/* ------------------------------------------------------------------ */

export function buildCodeCourseLesson(entry, codeLangId = 'python') {
  const safeLang = CODE_LANGUAGE_BY_ID[codeLangId] ? codeLangId : 'python';
  const meta = CODE_LANGUAGE_BY_ID[safeLang];
  if (entry.kind === 'foundation') {
    return buildFoundationLesson(entry, {
      modeId: 'code-logic',
      unitPrefix: 'code-unit',
      langId: safeLang,
      vars: { lang: meta.name, file: meta.fileExt, runCmd: meta.runCmd, ext: extensionOf(meta.fileExt) },
      extra: {
        codeLangId: safeLang,
        targetTitle: `${meta.name} · Foundations`,
        vscodeUnlocked: entry.levelNumber >= 5,
      },
    });
  }
  const lesson = buildCodeLogicLesson(entry, safeLang);
  const langData = entry.byLang[safeLang] ?? entry.byLang.python;
  return {
    ...lesson,
    sourceLevel: entry.sourceLevel,
    exercises: [deriveCodeTeachStep(entry, langData, meta), ...lesson.exercises],
  };
}

export function buildChessCourseLesson(entry) {
  if (entry.kind === 'foundation') {
    return buildFoundationLesson(entry, {
      modeId: 'chess-tactics',
      unitPrefix: 'tactics',
      extra: {
        motif: entry.motif ?? entry.title,
        targetTitle: entry.motif ?? 'Foundations',
        conceptSummary: entry.teach?.[0]?.body ?? '',
      },
    });
  }
  const lesson = buildChessTacticsLesson(entry);
  return {
    ...lesson,
    sourceLevel: entry.sourceLevel,
    exercises: [deriveChessTeachStep(entry), ...lesson.exercises],
  };
}

export function buildHistoryCourseLesson(entry) {
  if (entry.kind === 'foundation') {
    return buildFoundationLesson(entry, {
      modeId: 'world-history',
      unitPrefix: 'era',
      extra: {
        eraSpan: entry.eraSpan ?? 'Foundations',
        targetTitle: entry.eraSpan ?? 'Foundations',
        visualType: entry.visualType ?? 'cave-fire',
        story: entry.teach?.[0]?.body ?? '',
      },
    });
  }
  const lesson = buildWorldHistoryLesson(entry);
  return {
    ...lesson,
    sourceLevel: entry.sourceLevel,
    exercises: [deriveHistoryTeachStep(entry), ...lesson.exercises],
  };
}

/* ------------------------------------------------------------------ */
/* Language foundations (single words in 12 languages)                  */
/* ------------------------------------------------------------------ */

function rotate(list, shift) {
  if (list.length <= 1) return list;
  const s = ((shift % list.length) + list.length) % list.length;
  return [...list.slice(s), ...list.slice(0, s)];
}

export function buildLanguageFoundationLesson(entry, sourceLang = 'en', targetLang = 'no') {
  const safeSource = LANGUAGE_BY_ID[sourceLang] ? sourceLang : 'en';
  const safeTarget = LANGUAGE_BY_ID[targetLang] ? targetLang : safeSource === 'no' ? 'en' : 'no';
  const sourceMeta = LANGUAGE_BY_ID[safeSource];
  const targetMeta = LANGUAGE_BY_ID[safeTarget];
  const ui = UI_PROMPTS_BY_LANG[safeSource] ?? UI_PROMPTS_BY_LANG.en;
  const number = entry.levelNumber;

  const words = (entry.concepts ?? []).map((concept) => ({
    icon: concept.icon ?? '',
    target: concept[safeTarget] ?? concept.en,
    source: concept[safeSource] ?? concept.en,
  }));
  const withIcon = (word, text) => (word.icon ? `${word.icon} ${text}` : text);
  const pick = (index) => words[index % words.length];

  const choiceToTarget = (index) => {
    const word = pick(index);
    const wrong = rotate(
      words.filter((w) => w !== word).map((w) => w.target),
      index,
    ).slice(0, 3);
    return {
      type: 'multiple-choice',
      prompt: ui.chooseTranslation(targetMeta.nativeName),
      sourcePhrase: withIcon(word, word.source),
      options: rotate([word.target, ...wrong], index + number),
      answer: word.target,
      speak: { text: word.target, lang: safeTarget },
      explanation: ui.explanationPrefix(word.target, word.source),
    };
  };

  const choiceToSource = (index) => {
    const word = pick(index);
    const wrong = rotate(
      words.filter((w) => w !== word).map((w) => w.source),
      index + 1,
    ).slice(0, 3);
    return {
      type: 'multiple-choice',
      prompt: ui.chooseMeaning(sourceMeta.nativeName),
      sourcePhrase: withIcon(word, word.target),
      options: rotate([word.source, ...wrong], index + number + 1),
      answer: word.source,
      speak: { text: word.target, lang: safeTarget },
      explanation: ui.explanationPrefix(word.target, word.source),
    };
  };

  const localizedTitle = entry.titles?.[safeSource] ?? entry.titles?.en ?? `Level ${number}`;
  const targetTitle = entry.titles?.[safeTarget] ?? entry.titles?.en ?? localizedTitle;
  const vocabulary = words.map((word) => ({ target: word.target, translation: word.source }));

  return {
    id: entry.id,
    modeId: 'language-learning',
    levelNumber: number,
    unitId: `unit-${Math.ceil(number / 5)}`,
    unitNumber: Math.ceil(number / 5),
    title: `${ui.levelLabel(number)} · ${localizedTitle}`,
    shortTitle: localizedTitle,
    targetTitle,
    subtitle: words
      .slice(0, 2)
      .map((word) => word.target)
      .join(' · '),
    xpReward: entry.xpReward ?? 20,
    tip: `${words[0].source} → ${words[0].target}`,
    vocabulary,
    isFoundation: true,
    sourceLevel: null,
    exercises: [
      buildTeachStep([
        {
          icon: words[0].icon || '🗣️',
          title: localizedTitle,
          body: 'Read each word, listen to it, and say it out loud. Then you will practise them.',
          phrases: words.map((word) => ({
            target: word.target,
            translation: word.source,
            icon: word.icon,
            lang: safeTarget,
          })),
        },
      ]),
      choiceToTarget(0),
      choiceToSource(1),
      choiceToTarget(2),
      choiceToSource(3),
      {
        type: 'match-pairs',
        prompt: ui.matchPairs(targetMeta.nativeName, sourceMeta.nativeName),
        pairs: words.map((word) => ({ left: word.target, right: word.source })),
        explanation: `${ui.levelLabel(number)} — ${localizedTitle}`,
      },
    ],
  };
}
