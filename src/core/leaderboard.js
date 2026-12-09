/**
 * Daily & All-Time Leaderboard Store.
 *
 * Tracks ONLY real player scores across days and syncs with the shared
 * `/api/leaderboard` endpoint so every user who visits the website and plays
 * sees each other's real performances in both Daily and All-Time leaderboards.
 */

import { STORAGE_KEYS } from './storage.js';

const LEGACY_SIMULATED_LOGINS = new Set([
  'torvalds',
  'gaearon',
  'sindresorhus',
  'yyx990803',
  'addyosmani',
]);

export const SUPPORTED_LEADERBOARD_TRAINERS = new Set([
  'word-rush',
  'word-chain',
  'timeline-sort',
  'mental-math',
  'pattern-memory',
  'famous-people',
]);

export const GLOBAL_SYNC_INTERVAL_MS = 2 * 60 * 60 * 1000; // 2 hours

/**
 * Compute the current and next 2-hour global leaderboard sync window boundaries.
 */
export function getTwoHourSyncSchedule(nowMs = Date.now()) {
  const safeNow = Number.isFinite(Number(nowMs)) ? Number(nowMs) : Date.now();
  const windowIndex = Math.floor(safeNow / GLOBAL_SYNC_INTERVAL_MS);
  const windowStartAt = windowIndex * GLOBAL_SYNC_INTERVAL_MS;
  const nextUpdateAt = (windowIndex + 1) * GLOBAL_SYNC_INTERVAL_MS;
  return {
    intervalMs: GLOBAL_SYNC_INTERVAL_MS,
    windowIndex,
    windowStartAt,
    nextUpdateAt,
    msUntilNextUpdate: Math.max(0, nextUpdateAt - safeNow),
  };
}

function isLowerBetter(trainerId) {
  return trainerId === 'figure-pairs';
}

function cleanEntry(entry) {
  if (!entry || typeof entry !== 'object') return null;
  if (entry.practice || entry.isPractice || entry.adminMode || entry.isAdminMode) return null;
  const login = String(entry.login ?? '').trim();
  const trainerId = String(entry.trainerId ?? '').trim();
  if (
    !login ||
    LEGACY_SIMULATED_LOGINS.has(login.toLowerCase()) ||
    !SUPPORTED_LEADERBOARD_TRAINERS.has(trainerId)
  ) {
    return null;
  }
  const playedAt = Number.isFinite(Number(entry.playedAt)) ? Number(entry.playedAt) : Date.now();
  return {
    login,
    avatarUrl:
      typeof entry.avatarUrl === 'string' && entry.avatarUrl.startsWith('https://')
        ? entry.avatarUrl
        : `https://github.com/${encodeURIComponent(login)}.png?size=120`,
    puzzleDate: String(entry.puzzleDate ?? '').trim(),
    trainerId,
    variantKey: String(entry.variantKey ?? 'daily').trim() || 'daily',
    score: Number(entry.score),
    mistakes: Number.isFinite(Number(entry.mistakes)) ? Number(entry.mistakes) : 0,
    totalAnswered: Number.isFinite(Number(entry.totalAnswered))
      ? Number(entry.totalAnswered)
      : Number(entry.score),
    elapsedMs: Number.isFinite(Number(entry.elapsedMs)) ? Number(entry.elapsedMs) : 0,
    categoryLabel: entry.categoryLabel ? String(entry.categoryLabel) : null,
    letter: entry.letter ? String(entry.letter) : null,
    playedAt,
  };
}

/**
 * @param {{storage: object, fetchImpl?: typeof fetch, onServerToday?: (iso: string) => void, preferences?: object, learningPath?: object}} options
 */
