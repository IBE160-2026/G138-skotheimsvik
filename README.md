# G138 — Claudes Copilot

Gruppeprosjekt i **IBE160 Programmering med KI** ved Høgskolen i Molde, høsten 2026 (15 studiepoeng).

Repoet inneholder gruppens applikasjon og dokumentasjon av utvikling, testing og kvalitetssikring med KI.

**Live:** <https://g138-skotheimsvik.vercel.app/>

## Medlemmer

- Daniel Skotheimsvik

## Prosjekt: LearningHub

**LearningHub** er en nettside der du trener hverdagsferdigheter i korte, poengdrevne dagsrunder (`Today`) og bygger langsiktig språkkompetanse over tid (`Learning Path`). Alle daglige trenere bruker den samme kjerneløkken:

> prompt → svar → umiddelbar tilbakemelding → poeng/streak → neste

Innholdet er delt i to hovedmoduser med en egen hovedmeny (`Daily Drills` vs. `Learning Path`):

1. **Daily Drills (`Daily Drills`):** 12 daglige trenere fordelt på kategorier der alle i verden får nøyaktig samme oppgave hver dag.
2. **Learning Path (`Learning Path`):** En egen hovedmeny for langsiktige læringsmoduser (vist med samme kort-layout som Daily Drills), med gamemodusen **Language Learning**. Der velger brukeren både **hvilket språk man kan fra før («I speak»)** og **hvilket språk man vil lære («I want to learn»)** blant **12 språk** (`English`, `Norwegian`, `French`, `Spanish`, `German`, `Italian`, `Portuguese`, `Swedish`, `Danish`, `Dutch`, `Polish`, `Arabic`) gjennom **20 progressive nivåer** der neste nivå først avsløres og låses opp når du har klart nåværende nivå (`Beat Level 1 to unlock Level 2`).

| Kategori / Fane | Trenere / Moduser |
|---|---|
| **Word Rush** | Word Rush (30 s per ord, kun fornavn/artistnavn og verifiserte svar teller) |
| **Word Chain** | Word Chain (20 s per ord, kjede der neste ord starter på siste bokstav, kun fornavn/artistnavn) |
| **Timeline Sort** | Timeline Sort (plasser historiske hendelser kronologisk, tilpasset mobil og tastatur/UU) |
| **ConnectionGrid** | ConnectionGrid (grupper 16 ord i 4 skjulte kategorier på 4 liv) |
| **Math Blitz** | Math Blitz / Mental Math Sprint (hoderegning, brøk, røtter, algebra og trigonometri) |
| **Memory** | Pattern Memory, Figure Pairs |
| **Geography** | Flag Guesser, Country Guesser (Outline), Capital Guesser, Border Hop |
| **People Guesser** | People Guesser / Famous People (1134 personer med portrett og navnesladdet hint) |
| **Learning Path (egen hovedmeny)** | **Language Learning** — 12×12 språkmatrise (velg både «I speak» og «I want to learn») og 20 progressive nivåer uten spoilere |

### Du velger nivået selv

Hver trener tilbyr sine egne varianter (vanskelighetsgrader som Beginner–Expert, brettstørrelser i Memory, emner i People Guesser eller konkurransevarianten Daily) — og **hver variant er sin egen dagsoppgave** med eget forsøk og egen rekord. Du kan spille Beginner om morgenen og Expert om kvelden; det er to forskjellige oppgaver.

Innenfor én variant er oppgaven **den samme for alle i hele verden den dagen**. Det er det som gjør en poengsum verdt å ha. Oppgavene genereres deterministisk fra treneren, nivået og datoen.

**Word Rush og Word Chain** krever at svar i person-/artistkategorier (Musicians, Famous People, Athletes, Fictional Characters) alltid må matche på **fornavn eller offisielt artistnavn** — etternavn alene eller etternavnsforbokstav godtas ikke (er bokstaven `C` i Musicians, godtas f.eks. `Cher` eller `Celine Dion`, men ikke `Eric Clapton` eller `Clapton`). I tillegg sjekkes svar mot kuratert database og streng Wikipedia/Wikidata-verifisering slik at uverifiserte hverdagsord (`moped`, `brick`, `asphalt`, `ms`, `mp` osv.) avvises.

