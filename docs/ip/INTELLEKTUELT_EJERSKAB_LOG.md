# Log over intellektuelt ejerskab — *Dansk*-appen (`Lingcog/Dansk`)

- **Ophavsmand & faglig arkitekt:** Mikael Fabrin (cand.mag. i lingvistik · GitHub: `Lingcog`)
- **Repository:** `https://github.com/Lingcog/Dansk.git`
- **Periode dokumenteret:** `2026-03-09 21:02:47 +0100` – `2026-12-24` (`539` kryptografisk hashede git-commits på `main`)
- **Log oprettet:** `2026-12-24`

---

## Arbejdsdeling: Menneskelig ophavsret vs. AI-støtte

| Dimension | Ophavsmand (Mikael Fabrin) | AI-assistent (værktøj) |
|---|---|---|
| **Lingvistisk & pædagogisk design** | Koncept, udvælgelse af fænomener, kognitive modeller (grounding, force dynamics, kropslig sansning, specialebaseret spørgsmålsprogression, oversættelsesfri læsning + transfer), eksempelvalg, fejlspejl, niveau- og sprogpolitik. | Ingen selvstændig faglig styring; udfører forfatterens specifikationer og tilretninger. |
| **Redaktionel kontrol & kuratering** | Løbende kritisk gennemgang, afvisning/omlægning af uhensigtsmæssige løsninger, fastholdelse af principper i egne arbejds-skills (`.agents/skills/`). | Teknisk implementering (JS/HTML/CSS/SVG), oversættelsesudkast på 18 sprog og billedgenerering efter instruks. |

---

## Verificeret tidslinje for de 12 flader (git-historik)

Alle tidsstempler og commit-hashes kan verificeres uafhængigt med `git show <hash>`.

### 1. Lær nye ord
- **Første commit:** `2026-03-09 21:02:47 +0100` (`46bf052`) — *Initial commit of Gratisapp* (`src/views/WordLearningView.js`, 22 commits).
- **Vigtige milepæle:**
  - `2026-03-17 07:33:08 +0100` (`a5c3c4d`) — *Lær danske verber* og menu oversat til 14 sprog.
  - `2026-10-12 07:40:36 +0200` (`244f4b5`) — Top 100 substantiver med vrimlebilleder (*Byrummet*, *Køkkenet*).
  - `2026-10-13 16:22:27 +0200` (`e81936b`) — 100 verber over 3 vrimlebilleder med synonymer/antonymer.
  - `2026-10-16 14:11:07 +0200` (`1ba0f1e`) — Redaktionel oprydning af UI i `WordLearningView`.
- **Fagligt ejerskab:** Ordklassebaseret vrimlebillede-didaktik, semantiske relationer (synonymer/antonymer) og visuel forankring i hverdagsmiljøer.

### 2. Træn udtale
- **Første commit:** `2026-09-03 22:07:49 +0200` (`d476ab4`) — `src/views/UdtaleMenuView.js` & `src/views/UdtaleView.js` (19 commits samlet).
- **Vigtige milepæle:**
  - `2026-09-03 22:23:47 +0200` (`6660edb`) & `22:32:06` (`3c7a85e`) — Forfatterens egne udtalesætninger.
  - `2026-09-04 15:43:15 +0200` (`efbd6ac`) & `16:31:58` (`4afd835`) — Opdeling i *Lette* og *Svære* øvelser, lenisering af D, R og G (inkl. *G som w-lyd*).
  - `2026-09-05 09:43:18 +0200` (`fdda43e`) – `10:24:12` (`0843b33`) — Pædagogisk finpudsning af D-, R- og G-forklaringer.
  - `2026-09-05 16:00:42 +0200` (`f8d8182`) & `2026-11-26 09:42:29 +0100` (`2f12439`) — 16-sprogs tips + kontrastiv udtaletræner (*blødt d, y/ø/å, dansk r, stød*).
- **Fagligt ejerskab:** Fonetisk/fonologisk progression for dansk konsonantlenisering (D, R, G) og brugervalgte sætninger.

### 3. Målrettet træning (spørgsmål — baseret på forfatterens kandidatspeciale)
- **Første commit:** `2026-09-03 22:07:49 +0200` (`d476ab4`) — `src/views/TraenSporgsmalMenuView.js`, `SporgsmalInteractiveView.js`, `SporgsmalOrdstillingView.js`.
- **Vigtige milepæle:**
  - `2026-10-14 22:51:49 +0200` (`1c873ff`) — *Betydning af Hv-ord* og *Ordstilling i spørgsmål* på 17 sprog.
  - `2026-10-26 22:46:26 +0100` (`f25922a`) — `src/views/TraenSporgsmalTrackView.js`: 6 spor med semantiske, ja/nej- og ordstillingsopgaver.
  - `2026-10-27 14:56:32 +0100` (`063d85a`) & `15:33:41` (`ed88c7d`) — Gating-krav (100 % gennemført i *Målrettet træning* før historiespor åbnes).
