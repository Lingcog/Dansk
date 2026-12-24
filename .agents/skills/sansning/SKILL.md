---
name: sansning
description: >-
  Activate when the user writes "@sansning" or asks to build, expand, reorder, or refine "Grammatik og min sansning af verden" (or create a new embodied/cognitive grammar realm or station). Transfers the complete pedagogical, visual, and technical architecture: jargon-free everyday Danish contrasts, 5-realm / 24-station progression, master vrimlebillede entry, slim interactive SVG lab with error-mirroring and hidden-by-default rules, visual path stepper, 2-line completion bridges + ending cards, Nordic slate design, and centralized configuration in SansningIntegration.js + sansning_slim_config.js.
---

# `@sansning` — Master-blueprint for *Grammatik og min sansning af verden*

Når brugeren skriver **`@sansning`** (eller beder om at bygge, udvide, omrokere eller finpudse en hovedflade eller station under *Grammatik og min sansning af verden*), skal samtlige pædagogiske, visuelle og tekniske principper nedenfor overføres konsekvent.

---

## 1. Pædagogisk kerne: Kognitiv sansning uden grammatik-jargon

- **Hverdagsdansk frem for fagtermer:** Brug aldrig tunge sprogvidenskabelige etiketter som hovedoverskrifter eller knaptekster (*transitivitet, deiksis, epistemisk modalitet, inkoativt aspekt, kausal-vektor*). Formulér i stedet den **sanselige eller kommunikative kontrast** i 4–7 ord:
  - *»Uden artikel eller med en / et?«*
  - *»Ligger (i ro) eller lægger (handling)?«*
  - *»Derfor eller fordi?«*
  - *»Verbet står altid på plads 2«*
- **Én tydelig kontrast pr. station:** Hver station træner præcis én skelnen (2 eller højst 3 skifteknapper) — aldrig flere grammatiske regler blandet sammen i samme diagram.
- **Aktiv brug frem for gættelek:** Opgaverne i *Prøv selv* træner kursisten i at **bruge** grammatikken i korte hverdagssætninger (indsæt ord / vælg rigtig ordstilling), ikke i at gætte grammatiske navne.
- **Skån arbejdshukommelsen:** Regelforklaringen er **skjult som default** bag en let **`? Hvorfor?`**-knap. Kursisten oplever først billedet/diagrammet + lyden + sætningen, og åbner kun forklaringen ved behov.

---

## 2. Den samlede arkitektur: 5 hovedflader & 24 stationer

Rækkefølgen er pædagogisk stilladseret fra det konkrete og synlige til det relationelle, holdningsmæssige og sammenhængende:

### 1. Substans & Bestemthed *(Ting & form)*
- **Visuel sti:** `Stof/ting` → `Mængde` → `Nyt/kendt` → `Beskrivelse` → `Handling som ting`
- `1.1` Uden artikel eller med *en / et*? (`sansning_form_masse`)
- `1.2` Stof (*meget*) eller antal (*mange*)? (`sansning_stof_enhed`)
- `1.3` Nyt (*en kop*) eller kendt (*koppen*)? (`sansning_bestemthed`)
- `1.4` *Huset* eller *det røde hus*? (`sansning_adjektiv_bestemthed`)
- `1.5` Handling (*at træne*) eller ting (*træning*)? (`sansning_aktivitet_til_ting`)

### 2. Tilstand & Bevægelse *(Ro & bevægelse)*
- **Visuel sti:** `Ro/skift` → `Placering` → `I gang` → `Retning` → `Partikelverber` → `Resultat`
- `2.1` *Er* (tilstand) eller *bliver* (skift)? (`sansning_vaere_blive`)
- `2.2` *Ligger / står* (i ro) eller *lægger / stiller* (handling)? (`sansning_kraft_hvile`)
- `2.3` *Sidder og …* (i gang) eller *sætter sig til at …* (starter nu)? (`sansning_aspekt_maade`)
- `2.4` *Hjemme / inde* (på stedet) eller *hjem / ind* (bevægelse)? (`sansning_rummet_taersklen`)
- `2.5` Partikelverber & tryk: *lukke 'op · skrue 'ned · stå 'af* (`sansning_partikelverber`)
- `2.6` *Har* (aktivitet) eller *er* (skift/flytning) i førnutid? (`sansning_har_er`)

