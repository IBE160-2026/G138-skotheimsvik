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
              reveal.hints.map((h) => el('li', { text: h })),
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

  const orderedCategories = preferences
    ? preferences.sortCategories(categories, user)
    : categories;
  const favoritesList = preferences ? preferences.getFavorites(user) : [];

  const cards = orderedCategories.map((category) => {
    const isWordRush = category.id === 'word-rush';
    const trainers = registry.trainersIn(category.id);
    const total = trainers.reduce((sum, trainer) => sum + variantsFor(trainer).length, 0);
    const spent = trainers.reduce(
      (sum, trainer) => sum + progress.spentVariants(trainer.id, today).length,
      0,
    );
    const isCompleted = total > 0 && spent >= total;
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
        class: `card category-card${isWordRush ? ' category-card-word-rush' : ''}${isFav ? ' category-card-favorite' : ''}`,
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
                    disabled: favIndex === 0,
                    title: 'Move earlier in favorites',
                    'aria-label': `Move ${category.name} earlier in favorites`,
                    text: '↑',
                    onClick: () => onMoveFavorite(category.id, -1),
                  }),
                  el('span', { class: 'fav-rank-badge', text: `#${favIndex + 1}` }),
                  el('button', {
                    type: 'button',
                    class: 'fav-order-btn',
                    disabled: favIndex === favoritesList.length - 1,
                    title: 'Move later in favorites',
                    'aria-label': `Move ${category.name} later in favorites`,
                    text: '↓',
                    onClick: () => onMoveFavorite(category.id, 1),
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
                    class: `fav-toggle-btn${isFav ? ' is-favorited' : ''}`,
                    'aria-pressed': String(isFav),
                    title: isFav ? 'Remove from favorites' : 'Favorite gamemode (pins to top)',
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
                )
              : null,
            el('span', {
              class: 'remaining-pill',
              text: isCompleted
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
                        class: `reaction-btn reaction-like${reaction.userVote === 'like' ? ' is-active' : ''}`,
                        'aria-pressed': String(reaction.userVote === 'like'),
                        title: 'Upvote this gamemode (1 vote per user)',
                        'aria-label': `Like ${category.name} (${reaction.likes})`,
                        onClick: () => onVote(category.id, 'like'),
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
                        'aria-label': `Dislike ${category.name} (${reaction.dislikes})`,
                        onClick: () => onVote(category.id, 'dislike'),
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
            text: `Open ${category.name}`,
            onClick: () => onCategory(category.id),
          }),
        ]),
      ],
    );
  });

  const activeLangId = learningPath?.getActiveLanguage?.() ?? 'no';
  const activeCourse = learningPath?.getCourse?.(activeLangId) ?? null;
  const lpSummary = learningPath?.getSummary?.(activeLangId, today) ?? null;

  return el('section', {}, [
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

    onOpenLearningPath
      ? el('div', { class: 'card learning-path-home-callout', style: 'margin-bottom: 1.35rem; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem; border-color: var(--accent);' }, [
          el('div', { style: 'display: flex; flex-direction: column; gap: 0.25rem;' }, [
            el('div', { style: 'display: inline-flex; align-items: center; gap: 0.5rem; flex-wrap: wrap;' }, [
              el('span', { class: 'lp-badge', text: 'NEW · Learning Path' }),
              el('span', { class: 'muted small', text: '🇳🇴 Norwegian & 🇬🇧 English · 1 lesson/day · ∞ Time · ❤️ 5 Hearts' }),
            ]),
            el('h2', { style: 'margin: 0.15rem 0 0; font-size: 1.15rem;', text: activeCourse ? `Continue ${activeCourse.flag} ${activeCourse.name} (${lpSummary?.completedCount ?? 0}/${lpSummary?.totalLessons ?? 5} lessons)` : 'Structured Language Learning Over Time' }),
            el('p', { class: 'muted small', style: 'margin: 0;', text: 'Switch between Norwegian and English anytime with saved progress — Duolingo-style stepping stones.' }),
          ]),
          el('button', {
            type: 'button',
            class: 'primary',
            text: 'Open Learning Path →',
            onClick: () => onOpenLearningPath(),
          }),
        ])
      : null,

    el('div', { class: 'grid' }, cards),
  ]);
}