export function createLeaderboardStore({
  storage,
  fetchImpl = globalThis.fetch,
  onServerToday = null,
  preferences = null,
  learningPath = null,
}) {
  // Stored shape: { entries: Array<{login, avatarUrl, puzzleDate, trainerId, variantKey, score, elapsedMs, categoryLabel, letter}>, lastSyncedAt?: number|null, lastSyncedWindowIndex?: number|null, serverToday?: string|null }
  let state = storage.read(STORAGE_KEYS.leaderboard, {
    entries: [],
    lastSyncedAt: null,
    lastSyncedWindowIndex: null,
    serverToday: null,
  });
  const listeners = new Set();

  function notifyListeners() {
    for (const fn of listeners) {
      try {
        fn(state.entries);
      } catch {
        /* ignore listener errors */
      }
    }
  }

  // Clean-slate v4 reset: purge all legacy v1/v2/v3 leaderboard keys so old entries are not re-imported
  for (const legacyKey of [
    'learninghub.v3.leaderboard',
    'learninghub.v2.leaderboard',
    'learninghub.v1.leaderboard',
  ]) {
    try {
      storage.remove(legacyKey);
    } catch {
      /* ignore */
    }
  }

  if (!Array.isArray(state?.entries)) {
    state = { entries: [], lastSyncedAt: null, lastSyncedWindowIndex: null, serverToday: null };
  } else {
    let hadLegacyOrSensitive = false;
    const filtered = [];
    for (const raw of state.entries) {
      if (raw && 'name' in raw) hadLegacyOrSensitive = true;
      const cleaned = cleanEntry(raw);
      if (cleaned) {
        filtered.push(cleaned);
      } else {
        hadLegacyOrSensitive = true;
      }
    }
    if (hadLegacyOrSensitive || filtered.length !== state.entries.length) {
      state = {
        entries: filtered,
        lastSyncedAt: state.lastSyncedAt ?? null,
        lastSyncedWindowIndex: state.lastSyncedWindowIndex ?? null,
        serverToday: state.serverToday ?? null,
      };
      storage.write(STORAGE_KEYS.leaderboard, state);
    }
  }

  function persist() {
    storage.write(STORAGE_KEYS.leaderboard, state);
  }

  /**
   * Merge an array of remote or local entries into the store, keeping the best
   * performance for each `(login, puzzleDate, trainerId, variantKey)`.
   */
  function mergeEntries(incomingEntries = []) {
    if (!Array.isArray(incomingEntries) || incomingEntries.length === 0) {
      return state.entries;
    }

    let changed = false;
    for (const rawEntry of incomingEntries) {
      const entry = cleanEntry(rawEntry);
      if (!entry?.login || !entry?.puzzleDate || !entry?.trainerId || typeof entry.score !== 'number') {
        continue;
      }
      const lowerBetter = isLowerBetter(entry.trainerId);
      const existingIdx = state.entries.findIndex(
        (e) =>
          e.login.toLowerCase() === entry.login.toLowerCase() &&
          e.puzzleDate === entry.puzzleDate &&
          e.trainerId === entry.trainerId &&
          (e.variantKey ?? 'daily') === (entry.variantKey ?? 'daily'),
      );

      if (existingIdx >= 0) {
        const prev = state.entries[existingIdx];
        const isBetter = lowerBetter ? entry.score < prev.score : entry.score > prev.score;
        const isEqualFaster =
          entry.score === prev.score &&
          (entry.elapsedMs ?? Infinity) < (prev.elapsedMs ?? Infinity);
        if (isBetter || isEqualFaster) {
          state.entries[existingIdx] = { ...prev, ...entry };
          changed = true;
        }
      } else {
        state.entries.push({ ...entry });
        changed = true;
      }
    }

    if (changed) {
      persist();
      notifyListeners();
    }
    return state.entries;
  }

  /**
   * Synchronize local entries with the shared backend (`/api/leaderboard`) so
   * every user sees all players' daily and all-time scores in real time.
   */
  async function syncWithServer({ force = true } = {}) {
    if (typeof fetchImpl !== 'function') return state.entries;
    const schedule = getTwoHourSyncSchedule(Date.now());
    if (
      !force &&
      state.lastSyncedWindowIndex === schedule.windowIndex &&
      state.lastSyncedAt &&
      Date.now() - state.lastSyncedAt < GLOBAL_SYNC_INTERVAL_MS
    ) {
      return state.entries;
    }

    try {
      const hasLocal = state.entries.length > 0;
      const localPrefs =
        typeof preferences?.getState === 'function' ? preferences.getState() : null;
      const hasPrefs =
        Boolean(localPrefs) &&
        (Object.keys(localPrefs.favoritesByUser ?? {}).length > 0 ||
          Object.keys(localPrefs.votesByCategory ?? {}).length > 0);
      const localLearningPath =
        typeof learningPath?.getAllUsersState === 'function'
          ? learningPath.getAllUsersState()
          : null;
      const hasLearningPath =
        Boolean(localLearningPath) && Object.keys(localLearningPath).length > 0;
      const shouldPost = hasLocal || hasPrefs || hasLearningPath;
      const response = await fetchImpl('/api/leaderboard', {
        method: shouldPost ? 'POST' : 'GET',
        cache: 'no-store',
        headers: shouldPost
          ? { 'Content-Type': 'application/json', Accept: 'application/json' }
          : { Accept: 'application/json' },
        body: shouldPost
          ? JSON.stringify({
              entries: state.entries,
              ...(hasPrefs ? { preferences: localPrefs } : {}),
              ...(hasLearningPath ? { learningPathByUser: localLearningPath } : {}),
            })
          : undefined,
      });
      if (!response?.ok) return state.entries;
      const data = await response.json();
      state.lastSyncedAt = Date.now();
      state.lastSyncedWindowIndex = schedule.windowIndex;
      if (typeof data?.serverToday === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(data.serverToday)) {
        state.serverToday = data.serverToday;
        onServerToday?.(data.serverToday);
      }
      if (data?.preferences && typeof preferences?.mergeRemotePreferences === 'function') {
        preferences.mergeRemotePreferences(data.preferences);
      }
      if (
        data?.learningPathByUser &&
        typeof learningPath?.mergeRemoteLearningPath === 'function'
      ) {
        learningPath.mergeRemoteLearningPath(data.learningPathByUser);
      }
      persist();
      if (Array.isArray(data?.entries)) {
        mergeEntries(data.entries);
      } else {
        notifyListeners();
      }
    } catch {
      /* offline or test environment — local entries remain intact */
    }
    return state.entries;
  }

  function getSyncSchedule(nowMs = Date.now()) {
    const schedule = getTwoHourSyncSchedule(nowMs);
    return {
      ...schedule,
      lastSyncedAt: state.lastSyncedAt ?? null,
      lastSyncedWindowIndex: state.lastSyncedWindowIndex ?? null,
      serverToday: state.serverToday ?? null,
    };
  }

  /**
   * Record a user's round score onto the leaderboard and push it to the shared server.
   */
  function recordEntry({ user, result, adminMode = false, sync = true }) {
    if (!user?.login || !result) return null;
    if (adminMode || result.adminMode || result.isAdminMode || result.isPractice || result.practice) {
      return null;
    }

    const isFigurePairs = isLowerBetter(result.trainerId);
    // For Figure Pairs, the user's leaderboard score is total tries (totalAnswered),
    // or mistakes + pairs matched if totalAnswered is absent. Fewer tries = better!
    const recordedScore = isFigurePairs
      ? result.totalAnswered || (result.mistakes ?? 0) + (result.correctCount ?? 0)
      : result.score;
    const rawPlayedAt = Number(result.playedAt);
    const playedAt = Number.isFinite(rawPlayedAt) && rawPlayedAt > 0 ? rawPlayedAt : Date.now();

    const record = cleanEntry({
      login: user.login,
      avatarUrl: user.avatarUrl || `https://github.com/${user.login}.png?size=120`,
      puzzleDate: result.puzzleDate,
      trainerId: result.trainerId,
      variantKey: result.variantKey || 'daily',
      score: recordedScore,
      mistakes: result.mistakes ?? 0,
      totalAnswered: result.totalAnswered ?? recordedScore,
      elapsedMs: result.elapsedMs,
      categoryLabel: result.wordRush?.categoryLabel ?? null,
      letter: result.wordRush?.letter ?? null,
      playedAt,
    });
    if (!record) return null;

    const existingIdx = state.entries.findIndex(
      (e) =>
        e.login?.toLowerCase() === record.login.toLowerCase() &&
        e.puzzleDate === record.puzzleDate &&
        e.trainerId === record.trainerId &&
        e.variantKey === record.variantKey,
    );

    if (existingIdx >= 0) {
      const prev = state.entries[existingIdx];
      const isBetter = isFigurePairs
        ? record.score < prev.score
        : record.score > prev.score;
      const isEqualFaster =
        record.score === prev.score &&
        (record.elapsedMs ?? Infinity) <= (prev.elapsedMs ?? Infinity);
      if (isBetter || isEqualFaster) {
        state.entries[existingIdx] = record;
      }
    } else {
      state.entries.push(record);
    }

    persist();
    notifyListeners();

    if (sync && typeof fetchImpl === 'function') {
      const localPrefs =
        typeof preferences?.getState === 'function' ? preferences.getState() : undefined;
      const localLearningPath =
        typeof learningPath?.getAllUsersState === 'function'
          ? learningPath.getAllUsersState()
          : undefined;
      fetchImpl('/api/leaderboard', {
        method: 'POST',
        cache: 'no-store',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          entry: record,
          entries: state.entries,
          ...(localPrefs ? { preferences: localPrefs } : {}),
          ...(localLearningPath && Object.keys(localLearningPath).length > 0
            ? { learningPathByUser: localLearningPath }
            : {}),
        }),
      })
        .then((r) => (r?.ok ? r.json() : null))
        .then((data) => {
          const schedule = getTwoHourSyncSchedule(Date.now());
          state.lastSyncedAt = Date.now();
          state.lastSyncedWindowIndex = schedule.windowIndex;
          if (typeof data?.serverToday === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(data.serverToday)) {
            state.serverToday = data.serverToday;
            onServerToday?.(data.serverToday);
          }
          if (data?.preferences && typeof preferences?.mergeRemotePreferences === 'function') {
            preferences.mergeRemotePreferences(data.preferences);
          }
          if (
            data?.learningPathByUser &&
            typeof learningPath?.mergeRemoteLearningPath === 'function'
          ) {
            learningPath.mergeRemoteLearningPath(data.learningPathByUser);
          }
          persist();
          if (Array.isArray(data?.entries)) {
            mergeEntries(data.entries);
          }
        })
        .catch(() => {});
    }

    return record;
  }

  /**
   * Get the daily leaderboard for a specific puzzleDate (defaults to Word Rush).
   */
  function dailyLeaderboard(puzzleDate, { trainerId = 'word-rush' } = {}) {
    const lowerBetter = isLowerBetter(trainerId);
    const userEntries = state.entries.filter(
      (e) => e.puzzleDate === puzzleDate && e.trainerId === trainerId,
    );
    const byLogin = new Map();

    for (const entry of userEntries) {
      const key = entry.login.toLowerCase();
      const prev = byLogin.get(key);
      if (!prev) {
        byLogin.set(key, { ...entry });
      } else {
        const isBetter = lowerBetter ? entry.score < prev.score : entry.score > prev.score;
        const isEqualFaster =
          entry.score === prev.score &&
          (entry.elapsedMs ?? Infinity) < (prev.elapsedMs ?? Infinity);
        if (isBetter || isEqualFaster) {
          byLogin.set(key, { ...entry });
        }
      }
    }

    return [...byLogin.values()]
      .sort((a, b) => {
        const scoreDiff = lowerBetter ? a.score - b.score : b.score - a.score;
        if (scoreDiff !== 0) return scoreDiff;
        return (a.elapsedMs ?? 120000) - (b.elapsedMs ?? 120000);
      })
      .map((entry, idx) => ({ ...entry, rank: idx + 1 }));
  }

  /**
   * Get the all-time leaderboard across all users for a given trainer,
   * preserving the puzzleDate and elapsedMs of each player's best performance.
   */
  function allTimeLeaderboard({ trainerId = 'word-rush' } = {}) {
    const lowerBetter = isLowerBetter(trainerId);
    const userEntries = state.entries.filter((e) => e.trainerId === trainerId);
    const aggregatedUsers = new Map();

    for (const entry of userEntries) {
      const key = entry.login.toLowerCase();
      const entryTime = Number.isFinite(Number(entry.elapsedMs))
        ? Number(entry.elapsedMs)
        : Infinity;
      const current = aggregatedUsers.get(key) ?? {
        login: entry.login,
        avatarUrl: entry.avatarUrl,
        totalWords: 0,
        bestScore: lowerBetter ? Infinity : -Infinity,
        bestElapsedMs: Infinity,
        bestDate: entry.puzzleDate || null,
        puzzleDate: entry.puzzleDate || null,
        elapsedMs: Number.isFinite(Number(entry.elapsedMs)) ? Number(entry.elapsedMs) : 0,
        roundsPlayed: 0,
      };
      current.totalWords += entry.score;
      current.roundsPlayed += 1;

      const isBetterRun = lowerBetter
        ? entry.score < current.bestScore ||
          (entry.score === current.bestScore && entryTime < current.bestElapsedMs)
        : entry.score > current.bestScore ||
          (entry.score === current.bestScore && entryTime < current.bestElapsedMs);

      if (isBetterRun) {
        current.bestScore = entry.score;
        current.bestElapsedMs = entryTime;
        current.bestDate = entry.puzzleDate || current.bestDate;
        current.puzzleDate = entry.puzzleDate || current.puzzleDate;
        current.elapsedMs = Number.isFinite(Number(entry.elapsedMs)) ? Number(entry.elapsedMs) : 0;
      }

      aggregatedUsers.set(key, current);
    }

    return [...aggregatedUsers.values()]
      .sort((a, b) => {
        if (lowerBetter) {
          // For Figure Pairs all-time: fewest best-run tries first, then fastest time used, then most rounds completed
          return (
            a.bestScore - b.bestScore ||
            (a.bestElapsedMs ?? Infinity) - (b.bestElapsedMs ?? Infinity) ||
            b.roundsPlayed - a.roundsPlayed
          );
        }
        // For People Guesser: ranked by best single-day people guessed first, then cumulative guesses
        if (trainerId === 'famous-people') {
          return (
            b.bestScore - a.bestScore ||
            b.totalWords - a.totalWords ||
            (a.bestElapsedMs ?? Infinity) - (b.bestElapsedMs ?? Infinity)
          );
        }
        return (
          b.totalWords - a.totalWords ||
          b.bestScore - a.bestScore ||
          (a.bestElapsedMs ?? Infinity) - (b.bestElapsedMs ?? Infinity)
        );
      })
      .map((entry, idx) => ({ ...entry, rank: idx + 1 }));
  }

  return {
    recordEntry,
    mergeEntries,
    syncWithServer,
    getSyncSchedule,
    getServerToday: () => state.serverToday,
    dailyLeaderboard,
    allTimeLeaderboard,
    allEntries: () => [...state.entries],
    subscribe(listener) {
      if (typeof listener === 'function') {
        listeners.add(listener);
      }
      return () => listeners.delete(listener);
    },
  };
}
