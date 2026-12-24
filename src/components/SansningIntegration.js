import { baseUrl } from '../utils/config.js';
import { SANSNING_SLIM_OVERRIDES, SANSNING_PATH_AND_BRIDGES } from '../utils/sansning_slim_config.js';

const SANSNING_DONE_KEY = 'sansning_completed_stations_v1';
function getCompletedStationsSet() {
    try {
        const raw = typeof sessionStorage !== 'undefined' ? sessionStorage.getItem(SANSNING_DONE_KEY) : null;
        return new Set(raw ? JSON.parse(raw) : []);
    } catch {
        return new Set();
    }
}
function markSansningStationDone(num) {
    if (!num) return;
    try {
        const set = getCompletedStationsSet();
        set.add(num);
        if (typeof sessionStorage !== 'undefined') {
            sessionStorage.setItem(SANSNING_DONE_KEY, JSON.stringify([...set]));
        }
    } catch { /* ignore */ }
}
function isSansningStationDone(num) {
    return getCompletedStationsSet().has(num);
}

function renderSansningVisualPathHtml(flade, activeIdx, attrName = 'data-tl-st') {
    const cfg = SANSNING_PATH_AND_BRIDGES[flade.id];
    const labels = (cfg && cfg.pathLabels) || flade.stations.map(s => s.short);
    const doneSet = getCompletedStationsSet();
    const checkSvg = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;
    return `
        <div class="si-visual-path" role="navigation" aria-label="Visuel sti i ${flade.shortTitle}">
            ${flade.stations.map((s, idx) => {
                const isActive = idx === activeIdx;
                const isDone = doneSet.has(s.num);
                const label = labels[idx] || s.short;
                const val = attrName === 'data-fb-nav' ? s.route : idx;
                return `
                    <button type="button" class="si-vp-step ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}" ${attrName}="${val}">
                        <span class="si-vp-num">${isDone && !isActive ? checkSvg : s.num}</span>
                        <span>${label}</span>
                    </button>
                    ${idx < flade.stations.length - 1 ? '<span class="si-vp-arrow" aria-hidden="true">→</span>' : ''}
                `;
            }).join('')}
        </div>
    `;
}

/**
 * SansningIntegration.js
 * Etape 1 + Etape 2 for "Grammatik og min sansning af verden":
 * 1. Global Krops- & Hovedflade-navigation (top-menu + stations-strip som i Grounding)
 * 2. Overordnet 4-Zoners Krops- & Verdens-Vrimlebillede til hovedsiden
 * 3. Den Røde Tråd (gennemgående hverdagsfortælling på tværs af stationerne i hver hovedflade)
 * 4. Taktilt Grounding-Laboratorium (interaktive SVG-fysikøvelser + live sætningsbånd + lyd for alle 19 stationer)
 * 5. Automatisk bro-integration på alle 19 understationer (.sansning-station-view)
 */

export function speakSansningDanish(text) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !text) return;
    window.speechSynthesis.cancel();
    const clean = text.replace(/<[^>]*>/g, '').replace(/[•➔⬅⚡]/g, '').trim();
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = 'da-DK';
    utter.rate = 0.9;
    window.speechSynthesis.speak(utter);
}

