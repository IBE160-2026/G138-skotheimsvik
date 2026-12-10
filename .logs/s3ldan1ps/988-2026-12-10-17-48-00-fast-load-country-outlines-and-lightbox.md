# Fast Load, Country Outlines, All World Countries & Click-to-Enlarge Lightbox

## 2026-12-10 kl. 17:48 — S3lDan1PS

### Oppgave
Brukeren ba om:
1. Raskere innlastingstid på nettsiden.
2. Fikse Country Guesser slik at alle land og øyer vises i samme store, tydelige størrelse (bl.a. Kiribati, Maldivene, Mauritius, Kosovo osv. som tidligere ble vist som en knøttliten prikk eller manglet), legge til alle verdens land og øystater/territorier på tvers av geografimodusene, og sortere gjettelisten slik at nærmeste gjett (i km / %) alltid ligger øverst.
3. Finne og fikse andre feil og forbedringer i de øvrige spillmodusene.
4. Gjøre alle bilder/illustrasjoner i spillmodusene klikkbare slik at de kan forstørres i fullskjerms-lightbox, samt foreslå nye ideer for Daily Drills og Learning Path.

### Plan
- Optimalisere oppstartsflyten i `src/ui/app.js`, `api/leaderboard.js`, `index.html` og `tools/serve.js` slik at første skjermbilde rendres umiddelbart uten å blokkere på trege sky-KV-kall eller store sekundære JSON-filer.
- Utvide `src/trainers/geography/countries.json`, `capitals-data.js` og `borders.js` fra 195 til 232 land og øystater/territorier (bl.a. Kosovo, Taiwan, Grønland, Puerto Rico, Færøyene, Cookøyene, Niue, Aruba, Curaçao, Sint Maarten, Bermuda, Caymanøyene, Turks- og Caicosøyene, Jomfruøyene, Falklandsøyene, Fransk Polynesia, Ny-Caledonia, Guam, Amerikansk Samoa, Nord-Marianene, Isle of Man, Jersey, Guernsey, Åland, Gibraltar, Hongkong, Macau, Vest-Sahara, St. Helena), skille `capitalAlternatives` fra `alternatives`, og legge til norske/internasjonale aliaser (som `"Island"` for Iceland).
- Skrive om omriss-normaliseringen i `tools/build-outlines.js` og CSS i `src/ui/styles.css` slik at spredte øygrupper komprimerer tomme havstrekk og 100 % av alle 232 land og øyer fyller `92×92`-rammen i `0 0 100 100` viewBox med lik visuell størrelse.
- Sortere `hints` i Country Guesser (`src/ui/round-view.js`) etter stigende distanse (`distanceKm`) / synkende nærhet (`proximity` %) med nærmeste gjett øverst (`★ Closest`).
- Bygge klikk-for-å-forstørre lightbox (`openMediaLightbox` / `makeZoomableMedia` i `src/ui/dom.js`) på tvers av alle visuelle spillmoduser (Flag Guesser, Country Guesser, Capital Guesser, People Guesser, Border Hop).
- Retting av øvrige funn på tvers av modusene (Wikipedia-disambiguering og `[object Object]`-feil i Capital Guesser, manglende `singularKey`-import i Word Rush, overlappende `Iceland`-kategori og Shuffle-knapp i ConnectionGrid, mikrostat-markører i Border Hop, og feil der gratis repetisjon i Learning Path låste dagens nye nivå).

### Resultat
- **Rask oppstart (`src/ui/app.js`, `api/leaderboard.js`, `index.html`, `tools/serve.js`, `src/core/learning-path.js`)**:
  - `boot()` kjører `setupChrome()` umiddelbart, laster `countries.json` (25 kB) først og rendrer grensesnittet direkte uten å vente på `leaderboard.syncWithServer()` eller `outlines.json`/`people.json` (som hydreres sømløst i bakgrunnen).
  - Lagt til `<link rel="modulepreload">` og `<link rel="preload" as="fetch" crossorigin>` i `index.html` samt gzip-komprimering i `tools/serve.js`.
  - `api/leaderboard.js` cacher sky-KV-lesinger i 25 sekunder og kjører sky-KV-skrivinger asynkront kun når data faktisk er endret.
  - `src/core/learning-path.js` cacher nå de sammensatte leksjonene for World History, Chess og Code & Logic (slik Language Learning allerede gjorde).
- **Alle land og øyer i lik størrelse + nærmeste gjett øverst (`tools/build-outlines.js`, `src/trainers/geography/outlines.json`, `src/trainers/geography/countries.json`, `src/trainers/geography/capitals-data.js`, `src/trainers/geography/borders.js`, `src/ui/round-view.js`, `src/ui/styles.css`)**:
  - Utvidet katalog til **232 land og øyer** med flagg, hovedsteder, hint, grenser og høyoppløselige omriss (`outlines.json` redusert fra 985 kB til 620 kB).
  - Alle 232 landomriss spenner nå nøyaktig `92.0` enheter i `0 0 100 100`-boksen; øynasjoner som Kiribati, Maldivene, Mauritius, Tuvalu, Seychellene og Marshalløyene komprimerer tomme havstrekk og fjerner bakgrunns-stroke som tidligere spiste opp små øyer.
  - Gjettelisten i Country Guesser sorteres nå med **nærmeste gjett (lavest km / høyest %) øverst** med `★ Closest`-markør.
- **Klikk for å forstørre bilder og omriss (`src/ui/dom.js`, `src/ui/round-view.js`, `src/ui/styles.css`)**:
  - Lagt til `openMediaLightbox` og `makeZoomableMedia` med tastaturstøtte (`Enter`/`Space`/`Escape`) og `🔍 Click to enlarge`-badge for Flag Guesser, Country Guesser, Capital Guesser, People Guesser og Border Hop.
- **Andre feilrettinger på tvers av spillmoduser**:
  - **Capital Guesser**: Skilt `capitalAlternatives` (f.eks. `Delhi`, `Colombo`, `La Paz`, `Cape Town`, `Washington DC`, `Prishtina`) fra land-aliaser, lagt til Wikipedia-tittel-disambiguering (slik at `Male` henter hovedstaden `Malé` og ikke biologiartikkelen, og `San Jose` henter `San José, Costa Rica`), og fikset `[object Object]`-feilen i resultatvisningen (`src/ui/views.js`).
  - **Word Rush / Word Chain**: Importert manglende `singularKey` i `src/trainers/word-rush/index.js` og koblet `capitalAlternatives` inn i hovedstadskategorien.
  - **ConnectionGrid**: Byttet ut `Iceland` med `Fiji` i `island-nations` (unngår tvetydighet mot `Nordic Countries`) og lagt til `Shuffle`-knapp i `src/ui/round-view.js`.
  - **Border Hop**: Lagt til tydelige kartmarkører (`<circle class="border-hop-map-pin">`) for mikrostater og omriss-silhuetter i Start/Destination-kortene.
  - **Learning Path**: Fikset feilen der repetisjon av et tidligere fullført nivå satte `lastCompletedDate = todayIso` og låste ute dagens nye nivå (løser åpent punkt fra 2026-12-08).
- **Verifisering**: `npm test` kjørt — **135 av 135 tester passerer**. Committet som `9324a24` og pushet til `origin/main`.

### Åpne punkter
Ingen.
