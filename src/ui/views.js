/**
 * Screen builders.
 *
 * Every function here returns DOM and takes callbacks; none of them touch the
 * engine or storage directly, which keeps the routing in app.js the only place
 * that knows how the pieces fit together.
 *
 * Covers FR-1 to FR-8, FR-39, FR-51 to FR-57, FR-77 to FR-91.
 */

import { el, render, stat, formatDate, formatDuration } from './dom.js';
import { lineChart, chartLegend } from './chart.js';
import { variantLabel, variantsFor, describeRound, VARIANT_AXIS_LABEL } from '../core/variants.js';
import { analyseWeakAreas, aggregateTopics } from '../core/weak-areas.js';
import { buildSpeakButton, buildTeachBody, canSpeak, stopSpeaking } from './lp-teach.js';
import {
  buildGlyphs,
  buildMorseSettings,
  buildOptionContent,
  buildReferenceChart,
  buildSignalPanel,
  buildTapBody,
  createMorseSession,
  glyphsToPattern,
  isGlyphText,
  patternAriaLabel,
} from './morse-ui.js';

const ROUND_MODE_LABEL = {
  timed: 'Against the clock',
  lives: 'Until you run out of lives',
  completion: 'Until the board is clear',
};

const END_REASON_LABEL = {
  'time-expired': 'Time ran out',
  'lives-exhausted': 'You ran out of lives',
  'board-complete': 'You cleared the board',
  'prompts-exhausted': 'Daily challenge completed!',
  abandoned: 'You left the round early',
};

const CATEGORY_LOGO_SVG = {
  'word-rush': `<svg viewBox="0 0 36 36" width="28" height="28" fill="none" aria-hidden="true">
    <rect x="2" y="2" width="32" height="32" rx="8" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="2"/>
    <path d="M19.5 7L10 20h7.5l-1 9L26 16h-7.5l1-9z" fill="currentColor"/>
  </svg>`,
  'word-chain': `<svg viewBox="0 0 36 36" width="28" height="28" fill="none" aria-hidden="true">
    <rect x="2" y="2" width="32" height="32" rx="8" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="2"/>
    <path d="M14 22l8-8M12 16l-2 2a4.5 4.5 0 0 0 6.4 6.4l2-2M24 20l2-2a4.5 4.5 0 0 0-6.4-6.4l-2 2" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
  </svg>`,
  'timeline-sort': `<svg viewBox="0 0 36 36" width="28" height="28" fill="none" aria-hidden="true">
    <line x1="5" y1="18" x2="31" y2="18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
    <line x1="11" y1="18" x2="11" y2="12" stroke="currentColor" stroke-width="1.8"/>
    <rect x="6" y="6" width="10" height="6" rx="1.5" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.8"/>
    <line x1="18" y1="18" x2="18" y2="24" stroke="currentColor" stroke-width="1.8"/>
    <rect x="13" y="24" width="10" height="6" rx="1.5" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.8"/>
    <line x1="25" y1="18" x2="25" y2="12" stroke="currentColor" stroke-width="1.8"/>
    <rect x="20" y="6" width="10" height="6" rx="1.5" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.8"/>
  </svg>`,
  'connection-grid': `<svg viewBox="0 0 36 36" width="28" height="28" fill="none" aria-hidden="true">
    <rect x="5" y="5" width="11" height="11" rx="2.5" fill="currentColor" fill-opacity="0.25" stroke="currentColor" stroke-width="2"/>
    <rect x="20" y="5" width="11" height="11" rx="2.5" stroke="currentColor" stroke-width="2"/>
    <rect x="5" y="20" width="11" height="11" rx="2.5" stroke="currentColor" stroke-width="2"/>
    <rect x="20" y="20" width="11" height="11" rx="2.5" fill="currentColor" fill-opacity="0.25" stroke="currentColor" stroke-width="2"/>
    <path d="M16 10.5h4M10.5 16v4M25.5 16v4M16 25.5h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`,
  math: `<svg viewBox="0 0 36 36" width="26" height="26" fill="none" aria-hidden="true">
    <path d="M9 12h18M9 24h18M14 7l-3 22M25 7l-3 22" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
  </svg>`,
  'pattern-memory': `<svg viewBox="0 0 36 36" width="26" height="26" fill="none" aria-hidden="true">
    <rect x="6" y="6" width="10" height="10" rx="2.5" fill="currentColor"/>
    <rect x="20" y="6" width="10" height="10" rx="2.5" stroke="currentColor" stroke-width="2"/>
    <rect x="6" y="20" width="10" height="10" rx="2.5" stroke="currentColor" stroke-width="2"/>
    <rect x="20" y="20" width="10" height="10" rx="2.5" fill="currentColor" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/>
  </svg>`,
  'figure-pairs': `<svg viewBox="0 0 36 36" width="26" height="26" fill="none" aria-hidden="true">
    <rect x="6" y="8" width="14" height="20" rx="3" stroke="currentColor" stroke-width="2"/>
    <rect x="16" y="6" width="14" height="20" rx="3" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="2"/>
    <circle cx="23" cy="16" r="3" fill="currentColor"/>
  </svg>`,
  'flag-guesser': `<svg viewBox="0 0 36 36" width="26" height="26" fill="none" aria-hidden="true">
    <path d="M9 6v24" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M9 8h18l-3 5.5 3 5.5H9" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
  </svg>`,
  'outline-guesser': `<svg viewBox="0 0 36 36" width="26" height="26" fill="none" aria-hidden="true">
    <circle cx="18" cy="18" r="12" stroke="currentColor" stroke-width="2"/>
    <ellipse cx="18" cy="18" rx="5.5" ry="12" stroke="currentColor" stroke-width="1.8"/>
    <path d="M6.5 14.5h23M6.5 21.5h23" stroke="currentColor" stroke-width="1.8"/>
  </svg>`,
  'capital-guesser': `<svg viewBox="0 0 36 36" width="26" height="26" fill="none" aria-hidden="true">
    <path d="M6 28h24M8 28V16h20v12M18 7l12 7H6l12-7Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
    <path d="M13 28v-8M18 28v-8M23 28v-8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
  </svg>`,
  'border-hop': `<svg viewBox="0 0 36 36" width="26" height="26" fill="none" aria-hidden="true">
    <circle cx="9" cy="25" r="3.5" fill="currentColor"/>
    <circle cx="27" cy="11" r="3.5" stroke="currentColor" stroke-width="2"/>
    <path d="M12.5 24c4.5-1 4.5-11 11-12" stroke="currentColor" stroke-width="2" stroke-dasharray="3 3" stroke-linecap="round"/>
  </svg>`,
  people: `<svg viewBox="0 0 36 36" width="26" height="26" fill="none" aria-hidden="true">
    <circle cx="18" cy="13" r="5" stroke="currentColor" stroke-width="2"/>
    <path d="M8.5 29c1.8-4.6 5.1-7 9.5-7s7.7 2.4 9.5 7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
  </svg>`,
  'language-learning': `<svg viewBox="0 0 36 36" width="28" height="28" fill="none" aria-hidden="true">
    <rect x="2" y="2" width="32" height="32" rx="8" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="2"/>
    <path d="M8 11h11v8h-4.5L11 22v-3H8v-8Z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M17 16h11v8h-3v3l-3.5-3H17v-8Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
  </svg>`,
  'world-history': `<svg viewBox="0 0 36 36" width="28" height="28" fill="none" aria-hidden="true">
    <rect x="2" y="2" width="32" height="32" rx="8" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="2"/>
    <path d="M7 27h22M9 27V16h18v11M18 8l11 6H7l11-6Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>
    <path d="M13 27v-8M18 27v-8M23 27v-8" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
  </svg>`,
  'chess-tactics': `<svg viewBox="0 0 36 36" width="28" height="28" fill="none" aria-hidden="true">
    <rect x="2" y="2" width="32" height="32" rx="8" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="2"/>
    <path d="M10.5 27.5h15M12 24.5h12l-1-3.5c-.4-2.1.4-4.1 2-5.6.9-1.4 1.2-3.2.5-5-.6-1.6-2-2.7-3.7-3.1L21 5.5l-2.3 1.8c-1.8.2-3.4 1.1-4.5 2.5L10.5 13l1.3 2.5 3.4-.9c.4.8.1 1.9-.7 2.7-1.4 1.2-2.2 2.5-2.5 3.7l0 3.5Z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="16.2" cy="11.2" r="1" fill="currentColor"/>
  </svg>`,
  'code-logic': `<svg viewBox="0 0 36 36" width="28" height="28" fill="none" aria-hidden="true">
    <rect x="2" y="2" width="32" height="32" rx="8" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="2"/>
    <path d="M13 13l-5 5 5 5M23 13l5 5-5 5M20 11l-4 14" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  'morse-code': `<svg viewBox="0 0 36 36" width="28" height="28" fill="none" aria-hidden="true">
    <rect x="2" y="2" width="32" height="32" rx="8" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="2"/>
    <circle cx="9.5" cy="13" r="2.4" fill="currentColor"/>
    <rect x="15" y="10.6" width="12" height="4.8" rx="2.4" fill="currentColor"/>
    <rect x="9" y="20.6" width="12" height="4.8" rx="2.4" fill="currentColor"/>
    <circle cx="26.5" cy="23" r="2.4" fill="currentColor"/>
  </svg>`,
};

const REACTION_ICON_SVG = {
  like: `<svg viewBox="0 0 20 20" width="15" height="15" fill="none" aria-hidden="true">
    <path d="M10 4L15.5 10.5H12V16H8V10.5H4.5L10 4Z" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/>
  </svg>`,
  dislike: `<svg viewBox="0 0 20 20" width="15" height="15" fill="none" aria-hidden="true">
    <path d="M10 16L4.5 9.5H8V4H12V9.5H15.5L10 16Z" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/>
  </svg>`,
  starFilled: `<svg viewBox="0 0 20 20" width="15" height="15" fill="none" aria-hidden="true">
    <path d="M10 2.5L12.3 7.15L17.45 7.9L13.72 11.53L14.6 16.65L10 14.23L5.4 16.65L6.28 11.53L2.55 7.9L7.7 7.15L10 2.5Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
  </svg>`,
  starOutline: `<svg viewBox="0 0 20 20" width="15" height="15" fill="none" aria-hidden="true">
    <path d="M10 2.5L12.3 7.15L17.45 7.9L13.72 11.53L14.6 16.65L10 14.23L5.4 16.65L6.28 11.53L2.55 7.9L7.7 7.15L10 2.5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
  </svg>`,
};

export function wordRushLogoMark(size = 36) {
  return el('span', {
    class: 'word-rush-logo',
    'aria-hidden': 'true',
    html: `<svg viewBox="0 0 40 40" width="${size}" height="${size}" fill="none">
      <rect x="2" y="2" width="36" height="36" rx="9" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="2.2"/>
      <path d="M22 7L11 21.5h8.2L17.8 33 29 18.5h-8.2L22 7Z" fill="currentColor"/>
    </svg>`,
  });
}

/** A trainer may name its own variants; otherwise fall back to the generic label. */
function labelFor(trainer, key) {
  return trainer.variantLabels?.[key] ?? variantLabel(trainer.variantKind, key);
}

function renderAnswerRevealSection(reveal) {
  if (!reveal) return null;
  const isSolved = Boolean(reveal.solved);

  if (reveal.kind === 'capital') {
    return el(
      'div',
      { class: `answer-reveal-card${isSolved ? ' is-solved' : ' is-missed'}` },
      [
        el('span', {
          class: 'answer-reveal-badge',
          text: isSolved ? 'Correct Answer' : 'The Correct Answer Was',
        }),
        el('div', { class: 'answer-reveal-main' }, [
          el('strong', { class: 'answer-reveal-value', text: reveal.capitalName }),
          el('span', {
            class: 'answer-reveal-sub',
            text: `Capital of ${reveal.countryName}`,
          }),
        ]),
        reveal.hints?.length > 0
          ? el(
              'ul',
              { class: 'answer-reveal-hints' },
              reveal.hints.map((h) =>
                el('li', {
                  text: typeof h === 'string' ? h : `${h?.label ?? 'Hint'}: ${h?.text ?? ''}`,
                }),
              ),
            )
          : null,
      ],
    );
  }

  if (reveal.kind === 'flag' || reveal.kind === 'outline') {
    return el(
      'div',
      { class: `answer-reveal-card${isSolved ? ' is-solved' : ' is-missed'}` },
      [
        el('span', {
          class: 'answer-reveal-badge',
          text: isSolved ? 'Correct Answer' : 'The Correct Answer Was',
        }),
        el('div', { class: 'answer-reveal-main' }, [
          el('strong', { class: 'answer-reveal-value', text: reveal.countryName }),
          reveal.continent
            ? el('span', { class: 'answer-reveal-sub', text: `Continent: ${reveal.continent}` })
            : null,
        ]),
      ],
    );
  }

  if (reveal.kind === 'border-hop') {
    const route =
      reveal.shortestPath?.length > 0
        ? reveal.shortestPath.join(' → ')
        : `${reveal.startCountry} → … → ${reveal.targetCountry}`;
    return el(
      'div',
      { class: `answer-reveal-card${isSolved ? ' is-solved' : ' is-missed'}` },
      [
        el('span', {
          class: 'answer-reveal-badge',
          text: isSolved ? 'Route Completed' : 'Shortest Land Route Answer',
        }),
        el('div', { class: 'answer-reveal-main' }, [
          el('strong', { class: 'answer-reveal-value', text: route }),
          el('span', {
            class: 'answer-reveal-sub',
            text: `From ${reveal.startCountry} to ${reveal.targetCountry}`,
          }),
        ]),
      ],
    );
  }

  if (reveal.kind === 'person') {
    if (isSolved) return null;
    return el('div', { class: 'answer-reveal-card is-missed' }, [
      el('span', { class: 'answer-reveal-badge', text: 'The Person You Missed Was' }),
      el('div', { class: 'answer-reveal-main' }, [
        el('strong', { class: 'answer-reveal-value', text: reveal.personName }),
        reveal.category
          ? el('span', { class: 'answer-reveal-sub', text: reveal.category })
          : null,
        reveal.clue
          ? el('p', { class: 'answer-reveal-clue muted small', text: `“${reveal.clue}”` })
          : null,
      ]),
    ]);
  }

  if (reveal.kind === 'timeline-sort') {
    if (isSolved) return null;
    return el('div', { class: 'answer-reveal-card is-missed' }, [
      el('span', { class: 'answer-reveal-badge', text: 'The Event Year Was' }),
      el('div', { class: 'answer-reveal-main' }, [
        el('strong', {
          class: 'answer-reveal-value',
          text: `${reveal.card?.title ?? 'Event'} — ${reveal.card?.formattedYear ?? ''}`,
        }),
        reveal.expected
          ? el('span', { class: 'answer-reveal-sub', text: reveal.expected })
          : null,
      ]),
    ]);
  }

  if (reveal.kind === 'connection-grid' && reveal.groups?.length > 0) {
    return el(
      'div',
      { class: `answer-reveal-card${isSolved ? ' is-solved' : ' is-missed'}` },
      [
        el('span', {
          class: 'answer-reveal-badge',
          text: isSolved ? 'All 4 Categories Solved' : 'Today’s 4 Categories & Answers',
        }),
        el(
          'div',
          { class: 'connection-solved-list', style: 'margin-top: 0.65rem;' },
          reveal.groups.map((group) =>
            el('div', { class: 'connection-solved-banner' }, [
              el('strong', { class: 'connection-solved-title', text: group.title }),
              el('span', {
                class: 'connection-solved-words',
                text: group.words.join(' · '),
              }),
            ]),
          ),
        ),
      ],
    );
  }

  if (reveal.kind === 'prompt' && !isSolved && reveal.expected) {
    return el('div', { class: 'answer-reveal-card is-missed' }, [
      el('span', { class: 'answer-reveal-badge', text: 'The Answer To The Last Prompt Was' }),
      el('div', { class: 'answer-reveal-main' }, [
        el('strong', { class: 'answer-reveal-value', text: String(reveal.expected) }),
        reveal.question
          ? el('span', { class: 'answer-reveal-sub', text: `Prompt: ${reveal.question}` })
          : null,
      ]),
    ]);
  }

  return null;
}

/** A thin progress rail showing how much of something is done. */
function meter(done, total) {
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);
  return el('div', { class: `meter${percent === 100 ? ' meter-done' : ''}` }, [
    el('span', { class: 'meter-fill', style: `width: ${percent}%;` }),
  ]);
}

/**
 * Top-level mode switcher menu between the two main hubs:
 * 1. Daily Drills (12 daily competitive brain challenges)
 * 2. Learning Path (Long-term progressive gamemodes, starting with Language Learning)
 */
function renderMainModeMenu({
  activeMode = 'daily-drills',
  onDailyDrills,
  onLearningPath,
  locked = false,
}) {
  return el(
    'div',
    {
      class: `mode-hub-menu${locked ? ' is-auth-locked' : ''}`,
      role: 'tablist',
      'aria-label': 'Choose game mode section',
    },
    [
      el(
        'button',
        {
          type: 'button',
          role: 'tab',
          disabled: locked ? true : undefined,
          'aria-disabled': locked ? 'true' : undefined,
          'aria-selected': activeMode === 'daily-drills' ? 'true' : 'false',
          class: `mode-hub-tab${activeMode === 'daily-drills' ? ' is-active' : ''}`,
          onClick: locked
            ? null
            : () => {
                if (activeMode !== 'daily-drills' && onDailyDrills) onDailyDrills();
              },
        },
        [
          el('span', { class: 'mode-hub-tab-title', text: '⚡ Daily Drills' }),
          el('span', {
            class: 'mode-hub-tab-sub muted small',
            text: '12 daily competitive challenges',
          }),
        ],
      ),
      el(
        'button',
        {
          type: 'button',
          role: 'tab',
          disabled: locked ? true : undefined,
          'aria-disabled': locked ? 'true' : undefined,
          'aria-selected': activeMode === 'learning-path' ? 'true' : 'false',
          class: `mode-hub-tab${activeMode === 'learning-path' ? ' is-active' : ''}`,
          title: locked ? 'Sign in with GitHub to unlock Learning Path' : undefined,
          onClick: locked
            ? null
            : () => {
                if (activeMode !== 'learning-path' && onLearningPath) onLearningPath();
              },
        },
        [
          el('span', { class: 'mode-hub-tab-title', text: '🌱 Learning Path' }),
          el('span', {
            class: 'mode-hub-tab-sub muted small',
            text: 'Progressive level-by-level mastery',
          }),
        ],
      ),
    ],
  );
}

/** Home: the categories and what is left in each today, plus the Daily Word Rush Spotlight (FR-1). */
export function categoriesView({
  today,
  categories,
  registry,
  progress,
  learningPath = null,
  user,
  preferences = null,
  onCategory,
  onOpenLearningPath = null,
  onToggleFavorite = null,
  onMoveFavorite = null,
  onVote = null,
}) {
  let allTotal = 0;
  let allSpent = 0;
  const isLocked = !user?.login;

  const orderedCategories =
    !isLocked && preferences ? preferences.sortCategories(categories, user) : categories;
  const favoritesList = !isLocked && preferences ? preferences.getFavorites(user) : [];

  const cards = orderedCategories.map((category) => {
    const isWordRush = category.id === 'word-rush';
    const trainers = registry.trainersIn(category.id);
    const total = trainers.reduce((sum, trainer) => sum + variantsFor(trainer).length, 0);
    const spent = isLocked
      ? 0
      : trainers.reduce(
          (sum, trainer) => sum + progress.spentVariants(trainer.id, today).length,
          0,
        );
    const isCompleted = !isLocked && total > 0 && spent >= total;
    const hasPractice = trainers.some((trainer) => !trainer.noPractice);

    allTotal += total;
    allSpent += spent;

    const favIndex = favoritesList.indexOf(category.id);
    const isFav = favIndex >= 0;
    const reaction = preferences
      ? preferences.getReaction(category.id, user)
      : { likes: 0, dislikes: 0, userVote: null };

    return el(
      'article',
      {
        class: `card category-card${isWordRush ? ' category-card-word-rush' : ''}${isFav ? ' category-card-favorite' : ''}${isLocked ? ' is-auth-locked' : ''}`,
      },
      [
        el('div', { class: 'category-card-top' }, [
          el('div', {
            class: 'category-icon',
            'aria-hidden': 'true',
            html: CATEGORY_LOGO_SVG[category.id] ?? category.icon,
          }),
          el('div', { class: 'category-card-actions' }, [
            isFav && favoritesList.length > 1 && onMoveFavorite
              ? el('div', { class: 'fav-order-controls', role: 'group', 'aria-label': `Reorder ${category.name} favorite position` }, [
                  el('button', {
                    type: 'button',
                    class: 'fav-order-btn',
                    disabled: isLocked || favIndex === 0,
                    title: 'Move earlier in favorites',
                    'aria-label': `Move ${category.name} earlier in favorites`,
                    text: '↑',
                    onClick: isLocked ? null : () => onMoveFavorite(category.id, -1),
                  }),
                  el('span', { class: 'fav-rank-badge', text: `#${favIndex + 1}` }),
                  el('button', {
                    type: 'button',
                    class: 'fav-order-btn',
                    disabled: isLocked || favIndex === favoritesList.length - 1,
                    title: 'Move later in favorites',
                    'aria-label': `Move ${category.name} later in favorites`,
                    text: '↓',
                    onClick: isLocked ? null : () => onMoveFavorite(category.id, 1),
                  }),
                ])
              : isFav
                ? el('span', { class: 'fav-rank-badge', text: '#1' })
                : null,
            onToggleFavorite
              ? el(
                  'button',
                  {
                    type: 'button',
                    disabled: isLocked ? true : undefined,
                    'aria-disabled': isLocked ? 'true' : undefined,
                    class: `fav-toggle-btn${isFav ? ' is-favorited' : ''}`,
                    'aria-pressed': String(isFav),
                    title: isLocked
                      ? 'Sign in with GitHub to favorite gamemodes'
                      : isFav
                        ? 'Remove from favorites'
                        : 'Favorite gamemode (pins to top)',
                    'aria-label': isFav
                      ? `Remove ${category.name} from favorites`
                      : `Favorite ${category.name}`,
                    onClick: isLocked ? null : () => onToggleFavorite(category.id),
                  },
                  [
                    el('span', {
                      class: 'reaction-icon',
                      'aria-hidden': 'true',
                      html: isFav ? REACTION_ICON_SVG.starFilled : REACTION_ICON_SVG.starOutline,
                    }),
                  ],
                )
              : null,
            el('span', {
              class: 'remaining-pill',
              text: isLocked
                ? 'Locked'
                : isCompleted
                  ? 'Completed'
                  : total === 1
                    ? `${spent} / 1 attempt`
                    : `${total - spent} / ${total} open`,
            }),
          ]),
        ]),
        el('h2', { text: category.name }),
        el('p', { class: 'muted', text: category.tagline }),
        el('div', { class: 'card-bottom' }, [
          el('div', { class: 'card-meta-row' }, [
            onVote
              ? el(
                  'div',
                  {
                    class: 'reaction-bar',
                    role: 'group',
                    'aria-label': `Rate ${category.name}`,
                  },
                  [
                    el(
                      'button',
                      {
                        type: 'button',
                        disabled: isLocked ? true : undefined,
                        'aria-disabled': isLocked ? 'true' : undefined,
                        class: `reaction-btn reaction-like${!isLocked && reaction.userVote === 'like' ? ' is-active' : ''}`,
                        'aria-pressed': String(!isLocked && reaction.userVote === 'like'),
                        title: isLocked
                          ? 'Sign in with GitHub to vote'
                          : 'Upvote this gamemode (1 vote per user)',
                        'aria-label': `Like ${category.name} (${reaction.likes})`,
                        onClick: isLocked ? null : () => onVote(category.id, 'like'),
                      },
                      [
                        el('span', {
                          class: 'reaction-icon',
                          'aria-hidden': 'true',
                          html: REACTION_ICON_SVG.like,
                        }),
                        el('span', { class: 'reaction-count', text: String(reaction.likes) }),
                      ],
                    ),
                    el(
                      'button',
                      {
                        type: 'button',
                        disabled: isLocked ? true : undefined,
                        'aria-disabled': isLocked ? 'true' : undefined,
                        class: `reaction-btn reaction-dislike${!isLocked && reaction.userVote === 'dislike' ? ' is-active' : ''}`,
                        'aria-pressed': String(!isLocked && reaction.userVote === 'dislike'),
                        title: isLocked
                          ? 'Sign in with GitHub to vote'
                          : 'Downvote this gamemode (1 vote per user)',
                        'aria-label': `Dislike ${category.name} (${reaction.dislikes})`,
                        onClick: isLocked ? null : () => onVote(category.id, 'dislike'),
                      },
                      [
                        el('span', {
                          class: 'reaction-icon',
                          'aria-hidden': 'true',
                          html: REACTION_ICON_SVG.dislike,
                        }),
                        el('span', { class: 'reaction-count', text: String(reaction.dislikes) }),
                      ],
                    ),
                  ],
                )
              : null,
            hasPractice
              ? el('p', {
                  class: 'muted small practice-status',
                  text: 'Practice mode available',
                })
              : null,
          ]),
          meter(spent, total),
          el('button', {
            type: 'button',
            class: 'primary',
            disabled: isLocked ? true : undefined,
            'aria-disabled': isLocked ? 'true' : undefined,
            title: isLocked ? 'Sign in with GitHub to play' : undefined,
            text: isLocked ? `🔒 Sign in to open ${category.name}` : `Open ${category.name}`,
            onClick: isLocked ? null : () => onCategory(category.id),
          }),
        ]),
      ],
    );
  });

  return el('section', { class: isLocked ? 'home-auth-locked' : undefined }, [
    renderMainModeMenu({
      activeMode: 'daily-drills',
      onDailyDrills: null,
      onLearningPath: onOpenLearningPath,
      locked: isLocked,
    }),

    isLocked
      ? el(
          'div',
          {
            class: 'auth-lock-banner',
            role: 'status',
            'aria-live': 'polite',
          },
          [
            el('span', { class: 'auth-lock-icon', 'aria-hidden': 'true', text: '🔒' }),
            el('div', { class: 'auth-lock-copy' }, [
              el('strong', { text: 'GitHub Sign-In Required' }),
              el('p', {
                class: 'muted small',
                text: 'Sign in with your GitHub account in the top bar to unlock Daily Drills, Learning Path courses, Leaderboards, and cloud-saved progress.',
              }),
            ]),
          ],
        )
      : null,

    el('div', { class: 'hero' }, [
      el('div', { class: 'hero-text' }, [
        el('h1', { text: 'Daily Drills' }),
        el('p', { class: 'muted' }, [
          `${formatDate(today)} — 12 daily brain challenges across geography, history, math, memory & words.`,
        ]),
      ]),
      el('div', { class: 'hero-meter' }, [
        el('p', {
          class: 'hero-count',
          text: `${allSpent} out of ${allTotal} gamemodes played today`,
        }),
        meter(allSpent, allTotal),
      ]),
    ]),

    el('div', { class: 'grid' }, cards),
  ]);
}