export const SANSNING_REALMS = {
    flade1: {
        id: 'flade1',
        num: 1,
        route: 'sansning_flade1',
        shortTitle: '1. Substans & bestemthed',
        fullTitle: 'Flade 1: Substans, form og bestemthed (Tingene og deres grænser)',
        bodyAnchor: 'Hvordan sanserne skærer verden ud i flydende stof, enheder og udpegede ting',
        accent: '#38bdf8',
        secondaryAccent: '#fb923c',
        groundingRoute: 'grounding',
        groundingLabel: 'Grounding: Substantiv-anker & artikel-lås',
        hotspot: { x: 13, y: 66 },
        zoneTitle: 'Zone 1: Substansen på bordet - Stof, Enhed, Spotlight & adjektiv-kile',
        zoneQuestion: 'Møder vi uafgrænset stof (kaffe, træ), en tællelig enhed (en kop, et træ) eller en kendt, udpeget genstand (koppen, den varme kop)?',
        storyTitle: 'Den røde tråd i Flade 1: Fra rå kaffe og træ til den varme kop på bordet',
        storyDesc: 'Følg hvordan vores sanser først møder rå substans uden grænser (1.1), zoomer mellem materiale og individ (1.2), tænder spotlightet fra ubestemt til bestemt (1.3), kiler en egenskab ind foran tingen (1.4) og pakker en aktivitet ind til en fast ting (1.5):',
        stations: [
            {
                num: '1.1',
                route: 'sansning_form_masse',
                short: 'Masse vs. form',
                title: 'Utællelig masse vs. tællelig form (kaffe/mel vs. en kop/to boller)',
                storyStep: 'Kapitel 1: Fra flydende kaffe til faste kopper',
                storyTilstand: 'Der er varm kaffe og frisk mel i køkkenet.',
                storyForvandling: 'Jeg hælder en kop kaffe op og spiser to boller.',
                tactileTitle: 'Form-støberen: Uafgrænset stof vs. Fast kontur med artikel-anker',
                tactilePrompt: 'Se hvordan dansk grammatik først kan sætte "en/et" eller tal foran, når stoffet støbes ind i en fast, synlig grænse:',
                modes: [
                    {
                        id: 'masse',
                        btnLabel: '🔵 Hæld frit: Uafgrænset masse (ingen artikel)',
                        badge: 'Flydende stof uden kontur • Utælleligt',
                        color: '#38bdf8',
                        slots: [
                            { label: 'Mængdeord', text: 'Der er meget', role: 'pred' },
                            { label: 'Ren masse (0 artikel)', text: 'kaffe og vand', role: 'verb-cool' },
                            { label: 'Sted', text: 'i kanden.', role: 'subj' }
                        ],
                        sentence: 'Der er meget kaffe og vand i kanden.',
                        explain: '<strong>UTÆLLELIG MASSE:</strong> Flydende stoffer og masser (<em>vand, kaffe, mælk, mel, sukker</em>) har ingen fast ydre skal. Derfor står de uden <em>en/et</em>, tager <strong>meget</strong> (ikke mange) og kan ikke tælles.',
                        svgType: 'mass_free'
                    },
                    {
                        id: 'form',
                        btnLabel: '🟠 Sæt fast beholder/kontur om (EN / TO -ER)',
                        badge: 'Afgrænset kontur • Tællelig genstand',
                        color: '#fb923c',
                        slots: [
                            { label: 'Anker / Tal', text: 'En', role: 'obj-warm' },
                            { label: 'Afgrænset form', text: 'kop kaffe', role: 'verb-warm' },
                            { label: 'Flertal (+mange)', text: 'og to boller.', role: 'subj' }
                        ],
                        sentence: 'Jeg tager en kop kaffe og to boller.',
                        explain: '<strong>TÆLLELIG FORM:</strong> Så snart massen får en fast beholder (<em>en kop kaffe, en skive brød</em>) eller bages i en afgrænset form (<em>en bolle ➔ mange boller</em>), griber artikel- og tal-ankeret fat!',
                        svgType: 'mass_molded'
                    }
                ]
            },
            {
                num: '1.2',
                route: 'sansning_stof_enhed',
                short: 'Stof vs. individ',
                title: 'Når samme ord skifter mellem stof og genstand (fisk/en fisk, træ/et træ, meget/mange)',
                storyStep: 'Kapitel 2: Materialet eller individet?',
                storyTilstand: 'Bordet er lavet af træ, og vi spiser fisk og drikker øl.',
                storyForvandling: 'Udenfor står et højt træ, og Mads fanger en fisk og åbner en øl.',
                tactileTitle: 'Zoom-linsen: Makro-zoom på stoffet (0 artikel) vs. Helheds-linse på individet (en/et)',
                tactilePrompt: 'Zoom enten helt tæt ind på selve materialet (træ, fisk, øl, glas) eller træk linsen tilbage så du ser det afgrænsede individ:',
                modes: [
                    {
                        id: 'stof_makro',
                        btnLabel: '🔵 Zoom helt tæt på materialet: Ren substans (TRÆ / FISK / ØL)',
                        badge: 'Makro-linse • Ingen ydre kant • Utælleligt stof',
                        color: '#38bdf8',
                        slots: [
                            { label: 'Genstand', text: 'Bordet er lavet af', role: 'subj' },
                            { label: 'Materiale (0 artikel)', text: 'træ,', role: 'verb-cool' },
                            { label: 'Mad-substans', text: 'og vi får fisk og øl.', role: 'pred' }
                        ],
                        sentence: 'Bordet er lavet af træ, og vi får fisk og øl.',
                        explain: '<strong>STOF-LINSEN (Materiale på tallerkenen eller i hånden):</strong> Når vi zoomer så tæt ind, at vi kun ser teksturen/massen (<em>træ, glas, fisk på tallerkenen, chokolade, øl i fustagen</em>), bruges ingen artikel.',
                        svgType: 'substance_zoom_in'
                    },
                    {
                        id: 'individ_helhed',
                        btnLabel: '🟠 Træk linsen tilbage: Se det hele individ (ET TRÆ / EN FISK / EN ØL)',
                        badge: 'Helheds-linse • Ydre omrids • Tælleligt individ',
                        color: '#fb923c',
                        slots: [
                            { label: 'Sted', text: 'I haven står', role: 'subj' },
                            { label: 'Afgrænset T-ord', text: 'et træ,', role: 'verb-warm' },
                            { label: 'Afgrænset N-ord', text: 'og Mads fanger en fisk.', role: 'obj-warm' }
                        ],
                        sentence: 'I haven står et træ, og Mads fanger en fisk.',
                        explain: '<strong>INDIVID-LINSEN (Afgrænset helhed med omrids):</strong> Når vi træder et skridt tilbage og ser hele organismen eller flasken med ydre kontur (<em>et træ med krone, en levende fisk, en flaske øl, et drikkeglas</em>), låser <strong>en/et</strong> sig straks på!',
                        svgType: 'substance_zoom_out'
                    }
                ]
            },
            {
                num: '1.3',
                route: 'sansning_bestemthed',
                short: 'Ubestemt vs. bestemt',
                title: 'Mentalt spotlight: Ny ukendt enhed (en kop / stole) vs. Kendt i fælles synsfelt (koppen / stolene)',
                storyStep: 'Kapitel 3: Fra en tilfældig kop til koppen på bordet',
                storyTilstand: 'Mads åbner skabet og tager en kop (hvilken som helst af mange).',
                storyForvandling: 'Nu står koppen på bordet - både du og Mads kigger på koppen.',
                tactileTitle: 'Spotlight-keglen: Bred søgekegle i mængden (EN KOP) vs. Låst projektør (KOPPEN)',
                tactilePrompt: 'Skift mellem at introducere en ny, ikke-udpeget ting på scenen (foranstillet en/et) og at låse fokus på den kendte ting (baghængt -en/-et/-ne):',
                modes: [
                    {
                        id: 'ubestemt_ny',
                        btnLabel: '🔵 Bred søgekegle: Introducér ny enhed fra mængden (EN KOP / STOLE)',
                        badge: 'Ubestemt form • Ny for lytteren • Foranstillet en/et',
                        color: '#38bdf8',
                        slots: [
                            { label: 'Handling', text: 'Mads leder efter', role: 'subj' },
                            { label: 'Ubestemt ental', text: 'en kop', role: 'verb-cool' },
                            { label: 'Ubestemt flertal', text: 'og to stole.', role: 'pred' }
                        ],
                        sentence: 'Mads leder efter en kop og to stole.',
                        explain: '<strong>UBESTEMT FORM (en kop / et bord / stole):</strong> Tingen er endnu ikke låst i lytterens bevidsthed - det kan være en hvilken som helst kop i skabet.',
                        svgType: 'spotlight_indef'
                    },
                    {
                        id: 'bestemt_kendt',
                        btnLabel: '🟠 Lås projektøren: Fælles synsfelt (KOP-PEN / STOL-ENE)',
                        badge: 'Bestemt form • Kendt for os begge • Baghængt -en/-et/-ne!',
                        color: '#fb923c',
                        slots: [
                            { label: 'Kendt ting 1 (Ental)', text: 'Koppen', role: 'verb-warm' },
                            { label: 'Placering', text: 'står på bordet ved', role: 'subj' },
                            { label: 'Kendt ting 2 (Flertal)', text: 'stolene.', role: 'obj-warm' }
                        ],
                        sentence: 'Koppen står på bordet ved stolene.',
                        explain: '<strong>BESTEMT FORM (kop-pen / bord-et / stol-ene):</strong> Så snart tingen er inde i vores fælles synsfelt, smelter artiklen på dansk fast <em>bag på</em> substantivet som et fysisk anker!',
                        svgType: 'spotlight_def'
                    }
                ]
            },
            {
                num: '1.4',
                route: 'sansning_adjektiv_bestemthed',
                short: 'Huset vs. det røde hus',
                title: 'Adjektiv-kilen: Baghængt bestemthed (huset/koppen) vs. Foranstillet bestemthed (det røde hus/den varme kop)',
                storyStep: 'Kapitel 4: Når en sanset egenskab kiler sig ind foran tingen',
                storyTilstand: 'Uden adjektiv: Koppen står på bordet ved huset.',
                storyForvandling: 'Med adjektiv-kile: Den varme kop står på bordet ved det røde hus.',
                tactileTitle: 'Magnet-kilen: Skub et adjektiv ind i "hus-et" og se "-et" springe frem som "DET"!',
                tactilePrompt: 'Mærk det fysiske spændingsfelt i dansk: Bestemtheds-ankeret (-en/-et/-ne) sidder bagpå, men skubbes frem foran som DEN/DET/DE, når et adjektiv kiler sig ind:',
                modes: [
                    {
                        id: 'baghaengt_ren',
                        btnLabel: '🔵 Uden adjektiv: Ankeret sidder trygt bagpå (HUS-ET / KOP-PEN)',
                        badge: 'Ingen kile • Baghængt bestemthed (-en / -et / -ne)',
                        color: '#38bdf8',
                        slots: [
                            { label: 'Substantiv + -ET', text: 'Huset', role: 'verb-cool' },
                            { label: 'Verbum', text: 'har udsigt, og', role: 'subj' },
                            { label: 'Substantiv + -EN', text: 'koppen er klar.', role: 'pred' }
                        ],
                        sentence: 'Huset har udsigt, og koppen er klar.',
                        explain: '<strong>BAGHÆNGT ANKER (hus-et / kop-pen / hus-ene):</strong> Når substantivet står alene uden beskrivende adjektiv foran, hænger bestemtheds-endelsen direkte bag på ordet.',
                        svgType: 'def_suffix_back'
                    },
                    {
                        id: 'foranstillet_kile',
                        btnLabel: '🟠 Skub Adjektiv-kilen ind: Ankeret springer frem (DET RØDE HUS)',
                        badge: 'Adjektiv kiler sig ind ➔ -et springer frem som DET + -e!',
                        color: '#fb923c',
                        slots: [
                            { label: 'Fremrykket anker', text: 'Det', role: 'obj-warm' },
                            { label: 'Adjektiv-kile (+e)', text: 'røde', role: 'verb-warm' },
                            { label: 'Nøgent substantiv', text: 'hus (og den varme kop).', role: 'subj' }
                        ],
                        sentence: 'Det røde hus har udsigt, og den varme kop er klar.',
                        explain: '<strong>ADJEKTIV-KILEN (det røde hus / den varme kop / de røde huse):</strong> Når egenskaben (<em>rød / varm</em>) kiler sig ind foran substantivet, skubbes bestemtheds-ankeret frem foran hele gruppen som <strong>den / det / de</strong>, mens adjektivet får <strong>-e</strong> og substantivet står nøgent!',
                        svgType: 'def_wedge_front'
                    }
                ]
            },
            {
                num: '1.5',
                route: 'sansning_aktivitet_til_ting',
                short: 'Fra aktivitet til ting',
                title: 'Når en handling bliver til en fast ting (at træne ➔ træning • at læse ➔ læsning)',
                storyStep: 'Kapitel 5: Fra levende aktivitet til håndgribelig ting',
                storyTilstand: 'Det er sundt at træne og afslappende at læse om aftenen.',
                storyForvandling: 'Træningen starter kl. 17, og læsning giver ro om aftenen.',
                tactileTitle: 'Støbe-kapslen: En aktivitet i bevægelse (at træne) vs. En fast ting (træning)',
                tactilePrompt: 'Se hvordan en handling i bevægelse pakkes ind med -ing / -else og bliver til en ting, du kan pege på og sætte forrest i sætningen:',
                modes: [
                    {
                        id: 'aktivitet_flow',
                        btnLabel: '🔵 I bevægelse: En aktivitet i gang (at træne / at læse)',
                        badge: 'Levende handling i tiden • Verbum (at + ...)',
                        color: '#38bdf8',
                        slots: [
                            { label: 'Ramme', text: 'Det er sundt', role: 'subj' },
                            { label: 'Aktivitet', text: 'at træne', role: 'verb-cool' },
                            { label: 'Tid', text: 'hver tirsdag.', role: 'pred' }
                        ],
                        sentence: 'Det er sundt at træne hver tirsdag.',
                        explain: '<strong>AKTIVITET (at træne / at læse):</strong> Handlingen folder sig ud i tiden som bevægelse. Vi beskriver hvad nogen gør.',
                        svgType: 'activity_flow'
                    },
                    {
                        id: 'fast_ting',
                        btnLabel: '🟠 Støb til ting: Pak aktiviteten ind (TRÆNING / LÆSNING)',
                        badge: 'Fast pakke med -ing / -else • Substantiv',
                        color: '#fb923c',
                        slots: [
                            { label: 'Ting (subjekt)', text: 'Træningen', role: 'obj-warm' },
                            { label: 'Verbum', text: 'starter', role: 'verb-warm' },
                            { label: 'Tid', text: 'kl. 17 hver tirsdag.', role: 'subj' }
                        ],
                        sentence: 'Træningen starter kl. 17 hver tirsdag.',
                        explain: '<strong>FAST TING (træning / læsning / bevægelse):</strong> Med endelsen <em>-ing / -ning / -else</em> støbes hele aktiviteten til en fast ting, man kan pege på og sætte <strong>-en</strong> bagpå.',
                        svgType: 'activity_thing'
                    }
                ]
            }
        ]
    },

    flade2: {
        id: 'flade2',
        num: 2,
        route: 'sansning_flade2',
        shortTitle: '2. Tilstand & bevægelse',
        fullTitle: 'Flade 2: Tilstand og bevægelse (Hvile, kraft og forandring)',
        bodyAnchor: 'Hviler kroppen og tingen i ro (0 N), eller sker der en kraftoverførsel og et faseskift?',
        accent: '#38bdf8',
        secondaryAccent: '#fb923c',
        groundingRoute: 'grounding',
        groundingLabel: 'Grounding: Verbum-motor & kraftoverførsel',
        hotspot: { x: 29, y: 54 },
        zoneTitle: 'Zone 2: Kroppens Fysik - Tilstand i ro vs. Bevægelse, Kraft & forandring',
        zoneQuestion: 'Er noget i ro i en stabil tilstand (er, ligger, hjemme, har arbejdet, sidder og læser), eller sker der en aktiv bevægelse og faseovergang (bliver, lægger, hjem, er gået, sætter sig til)?',
        storyTitle: 'Den røde tråd i Flade 2: Fra stilstand og hvile i rummet til kraft, tærskelskift og forandring',
        storyDesc: 'Alle 5 stationer i Hovedflade 2 deler den samme kognitive kerne: Forskellen på tilstand i ro (🔵) og bevægelse, kraft eller grænseskift gennem rum og tid (🟠):',
        stations: [
            {
                num: '2.1',
                route: 'sansning_vaere_blive',
                short: 'Være vs. blive',
                title: 'Væren vs. tilblivelse (er vs. bliver)',
                storyStep: 'Kapitel 1: Temperaturen',
                storyTilstand: 'Kaffen er varm i kanden.',
                storyForvandling: 'Kaffen bliver kold på bordet.',
                tactileTitle: 'Termometer & faseskift: Tilstand i ro (er) vs. Overgang (bliver)',
                tactilePrompt: 'Skift mellem en fastfrosset tilstand uden ændring (🔵 ER) og en aktiv temperatur-forvandling i gang (🟠 BLIVER):',
                modes: [
                    {
                        id: 'tilstand',
                        btnLabel: '🔵 Frys tilstand i ro (ER)',
                        badge: '0% ændring • Stabil tilstand',
                        color: '#38bdf8',
                        slots: [
                            { label: 'Subjekt', text: 'Kaffen', role: 'subj' },
                            { label: 'Tilstands-verbum', text: 'er', role: 'verb-cool' },
                            { label: 'Egenskab', text: 'varm.', role: 'pred' }
                        ],
                        sentence: 'Kaffen er varm.',
                        explain: '<strong>ER (Væren i ro):</strong> Termometeret står helt stille. Der sker intet omslag - vi fotograferer blot en eksisterende tilstand.',
                        svgType: 'thermometer_still'
                    },
                    {
                        id: 'forvandling',
                        btnLabel: '🟠 Start fase-forvandling (BLIVER)',
                        badge: 'Aktiv overgang • Ny tilstand opstår',
                        color: '#fb923c',
                        slots: [
                            { label: 'Subjekt', text: 'Kaffen', role: 'subj' },
                            { label: 'Forvandlings-verbum', text: 'bliver', role: 'verb-warm' },
                            { label: 'Ny tilstand', text: 'kold.', role: 'pred-warm' }
                        ],
                        sentence: 'Kaffen bliver kold.',
                        explain: '<strong>BLIVER (Tilblivelse):</strong> Nu bevæger kviksølvet sig! Kaffen krydser grænsen fra én tilstand (varm) til en ny (kold).',
                        svgType: 'thermometer_change'
                    }
                ]
            },
            {
                num: '2.2',
                route: 'sansning_kraft_hvile',
                short: 'Ligge vs. lægge',
                title: 'Tingens hvile vs. kroppens kraft (ligge/lægge, stå/stille, sidde/sætte)',
                storyStep: 'Kapitel 2: Hvile vs. muskelkraft',
                storyTilstand: 'Kaffekoppen står (og bogen ligger) på bordet.',
                storyForvandling: 'Jeg stiller koppen (og lægger bogen) på bordet.',
                tactileTitle: 'Kraft-vektoren: Hvile (0 Newton) vs. Håndens skub (+ Objekt)',
                tactilePrompt: 'Mærk hvad der sker i sætningen, når din hånd griber ind og overfører fysisk kraft til tingen:',
                modes: [
                    {
                        id: 'hvile',
                        btnLabel: '🔵 Slip hånden: Tingen hviler selv (LIGGER / STÅR)',
                        badge: '0 Newton • Intransitiv hvile',
                        color: '#38bdf8',
                        slots: [
                            { label: 'Tingen selv (Subjekt)', text: 'Bogen', role: 'subj' },
                            { label: 'Hvile-verbum', text: 'ligger', role: 'verb-cool' },
                            { label: 'Sted (i ro)', text: 'på bordet.', role: 'pred' }
                        ],
                        sentence: 'Bogen ligger på bordet.',
                        explain: '<strong>LIGGER / STÅR / SIDDER:</strong> Ingen ydre hånd skubber. Bogen er selv subjekt og hviler fladt i ro på bordpladen.',
                        svgType: 'hand_rest'
                    },
                    {
                        id: 'kraft',
                        btnLabel: '🟠 Skub med hånden: Overfør kraft (LÆGGER / STILLER)',
                        badge: 'Muskelkraft ➔ Kræver et objekt!',
                        color: '#fb923c',
                        slots: [
                            { label: 'Agent (Hånden)', text: 'Jeg', role: 'subj' },
                            { label: 'Kraft-verbum', text: 'lægger', role: 'verb-warm' },
                            { label: 'Objekt (Tingen)', text: 'bogen', role: 'obj-warm' },
                            { label: 'Destination', text: 'på bordet.', role: 'pred' }
                        ],
                        sentence: 'Jeg lægger bogen på bordet.',
                        explain: '<strong>LÆGGER / STILLER / SÆTTER:</strong> En aktiv krop (<em>Jeg</em>) sender muskelkraft ind i et objekt (<em>bogen</em>) og flytter den ned på bordet.',
                        svgType: 'hand_push'
                    }
                ]
            },
            {
                num: '2.3',
                route: 'sansning_aspekt_maade',
                short: 'Aspekt & fart',
                title: 'Kroppens dvælen vs. retningsskift og fart (sidder og læser vs. sætter sig til)',
                storyStep: 'Kapitel 3: Varig tilstand vs. brat bevægelse',
                storyTilstand: 'Mads sidder og drikker kaffe i roligt tempo.',
                storyForvandling: 'Mads sætter sig til at arbejde hurtigt.',
                tactileTitle: 'Aspekt-bølgen: Uafgrænset dvælen (sidder og...) vs. Igangsættelse (sætter sig til...)',
                tactilePrompt: 'Dansk har ikke engelsk "-ing", men bruger i stedet kroppens hvileverber som et dvælende kamera:',
                modes: [
                    {
                        id: 'dvaelen',
                        btnLabel: '🔵 Dvæl i tilstanden (SIDDER OG / LIGGER OG)',
                        badge: 'Uafgrænset varighed (durativt aspekt)',
                        color: '#38bdf8',
                        slots: [
                            { label: 'Subjekt', text: 'Mads', role: 'subj' },
                            { label: 'Dvæle-ramme', text: 'sidder og drikker', role: 'verb-cool' },
                            { label: 'Rolig måde', text: 'kaffe langsomt.', role: 'pred' }
                        ],
                        sentence: 'Mads sidder og drikker kaffe langsomt.',
                        explain: '<strong>SIDDER / LIGGER / STÅR + OG + VERBUM:</strong> To hvileverber koblet med <em>og</em> skaber en rolig, igangværende filmscene uden start- eller slutpunkt.',
                        svgType: 'aspect_wave'
                    },
                    {
                        id: 'igangsaet',
                        btnLabel: '🟠 Skift retning & sæt i gang (SÆTTER SIG TIL AT)',
                        badge: 'Brat igangsættelse (inkoativt omslag)',
                        color: '#fb923c',
                        slots: [
                            { label: 'Subjekt', text: 'Mads', role: 'subj' },
                            { label: 'Start-katapult', text: 'sætter sig til at', role: 'verb-warm' },
                            { label: 'Handling i fart', text: 'arbejde hurtigt.', role: 'obj-warm' }
                        ],
                        sentence: 'Mads sætter sig til at arbejde hurtigt.',
                        explain: '<strong>SÆTTER SIG TIL AT / GÅR I GANG MED:</strong> Kroppen skifter position og skyder en ny handling i gang med et tydeligt startpunkt.',
                        svgType: 'aspect_launch'
                    }
                ]
            },
            {
                num: '2.4',
                route: 'sansning_rummet_taersklen',
                short: 'Hjemme vs. hjem (-e/0)',
                title: 'Rummet og tærsklen: Ro i zonen (-e) vs. Retning over dørtrinet (kort form)',
                storyStep: 'Kapitel 4: Hvile i rummet (-e) vs. over dørtrinet (0)',
                storyTilstand: 'Vi bliver hjemme, og bogen ligger inde i stuen.',
                storyForvandling: 'Nu går vi ud ad døren og bærer bogen ind og tager hjem.',
                tactileTitle: 'Dørtærskel-låsen: Hængelåsen "-E" i hvile vs. Foden der krydser tærsklen (0)',
                tactilePrompt: 'Se hvordan bogstavet "-e" fungerer som en fysisk dørkarm, der holder dig i en tilstand af ro - og falder af i det sekund, du er i bevægelse over tærsklen:',
                modes: [
                    {
                        id: 'zone_e',
                        btnLabel: '🔵 Bliv i tilstand af ro i zonen: Lås med -E (HJEMME / INDE / OPPE)',
                        badge: '0 grænseskift • -E markerer hvile i zonen',
                        color: '#38bdf8',
                        slots: [
                            { label: 'Subjekt + Hvile', text: 'Mads bliver', role: 'subj' },
                            { label: 'Stedsord + E-lås', text: 'hjemme / inde', role: 'verb-cool' },
                            { label: 'Ramme', text: 'i stuen.', role: 'pred' }
                        ],
                        sentence: 'Mads bliver hjemme inde i stuen.',
                        explain: '<strong>MED -E (hjemme, inde, ude, oppe, nede, fremme):</strong> Figuren krydser ingen grænse. Endelsen <strong>-e</strong> omslutter kroppen i en stabil hviletilstand (passer sammen med <em>er, ligger, bliver, har løbet ude</em>).',
                        svgType: 'threshold_inside_e'
                    },
                    {
                        id: 'taerskel_0',
                        btnLabel: '🟠 Bevægelse over dørtrinet: Kast -E af! (HJEM / IND / OP)',
                        badge: 'Grænsen krydses i bevægelse ➔ -E falder af!',
                        color: '#fb923c',
                        slots: [
                            { label: 'Subjekt + Bevægelse', text: 'Mads går', role: 'subj' },
                            { label: 'Kort retningsform (0)', text: 'hjem / ind', role: 'verb-warm' },
                            { label: 'Over grænsen', text: 'gennem døren.', role: 'obj-warm' }
                        ],
                        sentence: 'Mads går hjem ind gennem døren.',
                        explain: '<strong>UDEN -E (hjem, ind, ud, op, ned, frem):</strong> Foden løftes og krydser tærsklen fra ét rum til et andet - i bevægelsen blæser <strong>-e</strong> af (passer sammen med <em>går, lægger ind, er løbet ud</em>)!',
                        svgType: 'threshold_cross_0'
                    }
                ]
            },
            {
                num: '2.5',
                route: 'sansning_partikelverber',
                short: 'Partikelverber',
                title: 'Partikelverber & tryk: Verbum alene vs. + op / + ned / + af',
                storyStep: 'Kapitel 5: Retnings-magneten og enhedstryk',
                storyTilstand: "Han 'lukker døren (verbet bærer trykket).",
                storyForvandling: "Han lukker 'op, skruer 'ned og står 'af (partiklen overtager trykket).",
                tactileTitle: 'Partikelverber & tryk (lukke ’op · skrue ’ned · stå ’af)',
                tactilePrompt: 'Klik på en retningsbrik og se hvordan retningen smelter sammen med verbet og overtager trykket:',
                modes: [
                    {
                        id: 'particle_base',
                        btnLabel: 'Verbum alene',
                        badge: 'Ingen pil • Rolig ramme',
                        color: '#38bdf8',
                        slots: [
                            { label: 'Subjekt', text: 'Han', role: 'subj' },
                            { label: 'Trykstærkt verbum', text: "'lukker", role: 'verb-cool' },
                            { label: 'Objekt', text: 'døren.', role: 'pred' }
                        ],
                        sentenceHtml: `Han <strong style="color:#fbbf24;">'lukker</strong> døren. <span style="color:#94a3b8; font-size:0.86rem;">(Døren går i)</span>`,
                        sentence: 'Han lukker døren.',
                        explain: '<strong>Verbum alene:</strong> Verbet selv bærer trykket (<em>\'lukker</em>), og handlingen forbliver inden for sin egen ramme.',
                        svgType: 'particle_base'
                    },
                    {
                        id: 'particle_op',
                        btnLabel: '+ OP ↑',
                        badge: 'Åbning / helt færdig',
                        color: '#fbbf24',
                        slots: [
                            { label: 'Subjekt', text: 'Han', role: 'subj' },
                            { label: 'Tryksvagt verbum', text: '₀lukker', role: 'pred' },
                            { label: 'Trykstærk partikel', text: "'op ↑", role: 'verb-warm' }
                        ],
                        sentenceHtml: `Han <span style="color:#94a3b8;">₀lukker</span> <strong style="color:#fbbf24;">'op</strong>. &nbsp;·&nbsp; Hun <span style="color:#94a3b8;">₀spiser</span> <strong style="color:#fbbf24;">'op</strong>.`,
                        sentence: 'Han lukker op. Hun spiser op.',
                        explain: '<strong>+ OP (↑):</strong> Bryder en lukket ramme (<em>lukke \'op</em>) eller viser, at noget når sin grænse helt til kanten (<em>spise \'op, give \'op</em>). Partiklen overtager trykket.',
                        svgType: 'particle_op'
                    },
                    {
                        id: 'particle_ned',
                        btnLabel: '+ NED ↓',
                        badge: 'Sænke / fastholde',
                        color: '#34d399',
                        slots: [
                            { label: 'Subjekt', text: 'Hun', role: 'subj' },
                            { label: 'Tryksvagt verbum', text: '₀skruer', role: 'pred' },
                            { label: 'Trykstærk partikel', text: "'ned ↓", role: 'verb-warm' }
                        ],
                        sentenceHtml: `Hun <span style="color:#94a3b8;">₀skruer</span> <strong style="color:#fbbf24;">'ned</strong>. &nbsp;·&nbsp; Han <span style="color:#94a3b8;">₀skriver</span> <strong style="color:#fbbf24;">'ned</strong>.`,
                        sentence: 'Hun skruer ned. Han skriver ned.',
                        explain: '<strong>+ NED (↓):</strong> Sænker et niveau (<em>skrue \'ned</em>) eller fastholder noget på en flade, så det ikke forsvinder (<em>skrive \'ned</em>). Partiklen bærer trykket.',
                        svgType: 'particle_ned'
                    },
                    {
                        id: 'particle_af',
                        btnLabel: '+ AF ↘',
                        badge: 'Adskillelse / slippe',
                        color: '#fb923c',
                        slots: [
                            { label: 'Subjekt', text: 'Vi', role: 'subj' },
                            { label: 'Tryksvagt verbum', text: '₀står', role: 'pred' },
                            { label: 'Trykstærk partikel', text: "'af ↘", role: 'verb-warm' }
                        ],
                        sentenceHtml: `Vi <span style="color:#94a3b8;">₀står</span> <strong style="color:#fbbf24;">'af</strong>. &nbsp;·&nbsp; Jeg <span style="color:#94a3b8;">₀tager</span> jakken <strong style="color:#fbbf24;">'af</strong>.`,
                        sentence: 'Vi står af. Jeg tager jakken af.',
                        explain: '<strong>+ AF (↘):</strong> To elementer slipper hinanden - man træder fri af bussen (<em>stå \'af</em>) eller løfter jakken væk fra skuldrene (<em>tage jakken \'af</em>).',
                        svgType: 'particle_af'
                    }
                ]
            },
            {
                num: '2.6',
                route: 'sansning_har_er',
                short: 'Har vs. er',
                title: 'Aktivitet på stedet vs. tilstandsskift i førnutid (har løbet ude vs. er løbet ud)',
                storyStep: 'Kapitel 6: Proces-motoren vs. grænseskiftet',
                storyTilstand: 'Mads har cyklet rundt ude i parken (og har drukket kaffe).',
                storyForvandling: 'Mads er cyklet ud i parken og hjem (og kaffen er drukket).',
                tactileTitle: 'Proces-motoren (HAR + -e) vs. Grænse- & Tilstandsskiftet (ER + kort form)',
                tactilePrompt: 'Tænd enten for selve arbejdsprocessen inden for zonen (HAR) eller kryds målstregen til et nyt sted / en færdig tilstand (ER):',
                modes: [
                    {
                        id: 'har_motor',
                        btnLabel: '🔵 Tænd Proces-motoren på stedet (HAR)',
                        badge: 'Fokus på aktiviteten • Ingen flyttet grænse',
                        color: '#38bdf8',
                        slots: [
                            { label: 'Subjekt', text: 'Mads', role: 'subj' },
                            { label: 'Proces-hjælpeverbum', text: 'har cyklet', role: 'verb-cool' },
                            { label: 'Varighed (ude i zonen)', text: 'rundt ude i parken.', role: 'pred' }
                        ],
                        sentence: 'Mads har cyklet rundt ude i parken.',
                        explain: '<strong>HAR + førnutid:</strong> Kameraet zoomer ind på muskelarbejdet og aktiviteten inden for samme zone (<em>har spist, har arbejdet, har cyklet rundt ude i skoven</em>) uden at krydse fra A til B.',
                        svgType: 'engine_har'
                    },
                    {
                        id: 'er_graense',
                        btnLabel: '🟠 Kryds målstregen / skift tilstand (ER)',
                        badge: 'Grænsen krydses (A ➔ B) • Ny tilstand',
                        color: '#fb923c',
                        slots: [
                            { label: 'Subjekt', text: 'Mads', role: 'subj' },
                            { label: 'Overgangs-hjælpeverbum', text: 'er cyklet', role: 'verb-warm' },
                            { label: 'Over tærsklen (ud/hjem)', text: 'ud i parken og hjem.', role: 'obj-warm' }
                        ],
                        sentence: 'Mads er cyklet ud i parken og hjem.',
                        explain: '<strong>ER + førnutid:</strong> Subjektet har krydset en grænse fra sted A til sted B (<em>er gået ind, er rejst ud, er cyklet hjem</em>) eller skiftet tilstand (<em>er vågnet, er smeltet</em>)!',
                        svgType: 'threshold_er'
                    }
                ]
            },
            {
                num: '2.7',
                route: 'sansning_praefikser',
                short: 'Præfikser',
                minimalist: true,
                title: 'Præfikser & projektøren',
                storyStep: 'Kapitel 7: Præfikser & projektøren',
                storyTilstand: 'Hun arbejder på teksten. Han røvede pengene fra ham.',
                storyForvandling: 'Hun bearbejder teksten. Han berøvede ham pengene.',
                tactileTitle: 'Afstand (arbejde på) eller direkte træffer (bearbejde)?',
                tactilePrompt: '',
                modes: [
                    {
                        id: 'afstand',
                        btnLabel: 'Afstand (arbejde på · røve fra)',
                        badge: 'Præposition som buffer',
                        color: '#38bdf8',
                        slots: [
                            { label: 'Subjekt', text: 'Hun', role: 'subj' },
                            { label: 'Verbum', text: 'arbejder', role: 'verb-cool' },
                            { label: 'Buffer', text: 'på', role: 'pred' },
                            { label: 'Mål', text: 'teksten.', role: 'pred' }
                        ],
                        sentence: 'Hun arbejder på teksten. Han røvede pengene fra ham.',
                        explain: '<strong>Præposition (afstand):</strong> Småordet <em>på</em> eller <em>fra</em> ligger som en buffer mellem handlingen og målet - projektøren holdes på afstand.',
                        svgType: 'prefix_distance'
                    },
                    {
                        id: 'direkte',
                        btnLabel: 'Direkte træffer (bearbejde · berøve)',
                        badge: 'Præfiks = direkte projektør',
                        color: '#fb923c',
                        slots: [
                            { label: 'Subjekt', text: 'Hun', role: 'subj' },
                            { label: 'Præfiks + verbum', text: 'bearbejder', role: 'verb-warm' },
                            { label: 'Direkte mål', text: 'teksten.', role: 'obj-warm' }
                        ],
                        sentence: 'Hun bearbejder teksten. Han berøvede ham pengene.',
                        explain: '<strong>Præfiks (direkte træffer):</strong> <em>Be-</em> fjerner bufferen og retter projektøren direkte ind på målet - teksten og personen rammes uden omvej.',
                        svgType: 'prefix_spotlight'
                    }
                ]
            }
        ]
    },

    flade3: {
        id: 'flade3',
        num: 3,
        route: 'sansning_flade3',
        shortTitle: '3. Rum, Tid & relationer',
        fullTitle: 'Flade 3: Rum, tid og relationer (Nærhed vs. afstand)',
        bodyAnchor: 'Hvor står mit kamera? Tæt på kroppen her og nu eller i kikkerten på afstand?',
        accent: '#34d399',
        secondaryAccent: '#fb923c',
        groundingRoute: 'adjective_bridge',
        groundingLabel: 'Grounding: Anker-magnet & projektør',
        hotspot: { x: 48, y: 50 },
        zoneTitle: 'Zone 3: Hulen, Gribehånden & kikkerten - Rum, Tid & deiksis',
        zoneQuestion: 'Er vi omsluttet tæt på kroppen her og nu (i, denne, nutid, sin, du), eller peger vi ud over en flade, en afstand eller en høflighedsbuffer (på, den, datid, hans, kunne du)?',
        storyTitle: 'Den røde tråd i Flade 3: Fra kaffekoppen i hånden til kikkerten og høfligheden',
        storyDesc: 'Mærk hvordan alle 5 stationer i Hovedflade 3 styrer kameraets afstand fra taleren - i rummet (3.1–3.2), i tiden (3.3), i ejerskabet (3.4) og i den sociale relation (3.5):',
        stations: [
            {
                num: '3.1',
                route: 'sansning_i_paa',
                short: 'I vs. på',
                title: 'Præpositioner: i (omsluttende hule) vs. på (eksponeret flade)',
                storyStep: 'Kapitel 1: Hulen vs. bordfladen',
                storyTilstand: 'Kaffen er i koppen, og vi sidder i stuen (i Danmark).',
                storyForvandling: 'Koppen står på bordet, og vi kigger ud på gaden (på Fyn).',
                tactileTitle: 'Kasse-folderen: Rejs 3D-væggene (I) eller klap fladt ned til 2D-flade (PÅ)',
                tactilePrompt: 'Fold væggene op eller ned omkring genstanden i billedet og se præpositionen skifte automatisk:',
                modes: [
                    {
                        id: 'hule_i',
                        btnLabel: '🔵 Rejs 4 vægge omkring tingen (I hulen / beholderen)',
                        badge: '3D Omslutning • Vægge omkring',
                        color: '#38bdf8',
                        slots: [
                            { label: 'Subjekt', text: 'Katten sover trygt', role: 'subj' },
                            { label: '3D-Præposition', text: 'i', role: 'verb-cool' },
                            { label: 'Beholder / Land', text: 'kassen (i Danmark).', role: 'pred' }
                        ],
                        sentence: 'Katten sover trygt i kassen.',
                        explain: '<strong>I (3D-beholder & hule):</strong> Når sider, vægge eller grænser omslutter dig (<em>i kassen, i tasken, i stuen, i supermarkedet, i Danmark</em>), bruger dansk <strong>i</strong>.',
                        svgType: 'box_3d_i'
                    },
                    {
                        id: 'flade_paa',
                        btnLabel: '🟠 Fold væggene fladt ned (PÅ overfladen / øen)',
                        badge: '2D Eksponeret flade • Ingen vægge',
                        color: '#fb923c',
                        slots: [
                            { label: 'Subjekt', text: 'Katten ligger frit', role: 'subj' },
                            { label: '2D-Præposition', text: 'på', role: 'verb-warm' },
                            { label: 'Flade / Ø / Institution', text: 'kassen (på Fyn).', role: 'obj-warm' }
                        ],
                        sentence: 'Katten ligger frit på kassen.',
                        explain: '<strong>PÅ (2D-overflade, ø & institution):</strong> Når låget lukkes, er kassen kun en flade (<em>på bordet, på gaden, på Fyn, på hospitalet, på restaurant</em>).',
                        svgType: 'box_2d_paa'
                    }
                ]
            },
            {
                num: '3.2',
                route: 'sansning_praepositionsverber',
                short: 'Fokus & kontakt',
                title: 'Griber du hele tingen – eller retter du fokus? (Præpositionsverber)',
                storyStep: 'Kapitel 2: Greb vs. fokus og mentale broer',
                storyTilstand: 'De byggede huset. (Helhed & resultat - huset står færdigt.)',
                storyForvandling: 'De byggede på huset. · Jeg venter på bussen og tænker på dig.',
                tactileTitle: 'Griber du hele tingen – eller retter du fokus?',
                tactilePrompt: 'Skift mellem direkte greb om hele objektet (uden præposition) og rettet fokus / proces (med på eller til):',
                modes: [
                    {
                        id: 'prep_greb',
                        btnLabel: 'Direkte greb (Helhed)',
                        badge: 'HELHED & RESULTAT - Verbet griber direkte om tingen',
                        color: '#38bdf8',
                        slots: [
                            { label: 'Subjekt', text: 'De', role: 'subj' },
                            { label: 'Direkte greb', text: 'byggede', role: 'verb-cool' },
                            { label: 'Færdig helhed', text: 'huset.', role: 'pred' }
                        ],
                        sentenceHtml: `De byggede <strong style="color:#7dd3fc;">huset</strong>. <span style="color:#94a3b8; font-size:0.86rem;">(Resultat: Huset er færdigt.)</span>`,
                        sentence: 'De byggede huset.',
                        explain: '<strong>Direkte greb (uden præposition):</strong> Verbet omslutter hele objektet som ét samlet, færdigt resultat (<em>byggede huset, så filmen, hørte et brag</em>).',
                        svgType: 'prep_greb'
                    },
                    {
                        id: 'prep_fokus',
                        btnLabel: '+ PÅ / TIL (Proces & fokus)',
                        badge: 'KONTAKT & PROCES - Præpositionen retter din opmærksomhed',
                        color: '#fbbf24',
                        slots: [
                            { label: 'Subjekt + Verbum', text: 'De byggede', role: 'subj' },
                            { label: 'Fokus-bro', text: 'på', role: 'verb-warm' },
                            { label: 'Proces / mål', text: 'huset (arbejdet er i gang).', role: 'obj-warm' }
                        ],
                        sentenceHtml: `De byggede <strong style="color:#fbbf24;">på huset</strong>. <span style="color:#94a3b8; font-size:0.86rem;">(Proces · tænke på · vente på · lytte til)</span>`,
                        sentence: 'De byggede på huset.',
                        explain: '<strong>Rettet fokus (+ på / til):</strong> Handlingen er i gang som en proces eller rettet mod et mål (<em>byggede på huset, så på billedet, hørte på foredraget, venter på bussen, lytter til musik</em>).',
                        svgType: 'prep_fokus'
                    }
                ]
            },
            {
                num: '3.3',
                route: 'sansning_denne_den',
                short: 'Denne vs. den',
                title: 'Pronominal deiksis: denne/dette (i hånden) vs. den/det (derovre)',
                storyStep: 'Kapitel 3: Gribehånden vs. pegefingeren',
                storyTilstand: 'Jeg drikker af denne kop her i min hånd.',
                storyForvandling: 'Kan du se den bil derovre på den anden side af gaden?',
                tactileTitle: 'Kamera-afstand: Inde i gribehånden (DENNE) vs. Ud med pegefingeren (DEN)',
                tactilePrompt: 'Flyt objektet fra din egen håndflade (0,3 meter) ud til horisonten (15 meter):',
                modes: [
                    {
                        id: 'naer_denne',
                        btnLabel: '🔵 Tag tingen ind i hånden (DENNE / DETTE)',
                        badge: 'Rækkevidde: 0–1 m • Berørings-zone',
                        color: '#38bdf8',
                        slots: [
                            { label: 'Handling', text: 'Jeg holder', role: 'subj' },
                            { label: 'Nærheds-anker', text: 'denne kop', role: 'verb-cool' },
                            { label: 'Her-zone', text: 'her i min hånd.', role: 'pred' }
                        ],
                        sentence: 'Jeg holder denne kop her i min hånd.',
                        explain: '<strong>DENNE / DETTE / DISSE:</strong> Tingen befinder sig fysisk (eller mentalt) lige her i talerens gribe-zone.',
                        svgType: 'deixis_near'
                    },
                    {
                        id: 'fjern_den',
                        btnLabel: '🟠 Peg ud på afstand (DEN / DET derovre)',
                        badge: 'Afstand: 10+ m • Pegefinger-zone',
                        color: '#fb923c',
                        slots: [
                            { label: 'Handling', text: 'Se på', role: 'subj' },
                            { label: 'Afstands-anker', text: 'den kop', role: 'verb-warm' },
                            { label: 'Derovre-zone', text: 'derovre på hylden.', role: 'obj-warm' }
                        ],
                        sentence: 'Se på den kop derovre på hylden.',
                        explain: '<strong>DEN / DET / DE (+ derovre):</strong> Tingen ligger uden for din rækkevidde - du må strække armen og pege gennem rummet.',
                        svgType: 'deixis_far'
                    }
                ]
            },
            {
                num: '3.4',
                route: 'sansning_sin_hans',
                short: 'Sin vs. hans',
                title: 'Kroppens intime sfære: sin/sit/sine (elastik til subjektet) vs. hans/hendes',
                storyStep: 'Kapitel 4: Hvem ejer frakken i entréen?',
                storyTilstand: 'Mads tager sin frakke (sin egen) på.',
                storyForvandling: 'Mads tager hans frakke (naboens!) ved en fejl.',
                tactileTitle: 'Den Refleksive Elastik: Tilbage til Subjektet selv (SIN) vs. Pil ud til en anden (HANS)',
                tactilePrompt: 'Hæft ejerskabs-snoren enten tilbage i sætningens eget subjekt (Mads ↺ Mads) eller skyd den ud til en person uden for sætningen (Mads ➔ Peter):',
                modes: [
                    {
                        id: 'elastik_sin',
                        btnLabel: '🔵 Spænd elastikken tilbage til Mads selv (SIN / SIT / SINE)',
                        badge: 'Refleksiv løkke ↺ Samme person (Subjekt = Ejer)',
                        color: '#34d399',
                        slots: [
                            { label: 'Subjekt (Person A)', text: 'Mads₁', role: 'subj' },
                            { label: 'Handling', text: 'tager', role: 'pred' },
                            { label: 'Refleksiv elastik ↺', text: 'sin₁ frakke.', role: 'verb-cool' }
                        ],
                        sentence: 'Mads tager sin frakke.',
                        explain: '<strong>SIN / SIT / SINE:</strong> Elastikken springer altid tilbage til sætningens eget subjekt (3. person ental: <em>Mads, hun, barnet</em>). Det er 100% Mads\' egen frakke!',
                        svgType: 'reflexive_sin'
                    },
                    {
                        id: 'pil_hans',
                        btnLabel: '🟠 Peg pilen ud på en anden mand, Peter (HANS / HENDES)',
                        badge: 'Ekstern pil ➔ Anden ejer (Subjekt ≠ Ejer)',
                        color: '#fb923c',
                        slots: [
                            { label: 'Subjekt (Person A)', text: 'Mads₁', role: 'subj' },
                            { label: 'Handling', text: 'tager', role: 'pred' },
                            { label: 'Ekstern pil ➔ B', text: 'hans₂ (Peters) frakke.', role: 'verb-warm' }
                        ],
                        sentence: 'Mads tager hans frakke.',
                        explain: '<strong>HANS / HENDES / DERES:</strong> Når subjektet er 3. person ental, peger <em>hans</em> ALTID væk fra subjektet og ud på en anden person i rummet!',
                        svgType: 'external_hans'
                    }
                ]
            },
            {
                num: '3.5',
                route: 'sansning_verber_tider',
                short: 'Nutid vs. datid',
                title: 'Tempus og tidens rum: Nu-scenen vs. datids-kikkerten',
                storyStep: 'Kapitel 5: Tidens kamera',
                storyTilstand: 'Jeg drikker kaffe nu - og jeg har lige spist morgenmad.',
                storyForvandling: 'I går drak jeg te klokken syv.',
                tactileTitle: 'Tids-linsen: Scenelyset Her-og-Nu (-R / HAR) vs. Den lukkede Datids-kikkert (-EDE / -TE)',
                tactilePrompt: 'Hold begivenheden inde på den levende nutidsscene, eller skub den bagud gennem datids-kikkerten til et lukket tidspunkt i går:',
                modes: [
                    {
                        id: 'nu_scene',
                        btnLabel: '🔵 Tænd Nu-scenen (NUTID & FØRNUTID)',
                        badge: 'Forbundet med NU • Åben tidslinje',
                        color: '#38bdf8',
                        slots: [
                            { label: 'Subjekt', text: 'Jeg', role: 'subj' },
                            { label: 'Nu-forbundet verbum', text: 'har brygget', role: 'verb-cool' },
                            { label: 'Spor i nuet', text: 'frisk kaffe (den dufter nu!).', role: 'pred' }
                        ],
                        sentence: 'Jeg har brygget frisk kaffe.',
                        explain: '<strong>NUTID (-r) & FØRNUTID (har/er + -t):</strong> Scenen er stadig varm! Selv om brygningen startede før, står den varme kaffe lige foran os nu.',
                        svgType: 'time_now'
                    },
                    {
                        id: 'datid_kikkert',
                        btnLabel: '🟠 Kig gennem Datids-kikkerten (DATID: i går kl. 8)',
                        badge: 'Afsluttet & forseglet i fortiden',
                        color: '#fb923c',
                        slots: [
                            { label: 'Låst fortids-anker', text: 'I går morges', role: 'obj-warm' },
                            { label: 'Datids-verbum', text: 'bryggede', role: 'verb-warm' },
                            { label: 'Resten', text: 'jeg kaffe klokken syv.', role: 'subj' }
                        ],
                        sentence: 'I går morges bryggede jeg kaffe klokken syv.',
                        explain: '<strong>DATID (-ede / -te / stærk):</strong> En dør er smækket mellem dengang og nu (<em>i går, i 2020, da jeg var barn</em>). Vi ser kun scenen på afstand gennem kikkerten.',
                        svgType: 'time_past'
                    }
                ]
            },
            {
                num: '3.6',
                route: 'sansning_social_deiksis',
                short: 'Social deiksis',
                title: 'Social deiksis: Direkte nutids-nærhed vs. høflig datids-buffer',
                storyStep: 'Kapitel 6: Samtalen hos bageren',
                storyTilstand: 'Til vennen: "Hvad vil du have til kaffen?"',
                storyForvandling: 'Til kunden: "Var der andet? Kunne du tænke dig en bolle?"',
                tactileTitle: 'Høfligheds-bufferen: Tæt social kontakt (NUTID) vs. Blød træde-et-skridt-tilbage-buffer (DATID)',
                tactilePrompt: 'Se hvordan dansk bruger tids-afstand (datid) som en blød luftpude, så man ikke træder for tæt på en fremmed:',
                modes: [
                    {
                        id: 'social_naer',
                        btnLabel: '🔵 Direkte nærhed blandt venner (NUTID: vil / kan)',
                        badge: '0 m social buffer • Direkte her-og-nu',
                        color: '#38bdf8',
                        slots: [
                            { label: 'Nutids-verbum', text: 'Vil', role: 'verb-cool' },
                            { label: 'Samtalepartner', text: 'du have', role: 'subj' },
                            { label: 'Tilbud', text: 'en kop kaffe mere?', role: 'pred' }
                        ],
                        sentence: 'Vil du have en kop kaffe mere?',
                        explain: '<strong>DIREKTE NUTID:</strong> Mellem familie og venner er vi allerede i samme intime rum - nutid (<em>Vil du..., Kan du...</em>) føles varmt og ligefremt.',
                        svgType: 'social_close'
                    },
                    {
                        id: 'social_buffer',
                        btnLabel: '🟠 Indsæt høflig luftpude (DATIDS-BUFFER: ville / kunne / var)',
                        badge: 'Høflig afstand • Ingen socialt pres',
                        color: '#fb923c',
                        slots: [
                            { label: 'Datids-buffer', text: 'Kunne du måske', role: 'verb-warm' },
                            { label: 'Bøn / Service', text: 'hjælpe mig -', role: 'subj' },
                            { label: 'Ekspedient-datid', text: 'var der andet?', role: 'obj-warm' }
                        ],
                        sentence: 'Kunne du måske hjælpe mig - var der andet?',
                        explain: '<strong>DATID SOM HØFLIGHEDSBUFFER:</strong> Ved at træde et lille skridt bagud i tid (<em>Kunne du..., Ville det være muligt..., Var der andet?</em>) giver du modtageren plads til at trække vejret frit.',
                        svgType: 'social_buffer'
                    }
                ]
            },
            {
                num: '3.7',
                route: 'sansning_hypotese_datid',
                short: 'Forestilling & hypoteser',
                title: 'Forestilling og hypoteser: Virkelighed (nutid) vs. ønske & afstand (datid)',
                storyStep: 'Kapitel 7: Drømmen om huset ved havet',
                storyTilstand: 'Realistisk plan: "Hvis jeg har tid i morgen, kommer jeg forbi."',
                storyForvandling: 'Forestilling & ønske: "Hvis jeg havde tid, ville jeg rejse jorden rundt."',
                tactileTitle: 'Virkelighedens afstand: Nutid (fast grund) · Datid (ønske/hypotese) · Førdatid (dobbelt afstand)',
                tactilePrompt: 'Mærk hvordan dansk flytter verbet fra nutid til datid - og videre til førdatid ved dobbelt afstand (tid + virkelighed):',
                modes: [
                    {
                        id: 'hypotese_virkelig',
                        btnLabel: 'Nærhed (NUTID: har / kommer)',
                        badge: 'Fast grund • Realistisk mulighed',
                        color: '#38bdf8',
                        slots: [
                            { label: 'Betingelse', text: 'Hvis jeg', role: 'subj' },
                            { label: 'Nutid (virkelighed)', text: 'har tid i morgen,', role: 'verb-cool' },
                            { label: 'Realistisk følge', text: 'kommer jeg forbi.', role: 'pred' }
                        ],
                        sentence: 'Hvis jeg har tid i morgen, kommer jeg forbi.',
                        explain: '<strong>NUTID = NÆRHED TIL VIRKELIGHEDEN:</strong> Når situationen er sandsynlig og kan ske lige om lidt, bliver verbet i nutid.',
                        svgType: 'hypotese_virkelig'
                    },
                    {
                        id: 'hypotese_droem',
                        btnLabel: 'Afstand (DATID: havde / ville)',
                        badge: 'Mindre hold i virkeligheden • Ønske & hypotese',
                        color: '#fb923c',
                        slots: [
                            { label: 'Betingelse', text: 'Hvis jeg', role: 'subj' },
                            { label: 'Datid (afstand)', text: 'havde tid,', role: 'verb-warm' },
                            { label: 'Ønske / drøm', text: 'ville jeg rejse jorden rundt.', role: 'obj-warm' }
                        ],
                        sentence: 'Hvis jeg havde tid, ville jeg rejse jorden rundt.',
                        explain: '<strong>DATID = FORESTILLING & AFSTAND:</strong> Her handler datid ikke om i går, men om at ønsket er usikkert og ligger langt fra virkeligheden lige nu.',
                        svgType: 'hypotese_droem'
                    },
                    {
                        id: 'hypotese_dobbelt',
                        btnLabel: 'Dobbelt afstand (FØRDATID: havde læst / ville have)',
                        badge: 'Dobbelt afstand • Forbi i tid & skete ikke',
                        color: '#a78bfa',
                        slots: [
                            { label: 'Betingelse', text: 'Hvis jeg', role: 'subj' },
                            { label: 'Førdatid (dobbelt afstand)', text: 'havde læst mere,', role: 'verb-warm' },
                            { label: 'Umulig følge', text: 'ville jeg have bestået.', role: 'obj-warm' }
                        ],
                        sentence: 'Hvis jeg havde læst mere, ville jeg have bestået.',
                        explain: '<strong>FØRDATID = DOBBELT AFSTAND:</strong> Her er afstanden dobbelt - både i <em>tid</em> (prøven er allerede forbi) og til <em>virkeligheden</em> (du læste ikke mere).',
                        svgType: 'hypotese_dobbelt'
                    }
                ]
            }
        ]
    },

    flade4: {
        id: 'flade4',
        num: 4,
        route: 'sansning_flade4',
        shortTitle: '4. Sindets Fundament',
        fullTitle: 'Flade 4: Modalitet og evidens (Vished vs. tvivl & kraft)',
        bodyAnchor: 'Hvor fast er grunden under mine fødder, og hvor i kroppen sidder min viden?',
        accent: '#f59e0b',
        secondaryAccent: '#a78bfa',
        groundingRoute: 'modal_force',
        groundingLabel: 'Grounding: Modalverbernes Kraftfelt & adverbier',
        hotspot: { x: 67, y: 60 },
        zoneTitle: 'Zone 4: Klippegrunden vs. Den Tynde Is - Vished, Kilde & modalkraft',
        zoneQuestion: 'Står mine fødder på granit (sikkert, jo, ved), mærker min tunge/mave det (synes, nok), eller står jeg på tynd is (måske, vist, tror)?',
        storyTitle: 'Den røde tråd i Flade 4: Mads vurderer vejret, toget og dagens pligter',
        storyDesc: 'Nu træder Mads udenfor og mærker verden: hvor sikker er han på toget, hvorfra ved han det, smager han selv eller gætter han, og hvilke kræfter skubber ham?',
        stations: [
            {
                num: '4.1',
                route: 'sansning_sindet',
                short: 'Synes vs. tror',
                title: 'Sindets sansning: Kroppens smag/oplevelse (synes) vs. Hovedets gæt (tror)',
                storyStep: 'Kapitel 1: Tungen eller panden?',
                storyTilstand: 'Mads har drukket en tår: "Jeg synes, kaffen er virkelig god!"',
                storyForvandling: 'Mads kigger på skyerne: "Jeg tror, det begynder at regne."',
                tactileTitle: 'Krop- vs. Pande-scanneren: Direkte sansning i kroppen (SYNES) vs. Tanke-gæt i panden (TROR)',
                tactilePrompt: 'Vælg hvor i kroppen oplevelsen sidder - har dine egne sanser (tunge, øjne, hud) mærket det, eller gætter hjernen?',
                modes: [
                    {
                        id: 'krop_synes',
                        btnLabel: '🔵 Aktivér Tunge, Øjne & mave: Direkte sanset (JEG SYNES)',
                        badge: '100% Egen sanseoplevelse • Kan ikke modbevises',
                        color: '#38bdf8',
                        slots: [
                            { label: 'Sanse-anker', text: 'Jeg synes,', role: 'verb-cool' },
                            { label: 'Selv-oplevet emne', text: 'denne kaffe smager', role: 'subj' },
                            { label: 'Smagsdom', text: 'fantastisk!', role: 'pred' }
                        ],
                        sentence: 'Jeg synes, denne kaffe smager fantastisk!',
                        explain: '<strong>JEG SYNES (Kroppens sanser):</strong> Kaffen har rørt din egen tunge, eller filmen er set med dine egne øjne. Det er din personlige sanseoplevelse.',
                        svgType: 'mind_synes'
                    },
                    {
                        id: 'pande_tror',
                        btnLabel: '🟠 Aktivér Pandens Tankeboble: Uafprøvet gæt (JEG TROR)',
                        badge: 'Mental prognose uden direkte sansning • Fakta-gæt',
                        color: '#fb923c',
                        slots: [
                            { label: 'Tanke-anker', text: 'Jeg tror,', role: 'verb-warm' },
                            { label: 'Uset/fremtidigt faktum', text: 'det bliver regnvejr', role: 'obj-warm' },
                            { label: 'Tid', text: 'i eftermiddag.', role: 'pred' }
                        ],
                        sentence: 'Jeg tror, det bliver regnvejr i eftermiddag.',
                        explain: '<strong>JEG TROR (Pandens gæt):</strong> Du har IKKE smagt kaffen endnu eller kigger ind i fremtiden/fakta, du ikke har sanset direkte.',
                        svgType: 'mind_tror'
                    }
                ]
            },
            {
                num: '4.2',
                route: 'sansning_modalverber',
                short: 'Skal, vil, må, kan',
                title: 'Modalverbernes kraftfelt: Indre vilje/evne (vil/kan) vs. Ydre pres/tilladelse (skal/må)',
                storyStep: 'Kapitel 2: Kræfterne der styrer dagen',
                storyTilstand: 'Jeg vil gerne lære dansk, og jeg kan cykle.',
                storyForvandling: 'Jeg skal møde klokken otte, og man må ikke parkere her.',
                tactileTitle: 'Force Dynamics (Talmy): Indre hjerte/muskel (VIL / KAN) vs. Ydre rygvind/portvagt (SKAL / MÅ)',
                tactilePrompt: 'Skift mellem en kraft, der udspringer indefra din egen krop (vil/kan), og en kraft eller bom, der møder dig udefra (skal/må):',
                modes: [
                    {
                        id: 'indre_vil_kan',
                        btnLabel: '🔵 Tænd Indre Drivkraft & muskel (VIL / KAN)',
                        badge: 'Kilde: Indefra kroppen (Lyst & kapacitet)',
                        color: '#38bdf8',
                        slots: [
                            { label: 'Subjekt', text: 'Mads', role: 'subj' },
                            { label: 'Indre modal-motor', text: 'vil gerne / kan', role: 'verb-cool' },
                            { label: 'Infinitiv (mental projektion)', text: 'tale dansk.', role: 'pred' }
                        ],
                        sentence: 'Mads vil gerne tale dansk.',
                        explain: '<strong>VIL (Indre hjerte-motor) & KAN (Indre kapacitet):</strong> Kraften udspringer indefra subjektet selv - intet ydre pres tvinger ham.',
                        svgType: 'modal_internal'
                    },
                    {
                        id: 'ydre_skal_maa',
                        btnLabel: '🟠 Påfør Ydre Pres eller Løft Bommen (SKAL / MÅ)',
                        badge: 'Kilde: Udefra samfundet, uret eller portvagten',
                        color: '#fb923c',
                        slots: [
                            { label: 'Subjekt', text: 'Mads', role: 'subj' },
                            { label: 'Ydre modal-kraft', text: 'skal / må', role: 'verb-warm' },
                            { label: 'Infinitiv', text: 'møde klokken otte.', role: 'obj-warm' }
                        ],
                        sentence: 'Mads skal møde klokken otte.',
                        explain: '<strong>SKAL (Ydre pres/aftale) & MÅ (Portvagtens bom løftes/sænkes):</strong> Kraften kommer udefra (chefen, loven, uret eller en tilladelse).',
                        svgType: 'modal_external'
                    }
                ]
            },
            {
                num: '4.3',
                route: 'sansning_fundament',
                short: 'Klippe vs. tynd is',
                title: 'Fundamentets fasthed: Klippegrund (sikkert) → Plankebro (formentlig) → Tynd is (måske/næppe)',
                storyStep: 'Kapitel 3: Underlaget under fødderne',
                storyTilstand: 'Mads når helt sikkert toget klokken otte.',
                storyForvandling: 'Mads når måske (eller næppe) bussen i snevejret.',
                tactileTitle: 'Underlags-barometeret: Granitklippe (100%) vs. Gyngende planke (70%) vs. Tynd is (25%)',
                tactilePrompt: 'Skift underlaget under talerens fødder og mærk, hvordan modaladverbiet i midterfeltet ændrer hele sætningens bæreevne:',
                modes: [
                    {
                        id: 'klippe_100',
                        btnLabel: '🔵 Stå på Granitklippe (HELT SIKKERT / TYDELIGVIS)',
                        badge: '100% Bæreevne • Urokkelig klippegrund',
                        color: '#38bdf8',
                        slots: [
                            { label: 'Subjekt + Verbum', text: 'Mads når', role: 'subj' },
                            { label: 'Klippe-adverbium', text: 'helt sikkert', role: 'verb-cool' },
                            { label: 'Resten', text: 'toget klokken otte.', role: 'pred' }
                        ],
                        sentence: 'Mads når helt sikkert toget klokken otte.',
                        explain: '<strong>KLIPPEGRUND (helt sikkert, uden tvivl, tydeligvis):</strong> Begge fødder står på massiv granit - taleren garanterer påstanden 100%.',
                        svgType: 'ground_cliff'
                    },
                    {
                        id: 'planke_70',
                        btnLabel: '🟡 Træd ud på Gyngende Plankebro (SANDSYNLIGVIS / FORMENTLIG)',
                        badge: '70% Bæreevne • Fjedrende vurdering',
                        color: '#facc15',
                        slots: [
                            { label: 'Subjekt + Verbum', text: 'Mads når', role: 'subj' },
                            { label: 'Planke-adverbium', text: 'formentlig', role: 'obj-warm' },
                            { label: 'Resten', text: 'toget klokken otte.', role: 'pred' }
                        ],
                        sentence: 'Mads når formentlig toget klokken otte.',
                        explain: '<strong>GYNGENDE PLANKEBRO (sandsynligvis, formentlig, antagelig):</strong> Broen bærer nok, men fjedrer lidt - et kvalificeret skøn.',
                        svgType: 'ground_plank'
                    },
                    {
                        id: 'is_25',
                        btnLabel: '🟠 Gå ud på Krakelerende Tynd Is (MÅSKE / NÆPPE)',
                        badge: '15–40% Bæreevne • Isen knager!',
                        color: '#fb923c',
                        slots: [
                            { label: 'Subjekt + Verbum', text: 'Mads når', role: 'subj' },
                            { label: 'Tynd-is-adverbium', text: 'måske / næppe', role: 'verb-warm' },
                            { label: 'Resten', text: 'toget i snestormen.', role: 'pred' }
                        ],
                        sentence: 'Mads når næppe toget i snestormen.',
                        explain: '<strong>TYND IS (måske, muligvis, næppe):</strong> Underlaget sprækker under fødderne - ren spekulation eller tvivl.',
                        svgType: 'ground_ice'
                    }
                ]
            },
            {
                num: '4.4',
                route: 'sansning_evidens',
                short: 'Nok, jo, vel, vist',
                title: 'Evidensens kilde: Fælles bål (jo), egen mave (nok), udstrakt hånd (vel) & ydre rygte (vist)',
                storyStep: 'Kapitel 4: Hvorfra strømmer din viden?',
                storyTilstand: 'Det er jo fredag (det ved vi begge), og toget kommer nok om lidt.',
                storyForvandling: 'Lokomotivføreren er vist syg (det hørte jeg et rygte om).',
                tactileTitle: 'Evidens-radaren: Fælles grund (JO) vs. Egen mave (NOK) vs. Ydre rygte-fugl (VIST)',
                tactilePrompt: 'Danske småord afslører med ét stavelse, HVOR din viden stammer fra. Klik på kilden i radaren:',
                modes: [
                    {
                        id: 'faelles_jo',
                        btnLabel: '🔵 Tænd Fælles Viden mellem dig og lytteren (JO)',
                        badge: 'Kilde: Os begge to (Delt baggrundsviden)',
                        color: '#38bdf8',
                        slots: [
                            { label: 'Forfelt + Verbum', text: 'Det er', role: 'subj' },
                            { label: 'Fælles-partikel', text: 'jo', role: 'verb-cool' },
                            { label: 'Kendt sandhed', text: 'fredag i dag!', role: 'pred' }
                        ],
                        sentence: 'Det er jo fredag i dag!',
                        explain: '<strong>JO (Fælles bål):</strong> Du peger på noget, som både du og lytteren allerede ved i forvejen ("Som vi begge ved...").',
                        svgType: 'evidens_jo'
                    },
                    {
                        id: 'mave_nok',
                        btnLabel: '🟡 Mærk Indre Mavefornemmelse / Ro (NOK / VEL)',
                        badge: 'Kilde: Mit eget indre skøn (eller søger dit nik med VEL)',
                        color: '#facc15',
                        slots: [
                            { label: 'Subjekt + Verbum', text: 'Toget kommer', role: 'subj' },
                            { label: 'Mave-partikel', text: 'nok', role: 'obj-warm' },
                            { label: 'Skøn', text: 'lige om et øjeblik.', role: 'pred' }
                        ],
                        sentence: 'Toget kommer nok lige om et øjeblik.',
                        explain: '<strong>NOK (Indre kompas):</strong> En rolig, varm tillid inde fra din egen erfaring. (Brug <strong>vel</strong>, hvis du rækker hånden ud og beder lytteren bekræfte!).',
                        svgType: 'evidens_nok'
                    },
                    {
                        id: 'rygte_vist',
                        btnLabel: '🟠 Fang Ydre Rygte / Andenhåndsviden (VIST)',
                        badge: 'Kilde: Hørt udefra gennem andre (Rygte)',
                        color: '#fb923c',
                        slots: [
                            { label: 'Subjekt + Verbum', text: 'Toget er', role: 'subj' },
                            { label: 'Rygte-partikel', text: 'vist', role: 'verb-warm' },
                            { label: 'Andenhånds-info', text: 'aflyst på grund af sne.', role: 'pred' }
                        ],
                        sentence: 'Toget er vist aflyst på grund af sne.',
                        explain: '<strong>VIST (Fuglen udefra):</strong> Du fralægger dig ansvaret! Du har ikke selv set det, men har hørt det fra andre eller læst en besked.',
                        svgType: 'evidens_vist'
                    }
                ]
            }
        ]
    },

    flade5: {
        id: 'flade5',
        num: 5,
        route: 'sansning_flade5',
        shortTitle: '5. Tankens Vej & flow',
        fullTitle: 'Flade 5: Kraftoverførsel og tekstflow (Hængsler & V2-dans)',
        bodyAnchor: 'Hvordan kædes tankerne sammen langs vejen, og hvornår udløses V2-fjederen?',
        accent: '#f472b6',
        secondaryAccent: '#38bdf8',
        groundingRoute: 'conjunction_bridge',
        groundingLabel: 'Grounding: Konjunktions-broen & ordstilling',
        hotspot: { x: 86, y: 46 },
        zoneTitle: 'Zone 5: Landevejen, Regnmuren, Hængebroen & V2-Svinget - Tekstflow',
        zoneQuestion: 'Ruller vi med strømmen (derfor), kigger vi i bakspejlet (fordi), bryder vi gennem en mur (selvom/alligevel), eller udløser vi V2-stålfjederen?',
        storyTitle: 'Den røde tråd i Flade 5: Mads cykler gennem regn, skilleveje og V2-sving',
        storyDesc: 'Følg Mads ude på cykelstien: hvordan hængslerne mellem sætningerne styrer retningen - og hvordan ethvert ord i forfeltet spænder V2-stålfjederen:',
        stations: [
            {
                num: '5.1',
                route: 'sansning_inversion',
                short: 'Plads 2 (V2)',
                minimalist: true,
                title: 'Verbet står altid på plads 2',
                storyStep: 'Kapitel 1: Verbet på plads 2',
                storyTilstand: 'Mads cykler i parken hver morgen.',
                storyForvandling: 'Hver morgen cykler Mads i parken.',
                tactileTitle: 'Verbet står altid på plads 2',
                tactilePrompt: '',
                quickTasks: [
                    {
                        prompt: 'Start sætningen med »Hver morgen«:',
                        options: ['Hver morgen cykler Mads i parken.', 'Hver morgen Mads cykler i parken.'],
                        correct: 0,
                        targetMode: 1,
                        ok: 'Rigtigt - »Hver morgen« er plads 1, så verbet (cykler) står på plads 2.',
                        no: 'Kig på det gule felt på plads 2: verbet (cykler) skal stå før Mads.'
                    },
                    {
                        prompt: 'Start sætningen med stedet »I parken«:',
                        options: ['I parken Mads cykler hver morgen.', 'I parken cykler Mads hver morgen.'],
                        correct: 1,
                        targetMode: 1,
                        ok: 'Rigtigt - når et sted står på plads 1, bliver verbet (cykler) på plads 2.',
                        no: 'Verbet (cykler) flytter aldrig fra plads 2 - »Mads« rykker over på plads 3.'
                    },
                    {
                        prompt: 'Start sætningen med personen »Mads«:',
                        options: ['Mads cykler i parken hver morgen.', 'Cykler Mads i parken hver morgen.'],
                        correct: 0,
                        targetMode: 0,
                        ok: 'Rigtigt - når personen selv står på plads 1, er det normal ordstilling (Mads cykler).',
                        no: 'Når personen står først i en almindelig sætning, står verbet bagefter (Mads cykler).'
                    },
                    {
                        prompt: 'Start sætningen med tiden »I aften«:',
                        options: ['I aften vi spiser varm suppe.', 'I aften spiser vi varm suppe.'],
                        correct: 1,
                        targetMode: 1,
                        ok: 'Rigtigt - »I aften« fylder plads 1, så verbet (spiser) bliver på plads 2 før »vi«.',
                        no: 'Husk plads 2: når »I aften« står først, skal verbet (spiser) stå før »vi«.'
                    },
                    {
                        prompt: 'Start sætningen med personen »Sara«:',
                        options: ['Læser Sara en bog i sofaen.', 'Sara læser en bog i sofaen.'],
                        correct: 1,
                        targetMode: 0,
                        ok: 'Rigtigt - når »Sara« selv står på plads 1, kommer verbet (læser) lige efter på plads 2.',
                        no: 'I en almindelig fortællende sætning med personen først står »Sara« på plads 1 og »læser« på plads 2.'
                    }
                ],
                modes: [
                    {
                        id: 'svo_hvile',
                        btnLabel: 'Person først (normal)',
                        badge: '',
                        color: '#38bdf8',
                        slots: [
                            { label: 'Plads 1', text: 'Mads', role: 'subj' },
                            { label: 'Plads 2 (Verbum)', text: 'cykler', role: 'verb-cool' },
                            { label: 'Resten', text: 'i parken hver morgen.', role: 'pred' }
                        ],
                        sentenceHtml: '<strong style="color:#86efac;">Mads</strong> <strong style="color:#7dd3fc;">cykler</strong> i parken hver morgen.',
                        sentence: 'Mads cykler i parken hver morgen.',
                        explain: 'Når personen (<em>Mads</em>) står på plads 1, står verbet (<em>cykler</em>) allerede på plads 2.',
                        svgType: 'v2_spring_rest'
                    },
                    {
                        id: 'xvs_fjeder',
                        btnLabel: 'Tid først (inversion)',
                        badge: '',
                        color: '#fb923c',
                        slots: [
                            { label: 'Plads 1 (Tid)', text: 'Hver morgen', role: 'obj-warm' },
                            { label: 'Plads 2 (Verbum)', text: 'cykler', role: 'verb-warm' },
                            { label: 'Plads 3 (Person)', text: 'Mads i parken.', role: 'subj' }
                        ],
                        sentenceHtml: '<strong style="color:#fdba74;">Hver morgen</strong> <strong style="color:#fde047;">cykler</strong> <strong style="color:#86efac;">Mads</strong> i parken.',
                        sentence: 'Hver morgen cykler Mads i parken.',
                        explain: 'Når tid eller sted flytter frem på plads 1, bliver verbet (<em>cykler</em>) stående på plads 2 - og <em>Mads</em> rykker til plads 3.',
                        svgType: 'v2_spring_fired'
                    }
                ]
            },
            {
                num: '5.2',
                route: 'sansning_fremdrift',
                short: 'Derfor vs. fordi',
                minimalist: true,
                title: 'Derfor eller fordi?',
                storyStep: 'Kapitel 2: Derfor eller fordi?',
                storyTilstand: 'Det øsregner. Derfor tager Mads regnjakken på.',
                storyForvandling: 'Mads tager regnjakken på, fordi det øsregner.',
                tactileTitle: 'Derfor eller fordi?',
                tactilePrompt: '',
                quickTasks: [
                    {
                        prompt: 'Det er koldt, ___ tager Mads jakke på.',
                        options: ['derfor', 'fordi'],
                        correct: 0,
                        targetMode: 0,
                        ok: 'Rigtigt - grunden står først, og efter »derfor« kommer verbet (tager).',
                        no: 'Kig på pilen ovenfor: grunden (Det er koldt) kommer først → brug »derfor«.'
                    },
                    {
                        prompt: 'Mads tager regnjakken på, ___ det regner.',
                        options: ['derfor', 'fordi'],
                        correct: 1,
                        targetMode: 1,
                        ok: 'Rigtigt - her peger »fordi« tilbage på grunden (det regner).',
                        no: 'Kig på pilen ovenfor: handlingen står først, og grunden kommer bagefter → brug »fordi«.'
                    },
                    {
                        prompt: 'Hvilken ordstilling er rigtig efter »derfor«?',
                        options: ['Det regner, derfor tager Mads jakke på.', 'Det regner, derfor Mads tager jakke på.'],
                        correct: 0,
                        targetMode: 0,
                        ok: 'Rigtigt - efter »derfor« står verbet (tager) altid før personen (Mads).',
                        no: 'Se det fremhævede felt i diagrammet: efter »derfor« kommer verbet (tager) før Mads.'
                    },
                    {
                        prompt: 'Jeg drikker en kop kaffe, ___ jeg er træt.',
                        options: ['derfor', 'fordi'],
                        correct: 1,
                        targetMode: 1,
                        ok: 'Rigtigt - handlingen (jeg drikker kaffe) står først, og »fordi« peger tilbage på grunden (jeg er træt).',
                        no: 'Her kommer grunden bagefter (jeg er træt) - så skal du bruge »fordi«.'
                    },
                    {
                        prompt: 'Bussen er forsinket, ___.',
                        options: ['derfor hun går til stationen', 'derfor går hun til stationen'],
                        correct: 1,
                        targetMode: 0,
                        ok: 'Rigtigt - efter »derfor« står verbet (går) lige efter på plads 2, før »hun«.',
                        no: 'Efter »derfor« bytter verbet og personen plads: »derfor går hun«, ikke »derfor hun går«.'
                    }
                ],
                modes: [
                    {
                        id: 'frem_derfor',
                        btnLabel: 'derfor →',
                        badge: '',
                        color: '#38bdf8',
                        slots: [
                            { label: 'Grund', text: 'Det regner,', role: 'subj' },
                            { label: 'Fremad', text: 'derfor tager', role: 'verb-cool' },
                            { label: 'Resultat', text: 'Mads regnjakken på.', role: 'pred' }
                        ],
                        sentenceHtml: 'Det regner, <strong style="color:#7dd3fc;">derfor tager</strong> Mads regnjakken på.',
                        sentence: 'Det regner, derfor tager Mads regnjakken på.',
                        explain: 'Først grunden, så resultatet. Efter <strong>derfor</strong> står verbet lige efter (<em>derfor tager Mads</em>).',
                        svgType: 'causal_forward'
                    },
                    {
                        id: 'bagud_fordi',
                        btnLabel: '← fordi',
                        badge: '',
                        color: '#fb923c',
                        slots: [
                            { label: 'Handling', text: 'Mads tager regnjakken på,', role: 'subj' },
                            { label: 'Tilbage', text: 'fordi', role: 'verb-warm' },
                            { label: 'Grund', text: 'det regner.', role: 'obj-warm' }
                        ],
                        sentenceHtml: 'Mads tager regnjakken på, <strong style="color:#fdba74;">fordi</strong> det regner.',
                        sentence: 'Mads tager regnjakken på, fordi det regner.',
                        explain: 'Først handlingen, så grunden. Efter <strong>fordi</strong> står personen/subjektet først (<em>fordi det regner</em>).',
                        svgType: 'causal_rearview'
                    }
                ]
            },
            {
                num: '5.3',
                route: 'sansning_modstand',
                short: 'Men & selvom',
                minimalist: true,
                title: 'Men eller selvom … alligevel?',
                storyStep: 'Kapitel 3: Men eller selvom?',
                storyTilstand: 'Solen skinner, men vinden er kold.',
                storyForvandling: 'Selvom det stormer, cykler Mads alligevel.',
                tactileTitle: 'Men eller selvom … alligevel?',
                tactilePrompt: '',
                quickTasks: [
                    {
                        prompt: 'Solen skinner, ___ vinden er kold.',
                        options: ['men', 'selvom'],
                        correct: 0,
                        targetMode: 0,
                        ok: 'Rigtigt - »men« sætter to modsætninger lige efter hinanden.',
                        no: 'Kig på diagrammet: to korte hovedsætninger med retningsskift → brug »men«.'
                    },
                    {
                        prompt: '___ det stormer, cykler Mads alligevel.',
                        options: ['Men', 'Selvom'],
                        correct: 1,
                        targetMode: 1,
                        ok: 'Rigtigt - »Selvom« starter med forhindringen, og »alligevel« viser, at han gør det trods alt.',
                        no: 'Når forhindringen står først i sætningen, bruger dansk »Selvom«.'
                    },
                    {
                        prompt: 'Hvilken ordstilling er rigtig efter »Selvom det regner,«?',
                        options: ['Selvom det regner, går vi alligevel.', 'Selvom det regner, vi går alligevel.'],
                        correct: 0,
                        targetMode: 1,
                        ok: 'Rigtigt - hele »Selvom det regner« er plads 1, så verbet (går) kommer på plads 2.',
                        no: 'Se diagrammet ovenfor: lige efter kommaet kommer verbet (går) før personen (vi).'
                    },
                    {
                        prompt: 'Hvilken ordstilling er rigtig efter »men«?',
                        options: ['Kaffen er varm, men er teen kold.', 'Kaffen er varm, men teen er kold.'],
                        correct: 1,
                        targetMode: 0,
                        ok: 'Rigtigt - »men« laver ikke omvendt ordstilling, så tingen (teen) står før verbet (er).',
                        no: 'Efter »men« er ordstillingen helt normal: først »teen«, så »er«.'
                    },
                    {
                        prompt: 'Fuldend sætningen: »Selvom han er træt, ___«',
                        options: ['laver han aftensmad alligevel.', 'han laver aftensmad alligevel.'],
                        correct: 0,
                        targetMode: 1,
                        ok: 'Rigtigt - hele »Selvom han er træt« tager plads 1, så verbet (laver) kommer på plads 2 før »han«.',
                        no: 'Når »Selvom …« står først, kommer verbet (laver) lige efter kommaet - før »han«.'
                    }
                ],
                modes: [
                    {
                        id: 'knaek_men',
                        btnLabel: 'men ⇄',
                        badge: '',
                        color: '#38bdf8',
                        slots: [
                            { label: 'Først', text: 'Solen skinner,', role: 'subj' },
                            { label: 'Skift', text: 'men', role: 'verb-cool' },
                            { label: 'Modsætning', text: 'vinden er kold.', role: 'pred' }
                        ],
                        sentenceHtml: 'Solen skinner, <strong style="color:#7dd3fc;">men</strong> vinden er iskold.',
                        sentence: 'Solen skinner, men vinden er iskold.',
                        explain: '<strong>men</strong> vender retningen mellem to almindelige sætninger (ingen omvendt ordstilling).',
                        svgType: 'barrier_turn'
                    },
                    {
                        id: 'mur_selvom',
                        btnLabel: 'selvom … alligevel',
                        badge: '',
                        color: '#fb923c',
                        slots: [
                            { label: 'Forhindring', text: 'Selvom det stormer,', role: 'obj-warm' },
                            { label: 'Verbum + person', text: 'cykler Mads', role: 'verb-warm' },
                            { label: 'Trods alt', text: 'alligevel!', role: 'subj' }
                        ],
                        sentenceHtml: '<strong style="color:#fdba74;">Selvom</strong> det stormer, <strong style="color:#fde047;">cykler Mads</strong> alligevel!',
                        sentence: 'Selvom det stormer, cykler Mads alligevel!',
                        explain: '<strong>Selvom</strong> viser en forhindring, og <strong>alligevel</strong> viser, at handlingen sker trods alt - med verbet først efter kommaet (<em>cykler Mads</em>).',
                        svgType: 'barrier_break'
                    }
                ]
            },
            {
                num: '5.4',
                route: 'sansning_skilleveje',
                short: 'Hvis, om & eller',
                minimalist: true,
                title: 'Hvis, om eller enten … eller?',
                storyStep: 'Kapitel 4: Hvis, om eller eller?',
                storyTilstand: 'Hvis det regner, så tager Mads toget.',
                storyForvandling: 'Mads ved ikke, om det regner - enten cykler han, eller også tager han bussen.',
                tactileTitle: 'Hvis, om eller enten … eller?',
                tactilePrompt: '',
                quickTasks: [
                    {
                        prompt: '___ det regner i morgen, tager Mads toget.',
                        options: ['Hvis', 'Om'],
                        correct: 0,
                        targetMode: 0,
                        ok: 'Rigtigt - »Hvis« sætter en betingelse (i tilfælde af at det regner).',
                        no: 'Kig på diagrammet: her er der en betingelse (bro) → brug »Hvis«.'
                    },
                    {
                        prompt: 'Mads ved ikke, ___ det regner i morgen.',
                        options: ['hvis', 'om'],
                        correct: 1,
                        targetMode: 1,
                        ok: 'Rigtigt - efter »ved ikke« står et skjult ja/nej-spørgsmål (om det regner eller ej) → brug altid »om«.',
                        no: 'Kig på »om«-diagrammet: efter »ved ikke« er det et ja/nej-spørgsmål (… eller ej) → brug »om«, ikke »hvis«.'
                    },
                    {
                        prompt: 'Hun spurgte, ___ bussen allerede var kørt.',
                        options: ['hvis', 'om'],
                        correct: 1,
                        targetMode: 1,
                        ok: 'Rigtigt - efter »spurgte« er det et indirekte ja/nej-spørgsmål → dansk bruger altid »om«.',
                        no: 'Se »om«-diagrammet: når nogen spørger eller tjekker ja/nej, bruger man »om«.'
                    },
                    {
                        prompt: 'Skal vi tage toget ___ bussen?',
                        options: ['hvis', 'eller'],
                        correct: 1,
                        targetMode: 2,
                        ok: 'Rigtigt - »eller« viser et valg mellem to muligheder.',
                        no: 'Kig på diagrammet: to mulige veje (valg) → brug »eller«.'
                    },
                    {
                        prompt: 'Fuldend sætningen: »Hvis du har tid i aften, ___«',
                        options: ['vi kan se en film.', 'kan vi se en film.'],
                        correct: 1,
                        targetMode: 0,
                        ok: 'Rigtigt - efter »Hvis du har tid i aften,« står verbet (kan) lige efter kommaet før »vi«.',
                        no: 'Når »Hvis …« står først i sætningen, kommer verbet (kan) lige efter kommaet - før »vi«.'
                    }
                ],
                modes: [
                    {
                        id: 'haengebro_hvis',
                        btnLabel: 'hvis (betingelse)',
                        badge: '',
                        color: '#38bdf8',
                        slots: [
                            { label: 'Betingelse', text: 'Hvis det regner,', role: 'verb-cool' },
                            { label: 'Verbum + person', text: '(så) tager Mads', role: 'subj' },
                            { label: 'Resultat', text: 'toget.', role: 'pred' }
                        ],
                        sentenceHtml: '<strong style="color:#7dd3fc;">Hvis</strong> det regner, <strong style="color:#fde047;">så tager Mads</strong> toget.',
                        sentence: 'Hvis det regner, så tager Mads toget.',
                        explain: '<strong>Hvis</strong> sætter en <em>betingelse</em> (»i tilfælde af at …«). Når <em>Hvis …</em> står først, kommer verbet lige efter kommaet (<em>så tager Mads</em>).',
                        svgType: 'bridge_hvis'
                    },
                    {
                        id: 'spoergsmaal_om',
                        btnLabel: 'om (ja / nej?)',
                        badge: '',
                        color: '#22d3ee',
                        slots: [
                            { label: 'Tvivl / spørgsmål', text: 'Mads ved ikke,', role: 'subj' },
                            { label: 'Ja eller nej?', text: 'om', role: 'verb-cool' },
                            { label: 'Mulighed', text: 'det regner (eller ej).', role: 'pred' }
                        ],
                        sentenceHtml: 'Mads ved ikke, <strong style="color:#22d3ee;">om</strong> det regner i morgen.',
                        sentence: 'Mads ved ikke, om det regner i morgen.',
                        explain: '<strong>Om</strong> bruges efter <em>ved ikke, spørger, tjekker, i tvivl</em>, når svaret er <strong>ja eller nej</strong> (»… eller ej«) - her må man aldrig bruge <em>hvis</em>.',
                        svgType: 'question_om'
                    },
                    {
                        id: 'gaffel_eller',
                        btnLabel: 'enten … eller',
                        badge: '',
                        color: '#fb923c',
                        slots: [
                            { label: 'Valg A', text: 'Enten cykler Mads,', role: 'subj' },
                            { label: 'Skillevej', text: 'eller også', role: 'verb-warm' },
                            { label: 'Valg B', text: 'tager han bussen.', role: 'obj-warm' }
                        ],
                        sentenceHtml: '<strong style="color:#fdba74;">Enten</strong> cykler Mads, <strong style="color:#fdba74;">eller også</strong> tager han bussen.',
                        sentence: 'Enten cykler Mads, eller også tager han bussen.',
                        explain: '<strong>Enten … eller</strong> viser et valg mellem to muligheder - man vælger den ene vej eller den anden.',
                        svgType: 'fork_eller'
                    }
                ]
            }
        ]
    }
};