/** One category's trainers (FR-2). */
export function categoryView({ today, category, trainers, progress, onTrainer, onBack }) {
  return el('section', {}, [
    el('button', { type: 'button', class: 'ghost back', text: '← All categories', onClick: onBack }),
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
          el('h2', { text: trainer.name }),
          el('p', { class: 'muted', text: trainer.description }),
          el('p', { class: 'mode-label', text: modeLabel }),
          el('p', {
            class: 'remaining',
            text: isCompleted
              ? 'Completed'
              : variants.length === 1
                ? `${spent.length} / 1 attempt today`
                : `${variants.length - spent.length} of ${variants.length} left today`,
          }),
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
  adminMode = false,
  onPlay,
  onPractice,
  onLeaderboard,
  onBack,
}) {
  const variants = variantsFor(trainer);
  const spentList = progress.spentVariants(trainer.id, today);
  const spent = new Set(spentList);
  const isSingleAttempt = variants.length === 1;
  const isCompleted = spentList.length >= variants.length;
  const hasPractice = !trainer.noPractice;
  const axisLabel = VARIANT_AXIS_LABEL[trainer.variantKind] ?? 'Level';

  const options = variants.map((key) => {
    const played = spent.has(key);
    const best = progress.personalBest(trainer.id, key);
    return el('article', { class: `card variant-card${played && !adminMode ? ' variant-done' : ''}` }, [
      trainer.variantKind === 'band'
        ? el('span', { class: `band-stripe band-${key}`, 'aria-hidden': 'true' })
        : null,
      el('h3', { text: labelFor(trainer, key) }),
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
        isSingleAttempt ? meter(played ? 1 : 0, 1) : null,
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
    el('button', { type: 'button', class: 'ghost back', text: '← Back', onClick: onBack }),
    el('h1', { text: trainer.name }),
    el('p', { class: 'muted', text: trainer.description }),
    isSingleAttempt
      ? el('div', { class: 'card', style: 'margin-bottom: 1rem;' }, [
          el('div', { class: 'category-card-top' }, [
            el('strong', { text: 'Daily Attempt Progress' }),
            el('span', {
              class: 'remaining-pill',
              text: isCompleted
                ? adminMode
                  ? 'Completed (Admin Unlimited)'
                  : 'Completed'
                : '0 / 1 attempt used',
            }),
          ]),
          hasPractice
            ? el('p', {
                class: 'muted small practice-status',
                text: 'Practice mode available',
              })
            : null,
          meter(spentList.length, variants.length),
        ])
      : null,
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
  'figure-pairs': {
    title: 'Figure Pairs',
    heading: 'Figure Pairs Leaderboards',
    subtitle: 'Ranked by fewest attempts used before connecting all figures on today’s board.',
    playButton: 'Play Today’s Figure Pairs',
    variantKey: 'daily',
    dailyTab: 'Fewest Tries Today',
    allTimeTab: 'All-Time Fewest Tries',
    dailyCol: 'Attempts (Tries)',
    allTimeCol: 'Best Run (Tries)',
    allTimeCaption:
      'Ranked by fewest attempts used in a completed daily board and total rounds completed.',
  },
  'famous-people': {
    title: 'People Guesser',
    heading: 'People Guesser Leaderboards',
    subtitle: 'Ranked by most people guessed today and all-time in People Guesser.',
    playButton: 'Play Today’s People Guesser',
    variantKey: 'all',
    dailyTab: 'Most Guesses Today',
    allTimeTab: 'All-Time Most Guesses',
    dailyCol: 'People Guessed',
    allTimeCol: 'Total Guesses',
    allTimeCaption:
      'Cumulative people guessed and single-run personal bests across all daily People Guesser challenges.',
  },
  'connection-grid': {
    title: 'ConnectionGrid',
    heading: 'ConnectionGrid Leaderboards',
    subtitle: 'Ranked by the most hidden 4-word categories solved today and all-time.',
    playButton: 'Play Today’s ConnectionGrid',
    variantKey: 'daily',
    dailyTab: 'Most Groups Solved Today',
    allTimeTab: 'All-Time Groups Solved',
    dailyCol: 'Groups Solved',
    allTimeCol: 'Total Groups',
    allTimeCaption:
      'Cumulative 4-word groups solved and single-run personal bests across all daily ConnectionGrid challenges.',
  },
  'flag-guesser': {
    title: 'Flag Guesser',
    heading: 'Flag Guesser Leaderboards',
    subtitle: 'Ranked by daily flag identification accuracy, speed, and all-time flags solved.',
    playButton: 'Play Today’s Flag Guesser',
    variantKey: 'daily',
    dailyTab: 'Today’s Flag Solvers',
    allTimeTab: 'All-Time Flags Solved',
    dailyCol: 'Score',
    allTimeCol: 'Total Solved',
    allTimeCaption:
      'Cumulative daily flags identified across all Flag Guesser challenges.',
  },
  'outline-guesser': {
    title: 'Country Guesser',
    heading: 'Country Guesser Leaderboards',
    subtitle: 'Ranked by daily country outline solves and fastest completion times.',
    playButton: 'Play Today’s Country Guesser',
    variantKey: 'daily',
    dailyTab: 'Today’s Country Solvers',
    allTimeTab: 'All-Time Countries Solved',
    dailyCol: 'Score',
    allTimeCol: 'Total Solved',
    allTimeCaption:
      'Cumulative country outlines identified across all daily Country Guesser challenges.',
  },
  'capital-guesser': {
    title: 'Capital Guesser',
    heading: 'Capital Guesser Leaderboards',
    subtitle: 'Ranked by daily capital city solves and fastest completion times.',
    playButton: 'Play Today’s Capital Guesser',
    variantKey: 'daily',
    dailyTab: 'Today’s Capital Solvers',
    allTimeTab: 'All-Time Capitals Solved',
    dailyCol: 'Score',
    allTimeCol: 'Total Solved',
    allTimeCaption:
      'Cumulative capital cities identified across all daily Capital Guesser challenges.',
  },
  'border-hop': {
    title: 'Border Hop',
    heading: 'Border Hop Leaderboards',
    subtitle: 'Ranked by the most overland border crossings connected today and all-time.',
    playButton: 'Play Today’s Border Hop',
    variantKey: 'daily',
    dailyTab: 'Today’s Route Solvers',
    allTimeTab: 'All-Time Hops Connected',
    dailyCol: 'Hops Connected',
    allTimeCol: 'Total Hops',
    allTimeCaption:
      'Cumulative border hops connected and personal bests across all daily Border Hop challenges.',
  },
};

function renderLeaderboardTable(rows, currentUser, mode = 'daily', trainerId = 'word-rush') {
  const meta = LEADERBOARD_MODES[trainerId] ?? LEADERBOARD_MODES['word-rush'];
  const isFigurePairs = trainerId === 'figure-pairs';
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
                  ? 'Avg Tries / Rounds'
                  : 'Personal Best'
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
              ]),
            ]),
            el('td', {
              class: 'score-cell',
              text: String(
                mode === 'all-time'
                  ? isFigurePairs
                    ? `${row.bestScore} tries`
                    : row.totalWords
                  : isFigurePairs
                    ? `${row.score} tries`
                    : row.score,
              ),
            }),
            el('td', {
              class: 'meta-cell',
              text:
                mode === 'all-time'
                  ? isFigurePairs
                    ? `${avgTries} avg · ${row.roundsPlayed}d`
                    : `${row.bestScore} best · ${row.roundsPlayed}d`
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

  // Last 7 days quick date selector for daily leaderboard
  const recentDates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(`${today}T12:00:00Z`);
    d.setUTCDate(d.getUTCDate() - i);
    return d.toISOString().slice(0, 10);
  });

  return el('section', { class: 'leaderboards-screen' }, [
    el('button', { type: 'button', class: 'ghost back', text: '← Back', onClick: onBack }),
    el('div', { class: 'leaderboard-hero' }, [
      el('div', {}, [
        el('div', { class: 'leaderboard-title-row' }, [
          el('h1', { text: meta.heading }),
          el('span', { class: 'live-sync-pill', title: 'Synced across all devices in real time' }, [
            el('span', { class: 'live-sync-dot', 'aria-hidden': 'true' }),
            el('span', { text: 'Live Sync' }),
          ]),
        ]),
        el('p', { class: 'muted' }, [meta.subtitle]),
      ]),
      el('div', { class: 'row-actions' }, [
        onRefresh
          ? el('button', {
              type: 'button',
              class: 'ghost small',
              text: '↻ Sync Now',
              onClick: () => onRefresh(),
            })
          : null,
        onPlayToday
          ? el('button', {
              type: 'button',
              class: 'primary',
              text: meta.playButton,
              onClick: () => onPlayToday(trainerId),
            })
          : null,
      ]),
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

/** Archive: every past day, with what is left per trainer and variant (FR-39). */
export function archiveView({ entries, adminMode = false, onPlay, onBack }) {
  if (entries.length === 0) {
    return el('section', {}, [
      el('h1', { text: 'Archive' }),
      el('p', { class: 'muted', text: 'No earlier puzzles yet — come back tomorrow.' }),
    ]);
  }

  return el('section', {}, [
    el('button', { type: 'button', class: 'ghost back', text: '← Back', onClick: onBack }),
    el('h1', { text: 'Archive' }),
    el('p', { class: 'muted' }, [
      'Every day you have not played yet. Archive rounds count towards your history exactly like today’s.',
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
 * Learning Path tab view — Duolingo-inspired stepping-stone language curriculum.
 * Supports switching between Norwegian ("no") and English ("en") at any time with
 * independent saved progress, 1 lesson per day per language, infinite time, and 5 hearts.
 */
export function learningPathView({
  today,
  learningPath,
  adminUnlocked = false,
  onSwitchLanguage,
  onStartLesson,
}) {
  const courses = learningPath.getAllCourses();
  const activeLangId = learningPath.getActiveLanguageId();
  const course = learningPath.getCourse(activeLangId);
  const prog = learningPath.getLanguageProgress(activeLangId);
  const statuses = learningPath.getLessonStatuses(activeLangId, adminUnlocked);
  const canPlay = learningPath.canPlayToday(activeLangId, today, adminUnlocked);
  const nextLesson = learningPath.getNextLesson(activeLangId);
  const allLessons = learningPath.getAllLessonsFlat(activeLangId);
  const completedCount = Object.keys(prog.completedLessons ?? {}).length;

  // Winding stepping-stone offsets (left / center / right)
  const STEP_OFFSETS = ['offset-center', 'offset-left', 'offset-center', 'offset-right'];

  return el('section', { class: 'learning-path-screen' }, [
    // Top Hero & Language Switcher
    el('div', { class: 'lp-hero' }, [
      el('div', { class: 'lp-hero-text' }, [
        el('span', { class: 'hero-eyebrow', text: 'Structured Long-Term Learning' }),
        el('h1', { class: 'hero-title', text: 'Language Learning Path' }),
        el('p', { class: 'hero-subtitle', text: course.tagline }),
      ]),

      el('div', { class: 'lp-lang-switcher', role: 'group', 'aria-label': 'Select language course' },
        courses.map((c) => {
          const isCurrent = c.id === activeLangId;
          const langProg = learningPath.getLanguageProgress(c.id);
          const langCompleted = Object.keys(langProg.completedLessons ?? {}).length;
          const langTotal = learningPath.getAllLessonsFlat(c.id).length;
          return el(
            'button',
            {
              type: 'button',
              class: `lp-lang-card${isCurrent ? ' is-active' : ''}`,
              'aria-pressed': isCurrent ? 'true' : 'false',
              onClick: () => onSwitchLanguage(c.id),
            },
            [
              el('div', { class: 'lp-lang-card-top' }, [
                el('span', { class: 'lp-lang-flag', 'aria-hidden': 'true', text: c.flag }),
                el('span', { class: 'lp-lang-code badge', text: c.badgeCode }),
                isCurrent
                  ? el('span', { class: 'badge badge-accent', text: 'Active Course' })
                  : el('span', { class: 'badge', text: 'Saved' }),
              ]),
              el('strong', { class: 'lp-lang-name', text: c.name }),
              el('span', {
                class: 'muted small',
                text: `${langCompleted}/${langTotal} lessons · ${langProg.xp || 0} XP · 🔥 ${langProg.streak || 0}d`,
              }),
            ],
          );
        }),
      ),
    ]),

    // Stats Bar (Duolingo-style Streak, XP, Crowns, Hearts, Daily Status)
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
          el('span', { class: 'muted small', text: `${course.nativeName} XP` }),
        ]),
      ]),
      el('div', { class: 'lp-stat-pill' }, [
        el('span', { class: 'lp-stat-icon', 'aria-hidden': 'true', text: '👑' }),
        el('div', {}, [
          el('strong', { text: `${completedCount} / ${allLessons.length}` }),
          el('span', { class: 'muted small', text: 'Lessons Mastered' }),
        ]),
      ]),
      el('div', { class: 'lp-stat-pill' }, [
        el('span', { class: 'lp-stat-icon', 'aria-hidden': 'true', text: '❤️' }),
        el('div', {}, [
          el('strong', { text: '5 Hearts · ∞ Time' }),
          el('span', {
            class: 'muted small',
            text: canPlay ? 'Today’s lesson ready' : 'Completed for today',
          }),
        ]),
      ]),
    ]),

    // Today's Call-to-Action Banner
    el('div', { class: `lp-daily-banner${canPlay ? ' is-ready' : ' is-done'}` }, [
      el('div', { class: 'lp-daily-banner-info' }, [
        el('div', { class: 'lp-daily-badges' }, [
          el('span', {
            class: `badge ${canPlay ? 'badge-accent' : 'badge-done'}`,
            text: canPlay ? '1 Daily Lesson Available' : 'Daily Goal Reached ✓',
          }),
          el('span', { class: 'badge', text: 'No Timer · Learn at Your Own Pace' }),
        ]),
        el('h2', {
          class: 'lp-daily-title',
          text: canPlay
            ? `Continue ${course.name}: ${nextLesson?.title ?? 'Practice'}`
            : `You completed today’s ${course.name} lesson!`,
        }),
        el('p', {
          class: 'muted small',
          text: canPlay
            ? `${nextLesson?.subtitle ?? ''} — You have 5 hearts and unlimited time. You can also switch languages above at any time without losing progress.`
            : `Come back tomorrow for your next ${course.name} round, or switch to ${activeLangId === 'no' ? 'English' : 'Norwegian'} above to play today’s lesson in that language!`,
        }),
      ]),
      canPlay && nextLesson
        ? el('button', {
            type: 'button',
            class: 'primary lp-start-cta',
            text: `Start Lesson (+${nextLesson.xpReward} XP) →`,
            onClick: () => onStartLesson(activeLangId, nextLesson.id),
          })
        : null,
    ]),

    // Main Two-Column Layout: Stepping-Stone Path on Left + Vocabulary Bank on Right
    el('div', { class: 'lp-main-grid' }, [
      el(
        'div',
        { class: 'lp-units-column' },
        course.units.map((unit) =>
          el('article', { class: 'lp-unit-card' }, [
            el('header', { class: 'lp-unit-header' }, [
              el('div', {}, [
                el('span', { class: 'lp-unit-badge', text: `UNIT ${unit.unitNumber}` }),
                el('h2', { class: 'lp-unit-title', text: unit.title }),
                el('p', { class: 'muted small', text: unit.description }),
              ]),
            ]),
            el(
              'div',
              { class: 'lp-stepping-stones', role: 'list' },
              unit.lessons.map((lesson, idx) => {
                const status = statuses[lesson.id] ?? 'locked';
                const record = prog.completedLessons?.[lesson.id] ?? null;
                const isPlayable = (status === 'current' || status === 'completed') && canPlay;
                const offsetClass = STEP_OFFSETS[idx % STEP_OFFSETS.length];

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
                        class: `lp-stone-btn is-${status}${!canPlay && status !== 'locked' ? ' is-cooldown' : ''}`,
                        disabled: !isPlayable ? 'disabled' : null,
                        'aria-label': `${lesson.title} (${status})${record ? ` — Best accuracy ${record.bestAccuracy}%` : ''}`,
                        onClick: () => {
                          if (isPlayable) onStartLesson(activeLangId, lesson.id);
                        },
                      },
                      [
                        el('span', {
                          class: 'lp-stone-icon',
                          'aria-hidden': 'true',
                          text:
                            status === 'completed'
                              ? '✓'
                              : status === 'current'
                                ? '★'
                                : '🔒',
                        }),
                      ],
                    ),
                    el('div', { class: 'lp-stone-card' }, [
                      el('div', { class: 'lp-stone-card-top' }, [
                        el('strong', { class: 'lp-stone-title', text: lesson.title }),
                        record
                          ? el('span', {
                              class: 'badge badge-done',
                              text: `👑 ${record.bestAccuracy}%`,
                            })
                          : status === 'current'
                            ? el('span', { class: 'badge badge-accent', text: 'Up Next' })
                            : el('span', { class: 'badge', text: 'Locked' }),
                      ]),
                      el('p', { class: 'muted small lp-stone-sub', text: lesson.subtitle }),
                      el('p', { class: 'lp-stone-tip small', text: `💡 ${lesson.tip}` }),
                      isPlayable
                        ? el('button', {
                            type: 'button',
                            class: status === 'current' ? 'primary small' : 'ghost small',
                            text:
                              status === 'completed'
                                ? `Practice Again (+${lesson.xpReward} XP)`
                                : `Start Lesson (+${lesson.xpReward} XP)`,
                            onClick: () => onStartLesson(activeLangId, lesson.id),
                          })
                        : !canPlay && status !== 'locked'
                          ? el('span', {
                              class: 'muted small',
                              text: '⏳ Daily round used for today — available tomorrow',
                            })
                          : null,
                    ]),
                  ],
                );
              }),
            ),
          ]),
        ),
      ),

      // Sidebar: Mastered Vocabulary & How It Works
      el('aside', { class: 'lp-sidebar' }, [
        el('div', { class: 'lp-side-card' }, [
          el('h3', { class: 'section-label', text: 'How Learning Path Works' }),
          el('ul', { class: 'lp-rules-list muted small' }, [
            el('li', { text: '🌱 One focused language lesson per day per language — designed for steady long-term retention.' }),
            el('li', { text: '♾️ Infinite time per exercise: read grammar tips carefully without any countdown clock.' }),
            el('li', { text: '❤️ 5 Hearts per lesson: mistakes cost 1 heart and show an explanation so you learn immediately.' }),
            el('li', { text: '🔄 Switch between Norwegian (🇳🇴) and English (🇬🇧) anytime — your progress in both is always saved.' }),
          ]),
        ]),

        el('div', { class: 'lp-side-card' }, [
          el('h3', {
            class: 'section-label',
            text: `Mastered ${course.nativeName} Vocabulary (${(prog.masteredWords ?? []).length})`,
          }),
          (prog.masteredWords ?? []).length === 0
            ? el('p', {
                class: 'muted small',
                text: `Complete your first ${course.name} lesson to unlock your personal vocabulary bank here.`,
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

/**
 * Interactive Duolingo-style Lesson Runner (Word Bank, Multiple Choice, Fill-in-the-Blank, Match Pairs).
 * Infinite time, 5 hearts, immediate grammar explanation after each step.
 */
export function mountLearningPathLesson(
  container,
  { course, lesson, onComplete, onAbandon, announce },
) {
  let stepIndex = 0;
  let hearts = 5;
  let correctCount = 0;
  const exercises = lesson.exercises ?? [];

  function renderheartsBar() {
    return el(
      'div',
      { class: 'lp-hearts', 'aria-label': `${hearts} of 5 hearts remaining` },
      Array.from({ length: 5 }, (_, i) =>
        el('span', {
          class: `lp-heart${i < hearts ? ' is-full' : ' is-empty'}`,
          'aria-hidden': 'true',
          text: i < hearts ? '❤️' : '🖤',
        }),
      ),
    );
  }

  function renderSummaryScreen(passed) {
    const total = exercises.length;
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 100;
    render(
      container,
      el('section', { class: 'lp-lesson-summary' }, [
        el('div', { class: 'lp-summary-badge', text: passed ? '🎉' : '💔' }),
        el('h1', {
          text: passed ? `${lesson.title} Complete!` : 'Out of Hearts',
        }),
        el('p', {
          class: 'muted',
          text: passed
            ? `Great work practicing ${course.name}. Your progress and new vocabulary have been saved!`
            : 'No worries — learning takes repetition! Review the grammar tip and try again.',
        }),
        el('div', { class: 'result-stats' }, [
          stat('Accuracy', `${accuracy}%`),
          stat('Hearts Left', `${hearts} / 5`),
          stat('Time Pressure', 'None (∞)'),
        ]),
        lesson.vocabulary?.length
          ? el('div', { class: 'lp-summary-vocab' }, [
              el('h2', { class: 'section-label', text: 'Lesson Vocabulary Reviewed' }),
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
          passed
            ? el('button', {
                type: 'button',
                class: 'primary',
                text: 'Claim XP & Return to Learning Path →',
                onClick: () =>
                  onComplete({
                    correctCount,
                    totalCount: total,
                    heartsLeft: hearts,
                  }),
              })
            : el('button', {
                type: 'button',
                class: 'primary',
                text: 'Back to Learning Path',
                onClick: () => onAbandon(),
              }),
        ]),
      ]),
    );
  }

  function renderStep() {
    if (hearts <= 0) {
      renderSummaryScreen(false);
      return;
    }
    if (stepIndex >= exercises.length) {
      renderSummaryScreen(true);
      return;
    }

    const ex = exercises[stepIndex];
    const progressPct = Math.round((stepIndex / exercises.length) * 100);

    const feedbackSlot = el('div', { class: 'lp-feedback-slot', role: 'status', 'aria-live': 'polite' });
    let stepLocked = false;

    function handleStepOutcome(isCorrect, explanationText, expectedAnswerText = '') {
      if (stepLocked) return;
      stepLocked = true;
      if (isCorrect) {
        correctCount += 1;
        announce?.('Correct!');
      } else {
        hearts = Math.max(0, hearts - 1);
        announce?.(`Incorrect. ${ hearts } hearts remaining.`);
      }

      // Update hearts display immediately
      const headerHearts = container.querySelector('.lp-hearts-wrap');
      if (headerHearts) {
        render(headerHearts, renderheartsBar());
      }

      render(
        feedbackSlot,
        el('div', { class: `lp-feedback-banner ${isCorrect ? 'is-correct' : 'is-wrong'}` }, [
          el('div', { class: 'lp-feedback-text' }, [
            el('strong', {
              class: 'lp-feedback-title',
              text: isCorrect ? '✓ Correct!' : `✗ Not quite — Correct answer: ${expectedAnswerText}`,
            }),
            explanationText ? el('p', { class: 'small', text: explanationText }) : null,
          ]),
          el('button', {
            type: 'button',
            class: 'primary',
            text: hearts <= 0 ? 'See Summary' : stepIndex + 1 >= exercises.length ? 'Finish Lesson →' : 'Continue →',
            onClick: () => {
              stepIndex += 1;
              renderStep();
            },
          }),
        ]),
      );

      const continueBtn = feedbackSlot.querySelector('button');
      continueBtn?.focus();
    }

    let exerciseBody = null;

    if (ex.type === 'multiple-choice') {
      let selectedOption = null;
      const optionButtons = [];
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
          handleStepOutcome(ok, ex.explanation, ex.answer);
        },
      });

      for (const opt of ex.options) {
        const btn = el(
          'button',
          {
            type: 'button',
            class: 'lp-choice-btn',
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
          [el('span', { text: opt })],
        );
        optionButtons.push(btn);
      }

      exerciseBody = el('div', { class: 'lp-exercise-body' }, [
        el('div', { class: 'lp-speech-bubble' }, [
          el('span', { class: 'lp-speaker-icon', 'aria-hidden': 'true', text: '💬' }),
          el('strong', { class: 'lp-source-phrase', text: ex.sourcePhrase }),
        ]),
        el('div', { class: 'lp-choices-grid' }, optionButtons),
        el('div', { class: 'lp-check-row' }, [checkBtn]),
      ]);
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
            ? el('p', { class: 'muted small', text: `Meaning: "${ex.translationHint}"` })
            : null,
        ]),
        el('div', { class: 'lp-word-bank' }, optionBtns),
        el('div', { class: 'lp-check-row' }, [checkBtn]),
      ]);
    } else if (ex.type === 'word-bank') {
      const chosenIndices = [];
      const answerArea = el('div', {
        class: 'lp-answer-tray',
        'aria-label': 'Your built sentence',
      });
      const bankArea = el('div', {
        class: 'lp-word-bank',
        'aria-label': 'Available word tiles',
      });

      const checkBtn = el('button', {
        type: 'button',
        class: 'primary lp-check-btn',
        disabled: 'disabled',
        text: 'Check Sentence',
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
              text: 'Tap word tiles below in order to build your translation...',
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
                'aria-label': `Remove "${ex.tokens[tokenIdx]}" from sentence`,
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

      function tryMatch() {
        if (selectedLeftIdx === null || selectedRightIdx === null) return;
        if (selectedLeftIdx === selectedRightIdx) {
          matchedSet.add(selectedLeftIdx);
          selectedLeftIdx = null;
          selectedRightIdx = null;
          renderMatchColumns();
          if (matchedSet.size === pairs.length) {
            handleStepOutcome(true, ex.explanation, '');
          }
        } else {
          hearts = Math.max(0, hearts - 1);
          const headerHearts = container.querySelector('.lp-hearts-wrap');
          if (headerHearts) render(headerHearts, renderheartsBar());
          selectedLeftIdx = null;
          selectedRightIdx = null;
          renderMatchColumns();
          if (hearts <= 0) {
            renderSummaryScreen(false);
          }
        }
      }

      function renderMatchColumns() {
        const leftCol = el(
          'div',
          { class: 'lp-match-col' },
          pairs.map((p, idx) => {
            const isDone = matchedSet.has(idx);
            const isSel = selectedLeftIdx === idx;
            return el('button', {
              type: 'button',
              class: `lp-match-tile${isDone ? ' is-matched' : ''}${isSel ? ' is-selected' : ''}`,
              disabled: isDone ? 'disabled' : null,
              text: p.left,
              onClick: () => {
                if (stepLocked || isDone) return;
                selectedLeftIdx = idx;
                renderMatchColumns();
                tryMatch();
              },
            });
          }),
        );

        const rightCol = el(
          'div',
          { class: 'lp-match-col' },
          rightOrder.map((item) => {
            const isDone = matchedSet.has(item.pairIdx);
            const isSel = selectedRightIdx === item.pairIdx;
            return el('button', {
              type: 'button',
              class: `lp-match-tile${isDone ? ' is-matched' : ''}${isSel ? ' is-selected' : ''}`,
              disabled: isDone ? 'disabled' : null,
              text: item.text,
              onClick: () => {
                if (stepLocked || isDone) return;
                selectedRightIdx = item.pairIdx;
                renderMatchColumns();
                tryMatch();
              },
            });
          }),
        );

        render(gridWrap, [leftCol, rightCol]);
      }

      renderMatchColumns();

      exerciseBody = el('div', { class: 'lp-exercise-body' }, [
        el('p', {
          class: 'muted small',
          text: `Tap a ${course.targetLanguageLabel} item on the left, then tap its matching translation on the right.`,
        }),
        gridWrap,
      ]);
    }

    render(
      container,
      el('section', { class: 'lp-lesson-runner' }, [
        // Lesson Top Bar: Quit, Progress Bar, Hearts, Infinite Time Badge
        el('div', { class: 'lp-lesson-topbar' }, [
          el('button', {
            type: 'button',
            class: 'ghost small',
            text: '✕ Exit Lesson',
            onClick: () => onAbandon(),
          }),
          el('div', { class: 'lp-progress-track', 'aria-label': `Exercise ${stepIndex + 1} of ${exercises.length}` }, [
            el('div', { class: 'lp-progress-fill', style: `width: ${progressPct}%;` }),
          ]),
          el('div', { class: 'lp-hearts-wrap' }, [renderheartsBar()]),
          el('span', { class: 'badge', title: 'Unlimited time for learning', text: '∞ Time' }),
        ]),

        // Grammar Tip Bar
        el('div', { class: 'lp-lesson-tip-bar' }, [
          el('span', { class: 'badge badge-accent', text: `${course.flag} ${lesson.title}` }),
          el('span', { class: 'muted small', text: `💡 Tip: ${lesson.tip}` }),
        ]),

        // Exercise Prompt Heading
        el('div', { class: 'lp-exercise-card' }, [
          el('span', {
            class: 'section-label',
            text: `Exercise ${stepIndex + 1} of ${exercises.length}`,
          }),
          el('h2', { class: 'lp-exercise-prompt', text: ex.prompt }),
          exerciseBody,
          feedbackSlot,
        ]),
      ]),
    );
  }

  renderStep();
}

export { render };
