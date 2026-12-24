---
name: andersen
description: >-
  Activate when the user writes "@andersen" or asks to build, expand, or refine a H.C. Andersen fairy tale in the app. Transfers the complete pedagogical architecture, visual Nordic minimalist design, translation-free reading + cognitive transfer exercise model, chunk-based hybrid image+diagram overlay explanation boxes, spatial stage diagram, interactive grammar diagrams with error-mirroring, visual anchors, prose-book layout, vrimlebillede workflow, and two-layer exercise model (Words + Sentence Parts) established in "Klods-Hans" and "Grantræet" to any scene or new fairy tale.
---

# `@andersen` — Master-blueprint for H.C. Andersens Eventyr

Når brugeren skriver **`@andersen`** (eller beder om at bygge/udvide et eventyr eller en ny scene), skal samtlige pædagogiske, grafiske og tekniske principper fra reference-implementeringen af **"Klods-Hans"** overføres konsekvent.

---

## 0. Pædagogisk grundprincip: Oversættelsesfri læsning + Transfertanken i opgaverne

Eventyrene bygger på en skarp adskillelse mellem **læseoplevelse/sprogstof** (rent dansk) og **opgaveramme/kognitiv transfer** (støtte på brugerens sprog):

| Lag | Sprog | Princip |
|---|---|---|
| **Eventyrtekst + billedforklaringer** | **100 % dansk (0 % oversættelse)** | Kongstanken: eventyret læses uden oversættelse — helhedsforståelse gennem billeder, diagrammer, kontekst og lyd. |
| **Rene danske ord-/bøjningssvar & byggeklodser** | **100 % dansk** | Når svarmulighederne er selve sprogstoffet — dvs. danske ord, bøjningsformer eller chunks (fx `lægger / ligger / lagdede / har lagt`, `at gå og at løbe`, eller danske citat-svar i *Visuel detektiv*) — forbliver de **100 % danske uden `optionsEn`**. |
| **Spørgsmål, forklarende svarmuligheder & diagramforklaringer i *Opgaver til scenen*** | **Dansk + støtte på brugerens sprog (uden oversættelse af målsprogsord)** | Når støttesprog er slået til (`Støtte: Til`), oversættes selve opgave-instruktionen (`promptEn`), forklarende svarmuligheder (`optionsEn`) og diagramforklaringer (`descEn`) til brugerens sprog — **som hovedregel uden oversættelse af eventyrcitater og målsprogsord** (kun undtagelsesvis en kort glose på et rammeord i rene bøjningsopgaver, hvor det er endelsen og ikke ordets betydning, der testes). Brugeren kan altid skifte mellem **`Støtte: Til`** og **`Kun dansk`**. |
| **Feedback efter svaret (`explanationEn`) — semantisk forankring** | **Støttesprog + kort glose i parentes på fokusordene** | **Efter** brugeren har svaret (og kun når støttesprog er slået til), skal feedbacken (`explanationEn`) **altid indeholde en kort oversættelse i parentes på de centrale fokusord** — især abstrakte/relationelle ordklasser (**verber, adjektiver, adverbier og sammenhængsord**), fx `**stille** (quietly) og **trygt** (safely) beskriver…`. Det skaber det semantiske "aha"-øjeblik og sikrer, at hver løst opgave udvider både ordforståelsen og grammatikken — uden at bryde den oversættelsesfrie læsning. (Ved **`Kun dansk`** forbliver `explanation` 100 % uden oversættelse.) |
| **Scenediagrammets *Sætningsdele*-spejl** | **Kontrastivt (1 nøglesætning pr. scene)** | Viser transfertanken direkte: mennesker tænker i de samme roller (*Tid · Aktivitet · Bestemmer · Beskrivelse · Person · Modtager*), selv om sprogene ordner brikkerne forskelligt (dansk V2). |

**Den pædagogiske røde tråd (3-trins oversættelsesbalance):**
1. **Læseflade & forklaringsbokse:** Fortsat **0 % oversættelse** (helhedsforståelse via billeder, diagrammer og lyd).
2. **Spørgsmålet (`promptEn`):** Som hovedregel **ingen oversættelse** af målsprogsord/citater — kun undtagelsesvis en kort glose på et rammeord i rene bøjningsopgaver, hvor det er endelsen og ikke ordets betydning, der testes.
3. **Feedbacken (`explanationEn`, efter svaret, når støtte er slået til):** **Altid kort oversættelse i parentes på fokusordene** (især verber, adjektiver, adverbier og sammenhængsord), så hver løst opgave faktisk udvider ordforståelsen — ikke kun grammatikken.