// Map enhver station-route til dens hovedflade og stations-objekt
export function findStationContext(routeOrViewId) {
    if (!routeOrViewId) return null;
    for (const flade of Object.values(SANSNING_REALMS)) {
        if (flade.route === routeOrViewId || flade.id === routeOrViewId) {
            return { flade, station: null, stationIdx: -1 };
        }
        const idx = flade.stations.findIndex(s => s.route === routeOrViewId);
        if (idx !== -1) {
            return { flade, station: flade.stations[idx], stationIdx: idx };
        }
    }
    return null;
}

// ============================================================================
// 1. GLOBAL STATIONS- & HOVEDFLADE-NAVIGATION (Ligesom GrammarMenu i Grounding)
// ============================================================================
export function injectSansningIntegrationStyles() {
    if (typeof document === 'undefined' || document.getElementById('sansning-integration-styles')) return;
    const style = document.createElement('style');
    style.id = 'sansning-integration-styles';
    style.textContent = `
        .si-global-nav-card {
            background: linear-gradient(145deg, rgba(74, 4, 11, 0.96) 0%, rgba(92, 8, 18, 0.96) 100%);
            border: 1.5px solid #851825;
            border-radius: 18px;
            padding: 0.85rem 1.1rem;
            margin-bottom: 1.4rem;
            box-shadow: 0 10px 28px rgba(0, 0, 0, 0.42);
        }
        .si-nav-top-row {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.5rem;
            padding-bottom: 0.65rem;
            border-bottom: 1px solid rgba(255, 201, 205, 0.16);
        }
        .si-realms-pills {
            display: flex;
            flex-wrap: wrap;
            gap: 0.4rem;
            align-items: center;
        }
        .si-realm-pill {
            background: rgba(15, 23, 42, 0.65);
            border: 1px solid rgba(255, 201, 205, 0.25);
            color: #FFC9CD;
            padding: 0.42rem 0.82rem;
            border-radius: 999px;
            font-size: 0.8rem;
            font-weight: 800;
            cursor: pointer;
            transition: all 0.18s ease;
            display: inline-flex;
            align-items: center;
            gap: 0.35rem;
        }
        .si-realm-pill:hover {
            color: #ffffff;
            border-color: #38bdf8;
            transform: translateY(-1px);
        }
        .si-realm-pill.active {
            background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%);
            color: #ffffff;
            border-color: #7dd3fc;
            box-shadow: 0 0 14px rgba(56, 189, 248, 0.38);
        }
        .si-realm-pill.grounding-bridge-pill {
            background: rgba(245, 158, 11, 0.16);
            border-color: rgba(251, 191, 36, 0.5);
            color: #fde68a;
        }
        .si-realm-pill.grounding-bridge-pill:hover {
            background: rgba(245, 158, 11, 0.28);
            color: #ffffff;
        }
        .si-stations-subrow {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.4rem;
            margin-top: 0.65rem;
        }
        .si-stations-label {
            font-size: 0.74rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #94a3b8;
            margin-right: 0.25rem;
        }
        .si-station-pill {
            background: rgba(74, 4, 11, 0.85);
            border: 1px solid #851825;
            color: #FFC9CD;
            padding: 0.32rem 0.72rem;
            border-radius: 10px;
            font-size: 0.77rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.18s ease;
        }
        .si-station-pill:hover {
            border-color: #7dd3fc;
            color: #ffffff;
        }
        .si-station-pill.active {
            background: #FF4D5E;
            border-color: #FFC9CD;
            color: #ffffff;
            font-weight: 800;
            box-shadow: 0 0 12px rgba(255, 77, 94, 0.45);
        }
        .si-station-arrow {
            color: rgba(255, 201, 205, 0.45);
            font-size: 0.75rem;
            font-weight: 800;
        }

        /* Overordnet 4-Zoners Vrimlebillede (Etape 1) */
        .si-master-vrimmel-card {
            background: #5C0812;
            border: 1.5px solid #851825;
            border-radius: 22px;
            padding: 1.35rem 1.45rem;
            margin-bottom: 2.2rem;
            box-shadow: 0 16px 42px rgba(0, 0, 0, 0.52);
        }
        .si-mv-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            flex-wrap: wrap;
            gap: 0.85rem;
            margin-bottom: 1rem;
        }
        .si-mv-header h2 {
            margin: 0 0 0.25rem;
            font-size: 1.4rem;
            font-weight: 900;
            color: #ffffff;
        }
        .si-mv-header p {
            margin: 0;
            font-size: 0.9rem;
            color: #FFC9CD;
            max-width: 760px;
            line-height: 1.45;
        }
        .si-mv-canvas {
            position: relative;
            width: 100%;
            height: 350px;
            border-radius: 16px;
            overflow: hidden;
            background: #0b132b;
            border: 1.5px solid rgba(56, 189, 248, 0.35);
            box-shadow: inset 0 0 32px rgba(0, 0, 0, 0.65);
            margin-bottom: 1rem;
        }
        @media (max-width: 680px) {
            .si-mv-canvas { height: 245px; }
        }
        .si-mv-canvas img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
            transition: transform 0.4s ease;
        }
        .si-mv-zone-hotspot {
            position: absolute;
            transform: translate(-50%, -50%);
            background: rgba(15, 23, 42, 0.92);
            border: 2px solid #38bdf8;
            color: #ffffff;
            padding: 0.42rem 0.8rem;
            border-radius: 999px;
            font-size: 0.78rem;
            font-weight: 800;
            cursor: pointer;
            box-shadow: 0 6px 20px rgba(0, 0, 0, 0.7);
            transition: all 0.2s ease;
            white-space: nowrap;
            z-index: 3;
        }
        .si-mv-zone-hotspot:hover, .si-mv-zone-hotspot.active {
            background: #0284c7;
            border-color: #ffffff;
            transform: translate(-50%, -50%) scale(1.08);
            box-shadow: 0 0 22px rgba(56, 189, 248, 0.75);
        }
        .si-mv-inspector {
            background: #4A040B;
            border: 1.5px solid #851825;
            border-radius: 16px;
            padding: 1.1rem 1.25rem;
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
        }
        .si-mv-journey-strip {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
            gap: 0.65rem;
            margin-top: 0.35rem;
        }
        .si-mv-journey-step {
            background: rgba(15, 23, 42, 0.72);
            border: 1px solid rgba(148, 163, 184, 0.25);
            border-radius: 12px;
            padding: 0.75rem 0.9rem;
            cursor: pointer;
            transition: all 0.18s ease;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            gap: 0.4rem;
        }
        .si-mv-journey-step.active {
            border-color: #38bdf8;
            background: rgba(14, 116, 144, 0.28);
            box-shadow: 0 0 18px rgba(56, 189, 248, 0.22);
        }

        /* Rød Tråd Fortællings-kæde på hver hovedflade */
        .si-red-thread-card {
            background: linear-gradient(145deg, #4A040B 0%, #5C0812 100%);
            border: 1.5px solid #851825;
            border-radius: 20px;
            padding: 1.2rem 1.35rem;
            margin-bottom: 1.9rem;
            box-shadow: 0 12px 30px rgba(0, 0, 0, 0.4);
        }
        .si-rt-steps-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(205px, 1fr));
            gap: 0.65rem;
            margin-top: 0.85rem;
        }
        .si-rt-step-box {
            background: rgba(15, 23, 42, 0.75);
            border: 1px solid rgba(255, 201, 205, 0.2);
            border-radius: 13px;
            padding: 0.75rem 0.85rem;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            gap: 0.45rem;
            transition: all 0.18s ease;
            cursor: pointer;
        }
        .si-rt-step-box:hover, .si-rt-step-box.active {
            border-color: #38bdf8;
            background: rgba(14, 116, 144, 0.24);
            transform: translateY(-2px);
        }

        /* ETAPE 2: TAKTILT GROUNDING-LABORATORIUM */
        .si-tactile-lab-card {
            background: linear-gradient(160deg, #0b132b 0%, #1e1b4b 55%, #3b0712 100%);
            border: 2px solid #38bdf8;
            border-radius: 22px;
            padding: 1.3rem 1.4rem;
            margin-bottom: 2.2rem;
            box-shadow: 0 16px 44px rgba(0, 0, 0, 0.55), 0 0 26px rgba(56, 189, 248, 0.16);
        }
        .si-tactile-lab-card.pulse-glow {
            box-shadow: 0 0 34px rgba(56, 189, 248, 0.62);
        }
        .si-tl-top {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 0.75rem;
            margin-bottom: 0.9rem;
        }
        .si-tl-kicker {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            background: rgba(56, 189, 248, 0.18);
            border: 1px solid rgba(56, 189, 248, 0.45);
            color: #7dd3fc;
            padding: 0.26rem 0.75rem;
            border-radius: 999px;
            font-size: 0.75rem;
            font-weight: 800;
            letter-spacing: 0.04em;
            text-transform: uppercase;
        }
        .si-tl-station-tabs {
            display: flex;
            flex-wrap: wrap;
            gap: 0.35rem;
            background: rgba(15, 23, 42, 0.82);
            padding: 0.3rem;
            border-radius: 12px;
            border: 1px solid rgba(148, 163, 184, 0.25);
        }
        .si-tl-st-tab {
            background: transparent;
            border: none;
            color: #cbd5e1;
            padding: 0.4rem 0.78rem;
            border-radius: 8px;
            font-size: 0.79rem;
            font-weight: 800;
            cursor: pointer;
            transition: all 0.16s ease;
        }
        .si-tl-st-tab:hover {
            color: #ffffff;
            background: rgba(255, 255, 255, 0.08);
        }
        .si-tl-st-tab.active {
            background: #0284c7;
            color: #ffffff;
            box-shadow: 0 0 12px rgba(56, 189, 248, 0.4);
        }
        .si-tl-stage-frame {
            background: #070d19;
            border: 1.5px solid rgba(148, 163, 184, 0.26);
            border-radius: 16px;
            padding: 0.75rem 0.9rem;
            margin: 0.85rem 0;
        }
        .si-tl-svg-wrap {
            width: 100%;
            max-width: 680px;
            margin: 0 auto;
        }
        .si-tl-slots-strip {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.6rem;
            background: rgba(15, 23, 42, 0.92);
            border: 1px solid rgba(148, 163, 184, 0.24);
            border-radius: 12px;
            padding: 0.65rem 0.85rem;
            margin-top: 0.65rem;
        }
        .si-tl-slots-row {
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
            flex: 1;
        }
        .si-tl-slot {
            flex: 1;
            min-width: 115px;
            background: rgba(30, 41, 59, 0.85);
            border: 1.5px solid rgba(148, 163, 184, 0.32);
            border-radius: 9px;
            padding: 0.42rem 0.65rem;
            display: flex;
            flex-direction: column;
            gap: 0.12rem;
        }
        .si-tl-slot.subj {
            border-color: rgba(74, 222, 128, 0.55);
            background: rgba(22, 163, 74, 0.16);
        }
        .si-tl-slot.verb-cool {
            border-color: #38bdf8;
            background: rgba(2, 132, 199, 0.25);
        }
        .si-tl-slot.verb-warm {
            border-color: #fb923c;
            background: rgba(234, 88, 12, 0.25);
        }
        .si-tl-slot.obj-warm {
            border-color: #facc15;
            background: rgba(202, 138, 4, 0.2);
        }
        .si-tl-slot-lbl {
            font-size: 0.68rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.04em;
            color: #94a3b8;
        }
        .si-tl-slot-val {
            font-size: 0.96rem;
            font-weight: 900;
            color: #ffffff;
        }
        .si-tl-controls-row {
            display: flex;
            flex-wrap: wrap;
            gap: 0.6rem;
            margin: 0.85rem 0;
        }
        .si-tl-action-btn {
            flex: 1;
            min-width: 210px;
            background: rgba(30, 41, 59, 0.9);
            border: 1.5px solid rgba(148, 163, 184, 0.35);
            color: #e2e8f0;
            padding: 0.7rem 1rem;
            border-radius: 12px;
            font-size: 0.86rem;
            font-weight: 800;
            cursor: pointer;
            transition: all 0.18s ease;
            text-align: left;
        }
        .si-tl-action-btn:hover {
            border-color: #7dd3fc;
            transform: translateY(-1px);
        }
        .si-tl-action-btn.active {
            background: linear-gradient(135deg, rgba(2, 132, 199, 0.38) 0%, rgba(30, 41, 59, 0.95) 100%);
            border-color: #38bdf8;
            color: #ffffff;
            box-shadow: 0 0 18px rgba(56, 189, 248, 0.32);
        }
        .si-tl-explain-box {
            background: rgba(15, 23, 42, 0.82);
            border-left: 4px solid #38bdf8;
            border-radius: 11px;
            padding: 0.8rem 1rem;
            font-size: 0.9rem;
            color: #e2e8f0;
            line-height: 1.55;
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 0.75rem;
        }
        .si-footer-bridge {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 14px;
            padding: 1.05rem 1.2rem;
            margin-top: 1.6rem;
            display: flex;
            flex-direction: column;
            gap: 0.8rem;
        }
        .si-visual-path {
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            gap: 0.32rem;
        }
        .si-vp-step {
            display: inline-flex;
            align-items: center;
            gap: 0.35rem;
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.16);
            color: #94a3b8;
            border-radius: 999px;
            padding: 0.28rem 0.65rem;
            font-size: 0.78rem;
            font-weight: 700;
            cursor: pointer;
            transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
        }
        .si-vp-step:hover {
            background: rgba(255, 255, 255, 0.07);
            border-color: rgba(203, 213, 225, 0.35);
            color: #f1f5f9;
        }
        .si-vp-step.done {
            border-color: rgba(74, 222, 128, 0.38);
            color: #bbf7d0;
        }
        .si-vp-step.active {
            background: #e2e8f0;
            border-color: #e2e8f0;
            color: #0f172a;
        }
        .si-vp-num {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-size: 0.72rem;
            font-weight: 800;
            opacity: 0.85;
        }
        .si-vp-arrow {
            color: #475569;
            font-size: 0.8rem;
            font-weight: 700;
            user-select: none;
        }
        .si-bridge-reveal {
            background: rgba(43, 110, 120, 0.16);
            border: 1px solid rgba(76, 155, 166, 0.42);
            border-left: 3px solid #5eead4;
            border-radius: 12px;
            padding: 0.85rem 1.05rem;
            margin-bottom: 0.8rem;
            animation: siBridgeFadeIn 0.28s ease;
        }
        .si-bridge-reveal.ending {
            background: rgba(22, 163, 74, 0.14);
            border-color: rgba(74, 222, 128, 0.4);
            border-left-color: #4ade80;
        }
        .si-bridge-kicker {
            font-size: 0.72rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.06em;
            color: #7ec4ce;
            margin-bottom: 0.3rem;
        }
        .si-bridge-reveal.ending .si-bridge-kicker {
            color: #86efac;
        }
        .si-bridge-text {
            margin: 0;
            font-size: 0.94rem;
            line-height: 1.5;
            color: #e2e8f0;
        }
        .si-bridge-text em {
            color: #f8fafc;
            font-style: italic;
            font-weight: 600;
        }
        @keyframes siBridgeFadeIn {
            from { opacity: 0; transform: translateY(4px); }
            to { opacity: 1; transform: translateY(0); }
        }

        /* ================================================================== */
        /* FORSLAG 1: NORDISK SKIFER & BLÅT LAB (Globalt tema på Sansning)    */
        /* ================================================================== */
        .grammatik-sansning-view,
        .sansning-station-view {
            color: #f1f5f9 !important;
        }
        .si-global-nav-card {
            background: #151a21 !important;
            border: 1px solid rgba(203, 213, 225, 0.13) !important;
            border-radius: 14px !important;
            box-shadow: none !important;
        }
        .si-nav-top-row {
            border-bottom-color: rgba(203, 213, 225, 0.12) !important;
        }
        .si-realm-pill,
        .si-station-pill,
        .gs-back-btn,
        .ss-back-btn,
        .si-tl-st-tab,
        .ss-lab-pill {
            background: #1a212b !important;
            border: 1px solid rgba(203, 213, 225, 0.15) !important;
            color: #94a3b8 !important;
            box-shadow: none !important;
        }
        .si-realm-pill:hover,
        .si-station-pill:hover,
        .gs-back-btn:hover,
        .ss-back-btn:hover,
        .si-tl-st-tab:hover,
        .ss-lab-pill:hover {
            background: rgba(255, 255, 255, 0.07) !important;
            border-color: rgba(203, 213, 225, 0.35) !important;
            color: #f1f5f9 !important;
            transform: none !important;
        }
        .si-realm-pill.active,
        .si-station-pill.active,
        .si-tl-st-tab.active,
        .ss-lab-pill.active {
            background: #e2e8f0 !important;
            border-color: #e2e8f0 !important;
            color: #0f172a !important;
            box-shadow: none !important;
        }
        .si-realm-pill.grounding-bridge-pill {
            background: transparent !important;
            border: 1px solid rgba(203, 213, 225, 0.22) !important;
            color: #cbd5e1 !important;
        }
        #si-tl-open-station,
        .si-footer-bridge .si-realm-pill.active {
            background: #2b6e78 !important;
            border-color: #3d8b96 !important;
            color: #ffffff !important;
        }
        #si-tl-open-station:hover,
        .si-footer-bridge .si-realm-pill.active:hover {
            background: #35838f !important;
            border-color: #4c9ba6 !important;
        }

        /* Hero, kort & faner i rolig skifer */
        .grammatik-sansning-view .gs-hero-badge,
        .sansning-station-view .ss-station-badge {
            background: rgba(43, 110, 120, 0.2) !important;
            border: 1px solid rgba(76, 155, 166, 0.45) !important;
            color: #7ec4ce !important;
        }
        .grammatik-sansning-view .gs-hero p,
        .sansning-station-view .ss-hero p,
        .grammatik-sansning-view .gs-station-sub,
        .grammatik-sansning-view .gs-flade-desc {
            color: #94a3b8 !important;
        }
        .grammatik-sansning-view .gs-station-card,
        .grammatik-sansning-view .gs-flade-card,
        .sansning-station-view .ss-card,
        .sansning-station-view .ss-pair-card,
        .sansning-station-view .ss-slider-box,
        .sansning-station-view .svb-card,
        .sansning-station-view .skh-card {
            background: #151a21 !important;
            border: 1px solid rgba(203, 213, 225, 0.13) !important;
            box-shadow: none !important;
        }
        .sansning-station-view .ss-pair-card,
        .sansning-station-view .ss-slider-box {
            background: #1a212b !important;
        }
        .grammatik-sansning-view .gs-station-card:hover,
        .grammatik-sansning-view .gs-flade-card:hover,
        .sansning-station-view .ss-pair-card:hover {
            border-color: rgba(56, 189, 248, 0.45) !important;
            background: #1a212b !important;
        }
        .sansning-station-view .ss-tab-btn,
        .sansning-station-view .ss-quiz-opt {
            background: #1a212b !important;
            border: 1px solid rgba(203, 213, 225, 0.16) !important;
            color: #cbd5e1 !important;
            box-shadow: none !important;
        }
        .sansning-station-view .ss-tab-btn.active {
            background: #2b6e78 !important;
            border-color: #3d8b96 !important;
            color: #ffffff !important;
            box-shadow: none !important;
        }
        .sansning-station-view .ss-quiz-opt.correct {
            background: rgba(43, 110, 120, 0.34) !important;
            border-color: #4c9ba6 !important;
            color: #e2f5f7 !important;
        }
        .sansning-station-view .ss-quiz-opt.wrong {
            background: rgba(185, 28, 28, 0.24) !important;
            border-color: rgba(248, 113, 113, 0.65) !important;
            color: #fecaca !important;
        }

        /* Det Blå Taktile Laboratorium (signatur-blokken i Forslag 1) */
        .si-tactile-lab-card {
            background: #0b1528 !important;
            border: 1.5px solid rgba(56, 189, 248, 0.45) !important;
            border-radius: 16px !important;
            box-shadow: 0 12px 28px rgba(0, 0, 0, 0.35) !important;
        }
        .si-tl-kicker {
            color: #7dd3fc !important;
        }
        .si-tl-action-btn {
            background: #111c33 !important;
            border: 1px solid rgba(148, 197, 233, 0.18) !important;
        }
        .si-tl-action-btn.active {
            background: rgba(56, 189, 248, 0.15) !important;
            border-color: rgba(56, 189, 248, 0.62) !important;
            box-shadow: none !important;
        }
        .si-tl-stage-frame {
            background: #08101f !important;
            border: 1px solid rgba(56, 189, 248, 0.22) !important;
        }
        .si-tl-explain-box {
            background: #111c33 !important;
            border-left-width: 3px !important;
        }
        #si-tl-speak-btn {
            background: transparent !important;
            border: 1px solid rgba(203, 213, 225, 0.24) !important;
            color: #e2e8f0 !important;
        }
        /* Skjul duplikeret top-bar på understationer når global nav allerede er indsat */
        .sansning-station-view .si-global-nav-card ~ .ss-top-bar {
            display: none !important;
        }
    `;
    document.head.appendChild(style);
}

