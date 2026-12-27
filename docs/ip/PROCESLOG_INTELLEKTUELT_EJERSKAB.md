# Detaljeret proceslog — Intellektuelt ejerskab & ansvarsfordeling (`Lingcog/Dansk`)

- **Ophavsmand & faglig arkitekt:** Mikael Fabrin (cand.mag. i lingvistik · GitHub: `Lingcog`)
- **Repository:** `https://github.com/Lingcog/Dansk.git` (`539` commits fra `2026-03-09` til `2026-12-24`)
- **Formål:** Kort, trinvis proceslog over samtlige 12 flader med tydelig skelnen mellem forfatterens lingvistiske/pædagogiske styring og AI's tekniske udførelse. Supplerer oversigten i [INTELLEKTUELT_EJERSKAB_LOG.md](INTELLEKTUELT_EJERSKAB_LOG.md).
- **Verifikation:** Hver git-hash i kolonne 1 kan efterprøves uafhængigt via `git show <hash>`.

---

## 1. Lær nye ord

| Trin (Dato · Hash) | Forfatterens initiativ, spørgsmål & revision | AI's konkrete bidrag | Resultat / beslutning |
|---|---|---|---|
| **1.1 Grundstruktur**<br>`2026-03-09 21:02` · `46bf052` | Forfatteren formulerede konceptet for hverdagsnær ordforrådstræning opdelt efter temaer og ordklasser. | Implementerede `WordLearningView.js` og første ordkort/visninger. | Grundfladen *Lær nye ord* etableret. |
| **1.2 Flersproget verbums-hub**<br>`2026-03-17 07:33` · `a5c3c4d` | Forfatteren krævede modersmålsstøtte for at sænke indgangstærsklen for begyndere. | Oversatte *Lær danske verber* og menuen til 14 sprog (inkl. tysk). | 14-sprogs ramme indført (senere udvidet til 18 sprog). |
| **1.3 Top 100 substantiver & verber i vrimlebilleder**<br>`2026-10-12 07:40` · `244f4b5`<br>`2026-10-13 16:22` · `e81936b` | Forfatteren designede visuel ordindlæring via 5 hverdags-vrimlebilleder (*Byrummet, Køkkenet, Kontoret, Naturen, Stationen*) med synonymer og antonymer. | Genererede vrimlebilleder, hotspot-koordinater, kode til 5 scener × 20 ord samt 7 opgavetyper (`f6e8542`, `7bac042`). | 100 substantiver og 100 verber forankret i konkrete, visuelle hverdagsmiljøer. |
| **1.4 Kvalitets- og sprogrevision**<br>`2026-10-15 09:09` · `a16e9a3`<br>`2026-10-16 11:06` · `4a20fe6` | Forfatteren korrigerede to fejl: lydknappen skulle kun afspille målordet (ikke hele bøjningsrækken), og spørgsmål i opgave 2 skulle forblive på dansk. | Rettede TTS-logik, fjernede unødig oversættelse i opgave 2 og fjernede overflødig regelboks (`1ba0f1e`). | Skarpere målsprogsfokus uden kognitiv støj. |
| **1.5 Sprogets Byggeplads**<br>`2026-10-16 12:24` · `5ad849a`<br>`2026-10-16 12:43` · `79b6317` | Forfatteren skabte metaforen *Sprogets Byggeplads* til at samle ordklasserne visuelt i én indgang. | Byggede interaktivt vrimlebillede med 5 klikbare hotspots i `WordLearningView.js`. | Visuel ordklasse-hub som samlet indgang til ordforrådsarbejdet. |

---

## 2. Træn udtale

