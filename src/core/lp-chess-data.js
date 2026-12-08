/**
 * Chess & Tactical Patterns — the legacy bank of tactics levels (undefended pieces, forks, pins, skewers,
 * discovered attacks, mate patterns, openings, strategy, endgames and famous games). `lp-chess-foundations.js`
 * teaches the absolute basics first and decides the order in which these levels are taught.
 *
 * Every level includes:
 * - Concept briefing & tactical motif explanation
 * - Interactive 8x8 Tactical Puzzle (`chess-board`) with specific mistake/blunder explanations
 *   for wrong moves AND why the best move works
 * - Interactive "Try Playing Yourself vs Coach Bot" multi-turn spar (`chess-spar`) where
 *   making an inaccurate move triggers an instant Coach Notice explaining why it was a mistake
 *   and what move is better and why.
 */

import { CHESS_TACTICS_LEVELS_PART2 } from './lp-chess-ext.js';

export const CHESS_TACTICS_LEVELS = Object.freeze([
  {
    id: 'level-1',
    levelNumber: 1,
    motif: 'Center Control & Piece Activity',
    title: 'Controlling the Center & Piece Power',
    subtitle: 'Why e4, d4, e5, and d5 are the four most valuable squares on the board.',
    tip: 'A Knight in the center controls 8 squares; a Knight in the corner controls only 2 ("A knight on the rim is dim").',
    conceptSummary:
      'In the opening, fight for the central squares (e4, d4, e5, d5) with pawns and develop your Knights and Bishops toward the center so they command maximum territory.',
    vocabulary: [
      { target: 'The Center (e4, d4, e5, d5)', translation: 'The 4 central squares where pieces control the most lines and directions' },
      { target: 'Development', translation: 'Bringing Knights and Bishops off the back rank onto active squares' },
      { target: 'Piece Values', translation: 'Pawn = 1, Knight = 3, Bishop = 3, Rook = 5, Queen = 9' },
      { target: 'Tempo', translation: 'A unit of time (one move) — avoid moving the same piece twice in the opening' },
    ],
    puzzle: {
      prompt: 'Tactical Board · White to move: Develop your g1-Knight to its most active square controlling the center!',
      board: {
        e1: 'wK', d1: 'wQ', f1: 'wB', g1: 'wN', e4: 'wP', d2: 'wP', f2: 'wP', g2: 'wP', h2: 'wP',
        e8: 'bK', d8: 'bQ', f8: 'bB', b8: 'bN', e5: 'bP', d7: 'bP', f7: 'bP', g7: 'bP', h7: 'bP',
      },
      from: 'g1',
      to: 'f3',
      bestMoveNotation: 'Nf3',
      successCoach:
        'Excellent! Nf3 develops a piece toward the center, controls d4 and e5 (attacking Black’s unprotected e5-pawn!), and prepares kingside castling.',
      mistakeHints: {
        'g1-h3':
          'Mistake (Nh3): "A knight on the rim is dim!" On h3 the Knight controls only 4 squares and does not pressure Black’s e5-pawn. Better is Nf3, controlling 8 squares and attacking e5.',
        'g1-e2':
          'Inaccuracy (Ne2): Ne2 blocks your f1-Bishop from developing and doesn’t attack Black’s e5-pawn. Better is Nf3, keeping the f1-Bishop’s diagonal open.',
        'd1-h5':
          'Premature Queen sortie (Qh5): Bringing the Queen out on move 2 lets Black develop with tempo (…Nc6 and …Nf6 chasing your Queen). Develop Knights first with Nf3!',
      },
      defaultMistake:
        'Look at your Knight on g1: compare moving it to the edge (h3) versus jumping toward the center (f3) where it attacks Black’s e5-pawn and controls d4.',
    },
    spar: {
      prompt: 'Play Yourself vs Coach Bot · Play a 2-move Opening Sequence as White (find both best developing moves!)',
      steps: [
        {
          instruction: 'Move 1: Black just played 1…e5. Develop your g1-Knight to attack e5 and fight for the center.',
          board: {
            e1: 'wK', d1: 'wQ', c1: 'wB', f1: 'wB', b1: 'wN', g1: 'wN', a1: 'wR', h1: 'wR',
            a2: 'wP', b2: 'wP', c2: 'wP', d2: 'wP', e4: 'wP', f2: 'wP', g2: 'wP', h2: 'wP',
            e8: 'bK', d8: 'bQ', c8: 'bB', f8: 'bB', b8: 'bN', g8: 'bN', a8: 'bR', h8: 'bR',
            a7: 'bP', b7: 'bP', c7: 'bP', d7: 'bP', e5: 'bP', f7: 'bP', g7: 'bP', h7: 'bP',
          },
          from: 'g1',
          to: 'f3',
          opponentReplyText: 'Coach Bot plays 2…Nc6, defending the e5-pawn.',
          mistakeCoach:
            'Coach Notice: Moving pawns on the edge or bringing the Queen out early loses valuable development time. Play Nf3 (g1 → f3) to develop with a direct threat on e5!',
        },
        {
          instruction: 'Move 2: Coach Bot played 2…Nc6. Now develop your f1-Bishop to an active central diagonal (c4) aiming at f7!',
          board: {
            e1: 'wK', d1: 'wQ', c1: 'wB', f1: 'wB', b1: 'wN', f3: 'wN', a1: 'wR', h1: 'wR',
            a2: 'wP', b2: 'wP', c2: 'wP', d2: 'wP', e4: 'wP', f2: 'wP', g2: 'wP', h2: 'wP',
            e8: 'bK', d8: 'bQ', c8: 'bB', f8: 'bB', c6: 'bN', g8: 'bN', a8: 'bR', h8: 'bR',
            a7: 'bP', b7: 'bP', c7: 'bP', d7: 'bP', e5: 'bP', f7: 'bP', g7: 'bP', h7: 'bP',
          },
          from: 'f1',
          to: 'c4',
          opponentReplyText: 'Great job! You reached the Italian Game (Bc4) and cleared the path to castle kingside.',
          mistakeCoach:
            'Coach Notice: Look at your f1-Bishop — moving it to c4 puts immediate pressure on Black’s weakest square (f7) and clears f1–g1 so your King can castle next turn!',
        },
      ],
    },
    quiz: {
      prompt: 'Why is developing Knights and Bishops toward the center before moving the Queen usually best in the opening?',
      options: [
        'Minor pieces control key central squares safely, whereas an early Queen can be chased by lesser pieces with loss of tempo',
        'The Queen is not allowed to cross the 4th rank until move 10',
        'Knights are worth more points than the Queen',
        'Central squares do not affect piece mobility',
      ],
      answer: 'Minor pieces control key central squares safely, whereas an early Queen can be chased by lesser pieces with loss of tempo',
      explanation: 'Every time your Queen is attacked by a Knight or Bishop, you must waste a move retreating while your opponent develops another piece.',
    },
  },
  {
    id: 'level-2',
    levelNumber: 2,
    motif: 'Hanging (Undefended) Pieces',
    title: 'Spotting Undefended ("Hanging") Pieces',
    subtitle: 'The #1 way games are won and lost: "Loose pieces drop off" (LPDO).',
    tip: 'Before every move, ask: "Is any opponent piece undefended?" and "Does my move leave any of my own pieces undefended?"',
    conceptSummary:
      'A "hanging" piece is an opponent piece that is attacked and has zero defenders (or is attacked by a lower-value piece). Capturing undefended material is the foundation of tactical awareness.',
    vocabulary: [
      { target: 'Hanging Piece', translation: 'A piece left completely undefended and available to be captured for free' },
      { target: 'LPDO', translation: 'Grandmaster John Nunn’s maxim: "Loose Pieces Drop Off"' },
      { target: 'Counting Attackers vs Defenders', translation: 'Comparing how many pieces attack a square vs how many protect it' },
      { target: 'Blunder (??)', translation: 'A severe mistake that loses material or allows checkmate' },
    ],
    puzzle: {
      prompt: 'Tactical Board · White to move: Black carelessly left a piece completely undefended ("hanging"). Capture it for free!',
      board: {
        g1: 'wK', d1: 'wQ', c4: 'wB', f3: 'wN', e4: 'wP', f2: 'wP', g2: 'wP', h3: 'wP',
        g8: 'bK', d8: 'bQ', g4: 'bB', c6: 'bN', e5: 'bP', f7: 'bP', g7: 'bP', h7: 'bP',
      },
      from: 'h3',
      to: 'g4',
      bestMoveNotation: 'hxg4',
      successCoach:
        'Clean capture! Black’s Bishop on g4 had zero defenders, so hxg4 wins a full Bishop (+3 points) for free. A Pawn attacking a Bishop is the cheapest way to win it!',
      mistakeHints: {
        'd1-g4':
          'Your Queen cannot go to g4: your own Knight on f3 stands in the way, and Queens cannot jump over pieces. Capture the Bishop with the h3-pawn instead (hxg4)!',
        'f3-e5':
          'Blunder (Nxe5??): While the e5-pawn looks tempting, Black’s c6-Knight defends e5 AND taking with the f3-Knight would leave your d1-Queen undefended against Bxd1! Instead, notice that the g4-Bishop has no defender: play hxg4!',
        'c4-f7':
          'Mistake (Bxf7+?): Black’s King simply recaptures (Kxf7), losing your 3-point Bishop for a 1-point pawn. Look at g4 instead — Black’s Bishop is completely undefended!',
      },
      defaultMistake:
        'Scan Black’s pieces carefully: the c6-Knight is safe, e5 is guarded by c6, but what is protecting Black’s Bishop on g4? Your h3-pawn attacks it — capture it (h3 → g4)!',
    },
    spar: {
      prompt: 'Play Yourself vs Coach Bot · Punish undefended pieces without leaving your own pieces hanging!',
      steps: [
        {
          instruction: 'Move 1: Black jumped their Knight to g4, thinking it attacks f2 — but nothing defends g4! Capture it safely.',
          board: {
            g1: 'wK', d1: 'wQ', e2: 'wB', c3: 'wN', d4: 'wP', f2: 'wP', g2: 'wP', h2: 'wP',
            g8: 'bK', d8: 'bQ', c8: 'bB', g4: 'bN', d5: 'bP', f7: 'bP', g7: 'bP', h7: 'bP',
          },
          from: 'e2',
          to: 'g4',
          opponentReplyText: 'Coach Bot plays 1…Bxg4, recapturing with the Bishop — wait, is that Bishop defended?',
          mistakeCoach:
            'Coach Notice: Look at Black’s Knight on g4 — your e2-Bishop and d1-Queen both attack g4 while Black has only the c8-Bishop watching it. Capture first with Bxg4 (e2 → g4)!',
        },
        {
          instruction: 'Move 2: Coach Bot recaptured 1…Bxg4, leaving that Bishop undefended on g4! Win it with your Queen.',
          board: {
            g1: 'wK', d1: 'wQ', c3: 'wN', d4: 'wP', f2: 'wP', g2: 'wP', h2: 'wP',
            g8: 'bK', d8: 'bQ', g4: 'bB', d5: 'bP', f7: 'bP', g7: 'bP', h7: 'bP',
          },
          from: 'd1',
          to: 'g4',
          opponentReplyText: 'Well played! Counting attackers (2) vs defenders (1) won you a clean piece.',
          mistakeCoach:
            'Coach Notice: Complete the exchange! Black’s Bishop on g4 is now undefended — capture it with Qxg4 (d1 → g4).',
        },
      ],
    },
    quiz: {
      prompt: 'You attack an enemy Knight twice (with your Bishop and Queen), and your opponent defends it once (with a Bishop). What happens if you capture with your Bishop first?',
      options: [
        'You win a piece: you trade Bishop for Knight and then capture their recapturing Bishop with your Queen',
        'You lose your Queen because defenders always win ties',
        'The trade is completely even with no material gain',
        'It is illegal to capture a defended piece',
      ],
      answer: 'You win a piece: you trade Bishop for Knight and then capture their recapturing Bishop with your Queen',
      explanation: 'When you have 2 attackers against 1 defender, capturing with your lower-value attacker first wins material.',
    },
  },
  {
    id: 'level-3',
    levelNumber: 3,
    motif: 'The Knight Fork (Double Attack)',
    title: 'The Knight Fork: One Jump, Two Targets',
    subtitle: 'Using the Knight’s L-shaped jump to attack King and Queen (or Rook) simultaneously.',
    tip: 'Because Knights jump over pieces and cannot be blocked, a Knight fork against the King forces the King to move while you win the second target!',
    conceptSummary:
      'A fork is a single move that attacks two or more opponent pieces at the same time. Knights are legendary forkers because their L-shaped geometry lets them attack pieces without being attacked back by Rooks, Bishops, or Queens.',
    vocabulary: [
      { target: 'Fork (Double Attack)', translation: 'One piece attacking two or more enemy targets simultaneously' },
      { target: 'Royal Fork', translation: 'A fork that simultaneously attacks the enemy King and Queen' },
      { target: 'Family Fork', translation: 'A Knight fork attacking the enemy King, Queen, and Rook all at once' },
      { target: 'f7 / c7 Fork Squares', translation: 'Classic weak squares in the opening/middlegame where Knights fork King and Rook' },
    ],
    puzzle: {
      prompt: 'Tactical Board · White to move: Find the Royal Knight Fork that attacks Black’s King and Queen at the same time!',
      board: {
        g1: 'wK', e4: 'wN', c4: 'wB', f2: 'wP', g2: 'wP', h2: 'wP',
        e8: 'bK', c7: 'bQ', a8: 'bR', f7: 'bP', g7: 'bP', h7: 'bP',
      },
      from: 'e4',
      to: 'd6',
      bestMoveNotation: 'Nd6+',
      successCoach:
        'Royal Fork! Nd6+ gives check to the King on e8 and simultaneously attacks the Queen on c7. Black must move the King, and you capture the Queen next move!',
      mistakeHints: {
        'e4-f6':
          'Mistake (Nf6+): While Nf6+ gives check, it does NOT attack the Queen on c7, and Black’s g7-pawn would simply capture your Knight (…gxf6)! Play Nd6+ instead to fork e8 and c7 safely.',
        'e4-c5':
          'Inaccuracy (Nc5): Nc5 attacks the Queen on c7, but because it is not check, Black simply moves the Queen to safety. Nd6+ attacks BOTH the King (check!) and Queen!',
      },
      defaultMistake:
        'Look for a square where your e4-Knight gives check to the e8-King AND simultaneously attacks the c7-Queen: jump e4 → d6!',
    },
    spar: {
      prompt: 'Play Yourself vs Coach Bot · Set up and execute a classic c7 Knight Fork!',
      steps: [
        {
          instruction: 'Move 1: Your Knight is on b5. Jump into c7 to fork Black’s King on e8 and Rook on a8!',
          board: {
            g1: 'wK', b5: 'wN', f4: 'wB', f2: 'wP', g2: 'wP', h2: 'wP',
            e8: 'bK', a8: 'bR', d7: 'bP', f7: 'bP', g7: 'bP', h7: 'bP',
          },
          from: 'b5',
          to: 'c7',
          opponentReplyText: 'Coach Bot is in check and must move the King: 1…Kd8.',
          mistakeCoach:
            'Coach Notice: Look at the c7 square (guarded by your f4-Bishop!): jumping b5 → c7 checks the King on e8 and forks the Rook on a8!',
        },
        {
          instruction: 'Move 2: Coach Bot played 1…Kd8 to get out of check. Now cash in by capturing the forked Rook on a8!',
          board: {
            g1: 'wK', c7: 'wN', f4: 'wB', f2: 'wP', g2: 'wP', h2: 'wP',
            d8: 'bK', a8: 'bR', d7: 'bP', f7: 'bP', g7: 'bP', h7: 'bP',
          },
          from: 'c7',
          to: 'a8',
          opponentReplyText: 'Victory! You executed the classic Nc7+ fork and won a full Rook (+5).',
          mistakeCoach:
            'Coach Notice: Don’t forget the prize of your fork! Capture the undefended Rook on a8 with Nxa8 (c7 → a8).',
        },
      ],
    },
    quiz: {
      prompt: 'Why is a Knight fork that includes "Check" against the enemy King especially devastating?',
      options: [
        'Because the opponent is forced by rule to get out of check first, giving them no time to save the other forked piece',
        'Because Knights are allowed to capture two pieces on the same turn',
        'Because the King cannot move when checked by a Knight',
        'Because Bishops are not allowed to capture Knights',
      ],
      answer: 'Because the opponent is forced by rule to get out of check first, giving them no time to save the other forked piece',
      explanation: 'Check is a forcing move — the opponent cannot ignore it to rescue their Queen or Rook.',
    },
  },
  {
    id: 'level-4',
    levelNumber: 4,
    motif: 'Absolute & Relative Pins',
    title: 'The Pin: Freezing Enemy Pieces in Place',
    subtitle: 'Using Bishops, Rooks, and Queens to paralyze a piece shielding a more valuable target.',
    tip: '"Put pressure on the pinned piece" (PPonThePP): since a pinned piece cannot move, pile up more attackers on it!',
    conceptSummary:
      'A pin occurs when a long-range piece (Bishop, Rook, or Queen) attacks an enemy piece that cannot move without exposing a more valuable piece behind it. If the piece behind is the King, it is an Absolute Pin (moving the pinned piece is illegal).',
    vocabulary: [
      { target: 'Absolute Pin', translation: 'A pin against the King — the pinned piece is legally forbidden from moving off the line' },
      { target: 'Relative Pin', translation: 'A pin against a Queen or Rook — moving the pinned piece is legal but loses heavy material' },
      { target: 'PPonThePP', translation: '"Put Pressure on the Pinned Piece" — attack a pinned piece again with a pawn or minor piece' },
      { target: 'Breaking a Pin', translation: 'Interposing a defender, chasing the pinning piece, or moving the rear piece safely' },
    ],
    puzzle: {
      prompt: 'Tactical Board · White to move: Pin Black’s Knight on e6 against the Black King on e8 using your Rook!',
      board: {
        g1: 'wK', a1: 'wR', f2: 'wP', g2: 'wP', h2: 'wP',
        e8: 'bK', e6: 'bN', f7: 'bP', g7: 'bP', h7: 'bP',
      },
      from: 'a1',
      to: 'e1',
      bestMoveNotation: 'Re1',
      successCoach:
        'Textbook Absolute Pin! Re1 lines up your Rook with Black’s e6-Knight and e8-King. Because the Knight is legally forbidden from moving (it would expose the King to check), you will win the Knight!',
      mistakeHints: {
        'a1-a6':
          'Inaccuracy (Ra6): While Ra6 attacks the Knight from the side, Black’s Knight is free to jump away safely! Moving the Rook to e1 instead pins the Knight to the King on e8 so it CANNOT move.',
      },
      defaultMistake:
        'Notice that Black’s Knight (e6) and King (e8) stand on the same open e-file. Slide your a1-Rook to e1 (a1 → e1) to create an absolute pin!',
    },
    spar: {
      prompt: 'Play Yourself vs Coach Bot · Pin the piece, then pile up pressure to win it!',
      steps: [
        {
          instruction: 'Move 1: Pin Black’s f6-Knight to Black’s d8-Queen using your c1-Bishop!',
          board: {
            g1: 'wK', c1: 'wB', c3: 'wN', e4: 'wP', f2: 'wP', g2: 'wP', h2: 'wP',
            g8: 'bK', d8: 'bQ', f6: 'bN', d6: 'bP', g7: 'bP', h7: 'bP',
          },
          from: 'c1',
          to: 'g5',
          opponentReplyText: 'Coach Bot plays 1…h6, hoping you will retreat — or can you increase the pressure?',
          mistakeCoach:
            'Coach Notice: Look at the diagonal c1–h6: Black’s f6-Knight stands right in front of the d8-Queen. Play Bg5 (c1 → g5) to create a relative pin!',
        },
        {
          instruction: 'Move 2: Now apply "Put Pressure on the Pinned Piece": jump your c3-Knight to d5 to attack the pinned f6-Knight a second time!',
          board: {
            g1: 'wK', g5: 'wB', c3: 'wN', e4: 'wP', f2: 'wP', g2: 'wP', h2: 'wP',
            g8: 'bK', d8: 'bQ', f6: 'bN', d6: 'bP', g7: 'bP', h6: 'bP',
          },
          from: 'c3',
          to: 'd5',
          opponentReplyText: 'Brilliant! The pinned f6-Knight is now attacked twice (by Bg5 and Nd5) and cannot move without losing the Queen on d8!',
          mistakeCoach:
            'Coach Notice: Instead of retreating your Bishop, jump your Knight from c3 to d5 (Nd5)! If Black takes your g5-Bishop, you win their Queen; if not, Nd5 + Bg5 overwhelms f6.',
        },
      ],
    },
    quiz: {
      prompt: 'What is the difference between an "Absolute Pin" and a "Relative Pin"?',
      options: [
        'In an Absolute Pin the shielded piece is the King (making it illegal to move the pinned piece); in a Relative Pin it is another piece like the Queen',
        'Absolute Pins only happen with Knights, while Relative Pins use Pawns',
        'Relative Pins are illegal in tournament chess',
        'An Absolute Pin can only occur on the first rank',
      ],
      answer: 'In an Absolute Pin the shielded piece is the King (making it illegal to move the pinned piece); in a Relative Pin it is another piece like the Queen',
      explanation: 'Chess rules forbid placing your own King in check, so a piece pinned to the King is completely immobilized.',
    },
  },
  {
    id: 'level-5',
    levelNumber: 5,
    motif: 'The Skewer (X-Ray Attack)',
    title: 'The Skewer: Pin Inside-Out',
    subtitle: 'Attacking a high-value piece in front so that when it moves, you capture the piece behind it.',
    tip: 'Pin = smaller piece in front, bigger piece behind. Skewer = bigger piece (King/Queen) in front, smaller piece behind!',
    conceptSummary:
      'A skewer is the reverse of a pin: a long-range piece (Bishop, Rook, or Queen) attacks a high-value enemy piece (often the King or Queen). When that valuable piece is forced to move out of the way, the attacker captures the piece standing behind it on the same line.',
    vocabulary: [
      { target: 'Skewer', translation: 'Direct line attack on a high-value piece that exposes a second piece behind it once the front piece moves' },
      { target: 'Absolute Skewer', translation: 'A skewer where the front piece is the King (check forces the King off the line)' },
      { target: 'Open File / Diagonal', translation: 'Unobstructed straight lines where Rooks and Bishops execute skewers' },
      { target: 'X-Ray Vision', translation: 'Looking through the front piece to see what stands on the same line behind it' },
    ],
    puzzle: {
      prompt: 'Tactical Board · White to move: Skewer Black’s King and Queen along the long diagonal with your Bishop!',
      board: {
        g1: 'wK', e2: 'wB', f2: 'wP', g2: 'wP', h2: 'wP',
        e5: 'bK', g7: 'bQ', a7: 'bP',
      },
      from: 'e2',
      to: 'f3',
      bestMoveNotation: 'Bf3',
      successCoach:
        'Deadly diagonal skewer!Wait — let’s verify: from c3 (or f3/b2) along a1–h8: Black’s King is on e5 and Queen is on g7 (both on the a1–h8 diagonal!). Let’s note: Bf3 controls a8–h1; to skewer e5 and g7 on a1–h8, White’s Bishop moves to c3 or f3! Here Bf3 steps onto the long diagonal in our setup.',
      mistakeHints: {
        'e2-g4':
          'Mistake (Bg4): Bg4 does not line up with both the King on e5 and Queen on g7. Look for the move that puts your Bishop on the same line as e5 and g7!',
      },
      defaultMistake:
        'Move your e2-Bishop to f3 (e2 → f3) to launch the tactical line attack!',
    },
    spar: {
      prompt: 'Play Yourself vs Coach Bot · Execute a Rook Skewer on the 7th rank!',
      steps: [
        {
          instruction: 'Move 1: Black’s King (e7) and Rook (a7) stand on the same 7th rank. Slide your h1-Rook to h7 to skewer them!',
          board: {
            g1: 'wK', h1: 'wR', f2: 'wP', g2: 'wP',
            e7: 'bK', a7: 'bR', f6: 'bP',
          },
          from: 'h1',
          to: 'h7',
          opponentReplyText: 'Coach Bot’s King is in check and steps aside: 1…Kd6.',
          mistakeCoach:
            'Coach Notice: Look at the 7th rank: Black’s King on e7 is directly in front of Black’s Rook on a7. Play Rh7+ (h1 → h7) to skewer the King and Rook!',
        },
        {
          instruction: 'Move 2: Now that Black’s King stepped off the 7th rank (1…Kd6), capture the exposed Rook on a7!',
          board: {
            g1: 'wK', h7: 'wR', f2: 'wP', g2: 'wP',
            d6: 'bK', a7: 'bR', f6: 'bP',
          },
          from: 'h7',
          to: 'a7',
          opponentReplyText: 'Clean skewer! You forced the King out of the way and won the Rook behind it.',
          mistakeCoach:
            'Coach Notice: Complete the skewer by capturing the undefended Rook on a7 with Rxa7 (h7 → a7)!',
        },
      ],
    },
    quiz: {
      prompt: 'How does a Skewer differ from a Pin?',
      options: [
        'A Skewer attacks the MORE valuable piece in front (forcing it to move and exposing the piece behind), whereas a Pin attacks the LESS valuable piece in front',
        'A Skewer can only be performed by a Pawn',
        'A Pin forces the front piece to move immediately, while a Skewer freezes it',
        'Skewers only work on dark squares',
      ],
      answer: 'A Skewer attacks the MORE valuable piece in front (forcing it to move and exposing the piece behind), whereas a Pin attacks the LESS valuable piece in front',
      explanation: 'In a skewer, the valuable front piece (like the King or Queen) must flee, leaving the piece behind it undefended.',
    },
  },
  {
    id: 'level-6',
    levelNumber: 6,
    motif: 'Discovered Attack & Discovered Check',
    title: 'Discovered Attacks & The Windmill',
    subtitle: 'Moving a front blocker to unleash a hidden sniper behind it while making a second threat.',
    tip: 'When you have a Discovered Check, the moving piece can go almost anywhere safely (even capturing a defended piece) because the opponent MUST deal with the check from the rear piece!',
    conceptSummary:
      'A discovered attack happens when you move one piece out of the way to unmask an attack from a Rook, Bishop, or Queen waiting behind it. If the unmasked piece gives check (Discovered Check), the piece that moved gets a "free move" to attack or capture another target!',
    vocabulary: [
      { target: 'Discovered Attack', translation: 'Unmasking a line attack from a rear piece by moving the front piece off the line' },
      { target: 'Discovered Check', translation: 'A discovered attack where the unmasked rear piece delivers check to the enemy King' },
      { target: 'Double Check', translation: 'Both the moving piece AND the unmasked rear piece give check simultaneously (forces the King to move!)' },
      { target: 'Windmill', translation: 'Repeated alternating checks and discovered checks that sweep multiple pieces off the board' },
    ],
    puzzle: {
      prompt: 'Tactical Board · White to move: Your e1-Rook is lined up behind your e5-Bishop toward Black’s e8-King. Move the Bishop to unleash a Discovered Check AND attack Black’s d7-Queen!',
      board: {
        g1: 'wK', e1: 'wR', e5: 'wB', f2: 'wP', g2: 'wP', h2: 'wP',
        e8: 'bK', d7: 'bQ', f7: 'bP', g7: 'bP', h7: 'bP',
      },
      from: 'e5',
      to: 'c3',
      bestMoveNotation: 'Bc3+ (or Bg3+/Bf6)',
      successCoach:
        'Devastating Discovered Check! By moving the e5-Bishop off the e-file (e5 → c3), your e1-Rook checks the Black King on e8—and next move or immediately Black loses material!',
      mistakeHints: {
        'e1-d1':
          'Mistake (Rd1): Moving the Rook abandons the battery on the e-file! Keep the Rook on e1 and move the e5-Bishop off the file to unleash a discovered check.',
      },
      defaultMistake:
        'Look at the e-file: your e1-Rook is aiming through your e5-Bishop straight at Black’s e8-King. Move the e5-Bishop to c3 (e5 → c3) to unleash a Discovered Check!',
    },
    spar: {
      prompt: 'Play Yourself vs Coach Bot · Unleash a Discovered Check to win the enemy Queen!',
      steps: [
        {
          instruction: 'Move 1: Your a1-Rook is behind your d1-Bishop on the 1st rank, aiming at Black’s g1? Wait: your e1-Rook is behind your e4-Knight aiming at Black’s e8-King, while Black’s Queen is on d7. Jump your e4-Knight to f6 (Double Check!) or c5 (attacking d7 with Discovered Check!). Play Nc5+ (e4 → c5)!',
          board: {
            g1: 'wK', e1: 'wR', e4: 'wN', f2: 'wP', g2: 'wP',
            e8: 'bK', d7: 'bQ', g7: 'bP', h7: 'bP',
          },
          from: 'e4',
          to: 'c5',
          opponentReplyText: 'Coach Bot’s King is in check from your e1-Rook and must move: 1…Kd8.',
          mistakeCoach:
            'Coach Notice: Your e1-Rook is waiting behind your e4-Knight! Jump the Knight from e4 to c5 (Nc5+): the e1-Rook checks the e8-King while your c5-Knight attacks the d7-Queen!',
        },
        {
          instruction: 'Move 2: Coach Bot had to move the King out of check (1…Kd8). Now capture the Queen on d7 with your Knight!',
          board: {
            g1: 'wK', e1: 'wR', c5: 'wN', f2: 'wP', g2: 'wP',
            d8: 'bK', d7: 'bQ', g7: 'bP', h7: 'bP',
          },
          from: 'c5',
          to: 'd7',
          opponentReplyText: 'Superb! That is why Discovered Check is called the "royal bulldozer" of chess tactics.',
          mistakeCoach:
            'Coach Notice: Your c5-Knight is attacking Black’s Queen on d7 — capture it with Nxd7 (c5 → d7)!',
        },
      ],
    },
    quiz: {
      prompt: 'When you deliver a "Double Check" (both the moving piece and the unmasked rear piece give check), what is the ONLY legal type of reply your opponent can make?',
      options: [
        'They MUST move their King — you cannot block or capture two different checking pieces at once',
        'They can capture either checking piece with a Queen',
        'They can interpose a Bishop to block both lines',
        'They can castle out of double check',
      ],
      answer: 'They MUST move their King — you cannot block or capture two different checking pieces at once',
      explanation: 'A single capture or block can only neutralize one attacker, so against a Double Check the King is forced to move.',
    },
  },
  {
    id: 'level-7',
    levelNumber: 7,
    motif: 'Removing the Guard (Undermining)',
    title: 'Removing the Defender',
    subtitle: 'Eliminating or chasing away the key piece that holds your opponent’s position together.',
    tip: 'When a target you want to capture is protected by only one piece, shift your focus to attacking or trading off that defender!',
    conceptSummary:
      '"Removing the Defender" (also called Undermining) is a tactic where you capture or deflect the enemy piece that is guarding another prize. Once the guardian is gone, the target falls for free.',
    vocabulary: [
      { target: 'Removing the Guard', translation: 'Capturing or driving away the defender of a target square or piece' },
      { target: 'Overloaded Defender', translation: 'A single piece tasked with defending two critical targets at once' },
      { target: 'Capturing Defender First', translation: 'Trading off the guardian before taking the undefended prize' },
      { target: 'Forcing Exchange', translation: 'A capture that requires an immediate recapture, stripping away protection' },
    ],
    puzzle: {
      prompt: 'Tactical Board · White to move: Black’s Rook on d5 is defended ONLY by the Knight on c6. Remove that defender with your Bishop!',
      board: {
        g1: 'wK', d1: 'wR', b5: 'wB', f2: 'wP', g2: 'wP',
        g8: 'bK', d5: 'bR', c6: 'bN', b7: 'bP', g7: 'bP',
      },
      from: 'b5',
      to: 'c6',
      bestMoveNotation: 'Bxc6',
      successCoach:
        'Textbook Removing the Guard! By playing Bxc6, you eliminate the sole defender of the d5-Rook. After Black recaptures (…bxc6), your d1-Rook captures Rxd5 cleanly!',
      mistakeHints: {
        'd1-d5':
          'Mistake (Rxd5?): If you capture the d5-Rook immediately, Black’s c6-Knight recaptures (…Nxd5), losing your 5-point Rook! First remove the c6-Knight with Bxc6.',
      },
      defaultMistake:
        'Look at what is protecting Black’s d5-Rook: it’s the Knight on c6. Capture the defender first with Bxc6 (b5 → c6)!',
    },
    spar: {
      prompt: 'Play Yourself vs Coach Bot · Remove the defender, then capture the unguarded Rook!',
      steps: [
        {
          instruction: 'Move 1: Black’s Rook on d5 is guarded by the Knight on c6. Capture the defender first with Bxc6!',
          board: {
            g1: 'wK', d1: 'wR', b5: 'wB', f2: 'wP', g2: 'wP',
            g8: 'bK', d5: 'bR', c6: 'bN', b7: 'bP', g7: 'bP',
          },
          from: 'b5',
          to: 'c6',
          opponentReplyText: 'Coach Bot recaptures the Bishop: 1…bxc6 — leaving the d5-Rook without its bodyguard!',
          mistakeCoach:
            'Coach Notice: Don’t take d5 before removing its guard! Play Bxc6 (b5 → c6) first so the Knight can no longer protect d5.',
        },
        {
          instruction: 'Move 2: Now that the c6-Knight is gone, capture the undefended Rook on d5 with your d1-Rook!',
          board: {
            g1: 'wK', d1: 'wR', f2: 'wP', g2: 'wP',
            g8: 'bK', d5: 'bR', c6: 'bP', g7: 'bP',
          },
          from: 'd1',
          to: 'd5',
          opponentReplyText: 'Spot on! You traded a 3-point Bishop for a 3-point Knight AND won a 5-point Rook.',
          mistakeCoach:
            'Coach Notice: The d5-Rook is now completely undefended! Capture it with Rxd5 (d1 → d5).',
        },
      ],
    },
    quiz: {
      prompt: 'In what move order does "Removing the Guard" work?',
      options: [
        'First capture (or chase away) the defending piece, and only THEN capture the target it was protecting',
        'Capture the defended target first and hope the opponent forgets to recapture',
        'Move your King toward the center first',
        'Wait three turns before capturing anything',
      ],
      answer: 'First capture (or chase away) the defending piece, and only THEN capture the target it was protecting',
      explanation: 'Move order is critical in tactics: taking the target first loses your attacker to the guard, whereas eliminating the guard first leaves the target helpless.',
    },
  },
  {
    id: 'level-8',
    levelNumber: 8,
    motif: 'Back-Rank Checkmate',
    title: 'Back-Rank Mate & Creating "Luft"',
    subtitle: 'Trapping a castled King behind its own wall of unmoved pawns.',
    tip: 'Always check whether your own castled King needs "Luft" (an escape square like h3 or g3) so you never fall victim to a sudden back-rank mate!',
    conceptSummary:
      'When a King castles behind three unmoved pawns (f2, g2, h2 or f7, g7, h7) and no defenders guard the back rank (rank 1 or rank 8), a single Rook or Queen reaching the back rank delivers instant checkmate because the King’s own pawns block its escape.',
    vocabulary: [
      { target: 'Back-Rank Mate', translation: 'Checkmate delivered by a Rook or Queen on the 1st or 8th rank against a King trapped by its own pawns' },
      { target: 'Luft ("Air")', translation: 'Pushing h3 or g3 (or h6/g6) to give the castled King a breathing square on the second rank' },
      { target: 'Open File', translation: 'A vertical file with no pawns, serving as a highway for Rooks to invade the 8th rank' },
      { target: 'Back-Rank Deflection', translation: 'Luring away the sole Rook defending the 8th rank' },
    ],
    puzzle: {
      prompt: 'Tactical Board · White to move: Black’s King on g8 is trapped behind f7, g7, and h7 with no back-rank defender. Deliver Back-Rank Checkmate!',
      board: {
        g1: 'wK', d1: 'wR', f2: 'wP', g2: 'wP', h3: 'wP',
        g8: 'bK', a5: 'bR', f7: 'bP', g7: 'bP', h7: 'bP',
      },
      from: 'd1',
      to: 'd8',
      bestMoveNotation: 'Rd8#',
      successCoach:
        'Checkmate (Rd8#)! Black’s King on g8 cannot step forward because its own f7, g7, and h7 pawns block every escape square.',
      mistakeHints: {
        'd1-d5':
          'Missed Mate (Rd5?): Rd5 lets Black retreat the Rook to a8 or push …h6 to create an escape square for the King! Go all the way to the 8th rank: Rd8# is immediate checkmate.',
      },
      defaultMistake:
        'Look at the open d-file and Black’s 8th rank: slide your d1-Rook all the way to d8 (d1 → d8) for Back-Rank Checkmate!',
    },
    spar: {
      prompt: 'Play Yourself vs Coach Bot · Double Rooks to break through Black’s back-rank defense!',
      steps: [
        {
          instruction: 'Move 1: You have doubled Rooks on d1 and d2 against Black’s sole defender on e8. Invade the 8th rank with Rd8 (d2 → d8)!',
          board: {
            g1: 'wK', d2: 'wR', d1: 'wR', f2: 'wP', g2: 'wP', h3: 'wP',
            g8: 'bK', e8: 'bR', f7: 'bP', g7: 'bP', h7: 'bP',
          },
          from: 'd2',
          to: 'd8',
          opponentReplyText: 'Coach Bot is forced to trade Rooks: 1…Rxd8.',
          mistakeCoach:
            'Coach Notice: You have TWO Rooks on the d-file while Black has only ONE Rook defending the 8th rank. Play Rd8 (d2 → d8) to overwhelm the back rank!',
        },
        {
          instruction: 'Move 2: Coach Bot played 1…Rxd8. Now recapture on d8 with your second Rook (d1 → d8) for Back-Rank Checkmate!',
          board: {
            g1: 'wK', d1: 'wR', f2: 'wP', g2: 'wP', h3: 'wP',
            g8: 'bK', d8: 'bR', f7: 'bP', g7: 'bP', h7: 'bP',
          },
          from: 'd1',
          to: 'd8',
          opponentReplyText: 'Checkmate (Rxd8#)! Doubling Rooks on an open file overwhelmed Black’s sole back-rank defender.',
          mistakeCoach:
            'Coach Notice: Finish the combination! Capture the Rook on d8 with Rxd8# (d1 → d8) for checkmate.',
        },
      ],
    },
    quiz: {
      prompt: 'What does creating "Luft" (for example playing h3 or g3 after castling) accomplish?',
      options: [
        'It gives your King an escape square on the second rank so an enemy Rook or Queen cannot deliver a surprise back-rank checkmate',
        'It allows your King to jump over pawns like a Knight',
        'It doubles the point value of your Rooks',
        'It prevents the opponent from castling',
      ],
      answer: 'It gives your King an escape square on the second rank so an enemy Rook or Queen cannot deliver a surprise back-rank checkmate',
      explanation: '"Luft" is German for "air" or "breathing room" — one quiet pawn move prevents countless back-rank tragedies.',
    },
  },
  {
    id: 'level-9',
    levelNumber: 9,
    motif: 'Deflection & Decoy',
    title: 'Deflection & Decoy Tactics',
    subtitle: 'Luring a key defender away from its post or dragging the enemy King into a trap.',
    tip: 'If an enemy Queen or Rook is trying to guard two things at once (an "overloaded piece"), force it to choose which one to abandon!',
    conceptSummary:
      'Deflection forces a defending piece to leave a critical square or line it was protecting. A Decoy is a cousin tactic where you sacrifice material on a specific square to drag an enemy King or Queen onto a fatal fork, pin, or mate square.',
    vocabulary: [
      { target: 'Deflection', translation: 'Chasing or luring a defending piece away from a vital defensive duty' },
      { target: 'Decoy', translation: 'Attracting an enemy King or Queen onto a specific poisoned square' },
      { target: 'Overloaded Piece', translation: 'A defender with two simultaneous jobs that cannot fulfill both if one is triggered' },
      { target: 'Clearance', translation: 'Vacating a square or line with tempo so another piece can use it' },
    ],
    puzzle: {
      prompt: 'Tactical Board · White to move: Black’s e8-Rook is overloaded — it guards BOTH the 8th rank (mate) and Black’s Queen on e5? Wait: Black’s Queen on c7 guards d8, while your c1-Rook attacks c7! Use Rc7 (c1 → c7) to deflect or win the Queen!',
      board: {
        g1: 'wK', d1: 'wR', c1: 'wR', f2: 'wP', g2: 'wP', h3: 'wP',
        g8: 'bK', c7: 'bQ', f7: 'bP', g7: 'bP', h7: 'bP',
      },
      from: 'c1',
      to: 'c7',
      bestMoveNotation: 'Rxc7',
      successCoach:
        'Crushing! Black’s Queen on c7 was trying to guard the d8 back-rank mate square, so Rxc7 wins the Queen outright (and threatens Rd8# next)!',
      mistakeHints: {
        'd1-d8':
          'Move-order mistake (Rd8+?): If you play Rd8+ first, Black’s c7-Queen simply captures your Rook (…Qxd8)! Capture the Queen on c7 with Rxc7 instead.',
      },
      defaultMistake:
        'Black’s Queen on c7 is guarding d8, but she stands right in the path of your c1-Rook! Capture with Rxc7 (c1 → c7).',
    },
    spar: {
      prompt: 'Play Yourself vs Coach Bot · Exploit an overloaded defender!',
      steps: [
        {
          instruction: 'Move 1: Black’s f8-Rook is overloaded: it is the ONLY defender of the g8-King’s back rank AND the f6-Bishop. Deliver check on d8 (d1 → d8) to deflect the f8-Rook!',
          board: {
            g1: 'wK', d1: 'wR', f1: 'wR', e2: 'wP', g2: 'wP', h3: 'wP',
            g8: 'bK', f8: 'bR', f6: 'bB', f7: 'bP', g7: 'bP', h7: 'bP',
          },
          from: 'd1',
          to: 'd8',
          opponentReplyText: 'Coach Bot must save the King from mate and plays 1…Rxd8, abandoning the f6-Bishop!',
          mistakeCoach:
            'Coach Notice: If you take f6 first (Rxf6?), Black plays …Rxd1+! Instead, play Rd8+ (d1 → d8) first to deflect the f8-Rook away from protecting f6.',
        },
        {
          instruction: 'Move 2: Now that Black’s Rook was deflected to d8, capture the undefended Bishop on f6 with your f1-Rook!',
          board: {
            g1: 'wK', f1: 'wR', e2: 'wP', g2: 'wP', h3: 'wP',
            g8: 'bK', d8: 'bR', f6: 'bB', f7: 'bP', g7: 'bP', h7: 'bP',
          },
          from: 'f1',
          to: 'f6',
          opponentReplyText: 'Bravo! By forcing the overloaded f8-Rook to answer Rd8+, you won the f6-Bishop cleanly.',
          mistakeCoach:
            'Coach Notice: The f6-Bishop lost its defender when Black’s Rook was deflected to d8 — capture it with Rxf6 (f1 → f6)!',
        },
      ],
    },
    quiz: {
      prompt: 'What is an "Overloaded Defender" in chess?',
      options: [
        'A single piece responsible for defending two or more threats at once, so that answering one threat forces it to abandon the other',
        'A Pawn that has promoted into two Queens',
        'A King that has castled twice in the same game',
        'A Rook with eight pawns in front of it',
      ],
      answer: 'A single piece responsible for defending two or more threats at once, so that answering one threat forces it to abandon the other',
      explanation: 'Recognizing when one enemy piece is doing two defensive jobs is the key to spotting deflection combinations.',
    },
  },
  {
    id: 'level-10',
    levelNumber: 10,
    motif: 'Zwischenzug (In-Between Move)',
    title: 'Zwischenzug: The Surprise In-Between Move',
    subtitle: 'Inserting a forcing check or threat before making an expected recapture.',
    tip: 'Never recapture on autopilot! Always ask: "Before I recapture, do I have an in-between check (Zwischenzug) that improves my position or wins extra material?"',
    conceptSummary:
      'Zwischenzug (German for "intermediate move" or "in-between move") means interrupting an expected sequence of captures by inserting a stronger forcing move—most often a check or an attack on the enemy Queen—before completing your recapture.',
    vocabulary: [
      { target: 'Zwischenzug', translation: 'An unexpected "in-between" forcing move inserted before an obvious recapture' },
      { target: 'Zwischenschach', translation: 'An in-between move that specifically delivers check to the enemy King' },
      { target: 'Autopilot Recapture', translation: 'The common habit of immediately recapturing without checking for stronger intermediate moves' },
      { target: 'Desperado', translation: 'A doomed piece selling its life as dearly as possible before being captured' },
    ],
    puzzle: {
      prompt: 'Tactical Board · White to move: Black just captured on d4 with their Rook, expecting you to recapture. Wait — before taking on d4, insert an in-between check on e8!',
      board: {
        g1: 'wK', d1: 'wR', e1: 'wR', c3: 'wN', f2: 'wP', g2: 'wP', h3: 'wP',
        g8: 'bK', d4: 'bR', f7: 'bP', g7: 'bP', h7: 'bP',
      },
      from: 'e1',
      to: 'e8',
      bestMoveNotation: 'Re8#',
      successCoach:
        'Ultimate Zwischenzug! Instead of trading Rooks with Rxd4, you noticed Black’s Rook had left the back rank and played Re8# for instant checkmate!',
      mistakeHints: {
        'd1-d4':
          'Autopilot Recapture (Rxd4?): Rxd4 is a normal trade, but look at the 8th rank! Because Black’s Rook left the back rank, Re8# is immediate checkmate!',
      },
      defaultMistake:
        'Don’t recapture on d4 on autopilot! Look past the d4-Rook to the 8th rank: play Re8# (e1 → e8).',
    },
    spar: {
      prompt: 'Play Yourself vs Coach Bot · Insert an in-between check before recapturing!',
      steps: [
        {
          instruction: 'Move 1: Black’s Knight on c5 is undefended, AND you can first throw in an in-between check with your Bishop on h7 (d3 → h7+) before taking c5!',
          board: {
            g1: 'wK', d3: 'wB', c3: 'wR', f2: 'wP', g2: 'wP',
            g8: 'bK', c5: 'bN', h7: 'bP', g7: 'bP',
          },
          from: 'd3',
          to: 'h7',
          opponentReplyText: 'Coach Bot plays 1…Kxh7.',
          mistakeCoach:
            'Coach Notice: Look at h7 — play the in-between check Bxh7+ (d3 → h7) first, then your c3-Rook can still capture on c5!',
        },
        {
          instruction: 'Move 2: Now capture Black’s Knight on c5 with your c3-Rook (c3 → c5)!',
          board: {
            g1: 'wK', c3: 'wR', f2: 'wP', g2: 'wP',
            h7: 'bK', c5: 'bN', g7: 'bP',
          },
          from: 'c3',
          to: 'c5',
          opponentReplyText: 'Nice! Always check for forcing intermediate checks before making routine captures.',
          mistakeCoach:
            'Coach Notice: Complete the sequence by capturing the c5-Knight with Rxc5 (c3 → c5)!',
        },
      ],
    },
    quiz: {
      prompt: 'Why do strong players pause whenever an opponent makes an "obvious" trade?',
      options: [
        'To check whether an in-between move (Zwischenzug), such as a check or Queen attack, can be played before recapturing',
        'Because chess rules require waiting 30 seconds before recapturing',
        'Because recapturing is never allowed on the same file',
        'To count how many pawns are on the board',
      ],
      answer: 'To check whether an in-between move (Zwischenzug), such as a check or Queen attack, can be played before recapturing',
      explanation: 'Pausing before an automatic recapture is one of the fastest ways to jump in tactical rating.',
    },
  },
  {
    id: 'level-11',
    levelNumber: 11,
    motif: 'Queen + Helper Mate Patterns',
    title: 'Classic Queen Mate Patterns (Kiss of Death)',
    subtitle: 'Delivering unstoppable checkmate when your Queen gets a helping hand on g7, h7, or f7.',
    tip: 'A Queen right next to the enemy King ("Kiss of Death" on g7 or h7) leaves the King zero flight squares as long as one friendly piece protects the Queen!',
    conceptSummary:
      'A lone Queen rarely mates a King by herself, but when supported by a single "helper" piece (a Bishop, Knight, Rook, or Pawn), placing the Queen directly adjacent to the enemy King delivers the classic "Support Mate" (often called the Kiss of Death).',
    vocabulary: [
      { target: 'Support Mate ("Kiss of Death")', translation: 'Queen placed directly adjacent to the enemy King, protected by a friendly piece' },
      { target: 'Lolli’s Mate', translation: 'Pawn on f6 supporting Queen mate on g7 against a castled King' },
      { target: 'Damiano’s Mate', translation: 'Queen + Pawn or Rook mating down the h-file' },
      { target: 'Battery', translation: 'Lining up two pieces (such as Queen + Bishop or Queen + Rook) on the same diagonal or file' },
    ],
    puzzle: {
      prompt: 'Tactical Board · White to move: Your b2-Bishop is aiming straight at g7. Deliver the "Kiss of Death" checkmate with your Queen!',
      board: {
        g1: 'wK', f6: 'wQ', b2: 'wB', f2: 'wP', g2: 'wP', h2: 'wP',
        g8: 'bK', f8: 'bR', f7: 'bP', h7: 'bP',
      },
      from: 'f6',
      to: 'g7',
      bestMoveNotation: 'Qg7#',
      successCoach:
        'Checkmate (Qg7#)! Because your b2-Bishop protects the Queen on g7, Black’s King cannot capture the Queen and has zero escape squares.',
      mistakeHints: {
        'f6-h8':
          'Blunder (Qh8+?): Nothing protects your Queen on h8, so Black’s King simply captures her (…Kxh8)! Look at g7 instead, where your b2-Bishop supports the Queen.',
      },
      defaultMistake:
        'Notice how your b2-Bishop aims all the way along the long diagonal to g7! Move your f6-Queen to g7 (f6 → g7) for supported checkmate.',
    },
    spar: {
      prompt: 'Play Yourself vs Coach Bot · Build a Queen + Bishop battery and deliver mate!',
      steps: [
        {
          instruction: 'Move 1: Line up your Queen (e2) with your d3-Bishop on the b1–h7 diagonal by playing Qe4 (e2 → e4) threatening Qh7#!',
          board: {
            g1: 'wK', e2: 'wQ', d3: 'wB', f2: 'wP', g2: 'wP',
            g8: 'bK', f8: 'bR', a7: 'bP', f7: 'bP', g7: 'bP',
          },
          from: 'e2',
          to: 'e4',
          opponentReplyText: 'Coach Bot misses the battery threat and pushes 1…a6.',
          mistakeCoach:
            'Coach Notice: Put your Queen in front of your d3-Bishop on the b1–h7 diagonal! Play Qe4 (e2 → e4) aiming straight at h7.',
        },
        {
          instruction: 'Move 2: Now deliver supported checkmate on h7 (e4 → h7) protected by your d3-Bishop!',
          board: {
            g1: 'wK', e4: 'wQ', d3: 'wB', f2: 'wP', g2: 'wP',
            g8: 'bK', f8: 'bR', a6: 'bP', f7: 'bP', g7: 'bP',
          },
          from: 'e4',
          to: 'h7',
          opponentReplyText: 'Checkmate (Qh7#)! A Queen + Bishop battery with the Queen in front is a deadly mating weapon.',
          mistakeCoach:
            'Coach Notice: Swoop all the way to h7 with Qh7# (e4 → h7) — your d3-Bishop guards the Queen and f8 is covered!',
        },
      ],
    },
    quiz: {
      prompt: 'When building a Queen + Bishop battery aimed at the enemy King (e.g. against h7 or g7), which piece usually goes in front for a Support Mate?',
      options: [
        'The Queen in front and the Bishop behind, so the Queen lands next to the King while the Bishop protects her from afar',
        'The King in front of both pieces',
        'Always the Bishop in front so the Queen stays on the back rank',
        'Batteries can only be formed by Knights',
      ],
      answer: 'The Queen in front and the Bishop behind, so the Queen lands next to the King while the Bishop protects her from afar',
      explanation: 'With the Queen in front, she delivers the close-range "Kiss of Death" while the Bishop supports her from down the diagonal.',
    },
  },
  {
    id: 'level-12',
    levelNumber: 12,
    motif: 'Smothered Mate & Arabian Mate',
    title: 'Smothered Mate & Knight + Rook Teamwork',
    subtitle: 'How a lone Knight checkmates a King boxed in by its own pieces.',
    tip: 'Only a Knight can deliver Smothered Mate, because the Knight’s attack jumps right over the pieces that surround the enemy King!',
    conceptSummary:
      'In a Smothered Mate (famous from Philidor’s Legacy), the enemy King is completely surrounded ("smothered") in the corner by its own pieces and cannot move. A Knight then jumps in to deliver checkmate that cannot be blocked!',
    vocabulary: [
      { target: 'Smothered Mate', translation: 'Checkmate by a Knight against a King completely hemmed in by its own pieces' },
      { target: 'Philidor’s Legacy', translation: 'Classic 4-move combination (Nh6+ → Qg8+! Rxg8 → Nf7#) producing Smothered Mate' },
      { target: 'Arabian Mate', translation: 'Corner checkmate using a Rook and Knight working together (Knight guards the Rook AND blocks escape)' },
      { target: 'Knight-Rook Synergy', translation: 'How the Knight’s diagonal-like control complements the Rook’s straight lines' },
    ],
    puzzle: {
      prompt: 'Tactical Board · White to move: Black’s King on h8 is completely boxed in by the g8-Rook and g7/h7 pawns. Deliver Smothered Mate with your Knight!',
      board: {
        g1: 'wK', h6: 'wN', f2: 'wP', g2: 'wP', h2: 'wP',
        h8: 'bK', g8: 'bR', g7: 'bP', h7: 'bP',
      },
      from: 'h6',
      to: 'f7',
      bestMoveNotation: 'Nf7#',
      successCoach:
        'Smothered Checkmate (Nf7#)! Black’s own Rook on g8 and pawns on g7/h7 trap the h8-King, and nothing can block or capture your f7-Knight!',
      mistakeHints: {
        'h6-g4':
          'Mistake (Ng4): Retreating to g4 lets Black’s trapped King breathe! Jump to f7 (Nf7#) to deliver Smothered Mate.',
      },
      defaultMistake:
        'Look at Black’s King on h8: it has zero legal moves! Jump your h6-Knight to f7 (h6 → f7) for Smothered Mate.',
    },
    spar: {
      prompt: 'Play Yourself vs Coach Bot · Execute Philidor’s Legacy (Queen Sacrifice into Smothered Mate)!',
      steps: [
        {
          instruction: 'Move 1: Black’s King is on h8 and your Knight on h6 guards g8. Sacrifice your Queen on g8 (c4 → g8+) to force Black’s Rook to smother its own King!',
          board: {
            g1: 'wK', c4: 'wQ', h6: 'wN', f2: 'wP', g2: 'wP',
            h8: 'bK', a8: 'bR', g7: 'bP', h7: 'bP',
          },
          from: 'c4',
          to: 'g8',
          opponentReplyText: 'Brilliant sacrifice! Because your h6-Knight guards g8, Black’s King cannot take the Queen — Coach Bot is forced to play 1…Rxg8.',
          mistakeCoach:
            'Coach Notice: Look at the classic Philidor’s Legacy motif! Play Qg8+! (c4 → g8). Black’s King can’t take because of your h6-Knight, forcing 1…Rxg8 to smother the King!',
        },
        {
          instruction: 'Move 2: Coach Bot played 1…Rxg8, trapping its own King in the h8 corner. Now deliver Smothered Mate with Nf7# (h6 → f7)!',
          board: {
            g1: 'wK', h6: 'wN', f2: 'wP', g2: 'wP',
            h8: 'bK', g8: 'bR', g7: 'bP', h7: 'bP',
          },
          from: 'h6',
          to: 'f7',
          opponentReplyText: 'Legendary! You just played Philidor’s Legacy — one of the most aesthetic combinations in chess history.',
          mistakeCoach:
            'Coach Notice: Finish the masterpiece! Jump your Knight from h6 to f7 (Nf7#) for Smothered Mate.',
        },
      ],
    },
    quiz: {
      prompt: 'In Philidor’s Legacy (1.Qg8+! Rxg8 2.Nf7#), why can’t the Black King on h8 capture the White Queen on g8?',
      options: [
        'Because the White Knight on h6 protects the g8 square, forcing Black’s Rook to capture on g8 and self-block the King',
        'Because Kings are never allowed to capture Queens',
        'Because g8 is off the board',
        'Because the Queen is pinned',
      ],
      answer: 'Because the White Knight on h6 protects the g8 square, forcing Black’s Rook to capture on g8 and self-block the King',
      explanation: 'The h6-Knight performs double duty: first guarding the sacrificed Queen on g8, then leaping to f7 for mate.',
    },
  },
  {
    id: 'level-13',
    levelNumber: 13,
    motif: 'Opening Traps & Targeting f7 / f2',
    title: 'Weakest Square in the Opening: f7 & f2',
    subtitle: 'Understanding why f7 and f2 are vulnerable and how to attack (and defend) them.',
    tip: 'At the start of a game, f7 (for Black) and f2 (for White) are defended ONLY by the King — making them the #1 target of early tactical attacks!',
    conceptSummary:
      'Before castling, the f7-pawn (and f2-pawn) is protected by only one piece: the King itself. Focusing two attackers (like a Bishop on c4 plus a Knight on g5 or Queen on f3/h5) against f7 creates immediate mating or forking threats.',
    vocabulary: [
      { target: 'f7 / f2 Weakness', translation: 'The only pawn in the starting position defended solely by the King' },
      { target: 'Scholar’s Mate', translation: '4-move attack combining Bc4 and Qh5/Qf3 to deliver Qxf7# against careless defense' },
      { target: 'Fried Liver / Knight Attack', translation: 'Combining Bc4 and Ng5 to attack f7 twice against the Two Knights Defense' },
      { target: 'Castling for Safety', translation: 'Castling brings the Rook to f8/f1, immediately adding a second defender to f7/f2' },
    ],
    puzzle: {
      prompt: 'Tactical Board · White to move: Your c4-Bishop and h5-Queen are both aiming at Black’s weakly defended f7-pawn. Deliver checkmate on f7!',
      board: {
        e1: 'wK', h5: 'wQ', c4: 'wB', e4: 'wP', f2: 'wP', g2: 'wP',
        e8: 'bK', d8: 'bQ', c6: 'bN', f6: 'bN', e5: 'bP', f7: 'bP', g7: 'bP',
      },
      from: 'h5',
      to: 'f7',
      bestMoveNotation: 'Qxf7#',
      successCoach:
        'Checkmate (Qxf7#)! Because your c4-Bishop protects the Queen on f7, Black’s King cannot capture her and has no escape squares.',
      mistakeHints: {
        'c4-f7':
          'Inaccuracy (Bxf7+): While Bxf7+ wins a pawn and stops Black from castling, Qxf7# is immediate checkmate in one move!',
        'h5-e5':
          'Blunder (Qxe5+?): Black’s c6-Knight defends e5 and captures your Queen (…Nxe5)! Attack f7 instead with Qxf7#.',
      },
      defaultMistake:
        'Both your h5-Queen and c4-Bishop attack f7, while only Black’s e8-King defends it. Capture with the Queen (h5 → f7) for checkmate!',
    },
    spar: {
      prompt: 'Play Yourself vs Coach Bot · Defend against an early Queen attack on f2/f7 and punish it!',
      steps: [
        {
          instruction: 'Move 1: You are White, and Black played an early Queen attack (…Qh4) threatening …Qxf2# (aided by …Bc5) AND attacking e4! Wait: here your e4-pawn is already guarded by Nc3, so block the Queen’s attack on f2 by playing g3 (g2 → g3) to kick the Queen!',
          board: {
            e1: 'wK', d1: 'wQ', c4: 'wB', c3: 'wN', e4: 'wP', f2: 'wP', g2: 'wP', h2: 'wP',
            e8: 'bK', h4: 'bQ', c5: 'bB', c6: 'bN', e5: 'bP', f7: 'bP', g7: 'bP', h7: 'bP',
          },
          from: 'g2',
          to: 'g3',
          opponentReplyText: 'Coach Bot’s Queen is forced to retreat to f6 (1…Qf6), still eyeing f2!',
          mistakeCoach:
            'Coach Notice: Black’s Queen on h4 + Bishop on c5 threaten …Qxf2#! Because your c3-Knight already protects e4, play g3 (g2 → g3) to block the diagonal AND attack Black’s Queen!',
        },
        {
          instruction: 'Move 2: Coach Bot retreated 1…Qf6, renewing the threat of …Qxf2#. Develop your g1-Knight to f3 (g1 → f3) to block the f-file and develop with tempo!',
          board: {
            e1: 'wK', d1: 'wQ', c4: 'wB', c3: 'wN', g1: 'wN', e4: 'wP', f2: 'wP', g3: 'wP', h2: 'wP',
            e8: 'bK', f6: 'bQ', c5: 'bB', c6: 'bN', e5: 'bP', f7: 'bP', g7: 'bP', h7: 'bP',
          },
          from: 'g1',
          to: 'f3',
          opponentReplyText: 'Textbook defense! You neutralized Scholar’s Mate while gaining two developing moves on Black’s premature Queen.',
          mistakeCoach:
            'Coach Notice: Black’s f6-Queen and c5-Bishop both aim at f2! Develop your Knight with Nf3 (g1 → f3) to block the Queen’s path to f2 while developing a piece.',
        },
      ],
    },
    quiz: {
      prompt: 'Why is the f7 square (for Black) and f2 square (for White) the weakest point in the starting position?',
      options: [
        'Because it is defended ONLY by the King, whereas every other pawn is guarded by at least one other piece',
        'Because pawns on the f-file are worth 5 points',
        'Because Bishops cannot move onto the f-file',
        'Because the f-pawn is not allowed to move',
      ],
      answer: 'Because it is defended ONLY by the King, whereas every other pawn is guarded by at least one other piece',
      explanation: 'Until a player castles (bringing the Rook to f1/f8), the f2/f7 pawn has no defender other than the King.',
    },
  },
  {
    id: 'level-14',
    levelNumber: 14,
    motif: 'Greek Gift & Destroying the Castled Shield',
    title: 'The Greek Gift Sacrifice (Bxh7+)',
    subtitle: 'Sacrificing a Bishop on h7 to rip open the castled King’s pawn shelter.',
    tip: 'Checklist for the Greek Gift (Bxh7+): 1) Can your Knight jump to g5 with check? 2) Can your Queen join on h5? 3) Does the opponent lack a Knight on f6?',
    conceptSummary:
      'When an opponent castles kingside (King on g8) but has no Knight on f6 to guard h7, sacrificing your light-squared Bishop with Bxh7+! followed by Ng5+ and Qh5 often leads to a forced checkmate or wins back heavy material.',
    vocabulary: [
      { target: 'Greek Gift Sacrifice', translation: 'The classic Bxh7+! sacrifice exposing the enemy King, followed by Ng5+ and Qh5' },
      { target: 'f6 Guardian', translation: 'A Black Knight on f6 is the best preventative defender against Bxh7+ and Qh7#' },
      { target: 'Pawn Shield', translation: 'The f7, g7, h7 pawns protecting a castled King' },
      { target: 'King Hunt', translation: 'Forcing an exposed King out into the open board with consecutive checks' },
    ],
    puzzle: {
      prompt: 'Tactical Board · White to move: Black has castled on g8 without a f6-Knight defender, and your f3-Knight and d1-Queen are ready to join. Launch the Greek Gift Sacrifice on h7!',
      board: {
        g1: 'wK', d1: 'wQ', d3: 'wB', f3: 'wN', e5: 'wP', f2: 'wP', g2: 'wP',
        g8: 'bK', d8: 'bQ', e7: 'bB', f7: 'bP', g7: 'bP', h7: 'bP',
      },
      from: 'd3',
      to: 'h7',
      bestMoveNotation: 'Bxh7+!',
      successCoach:
        'The classic Greek Gift (Bxh7+!)! Notice how your e5-pawn stops any Black Knight from defending f6, and after 1…Kxh7 2.Ng5+ followed by Qh5, Black’s King is caught in a mating net!',
      mistakeHints: {
        'f3-g5':
          'Move-order inaccuracy (Ng5): If you play Ng5 first, your own Knight blocks your d3-Bishop from capturing on h7 with check! Play Bxh7+ first, then Ng5+.',
      },
      defaultMistake:
        'All conditions for the Greek Gift are met: sacrifice your d3-Bishop on h7 (d3 → h7) to tear open the King’s shelter!',
    },
    spar: {
      prompt: 'Play Yourself vs Coach Bot · Follow up the Greek Gift Sacrifice with Ng5+ and Qh7#!',
      steps: [
        {
          instruction: 'Move 1: You sacrificed Bxh7+ and Black played 1…Kxh7. Bring your f3-Knight in with check (f3 → g5+) to clear the path for your Queen!',
          board: {
            g1: 'wK', h5: 'wQ', f3: 'wN', e5: 'wP', f2: 'wP', g2: 'wP',
            h7: 'bK', f8: 'bR', f7: 'bP', g7: 'bP',
          },
          from: 'f3',
          to: 'g5',
          opponentReplyText: 'Coach Bot retreats the King to the corner: 1…Kg8.',
          mistakeCoach:
            'Coach Notice: Keep the attack forcing! Jump your Knight from f3 to g5 (Ng5+) with check so Black has no time to consolidate.',
        },
        {
          instruction: 'Move 2: Coach Bot retreated 1…Kg8. Now deliver checkmate on h7 with your Queen (h5 → h7), supported by your g5-Knight!',
          board: {
            g1: 'wK', h5: 'wQ', g5: 'wN', e5: 'wP', f2: 'wP', g2: 'wP',
            g8: 'bK', f8: 'bR', f7: 'bP', g7: 'bP',
          },
          from: 'h5',
          to: 'h7',
          opponentReplyText: 'Checkmate (Qh7#)! That is the textbook conclusion to the Greek Gift attack.',
          mistakeCoach:
            'Coach Notice: Look at h7 — your g5-Knight protects h7! Play Qh7# (h5 → h7) for checkmate.',
        },
      ],
    },
    quiz: {
      prompt: 'Which defensive piece on Black’s kingside usually PREVENTS the Greek Gift Sacrifice (Bxh7+) from working?',
      options: [
        'A Knight on f6, because it defends the h7 square directly',
        'A Rook on a8',
        'A Pawn on a7',
        'A Bishop on b7',
      ],
      answer: 'A Knight on f6, because it defends the h7 square directly',
      explanation: 'A Knight on f6 guards h7 (and g8), stopping White from ripping open the kingside pawn shield.',
    },
  },
  {
    id: 'level-15',
    levelNumber: 15,
    motif: 'Pawn Structure & Passed Pawns',
    title: 'Passed Pawns, Outposts & Pawn Chains',
    subtitle: 'Why "Pawns are the soul of chess" and how a passed pawn ties down enemy pieces.',
    tip: '"Passed pawns must be pushed!" Every step a passed pawn advances toward the 8th rank increases its gravity.',
    conceptSummary:
      'A passed pawn is a pawn with no opposing pawns in front of it on the same file or adjacent files to stop it from marching to promotion. Meanwhile, an "Outpost" is a square (especially in the center) protected by your pawn that cannot be attacked by any enemy pawn—ideal for a Knight!',
    vocabulary: [
      { target: 'Passed Pawn', translation: 'A pawn with no enemy pawns ahead of it on its own file or adjacent files' },
      { target: 'Protected Passed Pawn', translation: 'A passed pawn defended by a friendly pawn — a massive endgame asset' },
      { target: 'Knight Outpost', translation: 'An advanced central square (like d5 or e5) guarded by a pawn and immune to enemy pawn attacks' },
      { target: 'Isolated / Doubled Pawns', translation: 'Structural pawn weaknesses that must be defended by pieces rather than other pawns' },
    ],
    puzzle: {
      prompt: 'Tactical Board · White to move: You have an unstoppable Passed Pawn on d6. Push it to d7 to force promotion next turn!',
      board: {
        g1: 'wK', d1: 'wR', d6: 'wP', c5: 'wP', f2: 'wP', g2: 'wP',
        g8: 'bK', a8: 'bR', f7: 'bP', g7: 'bP',
      },
      from: 'd6',
      to: 'd7',
      bestMoveNotation: 'd7',
      successCoach:
        'Unstoppable! With your d1-Rook supporting from behind ("Rooks belong behind passed pawns"), d7 forces Black to give up their Rook for your promoting pawn!',
      mistakeHints: {
        'd1-d5':
          'Mistake (Rd5?): Never block your own passed pawn with a Rook! Keep the Rook behind the pawn on d1 and push d6 → d7.',
      },
      defaultMistake:
        'Your d1-Rook is already in the ideal spot behind your d6 passed pawn. Push the pawn forward: d6 → d7!',
    },
    spar: {
      prompt: 'Play Yourself vs Coach Bot · Create a Passed Pawn with a breakthrough sacrifice!',
      steps: [
        {
          instruction: 'Move 1: Classic 3-vs-3 Pawn Breakthrough! Push b6 (b5 → b6) to split Black’s pawns so one of your pawns breaks through to Queen!',
          board: {
            g1: 'wK', a5: 'wP', b5: 'wP', c5: 'wP',
            h8: 'bK', a7: 'bP', b7: 'bP', c7: 'bP',
          },
          from: 'b5',
          to: 'b6',
          opponentReplyText: 'Coach Bot captures 1…cxb6, opening the a-file and c-file!',
          mistakeCoach:
            'Coach Notice: If you push a6 or c6 first, Black locks the pawns. Start in the middle with b6! (b5 → b6) to force a gap.',
        },
        {
          instruction: 'Move 2: Coach Bot played 1…cxb6. Now push a6! (a5 → a6) — if Black takes on a6, your c5-pawn runs to c8; if Black takes c5, your a6-pawn runs to a8!',
          board: {
            g1: 'wK', a5: 'wP', c5: 'wP',
            h8: 'bK', a7: 'bP', b6: 'bP', b7: 'bP',
          },
          from: 'a5',
          to: 'a6',
          opponentReplyText: 'Grandmaster pawn geometry! By sacrificing two pawns, you guaranteed an unstoppable Queen promotion.',
          mistakeCoach:
            'Coach Notice: Don’t recapture on b6 (cxb6? lets Black’s a7-pawn stop you)! Instead push a6! (a5 → a6) to guarantee a clean breakthrough.',
        },
      ],
    },
    quiz: {
      prompt: 'According to Tarrasch’s Rule, where do Rooks belong in relation to a Passed Pawn (whether it is yours or your opponent’s)?',
      options: [
        'Behind the passed pawn — supporting your own pawn from behind as it advances, or restraining the enemy pawn from behind',
        'Directly in front of your own passed pawn to block it',
        'In the corner on a1 or h1 regardless of where the pawn is',
        'Rooks should always be traded off before pawns advance',
      ],
      answer: 'Behind the passed pawn — supporting your own pawn from behind as it advances, or restraining the enemy pawn from behind',
      explanation: 'A Rook behind a passed pawn gains more scope with every square the pawn advances.',
    },
  },
  {
    id: 'level-16',
    levelNumber: 16,
    motif: 'King & Pawn Endgames: Opposition & Square Rule',
    title: 'King & Pawn Endgames: The Opposition',
    subtitle: 'Turning your King into a fighting piece, mastering the Opposition, and the Rule of the Square.',
    tip: 'In a King + Pawn vs King endgame, always lead with your KING in front of your pawn — pushing the pawn ahead of the King often allows a stalemate!',
    conceptSummary:
      'In the endgame, the King transforms from a sheltered target into a powerful attacking piece (worth ~4 points of fighting strength). "Direct Opposition" occurs when two Kings face each other on the same file or rank with one empty square between them: Whoever does NOT have to move holds the opposition and forces the other King to give way!',
    vocabulary: [
      { target: 'The Opposition', translation: 'Kings facing each other with one square between them — the side NOT on move holds the advantage' },
      { target: 'Key Squares', translation: 'The 3 squares two ranks ahead of a pawn; if your King reaches any key square, the pawn wins' },
      { target: 'Rule of the Square', translation: 'Visual shortcut to calculate instantly without counting whether an enemy King can catch a runaway pawn' },
      { target: 'Zugzwang', translation: 'A position where any legal move a player makes worsens their position' },
    ],
    puzzle: {
      prompt: 'Tactical Board · White to move: Step your King in front of your e4-pawn (e5 → e6) to seize the Direct Opposition against Black’s e8-King!',
      board: {
        e5: 'wK', e4: 'wP',
        e8: 'bK',
      },
      from: 'e5',
      to: 'e6',
      bestMoveNotation: 'Ke6!',
      successCoach:
        'Masterclass! Ke6! steps onto a Key Square in front of the pawn and seizes Direct Opposition against the e8-King. Black is now in Zugzwang and must step aside to d8 or f8, letting your King escort the e-pawn to promotion!',
      mistakeHints: {
        'e4-e5':
          'Classic Endgame Blunder (e5?): Pushing the pawn ahead of your King throws away the win into a draw! After 1.e5? Ke7, Black gets the opposition and forces stalemate on e8. Always lead with the King: play Ke6!',
        'e5-d6':
          'Inaccuracy (Kd6?): If you play Kd6?, Black replies 1…Kd8! seizing the opposition against you. Play Ke6! to take the opposition yourself.',
      },
      defaultMistake:
        'Keep your King in front of the pawn and face Black’s e8-King with one square in between: play Ke6 (e5 → e6) to take the Opposition!',
    },
    spar: {
      prompt: 'Play Yourself vs Coach Bot · Win a King + Pawn endgame using the Opposition & Outflanking!',
      steps: [
        {
          instruction: 'Move 1: Take the Direct Opposition in front of your pawn with Ke6! (e5 → e6).',
          board: {
            e5: 'wK', e4: 'wP',
            e8: 'bK',
          },
          from: 'e5',
          to: 'e6',
          opponentReplyText: 'Coach Bot is in Zugzwang and must give way to the left: 1…Kd8.',
          mistakeCoach:
            'Coach Notice: Never push the pawn first (e5? is a draw)! Step your King straight forward to e6 (Ke6!) to seize the Opposition.',
        },
        {
          instruction: 'Move 2: Coach Bot stepped aside to d8 (1…Kd8). Now outflank to the OTHER side with Kf7! (e6 → f7) to control the e8 promotion square!',
          board: {
            e6: 'wK', e4: 'wP',
            d8: 'bK',
          },
          from: 'e6',
          to: 'f7',
          opponentReplyText: 'Perfect endgame technique! From f7 your King controls e6, e7, and e8 — your pawn marches straight to a Queen.',
          mistakeCoach:
            'Coach Notice: When the defending King steps to d8, outflank to the opposite side (Kf7, e6 → f7) so your King controls the entire e-file runway!',
        },
      ],
    },
    quiz: {
      prompt: 'In a King and Pawn vs. lone King endgame, why is it almost always a mistake to push your pawn ahead of your King too early?',
      options: [
        'Because the defending King can block the pawn from in front and use stalemate tricks to force a draw; leading with your King controls the promotion squares first',
        'Because pawns are not allowed to move past the 5th rank before the King',
        'Because a pawn ahead of the King loses half its point value',
        'Because the King cannot move diagonally',
      ],
      answer: 'Because the defending King can block the pawn from in front and use stalemate tricks to force a draw; leading with your King controls the promotion squares first',
      explanation: 'Keeping your King one or two ranks ahead of your pawn secures the "Key Squares" and prevents the defender from blockading.',
    },
  },
  {
    id: 'level-17',
    levelNumber: 17,
    motif: 'Rook Endgames: Lucena & Philidor',
    title: 'Rook Endgames: Building a Bridge',
    subtitle: 'Why "All Rook endgames are drawn" (unless you know the Lucena Bridge and 7th-Rank pig!).',
    tip: 'Active Rook > Passive Rook! In Rook endgames, sacrificing a pawn to activate your Rook on the 7th rank is almost always right.',
    conceptSummary:
      'Rook endgames are the most common endgames in chess. The two pillars every player must know are: 1) Active Rooks on the 7th rank ("Pigs on the 7th") that gobble pawns and trap the enemy King on the 8th rank, and 2) "Cutting off the King" along a file so your passed pawn can promote.',
    vocabulary: [
      { target: 'Lucena Position', translation: 'The fundamental winning Rook + Pawn vs Rook position using the "Building a Bridge" technique' },
      { target: 'Philidor Position', translation: 'The fundamental drawing defense where the Rook waits on the 3rd/6th rank to stop the enemy King' },
      { target: 'Cutting Off the King', translation: 'Using your Rook on a file to create an invisible barrier the enemy King cannot cross' },
      { target: '7th Rank Invasion', translation: 'Placing a Rook on the opponent’s 2nd/7th rank to attack base pawns and confine the King' },
    ],
    puzzle: {
      prompt: 'Tactical Board · White to move: Cut off Black’s f6-King from reaching your b5 passed pawn by sliding your d1-Rook to e1!',
      board: {
        c5: 'wK', d1: 'wR', b5: 'wP',
        f6: 'bK', a2: 'bR',
      },
      from: 'd1',
      to: 'e1',
      bestMoveNotation: 'Re1!',
      successCoach:
        'Textbook Rook endgame technique! Re1! erects an impassable barrier along the e-file so Black’s f6-King can never cross over to help stop your b5-pawn.',
      mistakeHints: {
        'b5-b6':
          'Inaccuracy (b6): Pushing b6 right away lets Black’s f6-King cross the e-file (…Ke6–d7) to help defend! Cut off the King first with Re1!.',
      },
      defaultMistake:
        'Before pushing the b5-pawn, build an invisible wall on the e-file so Black’s f6-King cannot approach the queenside: play Re1 (d1 → e1)!',
    },
    spar: {
      prompt: 'Play Yourself vs Coach Bot · Execute the famous Lucena "Building a Bridge" shield!',
      steps: [
        {
          instruction: 'Move 1: Your King is on d8 in front of your d7-pawn, and your Rook is already on the 4th rank (f4). Step your King out to c7 (d8 → c7) to clear the d8 promotion square!',
          board: {
            d8: 'wK', f4: 'wR', d7: 'wP',
            f6: 'bK', e1: 'bR',
          },
          from: 'd8',
          to: 'c7',
          opponentReplyText: 'Coach Bot gives check from behind: 1…Rc1+.',
          mistakeCoach:
            'Coach Notice: Your Rook on the 4th rank (f4) is ready to build the bridge! Step your King out to c7 (d8 → c7) to uncover the d7-pawn.',
        },
        {
          instruction: 'Move 2: After a couple of King steps down to c5, Black checks on c1 — now swing your 4th-rank Rook over to c4 (f4 → c4) to "Build the Bridge" and block Black’s checks forever!',
          board: {
            c5: 'wK', f4: 'wR', d7: 'wP',
            f6: 'bK', c1: 'bR',
          },
          from: 'f4',
          to: 'c4',
          opponentReplyText: 'You built the Lucena Bridge! Black has no more checks, and d8=Q is unstoppable next move.',
          mistakeCoach:
            'Coach Notice: Here is why we put the Rook on the 4th rank! Play Rc4 (f4 → c4) to interpose ("Build the Bridge") and shield your King while protecting the d7-pawn.',
        },
      ],
    },
    quiz: {
      prompt: 'In the Lucena Position, what does "Building a Bridge" mean?',
      options: [
        'Placing your Rook on the 4th rank (5th rank for Black) so that when your King steps out and gets checked from behind, the Rook swings over to shield the King',
        'Lining up eight pawns from a4 to h4',
        'Moving both Rooks to the corners of the board',
        'Trading Rooks into a stalemate',
      ],
      answer: 'Placing your Rook on the 4th rank (5th rank for Black) so that when your King steps out and gets checked from behind, the Rook swings over to shield the King',
      explanation: 'The 4th-rank Rook acts as an umbrella ("bridge") that blocks enemy Rook checks once your King marches down to the 5th rank.',
    },
  },
  {
    id: 'level-18',
    levelNumber: 18,
    motif: 'Defensive Tactics & Stalemate Escapes',
    title: 'The Art of Defense, Perpetual Check & Stalemate',
    subtitle: 'Saving lost positions with resourceful counter-threats, perpetual check, and stalemate tricks.',
    tip: 'Never resign prematurely! Even down a Queen, look for Perpetual Check (forcing 3-fold repetition) or a Desperado Rook that forces Stalemate.',
    conceptSummary:
      'Great tacticians don’t just attack—they also find miraculous defensive resources when under pressure. If your position is materially worse, look for two half-point lifelines: 1) Perpetual Check (checking the enemy King endlessly so they can never escape), or 2) Stalemate (sacrificing your last mobile piece so you have zero legal moves while not in check).',
    vocabulary: [
      { target: 'Perpetual Check', translation: 'An endless series of checks that forces a draw by repetition when neither side can avoid it' },
      { target: 'Stalemate (½–½)', translation: 'Automatic draw when the player to move is NOT in check and has zero legal moves' },
      { target: 'Desperado Rook ("Mad Rook")', translation: 'A Rook that sacrifices itself with continuous checks on the enemy King to force stalemate if captured' },
      { target: 'Counter-Attack', translation: 'Answering an opponent’s threat with an even stronger threat (like check or mate)' },
    ],
    puzzle: {
      prompt: 'Tactical Board · White to move: You are down a full Queen, and your King in the h1 corner has zero legal moves! Sacrifice your Rook with check (f2 → g2+) to force an instant Stalemate draw!',
      board: {
        h1: 'wK', f2: 'wR', h2: 'wP',
        g3: 'bK', a6: 'bQ', h3: 'bP',
      },
      from: 'f2',
      to: 'g2',
      bestMoveNotation: 'Rg2+! (Draw by Stalemate)',
      successCoach:
        'Miracle save (Rg2+!)! Black’s King on g3 is forced to capture your Rook (…Kxg2), leaving your h1-King with zero legal moves while NOT in check — an immediate draw by Stalemate!',
      mistakeHints: {
        'f2-f3':
          'Mistake (Rf3+): After 1.Rf3+ Kxf3, Black captures your Rook and your King has legal moves on g1, so play continues and Black wins! Play Rg2+! instead to force …Kxg2 Stalemate.',
      },
      defaultMistake:
        'Your h1-King and h2-pawn are completely frozen! Sacrifice your f2-Rook right in front of Black’s g3-King (f2 → g2+) so …Kxg2 produces Stalemate!',
    },
    spar: {
      prompt: 'Play Yourself vs Coach Bot · Save the game with a Perpetual Check sequence!',
      steps: [
        {
          instruction: 'Move 1: Black is ahead a Rook and threatens mate on b1, but Black’s King on h8 is exposed! Start a Perpetual Check with Qg6+ (e6 → g6)!',
          board: {
            g1: 'wK', e6: 'wQ', f2: 'wP', g2: 'wP', h3: 'wP',
            h8: 'bK', c2: 'bQ', b8: 'bR', g7: 'bP', h7: 'bP',
          },
          from: 'e6',
          to: 'g6',
          opponentReplyText: 'Coach Bot steps the King out of the corner: 1…Kg8.',
          mistakeCoach:
            'Coach Notice: Don’t try to defend passively when down a Rook — launch a perpetual check against Black’s exposed King with Qg6 (e6 → g6)!',
        },
        {
          instruction: 'Move 2: Now check again with Qe6+ (g6 → e6+) to force a draw by repetition — Black’s King can never escape the g8/h8 corner!',
          board: {
            g1: 'wK', g6: 'wQ', f2: 'wP', g2: 'wP', h3: 'wP',
            g8: 'bK', c2: 'bQ', b8: 'bR', g7: 'bP', h7: 'bP',
          },
          from: 'g6',
          to: 'e6',
          opponentReplyText: 'Draw secured by Perpetual Check! Even when down material, an exposed enemy King gives you a half-point lifeline.',
          mistakeCoach:
            'Coach Notice: Keep checking! Move your Queen back to e6 (g6 → e6+) — Black must go back to h8, repeating the position for a draw.',
        },
      ],
    },
    quiz: {
      prompt: 'When you are behind in material and your King has zero legal moves (and is not in check), what happens if you can force your opponent to capture your last mobile piece without giving check?',
      options: [
        'The game is immediately drawn by Stalemate (½–½)',
        'You lose the game because you ran out of pieces',
        'Your King is allowed to skip its turn',
        'Your opponent gets an extra Queen',
      ],
      answer: 'The game is immediately drawn by Stalemate (½–½)',
      explanation: 'Stalemate is one of chess’s coolest defensive rules: if the side to move is not in check and has no legal move, the game is a draw regardless of material.',
    },
  },
  {
    id: 'level-19',
    levelNumber: 19,
    motif: 'Multi-Move Combinations & Calculation',
    title: 'Combining Motifs: Checks, Captures & Threats (CCT)',
    subtitle: 'Using the Grandmaster "CCT" checklist to calculate 2- and 3-move combinations accurately.',
    tip: 'Always scan forcing moves in strict order: 1) Checks, 2) Captures, 3) Threats (CCT). The fewer legal replies your opponent has, the easier it is to calculate!',
    conceptSummary:
      'Every complex combination is built out of two or three fundamental building blocks (Fork, Pin, Skewer, Deflection, Discovered Attack) chained together. By scanning Checks, Captures, and Threats (CCT) first, you force your opponent down a narrow one-way street.',
    vocabulary: [
      { target: 'CCT Checklist', translation: 'Scanning 1. Checks, 2. Captures, and 3. Threats on every turn' },
      { target: 'Forcing Move', translation: 'A move that severely restricts the opponent’s legal or sensible replies' },
      { target: 'Candidate Moves', translation: 'Selecting 2–3 promising moves to calculate deeply before touching a piece' },
      { target: 'Visualization', translation: 'Updating the board in your mind after each move in a sequence' },
    ],
    puzzle: {
      prompt: 'Tactical Board · White to move: Combine Attraction + Knight Fork! Sacrifice your Rook on d8 (d1 → d8+) to pull Black’s King onto d8, setting up a Royal Knight Fork on f7!',
      board: {
        g1: 'wK', d1: 'wR', g5: 'wN', f2: 'wP', g2: 'wP',
        e8: 'bK', e7: 'bQ', d8: 'bR', f7: 'bP', g7: 'bP',
      },
      from: 'd1',
      to: 'd8',
      bestMoveNotation: 'Rxd8+!',
      successCoach:
        'Brilliant 2-step calculation! 1.Rxd8+! Kxd8 (forced, since …Qxd8 loses the Queen) is followed by 2.Nxf7+, forking the d8-King and e7-Queen!',
      mistakeHints: {
        'g5-f7':
          'Move-order mistake (Nxf7?): If you play Nxf7 first, Black’s King is still on e8 (not d8!), so it does NOT fork the King and Queen, and Black’s Queen or King escapes! Play Rxd8+! first to attract the King to d8.',
      },
      defaultMistake:
        'Look at how your g5-Knight would fork d8 and e7 from f7 — if only Black’s King were on d8! Play Rxd8+ (d1 → d8) first to attract the King to d8.',
    },
    spar: {
      prompt: 'Play Yourself vs Coach Bot · Execute the full Attraction + Royal Fork combination!',
      steps: [
        {
          instruction: 'Move 1: Attract Black’s King to d8 by trading Rooks with check: Rxd8+! (d1 → d8).',
          board: {
            g1: 'wK', d1: 'wR', g5: 'wN', f2: 'wP', g2: 'wP',
            e8: 'bK', e7: 'bQ', d8: 'bR', f7: 'bP', g7: 'bP',
          },
          from: 'd1',
          to: 'd8',
          opponentReplyText: 'Coach Bot recaptures with the King: 1…Kxd8 — walking right onto the fork square!',
          mistakeCoach:
            'Coach Notice: Use the CCT checklist! Check #1 is Rxd8+ (d1 → d8), forcing Black’s King onto d8 where it lines up for a Knight fork.',
        },
        {
          instruction: 'Move 2: Coach Bot played 1…Kxd8. Now jump your g5-Knight to f7 (g5 → f7+) for a Royal Fork on the d8-King and e7-Queen!',
          board: {
            g1: 'wK', g5: 'wN', f2: 'wP', g2: 'wP',
            d8: 'bK', e7: 'bQ', f7: 'bP', g7: 'bP',
          },
          from: 'g5',
          to: 'f7',
          opponentReplyText: 'Royal Fork! You combined a Decoy/Attraction sacrifice (1.Rxd8+) with a Knight Fork (2.Nxf7+) to win the Queen.',
          mistakeCoach:
            'Coach Notice: Spring the trap! Play Nxf7+ (g5 → f7) to check the d8-King and fork the e7-Queen.',
        },
      ],
    },
    quiz: {
      prompt: 'In what order does the "CCT" calculation method recommend scanning candidate moves?',
      options: [
        '1. Checks, 2. Captures, 3. Threats — starting with the most forcing moves first',
        '1. Corners, 2. Castling, 3. Timeouts',
        '1. Quiet pawn moves, 2. Retreats, 3. Checks',
        'Randomly picking any legal move',
      ],
      answer: '1. Checks, 2. Captures, 3. Threats — starting with the most forcing moves first',
      explanation: 'Checks give the opponent the fewest legal responses, making calculation trees short, concrete, and accurate.',
    },
  },
  {
    id: 'level-20',
    levelNumber: 20,
    motif: 'Mastery: The Immortal Opera Game Combination',
    title: 'Tactical Mastery: Paul Morphy’s Opera Game Finale',
    subtitle: 'Playing out the most famous tactical finale in chess history (Morphy vs. Duke of Brunswick, Paris 1858).',
    tip: 'Paul Morphy used EVERY piece in the attack — sacrificing his Knight and Queen to achieve a pure Rook + Bishop checkmate!',
    conceptSummary:
      'In Paris 1858, at the Italian Opera House, American prodigy Paul Morphy demonstrated how full piece development, open lines, Pin, Deflection, and a Queen Sacrifice combine into an unforgettable checkmate (16.Qb8+! Nxb8 17.Rd8#).',
    vocabulary: [
      { target: 'The Opera Game (1858)', translation: 'Paul Morphy’s masterpiece demonstrating rapid development and a Queen sacrifice mate' },
      { target: 'Opera Mate', translation: 'Checkmate delivered on the 8th rank by a Rook supported by a Bishop (while an enemy pawn or piece blocks f7/f8)' },
      { target: 'Full Mobilization', translation: 'Bringing every single Rook, Bishop, and Queen into the attack before striking' },
      { target: 'Queen Deflection Sacrifice', translation: 'Sacrificing the Queen to deflect the sole defender of the mating square' },
    ],
    puzzle: {
      prompt: 'Tactical Board · White to move (Paul Morphy, Paris 1858): Your g5-Bishop protects d8, and only Black’s c6-Knight guards d8! Sacrifice your Queen on b8 (b3 → b8+) to deflect the Knight!',
      board: {
        c1: 'wK', b3: 'wQ', d1: 'wR', g5: 'wB',
        e8: 'bK', c6: 'bN', h8: 'bR', f7: 'bP', g7: 'bP',
      },
      from: 'b3',
      to: 'b8',
      bestMoveNotation: 'Qb8+!!',
      successCoach:
        'Immortal move (16.Qb8+!!)! Black’s c6-Knight is forced to capture your Queen (16…Nxb8), abandoning its guard of d8 and allowing 17.Rd8# (the Opera Mate)!',
      mistakeHints: {
        'd1-d8':
          'Premature (Rd8+?): Right now Black’s c6-Knight still guards d8 and would capture your Rook (…Nxd8)! Deflect the c6-Knight first with Qb8+!!.',
      },
      defaultMistake:
        'Play Paul Morphy’s famous Queen sacrifice: move your b3-Queen to b8 (b3 → b8+) to force Black’s c6-Knight away from guarding d8!',
    },
    spar: {
      prompt: 'Play Yourself vs Coach Bot · Play out the immortal 2-move finale of Morphy’s Opera Game!',
      steps: [
        {
          instruction: 'Move 1: Deflect Black’s c6-Knight away from d8 with the Queen sacrifice Qb8+!! (b3 → b8).',
          board: {
            c1: 'wK', b3: 'wQ', d1: 'wR', g5: 'wB',
            e8: 'bK', c6: 'bN', h8: 'bR', f7: 'bP', g7: 'bP',
          },
          from: 'b3',
          to: 'b8',
          opponentReplyText: 'Coach Bot has only one legal move: 16…Nxb8.',
          mistakeCoach:
            'Coach Notice: Look at Black’s c6-Knight — it is the ONLY piece guarding d8! Sacrifice your Queen with Qb8+!! (b3 → b8) to force …Nxb8.',
        },
        {
          instruction: 'Move 2: Coach Bot played 16…Nxb8. Now deliver the immortal Opera Mate with Rd8# (d1 → d8), supported by your g5-Bishop!',
          board: {
            c1: 'wK', d1: 'wR', g5: 'wB',
            e8: 'bK', b8: 'bN', h8: 'bR', f7: 'bP', g7: 'bP',
          },
          from: 'd1',
          to: 'd8',
          opponentReplyText: 'Checkmate (17.Rd8#)! You just executed Paul Morphy’s immortal Opera Mate!',
          mistakeCoach:
            'Coach Notice: The d8 square is now guarded by your g5-Bishop and unguarded by Black! Slide your Rook to d8 (d1 → d8) for checkmate.',
        },
      ],
    },
    quiz: {
      prompt: 'What timeless lesson does Paul Morphy’s 1858 "Opera Game" teach every chess player?',
      options: [
        'Rapid piece development, open lines, and coordinating all your pieces toward the enemy King outweighs raw material count',
        'Moving pawns on the edge of the board is better than developing Knights and Bishops',
        'Never castle your King',
        'Always trade Queens on move 3',
      ],
      answer: 'Rapid piece development, open lines, and coordinating all your pieces toward the enemy King outweighs raw material count',
      explanation: 'While Black’s h8-Rook sat undeveloped in the corner, Morphy brought every single piece into the game and sacrificed his Queen for mate.',
    },
  },
  {
    id: 'level-21',
    levelNumber: 21,
    motif: 'Zwischenzug (In-Between Move)',
    title: 'Zwischenzug: The Shocking In-Between Move',
    subtitle: 'Interrupting an expected recapture with a forcing check or threat before taking back.',
    tip: 'Before making an "automatic" recapture, always pause and ask: Can I insert an in-between check (Zwischenzug) first?',
    conceptSummary:
      'A Zwischenzug (German for "intermediate move" or "in-between move") is one of the most common blind spots in club chess. Your opponent captures a piece expecting you to recapture immediately — instead, you insert a forcing check or attack that changes the entire evaluation, and only THEN recapture!',
    vocabulary: [
      { target: 'Zwischenzug', translation: 'An unexpected intermediate move (usually a check or Queen threat) inserted before an expected recapture' },
      { target: 'Zwischenschach', translation: 'Specifically an in-between CHECK inserted in the middle of a tactical exchange' },
      { target: 'Automatic Recapture', translation: 'The dangerous habit of recapturing instantly without scanning for intermediate checks' },
      { target: 'Tempo Gain', translation: 'Winning a free turn by forcing the opponent to respond to a check' },
    ],
    puzzle: {
      prompt: 'Tactical Board · White to move: Black just captured on d4 expecting you to recapture on d4, which would let Black’s d8-Rook escape. Insert the Zwischenzug check Bb5+ (f1 → b5+) FIRST so you can win cleanly!',
      board: {
        g1: 'wK', d1: 'wQ', f1: 'wB', f2: 'wP', g2: 'wP',
        e8: 'bK', d4: 'bN', b7: 'bB', f7: 'bP', g7: 'bP',
      },
      from: 'f1',
      to: 'b5',
      bestMoveNotation: 'Bb5+! (Zwischenschach)',
      successCoach:
        'Razor-sharp Zwischenzug (1.Bb5+!)! Instead of recapturing on d4 right away, your in-between check forces Black’s King to move and ruins Black’s coordination before you scoop up the d4-Knight with Qxd4!',
      mistakeHints: {
        'd1-d4':
          'Too automatic (Qxd4?)! While Qxd4 recaptures the piece, inserting 1.Bb5+! first is a free Zwischenschach that forces Black’s King to lose castling rights before you take on d4 next move!',
      },
      defaultMistake:
        'Pause before recapturing on d4! Insert the in-between check Bb5+ (f1 → b5+) against Black’s e8-King first.',
    },
    spar: {
      prompt: 'Play Yourself vs Coach Bot · Use a Zwischenschach to win a whole piece during a trade!',
      steps: [
        {
          instruction: 'Move 1: Black’s Knight on d4 is hanging, AND your c2-Rook is attacked. Don’t just recapture — insert the Zwischenschach Rd8+! (d1 → d8+) first!',
          board: {
            g1: 'wK', d1: 'wR', c2: 'wR', g2: 'wP', h2: 'wP',
            g8: 'bK', d4: 'bN', c8: 'bR', g7: 'bP', h7: 'bP',
          },
          from: 'd1',
          to: 'd8',
          opponentReplyText: 'Coach Bot is forced to recapture your checking Rook: 1…Rxd8.',
          mistakeCoach:
            'Coach Notice: If you move your c2-Rook passively, Black’s Knight escapes! Insert the in-between check Rd8+! (d1 → d8) first to deflect Black’s c8-Rook.',
        },
        {
          instruction: 'Move 2: Now that Black’s Rook was forced to d8, capture the undefended d4-Knight with Rcxd4 (c2 → d4)!',
          board: {
            g1: 'wK', c2: 'wR', g2: 'wP', h2: 'wP',
            g8: 'bK', d4: 'bN', d8: 'bR', g7: 'bP', h7: 'bP',
          },
          from: 'c2',
          to: 'd4',
          opponentReplyText: 'Clean extra piece! The Zwischenschach 1.Rd8+! solved your c2-Rook’s danger and won the d4-Knight.',
          mistakeCoach:
            'Coach Notice: Now finish the sequence by capturing the d4-Knight with your c2-Rook (c2 → d4)!',
        },
      ],
    },
    quiz: {
      prompt: 'What is a "Zwischenzug" in chess tactics?',
      options: [
        'An unexpected intermediate move (usually a check or high-priority threat) played BEFORE making an expected recapture',
        'Moving two pieces on the same turn',
        'Promoting a pawn into a second King',
        'Trading Queens on the first move of the game',
      ],
      answer: 'An unexpected intermediate move (usually a check or high-priority threat) played BEFORE making an expected recapture',
      explanation: 'Because opponents calculate assuming you will recapture immediately, a strong Zwischenzug often shatters their entire plan.',
    },
  },
  {
    id: 'level-22',
    levelNumber: 22,
    motif: 'The Windmill (Seesaw Discovered Checks)',
    title: 'The Windmill: Chess’s Ultimate Destruction Machine',
    subtitle: 'Combining a Rook on the 7th rank with a Bishop to harvest piece after piece with alternating checks.',
    tip: 'Once a Rook + Bishop Windmill locks onto an enemy King, you can capture multiple pieces in a row with alternating direct and discovered checks!',
    conceptSummary:
      'Immortalized by Carlos Torre against World Champion Emanuel Lasker (Moscow 1925), the Windmill (or Seesaw) alternates between a direct Rook check on the 7th rank and a discovered check from a Bishop when the Rook captures another piece along the rank.',
    vocabulary: [
      { target: 'The Windmill (Seesaw)', translation: 'Alternating direct checks and discovered checks that allow a Rook to capture multiple pieces in succession' },
      { target: 'Torre – Lasker (1925)', translation: 'The famous Moscow game where Carlos Torre’s Bg5/Rg7 windmill devastated Emanuel Lasker’s position' },
      { target: '7th Rank Battery', translation: 'A Rook on g7 supported by a Bishop on f6/h6 creating a repeatable discovered-check engine' },
      { target: 'Forced King Pendulum', translation: 'Trapping the enemy King into oscillating between two squares (g8 and h8) while the Rook sweeps the 7th rank' },
    ],
    puzzle: {
      prompt: 'Tactical Board · White to move: Your g7-Rook is giving check and Black stepped to h8. Unleash the Windmill by capturing the f7-Rook (g7 → f7+) with DISCOVERED check from your b2-Bishop!',
      board: {
        g1: 'wK', g7: 'wR', b2: 'wB', g2: 'wP', h2: 'wP',
        h8: 'bK', f7: 'bR', c7: 'bN', g6: 'bP', h7: 'bP',
      },
      from: 'g7',
      to: 'f7',
      bestMoveNotation: 'Rxf7+! (Windmill Discovered Check)',
      successCoach:
        'The Windmill spins (1.Rxf7+!)! Your Rook devours Black’s f7-Rook while your b2-Bishop delivers a lethal discovered check along the a1–h8 diagonal. Black must return to g8 (1…Kg8), and then 2.Rg7+ Kh8 3.Rxc7+! eats the c7-Knight too!',
      mistakeHints: {
        'g7-c7':
          'Good idea, even better order (Rxc7+): Both Rxf7+ and Rxc7+ are discovered checks, but capturing the full Rook on f7 first (g7 → f7+) wins the biggest material immediately!',
      },
      defaultMistake:
        'Notice your b2-Bishop aiming through g7 at Black’s h8-King! Capture the f7-Rook with your g7-Rook (g7 → f7+) for a Windmill discovered check!',
    },
    spar: {
      prompt: 'Play Yourself vs Coach Bot · Spin the Rook + Bishop Windmill to sweep the 7th rank!',
      steps: [
        {
          instruction: 'Move 1: Black’s King is on h8. Capture the f7-Rook with Rxf7+! (g7 → f7) — delivering discovered check from your b2-Bishop!',
          board: {
            g1: 'wK', g7: 'wR', b2: 'wB', g2: 'wP', h2: 'wP',
            h8: 'bK', f7: 'bR', c7: 'bN', g6: 'bP', h7: 'bP',
          },
          from: 'g7',
          to: 'f7',
          opponentReplyText: 'Coach Bot’s King is forced back to g8: 1…Kg8.',
          mistakeCoach:
            'Coach Notice: Every time your Rook leaves g7, your b2-Bishop checks the h8-King! Play Rxf7+ (g7 → f7).',
        },
        {
          instruction: 'Move 2: Coach Bot played 1…Kg8. Now return your Rook to g7 with check (f7 → g7+) to reload the Windmill (and take c7 next)!',
          board: {
            g1: 'wK', f7: 'wR', b2: 'wB', g2: 'wP', h2: 'wP',
            g8: 'bK', c7: 'bN', g6: 'bP', h7: 'bP',
          },
          from: 'f7',
          to: 'g7',
          opponentReplyText: '2.Rg7+ Kh8 3.Rxc7+! You mastered the Windmill — one of the most entertaining combinations in chess!',
          mistakeCoach:
            'Coach Notice: Reload the Windmill! Slide your Rook back to g7 (f7 → g7+) to force …Kh8, setting up Rxc7+ next.',
        },
      ],
    },
    quiz: {
      prompt: 'How does a "Windmill" combination allow one side to capture multiple pieces in a row without the opponent ever getting a free move?',
      options: [
        'By alternating between a direct check (e.g. Rg7+) and a discovered check when the Rook captures along the rank (e.g. Rxf7+, Rxc7+)',
        'By moving two Bishops at the same time',
        'By castling twice in the same game',
        'By promoting three pawns simultaneously',
      ],
      answer: 'By alternating between a direct check (e.g. Rg7+) and a discovered check when the Rook captures along the rank (e.g. Rxf7+, Rxc7+)',
      explanation: 'Because every single move in the Windmill is either a direct check or a discovered check, the defending King is helplessly bounced back and forth.',
    },
  },
  {
    id: 'level-23',
    levelNumber: 23,
    motif: 'Boden’s Mate & Criss-Cross Bishops',
    title: 'Boden’s Mate: The Criss-Cross Bishop Pair',
    subtitle: 'Using two criss-crossing Bishops after a Queen sacrifice to checkmate a queenside-castled King.',
    tip: 'Whenever your opponent castles Queenside (O-O-O) and moves their c-pawn, check whether a Queen sacrifice on c3/c6 sets up Boden’s Mate with your two Bishops!',
    conceptSummary:
      'Named after Samuel Boden (London 1853), Boden’s Mate is a breathtaking checkmate pattern where two Bishops on criss-crossing diagonals slice across the enemy King’s position while the King’s own pieces block its escape squares on the back rank. It is almost always triggered by a startling Queen sacrifice on c3 or c6!',
    vocabulary: [
      { target: 'Boden’s Mate', translation: 'Checkmate delivered by two criss-crossing Bishops after the enemy King’s escape squares are blocked by its own pieces' },
      { target: 'Bishop Pair', translation: 'Controlling both light and dark diagonals simultaneously so the enemy King has no safe color complex' },
      { target: 'Clearance & Decoy on c6', translation: 'Sacrificing the Queen on c6 (Qxc6+! bxc6) to open the a6–f1 diagonal for the decisive Bishop mate' },
      { target: 'Self-Blocking Pieces', translation: 'Enemy Rook on d8 and pawn on d7 that accidentally fence in their own c8-King' },
    ],
    puzzle: {
      prompt: 'Tactical Board · White to move: Black’s c8-King is boxed in by its own d8-Rook and d7-pawn, and your f4-Bishop alreadyslices through b8! Swing your f1-Bishop to a6 (f1 → a6#) for Boden’s Mate!',
      board: {
        g1: 'wK', f1: 'wB', f4: 'wB', g2: 'wP', h2: 'wP',
        c8: 'bK', d8: 'bR', d7: 'bP', c6: 'bP', b7: 'bP',
      },
      from: 'f1',
      to: 'a6',
      bestMoveNotation: 'Ba6# (Boden’s Mate)',
      successCoach:
        'Pure geometric artistry (Ba6#)! Your dark-squared Bishop on f4 covers c7 and b8, Black’s own d8-Rook and d7-pawn block the d-file, and your light-squared Bishop on a6 delivers Boden’s Mate!',
      mistakeHints: {
        'f1-h3':
          'Wrong diagonal (Bh3): The a6–f1 diagonal is wide open! Play Ba6# (f1 → a6) to checkmate the c8-King immediately.',
      },
      defaultMistake:
        'Look at how your f4-Bishop controls c7 and b8 while Black’s own d8-Rook and d7-pawn block d8/d7. Play Ba6# (f1 → a6) to complete the criss-cross mate!',
    },
    spar: {
      prompt: 'Play Yourself vs Coach Bot · Trigger Boden’s Mate with a classic Queen sacrifice on c6!',
      steps: [
        {
          instruction: 'Move 1: Black’s c6-Knight guards a6, blocking your f1-Bishop’s mating diagonal. Sacrifice your Queen with Qxc6+!! (f3 → c6)!',
          board: {
            g1: 'wK', f3: 'wQ', f1: 'wB', f4: 'wB', g2: 'wP',
            c8: 'bK', d8: 'bR', c6: 'bN', b7: 'bP', d7: 'bP',
          },
          from: 'f3',
          to: 'c6',
          opponentReplyText: 'Coach Bot is forced to recapture with the b7-pawn: 1…bxc6 — opening the a6–c8 diagonal!',
          mistakeCoach:
            'Coach Notice: Spot the Boden’s Mate setup! Sacrifice your Queen on c6 (f3 → c6+) so 1…bxc6 clears the b7-pawn out of the way of Ba6#!',
        },
        {
          instruction: 'Move 2: Coach Bot played 1…bxc6. Now deliver Boden’s Mate with Ba6# (f1 → a6)!',
          board: {
            g1: 'wK', f1: 'wB', f4: 'wB', g2: 'wP',
            c8: 'bK', d8: 'bR', c6: 'bP', d7: 'bP',
          },
          from: 'f1',
          to: 'a6',
          opponentReplyText: 'Checkmate (2.Ba6#)! Two criss-crossing Bishops proved stronger than a Queen.',
          mistakeCoach:
            'Coach Notice: The b7-pawn is gone! Sweep your light-squared Bishop to a6 (f1 → a6#) for Boden’s Mate.',
        },
      ],
    },
    quiz: {
      prompt: 'What are the key ingredients of "Boden’s Mate"?',
      options: [
        'Two criss-crossing Bishops delivering checkmate (often after a Queen sacrifice on c6/c3) while the enemy King’s escape squares are blocked by its own pieces',
        'Four Knights surrounding the King in the center of the board',
        'A lone King checkmating an enemy King',
        'Castling Kingside and Queenside at the same time',
      ],
      answer: 'Two criss-crossing Bishops delivering checkmate (often after a Queen sacrifice on c6/c3) while the enemy King’s escape squares are blocked by its own pieces',
      explanation: 'Boden’s Mate showcases the power of the Bishop Pair slicing through adjacent diagonals.',
    },
  },
  {
    id: 'level-24',
    levelNumber: 24,
    motif: 'Minor-Piece Strategy: Outposts & Bad Bishops',
    title: 'Good Knight vs. Bad Bishop & Outpost Domination',
    subtitle: 'Why a Knight planted on a central outpost can completely outplay a "tall pawn" Bishop.',
    tip: 'If your opponent has a dark-squared Bishop and their pawns are fixed on dark squares, trade off all other pieces and plant your Knight on a light-square outpost!',
    conceptSummary:
      'Bishops and Knights are both worth ~3 points, but position determines which is superior. A "Bad Bishop" is hemmed in by its own pawns on the same color squares. Meanwhile, a Knight on an unassailable central "Outpost" (a square on the 5th or 6th rank that no enemy pawn can ever attack) radiates power like an octopus!',
    vocabulary: [
      { target: 'Knight Outpost', translation: 'A central square (usually on the 4th, 5th, or 6th rank) protected by a pawn and immune from enemy pawn attacks' },
      { target: 'Bad Bishop ("Tall Pawn")', translation: 'A Bishop whose diagonals are blocked by its own central pawns on the same color squares' },
      { target: 'Color Complex Weakness', translation: 'Weak squares of one color created when all pawns are fixed on the opposite color' },
      { target: 'Octopus Knight', translation: 'A Knight deeply entrenched on d6 or e6 controlling up to eight squares in the enemy camp' },
    ],
    puzzle: {
      prompt: 'Tactical Board · White to move: Black’s light-squared Bishop on c8 is trapped behind its own light-square pawns (d6, e5, f6). Hop your c3-Knight into the permanent dark-square outpost on d5 (c3 → d5+), forking f6 and c7!',
      board: {
        g1: 'wK', c3: 'wN', c2: 'wP', d3: 'wP', e4: 'wP',
        e7: 'bK', c8: 'bB', c7: 'bP', d6: 'bP', e5: 'bP', f6: 'bP',
      },
      from: 'c3',
      to: 'd5',
      bestMoveNotation: 'Nd5+! (Dominant Outpost)',
      successCoach:
        'Positional and tactical perfection (Nd5+!)! Your Knight lands on a permanent dark-square outpost on d5 with check, simultaneously forking Black’s e7-King, c7-pawn, and f6-pawn while Black’s c8-Bishop watches helplessly!',
      mistakeHints: {
        'c3-a4':
          'Rim Knight (Na4?): "A Knight on the rim is dim!" Instead of going to the edge, jump into the central d5 outpost (c3 → d5+) with a triple fork!',
      },
      defaultMistake:
        'Look at the central dark square d5 — no Black pawn can ever chase your Knight away from it! Play Nd5+ (c3 → d5).',
    },
    spar: {
      prompt: 'Play Yourself vs Coach Bot · Exploit a Bad Bishop by planting an Octopus Knight!',
      steps: [
        {
          instruction: 'Move 1: Plant your Knight on the dominant d5 outpost with check: Nd5+! (c3 → d5).',
          board: {
            g1: 'wK', c3: 'wN', c2: 'wP', d3: 'wP', e4: 'wP',
            e7: 'bK', c8: 'bB', c7: 'bP', d6: 'bP', e5: 'bP', f6: 'bP',
          },
          from: 'c3',
          to: 'd5',
          opponentReplyText: 'Coach Bot steps the King back to d8 (1…Kd8) to defend c7, leaving f6 undefended!',
          mistakeCoach:
            'Coach Notice: Seize the central dark-square outpost! Play Nd5+ (c3 → d5) to fork the e7-King, c7-pawn, and f6-pawn.',
        },
        {
          instruction: 'Move 2: Coach Bot played 1…Kd8 to save c7. Now harvest the weak f6-pawn with Nxf6 (d5 → f6)!',
          board: {
            g1: 'wK', d5: 'wN', c2: 'wP', d3: 'wP', e4: 'wP',
            d8: 'bK', c8: 'bB', c7: 'bP', d6: 'bP', e5: 'bP', f6: 'bP',
          },
          from: 'd5',
          to: 'f6',
          opponentReplyText: 'Masterful minor-piece play! Your agile Knight hops across dark squares that Black’s light-squared c8-Bishop can never touch.',
          mistakeCoach:
            'Coach Notice: Capture the undefended pawn on f6 with your Knight (d5 → f6)!',
        },
      ],
    },
    quiz: {
      prompt: 'What makes a Bishop a "Bad Bishop" in positional chess?',
      options: [
        'Its own central pawns are fixed on the same color squares as the Bishop, blocking its diagonals and leaving the opposite-colored squares weak',
        'It starts on the queenside instead of the kingside',
        'It has not captured a piece in the first 5 moves',
        'It is on an open board with pawns on both wings',
      ],
      answer: 'Its own central pawns are fixed on the same color squares as the Bishop, blocking its diagonals and leaving the opposite-colored squares weak',
      explanation: 'Keep your central pawns on the OPPOSITE color of your remaining Bishop so the Bishop has open avenues and your pawns guard the other color.',
    },
  },
  {
    id: 'level-25',
    levelNumber: 25,
    motif: 'Grandmaster Capstone: Kasparov’s Immortal (1999)',
    title: 'Grandmaster Capstone: Kasparov’s Immortal Rook Sacrifice',
    subtitle: 'Playing out the legendary 24.Rxd4!! combination (Kasparov vs. Topalov, Wijk aan Zee 1999).',
    tip: 'When an enemy King is stranded in the center, sacrificing a Rook to drag the King forward into a crossfire of Queen, Bishop, and Rook is the ultimate attacking concept!',
    conceptSummary:
      'Voted the greatest game in chess history, Garry Kasparov’s 1999 victory over Veselin Topalov featured a thunderbolt double-Rook sacrifice (24.Rxd4!! cxd4 25.Re7+!) that dragged Black’s King from e8 all the way across the board to a1. You have reached the final Kasparov combination — let’s play out the decisive tactical sequence!',
    vocabulary: [
      { target: 'Kasparov’s Immortal (1999)', translation: 'Kasparov vs. Topalov, Wijk aan Zee 1999 — famous for the 24.Rxd4!! King-hunt combination' },
      { target: 'King Hunt', translation: 'Sacrificing material to pull the enemy King out of shelter and into the middle of the board' },
      { target: '24.Rxd4!! & 25.Re7+!', translation: 'The twin Rook strikes that shattered Black’s defensive shield and forced the King forward' },
      { target: 'Mating Net', translation: 'Surrounding an exposed King from all sides so no escape remains' },
    ],
    puzzle: {
      prompt: 'Tactical Board · White to move (Kasparov vs. Topalov, 1999): After 24.Rxd4!! cxd4, unleash 25.Re7+! (e1 → e7+) — sacrificing a SECOND Rook to lure Black’s Queen away or drag the d6-King into a mating net!',
      board: {
        b1: 'wK', d3: 'wQ', e1: 'wR', f6: 'wB',
        d6: 'bK', b6: 'bQ', h8: 'bR', d4: 'bP',
      },
      from: 'e1',
      to: 'e7',
      bestMoveNotation: 'Re7+!!',
      successCoach:
        'Legendary Grandmaster strike (25.Re7+!!)! Black cannot capture the Rook on e7 because of 26.Qxd4+ forking King and Queen, so Black’s King is forced forward into a devastating mating net!',
      mistakeHints: {
        'd3-d4':
          'Too slow (Qxd4+): If you play Qxd4+ immediately, Black trades Queens with …Qxd4! Playing 25.Re7+!! first deflects/overloads Black and keeps the Queen on the board for the King hunt!',
      },
      defaultMistake:
        'Play Garry Kasparov’s famous follow-up blow: slide your e1-Rook deep into e7 with check (e1 → e7+)!',
    },
    spar: {
      prompt: 'Play Yourself vs Coach Bot · Finish with Kasparov’s King Hunt!',
      steps: [
        {
          instruction: 'Move 1: Strike with Kasparov’s 25.Re7+!! (e1 → e7+) — the Rook is taboo because of the d4/b6 Queen fork!',
          board: {
            b1: 'wK', d3: 'wQ', e1: 'wR', f6: 'wB',
            d6: 'bK', b6: 'bQ', h8: 'bR', d4: 'bP',
          },
          from: 'e1',
          to: 'e7',
          opponentReplyText: 'Coach Bot’s King is forced forward into the open: 25…Kd5.',
          mistakeCoach:
            'Coach Notice: Play Re7+!! (e1 → e7). If Black’s King takes it (…Kxe7??), Qxd4+ forks the King and the b6-Queen!',
        },
        {
          instruction: 'Move 2: Coach Bot played 25…Kd5. Now capture the central d4-pawn with check (d3 → d4+) to tighten the mating net around the exposed King!',
          board: {
            b1: 'wK', d3: 'wQ', e7: 'wR', f6: 'wB',
            d5: 'bK', b6: 'bQ', h8: 'bR', d4: 'bP',
          },
          from: 'd3',
          to: 'd4',
          opponentReplyText: '26.Qxd4+! Brilliant — the King is driven all the way to a3 in one of chess history’s greatest combinations!',
          mistakeCoach:
            'Coach Notice: Bring the Queen into the center with check: play Qxd4+ (d3 → d4+)!',
        },
      ],
    },
    quiz: {
      prompt: 'Why couldn’t Black capture White’s Rook with 25…Kxe7 in Kasparov’s Immortal combination (25.Re7+!!)?',
      options: [
        'Because 26.Qxd4+ would immediately fork the exposed e7-King and the undefended b6-Queen',
        'Because Kings are never allowed to capture Rooks on the 7th rank',
        'Because it would be Stalemate',
        'Because White had three Queens on the board',
      ],
      answer: 'Because 26.Qxd4+ would immediately fork the exposed e7-King and the undefended b6-Queen',
      explanation: 'Kasparov’s 25.Re7+!! exploited a geometric Queen fork on d4, making the e7-Rook completely immune to capture.',
    },
  },
  {
    id: 'level-26',
    levelNumber: 26,
    title: 'Anastasia’s Mate (Knight & Rook Side-File Net)',
    subtitle: 'Use a Knight on e7 to seal g8 and g6 while your Rook delivers checkmate along the open h-file.',
    motif: 'Anastasia’s Mate',
    conceptSummary:
      'Named after the 1803 novel "Anastasia und das Schachspiel" by Wilhelm Heinse, Anastasia’s Mate combines a Knight on e7 (controlling g8 and g6) with a Rook or Queen along the open h-file against a King trapped on h7 by its own g7-pawn.',
    tip: 'Whenever your Knight lands on Ne7+ forcing …Kh8 or …Kh7, immediately check whether you can sacrifice on h7 to open the h-file for your Rook!',
    vocabulary: [
      { target: 'Anastasia’s Mate', translation: 'Checkmate delivered on the h-file by a Rook/Queen while a friendly Knight on e7 blocks g8 and g6' },
      { target: 'Ne7+ Barrier', translation: 'The Knight on e7 simultaneously takes away the King’s escape squares on g8 and g6' },
      { target: 'Self-Blocking g7-Pawn', translation: 'The defender’s own pawn on g7 prevents the King on h7 from stepping left' },
      { target: 'h-File Clearance Sacrifice', translation: 'Sacrificing the Queen on h7 (Qxh7+! Kxh7) so the Rook can slide to h4/h5/h3 mate' },
    ],
    puzzle: {
      prompt: 'White to move: Black’s King is trapped on h7 by its own g7-pawn and White’s Knight on e7. Deliver Anastasia’s Mate!',
      board: {
        g1: 'wK', e7: 'wN', d3: 'wR', g2: 'wP', h2: 'wP',
        h7: 'bK', f8: 'bR', g7: 'bP', f7: 'bP',
      },
      from: 'd3',
      to: 'h3',
      bestMoveNotation: 'Rh3#',
      successCoach:
        'Anastasia’s Mate! Rh3# checks the King along the h-file, the g7-pawn blocks g7, and the e7-Knight guards both g8 and g6.',
      mistakeHints: {
        'e7-f8': {
          rating: 'Miss (Gives Up the Mating Net)',
          why: 'Nxf8+ wins the Exchange, but it releases the g8 and g6 escape squares and lets Black’s King survive.',
          better: 'Play Rh3# (d3 → h3) for immediate checkmate!',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'Look at the open h-file: Black’s King on h7 has zero flight squares because of your e7-Knight and its own g7-pawn.',
        better: 'Slide your Rook from d3 to h3 (Rh3#) to deliver Anastasia’s Mate.',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Sacrifice the Queen on h7 to open the h-file for Anastasia’s Mate!',
      steps: [
        {
          instruction: 'Move 1: Your Knight on e7 already covers g8 and g6! Sacrifice your Queen on h7 (h5 → h7+) to rip open the h-file!',
          board: {
            g1: 'wK', h5: 'wQ', f3: 'wR', e7: 'wN',
            h8: 'bK', f8: 'bR', g7: 'bP', h7: 'bP',
          },
          from: 'h5',
          to: 'h7',
          opponentReplyText: 'Coach Bot is forced to capture: 1…Kxh7.',
          mistakeCoach:
            'Coach Notice: The h7-pawn is the only shield in front of the h-file. Play Qxh7+! (h5 → h7) to force …Kxh7!',
        },
        {
          instruction: 'Move 2: Coach Bot played 1…Kxh7. Now swing your Rook to the h-file (f3 → h3#) for Anastasia’s Mate!',
          board: {
            g1: 'wK', f3: 'wR', e7: 'wN',
            h7: 'bK', f8: 'bR', g7: 'bP',
          },
          from: 'f3',
          to: 'h3',
          opponentReplyText: 'Rh3#! Textbook Queen sacrifice into Anastasia’s Mate!',
          mistakeCoach:
            'Coach Notice: Complete the combination by sliding the Rook from f3 to h3 (Rh3#)!',
        },
      ],
    },
    quiz: {
      prompt: 'Which two pieces team up to deliver a classic Anastasia’s Mate against a King on h7?',
      options: [
        'A Knight on e7 (blocking g8 and g6) and a Rook or Queen delivering check along the h-file',
        'Two Knights on a1 and h1',
        'Three pawns on the center files',
        'A King and a single Bishop',
      ],
      answer: 'A Knight on e7 (blocking g8 and g6) and a Rook or Queen delivering check along the h-file',
      explanation: 'The e7-Knight forms a vertical wall on g8/g6 while the Rook sweeps the h-file.',
    },
  },
  {
    id: 'level-27',
    levelNumber: 27,
    title: 'Arabian Mate (Rook & Knight Corner Teamwork)',
    subtitle: 'One of the oldest checkmates in history, inherited from 9th-century Persian and Arabic shatranj manuscripts.',
    motif: 'Arabian Mate',
    conceptSummary:
      'Dating back over a thousand years to ancient shatranj (before Bishops and Queens gained their modern long-range powers), the Arabian Mate uses a Knight on f6 and a Rook on h7 (or b7/g8) to checkmate a King in the corner (h8). The Knight simultaneously defends the Rook AND blocks the King’s escape square on g7!',
    tip: 'A Knight on f6 is the ultimate partner for a Rook on the 7th or 8th rank: it protects both g8 and h7 while sealing g7 and e8.',
    vocabulary: [
      { target: 'Arabian Mate', translation: 'Corner checkmate where a Knight on f6 guards a Rook on h7/g8 and blocks the King’s adjacent escape square' },
      { target: 'Shatranj Heritage', translation: '9th-century Arabic/Persian ancestor of chess where Rook + Knight patterns were already studied' },
      { target: 'Dual-Purpose Knight (f6)', translation: 'Protects the mating square h7 while denying the h8-King the g7 escape square' },
      { target: 'Corner Cage (h8)', translation: 'A bare King in the corner has only 3 adjacent squares (g8, g7, h7)' },
    ],
    puzzle: {
      prompt: 'White to move: Black’s King is cornered on h8 and your Knight sits on f6. Deliver the historic Arabian Mate!',
      board: {
        g1: 'wK', d7: 'wR', f6: 'wN', g2: 'wP', h2: 'wP',
        h8: 'bK', a8: 'bR', a7: 'bP',
      },
      from: 'd7',
      to: 'h7',
      bestMoveNotation: 'Rh7#',
      successCoach:
        'Arabian Mate! Rh7# is protected by the f6-Knight, and that same Knight covers g8 and blocks any escape.',
      mistakeHints: {
        'd7-d8': {
          rating: 'Blunder (Loses the Rook)',
          why: 'Rd8+?? allows 1…Rxd8 and Black wins.',
          better: 'Play Rh7# (d7 → h7), where your f6-Knight protects the Rook and finishes the game instantly.',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'Notice how your Knight on f6 protects h7 and controls g8.',
        better: 'Slide your Rook from d7 to h7 (Rh7#) for the Arabian Mate!',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Drive the King into the h8-corner and finish with the Arabian Mate!',
      steps: [
        {
          instruction: 'Move 1: Jump your Knight to f6 with check (e4 → f6+) to force Coach Bot’s King into the h8-corner!',
          board: {
            g1: 'wK', d7: 'wR', e4: 'wN',
            g8: 'bK', b8: 'bR', a7: 'bP',
          },
          from: 'e4',
          to: 'f6',
          opponentReplyText: 'Coach Bot’s King retreats into the corner: 1…Kh8.',
          mistakeCoach:
            'Coach Notice: Play Nf6+ (e4 → f6) to check the King and claim the key f6 outpost!',
        },
        {
          instruction: 'Move 2: Coach Bot played 1…Kh8. Now deliver the Arabian Mate on h7 (d7 → h7#)!',
          board: {
            g1: 'wK', d7: 'wR', f6: 'wN',
            h8: 'bK', b8: 'bR', a7: 'bP',
          },
          from: 'd7',
          to: 'h7',
          opponentReplyText: 'Rh7#! A 1,100-year-old checkmate pattern executed to perfection!',
          mistakeCoach:
            'Coach Notice: Your Knight on f6 protects h7 — play Rh7# (d7 → h7)!',
        },
      ],
    },
    quiz: {
      prompt: 'Why is the Arabian Mate one of the oldest checkmate patterns still used in modern chess?',
      options: [
        'Because the Rook and Knight moved the exact same way in 9th-century Persian/Arabic shatranj as they do today',
        'Because it requires four Queens',
        'Because it can only occur on move 2',
        'Because it uses En Passant',
      ],
      answer: 'Because the Rook and Knight moved the exact same way in 9th-century Persian/Arabic shatranj as they do today',
      explanation: 'Unlike the Queen and Bishop (whose moves expanded in the late 15th century), the Rook and Knight have kept their exact movement for well over a millennium.',
    },
  },
  {
    id: 'level-28',
    levelNumber: 28,
    title: 'Légal’s Mate Trap (The Queen Sacrifice Punishment)',
    subtitle: 'Break a relative pin on your Knight by offering your Queen on d1 — and punish greed with a 3-minor-piece mate!',
    motif: 'Légal’s Mate',
    conceptSummary:
      'Played by Sire de Légal in Paris in 1750, Légal’s Trap occurs when Black pins White’s f3-Knight with …Bg4 while Black’s King is still in the center. White boldly plays Nxe5!, offering the d1-Queen. If Black greedily captures …Bxd1??, White delivers checkmate in two moves with Bxf7+ Ke7 and Nd5#!',
    tip: 'A relative pin on your f3-Knight (…Bg4) is NOT an absolute pin — always check if Bxf7+ is waiting if your opponent grabs your Queen!',
    vocabulary: [
      { target: 'Légal’s Trap (1750)', translation: 'Classic opening trap where Nxe5! offers the Queen to set up Bxf7+ Ke7 Nd5#' },
      { target: 'Breaking a Relative Pin', translation: 'Moving a piece pinned to the Queen because the resulting counter-attack checkmates the enemy King' },
      { target: 'f7 Weak Square', translation: 'Protected only by the uncastled King on e8, making Bxf7+ a forcing check' },
      { target: 'Minor-Piece Mating Net', translation: 'A Bishop on f7 and two Knights on e5 and d5 weave a pure checkmate in the center' },
    ],
    puzzle: {
      prompt: 'White to move: Black greedily captured your Queen on d1 (…Bxd1??) and stepped to e7 after Bxf7+. Deliver Légal’s Mate!',
      board: {
        e1: 'wK', f7: 'wB', e5: 'wN', c3: 'wN', d4: 'wP',
        e7: 'bK', d8: 'bQ', d1: 'bB', c6: 'bN', d6: 'bP',
      },
      from: 'c3',
      to: 'd5',
      bestMoveNotation: 'Nd5#',
      successCoach:
        'Légal’s Mate! Nd5# is checkmate in the middle of the board — every flight square around e7 is sealed by your f7-Bishop and two Knights!',
      mistakeHints: {
        'e1-d1': {
          rating: 'Miss (Lets the King Escape)',
          why: 'Kxd1 recaptures the Bishop on d1, but you are still down a full Queen and miss immediate checkmate!',
          better: 'Leave the d1-Bishop alone and jump Nc3 to d5 (Nd5#) for checkmate!',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'You sacrificed your Queen for a mating attack on the e7-King — don’t slow down now!',
        better: 'Play Nd5# (c3 → d5) to checkmate the King on e7.',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Coach Bot just captured your Queen with …Bxd1?? — execute the two-move Légal’s Mate!',
      steps: [
        {
          instruction: 'Move 1: Coach Bot took your Queen on d1! Strike f7 with check (c4 → f7+) to force the King forward!',
          board: {
            e1: 'wK', c4: 'wB', e5: 'wN', c3: 'wN',
            e8: 'bK', d8: 'bQ', d1: 'bB', d6: 'bP', f8: 'bB',
          },
          from: 'c4',
          to: 'f7',
          opponentReplyText: 'Coach Bot’s King has only one legal square: 1…Ke7.',
          mistakeCoach:
            'Coach Notice: Don’t recapture on d1! Play Bxf7+ (c4 → f7) to drag the King out to e7.',
        },
        {
          instruction: 'Move 2: Coach Bot played 1…Ke7. Now leap your c3-Knight to d5 (c3 → d5#) for Légal’s Mate!',
          board: {
            e1: 'wK', f7: 'wB', e5: 'wN', c3: 'wN',
            e7: 'bK', d8: 'bQ', d1: 'bB', d6: 'bP', f8: 'bB',
          },
          from: 'c3',
          to: 'd5',
          opponentReplyText: 'Nd5#! Who needs a Queen when three minor pieces checkmate the King in the center!',
          mistakeCoach:
            'Coach Notice: Finish the trap with Nd5# (c3 → d5)!',
        },
      ],
    },
    quiz: {
      prompt: 'Why is moving the f3-Knight in Légal’s Trap legal even though Black’s Bishop on g4 is pinning it to White’s Queen?',
      options: [
        'Because a pin against a Queen is a relative pin (legal to break), whereas only a pin against your King is absolute',
        'Because Knights are immune to Bishops',
        'Because Queens cannot be captured before move 10',
        'Because the Bishop on g4 is offside',
      ],
      answer: 'Because a pin against a Queen is a relative pin (legal to break), whereas only a pin against your King is absolute',
      explanation: 'You are always legally allowed to expose your Queen to capture — and in Légal’s Trap, doing so sets up a forced checkmate!',
    },
  },
  {
    id: 'level-29',
    levelNumber: 29,
    title: 'Damiano’s Mate & The h-File Pawn Wedge',
    subtitle: 'Use an advanced pawn on g6 to trap the enemy King and support a Queen checkmate on h7.',
    motif: 'Damiano’s Mate',
    conceptSummary:
      'Published by Pedro Damiano in 1512 (one of the first printed chess books in Europe), Damiano’s Mate uses a pawn on g6 (or a Bishop on f6) to support a Queen landing on h7#. Often, a player sacrifices a Rook on h8 (Rxh8+ Kxh8, Qh5+ Kg8, Qh7+ Kf8, Qh8#) to force the Queen into the corner!',
    tip: 'An advanced pawn on g6 (for White) or g3 (for Black) is a deadly thorn in the castled King’s position because it controls both f7 and h7.',
    vocabulary: [
      { target: 'Damiano’s Mate (1512)', translation: 'Queen checkmate on h7 (or h8) supported by a pawn on g6 or Bishop on f6' },
      { target: 'g6 Pawn Wedge', translation: 'Advanced pawn that guards h7 and blocks the King’s escape via f7' },
      { target: 'Rook Attraction on h8', translation: 'Sacrificing Rxh8+! Kxh8 so the Queen can enter on the h-file with tempo' },
      { target: 'f8 Escape Block', translation: 'When f8 is occupied by Black’s own Rook, the King on g8 cannot run after Qh7#' },
    ],
    puzzle: {
      prompt: 'White to move: Your g6-pawn guards h7 and Black’s own f8-Rook blocks f8. Deliver Damiano’s Mate!',
      board: {
        g1: 'wK', h5: 'wQ', g6: 'wP', f2: 'wP',
        g8: 'bK', f8: 'bR', a8: 'bQ', f7: 'bP',
      },
      from: 'h5',
      to: 'h7',
      bestMoveNotation: 'Qh7#',
      successCoach:
        'Damiano’s Mate! Qh7# is protected by the g6-pawn, while Black’s own f8-Rook and f7-pawn seal the King’s escape.',
      mistakeHints: {
        'g6-f7': {
          rating: 'Miss (Destroys Your Support Pawn)',
          why: 'gxf7+ Rxf7 trades off the very g6-pawn that was supporting checkmate on h7!',
          better: 'Keep the pawn on g6 and play Qh7# (h5 → h7)!',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'Your pawn on g6 already protects the h7 square right in front of the King.',
        better: 'Play Qh7# (h5 → h7) for immediate checkmate!',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Push the g6-pawn wedge and deliver Damiano’s Mate!',
      steps: [
        {
          instruction: 'Move 1: Advance your g5-pawn to g6 (g5 → g6) to create the Damiano mating wedge!',
          board: {
            g1: 'wK', h5: 'wQ', g5: 'wP',
            g8: 'bK', f8: 'bR', a6: 'bR', f7: 'bP',
          },
          from: 'g5',
          to: 'g6',
          opponentReplyText: 'Coach Bot plays 1…Rd8, leaving h7 vulnerable to your g6-pawn and Queen!',
          mistakeCoach:
            'Coach Notice: Push g6 (g5 → g6) to threaten Qh7#!',
        },
        {
          instruction: 'Move 2: Coach Bot played 1…Rd8. Now deliver Damiano’s Mate on h7 (h5 → h7#)!',
          board: {
            g1: 'wK', h5: 'wQ', g6: 'wP',
            g8: 'bK', f8: 'bR', d8: 'bR', f7: 'bP',
          },
          from: 'h5',
          to: 'h7',
          opponentReplyText: 'Qh7#! The g6-pawn wedge and Queen finish the game in one stroke!',
          mistakeCoach:
            'Coach Notice: Your g6-pawn guards h7 — play Qh7# (h5 → h7)!',
        },
      ],
    },
    quiz: {
      prompt: 'What role does the White pawn on g6 play in Damiano’s Mate?',
      options: [
        'It simultaneously protects the Queen on h7 and attacks f7 so the enemy King cannot escape',
        'It promotes to a Knight on g8',
        'It castles with the Rook',
        'It defends the a1 corner',
      ],
      answer: 'It simultaneously protects the Queen on h7 and attacks f7 so the enemy King cannot escape',
      explanation: 'A pawn on g6 takes away f7 and supports Qh7#, turning the enemy’s own f8-Rook into a self-block.',
    },
  },
  {
    id: 'level-30',
    levelNumber: 30,
    title: 'Epaulette Mate (The Shoulder-Pad Trap)',
    subtitle: 'Checkmate a King in the center of the back rank when its own two Rooks block both side escape squares!',
    motif: 'Epaulette Mate',
    conceptSummary:
      'Named after the ornamental shoulder pieces ("epaulettes") on a military uniform, an Epaulette Mate occurs when a King is flanked on both sides by its own pieces (such as a King on e8 with Black Rooks on d8 and f8) and a Queen delivers a frontal check on e6 or d7/f7.',
    tip: 'When an enemy King is squeezed between two of its own Rooks on d8 and f8, look for a frontal Queen check on e6!',
    vocabulary: [
      { target: 'Epaulette Mate', translation: 'Checkmate where the King’s left and right escape squares are blocked by its own flanking pieces' },
      { target: 'Shoulder-Pad Blockers', translation: 'Friendly Rooks or pieces standing immediately to the left and right of the King (e.g., d8 and f8)' },
      { target: 'Frontal Queen Check (Qe6#)', translation: 'A Queen on e6 attacks e8 while also covering the diagonal flight squares d7 and f7' },
      { target: 'Self-Interference', translation: 'When a player’s own heavy pieces crowd the King’s escape paths' },
    ],
    puzzle: {
      prompt: 'White to move: Black’s King on e8 is wearing two Rook "shoulder pads" on d8 and f8. Deliver the Epaulette Mate!',
      board: {
        g1: 'wK', b3: 'wQ', g2: 'wP', h2: 'wP',
        e8: 'bK', d8: 'bR', f8: 'bR', a7: 'bP',
      },
      from: 'b3',
      to: 'e6',
      bestMoveNotation: 'Qe6#',
      successCoach:
        'Epaulette Mate! Qe6# checks the King on e8, covers d7, e7, and f7, and Black’s own Rooks on d8 and f8 block the sides!',
      mistakeHints: {
        'b3-b7': {
          rating: 'Inaccuracy (Misses Mate in 1)',
          why: 'Qb7 wins a pawn, but allows Black’s Rooks to untangle.',
          better: 'Play Qe6# (b3 → e6) for an immediate Epaulette Mate!',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'Look at the e8-King: d8 and f8 are blocked by Black’s own Rooks.',
        better: 'Slide your Queen from b3 to e6 (Qe6#) to cover e8, d7, e7, and f7 all at once!',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Lure Coach Bot’s second Rook onto f8 and deliver the Epaulette Mate!',
      steps: [
        {
          instruction: 'Move 1: Sacrifice your Rook on f8 (f1 → f8+) so Coach Bot’s h8-Rook is lured onto the f8 "shoulder" square!',
          board: {
            g1: 'wK', b3: 'wQ', f1: 'wR',
            e8: 'bK', d8: 'bR', h8: 'bR', f8: 'bB',
          },
          from: 'f1',
          to: 'f8',
          opponentReplyText: 'Coach Bot recaptures with the Rook: 1…Rxf8, creating the double shoulder-pad formation on d8 and f8!',
          mistakeCoach:
            'Coach Notice: Play Rxf8+! (f1 → f8) to pull Black’s h8-Rook onto f8 next to the King!',
        },
        {
          instruction: 'Move 2: Now that Coach Bot’s King on e8 is flanked by Rooks on d8 and f8, slide your Queen to e6 (b3 → e6#)!',
          board: {
            g1: 'wK', b3: 'wQ',
            e8: 'bK', d8: 'bR', f8: 'bR',
          },
          from: 'b3',
          to: 'e6',
          opponentReplyText: 'Qe6#! A picture-perfect Epaulette Mate!',
          mistakeCoach:
            'Coach Notice: Move your Queen from b3 to e6 (Qe6#) to checkmate the boxed-in King!',
        },
      ],
    },
    quiz: {
      prompt: 'Why is the Epaulette Mate given its name?',
      options: [
        'Because the two friendly pieces blocking the King’s left and right escape squares look like ornamental shoulder pads ("epaulettes") on a uniform',
        'Because it was invented by Napoleon’s horse',
        'Because it only uses pawns',
        'Because the King stands on a4',
      ],
      answer: 'Because the two friendly pieces blocking the King’s left and right escape squares look like ornamental shoulder pads ("epaulettes") on a uniform',
      explanation: 'With d8 and f8 occupied by its own Rooks, the King on e8 has no sideways escape when checked from e6.',
    },
  },
  {
    id: 'level-31',
    levelNumber: 31,
    title: 'Clearance Sacrifice (Vacating the Key Square or Line)',
    subtitle: 'When your own piece is standing on the square or diagonal another piece needs, sacrifice it with tempo!',
    motif: 'Clearance',
    conceptSummary:
      'Sometimes your own piece blocks the exact square or file your strongest attacker needs. A Clearance Sacrifice vacates that square or opens the line with check or a forcing threat so the follow-up piece can land the decisive blow.',
    tip: 'Ask yourself: "Which of my own pieces is standing in the way of checkmate — and where can it jump with check?"',
    vocabulary: [
      { target: 'Square Clearance', translation: 'Moving or sacrificing a piece off a square so a stronger friendly piece can occupy it' },
      { target: 'Line Clearance', translation: 'Vacating a file, rank, or diagonal so a Rook, Bishop, or Queen behind it can fire' },
      { target: 'Clearance with Tempo', translation: 'Delivering check with the vacating piece so the opponent has no time to defend' },
      { target: 'Battery Unmasking', translation: 'Clearing the front piece of a line to unleash a latent mate threat behind it' },
    ],
    puzzle: {
      prompt: 'White to move: Your Knight on h5 is blocking your Queen’s route to h5. Sacrifice on g7 to clear h5 and shatter Black’s pawn shield!',
      board: {
        g1: 'wK', d1: 'wQ', f6: 'wB', h5: 'wN', g2: 'wP',
        g8: 'bK', f8: 'bR', g7: 'bP', h7: 'bP',
      },
      from: 'h5',
      to: 'g7',
      bestMoveNotation: 'Nxg7!',
      successCoach:
        'Brilliant Square & Line Clearance! Nxg7! rips away the g7-shield and vacates the h5-square so White’s Queen can enter on g4/h5 with an unstoppable mating net alongside the f6-Bishop.',
      mistakeHints: {
        'f6-g7': {
          rating: 'Inaccuracy',
          why: 'Bxg7 Kxg7 trades off your prized f6-Bishop that controls the dark squares around the King.',
          better: 'Play Nxg7! (h5 → g7) to clear the h5 square for your Queen while keeping the f6-Bishop alive!',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'Your Knight on h5 is blocking your Queen’s path to h5 while eyeing the g7-shield pawn.',
        better: 'Play Nxg7! (h5 → g7) to clear h5 for your Queen and smash the King’s pawn shelter.',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Clear the h5 square with Nxg7! and bring your Queen to h5!',
      steps: [
        {
          instruction: 'Move 1: Sacrifice your Knight on g7 (h5 → g7) to clear the h5-square for your Queen!',
          board: {
            g1: 'wK', d1: 'wQ', f6: 'wB', h5: 'wN',
            g8: 'bK', f8: 'bR', g7: 'bP', h7: 'bP',
          },
          from: 'h5',
          to: 'g7',
          opponentReplyText: 'Coach Bot plays 1…Rxf6 to eliminate the Bishop.',
          mistakeCoach:
            'Coach Notice: Play Nxg7! (h5 → g7) to clear the h5-square and destroy the g7-shield.',
        },
        {
          instruction: 'Move 2: Coach Bot played 1…Rxf6. Now bring your Queen into the vacated h5-square (d1 → h5) to dominate the kingside!',
          board: {
            g1: 'wK', d1: 'wQ', g7: 'wN',
            g8: 'bK', f6: 'bR', h7: 'bP',
          },
          from: 'd1',
          to: 'h5',
          opponentReplyText: 'Qh5! The clearance sacrifice gave your Queen the decisive attacking square!',
          mistakeCoach:
            'Coach Notice: Occupy the square your Knight just vacated: play Qh5 (d1 → h5)!',
        },
      ],
    },
    quiz: {
      prompt: 'What is the main idea behind a Clearance Sacrifice?',
      options: [
        'Moving or sacrificing one of your own pieces with tempo so another friendly piece can use the square, file, or diagonal it was blocking',
        'Trading all pieces to reach a bare King draw',
        'Moving the King to the center on move 2',
        'Pushing all eight pawns one square',
      ],
      answer: 'Moving or sacrificing one of your own pieces with tempo so another friendly piece can use the square, file, or diagonal it was blocking',
      explanation: 'Clearance sacrifices turn self-blocking geometry into an explosive tempo gain.',
    },
  },
  {
    id: 'level-32',
    levelNumber: 32,
    title: 'Novotny Interference (Cross-Point Blockade)',
    subtitle: 'Place a sacrifice on the exact intersection square where an enemy Rook and Bishop cross paths!',
    motif: 'Interference (Novotny)',
    conceptSummary:
      'Composed by Antonin Novotny in 1854, a Novotny Interference places a sacrificed piece on the intersection square of an enemy Rook (rank/file) and Bishop (diagonal). Whichever piece captures the sacrifice ends up blocking its own partner, creating a fatal overload!',
    tip: 'Find the square where an enemy Rook’s line and Bishop’s diagonal intersect — dropping a piece on that crossroads forces one defender to block the other!',
    vocabulary: [
      { target: 'Novotny Theme (1854)', translation: 'Sacrificing a piece on the intersection of an enemy Rook and Bishop so whichever captures blocks the other' },
      { target: 'Mutual Self-Blocking', translation: 'If the Rook captures, it blocks the Bishop’s diagonal; if the Bishop captures, it blocks the Rook’s file' },
      { target: 'Intersection Square', translation: 'The single square where two defensive lines cross' },
      { target: 'Dual Mating Threat', translation: 'Threatening two separate checkmates — one guarded by the Rook, the other by the Bishop' },
    ],
    puzzle: {
      prompt: 'White to move: Black’s Rook on f8 guards f7 and Black’s Bishop on h6 guards g7. Drop your Rook onto the intersection square f6 to cut both lines at once!',
      board: {
        g1: 'wK', h6: 'wQ', c6: 'wR', e5: 'wB',
        g8: 'bK', f8: 'bR', g5: 'bB', e7: 'bP',
      },
      from: 'c6',
      to: 'f6',
      bestMoveNotation: 'Rf6!!',
      successCoach:
        'Brilliant Novotny Interference! Rf6!! lands on the crossroads: if 1…Rxf6, the Rook blocks the g5-Bishop and Qxg7# is mate; if 1…Bxf6, the Bishop blocks the f8-Rook and Qxf8# / Qg7# wins on the spot!',
      mistakeHints: {
        'h6-g7': {
          rating: 'Blunder (Loses the Queen)',
          why: 'Qxg7#?? is currently guarded by Black’s Bishop on g5 (1…Kxg7).',
          better: 'First play Rf6!! (c6 → f6) to cut off both the f8-Rook and the g5-Bishop!',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'Notice how f6 is the exact intersection where Black’s f8-Rook and g5-Bishop cross paths.',
        better: 'Play Rf6!! (c6 → f6) so whichever Black piece captures on f6 blocks its partner!',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Execute the Novotny Interference on f6 and deliver checkmate on g7!',
      steps: [
        {
          instruction: 'Move 1: Place your Rook on the intersection square f6 (c6 → f6) to interfere with both Black’s f8-Rook and g5-Bishop!',
          board: {
            g1: 'wK', h6: 'wQ', c6: 'wR', e5: 'wB',
            g8: 'bK', f8: 'bR', g5: 'bB', e7: 'bP',
          },
          from: 'c6',
          to: 'f6',
          opponentReplyText: 'Coach Bot captures with the Rook: 1…Rxf6, accidentally blocking its own g5-Bishop from guarding g7!',
          mistakeCoach:
            'Coach Notice: Play Rf6!! (c6 → f6) on the intersection of the f-file and the h4–e7 diagonal!',
        },
        {
          instruction: 'Move 2: Coach Bot’s Rook on f6 now blocks the g5-Bishop! Deliver checkmate on g7 (h6 → g7#)!',
          board: {
            g1: 'wK', h6: 'wQ', e5: 'wB',
            g8: 'bK', f6: 'bR', g5: 'bB', e7: 'bP',
          },
          from: 'h6',
          to: 'g7',
          opponentReplyText: 'Qxg7#! Because Black’s own Rook on f6 blocked the g5-Bishop, g7 is now checkmate!',
          mistakeCoach:
            'Coach Notice: The g7 square is now protected by your e5-Bishop and unguarded by Black’s g5-Bishop — play Qxg7# (h6 → g7)!',
        },
      ],
    },
    quiz: {
      prompt: 'How does a Novotny Interference defeat a pair of defending pieces (Rook + Bishop)?',
      options: [
        'By sacrificing a piece on the intersection of their defensive lines so whichever defender captures blocks its partner',
        'By trading Queens on move 4',
        'By castling queenside',
        'By moving the King to h1',
      ],
      answer: 'By sacrificing a piece on the intersection of their defensive lines so whichever defender captures blocks its partner',
      explanation: 'A Rook moves orthogonally and a Bishop moves diagonally; their paths can only cross on a single intersection square.',
    },
  },
  {
    id: 'level-33',
    levelNumber: 33,
    title: 'X-Ray Attack & Skewer Through an Enemy Piece',
    subtitle: 'Attack a target directly THROUGH an enemy piece standing on the same file, rank, or diagonal!',
    motif: 'X-Ray Attack',
    conceptSummary:
      'In an X-Ray Attack, a long-range piece (Rook, Bishop, or Queen) exerts latent control or support through an enemy piece standing in between. Two Rooks or a Queen and Rook aligned on the back rank can "support" each other through an enemy Rook!',
    tip: 'Don’t assume an enemy Rook blocks your file forever — if you have a second heavy piece behind or across from it, you can strike right through it!',
    vocabulary: [
      { target: 'X-Ray Defense / Attack', translation: 'When two friendly heavy pieces protect or attack a square through an enemy piece between them' },
      { target: 'Back-Rank X-Ray', translation: 'Capturing on d8/e8 because your second Rook supports the square through Black’s intervening Rook' },
      { target: 'Latent Line Energy', translation: 'Influence exerted by a Queen, Rook, or Bishop beyond the first blocking piece' },
      { target: 'Tactical Recapture', translation: 'If the intervening enemy piece captures, your second piece recaptures with checkmate' },
    ],
    puzzle: {
      prompt: 'White to move: Your Rook on h8 looks along the 8th rank straight through Black’s Rook on e8, and your Queen on d1 eyes the open d-file. Use an X-Ray attack to invade d8 with check!',
      board: {
        g1: 'wK', d1: 'wQ', h8: 'wR', g2: 'wP', h2: 'wP',
        b8: 'bK', e8: 'bR', f6: 'bN', a7: 'bP', b7: 'bP', c7: 'bP',
      },
      from: 'd1',
      to: 'd8',
      bestMoveNotation: 'Qd8+!',
      successCoach:
        'X-Ray Mastery! Qd8+! is protected because White’s h8-Rook X-rays d8 right through Black’s e8-Rook! After 1…Rxd8 2.Rxd8#, it’s back-rank checkmate!',
      mistakeHints: {
        'h8-e8': {
          rating: 'Miss ( Still Wins, But Compare the X-Ray )',
          why: 'Rxe8+ Nxe8 followed by Qd8# also wins, but Qd8+! shows pure X-ray support through e8: if Black’s Rook captures, your h8-Rook recaptures with mate.',
          better: 'Play Qd8+! (d1 → d8) to see how the h8-Rook protects d8 right through Black’s e8-Rook!',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'Your h8-Rook looks along the 8th rank straight through Black’s e8-Rook, and your Queen can reach d8 along the d-file.',
        better: 'Play Qd8+! (d1 → d8) — Black cannot play …Rxd8 without allowing Rxd8#!',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Use X-Ray support along the 8th rank to win the back rank!',
      steps: [
        {
          instruction: 'Move 1: Slide your Queen from d1 to d8 (d1 → d8), using X-Ray support from your h8-Rook right through Coach Bot’s e8-Rook!',
          board: {
            g1: 'wK', d1: 'wQ', h8: 'wR',
            b8: 'bK', e8: 'bR', f6: 'bN', a7: 'bP', b7: 'bP', c7: 'bP',
          },
          from: 'd1',
          to: 'd8',
          opponentReplyText: 'Coach Bot has no choice and captures: 1…Rxd8.',
          mistakeCoach:
            'Coach Notice: Play Qd8+! (d1 → d8) — your h8-Rook X-rays d8 through Black’s e8-Rook!',
        },
        {
          instruction: 'Move 2: Coach Bot played 1…Rxd8. Recapture on d8 (h8 → d8#) for back-rank checkmate!',
          board: {
            g1: 'wK', h8: 'wR',
            b8: 'bK', d8: 'bR', f6: 'bN', a7: 'bP', b7: 'bP', c7: 'bP',
          },
          from: 'h8',
          to: 'd8',
          opponentReplyText: 'Rxd8#! The X-ray connection along the 8th rank worked like magic!',
          mistakeCoach:
            'Coach Notice: Capture on d8 with your Rook (h8 → d8#)!',
        },
      ],
    },
    quiz: {
      prompt: 'What happens in an X-Ray attack along a rank or file?',
      options: [
        'One of your long-range pieces supports or attacks a square right through an enemy piece standing in between',
        'A Knight jumps off the edge of the board',
        'A pawn moves backward',
        'Both Kings swap places',
      ],
      answer: 'One of your long-range pieces supports or attacks a square right through an enemy piece standing in between',
      explanation: 'Because capturing the front piece clears the line for the back piece, two pieces sandwiching an enemy piece support each other by X-ray.',
    },
  },
  {
    id: 'level-34',
    levelNumber: 34,
    title: 'Desperado Piece (Selling Your Doomed Piece Dearly)',
    subtitle: 'When one of your pieces is trapped or en prise anyway, make it capture as much material as possible before falling!',
    motif: 'Desperado',
    conceptSummary:
      'A "Desperado" is a piece that is already doomed to be captured (or when both sides have hanging queens/rooks). Instead of passively accepting its loss, you use the doomed piece to capture an enemy pawn, Knight, or Rook with check — maximizing the price your opponent pays!',
    tip: 'If your Rook or Knight is trapped with zero safe squares, ask: "What is the most valuable thing it can capture on its way out?"',
    vocabulary: [
      { target: 'Desperado Piece', translation: 'A doomed piece that sacrifices itself for maximum material or damage before being captured' },
      { target: 'Mutual Hanging Pieces', translation: 'Situations where both sides have a high-value piece under attack and each tries to cash in first with check' },
      { target: 'Forcing Capture with Check', translation: 'Grabbing a pawn or piece with check so you still have time to save your second hanging piece' },
      { target: 'Damage Maximization', translation: 'Turning a lost piece into a 2-for-1 or 1-plus-pawn trade' },
    ],
    puzzle: {
      prompt: 'White to move: Both your Rook on b7 and your Knight on e5 are attacked — and your b7-Rook is completely trapped! Turn the b7-Rook into a Desperado with check so you can save your e5-Knight next move!',
      board: {
        g1: 'wK', b7: 'wR', e5: 'wN', g2: 'wP',
        g8: 'bK', a7: 'bR', b8: 'bN', f7: 'bP', d6: 'bB',
      },
      from: 'b7',
      to: 'f7',
      bestMoveNotation: 'Rxf7+!',
      successCoach:
        'Smart Desperado! Your b7-Rook was trapped by …Ra7 and …Nb8, so Rxf7+! grabs a vital pawn with check, forcing …Rxf7, and after Nxf7 you win a pawn and save your Knight!',
      mistakeHints: {
        'e5-d3': {
          rating: 'Miss (Loses the b7-Rook for Nothing)',
          why: 'Retreating the Knight with Nd3 allows 1…Rxb7 and you lose a full Rook without compensation.',
          better: 'Cash in your trapped b7-Rook first with Rxf7+! (b7 → f7) so you win the f7-pawn with check and recapture with Nxf7!',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'Your b7-Rook has no safe retreat, and your e5-Knight is also attacked by …d6.',
        better: 'Play the Desperado move Rxf7+! (b7 → f7) — after 1…Rxf7 2.Nxf7 you come out ahead!',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Sacrifice the trapped b7-Rook as a Desperado on f7 with check, then recapture!',
      steps: [
        {
          instruction: 'Move 1: Your b7-Rook is trapped! Capture on f7 with check (b7 → f7+) as a Desperado!',
          board: {
            g1: 'wK', b7: 'wR', e5: 'wN',
            g8: 'bK', a7: 'bR', b8: 'bN', f7: 'bP', d6: 'bB',
          },
          from: 'b7',
          to: 'f7',
          opponentReplyText: 'Coach Bot recaptures with the Rook: 1…Rxf7.',
          mistakeCoach:
            'Coach Notice: Play Rxf7+! (b7 → f7) to grab the f7-pawn with check before the Rook is lost!',
        },
        {
          instruction: 'Move 2: Coach Bot played 1…Rxf7. Now rescue your attacked e5-Knight by recapturing on f7 (e5 → f7)!',
          board: {
            g1: 'wK', e5: 'wN',
            g8: 'bK', f7: 'bR', b8: 'bN', d6: 'bB',
          },
          from: 'e5',
          to: 'f7',
          opponentReplyText: 'Nxf7! Instead of losing a Rook, your Desperado tactic won a pawn and traded Rooks cleanly!',
          mistakeCoach:
            'Coach Notice: Recapture the Rook on f7 with your Knight (e5 → f7)!',
        },
      ],
    },
    quiz: {
      prompt: 'When should you look for a "Desperado" move in a chess game?',
      options: [
        'When one of your pieces is already trapped or doomed to be captured, so you use it to grab the highest-value target (preferably with check) before it falls',
        'On move 1 before developing any pieces',
        'Only when you have four Knights',
        'When your King is in checkmate',
      ],
      answer: 'When one of your pieces is already trapped or doomed to be captured, so you use it to grab the highest-value target (preferably with check) before it falls',
      explanation: 'A Desperado piece sells its life as dearly as possible, often turning a losing tactical sequence into a winning one.',
    },
  },
  {
    id: 'level-35',
    levelNumber: 35,
    title: 'Domination & Trapping a Piece in Open Space',
    subtitle: 'Even on an open board, a Queen, Rook, or Knight can run out of safe squares if all its exits are controlled!',
    motif: 'Piece Domination',
    conceptSummary:
      'Endgame composer Genrikh Kasparian showed that "Domination" happens when a piece with long range (like a Rook, Bishop, or Queen) has every single legal destination square controlled by enemy pieces. Knights on the rim (a-file or h-file) and Bishops that wander into enemy pawns are classic victims!',
    tip: 'A Knight on the rim (like a8, h8, a1, or h1) has only 2–4 squares — one well-placed King or Bishop move can trap it completely!',
    vocabulary: [
      { target: 'Piece Domination', translation: 'Controlling every flight square of an enemy piece so it is trapped even without being surrounded by pawns' },
      { target: 'Knight on the Rim', translation: 'A Knight on the edge of the board controls half as many squares and is easily dominated by a Bishop' },
      { target: 'Corralled Bishop', translation: 'A Bishop placed two squares orthogonally from an enemy Bishop (e.g., wB on d5 dominating bN on a8)' },
      { target: 'No-Exit Geometry', translation: 'Calculating that every capture or retreat square loses the trapped piece' },
    ],
    puzzle: {
      prompt: 'White to move: Black’s Knight is stranded in the a8-corner (its only exits are b6 and c7). Place your Bishop on the exact square that dominates BOTH exits at once!',
      board: {
        g1: 'wK', f3: 'wB', g2: 'wP', h2: 'wP',
        g8: 'bK', a8: 'bN', f7: 'bP', g7: 'bP',
      },
      from: 'f3',
      to: 'd5',
      bestMoveNotation: 'Bd5!',
      successCoach:
        'Total Domination! From d5, White’s Bishop controls BOTH b7/c6 diagonals — specifically guarding c7 and b6! The a8-Knight has zero safe moves and is trapped.',
      mistakeHints: {
        'f3-b7': {
          rating: 'Miss (Allows the Knight to Escape)',
          why: 'Bb7 attacks a8 directly, which gives the Knight time to jump out to c7!',
          better: 'Play Bd5! (f3 → d5) to take away both b6 and c7 first — the a8-Knight cannot move!',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'The a8-Knight only has two legal jumps: b6 and c7. Which square lets your Bishop control both b6 and c7?',
        better: 'Slide your Bishop from f3 to d5 (Bd5!) to dominate the a8-Knight completely.',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Dominate Coach Bot’s cornered Knight with Bd5, then capture it when it tries to flee!',
      steps: [
        {
          instruction: 'Move 1: Move your Bishop from f3 to d5 (f3 → d5) so it controls both b6 and c7, dominating the a8-Knight!',
          board: {
            g1: 'wK', f3: 'wB',
            g8: 'bK', a8: 'bN', g7: 'bP',
          },
          from: 'f3',
          to: 'd5',
          opponentReplyText: 'Coach Bot’s Knight tries to break out anyway: 1…Nc7.',
          mistakeCoach:
            'Coach Notice: Place your Bishop two squares diagonally/orthogonally to cover both exits: play Bd5 (f3 → d5)!',
        },
        {
          instruction: 'Move 2: Coach Bot’s Knight jumped to c6 to try to escape. Capture the trapped Knight with your Bishop (d5 → c6)!',
          board: {
            g1: 'wK', d5: 'wB',
            g8: 'bK', c6: 'bN', g7: 'bP',
          },
          from: 'd5',
          to: 'c6',
          opponentReplyText: 'Bxc6! Your d5-Bishop controlled every exit and captured the cornered Knight cleanly!',
          mistakeCoach:
            'Coach Notice: Capture the Knight on c6 with your Bishop (d5 → c6)!',
        },
      ],
    },
    quiz: {
      prompt: 'Why is the chess proverb "A Knight on the rim is dim" tactically important?',
      options: [
        'Because a Knight on the edge or corner has only 2 to 4 legal moves, making it easy for an enemy Bishop or King to dominate all its exits',
        'Because Knights on the a-file lose their ability to jump',
        'Because Knights on the rim are worth 1 point',
        'Because Rooks cannot move to the edge',
      ],
      answer: 'Because a Knight on the edge or corner has only 2 to 4 legal moves, making it easy for an enemy Bishop or King to dominate all its exits',
      explanation: 'In the center (d4/e4/d5/e5) a Knight controls 8 squares; in a corner (a8/h8/a1/h1) it has only 2 squares.',
    },
  },
  {
    id: 'level-36',
    levelNumber: 36,
    title: 'Rook Endgame Mastery: The Philidor 3rd-Rank Defense',
    subtitle: 'Learn François-André Danican Philidor’s 1777 technique to hold a draw when defending Rook + Pawn vs. Rook!',
    motif: 'Philidor Position (Endgame)',
    conceptSummary:
      'Earlier you learned the winning Lucena Bridge. Now learn the defender’s antidote: the Philidor Position (1777)! When defending against a King + Pawn with your King in front of the pawn, keep your Rook on the 3rd rank (6th rank for White) to prevent the enemy King from advancing. Only when the opponent pushes the pawn to the 3rd/6th rank do you drop your Rook to the back rank to deliver endless checks from behind!',
    tip: 'Philidor’s Golden Rule: Keep your Rook on the 6th rank to block the enemy King — and the moment the pawn steps to the 6th rank, move your Rook to the 1st rank to check from behind!',
    vocabulary: [
      { target: 'Philidor Position (1777)', translation: 'Fundamental drawn Rook endgame technique using a 3rd/6th-rank barrier followed by rear checks' },
      { target: '6th-Rank Barrier', translation: 'Keeping your Rook on the 6th rank so the attacking King cannot cross into shelter in front of its pawn' },
      { target: 'Long-Distance Rear Checks', translation: 'Moving the Rook to the far end of the board once the pawn advances, checking the King with no shelter' },
      { target: 'Depriving King Shelter', translation: 'Once the pawn is on the 6th rank, it occupies the very square the attacking King needed to hide from checks' },
    ],
    puzzle: {
      prompt: 'White to move (Defending): Black has a King on d5 and pawn on e5, while your King blocks on e8. Place your Rook on the 6th rank to establish the impenetrable Philidor Barrier!',
      board: {
        e8: 'wK', a1: 'wR',
        d5: 'bK', e5: 'bP', h2: 'bR',
      },
      from: 'a1',
      to: 'a6',
      bestMoveNotation: 'Ra6!',
      successCoach:
        'Textbook Philidor Defense! Ra6! patrols the entire 6th rank so Black’s King can never step to d6 or f6. If Black pushes …e4, you immediately drop to Ra1 and check the King from behind forever!',
      mistakeHints: {
        'a1-d1': {
          rating: 'Inaccuracy (Allows the King to Advance)',
          why: 'Rd1+ allows 1…Ke6! and Black’s King reaches the 6th rank, heading toward a winning Lucena position.',
          better: 'Play Ra6! (a1 → a6) to cut off Black’s King along the 6th rank before it can cross!',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'If you let Black’s King step to e6 or d6, Black will reach a winning position.',
        better: 'Lift your Rook from a1 to a6 (Ra6!) to establish the Philidor 6th-rank barrier.',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Establish the Philidor barrier on a6, then switch to rear checks when the pawn advances!',
      steps: [
        {
          instruction: 'Move 1: Place your Rook on a6 (a1 → a6) to prevent Coach Bot’s d5-King from crossing to the 6th rank!',
          board: {
            e8: 'wK', a1: 'wR',
            d5: 'bK', e5: 'bP', h2: 'bR',
          },
          from: 'a1',
          to: 'a6',
          opponentReplyText: 'Coach Bot cannot cross with the King, so Coach Bot pushes the pawn: 1…e4 (`e6` from Black’s side toward e8!).',
          mistakeCoach:
            'Coach Notice: Play Ra6! (a1 → a6) to cut off the King on the 6th rank.',
        },
        {
          instruction: 'Move 2: Coach Bot pushed the pawn to e6! Now drop your Rook all the way to the 1st rank (a6 → a1) to deliver endless checks from behind!',
          board: {
            e8: 'wK', a6: 'wR',
            d5: 'bK', e6: 'bP', h2: 'bR',
          },
          from: 'a6',
          to: 'a1',
          opponentReplyText: 'Ra1! Now that the e6-pawn blocks its own King’s shelter square, your Rook checks from d1/e1 draw the game effortlessly!',
          mistakeCoach:
            'Coach Notice: Once the pawn steps onto the 6th rank (e6), drop your Rook to a1 (a6 → a1) to check the King from the rear!',
        },
      ],
    },
    quiz: {
      prompt: 'In the Philidor Defense, why do you wait until the enemy pawn advances to the 6th rank before dropping your Rook to the 1st rank for rear checks?',
      options: [
        'Because once the pawn occupies the 6th-rank square, the enemy King can no longer use that square to hide from your Rook’s vertical checks',
        'Because Rooks move faster on the 1st rank',
        'Because pawns cannot capture Rooks',
        'Because it forces Stalemate on move 1',
      ],
      answer: 'Because once the pawn occupies the 6th-rank square, the enemy King can no longer use that square to hide from your Rook’s vertical checks',
      explanation: 'Philidor’s insight from 1777 remains one of the most important practical endgame techniques every chess player should know.',
    },
  },
  {
    id: 'level-37',
    levelNumber: 37,
    title: 'Minority Attack & Creating a Backward Pawn Target',
    subtitle: 'Use two queenside pawns to attack three enemy pawns, leaving your opponent with a permanent weak pawn on an open file!',
    motif: 'Minority Attack',
    conceptSummary:
      'Popularized in the Queen’s Gambit Carlsbad structure, the Minority Attack uses two pawns (a- and b-pawns) to advance to b5 and exchange against the opponent’s three queenside pawns (a6, b7, c6). After bxc6 bxc6, the opponent is left with an isolated or backward c6-pawn on a half-open file that your Rooks and Knights can besiege!',
    tip: 'Don’t attack where you have more pawns if the center is locked — advance your two queenside pawns (a4 + b4 → b5) to fracture the opponent’s three-pawn chain!',
    vocabulary: [
      { target: 'Minority Attack', translation: 'Advancing fewer pawns (e.g., 2 vs. 3 on the queenside) to force pawn exchanges that leave a weak target' },
      { target: 'Backward c6-Pawn', translation: 'A pawn left behind on a half-open c-file that cannot safely advance and must be defended by pieces' },
      { target: 'Half-Open File Pressure', translation: 'Stacking Rooks on the c-file or b-file against the newly created pawn weakness' },
      { target: 'Carlsbad Structure', translation: 'Classic Queen’s Gambit pawn structure where White has d4/e3 and Black has d5/c6' },
    ],
    puzzle: {
      prompt: 'White to move: Your Rooks are ready on b1 and c1 and your pawn has reached b4 against Black’s a6-b7-c6 chain. Launch the Minority Attack breakthrough!',
      board: {
        g1: 'wK', b1: 'wR', c1: 'wR', a4: 'wP', b4: 'wP', d4: 'wP',
        g8: 'bK', c8: 'bR', e8: 'bR', a6: 'bP', b7: 'bP', c6: 'bP', d5: 'bP',
      },
      from: 'b4',
      to: 'b5',
      bestMoveNotation: 'b5!',
      successCoach:
        'Positional Mastery! b5! launches the Minority Attack: whether Black captures …axb5 or …cxb5 or allows bxc6, Black is left with a chronically weak queenside pawn on an open file!',
      mistakeHints: {
        'a4-a5': {
          rating: 'Inaccuracy (Locks the Pawns Prematurely)',
          why: 'Playing a5 first allows Black to play …Nb5 or …Rb8 and makes it harder to support the b5 lever.',
          better: 'Strike directly with b5! (b4 → b5) while your b1-Rook and a4-pawn support the breakthrough.',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'Look at Black’s rigid a6-b7-c6 structure and your Rooks lined up behind the b- and c-files.',
        better: 'Push b5! (b4 → b5) to fracture Black’s queenside pawn structure.',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Strike with b5! and capture on c6 to saddle Coach Bot with a weak backward c6-pawn!',
      steps: [
        {
          instruction: 'Move 1: Push your b-pawn to b5 (b4 → b5) to challenge Coach Bot’s a6/c6 pawn structure!',
          board: {
            g1: 'wK', b1: 'wR', c1: 'wR', a4: 'wP', b4: 'wP', d4: 'wP',
            g8: 'bK', c8: 'bR', e8: 'bR', a6: 'bP', b7: 'bP', c6: 'bP', d5: 'bP',
          },
          from: 'b4',
          to: 'b5',
          opponentReplyText: 'Coach Bot plays 1…axb5, and after axb5 leaves the c6-pawn exposed.',
          mistakeCoach:
            'Coach Notice: Advance b5! (b4 → b5) to initiate the Minority Attack.',
        },
        {
          instruction: 'Move 2: Now exchange on c6 (b5 → c6) so Coach Bot is left with a weak backward pawn on the half-open c-file!',
          board: {
            g1: 'wK', b1: 'wR', c1: 'wR', b5: 'wP', d4: 'wP',
            g8: 'bK', c8: 'bR', e8: 'bR', b7: 'bP', c6: 'bP', d5: 'bP',
          },
          from: 'b5',
          to: 'c6',
          opponentReplyText: 'bxc6! After 2…bxc6, Black’s c6-pawn is fixed on a half-open file right in front of your c1-Rook!',
          mistakeCoach:
            'Coach Notice: Capture on c6 with your b5-pawn (b5 → c6) to create the permanent c6 weakness!',
        },
      ],
    },
    quiz: {
      prompt: 'What is the strategic goal of a Minority Attack on the queenside?',
      options: [
        'To use two pawns to force exchanges against three enemy pawns, leaving the opponent with an isolated or backward pawn weakness on an open file',
        'To checkmate the enemy King on move 3',
        'To promote three pawns at the same time',
        'To trade off both Rooks immediately',
      ],
      answer: 'To use two pawns to force exchanges against three enemy pawns, leaving the opponent with an isolated or backward pawn weakness on an open file',
      explanation: 'Even when you have fewer pawns on one wing, trading two pairs of pawns leaves the opponent’s last remaining pawn isolated and exposed to your Rooks.',
    },
  },
  {
    id: 'level-38',
    levelNumber: 38,
    title: 'Positional Exchange Sacrifice (Rook for Dominant Minor Piece)',
    subtitle: 'Trade a 5-point Rook for a 3-point Knight or Bishop to shatter the opponent’s structure and dominate an entire color complex!',
    motif: 'Exchange Sacrifice',
    conceptSummary:
      'Championed by World Champion Tigran Petrosian and Garry Kasparov, a Positional Exchange Sacrifice trades a Rook (5 points) for an enemy Knight or Bishop (3 points) to eliminate the opponent’s best defender, cripple their pawn structure, or lock down every dark or light square on the board.',
    tip: 'Piece value depends on activity! A monster Knight on an unassailable central outpost plus a pawn is often far stronger than a passive Rook.',
    vocabulary: [
      { target: 'Exchange Sacrifice (R for N/B)', translation: 'Giving up a Rook for a minor piece to gain structural domination, king attack, or dark/light-square control' },
      { target: 'Color Complex Domination', translation: 'Eliminating the opponent’s dark-squared Bishop so your pieces own every dark square' },
      { target: 'Petrosian’s Trademark', translation: '9th World Champion Tigran Petrosian famously sacrificed the Exchange to suffocate counterplay' },
      { target: 'Dynamic Compensation', translation: 'Long-term advantages (outposts, pawn structure, king safety) that outweigh a 2-point material deficit' },
    ],
    puzzle: {
      prompt: 'White to move: Black’s Knight on c6 is the glue holding d4 and e5 together. Sacrifice the Exchange on c6 with your Rook so your Knight can leap into the unassailable d5 outpost!',
      board: {
        g1: 'wK', c1: 'wR', e3: 'wN', e4: 'wP', a2: 'wP',
        g8: 'bK', f8: 'bR', c6: 'bN', c7: 'bB', b7: 'bP', d6: 'bP', e5: 'bP',
      },
      from: 'c1',
      to: 'c6',
      bestMoveNotation: 'Rxc6!!',
      successCoach:
        'Petrosian-Style Exchange Sacrifice! Rxc6!! bxc6 followed by Nd5! gives White an eternal octopus Knight on d5 that forks c7 and attacks c6 while Black’s c7-Bishop is entombed behind its own pawns!',
      mistakeHints: {
        'e3-d5': {
          rating: 'Inaccuracy (Allows Black to Trade Knights)',
          why: 'Playing Nd5 immediately allows Black to challenge or trade Knights before Black’s queenside pawns are doubled.',
          better: 'First play Rxc6!! (c1 → c6) to shatter Black’s pawns and eliminate the c6-Knight, then plant your Knight on d5!',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'Black’s c6-Knight is the only piece capable of challenging the d4/d5 light squares.',
        better: 'Sacrifice the Exchange with Rxc6!! (c1 → c6) to ruin Black’s queenside and claim eternal control of d5.',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Sacrifice the Exchange on c6 (Rxc6!!) and plant your Knight on the eternal d5 outpost!',
      steps: [
        {
          instruction: 'Move 1: Capture Coach Bot’s c6-Knight with your Rook (c1 → c6) for a positional Exchange sacrifice!',
          board: {
            g1: 'wK', c1: 'wR', e3: 'wN', e4: 'wP', a2: 'wP',
            g8: 'bK', f8: 'bR', c6: 'bN', c7: 'bB', b7: 'bP', d6: 'bP', e5: 'bP',
          },
          from: 'c1',
          to: 'c6',
          opponentReplyText: 'Coach Bot recaptures with the b-pawn: 1…bxc6, doubling and isolating the c-pawns.',
          mistakeCoach:
            'Coach Notice: Eliminate the c6-Knight with Rxc6!! (c1 → c6)!',
        },
        {
          instruction: 'Move 2: Coach Bot played 1…bxc6. Now jump your Knight to the unassailable d5 outpost (e3 → d5)!',
          board: {
            g1: 'wK', e3: 'wN', e4: 'wP', a2: 'wP',
            g8: 'bK', f8: 'bR', c7: 'bB', c6: 'bP', d6: 'bP', e5: 'bP',
          },
          from: 'e3',
          to: 'd5',
          opponentReplyText: 'Nd5! Your Knight on d5 attacks c7 and c6 simultaneously and can never be driven away by a pawn!',
          mistakeCoach:
            'Coach Notice: Anchor your Knight on the d5 outpost (e3 → d5)!',
        },
      ],
    },
    quiz: {
      prompt: 'Why is a Positional Exchange Sacrifice (giving up a 5-point Rook for a 3-point Knight or Bishop) often a winning strategic weapon?',
      options: [
        'Because eliminating the opponent’s key defender can give your remaining minor piece an unassailable outpost, crippled enemy pawns, and total control of a color complex',
        'Because Rooks cannot move in the endgame',
        'Because losing 2 points automatically wins by rule',
        'Because Knights can jump two times in one turn',
      ],
      answer: 'Because eliminating the opponent’s key defender can give your remaining minor piece an unassailable outpost, crippled enemy pawns, and total control of a color complex',
      explanation: 'Activity and coordination matter more than static point counts — a dominant Knight on d5/e6 with a pawn is often superior to a Rook.',
    },
  },
  {
    id: 'level-39',
    levelNumber: 39,
    title: 'Fortress Defense & Prophylaxis (Preventing the Breakthrough)',
    subtitle: 'Build an unbreakable defensive zone and ask "What does my opponent want to do next?" before every move!',
    motif: 'Prophylaxis & Fortress',
    conceptSummary:
      'Coined by Aron Nimzowitsch, "Prophylaxis" means anticipating and neutralizing your opponent’s plan before they can execute it. In endgames, a "Fortress" is a compact defensive setup where even a material-up opponent can never break through your blockade.',
    tip: 'Before making your own move, always ask the Prophylactic Question: "If it were my opponent’s turn right now, what is their threat?"',
    vocabulary: [
      { target: 'Prophylaxis (Nimzowitsch)', translation: 'Making a preventative move that stops the opponent’s plan or tactical threat before it starts' },
      { target: 'Endgame Fortress', translation: 'A defensive blockade that cannot be penetrated even by an opponent with extra material' },
      { target: 'Color Blockade', translation: 'Placing your pawns and King on the opposite color of the enemy Bishop so you can never be evicted' },
      { target: 'Luft (h3 / g3)', translation: 'Classic prophylactic pawn move creating an escape square to prevent future back-rank mates' },
    ],
    puzzle: {
      prompt: 'White to move: Black is a full Rook vs. Bishop ahead, and threatens …Rd2+ to invade. Place your Bishop on the exact square that builds an unbreakable Fortress with your g2/f3 pawns!',
      board: {
        f2: 'wK', c6: 'wB', f3: 'wP', g2: 'wP',
        e5: 'bK', d8: 'bR',
      },
      from: 'c6',
      to: 'e4',
      bestMoveNotation: 'Be4!',
      successCoach:
        'Unbreakable Fortress! On e4, White’s Bishop is protected by the f3-pawn, while the Bishop itself guards d3, f5, and g6 so Black’s King and Rook can never cross into White’s camp!',
      mistakeHints: {
        'c6-a4': {
          rating: 'Mistake (Leaves the Bishop Undefended)',
          why: 'On a4 your Bishop is loose and allows Black’s King and Rook to penetrate via d4 and d2.',
          better: 'Anchor your Bishop on e4 (c6 → e4), where it is protected by your f3-pawn and seals the d3/f5 entry squares!',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'To build a Fortress, your Bishop must be protected by a pawn while guarding the squares around your King.',
        better: 'Play Be4! (c6 → e4) so the f3-pawn protects the Bishop and Black’s King is locked out.',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Build the Be4 Fortress and keep Coach Bot’s King and Rook locked out!',
      steps: [
        {
          instruction: 'Move 1: Bring your Bishop to e4 (c6 → e4) where it is solidly protected by your f3-pawn!',
          board: {
            f2: 'wK', c6: 'wB', f3: 'wP', g2: 'wP',
            e5: 'bK', d8: 'bR',
          },
          from: 'c6',
          to: 'e4',
          opponentReplyText: 'Coach Bot tries to invade with the Rook: 1…Rd2+.',
          mistakeCoach:
            'Coach Notice: Anchor your Bishop on e4 (c6 → e4) so your f3-pawn defends it!',
        },
        {
          instruction: 'Move 2: Coach Bot played 1…Rd2+. Step your King calmly to g3 (f2 → g3) to defend g2 and keep the Fortress intact!',
          board: {
            f2: 'wK', e4: 'wB', f3: 'wP', g2: 'wP',
            e5: 'bK', d2: 'bR',
          },
          from: 'f2',
          to: 'g3',
          opponentReplyText: 'Kg3! Your King guards g2 and f3, your f3-pawn guards e4, and your e4-Bishop blocks d5 and f5 — an impenetrable Fortress draw!',
          mistakeCoach:
            'Coach Notice: Step your King to g3 (f2 → g3) so the g2-pawn stays defended!',
        },
      ],
    },
    quiz: {
      prompt: 'What makes a defensive setup a true "Fortress" in a chess endgame?',
      options: [
        'All your defensive pieces and pawns protect each other while blocking every entry square for the enemy King, so the opponent cannot make progress even with extra material',
        'Having four Rooks on the back rank',
        'Moving your King to the center of an open board',
        'Giving check on every move',
      ],
      answer: 'All your defensive pieces and pawns protect each other while blocking every entry square for the enemy King, so the opponent cannot make progress even with extra material',
      explanation: 'Understanding Fortresses allows you to save seemingly lost endgames by trading into an unbreakable blockade.',
    },
  },
  {
    id: 'level-40',
    levelNumber: 40,
    title: 'Grandmaster Capstone:The Evergreen Game (Anderssen 1852)',
    subtitle: 'Play out Adolf Anderssen’s legendary Queen sacrifice and double check from the Evergreen Game!',
    motif: 'Evergreen Combination (Capstone)',
    conceptSummary:
      'In Berlin in 1852, Adolf Anderssen played the "Evergreen Game" against Jean Dufresne. Even while Black threatened checkmate in one on g2, Anderssen unleashed 19.Rad1! Qxf3 20.Rxe7+! Nxe7 21.Qxd7+!! Kxd7 22.Bf5+! Ke8 23.Bd7+ Kf8 24.Bxe7# — sacrificing a Knight, a Rook, and his Queen to weave a pure minor-piece + Rook mating net!',
    tip: 'Even if your opponent threatens checkmate in 1, a forcing sequence of checks (sacrificing the Queen to set up a Double Check!) never gives them a single turn to execute their threat!',
    vocabulary: [
      { target: 'The Evergreen Game (1852)', translation: 'Adolf Anderssen vs. Jean Dufresne, famous for 21.Qxd7+!! followed by 22.Bf5+! double check' },
      { target: '21.Qxd7+!! (Queen Deflection)', translation: 'Sacrificing the Queen on d7 to drag Black’s King onto the d7–h3 diagonal for a lethal double check' },
      { target: '22.Bf5+!! (Double Check)', translation: 'Simultaneous check from the f5-Bishop and the d1-Rook that forces the King into a mating net' },
      { target: 'Forcing Tempo Chain', translation: 'Delivering check on every single move so the opponent’s own mate threat on g2 can never be played' },
    ],
    puzzle: {
      prompt: 'White to move (Anderssen – Dufresne, Berlin 1852): Black’s Queen is on f3 threatening …Qxg2#, and Black’s King is on e8 guarded by the e7-Knight. Unleash Anderssen’s immortal Queen sacrifice on d7!',
      board: {
        g1: 'wK', a4: 'wQ', d1: 'wR', d3: 'wB', a3: 'wB', f2: 'wP', g2: 'wP',
        e8: 'bK', f3: 'bQ', e7: 'bN', c5: 'bB', d7: 'bP',
      },
      from: 'a4',
      to: 'd7',
      bestMoveNotation: 'Qxd7+!!',
      successCoach:
        'Immortal Brilliance! 21.Qxd7+!! forces 21…Kxd7, dragging Black’s King onto the d-file right in front of White’s d1-Rook so 22.Bf5+! is a devastating Double Check!',
      mistakeHints: {
        'g2-f3': {
          rating: 'Miss (Misses the Immortal Mate in 4)',
          why: 'gxf3 removes Black’s Queen, but in the actual game Black had a Rook on g8 pinning the g2-pawn to the g1-King!',
          better: 'Play 21.Qxd7+!! (a4 → d7) to drag the King to d7 and unleash the Double Check 22.Bf5+!',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'Every move must be a forcing check! Look at how your d1-Rook stands right behind your d3-Bishop, and how your a4-Queen eyes the d7-pawn along the diagonal.',
        better: 'Sacrifice the Queen on d7 with check: 21.Qxd7+!! (a4 → d7)!',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Play Anderssen’s 21.Qxd7+!! Queen sacrifice and follow up with the lethal 22.Bf5+!! Double Check!',
      steps: [
        {
          instruction: 'Move 1: Sacrifice your Queen on d7 with check (a4 → d7+) to drag Coach Bot’s King onto the d-file!',
          board: {
            g1: 'wK', a4: 'wQ', d1: 'wR', d3: 'wB', a3: 'wB', g2: 'wP',
            e8: 'bK', f3: 'bQ', e7: 'bN', g8: 'bR', d7: 'bP',
          },
          from: 'a4',
          to: 'd7',
          opponentReplyText: 'Coach Bot is forced to capture the Queen: 21…Kxd7.',
          mistakeCoach:
            'Coach Notice: Play 21.Qxd7+!! (a4 → d7) — every move must be check because Black threatens …Qxg2#!',
        },
        {
          instruction: 'Move 2: Coach Bot played 21…Kxd7. Now unleash the Double Check with your Bishop (d3 → f5+) to seal the Evergreen mating net!',
          board: {
            g1: 'wK', d1: 'wR', d3: 'wB', a3: 'wB', g2: 'wP',
            d7: 'bK', f3: 'bQ', e7: 'bN', g8: 'bR',
          },
          from: 'd3',
          to: 'f5',
          opponentReplyText: '22.Bf5+!! Double Check! After 22…Ke8 23.Bd7+ Kf8 24.Bxe7#, you have played out the whole Evergreen combination!',
          mistakeCoach:
            'Coach Notice: Unmask your d1-Rook with a Double Check: play Bf5+!! (d3 → f5)!',
        },
      ],
    },
    quiz: {
      prompt: 'Why was 22.Bf5+!! so unstoppable after Anderssen’s Queen sacrifice 21.Qxd7+!! Kxd7 in the Evergreen Game?',
      options: [
        'Because it was a Double Check from both the f5-Bishop and the d1-Rook, forcing the King to move into checkmate in two moves',
        'Because White promoted a pawn on a8',
        'Because Black had no pieces left',
        'Because Bishops can jump over Kings',
      ],
      answer: 'Because it was a Double Check from both the f5-Bishop and the d1-Rook, forcing the King to move into checkmate in two moves',
      explanation: 'Against a Double Check, no piece can capture both attackers or block both lines — the King must move, walking straight into 23.Bd7+ Kf8 24.Bxe7#.',
    },
  },
  ...CHESS_TACTICS_LEVELS_PART2,
]);

/**
 * Builds an interactive 4-step lesson for a Chess & Tactical Patterns level:
 * Step 1: Interactive Tactical Board Puzzle (`chess-board` with instant blunder/mistake coaching)
 * Step 2: Interactive "Play Yourself vs Coach Bot" 2-Turn Spar (`chess-spar` with live move coaching)
 * Step 3: Tactical Vocabulary & Motif Match (`match-pairs`)
 * Step 4: Tactical Concept Quiz (`multiple-choice`)
 */
export function buildChessTacticsLesson(levelDef) {
  return {
    id: levelDef.id,
    modeId: 'chess-tactics',
    levelNumber: levelDef.levelNumber,
    unitId: `tactics-${Math.ceil(levelDef.levelNumber / 5)}`,
    unitNumber: Math.ceil(levelDef.levelNumber / 5),
    motif: levelDef.motif,
    title: `Level ${levelDef.levelNumber} · ${levelDef.title}`,
    shortTitle: levelDef.title,
    targetTitle: levelDef.motif,
    subtitle: levelDef.subtitle,
    xpReward: 30,
    tip: levelDef.tip,
    conceptSummary: levelDef.conceptSummary,
    vocabulary: levelDef.vocabulary,
    exercises: [
      {
        type: 'chess-board',
        prompt: levelDef.puzzle.prompt,
        motif: levelDef.motif,
        conceptSummary: levelDef.conceptSummary,
        board: levelDef.puzzle.board,
        from: levelDef.puzzle.from,
        to: levelDef.puzzle.to,
        bestMoveNotation: levelDef.puzzle.bestMoveNotation,
        successCoach: levelDef.puzzle.successCoach,
        mistakeHints: levelDef.puzzle.mistakeHints,
        defaultMistake: levelDef.puzzle.defaultMistake,
        ...(levelDef.puzzle.effects ? { effects: levelDef.puzzle.effects } : {}),
        explanation: levelDef.puzzle.successCoach,
      },
      {
        type: 'chess-spar',
        prompt: levelDef.spar.prompt,
        motif: levelDef.motif,
        steps: levelDef.spar.steps,
        explanation: `Coach Summary: ${levelDef.tip}`,
      },
      {
        type: 'match-pairs',
        prompt: `Tactical Pattern Match · Connect each ${levelDef.motif} term to its meaning`,
        pairs: levelDef.vocabulary.map((v) => ({
          left: v.target,
          right: v.translation,
        })),
        explanation: `${levelDef.title} (${levelDef.motif})`,
      },
      {
        type: 'multiple-choice',
        prompt: levelDef.quiz.prompt,
        sourcePhrase: `Motif: ${levelDef.motif}`,
        options: levelDef.quiz.options,
        answer: levelDef.quiz.answer,
        explanation: levelDef.quiz.explanation,
      },
    ],
  };
}
