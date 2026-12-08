/**
 * Chess & Tactical Patterns — FOUNDATIONS (levels that come BEFORE the legacy 80-level bank).
 *
 * AUDIENCE: someone who has never touched a chess set. Nothing may be assumed: teach the board, how every
 * piece moves, how the game is won/drawn, notation and the first principles BEFORE any tactic.
 *
 * EXPORTS (consumed by `lp-curriculum.js`, do not rename):
 *  - CHESS_FOUNDATIONS     array of foundation specs (9-11), taught in this order, before legacy level 1
 *  - CHESS_LEVEL_ORDER     legacy level numbers (1-80) in the order they should be taught AFTER the foundations
 *  - CHESS_DROPPED_LEVELS  { [legacyLevelNumber]: 'duplicate of legacy level N …' } — only true near-duplicates
 *    (CHESS_LEVEL_ORDER + CHESS_DROPPED_LEVELS must cover every number 1-80 exactly once)
 *
 * FOUNDATION SPEC:
 * {
 *   key: 'the-board',                       // unique kebab-case id
 *   title: 'The board & coordinates',
 *   motif: 'Board Geography',               // optional short label shown as the level's "motif"
 *   subtitle: 'One line shown under the title',
 *   tip: 'One memorable takeaway sentence',
 *   xpReward: 20,                           // optional (default 20)
 *   teach: [                                // 2-4 cards shown BEFORE any question
 *     { icon: '♟️', title: 'Card title', body: 'Plain language, \n separates paragraphs',
 *       bullets: ['optional'], terms: [{ term: 'Rank', meaning: 'A horizontal row (1-8)' }],
 *       board: { e1: 'wK', e2: 'wP' },      // optional diagram: square -> 'w|b' + K Q R B N P
 *       highlight: ['e2', 'e4'],            // optional squares to tint on the diagram
 *       note: 'optional small italic note' },
 *   ],
 *   vocabulary: [{ target: 'Rank', translation: 'A horizontal row of squares' }, ...],   // 3-5, feeds the final match game
 *   quiz: [ exercise, ... ],                // 2-4 practice exercises
 * }
 *
 * SUPPORTED QUIZ EXERCISES (copy the exact shapes from `lp-chess-data.js`):
 *  - 'multiple-choice'  { type, prompt, sourcePhrase?, options:[3-4 unique], answer, explanation }
 *  - 'chess-board'      { type, prompt, board:{square:'wK'...}, from, to, bestMoveNotation, successCoach,
 *                         mistakeHints:{'g1-h3':'why wrong'}, defaultMistake, explanation, effects? }
 *      -> the learner must click the White piece on `from`, then `to`. ONLY that exact move is accepted and
 *         only White pieces are selectable. Teach each piece with a tiny board (1-4 pieces) and ONE clear move.
 *         `mistakeHints` keys are 'from-to' squares of tempting wrong moves; `defaultMistake` covers every other wrong move.
 *         The move MUST be geometrically legal (the test suite checks piece movement, blockers, pawn rules).
 *      -> optional `effects` change the displayed board together with the correct move:
 *         { remove:['d5'] (en-passant captured pawn), move:[['h1','f1']] (castling rook hop), set:{ e8:'wQ' } (promotion) }
 *         A king moving two squares needs effects.move; a pawn reaching the 8th rank needs effects.set; an en-passant capture
 *         (pawn moves diagonally onto an EMPTY square) needs effects.remove.
 *  - 'chess-spar'       { type, prompt, steps:[{ instruction, board, from, to, opponentReplyText, mistakeCoach, effects? }] } (1-3 steps)
 *  - 'match-pairs'      { type, prompt, pairs:[{left,right}] (3+, unique) }
 * The builder appends a vocabulary match-pairs step automatically — do NOT add one to `quiz`.
 * Every foundation should have at least one 'chess-board' move to perform (except pure-theory levels such as
 * notation/values, where multiple-choice is fine).
 */

const FILES = 'abcdefgh';
const BACK_RANK = ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R'];

/** The 32-piece starting position. */
const START_POSITION = Object.freeze(
  Object.fromEntries(
    [...FILES].flatMap((file, index) => [
      [`${file}1`, `w${BACK_RANK[index]}`],
      [`${file}2`, 'wP'],
      [`${file}7`, 'bP'],
      [`${file}8`, `b${BACK_RANK[index]}`],
    ]),
  ),
);

/** A fresh copy of the starting position with some squares changed (`null` empties a square). */
function startWith(changes = {}) {
  const board = { ...START_POSITION };
  for (const [square, piece] of Object.entries(changes)) {
    if (piece === null) delete board[square];
    else board[square] = piece;
  }
  return board;
}

