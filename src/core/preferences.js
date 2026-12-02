/**
 * Gamemode Favorites & Likes/Dislikes Store.
 *
 * - Favorites: Each user can favorite gamemodes (`categoryId`) so they appear
 *   at the top of the home screen in the exact order they were favorited.
 *   Favorited gamemodes can also be reordered (moved earlier/later).
 * - Likes & Dislikes: Each user gets at most 1 vote (`'like'` or `'dislike'`)
 *   per gamemode (`categoryId`). Toggling the same vote removes it; switching
 *   from like to dislike (or vice versa) updates the user's vote.
 */

import { STORAGE_KEYS } from './storage.js';

function normaliseLogin(user) {
  const raw = typeof user === 'string' ? user : user?.login;
  const clean = String(raw ?? '').trim().toLowerCase();
  return clean || '__guest__';
}

function normalizeFavoritesRecord(rawEntry) {
  if (Array.isArray(rawEntry)) {
    return {
      items: Array.from(new Set(rawEntry.map((id) => String(id ?? '').trim()).filter(Boolean))),
      updatedAt: 0,
    };
  }
  if (rawEntry && typeof rawEntry === 'object' && Array.isArray(rawEntry.items)) {
    return {
      items: Array.from(
        new Set(rawEntry.items.map((id) => String(id ?? '').trim()).filter(Boolean)),
      ),
      updatedAt: Number.isFinite(Number(rawEntry.updatedAt)) ? Number(rawEntry.updatedAt) : 0,
    };
  }
  return { items: [], updatedAt: 0 };
}

function normalizeVotesMap(rawVotes) {
  const out = {};
  if (!rawVotes || typeof rawVotes !== 'object') return out;
  for (const [rawLogin, rawVal] of Object.entries(rawVotes)) {
    const login = String(rawLogin ?? '').trim().toLowerCase();
    if (!login) continue;
    if (rawVal === 'like' || rawVal === 'dislike') {
      out[login] = { vote: rawVal, updatedAt: 0 };
    } else if (
      rawVal &&
      typeof rawVal === 'object' &&
      (rawVal.vote === 'like' || rawVal.vote === 'dislike' || rawVal.vote === null)
    ) {
      out[login] = {
        vote: rawVal.vote,
        updatedAt: Number.isFinite(Number(rawVal.updatedAt)) ? Number(rawVal.updatedAt) : 0,
      };
    }
  }
  return out;
}

/**
 * @param {{ storage: { read: Function, write: Function }, fetchImpl?: typeof fetch }} options
 */