**Konkret reference-eksempel for *Opgaver til scenen* (før vs. efter svaret):**
- **Dansk spørgsmål (`prompt`):** `Børnene **sagde**: »Nej, hvor **er** det lille og sødt!« Hvorfor skifter teksten fra **sagde** til **er**?`
  - **Citatet** (`Børnene sagde: »Nej, hvor er det lille og sødt!«`) oversættes **IKKE**.
  - **Spørgsmålet (`promptEn`):** `Why does the text switch from **sagde** to **er**?` *(kun spørgsmålet oversættes; `sagde` og `er` forbliver dansk)*.
- **Forklarende svarmulighed (`options` → `optionsEn`):**
  - Dansk: `'sagde' er nutid, og 'er' er datid`
  - Støttesprog (`optionsEn`): `'sagde' is present tense, and 'er' is past tense` *(`'sagde'` og `'er'` forbliver dansk — resten oversættes)*.
- **Feedback efter svaret (`explanationEn`):**
  - `The narrator uses past tense (**sagde** = said), while the children's direct speech uses present tense (**er** = is).` *(fokusordene får kort oversættelse i parentes efter svaret, når støtte er slået til)*.
- **Teknisk krav:** `optionsEn` skal altid have samme længde som `options` og shuffles i takt med `options` i `getShuffledQuestion` (`src/views/HCAndersenView.js`). Opgaver med rene danske bøjningsformer som svarmuligheder udelader `optionsEn`.

**Prioriteret rækkefølge:**
1. **Primært (under læsningen):** Lette billed- og ordforklaringsbokse inde i eventyrteksten åbner forståelsen af historien uden grammatisk støj.
2. **Sekundært (sammenfoldet under teksten):** Grammatikdiagrammer og opgaver åbner for yderligere fordybelse i de grammatiske kategorier, der er mest fremtrædende i scenen — **grammatikdiagrammer åbner aldrig inde i selve sætningerne**.

---

## 1. Visuel stil & Farvepalet (Kølig Skandinavisk Minimalisme)

Formålet er en rolig **museums-/forlagsramme**, der fungerer på tværs af alle eventyr uden at kollidere med vrimlebilledernes farver eller ordklassefarverne i teksten.

- **Baggrunde & rammer:** Mat kølig skifer (`#101419`, `#151a21`, `#1a212b`) med tynde 1px-linjer (`rgba(203, 213, 225, 0.13)`). Ingen tunge farvede gradienter eller glødende skygger.
- **Sekundære knapper & mærkater:** 100 % monokrome (`#1a212b`, tekst `#94a3b8`, aktiv state `#e2e8f0` med mørk tekst `#0f172a`).
- **Én gennemgående hovedaccent (petrol):** `#2b6e78` (hover `#35838f`, kant `#3d8b96` / `#4c9ba6`, lys tekst-accent `#7ec4ce`). Bruges *kun* til:
  - Primære knapper (*«Jeg forstår sætningen – Næste sætning →»*, *«Læs eventyr →»*, *«Start talemåderne →»*)
  - Aktiv sætning-venstrestreg, fremdriftsbjælke, forklaringsboksens ramme og vrimlebillede-spotlights
  - `3 Vrimlebilleder`-badge og aktivt lag i 2-lags opgaveomskifteren.
- **Klasse:** Alle eventyr i denne model får `.hc-theme-nordic` på `.hc-reader-wrapper` (og katalog-forsiden bruger samme palet).
- **STRENG REGEL — Fravalg af emojis ("clutter AI"):**
  - Brug **aldrig** farvede Unicode-emojis (`🎨`, `📐`, `🎯`, `🔵`, `🟠`, `🔊`, `🎭`, `🏡`, osv.) i UI-knapper, forklaringsrammen, opgavefaner, diagrammer eller vrimlebillede-spotlights.
  - Brug i stedet **stramme monokrome SVG-ikoner** (`fill="none" stroke="currentColor" stroke-width="2"`).
- **STRENG REGEL — Ingen dobbelt information (én kilde pr. visning):**
  - Den samme information må **aldrig** stå to gange på skærmen (fx ordlister der først står inde i et SVG-diagram og derefter gentages som knap-tekster lige nedenunder, eller dobbelte instruktioner på dansk + støttesprog i Model B). Gør i stedet selve boksene i diagrammet direkte klikbare, så overflødige tekst- og knaprækker kan fjernes helt.

---

## 2. Katalog-forsidekort & Deep-link URL'er

- På eventyroversigten (`renderCatalog` i `src/views/HcAndersenView.js`) viser eventyr med vrimlebilleder:
  - Badges (`3 Vrimlebilleder`, niveau, læsetid)
  - Dansk titel + engelsk undertitel
  - **Første vrimlebillede** (`sections[0].vrimmelImage`) i `.hc-card-vrimmel-preview` som appetitvækker
  - Primær knap: **«Læs eventyr →»**.
- **Deep-link URL'er:** Hver del og talemåde-udfordring har sin egen direkte URL:
  - `#/[lang]/hc_andersen_eventyr/[story_id]/del-1` (til `del-3`)
  - `#/[lang]/hc_andersen_eventyr/[story_id]/talemaader`

