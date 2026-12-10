/**
 * Application shell: routing, wiring and the lifecycle glue.
 *
 * The only file that knows how the engine, the trainers and the screens fit
 * together. Everything it calls is pure or DOM-only, so nothing here needs to
 * be tested through a browser (NFR-15).
 */

import { createStorage, STORAGE_KEYS } from '../core/storage.js';
import { createClock } from '../core/clock.js';
import { createProgressStore } from '../core/progress.js';
import { buildGitHubAuthorizeUrl, createAuthStore } from '../core/auth.js';
import { createLeaderboardStore } from '../core/leaderboard.js';
import { createPreferencesStore } from '../core/preferences.js';
import { createLearningPathStore } from '../core/learning-path.js';
import {
  createNavHistory,
  HOME_ROUTE,
  routeFromNext,
  routeRequiresAuth,
} from '../core/nav-history.js';
import { createRound } from '../core/round.js';
import { listArchive, isValidPuzzleDate } from '../core/archive.js';
import { variantsFor } from '../core/variants.js';
import { buildRegistry, CATEGORIES } from '../trainers/index.js';
import { el, render } from './dom.js';
import { createRoundView } from './round-view.js';
import {
  archiveView,
  briefingView,
  buildCountryFlagSvg,
  buildHistoryAnimatedSvg,
  categoriesView,
  categoryView,
  getHistoryEraVisualMeta,
  leaderboardView,
  learningPathHubView,
  learningPathModeView,
  learningPathView,
  mountLearningPathLesson,
  practiceView,
  progressView,
  resultsView,
  trainerView,
} from './views.js';

const main = document.querySelector('#main');
const notice = document.querySelector('#notice');
const liveRegion = document.querySelector('#live-region');
const userBadgeSlot = document.querySelector('#user-badge-slot');

const clock = createClock();
const storage = createStorage();
const progress = createProgressStore({ storage });
const auth = createAuthStore({ storage });
const preferences = createPreferencesStore({ storage });
const learningPath = createLearningPathStore({ storage, user: auth.getUser() });
const leaderboard = createLeaderboardStore({
  storage,
  preferences,
  learningPath,
  onServerToday: (isoDate) => {
    const prevToday = clock.today();
    clock.setServerToday(isoDate);
    if (leaderboardState.selectedDate === prevToday && prevToday !== isoDate) {
      leaderboardState.selectedDate = isoDate;
    }
  },
});
const nav = createNavHistory({ history: globalThis.history });

let registry = null;
let roundView = null;
let activeRound = null;
let activeLearningLesson = false;
let leaveActiveLesson = null;
let activeTrainer = null;
let progressSelection = { trainerId: null, variantKey: null };
let leaderboardState = { tab: 'daily', selectedDate: null, trainerId: 'word-rush' };
let practiceFilters = {};
let githubClientId = null;
let adminMode = false;
let currentViewRefresh = null;
let activeRouteName = 'home';

function syncViewportPathTheme(modeId = null, activeLesson = null) {
  if (typeof document === 'undefined' || !document.body) return;
  let canvas = document.getElementById('lp-viewport-theme-canvas');
  if (!modeId || !learningPath.isModeThemeEnabled(modeId)) {
    document.body.removeAttribute('data-lp-theme');
    document.body.style.removeProperty('--era-bg-1');
    document.body.style.removeProperty('--era-bg-2');
    document.body.style.removeProperty('--era-accent');
    if (canvas) {
      canvas.innerHTML = '';
      canvas.hidden = true;
    }
    return;
  }

  if (!canvas) {
    canvas = el('div', {
      id: 'lp-viewport-theme-canvas',
      class: 'lp-viewport-theme-canvas',
      'aria-hidden': 'true',
    });
    document.body.prepend(canvas);
  }
  canvas.hidden = false;

  if (modeId === 'chess-tactics') {
    document.body.dataset.lpTheme = 'chess';
    render(
      canvas,
      el('div', { class: 'lp-vp-chess-scene' }, [
        el('span', { class: 'lp-vp-chess-piece lp-vp-cp-1', text: '♞' }),
        el('span', { class: 'lp-vp-chess-piece lp-vp-cp-2', text: '♛' }),
        el('span', { class: 'lp-vp-chess-piece lp-vp-cp-3', text: '♜' }),
        el('span', { class: 'lp-vp-chess-piece lp-vp-cp-4', text: '♚' }),
      ]),
    );
  } else if (modeId === 'language-learning') {
    document.body.dataset.lpTheme = 'flags';
    const allLangs = learningPath.getSupportedLanguages();
    const srcId = learningPath.getSourceLanguageId();
    const tgtId = learningPath.getActiveLanguageId();
    const tiles = Array.from({ length: 48 }, (_, idx) => {
      const lang = allLangs[idx % allLangs.length];
      const isActivePair = lang.id === srcId || lang.id === tgtId;
      return el(
        'div',
        {
          class: `lp-vp-flag-tile${isActivePair ? ' is-pair' : ''}`,
        },
        [
          el('div', { class: 'lp-vp-flag-svg-wrap', html: buildCountryFlagSvg(lang.id) }),
          el('span', { class: 'lp-vp-flag-code', text: lang.name }),
        ],
      );
    });
    render(canvas, el('div', { class: 'lp-vp-flags-wall' }, tiles));
  } else if (modeId === 'code-logic') {
    document.body.dataset.lpTheme = 'vscode';
    const activeCodeId = learningPath.getActiveCodeLanguageId();
    const course = learningPath.getModeCourse('code-logic', activeCodeId);
    const prog = learningPath.getModeTrackProgress('code-logic', activeCodeId);
    const currLvl = Object.keys(prog.completedLessons ?? {}).length + 1;
    const codeLives = learningPath.getLives('code-logic', clock.today());
    const cmdLines = [
      `Microsoft Windows [Version 10.0.22631.4317]`,
      `(c) Microsoft Corporation. All rights reserved.`,
      ``,
      `C:\\Users\\Developer\\LearningHub\\${course.id}> ${course.runCmd} --level=${currLvl}`,
      `[INFO] Initializing ${course.name} runtime (${course.nativeName})...`,
      `[OK] Coaching shell ready · ${codeLives.left}/${codeLives.max} lives today`,
      ``,
      `C:\\Users\\Developer\\LearningHub\\${course.id}> _`,
    ];
    render(
      canvas,
      el(
        'div',
        { class: 'lp-vp-cmd-backdrop' },
        cmdLines.map((line) => el('div', { class: 'lp-vp-cmd-line', text: line })),
      ),
    );
  } else if (modeId === 'world-history') {
    document.body.dataset.lpTheme = 'era';
    const lesson = activeLesson ?? learningPath.getModeNextLesson('world-history');
    const eraMeta = getHistoryEraVisualMeta(lesson);
    document.body.style.setProperty('--era-bg-1', eraMeta.bg1);
    document.body.style.setProperty('--era-bg-2', eraMeta.bg2);
    document.body.style.setProperty('--era-accent', eraMeta.accent);
    render(
      canvas,
      el('div', { class: 'lp-vp-era-scene' }, [
        el('div', {
          class: 'lp-vp-era-svg-wrap',
          html: buildHistoryAnimatedSvg(eraMeta.visualType, eraMeta.eraSpan, eraMeta.eraTitle, {
            fullScene: true,
          }),
        }),
        el('span', { class: 'lp-vp-era-emblem lp-vp-era-emblem-left', text: eraMeta.icon }),
        el('span', { class: 'lp-vp-era-emblem lp-vp-era-emblem-right', text: eraMeta.icon }),
      ]),
    );
  } else if (modeId === 'morse-code') {
    document.body.dataset.lpTheme = 'morse';
    const rows = [
      '▬▬ ▬▬▬ •▬• ••• •',
      '•▬ ▬••• ▬•▬• ▬•• •',
      '••• ▬▬▬ •••',
      '▬•▬ •▬•• ▬▬▬ ••▬',
      '•▬•• •• ▬•• ▬▬• •••• ▬',
      '•▬▬ •▬ ▬•▬• ▬•▬',
    ];
    render(
      canvas,
      el('div', { class: 'lp-vp-morse-scene' }, [
        el('span', { class: 'lp-vp-morse-lamp' }),
        ...rows.map((text, i) => el('div', { class: `lp-vp-morse-row lp-vp-morse-row-${i}`, text })),
      ]),
    );
  }
}

