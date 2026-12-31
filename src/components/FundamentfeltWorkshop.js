/**
 * FundamentfeltWorkshop.js
 *
 * Underfane 1 i "Skrivehjælp → Skriveteknik": "1. Sådan starter du" (Fundamentfeltet / Plads 1)
 * - Grafisk stil: @andersen kølig nordisk skifer (#101419 / #151a21 / #1a212b), petrol (#2b6e78), rav (#d9a54c), koralrød (#d96b6b), 0 emojis
 * - Indeholder:
 *   01. Sætningens kamera + Den gyldne regel (V2-anker + subjekt-hoppebue i SVG)
 *   02. Interaktivt Lab 1: Kamera-vælgeren (klik på brikker — inkl. verbum-fælde)
 *   03. Klikbar SVG-scene: Lejlighedskameraet (samme princip som Cykel-kameraet i Informationsflow!)
 *   04. De 6 hverdags-byggeklodser til Plads 1 (inkl. Liften) + Advarselsboks (Hvad må IKKE stå på Plads 1?)
 *   05. Mini-quiz: Vælg Plads 1 (7 hverdagssituationer med fremdriftsbjælke & localStorage)
 */

const STORAGE_KEY = 'sh_fundamentfelt_v1';

const ICON_ARROW_RIGHT = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`;
const ICON_CAMERA = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`;
const ICON_ANCHOR = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="5" r="3"/><line x1="12" y1="22" x2="12" y2="8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/></svg>`;
const ICON_ALERT = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`;
const ICON_REFRESH = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>`;

// =========================================================================
// DATA
// =========================================================================

// Appens faste ordklasse-farver (samme som i Ordstilling · Introduktion og Skriveværksted)
const POS_COLORS = {
    subj: '#22c55e',   // Grøn: Hvem / ting (Substantiv / Pronomen)
    verb: '#ef4444',   // Rød: Handling (Verbum — altid Plads 2)
    sted: '#eab308',   // Gul: Hvor (Sted / Præposition)
    tid: '#94a3b8',    // Grå: Hvornår (Tid / Tidsadverbium)
    adv: '#0284c7',    // Blå: Hvor tit (Centraladverbium)
    adj: '#f97316',    // Orange: Beskrivelse (Adjektiv)
    clause: '#8b5cf6'  // Lilla: Ledsætning (Konjunktion)
};

function dotHtml(color) {
    return `<span class="ff-pos-dot" style="background:${color};" aria-hidden="true"></span>`;
}

// To scener i Kamera-vælgeren: 1) Foto-sætningen fra Ordstilling Intro (part1) + 2) Kaffe-sætningen
const CAMERA_SCENES = {
    foto: {
        label: 'Foto-sætningen (fra Ordstilling)',
        introDa: 'Du kender sætningen fra <strong>Ordstilling</strong>: <em>«En kvinde cykler på gaden om morgenen.»</em> Klik på et af de 4 spørgsmål for at sætte det på Plads 1!',
        tiles: [
            {
                key: 'hvem',
                label: 'En kvinde',
                qLabel: 'Hvem?',
                gLabel: 'Subjekt',
                color: POS_COLORS.subj,
                isVerb: false,
                p1: 'En kvinde',
                p2: 'cykler',
                subjHop: null,
                rest: 'på gaden om morgenen.',
                isError: false,
                noteDa: '<strong>Normal start (Hvem? først):</strong> Personen (<em>En kvinde</em>) står på Plads 1, og handlingen (<em>cykler</em>) står fast på Plads 2.',
                noteEn: 'Normal start (Who? first): “En kvinde” stands in Place 1, and the verb “cykler” stays on Place 2.'
            },
            {
                key: 'hvor',
                label: 'på gaden',
                qLabel: 'Hvor?',
                gLabel: 'Sted',
                color: POS_COLORS.sted,
                isVerb: false,
                p1: 'På gaden',
                p2: 'cykler',
                subjHop: 'en kvinde',
                rest: 'om morgenen.',
                isError: false,
                noteDa: '<strong>Sted først (Hvor?):</strong> Kameraet starter på <em>På gaden</em>. Den røde brik (<em>cykler</em>) bliver på Plads 2, og <em>en kvinde</em> hopper om bagved!',
                noteEn: 'Place first (“På gaden”): the verb “cykler” stays on Place 2 and “en kvinde” hops behind it.'
            },
            {
                key: 'hvornaar',
                label: 'om morgenen',
                qLabel: 'Hvornår?',
                gLabel: 'Tid',
                color: POS_COLORS.tid,
                isVerb: false,
                p1: 'Om morgenen',
                p2: 'cykler',
                subjHop: 'en kvinde',
                rest: 'på gaden.',
                isError: false,
                noteDa: '<strong>Tid først (Hvornår?):</strong> Tidsrammen <em>Om morgenen</em> står på Plads 1. Verbet <em>cykler</em> bliver på Plads 2, og <em>en kvinde</em> hopper over på Plads 3.',
                noteEn: 'Time first (“Om morgenen”): “cykler” stays anchored on Place 2 while “en kvinde” hops behind it.'
            },
            {
                key: 'handling',
                label: 'cykler',
                qLabel: 'Hvad laver?',
                gLabel: 'Verbum',
                color: POS_COLORS.verb,
                isVerb: true,
                p1: '(Tom!)',
                p2: 'Cykler',
                subjHop: 'en kvinde',
                rest: 'på gaden om morgenen?',
                isError: true,
                noteDa: '<strong>Stop!</strong> Den røde brik (<em>cykler</em>) er handlingen — den bor fast på Plads 2! Sætter du den først, bliver Plads 1 tom, og sætningen bliver et <strong>spørgsmål</strong>.',
                noteEn: 'Hold on! The red action tile (“cykler”) stays on Place 2. Putting it first turns the sentence into a question!'
            }
        ]
    },
    kaffe: {
        label: 'Kaffe-sætningen',
        introDa: 'Prøv også med <em>«Jeg drikker altid kaffe om morgenen.»</em> — her kan du endda sætte tingen (<strong>kaffe</strong>) eller hyppigheden (<strong>altid</strong>) på Plads 1!',
        tiles: [
            {
                key: 'jeg',
                label: 'Jeg',
                qLabel: 'Hvem?',
                gLabel: 'Subjekt',
                color: POS_COLORS.subj,
                isVerb: false,
                p1: 'Jeg',
                p2: 'drikker',
                subjHop: null,
                rest: 'altid kaffe om morgenen.',
                isError: false,
                noteDa: '<strong>Normalt kamera:</strong> Vi starter med personen (<em>Jeg</em>), og den røde brik <em>drikker</em> sidder fast på Plads 2.',
                noteEn: 'Normal camera angle: we start with “Jeg”, and “drikker” sits anchored on Place 2.'
            },
            {
                key: 'om_morgenen',
                label: 'om morgenen',
                qLabel: 'Hvornår?',
                gLabel: 'Tid',
                color: POS_COLORS.tid,
                isVerb: false,
                p1: 'Om morgenen',
                p2: 'drikker',
                subjHop: 'jeg',
                rest: 'altid kaffe.',
                isError: false,
                noteDa: '<strong>Tid på Plads 1:</strong> Kameraet peger på tidspunktet <em>Om morgenen</em>. Verbet <em>drikker</em> bliver på Plads 2, og <em>jeg</em> hopper om bagved!',
                noteEn: 'Time in Place 1 (“Om morgenen”). “drikker” stays on Place 2, and “jeg” hops behind it!'
            },
            {
                key: 'kaffe',
                label: 'kaffe',
                qLabel: 'Hvad? (ting)',
                gLabel: 'Objekt',
                color: POS_COLORS.subj,
                isVerb: false,
                p1: 'Kaffe',
                p2: 'drikker',
                subjHop: 'jeg',
                rest: 'altid om morgenen.',
                isError: false,
                noteDa: '<strong>Kontrast på Plads 1:</strong> God når du vil fremhæve netop kaffe (<em>«Kaffe drikker jeg altid — ikke te»</em>). Verbet bliver på Plads 2.',
                noteEn: 'Contrast spotlight on “kaffe” (coffee, not tea). “jeg” hops behind “drikker”.'
            },
            {
                key: 'altid',
                label: 'altid',
                qLabel: 'Hvor tit?',
                gLabel: 'Adverbium',
                color: POS_COLORS.adv,
                isVerb: false,
                p1: 'Altid',
                p2: 'drikker',
                subjHop: 'jeg',
                rest: 'kaffe om morgenen.',
                isError: false,
                noteDa: '<strong>Stærkt fokus på «altid»:</strong> Selv med et blåt adverbium på Plads 1 bliver den røde brik <em>drikker</em> urokkeligt på Plads 2.',
                noteEn: 'Strong emphasis on “altid”. The verb “drikker” still stays locked on Place 2.'
            },
            {
                key: 'drikker',
                label: 'drikker',
                qLabel: 'Hvad laver?',
                gLabel: 'Verbum',
                color: POS_COLORS.verb,
                isVerb: true,
                p1: '(Tom!)',
                p2: 'Drikker',
                subjHop: 'jeg',
                rest: 'altid kaffe om morgenen?',
                isError: true,
                noteDa: '<strong>Stop!</strong> Den røde brik (<em>drikker</em>) bor på Plads 2! Sætter du den først, bliver sætningen til et <strong>spørgsmål</strong>: <em>«Drikker jeg altid kaffe om morgenen?»</em>',
                noteEn: 'Hold on! “drikker” is the verb (Place 2). Putting it first turns the sentence into a question!'
            }
        ]
    }
};