---

## 3. Vrimlebilleder, Pegefelter & Separate Eventyr-billeder

- **3 dele pr. eventyr** (`Del 1`, `Del 2`, `Del 3`), hver med ét 16:9 vrimlebillede (`public/assets/[eventyr_id]_scene[1-3].jpg`).
- **Kunstnerisk stil:** Klassisk dansk eventyr-vrimlebillede (Wimmelbuch) med sprøde sorte blæk-konturer, varm håndmalet akvarel/gouache, 1800-tals dansk eventyratmosfære, **ingen tekst inde i billederne**.
- **Mobilvenlige pegefelter & diskret skjul-knap:**
  - På telefon (`@media (max-width: 640px)`) skal pegefelterne (`.hc-hotspot-pin`) være små, rolige prikker (`14px`, uden pulserende animation) **uden** synlige tekst-piller (`.hc-hotspot-pill { display: none; }`), men med udvidet usynligt tryk-område (`::before { inset: -9px; }`).
  - Under vrimlebilledet (`.hc-vrimmel-controls`): diskret pille-knap **`Skjul pegefelter` / `Vis pegefelter`** (`localStorage`: `hc_hotspots_hidden_v1`).
- **Separate forklaringsbilleder** gemmes i `public/assets/[eventyr_id]_s[nr]/` i **præcis samme stil** som vrimlebilledet.

---

## 4. Eventyrtekst & Opstilling (`proseFlow: true`)

- **Rigtig eventyr-prosa — ikke teater-replikker:**
  - Sæt `proseFlow: true` på eventyret i `src/data/hc_andersen_stories.js`.
  - Brug `.hc-dialogue-list.hc-prose-book` (samlet bogside-ramme uden chat-bobler og uden `Speaker:`-headere).
  - Brug varierede, naturlige danske fortællemarkører (*sagde X stolt*, *trådte Y frem og smilede*, *råbte*, *rystede på hovedet og svarede* osv.) og hverdagssprog frem for arkaiske participier (fx *mens han sang* frem for *syngende*).
  - Ingen teater-regibemærkninger i parentes.
- **Sætning-for-sætning flow:**
  - Teksten afsløres én sætning ad gangen med **«Jeg forstår sætningen – Næste sætning →»** (samt **«Vis samlet tekst»**).
  - **Ingen tvungne ordstillings-spærringer (`challenge`)** midt i teksten.
- **Skuespil med replikker til download (`.docx`):**
  - Generér en printklar Word-fil i `public/downloads/[Eventyr_Navn]_Skuespil.docx` med titel, rolleliste og alle 3 scener som rene teaterreplikker til højtlæsning i klassen.

---

## 5. Visuel Forklaringsramme (Hybrid-chunk-princippet med danske mærkater — DU1/DU2-valideret)

Reference-implementering: `src/components/KlodsHansVisualSentence1Lab.js` og `src/components/GrantraeetVisualLab.js` (Del 1).

Bygger på **7 faste principper**, der gør forklaringsboksene umiddelbart forståelige for både DU1- og DU2-kursister (og for helt nye begyndere i et nyt sprog):

1. **Korte målsprogs-mærkater direkte på symbolerne (slut med "ordløse gåder"):**
   - Hvert grafisk element i det halvtransparente SVG-diagram-overlay (`renderHybridOverlaySvg`, nederst på billedet med `preserveAspectRatio="xMidYMax meet"`) eller rene SVG-diagram skal bære **1–3 korte, tydelige målsprogs-mærkater** direkte på eller lige ved symbolet (fx `[ inde ]` · `ude i skoven`, `stod (før) ← nu`, `sol · frisk luft · god plads`, `hvert år`, `sagde` / `lytte`, `mange dage` → `én dag`).
   - Forklaringsboksene forbliver **100 % på målsproget (0 % oversættelse)** — mærkaterne er korte hverdagsord, der forankrer billedet uden at blive til lange forklaringer.
2. **Integreret 1:1-grafik — Begyndertesten (aldrig en separat tekstboks ved siden af et ikon):**
   - Forestil dig en bruger, der **ikke forstår et eneste ord** af målsproget. Når ordene klumpes sammen i én separat tekstboks ved siden af et ikon (`[ ikon ] | [ samlet tekstboks ]`), skal begynderen stadig gætte, hvilket ord der peger på hvad.
   - I stedet skal **hvert nøgleord sidde direkte PÅ eller LIGE VED sit eget grafiske element inde i et samlet diagram** (som i *Grantræet*: `sol` ved solen, `frisk luft` ved vind-bølgen, `god plads` ved plads-firkanten — eller `szeroka` ved bredde-måleren `⟷` + `rzeka Wisła` ved de blå bølger; `wysoki` ved højde-måleren `↕` + `zamek` ved tårnet + `na wzgórzu` på den grønne bakke; `szybko biegli` ved fartpilen + `domów` ved huset + `ciężkie drzwi` ved den lukkede røde dør).
   - *Billedet giver stemning og kontekst · grafikken nedbryder betydningen i konkrete elementer · hvert ord sidder 1:1 direkte på sit eget element — helt uden separat tekstboks.*
