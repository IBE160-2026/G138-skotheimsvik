/**
 * Browser-history integration (pure logic, no DOM — the History API is injected).
 *
 * LearningHub is a single page. Without this module every view shares the one
 * history entry the page was loaded with, so the browser's Back button leaves
 * the site instead of going to the previous screen.
 *
 * Model:
 *  - Every real page (home, a gamemode, a trainer, …) is one history entry.
 *  - Overlays that run on top of a page — a lesson, a running round, the
 *    results screen — do not get entries of their own; they ride on the entry
 *    of the page that hosts them. Reloading therefore lands on the host page.
 *  - Each entry remembers the key of the entry directly below it (`prev`), so
 *    an in-app "back" control can pop instead of pushing a duplicate page.
 *
 * The URL is never changed, so deep links, OAuth redirects and hosting rewrites
 * keep working exactly as before.
 */

const STATE_VERSION = 1;

const ID = /^[A-Za-z0-9][A-Za-z0-9-]{0,63}$/;
const VARIANT = /^[A-Za-z0-9][A-Za-z0-9._:+-]{0,47}$/;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

const PARAM_PATTERNS = Object.freeze({
  modeId: ID,
  categoryId: ID,
  trainerId: ID,
  variantKey: VARIANT,
  puzzleDate: ISO_DATE,
});

/** `auth` marks pages that need a signed-in user (mirrors `requireAuth` in app.js). */
const ROUTES = Object.freeze({
  home: { auth: false, params: [] },
  'learning-path': { auth: true, params: [] },
  'learning-path-mode': { auth: true, params: ['modeId'] },
  'language-learning': { auth: true, params: [] },
  category: { auth: true, params: ['categoryId'] },
  trainer: { auth: true, params: ['trainerId'] },
  briefing: { auth: true, params: ['trainerId', 'variantKey', 'puzzleDate'] },
  practice: { auth: true, params: ['trainerId'] },
  leaderboard: { auth: true, params: [] },
  archive: { auth: true, params: [] },
  progress: { auth: true, params: [] },
});

export const HOME_ROUTE = Object.freeze({ name: 'home' });

/**
 * Validate and normalise a route. Unknown names, missing or malformed
 * parameters give `null`; extra properties are dropped.
 *
 * @param {unknown} value
 * @returns {{name: string, [param: string]: string} | null}
 */
export function parseRoute(value) {
  if (!value || typeof value !== 'object') return null;
  const definition = Object.hasOwn(ROUTES, value.name) ? ROUTES[value.name] : null;
  if (!definition) return null;

  const route = { name: value.name };
  for (const param of definition.params) {
    const raw = value[param];
    if (typeof raw !== 'string' || !PARAM_PATTERNS[param].test(raw)) return null;
    route[param] = raw;
  }
  return route;
}

/**
 * Stable identity of a page, including its parameters.
 * @param {unknown} route
 * @returns {string | null}
 */
export function routeKey(route) {
  const parsed = parseRoute(route);
  if (!parsed) return null;
  return [parsed.name, ...ROUTES[parsed.name].params.map((param) => parsed[param])].join('|');
}

/** @param {unknown} route */
export function routeRequiresAuth(route) {
  const parsed = parseRoute(route);
  return Boolean(parsed && ROUTES[parsed.name].auth);
}

/**
 * Map the `state` / `next` value that survives the GitHub OAuth round trip
 * (`learning-path`, `trainer:word-rush`, …) to a route.
 *
 * @param {unknown} next
 */
export function routeFromNext(next) {
  const value = String(next ?? '').trim();
  if (!value || value === 'home') return { ...HOME_ROUTE };
  if (['learning-path', 'language-learning', 'leaderboard', 'archive', 'progress'].includes(value)) {
    return { name: value };
  }
  if (value.startsWith('learning-path-mode:')) {
    return parseRoute({
      name: 'learning-path-mode',
      modeId: value.slice('learning-path-mode:'.length),
    });
  }
  if (value.startsWith('trainer:')) {
    return parseRoute({ name: 'trainer', trainerId: value.slice('trainer:'.length) });
  }
  if (value.startsWith('category:')) {
    return parseRoute({ name: 'category', categoryId: value.slice('category:'.length) });
  }
  return null;
}

function toState(entry) {
  return { lh: STATE_VERSION, route: entry.route, prev: entry.prev };
}