/**
 * Learning Path Hub Menu: displays all 5 gamemodes inside Learning Path using the
 * exact same card layout as Daily Drills.
 */
export function learningPathHubView({
  today,
  learningPath,
  user,
  preferences = null,
  onSwitchToDailyDrills,
  onOpenLanguageLearning,
  onOpenMode = null,
  onToggleFavorite = null,
  onMoveFavorite = null,
  onVote = null,
  onToggleModeTheme = null,
  onDismissMigrationNotice = null,
}) {
  const activeLangId = learningPath.getActiveLanguageId();
  const sourceLangId = learningPath.getSourceLanguageId();
  const activeCodeLangId = learningPath.getActiveCodeLanguageId?.() ?? 'python';
  const langCourse = learningPath.getCourse(activeLangId, sourceLangId);
  const rawModes = learningPath.getLearningModes();
  const modes = preferences ? preferences.sortCategories(rawModes, user) : rawModes;
  const favoritesList = preferences ? preferences.getFavorites(user) : [];
  const modeFavIds = favoritesList.filter((id) => rawModes.some((m) => m.id === id));

  let totalLevelsCompletedAcrossModes = 0;
  let totalLevelsAvailableAcrossModes = 0;
  let livesPerDay = 5;

  const cards = modes.map((mode) => {
    const favIndex = modeFavIds.indexOf(mode.id);
    const isFav = favIndex >= 0;
    const isThemeOn = learningPath.isModeThemeEnabled?.(mode.id) ?? true;
    const reaction = preferences
      ? preferences.getReaction(mode.id, user)
      : { likes: 0, dislikes: 0, userVote: null };

    const trackId =
      mode.id === 'language-learning'
        ? activeLangId
        : mode.id === 'code-logic'
          ? activeCodeLangId
          : null;
    const modeSummary = learningPath.getModeSummary
      ? learningPath.getModeSummary(mode.id, trackId, today)
      : learningPath.getSummary(activeLangId, today);

    totalLevelsCompletedAcrossModes += modeSummary.completedCount;
    totalLevelsAvailableAcrossModes += modeSummary.totalLessons;
    livesPerDay = modeSummary.lives?.max ?? livesPerDay;

    let badgePrimary = '';
    let badgeSecondary = `${modeSummary.xp} XP · 🔥 ${modeSummary.streak}d`;
    let themeCaption = '';
    if (mode.id === 'language-learning') {
      badgePrimary = `${langCourse.sourceLanguageFlag} ${langCourse.sourceLanguageName} → ${langCourse.flag} ${langCourse.shortName}`;
      badgeSecondary = `12 Languages · ${badgeSecondary}`;
      themeCaption = '🏳️ Flags Theme';
    } else if (mode.id === 'world-history') {
      const histNext = learningPath.getModeNextLesson?.('world-history', null);
      badgePrimary = `⏳ Current Era: ${histNext?.eraSpan ?? '300,000 BCE'} · ${histNext?.shortTitle ?? 'Dawn of Humanity'}`;
      themeCaption = '🏛️ Live Era Theme';
    } else if (mode.id === 'chess-tactics') {
      badgePrimary = '♞ Interactive Board + Play vs Coach Bot';
      themeCaption = '♟️ Chessboard Theme';
    } else if (mode.id === 'code-logic') {
      const codeCourse = learningPath.getModeCourse?.('code-logic', activeCodeLangId);
      badgePrimary = `${codeCourse?.flag ?? '💻'} ${codeCourse?.shortName ?? 'Python'} · 6 Languages + Command Terminal`;
      themeCaption = '⌨️ Command Window Theme';
    } else if (mode.id === 'morse-code') {
      badgePrimary = '📡 Listen · Tap the key · Decode messages';
      themeCaption = '📡 Signal Lamp Theme';
    }

    return el(
      'article',
      {
        class: `card category-card category-card-word-rush lp-hub-mode-card lp-hub-card-${mode.id}${isThemeOn ? ' has-path-theme' : ''}${isFav ? ' category-card-favorite' : ''}`,
      },
      [
        el('div', { class: 'category-card-top' }, [
          el('div', {
            class: 'category-icon',
            'aria-hidden': 'true',
            html: CATEGORY_LOGO_SVG[mode.id] ?? mode.icon,
          }),
          el('div', { class: 'category-card-actions' }, [
            isFav && modeFavIds.length > 1 && onMoveFavorite
              ? el(
                  'div',
                  {
                    class: 'fav-order-controls',
                    role: 'group',
                    'aria-label': `Reorder ${mode.name} favorite position`,
                  },
                  [
                    el('button', {
                      type: 'button',
                      class: 'fav-order-btn',
                      disabled: favIndex === 0,
                      title: 'Move earlier in favorites',
                      'aria-label': `Move ${mode.name} earlier in favorites`,
                      text: '↑',
                      onClick: () => onMoveFavorite(mode.id, -1),
                    }),
                    el('span', { class: 'fav-rank-badge', text: `#${favIndex + 1}` }),
                    el('button', {
                      type: 'button',
                      class: 'fav-order-btn',
                      disabled: favIndex === modeFavIds.length - 1,
                      title: 'Move later in favorites',
                      'aria-label': `Move ${mode.name} later in favorites`,
                      text: '↓',
                      onClick: () => onMoveFavorite(mode.id, 1),
                    }),
                  ],
                )
              : isFav
                ? el('span', { class: 'fav-rank-badge', text: '#1' })
                : null,
            onToggleFavorite
              ? el(
                  'button',
                  {
                    type: 'button',
                    class: `fav-toggle-btn${isFav ? ' is-favorited' : ''}`,
                    'aria-pressed': String(isFav),
                    title: isFav ? 'Remove from favorites' : 'Favorite gamemode (pins to top)',
                    'aria-label': isFav
                      ? `Remove ${mode.name} from favorites`
                      : `Favorite ${mode.name}`,
                    onClick: () => onToggleFavorite(mode.id),
                  },
                  [
                    el('span', {
                      class: 'reaction-icon',
                      'aria-hidden': 'true',
                      html: isFav ? REACTION_ICON_SVG.starFilled : REACTION_ICON_SVG.starOutline,
                    }),
                  ],
                )
              : null,
            el('span', {
              class: 'remaining-pill',
              text: `${modeSummary.completedCount} / ${modeSummary.totalLessons} levels`,
            }),
          ]),
        ]),
        el('h2', { text: mode.name }),
        el('p', { class: 'muted', text: mode.tagline }),
        el('div', { class: 'lp-mode-card-badges' }, [
          onToggleModeTheme
            ? el(
                'button',
                {
                  type: 'button',
                  class: `lp-card-theme-chip${isThemeOn ? ' is-on' : ''}`,
                  'aria-pressed': String(isThemeOn),
                  title: `Toggle ${themeCaption} for ${mode.name}`,
                  onClick: () => onToggleModeTheme(mode.id),
                },
                [el('span', { text: `${themeCaption}: ${isThemeOn ? 'ON' : 'OFF'}` })],
              )
            : null,
          el('span', {
            class: 'badge badge-accent',
            text: badgePrimary,
          }),
          el('span', {
            class: 'badge',
            text: badgeSecondary,
          }),
        ]),
        el('div', { class: 'card-bottom' }, [
          el('div', { class: 'card-meta-row' }, [
            onVote
              ? el(
                  'div',
                  {
                    class: 'reaction-bar',
                    role: 'group',
                    'aria-label': `Rate ${mode.name}`,
                  },
                  [
                    el(
                      'button',
                      {
                        type: 'button',
                        class: `reaction-btn reaction-like${reaction.userVote === 'like' ? ' is-active' : ''}`,
                        'aria-pressed': String(reaction.userVote === 'like'),
                        title: 'Upvote this gamemode (1 vote per user)',
                        'aria-label': `Like ${mode.name} (${reaction.likes})`,
                        onClick: () => onVote(mode.id, 'like'),
                      },
                      [
                        el('span', {
                          class: 'reaction-icon',
                          'aria-hidden': 'true',
                          html: REACTION_ICON_SVG.like,
                        }),
                        el('span', { class: 'reaction-count', text: String(reaction.likes) }),
                      ],
                    ),
                    el(
                      'button',
                      {
                        type: 'button',
                        class: `reaction-btn reaction-dislike${reaction.userVote === 'dislike' ? ' is-active' : ''}`,
                        'aria-pressed': String(reaction.userVote === 'dislike'),
                        title: 'Downvote this gamemode (1 vote per user)',
                        'aria-label': `Dislike ${mode.name} (${reaction.dislikes})`,
                        onClick: () => onVote(mode.id, 'dislike'),
                      },
                      [
                        el('span', {
                          class: 'reaction-icon',
                          'aria-hidden': 'true',
                          html: REACTION_ICON_SVG.dislike,
                        }),
                        el('span', { class: 'reaction-count', text: String(reaction.dislikes) }),
                      ],
                    ),
                  ],
                )
              : null,
            el('p', {
              class: 'muted small practice-status',
              title: `${modeSummary.lives?.max ?? livesPerDay} lives a day in this gamemode`,
              text: livesStatusText(modeSummary.lives),
            }),
          ]),
          meter(modeSummary.completedCount, modeSummary.totalLessons),
          el('button', {
            type: 'button',
            class: 'primary',
            text: `Open ${mode.name} →`,
            onClick: () => {
              if (mode.id === 'language-learning') {
                onOpenLanguageLearning();
              } else if (onOpenMode) {
                onOpenMode(mode.id);
              }
            },
          }),
        ]),
      ],
    );
  });

  return el('section', {}, [
    renderMainModeMenu({
      activeMode: 'learning-path',
      onDailyDrills: onSwitchToDailyDrills,
      onLearningPath: null,
    }),

    el('div', { class: 'hero' }, [
      el('div', { class: 'hero-text' }, [
        el('h1', { text: 'Learning Path' }),
        el('p', { class: 'muted' }, [
          `${formatDate(today)} — ${rawModes.length} long-term skill paths. Every path starts from absolute zero and builds up level by level, with ${livesPerDay} lives a day, custom atmospheric themes, interactive mini-games, and saved mastery.`,
        ]),
      ]),
      el('div', { class: 'hero-meter' }, [
        el('p', {
          class: 'hero-count',
          text: `${totalLevelsCompletedAcrossModes} of ${totalLevelsAvailableAcrossModes} active track levels completed`,
        }),
        meter(totalLevelsCompletedAcrossModes, totalLevelsAvailableAcrossModes),
      ]),
    ]),

    migrationNoticeBanner(learningPath.getMigrationNotice?.() ?? null, onDismissMigrationNotice, livesPerDay),

    el('div', { class: 'grid' }, cards),
  ]);
}

/** One category's trainers (FR-2). */
export function categoryView({
  today,
  category,
  trainers,
  progress,
  user = null,
  preferences = null,
  onTrainer,
  onToggleFavorite = null,
  onBack,
}) {
  const isFav = preferences ? preferences.isFavorite(user, category.id) : false;

  return el('section', {}, [
    el('div', { class: 'lp-topbar-controls' }, [
      el('button', { type: 'button', class: 'ghost back', text: '← All categories', onClick: onBack }),
      onToggleFavorite
        ? el('div', { class: 'lp-topbar-right' }, [
            el(
              'button',
              {
                type: 'button',
                class: `fav-toggle-btn${isFav ? ' is-favorited' : ''}`,
                'aria-pressed': String(isFav),
                title: isFav ? `Remove ${category.name} from favorites` : `Favorite ${category.name} (pins to top)`,
                'aria-label': isFav
                  ? `Remove ${category.name} from favorites`
                  : `Favorite ${category.name}`,
                onClick: () => onToggleFavorite(category.id),
              },
              [
                el('span', {
                  class: 'reaction-icon',
                  'aria-hidden': 'true',
                  html: isFav ? REACTION_ICON_SVG.starFilled : REACTION_ICON_SVG.starOutline,
                }),
              ],
            ),
          ])
        : null,
    ]),
    el('h1', { text: category.name }),
    el('p', { class: 'muted', text: category.tagline }),
    el(
      'div',
      { class: 'grid' },
      trainers.map((trainer) => {
        const isWordRush = trainer.id === 'word-rush';
        const variants = variantsFor(trainer);
        const spent = progress.spentVariants(trainer.id, today);
        const isCompleted = spent.length >= variants.length;
        const hasPractice = !trainer.noPractice;
        const modeLabel = trainer.noLives
          ? `${trainer.promptTimeLimitSeconds ?? 30}s timer per word — resets on each valid word`
          : ROUND_MODE_LABEL[trainer.roundMode];
        return el('article', { class: 'card' }, [
          el('div', { class: 'category-card-top' }, [
            el('span', { class: 'mode-label', text: modeLabel }),
            el('span', {
              class: 'remaining-pill',
              text: isCompleted
                ? 'Completed'
                : variants.length === 1
                  ? `${spent.length} / 1 attempt`
                  : `${variants.length - spent.length} / ${variants.length} open`,
            }),
          ]),
          el('h2', { text: trainer.name }),
          el('p', { class: 'muted', text: trainer.description }),
          el('div', { class: 'card-bottom' }, [
            hasPractice
              ? el('p', {
                  class: 'muted small practice-status',
                  text: 'Practice mode available',
                })
              : null,
            meter(spent.length, variants.length),
            el('button', {
              type: 'button',
              class: 'primary',
              text: isWordRush ? 'Open Word Rush' : 'Choose level',
              onClick: () => onTrainer(trainer.id),
            }),
          ]),
        ]);
      }),
    ),
  ]);
}

/** A trainer's variants, marking what has already been spent (FR-3). */
export function trainerView({
  today,
  trainer,
  progress,
  user = null,
  preferences = null,
  adminMode = false,
  onPlay,
  onPractice,
  onLeaderboard,
  onToggleFavorite = null,
  onBack,
}) {
  const variants = variantsFor(trainer);
  const spentList = progress.spentVariants(trainer.id, today);
  const spent = new Set(spentList);
  const isCompleted = spentList.length >= variants.length;
  const hasPractice = !trainer.noPractice;
  const axisLabel = VARIANT_AXIS_LABEL[trainer.variantKind] ?? 'Level';
  const favKey = trainer.categoryId ?? trainer.id;
  const isFav = preferences ? preferences.isFavorite(user, favKey) : false;

  const options = variants.map((key) => {
    const played = spent.has(key);
    const best = progress.personalBest(trainer.id, key);
    return el('article', { class: `card variant-card${played && !adminMode ? ' variant-done' : ''}` }, [
      trainer.variantKind === 'band'
        ? el('span', { class: `band-stripe band-${key}`, 'aria-hidden': 'true' })
        : null,
      el('div', { class: 'category-card-top' }, [
        el('h3', { text: labelFor(trainer, key) }),
        el('span', {
          class: 'remaining-pill',
          text: played ? '✓ Completed today' : '0 / 1 played today',
        }),
      ]),
      el('p', { class: 'muted', text: describeRound(trainer, key, today) }),
      el('p', {
        class: 'muted small',
        text: best === null ? 'No personal best yet' : `Best: ${best}`,
      }),
      el('div', { class: 'card-bottom' }, [
        hasPractice
          ? el('p', {
              class: 'muted small practice-status',
              text: 'Practice mode available',
            })
          : null,
        meter(played ? 1 : 0, 1),
        played && !adminMode
          ? el('p', { class: 'done-label', text: '✓ Completed today' })
          : el('button', {
              type: 'button',
              class: 'primary',
              text: played && adminMode ? 'Replay (Admin)' : 'Play',
              onClick: () => onPlay(key),
            }),
      ]),
    ]);
  });

  return el('section', {}, [
    el('div', { class: 'lp-topbar-controls' }, [
      el('button', { type: 'button', class: 'ghost back', text: '← Back', onClick: onBack }),
      onToggleFavorite
        ? el('div', { class: 'lp-topbar-right' }, [
            el(
              'button',
              {
                type: 'button',
                class: `fav-toggle-btn${isFav ? ' is-favorited' : ''}`,
                'aria-pressed': String(isFav),
                title: isFav ? `Remove ${trainer.name} from favorites` : `Favorite ${trainer.name} (pins to top)`,
                'aria-label': isFav
                  ? `Remove ${trainer.name} from favorites`
                  : `Favorite ${trainer.name}`,
                onClick: () => onToggleFavorite(favKey),
              },
              [
                el('span', {
                  class: 'reaction-icon',
                  'aria-hidden': 'true',
                  html: isFav ? REACTION_ICON_SVG.starFilled : REACTION_ICON_SVG.starOutline,
                }),
              ],
            ),
          ])
        : null,
    ]),
    el('h1', { text: trainer.name }),
    el('p', { class: 'muted', text: trainer.description }),
    el('div', { class: 'card', style: 'margin-bottom: 1rem;' }, [
      el('div', { class: 'category-card-top' }, [
        el('strong', { text: 'Daily Attempt Progress' }),
        el('span', {
          class: 'remaining-pill',
          text: isCompleted
            ? adminMode
              ? 'Completed (Admin Unlimited)'
              : 'Completed'
            : `${spentList.length} / ${variants.length} ${variants.length === 1 ? 'attempt' : 'levels'} completed today`,
        }),
      ]),
      hasPractice
        ? el('p', {
            class: 'muted small practice-status',
            text: 'Practice mode available',
          })
        : null,
      meter(spentList.length, variants.length),
    ]),
    el('h2', { class: 'section-label', text: axisLabel }),
    el('div', { class: 'grid' }, options),
    hasPractice || onLeaderboard
      ? el('div', { class: 'row-actions' }, [
          hasPractice && onPractice
            ? el('button', {
                type: 'button',
                class: 'ghost',
                text: 'Practice freely (unscored)',
                onClick: onPractice,
              })
            : null,
          onLeaderboard
            ? el('button', {
                type: 'button',
                class: 'ghost',
                text: 'Daily & All-Time Leaderboards →',
                onClick: onLeaderboard,
              })
            : null,
        ])
      : null,
  ]);
}

/** Pre-round briefing: no controls, and a warning that starting commits (FR-4, FR-5, FR-10d). */
export function briefingView({ trainer, variantKey, puzzleDate, isArchive, onStart, onBack }) {
  const isWordRush = trainer.id === 'word-rush';

  return el('section', { class: 'briefing' }, [
    el('button', { type: 'button', class: 'ghost back', text: '← Back', onClick: onBack }),
    el('div', { class: 'trainer-heading-row' }, [
      isWordRush ? wordRushLogoMark(42) : null,
      el('h1', { text: trainer.name }),
    ]),
    el('p', { class: 'muted', text: trainer.description }),
    isWordRush
      ? el('div', { class: 'word-rush-brief-card word-rush-hidden-notice' }, [
          el('div', { class: 'word-rush-letter-badge' }, [
            el('span', { class: 'word-rush-letter-caption', text: 'Letter' }),
            el('strong', { class: 'word-rush-letter', text: '?' }),
          ]),
          el('div', { class: 'word-rush-meta' }, [
            el('span', { class: 'badge', text: 'Hidden until start' }),
            el('p', { class: 'word-rush-category-line' }, [
              el('strong', {
                text: 'Category and starting letter are revealed once the 30s-per-word timer starts.',
              }),
            ]),
          ]),
        ])
      : null,
    el('div', { class: 'brief-stats' }, [
      stat('Date', formatDate(puzzleDate)),
      stat(
        VARIANT_AXIS_LABEL[trainer.variantKind] ?? 'Level',
        isWordRush && variantKey === 'daily' ? 'Daily Mystery' : labelFor(trainer, variantKey),
      ),
      stat('Round ends', trainer.noLives ? 'When the 30s word timer runs out' : ROUND_MODE_LABEL[trainer.roundMode]),
    ]),
    el('p', { class: 'brief-mode', text: describeRound(trainer, variantKey, puzzleDate) }),
    el('p', { class: 'warning' }, [
      'Starting spends this attempt. If you leave early the round still counts, with whatever you scored.',
    ]),
    isArchive ? el('p', { class: 'muted', text: 'Playing from the archive.' }) : null,
    el('div', { class: 'row-actions' }, [
      el('button', { type: 'button', class: 'primary', text: 'Start Round', onClick: onStart }),
      el('button', { type: 'button', class: 'ghost', text: 'Back', onClick: onBack }),
    ]),
  ]);
}

/** Practice setup: the only place filters live (FR-51 to FR-57). */
export function practiceView({ trainer, filters, onChange, onStart, onBack, error }) {
  const definitions = trainer.practiceFilters ?? {};

  const controls = Object.entries(definitions).map(([name, definition]) => {
    const current = filters[name];

    if (definition.kind === 'multi') {
      return el('fieldset', { class: 'filter' }, [
        el('legend', { text: definition.label }),
        el(
          'div',
          { class: 'filter-options' },
          definition.options.map((option) => {
            const checked = Array.isArray(current) && current.includes(option.id);
            const input = el('input', {
              type: 'checkbox',
              checked: checked ? 'checked' : null,
              onChange: () => {
                const next = new Set(Array.isArray(current) ? current : []);
                if (input.checked) next.add(option.id);
                else next.delete(option.id);
                onChange(name, [...next]);
              },
            });
            return el('label', { class: 'filter-option' }, [input, el('span', { text: option.label })]);
          }),
        ),
      ]);
    }

    return el('fieldset', { class: 'filter' }, [
      el('legend', { text: definition.label }),
      el(
        'div',
        { class: 'filter-options' },
        definition.options.map((option) => {
          const input = el('input', {
            type: 'radio',
            name: `filter-${name}`,
            checked: current === option.id ? 'checked' : null,
            onChange: () => onChange(name, option.id),
          });
          return el('label', { class: 'filter-option' }, [input, el('span', { text: option.label })]);
        }),
      ),
    ]);
  });

  return el('section', {}, [
    el('button', { type: 'button', class: 'ghost back', text: '← Back', onClick: onBack }),
    el('h1', { text: `Practise ${trainer.name}` }),
    el('p', { class: 'muted' }, [
      'Unlimited and unscored. Nothing here touches your history or your personal bests.',
    ]),
    ...controls,
    error ? el('p', { class: 'warning', text: error }) : null,
    el('div', { class: 'row-actions' }, [
      el('button', { type: 'button', class: 'primary', text: 'Start practice', onClick: onStart }),
    ]),
  ]);
}