3. **Ingen dobbelt overskrift oven over billedet/diagrammet:**
   - Fjern både top-pilen (`chipLabel`) og kort-overskriften (`leftTitle`) over billedet/diagrammet, når diagrammet selv bærer målsprogs-mærkaterne (`hideLeftTitle: true` / `isCleanAndersenBox`). Kun `Luk`-knappen og selve billedet/diagrammet vises, så øjet går direkte til billedet.
4. **Ingen `vs.`-billeder (modsat-kolonner) i forklaringsboksene:**
   - Vis **kun ét rent 1-spalte-kort** af det, der faktisk står i sætningen — ingen 2-spalte `vs.`-modsatbilleder (fx *varm sol vs. kold sne* eller *glad vs. vred*), som forvirrer kursisten i læsesituationen.
5. **Ingen parentes-bemærkninger eller meta-sprog:**
   - Ingen parentes-forklaringer som `(talebølger)`, `(ude ⟷ inde)`, `(passiv handling)` eller `(negation ✕)` i boks-etiketter eller titler.
6. **Visuel præcision: Kun pil ved ægte bevægelse — og rødt kryds (`✕`) ved negation:**
   - **Ingen bevægelsespile ved sted/ro** (fx `ude i skoven`, `i skoven · vinter`). Brug kun bevægelsespile, når der faktisk sker en bevægelse/handling (`kom ind`, `sat ind i en varm stue`, `hen over`, `lagde på vognen`).
   - **Negation:** Vis det benægtede billedindhold/diagram med et stort, tydeligt rødt **kryds (`✕`)** direkte hen over (fx `tænkte` → kryds over *sol/frisk luft/god plads*; `lyttede ikke` → kryds over *øre + lydbølger*; `mere har vi ikke set` → kryds over *øje*).
   - **Tidspile-konvention:** Datidspile peger **altid mod venstre (`←`)** med mærkatet `før` ← `nu`; fremtidspile peger **altid mod højre (`→`)**.
7. **Saml naturlige chunks, fjern støjende enkeltords-bokse og brug scene-tro billeder:**
   - Forklaringsboksen skal gælde **sammenhængende, meningsbærende tekststykker (chunks)** — fx *»de satte sig ved træet«*, *»lyttede ikke«*, *»nogle træer bliver fældet«*, *»sat ind i en varm stue«*, *»mere har vi ikke set«*, *»Det var helt vidunderligt!«* og *»unge grantræ«*.
   - Fjern støjende enkeltords-bokse uden pædagogisk gevinst (fx `hvor`, `lille` i *lille hare*, `små` i *små gråspurve*, `stor` i *stor vogn*).
   - Billederne skal matche historiens faktiske sted, årstid og udviklingstrin i scenen (fx det halvvoksne træ i den grønne skov fra vrimlebillede nr. 3 til `ungdom` og `gråspurvene`, og juletræet i stuen til `Det var helt vidunderligt!`).
- **On-demand & 100 % synk med teksten:**
  - Forklaringsrammen dukker **kun** op ved klik på et ord i teksten, og lukker automatisk ved klik på **«Jeg forstår sætningen – Næste sætning»**.
  - **Ingen oplæsning**, **ingen bund-opgaver** og **ingen meta-badges** inde i forklaringsrammen.
  - Ved enhver omskrivning af eventyrteksten skal forældede klik-noder ryddes op, så alle noder i forklaringsboksen svarer 100 % til den faktiske tekst.
- **Forbindelse til vrimlebilledet:** Valgte udtryk tænder petrol-spotlight-ringe (`.kh-vrimmel-spotlight-ring`) på vrimlebilledet.

---

## 6. Knapper, Navigation & Gating (Hvad der vises — og hvad der er fjernet)

- **Header:** Kun bog-ikon, titel, engelsk undertitel, niveau og læsetid.
- **Trin-piller:** Kun `Del 1`, `Del 2`, `Del 3`.
- **Bundnavigation:** `← Tilbage til alle eventyr` + diskret monokrom **`Hovedsiden`**-knap med hus-SVG.
- **Gating (vises FØRST når alle sætninger i delen er læst ELLER «Vis samlet tekst» er trykket):**
  1. **`Valgfri træning · X opgaver`** (`.hc-tasks-drawer`): Skjult under læsningen; åbnes som sammenfoldet streg-knap nederst i scenekortet.
  2. **Forståelsesquiz** (`.hc-quiz-card`): Skjult under læsningen; bruger `sectionIndex` (`0`, `1`, `2`) på hvert spørgsmål i `story.quiz`, så hver del frit kan have **1–2 korte, præcise forståelsesspørgsmål** (med stramme, parallelle svarmuligheder — fx *En stor sort hest / En stor hvid ged / En stor sort ko*) uden at forskyde de andre dele.
