/**
 * Du3Modul4Workshop.js
 *
 * Underfane 4 i "Skrivehjælp → Skriveteknik": "4. DU3 Modul 4"
 * - 7-trins interaktivt skriveforløb til DU3 Modul 4 (min. 100 ord)
 * - Hovedopgave: Maja Lindberg — "Mobilfri skoler og fritidsklubber"
 * - Grafisk stil: @andersen kølig nordisk skifer (#101419 / #151a21 / #1a212b), petrol (#2b6e78), rav (#d9a54c), koralrød (#d96b6b), 0 emojis
 */

const STORAGE_KEY = 'sh_du3_modul4_maja_v1';

const ICON_CHECK = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;
const ICON_DOWNLOAD = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`;
const ICON_COPY = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;

// =========================================================================
// OPLÆGSTEKST: MAJA LINDBERG — MOBILFRI SKOLER OG FRITIDSKLUBBER
// =========================================================================

const MAJA_ORIGINAL_TEXT = `Børn og unge her i Danmark bruger generelt alt for meget tid foran en skærm, og først og fremmest kigger de på deres mobiltelefoner hele dagen. Spil om morgenen, beskeder i frikvarteret, videoer efter skoletid og sociale medier i fritidsklubben sammen med kammeraterne. Men det er jo ikke børnenes skyld, at vi voksne giver dem telefoner i en alt for tidlig alder. Og derfor er det også os voksne, der skal tage vores ansvar alvorligt og sætte tydelige grænser for børns skærmtid. Et godt sted at starte vil være at indføre en regel, som siger, at skoler og fritidsklubber fremover skal være helt mobilfri områder. Det kan ikke være disse steders opgave at vænne børnene til et liv med en skærm i hånden.`;

const MAJA_HIGHLIGHTED_HTML = `<span class="du3-hl-reason">Børn og unge her i Danmark bruger generelt alt for meget tid foran en skærm, og først og fremmest kigger de på deres mobiltelefoner hele dagen. Spil om morgenen, beskeder i frikvarteret, videoer efter skoletid og sociale medier i fritidsklubben sammen med kammeraterne.</span> <span class="du3-hl-counter">Men det er jo ikke børnenes skyld, at vi voksne giver dem telefoner i en alt for tidlig alder. Og derfor er det også os voksne, der skal tage vores ansvar alvorligt og sætte tydelige grænser for børns skærmtid.</span> <span class="du3-hl-claim">Et godt sted at starte vil være at indføre en regel, som siger, at skoler og fritidsklubber fremover skal være helt mobilfri områder.</span> Det kan ikke være disse steders opgave at vænne børnene til et liv med en skærm i hånden.`;

// ØVELSE 1: Forståelse af Maja Lindbergs tekst
const EX1_DATA = [
    {
        id: 'q1',
        prompt: '1. Hvad er Maja Lindbergs hovedsynspunkt?',
        options: [
            'Børn må aldrig bruge en computer derhjemme.',
            'Skoler og fritidsklubber skal være helt mobilfri områder for børn.',
            'Børn skal selv betale for deres egen mobiltelefon.'
        ],
        correct: 1,
        explain: 'Rigtigt! Maja foreslår en klar regel om, at både skoler og fritidsklubber fremover skal være helt mobilfri.'
    },
    {
        id: 'q2',
        prompt: '2. Hvilken grund giver Maja for sit synspunkt?',
        options: [
            'Børn og unge bruger alt for meget tid på skærme og kigger på mobilen hele dagen.',
            'Mobiltelefoner er for dyre for skolerne at købe.',
            'Lærerne vil ikke have, at børnene taler sammen i frikvarteret.'
        ],
        correct: 0,
        explain: 'Præcis! Hun nævner spil om morgenen, beskeder i frikvarteret, videoer efter skole og sociale medier i klubben.'
    },
    {
        id: 'q3',
        prompt: '3. Hvem har ifølge Maja ansvaret for at sætte grænser?',
        options: [
            'Det er børnenes egen skyld, så de må selv stoppe.',
            'Det er os voksne, der skal tage ansvar og sætte tydelige grænser.',
            'Det er kun mobilfirmaerne, der har ansvaret.'
        ],
        correct: 1,
        explain: 'Helt rigtigt! Hun skriver, at det ikke er børnenes skyld, at de får telefoner tidligt — de voksne skal tage ansvaret.'
    }
];

// TRIN 2: Sprogstøtter
const PHRASE_TABS = {
    ref: {
        title: 'Vis, hvad Maja mener (før du giver din egen mening)',
        items: [
            { lead: 'I dit indlæg skriver du, at…', ex: 'I dit indlæg skriver du, at skoler og fritidsklubber skal være helt mobilfri.' },
            { lead: 'Maja Lindberg mener, at…', ex: 'Maja Lindberg mener, at voksne skal sætte tydelige grænser for børns skærmtid.' },
            { lead: 'Ifølge Maja…', ex: 'Ifølge Maja bruger børn og unge alt for meget tid på deres mobiltelefoner.' }
        ]
    },
    stance: {
        title: 'Sig om du er enig, delvist enig eller uenig',
        items: [
            { lead: 'Jeg er helt enig med dig, fordi…', ex: 'Jeg er helt enig med dig, fordi børn har brug for ro til at lære og lege.' },
            { lead: 'Jeg er delvist enig med dig.', ex: 'Jeg er delvist enig. Skolen bør være mobilfri, men i fritidsklubben bør børn have lidt frihed.' },
            { lead: 'Jeg forstår godt din pointe, men…', ex: 'Jeg forstår godt din pointe, men jeg er uenig i et totalt forbud i fritidsklubben.' }
        ]
    },
    sides: {
        title: 'Stil to sider op mod hinanden',
        items: [
            { lead: 'På den ene side… / På den anden side…', ex: 'På den ene side leger børn mere sammen uden mobil. På den anden side kan mobilen give tryghed på vej hjem.' },
            { lead: 'En stor fordel er, at…', ex: 'En stor fordel er, at eleverne koncentrerer sig bedre i timerne.' },
            { lead: 'En ulempe er dog, at…', ex: 'En ulempe er dog, at forældre ikke nemt kan skrive en vigtig besked efter skoletid.' }
        ]
    },
    end: {
        title: 'Afslut dit blogindlæg klart og tydeligt',
        items: [
            { lead: 'Derfor mener jeg, at…', ex: 'Derfor mener jeg, at mobilfri skoler er en rigtig god idé.' },
            { lead: 'Til sidst vil jeg sige, at…', ex: 'Til sidst vil jeg sige, at voksne både i skolen og derhjemme skal hjælpe børn med gode vaner.' },
            { lead: 'Alt i alt…', ex: 'Alt i alt er jeg enig med Maja i, at børn har brug for færre skærme i hverdagen.' }
        ]
    }
};

// ØVELSE 2: Rækkefølge i blogindlæg om mobilfri skoler
const EX2_CARDS = [
    { id: 'p1', correctPos: 0, label: 'Overskrift', text: 'Mobilfri skoler er gode — men hvad med fritidsklubben?' },
    { id: 'p2', correctPos: 1, label: 'Indledning', text: 'Kære Maja. I dit indlæg skriver du, at skoler og fritidsklubber skal være helt mobilfri for børn. Jeg er delvist enig med dig.' },
    { id: 'p3', correctPos: 2, label: 'Midterafsnit 1', text: 'På den ene side giver en mobilfri skole meget mere ro. For det første kan børnene koncentrere sig bedre i timerne og lege sammen i frikvarteret.' },
    { id: 'p4', correctPos: 3, label: 'Midterafsnit 2', text: 'På den anden side er fritidsklubben børnenes fritid. Selvom for meget skærmtid er usundt, kan mobilen alligevel være praktisk, når forældre skal lave aftaler efter skole.' },
    { id: 'p5', correctPos: 4, label: 'Afslutning', text: 'Til sidst vil jeg sige, at skoler bør være helt mobilfri, mens fritidsklubber kan have en kort tid til beskeder og aftaler.' }
];

// ØVELSE 3A: Bindeord om mobilfri skoler
const EX3_DATA = [
    {
        id: 'c1',
        before: 'Skoler bør være mobilfri,',
        after: 'børn har brug for ro til at lære.',
        options: ['for', 'så', 'alligevel'],
        correct: 0,
        explain: '«for» peger på grunden: Hvorfor bør skoler være mobilfri? Fordi børn har brug for ro.'
    },
    {
        id: 'c2',
        before: 'Mange børn kigger på mobilen i frikvarteret,',
        after: 'de glemmer at lege med hinanden.',
        options: ['for', 'så', 'selvom'],
        correct: 1,
        explain: '«så» peger frem på resultatet/følgen af at kigge på mobilen.'
    },
    {
        id: 'c3',
        before: 'Jeg er enig med Maja,',
        after: 'børn ikke selv kan styre deres skærmtid.',
        options: ['for', 'fordi', 'så'],
        correct: 1,
        explain: 'Læg mærke til «ikke» før verbet («ikke selv kan»)! Efter «fordi» står «ikke» før verbet.'
    },
    {
        id: 'c4',
        before: '',
        after: 'mobilen kan være praktisk på vej hjem, bør den ligge i tasken i skolen.',
        options: ['Fordi', 'Derfor', 'Selvom'],
        correct: 2,
        explain: '«Selvom» viser modstanden (muren): mobilen er praktisk, men den bør blive i tasken.'
    },
    {
        id: 'c5',
        before: 'Nogle børn bliver sure over reglen i starten, men de bliver',
        after: 'glade for at lege sammen uden skærme.',
        options: ['alligevel', 'fordi', 'så'],
        correct: 0,
        explain: '«alligevel» laver gennembruddet gennem muren (trods utilfredshed i starten).'
    },
    {
        id: 'c6',
        before: 'Det er voksne, der giver børn telefoner tidligt.',
        after: 'skal vi voksne også sætte tydelige grænser.',
        options: ['For', 'Derfor', 'Selvom'],
        correct: 1,
        explain: '«Derfor» samler op på sætningen før og viser konklusionen (med verbet «skal» lige efter).'
    }
];

// ØVELSE 3B: Sætningsvender om mobilfri skoler
const BUILDER_MODES = {
    for: {
        label: 'Bindeordet «for» (peger bagud på grunden)',
        sentence: '<span class="du3-tok-sub">Skoler</span> <span class="du3-tok-verb">bør</span> være mobilfri, <span class="du3-tok-conn">for</span> <span class="du3-tok-sub">børn</span> <span class="du3-tok-verb">får</span> bedre ro til at lære.',
        note: 'Først kommer din konklusion. Derefter «for» + grunden med subjekt før verbum.'
    },
    saa: {
        label: 'Bindeordet «så» (peger fremad på resultatet)',
        sentence: '<span class="du3-tok-sub">Børn</span> <span class="du3-tok-verb">får</span> bedre ro uden mobil, <span class="du3-tok-conn">så</span> <span class="du3-tok-sub">skoler</span> <span class="du3-tok-verb">bør</span> være mobilfri.',
        note: 'Nu står grunden først, og «så» peger frem på din konklusion til sidst.'
    },
    fordi: {
        label: 'Bindeordet «fordi» (fokus på grunden + «ikke» før verbet)',
        sentence: '<span class="du3-tok-sub">Jeg</span> <span class="du3-tok-verb">er</span> enig med Maja, <span class="du3-tok-conn">fordi</span> <span class="du3-tok-sub">børn</span> ikke <span class="du3-tok-verb">skal</span> sidde med en skærm hele dagen.',
        note: 'Efter «fordi» rykker «ikke» ind mellem subjektet («børn») og verbet («skal»).'
    },
    selvom: {
        label: '«Selvom … alligevel» (muren og gennembruddet)',
        sentence: '<span class="du3-tok-conn">Selvom</span> <span class="du3-tok-sub">mobilen</span> <span class="du3-tok-verb">er</span> rar at have i tasken, <span class="du3-tok-verb">skal</span> <span class="du3-tok-sub">skolen</span> <span class="du3-tok-conn">alligevel</span> være mobilfri.',
        note: '«Selvom» viser, at du forstår den anden side — og «alligevel» giver din egen pointe sejr.'
    }
};

// ØVELSE 4: Små samtaleord om mobilfri skoler
const EX4_DATA = [
    {
        id: 'p1',
        before: 'Det er',
        after: 'ikke børnenes egen skyld, at de får en mobil så tidligt.',
        hint: 'Du vil sige: «Det ved vi jo begge to godt.»',
        options: ['jo', 'ellers', 'nok'],
        correct: 0,
        explain: '«jo» skaber fælles forståelse mellem dig og læseren — Maja bruger faktisk selv «jo» i sin tekst!'
    },
    {
        id: 'p2',
        before: 'Jeg forstår',
        after: ', at forældre gerne vil kunne ringe til deres barn efter skole.',
        hint: 'Du vil vise, at du forstår modsynspunktet på en venlig måde.',
        options: ['altså', 'godt', 'nok'],
        correct: 1,
        explain: '«godt» viser venligt, at du anerkender den anden side, så dit blogindlæg lyder nuanceret.'
    },
    {
        id: 'p3',
        before: 'Børn har',
        after: 'brug for at tale sammen ansigt til ansigt i frikvarteret!',
        hint: 'Du vil understrege et stærkt argument for mobilfri pauser.',
        options: ['altså', 'godt', 'nok'],
        correct: 0,
        explain: '«altså» giver vægt og viser læseren: «Hør nu her, dette punkt er vigtigt!»'
    },
    {
        id: 'p4',
        before: 'Nogle tror, børn keder sig uden mobil. De finder',
        after: 'hurtigt på gode lege sammen.',
        hint: 'Du vil modsige en fordom på en direkte måde.',
        options: ['jo', 'ellers', 'da'],
        correct: 1,
        explain: '«ellers» vender billedet om og svarer direkte på den forrige sætning.'
    },
    {
        id: 'p5',
        before: 'Det er',
        after: 'lidt svært for børnene i den første uge uden telefon.',
        hint: 'Du gætter/vurderer noget, uden at påstå 100 % sikkerhed.',
        options: ['altså', 'nok', 'ellers'],
        correct: 1,
        explain: '«nok» viser, at det er din egen vurdering.'
    }
];

// ØVELSE 5: Stafet-flow om mobilfri skoler
const EX5_DATA = [
    {
        id: 'r1',
        first: 'I mange klasser lægger eleverne deres <strong>mobiltelefoner</strong> i en kasse om morgenen.',
        options: [
          'Det giver meget mere ro i timerne.',
          'Eleverne lægger deres mobiltelefoner i en kasse om morgenen.'
        ],
        correct: 0,
        explain: '«Det» griber stafetten i begyndelsen af sætningen, og den nye pointe («meget mere ro i timerne») står til sidst.'
    },
    {
        id: 'r2',
        first: 'Maja skriver, at børn bruger for meget tid på <strong>sociale medier og videoer</strong>.',
        options: [
          'Sociale medier og videoer bruger mange børn meget tid på.',
          'De skærme stjæler tid fra både leg og søvn.'
        ],
        correct: 1,
        explain: '«De skærme» griber det kendte forrest, og konsekvensen («stjæler tid fra både leg og søvn») står som nyhed til sidst.'
    },
    {
        id: 'r3',
        first: 'En skole kan indføre en helt <strong>mobilfri skoledag</strong> for alle elever.',
        options: [
          'Så taler børnene meget mere sammen i frikvartererne.',
          'En mobilfri skoledag kan en skole godt indføre.'
        ],
        correct: 0,
        explain: '«Så» + «børnene» fører teksten videre med en ny konsekvens i stedet for at gentage det kendte.'
    },
    {
        id: 'r4',
        first: 'Nogle forældre er glade for, at børnene har en <strong>telefon i tasken</strong>.',
        options: [
          'Deres børn kan nemlig ringe, hvis bussen er forsinket.',
          'Derfor har børnene en telefon i tasken.'
        ],
        correct: 0,
        explain: 'Perfekt helhed → del-stafet! Fra «forældre» går vi naturligt til «Deres børn» og giver den nye grund til sidst.'
    }
];

// TRIN 6: Idé-bank (4 vinkler til Maja Lindberg-opgaven)
const IDEA_BANK = {
    enig: {
        laering: {
            title: 'Koncentration & læring (Enig med Maja)',
            points: [
                'Beskeder og notifikationer forstyrrer børnene i undervisningen.',
                'Uden mobil i lommen kan eleverne bedre høre efter og lave opgaver.'
            ],
            sample: 'For det første kan børnene koncentrere sig meget bedre i timerne, når skolen er helt mobilfri.'
        },
        faellesskab: {
            title: 'Fællesskab & leg (Enig med Maja)',
            points: [
                'I frikvarteret og fritidsklubben leger børn mere sammen, når ingen sidder bag en skærm.',
                'Ingen børn bliver filmet eller holdt udenfor på sociale medier i skoletiden.'
            ],
            sample: 'Desuden leger børnene meget mere sammen i fritidsklubben, så fællesskabet bliver stærkere.'
        },
        ansvar: {
            title: 'Ansvar & forældre (Enig med Maja)',
            points: [
                'Fælles regler hjælper alle forældre, så ingen behøver at diskutere skærmtid alene.',
                'Voksne må sætte grænser, fordi børn ikke selv kan stoppe med spil og videoer.'
            ],
            sample: 'Jeg er helt enig med Maja i, at vi voksne skal tage ansvar, for børn kan ikke selv styre skærmtiden.'
        },
        tryghed: {
            title: 'Tryghed & kontakt (Enig med Maja)',
            points: [
                'Hvis der sker noget vigtigt, kan forældre altid ringe til skolens kontor eller klubben.',
                'Mobilen kan ligge slukket i et skab, indtil barnet skal hjem.'
            ],
            sample: 'Selvom forældre gerne vil have kontakt, kan de alligevel nemt ringe til skolen, hvis noget haster.'
        }
    },
    delvist: {
        laering: {
            title: 'Koncentration & læring (Delvist enig)',
            points: [
                'I skoletiden skal mobilen væk, så eleverne kan koncentrere sig.',
                'I fritidsklubben er undervisningen slut, så reglerne kan være lidt friere.'
            ],
            sample: 'På den ene side bør skolen være helt mobilfri, for eleverne har brug for ro til at lære.'
        },
        faellesskab: {
            title: 'Fællesskab & leg (Delvist enig)',
            points: [
                'Børn har godt af at lege ude uden skærme i frikvarteret.',
                'I klubben kan børn nogle gange spille eller høre musik sammen som en hyggelig aktivitet.'
            ],
            sample: 'På den anden side kan børn i fritidsklubben nogle gange hygge sig sammen med et spil eller musik.'
        },
        ansvar: {
            title: 'Ansvar & forældre (Delvist enig)',
            points: [
                'Skolen har ansvaret for ro i timerne.',
                'Derhjemme og i fritiden må forældre og børn selv tale om gode mobilvaner.'
            ],
            sample: 'Jeg forstår godt Majas pointe om voksnes ansvar, men forældre skal også selv lære børnene gode vaner.'
        },
        tryghed: {
            title: 'Tryghed & kontakt (Delvist enig)',
            points: [
                'Det er smart, at barnet må tænde mobilen efter skole for at aftale legeaftaler eller afhentning.',
                'Et mobilhotel i skoletiden løser problemet uden et totalt forbud.'
            ],
            sample: 'Selvom for meget skærmtid er skidt, er mobilen alligevel praktisk efter skoletid til aftaler med forældre.'
        }
    },
    uenig: {
        laering: {
            title: 'Koncentration & læring (Uenig med Maja)',
            points: [
                'Børn skal lære at bruge digitale redskaber fornuftigt — ikke kun møde forbud.',
                'Ældre børn bruger nogle gange mobilen til ordbøger eller opgaver.'
            ],
            sample: 'For det første lærer børn ikke gode vaner af et totalt forbud, for de skal selv øve sig i at lægge mobilen væk.'
        },
        faellesskab: {
            title: 'Fællesskab & leg (Uenig med Maja)',
            points: [
                'Mange børn er sociale gennem spil, beskeder og fælles interesser i klubben.',
                'Fritidsklubben er børns frie tid efter en lang skoledag.'
            ],
            sample: 'Desuden er fritidsklubben børnenes fritid, så de bør selv have lidt indflydelse på deres pauser.'
        },
        ansvar: {
            title: 'Ansvar & forældre (Uenig med Maja)',
            points: [
                'Det er forældrenes opgave — ikke skolens eller klubbens — at bestemme regler for mobilen.',
                'Lærere og pædagoger bør ikke bruge tid på at kontrollere tasker og lommer.'
            ],
            sample: 'Jeg er uenig med Maja, fordi det er forældrenes ansvar at sætte grænser for deres egne børn.'
        },
        tryghed: {
            title: 'Tryghed & kontakt (Uenig med Maja)',
            points: [
                'Mange familier føler sig mere trygge, når barnet hurtigt kan sende en besked.',
                'Hvis planer ændrer sig i løbet af eftermiddagen, er mobilen en stor hjælp.'
            ],
            sample: 'En stor ulempe ved helt mobilfri klubber er, at forældre og børn ikke nemt kan lave hurtige aftaler.'
        }
    }
};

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

function countWords(text) {
    const t = (text || '').trim();
    if (!t) return 0;
    return t.split(/\s+/).filter(Boolean).length;
}

export function renderDu3Modul4Workshop(container) {
    container.innerHTML = '';

    if (!document.getElementById('du3-m4-styles')) {
        const style = document.createElement('style');
        style.id = 'du3-m4-styles';
        style.textContent = `
            .du3-root {
                max-width: 960px;
                margin: 0 auto;
                display: flex;
                flex-direction: column;
                gap: 1.5rem;
                color: #e2e8f0;
                font-family: 'Outfit', system-ui, -apple-system, sans-serif;
            }
            .du3-card {
                background: #151a21;
                border: 1px solid rgba(203, 213, 225, 0.13);
                border-radius: 16px;
                padding: 1.45rem 1.6rem;
            }
            .du3-kicker {
                font-size: 0.72rem;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.07em;
                color: #7ec4ce;
                margin-bottom: 0.3rem;
            }
            .du3-h2 {
                margin: 0 0 0.5rem;
                font-size: 1.36rem;
                font-weight: 700;
                color: #f8fafc;
                display: flex;
                align-items: center;
                gap: 0.6rem;
                line-height: 1.24;
            }
            .du3-badge {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                width: 28px;
                height: 28px;
                border-radius: 8px;
                background: #2b6e78;
                color: #f8fafc;
                font-size: 0.9rem;
                font-weight: 800;
                flex-shrink: 0;
            }
            .du3-p {
                margin: 0;
                font-size: 0.95rem;
                color: #cbd5e1;
                line-height: 1.62;
                max-width: 68ch;
            }
            .du3-metrics {
                display: grid;
                grid-template-columns: repeat(3, minmax(0, 1fr));
                gap: 0.75rem;
                margin-top: 1rem;
            }
            @media (max-width: 680px) { .du3-metrics { grid-template-columns: 1fr; } }
            .du3-metric {
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.13);
                border-left: 3px solid #2b6e78;
                border-radius: 10px;
                padding: 0.85rem 1rem;
            }
            .du3-metric-val {
                font-size: 1.45rem;
                font-weight: 800;
                color: #f8fafc;
                line-height: 1.15;
                margin: 0.15rem 0;
            }
            .du3-btn-row {
                display: flex;
                flex-wrap: wrap;
                gap: 0.45rem;
                align-items: center;
                margin-top: 0.85rem;
            }
            .du3-pill {
                display: inline-flex;
                align-items: center;
                gap: 0.35rem;
                background: #1a212b;
                color: #94a3b8;
                border: 1px solid rgba(203, 213, 225, 0.14);
                border-radius: 999px;
                padding: 0.42rem 0.88rem;
                font-size: 0.82rem;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.15s ease;
            }
            .du3-pill:hover { color: #f8fafc; border-color: rgba(203, 213, 225, 0.34); }
            .du3-pill.active { background: #e2e8f0; color: #0f172a; border-color: #e2e8f0; }
            .du3-pill:disabled { opacity: 0.42; cursor: not-allowed; }
            .du3-primary-btn {
                display: inline-flex;
                align-items: center;
                gap: 0.45rem;
                background: #2b6e78;
                color: #f8fafc;
                border: 1px solid #3d8b96;
                border-radius: 10px;
                padding: 0.54rem 1.05rem;
                font-size: 0.88rem;
                font-weight: 700;
                cursor: pointer;
            }
            .du3-primary-btn:hover { background: #35838f; }
            .du3-inset {
                margin-top: 0.95rem;
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.13);
                border-left: 3px solid #2b6e78;
                border-radius: 12px;
                padding: 1rem 1.15rem;
            }
            .du3-inset.is-ok { border-left-color: #4c9ba6; background: rgba(43, 110, 120, 0.13); }
            .du3-inset.is-bad { border-left-color: #d96b6b; background: rgba(217, 107, 107, 0.08); }
            .du3-hl-claim { background: rgba(43, 110, 120, 0.34); border-bottom: 2px solid #7ec4ce; color: #f8fafc; padding: 1px 4px; border-radius: 4px; }
            .du3-hl-reason { background: rgba(217, 165, 76, 0.22); border-bottom: 2px solid #d9a54c; color: #fef3c7; padding: 1px 4px; border-radius: 4px; }
            .du3-hl-counter { background: rgba(139, 92, 246, 0.22); border-bottom: 2px solid #a78bfa; color: #ede9fe; padding: 1px 4px; border-radius: 4px; }
            .du3-tok-sub { border-bottom: 2.5px solid #22c55e; font-weight: 700; padding-bottom: 1px; }
            .du3-tok-verb { border-bottom: 2.5px solid #ef4444; font-weight: 700; padding-bottom: 1px; }
            .du3-tok-conn { background: rgba(43, 110, 120, 0.32); border: 1px solid #4c9ba6; color: #e0f7fa; padding: 1px 6px; border-radius: 5px; font-weight: 700; }
            .du3-tok-part { background: rgba(217, 165, 76, 0.22); border: 1px solid #d9a54c; color: #fef3c7; padding: 1px 6px; border-radius: 5px; font-weight: 700; }
            .du3-table-wrap {
                overflow-x: auto;
                margin-top: 0.9rem;
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.13);
                border-radius: 12px;
            }
            .du3-table {
                width: 100%;
                border-collapse: collapse;
                text-align: left;
                font-size: 0.9rem;
            }
            .du3-table th {
                font-size: 0.72rem;
                text-transform: uppercase;
                letter-spacing: 0.06em;
                color: #94a3b8;
                padding: 0.7rem 0.9rem;
                border-bottom: 1px solid rgba(203, 213, 225, 0.15);
            }
            .du3-table td {
                padding: 0.72rem 0.9rem;
                border-bottom: 1px solid rgba(203, 213, 225, 0.08);
                color: #e2e8f0;
                vertical-align: top;
            }
            .du3-table tr:last-child td { border-bottom: 0; }
            .du3-ex {
                margin-top: 1.15rem;
                padding-top: 1rem;
                border-top: 1px solid rgba(203, 213, 225, 0.12);
            }
            .du3-opt-btn {
                width: 100%;
                text-align: left;
                background: #101419;
                color: #e2e8f0;
                border: 1px solid rgba(203, 213, 225, 0.16);
                border-radius: 10px;
                padding: 0.68rem 0.95rem;
                font-size: 0.92rem;
                cursor: pointer;
                margin-top: 0.45rem;
                display: block;
            }
            .du3-opt-btn:hover { border-color: rgba(203, 213, 225, 0.36); background: #1a212b; }
            .du3-opt-btn.is-correct { background: rgba(43, 110, 120, 0.25); border-color: #4c9ba6; color: #f8fafc; font-weight: 600; }
            .du3-opt-btn.is-wrong { background: rgba(217, 107, 107, 0.14); border-color: #d96b6b; color: #fecaca; }
            .du3-order-card {
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.15);
                border-radius: 11px;
                padding: 0.85rem 0.95rem;
                display: grid;
                grid-template-columns: 28px minmax(0, 1fr) auto;
                gap: 0.75rem;
                align-items: start;
                margin-top: 0.55rem;
            }
            .du3-order-card.is-right { border-color: #4c9ba6; background: rgba(43, 110, 120, 0.14); }
            .du3-order-card.is-wrong { border-color: #d96b6b; background: rgba(217, 107, 107, 0.08); }
            .du3-slot-pill {
                display: inline-block;
                padding: 0.08rem 0.5rem;
                border-radius: 6px;
                background: rgba(43, 110, 120, 0.28);
                border-bottom: 2px solid #7ec4ce;
                color: #f8fafc;
                font-weight: 700;
            }
            .du3-grid-2 {
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 0.85rem;
                margin-top: 0.9rem;
            }
            @media (max-width: 720px) { .du3-grid-2 { grid-template-columns: 1fr; } }
            .du3-ws-grid {
                display: grid;
                grid-template-columns: minmax(0, 1.65fr) minmax(0, 1fr);
                gap: 1.2rem;
                align-items: start;
                margin-top: 1rem;
            }
            @media (max-width: 820px) { .du3-ws-grid { grid-template-columns: 1fr; } }
            .du3-input, .du3-textarea, .du3-select {
                width: 100%;
                background: #101419;
                color: #f8fafc;
                border: 1px solid rgba(203, 213, 225, 0.24);
                border-radius: 10px;
                padding: 0.65rem 0.85rem;
                font-family: inherit;
                font-size: 0.96rem;
                line-height: 1.55;
            }
            .du3-textarea { min-height: 230px; resize: vertical; }
            .du3-meter-track {
                height: 10px;
                border-radius: 999px;
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.14);
                overflow: hidden;
                margin: 0.45rem 0 0.85rem;
            }
            .du3-meter-fill { height: 100%; background: #d9a54c; transition: width 0.2s ease, background 0.2s ease; }
            .du3-meter-fill.done { background: #2b6e78; }
            .du3-check-list { list-style: none; padding: 0; margin: 0.5rem 0 0; }
            .du3-check-list li {
                display: flex;
                align-items: flex-start;
                gap: 0.55rem;
                padding: 0.48rem 0;
                border-bottom: 1px solid rgba(203, 213, 225, 0.08);
                font-size: 0.85rem;
                color: #cbd5e1;
            }
            .du3-check-box {
                width: 20px;
                height: 20px;
                border-radius: 5px;
                border: 1.5px solid rgba(203, 213, 225, 0.35);
                display: inline-flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
                margin-top: 1px;
                color: #f8fafc;
            }
            .du3-check-box.met { background: #2b6e78; border-color: #4c9ba6; }
        `;
        document.head.appendChild(style);
    }

    const saved = loadState();
    const state = {
        highlighted: false,
        ex1: saved.ex1 || {},
        phraseTab: saved.phraseTab || 'ref',
        ex2Order: Array.isArray(saved.ex2Order) && saved.ex2Order.length === 5 ? saved.ex2Order : ['p3', 'p1', 'p5', 'p2', 'p4'],
        ex2Checked: false,
        ex2Done: Boolean(saved.ex2Done),
        ex3: saved.ex3 || {},
        builderMode: saved.builderMode || 'for',
        ex4: saved.ex4 || {},
        ex5: saved.ex5 || {},
        ideaStance: saved.ideaStance || 'delvist',
        ideaAngle: saved.ideaAngle || 'laering',
        blogTitle: saved.blogTitle || '',
        blogBody: saved.blogBody || '',
        showSample: false,
        wsMessage: ''
    };

    function persist() {
        saveState({
            ex1: state.ex1,
            phraseTab: state.phraseTab,
            ex2Order: state.ex2Order,
            ex2Done: state.ex2Done,
            ex3: state.ex3,
            builderMode: state.builderMode,
            ex4: state.ex4,
            ex5: state.ex5,
            ideaStance: state.ideaStance,
            ideaAngle: state.ideaAngle,
            blogTitle: state.blogTitle,
            blogBody: state.blogBody
        });
    }

    function getExercisesDoneCount() {
        const d1 = EX1_DATA.every((q) => state.ex1[q.id] === q.correct);
        const d2 = Boolean(state.ex2Done);
        const d3 = EX3_DATA.every((q) => state.ex3[q.id] === q.correct);
        const d4 = EX4_DATA.every((q) => state.ex4[q.id] === q.correct);
        const d5 = EX5_DATA.every((q) => state.ex5[q.id] === q.correct);
        return [d1, d2, d3, d4, d5].filter(Boolean).length;
    }

    // Opdater kun tæller/tjekliste i Trin 7 uden fuld re-render (så markør i textarea aldrig hopper!)
    let liveRefs = {};
    function updateWorkshopMetrics() {
        const fullText = `${state.blogTitle} ${state.blogBody}`.trim();
        const totalWords = countWords(fullText);
        const bodyText = state.blogBody.trim();
        const paras = bodyText ? bodyText.split(/\n\s*\n+/).filter((p) => p.trim().length > 0) : [];
        const sentences = bodyText ? bodyText.split(/[.!?]+/).filter((s) => s.trim().length > 2) : [];
        const lower = bodyText.toLowerCase();
        const reasonMatches = lower.match(/\b(for|fordi|så|selvom|alligevel|men|derfor)\b/g) || [];
        const orderMatches = lower.match(/(for det første|for det andet|desuden|til sidst|på den ene side|på den anden side|en fordel|en ulempe)/g) || [];
        const hasStance = /\b(enig|uenig|delvist|synes|mener|skriver|maja|ifølge)\b/.test(lower);

        if (liveRefs.heroWords) liveRefs.heroWords.textContent = `${totalWords} ord`;
        if (liveRefs.wsWords) liveRefs.wsWords.textContent = `${totalWords} ord`;
        if (liveRefs.goalBadge) {
            liveRefs.goalBadge.textContent = totalWords >= 100 ? 'Klar: 100+ ord nået!' : `Mangler ${100 - totalWords} ord`;
            liveRefs.goalBadge.style.color = totalWords >= 100 ? '#5eead4' : '#fef3c7';
        }
        if (liveRefs.meterFill) {
            liveRefs.meterFill.style.width = `${Math.min(100, totalWords)}%`;
            liveRefs.meterFill.classList.toggle('done', totalWords >= 100);
        }
        if (liveRefs.statParas) liveRefs.statParas.textContent = String(paras.length);
        if (liveRefs.statSent) liveRefs.statSent.textContent = String(sentences.length);
        if (liveRefs.statConn) liveRefs.statConn.textContent = String(reasonMatches.length + orderMatches.length);

        const checks = {
            words: totalWords >= 100,
            title: state.blogTitle.trim().length >= 4,
            paras: paras.length >= 3,
            stance: hasStance,
            reason: reasonMatches.length >= 1,
            order: orderMatches.length >= 1
        };
        Object.keys(checks).forEach((k) => {
            const box = liveRefs['chk_' + k];
            if (!box) return;
            box.classList.toggle('met', checks[k]);
            box.innerHTML = checks[k] ? ICON_CHECK : '';
        });
    }

    function render() {
        container.innerHTML = '';
        liveRefs = {};
        const root = document.createElement('div');
        root.className = 'du3-root';

        const doneCount = getExercisesDoneCount();
        const initialWords = countWords(`${state.blogTitle} ${state.blogBody}`);

        // --- HERO ---
        const hero = document.createElement('section');
        hero.className = 'du3-card';
        hero.innerHTML = `
            <div class="du3-kicker">4 · DU3 Modul 4 · Skriftlig fremstilling (${doneCount} af 5 øvelser klaret)</div>
            <h2 class="du3-h2" style="font-size:1.5rem;">Skriv et stærkt blogindlæg til DU3 Modul 4</h2>
            <p class="du3-p">
                Her træner du trin for trin på en realistisk DU3 Modul 4-opgave: <strong>Maja Lindbergs synspunkt om mobilfri skoler og fritidsklubber</strong>. Målet er et sammenhængende blogindlæg på <strong>mindst 100 ord</strong>.
            </p>
            <div class="du3-metrics">
                <div class="du3-metric">
                    <div class="du3-kicker" style="margin:0;">Minimumslængde</div>
                    <div class="du3-metric-val">100 ord</div>
                    <div style="font-size:0.82rem;color:#94a3b8;">Overskrift + 3–4 afsnit med din begrundede mening.</div>
                </div>
                <div class="du3-metric">
                    <div class="du3-kicker" style="margin:0;">Oplægstekst</div>
                    <div class="du3-metric-val">Maja Lindberg</div>
                    <div style="font-size:0.82rem;color:#94a3b8;">Mobilfri skoler og fritidsklubber for børn.</div>
                </div>
                <div class="du3-metric">
                    <div class="du3-kicker" style="margin:0;">Dit udkast</div>
                    <div class="du3-metric-val" id="du3-hero-wc">${initialWords} ord</div>
                    <div style="font-size:0.82rem;color:#94a3b8;">Gemmes automatisk i din browser.</div>
                </div>
            </div>
        `;
        liveRefs.heroWords = hero.querySelector('#du3-hero-wc');

        const jumpRow = document.createElement('div');
        jumpRow.className = 'du3-btn-row';
        [
            ['du3-t1', '1. Læs oplæg'],
            ['du3-t2', '2. 4 dele'],
            ['du3-t3', '3. Kræfter'],
            ['du3-t4', '4. Opremsning & småord'],
            ['du3-t5', '5. Stafet-trick'],
            ['du3-t6', '6. Idé-bank'],
            ['du3-t7', '7. Skriveværksted']
        ].forEach(([id, lbl]) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'du3-pill';
            b.textContent = lbl;
            b.onclick = () => {
                const el = root.querySelector('#' + id);
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            };
            jumpRow.appendChild(b);
        });
        hero.appendChild(jumpRow);
        root.appendChild(hero);

        // --- TRIN 1 ---
        root.appendChild(buildTrin1());
        // --- TRIN 2 ---
        root.appendChild(buildTrin2());
        // --- TRIN 3 ---
        root.appendChild(buildTrin3());
        // --- TRIN 4 ---
        root.appendChild(buildTrin4());
        // --- TRIN 5 ---
        root.appendChild(buildTrin5());
        // --- TRIN 6 ---
        root.appendChild(buildTrin6());
        // --- TRIN 7 ---
        root.appendChild(buildTrin7());

        container.appendChild(root);
        updateWorkshopMetrics();
    }

    // -------------------------------------------------------------------------
    // TRIN 1: OPLÆGSTEKST (MAJA LINDBERG) + ØVELSE 1
    // -------------------------------------------------------------------------
    function buildTrin1() {
        const sec = document.createElement('section');
        sec.className = 'du3-card';
        sec.id = 'du3-t1';
        sec.innerHTML = `
            <h2 class="du3-h2"><span class="du3-badge">1</span> Læs opgaveformuleringen og find hovedsynspunktet</h2>
            <div class="du3-inset" style="border-left-color:#d9a54c;margin-top:0.6rem;">
                <div class="du3-kicker" style="color:#fef3c7;">Opgaveformulering (DU3 Modul 4)</div>
                <p class="du3-p" style="color:#f8fafc;">
                    Skriv et blogindlæg, hvor du diskuterer <strong>Maja Lindbergs</strong> synspunkt om, at skoler og fritidsklubber skal være helt mobilfri for børn. Er du enig? Hvorfor? / Hvorfor ikke?<br/>
                    <strong>Du skal skrive minimum 100 ord.</strong>
                </p>
            </div>
            <div class="du3-inset">
                <div class="du3-kicker">Oplægstekst · Maja Lindberg</div>
                <strong style="display:block;font-size:1.12rem;color:#f8fafc;margin-bottom:0.45rem;">Mobilfri skoler og fritidsklubber</strong>
                <p class="du3-p" style="color:#f1f5f9;line-height:1.72;">${state.highlighted ? MAJA_HIGHLIGHTED_HTML : MAJA_ORIGINAL_TEXT}</p>
                ${state.highlighted ? `<div style="margin-top:0.7rem;font-size:0.82rem;display:flex;flex-wrap:wrap;gap:0.75rem;">
                    <span><span class="du3-hl-claim">Petrol</span> = Majas hovedsynspunkt</span>
                    <span><span class="du3-hl-reason">Rav</span> = Majas grund</span>
                    <span><span class="du3-hl-counter">Lilla</span> = Voksnes ansvar</span>
                </div>` : ''}
            </div>
        `;
        const hlBtn = document.createElement('button');
        hlBtn.type = 'button';
        hlBtn.className = 'du3-pill';
        hlBtn.style.marginTop = '0.65rem';
        hlBtn.textContent = state.highlighted ? 'Skjul farvemarkering' : 'Vis hovedsynspunkt og grunde i teksten';
        hlBtn.onclick = () => { state.highlighted = !state.highlighted; render(); };
        sec.querySelectorAll('.du3-inset')[1].appendChild(hlBtn);

        // Øvelse 1
        const ex1 = document.createElement('div');
        ex1.className = 'du3-ex';
        const r1 = EX1_DATA.filter((q) => state.ex1[q.id] === q.correct).length;
        ex1.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;"><strong style="color:#f8fafc;">Øvelse 1: Forstår du Maja Lindbergs tekst?</strong><span style="font-size:0.8rem;font-weight:700;color:#7ec4ce;">${r1} af ${EX1_DATA.length} rigtige</span></div>`;
        EX1_DATA.forEach((q) => {
            const chosen = state.ex1[q.id];
            const isRight = chosen === q.correct;
            const qDiv = document.createElement('div');
            qDiv.style.marginTop = '0.9rem';
            qDiv.innerHTML = `<div style="font-weight:600;color:#f8fafc;font-size:0.95rem;">${q.prompt}</div>`;
            q.options.forEach((opt, idx) => {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = 'du3-opt-btn';
                if (chosen === idx) b.classList.add(idx === q.correct ? 'is-correct' : 'is-wrong');
                b.textContent = opt;
                b.onclick = () => { state.ex1[q.id] = idx; persist(); render(); };
                qDiv.appendChild(b);
            });
            if (chosen !== undefined) {
                const fb = document.createElement('div');
                fb.className = `du3-inset ${isRight ? 'is-ok' : 'is-bad'}`;
                fb.style.marginTop = '0.5rem';
                fb.style.padding = '0.65rem 0.9rem';
                fb.style.fontSize = '0.88rem';
                fb.textContent = isRight ? q.explain : 'Ikke helt — læs sætningen i Majas tekst én gang til og prøv igen.';
                qDiv.appendChild(fb);
            }
            ex1.appendChild(qDiv);
        });
        sec.appendChild(ex1);
        return sec;
    }

    // -------------------------------------------------------------------------
    // TRIN 2: 4 DELE + SPROGSTØTTER + ØVELSE 2 (RÆKKEFØLGE)
    // -------------------------------------------------------------------------
    function buildTrin2() {
        const sec = document.createElement('section');
        sec.className = 'du3-card';
        sec.id = 'du3-t2';
        sec.innerHTML = `
            <h2 class="du3-h2"><span class="du3-badge">2</span> Byg blogindlæggets 4 faste dele</h2>
            <p class="du3-p">Del altid dit blogindlæg op i <strong>4 tydelige dele</strong> med linjeskift mellem afsnittene.</p>
            <div class="du3-table-wrap">
                <table class="du3-table">
                    <thead><tr><th>Del</th><th>Hvad skal stå her?</th><th>Ca. ord</th></tr></thead>
                    <tbody>
                        <tr><td><strong>1. Overskrift</strong></td><td>Fortæl kort om emnet eller din mening (fx <em>Mobilfri skoler er gode, men hvad med klubben?</em>).</td><td>5–10</td></tr>
                        <tr><td><strong>2. Indledning</strong></td><td>Nævn Majas synspunkt med egne ord, og sig klart, om du er enig, delvist enig eller uenig.</td><td>25–30</td></tr>
                        <tr><td><strong>3. Midte (1–2 afsnit)</strong></td><td>Giv dine grunde. Stil gerne to sider op mod hinanden (<em>på den ene side / på den anden side</em>).</td><td>55–70</td></tr>
                        <tr><td><strong>4. Afslutning</strong></td><td>Skriv en kort konklusion, som samler din mening til sidst.</td><td>15–25</td></tr>
                    </tbody>
                </table>
            </div>
        `;

        // Sprogstøtter
        const pWrap = document.createElement('div');
        pWrap.className = 'du3-ex';
        pWrap.innerHTML = `<strong style="color:#f8fafc;">Sprogstøtter: Sætninger du kan bruge direkte</strong>`;
        const pTabs = document.createElement('div');
        pTabs.className = 'du3-btn-row';
        [['ref', '1. Referér til Maja'], ['stance', '2. Enig / uenig'], ['sides', '3. To sider'], ['end', '4. Afslutning']].forEach(([k, lbl]) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = `du3-pill ${state.phraseTab === k ? 'active' : ''}`;
            b.textContent = lbl;
            b.onclick = () => { state.phraseTab = k; persist(); render(); };
            pTabs.appendChild(b);
        });
        pWrap.appendChild(pTabs);

        const pd = PHRASE_TABS[state.phraseTab] || PHRASE_TABS.ref;
        const pTable = document.createElement('div');
        pTable.className = 'du3-table-wrap';
        pTable.innerHTML = `
            <table class="du3-table">
                <thead><tr><th>Start på sætning</th><th>Eksempel om mobilfri skoler</th></tr></thead>
                <tbody>
                    ${pd.items.map((it) => `<tr><td><strong>${it.lead}</strong></td><td>${it.ex}</td></tr>`).join('')}
                </tbody>
            </table>
        `;
        pWrap.appendChild(pTable);
        sec.appendChild(pWrap);

        // Øvelse 2: Rækkefølge
        const ex2 = document.createElement('div');
        ex2.className = 'du3-ex';
        ex2.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
                <strong style="color:#f8fafc;">Øvelse 2: Sæt blogindlægget om mobilfri skoler i rigtig rækkefølge</strong>
                <span style="font-size:0.8rem;font-weight:700;color:${state.ex2Done ? '#5eead4' : '#94a3b8'};">${state.ex2Done ? 'Alle 5 dele på plads' : 'Brug Op / Ned-knapperne'}</span>
            </div>
        `;
        state.ex2Order.forEach((cid, idx) => {
            const card = EX2_CARDS.find((c) => c.id === cid);
            if (!card) return;
            const rightPos = card.correctPos === idx;
            const row = document.createElement('div');
            row.className = `du3-order-card ${state.ex2Checked ? (rightPos ? 'is-right' : 'is-wrong') : ''}`;
            row.innerHTML = `
                <strong style="color:#7ec4ce;">${idx + 1}.</strong>
                <div>
                    ${state.ex2Checked ? `<div style="font-size:0.76rem;font-weight:700;color:${rightPos ? '#5eead4' : '#fecaca'};margin-bottom:2px;">${rightPos ? `Rigtig plads: ${card.label}` : `Hører til som: ${card.label}`}</div>` : ''}
                    <div style="font-size:0.93rem;color:#f1f5f9;">${card.text}</div>
                </div>
            `;
            const ctrls = document.createElement('div');
            ctrls.style.cssText = 'display:flex;gap:0.35rem;';
            const up = document.createElement('button');
            up.type = 'button';
            up.className = 'du3-pill';
            up.textContent = 'Op';
            up.disabled = idx === 0;
            up.onclick = () => {
                const copy = state.ex2Order.slice();
                [copy[idx - 1], copy[idx]] = [copy[idx], copy[idx - 1]];
                state.ex2Order = copy;
                state.ex2Checked = false;
                persist();
                render();
            };
            const dn = document.createElement('button');
            dn.type = 'button';
            dn.className = 'du3-pill';
            dn.textContent = 'Ned';
            dn.disabled = idx === state.ex2Order.length - 1;
            dn.onclick = () => {
                const copy = state.ex2Order.slice();
                [copy[idx], copy[idx + 1]] = [copy[idx + 1], copy[idx]];
                state.ex2Order = copy;
                state.ex2Checked = false;
                persist();
                render();
            };
            ctrls.appendChild(up);
            ctrls.appendChild(dn);
            row.appendChild(ctrls);
            ex2.appendChild(row);
        });

        const act2 = document.createElement('div');
        act2.className = 'du3-btn-row';
        const chk2 = document.createElement('button');
        chk2.type = 'button';
        chk2.className = 'du3-primary-btn';
        chk2.textContent = 'Tjek rækkefølge';
        chk2.onclick = () => {
            state.ex2Checked = true;
            state.ex2Done = state.ex2Order.every((cid, idx) => EX2_CARDS.find((c) => c.id === cid)?.correctPos === idx);
            persist();
            render();
        };
        const rst2 = document.createElement('button');
        rst2.type = 'button';
        rst2.className = 'du3-pill';
        rst2.textContent = 'Bland igen';
        rst2.onclick = () => {
            state.ex2Order = ['p3', 'p1', 'p5', 'p2', 'p4'];
            state.ex2Checked = false;
            state.ex2Done = false;
            persist();
            render();
        };
        act2.appendChild(chk2);
        act2.appendChild(rst2);
        ex2.appendChild(act2);

        if (state.ex2Checked) {
            const fb2 = document.createElement('div');
            fb2.className = `du3-inset ${state.ex2Done ? 'is-ok' : 'is-bad'}`;
            fb2.innerHTML = state.ex2Done
                ? '<strong>Flot!</strong> Nu har blogindlægget den helt rigtige opbygning: Overskrift → Indledning til Maja → To sider i midten → Afslutning.'
                : 'Nogle dele står forkert endnu. Kig på de røde rammer og flyt dem med Op / Ned-knapperne.';
            ex2.appendChild(fb2);
        }
        sec.appendChild(ex2);
        return sec;
    }

    // -------------------------------------------------------------------------
    // TRIN 3: KRÆFTERNE (SVG + ØVELSE 3A + 3B)
    // -------------------------------------------------------------------------
    function buildTrin3() {
        const sec = document.createElement('section');
        sec.className = 'du3-card';
        sec.id = 'du3-t3';
        sec.innerHTML = `
            <h2 class="du3-h2"><span class="du3-badge">3</span> Kræfterne i et argument: Grund, resultat og modstand</h2>
            <p class="du3-p">Brug <strong>for, fordi, så</strong> og <strong>selvom … alligevel</strong> til at forbinde dine argumenter om mobilfri skoler — i stedet for bare at skrive <em>og</em>.</p>
            <div style="margin-top:0.9rem;background:#101419;border:1px solid rgba(203,213,225,0.13);border-radius:12px;padding:0.75rem;">
                <svg viewBox="0 0 760 205" width="100%" style="display:block;" role="img" aria-label="Diagram over grund, resultat og modstand">
                    <rect x="8" y="10" width="225" height="74" rx="8" fill="#151a21" stroke="#4c9ba6" stroke-width="1.8"/>
                    <text x="20" y="32" fill="#7ec4ce" font-size="11.5" font-weight="700">GRUND (HVORFOR?)</text>
                    <text x="20" y="53" fill="#f8fafc" font-size="13.5" font-weight="700">Skærme forstyrrer børn</text>
                    <text x="20" y="72" fill="#94a3b8" font-size="11.5">for / fordi</text>

                    <line x1="242" y1="47" x2="296" y2="47" stroke="#7ec4ce" stroke-width="3"/>
                    <polygon points="296,40 310,47 296,54" fill="#7ec4ce"/>
                    <text x="266" y="35" text-anchor="middle" fill="#7ec4ce" font-size="12" font-weight="800">SÅ</text>

                    <rect x="318" y="10" width="232" height="74" rx="8" fill="rgba(43,110,120,0.2)" stroke="#4c9ba6" stroke-width="1.8"/>
                    <text x="330" y="32" fill="#e0f7fa" font-size="11.5" font-weight="700">RESULTAT / KONKLUSION</text>
                    <text x="330" y="53" fill="#f8fafc" font-size="13.5" font-weight="700">skolen bør være mobilfri.</text>
                    <text x="330" y="72" fill="#cbd5e1" font-size="11.5">peger fremad med «så»</text>

                    <rect x="564" y="10" width="188" height="74" rx="8" fill="#151a21" stroke="rgba(203,213,225,0.2)" stroke-width="1.5"/>
                    <text x="576" y="32" fill="#fef3c7" font-size="11" font-weight="700">HUSK «IKKE»</text>
                    <text x="576" y="52" fill="#e2e8f0" font-size="12">for + børn kan ikke</text>
                    <text x="576" y="71" fill="#e2e8f0" font-size="12">fordi + børn ikke kan</text>

                    <rect x="8" y="112" width="225" height="80" rx="8" fill="rgba(217,107,107,0.12)" stroke="#d96b6b" stroke-width="1.8"/>
                    <text x="20" y="135" fill="#fecaca" font-size="11.5" font-weight="700">MUREN (MODSTAND)</text>
                    <text x="20" y="156" fill="#f8fafc" font-size="13" font-weight="700">Selvom mobilen er rar,</text>
                    <text x="20" y="176" fill="#fecaca" font-size="11.5">anerkend den anden side</text>

                    <rect x="254" y="112" width="12" height="80" rx="3" fill="#d96b6b"/>
                    <line x1="234" y1="152" x2="306" y2="152" stroke="#5eead4" stroke-width="3"/>
                    <polygon points="306,145 320,152 306,159" fill="#5eead4"/>

                    <rect x="328" y="112" width="424" height="80" rx="8" fill="rgba(43,110,120,0.22)" stroke="#5eead4" stroke-width="1.8"/>
                    <text x="342" y="135" fill="#ccfbf1" font-size="11.5" font-weight="700">GENNEMBRUDDET (DIN KONKLUSION)</text>
                    <text x="342" y="156" fill="#f8fafc" font-size="13.5" font-weight="700">bør skoler alligevel være helt mobilfri.</text>
                    <text x="342" y="176" fill="#7ec4ce" font-size="11.5">«alligevel» eller «men» vinder over muren</text>
                </svg>
            </div>
        `;

        // Øvelse 3A
        const ex3 = document.createElement('div');
        ex3.className = 'du3-ex';
        const r3 = EX3_DATA.filter((q) => state.ex3[q.id] === q.correct).length;
        ex3.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;"><strong style="color:#f8fafc;">Øvelse 3A: Vælg den rigtige bro mellem sætningerne</strong><span style="font-size:0.8rem;font-weight:700;color:#7ec4ce;">${r3} af ${EX3_DATA.length} rigtige</span></div>`;
        EX3_DATA.forEach((q, idx) => {
            const chosen = state.ex3[q.id];
            const isRight = chosen === q.correct;
            const slotVal = chosen !== undefined ? q.options[chosen] : '_____';
            const qBox = document.createElement('div');
            qBox.style.cssText = 'margin-top:0.85rem;padding-top:0.75rem;border-top:1px solid rgba(203,213,225,0.08);';
            qBox.innerHTML = `<div style="font-size:0.95rem;color:#f8fafc;font-weight:600;">${idx + 1}. ${q.before} <span class="du3-slot-pill">${slotVal}</span> ${q.after}</div>`;
            const row = document.createElement('div');
            row.className = 'du3-btn-row';
            row.style.marginTop = '0.45rem';
            q.options.forEach((opt, oIdx) => {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = `du3-pill ${chosen === oIdx ? 'active' : ''}`;
                b.textContent = opt;
                b.onclick = () => { state.ex3[q.id] = oIdx; persist(); render(); };
                row.appendChild(b);
            });
            qBox.appendChild(row);
            if (chosen !== undefined) {
                const fb = document.createElement('div');
                fb.className = `du3-inset ${isRight ? 'is-ok' : 'is-bad'}`;
                fb.style.marginTop = '0.5rem';
                fb.style.padding = '0.6rem 0.85rem';
                fb.style.fontSize = '0.86rem';
                fb.textContent = isRight ? q.explain : 'Ikke helt. Tænk over om sætningen giver en grund, et resultat eller en modstand.';
                qBox.appendChild(fb);
            }
            ex3.appendChild(qBox);
        });
        sec.appendChild(ex3);

        // Øvelse 3B: Sætningsvender
        const bWrap = document.createElement('div');
        bWrap.className = 'du3-ex';
        bWrap.innerHTML = `<strong style="color:#f8fafc;">Øvelse 3B: Se hvordan sætningen vender, når du skifter bindeord</strong>`;
        const bRow = document.createElement('div');
        bRow.className = 'du3-btn-row';
        [['for', 'Brug «for»'], ['saa', 'Brug «så»'], ['fordi', 'Brug «fordi»'], ['selvom', 'Brug «selvom … alligevel»']].forEach(([m, lbl]) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = `du3-pill ${state.builderMode === m ? 'active' : ''}`;
            b.textContent = lbl;
            b.onclick = () => { state.builderMode = m; persist(); render(); };
            bRow.appendChild(b);
        });
        bWrap.appendChild(bRow);
        const bm = BUILDER_MODES[state.builderMode] || BUILDER_MODES.for;
        const bOut = document.createElement('div');
        bOut.className = 'du3-inset is-ok';
        bOut.innerHTML = `
            <div class="du3-kicker" style="margin-bottom:0.25rem;">${bm.label}</div>
            <div style="font-size:1.08rem;color:#f8fafc;margin-bottom:0.4rem;">${bm.sentence}</div>
            <div style="font-size:0.84rem;color:#94a3b8;">${bm.note} (<span class="du3-tok-sub">grøn</span> = subjekt, <span class="du3-tok-verb">rød</span> = verbum)</div>
        `;
        bWrap.appendChild(bOut);
        sec.appendChild(bWrap);

        return sec;
    }

    // -------------------------------------------------------------------------
    // TRIN 4: OPREMSNING & SMÅ SAMTALEORD + ØVELSE 4
    // -------------------------------------------------------------------------
    function buildTrin4() {
        const sec = document.createElement('section');
        sec.className = 'du3-card';
        sec.id = 'du3-t4';
        sec.innerHTML = `
            <h2 class="du3-h2"><span class="du3-badge">4</span> Opremsning og små samtaleord</h2>
            <p class="du3-p">Brug opremsningsord til at styre dine argumenter — husk at <span class="du3-tok-verb">verbet</span> kommer lige efter dem, før <span class="du3-tok-sub">subjektet</span>!</p>
            <div class="du3-table-wrap">
                <table class="du3-table">
                    <thead><tr><th>Opremsning</th><th>Hvornår?</th><th>Eksempel om mobilfri skoler</th></tr></thead>
                    <tbody>
                        <tr><td><strong>For det første</strong></td><td>Dit første argument</td><td>For det første <span class="du3-tok-verb">får</span> <span class="du3-tok-sub">eleverne</span> mere ro i timerne.</td></tr>
                        <tr><td><strong>For det andet</strong></td><td>Dit andet argument</td><td>For det andet <span class="du3-tok-verb">leger</span> <span class="du3-tok-sub">de</span> mere sammen i frikvarteret.</td></tr>
                        <tr><td><strong>Desuden</strong></td><td>Ekstra pointe</td><td>Desuden <span class="du3-tok-verb">undgår</span> <span class="du3-tok-sub">børn</span> at blive forstyrret af beskeder.</td></tr>
                        <tr><td><strong>Derfor</strong></td><td>Konklusion</td><td>Derfor <span class="du3-tok-verb">er</span> <span class="du3-tok-sub">jeg</span> enig med Maja.</td></tr>
                        <tr><td><strong>Til sidst</strong></td><td>Afslutning</td><td>Til sidst <span class="du3-tok-verb">vil</span> <span class="du3-tok-sub">jeg</span> sige, at forældre også har ansvar.</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="du3-inset">
                <strong>Pladsformel for små samtaleord (jo, godt, altså, ellers, nok):</strong><br/>
                <span class="du3-tok-sub">Subjekt</span> + <span class="du3-tok-verb">Verbum</span> + <span class="du3-tok-part">[Samtaleord]</span> + (<em>ikke</em>) + resten. · Eksempel: <em>Jeg forstår <span class="du3-tok-part">godt</span> din pointe.</em>
            </div>
        `;

        const ex4 = document.createElement('div');
        ex4.className = 'du3-ex';
        const r4 = EX4_DATA.filter((q) => state.ex4[q.id] === q.correct).length;
        ex4.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;"><strong style="color:#f8fafc;">Øvelse 4: Hvilket lille samtaleord passer til tonen?</strong><span style="font-size:0.8rem;font-weight:700;color:#7ec4ce;">${r4} af ${EX4_DATA.length} rigtige</span></div>`;
        EX4_DATA.forEach((q, idx) => {
            const chosen = state.ex4[q.id];
            const isRight = chosen === q.correct;
            const slotVal = chosen !== undefined ? q.options[chosen] : '___';
            const qBox = document.createElement('div');
            qBox.style.cssText = 'margin-top:0.85rem;padding-top:0.75rem;border-top:1px solid rgba(203,213,225,0.08);';
            qBox.innerHTML = `
                <div style="font-size:0.82rem;color:#94a3b8;margin-bottom:0.2rem;">Situation ${idx + 1}: ${q.hint}</div>
                <div style="font-size:0.95rem;color:#f8fafc;font-weight:600;">${q.before} <span class="du3-slot-pill">${slotVal}</span> ${q.after}</div>
            `;
            const row = document.createElement('div');
            row.className = 'du3-btn-row';
            row.style.marginTop = '0.45rem';
            q.options.forEach((opt, oIdx) => {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = `du3-pill ${chosen === oIdx ? 'active' : ''}`;
                b.textContent = opt;
                b.onclick = () => { state.ex4[q.id] = oIdx; persist(); render(); };
                row.appendChild(b);
            });
            qBox.appendChild(row);
            if (chosen !== undefined) {
                const fb = document.createElement('div');
                fb.className = `du3-inset ${isRight ? 'is-ok' : 'is-bad'}`;
                fb.style.marginTop = '0.5rem';
                fb.style.padding = '0.6rem 0.85rem';
                fb.style.fontSize = '0.86rem';
                fb.textContent = isRight ? q.explain : 'Prøv et andet samtaleord, og læs hjælpeteksten.';
                qBox.appendChild(fb);
            }
            ex4.appendChild(qBox);
        });
        sec.appendChild(ex4);
        return sec;
    }

    // -------------------------------------------------------------------------
    // TRIN 5: STAFET-TRICKET + ØVELSE 5
    // -------------------------------------------------------------------------
    function buildTrin5() {
        const sec = document.createElement('section');
        sec.className = 'du3-card';
        sec.id = 'du3-t5';
        sec.innerHTML = `
            <h2 class="du3-h2"><span class="du3-badge">5</span> Stafet-tricket mellem sætninger</h2>
            <p class="du3-p">Start sætning 2 med det kendte fra sætning 1 (<em>den, det, de, børnene</em>), og gem den nye pointe til sidst.</p>
            <div class="du3-grid-2">
                <div class="du3-inset is-bad" style="margin:0;">
                    <strong style="color:#fecaca;">Tråden knækker</strong>
                    <p style="margin:0.45rem 0 0;font-size:0.92rem;color:#f1f5f9;">«Skolen indfører <strong>en mobilfri regel</strong>. Lærerne er glade for <strong>en mobilfri regel</strong>.»</p>
                </div>
                <div class="du3-inset is-ok" style="margin:0;">
                    <strong style="color:#7ec4ce;">Grebet stafet</strong>
                    <p style="margin:0.45rem 0 0;font-size:0.92rem;color:#f1f5f9;">«Skolen indfører <strong>en mobilfri regel</strong>. <strong>Den</strong> giver meget mere ro <strong>i klassen</strong>.»</p>
                </div>
            </div>
        `;
        const ex5 = document.createElement('div');
        ex5.className = 'du3-ex';
        const r5 = EX5_DATA.filter((q) => state.ex5[q.id] === q.correct).length;
        ex5.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;"><strong style="color:#f8fafc;">Øvelse 5: Vælg den sætning, der giver bedst stafet-flow</strong><span style="font-size:0.8rem;font-weight:700;color:#7ec4ce;">${r5} af ${EX5_DATA.length} rigtige</span></div>`;
        EX5_DATA.forEach((q, idx) => {
            const chosen = state.ex5[q.id];
            const isRight = chosen === q.correct;
            const qBox = document.createElement('div');
            qBox.style.marginTop = '0.9rem';
            qBox.innerHTML = `<div style="font-size:0.94rem;color:#f8fafc;"><strong>Sætning ${idx + 1}:</strong> ${q.first}</div>`;
            q.options.forEach((opt, oIdx) => {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = 'du3-opt-btn';
                if (chosen === oIdx) b.classList.add(oIdx === q.correct ? 'is-correct' : 'is-wrong');
                b.textContent = opt;
                b.onclick = () => { state.ex5[q.id] = oIdx; persist(); render(); };
                qBox.appendChild(b);
            });
            if (chosen !== undefined) {
                const fb = document.createElement('div');
                fb.className = `du3-inset ${isRight ? 'is-ok' : 'is-bad'}`;
                fb.style.marginTop = '0.5rem';
                fb.style.padding = '0.6rem 0.85rem';
                fb.style.fontSize = '0.86rem';
                fb.textContent = isRight ? q.explain : 'Husk stafet-reglen: Start med det kendte og sæt den nye pointe til sidst!';
                qBox.appendChild(fb);
            }
            ex5.appendChild(qBox);
        });
        sec.appendChild(ex5);
        return sec;
    }

    // -------------------------------------------------------------------------
    // TRIN 6: IDÉ-BANK (4 VINKLER TIL MOBILFRI SKOLER)
    // -------------------------------------------------------------------------
    function buildTrin6() {
        const sec = document.createElement('section');
        sec.className = 'du3-card';
        sec.id = 'du3-t6';
        sec.innerHTML = `
            <h2 class="du3-h2"><span class="du3-badge">6</span> Find idéer til argumenter fra 4 vinkler</h2>
            <p class="du3-p">Vælg din holdning og klik på en vinkel for at få idéer og færdige sætninger til Maja Lindberg-opgaven.</p>
        `;

        const selWrap = document.createElement('div');
        selWrap.style.marginTop = '0.85rem';
        selWrap.innerHTML = `<label style="display:block;font-size:0.84rem;font-weight:700;color:#cbd5e1;margin-bottom:0.35rem;">1. Vælg din holdning til mobilfri skoler og klubber:</label>`;
        const sel = document.createElement('select');
        sel.className = 'du3-select';
        sel.innerHTML = `
            <option value="enig" ${state.ideaStance === 'enig' ? 'selected' : ''}>Jeg er helt enig med Maja (helt mobilfri skoler og klubber)</option>
            <option value="delvist" ${state.ideaStance === 'delvist' ? 'selected' : ''}>Jeg er delvist enig (mobilfri skole, men friere i klubben)</option>
            <option value="uenig" ${state.ideaStance === 'uenig' ? 'selected' : ''}>Jeg er uenig med Maja (forældre skal selv bestemme)</option>
        `;
        sel.onchange = () => { state.ideaStance = sel.value; persist(); render(); };
        selWrap.appendChild(sel);
        sec.appendChild(selWrap);

        const aRow = document.createElement('div');
        aRow.className = 'du3-btn-row';
        [
            ['laering', 'Koncentration & læring'],
            ['faellesskab', 'Fællesskab & leg'],
            ['ansvar', 'Ansvar & forældre'],
            ['tryghed', 'Tryghed & kontakt']
        ].forEach(([k, lbl]) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = `du3-pill ${state.ideaAngle === k ? 'active' : ''}`;
            b.textContent = lbl;
            b.onclick = () => { state.ideaAngle = k; persist(); render(); };
            aRow.appendChild(b);
        });
        sec.appendChild(aRow);

        const item = IDEA_BANK[state.ideaStance]?.[state.ideaAngle] || IDEA_BANK.delvist.laering;
        const out = document.createElement('div');
        out.className = 'du3-inset is-ok';
        out.innerHTML = `
            <strong style="display:block;color:#f8fafc;margin-bottom:0.4rem;">${item.title}</strong>
            <ul style="margin:0 0 0.65rem 1.2rem;padding:0;color:#cbd5e1;font-size:0.9rem;line-height:1.55;">
                ${item.points.map((pt) => `<li>${pt}</li>`).join('')}
            </ul>
            <p style="margin:0 0 0.7rem;font-size:0.93rem;color:#f8fafc;"><strong>Færdig sætning:</strong> «${item.sample}»</p>
        `;
        const sendBtn = document.createElement('button');
        sendBtn.type = 'button';
        sendBtn.className = 'du3-primary-btn';
        sendBtn.textContent = 'Sæt denne sætning ind i mit skriveværksted';
        sendBtn.onclick = () => {
            state.blogBody = (state.blogBody ? state.blogBody.trimEnd() + '\n\n' : '') + item.sample + ' ';
            persist();
            render();
            const ws = container.querySelector('#du3-t7');
            if (ws) ws.scrollIntoView({ behavior: 'smooth' });
        };
        out.appendChild(sendBtn);
        sec.appendChild(out);

        return sec;
    }

    // -------------------------------------------------------------------------
    // TRIN 7: SKRIVEVÆRKSTED MED ORDTÆLLER (100+ ORD) & TJEKLISTE
    // -------------------------------------------------------------------------
    function buildTrin7() {
        const sec = document.createElement('section');
        sec.className = 'du3-card';
        sec.id = 'du3-t7';
        sec.innerHTML = `
            <h2 class="du3-h2"><span class="du3-badge">7</span> Skriveværksted: Skriv dit blogindlæg til Maja (min. 100 ord)</h2>
            <p class="du3-p">Skriv dit blogindlæg om <strong>mobilfri skoler og fritidsklubber</strong>. Brug gerne klik-brikkerne som hjælp, og følg ordtælleren og tjeklisten til højre.</p>
        `;

        const wsGrid = document.createElement('div');
        wsGrid.className = 'du3-ws-grid';

        // Venstre: skrivefelter + brikker
        const left = document.createElement('div');
        left.innerHTML = `
            <label style="display:block;font-size:0.84rem;font-weight:700;color:#cbd5e1;margin-bottom:0.3rem;">Overskrift til dit blogindlæg</label>
            <input type="text" class="du3-input" id="du3-title-inp" placeholder="F.eks. Mobilfri skoler giver ro, men hvad med klubben?" />
            <label style="display:block;font-size:0.84rem;font-weight:700;color:#cbd5e1;margin:0.85rem 0 0.3rem;">Dit blogindlæg (lav to linjeskift mellem afsnit)</label>
            <textarea class="du3-textarea" id="du3-body-inp" placeholder="Kære Maja. I dit indlæg skriver du, at..."></textarea>
        `;
        const titleInp = left.querySelector('#du3-title-inp');
        const bodyInp = left.querySelector('#du3-body-inp');
        titleInp.value = state.blogTitle;
        bodyInp.value = state.blogBody;

        titleInp.oninput = () => { state.blogTitle = titleInp.value; persist(); updateWorkshopMetrics(); };
        bodyInp.oninput = () => { state.blogBody = bodyInp.value; persist(); updateWorkshopMetrics(); };

        function insertText(snippet) {
            const start = typeof bodyInp.selectionStart === 'number' ? bodyInp.selectionStart : bodyInp.value.length;
            const end = typeof bodyInp.selectionEnd === 'number' ? bodyInp.selectionEnd : bodyInp.value.length;
            bodyInp.value = bodyInp.value.slice(0, start) + snippet + bodyInp.value.slice(end);
            const pos = start + snippet.length;
            bodyInp.focus();
            if (typeof bodyInp.setSelectionRange === 'function') bodyInp.setSelectionRange(pos, pos);
            state.blogBody = bodyInp.value;
            persist();
            updateWorkshopMetrics();
        }

        const chipLabel = document.createElement('div');
        chipLabel.style.cssText = 'font-size:0.78rem;font-weight:700;color:#94a3b8;margin-top:0.85rem;';
        chipLabel.textContent = 'Klik for at indsætte sætningsstartere og bindeord:';
        left.appendChild(chipLabel);

        const chips = [
            ['I dit indlæg skriver du, at ', 'I dit indlæg skriver du, at…'],
            ['Jeg er helt enig i, at ', 'Jeg er helt enig…'],
            ['Jeg er delvist enig, fordi ', 'Jeg er delvist enig…'],
            ['Jeg forstår godt din pointe, men jeg er uenig i, at ', 'Jeg er uenig…'],
            ['\n\nFor det første ', 'For det første…'],
            ['\n\nFor det andet ', 'For det andet…'],
            ['På den ene side ', 'På den ene side…'],
            ['På den anden side ', 'På den anden side…'],
            ['Desuden ', 'Desuden…'],
            [', for ', ', for'],
            [', fordi ', ', fordi'],
            [', så ', ', så'],
            ['Selvom ', 'Selvom…'],
            [' alligevel ', 'alligevel'],
            [' jo ', 'jo'],
            [' altså ', 'altså'],
            ['\n\nTil sidst vil jeg sige, at ', 'Til sidst…']
        ];
        const chipRow = document.createElement('div');
        chipRow.className = 'du3-btn-row';
        chipRow.style.marginTop = '0.4rem';
        chips.forEach(([snippet, lbl]) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'du3-pill';
            b.textContent = lbl;
            b.onclick = () => insertText(snippet);
            chipRow.appendChild(b);
        });
        left.appendChild(chipRow);

        // Handlingsknapper
        const actRow = document.createElement('div');
        actRow.className = 'du3-btn-row';
        actRow.style.marginTop = '1rem';

        const dlBtn = document.createElement('button');
        dlBtn.type = 'button';
        dlBtn.className = 'du3-primary-btn';
        dlBtn.innerHTML = `${ICON_DOWNLOAD}<span>Gem som .txt</span>`;
        dlBtn.onclick = () => {
            const combined = (state.blogTitle.trim() ? state.blogTitle.trim() + '\n\n' : '') + state.blogBody.trim();
            if (!combined) { state.wsMessage = 'Skriv lidt tekst først.'; render(); return; }
            const blob = new Blob([combined], { type: 'text/plain;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'du3_modul4_mobilfri_skoler.txt';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            state.wsMessage = 'Filen du3_modul4_mobilfri_skoler.txt er hentet.';
            render();
        };

        const cpBtn = document.createElement('button');
        cpBtn.type = 'button';
        cpBtn.className = 'du3-pill';
        cpBtn.innerHTML = `${ICON_COPY}<span>Kopiér tekst</span>`;
        cpBtn.onclick = () => {
            const combined = (state.blogTitle.trim() ? state.blogTitle.trim() + '\n\n' : '') + state.blogBody.trim();
            if (!combined) { state.wsMessage = 'Skriv lidt tekst først.'; render(); return; }
            if (navigator.clipboard?.writeText) {
                navigator.clipboard.writeText(combined).then(() => {
                    state.wsMessage = 'Dit blogindlæg er kopieret.';
                    render();
                });
            }
        };

        const sampleBtn = document.createElement('button');
        sampleBtn.type = 'button';
        sampleBtn.className = `du3-pill ${state.showSample ? 'active' : ''}`;
        sampleBtn.textContent = state.showSample ? 'Skjul modelindlæg' : 'Vis modelindlæg (126 ord)';
        sampleBtn.onclick = () => { state.showSample = !state.showSample; render(); };

        const clrBtn = document.createElement('button');
        clrBtn.type = 'button';
        clrBtn.className = 'du3-pill';
        clrBtn.textContent = 'Ryd tekst';
        clrBtn.onclick = () => {
            if (clrBtn.dataset.armed !== 'true') {
                clrBtn.dataset.armed = 'true';
                clrBtn.textContent = 'Klik igen for at slette';
                return;
            }
            state.blogTitle = '';
            state.blogBody = '';
            state.wsMessage = 'Teksten er ryddet.';
            persist();
            render();
        };

        actRow.appendChild(dlBtn);
        actRow.appendChild(cpBtn);
        actRow.appendChild(sampleBtn);
        actRow.appendChild(clrBtn);
        left.appendChild(actRow);

        if (state.wsMessage) {
            const msg = document.createElement('div');
            msg.style.cssText = 'margin-top:0.5rem;font-size:0.84rem;color:#7ec4ce;';
            msg.textContent = state.wsMessage;
            left.appendChild(msg);
        }

        if (state.showSample) {
            const sample = document.createElement('div');
            sample.className = 'du3-inset is-ok';
            sample.innerHTML = `
                <div class="du3-kicker">Modelindlæg · 126 ord · DU3 Modul 4</div>
                <strong style="display:block;color:#f8fafc;margin-bottom:0.5rem;">Mobilfri skoler giver ro, men hvad med klubben?</strong>
                <p style="margin:0 0 0.55rem;font-size:0.9rem;color:#f1f5f9;"><strong>Indledning:</strong> Kære Maja. I dit indlæg skriver du, at skoler og fritidsklubber skal være helt mobilfri for børn. Jeg er delvist enig med dig, fordi børn bruger for meget tid foran skærme i hverdagen.</p>
                <p style="margin:0 0 0.55rem;font-size:0.9rem;color:#f1f5f9;"><strong>Midte 1:</strong> På den ene side er en mobilfri skole en rigtig god idé. For det første kan eleverne koncentrere sig bedre i timerne. Desuden leger de mere sammen i frikvarteret, så fællesskabet i klassen bliver stærkere.</p>
                <p style="margin:0 0 0.55rem;font-size:0.9rem;color:#f1f5f9;"><strong>Midte 2:</strong> På den anden side er fritidsklubben børnenes fritid. Selvom for meget skærmtid er skidt, er mobilen alligevel praktisk efter skole, når børn og forældre skal lave aftaler.</p>
                <p style="margin:0;font-size:0.9rem;color:#f1f5f9;"><strong>Afslutning:</strong> Til sidst vil jeg sige, at skoler bør være helt mobilfri, mens klubber kan nøjes med tydelige pauser uden mobil.</p>
            `;
            left.appendChild(sample);
        }

        // Højre: live ordtæller + 6-punkts tjekliste
        const right = document.createElement('aside');
        right.style.cssText = 'background:#101419;border:1px solid rgba(203,213,225,0.14);border-top:3px solid #2b6e78;border-radius:12px;padding:1rem 1.1rem;';
        right.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:baseline;gap:0.5rem;">
                <span class="du3-kicker" style="margin:0;">Ordtæller</span>
                <span id="du3-goal-badge" style="font-size:0.78rem;font-weight:700;color:#fef3c7;">Mangler 100 ord</span>
            </div>
            <div id="du3-ws-wc" style="font-size:2rem;font-weight:800;color:#f8fafc;line-height:1.15;margin-top:0.2rem;">0 ord</div>
            <div class="du3-meter-track"><div class="du3-meter-fill" id="du3-meter-fill"></div></div>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:0.4rem;text-align:center;margin-bottom:0.9rem;">
                <div style="background:#151a21;border-radius:8px;padding:0.45rem;">
                    <div id="du3-stat-p" style="font-weight:800;color:#f8fafc;">0</div>
                    <div style="font-size:0.7rem;color:#94a3b8;">Afsnit</div>
                </div>
                <div style="background:#151a21;border-radius:8px;padding:0.45rem;">
                    <div id="du3-stat-s" style="font-weight:800;color:#f8fafc;">0</div>
                    <div style="font-size:0.7rem;color:#94a3b8;">Sætninger</div>
                </div>
                <div style="background:#151a21;border-radius:8px;padding:0.45rem;">
                    <div id="du3-stat-c" style="font-weight:800;color:#f8fafc;">0</div>
                    <div style="font-size:0.7rem;color:#94a3b8;">Bindeord</div>
                </div>
            </div>
            <div class="du3-kicker" style="margin:0;">Tjekliste til DU3 Modul 4</div>
            <ul class="du3-check-list">
                <li><span class="du3-check-box" id="du3-chk-words"></span><span><strong>Mindst 100 ord</strong> (overskrift + tekst)</span></li>
                <li><span class="du3-check-box" id="du3-chk-title"></span><span><strong>Overskrift</strong> udfyldt øverst</span></li>
                <li><span class="du3-check-box" id="du3-chk-paras"></span><span><strong>Mindst 3 afsnit</strong> (indledning, midte, slut)</span></li>
                <li><span class="du3-check-box" id="du3-chk-stance"></span><span><strong>Referat &amp; holdning</strong> (<em>Maja, skriver, enig/uenig</em>)</span></li>
                <li><span class="du3-check-box" id="du3-chk-reason"></span><span><strong>Grund / modstand</strong> (<em>for, fordi, så, selvom, alligevel</em>)</span></li>
                <li><span class="du3-check-box" id="du3-chk-order"></span><span><strong>Opremsning / to sider</strong> (<em>for det første, på den ene side…</em>)</span></li>
            </ul>
        `;
        liveRefs.wsWords = right.querySelector('#du3-ws-wc');
        liveRefs.goalBadge = right.querySelector('#du3-goal-badge');
        liveRefs.meterFill = right.querySelector('#du3-meter-fill');
        liveRefs.statParas = right.querySelector('#du3-stat-p');
        liveRefs.statSent = right.querySelector('#du3-stat-s');
        liveRefs.statConn = right.querySelector('#du3-stat-c');
        ['words', 'title', 'paras', 'stance', 'reason', 'order'].forEach((k) => {
            liveRefs['chk_' + k] = right.querySelector('#du3-chk-' + k);
        });

        wsGrid.appendChild(left);
        wsGrid.appendChild(right);
        sec.appendChild(wsGrid);
        return sec;
    }

    render();
}