/**
 * Daily access check for a Learning Path level, plus the lives wiring for the lesson runner.
 * Shows a notice and returns `null` when the level cannot be started today.
 * Replays and Admin Mode never spend lives (`lives: null`).
 */
function prepareLessonRun(modeId, trackId, lessonId, goBack) {
  const today = clock.today();
  const admin = isAdminMode();
  const access = learningPath.getLessonAccess(modeId, trackId, lessonId, today, admin);
  if (!access.canPlay) {
    showNotice(
      access.reason === 'no-lives'
        ? `You are out of lives for today. They refill tomorrow (${access.lives.max} new lives) and then you play this level again. Levels you have already beaten can still be replayed for free.`
        : 'You have already completed today’s new level for this track! Replay an unlocked level, switch tracks, or come back tomorrow.',
    );
    goBack();
    return null;
  }
  const spendsLives = !admin && !access.replay;
  return {
    lives: spendsLives
      ? {
          max: access.lives.max,
          left: access.lives.left,
          lose: () => learningPath.loseLife(modeId, today).left,
        }
      : null,
    practiceNote: admin ? 'Admin · lives not used' : access.replay ? '♾️ Replay · no lives used' : '',
  };
}

function dismissMigrationNotice() {
  learningPath.dismissMigrationNotice();
  currentViewRefresh?.();
}

function updateNavActiveState(routeName) {
  activeRouteName = routeName;
  if (routeName !== 'learning-path') {
    syncViewportPathTheme(null);
  }
  for (const btn of document.querySelectorAll('[data-route]')) {
    const isMatch = btn.dataset.route === routeName;
    btn.classList.toggle('is-active', isMatch);
    if (isMatch) {
      btn.setAttribute('aria-current', 'page');
    } else {
      btn.removeAttribute('aria-current');
    }
  }
}

function isAdminMode() {
  return Boolean(auth.isAdmin() && adminMode);
}

function toggleAdminMode() {
  if (!auth.isAdmin()) return;
  adminMode = !adminMode;
  const settings = storage.read(STORAGE_KEYS.settings, { theme: 'system' });
  storage.write(STORAGE_KEYS.settings, { ...settings, adminMode });
  renderUserBadge();
  if (!activeRound && typeof currentViewRefresh === 'function') {
    currentViewRefresh();
  }
}

function announce(message) {
  if (liveRegion) liveRegion.textContent = message;
}

function showNotice(message) {
  if (!notice) return;
  notice.textContent = message;
  notice.hidden = false;
}

/** Defaults for a trainer's practice filters, remembered between visits (FR-57). */
function filtersFor(trainerId) {
  if (practiceFilters[trainerId]) return practiceFilters[trainerId];
  const trainer = registry.getTrainer(trainerId);
  const defaults = {};
  for (const [name, definition] of Object.entries(trainer.practiceFilters ?? {})) {
    defaults[name] = Array.isArray(definition.default) ? [...definition.default] : definition.default;
  }
  practiceFilters[trainerId] = defaults;
  return defaults;
}

function savePracticeFilters() {
  storage.write(STORAGE_KEYS.practice, practiceFilters);
}

// --- routing ----------------------------------------------------------------