- **Eventyrets talemåder & skuespil-download (`.docx`):** Vises **kun** nederst i **3. del** (`index === 2`).
- **Bevidst fjernede elementer (må IKKE genindføres):**
  - Citat-banner, `.hc-toolbar`, *TEKSTEN*-mærkat, *Gloser & ordforklaringer*-boks, *Sprog-spot*-boks, *Afslutning: 2 opgaver*, *Næste afsnit →*, *Næste eventyr →*, *Alle X sætninger læst*-badge.
  - **Hint-piller om tekstfarvelægning** (`.hc-task-highlight-hint`: *"All nouns are highlighted in the text above"* / *"Alle substantiver toner nu frem i teksten ovenfor"*) — brugeren opdager selv farvelægningen, og det gør det grafiske udtryk skarpere.

---

## 7. Opgaver til scenen — Rumligt Scenediagram + To-lags struktur (`1. Ord` & `2. Sætningsdele`)

### 7.0 Fire pædagogiske kerneprincipper ved generering af *Opgaver til scenen* (OBLIGATORISK)
1. **Naturlig progression uden synlige niveau-mærkater:** Opgaverne i hver grammatikkategori vokser glidende i sværhedsgrad fra tryg begynderstart (fx A1 / DU1, modul 3 — eller det ønskede startniveau) til højere selvstændig anvendelse og refleksion til sidst — uden synlige niveau-mærkater på opgavekortene.
2. **Mønstret i spørgsmålet, aldrig svaret:** Spørgsmålet viser mønstret eller reglen med eksempler fra eventyret, men selve svaret må aldrig stå i spørgsmålet eller kunne aflæses mekanisk.
3. **Anti-kopiering & 3-lags opgaveprogression i HVER grammatikkategori (OBLIGATORISK):**
   - **Lag A (`#1–#3` — Genkendelse i eventyret):** Kun de første 1–3 opgaver i en kategori må være direkte genkendelse/udfyldning ud fra selve eventyrteksten, så kursistens øje trygt fanger mønstret.
   - **Lag B (`#4–#8` — Mønster-transfer til en NY nutidssituation):** Spørgsmålet præsenterer kort et mønster fra eventyrteksten, men **selve opgaven foregår i en ny, nutidig hverdagssituation** (gerne med personer og sætninger inspireret af *«Fra eventyr til nutiden»* — arbejde, bolig, transport, familie, venner). Kursisten kan **ikke** kopiere svaret oppe fra eventyret, men skal aktivt anvende mønstret — og mærker samtidig, at sproget lever i nutiden, ikke kun i eventyrverdenen.
   - **Lag C (`#9–#11` / højeste sværhedsgrader — Grammatikkens FUNKTION med bro fra eventyret):** De sværeste opgaver spørger ikke blot *"hvilken form er det?"*, men ***"hvad er funktionen / betydningsforskellen ved denne grammatiske form?"*** — og skal altid starte med en kort, tydelig **bro til eventyrteksten** (fx et kort eksempel fra scenen), før formen sammenlignes i nutiden (fx bevægelse hen til vs. placering inde i, proces vs. afsluttet handling/aspekt, årsag ← vs. følge →, egenskab ved ting vs. måde at handle på, tidsskift mellem fortæller og direkte tale).
4. **Aktiv grammatikbrug frem for tørre fagudtryk:** Opgaverne skal træne kursisten i at bruge og forstå grammatikkens funktion i levende sætninger — ikke være en gættekonkurrence i latinske fagtermer. Rene målsprogsformer/sætninger som svarmuligheder udelader `optionsEn`; kun forklarende funktionssvar i Lag C kan med fordel have `optionsEn` på støttesproget (hvor målsprogsord i citater stadig forbliver uoversatte).

Inde i `.hc-tasks-drawer` → `.hc-section-tasks` møder kursisten først omskifteren **`1. Ord` / `2. Sætningsdele`** og lige under den et **rumligt Scenediagram** (nøglesætningsbro), som følger det aktive lag:

