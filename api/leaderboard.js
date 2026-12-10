/**
 * Shared Daily & All-Time Leaderboard API (`GET /api/leaderboard` & `POST /api/leaderboard`).
 *
 * Persists real player leaderboard entries across all signed-in GitHub users so
 * every player sees everyone else's daily and all-time performances across devices.
 * Zero fake or pre-seeded players.
 *
 * Storage tiers (automatic multi-tier sync):
 *   1. Upstash Redis / Vercel KV REST API (`KV_REST_API_URL` & `KV_REST_API_TOKEN`
 *      or `UPSTASH_REDIS_REST_URL` & `UPSTASH_REDIS_REST_TOKEN`) when configured.
 *   2. Built-in compressed cloud KV store (`keyvalue.immanuel.co` with deflate +
 *      base64url chunking) so serverless deployments on Vercel persist scores
 *      globally out-of-the-box with zero external setup required.
 *   3. Local JSON file (`.data/leaderboard.json` or `/tmp/learninghub-leaderboard.json`)
 *      plus in-memory cache for fast local development and warm serverless instances.
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deflateRawSync, inflateRawSync } from 'node:zlib';
import { mergeLearningPathSnapshots } from '../src/core/learning-path.js';

const KV_KEY = 'learninghub:v4:leaderboard';
const KV_WORDS_KEY = 'learninghub:v3:learned_words';
const KV_PREFS_KEY = 'learninghub:v4:preferences';
const CLOUD_KV_APP_KEY = process.env.LEADERBOARD_KV_APP_KEY || 'u6i8mqsf';
const CLOUD_KV_PREFIX = 'lh_v4_clean';
const CLOUD_WORDS_PREFIX = 'lh_v3_words';
const CLOUD_PREFS_KEY = 'lh_v4_prefs';
const CLOUD_CHUNK_SIZE = 200;
const MAX_CLOUD_CHUNKS = 30;
const MAX_ENTRIES = 500;
export const GLOBAL_SYNC_INTERVAL_MS = 2 * 60 * 60 * 1000; // 2 hours

/**
 * Return the canonical UTC date (`YYYY-MM-DD`) from the server so all connected
 * devices share the exact same active "Today" leaderboard regardless of local
 * timezone or device clock differences.
 */