/**
 * Navigating away mid-round must not be a free escape.
 *
 * The Leave button already asks and records the result (FR-10a), so the header
 * links have to go through the same gate — otherwise "Today" would be a way to
 * peek at a puzzle and keep the attempt.
 */
function guardNavigation(action) {
  if (!activeRound || activeRound.state !== 'running') {
    action();
    return;
  }

  if (activeRound.isPractice || activeRound.isAdminMode || isAdminMode()) {
    activeRound.abandon();
    action();
    return;
  }

  const confirmed = globalThis.confirm(
    'Leaving now ends this round and uses up this attempt. Your score so far will be recorded. Leave anyway?',
  );
  if (!confirmed) return;

  const round = activeRound;
  round.abandon();
  finishRound(round);
}

function show(node) {
  if (roundView) {
    roundView.stop();
    roundView = null;
  }
  render(main, node);
  main.focus?.();
}

function redirectToGitHubLogin(nextTarget = '') {
  if (!githubClientId) {
    showNotice(
      'GitHub OAuth is not configured yet. Add GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET to .env (or Vercel environment variables).',
    );
    return;
  }
  const githubAuthUrl = buildGitHubAuthorizeUrl({
    clientId: githubClientId,
    state: nextTarget,
  });
  globalThis.location.assign(githubAuthUrl);
}

function syncAuthLockState() {
  if (typeof document === 'undefined' || !document.body) return;
  const isSignedIn = auth.isAuthenticated();
  document.body.classList.toggle('is-auth-locked', !isSignedIn);

  for (const btn of document.querySelectorAll('[data-route], #theme-toggle, #mobile-menu-toggle, #clear-progress')) {
    btn.disabled = !isSignedIn;
    if (!isSignedIn) {
      btn.setAttribute('aria-disabled', 'true');
    } else {
      btn.removeAttribute('aria-disabled');
    }
  }

  if (!isSignedIn) {
    const navEl = document.querySelector('.app-nav');
    const mobileMenuToggle = document.querySelector('#mobile-menu-toggle');
    navEl?.classList.remove('is-menu-open');
    mobileMenuToggle?.setAttribute('aria-expanded', 'false');
  }
}