### 7.1 Rumligt Scenediagram / Nøglesætningsbro (`src/components/KlodsHansKeySentenceBridge.js`)
- **Default skjult (`collapsed = true`):** Scenediagrammet starter altid sammenfoldet (`Vis scene`), så opgaveområdet forbliver roligt, indtil brugeren selv folder det ud.
- Placerer **én central nøglesætning** fra scenen rumligt på en **perspektiv-teaterscene (SVG)** med tydelig kontrast mellem ligefrem ordstilling i Lag 1 og inversion i Lag 2:
  - **I `1. Ord` (normal, ligefrem ordstilling — SVO):** `1. Subjekt → 2. Verbum → 3. Objekt → 4. Tid` (fx `1. Mændene → 2. fældede → 3. det unge grantræ → 4. en decemberdag`). Ordene står på rent dansk; klik på et element hopper direkte til ordklasse-fanen.
  - **I `2. Sætningsdele` (inversion — Tid/Sted først → V2):** `1. Tid → 2. Verbum (V2) → 3. Subjekt → 4. Objekt` (fx `1. En decemberdag → 2. fældede → 3. mændene → 4. det unge grantræ`). Samme sætning vises som 4 samlede sætningsled med oversatte blokke på brugerens sprog, og klik på et felt farvelægger den tilhørende ordklasse i eventyrteksten ovenfor.
- **De 6 kognitive funktioner på brugerens sprog (18 sprog inkl. RTL):** *Tid · Aktivitet · Bestemmer · Beskrivelse · Person · Modtager* (på engelsk: *Time · Action · Determiner · Description · Person · Receiver*).
- Kan foldes ud og sammen med `Vis scene` / `Skjul`.

### 7.2 Lag 1 (`1. Ord`) — Interaktive grammatikdiagrammer, Hjælpe-spejl & Billed-ankre
- **Faner:** *Visuel detektiv* (korte, konkrete spørgsmål uden teksttunge blokke) + 5 ordklasse-faner (*Substantiver, Verber, Adjektiver, Adverbier, Pronominer*).
- **Interaktive SVG-diagrammer (1:1 med spørgsmålene) + varm-gul fokus-ring (`diagramFocus`):**
  - *Substantiver:* Ubestemt (`en/et`) vs. Bestemt (`-en/-et`) + flertalsrække (`-er/-e` → `-erne/-ene`).
  - *Verber:* Tidslinje (*Datid · Førnutid · Nutid · (Fremtid)*).
  - *Adjektiver:* 3-delt diagram (*Grundform · Flertal/Bestemt -e · Gradbøjning -ere/-est*).
  - *Adverbier:* 4-rolle diagram (*Sted · Tid · Grad & måde · Småord*) med indbyggede kontrast-huskeord (`ude ⟷ inde`, `altid ⟷ aldrig`, `meget ≠ mange`, `alligevel = trods alt`).
  - *Pronominer:* Subjektform vs. Objektform.
  - *Sammenhængsord:* 4 funktioner (*Tid & rækkefølge · Modsætning & valg · Årsag & følge · Tilføjelse*).
  - **Aktiv varm-gul fokus-ring (`.hc-diagram-focus-ring`, `#fbbf24`):** Hvert grammatikspørgsmål har en `diagramFocus`-værdi, der lægger en rolig varm-gul fokus-ring om den relevante del af diagrammet (fx `bestemt`, `datid_nutid`, `grad`, `subjekt_objekt`, `aarsag`), så diagrammet aktivt hjælper kursisten med at fokusere på reglen uden at afsløre svaret.
- **Diagrammet som "hjælpe-spejl" ved fejl (`activateDiagramMirror`):**
  - Ved forkert svar fremhæver diagrammet ovenfor automatisk den rigtige boks/tid/form med puls-animation (`.hc-diagram-mirror-pulse`), fremhæver matchende ord i teksten ovenfor og viser `↑ Se reglen fremhævet i diagrammet ovenfor`.
- **Lille billed-anker fra forklaringsboksen (`.hc-task-visual-anchor`):**
  - Når et grammatikspørgsmål handler om et ord med illustration i forklaringsboksen, vises en kompakt `58×44 px` thumbnail lige ved spørgsmålet. Klik på billed-ankeret folder hele kontrastkortet ud (`.hc-task-anchor-peek`) uden at forlade opgaven.
- **Model B — Én ren instruktion uden tekststøj (lav kognitiv belastning):**
  - Når støttesprog er slået til (`Support: On`), **erstatter** modersmåls-instruktionen og modersmåls-feedbacken den danske metatekst (danske grammatikbetegnelser bevares i parentes, fx *bestemt form*, *datid*, *et-ord*), mens selve den danske øvelsessætning (`»... ___ ...«`) vises tydeligt og rent på dansk (`dir="ltr"`) under instruktionen og svarmulighederne A–D altid er 100 % dansk.
  - Når brugeren klikker **`Kun dansk`**, skifter hele opgaven øjeblikkeligt til rent dansk uden dobbelt tekst.