export function getServerTodayIso(now = new Date()) {
  const year = now.getUTCFullYear();
  const month = String(now.getUTCMonth() + 1).padStart(2, '0');
  const day = String(now.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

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

const HERE = dirname(fileURLToPath(import.meta.url));
const LOCAL_DATA_FILE = join(HERE, '..', '.data', 'leaderboard.json');
const TMP_DATA_FILE = '/tmp/learninghub-leaderboard.json';
const LOCAL_WORDS_FILE = join(HERE, '..', '.data', 'learned-words.json');
const TMP_WORDS_FILE = '/tmp/learninghub-learned-words.json';
const LOCAL_PREFS_FILE = join(HERE, '..', '.data', 'preferences.json');
const TMP_PREFS_FILE = '/tmp/learninghub-preferences.json';
const LOCAL_LP_FILE = join(HERE, '..', '.data', 'learning-path.json');
const TMP_LP_FILE = '/tmp/learninghub-learning-path.json';

/** In-memory cache shared across warm invocations. */
let memoryEntries = null;
let memoryLearnedWords = null;
let memoryPreferences = null;
let memoryLearningPath = null;

export const SUPPORTED_LEADERBOARD_TRAINERS = new Set([
  'word-rush',
  'word-chain',
  'timeline-sort',
  'mental-math',
  'pattern-memory',
  'famous-people',
]);

function isLowerBetterTrainer(trainerId) {
  return trainerId === 'figure-pairs';
}

function sanitizeEntry(raw) {
  if (!raw || typeof raw !== 'object') return null;
  if (raw.practice || raw.isPractice || raw.adminMode || raw.isAdminMode) return null;

  const login = String(raw.login ?? '').trim();
  const puzzleDate = String(raw.puzzleDate ?? '').trim();
  const trainerId = String(raw.trainerId ?? '').trim();
  const variantKey = String(raw.variantKey ?? 'daily').trim();
  const score = Number(raw.score);
  const playedAt = Number.isFinite(Number(raw.playedAt)) ? Number(raw.playedAt) : Date.now();

  if (
    !login ||
    !/^\d{4}-\d{2}-\d{2}$/.test(puzzleDate) ||
    !SUPPORTED_LEADERBOARD_TRAINERS.has(trainerId) ||
    !Number.isFinite(score)
  ) {
    return null;
  }

  return {
    login,
    avatarUrl:
      typeof raw.avatarUrl === 'string' && raw.avatarUrl.startsWith('https://')
        ? raw.avatarUrl
        : `https://github.com/${encodeURIComponent(login)}.png?size=120`,
    puzzleDate,
    trainerId,
    variantKey,
    score,
    mistakes: Number.isFinite(Number(raw.mistakes)) ? Number(raw.mistakes) : 0,
    totalAnswered: Number.isFinite(Number(raw.totalAnswered)) ? Number(raw.totalAnswered) : score,
    elapsedMs: Number.isFinite(Number(raw.elapsedMs)) ? Number(raw.elapsedMs) : 0,
    categoryLabel: typeof raw.categoryLabel === 'string' ? raw.categoryLabel.slice(0, 80) : null,
    letter: typeof raw.letter === 'string' ? raw.letter.slice(0, 8) : null,
    playedAt,
  };
}

/**
 * Merge two arrays of leaderboard entries, keeping each player's best score per
 * `(login, puzzleDate, trainerId, variantKey)`.
 */
export function mergeLeaderboardEntries(existing = [], incoming = []) {
  const map = new Map();

  for (const raw of [...existing, ...incoming]) {
    const entry = sanitizeEntry(raw);
    if (!entry) continue;
    const key = `${entry.login.toLowerCase()}|${entry.puzzleDate}|${entry.trainerId}|${entry.variantKey}`;
    const prev = map.get(key);
    if (!prev) {
      map.set(key, entry);
      continue;
    }
    const lowerBetter = isLowerBetterTrainer(entry.trainerId);
    const isBetter = lowerBetter ? entry.score < prev.score : entry.score > prev.score;
    const isEqualFaster =
      entry.score === prev.score && (entry.elapsedMs ?? Infinity) < (prev.elapsedMs ?? Infinity);
    if (isBetter || isEqualFaster) {
      map.set(key, entry);
    }
  }

  const merged = [...map.values()];
  if (merged.length > MAX_ENTRIES) {
    merged.sort((a, b) => (b.playedAt ?? 0) - (a.playedAt ?? 0));
    return merged.slice(0, MAX_ENTRIES);
  }
  return merged;
}

function readFileStore() {
  let combined = [];
  for (const candidate of [LOCAL_DATA_FILE, TMP_DATA_FILE]) {
    try {
      if (existsSync(candidate)) {
        const parsed = JSON.parse(readFileSync(candidate, 'utf8'));
        if (Array.isArray(parsed?.entries)) {
          combined = mergeLeaderboardEntries(combined, parsed.entries);
        }
      }
    } catch {
      /* ignore and try next */
    }
  }
  return combined;
}

function writeFileStore(entries) {
  const payload = JSON.stringify({ entries, updatedAt: Date.now() }, null, 2);
  let wroteAny = false;
  for (const candidate of [LOCAL_DATA_FILE, TMP_DATA_FILE]) {
    try {
      mkdirSync(dirname(candidate), { recursive: true });
      writeFileSync(candidate, payload, 'utf8');
      wroteAny = true;
    } catch {
      /* try fallback path */
    }
  }
  return wroteAny;
}

async function readKvStore() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;

  try {
    const res = await fetch(`${url.replace(/\/$/, '')}/get/${encodeURIComponent(KV_KEY)}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (!data?.result) return [];
    const parsed = typeof data.result === 'string' ? JSON.parse(data.result) : data.result;
    return Array.isArray(parsed?.entries) ? parsed.entries : Array.isArray(parsed) ? parsed : [];
  } catch {
    return null;
  }
}

async function writeKvStore(entries) {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return false;

  try {
    const res = await fetch(`${url.replace(/\/$/, '')}/set/${encodeURIComponent(KV_KEY)}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(JSON.stringify({ entries, updatedAt: Date.now() })),
    });
    return res.ok;
  } catch {
    return false;
  }
}

function packCompactEntry(e) {
  return [
    e.login,
    e.puzzleDate,
    e.trainerId,
    e.variantKey === 'daily' ? '' : e.variantKey,
    e.score,
    e.mistakes || 0,
    e.totalAnswered ?? e.score,
    e.elapsedMs || 0,
    e.categoryLabel || '',
    e.letter || '',
    e.playedAt || 0,
  ];
}