| Trin (Dato · Hash) | Forfatterens initiativ, spørgsmål & revision | AI's konkrete bidrag | Resultat / beslutning |
|---|---|---|---|
| **2.1 Grundflade & egne sætninger**<br>`2026-09-03 22:07` · `d476ab4`<br>`2026-09-03 22:32` · `3c7a85e` | Forfatteren definerede dansk udtaletræning med fokus på konsonantlenisering (D, R, G) og leverede egne målsætninger. | Implementerede `UdtaleMenuView.js` og `UdtaleView.js` med Web Speech API og hints. | Første fungerende udtaletræner i appen. |
| **2.2 Niveauinddeling & G som w-lyd**<br>`2026-09-04 15:43` · `efbd6ac`<br>`2026-09-04 16:31` · `4afd835` | Forfatteren opdelte øvelserne i *Lette* og *Svære* (6 sætninger pr. kriterium) og erstattede AI-forslag med egne sætninger inkl. *G som w-lyd*. | Omstrukturerede data og rettede manglende oversættelsesnøgler (`6761cba`, `ad6129b`). | Fonetisk præcis opdeling i to sværhedsgrader. |
| **2.3 Pædagogisk slankning af tips**<br>`2026-09-05 09:43` · `fdda43e`<br>`2026-09-05 10:24` · `0843b33` | Forfatteren reviderede alle fonetiske hints for D, R og G og bad om at skjule tunge forklaringsbokse på D-kategorierne (`c0d8320`, `b106165`). | Opdaterede alle forklaringstekster og oversatte udtaletips og menukort til 16 sprog (`f8d8182`, `c23bc27`). | Korte, præcise udtaletips uden teksttunge bokse. |
| **2.4 Kontrastiv udtale & dialog-udtale**<br>`2026-10-14 08:21` · `09befd9`<br>`2026-11-26 09:42` · `2f12439` | Forfatteren flyttede dialog-udtale ind under *Træn udtale* uden puslespil (`73c859f`) og tilføjede kontrastiv udtale (blødt d, y/ø/å, dansk r, stød). | Implementerede ren trinvis dialog-udtale og kontrastiv sprogtræner. | Direkte udtaletræning i autentiske hverdagsreplikker. |

---

## 3. Målrettet træning (spørgsmål — baseret på forfatterens kandidatspeciale)

| Trin (Dato · Hash) | Forfatterens initiativ, spørgsmål & revision | AI's konkrete bidrag | Resultat / beslutning |
|---|---|---|---|
| **3.1 Specialebaseret grundmodel**<br>`2026-09-03 22:07` · `d476ab4` | Forfatteren omsatte resultater og typologi fra sit lingvistiske kandidatspeciale om danske spørgsmål til interaktive øvelser. | Implementerede `TraenSporgsmalMenuView.js`, `SporgsmalInteractiveView.js` og `SporgsmalOrdstillingView.js`. | Specialets spørgsmålsmodel digitaliseret i appen. |
| **3.2 Hv-semantik på 17 sprog**<br>`2026-10-14 22:51` · `1c873ff` | Forfatteren adskilte semantisk forståelse af hv-ord fra syntaktisk ordstilling i spørgsmål og bad om 17-sprogs støtte. | Oversatte instruktioner og semantiske forklaringer til 17 sprog. | Klar skelnen mellem hv-ords betydning og ordstilling. |
| **3.3 6 målrettede spor**<br>`2026-10-26 22:46` · `f25922a` | Forfatteren designede 6 progressive spor med både semantiske opgaver, ja/nej-spørgsmål og ordstilling. | Implementerede `TraenSporgsmalTrackView.js` med alle 6 spor. | Fuld, progressiv træningsbane for spørgsmålsdannelse. |
| **3.4 Mestringskrav (gating)**<br>`2026-10-27 14:56` · `063d85a`<br>`2026-10-27 15:33` · `ed88c7d` | Forfatteren besluttede at placere *Målrettet træning* øverst og kræve 100 % gennemførelse før historiesporene åbnes. | Flyttede kortet og tilføjede låse-/oplåsningslogik i UI og `localStorage`. | Pædagogisk rækkefølge sikret: formmestring før fri brug. |

---

## 4. Lav spørgsmål

