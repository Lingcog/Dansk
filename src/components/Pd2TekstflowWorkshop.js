/**
 * Pd2TekstflowWorkshop.js
 *
 * Prøveværksted for PD2 (Prøve i Dansk 2 — Skriftlig e-mail) under Skrivehjælp → Skriveteknik → 4. DU3 / PD2.
 * - Bygger på de to autentiske PD2-opgaver fra "8. Tekstens trafik og tekstflow → 6. Tekstopbygning":
 *   1) spare_penge: "Svar på din e-mail – om at spare penge" (Carl / Jens)
 *   2) boernehave:  "Svar på din e-mail – om mit nye arbejde i en børnehave" (Emma)
 * - Spejler den 7-trins opbygning fra Du3Modul4Workshop.js, tilpasset PD2-kravene og trafiksignalerne.
 * - Grafisk stil: @andersen kølig nordisk skifer (#101419 / #151a21 / #1a212b), petrol (#2b6e78), rav (#d9a54c), koralrød (#d96b6b), 0 emojis.
 */

const ICON_ARROW_RIGHT = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`;
const ICON_CHECK = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;
const ICON_COPY = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
const ICON_DOWNLOAD = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`;
const ICON_TRASH = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>`;
const ICON_EYE = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
const ICON_PLUS = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`;
const ICON_UP = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"/></svg>`;
const ICON_DOWN = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>`;

const PD2_TASKS = {
    spare_penge: {
        id: 'spare_penge',
        storageKey: 'sh_pd2_spare_penge_v1',
        kicker: 'Prøve i Dansk 2 · E-mail & tekstflow',
        heroTitle: 'Svar på e-mail: At spare penge i hverdagen',
        heroSubtitle: 'Træn de 4 faste dele i en PD2-e-mail og bind dine sætninger sammen med trafiksignalerne fra <strong>8. Tekstens trafik og tekstflow</strong>.',
        promptLead: 'Din ven Carl har skrevet en e-mail til dig. Han vil gerne høre, <strong>hvordan</strong> du lever billigt i hverdagen, og <strong>hvorfor</strong> det er vigtigt for dig at spare penge. Skriv en e-mail tilbage til Carl, hvor du svarer på hans spørgsmål og stiller et spørgsmål til ham til sidst. Du skal skrive <strong>minimum 100 ord</strong>.',
        sourceTitle: 'Indkommende e-mail fra Carl',
        sourceText: 'Hej! Alt er blevet så dyrt for tiden, og jeg bruger alt for mange penge på mad og indkøb hver måned. Du er altid så god til at have styr på økonomien. Hvordan lever du egentlig billigt i hverdagen? Hvad gør du helt konkret, når du handler og laver mad? Og hvorfor er det vigtigt for dig at spare penge — bliver det ikke lidt kedeligt? Skriv endelig snart! Mange hilsner Carl',
        sourceHighlighted: 'Hej! Alt er blevet så dyrt for tiden, og jeg bruger alt for mange penge på mad og indkøb hver måned. Du er altid så god til at have styr på økonomien. <mark class="pd2-mark">Hvordan lever du egentlig billigt i hverdagen?</mark> <mark class="pd2-mark">Hvad gør du helt konkret, når du handler og laver mad?</mark> Og <mark class="pd2-mark">hvorfor er det vigtigt for dig at spare penge</mark> — <mark class="pd2-mark">bliver det ikke lidt kedeligt?</mark> Skriv endelig snart! Mange hilsner Carl',
        ex1: [
            {
                id: 'q1',
                q: 'Hvad er det første styrepunkt, du skal svare Carl på?',
                options: [
                    'Hvordan du lever billigt i hverdagen (konkrete handlinger ved indkøb og mad)',
                    'Hvor meget din husleje koster hver måned',
                    'Hvilken bank du bruger i Danmark'
                ],
                correct: 0,
                explain: 'Rigtigt! Carl spørger helt konkret, hvordan du lever billigt, når du handler og laver mad (Svar på HVORDAN).'
            },
            {
                id: 'q2',
                q: 'Hvilket andet styrepunkt skal med i din e-mail?',
                options: [
                    'Kun en liste over priser i supermarkedet',
                    'Hvorfor det er vigtigt for dig at spare — og om du synes, det er kedeligt',
                    'En beskrivelse af din sidste sommerferie'
                ],
                correct: 1,
                explain: 'Præcis! Du skal både svare på HVORFOR du sparer, og kommentere Carls tanke om, at det måske er kedeligt.'
            },
            {
                id: 'q3',
                q: 'Hvad hører altid med til en rigtig PD2-e-mail til en ven?',
                options: [
                    'Kun et enkelt afsnit uden hilsen',
                    'Emnelinje, venlig hilsen i starten, modspørgsmål og afskedshilsen til sidst',
                    'Kun punktform uden hele sætninger'
                ],
                correct: 1,
                explain: 'Helt rigtigt! En god PD2-e-mail åbner venligt, svarer på alle styrepunkter i sammenhængende afsnit og sender bolden tilbage til sidst.'
            }
        ],
        partsTable: [
            ['1. Hilsen & indledning', 'Skab venlig kontakt og henvis til Carls spørgsmål', '«Hej Carl. Tak for din e-mail! Du spørger, hvordan jeg lever billigt i hverdagen.»'],
            ['2. Svar på HVORDAN', 'Giv 2 konkrete handlinger med opremsning og følge', '«For det første køber jeg ind i discountbutikker. Derudover laver jeg store portioner, så jeg undgår madspild.»'],
            ['3. Svar på HVORFOR', 'Giv dine grunde og svar på, om det er kedeligt', '«Mange tror, at det er kedeligt, men for mig giver det frihed. Fordi mine udgifter er lave, behøver jeg ikke arbejde over. Derfor har jeg mere tid.»'],
            ['4. Afslutning & modspørgsmål', 'Send bolden tilbage til Carl og rund venligt af', '«Hvad med dig? Har du nogle gode sparetip? Mange hilsner Jens»']
        ],
        phraseTabs: {
            hilsen: {
                label: '1. Hilsen & indledning',
                items: [
                    'Emne: Svar på din e-mail – om at spare penge',
                    'Hej Carl. Tak for din e-mail! Det var virkelig hyggeligt at høre fra dig igen.',
                    'Du spørger, hvordan jeg lever billigt i hverdagen.'
                ]
            },
            hvordan: {
                label: '2. Svar på HVORDAN',
                items: [
                    'For det første køber jeg næsten altid ind i discountbutikker, og jeg kigger efter gule tilbudsmærker.',
                    'Derudover laver jeg store portioner mad til flere dage, så jeg undgår madspild og sparer tid.',
                    'For det andet laver jeg altid en indkøbsliste, inden jeg går i supermarkedet.'
                ]
            },
            hvorfor: {
                label: '3. Svar på HVORFOR',
                items: [
                    'Mange tror, at det er kedeligt at spare, men for mig giver det en stor frihed.',
                    'Fordi mine faste udgifter er lave, behøver jeg nemlig ikke at arbejde over.',
                    'Derfor har jeg mere tid til mine børn og mine fritidsinteresser.'
                ]
            },
            slut: {
                label: '4. Afslutning',
                items: [
                    'Hvad med dig? Har du nogle gode sparetip?',
                    'Jeg håber, at du kan bruge nogle af mine idéer.',
                    'Mange hilsner [dit navn]'
                ]
            }
        },
        orderBlocks: [
            { id: 'a', role: 'Hilsen & kontakt', text: 'Hej Carl. Tak for din e-mail! Det var virkelig hyggeligt at høre fra dig igen.' },
            { id: 'b', role: 'Refererende indledning', text: 'Du spørger, hvordan jeg lever billigt i hverdagen.' },
            { id: 'c', role: 'Svar på HVORDAN (handlinger)', text: 'For det første køber jeg ind i discountbutikker. Derudover laver jeg store portioner mad, så jeg undgår madspild.' },
            { id: 'd', role: 'Svar på HVORFOR (argumenter)', text: 'Mange tror, at det er kedeligt, men for mig giver det frihed. Fordi mine udgifter er lave, har jeg mere tid til familien.' },
            { id: 'e', role: 'Afslutning & modspørgsmål', text: 'Hvad med dig? Har du nogle gode sparetip? Mange hilsner Jens' }
        ],
        initialOrder: ['c', 'a', 'e', 'b', 'd'],
        svgTraffic: {
            line1Left: 'Jeg laver store portioner,',
            line1Signal: 'så',
            line1Right: 'jeg undgår madspild.',
            line2Left: 'Mange tror det er kedeligt,',
            line2Signal: 'men',
            line2Right: 'det giver mig stor frihed.',
            line3Left: 'Fordi udgifterne er lave,',
            line3Signal: 'derfor',
            line3Right: 'har jeg mere tid til børnene.'
        },
        ex3: [
            {
                id: 'c1',
                before: 'Jeg laver store portioner mad til flere dage,',
                after: 'jeg undgår madspild og sparer tid.',
                options: ['så', 'fordi', 'men'],
                correct: 0,
                explain: '«så» viser resultatet / følgen (uden inversion): store portioner → mindre madspild.'
            },
            {
                id: 'c2',
                before: 'Mange tror, at det er kedeligt at spare,',
                after: 'for mig giver det en stor frihed.',
                options: ['men', 'derfor', 'når'],
                correct: 0,
                explain: '«men» laver et sving (modsætning) fra det kedelige til friheden.'
            },
            {
                id: 'c3',
                before: '',
                after: 'mine faste udgifter er lave, behøver jeg nemlig ikke at arbejde over.',
                options: ['Fordi', 'Derfor', 'Så'],
                correct: 0,
                explain: '«Fordi» starter med årsagen (ledsætning) — og udløser V2 i hovedsætningen («behøver jeg»).'
            },
            {
                id: 'c4',
                before: 'Jeg behøver ikke at arbejde over.',
                after: 'har jeg mere tid til mine børn og mine fritidsinteresser.',
                options: ['Derfor', 'Fordi', 'Selvom'],
                correct: 0,
                explain: '«Derfor» peger frem på konsekvensen og udløser V2-inversion («har jeg»).'
            },
            {
                id: 'c5',
                before: 'Jeg køber ind i discountbutikker,',
                after: 'jeg kigger altid efter gule tilbudsmærker.',
                options: ['og', 'men', 'selvom'],
                correct: 0,
                explain: '«og» kører ligeud og tilføjer endnu en god vane i samme retning.'
            },
            {
                id: 'c6',
                before: 'Jeg laver altid en indkøbsliste,',
                after: 'jeg skal handle til hele ugen.',
                options: ['når', 'da', 'men'],
                correct: 0,
                explain: '«når» bruges om gentagne vaner (hver gang jeg handler) — «da» er kun om én gang i fortiden.'
            }
        ],
        builderModes: {
            fordi: {
                sentence: 'Jeg behøver ikke at arbejde over, <span class="pd2-hl-gold">fordi</span> mine faste udgifter er lave.',
                rule: '<strong>fordi</strong> giver årsagen til sidst. Efter «fordi» står et evt. «ikke» før verbet.'
            },
            derfor: {
                sentence: 'Mine faste udgifter er lave. <span class="pd2-hl-teal">Derfor</span> behøver jeg ikke at arbejde over.',
                rule: '<strong>Derfor</strong> starter en ny sætning med konsekvensen — husk V2-inversion: <em>Derfor behøver jeg…</em>'
            },
            saa: {
                sentence: 'Mine faste udgifter er lave, <span class="pd2-hl-teal">så</span> jeg behøver ikke at arbejde over.',
                rule: '<strong>så</strong> viser følgen i samme sætning med normal ordstilling: <em>jeg behøver ikke…</em>'
            },
            selvom: {
                sentence: '<span class="pd2-hl-coral">Selvom</span> jeg sparer penge hver måned, lever jeg <span class="pd2-hl-teal">alligevel</span> et godt og frit liv.',
                rule: '<strong>Selvom … alligevel</strong> anerkender forhindringen, men viser gennembruddet.'
            }
        },
        staccatoBad: 'Jeg handler i discountbutikker. Jeg ser efter tilbud. Jeg laver meget mad. Jeg smider ikke mad ud. Mine udgifter er lave. Jeg arbejder ikke over. Jeg har tid til mine børn.',
        staccatoGood: 'For det første køber jeg næsten altid ind i discountbutikker, <strong>og</strong> jeg kigger efter gule tilbudsmærker. <strong>Derudover</strong> laver jeg store portioner mad til flere dage, <strong>så</strong> jeg undgår madspild. <strong>Fordi</strong> mine faste udgifter er lave, behøver jeg ikke at arbejde over. <strong>Derfor</strong> har jeg mere tid til mine børn.',
        ex4: [
            {
                id: 'f1',
                before: 'Hvilken sætning har korrekt V2-ordstilling efter «Derfor»?',
                after: '',
                options: [
                    'Derfor har jeg mere tid til mine børn.',
                    'Derfor jeg har mere tid til mine børn.',
                    'Derfor mere tid jeg har til mine børn.'
                ],
                correct: 0,
                explain: 'Rigtigt! «Derfor» står på Plads 1, så verbet («har») skal stå på Plads 2 før «jeg».'
            },
            {
                id: 'f2',
                before: 'Hvilket opremsningsord passer til dit ANDET sparetips?',
                after: '',
                options: ['Derudover', 'For det første', 'Mange hilsner'],
                correct: 0,
                explain: 'Præcis! Efter «For det første» binder «Derudover» (eller «For det andet») næste tip roligt på.'
            },
            {
                id: 'f3',
                before: 'Ret trafikproppen: «Jeg laver en madplan, ___ jeg ikke køber unødvendige ting.»',
                after: '',
                options: ['så', 'derfor', 'da'],
                correct: 0,
                explain: 'Flot! «så» forbinder handlingen med dens direkte resultat i samme sætning.'
            },
            {
                id: 'f4',
                before: 'Hvilken sætning bruger «at» rigtigt til en holdning?',
                after: '',
                options: [
                    'Mange tror, at det er kedeligt at spare.',
                    'Mange tror, fordi det er kedeligt at spare.',
                    'Mange tror, derfor det er kedeligt at spare.'
                ],
                correct: 0,
                explain: 'Helt rigtigt! Efter «tror / synes / mener» indleder «at» selve indholdet.'
            },
            {
                id: 'f5',
                before: 'Hvad er forskellen på «da» og «når» i denne sætning? «___ jeg flyttede hjemmefra i 2021, lærte jeg at lave budget.»',
                after: '',
                options: ['Da (én bestemt gang i fortiden)', 'Når (gentagen vane)', 'Så (resultat)'],
                correct: 0,
                explain: 'Spot on! At flytte hjemmefra i 2021 skete én gang i fortiden — derfor «Da».'
            }
        ],
        relayExampleBad: 'Jeg handler i Netto. Jeg laver mad til tre dage. Jeg sparer mange penge. Jeg har mere fritid.',
        relayExampleGood: 'Jeg handler i Netto og laver <span class="pd2-hl-gold">store portioner mad</span>. <span class="pd2-hl-teal">De store portioner</span> sparer mig for både tid og penge. <span class="pd2-hl-teal">Den ekstra tid</span> bruger jeg sammen med mine børn.',
        ex5: [
            {
                id: 'r1',
                s1: 'Jeg kigger altid efter gule tilbudsmærker i supermarkedet.',
                options: [
                    'De tilbud gør min madregning meget lavere hver måned.',
                    'Jeg kan godt lide at cykle i weekenden.',
                    'Min nabo arbejder i en bank.'
                ],
                correct: 0,
                explain: 'Rigtigt! «De tilbud» griber stafetten direkte fra «gule tilbudsmærker».'
            },
            {
                id: 'r2',
                s1: 'Fordi mine faste udgifter er lave, behøver jeg ikke at arbejde over.',
                options: [
                    'Derfor har jeg mere tid til mine børn og mine fritidsinteresser.',
                    'Kaffe er dyrt på café.',
                    'Jeg købte en ny jakke sidste år.'
                ],
                correct: 0,
                explain: 'Perfekt! «Derfor» bygger direkte videre på, at du ikke behøver at arbejde over.'
            },
            {
                id: 'r3',
                s1: 'Hvilken sætning har korrekt V2 efter «Fordi …» forrest?',
                options: [
                    'Fordi mine udgifter er lave, har jeg ro i hverdagen.',
                    'Fordi mine udgifter er lave, jeg har ro i hverdagen.',
                    'Fordi er mine udgifter lave, har jeg ro i hverdagen.'
                ],
                correct: 0,
                explain: 'Helt rigtigt! Når hele «Fordi …»-sætningen står på Plads 1, kommer verbet «har» lige efter kommaet.'
            },
            {
                id: 'r4',
                s1: 'Vælg rigtigt tidssignal: «___ jeg handler om søndagen, følger jeg altid min madplan.»',
                options: [
                    'Når (det er en fast vane hver søndag)',
                    'Da (det skete kun én gang)',
                    'For (kigger bagud)'
                ],
                correct: 0,
                explain: 'Ja! «om søndagen» er en gentagen vane — derfor «Når».'
            }
        ],
        ideaTabs: {
            hilsen: {
                label: '1. Hilsen & indledning',
                cards: [
                    { title: 'Venlig åbning', text: 'Hej Carl. Tak for din e-mail! Det var virkelig hyggeligt at høre fra dig igen.' },
                    { title: 'Referér til spørgsmålet', text: 'Du spørger, hvordan jeg lever billigt i hverdagen, og hvorfor jeg gør det.' }
                ]
            },
            hvordan: {
                label: '2. Svar på HVORDAN',
                cards: [
                    { title: 'Indkøb & tilbud', text: 'For det første køber jeg næsten altid ind i discountbutikker, og jeg kigger efter gule tilbudsmærker.' },
                    { title: 'Madplan & rester', text: 'Derudover laver jeg store portioner mad til flere dage, så jeg undgår madspild og sparer både tid og penge.' },
                    { title: 'Genbrug & cykel', text: 'Jeg tager også cyklen i stedet for bilen, og jeg køber ofte tøj i genbrugsbutikker.' }
                ]
            },
            hvorfor: {
                label: '3. Svar på HVORFOR',
                cards: [
                    { title: 'Frihed frem for kedsomhed', text: 'Mange tror, at det er kedeligt at spare, men for mig giver det en stor frihed i hverdagen.' },
                    { title: 'Mindre overarbejde', text: 'Fordi mine faste udgifter er lave, behøver jeg nemlig ikke at arbejde over.' },
                    { title: 'Mere tid til familien', text: 'Derfor har jeg mere tid til mine børn og mine fritidsinteresser.' }
                ]
            },
            slut: {
                label: '4. Afslutning & modspørgsmål',
                cards: [
                    { title: 'Send bolden tilbage', text: 'Hvad med dig? Har du nogle gode sparetip, som du bruger i hverdagen?' },
                    { title: 'Venlig afsked', text: 'Jeg glæder mig til at høre fra dig. Mange hilsner Jens' }
                ]
            }
        },
        starterChips: [
            'Hej Carl. Tak for din e-mail!',
            'Du spørger, hvordan jeg lever billigt i hverdagen.',
            'For det første køber jeg ind i discountbutikker,',
            'Derudover laver jeg store portioner mad, så',
            'Mange tror, at det er kedeligt, men',
            'Fordi mine faste udgifter er lave,',
            'Derfor har jeg mere tid til',
            'Hvad med dig? Har du nogle gode sparetip? Mange hilsner'
        ],
        defaultSubject: 'Svar på din e-mail – om at spare penge',
        modelText: `Emne: Svar på din e-mail – om at spare penge