function unpackCompactEntry(row) {
  if (!Array.isArray(row) || row.length < 6) return sanitizeEntry(row);
  // Support both 11-element (no name) and legacy 12-element rows
  if (row.length >= 12 && /^\d{4}-\d{2}-\d{2}$/.test(String(row[2] ?? ''))) {
    const [
      login,
      _legacyName,
      puzzleDate,
      trainerId,
      variantKey,
      score,
      mistakes,
      totalAnswered,
      elapsedMs,
      categoryLabel,
      letter,
      playedAt,
    ] = row;
    return sanitizeEntry({
      login,
      avatarUrl: `https://github.com/${encodeURIComponent(login)}.png?size=120`,
      puzzleDate,
      trainerId,
      variantKey: variantKey || 'daily',
      score,
      mistakes,
      totalAnswered,
      elapsedMs,
      categoryLabel: categoryLabel || null,
      letter: letter || null,
      playedAt: playedAt || Date.now(),
    });
  }
  const [
    login,
    puzzleDate,
    trainerId,
    variantKey,
    score,
    mistakes,
    totalAnswered,
    elapsedMs,
    categoryLabel,
    letter,
    playedAt,
  ] = row;
  return sanitizeEntry({
    login,
    avatarUrl: `https://github.com/${encodeURIComponent(login)}.png?size=120`,
    puzzleDate,
    trainerId,
    variantKey: variantKey || 'daily',
    score,
    mistakes,
    totalAnswered,
    elapsedMs,
    categoryLabel: categoryLabel || null,
    letter: letter || null,
    playedAt: playedAt || Date.now(),
  });
}

async function fetchKvWithRetry(url, options = {}, retries = 5) {
  for (let attempt = 0; attempt < retries; attempt += 1) {
    try {
      const res = await fetch(url, options);
      if (res.ok) return res;
    } catch {
      /* retry */
    }
    if (attempt < retries - 1) {
      await new Promise((r) => setTimeout(r, 120 * (attempt + 1)));
    }
  }
  return null;
}

function encodeSafeBase64Url(buffer) {
  return Buffer.from(buffer).toString('base64url');
}

function decodeSafeText(str) {
  const clean = String(str ?? '').trim();
  if (!clean) return Buffer.alloc(0);
  if (/^[0-9a-fA-F]+$/.test(clean) && clean.length % 2 === 0) {
    return Buffer.from(clean, 'hex');
  }
  return Buffer.from(clean, 'base64url');
}

async function readCloudKvByPrefix(prefix) {
  try {
    const metaRes = await fetchKvWithRetry(
      `https://keyvalue.immanuel.co/api/KeyVal/GetValue/${CLOUD_KV_APP_KEY}/${prefix}_meta`,
      { cache: 'no-store' },
    );
    if (!metaRes) return { ok: false, entries: [] };
    const metaRaw = JSON.parse(await metaRes.text());
    if (!metaRaw || typeof metaRaw !== 'string' || metaRaw === '0') {
      return { ok: true, entries: [] };
    }
    const chunkCount = Number(metaRaw);
    if (!Number.isInteger(chunkCount) || chunkCount <= 0 || chunkCount > MAX_CLOUD_CHUNKS) {
      return { ok: false, entries: [] };
    }

    const chunks = [];
    for (let idx = 0; idx < chunkCount; idx += 1) {
      if (idx > 0) {
        await new Promise((r) => setTimeout(r, 150));
      }
      const res = await fetchKvWithRetry(
        `https://keyvalue.immanuel.co/api/KeyVal/GetValue/${CLOUD_KV_APP_KEY}/${prefix}_c${idx}`,
        { cache: 'no-store' },
      );
      if (!res) return { ok: false, entries: [] };
      const val = JSON.parse(await res.text());
      if (typeof val !== 'string' || !val) return { ok: false, entries: [] };
      chunks.push(val);
    }

    const joined = chunks.join('');
    if (!joined) return { ok: true, entries: [] };
    const decompressed = inflateRawSync(decodeSafeText(joined)).toString('utf8');
    const rows = JSON.parse(decompressed);
    if (!Array.isArray(rows)) return { ok: false, entries: [] };
    return { ok: true, entries: rows.map(unpackCompactEntry).filter(Boolean) };
  } catch {
    return { ok: false, entries: [] };
  }
}