**Timeline Sort** har et responsivt og universelt utformet (UU) grensesnitt som fungerer sømløst både på mobil (vertikal tidslinje med tydelige plasseringsknapper) og med tastatur (`ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown` mellom plasseringsfeltene).

**Learning Path** skiller seg fra de raske dagsrundene ved at målet er varig læring over tid:
- Egen hovedmeny der du velger mellom **Daily Drills** og **Learning Path**, og inne i Learning Path vises **Language Learning** som et gamemode-kort på samme måte som i Daily Drills.
- **Velg både kildespråk («I speak») og målspråk («I want to learn»)** blant **12 språk** (`en`, `no`, `fr`, `es`, `de`, `it`, `pt`, `sv`, `da`, `nl`, `pl`, `ar`) — dersom du f.eks. snakker fransk og vil lære engelsk, vises alle oppgaveinstruksjoner, oversettelser og forklaringer på fransk.
- **20 progressive nivåer per språk uten spoilere:** Fremtidige låste nivåer avsløres ikke på forhånd — du ser kun fullførte nivåer, ditt nåværende aktive nivå, og neste låste nivå (`Level 2 · ??? — Beat Level 1 to unlock Level 2`).
- Én ny nivårunde per dag per språk (ubegrenset i Admin Mode, og allerede fullførte nivåer kan øves på fritt når som helst), **uendelig tid** og **5 hjerter (liv)**.
- Fire interaktive oppgavetyper inspirert av Duolingo: setningsbygging med ordbank (`word-bank`), flervalg (`multiple-choice`), fyll inn manglende ord (`fill-blank`) og ordpar-matching (`match-pairs`).

### Rundene slutter på tre måter

| Modus | Slutter når | Brukes av |
|---|---|---|
| **Timed** | Tiden går ut | Word Rush (30 s per ord, nullstilles ved treff), Word Chain (20 s per ord), Math Blitz |
| **Lives** | Du er tom for liv | Geografi-trenerne (3 liv), Border Hop (3 liv), Timeline Sort (3 liv), ConnectionGrid (4 liv), People Guesser (3 liv), Pattern Memory (1 liv), Learning Path (5 hjerter) |
| **Completion** | Brettet er tomt | Figure Pairs |

Figure Pairs scorer **feil**, ikke riktige — der er lavest best. People Guesser gir deg 15 personer per dag: gjetter du feil, får du se navnet før du går videre. I Geografi og People Guesser får du i fritekst-modus en live **autocomplete-liste** (skriv f.eks. `AL` for å se `Albania`, `Algeria`) og **autokorrektur** som retter små tastefeil til nærmeste gyldige svar ved innsending.

### GitHub-innlogging og sanntids Leaderboards på tvers av enheter

Spillere logger inn med GitHub OAuth (`src/core/auth.js`, `/api/github-auth`). Rundene synkroniseres automatisk til skybasert **Daily** og **All-Time Leaderboards** (`src/core/leaderboard.js`, `/api/leaderboard`). Leaderboardet støtter sanntidsoppdatering på tvers av alle brukere og enheter med automatisk bakgrunnssynkronisering hvert 12. sekund, synkronisering ved fanebytte, manuell `↻ Sync Now`-knapp og automatisk etterfylling av tidligere spilte lokale runder.

### Å starte en runde forbruker forsøket

Forsøket brukes opp i det du starter, ikke når du er ferdig. Går du ut underveis, blir runden registrert med det du hadde klart så langt. Bytter du nivå midt i en runde, avsluttes den du forlot på samme måte. Det finnes ingen gratis omstart og ingen måte å kikke på dagens oppgave og trekke seg.

### Practice mode

Ved siden av dagsoppgavene ligger en **practice mode**: ubegrenset, uten poeng og fullt konfigurerbar. Det er her filtrene bor — slå av alt unntatt algebra, velg bare Afrika, velg 6×6-brett. Practice-runder vises med full statistikk, men **lagres aldri** og påvirker aldri en rekord. En konfigurerbar runde er ikke sammenlignbar med noen andres.

