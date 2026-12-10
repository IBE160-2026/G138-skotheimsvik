/**
 * The Drill Engine round lifecycle.
 *
 * Owns the loop, all three round modes, scoring hand-off and the end
 * conditions. Knows nothing about the DOM and nothing about any individual
 * trainer beyond the registration contract (FR-6), which is what lets the
 * Geography category add three trainers without touching this file.
 *
 * Covers FR-9 to FR-25 and FR-68 to FR-73.
 */

import { checkAnswer, formatExpected, matchWordRushEntry } from './answer.js';
import { createScoreboard } from './scoring.js';
import { modeParamFor } from './variants.js';

/** @typedef {'idle'|'running'|'ended'} RoundState */
/** @typedef {'time-expired'|'lives-exhausted'|'board-complete'|'prompts-exhausted'|'abandoned'} EndReason */

/** How many times to re-roll a prompt that duplicates the previous one (FR-24). */
const DUPLICATE_RETRY_LIMIT = 5;

function createId() {
  if (typeof globalThis.crypto?.randomUUID === 'function') {
    return globalThis.crypto.randomUUID();
  }
  return `r-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e9).toString(36)}`;
}

/**
 * @param {object} options
 * @param {object} options.trainer registered trainer definition
 * @param {string} options.variantKey band or board size
 * @param {string} options.puzzleDate ISO date the result is recorded against
 * @param {object} options.generator must expose next(context)
 * @param {object} options.clock injectable clock (NFR-16)
 * @param {boolean} [options.practice] practice rounds are never persisted (FR-47)
 * @param {boolean} [options.adminMode] admin mode rounds are never persisted to leaderboard
 */