let lastCloudEntriesReadAt = 0;
let lastCloudEntriesCache = null;
let lastCloudPrefsReadAt = 0;
let lastCloudPrefsCache = null;
const CLOUD_READ_CACHE_TTL_MS = 25_000;

async function readBuiltInCloudKv() {
  if (lastCloudEntriesCache && Date.now() - lastCloudEntriesReadAt < CLOUD_READ_CACHE_TTL_MS) {
    return lastCloudEntriesCache;
  }
  const res = await readCloudKvByPrefix(CLOUD_KV_PREFIX);
  if (res.ok) {
    lastCloudEntriesCache = res;
    lastCloudEntriesReadAt = Date.now();
  }
  return res;
}

async function writeBuiltInCloudKv(entries) {
  try {
    if (!Array.isArray(entries) || entries.length === 0) {
      const metaRes = await fetchKvWithRetry(
        `https://keyvalue.immanuel.co/api/KeyVal/UpdateValue/${CLOUD_KV_APP_KEY}/${CLOUD_KV_PREFIX}_meta/0`,
        { method: 'POST', cache: 'no-store' },
      );
      return Boolean(metaRes?.ok);
    }
    const compactRows = entries.map(packCompactEntry);
    const compressed = encodeSafeBase64Url(deflateRawSync(Buffer.from(JSON.stringify(compactRows))));
    const chunks = [];
    for (let i = 0; i < compressed.length; i += CLOUD_CHUNK_SIZE) {
      chunks.push(compressed.slice(i, i + CLOUD_CHUNK_SIZE));
    }
    if (chunks.length === 0 || chunks.length > MAX_CLOUD_CHUNKS) return false;

    for (let idx = 0; idx < chunks.length; idx += 1) {
      if (idx > 0) {
        await new Promise((r) => setTimeout(r, 160));
      }
      const res = await fetchKvWithRetry(
        `https://keyvalue.immanuel.co/api/KeyVal/UpdateValue/${CLOUD_KV_APP_KEY}/${CLOUD_KV_PREFIX}_c${idx}/${chunks[idx]}`,
        { method: 'POST', cache: 'no-store' },
      );
      if (!res) return false;
    }

    await new Promise((r) => setTimeout(r, 160));
    const metaRes = await fetchKvWithRetry(
      `https://keyvalue.immanuel.co/api/KeyVal/UpdateValue/${CLOUD_KV_APP_KEY}/${CLOUD_KV_PREFIX}_meta/${chunks.length}`,
      { method: 'POST', cache: 'no-store' },
    );
    return Boolean(metaRes?.ok);
  } catch {
    return false;
  }
}

function sanitizeLearnedWord(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const categoryId = String(raw.categoryId ?? '').trim().toLowerCase();
  const label = String(raw.label ?? '').trim().slice(0, 80);
  if (!categoryId || !label) return null;
  const alternatives = Array.isArray(raw.alternatives)
    ? raw.alternatives.map((a) => String(a ?? '').trim().slice(0, 80)).filter(Boolean).slice(0, 8)
    : undefined;
  return alternatives?.length ? { categoryId, label, alternatives } : { categoryId, label };
}

export function mergeLearnedWords(existing = [], incoming = []) {
  const map = new Map();
  for (const raw of [...existing, ...incoming]) {
    const item = sanitizeLearnedWord(raw);
    if (!item) continue;
    const key = `${item.categoryId}|${item.label.toLowerCase()}`;
    if (!map.has(key)) {
      map.set(key, item);
    }
  }
  return [...map.values()].slice(0, 2000);
}

function readLearnedWordsFileStore() {
  let combined = [];
  for (const candidate of [LOCAL_WORDS_FILE, TMP_WORDS_FILE]) {
    try {
      if (existsSync(candidate)) {
        const parsed = JSON.parse(readFileSync(candidate, 'utf8'));
        if (Array.isArray(parsed?.learnedWords)) {
          combined = mergeLearnedWords(combined, parsed.learnedWords);
        }
      }
    } catch {
      /* ignore */
    }
  }
  return combined;
}