### Arkiv

Alle tidligere dagers oppgaver ligger i **arkivet** og teller likt med dagens. Det betyr at en sensor alltid har noe å spille, selv om dagens forsøk er brukt opp. Arkivet går tilbake til 1. oktober 2026.

### Etter runden

Du ser antall riktige, nøyaktighet, hastighet og streak — og hvordan du gjorde det mot **forrige forsøk** og **din beste noensinne** på akkurat det nivået. Din virkelige motstander er deg selv i går.

> **Merk om dagsgrensen:** den lagres i nettleseren, ikke på en server. Den kan omgås ved å tømme lagring eller bruke privat vindu, og en sideoppdatering midt i en runde unnslipper også forbruksregelen. Det er et bevisst valg i v1 — grensen skal bygge vane, ikke håndheve noe. Reell håndheving krever innlogging og server, som ligger i fase 2.

Full beskrivelse av konsept, omfang og suksesskriterier ligger i [product-brief.md](product-brief.md), og kravene i [docs/PRD.md](docs/PRD.md).

### Hvorfor vi byttet idé

Prosjektet startet som **GameHub**, en tjeneste for å oppdage spill og velge hva man skulle spille. Vi gikk bort fra den idéen 5. oktober 2026 av to grunner.

**Avhengighet av eksterne tjenester.** Alt innhold måtte hentes fra et eksternt spill-API, og flere av de planlagte funksjonene krevde ytterligere betalte eller nøkkelbeskyttede tjenester. Det bryter med prinsippet om «no strings attached» og ville gjort at sensor ikke kunne kjøre applikasjonen uten våre egne API-nøkler.

**Kjernefunksjonen lot seg ikke bygge.** GameHub skulle anbefale hva du burde spille ut fra hvor mye du hadde spilt noe og når du sist spilte det. De dataene ligger inne hos hver enkelt plattform. Å hente spilletid ut av Steam, Epic, Xbox og PlayStation ville krevd en egen integrasjon mot hver av dem — og for et spill som Minecraft, som kjører gjennom flere ulike launchere uten én autoritativ kilde for spilletid, var det i praksis umulig. Uten pålitelig spilletid ville anbefalingene blitt gjetning.

LearningHub gir like mye egen logikk å utvikle og teste — spørsmålsgeneratorer, tidtaking, poengberegning og progresjonsanalyse — med innhold vi eier selv og data applikasjonen produserer selv.

## Kjøre prosjektet

