# Refleksjonsrapport — LearningHub (G138)

**Emne:** IBE160 Programmering med KI, Høgskolen i Molde (15 studiepoeng)  
**Student:** Daniel Skotheimsvik (Gruppe G138 — *Claudes Copilot*)  
**Applikasjon:** LearningHub (<https://g138-skotheimsvik.vercel.app/>)  
**Dokumentvekt:** Del 2 av sluttmappe (30 %)  
**Dato:** Høst 2026  

---

## Sammendrag

Denne refleksjonsrapporten drøfter arbeidet med å utvikle **LearningHub** gjennom hele livssyklusen — fra den forkastede førstidéen *GameHub*, via strukturert kravspesifikasjon og arkitekturdesign etter **BMAD-metodikken** (*Breakthrough Method for Agile AI-Driven Development*), til en ferdig publisert webapplikasjon med 12 daglige ferdighetstrenere, sanntids multi-enhets leaderboards, GitHub OAuth-innlogging, en Duolingo-inspirert **Learning Path** for langsiktig språklæring (norsk og engelsk), og en automatisert testsuite uten eksterne runtime-avhengigheter.

Rapporten er strukturert etter de tre vurderingspilarene i emnet, etterfulgt av en personlig refleksjon over eget læringsutbytte:
1. **Beskrivelse av utviklingsprosessen, utfordringer og løsninger** (§1–§3)
2. **Kritisk vurdering av hvordan KI påvirket sluttresultatet** (§4)
3. **Argumentasjon for etiske og teknologiske implikasjoner** (§5)
4. **Personlig læringsutbytte: Prompting, GitHub og produktutvikling** (§6)

---

## 1. Utviklingsprosessen: Fra idé og pivot til ferdig applikasjon

### 1.1 Pivoten fra GameHub til LearningHub

Prosjektet startet under arbeidstittelen **GameHub** — en plattform som skulle hjelpe spillere å oppdage nye spill og anbefale hva man burde spille basert på egen spillhistorikk og spilletid. Allerede i den tidlige analysefasen (dokumenterte tilbakemeldinger i `docs/feedback/2026-10-06-tilbakemelding-gamehub-forkastet.md`) avdekket vi to fundamentale svakheter i konseptet:

1. **Total avhengighet av tredjeparts-API-er og lukkede plattformdata:** For at GameHub skulle levere reell verdi utover en statisk katalog, måtte applikasjonen hente spilletid fra Steam, Epic Games, PlayStation, Xbox og frittstående launchere (som Minecraft). Disse plattformene eksponerer enten ikke slike data offentlig, eller krever personlige API-nøkler og OAuth-avtaler som gjør det umulig for en sensor å klone og teste applikasjonen uten eksterne hemmeligheter.
2. **For lite egenutviklet domene- og algoritmelogikk:** En ren fremviser av eksterne API-data ville redusert applikasjonen til et tynt UI-skall rundt andres databaser.

Den 5. oktober 2026 gjennomførte vi derfor en fullstendig pivot til **LearningHub**: en nettleserbasert trenings- og læringsplattform der all kjernefunksjonalitet — deterministiske oppgavegeneratorer, matematisk og geografisk distanseberegning, svarvalidering, tidtaking, livshåndtering og progresjonsanalyse — eies og utføres 100 % av vår egen kode.

### 1.2 Arbeidsmetodikk: BMAD og dokumentdrevet KI-utvikling

For å unngå «vibe-coding» (ustrukturert prompting der KI genererer sprikende kode uten helhetlig arkitektur), fulgte vi **BMAD-arbeidsflyten** med tydelig rollefordeling og sporbarhet mellom dokumentasjon, kode og tester:

```mermaid
flowchart LR
    A[Product Brief v1–v6<br/>BMAD Analyst] --> B[PRD v1–v5.0<br/>BMAD Product Manager]
    B --> C[Modulær Arkitektur<br/>src/core vs src/trainers vs src/ui]
    C --> D[Epics E-1..E-13 &<br/>User Stories US-1.1..US-13.4]
    D --> E[Implementasjon &<br/>100+ automatiserte tester]
    E --> F[Sesjonslogger i .logs/<br/>& kontinuerlig revisjon]
```

- **Product Brief (`product-brief.md`):** Etablerte produktvisjonen, målgruppen og kjerneløkken (*prompt → svar → umiddelbar tilbakemelding → poeng/streak → neste*).
- **Product Requirements Document (`docs/PRD.md`):** Brøt visjonen ned i nummererte funksjonelle krav (`FR-1` til `FR-193`), ikke-funksjonelle krav (`NFR-1` til `NFR-23`), målbare suksesskriterier (`S1` til `S25`), og Epics (`E-1` til `E-13`) med tilhørende brukerhistorier i *Given/When/Then*-format.
- **Streng lagdeling i kodebasen:**
  - `src/core/`: Ren domene- og motorlogikk (**Drill Engine**, PRNG, klokke, svarsjekk, scoring, runde-tilstandsmaskin, progresjon, leaderboard-synkronisering og `learning-path.js`). Ingen filer i `src/core/` har lov til å importere fra `src/trainers/` eller røre DOM-en (`NFR-07`, `NFR-15`).
  - `src/trainers/`: 12 uavhengige trenere som registrerer seg via en felles kontrakt i `src/core/registry.js`.
  - `src/ui/`: Visningslag, SVG-grafer, tastatur-/touch-interaksjon og responsiv styling.
- **Sesjonslogging (`.logs/`):** Hver eneste arbeidsøkt ble loggført med oppgave, plan, resultat og åpne punkter i `.logs/s3ldan1ps/`, slik at kontekst aldri gikk tapt mellom KI-sesjoner.

---

## 2. Iterative arkitekturvalg underveis

Utviklingen gikk gjennom seks tydelige modningsfaser (dokumentert i `product-brief.md` §14 og `docs/PRD.md` §10):

1. **Fra statiske vanskelighetsgrader til uavhengige daglige varianter (v4 → v5):**  
   I en tidlig versjon bestemte ukedagen vanskelighetsgraden for alle spillere. Brukertesting viste at dette føltes umyndiggjørende for både nybegynnere og eksperter. Vi snudde derfor modellen: spilleren velger fritt mellom *Beginner*, *Intermediate*, *Advanced* og *Expert*, men **hver variant er en selvstendig dagsoppgave med egen deterministisk seed, eget forsøk og egen rekord**. Dermed bevarte vi 100 % rettferdig sammenlignbarhet på leaderboardet uten å ta valgfriheten fra brukeren.
2. **Tre rundemoduser og to poengretninger (`timed`, `lives`, `completion`):**  
   Ved å utvide **Drill Engine** til å støtte både runder på tid (*Word Rush*, *Word Chain*, *Math Blitz*), runder på liv (*Geography*, *People Guesser*, *Timeline Sort*, *ConnectionGrid*, *Pattern Memory*) og fullføringsrunder der *færrest* feil vinner (`scoreDirection: 'lower'` i *Figure Pairs*), beviste vi at motorabstraksjonen tålte svært ulike spillmekanikker uten spesialtilpasning i kjernen.
3. **Skillet mellom *Daily Drills* (hurtighet og konkurranse) og *Learning Path* (læring over tid):**  
   Etter hvert som katalogen av daglige trenere vokste til 12 moduser, så vi at raske konkurranserunder ikke dekker behovet for rolig, kumulativ kunnskapsbygging. Vi innførte derfor en egen toppfane — **Learning Path** — inspirert av Duolingo. Her kan brukeren velge mellom **Norsk** og **Engelsk**, bytte språk når som helst uten å miste progresjon, og gjennomføre én leksjon per dag per språk med **uendelig tid (`∞ Time`)** og **5 hjerter (`❤️`)**.

---

## 3. Konkrete tekniske utfordringer og hvordan vi løste dem

Under utviklingen møtte vi flere sammensatte tekniske problemer der standardløsningene fra KI-modellen ikke strakk til. Tabellen og delkapitlene under oppsummerer de viktigste utfordringene og løsningene våre:

| Utfordring | Rotårsak | Vår løsning |
|---|---|---|
| **1. Flagg vistes som bokstavkoder (`NO`, `FR`) på Windows** | Windows inkluderer ikke flagg-emojier i standard systemfonter for Unicode Regional Indicator-symboler. | Hybrid løsning med PNG-flagg fra `flagcdn.com` basert på ISO-2-kode kombinert med offline SVG/Unicode-fallback. |
| **2. Manglende øystater og mikrostat-omriss i Country Guesser** | Natural Earth 110m/50m utelater 29 små suverene stater (f.eks. Malta, Singapore, Vatikanstaten). | Bygde `tools/build-outlines.js` som kombinerer Natural Earth 50m og 10m TopoJSON til normaliserte SVG-stier for alle 195 stater under 400 kB. |
| **3. Svarlekkasjer og skjev kategorisering i Famous People (1134 personer)** | Wikipedia-ingresser inneholdt ordspill på etternavn («lightning-bolt pose» for Usain Bolt), nestede lydskrift-parenteser og misvisende Wikidata-yrker (Nietzsche som «komponist»). | Skrev egendefinert parser i `tools/build-people.js` med stammebasert navnesladding, stabel-basert parentesfjerning og tekstdrevet kategorisering + 134 håndskrevne gullstandard-kort. |
| **4. Word Rush og Word Chain godtok etternavn og tilfeldige substantiver (`moped`, `brick`, `ms`)** | KI-generert hjelpefunksjon splittet personnavn i alle enkeltord (slik at *Eric Clapton* ble gyldig på `C`) og brukte løse iTunes/Wikipedia-søk som ga treff på nesten alle substantiver som band-/sangnavn. | Strammet inn `answer.js` og `word-rush/index.js`: kun fornavn/artistnavn teller for startbokstav; iTunes/løse søk fjernet; blokkliste + streng Wikipedia REST Summary / Wikidata-verifisering med ordgrense-regex. |
| **5. Leaderboard oppdaterte seg kun på siste enhet** | Sky-KV-tjenesten (`keyvalue.immanuel.co`) feilet stille når `base64url`-strenger inneholdt `-` eller `_` i URL-stien, og klienten manglet sanntids-polling og reaktiv UI-oppdatering. | Byttet til ren heksadesimal koding (`encodeSafeHex`), `cache: 'no-store'`, parallell chunk-innlasting, automatisk etterfylling av lokal historikk og 12-sekunders bakgrunnssynkronisering. |
| **6. Timeline Sort var uegnet på mobil og for tastaturbrukere (UU)** | Horisontal tidslinje med små klikkflater skapte horisontal scrolling på mobil og manglet tastaturnavigasjon og skjermleser-kontekst. | Byttet til semantiske `<button>`-plasseringsfelt med beskrivende `aria-label`, piltastnavigasjon (`ArrowLeft`/`Right`/`Up`/`Down`) og vertikal tidslinjelayout på skjermer `≤ 768 px`. |

### 3.1 Dypdykk: Valideringsutfordringen i Word Rush og Word Chain

I **Word Rush** og **Word Chain** oppdaget vi under testing at dersom kategorien var *Musicians* og dagens bokstav var `C`, kunne spilleren skrive `Eric Clapton` (eller bare `Clapton`) og få poeng. Enda verre var at nesten hvilke som helst engelske eller norske ord — som `moped`, `brick`, `asphalt`, `ms` eller `mp` — ble godkjent i musikkategorien.

Da vi undersøkte koden KI-en opprinnelig hadde foreslått, fant vi to klassiske svakheter:
1. Funksjonen `buildPersonEntry(fullName)` splittet automatisk alle personnavn på mellomrom og la hvert enkeltord (inkludert etternavn og mellomnavn) inn i `aliases`-listen. Dermed matchet `matchWordRushEntry` på etternavnets forbokstav.
2. Online-fallbacken `verifyWordRushCandidateOnline` gjorde et åpent søk mot iTunes Search API (`entity=musicArtist`) og Wikipedia-søkeendepunktet. Fordi det finnes obskure indie-utgivelser eller artikler som inneholder ord som «Moped», «Brick» eller forkortelsen «MS», returnerte API-et treff, og koden godkjente ordet som en verifisert musiker.

**Løsningen vår** var todelt:
- Vi endret `buildPersonEntry` i `src/core/answer.js` og `matchWordRushEntry` i `src/trainers/word-rush/index.js` slik at kun **fornavnet eller det fulle artistnavnet** bestemmer startbokstaven. Etternavn alene avvises, og alle aliaser i samme oppføring må begynne på samme bokstav som hovednavnet.
- Vi fjernet det åpne iTunes- og Wikipedia-fritekstsøket fullstendig. I stedet krever `verifyWordRushCandidateOnline` nå et **eksakt titteloppslag** mot Wikipedia REST Summary API (`/api/rest_v1/page/summary/{title}`) og Wikidata (`wbgetentities`), der både artikkelens tittel (etter fjerning av disambigueringsparentes) må matche spillerens svar eksakt, og den offisielle Wikidata-beskrivelsen må inneholde et sertifisert yrkesord (f.eks. `\b(singer|musician|rapper|composer|band|songwriter)\b`) med hele ordgrenser (`\b`). I tillegg la vi inn en eksplisitt blokkliste for vanlige substantiver og forkortelser og økte lagringsversjonen til `learninghub.v3.learnedWords` for å rense ut tidligere feilaktig mellomlagrede ord.

### 3.2 Dypdykk: Sanntids Leaderboard-synkronisering på tvers av enheter

Et annet kritisk funn under flerbrukertesting var at leaderboardet kun så ut til å oppdatere seg for den siste enheten som ble lagt til, mens andre enheter ikke så hverandres oppdaterte poengsummer i sanntid.

Rotårsaksanalysen avdekket tre samvirkende feil:
1. **URL-encoding i sky-lagringen (`api/leaderboard.js`):** Backend-funksjonen lagret leaderboard-data i biter (chunks) over `keyvalue.immanuel.co` kodet med `base64url`. Enkelte `base64url`-tegn (`-` og `_`) eller mellomlagrede HTTP-svar førte til at enkelte chunks feilet ved skriving eller returnerte utdaterte verdier. Vi skrev om lagringslaget til å bruke ren småbokstav-heksadesimal koding (`Buffer.from(text, 'utf8').toString('hex')`), som er 100 % URL-sikker i alle sti-segmenter, og la på `cache: 'no-store'` samt parallell `Promise.all`-lesing.
2. **Manglende tilbakefylling av lokal fremgang:** Dersom en spiller hadde spilt runder før nettverkssynkroniseringen var ferdig eller på en enhet der kun `localStorage` ble oppdatert, ble ikke disse rundene pushet opp ved neste innlogging. Vi implementerte `backfillLocalProgressToLeaderboard()`, som automatisk synkroniserer alle fullførte daglige runder fra lokal progresjon til sky-leaderboardet.
3. **Manglende reaktivitet i UI (`src/core/leaderboard.js` og `src/ui/app.js`):** Klienten hentet kun leaderboardet én gang ved oppstart. Vi innførte et reaktivt observer-mønster (`leaderboardStore.subscribe(...)`), automatisk bakgrunns-polling hvert 12. sekund, umiddelbar synkronisering ved `visibilitychange` og `window.focus`, samt en synlig `Live Sync`-indikator og `↻ Sync Now`-knapp i UI-et.

---

## 4. Kritisk vurdering av hvordan KI påvirket sluttresultatet

Gjennom prosjektet har vi brukt store språkmodeller (Claude og GitHub Copilot) som sparringspartner i BMAD-rollene (*Analyst*, *Product Manager*, *Architect*, *Developer* og *QA*). Erfaringene våre viser at KI er en kraftig akselerator, men at **ukritisk bruk fører til subtile logikkfeil som kun fanges opp gjennom domenekunnskap, manuell utforskning og automatiserte tester**.

### 4.1 Hvor KI ga høy verdi (Styrker)

1. **Strukturert kravspesifikasjon og sporbarhet:**  
   KI var svært effektiv til å holde konsistens mellom `product-brief.md`, `docs/PRD.md` og testnavnene i `tests/`. Når vi definerte en ny trener eller endret en regel (som forpliktelsesregelen ved rundestart i `FR-10`), kunne KI raskt oppdatere sporbarhetsmatrisen og generere tilhørende enhetstester.
2. **Matematiske og algoritmiske byggeklosser:**  
   Implementasjonen av FNV-1a-hashing og `mulberry32` PRNG (`src/core/rng.js`), Haversine-formelen og 8-punkts kompassberegning (`src/trainers/geography/geo.js`), samt bredde-først-søk (BFS) over landegrensegrafen i *Border Hop* (`src/trainers/geography/borders.js`) ble generert raskt og presist fordi problemene er veldefinerte i litteraturen.
3. **Utforming av læringsinnhold og UI-komponenter:**  
   Da vi bygde **Learning Path** (`src/core/learning-path.js`), hjalp KI oss med å strukturere et komplett tospråklig pensum (norsk og engelsk) med progresjon gjennom fire ulike oppgavetyper (`word-bank`, `multiple-choice`, `fill-blank`, `match-pairs`), grammatikktips og ordforrådsbank på svært kort tid.

### 4.2 Hvor KI sviktet eller skapte problemer (Svakheter og fallgruver)

1. **Overgeneralisering i heuristikker (Word Rush-eksempelet):**  
   KI-modeller har en tendens til å skrive «hjelpsomme» og tilgivende regler (som å godta etternavn i `buildPersonEntry` eller bruke brede fritekstsøk som fallback). I et spill der *hele poenget* er en streng forbokstavregel, ødela denne velmente tilgivelsen selve spillmekanikken. Menneskelig kvalitetskontroll under faktisk spilling var avgjørende for å oppdage at `Eric Clapton` og `moped` gikk gjennom.
2. **Naiv tekstprosessering på virkelige data (Wikipedia-ingresser):**  
   KI-ens første utkast til navnesladding i *Famous People* antok at et regulært uttrykk for personens navn og et simpelt `/\([^)]*\)/g` for parenteser var nok. I møte med 1000 ekte Wikipedia-artikler feilet dette på nestede parenteser (IPA-lydskrift inne i fødselsdato-parenteser), bøyde navneformer og ordspill («lightning-bolt pose»). Vi måtte selv analysere de konkrete feilene i datasettet og skrive en stabel-basert parser og streng kvalitetsfiltrering.
3. **Manglende forståelse for plattform- og nettverkskanttilfeller:**  
   KI-en forutså verken at Windows mangler flagg-emojier i standardfonter, eller at tredjeparts KV-endepunkter kan oppføre seg uforutsigbart med bestemte URL-tegn og mellomlagring. Dette krevde systematisk feilsøking i nettleserens nettverkspanel og målrettet omskriving.
4. **Dokumentasjonsdrift ved raske iterasjoner:**  
   Som påpekt i faglærerens tilbakemelding på PRD (`docs/tilbakemelding-prd.md`), oppstod det dupliserte krav-ID-er (`FR-140..147`), manglende tabell-linjeskift og avvik mellom antall trenere i koden og i dokumentasjonen når mange funksjoner ble lagt til raskt. Vi løste dette ved å gjøre en fullstendig revisjon av både `product-brief.md`, `docs/PRD.md` og `README.md` opp mot den faktiske koden.

---

## 5. Etiske og teknologiske implikasjoner

Utviklingen av LearningHub reiser flere viktige etiske, juridiske og teknologiske problemstillinger knyttet til moderne programvareutvikling med KI.

### 5.1 Opphavsrett, åpne data og lisensiering (`NFR-10`, `NFR-22`, `NFR-23`)

Et sentralt etisk krav i prosjektet var at vi ikke skulle skrape eller distribuere opphavsrettsbeskyttet innhold uten gyldig lisens og korrekt kreditering:
- **Kartdata:** Alle landomriss i `src/trainers/geography/outlines.json` er generert fra **Natural Earth** (50m og 10m), som er i det offentlige domene (*Public Domain*).
- **Portretter og biografiske ledetråder:** I *People Guesser* bruker vi kun bilder fra Wikimedia Commons med eksplisitt fri lisens (`Public Domain`, `CC0`, `CC BY` eller `CC BY-SA`). Skriptet `tools/build-people-images.js` sjekker lisensmetadata maskinelt og avviser bilder med ufrie eller upraktiske lisenser (vi ekskluderte f.eks. et bilde av *Hafiz* under GFDL fordi GFDL krever at hele lisensteksten følger med distribusjonen). Hvert eneste portrett viser fotografens navn og lisens direkte i brukergrensesnittet, og ledetråder fra Wikipedia er merket med `CC BY-SA 4.0`.

### 5.2 Personvern, dataminimering og sikkerhet (`NFR-14`)

LearningHub følger prinsippet om **dataminimering** (GDPR art. 5):
- All treningshistorikk, statistikk og språklæringsprogresjon lagres lokalt i brukerens egen nettleser (`localStorage`) og kan når som helst slettes med én knapp under *Progress* (`FR-101`).
- Ved innlogging med **GitHub OAuth** (`/api/github-auth`) ber vi kun om minimalt offentlig profilomfang (`read:user` — brukernavn, visningsnavn og offentlig avatar-URL) for å vise spilleren på leaderboardet. Vi lagrer verken e-postadresser, passord eller sensitive tilgangstokens i databasen.
- Applikasjonen sender strenge sikkerhetsheadere via `vercel.json` (`Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` og `Strict-Transport-Security`), og unngår usikker DOM-manipulasjon ved å bygge grensesnittet med trygge DOM-hjelpere (`el()` i `src/ui/dom.js`).

### 5.3 Universell utforming (UU) og digital inkludering (`NFR-05`, `S10`)

En læringsplattform må være tilgjengelig for alle, uavhengig av funksjonsevne eller enhet:
- **Tastaturnavigasjon:** Alle 12 trenere og **Learning Path** kan betjenes fullt ut med tastatur. Rutenettene i *Pattern Memory* og *Figure Pairs* samt plasseringsfeltene i **Timeline Sort** støtter piltastnavigasjon (`ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowDown`, `Home`, `End`) og tydelig `:focus-visible`-markering.
- **Skjermleserstøtte og fargeuavhengighet:** Dynamiske endringer i poeng, liv og tilbakemeldinger annonseres via `aria-live="polite"`. Riktig/galt-tilbakemeldinger bruker alltid tekst og ikoner (`✓`, `✗`, hjerte-symboler og avstandspiler) i tillegg til farge, slik at fargeblinde brukere aldri mister informasjon.
- **Mobilvennlighet:** Da vi så at en horisontal tidslinje i *Timeline Sort* ble trang og uoversiktlig på mobilskjermer, bygde vi en responsiv vertikal tidslinjelayout for skjermer `≤ 768 px` med store, berøringsvennlige knapper (`min-height: 40px`).

### 5.4 Teknologisk bærekraft og null-avhengighetsarkitektur (`NFR-01`, `NFR-02`)

Moderne webapplikasjoner trekker ofte inn hundrevis av megabyte med `node_modules` og tunge rammeverk som eldes raskt og utsetter prosjektet for *supply-chain*-sårbarheter. I LearningHub valgte vi bevisst en **null-avhengighetsarkitektur** (*zero runtime npm dependencies*) bygget på standard ES2022-moduler, håndskrevet SVG for grafer og kart, og Node.js sin innebygde testrunner (`node --test`).

Dette gir tre tydelige teknologiske gevinster:
1. **Reproduserbarhet og levetid:** Hvem som helst kan klone repoet om fem år og kjøre `npm run serve` og `npm test` uten at utdaterte tredjepartspakker brekker bygget.
2. **Ytelse og lavt ressursforbruk:** Siden laster umiddelbart uten transpilering eller tunge JavaScript-bundles, og fungerer selv på eldre maskinvare og svake mobilforbindelser.
3. **Transparent kodebase:** Hver eneste linje som kjører i nettleseren ligger åpent i `src/`, noe som gjør koden enkel å revidere, teste og vedlikeholde.

### 5.5 Kulturell representasjon og rettferdighet i datasett

Da vi utvidet *People Guesser* til 1134 historiske og nålevende personer, var vi bevisste på at vestlige og engelskspråklige oppslagsverk ofte har en sterk angloamerikansk slagside. For å motvirke dette rangerte vi kandidater i `tools/build-people.js` etter **totalt antall Wikipedia-språkutgaver** (sitelinks på tvers av alle språk i Wikidata) fremfor sidevisninger på engelsk Wikipedia alene, og supplerte med kuraterte internasjonale profiler (som *Fela Kuti*, *Ravi Shankar*, *Mansa Musa*, *Tu Youyou* og *Ibn al-Haytham*).

---

## 6. Personlig læringsutbytte: Prompting, GitHub og produktutvikling

Ser jeg tilbake på eget ferdighetsnivå ved semesterstart sammenlignet med i dag, er det særlig tre områder hvor læringskurven har vært bratt og varig:

### 6.1 Hvordan kommunisere med KI og skrive treffsikre prompts

I starten av emnet var det lett å stille korte, åpne forespørsler til KI-en («lag denne funksjonen» eller «fiks feilen»). Underveis i arbeidet med LearningHub erfarte jeg raskt at **kvaliteten på svaret fra KI er et direkte speilbilde av presisjonen, konteksten og rammene i prompten**. Jeg har lært å:
- **Sette tydelige rammer og ikke-forhandlingsbare regler først:** For eksempel å spesifisere eksplisitt at i *Word Rush* og *Word Chain* skal kun fornavn/artistnavn telle for startbokstaven (aldri etternavn som *Eric Clapton* under `C`), og at tilfeldige substantiver (`moped`, `brick`, `asphalt`, `ms`) må blokkeres.
- **Dele komplekse problemer opp i strukturerte deloppgaver:** I stedet for å be om «en ny læringsdel», spesifiserte jeg hvordan **Learning Path** skulle fungere som en egen underfane atskilt fra konkurranserundene, med lagret progresjon ved språkbytte mellom norsk og engelsk, én runde per dag, uendelig tid og liv — inspirert av Duolingo.
- **Bruke KI aktivt til feilsøking og rotårsaksanalyse:** Da leaderboardet kun oppdaterte seg på siste enhet, eller da *Timeline Sort* fungerte dårlig på mobil, lærte jeg å beskrive det faktiske symptomet på tvers av enheter slik at KI-en og jeg sammen kunne spore feilen helt ned i API-kodingen (`api/leaderboard.js`) og DOM-strukturen (`src/ui/round-view.js`).

### 6.2 Praktisk mestring av Git, GitHub og publiseringsflyt

Gjennom prosjektet har jeg fått et helt annet eierskap til **Git og GitHub** som utviklingsverktøy:
- Jeg har gått fra å se på Git som en ren «lagreknapp» til å forstå verdien av strukturerte commits, sesjonslogger i `.logs/`, versjonshistorikk og sporbarhet mellom dokumentasjon, kode og tester.
- Jeg har satt opp og integrert ekte **GitHub OAuth-autentisering** (`/api/github-auth`) slik at faktiske GitHub-brukere kan logge inn og konkurrere på sanntids leaderboards.
- Jeg har erfart hvordan kontinuerlig integrasjon og automatisk utrulling (CI/CD) mellom GitHub og **Vercel** fungerer i praksis, inkludert hvordan en enkelt syntaksfeil påvirker bygget og hvorfor automatiserte sjekker (`npm test` med `node --check`) er gull verdt før man pusher til `main`.

### 6.3 Modning i idéarbeid og produkt-tenkning bak en applikasjon

Den kanskje største personlige utviklingen ligger i **hvordan jeg tenker når jeg skal skape en applikasjon fra bunnen av**:
- **Fra ønsketenkning til gjennomførbarhet:** Pivoten fra *GameHub* til *LearningHub* lærte meg å stille de kritiske spørsmålene tidlig: *Hvor kommer dataene fra? Krever dette låste API-er eller betalte tjenester? Hva er den faktiske kjerneopplevelsen brukeren kommer tilbake for?*
- **Fra enkeltspill til et helhetlig økosystem:** Underveis utviklet idéforståelsen min seg fra å bare lage noen små quiz-spill til å designe en helhetlig plattform med to komplementære læringsformer:
  1. **Raske, konkurransedrevne dagsrunder (`Today` + `Leaderboards`)** der deterministiske seeds sikrer at alle spiller nøyaktig samme oppgave.
  2. **Langsiktig, stressfri mestering over tid (`Learning Path`)** der tidspresset fjernes til fordel for fordypning, repetisjon og stegvis progresjon i språk (med norsk og engelsk som fundament, klargjort for flere språk videre).
- **Fokus på ekte brukeropplevelse og tilgjengelighet (UU):** Jeg har blitt langt mer bevisst på at en god idé ikke er ferdig før den fungerer like godt på en liten mobilskjerm eller med tastatur som på en stor PC-skjerm — slik vi tok tak i og løste for blant annet *Timeline Sort*.

---

## 7. Konklusjon og egenevaluering

Arbeidet med **LearningHub** har vist i praksis hvordan strukturert systemutvikling (**BMAD**), modnet produkt-tenkning og bevisst kommunikasjon med KI kan kombineres for å bygge en vesentlig mer omfattende og gjennomarbeidet applikasjon enn det som ville vært mulig alene på ett semester.

De viktigste lærdommene vi tar med oss er:
1. **Dokumentasjon og arkitektur må lede an:** Den strenge separasjonen mellom `src/core/`, `src/trainers/` og `src/ui/` gjorde at vi kunne utvide plattformen fra 3 til 12 daglige trenere og legge til en helt ny **Learning Path**-modul uten å skrive om kjernemotoren.
2. **Gode prompts og kritisk sans er avgjørende:** Enten det gjaldt etternavnsmatching og åpne API-søk i *Word Rush*, URL-koding i sky-leaderboardet, eller tekstsladding i *Famous People*, var det presise krav i promptene, menneskelig testing og deterministiske enhetstester som sikret kvaliteten i sluttproduktet.
3. **Brukeropplevelse krever både bredde og dybde:** Ved å kombinere hurtige, konkurransedrevne dagsoppgaver (`Today` + sanntids `Leaderboards`) med et rolig, langsiktig språklæringsløp (`Learning Path` med uendelig tid og 5 liv), oppfyller LearningHub både behovet for daglig hjernetrim og varig ferdighetsutvikling.