/** Results, with comparison for scored rounds only (FR-77 to FR-85), plus full Word Rush answer reveal & leaderboard. */
export function resultsView({
  result,
  trainer,
  comparison,
  isPractice,
  leaderboard,
  currentUser,
  onBack,
  onArchive,
  onProgress,
  onLeaderboard,
}) {
  const weak = analyseWeakAreas(result.topicStats ?? []);
  const wr = result.wordRush ?? null;
  const isWordChain = Boolean(wr?.isWordChain || result.trainerId === 'word-chain');
  const chainWords = wr?.chainWords?.length
    ? wr.chainWords
    : wr?.starterWord
      ? [wr.starterWord, ...(wr.foundWords ?? [])]
      : wr?.foundWords ?? [];
  const allUsedSet = new Set(chainWords.map((w) => w.toLocaleLowerCase()));
  const foundSet = new Set((wr?.foundWords ?? []).map((w) => w.toLocaleLowerCase()));

  const wordRushRevealSection = wr
    ? isWordChain
      ? el('div', { class: 'word-rush-reveal' }, [
          el('div', { class: 'word-rush-reveal-header' }, [
            el('h2', {
              class: 'section-label',
              text: `Your Word Chain — ${wr.categoryLabel}`,
            }),
            el('span', {
              class: 'badge badge-accent',
              text:
                chainWords.length > 0
                  ? `${chainWords.length} word${chainWords.length === 1 ? '' : 's'} chained (started with "${chainWords[0]}")`
                  : '0 words chained',
            }),
          ]),
          chainWords.length > 0
            ? el(
                'ul',
                { class: 'word-rush-chips word-rush-reveal-grid', 'aria-label': 'Completed word chain' },
                chainWords.map((word, idx) =>
                  el('li', { class: 'word-rush-chip is-found' }, [
                    el('span', { class: 'chip-mark', text: `${idx + 1}.` }),
                    el('span', { text: word }),
                  ]),
                ),
              )
            : el('p', { class: 'muted', text: 'No words were added to the chain.' }),
          wr.validWords?.length > 0
            ? el('div', { class: 'word-rush-reveal-header', style: 'margin-top: 1rem;' }, [
                el('h3', {
                  class: 'section-label',
                  text: wr.letter
                    ? `Possible Next Words Starting With "${wr.letter}" (from ${chainWords[chainWords.length - 1] ?? ''})`
                    : `Possible ${wr.categoryLabel} Words`,
                }),
              ])
            : null,
          wr.validWords?.length > 0
            ? el(
                'ul',
                { class: 'word-rush-chips word-rush-reveal-grid', 'aria-label': 'Possible next words' },
                wr.validWords.map((word) => {
                  const alreadyUsed = allUsedSet.has(word.toLocaleLowerCase());
                  return el(
                    'li',
                    {
                      class: `word-rush-chip ${alreadyUsed ? 'is-found' : 'is-missed'}`,
                    },
                    [
                      el('span', { class: 'chip-mark', text: alreadyUsed ? '✓' : '→' }),
                      el('span', { text: word }),
                    ],
                  );
                }),
              )
            : null,
        ])
      : el('div', { class: 'word-rush-reveal' }, [
          el('div', { class: 'word-rush-reveal-header' }, [
            el('h2', {
              class: 'section-label',
              text: `All Possible Answers — ${wr.categoryLabel} ("${wr.letter}")`,
            }),
            el('span', {
              class: 'badge badge-accent',
              text: `You found ${wr.foundWords.length} of ${wr.validWords.length} (${Math.round((wr.foundWords.length / Math.max(1, wr.validWords.length)) * 100)}%)`,
            }),
          ]),
          el(
            'ul',
            { class: 'word-rush-chips word-rush-reveal-grid', 'aria-label': 'All possible answers' },
            wr.validWords.map((word) => {
              const isFound = foundSet.has(word.toLocaleLowerCase());
              return el(
                'li',
                {
                  class: `word-rush-chip ${isFound ? 'is-found' : 'is-missed'}`,
                },
                [
                  el('span', { class: 'chip-mark', text: isFound ? '✓' : '·' }),
                  el('span', { text: word }),
                ],
              );
            }),
          ),
        ])
    : null;

  const activeTrainerId = result.trainerId ?? trainer?.id ?? 'word-rush';
  const modeLeaderboardMeta = LEADERBOARD_MODES[activeTrainerId] ?? null;
  const isFigurePairs = activeTrainerId === 'figure-pairs';
  const hasLeaderboard = Boolean(modeLeaderboardMeta);
  const leaderboardTrainerId = activeTrainerId;

  const dailyBoard =
    hasLeaderboard && leaderboard
      ? leaderboard.dailyLeaderboard(result.puzzleDate, {
          trainerId: leaderboardTrainerId,
          maxPossible: wr?.validWords?.length ?? 1000,
        })
      : null;

  const allTimeBoard =
    hasLeaderboard && leaderboard
      ? leaderboard.allTimeLeaderboard({
          trainerId: leaderboardTrainerId,
          today: result.puzzleDate,
        })
      : null;

  const miniLeaderboardSection = dailyBoard
    ? el('div', { class: 'results-leaderboard' }, [
        el('div', { class: 'word-rush-reveal-header' }, [
          el('h2', {
            class: 'section-label',
            text: `${modeLeaderboardMeta.dailyTab} (${formatDate(result.puzzleDate)})`,
          }),
          onLeaderboard
            ? el('button', {
                type: 'button',
                class: 'ghost small',
                text: 'Full Daily & All-Time Leaderboards →',
                onClick: onLeaderboard,
              })
            : null,
        ]),
        renderLeaderboardTable(dailyBoard.slice(0, 8), currentUser, 'daily', leaderboardTrainerId),
        allTimeBoard
          ? el('div', { style: 'margin-top: 1.25rem;' }, [
              el('div', { class: 'word-rush-reveal-header' }, [
                el('h2', {
                  class: 'section-label',
                  text: `${modeLeaderboardMeta.allTimeTab} (${modeLeaderboardMeta.title})`,
                }),
              ]),
              renderLeaderboardTable(allTimeBoard.slice(0, 8), currentUser, 'all-time', leaderboardTrainerId),
            ])
          : null,
      ])
    : null;

  const answerRevealSection = !wr ? renderAnswerRevealSection(result.answerReveal) : null;

  return el('section', { class: 'results' }, [
    el('h1', { text: isPractice ? 'Practice complete' : 'Round complete' }),
    el('p', { class: 'muted' }, [
      `${trainer.name} — ${labelFor(trainer, result.variantKey)}`,
    ]),
    el('p', { class: 'end-reason', text: END_REASON_LABEL[result.endedBy] ?? 'Round over' }),

    answerRevealSection,

    el('div', { class: 'result-stats' }, [
      stat(
        isFigurePairs ? 'Total Tries' : (trainer.scoreLabel ?? 'Score'),
        String(isFigurePairs ? result.totalAnswered : result.score),
        'stat-headline',
      ),
      stat(
        isWordChain ? 'Starter word' : wr ? 'Pool Coverage' : isFigurePairs ? 'Mistakes' : 'Correct',
        isWordChain
          ? String(wr?.starterWord ?? chainWords[0] ?? '—')
          : wr
            ? `${wr.foundWords.length} of ${wr.validWords.length}`
            : isFigurePairs
              ? String(result.mistakes ?? 0)
              : `${result.correctCount} of ${result.totalAnswered}`,
      ),
      stat('Accuracy', `${result.accuracy}%`),
      stat('Average time', `${(result.avgAnswerTimeMs / 1000).toFixed(1)}s`),
      stat('Best streak', String(result.bestStreak)),
      stat('Round length', formatDuration(result.elapsedMs)),
    ]),

    wordRushRevealSection,
    miniLeaderboardSection,

    isPractice
      ? el('p', { class: 'muted practice-note' }, [
          'Practice rounds are not recorded, so there is nothing to compare against.',
        ])
      : comparison
        ? el('div', { class: 'comparison' }, [
            el('p', { class: `compare compare-${comparison.vsPrevious.status}`, text: comparison.vsPrevious.message }),
            el('p', { class: `compare compare-${comparison.vsBest.status}`, text: comparison.vsBest.message }),
          ])
        : null,

    !wr && (weak.status === 'ok' || weak.status === 'insufficient-data')
      ? el('p', { class: 'weak-area', text: weak.message })
      : null,

    el('div', { class: 'row-actions' }, [
      el('button', { type: 'button', class: 'primary', text: 'Back to trainer', onClick: onBack }),
      onLeaderboard
        ? el('button', { type: 'button', class: 'ghost', text: 'Leaderboards', onClick: onLeaderboard })
        : null,
      el('button', { type: 'button', class: 'ghost', text: 'Archive', onClick: onArchive }),
    ]),
  ]);
}

const LEADERBOARD_MODES = {
  'word-rush': {
    title: 'Word Rush',
    heading: 'Word Rush Leaderboards',
    subtitle: 'Ranked by the most words guessed in the Daily Word Rush (30s per word).',
    playButton: 'Play Today’s Word Rush',
    variantKey: 'daily',
    dailyTab: 'Daily Leaderboard',
    allTimeTab: 'All-Time Most Words',
    dailyCol: 'Words Found',
    allTimeCol: 'Total Words',
    allTimeCaption:
      'Cumulative words discovered and single-round personal bests across all daily Word Rush challenges.',
  },
  'word-chain': {
    title: 'Word Chain',
    heading: 'Word Chain Leaderboards',
    subtitle: 'Ranked by the longest last-letter word chain built today and all-time.',
    playButton: 'Play Today’s Word Chain',
    variantKey: 'daily',
    dailyTab: 'Longest Chain Today',
    allTimeTab: 'All-Time Words Chained',
    dailyCol: 'Chain Length',
    allTimeCol: 'Total Chained',
    allTimeCaption:
      'Cumulative words chained and single-round personal bests across all daily Word Chain challenges.',
  },
  'timeline-sort': {
    title: 'Timeline Sort',
    heading: 'Timeline Sort Leaderboards',
    subtitle: 'Ranked by the most historical events placed in chronological order before 3 mistakes.',
    playButton: 'Play Today’s Timeline Sort',
    variantKey: 'daily',
    dailyTab: 'Most Events Today',
    allTimeTab: 'All-Time Events Placed',
    dailyCol: 'Events Placed',
    allTimeCol: 'Total Placed',
    allTimeCaption:
      'Cumulative historical events placed and single-run personal bests across all daily Timeline Sort challenges.',
  },
  'mental-math': {
    title: 'Math Blitz',
    heading: 'Math Blitz Leaderboards',
    subtitle: 'Ranked by the longest daily math streak solved under the 20s-per-question clock.',
    playButton: 'Play Today’s Math Blitz',
    variantKey: 'daily',
    dailyTab: 'Highest Score Today',
    allTimeTab: 'All-Time Correct Solved',
    dailyCol: 'Problems Solved',
    allTimeCol: 'Total Solved',
    allTimeCaption:
      'Cumulative problems solved and single-run personal bests across all daily Math Blitz challenges.',
  },
  'pattern-memory': {
    title: 'Pattern Memory',
    heading: 'Pattern Memory Leaderboards',
    subtitle: 'Ranked by highest sequential pattern level memorized with zero mistakes allowed.',
    playButton: 'Play Today’s Pattern Memory',
    variantKey: 'daily',
    dailyTab: 'Highest Level Today',
    allTimeTab: 'All-Time Levels Cleared',
    dailyCol: 'Levels Reached',
    allTimeCol: 'Total Levels',
    allTimeCaption:
      'Cumulative levels cleared and single-run personal bests across all daily Pattern Memory challenges.',
  },
  'famous-people': {
    title: 'People Guesser',
    heading: 'People Guesser Leaderboards',
    subtitle: 'Ranked by how many people you could guess that day before losing 3 lives.',
    playButton: 'Play Today’s People Guesser',
    variantKey: 'all',
    dailyTab: 'Most People Guessed Today',
    allTimeTab: 'All-Time People Guessed',
    dailyCol: 'People Guessed Today',
    allTimeCol: 'Best Day (People Guessed)',
    allTimeCaption:
      'Ranked by how many people each player guessed in a single day, plus cumulative people guessed and the date achieved.',
  },
};

function renderLeaderboardTable(rows, currentUser, mode = 'daily', trainerId = 'word-rush') {
  const meta = LEADERBOARD_MODES[trainerId] ?? LEADERBOARD_MODES['word-rush'];
  const isFigurePairs = trainerId === 'figure-pairs';
  const isPeopleGuesser = trainerId === 'famous-people';
  if (!rows || rows.length === 0) {
    return el('div', { class: 'empty-state leaderboard-empty' }, [
      el('p', {
        class: 'muted',
        text:
          mode === 'all-time'
            ? `No players on the All-Time leaderboard yet. Play a round of ${meta.title} to claim #1!`
            : `No scores recorded for this day yet. Play ${meta.title} to be first on the board!`,
      }),
    ]);
  }
  const currentLogin = currentUser?.login?.toLowerCase() ?? null;
  return el('div', { class: 'leaderboard-table-wrap' }, [
    el('table', { class: 'leaderboard-table' }, [
      el('thead', {}, [
        el('tr', {}, [
          el('th', { text: 'Rank' }),
          el('th', { text: 'GitHub Player' }),
          el('th', {
            text: mode === 'all-time' ? meta.allTimeCol : meta.dailyCol,
          }),
          el('th', {
            text:
              mode === 'all-time'
                ? isFigurePairs
                  ? 'Time Used / Date'
                  : isPeopleGuesser
                    ? 'Total Guessed / Date'
                    : 'Personal Best / Date'
                : isFigurePairs
                  ? 'Time Used'
                  : 'Time',
          }),
        ]),
      ]),
      el(
        'tbody',
        {},
        rows.map((row) => {
          const isMe = currentLogin && row.login.toLowerCase() === currentLogin;
          const isFirstPlace = row.rank === 1;
          const avgTries =
            row.roundsPlayed > 0 ? Math.round((row.totalWords / row.roundsPlayed) * 10) / 10 : row.bestScore;
          const bestTimeMs = Number.isFinite(Number(row.bestElapsedMs))
            ? Number(row.bestElapsedMs)
            : Number(row.elapsedMs ?? 120000);
          const entryDateIso = row.bestDate || row.puzzleDate || null;
          const formattedEntryDate = entryDateIso ? formatDate(entryDateIso) : null;
          return el('tr', { class: `${isMe ? 'leaderboard-row-me' : ''}${isFirstPlace ? ' leaderboard-row-first' : ''}`.trim() }, [
            el('td', { class: 'rank-cell' }, [
              el('span', { class: `rank-pill rank-${row.rank}` }, [
                isFirstPlace
                  ? el('span', {
                      class: 'rank-crown-icon',
                      'aria-hidden': 'true',
                      html: `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M3 18h18v2H3v-2Zm0-2L2 7l5.5 4L12 4l4.5 7L22 7l-1 9H3Z"/></svg>`,
                    })
                  : null,
                el('span', { text: `#${row.rank}` }),
              ]),
            ]),
            el('td', { class: 'player-cell' }, [
              el('img', {
                class: 'player-avatar',
                src: row.avatarUrl || `https://github.com/${row.login}.png?size=80`,
                alt: `${row.login} avatar`,
                loading: 'lazy',
              }),
              el('div', { class: 'player-meta' }, [
                el('strong', { class: 'player-name' }, [
                  el('span', { text: `@${row.login}${isMe ? ' (You)' : ''}` }),
                  isFirstPlace
                    ? el('span', {
                        class: 'player-crown-icon',
                        title: '1st Place',
                        'aria-label': '1st Place',
                        html: `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M3 18h18v2H3v-2Zm0-2L2 7l5.5 4L12 4l4.5 7L22 7l-1 9H3Z"/></svg>`,
                      })
                    : null,
                ]),
                mode === 'all-time' && formattedEntryDate
                  ? el('span', {
                      class: 'player-entry-date muted small',
                      text: formattedEntryDate,
                    })
                  : null,
              ]),
            ]),
            el('td', {
              class: 'score-cell',
              text: String(
                mode === 'all-time'
                  ? isFigurePairs
                    ? `${row.bestScore} tries · ${formatDuration(bestTimeMs)}`
                    : isPeopleGuesser
                      ? `${row.bestScore} people`
                      : row.totalWords
                  : isFigurePairs
                    ? `${row.score} tries`
                    : isPeopleGuesser
                      ? `${row.score} people`
                      : row.score,
              ),
            }),
            el('td', {
              class: 'meta-cell',
              text:
                mode === 'all-time'
                  ? isFigurePairs
                    ? `${formatDuration(bestTimeMs)} · ${avgTries} avg (${row.roundsPlayed}d)${formattedEntryDate ? ` · ${formattedEntryDate}` : ''}`
                    : isPeopleGuesser
                      ? `${row.totalWords} total · ${row.roundsPlayed}d${formattedEntryDate ? ` · ${formattedEntryDate}` : ''}`
                      : `${row.bestScore} best · ${row.roundsPlayed}d${formattedEntryDate ? ` · ${formattedEntryDate}` : ''}`
                  : formatDuration(row.elapsedMs ?? 120000),
            }),
          ]);
        }),
      ),
    ]),
  ]);
}

/** Dedicated Daily & All-Time Leaderboards screen. */
export function leaderboardView({
  today,
  selectedDate,
  tab = 'daily',
  trainerId = 'word-rush',
  leaderboard,
  wordRushTrainer,
  currentUser,
  progress,
  onSelectTab,
  onSelectTrainer,
  onSelectDate,
  onPlayToday,
  onRefresh,
  onBack,
}) {
  const meta = LEADERBOARD_MODES[trainerId] ?? LEADERBOARD_MODES['word-rush'];
  const isWordRush = trainerId === 'word-rush';
  const activeDate = selectedDate || today;
  const challenge = isWordRush ? (wordRushTrainer?.getChallenge?.(activeDate, 'daily') ?? null) : null;
  const hasPlayedActiveDate = Boolean(
    progress?.hasAttempt?.(trainerId, meta.variantKey, activeDate),
  );
  const dailyRows = leaderboard.dailyLeaderboard(activeDate, {
    trainerId,
    maxPossible: challenge?.validWords?.length ?? 25,
  });
  const allTimeRows = leaderboard.allTimeLeaderboard({ trainerId, today });

  // Last 7 days quick date selector + any dates with recorded entries for this trainer
  const last7Dates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(`${today}T12:00:00Z`);
    d.setUTCDate(d.getUTCDate() - i);
    return d.toISOString().slice(0, 10);
  });
  const allEntries =
    typeof leaderboard.allEntries === 'function' ? leaderboard.allEntries() : [];
  const trainerEntryDates = Array.from(
    new Set(
      allEntries
        .filter((e) => e.trainerId === trainerId && e.puzzleDate)
        .map((e) => e.puzzleDate),
    ),
  ).sort((a, b) => (a > b ? -1 : a < b ? 1 : 0));
  const latestDateWithEntries = trainerEntryDates[0] ?? null;
  const recentDates = Array.from(
    new Set([...last7Dates, ...trainerEntryDates, activeDate].filter(Boolean)),
  )
    .sort((a, b) => (a > b ? -1 : a < b ? 1 : 0))
    .slice(0, 12);

  return el('section', { class: 'leaderboards-screen' }, [
    el('button', { type: 'button', class: 'ghost back', text: '← Back', onClick: onBack }),
    el('div', { class: 'leaderboard-hero' }, [
      el('div', {}, [
        el('div', { class: 'leaderboard-title-row' }, [
          el('h1', { text: meta.heading }),
        ]),
        el('p', { class: 'muted' }, [meta.subtitle]),
      ]),
      onPlayToday
        ? el('button', {
            type: 'button',
            class: 'primary',
            text: meta.playButton,
            onClick: () => onPlayToday(trainerId),
          })
        : null,
    ]),

    onSelectTrainer
      ? el(
          'div',
          { class: 'leaderboard-tabs', style: 'margin-bottom: 0.5rem; flex-wrap: wrap;' },
          Object.entries(LEADERBOARD_MODES).map(([id, modeMeta]) =>
            el('button', {
              type: 'button',
              class: `tab-btn${trainerId === id ? ' is-active' : ''}`,
              text: modeMeta.title,
              onClick: () => onSelectTrainer(id),
            }),
          ),
        )
      : null,

    el('div', { class: 'leaderboard-tabs' }, [
      el('button', {
        type: 'button',
        class: `tab-btn${tab === 'daily' ? ' is-active' : ''}`,
        text: meta.dailyTab,
        onClick: () => onSelectTab('daily'),
      }),
      el('button', {
        type: 'button',
        class: `tab-btn${tab === 'all-time' ? ' is-active' : ''}`,
        text: meta.allTimeTab,
        onClick: () => onSelectTab('all-time'),
      }),
    ]),

    tab === 'daily'
      ? el('div', {}, [
          el('div', { class: 'leaderboard-date-bar' }, [
            el(
              'div',
              { class: 'date-pills' },
              recentDates.map((d) =>
                el('button', {
                  type: 'button',
                  class: `ghost small${d === activeDate ? ' is-selected' : ''}`,
                  text: d === today ? `Today (${formatDate(d)})` : formatDate(d),
                  onClick: () => onSelectDate(d),
                }),
              ),
            ),
            challenge
              ? hasPlayedActiveDate
                ? el('div', { class: 'daily-challenge-pill' }, [
                    el('span', { class: 'badge badge-accent', text: `Letter "${challenge.letter}"` }),
                    el('span', { text: challenge.categoryLabel }),
                  ])
                : el('div', { class: 'daily-challenge-pill' }, [
                    el('span', { class: 'badge', text: 'Hidden until played' }),
                  ])
              : null,
          ]),
          renderLeaderboardTable(dailyRows, currentUser, 'daily', trainerId),
          dailyRows.length === 0 && latestDateWithEntries && latestDateWithEntries !== activeDate
            ? el('div', { class: 'row-actions', style: 'justify-content: center; margin-top: 0.75rem;' }, [
                el('button', {
                  type: 'button',
                  class: 'ghost small',
                  text: `View latest recorded day (${formatDate(latestDateWithEntries)}) →`,
                  onClick: () => onSelectDate(latestDateWithEntries),
                }),
              ])
            : null,
        ])
      : el('div', {}, [
          el('p', {
            class: 'muted leaderboard-caption',
            text: meta.allTimeCaption,
          }),
          renderLeaderboardTable(allTimeRows, currentUser, 'all-time', trainerId),
        ]),
  ]);
}

/** Archive: every past day of Daily Drills, with what is left per trainer and variant (FR-39). */
export function archiveView({ entries, adminMode = false, onPlay, onBack }) {
  if (entries.length === 0) {
    return el('section', {}, [
      el('h1', { text: 'Archive' }),
      el('p', {
        class: 'muted',
        text: 'The Archive is exclusively for Daily Drills. No earlier daily drills yet — come back tomorrow.',
      }),
    ]);
  }

  return el('section', {}, [
    el('button', { type: 'button', class: 'ghost back', text: '← Back', onClick: onBack }),
    el('h1', { text: 'Archive' }),
    el('p', { class: 'muted' }, [
      'The Archive is exclusively for Daily Drills — play any previous day’s daily drills you have not played yet. Archive rounds count towards your Daily Drills history just like today’s.',
    ]),
    el(
      'div',
      { class: 'archive-list' },
      entries.map((entry) =>
        el('details', { class: 'archive-day' }, [
          el('summary', {}, [
            el('span', { text: formatDate(entry.puzzleDate) }),
            el('span', {
              class: entry.anyUnplayed ? 'badge' : 'badge badge-done',
              text: entry.anyUnplayed ? `${entry.remaining} left` : 'All played',
            }),
          ]),
          el(
            'div',
            { class: 'archive-trainers' },
            entry.trainers.map((trainerState) =>
              el('div', { class: 'archive-trainer' }, [
                el('h2', { text: trainerState.name }),
                el(
                  'div',
                  { class: 'archive-variants' },
                  trainerState.variants.map((variant) =>
                    variant.played && !adminMode
                      ? el('span', {
                          class: 'badge badge-done',
                          text: `${trainerState.variantLabels?.[variant.key] ?? variantLabel(trainerState.variantKind, variant.key)} · ${variant.score}`,
                        })
                      : el('button', {
                          type: 'button',
                          class: 'ghost small',
                          text:
                            variant.played && adminMode
                              ? `${trainerState.variantLabels?.[variant.key] ?? variantLabel(trainerState.variantKind, variant.key)} · ${variant.score} (Replay)`
                              : trainerState.variantLabels?.[variant.key] ?? variantLabel(trainerState.variantKind, variant.key),
                          onClick: () => onPlay(trainerState.trainerId, variant.key, entry.puzzleDate),
                        }),
                  ),
                ),
              ]),
            ),
          ),
        ]),
      ),
    ),
  ]);
}

/** Progress: one trainer and variant at a time, since scores differ by level (FR-87, FR-88). */
export function progressView({ trainers, progress, selection, onSelect, onBack }) {
  const trainer = trainers.find((entry) => entry.id === selection.trainerId) ?? trainers[0];
  const variants = variantsFor(trainer);
  const variantKey = variants.includes(selection.variantKey) ? selection.variantKey : variants[0];
  const history = progress.history(trainer.id, variantKey);
  const summary = progress.summaryFor(trainer.id, variantKey);

  const trainerPicker = el(
    'select',
    {
      'aria-label': 'Trainer',
      onChange: (event) => onSelect({ trainerId: event.target.value, variantKey: null }),
    },
    trainers.map((entry) =>
      el('option', {
        value: entry.id,
        selected: entry.id === trainer.id ? 'selected' : null,
        text: entry.name,
      }),
    ),
  );

  const variantPicker = el(
    'select',
    {
      'aria-label': VARIANT_AXIS_LABEL[trainer.variantKind] ?? 'Level',
      onChange: (event) => onSelect({ trainerId: trainer.id, variantKey: event.target.value }),
    },
    variants.map((key) =>
      el('option', {
        value: key,
        selected: key === variantKey ? 'selected' : null,
        text: labelFor(trainer, key),
      }),
    ),
  );

  const body =
    history.length === 0
      ? el('p', { class: 'muted empty-state' }, [
          'Nothing here yet. Play a round at this level and your scores will appear.',
        ])
      : el('div', {}, [
          el('div', { class: 'result-stats' }, [
            stat('Puzzles played', String(summary.puzzlesCompleted)),
            stat('Personal best', summary.personalBest === null ? '—' : String(summary.personalBest)),
            stat('Time practised', formatDuration(summary.totalTimeMs)),
          ]),
          el('h2', { class: 'section-label', text: trainer.scoreLabel ?? 'Score' }),
          lineChart({
            points: history.map((entry) => ({ x: entry.puzzleDate, y: entry.score })),
            label: trainer.scoreLabel ?? 'Score',
          }),
          el('h2', { class: 'section-label', text: 'Accuracy' }),
          lineChart({
            points: history.map((entry) => ({ x: entry.puzzleDate, y: entry.accuracy })),
            label: 'Accuracy',
            suffix: '%',
          }),
          chartLegend(),
          topicBreakdown(progress.fullHistory(trainer.id)),
        ]);

  return el('section', {}, [
    el('button', { type: 'button', class: 'ghost back', text: '← Back', onClick: onBack }),
    el('h1', { text: 'Progress' }),
    el('div', { class: 'row-actions' }, [trainerPicker, variantPicker]),
    body,
  ]);
}

/** Topic hit rates across a trainer's whole history (FR-97). */
function topicBreakdown(allResults) {
  const topics = aggregateTopics(allResults).sort((a, b) => a.hitRate - b.hitRate);
  if (topics.length === 0) return null;

  return el('div', { class: 'topic-breakdown' }, [
    el('h2', { class: 'section-label', text: 'By topic, all levels' }),
    el(
      'ul',
      { class: 'topic-list' },
      topics.map((topic) =>
        el('li', { class: 'topic-row' }, [
          el('span', { class: 'topic-name', text: topic.label }),
          el('span', { class: 'topic-bar' }, [
            el('span', { class: 'topic-fill', style: `width: ${topic.hitRate}%;` }),
          ]),
          el('span', { class: 'topic-value', text: `${topic.hitRate}% (${topic.correct}/${topic.asked})` }),
        ]),
      ),
    ),
  ]);
}

/**
 * Language Learning gamemode screen inside Learning Path.
 * - Allows choosing BOTH "I speak" (`sourceLang`) and "I want to learn" (`targetLang`)
 *   across all 12 supported languages.
 * - A full path per language that starts from the very first words (no prior knowledge assumed).
 * - 5 lives a day (shared by every language pair); a wrong answer costs one.
 * - Future levels are NOT spoiled: only completed levels, the current active level,
 *   and a single mystery locked next level ("Level N+1 · Beat Level N to unlock") are shown.
 */