| Trin (Dato · Hash) | Forfatterens initiativ, spørgsmål & revision | AI's konkrete bidrag | Resultat / beslutning |
|---|---|---|---|
| **4.1 Produktionsflade**<br>`2026-03-09 23:26` · `5d5386b` | Forfatteren ønskede en aktiv produktionsflade, hvor kursister selv danner danske spørgsmål med visuel støtte. | Oprettede `LavSporgsmalView.js`, tilføjede illustration (`c6b2927`) og flersprogsstøtte (`c3509c2`). | Selvstændig produktionsflade til spørgsmålsdannelse. |
| **4.2 Kobling til Målrettet træning**<br>`2026-10-27 14:56` · `063d85a` | Forfatteren koblede *Lav spørgsmål* sammen med *Målrettet træning* og historiespor (fx *Anna*). | Opdaterede navigation og progression på tværs af de to flader (`ed88c7d`). | Sammenhængende forløb fra styret træning til egen produktion. |

---

## 5. Talemåder & mønstre

| Trin (Dato · Hash) | Forfatterens initiativ, spørgsmål & revision | AI's konkrete bidrag | Resultat / beslutning |
|---|---|---|---|
| **5.1 Progressivt talemåde-modul**<br>`2026-08-29 15:06` · `7f43bbc` | Forfatteren ville gøre danske idiomer begribelige gennem billedsprog og trinvis opbygning frem for udenadslære. | Implementerede `TalemaaderView.js` og oversatte modulet (`dd7026d`). | Modul til faste danske udtryk og billedsprog. |
| **5.2 Scrollytelling-format (Løsning 3)**<br>`2026-09-29 14:17` · `5d7cfa5`<br>`2026-09-30 13:09` · `7220d6a` | Forfatteren leverede egne PDF-slides (*Ugler i mosen*, *Armene ned*) og valgte et flersproget HTML-scrollytelling-format (kodificeret i skill `pdf-idiom-html`). | Ombyggede forfatterens slides til interaktive, flersprogede scrollytelling-visninger. | Standardiseret visuel skabelon for danske talemåder. |

---

## 6. Hvorfor bruger vi grammatik

| Trin (Dato · Hash) | Forfatterens initiativ, spørgsmål & revision | AI's konkrete bidrag | Resultat / beslutning |
|---|---|---|---|
| **6.1 Kognitiv grounding**<br>`2026-03-13 23:44` · `c6f3ac5` | Forfatteren omsatte Langackers *grounding*-teori til spørgsmålet *»Hvordan bygger man en sætning?«* med visuel forankring i tid og reference. | Implementerede `GroundingView.js` med trinvis visuel opbygning. | Teoretisk kognitiv lingvistik gjort konkret for kursister. |
| **6.2 Redaktionel finjustering af eksempler & animation**<br>`2026-03-14 09:07` · `0affe4e` – `09:56` · `8310870` | Forfatteren styrede eksempelvalg og timing i 7 hurtige revisioner: skiftede *Hund* → *Mand* → *Barn* (`70740ab`), fjernede *nu* (`3e1a19d`) og kædede fokus- og tidslinjeanimationer (`f7a843e`). | Udførte hver ændring i SVG/CSS-animationer og tilføjede bestemthedstrin (`b183116`). | Stram, forfatterstyret visuel demonstration af grounding. |
| **6.3 Force Dynamics (modalverber)**<br>`2026-03-14 10:12` · `848d114` | Forfatteren introducerede Talmys *Force Dynamics* til at forklare danske modalverber som kræfter frem for tørre regler. | Byggede `ModalForceView.js` med kraft-vektorer og dynamiske animationer (`b1287a1`). | Unik, forskningsbaseret modalverbums-visualisering. |
| **6.4 17 sprog & nordisk minimalisme**<br>`2026-10-26 04:42` · `6978da9`<br>`2026-11-06 06:08` · `4537f1e` | Forfatteren krævede fuld flersprogsstøtte og senere opstramning til rolig skandinavisk æstetik uden emojis. | Oversatte alle 5 trin til 17 sprog og fjernede emojis/visuel støj. | Samlet, moden flade *Hvorfor bruger vi grammatik*. |

---

## 7. Verbernes tider