// Klikbar SVG-scene: Lejlighedskameraet (samme princip som Cykel-kameraet i Informationsflow)
const APARTMENT_PARTS = {
    koekkenet: {
        label: 'Køkkenet',
        tag: 'Zoom ind · Helhed → Rum',
        isBad: false,
        p1: 'Køkkenet',
        p2: 'er',
        subjHop: null,
        rest: 'meget lyst.',
        box: { x: 26, y: 34, w: 158, h: 120, dotX: 105, dotY: 94 },
        caption: 'KAMERA: ZOOMER IND PÅ KØKKENET',
        noteDa: 'Når vi har nævnt «en lille lejlighed», ved læseren, at den har et køkken. Derfor kan <em>Køkkenet</em> gå direkte ind på plads 1!',
        noteEn: 'Because we already mentioned the apartment, “Køkkenet” (the kitchen) fits naturally on Place 1.'
    },
    altanen: {
        label: 'Altanen',
        tag: 'Zoom ind + Subjekt-hop',
        isBad: false,
        p1: 'Altanen',
        p2: 'bruger',
        subjHop: 'vi',
        rest: 'hver sommer.',
        box: { x: 298, y: 34, w: 96, h: 120, dotX: 346, dotY: 94 },
        caption: 'KAMERA: ZOOMER IND PÅ ALTANEN',
        noteDa: 'Her sætter vi <em>Altanen</em> på plads 1 som objekt. Læg mærke til den gyldne regel: verbet <em>bruger</em> bliver på plads 2, og <em>vi</em> hopper om bagved!',
        noteEn: '“Altanen” moves to Place 1 as the target — so “vi” hops behind the verb “bruger”!'
    },
    vinduet: {
        label: 'Vinduet',
        tag: 'Zoom ind · Helhed → Del',
        isBad: false,
        p1: 'Vinduet',
        p2: 'vender',
        subjHop: null,
        rest: 'ud mod gården.',
        box: { x: 192, y: 26, w: 98, h: 28, dotX: 241, dotY: 40 },
        caption: 'KAMERA: ZOOMER IND PÅ VINDUET',
        noteDa: 'Kameraet drejer direkte op på <em>Vinduet</em> i stuen — helt naturligt uden at gentage ordet «lejlighed».',
        noteEn: 'The camera pans smoothly to “Vinduet” (the window) without repeating “lejlighed”.'
    },
    doeren: {
        label: 'Døren',
        tag: 'Zoom ind · Helhed → Del',
        isBad: false,
        p1: 'Døren',
        p2: 'er',
        subjHop: null,
        rest: 'malet mørkeblå.',
        box: { x: 196, y: 146, w: 74, h: 28, dotX: 233, dotY: 160 },
        caption: 'KAMERA: ZOOMER IND PÅ DØREN',
        noteDa: 'En lejlighed har en dør — så <em>Døren</em> står trygt på plads 1, og farven får fokus til sidst.',
        noteEn: 'An apartment has a door, so “Døren” works smoothly on Place 1.'
    },
    den: {
        label: 'Hele lejligheden (Den)',
        tag: 'Direkte stafet',
        isBad: false,
        p1: 'Den',
        p2: 'ligger',
        subjHop: null,
        rest: 'på anden sal.',
        box: { x: 18, y: 26, w: 384, h: 148, dotX: 210, dotY: 100 },
        caption: 'KAMERA: HOLDER FAST I HELE LEJLIGHEDEN',
        noteDa: 'Det lille ord <em>Den</em> på plads 1 griber hele lejligheden fra sætning 1 og binder de to sætninger tæt sammen.',
        noteEn: '“Den” on Place 1 grabs the whole apartment from Sentence 1.'
    }
};

const BUILDING_BLOCKS = [
    {
        titleQ: '1. Hvem? (Standard)',
        titleG: '1. Subjekt (Standard)',
        color: POS_COLORS.subj,
        shortEx: 'Jeg bor i Aarhus.',
        p1: 'Jeg',
        p2: 'bor',
        subj: null,
        rest: 'i Aarhus.',
        noteDa: 'Den mest normale start: den person, der gør noget, står på Plads 1.',
        noteEn: 'The most common start: who does the action stands in Place 1.'
    },
    {
        titleQ: '2. Hvornår eller hvor? (Scenen)',
        titleG: '2. Tid eller sted (Adverbial)',
        color: POS_COLORS.tid,
        shortEx: 'Om morgenen drikker jeg kaffe.',
        p1: 'Om morgenen',
        p2: 'drikker',
        subj: 'jeg',
        rest: 'kaffe.',
        noteDa: 'Sætter tid eller sted først som en filmscene. Handlingen bliver på Plads 2, og personen hopper om bagved.',
        noteEn: 'Sets time or place first. Subject hops behind the verb on Place 2.'
    },
    {
        titleQ: '3. Hvad? (Tingen / Stafet)',
        titleG: '3. Objekt (Fokus eller stafet)',
        color: POS_COLORS.subj,
        shortEx: 'Den film har jeg set.',
        p1: 'Den film',
        p2: 'har',
        subj: 'jeg',
        rest: 'set.',
        noteDa: 'Sætter selve tingen på Plads 1 — både til at gribe stafetten og til at skabe kontrast (<em>«Regnen kan jeg ikke lide»</em>).',
        noteEn: 'Puts the target thing in Place 1 to connect or contrast.'
    },
    {
        titleQ: '4. Hvornår / Hvis…? (Lille sætning)',
        titleG: '4. Hel ledsætning',
        color: POS_COLORS.clause,
        shortEx: 'Når det regner, tager jeg bussen.',
        p1: 'Når det regner,',
        p2: 'tager',
        subj: 'jeg',
        rest: 'bussen.',
        noteDa: 'Hele den lille lilla brik tæller som én brik på Plads 1! Derfor kommer handlingen <em>tager</em> lige efter kommaet.',
        noteEn: 'A whole mini-clause counts as Place 1, so the verb comes right after the comma.'
    },
    {
        titleQ: '5. Hvordan / Hvad vil han?',
        titleG: '5. Adjektiv eller infinitiv',
        color: POS_COLORS.adj,
        shortEx: 'Svømme vil han gerne. / Svært er det ikke.',
        p1: 'Svømme',
        p2: 'vil',
        subj: 'han',
        rest: 'gerne.',
        noteDa: 'Du kan sætte en beskrivelse (<em>Svært</em>) eller en handling (<em>Svømme</em>) på Plads 1 for skarp kontrast.',
        noteEn: 'Put an adjective (“Svært”) or infinitive (“Svømme”) in Place 1 for punchy contrast.'
    },
    {
        titleQ: '6. Liften (Naturligt talesprog)',
        titleG: '6. Sætningsknude («Liften»)',
        color: POS_COLORS.subj,
        shortEx: 'Det tror jeg ikke, han gør.',
        p1: 'Det',
        p2: 'tror',
        subj: 'jeg',
        rest: 'ikke, han gør.',
        noteDa: 'I stedet for <em>«Jeg tror ikke, han gør det»</em> løfter danskere ofte <em>Det</em> helt op på Plads 1 — super naturligt hverdagssprog!',
        noteEn: 'Very natural spoken Danish: lift “Det” from the end all the way to Place 1.'
    }
];