export function learningPathView({
  today,
  learningPath,
  user = null,
  preferences = null,
  adminUnlocked = false,
  onBackToModes = null,
  onSwitchSourceLanguage = null,
  onSwitchLanguage,
  onStartLesson,
  onToggleTheme = null,
  onToggleFavorite = null,
  onDismissMigrationNotice = null,
}) {
  const allLanguages = learningPath.getSupportedLanguages();
  const sourceLangId = learningPath.getSourceLanguageId();
  const activeLangId = learningPath.getActiveLanguageId();
  const course = learningPath.getCourse(activeLangId, sourceLangId);
  const prog = learningPath.getLanguageProgress(activeLangId);
  const access = learningPath.getLessonAccess('language-learning', activeLangId, null, today, adminUnlocked);
  const canPlayNewToday = access.canPlay;
  const nextLesson = learningPath.getNextLesson(activeLangId, sourceLangId);
  const allLessons = learningPath.getAllLessonsFlat(activeLangId, sourceLangId);
  const visibleNodes = learningPath.getVisibleLevels(activeLangId, sourceLangId, adminUnlocked);
  const completedCount = Object.keys(prog.completedLessons ?? {}).length;
  const progressPct = allLessons.length > 0 ? Math.round((completedCount / allLessons.length) * 100) : 0;
  const isThemeEnabled = learningPath.isModeThemeEnabled?.('language-learning') ?? true;
  const isFav = preferences ? preferences.isFavorite(user, 'language-learning') : false;

  const STEP_OFFSETS = ['offset-center', 'offset-left', 'offset-center', 'offset-right'];

  const sourceSelect = el(
    'select',
    {
      class: 'lp-lang-select',
      'aria-label': 'I speak (guide & translation language)',
      onChange: (event) => {
        if (onSwitchSourceLanguage) onSwitchSourceLanguage(event.target.value);
      },
    },
    allLanguages.map((lang) =>
      el('option', {
        value: lang.id,
        selected: lang.id === sourceLangId ? 'selected' : null,
        text: `${lang.flag} ${lang.name} (${lang.nativeName})`,
      }),
    ),
  );

  const targetSelect = el(
    'select',
    {
      class: 'lp-lang-select',
      'aria-label': 'I want to learn (target language)',
      onChange: (event) => {
        if (onSwitchLanguage) onSwitchLanguage(event.target.value);
      },
    },
    allLanguages
      .filter((lang) => lang.id !== sourceLangId)
      .map((lang) => {
        const langProg = learningPath.getLanguageProgress(lang.id);
        const langDone = Object.keys(langProg.completedLessons ?? {}).length;
        return el('option', {
          value: lang.id,
          selected: lang.id === activeLangId ? 'selected' : null,
          text: `${lang.flag} ${lang.name} (${lang.nativeName}) — ${langDone}/${allLessons.length} levels`,
        });
      }),
  );

  const banner = dailyBannerCopy({
    access,
    adminUnlocked,
    nextLesson,
    completedCount,
    totalLevels: allLessons.length,
    courseName: course.shortName,
  });

  return el(
    'section',
    {
      class: `learning-path-screen lp-mode-language-learning${isThemeEnabled ? ' is-themed lp-theme-flags' : ''}`,
      dataset: {
        sourceFlag: course.sourceLanguageFlag,
        targetFlag: course.flag,
      },
    },
    [
      // Top Navigation, Favorite & Theme Toggle Bar
      el('div', { class: 'lp-topbar-controls' }, [
        onBackToModes
          ? el('button', {
              type: 'button',
              class: 'ghost back',
              text: '← Back to Learning Path gamemodes',
              onClick: onBackToModes,
            })
          : el('span'),
        el('div', { class: 'lp-topbar-right' }, [
          onToggleFavorite
            ? el(
                'button',
                {
                  type: 'button',
                  class: `fav-toggle-btn${isFav ? ' is-favorited' : ''}`,
                  'aria-pressed': String(isFav),
                  title: isFav ? 'Remove Language Learning from favorites' : 'Favorite Language Learning (pins to top)',
                  'aria-label': isFav
                    ? 'Remove Language Learning from favorites'
                    : 'Favorite Language Learning',
                  onClick: () => onToggleFavorite('language-learning'),
                },
                [
                  el('span', {
                    class: 'reaction-icon',
                    'aria-hidden': 'true',
                    html: isFav ? REACTION_ICON_SVG.starFilled : REACTION_ICON_SVG.starOutline,
                  }),
                ],
              )
            : null,
          el(
            'button',
            {
              type: 'button',
              class: `lp-theme-toggle-btn${isThemeEnabled ? ' is-active' : ''}`,
              'aria-pressed': String(isThemeEnabled),
              title: 'Toggle World Flags background theme for Language Learning',
              onClick: () => {
                if (onToggleTheme) onToggleTheme('language-learning');
                else learningPath.toggleModeTheme?.('language-learning');
              },
            },
            [
              el('span', { class: 'lp-theme-toggle-icon', 'aria-hidden': 'true', text: '🏳️' }),
              el('span', {
                text: `Flags Theme: ${isThemeEnabled ? 'ON' : 'OFF'}`,
              }),
            ],
          ),
        ]),
      ]),

      // Atmospheric Flags Backdrop when theme is enabled
      isThemeEnabled
        ? el('div', { class: 'lp-theme-backdrop lp-flags-backdrop', 'aria-hidden': 'true' }, [
            el(
              'div',
              { class: 'lp-flags-mosaic' },
              Array.from({ length: 24 }, (_, i) => {
                const l = allLanguages[i % allLanguages.length];
                return el('span', {
                  class: `lp-mosaic-flag${l.id === activeLangId || l.id === sourceLangId ? ' is-featured' : ''}`,
                  html: buildCountryFlagSvg(l.id),
                });
              }),
            ),
          ])
        : null,

      // Active Theme Banner
      isThemeEnabled
        ? el('div', { class: 'lp-theme-atmosphere-bar lp-atmosphere-flags' }, [
            el('div', { class: 'lp-atmosphere-left' }, [
              el('span', { class: 'lp-atmosphere-badge', text: '🏳️ World Flags Theme' }),
              el('strong', {
                text: `${course.sourceLanguageName} (${course.sourceLanguageNativeName}) → ${course.shortName} (${course.nativeName})`,
              }),
            ]),
            el(
              'div',
              { class: 'lp-atmosphere-flags-strip', 'aria-hidden': 'true' },
              allLanguages.map((lang) =>
                el('span', {
                  class: `lp-strip-flag${lang.id === activeLangId ? ' is-target' : lang.id === sourceLangId ? ' is-source' : ''}`,
                  title: `${lang.name} (${lang.nativeName})`,
                  html: buildCountryFlagSvg(lang.id),
                }),
              ),
            ),
          ])
        : null,

      // Top Hero & Dual Language Selector ("I speak" -> "I want to learn")
      el('div', { class: 'lp-hero' }, [
        el('div', { class: 'lp-hero-text' }, [
          el('span', { class: 'hero-eyebrow', text: 'Learning Path · Gamemode' }),
          el('h1', { class: 'hero-title', text: 'Language Learning' }),
          el('p', {
            class: 'hero-subtitle',
            text: `${course.sourceLanguageFlag} ${course.sourceLanguageName} → ${course.flag} ${course.shortName} · Beat your current level to unlock the next level!`,
          }),
        ]),

        el('div', { class: 'lp-pair-picker-panel' }, [
          el('div', { class: 'lp-picker-field' }, [
            el('label', { class: 'lp-picker-label', text: '🗣️ I speak (Guide Language)' }),
            sourceSelect,
          ]),
          el('div', { class: 'lp-picker-arrow', 'aria-hidden': 'true', text: '→' }),
          el('div', { class: 'lp-picker-field' }, [
            el('label', { class: 'lp-picker-label', text: '🎯 I want to learn' }),
            targetSelect,
          ]),
        ]),
      ]),

    migrationNoticeBanner(learningPath.getMigrationNotice?.() ?? null, onDismissMigrationNotice, access.lives.max),

    // Quick flag pills for switching target language
    el(
      'div',
      { class: 'lp-target-pills', role: 'group', 'aria-label': 'Quick switch target language' },
      allLanguages
        .filter((lang) => lang.id !== sourceLangId)
        .map((lang) => {
          const isCurrent = lang.id === activeLangId;
          const langProg = learningPath.getLanguageProgress(lang.id);
          const langCompleted = Object.keys(langProg.completedLessons ?? {}).length;
          return el(
            'button',
            {
              type: 'button',
              class: `lp-target-pill${isCurrent ? ' is-active' : ''}`,
              'aria-pressed': isCurrent ? 'true' : 'false',
              onClick: () => onSwitchLanguage(lang.id),
            },
            [
              el('span', { text: `${lang.flag} ${lang.name}` }),
              el('span', {
                class: 'lp-target-pill-meta',
                text: `Lv.${Math.min(allLessons.length, langCompleted + 1)}`,
              }),
            ],
          );
        }),
    ),

    // Stats Bar (Streak, XP, Levels Unlocked, Hearts & Time)
    el('div', { class: 'lp-stats-bar' }, [
      el('div', { class: 'lp-stat-pill' }, [
        el('span', { class: 'lp-stat-icon', 'aria-hidden': 'true', text: '🔥' }),
        el('div', {}, [
          el('strong', { text: `${prog.streak || 0} day${prog.streak === 1 ? '' : 's'}` }),
          el('span', { class: 'muted small', text: 'Daily Streak' }),
        ]),
      ]),
      el('div', { class: 'lp-stat-pill' }, [
        el('span', { class: 'lp-stat-icon', 'aria-hidden': 'true', text: '⚡' }),
        el('div', {}, [
          el('strong', { text: `${prog.xp || 0} XP` }),
          el('span', { class: 'muted small', text: `${course.shortName} XP` }),
        ]),
      ]),
      el('div', { class: 'lp-stat-pill' }, [
        el('span', { class: 'lp-stat-icon', 'aria-hidden': 'true', text: '👑' }),
        el('div', {}, [
          el('strong', { text: `Level ${Math.min(allLessons.length, completedCount + 1)} / ${allLessons.length}` }),
          el('span', { class: 'muted small', text: `${completedCount} beaten` }),
        ]),
      ]),
      buildLivesPill(access, adminUnlocked),
    ]),

    // Today's Call-to-Action Banner
    el('div', { class: `lp-daily-banner${banner.ready ? ' is-ready' : ' is-done'}` }, [
      el('div', { class: 'lp-daily-banner-info' }, [
        el('div', { class: 'lp-daily-badges' }, [
          el('span', {
            class: `badge ${banner.ready ? 'badge-accent' : 'badge-done'}`,
            text: banner.badge,
          }),
          el('span', {
            class: 'badge',
            text: `Guide in ${course.sourceLanguageFlag} ${course.sourceLanguageName}`,
          }),
        ]),
        el('h2', { class: 'lp-daily-title', text: banner.title }),
        el('p', { class: 'muted small', text: banner.text }),
      ]),
      canPlayNewToday && nextLesson
        ? el('button', {
            type: 'button',
            class: 'primary lp-start-cta',
            text: `Start Level ${nextLesson.levelNumber} (+${nextLesson.xpReward} XP) →`,
            onClick: () => onStartLesson(activeLangId, nextLesson.id),
          })
        : null,
    ]),

    // Main Two-Column Layout: Progressive Levels on Left + Mastered Vocabulary on Right
    el('div', { class: 'lp-main-grid' }, [
      el('div', { class: 'lp-units-column' }, [
        el('article', { class: 'lp-unit-card' }, [
          el('header', { class: 'lp-unit-header' }, [
            el('div', { class: 'lp-unit-header-top' }, [
              el('div', {}, [
                el('span', {
                  class: 'lp-unit-badge',
                  text: `${course.flag} ${course.shortName.toUpperCase()} PATH · ${allLessons.length} LEVELS TOTAL`,
                }),
                el('h2', {
                  class: 'lp-unit-title',
                  text: `Your ${course.shortName} Progression (Guided in ${course.sourceLanguageName})`,
                }),
                el('p', {
                  class: 'muted small',
                  text: 'Future levels remain hidden until you beat your current level.',
                }),
              ]),
              el('div', { class: 'lp-unit-progress-summary' }, [
                el('strong', { text: `${progressPct}%` }),
                el('span', { class: 'muted small', text: `${completedCount}/${allLessons.length} levels` }),
              ]),
            ]),
            el('div', { class: 'lp-course-progress-bar', 'aria-hidden': 'true' }, [
              el('div', { class: 'lp-course-progress-fill', style: `width: ${progressPct}%;` }),
            ]),
          ]),
          el(
            'div',
            { class: 'lp-stepping-stones', role: 'list' },
            visibleNodes.map((node, idx) => {
              const offsetClass = STEP_OFFSETS[idx % STEP_OFFSETS.length];

              if (node.kind === 'mystery-next') {
                return el(
                  'div',
                  {
                    class: `lp-node-row ${offsetClass}`,
                    role: 'listitem',
                  },
                  [
                    el(
                      'button',
                      {
                        type: 'button',
                        class: 'lp-stone-btn is-locked',
                        disabled: 'disabled',
                        'aria-label': node.unlockLabel,
                      },
                      [
                        el('span', {
                          class: 'lp-stone-icon',
                          'aria-hidden': 'true',
                          text: '🔒',
                        }),
                      ],
                    ),
                    el('div', { class: 'lp-stone-card lp-stone-card-mystery' }, [
                      el('div', { class: 'lp-stone-card-top' }, [
                        el('strong', {
                          class: 'lp-stone-title',
                          text: `Level ${node.levelNumber} · ???`,
                        }),
                        el('span', { class: 'badge', text: 'Locked' }),
                      ]),
                      el('p', {
                        class: 'muted small lp-stone-sub',
                        text: node.unlockLabel,
                      }),
                      node.remainingAfterThis > 0
                        ? el('span', {
                            class: 'muted small',
                            text: `+ ${node.remainingAfterThis} more hidden level${node.remainingAfterThis === 1 ? '' : 's'} beyond Level ${node.levelNumber}`,
                          })
                        : null,
                    ]),
                  ],
                );
              }

              const { lesson, status, record } = node;
              const canPlayThisNode =
                status === 'completed' || (status === 'current' && canPlayNewToday);

              return el(
                'div',
                {
                  class: `lp-node-row ${offsetClass}`,
                  role: 'listitem',
                },
                [
                  el(
                    'button',
                    {
                      type: 'button',
                      class: `lp-stone-btn is-${status}${!canPlayThisNode ? ' is-cooldown' : ''}`,
                      disabled: !canPlayThisNode ? 'disabled' : null,
                      'aria-label': `${lesson.title} (${status})${record ? ` — Best accuracy ${record.bestAccuracy}%` : ''}`,
                      onClick: () => {
                        if (canPlayThisNode) onStartLesson(activeLangId, lesson.id);
                      },
                    },
                    [
                      el('span', {
                        class: 'lp-stone-icon',
                        'aria-hidden': 'true',
                        text: status === 'completed' ? '✓' : '★',
                      }),
                    ],
                  ),
                  el('div', { class: 'lp-stone-card' }, [
                    el('div', { class: 'lp-stone-card-top' }, [
                      el('strong', { class: 'lp-stone-title', text: lesson.title }),
                      record
                        ? el('span', {
                            class: 'badge badge-done',
                            text: `✓ Completed · ${record.bestAccuracy}%`,
                          })
                        : el('span', { class: 'badge badge-accent', text: 'Current Level' }),
                    ]),
                    el('p', {
                      class: 'muted small lp-stone-sub',
                      text:
                        status === 'completed'
                          ? lesson.subtitle
                          : `${lesson.targetTitle ?? lesson.shortTitle ?? lesson.subtitle} — Beat Level ${lesson.levelNumber} to unlock Level ${Math.min(allLessons.length, lesson.levelNumber + 1)}!`,
                    }),
                    canPlayThisNode
                      ? el('button', {
                          type: 'button',
                          class: status === 'current' ? 'primary small' : 'ghost small',
                          text:
                            status === 'completed'
                              ? `Practice Level ${lesson.levelNumber} Again (+${lesson.xpReward} XP)`
                              : `Start Level ${lesson.levelNumber} (+${lesson.xpReward} XP)`,
                          onClick: () => onStartLesson(activeLangId, lesson.id),
                        })
                      : el('span', {
                          class: 'muted small',
                          text: lockedUntilTomorrowText(access),
                        }),
                  ]),
                ],
              );
            }),
          ),
        ]),
      ]),

      // Sidebar: Mastered Vocabulary & How It Works
      el('aside', { class: 'lp-sidebar' }, [
        el('div', { class: 'lp-side-card' }, [
          el('h3', { class: 'section-label', text: 'How Language Learning Works' }),
          el('ul', { class: 'lp-rules-list muted small' }, [
            el('li', {
              text: `🗣️ Guide language: all prompts, hints, and translations are shown in ${course.sourceLanguageName} (${course.sourceLanguageNativeName}).`,
            }),
            el('li', {
              text: '🌱 Level 1 assumes you know no words at all: each level shows the new words first, then you practice them.',
            }),
            el('li', {
              text: `🔓 Beat your current level to reveal and unlock the next level (${allLessons.length} levels per language).`,
            }),
            el('li', {
              text: '🌅 1 new level per day per language — and you can replay completed levels anytime for free practice.',
            }),
            el('li', {
              text: `❤️ ${access.lives.max} lives a day, shared by all your language pairs. A wrong answer costs one life and the step comes back. Out of lives? You redo the level tomorrow.`,
            }),
          ]),
        ]),

        el('div', { class: 'lp-side-card' }, [
          el('h3', {
            class: 'section-label',
            text: `Unlocked ${course.shortName} Expressions (${(prog.masteredWords ?? []).length})`,
          }),
          (prog.masteredWords ?? []).length === 0
            ? el('p', {
                class: 'muted small',
                text: `Beat Level 1 in ${course.shortName} to unlock your first expressions here.`,
              })
            : el(
                'ul',
                { class: 'lp-vocab-list' },
                (prog.masteredWords ?? []).map((item) =>
                  el('li', { class: 'lp-vocab-item' }, [
                    el('strong', { text: item.target }),
                    el('span', { class: 'muted small', text: item.translation }),
                  ]),
                ),
              ),
        ]),
      ]),
    ]),
  ]);
}

/** Era palettes for the World History theme: [bg1, bg2, accent, icon, atmosphere label]. */
const HISTORY_ERA_PALETTES = Object.freeze({
  'cave-fire': ['#0c1222', '#1e293b', '#38bdf8', '🏔️', 'Ice Age Stars, Cave Art & Campfire'],
  'fertile-crescent': ['#052e16', '#15803d', '#fde047', '🌾', 'Lush River Valleys & First Wheat Fields'],
  'neolithic-wheat': ['#052e16', '#15803d', '#fde047', '🌾', 'Neolithic Farming Villages'],
  'neolithic-hearth': ['#052e16', '#15803d', '#fde047', '🏺', 'Early Pottery & Village Hearths'],
  'ziggurat': ['#172554', '#0284c7', '#fcd34d', '🏛️', 'Mesopotamian Ziggurats & Tigris-Euphrates'],
  'ziggurat-nile': ['#172554', '#0284c7', '#fcd34d', '🏺', 'Cradles of River Civilization'],
  'river-civilizations': ['#0c4a6e', '#0284c7', '#fde047', '⛵', 'Ancient River Harbors & Irrigation'],
  'pyramids-nile': ['#1e1b4b', '#1d4ed8', '#fbbf24', '🔺', 'Giza Pyramids & Starry Nile Delta'],
  'indus-china': ['#064e3b', '#0d9488', '#fde047', '🏯', 'Mohenjo-daro & Shang Bronze Vessels'],
  'indus-bronze': ['#064e3b', '#0d9488', '#fde047', '🛞', 'Bronze Age Trade & Citadels'],
  'iron-script': ['#1e1b4b', '#4338ca', '#e0e7ff', '📜', 'Phoenician Ships & Alphabetic Scrolls'],
  'parthenon': ['#0c4a6e', '#0284c7', '#f8fafc', '🏛️', 'Classical Athens & The Acropolis'],
  'athens-parthenon': ['#0c4a6e', '#0284c7', '#f8fafc', '🏛️', 'Classical Greece & Philosophy'],
  'ancient-greece': ['#0c4a6e', '#0369a1', '#bae6fd', '🏛️', 'Aegean Palaces & Maritime Greece'],
  'colosseum-aqueduct': ['#450a0a', '#991b1b', '#fde047', '🦅', 'Roman Colosseum & Stone Aqueducts'],
  'roman-aqueduct': ['#450a0a', '#991b1b', '#fde047', '🦅', 'Imperial Rome & Aqueduct Arches'],
  'pax-romana': ['#450a0a', '#b91c1c', '#fcd34d', '🏛️', 'Pax Romana & Mediterranean Roads'],
  'persian-crossroads': ['#1e1b4b', '#4f46e5', '#fde047', '👑', 'Persepolis & Royal Road Caravans'],
  'silk-road': ['#2e1065', '#6d28d9', '#fde047', '🐪', 'Silk Road Oases & Mountain Caravans'],
  'silk-road-caravan': ['#2e1065', '#6d28d9', '#fde047', '🐪', 'Trans-Eurasian Silk Road Trade'],
  'astrolabe-baghdad': ['#022c22', '#059669', '#fde047', '🔭', 'House of Wisdom, Domes & Star Charts'],
  'islamic-golden-age': ['#022c22', '#059669', '#fde047', '🕌', 'Scholars, Optics & Star Observatories'],
  'viking-longship': ['#090d16', '#0f766e', '#6ee7b7', '⛵', 'Northern Lights, Fjords & Viking Longships'],
  'viking-castle': ['#0f172a', '#334155', '#93c5fd', '🏰', 'Medieval Stone Castles & Cathedrals'],
  'americas-mali': ['#064e3b', '#16a34a', '#fde047', '👑', 'Tenochtitlan Temples & Timbuktu Towers'],
  'americas-pyramid': ['#064e3b', '#15803d', '#fde047', '🌽', 'Maya & Aztec Step Pyramids'],
  'americas-precolumbian': ['#064e3b', '#0d9488', '#fde047', '🗿', 'Andean Peaks & Mesoamerican Monuments'],
  'africa-caravan': ['#1e1b4b', '#4338ca', '#fcd34d', '👑', 'Great Zimbabwe & Trans-Saharan Gold Routes'],
  'east-asia-pagoda': ['#3b0764', '#be123c', '#fde047', '🏮', 'Imperial Pagodas & Blossom Mountains'],
  'east-asian-print': ['#1e293b', '#0f766e', '#99f6e4', '📜', 'Song/Tang Pagodas & Woodblock Printing'],
  'indian-ocean-monsoon': ['#0c4a6e', '#0284c7', '#fde047', '⛵', 'Indian Ocean Monsoon Dhows & Spice Ports'],
  'printing-press': ['#1e1b4b', '#6d28d9', '#fef08a', '📖', 'Renaissance Domes & Gutenberg Press'],
  'gutenberg-press': ['#1e1b4b', '#6d28d9', '#fef08a', '📖', 'Renaissance & Printing Revolution'],
  'renaissance-press': ['#1e1b4b', '#6d28d9', '#fef08a', '🎨', 'Florentine Domes & Movable Type'],
  'renaissance-Dome': ['#1e1b4b', '#6d28d9', '#fef08a', '🏛️', 'Brunelleschi’s Dome & Renaissance Art'],
  'colombian-ships': ['#082f49', '#0369a1', '#bae6fd', '🧭', 'Ocean Caravels & Compass Navigation'],
  'caravel-compass': ['#082f49', '#0369a1', '#bae6fd', '🧭', 'Age of Oceanic Exploration'],
  'telescope-orbit': ['#090d16', '#312e81', '#fde047', '🔭', 'Galileo’s Telescope & Planetary Orbits'],
  'newton-prism': ['#090d16', '#312e81', '#fde047', '🔬', 'Newton’s Prism & Celestial Mechanics'],
  'scientific-observatory': ['#090d16', '#1e3a8a', '#93c5fd', '🔭', 'Observatory Domes & Scientific Instruments'],
  'enlightenment-quill': ['#172554', '#1d4ed8', '#fef08a', '🗽', 'Enlightenment Salons & Constitutional Liberty'],
  'enlightenment-salon': ['#172554', '#1d4ed8', '#fef08a', '📜', 'Age of Reason & Democratic Charters'],
  'enlightenment-liberty': ['#172554', '#1d4ed8', '#fef08a', '🗽', 'Age of Enlightenment & Revolutions'],
  'steam-locomotive': ['#0f172a', '#334155', '#38bdf8', '🚂', 'Iron Bridges, Steam Locomotives & Railways'],
  'industrial-steam': ['#0f172a', '#334155', '#38bdf8', '⚙️', 'Steam Engines, Mills & Iron Viaducts'],
  'lightbulb-telegraph': ['#090d16', '#1e3a8a', '#fde047', '💡', 'Electric City Skylines & Telegraph Lines'],
  'biplane-poppy': ['#1e293b', '#475569', '#f43f5e', '✈️', 'Biplanes, Searchlights & Flanders Poppies'],
  'trench-biplane': ['#1e293b', '#475569', '#f43f5e', '✈️', 'Early 20th Century Aviation & Conflict'],
  'trench-warfare': ['#1e293b', '#475569', '#f43f5e', '✈️', 'World War Era'],
  'radar-globe': ['#082f49', '#0284c7', '#7dd3fc', '🌐', 'Radar Domes & Global United Nations'],
  'radar-un': ['#082f49', '#0284c7', '#7dd3fc', '🌐', 'United Nations & Post-War Reconstruction'],
  'united-nations-hall': ['#082f49', '#0284c7', '#7dd3fc', '🕊️', 'International Law & Global Diplomacy'],
  'apollo-moon': ['#030712', '#1e1b4b', '#38bdf8', '🚀', 'Saturn V Launch, Moon Lander & Earthrise'],
  'space-apollo': ['#030712', '#1e1b4b', '#38bdf8', '🌕', 'Orbital Satellites & Deep Space Probes'],
  'berlin-web': ['#042f2e', '#0f766e', '#2dd4bf', '🌐', 'Open Berlin Gate & Global Fiber-Optic Web'],
  'digital-web': ['#042f2e', '#0f766e', '#2dd4bf', '💻', 'Submarine Cables & The World Wide Web'],
  'medicine-helix': ['#022c22', '#0d9488', '#5eead4', '🧬', 'DNA Double Helix & Modern Medicine'],
  'pasteur-lab': ['#022c22', '#0d9488', '#5eead4', '🔬', 'Microbiology, Vaccines & Laboratory Science'],
  'cosmic-dawn': ['#030712', '#311042', '#c084fc', '🌌', 'Spiral Galaxies, Nebulae & Cosmic Dawn'],
  'ai-future-earth': ['#022c22', '#059669', '#34d399', '🤖', 'Wind Turbines, Solar Grids & AI Networks'],
});

function getHistoryEraVisualMeta(lesson) {
  const visualType = lesson?.visualType ?? 'cave-fire';
  const [bg1, bg2, accent, icon, atmosphereLabel] = HISTORY_ERA_PALETTES[visualType] ?? [
    '#0f172a',
    '#2563eb',
    '#93c5fd',
    '🌍',
    'World History',
  ];
  return {
    visualType,
    bg1,
    bg2,
    accent,
    icon,
    atmosphereLabel,
    eraSpan: lesson?.eraSpan ?? '300,000 BCE',
    eraTitle: lesson?.shortTitle ?? lesson?.title ?? 'The Dawn of Humanity',
    levelNumber: lesson?.levelNumber ?? 1,
  };
}

/**
 * Mode progression screen for `world-history`, `chess-tactics`, `code-logic` and `morse-code`.
 * Includes:
 * - Language switcher for `code-logic` (Python, JS, HTML & CSS, C#, Java, C++)
 * - "Download VS Code & Starter Tasks" interactive drawer for `code-logic` (unlocked at Level 5+ or Admin Mode)
 * - Morse reference chart + sound/speed settings for `morse-code` (its own sound session)
 * - Stepping-stone progression with unspoiled future levels
 * - Daily lives (5 a day per gamemode) and the "out of lives, back tomorrow" state
 * - Mastered concepts / era notes / tactical motifs sidebar
 */
