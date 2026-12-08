/**
 * Structural validator for Learning Path lessons and foundation specs.
 * Returns arrays of human-readable problems (empty array = valid) so tests can print every issue at once.
 */

export const LANGUAGE_IDS = ['en', 'no', 'fr', 'es', 'de', 'it', 'pt', 'sv', 'da', 'nl', 'pl', 'ar'];
export const CODE_LANGUAGE_IDS = ['python', 'javascript', 'html-css', 'csharp', 'java', 'cpp'];

const SQUARE = /^[a-h][1-8]$/;
const PIECE = /^[wb][KQRBNP]$/;
const MORSE_PATTERN = /^[.\-/ ]+$/;

export const KNOWN_EXERCISE_TYPES = new Set([
  'teach',
  'multiple-choice',
  'word-bank',
  'fill-blank',
  'match-pairs',
  'chess-board',
  'chess-spar',
  'history-decision',
  'timeline-sort',
  'morse-tap',
]);

const isText = (v) => typeof v === 'string' && v.trim().length > 0;
const isUnique = (list) => new Set(list).size === list.length;

function validateBoard(board, label, problems) {
  if (!board || typeof board !== 'object' || Array.isArray(board)) {
    problems.push(`${label}: board must be an object like { e1: 'wK' }`);
    return;
  }
  for (const [square, piece] of Object.entries(board)) {
    if (!SQUARE.test(square)) problems.push(`${label}: invalid board square "${square}"`);
    if (!PIECE.test(piece)) problems.push(`${label}: invalid piece "${piece}" on ${square}`);
  }
}

function validateMove(obj, label, problems) {
  if (!SQUARE.test(obj.from ?? '')) problems.push(`${label}: invalid "from" square ${obj.from}`);
  if (!SQUARE.test(obj.to ?? '')) problems.push(`${label}: invalid "to" square ${obj.to}`);
  if (obj.board && obj.board[obj.from] && !String(obj.board[obj.from]).startsWith('w')) {
    problems.push(`${label}: the moving piece on ${obj.from} must be a White piece (only White pieces are selectable)`);
  }
  if (obj.board && !obj.board[obj.from]) problems.push(`${label}: no piece on the "from" square ${obj.from}`);
  if (obj.effects !== undefined) validateEffects(obj.effects, label, problems);
}

/**
 * Optional `effects` describe board changes that happen together with the correct move:
 * { remove?: ['d5'] (captured en-passant pawn), move?: [['h1','f1']] (castling rook), set?: { e8: 'wQ' } (promotion) }.
 */
function validateEffects(effects, label, problems) {
  if (!effects || typeof effects !== 'object') {
    problems.push(`${label}: effects must be an object`);
    return;
  }
  for (const sq of effects.remove ?? []) {
    if (!SQUARE.test(sq)) problems.push(`${label}: invalid effects.remove square ${sq}`);
  }
  for (const pair of effects.move ?? []) {
    if (!Array.isArray(pair) || pair.length !== 2 || !pair.every((sq) => SQUARE.test(sq))) {
      problems.push(`${label}: effects.move entries must be [from, to] squares`);
    }
  }
  for (const [sq, piece] of Object.entries(effects.set ?? {})) {
    if (!SQUARE.test(sq) || !PIECE.test(piece)) problems.push(`${label}: invalid effects.set ${sq}:${piece}`);
  }
}

const FILES = 'abcdefgh';

/**
 * Geometry-only legality check for a White move (no check/pin detection).
 * Returns '' when the move is plausible, otherwise a short reason. Used to catch authoring slips in foundations.
 */