- **Fagligt ejerskab:** Direkte pædagogisk omsætning af forfatterens lingvistiske kandidatspeciale i spørgsmålsdannelse, hv-semantik og ordstilling.

### 4. Lav spørgsmål
- **Første commit:** `2026-03-09 23:26:30 +0100` (`5d5386b`) — `src/views/LavSporgsmalView.js` (12 commits).
- **Vigtige milepæle:**
  - `2026-03-09 23:28:44 +0100` (`c6b2927`) – `23:58:20` (`c3509c2`) — Illustration og flersprogsstøtte.
  - `2026-10-27 14:56:32 +0100` (`063d85a`) & `15:33:41` (`ed88c7d`) — Sammenkobling med *Målrettet træning* og historiespor.
- **Fagligt ejerskab:** Stilladseret produktionstræning i spørgsmålsdannelse koblet med progression fra *Målrettet træning*.

### 5. Talemåder & mønstre
- **Første commit:** `2026-08-29 15:06:47 +0200` (`7f43bbc`) — `src/views/TalemaaderView.js` (11 commits): progressivt talemåde-modul.
- **Vigtige milepæle:**
  - `2026-09-09 16:10:44 +0200` (`dd7026d`) — Flersproget udbygning af talemåder.
  - `2026-09-29 14:17:39 +0200` (`5d7cfa5`) — *Ugler i mosen* scrollytelling-format.
  - `2026-09-30 13:09:11 +0200` (`7220d6a`) — *Armene ned* scrollytelling-format.
- **Fagligt ejerskab:** Kognitiv-semantisk billedliggørelse af danske idiomer og faste sprogmønstre i interaktiv scrollytelling.

### 6. Hvorfor bruger vi grammatik
- **Første commit:** `2026-03-13 23:44:49 +0100` (`c6f3ac5`) — `src/views/GroundingView.js` (29 commits): *Hvordan bygger man en sætning?*
- **Vigtige milepæle:**
  - `2026-03-14 09:07:03 +0100` (`0affe4e`) – `10:04:26` (`b183116`) — Fokus-, tidslinje- og bestemthedsanimationer (kognitiv grounding).
  - `2026-03-14 10:12:53 +0100` (`848d114`) — `src/views/ModalForceView.js` (19 commits): *Force Dynamics* (Talmy) visualiseret til modalverber.
  - `2026-10-25 12:12:46 +0200` (`b1287a1`) & `2026-10-26 04:42:58 +0100` (`6978da9`) — Dynamiske kognitive animationer + oversættelse til 17 sprog.
  - `2026-11-06 06:08:02 +0100` (`4537f1e`) — Nordisk designopstramning uden emojis.
- **Fagligt ejerskab:** Direkte anvendelse af kognitiv grammatik (Langackers *grounding* og Talmys *force dynamics*) som visuel introduktion til grammatikkens funktion.

### 7. Verbernes tider
- **Første commit:** `2026-10-13 21:01:26 +0200` (`ca92116`) — Nutid vs. datid-træning i verbumsmodulet.
- **Vigtige milepæle:**
  - `2026-11-08 16:36:17 +0100` (`71f17ce`) — `src/views/VerberGrammatikHubView.js` & `src/views/VerberTider4View.js` (4 tider i samlet hub).
  - `2026-12-19 20:47:11 +0100` (`e79fb9d`) — Nordisk `@sansning`-opgradering af *Verbernes tider* med 1-opgave-ad-gangen, skjult regel og fejlspejling.
- **Fagligt ejerskab:** Funktionel og visuel kontrast mellem de danske verbal-tider uden tørre paradigmepug.

### 8. Samtaletræning
- **Første commit:** `2026-03-09 21:02:47 +0100` (`46bf052`) — `src/views/SamtaleTraeningView.js` & `HverdagssamtaleView.js`.
- **Vigtige milepæle:**
  - `2026-09-03 22:07:49 +0200` (`d476ab4`) & `2026-09-05 10:32:24 +0200` (`29c5bc7`) — AI-samtale med regelbaseret grammatikfeedback (`AiConversationArbejdeView.js`).
  - `2026-10-14 09:36:13 +0200` (`ef301a0`) – `12:01:16` (`db3893f`) — Rigtige hverdagsdialoger (*Lægen*, *Chefen*, *Præsenter dig*).
  - `2026-11-19 14:01:20 +0100` (`96ac878`) & `14:35:56` (`916c882`) — Pragmatik: *Småord/smålyde* (`ja/jo/nej`) og *Høflighed på dansk* (`SamtaleHoeflighedView.js`).
  - `2026-12-19 20:47:11 +0100` (`e79fb9d`) — *Præsenter dig*-dialog oversat til alle 18 sprog inkl. RTL.