Du trenger [Node.js](https://nodejs.org/) 18 eller nyere. Ingen andre avhengigheter, ingen API-nøkler, og ingen byggesteg.

```bash
git clone https://github.com/IBE160-2026/G138-skotheimsvik.git
cd G138-skotheimsvik
npm run serve
```

Åpne så `http://localhost:8080`.

> Applikasjonen må serveres over HTTP fordi nettleseren blokkerer ES-moduler og `fetch` av innholdsfilene over `file://`. Serveren i `tools/serve.js` bruker kun Node sitt standardbibliotek.

### Kjøre testene

```bash
npm test
```

104 tester kjører med Node sin innebygde test runner (`node --test`) — ingen testrammeverk å installere. Hver test er navngitt etter kravet og brukerhistorien den verifiserer, for eksempel `each level adds exactly one tile (FR-117, S15)`. Testmatrisen i `tests/matrix.test.js` spiller alle 43 trener- og variantkombinasjoner til en naturlig slutt.

## Publisering

Appen publiseres med **Vercel**, som er den eneste publiseringsløsningen emnet støtter. Hver endring som kommer inn i `main` publiseres automatisk, og hver pull request får sin egen forhåndsvisning.

Oppsettet ligger i [vercel.json](vercel.json):

| Innstilling | Verdi | Hvorfor |
|---|---|---|
| Framework Preset | `Other` (`framework: null`) | Dette er en ren statisk side, ikke Vite eller Next.js |
| Install Command | tom | Prosjektet har null avhengigheter — ingenting å installere |
| Build Command | tom | Ingen byggesteg; det er et krav i NFR-13 |
| Output Directory | `.` | `index.html` ligger i rota |

`vercel.json` setter også sikkerhetsheadere: `Content-Security-Policy`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` og `Strict-Transport-Security`.

**Ingen miljøvariabler og ingen hemmeligheter.** Appen har ingen backend, ingen API-nøkler og ingen database. Feltet *Environment Variables* i Vercel skal stå tomt.

## Repostruktur

```
index.html              Inngangsside
api/                    Vercel Serverless Functions (GitHub OAuth og sanntids Leaderboard-API)
docs/                   Dokumentasjon og PRD
  PRD.md                Product Requirements Document (v5.0)
src/core/               Drill Engine & Learning Path — ren logikk, ingen DOM
  rng.js                Deterministisk tilfeldighet (mulberry32 + FNV-1a)
  clock.js              Injiserbar klokke og lokale datoer
  variants.js           Nivåer, brettstørrelser og emner — aksen en trener deler oppgavene sine langs
  answer.js             Svarsjekking, normalisering og fornavn-/artistnavnsregler
  scoring.js            Poeng, nøyaktighet, streaks og score-retning
  round.js              Rundeløkke med timed-, lives- og completion-modus
  progress.js           Forsøk, rekorder per nivå og sammenligning
  storage.js            localStorage med feilhåndtering
  result-codec.js       Kompakt lagringsformat for resultater
  weak-areas.js         Analyse av svake temaer
  archive.js            Arkiv over tidligere dager
  registry.js           Registreringskontrakt for kategorier og trenere
  auth.js               GitHub OAuth-innlogging og sesjonslagring
  leaderboard.js        Sanntids Daily og All-Time Leaderboards på tvers av enheter
  learning-path-data.js Pensumdata for 12 språk og 20 progressive nivåer
  learning-path.js      Duolingo-inspirert språk-læringssti (12×12 språkmatrise, 20 nivåer)
src/trainers/           En mappe per kategori
  index.js              Eneste sted som kjenner hele katalogen (12 trenere)
  word-rush/            Word Rush (ordjakt med fornavn-regel og streng online-verifisering)
  word-chain/           Word Chain (ordkjede der neste ord starter på siste bokstav)
  timeline/             Timeline Sort (kronologisk plassering, mobil- og UU-tilpasset)
  connections/          ConnectionGrid (grupper 16 ord i 4 kategorier)
  math/                 Math Blitz / Mental Math Sprint
  memory/               Pattern Memory og Figure Pairs
  geography/            Delt innhold, geo-matematikk, Flag, Country, Capital og Border Hop
  people/               People Guesser / Famous People, personlista og portrettene
src/ui/                 DOM, visninger, rundevisning og stilark
tests/                  Testsuite (engine, matrix og trainers)
tools/build-outlines.js Forfatterverktøy: TopoJSON → SVG-omriss
tools/build-people.js   Forfatterverktøy: personlista fra Wikidata og Wikipedia
tools/build-people-images.js  Forfatterverktøy: fritt lisensierte portretter
tools/serve.js          Lokal utviklingsserver (inkl. lokal emulering av /api/leaderboard)
vercel.json             Publiseringsoppsett
```

Skillet mellom `src/core/` og `src/ui/` er bevisst: all logikk som er verdt å teste ligger i `core` og kan kjøres uten DOM (NFR-15). `src/core/` importerer aldri en trener — bare motsatt vei.

## Status

| Fase | Status |
|---|---|
| Product brief | Ferdig (Final v6) — [product-brief.md](product-brief.md) |
| PRD | Ferdig (Final v5.0) — [docs/PRD.md](docs/PRD.md) |
| Arkitektur | Avklart i koden — se §9-beslutningene nedenfor |
| Epics og stories | Definert i PRD (E-1 til E-13) |
| Implementasjon | Implementert — motor, 12 daglige trenere, egen **Learning Path**-hovedmeny med **Language Learning** (12 språk × 20 progressive nivåer), GitHub OAuth, sanntids multi-enhets leaderboards, arkiv, practice mode, progresjon og UI |
| Publisering | Publisert — <https://g138-skotheimsvik.vercel.app/> |

PRD-en inneholder funksjonelle og ikke-funksjonelle krav, epics og brukerhistorier med akseptansekriterier, samt en sporbarhetsmatrise mot suksesskriteriene i briefen.

### Arkitekturvalg (PRD §9)

| # | Spørsmål | Valg |
|---|---|---|
| 1 | Vanilla JS eller rammeverk? | Vanilla JS med ES-moduler — ingen avhengigheter |
| 2 | Testrunner? | Node sin innebygde `node --test`, kjører i Node uten DOM |
| 3 | Modulformat og bundler? | Native ES-moduler, ingen bundler, ingen byggesteg |
| 4 | Seeded PRNG? | mulberry32, seedet med FNV-1a-hash av `trenerId:nivå:dato` |
| 5 | Nivåer | Spilleren velger selv; hvert nivå er en egen dagsoppgave |
| 6 | Tidligste arkivdato | 2026-10-01 |
| 7 | Deteksjon av datoskifte | Intervall hvert 30. sekund pluss `visibilitychange` |
| 8 | Brettstørrelse i Hukommelse | Valgt av spilleren og fast gjennom runden. Starter på 2 ruter, og mønsteret kan dekke maks 67 % av brettet — tallene er hentet fra **Corsi block-tapping-testen**, som bruker ni ruter, starter på to og rapporterer et snittspenn på fem til seks |
| 9 | Grafer | Håndskrevet SVG, ingen tredjepartsbibliotek |
| 10 | Registreringskontrakt for trenere | Kategori, rundemodus, variantakse, score-retning, temaer, generator og renderer — se `src/core/registry.js` |
| 11 | Lisens for geografiinnhold og flagg | Land og hovedsteder er faktaopplysninger vi har skrevet selv. Flagg rendres som PNG fra `flagcdn.com` via ISO-2-koden (med Unicode-fallback) slik at de vises riktig på Windows/PC. Omriss kommer fra Natural Earth (50m/10m), som er public domain |
| 12 | Endelig produktnavn | **LearningHub** |

### Om kartdataene og portrettene

Landomrissene i Outline Guesser er avledet fra **Natural Earth** (50m og 10m), som er public domain, konvertert til høyoppløselige SVG-baner av `tools/build-outlines.js` og committet til repoet. **Alle 195 land** har autentiske omriss i `src/trainers/geography/outlines.json`.

Portrettene i Famous People dekker **alle 1134 personer (100 %)**. De 400 mest kjente er bundlet lokalt som WebP i `src/trainers/people/portraits/` via `tools/build-people-images.js`, som **bare laster ned bilder med lisens som tillater gjenbruk** — public domain, CC0, CC BY, CC BY-SA, OGL. De resterende 734 personene har verifisert Wikimedia Commons `pageimage` i `people.json` og lastes via `Special:FilePath` med et deterministisk SVG-monogram som nettverks-fallback. Fotograf, lisens og kilde vises ved siden av bildet.

Selve personlista bygges av `tools/build-people.js`. 134 av hintene er håndskrevne og ligger i `people.curated.json` — de har alltid forrang. De øvrige 1000 er generert: Wikidata rangerer folk etter hvor mange Wikipedia-utgaver som har en artikkel om dem, som er et rimelig mål på hvor kjent noen er og som ikke favoriserer étt lands presse. Ingressen fra Wikipedia blir hintet etter at alle former av navnet er sladdet bort. Kategorien avgjøres av hvordan artikkelen beskriver personen, ikke av yrkeskoden som fant dem — Wikidata har Shakespeare som skuespiller og Nietzsche som komponist, som er riktig, men ikke der en spiller ville lett etter dem.

Begge verktøyene kjøres for hånd. Applikasjonen leser aldri TopoJSON og gjør aldri et nettverkskall til Wikimedia — alt innhold serveres fra vårt eget opphav.

## KI i utviklingsprosessen

Prosjektet planlegges med BMAD-metodikken (product brief → PRD → arkitektur → epics og stories) og implementeres med KI-assistanse. Planleggingsdokumentene i `docs/` viser sporbarheten fra idé til kode, og arbeidsøktene er dokumentert i `.logs/`.