export function checkWhiteMove(board, from, to, effects = {}) {
  const piece = board?.[from];
  if (!piece || piece[0] !== 'w') return `no White piece on ${from}`;
  if (from === to) return 'from and to are the same square';
  if (board[to]?.[0] === 'w') return `cannot capture your own piece on ${to}`;
  const f0 = FILES.indexOf(from[0]);
  const r0 = Number(from[1]) - 1;
  const df = FILES.indexOf(to[0]) - f0;
  const dr = Number(to[1]) - 1 - r0;
  const adf = Math.abs(df);
  const adr = Math.abs(dr);
  const pathClear = () => {
    const sf = Math.sign(df);
    const sr = Math.sign(dr);
    let f = f0 + sf;
    let r = r0 + sr;
    while (f !== f0 + df || r !== r0 + dr) {
      if (board[`${FILES[f]}${r + 1}`]) return false;
      f += sf;
      r += sr;
    }
    return true;
  };
  switch (piece[1]) {
    case 'N':
      return adf * adr === 2 ? '' : 'a knight moves in an L (2 squares one way, 1 the other)';
    case 'B':
      return adf === adr && pathClear() ? '' : 'a bishop slides diagonally over empty squares';
    case 'R':
      return (df === 0 || dr === 0) && pathClear() ? '' : 'a rook slides in a straight line over empty squares';
    case 'Q':
      return (df === 0 || dr === 0 || adf === adr) && pathClear() ? '' : 'a queen slides straight or diagonally over empty squares';
    case 'K':
      if (adf <= 1 && adr <= 1) return '';
      if (adr === 0 && adf === 2 && effects.move?.length) return '';
      return 'a king moves one square (castling must describe the rook hop in effects.move)';
    case 'P': {
      if (df === 0 && dr === 1 && !board[to]) {
        return to[1] === '8' && !PIECE.test(effects.set?.[to] ?? '') ? 'a pawn reaching the 8th rank needs effects.set for the promoted piece' : '';
      }
      if (df === 0 && dr === 2 && r0 === 1 && !board[to] && !board[`${from[0]}${r0 + 2}`]) return '';
      if (adf === 1 && dr === 1 && board[to]?.[0] === 'b') {
        return to[1] === '8' && !PIECE.test(effects.set?.[to] ?? '') ? 'a pawn reaching the 8th rank needs effects.set for the promoted piece' : '';
      }
      if (adf === 1 && dr === 1 && !board[to] && effects.remove?.length) return '';
      return 'a pawn moves 1 forward (2 from the 2nd rank) onto an empty square, or captures 1 diagonally';
    }
    default:
      return 'unknown piece';
  }
}

/** Checks that every White move an exercise asks for is geometrically possible. */
export function validateChessMoves(ex, label = 'chess exercise') {
  const problems = [];
  const steps = ex?.type === 'chess-spar' ? ex.steps ?? [] : ex?.type === 'chess-board' ? [ex] : [];
  steps.forEach((step, i) => {
    const reason = checkWhiteMove(step.board, step.from, step.to, step.effects ?? {});
    if (reason) problems.push(`${label}${steps.length > 1 ? ` step ${i + 1}` : ''}: illegal move ${step.from}-${step.to}: ${reason}`);
  });
  return problems;
}