function renderUserBadge() {
  syncAuthLockState();
  if (!userBadgeSlot) return;
  const user = auth.getUser();
  if (!user) {
    render(
      userBadgeSlot,
      el(
        'button',
        {
          type: 'button',
          class: 'primary sign-in-top-btn',
          onClick: () => redirectToGitHubLogin(),
        },
        [
          el('span', {
            html: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.92.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.05 11.05 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>`,
          }),
          el('span', { text: 'Sign in with GitHub' }),
        ],
      ),
    );
    return;
  }

  const isAdmin = auth.isAdmin();
  const activeAdmin = isAdminMode();

  render(
    userBadgeSlot,
    el('div', { style: 'display: inline-flex; align-items: center; gap: 0.45rem;' }, [
      isAdmin
        ? el(
            'button',
            {
              type: 'button',
              class: `admin-switch-btn${activeAdmin ? ' is-active' : ''}`,
              role: 'switch',
              'aria-checked': activeAdmin ? 'true' : 'false',
              title: 'Toggle Admin Mode (unlimited playthroughs & replay)',
              onClick: () => toggleAdminMode(),
            },
            [
              el('span', { class: 'admin-switch-dot', 'aria-hidden': 'true' }),
              el('span', { text: activeAdmin ? 'Admin: ON' : 'Admin: OFF' }),
            ],
          )
        : null,
      el('div', { class: 'user-pill' }, [
        el('img', {
          class: 'user-pill-avatar',
          src: user.avatarUrl,
          alt: `${user.login} GitHub avatar`,
        }),
        el('span', { class: 'user-pill-handle', text: `@${user.login}` }),
        el('button', {
          type: 'button',
          class: 'user-pill-logout',
          title: 'Sign out of GitHub',
          'aria-label': 'Sign out of GitHub',
          text: '×',
          onClick: () => {
            guardNavigation(() => {
              auth.logout();
              learningPath.setUser(null, { sync: false });
              renderUserBadge();
              goHome();
            });
          },
        }),
      ]),
    ]),
  );
}

function requireAuth(action, nextTarget = '') {
  if (!auth.isAuthenticated()) {
    redirectToGitHubLogin(nextTarget);
    return;
  }
  action();
}

// --- browser history ----------------------------------------------------------
//
// Every page the user can reach is one history entry (core/nav-history.js), so
// the browser's Back button walks back through LearningHub instead of leaving
// it. Overlays — a lesson, a running round, the results screen — stay on the
// entry of the page that hosts them.

/** Record the page being shown. Never lets a history problem stop a page from rendering. */
function trackPage(route) {
  try {
    nav.commit(route);
  } catch (error) {
    console.warn('[nav] page not recorded in history', error);
  }
}

/** An in-app "back" control: step back through history when the parent is right below, else open it. */
function goUp(parentRoute, openParent) {
  if (!nav.up(parentRoute)) openParent();
}

/** Show the page a history entry describes. Anything unavailable falls back to the main page. */
function openRoute(route) {
  if (routeRequiresAuth(route) && !auth.isAuthenticated()) {
    nav.commit(HOME_ROUTE, { replace: true });
    goHome();
    return;
  }
  switch (route.name) {
    case 'learning-path':
      return goLearningPath();
    case 'learning-path-mode':
      return goLearningPathMode(route.modeId);
    case 'language-learning':
      return goLanguageLearning();
    case 'category':
      return goCategory(route.categoryId);
    case 'trainer':
      return goTrainer(route.trainerId);
    case 'briefing':
      return goBriefing(route.trainerId, route.variantKey, route.puzzleDate);
    case 'practice':
      return goPractice(route.trainerId);
    case 'leaderboard':
      return goLeaderboard();
    case 'archive':
      return goArchive();
    case 'progress':
      return goProgress();
    default:
      return goHome();
  }
}

function openRouteSafely(route) {
  try {
    openRoute(route);
  } catch (error) {
    console.error('[nav] could not open page', route, error);
    nav.commit(HOME_ROUTE, { replace: true });
    goHome();
  }
}

/** Browser Back / Forward. */
function handlePopState(event) {
  const landing = nav.land(event.state);
  if (!landing) {
    nav.adopt();
    return;
  }
  const { entry, left } = landing;

  // Leaving the page under a lesson or a running round must not silently throw
  // it away: the page goes back on top and the overlay closes the way its own
  // exit control closes it (a round asks first, FR-10a).
  if (activeLearningLesson && leaveActiveLesson) {
    nav.restore(left);
    leaveActiveLesson();
    return;
  }
  if (activeRound && activeRound.state === 'running') {
    nav.restore(left);
    guardNavigation(() => openRouteSafely(left.route));
    return;
  }
  openRouteSafely(entry.route);
}

function goHome() {
  trackPage(HOME_ROUTE);
  activeLearningLesson = false;
  updateNavActiveState('home');
  currentViewRefresh = () => goHome();
  show(
    categoriesView({
      today: clock.today(),
      categories: CATEGORIES,
      registry,
      progress,
      learningPath,
      user: auth.getUser(),
      preferences,
      onCategory: goCategory,
      onOpenLearningPath: goLearningPath,
      onToggleFavorite: (categoryId) => {
        requireAuth(() => {
          preferences.toggleFavorite(auth.getUser(), categoryId);
          goHome();
        }, 'home');
      },
      onMoveFavorite: (categoryId, delta) => {
        requireAuth(() => {
          preferences.moveFavorite(auth.getUser(), categoryId, delta);
          goHome();
        }, 'home');
      },
      onVote: (categoryId, voteType) => {
        requireAuth(() => {
          preferences.vote(auth.getUser(), categoryId, voteType);
          goHome();
        }, 'home');
      },
    }),
  );
}

function goLearningPath() {
  requireAuth(() => {
    trackPage({ name: 'learning-path' });
    activeLearningLesson = false;
    updateNavActiveState('learning-path');
    syncViewportPathTheme(null);
    const renderLearningPathHub = () => {
      syncViewportPathTheme(null);
      show(
        learningPathHubView({
          today: clock.today(),
          learningPath,
          user: auth.getUser(),
          preferences,
          onSwitchToDailyDrills: goHome,
          onOpenLanguageLearning: goLanguageLearning,
          onOpenMode: (modeId) => {
            if (modeId === 'language-learning') goLanguageLearning();
            else goLearningPathMode(modeId);
          },
          onToggleFavorite: (modeId) => {
            requireAuth(() => {
              preferences.toggleFavorite(auth.getUser(), modeId);
              goLearningPath();
            }, 'learning-path');
          },
          onMoveFavorite: (modeId, delta) => {
            requireAuth(() => {
              preferences.moveFavorite(auth.getUser(), modeId, delta);
              goLearningPath();
            }, 'learning-path');
          },
          onVote: (modeId, voteType) => {
            requireAuth(() => {
              preferences.vote(auth.getUser(), modeId, voteType);
              goLearningPath();
            }, 'learning-path');
          },
          onToggleModeTheme: (modeId) => {
            learningPath.toggleModeTheme(modeId);
            goLearningPath();
          },
          onDismissMigrationNotice: dismissMigrationNotice,
        }),
      );
    };
    currentViewRefresh = renderLearningPathHub;
    renderLearningPathHub();
  }, 'learning-path');
}

function goLearningPathMode(modeId) {
  requireAuth(() => {
    trackPage({ name: 'learning-path-mode', modeId });
    activeLearningLesson = false;
    updateNavActiveState('learning-path');
    const renderMode = () => {
      syncViewportPathTheme(modeId);
      show(
        learningPathModeView({
          modeId,
          today: clock.today(),
          learningPath,
          user: auth.getUser(),
          preferences,
          adminUnlocked: isAdminMode(),
          onBackToModes: () => goUp({ name: 'learning-path' }, goLearningPath),
          onSwitchCodeLanguage: (codeLangId) => {
            learningPath.setActiveCodeLanguage(codeLangId);
            goLearningPathMode(modeId);
          },
          onStartModeLesson: (mId, trackId, lessonId) =>
            startModeLesson(mId, trackId, lessonId),
          onToggleTheme: (mId) => {
            learningPath.toggleModeTheme(mId || modeId);
            goLearningPathMode(modeId);
          },
          onToggleFavorite: (mId) => {
            requireAuth(() => {
              preferences.toggleFavorite(auth.getUser(), mId || modeId);
              goLearningPathMode(modeId);
            }, `learning-path-mode:${modeId}`);
          },
          onDismissMigrationNotice: dismissMigrationNotice,
        }),
      );
    };
    currentViewRefresh = renderMode;
    renderMode();
  }, `learning-path-mode:${modeId}`);
}

function startModeLesson(modeId, trackId, lessonId) {
  requireAuth(() => {
    const run = prepareLessonRun(modeId, trackId, lessonId, () => goLearningPathMode(modeId));
    if (!run) return;
    const course = learningPath.getModeCourse(modeId, trackId);
    const lesson = learningPath.getModeLessonById(modeId, lessonId, trackId);
    if (!course || !lesson) {
      goLearningPathMode(modeId);
      return;
    }
    activeLearningLesson = true;
    currentViewRefresh = null;
    if (roundView) {
      roundView.stop();
      roundView = null;
    }
    const exitLesson = () => {
      activeLearningLesson = false;
      goLearningPathMode(modeId);
    };
    leaveActiveLesson = exitLesson;
    syncViewportPathTheme(modeId, lesson);
    mountLearningPathLesson(main, {
      course,
      lesson,
      learningPath,
      announce,
      lives: run.lives,
      practiceNote: run.practiceNote,
      onThemeToggle: (mId, les) => syncViewportPathTheme(mId, les),
      onComplete: ({ correctCount, totalCount, heartsLeft }) => {
        activeLearningLesson = false;
        learningPath.recordModeLessonCompletion({
          modeId,
          trackId,
          lessonId,
          todayIso: clock.today(),
          correctCount,
          totalCount,
          heartsLeft,
        });
        goLearningPathMode(modeId);
      },
      onAbandon: exitLesson,
    });
    main.focus?.();
  }, `learning-path-mode:${modeId}`);
}

function goLanguageLearning() {
  requireAuth(() => {
    trackPage({ name: 'language-learning' });
    activeLearningLesson = false;
    updateNavActiveState('learning-path');
    const renderLanguageLearning = () => {
      syncViewportPathTheme('language-learning');
      show(
        learningPathView({
          today: clock.today(),
          learningPath,
          user: auth.getUser(),
          preferences,
          adminUnlocked: isAdminMode(),
          onBackToModes: () => goUp({ name: 'learning-path' }, goLearningPath),
          onSwitchSourceLanguage: (sourceLangId) => {
            learningPath.setSourceLanguage(sourceLangId);
            goLanguageLearning();
          },
          onSwitchLanguage: (langId) => {
            learningPath.setActiveLanguage(langId);
            goLanguageLearning();
          },
          onStartLesson: (langId, lessonId) => startLearningPathLesson(langId, lessonId),
          onToggleTheme: () => {
            learningPath.toggleModeTheme('language-learning');
            goLanguageLearning();
          },
          onToggleFavorite: (mId) => {
            requireAuth(() => {
              preferences.toggleFavorite(auth.getUser(), mId || 'language-learning');
              goLanguageLearning();
            }, 'language-learning');
          },
          onDismissMigrationNotice: dismissMigrationNotice,
        }),
      );
    };
    currentViewRefresh = renderLanguageLearning;
    renderLanguageLearning();
  }, 'language-learning');
}

function startLearningPathLesson(langId, lessonId) {
  requireAuth(() => {
    const run = prepareLessonRun('language-learning', langId, lessonId, goLanguageLearning);
    if (!run) return;
    const sourceLang = learningPath.getSourceLanguageId();
    const course = learningPath.getCourse(langId, sourceLang);
    const lesson = learningPath.getLessonById(langId, lessonId, sourceLang);
    if (!course || !lesson) {
      goLanguageLearning();
      return;
    }
    activeLearningLesson = true;
    currentViewRefresh = null;
    if (roundView) {
      roundView.stop();
      roundView = null;
    }
    const exitLesson = () => {
      activeLearningLesson = false;
      goLanguageLearning();
    };
    leaveActiveLesson = exitLesson;
    syncViewportPathTheme('language-learning', lesson);
    mountLearningPathLesson(main, {
      course,
      lesson,
      learningPath,
      announce,
      lives: run.lives,
      practiceNote: run.practiceNote,
      onThemeToggle: (mId, les) => syncViewportPathTheme(mId, les),
      onComplete: ({ correctCount, totalCount, heartsLeft }) => {
        activeLearningLesson = false;
        learningPath.recordLessonCompletion({
          langId,
          sourceLang,
          lessonId,
          todayIso: clock.today(),
          correctCount,
          totalCount,
          heartsLeft,
        });
        goLanguageLearning();
      },
      onAbandon: exitLesson,
    });
    main.focus?.();
  }, 'language-learning');
}

function goCategory(categoryId) {
  requireAuth(() => {
    const trainers = registry.trainersIn(categoryId);
    if (trainers.length === 1) {
      goTrainer(trainers[0].id);
      return;
    }
    trackPage({ name: 'category', categoryId });
    currentViewRefresh = () => goCategory(categoryId);
    show(
      categoryView({
        today: clock.today(),
        category: registry.getCategory(categoryId),
        trainers,
        progress,
        user: auth.getUser(),
        preferences,
        onTrainer: goTrainer,
        onToggleFavorite: (catId) => {
          preferences.toggleFavorite(auth.getUser(), catId || categoryId);
          goCategory(categoryId);
        },
        onBack: () => goUp(HOME_ROUTE, goHome),
      }),
    );
  }, `category:${categoryId}`);
}

const LEADERBOARD_TRAINER_IDS = new Set([
  'word-rush',
  'word-chain',
  'timeline-sort',
  'mental-math',
  'pattern-memory',
  'famous-people',
]);

function goTrainer(trainerId) {
  requireAuth(() => {
    const trainer = registry.getTrainer(trainerId);
    const isDirectCategory = registry.trainersIn(trainer.categoryId).length === 1;
    trackPage({ name: 'trainer', trainerId });
    currentViewRefresh = () => goTrainer(trainerId);
    show(
      trainerView({
        today: clock.today(),
        trainer,
        progress,
        user: auth.getUser(),
        preferences,
        adminMode: isAdminMode(),
        onPlay: (variantKey) => goBriefing(trainerId, variantKey, clock.today()),
        onPractice: () => goPractice(trainerId),
        onLeaderboard: LEADERBOARD_TRAINER_IDS.has(trainerId)
          ? () => goLeaderboard({ trainerId, selectedDate: clock.today() })
          : null,
        onToggleFavorite: (catId) => {
          preferences.toggleFavorite(auth.getUser(), catId || trainer.categoryId);
          goTrainer(trainerId);
        },
        onBack: () =>
          isDirectCategory
            ? goUp(HOME_ROUTE, goHome)
            : goUp({ name: 'category', categoryId: trainer.categoryId }, () =>
                goCategory(trainer.categoryId),
              ),
      }),
    );
  }, `trainer:${trainerId}`);
}

function goBriefing(trainerId, variantKey, puzzleDate) {
  requireAuth(() => {
    const trainer = registry.getTrainer(trainerId);
    trackPage({ name: 'briefing', trainerId, variantKey, puzzleDate });
    currentViewRefresh = () => goBriefing(trainerId, variantKey, puzzleDate);
    show(
      briefingView({
        trainer,
        variantKey,
        puzzleDate,
        isArchive: puzzleDate !== clock.today(),
        onStart: () => startRound({ trainer, variantKey, puzzleDate }),
        onBack: () => goUp({ name: 'trainer', trainerId }, () => goTrainer(trainerId)),
      }),
    );
  }, `trainer:${trainerId}`);
}

function goLeaderboard(nextState = {}) {
  requireAuth(() => {
    trackPage({ name: 'leaderboard' });
    activeLearningLesson = false;
    updateNavActiveState('leaderboard');
    const requestedTrainerId = nextState.trainerId ?? leaderboardState.trainerId ?? 'word-rush';
    leaderboardState = {
      tab: nextState.tab ?? leaderboardState.tab ?? 'daily',
      selectedDate: nextState.selectedDate ?? leaderboardState.selectedDate ?? clock.today(),
      trainerId: LEADERBOARD_TRAINER_IDS.has(requestedTrainerId) ? requestedTrainerId : 'word-rush',
    };
    const wordRushTrainer = registry.getTrainer('word-rush');

    const renderCurrentLeaderboard = () => {
      show(
        leaderboardView({
          today: clock.today(),
          selectedDate: leaderboardState.selectedDate,
          tab: leaderboardState.tab,
          trainerId: leaderboardState.trainerId,
          leaderboard,
          wordRushTrainer,
          currentUser: auth.getUser(),
          progress,
          onSelectTab: (tab) => goLeaderboard({ tab }),
          onSelectTrainer: (trainerId) => goLeaderboard({ trainerId }),
          onSelectDate: (selectedDate) => goLeaderboard({ selectedDate }),
          onPlayToday: (targetTrainerId = leaderboardState.trainerId) =>
            goBriefing(
              targetTrainerId,
              targetTrainerId === 'famous-people' ? 'all' : 'daily',
              clock.today(),
            ),
          onRefresh: () => {
            leaderboard.syncWithServer({ force: true }).then(() => {
              if (currentViewRefresh === renderCurrentLeaderboard && !activeRound) {
                renderCurrentLeaderboard();
              }
            });
          },
          onBack: () => goUp(HOME_ROUTE, goHome),
        }),
      );
    };

    currentViewRefresh = renderCurrentLeaderboard;
    renderCurrentLeaderboard();

    leaderboard.syncWithServer({ force: true }).then(() => {
      if (currentViewRefresh === renderCurrentLeaderboard && !activeRound) {
        renderCurrentLeaderboard();
      }
    });
  }, 'leaderboard');
}

function goPractice(trainerId, error = null) {
  requireAuth(() => {
    const trainer = registry.getTrainer(trainerId);
    trackPage({ name: 'practice', trainerId });
    currentViewRefresh = () => goPractice(trainerId);
    show(
      practiceView({
        trainer,
        filters: filtersFor(trainerId),
        error,
        onChange: (name, value) => {
          practiceFilters[trainerId] = { ...filtersFor(trainerId), [name]: value };
          savePracticeFilters();
          goPractice(trainerId);
        },
        onStart: () => {
          const filters = filtersFor(trainerId);
          const check = trainer.validateFilters?.(filters) ?? { ok: true };
          // A combination that can produce nothing is refused, not played (FR-56).
          if (!check.ok) {
            goPractice(trainerId, check.reason);
            return;
          }
          startRound({
            trainer,
            variantKey: filters.boardSize ?? filters.category ?? 'expert',
            puzzleDate: clock.today(),
            practice: true,
            filters,
          });
        },
        onBack: () => goUp({ name: 'trainer', trainerId }, () => goTrainer(trainerId)),
      }),
    );
  }, `trainer:${trainerId}`);
}

function goArchive() {
  requireAuth(() => {
    trackPage({ name: 'archive' });
    activeLearningLesson = false;
    updateNavActiveState('archive');
    currentViewRefresh = () => goArchive();
    show(
      archiveView({
        entries: listArchive({
          today: clock.today(),
          trainers: registry.listTrainers(),
          progress,
        }),
        adminMode: isAdminMode(),
        onPlay: (trainerId, variantKey, puzzleDate) => goBriefing(trainerId, variantKey, puzzleDate),
        onBack: () => goUp(HOME_ROUTE, goHome),
      }),
    );
  }, 'archive');
}

function goProgress(selection = progressSelection) {
  requireAuth(() => {
    trackPage({ name: 'progress' });
    const trainers = registry.listTrainers();
    progressSelection = {
      trainerId: selection.trainerId ?? trainers[0].id,
      variantKey: selection.variantKey,
    };
    currentViewRefresh = () => goProgress();
    show(
      progressView({
        trainers,
        progress,
        selection: progressSelection,
        onSelect: goProgress,
        onBack: () => goUp(HOME_ROUTE, goHome),
      }),
    );
  }, 'progress');
}

// --- rounds -----------------------------------------------------------------

function startRound({ trainer, variantKey, puzzleDate, practice = false, filters = null }) {
  if (!auth.isAuthenticated()) {
    redirectToGitHubLogin(`trainer:${trainer.id}`);
    return;
  }

  // Guard against a stale link or a second tab (FR-35, FR-41).
  if (!practice) {
    if (!isValidPuzzleDate(puzzleDate, clock.today())) {
      showNotice('That puzzle date is not available.');
      goHome();
      return;
    }
    if (!isAdminMode() && progress.hasAttempt(trainer.id, variantKey, puzzleDate)) {
      showNotice('You have already played that one.');
      goTrainer(trainer.id);
      return;
    }
  }

  const roundAdminMode = isAdminMode();
  const generator = trainer.createGenerator({ puzzleDate, variantKey, practice, filters });
  activeTrainer = trainer;
  activeRound = createRound({
    trainer,
    variantKey,
    puzzleDate,
    generator,
    clock,
    practice,
    adminMode: roundAdminMode,
  });

  roundView = createRoundView({
    container: main,
    announce,
    onFinish: finishRound,
    onLeave: () => {
      if (practice || roundAdminMode) {
        goUp({ name: 'trainer', trainerId: trainer.id }, () => goTrainer(trainer.id));
      } else {
        goHome();
      }
    },
  });

  roundView.start({
    round: activeRound,
    trainer,
    hintFor: trainer.hintFor ? (guess, answer) => trainer.hintFor(guess, answer) : null,
  });
}

function finishRound(round) {
  const result = round.result();
  activeRound = null;
  if (!result) {
    goHome();
    return;
  }

  const currentUser = auth.getUser();
  const hasModeLeaderboard = LEADERBOARD_TRAINER_IDS.has(activeTrainer.id);
  const backToTrainer = () => {
    const trainerId = result.trainerId;
    goUp({ name: 'trainer', trainerId }, () => goTrainer(trainerId));
  };
  const wasUnscored = Boolean(
    round.isPractice || round.isAdminMode || result.isPractice || result.isAdminMode || isAdminMode(),
  );

  // Practice and Admin Mode never count towards the leaderboard; Practice & Admin also never reach progress store (FR-47, FR-48).
  if (wasUnscored) {
    show(
      resultsView({
        result,
        trainer: activeTrainer,
        comparison: null,
        isPractice: round.isPractice || round.isAdminMode || isAdminMode(),
        leaderboard,
        currentUser,
        onBack: backToTrainer,
        onArchive: goArchive,
        onLeaderboard: hasModeLeaderboard
          ? () =>
              goLeaderboard({
                selectedDate: result.puzzleDate,
                trainerId: activeTrainer.id,
              })
          : null,
      }),
    );
    return;
  }

  const comparison = progress.recordResult(result, activeTrainer.scoreDirection);
  if (!comparison.saved) {
    showNotice('Your progress could not be saved — this browser is blocking storage.');
  }

  if (currentUser && hasModeLeaderboard && !round.isPractice && !isAdminMode()) {
    leaderboard.recordEntry({ user: currentUser, result, adminMode: isAdminMode() });
  }

  const finishedTrainer = activeTrainer;
  const renderFinishedResults = () => {
    show(
      resultsView({
        result,
        trainer: finishedTrainer,
        comparison,
        isPractice: false,
        leaderboard,
        currentUser,
        onBack: backToTrainer,
        onArchive: goArchive,
        onLeaderboard: hasModeLeaderboard
          ? () =>
              goLeaderboard({
                selectedDate: result.puzzleDate,
                trainerId: finishedTrainer.id,
              })
          : null,
      }),
    );
  };

  currentViewRefresh = renderFinishedResults;
  renderFinishedResults();

  leaderboard.syncWithServer().then(() => {
    if (currentViewRefresh === renderFinishedResults && !activeRound) {
      renderFinishedResults();
    }
  });
}

// --- chrome -----------------------------------------------------------------

function applyTheme(theme) {
  const resolved =
    theme === 'system'
      ? globalThis.matchMedia?.('(prefers-color-scheme: light)').matches
        ? 'light'
        : 'dark'
      : theme;
  document.documentElement.dataset.theme = resolved;
  const icon = document.querySelector('#theme-icon');
  if (icon) icon.textContent = resolved === 'light' ? 'Light' : 'Dark';
}

function setupChrome() {
  const settings = storage.read(STORAGE_KEYS.settings, { theme: 'system', adminMode: false });
  adminMode = Boolean(settings.adminMode);
  applyTheme(settings.theme ?? 'system');

  document.querySelector('#theme-toggle')?.addEventListener('click', () => {
    if (!auth.isAuthenticated()) return;
    const current = document.documentElement.dataset.theme;
    const next = current === 'light' ? 'dark' : 'light';
    applyTheme(next);
    storage.write(STORAGE_KEYS.settings, { theme: next, adminMode });
  });

  // A "#main" link would add its own history entry, so Back would first undo the
  // skip link instead of leaving the page. Move focus directly instead.
  document.querySelector('.skip-link')?.addEventListener('click', (event) => {
    event.preventDefault();
    main.focus?.();
  });

  const navEl = document.querySelector('.app-nav');
  const mobileMenuToggle = document.querySelector('#mobile-menu-toggle');
  const closeMobileMenu = () => {
    if (!navEl || !mobileMenuToggle) return;
    navEl.classList.remove('is-menu-open');
    mobileMenuToggle.setAttribute('aria-expanded', 'false');
    mobileMenuToggle.setAttribute('aria-label', 'Open navigation menu');
  };

  mobileMenuToggle?.addEventListener('click', () => {
    if (!auth.isAuthenticated()) return;
    const isOpen = navEl?.classList.toggle('is-menu-open');
    mobileMenuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    mobileMenuToggle.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation menu' : 'Open navigation menu',
    );
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMobileMenu();
  });

  for (const button of document.querySelectorAll('[data-route]')) {
    button.addEventListener('click', () => {
      closeMobileMenu();
      if (!auth.isAuthenticated()) return;
      const route = button.dataset.route;
      guardNavigation(() => {
        if (route === 'home') goHome();
        else if (route === 'learning-path') goLearningPath();
        else if (route === 'leaderboard') goLeaderboard();
        else if (route === 'archive') goArchive();
        else if (route === 'progress') goProgress();
      });
    });
  }

  document.querySelector('#clear-progress')?.addEventListener('click', () => {
    if (!auth.isAuthenticated()) return;
    if (!globalThis.confirm('Delete all your results and personal bests? This cannot be undone.')) {
      return;
    }
    progress.clearAll();
    learningPath.resetAll();
    showNotice('All progress cleared.');
    goHome();
  });

  renderUserBadge();
}

/**
 * A tab left open overnight should pick up the new day without a reload
 * (FR-38). Never interrupts or kicks the user out of their current screen
 * when the date has not changed.
 */
function watchForNewDay() {
  let currentDay = clock.today();
  const check = () => {
    const today = clock.today();
    if (today === currentDay) return;
    currentDay = today;
    if ((!activeRound || activeRound.state !== 'running') && !activeLearningLesson) {
      if (typeof currentViewRefresh === 'function') {
        currentViewRefresh();
      } else {
        goHome();
      }
    }
  };
  setInterval(check, 30_000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) check();
  });
}

/**
 * Real-time multi-device leaderboard synchronization:
 * 1. Subscribes to `leaderboard` changes so any local round or remote update
 *    immediately refreshes the active leaderboard/results view.
 * 2. Syncs immediately when a round completes, on tab focus/visibility, and via
 *    lightweight background polling while the tab is visible.
 */
function watchRealtimeLeaderboard() {
  const refreshIfIdle = () => {
    if (!activeRound && !activeLearningLesson && typeof currentViewRefresh === 'function') {
      currentViewRefresh();
    }
  };
  leaderboard.subscribe(refreshIfIdle);
  preferences.subscribe?.(refreshIfIdle);
  learningPath.subscribe?.(refreshIfIdle);

  const triggerRealtimeSync = () => {
    if (document.hidden || activeRound || activeLearningLesson) return;
    leaderboard.syncWithServer({ force: true });
  };

  setInterval(triggerRealtimeSync, 15_000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) triggerRealtimeSync();
  });
  globalThis.addEventListener?.('focus', triggerRealtimeSync);
}

// --- Boot ------------------------------------------------------------------

async function boot() {
  try {
    setupChrome();
    practiceFilters = storage.read(STORAGE_KEYS.practice, {});
    const portraitBase = new URL('../trainers/people/portraits/', import.meta.url).href;

    // Kick off all asset fetches and OAuth config in parallel immediately
    const countriesPromise = fetch(
      new URL('../trainers/geography/countries.json', import.meta.url),
    ).then((r) => r.json());
    const outlinesPromise = fetch(
      new URL('../trainers/geography/outlines.json', import.meta.url),
    ).then((r) => r.json());
    const peoplePromise = fetch(
      new URL('../trainers/people/people.json', import.meta.url),
    ).then((r) => r.json());
    const portraitsPromise = fetch(
      new URL('../trainers/people/portraits.json', import.meta.url),
    ).then((r) => r.json());

    fetch('/api/github-config')
      .then((r) => (r.ok ? r.json() : null))
      .then((oauthConfig) => {
        githubClientId = oauthConfig?.clientId ?? null;
      })
      .catch(() => {});

    // Step 3: Handle GitHub OAuth redirect with ?code=<AUTH_CODE>
    const params = new URLSearchParams(globalThis.location.search);
    const oauthCode = params.get('code');
    const nextRoute = params.get('state') || params.get('next');
    const resumed = oauthCode || nextRoute ? null : nav.resume();

    if (oauthCode) {
      nav.seed(HOME_ROUTE, { url: globalThis.location.pathname });
      try {
        await auth.completeOAuthCallback(oauthCode);
        learningPath.setUser(auth.getUser());
        renderUserBadge();
      } catch (err) {
        showNotice(err.message || 'Could not complete GitHub sign-in.');
      }
    } else {
      learningPath.setUser(auth.getUser(), { sync: false });
    }

    // Build initial registry as soon as countries.json (25 KB) resolves so Home / Learning Path
    // renders immediately without waiting on outlines.json (620 KB) or people.json (390 KB)
    const countries = await countriesPromise;
    registry = buildRegistry({
      countries,
      outlines: { outlines: {} },
      people: null,
      portraits: null,
      portraitBase,
    });

    watchRealtimeLeaderboard();
    // Sync leaderboard in the background without blocking initial page render
    void leaderboard.syncWithServer({ force: true });

    watchForNewDay();
    globalThis.addEventListener('popstate', handlePopState);

    // Hydrate full outlines and people datasets as soon as their parallel fetches finish
    Promise.all([outlinesPromise, peoplePromise, portraitsPromise])
      .then(([outlines, people, portraits]) => {
        registry = buildRegistry({
          countries,
          outlines,
          people,
          portraits,
          portraitBase,
        });
        if (!activeRound && !activeLearningLesson && typeof currentViewRefresh === 'function') {
          currentViewRefresh();
        }
      })
      .catch((err) => {
        console.warn('[app] Background dataset hydration warning:', err);
      });

    // Back from the page the user had open before a reload or a sign-in detour.
    if (resumed && (!routeRequiresAuth(resumed.route) || auth.isAuthenticated())) {
      openRouteSafely(resumed.route);
      return;
    }

    // After sign-in the home page sits under the page the user asked for, so Back reaches it.
    nav.seed(HOME_ROUTE, nextRoute ? { url: globalThis.location.pathname } : {});
    const deepRoute = nextRoute && auth.isAuthenticated() ? routeFromNext(nextRoute) : null;
    if (deepRoute && deepRoute.name !== 'home') {
      openRouteSafely(deepRoute);
      return;
    }

    goHome();
  } catch (error) {
    console.error('[app] Failed to start', error);
    render(main);
    showNotice('LearningHub could not load its content. Try reloading the page.');
  }
}

boot();