const QUIZ_QUESTIONS = [
    {
        situationDa: '1. Tid i fokus: Du vil fremhæve, HVORNÅR du drikker kaffe.',
        situationEn: '1. Time in focus: Highlight WHEN you drink coffee.',
        afterBlank: 'drikker jeg kaffe.',
        options: ['Om morgenen', 'Jeg', 'Drikker'],
        correct: 'Om morgenen',
        fbDa: 'Ja! «Om morgenen drikker jeg kaffe.» Tiden står på plads 1, og «drikker» bliver på plads 2.',
        fbEn: 'Yes! Time goes in Place 1, and “drikker” stays anchored on Place 2.'
    },
    {
        situationDa: '2. Grib stafetten: «Jeg har købt en ny cykel. ___ er blå.»',
        situationEn: '2. Grab the baton: “Jeg har købt en ny cykel. ___ er blå.”',
        afterBlank: 'er blå.',
        options: ['Den', 'Nok', 'Blå'],
        correct: 'Den',
        fbDa: 'Lige i øjet! «Den» griber «en ny cykel» fra sætning 1, så teksten flyder.',
        fbEn: 'Spot on! “Den” grabs “en ny cykel” from Sentence 1.'
    },
    {
        situationDa: '3. Zoom ind: «Vi bor i en lille lejlighed. ___ er meget lyst.»',
        situationEn: '3. Zoom in: “Vi bor i en lille lejlighed. ___ er meget lyst.”',
        afterBlank: 'er meget lyst.',
        options: ['Køkkenet', 'Lejlighed', 'Er'],
        correct: 'Køkkenet',
        fbDa: 'Flot zoom! Fra lejligheden som helhed zoomer du direkte ind på «Køkkenet» på plads 1.',
        fbEn: 'Nice zoom into “Køkkenet” (the kitchen) on Place 1.'
    },
    {
        situationDa: '4. Kontrast: Du kan ikke lide kaffe, men du kan godt lide te.',
        situationEn: '4. Contrast: You dislike coffee, but you like tea.',
        afterBlank: 'kan jeg ikke lide, men te er godt.',
        options: ['Kaffe', 'Jeg', 'Ikke'],
        correct: 'Kaffe',
        fbDa: 'God kontrast! Når «Kaffe» står på plads 1, kommer der tydeligt fokus på kaffe modsat te.',
        fbEn: 'Great contrast! Putting “Kaffe” in Place 1 highlights coffee vs. tea.'
    },
    {
        situationDa: '5. Vejr-betingelse: Fortæl, hvad du gør på regnvejrsdage.',
        situationEn: '5. Weather condition: Show what you do on rainy days.',
        afterBlank: ', tager jeg bussen til arbejde.',
        options: ['Når det regner', 'Tager', 'Vel'],
        correct: 'Når det regner',
        fbDa: 'Rigtigt! «Når det regner» fylder hele plads 1, så verbet «tager» kommer lige efter kommaet.',
        fbEn: 'Correct! The whole clause fills Place 1, so “tager” comes right after the comma.'
    },
    {
        situationDa: '6. Liften: En ven spørger, om Peter kommer. Svar naturligt:',
        situationEn: '6. The Lift: A friend asks if Peter is coming. Reply naturally:',
        afterBlank: 'tror jeg ikke, han gør.',
        options: ['Det', 'Tror', 'Jo'],
        correct: 'Det',
        fbDa: 'Naturligt dansk! Du løftede «Det» helt frem på plads 1, mens «tror» blev på plads 2.',
        fbEn: 'Natural Danish! You lifted “Det” to Place 1 while “tror” stayed on Place 2.'
    },
    {
        situationDa: '7. Find fejlen! Hvilken sætning er FORKERT som almindelig sætning?',
        situationEn: '7. Spot the forbidden Place 1! Which statement is WRONG?',
        afterBlank: '',
        options: ['I morgen arbejder jeg hjemme.', 'Her bor min bror.', 'Jo arbejder jeg hjemme.'],
        correct: 'Jo arbejder jeg hjemme.',
        fbDa: 'Godt set! Små samtaleord som «jo», «vel» og «nok» må ikke stå alene på plads 1.',
        fbEn: 'Good catch! Small conversation words like “jo”, “vel”, and “nok” cannot stand alone in Place 1.'
    }
];

function loadState() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) return JSON.parse(raw);
    } catch { /* ignore */ }
    return {};
}

function saveState(st) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
    } catch { /* ignore */ }
}