export function learningPathModeView({
  modeId,
  today,
  learningPath,
  user = null,
  preferences = null,
  adminUnlocked = false,
  onBackToModes = null,
  onSwitchCodeLanguage = null,
  onStartModeLesson,
  onToggleTheme = null,
  onToggleFavorite = null,
  onDismissMigrationNotice = null,
}) {
  const activeCodeLangId = learningPath.getActiveCodeLanguageId?.() ?? 'python';
  const trackId = modeId === 'code-logic' ? activeCodeLangId : null;
  const course = learningPath.getModeCourse(modeId, trackId);
  const prog = learningPath.getModeTrackProgress(modeId, trackId);
  const access = learningPath.getLessonAccess(modeId, trackId, null, today, adminUnlocked);
  const canPlayNewToday = access.canPlay;
  const nextLesson = learningPath.getModeNextLesson(modeId, trackId);
  const allLessons = course.lessons ?? [];
  const visibleNodes = learningPath.getModeVisibleLevels(modeId, trackId, adminUnlocked);
  const completedCount = Object.keys(prog.completedLessons ?? {}).length;
  const progressPct = allLessons.length > 0 ? Math.round((completedCount / allLessons.length) * 100) : 0;
  const isThemeEnabled = learningPath.isModeThemeEnabled?.(modeId) ?? true;
  const isFav = preferences ? preferences.isFavorite(user, modeId) : false;

  const STEP_OFFSETS = ['offset-center', 'offset-left', 'offset-center', 'offset-right'];

  const isCodeMode = modeId === 'code-logic';
  const isChessMode = modeId === 'chess-tactics';
  const isHistoryMode = modeId === 'world-history';
  const isMorseMode = modeId === 'morse-code';

  const banner = dailyBannerCopy({
    access,
    adminUnlocked,
    nextLesson,
    completedCount,
    totalLevels: allLessons.length,
    courseName: course.shortName,
  });

  const morseSession = isMorseMode ? createMorseSession({ learningPath }) : null;

  const currentEraLesson = isHistoryMode
    ? nextLesson ?? allLessons[allLessons.length - 1] ?? allLessons[0]
    : null;
  const eraMeta = isHistoryMode ? getHistoryEraVisualMeta(currentEraLesson) : null;

  const codeLanguages = isCodeMode ? learningPath.getSupportedCodeLanguages() : [];

  const codeSelect = isCodeMode
    ? el(
        'select',
        {
          class: 'lp-lang-select',
          'aria-label': 'Choose programming language to learn',
          onChange: (event) => {
            if (onSwitchCodeLanguage) onSwitchCodeLanguage(event.target.value);
          },
        },
        codeLanguages.map((lang) => {
          const langProg = learningPath.getModeTrackProgress('code-logic', lang.id);
          const langDone = Object.keys(langProg.completedLessons ?? {}).length;
          return el('option', {
            value: lang.id,
            selected: lang.id === activeCodeLangId ? 'selected' : null,
            text: `${lang.icon} ${lang.name} (${lang.fileExt}) — ${langDone}/${allLessons.length} levels`,
          });
        }),
      )
    : null;

  const vscodeUnlocked = isCodeMode && (completedCount >= 4 || adminUnlocked);

  const themeClass = isThemeEnabled
    ? isChessMode
      ? ' is-themed lp-theme-chess'
      : isCodeMode
        ? ' is-themed lp-theme-vscode'
        : isHistoryMode
          ? ' is-themed lp-theme-era'
          : isMorseMode
            ? ' is-themed lp-theme-morse'
            : ''
    : '';

  const themeButtonLabel = isChessMode
    ? `♟️ Chessboard Theme: ${isThemeEnabled ? 'ON' : 'OFF'}`
    : isCodeMode
      ? `⌨️ Command Window Theme: ${isThemeEnabled ? 'ON' : 'OFF'}`
      : isMorseMode
        ? `📡 Signal Lamp Theme: ${isThemeEnabled ? 'ON' : 'OFF'}`
        : `🏛️ Current Era Theme: ${isThemeEnabled ? 'ON' : 'OFF'}`;

  const sectionStyle =
    isHistoryMode && isThemeEnabled && eraMeta
      ? `--era-bg-1: ${eraMeta.bg1}; --era-bg-2: ${eraMeta.bg2}; --era-accent: ${eraMeta.accent};`
      : null;

  return el(
    'section',
    {
      class: `learning-path-screen lp-mode-${modeId}${themeClass}`,
      style: sectionStyle,
    },
    [
      // Top Navigation, Favorite & Theme Toggle Bar
      el('div', { class: 'lp-topbar-controls' }, [
        onBackToModes
          ? el('button', {
              type: 'button',
              class: 'ghost back',
              text: '← Back to Learning Path gamemodes',
              onClick: onBackToModes,
            })
          : el('span'),
        el('div', { class: 'lp-topbar-right' }, [
          onToggleFavorite
            ? el(
                'button',
                {
                  type: 'button',
                  class: `fav-toggle-btn${isFav ? ' is-favorited' : ''}`,
                  'aria-pressed': String(isFav),
                  title: isFav ? `Remove ${course.name} from favorites` : `Favorite ${course.name} (pins to top)`,
                  'aria-label': isFav
                    ? `Remove ${course.name} from favorites`
                    : `Favorite ${course.name}`,
                  onClick: () => onToggleFavorite(modeId),
                },
                [
                  el('span', {
                    class: 'reaction-icon',
                    'aria-hidden': 'true',
                    html: isFav ? REACTION_ICON_SVG.starFilled : REACTION_ICON_SVG.starOutline,
                  }),
                ],
              )
            : null,
          el(
            'button',
            {
              type: 'button',
              class: `lp-theme-toggle-btn${isThemeEnabled ? ' is-active' : ''}`,
              'aria-pressed': String(isThemeEnabled),
              title: `Toggle immersive background theme for ${course.name}`,
              onClick: () => {
                if (onToggleTheme) onToggleTheme(modeId);
                else learningPath.toggleModeTheme?.(modeId);
              },
            },
            [el('span', { text: themeButtonLabel })],
          ),
        ]),
      ]),

      // Mode-Specific Atmospheric Backdrop when Theme is Enabled
      isThemeEnabled && isChessMode
        ? el('div', { class: 'lp-theme-backdrop lp-chess-backdrop', 'aria-hidden': 'true' }, [
            el('span', { class: 'lp-chess-watermark lp-chess-wm-1', text: '♞' }),
            el('span', { class: 'lp-chess-watermark lp-chess-wm-2', text: '♛' }),
            el('span', { class: 'lp-chess-watermark lp-chess-wm-3', text: '♜' }),
            el('span', { class: 'lp-chess-watermark lp-chess-wm-4', text: '♚' }),
          ])
        : null,

      // Mode-Specific Top Chrome / Live Atmosphere Banner when Theme is Enabled
      isThemeEnabled && isCodeMode
        ? el('div', { class: 'lp-cmd-window-bar', 'aria-label': 'Command Prompt Header' }, [
            el('div', { class: 'lp-cmd-title-left' }, [
              el('span', { class: 'lp-cmd-icon', 'aria-hidden': 'true', text: 'C:\\>' }),
              el('strong', {
                text: `Administrator: Command Prompt — ${course.runCmd}`,
              }),
            ]),
            el('div', { class: 'lp-cmd-win-controls', 'aria-hidden': 'true' }, [
              el('span', { class: 'lp-cmd-ctrl', text: '─' }),
              el('span', { class: 'lp-cmd-ctrl', text: '□' }),
              el('span', { class: 'lp-cmd-ctrl is-close', text: '✕' }),
            ]),
          ])
        : null,

      isThemeEnabled && isCodeMode
        ? el('div', { class: 'lp-cmd-shell-output', 'aria-hidden': 'true' }, [
            el('div', {
              class: 'lp-cmd-line is-muted',
              text: 'Microsoft Windows [Version 10.0.22631.4317] · LearningHub Command Shell',
            }),
            el('div', { class: 'lp-cmd-line' }, [
              el('span', {
                class: 'lp-cmd-prompt-path',
                text: `C:\\Users\\Developer\\LearningHub\\${course.id}> `,
              }),
              el('span', {
                class: 'lp-cmd-typed',
                text: `${course.runCmd} --level=${Math.min(allLessons.length, completedCount + 1)}`,
              }),
              el('span', { class: 'lp-cmd-cursor', text: '█' }),
            ]),
          ])
        : null,

      isThemeEnabled && isHistoryMode && eraMeta
        ? el('div', { class: 'lp-theme-atmosphere-bar lp-atmosphere-era' }, [
            el('div', { class: 'lp-atmosphere-left' }, [
              el('span', {
                class: 'lp-atmosphere-badge',
                text: `${eraMeta.icon} Era Theme · Level ${eraMeta.levelNumber} of ${allLessons.length}`,
              }),
              el('strong', {
                text: `${eraMeta.eraSpan} — ${eraMeta.eraTitle} (${eraMeta.atmosphereLabel})`,
              }),
            ]),
          ])
        : null,

      isThemeEnabled && isChessMode
        ? el('div', { class: 'lp-theme-atmosphere-bar lp-atmosphere-chess' }, [
            el('div', { class: 'lp-atmosphere-left' }, [
              el('span', { class: 'lp-atmosphere-badge', text: '♟️ Grandmaster Chessboard Theme' }),
              el('strong', {
                text: `Active Motif: ${nextLesson?.shortTitle ?? 'Tactical Mastery'} · Level ${nextLesson?.levelNumber ?? allLessons.length} of ${allLessons.length}`,
              }),
            ]),
            el('span', {
              class: 'lp-chess-pieces-strip',
              'aria-hidden': 'true',
              text: '♔ ♕ ♖ ♗ ♘ ♙ vs ♚ ♛ ♜ ♝ ♞ ♟',
            }),
          ])
        : null,

      isThemeEnabled && isMorseMode
        ? el('div', { class: 'lp-theme-atmosphere-bar lp-atmosphere-morse' }, [
            el('div', { class: 'lp-atmosphere-left' }, [
              el('span', { class: 'lp-atmosphere-badge', text: '📡 Signal Lamp Theme' }),
              el('strong', {
                text: `Now learning: ${nextLesson?.shortTitle ?? 'Morse Code'} · Level ${nextLesson?.levelNumber ?? allLessons.length} of ${allLessons.length}`,
              }),
            ]),
            el('span', {
              class: 'lp-morse-strip',
              'aria-hidden': 'true',
              text: '▬▬ ▬▬▬ •▬• ••• •',
            }),
          ])
        : null,

      // Hero Banner
      el('div', { class: 'lp-hero' }, [
      el('div', { class: 'lp-hero-text' }, [
        el('span', { class: 'hero-eyebrow', text: 'Learning Path · Gamemode' }),
        el('h1', { class: 'hero-title', text: course.name }),
        el('p', {
          class: 'hero-subtitle',
          text: course.tagline,
        }),
      ]),

      isCodeMode
        ? el('div', { class: 'lp-pair-picker-panel' }, [
            el('div', { class: 'lp-picker-field' }, [
              el('label', { class: 'lp-picker-label', text: '💻 Choose Language to Learn' }),
              codeSelect,
            ]),
          ])
        : null,
    ]),

    // Quick switch pills for Code & Logic languages
    isCodeMode
      ? el(
          'div',
          { class: 'lp-target-pills', role: 'group', 'aria-label': 'Switch programming language' },
          codeLanguages.map((lang) => {
            const isCurrent = lang.id === activeCodeLangId;
            const langProg = learningPath.getModeTrackProgress('code-logic', lang.id);
            const langCompleted = Object.keys(langProg.completedLessons ?? {}).length;
            return el(
              'button',
              {
                type: 'button',
                class: `lp-target-pill${isCurrent ? ' is-active' : ''}`,
                'aria-pressed': isCurrent ? 'true' : 'false',
                onClick: () => onSwitchCodeLanguage && onSwitchCodeLanguage(lang.id),
              },
              [
                el('span', { text: `${lang.icon} ${lang.name}` }),
                el('span', {
                  class: 'lp-target-pill-meta',
                  text: `Lv.${Math.min(allLessons.length, langCompleted + 1)}`,
                }),
              ],
            );
          }),
        )
      : null,

    migrationNoticeBanner(learningPath.getMigrationNotice?.() ?? null, onDismissMigrationNotice, access.lives.max),

    // Stats Bar
    el('div', { class: 'lp-stats-bar' }, [
      el('div', { class: 'lp-stat-pill' }, [
        el('span', { class: 'lp-stat-icon', 'aria-hidden': 'true', text: '🔥' }),
        el('div', {}, [
          el('strong', { text: `${prog.streak || 0} day${prog.streak === 1 ? '' : 's'}` }),
          el('span', { class: 'muted small', text: 'Daily Streak' }),
        ]),
      ]),
      el('div', { class: 'lp-stat-pill' }, [
        el('span', { class: 'lp-stat-icon', 'aria-hidden': 'true', text: '⚡' }),
        el('div', {}, [
          el('strong', { text: `${prog.xp || 0} XP` }),
          el('span', { class: 'muted small', text: `${course.shortName} XP` }),
        ]),
      ]),
      el('div', { class: 'lp-stat-pill' }, [
        el('span', { class: 'lp-stat-icon', 'aria-hidden': 'true', text: '👑' }),
        el('div', {}, [
          el('strong', {
            text: `Level ${Math.min(allLessons.length, completedCount + 1)} / ${allLessons.length}`,
          }),
          el('span', { class: 'muted small', text: `${completedCount} beaten` }),
        ]),
      ]),
      buildLivesPill(access, adminUnlocked),
    ]),

    // Daily CTA Banner
    el('div', { class: `lp-daily-banner${banner.ready ? ' is-ready' : ' is-done'}` }, [
      el('div', { class: 'lp-daily-banner-info' }, [
        el('div', { class: 'lp-daily-badges' }, [
          el('span', {
            class: `badge ${banner.ready ? 'badge-accent' : 'badge-done'}`,
            text: banner.badge,
          }),
          el('span', {
            class: 'badge',
            text: `${course.flag} ${course.nativeName}`,
          }),
        ]),
        el('h2', { class: 'lp-daily-title', text: banner.title }),
        el('p', { class: 'muted small', text: banner.text }),
      ]),
      canPlayNewToday && nextLesson
        ? el('button', {
            type: 'button',
            class: 'primary lp-start-cta',
            text: `Start Level ${nextLesson.levelNumber} (+${nextLesson.xpReward} XP) →`,
            onClick: () => onStartModeLesson(modeId, trackId, nextLesson.id),
          })
        : null,
    ]),

    // Main Grid: Progressive Levels on Left + Mode Sidebar (including VS Code Starter Tasks for Code) on Right
    el('div', { class: 'lp-main-grid' }, [
      el('div', { class: 'lp-units-column' }, [
        el('article', { class: 'lp-unit-card' }, [
          el('header', { class: 'lp-unit-header' }, [
            el('div', { class: 'lp-unit-header-top' }, [
              el('div', {}, [
                el('span', {
                  class: 'lp-unit-badge',
                  text: `${course.flag} ${course.shortName.toUpperCase()} PATH · ${allLessons.length} LEVELS TOTAL`,
                }),
                el('h2', {
                  class: 'lp-unit-title',
                  text: `Your ${course.shortName} Progression`,
                }),
                el('p', {
                  class: 'muted small',
                  text: 'Future levels remain hidden until you beat your current level.',
                }),
              ]),
              el('div', { class: 'lp-unit-progress-summary' }, [
                el('strong', { text: `${progressPct}%` }),
                el('span', { class: 'muted small', text: `${completedCount}/${allLessons.length} levels` }),
              ]),
            ]),
            el('div', { class: 'lp-course-progress-bar', 'aria-hidden': 'true' }, [
              el('div', { class: 'lp-course-progress-fill', style: `width: ${progressPct}%;` }),
            ]),
          ]),
          el(
            'div',
            { class: 'lp-stepping-stones', role: 'list' },
            visibleNodes.map((node, idx) => {
              const offsetClass = STEP_OFFSETS[idx % STEP_OFFSETS.length];

              if (node.kind === 'mystery-next') {
                return el(
                  'div',
                  {
                    class: `lp-node-row ${offsetClass}`,
                    role: 'listitem',
                  },
                  [
                    el(
                      'button',
                      {
                        type: 'button',
                        class: 'lp-stone-btn is-locked',
                        disabled: 'disabled',
                        'aria-label': node.unlockLabel,
                      },
                      [
                        el('span', {
                          class: 'lp-stone-icon',
                          'aria-hidden': 'true',
                          text: '🔒',
                        }),
                      ],
                    ),
                    el('div', { class: 'lp-stone-card lp-stone-card-mystery' }, [
                      el('div', { class: 'lp-stone-card-top' }, [
                        el('strong', {
                          class: 'lp-stone-title',
                          text: `Level ${node.levelNumber} · ???`,
                        }),
                        el('span', { class: 'badge', text: 'Locked' }),
                      ]),
                      el('p', {
                        class: 'muted small lp-stone-sub',
                        text: node.unlockLabel,
                      }),
                      node.remainingAfterThis > 0
                        ? el('span', {
                            class: 'muted small',
                            text: `+ ${node.remainingAfterThis} more hidden level${node.remainingAfterThis === 1 ? '' : 's'} beyond Level ${node.levelNumber}`,
                          })
                        : null,
                    ]),
                  ],
                );
              }

              const { lesson, status, record } = node;
              const canPlayThisNode =
                status === 'completed' || (status === 'current' && canPlayNewToday);

              return el(
                'div',
                {
                  class: `lp-node-row ${offsetClass}`,
                  role: 'listitem',
                },
                [
                  el(
                    'button',
                    {
                      type: 'button',
                      class: `lp-stone-btn is-${status}${!canPlayThisNode ? ' is-cooldown' : ''}`,
                      disabled: !canPlayThisNode ? 'disabled' : null,
                      'aria-label': `${lesson.title} (${status})${record ? ` — Best accuracy ${record.bestAccuracy}%` : ''}`,
                      onClick: () => {
                        if (canPlayThisNode) onStartModeLesson(modeId, trackId, lesson.id);
                      },
                    },
                    [
                      el('span', {
                        class: 'lp-stone-icon',
                        'aria-hidden': 'true',
                        text: status === 'completed' ? '✓' : '★',
                      }),
                    ],
                  ),
                  el('div', { class: 'lp-stone-card' }, [
                    el('div', { class: 'lp-stone-card-top' }, [
                      el('strong', { class: 'lp-stone-title', text: lesson.title }),
                      record
                        ? el('span', {
                            class: 'badge badge-done',
                            text: `✓ Completed · ${record.bestAccuracy}%`,
                          })
                        : el('span', { class: 'badge badge-accent', text: 'Current Level' }),
                    ]),
                    el('p', {
                      class: 'muted small lp-stone-sub',
                      text:
                        status === 'completed'
                          ? lesson.subtitle
                          : `${lesson.targetTitle ?? lesson.shortTitle} — Beat Level ${lesson.levelNumber} to unlock Level ${Math.min(allLessons.length, lesson.levelNumber + 1)}!`,
                    }),
                    canPlayThisNode
                      ? el('button', {
                          type: 'button',
                          class: status === 'current' ? 'primary small' : 'ghost small',
                          text:
                            status === 'completed'
                              ? `Practice Level ${lesson.levelNumber} Again (+${lesson.xpReward} XP)`
                              : `Start Level ${lesson.levelNumber} (+${lesson.xpReward} XP)`,
                          onClick: () => onStartModeLesson(modeId, trackId, lesson.id),
                        })
                      : el('span', {
                          class: 'muted small',
                          text: lockedUntilTomorrowText(access),
                        }),
                  ]),
                ],
              );
            }),
          ),
        ]),
      ]),

      // Right Column Sidebar
      el('aside', { class: 'lp-sidebar' }, [
        isMorseMode && morseSession
          ? el('div', { class: 'lp-side-card lp-morse-side-card' }, [
              el('h3', { class: 'section-label', text: '🔊 Sound & speed' }),
              buildMorseSettings(morseSession),
              el('details', { class: 'lp-morse-chart-details' }, [
                el('summary', { text: '📖 Morse chart (tap a character to hear it)' }),
                buildReferenceChart(morseSession),
              ]),
            ])
          : null,

        // Special VS Code Recommendation & Starter Tasks Card for Code & Logic
        isCodeMode
          ? el('div', { class: 'lp-side-card lp-vscode-card' }, [
              el('div', { style: 'display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.5rem;' }, [
                el('h3', { class: 'section-label', style: 'margin:0;', text: '🚀 Try It Yourself in VS Code' }),
                el('span', {
                  class: `badge ${vscodeUnlocked ? 'badge-done' : ''}`,
                  text: vscodeUnlocked ? 'Unlocked!' : 'Unlocks at Lv. 5',
                }),
              ]),
              el('p', {
                class: 'muted small',
                text: vscodeUnlocked
                  ? `You've built a solid foundation in ${course.shortName}! We recommend downloading Visual Studio Code so you can write and run real ${course.nativeName} files on your own computer.`
                  : `Start from the very beginning in Levels 1–4. Once you reach Level 5 in ${course.shortName}, we'll unlock VS Code setup tips and hands-on Starter Tasks here!`,
              }),
              el('div', { class: 'lp-vscode-meta small' }, [
                el('div', {}, [el('strong', { text: 'Starter file: ' }), el('code', { text: course.nativeName })]),
                el('div', {}, [el('strong', { text: 'Run command: ' }), el('code', { text: course.runCmd })]),
                el('div', {}, [el('strong', { text: 'Recommended Extension: ' }), el('span', { text: course.vscodeExtension })]),
              ]),
              el('a', {
                class: 'ghost small lp-vscode-link',
                href: 'https://code.visualstudio.com/Download',
                target: '_blank',
                rel: 'noopener noreferrer',
                text: '⬇ Download Visual Studio Code (Official Site) ↗',
              }),
              vscodeUnlocked && course.starterTasks?.length
                ? el(
                    'div',
                    { class: 'lp-starter-tasks-list' },
                    course.starterTasks.map((task) => {
                      const hintBox = el('p', {
                        class: 'lp-task-reveal muted small',
                        hidden: 'hidden',
                        text: `💡 Hint: ${task.hint}`,
                      });
                      const solBox = el('pre', {
                        class: 'lp-code-block lp-task-reveal',
                        hidden: 'hidden',
                        text: task.solutionCode,
                      });
                      return el('div', { class: 'lp-starter-task-item' }, [
                        el('div', { class: 'lp-starter-task-head' }, [
                          el('strong', { text: task.title }),
                          el('span', { class: 'badge', text: task.file }),
                        ]),
                        el('p', { class: 'muted small', text: task.goal }),
                        el('pre', { class: 'lp-code-block', text: task.starterCode }),
                        el('div', { class: 'row-actions', style: 'gap:0.4rem; margin-top:0.4rem;' }, [
                          el('button', {
                            type: 'button',
                            class: 'ghost small',
                            text: 'Show Hint',
                            onClick: (e) => {
                              hintBox.hidden = !hintBox.hidden;
                              e.currentTarget.textContent = hintBox.hidden ? 'Show Hint' : 'Hide Hint';
                            },
                          }),
                          el('button', {
                            type: 'button',
                            class: 'ghost small',
                            text: 'Show Solution',
                            onClick: (e) => {
                              solBox.hidden = !solBox.hidden;
                              e.currentTarget.textContent = solBox.hidden ? 'Show Solution' : 'Hide Solution';
                            },
                          }),
                        ]),
                        hintBox,
                        solBox,
                      ]);
                    }),
                  )
                : null,
            ])
          : null,

        el('div', { class: 'lp-side-card' }, [
          el('h3', { class: 'section-label', text: `How ${course.shortName} Works` }),
          el(
            'ul',
            { class: 'lp-rules-list muted small' },
            isHistoryMode
              ? [
                  el('li', { text: '🌱 Level 1 assumes you know no history: each level introduces the era first, then you practice it.' }),
                  el('li', { text: '🎬 Animated era illustrations & optional embedded video explainers on every level.' }),
                  el('li', { text: '🎭 Historical Decision roleplay: step into history and experience what it was like.' }),
                  el('li', { text: '⏳ Timeline Sort mini-game + Pair Matching + Era Quiz in every lesson.' }),
                  el('li', { text: livesRuleText(access) }),
                ]
              : isChessMode
                ? [
                    el('li', { text: '🌱 Level 1 starts with the board and the pieces — no chess knowledge needed.' }),
                    el('li', { text: '♞ Interactive 8×8 Chessboard: click your piece, then click the target square.' }),
                    el('li', { text: '🤖 Play Yourself vs. Coach Bot: play out a multi-move continuation after learning the pattern!' }),
                    el('li', { text: '⚠️ Mistake Coaching: if you play a mistake or blunder, you get an immediate notice explaining WHY it fails and what move is better.' }),
                    el('li', { text: livesRuleText(access) }),
                  ]
                : isMorseMode
                  ? [
                      el('li', { text: '🌱 Level 1 explains what Morse code is — you need no experience at all.' }),
                      el('li', { text: '🔊 Every signal has a sound AND a visual version (lamp + • ▬), so you can switch sound off any time.' }),
                      el('li', { text: '🖐️ Tap the key yourself: short press = dit •, long press = dah ▬.' }),
                      el('li', { text: '📖 The chart on the right lets you look up and hear any character.' }),
                      el('li', { text: livesRuleText(access) }),
                    ]
                  : [
                      el('li', { text: '🌱 Level 1 explains what code is and runs your very first line — no experience needed.' }),
                      el('li', { text: '💻 Choose between Python, JavaScript, HTML & CSS, C#, Java, and C++ anytime.' }),
                      el('li', { text: '🧱 Grow step by step up to functions, loops, OOP, and debugging.' }),
                      el('li', { text: '🚀 Unlock VS Code Starter Tasks at Level 5+ to try coding real files on your machine.' }),
                      el('li', { text: livesRuleText(access) }),
                    ],
          ),
        ]),

        el('div', { class: 'lp-side-card' }, [
          el('h3', {
            class: 'section-label',
            text: `Unlocked ${course.shortName} Milestones (${(prog.masteredWords ?? []).length})`,
          }),
          (prog.masteredWords ?? []).length === 0
            ? el('p', {
                class: 'muted small',
                text: `Beat Level 1 in ${course.shortName} to record your first milestones here.`,
              })
            : el(
                'ul',
                { class: 'lp-vocab-list' },
                (prog.masteredWords ?? []).map((item) =>
                  el('li', { class: 'lp-vocab-item' }, [
                    el('strong', { text: item.target }),
                    el('span', { class: 'muted small', text: item.translation }),
                  ]),
                ),
              ),
        ]),
      ]),
    ]),
  ]);
}

const CHESS_PIECE_SYMBOLS = Object.freeze({
  wK: '♔',
  wQ: '♕',
  wR: '♖',
  wB: '♗',
  wN: '♘',
  wP: '♙',
  bK: '♚',
  bQ: '♛',
  bR: '♜',
  bB: '♝',
  bN: '♞',
  bP: '♟',
});