| Trin (Dato · Hash) | Forfatterens initiativ, spørgsmål & revision | AI's konkrete bidrag | Resultat / beslutning |
|---|---|---|---|
| **7.1 Kontrastiv tidstræning**<br>`2026-10-13 21:01` · `ca92116`<br>`2026-10-21 10:56` · `06bb0c6` | Forfatteren introducerede nutid vs. datid i kontekst og besluttede, at hints kun skulle vises i opgave 1–5 for gradvis selvstændighed. | Implementerede opgaveforløb og betinget hint-visning. | Stilladseret overgang fra hjælp til selvstændig bøjning. |
| **7.2 4-tiders hub**<br>`2026-11-08 16:36` · `71f17ce` | Forfatteren samlede de danske verbal-tider i en dedikeret grammatik-hub. | Byggede `VerberGrammatikHubView.js` og `VerberTider4View.js`. | Samlet træningsindgang for verbernes tider. |
| **7.3 Overførsel af `@sansning`-æstetik & pædagogik**<br>`2026-12-19 20:47` · `e79fb9d` | Forfatteren bemærkede, hvor behagelig `@sansning`-fladen var for øjnene, og bad om forslag til at overføre grafik og pædagogik til *Verbernes tider* — og godkendte planen. | Omlagde begge views til nordisk skifer/petrol, 1 opgave ad gangen, skjult `? Hvorfor?` og fejlspejling. | Roligere, mere fokuseret opgaveoplevelse uden svarlækage. |

---

## 8. Samtaletræning

| Trin (Dato · Hash) | Forfatterens initiativ, spørgsmål & revision | AI's konkrete bidrag | Resultat / beslutning |
|---|---|---|---|
| **8.1 Grundlæggende hverdagsdialoger & AI-feedback**<br>`2026-03-09 21:02` · `46bf052`<br>`2026-09-05 10:32` · `29c5bc7` | Forfatteren ønskede samtaletræning med målrettet, ikke-overvældende grammatikfeedback (maks. 3 konkrete hints ad gangen, `bd0196e`). | Byggede `SamtaleTraeningView.js`, regelbaseret grammatiktjek (manglende artikel, subjekt, verbum, `8048a2f`) og manuel feedback-knap. | Konstruktiv samtale-feedback tilpasset sprogskoleniveau. |
| **8.2 Autentiske hverdags- og arbejdsdialoger**<br>`2026-10-14 09:36` · `ef301a0`<br>`2026-10-14 12:01` · `db3893f` | Forfatteren opbyggede realistiske scenarier (*Lægen*, *Chefen*, *Præsenter dig*, *Bilværksted*, *Storkøkken*) og fjernede stressende procent-badges (`a717eb6`). | Implementerede dialogvisningerne og oversatte *Præsenter dig* til alle 18 sprog inkl. RTL (`e79fb9d`). | Virkelighedsnære dialoger til hverdags- og arbejdsliv. |
| **8.3 Dansk pragmatik: Småord & høflighed**<br>`2026-11-19 14:01` · `96ac878`<br>`2026-11-19 14:35` · `916c882` | Forfatteren indførte pragmatisk samtaleanalyse (*ja/jo/nej*, *præcis/lige*, *ej/vist* samt *Høflighed på dansk* med 20 udtryk i vrimlebillede). | Byggede `SamtaleSmaaordView.js`, `SamtaleHoeflighedView.js` og koblede autentiske videoeksempler ind. | Særlig lingvistisk styrke: dansk samtalepragmatik. |
| **8.4 Mobil-ergonomi i samtale-fanen**<br>`2026-12-16 22:00` · `818d81b`<br>`2026-12-17 11:32` · `42032fc` | Forfatteren testede på mobil og krævede sticky svarevindue i *Juletræet med sin pynt*, så man kan se sin igangværende sætning under skrivning. | Gjorde boksen sticky og rettede `overflow-x: hidden` → `clip` efter forfatterens mobiltest. | Fungerende mobilvenlig samtaleopbygning. |

---

## 9. Ordstilling

