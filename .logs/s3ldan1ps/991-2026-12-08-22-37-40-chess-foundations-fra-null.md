# Chess-kurs fra null: foundations, rekkefølge og puzzle-reparasjoner

## 2026-12-08 kl. 22:37 — S3lDan1PS

### Oppgave
Som en av fire parallelle innholdsforfattere (domene: Chess & Tactical Patterns) skulle jeg få kurset til å starte «fra alder 0»: skrive nye foundations (teach-first), bestemme rekkefølgen på de gamle nivåene, fjerne hardkodede «Level N»-tekster og reparere gamle puzzler der White-trekket er geometrisk umulig.

### Plan
- A: 9–11 foundations i `src/core/lp-chess-foundations.js` (brett, brikker, sjakk/matt, spesialtrekk, remis, notasjon, verdier, åpning, angrep/forsvar).
- B: `CHESS_LEVEL_ORDER` + `CHESS_DROPPED_LEVELS` (hvert nivå 1–80 nøyaktig én gang, nivå 80 sist).
- C: fjerne «Level N» / «all N levels» / «N-level» fra `lp-chess-data.js` og `lp-chess-ext.js`.
- D: reparere ulovlige puzzletrekk (verifisert med egen sjakkmotor-skript utenfor repoet).

### Resultat
- 11 foundations skrevet; alle `chess-board`-trekk motor-verifisert. F9 definerer «the exchange».
- `CHESS_LEVEL_ORDER` (73 nivåer) + `CHESS_DROPPED_LEVELS` (7): 21 (dup. av 10), 25 (dup. av 78), 45 (dup. av 31), 46 (dup. av 32), 57 (dup. av 29) er ekte duplikater; 47 og 64 er trukket tilbake midlertidig (ikke duplikater, se åpne punkter).
- Task C ferdig: tekstene i nivå 25, 36, 40 og 80 omskrevet uten tall; toppkommentaren i `lp-chess-data.js` rettet.
- Task D: `buildChessTacticsLesson` kopierer nå `puzzle.effects`. Reparert (brett/trekk/tekst): nivå 2, 9, 10 (puzzle + spar), 11, 24, 27, 33 (ny stilling), 38, 40 (Qa4xd7), 73 og 74 (`effects.set` for underpromotering).
- `node --test --test-name-pattern "^chess" tests/curriculum.test.js`: 5/5 grønne. `npm test`: 130 tester, 128 grønne, 2 røde (se åpne punkter).
- Endret kun: `src/core/lp-chess-foundations.js`, `src/core/lp-chess-data.js`, `src/core/lp-chess-ext.js`.

### Åpne punkter
- Nivå 47 (Noah's Ark / fanget dronning) og 64 (Blind Swine) er tatt ut av kurset fordi puzzletrekket er geometrisk umulig; de må skrives om (for 47 er en ekte felle skissert: Ra1-b1 med Bb4 + Nc3 + c2/d4-bønder, svart dronning b2, svart tårn h8) og settes tilbake i `CHESS_LEVEL_ORDER`.
- Taktisk holdbarhet i de gamle sjakknivåene er ikke revidert; kun geometri og tekst/stilling-samsvar er rettet (kjente svakheter bl.a. nivå 5, 9, 24, 38).
- To tester i `tests/trainers.test.js` forventer fortsatt «80 progressive levels» og feiler nå fordi kursene er sammensatt av foundations + gamle nivåer; testene må oppdateres av eier (utenfor min tillatelsesliste).