export function createPreferencesStore({ storage, fetchImpl = globalThis.fetch }) {
  const listeners = new Set();

  function notifyListeners(state) {
    for (const fn of listeners) {
      try {
        fn(state);
      } catch {
        /* ignore listener errors */
      }
    }
  }

  function readState() {
    const raw = storage.read(STORAGE_KEYS.preferences, null);
    const favoritesByUser = {};
    const votesByCategory = {};

    if (raw?.favoritesByUser && typeof raw.favoritesByUser === 'object') {
      for (const [rawLogin, entry] of Object.entries(raw.favoritesByUser)) {
        const login = String(rawLogin ?? '').trim().toLowerCase();
        if (!login) continue;
        favoritesByUser[login] = normalizeFavoritesRecord(entry);
      }
    }

    if (raw?.votesByCategory && typeof raw.votesByCategory === 'object') {
      for (const [categoryId, rawVotes] of Object.entries(raw.votesByCategory)) {
        votesByCategory[categoryId] = normalizeVotesMap(rawVotes);
      }
    }

    // Migrate any guest favorites made before GitHub login completed into signed-in users if needed
    return { favoritesByUser, votesByCategory };
  }

  function writeState(state) {
    storage.write(STORAGE_KEYS.preferences, state);
    notifyListeners(state);
  }

  /**
   * Merge remote preferences from `/api/leaderboard` so each user's favorites
   * and votes stay persisted across devices and browser sessions.
   */
  function mergeRemotePreferences(remote) {
    if (!remote || typeof remote !== 'object') return readState();
    const state = readState();
    let changed = false;

    if (remote.favoritesByUser && typeof remote.favoritesByUser === 'object') {
      for (const [rawLogin, rawEntry] of Object.entries(remote.favoritesByUser)) {
        const login = String(rawLogin ?? '').trim().toLowerCase();
        if (!login || login === '__guest__') continue;
        const inc = normalizeFavoritesRecord(rawEntry);
        const cur = state.favoritesByUser[login];
        if (!cur) {
          if (inc.items.length > 0 || inc.updatedAt > 0) {
            state.favoritesByUser[login] = inc;
            changed = true;
          }
        } else if (inc.updatedAt > cur.updatedAt) {
          if (
            JSON.stringify(cur.items) !== JSON.stringify(inc.items) ||
            cur.updatedAt !== inc.updatedAt
          ) {
            state.favoritesByUser[login] = inc;
            changed = true;
          }
        } else if (cur.updatedAt === 0 && cur.items.length === 0 && inc.items.length > 0) {
          state.favoritesByUser[login] = inc;
          changed = true;
        }
      }
    }

    if (remote.votesByCategory && typeof remote.votesByCategory === 'object') {
      for (const [categoryId, rawVotes] of Object.entries(remote.votesByCategory)) {
        const incVotes = normalizeVotesMap(rawVotes);
        const curVotes = { ...(state.votesByCategory[categoryId] ?? {}) };
        for (const [login, incVote] of Object.entries(incVotes)) {
          const curVote = curVotes[login];
          if (!curVote || incVote.updatedAt > curVote.updatedAt) {
            curVotes[login] = incVote;
            changed = true;
          }
        }
        state.votesByCategory[categoryId] = curVotes;
      }
    }

    if (changed) {
      writeState(state);
    }
    return state;
  }

  function pushToServer(state) {
    if (typeof fetchImpl !== 'function') return;
    fetchImpl('/api/leaderboard', {
      method: 'POST',
      cache: 'no-store',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ preferences: state }),
    })
      .then((r) => (r?.ok ? r.json() : null))
      .then((data) => {
        if (data?.preferences) {
          mergeRemotePreferences(data.preferences);
        }
      })
      .catch(() => {});
  }

  /**
   * Return the ordered list of favorited categoryIds for a user.
   * If a signed-in user has no favorites yet on this device, any favorites set
   * as `__guest__` before OAuth sign-in are automatically promoted to their account.
   */
  function getFavorites(user) {
    const login = normaliseLogin(user);
    const state = readState();
    const record = state.favoritesByUser[login];
    if (record && Array.isArray(record.items) && record.items.length > 0) {
      return [...record.items];
    }
    if (login !== '__guest__' && !record) {
      const guestRecord = state.favoritesByUser.__guest__;
      if (guestRecord?.items?.length > 0) {
        state.favoritesByUser[login] = {
          items: [...guestRecord.items],
          updatedAt: Date.now(),
        };
        delete state.favoritesByUser.__guest__;
        writeState(state);
        pushToServer(state);
        return [...state.favoritesByUser[login].items];
      }
    }
    return Array.isArray(record?.items) ? [...record.items] : [];
  }

  function isFavorite(user, categoryId) {
    if (!categoryId) return false;
    return getFavorites(user).includes(categoryId);
  }

  /**
   * Toggle a gamemode in the user's favorites list.
   * Newly favorited gamemodes are appended to the end of the user's favorites
   * so favorites appear at the top in the order they were favorited.
   */
  function toggleFavorite(user, categoryId, { sync = true } = {}) {
    if (!categoryId) return [];
    const login = normaliseLogin(user);
    const state = readState();
    const current = [...(state.favoritesByUser[login]?.items ?? [])];
    const idx = current.indexOf(categoryId);
    if (idx >= 0) {
      current.splice(idx, 1);
    } else {
      current.push(categoryId);
    }
    state.favoritesByUser[login] = {
      items: current,
      updatedAt: Date.now(),
    };
    writeState(state);
    if (sync && login !== '__guest__') {
      pushToServer(state);
    }
    return [...current];
  }

  /**
   * Move a favorited gamemode up (-1) or down (+1) in the user's favorite order.
   */
  function moveFavorite(user, categoryId, delta, { sync = true } = {}) {
    const login = normaliseLogin(user);
    const state = readState();
    const current = [...(state.favoritesByUser[login]?.items ?? [])];
    const idx = current.indexOf(categoryId);
    if (idx < 0) return current;
    const targetIdx = idx + delta;
    if (targetIdx < 0 || targetIdx >= current.length) return current;
    const [item] = current.splice(idx, 1);
    current.splice(targetIdx, 0, item);
    state.favoritesByUser[login] = {
      items: current,
      updatedAt: Date.now(),
    };
    writeState(state);
    if (sync && login !== '__guest__') {
      pushToServer(state);
    }
    return [...current];
  }

  /**
   * Sort categories so favorited categories appear first (in favorite order),
   * followed by non-favorited categories in their original order.
   */
  function sortCategories(categories, user) {
    const favs = getFavorites(user);
    if (favs.length === 0) return [...categories];
    const favIndex = new Map(favs.map((id, index) => [id, index]));
    return [...categories].sort((a, b) => {
      const aFav = favIndex.has(a.id);
      const bFav = favIndex.has(b.id);
      if (aFav && bFav) return favIndex.get(a.id) - favIndex.get(b.id);
      if (aFav) return -1;
      if (bFav) return 1;
      return 0;
    });
  }

  /**
   * Get aggregate likes, dislikes, and the current user's vote for a gamemode.
   * @returns {{ likes: number, dislikes: number, userVote: 'like' | 'dislike' | null }}
   */
  function getReaction(categoryId, user) {
    const login = normaliseLogin(user);
    const state = readState();
    const votes = state.votesByCategory[categoryId];
    if (!votes || typeof votes !== 'object') {
      return { likes: 0, dislikes: 0, userVote: null };
    }
    let likes = 0;
    let dislikes = 0;
    for (const v of Object.values(votes)) {
      const voteVal = typeof v === 'string' ? v : v?.vote;
      if (voteVal === 'like') likes += 1;
      else if (voteVal === 'dislike') dislikes += 1;
    }
    const userEntry = votes[login];
    const rawUserVote = typeof userEntry === 'string' ? userEntry : userEntry?.vote;
    const userVote = rawUserVote === 'like' || rawUserVote === 'dislike' ? rawUserVote : null;
    return { likes, dislikes, userVote };
  }

  /**
   * Cast or toggle a `'like'` or `'dislike'` vote for `categoryId`.
   * Strictly 1 vote per user per gamemode. Clicking the active vote removes it.
   */
  function vote(user, categoryId, voteType, { sync = true } = {}) {
    if (!categoryId || (voteType !== 'like' && voteType !== 'dislike')) {
      return getReaction(categoryId, user);
    }
    const login = normaliseLogin(user);
    const state = readState();
    const currentVotes = { ...(state.votesByCategory[categoryId] ?? {}) };
    const prevVal =
      typeof currentVotes[login] === 'string' ? currentVotes[login] : currentVotes[login]?.vote;

    if (prevVal === voteType) {
      currentVotes[login] = { vote: null, updatedAt: Date.now() };
    } else {
      currentVotes[login] = { vote: voteType, updatedAt: Date.now() };
    }

    state.votesByCategory[categoryId] = currentVotes;
    writeState(state);
    if (sync && login !== '__guest__') {
      pushToServer(state);
    }
    return getReaction(categoryId, user);
  }

  return {
    getFavorites,
    isFavorite,
    toggleFavorite,
    moveFavorite,
    sortCategories,
    getReaction,
    vote,
    getState: readState,
    mergeRemotePreferences,
    subscribe(listener) {
      if (typeof listener === 'function') {
        listeners.add(listener);
      }
      return () => listeners.delete(listener);
    },
  };
}