- **Fagligt ejerskab:** Samtaleanalytisk og pragmatisk tilgang til dansk hverdagskommunikation (småord, høflighedsstrategier, udtale i kontekst).

### 9. Ordstilling
- **Første commit:** `2026-03-10 07:40:39 +0100` (`b223043`) — `src/views/OrdstillingView.js` (21 commits).
- **Vigtige milepæle:**
  - `2026-03-10 12:59:44 +0100` (`7de4a95`) — Pædagogisk feedback og refaktorering.
  - `2026-10-12 07:40:36 +0200` (`244f4b5`) — `src/views/OrdstillingIntroView.js` (17 commits): trinvis intro med Model A grammatiktermer.
  - `2026-10-28 05:46:08 +0100` (`1a8cb56`) — 7 særskilte dele inkl. holdningsadverbier og V2-inversion.
- **Fagligt ejerskab:** Farvekodet felt- og V2-syntaksdidaktik tilpasset voksne andetsprogslærere.

### 10. Grammatik og min sansning af verden
- **Første commit:** `2026-11-12 11:58:55 +0100` (`52bc8f4`) — `src/views/GrammatikSansningView.js` (14 commits): dikotomiske vrimlebilleder på tværs af sansestationer.
- **Vigtige milepæle:**
  - `2026-11-12 14:36:39 +0100` (`fdd11ee`) — Bevidst fravalg af TTS/lyd for rolig visuel kognition.
  - `2026-12-15 22:20:18 +0100` (`05e4568`) — Fuld 5-hovedfladers / 24-stationers progression med interaktivt SVG-lab og fejlspejl.
  - `2026-12-15 23:57:08 +0100` (`5c8a529`) — Kodificering af forfatterens principper i `.agents/skills/sansning/SKILL.md`.
- **Fagligt ejerskab:** Originalt pædagogisk koncept bygget på *embodied cognition* (kropslig sansning → grammatiske kontraster i hverdagsdansk uden fagjargon).

### 11. Ord og min sansning af verden
- **Første commit:** `2026-12-16 15:10:16 +0100` (`c59b2a4`) — `src/views/OrdSansningView.js` (3 commits).
- **Vigtige milepæle:**
  - `2026-12-17 11:32:22 +0100` (`42032fc`) — Trin 3 (*Mærk kraften i ordet* baseret på DDO-opslag + *Byg broen* Model 2), introduktionsvideo med undertekster og forskningsbaseret lærer-brugervejledning (`public/ord_sansning_vejledning.html`).
- **Fagligt ejerskab:** Kognitiv-leksikalsk betydningsudvidelse (fra kropslig grundbetydning til metaforisk hverdagsbrug) dokumenteret mod Den Danske Ordbog og andetsprogsforskning.

### 12. H.C. Andersen (forklaringsbokse, opgaver og nutidige dialoger)
- **Første commit:** `2026-10-25 19:10:13 +0100` (`5c4d6e3`) — `src/views/HCAndersenView.js` (35 commits).
- **Vigtige milepæle:**
  - `2026-11-24 13:57:48 +0100` (`c86a679`) — `src/components/KlodsHansVisualSentence1Lab.js` (11 commits): visuelle forklaringsbokse og vrimlebillede-spotlights.
  - `2026-12-04 09:40:31 +0100` (`8336c8c`) & `2026-12-13 13:45:19 +0100` (`e9f81ed`) — *Grantræet* Del 1–3 med 3-lags opgaveprogression (Lag A/B/C), interaktive grammatikdiagrammer og 18 sprog.
  - `2026-12-13 23:03:37 +0100` (`5d2084b`) — `src/components/GrantraeetNutidenWorkshop.js`: *Fra eventyr til nutiden* (kontekstuel transfer til 9 nutidige hverdagsdialoger).
  - `2026-12-16 21:58:34 +0100` (`1bbd6fd`) — Forfatterens 6 DU1/DU2-validerede principper for forklaringsbokse kodificeret i `.agents/skills/andersen/SKILL.md`.
  - `2026-12-20` – `2026-12-24` (lokalt arbejdstræ) — A1/A2-niveauvælger i *Klods-Hans* Del 1–3, 66 A1-opgaver, 3 nutidsscenarier (`KlodsHansNutidenWorkshop.js`) samt 68 1:1 symbol-forklaringsbokse uden tekstbånd (`KlodsHansA1VisualNodes.js`).
- **Fagligt ejerskab:** Helhedskonceptet *oversættelsesfri eventyrlæsning + symbol-forklaringsbokse (0 % oversættelse) + 3-lags kognitiv transfer til nutidige hverdagsdialoger*.

---

## Uafhængig verifikation
For at dokumentere dato, tidsstempel og indhold for enhver milepæl over for tredjepart køres i repository-roden:
```bash
git log --reverse --stat -- <filsti>
git show <commit-hash>
```