function writeLearnedWordsFileStore(learnedWords) {
  const payload = JSON.stringify({ learnedWords, updatedAt: Date.now() }, null, 2);
  let wroteAny = false;
  for (const candidate of [LOCAL_WORDS_FILE, TMP_WORDS_FILE]) {
    try {
      mkdirSync(dirname(candidate), { recursive: true });
      writeFileSync(candidate, payload, 'utf8');
      wroteAny = true;
    } catch {
      /* ignore */
    }
  }
  return wroteAny;
}

export async function loadSharedLearnedWords() {
  const fileWords = readLearnedWordsFileStore();
  memoryLearnedWords = mergeLearnedWords(memoryLearnedWords ?? [], fileWords);
  return memoryLearnedWords;
}

export async function saveSharedLearnedWords(incomingWords = []) {
  const current = await loadSharedLearnedWords();
  const merged = mergeLearnedWords(current, incomingWords);
  memoryLearnedWords = merged;
  writeLearnedWordsFileStore(merged);
  return merged;
}

function sanitizePreferencesSnapshot(raw) {
  const favoritesByUser = {};
  const votesByCategory = {};

  if (raw?.favoritesByUser && typeof raw.favoritesByUser === 'object') {
    for (const [rawLogin, rawEntry] of Object.entries(raw.favoritesByUser)) {
      const login = String(rawLogin ?? '').trim().toLowerCase();
      if (!login) continue;
      const items = Array.isArray(rawEntry)
        ? rawEntry
        : Array.isArray(rawEntry?.items)
          ? rawEntry.items
          : [];
      const updatedAt = Number.isFinite(Number(rawEntry?.updatedAt))
        ? Number(rawEntry.updatedAt)
        : 0;
      const cleanItems = Array.from(
        new Set(
          items
            .map((id) => String(id ?? '').trim())
            .filter((id) => id.length > 0 && id.length <= 48),
        ),
      ).slice(0, 24);
      favoritesByUser[login] = { items: cleanItems, updatedAt };
    }
  }

  if (raw?.votesByCategory && typeof raw.votesByCategory === 'object') {
    for (const [rawCategory, rawVotes] of Object.entries(raw.votesByCategory)) {
      const categoryId = String(rawCategory ?? '').trim();
      if (!categoryId || !rawVotes || typeof rawVotes !== 'object') continue;
      const categoryMap = {};
      for (const [rawLogin, rawVote] of Object.entries(rawVotes)) {
        const login = String(rawLogin ?? '').trim().toLowerCase();
        if (!login) continue;
        const voteVal = typeof rawVote === 'string' ? rawVote : rawVote?.vote;
        const updatedAt = Number.isFinite(Number(rawVote?.updatedAt))
          ? Number(rawVote.updatedAt)
          : 0;
        if (voteVal === 'like' || voteVal === 'dislike' || voteVal === null) {
          categoryMap[login] = { vote: voteVal, updatedAt };
        }
      }
      votesByCategory[categoryId] = categoryMap;
    }
  }

  return { favoritesByUser, votesByCategory };
}

export function mergePreferencesSnapshots(existingRaw = {}, incomingRaw = {}) {
  const existing = sanitizePreferencesSnapshot(existingRaw);
  const incoming = sanitizePreferencesSnapshot(incomingRaw);
  const favoritesByUser = { ...existing.favoritesByUser };
  const votesByCategory = { ...existing.votesByCategory };

  for (const [login, incRecord] of Object.entries(incoming.favoritesByUser)) {
    const curRecord = favoritesByUser[login];
    if (!curRecord || (incRecord.updatedAt ?? 0) >= (curRecord.updatedAt ?? 0)) {
      favoritesByUser[login] = incRecord;
    }
  }

  for (const [categoryId, incVotes] of Object.entries(incoming.votesByCategory)) {
    const curVotes = { ...(votesByCategory[categoryId] ?? {}) };
    for (const [login, incVote] of Object.entries(incVotes)) {
      const curVote = curVotes[login];
      if (!curVote || (incVote.updatedAt ?? 0) >= (curVote.updatedAt ?? 0)) {
        curVotes[login] = incVote;
      }
    }
    votesByCategory[categoryId] = curVotes;
  }

  return { favoritesByUser, votesByCategory };
}

function readPreferencesFileStore() {
  let combined = { favoritesByUser: {}, votesByCategory: {} };
  for (const candidate of [LOCAL_PREFS_FILE, TMP_PREFS_FILE]) {
    try {
      if (existsSync(candidate)) {
        const parsed = JSON.parse(readFileSync(candidate, 'utf8'));
        if (parsed && typeof parsed === 'object') {
          combined = mergePreferencesSnapshots(combined, parsed);
        }
      }
    } catch {
      /* ignore */
    }
  }
  return combined;
}