export function renderSansningGlobalNav(activeRealmId, navigateFn, activeStationRoute = null) {
    injectSansningIntegrationStyles();

    const nav = document.createElement('div');
    nav.className = 'si-global-nav-card';

    const realmItems = [
        { id: 'overview', label: 'Oversigt', route: 'grammatik_sansning' },
        { id: 'flade1', label: '1. Substans & bestemthed', route: 'sansning_flade1' },
        { id: 'flade2', label: '2. Tilstand & bevægelse', route: 'sansning_flade2' },
        { id: 'flade3', label: '3. Rum, Tid & grænser', route: 'sansning_flade3' },
        { id: 'flade4', label: '4. Sindets Fundament', route: 'sansning_flade4' },
        { id: 'flade5', label: '5. Tankens Vej & flow', route: 'sansning_flade5' }
    ];

    const currentFlade = SANSNING_REALMS[activeRealmId] || null;

    nav.innerHTML = `
        <div class="si-nav-top-row">
            <div class="si-realms-pills">
                ${realmItems.map(item => `
                    <button type="button" class="si-realm-pill ${item.id === activeRealmId ? 'active' : ''}" data-realm-route="${item.route}">
                        ${item.label}
                    </button>
                `).join('')}
            </div>
            <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
                <button type="button" class="si-realm-pill grounding-bridge-pill" id="si-btn-ord-sansning" style="border-color:rgba(76,155,166,0.45); color:#7ec4ce;">
                    Ord &amp; sansning →
                </button>
                <button type="button" class="si-realm-pill grounding-bridge-pill" id="si-btn-grounding-chain">
                    Taktil Grounding-kæde →
                </button>
            </div>
        </div>
        ${currentFlade ? `
            <div class="si-stations-subrow">
                <span class="si-stations-label">Rød tråd i Hovedflade ${currentFlade.num}:</span>
                <button type="button" class="si-station-pill ${!activeStationRoute ? 'active' : ''}" data-st-route="${currentFlade.route}">
                    Oversigt & taktilt Lab
                </button>
                ${currentFlade.stations.map(st => `
                    <span class="si-station-arrow">➔</span>
                    <button type="button" class="si-station-pill ${activeStationRoute === st.route ? 'active' : ''}" data-st-route="${st.route}">
                        ${st.num} ${st.short}
                    </button>
                `).join('')}
            </div>
        ` : ''}
    `;

    nav.querySelectorAll('[data-realm-route]').forEach(btn => {
        btn.onclick = () => navigateFn(btn.getAttribute('data-realm-route'));
    });

    nav.querySelectorAll('[data-st-route]').forEach(btn => {
        btn.onclick = () => navigateFn(btn.getAttribute('data-st-route'));
    });

    const ordBtn = nav.querySelector('#si-btn-ord-sansning');
    if (ordBtn) ordBtn.onclick = () => navigateFn('ord_sansning');

    const groundingBtn = nav.querySelector('#si-btn-grounding-chain');
    if (groundingBtn) {
        groundingBtn.onclick = () => navigateFn(currentFlade ? currentFlade.groundingRoute : 'grounding');
    }

    return nav;
}