| Trin (Dato · Hash) | Forfatterens initiativ, spørgsmål & revision | AI's konkrete bidrag | Resultat / beslutning |
|---|---|---|---|
| **9.1 Første ordstillingsøvelse**<br>`2026-03-10 07:40` · `b223043`<br>`2026-03-10 12:59` · `7de4a95` | Forfatteren indførte farvekodet ordstillingstræning med pædagogisk feedback på dansk V2-syntaks. | Implementerede `OrdstillingView.js` og oversatte instruktioner. | Grundlæggende ordstillingstræner etableret. |
| **9.2 Trinvis intro & Model A-terminologi**<br>`2026-10-12 07:40` · `244f4b5` | Forfatteren udformede en trinvis *Ordstilling Intro* (Del 1, Del 2 & Tid) med ensartede grammatiske betegnelser (Model A). | Byggede `OrdstillingIntroView.js`. | Klarere begynderindgang til dansk syntaks. |
| **9.3 Holdningsadverbier & 7 dele**<br>`2026-10-28 05:46` · `1a8cb56` | Forfatteren udvidede forløbet til 7 adskilte dele inkl. placering af holdningsadverbier i Del 4. | Rettede fanevisning på alle skærmstørrelser og implementerede de 7 dele. | Komplet, farvekodet ordstillingsprogression. |

---

## 10. Grammatik og min sansning af verden

| Trin (Dato · Hash) | Forfatterens initiativ, spørgsmål & revision | AI's konkrete bidrag | Resultat / beslutning |
|---|---|---|---|
| **10.1 Embodied grammar-koncept**<br>`2026-11-12 11:58` · `52bc8f4` | Forfatteren udtænkte et originalt koncept, der forankrer grammatiske kontraster direkte i kroppens sansning af verden (uden fagjargon). | Oprettede `GrammatikSansningView.js` med split-stage vrimlebilleder. | Ny, selvstændig kognitiv-lingvistisk hovedflade. |
| **10.2 Terminologi- og mediekorrektion**<br>`2026-11-12 12:55` · `f479d00`<br>`2026-11-12 14:36` · `fdd11ee` | Forfatteren afviste AI's *yin/yang*-begreber (skiftede til *væren/stilstand* vs. *tilblivelse/forvandling*), fjernede al TTS/lyd og krævede emoji-sanering (`5dc8ac1`). | Omskrev tekster, fjernede lydknapper og strammede designet til nordisk skifer. | Fuld overensstemmelse med forfatterens faglige tone og æstetik. |
| **10.3 Social deiksis & 24 stationer**<br>`2026-11-13 00:32` · `9be6594`<br>`2026-12-15 22:20` · `05e4568` | Forfatteren udbyggede Station 2.6 (*Social deiksis*: datid som høflighed, fx *»Var der andet?«*) og samlede 5 hovedflader / 24 stationer med visuel sti og broer. | Udrullede slankt SVG-lab med fejlspejling over alle 24 stationer og gemte forfatterens arkitektur i `.agents/skills/sansning/SKILL.md` (`5c8a529`). | Genbrugelig, dokumenteret `@sansning`-arkitektur. |

---

## 11. Ord og min sansning af verden

| Trin (Dato · Hash) | Forfatterens initiativ, spørgsmål & revision | AI's konkrete bidrag | Resultat / beslutning |
|---|---|---|---|
| **11.1 Kropslig semantik i ordforråd**<br>`2026-12-16 15:10` · `c59b2a4` | Forfatteren overførte sansningsprincippet fra grammatik til ordforråd: fra fysisk grundbetydning (fx *holde*) til metaforisk hverdagsbrug. | Byggede `OrdSansningView.js`, panoramabilleder og 3-trins struktur. | Første udgave af *Ord og min sansning af verden*. |
| **11.2 DDO-analyse & valg af Spor C**<br>`2026-12-17 11:32` · `42032fc` | Forfatteren udfordrede Trin 3 ved at bede om en test på alle betydninger af *holde* i Den Danske Ordbog, pegede på værdien af små meningsbærende historier i ordtilegnelse og valgte **Spor C** (*Mærk kraften i ordet*). | Gennemgik DDO-opslagene for samtlige 8 kerneord, omsatte dem til 3 kognitive lag og fremlagde forskningsstøtte (kognitiv semantik/SLA). | Autentisk, ordbogsforankret og kognitivt sammenhængende Trin 3. |
| **11.3 Opgradering af *Byg broen* (Model 2) & lærer-vejledning**<br>`2026-12-17 11:32` · `42032fc` | Forfatteren kritiserede *Byg bro* for at være for let, valgte **Model 2**, bad om en forskningsmotiveret brugervejledning til undervisere og valgte ny NotebookLM-introvideo. | Implementerede Model 2, udarbejdede `public/ord_sansning_vejledning.html` med screenshots, synkroniserede danske undertekster via Whisper og satte localhost-lås. | Underviserklar dokumentation og højere kognitiv udfordring. |