function writePreferencesFileStore(preferences) {
  const payload = JSON.stringify({ ...preferences, updatedAt: Date.now() }, null, 2);
  let wroteAny = false;
  for (const candidate of [LOCAL_PREFS_FILE, TMP_PREFS_FILE]) {
    try {
      mkdirSync(dirname(candidate), { recursive: true });
      writeFileSync(candidate, payload, 'utf8');
      wroteAny = true;
    } catch {
      /* ignore */
    }
  }
  return wroteAny;
}

async function readCloudPreferences() {
  try {
    const res = await fetchKvWithRetry(
      `https://keyvalue.immanuel.co/api/KeyVal/GetValue/${CLOUD_KV_APP_KEY}/${CLOUD_PREFS_KEY}`,
      { cache: 'no-store' },
    );
    if (!res) return { ok: false, preferences: null };
    const raw = JSON.parse(await res.text());
    if (!raw || typeof raw !== 'string') {
      return { ok: true, preferences: { favoritesByUser: {}, votesByCategory: {} } };
    }
    const decompressed = inflateRawSync(decodeSafeText(raw)).toString('utf8');
    return { ok: true, preferences: sanitizePreferencesSnapshot(JSON.parse(decompressed)) };
  } catch {
    return { ok: false, preferences: null };
  }
}

async function writeCloudPreferences(preferences) {
  try {
    const compressed = encodeSafeBase64Url(
      deflateRawSync(Buffer.from(JSON.stringify(sanitizePreferencesSnapshot(preferences)))),
    );
    if (!compressed || compressed.length > 1500) return false;
    const res = await fetchKvWithRetry(
      `https://keyvalue.immanuel.co/api/KeyVal/UpdateValue/${CLOUD_KV_APP_KEY}/${CLOUD_PREFS_KEY}/${compressed}`,
      { method: 'POST', cache: 'no-store' },
    );
    return Boolean(res?.ok);
  } catch {
    return false;
  }
}

export async function loadSharedPreferences() {
  const filePrefs = readPreferencesFileStore();
  let cloudRes = lastCloudPrefsCache;
  if (!cloudRes || Date.now() - lastCloudPrefsReadAt >= CLOUD_READ_CACHE_TTL_MS) {
    cloudRes = await readCloudPreferences();
    if (cloudRes.ok) {
      lastCloudPrefsCache = cloudRes;
      lastCloudPrefsReadAt = Date.now();
    }
  }
  const merged = mergePreferencesSnapshots(
    memoryPreferences ?? {},
    mergePreferencesSnapshots(filePrefs, cloudRes?.preferences ?? {}),
  );
  memoryPreferences = merged;
  return merged;
}

export async function saveSharedPreferences(incomingPreferences = {}) {
  const current = await loadSharedPreferences();
  const merged = mergePreferencesSnapshots(current, incomingPreferences);
  const changed = JSON.stringify(merged) !== JSON.stringify(current);
  memoryPreferences = merged;
  if (changed) {
    writePreferencesFileStore(merged);
    lastCloudPrefsCache = { ok: true, preferences: merged };
    lastCloudPrefsReadAt = Date.now();
    void writeCloudPreferences(merged);
  }
  return merged;
}

function readLearningPathFileStore() {
  let combined = {};
  for (const candidate of [LOCAL_LP_FILE, TMP_LP_FILE]) {
    try {
      if (existsSync(candidate)) {
        const parsed = JSON.parse(readFileSync(candidate, 'utf8'));
        if (parsed?.byUser && typeof parsed.byUser === 'object') {
          combined = mergeLearningPathSnapshots(combined, parsed.byUser);
        }
      }
    } catch {
      /* ignore */
    }
  }
  return combined;
}

function writeLearningPathFileStore(byUser) {
  const payload = JSON.stringify({ byUser, updatedAt: Date.now() }, null, 2);
  let wroteAny = false;
  for (const candidate of [LOCAL_LP_FILE, TMP_LP_FILE]) {
    try {
      mkdirSync(dirname(candidate), { recursive: true });
      writeFileSync(candidate, payload, 'utf8');
      wroteAny = true;
    } catch {
      /* ignore */
    }
  }
  return wroteAny;
}