export function renderFundamentfeltWorkshop(container, options = {}) {
    const { onGoToInformationsflow, navigateFn } = options;
    container.innerHTML = '';

    if (!document.getElementById('ff-workshop-styles')) {
        const style = document.createElement('style');
        style.id = 'ff-workshop-styles';
        style.textContent = `
            .ff-root {
                max-width: 920px;
                margin: 0 auto;
                display: flex;
                flex-direction: column;
                gap: 1.5rem;
                color: #e2e8f0;
                font-family: 'Outfit', system-ui, -apple-system, sans-serif;
            }
            .ff-card {
                background: #151a21;
                border: 1px solid rgba(203, 213, 225, 0.13);
                border-radius: 16px;
                padding: 1.45rem 1.6rem;
            }
            .ff-kicker {
                font-size: 0.72rem;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.07em;
                color: #7ec4ce;
                margin-bottom: 0.3rem;
            }
            .ff-h2 {
                margin: 0 0 0.45rem;
                font-size: 1.36rem;
                font-weight: 700;
                color: #f8fafc;
                line-height: 1.24;
            }
            .ff-p {
                margin: 0;
                font-size: 0.95rem;
                color: #cbd5e1;
                line-height: 1.6;
                max-width: 68ch;
            }
            .ff-top-bar {
                display: flex;
                justify-content: space-between;
                align-items: flex-start;
                flex-wrap: wrap;
                gap: 0.8rem;
            }
            .ff-btn-row {
                display: flex;
                flex-wrap: wrap;
                gap: 0.5rem;
                align-items: center;
                margin-top: 0.85rem;
            }
            .ff-pill {
                display: inline-flex;
                align-items: center;
                gap: 0.38rem;
                background: #1a212b;
                color: #94a3b8;
                border: 1px solid rgba(203, 213, 225, 0.14);
                border-radius: 999px;
                padding: 0.44rem 0.92rem;
                font-size: 0.83rem;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.16s ease;
            }
            .ff-pill:hover { color: #f8fafc; border-color: rgba(203, 213, 225, 0.32); }
            .ff-pill.active { background: #e2e8f0; color: #0f172a; border-color: #e2e8f0; }
            .ff-pill.is-verb-pill { border-color: rgba(217, 165, 76, 0.45); color: #fef3c7; }
            .ff-stage {
                margin-top: 1rem;
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.13);
                border-radius: 14px;
                padding: 0.95rem 1rem 1.05rem;
            }
            .ff-grid {
                display: grid;
                grid-template-columns: repeat(4, minmax(0, 1fr));
                gap: 0.65rem;
                margin-top: 0.35rem;
            }
            @media (max-width: 720px) {
                .ff-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
            }
            .ff-slot {
                background: #151a21;
                border: 1px solid rgba(203, 213, 225, 0.14);
                border-radius: 12px;
                padding: 0.78rem 0.85rem;
                display: flex;
                flex-direction: column;
                gap: 0.32rem;
            }
            .ff-slot.is-p1 { border-color: #4c9ba6; background: rgba(43, 110, 120, 0.18); }
            .ff-slot.is-p1-err { border-color: #d96b6b; background: rgba(217, 107, 107, 0.14); }
            .ff-slot.is-v2 { border-color: #d9a54c; background: rgba(217, 165, 76, 0.13); }
            .ff-slot.is-hop { border-color: #5eead4; background: rgba(45, 212, 191, 0.1); }
            .ff-slot-num {
                font-size: 0.68rem;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.05em;
                color: #94a3b8;
            }
            .ff-slot-word {
                font-size: 1.04rem;
                font-weight: 700;
                color: #f8fafc;
            }
            .ff-slot-word.is-empty {
                font-weight: 400;
                font-style: italic;
                color: #64748b;
                font-size: 0.86rem;
            }
            .ff-note {
                margin-top: 0.95rem;
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.12);
                border-left: 3px solid #2b6e78;
                border-radius: 10px;
                padding: 0.85rem 1rem;
                font-size: 0.9rem;
                color: #cbd5e1;
                line-height: 1.55;
            }
            .ff-note.is-bad { border-left-color: #d96b6b; background: rgba(217, 107, 107, 0.08); }
            .ff-note.is-ok { border-left-color: #4c9ba6; background: rgba(43, 110, 120, 0.12); }
            /* Apartment clickable SVG grid */
            .ff-apt-grid {
                display: grid;
                grid-template-columns: minmax(0, 1.18fr) minmax(0, 1fr);
                gap: 1.1rem;
                align-items: center;
                margin-top: 1rem;
            }
            @media (max-width: 720px) {
                .ff-apt-grid { grid-template-columns: 1fr; }
            }
            .ff-svg-box {
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.13);
                border-radius: 14px;
                padding: 0.75rem;
            }
            .ff-svg-part { cursor: pointer; transition: opacity 0.18s ease; }
            .ff-svg-part:hover { opacity: 0.88; }
            /* 6 Building blocks */
            .ff-blocks-grid {
                display: grid;
                grid-template-columns: repeat(3, minmax(0, 1fr));
                gap: 0.65rem;
                margin-top: 0.95rem;
            }
            @media (max-width: 780px) {
                .ff-blocks-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
            }
            @media (max-width: 520px) {
                .ff-blocks-grid { grid-template-columns: 1fr; }
            }
            .ff-block-btn {
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.14);
                border-radius: 12px;
                padding: 0.8rem 0.9rem;
                text-align: left;
                color: #e2e8f0;
                cursor: pointer;
                display: flex;
                flex-direction: column;
                gap: 0.3rem;
                transition: border-color 0.16s ease, background 0.16s ease;
            }
            .ff-block-btn:hover { border-color: rgba(203, 213, 225, 0.35); background: #1a212b; }
            .ff-block-btn.active { border-color: #4c9ba6; background: rgba(43, 110, 120, 0.2); }
            /* Warning box */
            .ff-warn-box {
                margin-top: 1.15rem;
                background: rgba(217, 107, 107, 0.08);
                border: 1px solid rgba(217, 107, 107, 0.35);
                border-radius: 14px;
                padding: 1.1rem 1.2rem;
            }
            .ff-warn-grid {
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 0.75rem;
                margin-top: 0.75rem;
            }
            @media (max-width: 640px) {
                .ff-warn-grid { grid-template-columns: 1fr; }
            }
            .ff-warn-item {
                background: #101419;
                border: 1px solid rgba(217, 107, 107, 0.22);
                border-radius: 10px;
                padding: 0.85rem 0.95rem;
            }
            /* Quiz */
            .ff-progress-track {
                height: 8px;
                border-radius: 999px;
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.14);
                overflow: hidden;
                margin: 0.65rem 0 1rem;
            }
            .ff-progress-fill { height: 100%; background: #2b6e78; transition: width 0.25s ease; }
            .ff-quiz-box {
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.13);
                border-radius: 12px;
                padding: 1rem 1.15rem;
            }
            .ff-quiz-blank {
                display: inline-block;
                padding: 0.12rem 0.65rem;
                border-radius: 8px;
                background: rgba(43, 110, 120, 0.28);
                border: 1px solid #4c9ba6;
                color: #e0f7fa;
                font-weight: 700;
            }
            .ff-opt-btn {
                background: #1a212b;
                color: #e2e8f0;
                border: 1px solid rgba(203, 213, 225, 0.18);
                border-radius: 10px;
                padding: 0.6rem 1rem;
                font-size: 0.94rem;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.15s ease;
            }
            .ff-opt-btn:hover { border-color: rgba(203, 213, 225, 0.4); }
            .ff-opt-btn.is-correct { background: rgba(43, 110, 120, 0.28); border-color: #4c9ba6; color: #f8fafc; }
            .ff-opt-btn.is-wrong { background: rgba(217, 107, 107, 0.16); border-color: #d96b6b; color: #fecaca; }
            .ff-primary-btn {
                display: inline-flex;
                align-items: center;
                gap: 0.45rem;
                background: #2b6e78;
                color: #f8fafc;
                border: 1px solid #3d8b96;
                border-radius: 10px;
                padding: 0.56rem 1.08rem;
                font-size: 0.88rem;
                font-weight: 700;
                cursor: pointer;
            }
            .ff-primary-btn:hover { background: #35838f; }
            .ff-primary-btn:disabled { opacity: 0.45; cursor: not-allowed; }
            .ff-secondary-btn {
                display: inline-flex;
                align-items: center;
                gap: 0.45rem;
                background: rgba(43, 110, 120, 0.16);
                color: #7ec4ce;
                border: 1px solid rgba(126, 196, 206, 0.3);
                border-radius: 10px;
                padding: 0.52rem 0.95rem;
                font-size: 0.84rem;
                font-weight: 600;
                cursor: pointer;
            }
            .ff-secondary-btn:hover { background: rgba(43, 110, 120, 0.3); color: #f8fafc; }
            .ff-hl-p1 {
                background: rgba(43, 110, 120, 0.28);
                border: 1px solid #4c9ba6;
                color: #e0f7fa;
                padding: 0.08rem 0.45rem;
                border-radius: 6px;
                font-weight: 700;
            }
            .ff-hl-v2 {
                background: rgba(217, 165, 76, 0.2);
                border: 1px solid #d9a54c;
                color: #fef3c7;
                padding: 0.08rem 0.45rem;
                border-radius: 6px;
                font-weight: 700;
            }
            .ff-hl-hop {
                background: rgba(45, 212, 191, 0.16);
                border: 1px solid #5eead4;
                color: #ccfbf1;
                padding: 0.08rem 0.45rem;
                border-radius: 6px;
                font-weight: 700;
            }
            .ff-pos-dot {
                width: 8px;
                height: 8px;
                border-radius: 50%;
                display: inline-block;
                flex-shrink: 0;
            }
            .ff-legend-strip {
                display: flex;
                flex-wrap: wrap;
                gap: 0.75rem;
                margin-top: 0.85rem;
                padding: 0.55rem 0.85rem;
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.11);
                border-radius: 10px;
                font-size: 0.78rem;
                color: #cbd5e1;
            }
            .ff-legend-item {
                display: inline-flex;
                align-items: center;
                gap: 0.35rem;
            }
        `;
        document.head.appendChild(style);
    }

    const saved = loadState();
    const state = {
        showEn: Boolean(saved.showEn),
        showGrammarTerms: Boolean(saved.showGrammarTerms),
        cameraScene: saved.cameraScene || 'foto',
        cameraKey: saved.cameraKey || 'hvem',
        aptPart: saved.aptPart || 'koekkenet',
        blockIdx: saved.blockIdx ?? 0,
        quizIdx: saved.quizIdx ?? 0,
        quizAnswers: saved.quizAnswers || {}
    };

    function persist() {
        saveState(state);
    }

    /**
     * Genbrugeligt 4-pladsers SVG-diagram med Kamera på Plads 1, fast rød V2-prik på Plads 2 og subjekt-hoppebue
     */
    function renderFourSlotDiagram({ p1, p1Label, p1Color, p2, subjHop, rest, isError = false }) {
        const g = state.showGrammarTerms;
        const hopSvg = subjHop && !isError
            ? `<path d="M 110 52 Q 300 4 490 50" fill="none" stroke="#22c55e" stroke-width="2" stroke-dasharray="5 4"/>
               <polygon points="496,53 484,48 489,40" fill="#22c55e"/>
               <text x="300" y="16" text-anchor="middle" fill="#86efac" font-size="10" font-weight="700" letter-spacing="0.05em">${g ? 'SUBJEKTET HOPPER OM BAG VERBET' : '«HVEM?» HOPPER OM BAG HANDLINGEN'}</text>`
            : '';

        return `
            <div class="ff-stage">
                <svg viewBox="0 0 800 66" width="100%" style="display:block;max-height:66px;" aria-hidden="true">
                    ${hopSvg}
                    <rect x="24" y="28" width="152" height="24" rx="12" fill="${isError ? 'rgba(217,107,107,0.22)' : 'rgba(43,110,120,0.28)'}" stroke="${isError ? '#d96b6b' : '#4c9ba6'}" stroke-width="1.5"/>
                    <text x="100" y="44" text-anchor="middle" fill="${isError ? '#fecaca' : '#e0f7fa'}" font-size="10" font-weight="700" letter-spacing="0.06em">${isError ? 'PLADS 1 · TOM!' : (g ? 'PLADS 1 · FUNDAMENT' : 'PLADS 1 · KAMERA')}</text>
                    <rect x="232" y="28" width="136" height="24" rx="12" fill="rgba(239,68,68,0.16)" stroke="#ef4444" stroke-width="1.5"/>
                    <text x="300" y="44" text-anchor="middle" fill="#fecaca" font-size="10" font-weight="700" letter-spacing="0.06em">${g ? 'PLADS 2 · VERBUM' : 'PLADS 2 · HANDLING'}</text>
                </svg>
                <div class="ff-grid">
                    <div class="ff-slot ${isError ? 'is-p1-err' : 'is-p1'}">
                        <span class="ff-slot-num" style="display:inline-flex;align-items:center;gap:5px;">${p1Color ? dotHtml(p1Color) : ''}${p1Label || '1 · Plads 1'}</span>
                        <span class="ff-slot-word">${p1}</span>
                    </div>
                    <div class="ff-slot is-v2">
                        <span class="ff-slot-num" style="display:inline-flex;align-items:center;gap:5px;">${dotHtml(POS_COLORS.verb)}${g ? '2 · Verbum (fast V2)' : '2 · Hvad laver? (altid her)'}</span>
                        <span class="ff-slot-word">${p2}</span>
                    </div>
                    <div class="ff-slot ${subjHop ? 'is-hop' : ''}">
                        <span class="ff-slot-num" style="display:inline-flex;align-items:center;gap:5px;">${dotHtml(POS_COLORS.subj)}${subjHop ? (g ? '3 · Subjektet hopper!' : '3 · Hvem? (hopper!)') : (g ? '3 · Subjekt' : '3 · Hvem?')}</span>
                        <span class="ff-slot-word ${subjHop ? '' : 'is-empty'}">${subjHop || '(står på plads 1)'}</span>
                    </div>
                    <div class="ff-slot">
                        <span class="ff-slot-num">4 · Resten af billedet</span>
                        <span class="ff-slot-word">${rest}</span>
                    </div>
                </div>
            </div>
        `;
    }

    function render() {
        container.innerHTML = '';
        const root = document.createElement('div');
        root.className = 'ff-root';

        // --- HERO + DEN GYLDNE REGEL ---
        const hero = document.createElement('section');
        hero.className = 'ff-card';
        const topBar = document.createElement('div');
        topBar.className = 'ff-top-bar';
        const g = state.showGrammarTerms;
        topBar.innerHTML = `
            <div>
                <div class="ff-kicker">${g ? '1 · Sådan starter du (Fundamentfeltet · Plads 1)' : '1 · Sådan starter du (Sætningens 4 spørgsmål)'}</div>
                <h2 class="ff-h2">Bygger videre på Foto-metaforen fra Ordstilling</h2>
                <p class="ff-p">
                    I <strong>Ordstilling</strong> lærte du de 4 spørgsmål i et billede (<strong>Hvem · Hvad laver · Hvor · Hvornår</strong>). Nu vælger du selv, hvilket spørgsmål du vil starte med på <strong>Plads 1</strong> — mens den <strong>røde handling</strong> altid står fast på <strong>Plads 2</strong>!
                </p>
            </div>
        `;
        const togglesWrap = document.createElement('div');
        togglesWrap.style.cssText = 'display:flex;flex-wrap:wrap;gap:0.45rem;';

        const gramBtn = document.createElement('button');
        gramBtn.type = 'button';
        gramBtn.className = `ff-pill ${state.showGrammarTerms ? 'active' : ''}`;
        gramBtn.textContent = state.showGrammarTerms ? 'Grammatikord: Til' : 'Grammatikord: Fra';
        gramBtn.onclick = () => { state.showGrammarTerms = !state.showGrammarTerms; persist(); render(); };

        const enBtn = document.createElement('button');
        enBtn.type = 'button';
        enBtn.className = `ff-pill ${state.showEn ? 'active' : ''}`;
        enBtn.textContent = state.showEn ? 'Støtte (EN): Til' : 'Kun dansk';
        enBtn.onclick = () => { state.showEn = !state.showEn; persist(); render(); };

        togglesWrap.appendChild(gramBtn);
        togglesWrap.appendChild(enBtn);
        topBar.appendChild(togglesWrap);
        hero.appendChild(topBar);

        // Diskret farvekode-nøgle fra Ordstilling
        const legend = document.createElement('div');
        legend.className = 'ff-legend-strip';
        legend.innerHTML = `
            <span class="ff-legend-item">${dotHtml(POS_COLORS.subj)} ${g ? 'Subjekt / Objekt' : 'Hvem? / Hvad?'}</span>
            <span class="ff-legend-item">${dotHtml(POS_COLORS.verb)} ${g ? 'Verbum (altid Plads 2)' : 'Hvad laver? (altid Plads 2)'}</span>
            <span class="ff-legend-item">${dotHtml(POS_COLORS.sted)} ${g ? 'Sted (Præposition)' : 'Hvor?'}</span>
            <span class="ff-legend-item">${dotHtml(POS_COLORS.tid)} ${g ? 'Tid (Tidsadverbium)' : 'Hvornår?'}</span>
            <span class="ff-legend-item">${dotHtml(POS_COLORS.clause)} ${g ? 'Ledsætning' : 'Når / Hvis…'}</span>
        `;
        hero.appendChild(legend);

        const jumpRow = document.createElement('div');
        jumpRow.className = 'ff-btn-row';
        [
            ['ff-sec-1', '01 · Kamera-vælgeren'],
            ['ff-sec-2', '02 · Lejlighedskameraet'],
            ['ff-sec-3', '03 · 6 byggeklodser & fejlfælder'],
            ['ff-sec-4', '04 · Mini-quiz (7)']
        ].forEach(([id, lbl]) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'ff-pill';
            b.textContent = lbl;
            b.onclick = () => {
                const el = root.querySelector('#' + id);
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            };
            jumpRow.appendChild(b);
        });
        hero.appendChild(jumpRow);
        root.appendChild(hero);

        // --- 01. INTERAKTIVT LAB 1: KAMERA-VÆLGEREN ---
        root.appendChild(buildSection1CameraLab());

        // --- 02. KLIKBAR SVG-SCENE: LEJLIGHEDSKAMERAET (HELHED → DEL) ---
        root.appendChild(buildSection2ApartmentCamera());

        // --- 03. DE 6 BYGGEKLODSER + ADVARSELSBOKS ---
        root.appendChild(buildSection3BuildingBlocks());

        // --- 04. MINI-QUIZ (7 HVERDAGSSITUATIONER) ---
        root.appendChild(buildSection4Quiz());

        // --- BRO VIDERE TIL 2. INFORMATIONSFLOW ---
        const footer = document.createElement('section');
        footer.className = 'ff-card';
        footer.style.cssText = 'display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.85rem;';
        footer.innerHTML = `
            <div>
                <div class="ff-kicker" style="margin:0;">Næste skridt i Skriveteknik</div>
                <strong style="color:#f8fafc;font-size:1rem;">Nu mestrer du Plads 1 — se hvordan du binder to sætninger sammen i 2. Informationsflow!</strong>
            </div>
        `;
        const footBtns = document.createElement('div');
        footBtns.style.cssText = 'display:flex;flex-wrap:wrap;gap:0.55rem;';
        if (typeof navigateFn === 'function') {
            const ordstillingBtn = document.createElement('button');
            ordstillingBtn.type = 'button';
            ordstillingBtn.className = 'ff-secondary-btn';
            ordstillingBtn.innerHTML = `<span>Træn mere i Ordstilling</span>${ICON_ARROW_RIGHT}`;
            ordstillingBtn.onclick = () => navigateFn('ordstilling_intro', { subPath: 'part1' });
            footBtns.appendChild(ordstillingBtn);
        }
        if (typeof onGoToInformationsflow === 'function') {
            const nextBtn = document.createElement('button');
            nextBtn.type = 'button';
            nextBtn.className = 'ff-primary-btn';
            nextBtn.innerHTML = `<span>2. Informationsflow</span>${ICON_ARROW_RIGHT}`;
            nextBtn.onclick = () => onGoToInformationsflow();
            footBtns.appendChild(nextBtn);
        }
        footer.appendChild(footBtns);
        root.appendChild(footer);

        container.appendChild(root);
    }

    // -------------------------------------------------------------------------
    // 01. KAMERA-VÆLGEREN (MED FOTO-SÆTNINGEN FRA ORDSTILLING + KAFFE-SÆTNINGEN)
    // -------------------------------------------------------------------------
    function buildSection1CameraLab() {
        const sec = document.createElement('section');
        sec.className = 'ff-card';
        sec.id = 'ff-sec-1';
        const scene = CAMERA_SCENES[state.cameraScene] || CAMERA_SCENES.foto;
        const cfg = scene.tiles.find((c) => c.key === state.cameraKey) || scene.tiles[0];
        const g = state.showGrammarTerms;

        const headRow = document.createElement('div');
        headRow.style.cssText = 'display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:0.75rem;';
        headRow.innerHTML = `
            <div>
                <div class="ff-kicker">01 · Interaktivt lab · Kamera-vælgeren</div>
                <h2 class="ff-h2" style="margin:0;">Klik på en brik for at pege kameraet på Plads 1</h2>
            </div>
        `;
        const sceneSwitch = document.createElement('div');
        sceneSwitch.style.cssText = 'display:inline-flex;gap:0.35rem;';
        Object.keys(CAMERA_SCENES).forEach((scKey) => {
            const sb = document.createElement('button');
            sb.type = 'button';
            sb.className = `ff-pill ${state.cameraScene === scKey ? 'active' : ''}`;
            sb.textContent = CAMERA_SCENES[scKey].label;
            sb.onclick = () => {
                state.cameraScene = scKey;
                state.cameraKey = CAMERA_SCENES[scKey].tiles[0].key;
                persist();
                render();
            };
            sceneSwitch.appendChild(sb);
        });
        headRow.appendChild(sceneSwitch);
        sec.appendChild(headRow);

        const desc = document.createElement('p');
        desc.className = 'ff-p';
        desc.style.marginTop = '0.5rem';
        desc.innerHTML = scene.introDa;
        sec.appendChild(desc);

        const row = document.createElement('div');
        row.className = 'ff-btn-row';
        scene.tiles.forEach((tile) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = `ff-pill ${cfg.key === tile.key ? 'active' : ''} ${tile.isVerb ? 'is-verb-pill' : ''}`;
            const roleTag = g ? tile.gLabel : tile.qLabel;
            b.innerHTML = `${dotHtml(tile.color)}<span>${tile.label}</span><span style="opacity:0.7;font-size:0.74rem;">(${roleTag})</span>`;
            b.onclick = () => { state.cameraKey = tile.key; persist(); render(); };
            row.appendChild(b);
        });
        sec.appendChild(row);

        const stageWrap = document.createElement('div');
        stageWrap.innerHTML = renderFourSlotDiagram({
            p1: cfg.p1,
            p1Label: `1 · ${g ? cfg.gLabel : cfg.qLabel}`,
            p1Color: cfg.color,
            p2: cfg.p2,
            subjHop: cfg.subjHop,
            rest: cfg.rest,
            isError: cfg.isError
        });
        sec.appendChild(stageWrap);

        const note = document.createElement('div');
        note.className = `ff-note ${cfg.isError ? 'is-bad' : 'is-ok'}`;
        note.innerHTML = `${cfg.noteDa}${state.showEn ? `<div style="margin-top:0.35rem;color:#94a3b8;font-size:0.84rem;">${cfg.noteEn}</div>` : ''}`;
        sec.appendChild(note);

        return sec;
    }

    // -------------------------------------------------------------------------
    // 02. KLIKBAR SVG-SCENE: LEJLIGHEDSKAMERAET (HELHED → DEL)
    // -------------------------------------------------------------------------
    function buildSection2ApartmentCamera() {
        const sec = document.createElement('section');
        sec.className = 'ff-card';
        sec.id = 'ff-sec-2';
        const part = APARTMENT_PARTS[state.aptPart] || APARTMENT_PARTS.koekkenet;

        sec.innerHTML = `
            <div class="ff-kicker">02 · Klikbar scene · Lejlighedskameraet</div>
            <h2 class="ff-h2">Sætning 1: «Vi bor i <span class="ff-hl-p1">en lille lejlighed</span>.»</h2>
            <p class="ff-p">Klik direkte på et rum eller en del i tegningen — og se, hvordan du kan zoome direkte ind på delen på <strong>Plads 1</strong> (og læg mærke til, hvornår subjektet hopper!).</p>
        `;

        const quickRow = document.createElement('div');
        quickRow.className = 'ff-btn-row';
        const allBtn = document.createElement('button');
        allBtn.type = 'button';
        allBtn.className = `ff-pill ${state.aptPart === 'den' ? 'active' : ''}`;
        allBtn.textContent = 'Hele lejligheden (Den)';
        allBtn.onclick = () => { state.aptPart = 'den'; persist(); render(); };
        quickRow.appendChild(allBtn);
        sec.appendChild(quickRow);

        const grid = document.createElement('div');
        grid.className = 'ff-apt-grid';

        const svgBox = document.createElement('div');
        svgBox.className = 'ff-svg-box';
        svgBox.innerHTML = `
            <svg viewBox="0 0 420 195" width="100%" role="img" aria-label="Klikbar plantegning af en lille lejlighed: køkkenet, vinduet, altanen, døren">
                <!-- Ydervægge -->
                <rect x="20" y="30" width="380" height="140" rx="6" fill="#151a21" stroke="rgba(203,213,225,0.28)" stroke-width="2.5"/>
                <!-- Indervæg mellem køkken og stue -->
                <line x1="186" y1="30" x2="186" y2="122" stroke="rgba(203,213,225,0.25)" stroke-width="2.5"/>
                <!-- Skillevæg mod altan -->
                <line x1="296" y1="30" x2="296" y2="170" stroke="rgba(203,213,225,0.25)" stroke-width="2.5" stroke-dasharray="6 4"/>

                <!-- KØKKENET (klikbar) -->
                <g class="ff-svg-part" data-apt="koekkenet" opacity="${state.aptPart === 'koekkenet' || state.aptPart === 'den' ? '1' : '0.45'}">
                    <rect x="26" y="36" width="154" height="128" rx="4" fill="rgba(43,110,120,0.16)" stroke="#4c9ba6" stroke-width="1.5"/>
                    <!-- Køkkenbord + vask -->
                    <rect x="36" y="46" width="110" height="24" rx="3" fill="#1a212b" stroke="#7ec4ce" stroke-width="1.5"/>
                    <circle cx="62" cy="58" r="6" fill="none" stroke="#7ec4ce" stroke-width="1.5"/>
                    <rect x="92" y="51" width="18" height="14" rx="2" fill="none" stroke="#7ec4ce" stroke-width="1.5"/>
                    <!-- Spisebord -->
                    <rect x="58" y="106" width="64" height="36" rx="4" fill="#1a212b" stroke="#7ec4ce" stroke-width="1.5"/>
                    <text x="103" y="94" text-anchor="middle" fill="#e0f7fa" font-size="11.5" font-weight="700" letter-spacing="0.06em">KØKKENET</text>
                </g>

                <!-- VINDUET (klikbar) -->
                <g class="ff-svg-part" data-apt="vinduet" opacity="${state.aptPart === 'vinduet' || state.aptPart === 'den' ? '1' : '0.45'}">
                    <rect x="198" y="25" width="86" height="12" rx="3" fill="#d9a54c" stroke="#fef3c7" stroke-width="1.5"/>
                    <line x1="241" y1="25" x2="241" y2="37" stroke="#101419" stroke-width="2"/>
                    <text x="241" y="54" text-anchor="middle" fill="#fef3c7" font-size="11" font-weight="700" letter-spacing="0.06em">VINDUET</text>
                </g>

                <!-- STUE-LABEL (passiv kontekst) -->
                <text x="241" y="104" text-anchor="middle" fill="#64748b" font-size="10.5" font-weight="600" letter-spacing="0.06em">STUE</text>

                <!-- DØREN (klikbar) -->
                <g class="ff-svg-part" data-apt="doeren" opacity="${state.aptPart === 'doeren' || state.aptPart === 'den' ? '1' : '0.45'}">
                    <rect x="206" y="164" width="56" height="10" rx="2" fill="#4c9ba6" stroke="#e0f7fa" stroke-width="1.5"/>
                    <path d="M 206 164 A 40 40 0 0 1 246 132" fill="none" stroke="#7ec4ce" stroke-width="1.5" stroke-dasharray="3 3"/>
                    <text x="234" y="156" text-anchor="middle" fill="#e0f7fa" font-size="10.5" font-weight="700" letter-spacing="0.06em">DØREN</text>
                </g>

                <!-- ALTANEN (klikbar) -->
                <g class="ff-svg-part" data-apt="altanen" opacity="${state.aptPart === 'altanen' || state.aptPart === 'den' ? '1' : '0.45'}">
                    <rect x="302" y="36" width="92" height="128" rx="4" fill="rgba(217,165,76,0.12)" stroke="#d9a54c" stroke-width="1.5"/>
                    <!-- Lille altanbord + 2 stole -->
                    <circle cx="348" cy="116" r="14" fill="#1a212b" stroke="#d9a54c" stroke-width="1.5"/>
                    <circle cx="348" cy="88" r="7" fill="none" stroke="#d9a54c" stroke-width="1.5"/>
                    <circle cx="348" cy="144" r="7" fill="none" stroke="#d9a54c" stroke-width="1.5"/>
                    <text x="348" y="64" text-anchor="middle" fill="#fef3c7" font-size="11.5" font-weight="700" letter-spacing="0.06em">ALTANEN</text>
                </g>

                <!-- Bevægelig kameralinse-ramme -->
                <rect x="${part.box.x}" y="${part.box.y}" width="${part.box.w}" height="${part.box.h}" rx="6" fill="none" stroke="#d9a54c" stroke-width="2.2" stroke-dasharray="6 4"/>
                <circle cx="${part.box.dotX}" cy="${part.box.dotY}" r="4.5" fill="#d9a54c"/>
                <text x="16" y="16" fill="#94a3b8" font-size="10" font-weight="700" letter-spacing="0.06em">${part.caption}</text>
            </svg>
        `;
        svgBox.querySelectorAll('[data-apt]').forEach((g) => {
            g.onclick = () => { state.aptPart = g.dataset.apt; persist(); render(); };
        });

        const readout = document.createElement('div');
        const hopHtml = part.subjHop ? ` <span class="ff-hl-hop">${part.subjHop}</span>` : '';
        readout.innerHTML = `
            <div class="ff-kicker">${part.tag}</div>
            <div style="font-size:1.22rem;font-weight:700;color:#f8fafc;line-height:1.5;margin:0.4rem 0 0.75rem;">
                <span class="ff-hl-p1">${part.p1}</span> <span class="ff-hl-v2">${part.p2}</span>${hopHtml} ${part.rest}
            </div>
            <div class="ff-note is-ok" style="margin-top:0;">
                ${part.noteDa}
                ${state.showEn ? `<div style="margin-top:0.35rem;color:#94a3b8;font-size:0.84rem;">${part.noteEn}</div>` : ''}
            </div>
        `;

        grid.appendChild(svgBox);
        grid.appendChild(readout);
        sec.appendChild(grid);
        return sec;
    }

    // -------------------------------------------------------------------------
    // 03. DE 6 HVERDAGS-BYGGEKLODSER + ADVARSELSBOKS
    // -------------------------------------------------------------------------
    function buildSection3BuildingBlocks() {
        const sec = document.createElement('section');
        sec.className = 'ff-card';
        sec.id = 'ff-sec-3';
        const b = BUILDING_BLOCKS[state.blockIdx] || BUILDING_BLOCKS[0];

        sec.innerHTML = `
            <div class="ff-kicker">03 · Hvad passer på Plads 1?</div>
            <h2 class="ff-h2">Seks hverdags-byggeklodser — og to ting der er forbudt</h2>
            <p class="ff-p">Klik på en byggeklods for at se den i 4-pladsers diagrammet med det samme.</p>
        `;

        const g = state.showGrammarTerms;
        const bGrid = document.createElement('div');
        bGrid.className = 'ff-blocks-grid';
        BUILDING_BLOCKS.forEach((item, idx) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `ff-block-btn ${state.blockIdx === idx ? 'active' : ''}`;
            const titleText = g ? item.titleG : item.titleQ;
            btn.innerHTML = `
                <span class="ff-kicker" style="margin:0;display:inline-flex;align-items:center;gap:6px;">${dotHtml(item.color)}${titleText}</span>
                <strong style="font-size:0.93rem;color:#f8fafc;">${item.shortEx}</strong>
            `;
            btn.onclick = () => { state.blockIdx = idx; persist(); render(); };
            bGrid.appendChild(btn);
        });
        sec.appendChild(bGrid);

        const detail = document.createElement('div');
        detail.innerHTML = renderFourSlotDiagram({
            p1: b.p1,
            p1Label: g ? b.titleG : b.titleQ,
            p1Color: b.color,
            p2: b.p2,
            subjHop: b.subj,
            rest: b.rest,
            isError: false
        });
        sec.appendChild(detail);

        const note = document.createElement('div');
        note.className = 'ff-note';
        note.innerHTML = `${b.noteDa}${state.showEn ? `<div style="margin-top:0.35rem;color:#94a3b8;font-size:0.84rem;">${b.noteEn}</div>` : ''}`;
        sec.appendChild(note);

        // Advarselsboks: Hvad må IKKE stå på Plads 1?
        const warn = document.createElement('div');
        warn.className = 'ff-warn-box';
        warn.innerHTML = `
            <div style="display:flex;align-items:center;gap:0.5rem;color:#fecaca;font-weight:700;font-size:1rem;">
                ${ICON_ALERT}<span>Hvad må IKKE stå på Plads 1 i en almindelig sætning?</span>
            </div>
            <div class="ff-warn-grid">
                <div class="ff-warn-item">
                    <strong style="color:#f8fafc;display:block;margin-bottom:0.3rem;">1. Det bøjede verbum</strong>
                    <p style="margin:0 0 0.5rem;font-size:0.86rem;color:#94a3b8;line-height:1.45;">Verbet bor på plads 2. Sætter du det først, bliver sætningen et spørgsmål!</p>
                    <div style="font-size:0.86rem;color:#fecaca;">✕ <s>Drikker jeg kaffe.</s> → ✓ <strong>Jeg drikker kaffe.</strong></div>
                </div>
                <div class="ff-warn-item">
                    <strong style="color:#f8fafc;display:block;margin-bottom:0.3rem;">2. Små samtaleord (jo, vel, nok)</strong>
                    <p style="margin:0 0 0.5rem;font-size:0.86rem;color:#94a3b8;line-height:1.45;">De kan ikke stå alene på plads 1 — de bor inde i sætningen efter verbet.</p>
                    <div style="font-size:0.86rem;color:#fecaca;">✕ <s>Jo kommer han.</s> → ✓ <strong>Han kommer jo.</strong></div>
                </div>
            </div>
        `;
        sec.appendChild(warn);

        return sec;
    }

    // -------------------------------------------------------------------------
    // 04. MINI-QUIZ: VÆLG PLADS 1 (7 OPGAVER)
    // -------------------------------------------------------------------------
    function buildSection4Quiz() {
        const sec = document.createElement('section');
        sec.className = 'ff-card';
        sec.id = 'ff-sec-4';

        let score = 0;
        QUIZ_QUESTIONS.forEach((item, idx) => {
            if (state.quizAnswers[idx] === item.correct) score++;
        });
        const q = QUIZ_QUESTIONS[state.quizIdx] || QUIZ_QUESTIONS[0];
        const chosen = state.quizAnswers[state.quizIdx];
        const pct = Math.round(((state.quizIdx + 1) / QUIZ_QUESTIONS.length) * 100);

        const head = document.createElement('div');
        head.style.cssText = 'display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:0.75rem;';
        head.innerHTML = `
            <div>
                <div class="ff-kicker">04 · Mini-quiz · Opgave ${state.quizIdx + 1} af ${QUIZ_QUESTIONS.length}</div>
                <h2 class="ff-h2" style="margin:0;">Vælg den rigtige Plads 1 (${score} / ${QUIZ_QUESTIONS.length} rigtige)</h2>
            </div>
        `;
        const resetBtn = document.createElement('button');
        resetBtn.type = 'button';
        resetBtn.className = 'ff-pill';
        resetBtn.innerHTML = `${ICON_REFRESH}<span>Start forfra</span>`;
        resetBtn.onclick = () => {
            state.quizIdx = 0;
            state.quizAnswers = {};
            persist();
            render();
        };
        head.appendChild(resetBtn);
        sec.appendChild(head);

        const track = document.createElement('div');
        track.className = 'ff-progress-track';
        track.innerHTML = `<div class="ff-progress-fill" style="width:${pct}%"></div>`;
        sec.appendChild(track);

        const box = document.createElement('div');
        box.className = 'ff-quiz-box';
        box.innerHTML = `
            <div style="font-size:0.94rem;color:#cbd5e1;font-weight:600;margin-bottom:0.55rem;">
                ${q.situationDa}
                ${state.showEn ? `<div style="color:#94a3b8;font-size:0.84rem;font-weight:400;margin-top:2px;">${q.situationEn}</div>` : ''}
            </div>
            ${q.afterBlank ? `<div style="font-size:1.18rem;font-weight:700;color:#f8fafc;margin-bottom:0.85rem;">
                <span class="ff-quiz-blank">${chosen || 'Plads 1'}</span> ${q.afterBlank}
            </div>` : ''}
        `;

        const optRow = document.createElement('div');
        optRow.className = 'ff-btn-row';
        optRow.style.marginTop = '0.2rem';
        q.options.forEach((opt) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'ff-opt-btn';
            if (chosen === opt) {
                b.classList.add(opt === q.correct ? 'is-correct' : 'is-wrong');
            }
            b.textContent = opt;
            b.onclick = () => {
                state.quizAnswers[state.quizIdx] = opt;
                persist();
                render();
            };
            optRow.appendChild(b);
        });
        box.appendChild(optRow);

        if (chosen) {
            const isRight = chosen === q.correct;
            const fb = document.createElement('div');
            fb.className = `ff-note ${isRight ? 'is-ok' : 'is-bad'}`;
            fb.innerHTML = isRight
                ? `${q.fbDa}${state.showEn ? `<div style="margin-top:0.3rem;color:#94a3b8;font-size:0.84rem;">${q.fbEn}</div>` : ''}`
                : 'Ikke helt! Prøv en anden brik på plads 1 — husk, at verbet altid bliver på plads 2.';
            box.appendChild(fb);
        }
        sec.appendChild(box);

        const navRow = document.createElement('div');
        navRow.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-top:0.9rem;gap:0.6rem;';
        const prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.className = 'ff-pill';
        prevBtn.textContent = '← Forrige';
        prevBtn.disabled = state.quizIdx === 0;
        prevBtn.onclick = () => { state.quizIdx--; persist(); render(); };

        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'ff-primary-btn';
        nextBtn.textContent = state.quizIdx === QUIZ_QUESTIONS.length - 1 ? `Færdig (${score}/${QUIZ_QUESTIONS.length})` : 'Næste opgave →';
        nextBtn.disabled = state.quizIdx === QUIZ_QUESTIONS.length - 1;
        nextBtn.onclick = () => { state.quizIdx++; persist(); render(); };

        navRow.appendChild(prevBtn);
        navRow.appendChild(nextBtn);
        sec.appendChild(navRow);

        return sec;
    }

    render();
}