const THE_BOARD = {
  key: 'the-board',
  title: 'The Board & Coordinates',
  motif: 'Board Geography',
  subtitle: 'Meet the 64 squares and learn the name of every one of them.',
  tip: 'Light on the right: the square in your bottom-right corner is always a light square (h1 for White).',
  teach: [
    {
      icon: '♟️',
      title: 'Welcome to the chessboard',
      body:
        'Chess is a game for two players. One plays the White pieces and the other plays the Black pieces. You play on a square board made of 64 smaller squares: 8 rows of 8.\nThe squares take turns being light and dark. When you set up the board, each player must have a light square in their bottom-right corner.',
      board: {},
      highlight: ['h1'],
      note: 'The highlighted corner, h1, is a light square. It is the bottom-right corner from White’s side.',
    },
    {
      icon: '↕️',
      title: 'Files: the columns',
      body:
        'The up-and-down lines of squares are called files. They are named with the letters a to h, from left to right as White sees the board.\nThe highlighted line is the e-file.',
      terms: [{ term: 'File', meaning: 'A column of 8 squares, named with a letter from a to h' }],
      board: {},
      highlight: ['e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'e7', 'e8'],
    },
    {
      icon: '↔️',
      title: 'Ranks and square names',
      body:
        'The side-to-side lines are called ranks. They are numbered 1 to 8, starting from White’s side at the bottom.\nEvery square has a name: its file letter first, then its rank number. The pawn in the picture stands where the e-file meets rank 4, so its square is called e4.',
      terms: [
        { term: 'Rank', meaning: 'A row of 8 squares, numbered from 1 to 8' },
        { term: 'Coordinates', meaning: 'A square’s name: its file letter plus its rank number, like e4' },
      ],
      board: { e4: 'wP' },
      highlight: ['a4', 'b4', 'c4', 'd4', 'e4', 'f4', 'g4', 'h4'],
      note: 'Rank 4 is highlighted. The pawn stands on e4.',
    },
    {
      icon: '🏁',
      title: 'The starting position',
      body:
        'Each player starts with 16 pieces: 1 king, 1 queen, 2 rooks, 2 bishops, 2 knights and 8 pawns. White fills ranks 1 and 2. Black fills ranks 7 and 8.\nThe queen starts on a square of her own colour: the white queen on a light square (d1), the black queen on a dark one (d8). The kings stand beside them.\nWhite always moves first. After that, the players take turns, one move each.',
      board: START_POSITION,
      highlight: ['d1', 'e1'],
      note: 'Queen on d1, king on e1. White moves first.',
    },
  ],
  vocabulary: [
    { target: 'File', translation: 'A column of squares, named with a letter from a to h' },
    { target: 'Rank', translation: 'A row of squares, numbered from 1 to 8' },
    { target: 'Coordinates', translation: 'A square’s name: file letter + rank number, like e4' },
    { target: 'Starting position', translation: 'How the 32 pieces are lined up before the first move' },
  ],
  quiz: [
    {
      type: 'multiple-choice',
      prompt: 'You look at the board from White’s side. Which square is the bottom-right corner?',
      sourcePhrase: 'Bottom-right corner',
      options: ['h1', 'a1', 'h8', 'a8'],
      answer: 'h1',
      explanation:
        'Files run a to h from left to right, and ranks run 1 to 8 from bottom to top. The bottom-right corner is file h, rank 1: h1.',
    },
    {
      type: 'multiple-choice',
      prompt: 'Where does the white queen stand at the start of the game?',
      sourcePhrase: 'The white queen',
      options: ['d1', 'e1', 'd8', 'a1'],
      answer: 'd1',
      explanation: 'The white queen starts on d1, a light square: the queen goes on her own colour. The king stands next to her on e1.',
    },
    {
      type: 'chess-board',
      prompt: 'White moves first. Click the pawn on e2, then click e4 to push it two squares forward.',
      motif: 'Board Geography',
      conceptSummary: 'Every square has a name: its file letter plus its rank number.',
      board: startWith(),
      from: 'e2',
      to: 'e4',
      bestMoveNotation: 'e4',
      successCoach:
        'Well played! Your pawn travelled from e2 to e4, two squares straight ahead. Chess players write this move simply as e4 (you will learn that code soon). It is one of the most popular first moves because it claims space in the middle of the board.',
      mistakeHints: {
        'e2-e3': 'The pawn moved just one square, to e3. That is a legal move, but this task asks for e4: where the e-file meets rank 4.',
        'd2-d4': 'A fine move in a real game, but that is the pawn on the d-file. Look for the e-file, the fifth column from the left.',
      },
      defaultMistake:
        'Find the pawn on file e (the fifth column from the left) and rank 2. Click it, then click e4: two squares straight ahead.',
      explanation: 'e2 to e4: file e, from rank 2 up to rank 4.',
    },
    {
      type: 'multiple-choice',
      prompt: 'Which player makes the very first move of a game?',
      sourcePhrase: 'The first move',
      options: ['White', 'Black', 'Whoever is older'],
      answer: 'White',
      explanation: 'White always moves first. After that the players take turns, one move each.',
    },
  ],
};

const ROOK_AND_BISHOP = {
  key: 'rook-and-bishop',
  title: 'Rook & Bishop: Lines and Diagonals',
  motif: 'Sliding Pieces',
  subtitle: 'Two pieces that slide as far as they like: one in straight lines, one on diagonals.',
  tip: 'Rooks and bishops slide but never jump. A piece of your own colour blocks them; an enemy piece can be captured.',
  teach: [
    {
      icon: '♜',
      title: 'The rook',
      body:
        'The rook looks like a castle tower. It slides in straight lines: forwards, backwards, left or right, along a file or a rank. It can travel as many squares as it likes if nothing is in the way.\nA rook can never move diagonally. Each player starts with two rooks, in the corners.',
      board: { d4: 'wR' },
      highlight: ['d1', 'd2', 'd3', 'a4', 'b4', 'c4', 'e4', 'f4', 'g4', 'h4', 'd5', 'd6', 'd7', 'd8'],
      note: 'Every highlighted square is a square this rook can move to.',
    },
    {
      icon: '♝',
      title: 'The bishop',
      body:
        'The bishop slides diagonally: along a slanting line of same-coloured squares, as far as it likes. It can never move straight.\nBecause of this, a bishop stays on the same colour of squares for the whole game. That is why each player has two bishops: one for the light squares and one for the dark squares.',
      terms: [{ term: 'Diagonal', meaning: 'A slanting line of same-coloured squares that touch corner to corner' }],
      board: { d4: 'wB' },
      highlight: ['a1', 'g1', 'b2', 'f2', 'c3', 'e3', 'c5', 'e5', 'b6', 'f6', 'a7', 'g7', 'h8'],
      note: 'This bishop stands on a dark square, so it will only ever visit dark squares.',
    },
    {
      icon: '🚧',
      title: 'Blocked paths and captures',
      body:
        'Rooks and bishops cannot jump over other pieces. A piece of your own colour in the way blocks the path: you can stop in front of it, but you cannot land on it or go past it.\nAn enemy piece in the way can be captured. You move onto its square and take it off the board for good. Your piece must stop there.',
      terms: [{ term: 'Capture', meaning: 'Moving onto an enemy piece’s square and removing that piece from the board' }],
      board: { d4: 'wR', d6: 'wP', g4: 'bN' },
      highlight: ['d1', 'd2', 'd3', 'd5', 'a4', 'b4', 'c4', 'e4', 'f4', 'g4'],
      note: 'The rook stops in front of its own pawn (d5) and may capture the knight on g4.',
    },
  ],
  vocabulary: [
    { target: 'Rook', translation: 'Slides in straight lines along files and ranks' },
    { target: 'Bishop', translation: 'Slides along diagonals and stays on one colour' },
    { target: 'Diagonal', translation: 'A slanting line of same-coloured squares' },
    { target: 'Capture', translation: 'Moving onto an enemy piece’s square to remove it' },
  ],
  quiz: [
    {
      type: 'chess-board',
      prompt: 'Your rook on d1 slides in straight lines. Capture the black knight on d5.',
      motif: 'Rook Line',
      conceptSummary: 'A rook slides along a file or a rank and captures by landing on an enemy piece.',
      board: { d1: 'wR', d5: 'bN' },
      from: 'd1',
      to: 'd5',
      bestMoveNotation: 'Rxd5',
      successCoach: 'Captured! The rook slid up the d-file over the empty squares and landed on the knight, which is now off the board.',
      mistakeHints: {
        'd1-d4': 'The rook stopped one square too early. To capture, a piece must land ON the enemy piece’s square.',
        'd1-a1': 'Sliding sideways is legal for a rook, but it captures nothing. The knight is straight ahead on the d-file.',
      },
      defaultMistake: 'A rook slides in straight lines. Click the rook on d1, then click the knight on d5: the rook lands on its square and captures it.',
      explanation: 'The rook moves along the d-file: d1 to d5, capturing the knight.',
    },
    {
      type: 'chess-board',
      prompt: 'Your bishop on c1 slides along diagonals. Capture the black rook on f4.',
      motif: 'Bishop Diagonal',
      conceptSummary: 'A bishop slides along a diagonal and captures by landing on an enemy piece.',
      board: { c1: 'wB', f4: 'bR' },
      from: 'c1',
      to: 'f4',
      bestMoveNotation: 'Bxf4',
      successCoach: 'Captured! The bishop slid along the diagonal c1, d2, e3, f4 and took the rook.',
      mistakeHints: {
        'c1-c4': 'A bishop can never move straight up a file. It slides only along diagonals.',
        'c1-e3': 'Right diagonal, but one square short. To capture, land ON the rook at f4.',
      },
      defaultMistake: 'Count the diagonal from the bishop: d2, e3, f4. Click the bishop on c1, then click the rook on f4.',
      explanation: 'The bishop moves along the diagonal c1 to f4, capturing the rook.',
    },
    {
      type: 'multiple-choice',
      prompt: 'A bishop starts the game on a dark square. Which statement is true?',
      sourcePhrase: 'Bishop colours',
      options: [
        'It stays on dark squares for the whole game',
        'It changes colour every move',
        'It can reach any square on the board',
      ],
      answer: 'It stays on dark squares for the whole game',
      explanation:
        'A bishop moves only along diagonals, so it can never change the colour of the squares it stands on. That is why every player owns one light-squared and one dark-squared bishop.',
    },
    {
      type: 'multiple-choice',
      prompt: 'Your rook is on a1 and your own pawn stands on a4. How far up the a-file can the rook go?',
      sourcePhrase: 'Blocked rook',
      options: ['Up to a3, just before the pawn', 'Up to a8, jumping over the pawn', 'Up to a4, capturing its own pawn'],
      answer: 'Up to a3, just before the pawn',
      explanation: 'Rooks cannot jump, and you can never capture your own pieces. The pawn blocks the file, so the rook stops on a3.',
    },
  ],
};

const QUEEN_AND_KING = {
  key: 'queen-and-king',
  title: 'Queen & King: Power and Safety',
  motif: 'Queen and King',
  subtitle: 'The strongest piece on the board, and the one piece you must never lose.',
  tip: 'The queen is your strongest piece, but the king decides the game. Keep him safe.',
  teach: [
    {
      icon: '♛',
      title: 'The queen',
      body:
        'The queen is the most powerful piece. She moves like a rook and a bishop combined: any number of squares in a straight line or along a diagonal. Like them, she cannot jump over pieces.\nEach player starts with one queen, standing next to the king.',
      board: { d4: 'wQ' },
      highlight: [
        'a1', 'd1', 'g1', 'b2', 'd2', 'f2', 'c3', 'd3', 'e3', 'a4', 'b4', 'c4', 'e4', 'f4', 'g4', 'h4',
        'c5', 'd5', 'e5', 'b6', 'd6', 'f6', 'a7', 'd7', 'g7', 'd8', 'h8',
      ],
      note: 'A queen in the middle of an empty board can reach 27 squares!',
    },
    {
      icon: '♚',
      title: 'The king',
      body:
        'The king is the most important piece. If your king is trapped, you lose the game (you will see exactly how very soon). He is not fast: he moves just one square in any direction, straight or diagonally.\nBecause he matters so much, the king usually hides behind his own pawns.',
      board: { e4: 'wK' },
      highlight: ['d3', 'e3', 'f3', 'd4', 'f4', 'd5', 'e5', 'f5'],
      note: 'The king can step to any of the 8 squares around him.',
    },
    {
      icon: '⚠️',
      title: 'Attacked squares',
      body:
        'A piece attacks a square when it could capture an enemy piece standing there on its next move. The king may never step onto a square that an enemy piece attacks.\nFor the same reason, two kings can never stand next to each other: each would attack the other.\nIn the picture the black rook attacks the whole 5th rank, so the white king cannot step up onto it.',
      terms: [{ term: 'Attack', meaning: 'A piece attacks a square when it could capture there on its next move' }],
      board: { d4: 'wK', h5: 'bR' },
      highlight: ['a5', 'b5', 'c5', 'd5', 'e5', 'f5', 'g5'],
      note: 'The king may not step onto the highlighted squares.',
    },
  ],
  vocabulary: [
    { target: 'Queen', translation: 'Moves like a rook and a bishop combined' },
    { target: 'King', translation: 'Moves one square in any direction and must never be trapped' },
    { target: 'Attack', translation: 'To threaten a square so that you could capture there next move' },
    { target: 'Safe square', translation: 'A square no enemy piece attacks, so a king may step there' },
  ],
  quiz: [
    {
      type: 'chess-board',
      prompt: 'Your queen on d1 moves like a rook AND a bishop. Capture the black rook on h5 along the diagonal.',
      motif: 'Queen Power',
      conceptSummary: 'A queen slides straight or diagonally, as far as she likes.',
      board: { d1: 'wQ', h5: 'bR' },
      from: 'd1',
      to: 'h5',
      bestMoveNotation: 'Qxh5',
      successCoach: 'Captured! The queen slid along the diagonal d1, e2, f3, g4, h5 and took the rook.',
      mistakeHints: {
        'd1-d5': 'The queen may slide straight up the file, but d5 is empty. The rook sits on h5, along the diagonal.',
        'd1-h1': 'Sliding along the first rank is legal for a queen, but it does not reach the rook.',
      },
      defaultMistake:
        'Count the diagonal from the queen: e2, f3, g4, h5. Click the queen on d1, then click the rook on h5.',
      explanation: 'The queen moves along the diagonal d1 to h5, capturing the rook.',
    },
    {
      type: 'chess-board',
      prompt: 'Your king takes one step in any direction. The black knight next to him is all alone, so capture it with your king.',
      motif: 'King Step',
      conceptSummary: 'The king moves just one square in any direction.',
      board: { e4: 'wK', d5: 'bN' },
      from: 'e4',
      to: 'd5',
      bestMoveNotation: 'Kxd5',
      successCoach: 'Captured! The king took one diagonal step onto d5. Nothing attacks that square, so he is perfectly safe there.',
      mistakeHints: {
        'e4-e5': 'The king can step to e5, but that does not win the knight. A king captures by stepping onto the enemy piece: d5.',
        'e4-d4': 'One square to the left is a legal king step, but the knight is diagonally up and to the left: d5.',
      },
      defaultMistake: 'The knight stands on d5, one square diagonally from your king. Click the king on e4, then click d5.',
      explanation: 'The king captures by stepping one square diagonally, from e4 to d5.',
    },
    {
      type: 'multiple-choice',
      prompt: 'Which piece moves like a rook and a bishop combined?',
      sourcePhrase: 'The strongest piece',
      options: ['The queen', 'The king', 'The knight'],
      answer: 'The queen',
      explanation: 'The queen slides along files, ranks and diagonals. That is why she is the strongest piece.',
    },
    {
      type: 'multiple-choice',
      prompt: 'Can a king step onto a square that an enemy piece attacks?',
      sourcePhrase: 'Safe squares for the king',
      options: ['No, he would be capturable at once', 'Yes, kings may go anywhere', 'Only on his very first move'],
      answer: 'No, he would be capturable at once',
      explanation: 'A king may never move onto an attacked square. That is also why two kings can never stand next to each other.',
    },
  ],
};

const KNIGHT_AND_PAWN = {
  key: 'knight-and-pawn',
  title: 'Knight & Pawn: Jumps and Steps',
  motif: 'Knight and Pawn Moves',
  subtitle: 'The jumping knight and the humble pawn, which captures differently from how it moves.',
  tip: 'Knights jump in an L. Pawns move straight but capture diagonally, and they never go backwards.',
  teach: [
    {
      icon: '♞',
      title: 'The knight',
      body:
        'The knight moves in an L-shape: two squares in one direction, then one square at a right angle. It always lands on a square of the opposite colour.\nThe knight is the only piece that can jump over other pieces. Friends and enemies in the way do not matter.',
      terms: [{ term: 'L-shape', meaning: 'Two squares one way, then one square at a right angle' }],
      board: { d4: 'wN' },
      highlight: ['c2', 'e2', 'b3', 'f3', 'b5', 'f5', 'c6', 'e6'],
      note: 'A knight in the middle of the board can jump to 8 squares.',
    },
    {
      icon: '🦘',
      title: 'Jumping over pieces',
      body:
        'At the start of the game the knights are surrounded by pawns, yet they can still move. The knight on g1 can jump out to f3 or h3. It cannot go to e2, because its own pawn stands there.',
      board: START_POSITION,
      highlight: ['f3', 'h3'],
      note: 'The g1 knight can jump to f3 or h3.',
    },
    {
      icon: '♟️',
      title: 'The pawn',
      body:
        'The pawn moves straight forward, one square at a time. It never moves backwards or sideways. On its very first move a pawn may go two squares instead of one. A pawn cannot move forward if a piece stands directly in front of it: it is blocked.\nA pawn that reaches the far end of the board turns into a stronger piece. You will learn that special move soon.',
      board: { e2: 'wP' },
      highlight: ['e3', 'e4'],
      note: 'From its starting square this pawn may go to e3 or to e4.',
    },
    {
      icon: '⚔️',
      title: 'How pawns capture',
      body:
        'Pawns capture differently from how they move: one square diagonally forward. A pawn can never capture the piece straight in front of it.',
      board: { e4: 'wP', d5: 'bN', f5: 'bB', e5: 'bP' },
      highlight: ['d5', 'f5'],
      note: 'The pawn on e4 is blocked by the pawn on e5, but it can capture the knight or the bishop.',
    },
  ],
  vocabulary: [
    { target: 'Knight', translation: 'Jumps in an L-shape and can leap over other pieces' },
    { target: 'Pawn', translation: 'Moves forward one square (two on its first move) and captures diagonally' },
    { target: 'L-shape', translation: 'Two squares one way, then one square at a right angle' },
    { target: 'Blocked pawn', translation: 'A pawn with a piece directly in front of it cannot move forward' },
  ],
  quiz: [
    {
      type: 'chess-board',
      prompt: 'Jump your knight from b1 to c3, right over the pawns in front of it.',
      motif: 'Knight Jump',
      conceptSummary: 'A knight moves in an L and can jump over other pieces.',
      board: { b1: 'wN', a2: 'wP', b2: 'wP', c2: 'wP' },
      from: 'b1',
      to: 'c3',
      bestMoveNotation: 'Nc3',
      successCoach: 'Well jumped! Two squares up and one across: an L-shape. The pawns in front of the knight did not matter at all.',
      mistakeHints: {
        'b1-b3': 'A knight never moves straight. Think of an L: two squares up, then one square across.',
        'b1-d3': 'That is a diagonal slide, which is a bishop’s move. The knight needs an L-shape.',
        'b1-a3': 'A correct L-shape, but to the other side. This task asks for c3.',
      },
      defaultMistake: 'From b1, count two squares up (to b3), then one square to the right (to c3). Click the knight, then click c3.',
      explanation: 'The knight jumps in an L: b1 to c3, over the pawns.',
    },
    {
      type: 'chess-board',
      prompt: 'Capture the black bishop with your knight.',
      motif: 'Knight Capture',
      conceptSummary: 'A knight captures by landing on an enemy piece with its L-shaped jump.',
      board: { d4: 'wN', e6: 'bB' },
      from: 'd4',
      to: 'e6',
      bestMoveNotation: 'Nxe6',
      successCoach: 'Captured! Two squares up and one across: the knight landed on e6 and took the bishop.',
      mistakeHints: {
        'd4-d6': 'A knight never moves straight ahead. Count the L: two up and one across.',
        'd4-e5': 'That is a one-square diagonal step, a king’s move. A knight jumps in an L.',
      },
      defaultMistake: 'Count the L from d4: two squares up (to d6), then one square to the right (to e6). Click the knight, then the bishop.',
      explanation: 'The knight jumps from d4 to e6 and captures the bishop.',
    },
    {
      type: 'chess-board',
      prompt: 'Capture the black knight with your pawn.',
      motif: 'Pawn Capture',
      conceptSummary: 'A pawn captures one square diagonally forward, never straight ahead.',
      board: { e4: 'wP', d5: 'bN', e5: 'bP' },
      from: 'e4',
      to: 'd5',
      bestMoveNotation: 'exd5',
      successCoach: 'Captured! The pawn stepped diagonally forward onto d5 and took the knight. The black pawn in front of it could never be captured that way.',
      mistakeHints: {
        'e4-e5': 'Pawns cannot capture straight ahead, and the black pawn on e5 blocks the way. A pawn captures diagonally forward.',
      },
      defaultMistake: 'The knight is one square diagonally forward from your pawn. Click the pawn on e4, then click d5.',
      explanation: 'A pawn captures one square diagonally forward: e4 to d5.',
    },
    {
      type: 'multiple-choice',
      prompt: 'Which of these can a pawn never do?',
      sourcePhrase: 'Pawn rules',
      options: ['Move backwards', 'Capture diagonally', 'Move two squares on its first move'],
      answer: 'Move backwards',
      explanation: 'Pawns only ever move forward. They capture diagonally forward and may move two squares on their first move.',
    },
  ],
};

const CHECK_AND_CHECKMATE = {
  key: 'check-and-checkmate',
  title: 'Check & Checkmate: How a Game Is Won',
  motif: 'Check and Mate',
  subtitle: 'The whole point of chess: trap the enemy king so that it cannot escape.',
  tip: 'Check means the king is attacked. Checkmate means it is attacked and cannot escape: the game ends at once.',
  teach: [
    {
      icon: '🎯',
      title: 'The goal of the game',
      body:
        'You do not win by capturing the enemy king. You win by trapping it. When a king is attacked and has no way out, the game is over. That is called checkmate.\nAlong the way you capture enemy pieces: you move onto an enemy piece’s square and it leaves the board for good. You can never capture your own pieces, and you are never forced to capture.',
    },
    {
      icon: '⚠️',
      title: 'Check',
      body:
        'When a king is attacked, it is in check. A player in check must fix it at once: you are never allowed to leave your own king attacked.\nThere are three ways out of check:',
      bullets: [
        'Move the king to a square that is not attacked.',
        'Block: put one of your pieces between the attacker and the king. (Impossible against a knight, because knights jump!)',
        'Capture the piece that is giving check.',
      ],
      terms: [{ term: 'Check', meaning: 'A king is attacked and must get out of danger immediately' }],
      board: { e1: 'wK', e8: 'bR' },
      highlight: ['e2', 'e3', 'e4', 'e5', 'e6', 'e7'],
      note: 'The black rook gives check along the open e-file. A white piece could block on any highlighted square.',
    },
    {
      icon: '🏁',
      title: 'Checkmate',
      body:
        'If a king is in check and none of the three escapes works, it is checkmate. The game ends at once and the player who gave checkmate wins.\nHere the black king is stuck on its back rank (the 8th rank, where Black’s pieces start), boxed in by its own pawns. The white rook gives check. The king cannot step to f8 or h8, because both stay on the rook’s line. Nothing can block and nothing can capture the rook. Checkmate!',
      terms: [{ term: 'Checkmate', meaning: 'A check that cannot be escaped: the game is over and the attacker wins' }],
      board: { a8: 'wR', g8: 'bK', f7: 'bP', g7: 'bP', h7: 'bP', g1: 'wK' },
      highlight: ['b8', 'c8', 'd8', 'e8', 'f8', 'h8'],
      note: 'This pattern is called a back-rank mate.',
    },
  ],
  vocabulary: [
    { target: 'Check', translation: 'A king that is attacked must get out of danger at once' },
    { target: 'Checkmate', translation: 'A check that cannot be escaped: the game ends and the attacker wins' },
    { target: 'Ways out of check', translation: 'Move the king, block the attack, or capture the attacker' },
    { target: 'Block', translation: 'Put a piece between the attacker and the king' },
    { target: 'Back-rank mate', translation: 'Checkmate on a side’s back rank against a king boxed in by its own pawns' },
  ],
  quiz: [
    {
      type: 'multiple-choice',
      prompt: 'What does it mean when a king is “in check”?',
      sourcePhrase: 'Check',
      options: [
        'The king is attacked and must escape at once',
        'The king has been captured',
        'The game is a draw',
      ],
      answer: 'The king is attacked and must escape at once',
      explanation: 'A king in check is under attack. Its owner has to move the king, block the attack or capture the attacker on the very next move.',
    },
    {
      type: 'multiple-choice',
      prompt: 'A black knight gives check to your king. Which way out of check is impossible?',
      sourcePhrase: 'Check from a knight',
      options: [
        'Block the knight’s path with another piece',
        'Move the king to a safe square',
        'Capture the knight',
      ],
      answer: 'Block the knight’s path with another piece',
      explanation: 'A knight jumps over pieces, so there is no path to block. Against a knight’s check you must move the king or capture the knight.',
    },
    {
      type: 'chess-board',
      prompt: 'Your king on g1 is in check from the black bishop on c5. Escape by capturing the bishop with your rook.',
      motif: 'Escaping Check',
      conceptSummary: 'One way out of check is to capture the piece that gives it.',
      board: { g1: 'wK', c1: 'wR', c5: 'bB', a8: 'bK' },
      from: 'c1',
      to: 'c5',
      bestMoveNotation: 'Rxc5',
      successCoach: 'Check escaped! The rook captured the attacking bishop, so nothing attacks your king any more.',
      mistakeHints: {
        'g1-h1': 'Stepping the king away is also a legal way out of check, but this task practises the third way: capturing the attacker.',
        'g1-f1': 'Stepping the king away is also a legal way out of check, but this task practises the third way: capturing the attacker.',
      },
      defaultMistake: 'The bishop on c5 is the piece giving check. Your rook on c1 looks straight up the c-file at it: click c1, then click c5.',
      explanation: 'Capturing the piece that gives check removes the attack: Rxc5.',
    },
    {
      type: 'chess-board',
      prompt: 'Checkmate in one move! Black’s king is boxed in by its own pawns. Which rook move gives mate?',
      motif: 'Back-Rank Mate',
      conceptSummary: 'Check the king where it cannot run, block or capture: that is checkmate.',
      board: { g1: 'wK', f2: 'wP', g2: 'wP', h2: 'wP', d1: 'wR', g8: 'bK', f7: 'bP', g7: 'bP', h7: 'bP' },
      from: 'd1',
      to: 'd8',
      bestMoveNotation: 'Rd8#',
      successCoach: 'Checkmate! The rook checks the king along the 8th rank. Its own pawns shut every escape square, nothing can block, and nothing can capture the rook. The game is won.',
      mistakeHints: {
        'd1-d7': 'Rd7 attacks the pawns, but it is not check, so Black has time to defend. Look for a check on the 8th rank, where the king is stuck.',
        'g1-f1': 'Moving your king does not threaten anything. Use the rook to attack the black king along the 8th rank.',
      },
      defaultMistake: 'The black king cannot leave the 8th rank. Slide your rook up the open d-file to d8 to give check: nothing can block, capture or run away.',
      explanation: 'A back-rank mate: the rook gives check and the king’s own pawns block its escape.',
    },
  ],
};

const SPECIAL_MOVES = {
  key: 'special-moves',
  title: 'Special Moves: Castling, En Passant & Promotion',
  motif: 'Special Moves',
  subtitle: 'Three unusual rules that surprise every beginner.',
  tip: 'Castle early to protect your king. Promote a pawn that reaches the far end. Capture en passant at once or never.',
  teach: [
    {
      icon: '🏰',
      title: 'Castling',
      body:
        'Castling is the only move where you move two pieces at once. The king slides two squares towards a rook, and that rook jumps over him to the square right next to him.\nCastling towards the h1 rook is kingside (short) castling. Castling towards the a1 rook is queenside (long) castling, which puts the king on c1 and the rook on d1.\nIt tucks your king into a safe corner and wakes up a rook.',
      terms: [{ term: 'Castling', meaning: 'King moves two squares towards a rook; the rook hops to the other side of him' }],
      board: { a1: 'wR', e1: 'wK', h1: 'wR', f2: 'wP', g2: 'wP', h2: 'wP' },
      highlight: ['g1', 'f1'],
      note: 'Kingside castling: the king goes from e1 to g1 and the h1 rook hops to f1.',
    },
    {
      icon: '📜',
      title: 'The castling rules',
      body: 'You may castle only when all of these are true:',
      bullets: [
        'You castle just once per game: the king and that rook must never have moved.',
        'All squares between the king and the rook are empty.',
        'Your king is not in check.',
        'The king does not pass over or land on an attacked square.',
      ],
    },
    {
      icon: '↗️',
      title: 'En passant',
      body:
        '“En passant” is French for “in passing”. It is a special pawn capture.\nWhen a pawn jumps two squares from its start and lands right beside an enemy pawn, that enemy pawn may capture it as if it had moved only one square. It moves diagonally onto the skipped square, and the jumping pawn is removed from the board.\nYou must do it immediately, on the very next move, or the chance is gone.',
      terms: [{ term: 'En passant', meaning: 'A pawn capture “in passing” of a pawn that has just jumped two squares' }],
      board: { e5: 'wP', d5: 'bP' },
      highlight: ['d6'],
      note: 'Black has just played d7 to d5. White captures en passant: e5 to d6, and the black pawn on d5 disappears.',
    },
    {
      icon: '👑',
      title: 'Promotion',
      body:
        'When a pawn reaches the far end of the board (the 8th rank for White), it must promote: it turns into a queen, rook, bishop or knight of its own colour. You choose. Almost everyone chooses a queen, because she is the strongest piece.\nA pawn can also promote by capturing onto the last rank.',
      terms: [{ term: 'Promotion', meaning: 'A pawn reaching the last rank turns into a queen, rook, bishop or knight' }],
      board: { c7: 'wP' },
      highlight: ['c8'],
      note: 'The pawn steps from c7 to c8 and becomes a queen.',
    },
  ],
  vocabulary: [
    { target: 'Castling', translation: 'King moves two squares towards a rook and the rook hops over him' },
    { target: 'En passant', translation: 'A pawn capture “in passing” of a pawn that just jumped two squares' },
    { target: 'Promotion', translation: 'A pawn on the last rank turns into a queen, rook, bishop or knight' },
    { target: 'Kingside', translation: 'The half of the board with the kings: files e to h' },
    { target: 'Queenside', translation: 'The half of the board with the queens: files a to d' },
  ],
  quiz: [
    {
      type: 'chess-board',
      prompt: 'Castle kingside: click your king, then click g1. The rook will hop over by itself.',
      motif: 'Castling',
      conceptSummary: 'Castling moves the king two squares towards a rook, and the rook jumps to the other side of him.',
      board: { e1: 'wK', h1: 'wR', f2: 'wP', g2: 'wP', h2: 'wP', e8: 'bK' },
      from: 'e1',
      to: 'g1',
      effects: { move: [['h1', 'f1']] },
      bestMoveNotation: 'O-O',
      successCoach: 'Castled! The king slid two squares to g1 and the rook hopped over him to f1. The king now hides behind his pawns and the rook is ready to join the game.',
      mistakeHints: {
        'e1-f1': 'The king moved only one square. That is a normal king step, not castling. Move the king two squares: e1 to g1.',
        'h1-f1': 'In castling you always move the king first. Click the king, then click g1, and the rook hops over by itself.',
      },
      defaultMistake: 'Click your king on e1, then click g1, two squares to the right. The rook on h1 jumps to f1 automatically.',
      explanation: 'Kingside castling: king e1 to g1, rook h1 to f1.',
    },
    {
      type: 'chess-board',
      prompt: 'Black has just moved a pawn from d7 to d5, jumping two squares right beside your pawn on e5. Capture it en passant!',
      motif: 'En Passant',
      conceptSummary: 'Capture the jumping pawn “in passing”: move diagonally onto the square it skipped.',
      board: { e1: 'wK', e5: 'wP', d5: 'bP', e8: 'bK' },
      from: 'e5',
      to: 'd6',
      effects: { remove: ['d5'] },
      bestMoveNotation: 'exd6 e.p.',
      successCoach: 'En passant! Your pawn captured the black pawn as if it had moved only one square. It landed on d6, the skipped square, and the pawn on d5 left the board.',
      mistakeHints: {
        'e5-e6': 'Pushing the pawn straight ahead is legal, but then the en passant chance is gone for good. Capture “in passing” right now.',
        'e5-d5': 'Pawns never move sideways. Move diagonally to d6, the square the black pawn jumped over.',
      },
      defaultMistake: 'Click your pawn on e5, then click d6: the empty square the black pawn skipped. The pawn on d5 will be removed.',
      explanation: 'En passant: the pawn moves e5 to d6 and the black pawn on d5 is captured.',
    },
    {
      type: 'chess-board',
      prompt: 'Your pawn on c7 is one step from the end of the board. Move it to c8 and promote it to a queen.',
      motif: 'Promotion',
      conceptSummary: 'A pawn that reaches the last rank turns into a stronger piece.',
      board: { c7: 'wP', e1: 'wK', h5: 'bK' },
      from: 'c7',
      to: 'c8',
      effects: { set: { c8: 'wQ' } },
      bestMoveNotation: 'c8=Q',
      successCoach: 'Promoted! The pawn reached the last rank and became a queen. Chess players write this as c8=Q.',
      mistakeHints: {
        'c7-c6': 'Pawns never move backwards. The only way for this pawn is forward, to c8.',
        'e1-e2': 'Moving the king ignores the pawn that is ready to promote. Make a new queen instead!',
      },
      defaultMistake: 'Click the pawn on c7, then click c8. It will turn into a queen.',
      explanation: 'A pawn reaching the last rank promotes: c7 to c8 and it becomes a queen.',
    },
    {
      type: 'multiple-choice',
      prompt: 'Which of these stops you from castling?',
      sourcePhrase: 'Castling rules',
      options: ['Your king is in check', 'You are ahead in material', 'The enemy king is far away'],
      answer: 'Your king is in check',
      explanation: 'You cannot castle out of check. You also cannot castle if the king or that rook has already moved, if pieces stand between them, or if the king would cross an attacked square.',
    },
  ],
};

const STALEMATE_AND_DRAWS = {
  key: 'stalemate-and-draws',
  title: 'Stalemate & Other Draws',
  motif: 'Stalemate and Draws',
  subtitle: 'Not every game has a winner. Learn how games end in a draw and how not to throw away a win.',
  tip: 'Before every move against a lone king, ask: “Does Black still have a legal move?” If not, and it is not check, you have just drawn a won game.',
  teach: [
    {
      icon: '🤝',
      title: 'A draw: nobody wins',
      body: 'A game can end in a draw. Each player then scores half a point. There are several ways it happens:',
      bullets: [
        'Stalemate: the player to move has no legal move and is NOT in check.',
        'Repetition: the same position appears three times, and a player claims the draw.',
        'Fifty-move rule: each player makes 50 moves without a capture or a pawn move, and a player claims the draw.',
        'Insufficient material: neither side has enough pieces left to ever give checkmate.',
        'Agreement: both players simply agree to a draw.',
      ],
      terms: [{ term: 'Draw', meaning: 'A game that ends with no winner: each player scores half a point' }],
    },
    {
      icon: '🧱',
      title: 'Stalemate',
      body:
        'Stalemate is the trap that catches almost every beginner. It is Black’s turn in the picture. Black’s king is NOT in check, but every square it could step to is attacked, and Black has no other piece to move. With no legal move, the game ends at once as a draw, even though White has a whole queen extra!\nSo when you are winning, always leave the enemy king a safe square or give check.',
      terms: [{ term: 'Stalemate', meaning: 'The player to move is not in check but has no legal move: the game is a draw' }],
      board: { a8: 'bK', b6: 'wK', c7: 'wQ' },
      highlight: ['a7', 'b7', 'b8'],
      note: 'Black to move: a7, b7 and b8 are all attacked and the king on a8 is not in check. Stalemate: a draw!',
    },
    {
      icon: '♻️',
      title: 'Other draws',
      body:
        'Sometimes there are simply not enough pieces left to checkmate. King against king, king and bishop against king, or king and knight against king are all draws: no sequence of moves can ever give mate. This is called insufficient material.\nAlso, if the same position keeps coming back, or 50 moves go by with no capture and no pawn move, a player may claim a draw.',
      terms: [{ term: 'Insufficient material', meaning: 'Too few pieces left to give checkmate, so the game is a draw' }],
      board: { e1: 'wK', c4: 'wB', e8: 'bK' },
      note: 'King and bishop against a bare king: nobody can ever give checkmate.',
    },
  ],
  vocabulary: [
    { target: 'Draw', translation: 'A game with no winner: each player scores half a point' },
    { target: 'Stalemate', translation: 'No legal move for the player to move, and not in check: a draw' },
    { target: 'Repetition', translation: 'The same position three times: a player may claim a draw' },
    { target: 'Fifty-move rule', translation: '50 moves with no capture and no pawn move: a player may claim a draw' },
    { target: 'Insufficient material', translation: 'Too few pieces to checkmate, such as king and bishop against king' },
  ],
  quiz: [
    {
      type: 'chess-board',
      prompt: 'White is winning: Black has only a king. Give checkmate in one move, but beware! Some queen moves leave Black with no legal move and no check: stalemate.',
      motif: 'Avoiding Stalemate',
      conceptSummary: 'Checkmate needs a check. If the king is not in check and has no safe square, the game is a draw.',
      board: { a8: 'bK', b6: 'wK', c2: 'wQ' },
      from: 'c2',
      to: 'c8',
      bestMoveNotation: 'Qc8#',
      successCoach: 'Checkmate! The queen checks along the 8th rank while the white king covers a7 and b7. Black has nowhere to go. A quiet move like Qc7 would have been stalemate and a draw.',
      mistakeHints: {
        'c2-c7': 'Qc7 leaves the black king without a legal move, but it is not in check. That is stalemate: a draw, not a win!',
        'c2-h2': 'Qh2 sneaks along the long diagonal to b8, so the king has no safe square. But there is no check: stalemate again!',
      },
      defaultMistake: 'Black is not in check yet, so a quiet queen move might stalemate or let the king slip away. Put the queen on c8, where she gives check along the 8th rank.',
      explanation: 'Qc8# is checkmate. Qc7 and Qh2 would be stalemate.',
    },
    {
      type: 'multiple-choice',
      prompt: 'It is Black’s turn. Black’s king is not in check, but it has no legal move and no other piece can move. What is the result?',
      sourcePhrase: 'Stalemate',
      options: ['A draw: it is stalemate', 'Black loses: it is checkmate', 'Black passes and White moves again'],
      answer: 'A draw: it is stalemate',
      explanation: 'No legal move and not in check means stalemate. The game ends in a draw whatever material is on the board. Passing is never allowed in chess.',
    },
    {
      type: 'multiple-choice',
      prompt: 'Only a king and a bishop are left for White, against a bare black king. What is the result?',
      sourcePhrase: 'Insufficient material',
      options: [
        'A draw: nobody can ever give checkmate',
        'White wins by trapping the king slowly',
        'Black wins because the bishop is stuck on one colour',
      ],
      answer: 'A draw: nobody can ever give checkmate',
      explanation: 'A king and a single bishop (or knight) cannot force checkmate against a lone king. This is a draw by insufficient material.',
    },
    {
      type: 'multiple-choice',
      prompt: 'The same position appears on the board for the third time. What may a player do?',
      sourcePhrase: 'Repetition',
      options: ['Claim a draw by repetition', 'Claim a win', 'Take back the last move'],
      answer: 'Claim a draw by repetition',
      explanation: 'When the same position occurs three times, a player may claim a draw. It is the usual result of perpetual check, when one side keeps giving check forever.',
    },
  ],
};

const READING_NOTATION = {
  key: 'reading-notation',
  title: 'Reading & Writing Moves',
  motif: 'Chess Notation',
  subtitle: 'Chess has a tiny written language. Learn it and you can read any game ever played.',
  tip: 'A move is the piece’s letter plus its destination square. No letter means a pawn. x is a capture, + is check, # is checkmate.',
  teach: [
    {
      icon: '✍️',
      title: 'Naming a move',
      body: 'Players write moves down in algebraic notation. A move is the piece’s letter followed by the square it lands on. For example, Nf3 means “a knight moves to f3”.\nThe letters are:',
      bullets: [
        'K = king',
        'Q = queen',
        'R = rook',
        'B = bishop',
        'N = knight (K was already taken by the king)',
        'No letter = a pawn, so e4 means a pawn moves to e4',
      ],
      terms: [{ term: 'Algebraic notation', meaning: 'The standard way to write chess moves: piece letter plus destination square' }],
      board: START_POSITION,
      highlight: ['f3'],
      note: 'Nf3: the knight from g1 jumps to f3.',
    },
    {
      icon: '🔣',
      title: 'Captures, check and castling',
      body: 'A few extra signs are added to a move:',
      bullets: [
        'x means a capture: Bxe5 is “the bishop captures on e5”. A pawn capture starts with the pawn’s file, so exd5 means the pawn from the e-file captures on d5.',
        '+ means check: Qh5+ is a queen move that gives check.',
        '# means checkmate: Qh7# ends the game.',
        'O-O means kingside castling and O-O-O means queenside castling.',
        '= means promotion: c8=Q is a pawn reaching c8 and becoming a queen.',
      ],
      board: { c3: 'wB', e5: 'bN' },
      highlight: ['e5'],
      note: 'Bxe5: the bishop on c3 captures the knight on e5.',
    },
    {
      icon: '📖',
      title: 'A game written out',
      body:
        'Moves are listed in numbered pairs: White’s move first, then Black’s.\n“1. e4 e5 2. Nf3 Nc6 3. Bb5” means: White pushes a pawn to e4 and Black answers with a pawn to e5. Then White’s knight goes to f3 and Black’s knight to c6. Then White’s bishop goes to b5.',
      board: startWith({ e2: null, e4: 'wP', e7: null, e5: 'bP', g1: null, f3: 'wN', b8: null, c6: 'bN', f1: null, b5: 'wB' }),
      highlight: ['b5'],
      note: 'The position after 3. Bb5. This opening is called the Ruy Lopez.',
    },
  ],
  vocabulary: [
    { target: 'x', translation: 'A capture: Bxe5 means a bishop captures on e5' },
    { target: '+', translation: 'Check: Qh5+ is a queen move that gives check' },
    { target: '#', translation: 'Checkmate: Qh7# ends the game' },
    { target: 'O-O', translation: 'Castling kingside (short castling)' },
    { target: 'O-O-O', translation: 'Castling queenside (long castling)' },
  ],
  quiz: [
    {
      type: 'multiple-choice',
      prompt: 'What does the move “Nf3” mean?',
      sourcePhrase: 'Nf3',
      options: ['A knight moves to f3', 'A pawn moves to f3', 'A bishop captures on f3'],
      answer: 'A knight moves to f3',
      explanation: 'N is the knight’s letter and f3 is the square it lands on. The king already uses K, so the knight uses N.',
    },
    {
      type: 'multiple-choice',
      prompt: 'What does the move “exd5” mean?',
      sourcePhrase: 'exd5',
      options: [
        'A pawn from the e-file captures on d5',
        'A pawn moves to d5 without capturing',
        'The e-file pawn gives check on d5',
      ],
      answer: 'A pawn from the e-file captures on d5',
      explanation: 'No piece letter means a pawn, x means a capture and d5 is where it lands. The pawn’s starting file (e) comes first so we know which pawn captured.',
    },
    {
      type: 'chess-board',
      prompt: 'Play the move Nf3: your knight goes to the f3 square.',
      motif: 'Reading Notation',
      conceptSummary: 'A move is the piece’s letter plus the square it lands on: Nf3 means the knight goes to f3.',
      board: startWith(),
      from: 'g1',
      to: 'f3',
      bestMoveNotation: 'Nf3',
      successCoach: 'Nf3! N is the knight and f3 is the square. You have just read and played your first written move.',
      mistakeHints: {
        'b1-c3': 'That would be Nc3: the other knight, landing on c3. Nf3 needs the knight that can reach f3, the one on g1.',
        'g1-h3': 'That would be Nh3: a legal knight move, but to h3. Nf3 says the knight lands on f3.',
      },
      defaultMistake: 'Nf3 means “knight to f3”. Click the knight on g1, then click the f3 square.',
      explanation: 'Nf3 is the knight on g1 jumping over the pawns to f3.',
    },
    {
      type: 'chess-board',
      prompt: 'Play the move Bxe5: your bishop captures the black knight on e5.',
      motif: 'Reading Notation',
      conceptSummary: 'In notation, x means a capture: Bxe5 is a bishop capturing on e5.',
      board: { c3: 'wB', e5: 'bN', e1: 'wK', e8: 'bK' },
      from: 'c3',
      to: 'e5',
      bestMoveNotation: 'Bxe5',
      successCoach: 'Bxe5! B is the bishop, x is a capture and e5 is the square. The black knight is gone.',
      mistakeHints: {
        'c3-d4': 'Bd4 has no x, so it is a plain move to d4. Bxe5 goes one square further, onto the knight.',
      },
      defaultMistake: 'Bxe5 means the bishop captures on e5. Click the bishop on c3, then click the knight on e5.',
      explanation: 'The bishop slides along the diagonal c3-d4-e5 and captures the knight on e5.',
    },
  ],
};

const PIECE_VALUES = {
  key: 'piece-values',
  title: 'Piece Values & Trading',
  motif: 'Piece Values',
  subtitle: 'Not all pieces are equal. Learn what each one is worth and when a trade is a good deal.',
  tip: 'Pawn 1, knight 3, bishop 3, rook 5, queen 9. Win bigger pieces than you give up, and check whether a piece is protected first.',
  teach: [
    {
      icon: '⚖️',
      title: 'What each piece is worth',
      body:
        'Chess players give every piece a number of points so they can compare them. You do not score these points in the game: they just help you decide whether a capture or a trade is good.\nThe king has no value, because he can never be traded: lose him and the game is lost.',
      bullets: ['Pawn = 1 point', 'Knight = 3 points', 'Bishop = 3 points', 'Rook = 5 points', 'Queen = 9 points'],
      terms: [
        { term: 'Piece value', meaning: 'The points a piece is worth: pawn 1, knight 3, bishop 3, rook 5, queen 9' },
        { term: 'Material', meaning: 'All the pieces a player has, counted in points' },
      ],
      board: { b3: 'wP', c3: 'wN', d3: 'wB', e3: 'wR', f3: 'wQ' },
      note: 'From left to right: pawn 1, knight 3, bishop 3, rook 5, queen 9.',
    },
    {
      icon: '🔄',
      title: 'Trading pieces',
      body:
        'A trade happens when you capture a piece and your opponent captures one of yours in return. Count the points on both sides. Winning a bigger piece for a smaller one is good, giving a bigger piece for a smaller one is bad, and equal trades are fair.\nPlayers have a special name for one common trade: a rook (5) for a knight or bishop (3) is called “the exchange”. Winning the exchange gains you about 2 points.\nBe careful with protected pieces. A piece is protected when a friendly piece could recapture on its square. In the picture the black bishop on d5 is protected by the pawn on e6. So Rxd5 exd5 would give up a rook (5 points) for a bishop (3 points): a bad trade.',
      terms: [
        { term: 'Trade', meaning: 'You capture a piece and your opponent captures one of yours in return' },
        { term: 'The exchange', meaning: 'A rook (5) traded for a knight or bishop (3); winning the exchange gains about 2 points' },
        { term: 'Protected piece', meaning: 'A piece that a friendly piece could recapture if it were captured' },
      ],
      board: { d1: 'wR', d5: 'bB', e6: 'bP' },
      highlight: ['d5'],
      note: 'Rxd5? exd5: White gives 5 points and wins only 3.',
    },
    {
      icon: '👀',
      title: 'Look before you capture',
      body:
        'The best captures win a bigger piece with a smaller one. A pawn that captures a queen wins 9 points while risking only 1!\nBefore any capture, ask two questions: “What do I win?” and “Can they take back, and what does that cost me?”',
      board: { d4: 'wP', e5: 'bQ' },
      highlight: ['e5'],
      note: 'The pawn on d4 can capture the queen on e5.',
    },
  ],
  vocabulary: [
    { target: 'Material', translation: 'All the pieces a player has, counted in points' },
    { target: 'Piece value', translation: 'Points per piece: pawn 1, knight 3, bishop 3, rook 5, queen 9' },
    { target: 'Trade', translation: 'You capture a piece and your opponent captures one back' },
    { target: 'Protected piece', translation: 'A piece that a friendly piece could recapture on its square' },
    { target: 'Free piece', translation: 'An enemy piece you can capture without losing anything back' },
  ],
  quiz: [
    {
      type: 'multiple-choice',
      prompt: 'Which two pieces are worth the same number of points?',
      sourcePhrase: 'Piece values',
      options: ['A knight and a bishop', 'A bishop and a rook', 'A rook and a queen'],
      answer: 'A knight and a bishop',
      explanation: 'A knight and a bishop are each worth 3 points. A rook is worth 5 and a queen is worth 9.',
    },
    {
      type: 'multiple-choice',
      prompt: 'Which trade is the best deal for you?',
      sourcePhrase: 'Trading pieces',
      options: [
        'Your knight (3) for their rook (5)',
        'Your rook (5) for their knight (3)',
        'Your queen (9) for their bishop (3)',
      ],
      answer: 'Your knight (3) for their rook (5)',
      explanation: 'You give up 3 points and win 5, so you finish 2 points ahead. The other trades lose points for you.',
    },
    {
      type: 'chess-board',
      prompt: 'Black’s queen has wandered next to your pawn. Capture the biggest piece you can: take the queen with your pawn!',
      motif: 'Piece Values',
      conceptSummary: 'Capturing a bigger piece with a smaller one wins material: a pawn is worth 1 and a queen 9.',
      board: { e1: 'wK', e4: 'wP', d5: 'bQ', e8: 'bK' },
      from: 'e4',
      to: 'd5',
      bestMoveNotation: 'exd5',
      successCoach: 'Pawn takes queen! You won 9 points and risked only a pawn. Always look for a chance to capture a bigger piece with a smaller one.',
      mistakeHints: {
        'e4-e5': 'Pushing the pawn wins nothing, and the queen can simply capture it. Pawns capture diagonally: take the queen on d5.',
      },
      defaultMistake: 'Your pawn on e4 attacks the queen on d5, diagonally forward. Click the pawn, then click the queen.',
      explanation: 'A pawn (1 point) capturing a queen (9 points) is a huge gain: exd5.',
    },
    {
      type: 'chess-board',
      prompt: 'Your bishop can capture the pawn on a3 or the rook on h6, and nothing protects either piece. Which capture wins the most points?',
      motif: 'Piece Values',
      conceptSummary: 'When several captures are free, take the most valuable piece.',
      board: { g1: 'wK', c1: 'wB', a3: 'bP', h6: 'bR', e8: 'bK' },
      from: 'c1',
      to: 'h6',
      bestMoveNotation: 'Bxh6',
      successCoach: 'Bxh6! The rook is worth 5 points and the pawn only 1. Nothing protected the rook, so it was a free piece.',
      mistakeHints: {
        'c1-a3': 'Bxa3 wins only a pawn (1 point). The rook on h6 (5 points) is a much bigger prize.',
      },
      defaultMistake: 'Compare the prizes: a pawn is worth 1 and a rook is worth 5. Click the bishop on c1, then capture the rook on h6.',
      explanation: 'Both pieces are free, so take the more valuable one: the rook is worth 5 points and the pawn 1.',
    },
  ],
};

const OPENING_PRINCIPLES = {
  key: 'opening-principles',
  title: 'Opening Principles',
  motif: 'Opening Principles',
  subtitle: 'The first moves shape the whole game. Follow a few simple rules and you will start well every time.',
  tip: 'Take the centre, develop knights and bishops, castle early, and do not bring the queen out too soon.',
  teach: [
    {
      icon: '🎯',
      title: 'Fight for the centre',
      body:
        'The four middle squares, d4, e4, d5 and e5, are called the centre. A piece in the centre reaches more squares and can swing to either side of the board.\nThat is why most games begin with a centre pawn jumping two squares: e4 or d4. These pawns also open paths for your bishops and your queen.',
      terms: [{ term: 'Centre', meaning: 'The four middle squares: d4, e4, d5 and e5' }],
      board: startWith({ e2: null, e4: 'wP', d2: null, d4: 'wP' }),
      highlight: ['d4', 'e4', 'd5', 'e5'],
      note: 'White’s pawns on e4 and d4 claim the centre.',
    },
    {
      icon: '🚀',
      title: 'Develop your pieces',
      body:
        'At the start your knights and bishops are stuck behind the pawns. Developing means bringing them out to active squares where they watch the centre. Move your knights and bishops before anything else.\nEvery move is a tempo, a unit of time. Do not waste tempo: avoid moving the same piece twice in the opening, avoid pointless pawn moves on the edge, and keep your queen at home for now, because smaller pieces can chase her around and gain tempo.',
      terms: [
        { term: 'Development', meaning: 'Bringing knights and bishops off the back rank to active squares' },
        { term: 'Tempo', meaning: 'One move seen as a unit of time: wasting tempo lets your opponent catch up' },
      ],
      board: startWith({ e2: null, e4: 'wP', g1: null, f3: 'wN', f1: null, c4: 'wB', e7: null, e5: 'bP', b8: null, c6: 'bN', f8: null, c5: 'bB' }),
      highlight: ['f3', 'c4', 'c6', 'c5'],
      note: 'Both sides have developed a knight and a bishop towards the centre.',
    },
    {
      icon: '🏰',
      title: 'Castle early',
      body:
        'The king is not safe in the middle of the board. Castle early, usually within the first ten moves: it tucks the king behind a wall of pawns and brings a rook towards the centre.\nCastling needs the squares between the king and the rook to be empty, so develop the knight and the bishop on that side first. Then castle!',
      board: startWith({ e2: null, e4: 'wP', g1: null, f3: 'wN', f1: null, c4: 'wB' }),
      highlight: ['f1', 'g1'],
      note: 'The knight and the bishop have left, so f1 and g1 are empty: White may castle kingside now.',
    },
  ],
  vocabulary: [
    { target: 'Opening', translation: 'The first phase of the game, roughly the first ten moves' },
    { target: 'Centre', translation: 'The four middle squares: d4, e4, d5 and e5' },
    { target: 'Development', translation: 'Bringing knights and bishops out to active squares' },
    { target: 'Tempo', translation: 'One move seen as a unit of time: do not waste it' },
    { target: 'King safety', translation: 'Keeping the king protected, usually by castling early' },
  ],
  quiz: [
    {
      type: 'multiple-choice',
      prompt: 'Which of these is the best way to start the game?',
      sourcePhrase: 'The first move',
      options: [
        'Move a centre pawn two squares, like e4 or d4',
        'Move a pawn on the edge, like a4 or h4',
        'Bring the queen out as fast as possible',
      ],
      answer: 'Move a centre pawn two squares, like e4 or d4',
      explanation: 'A centre pawn claims the middle of the board and opens paths for your bishops and queen. An edge pawn does little, and an early queen just gets chased around.',
    },
    {
      type: 'multiple-choice',
      prompt: 'Which of these is a bad opening habit?',
      sourcePhrase: 'Opening habits',
      options: [
        'Moving the same piece again and again',
        'Developing a knight towards the centre',
        'Castling early to protect the king',
      ],
      answer: 'Moving the same piece again and again',
      explanation: 'Every extra move with a piece that has already moved is a move you did not use to bring a new piece into the game. Try to develop a new piece each move.',
    },
    {
      type: 'chess-board',
      prompt: 'Both sides have developed a knight and a bishop, but your knight on b1 is still asleep. Develop it to c3, where it helps control the centre.',
      motif: 'Development',
      conceptSummary: 'Bring a new piece into the game with every opening move, starting with knights and bishops.',
      board: startWith({ e2: null, e4: 'wP', g1: null, f3: 'wN', f1: null, c4: 'wB', e7: null, e5: 'bP', b8: null, c6: 'bN', f8: null, c5: 'bB' }),
      from: 'b1',
      to: 'c3',
      bestMoveNotation: 'Nc3',
      successCoach: 'Nc3! Another piece enters the game and eyes the centre. Knights belong near the middle, where they reach the most squares.',
      mistakeHints: {
        'b1-a3': 'A knight on the edge covers only a few squares: “a knight on the rim is dim”. Aim for the centre: c3.',
        'f3-g5': 'That moves the same knight a second time while the b1 knight is still asleep. Develop a new piece instead.',
      },
      defaultMistake: 'Wake the sleeping knight: click the knight on b1, then click c3, a square near the centre.',
      explanation: 'Developing the second knight with Nc3 brings one more piece into the game and eyes the centre.',
    },
    {
      type: 'chess-board',
      prompt: 'Your knights and bishop are out, and the squares between your king and your h1 rook are empty. Time to castle kingside!',
      motif: 'Castling Early',
      conceptSummary: 'Castle early to tuck the king away safely and bring a rook towards the centre.',
      board: startWith({
        e2: null, e4: 'wP', b1: null, c3: 'wN', g1: null, f3: 'wN', f1: null, c4: 'wB',
        e7: null, e5: 'bP', b8: null, c6: 'bN', g8: null, f6: 'bN', f8: null, c5: 'bB',
      }),
      from: 'e1',
      to: 'g1',
      effects: { move: [['h1', 'f1']] },
      bestMoveNotation: 'O-O',
      successCoach: 'Castled! Your king is safe behind his pawns and the rook has joined the centre. A model opening: centre pawn, knights and bishop out, king castled.',
      mistakeHints: {
        'e1-e2': 'The king is safest in the corner, not wandering in the middle. Castle instead: click the king, then g1.',
        'd2-d3': 'A useful pawn move, but the king is still in the middle. Castle first: click the king, then g1.',
      },
      defaultMistake: 'Click your king on e1, then click g1. The rook on h1 hops to f1 by itself.',
      explanation: 'Kingside castling: king e1 to g1, rook h1 to f1.',
    },
  ],
};

const ATTACK_AND_DEFEND = {
  key: 'attack-and-defend',
  title: 'Attackers & Defenders',
  motif: 'Attack and Defence',
  subtitle: 'Every piece is attacked, defended, both or neither. Learn to count before you capture.',
  tip: 'Count the attackers and the defenders before you capture. A piece that is attacked and not defended is a free gift.',
  teach: [
    {
      icon: '🗡️',
      title: 'Attacked, defended, hanging',
      body:
        'A piece is attacked when an enemy piece could capture it on the next move. A piece is defended (or protected) when a friendly piece could recapture on its square.\nA piece that is attacked and has no defender is called hanging: it can be captured for free!\nIn the picture the white bishop attacks the black knight on c6, but the pawn on b7 defends the knight, so it is not hanging. The bishop itself is not attacked by anything.',
      terms: [
        { term: 'Attacked', meaning: 'An enemy piece could capture it on the next move' },
        { term: 'Defended', meaning: 'A friendly piece could recapture if it were captured' },
        { term: 'Hanging piece', meaning: 'A piece that is attacked and not defended, so it can be captured for free' },
      ],
      board: { b5: 'wB', c6: 'bN', b7: 'bP', e1: 'wK', e8: 'bK' },
      highlight: ['b5', 'c6', 'b7'],
      note: 'The knight on c6 is attacked by the bishop and defended by the pawn on b7.',
    },
    {
      icon: '🔢',
      title: 'Count before you capture',
      body:
        'Before you capture on a square, count the attackers and the defenders. If you attack it more times than it is defended, you can start capturing and come out ahead.\nHere the black pawn on e5 is attacked twice, by the knight on f3 and by the rook on e1, but defended only once, by the knight on c6. So White wins a pawn: Nxe5 Nxe5 Rxe5. Capture first with your cheapest piece, and recapture when they capture back.',
      terms: [{ term: 'Recapture', meaning: 'Capturing back on the same square right after a capture' }],
      board: { e5: 'bP', c6: 'bN', f3: 'wN', e1: 'wR', g1: 'wK', g8: 'bK' },
      highlight: ['e5', 'f3', 'e1', 'c6'],
      note: 'Two attackers (the knight on f3 and the rook on e1) against one defender (the knight on c6).',
    },
    {
      icon: '🛡️',
      title: 'Keeping your own pieces safe',
      body:
        'Do the same count for your own pieces. When one of them is attacked and not defended, you have three ways to save it:',
      bullets: [
        'Move it to a safe square.',
        'Defend it, so you can recapture. A pawn is the best defender, because nobody wants to capture with a big piece and lose it to a pawn.',
        'Capture the attacker, or block its path.',
      ],
      board: { c4: 'wN', b3: 'wP', f7: 'bB', g1: 'wK', e8: 'bK' },
      highlight: ['c4', 'b3'],
      note: 'The bishop attacks the knight on c4, but the pawn on b3 defends it.',
    },
  ],
  vocabulary: [
    { target: 'Attacked', translation: 'An enemy piece could capture it on the next move' },
    { target: 'Defended', translation: 'A friendly piece could recapture on its square' },
    { target: 'Hanging piece', translation: 'Attacked and not defended: free for the taking' },
    { target: 'Recapture', translation: 'Capturing back on the same square right after a capture' },
    { target: 'Attackers vs defenders', translation: 'Count both before capturing: more attackers than defenders wins material' },
  ],
  quiz: [
    {
      type: 'chess-board',
      prompt: 'Your rook attacks two black pieces: the knight on d7 and the bishop on g4. One of them is hanging. Capture the hanging piece!',
      motif: 'Hanging Pieces',
      conceptSummary: 'A piece that is attacked and not defended is hanging: capture it for free.',
      board: { g1: 'wK', d4: 'wR', d7: 'bN', g4: 'bB', e8: 'bK' },
      from: 'd4',
      to: 'g4',
      bestMoveNotation: 'Rxg4',
      successCoach: 'Rxg4! The bishop had no defender, so it was a free piece. The knight on d7 is defended by the king and by the bishop, so capturing it would have lost your rook.',
      mistakeHints: {
        'd4-d7': 'The knight on d7 is defended by the king and by the bishop on g4. After Rxd7 they recapture and you lose a rook for a knight.',
      },
      defaultMistake: 'Check who defends each piece. The bishop on g4 has no defender, so it is hanging. Click the rook, then click g4.',
      explanation: 'The bishop on g4 is attacked and undefended: capture it for free with Rxg4.',
    },
    {
      type: 'multiple-choice',
      prompt: 'An enemy pawn is attacked twice by your pieces and defended only once. Should you start capturing?',
      sourcePhrase: 'Attackers vs defenders',
      options: [
        'Yes: two attackers beat one defender',
        'No: never capture a defended piece',
        'No: wait until it has two defenders',
      ],
      answer: 'Yes: two attackers beat one defender',
      explanation: 'With more attackers than defenders you capture, they recapture once, and you capture again: you win the pawn. Start with your cheapest attacker.',
    },
    {
      type: 'multiple-choice',
      prompt: 'What is a “hanging” piece?',
      sourcePhrase: 'Hanging piece',
      options: [
        'A piece that is attacked and has no defender',
        'A piece that has already been captured',
        'A piece that is stuck on the edge of the board',
      ],
      answer: 'A piece that is attacked and has no defender',
      explanation: 'A hanging piece is attacked but not defended, so the enemy can capture it for free.',
    },
    {
      type: 'chess-board',
      prompt: 'Your knight on e4 is attacked by the black bishop on b7, and nothing defends it. Defend it with a pawn: which pawn move protects the knight?',
      motif: 'Defending Pieces',
      conceptSummary: 'A piece is safe when it is defended: if it is captured, you can capture back.',
      board: { g1: 'wK', e4: 'wN', d2: 'wP', b7: 'bB', e8: 'bK' },
      from: 'd2',
      to: 'd3',
      bestMoveNotation: 'd3',
      successCoach: 'd3! A pawn on d3 guards e4, so if the bishop captures the knight you recapture with the pawn. The attacked knight is now defended.',
      mistakeHints: {
        'd2-d4': 'A pawn on d4 guards c5 and e5, not e4. A pawn defends the squares diagonally in front of it, so it must stand on d3 to guard e4.',
        'e4-g5': 'The knight escapes, but this task is about defending it. Use the d-pawn: d2 to d3.',
      },
      defaultMistake: 'A pawn defends the squares diagonally in front of it. Click the pawn on d2, then click d3: from there it guards the knight on e4.',
      explanation: 'The pawn move d3 defends the knight on e4: if Bxe4, then dxe4.',
    },
  ],
};

export const CHESS_FOUNDATIONS = Object.freeze([
  THE_BOARD,
  ROOK_AND_BISHOP,
  QUEEN_AND_KING,
  KNIGHT_AND_PAWN,
  CHECK_AND_CHECKMATE,
  SPECIAL_MOVES,
  STALEMATE_AND_DRAWS,
  READING_NOTATION,
  PIECE_VALUES,
  OPENING_PRINCIPLES,
  ATTACK_AND_DEFEND,
]);

/**
 * Legacy levels in teaching order, after the foundations:
 * basic tactics -> mating patterns -> openings -> strategy -> endgames -> combinations -> famous games (80 last).
 */
export const CHESS_LEVEL_ORDER = Object.freeze([
  // First lessons and the basic tactics
  1, 2, 3, 4, 5, 33, 6, 22, 7, 9, 10, 31, 32, 34, 35,
  // Outposts, passed pawns and pawn chains, used by several later lessons
  15,
  // Mating patterns
  8, 11, 12, 26, 27, 28, 29, 30, 23, 58, 59, 60, 61, 62, 63,
  // Openings
  13, 14, 41, 42, 43, 44,
  // Strategy and positional play
  24, 48, 49, 50, 51, 37, 52, 38, 56, 53, 54, 39, 55,
  // Endgames
  16, 66, 65, 17, 36, 70, 67, 68, 69, 71, 72, 73, 74, 75, 18,
  // Combinations and famous games
  19, 20, 40, 76, 77, 79, 78, 80,
]);

export const CHESS_DROPPED_LEVELS = Object.freeze({
  21: 'duplicate of legacy level 10 because both teach the in-between check (zwischenzug) after Black captures on d4 expecting a recapture',
  25: 'duplicate of legacy level 78 because both replay the Kasparov–Topalov 1999 rook-sacrifice combination',
  45: 'duplicate of legacy level 31 because both teach the clearance sacrifice that vacates a key square or line',
  46: 'duplicate of legacy level 32 because both teach the Novotny interference that blocks a defender’s line',
  47: 'withdrawn, not a duplicate: its trapped-queen puzzle needs a rook move that is geometrically impossible and was not repaired in time',
  57: 'duplicate of legacy level 29 because both teach Damiano’s mate with the Rh8+ attraction',
  64: 'withdrawn, not a duplicate: its Blind Swine mate needs a rook to jump over its own rook and was not repaired in time',
});