---

## 12. H.C. Andersen (forklaringsbokse, opgaver og nutidige dialoger)

| Trin (Dato · Hash) | Forfatterens initiativ, spørgsmål & revision | AI's konkrete bidrag | Resultat / beslutning |
|---|---|---|---|
| **12.1 Oversættelsesfri eventyrlæsning**<br>`2026-10-25 19:10` · `5c4d6e3`<br>`2026-10-25 23:13` · `91c1f34` | Forfatteren fastlagde kongstanken: eventyr læses 100 % på dansk uden oversættelse, støttet af vrimlebilleder, farvekodede ordklasser og scenetro billeder (fx flytning af *død krage* til Del 2). | Implementerede `HCAndersenView.js`, vrimlebilleder og `KlodsHansVisualSentence1Lab.js` (`c86a679`). | Grundmodel for oversættelsesfri læsning i appen. |
| **12.2 *Grantræet*: 3-lags transfer & 18 sprog**<br>`2026-12-03 14:54` · `e846a37`<br>`2026-12-13 13:45` · `e9f81ed` | Forfatteren designede 3-lags opgaveprogression (Lag A eventyr → Lag B nutidstransfer → Lag C grammatikkens funktion) med modersmålsstøtte kun i opgaverammen og fokusord-gloser først *efter* svaret. | Udbyggede Del 1–3 til 60 opgaver pr. del med `diagramFocus`, hjælpe-spejl og 18-sprogs paritet inkl. RTL (`593308b`). | Skarp adskillelse mellem rent dansk læsestof og flersproget kognitiv transfer. |
| **12.3 *Fra eventyr til nutiden* (dialogværksted)**<br>`2026-12-13 23:03` · `5d2084b` | Forfatteren skabte transfer-værkstedet: bevar eventyrets verber, adjektiver, adverbier og sammenhængsord, men skift kulissen ud med moderne hverdag (bolig, arbejde, transport, familie). | Byggede `GrantraeetNutidenWorkshop.js` med 9 personer, 4 stilladserede trin, 45 dialoger og ord-rygsæk. | Kontekstuel transfer fra litteratur til levende hverdagssprog. |
| **12.4 Forfatterens 6 principper for forklaringsbokse (`@andersen`)**<br>`2026-12-16 21:58` · `1bbd6fd` | Gennem 15+ konkrete enkeltrettelser i *Grantræet* udledte og godkendte forfatteren 6 faste principper: korte danske mærkater på symboler, ingen dobbelt overskrift, ingen `vs.`-billeder, ingen parenteser, kun pil ved bevægelse + rødt `✕` ved negation, naturlige chunks. | Udrullede principperne i *Grantræet* Del 1–3 og dokumenterede dem i `.agents/skills/andersen/SKILL.md`. | DU1/DU2-valideret standard for visuelle forklaringsbokse. |
| **12.5 *Klods-Hans* A1/A2-deling, 3 hverdagsscenarier & 1:1 symbol-revision**<br>`2026-12-20` – `2026-12-24` (lokalt arbejdstræ) | Forfatteren bad om A1-prosa parallelt med A2, definerede 66 A1-opgavekriterier, afgrænsede *Fra eventyr til nutiden* til 3 realistiske Del 1-scenarier (*Amira, Yusuf, Sara*), og kritiserede derefter AI's brug af generiske tekstbånd i A1-forklaringsboksene. | Implementerede A1/A2-vælger, `klods_hans_a1_del1.js`, `KlodsHansNutidenWorkshop.js` og ombyggede efter forfatterens kritik samtlige 68 A1-bokse i Del 1–3 til rene symboler med vedhæftede ord (`KlodsHansA1VisualNodes.js`). | Fuld A1/A2-struktur i *Klods-Hans* med 1:1 symbol-forklaringsbokse uden tekstbånd. |