// ============================================================================
// 2. OVERORDNET 5-ZONERS KROPS- & VERDENS-VRIMLEBILLEDE (På GrammatikSansningView)
// ============================================================================
export function renderOverordnetVrimmelMaster(navigateFn) {
    injectSansningIntegrationStyles();

    const box = document.createElement('div');
    box.className = 'si-master-vrimmel-card';

    let selectedFladeKey = 'flade1';
    let pureImage = false;

    const journeySteps = [
        {
            key: 'flade1',
            label: '1 · Ting & form',
            storySent: 'Fra varm kaffe og træ til en kop, koppen og den varme kop på bordet.',
            route: 'sansning_flade1'
        },
        {
            key: 'flade2',
            label: '2 · Ro & bevægelse',
            storySent: 'Kaffen bliver varm, Mads stiller koppen inde i stuen og går ud og hjem.',
            route: 'sansning_flade2'
        },
        {
            key: 'flade3',
            label: '3 · Rum, tid & personer',
            storySent: 'Mads tager denne kop i hånden, tager sin jakke på og spørger høfligt.',
            route: 'sansning_flade3'
        },
        {
            key: 'flade4',
            label: '4 · Holdning & vilje',
            storySent: 'Han synes kaffen er god, og toget kommer helt sikkert.',
            route: 'sansning_flade4'
        },
        {
            key: 'flade5',
            label: '5 · Sammenhæng & ordstilling',
            storySent: 'Selvom det regner, cykler Mads alligevel, fordi han skal møde.',
            route: 'sansning_flade5'
        }
    ];

    const audioSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;

    function render() {
        const activeRealm = SANSNING_REALMS[selectedFladeKey];
        const activeJourney = journeySteps.find(j => j.key === selectedFladeKey) || journeySteps[0];

        box.innerHTML = `
            <div class="si-mv-header" style="align-items:center; margin-bottom:0.65rem;">
                <p style="margin:0; font-size:0.9rem; color:#cbd5e1; font-weight:600;">Klik på en zone i billedet:</p>
                <button type="button" class="si-realm-pill" id="si-mv-pure-btn">
                    ${pureImage ? 'Vis punkter' : 'Skjul punkter'}
                </button>
            </div>

            <div class="si-mv-canvas">
                <img src="${baseUrl}assets/sansning_verden_vrimmel.jpg" alt="Vrimlebillede med de 5 grammatiske zoner" onerror="this.src='${baseUrl}assets/sansning_vaere_venstre.jpg'" />
                ${!pureImage ? Object.values(SANSNING_REALMS).map(r => `
                    <button type="button"
                            class="si-mv-zone-hotspot ${r.id === selectedFladeKey ? 'active' : ''}"
                            style="left:${r.hotspot.x}%; top:${r.hotspot.y}%;"
                            data-zone-key="${r.id}">
                        ${r.shortTitle}
                    </button>
                `).join('') : ''}
            </div>

            <div class="si-mv-inspector" style="padding:0.75rem 0.95rem;">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.65rem;">
                    <div style="font-size:1rem; font-weight:700; color:#f8fafc;">
                        »${activeJourney.storySent}«
                    </div>
                    <div style="display:flex; gap:0.5rem; flex-wrap:wrap; align-items:center;">
                        <button type="button" class="si-realm-pill" id="si-mv-speak-btn" style="display:inline-flex; align-items:center; gap:0.35rem;">
                            ${audioSvg} <span>Lyt</span>
                        </button>
                        <button type="button" class="si-realm-pill active" id="si-mv-open-flade-btn">
                            Åbn ${activeJourney.label} →
                        </button>
                    </div>
                </div>
            </div>
        `;

        box.querySelector('#si-mv-pure-btn').onclick = () => {
            pureImage = !pureImage;
            render();
        };

        box.querySelectorAll('[data-zone-key]').forEach(btn => {
            btn.onclick = () => {
                selectedFladeKey = btn.getAttribute('data-zone-key');
                render();
            };
        });

        box.querySelector('#si-mv-speak-btn').onclick = () => {
            speakSansningDanish(activeJourney.storySent);
        };

        box.querySelector('#si-mv-open-flade-btn').onclick = () => {
            navigateFn(activeRealm.route);
        };
    }

    render();
    return box;
}