### 7.3 Lag 2 (`2. Sætningsdele`) — Manipulerbare byggeklodser med tekst-farvelægning
- Reference-implementering: `src/components/KlodsHansSentencePartsLab.js`.
- 4 populært navngivne kategorier:
  1. **Hvem & Handling** *(Subjekt & Verbal)*
  2. **Navne-pakker** *(Adjektiv + navneord)*
  3. **Inversion: Tid & Sted (V2)** *(Tid/sted først → verbum låst på plads 2 — skal altid indeholde flere `v2_flip`-inversionsopgaver for scenen)*
  4. **Uddybninger (`som`/`der`/`for`/`at`)** *(Relativ- & ledsætninger)*
- **Aktiv tekst-farvelægning ovenfor:**
  - Skift af underfane farvelægger de tilhørende ordklasser sammensat i eventyrteksten (`parts_hvem_handling`, `parts_navne_pakker`, `parts_sted_tid`, `parts_uddybninger`).
  - Klik på en konkret opgaveklods (fx `den gamle far`, `fortalte`, `En dag`, `, som havde tre sønner`) fremhæver desuden **den præcise frase/ordene** oppe i eventyrteksten i rollens farve (`.hc-parts-phrase-match`).

---

## 8. Underflade efter sidste del: «Fra eventyr til nutiden» (6-personers transfer-værksted)

Reference-implementering: `src/components/GrantraeetNutidenWorkshop.js` & `src/data/grantraeet_nutiden_data.js` (samt polsk prototype `src/components/SmokWawelskiHverdagWorkshop.js`).

Formålet er **kontekstuel transfer**: at bevare eventyrets **verber, adjektiver, adverbier, pronominer, sammenhængsord og sætningsmønstre**, men udskifte eventyrets substantiver (*grantræ, guldstjerne, drage, slot*) med **hverdagsrelevante substantiver** (bolig, arbejde, transport, indkøb, familie, aften/fritid).

- **Placering & URL:** Egen trin-pille efter sidste del (`Del 1 · Del 2 · Del 3 · Fra eventyr til nutiden`) med direkte deep-link `#/[lang]/hc_andersen_eventyr/[story_id]/nutiden`.
- **Uden lyd & uden emojis:** 0 TTS/lydknapper, 0 Unicode-emojis — kun nordisk minimalisme (`.hc-theme-nordic`) og monokrome SVG-ikoner.
- **18-sprogs støtte + RTL:** Fuld støtte på brugerens sprog (`da`, `en`, `de`, `es`, `pt`, `tr`, `ar`, `fa`, `ku`, `ur`, `ps`, `ru`, `uk`, `sq`, `zh`, `vi`, `th`, `ne`; RTL for `ar`, `fa`, `ur`, `ps`) med global toggle (`Støtte: Til` / `Kun dansk`).
- **«Din ord-rygsæk» (24 hverdags-guldord):** 4 ordklasse-grupper × 6 nøgleord direkte fra eventyret (**Verber · Adjektiver · Adverbier · Sammenhængsord**), som automatisk lyser op som *mestret i nutiden* (`localStorage`), efterhånden som brugeren gennemfører de 6 personer.
- **9 hverdags-personer (3 pr. del — `Fra Del 1`, `Fra Del 2`, `Fra Del 3`):** Hvert kort har en diskret **`Fra Del X`**-mærkat, moderne 16:9 nutids-illustration (blæk & penselsstrøg uden tekst), fremdrifts-badge (`0/4` → `4/4 Mestret`) og de 5 overførte nøgleord. Øverst over kortene sidder en **filter-række** (`Alle (9)` · `Fra Del 1 (3)` · `Fra Del 2 (3)` · `Fra Del 3 (3)`), så man kan arbejde målrettet efter én del uden at bryde læseflowet inde i selve eventyrdelene.
- **Indhold pr. person (Intro + 4 stilladserede trin):**
  1. **Person-intro (3 sætninger i 3. person + moderne nutids-illustration):** Naturlig hverdagsbeskrivelse, der introducerer samtlige nye hverdagsord (**STRENG REGEL:** nul skjulte, uintroducerede ord i øvelserne!).
  2. **Trin 1 · Skift kulissen (Ordspejlet):** Eventyrsætningen øverst → hverdagssætningen nedenunder med ét præcist hul på det nye hverdagssubstantiv + 4 målsprogs-muligheder + feedback med fokusord-gloser i parentes (ved støtte til).
  3. **Trin 2 · Byg sætningen (4-chunk stilladseret klods-opgave):**
     - **4 meningsbærende chunks** (100 % ord-troskab til eventyret + de 3 intro-linjer).
     - **4 rene rolle-pladser (produktiv fejltagelse):** Pladserne viser kun den grammatiske rolle (`1. Tid + hvem`, `2. Tilstand`, `3. Årsag`, `4. Modsætning`) med matchende ordklasse-farvekanter — **aldrig** målsprogsord i parentes i plads-etiketten (fx ikke `3. Årsag (bo)` eller `4. Modsætning (ale)`) og **aldrig** oversættelser i instruktionen. Brugeren skal tænke selv og må gerne lave fejl; betydningsbekræftelsen kommer først i feedbacken efter svaret.
     - **Valgfri «Vis betydning»-knap** (on-demand ved støtte til).
     - **Smart feedback per plads:** Rigtigt placerede brikker låses i grønt med flueben; fejl-hintet peger direkte på den første forkerte plads.
  4. **Trin 3 · Mini-dialog (5 dialoger pr. person i 1. & 2. person):**
     - 5 korte 2-linjers hverdagsdialoger med pille-navigering (`Dialog 1`–`Dialog 5` + løst-tæller) og ét nøgle-hul i svaret.
     - **«Samtale-nøglen» (`Nøgle`):** Diskret funktionelt hint ved støtte til (*fx spørgeord → årsag/sted/modsætning*), uden at røbe svaret.
     - **Valgfri «Vis spørgsmål»-knap** (on-demand oversættelse af spørgsmålet — aldrig af svarmulighederne), samt **automatisk oversættelse af samtalepartnerens replik i feedbacken efter svaret**.
     - **4 korte, 100 % hverdagsrelevante svarmuligheder** (nul eventyr-fyld) + glossed feedback efter svaret.
  5. **Trin 4 · Din egen sætning (personlig forankring):**
     - Rammesætning om brugerens eget liv med 2 felter + klikbare start-forslag + fri tekst + `localStorage`-gemning.
     - **Fuld, naturlig oversættelse af brugerens valgte kombination** direkte under `Gemt! Din sætning: …` (ved støtte til), så brugeren får en klar semantisk "aha"-oplevelse.

