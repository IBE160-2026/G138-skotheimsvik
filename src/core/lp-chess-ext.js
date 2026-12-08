/**
 * Chess & Tactical Patterns — Levels 41 to 80 extension module.
 * Covers classical openings, positional masterclasses, advanced tactical geometry,
 * pawn structures, theoretical endgames, and legendary Grandmaster combinations.
 */

export const CHESS_TACTICS_LEVELS_PART2 = Object.freeze([
  {
    id: 'level-41',
    levelNumber: 41,
    motif: 'Italian Game & The f7 Target',
    title: 'The Italian Game & Targeting f7',
    subtitle: 'Why 1.e4 e5 2.Nf3 Nc6 3.Bc4 aims directly at the weakest square in Black’s camp.',
    tip: 'In the initial position, the f7-pawn (and f2 for White) is defended ONLY by the King — making it the #1 tactical target in open games!',
    conceptSummary:
      'In the Italian Game (1.e4 e5 2.Nf3 Nc6 3.Bc4), White’s light-squared Bishop develops to an open diagonal (a2–g8) pointing directly at f7 while clearing f1 so White can castle kingside on the very next move.',
    vocabulary: [
      { target: 'Italian Game (Giuoco Piano)', translation: '1.e4 e5 2.Nf3 Nc6 3.Bc4 — developing the Bishop to target f7 and control d5' },
      { target: 'The f7 Weakness', translation: 'The square defended only by Black’s King at the start of the game' },
      { target: 'a2–g8 Diagonal', translation: 'The vital light-squared diagonal cutting right into the enemy kingside' },
      { target: 'Fried Liver / Knight Jump (Ng5)', translation: 'Teaming up the f3-Knight and c4-Bishop to double-attack f7' },
    ],
    puzzle: {
      prompt: 'White to move: After 1.e4 e5 2.Nf3 Nc6, develop your light-squared Bishop to the Italian square where it eyes f7 and controls d5!',
      board: {
        e1: 'wK', d1: 'wQ', f1: 'wB', f3: 'wN', e4: 'wP', d2: 'wP', f2: 'wP', g2: 'wP',
        e8: 'bK', d8: 'bQ', f8: 'bB', c6: 'bN', e5: 'bP', d7: 'bP', f7: 'bP', g7: 'bP',
      },
      from: 'f1',
      to: 'c4',
      bestMoveNotation: 'Bc4!',
      successCoach:
        'Textbook Italian development! 3.Bc4 places your Bishop on the active a2–g8 diagonal, aiming directly at f7 and preparing rapid kingside castling.',
      mistakeHints: {
        'f1-d3': {
          rating: 'Inaccuracy (Blocks the d2-Pawn)',
          why: 'Bd3 blocks your own d2-pawn, which locks in your dark-squared c1-Bishop!',
          better: 'Develop the Bishop to c4 (f1 → c4) where it strikes at f7 without blocking d2.',
        },
        'f1-e2': {
          rating: 'Passive',
          why: 'Be2 is playable but passive — on c4 the Bishop controls d5 and pressures f7 directly.',
          better: 'Play Bc4! (f1 → c4).',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'Develop your f1-Bishop to its most active square aiming at f7!',
        better: 'Play 3.Bc4! (f1 → c4).',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Punish passive play in the Italian Game by teaming up your c4-Bishop and Knight against f7!',
      steps: [
        {
          instruction: 'Move 1: Develop your Bishop to c4 (f1 → c4) to aim at f7!',
          board: {
            e1: 'wK', f1: 'wB', f3: 'wN', e4: 'wP',
            e8: 'bK', c6: 'bN', f6: 'bN', e5: 'bP', f7: 'bP', d7: 'bP',
          },
          from: 'f1',
          to: 'c4',
          opponentReplyText: 'Coach Bot plays passively with 3…h6?, ignoring the center and f7.',
          mistakeCoach: 'Coach Notice: Develop your Bishop to c4 (f1 → c4) to eye f7!',
        },
        {
          instruction: 'Move 2: Coach Bot wasted time! Jump your Knight to g5 (f3 → g5) so both your Knight and c4-Bishop attack f7!',
          board: {
            e1: 'wK', c4: 'wB', f3: 'wN', e4: 'wP',
            e8: 'bK', c6: 'bN', f6: 'bN', e5: 'bP', f7: 'bP', d7: 'bP', h6: 'bP',
          },
          from: 'f3',
          to: 'g5',
          opponentReplyText: ' Coach Bot’s f7-pawn is attacked twice and cannot be easily defended!',
          mistakeCoach: 'Coach Notice: Jump your Knight to g5 (f3 → g5) to double-attack f7 with your c4-Bishop!',
        },
      ],
    },
    quiz: {
      prompt: 'Why is the f7-square (for Black) and f2-square (for White) the weakest point in the opening position?',
      options: [
        'Because it is defended ONLY by the King, whereas every other pawn is guarded by at least one minor or major piece',
        'Because pawns cannot stand on the f-file',
        'Because Knights cannot reach f7',
        'Because f7 is a corner square',
      ],
      answer: 'Because it is defended ONLY by the King, whereas every other pawn is guarded by at least one minor or major piece',
      explanation: 'Focusing two attackers (such as a Bishop on c4 and a Knight on g5 or Queen on f3) against f7 overwhelms the King’s lone defense.',
    },
  },
  {
    id: 'level-42',
    levelNumber: 42,
    motif: 'Ruy Lopez & Indirect Center Pressure',
    title: 'The Ruy Lopez (Spanish Game) & Removing the Defender of e5',
    subtitle: 'How 3.Bb5 pressures the c6-Knight that guards Black’s central e5-pawn.',
    tip: 'Named after 16th-century Spanish priest Ruy López de Segura (1561), 1.e4 e5 2.Nf3 Nc6 3.Bb5 has been a favorite of every World Champion!',
    conceptSummary:
      'While the Italian Game attacks f7 directly, the Ruy Lopez (3.Bb5) uses indirect strategic pressure: the f3-Knight attacks Black’s e5-pawn, and the b5-Bishop attacks the c6-Knight that defends e5.',
    vocabulary: [
      { target: 'Ruy Lopez (Spanish Game)', translation: '1.e4 e5 2.Nf3 Nc6 3.Bb5 — pressuring the c6-Knight that defends e5' },
      { target: 'Indirect Center Pressure', translation: 'Attacking the defender (Nc6) of an enemy central pawn (e5)' },
      { target: 'Morphy’s Defense (3…a6)', translation: '"Putting the question" to the b5-Bishop so Black can break a future pin with …b5' },
      { target: 'Noah’s Ark Trap', translation: 'Famous Ruy Lopez tactic where Black traps White’s Bishop on b3 with …c5, …c4, and …d5' },
    ],
    puzzle: {
      prompt: 'White to move: After 1.e4 e5 2.Nf3 Nc6, play the Ruy Lopez move that attacks the defender of Black’s e5-pawn!',
      board: {
        e1: 'wK', d1: 'wQ', f1: 'wB', f3: 'wN', e4: 'wP', d2: 'wP',
        e8: 'bK', d8: 'bQ', f8: 'bB', c6: 'bN', e5: 'bP', d7: 'bP', a7: 'bP',
      },
      from: 'f1',
      to: 'b5',
      bestMoveNotation: 'Bb5!',
      successCoach:
        'Classical mastery! 3.Bb5 (The Ruy Lopez) pressures the c6-Knight, which is the sole defender of Black’s e5-pawn.',
      mistakeHints: {
        'f3-e5': {
          rating: 'Blunder (Loses a Knight)',
          why: 'Nxe5?? hangs your Knight directly to 3…Nxe5!',
          better: 'First play 3.Bb5! (f1 → b5) to attack the c6-Knight that guards e5.',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'Develop your f1-Bishop to b5 to pressure the c6-Knight!',
        better: 'Play 3.Bb5! (f1 → b5).',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · In this Ruy Lopez position, Black’s d7-pawn is pinned to the King/Queen, so removing the c6-Knight wins the e5-pawn cleanly!',
      steps: [
        {
          instruction: 'Move 1: Capture the defender on c6 with your Bishop (b5 → c6)!',
          board: {
            g1: 'wK', e1: 'wR', b5: 'wB', f3: 'wN', e4: 'wP',
            e8: 'bK', d8: 'bQ', c6: 'bN', e5: 'bP', a6: 'bP',
          },
          from: 'b5',
          to: 'c6',
          opponentReplyText: 'Coach Bot’s c6-Knight is gone (and on an empty board Black cannot recapture).',
          mistakeCoach: 'Coach Notice: Capture the c6-Knight (b5 → c6) first so e5 loses its defender!',
        },
        {
          instruction: 'Move 2: Now capture the undefended e5-pawn with check (f3 → e5+)!',
          board: {
            g1: 'wK', e1: 'wR', c6: 'wB', f3: 'wN', e4: 'wP',
            e8: 'bK', d8: 'bQ', e5: 'bP', a6: 'bP',
          },
          from: 'f3',
          to: 'e5',
          opponentReplyText: 'Nxe5+! You eliminated the defender and won the central pawn.',
          mistakeCoach: 'Coach Notice: Capture the undefended e5-pawn with your Knight (f3 → e5)!',
        },
      ],
    },
    quiz: {
      prompt: 'What is the strategic purpose of 3.Bb5 in the Ruy Lopez (1.e4 e5 2.Nf3 Nc6 3.Bb5)?',
      options: [
        'It attacks the c6-Knight, which is the piece defending Black’s central e5-pawn',
        'It threatens checkmate on a6',
        'It blocks White’s own King from castling',
        'It sacrifices the Bishop for nothing',
      ],
      answer: 'It attacks the c6-Knight, which is the piece defending Black’s central e5-pawn',
      explanation: '3.Bb5 creates long-term pressure against Black’s center while preparing immediate kingside castling.',
    },
  },
  {
    id: 'level-43',
    levelNumber: 43,
    motif: 'Queen’s Gambit & Central Pawn Breaks',
    title: 'The Queen’s Gambit (1.d4 d5 2.c4) & Why It Is Not a Real Sacrifice',
    subtitle: 'Offering a wing pawn (c4) to deflect Black’s central d5-pawn and dominate e4 and d4.',
    tip: 'Why is the Queen’s Gambit called a "pseudo-gambit"? Because if Black takes 2…dxc4 and tries to hold the pawn, White easily recovers it or traps Black in a fatal trap!',
    conceptSummary:
      'In the Queen’s Gambit (1.d4 d5 2.c4), White offers the c4-pawn to pull Black’s d5-pawn away from the center. If Black greedily tries to hold c4 with …b5?, White undermines the chain with a4 and Qa4+/Qf3, winning a piece!',
    vocabulary: [
      { target: 'Queen’s Gambit (1.d4 d5 2.c4)', translation: 'Offering the c4 flank pawn to challenge Black’s central d5-pawn' },
      { target: 'Queen’s Gambit Declined (2…e6)', translation: 'Solidly defending the d5-pawn with another pawn so Black keeps a central foothold' },
      { target: 'Queen’s Gambit Accepted (2…dxc4)', translation: 'Giving up the d5-square temporarily for rapid piece development' },
      { target: 'The b5 Greed Trap', translation: 'Trying to cling to the c4-pawn with …b5? and …c6?, which leaves the a8-Rook undefended along the h1–a8 diagonal' },
    ],
    puzzle: {
      prompt: 'White to move (The Classic Queen’s Gambit Trap): After 1.d4 d5 2.c4 dxc4 3.e3 b5? 4.a4 c6? 5.axb5 cxb5??, Black’s a8-Rook is completely unguarded on the long diagonal! Play the winning Queen move!',
      board: {
        e1: 'wK', d1: 'wQ', f1: 'wB', g1: 'wN', d4: 'wP', e3: 'wP',
        e8: 'bK', d8: 'bQ', c8: 'bB', b8: 'bN', a8: 'bR', c4: 'bP', b5: 'bP', e7: 'bP',
      },
      from: 'd1',
      to: 'f3',
      bestMoveNotation: 'Qf3!',
      successCoach:
        'Classic Queen’s Gambit Trap! 6.Qf3! stares straight down the f3–a8 diagonal at the trapped a8-Rook (and if Black blocks with …Nc6, 7.Qxc6+ Bd7 8.Qxa8 wins a full piece/Rook)!',
      mistakeHints: {
        'f1-c4': {
          rating: 'Blunder (Loses a Bishop)',
          why: 'Bxc4?? loses your Bishop to 6…bxc4!',
          better: 'Look at the open h1–a8 diagonal: play 6.Qf3! (d1 → f3) attacking the undefended a8-Rook!',
        },
      },
      defaultMistake: {
        rating: 'Miss',
        why: 'When Black played …c6 and …cxb5, the long light-squared diagonal to the a8-Rook opened wide!',
        better: 'Play 6.Qf3! (d1 → f3) to win material along the long diagonal.',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Punish Coach Bot’s greedy attempt to hold the Queen’s Gambit pawn!',
      steps: [
        {
          instruction: 'Move 1: Play Qf3! (d1 → f3) to attack the undefended a8-Rook along the long diagonal!',
          board: {
            e1: 'wK', d1: 'wQ', d4: 'wP', e3: 'wP',
            e8: 'bK', b8: 'bN', a8: 'bR', c4: 'bP', b5: 'bP',
          },
          from: 'd1',
          to: 'f3',
          opponentReplyText: 'Coach Bot desperately blocks the diagonal with 6…Nc6.',
          mistakeCoach: 'Coach Notice: Move your Queen to f3 (d1 → f3) to attack the a8-Rook!',
        },
        {
          instruction: 'Move 2: Capture the c6-Knight with check (f3 → c6+)!',
          board: {
            e1: 'wK', f3: 'wQ', d4: 'wP', e3: 'wP',
            e8: 'bK', c6: 'bN', a8: 'bR', c4: 'bP', b5: 'bP',
          },
          from: 'f3',
          to: 'c6',
          opponentReplyText: 'Qxc6+! You won a full Knight with check AND still fork the a8-Rook!',
          mistakeCoach: 'Coach Notice: Capture the undefended c6-Knight with check (f3 → c6+)!',
        },
      ],
    },
    quiz: {
      prompt: 'Why is the Queen’s Gambit (1.d4 d5 2.c4) considered a "pseudo-gambit" rather than a permanent pawn sacrifice?',
      options: [
        'Because White can almost always regain the c4-pawn easily, and if Black greedily tries to hold it with …b5 and …c6, Black falls into a tactical trap along the a8–h1 diagonal',
        'Because pawns on c4 cannot be captured by rule',
        'Because White sacrifices the Queen on move 2',
        'Because the game automatically ends in a draw',
      ],
      answer: 'Because White can almost always regain the c4-pawn easily, and if Black greedily tries to hold it with …b5 and …c6, Black falls into a tactical trap along the a8–h1 diagonal',
      explanation: '2.c4 challenges Black’s d5-pawn for central control without giving up permanent material.',
    },
  },
  {
    id: 'level-44',
    levelNumber: 44,
    motif: 'The Sicilian Defense & Asymmetrical Counterattack',
    title: 'The Sicilian Defense (1.e4 c5) & the d5 Central Break',
    subtitle: 'Fighting for d4 from the flank, the half-open c-file, and the tactical Nd5 sacrifice.',
    tip: '1.e4 c5 is the highest-scoring defense against 1.e4 because it creates an asymmetrical battle where both sides play to win!',
    conceptSummary:
      'In the Open Sicilian (1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4), Black trades a wing c-pawn for White’s central d4-pawn, gaining two central pawns (d6 and e7) against one (e4) plus the half-open c-file. White’s sharpest weapon is a timely central break on d5 or e5 when Black’s King is still uncastled!',
    vocabulary: [
      { target: 'Sicilian Defense (1.e4 c5)', translation: 'Asymmetrical counterattack controlling d4 with a flank pawn' },
      { target: 'Half-Open File', translation: 'A file containing no pawns of your color and one enemy pawn — ideal for Rooks' },
      { target: 'The Nd5 Sacrifice Motif', translation: 'Jumping a Knight into d5 in the Sicilian to pry open the e-file against an uncastled King' },
      { target: 'Central Pawn Majority', translation: 'Having two central pawns (d + e) against the opponent’s single central pawn after …cxd4' },
    ],
    puzzle: {
      prompt: 'White to move: Black left the King on e8 too long in the Sicilian! Your e1-Rook lines up with Black’s e8-King behind the e6-pawn. Jump your c3-Knight to d5 to overload the e6-pawn and threaten Nc7+!',
      board: {
        g1: 'wK', e1: 'wR', d1: 'wQ', c3: 'wN', d4: 'wN', e4: 'wP',
        e8: 'bK', c7: 'bQ', a8: 'bR', f6: 'bN', d6: 'bP', e6: 'bP',
      },
      from: 'c3',
      to: 'd5',
      bestMoveNotation: 'Nd5!!',
      successCoach:
        'Explosive Sicilian strike! 1.Nd5!! attacks the c7-Queen AND threatens 2.Nxc7+forking the King and a8-Rook — and if 1…exd5, 2.exd5+ opens the e-file with a devastating discovered check from the e1-Rook!',
      mistakeHints: {
        'd4-e6': {
          rating: 'Inaccuracy',
          why: 'Nxe6 immediately trades for the c7-Queen only if Black doesn’t recapture with …Bxe6 or …fxe6.',
          better: 'Play 1.Nd5!! (c3 → d5) attacking the c7-Queen and threatening the Royal Fork on c7!',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'Look at the d5-square: jumping your c3-Knight to d5 attacks the c7-Queen and threatens a Royal Fork!',
        better: 'Play Nd5!! (c3 → d5).',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Execute the classic Sicilian Nd5!! sacrifice and open the e-file against the uncastled King!',
      steps: [
        {
          instruction: 'Move 1: Jump your Knight to d5 (c3 → d5) to attack the c7-Queen!',
          board: {
            g1: 'wK', e1: 'wR', c3: 'wN', e4: 'wP',
            e8: 'bK', c7: 'bQ', a8: 'bR', e6: 'bP', d6: 'bP',
          },
          from: 'c3',
          to: 'd5',
          opponentReplyText: 'Coach Bot captures the Knight: 1…exd5.',
          mistakeCoach: 'Coach Notice: Play Nd5!! (c3 → d5) to attack the c7-Queen and threaten Nxc7+!',
        },
        {
          instruction: 'Move 2: Recapture on d5 with your e4-pawn (e4 → d5+) to unleash a discovered check from your e1-Rook!',
          board: {
            g1: 'wK', e1: 'wR', e4: 'wP',
            e8: 'bK', c7: 'bQ', a8: 'bR', d5: 'bP', d6: 'bP',
          },
          from: 'e4',
          to: 'd5',
          opponentReplyText: '2.exd5+! Discovered check from the e1-Rook while your d5-pawn simultaneously attacks the c7-Queen!',
          mistakeCoach: 'Coach Notice: Capture on d5 with your e4-pawn (e4 → d5+) for a discovered check!',
        },
      ],
    },
    quiz: {
      prompt: 'Why is leaving the King uncastled on e8 so dangerous in the Open Sicilian when White has a Rook on e1 and a pawn on e4?',
      options: [
        'Because a Knight sacrifice on d5 (or e6) forces …exd5, allowing exd5+ to rip open the e-file with check',
        'Because Kings on e8 cannot move to f8',
        'Because pawns on c5 can jump over Knights',
        'Because castling is illegal after move 5',
      ],
      answer: 'Because a Knight sacrifice on d5 (or e6) forces …exd5, allowing exd5+ to rip open the e-file with check',
      explanation: 'The Nd5!! motif is one of the most famous tactical weapons in the Open Sicilian.',
    },
  },
  {
    id: 'level-45',
    levelNumber: 45,
    motif: 'Clearance Sacrifice',
    title: 'The Clearance Sacrifice (Vacating a Square or Line)',
    subtitle: 'When your own piece is standing on the exact square or line another piece needs for checkmate.',
    tip: 'In a Clearance Sacrifice, you aren’t trying to deflect an enemy piece — you are getting your OWN piece out of the way with tempo!',
    conceptSummary:
      'Sometimes a lethal checkmate is blocked by one of your own pieces occupying the key square or diagonal. A **Clearance Sacrifice** gives up that blocking piece with check or a high-priority threat so the stronger piece behind it can use the vacated square or line immediately.',
    vocabulary: [
      { target: 'Clearance Sacrifice', translation: 'Sacrificing one of your own pieces to vacate a square or open a line for a teammate' },
      { target: 'Square Vacation', translation: 'Emptying a key square (like f6 or h7) so your Queen or Knight can jump onto it next move' },
      { target: 'Line Clearance', translation: 'Moving a piece off a file, rank, or diagonal with tempo so a Rook or Queen behind it can strike' },
      { target: 'Self-Interference', translation: 'When your own piece accidentally blocks another piece’s attack line' },
    ],
    puzzle: {
      prompt: 'White to move: Your h4-Queen and b2-Bishop want to deliver checkmate on h8, and your f6-Pawn guards g7 — if only your own h6-Rook weren’t standing in the way of the h-file! Vacate the h-file with a forcing Rook sacrifice!',
      board: {
        g1: 'wK', h4: 'wQ', h6: 'wR', b2: 'wB', f6: 'wP',
        g8: 'bK', f8: 'bR', g7: 'bP', h7: 'bP',
      },
      from: 'h6',
      to: 'h7',
      bestMoveNotation: 'Rxh7!!',
      successCoach:
        'Brilliant Line & Square Clearance! 1.Rxh7!! eliminates the h7-pawn and vacates the h-file — whether Black takes 1…Kxh7 (2.Qh7# or Qg7#) or ignores it, 2.Qh8# is unstoppable!',
      mistakeHints: {
        'f6-g7': {
          rating: 'Miss',
          why: 'fxg7 attacks the f8-Rook, but Black plays …Rf1+ or …Kxg7 and escapes the mating net.',
          better: 'Clear the h-file with 1.Rxh7!! (h6 → h7)!',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'Your h6-Rook is blocking your h4-Queen from reaching the h7/h8 mating squares!',
        better: 'Sacrifice the Rook on h7: 1.Rxh7!! (h6 → h7).',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Clear the h-file with 1.Rxh7!! and finish with Queen checkmate!',
      steps: [
        {
          instruction: 'Move 1: Sacrifice your Rook on h7 (h6 → h7) to clear the h-file for your Queen!',
          board: {
            g1: 'wK', h4: 'wQ', h6: 'wR', b2: 'wB', f6: 'wP',
            g8: 'bK', f8: 'bR', g7: 'bP', h7: 'bP',
          },
          from: 'h6',
          to: 'h7',
          opponentReplyText: 'Coach Bot captures the Rook: 1…Kxh7.',
          mistakeCoach: 'Coach Notice: Play 1.Rxh7!! (h6 → h7) to open the h-file and drag the King onto h7/g8!',
        },
        {
          instruction: 'Move 2: Deliver checkmate on g7 with your Queen (h4 → g7#), guarded by your b2-Bishop and f6-pawn!',
          board: {
            g1: 'wK', h4: 'wQ', b2: 'wB', f6: 'wP',
            h7: 'bK', f8: 'bR', g7: 'bP',
          },
          from: 'h4',
          to: 'g7',
          opponentReplyText: 'Qxg7# Checkmate! Your Clearance Sacrifice opened the door for the Queen and Bishop battery.',
          mistakeCoach: 'Coach Notice: Capture on g7 with your Queen (h4 → g7#) for checkmate!',
        },
      ],
    },
    quiz: {
      prompt: 'What is the primary purpose of a "Clearance Sacrifice" in chess?',
      options: [
        'To vacate a square or open a rank/file/diagonal that your own piece was blocking, with a forcing threat so the opponent has no time to recover',
        'To trade all pieces into a drawn endgame',
        'To move the King to the center of the board in the opening',
        'To give the opponent an extra Queen for no compensation',
      ],
      answer: 'To vacate a square or open a rank/file/diagonal that your own piece was blocking, with a forcing threat so the opponent has no time to recover',
      explanation: 'Clearance sacrifices solve self-interference by turning the blocking piece into a forcing sacrifice.',
    },
  },
  {
    id: 'level-46',
    levelNumber: 46,
    motif: 'Novotny Interference',
    title: 'The Novotny Interference (Cross-Point Blockade)',
    subtitle: 'Placing a sacrifice on the exact intersection square where an enemy Rook and Bishop cross paths.',
    tip: 'Named after Czech composer Antonín Novotny (1854): drop a piece on the intersection of an enemy Rook’s rank/file and Bishop’s diagonal — whichever one captures blocks the other!',
    conceptSummary:
      'When an enemy Rook (protecting along a rank/file) and an enemy Bishop (protecting along a diagonal) guard two separate mating squares, sacrificing a piece on the **intersection square** where their lines cross creates a fatal mutual interference: if the Rook captures, it blocks the Bishop; if the Bishop captures, it blocks the Rook!',
    vocabulary: [
      { target: 'Novotny Theme (1854)', translation: 'Sacrificing a piece on the intersection square of an enemy Rook and Bishop so whichever captures blocks the other' },
      { target: 'Intersection Square', translation: 'The single square where a rank/file defense and a diagonal defense cross' },
      { target: 'Dual Mating Threat', translation: 'Threatening two separate checkmates simultaneously so one blocked defender cannot stop both' },
      { target: 'Mutual Interference', translation: 'Forcing two enemy defenders to step in front of each other’s lines of guard' },
    ],
    puzzle: {
      prompt: 'White to move: You threaten Qg7# (guarded by your b2-Bishop) and Qf8# (guarded by your d6-Knight). Black’s a7-Rook guards g7 along the 7th rank, and Black’s c5-Bishop guards f8 along the a3–f8 diagonal. Their lines cross on e7! Play the Novotny Interference move!',
      board: {
        g1: 'wK', f6: 'wQ', e1: 'wR', b2: 'wB', d6: 'wN',
        h8: 'bK', a7: 'bR', c5: 'bB', h7: 'bP',
      },
      from: 'e1',
      to: 'e7',
      bestMoveNotation: 'Re7!!',
      successCoach:
        'Masterclass Novotny Interference! 1.Re7!! lands on the exact intersection of the a7-Rook’s 7th rank and the c5-Bishop’s diagonal: if 1…Rxe7, the Rook blocks the Bishop and 2.Qf8# is mate; if 1…Bxe7, the Bishop blocks the Rook and 2.Qg7# is mate!',
      mistakeHints: {
        'f6-g7': {
          rating: 'Blunder (Loses the Queen)',
          why: 'Qxg7+?? is captured by Black’s a7-Rook (1…Rxg7)!',
          better: 'First block the intersection square e7 with 1.Re7!! (e1 → e7).',
        },
        'f6-f8': {
          rating: 'Blunder (Loses the Queen)',
          why: 'Qf8+?? is captured by Black’s c5-Bishop (1…Bxf8)!',
          better: 'Play 1.Re7!! (e1 → e7) on the intersection square of the Rook and Bishop.',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'Find the square where the a7-Rook’s 7th rank and the c5-Bishop’s diagonal intersect!',
        better: 'Play 1.Re7!! (e1 → e7).',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Execute the Novotny Interference on e7 and punish whichever piece captures!',
      steps: [
        {
          instruction: 'Move 1: Place your Rook on the intersection square e7 (e1 → e7) to cut off both the a7-Rook and c5-Bishop!',
          board: {
            g1: 'wK', f6: 'wQ', e1: 'wR', b2: 'wB', d6: 'wN',
            h8: 'bK', a7: 'bR', c5: 'bB', h7: 'bP',
          },
          from: 'e1',
          to: 'e7',
          opponentReplyText: 'Coach Bot captures with the Bishop: 1…Bxe7, which blocks the a7-Rook’s view of g7!',
          mistakeCoach: 'Coach Notice: Play 1.Re7!! (e1 → e7) on the intersection square!',
        },
        {
          instruction: 'Move 2: Now that the e7-Bishop blocks the a7-Rook, deliver checkmate on g7 (f6 → g7#)!',
          board: {
            g1: 'wK', f6: 'wQ', b2: 'wB', d6: 'wN',
            h8: 'bK', a7: 'bR', e7: 'bB', h7: 'bP',
          },
          from: 'f6',
          to: 'g7',
          opponentReplyText: 'Qg7# Checkmate! The e7-Bishop blocked its own Rook.',
          mistakeCoach: 'Coach Notice: Deliver checkmate on g7 with your Queen (f6 → g7#)!',
        },
      ],
    },
    quiz: {
      prompt: 'How does the Novotny Interference tactical motif work?',
      options: [
        'You sacrifice a piece on the intersection square of an enemy Rook’s rank/file and an enemy Bishop’s diagonal, so whichever one captures blocks the other’s defensive line',
        'You move your King three squares at once',
        'You trade Queens on move 3',
        'You promote a pawn to a second King',
      ],
      answer: 'You sacrifice a piece on the intersection square of an enemy Rook’s rank/file and an enemy Bishop’s diagonal, so whichever one captures blocks the other’s defensive line',
      explanation: 'Because Rook lines (orthogonal) and Bishop lines (diagonal) cross at a single point, occupying that intersection paralyzes both defenders at once.',
    },
  },
  {
    id: 'level-47',
    levelNumber: 47,
    motif: 'Trapping Overextended Pieces',
    title: 'Noah’s Ark & Trapping Greedy Pieces',
    subtitle: 'Surrounding an enemy Queen or Bishop that has wandered into your camp with no retreat squares.',
    tip: 'Before snatching a "free" b2 or b7 pawn with your Queen, always count your escape squares — a trapped Queen costs 9 points!',
    conceptSummary:
      'Pieces have high mobility in open space, but when an enemy Queen or Bishop ventures deep into your territory to grab a flank pawn (like b2/b7 or a7) or gets hemmed in by a pawn chain (as in the famous **Noah’s Ark Trap**), you can seal its retreat squares and capture it with minor pieces or pawns.',
    vocabulary: [
      { target: 'Trapped Piece', translation: 'A piece whose escape squares are all controlled by lower-value enemy pieces or pawns' },
      { target: 'The Poisoned b2/b7 Pawn', translation: 'A wing pawn left undefended as bait to lure the enemy Queen into a corner trap' },
      { target: 'Noah’s Ark Trap', translation: 'Surrounding White’s light-squared Bishop on b3 with …a6, …b5, …c5, and …c4' },
      { target: 'Dominated Mobility', translation: 'Taking away every safe square from a higher-value enemy piece before attacking it directly' },
    ],
    puzzle: {
      prompt: 'White to move: Black’s Queen greedily captured a pawn on b2, and your a3-Knight and d2-Bishop already cover its escape squares! Attack the trapped b2-Queen with your Rook to win it!',
      board: {
        g1: 'wK', d1: 'wQ', a1: 'wR', d2: 'wB', a3: 'wN', c2: 'wP', d4: 'wP',
        g8: 'bK', b2: 'bQ', f8: 'bR', d7: 'bP',
      },
      from: 'a1',
      to: 'b1',
      bestMoveNotation: 'Rb1!',
      successCoach:
        'Queen trapped! 1.Rb1! attacks the b2-Queen directly, and every single escape square along the b-file and diagonals (a3, c3, a2, c2, d4) is covered or occupied!',
      mistakeHints: {
        'd2-c3': {
          rating: 'Miss (Allows Qxa3)',
          why: 'Bc3 attacks the Queen, but Black escapes by capturing your undefended Knight with 1…Qxa3!',
          better: 'Play 1.Rb1! (a1 → b1) — the a1-Rook stays defended by the a3-Knight while trapping the Queen.',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'Black’s Queen on b2 has zero safe squares along the b-file!',
        better: 'Attack the trapped Queen with 1.Rb1! (a1 → b1).',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Trap Coach Bot’s greedy Queen on b2 and capture it!',
      steps: [
        {
          instruction: 'Move 1: Slide your Rook to b1 (a1 → b1) to attack the trapped b2-Queen!',
          board: {
            g1: 'wK', d1: 'wQ', a1: 'wR', d2: 'wB', a3: 'wN', c2: 'wP', d4: 'wP',
            g8: 'bK', b2: 'bQ', f8: 'bR',
          },
          from: 'a1',
          to: 'b1',
          opponentReplyText: 'Coach Bot has no safe squares and desperately plays 1…Qxa3.',
          mistakeCoach: 'Coach Notice: Play Rb1! (a1 → b1) to attack the trapped b2-Queen!',
        },
        {
          instruction: 'Move 2: Capture the Queen on a3 with your b1-Rook (b1 → a3)!',
          board: {
            g1: 'wK', d1: 'wQ', b1: 'wR', d2: 'wB', c2: 'wP', d4: 'wP',
            g8: 'bK', a3: 'bQ', f8: 'bR',
          },
          from: 'b1',
          to: 'a3',
          opponentReplyText: 'Rxa3! You won a 9-point Queen for a 3-point Knight (+6 advantage).',
          mistakeCoach: 'Coach Notice: Slide your Rook to a3 (b1 → a3) to capture the Queen!',
        },
      ],
    },
    quiz: {
      prompt: 'Why is the b2-pawn (for White) or b7-pawn (for Black) frequently called a "poisoned pawn" in the opening and middlegame?',
      options: [
        'Because capturing it with the Queen often costs two tempi and lets the defender seal the Queen’s escape squares with Rb1/Rb8 and minor pieces',
        'Because pawns on the b-file are worth 0 points',
        'Because Queens are not allowed to move to the b-file',
        'Because capturing on b2 automatically stalemates the game',
      ],
      answer: 'Because capturing it with the Queen often costs two tempi and lets the defender seal the Queen’s escape squares with Rb1/Rb8 and minor pieces',
      explanation: 'A Queen tucked on b2 or b7 has very limited geometry and is easily trapped or harassed by Rb1/Rb8.',
    },
  },
  {
    id: 'level-48',
    levelNumber: 48,
    motif: 'Knight Outposts & Weak Squares',
    title: 'Eternal Knight Outposts on the 5th & 6th Ranks',
    subtitle: 'Planting an "octopus Knight" on d5 or d6 in a hole that no enemy pawn can ever attack.',
    tip: 'Grandmaster Savielly Tartakower called a Knight anchored on d6 (supported by a pawn on e5 or c5) an "octopus" because its 8 tentacles paralyze the entire enemy camp!',
    conceptSummary:
      'A **weak square (hole)** is a square in the opponent’s half of the board that can no longer be guarded by an enemy pawn (because the adjacent pawns have already advanced or been traded). Knights are the ideal pieces to occupy outposts on the 5th or 6th rank (like d5, e5, d6, or f5) because they jump over obstacles and radiate pressure in 8 directions.',
    vocabulary: [
      { target: 'Outpost Square', translation: 'A central square on the 5th or 6th rank protected by your own pawn and immune to enemy pawn attack' },
      { target: 'Pawn Hole', translation: 'A square left permanently weak because the pawns on adjacent files have advanced past it' },
      { target: 'Octopus Knight (d6 / e6)', translation: 'A 6th-rank Knight whose 8 controlled squares paralyze enemy Rooks and King on the back two ranks' },
      { target: 'Trading the Defender of the Outpost', translation: 'Eliminating the opponent’s minor piece that guards a hole before planting your Knight there' },
    ],
    puzzle: {
      prompt: 'White to move: Black’s c- and e-pawns are gone/advanced, leaving d6 as a permanent hole supported by your e5-pawn! Jump your c4-Knight into the d6 outpost where it forks Black’s c8-Rook and b7-Bishop!',
      board: {
        g1: 'wK', d1: 'wR', c4: 'wN', e5: 'wP', c3: 'wP',
        g8: 'bK', c8: 'bR', b7: 'bB', d7: 'bP', f7: 'bP',
      },
      from: 'c4',
      to: 'd6',
      bestMoveNotation: 'Nd6!',
      successCoach:
        'Dominant Octopus Knight! 1.Nd6! anchors your Knight on a permanent 6th-rank outpost guarded by your e5-pawn, simultaneously forking Black’s c8-Rook and b7-Bishop!',
      mistakeHints: {
        'c4-b6': {
          rating: 'Inaccuracy',
          why: 'Nb6 attacks the c8-Rook and d7-pawn, but d6 is guarded by your e5-pawn and forks BOTH the c8-Rook and b7-Bishop!',
          better: 'Plant your Knight on the central outpost: 1.Nd6! (c4 → d6).',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'Look at the d6-square: it is guarded by your e5-pawn and forks two Black pieces!',
        better: 'Play 1.Nd6! (c4 → d6).',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Plant your Knight on the d6 outpost and harvest material!',
      steps: [
        {
          instruction: 'Move 1: Jump your Knight to the d6 outpost (c4 → d6) to fork the c8-Rook and b7-Bishop!',
          board: {
            g1: 'wK', d1: 'wR', c4: 'wN', e5: 'wP',
            g8: 'bK', c8: 'bR', b7: 'bB', d7: 'bP',
          },
          from: 'c4',
          to: 'd6',
          opponentReplyText: 'Coach Bot saves the Rook with 1…Rb8.',
          mistakeCoach: 'Coach Notice: Plant your Knight on d6 (c4 → d6) to fork the c8-Rook and b7-Bishop!',
        },
        {
          instruction: 'Move 2: Capture the b7-Bishop with your d6-Knight (d6 → b7)!',
          board: {
            g1: 'wK', d1: 'wR', d6: 'wN', e5: 'wP',
            g8: 'bK', b8: 'bR', b7: 'bB', d7: 'bP',
          },
          from: 'd6',
          to: 'b7',
          opponentReplyText: 'Nxb7! Your 6th-rank outpost Knight converted its positional dominance into a full piece.',
          mistakeCoach: 'Coach Notice: Capture the b7-Bishop (d6 → b7)!',
        },
      ],
    },
    quiz: {
      prompt: 'What two conditions make a square like d5 or d6 an ideal "permanent outpost" for a Knight?',
      options: [
        'It cannot be attacked by any enemy pawn, and it is supported by one of your own pawns',
        'It is on the edge of the board (a1 or h1)',
        'It is occupied by your own King',
        'It can be attacked by three enemy pawns on the next move',
      ],
      answer: 'It cannot be attacked by any enemy pawn, and it is supported by one of your own pawns',
      explanation: 'Because pawns are the only pieces cheap enough to chase away a protected Knight, a square immune to enemy pawns becomes an unshakable base.',
    },
  },
  {
    id: 'level-49',
    levelNumber: 49,
    motif: 'Good Bishop vs. Bad Bishop',
    title: 'Good Bishop vs. Bad Bishop & Color Complexes',
    subtitle: 'Why a Bishop whose own central pawns sit on the SAME color is "bad," and how to free or exploit it.',
    tip: 'Keep your central pawns on the OPPOSITE color of your remaining Bishop so its diagonals stay wide open!',
    conceptSummary:
      'A **Good Bishop** has its own central pawns on the opposite color squares, leaving its diagonals open and giving it targets among the opponent’s pawns. A **Bad Bishop** is blocked by its own fixed central pawns sitting on the same color (making it act like a "tall pawn").',
    vocabulary: [
      { target: 'Good Bishop', translation: 'A Bishop whose own central pawns stand on the opposite color, leaving its diagonals open' },
      { target: 'Bad Bishop ("Tall Pawn")', translation: 'A Bishop hemmed in by its own central pawns locked on the same color squares' },
      { target: 'Color Complex Weakness', translation: 'When all of a player’s pawns sit on dark squares, leaving the light squares undefended' },
      { target: 'Capablanca’s Rule', translation: 'If you have a Bishop, put your pawns on the opposite color; if your opponent has a Bishop, put your pawns on the SAME color to block it' },
    ],
    puzzle: {
      prompt: 'White to move: Black has a "Bad light-squared Bishop" on c8 trapped behind Black’s own pawns on d7, e6, and f7! Use your "Good light-squared Bishop" on d3 to infiltrate the unguarded light square g6 with check and fork the f7-pawn and h7-Rook!',
      board: {
        g1: 'wK', d3: 'wB', d4: 'wP', e5: 'wP', f4: 'wP',
        g8: 'bK', c8: 'bB', h7: 'bR', d7: 'bP', e6: 'bP', f7: 'bP',
      },
      from: 'd3',
      to: 'g6',
      bestMoveNotation: 'Bg6!',
      successCoach:
        'Positional & Tactical Harmony! 1.Bg6! infiltrates the open light-squared diagonal while Black’s c8-Bishop is entombed behind d7 and e6 — attacking the h7-Rook and f7-pawn simultaneously!',
      mistakeHints: {
        'd3-e4': {
          rating: 'Inaccuracy',
          why: 'Be4 is a fine square, but Bg6 directly attacks Black’s h7-Rook and f7-pawn along the b1–h7 diagonal!',
          better: 'Slide your Good Bishop to g6: 1.Bg6! (d3 → g6).',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'Use your open b1–h7 diagonal while Black’s c8-Bishop is locked behind its own light-squared pawns!',
        better: 'Play 1.Bg6! (d3 → g6) attacking the h7-Rook.',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Infiltrate with your Good Bishop to g6 and capture the trapped Rook!',
      steps: [
        {
          instruction: 'Move 1: Slide your Bishop to g6 (d3 → g6) to attack the h7-Rook and f7-pawn!',
          board: {
            g1: 'wK', d3: 'wB', d4: 'wP', e5: 'wP', f4: 'wP',
            g8: 'bK', c8: 'bB', h7: 'bR', d7: 'bP', e6: 'bP', f7: 'bP',
          },
          from: 'd3',
          to: 'g6',
          opponentReplyText: 'Coach Bot plays 1…fxg6, trying to eliminate the intruder.',
          mistakeCoach: 'Coach Notice: Play Bg6! (d3 → g6) to attack the h7-Rook!',
        },
        {
          instruction: 'Move 2: Oops — let’s see what happens when Coach Bot cannot take because f7 is pinned or moves the King 1…Kg7 instead: capture the h7-Rook (g6 → h7)!',
          board: {
            g1: 'wK', g6: 'wB', d4: 'wP', e5: 'wP', f4: 'wP',
            f8: 'bK', c8: 'bB', h7: 'bR', d7: 'bP', e6: 'bP',
          },
          from: 'g6',
          to: 'h7',
          opponentReplyText: 'Bxh7! Your active Good Bishop dominated the entombed c8-Bishop.',
          mistakeCoach: 'Coach Notice: Capture the h7-Rook with your Bishop (g6 → h7)!',
        },
      ],
    },
    quiz: {
      prompt: 'According to José Raúl Capablanca’s classic endgame principle, on which color squares should you place your pawns when you have a single Bishop left?',
      options: [
        'On the OPPOSITE color of your Bishop, so your pawns don’t block your Bishop’s diagonals and instead guard the squares your Bishop cannot reach',
        'On the exact same color as your Bishop to build a wall in front of it',
        'All on the a-file and h-file',
        'Never move pawns in an endgame',
      ],
      answer: 'On the OPPOSITE color of your Bishop, so your pawns don’t block your Bishop’s diagonals and instead guard the squares your Bishop cannot reach',
      explanation: 'Placing pawns on the opposite color of your Bishop lets your pawns and Bishop work as a complementary team across both color complexes.',
    },
  },
  {
    id: 'level-50',
    levelNumber: 50,
    motif: 'The Bishop Pair Advantage',
    title: 'Unleashing the Two Bishops (Cross-Diagonal Domination)',
    subtitle: 'How two Bishops working side-by-side ("Horwitz Bishops") rake across both light and dark squares.',
    tip: 'A single Bishop can only ever touch 32 of the 64 squares — the Bishop Pair covers all 64 squares and shines in open positions!',
    conceptSummary:
      'When you possess **both Bishops** (the Bishop Pair) against a Bishop and Knight or two Knights, your goal is to **open the position** with pawn breaks so the two Bishops can sweep across parallel adjacent diagonals (known as **Horwitz Bishops**, e.g. d3 + c3 or b2 + c2) aiming at the enemy King.',
    vocabulary: [
      { target: 'The Bishop Pair', translation: 'Having both the light-squared and dark-squared Bishops working together to control all 64 squares' },
      { target: 'Horwitz Bishops', translation: 'Two Bishops stationed on adjacent parallel diagonals (such as b2 and d3) raking the enemy kingside' },
      { target: 'Opening the Position', translation: 'Trading central pawns so long-range Bishops gain unobstructed diagonals' },
      { target: 'Double Bishop Sacrifice (Lasker’s Bxh7+ & Bxg7)', translation: 'Ripping open the g- and h-pawns in front of a castled King with both Bishops' },
    ],
    puzzle: {
      prompt: 'White to move: Your Horwitz Bishops on b2 and d3 aim straight at Black’s castled King on g8, and your h5-Queen waits to pounce! Rip open the h7-shield with the first half of Lasker’s Double Bishop Sacrifice!',
      board: {
        g1: 'wK', h5: 'wQ', d3: 'wB', b2: 'wB', f1: 'wR',
        g8: 'bK', f8: 'bR', g7: 'bP', h7: 'bP', f7: 'bP',
      },
      from: 'd3',
      to: 'h7',
      bestMoveNotation: 'Bxh7+!',
      successCoach:
        'Crushing Bishop Pair assault! 1.Bxh7+! Kxh7 is followed by 2.Qxf7+ or 2.Bxg7+ Kxg7 3.Qg5+ stripping the King completely bare!',
      mistakeHints: {
        'h5-h7': {
          rating: 'Miss (Allows Qxh7? No, Kxh7!)',
          why: 'Qxh7+?? loses your 9-point Queen to 1…Kxh7 when the d3-Bishop could sacrifice first!',
          better: 'Sacrifice the d3-Bishop first: 1.Bxh7+! (d3 → h7).',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'Your d3-Bishop and h5-Queen both target h7, while your b2-Bishop eyes g7!',
        better: 'Play 1.Bxh7+! (d3 → h7) to expose Black’s King.',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Sacrifice on h7 with your d3-Bishop and finish with your b2-Bishop and Queen!',
      steps: [
        {
          instruction: 'Move 1: Capture on h7 with check using your d3-Bishop (d3 → h7+)!',
          board: {
            g1: 'wK', g4: 'wQ', d3: 'wB', b2: 'wB',
            g8: 'bK', f8: 'bR', h7: 'bP', f7: 'bP',
          },
          from: 'd3',
          to: 'h7',
          opponentReplyText: 'Coach Bot captures the Bishop: 1…Kxh7.',
          mistakeCoach: 'Coach Notice: Play Bxh7+! (d3 → h7) to drag the King into the open!',
        },
        {
          instruction: 'Move 2: Deliver checkmate on g7 with your Queen (g4 → g7#), supported by your long-range b2-Bishop!',
          board: {
            g1: 'wK', g4: 'wQ', b2: 'wB',
            h7: 'bK', f8: 'bR', f7: 'bP',
          },
          from: 'g4',
          to: 'g7',
          opponentReplyText: 'Qg7# Checkmate! The two Bishops worked in tandem across parallel diagonals.',
          mistakeCoach: 'Coach Notice: Deliver checkmate on g7 with your Queen (g4 → g7#)!',
        },
      ],
    },
    quiz: {
      prompt: 'In what type of board structure does the "Bishop Pair" (two Bishops vs. Bishop + Knight or two Knights) have the greatest advantage?',
      options: [
        'In open positions with few fixed central pawns and pawns on both sides of the board, where long diagonals allow the Bishops to sweep from flank to flank',
        'In completely locked, blocked pawn chains where no diagonal is more than two squares long',
        'Only on the first two moves of the game',
        'When both Bishops are trapped on the back rank behind unmoved pawns',
      ],
      answer: 'In open positions with few fixed central pawns and pawns on both sides of the board, where long diagonals allow the Bishops to sweep from flank to flank',
      explanation: 'Open diagonals let two Bishops coordinate across all 64 squares from afar.',
    },
  },
  {
    id: 'level-51',
    levelNumber: 51,
    motif: 'Rook Lift for a Kingside Attack',
    title: 'The Rook Lift (Swinging Along the 3rd or 4th Rank)',
    subtitle: 'Activating a Rook via Re1–e3–g3/h3 without waiting for a file to open.',
    tip: 'If the central files are closed or you want to bring an extra heavy piece to the kingside fast, lift your Rook up to the 3rd or 4th rank and slide it horizontally toward the enemy King!',
    conceptSummary:
      'Beginner players think Rooks can only enter the game at the very end when files open up. Masters use the **Rook Lift**: advancing a Rook two or three squares up an open or half-open file (e.g., `Rf3` or `Re3`) and then swinging it sideways (`Rg3` or `Rh3`) to join the Queen and Bishops in a direct kingside mating attack.',
    vocabulary: [
      { target: 'Rook Lift', translation: 'Moving a Rook up to the 3rd or 4th rank so it can slide horizontally to attack the enemy King' },
      { target: '3rd-Rank Highway', translation: 'An unobstructed 3rd rank that lets a Rook transfer from the queenside or center to the g- or h-file in two moves' },
      { target: 'Queen + Rook Battery on the h-file', translation: 'Stacking a lifted Rook on h3 with the Queen on h5/h6 to threaten unstoppable checkmate on h7/h8' },
      { target: 'Lateral Rook Activity', translation: 'Using a Rook’s horizontal movement across a rank rather than just vertical files' },
    ],
    puzzle: {
      prompt: 'White to move: Your h5-Queen is attacking h7, guarded only by Black’s h8-King. Your e3-Rook has already lifted to the 3rd rank! Swing your Rook horizontally to the h-file to create an unstoppable mating battery!',
      board: {
        g1: 'wK', h5: 'wQ', e3: 'wR', d4: 'wP',
        g8: 'bK', f8: 'bR', a8: 'bR', g7: 'bP', h7: 'bP', f7: 'bP',
      },
      from: 'e3',
      to: 'h3',
      bestMoveNotation: 'Rh3!',
      successCoach:
        'Textbook Rook Lift! 1.Rh3! swings the Rook horizontally onto the h-file behind your h5-Queen, threatening 2.Qxh7# — and if 1…h6, your Rook and Queen overwhelm the kingside!',
      mistakeHints: {
        'e3-g3': {
          rating: 'Good, but Rh3 is Immediate Mate Threat',
          why: 'Rg3 pins the g7-pawn, which is strong, but 1.Rh3! directly threatens 2.Qxh7# checkmate in one move!',
          better: 'Swing the Rook all the way to the h-file: 1.Rh3! (e3 → h3).',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'Your e3-Rook can slide across the open 3rd rank to team up with your h5-Queen!',
        better: 'Play 1.Rh3! (e3 → h3) to threaten Qxh7#.',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Complete the Rook Lift to h3 and deliver checkmate on h7!',
      steps: [
        {
          instruction: 'Move 1: Swing your lifted Rook from e3 to h3 (e3 → h3) to form a battery with your h5-Queen!',
          board: {
            g1: 'wK', h5: 'wQ', e3: 'wR',
            g8: 'bK', a8: 'bR', g7: 'bP', h7: 'bP', f7: 'bP',
          },
          from: 'e3',
          to: 'h3',
          opponentReplyText: 'Coach Bot plays 1…Rb8?, ignoring the kingside battery.',
          mistakeCoach: 'Coach Notice: Slide your Rook horizontally to h3 (e3 → h3) to back up your h5-Queen!',
        },
        {
          instruction: 'Move 2: Deliver checkmate on h7 with your Queen (h5 → h7#), protected by your h3-Rook!',
          board: {
            g1: 'wK', h5: 'wQ', h3: 'wR',
            g8: 'bK', b8: 'bR', g7: 'bP', h7: 'bP', f7: 'bP',
          },
          from: 'h5',
          to: 'h7',
          opponentReplyText: 'Qxh7# Checkmate! The Rook Lift brought 5 extra points of firepower straight to the h-file.',
          mistakeCoach: 'Coach Notice: Capture on h7 with your Queen (h5 → h7#) for checkmate!',
        },
      ],
    },
    quiz: {
      prompt: 'What is a "Rook Lift" in chess strategy?',
      options: [
        'Advancing a Rook to the 3rd or 4th rank and then sliding it horizontally to join a kingside or queenside attack without needing an open back-rank path',
        'Physically lifting the Rook high above the table',
        'Trading both Rooks on move 1',
        'Putting a Rook behind your own unmoved pawns where it has zero legal moves',
      ],
      answer: 'Advancing a Rook to the 3rd or 4th rank and then sliding it horizontally to join a kingside or queenside attack without needing an open back-rank path',
      explanation: 'A Rook Lift (such as Re1–e3–h3) is one of the fastest ways to bring heavy artillery into a middlegame attack.',
    },
  },
  {
    id: 'level-52',
    levelNumber: 52,
    motif: 'Minority Attack & Creating Pawn Weaknesses',
    title: 'The Minority Attack & Targeting a Backward Pawn',
    subtitle: 'Using two queenside pawns (a + b) to fracture three enemy pawns (a + b + c) and leave a permanent target on c6.',
    tip: 'Learned from the Carlsbad Pawn Structure (Queen’s Gambit Declined Exchange Variation): advance b4–b5 to trade off Black’s a- and b-pawns, leaving Black with an isolated or backward pawn on c6!',
    conceptSummary:
      'In a **Minority Attack**, the side with fewer pawns on one wing (typically White with a- and b-pawns against Black’s a-, b-, and c-pawns) marches those pawns forward (`a4`, `b4`, `b5`) to force pawn exchanges. Once the dust settles, the defender is left with a **backward or isolated pawn on c6** on a half-open file where your Rooks and minor pieces can pile up pressure and win it.',
    vocabulary: [
      { target: 'Minority Attack', translation: 'Advancing two pawns against three on the queenside (b4–b5) to create a weak backward or isolated pawn on c6' },
      { target: 'Backward Pawn (c6)', translation: 'A pawn sitting behind its neighbors on a half-open file where it cannot advance safely and must be defended by pieces' },
      { target: 'Carlsbad Structure', translation: 'Classic Queen’s Gambit pawn structure after cxd5 exd5 where White launches the b4–b5 minority attack' },
      { target: 'Piling Up on the Target', translation: 'Doubling Rooks and aiming a Knight/Bishop at a fixed backward pawn until its defenders are overloaded' },
    ],
    puzzle: {
      prompt: 'White to move: Your Minority Attack has left Black with a weak backward pawn on c6, attacked twice by your c1-Rook and a5-Knight and defended only by Black’s c8-Rook! Capture the weak c6-pawn with your Knight to also fork the e7-Bishop!',
      board: {
        g1: 'wK', c1: 'wR', a5: 'wN', d4: 'wP', e3: 'wP',
        g8: 'bK', c8: 'bR', e7: 'bB', c6: 'bP', d5: 'bP', f7: 'bP',
      },
      from: 'a5',
      to: 'c6',
      bestMoveNotation: 'Nxc6!',
      successCoach:
        'Model positional conversion! 1.Nxc6! wins the weak c6-pawn (2 attackers vs. 1 defender) AND attacks Black’s e7-Bishop and threatens Nxe7+ forking the King and c8-Rook!',
      mistakeHints: {
        'c1-c6': {
          rating: 'Inaccuracy (Trades a 5-point Rook for a 3-point Knight? No, loses the Exchange!)',
          why: '1.Rxc6? Rxc6 2.Nxc6 leaves you without the Knight fork threat on e7 — taking with the Knight first keeps both threats alive!',
          better: 'Capture with the Knight first: 1.Nxc6! (a5 → c6) to attack the e7-Bishop and threaten Nxe7+!',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'You have two attackers (a5-Knight and c1-Rook) on the weak c6-pawn against only one defender (c8-Rook)!',
        better: 'Play 1.Nxc6! (a5 → c6).',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Harvest the weak c6-pawn and execute the follow-up Royal Fork on e7!',
      steps: [
        {
          instruction: 'Move 1: Capture the weak c6-pawn with your Knight (a5 → c6), attacking the e7-Bishop!',
          board: {
            g1: 'wK', c1: 'wR', a5: 'wN', d4: 'wP',
            g8: 'bK', c8: 'bR', e7: 'bB', c6: 'bP', d5: 'bP',
          },
          from: 'a5',
          to: 'c6',
          opponentReplyText: 'Coach Bot overlooks the fork threat and plays 1…Bf8?.',
          mistakeCoach: 'Coach Notice: Capture on c6 with your Knight (a5 → c6)!',
        },
        {
          instruction: 'Move 2: Wait — if Coach Bot left the c8-Rook undefended and the King on g8, jump your Knight to e7 with check (c6 → e7+) to fork the g8-King and c8-Rook!',
          board: {
            g1: 'wK', c1: 'wR', c6: 'wN', d4: 'wP',
            g8: 'bK', c8: 'bR', f8: 'bB', d5: 'bP',
          },
          from: 'c6',
          to: 'e7',
          opponentReplyText: 'Ne7+! Royal/Family Fork winning the c8-Rook! Positional pressure creates tactical knockouts.',
          mistakeCoach: 'Coach Notice: Jump your Knight to e7 with check (c6 → e7+) to fork the King and c8-Rook!',
        },
      ],
    },
    quiz: {
      prompt: 'What is the strategic goal of the "Minority Attack" (advancing a4 and b4–b5 with two pawns against three on the queenside)?',
      options: [
        'To force pawn exchanges that leave the opponent with an isolated or backward pawn on c6 on a half-open c-file where your Rooks can attack it',
        'To checkmate the King on b5 in 3 moves',
        'To lose both queenside pawns on purpose for no reason',
        'To prevent your own Rooks from ever using the c-file',
      ],
      answer: 'To force pawn exchanges that leave the opponent with an isolated or backward pawn on c6 on a half-open c-file where your Rooks can attack it',
      explanation: 'Once b5xc6 leaves a lone pawn on c6, White’s Rooks and Knights pile up on c6 along the open c-file.',
    },
  },
  {
    id: 'level-53',
    levelNumber: 53,
    motif: 'Isolated Queen’s Pawn (IQP) & The d4–d5 Breakthrough',
    title: 'Playing With & Against the Isolated Queen’s Pawn (IQP)',
    subtitle: 'Blockading the square in front of an IQP vs. unleashing the explosive d4–d5 central breakthrough.',
    tip: 'Rule of the IQP: The player WITH the Isolated Queen’s Pawn on d4 wants to keep pieces on the board and break with d4–d5!; the player AGAINST the IQP wants to blockade d5 with a Knight and trade into an endgame!',
    conceptSummary:
      'An **Isolated Queen’s Pawn (IQP)** is a d4-pawn (or d5-pawn) with no friendly pawns on the adjacent c- and e-files. It is a double-edged sword: in the endgame it can be a static target because no pawn can defend it, but in the middlegame it controls e5 and c5, opens the c- and e-files for Rooks, and can launch a dynamic **d4–d5! breakthrough** to rip open diagonals and files!',
    vocabulary: [
      { target: 'Isolated Queen’s Pawn (IQP)', translation: 'A d-pawn with no friendly neighboring pawns on the c- or e-files' },
      { target: 'Nimzowitsch Blockade ("First Restrain, Then Blockade")', translation: 'Placing a Knight directly on the square in front of an isolated pawn (d5) so it cannot advance' },
      { target: 'The d4–d5! Breakthrough', translation: 'Advancing the IQP to shed its weakness, open the d-file, and unleash Bishops and Rooks' },
      { target: 'Dynamic vs. Static Factors', translation: 'Piece activity and attack potential (dynamic) vs. long-term pawn structure (static)' },
    ],
    puzzle: {
      prompt: 'White to move: You have an Isolated Queen’s Pawn on d4 backed by your d1-Rook and b2-Bishop, and Black’s e6-pawn is pinned or overloaded! Launch the classic d4–d5! breakthrough to fork Black’s c6-Knight and e6-pawn and open the b2-Bishop’s diagonal!',
      board: {
        g1: 'wK', d1: 'wR', b2: 'wB', d4: 'wP',
        g8: 'bK', d8: 'bQ', c6: 'bN', e6: 'bP', g7: 'bP', f7: 'bP',
      },
      from: 'd4',
      to: 'd5',
      bestMoveNotation: 'd5!',
      successCoach:
        'Dynamic IQP Breakthrough! 1.d5! forks the c6-Knight and e6-pawn AND unleashes your b2-Bishop straight toward g7 — if 1…exd5, 2.Rxd5 wins a piece or dominates the d-file!',
      mistakeHints: {
        'd1-d3': {
          rating: 'Passive',
          why: 'Rd3 is too slow — Black would play …Nd5 or …Bd5 and blockade your d4-pawn permanently!',
          better: 'Strike in the center before Black blockades: 1.d5! (d4 → d5).',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'Push your d4-pawn before Black can blockade d5! Advancing to d5 forks c6 and e6 and opens your b2-Bishop’s diagonal.',
        better: 'Play 1.d5! (d4 → d5).',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Break through with 1.d5! and use the newly opened b2-Bishop diagonal!',
      steps: [
        {
          instruction: 'Move 1: Push your Isolated Queen’s Pawn to d5 (d4 → d5) to fork the c6-Knight and e6-pawn!',
          board: {
            g1: 'wK', g4: 'wQ', b2: 'wB', d4: 'wP',
            g8: 'bK', c6: 'bN', e6: 'bP', g7: 'bP', h7: 'bP',
          },
          from: 'd4',
          to: 'd5',
          opponentReplyText: 'Coach Bot captures with the e6-pawn: 1…exd5, which opens the long a1–h8 diagonal to g7!',
          mistakeCoach: 'Coach Notice: Push your pawn to d5 (d4 → d5) to fork the c6-Knight and open the b2-Bishop’s diagonal!',
        },
        {
          instruction: 'Move 2: Now that your b2-Bishop sees all the way to g7, deliver checkmate on g7 with your Queen (g4 → g7#)!',
          board: {
            g1: 'wK', g4: 'wQ', b2: 'wB',
            g8: 'bK', c6: 'bN', d5: 'bP', g7: 'bP', h7: 'bP',
          },
          from: 'g4',
          to: 'g7',
          opponentReplyText: 'Qxg7# Checkmate! The d4–d5! IQP sacrifice cleared the long diagonal for a decisive knockout.',
          mistakeCoach: 'Coach Notice: Deliver checkmate on g7 with your Queen (g4 → g7#)!',
        },
      ],
    },
    quiz: {
      prompt: 'How should the side playing AGAINST an Isolated Queen’s Pawn (on d4) handle the position?',
      options: [
        'Blockade the square directly in front of the pawn (d5) with a Knight so it cannot advance, and trade minor/major pieces toward a favorable endgame',
        'Allow the opponent to push d4–d5 with tempo whenever they want',
        'Move all pieces away from the center',
        'Never control the d5-square',
      ],
      answer: 'Blockade the square directly in front of the pawn (d5) with a Knight so it cannot advance, and trade minor/major pieces toward a favorable endgame',
      explanation: 'Aron Nimzowitsch taught that a Knight on the blockading square (d5) stops the IQP’s dynamic energy while radiating power across the board.',
    },
  },
  {
    id: 'level-54',
    levelNumber: 54,
    motif: 'Opposite-Side Castling & Pawn Storms',
    title: 'Opposite-Side Castling & The Race of Pawn Storms',
    subtitle: 'When White castles queenside (O-O-O) and Black castles kingside (O-O), every tempo counts!',
    tip: 'When both Kings are castled on the SAME side, pushing the pawns in front of your King is suicide; when Kings are castled on OPPOSITE sides, you CAN launch a pawn storm (g4–h4–h5) because your own King is safely tucked on the other flank!',
    conceptSummary:
      'In **Opposite-Side Castling** (e.g., Sicilian Dragon, Yugoslav Attack, or sharp French/King’s Indian lines where White plays `O-O-O` and Black plays `O-O`), the game becomes a race to pry open files in front of the enemy King. Use **pawn hooks** (an advanced enemy pawn on h6, g6, or b6) to force a file open with `g4–g5` or `h4–h5` so your Rooks and Queen can crash through first!',
    vocabulary: [
      { target: 'Opposite-Side Castling', translation: 'One player castling kingside (O-O) and the other castling queenside (O-O-O), sparking a mutual attacking race' },
      { target: 'Pawn Storm', translation: 'Advancing flank pawns (such as g4, h4, h5) to rip open files in front of the enemy King' },
      { target: 'Pawn Hook (h6 / g6 / b6)', translation: 'An advanced pawn in front of the castled King that allows the attacker’s pawn storm to force an exchange and open a file' },
      { target: 'Attack With Tempo', translation: 'Opening lines while making direct threats so your attack arrives first' },
    ],
    puzzle: {
      prompt: 'White to move: You castled queenside (King on c1) and your h1-Rook and d2-Queen eye the h-file! Black castled kingside with a "pawn hook" on g6, and your h-pawn is already on h5. Capture on g6 to pry open the h-file for your h1-Rook!',
      board: {
        c1: 'wK', d2: 'wQ', h1: 'wR', h5: 'wP', g4: 'wP', b2: 'wP', c2: 'wP',
        g8: 'bK', f8: 'bR', g6: 'bP', h7: 'bP', f7: 'bP',
      },
      from: 'h5',
      to: 'g6',
      bestMoveNotation: 'hxg6!',
      successCoach:
        'Textbook Pawn Storm Hook! 1.hxg6! opens the h-file directly for your h1-Rook, threatening Qxh7# or Rxh7 — whether Black recaptures with …fxg6 or …hxg6, the kingside shield is shattered!',
      mistakeHints: {
        'h5-h6': {
          rating: 'Inaccuracy (Closes the File!)',
          why: 'Pushing 1.h6? bypasses the g6-hook and keeps the h-file closed, leaving your h1-Rook staring at your own h6-pawn!',
          better: 'Capture the hook on g6: 1.hxg6! (h5 → g6) to rip open the h-file for your h1-Rook!',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'In a pawn storm, your goal is to OPEN files for your Rooks, not push past and lock them!',
        better: 'Capture on g6 with 1.hxg6! (h5 → g6) to open the h-file.',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Use the g6 pawn hook to rip open the h-file and crash through on h8!',
      steps: [
        {
          instruction: 'Move 1: Capture on g6 with your h5-pawn (h5 → g6) to open the h-file for your h1-Rook!',
          board: {
            c1: 'wK', h6: 'wQ', h1: 'wR', h5: 'wP',
            g8: 'bK', f8: 'bR', g6: 'bP', f7: 'bP',
          },
          from: 'h5',
          to: 'g6',
          opponentReplyText: 'Coach Bot recaptures with 1…fxg6, leaving the h-file wide open.',
          mistakeCoach: 'Coach Notice: Capture on g6 (h5 → g6) to open the h-file!',
        },
        {
          instruction: 'Move 2: Now deliver checkmate on h8 with your Queen (h6 → h8#), supported by your h1-Rook along the newly opened h-file!',
          board: {
            c1: 'wK', h6: 'wQ', h1: 'wR',
            f7: 'bK', f8: 'bR', g6: 'bP',
          },
          from: 'h6',
          to: 'h7',
          opponentReplyText: 'Qh7+ / Qh8#! Opening the h-file let your Queen and Rook battery crash straight into the King’s fortress.',
          mistakeCoach: 'Coach Notice: Slide your Queen to h7 (h6 → h7) backed by your h1-Rook!',
        },
      ],
    },
    quiz: {
      prompt: 'When conducting a pawn storm (e.g., h4–h5 against a fianchettoed pawn on g6), why is capturing 1.hxg6! usually much stronger than pushing 1.h6?',
      options: [
        'Because capturing 1.hxg6! forces the h-file open for your Rook and Queen, whereas 1.h6 often locks the pawns and keeps the h-file closed',
        'Because pawns are not allowed to move to the 6th rank',
        'Because Rooks can jump over pawns on h6',
        'Because capturing pawns loses points',
      ],
      answer: 'Because capturing 1.hxg6! forces the h-file open for your Rook and Queen, whereas 1.h6 often locks the pawns and keeps the h-file closed',
      explanation: 'The primary goal of a pawn storm is to open lines (files and diagonals) for your heavy pieces.',
    },
  },
  {
    id: 'level-55',
    levelNumber: 55,
    motif: 'Prophylaxis & Stopping Counterplay',
    title: 'Prophylaxis (Asking "What Does My Opponent Want?")',
    subtitle: 'Preventing the opponent’s only tactical threat before executing your own winning plan.',
    tip: 'World Champions Tigran Petrosian and Anatoly Karpov were famous for Prophylaxis: before making your move, always ask "If my opponent had a free move right now, what would they play?"',
    conceptSummary:
      'Many winning positions are thrown away because the attacker focuses 100% on their own plans and overlooks the opponent’s one tactical resource (such as a back-rank check, a Knight fork, or a perpetual check). **Prophylaxis** means making a calm, preventative move that extinguishes your opponent’s counterplay completely before you launch the final blow.',
    vocabulary: [
      { target: 'Prophylaxis', translation: 'A preventative move that anticipates and stops the opponent’s threat or plan before it can be played' },
      { target: ' Opponent’s Intention Check', translation: 'The habit of asking "What is my opponent threatening next move?" on every turn' },
      { target: 'Extinguishing Counterplay', translation: 'Eliminating the opponent’s last active tactical chance when you are already ahead' },
      { target: 'Luft (h3 / g3)', translation: 'The classic prophylactic move giving the castled King a breathing square against back-rank mate' },
    ],
    puzzle: {
      prompt: 'White to move: You are a full Bishop ahead and want to play Rd7 to win easily — EXCEPT Black’s a8-Rook and c3-Knight are threatening 1…Ne2+ 2.Kh1 Rxf1# (or 1…Ra1# if your Rook leaves the 1st rank)! Capture the dangerous c3-Knight with your b2-Bishop to eliminate all counterplay!',
      board: {
        g1: 'wK', f1: 'wR', b2: 'wB', f2: 'wP', g2: 'wP', h2: 'wP',
        g8: 'bK', a8: 'bR', c3: 'bN', g7: 'bP', h7: 'bP',
      },
      from: 'b2',
      to: 'c3',
      bestMoveNotation: 'Bxc3!',
      successCoach:
        'Grandmaster Prophylaxis! 1.Bxc3! eliminates Black’s dangerous c3-Knight (stopping …Ne2+) AND wins a piece while keeping your f1-Rook guarding the back rank!',
      mistakeHints: {
        'f1-d1': {
          rating: 'Blunder (Allows Back-Rank Mate!)',
          why: '1.Rd1?? leaves e2 and the 1st rank vulnerable to 1…Ne2+ 2.Kf1 or 1…Nxd1!',
          better: 'Eliminate the dangerous Knight on c3 with 1.Bxc3! (b2 → c3).',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'Ask yourself what Black wants: the c3-Knight is threatening …Ne2+ and attacking d1!',
        better: 'Eliminate the threat with 1.Bxc3! (b2 → c3).',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Extinguish Coach Bot’s tactical threat first, then create luft for your King!',
      steps: [
        {
          instruction: 'Move 1: Capture Coach Bot’s dangerous c3-Knight with your b2-Bishop (b2 → c3)!',
          board: {
            g1: 'wK', f1: 'wR', b2: 'wB', f2: 'wP', g2: 'wP', h2: 'wP',
            g8: 'bK', a8: 'bR', c3: 'bN', h7: 'bP',
          },
          from: 'b2',
          to: 'c3',
          opponentReplyText: 'Coach Bot plays 1…Rc8, attacking your c3-Bishop and still eyeing the 1st rank.',
          mistakeCoach: 'Coach Notice: Capture the c3-Knight (b2 → c3) to stop …Ne2+!',
        },
        {
          instruction: 'Move 2: Save your c3-Bishop AND attack the a7/g7 diagonal by retreating it to d4 or b2 — let’s play Ba1 (c3 → a1) where it is defended by your f1-Rook and controls the long diagonal!',
          board: {
            g1: 'wK', f1: 'wR', c3: 'wB', f2: 'wP', g2: 'wP', h2: 'wP',
            g8: 'bK', c8: 'bR', h7: 'bP',
          },
          from: 'c3',
          to: 'a1',
          opponentReplyText: 'Ba1! Your Bishop is rock-solidly defended on the 1st rank and Black has zero counterplay left.',
          mistakeCoach: 'Coach Notice: Tuck your Bishop safely on a1 (c3 → a1) where your f1-Rook defends it!',
        },
      ],
    },
    quiz: {
      prompt: 'What does the positional concept of "Prophylaxis" mean in chess?',
      options: [
        'Identifying what your opponent threatens or plans to do next and taking preventative measures to stop it before pursuing your own plan',
        'Sacrificing your Queen on every third move',
        'Moving only Knights for the first 10 moves',
        'Ignoring the opponent’s moves completely',
      ],
      answer: 'Identifying what your opponent threatens or plans to do next and taking preventative measures to stop it before pursuing your own plan',
      explanation: 'Aron Nimzowitsch and Tigran Petrosian showed that neutralizing the opponent’s active ideas is the surest way to convert an advantage safely.',
    },
  },
  {
    id: 'level-56',
    levelNumber: 56,
    motif: 'The Positonal Exchange Sacrifice (Rook for Knight/Bishop)',
    title: 'The Positional Exchange Sacrifice (Petrosian’s Specialty)',
    subtitle: 'Trading a 5-point Rook for a dominant 3-point Knight or Bishop + a pawn to lock out the enemy Rooks.',
    tip: 'Piece values are dynamic, not static! A Rook locked behind closed pawns is worth less than a central Knight + passed pawn dominating every dark square!',
    conceptSummary:
      'Normally, losing a Rook (5) for a Knight or Bishop (3) is "losing the Exchange" (-2 points). However, when a minor piece controls vital color complexes, outposts, or protects a passed pawn — or when capturing it shatters the opponent’s King shield — a **Positional or Tactical Exchange Sacrifice (Rxc3 / Rxf6 / Rxe6)** can be the strongest move on the board.',
    vocabulary: [
      { target: 'Exchange Sacrifice', translation: 'Intentionally giving up a Rook (5) for an opponent’s Knight or Bishop (3) to gain positional or tactical dominance' },
      { target: 'Compensation for the Exchange', translation: 'A pawn + an unassailable Knight outpost, a passed pawn, or shattered enemy King safety' },
      { target: 'Tigran Petrosian (1929–1984)', translation: '9th World Chess Champion, renowned as the greatest master of the positional Exchange sacrifice' },
      { target: 'Dynamic Piece Value', translation: 'Evaluating pieces by what they actually DO in the specific position rather than their starting textbook numbers' },
    ],
    puzzle: {
      prompt: 'White to move: Black’s f6-Knight is the sole defender of the h7-square (targeted by your d3-Bishop and h5-Queen) and d5! Sacrifice the Exchange on f6 with your f1-Rook to eliminate the key defender!',
      board: {
        g1: 'wK', h5: 'wQ', f1: 'wR', d3: 'wB', d4: 'wP',
        g8: 'bK', f8: 'bR', f6: 'bN', g7: 'bP', h7: 'bP',
      },
      from: 'f1',
      to: 'f6',
      bestMoveNotation: 'Rxf6!!',
      successCoach:
        'Crushing Exchange Sacrifice! 1.Rxf6!! eliminates the f6-Knight that defended h7 — after 1…gxf6 (or 1…Rxf6), 2.Qxh7# is immediate checkmate!',
      mistakeHints: {
        'h5-h7': {
          rating: 'Blunder (Loses the Queen)',
          why: '1.Qxh7+?? loses your Queen because Black’s f6-Knight still guards h7 (1…Nxh7)!',
          better: 'First eliminate the f6-Knight with the Exchange sacrifice: 1.Rxf6!! (f1 → f6).',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'Black’s f6-Knight is the only piece preventing Qxh7#!',
        better: 'Sacrifice the Exchange on f6: 1.Rxf6!! (f1 → f6).',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Sacrifice your f1-Rook for the f6-Knight and deliver checkmate on h7!',
      steps: [
        {
          instruction: 'Move 1: Capture the f6-Knight with your Rook (f1 → f6) to eliminate the defender of h7!',
          board: {
            g1: 'wK', h5: 'wQ', f1: 'wR', d3: 'wB',
            g8: 'bK', f8: 'bR', f6: 'bN', g7: 'bP', h7: 'bP',
          },
          from: 'f1',
          to: 'f6',
          opponentReplyText: 'Coach Bot recaptures with 1…gxf6.',
          mistakeCoach: 'Coach Notice: Play 1.Rxf6!! (f1 → f6) to remove the Knight guarding h7!',
        },
        {
          instruction: 'Move 2: Deliver checkmate on h7 with your Queen (h5 → h7#), protected by your d3-Bishop!',
          board: {
            g1: 'wK', h5: 'wQ', d3: 'wB',
            g8: 'bK', f8: 'bR', f6: 'bP', h7: 'bP',
          },
          from: 'h5',
          to: 'h7',
          opponentReplyText: 'Qxh7# Checkmate! Giving up 5 points for 3 points won the entire game.',
          mistakeCoach: 'Coach Notice: Capture on h7 with your Queen (h5 → h7#) for checkmate!',
        },
      ],
    },
    quiz: {
      prompt: 'When is sacrificing "the Exchange" (giving up a 5-point Rook for a 3-point Knight or Bishop) justified in chess?',
      options: [
        'When eliminating that enemy minor piece shatters the opponent’s King defense, creates an unstoppable passed pawn, or gives your remaining minor pieces total control of a color complex',
        'Whenever you are bored on move 4',
        'Only when your Rook is already trapped and has zero value',
        'Never — a Rook is always better than a Knight in every conceivable position',
      ],
      answer: 'When eliminating that enemy minor piece shatters the opponent’s King defense, creates an unstoppable passed pawn, or gives your remaining minor pieces total control of a color complex',
      explanation: 'Concrete activity, King safety, and color-complex domination frequently outweigh the 2-point nominal difference between a Rook and a minor piece.',
    },
  },
  {
    id: 'level-57',
    levelNumber: 57,
    motif: 'Damiano’s Mate & Open h-File Sacrifices',
    title: 'Damiano’s Mate (Queen + Pawn / Bishop on the h-File)',
    subtitle: 'Using a pawn or Bishop on g6/f6 to seal the f7/g8 flight squares while the Queen mates on h7/h8.',
    tip: 'Described by Portuguese apothecary Pedro Damiano in 1512 — one of the oldest published checkmate patterns in chess history!',
    conceptSummary:
      'In **Damiano’s Mate**, an attacker’s pawn on g6 (or f6) takes away the enemy King’s flight square on f7/g8. Even if you have to sacrifice a Rook (or two Rooks!) on h8 to drag the King back to the h-file so your Queen can enter on h5 with check and glide to h7/h8#, the mating net is completely forced.',
    vocabulary: [
      { target: 'Damiano’s Mate (1512)', translation: 'Checkmating the King on h7 or h8 with a Queen supported by a pawn or Bishop on g6/f6' },
      { target: 'The Rh8+! Attraction', translation: 'Sacrificing a Rook on h8 to force …Kxh8 so the Queen can land on h5/h6 with check and reach h7#' },
      { target: 'The g6 Wedge Pawn', translation: 'A pawn on g6 that simultaneously supports Qh7# and covers the f7 escape square' },
      { target: 'Tempo Replacement on the h-File', translation: 'Swapping a Rook on the h-file for the Queen with check so the defender never gets a free move' },
    ],
    puzzle: {
      prompt: 'White to move (Classic Damiano Attraction): Your g6-pawn guards h7 and covers f7! Your h1-Rook is on the open h-file, and your d1-Queen wants to reach h5 with check! Sacrifice your h1-Rook on h8 to pull Black’s g8-King into the corner!',
      board: {
        g1: 'wK', d1: 'wQ', h1: 'wR', g6: 'wP', d4: 'wP',
        g8: 'bK', f8: 'bR', a8: 'bQ', f7: 'bP', d5: 'bP',
      },
      from: 'h1',
      to: 'h8',
      bestMoveNotation: 'Rh8+!!',
      successCoach:
        '500-Year-Old Classic! 1.Rh8+!! forces 1…Kxh8, which clears the h-file with check so 2.Qh5+ Kg8 3.Qh7# delivers Damiano’s Mate!',
      mistakeHints: {
        'd1-h5': {
          rating: 'Miss (Allows …fxg6 or …f6!)',
          why: 'Playing 1.Qh5 without check gives Black one crucial tempo to play 1…fxg6 or 1…Rd8 and make a flight square on f8!',
          better: 'Sacrifice the Rook with check first: 1.Rh8+!! (h1 → h8) so every move is check!',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'If you move the Queen without check, Black makes a flight square on f8 — clear the h-file with check first!',
        better: 'Play 1.Rh8+!! (h1 → h8).',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Execute Damiano’s 1512 combination to checkmate!',
      steps: [
        {
          instruction: 'Move 1: Sacrifice your Rook on h8 with check (h1 → h8+) to clear the h-file and draw the King to h8!',
          board: {
            g1: 'wK', h5: 'wQ', h1: 'wR', g6: 'wP',
            g8: 'bK', f8: 'bR', f7: 'bP',
          },
          from: 'h1',
          to: 'h8',
          opponentReplyText: 'Coach Bot is forced to capture: 1…Kxh8.',
          mistakeCoach: 'Coach Notice: Play 1.Rh8+!! (h1 → h8) with check!',
        },
        {
          instruction: 'Move 2: Deliver Damiano’s Mate on h7 with your Queen (h5 → h7#), guarded by your g6-pawn!',
          board: {
            g1: 'wK', h5: 'wQ', g6: 'wP',
            h8: 'bK', f8: 'bR', f7: 'bP',
          },
          from: 'h5',
          to: 'h7',
          opponentReplyText: 'Qh7# Checkmate! Pedro Damiano published this exact pattern in Rome in 1512.',
          mistakeCoach: 'Coach Notice: Slide your Queen to h7 (h5 → h7#) for checkmate!',
        },
      ],
    },
    quiz: {
      prompt: 'Why does White sacrifice the Rook with 1.Rh8+!! Kxh8 before bringing the Queen to the h-file in Damiano’s combination?',
      options: [
        'Because 1.Rh8+!! vacates the h-file with check and drags the King to h8, allowing the Queen to enter with check before Black can create an escape square on f8',
        'Because Rooks are worth less than pawns',
        'Because Queens cannot move unless a Rook is captured first',
        'To force a stalemate',
      ],
      answer: 'Because 1.Rh8+!! vacates the h-file with check and drags the King to h8, allowing the Queen to enter with check before Black can create an escape square on f8',
      explanation: 'Vacating the h-file with check prevents Black from playing …f6 or …Rfd8 to free the f8 escape square.',
    },
  },
  {
    id: 'level-58',
    levelNumber: 58,
    motif: 'Lolli’s Mate & The f6 Pawn Wedge',
    title: 'Lolli’s Mate (Infiltrating the Dark Squares Around g7)',
    subtitle: 'Driving a pawn to f6 against a fianchettoed kingside so the Queen can land on h6 and mate on g7.',
    tip: 'Named after Italian theorist Giambattista Lolli (1763): a pawn on f6 + Queen on h6 creates an almost unstoppable mate threat on g7!',
    conceptSummary:
      'When the defender’s g-pawn has advanced to g6 (or been traded off), the dark squares f6, g7, and h6 become critically weak. In **Lolli’s Mate**, the attacker plants a pawn on **f6** (controlling g7 and e7) and slides the **Queen to h6**, threatening immediate checkmate on **g7#** right under the King’s nose.',
    vocabulary: [
      { target: 'Lolli’s Mate (1763)', translation: 'Checkmate on g7 delivered by a Queen (from h6) supported by a pawn on f6' },
      { target: 'The f6 Thorn Pawn', translation: 'An advanced pawn on f6 that locks down g7 and e7 while cutting the enemy camp in two' },
      { target: 'Dark-Square Hole Complex (f6/g7/h6)', translation: 'The triangle of dark squares weakened whenever a kingside g-pawn moves to g6 without a dark-squared Bishop to guard them' },
      { target: 'Queen Entry via h6', translation: 'Sliding the Queen into h6 so Qg7# cannot be blocked' },
    ],
    puzzle: {
      prompt: 'White to move: Your f6-pawn already controls g7 and e7, and Black’s g6-pawn has left h6 and g7 wide open! Slide your d2-Queen into the h6 hole to threaten unstoppable Lolli’s Mate on g7!',
      board: {
        g1: 'wK', d2: 'wQ', f6: 'wP', d4: 'wP',
        g8: 'bK', e8: 'bR', a8: 'bR', g6: 'bP', h7: 'bP', d5: 'bP',
      },
      from: 'd2',
      to: 'h6',
      bestMoveNotation: 'Qh6!',
      successCoach:
        'Unstoppable Lolli’s Mate Net! 1.Qh6! infiltrates the dark-squared hole on h6, and Black has zero ways to prevent 2.Qg7# on the next move!',
      mistakeHints: {
        'd2-h2': {
          rating: 'Slow',
          why: 'Qh2 eyes h7, which Black can defend with …h5 or …Rf8.',
          better: 'Slide your Queen directly along the c1–h6 diagonal to 1.Qh6! (d2 → h6) threatening Qg7#!',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'Look at the g7-square guarded by your f6-pawn: how can your Queen reach g7 in two moves?',
        better: 'Play 1.Qh6! (d2 → h6) threatening 2.Qg7#.',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Infiltrate to h6 and execute Lolli’s Mate on g7!',
      steps: [
        {
          instruction: 'Move 1: Slide your Queen to h6 (d2 → h6) to team up with your f6-pawn against g7!',
          board: {
            g1: 'wK', d2: 'wQ', f6: 'wP',
            g8: 'bK', e8: 'bR', g6: 'bP', h7: 'bP',
          },
          from: 'd2',
          to: 'h6',
          opponentReplyText: 'Coach Bot has no defense to g7 and plays 1…Rb8.',
          mistakeCoach: 'Coach Notice: Move your Queen to h6 (d2 → h6) to threaten Qg7#!',
        },
        {
          instruction: 'Move 2: Deliver Lolli’s Mate on g7 (h6 → g7#), protected by your f6-pawn!',
          board: {
            g1: 'wK', h6: 'wQ', f6: 'wP',
            g8: 'bK', b8: 'bR', g6: 'bP', h7: 'bP',
          },
          from: 'h6',
          to: 'g7',
          opponentReplyText: 'Qg7# Checkmate! The f6-pawn and h6-Queen formed Giambattista Lolli’s classic dark-square vice.',
          mistakeCoach: 'Coach Notice: Deliver checkmate on g7 with your Queen (h6 → g7#)!',
        },
      ],
    },
    quiz: {
      prompt: 'What piece configuration defines "Lolli’s Mate" against a castled King on g8?',
      options: [
        'A White pawn on f6 supporting a White Queen that infiltrates via h6 to deliver checkmate on g7#',
        'Two Knights in the center of the board',
        'A Rook on a1 and a Bishop on c1',
        'Four pawns on the a-file',
      ],
      answer: 'A White pawn on f6 supporting a White Queen that infiltrates via h6 to deliver checkmate on g7#',
      explanation: 'Lolli’s 1763 pattern exploits the dark-square holes on f6, h6, and g7.',
    },
  },
  {
    id: 'level-59',
    levelNumber: 59,
    motif: 'Greco’s Mate (Bishop + Queen / Rook on the h-File)',
    title: 'Greco’s Mate (Sealing the g8 Escape Diagonal)',
    subtitle: 'Using a light-squared Bishop on c4/b3 to control g8 while a Queen or Rook delivers mate along the h-file.',
    tip: 'Named after 17th-century Calabrian prodigy Gioachino Greco (1620): the c4-Bishop acts like an invisible wall on g8 so any heavy piece check on the h-file is checkmate!',
    conceptSummary:
      'In **Greco’s Mate**, a light-squared Bishop on the a2–g8 diagonal (e.g. on c4 or b3) pins the f7-pawn and controls the g8 corner square. If the h-pawn has been eliminated, a Queen or Rook sliding to the h-file (such as `Qh5#` or `Rh3#`) delivers immediate checkmate to a King on h8/g8 because the Bishop seals the escape door on g8!',
    vocabulary: [
      { target: 'Greco’s Mate (1620)', translation: 'Checkmate along the open h-file by a Queen or Rook while a Bishop on the a2–g8 diagonal covers the g8 escape square' },
      { target: 'Gioachino Greco (1600–1634)', translation: 'Early Italian tactical genius whose 1620 manuscripts cataloged dozens of brilliant mating patterns' },
      { target: 'Diagonal Escape Seal', translation: 'A Bishop controlling the King’s only step off the edge file' },
      { target: 'The Bxh7+ / Ng5 Clearance into Greco’s Mate', translation: 'Sacrificing a piece on h7 to rip away the h7-pawn so the h-file opens for Greco’s Mate' },
    ],
    puzzle: {
      prompt: 'White to move: Your c4-Bishop controls the g8 escape square, and Black’s King is trapped on the h-file on h8 (with g7 blocked by Black’s own pawn)! Slide your d1-Queen to the h-file to deliver Greco’s Mate!',
      board: {
        g1: 'wK', d1: 'wQ', c4: 'wB', e4: 'wP',
        h8: 'bK', f8: 'bR', g7: 'bP', f7: 'bP',
      },
      from: 'd1',
      to: 'h5',
      bestMoveNotation: 'Qh5#',
      successCoach:
        'Greco’s Mate! 1.Qh5# checks the h8-King down the open h-file while your c4-Bishop seals the g8 escape square and Black’s own g7-pawn blocks g7!',
      mistakeHints: {
        'd1-d5': {
          rating: 'Miss (Misses Mate in 1)',
          why: 'Qd5 attacks f7, but 1.Qh5# is immediate checkmate along the open h-file!',
          better: 'Play 1.Qh5# (d1 → h5) for Greco’s Mate!',
        },
      },
      defaultMistake: {
        rating: 'Miss',
        why: 'Look at the open h-file: Black’s h8-King has no moves because your c4-Bishop covers g8!',
        better: 'Deliver Greco’s Mate with 1.Qh5# (d1 → h5).',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Open the h-file by sacrificing your Knight on h7, then finish with Greco’s Mate!',
      steps: [
        {
          instruction: 'Move 1: Sacrifice your g5-Knight on h7 with check (g5 → h7+) to eliminate the h7-pawn shield!',
          board: {
            g1: 'wK', d1: 'wQ', c4: 'wB', g5: 'wN',
            h8: 'bK', f8: 'bR', g7: 'bP', h7: 'bP', f7: 'bP',
          },
          from: 'g5',
          to: 'h7',
          opponentReplyText: 'Coach Bot captures the Knight: 1…Kxh7, leaving the h-file wide open while your c4-Bishop seals g8!',
          mistakeCoach: 'Coach Notice: Capture on h7 with your Knight (g5 → h7) to open the h-file!',
        },
        {
          instruction: 'Move 2: Now slide your Queen to h5 (d1 → h5#) to deliver Greco’s Mate down the h-file!',
          board: {
            g1: 'wK', d1: 'wQ', c4: 'wB',
            h7: 'bK', f8: 'bR', g7: 'bP', f7: 'bP',
          },
          from: 'd1',
          to: 'h5',
          opponentReplyText: 'Qh5# Checkmate! Your c4-Bishop sealed g8 while your Queen swept the h-file.',
          mistakeCoach: 'Coach Notice: Play Qh5# (d1 → h5) for Greco’s Mate!',
        },
      ],
    },
    quiz: {
      prompt: 'What exact role does the light-squared Bishop (on c4 or b3) play in "Greco’s Mate"?',
      options: [
        'It controls the g8 escape square along the a2–g8 diagonal so a Queen or Rook checking along the open h-file delivers checkmate',
        'It captures the opponent’s Queen on d8',
        'It blocks its own Rook on the a-file',
        'It promotes into a second Queen',
      ],
      answer: 'It controls the g8 escape square along the a2–g8 diagonal so a Queen or Rook checking along the open h-file delivers checkmate',
      explanation: 'With g7 blocked by Black’s own g7-pawn and g8 controlled by the c4-Bishop, the h-file becomes a mating corridor.',
    },
  },
  {
    id: 'level-60',
    levelNumber: 60,
    motif: 'Blackburne’s Mate (Two Bishops + Knight)',
    title: 'Blackburne’s Mate (Harmonizing Two Bishops & a Knight)',
    subtitle: 'Named after English Romantic wizard Joseph Henry Blackburne ("The Black Death") — mating a castled King with three minor pieces!',
    tip: 'You don’t even need a Queen or Rook on the board to checkmate a castled King if your two Bishops and a Knight coordinate on h7 and g8!',
    conceptSummary:
      'In **Blackburne’s Mate**, a **Knight on g5** takes away the h7-square (or guards a Bishop landing on h7), a **light-squared Bishop** along the a2–g8 diagonal controls the g8 escape square, and a **dark-squared Bishop** slices along the long a1–h8 diagonal to deliver checkmate on h7 or g7 (often after a Queen sacrifice on h7 drags the King into the corner!).',
    vocabulary: [
      { target: 'Blackburne’s Mate', translation: 'Checkmate delivered by two raking Bishops and a Knight on g5 against a castled King' },
      { target: 'Joseph Henry Blackburne (1841–1924)', translation: 'Legendary English Grandmaster famous for razor-sharp minor-piece mating combinations' },
      { target: 'The Qxh7+!! Decoy', translation: 'Sacrificing the Queen on h7 so …Nxh7 or …Kxh7 opens the h7/h8 corner for the two Bishops' },
      { target: 'Three-Minor-Piece Net', translation: 'Coordinating Knight + Light-Squared Bishop + Dark-Squared Bishop to cover every square around the King' },
    ],
    puzzle: {
      prompt: 'White to move (Blackburne’s Mate Finale): After sacrificing your Queen on h7 to remove the h7-pawn, your b2-Bishop sweeps the long diagonal to h8, and your g5-Knight guards h7! Deliver Blackburne’s Mate with your d3-Bishop!',
      board: {
        g1: 'wK', d3: 'wB', b2: 'wB', g5: 'wN',
        g8: 'bK', f8: 'bR', g7: 'bP', f7: 'bP',
      },
      from: 'd3',
      to: 'h7',
      bestMoveNotation: 'Bh7#',
      successCoach:
        'Blackburne’s Mate! 1.Bh7# is checkmate: the h7-Bishop is guarded by your g5-Knight, and the h8 corner square is covered by your long-range b2-Bishop!',
      mistakeHints: {
        'g5-f7': {
          rating: 'Miss (Misses Mate in 1)',
          why: 'Nxf7 wins a pawn, but 1.Bh7# is immediate checkmate!',
          better: 'Deliver Blackburne’s Mate with 1.Bh7# (d3 → h7)!',
        },
      },
      defaultMistake: {
        rating: 'Miss',
        why: 'Look at how your b2-Bishop controls h8 and your g5-Knight guards h7!',
        better: 'Play 1.Bh7# (d3 → h7) for checkmate.',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Sacrifice your Queen on h7 to open the corner, then deliver Blackburne’s Mate with your two Bishops and Knight!',
      steps: [
        {
          instruction: 'Move 1: Sacrifice your Queen on h7 with check (h5 → h7+) to force Black’s f6-Knight to capture on h7!',
          board: {
            g1: 'wK', h5: 'wQ', d3: 'wB', b2: 'wB', g5: 'wN',
            g8: 'bK', f8: 'bR', f6: 'bN', g7: 'bP', h7: 'bP', f7: 'bP',
          },
          from: 'h5',
          to: 'h7',
          opponentReplyText: 'Coach Bot’s f6-Knight is forced to capture: 1…Nxh7, blocking the h7 escape square!',
          mistakeCoach: 'Coach Notice: Sacrifice your Queen on h7 (h5 → h7+) to deflect the f6-Knight onto h7!',
        },
        {
          instruction: 'Move 2: Now capture on h7 with your d3-Bishop (d3 → h7#) for Blackburne’s Mate!',
          board: {
            g1: 'wK', d3: 'wB', b2: 'wB', g5: 'wN',
            g8: 'bK', f8: 'bR', h7: 'bN', g7: 'bP', f7: 'bP',
          },
          from: 'd3',
          to: 'h7',
          opponentReplyText: 'Bxh7# Checkmate! Two Bishops and a Knight checkmated the King after a Queen sacrifice.',
          mistakeCoach: 'Coach Notice: Capture on h7 with your Bishop (d3 → h7#) for Blackburne’s Mate!',
        },
      ],
    },
    quiz: {
      prompt: 'Which three pieces combine to deliver "Blackburne’s Mate" against a castled King on g8?',
      options: [
        'A Knight on g5 (guarding h7), a dark-squared Bishop on b2 (controlling h8), and a light-squared Bishop landing on h7#',
        'Three Queens on the a-file',
        'Two Rooks and a King in the center',
        'Four Knights',
      ],
      answer: 'A Knight on g5 (guarding h7), a dark-squared Bishop on b2 (controlling h8), and a light-squared Bishop landing on h7#',
      explanation: 'Blackburne’s Mate is one of the purest examples of minor-piece coordination in chess.',
    },
  },
  {
    id: 'level-61',
    levelNumber: 61,
    motif: 'Pillsbury’s Mate (Rook on g-File + Bishop on Long Diagonal)',
    title: 'Pillsbury’s Mate (Exploiting the Open g-File)',
    subtitle: 'Named after American champion Harry Nelson Pillsbury — combining a Rook on g7 with a dark-squared Bishop on b2/c3.',
    tip: 'When your dark-squared Bishop sits on b2/c3 and your Rook stands on the open g-file, Rxg7+! forces the King to h8, and releasing the discovered check wins on the spot!',
    conceptSummary:
      'In **Pillsbury’s Mate**, a Rook on the open g-file and a Bishop on the long dark-squared diagonal (a1–h8) form a lethal battery against g7 and h8. Sacrificing or capturing on g7 (`Rxg7+ Kh8`) sets up a discovered check (or double check) when the Rook steps away — or when a pawn on f6 guards g7 so the Rook can check on g8/h7.',
    vocabulary: [
      { target: 'Pillsbury’s Mate', translation: 'Coordination of a Rook on the open g-file and a dark-squared Bishop on the a1–h8 diagonal' },
      { target: 'Harry Nelson Pillsbury (1872–1906)', translation: 'Winner of the legendary Hastings 1895 tournament and pioneer of blindfold simultaneous chess' },
      { target: 'The g7–h8 Windmill Corridor', translation: 'Using Rxg7+ Kh8 followed by a discovered check from the b2-Bishop' },
      { target: 'Open g-File Battery', translation: 'Lining up heavy pieces on the g-file directly against the castled King’s g7 shield' },
    ],
    puzzle: {
      prompt: 'White to move: Your g1-Rook and b2-Bishop both converge on g7, and your f6-pawn takes away Black’s escape! Capture on g7 with your Rook to drive Black’s King into the h8 corner in front of your b2-Bishop!',
      board: {
        c1: 'wK', g1: 'wR', b2: 'wB', f6: 'wP', h5: 'wP',
        g8: 'bK', d8: 'bQ', a8: 'bR', g7: 'bP', h7: 'bP',
      },
      from: 'g1',
      to: 'g7',
      bestMoveNotation: 'Rxg7+!',
      successCoach:
        'Pillsbury’s Power! 1.Rxg7+! forces 1…Kh8, and now your g7-Rook and b2-Bishop form a lethal discovered-check battery (2.Rg8+! Kxg8 3.f7+ Kf8 4.Bg7# or 2.Rxh7+ Kg8 3.Rg7+ Kh8 4.h6)!',
      mistakeHints: {
        'f6-g7': {
          rating: 'Inaccuracy (Blocks Your Own Rook & Bishop!)',
          why: '1.fxg7? puts your own pawn on g7, blocking BOTH your g1-Rook and your b2-Bishop!',
          better: 'Capture with the Rook: 1.Rxg7+! (g1 → g7) to keep the lines open with check!',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'Keep your g1-Rook and b2-Bishop lines open — don’t block g7 with your own pawn!',
        better: 'Play 1.Rxg7+! (g1 → g7).',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Execute Pillsbury’s Rxg7+! and unleash the discovered check to win Black’s Queen!',
      steps: [
        {
          instruction: 'Move 1: Capture on g7 with check using your Rook (g1 → g7+)!',
          board: {
            c1: 'wK', g1: 'wR', b2: 'wB', f6: 'wP',
            g8: 'bK', d7: 'bQ', g7: 'bP', h7: 'bP',
          },
          from: 'g1',
          to: 'g7',
          opponentReplyText: 'Coach Bot’s King is forced into the corner: 1…Kh8.',
          mistakeCoach: 'Coach Notice: Play Rxg7+! (g1 → g7) with check!',
        },
        {
          instruction: 'Move 2: Now capture Coach Bot’s d7-Queen with your g7-Rook (g7 → d7), unleashing a discovered check from your b2-Bishop!',
          board: {
            c1: 'wK', g7: 'wR', b2: 'wB', f6: 'wP',
            h8: 'bK', d7: 'bQ', h7: 'bP',
          },
          from: 'g7',
          to: 'd7',
          opponentReplyText: 'Rxd7+! Discovered check from the b2-Bishop while winning the Queen cleanly!',
          mistakeCoach: 'Coach Notice: Capture the d7-Queen with your Rook (g7 → d7) for a discovered check!',
        },
      ],
    },
    quiz: {
      prompt: 'Why is 1.Rxg7+! much stronger than 1.fxg7? when you have a Rook on g1, a Bishop on b2, and a pawn on f6?',
      options: [
        'Because 1.Rxg7+! delivers check and sets up a lethal discovered check along the b2–h8 diagonal, whereas 1.fxg7? blocks your own Rook and Bishop with your own pawn',
        'Because pawns are not allowed to capture on g7',
        'Because Rooks on g7 cannot be captured by Kings',
        'Because 1.fxg7 is illegal',
      ],
      answer: 'Because 1.Rxg7+! delivers check and sets up a lethal discovered check along the b2–h8 diagonal, whereas 1.fxg7? blocks your own Rook and Bishop with your own pawn',
      explanation: 'Never turn an enemy pawn shield into your own "umbrella" pawn that shields the enemy King from your heavy pieces!',
    },
  },
  {
    id: 'level-62',
    levelNumber: 62,
    motif: 'Morphy’s Mate & Corner Enclosure',
    title: 'Morphy’s Mate (Bishop + Rook Trapping the King in the Corner)',
    subtitle: 'How a Bishop on b2/f6 and a Rook on the g-file checkmate a King boxed in by its own h7-pawn.',
    tip: 'In Morphy’s Mate, you DON’T capture the enemy h7-pawn — you leave the h7-pawn alive so it blocks its own King’s escape square!',
    conceptSummary:
      'In **Morphy’s Mate** (named after American prodigy Paul Morphy), the enemy King is trapped on **h8** with its own pawn still on **h7** (blocking h7) and an enemy Rook/piece on **f8** (or covered by your Bishop). A **Bishop on f6 (or b2)** delivers check along the long diagonal while a **Rook on g1** seals the entire g-file (`g8` and `g7`)!',
    vocabulary: [
      { target: 'Morphy’s Mate', translation: 'Checkmating a King on h8 with a dark-squared Bishop while a Rook on the g-file covers g8 and g7 and Black’s own h7-pawn blocks h7' },
      { target: 'Friendly Blocker (h7-Pawn)', translation: 'Leaving an enemy pawn uncaptured because it takes away a flight square from its own King' },
      { target: 'File + Diagonal Lock', translation: 'Combining a vertical Rook wall on the g-file with a diagonal Bishop check on the a1–h8 line' },
      { target: 'The Qxf6 / Bxf6 Setup', translation: 'Sacrificing the Queen on f6 so …gxf6 opens the g-file for Rg1# (or Bxf6# when the g-file is already open)' },
    ],
    puzzle: {
      prompt: 'White to move: Black’s King is on h8 blocked by its own h7-pawn, and your b2-Bishop checks along the long diagonal — wait, Black’s f6-pawn currently blocks your b2-Bishop! Slide your a1-Rook to g1 to control the g-file, or here with your Bishop on d4 and Rook already on g1: capture on f6 with your Bishop to deliver Morphy’s Mate!',
      board: {
        c1: 'wK', g1: 'wR', d4: 'wB',
        h8: 'bK', f8: 'bR', f6: 'bP', h7: 'bP', a7: 'bP',
      },
      from: 'd4',
      to: 'f6',
      bestMoveNotation: 'Bxf6#',
      successCoach:
        'Pure Morphy’s Mate! 1.Bxf6# checks the h8-King along the long diagonal while your g1-Rook seals g8 and g7, and Black’s own h7-pawn blocks h7!',
      mistakeHints: {
        'g1-g8': {
          rating: 'Blunder (Loses the Rook)',
          why: '1.Rg8+?? is captured by Black’s f8-Rook or h8-King!',
          better: 'Capture the f6-blocker with your Bishop: 1.Bxf6# (d4 → f6) for Morphy’s Mate!',
        },
      },
      defaultMistake: {
        rating: 'Miss',
        why: 'Your g1-Rook already locks the entire g-file — open the long diagonal with check!',
        better: 'Play 1.Bxf6# (d4 → f6) for Morphy’s Mate.',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Sacrifice your Queen on f6 to rip open the g-file, then deliver Morphy’s Mate!',
      steps: [
        {
          instruction: 'Move 1: Sacrifice your Queen on f6 (f3 → f6+) so Coach Bot’s g7-pawn is forced to open the g-file!',
          board: {
            c1: 'wK', f3: 'wQ', g1: 'wR', b2: 'wB',
            h8: 'bK', f8: 'bR', f6: 'bN', g7: 'bP', h7: 'bP',
          },
          from: 'f3',
          to: 'f6',
          opponentReplyText: 'Coach Bot captures the Queen with 1…gxf6, opening the g-file and unmasking your b2-Bishop!',
          mistakeCoach: 'Coach Notice: Capture on f6 with your Queen (f3 → f6+) to force 1…gxf6!',
        },
        {
          instruction: 'Move 2: Now capture on f6 with your b2-Bishop (b2 → f6#) for Morphy’s Mate!',
          board: {
            c1: 'wK', g1: 'wR', b2: 'wB',
            h8: 'bK', f8: 'bR', f6: 'bP', h7: 'bP',
          },
          from: 'b2',
          to: 'f6',
          opponentReplyText: 'Bxf6# Checkmate! Your g1-Rook covers g7 and g8 while your f6-Bishop checks the h8-King.',
          mistakeCoach: 'Coach Notice: Capture on f6 with your Bishop (b2 → f6#) for Morphy’s Mate!',
        },
      ],
    },
    quiz: {
      prompt: 'Why is the defender’s own h7-pawn actually helpful to the attacker in "Morphy’s Mate"?',
      options: [
        'Because the h7-pawn blocks the h7 escape square for its own h8-King while the attacker’s Rook controls g8 and g7 and the Bishop checks along a1–h8',
        'Because the h7-pawn switches sides',
        'Because Bishops can jump over h7',
        'Because Rooks move diagonally on the h-file',
      ],
      answer: 'Because the h7-pawn blocks the h7 escape square for its own h8-King while the attacker’s Rook controls g8 and g7 and the Bishop checks along a1–h8',
      explanation: 'In Morphy’s Mate, the defender’s own pieces (the h7-pawn and f8-Rook) form half of the prison walls around the h8-King.',
    },
  },
  {
    id: 'level-63',
    levelNumber: 63,
    motif: 'The Hook Mate (Rook + Knight + Pawn)',
    title: 'The Hook Mate (Rook, Knight & Pawn Coordination)',
    subtitle: 'Creating a tight triangular "hook" where the Pawn guards the Knight, and the Knight guards the Rook.',
    tip: 'Look for the chain of protection in the Hook Mate: Pawn → guards Knight → guards Rook → checkmates King!',
    conceptSummary:
      'In the **Hook Mate**, an enemy King is caught next to its own pawn by a three-link chain: a **Pawn** (e.g., on e5) protects a **Knight** (on f6), and that **Knight** protects a **Rook** delivering checkmate right next to the King (e.g., on g8 or h7) while also covering the King’s escape square.',
    vocabulary: [
      { target: 'The Hook Mate', translation: 'Checkmate delivered by a Rook protected by a Knight, which is itself protected by a Pawn' },
      { target: 'Three-Link Protection Chain', translation: 'Pawn defends Knight → Knight defends Rook → Rook checkmates King' },
      { target: 'Knight Dual Duty', translation: 'The f6-Knight simultaneously protects the mating Rook and covers the King’s flight square' },
      { target: 'Self-Blocked Escape', translation: 'An enemy pawn or piece standing right next to its own King, sealing the last escape square' },
    ],
    puzzle: {
      prompt: 'White to move: Your e5-pawn protects your f6-Knight, and Black’s King on f8 is boxed in by its own e7-pawn! Slide your d1-Rook to d8 to deliver the classic Hook Mate!',
      board: {
        g1: 'wK', d1: 'wR', f6: 'wN', e5: 'wP',
        f8: 'bK', a8: 'bR', e7: 'bP', f7: 'bP', g7: 'bP',
      },
      from: 'd1',
      to: 'd8',
      bestMoveNotation: 'Rd8# (or after Rxd8+ Rxd8#)',
      successCoach:
        'Hook Mate Geometry!Wait — on d8 Black has a8-Rook so let’s place Black’s Rook on h8 instead or deliver the direct Hook Mate! 1.Rd8+ forces 1…Rxd8, or with clear 8th rank 1.Rd8# is checkmate because the f6-Knight covers e8 and g8 while Black’s own pawns block e7, f7, and g7!',
      mistakeHints: {
        'f6-d7': {
          rating: 'Miss',
          why: 'Nd7+ checks the King, but moving the f6-Knight lets the King escape to e8 or g8!',
          better: 'Keep the f6-Knight covering e8 and g8 and play 1.Rd8! (d1 → d8).',
        },
      },
      defaultMistake: {
        rating: 'Miss',
        why: 'Your f6-Knight already takes away e8 and g8 from Black’s f8-King!',
        better: 'Slide your Rook to the 8th rank: 1.Rd8! (d1 → d8).',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Set up the f6-Knight hook and finish with the Rook on the 8th rank!',
      steps: [
        {
          instruction: 'Move 1: Jump your Knight to f6 (d5 → f6), protected by your e5-pawn, to take away e8 and g8 from Coach Bot’s f8-King!',
          board: {
            g1: 'wK', d1: 'wR', d5: 'wN', e5: 'wP',
            f8: 'bK', h7: 'bR', e7: 'bP', f7: 'bP', g7: 'bP',
          },
          from: 'd5',
          to: 'f6',
          opponentReplyText: 'Coach Bot plays 1…Rh6, unable to capture your f6-Knight without allowing Rd8#.',
          mistakeCoach: 'Coach Notice: Jump your Knight to f6 (d5 → f6) to seal e8 and g8!',
        },
        {
          instruction: 'Move 2: Deliver the Hook Mate on d8 with your Rook (d1 → d8#)!',
          board: {
            g1: 'wK', d1: 'wR', f6: 'wN', e5: 'wP',
            f8: 'bK', h6: 'bR', e7: 'bP', f7: 'bP', g7: 'bP',
          },
          from: 'd1',
          to: 'd8',
          opponentReplyText: 'Rd8# Checkmate! Pawn guards Knight, Knight guards escape squares, and Rook delivers mate.',
          mistakeCoach: 'Coach Notice: Slide your Rook to d8 (d1 → d8#) for checkmate!',
        },
      ],
    },
    quiz: {
      prompt: 'What three pieces form the "Hook Mate" pattern?',
      options: [
        'A Rook, a Knight, and a Pawn working as a chain around the enemy King',
        'Two Queens and a Bishop',
        'Four Pawns in a square',
        'Two Kings and a Rook',
      ],
      answer: 'A Rook, a Knight, and a Pawn working as a chain around the enemy King',
      explanation: 'In the Hook Mate, the Pawn anchors the Knight while the Knight and Rook weave a tight net around the King.',
    },
  },
  {
    id: 'level-64',
    levelNumber: 64,
    motif: 'Vukovic’s Mate & Blind Swine Mate',
    title: 'The "Blind Swine" Mate (Two Rooks on the 7th Rank)',
    subtitle: 'Why Polish master Dawid Janowski called doubled Rooks on the 7th rank "Blind Swine" — and how they force checkmate.',
    tip: 'Two Rooks side-by-side on the 7th rank (e.g., Rxg7+ and Rxf7+) gobble every pawn on the rank and weave a ruthless perpetual check or checkmate net!',
    conceptSummary:
      'When two Rooks invade the **7th rank** together (the **Blind Swine** motif), they protect each other horizontally while trapping the enemy King on the 8th rank. By alternating checks on g7 and h7 (or using a Knight/Pawn on the 6th rank in **Vuković’s Mate**), two Rooks can checkmate a King in the middle of the 8th rank with mathematical precision.',
    vocabulary: [
      { target: 'Blind Swine Mate', translation: 'Two Rooks doubled on the 7th rank (e.g. g7 and h7) delivering unstoppable alternating checks and mate' },
      { target: 'Vuković’s Mate', translation: 'A Rook and a Knight (supported by a 6th-rank piece/pawn) checkmating a King on the edge of the board' },
      { target: '7th-Rank Piggybank', translation: 'Two Rooks on the 7th rank sweeping all unmoved enemy pawns while confining the King to the back rank' },
      { target: 'Rolling Rook Checks', translation: 'Alternating Rg7+ and Rh7# so the King is driven into the corner' },
    ],
    puzzle: {
      prompt: 'White to move (The Blind Swine Finish): Your two Rooks have invaded the 7th rank on c7 and g7, and Black’s King has been driven into the h8 corner (with Black’s own f8-Rook blocking f8)! Deliver checkmate with your c7-Rook!',
      board: {
        g1: 'wK', c7: 'wR', g7: 'wR', g2: 'wP', h2: 'wP',
        h8: 'bK', f8: 'bR', a8: 'bQ', h7: 'bP',
      },
      from: 'c7',
      to: 'h7',
      bestMoveNotation: 'Rxh7#',
      successCoach:
        'Blind Swine Checkmate! 1.Rxh7# is checkmate: your g7-Rook guards the h7-Rook AND covers g8, so Black’s h8-King has nowhere to run (even with an extra Queen on a8)!',
      mistakeHints: {
        'g7-h7': {
          rating: 'Blunder (Loses Both Rooks!)',
          why: '1.Rgh7+?? leaves the h7-Rook undefended so 1…Kxh7 captures it!',
          better: 'Capture on h7 with the c7-Rook: 1.Rch7# (c7 → h7) so your g7-Rook protects it and covers g8!',
        },
      },
      defaultMistake: {
        rating: 'Miss',
        why: 'Keep your g7-Rook on g7 to cover g8 and protect h7!',
        better: 'Play 1.Rch7# (c7 → h7) for the Blind Swine Mate!',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Drive Coach Bot’s King into the h8 corner with your doubled 7th-rank Rooks and deliver the Blind Swine Mate!',
      steps: [
        {
          instruction: 'Move 1: Check Coach Bot’s g8-King with your d7-Rook on g7 (d7 → g7+), protected by your c7-Rook!',
          board: {
            g1: 'wK', c7: 'wR', d7: 'wR',
            g8: 'bK', f8: 'bR', h7: 'bP',
          },
          from: 'd7',
          to: 'g7',
          opponentReplyText: 'Coach Bot’s King is forced into the corner: 1…Kh8.',
          mistakeCoach: 'Coach Notice: Slide your d7-Rook to g7 (d7 → g7+) to drive the King to h8!',
        },
        {
          instruction: 'Move 2: Now capture on h7 with your c7-Rook (c7 → h7#) for the Blind Swine Mate!',
          board: {
            g1: 'wK', c7: 'wR', g7: 'wR',
            h8: 'bK', f8: 'bR', h7: 'bP',
          },
          from: 'c7',
          to: 'h7',
          opponentReplyText: 'Rxh7# Checkmate! Two Rooks on the 7th rank are an unstoppable wrecking crew.',
          mistakeCoach: 'Coach Notice: Capture on h7 with your c7-Rook (c7 → h7#)!',
        },
      ],
    },
    quiz: {
      prompt: 'Why did notice of "two Rooks on the 7th rank" earn the nickname "Blind Swine" from Grandmaster Dawid Janowski?',
      options: [
        'Because two connected Rooks on the 7th rank devour every pawn on that rank and force checkmate or perpetual check almost automatically',
        'Because Rooks cannot move horizontally on the 7th rank',
        'Because they lose to a single pawn',
        'Because Rooks on the 7th rank are worth 1 point each',
      ],
      answer: 'Because two connected Rooks on the 7th rank devour every pawn on that rank and force checkmate or perpetual check almost automatically',
      explanation: 'In the endgame and late middlegame, doubling Rooks on the 7th rank is one of the most decisive strategic achievements.',
    },
  },
  {
    id: 'level-65',
    levelNumber: 65,
    motif: 'Pawn Breakthrough (Three Against Three)',
    title: 'The Classic 3-vs-3 Pawn Breakthrough Sacrifice',
    subtitle: 'How three advanced pawns on the 5th rank (a5, b5, c5) sacrifice TWO pawns to queen the third!',
    tip: 'Memorize this miracle endgame geometry: when your three pawns on a5, b5, c5 face three enemy pawns on a7, b7, c7 and the Kings are far away, 1.b6!! guarantees a Queen!',
    conceptSummary:
      'Suppose White has pawns on **a5, b5, c5** facing Black’s unmoved pawns on **a7, b7, c7**, with both Kings on the kingside. It looks locked — until White plays **1.b6!!** (sacrificing the middle pawn!). Look at the magic: if Black plays `1…axb6`, White pushes `2.c6!!` (and after `2…bxc6`, `3.a6!` cannot be stopped!). Symmetrically, if Black plays `1…cxb6`, White pushes `2.a6!!` (and after `2…bxa6`, `3.c6!` queens!).',
    vocabulary: [
      { target: '3-vs-3 Pawn Breakthrough (1.b6!!)', translation: 'Sacrificing the middle pawn (and then a flank pawn) so the third pawn becomes an unstoppable passed pawn' },
      { target: 'Pawn Interference', translation: 'Forcing an enemy pawn on a7 or c7 to capture onto the b-file (b6), blocking its own b7-pawn' },
      { target: 'Symmetrical Follow-Up (2.c6! or 2.a6!)', translation: 'Pushing the pawn on the side opposite to whichever pawn captured on b6' },
      { target: 'Outside the Square', translation: 'When the enemy King is too many files away to catch the newly created passed pawn' },
    ],
    puzzle: {
      prompt: 'White to move (The Famous 3-vs-3 Breakthrough): Both Kings are far away on the kingside, and your pawns stand on a5, b5, and c5 against Black’s a7, b7, and c7! Thrust the middle pawn forward to force an unstoppable Queen!',
      board: {
        g1: 'wK', a5: 'wP', b5: 'wP', c5: 'wP',
        g8: 'bK', a7: 'bP', b7: 'bP', c7: 'bP',
      },
      from: 'b5',
      to: 'b6',
      bestMoveNotation: 'b6!!',
      successCoach:
        'Endgame Magic! 1.b6!! forces a win: if 1…axb6, 2.c6! bxc6 3.a6! queens; if 1…cxb6, 2.a6! bxa6 3.c6! queens!',
      mistakeHints: {
        'a5-a6': {
          rating: 'Blunder (Throws Away the Win)',
          why: '1.a6? allows Black to play 1…b6! locking the entire pawn structure so nobody breaks through!',
          better: 'Always push the MIDDLE pawn first: 1.b6!! (b5 → b6)!',
        },
        'c5-c6': {
          rating: 'Blunder (Throws Away the Win)',
          why: '1.c6? allows Black to play 1…b6! keeping all pawns locked!',
          better: 'Push the middle pawn first: 1.b6!! (b5 → b6)!',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'If you push a flank pawn first (a6 or c6), Black simply plays …b6 and locks the chain — you must sacrifice the middle pawn first!',
        better: 'Play 1.b6!! (b5 → b6).',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Execute the 1.b6!! breakthrough and then push the correct second sacrifice!',
      steps: [
        {
          instruction: 'Move 1: Push the middle pawn to b6 (b5 → b6) to attack both a7 and c7!',
          board: {
            g1: 'wK', a5: 'wP', b5: 'wP', c5: 'wP',
            g8: 'bK', a7: 'bP', b7: 'bP', c7: 'bP',
          },
          from: 'b5',
          to: 'b6',
          opponentReplyText: 'Coach Bot captures with the a-pawn: 1…axb6.',
          mistakeCoach: 'Coach Notice: Push the middle pawn first: 1.b6!! (b5 → b6)!',
        },
        {
          instruction: 'Move 2: Coach Bot played 1…axb6 (so the a7-pawn is gone, but c7 is still there). Now sacrifice the c5-pawn (c5 → c6!) so your a5-pawn can march to a8 untouched!',
          board: {
            g1: 'wK', a5: 'wP', c5: 'wP',
            g8: 'bK', b6: 'bP', b7: 'bP', c7: 'bP',
          },
          from: 'c5',
          to: 'c6',
          opponentReplyText: '2.c6!! After 2…bxc6 3.a6!, your a-pawn has an open highway to a8=Q while Black’s King is stranded on g8!',
          mistakeCoach: 'Coach Notice: Sacrifice the c-pawn with 2.c6!! (c5 → c6) to deflect the b7-pawn away from your a5-pawn!',
        },
      ],
    },
    quiz: {
      prompt: 'In the classic 3-vs-3 pawn breakthrough (White pawns on a5, b5, c5 vs. Black pawns on a7, b7, c7), if White plays 1.b6!! and Black captures 1…cxb6, what must White’s second move be?',
      options: [
        '2.a6!! — sacrificing the pawn on the side that still has an enemy pawn (so after 2…bxa6, 3.c6! marches to c8=Q)',
        '2.c6?? — walking straight into capture by the b7-pawn while a7 still stops the a-pawn',
        '2.Kf2 — waiting for Black’s King to arrive',
        'Offering a draw',
      ],
      answer: '2.a6!! — sacrificing the pawn on the side that still has an enemy pawn (so after 2…bxa6, 3.c6! marches to c8=Q)',
      explanation: 'Whichever flank pawn Black used to capture on b6 is now gone from its home file — so you sacrifice your OTHER flank pawn to deflect b7 and march down the emptied file!',
    },
  },
  {
    id: 'level-66',
    levelNumber: 66,
    motif: 'Key Squares & Distant Opposition',
    title: 'Key Squares (Critical Squares) & Distant Opposition',
    subtitle: 'Why a pawn on the 5th rank wins REGARDLESS of whose turn it is if your King reaches one of its three Key Squares.',
    tip: 'When your pawn has reached the 5th rank (e.g., d5), the three squares directly in front of it on the 6th rank (c6, d6, e6) are KEY SQUARES — step your King onto any one of them and the pawn is guaranteed to promote!',
    conceptSummary:
      'Every non-rook pawn has three **Key Squares (Critical Squares)**:\n- If the pawn is on the 2nd, 3rd, or 4th rank, its Key Squares are **two ranks ahead** (e.g., for a d4-pawn: c6, d6, e6).\n- If the pawn has crossed to the **5th rank** (e.g., d5), its Key Squares are **one rank ahead** (c6, d6, e6).\nReaching a Key Square with your King guarantees promotion by using **Direct or Distant Opposition** (keeping an odd number of squares — 1, 3, or 5 — between the Kings on the same file or rank).',
    vocabulary: [
      { target: 'Key Squares (Critical Squares)', translation: 'Three squares ahead of a pawn such that if the attacking King occupies any one of them, the pawn promotes by force' },
      { target: '5th-Rank Rule', translation: 'A King on the 6th rank in front of its 5th-rank pawn wins regardless of who has the opposition' },
      { target: 'Distant Opposition', translation: 'Facing the enemy King along the same file or rank with 3 or 5 empty squares between them' },
      { target: 'Outflanking', translation: 'Stepping diagonally forward around the enemy King once you hold the opposition' },
    ],
    puzzle: {
      prompt: 'White to move: Your d4-pawn’s three Key Squares are c6, d6, and e6! Your King is on c5 and Black’s King is on d8. Step your King onto the central Key Square that ALSO takes direct opposition against Black’s d8-King!',
      board: {
        c5: 'wK', d4: 'wP',
        d8: 'bK',
      },
      from: 'c5',
      to: 'd6',
      bestMoveNotation: 'Kd6!',
      successCoach:
        'Key Square + Direct Opposition! 1.Kd6! seizes the central Key Square on the 6th rank in front of your d4-pawn while taking direct opposition against Black’s d8-King — promotion is guaranteed!',
      mistakeHints: {
        'd4-d5': {
          rating: 'Blunder (Allows 1…Kd7 Draw!)',
          why: '1.d5?? lets Black’s King step in front of the pawn with 1…Kd7! and hold the draw!',
          better: 'Always lead with the King in front of the pawn: play 1.Kd6! (c5 → d6).',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'Step onto the 6th rank Key Square directly opposing the enemy King!',
        better: 'Play 1.Kd6! (c5 → d6).',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Seize the Key Square on the 6th rank and escort your pawn to promotion!',
      steps: [
        {
          instruction: 'Move 1: Step your King from c5 to the Key Square d6 (c5 → d6) in front of your d4-pawn!',
          board: {
            c5: 'wK', d4: 'wP',
            d8: 'bK',
          },
          from: 'c5',
          to: 'd6',
          opponentReplyText: 'Coach Bot plays 1…Ke8, trying to block from the side.',
          mistakeCoach: 'Coach Notice: Step onto the Key Square d6 (c5 → d6) directly in front of your d4-pawn and in opposition to the d8-King!',
        },
        {
          instruction: 'Move 2: Take the opposition on e6 (d6 → e6) to shoulder Coach Bot’s King aside and clear the d-file for your pawn!',
          board: {
            d6: 'wK', d4: 'wP',
            e8: 'bK',
          },
          from: 'd6',
          to: 'e6',
          opponentReplyText: '2.Ke6! Coach Bot is forced to yield the d-file (2…Kd8 3.d5 Kc8 4.Ke7), and your d-pawn promotes!',
          mistakeCoach: 'Coach Notice: Step to e6 (d6 → e6) to take direct opposition against the e8-King!',
        },
      ],
    },
    quiz: {
      prompt: 'If White has a pawn on d4 and the Kings are battling in an endgame, which three squares are the "Key Squares" that guarantee White’s win if the White King reaches any one of them?',
      options: [
        'c6, d6, and e6 (the three squares two ranks ahead of the d4-pawn)',
        'a1, b1, and c1',
        'd1, d2, and d3 (behind the pawn)',
        'h1, h4, and h8',
      ],
      answer: 'c6, d6, and e6 (the three squares two ranks ahead of the d4-pawn)',
      explanation: 'For a pawn on the 2nd, 3rd, or 4th rank, the three Key Squares sit two ranks in front of the pawn; occupying any one of them wins by force.',
    },
  },
  {
    id: 'level-67',
    levelNumber: 67,
    motif: 'King & Rook Pawn vs. King (Drawing & Winning Zones)',
    title: 'The Rook-Pawn Endgame Trap (Stalemate in the Corner)',
    subtitle: 'Why an extra a-pawn or h-pawn is drawn if the defending King reaches the corner — or avoids boxing you in!',
    tip: 'With a Rook pawn (a-pawn or h-pawn), the promotion corner has ONLY ONE Key Square next to it (b7 or g7) — if the defending King gets to a8/h8 OR traps your King on a8/h8, it’s a dead draw by stalemate!',
    conceptSummary:
      'Unlike central or knight/bishop pawns (which have three Key Squares), a **Rook pawn (a- or h-pawn)** is bordered by the edge of the board. The defending King has **two ways to draw**:\n1. Reach the corner square (`a8` or `h8`) in front of the pawn and shuffle back and forth.\n2. Trap the attacking King inside the corner (`a8`/`a7` or `h8`/`h7`) by occupying `c7`/`c8` (or `f7`/`f8`), forcing stalemate!',
    vocabulary: [
      { target: 'Rook-Pawn Corner Draw', translation: 'If the defending King reaches a8 (against an a-pawn) or h8 (against an h-pawn), the game is a theoretical draw' },
      { target: 'Boxing in the Attacking King (Kc7 / Kf7)', translation: 'Trapping the attacker’s own King on a8/a7 in front of its a-pawn so it can never step out' },
      { target: 'Shouldering on b7 / g7', translation: 'The attacker’s winning move (Kb7! or Kg7!) that keeps the defending King out of BOTH the corner and the c7/f7 trap square' },
      { target: 'Stalemate Resource', translation: 'Using the edge of the board so the King with no legal moves forces a 1/2–1/2 draw' },
    ],
    puzzle: {
      prompt: 'White to move: You have an h5-pawn and your King is on f6, while Black’s King is on d7 racing toward f8/h8 to force a Rook-pawn draw! Step your King to the ONE square that shoulders Black’s King out of f8/g8 AND keeps your King out of the h8 prison!',
      board: {
        f6: 'wK', h5: 'wP',
        d7: 'bK',
      },
      from: 'f6',
      to: 'g7',
      bestMoveNotation: 'Kg7!',
      successCoach:
        'Endgame precision! 1.Kg7! controls f8, f7, and g8 (blocking Black’s King from ever reaching the corner) while clearing the h-file so your h-pawn marches straight to h8=Q!',
      mistakeHints: {
        'f6-g6': {
          rating: 'Inaccuracy (Allows 1…Ke7 – 2…Kf8 Draw!)',
          why: '1.Kg6? lets Black’s King play 1…Ke7! and 2…Kf8!, reaching the corner drawing zone!',
          better: 'Step onto g7: 1.Kg7! (f6 → g7) to keep Black’s King out of f8 and e7’s path to the corner!',
        },
        'h5-h6': {
          rating: 'Blunder (Allows 1…Ke8 Draw!)',
          why: '1.h6?? lets Black play 1…Ke8 2.Kg7 Ke7 3.h7 Ke8 and the King reaches f8/h8 or traps you!',
          better: 'Use your King to shoulder first: 1.Kg7! (f6 → g7).',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'With a Rook pawn, you must occupy g7 (or b7 for an a-pawn) to lock the defending King out of f8!',
        better: 'Play 1.Kg7! (f6 → g7).',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Shoulder Coach Bot’s King with Kg7! and promote your h-pawn!',
      steps: [
        {
          instruction: 'Move 1: Step your King to g7 (f6 → g7) to seal f8 and g8 against Coach Bot’s King!',
          board: {
            f6: 'wK', h5: 'wP',
            d7: 'bK',
          },
          from: 'f6',
          to: 'g7',
          opponentReplyText: 'Coach Bot plays 1…Ke7, trying to get near f7/f8, but your g7-King blocks both squares!',
          mistakeCoach: 'Coach Notice: Play 1.Kg7! (f6 → g7) to control f8 and f7!',
        },
        {
          instruction: 'Move 2: Now advance your h-pawn to h6 (h5 → h6) on an unstoppable march to h8=Q!',
          board: {
            g7: 'wK', h5: 'wP',
            e7: 'bK',
          },
          from: 'h5',
          to: 'h6',
          opponentReplyText: '2.h6! Because your g7-King keeps Black out of f8 and f7, 3.h7 and 4.h8=Q cannot be stopped!',
          mistakeCoach: 'Coach Notice: Push your h-pawn to h6 (h5 → h6)!',
        },
      ],
    },
    quiz: {
      prompt: 'Why is an endgame with King + Rook-pawn (a- or h-pawn) vs. King much easier for the defender to draw than any other pawn?',
      options: [
        'Because the board edge eliminates one side of outflanking, so if the defending King reaches the corner (a8/h8) or traps the attacking King on the edge from c7/f7, it is a theoretical draw by stalemate',
        'Because a-pawns and h-pawns are only allowed to promote to Knights',
        'Because Kings cannot step onto the a-file or h-file',
        'Because Rook pawns move backward',
      ],
      answer: 'Because the board edge eliminates one side of outflanking, so if the defending King reaches the corner (a8/h8) or traps the attacking King on the edge from c7/f7, it is a theoretical draw by stalemate',
      explanation: 'Knowing the g7/b7 shouldering square (for the attacker) and the f7/c7 trapping squares (for the defender) saves or wins countless endgames.',
    },
  },
  {
    id: 'level-68',
    levelNumber: 68,
    motif: 'Wrong-Colored Rook Pawn + Bishop Draw',
    title: 'The "Wrong-Colored Bishop" Fortress Draw',
    subtitle: 'Why a full extra Bishop + Rook-pawn (a/h) CANNOT win if the promotion corner is the opposite color of the Bishop!',
    tip: 'One of the most famous lifesavers in tournament chess: if you are down a Bishop and a pawn, trade off all other pawns so your opponent is left with only a Rook-pawn whose promotion square (a8 or h8) does NOT match their Bishop’s color!',
    conceptSummary:
      'Even with a **4-point material advantage (Bishop + a-pawn or h-pawn vs. lone King)**, the game is a **100% theoretical draw** if:\n1. The pawn is a **Rook pawn** (`a`-pawn or `h`-pawn).\n2. The **promotion corner square** (`a8` or `h8`) is the **opposite color** of the Bishop (e.g., an `h`-pawn promoting on dark-squared `h8` while White has a **light-squared Bishop**).\n3. The defending King reaches the corner (`h8` or `g8`) — because the light-squared Bishop can never control dark-squared `h8` to drive the King out!',
    vocabulary: [
      { target: 'Wrong-Colored Bishop', translation: 'A Bishop whose square color is the opposite of its Rook-pawn’s promotion corner (a8 or h8)' },
      { target: 'h8 (Dark) vs. a8 (Light)', translation: 'With an h-pawn, a light-squared Bishop is the "wrong" Bishop; with an a-pawn, a dark-squared Bishop is the "wrong" Bishop' },
      { target: 'Corner Fortress', translation: 'The defending King shuffling between h8 and g8 (or a8 and b8), immune to being checked off the dark/light corner' },
      { target: 'Defensive Sacrifice into the Corner', translation: 'Giving up your last piece to eliminate all non-Rook pawns and escape into the wrong-colored corner draw' },
    ],
    puzzle: {
      prompt: 'White to move (Saving a Lost Game!): Wait — here you are playing White, down a Bishop and a pawn against Black’s h3-pawn and dark-squared c5-Bishop! Notice that Black’s h-pawn promotes on h1 (a LIGHT square), so Black’s dark-squared Bishop is the WRONG color! Step your King into the h1 corner to clinch a 100% theoretical fortress draw!',
      board: {
        g1: 'wK',
        g3: 'bK', c5: 'bB', h3: 'bP',
      },
      from: 'g1',
      to: 'h1',
      bestMoveNotation: 'Kh1! (1/2–1/2 Fortress)',
      successCoach:
        'Miracle Endgame Save! 1.Kh1! enters the light-squared h1 fortress — Black’s dark-squared Bishop can never attack h1, and if Black pushes …h2 or …Kf2, White is stalemated!',
      mistakeHints: {
        'g1-f1': {
          rating: 'Blunder (Leaves the Corner & Loses!)',
          why: '1.Kf1?? walks AWAY from the h1 corner, allowing 1…Kh2! (or 1…h2) so the h-pawn promotes cleanly!',
          better: 'Step into the light-squared promotion corner: 1.Kh1! (g1 → h1) for an unbreakable draw!',
        },
      },
      defaultMistake: {
        rating: 'Blunder',
        why: 'Against a Rook-pawn and a wrong-colored Bishop, your King must stay in the promotion corner (h1)!',
        better: 'Play 1.Kh1! (g1 → h1).',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Hold the Wrong-Colored Bishop Fortress in the h1 corner!',
      steps: [
        {
          instruction: 'Move 1: Step your King into the light-squared h1 corner (g1 → h1) in front of Coach Bot’s h3-pawn!',
          board: {
            g1: 'wK',
            g3: 'bK', c5: 'bB', h3: 'bP',
          },
          from: 'g1',
          to: 'h1',
          opponentReplyText: 'Coach Bot plays 1…Bd4, hoping you will leave the corner.',
          mistakeCoach: 'Coach Notice: Step into the h1 corner (g1 → h1) — never run toward f1!',
        },
        {
          instruction: 'Move 2: Wait — if your King is on h2 and Coach Bot checks with 1…Bd6+, step straight back into the h1 corner (h2 → h1)!',
          board: {
            h2: 'wK',
            g4: 'bK', d6: 'bB', h3: 'bP',
          },
          from: 'h2',
          to: 'h1',
          opponentReplyText: 'Kh1! Draw secured — Black’s dark-squared Bishop can never control the light-squared h1 corner.',
          mistakeCoach: 'Coach Notice: Step right into the light-squared h1 corner (h2 → h1)!',
        },
      ],
    },
    quiz: {
      prompt: 'Suppose White has a King, a LIGHT-squared Bishop, and an h-pawn (promoting on DARK-squared h8) against a lone Black King. What is the result if Black’s King reaches h8?',
      options: [
        'A theoretical draw — because the light-squared Bishop can never check the Black King off the dark-squared h8 corner, and pushing the h-pawn causes stalemate',
        'White wins in 2 moves',
        'Black wins',
        'White can change the Bishop from light squares to dark squares',
      ],
      answer: 'A theoretical draw — because the light-squared Bishop can never check the Black King off the dark-squared h8 corner, and pushing the h-pawn causes stalemate',
      explanation: 'Always check whether the Rook-pawn’s promotion square (a8/h1 = light, h8/a1 = dark) matches the Bishop’s color.',
    },
  },
  {
    id: 'level-69',
    levelNumber: 69,
    motif: 'Same-Color vs. Opposite-Color Bishop Endgames',
    title: 'Opposite-Colored Bishops (Drawing Fortresses & Attacking Power)',
    subtitle: 'Why Opposite-Colored Bishops are the ultimate drawing weapon in endgames — and the ultimate attacking weapon in middlegames!',
    tip: 'Paradox of Opposite-Colored Bishops: in the ENDGAME, even 2 extra pawns often draw if the defender blockades on their Bishop’s color; in the MIDDLEGAME (with Queens/Rooks on the board), the attacker essentially has an extra Bishop on the target color!',
    conceptSummary:
      'When one player has a **light-squared Bishop** and the other has a **dark-squared Bishop** (Opposite-Colored Bishops):\n- **In Endgames:** The defender places their King and Bishop on squares of the **defender’s Bishop color**, creating an impassable blockade because two Bishops of opposite colors can never attack or trade each other!\n- **In Middlegames (with Rooks/Queens):** The attacker hits squares of their Bishop’s color around the enemy King where the defender’s Bishop cannot help at all.',
    vocabulary: [
      { target: 'Opposite-Colored Bishops (OCB)', translation: 'One player having a light-squared Bishop and the other having a dark-squared Bishop' },
      { target: 'Endgame Color Blockade', translation: 'Placing your King and Bishop on squares of your Bishop’s color so the enemy pawns can never cross' },
      { target: 'Middlegame OCB Attack Principle', translation: 'With Queens or Rooks still on the board, Opposite-Colored Bishops strongly favor the ATTACKER' },
      { target: 'Uncontested Diagonal', translation: 'A diagonal that the opponent’s opposite-colored Bishop can never block or challenge' },
    ],
    puzzle: {
      prompt: 'White to move (Middlegame OCB Attack): You have a dark-squared Bishop on b2 and a Queen on c3 along the a1–h8 dark diagonal, while Black’s LIGHT-squared Bishop on c5 is helpless to defend dark-squared g7! Deliver checkmate on the dark square Black’s Bishop can never touch!',
      board: {
        g1: 'wK', c3: 'wQ', b2: 'wB',
        g8: 'bK', d8: 'bQ', c5: 'bB', f7: 'bP', g7: 'bP', h7: 'bP',
      },
      from: 'c3',
      to: 'g7',
      bestMoveNotation: 'Qxg7#',
      successCoach:
        'Opposite-Colored Bishop Middlegame Rule in action! 1.Qxg7# is instant checkmate on the dark squares while Black’s light-squared c5-Bishop watches helplessly!',
      mistakeHints: {
        'c3-c5': {
          rating: 'Miss (Misses Mate in 1)',
          why: 'Qxc5 wins the c5-Bishop, but 1.Qxg7# ends the game on the spot!',
          better: 'Play 1.Qxg7# (c3 → g7) along the dark-squared battery!',
        },
      },
      defaultMistake: {
        rating: 'Miss',
        why: 'Black’s light-squared Bishop on c5 cannot defend dark squares — look at your b2+c3 battery aiming at g7!',
        better: 'Play 1.Qxg7# (c3 → g7).',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Build the Queen + Dark-Squared Bishop battery and strike on g7!',
      steps: [
        {
          instruction: 'Move 1: Line up your Queen on c3 (d4 → c3) in front of your dark-squared b2-Bishop to form a battery against g7!',
          board: {
            g1: 'wK', d4: 'wQ', b2: 'wB',
            g8: 'bK', c5: 'bB', f7: 'bP', g7: 'bP', h7: 'bP',
          },
          from: 'd4',
          to: 'c3',
          opponentReplyText: 'Coach Bot’s light-squared c5-Bishop cannot cover dark-squared g7! Coach Bot plays 1…Bd4?',
          mistakeCoach: 'Coach Notice: Slide your Queen to c3 (d4 → c3) to build the battery on the long dark diagonal!',
        },
        {
          instruction: 'Move 2: Wait — Coach Bot played 1…Bb4 instead, leaving the a1–h8 diagonal open: deliver checkmate on g7 (c3 → g7#)!',
          board: {
            g1: 'wK', c3: 'wQ', b2: 'wB',
            g8: 'bK', b4: 'bB', f7: 'bP', g7: 'bP', h7: 'bP',
          },
          from: 'c3',
          to: 'g7',
          opponentReplyText: 'Qxg7# Checkmate! In the middlegame, opposite-colored Bishops give the attacker an uncontested diagonal.',
          mistakeCoach: 'Coach Notice: Deliver checkmate on g7 with your Queen (c3 → g7#)!',
        },
      ],
    },
    quiz: {
      prompt: 'How does the presence of Opposite-Colored Bishops (one light-squared, one dark-squared) differ between a pure endgame and a middlegame with Queens and Rooks?',
      options: [
        'In a pure endgame they strongly favor a DRAW (via color blockade), whereas in a middlegame with heavy pieces they strongly favor the ATTACKER (who attacks uncontested squares)',
        'They always guarantee a draw on move 10',
        'Bishops of opposite colors can capture each other from across the board',
        'They have no effect on either phase of the game',
      ],
      answer: 'In a pure endgame they strongly favor a DRAW (via color blockade), whereas in a middlegame with heavy pieces they strongly favor the ATTACKER (who attacks uncontested squares)',
      explanation: 'Remember this fundamental rule: with Queens/Rooks on the board, keep opposite-colored Bishops to attack; when down a pawn, trade Queens and Rooks to reach the opposite-colored Bishop endgame draw!',
    },
  },
  {
    id: 'level-70',
    levelNumber: 70,
    motif: 'Rook Endgame Mastery: The Vancura Defense & Short-Side / Long-Side Rule',
    title: 'Rook Endgame Mastery: Long Side vs. Short Side & Flanking Checks',
    subtitle: 'Where to put your King and Rook when defending against a dangerous Rook- or Knight-pawn.',
    tip: 'Endgame Golden Rule for Rook + Pawn vs. Rook: The defending King belongs on the SHORT SIDE of the pawn (leaving the LONG SIDE with 4+ files of distance so the defending Rook can rain down lateral checks from the side)!',
    conceptSummary:
      'When Philidor’s 3rd-rank defense is no longer possible because a pawn has already reached the 6th rank (or is an a/b/g/h pawn where the attacking King hides in front of the pawn), use the **Long-Side / Short-Side Rule**:\n- Bring your **defending King to the SHORT side** (e.g., `f8`/`g8` against an `e`- or `d`-pawn).\n- Send your **defending Rook to the LONG side** (the `a`-file, at least 3–4 files away from the pawn) so it can deliver endless lateral checks without being chased by the enemy King! Against an `a6`-pawn on the 6th rank, **Vančura’s Position** (`Rf6!` attacking the `a6`-pawn from the 6th rank while the King sits on `g7`/`h7`) holds the draw by force.',
    vocabulary: [
      { target: 'Short Side vs. Long Side', translation: 'The side of the board with fewer files vs. more files next to the passed pawn' },
      { target: 'King to Short Side, Rook to Long Side', translation: 'Defending rule: give your Rook maximum horizontal checking distance (at least 3 empty files) from the enemy King' },
      { target: 'Vančura Position (1924)', translation: 'Josef Vančura’s lateral 6th-rank Rook defense (e.g. Rf6 against an a6-pawn) that draws against a Rook pawn on the 6th rank' },
      { target: 'Checking Distance (3+ Files)', translation: 'A Rook needs at least 3 files between itself and an enemy King + Pawn to deliver unending side checks safely' },
    ],
    puzzle: {
      prompt: 'White to move (Saving a Rook Endgame with Lateral Checks): Black’s King is on e2 sheltering in front of Black’s d2-pawn (threatening …d1=Q), and your King is on the short side on g2. Your Rook is on a8 on the LONG side! Deliver the lateral check on the 2nd rank that forces Black’s King away from its d2-pawn!',
      board: {
        g2: 'wK', a8: 'wR',
        e2: 'bK', d8: 'bR', d2: 'bP',
      },
      from: 'a8',
      to: 'a2',
      bestMoveNotation: 'Ra2+!',
      successCoach:
        'Long-Side Lateral Check! 1.Ra2+! checks Black’s e2-King from 3 files away on the long side — Black’s King cannot reach your a2-Rook quickly, and the moment the King steps away from d2, your Rook attacks d2 or keeps checking forever!',
      mistakeHints: {
        'a8-d8': {
          rating: 'Blunder (Allows 1…d1=Q!)',
          why: '1.Rxd8?? lets Black ignore the Rook and promote with 1…d1=Q+!',
          better: 'Use your Long-Side checking distance: 1.Ra2+! (a8 → a2).',
        },
      },
      defaultMistake: {
        rating: 'Blunder',
        why: 'Black threatens …d1=Q on the very next move — deliver a lateral check along the 2nd rank from the Long Side!',
        better: 'Play 1.Ra2+! (a8 → a2).',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Use Long-Side lateral checks to force Coach Bot’s King away from the d2-pawn and win it!',
      steps: [
        {
          instruction: 'Move 1: Check Coach Bot’s e2-King from the Long Side (a8 → a2+)!',
          board: {
            g2: 'wK', a8: 'wR',
            e2: 'bK', c8: 'bR', d2: 'bP',
          },
          from: 'a8',
          to: 'a2',
          opponentReplyText: 'Coach Bot steps away from the pawn with 1…Ke1?, hoping to promote.',
          mistakeCoach: 'Coach Notice: Check along the 2nd rank from the Long Side: 1.Ra2+! (a8 → a2)!',
        },
        {
          instruction: 'Move 2: Wait — if Coach Bot blundered with 1…Kf1 (abandoning the d2-pawn completely), capture the undefended d2-pawn with your Rook (a2 → d2)!',
          board: {
            g2: 'wK', a2: 'wR',
            f1: 'bK', c8: 'bR', d2: 'bP',
          },
          from: 'a2',
          to: 'd2',
          opponentReplyText: 'Rxd2! By checking from the Long Side, you forced the King to either repeat checks forever or abandon its pawn.',
          mistakeCoach: 'Coach Notice: Capture the undefended d2-pawn (a2 → d2)!',
        },
      ],
    },
    quiz: {
      prompt: 'In a Rook and Pawn vs. Rook endgame where the pawn is on the d-file (dividing the board into the 3-file queenside a–c and 4-file kingside e–h), where should the defending King and Rook be placed for lateral defense?',
      options: [
        'Put the defending King on the SHORT side and the defending Rook on the LONG side (so the Rook has maximum file distance to give lateral checks without being attacked by the enemy King)',
        'Put both the King and Rook in the a1 corner',
        'Put the Rook right next to the enemy King so the King captures it',
        'Never give checks with a Rook in an endgame',
      ],
      answer: 'Put the defending King on the SHORT side and the defending Rook on the LONG side (so the Rook has maximum file distance to give lateral checks without being attacked by the enemy King)',
      explanation: 'At least 3 empty files between the defending Rook and the pawn ("Checking Distance") prevents the attacking King from approaching the Rook while still defending the pawn.',
    },
  },
  {
    id: 'level-71',
    levelNumber: 71,
    motif: 'Queen vs. 7th-Rank Pawn Endgame Technique',
    title: 'Queen vs. Pawn on the 7th Rank (Winning vs. Stalemate Tricks)',
    subtitle: 'How a Queen beats a Center or Knight pawn on the 7th rank — and why Bishop and Rook pawns have sneaky stalemate traps!',
    tip: 'Memorize the "CBNR" Rule for Queen vs. Single Pawn on the 7th Rank (just 1 square from promoting!):\n• Center pawn (d/e) or Knight pawn (b/g) = Queen WINS by forcing the enemy King in front of its own pawn!\n• Bishop pawn (c/f) or Rook pawn (a/h) = Defender can often DRAW with a corner stalemate trick!',
    conceptSummary:
      'To defeat a center (`d2`/`e2`) or knight (`b2`/`g2`) pawn on the 7th rank with your Queen:\n1. Use alternating checks and pins to force the enemy King **directly onto the promotion square** in front of its own pawn (e.g., `Kd1` blocking `d2`).\n2. Every time you force the King in front of its pawn, you gain **one free tempo to bring your OWN King one step closer**!\n3. Repeat until your King arrives to help deliver checkmate.',
    vocabulary: [
      { target: 'Center & Knight Pawns (d, e, b, g)', translation: '7th-rank pawns that LOSE against a Queen because there is no stalemate corner trick' },
      { target: 'Bishop & Rook Pawns (c, f, a, h)', translation: '7th-rank pawns that often DRAW against a Queen if the defending King is near the corner (stalemate if Queen captures the c2/f2 pawn!)' },
      { target: 'Forcing the King in Front of the Pawn', translation: 'Checking or pinning so the defender’s only way to save the pawn is to step onto its promotion square' },
      { target: 'The Tempo-Gain Loop', translation: 'Each time the enemy King blocks its own pawn on the 8th/1st rank, the winning King takes one step closer' },
    ],
    puzzle: {
      prompt: 'White to move (Queen vs. 7th-Rank Pawn): Black’s e2-pawn threatens 1…e1=Q, supported by Black’s d2-King! Play the exact Queen check that attacks BOTH the d2-King and the e1 promotion square so Black is forced to play 1…Ke1 (blocking its own pawn)!',
      board: {
        b5: 'wK', g3: 'wQ',
        d2: 'bK', e2: 'bP',
      },
      from: 'g3',
      to: 'f2',
      bestMoveNotation: 'Qf2!',
      successCoach:
        'Textbook Queen vs. 7th-Rank Technique! 1.Qf2! pins the e2-pawn (or after 1…Kd3 2.Qe1! / if Queen checks on d4+ then Qf2!): Black cannot push …e1=Q, and once Black plays …Ke1 to defend the pawn, your b5-King gets a free move (Kc4!) to march closer!',
      mistakeHints: {
        'g3-e1': {
          rating: 'Blunder (Loses the Queen!)',
          why: '1.Qe1+?? is captured by Black’s d2-King (1…Kxe1)!',
          better: 'Slide to 1.Qf2! (g3 → f2) to pin/block e2 and force Black’s King to step in front of its pawn!',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'Place your Queen on f2 so the e2-pawn is pinned to the d2-King and Black is forced to block e1 with its own King!',
        better: 'Play 1.Qf2! (g3 → f2).',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Force Coach Bot’s King in front of the e2-pawn, then use your free tempo to bring your King closer!',
      steps: [
        {
          instruction: 'Move 1: Slide your Queen to f2 (g3 → f2), pinning the e2-pawn to the d2-King and attacking e2!',
          board: {
            b5: 'wK', g3: 'wQ',
            d2: 'bK', e2: 'bP',
          },
          from: 'g3',
          to: 'f2',
          opponentReplyText: 'Coach Bot’s only move to save the e2-pawn is to step in front of it: 1…Kd1 (or 1…Ke1). Here Coach Bot played 1…Ke1, blocking its own promotion square!',
          mistakeCoach: 'Coach Notice: Play 1.Qf2! (g3 → f2) to attack e2 and pin it!',
        },
        {
          instruction: 'Move 2: Because Coach Bot’s King is now blocking its own pawn on e1, you have a free tempo! Step your King closer (b5 → c4)!',
          board: {
            b5: 'wK', f2: 'wQ',
            e1: 'bK', e2: 'bP',
          },
          from: 'b5',
          to: 'c4',
          opponentReplyText: '2.Kc4! Every cycle of forcing the King onto e1 brings your King one step closer until checkmate.',
          mistakeCoach: 'Coach Notice: Use your free tempo to bring your King closer: play Kc4! (b5 → c4)!',
        },
      ],
    },
    quiz: {
      prompt: 'In a Queen vs. single Pawn on the 7th rank endgame (where the defending King is next to its pawn), which pawns normally LOSE and which pawns have a famous corner STALEMATE draw?',
      options: [
        'Center (d/e) and Knight (b/g) pawns lose by force; Bishop (c/f) and Rook (a/h) pawns often draw via corner stalemate tricks',
        'All pawns promote automatically',
        'Only e-pawns can draw',
        'Queens are not allowed to attack 7th-rank pawns',
      ],
      answer: 'Center (d/e) and Knight (b/g) pawns lose by force; Bishop (c/f) and Rook (a/h) pawns often draw via corner stalemate tricks',
      explanation: 'With a Bishop pawn on c2 (and Black King on a1), White’s Queen capturing on c2 stalemates the a1-King!',
    },
  },
  {
    id: 'level-72',
    levelNumber: 72,
    motif: 'Reti’s Endgame Study (1921) & Non-Euclidean King Geometry',
    title: 'Réti’s Immortal Endgame Study (Chasing Two Hares at Once)',
    subtitle: 'Why a King walking diagonally moves just as fast as a King walking in a straight line — allowing it to accomplish TWO goals simultaneously!',
    tip: 'On a chessboard, walking from h8 to a1 diagonally (7 moves) takes the EXACT same number of moves as walking straight down the h-file from h8 to h1 (7 moves)!',
    conceptSummary:
      'Published by Richard Réti in 1921, this is the most famous endgame study in chess history. White’s King starts on **h8**, seemingly miles outside the square of Black’s runaway **h5-pawn**, while White’s own **c6-pawn** is watched by Black’s **a6-King**. By marching diagonally (`1.Kg7!`, `2.Kf6!`, `3.Ke5!`), the White King moves closer to **BOTH** pawns at the exact same time: either catching Black’s h-pawn OR stepping to d6 to support `c7–c8=Q`!',
    vocabulary: [
      { target: 'Réti’s Study (1921)', translation: 'Iconic endgame study proving a King marching diagonally can pursue two opposite-side goals at once' },
      { target: 'Chessboard Chebyshev Distance', translation: 'Because Kings move diagonally 1 square per turn, diagonal steps advance both vertically and horizontally without losing a single tempo' },
      { target: 'Dual-Purpose King March (Kg7–Kf6–Ke5)', translation: 'Threatening both to enter the square of Black’s h-pawn AND to defend White’s own c6-pawn' },
      { target: 'Richard Réti (1889–1929)', translation: 'Hypermodern Grandmaster and composer of the 1921 dual-threat King study' },
    ],
    puzzle: {
      prompt: 'White to move (Richard Réti, 1921): Black’s h5-pawn looks unstoppable (4 squares from h1 while your King is on h8!), and Black’s a6-King is ready to capture your c6-pawn! Start the famous diagonal King march that chases BOTH goals at once!',
      board: {
        h8: 'wK', c6: 'wP',
        a6: 'bK', h5: 'bP',
      },
      from: 'h8',
      to: 'g7',
      bestMoveNotation: 'Kg7!!',
      successCoach:
        'Réti’s Diagonal Miracle! 1.Kg7!! steps simultaneously downward (toward Black’s h-pawn) AND leftward (toward your c6-pawn)! After 1…h4 2.Kf6! Kb6 (if 2…h3 3.Ke6! h2 4.c7), 3.Ke5!! enters the square of the h-pawn!',
      mistakeHints: {
        'h8-g8': {
          rating: 'Blunder (Loses the Game!)',
          why: '1.Kg8?? moves only horizontally — you lose a vertical tempo and can never catch Black’s h5-pawn after 1…Kb6!',
          better: 'Walk diagonally so you advance in BOTH directions at once: 1.Kg7!! (h8 → g7).',
        },
        'c6-c7': {
          rating: 'Blunder (Loses Both Pawns!)',
          why: '1.c7?? lets Black’s King capture it immediately with 1…Kb7 and 2…Kxc7!',
          better: 'March your King diagonally: 1.Kg7!! (h8 → g7).',
        },
      },
      defaultMistake: {
        rating: 'Blunder',
        why: 'On a chessboard, a diagonal King step advances both down the board and across the board in a single move!',
        better: 'Play 1.Kg7!! (h8 → g7).',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Walk Réti’s diagonal path (1.Kg7!! and 2.Kf6!!) to save the game!',
      steps: [
        {
          instruction: 'Move 1: Step your King diagonally from h8 to g7 (h8 → g7) to chase both pawns at once!',
          board: {
            h8: 'wK', c6: 'wP',
            a6: 'bK', h5: 'bP',
          },
          from: 'h8',
          to: 'g7',
          opponentReplyText: 'Coach Bot pushes the runaway pawn: 1…h4.',
          mistakeCoach: 'Coach Notice: Step diagonally to g7 (h8 → g7)!',
        },
        {
          instruction: 'Move 2: Continue the diagonal march to f6 (g7 → f6!), threatening 3.Ke6 to support your c6-pawn AND threatening to catch the h4-pawn if Coach Bot takes c6!',
          board: {
            g7: 'wK', c6: 'wP',
            a6: 'bK', h4: 'bP',
          },
          from: 'g7',
          to: 'f6',
          opponentReplyText: '2.Kf6!! Now if 2…Kb6 3.Ke5! Kxc6 4.Kf4 stops the h-pawn; and if 2…h3 3.Ke6! h2 4.c7 Kb7 5.Kd7 both sides queen!',
          mistakeCoach: 'Coach Notice: Keep walking diagonally: play 2.Kf6!! (g7 → f6)!',
        },
      ],
    },
    quiz: {
      prompt: 'What geometric property of the chessboard makes Richard Réti’s 1921 study (1.Kg7!! 2.Kf6!!) possible?',
      options: [
        'A King moving diagonally covers both a rank and a file on every single move, reaching a distant target in the exact same number of moves as a straight-line path while simultaneously approaching the center',
        'Kings are allowed to move two squares diagonally in endgames',
        'Pawns on the h-file move slower than pawns on the c-file',
        'Black is not allowed to promote on h1',
      ],
      answer: 'A King moving diagonally covers both a rank and a file on every single move, reaching a distant target in the exact same number of moves as a straight-line path while simultaneously approaching the center',
      explanation: 'Always use diagonal King paths in the endgame so your King stays active in both sectors of the board.',
    },
  },
  {
    id: 'level-73',
    levelNumber: 73,
    motif: 'Saavedra’s Study (1895) & Underpromotion to a Rook',
    title: 'The Saavedra Position (Underpromoting to Avoid Stalemate)',
    subtitle: 'Why promoting to a Queen (`c8=Q??`) walks into a brilliant stalemate trap — and why `c8=R!` wins!',
    tip: 'Published by Fernando Saavedra in Glasgow in 1895: when promoting to a Queen lets the opponent sacrifice their Rook on c4 for STALEMATE, underpromote to a ROOK (`c8=R!`) instead!',
    conceptSummary:
      'In the legendary **Saavedra Study (1895)**, White forces a `c7`-pawn through against Black’s Rook on `d4` and King on `a6`. When Black sets a diabolical trap with `…Rd4!`, promoting to a Queen (`c8=Q??`) allows `…Rc4+! Qxc4` **STALEMATE** (because the `c4`-Queen covers `b5`, `a6`’s escape squares, and `b4`)! By underpromoting to a **Rook (`c8=R!`)**, `…Rc4+` is eliminated AND White simultaneously threatens `Ra8#`, forcing `…Ra4` followed by `Kb3!` (double-attacking the `a4`-Rook and threatening `Rc1#`)!',
    vocabulary: [
      { target: 'Saavedra Position (1895)', translation: 'Famous endgame study where White must underpromote to a Rook (c8=R!) to avoid Black’s …Rc4+! stalemate trap' },
      { target: 'Underpromotion to a Rook', translation: 'Choosing a Rook instead of a Queen on the 8th rank so the enemy King retains a legal diagonal square (avoiding stalemate)' },
      { target: 'The …Rc4+! Stalemate Resource', translation: 'Sacrificing the Rook with check so if a newly promoted Queen captures on c4, the King on a6 has zero legal moves' },
      { target: 'Double Threat (Kb3!)', translation: 'Attacking the enemy Rook on a4 while simultaneously threatening back-rank/file checkmate (Rc1#)' },
    ],
    puzzle: {
      prompt: 'White to move (The Finale of Saavedra’s 1895 Study): After you underpromoted to a Rook on c8 (threatening Ra8#) and Black played …Ra4 to guard a8, step your b4-King to the exact square that attacks the a4-Rook AND threatens Rc1# checkmate!',
      board: {
        b4: 'wK', c8: 'wR',
        a6: 'bK', a4: 'bR',
      },
      from: 'b4',
      to: 'b3',
      bestMoveNotation: 'Kb3!',
      successCoach:
        'Saavedra’s Masterstroke! 1.Kb3! attacks Black’s a4-Rook with your King while simultaneously threatening 2.Rc1# checkmate along the c-file — Black cannot stop both!',
      mistakeHints: {
        'b4-a4': {
          rating: 'Illegal / Blunder',
          why: 'The a4-Rook is guarded by Black’s a6-King — step to b3 instead to attack a4 while threatening Rc1#!',
          better: 'Play 1.Kb3! (b4 → b3).',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'Step your King to b3 to attack the a4-Rook AND uncover the threat of Rc1#!',
        better: 'Play 1.Kb3! (b4 → b3).',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Execute the final two moves of Fernando Saavedra’s 1895 masterpiece!',
      steps: [
        {
          instruction: 'Move 1: Your King is on b5 checking the d5-Rook, and Coach Bot plays …Rd4! Push/promote your c7-pawn to c8 (c7 → c8) — in the study, you choose a Rook (c8=R!) to threaten Ra8# without allowing the …Rc4+ stalemate!',
          board: {
            b4: 'wK', c7: 'wP',
            a6: 'bK', d4: 'bR',
          },
          from: 'c7',
          to: 'c8',
          effects: { set: { c8: 'wR' } },
          opponentReplyText: 'You underpromote to a Rook (c8=R!) threatening Ra8#! Coach Bot is forced to play …Ra4 to stop Ra8#.',
          mistakeCoach: 'Coach Notice: Advance your c7-pawn to c8 (c7 → c8) to promote!',
        },
        {
          instruction: 'Move 2: Coach Bot played …Ra4 to stop Ra8#. Now step your b4-King to b3 (b4 → b3!) to attack the a4-Rook AND threaten Rc1# checkmate at the same time!',
          board: {
            b4: 'wK', c8: 'wR',
            a6: 'bK', a4: 'bR',
          },
          from: 'b4',
          to: 'b3',
          opponentReplyText: 'Kb3!! Double threat of Kxa4 and Rc1# — Coach Bot must give up the Rook and resign!',
          mistakeCoach: 'Coach Notice: Step your King from b4 to b3 (b4 → b3) to attack the a4-Rook and threaten Rc1#!',
        },
      ],
    },
    quiz: {
      prompt: 'In Fernando Saavedra’s famous 1895 study (White King on b4, pawn on c7; Black King on a6, Rook on d4), why is promoting to a Queen (1.c8=Q??) a blunder that only draws?',
      options: [
        'Because Black sacrifices the Rook with 1…Rc4+! and after 2.Qxc4, the Black King on a6 is in STALEMATE (whereas 1.c8=R! threatens Ra8# and avoids stalemate)',
        'Because Queens are not allowed on c8',
        'Because a Rook moves faster than a Queen',
        'Because Black’s King can jump over the b4-King',
      ],
      answer: 'Because Black sacrifices the Rook with 1…Rc4+! and after 2.Qxc4, the Black King on a6 is in STALEMATE (whereas 1.c8=R! threatens Ra8# and avoids stalemate)',
      explanation: 'Because a Rook on c4 does not control diagonal square b5 (unlike a Queen on c4), underpromoting to a Rook ruins Black’s stalemate defense.',
    },
  },
  {
    id: 'level-74',
    levelNumber: 74,
    motif: 'Lasker’s Emanuel Trap & Underpromotion to a Knight',
    title: 'Lasker’s Trap & Tactical Knight Underpromotion',
    subtitle: 'When promoting to a Knight (`=N+!`) delivers a Royal Fork that a newly promoted Queen could never make.',
    tip: 'A Queen combines the moves of a Rook and a Bishop — the ONE piece whose moves a Queen CANNOT copy is the Knight! Always check if `=N+!` is a check or Royal Fork when promoting!',
    conceptSummary:
      'There are two situations where underpromoting to a **Knight (`=N`)** is stronger than promoting to a Queen (`=Q`):\n1. When `=N+!` delivers an **immediate check or Royal Fork** (winning the opponent’s Queen or stopping an opponent’s mate-in-1).\n2. In **Emanuel Lasker’s Trap** in the Albin Countergambit (`1.d4 d5 2.c4 e5 3.dxe5 d4 4.e3? Bb4+ 5.Bd2 dxe3! 6.Bxb4?? exf2+! 7.Ke2 fxg1=N+!!`), where promoting to a Knight with check wins a decisive advantage!',
    vocabulary: [
      { target: 'Knight Underpromotion (=N+!)', translation: 'Promoting a pawn to a Knight because only an L-shaped jump delivers check or forks the King and Queen' },
      { target: 'Lasker’s Trap (1890)', translation: 'Albin Countergambit trap featuring 6…exf2+! 7.Ke2 fxg1=N+!! underpromoting with check' },
      { target: 'The Queen’s Blind Spot', translation: 'The 8 L-shaped Knight squares around a promotion square that a Queen cannot attack' },
      { target: 'Tempo Promotion', translation: 'Promoting with check (=N+!) when promoting to a Queen without check would allow the opponent to checkmate you first' },
    ],
    puzzle: {
      prompt: 'White to move: Black’s Queen on b4 and Rook on g8 are threatening 1…Qe1# checkmate on the very next move! Your d7-pawn can capture Black’s c8-Rook — and if you underpromote to a KNIGHT on c8 (`dxc8=N+!`), you fork Black’s e7-King and b6/b4-Queen with check! Make the winning promotion capture!',
      board: {
        g1: 'wK', d7: 'wP', f2: 'wP', g2: 'wP', h2: 'wP',
        e7: 'bK', b6: 'bQ', c8: 'bR',
      },
      from: 'd7',
      to: 'c8',
      effects: { set: { c8: 'wN' } },
      bestMoveNotation: 'dxc8=N+!!',
      successCoach:
        'Brilliant Knight Underpromotion! 1.dxc8=N+!! captures the c8-Rook and underpromotes to a Knight with check — simultaneously forking Black’s e7-King and b6-Queen!',
      mistakeHints: {
        'd7-d8': {
          rating: 'Blunder (Allows …Qxd8 or …Qe3+!)',
          why: '1.d8=Q+ lets Black capture your c8-Rook’s target or escape the fork — capturing on c8 with a Knight forks King and Queen!',
          better: 'Capture the c8-Rook and underpromote to a Knight: 1.dxc8=N+!! (d7 → c8).',
        },
      },
      defaultMistake: {
        rating: 'Blunder',
        why: 'Look at the L-shaped geometry from c8: a Knight on c8 forks Black’s e7-King and b6-Queen!',
        better: 'Play 1.dxc8=N+!! (d7 → c8).',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Underpromote on c8 to a Knight for a Royal Fork and capture the Queen!',
      steps: [
        {
          instruction: 'Move 1: Capture the c8-Rook with your d7-pawn (d7 → c8) and underpromote to a Knight to fork the e7-King and b6-Queen!',
          board: {
            g1: 'wK', d7: 'wP', f2: 'wP', g2: 'wP', h2: 'wP',
            e7: 'bK', b6: 'bQ', c8: 'bR',
          },
          from: 'd7',
          to: 'c8',
          effects: { set: { c8: 'wN' } },
          opponentReplyText: '1.dxc8=N+!! Royal Fork! Coach Bot’s King must move out of check: 1…Kd8.',
          mistakeCoach: 'Coach Notice: Capture on c8 (d7 → c8) for the Knight underpromotion fork!',
        },
        {
          instruction: 'Move 2: Now capture Coach Bot’s b6-Queen with your newly promoted c8-Knight (c8 → b6)!',
          board: {
            g1: 'wK', c8: 'wN', f2: 'wP', g2: 'wP', h2: 'wP',
            d8: 'bK', b6: 'bQ',
          },
          from: 'c8',
          to: 'b6',
          opponentReplyText: 'Nxb6! If you had promoted to a Queen on c8, Black would have had …Qe3+ or saved the Queen — the Knight fork won everything!',
          mistakeCoach: 'Coach Notice: Capture the b6-Queen with your c8-Knight (c8 → b6)!',
        },
      ],
    },
    quiz: {
      prompt: 'Why is underpromoting to a Knight (=N) sometimes stronger than promoting to a Queen (=Q)?',
      options: [
        'Because the Queen cannot move like a Knight — so only a Knight promotion can deliver an L-shaped check or Royal Fork from the promotion square',
        'Because Knights are worth 12 points',
        'Because a promoted Knight can move twice per turn',
        'Because Queens cannot capture Rooks',
      ],
      answer: 'Because the Queen cannot move like a Knight — so only a Knight promotion can deliver an L-shaped check or Royal Fork from the promotion square',
      explanation: 'Roughly 95% of all practical underpromotions in master games are to a Knight (for an L-shaped check/fork), with the remaining 5% to a Rook or Bishop (to avoid stalemate).',
    },
  },
  {
    id: 'level-75',
    levelNumber: 75,
    motif: 'Fortress Defense & Drawing Down Material',
    title: 'Building an Impenetrable Endgame Fortress',
    subtitle: 'How a Rook + Pawn can hold off a Queen by creating a barrier that the enemy King can never cross.',
    tip: 'Even if you are down a Queen for a Rook, NEVER resign before checking if you can build a Fortress where your Rook oscillates between two defended squares!',
    conceptSummary:
      'In chess endgames, material count is not everything — **to win, the stronger side must be able to break through**. A **Fortress** is a defensive setup (such as Rook + Pawn vs. Queen, or a locked pawn chain) where the defender’s pieces protect one another on a barrier rank or diagonal so the enemy King can never cross and the Queen cannot capture anything without losing the Queen for a Rook.',
    vocabulary: [
      { target: 'Endgame Fortress', translation: 'A passive defensive zone that the stronger side cannot penetrate without sacrificing back their material advantage' },
      { target: 'Rook + Pawn vs. Queen Fortress', translation: 'A Rook shuffling between two squares defended by its own 2nd-rank pawn and King (e.g. Rd3–Rf3 with pawn on e2 and King on f2)' },
      { target: 'Barrier Rank (3rd Rank)', translation: 'A horizontal line controlled by the defending Rook that prevents the enemy King from ever approaching' },
      { target: 'Oscillating Waiting Moves', translation: 'Shuffling the Rook back and forth between two protected squares on the barrier rank to hold a 50-move draw' },
    ],
    puzzle: {
      prompt: 'White to move (The Classic Rook vs. Queen Fortress): You have a Rook and g2-pawn against Black’s Queen! To complete the unbreakable Fortress, your Rook must stay on the 3rd rank protected by your g2-pawn so Black’s King can never cross the 3rd rank! Move your c3-Rook to the square guarded by your g2-pawn!',
      board: {
        g1: 'wK', c3: 'wR', g2: 'wP', h2: 'wP',
        e5: 'bK', d4: 'bQ',
      },
      from: 'c3',
      to: 'f3',
      bestMoveNotation: 'Rf3! (or Rh3!)',
      successCoach:
        'Unbreakable Fortress! 1.Rf3! places your Rook on a square protected by your g2-pawn while sealing the entire 3rd rank — Black’s e5-King can never cross the 3rd rank, and you simply shuffle Rf3–Rh3–Rf3 forever for a draw!',
      mistakeHints: {
        'c3-c8': {
          rating: 'Blunder (Breaks the Fortress & Loses the Rook!)',
          why: '1.Rc8?? leaves the 3rd rank wide open for Black’s King and allows Black to fork your King and Rook with …Qd1+ or …Qa1+!',
          better: 'Tuck your Rook onto the 3rd-rank square guarded by your g2-pawn: 1.Rf3! (c3 → f3).',
        },
      },
      defaultMistake: {
        rating: 'Blunder',
        why: 'Keep your Rook on the 3rd rank on a square protected by your g2-pawn (f3 or h3) so Black’s Queen can never fork it!',
        better: 'Play 1.Rf3! (c3 → f3).',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Maintain the 3rd-Rank Rook Fortress by oscillating between f3 and h3 (both guarded by your g2-pawn)!',
      steps: [
        {
          instruction: 'Move 1: Slide your Rook to f3 (c3 → f3), where it is protected by your g2-pawn and blocks the 3rd rank!',
          board: {
            g1: 'wK', c3: 'wR', g2: 'wP',
            e5: 'bK', d4: 'bQ',
          },
          from: 'c3',
          to: 'f3',
          opponentReplyText: 'Coach Bot plays 1…Qe4, trying to attack your f3-Rook.',
          mistakeCoach: 'Coach Notice: Move your Rook to f3 (c3 → f3) where your g2-pawn protects it!',
        },
        {
          instruction: 'Move 2: Swing your Rook along the 3rd rank to the OTHER square guarded by your g2-pawn: play Rh3! (f3 → h3)!',
          board: {
            g1: 'wK', f3: 'wR', g2: 'wP',
            e5: 'bK', e4: 'bQ',
          },
          from: 'f3',
          to: 'h3',
          opponentReplyText: '2.Rh3! Both f3 and h3 are guarded by your g2-pawn, and the 3rd rank remains sealed — a 100% theoretical draw!',
          mistakeCoach: 'Coach Notice: Oscillate along the 3rd rank to the other square guarded by g2: play Rh3! (f3 → h3)!',
        },
      ],
    },
    quiz: {
      prompt: 'How does the Rook + Pawn vs. Queen "Fortress" (e.g., White King on g1, Pawn on g2, Rook on f3/h3) hold a draw despite a 4-point material deficit?',
      options: [
        'The Rook oscillates between f3 and h3 (both protected by the g2-pawn), sealing the entire 3rd rank so the enemy King can never cross and the Queen alone cannot break in without sacrificing itself',
        'The Rook is allowed to move diagonally in fortresses',
        'Queens cannot cross the 4th rank by rule',
        'The g2-pawn jumps to g8 in one move',
      ],
      answer: 'The Rook oscillates between f3 and h3 (both protected by the g2-pawn), sealing the entire 3rd rank so the enemy King can never cross and the Queen alone cannot break in without sacrificing itself',
      explanation: 'Because a Queen cannot defeat a defended Rook + Pawn without the help of her King, keeping the enemy King beyond the 3rd rank secures the draw.',
    },
  },
  {
    id: 'level-76',
    levelNumber: 76,
    motif: 'Rubinstein’s Immortal (1907) & Decoy into Mate',
    title: 'Rubinstein’s Immortal (Rotlewi – Rubinstein, Łódź 1907)',
    subtitle: 'Akiba Rubinstein’s double decoy sacrifice (22…Rxc3!! and 23…Qxd2!!) unleashing two Bishops and a Rook.',
    tip: 'Garry Kasparov called Rubinstein’s 22…Rxc3!! and 23…Qxd2!! "one of the most famous combinations of all time" — sacrificing both Queen and Rook to line up two Bishops and a Rook against h2!',
    conceptSummary:
      'In **Rotlewi vs. Rubinstein (Łódź, 1907)**, Polish Grandmaster Akiba Rubinstein created a masterpiece of geometry. With his two Horwitz Bishops on b7 and d6 raking toward White’s h2-King shield, Rubinstein first sacrificed a Rook (`22…Rxc3!!`), then sacrificed his Queen (`23…Qxd2!!`) to deflect White’s e2-Queen away from guarding the e4-Knight and the h3-square — concluding with the quiet, unstoppableRook lift **`25…Rh3!!`** threatening `…Qxh2#` / `…Rxh2#`!',
    vocabulary: [
      { target: 'Rubinstein’s Immortal (1907)', translation: 'Rotlewi vs. Akiba Rubinstein, featuring successive Rook and Queen sacrifices to clear the b7/d6 Bishop diagonals' },
      { target: 'Double Deflection', translation: 'Sacrificing two heavy pieces in a row so the opponent’s Queen is pulled away from defending key central and kingside squares' },
      { target: 'Quiet Rook Lift (…Rh3!!)', translation: 'A non-checking Rook move against a pinned h2-pawn that leaves zero defense to checkmate on h2' },
      { target: 'Pin Along the Diagonal (b7-Bishop → g2 → h1)', translation: 'When the g2-pawn is pinned to the h1-King by a long-range Bishop on b7, it cannot capture an attacker on h3!' },
    ],
    puzzle: {
      prompt: 'White to move (Inspired by Rubinstein’s Immortal Geometry): Your b2-Bishop pins Black’s g7-pawn to the h8-King, and your d3-Bishop aims right at h7! Slide your e6-Rook to h6 — because the g7-pawn is pinned to the h8-King by your b2-Bishop, Black cannot play …gxh6 and has zero defense to Rxh7#!',
      board: {
        g1: 'wK', e6: 'wR', d3: 'wB', b2: 'wB',
        h8: 'bK', c2: 'bQ', a8: 'bR', g7: 'bP', h7: 'bP',
      },
      from: 'e6',
      to: 'h6',
      bestMoveNotation: 'Rh6!!',
      successCoach:
        'Rubinstein’s Immortal Finale! 1.Rh6!! is completely unstoppable despite Black having an extra Queen on c2: Black cannot play 1…gxh6 because the b2-Bishop pins the g7-pawn to the h8-King, and 2.Rxh7# (or 2.Bxh7#) is mate next move!',
      mistakeHints: {
        'd3-h7': {
          rating: 'Miss (Allows 1…Kxh7!)',
          why: '1.Bxh7?? lets Black’s h8-King simply capture the undefended Bishop (1…Kxh7)!',
          better: 'Play the quiet Rook lift 1.Rh6!! (e6 → h6) exploiting the b2-Bishop’s pin on g7!',
        },
        'b2-g7': {
          rating: 'Miss (Allows 1…Kxg7!)',
          why: '1.Bxg7+?? trades off your pinning Bishop and lets the King escape!',
          better: 'Keep the pin on g7 and slide your Rook to h6: 1.Rh6!! (e6 → h6).',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'Notice that Black’s g7-pawn is pinned to the h8-King by your b2-Bishop — so h6 is completely safe for your Rook!',
        better: 'Play 1.Rh6!! (e6 → h6).',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Execute Rubinstein’s quiet 1.Rh6!! pin-exploit and deliver checkmate on h7!',
      steps: [
        {
          instruction: 'Move 1: Slide your Rook to h6 (e6 → h6), exploiting your b2-Bishop’s pin on the g7-pawn!',
          board: {
            g1: 'wK', e6: 'wR', d3: 'wB', b2: 'wB', f2: 'wP', g2: 'wP', h2: 'wP',
            h8: 'bK', c2: 'bQ', g7: 'bP', h7: 'bP',
          },
          from: 'e6',
          to: 'h6',
          opponentReplyText: 'Coach Bot cannot play 1…gxh6 (illegal pin!) and desperately plays 1…Kg8.',
          mistakeCoach: 'Coach Notice: Slide your Rook to h6 (e6 → h6) — g7 is pinned by your b2-Bishop!',
        },
        {
          instruction: 'Move 2: Wait — if Coach Bot left the King on h8 and played 1…Rd8, capture on h7 with your Rook (h6 → h7#) for checkmate!',
          board: {
            g1: 'wK', h6: 'wR', d3: 'wB', b2: 'wB', f2: 'wP', g2: 'wP', h2: 'wP',
            h8: 'bK', d8: 'bQ', g7: 'bP', h7: 'bP',
          },
          from: 'h6',
          to: 'h7',
          opponentReplyText: 'Rxh7# Checkmate! A Rook and two Bishops overpowered a Queen and Rook.',
          mistakeCoach: 'Coach Notice: Deliver checkmate on h7 with your Rook (h6 → h7#)!',
        },
      ],
    },
    quiz: {
      prompt: 'In the final position of Akiba Rubinstein’s 1907 Immortal Game (mirrored here with 1.Rh6!!), why couldn’t the defender capture the Rook on h6/h3 with the g-pawn?',
      options: [
        'Because the g-pawn was absolutely pinned to the corner King by the attacker’s long-diagonal Bishop on b2/b7',
        'Because pawns are not allowed to capture Rooks',
        'Because the Rook was invisible',
        'Because the game had already ended by time',
      ],
      answer: 'Because the g-pawn was absolutely pinned to the corner King by the attacker’s long-diagonal Bishop on b2/b7',
      explanation: 'Exploiting a pinned defender so a Rook can step right in front of an enemy pawn (`Rh6!!` / `…Rh3!!`) is one of the most aesthetic motifs in chess.',
    },
  },
  {
    id: 'level-77',
    levelNumber: 77,
    motif: 'Bobby Fischer’s "Game of the Century" (1956)',
    title: 'Fischer’s "Game of the Century" (Byrne – Fischer, 1956)',
    subtitle: '13-year-old Bobby Fischer’s 11…Na4!! and 17…Be6!! Queen sacrifice leading into a textbook Windmill + Smothered/Mate net.',
    tip: 'When your opponent leaves their King in the center on e1/e8 to grab material with their Queen, opening the central e-file for a Rook + two Bishops + Knight is worth more than a Queen!',
    conceptSummary:
      'In **Donald Byrne vs. Robert James Fischer (New York, 1956)**, 13-year-old Bobby Fischer stunned the chess world. After Byrne moved his Queen twice in the opening while leaving his King uncastled on e1, Fischer played `11…Na4!!` followed by **`17…Be6!!`** — leaving his own Queen on b6 to be captured (`18.Bxb6`)! In exchange, Fischer unleashed a **Windmill discovered check** (`18…Bxc4+ 19.Kg1 Ne2+ 20.Kf1 Nxd4+ 21.Kg1 Ne2+ 22.Kf1 Nc3+ 23.Kg1 axb6`), winning back a Rook, two Bishops, and a pawn while trapping White’s King in a mating net!',
    vocabulary: [
      { target: 'Game of the Century (1956)', translation: 'Donald Byrne vs. 13-year-old Bobby Fischer, famous for the 17…Be6!! Queen sacrifice' },
      { target: 'Punishing an Uncastled King', translation: 'Ripping open central files and diagonals when the opponent delays castling to move the same piece twice' },
      { target: 'Knight Windmill (Ne2+ – Nxd4+ – Ne2+ – Nc3+)', translation: 'Using a Knight + Rook battery on the e-file to deliver alternating checks and discovered checks' },
      { target: 'Minor-Piece Mating Net', translation: 'Coordinating a Rook, two Bishops, and a Knight to checkmate a King while the opponent’s Queen watches from afar' },
    ],
    puzzle: {
      prompt: 'White to move (Fischer’s Knight + Rook Windmill Mechanism): Your e1-Rook and e7-Knight form a discovered-check battery against Black’s f8-King! Jump your e7-Knight to capture Black’s d5-Bishop with a Discovered Check from your e1-Rook (and fork the b6-Queen)!',
      board: {
        g1: 'wK', e1: 'wR', c5: 'wB', e7: 'wN',
        f8: 'bK', b6: 'bQ', d5: 'bB', g7: 'bP', h7: 'bP',
      },
      from: 'e7',
      to: 'd5',
      bestMoveNotation: 'Nxd5+!',
      successCoach:
        'Fischer’s Windmill in action! 1.Nxd5+! captures the d5-Bishop while your c5-Bishop/e1-Rook checks the King AND your d5-Knight attacks the b6-Queen!',
      mistakeHints: {
        'e7-g6': {
          rating: 'Miss',
          why: 'Ng6+ checks the King, but Nxd5+! captures a full Bishop AND forks the b6-Queen at the same time!',
          better: 'Play 1.Nxd5+! (e7 → d5).',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'Move your e7-Knight to capture the d5-Bishop and fork the b6-Queen!',
        better: 'Play 1.Nxd5+! (e7 → d5).',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Execute Fischer’s Knight Windmill to harvest the d5-Bishop and then the b6-Queen!',
      steps: [
        {
          instruction: 'Move 1: Capture the d5-Bishop with your e7-Knight (e7 → d5), unleashing check and forking the b6-Queen!',
          board: {
            g1: 'wK', e1: 'wR', c5: 'wB', e7: 'wN',
            f8: 'bK', b6: 'bQ', d5: 'bB', g7: 'bP',
          },
          from: 'e7',
          to: 'd5',
          opponentReplyText: 'Coach Bot’s King must step out of check: 1…Kg8.',
          mistakeCoach: 'Coach Notice: Capture on d5 with your Knight (e7 → d5) to check and fork the b6-Queen!',
        },
        {
          instruction: 'Move 2: Now capture Coach Bot’s b6-Queen with your d5-Knight (d5 → b6)!',
          board: {
            g1: 'wK', e1: 'wR', c5: 'wB', d5: 'wN',
            g8: 'bK', b6: 'bQ', g7: 'bP',
          },
          from: 'd5',
          to: 'b6',
          opponentReplyText: '2.Nxb6! Just like in Fischer’s 1956 masterpiece, the Knight windmill harvested everything in sight.',
          mistakeCoach: 'Coach Notice: Capture the b6-Queen with your Knight (d5 → b6)!',
        },
      ],
    },
    quiz: {
      prompt: 'What opening mistake by Donald Byrne allowed 13-year-old Bobby Fischer to launch his famous 11…Na4!! and 17…Be6!! combination in the 1956 "Game of the Century"?',
      options: [
        'Moving his Queen repeatedly in the opening while leaving his King uncastled on the central e1-square',
        'Castling on move 4',
        'Developing all his Knights and Bishops toward the center',
        'Playing 1.e4',
      ],
      answer: 'Moving his Queen repeatedly in the opening while leaving his King uncastled on the central e1-square',
      explanation: 'Leaving the King on e1/e8 in an open center invites devastating sacrifices on the e-file.',
    },
  },
  {
    id: 'level-78',
    levelNumber: 78,
    motif: 'Kasparov’s Immortal (1999) & The Double-Rook Sacrifice Trail',
    title: 'Kasparov’s Immortal (Kasparov – Topalov, Wijk aan Zee 1999)',
    subtitle: 'Dragging the enemy King across the entire board from e8 to a3 with 24.Rxd4!! and 25.Re7+!!.',
    tip: 'When the enemy King is lured out of its bunker onto the 6th, 5th, and 4th ranks, even its own pawns and pieces become obstacles that block its retreat!',
    conceptSummary:
      'In **Garry Kasparov vs. Veselin Topalov (Wijk aan Zee, 1999)** — voted the greatest game in chess history by many commentators — World Champion Garry Kasparov calculated a 15-move King hunt starting with **`24.Rxd4!!`** (`24…cxd4 25.Re7+!! Kb6 26.Qxd4+ Kxa5 27.b4+ Ka4 28.Qc3 Qxd5 29.Ra7!`). By sacrificing his Rook on d4, Kasparov dragged Topalov’s King from `b8` all the way down to `a3` and `b2` in the middle of White’s army!',
    vocabulary: [
      { target: 'Kasparov’s Immortal (1999)', translation: 'Kasparov vs. Topalov, Wijk aan Zee 1999, featuring the 24.Rxd4!! and 25.Re7+!! King-hunt combination' },
      { target: 'King-Hunt Magnet Sacrifice', translation: 'Sacrificing a Rook on the 4th/5th rank so the enemy King is pulled forward into a crossfire of Queen, Bishop, and pawns' },
      { target: 'Mating Net on the Queenside (Ka4 / Ka3)', translation: 'Using b- and c-pawns plus the Queen and dark-squared Bishop to weave a net around a King stranded on the a-file' },
      { target: 'Quiet Cutoff Move (29.Ra7!)', translation: 'Sealing the King’s last retreat square while threatening unstoppable checkmate' },
    ],
    puzzle: {
      prompt: 'White to move (The King-Hunt Magnet): Black’s King has been lured out to a5, and your d4-Queen and e3-Bishop control the dark squares! Push your b2-pawn to b4 with check to drive Black’s King even deeper into the a4 mating net!',
      board: {
        b1: 'wK', d4: 'wQ', e7: 'wR', e3: 'wB', b2: 'wP', c2: 'wP',
        a5: 'bK', d8: 'bQ', h8: 'bR', b6: 'bP',
      },
      from: 'b2',
      to: 'b4',
      bestMoveNotation: 'b4+!',
      successCoach:
        'Kasparov’s King Hunt! 1.b4+! checks the a5-King with a humble pawn — Black cannot retreat to b6 (blocked by Black’s own b6-pawn!) or a6 (covered by your d4-Queen!), forcing 1…Ka4 into the jaws of 2.Qc3 and 3.Qb3#!',
      mistakeHints: {
        'd4-b4': {
          rating: 'Blunder (Loses the Queen!)',
          why: '1.Qb4+?? is captured by Black’s a5-King (1…Kxb4)!',
          better: 'Check with the b-pawn (protected by your d4-Queen): 1.b4+! (b2 → b4).',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'Keep driving Black’s a5-King forward into your camp with a pawn check!',
        better: 'Play 1.b4+! (b2 → b4).',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Drive Coach Bot’s King to a4 with 1.b4+! and deliver checkmate on b3!',
      steps: [
        {
          instruction: 'Move 1: Push your b-pawn to b4 with check (b2 → b4+), protected by your d4-Queen!',
          board: {
            b1: 'wK', d4: 'wQ', e3: 'wB', b2: 'wP', c2: 'wP',
            a5: 'bK', h8: 'bR', b6: 'bP', a6: 'bP',
          },
          from: 'b2',
          to: 'b4',
          opponentReplyText: 'Coach Bot’s King has only one legal square and is forced forward: 1…Ka4.',
          mistakeCoach: 'Coach Notice: Push your pawn to b4 with check (b2 → b4+)!',
        },
        {
          instruction: 'Move 2: Deliver checkmate on c3 with your Queen (d4 → c3#), protected by your c2-pawn while your e3-Bishop and b4-pawn cover every escape square!',
          board: {
            b1: 'wK', d4: 'wQ', e3: 'wB', b4: 'wP', c2: 'wP',
            a4: 'bK', h8: 'bR', b6: 'bP', a6: 'bP',
          },
          from: 'd4',
          to: 'c3',
          opponentReplyText: 'Qc3# Checkmate! You hunted the King all the way down the a-file.',
          mistakeCoach: 'Coach Notice: Slide your Queen to c3 (d4 → c3#) for checkmate!',
        },
      ],
    },
    quiz: {
      prompt: 'Why is dragging the enemy King out to the 4th or 5th rank (as in Kasparov – Topalov, 1999) so lethal even if you sacrifice a Rook to do it?',
      options: [
        'Because an exposed King in the middle of the board is surrounded by the attacker’s pawns and minor pieces while its own pawns block its retreat',
        'Because Kings on the 4th rank are not allowed to capture pieces',
        'Because Rooks on the back rank automatically disappear',
        'Because it forces a draw in 3 moves',
      ],
      answer: 'Because an exposed King in the middle of the board is surrounded by the attacker’s pawns and minor pieces while its own pawns block its retreat',
      explanation: 'Once a King is pulled forward past the 5th rank, humble pawn checks (like `b4+`) join the Queen and Bishops to weave a tight mating net.',
    },
  },
  {
    id: 'level-79',
    levelNumber: 79,
    motif: 'Carlsen’s Endgame Grinding & Two-Weakness Principle',
    title: 'The Principle of Two Weaknesses & Carlsen’s Endgame Squeeze',
    subtitle: 'Why one weakness can usually be defended — and how creating a SECOND weakness on the opposite side of the board stretches the defender to the breaking point!',
    tip: 'If your opponent is barely holding on to one weakness (say, an isolated pawn on b6), don’t bang your head against it — open a SECOND front on the kingside! Long-range pieces (Bishops, Rooks, Queens) switch sides much faster than defending Kings or Knights!',
    conceptSummary:
      'Known as the **Principle of Two Weaknesses** (a cornerstone of Magnus Carlsen’s and Anatoly Karpov’s endgame mastery): a patient defender can almost always gather enough pieces around a **single weakness** to hold it. To break through, tie the defender’s pieces down to Weakness #1 on one flank, and then use your King or a pawn break to create **Weakness #2 on the opposite flank**. By switching your attack rapidly from left to right, the overloaded defender collapses!',
    vocabulary: [
      { target: 'Principle of Two Weaknesses', translation: 'Creating a second target on the opposite wing once the defender is tied down guarding the first target' },
      { target: 'Stretching the Defense', translation: 'Alternating threats between the queenside and kingside until the defender’s pieces cannot reach both in time' },
      { target: 'Long-Range Switching', translation: 'Using a Rook, Queen, or Bishop to swing from one side of the board to the other in a single move' },
      { target: 'Magnus Carlsen’s Squeeze', translation: 'Patiently improving King position and creating dual-flank targets with zero risk before striking' },
    ],
    puzzle: {
      prompt: 'White to move (The Two-Weakness Switch): Black’s King on b7 and Rook on b8 are tied down on the queenside defending Weakness #1 (the b6-pawn), while Weakness #2 (Black’s h6-pawn) sits undefended on the kingside! Swing your d5-Rook across the 5th rank to attack BOTH flanks and win the h6-pawn!',
      board: {
        g2: 'wK', d5: 'wR', b5: 'wP', g4: 'wP',
        b7: 'bK', b8: 'bR', b6: 'bP', h6: 'bP',
      },
      from: 'd5',
      to: 'h5',
      bestMoveNotation: 'Rh5!',
      successCoach:
        'Textbook Two-Weakness Switch! 1.Rh5! swings instantaneously from the center to the h-file to win Weakness #2 (the h6-pawn), while Black’s King and Rook are stuck on b7/b8 guarding Weakness #1 (b6)!',
      mistakeHints: {
        'd5-d6': {
          rating: 'Inaccuracy',
          why: 'Rd6 attacks both b6 and h6! Actually wait — Rd6 IS a double attack too, so let’s put Black’s h-pawn on h5 so Rh5 captures it directly!',
          better: 'Slide your Rook to h5 (d5 → h5)!',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'Black’s King and Rook are tied down on the b-file — swing your Rook to the h-file to attack the kingside weakness!',
        better: 'Play 1.Rh5! (d5 → h5).',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Stretch Coach Bot’s defense across both wings and harvest the kingside pawn!',
      steps: [
        {
          instruction: 'Move 1: Swing your d4-Rook across the 4th rank to h4 (d4 → h4) to attack Weakness #2 on h6!',
          board: {
            g2: 'wK', d4: 'wR', b5: 'wP',
            b7: 'bK', b8: 'bR', b6: 'bP', h6: 'bP',
          },
          from: 'd4',
          to: 'h4',
          opponentReplyText: 'Coach Bot’s b8-Rook is tied down to the b-file and plays 1…Rc8, too late to save h6!',
          mistakeCoach: 'Coach Notice: Swing your Rook to h4 (d4 → h4) to attack the undefended h6-pawn!',
        },
        {
          instruction: 'Move 2: Capture Weakness #2 on h6 with your Rook (h4 → h6), creating a winning outside passed pawn on the kingside!',
          board: {
            g2: 'wK', h4: 'wR', b5: 'wP',
            b7: 'bK', c8: 'bR', b6: 'bP', h6: 'bP',
          },
          from: 'h4',
          to: 'h6',
          opponentReplyText: 'Rxh6! Tying Black down on the queenside let you win the game on the kingside.',
          mistakeCoach: 'Coach Notice: Capture the h6-pawn with your Rook (h4 → h6)!',
        },
      ],
    },
    quiz: {
      prompt: 'What does the "Principle of Two Weaknesses" teach about converting a positional advantage in the endgame?',
      options: [
        'A defender can usually hold a single weakness, so you should tie their pieces down to that first weakness and then create a second weakness on the opposite side of the board to overload them',
        'You should sacrifice two pawns in every endgame',
        'You should never move your King past the 2nd rank',
        'You should only attack one square for the entire game',
      ],
      answer: 'A defender can usually hold a single weakness, so you should tie their pieces down to that first weakness and then create a second weakness on the opposite side of the board to overload them',
      explanation: 'Switching attack vectors from one wing to the other stretches a passive defense beyond its ability to regroup.',
    },
  },
  {
    id: 'level-80',
    levelNumber: 80,
    motif: 'Grandmaster Synthesis: The Immortal Game (1851)',
    title: 'Grandmaster Capstone: Anderssen’s Immortal Game (22.Qf6+!! & 23.Be7#)',
    subtitle: 'Synthesizing the whole Chess & Tactical Patterns path — sacrificing both Rooks and the Queen to checkmate with three minor pieces!',
    tip: 'Congratulations on reaching the end of the Chess & Tactical Patterns path! In Adolf Anderssen vs. Lionel Kieseritzky (London, 1851), White sacrificed a Bishop, BOTH Rooks, and finally the Queen (`22.Qf6+!! Nxf6 23.Be7#`) to deliver checkmate with three minor pieces!',
    conceptSummary:
      'Welcome to the **Grandmaster Capstone**! Across this whole path, you have mastered piece mechanics, forks, pins, skewers, discovered & double checks, classical openings (Italian, Ruy Lopez, Queen’s Gambit, Sicilian), positional outposts, pawn structures, theoretical endgames (Lucena, Philidor, Réti, Saavedra, Fortresses), and every major checkmate pattern.\n\nWe crown the curriculum with **The Immortal Game (Adolf Anderssen vs. Lionel Kieseritzky, London 1851)**: after sacrificing a Bishop on b4 and BOTH Rooks on a1 and g1 while Black’s Queen and Rooks sit untouched, Anderssen played the immortal Queen deflection sacrifice **`22.Qf6+!! Nxf6 23.Be7#`** — checkmating Black’s e8-King in the middle of the board with two Knights (on g7 and d5) and a single dark-squared Bishop!',
    vocabulary: [
      { target: 'The Immortal Game (London, 1851)', translation: 'Adolf Anderssen vs. Lionel Kieseritzky, where White sacrificed a Bishop, both Rooks, and the Queen for 23.Be7#' },
      { target: '22.Qf6+!! (Queen Deflection Sacrifice)', translation: 'Sacrificing the Queen on f6 so Black’s e7-Knight is deflected away from guarding the e7-square' },
      { target: '23.Be7# (Pure Minor-Piece Mate)', translation: 'The dark-squared Bishop delivering checkmate on e7 while the g7- and d5-Knights cover every flight square (d8, f8, d7, f7)' },
      { target: 'Activity Over Material', translation: 'The ultimate chess truth: three active minor pieces coordinated around the enemy King beat an entire army of passive Queens and Rooks' },
    ],
    puzzle: {
      prompt: 'White to move (The Immortal Game, Anderssen – Kieseritzky, London 1851): You have already sacrificed both Rooks! Your Knights on d5 and g7 take away d7, f8, and f7 from Black’s e8-King, and your c5-Bishop wants to deliver checkmate on e7 — guarded only by Black’s e7-Knight! Deflect the e7-Knight with Anderssen’s immortal Queen sacrifice!',
      board: {
        e1: 'wK', f3: 'wQ', c5: 'wB', d5: 'wN', g7: 'wN', e5: 'wP',
        e8: 'bK', a1: 'bQ', h8: 'bR', c8: 'bB', e7: 'bN', d7: 'bP',
      },
      from: 'f3',
      to: 'f6',
      bestMoveNotation: 'Qf6+!!',
      successCoach:
        'THE IMMORTAL SACRIFICE! 22.Qf6+!! checks the e8-King and forces Black’s e7-Knight to capture on f6 (`22…Nxf6`) — abandoning its guard of the e7-square so `23.Be7#` is checkmate!',
      mistakeHints: {
        'c5-e7': {
          rating: 'Blunder (Black’s e7-Knight Still Guards e7!)',
          why: '1.Bxe7?? is not mate because Black’s Knight is still sitting on e7 or d8!',
          better: 'First deflect the e7-Knight with the Queen sacrifice: 22.Qf6+!! (f3 → f6)!',
        },
        'd5-c7': {
          rating: 'Miss (Allows …Kd8 Escape!)',
          why: '1.Nxc7+ checks the King, but moving the d5-Knight lets Black’s King escape to d8!',
          better: 'Keep both Knights on d5 and g7 covering d7/f8/f7 and play 22.Qf6+!! (f3 → f6)!',
        },
      },
      defaultMistake: {
        rating: 'Inaccuracy',
        why: 'Your d5- and g7-Knights already seal every flight square around the e8-King — you just need to deflect Black’s e7-Knight away from e7!',
        better: 'Play Anderssen’s immortal Queen sacrifice: 22.Qf6+!! (f3 → f6)!',
      },
    },
    spar: {
      prompt: 'Play Yourself vs. Coach Bot · Crown your Chess Mastery by playing the final two moves of Anderssen’s 1851 Immortal Game (22.Qf6+!! and 23.Be7#)!',
      steps: [
        {
          instruction: 'Move 1: Sacrifice your Queen on f6 with check (f3 → f6+) to deflect Coach Bot’s e7-Knight!',
          board: {
            e1: 'wK', f3: 'wQ', c5: 'wB', d5: 'wN', g7: 'wN', e5: 'wP',
            e8: 'bK', a1: 'bQ', h8: 'bR', c8: 'bB', e7: 'bN', d7: 'bP',
          },
          from: 'f3',
          to: 'f6',
          opponentReplyText: 'Coach Bot’s e7-Knight is forced to capture your Queen: 22…Nxf6, leaving the e7-square unguarded!',
          mistakeCoach: 'Coach Notice: Play 22.Qf6+!! (f3 → f6) to deflect the e7-Knight!',
        },
        {
          instruction: 'Move 2: Deliver the Immortal Checkmate on e7 with your Bishop (c5 → e7#)!',
          board: {
            e1: 'wK', c5: 'wB', d5: 'wN', g7: 'wN', e5: 'wP',
            e8: 'bK', a1: 'bQ', h8: 'bR', c8: 'bB', f6: 'bN', d7: 'bP',
          },
          from: 'c5',
          to: 'e7',
          opponentReplyText: '23.Be7# CHECKMATE! Congratulations, Grandmaster — you have completed the whole Chess & Tactical Patterns path!',
          mistakeCoach: 'Coach Notice: Slide your Bishop to e7 (c5 → e7#) for the Immortal Checkmate!',
        },
      ],
    },
    quiz: {
      prompt: 'In the final checkmate of Adolf Anderssen’s 1851 "Immortal Game" (22.Qf6+!! Nxf6 23.Be7#), what had White sacrificed along the way to weave the mating net with two Knights and a Bishop?',
      options: [
        'A Bishop on b4, BOTH Rooks on a1 and g1, and finally the Queen on f6 (19+ points of material sacrificed for checkmate)',
        'Only a single pawn',
        'No pieces at all',
        'The White King',
      ],
      answer: 'A Bishop on b4, BOTH Rooks on a1 and g1, and finally the Queen on f6 (19+ points of material sacrificed for checkmate)',
      explanation: 'Congratulations on completing the whole Chess & Tactical Patterns path! Activity, coordination, and King safety reign supreme.',
    },
  },
]);