// ============================================================================
// 3. DEN RØDE TRÅD I HVER HOVEDFLADE (Sammenhængende fortælling mellem stationer)
// ============================================================================
export function renderRedThreadStoryStrip(fladeId, navigateFn, onSelectStationIdx = null) {
    injectSansningIntegrationStyles();
    const flade = SANSNING_REALMS[fladeId];
    if (!flade) return document.createElement('div');

    const card = document.createElement('div');
    card.className = 'si-red-thread-card';

    card.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:0.75rem;">
            <div>
                <div class="si-tl-kicker" style="margin-bottom:0.35rem;">Den Røde Tråd • Sammenhæng mellem alle ${flade.stations.length} underflader</div>
                <h2 style="margin:0 0 0.25rem; font-size:1.25rem; font-weight:900; color:#ffffff;">${flade.storyTitle}</h2>
                <p style="margin:0; font-size:0.88rem; color:#FFC9CD; max-width:820px; line-height:1.45;">${flade.storyDesc}</p>
            </div>
            <button type="button" class="si-realm-pill" id="si-rt-play-all">
                🔊 Lyt til hele kæden (${flade.stations.length} kapitler)
            </button>
        </div>

        <div class="si-rt-steps-grid">
            ${flade.stations.map((st, idx) => `
                <div class="si-rt-step-box" data-rt-idx="${idx}" data-rt-route="${st.route}">
                    <div>
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.3rem;">
                            <span style="font-size:0.74rem; font-weight:900; color:#38bdf8;">Station ${st.num} • ${st.short}</span>
                            <span style="font-size:0.7rem; color:#94a3b8;">${st.storyStep}</span>
                        </div>
                        <div style="font-size:0.82rem; color:#7dd3fc; margin-bottom:0.2rem;">🔵 ${st.storyTilstand}</div>
                        <div style="font-size:0.82rem; color:#fdba74; font-weight:700;">🟠 ${st.storyForvandling}</div>
                    </div>
                    <div style="display:flex; justify-content:space-between; align-items:center; padding-top:0.4rem; border-top:1px solid rgba(255,255,255,0.08); font-size:0.74rem;">
                        <span style="color:#fde68a; font-weight:800;" data-try-tactile="${idx}">⚡ Prøv taktilt her</span>
                        <span style="color:#ffffff; font-weight:800;">Åbn station →</span>
                    </div>
                </div>
            `).join('')}
        </div>
    `;

    card.querySelector('#si-rt-play-all').onclick = () => {
        const fullStory = flade.stations.map(s => `${s.storyTilstand} ${s.storyForvandling}`).join(' ');
        speakSansningDanish(fullStory);
    };

    card.querySelectorAll('.si-rt-step-box').forEach(boxEl => {
        boxEl.onclick = (e) => {
            const idx = parseInt(boxEl.getAttribute('data-rt-idx'), 10);
            if (e.target && e.target.hasAttribute('data-try-tactile') && onSelectStationIdx) {
                e.stopPropagation();
                onSelectStationIdx(idx);
                return;
            }
            navigateFn(boxEl.getAttribute('data-rt-route'));
        };
    });

    return card;
}

// ============================================================================
// 4. SVG-GENERATOR TIL DET TAKTILE GROUNDING-LABORATORIUM (ETAPE 2)
// ============================================================================
function renderTactileSvgScene(svgType) {
    switch (svgType) {
        // 1.1 Være vs. Blive (Termometer & kaffekop)
        case 'thermometer_still':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#0b1528"/>
                    <text x="20" y="26" fill="#7dd3fc" font-size="11" font-weight="800">TILSTAND I RO (0% overgang)</text>
                    <!-- Kaffekop i ro -->
                    <rect x="75" y="55" width="52" height="42" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2.5"/>
                    <path d="M 127 64 C 142 64, 142 86, 127 86" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
                    <line x1="50" y1="98" x2="155" y2="98" stroke="#475569" stroke-width="3"/>
                    <!-- Termometer fastlåst -->
                    <rect x="215" y="25" width="18" height="72" rx="9" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
                    <rect x="219" y="45" width="10" height="48" rx="5" fill="#38bdf8"/>
                    <circle cx="224" cy="94" r="11" fill="#38bdf8"/>
                    <text x="250" y="62" fill="#7dd3fc" font-size="12" font-weight="900">Fastfrosset: ER varm</text>
                    <text x="250" y="80" fill="#94a3b8" font-size="10">Ingen ændring i gang</text>
                </svg>
            `;
        case 'thermometer_change':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#1a1118"/>
                    <text x="20" y="26" fill="#fdba74" font-size="11" font-weight="800">FASE-FORVANDLING I GANG (Varm ➔ Kold)</text>
                    <!-- Kaffekop der køler -->
                    <rect x="75" y="55" width="52" height="42" rx="8" fill="#1e293b" stroke="#fb923c" stroke-width="2.5"/>
                    <path d="M 127 64 C 142 64, 142 86, 127 86" fill="none" stroke="#fb923c" stroke-width="2.5"/>
                    <path d="M 145 72 L 195 72" stroke="#fb923c" stroke-width="3" stroke-dasharray="5,4"/>
                    <polygon points="195,67 205,72 195,77" fill="#fb923c"/>
                    <!-- Termometer i bevægelse -->
                    <rect x="215" y="25" width="18" height="72" rx="9" fill="#1e293b" stroke="#fb923c" stroke-width="2"/>
                    <rect x="219" y="68" width="10" height="25" rx="5" fill="#fb923c">
                        <animate attributeName="y" values="38;72;38" dur="2.2s" repeatCount="infinite"/>
                        <animate attributeName="height" values="55;21;55" dur="2.2s" repeatCount="infinite"/>
                    </rect>
                    <circle cx="224" cy="94" r="11" fill="#fb923c"/>
                    <text x="245" y="62" fill="#fdba74" font-size="12" font-weight="900">Overgang: BLIVER kold</text>
                    <text x="245" y="80" fill="#cbd5e1" font-size="10">Tilstanden skifter live!</text>
                </svg>
            `;

        // 1.2 Ligge vs. Lægge (Hvile vs. Håndens kraftvektor)
        case 'hand_rest':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#0b1528"/>
                    <text x="20" y="26" fill="#7dd3fc" font-size="11" font-weight="800">0 NEWTON • INGEN YDRE HÅND (Intransitiv hvile)</text>
                    <!-- Bordplade -->
                    <line x1="45" y1="95" x2="315" y2="95" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>
                    <!-- Bog der hviler vandret -->
                    <rect x="125" y="75" width="110" height="18" rx="4" fill="#0284c7" stroke="#7dd3fc" stroke-width="2"/>
                    <text x="180" y="62" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="900">Bogen LIGGER i ro på bordet</text>
                </svg>
            `;
        case 'hand_push':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#1a1118"/>
                    <text x="20" y="24" fill="#fdba74" font-size="11" font-weight="800">KRAFTOVERFØRSEL: HÅNDEN (Subjekt) ➔ BOGEN (Objekt)</text>
                    <line x1="45" y1="98" x2="315" y2="98" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>
                    <!-- Animeret hånd + kraftpil + bog -->
                    <g>
                        <animateTransform attributeName="transform" type="translate" values="0,-16; 0,0; 0,-16" dur="1.8s" repeatCount="infinite"/>
                        <circle cx="115" cy="48" r="13" fill="#fb923c"/>
                        <text x="115" y="52" text-anchor="middle" fill="#fff" font-size="10" font-weight="900">HÅND</text>
                        <line x1="132" y1="53" x2="158" y2="72" stroke="#fde047" stroke-width="3.5"/>
                        <polygon points="159,66 164,76 153,75" fill="#fde047"/>
                        <rect x="145" y="76" width="105" height="18" rx="4" fill="#ea580c" stroke="#fed7aa" stroke-width="2"/>
                    </g>
                    <text x="255" y="56" text-anchor="middle" fill="#fde047" font-size="11.5" font-weight="900">Jeg LÆGGER bogen ↓</text>
                </svg>
            `;

        // 1.1 Masse vs. Form
        case 'mass_free':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#0b1528"/>
                    <text x="20" y="25" fill="#7dd3fc" font-size="11" font-weight="800">UAFGRÆNSET MASSE (Ingen fast ydre kontur = 0 artikel)</text>
                    <path d="M 55 78 Q 95 62 135 78 T 215 78 T 295 78 L 295 102 L 55 102 Z" fill="rgba(56,189,248,0.35)" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="5,4"/>
                    <text x="180" y="55" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="900">meget vand • kaffe • mel (utælleligt)</text>
                </svg>
            `;
        case 'mass_molded':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#1a1118"/>
                    <text x="20" y="25" fill="#fdba74" font-size="11" font-weight="800">FAST KONTUR & BEHOLDER (Artikel- og tal-anker låser sig på!)</text>
                    <rect x="65" y="46" width="52" height="52" rx="8" fill="rgba(251,146,60,0.28)" stroke="#fb923c" stroke-width="3"/>
                    <text x="91" y="76" text-anchor="middle" fill="#fff" font-size="11" font-weight="900">EN kop</text>
                    <circle cx="195" cy="74" r="22" fill="rgba(250,204,21,0.28)" stroke="#fde047" stroke-width="3"/>
                    <circle cx="250" cy="74" r="22" fill="rgba(250,204,21,0.28)" stroke="#fde047" stroke-width="3"/>
                    <text x="222" y="42" text-anchor="middle" fill="#fde047" font-size="11.5" font-weight="900">TO / MANGE boller (-er)</text>
                </svg>
            `;

        // 1.2 Stof vs. Individ (Zoom-linse)
        case 'substance_zoom_in':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#0b1528"/>
                    <text x="20" y="24" fill="#7dd3fc" font-size="11" font-weight="800">MAKRO-LINSE TÆT PÅ STOFFET (Ingen ydre kant = 0 artikel)</text>
                    <circle cx="105" cy="74" r="34" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="3" stroke-dasharray="5,3"/>
                    <line x1="80" y1="64" x2="130" y2="64" stroke="#7dd3fc" stroke-width="2.5"/>
                    <line x1="76" y1="74" x2="134" y2="74" stroke="#7dd3fc" stroke-width="2.5"/>
                    <line x1="82" y1="84" x2="128" y2="84" stroke="#7dd3fc" stroke-width="2.5"/>
                    <text x="235" y="64" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="900">lavet af TRÆ • spiser FISK</text>
                    <text x="235" y="84" text-anchor="middle" fill="#7dd3fc" font-size="10.5" font-weight="800">Kun tekstur og materiale i fokus</text>
                </svg>
            `;
        case 'substance_zoom_out':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#1a1118"/>
                    <text x="20" y="24" fill="#fdba74" font-size="11" font-weight="800">HELHEDS-LINSE PÅ INDIVIDET (Ydre kontur = EN / ET)</text>
                    <!-- Et træ med stamme og krone -->
                    <rect x="78" y="78" width="12" height="24" fill="#a16207"/>
                    <circle cx="84" cy="60" r="22" fill="rgba(74,222,128,0.3)" stroke="#4ade80" stroke-width="2.5"/>
                    <text x="84" y="114" text-anchor="middle" fill="#86efac" font-size="10.5" font-weight="900">ET træ</text>
                    <!-- En fisk med hale -->
                    <ellipse cx="220" cy="72" rx="34" ry="16" fill="rgba(251,146,60,0.3)" stroke="#fb923c" stroke-width="2.5"/>
                    <polygon points="254,72 272,58 272,86" fill="#fb923c"/>
                    <text x="228" y="110" text-anchor="middle" fill="#fde047" font-size="11" font-weight="900">EN fisk • EN øl</text>
                </svg>
            `;

        // 1.3 Ubestemt vs. Bestemt (Spotlight-kegle)
        case 'spotlight_indef':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#0b1528"/>
                    <text x="20" y="24" fill="#7dd3fc" font-size="11" font-weight="800">BRED SØGEKEGLE OVER MÆNGDEN (Ubestemt: EN kop / stole)</text>
                    <rect x="55" y="56" width="38" height="36" rx="6" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4,3"/>
                    <rect x="115" y="56" width="38" height="36" rx="6" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4,3"/>
                    <rect x="175" y="56" width="38" height="36" rx="6" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4,3"/>
                    <text x="134" y="112" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="800">Hvilken som helst: »EN kop« (ny på scenen)</text>
                    <text x="295" y="78" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="900">? EN / ET ?</text>
                </svg>
            `;
        case 'spotlight_def':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#1a1118"/>
                    <text x="20" y="24" fill="#fdba74" font-size="11" font-weight="800">LÅST PROJEKTØR I FÆLLES SYNSFELT (Bestemt: KOP-PEN / STOL-ENE)</text>
                    <!-- Spotlight kegle -->
                    <polygon points="180,28 125,98 235,98" fill="rgba(250,204,21,0.16)"/>
                    <rect x="148" y="52" width="64" height="44" rx="8" fill="#ea580c" stroke="#fde047" stroke-width="3"/>
                    <text x="180" y="78" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="900">kop-PEN</text>
                    <text x="180" y="115" text-anchor="middle" fill="#fde047" font-size="11" font-weight="900">🔒 Ankeret (-EN / -ET / -NE) låser sig fast bagpå!</text>
                </svg>
            `;

        // 1.4 Baghængt vs. Foranstillet bestemthed (Adjektiv-kilen)
        case 'def_suffix_back':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#0b1528"/>
                    <text x="20" y="24" fill="#7dd3fc" font-size="11" font-weight="800">UDEN ADJEKTIV: Bestemtheds-ankeret hænger trygt BAGPÅ</text>
                    <rect x="85" y="48" width="110" height="46" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="2.5"/>
                    <text x="140" y="76" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="900">hus</text>
                    <rect x="195" y="48" width="75" height="46" rx="10" fill="#0284c7" stroke="#7dd3fc" stroke-width="3"/>
                    <text x="232" y="76" text-anchor="middle" fill="#fde047" font-size="15" font-weight="900">-ET 🔒</text>
                    <text x="180" y="114" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="800">hus-et • kop-pen • hus-ene</text>
                </svg>
            `;
        case 'def_wedge_front':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#1a1118"/>
                    <text x="18" y="24" fill="#fdba74" font-size="10.5" font-weight="800">ADJEKTIV-KILEN SKUBBER ANKERET FREM FORAN (DET + RØDE + HUS)</text>
                    <!-- Bue der viser at -ET er sprunget bagfra og frem foran -->
                    <path d="M 295 45 Q 180 15 65 45" fill="none" stroke="#fde047" stroke-width="2.5" stroke-dasharray="4,3"/>
                    <polygon points="68,39 58,47 71,48" fill="#fde047"/>
                    <rect x="28" y="50" width="76" height="44" rx="9" fill="#ca8a04" stroke="#fde047" stroke-width="3"/>
                    <text x="66" y="76" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="900">DET ⚡</text>
                    <rect x="116" y="50" width="108" height="44" rx="9" fill="#ea580c" stroke="#fed7aa" stroke-width="2.5"/>
                    <text x="170" y="76" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="900">rød-E (kile)</text>
                    <rect x="236" y="50" width="94" height="44" rx="9" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
                    <text x="283" y="76" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="900">hus (0)</text>
                </svg>
            `;

        // 1.5 Fra aktivitet til ting (at træne -> træning)
        case 'activity_flow':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#0b1528"/>
                    <text x="20" y="24" fill="#7dd3fc" font-size="11" font-weight="800">AKTIVITET I BEVÆGELSE (at + verbum)</text>
                    <path d="M 24 78 Q 85 40 150 78 T 275 78 T 335 68" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
                    <polygon points="325,60 342,68 326,76" fill="#38bdf8"/>
                    <text x="180" y="68" text-anchor="middle" fill="#ffffff" font-size="18" font-weight="900">at træne</text>
                    <text x="180" y="112" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="700">Levende handling i tiden</text>
                </svg>
            `;
        case 'activity_thing':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#1a1118"/>
                    <text x="20" y="24" fill="#fdba74" font-size="11" font-weight="800">STØBT TIL EN FAST TING (stamme + -ing)</text>
                    <rect x="70" y="42" width="220" height="50" rx="12" fill="rgba(251,146,60,0.22)" stroke="#fb923c" stroke-width="3"/>
                    <text x="180" y="73" text-anchor="middle" fill="#ffffff" font-size="18" font-weight="900">træn-ing / træningen</text>
                    <text x="180" y="112" text-anchor="middle" fill="#fde047" font-size="11" font-weight="800">Nu en fast enhed man kan pege på</text>
                </svg>
            `;

        // 1.4 Har vs. Er
        case 'engine_har':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#0b1528"/>
                    <text x="20" y="25" fill="#7dd3fc" font-size="11" font-weight="800">PROCES-MOTOREN (HAR): Aktivitet inden for samme zone</text>
                    <rect x="55" y="40" width="250" height="62" rx="12" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="6,4"/>
                    <circle cx="135" cy="74" r="16" fill="none" stroke="#38bdf8" stroke-width="3" stroke-dasharray="6,4">
                        <animateTransform attributeName="transform" type="rotate" from="0 135 74" to="360 135 74" dur="2s" repeatCount="infinite"/>
                    </circle>
                    <text x="225" y="72" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="900">HAR cyklet rundt</text>
                    <text x="225" y="89" text-anchor="middle" fill="#94a3b8" font-size="10">Fokus på selve arbejdet</text>
                </svg>
            `;
        case 'threshold_er':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#1a1118"/>
                    <text x="20" y="25" fill="#fdba74" font-size="11" font-weight="800">GRÆNSESKIFT (ER): Fra Zone A over målstregen til Zone B!</text>
                    <text x="70" y="75" text-anchor="middle" fill="#94a3b8" font-size="11" font-weight="800">Zone A (Hjem)</text>
                    <line x1="175" y1="36" x2="175" y2="105" stroke="#fde047" stroke-width="3" stroke-dasharray="4,3"/>
                    <path d="M 110 72 L 235 72" stroke="#fb923c" stroke-width="4"/>
                    <polygon points="235,65 250,72 235,79" fill="#fb923c"/>
                    <text x="295" y="72" text-anchor="middle" fill="#4ade80" font-size="12" font-weight="900">ER cyklet (Zone B)</text>
                </svg>
            `;

        // 2.7 Præfikser & projektøren
        case 'prefix_distance':
            return `
                <svg viewBox="0 0 380 120" width="100%" height="120" role="img" aria-label="Afstand med præposition: arbejde på teksten">
                    <rect width="380" height="120" rx="12" fill="#0f172a"/>
                    <text x="18" y="22" fill="#7dd3fc" font-size="10.5" font-weight="800">BUFFER-AFSTAND: Præpositionen (på / fra) holder lyset på afstand</text>
                    <rect x="20" y="42" width="84" height="44" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
                    <text x="62" y="69" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="800">arbejde</text>
                    <line x1="112" y1="64" x2="176" y2="64" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="5,4"/>
                    <polygon points="174,58 186,64 174,70" fill="#38bdf8"/>
                    <line x1="196" y1="34" x2="196" y2="96" stroke="#94a3b8" stroke-width="2.4" stroke-dasharray="4,4"/>
                    <rect x="176" y="49" width="40" height="28" rx="7" fill="#0f172a" stroke="#7dd3fc" stroke-width="1.8"/>
                    <text x="196" y="67" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="900">på</text>
                    <rect x="242" y="40" width="116" height="48" rx="11" fill="rgba(56,189,248,0.08)" stroke="#475569" stroke-width="1.8" stroke-dasharray="5,4"/>
                    <text x="300" y="62" text-anchor="middle" fill="#cbd5e1" font-size="12.5" font-weight="800">teksten</text>
                    <text x="300" y="78" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-weight="700">røve fra ham</text>
                    <text x="190" y="110" text-anchor="middle" fill="#94a3b8" font-size="10" font-weight="700">Småordet skaber en buffer før målet</text>
                </svg>
            `;
        case 'prefix_spotlight':
            return `
                <svg viewBox="0 0 380 120" width="100%" height="120" role="img" aria-label="Direkte træffer med præfiks: bearbejde teksten">
                    <rect width="380" height="120" rx="12" fill="#171219"/>
                    <text x="18" y="22" fill="#fdba74" font-size="10.5" font-weight="800">DIREKTE PROJEKTØR (BE-): Ingen buffer - fuldt lys på målet</text>
                    <polygon points="118,52 246,32 246,96 118,76" fill="rgba(251,191,36,0.16)"/>
                    <rect x="18" y="42" width="102" height="44" rx="10" fill="rgba(251,146,60,0.2)" stroke="#fb923c" stroke-width="2.2"/>
                    <text x="69" y="69" text-anchor="middle" fill="#fde68a" font-size="12.5" font-weight="900">be-arbejde</text>
                    <line x1="126" y1="64" x2="226" y2="64" stroke="#fbbf24" stroke-width="3.4"/>
                    <polygon points="224,57 238,64 224,71" fill="#fbbf24"/>
                    <rect x="242" y="38" width="118" height="52" rx="11" fill="rgba(251,191,36,0.2)" stroke="#fbbf24" stroke-width="2.4"/>
                    <text x="301" y="61" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="900">teksten</text>
                    <text x="301" y="78" text-anchor="middle" fill="#fde68a" font-size="9.5" font-weight="800">berøve ham</text>
                    <text x="190" y="110" text-anchor="middle" fill="#fdba74" font-size="10" font-weight="700">Præfikset trækker målet direkte ind i projektøren</text>
                </svg>
            `;

        // 1.5 Aspekt
        case 'aspect_wave':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#0b1528"/>
                    <text x="20" y="25" fill="#7dd3fc" font-size="11" font-weight="800">DVÆLENDE BØLGE (SIDDER OG + VERBUM): Ingen start/slut-kant</text>
                    <path d="M 35 75 Q 75 50 115 75 T 195 75 T 275 75 T 335 75" fill="none" stroke="#38bdf8" stroke-width="4"/>
                    <text x="180" y="106" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="800">sidder og drikker • ligger og læser (rolig strøm)</text>
                </svg>
            `;
        case 'aspect_launch':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#1a1118"/>
                    <text x="20" y="25" fill="#fdba74" font-size="11" font-weight="800">START-KATAPULT (SÆTTER SIG TIL AT): Skarpt startpunkt!</text>
                    <circle cx="80" cy="82" r="8" fill="#fde047"/>
                    <path d="M 80 82 L 155 48 L 310 48" fill="none" stroke="#fb923c" stroke-width="4"/>
                    <polygon points="310,42 324,48 310,54" fill="#fb923c"/>
                    <text x="195" y="88" text-anchor="middle" fill="#fdba74" font-size="11.5" font-weight="900">⚡ sætter sig til at arbejde hurtigt!</text>
                </svg>
            `;

        // 2.5 Retnings-magneten (Partikelverber & tryk)
        case 'particle_base':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#0f141b"/>
                    <rect x="26" y="38" width="114" height="44" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
                    <text x="83" y="65" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="800">'LUKKER</text>
                    <circle cx="248" cy="60" r="30" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5 4"/>
                    <rect x="236" y="42" width="24" height="36" rx="3" fill="#1e293b" stroke="#7dd3fc" stroke-width="2"/>
                    <circle cx="255" cy="60" r="2.2" fill="#7dd3fc"/>
                    <text x="248" y="109" text-anchor="middle" fill="#94a3b8" font-size="11" font-weight="700">Verbum alene - rolig ramme</text>
                </svg>
            `;
        case 'particle_op':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#0f141b"/>
                    <rect x="22" y="38" width="84" height="44" rx="10" fill="#1a212b" stroke="#475569" stroke-width="1.5"/>
                    <text x="64" y="65" text-anchor="middle" fill="#94a3b8" font-size="12.5" font-weight="700">₀lukker</text>
                    <rect x="110" y="38" width="72" height="44" rx="10" fill="rgba(251,191,36,0.2)" stroke="#fbbf24" stroke-width="2.2"/>
                    <text x="146" y="65" text-anchor="middle" fill="#fde68a" font-size="13.5" font-weight="900">'OP ↑</text>
                    <path d="M238 86 L238 40 L274 40" fill="none" stroke="#5eead4" stroke-width="2.4" stroke-linecap="round"/>
                    <path d="M274 40 L302 26" fill="none" stroke="#fbbf24" stroke-width="2.4" stroke-linecap="round"/>
                    <line x1="266" y1="82" x2="266" y2="46" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>
                    <polyline points="258,54 266,44 274,54" fill="none" stroke="#fbbf24" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                    <text x="268" y="109" text-anchor="middle" fill="#99f6e4" font-size="11" font-weight="700">Åbner rammen / tømmes helt</text>
                </svg>
            `;
        case 'particle_ned':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#0f141b"/>
                    <rect x="22" y="38" width="84" height="44" rx="10" fill="#1a212b" stroke="#475569" stroke-width="1.5"/>
                    <text x="64" y="65" text-anchor="middle" fill="#94a3b8" font-size="12.5" font-weight="700">₀skruer</text>
                    <rect x="110" y="38" width="76" height="44" rx="10" fill="rgba(251,191,36,0.2)" stroke="#fbbf24" stroke-width="2.2"/>
                    <text x="148" y="65" text-anchor="middle" fill="#fde68a" font-size="13.5" font-weight="900">'NED ↓</text>
                    <line x1="222" y1="84" x2="326" y2="84" stroke="#5eead4" stroke-width="2.4" stroke-linecap="round"/>
                    <path d="M226 44 Q238 28 250 44 T274 60 T298 72 T322 79" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/>
                    <line x1="274" y1="34" x2="274" y2="72" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>
                    <polyline points="266,64 274,74 282,64" fill="none" stroke="#fbbf24" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                    <text x="274" y="109" text-anchor="middle" fill="#99f6e4" font-size="11" font-weight="700">Sænker niveau / låser på flade</text>
                </svg>
            `;
        case 'particle_af':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#0f141b"/>
                    <rect x="22" y="38" width="80" height="44" rx="10" fill="#1a212b" stroke="#475569" stroke-width="1.5"/>
                    <text x="62" y="65" text-anchor="middle" fill="#94a3b8" font-size="12.5" font-weight="700">₀står</text>
                    <rect x="106" y="38" width="72" height="44" rx="10" fill="rgba(251,191,36,0.2)" stroke="#fbbf24" stroke-width="2.2"/>
                    <text x="142" y="65" text-anchor="middle" fill="#fde68a" font-size="13.5" font-weight="900">'AF ↘</text>
                    <rect x="216" y="40" width="42" height="32" rx="6" fill="#1e293b" stroke="#7dd3fc" stroke-width="2"/>
                    <circle cx="306" cy="74" r="13" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" stroke-width="2.2"/>
                    <line x1="264" y1="54" x2="292" y2="68" stroke="#fbbf24" stroke-width="2.8" stroke-linecap="round"/>
                    <polyline points="282,70 294,69 288,59" fill="none" stroke="#fbbf24" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
                    <text x="268" y="109" text-anchor="middle" fill="#99f6e4" font-size="11" font-weight="700">Slipper hinanden (adskillelse)</text>
                </svg>
            `;

        // 2.1 Kasse-folderen (I vs. PÅ)
        case 'box_3d_i':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#0b1528"/>
                    <text x="20" y="24" fill="#7dd3fc" font-size="11" font-weight="800">3D HULE MED REJSTE VÆGGE ➔ OMSLUTTET (I)</text>
                    <!-- Høje kassevægge omkring katten -->
                    <path d="M 110 38 L 110 98 L 250 98 L 250 38" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
                    <circle cx="180" cy="76" r="15" fill="#38bdf8"/>
                    <text x="180" y="80" text-anchor="middle" fill="#0b1528" font-size="10" font-weight="900">KAT</text>
                    <text x="180" y="116" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="900">Væggene omslutter: I kassen • I stuen • I Danmark</text>
                </svg>
            `;
        case 'box_2d_paa':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#1a1118"/>
                    <text x="20" y="24" fill="#fdba74" font-size="11" font-weight="800">2D FLAD OVERFLADE UDEN VÆGGE ➔ EKSPONERET (PÅ)</text>
                    <!-- Kassen klappet helt fladt ned -->
                    <line x1="75" y1="88" x2="285" y2="88" stroke="#fb923c" stroke-width="6" stroke-linecap="round"/>
                    <circle cx="180" cy="68" r="15" fill="#fb923c"/>
                    <text x="180" y="72" text-anchor="middle" fill="#fff" font-size="10" font-weight="900">KAT</text>
                    <text x="180" y="114" text-anchor="middle" fill="#fdba74" font-size="11.5" font-weight="900">Kun en flade under: PÅ kassen • PÅ bordet • PÅ Fyn</text>
                </svg>
            `;

        // 3.2 Greb vs. Fokus (Præpositionsverber)
        case 'prep_greb':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#0f141b"/>
                    <rect x="108" y="16" width="144" height="76" rx="14" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="2.4"/>
                    <polygon points="180,26 144,52 216,52" fill="#1e293b" stroke="#7dd3fc" stroke-width="2"/>
                    <rect x="152" y="52" width="56" height="30" fill="#1e293b" stroke="#7dd3fc" stroke-width="2"/>
                    <rect x="173" y="62" width="14" height="20" fill="#38bdf8" opacity="0.5"/>
                    <text x="180" y="110" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="800">HELHED & RESULTAT - direkte greb (byggede huset)</text>
                </svg>
            `;
        case 'prep_fokus':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#0f141b"/>
                    <circle cx="68" cy="58" r="14" fill="#1e293b" stroke="#fbbf24" stroke-width="2"/>
                    <text x="68" y="62" text-anchor="middle" fill="#fde68a" font-size="9.5" font-weight="800">DE</text>
                    <polygon points="86,56 206,30 206,84" fill="rgba(251,191,36,0.14)"/>
                    <line x1="88" y1="58" x2="198" y2="58" stroke="#fbbf24" stroke-width="2.4" stroke-dasharray="6 4"/>
                    <polyline points="190,51 200,58 190,65" fill="none" stroke="#fbbf24" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
                    <polyline points="214,52 250,28 286,52" fill="none" stroke="#fbbf24" stroke-width="2" stroke-dasharray="5 4"/>
                    <rect x="222" y="52" width="56" height="30" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
                    <text x="180" y="110" text-anchor="middle" fill="#fde68a" font-size="11" font-weight="800">KONTAKT & PROCES - rettet fokus (byggede på huset)</text>
                </svg>
            `;

        // 2.2 Denne vs. Den
        case 'deixis_near':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#0b1528"/>
                    <text x="20" y="24" fill="#7dd3fc" font-size="11" font-weight="800">GRIBE-ZONEN (0,3 m): Lige her i min hånd (DENNE / DETTE)</text>
                    <circle cx="95" cy="72" r="28" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="2.5"/>
                    <text x="95" y="76" text-anchor="middle" fill="#fff" font-size="11" font-weight="900">DENNE kop</text>
                    <text x="235" y="76" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="800">Tæt nok til at røre ved!</text>
                </svg>
            `;
        case 'deixis_far':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#1a1118"/>
                    <text x="20" y="24" fill="#fdba74" font-size="11" font-weight="800">PEGEFINGER-ZONEN (15 m): Langt derovre (DEN / DET)</text>
                    <circle cx="65" cy="75" r="12" fill="#94a3b8"/>
                    <line x1="82" y1="75" x2="255" y2="75" stroke="#fb923c" stroke-width="3" stroke-dasharray="6,4"/>
                    <polygon points="255,69 268,75 255,81" fill="#fb923c"/>
                    <circle cx="298" cy="75" r="20" fill="rgba(251,146,60,0.25)" stroke="#fb923c" stroke-width="2.5"/>
                    <text x="298" y="79" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="900">DEN kop</text>
                </svg>
            `;

        // 2.3 Tidens kamera
        case 'time_now':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#0b1528"/>
                    <text x="20" y="24" fill="#7dd3fc" font-size="11" font-weight="800">NU-SCENEN ER TÆNDT (Nutid -r & Førnutid har/er)</text>
                    <circle cx="180" cy="74" r="34" fill="rgba(56,189,248,0.25)" stroke="#38bdf8" stroke-width="3"/>
                    <text x="180" y="78" text-anchor="middle" fill="#fff" font-size="12" font-weight="900">HER & NU (Scvelys)</text>
                </svg>
            `;
        case 'time_past':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#1a1118"/>
                    <text x="20" y="24" fill="#fdba74" font-size="11" font-weight="800">LUKKET DATIDS-KIKKERT (Datid -ede/-te: I går kl. 7)</text>
                    <rect x="45" y="52" width="110" height="44" rx="8" fill="rgba(251,146,60,0.2)" stroke="#fb923c" stroke-width="2.5"/>
                    <text x="100" y="78" text-anchor="middle" fill="#fdba74" font-size="11" font-weight="900">I går (Lukket boks)</text>
                    <line x1="185" y1="38" x2="185" y2="108" stroke="#ef4444" stroke-width="3"/>
                    <text x="270" y="78" text-anchor="middle" fill="#94a3b8" font-size="11">Adskilt fra nuet</text>
                </svg>
            `;

        // 2.4 Dørtærskel-låsen (-e vs. 0)
        case 'threshold_inside_e':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#0b1528"/>
                    <text x="20" y="24" fill="#7dd3fc" font-size="11" font-weight="800">INDEN FOR DØRKARMEN I RO ➔ LÅST MED "-E"</text>
                    <rect x="65" y="38" width="145" height="68" rx="10" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="3"/>
                    <text x="137" y="75" text-anchor="middle" fill="#fff" font-size="14" font-weight="900">hjemm-E • ind-E</text>
                    <text x="285" y="75" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="800">🔒 -E holder roen</text>
                </svg>
            `;
        case 'threshold_cross_0':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#1a1118"/>
                    <text x="20" y="24" fill="#fdba74" font-size="11" font-weight="800">FODEN KRYDSER DØRTRINET ➔ "-E" FALDER AF!</text>
                    <line x1="175" y1="35" x2="175" y2="108" stroke="#fde047" stroke-width="4" stroke-dasharray="5,3"/>
                    <path d="M 85 72 L 235 72" stroke="#fb923c" stroke-width="5"/>
                    <polygon points="235,64 252,72 235,80" fill="#fb923c"/>
                    <text x="120" y="58" text-anchor="middle" fill="#fff" font-size="13" font-weight="900">går HJEM / IND</text>
                    <text x="295" y="88" text-anchor="middle" fill="#f87171" font-size="12" font-weight="900">✂️ (-e faldt af!)</text>
                </svg>
            `;

        // 2.5 Sin vs. Hans (Refleksiv elastik)
        case 'reflexive_sin':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#071c18"/>
                    <text x="20" y="24" fill="#4ade80" font-size="11" font-weight="800">REFLEKSIV ELASTIK (SIN): Springer tilbage til Subjektet selv!</text>
                    <circle cx="95" cy="82" r="22" fill="#16a34a" stroke="#86efac" stroke-width="2.5"/>
                    <text x="95" y="86" text-anchor="middle" fill="#fff" font-size="11" font-weight="900">Mads₁</text>
                    <!-- Elastik-bue ud til frakken og tilbage til Mads -->
                    <path d="M 117 75 Q 180 28 235 72" fill="none" stroke="#4ade80" stroke-width="3.5"/>
                    <polygon points="122,68 114,77 125,79" fill="#4ade80"/>
                    <rect x="235" y="58" width="90" height="36" rx="8" fill="#064e3b" stroke="#4ade80" stroke-width="2.5"/>
                    <text x="280" y="80" text-anchor="middle" fill="#86efac" font-size="11.5" font-weight="900">SIN₁ frakke</text>
                </svg>
            `;
        case 'external_hans':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#1a1118"/>
                    <text x="20" y="24" fill="#fdba74" font-size="11" font-weight="800">EKSTERN PIL (HANS): Peger VÆK fra Mads ud på Peter!</text>
                    <circle cx="70" cy="82" r="20" fill="#334155" stroke="#94a3b8" stroke-width="2"/>
                    <text x="70" y="86" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="800">Mads₁</text>
                    <path d="M 92 82 L 245 82" stroke="#fb923c" stroke-width="3.5" stroke-dasharray="6,3"/>
                    <polygon points="245,76 258,82 245,88" fill="#fb923c"/>
                    <circle cx="290" cy="82" r="22" fill="#ea580c" stroke="#fed7aa" stroke-width="2.5"/>
                    <text x="290" y="80" text-anchor="middle" fill="#fff" font-size="10" font-weight="900">Peter₂</text>
                    <text x="290" y="93" text-anchor="middle" fill="#fde047" font-size="9.5" font-weight="900">(HANS₂)</text>
                </svg>
            `;

        // 2.6 Social deiksis
        case 'social_close':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#0b1528"/>
                    <text x="20" y="24" fill="#7dd3fc" font-size="11" font-weight="800">DIREKTE NÆRHED (NUTID): 0 m buffer mellem nære venner</text>
                    <circle cx="145" cy="75" r="20" fill="#0284c7"/>
                    <circle cx="215" cy="75" r="20" fill="#0284c7"/>
                    <line x1="165" y1="75" x2="195" y2="75" stroke="#7dd3fc" stroke-width="4"/>
                    <text x="180" y="112" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="900">»Vil du have en kop kaffe?«</text>
                </svg>
            `;
        case 'social_buffer':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#1a1118"/>
                    <text x="20" y="24" fill="#fdba74" font-size="11" font-weight="800">HØFLIGHEDS-LUFTPUDE (DATID): Giver fremmede rum til at sige nej</text>
                    <circle cx="85" cy="75" r="18" fill="#475569"/>
                    <rect x="125" y="55" width="110" height="38" rx="19" fill="rgba(251,146,60,0.22)" stroke="#fb923c" stroke-width="2" stroke-dasharray="4,3"/>
                    <text x="180" y="78" text-anchor="middle" fill="#fde047" font-size="10.5" font-weight="900">Datids-buffer</text>
                    <circle cx="275" cy="75" r="18" fill="#ea580c"/>
                </svg>
            `;
        case 'hypotese_virkelig':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#0b1528"/>
                    <text x="180" y="22" text-anchor="middle" fill="#7dd3fc" font-size="10.5" font-weight="800">VIRKELIGHEDSNÆR (NUTID): Fast grund under fødderne</text>
                    <line x1="28" y1="86" x2="332" y2="86" stroke="#38bdf8" stroke-width="2.5"/>
                    <circle cx="105" cy="64" r="15" fill="#0284c7"/>
                    <line x1="126" y1="64" x2="206" y2="64" stroke="#7dd3fc" stroke-width="2.5"/>
                    <polygon points="214,64 202,58 202,70" fill="#7dd3fc"/>
                    <rect x="220" y="48" width="96" height="32" rx="8" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="1.8"/>
                    <text x="268" y="68" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="800">Kan ske nu</text>
                    <text x="180" y="109" text-anchor="middle" fill="#7dd3fc" font-size="10.5" font-weight="900">»Hvis jeg har tid, kommer jeg forbi.«</text>
                </svg>
            `;
        case 'hypotese_droem':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#1a1118"/>
                    <text x="180" y="22" text-anchor="middle" fill="#fdba74" font-size="10.5" font-weight="800">FORESTILLING &amp; ØNSKE (DATID): 1 skridts afstand</text>
                    <circle cx="68" cy="64" r="15" fill="#475569"/>
                    <line x1="88" y1="64" x2="196" y2="64" stroke="#fb923c" stroke-width="2.5" stroke-dasharray="5,4"/>
                    <polygon points="204,64 192,58 192,70" fill="#fb923c"/>
                    <rect x="212" y="44" width="118" height="40" rx="20" fill="rgba(251,146,60,0.18)" stroke="#fb923c" stroke-width="1.8" stroke-dasharray="4,3"/>
                    <text x="271" y="68" text-anchor="middle" fill="#fde047" font-size="10.5" font-weight="900">Drøm / Hypotese</text>
                    <text x="180" y="109" text-anchor="middle" fill="#fdba74" font-size="10.5" font-weight="900">»Hvis jeg havde tid, ville jeg rejse.«</text>
                </svg>
            `;
        case 'hypotese_dobbelt':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#161124"/>
                    <text x="180" y="22" text-anchor="middle" fill="#c4b5fd" font-size="10.5" font-weight="800">DOBBELT AFSTAND (FØRDATID): Forbi i tid + skete ikke</text>
                    <circle cx="48" cy="64" r="14" fill="#475569"/>
                    <line x1="66" y1="64" x2="136" y2="64" stroke="#a78bfa" stroke-width="2.2" stroke-dasharray="4,4"/>
                    <line x1="144" y1="44" x2="144" y2="84" stroke="#f43f5e" stroke-width="2.5"/>
                    <text x="144" y="39" text-anchor="middle" fill="#fda4af" font-size="8.5" font-weight="800">Lukket tid</text>
                    <line x1="152" y1="64" x2="218" y2="64" stroke="#a78bfa" stroke-width="2.2" stroke-dasharray="4,4"/>
                    <polygon points="226,64 214,58 214,70" fill="#a78bfa"/>
                    <rect x="232" y="44" width="106" height="40" rx="18" fill="rgba(167,139,250,0.16)" stroke="#a78bfa" stroke-width="1.8" stroke-dasharray="4,3"/>
                    <text x="285" y="68" text-anchor="middle" fill="#ddd6fe" font-size="10" font-weight="900">Skete aldrig</text>
                    <text x="180" y="109" text-anchor="middle" fill="#c4b5fd" font-size="10.2" font-weight="900">»Hvis jeg havde læst mere, ville jeg have bestået.«</text>
                </svg>
            `;

        // 3.1 Klippe vs. Plankebro vs. Tynd is
        case 'ground_cliff':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#0b1528"/>
                    <text x="20" y="24" fill="#7dd3fc" font-size="11" font-weight="800">GRANITKLIPPE UNDER FØDDERNE (100% Vished: helt sikkert)</text>
                    <path d="M 40 82 L 320 82 L 335 115 L 25 115 Z" fill="#334155" stroke="#38bdf8" stroke-width="3"/>
                    <text x="180" y="103" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="900">MASSIV GRANIT • 100% FAST GRUND</text>
                </svg>
            `;
        case 'ground_plank':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#17160b"/>
                    <text x="20" y="24" fill="#fde047" font-size="11" font-weight="800">FJEDRENDE PLANKEBRO (70% Skøn: formentlig / sandsynligvis)</text>
                    <path d="M 45 78 Q 180 96 315 78" fill="none" stroke="#facc15" stroke-width="6" stroke-linecap="round"/>
                    <text x="180" y="62" text-anchor="middle" fill="#fde047" font-size="12" font-weight="900">Planken fjedrer lidt under fødderne</text>
                </svg>
            `;
        case 'ground_ice':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#1a1118"/>
                    <text x="20" y="24" fill="#fdba74" font-size="11" font-weight="800">KRAKELERENDE TYND IS (15–40% Tvivl: måske / næppe)</text>
                    <line x1="40" y1="82" x2="320" y2="82" stroke="#fb923c" stroke-width="2.5" stroke-dasharray="8,5"/>
                    <path d="M 145 82 L 160 98 L 175 86 L 195 104" fill="none" stroke="#ef4444" stroke-width="2.5"/>
                    <text x="180" y="64" text-anchor="middle" fill="#fca5a5" font-size="12" font-weight="900">⚡ Isen slår revner under vægten!</text>
                </svg>
            `;

        // 3.2 Evidensens kilde (jo, nok, vist)
        case 'evidens_jo':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#0b1528"/>
                    <text x="20" y="24" fill="#7dd3fc" font-size="11" font-weight="800">FÆLLES VIDENS-CIRKEL MELLEM TALER & LYTTER (JO)</text>
                    <circle cx="145" cy="76" r="32" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="2.5"/>
                    <circle cx="215" cy="76" r="32" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="2.5"/>
                    <text x="180" y="80" text-anchor="middle" fill="#fff" font-size="13" font-weight="900">JO (Os begge)</text>
                </svg>
            `;
        case 'evidens_nok':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#17160b"/>
                    <text x="20" y="24" fill="#fde047" font-size="11" font-weight="800">INDRE MAVE-KOMPAS (NOK) & UDSTRAKT HÅND (VEL?)</text>
                    <circle cx="180" cy="76" r="28" fill="rgba(250,204,21,0.22)" stroke="#facc15" stroke-width="3"/>
                    <text x="180" y="80" text-anchor="middle" fill="#fde047" font-size="12.5" font-weight="900">NOK (Egen mave)</text>
                </svg>
            `;
        case 'evidens_vist':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#1a1118"/>
                    <text x="20" y="24" fill="#fdba74" font-size="11" font-weight="800">ANDENHÅNDS-RYGTE UDEFRA BYEN (VIST)</text>
                    <path d="M 45 55 Q 115 35 175 72" fill="none" stroke="#fb923c" stroke-width="3" stroke-dasharray="5,4"/>
                    <polygon points="175,66 186,74 173,78" fill="#fb923c"/>
                    <rect x="195" y="54" width="125" height="40" rx="10" fill="rgba(251,146,60,0.2)" stroke="#fb923c" stroke-width="2"/>
                    <text x="257" y="78" text-anchor="middle" fill="#fed7aa" font-size="11.5" font-weight="900">Hørt udefra: VIST</text>
                </svg>
            `;

        // 3.3 Synes vs. Tror
        case 'mind_synes':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#0b1528"/>
                    <text x="20" y="24" fill="#7dd3fc" font-size="11" font-weight="800">KROPPENS SANSER (Tunge, Øjne, Hud) ➔ JEG SYNES</text>
                    <rect x="65" y="60" width="46" height="36" rx="6" fill="#0284c7"/>
                    <text x="88" y="82" text-anchor="middle" fill="#fff" font-size="10" font-weight="800">KAFFE</text>
                    <path d="M 118 76 L 210 76" stroke="#38bdf8" stroke-width="4"/>
                    <polygon points="210,69 224,76 210,83" fill="#38bdf8"/>
                    <circle cx="265" cy="76" r="28" fill="rgba(56,189,248,0.25)" stroke="#38bdf8" stroke-width="2.5"/>
                    <text x="265" y="74" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="900">TUNGE &amp;</text>
                    <text x="265" y="88" text-anchor="middle" fill="#7dd3fc" font-size="10.5" font-weight="900">MAVE</text>
                </svg>
            `;
        case 'mind_tror':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#1a1118"/>
                    <text x="20" y="24" fill="#fdba74" font-size="11" font-weight="800">PANDENS TANKE-PROJEKTION (Uafprøvet gæt) ➔ JEG TROR</text>
                    <circle cx="115" cy="82" r="22" fill="#334155" stroke="#fb923c" stroke-width="2.5"/>
                    <text x="115" y="86" text-anchor="middle" fill="#fff" font-size="10" font-weight="900">PANDE</text>
                    <path d="M 142 72 L 220 58" stroke="#fb923c" stroke-width="3" stroke-dasharray="5,4"/>
                    <ellipse cx="272" cy="62" rx="55" ry="26" fill="rgba(251,146,60,0.2)" stroke="#fb923c" stroke-width="2" stroke-dasharray="4,3"/>
                    <text x="272" y="66" text-anchor="middle" fill="#fed7aa" font-size="11" font-weight="900">? Gæt om regn ?</text>
                </svg>
            `;

        // 3.4 Modalverber
        case 'modal_internal':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#0b1528"/>
                    <text x="20" y="24" fill="#7dd3fc" font-size="11" font-weight="800">INDRE DRIVKRAFT & KAPACITET (VIL = Hjerte • KAN = Muskel)</text>
                    <circle cx="125" cy="76" r="26" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="3"/>
                    <text x="125" y="80" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="900">VIL / KAN</text>
                    <path d="M 156 76 L 285 76" stroke="#38bdf8" stroke-width="4"/>
                    <polygon points="285,69 300,76 285,83" fill="#38bdf8"/>
                </svg>
            `;
        case 'modal_external':
            return `
                <svg viewBox="0 0 360 125" width="100%" height="125">
                    <rect width="360" height="125" rx="12" fill="#1a1118"/>
                    <text x="20" y="24" fill="#fdba74" font-size="11" font-weight="800">YDRE PRES & PORTVAGT (SKAL = Pres bagfra • MÅ = Bom løftes)</text>
                    <path d="M 45 76 L 135 76" stroke="#fb923c" stroke-width="5"/>
                    <polygon points="135,68 150,76 135,84" fill="#fb923c"/>
                    <circle cx="185" cy="76" r="22" fill="#ea580c"/>
                    <text x="185" y="80" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="900">SKAL/MÅ</text>
                    <line x1="255" y1="42" x2="295" y2="88" stroke="#4ade80" stroke-width="4" stroke-linecap="round"/>
                </svg>
            `;

        // 5.1 Derfor vs. Fordi (Nordisk minimalistisk visuel scene uden jargon)
        case 'causal_forward':
            return `
                <svg viewBox="0 0 380 120" width="100%" height="120" role="img" aria-label="Det regner, derfor tager Mads jakke på">
                    <rect width="380" height="120" rx="12" fill="#0f172a"/>
                    <!-- Venstre: Regnsky (Grund) -->
                    <rect x="14" y="18" width="114" height="84" rx="11" fill="#151f33" stroke="rgba(148,163,184,0.28)" stroke-width="1.4"/>
                    <g transform="translate(50, 26)" stroke="#7dd3fc" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M 10 22 H 32 A 7 7 0 0 0 33 8 A 10 10 0 0 0 14 6 A 7 7 0 0 0 10 22 Z" fill="rgba(56,189,248,0.16)"/>
                        <line x1="15" y1="27" x2="13" y2="33"/>
                        <line x1="22" y1="27" x2="20" y2="33"/>
                        <line x1="29" y1="27" x2="27" y2="33"/>
                    </g>
                    <text x="71" y="84" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-weight="700">Det regner</text>

                    <!-- Midte: Fremad-pil med varm-gul fokus-ring -->
                    <rect x="140" y="28" width="96" height="58" rx="11" fill="rgba(251,191,36,0.09)" stroke="#fbbf24" stroke-width="2.2"/>
                    <text x="188" y="49" text-anchor="middle" fill="#fde047" font-size="12" font-weight="900">derfor</text>
                    <path d="M 154 64 L 214 64" stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round"/>
                    <polygon points="212,58 224,64 212,70" fill="#38bdf8"/>
                    <text x="188" y="79" text-anchor="middle" fill="#7dd3fc" font-size="9.5" font-weight="700">+ verbum (tager)</text>

                    <!-- Højre: Regnjakke (Resultat) -->
                    <rect x="248" y="18" width="118" height="84" rx="11" fill="rgba(2,132,199,0.22)" stroke="#38bdf8" stroke-width="1.8"/>
                    <g transform="translate(289, 25)" stroke="#bae6fd" stroke-width="2" fill="rgba(56,189,248,0.18)" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M 12 6 L 4 12 L 8 19 L 11 16 L 11 32 L 25 32 L 25 16 L 28 19 L 32 12 L 24 6 L 21 9 H 15 Z"/>
                        <line x1="18" y1="9" x2="18" y2="32"/>
                    </g>
                    <text x="307" y="84" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800">tager Mads jakke på</text>
                </svg>
            `;
        case 'causal_rearview':
            return `
                <svg viewBox="0 0 380 120" width="100%" height="120" role="img" aria-label="Mads tager jakke på, fordi det regner">
                    <rect width="380" height="120" rx="12" fill="#171219"/>
                    <!-- Venstre: Regnjakke (Handling) -->
                    <rect x="14" y="18" width="118" height="84" rx="11" fill="rgba(234,88,12,0.22)" stroke="#fb923c" stroke-width="1.8"/>
                    <g transform="translate(55, 25)" stroke="#fed7aa" stroke-width="2" fill="rgba(251,146,60,0.18)" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M 12 6 L 4 12 L 8 19 L 11 16 L 11 32 L 25 32 L 25 16 L 28 19 L 32 12 L 24 6 L 21 9 H 15 Z"/>
                        <line x1="18" y1="9" x2="18" y2="32"/>
                    </g>
                    <text x="73" y="84" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800">Mads tager jakke på</text>

                    <!-- Midte: Tilbage-pil med varm-gul fokus-ring -->
                    <rect x="144" y="28" width="96" height="58" rx="11" fill="rgba(251,191,36,0.09)" stroke="#fbbf24" stroke-width="2.2"/>
                    <text x="192" y="49" text-anchor="middle" fill="#fde047" font-size="12" font-weight="900">fordi</text>
                    <path d="M 226 64 L 166 64" stroke="#fb923c" stroke-width="3.2" stroke-linecap="round"/>
                    <polygon points="168,58 156,64 168,70" fill="#fb923c"/>
                    <text x="192" y="79" text-anchor="middle" fill="#fdba74" font-size="9.5" font-weight="700">+ subjekt (det)</text>

                    <!-- Højre: Regnsky (Grund) -->
                    <rect x="252" y="18" width="114" height="84" rx="11" fill="#1f1722" stroke="rgba(251,146,60,0.32)" stroke-width="1.4"/>
                    <g transform="translate(288, 26)" stroke="#fdba74" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M 10 22 H 32 A 7 7 0 0 0 33 8 A 10 10 0 0 0 14 6 A 7 7 0 0 0 10 22 Z" fill="rgba(251,146,60,0.16)"/>
                        <line x1="15" y1="27" x2="13" y2="33"/>
                        <line x1="22" y1="27" x2="20" y2="33"/>
                        <line x1="29" y1="27" x2="27" y2="33"/>
                    </g>
                    <text x="309" y="84" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-weight="700">det regner</text>
                </svg>
            `;

        // 5.2 Men vs. Selvom/Alligevel
        case 'barrier_turn':
            return `
                <svg viewBox="0 0 380 120" width="100%" height="120" role="img" aria-label="Solen skinner, men vinden er iskold">
                    <rect width="380" height="120" rx="12" fill="#0f172a"/>
                    <rect x="16" y="26" width="114" height="68" rx="11" fill="#151f33" stroke="rgba(148,163,184,0.28)" stroke-width="1.4"/>
                    <text x="73" y="65" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-weight="700">Solen skinner</text>

                    <rect x="144" y="30" width="90" height="58" rx="11" fill="rgba(251,191,36,0.09)" stroke="#fbbf24" stroke-width="2.2"/>
                    <text x="189" y="53" text-anchor="middle" fill="#fde047" font-size="12.5" font-weight="900">men</text>
                    <path d="M 164 68 L 210 68 M 204 63 L 211 68 L 204 73" fill="none" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M 210 75 L 164 75 M 170 70 L 163 75 L 170 80" fill="none" stroke="#f472b6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>

                    <rect x="248" y="26" width="116" height="68" rx="11" fill="rgba(2,132,199,0.22)" stroke="#38bdf8" stroke-width="1.8"/>
                    <text x="306" y="65" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="800">vinden er kold</text>
                </svg>
            `;
        case 'barrier_break':
            return `
                <svg viewBox="0 0 380 120" width="100%" height="120" role="img" aria-label="Selvom det stormer, cykler Mads alligevel">
                    <rect width="380" height="120" rx="12" fill="#171219"/>
                    <rect x="16" y="24" width="126" height="72" rx="11" fill="rgba(239,68,68,0.16)" stroke="#f87171" stroke-width="1.6" stroke-dasharray="4,3"/>
                    <text x="79" y="53" text-anchor="middle" fill="#fca5a5" font-size="11" font-weight="800">Selvom</text>
                    <text x="79" y="72" text-anchor="middle" fill="#f1f5f9" font-size="11" font-weight="700">det stormer,</text>

                    <path d="M 150 60 L 194 60" stroke="#fbbf24" stroke-width="3.2" stroke-linecap="round"/>
                    <polygon points="192,54 204,60 192,66" fill="#fbbf24"/>

                    <rect x="210" y="20" width="154" height="80" rx="11" fill="rgba(251,191,36,0.09)" stroke="#fbbf24" stroke-width="2.2"/>
                    <text x="287" y="52" text-anchor="middle" fill="#fde047" font-size="12" font-weight="900">cykler Mads</text>
                    <text x="287" y="72" text-anchor="middle" fill="#86efac" font-size="11.5" font-weight="800">alligevel</text>
                    <text x="287" y="90" text-anchor="middle" fill="#94a3b8" font-size="9">verbum først (V2)</text>
                </svg>
            `;

        // 5.4 Hvis vs. Om vs. Eller
        case 'bridge_hvis':
            return `
                <svg viewBox="0 0 380 120" width="100%" height="120" role="img" aria-label="Hvis det regner, så tager Mads toget">
                    <rect width="380" height="120" rx="12" fill="#0f172a"/>
                    <rect x="16" y="20" width="126" height="80" rx="11" fill="#151f33" stroke="#38bdf8" stroke-width="1.6"/>
                    <text x="79" y="38" text-anchor="middle" fill="#94a3b8" font-size="8.5" font-weight="800" letter-spacing="0.06em">BETINGELSE</text>
                    <text x="79" y="58" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="900">Hvis</text>
                    <text x="79" y="76" text-anchor="middle" fill="#f1f5f9" font-size="11" font-weight="700">det regner,</text>
                    <text x="79" y="92" text-anchor="middle" fill="#64748b" font-size="8.5">i tilfælde af at</text>

                    <path d="M 148 60 Q 178 36 204 60" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="200,53 210,62 197,64" fill="#38bdf8"/>

                    <rect x="214" y="20" width="150" height="80" rx="11" fill="rgba(251,191,36,0.09)" stroke="#fbbf24" stroke-width="2.2"/>
                    <text x="289" y="38" text-anchor="middle" fill="#94a3b8" font-size="8.5" font-weight="800" letter-spacing="0.06em">RESULTAT</text>
                    <text x="289" y="57" text-anchor="middle" fill="#fde047" font-size="11.5" font-weight="900">(så) tager Mads</text>
                    <text x="289" y="75" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">toget</text>
                    <text x="289" y="92" text-anchor="middle" fill="#94a3b8" font-size="8.5">verbum først (V2)</text>
                </svg>
            `;
        case 'question_om':
            return `
                <svg viewBox="0 0 380 120" width="100%" height="120" role="img" aria-label="Mads ved ikke, om det regner (ja eller nej?)">
                    <rect width="380" height="120" rx="12" fill="#0f172a"/>
                    <!-- Venstre: Tvivl / spørgsmål -->
                    <rect x="14" y="24" width="114" height="72" rx="11" fill="#151f33" stroke="rgba(148,163,184,0.32)" stroke-width="1.4"/>
                    <text x="71" y="46" text-anchor="middle" fill="#94a3b8" font-size="8.5" font-weight="800" letter-spacing="0.06em">TVIVL / SPØRGSMÅL</text>
                    <text x="71" y="65" text-anchor="middle" fill="#f1f5f9" font-size="11" font-weight="800">Mads ved ikke,</text>
                    <text x="71" y="83" text-anchor="middle" fill="#64748b" font-size="8.5">spørger · tjekker</text>

                    <!-- Midte: om-knude -->
                    <rect x="140" y="32" width="66" height="56" rx="11" fill="rgba(34,211,238,0.14)" stroke="#22d3ee" stroke-width="2.2"/>
                    <text x="173" y="57" text-anchor="middle" fill="#22d3ee" font-size="13.5" font-weight="900">om</text>
                    <text x="173" y="75" text-anchor="middle" fill="#a5f3fc" font-size="8.5" font-weight="700">ja / nej?</text>

                    <!-- Pile til JA / NEJ -->
                    <path d="M 210 52 L 242 38" fill="none" stroke="#4ade80" stroke-width="2.4" stroke-linecap="round"/>
                    <polygon points="237,34 247,36 241,44" fill="#4ade80"/>
                    <path d="M 210 68 L 242 82" fill="none" stroke="#f87171" stroke-width="2.4" stroke-linecap="round"/>
                    <polygon points="241,76 247,84 237,86" fill="#f87171"/>

                    <!-- Højre: JA / NEJ muligheder -->
                    <rect x="250" y="16" width="116" height="38" rx="9" fill="rgba(74,222,128,0.12)" stroke="#4ade80" stroke-width="1.5"/>
                    <text x="308" y="33" text-anchor="middle" fill="#86efac" font-size="9" font-weight="900">JA</text>
                    <text x="308" y="47" text-anchor="middle" fill="#f1f5f9" font-size="10.5" font-weight="700">det regner</text>

                    <rect x="250" y="66" width="116" height="38" rx="9" fill="rgba(248,113,113,0.1)" stroke="#f87171" stroke-width="1.5" stroke-dasharray="4,2"/>
                    <text x="308" y="83" text-anchor="middle" fill="#fca5a5" font-size="9" font-weight="900">NEJ (eller ej)</text>
                    <text x="308" y="97" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-weight="700">det regner ikke</text>
                </svg>
            `;
        case 'fork_eller':
            return `
                <svg viewBox="0 0 380 120" width="100%" height="120" role="img" aria-label="Enten cykler Mads, eller også tager han bussen">
                    <rect width="380" height="120" rx="12" fill="#171219"/>
                    <rect x="16" y="34" width="94" height="52" rx="11" fill="rgba(251,191,36,0.09)" stroke="#fbbf24" stroke-width="2.2"/>
                    <text x="63" y="56" text-anchor="middle" fill="#fde047" font-size="11.5" font-weight="900">enten /</text>
                    <text x="63" y="73" text-anchor="middle" fill="#fde047" font-size="11.5" font-weight="900">eller</text>

                    <path d="M 116 60 L 166 60 L 214 36 M 166 60 L 214 84" fill="none" stroke="#fb923c" stroke-width="3.2" stroke-linecap="round"/>
                    <rect x="220" y="16" width="144" height="36" rx="9" fill="rgba(251,146,60,0.2)" stroke="#fb923c" stroke-width="1.6"/>
                    <text x="292" y="39" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800">cykler Mads</text>
                    <rect x="220" y="68" width="144" height="36" rx="9" fill="#1f1722" stroke="rgba(251,146,60,0.45)" stroke-width="1.6"/>
                    <text x="292" y="91" text-anchor="middle" fill="#fed7aa" font-size="11" font-weight="800">tager han bussen</text>
                </svg>
            `;

        // 5.4 Verbet på plads 2 (V2)
        case 'v2_spring_rest':
            return `
                <svg viewBox="0 0 380 120" width="100%" height="120" role="img" aria-label="1. Mads · 2. cykler · 3. i parken">
                    <rect width="380" height="120" rx="12" fill="#0f172a"/>
                    <rect x="16" y="28" width="106" height="64" rx="10" fill="rgba(22,163,74,0.22)" stroke="#4ade80" stroke-width="1.8"/>
                    <text x="69" y="50" text-anchor="middle" fill="#86efac" font-size="9.5" font-weight="700">PLADS 1</text>
                    <text x="69" y="72" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="800">Mads</text>

                    <rect x="136" y="22" width="108" height="76" rx="11" fill="rgba(251,191,36,0.09)" stroke="#fbbf24" stroke-width="2.4"/>
                    <text x="190" y="45" text-anchor="middle" fill="#fde047" font-size="9.5" font-weight="800">PLADS 2 (V2)</text>
                    <text x="190" y="70" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="900">cykler</text>

                    <rect x="258" y="28" width="106" height="64" rx="10" fill="#151f33" stroke="rgba(148,163,184,0.3)" stroke-width="1.4"/>
                    <text x="311" y="50" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-weight="700">RESTEN</text>
                    <text x="311" y="72" text-anchor="middle" fill="#cbd5e1" font-size="11.5" font-weight="700">i parken</text>
                </svg>
            `;
        default: // 'v2_spring_fired'
            return `
                <svg viewBox="0 0 380 120" width="100%" height="120" role="img" aria-label="1. Hver morgen · 2. cykler · 3. Mads">
                    <rect width="380" height="120" rx="12" fill="#171219"/>
                    <rect x="16" y="28" width="106" height="64" rx="10" fill="rgba(234,88,12,0.24)" stroke="#fb923c" stroke-width="1.8"/>
                    <text x="69" y="50" text-anchor="middle" fill="#fdba74" font-size="9.5" font-weight="700">PLADS 1 (TID)</text>
                    <text x="69" y="72" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="800">Hver morgen</text>

                    <rect x="136" y="22" width="108" height="76" rx="11" fill="rgba(251,191,36,0.12)" stroke="#fbbf24" stroke-width="2.6"/>
                    <text x="190" y="45" text-anchor="middle" fill="#fde047" font-size="9.5" font-weight="900">PLADS 2 (V2)</text>
                    <text x="190" y="70" text-anchor="middle" fill="#fde047" font-size="13" font-weight="900">cykler</text>

                    <path d="M 80 26 Q 190 4 300 26" fill="none" stroke="#4ade80" stroke-width="2.2" stroke-dasharray="4,3"/>
                    <rect x="258" y="28" width="106" height="64" rx="10" fill="rgba(22,163,74,0.22)" stroke="#4ade80" stroke-width="1.8"/>
                    <text x="311" y="50" text-anchor="middle" fill="#86efac" font-size="9.5" font-weight="700">PLADS 3</text>
                    <text x="311" y="72" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="800">Mads</text>
                </svg>
            `;
    }
}

// ============================================================================
// 5. DET TAKTILE GROUNDING-LABORATORIUM (Etape 2 - på alle 4 hovedflader & stationer)
// ============================================================================
export function renderSansningTactileLab(fladeId, navigateFn, initialStationIdx = 0, compactForStation = false) {
    injectSansningIntegrationStyles();
    const flade = SANSNING_REALMS[fladeId];
    if (!flade) return document.createElement('div');

    const lab = document.createElement('div');
    lab.className = 'si-tactile-lab-card';

    let stIdx = Math.max(0, Math.min(initialStationIdx, flade.stations.length - 1));
    let modeIdx = 0;
    let showWhy = false;
    let quickIdx = 0;
    let quickChoice = null;

    function flashLab() {
        lab.classList.remove('pulse-glow');
        void lab.offsetWidth;
        lab.classList.add('pulse-glow');
        setTimeout(() => lab.classList.remove('pulse-glow'), 550);
    }

    function render() {
        const st = flade.stations[stIdx];
        const mode = st.modes[modeIdx] || st.modes[0];

        const cleanLabel = (s) => (s || '').replace(/^[\u{1F300}-\u{1FAFF}\u2600-\u27BF]+\s*/u, '');
        const slim = SANSNING_SLIM_OVERRIDES[st.num] || null;
        const displayTitle = (slim && slim.title) ? slim.title : st.tactileTitle;

        if (true) {
            const qtList = (slim && slim.quickTasks) ? slim.quickTasks : (st.quickTasks || []);
            const curQt = qtList[quickIdx] || null;
            const audioSvg = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;

            const pathCfg = SANSNING_PATH_AND_BRIDGES[flade.id] || null;
            const bridgeInfo = (pathCfg && pathCfg.bridges && pathCfg.bridges[st.num]) ? pathCfg.bridges[st.num] : null;
            const isStationFinishedNow = (qtList.length > 0 && quickIdx === qtList.length - 1 && quickChoice !== null) || isSansningStationDone(st.num);
            const nextSt = stIdx < flade.stations.length - 1 ? flade.stations[stIdx + 1] : null;
            const fladeOrder = ['flade1', 'flade2', 'flade3', 'flade4', 'flade5'];
            const curFIdx = fladeOrder.indexOf(flade.id);
            const nextFlade = curFIdx >= 0 && curFIdx < fladeOrder.length - 1 ? SANSNING_REALMS[fladeOrder[curFIdx + 1]] : null;

            lab.innerHTML = `
                <div class="si-tl-top" style="margin-bottom:0.65rem; flex-direction:column; align-items:flex-start; gap:0.55rem;">
                    ${!compactForStation ? renderSansningVisualPathHtml(flade, stIdx, 'data-tl-st') : ''}
                    <h2 style="margin:0; font-size:1.25rem; font-weight:800; color:#f8fafc;">${displayTitle}</h2>
                </div>

                <!-- Enkle, visuelle skifteknapper -->
                <div style="display:flex; gap:0.55rem; flex-wrap:wrap; margin-bottom:0.75rem;">
                    ${st.modes.map((m, idx) => {
                        const lbl = (slim && slim.btnLabels && slim.btnLabels[idx]) ? slim.btnLabels[idx] : cleanLabel(m.btnLabel);
                        return `
                        <button type="button" class="si-tl-action-btn ${idx === modeIdx ? 'active' : ''}" data-tl-mode="${idx}" style="flex:1; min-width:130px; text-align:center; padding:0.65rem 1rem; font-size:0.98rem; font-weight:800;">
                            ${lbl}
                        </button>
                    `;
                    }).join('')}
                </div>

                <!-- Visuel scene + én ren sætning -->
                <div class="si-tl-stage-frame" style="margin:0 0 0.85rem;">
                    <div class="si-tl-svg-wrap">
                        ${renderTactileSvgScene(mode.svgType)}
                    </div>
                    <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.6rem; margin-top:0.7rem; padding:0.6rem 0.85rem; background:rgba(15,23,42,0.88); border-radius:11px; border:1px solid rgba(148,163,184,0.2);">
                        <div style="font-size:1.02rem; color:#f8fafc; font-weight:600;">${mode.sentenceHtml || mode.sentence}</div>
                        <div style="display:flex; gap:0.45rem; align-items:center;">
                            <button type="button" class="si-realm-pill" id="si-tl-speak-btn" style="display:inline-flex; align-items:center; gap:0.35rem;">${audioSvg} <span>Lyt</span></button>
                            <button type="button" class="si-realm-pill" id="si-tl-why-btn" style="border-color:rgba(251,191,36,0.45); color:#fde68a;">${showWhy ? 'Skjul regel' : '? Hvorfor?'}</button>
                        </div>
                    </div>
                    ${showWhy ? `
                        <div style="margin-top:0.55rem; padding:0.6rem 0.85rem; border-left:3px solid ${mode.color}; background:rgba(15,23,42,0.7); border-radius:8px; font-size:0.88rem; color:#cbd5e1; line-height:1.45;">
                            ${mode.explain}
                        </div>
                    ` : ''}
                </div>

                <!-- Prøv selv: hurtige klik-opgaver direkte under diagrammet -->
                ${curQt ? `
                    <div style="background:rgba(15,23,42,0.78); border:1px solid rgba(148,163,184,0.22); border-radius:14px; padding:0.85rem 1rem; margin-bottom:0.85rem;">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.45rem;">
                            <span style="font-size:0.76rem; font-weight:800; color:#fbbf24; text-transform:uppercase; letter-spacing:0.05em;">Prøv selv</span>
                            <span style="font-size:0.78rem; font-weight:700; color:#94a3b8;">${quickIdx + 1} / ${qtList.length}</span>
                        </div>
                        <div style="font-size:1rem; font-weight:700; color:#f8fafc; margin-bottom:0.65rem;">${curQt.prompt}</div>
                        <div style="display:flex; flex-wrap:wrap; gap:0.5rem;">
                            ${curQt.options.map((opt, oIdx) => {
                                let stStyle = 'background:#1e293b; border:1.5px solid rgba(148,163,184,0.32); color:#f8fafc;';
                                if (quickChoice !== null) {
                                    if (oIdx === curQt.correct) stStyle = 'background:rgba(22,163,74,0.25); border:1.5px solid #4ade80; color:#bbf7d0;';
                                    else if (oIdx === quickChoice) stStyle = 'background:rgba(220,38,38,0.22); border:1.5px solid #f87171; color:#fecaca;';
                                }
                                return `<button type="button" data-qt-opt="${oIdx}" style="${stStyle} border-radius:10px; padding:0.5rem 0.95rem; font-size:0.92rem; font-weight:800; cursor:pointer;">${opt}</button>`;
                            }).join('')}
                        </div>
                        ${quickChoice !== null ? `
                            <div style="margin-top:0.6rem; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.5rem; font-size:0.86rem; color:${quickChoice === curQt.correct ? '#86efac' : '#fde68a'};">
                                <span>${quickChoice === curQt.correct ? `✓ ${curQt.ok}` : curQt.no}</span>
                                <button type="button" class="si-realm-pill active" id="si-qt-next" style="padding:0.32rem 0.75rem; font-size:0.8rem;">
                                    ${quickIdx < qtList.length - 1 ? 'Næste →' : 'Prøv igen ↻'}
                                </button>
                            </div>
                        ` : ''}
                    </div>
                ` : ''}

                <!-- 2-linjers overgangsbro / afslutningskort (vises når stationen er gennemført) -->
                ${isStationFinishedNow && bridgeInfo ? `
                    <div class="si-bridge-reveal ${bridgeInfo.isEnding ? 'ending' : ''}">
                        <div class="si-bridge-kicker">
                            ${bridgeInfo.isEnding
                                ? `Afslutning på ${flade.shortTitle}`
                                : `Videre fra ${st.num} til ${nextSt ? nextSt.num : ''}`}
                        </div>
                        <p class="si-bridge-text">${bridgeInfo.text}</p>
                    </div>
                ` : ''}

                <div style="display:flex; justify-content:flex-end; gap:0.5rem; flex-wrap:wrap;">
                    ${!compactForStation ? `
                        <button type="button" class="si-realm-pill ${isStationFinishedNow ? '' : 'active'}" id="si-tl-open-station">
                            Træn ${st.num} i dybden →
                        </button>
                    ` : ''}
                    ${isStationFinishedNow ? (
                        nextSt
                            ? `<button type="button" class="si-realm-pill active" id="si-tl-next-station" style="background:#2b6e78 !important; border-color:#3d8b96 !important; color:#ffffff !important;">
                                   Næste station: ${nextSt.num} ${pathCfg && pathCfg.pathLabels[stIdx + 1] ? pathCfg.pathLabels[stIdx + 1] : nextSt.short} →
                               </button>`
                            : (nextFlade
                                ? `<button type="button" class="si-realm-pill active" id="si-tl-next-flade" style="background:#2b6e78 !important; border-color:#3d8b96 !important; color:#ffffff !important;">
                                       Videre til ${nextFlade.shortTitle} →
                                   </button>`
                                : `<button type="button" class="si-realm-pill active" id="si-tl-to-overview" style="background:#2b6e78 !important; border-color:#3d8b96 !important; color:#ffffff !important;">
                                       Tilbage til oversigten →
                                   </button>`)
                    ) : ''}
                </div>
            `;

            lab.querySelectorAll('[data-tl-st]').forEach(btn => {
                btn.onclick = () => {
                    stIdx = parseInt(btn.getAttribute('data-tl-st'), 10);
                    modeIdx = 0;
                    showWhy = false;
                    quickIdx = 0;
                    quickChoice = null;
                    render();
                    flashLab();
                };
            });
            lab.querySelectorAll('[data-tl-mode]').forEach(btn => {
                btn.onclick = () => {
                    modeIdx = parseInt(btn.getAttribute('data-tl-mode'), 10);
                    render();
                    flashLab();
                    const curMode = flade.stations[stIdx].modes[modeIdx];
                    if (curMode) speakSansningDanish(curMode.sentence);
                };
            });
            const speakBtn = lab.querySelector('#si-tl-speak-btn');
            if (speakBtn) speakBtn.onclick = () => speakSansningDanish(mode.sentence);
            const whyBtn = lab.querySelector('#si-tl-why-btn');
            if (whyBtn) whyBtn.onclick = () => { showWhy = !showWhy; render(); };

            lab.querySelectorAll('[data-qt-opt]').forEach(btn => {
                btn.onclick = () => {
                    if (quickChoice !== null) return;
                    const picked = parseInt(btn.getAttribute('data-qt-opt'), 10);
                    quickChoice = picked;
                    if (quickIdx === qtList.length - 1) {
                        markSansningStationDone(st.num);
                    }
                    if (picked !== curQt.correct && typeof curQt.targetMode === 'number') {
                        modeIdx = curQt.targetMode;
                        flashLab();
                    }
                    render();
                };
            });
            const nextQtBtn = lab.querySelector('#si-qt-next');
            if (nextQtBtn) {
                nextQtBtn.onclick = () => {
                    quickIdx = (quickIdx + 1) % qtList.length;
                    quickChoice = null;
                    render();
                };
            }
            const openStBtn = lab.querySelector('#si-tl-open-station');
            if (openStBtn) openStBtn.onclick = () => navigateFn(st.route);
            const nextStBtn = lab.querySelector('#si-tl-next-station');
            if (nextStBtn && nextSt) {
                nextStBtn.onclick = () => {
                    if (compactForStation) {
                        navigateFn(nextSt.route);
                    } else {
                        stIdx = stIdx + 1;
                        modeIdx = 0;
                        showWhy = false;
                        quickIdx = 0;
                        quickChoice = null;
                        render();
                        flashLab();
                    }
                };
            }
            const nextFladeBtn = lab.querySelector('#si-tl-next-flade');
            if (nextFladeBtn && nextFlade) nextFladeBtn.onclick = () => navigateFn(nextFlade.route);
            const toOverviewBtn = lab.querySelector('#si-tl-to-overview');
            if (toOverviewBtn) toOverviewBtn.onclick = () => navigateFn('grammatik_sansning');
            return;
        }

        lab.innerHTML = `
            <div class="si-tl-top">
                <div>
                    <span class="si-tl-kicker">Taktilt Grounding-Laboratorium • Hovedflade ${flade.num}</span>
                    <h2 style="margin:0.35rem 0 0.15rem; font-size:1.22rem; font-weight:800; color:#f1f5f9;">${st.tactileTitle}</h2>
                    <p style="margin:0; font-size:0.86rem; color:#94a3b8;">${st.tactilePrompt}</p>
                </div>
                ${!compactForStation ? `
                    <div class="si-tl-station-tabs">
                        ${flade.stations.map((s, idx) => `
                            <button type="button" class="si-tl-st-tab ${idx === stIdx ? 'active' : ''}" data-tl-st="${idx}">
                                ${s.num} ${s.short}
                            </button>
                        `).join('')}
                    </div>
                ` : ''}
            </div>

            <!-- Taktile Manipulations-knapper -->
            <div class="si-tl-controls-row">
                ${st.modes.map((m, idx) => `
                    <button type="button" class="si-tl-action-btn ${idx === modeIdx ? 'active' : ''}" data-tl-mode="${idx}">
                        <div style="display:inline-flex; align-items:center; gap:0.45rem;">
                            <span style="display:inline-block; width:9px; height:9px; border-radius:999px; background:${idx === 0 ? '#38bdf8' : '#e08e5a'}; flex-shrink:0;"></span>
                            <span>${cleanLabel(m.btnLabel)}</span>
                        </div>
                        <div style="font-size:0.74rem; color:#94a3b8; font-weight:600; margin-top:0.18rem;">${m.badge}</div>
                    </button>
                `).join('')}
            </div>

            <!-- Live SVG Scene + Sætningsbånd -->
            <div class="si-tl-stage-frame">
                <div class="si-tl-svg-wrap">
                    ${renderTactileSvgScene(mode.svgType)}
                </div>
                <div class="si-tl-slots-strip">
                    <div class="si-tl-slots-row">
                        ${mode.slots.map(sl => `
                            <div class="si-tl-slot ${sl.role}">
                                <span class="si-tl-slot-lbl">${sl.label}</span>
                                <span class="si-tl-slot-val">${sl.text}</span>
                            </div>
                        `).join('')}
                    </div>
                    <button type="button" class="si-realm-pill" id="si-tl-speak-btn">
                        Lyt: »${mode.sentence}«
                    </button>
                </div>
            </div>

            <div class="si-tl-explain-box" style="border-left-color:${mode.color};">
                <div style="flex:1; min-width:240px;">${mode.explain}</div>
                <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                    <button type="button" class="si-realm-pill grounding-bridge-pill" id="si-tl-open-grounding">
                        ${flade.groundingLabel}
                    </button>
                    ${!compactForStation ? `
                        <button type="button" class="si-realm-pill active" id="si-tl-open-station">
                            Træn Station ${st.num} i dybden →
                        </button>
                    ` : ''}
                </div>
            </div>
        `;

        lab.querySelectorAll('[data-tl-st]').forEach(btn => {
            btn.onclick = () => {
                stIdx = parseInt(btn.getAttribute('data-tl-st'), 10);
                modeIdx = 0;
                render();
                flashLab();
            };
        });

        lab.querySelectorAll('[data-tl-mode]').forEach(btn => {
            btn.onclick = () => {
                modeIdx = parseInt(btn.getAttribute('data-tl-mode'), 10);
                render();
                flashLab();
                const curMode = flade.stations[stIdx].modes[modeIdx];
                if (curMode) speakSansningDanish(curMode.sentence);
            };
        });

        const speakBtn = lab.querySelector('#si-tl-speak-btn');
        if (speakBtn) {
            speakBtn.onclick = () => speakSansningDanish(mode.sentence);
        }

        const groundingBtn = lab.querySelector('#si-tl-open-grounding');
        if (groundingBtn) {
            groundingBtn.onclick = () => navigateFn(flade.groundingRoute);
        }

        const openStBtn = lab.querySelector('#si-tl-open-station');
        if (openStBtn) {
            openStBtn.onclick = () => navigateFn(st.route);
        }
    }

    lab.setStationIdx = (newIdx) => {
        stIdx = Math.max(0, Math.min(newIdx, flade.stations.length - 1));
        modeIdx = 0;
        render();
        flashLab();
        lab.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };

    render();
    return lab;
}

// ============================================================================
// 6. FOOTER-BRO MELLEM STATIONER OG HOVEDFLADER
// ============================================================================
export function renderSansningFooterBridge(fladeId, navigateFn, activeStationRoute = null) {
    injectSansningIntegrationStyles();
    const flade = SANSNING_REALMS[fladeId];
    if (!flade) return document.createElement('div');

    const footer = document.createElement('div');
    footer.className = 'si-footer-bridge';

    const fladeOrder = ['flade1', 'flade2', 'flade3', 'flade4', 'flade5'];
    const curFladeOrderIdx = fladeOrder.indexOf(fladeId);
    const nextFlade = curFladeOrderIdx >= 0 && curFladeOrderIdx < fladeOrder.length - 1
        ? SANSNING_REALMS[fladeOrder[curFladeOrderIdx + 1]]
        : null;

    if (activeStationRoute) {
        const stIdx = flade.stations.findIndex(s => s.route === activeStationRoute);
        const curSt = stIdx >= 0 ? flade.stations[stIdx] : null;
        const prevSt = stIdx > 0 ? flade.stations[stIdx - 1] : null;
        const nextSt = stIdx >= 0 && stIdx < flade.stations.length - 1 ? flade.stations[stIdx + 1] : null;
        const pathCfg = SANSNING_PATH_AND_BRIDGES[flade.id] || null;
        const bridgeInfo = (curSt && pathCfg && pathCfg.bridges && pathCfg.bridges[curSt.num]) ? pathCfg.bridges[curSt.num] : null;
        const nextLabel = nextSt && pathCfg && pathCfg.pathLabels[stIdx + 1] ? pathCfg.pathLabels[stIdx + 1] : (nextSt ? nextSt.short : '');

        footer.innerHTML = `
            ${renderSansningVisualPathHtml(flade, stIdx, 'data-fb-nav')}
            ${bridgeInfo ? `
                <div class="si-bridge-reveal ${bridgeInfo.isEnding ? 'ending' : ''}" style="margin-bottom:0;">
                    <div class="si-bridge-kicker">
                        ${bridgeInfo.isEnding
                            ? `Afslutning på ${flade.shortTitle}`
                            : `Videre fra ${curSt.num} til ${nextSt ? nextSt.num : ''}`}
                    </div>
                    <p class="si-bridge-text">${bridgeInfo.text}</p>
                </div>
            ` : ''}
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap;">
                <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                    ${prevSt ? `<button type="button" class="si-realm-pill" data-fb-nav="${prevSt.route}">← ${prevSt.num} ${prevSt.short}</button>` : ''}
                    <button type="button" class="si-realm-pill" data-fb-nav="${flade.route}">Oversigt for ${flade.shortTitle}</button>
                </div>
                <div>
                    ${nextSt
                        ? `<button type="button" class="si-realm-pill active" data-fb-nav="${nextSt.route}">Næste station: ${nextSt.num} ${nextLabel} →</button>`
                        : (nextFlade
                            ? `<button type="button" class="si-realm-pill active" data-fb-nav="${nextFlade.route}">Videre til ${nextFlade.shortTitle} →</button>`
                            : `<button type="button" class="si-realm-pill active" data-fb-nav="grammatik_sansning">Tilbage til oversigten →</button>`)}
                </div>
            </div>
        `;
    } else {
        footer.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
                <div>
                    <div style="font-size:0.75rem; font-weight:800; color:#7ec4ce; text-transform:uppercase;">Fortsæt gennem de 5 hovedflader</div>
                    <div style="font-size:0.95rem; font-weight:800; color:#ffffff; margin-top:0.15rem;">
                        ${nextFlade ? `Næste hovedflade: ${nextFlade.shortTitle}` : 'Alle 5 hovedflader er gennemført'}
                    </div>
                </div>
                <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                    <button type="button" class="si-realm-pill" data-fb-nav="grammatik_sansning">Oversigt</button>
                    ${nextFlade ? `<button type="button" class="si-realm-pill active" data-fb-nav="${nextFlade.route}">Videre til ${nextFlade.shortTitle} →</button>` : ''}
                </div>
            </div>
        `;
    }

    footer.querySelectorAll('[data-fb-nav]').forEach(btn => {
        btn.onclick = () => navigateFn(btn.getAttribute('data-fb-nav'));
    });

    return footer;
}

