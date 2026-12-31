/**
 * InformationsflowWorkshop.js
 *
 * Interaktivt værksted i "Skrivehjælp": Informationsflow på dansk (A1–A2)
 * - Grafisk stil: @andersen kølig nordisk skifer (#101419 / #151a21 / #1a212b), petrol (#2b6e78) + rav projektør (#d9a54c), 0 emojis
 * - Bevægelige SVG-projektører der viser dynamikken mellem det kendte (ankeret) og nyheden (projektørkeglen)
 * - Indeholder:
 *   01. Sætningens 4 hylder + interaktiv projektør-SVG
 *   02. Stafetten mellem to sætninger (flydende vs. tabt stafet)
 *   03. Cykel-kameraet (klikbar SVG-cykel: helhed → del)
 *   04. Kognitive perspektivvalg (Film/Foto, Alt/Smagsprøve, Nærhed/Afstand) med direkte links til Grammatik – min sansning af verden
 *   05. Redaktørens værksted (4 valg-opgaver + 1 byg-selv)
 *   06. Tekst-doktoren (3 A1–A2-cases: find fejlen + vælg kuren)
 *   07. 4-punkts tjekliste før du sender teksten
 */

const STORAGE_KEY = 'sh_informationsflow_v1';

// Monokrome SVG-ikoner (ingen emojis)
const ICON_SPOTLIGHT = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>`;
const ICON_ARROW_RIGHT = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`;
const ICON_CHECK = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;
const ICON_REFRESH = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>`;

// =========================================================================
// DATA (A1–A2 hverdagsdansk)
// =========================================================================

const SHELF_PRESETS = [
    {
        label: 'Normal start',
        fundament: 'Maria',
        verbum: 'drikker',
        subjekt: '(står forrest)',
        subjektEmpty: true,
        fokus: 'varm kaffe.',
        spotlightSlot: 3, // 0..3
        anchorSlot: 0,
        note: '<strong>Det helt normale valg:</strong> <em>Maria</em> (det kendte) står i indgangen på plads 1. Verbet <em>drikker</em> står fast på plads 2, og projektøren lyser ned på nyheden <em>varm kaffe</em> til sidst.'
    },
    {
        label: 'Sted i indgangen',
        fundament: 'I køkkenet',
        verbum: 'drikker',
        subjekt: 'Maria',
        subjektEmpty: false,
        fokus: 'varm kaffe.',
        spotlightSlot: 3,
        anchorSlot: 2,
        note: '<strong>Kameraet starter på stedet:</strong> Vi flytter <em>I køkkenet</em> frem i indgangen. Verbet <em>drikker</em> bliver stående på plads 2, <em>Maria</em> glider roligt over på plads 3, og projektøren bliver på <em>varm kaffe</em> til sidst.'
    },
    {
        label: 'Tid i indgangen',
        fundament: 'Om morgenen',
        verbum: 'drikker',
        subjekt: 'Maria',
        subjektEmpty: false,
        fokus: 'varm kaffe.',
        spotlightSlot: 3,
        anchorSlot: 2,
        note: '<strong>Kameraet starter på tiden:</strong> <em>Om morgenen</em> sætter tidsrammen i indgangen. Læg mærke til, at verbet stadig står på plads 2, <em>Maria</em> står trygt efter verbet, og nyheden lander under projektøren til sidst.'
    },
    {
        label: 'Kontrast i indgangen',
        fundament: 'Kaffe',
        verbum: 'drikker',
        subjekt: 'Maria',
        subjektEmpty: false,
        fokus: 'hver dag — men ikke te.',
        spotlightSlot: 0,
        anchorSlot: 2,
        note: '<strong>Projektøren svinger frem til kontrast:</strong> Her trækker vi <em>Kaffe</em> helt frem på plads 1 for at fremhæve netop kaffe i modsætning til te. Det bruger man, når kaffe allerede er på banen.'
    }
];

const RELAY_STORIES = [
    {
        title: 'Historie 1: Den røde bil',
        good: [
            { label: 'Sætning 1', sBefore: 'Anders købte i går ', focus: 'en gammel rød bil', sAfter: '.', anchor: null },
            { label: 'Sætning 2', anchor: 'Den', sMid: ' kostede ham ', focus: 'mange penge', sAfter: '.' },
            { label: 'Sætning 3', anchor: 'Pengene', sMid: ' havde han sparet op ', focus: 'i to år', sAfter: '.' }
        ],
        bad: [
            { label: 'Sætning 1', sBefore: 'Anders købte i går ', focus: 'en gammel rød bil', sAfter: '.', broken: false },
            { label: 'Sætning 2', sBefore: 'Han betalte mange penge for ', brokenWord: 'en gammel rød bil', sAfter: '.', broken: true, reason: 'Falsk nyhed! «en gammel rød bil» står igen i projektøren i ubestemt form, som om det var en helt ny bil.' },
            { label: 'Sætning 3', brokenWord: 'Bussen til byen', sAfter: ' kører hvert tiende minut.', broken: true, reason: 'Tabt stafet! Emnet hopper pludselig til bussen uden overgang.' }
        ],
        goodNote: '<strong>Grebet stafet:</strong> Hver sætning griber nyheden fra sætningen før som et kendt anker (<em>en gammel rød bil → Den · mange penge → Pengene</em>) og giver projektøren til én ny oplysning til sidst.',
        badNote: '<strong>Tabt stafet:</strong> I sætning 2 ender noget allerede kendt i projektøren i ubestemt form, og i sætning 3 skifter teksten pludselig emne.'
    },
    {
        title: 'Historie 2: Den varme jakke',
        good: [
            { label: 'Sætning 1', sBefore: 'Sara fandt i byen ', focus: 'en varm vinterjakke', sAfter: '.', anchor: null },
            { label: 'Sætning 2', anchor: 'Den', sMid: ' købte hun ', focus: 'på tilbud', sAfter: '.' },
            { label: 'Sætning 3', anchor: 'Derfor', sMid: ' havde hun også råd til ', focus: 'et par nye støvler', sAfter: '.' }
        ],
        bad: [
            { label: 'Sætning 1', sBefore: 'Sara fandt i byen ', focus: 'en varm vinterjakke', sAfter: '.', broken: false },
            { label: 'Sætning 2', sBefore: 'På tilbud købte hun ', brokenWord: 'en varm vinterjakke', sAfter: '.', broken: true, reason: 'Falsk nyhed! Vi kender allerede jakken — den bør gribes med «Den» i starten.' },
            { label: 'Sætning 3', brokenWord: 'Vejret i Spanien', sAfter: ' er ofte meget varmt.', broken: true, reason: 'Tabt stafet! Læseren venter på Sara og jakken, ikke vejret i Spanien.' }
        ],
        goodNote: '<strong>Grebet stafet:</strong> <em>en varm vinterjakke → Den → på tilbud → Derfor… nye støvler</em>. Læseren glider ubesværet igennem.',
        badNote: '<strong>Tabt stafet:</strong> Projektøren lyser på en allerede kendt jakke, og derefter taber sætning 3 tråden helt.'
    }
];

const BIKE_PARTS = {
    skaerme: {
        label: 'Skærmene',
        tag: 'Helhed → Del',
        isBad: false,
        sentenceHtml: `<span class="if-hl-known">Skærmene</span> er <span class="if-hl-focus">helt sorte</span>.`,
        box: { x: 54, y: 92, w: 102, h: 48, dotX: 105, dotY: 106 },
        caption: 'KAMERA: ZOOMER IND PÅ SKÆRMENE',
        note: 'Vi har ikke nævnt skærmene før, men en cykel har skærme. Derfor kan <em>Skærmene</em> stå trygt i indgangen, mens nyheden <em>helt sorte</em> får projektøren.'
    },
    styret: {
        label: 'Styret',
        tag: 'Helhed → Del',
        isBad: false,
        sentenceHtml: `<span class="if-hl-known">Styret</span> sidder <span class="if-hl-focus">dejligt højt</span>.`,
        box: { x: 224, y: 24, w: 68, h: 48, dotX: 258, dotY: 46 },
        caption: 'KAMERA: ZOOMER IND PÅ STYRET',
        note: 'Endnu en del af cyklen. Kameraet drejer naturligt op til styret i indgangen, og nyheden lander til sidst.'
    },
    farven: {
        label: 'Farven',
        tag: 'Helhed → Egenskab',
        isBad: false,
        sentenceHtml: `<span class="if-hl-known">Farven</span> er <span class="if-hl-focus">mørkeblå</span>.`,
        box: { x: 136, y: 66, w: 138, h: 74, dotX: 205, dotY: 102 },
        caption: 'KAMERA: ZOOMER IND PÅ FARVEN',
        note: 'Alle cykler har en farve. Læseren forstår straks forbindelsen fra «en ny cykel» til «Farven».'
    },
    den: {
        label: 'Hele cyklen (Den)',
        tag: 'Direkte stafet',
        isBad: false,
        sentenceHtml: `<span class="if-hl-known">Den</span> bruger han <span class="if-hl-focus">hver morgen på arbejde</span>.`,
        box: { x: 58, y: 30, w: 294, h: 148, dotX: 205, dotY: 105 },
        caption: 'KAMERA: HOLDER FAST I HELE CYKLEN',
        note: 'Det lille ord <em>Den</em> peger direkte tilbage på cyklen og giver plads til den nye oplysning til sidst.'
    },
    brud: {
        label: 'Dårligt spring',
        tag: 'Tabt motiv',
        isBad: true,
        sentenceHtml: `<span class="if-hl-bad">Bageren på hjørnet</span> åbner <span class="if-hl-bad">klokken seks</span>.`,
        box: { x: 348, y: 16, w: 58, h: 46, dotX: 377, dotY: 39 },
        caption: 'KAMERA: TABER CYKLEN AF SYNE',
        note: 'En bager er ikke en del af cyklen. Uden en bro (fx «På cyklen kører han hen til bageren») føles sætningen som et pludseligt emnespring.'
    }
};

const PERSPECTIVE_CARDS = [
    {
        id: 1,
        indexLabel: '01 · HJÆLPEVERBUM (HAR / ER)',
        title: 'Film eller øjebliksbillede?',
        sansningSub: 'har_er',
        sansningLabel: 'Udforsk Har / Er i Grammatik-sansning',
        aLabel: 'HAR kørt',
        bLabel: 'ER kørt',
        aText: '<strong>Film-billedet (Proces):</strong> Med <em>har</em> ser vi aktiviteten i gang — energien og strækningen («Bilen <strong>har kørt</strong> 200.000 km»).',
        bText: '<strong>Foto-billedet (Resultat):</strong> Med <em>er</em> ser vi resultatet og forandringen — bilen er væk nu («Farvel, bilen <strong>er kørt</strong>»).',
        aSvg: `<svg viewBox="0 0 220 84" class="if-pic-svg" aria-hidden="true">
            <rect x="8" y="12" width="204" height="54" rx="6" fill="#101419" stroke="rgba(203,213,225,0.2)"/>
            <line x1="8" y1="22" x2="212" y2="22" stroke="rgba(203,213,225,0.16)" stroke-width="1"/>
            <line x1="8" y1="56" x2="212" y2="56" stroke="rgba(203,213,225,0.16)" stroke-width="1"/>
            <path d="M 32 39 L 154 39" stroke="#7ec4ce" stroke-width="3" stroke-dasharray="6 4"/>
            <polygon points="168,39 152,31 152,47" fill="#7ec4ce"/>
            <circle cx="46" cy="39" r="9" fill="#d9a54c" stroke="#101419" stroke-width="2"/>
            <text x="110" y="79" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-weight="600" letter-spacing="0.06em">FILM · BEVÆGELSE OVER TID</text>
        </svg>`,
        bSvg: `<svg viewBox="0 0 220 84" class="if-pic-svg" aria-hidden="true">
            <rect x="44" y="10" width="132" height="54" rx="6" fill="#101419" stroke="rgba(203,213,225,0.24)"/>
            <rect x="52" y="18" width="116" height="38" rx="4" fill="rgba(217,165,76,0.14)" stroke="#d9a54c" stroke-width="1.5"/>
            <circle cx="110" cy="37" r="12" fill="none" stroke="#e2e8f0" stroke-width="2"/>
            <line x1="94" y1="37" x2="126" y2="37" stroke="#e2e8f0" stroke-width="1.5"/>
            <circle cx="156" cy="24" r="2.5" fill="#d9a54c"/>
            <text x="110" y="79" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-weight="600" letter-spacing="0.06em">FOTO · NY TILSTAND (VÆK NU)</text>
        </svg>`
    },
    {
        id: 2,
        indexLabel: '02 · PRÆPOSITION & AFGRÆNSNING',
        title: 'Alt-eller-intet eller smagsprøve?',
        sansningSub: 'aspekt_maade',
        sansningLabel: 'Udforsk Afgrænsning i Grammatik-sansning',
        aLabel: 'Drak glasset',
        bLabel: 'Drak af glasset',
        aText: '<strong>Alt-eller-intet:</strong> Uden <em>af</em> er hele handlingen 100 % færdig — glasset er tømt til sidste dråbe.',
        bText: '<strong>Smagsprøve:</strong> Med <em>af</em> zoomer vi kun ind på en del — han tog en tår, men der er stadig noget tilbage.',
        aSvg: `<svg viewBox="0 0 220 84" class="if-pic-svg" aria-hidden="true">
            <polygon points="88,12 132,12 124,60 96,60" fill="#101419" stroke="#e2e8f0" stroke-width="2.2"/>
            <line x1="95" y1="53" x2="125" y2="53" stroke="#d96b6b" stroke-width="2" stroke-dasharray="3 2"/>
            <path d="M 148 24 L 166 24 M 157 16 L 157 54" stroke="#5eead4" stroke-width="2"/>
            <text x="110" y="79" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-weight="600" letter-spacing="0.06em">HELT TØMT · 100 % FÆRDIG</text>
        </svg>`,
        bSvg: `<svg viewBox="0 0 220 84" class="if-pic-svg" aria-hidden="true">
            <polygon points="88,12 132,12 124,60 96,60" fill="#101419" stroke="#e2e8f0" stroke-width="2.2"/>
            <polygon points="93,36 127,36 123,58 97,58" fill="rgba(43,110,120,0.45)" stroke="#7ec4ce" stroke-width="1.5"/>
            <path d="M 144 36 L 176 36" stroke="#7ec4ce" stroke-width="2" stroke-dasharray="4 3"/>
            <text x="110" y="79" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-weight="600" letter-spacing="0.06em">EN DEL AF DET · IKKE TOMT</text>
        </svg>`
    },
    {
        id: 3,
        indexLabel: '03 · NÆRHED VS. HØFLIG AFSTAND',
        title: 'Nær kontakt eller høflig buffer?',
        sansningSub: 'hypotese_datid',
        sansningLabel: 'Udforsk Høflig datid i Grammatik-sansning',
        aLabel: 'Hvad vil du have?',
        bLabel: 'Var der andet?',
        aText: '<strong>Gribekroppen (Nutid · tæt på):</strong> Direkte kontakt her-og-nu uden filter — naturligt med venner og familie.',
        bText: '<strong>Kikkertkroppen (Datid · høflig afstand):</strong> På dansk skaber datid («Var der andet?») en blød, høflig buffer i butikker og på café — selv om vi taler om nu.',
        aSvg: `<svg viewBox="0 0 220 84" class="if-pic-svg" aria-hidden="true">
            <circle cx="90" cy="36" r="20" fill="rgba(217,165,76,0.18)" stroke="#d9a54c" stroke-width="2"/>
            <circle cx="130" cy="36" r="20" fill="rgba(43,110,120,0.28)" stroke="#7ec4ce" stroke-width="2"/>
            <circle cx="110" cy="36" r="4" fill="#f8fafc"/>
            <text x="110" y="79" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-weight="600" letter-spacing="0.06em">HER-OG-NU · DIREKTE KONTAKT</text>
        </svg>`,
        bSvg: `<svg viewBox="0 0 220 84" class="if-pic-svg" aria-hidden="true">
            <circle cx="48" cy="36" r="15" fill="#1a212b" stroke="#94a3b8" stroke-width="2"/>
            <circle cx="172" cy="36" r="15" fill="rgba(43,110,120,0.28)" stroke="#7ec4ce" stroke-width="2"/>
            <line x1="68" y1="36" x2="152" y2="36" stroke="#d9a54c" stroke-width="2" stroke-dasharray="4 4"/>
            <text x="110" y="79" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-weight="600" letter-spacing="0.06em">HØFLIG AFSTAND · BLØD BUFFER</text>
        </svg>`
    }
];

const WORKSHOP_QUESTIONS = [
    {
        id: 'q1',
        chip: 'Øvelse 1 · Falsk nyhed',
        prompt: 'Sætning 1: «Mads købte <strong>en rød bil</strong> i går.» — Hvilken sætning 2 har det bedste flow?',
        options: [
            { text: 'Han betalte mange penge for en rød bil.', correct: false, why: 'Her står «en rød bil» igen til sidst i ubestemt form, så projektøren lyser på noget, vi allerede ved.' },
            { text: 'Den var meget dyr.', correct: true, why: 'Rigtigt! «Den» griber bilen i indgangen, og nyheden («meget dyr») lander rent under projektøren til sidst.' },
            { text: 'Meget dyr var en rød bil.', correct: false, why: 'Her står «en rød bil» stadig i ubestemt form — brug i stedet «Den» om bilen fra sætning 1.' }
        ]
    },
    {
        id: 'q2',
        chip: 'Øvelse 2 · Helhed til del',
        prompt: 'Sætning 1: «Vi bor i <strong>et lille hus</strong> ved vandet.» — Hvilken fortsættelse bruger et godt kamera-zoom?',
        options: [
            { text: 'Haven er stor og grøn.', correct: true, why: 'Flot! Et hus har ofte en have, så læseren forstår straks forbindelsen — og «stor og grøn» får projektøren.' },
            { text: 'Toget til Aarhus kører klokken otte.', correct: false, why: 'Det er et pludseligt spring væk fra huset uden overgang.' },
            { text: 'En stor have ligger ved et lille hus.', correct: false, why: 'Her ender «et lille hus» igen til sidst i ubestemt form, selv om vi allerede kender huset.' }
        ]
    },
    {
        id: 'q3',
        chip: 'Øvelse 3 · Nyheden til sidst',
        prompt: 'Sætning 1: «Bussen til skolen kører <strong>hvert kvarter</strong>.» — Hvad er bedst, hvis nyheden er, at den kommer til tiden?',
        options: [
            { text: 'Til tiden kommer en bus hvert kvarter.', correct: false, why: 'Vi ved allerede, at den kører hvert kvarter — det bør ikke stå til sidst som nyhed.' },
            { text: 'Den kommer heldigvis altid til tiden.', correct: true, why: 'Præcis! «Den» griber bussen i indgangen, og nyheden («altid til tiden») står under projektøren til sidst.' },
            { text: 'Bussen kører hvert kvarter om morgenen.', correct: false, why: 'Her gentages «hvert kvarter» uden at give plads til den nye pointe.' }
        ]
    },
    {
        id: 'q4',
        chip: 'Øvelse 4 · Nyt afsnit',
        prompt: 'Du starter et nyt afsnit efter at have skrevet om <strong>en ny kaffemaskine</strong>. Hvilken åbning holder bedst fast i tråden?',
        options: [
            { text: 'Kaffe vokser i varme lande langt fra Danmark.', correct: false, why: 'Stort emnespring — læseren taber forbindelsen til din kaffemaskine.' },
            { text: 'Kaffemaskinen bruger jeg hver morgen.', correct: true, why: 'Stærkt! Bestemt form («Kaffemaskinen») i indgangen af det nye afsnit samler tråden op med det samme.' },
            { text: 'Hver morgen bruger jeg en kaffemaskine.', correct: false, why: '«en kaffemaskine» i ubestemt form til sidst lyder som en ny maskine.' }
        ]
    }
];

const BUILDER_CHUNKS = [
    { id: 'c1', text: 'Den' },
    { id: 'c2', text: 'bruger hun' },
    { id: 'c3', text: 'i skolen hver dag.' }
];

const DOCTOR_CASES = [
    {
        title: 'Patient 1 · Falsk nyhed til sidst',
        segments: [
            { id: 0, text: 'Ali har købt en ny cykel.', isBug: false },
            { id: 1, text: 'Han cykler på arbejde på en ny cykel.', isBug: true }
        ],
        diagnoses: [
            { id: 'd1', text: 'Det kendte («en ny cykel») gentages i ubestemt form til sidst', correct: true },
            { id: 'd2', text: 'Sætning 1 mangler et verbum', correct: false },
            { id: 'd3', text: 'Sætning 2 er for kort', correct: false }
        ],
        fixedHtml: `Ali har købt <span class="if-hl-focus">en ny cykel</span>. <span class="if-hl-known">Den</span> cykler han på arbejde på <span class="if-hl-focus">hver morgen</span>.`,
        explain: 'Når «en ny cykel» allerede er nævnt i sætning 1, må den ikke stå i ubestemt form til sidst i sætning 2. Grib den i stedet med «Den» forrest!'
    },
    {
        title: 'Patient 2 · Tabt stafet (emnespring)',
        segments: [
            { id: 0, text: 'Lina lavede varm tomatsuppe til aftensmad.', isBug: false },
            { id: 1, text: 'Supermarkedet på hjørnet lukker klokken ti.', isBug: true }
        ],
        diagnoses: [
            { id: 'd1', text: 'Emnespring: Sætning 2 griber ikke tråden fra suppen', correct: true },
            { id: 'd2', text: 'Klokkeslæt må ikke stå til sidst', correct: false },
            { id: 'd3', text: 'Lina skal stå i begge sætninger', correct: false }
        ],
        fixedHtml: `Lina lavede <span class="if-hl-focus">varm tomatsuppe</span> til aftensmad. <span class="if-hl-known">Den</span> smagte rigtig godt med <span class="if-hl-focus">frisk brød</span>.`,
        explain: 'Sætning 1 stillede projektøren på «varm tomatsuppe». Sætning 2 bør gribe suppen med «Den», før du evt. skifter emne.'
    },
    {
        title: 'Patient 3 · Gentaget kendt i projektøren',
        segments: [
            { id: 0, text: 'Billetten til toget koster 50 kroner.', isBug: false },
            { id: 1, text: 'Hver morgen køber han på telefonen en billet til toget.', isBug: true }
        ],
        diagnoses: [
            { id: 'd1', text: 'Billetten er allerede kendt, men står sidst som falsk nyhed', correct: true },
            { id: 'd2', text: 'Man må ikke starte med «Hver morgen»', correct: false },
            { id: 'd3', text: 'Prisen skal stå i sætning 2 også', correct: false }
        ],
        fixedHtml: `<span class="if-hl-known">Billetten til toget</span> koster <span class="if-hl-focus">50 kroner</span>. <span class="if-hl-known">Den</span> køber han hver morgen <span class="if-hl-focus">på sin telefon</span>.`,
        explain: 'Grib «Den» (billetten) i indgangen af sætning 2, så den ægte nyhed — «på sin telefon» — lander rent i projektøren til sidst.'
    }
];

const CHECKLIST_ITEMS = [
    { id: 'chk1', title: '1. Start (Indgangen)', desc: 'Begynder sætningen med noget kendt fra før — fx «den», «det» eller en del af helheden?' },
    { id: 'chk2', title: '2. Plads 2 (Verbet)', desc: 'Står det første verbum fast på plads 2, også når tid eller sted står forrest?' },
    { id: 'chk3', title: '3. Slutning (Projektøren)', desc: 'Ligger den vigtigste nye oplysning helt til sidst før punktummet?' },
    { id: 'chk4', title: '4. Nyt afsnit', desc: 'Samler første sætning i det nye afsnit tråden op i bestemt form eller med et pegeord?' }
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

export function renderInformationsflowWorkshop(container, options = {}) {
    const { navigateFn, onOpenWriteTab } = options;
    container.innerHTML = '';

    if (!document.getElementById('if-workshop-styles')) {
        const style = document.createElement('style');
        style.id = 'if-workshop-styles';
        style.textContent = `
            .if-root {
                max-width: 920px;
                margin: 0 auto;
                display: flex;
                flex-direction: column;
                gap: 1.5rem;
                color: #e2e8f0;
                font-family: 'Outfit', system-ui, -apple-system, sans-serif;
            }
            .if-card {
                background: #151a21;
                border: 1px solid rgba(203, 213, 225, 0.13);
                border-radius: 16px;
                padding: 1.45rem 1.6rem;
            }
            .if-kicker {
                font-size: 0.72rem;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.07em;
                color: #7ec4ce;
                margin-bottom: 0.3rem;
            }
            .if-h2 {
                margin: 0 0 0.5rem;
                font-size: 1.38rem;
                font-weight: 700;
                color: #f8fafc;
                line-height: 1.22;
            }
            .if-p {
                margin: 0;
                font-size: 0.96rem;
                color: #cbd5e1;
                line-height: 1.6;
                max-width: 68ch;
            }
            .if-jump-nav {
                display: flex;
                flex-wrap: wrap;
                gap: 0.45rem;
                margin-top: 1rem;
            }
            .if-pill-btn {
                display: inline-flex;
                align-items: center;
                gap: 0.4rem;
                background: #1a212b;
                color: #94a3b8;
                border: 1px solid rgba(203, 213, 225, 0.14);
                border-radius: 999px;
                padding: 0.42rem 0.9rem;
                font-size: 0.82rem;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.16s ease;
            }
            .if-pill-btn:hover {
                color: #f8fafc;
                border-color: rgba(203, 213, 225, 0.32);
            }
            .if-pill-btn.active {
                background: #e2e8f0;
                color: #0f172a;
                border-color: #e2e8f0;
            }
            .if-primary-btn {
                display: inline-flex;
                align-items: center;
                gap: 0.45rem;
                background: #2b6e78;
                color: #f8fafc;
                border: 1px solid #3d8b96;
                border-radius: 10px;
                padding: 0.55rem 1.05rem;
                font-size: 0.88rem;
                font-weight: 700;
                cursor: pointer;
                transition: background 0.16s ease;
            }
            .if-primary-btn:hover { background: #35838f; }
            .if-primary-btn:disabled { opacity: 0.45; cursor: not-allowed; }
            .if-btn-row {
                display: flex;
                flex-wrap: wrap;
                gap: 0.5rem;
                align-items: center;
            }
            /* Semantic highlights */
            .if-hl-known {
                background: rgba(43, 110, 120, 0.28);
                border: 1px solid #4c9ba6;
                color: #e0f7fa;
                padding: 0.08rem 0.45rem;
                border-radius: 6px;
                font-weight: 700;
                display: inline-block;
            }
            .if-hl-focus {
                background: rgba(217, 165, 76, 0.2);
                border: 1px solid #d9a54c;
                color: #fef3c7;
                padding: 0.08rem 0.45rem;
                border-radius: 6px;
                font-weight: 700;
                display: inline-block;
            }
            .if-hl-bad {
                background: rgba(217, 107, 107, 0.18);
                border: 1px solid #d96b6b;
                color: #fecaca;
                padding: 0.08rem 0.45rem;
                border-radius: 6px;
                font-weight: 700;
                display: inline-block;
            }
            .if-note {
                margin-top: 1rem;
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.12);
                border-left: 3px solid #2b6e78;
                border-radius: 10px;
                padding: 0.85rem 1rem;
                font-size: 0.9rem;
                color: #cbd5e1;
                line-height: 1.55;
            }
            .if-note.is-bad {
                border-left-color: #d96b6b;
                background: rgba(217, 107, 107, 0.07);
            }
            .if-note.is-ok {
                border-left-color: #4c9ba6;
                background: rgba(43, 110, 120, 0.12);
            }
            /* Spotlight Stage SVG */
            .if-stage-wrap {
                margin-top: 1rem;
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.13);
                border-radius: 14px;
                padding: 0.9rem 1rem 1.05rem;
            }
            .if-shelf-grid {
                display: grid;
                grid-template-columns: repeat(4, minmax(0, 1fr));
                gap: 0.65rem;
                margin-top: 0.35rem;
            }
            @media (max-width: 720px) {
                .if-shelf-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
            }
            .if-slot {
                background: #151a21;
                border: 1px solid rgba(203, 213, 225, 0.14);
                border-radius: 12px;
                padding: 0.75rem 0.8rem;
                display: flex;
                flex-direction: column;
                gap: 0.35rem;
                transition: border-color 0.22s ease, background 0.22s ease;
            }
            .if-slot.is-anchor {
                border-color: #4c9ba6;
                background: rgba(43, 110, 120, 0.16);
            }
            .if-slot.is-spotlight {
                border-color: #d9a54c;
                background: rgba(217, 165, 76, 0.14);
            }
            .if-slot-num {
                font-size: 0.68rem;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.05em;
                color: #94a3b8;
            }
            .if-slot-word {
                font-size: 1.04rem;
                font-weight: 700;
                color: #f8fafc;
            }
            .if-slot-word.is-empty {
                font-weight: 400;
                font-style: italic;
                color: #64748b;
                font-size: 0.88rem;
            }
            .if-slot-role {
                font-size: 0.76rem;
                color: #94a3b8;
            }
            /* Relay rows */
            .if-relay-list {
                display: flex;
                flex-direction: column;
                gap: 0.65rem;
                margin-top: 1rem;
            }
            .if-relay-row {
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.13);
                border-radius: 12px;
                padding: 0.85rem 1rem;
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                gap: 0.65rem;
            }
            .if-relay-row.is-broken {
                border-color: rgba(217, 107, 107, 0.5);
                background: rgba(217, 107, 107, 0.07);
            }
            .if-relay-tag {
                font-size: 0.7rem;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.05em;
                color: #94a3b8;
                min-width: 72px;
            }
            .if-relay-link {
                padding-left: 1.1rem;
                font-size: 0.84rem;
                color: #7ec4ce;
                display: flex;
                align-items: center;
                gap: 0.45rem;
            }
            .if-relay-link.is-bad { color: #f87171; }
            /* Bike layout */
            .if-bike-grid {
                display: grid;
                grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
                gap: 1.1rem;
                align-items: center;
                margin-top: 1rem;
            }
            @media (max-width: 720px) {
                .if-bike-grid { grid-template-columns: 1fr; }
            }
            .if-bike-svg-box {
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.13);
                border-radius: 14px;
                padding: 0.75rem;
            }
            .if-bike-part { cursor: pointer; transition: opacity 0.18s ease; }
            .if-bike-part:hover { opacity: 0.85; }
            /* Perspective 3-card grid */
            .if-pic-grid {
                display: grid;
                grid-template-columns: repeat(3, minmax(0, 1fr));
                gap: 0.9rem;
                margin-top: 1rem;
            }
            @media (max-width: 820px) {
                .if-pic-grid { grid-template-columns: 1fr; }
            }
            .if-pic-card {
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.13);
                border-radius: 14px;
                padding: 1rem 1.05rem;
                display: flex;
                flex-direction: column;
                gap: 0.75rem;
            }
            .if-pic-svg-wrap {
                background: #151a21;
                border: 1px solid rgba(203, 213, 225, 0.1);
                border-radius: 10px;
                padding: 0.55rem;
            }
            .if-pic-svg { width: 100%; height: auto; display: block; }
            .if-sansning-link {
                margin-top: auto;
                display: inline-flex;
                align-items: center;
                justify-content: space-between;
                gap: 0.4rem;
                background: rgba(43, 110, 120, 0.18);
                border: 1px solid rgba(126, 196, 206, 0.3);
                color: #7ec4ce;
                border-radius: 9px;
                padding: 0.48rem 0.75rem;
                font-size: 0.78rem;
                font-weight: 700;
                cursor: pointer;
                text-align: left;
                transition: background 0.15s ease;
            }
            .if-sansning-link:hover {
                background: rgba(43, 110, 120, 0.34);
                color: #f8fafc;
            }
            /* Options & Exercises */
            .if-option-list {
                display: flex;
                flex-direction: column;
                gap: 0.5rem;
                margin-top: 0.7rem;
            }
            .if-opt-btn {
                width: 100%;
                text-align: left;
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 0.75rem;
                background: #101419;
                color: #e2e8f0;
                border: 1px solid rgba(203, 213, 225, 0.16);
                border-radius: 10px;
                padding: 0.72rem 0.95rem;
                font-size: 0.93rem;
                cursor: pointer;
                transition: border-color 0.15s ease, background 0.15s ease;
            }
            .if-opt-btn:hover { border-color: rgba(203, 213, 225, 0.38); background: #1a212b; }
            .if-opt-btn.is-correct {
                background: rgba(43, 110, 120, 0.24);
                border-color: #4c9ba6;
                color: #f8fafc;
                font-weight: 600;
            }
            .if-opt-btn.is-wrong {
                background: rgba(217, 107, 107, 0.14);
                border-color: #d96b6b;
                color: #fecaca;
            }
            .if-builder-slots {
                display: grid;
                grid-template-columns: repeat(3, minmax(0, 1fr));
                gap: 0.6rem;
                margin: 0.85rem 0;
            }
            @media (max-width: 640px) {
                .if-builder-slots { grid-template-columns: 1fr; }
            }
            .if-builder-drop {
                background: #101419;
                border: 1.5px dashed rgba(203, 213, 225, 0.25);
                border-radius: 11px;
                padding: 0.75rem 0.85rem;
                min-height: 74px;
                text-align: left;
                color: #cbd5e1;
                cursor: pointer;
                display: flex;
                flex-direction: column;
                justify-content: center;
                gap: 0.25rem;
            }
            .if-builder-drop.is-filled {
                border-style: solid;
                border-color: #4c9ba6;
                background: rgba(43, 110, 120, 0.16);
                color: #f8fafc;
            }
            /* Doctor */
            .if-doc-passage {
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.15);
                border-radius: 12px;
                padding: 1rem 1.15rem;
                font-size: 1.08rem;
                line-height: 1.75;
                margin: 0.85rem 0;
            }
            .if-doc-seg {
                background: transparent;
                border: none;
                border-bottom: 1.5px dashed rgba(203, 213, 225, 0.35);
                color: #f8fafc;
                font: inherit;
                padding: 0.1rem 0.3rem;
                border-radius: 6px;
                cursor: pointer;
                text-align: left;
            }
            .if-doc-seg:hover { background: rgba(217, 165, 76, 0.15); }
            .if-doc-seg.is-selected {
                background: rgba(217, 165, 76, 0.24);
                border-bottom-color: #d9a54c;
            }
            .if-doc-seg.is-fixed {
                background: rgba(43, 110, 120, 0.28);
                border-bottom-color: #4c9ba6;
            }
            /* Checklist */
            .if-check-grid {
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 0.7rem;
                margin-top: 0.9rem;
            }
            @media (max-width: 640px) {
                .if-check-grid { grid-template-columns: 1fr; }
            }
            .if-check-item {
                display: flex;
                align-items: flex-start;
                gap: 0.75rem;
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.14);
                border-radius: 12px;
                padding: 0.85rem 0.95rem;
                text-align: left;
                color: #e2e8f0;
                cursor: pointer;
            }
            .if-check-item.is-checked {
                border-color: #4c9ba6;
                background: rgba(43, 110, 120, 0.18);
            }
            .if-check-box {
                width: 22px;
                height: 22px;
                border-radius: 6px;
                border: 1.5px solid rgba(203, 213, 225, 0.35);
                display: inline-flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
                margin-top: 2px;
                color: #f8fafc;
            }
            .if-check-item.is-checked .if-check-box {
                background: #2b6e78;
                border-color: #4c9ba6;
            }
            .if-progress-track {
                height: 8px;
                border-radius: 999px;
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.14);
                overflow: hidden;
                margin-top: 0.55rem;
            }
            .if-progress-fill {
                height: 100%;
                background: #2b6e78;
                transition: width 0.25s ease;
            }
        `;
        document.head.appendChild(style);
    }

    const saved = loadState();
    const state = {
        shelfIdx: saved.shelfIdx ?? 0,
        relayStoryIdx: saved.relayStoryIdx ?? 0,
        relayGood: saved.relayGood ?? true,
        bikePart: saved.bikePart || 'skaerme',
        picModes: saved.picModes || { 1: 'a', 2: 'a', 3: 'a' },
        quizAnswers: saved.quizAnswers || {},
        builderPlaced: saved.builderPlaced || [null, null, null],
        builderChecked: Boolean(saved.builderChecked),
        builderCorrect: Boolean(saved.builderCorrect),
        doctorIdx: saved.doctorIdx ?? 0,
        doctorSeg: saved.doctorSeg || {},
        doctorStatus: saved.doctorStatus || {},
        checklist: saved.checklist || {}
    };

    function persist() {
        saveState(state);
    }

    function render() {
        container.innerHTML = '';
        const root = document.createElement('div');
        root.className = 'if-root';

        // --- HERO INTRO ---
        const hero = document.createElement('section');
        hero.className = 'if-card';
        hero.innerHTML = `
            <div class="if-kicker">Informationsflow · A1–A2 værksted</div>
            <h2 class="if-h2">Stafetten og projektøren i danske sætninger</h2>
            <p class="if-p">
                En god dansk sætning har en enkel rytme fra venstre mod højre: Giv det <span class="if-hl-known">kendte</span> først som et roligt anker, og lad <span class="if-hl-focus">projektøren</span> lyse på nyheden helt til sidst.
            </p>
            <div class="if-jump-nav">
                <button type="button" class="if-pill-btn" data-jump="if-sec-1">01 · Sætningens 4 pladser</button>
                <button type="button" class="if-pill-btn" data-jump="if-sec-2">02 · Stafetten</button>
                <button type="button" class="if-pill-btn" data-jump="if-sec-3">03 · Cykel-kameraet</button>
                <button type="button" class="if-pill-btn" data-jump="if-sec-4">04 · Kognitive perspektivvalg</button>
                <button type="button" class="if-pill-btn" data-jump="if-sec-5">05 · Redaktørens værksted</button>
                <button type="button" class="if-pill-btn" data-jump="if-sec-6">06 · Tekst-doktoren</button>
                <button type="button" class="if-pill-btn" data-jump="if-sec-7">07 · Tjekliste</button>
            </div>
        `;
        hero.querySelectorAll('[data-jump]').forEach((btn) => {
            btn.onclick = () => {
                const target = root.querySelector('#' + btn.dataset.jump);
                if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            };
        });
        root.appendChild(hero);

        // --- DEL 01: SÆTNINGENS 4 PLADSER + PROJEKTØR-SVG ---
        root.appendChild(buildSection1Shelf());

        // --- DEL 02: STAFETTEN ---
        root.appendChild(buildSection2Relay());

        // --- DEL 03: CYKEL-KAMERAET ---
        root.appendChild(buildSection3Bike());

        // --- DEL 04: KOGNITIVE PERSPEKTIVVALG (med links til Grammatik – min sansning af verden) ---
        root.appendChild(buildSection4Perspectives());

        // --- DEL 05: REDAKTØRENS VÆRKSTED ---
        root.appendChild(buildSection5Workshop());

        // --- DEL 06: TEKST-DOKTOREN ---
        root.appendChild(buildSection6Doctor());

        // --- DEL 07: TJEKLISTE ---
        root.appendChild(buildSection7Checklist());

        container.appendChild(root);
    }

    // -------------------------------------------------------------------------
    // 01. SÆTNINGENS 4 PLADSER + DYNAMISK PROJEKTØR-SVG
    // -------------------------------------------------------------------------
    function buildSection1Shelf() {
        const sec = document.createElement('section');
        sec.className = 'if-card';
        sec.id = 'if-sec-1';
        const preset = SHELF_PRESETS[state.shelfIdx] || SHELF_PRESETS[0];

        // Beregn projektør- og anker-koordinater i SVG (4 kolonner i viewBox 0..800)
        const colCenters = [100, 300, 500, 700];
        const spotX = colCenters[preset.spotlightSlot];
        const anchorX = colCenters[preset.anchorSlot];

        sec.innerHTML = `
            <div class="if-kicker">01 · Sætningens scene &amp; projektør</div>
            <h2 class="if-h2">Fire faste pladser — klik og se projektøren flytte sig</h2>
            <p class="if-p">Verbet står altid på <strong>plads 2</strong>. Klik på de fire varianter og se, hvordan det kendte anker og den gyldne projektørkegle styrer læserens blik.</p>
        `;

        const btnRow = document.createElement('div');
        btnRow.className = 'if-btn-row';
        btnRow.style.marginTop = '0.9rem';
        SHELF_PRESETS.forEach((p, idx) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = `if-pill-btn ${state.shelfIdx === idx ? 'active' : ''}`;
            b.textContent = p.label;
            b.onclick = () => {
                state.shelfIdx = idx;
                persist();
                render();
            };
            btnRow.appendChild(b);
        });
        sec.appendChild(btnRow);

        const stage = document.createElement('div');
        stage.className = 'if-stage-wrap';
        stage.innerHTML = `
            <svg viewBox="0 0 800 96" width="100%" style="display:block;max-height:96px;" aria-hidden="true">
                <defs>
                    <linearGradient id="if-beam-grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#d9a54c" stop-opacity="0.52"/>
                        <stop offset="100%" stop-color="#d9a54c" stop-opacity="0.04"/>
                    </linearGradient>
                </defs>
                <!-- Projektørkegle ned på fokusfeltet -->
                <polygon points="${spotX - 14},22 ${spotX + 14},22 ${spotX + 92},94 ${spotX - 92},94" fill="url(#if-beam-grad)"/>
                <!-- Projektør-lampe -->
                <rect x="${spotX - 18}" y="8" width="36" height="14" rx="4" fill="#1a212b" stroke="#d9a54c" stroke-width="2"/>
                <circle cx="${spotX}" cy="22" r="4" fill="#d9a54c"/>
                <text x="${spotX}" y="44" text-anchor="middle" fill="#fef3c7" font-size="11" font-weight="700" letter-spacing="0.06em">PROJEKTØR · NYHED</text>
                <!-- Anker-markering over det kendte -->
                <circle cx="${anchorX}" cy="20" r="7" fill="rgba(43,110,120,0.4)" stroke="#7ec4ce" stroke-width="2"/>
                <line x1="${anchorX}" y1="28" x2="${anchorX}" y2="88" stroke="#7ec4ce" stroke-width="1.8" stroke-dasharray="4 3"/>
                <text x="${anchorX}" y="68" text-anchor="middle" fill="#7ec4ce" font-size="10.5" font-weight="700" letter-spacing="0.05em">KENDT ANKER</text>
            </svg>
            <div class="if-shelf-grid">
                <div class="if-slot ${preset.spotlightSlot === 0 ? 'is-spotlight' : (preset.anchorSlot === 0 ? 'is-anchor' : '')}">
                    <span class="if-slot-num">1 · Indgang</span>
                    <span class="if-slot-word">${preset.fundament}</span>
                    <span class="if-slot-role">Her begynder scenen</span>
                </div>
                <div class="if-slot">
                    <span class="if-slot-num">2 · Verbum (fast)</span>
                    <span class="if-slot-word">${preset.verbum}</span>
                    <span class="if-slot-role">Altid på plads 2</span>
                </div>
                <div class="if-slot ${preset.anchorSlot === 2 ? 'is-anchor' : ''}">
                    <span class="if-slot-num">3 · Hvem (subjekt)</span>
                    <span class="if-slot-word ${preset.subjektEmpty ? 'is-empty' : ''}">${preset.subjekt}</span>
                    <span class="if-slot-role">Kendt grund i ro</span>
                </div>
                <div class="if-slot ${preset.spotlightSlot === 3 ? 'is-spotlight' : ''}">
                    <span class="if-slot-num">4 · Projektør (fokus)</span>
                    <span class="if-slot-word">${preset.fokus}</span>
                    <span class="if-slot-role">Her lander nyheden</span>
                </div>
            </div>
        `;
        sec.appendChild(stage);

        const note = document.createElement('div');
        note.className = 'if-note';
        note.innerHTML = preset.note;
        sec.appendChild(note);

        return sec;
    }

    // -------------------------------------------------------------------------
    // 02. STAFETTEN (FLYDENDE VS. TABT)
    // -------------------------------------------------------------------------
    function buildSection2Relay() {
        const sec = document.createElement('section');
        sec.className = 'if-card';
        sec.id = 'if-sec-2';
        const story = RELAY_STORIES[state.relayStoryIdx] || RELAY_STORIES[0];

        sec.innerHTML = `
            <div class="if-kicker">02 · Stafetten mellem sætninger</div>
            <h2 class="if-h2">Grib nyheden fra sætning 1 i starten af sætning 2</h2>
            <p class="if-p">Når projektøren i sætning 1 afleverer stafetten direkte til ankeret i sætning 2, flyder teksten. Skift mellem <strong>Grebet stafet</strong> og <strong>Tabt stafet</strong> for at mærke forskellen.</p>
        `;

        const controls = document.createElement('div');
        controls.className = 'if-btn-row';
        controls.style.justifyContent = 'space-between';
        controls.style.marginTop = '0.9rem';

        const leftBtns = document.createElement('div');
        leftBtns.className = 'if-btn-row';
        RELAY_STORIES.forEach((st, idx) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = `if-pill-btn ${state.relayStoryIdx === idx ? 'active' : ''}`;
            b.textContent = st.title;
            b.onclick = () => { state.relayStoryIdx = idx; persist(); render(); };
            leftBtns.appendChild(b);
        });

        const rightBtns = document.createElement('div');
        rightBtns.className = 'if-btn-row';
        const goodBtn = document.createElement('button');
        goodBtn.type = 'button';
        goodBtn.className = state.relayGood ? 'if-primary-btn' : 'if-pill-btn';
        goodBtn.textContent = 'Grebet stafet';
        goodBtn.onclick = () => { state.relayGood = true; persist(); render(); };

        const badBtn = document.createElement('button');
        badBtn.type = 'button';
        badBtn.className = !state.relayGood ? 'if-pill-btn active' : 'if-pill-btn';
        badBtn.textContent = 'Tabt stafet';
        badBtn.onclick = () => { state.relayGood = false; persist(); render(); };

        rightBtns.appendChild(goodBtn);
        rightBtns.appendChild(badBtn);
        controls.appendChild(leftBtns);
        controls.appendChild(rightBtns);
        sec.appendChild(controls);

        const list = document.createElement('div');
        list.className = 'if-relay-list';

        if (state.relayGood) {
            story.good.forEach((row, idx) => {
                const r = document.createElement('div');
                r.className = 'if-relay-row';
                const textHtml = row.anchor
                    ? `<span class="if-hl-known">${row.anchor}</span>${row.sMid}<span class="if-hl-focus">${row.focus}</span>${row.sAfter}`
                    : `${row.sBefore}<span class="if-hl-focus">${row.focus}</span>${row.sAfter}`;
                r.innerHTML = `<span class="if-relay-tag">${row.label}</span><div style="font-size:1.02rem;">${textHtml}</div>`;
                list.appendChild(r);
                if (idx < story.good.length - 1) {
                    const nextRow = story.good[idx + 1];
                    const link = document.createElement('div');
                    link.className = 'if-relay-link';
                    link.innerHTML = `${ICON_ARROW_RIGHT}<span>Projektøren afleverer <strong>«${row.focus}»</strong> → næste sætning griber med <strong>«${nextRow.anchor}»</strong></span>`;
                    list.appendChild(link);
                }
            });
        } else {
            story.bad.forEach((row) => {
                const r = document.createElement('div');
                r.className = `if-relay-row ${row.broken ? 'is-broken' : ''}`;
                const textHtml = row.broken
                    ? `${row.sBefore || ''}<span class="if-hl-bad">${row.brokenWord}</span>${row.sAfter || ''}`
                    : `${row.sBefore}<span class="if-hl-focus">${row.focus}</span>${row.sAfter}`;
                r.innerHTML = `<span class="if-relay-tag">${row.label}</span><div style="font-size:1.02rem;">${textHtml}</div>`;
                list.appendChild(r);
                if (row.reason) {
                    const link = document.createElement('div');
                    link.className = 'if-relay-link is-bad';
                    link.innerHTML = `<span>✕ ${row.reason}</span>`;
                    list.appendChild(link);
                }
            });
        }
        sec.appendChild(list);

        const note = document.createElement('div');
        note.className = `if-note ${state.relayGood ? 'is-ok' : 'is-bad'}`;
        note.innerHTML = state.relayGood ? story.goodNote : story.badNote;
        sec.appendChild(note);

        return sec;
    }

    // -------------------------------------------------------------------------
    // 03. CYKEL-KAMERAET (HELHED → DEL, KLIK DIREKTE I SVG)
    // -------------------------------------------------------------------------
    function buildSection3Bike() {
        const sec = document.createElement('section');
        sec.className = 'if-card';
        sec.id = 'if-sec-3';
        const part = BIKE_PARTS[state.bikePart] || BIKE_PARTS.skaerme;

        sec.innerHTML = `
            <div class="if-kicker">03 · Cykel-kameraet (Helhed → Del)</div>
            <h2 class="if-h2">Sætning 1: «Mads har købt <span class="if-hl-focus">en ny cykel</span>.»</h2>
            <p class="if-p">Du behøver ikke altid skrive «Den…». Klik direkte på en del af cyklen i tegningen (eller vælg «Hele cyklen» / «Dårligt spring» herunder).</p>
        `;

        const quickRow = document.createElement('div');
        quickRow.className = 'if-btn-row';
        quickRow.style.marginTop = '0.8rem';
        ['den', 'brud'].forEach((k) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = `if-pill-btn ${state.bikePart === k ? 'active' : ''}`;
            b.textContent = BIKE_PARTS[k].label;
            b.onclick = () => { state.bikePart = k; persist(); render(); };
            quickRow.appendChild(b);
        });
        sec.appendChild(quickRow);

        const grid = document.createElement('div');
        grid.className = 'if-bike-grid';

        const svgBox = document.createElement('div');
        svgBox.className = 'if-bike-svg-box';
        const boxStroke = part.isBad ? '#d96b6b' : '#d9a54c';
        svgBox.innerHTML = `
            <svg viewBox="0 0 420 215" width="100%" role="img" aria-label="Klikbar cykel: skærmene, styret, farven">
                <line x1="20" y1="194" x2="400" y2="194" stroke="rgba(203,213,225,0.18)" stroke-width="1.5"/>
                <circle cx="105" cy="142" r="44" fill="none" stroke="#94a3b8" stroke-width="3.5"/>
                <circle cx="105" cy="142" r="5" fill="#94a3b8"/>
                <circle cx="315" cy="142" r="44" fill="none" stroke="#94a3b8" stroke-width="3.5"/>
                <circle cx="315" cy="142" r="5" fill="#94a3b8"/>

                <!-- Stel / Farven (klikbar) -->
                <g class="if-bike-part" data-part="farven" opacity="${state.bikePart === 'farven' || state.bikePart === 'den' ? '1' : '0.42'}">
                    <polygon points="105,142 188,142 260,82 164,82" fill="none" stroke="#4c9ba6" stroke-width="7" stroke-linejoin="round"/>
                    <line x1="188" y1="142" x2="158" y2="58" stroke="#4c9ba6" stroke-width="6" stroke-linecap="round"/>
                    <line x1="260" y1="82" x2="315" y2="142" stroke="#4c9ba6" stroke-width="6" stroke-linecap="round"/>
                    <path d="M 140 56 Q 160 50 178 58" fill="none" stroke="#e2e8f0" stroke-width="6" stroke-linecap="round"/>
                    <text x="176" y="122" fill="#e2e8f0" font-size="11" font-weight="700" letter-spacing="0.05em">FARVEN</text>
                </g>

                <!-- Skærmene (klikbar) -->
                <g class="if-bike-part" data-part="skaerme" opacity="${state.bikePart === 'skaerme' || state.bikePart === 'den' ? '1' : '0.42'}">
                    <path d="M 56 122 A 52 52 0 0 1 150 112" fill="none" stroke="#d9a54c" stroke-width="9" stroke-linecap="round"/>
                    <path d="M 268 112 A 52 52 0 0 1 362 122" fill="none" stroke="#d9a54c" stroke-width="9" stroke-linecap="round"/>
                    <text x="58" y="84" fill="#fef3c7" font-size="11" font-weight="700" letter-spacing="0.05em">SKÆRMENE</text>
                </g>

                <!-- Styret (klikbar) -->
                <g class="if-bike-part" data-part="styret" opacity="${state.bikePart === 'styret' || state.bikePart === 'den' ? '1' : '0.42'}">
                    <line x1="260" y1="82" x2="248" y2="46" stroke="#e2e8f0" stroke-width="5.5" stroke-linecap="round"/>
                    <path d="M 232 46 L 266 42 Q 282 42 282 56" fill="none" stroke="#7ec4ce" stroke-width="8" stroke-linecap="round"/>
                    <text x="278" y="34" fill="#7ec4ce" font-size="11" font-weight="700" letter-spacing="0.05em">STYRET</text>
                </g>

                <!-- Bevægelig kameralinse-ramme -->
                <rect x="${part.box.x}" y="${part.box.y}" width="${part.box.w}" height="${part.box.h}" rx="6" fill="none" stroke="${boxStroke}" stroke-width="2" stroke-dasharray="6 4"/>
                <circle cx="${part.box.dotX}" cy="${part.box.dotY}" r="4.5" fill="${boxStroke}"/>
                <text x="14" y="20" fill="#94a3b8" font-size="10" font-weight="700" letter-spacing="0.06em">${part.caption}</text>
            </svg>
        `;
        svgBox.querySelectorAll('[data-part]').forEach((g) => {
            g.onclick = () => {
                state.bikePart = g.dataset.part;
                persist();
                render();
            };
        });

        const readout = document.createElement('div');
        readout.innerHTML = `
            <div class="if-kicker" style="color:${part.isBad ? '#f87171' : '#7ec4ce'};">${part.tag}</div>
            <div style="font-size:1.25rem;font-weight:700;color:#f8fafc;line-height:1.45;margin:0.35rem 0 0.7rem;">${part.sentenceHtml}</div>
            <div class="if-note ${part.isBad ? 'is-bad' : 'is-ok'}" style="margin-top:0;">${part.note}</div>
        `;

        grid.appendChild(svgBox);
        grid.appendChild(readout);
        sec.appendChild(grid);
        return sec;
    }

    // -------------------------------------------------------------------------
    // 04. KOGNITIVE PERSPEKTIVVALG (MED LINKS TIL GRAMMATIK – MIN SANSNING)
    // -------------------------------------------------------------------------
    function buildSection4Perspectives() {
        const sec = document.createElement('section');
        sec.className = 'if-card';
        sec.id = 'if-sec-4';
        sec.innerHTML = `
            <div class="if-kicker">04 · Kognitive perspektivvalg</div>
            <h2 class="if-h2">Sprogets små valg skifter mellem film, foto og afstand</h2>
            <p class="if-p">Ikke kun ordstillingen styrer billedet i læserens hoved — også valget af hjælpeverbum, præposition og tid skifter kameravinkel. Hvert kort linker direkte videre til <strong>Grammatik – min sansning af verden</strong>.</p>
        `;

        const grid = document.createElement('div');
        grid.className = 'if-pic-grid';

        PERSPECTIVE_CARDS.forEach((c) => {
            const mode = state.picModes[c.id] || 'a';
            const card = document.createElement('article');
            card.className = 'if-pic-card';
            card.innerHTML = `
                <div class="if-kicker" style="margin:0;">${c.indexLabel}</div>
                <strong style="font-size:1.02rem;color:#f8fafc;">${c.title}</strong>
                <div class="if-btn-row">
                    <button type="button" class="if-pill-btn ${mode === 'a' ? 'active' : ''}" data-m="a">${c.aLabel}</button>
                    <button type="button" class="if-pill-btn ${mode === 'b' ? 'active' : ''}" data-m="b">${c.bLabel}</button>
                </div>
                <div class="if-pic-svg-wrap">${mode === 'a' ? c.aSvg : c.bSvg}</div>
                <p style="margin:0;font-size:0.86rem;color:#cbd5e1;line-height:1.5;">${mode === 'a' ? c.aText : c.bText}</p>
            `;
            card.querySelectorAll('[data-m]').forEach((b) => {
                b.onclick = () => {
                    state.picModes[c.id] = b.dataset.m;
                    persist();
                    render();
                };
            });

            if (typeof navigateFn === 'function') {
                const linkBtn = document.createElement('button');
                linkBtn.type = 'button';
                linkBtn.className = 'if-sansning-link';
                linkBtn.innerHTML = `<span>${c.sansningLabel}</span>${ICON_ARROW_RIGHT}`;
                linkBtn.onclick = () => navigateFn('grammatik_sansning', { subPath: c.sansningSub });
                card.appendChild(linkBtn);
            }
            grid.appendChild(card);
        });

        sec.appendChild(grid);
        return sec;
    }

    // -------------------------------------------------------------------------
    // 05. REDAKTØRENS VÆRKSTED (4 VALG + 1 BYG SELV)
    // -------------------------------------------------------------------------
    function buildSection5Workshop() {
        const sec = document.createElement('section');
        sec.className = 'if-card';
        sec.id = 'if-sec-5';

        let solved = 0;
        WORKSHOP_QUESTIONS.forEach((q) => {
            const ans = state.quizAnswers[q.id];
            if (typeof ans === 'number' && q.options[ans]?.correct) solved++;
        });
        if (state.builderCorrect) solved++;
        const total = WORKSHOP_QUESTIONS.length + 1;
        const pct = Math.round((solved / total) * 100);

        const headRow = document.createElement('div');
        headRow.style.cssText = 'display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:0.75rem;';
        headRow.innerHTML = `
            <div>
                <div class="if-kicker">05 · Redaktørens værksted</div>
                <h2 class="if-h2" style="margin:0;">Fiks flowet selv (${solved} af ${total} løst)</h2>
            </div>
        `;
        const resetBtn = document.createElement('button');
        resetBtn.type = 'button';
        resetBtn.className = 'if-pill-btn';
        resetBtn.innerHTML = `${ICON_REFRESH}<span>Nulstil øvelser</span>`;
        resetBtn.onclick = () => {
            state.quizAnswers = {};
            state.builderPlaced = [null, null, null];
            state.builderChecked = false;
            state.builderCorrect = false;
            persist();
            render();
        };
        headRow.appendChild(resetBtn);
        sec.appendChild(headRow);

        const bar = document.createElement('div');
        bar.className = 'if-progress-track';
        bar.innerHTML = `<div class="if-progress-fill" style="width:${pct}%"></div>`;
        sec.appendChild(bar);

        // 4 multiple choice questions
        WORKSHOP_QUESTIONS.forEach((q) => {
            const chosen = state.quizAnswers[q.id];
            const hasChosen = typeof chosen === 'number';
            const qBox = document.createElement('div');
            qBox.style.cssText = 'margin-top:1.15rem;padding-top:1rem;border-top:1px solid rgba(203,213,225,0.1);';
            qBox.innerHTML = `
                <div class="if-kicker">${q.chip}</div>
                <div style="font-size:0.98rem;color:#f8fafc;font-weight:600;">${q.prompt}</div>
            `;
            const optList = document.createElement('div');
            optList.className = 'if-option-list';
            q.options.forEach((opt, idx) => {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = 'if-opt-btn';
                let tag = '';
                if (hasChosen && chosen === idx) {
                    b.classList.add(opt.correct ? 'is-correct' : 'is-wrong');
                    tag = opt.correct ? 'Rigtigt' : 'Prøv igen';
                }
                b.innerHTML = `<span>${opt.text}</span><span style="font-size:0.75rem;font-weight:700;opacity:0.85;">${tag}</span>`;
                b.onclick = () => {
                    state.quizAnswers[q.id] = idx;
                    persist();
                    render();
                };
                optList.appendChild(b);
            });
            qBox.appendChild(optList);

            if (hasChosen && q.options[chosen]) {
                const fb = document.createElement('div');
                fb.className = `if-note ${q.options[chosen].correct ? 'is-ok' : 'is-bad'}`;
                fb.innerHTML = q.options[chosen].why;
                qBox.appendChild(fb);
            }
            sec.appendChild(qBox);
        });

        // Exercise 5: Byg selv
        const bBox = document.createElement('div');
        bBox.style.cssText = 'margin-top:1.25rem;padding-top:1.1rem;border-top:1px solid rgba(203,213,225,0.14);';
        bBox.innerHTML = `
            <div class="if-kicker">Øvelse 5 · Byg selv</div>
            <div style="font-size:1rem;color:#f8fafc;font-weight:600;margin-bottom:0.35rem;">
                Sætning 1: «I går købte Ida <span class="if-hl-focus">en ny taske</span>.»
            </div>
            <p class="if-p" style="font-size:0.88rem;color:#94a3b8;">Klik på de 3 klodser i den rækkefølge, der griber stafetten forrest og sætter nyheden under projektøren til sidst.</p>
        `;

        const bank = document.createElement('div');
        bank.className = 'if-btn-row';
        bank.style.marginTop = '0.75rem';
        ['c3', 'c1', 'c2'].forEach((cid) => {
            const ch = BUILDER_CHUNKS.find((x) => x.id === cid);
            const used = state.builderPlaced.includes(cid);
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'if-pill-btn';
            b.textContent = ch.text;
            b.disabled = used;
            b.onclick = () => {
                const emptyIdx = state.builderPlaced.indexOf(null);
                if (emptyIdx === -1) return;
                state.builderPlaced[emptyIdx] = cid;
                state.builderChecked = false;
                state.builderCorrect = false;
                persist();
                render();
            };
            bank.appendChild(b);
        });
        bBox.appendChild(bank);

        const slots = document.createElement('div');
        slots.className = 'if-builder-slots';
        const slotLabels = ['1 · Indgang (Kendt)', '2 · Verbum + hvem', '3 · Projektør (Nyhed)'];
        for (let i = 0; i < 3; i++) {
            const cid = state.builderPlaced[i];
            const ch = cid ? BUILDER_CHUNKS.find((x) => x.id === cid) : null;
            const slotBtn = document.createElement('button');
            slotBtn.type = 'button';
            slotBtn.className = `if-builder-drop ${ch ? 'is-filled' : ''}`;
            slotBtn.innerHTML = `<span class="if-slot-num">${slotLabels[i]}</span><strong style="font-size:0.96rem;">${ch ? ch.text : 'Klik på en klods ovenfor…'}</strong>`;
            slotBtn.onclick = () => {
                state.builderPlaced[i] = null;
                state.builderChecked = false;
                state.builderCorrect = false;
                persist();
                render();
            };
            slots.appendChild(slotBtn);
        }
        bBox.appendChild(slots);

        const actions = document.createElement('div');
        actions.className = 'if-btn-row';
        const chkBtn = document.createElement('button');
        chkBtn.type = 'button';
        chkBtn.className = 'if-primary-btn';
        chkBtn.textContent = 'Tjek min sætning';
        chkBtn.disabled = state.builderPlaced.includes(null);
        chkBtn.onclick = () => {
            state.builderChecked = true;
            state.builderCorrect = state.builderPlaced[0] === 'c1' && state.builderPlaced[1] === 'c2' && state.builderPlaced[2] === 'c3';
            persist();
            render();
        };
        const clrBtn = document.createElement('button');
        clrBtn.type = 'button';
        clrBtn.className = 'if-pill-btn';
        clrBtn.textContent = 'Tøm hylderne';
        clrBtn.onclick = () => {
            state.builderPlaced = [null, null, null];
            state.builderChecked = false;
            state.builderCorrect = false;
            persist();
            render();
        };
        actions.appendChild(chkBtn);
        actions.appendChild(clrBtn);
        bBox.appendChild(actions);

        if (state.builderChecked) {
            const fb = document.createElement('div');
            fb.className = `if-note ${state.builderCorrect ? 'is-ok' : 'is-bad'}`;
            fb.innerHTML = state.builderCorrect
                ? '<strong>Perfekt flow!</strong> «Den» griber tasken i indgangen, «bruger hun» holder ro i midten, og nyheden «i skolen hver dag» lander under projektøren.'
                : 'Prøv igen: Start med det kendte «Den» på plads 1, sæt «bruger hun» i midten, og gem nyheden «i skolen hver dag» til sidst.';
            bBox.appendChild(fb);
        }

        sec.appendChild(bBox);
        return sec;
    }

    // -------------------------------------------------------------------------
    // 06. TEKST-DOKTOREN (OVERFØRT TIL A1–A2)
    // -------------------------------------------------------------------------
    function buildSection6Doctor() {
        const sec = document.createElement('section');
        sec.className = 'if-card';
        sec.id = 'if-sec-6';
        const c = DOCTOR_CASES[state.doctorIdx] || DOCTOR_CASES[0];
        const selSeg = state.doctorSeg[state.doctorIdx];
        const status = state.doctorStatus[state.doctorIdx];

        const head = document.createElement('div');
        head.style.cssText = 'display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:0.75rem;';
        head.innerHTML = `
            <div>
                <div class="if-kicker">06 · Tekst-doktoren</div>
                <h2 class="if-h2" style="margin:0;">Find sætningen der knækker flowet, og vælg kuren</h2>
            </div>
        `;
        const nav = document.createElement('div');
        nav.className = 'if-btn-row';
        DOCTOR_CASES.forEach((_, idx) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = `if-pill-btn ${state.doctorIdx === idx ? 'active' : ''}`;
            b.textContent = `${state.doctorStatus[idx] === 'correct' ? '✓ ' : ''}Case ${idx + 1}`;
            b.onclick = () => { state.doctorIdx = idx; persist(); render(); };
            nav.appendChild(b);
        });
        head.appendChild(nav);
        sec.appendChild(head);

        const sub = document.createElement('div');
        sub.className = 'if-kicker';
        sub.style.marginTop = '0.9rem';
        sub.textContent = c.title;
        sec.appendChild(sub);

        const passage = document.createElement('div');
        passage.className = 'if-doc-passage';
        c.segments.forEach((seg, idx) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'if-doc-seg';
            if (status === 'correct' && seg.isBug) btn.classList.add('is-fixed');
            else if (selSeg === seg.id) btn.classList.add('is-selected');
            btn.textContent = seg.text;
            btn.onclick = () => {
                state.doctorSeg[state.doctorIdx] = seg.id;
                delete state.doctorStatus[state.doctorIdx];
                persist();
                render();
            };
            passage.appendChild(btn);
            if (idx === 0) passage.appendChild(document.createTextNode(' '));
        });
        sec.appendChild(passage);

        if (typeof selSeg !== 'number') {
            const hint = document.createElement('p');
            hint.className = 'if-p';
            hint.style.fontSize = '0.9rem';
            hint.style.color = '#94a3b8';
            hint.textContent = 'Trin 1: Klik direkte på den sætning i teksten ovenfor, hvor flowet knækker.';
            sec.appendChild(hint);
        } else {
            const step2 = document.createElement('p');
            step2.className = 'if-p';
            step2.style.fontWeight = '600';
            step2.textContent = 'Trin 2: Hvad er problemet i den sætning, du klikkede på?';
            sec.appendChild(step2);

            const diagList = document.createElement('div');
            diagList.className = 'if-option-list';
            c.diagnoses.forEach((d) => {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = 'if-opt-btn';
                b.textContent = d.text;
                b.onclick = () => {
                    const segObj = c.segments.find((s) => s.id === selSeg);
                    state.doctorStatus[state.doctorIdx] = (segObj && segObj.isBug && d.correct) ? 'correct' : 'wrong';
                    persist();
                    render();
                };
                diagList.appendChild(b);
            });
            sec.appendChild(diagList);
        }

        if (status === 'correct') {
            const ok = document.createElement('div');
            ok.className = 'if-note is-ok';
            ok.innerHTML = `
                <strong>Rigtig diagnose!</strong> ${c.explain}
                <div style="margin-top:0.65rem;padding-top:0.65rem;border-top:1px solid rgba(203,213,225,0.14);font-size:1rem;color:#f8fafc;">
                    <span class="if-kicker" style="display:block;margin-bottom:0.25rem;">Kureret tekst med godt flow:</span>
                    ${c.fixedHtml}
                </div>
            `;
            sec.appendChild(ok);
        } else if (status === 'wrong') {
            const err = document.createElement('div');
            err.className = 'if-note is-bad';
            err.innerHTML = '<strong>Ikke helt endnu:</strong> Tjek både, om du har klikket på sætning 2 (hvor fejlen opstår), og om din diagnose peger på stafetten eller projektøren.';
            sec.appendChild(err);
        }

        return sec;
    }

    // -------------------------------------------------------------------------
    // 07. TJEKLISTE FØR DU SENDER TEKSTEN
    // -------------------------------------------------------------------------
    function buildSection7Checklist() {
        const sec = document.createElement('section');
        sec.className = 'if-card';
        sec.id = 'if-sec-7';
        sec.innerHTML = `
            <div class="if-kicker">07 · Klar til din egen tekst</div>
            <h2 class="if-h2">Fire hurtige tjek før du trykker send</h2>
            <p class="if-p">Ving punkterne af, når du læser din egen tekst igennem i Skriveværkstedet.</p>
        `;

        const grid = document.createElement('div');
        grid.className = 'if-check-grid';
        CHECKLIST_ITEMS.forEach((item) => {
            const checked = Boolean(state.checklist[item.id]);
            const b = document.createElement('button');
            b.type = 'button';
            b.className = `if-check-item ${checked ? 'is-checked' : ''}`;
            b.innerHTML = `
                <span class="if-check-box">${checked ? ICON_CHECK : ''}</span>
                <div>
                    <strong style="display:block;font-size:0.94rem;color:#f8fafc;margin-bottom:2px;">${item.title}</strong>
                    <span style="font-size:0.84rem;color:#94a3b8;line-height:1.45;">${item.desc}</span>
                </div>
            `;
            b.onclick = () => {
                state.checklist[item.id] = !checked;
                persist();
                render();
            };
            grid.appendChild(b);
        });
        sec.appendChild(grid);

        if (typeof onOpenWriteTab === 'function') {
            const foot = document.createElement('div');
            foot.style.marginTop = '1.1rem';
            const goBtn = document.createElement('button');
            goBtn.type = 'button';
            goBtn.className = 'if-primary-btn';
            goBtn.innerHTML = `${ICON_SPOTLIGHT}<span>Brug grebene i Skriveværkstedet</span>${ICON_ARROW_RIGHT}`;
            goBtn.onclick = () => onOpenWriteTab();
            foot.appendChild(goBtn);
            sec.appendChild(foot);
        }

        return sec;
    }

    render();
}