export function createRound({
  trainer,
  variantKey,
  puzzleDate,
  generator,
  clock,
  practice = false,
  adminMode = false,
}) {
  const roundMode = trainer.roundMode;
  const modeParam = modeParamFor(trainer, variantKey, puzzleDate);
  const scoreboard = createScoreboard();

  /** @type {RoundState} */
  let state = 'idle';
  /** @type {EndReason|null} */
  let endedBy = null;
  /** @type {object|null} */
  let currentPrompt = null;
  let previousPromptKey = null;
  let promptIndex = 0;
  let startedAtMs = 0;
  let endedAtMs = 0;
  let promptShownAtMs = 0;
  let livesRemaining = roundMode === 'lives' ? modeParam : null;
  let pairsRemaining = roundMode === 'completion' ? modeParam : null;
  /** What the player last submitted, so stateful boards can update themselves. */
  let lastSubmission = null;
  let lastCorrect = null;
  /** Optional metadata carried from multi-answer prompts (e.g. Word Rush). */
  let roundMeta = null;
  /** Answer reveal details captured when the round ends so the player sees what the answer was. */
  let answerReveal = null;

  const durationMs = roundMode === 'timed' ? modeParam * 1000 : null;
  const promptLimitMs =
    typeof trainer.promptTimeLimitSeconds === 'number' && trainer.promptTimeLimitSeconds > 0
      ? trainer.promptTimeLimitSeconds * 1000
      : null;

  function elapsedMs() {
    if (state === 'idle') return 0;
    const end = state === 'running' ? clock.now() : endedAtMs;
    return Math.max(0, end - startedAtMs);
  }

  function remainingMs() {
    if (roundMode !== 'timed') return null;
    return Math.max(0, durationMs - elapsedMs());
  }

  function promptRemainingMs() {
    if (!promptLimitMs || state !== 'running') return null;
    return Math.max(0, promptLimitMs - Math.max(0, clock.now() - promptShownAtMs));
  }

  function isExpired() {
    if (roundMode === 'timed' && elapsedMs() >= durationMs) return true;
    if (trainer.noLives && promptLimitMs && Math.max(0, clock.now() - promptShownAtMs) >= promptLimitMs) {
      return true;
    }
    return false;
  }

  function captureReveal(prompt, wasCorrect) {
    if (!prompt || prompt.kind === 'word-rush' || prompt.kind === 'pairs') return;
    const reveal = {
      solved: Boolean(wasCorrect),
      question: prompt.question ?? null,
      expected: formatExpected(prompt),
    };
    if (prompt.capitalName) {
      reveal.kind = 'capital';
      reveal.capitalName = prompt.capitalName;
      reveal.countryName = prompt.countryName;
      reveal.countryCode = prompt.countryCode;
      reveal.hints = prompt.capitalHints ?? [];
    } else if (prompt.outline) {
      reveal.kind = 'outline';
      reveal.countryName = prompt.answer;
      reveal.countryCode = prompt.code ?? null;
      reveal.outline = prompt.outline;
      reveal.viewBox = prompt.viewBox ?? '0 0 100 100';
      reveal.continent = prompt.topicLabel;
    } else if (prompt.flag || prompt.code) {
      reveal.kind = 'flag';
      reveal.countryName = prompt.answer;
      reveal.countryCode = prompt.code;
      reveal.continent = prompt.topicLabel;
    } else if (prompt.kind === 'border-hop') {
      reveal.kind = 'border-hop';
      reveal.startCountry = prompt.startCountry;
      reveal.targetCountry = prompt.targetCountry;
      reveal.shortestPath = prompt.shortestPath ?? [];
      reveal.pathTaken = prompt.pathTaken ?? [];
    } else if (prompt.personName) {
      reveal.kind = 'person';
      reveal.personName = prompt.personName;
      reveal.category = prompt.topicLabel;
      reveal.clue = prompt.question;
      reveal.image = prompt.image;
    } else if (prompt.kind === 'connection-grid') {
      reveal.kind = 'connection-grid';
      reveal.groups = prompt.groups ?? [];
    } else if (prompt.kind === 'timeline-sort') {
      reveal.kind = 'timeline-sort';
      reveal.card = prompt.card;
      reveal.expected = prompt.displayAnswer ?? formatExpected(prompt);
      reveal.timeline = prompt.timeline ?? [];
    } else if (prompt.kind === 'grid') {
      reveal.kind = 'pattern-memory';
      reveal.level = prompt.level;
      reveal.tileCount = prompt.tileCount;
    } else {
      reveal.kind = 'prompt';
    }
    answerReveal = reveal;
  }

  function finish(reason) {
    if (state !== 'running') return;
    if (currentPrompt && !answerReveal) {
      captureReveal(currentPrompt, lastCorrect);
    }
    state = 'ended';
    endedBy = reason;
    endedAtMs = clock.now();
    currentPrompt = null;
  }

  /**
   * Pull the next prompt, rejecting an immediate repeat (FR-24).
   * Returns null when the generator is exhausted (FR-25).
   */
  function pullPrompt() {
    const context = {
      index: promptIndex,
      ...scoreboard.snapshot(),
      variantKey,
      puzzleDate,
      practice,
      lastSubmission,
      lastCorrect,
    };

    let candidate = null;
    for (let attempt = 0; attempt <= DUPLICATE_RETRY_LIMIT; attempt += 1) {
      candidate = generator.next(context);
      if (!candidate) return null;
      const key = candidate.key ?? JSON.stringify(candidate.question ?? candidate.answer);
      if (key !== previousPromptKey) {
        previousPromptKey = key;
        return candidate;
      }
    }
    // Generator keeps returning the same thing; accept it rather than hang.
    return candidate;
  }

  function advance() {
    const next = pullPrompt();
    if (!next) {
      finish('prompts-exhausted');
      return;
    }
    promptIndex += 1;
    currentPrompt = next;
    if (next.kind === 'word-rush') {
      const isChain = Boolean(next.isWordChain);
      const chainList = Array.isArray(next.chainWords) ? [...next.chainWords] : [];
      roundMeta = {
        isWordChain: isChain,
        starterWord: next.starterWord ?? chainList[0] ?? null,
        chainWords: chainList,
        letter: next.letter,
        categoryId: next.topicId,
        categoryLabel: next.topicLabel,
        categoryGroup: next.categoryGroup,
        validWords: next.validWords?.map((w) => (typeof w === 'string' ? w : w.label)) ?? [],
        foundWords: isChain ? [...chainList] : [...(next.foundWords ?? [])],
        totalPossible: next.totalPossible ?? 0,
      };
    }
    promptShownAtMs = clock.now();
  }

  /** The headline number, per the trainer's declaration (FR-69). */
  function headlineScore() {
    const summary = scoreboard.snapshot();
    if (trainer.headlineScore === 'mistakes') return summary.mistakes;
    // Levels complete exactly one per correct answer, so "levels reached" and
    // "correct answers" are the same number.
    return summary.correctCount;
  }

  return {
    get state() {
      return state;
    },
    get prompt() {
      return currentPrompt;
    },
    get livesRemaining() {
      return livesRemaining;
    },
    get pairsRemaining() {
      return pairsRemaining;
    },
    get endedBy() {
      return endedBy;
    },
    get roundMode() {
      return roundMode;
    },
    get modeParam() {
      return modeParam;
    },
    get variantKey() {
      return variantKey;
    },
    get puzzleDate() {
      return puzzleDate;
    },
    get isPractice() {
      return practice;
    },
    get isAdminMode() {
      return Boolean(adminMode);
    },

    remainingMs,
    promptRemainingMs,
    get promptTimeLimitSeconds() {
      return trainer.promptTimeLimitSeconds ?? null;
    },
    elapsedMs,
    score: headlineScore,
    stats: () => scoreboard.snapshot(),

    /** Begin the round and present the first prompt immediately (FR-11). */
    start() {
      if (state !== 'idle') return null;
      state = 'running';
      startedAtMs = clock.now();
      advance();
      return currentPrompt;
    },

    /**
     * Poll the clock. Timed rounds need this so expiry ends the round even when
     * the user has stopped submitting answers (FR-14).
     */
    tick() {
      if (state === 'running' && isExpired()) {
        finish('time-expired');
      }
      return state;
    },

    /**
     * Submit an answer for the current prompt.
     * @param {unknown} value
     * @param {{timedOut?: boolean}} [options]
     */
    submit(value, options = {}) {
      if (state !== 'running') {
        return { status: 'rejected', reason: 'round-not-running' };
      }

      // An answer that arrives after expiry counts for nothing (FR-14).
      if (isExpired()) {
        finish('time-expired');
        return { status: 'rejected', reason: 'time-expired' };
      }

      const prompt = currentPrompt;
      const status = options.timedOut ? 'incorrect' : checkAnswer(prompt, value);

      // Empty submissions change nothing at all (FR-66).
      if (status === 'ignored') {
        return { status: 'ignored', prompt };
      }

      const isCorrect = status === 'correct';
      scoreboard.record(prompt, isCorrect, clock.now() - promptShownAtMs);
      lastSubmission = value;
      lastCorrect = isCorrect;
      captureReveal(prompt, isCorrect);
      if (prompt?.kind === 'word-rush' && isCorrect && roundMeta) {
        const matched = matchWordRushEntry(prompt, value);
        const canonical = matched.matchedEntry?.label ?? String(value).trim();
        if (!roundMeta.foundWords.includes(canonical)) {
          roundMeta.foundWords.push(canonical);
        }
        if (roundMeta.isWordChain && !roundMeta.chainWords.includes(canonical)) {
          roundMeta.chainWords.push(canonical);
        }
        if (Array.isArray(roundMeta.validWords) && !roundMeta.validWords.includes(canonical)) {
          roundMeta.validWords.push(canonical);
          roundMeta.validWords.sort((a, b) => String(a).localeCompare(String(b)));
          roundMeta.totalPossible = roundMeta.validWords.length;
        }
      }

      let lifeLost = false;
      if (roundMode === 'lives' && !isCorrect && !trainer.noLives) {
        livesRemaining -= 1;
        lifeLost = true;
      }
      if (roundMode === 'completion' && isCorrect) {
        pairsRemaining = Math.max(0, pairsRemaining - 1);
      }

      const feedback = {
        status,
        timedOut: Boolean(options.timedOut),
        prompt,
        expected: formatExpected(prompt),
        lifeLost,
        livesRemaining,
        pairsRemaining,
        stats: scoreboard.snapshot(),
      };

      // In no-lives per-word timer mode (Word Chain), the 30s timer reaching 0 ends the round immediately.
      if (trainer.noLives && options.timedOut) {
        finish('time-expired');
        feedback.ended = true;
        return feedback;
      }

      // In no-lives mode (Word Chain), a wrong word does not lose lives or advance; keep the current prompt and timer running.
      if (trainer.noLives && !isCorrect) {
        feedback.ended = false;
        feedback.next = currentPrompt;
        return feedback;
      }

      // The last life ends the round at once, with no further prompt (FR-16).
      if (roundMode === 'lives' && !trainer.noLives && livesRemaining <= 0) {
        finish('lives-exhausted');
        feedback.ended = true;
        return feedback;
      }

      // Single-target lives puzzles (Flag Guesser, Country Guesser, Capital Guesser)
      // keep the same mystery target after a wrong guess while lives remain.
      if (roundMode === 'lives' && !isCorrect && prompt?.stayOnWrongGuess) {
        feedback.ended = false;
        feedback.next = currentPrompt;
        promptShownAtMs = clock.now();
        return feedback;
      }

      // A completion round ends only when the board is clear (FR-18).
      if (roundMode === 'completion' && pairsRemaining <= 0) {
        finish('board-complete');
        feedback.ended = true;
        return feedback;
      }

      if (isExpired()) {
        finish('time-expired');
        feedback.ended = true;
        return feedback;
      }

      advance();
      feedback.ended = state !== 'running';
      feedback.next = currentPrompt;
      return feedback;
    },

    /**
     * Leave early.
     *
     * Starting a daily round commits the attempt (FR-10), so this ends the
     * round and keeps the score as it stood rather than discarding it. Practice
     * rounds are exempt only in the sense that nothing persists them — the
     * round itself still ends the same way.
     */
    abandon() {
      if (state === 'idle') {
        state = 'ended';
        endedBy = 'abandoned';
        startedAtMs = clock.now();
        endedAtMs = startedAtMs;
        return;
      }
      finish('abandoned');
    },

    /**
     * Build the persisted result. Only valid once the round has ended.
     * @returns {object|null}
     */
    result() {
      if (state !== 'ended') return null;
      const summary = scoreboard.summary();
      const score =
        trainer.headlineScore === 'mistakes' ? summary.mistakes : summary.correctCount;

      return {
        id: createId(),
        categoryId: trainer.categoryId,
        trainerId: trainer.id,
        variantKind: trainer.variantKind,
        variantKey,
        puzzleDate,
        roundMode,
        modeParam,
        score,
        playedAt: clock.now(),
        endedBy,
        elapsedMs: elapsedMs(),
        livesRemaining: roundMode === 'lives' ? Math.max(0, livesRemaining) : null,
        maxLevel: trainer.headlineScore === 'maxLevel' ? summary.correctCount : null,
        mistakes: roundMode === 'completion' ? summary.mistakes : null,
        isPractice: Boolean(practice),
        isAdminMode: Boolean(adminMode),
        wordRush: roundMeta,
        answerReveal,
        ...summary,
      };
    },
  };
}