Hej Carl. Tak for din e-mail! Det var virkelig hyggeligt at høre fra dig igen. Du spørger, hvordan jeg lever billigt i hverdagen.

For det første køber jeg næsten altid ind i discountbutikker, og jeg kigger altid efter gule tilbudsmærker. Derudover laver jeg store portioner mad til flere dage, så jeg undgår madspild og sparer tid.

Mange tror, at det er kedeligt at spare, men for mig giver det en stor frihed. Fordi mine faste udgifter er lave, behøver jeg nemlig ikke at arbejde over. Derfor har jeg mere tid til mine børn og mine fritidsinteresser.

Hvad med dig? Har du nogle gode sparetip?
Mange hilsner Jens`,
        checkPatterns: {
            hvordan: /\b(for det første|derudover|for det andet|køber|handler|laver|mad|tilbud|discount|cykler|budget|sparer)\b/i,
            hvorfor: /\b(fordi|derfor|frihed|tid|kedeligt|vigtigt|udgifter|arbejde|familien|børn)\b/i
        }
    },

    boernehave: {
        id: 'boernehave',
        storageKey: 'sh_pd2_boernehave_v1',
        kicker: 'Prøve i Dansk 2 · E-mail & tekstflow',
        heroTitle: 'Svar på e-mail: Nyt job i børnehaven',
        heroSubtitle: 'Træn de 4 faste dele i en PD2-e-mail og brug trafiksignalerne (<strong>for det første, fordi, når, desuden, så, alligevel</strong>) fra <strong>8. Tekstens trafik og tekstflow</strong>.',
        promptLead: 'Din veninde Emma har skrevet en e-mail til dig. Hun vil gerne høre om dit nye arbejde i en børnehave: <strong>Hvad</strong> kan du godt lide ved jobbet, og <strong>hvorfor</strong> kan arbejdet somme tider være hårdt og stressende? Skriv en e-mail tilbage til Emma (<strong>minimum 100 ord</strong>) og rund af med et spørgsmål til hende.',
        sourceTitle: 'Indkommende e-mail fra Emma',
        sourceText: 'Hej! Tillykke med dit nye job! Jeg glæder mig til at høre, hvordan det går i børnehaven. Hvordan er det at arbejde der, og hvad kan du bedst lide at lave sammen med børnene? Jeg har også hørt, at arbejdet i en børnehave somme tider kan være hårdt og stressende — oplever du også det, og hvorfor? Håber vi snart kan ses! Kærlig hilsen Emma',
        sourceHighlighted: 'Hej! Tillykke med dit nye job! Jeg glæder mig til at høre, hvordan det går i børnehaven. <mark class="pd2-mark">Hvordan er det at arbejde der, og hvad kan du bedst lide at lave sammen med børnene?</mark> Jeg har også hørt, at arbejdet i en børnehave somme tider kan være <mark class="pd2-mark">hårdt og stressende — oplever du også det, og hvorfor?</mark> Håber vi snart kan ses! Kærlig hilsen Emma',
        ex1: [
            {
                id: 'q1',
                q: 'Hvad er det første styrepunkt, Emma spørger om?',
                options: [
                    'Hvordan det er at arbejde i børnehaven, og hvad du godt kan lide ved jobbet',
                    'Hvad din løn er før skat',
                    'Hvilken uddannelse Emma selv skal tage'
                ],
                correct: 0,
                explain: 'Rigtigt! Du skal først fortælle om det positive ved dit nye job som medhjælper i børnehaven.'
            },
            {
                id: 'q2',
                q: 'Hvad er det andet styrepunkt, du skal forklare?',
                options: [
                    'Kun hvad børnene spiser til frokost',
                    'Hvorfor arbejdet somme tider kan være hårdt og stressende',
                    'Hvordan vejret var i sidste uge'
                ],
                correct: 1,
                explain: 'Præcis! Emma spørger direkte, hvorfor jobbet kan være hårdt og stressende — her skal du bruge årsags- og betingelsessignaler (fordi, når, desuden).'
            },
            {
                id: 'q3',
                q: 'Hvordan binder man bedst en god afslutning på en PD2-e-mail til en veninde?',
                options: [
                    'Stop brat efter sidste problem',
                    'Slut positivt («Alligevel er jeg glad…»), stil et modspørgsmål og foreslå at ses',
                    'Skriv kun dit efternavn uden hilsen'
                ],
                correct: 1,
                explain: 'Helt rigtigt! Et gennembrud med «Alligevel» + et varmt modspørgsmål giver både god balance og ægte brevtone.'
            }
        ],
        partsTable: [
            ['1. Hilsen & indledning', 'Tak for e-mailen og fortæl kort om det nye job', '«Hej Emma. Tak for din e-mail. Du spørger om mit nye arbejde. Jeg er startet som medhjælper i en børnehave.»'],
            ['2. Svar på HVORDAN (Det gode)', 'Nævn 2 gode ting ved hverdagen i børnehaven', '«For det første kan jeg godt lide at lege med børnene i gården. For det andet har jeg besluttet at lære alle deres navne, fordi det er praktisk.»'],
            ['3. Svar på HVORFOR (Udfordringer)', 'Forklar larm og travlhed — og slut med «Alligevel»', '«Det er mest, fordi der ofte er meget larm. Når mange børn græder på samme tid, kan det være svært… Alligevel er jeg glad for jobbet.»'],
            ['4. Afslutning & modspørgsmål', 'Spørg til Emma og foreslå en kop kaffe', '«Hvordan går det med dig? Lad os snart drikke en kop kaffe sammen! De bedste hilsner»']
        ],
        phraseTabs: {
            hilsen: {
                label: '1. Hilsen & indledning',
                items: [
                    'Hej Emma. Tak for din e-mail. Det var dejligt at høre fra dig!',
                    'Du spørger om mit nye arbejde. Jeg er startet som medhjælper i en børnehave.',
                    'Børnene er søde, og arbejdet er rigtig godt.'
                ]
            },
            hvordan: {
                label: '2. Det positive job',
                items: [
                    'For det første kan jeg godt lide at lege med børnene i gården.',
                    'For det andet har jeg besluttet at lære alle deres navne, fordi det er nemt og praktisk.',
                    'Derudover har jeg fået nogle rigtig søde kolleger, som hjælper mig meget.'
                ]
            },
            hvorfor: {
                label: '3. Hvorfor det er hårdt',
                items: [
                    'Du spørger også, hvorfor arbejdet somme tider er hårdt og stressende. Det er mest, fordi der ofte er meget larm i børnehaven.',
                    'Når mange børn græder på samme tid, kan det være svært at være helt rolig.',
                    'Desuden mener jeg, at vi ikke altid har nok voksne på arbejdet, når en kollega er syg. Så skal vi arbejde meget hurtigt.',
                    'Alligevel er jeg glad for at arbejde der, fordi det er et godt job.'
                ]
            },
            slut: {
                label: '4. Afslutning',
                items: [
                    'Hvordan går det med dig?',
                    'Lad os snart drikke en kop kaffe sammen!',
                    'De bedste hilsner [dit navn]'
                ]
            }
        },
        orderBlocks: [
            { id: 'a', role: 'Hilsen & tak', text: 'Hej Emma. Tak for din e-mail. Det var dejligt at høre fra dig!' },
            { id: 'b', role: 'Introduktion til jobbet', text: 'Du spørger om mit nye arbejde. Jeg er startet som medhjælper i en børnehave. Børnene er søde, og arbejdet er godt.' },
            { id: 'c', role: 'Det positive (For det første / andet)', text: 'For det første kan jeg godt lide at lege med børnene i gården. For det andet lærer jeg alle deres navne, fordi det er praktisk.' },
            { id: 'd', role: 'Udfordringer & gennembrud', text: 'Arbejdet er somme tider hårdt, fordi der er meget larm. Når en kollega er syg, skal vi arbejde hurtigt. Alligevel er jeg glad for jobbet.' },
            { id: 'e', role: 'Afslutning & modspørgsmål', text: 'Hvordan går det med dig? Lad os snart drikke en kop kaffe sammen! De bedste hilsner' }
        ],
        initialOrder: ['d', 'a', 'e', 'b', 'c'],
        svgTraffic: {
            line1Left: 'Jeg lærer deres navne,',
            line1Signal: 'fordi',
            line1Right: 'det er nemt og praktisk.',
            line2Left: 'Når en kollega er syg,',
            line2Signal: 'så',
            line2Right: 'skal vi arbejde meget hurtigt.',
            line3Left: 'Der er ofte meget larm,',
            line3Signal: 'alligevel',
            line3Right: 'er jeg glad for mit job.'
        },
        ex3: [
            {
                id: 'c1',
                before: 'For det andet har jeg besluttet at lære alle deres navne,',
                after: 'det er nemt og praktisk.',
                options: ['fordi', 'men', 'derfor'],
                correct: 0,
                explain: '«fordi» forklarer årsagen til, at du vil lære børnenes navne.'
            },
            {
                id: 'c2',
                before: '',
                after: 'mange børn græder på samme tid, kan det være svært at være helt rolig.',
                options: ['Når', 'Da', 'Derfor'],
                correct: 0,
                explain: '«Når» bruges om noget, der sker flere gange i hverdagen (gentagne situationer) — og udløser V2 («kan det»).'
            },
            {
                id: 'c3',
                before: '',
                after: 'mener jeg, at vi ikke altid har nok voksne på arbejdet, når en kollega er syg.',
                options: ['Desuden', 'Fordi', 'Selvom'],
                correct: 0,
                explain: '«Desuden» tilføjer en ny grund oven i den første (larm) — med V2-inversion («mener jeg»).'
            },
            {
                id: 'c4',
                before: 'Vi har ikke altid nok voksne, når en kollega er syg.',
                after: 'skal vi arbejde meget hurtigt.',
                options: ['Så', 'Fordi', 'At'],
                correct: 0,
                explain: '«Så» på Plads 1 (med V2: «skal vi») viser den direkte konsekvens i den situation.'
            },
            {
                id: 'c5',
                before: '',
                after: 'er jeg glad for at arbejde der, fordi det er et godt job.',
                options: ['Alligevel', 'Fordi', 'Og'],
                correct: 0,
                explain: '«Alligevel» skaber gennembruddet: på trods af larm og travlhed er du stadig glad for jobbet!'
            },
            {
                id: 'c6',
                before: 'Børnene er søde,',
                after: 'arbejdet er rigtig godt.',
                options: ['og', 'selvom', 'fordi'],
                correct: 0,
                explain: '«og» kører ligeud mellem to positive udsagn i samme retning.'
            }
        ],
        builderModes: {
            fordi: {
                sentence: 'Arbejdet er somme tider hårdt, <span class="pd2-hl-gold">fordi</span> der ofte er meget larm i børnehaven.',
                rule: '<strong>fordi</strong> forklarer årsagen til sidst (hvorfor arbejdet er hårdt).'
            },
            derfor: {
                sentence: 'Der er ofte meget larm i børnehaven. <span class="pd2-hl-teal">Derfor</span> kan arbejdet somme tider være stressende.',
                rule: '<strong>Derfor</strong> peger frem på konsekvensen og kræver V2-inversion: <em>Derfor kan arbejdet…</em>'
            },
            saa: {
                sentence: 'En kollega er syg, <span class="pd2-hl-teal">så</span> vi skal arbejde meget hurtigt i dag.',
                rule: '<strong>så</strong> viser følgen direkte i samme sætning med normal ordstilling: <em>vi skal arbejde…</em>'
            },
            selvom: {
                sentence: '<span class="pd2-hl-coral">Selvom</span> der ofte er travlt, er jeg <span class="pd2-hl-teal">alligevel</span> rigtig glad for at arbejde der.',
                rule: '<strong>Selvom … alligevel</strong> anerkender forhindringen (travlhed), men slutter med glæden ved jobbet.'
            }
        },
        staccatoBad: 'Jeg arbejder i en børnehave. Jeg leger med børnene. Jeg lærer deres navne. Det er praktisk. Der er meget larm. En kollega er syg. Vi arbejder hurtigt. Jeg er glad for jobbet.',
        staccatoGood: 'For det første kan jeg godt lide at lege med børnene i gården. <strong>For det andet</strong> lærer jeg alle deres navne, <strong>fordi</strong> det er praktisk. Arbejdet kan være hårdt, <strong>fordi</strong> der ofte er meget larm. <strong>Når</strong> en kollega er syg, skal vi arbejde meget hurtigt. <strong>Alligevel</strong> er jeg glad for jobbet.',
        ex4: [
            {
                id: 'f1',
                before: 'Hvilken sætning har korrekt V2-ordstilling efter «Når …» forrest?',
                after: '',
                options: [
                    'Når mange børn græder på samme tid, kan det være svært at være rolig.',
                    'Når mange børn græder på samme tid, det kan være svært at være rolig.',
                    'Når græder mange børn på samme tid, kan det være svært.'
                ],
                correct: 0,
                explain: 'Rigtigt! Hele «Når …»-ledsætningen står på Plads 1, så verbet («kan») står på Plads 2 før «det».'
            },
            {
                id: 'f2',
                before: 'Hvor skal «ikke» stå i denne ledsætning efter «at»? «Desuden mener jeg, at vi ___ nok voksne.»',
                after: '',
                options: ['ikke altid har', 'har ikke altid', 'altid har ikke'],
                correct: 0,
                explain: 'Præcis! Inde i en «at»-ledsætning hopper «ikke» (og «altid») ind foran verbet: «at vi ikke altid har».'
            },
            {
                id: 'f3',
                before: 'Hvilken sætning har korrekt V2 efter «Alligevel»?',
                after: '',
                options: [
                    'Alligevel er jeg glad for at arbejde der.',
                    'Alligevel jeg er glad for at arbejde der.',
                    'Alligevel glad er jeg for at arbejde der.'
                ],
                correct: 0,
                explain: 'Flot! «Alligevel» står på Plads 1 → verbet «er» på Plads 2 før «jeg».'
            },
            {
                id: 'f4',
                before: 'Vælg rigtigt tidssignal: «___ jeg startede i børnehaven i mandags, var jeg lidt nervøs.»',
                after: '',
                options: ['Da (én bestemt start i fortiden)', 'Når (gentagen vane)', 'Derfor (konsekvens)'],
                correct: 0,
                explain: 'Helt rigtigt! Din første dag i mandags skete én bestemt gang i fortiden — derfor «Da».'
            },
            {
                id: 'f5',
                before: 'Hvilket ord binder dit næste argument på efter «Det er mest, fordi der er larm.»?',
                after: '',
                options: ['Desuden mener jeg, at …', 'For det første …', 'Hej Emma …'],
                correct: 0,
                explain: 'Super! «Desuden» (med V2: «Desuden mener jeg») lægger et ekstra argument pænt ovenpå.'
            }
        ],
        relayExampleBad: 'Jeg arbejder i en børnehave. Jeg leger i gården. Jeg hører meget larm. Jeg har travlt. Jeg er glad.',
        relayExampleGood: 'Jeg er startet i <span class="pd2-hl-gold">en børnehave</span>. <span class="pd2-hl-teal">Der</span> leger jeg med børnene og oplever både glæde og <span class="pd2-hl-gold">travlhed</span>. <span class="pd2-hl-teal">Travlheden</span> kommer især, når en kollega er syg — men <span class="pd2-hl-teal">alligevel</span> er jeg rigtig glad for jobbet.',
        ex5: [
            {
                id: 'r1',
                s1: 'Jeg er startet som medhjælper i en børnehave.',
                options: [
                    'Børnene der er søde, og arbejdet er rigtig godt.',
                    'Jeg spiser ofte pasta til aftensmad.',
                    'Min cykel har fået nye bremser.'
                ],
                correct: 0,
                explain: 'Rigtigt! «Børnene der» griber stafetten direkte fra «en børnehave».'
            },
            {
                id: 'r2',
                s1: 'Du spørger også, hvorfor arbejdet somme tider er hårdt og stressende.',
                options: [
                    'Det er mest, fordi der ofte er meget larm i børnehaven.',
                    'Jeg elsker at gå i biografen i weekenden.',
                    'Børnehaven har et grønt tag.'
                ],
                correct: 0,
                explain: 'Perfekt! «Det» griber direkte tilbage i spørgsmålet om, hvorfor arbejdet er hårdt.'
            },
            {
                id: 'r3',
                s1: 'Hvilken sætning har korrekt V2 efter «Desuden»?',
                options: [
                    'Desuden mener jeg, at vi mangler flere voksne.',
                    'Desuden jeg mener, at vi mangler flere voksne.',
                    'Desuden at vi mangler flere voksne mener jeg.'
                ],
                correct: 0,
                explain: 'Helt rigtigt! «Desuden» på Plads 1 kræver verbet «mener» på Plads 2.'
            },
            {
                id: 'r4',
                s1: 'Vælg rigtigt tidssignal: «___ mange børn græder på samme tid, kan det være svært at bevare roen.»',
                options: [
                    'Når (sker igen og igen i hverdagen)',
                    'Da (skete kun én gang i fortiden)',
                    'Men (modsætning)'
                ],
                correct: 0,
                explain: 'Ja! Det er en gentagen hverdagssituation — derfor «Når».'
            }
        ],
        ideaTabs: {
            hilsen: {
                label: '1. Hilsen & indledning',
                cards: [
                    { title: 'Venlig åbning', text: 'Hej Emma. Tak for din e-mail. Det var dejligt at høre fra dig!' },
                    { title: 'Introduktion til jobbet', text: 'Du spørger om mit nye arbejde. Jeg er startet som medhjælper i en børnehave. Børnene er søde, og arbejdet er godt.' }
                ]
            },
            hvordan: {
                label: '2. Det positive job',
                cards: [
                    { title: 'Leg i gården', text: 'For det første kan jeg godt lide at lege med børnene i gården, når vejret er godt.' },
                    { title: 'Lære navne', text: 'For det andet har jeg besluttet at lære alle deres navne, fordi det er nemt og praktisk.' },
                    { title: 'Gode kolleger', text: 'Derudover har jeg søde kolleger, som altid hjælper mig, hvis jeg har spørgsmål.' }
                ]
            },
            hvorfor: {
                label: '3. Hvorfor det er hårdt',
                cards: [
                    { title: 'Larm i børnehaven', text: 'Du spørger også, hvorfor arbejdet somme tider er hårdt og stressende. Det er mest, fordi der ofte er meget larm i børnehaven.' },
                    { title: 'Når mange græder', text: 'Når mange børn græder på samme tid, kan det være svært at være helt rolig.' },
                    { title: 'Sygdom & travlhed', text: 'Desuden mener jeg, at vi ikke altid har nok voksne på arbejdet, når en kollega er syg. Så skal vi arbejde meget hurtigt.' },
                    { title: 'Positivt gennembrud', text: 'Alligevel er jeg glad for at arbejde der, fordi det er et meningsfuldt og godt job.' }
                ]
            },
            slut: {
                label: '4. Afslutning & modspørgsmål',
                cards: [
                    { title: 'Send bolden tilbage', text: 'Hvordan går det med dig? Har du også travlt på dit arbejde?' },
                    { title: 'Forslag om kaffe', text: 'Lad os snart drikke en kop kaffe sammen! De bedste hilsner' }
                ]
            }
        },
        starterChips: [
            'Hej Emma. Tak for din e-mail.',
            'Du spørger om mit nye arbejde.',
            'For det første kan jeg godt lide at',
            'For det andet har jeg besluttet at',
            'Du spørger også, hvorfor arbejdet er hårdt. Det er mest, fordi',
            'Når mange børn græder på samme tid,',
            'Desuden mener jeg, at',
            'Alligevel er jeg glad for at arbejde der, fordi',
            'Hvordan går det med dig? De bedste hilsner'
        ],
        defaultSubject: 'Svar på din e-mail – om mit nye arbejde i en børnehave',
        modelText: `Hej Emma. Tak for din e-mail. Det var dejligt at høre fra dig!