---

## 9. Arbejdsgang ved næste eventyr (`@andersen [Eventyrnavn]`)

1. **Data (`src/data/hc_andersen_stories.js`):** Omskriv eventyrets 3 scener til `proseFlow: true` med varierede danske fortællemarkører, farvekodede ord-tokens, korte *Visuel detektiv*-spørgsmål, 1:1 diagram-synkroniserede grammatikopgaver med `promptEn`/`explanationEn`/`descEn`, samt `sectionIndex`-taggede forståelsesspørgsmål (1–2 pr. del).
2. **Grafik:** Generér/indsæt 3 vrimlebilleder i Wimmelbuch-stil (0 tekst) + separate forklaringsbilleder i `public/assets/[eventyr_id]_s[nr]/` i nøjagtig samme stil.
3. **Visuel forklaringsboks:** Opret en eventyr-specifik hybrid-konfiguration (eventyr-billeder til konkrete ord + ordløse SVG-diagram-lag til tid, rum, reference, relationer og grad), 100 % synkroniseret med teksten og koblet til både vrimlebillede-spotlights og grammatikopgavernes lille billed-anker.
4. **Scenediagram & Lag 2 (Sætningsdele):** Vælg én central nøglesætning pr. scene til det rumlige Scenediagram (med de 6 kognitive funktioner på brugerens sprog) og opret scene-specifikke klods-opgaver i de 4 kategorier med aktiv tekst-farvelægning (`.hc-parts-phrase-match`).
5. **Skuespil til download (`.docx`):** Generér `public/downloads/[Eventyr_Navn]_Skuespil.docx` og kobl `.hc-script-download-btn` ind nederst i **Del 3**.
6. **Tema & Visning (`src/views/HcAndersenView.js`):** Aktivér `.hc-theme-nordic`, deep-link URL'er, forside-vrimlebillede, `proseFlow`, gating-reglerne, interaktive ordklasse-diagrammer med hjælpe-spejl og lille billed-anker.
7. **Verifikation (lokalt på `http://localhost:5175/Dansk/#/da/hc_andersen_eventyr` - hold H.C. Andersen låst til `localhost` via `src/utils/devMode.js` medmindre brugeren eksplicit beder om deploy):**
   - `node --check` + `HTTP 200` på alle ændrede filer
   - `0` Unicode-emojis i UI, ingen *"highlighted in the text above"*-piller
   - **Dansk retskrivning & tegnsætning:** Kun første bogstav i en sætning/overskrift samt egennavne skrives med stort (ingen engelsk Title Case efter `og`, `&`, `,` eller `-`). Brug aldrig em-dash (`—`) - brug almindelig bindestreg (`-`), og husk `\-` i regex-tegnfelter (`[...]`).
   - Alle billeder indlæst (`naturalWidth > 0`), auto-luk på *«Jeg forstår sætningen - Næste sætning»*
   - Scenediagram skifter rent mellem `1. Ord` og `2. Sætningsdele`, klik i `Sætningsdele` farvelægger teksten ovenfor, hjælpe-spejl blinker ved fejl, billed-anker folder ud ved klik, og `sectionIndex`-quizzer viser de rette spørgsmål pr. del.