function buildChessPieceSvg(pieceCode) {
  if (!pieceCode) return '';
  const isWhite = pieceCode.startsWith('w');
  const role = pieceCode[1];
  const fill = isWhite ? '#f8fafc' : '#4a4c4e';
  const shade = isWhite ? '#dde3ea' : '#353739';
  const hi = isWhite ? '#ffffff' : '#65686b';
  const stroke = isWhite ? '#37393b' : '#1f2022';

  let inner = '';
  if (role === 'P') {
    inner = `
      <circle cx="50" cy="30" r="14" fill="${fill}" stroke="${stroke}" stroke-width="4.5"/>
      <path d="M36 44 C36 39, 64 39, 64 44 C61 55, 65 67, 71 75 L29 75 C35 67, 39 55, 36 44 Z" fill="${fill}" stroke="${stroke}" stroke-width="4.5" stroke-linejoin="round"/>
      <rect x="24" y="75" width="52" height="8" rx="4" fill="${shade}" stroke="${stroke}" stroke-width="4.5"/>
      <rect x="19" y="83" width="62" height="9" rx="4.5" fill="${fill}" stroke="${stroke}" stroke-width="4.5"/>
      <path d="M43 23 A8 8 0 0 1 54 21" stroke="${hi}" stroke-width="3" stroke-linecap="round" fill="none"/>
    `;
  } else if (role === 'R') {
    inner = `
      <path d="M26 20 L26 36 L34 42 L31 73 L69 73 L66 42 L74 36 L74 20 L64 20 L64 28 L55 28 L55 20 L45 20 L45 28 L36 28 L36 20 Z" fill="${fill}" stroke="${stroke}" stroke-width="4.5" stroke-linejoin="round"/>
      <line x1="34" y1="42" x2="66" y2="42" stroke="${stroke}" stroke-width="4"/>
      <rect x="24" y="73" width="52" height="9" rx="4" fill="${shade}" stroke="${stroke}" stroke-width="4.5"/>
      <rect x="18" y="82" width="64" height="10" rx="4.5" fill="${fill}" stroke="${stroke}" stroke-width="4.5"/>
    `;
  } else if (role === 'N') {
    inner = `
      <path d="M30 74 C30 55, 36 45, 42 39 C35 40, 27 44, 22 40 C19 37, 23 29, 31 24 C34 19, 37 13, 43 13 C46 13, 47 18, 49 20 C61 21, 73 33, 72 53 C71 63, 68 69, 69 74 Z" fill="${fill}" stroke="${stroke}" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="37" cy="26" r="2.8" fill="${stroke}"/>
      <path d="M26 37 C31 35, 36 35, 41 38" stroke="${stroke}" stroke-width="3.5" stroke-linecap="round" fill="none"/>
      <path d="M56 27 C64 34, 66 47, 63 64" stroke="${hi}" stroke-width="3.2" stroke-linecap="round" fill="none"/>
      <rect x="24" y="74" width="52" height="8" rx="4" fill="${shade}" stroke="${stroke}" stroke-width="4.5"/>
      <rect x="18" y="82" width="64" height="10" rx="4.5" fill="${fill}" stroke="${stroke}" stroke-width="4.5"/>
    `;
  } else if (role === 'B') {
    inner = `
      <circle cx="50" cy="15" r="5.5" fill="${fill}" stroke="${stroke}" stroke-width="4"/>
      <path d="M50 21 C33 28, 28 48, 34 66 L66 66 C72 48, 67 28, 50 21 Z" fill="${fill}" stroke="${stroke}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M56 29 L43 44" stroke="${stroke}" stroke-width="4.2" stroke-linecap="round"/>
      <rect x="29" y="66" width="42" height="8" rx="4" fill="${shade}" stroke="${stroke}" stroke-width="4.5"/>
      <rect x="23" y="74" width="54" height="8" rx="4" fill="${fill}" stroke="${stroke}" stroke-width="4.5"/>
      <rect x="18" y="82" width="64" height="10" rx="4.5" fill="${fill}" stroke="${stroke}" stroke-width="4.5"/>
    `;
  } else if (role === 'Q') {
    inner = `
      <path d="M20 31 L33 54 L41 26 L50 53 L59 26 L67 54 L80 31 L71 73 L29 73 Z" fill="${fill}" stroke="${stroke}" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="19" cy="27" r="5" fill="${fill}" stroke="${stroke}" stroke-width="4"/>
      <circle cx="39" cy="21" r="5" fill="${fill}" stroke="${stroke}" stroke-width="4"/>
      <circle cx="61" cy="21" r="5" fill="${fill}" stroke="${stroke}" stroke-width="4"/>
      <circle cx="81" cy="27" r="5" fill="${fill}" stroke="${stroke}" stroke-width="4"/>
      <path d="M31 65 Q50 61 69 65" stroke="${stroke}" stroke-width="4" fill="none"/>
      <rect x="24" y="73" width="52" height="9" rx="4" fill="${shade}" stroke="${stroke}" stroke-width="4.5"/>
      <rect x="18" y="82" width="64" height="10" rx="4.5" fill="${fill}" stroke="${stroke}" stroke-width="4.5"/>
    `;
  } else if (role === 'K') {
    inner = `
      <path d="M46 10 H54 V16 H60 V23 H54 V29 H46 V23 H40 V16 H46 Z" fill="${fill}" stroke="${stroke}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M50 32 C39 24, 21 29, 24 47 C26 57, 30 66, 31 73 L69 73 C70 66, 74 57, 76 47 C79 29, 61 24, 50 32 Z" fill="${fill}" stroke="${stroke}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M50 34 V65" stroke="${stroke}" stroke-width="4" stroke-linecap="round"/>
      <path d="M32 65 Q50 61 68 65" stroke="${stroke}" stroke-width="4" fill="none"/>
      <rect x="24" y="73" width="52" height="9" rx="4" fill="${shade}" stroke="${stroke}" stroke-width="4.5"/>
      <rect x="18" y="82" width="64" height="10" rx="4.5" fill="${fill}" stroke="${stroke}" stroke-width="4.5"/>
    `;
  }

  return `<svg class="lp-chess-piece-svg" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
}

const CHESS_FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const CHESS_RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'];

function buildCountryFlagSvg(langId) {
  const id = String(langId || 'en').toLowerCase();
  let body = '';
  if (id === 'no') {
    body = `
      <rect width="90" height="60" fill="#ba0c2f"/>
      <rect x="24" y="0" width="14" height="60" fill="#ffffff"/>
      <rect x="0" y="23" width="90" height="14" fill="#ffffff"/>
      <rect x="27" y="0" width="8" height="60" fill="#00205b"/>
      <rect x="0" y="26" width="90" height="8" fill="#00205b"/>
    `;
  } else if (id === 'sv') {
    body = `
      <rect width="90" height="60" fill="#006aa7"/>
      <rect x="25" y="0" width="12" height="60" fill="#fecc02"/>
      <rect x="0" y="24" width="90" height="12" fill="#fecc02"/>
    `;
  } else if (id === 'da') {
    body = `
      <rect width="90" height="60" fill="#c8102e"/>
      <rect x="25" y="0" width="10" height="60" fill="#ffffff"/>
      <rect x="0" y="25" width="90" height="10" fill="#ffffff"/>
    `;
  } else if (id === 'fr') {
    body = `
      <rect width="30" height="60" x="0" fill="#002395"/>
      <rect width="30" height="60" x="30" fill="#ffffff"/>
      <rect width="30" height="60" x="60" fill="#ed2939"/>
    `;
  } else if (id === 'it') {
    body = `
      <rect width="30" height="60" x="0" fill="#009246"/>
      <rect width="30" height="60" x="30" fill="#ffffff"/>
      <rect width="30" height="60" x="60" fill="#ce2b37"/>
    `;
  } else if (id === 'de') {
    body = `
      <rect width="90" height="20" y="0" fill="#111111"/>
      <rect width="90" height="20" y="20" fill="#dd0000"/>
      <rect width="90" height="20" y="40" fill="#ffce00"/>
    `;
  } else if (id === 'es') {
    body = `
      <rect width="90" height="15" y="0" fill="#aa151b"/>
      <rect width="90" height="30" y="15" fill="#f1bf00"/>
      <rect width="90" height="15" y="45" fill="#aa151b"/>
      <circle cx="26" cy="30" r="6" fill="#aa151b"/>
    `;
  } else if (id === 'nl') {
    body = `
      <rect width="90" height="20" y="0" fill="#ae1c28"/>
      <rect width="90" height="20" y="20" fill="#ffffff"/>
      <rect width="90" height="20" y="40" fill="#21468b"/>
    `;
  } else if (id === 'pl') {
    body = `
      <rect width="90" height="30" y="0" fill="#ffffff"/>
      <rect width="90" height="30" y="30" fill="#dc143c"/>
    `;
  } else if (id === 'pt') {
    body = `
      <rect width="36" height="60" x="0" fill="#006600"/>
      <rect width="54" height="60" x="36" fill="#ff0000"/>
      <circle cx="36" cy="30" r="10" fill="#ffcc00"/>
      <circle cx="36" cy="30" r="6" fill="#ffffff"/>
    `;
  } else if (id === 'ar') {
    body = `
      <rect width="90" height="60" fill="#006c35"/>
      <rect x="20" y="22" width="50" height="7" rx="3" fill="#ffffff" opacity="0.9"/>
      <rect x="28" y="36" width="34" height="4" rx="2" fill="#ffffff"/>
    `;
  } else {
    // 'en' Union Jack
    body = `
      <rect width="90" height="60" fill="#012169"/>
      <path d="M0,0 L90,60 M90,0 L0,60" stroke="#ffffff" stroke-width="12"/>
      <path d="M0,0 L90,60 M90,0 L0,60" stroke="#c8102e" stroke-width="6"/>
      <rect x="37" y="0" width="16" height="60" fill="#ffffff"/>
      <rect x="0" y="22" width="90" height="16" fill="#ffffff"/>
      <rect x="40" y="0" width="10" height="60" fill="#c8102e"/>
      <rect x="0" y="25" width="90" height="10" fill="#c8102e"/>
    `;
  }
  return `<svg class="lp-flag-svg" viewBox="0 0 90 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;
}

function getHistorySceneElements(visualType = 'cave-fire', accent = '#38bdf8') {
  const t = String(visualType || 'cave-fire');
  // Stars common layer
  const stars = `
    <g fill="#ffffff" opacity="0.55">
      <circle cx="70" cy="22" r="1.4"/><circle cx="155" cy="34" r="1.8"/><circle cx="240" cy="18" r="1.2"/>
      <circle cx="330" cy="28" r="1.6"/><circle cx="420" cy="16" r="1.5"/><circle cx="540" cy="26" r="1.3"/>
      <circle cx="640" cy="20" r="1.7"/><circle cx="750" cy="32" r="1.4"/><circle cx="860" cy="18" r="1.6"/>
      <circle cx="960" cy="28" r="1.3"/><circle cx="1080" cy="22" r="1.8"/>
    </g>
  `;

  if (t === 'cave-fire') {
    // Prehistoric starry mountains, mammoth silhouette, pine trees, glowing campfire
    return `
      ${stars}
      <path d="M80 42 C180 18, 290 58, 410 30 C520 8, 660 48, 790 25" stroke="#38bdf8" stroke-width="4" opacity="0.28" fill="none"/>
      <polygon points="0,190 0,105 130,52 250,115 390,44 530,118 680,58 830,122 980,62 1120,115 1200,82 1200,190" fill="rgba(15,23,42,0.75)"/>
      <polygon points="0,190 90,120 210,152 340,95 490,150 640,98 790,148 940,102 1090,148 1200,118 1200,190" fill="rgba(30,41,59,0.85)"/>
      <!-- Mammoth silhouette on ridge -->
      <g transform="translate(250,96) scale(0.85)" fill="#090d16">
        <ellipse cx="45" cy="28" rx="28" ry="20"/>
        <circle cx="20" cy="22" r="14"/>
        <path d="M10 26 Q -6 38 4 46" stroke="#090d16" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M12 30 Q -12 28 -8 16" stroke="#fef08a" stroke-width="3" fill="none" stroke-linecap="round"/>
        <rect x="24" y="42" width="7" height="18" rx="2"/><rect x="36" y="44" width="7" height="16" rx="2"/>
        <rect x="52" y="44" width="7" height="16" rx="2"/><rect x="63" y="42" width="7" height="18" rx="2"/>
      </g>
      <!-- Glowing Paleolithic Campfire -->
      <g transform="translate(760,112)">
        <circle cx="30" cy="26" r="42" fill="#f59e0b" opacity="0.18">
          <animate attributeName="r" values="36;48;36" dur="2.4s" repeatCount="indefinite"/>
        </circle>
        <rect x="10" y="44" width="40" height="7" rx="3" transform="rotate(-12 30 47)" fill="#78350f"/>
        <rect x="10" y="44" width="40" height="7" rx="3" transform="rotate(12 30 47)" fill="#92400e"/>
        <path d="M30 6 C14 22, 16 40, 30 46 C44 40, 46 22, 30 6 Z" fill="#f97316"/>
        <path d="M30 16 C21 26, 22 39, 30 44 C38 39, 39 26, 30 16 Z" fill="#fde047"/>
      </g>
    `;
  }

  if (t === 'fertile-crescent' || t === 'neolithic-wheat' || t === 'neolithic-hearth') {
    // Rising sun over river valley, irrigated fields, mud-brick houses, golden wheat stalks
    return `
      <circle cx="920" cy="64" r="38" fill="#fde047" opacity="0.85"/>
      <circle cx="920" cy="64" r="56" fill="#fde047" opacity="0.22"/>
      <path d="M0 135 Q 240 95 520 128 T 1200 112 L 1200 190 L 0 190 Z" fill="rgba(6,78,59,0.85)"/>
      <!-- Winding River -->
      <path d="M480 125 Q 560 145 430 165 T 620 190 L 790 190 Q 610 165 690 145 T 550 125 Z" fill="#38bdf8" opacity="0.72"/>
      <!-- Neolithic Mud-brick village -->
      <g transform="translate(180,98)" fill="#d97706">
        <rect x="0" y="22" width="48" height="32" rx="3"/><rect x="14" y="10" width="22" height="14" rx="2" fill="#b45309"/>
        <rect x="56" y="16" width="58" height="38" rx="3" fill="#f59e0b"/>
        <rect x="74" y="32" width="14" height="22" fill="#451a03"/>
        <rect x="122" y="26" width="42" height="28" rx="3"/>
      </g>
      <!-- Golden Wheat Stalks -->
      <g stroke="#fde047" stroke-width="3" fill="none">
        <path d="M840 175 L840 115 M834 125 L840 118 L846 125 M834 136 L840 129 L846 136"/>
        <path d="M868 175 L868 110 M862 120 L868 113 L874 120 M862 131 L868 124 L874 131"/>
        <path d="M896 175 L896 118 M890 128 L896 121 L902 128 M890 139 L896 132 L902 139"/>
      </g>
    `;
  }

  if (t === 'pyramids-nile' || t === 'ziggurat' || t === 'ziggurat-nile' || t === 'river-civilizations') {
    // Great Pyramids of Giza & Mesopotamian Ziggurat + Nile river + palm silhouettes
    return `
      ${stars}
      <circle cx="980" cy="52" r="28" fill="#fef08a" opacity="0.9"/>
      <!-- Great Pyramids & Ziggurat -->
      <polygon points="150,160 270,58 390,160" fill="#f59e0b"/>
      <polygon points="270,58 390,160 335,160" fill="#b45309"/>
      <polygon points="340,160 445,74 550,160" fill="#fbbf24"/>
      <polygon points="445,74 550,160 500,160" fill="#d97706"/>
      <!-- Stepped Ziggurat -->
      <g transform="translate(680,82)" fill="#fcd34d">
        <rect x="0" y="54" width="150" height="24" rx="2" fill="#d97706"/>
        <rect x="22" y="34" width="106" height="20" rx="2" fill="#f59e0b"/>
        <rect x="44" y="16" width="62" height="18" rx="2" fill="#fbbf24"/>
        <rect x="62" y="2" width="26" height="14" rx="2" fill="#fef08a"/>
      </g>
      <rect x="0" y="158" width="1200" height="32" fill="#0284c7" opacity="0.65"/>
    `;
  }

  if (t === 'parthenon' || t === 'athens-parthenon' || t === 'ancient-greece' || t === 'enlightenment-salon' || t === 'enlightenment-quill' || t === 'enlightenment-liberty') {
    // Classical Acropolis / Parthenon columns & pediment on hilltop
    return `
      ${stars}
      <path d="M0 165 Q 320 115 640 148 T 1200 135 L 1200 190 L 0 190 Z" fill="rgba(12,74,110,0.75)"/>
      <g transform="translate(520,42)" fill="#f8fafc">
        <polygon points="0,38 110,2 220,38" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>
        <rect x="8" y="38" width="204" height="8" fill="#cbd5e1"/>
        <rect x="18" y="46" width="14" height="62"/><rect x="48" y="46" width="14" height="62"/>
        <rect x="78" y="46" width="14" height="62"/><rect x="108" y="46" width="14" height="62"/>
        <rect x="138" y="46" width="14" height="62"/><rect x="168" y="46" width="14" height="62"/>
        <rect x="192" y="46" width="14" height="62"/>
        <rect x="6" y="108" width="208" height="10" fill="#cbd5e1"/>
        <rect x="0" y="118" width="220" height="10" fill="#94a3b8"/>
      </g>
    `;
  }

  if (t === 'colosseum-aqueduct' || t === 'roman-aqueduct' || t === 'pax-romana') {
    // Roman Aqueduct double-tier arches & Colosseum silhouette
    return `
      ${stars}
      <g transform="translate(80,68)" fill="#fca5a5" opacity="0.88">
        <rect x="0" y="0" width="520" height="10" fill="#fde047"/>
        <path d="M0,10 H520 V52 H490 A22,22 0 0 0 446,52 H420 A22,22 0 0 0 376,52 H350 A22,22 0 0 0 306,52 H280 A22,22 0 0 0 236,52 H210 A22,22 0 0 0 166,52 H140 A22,22 0 0 0 96,52 H70 A22,22 0 0 0 26,52 H0 Z"/>
        <path d="M0,52 H520 V105 H485 A26,28 0 0 0 433,105 H400 A26,28 0 0 0 348,105 H315 A26,28 0 0 0 263,105 H230 A26,28 0 0 0 178,105 H145 A26,28 0 0 0 93,105 H60 A26,28 0 0 0 8,105 H0 Z" fill="#f87171"/>
      </g>
      <g transform="translate(720,56)" fill="#fde047" opacity="0.9">
        <path d="M0,115 V30 L110,10 L240,22 V115 Z" fill="#b91c1c"/>
        <rect x="24" y="42" width="18" height="26" rx="9" fill="#450a0a"/>
        <rect x="60" y="40" width="18" height="26" rx="9" fill="#450a0a"/>
        <rect x="96" y="38" width="18" height="26" rx="9" fill="#450a0a"/>
        <rect x="132" y="40" width="18" height="26" rx="9" fill="#450a0a"/>
        <rect x="168" y="42" width="18" height="26" rx="9" fill="#450a0a"/>
        <rect x="24" y="78" width="18" height="28" rx="9" fill="#450a0a"/>
        <rect x="60" y="78" width="18" height="28" rx="9" fill="#450a0a"/>
        <rect x="96" y="78" width="18" height="28" rx="9" fill="#450a0a"/>
        <rect x="132" y="78" width="18" height="28" rx="9" fill="#450a0a"/>
        <rect x="168" y="78" width="18" height="28" rx="9" fill="#450a0a"/>
      </g>
    `;
  }

  if (t === 'viking-longship' || t === 'viking-castle' || t === 'colombian-ships' || t === 'caravel-compass' || t === 'indian-ocean-monsoon') {
    // Ocean waves, Aurora / Compass rose, and Viking Longship / Age of Sail Caravel
    return `
      ${stars}
      <path d="M120 35 C280 5, 440 65, 620 28 C780 4, 940 54, 1100 22" stroke="${accent}" stroke-width="6" opacity="0.32" fill="none"/>
      <!-- Ship with striped sail -->
      <g transform="translate(560,44)">
        <line x1="95" y1="8" x2="95" y2="96" stroke="#fde047" stroke-width="5"/>
        <path d="M45,22 Q95,14 145,22 Q155,56 140,84 Q95,78 50,84 Q35,56 45,22 Z" fill="#f8fafc"/>
        <path d="M65,20 L65,82 M95,18 L95,80 M125,20 L125,82" stroke="#ef4444" stroke-width="8"/>
        <path d="M15,82 C25,112 165,112 175,82 L190,62 C182,78 160,92 95,92 C30,92 8,78 0,62 Z" fill="#92400e"/>
        <circle cx="45" cy="92" r="7" fill="#fbbf24"/><circle cx="70" cy="94" r="7" fill="#ef4444"/>
        <circle cx="95" cy="95" r="7" fill="#fbbf24"/><circle cx="120" cy="94" r="7" fill="#ef4444"/>
        <circle cx="145" cy="92" r="7" fill="#fbbf24"/>
      </g>
      <path d="M0 148 Q 100 132 200 148 T 400 148 T 600 148 T 800 148 T 1000 148 T 1200 148 L 1200 190 L 0 190 Z" fill="#0284c7" opacity="0.65"/>
    `;
  }

  if (t === 'steam-locomotive' || t === 'industrial-steam' || t === 'lightbulb-telegraph') {
    // Iron viaduct bridge, steam locomotive with glowing headlamp & smoke puffs
    return `
      ${stars}
      <!-- Iron Viaduct Bridge -->
      <rect x="0" y="142" width="1200" height="8" fill="#64748b"/>
      <g transform="translate(460,68)">
        <!-- Steam puffs -->
        <circle cx="42" cy="8" r="12" fill="#cbd5e1" opacity="0.55"/>
        <circle cx="18" cy="-2" r="16" fill="#cbd5e1" opacity="0.4"/>
        <circle cx="-12" cy="-10" r="20" fill="#cbd5e1" opacity="0.28"/>
        <!-- Locomotive body -->
        <rect x="30" y="34" width="130" height="32" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
        <rect x="38" y="14" width="14" height="22" fill="#334155"/>
        <rect x="135" y="18" width="46" height="48" rx="4" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
        <rect x="145" y="26" width="24" height="16" fill="#fde047"/>
        <polygon points="12,66 30,44 30,66" fill="#ef4444"/>
        <polygon points="30,42 120,18 120,68" fill="#fde047" opacity="0.16"/>
        <circle cx="52" cy="68" r="11" fill="#334155" stroke="#fde047" stroke-width="3"/>
        <circle cx="88" cy="68" r="11" fill="#334155" stroke="#fde047" stroke-width="3"/>
        <circle cx="124" cy="68" r="11" fill="#334155" stroke="#fde047" stroke-width="3"/>
        <circle cx="160" cy="68" r="11" fill="#334155" stroke="#fde047" stroke-width="3"/>
      </g>
    `;
  }

  if (t === 'apollo-moon' || t === 'space-apollo' || t === 'telescope-orbit' || t === 'newton-prism' || t === 'scientific-observatory' || t === 'cosmic-dawn') {
    // Deep space stars, ringed planet, cratered Moon, and Saturn V / Apollo rocket
    return `
      ${stars}
      <!-- Cratered Moon -->
      <circle cx="940" cy="68" r="44" fill="#e2e8f0"/>
      <circle cx="924" cy="54" r="9" fill="#cbd5e1"/><circle cx="956" cy="76" r="12" fill="#cbd5e1"/><circle cx="932" cy="86" r="6" fill="#cbd5e1"/>
      <!-- Ringed Planet -->
      <circle cx="260" cy="64" r="22" fill="#38bdf8"/>
      <ellipse cx="260" cy="64" rx="42" ry="9" transform="rotate(-18 260 64)" stroke="#fde047" stroke-width="3.5" fill="none"/>
      <!-- Rocket -->
      <g transform="translate(610,28) rotate(22)">
        <path d="M24,0 C12,18 12,48 12,68 L36,68 C36,48 36,18 24,0 Z" fill="#f8fafc" stroke="#38bdf8" stroke-width="2"/>
        <polygon points="12,50 0,72 12,68" fill="#ef4444"/>
        <polygon points="36,50 48,72 36,68" fill="#ef4444"/>
        <circle cx="24" cy="34" r="6" fill="#38bdf8"/>
        <path d="M16,68 L24,96 L32,68 Z" fill="#fde047"/>
      </g>
    `;
  }

  if (t === 'berlin-web' || t === 'digital-web' || t === 'ai-future-earth' || t === 'radar-globe' || t === 'radar-un' || t === 'united-nations-hall' || t === 'medicine-helix' || t === 'pasteur-lab') {
    // Digital network nodes, latitude/longitude globe grid, DNA / renewable wind turbines
    return `
      ${stars}
      <g stroke="${accent}" stroke-width="1.8" opacity="0.42" fill="none">
        <circle cx="880" cy="88" r="58"/>
        <ellipse cx="880" cy="88" rx="30" ry="58"/>
        <line x1="822" y1="88" x2="938" y2="88"/>
        <line x1="830" y1="62" x2="930" y2="62"/>
        <line x1="830" y1="114" x2="930" y2="114"/>
        <polyline points="180,120 290,68 410,108 530,54 660,96 780,58"/>
      </g>
      <g fill="${accent}">
        <circle cx="180" cy="120" r="5"/><circle cx="290" cy="68" r="6"/><circle cx="410" cy="108" r="5"/>
        <circle cx="530" cy="54" r="6"/><circle cx="660" cy="96" r="5"/><circle cx="780" cy="58" r="6"/>
      </g>
    `;
  }

  // Default rich silk-road / pagoda / step-pyramid / observatory landscape
  return `
    ${stars}
    <circle cx="940" cy="56" r="34" fill="${accent}" opacity="0.82"/>
    <polygon points="0,190 140,88 290,148 460,72 640,145 820,82 1010,148 1200,92 1200,190" fill="rgba(15,23,42,0.58)"/>
    <path d="M0 152 Q 300 120 600 148 T 1200 138 L 1200 190 L 0 190 Z" fill="rgba(15,23,42,0.82)"/>
  `;
}

// Deterministic (golden-ratio) scatter of faint stars/dust for the full-viewport era sky.
function buildEraSkyDust(count = 72, skyHeight = 520) {
  let dots = '';
  for (let i = 1; i <= count; i += 1) {
    const x = Math.round(((i * 0.618034) % 1) * 1200);
    const y = Math.round(((i * 0.754878) % 1) * skyHeight);
    const r = (0.7 + (i % 4) * 0.45).toFixed(2);
    const opacity = (0.2 + (i % 5) * 0.1).toFixed(2);
    dots += `<circle cx="${x}" cy="${y}" r="${r}" opacity="${opacity}"/>`;
  }
  return `<g fill="#ffffff">${dots}</g>`;
}