export async function loadSharedLearningPath() {
  const fileByUser = readLearningPathFileStore();
  const merged = mergeLearningPathSnapshots(memoryLearningPath ?? {}, fileByUser);
  memoryLearningPath = merged;
  return merged;
}

export async function saveSharedLearningPath(incomingByUser = {}) {
  const current = await loadSharedLearningPath();
  const merged = mergeLearningPathSnapshots(current, incomingByUser);
  memoryLearningPath = merged;
  writeLearningPathFileStore(merged);
  return merged;
}

export async function loadSharedEntries() {
  const [kvEntries, cloudResult] = await Promise.all([readKvStore(), readBuiltInCloudKv()]);
  const fileEntries = readFileStore();
  const combined = mergeLeaderboardEntries(
    memoryEntries ?? [],
    mergeLeaderboardEntries(
      fileEntries,
      mergeLeaderboardEntries(kvEntries ?? [], cloudResult?.entries ?? []),
    ),
  );
  memoryEntries = combined;
  return combined;
}

export async function saveSharedEntries(incomingEntries) {
  const [kvEntries, cloudResult] = await Promise.all([readKvStore(), readBuiltInCloudKv()]);
  const fileEntries = readFileStore();
  const current = mergeLeaderboardEntries(
    memoryEntries ?? [],
    mergeLeaderboardEntries(
      fileEntries,
      mergeLeaderboardEntries(kvEntries ?? [], cloudResult?.entries ?? []),
    ),
  );
  const merged = mergeLeaderboardEntries(current, incomingEntries);
  const changed = JSON.stringify(merged) !== JSON.stringify(current);
  memoryEntries = merged;
  if (changed) {
    writeFileStore(merged);
    lastCloudEntriesCache = { ok: true, entries: merged };
    lastCloudEntriesReadAt = Date.now();
    void writeKvStore(merged);
    if (cloudResult?.ok) {
      void writeBuiltInCloudKv(merged);
    }
  }
  return merged;
}

export async function resetSharedEntries() {
  memoryEntries = [];
  writeFileStore([]);
  await Promise.all([writeKvStore([]), writeBuiltInCloudKv([])]);
  return [];
}

export default async function handler(req, res) {
  if (typeof res.setHeader === 'function') {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  }

  const nowMs = Date.now();
  const syncSchedule = getTwoHourSyncSchedule(nowMs);
  const serverToday = getServerTodayIso(new Date(nowMs));

  if (req.method === 'GET') {
    const [entries, learnedWords, preferences, learningPathByUser] = await Promise.all([
      loadSharedEntries(),
      loadSharedLearnedWords(),
      loadSharedPreferences(),
      loadSharedLearningPath(),
    ]);
    res.status(200).json({
      entries,
      learnedWords,
      preferences,
      learningPathByUser,
      serverToday,
      serverTimeMs: nowMs,
      syncSchedule,
    });
    return;
  }

  if (req.method === 'POST') {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
    const incoming = Array.isArray(body.entries)
      ? body.entries
      : body.entry
        ? [body.entry]
        : [];
    const incomingWords = Array.isArray(body.learnedWords)
      ? body.learnedWords
      : body.learnedWord
        ? [body.learnedWord]
        : [];
    const incomingPreferences =
      body.preferences && typeof body.preferences === 'object' ? body.preferences : null;
    const incomingLearningPath =
      body.learningPathByUser && typeof body.learningPathByUser === 'object'
        ? body.learningPathByUser
        : null;

    const [entries, learnedWords, preferences, learningPathByUser] = await Promise.all([
      incoming.length > 0 ? saveSharedEntries(incoming) : loadSharedEntries(),
      incomingWords.length > 0 ? saveSharedLearnedWords(incomingWords) : loadSharedLearnedWords(),
      incomingPreferences ? saveSharedPreferences(incomingPreferences) : loadSharedPreferences(),
      incomingLearningPath
        ? saveSharedLearningPath(incomingLearningPath)
        : loadSharedLearningPath(),
    ]);
    res.status(200).json({
      entries,
      learnedWords,
      preferences,
      learningPathByUser,
      serverToday,
      serverTimeMs: nowMs,
      syncSchedule,
    });
    return;
  }

  res.status(405).json({ error: 'Method not allowed' });
}
