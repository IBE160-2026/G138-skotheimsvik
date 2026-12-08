# Learning Path fra null: liv, Morse, Back-knapp og era-tema

## 2026-12-08 kl. 22:42 — S3lDan1PS

### Oppgave
Fire oppgraderinger (tidsboks på 28 minutter): (1) nettleserens Back-knapp fra en spillmodus som Word Rush skal gi hovedsiden, ikke ut av LearningHub; (2) Eras of World History-temaet skal være bakgrunn over hele visningen (også sidene) og ikke fanget i en boks; (3) alle Learning Path-løyper skal bygges om så de starter helt fra null («alder 0») uten antatt forkunnskap, med 5 liv per dag i Language Learning, Code & Logic, Chess og World History (tomme for liv = ta steget om igjen neste dag); (4) ny Morse Code-løype fra begynnelse til slutt med lyd og samme livssystem.

### Plan
- Ren logikk i `src/core/` (testbar i Node), UI i `src/ui/`; ingen byggesteg.
- #1: egen historikkmodul (`nav-history.js`) koblet til `app.js`. #2: fast viewport-tema + era-paletter.
- #3: «foundations» (teach-first) foran de gamle nivåene i hver løype, komponert av `lp-curriculum.js` med en validator (`tests/helpers/lesson-validator.js`) og `tests/curriculum.test.js` som port; liv per spillmodus i `learning-path.js`; `curriculumVersion`-migrering med sikkerhetskopi.
- #4: Morse-kjerne (`morse.js`, 35 nivåer), WebAudio + tastetrykk-UI (`morse-audio.js`, `morse-ui.js`).
- Innholdet (språk, historie, kode, sjakk) ble skrevet av fire parallelle underagenter og validert av `tests/curriculum.test.js`.

### Resultat
- **#1 Back:** `src/core/nav-history.js` + integrasjon i `app.js` (hver visning får en historikkoppføring; Back fra en spillmodus havner på hovedsiden). Nettleser-verifisert; tester i `tests/engine.test.js` og `tests/matrix.test.js`.
- **#2 Era-tema:** fullskjerms bakgrunn (også på sidene), ikke lenger i en boks som scroller ut. Nettleser-verifisert.
- **#3 Fra null:** hver løype har nye foundations først (språk: «hei/ha det» først; kode: «hva er en datamaskin?»; historie: «hva er historie?»; sjakk: brettet og brikkene). Kursene er nå språk 92, historie 81, sjakk 84 (73 gamle + foundations), kode 87 og Morse 35 nivåer. Gamle nivåer er omordnet, hardkodede «Level N»-tekster fjernet. Droppede duplikater: kode 31/33/39, sjakk 21/25/45/46/57 (+ 47 og 64 midlertidig, se åpne punkter), noen historienivåer. Chess-puzzler med geometrisk umulige trekk er reparert.
- **Liv:** 5 per dag per spillmodus (delt mellom alle spor i modusen), 1 liv per feil svar (maks ett per steg), umiddelbar lagring slik at «Avslutt» ikke refunderer, gjentak av fullførte nivåer er gratis, admin er ubegrenset. Hjerter i løperen, rettekø for feilsvar, «tom for liv»-skjerm, status på hub/modus/språkvisning.
- **Migrering:** lagret fremdrift fra gammelt oppsett kopieres til `learninghub.v1.learningPath.backup` og løypene starter på nytt; innstillinger beholdes; engangsvarsel vises i UI.
- **Morse:** hubkort, egen visning med lampe/tastetrykk, referansetabell (54 tegn), lyd-/fart-/tone-innstillinger, signal-lampe-tema (også viewport-bakgrunn).
- **UI:** `views.js`, `app.js`, `lp-teach.js` (teach-kort) og ny CSS i `styles.css` for liv, teach-kort, Morse og tema. `index.html` `?v=20261208a`.
- **Tester:** `npm test` = 133 av 133 grønne (var 130). Oppdatert de to gamle «80 levels»-testene i `tests/trainers.test.js`, nye tester for liv, migrering og Morse; `tests/curriculum.test.js` (18) og `tests/morse.test.js` (14) er nye.
- **Nettleser-sjekk (kort):** hub med Morse-kort (0/35, 5/5 liv), Morse-visning (livspille, 54 tegn i tabellen, innstillinger, tema/bakgrunn) og lesson-runner med teach-kort + 5 hjerter lastet uten sidefeil eller konsollfeil.
- **Publisering 2026-12-08 kl. 22:49 — S3lDan1PS:** På brukerens forespørsel om push til GitHub ble de 33 kode- og testfilene samlet i `a9b761c` for `origin/main`. Før push ble alle 133 tester kjørt på nytt og bestått. De lokale endringene i `.data/leaderboard.json` og `.data/preferences.json` ble ikke inkludert.

### Åpne punkter
- Språkkursene (vokabular og oversettelser for alle 12 språk) er ikke gjennomgått av morsmålsbrukere.
- Hele livsflyten ende-til-ende (feil svar → hjerter → «tom for liv» → neste dag), migreringen i nettleser og selve Morse-lyden/tastetrykk (WebAudio, autospill etter første trykk) er kun enhetstestet/syntakssjekket, ikke prøvd for hånd i nettleser.
- Liv deles per spillmodus (alle kodespråk deler én pott, alle språkpar én) — tolkning som bør bekreftes; kan gjøres per spor.
- `recordModeLessonCompletion`/`recordLessonCompletion` setter `lastCompletedDate` også ved gjentak, så et gjentak bruker opp dagens «ett nytt nivå»-slott.
- Etter migrering finnes sikkerhetskopien kun i `learninghub.v1.learningPath.backup`; det er ingen UI for å gjenopprette den.
- Historie: nivå 44 og 71 er nesten-duplikater (flyttes enkelt til `HISTORY_DROPPED_LEVELS`); eldre nivåer 11/30/32/64 ble droppet.
- Utdaterte toppkommentarer i `lp-language-foundations.js` og `lp-languages-ext.js`.
- README og PRD beskriver fortsatt Learning Path som kun Language Learning (20 nivåer) og er ikke oppdatert til 5 løyper, liv og start-fra-null.