Du spørger om mit nye arbejde. Jeg er startet som medhjælper i en børnehave. Børnene er søde, og arbejdet er godt.

For det første kan jeg godt lide at lege med børnene i gården. For det andet har jeg besluttet at lære alle deres navne, fordi det er nemt og praktisk.

Du spørger også, hvorfor arbejdet somme tider er hårdt og stressende. Det er mest, fordi der ofte er meget larm i børnehaven. Når mange børn græder på samme tid, kan det være svært at være helt rolig. Desuden mener jeg, at vi ikke altid har nok voksne på arbejdet, når en kollega er syg. Så skal vi arbejde meget hurtigt. Alligevel er jeg glad for at arbejde der, fordi det er et godt job.

Hvordan går det med dig? Lad os snart drikke en kop kaffe sammen!
De bedste hilsner`,
        checkPatterns: {
            hvordan: /\b(for det første|for det andet|derudover|lege|gården|navne|kolleger|børnene|søde|godt)\b/i,
            hvorfor: /\b(fordi|når|desuden|larm|græder|syg|hurtigt|stressende|hårdt|alligevel)\b/i
        }
    }
};

function loadState(key) {
    try {
        const raw = localStorage.getItem(key);
        if (raw) return JSON.parse(raw);
    } catch { /* ignore */ }
    return {};
}

function saveState(key, st) {
    try {
        localStorage.setItem(key, JSON.stringify(st));
    } catch { /* ignore */ }
}

function countWords(text) {
    const t = (text || '').trim();
    return t ? t.split(/\s+/).length : 0;
}

function countParagraphs(text) {
    const t = (text || '').trim();
    if (!t) return 0;
    return t.split(/\n\s*\n/).filter((p) => p.trim().length > 0).length;
}

function countSentences(text) {
    const t = (text || '').trim();
    if (!t) return 0;
    return t.split(/[.!?]+/).filter((s) => s.trim().length > 2).length;
}

function findTrafficSignals(text) {
    const t = (text || '').toLowerCase();
    const list = ['for det første', 'for det andet', 'derudover', 'desuden', 'fordi', 'derfor', 'selvom', 'alligevel', 'men', 'så', 'når', 'da'];
    return list.filter((w) => new RegExp(`(?:^|[^a-zæøå])${w.replace(/\s+/g, '\\s+')}(?:$|[^a-zæøå])`, 'i').test(t));
}

function ensureStyles() {
    if (document.getElementById('pd2-workshop-styles')) return;
    const style = document.createElement('style');
    style.id = 'pd2-workshop-styles';
    style.textContent = `
        .pd2-root {
            max-width: 920px;
            margin: 0 auto;
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
            color: #e2e8f0;
            font-family: 'Outfit', system-ui, -apple-system, sans-serif;
        }
        .pd2-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 16px;
            padding: 1.5rem 1.65rem;
        }
        @media (max-width: 640px) {
            .pd2-card { padding: 1.15rem 1.05rem; }
        }
        .pd2-kicker {
            font-size: 0.74rem;
            font-weight: 700;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            color: #7ec4ce;
            margin-bottom: 0.3rem;
        }
        .pd2-h2 {
            margin: 0 0 0.45rem;
            font-size: 1.34rem;
            font-weight: 700;
            color: #f8fafc;
            line-height: 1.24;
        }
        .pd2-p {
            margin: 0;
            font-size: 0.94rem;
            color: #cbd5e1;
            line-height: 1.62;
            max-width: 70ch;
        }
        .pd2-btn-row {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            align-items: center;
            margin-top: 0.85rem;
        }
        .pd2-pill {
            display: inline-flex;
            align-items: center;
            gap: 0.36rem;
            background: #1a212b;
            color: #cbd5e1;
            border: 1px solid rgba(203, 213, 225, 0.15);
            border-radius: 999px;
            padding: 0.42rem 0.88rem;
            font-size: 0.82rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.15s ease;
        }
        .pd2-pill:hover { border-color: rgba(203, 213, 225, 0.4); color: #f8fafc; }
        .pd2-pill.active { background: #e2e8f0; color: #0f172a; border-color: #e2e8f0; }
        .pd2-primary-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            background: #2b6e78;
            color: #f8fafc;
            border: 1px solid #4c9ba6;
            border-radius: 10px;
            padding: 0.6rem 1.05rem;
            font-size: 0.86rem;
            font-weight: 700;
            cursor: pointer;
            transition: background 0.15s ease;
        }
        .pd2-primary-btn:hover { background: #35838f; }
        .pd2-ghost-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            background: #1a212b;
            color: #cbd5e1;
            border: 1px solid rgba(203, 213, 225, 0.18);
            border-radius: 10px;
            padding: 0.56rem 0.92rem;
            font-size: 0.83rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.15s ease;
        }
        .pd2-ghost-btn:hover { border-color: rgba(203, 213, 225, 0.45); color: #f8fafc; }
        .pd2-inset {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-left: 3px solid #2b6e78;
            border-radius: 12px;
            padding: 1rem 1.15rem;
            margin-top: 0.9rem;
        }
        .pd2-inset.is-gold { border-left-color: #d9a54c; background: rgba(217, 165, 76, 0.06); }
        .pd2-inset.is-ok { border-left-color: #4c9ba6; background: rgba(43, 110, 120, 0.14); }
        .pd2-inset.is-bad { border-left-color: #d96b6b; background: rgba(217, 107, 107, 0.1); }
        .pd2-mark {
            background: rgba(217, 165, 76, 0.22);
            color: #fef3c7;
            padding: 1px 5px;
            border-radius: 4px;
            font-weight: 600;
        }
        .pd2-hl-teal { background: rgba(43, 110, 120, 0.3); border: 1px solid #4c9ba6; color: #f8fafc; padding: 1px 6px; border-radius: 5px; font-weight: 700; }
        .pd2-hl-gold { background: rgba(217, 165, 76, 0.22); border: 1px solid #d9a54c; color: #fef3c7; padding: 1px 6px; border-radius: 5px; font-weight: 700; }
        .pd2-hl-coral { background: rgba(217, 107, 107, 0.2); border: 1px solid #d96b6b; color: #fecaca; padding: 1px 6px; border-radius: 5px; font-weight: 700; }
        .pd2-ex {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 14px;
            padding: 1.1rem 1.2rem;
            margin-top: 1.05rem;
        }
        .pd2-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 0.85rem;
            font-size: 0.88rem;
        }
        .pd2-table th {
            text-align: left;
            padding: 0.6rem 0.7rem;
            color: #7ec4ce;
            border-bottom: 1px solid rgba(203, 213, 225, 0.16);
            font-size: 0.76rem;
            text-transform: uppercase;
            letter-spacing: 0.08em;
        }
        .pd2-table td {
            padding: 0.65rem 0.7rem;
            border-bottom: 1px solid rgba(203, 213, 225, 0.08);
            color: #cbd5e1;
            vertical-align: top;
            line-height: 1.5;
        }
        .pd2-order-item {
            display: flex;
            align-items: center;
            gap: 0.75rem;
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 10px;
            padding: 0.7rem 0.85rem;
            margin-top: 0.5rem;
        }
        .pd2-order-item.is-right { border-color: #4c9ba6; background: rgba(43, 110, 120, 0.16); }
        .pd2-order-item.is-wrong { border-color: #d96b6b; background: rgba(217, 107, 107, 0.1); }
        .pd2-slot-pill {
            display: inline-block;
            min-width: 68px;
            text-align: center;
            padding: 0.1rem 0.55rem;
            border-radius: 6px;
            border: 1px dashed #7ec4ce;
            background: rgba(43, 110, 120, 0.18);
            color: #f8fafc;
            font-weight: 700;
        }
        .pd2-grid-2 {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 0.85rem;
            margin-top: 0.9rem;
        }
        @media (max-width: 720px) {
            .pd2-grid-2 { grid-template-columns: 1fr; }
        }
        .pd2-idea-card {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 12px;
            padding: 0.95rem 1.05rem;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            gap: 0.75rem;
        }
        .pd2-stats-grid {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 0.65rem;
            margin-top: 0.9rem;
        }
        @media (max-width: 640px) {
            .pd2-stats-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        .pd2-stat {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 10px;
            padding: 0.7rem 0.8rem;
            text-align: center;
        }
        .pd2-stat-num { font-size: 1.35rem; font-weight: 800; color: #f8fafc; line-height: 1.1; }
        .pd2-stat-lbl { font-size: 0.72rem; color: #94a3b8; margin-top: 0.25rem; text-transform: uppercase; letter-spacing: 0.06em; }
        .pd2-input, .pd2-textarea {
            width: 100%;
            box-sizing: border-box;
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.18);
            border-radius: 10px;
            color: #f8fafc;
            font-family: inherit;
            font-size: 0.96rem;
            padding: 0.75rem 0.9rem;
            outline: none;
        }
        .pd2-input:focus, .pd2-textarea:focus { border-color: #4c9ba6; }
        .pd2-textarea { min-height: 230px; line-height: 1.65; resize: vertical; }
        .pd2-check-list {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 0.55rem;
            margin-top: 0.85rem;
        }
        @media (max-width: 640px) {
            .pd2-check-list { grid-template-columns: 1fr; }
        }
        .pd2-check-row {
            display: flex;
            align-items: center;
            gap: 0.55rem;
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.12);
            border-radius: 9px;
            padding: 0.55rem 0.75rem;
            font-size: 0.83rem;
            color: #94a3b8;
        }
        .pd2-check-row.done { border-color: #4c9ba6; background: rgba(43, 110, 120, 0.16); color: #f8fafc; }
        .pd2-check-dot {
            width: 18px;
            height: 18px;
            border-radius: 50%;
            border: 1.5px solid rgba(203, 213, 225, 0.35);
            display: inline-flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
        }
        .pd2-check-row.done .pd2-check-dot { background: #2b6e78; border-color: #4c9ba6; color: #f8fafc; }
        .pd2-progress-track {
            height: 8px;
            border-radius: 999px;
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.14);
            overflow: hidden;
            margin-top: 0.55rem;
        }
        .pd2-progress-fill { height: 100%; background: #2b6e78; transition: width 0.25s ease; }
    `;
    document.head.appendChild(style);
}

export function renderPd2TekstflowWorkshop(container, options = {}) {
    const taskId = options.taskId && PD2_TASKS[options.taskId] ? options.taskId : 'spare_penge';
    const { navigateFn, onSendToAiPrompt } = options;
    const task = PD2_TASKS[taskId];

    ensureStyles();
    container.innerHTML = '';

    const saved = loadState(task.storageKey);
    const state = {
        showHighlight: Boolean(saved.showHighlight),
        ex1: saved.ex1 || {},
        phraseTab: saved.phraseTab || 'hilsen',
        order: Array.isArray(saved.order) && saved.order.length === task.orderBlocks.length ? saved.order : [...task.initialOrder],
        orderChecked: Boolean(saved.orderChecked),
        ex3: saved.ex3 || {},
        builderMode: saved.builderMode || 'fordi',
        ex4: saved.ex4 || {},
        ex5: saved.ex5 || {},
        ideaTab: saved.ideaTab || 'hilsen',
        subject: typeof saved.subject === 'string' ? saved.subject : task.defaultSubject,
        body: typeof saved.body === 'string' ? saved.body : '',
        showModel: Boolean(saved.showModel),
        confirmClear: false,
        insertNotice: ''
    };

    const persist = () => saveState(task.storageKey, state);
    const liveRefs = {};

    function updateWorkshopMetrics() {
        const w = countWords(state.body);
        const p = countParagraphs(state.body);
        const s = countSentences(state.body);
        const sigs = findTrafficSignals(state.body);
        const pct = Math.min(100, Math.round((w / 100) * 100));

        if (liveRefs.words) liveRefs.words.textContent = String(w);
        if (liveRefs.paras) liveRefs.paras.textContent = String(p);
        if (liveRefs.sents) liveRefs.sents.textContent = String(s);
        if (liveRefs.conns) liveRefs.conns.textContent = String(sigs.length);
        if (liveRefs.bar) liveRefs.bar.style.width = `${pct}%`;
        if (liveRefs.goalLbl) {
            liveRefs.goalLbl.textContent = w >= 100
                ? `Mål nået! Du har skrevet ${w} ord (krav: minimum 100 ord).`
                : `${w} / 100 ord — mangler ${100 - w} ord for at nå PD2-målet.`;
            liveRefs.goalLbl.style.color = w >= 100 ? '#5eead4' : '#cbd5e1';
        }

        const checks = [
            { id: 'c_hilsen', ok: /\b(hej|kære|tak for)\b/i.test(state.body) && /\b(hilsen|hilsner|ses|snart)\b/i.test(state.body), lbl: 'Venlig hilsen i start + afsked til sidst' },
            { id: 'c_hvordan', ok: task.checkPatterns.hvordan.test(state.body), lbl: 'Svar på styrepunkt 1 (HVORDAN / konkret)' },
            { id: 'c_hvorfor', ok: task.checkPatterns.hvorfor.test(state.body), lbl: 'Svar på styrepunkt 2 (HVORFOR / grunde)' },
            { id: 'c_sigs', ok: sigs.length >= 3, lbl: `Mindst 3 trafiksignaler (du har ${sigs.length})` },
            { id: 'c_q', ok: /\?/.test(state.body), lbl: 'Modspørgsmål til modtageren (?)' },
            { id: 'c_words', ok: w >= 100, lbl: 'Minimum 100 ord nået' }
        ];
        if (liveRefs.checkHost) {
            liveRefs.checkHost.innerHTML = checks.map((c) => `
                <div class="pd2-check-row ${c.ok ? 'done' : ''}">
                    <span class="pd2-check-dot">${c.ok ? ICON_CHECK : ''}</span>
                    <span>${c.lbl}</span>
                </div>
            `).join('');
        }
        if (liveRefs.aiBtn) {
            liveRefs.aiBtn.disabled = w === 0;
            liveRefs.aiBtn.style.opacity = w === 0 ? '0.5' : '1';
        }
    }

    function insertIntoWorkshop(sentence) {
        const trimmed = state.body.trim();
        state.body = trimmed ? `${trimmed} ${sentence}` : sentence;
        state.insertNotice = `Sat ind i dit skriveværksted: «${sentence.slice(0, 52)}${sentence.length > 52 ? '…' : ''}»`;
        persist();
        render();
        const ws = container.querySelector('#pd2-trin-7');
        if (ws) ws.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function render() {
        container.innerHTML = '';
        const root = document.createElement('div');
        root.className = 'pd2-root';

        // HERO + HOP-NAVIGATION
        const hero = document.createElement('section');
        hero.className = 'pd2-card';
        hero.innerHTML = `
            <div class="pd2-kicker">${task.kicker}</div>
            <h2 class="pd2-h2">${task.heroTitle}</h2>
            <p class="pd2-p">${task.heroSubtitle}</p>
            <div class="pd2-btn-row">
                ${[
                    ['pd2-trin-1', '1. Opgaven'],
                    ['pd2-trin-2', '2. De 4 dele'],
                    ['pd2-trin-3', '3. Trafiksignaler'],
                    ['pd2-trin-4', '4. Staccato → flow'],
                    ['pd2-trin-5', '5. Stafet & V2'],
                    ['pd2-trin-6', '6. Idé-bank'],
                    ['pd2-trin-7', '7. Skriv din e-mail']
                ].map(([id, lbl]) => `<button type="button" class="pd2-pill" data-jump="${id}">${lbl}</button>`).join('')}
            </div>
        `;
        hero.querySelectorAll('[data-jump]').forEach((b) => {
            b.onclick = () => {
                const el = root.querySelector('#' + b.dataset.jump);
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            };
        });
        root.appendChild(hero);

        // TRIN 1: OPGAVEN & INDKOMMENDE E-MAIL
        const t1 = document.createElement('section');
        t1.className = 'pd2-card';
        t1.id = 'pd2-trin-1';
        t1.innerHTML = `
            <div class="pd2-kicker">Trin 1 · Læs opgaven og find styrepunkterne</div>
            <h2 class="pd2-h2">Forstå, hvad modtageren spørger om</h2>
            <div class="pd2-inset is-gold">
                <div style="font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#d9a54c;margin-bottom:0.35rem;">Opgaveformulering (PD2)</div>
                <p class="pd2-p" style="color:#f8fafc;">${task.promptLead}</p>
            </div>
            <div class="pd2-inset" style="margin-top:0.9rem;">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.5rem;">
                    <strong style="color:#f8fafc;font-size:0.96rem;">${task.sourceTitle}</strong>
                    <button type="button" class="pd2-pill ${state.showHighlight ? 'active' : ''}" id="pd2-hl-btn">
                        ${state.showHighlight ? 'Skjul styrepunkter' : 'Marker styrepunkter i e-mailen'}
                    </button>
                </div>
                <p class="pd2-p" style="color:#e2e8f0;max-width:none;">${state.showHighlight ? task.sourceHighlighted : task.sourceText}</p>
            </div>
        `;
        t1.querySelector('#pd2-hl-btn').onclick = () => {
            state.showHighlight = !state.showHighlight;
            persist();
            render();
        };

        const ex1Box = document.createElement('div');
        ex1Box.className = 'pd2-ex';
        const r1 = task.ex1.filter((q) => state.ex1[q.id] === q.correct).length;
        ex1Box.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;"><strong style="color:#f8fafc;">Øvelse 1: Har du fanget alle styrepunkter?</strong><span style="font-size:0.8rem;font-weight:700;color:#7ec4ce;">${r1} af ${task.ex1.length} rigtige</span></div>`;
        task.ex1.forEach((q, idx) => {
            const chosen = state.ex1[q.id];
            const isRight = chosen === q.correct;
            const qWrap = document.createElement('div');
            qWrap.style.cssText = 'margin-top:0.85rem;padding-top:0.75rem;border-top:1px solid rgba(203,213,225,0.08);';
            qWrap.innerHTML = `<div style="font-size:0.92rem;font-weight:600;color:#f8fafc;">${idx + 1}. ${q.q}</div>`;
            const row = document.createElement('div');
            row.className = 'pd2-btn-row';
            row.style.marginTop = '0.45rem';
            q.options.forEach((opt, oIdx) => {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = `pd2-pill ${chosen === oIdx ? 'active' : ''}`;
                b.style.borderRadius = '10px';
                b.style.textAlign = 'left';
                b.textContent = opt;
                b.onclick = () => { state.ex1[q.id] = oIdx; persist(); render(); };
                row.appendChild(b);
            });
            qWrap.appendChild(row);
            if (chosen !== undefined) {
                const fb = document.createElement('div');
                fb.className = `pd2-inset ${isRight ? 'is-ok' : 'is-bad'}`;
                fb.style.cssText = 'margin-top:0.5rem;padding:0.55rem 0.8rem;font-size:0.85rem;';
                fb.textContent = isRight ? q.explain : 'Prøv igen — klik evt. på «Marker styrepunkter i e-mailen» ovenfor.';
                qWrap.appendChild(fb);
            }
            ex1Box.appendChild(qWrap);
        });
        t1.appendChild(ex1Box);
        root.appendChild(t1);

        // TRIN 2: E-MAILENS 4 DELE + RÆKKEFØLGEØVELSE
        const t2 = document.createElement('section');
        t2.className = 'pd2-card';
        t2.id = 'pd2-trin-2';
        t2.innerHTML = `
            <div class="pd2-kicker">Trin 2 · E-mailens 4 faste dele (fra 6. Tekstopbygning)</div>
            <h2 class="pd2-h2">Byg e-mailen op i klar rækkefølge</h2>
            <p class="pd2-p">En stærk PD2-e-mail følger altid 4 tydelige afsnit, så læseren let kan se, at du har besvaret både <strong>HVORDAN</strong> og <strong>HVORFOR</strong>.</p>
            <div style="overflow-x:auto;">
                <table class="pd2-table">
                    <thead><tr><th>Del</th><th>Din opgave</th><th>Eksempel</th></tr></thead>
                    <tbody>
                        ${task.partsTable.map(([d, o, e]) => `<tr><td style="color:#f8fafc;font-weight:700;white-space:nowrap;">${d}</td><td>${o}</td><td style="color:#94a3b8;">${e}</td></tr>`).join('')}
                    </tbody>
                </table>
            </div>
        `;

        // Sætningsstøtte-faner
        const phraseBox = document.createElement('div');
        phraseBox.className = 'pd2-ex';
        phraseBox.innerHTML = `<strong style="color:#f8fafc;">Sætningsstøtte til de 4 dele</strong>`;
        const pTabs = document.createElement('div');
        pTabs.className = 'pd2-btn-row';
        Object.entries(task.phraseTabs).forEach(([k, v]) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = `pd2-pill ${state.phraseTab === k ? 'active' : ''}`;
            b.textContent = v.label;
            b.onclick = () => { state.phraseTab = k; persist(); render(); };
            pTabs.appendChild(b);
        });
        phraseBox.appendChild(pTabs);
        const curPhrase = task.phraseTabs[state.phraseTab] || Object.values(task.phraseTabs)[0];
        const pList = document.createElement('ul');
        pList.style.cssText = 'margin:0.75rem 0 0;padding-left:1.2rem;color:#cbd5e1;font-size:0.9rem;line-height:1.65;';
        pList.innerHTML = curPhrase.items.map((it) => `<li>${it}</li>`).join('');
        phraseBox.appendChild(pList);
        t2.appendChild(phraseBox);

        // Øvelse 2: Rækkefølge
        const ex2 = document.createElement('div');
        ex2.className = 'pd2-ex';
        const correctIds = task.orderBlocks.map((b) => b.id);
        const orderMatches = state.order.filter((id, i) => id === correctIds[i]).length;
        ex2.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
                <strong style="color:#f8fafc;">Øvelse 2: Sæt e-mailens 5 dele i rigtig rækkefølge</strong>
                <span style="font-size:0.8rem;color:#7ec4ce;font-weight:700;">${state.orderChecked ? `${orderMatches} af ${correctIds.length} på rette plads` : 'Brug Op / Ned'}</span>
            </div>
        `;
        state.order.forEach((id, idx) => {
            const block = task.orderBlocks.find((b) => b.id === id);
            if (!block) return;
            const cls = state.orderChecked ? (id === correctIds[idx] ? 'is-right' : 'is-wrong') : '';
            const row = document.createElement('div');
            row.className = `pd2-order-item ${cls}`;
            row.innerHTML = `
                <span style="font-size:0.8rem;font-weight:800;color:#7ec4ce;min-width:22px;">${idx + 1}.</span>
                <div style="flex:1;">
                    <div style="font-size:0.74rem;text-transform:uppercase;letter-spacing:0.07em;color:#94a3b8;font-weight:700;">${block.role}</div>
                    <div style="font-size:0.9rem;color:#f8fafc;margin-top:2px;">${block.text}</div>
                </div>
                <div style="display:flex;gap:0.3rem;">
                    <button type="button" class="pd2-ghost-btn" data-mv="-1" style="padding:0.35rem 0.5rem;" ${idx === 0 ? 'disabled' : ''}>${ICON_UP}</button>
                    <button type="button" class="pd2-ghost-btn" data-mv="1" style="padding:0.35rem 0.5rem;" ${idx === state.order.length - 1 ? 'disabled' : ''}>${ICON_DOWN}</button>
                </div>
            `;
            row.querySelectorAll('[data-mv]').forEach((mb) => {
                mb.onclick = () => {
                    const dir = Number(mb.dataset.mv);
                    const next = idx + dir;
                    if (next < 0 || next >= state.order.length) return;
                    const arr = [...state.order];
                    [arr[idx], arr[next]] = [arr[next], arr[idx]];
                    state.order = arr;
                    state.orderChecked = false;
                    persist();
                    render();
                };
            });
            ex2.appendChild(row);
        });
        const ex2Btns = document.createElement('div');
        ex2Btns.className = 'pd2-btn-row';
        const chkBtn = document.createElement('button');
        chkBtn.type = 'button';
        chkBtn.className = 'pd2-primary-btn';
        chkBtn.textContent = 'Tjek rækkefølgen';
        chkBtn.onclick = () => { state.orderChecked = true; persist(); render(); };
        ex2Btns.appendChild(chkBtn);
        const resetOrderBtn = document.createElement('button');
        resetOrderBtn.type = 'button';
        resetOrderBtn.className = 'pd2-ghost-btn';
        resetOrderBtn.textContent = 'Bland igen';
        resetOrderBtn.onclick = () => { state.order = [...task.initialOrder]; state.orderChecked = false; persist(); render(); };
        ex2Btns.appendChild(resetOrderBtn);
        ex2.appendChild(ex2Btns);
        t2.appendChild(ex2);
        root.appendChild(t2);

        // TRIN 3: TEKSTENS TRAFIKSIGNALER (SVG + ØVELSE 3A + ØVELSE 3B)
        const t3 = document.createElement('section');
        t3.className = 'pd2-card';
        t3.id = 'pd2-trin-3';
        const tr = task.svgTraffic;
        t3.innerHTML = `
            <div class="pd2-kicker">Trin 3 · Tekstens trafiksignaler (fra 8. Tekstens trafik og tekstflow)</div>
            <h2 class="pd2-h2">Styr læseren med tydelige trafiksignaler</h2>
            <p class="pd2-p">I en PD2-tekst leder trafiksignalerne læseren sikkert fra handling til grund og konsekvens: <strong>og</strong> (ligeud), <strong>men</strong> (sving), <strong>fordi</strong> (årsag), <strong>derfor / så</strong> (konsekvens), <strong>selvom … alligevel</strong> (trods) og <strong>når / da</strong> (tid).</p>
            <div style="margin-top:0.9rem;background:#101419;border:1px solid rgba(203,213,225,0.14);border-radius:12px;padding:0.95rem;">
                <svg viewBox="0 0 760 220" width="100%" role="img" aria-label="Tekstens trafiksignaler i PD2">
                    <rect x="8" y="10" width="270" height="58" rx="8" fill="rgba(43,110,120,0.18)" stroke="#4c9ba6" stroke-width="1.5"/>
                    <text x="20" y="34" fill="#7ec4ce" font-size="11" font-weight="700">1. FØLGE / ÅRSAG</text>
                    <text x="20" y="54" fill="#f8fafc" font-size="12.5" font-weight="600">${tr.line1Left}</text>
                    <rect x="292" y="23" width="84" height="30" rx="15" fill="#2b6e78"/>
                    <text x="334" y="42" text-anchor="middle" fill="#f8fafc" font-size="12.5" font-weight="700">${tr.line1Signal}</text>
                    <rect x="392" y="10" width="360" height="58" rx="8" fill="rgba(217,165,76,0.12)" stroke="#d9a54c" stroke-width="1.5"/>
                    <text x="406" y="44" fill="#f8fafc" font-size="13" font-weight="600">${tr.line1Right}</text>

                    <rect x="8" y="82" width="270" height="58" rx="8" fill="rgba(43,110,120,0.18)" stroke="#4c9ba6" stroke-width="1.5"/>
                    <text x="20" y="106" fill="#7ec4ce" font-size="11" font-weight="700">2. SVING / MODSÆTNING</text>
                    <text x="20" y="126" fill="#f8fafc" font-size="12.5" font-weight="600">${tr.line2Left}</text>
                    <rect x="292" y="95" width="84" height="30" rx="15" fill="#d9a54c"/>
                    <text x="334" y="114" text-anchor="middle" fill="#0f172a" font-size="12.5" font-weight="700">${tr.line2Signal}</text>
                    <rect x="392" y="82" width="360" height="58" rx="8" fill="rgba(217,107,107,0.12)" stroke="#d96b6b" stroke-width="1.5"/>
                    <text x="406" y="116" fill="#f8fafc" font-size="13" font-weight="600">${tr.line2Right}</text>

                    <rect x="8" y="154" width="270" height="58" rx="8" fill="rgba(217,107,107,0.12)" stroke="#d96b6b" stroke-width="1.5"/>
                    <text x="20" y="178" fill="#fecaca" font-size="11" font-weight="700">3. KONSEKVENS / GENNEMBRUD</text>
                    <text x="20" y="198" fill="#f8fafc" font-size="12.5" font-weight="600">${tr.line3Left}</text>
                    <rect x="292" y="167" width="84" height="30" rx="15" fill="#1a212b" stroke="#5eead4" stroke-width="1.5"/>
                    <text x="334" y="186" text-anchor="middle" fill="#5eead4" font-size="12.5" font-weight="700">${tr.line3Signal}</text>
                    <rect x="392" y="154" width="360" height="58" rx="8" fill="rgba(43,110,120,0.22)" stroke="#5eead4" stroke-width="1.5"/>
                    <text x="406" y="188" fill="#f8fafc" font-size="13" font-weight="600">${tr.line3Right}</text>
                </svg>
            </div>
        `;
        if (typeof navigateFn === 'function') {
            const linkRow = document.createElement('div');
            linkRow.className = 'pd2-btn-row';
            const goTf = document.createElement('button');
            goTf.type = 'button';
            goTf.className = 'pd2-ghost-btn';
            goTf.innerHTML = `<span>Åbn «8. Tekstens trafik og tekstflow» for mere træning</span>${ICON_ARROW_RIGHT}`;
            goTf.onclick = () => navigateFn('konjunktioner_tekstflow');
            linkRow.appendChild(goTf);
            t3.appendChild(linkRow);
        }

        // Øvelse 3A
        const ex3 = document.createElement('div');
        ex3.className = 'pd2-ex';
        const r3 = task.ex3.filter((q) => state.ex3[q.id] === q.correct).length;
        ex3.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;"><strong style="color:#f8fafc;">Øvelse 3A (Duel): Vælg det rigtige trafiksignal</strong><span style="font-size:0.8rem;font-weight:700;color:#7ec4ce;">${r3} af ${task.ex3.length} rigtige</span></div>`;
        task.ex3.forEach((q, idx) => {
            const chosen = state.ex3[q.id];
            const isRight = chosen === q.correct;
            const slotVal = chosen !== undefined ? q.options[chosen] : '_____';
            const qBox = document.createElement('div');
            qBox.style.cssText = 'margin-top:0.85rem;padding-top:0.75rem;border-top:1px solid rgba(203,213,225,0.08);';
            qBox.innerHTML = `<div style="font-size:0.94rem;color:#f8fafc;font-weight:600;">${idx + 1}. ${q.before ? `${q.before} ` : ''}<span class="pd2-slot-pill">${slotVal}</span> ${q.after}</div>`;
            const row = document.createElement('div');
            row.className = 'pd2-btn-row';
            row.style.marginTop = '0.45rem';
            q.options.forEach((opt, oIdx) => {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = `pd2-pill ${chosen === oIdx ? 'active' : ''}`;
                b.textContent = opt;
                b.onclick = () => { state.ex3[q.id] = oIdx; persist(); render(); };
                row.appendChild(b);
            });
            qBox.appendChild(row);
            if (chosen !== undefined) {
                const fb = document.createElement('div');
                fb.className = `pd2-inset ${isRight ? 'is-ok' : 'is-bad'}`;
                fb.style.cssText = 'margin-top:0.5rem;padding:0.55rem 0.8rem;font-size:0.85rem;';
                fb.textContent = isRight ? q.explain : 'Ikke helt. Tænk over retningen: er det årsag, følge, sving eller vane?';
                qBox.appendChild(fb);
            }
            ex3.appendChild(qBox);
        });
        t3.appendChild(ex3);

        // Øvelse 3B: Sætningsvender
        const bWrap = document.createElement('div');
        bWrap.className = 'pd2-ex';
        bWrap.innerHTML = `<strong style="color:#f8fafc;">Øvelse 3B: Se hvordan sætningen vender med forskellige trafiksignaler</strong>`;
        const bRow = document.createElement('div');
        bRow.className = 'pd2-btn-row';
        [['fordi', 'Brug «fordi»'], ['derfor', 'Brug «derfor»'], ['saa', 'Brug «så»'], ['selvom', 'Brug «selvom … alligevel»']].forEach(([m, lbl]) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = `pd2-pill ${state.builderMode === m ? 'active' : ''}`;
            b.textContent = lbl;
            b.onclick = () => { state.builderMode = m; persist(); render(); };
            bRow.appendChild(b);
        });
        bWrap.appendChild(bRow);
        const bm = task.builderModes[state.builderMode] || task.builderModes.fordi;
        const bOut = document.createElement('div');
        bOut.className = 'pd2-inset';
        bOut.innerHTML = `<div style="font-size:1.02rem;color:#f8fafc;line-height:1.55;">${bm.sentence}</div><div style="font-size:0.84rem;color:#94a3b8;margin-top:0.45rem;">${bm.rule}</div>`;
        bWrap.appendChild(bOut);
        t3.appendChild(bWrap);
        root.appendChild(t3);

        // TRIN 4: FRA STACCATO TIL FLYDENDE PD2-FLOW + TRAFIKPROP-ØVELSE
        const t4 = document.createElement('section');
        t4.className = 'pd2-card';
        t4.id = 'pd2-trin-4';
        t4.innerHTML = `
            <div class="pd2-kicker">Trin 4 · Fra staccato til flydende flow</div>
            <h2 class="pd2-h2">Løs trafikproppen i korte «Jeg … Jeg …»-sætninger</h2>
            <p class="pd2-p">Mange PD2-tekster falder i staccato-fælden med mange korte sætninger i træk. Sammenlign før og efter — og løs de 5 trafikpropper nedenfor.</p>
            <div class="pd2-grid-2">
                <div class="pd2-inset is-bad" style="margin-top:0;">
                    <div style="font-size:0.74rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#fecaca;margin-bottom:0.35rem;">Staccato (hakket rytme)</div>
                    <p class="pd2-p" style="font-size:0.89rem;color:#e2e8f0;">${task.staccatoBad}</p>
                </div>
                <div class="pd2-inset is-ok" style="margin-top:0;">
                    <div style="font-size:0.74rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#5eead4;margin-bottom:0.35rem;">Flydende PD2-flow</div>
                    <p class="pd2-p" style="font-size:0.89rem;color:#f8fafc;">${task.staccatoGood}</p>
                </div>
            </div>
        `;
        const ex4 = document.createElement('div');
        ex4.className = 'pd2-ex';
        const r4 = task.ex4.filter((q) => state.ex4[q.id] === q.correct).length;
        ex4.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;"><strong style="color:#f8fafc;">Øvelse 4 (Trafikprop): Find den rigtige løsning</strong><span style="font-size:0.8rem;font-weight:700;color:#7ec4ce;">${r4} af ${task.ex4.length} rigtige</span></div>`;
        task.ex4.forEach((q, idx) => {
            const chosen = state.ex4[q.id];
            const isRight = chosen === q.correct;
            const qBox = document.createElement('div');
            qBox.style.cssText = 'margin-top:0.85rem;padding-top:0.75rem;border-top:1px solid rgba(203,213,225,0.08);';
            qBox.innerHTML = `<div style="font-size:0.93rem;color:#f8fafc;font-weight:600;">${idx + 1}. ${q.before}</div>`;
            const row = document.createElement('div');
            row.className = 'pd2-btn-row';
            row.style.marginTop = '0.45rem';
            q.options.forEach((opt, oIdx) => {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = `pd2-pill ${chosen === oIdx ? 'active' : ''}`;
                b.style.borderRadius = '10px';
                b.style.textAlign = 'left';
                b.textContent = opt;
                b.onclick = () => { state.ex4[q.id] = oIdx; persist(); render(); };
                row.appendChild(b);
            });
            qBox.appendChild(row);
            if (chosen !== undefined) {
                const fb = document.createElement('div');
                fb.className = `pd2-inset ${isRight ? 'is-ok' : 'is-bad'}`;
                fb.style.cssText = 'margin-top:0.5rem;padding:0.55rem 0.8rem;font-size:0.85rem;';
                fb.textContent = isRight ? q.explain : 'Ikke helt — tjek både V2-ordstilling og trafiksignalets betydning.';
                qBox.appendChild(fb);
            }
            ex4.appendChild(qBox);
        });
        t4.appendChild(ex4);
        root.appendChild(t4);

        // TRIN 5: GREBET STAFET & V2
        const t5 = document.createElement('section');
        t5.className = 'pd2-card';
        t5.id = 'pd2-trin-5';
        t5.innerHTML = `
            <div class="pd2-kicker">Trin 5 · Grebet stafet &amp; tidsskift (da vs. når)</div>
            <h2 class="pd2-h2">Lad næste sætning gribe et ord fra den forrige</h2>
            <p class="pd2-p">Når du griber et kendt ord fra slutningen af forrige sætning (stafetten) — og husker forskellen på <strong>da</strong> (én gang i fortiden) og <strong>når</strong> (vane/fremtid) — hænger hele e-mailen naturligt sammen.</p>
            <div class="pd2-grid-2">
                <div class="pd2-inset is-bad" style="margin-top:0;">
                    <div style="font-size:0.74rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#fecaca;margin-bottom:0.35rem;">Tabt stafet</div>
                    <p class="pd2-p" style="font-size:0.89rem;color:#e2e8f0;">${task.relayExampleBad}</p>
                </div>
                <div class="pd2-inset is-ok" style="margin-top:0;">
                    <div style="font-size:0.74rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#5eead4;margin-bottom:0.35rem;">Grebet stafet</div>
                    <p class="pd2-p" style="font-size:0.89rem;color:#f8fafc;">${task.relayExampleGood}</p>
                </div>
            </div>
        `;
        const ex5 = document.createElement('div');
        ex5.className = 'pd2-ex';
        const r5 = task.ex5.filter((q) => state.ex5[q.id] === q.correct).length;
        ex5.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;"><strong style="color:#f8fafc;">Øvelse 5: Grib stafetten &amp; hold styr på V2 / tid</strong><span style="font-size:0.8rem;font-weight:700;color:#7ec4ce;">${r5} af ${task.ex5.length} rigtige</span></div>`;
        task.ex5.forEach((q, idx) => {
            const chosen = state.ex5[q.id];
            const isRight = chosen === q.correct;
            const qBox = document.createElement('div');
            qBox.style.cssText = 'margin-top:0.85rem;padding-top:0.75rem;border-top:1px solid rgba(203,213,225,0.08);';
            qBox.innerHTML = `<div style="font-size:0.93rem;color:#f8fafc;font-weight:600;">${idx + 1}. ${q.s1}</div>`;
            const row = document.createElement('div');
            row.className = 'pd2-btn-row';
            row.style.marginTop = '0.45rem';
            q.options.forEach((opt, oIdx) => {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = `pd2-pill ${chosen === oIdx ? 'active' : ''}`;
                b.style.borderRadius = '10px';
                b.style.textAlign = 'left';
                b.textContent = opt;
                b.onclick = () => { state.ex5[q.id] = oIdx; persist(); render(); };
                row.appendChild(b);
            });
            qBox.appendChild(row);
            if (chosen !== undefined) {
                const fb = document.createElement('div');
                fb.className = `pd2-inset ${isRight ? 'is-ok' : 'is-bad'}`;
                fb.style.cssText = 'margin-top:0.5rem;padding:0.55rem 0.8rem;font-size:0.85rem;';
                fb.textContent = isRight ? q.explain : 'Ikke helt — kig efter hvilken mulighed der griber tråden eller følger V2/tidsreglen.';
                qBox.appendChild(fb);
            }
            ex5.appendChild(qBox);
        });
        t5.appendChild(ex5);
        root.appendChild(t5);

        // TRIN 6: IDÉ-BANK PR. STYREPUNKT
        const t6 = document.createElement('section');
        t6.className = 'pd2-card';
        t6.id = 'pd2-trin-6';
        t6.innerHTML = `
            <div class="pd2-kicker">Trin 6 · Idé-bank til de 4 dele</div>
            <h2 class="pd2-h2">Hent sætninger direkte ind i dit skriveværksted</h2>
            <p class="pd2-p">Vælg en af de 4 dele af e-mailen og klik på en sætning for at sætte den direkte ind i dit eget udkast i Trin 7.</p>
        `;
        const iTabs = document.createElement('div');
        iTabs.className = 'pd2-btn-row';
        Object.entries(task.ideaTabs).forEach(([k, v]) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = `pd2-pill ${state.ideaTab === k ? 'active' : ''}`;
            b.textContent = v.label;
            b.onclick = () => { state.ideaTab = k; persist(); render(); };
            iTabs.appendChild(b);
        });
        t6.appendChild(iTabs);

        const curIdea = task.ideaTabs[state.ideaTab] || Object.values(task.ideaTabs)[0];
        const iGrid = document.createElement('div');
        iGrid.className = 'pd2-grid-2';
        curIdea.cards.forEach((card) => {
            const cEl = document.createElement('div');
            cEl.className = 'pd2-idea-card';
            cEl.innerHTML = `
                <div>
                    <div style="font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#7ec4ce;margin-bottom:0.3rem;">${card.title}</div>
                    <div style="font-size:0.93rem;color:#f8fafc;line-height:1.55;">${card.text}</div>
                </div>
            `;
            const insBtn = document.createElement('button');
            insBtn.type = 'button';
            insBtn.className = 'pd2-ghost-btn';
            insBtn.style.alignSelf = 'flex-start';
            insBtn.innerHTML = `${ICON_PLUS}<span>Sæt denne sætning ind i mit skriveværksted</span>`;
            insBtn.onclick = () => insertIntoWorkshop(card.text);
            cEl.appendChild(insBtn);
            iGrid.appendChild(cEl);
        });
        t6.appendChild(iGrid);
        root.appendChild(t6);

        // TRIN 7: SKRIVEVÆRKSTED
        const t7 = document.createElement('section');
        t7.className = 'pd2-card';
        t7.id = 'pd2-trin-7';
        t7.innerHTML = `
            <div class="pd2-kicker">Trin 7 · Dit PD2-skriveværksted</div>
            <h2 class="pd2-h2">Skriv hele din e-mail (minimum 100 ord)</h2>
            <p class="pd2-p">Din tekst gemmes automatisk lokalt i browseren. Brug tjeklisten nedenfor til at se, om alle PD2-krav er opfyldt.</p>
        `;

        if (state.insertNotice) {
            const note = document.createElement('div');
            note.className = 'pd2-inset is-ok';
            note.style.cssText = 'margin-top:0.75rem;padding:0.55rem 0.85rem;font-size:0.84rem;display:flex;justify-content:space-between;align-items:center;gap:0.5rem;';
            note.innerHTML = `<span>${state.insertNotice}</span>`;
            const closeN = document.createElement('button');
            closeN.type = 'button';
            closeN.className = 'pd2-ghost-btn';
            closeN.style.padding = '0.25rem 0.55rem';
            closeN.textContent = 'OK';
            closeN.onclick = () => { state.insertNotice = ''; render(); };
            note.appendChild(closeN);
            t7.appendChild(note);
        }

        // Stats
        const stats = document.createElement('div');
        stats.className = 'pd2-stats-grid';
        stats.innerHTML = `
            <div class="pd2-stat"><div class="pd2-stat-num" id="pd2-s-words">0</div><div class="pd2-stat-lbl">Ord (mål: 100+)</div></div>
            <div class="pd2-stat"><div class="pd2-stat-num" id="pd2-s-paras">0</div><div class="pd2-stat-lbl">Afsnit</div></div>
            <div class="pd2-stat"><div class="pd2-stat-num" id="pd2-s-sents">0</div><div class="pd2-stat-lbl">Sætninger</div></div>
            <div class="pd2-stat"><div class="pd2-stat-num" id="pd2-s-conns">0</div><div class="pd2-stat-lbl">Trafiksignaler</div></div>
        `;
        t7.appendChild(stats);

        const goalWrap = document.createElement('div');
        goalWrap.style.marginTop = '0.7rem';
        goalWrap.innerHTML = `
            <div id="pd2-goal-lbl" style="font-size:0.83rem;font-weight:600;color:#cbd5e1;"></div>
            <div class="pd2-progress-track"><div class="pd2-progress-fill" id="pd2-goal-bar" style="width:0%;"></div></div>
        `;
        t7.appendChild(goalWrap);

        // Starter chips
        const chipsWrap = document.createElement('div');
        chipsWrap.style.marginTop = '0.9rem';
        chipsWrap.innerHTML = `<div style="font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#7ec4ce;margin-bottom:0.35rem;">Hurtige sætningstartere (klik for at tilføje)</div>`;
        const chipRow = document.createElement('div');
        chipRow.className = 'pd2-btn-row';
        chipRow.style.marginTop = '0';
        task.starterChips.forEach((chip) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'pd2-pill';
            b.textContent = chip;
            b.onclick = () => {
                const trimmed = state.body.trim();
                state.body = trimmed ? `${trimmed} ${chip} ` : `${chip} `;
                persist();
                if (liveRefs.bodyInp) {
                    liveRefs.bodyInp.value = state.body;
                    liveRefs.bodyInp.focus();
                }
                updateWorkshopMetrics();
            };
            chipRow.appendChild(b);
        });
        chipsWrap.appendChild(chipRow);
        t7.appendChild(chipsWrap);

        // Subject + Textarea
        const editorWrap = document.createElement('div');
        editorWrap.style.cssText = 'display:flex;flex-direction:column;gap:0.65rem;margin-top:0.9rem;';
        const subjInp = document.createElement('input');
        subjInp.type = 'text';
        subjInp.className = 'pd2-input';
        subjInp.placeholder = 'Emnelinje til din e-mail…';
        subjInp.value = state.subject;
        subjInp.oninput = () => { state.subject = subjInp.value; persist(); };
        editorWrap.appendChild(subjInp);

        const bodyInp = document.createElement('textarea');
        bodyInp.className = 'pd2-textarea';
        bodyInp.placeholder = 'Skriv din e-mail her — husk hilsen, svar på begge spørgsmål og et modspørgsmål til sidst…';
        bodyInp.value = state.body;
        bodyInp.oninput = () => {
            state.body = bodyInp.value;
            persist();
            updateWorkshopMetrics();
        };
        editorWrap.appendChild(bodyInp);
        t7.appendChild(editorWrap);

        // Tjekliste
        const checkHost = document.createElement('div');
        checkHost.className = 'pd2-check-list';
        t7.appendChild(checkHost);

        // Handlingsknapper
        const actRow = document.createElement('div');
        actRow.className = 'pd2-btn-row';
        actRow.style.marginTop = '1rem';

        const copyBtn = document.createElement('button');
        copyBtn.type = 'button';
        copyBtn.className = 'pd2-primary-btn';
        copyBtn.innerHTML = `${ICON_COPY}<span>Kopiér e-mail</span>`;
        copyBtn.onclick = async () => {
            const full = `Emne: ${state.subject}\n\n${state.body}`.trim();
            try { await navigator.clipboard.writeText(full); } catch { /* ignore */ }
            copyBtn.innerHTML = `${ICON_CHECK}<span>Kopieret!</span>`;
            setTimeout(() => { copyBtn.innerHTML = `${ICON_COPY}<span>Kopiér e-mail</span>`; }, 1800);
        };
        actRow.appendChild(copyBtn);

        if (typeof onSendToAiPrompt === 'function') {
            const aiBtn = document.createElement('button');
            aiBtn.type = 'button';
            aiBtn.className = 'pd2-primary-btn';
            aiBtn.style.background = '#1e3a44';
            aiBtn.innerHTML = `<span>Send til AI-hjælp</span>${ICON_ARROW_RIGHT}`;
            aiBtn.onclick = () => {
                const full = `Emne: ${state.subject}\n\n${state.body}`.trim();
                if (full) onSendToAiPrompt(full);
            };
            liveRefs.aiBtn = aiBtn;
            actRow.appendChild(aiBtn);
        }

        const dlBtn = document.createElement('button');
        dlBtn.type = 'button';
        dlBtn.className = 'pd2-ghost-btn';
        dlBtn.innerHTML = `${ICON_DOWNLOAD}<span>Hent som .txt</span>`;
        dlBtn.onclick = () => {
            const full = `Emne: ${state.subject}\n\n${state.body}`.trim();
            const blob = new Blob([full], { type: 'text/plain;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `pd2_${task.id}.txt`;
            a.click();
            URL.revokeObjectURL(url);
        };
        actRow.appendChild(dlBtn);

        const modelBtn = document.createElement('button');
        modelBtn.type = 'button';
        modelBtn.className = 'pd2-ghost-btn';
        modelBtn.innerHTML = `${ICON_EYE}<span>${state.showModel ? 'Skjul modelbesvarelse' : 'Vis modelbesvarelse'}</span>`;
        modelBtn.onclick = () => { state.showModel = !state.showModel; persist(); render(); };
        actRow.appendChild(modelBtn);

        const clrBtn = document.createElement('button');
        clrBtn.type = 'button';
        clrBtn.className = 'pd2-ghost-btn';
        clrBtn.innerHTML = `${ICON_TRASH}<span>${state.confirmClear ? 'Klik igen for at slette' : 'Ryd tekst'}</span>`;
        if (state.confirmClear) {
            clrBtn.style.borderColor = '#d96b6b';
            clrBtn.style.color = '#fecaca';
        }
        clrBtn.onclick = () => {
            if (!state.confirmClear) {
                state.confirmClear = true;
                render();
            } else {
                state.body = '';
                state.confirmClear = false;
                persist();
                render();
            }
        };
        actRow.appendChild(clrBtn);
        t7.appendChild(actRow);

        if (state.showModel) {
            const mBox = document.createElement('div');
            mBox.className = 'pd2-inset is-gold';
            mBox.style.marginTop = '0.9rem';
            mBox.innerHTML = `
                <div style="font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#d9a54c;margin-bottom:0.4rem;">Autentisk modelbesvarelse (fra 6. Tekstopbygning)</div>
                <pre style="margin:0;white-space:pre-wrap;font-family:inherit;font-size:0.91rem;color:#f8fafc;line-height:1.62;">${task.modelText}</pre>
            `;
            t7.appendChild(mBox);
        }

        root.appendChild(t7);
        container.appendChild(root);

        liveRefs.words = stats.querySelector('#pd2-s-words');
        liveRefs.paras = stats.querySelector('#pd2-s-paras');
        liveRefs.sents = stats.querySelector('#pd2-s-sents');
        liveRefs.conns = stats.querySelector('#pd2-s-conns');
        liveRefs.bar = goalWrap.querySelector('#pd2-goal-bar');
        liveRefs.goalLbl = goalWrap.querySelector('#pd2-goal-lbl');
        liveRefs.checkHost = checkHost;
        liveRefs.bodyInp = bodyInp;

        updateWorkshopMetrics();
    }

    render();
}