/** Validates one exercise object. */
export function validateExercise(ex, label = 'exercise') {
  const problems = [];
  const need = (cond, msg) => {
    if (!cond) problems.push(`${label}: ${msg}`);
  };
  if (!ex || typeof ex !== 'object') return [`${label}: must be an object`];
  if (!KNOWN_EXERCISE_TYPES.has(ex.type)) return [`${label}: unknown exercise type "${ex.type}"`];

  switch (ex.type) {
    case 'teach': {
      need(Array.isArray(ex.cards) && ex.cards.length >= 1, 'teach step needs at least one card');
      (ex.cards ?? []).forEach((card, i) => {
        const where = `${label} card ${i + 1}`;
        if (!isText(card?.title)) problems.push(`${where}: missing title`);
        const hasContent =
          isText(card?.body) ||
          card?.phrases?.length ||
          card?.morse?.length ||
          card?.terms?.length ||
          card?.bullets?.length;
        if (!hasContent) problems.push(`${where}: needs body, bullets, terms, phrases or morse content`);
        if (card?.bullets && !card.bullets.every(isText)) problems.push(`${where}: bullets must be non-empty strings`);
        for (const t of card?.terms ?? []) {
          if (!isText(t?.term) || !isText(t?.meaning)) problems.push(`${where}: every term needs term + meaning`);
        }
        for (const p of card?.phrases ?? []) {
          if (!isText(p?.target) || !isText(p?.translation)) problems.push(`${where}: phrases need target + translation`);
        }
        for (const m of card?.morse ?? []) {
          if (!isText(m?.symbol) || !MORSE_PATTERN.test(m?.pattern ?? '')) {
            problems.push(`${where}: morse entries need a symbol and a . - pattern`);
          }
        }
        if (card?.board) validateBoard(card.board, `${where} board`, problems);
        for (const sq of card?.highlight ?? []) {
          if (!SQUARE.test(sq)) problems.push(`${where}: invalid highlight square ${sq}`);
        }
      });
      break;
    }
    case 'multiple-choice': {
      need(isText(ex.prompt), 'missing prompt');
      need(Array.isArray(ex.options) && ex.options.length >= 3, 'needs at least 3 options');
      need(ex.options?.every(isText), 'options must be non-empty strings');
      need(isUnique(ex.options ?? []), 'options must be unique');
      need(ex.options?.includes(ex.answer), `answer "${ex.answer}" must be one of the options`);
      need(isText(ex.explanation), 'missing explanation');
      if (ex.morse !== undefined) need(MORSE_PATTERN.test(ex.morse), 'morse must only use . - / and spaces');
      break;
    }
    case 'word-bank': {
      need(isText(ex.prompt), 'missing prompt');
      need(Array.isArray(ex.tokens) && Array.isArray(ex.answerTokens) && ex.answerTokens.length > 0, 'needs tokens + answerTokens');
      const pool = [...(ex.tokens ?? [])];
      for (const token of ex.answerTokens ?? []) {
        const idx = pool.indexOf(token);
        if (idx === -1) {
          problems.push(`${label}: answer token "${token}" is missing from tokens`);
        } else {
          pool.splice(idx, 1);
        }
      }
      break;
    }
    case 'fill-blank': {
      need(isText(ex.prompt), 'missing prompt');
      need(typeof ex.sentenceBefore === 'string' && typeof ex.sentenceAfter === 'string', 'sentenceBefore/After must be strings');
      need(Array.isArray(ex.options) && ex.options.length >= 3 && isUnique(ex.options), 'needs 3+ unique options');
      need(ex.options?.includes(ex.answer), 'answer must be one of the options');
      break;
    }
    case 'match-pairs': {
      need(isText(ex.prompt), 'missing prompt');
      const pairs = ex.pairs ?? [];
      need(pairs.length >= 3, 'needs at least 3 pairs');
      need(pairs.every((p) => isText(p?.left) && isText(p?.right)), 'pairs need non-empty left/right text');
      need(isUnique(pairs.map((p) => p.left)), 'left sides must be unique');
      need(isUnique(pairs.map((p) => p.right)), 'right sides must be unique');
      break;
    }
    case 'chess-board': {
      need(isText(ex.prompt), 'missing prompt');
      validateBoard(ex.board, label, problems);
      validateMove(ex, label, problems);
      need(isText(ex.successCoach), 'missing successCoach');
      need(isText(ex.bestMoveNotation), 'missing bestMoveNotation');
      break;
    }
    case 'chess-spar': {
      need(Array.isArray(ex.steps) && ex.steps.length >= 1, 'needs at least one step');
      (ex.steps ?? []).forEach((step, i) => {
        validateBoard(step.board, `${label} step ${i + 1}`, problems);
        validateMove(step, `${label} step ${i + 1}`, problems);
        if (!isText(step.instruction)) problems.push(`${label} step ${i + 1}: missing instruction`);
        if (!isText(step.mistakeCoach)) problems.push(`${label} step ${i + 1}: missing mistakeCoach`);
      });
      break;
    }
    case 'history-decision': {
      need(Array.isArray(ex.options) && ex.options.length >= 2, 'needs at least 2 options');
      need((ex.options ?? []).filter((o) => o.isBest).length === 1, 'exactly one option must be isBest');
      need((ex.options ?? []).every((o) => isText(o.label) && isText(o.feedback)), 'options need label + feedback');
      break;
    }
    case 'timeline-sort': {
      need(Array.isArray(ex.events) && ex.events.length === 4, 'timeline-sort needs exactly 4 events (earliest first)');
      need((ex.events ?? []).every((e) => isText(e.label) && isText(e.yearLabel)), 'events need label + yearLabel');
      need(isUnique((ex.events ?? []).map((e) => e.label)), 'timeline event labels must be unique');
      need(isText(ex.explanation), 'missing explanation');
      break;
    }
    case 'morse-tap': {
      need(isText(ex.prompt), 'missing prompt');
      need(MORSE_PATTERN.test(ex.answer ?? '') && !/[ /]/.test(ex.answer ?? ''), 'answer must be a single dit/dah pattern like ".-"');
      need(isText(ex.target), 'missing target');
      break;
    }
    default:
      break;
  }
  return problems;
}