### 3. Rum, Tid & Relationer *(Den samlede afstandsbue)*
- **Visuel sti:** `Rum` → `Fokus & kontakt` → `Nærhed` → `Egen/andens` → `Tid` → `Høflighed` → `Drøm`
- `3.1` *I* (inden i) eller *på* (oven på)? (`sansning_i_paa`)
- `3.2` Fokus & kontakt: direkte greb (*bygge huset*) vs. præpositionsverber (*bygge på huset · vente på · lytte til*) (`sansning_praepositionsverber`)
- `3.3` *Denne / dette* (tæt på) eller *den / det* (længere væk)? (`sansning_denne_den`)
- `3.4` *Sin / sit / sine* (egen) eller *hans / hendes* (en andens)? (`sansning_sin_hans`)
- `3.5` Nutid / førnutid eller datid? (`sansning_verber_tider`)
- `3.6` Direkte (*vil / kan*) eller ekstra høflig (*ville / kunne*)? (`sansning_social_deiksis`)
- `3.7` Virkelighed (*har*) eller ønske / drøm (*havde / havde haft*)? (`sansning_hypotese_datid`)

### 4. Sindets Fundament *(Fra tydelig taler til skjulte småord)*
- **Visuel sti:** `Mening/gæt` → `Vilje/pligt` → `Sikkerhed` → `Småord`
- `4.1` *Synes* (din mening) eller *tror* (dit gæt)? (`sansning_sindet`)
- `4.2` Modalverber: *skal, vil, må* og *kan* (`sansning_modalverber`)
- `4.3` Hvor sikker er du? (*helt sikkert · formentlig · måske*) (`sansning_fundament`)
- `4.4` Småord i samtalen: *jo, nok, vel* og *vist* (`sansning_evidens`)

### 5. Tankens Vej & Flow *(V2-rytmen først, bindeordene bagefter)*
- **Visuel sti:** `Rytme (V2)` → `Årsag/følge` → `Modstand` → `Betingelse/valg`
- `5.1` Ordstilling & inversion: *V2-reglen* (`sansning_inversion`)
- `5.2` Årsag & følge: *derfor / så* vs. *fordi / for* (`sansning_fremdrift`)
- `5.3` Modstand & kontrast: *selvom, alligevel* og *men* (`sansning_modstand`)
- `5.4` Betingelse & valg: *hvis (…, så …)* og *eller* (`sansning_skilleveje`)

---

## 3. Forsiden: Ét samlet vrimlebillede (ingen tekststøj)

- Forsiden (`src/views/GrammatikSansningView.js`) åbner med **ét overordnet vrimlebillede** (`renderOverordnetVrimmelMaster` i `src/components/SansningIntegration.js`) med 5 klikbare zone-knapper (`Vis punkter` / `Skjul punkter`).
- Under billedet vises kun:
  1. Ét roligt kort for den valgte zone: **1 kort hverdagssætning**, **Lyt**-knap og **`Åbn →`**-knap.
  2. En slank række med de 5 hovedflade-knapper (uden lange teoretiske paragraffer eller duplikerede oversigtskort).
- **Slet aldrig vrimlebilledet** ved slankning — skær kun i den omgivende tekst.

---

## 4. Det slanke stationslaboratorium (`@andersen`-inspireret)

Hver hovedflade (`SansningFlade*View.js`) viser laboratoriet direkte uden redundante oversigtsbokse i bunden (`gs-stations-grid` må ikke genindføres). Laboratoriet indeholder præcis disse 5 elementer i rækkefølge:

1. **Visuel sti (`.si-visual-path`)** øverst: klikbare trin med pile (`→`) og grønt hak (SVG), når et trin er gennemført i sessionen (`sansning_completed_stations_v1` i `sessionStorage`).
2. **Skifteknapper (2–3 stk.):** korte, håndgribelige labels fra `SANSNING_SLIM_OVERRIDES[num].btnLabels` (eller inline på Flade 5). Klik opdaterer diagrammet og læser eksempelsætningen op på dansk.
3. **Interaktivt SVG-diagram + én ren sætning:**
   - Én sætning med fokusord fremhævet, **Lyt**-knap (monokrom SVG) og **`? Hvorfor?`**-knap (skjult regel som default).
4. **Prøv selv (2–3 hurtige klik-opgaver):**
   - **Error-mirroring:** Hvis kursisten vælger forkert, skifter SVG-diagrammet automatisk til `curQt.targetMode` og blinker let (`flashLab()`), så svaret kan *ses* i diagrammet.
   - **Ingen svarlækage:** Spørgsmål og svarmuligheder må ikke afsløre svaret i parenteser eller ved skæv længde.