function buildHistoryAnimatedSvg(visualType = 'cave-fire', eraSpan = '', title = '', options = {}) {
  const [bg1, bg2, accent, icon] = HISTORY_ERA_PALETTES[visualType] ?? [
    '#0f172a',
    '#1d4ed8',
    '#93c5fd',
    '🌍',
  ];
  const safeEra = String(eraSpan)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .trim();
  const safeTitle = String(title)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .trim();
  const showLabel = options?.showLabel !== false && (safeEra || safeTitle);
  const boxWidth = Math.min(760, Math.max(460, safeTitle.length * 13 + 120));
  const sceneMarkup = getHistorySceneElements(visualType, accent);

  if (options?.fullScene) {
    // Full-viewport backdrop: starry sky on top, the era landscape fading in along the bottom edge.
    return `<svg class="lp-history-svg lp-history-svg-full" viewBox="0 0 1200 750" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="histFullGrad-${visualType}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
      <linearGradient id="histFullFade-${visualType}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0"/>
        <stop offset="0.5" stop-color="#ffffff" stop-opacity="1"/>
      </linearGradient>
      <mask id="histFullMask-${visualType}" maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="190">
        <rect width="1200" height="190" fill="url(#histFullFade-${visualType})"/>
      </mask>
    </defs>
    ${buildEraSkyDust()}
    <g transform="translate(-300 465) scale(1.5)">
      <g mask="url(#histFullMask-${visualType})">
        <rect width="1200" height="190" fill="url(#histFullGrad-${visualType})"/>
        ${sceneMarkup}
      </g>
    </g>
  </svg>`;
  }

  const labelMarkup = showLabel
    ? `<g clip-path="url(#histLabelClip-${visualType})">
      <rect x="28" y="20" width="${boxWidth}" height="76" rx="12" fill="rgba(12, 18, 34, 0.78)" stroke="${accent}" stroke-width="1.5" stroke-opacity="0.6"/>
      <text x="64" y="69" font-size="32" text-anchor="middle">${icon}</text>
      <text x="98" y="48" fill="${accent}" font-family="monospace" font-size="15" font-weight="700">${safeEra}</text>
      <text x="98" y="76" fill="#ffffff" font-family="sans-serif" font-size="21" font-weight="800">${safeTitle}</text>
    </g>`
    : '';
  return `<svg class="lp-history-svg" viewBox="0 0 1200 190" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${safeTitle || 'Historical Era Scene'}">
    <defs>
      <linearGradient id="histGrad-${visualType}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
      <clipPath id="histLabelClip-${visualType}">
        <rect x="28" y="20" width="${boxWidth}" height="76" rx="12"/>
      </clipPath>
    </defs>
    <rect width="1200" height="190" fill="url(#histGrad-${visualType})"/>
    ${sceneMarkup}
    ${labelMarkup}
  </svg>`;
}

/**
 * Applies the extra board changes that belong to a move (castling rook, en-passant capture,
 * promotion) to the displayed board: `{ remove: ['d5'], move: [['h1','f1']], set: { e8: 'wQ' } }`.
 */
function applyMoveEffects(board, effects) {
  if (!effects) return;
  for (const square of effects.remove ?? []) delete board[square];
  for (const [from, to] of effects.move ?? []) {
    if (board[from]) {
      board[to] = board[from];
      delete board[from];
    }
  }
  for (const [square, piece] of Object.entries(effects.set ?? {})) board[square] = piece;
}

/** A static board picture for teach cards: `board` maps squares to pieces, `highlight` lists squares to tint. */
function buildChessDiagram(board = {}, highlight = []) {
  const marked = new Set(highlight);
  return el(
    'div',
    { class: 'lp-chess-board is-static', role: 'img', 'aria-label': 'Chessboard diagram' },
    CHESS_RANKS.map((rank, rIdx) =>
      el(
        'div',
        { class: 'lp-chess-row' },
        CHESS_FILES.map((file, fIdx) => {
          const square = `${file}${rank}`;
          const pieceCode = board[square] ?? null;
          const isLight = (rIdx + fIdx) % 2 === 0;
          return el(
            'div',
            {
              class: `lp-chess-sq ${isLight ? 'is-light' : 'is-dark'}${marked.has(square) ? ' is-highlight' : ''}`,
            },
            [
              fIdx === 0 ? el('span', { class: 'lp-chess-coord-rank', text: rank }) : null,
              rIdx === 7 ? el('span', { class: 'lp-chess-coord-file', text: file }) : null,
              pieceCode
                ? el('span', {
                    class: `lp-chess-piece ${pieceCode.startsWith('w') ? 'is-white' : 'is-black'}`,
                    html: buildChessPieceSvg(pieceCode),
                  })
                : null,
            ],
          );
        }),
      ),
    ),
  );
}

/** Hearts for the daily lives: filled for lives left, dark for lives spent. `justLost` shakes the newest empty one. */
function buildHeartsBadge(left, max, { label = 'lives left today', justLost = false } = {}) {
  return el(
    'span',
    {
      class: 'lp-hearts',
      role: 'img',
      'aria-label': `${left} of ${max} ${label}`,
      title: `${left} of ${max} ${label}`,
    },
    Array.from({ length: max }, (_, index) =>
      el('span', {
        class: `lp-heart${index < left ? '' : ' is-lost'}${justLost && index === left ? ' is-just-lost' : ''}`,
        'aria-hidden': 'true',
        text: index < left ? '❤️' : '🖤',
      }),
    ),
  );
}

/** One-line daily lives status for cards and banners. */
function livesStatusText(lives) {
  if (!lives) return '';
  return lives.depleted
    ? '💔 No lives left today — they refill tomorrow'
    : `❤️ ${lives.left}/${lives.max} lives today`;
}

/** Stats-bar pill with the daily lives of a gamemode (`access` comes from `learningPath.getLessonAccess`). */
function buildLivesPill(access, adminUnlocked = false) {
  const { lives } = access;
  return el('div', { class: `lp-stat-pill lp-lives-pill${lives.depleted && !adminUnlocked ? ' is-empty' : ''}` }, [
    el('span', { class: 'lp-stat-icon', 'aria-hidden': 'true', text: lives.depleted && !adminUnlocked ? '💔' : '❤️' }),
    el('div', {}, [
      el('strong', { text: adminUnlocked ? 'Admin: lives not used' : `${lives.left}/${lives.max} lives today` }),
      el('span', {
        class: 'muted small',
        text: adminUnlocked
          ? 'Admin Mode is on'
          : access.reason === 'no-lives'
            ? 'Back tomorrow'
            : 'A wrong answer costs one',
      }),
    ]),
  ]);
}

/**
 * Copy for the "today" banner: a free daily slot, a used-up daily slot, or an empty set of lives.
 * `access` is `learningPath.getLessonAccess(...)` for the current level.
 */
function dailyBannerCopy({ access, adminUnlocked, nextLesson, completedCount, totalLevels, courseName }) {
  const levelNo = nextLesson?.levelNumber ?? 1;
  const unlockedNo = Math.min(totalLevels, completedCount + 1);

  if (access.canPlay) {
    return {
      ready: true,
      badge: `Current Level: Level ${levelNo}`,
      title: `Play ${nextLesson?.title ?? 'Level 1'}`,
      text: adminUnlocked
        ? `Beat Level ${levelNo} to unlock Level ${Math.min(totalLevels, levelNo + 1)}. Admin Mode: lives are not used.`
        : `Beat Level ${levelNo} to unlock Level ${Math.min(totalLevels, levelNo + 1)}. You have ${access.lives.left} of ${access.lives.max} lives today — a wrong answer costs one, and the step comes back so you can learn it.`,
    };
  }
  if (access.reason === 'no-lives') {
    return {
      ready: false,
      badge: 'Out of lives for today 💔',
      title: `Level ${levelNo} is waiting for tomorrow`,
      text: `You used all ${access.lives.max} lives today, so you play Level ${levelNo} again tomorrow. Levels you have already beaten can still be replayed for free.`,
    };
  }
  return {
    ready: false,
    badge: 'Daily New Level Completed ✓',
    title: `You unlocked Level ${unlockedNo} in ${courseName}!`,
    text: `Come back tomorrow to play your newly unlocked Level ${unlockedNo}, or replay any completed level below for free practice!`,
  };
}

/** Text under a level that cannot be started right now. */
function lockedUntilTomorrowText(access) {
  return access.reason === 'no-lives'
    ? `💔 Out of lives today — back tomorrow with ${access.lives.max} fresh lives`
    : '🔒 Unlocked! Available tomorrow (1 new level per day)';
}

/** Sidebar rule that explains the daily lives. */
function livesRuleText(access) {
  return `❤️ ${access.lives.max} lives a day in this gamemode. A wrong answer costs one life and the step comes back so you can learn it. Out of lives? You redo the level tomorrow. Replaying a beaten level is free.`;
}

/** "Your paths were rebuilt" notice (shown once after the curriculum reset). */
function migrationNoticeBanner(notice, onDismiss, livesPerDay = 5) {
  if (!notice) return null;
  return el('aside', { class: 'lp-migration-notice', role: 'note' }, [
    el('div', { class: 'lp-migration-text' }, [
      el('strong', { text: '🔄 Learning Path was rebuilt from scratch' }),
      el('p', {
        class: 'small',
        text: `Every path now starts at the very beginning and assumes you know nothing yet, then grows one small step at a time. Each gamemode also gives you ${livesPerDay} lives a day. Because the levels changed, your earlier progress was reset${notice.backedUp ? ' (a backup copy is kept on this device)' : ''}.`,
      }),
    ]),
    onDismiss
      ? el('button', { type: 'button', class: 'ghost small', text: 'Got it', onClick: onDismiss })
      : null,
  ]);
}

/**
 * Interactive Lesson Runner across all 5 Learning Path gamemodes:
 * - Language Learning (`word-bank`, `fill-blank`, `multiple-choice`, `match-pairs`)
 * - Eras of World History (`history-decision` with SVG animation & video player, `timeline-sort`, `match-pairs`, `multiple-choice`)
 * - Chess & Tactical Patterns (`chess-board` puzzle with blunder coaching, `chess-spar` 2-move play vs. Coach Bot, `match-pairs`, `multiple-choice`)
 * - Code & Logic Foundations (`word-bank`, `fill-blank`, `multiple-choice`, `match-pairs`)
 * - Morse Code (`multiple-choice` with a played or shown signal, `morse-tap` key pad, `match-pairs`)
 *
 * Every level opens with a `teach` step that explains the idea before anything is asked.
 * Lives: `lives` is `{ max, left, lose() }` (or null for free practice). The first wrong answer on a
 * step costs one life and the step comes back at the end of the level; at 0 lives the level ends and
 * has to be redone on another day. Accuracy only counts steps answered correctly on the first try.
 */