// ============================================================================
// 7. AUTOMATISK ENHANCER TIL ALLE 22 UNDERSTATIONER (.sansning-station-view)
// ============================================================================
function getStationRouteFromHash() {
    if (typeof window === 'undefined') return null;
    const raw = window.location.hash.replace(/^#\/?/, '').split('?')[0];
    const parts = raw.split('/');
    // hash: #/da/sansning_i_paa eller #/da/grammatik_sansning/i_paa
    const target = parts[1] || '';
    const sub = parts[2] || '';
    const aliasMap = {
        i_paa: 'sansning_i_paa',
        praepositionsverber: 'sansning_praepositionsverber',
        denne_den: 'sansning_denne_den',
        sin_hans: 'sansning_sin_hans',
        social_deiksis: 'sansning_social_deiksis',
        hypotese_datid: 'sansning_hypotese_datid',
        form_masse: 'sansning_form_masse',
        stof_enhed: 'sansning_stof_enhed',
        bestemthed: 'sansning_bestemthed',
        adjektiv_bestemthed: 'sansning_adjektiv_bestemthed',
        aktivitet_til_ting: 'sansning_aktivitet_til_ting',
        aspekt_maade: 'sansning_aspekt_maade',
        vaere_blive: 'sansning_vaere_blive',
        partikelverber: 'sansning_partikelverber',
        sansning_tider: 'sansning_verber_tider',
        verbernes_tider: 'sansning_verber_tider',
        verber_tider_4: 'sansning_verber_tider',
        har_er: 'sansning_har_er',
        verber_har_er: 'sansning_har_er',
        praefikser: 'sansning_praefikser',
        kraft_hvile: 'sansning_kraft_hvile',
        verber_kraft_hvile: 'sansning_kraft_hvile',
        verber_ligger_og_laeser: 'sansning_kraft_hvile',
        rummet_taersklen: 'sansning_rummet_taersklen',
        sindets_sansning: 'sansning_sindet',
        sindet: 'sansning_sindet',
        fundamentets_fasthed: 'sansning_fundament',
        fundament: 'sansning_fundament',
        evidensens_kilde: 'sansning_evidens',
        evidens: 'sansning_evidens',
        modalverbernes_pres: 'sansning_modalverber',
        modalverber: 'sansning_modalverber',
        uhindret_fremdrift: 'sansning_fremdrift',
        fremdrift: 'sansning_fremdrift',
        kraft_mod_modstand: 'sansning_modstand',
        modstand: 'sansning_modstand',
        valg_skilleveje: 'sansning_skilleveje',
        skilleveje: 'sansning_skilleveje',
        saetningsdansen: 'sansning_inversion',
        inversion: 'sansning_inversion'
    };
    if (target === 'grammatik_sansning' && sub) {
        return aliasMap[sub] || `sansning_${sub}`;
    }
    return aliasMap[target] || target;
}

function navigateByHash(route) {
    if (typeof window === 'undefined') return;
    const raw = window.location.hash.replace(/^#\/?/, '').split('?')[0];
    const lang = raw.split('/')[0] || 'da';
    window.location.hash = `#/${lang}/${route}`;
}

function enhanceStationViewIfNeeded() {
    if (typeof document === 'undefined') return;
    const stationView = document.querySelector('.sansning-station-view');
    if (!stationView || stationView.dataset.siEnhanced === 'true') return;

    const route = getStationRouteFromHash();
    const ctx = findStationContext(route);
    if (!ctx || !ctx.station) return;

    stationView.dataset.siEnhanced = 'true';
    const host = stationView.querySelector('.ss-inner') || stationView;

    // 0. Synkronisér Tilbage-knap og Stations-badge med Model B Hovedflade 1..5
    const backBtn = host.querySelector('.ss-back-btn');
    if (backBtn) {
        backBtn.innerHTML = `← Tilbage til Hovedflade ${ctx.flade.num} (${ctx.flade.shortTitle.replace(/^\d+\.\s*/, '')})`;
        backBtn.onclick = () => navigateByHash(ctx.flade.route);
    }
    const stationBadge = host.querySelector('.ss-station-badge');
    if (stationBadge) {
        stationBadge.textContent = `Hovedflade ${ctx.flade.num} • Station ${ctx.station.num}: ${ctx.station.short}`;
    }

    // 1. Indsæt Global Hovedflade- & Stations-navigation lige under .ss-top-bar
    const topBar = host.querySelector('.ss-top-bar');
    const globalNav = renderSansningGlobalNav(ctx.flade.id, navigateByHash, ctx.station.route);
    if (topBar && topBar.parentNode) {
        topBar.parentNode.insertBefore(globalNav, topBar.nextSibling);
    } else {
        host.prepend(globalNav);
    }

    // 2. Indsæt Taktilt Grounding-Laboratorium for netop denne station lige over fanerne (.ss-tabs-nav)
    const tabsNav = host.querySelector('.ss-tabs-nav');
    const tactileLab = renderSansningTactileLab(ctx.flade.id, navigateByHash, ctx.stationIdx, true);
    if (tabsNav && tabsNav.parentNode) {
        tabsNav.parentNode.insertBefore(tactileLab, tabsNav);
    } else {
        host.appendChild(tactileLab);
    }

    // 3. Indsæt Footer-bro nederst
    const footerBridge = renderSansningFooterBridge(ctx.flade.id, navigateByHash, ctx.station.route);
    host.appendChild(footerBridge);
}

if (typeof window !== 'undefined' && typeof MutationObserver !== 'undefined') {
    const obs = new MutationObserver(() => {
        enhanceStationViewIfNeeded();
    });
    if (document.body) {
        obs.observe(document.body, { childList: true, subtree: true });
    } else {
        window.addEventListener('DOMContentLoaded', () => {
            obs.observe(document.body, { childList: true, subtree: true });
        });
    }
}