/** Validates a complete built lesson (teach-first + valid steps + scored practice). */
export function validateLesson(lesson, label = 'lesson') {
  const problems = [];
  if (!lesson) return [`${label}: lesson is missing`];
  if (!/^level-\d+$/.test(lesson.id ?? '')) problems.push(`${label}: bad id ${lesson.id}`);
  if (!isText(lesson.title) || !isText(lesson.shortTitle)) problems.push(`${label}: missing title/shortTitle`);
  if (typeof lesson.xpReward !== 'number' || lesson.xpReward <= 0) problems.push(`${label}: xpReward must be a positive number`);
  if (!Array.isArray(lesson.exercises) || lesson.exercises.length < 3) {
    problems.push(`${label}: needs at least 3 exercises`);
    return problems;
  }
  if (lesson.exercises[0].type !== 'teach') problems.push(`${label}: first step must be a teach step (teach before you test)`);
  const scored = lesson.exercises.filter((ex) => ex.type !== 'teach');
  if (scored.length < 3) problems.push(`${label}: needs at least 3 scored practice steps`);
  lesson.exercises.forEach((ex, i) => {
    problems.push(...validateExercise(ex, `${label} step ${i + 1} (${ex?.type})`));
  });
  const serialized = JSON.stringify(lesson);
  const leftover = serialized.match(/\{(lang|file|runCmd|ext)\}/);
  if (leftover) problems.push(`${label}: unresolved placeholder ${leftover[0]}`);
  return problems;
}

/** Validates the shared fields of a Code / Chess / History foundation spec. */
export function validateFoundationSpec(spec, label = 'foundation') {
  const problems = [];
  const need = (cond, msg) => {
    if (!cond) problems.push(`${label}: ${msg}`);
  };
  need(isText(spec?.key) && /^[a-z0-9-]+$/.test(spec.key), 'key must be kebab-case text');
  need(isText(spec?.title), 'missing title');
  need(isText(spec?.subtitle), 'missing subtitle');
  need(isText(spec?.tip), 'missing tip');
  need(Array.isArray(spec?.teach) && spec.teach.length >= 2 && spec.teach.length <= 5, 'teach needs 2-5 cards');
  need(Array.isArray(spec?.vocabulary) && spec.vocabulary.length >= 3 && spec.vocabulary.length <= 6, 'vocabulary needs 3-6 items');
  need(spec?.vocabulary?.every((v) => isText(v.target) && isText(v.translation)), 'vocabulary items need target + translation');
  need(isUnique((spec?.vocabulary ?? []).map((v) => v.target)), 'vocabulary targets must be unique');
  need(isUnique((spec?.vocabulary ?? []).map((v) => v.translation)), 'vocabulary translations must be unique');
  need(Array.isArray(spec?.quiz) && spec.quiz.length >= 2, 'quiz needs at least 2 exercises');
  (spec?.quiz ?? []).forEach((item, index) => {
    if (item?.type === 'chess-board' && !isText(item.defaultMistake)) {
      problems.push(`${label}: quiz ${index + 1} (chess-board) needs a defaultMistake coaching text`);
    }
    if (item?.type === 'chess-board' || item?.type === 'chess-spar') {
      problems.push(...validateChessMoves(item, `${label}: quiz ${index + 1} (${item.type})`));
      problems.push(...validateExercise(item, `${label}: quiz ${index + 1} (${item.type})`));
    }
  });
  return problems;
}

/** Validates a language foundation spec (12-language words). */
export function validateLanguageFoundation(spec, label = 'language foundation') {
  const problems = [];
  if (!isText(spec?.key)) problems.push(`${label}: missing key`);
  for (const id of LANGUAGE_IDS) {
    if (!isText(spec?.titles?.[id])) problems.push(`${label}: missing title for "${id}"`);
  }
  const concepts = spec?.concepts ?? [];
  if (concepts.length < 4 || concepts.length > 6) problems.push(`${label}: needs 4-6 concepts`);
  for (const id of LANGUAGE_IDS) {
    const words = concepts.map((c) => c?.[id]);
    if (!words.every(isText)) problems.push(`${label}: missing "${id}" translation`);
    if (!isUnique(words)) problems.push(`${label}: duplicate "${id}" words within the level (${words.join(', ')})`);
  }
  return problems;
}