export function mountLearningPathLesson(
  container,
  {
    course,
    lesson,
    learningPath = null,
    onComplete,
    onAbandon,
    onThemeToggle = null,
    announce,
    lives = null,
    practiceNote = '',
  },
) {
  const exercises = lesson.exercises ?? [];
  const modeId = course?.modeId ?? 'language-learning';
  const scoredTotal = exercises.filter((exercise) => exercise.type !== 'teach').length;
  const queue = exercises.map((exercise, index) => ({
    ex: exercise,
    baseIndex: index,
    retry: false,
    mistakeCounted: false,
  }));
  let stepIndex = 0;
  let firstTryCorrect = 0;
  let mistakesMade = 0;
  let livesLeft = lives ? lives.left : null;
  let heartsSlot = null;
  const morseSession = modeId === 'morse-code' ? createMorseSession({ learningPath }) : null;
  const hasLives = () => lives !== null;
  const outOfLives = () => hasLives() && livesLeft <= 0;

  function finish(callback) {
    morseSession?.dispose();
    stopSpeaking();
    callback();
  }

  function paintHearts(justLost = false) {
    if (!hasLives() || !heartsSlot) return;
    render(heartsSlot, buildHeartsBadge(livesLeft, lives.max, { justLost }));
  }

  /**
   * Counts a wrong answer. Only the first mistake on a step costs a life (the retry of the same step
   * is free), and the spent life is saved at once, so leaving the level never refunds it.
   * @returns {boolean} true when a life was spent
   */
  function registerMistake(item) {
    mistakesMade += 1;
    if (item.mistakeCounted) return false;
    item.mistakeCounted = true;
    if (!hasLives()) return false;
    const remaining = Number(lives.lose());
    livesLeft = Number.isFinite(remaining) ? Math.max(0, remaining) : Math.max(0, livesLeft - 1);
    paintHearts(true);
    return true;
  }

  function mistakeNote(lostLife, { retryLater = false } = {}) {
    if (outOfLives()) return '💔 That was your last life for today.';
    const parts = [];
    if (lostLife) parts.push(`💔 −1 life · ${livesLeft} left today.`);
    if (retryLater) parts.push('This step comes back at the end of the level.');
    return parts.join(' ');
  }

  function advance() {
    if (outOfLives()) {
      renderOutOfLives();
      return;
    }
    stepIndex += 1;
    renderStep();
  }

  function getRunnerThemeMeta() {
    const isThemeEnabled = learningPath?.isModeThemeEnabled?.(modeId) ?? true;
    const themeClass = isThemeEnabled
      ? modeId === 'chess-tactics'
        ? ' is-themed lp-theme-chess'
        : modeId === 'code-logic'
          ? ' is-themed lp-theme-vscode'
          : modeId === 'world-history'
            ? ' is-themed lp-theme-era'
            : modeId === 'morse-code'
              ? ' is-themed lp-theme-morse'
              : ' is-themed lp-theme-flags'
      : '';
    const eraMeta = modeId === 'world-history' ? getHistoryEraVisualMeta(lesson) : null;
    const style =
      isThemeEnabled && modeId === 'world-history' && eraMeta
        ? `--era-bg-1: ${eraMeta.bg1}; --era-bg-2: ${eraMeta.bg2}; --era-accent: ${eraMeta.accent};`
        : null;
    return { isThemeEnabled, themeClass, eraMeta, style };
  }

  function renderSummaryScreen() {
    const accuracy = scoredTotal > 0 ? Math.round((firstTryCorrect / scoredTotal) * 100) : 100;
    const lastLevel = course.totalLevels ?? course.lessons?.length ?? lesson.levelNumber;
    const nextLevelNum = lesson.levelNumber < lastLevel ? lesson.levelNumber + 1 : null;
    const { themeClass, style } = getRunnerThemeMeta();

    render(
      container,
      el('section', { class: `lp-lesson-summary lp-mode-${modeId}${themeClass}`, style }, [
        el('div', { class: 'lp-summary-badge', text: '🎉' }),
        el('h1', {
          text: `Level ${lesson.levelNumber} Complete!`,
        }),
        nextLevelNum
          ? el('div', { class: 'lp-unlock-celebration' }, [
              el('span', { class: 'badge badge-accent', text: `🔓 Level ${nextLevelNum} Unlocked!` }),
              el('p', {
                class: 'small',
                style: 'margin: 0.35rem 0 0;',
                text: `You beat Level ${lesson.levelNumber} and unlocked Level ${nextLevelNum} in ${course.shortName}!`,
              }),
            ])
          : null,
        el('p', {
          class: 'muted',
          text: `Great work mastering ${lesson.shortTitle ?? lesson.title} in ${course.shortName}!`,
        }),
        el('div', { class: 'result-stats' }, [
          stat('Accuracy', `${accuracy}%`),
          stat('XP Earned', `+${lesson.xpReward ?? 25} XP`),
          hasLives()
            ? stat('Lives left today', `${livesLeft}/${lives.max}`)
            : stat('Mistakes', String(mistakesMade)),
        ]),
        lesson.vocabulary?.length
          ? el('div', { class: 'lp-summary-vocab' }, [
              el('h2', {
                class: 'section-label',
                text: `Level ${lesson.levelNumber} Key Takeaways Mastered`,
              }),
              el(
                'div',
                { class: 'lp-vocab-grid' },
                lesson.vocabulary.map((v) =>
                  el('div', { class: 'lp-vocab-chip' }, [
                    el('strong', { text: v.target }),
                    el('span', { class: 'muted small', text: v.translation }),
                  ]),
                ),
              ),
            ])
          : null,
        el('div', { class: 'row-actions', style: 'justify-content: center; margin-top: 1.5rem;' }, [
          el('button', {
            type: 'button',
            class: 'primary',
            text: nextLevelNum
              ? `Unlock Level ${nextLevelNum} & Claim XP →`
              : 'Claim XP & Return →',
            onClick: () =>
              finish(() =>
                onComplete({
                  correctCount: firstTryCorrect,
                  totalCount: scoredTotal,
                  heartsLeft: 0,
                }),
              ),
          }),
        ]),
      ]),
    );
  }

  function renderOutOfLives() {
    morseSession?.audio.stop();
    stopSpeaking();
    const { themeClass, style } = getRunnerThemeMeta();
    announce?.('You are out of lives for today. Come back tomorrow and redo this level.');

    render(
      container,
      el(
        'section',
        { class: `lp-lesson-summary lp-out-of-lives lp-mode-${modeId}${themeClass}`, style, role: 'alert' },
        [
          el('div', { class: 'lp-summary-badge', 'aria-hidden': 'true', text: '💔' }),
          el('h1', { text: 'Out of lives for today' }),
          buildHeartsBadge(0, lives.max),
          el('p', {
            class: 'muted',
            text: `Level ${lesson.levelNumber} (${lesson.shortTitle ?? lesson.title}) is not finished yet. Your ${lives.max} lives come back tomorrow — then you play this level again from the start.`,
          }),
          el('p', {
            class: 'small muted',
            text: 'Replaying levels you have already completed never costs a life, so you can still practise today.',
          }),
          el('div', { class: 'row-actions', style: 'justify-content: center; margin-top: 1.5rem;' }, [
            el('button', {
              type: 'button',
              class: 'primary',
              text: 'Back to the levels',
              onClick: () => finish(onAbandon),
            }),
          ]),
        ],
      ),
    );
  }

  function renderStep() {
    if (stepIndex >= queue.length) {
      renderSummaryScreen();
      return;
    }

    const item = queue[stepIndex];
    const ex = item.ex;
    const progressPct = Math.round((stepIndex / queue.length) * 100);

    heartsSlot = el('span', {
      class: 'lp-hearts-slot',
      title: hasLives()
        ? `${lives.max} lives a day in this gamemode. A wrong answer costs one; at 0 you redo this level tomorrow.`
        : null,
    });
    paintHearts();

    const feedbackSlot = el('div', {
      class: 'lp-feedback-slot',
      role: 'status',
      'aria-live': 'polite',
    });
    let stepLocked = false;

    function answerDisplay(answer) {
      return morseSession && isGlyphText(answer) ? buildGlyphs(answer) : answer;
    }

    /** After the last life is spent the step is locked and only leads on to the out-of-lives screen. */
    function showLivesGate(message = '') {
      stepLocked = true;
      const continueBtn = el('button', { type: 'button', class: 'primary', text: 'Continue →', onClick: advance });
      render(
        feedbackSlot,
        el('div', { class: 'lp-feedback-banner is-wrong' }, [
          el('div', { class: 'lp-feedback-text' }, [
            el('strong', { class: 'lp-feedback-title', text: '💔 That was your last life for today' }),
            message ? el('p', { class: 'small', text: message }) : null,
          ]),
          continueBtn,
        ]),
      );
      continueBtn.focus();
    }

    function handleStepOutcome(isCorrect, explanationText, expectedAnswer = '', { speak = null } = {}) {
      if (stepLocked) return;
      stepLocked = true;
      const expectedLabel =
        expectedAnswer instanceof Node
          ? (expectedAnswer.getAttribute('aria-label') ?? '')
          : String(expectedAnswer ?? '');
      let note = '';

      if (isCorrect) {
        if (!item.mistakeCounted) firstTryCorrect += 1;
        announce?.('Correct!');
      } else {
        const lostLife = registerMistake(item);
        if (!outOfLives()) {
          queue.push({ ex: item.ex, baseIndex: item.baseIndex, retry: true, mistakeCounted: true });
        }
        note = mistakeNote(lostLife, { retryLater: true });
        announce?.(`Coaching note: ${expectedLabel}. ${note}`.trim());
      }

      const isLast = !outOfLives() && stepIndex + 1 >= queue.length;
      const continueBtn = el('button', {
        type: 'button',
        class: 'primary',
        text: isLast ? 'Finish Level →' : 'Continue →',
        onClick: advance,
      });

      render(
        feedbackSlot,
        el('div', { class: `lp-feedback-banner ${isCorrect ? 'is-correct' : 'is-wrong'}` }, [
          el('div', { class: 'lp-feedback-text' }, [
            el(
              'strong',
              { class: 'lp-feedback-title' },
              isCorrect ? '✓ Spot On!' : ['💡 Coaching Note — Answer: ', expectedAnswer],
            ),
            explanationText ? el('p', { class: 'small', text: explanationText }) : null,
            note ? el('p', { class: 'small lp-life-note', text: note }) : null,
            speak ? buildSpeakButton(speak.text, speak.lang, { label: 'Hear it' }) : null,
          ]),
          continueBtn,
        ]),
      );

      continueBtn.focus();
    }

    let exerciseBody = null;

    if (ex.type === 'teach') {
      const teachBody = buildTeachBody(ex, { morseSession, renderBoard: buildChessDiagram });
      const startBtn = el('button', {
        type: 'button',
        class: 'primary lp-check-btn',
        text: queue.length > 1 ? 'Got it — start practice →' : 'Got it →',
        onClick: () => {
          stepIndex += 1;
          renderStep();
        },
      });
      teachBody.append(el('div', { class: 'lp-check-row' }, [startBtn]));
      exerciseBody = teachBody;
    } else if (ex.type === 'history-decision') {
      let selectedChoice = null;
      let videoOpen = false;
      const videoFrameWrap = el('div', { class: 'lp-history-video-wrap', hidden: 'hidden' });
      const optionButtons = [];
      const ytId = ex.video?.youtubeId ?? ex.videoId;
      const ytTitle = ex.video?.title ?? ex.videoTitle ?? lesson.shortTitle;

      const toggleVideoBtn = ytId
        ? el('button', {
            type: 'button',
            class: 'ghost small lp-video-toggle-btn',
            text: `▶ Watch Explainer Video: ${ytTitle}`,
            onClick: (e) => {
              videoOpen = !videoOpen;
              videoFrameWrap.hidden = !videoOpen;
              e.currentTarget.textContent = videoOpen
                ? '✕ Hide Explainer Video'
                : `▶ Watch Explainer Video: ${ytTitle}`;
              if (videoOpen && !videoFrameWrap.hasChildNodes()) {
                render(
                  videoFrameWrap,
                  el('div', { class: 'lp-video-embed-box' }, [
                    el('iframe', {
                      class: 'lp-video-iframe',
                      src: `https://www.youtube-nocookie.com/embed/${ytId}?rel=0`,
                      title: ytTitle ?? 'Historical Explainer Video',
                      allow:
                        'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture',
                      allowfullscreen: 'allowfullscreen',
                    }),
                    el(
                      'p',
                      {
                        class: 'muted small',
                        style: 'margin: 0.35rem 0 0;',
                        text: `${ytTitle ?? ''} — or open on `,
                      },
                      [
                        el('a', {
                          href: `https://www.youtube.com/watch?v=${ytId}`,
                          target: '_blank',
                          rel: 'noopener noreferrer',
                          text: 'YouTube ↗',
                        }),
                      ],
                    ),
                  ]),
                );
              }
            },
          })
        : null;

      const checkBtn = el('button', {
        type: 'button',
        class: 'primary lp-check-btn',
        disabled: 'disabled',
        text: 'Make Historical Decision',
        onClick: () => {
          if (!selectedChoice || stepLocked) return;
          checkBtn.hidden = true;
          const ok = Boolean(selectedChoice.isBest ?? selectedChoice.isCorrect);
          const correctOpt = (ex.options ?? []).find((o) => o.isBest || o.isCorrect);
          for (const b of optionButtons) {
            if (b.dataset.correct === 'true') b.classList.add('is-correct');
            else if (b.dataset.label === selectedChoice.label && !ok) b.classList.add('is-wrong');
            b.disabled = true;
          }
          handleStepOutcome(
            ok,
            `${selectedChoice.feedback ?? selectedChoice.outcome ?? ''} ${ex.explanation ?? ''}`,
            correctOpt?.label ?? '',
          );
        },
      });

      for (const opt of ex.options ?? []) {
        const isOptBest = Boolean(opt.isBest ?? opt.isCorrect);
        const btn = el(
          'button',
          {
            type: 'button',
            class: 'lp-choice-btn lp-history-choice-btn',
            dataset: { label: opt.label, correct: isOptBest ? 'true' : 'false' },
            onClick: () => {
              if (stepLocked) return;
              selectedChoice = opt;
              for (const b of optionButtons) b.classList.toggle('is-selected', b === btn);
              checkBtn.disabled = false;
            },
          },
          [el('span', { text: opt.label })],
        );
        optionButtons.push(btn);
      }

      const svgHtml =
        ex.svgHtml ??
        buildHistoryAnimatedSvg(
          ex.visualType ?? lesson.visualType,
          ex.eraSpan ?? lesson.eraSpan,
          lesson.shortTitle ?? lesson.title,
        );

      exerciseBody = el('div', { class: 'lp-exercise-body' }, [
        el('div', { class: 'lp-history-scene-card' }, [
          el('div', {
            class: 'lp-history-svg-banner',
            html: svgHtml,
          }),
          el('div', { class: 'lp-history-scene-content' }, [
            el('div', { class: 'lp-history-era-row' }, [
              el('span', { class: 'badge badge-accent', text: `⏳ ${ex.eraSpan ?? lesson.eraSpan}` }),
              el('strong', { text: lesson.shortTitle ?? lesson.title }),
              toggleVideoBtn,
            ]),
            videoFrameWrap,
            el('p', { class: 'lp-history-story', text: ex.story }),
            el('div', { class: 'lp-history-roleplay-box' }, [
              el('span', {
                class: 'badge',
                text: `🎭 Roleplay: ${ex.role ?? 'What It Was Like'}`,
              }),
              el('p', {
                style: 'margin: 0.4rem 0 0; font-weight: 600;',
                text: ex.situation ?? ex.scenario,
              }),
            ]),
          ]),
        ]),
        el('div', { class: 'lp-choices-grid' }, optionButtons),
        el('div', { class: 'lp-check-row' }, [checkBtn]),
      ]);
    } else if (ex.type === 'timeline-sort') {
      const targetEvents = ex.events ?? [];
      // Deterministic shuffle of events so they don't appear pre-sorted
      const pool = ex.shuffledEvents ?? [
        targetEvents[2],
        targetEvents[0],
        targetEvents[3],
        targetEvents[1],
      ].filter(Boolean);
      const chosenOrder = [];

      const trayArea = el('div', {
        class: 'lp-timeline-tray',
        'aria-label': 'Your chronological timeline from earliest to latest',
      });
      const poolArea = el('div', {
        class: 'lp-timeline-pool',
        'aria-label': 'Historical events to place on the timeline',
      });

      const checkBtn = el('button', {
        type: 'button',
        class: 'primary lp-check-btn',
        disabled: 'disabled',
        text: 'Check Timeline Order',
        onClick: () => {
          if (chosenOrder.length !== targetEvents.length || stepLocked) return;
          checkBtn.hidden = true;
          const ok = chosenOrder.every(
            (ev, idx) => ev.label === targetEvents[idx].label,
          );
          const expectedStr = targetEvents
            .map((e, i) => `${i + 1}. ${e.label} (${e.yearLabel})`)
            .join(' → ');
          handleStepOutcome(ok, ex.explanation, expectedStr);
        },
      });

      function syncTimelineUI() {
        checkBtn.disabled = chosenOrder.length !== targetEvents.length;

        if (chosenOrder.length === 0) {
          render(
            trayArea,
            el('span', {
              class: 'muted small lp-tray-placeholder',
              text: 'Tap events below in order from EARLIEST (1st) to LATEST (4th)...',
            }),
          );
        } else {
          render(
            trayArea,
            chosenOrder.map((ev, pos) =>
              el(
                'button',
                {
                  type: 'button',
                  class: 'lp-timeline-slot-btn is-placed',
                  'aria-label': `Remove #${pos + 1}: ${ev.label}`,
                  onClick: () => {
                    if (stepLocked) return;
                    chosenOrder.splice(pos, 1);
                    syncTimelineUI();
                  },
                },
                [
                  el('span', { class: 'lp-timeline-step-num', text: `#${pos + 1}` }),
                  el('span', { text: ev.label }),
                ],
              ),
            ),
          );
        }

        render(
          poolArea,
          pool.map((ev) => {
            const isUsed = chosenOrder.some((c) => c.label === ev.label);
            return el('button', {
              type: 'button',
              class: `lp-word-tile lp-timeline-card-btn${isUsed ? ' is-used' : ''}`,
              disabled: isUsed ? 'disabled' : null,
              text: ev.label,
              onClick: () => {
                if (stepLocked || isUsed) return;
                chosenOrder.push(ev);
                syncTimelineUI();
              },
            });
          }),
        );
      }

      syncTimelineUI();

      exerciseBody = el('div', { class: 'lp-exercise-body' }, [
        el('p', {
          class: 'muted small',
          text: '⏳ Timeline Sort Mini-Game: Click the 4 historical milestones in chronological order from earliest (#1) to latest (#4). Click a placed card to remove it.',
        }),
        trayArea,
        poolArea,
        el('div', { class: 'lp-check-row' }, [checkBtn]),
      ]);
    } else if (ex.type === 'chess-board' || ex.type === 'chess-spar') {
      const isSpar = ex.type === 'chess-spar';
      const sparSteps = ex.steps ?? [];
      let sparMoveIndex = 0;
      let boardState = {
        ...(isSpar ? sparSteps[0]?.board ?? {} : ex.board ?? ex.pieces ?? {}),
      };
      let selectedSquare = null;
      let lastMoveSquares = [];

      const boardContainer = el('div', { class: 'lp-chess-board-wrap' });
      const coachNoticeSlot = el('div', {
        class: 'lp-chess-coach-slot',
        role: 'status',
        'aria-live': 'polite',
      });

      function showChessCoachNotice(kind, titleText, bodyText, betterText = '', lifeText = '') {
        render(
          coachNoticeSlot,
          el('div', { class: `lp-chess-coach-banner is-${kind}` }, [
            el('strong', { class: 'lp-chess-coach-title', text: titleText }),
            el('p', { class: 'small', style: 'margin: 0.25rem 0 0;', text: bodyText }),
            betterText
              ? el('p', {
                  class: 'small lp-chess-better-hint',
                  style: 'margin: 0.3rem 0 0; font-weight: 600;',
                  text: `💡 Better Move & Why: ${betterText}`,
                })
              : null,
            lifeText ? el('p', { class: 'small lp-life-note', text: lifeText }) : null,
          ]),
        );
      }

      showChessCoachNotice(
        'info',
        isSpar
          ? `🤖 Play Yourself vs. Coach Bot (Move 1 of ${sparSteps.length})`
          : `♟️ Tactical Pattern: ${ex.motif ?? 'Find the Best Move'}`,
        isSpar
          ? `${sparSteps[0]?.instruction ?? ''} — Click a White piece (♔♕♖♗♘♙), then click its destination square.`
          : `${ex.conceptSummary ?? ''} — Click a White piece (♔♕♖♗♘♙), then click its destination square.`,
      );

      function handleSquareClick(sq) {
        if (stepLocked) return;
        const pieceAtSq = boardState[sq];
        const isWhitePiece = pieceAtSq && pieceAtSq.startsWith('w');

        if (!selectedSquare) {
          if (isWhitePiece) {
            selectedSquare = sq;
            renderChessBoard();
          } else {
            showChessCoachNotice(
              'info',
              'Select a White piece first',
              'You are playing as White (♔♕♖♗♘♙). Click one of your White pieces to choose which piece to move.',
            );
          }
          return;
        }

        if (selectedSquare === sq) {
          selectedSquare = null;
          renderChessBoard();
          return;
        }

        if (isWhitePiece) {
          selectedSquare = sq;
          renderChessBoard();
          return;
        }

        const fromSq = selectedSquare;
        const toSq = sq;
        const movingPiece = boardState[fromSq];
        selectedSquare = null;

        if (!isSpar) {
          // Single-move Tactical Board Puzzle with specific mistake/blunder coaching
          if (fromSq === ex.from && toSq === ex.to) {
            boardState[toSq] = movingPiece;
            delete boardState[fromSq];
            applyMoveEffects(boardState, ex.effects);
            lastMoveSquares = [fromSq, toSq];
            renderChessBoard();
            showChessCoachNotice(
              'good',
              `✓ Brilliant! ${ex.bestMoveNotation ?? `${fromSq}→${toSq}`}`,
              ex.successCoach ?? ex.explanation,
            );
            handleStepOutcome(
              true,
              ex.successCoach ?? ex.explanation,
              ex.bestMoveNotation ?? `${fromSq}→${toSq}`,
            );
          } else {
            const lostLife = registerMistake(item);
            const moveKey = `${fromSq}-${toSq}`;
            const specificHint = ex.mistakeHints?.[moveKey];
            const whyBad = specificHint
              ? specificHint
              : `Playing ${fromSq} → ${toSq} misses the ${ex.motif} pattern and gives Black time to defend or counter-attack.`;
            showChessCoachNotice(
              'mistake',
              `⚠️ Mistake Notice (${fromSq} → ${toSq})`,
              whyBad,
              ex.defaultMistake ??
                `Move your ${CHESS_PIECE_SYMBOLS[boardState[ex.from]] ?? 'piece'} from ${ex.from} to ${ex.to} (${ex.bestMoveNotation ?? ''}). Try it on the board!`,
              mistakeNote(lostLife),
            );
            renderChessBoard();
            if (outOfLives()) showLivesGate();
          }
        } else {
          // Multi-Move Interactive "Play Yourself vs. Coach Bot"
          const currentStep = sparSteps[sparMoveIndex];
          if (!currentStep) return;

          if (fromSq === currentStep.from && toSq === currentStep.to) {
            if (sparMoveIndex + 1 < sparSteps.length) {
              const prevReply = currentStep.opponentReplyText;
              sparMoveIndex += 1;
              const nextStep = sparSteps[sparMoveIndex];
              boardState = { ...(nextStep.board ?? {}) };
              lastMoveSquares = [fromSq, toSq];
              renderChessBoard();
              showChessCoachNotice(
                'good',
                `✓ Strong Move (${fromSq} → ${toSq})! Now Move ${sparMoveIndex + 1} of ${sparSteps.length}`,
                `${prevReply} — ${nextStep.instruction}`,
              );
            } else {
              boardState[toSq] = movingPiece;
              delete boardState[fromSq];
              applyMoveEffects(boardState, currentStep.effects);
              lastMoveSquares = [fromSq, toSq];
              renderChessBoard();
              showChessCoachNotice(
                'good',
                `🏆 Combination Complete (${fromSq} → ${toSq})!`,
                currentStep.opponentReplyText,
              );
              handleStepOutcome(
                true,
                `${currentStep.opponentReplyText} ${ex.explanation ?? ''}`,
                `${fromSq}→${toSq}`,
              );
            }
          } else {
            const lostLife = registerMistake(item);
            showChessCoachNotice(
              'mistake',
              `⚠️ Coach Notice: Why ${fromSq} → ${toSq} is a mistake here`,
              `Playing ${fromSq} → ${toSq} lets Coach Bot escape the ${ex.motif ?? 'tactical'} pressure or counter-attack.`,
              `${currentStep.mistakeCoach} (Your piece was returned so you can play the stronger move!)`,
              mistakeNote(lostLife),
            );
            renderChessBoard();
            if (outOfLives()) showLivesGate();
          }
        }
      }

      function renderChessBoard() {
        const rows = CHESS_RANKS.map((rank, rIdx) =>
          el(
            'div',
            { class: 'lp-chess-row' },
            CHESS_FILES.map((file, fIdx) => {
              const sq = `${file}${rank}`;
              const pieceCode = boardState[sq] ?? null;
              const isLight = (rIdx + fIdx) % 2 === 0;
              const isSelected = selectedSquare === sq;
              const isLastMove = lastMoveSquares.includes(sq);
              const isWhitePiece = pieceCode?.startsWith('w');

              return el(
                'button',
                {
                  type: 'button',
                  class: `lp-chess-sq ${isLight ? 'is-light' : 'is-dark'}${isSelected ? ' is-selected' : ''}${isLastMove ? ' is-last-move' : ''}${pieceCode ? (isWhitePiece ? ' has-white-piece' : ' has-black-piece') : ''}`,
                  'aria-label': `Square ${sq}${pieceCode ? ` (${pieceCode})` : ''}`,
                  onClick: () => handleSquareClick(sq),
                },
                [
                  fIdx === 0
                    ? el('span', { class: 'lp-chess-coord-rank', text: rank })
                    : null,
                  rIdx === 7
                    ? el('span', { class: 'lp-chess-coord-file', text: file })
                    : null,
                  pieceCode
                    ? el('span', {
                        class: `lp-chess-piece ${isWhitePiece ? 'is-white' : 'is-black'}`,
                        html: buildChessPieceSvg(pieceCode),
                      })
                    : null,
                ],
              );
            }),
          ),
        );

        render(
          boardContainer,
          el('div', { class: 'lp-chess-board', role: 'grid', 'aria-label': 'Interactive 8x8 Chessboard' }, rows),
        );
      }

      renderChessBoard();

      exerciseBody = el('div', { class: 'lp-exercise-body lp-chess-exercise-body' }, [
        boardContainer,
        coachNoticeSlot,
      ]);
    } else if (ex.type === 'multiple-choice') {
      let selectedOption = null;
      const optionButtons = [];
      const signal = morseSession && ex.morse ? buildSignalPanel(ex, morseSession) : null;
      const speakable = ex.speak?.text && canSpeak() ? ex.speak : null;
      const canHearFirst = Boolean(speakable && String(ex.sourcePhrase ?? '').includes(speakable.text));
      const checkBtn = el('button', {
        type: 'button',
        class: 'primary lp-check-btn',
        disabled: 'disabled',
        text: 'Check Answer',
        onClick: () => {
          if (!selectedOption || stepLocked) return;
          checkBtn.hidden = true;
          const ok = selectedOption === ex.answer;
          for (const b of optionButtons) {
            if (b.dataset.val === ex.answer) b.classList.add('is-correct');
            else if (b.dataset.val === selectedOption && !ok) b.classList.add('is-wrong');
            b.disabled = true;
          }
          signal?.reveal();
          handleStepOutcome(ok, ex.explanation, answerDisplay(ex.answer), { speak: speakable });
        },
      });

      for (const opt of ex.options) {
        const showGlyphs = Boolean(morseSession) && isGlyphText(opt);
        const btn = el(
          'button',
          {
            type: 'button',
            class: `lp-choice-btn${showGlyphs ? ' is-glyph' : ''}`,
            dataset: { val: opt },
            onClick: () => {
              if (stepLocked) return;
              selectedOption = opt;
              for (const b of optionButtons) {
                b.classList.toggle('is-selected', b === btn);
              }
              checkBtn.disabled = false;
            },
          },
          [showGlyphs ? buildOptionContent(opt) : el('span', { text: opt })],
        );
        optionButtons.push(btn);
      }

      exerciseBody = el('div', { class: 'lp-exercise-body' }, [
        signal?.node,
        ex.sourcePhrase
          ? el('div', { class: 'lp-speech-bubble' }, [
              el('span', { class: 'lp-speaker-icon', 'aria-hidden': 'true', text: '💬' }),
              el('strong', { class: 'lp-source-phrase', text: ex.sourcePhrase }),
              canHearFirst ? buildSpeakButton(speakable.text, speakable.lang) : null,
            ])
          : null,
        el('div', { class: 'lp-choices-grid' }, optionButtons),
        el('div', { class: 'lp-check-row' }, [checkBtn]),
      ]);
      signal?.autoplay();
    } else if (ex.type === 'morse-tap' && morseSession) {
      exerciseBody = buildTapBody(ex, morseSession, {
        onResult: (ok) => handleStepOutcome(ok, ex.explanation, buildGlyphs(ex.answer)),
      });
    } else if (ex.type === 'fill-blank') {
      let selectedWord = null;
      const blankChip = el('span', { class: 'lp-blank-slot', text: '______' });
      const optionBtns = [];
      const checkBtn = el('button', {
        type: 'button',
        class: 'primary lp-check-btn',
        disabled: 'disabled',
        text: 'Check Answer',
        onClick: () => {
          if (!selectedWord || stepLocked) return;
          checkBtn.hidden = true;
          const ok = selectedWord === ex.answer;
          blankChip.classList.add(ok ? 'is-correct' : 'is-wrong');
          for (const b of optionBtns) {
            if (b.dataset.val === ex.answer) b.classList.add('is-correct');
            else if (b.dataset.val === selectedWord && !ok) b.classList.add('is-wrong');
            b.disabled = true;
          }
          handleStepOutcome(ok, ex.explanation, ex.answer);
        },
      });

      for (const opt of ex.options) {
        const btn = el('button', {
          type: 'button',
          class: 'lp-word-tile',
          dataset: { val: opt },
          text: opt,
          onClick: () => {
            if (stepLocked) return;
            selectedWord = opt;
            blankChip.textContent = opt;
            blankChip.classList.add('is-filled');
            for (const b of optionBtns) b.classList.toggle('is-selected', b === btn);
            checkBtn.disabled = false;
          },
        });
        optionBtns.push(btn);
      }

      exerciseBody = el('div', { class: 'lp-exercise-body' }, [
        el('div', { class: 'lp-sentence-card' }, [
          el('p', { class: 'lp-fill-sentence' }, [
            el('span', { text: `${ex.sentenceBefore} ` }),
            blankChip,
            el('span', { text: ` ${ex.sentenceAfter}` }),
          ]),
          ex.translationHint
            ? el('p', { class: 'muted small', text: `Context: "${ex.translationHint}"` })
            : null,
        ]),
        el('div', { class: 'lp-word-bank' }, optionBtns),
        el('div', { class: 'lp-check-row' }, [checkBtn]),
      ]);
    } else if (ex.type === 'word-bank') {
      const chosenIndices = [];
      const answerArea = el('div', {
        class: 'lp-answer-tray',
        'aria-label': 'Your built answer',
      });
      const bankArea = el('div', {
        class: 'lp-word-bank',
        'aria-label': 'Available tiles',
      });

      const checkBtn = el('button', {
        type: 'button',
        class: 'primary lp-check-btn',
        disabled: 'disabled',
        text: 'Check Answer',
        onClick: () => {
          if (chosenIndices.length === 0 || stepLocked) return;
          checkBtn.hidden = true;
          const userSentence = chosenIndices.map((i) => ex.tokens[i]).join(' ');
          const expectedSentence = ex.answerTokens.join(' ');
          const ok = userSentence === expectedSentence;
          answerArea.classList.add(ok ? 'is-correct' : 'is-wrong');
          handleStepOutcome(ok, ex.explanation, expectedSentence);
        },
      });

      function syncWordBankUI() {
        checkBtn.disabled = chosenIndices.length === 0;
        if (chosenIndices.length === 0) {
          render(
            answerArea,
            el('span', {
              class: 'muted small lp-tray-placeholder',
              text: 'Tap tiles below in order to build your answer...',
            }),
          );
        } else {
          render(
            answerArea,
            chosenIndices.map((tokenIdx, pos) =>
              el('button', {
                type: 'button',
                class: 'lp-word-tile is-placed',
                text: ex.tokens[tokenIdx],
                'aria-label': `Remove "${ex.tokens[tokenIdx]}"`,
                onClick: () => {
                  if (stepLocked) return;
                  chosenIndices.splice(pos, 1);
                  syncWordBankUI();
                },
              }),
            ),
          );
        }

        render(
          bankArea,
          ex.tokens.map((tok, idx) => {
            const isUsed = chosenIndices.includes(idx);
            return el('button', {
              type: 'button',
              class: `lp-word-tile${isUsed ? ' is-used' : ''}`,
              disabled: isUsed ? 'disabled' : null,
              text: tok,
              onClick: () => {
                if (stepLocked || isUsed) return;
                chosenIndices.push(idx);
                syncWordBankUI();
              },
            });
          }),
        );
      }

      syncWordBankUI();

      exerciseBody = el('div', { class: 'lp-exercise-body' }, [
        el('div', { class: 'lp-speech-bubble' }, [
          el('span', { class: 'lp-speaker-icon', 'aria-hidden': 'true', text: '🗣️' }),
          el('strong', { class: 'lp-source-phrase', text: ex.sourcePhrase }),
        ]),
        answerArea,
        bankArea,
        el('div', { class: 'lp-check-row' }, [checkBtn]),
      ]);
    } else if (ex.type === 'match-pairs') {
      const pairs = ex.pairs ?? [];
      const matchedSet = new Set();
      let selectedLeftIdx = null;
      let selectedRightIdx = null;

      // Deterministic shuffle of right column
      const rightOrder = pairs.map((p, idx) => ({ text: p.right, pairIdx: idx }));
      for (let i = rightOrder.length - 1; i > 0; i -= 1) {
        const j = (i * 3 + 1) % (i + 1);
        [rightOrder[i], rightOrder[j]] = [rightOrder[j], rightOrder[i]];
      }

      const gridWrap = el('div', { class: 'lp-match-grid' });
      const matchHintSlot = el('p', {
        class: 'muted small',
        text: 'Tap an item on the left, then tap its matching partner on the right.',
      });

      function matchTile(label, { isDone, isSel, onClick }) {
        const showGlyphs = Boolean(morseSession) && isGlyphText(label);
        return el(
          'button',
          {
            type: 'button',
            class: `lp-match-tile${showGlyphs ? ' is-glyph' : ''}${isDone ? ' is-matched' : ''}${isSel ? ' is-selected' : ''}`,
            disabled: isDone ? 'disabled' : null,
            onClick,
          },
          [showGlyphs ? buildGlyphs(label) : label],
        );
      }

      function tryMatch() {
        if (selectedLeftIdx === null || selectedRightIdx === null) return;
        if (selectedLeftIdx === selectedRightIdx) {
          matchedSet.add(selectedLeftIdx);
          selectedLeftIdx = null;
          selectedRightIdx = null;
          matchHintSlot.textContent = `✓ Matched ${matchedSet.size} of ${pairs.length} pairs!`;
          renderMatchColumns();
          if (matchedSet.size === pairs.length) {
            handleStepOutcome(true, ex.explanation, '');
          }
        } else {
          const lostLife = registerMistake(item);
          const expectedPartner = pairs[selectedLeftIdx]?.right ?? '';
          const partnerText =
            morseSession && isGlyphText(expectedPartner)
              ? `${expectedPartner} (${patternAriaLabel(glyphsToPattern(expectedPartner))})`
              : `"${expectedPartner}"`;
          const note = mistakeNote(lostLife);
          matchHintSlot.textContent = `💡 Not a match — "${pairs[selectedLeftIdx]?.left}" pairs with ${partnerText}. Try again!${note ? ` ${note}` : ''}`;
          selectedLeftIdx = null;
          selectedRightIdx = null;
          renderMatchColumns();
          if (outOfLives()) showLivesGate();
        }
      }

      function renderMatchColumns() {
        const leftCol = el(
          'div',
          { class: 'lp-match-col' },
          pairs.map((p, idx) =>
            matchTile(p.left, {
              isDone: matchedSet.has(idx),
              isSel: selectedLeftIdx === idx,
              onClick: () => {
                if (stepLocked || matchedSet.has(idx)) return;
                selectedLeftIdx = idx;
                renderMatchColumns();
                tryMatch();
              },
            }),
          ),
        );

        const rightCol = el(
          'div',
          { class: 'lp-match-col' },
          rightOrder.map((entry) =>
            matchTile(entry.text, {
              isDone: matchedSet.has(entry.pairIdx),
              isSel: selectedRightIdx === entry.pairIdx,
              onClick: () => {
                if (stepLocked || matchedSet.has(entry.pairIdx)) return;
                selectedRightIdx = entry.pairIdx;
                renderMatchColumns();
                tryMatch();
              },
            }),
          ),
        );

        render(gridWrap, [leftCol, rightCol]);
      }

      renderMatchColumns();

      exerciseBody = el('div', { class: 'lp-exercise-body' }, [
        matchHintSlot,
        gridWrap,
      ]);
    }

    const { isThemeEnabled, themeClass, eraMeta, style } = getRunnerThemeMeta();
    const runnerEl = el(
      'section',
      {
        class: `lp-lesson-runner lp-mode-${modeId}${themeClass}`,
        style,
        // Browsers only start audio after a tap, so the first tap anywhere in a Morse level unlocks it.
        onPointerdown: morseSession ? () => morseSession.audio.unlock() : null,
      },
      [
        // Lesson Top Bar: Exit, Progress Bar + Step Dots, Theme Toggle, daily lives
        el('div', { class: 'lp-lesson-topbar' }, [
          el('button', {
            type: 'button',
            class: 'ghost small',
            text: '✕ Exit Lesson',
            title: hasLives() ? 'Leaving does not give lives back' : null,
            onClick: () => finish(onAbandon),
          }),
          el(
            'div',
            {
              class: 'lp-progress-track',
              'aria-label': `Step ${stepIndex + 1} of ${queue.length}`,
            },
            [el('div', { class: 'lp-progress-fill', style: `width: ${progressPct}%;` })],
          ),
          el(
            'div',
            { class: 'lp-step-dots', 'aria-hidden': 'true' },
            queue.map((entry, i) =>
              el('span', {
                class: `lp-step-dot${i < stepIndex ? ' is-done' : i === stepIndex ? ' is-current' : ''}${entry.retry ? ' is-retry' : ''}`,
                text: i < stepIndex ? '✓' : entry.retry ? '↻' : String(i + 1),
              }),
            ),
          ),
          learningPath?.toggleModeTheme
            ? el('button', {
                type: 'button',
                class: `lp-theme-toggle-btn lp-theme-toggle-compact${isThemeEnabled ? ' is-active' : ''}`,
                'aria-pressed': String(isThemeEnabled),
                title: 'Toggle path theme background',
                text: `🎨 Theme: ${isThemeEnabled ? 'ON' : 'OFF'}`,
                onClick: (e) => {
                  const nextOn = learningPath.toggleModeTheme(modeId);
                  e.currentTarget.setAttribute('aria-pressed', String(nextOn));
                  e.currentTarget.classList.toggle('is-active', nextOn);
                  e.currentTarget.textContent = `🎨 Theme: ${nextOn ? 'ON' : 'OFF'}`;
                  const nextMeta = getRunnerThemeMeta();
                  runnerEl.className = `lp-lesson-runner lp-mode-${modeId}${nextMeta.themeClass}`;
                  if (nextMeta.style) runnerEl.setAttribute('style', nextMeta.style);
                  else runnerEl.removeAttribute('style');
                  onThemeToggle?.(modeId, lesson);
                },
              })
            : null,
          hasLives()
            ? heartsSlot
            : el('span', {
                class: 'badge',
                title: 'This level does not use up your daily lives',
                text: practiceNote || '♾️ Free practice',
              }),
        ]),

        // Command Prompt Title Bar inside Code & Logic lesson runner when theme is active
        isThemeEnabled && modeId === 'code-logic'
          ? el('div', { class: 'lp-cmd-window-bar' }, [
              el('div', { class: 'lp-cmd-title-left' }, [
                el('span', { class: 'lp-cmd-icon', 'aria-hidden': 'true', text: 'C:\\>' }),
                el('strong', {
                  text: `Command Prompt — ${course.runCmd} · Level ${lesson.levelNumber} (Step ${stepIndex + 1}/${queue.length})`,
                }),
              ]),
              el('div', { class: 'lp-cmd-win-controls', 'aria-hidden': 'true' }, [
                el('span', { class: 'lp-cmd-ctrl', text: '─' }),
                el('span', { class: 'lp-cmd-ctrl', text: '□' }),
                el('span', { class: 'lp-cmd-ctrl is-close', text: '✕' }),
              ]),
            ])
          : null,

        // Tip Bar (with Era or Flag context when themed)
        el('div', { class: 'lp-lesson-tip-bar' }, [
          el('span', {
            class: 'badge badge-accent',
            text:
              modeId === 'world-history' && eraMeta
                ? `${eraMeta.icon} ${eraMeta.eraSpan} · ${lesson.title}`
                : modeId === 'language-learning' && course.sourceLanguageFlag
                  ? `${course.sourceLanguageFlag} → ${course.flag} ${lesson.title}`
                  : `${course.flag} ${lesson.title}`,
          }),
          el('span', { class: 'muted small', text: `💡 Tip: ${lesson.tip}` }),
        ]),

        morseSession ? buildMorseSettings(morseSession) : null,

        // Exercise Prompt Heading
        el('div', { class: 'lp-exercise-card' }, [
          el('div', { class: 'lp-exercise-card-head' }, [
            el('span', {
              class: 'section-label',
              text: `Step ${stepIndex + 1} of ${queue.length}${item.retry ? ' · second try' : ''}`,
            }),
            modeId === 'world-history' && eraMeta
              ? el('span', {
                  class: 'badge',
                  text: `${eraMeta.icon} ${eraMeta.atmosphereLabel}`,
                })
              : null,
          ]),
          el('h2', { class: 'lp-exercise-prompt', text: ex.prompt ?? ex.title ?? '' }),
          exerciseBody,
          feedbackSlot,
        ]),
      ],
    );

    render(container, runnerEl);
  }

  renderStep();
}

export { render, getHistoryEraVisualMeta, buildHistoryAnimatedSvg, buildChessPieceSvg, buildCountryFlagSvg };