/**
 * Read a `history.state` / `popstate` state. `null` when the entry was not
 * created by this app (for example the `#main` skip link) or was tampered with.
 *
 * @param {unknown} state
 * @returns {{route: object, prev: string | null} | null}
 */
export function parseEntry(state) {
  if (!state || typeof state !== 'object' || state.lh !== STATE_VERSION) return null;
  const route = parseRoute(state.route);
  if (!route) return null;
  return { route, prev: typeof state.prev === 'string' && state.prev ? state.prev : null };
}

/** How long an in-app "back" is assumed to still be on its way to `popstate`. */
const BACK_IN_FLIGHT_MS = 600;

/**
 * @param {{
 *   history: {state: unknown, pushState: Function, replaceState: Function, back: Function},
 *   now?: () => number,
 * }} options
 */
export function createNavHistory({ history, now = () => Date.now() }) {
  /** The entry the browser is positioned on. */
  let current = null;
  /** When an in-app "back" last asked the browser to go back and has not landed yet. */
  let backAskedAt = null;

  function mustParse(route) {
    const parsed = parseRoute(route);
    if (!parsed) throw new TypeError(`Unknown route: ${JSON.stringify(route)}`);
    return parsed;
  }

  return {
    /** The entry the browser is on right now (`null` before `resume`/`seed`). */
    current: () => current,

    /**
     * After a reload the browser keeps the entry's state. Returns that entry,
     * or `null` on a fresh load (or an entry we did not create).
     */
    resume() {
      const entry = parseEntry(history.state);
      if (entry) current = entry;
      return entry;
    },

    /**
     * Make `route` the one and only entry, e.g. at boot. Pass `url` to strip
     * OAuth query parameters at the same time.
     */
    seed(route, { url } = {}) {
      const entry = { route: mustParse(route), prev: null };
      history.replaceState(toState(entry), '', url);
      current = entry;
      backAskedAt = null;
      return entry;
    },

    /**
     * Show `route` as the current page: a new entry when it is a different page,
     * the same entry (updated in place) when it is the page we are already on —
     * so re-renders, filters and toggles never pile up history. `replace` forces
     * the in-place update, e.g. when an entry can no longer be shown.
     *
     * @returns {'push' | 'replace'}
     */
    commit(route, { replace = false } = {}) {
      const next = mustParse(route);
      if (current && (replace || routeKey(current.route) === routeKey(next))) {
        const entry = { route: next, prev: current.prev };
        history.replaceState(toState(entry), '');
        current = entry;
        return 'replace';
      }
      const entry = { route: next, prev: current ? routeKey(current.route) : null };
      history.pushState(toState(entry), '');
      current = entry;
      backAskedAt = null;
      return 'push';
    },

    /**
     * An in-app "back" to a parent page. When the parent is the entry directly
     * below, step back to it (the caller renders from `popstate`) so Back and
     * Forward do not ping-pong between the same two pages. A second call before
     * the browser has landed is absorbed, so a double-click cannot skip a page.
     *
     * @returns {boolean} `true` when the parent is being reached through history.
     */
    up(route) {
      const key = routeKey(route);
      if (!key || !current || current.prev !== key) return false;
      const at = now();
      if (backAskedAt === null || at - backAskedAt >= BACK_IN_FLIGHT_MS) {
        backAskedAt = at;
        history.back();
      }
      return true;
    },

    /**
     * Call from `popstate`. Returns the entry we landed on and the one we left,
     * or `null` when the entry is not ours and should be ignored.
     */
    land(state) {
      backAskedAt = null;
      const entry = parseEntry(state);
      if (!entry) return null;
      const left = current;
      current = entry;
      return { entry, left };
    },

    /**
     * The browser moved onto an entry this app did not create (an edited
     * `#hash`, the skip link). Nothing was navigated, so the page being shown
     * simply claims that entry — it can never become a dead end.
     */
    adopt() {
      if (current) history.replaceState(toState(current), '');
    },

    /**
     * The browser moved off a page that is still hosting an overlay (a running
     * round or lesson). Put that page's entry back on top, so the user stays
     * where they are and history is exactly as it was.
     */
    restore(left) {
      if (!left) return;
      const entry = { route: left.route, prev: current ? routeKey(current.route) : null };
      history.pushState(toState(entry), '');
      current = entry;
    },
  };
}