5. **Overgangsbro / afslutningskort (`.si-bridge-reveal`) ved gennemførelse:**
   - Så snart sidste opgave i *Prøv selv* er besvaret, markeres stationen som gennemført, og **2 korte overgangslinjer** (eller et **afslutningskort** på sidste station i hovedfladen) fader ind lige over **`Næste station: X.Y … →`**-knappen.
   - Sekundær knap **`Træn X.Y i dybden →`** åbner den fulde understation (med split-stage vrimlebilleder og udvidede øvelser).

---

## 5. Understationer & Footer-bro

- Alle 24 understationer (`src/views/Sansning*View.js`) får automatisk top-navigation, det kompakte laboratorium og footer-broen via `SansningIntegration.js`.
- Footer-broen (`renderSansningFooterBridge`) viser altid:
  1. Den **visuelle sti** for hovedfladen (klikbare stationer).
  2. Den aktuelle stations **2-linjers overgangsbro** (eller **afslutningskort**).
  3. **Forrige station**, **Oversigt for hovedfladen** og **Næste station →** (eller **Videre til næste hovedflade →**).
- Alle understationers `ss-station-badge` skal altid matche det aktuelle stationsnummer (`Station X.Y • …`).

---

## 6. Visuelt designsystem (Nordisk skifer & petrol)

- **Farvepalette:** Rolig mørk skifer (`#151a21` kort, `#1a212b` knapper, `rgba(203,213,225,0.14)` kanter), dæmpet petrol-accent (`#2b6e78` / `#3d8b96`) til primære handlingsknapper, varm rav/gul (`#fbbf24`) kun til opgavetags og fokusfelter, blød grøn (`#4ade80`) kun til korrekt svar / gennemført trin.
- **Ingen Unicode-emojis** i ny/redigeret UI - brug monokrome inline-SVG'er (`stroke="currentColor"`).
- **Ingen duplikerede tællere eller oversigtskort** (ét klart trin/opgavenummer pr. visning).
- **Stort begyndelsesbogstav (dansk retskrivning):** Brug aldrig engelsk Title Case i overskrifter, korttitler, faner, knapper eller diagram-labels. Kun det første ord i sætningen/overskriften og egennavne skrives med stort begyndelsesbogstav - aldrig efter `og`, `&`, `,` eller bindestreg (fx `Ordstilling & sætningsbygning`, ikke `Ordstilling & Sætningsbygning`).
- **Ingen em-dash (`—`):** Brug aldrig lang tankestreg (`—`). Brug almindelig dansk bindestreg (`-`) med mellemrum omkring (` - `). Hvis bindestreg indgår i et regex-tegnfelt (`[...]`), skal den altid escapes som `\-` for ikke at danne et tegn-interval.

---

## 7. Teknisk kilde-til-sandhed & tjekliste ved ændringer

Alle strukturelle ændringer samles i disse centrale filer:
- **`src/utils/sansning_slim_config.js`**:
  - `SANSNING_SLIM_OVERRIDES`: jargonfri titler, knaplabels og `quickTasks` for Flade 1–4.
  - `SANSNING_PATH_AND_BRIDGES`: `pathLabels` (visuel sti) + `bridges` (2-linjers overgangstekster & `isEnding: true` afslutningskort) for alle 5 hovedflader.
- **`src/components/SansningIntegration.js`**:
  - `SANSNING_REALMS`: de 5 hovedfladers metadata, stationer, `num`, `route`, `modes`, `svgType` og Flade 5's `quickTasks`.
  - `renderTactileSvgScene()`, `renderTactileLab()`, `renderOverordnetVrimmelMaster()`, `renderSansningFooterBridge()`.
- **Hovedflade-views (`src/views/SansningFlade1SubstansView.js`, `SansningFlade1DynamikView.js`, `SansningFlade2RumTidView.js`, `SansningFlade3ModalitetView.js`, `SansningFlade4FlowView.js`)**:
  - Split-stage vrimle-galleriets `stations`-array skal altid følge samme rækkefølge og `num` som `SANSNING_REALMS`.
- **`src/main.js`**:
  - Alle `grammatik_sansning`-, `sansning_flade1..5`- og `sansning_*`-ruter skal være åbne uden `isLocalhost`-spærring, når fladen er live.

### Verifikations-tjekliste efter ændringer
1. Kør `node --check` på alle ændrede filer.
2. Kør et kort Node-script der bekræfter 1:1-match mellem `SANSNING_REALMS` (`num` + `route`), `SANSNING_SLIM_OVERRIDES[num]` og `SANSNING_PATH_AND_BRIDGES[fladeId]` (`pathLabels.length === bridges.length`).
3. Verificér lokalt på `http://localhost:5175/Dansk/#/da/grammatik_sansning` (og deploy kun live når brugeren beder om det eller linker til `https://lingcog.github.io/...`).
