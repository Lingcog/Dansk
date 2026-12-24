/**
 * SmokWawelskiHverdagWorkshop.js
 *
 * Underflade til "Smok Wawelski": "Fra Eventyr til Hverdag"
 * 6 hverdags-personer (ala traen_sporgsmal_menu), som overfører eventyrets verber,
 * adjektiver, adverbier, pronominer og sammenhængsord til brugbare hverdagssætninger.
 * - Uden lyd (efter ønske)
 * - Nordisk minimalisme, 0 emojis, kun monokrome SVG-ikoner
 * - Følger @andersen 3-trins oversættelsesbalance (fokusord-gloser i feedback ved DA-støtte)
 */

const STORAGE_KEY = 'sw_hverdag_workshop_v1';

const ICONS = {
    home: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/></svg>`,
    work: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>`,
    train: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16"/><path d="M8 18l-2 3"/><path d="M16 18l2 3"/><circle cx="8.5" cy="14.5" r="1"/><circle cx="15.5" cy="14.5" r="1"/></svg>`,
    bag: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
    users: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    moon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    backpack: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/><path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M8 14h8"/></svg>`,
    check: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    back: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
    swap: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>`
};

// De 24 hverdags-guldord fra Smok Wawelski Del 1
const BACKPACK_GROUPS = [
    {
        label: 'Verber',
        color: '#fca5a5',
        words: [
            { pl: 'mieszkał', da: 'boede', trackId: 'marek' },
            { pl: 'wychodził', da: 'gik ud', trackId: 'anna' },
            { pl: 'stał', da: 'stod', trackId: 'piotr' },
            { pl: 'zjadał', da: 'spiste', trackId: 'kasia' },
            { pl: 'biegli', da: 'løb', trackId: 'tomasz' },
            { pl: 'śpi', da: 'sover', trackId: 'ewa' }
        ]
    },
    {
        label: 'Adjektiver',
        color: '#fcd34d',
        words: [
            { pl: 'spokojne', da: 'rolig', trackId: 'marek' },
            { pl: 'ciężkie', da: 'tunge', trackId: 'marek' },
            { pl: 'wysoki', da: 'høj', trackId: 'piotr' },
            { pl: 'głodny', da: 'sulten', trackId: 'kasia' },
            { pl: 'ciemna', da: 'mørk', trackId: 'ewa' },
            { pl: 'smutny', da: 'trist', trackId: 'ewa' }
        ]
    },
    {
        label: 'Adverbier',
        color: '#7dd3fc',
        words: [
            { pl: 'blisko', da: 'tæt på', trackId: 'marek' },
            { pl: 'codziennie', da: 'hver dag', trackId: 'anna' },
            { pl: 'szybko', da: 'hurtigt', trackId: 'anna' },
            { pl: 'jednak', da: 'dog', trackId: 'piotr' },
            { pl: 'zawsze', da: 'altid', trackId: 'kasia' },
            { pl: 'głośno', da: 'højt', trackId: 'tomasz' }
        ]
    },
    {
        label: 'Sammenhængsord',
        color: '#c4b5fd',
        words: [
            { pl: 'więc', da: 'så / derfor', trackId: 'marek' },
            { pl: 'bo', da: 'for / fordi', trackId: 'anna' },
            { pl: 'ale', da: 'men', trackId: 'piotr' },
            { pl: 'i', da: 'og', trackId: 'kasia' },
            { pl: 'kiedy', da: 'når / da', trackId: 'tomasz' },
            { pl: 'a', da: 'og / mens', trackId: 'tomasz' }
        ]
    }
];

const HVERDAG_TRACKS = [
    {
        id: 'marek',
        person: 'Marek',
        titlePl: 'Mieszkanie i sąsiedzi',
        titleDa: 'Bolig & naboer',
        icon: ICONS.home,
        accent: '#7ec4ce',
        transferWords: ['mieszkał', 'blisko', 'spokojnie', 'ciężkie', 'więc'],
        storyIntroPl: 'Marek mieszkał w małym, spokojnym mieszkaniu blisko parku. Sąsiedzi żyli tam bardzo spokojnie, więc Marek zawsze dobrze spał. Wieczorem zamykał ciężkie drzwi na klucz.',
        storyIntroDa: 'Marek bor i en rolig lejlighed tæt på parken. Læg mærke til ordene fra eventyret: **mieszkał**, **blisko**, **spokojnie**, **więc**, **zamykał ciężkie drzwi**.',
        // Trin 1: Skift kulissen (Ordspejlet)
        mirror: {
            fairyQuote: 'W pięknym **zamku** mieszkał mądry **król**, więc ludzie żyli tam bardzo spokojnie.',
            everydayTemplate: 'W małym ___ mieszkał mój **sąsiad**, więc rano było tam bardzo spokojnie.',
            promptDa: 'Skift eventyr-kulissen (**zamek**) ud med det rigtige hverdagssubstantiv i lokativ:',
            promptPl: 'Zamień słowo z baśni (**zamek**) na słowo z codziennego życia:',
            options: ['mieszkaniu', 'smoku', 'jaskini', 'ogon'],
            correct: 0,
            feedbackPl: 'Tak! »W małym **mieszkaniu** mieszkał mój sąsiad, więc rano było tam bardzo spokojnie.«',
            feedbackDa: 'Rigtigt! **mieszkaniu** (lejlighed, lokativ) erstatter slottet - resten kender du allerede: **mieszkał** (boede), **więc** (så/derfor), **spokojnie** (roligt).'
        },
        // Trin 2: Byg hverdagssætningen (Klodser i 4 chunks med roller)
        builder: {
            instructionDa: 'Byg en polsk hverdagssætning om Mareks bolig (klik på de 4 klodser i rækkefølge):',
            instructionPl: 'Ułóż codzienne zdanie o mieszkaniu Marka:',
            meaningDa: 'Marek boede tæt på parken, så han sov roligt.',
            chunks: [
                { text: 'Marek', role: 'sub', slotLabel: '1. Hvem' },
                { text: 'mieszkał', role: 'vrb', slotLabel: '2. Handling' },
                { text: 'blisko parku,', role: 'adv', slotLabel: '3. Sted' },
                { text: 'więc spał spokojnie.', role: 'konj', slotLabel: '4. Følge' }
            ],
            shuffleOrder: [2, 0, 3, 1],
            feedbackPl: 'Świetnie! »Marek mieszkał blisko parku, więc spał spokojnie.«',
            feedbackDa: 'Flot! **Marek mieszkał** (Marek boede) **blisko parku** (tæt på parken), **więc** (så/derfor) **spał spokojnie** (sov roligt).'
        },
        // Trin 3: 5 Mini-dialoger
        dialogs: [
            {
                contextDa: 'En kollega spørger Marek, hvordan han bor:',
                contextPl: 'Kolega pyta Marka o jego mieszkanie:',
                questionDa: 'Ligger din lejlighed tæt på parken?',
                keyHintDa: 'Svaret viser **følgen/resultatet** af at bo tæt på parken (kig evt. i Mareks 3 linjer ovenfor).',
                lines: [
                    { speaker: 'Kolega', text: '»Czy twoje mieszkanie jest blisko parku?«' },
                    { speaker: 'Marek', text: '»Tak, mieszkam blisko parku, ___ jest tam bardzo spokojnie!«' }
                ],
                promptDa: 'Vælg det rigtige sammenhængsord i Mareks svar:',
                promptPl: 'Wybierz właściwy spójnik w odpowiedzi Marka:',
                options: ['więc', 'ale', 'kiedy', 'bo'],
                correct: 0,
                feedbackPl: 'Idealnie! »Tak, mieszkam blisko parku, **więc** jest tam bardzo spokojnie!«',
                feedbackDa: 'Perfekt! **więc** (så/derfor) viser følgen af at bo **blisko parku** (tæt på parken) → **bardzo spokojnie** (meget roligt).'
            },
            {
                contextDa: 'En nabo spørger Marek om aftenrutinen:',
                contextPl: 'Sąsiad pyta Marka o wieczór:',
                questionDa: 'Hvorfor låser du altid døren om aftenen?',
                keyHintDa: 'Spørgsmålet begynder med **Dlaczego** (= Hvorfor?) → svaret giver en **årsag**.',
                lines: [
                    { speaker: 'Sąsiad', text: '»Dlaczego zawsze zamykasz drzwi wieczorem?«' },
                    { speaker: 'Marek', text: '»Zamykam ciężkie drzwi, ___ chcę spać bezpiecznie.«' }
                ],
                promptDa: 'Vælg det rigtige sammenhængsord:',
                promptPl: 'Wybierz właściwy spójnik:',
                options: ['bo', 'ale', 'więc', 'kiedy'],
                correct: 0,
                feedbackPl: 'Dobrze! »Zamykam ciężkie drzwi, **bo** chcę spać bezpiecznie.«',
                feedbackDa: 'Rigtigt! **bo** (fordi) forklarer årsagen: **zamykam ciężkie drzwi** (jeg lukker den tunge dør) for at sove **bezpiecznie** (trygt).'
            },
            {
                contextDa: 'En kollega spørger om Mareks naboer:',
                contextPl: 'Kolega pyta o sąsiadów Marka:',
                questionDa: 'Er dine naboer støjende om aftenen?',
                keyHintDa: 'Marek siger *nej* og forklarer **hvordan** naboerne lever → vælg **mådesadverbiet**.',
                lines: [
                    { speaker: 'Kolega', text: '»Czy twoi sąsiedzi są głośni wieczorem?«' },
                    { speaker: 'Marek', text: '»Nie, oni żyją bardzo ___, więc dobrze śpię.«' }
                ],
                promptDa: 'Vælg det rigtige adverbium:',
                promptPl: 'Wybierz odpowiedni przysłówek:',
                options: ['spokojnie', 'głośno', 'szybko', 'dawno'],
                correct: 0,
                feedbackPl: 'Świetnie! »Nie, oni żyją bardzo **spokojnie**, więc dobrze śpię.«',
                feedbackDa: 'Rigtigt! **spokojnie** (roligt) står i kontrast til **głośni** (støjende), **więc** (så) han sover godt.'
            },
            {
                contextDa: 'En ven spørger til Mareks nye lejlighed:',
                contextPl: 'Przyjaciel pyta o nowe mieszkanie Marka:',
                questionDa: 'Hvordan er din nye lejlighed?',
                keyHintDa: 'Lejligheden er lille, **men** alligevel god → vælg **modsætningsordet**.',
                lines: [
                    { speaker: 'Przyjaciel', text: '»Jakie jest twoje nowe mieszkanie?«' },
                    { speaker: 'Marek', text: '»Jest małe, ___ bardzo bezpieczne i spokojne!«' }
                ],
                promptDa: 'Vælg det rigtige sammenhængsord:',
                promptPl: 'Wybierz właściwy spójnik:',
                options: ['ale', 'bo', 'kiedy', 'więc'],
                correct: 0,
                feedbackPl: 'Tak! »Jest małe, **ale** bardzo bezpieczne i spokojne!«',
                feedbackDa: 'Rigtigt! **ale** (men) skaber kontrasten mellem **małe** (lille) og **bardzo bezpieczne** (meget tryg).'
            },
            {
                contextDa: 'En kollega spørger, hvor Marek bor i byen:',
                contextPl: 'Kolega pyta, gdzie Marek mieszka:',
                questionDa: 'Hvor i byen bor du?',
                keyHintDa: 'Spørgsmålet begynder med **Gdzie** (= Hvor?) → vælg **stedsordet**.',
                lines: [
                    { speaker: 'Kolega', text: '»Gdzie mieszkasz w mieście?«' },
                    { speaker: 'Marek', text: '»Mieszkam w małym mieszkaniu ___ parku.«' }
                ],
                promptDa: 'Vælg det rigtige stedsadverbium:',
                promptPl: 'Wybierz odpowiedni przysłówek miejsca:',
                options: ['blisko', 'głośno', 'zawsze', 'szybko'],
                correct: 0,
                feedbackPl: 'Idealnie! »Mieszkam w małym mieszkaniu **blisko** parku.«',
                feedbackDa: 'Perfekt! **blisko** (tæt på) svarer på **Gdzie?** (Hvor?).'
            }
        ],
        // Trin 4: Din egen sætning
        personal: {
            promptDa: 'Skriv din egen polske sætning om, hvor du bor (klik på ord for at sætte ind, eller skriv selv):',
            promptPl: 'Napisz własne zdanie o swoim mieszkaniu:',
            prefix: 'Mieszkam blisko ',
            middle: ', więc jest tam ',
            suffix: '.',
            prefixDa: 'Jeg bor tæt på ',
            middleDa: ', så der er ',
            suffixDa: '.',
            chips1: ['parku', 'centrum', 'sklepu', 'lasu', 'stacji'],
            chips1Da: {
                parku: 'parken',
                centrum: 'centrum',
                sklepu: 'butikken',
                lasu: 'skoven',
                stacji: 'stationen'
            },
            chips2: ['spokojnie', 'głośno', 'bardzo bezpiecznie', 'ładnie'],
            chips2Da: {
                spokojnie: 'roligt',
                głośno: 'støjende',
                'bardzo bezpiecznie': 'meget trygt',
                ładnie: 'pænt'
            },
            hintDa: 'Ordhjælp til dine valg: **Mieszkam** (jeg bor), **blisko** (tæt på), **więc** (så/derfor), **spokojnie** (roligt), **głośno** (støjende/højt).'
        }
    },
    {
        id: 'anna',
        person: 'Anna',
        titlePl: 'Praca i poranek',
        titleDa: 'Arbejde & morgenrutine',
        icon: ICONS.work,
        introImage: 'assets/smok_wawelski_hverdag/anna_intro.jpg',
        accent: '#7ec4ce',
        transferWords: ['codziennie', 'wychodził', 'szybko', 'bardzo', 'bo'],
        storyIntroPl: 'Codziennie rano Anna wychodziła z domu o siódmej. Piła gorącą kawę i szybko biegła na autobus, bo jej praca zaczynała się wcześnie.',
        storyIntroDa: 'Hver morgen har Anna travlt på vej på arbejde. Genkend eventyrets ord: **codziennie rano**, **wychodziła** (hunkøn `-ła`!), **gorącą**, **szybko**, **bo**.',
        mirror: {
            fairyQuote: 'Codziennie rano **smok** wychodził z ciemnej **jaskini**.',
            everydayTemplate: 'Codziennie rano **Anna** wychodziła z ___ o siódmej.',
            promptDa: 'Skift **ciemnej jaskini** ud med det rigtige hverdagssubstantiv efter **z** (ud af / fra):',
            promptPl: 'Zamień **ciemnej jaskini** na codzienne słowo po przyimku **z**:',
            options: ['domu', 'smoka', 'wzgórza', 'pola'],
            correct: 0,
            feedbackPl: 'Dobrze! »Codziennie rano Anna wychodziła z **domu** o siódmej.«',
            feedbackDa: 'Rigtigt! **z domu** (hjemmefra) erstatter hulen. Læg mærke til: **codziennie rano** (hver morgen) og **wychodziła** (gik ud - hunkøn `-ła` fordi Anna er kvinde!).'
        },
        builder: {
            instructionDa: 'Byg en hverdagssætning om Annas morgen (alle ord står i teksten ovenfor):',
            instructionPl: 'Ułóż zdanie o poranku Anny:',
            meaningDa: 'Anna løb hurtigt til bussen, fordi arbejdet begyndte tidligt.',
            chunks: [
                { text: 'Anna', role: 'sub', slotLabel: '1. Hvem' },
                { text: 'szybko biegła', role: 'vrb', slotLabel: '2. Måde + handling' },
                { text: 'na autobus,', role: 'adv', slotLabel: '3. Retning' },
                { text: 'bo jej praca zaczynała się wcześnie.', role: 'konj', slotLabel: '4. Årsag' }
            ],
            shuffleOrder: [3, 1, 0, 2],
            feedbackPl: 'Świetnie! »Anna szybko biegła na autobus, bo jej praca zaczynała się wcześnie.«',
            feedbackDa: 'Flot! **szybko biegła** (løb hurtigt), **na autobus** (til bussen), **bo** (fordi) **praca zaczynała się wcześnie** (arbejdet begyndte tidligt).'
        },
        dialogs: [
            {
                contextDa: 'En kollega spørger Anna på kontoret:',
                contextPl: 'Koleżanka pyta Annę w biurze:',
                questionDa: 'Hvorfor drikker du altid varm kaffe om morgenen?',
                keyHintDa: 'Spørgsmålet begynder med **Dlaczego** (= Hvorfor?) → svaret skal give en **årsag** (se Annas 3 linjer ovenfor).',
                lines: [
                    { speaker: 'Koleżanka', text: '»Dlaczego zawsze pijesz gorącą kawę rano?«' },
                    { speaker: 'Anna', text: '»Piję gorącą kawę codziennie rano, ___ moja praca zaczyna się wcześnie.«' }
                ],
                promptDa: 'Vælg det rigtige sammenhængsord i Annas svar:',
                promptPl: 'Wybierz właściwy spójnik w odpowiedzi Anny:',
                options: ['bo', 'ale', 'więc', 'kiedy'],
                correct: 0,
                feedbackPl: 'Świetnie! »Piję gorącą kawę codziennie rano, **bo** moja praca zaczyna się wcześnie.«',
                feedbackDa: 'Rigtigt! **Dlaczego** (hvorfor) → **bo** (fordi). **codziennie rano** (hver morgen), **gorącą kawę** (varm kaffe), **wcześnie** (tidligt).'
            },
            {
                contextDa: 'En kollega spørger om Annas faste morgenrutine:',
                contextPl: 'Kolega pyta o poranną rutynę Anny:',
                questionDa: 'Hvad tid går du hjemmefra?',
                keyHintDa: 'Anna fortæller om en **fast daglig vane** → vælg **tidsadverbiet** fra linje 1 ovenfor.',
                lines: [
                    { speaker: 'Kolega', text: '»O której godzinie wychodzisz z domu?«' },
                    { speaker: 'Anna', text: '»___ rano wychodzę z domu o siódmej.«' }
                ],
                promptDa: 'Vælg det rigtige tidsadverbium:',
                promptPl: 'Wybierz odpowiedni przysłówek czasu:',
                options: ['Codziennie', 'Dawno', 'Blisko', 'Spokojnie'],
                correct: 0,
                feedbackPl: 'Tak! »**Codziennie** rano wychodzę z domu o siódmej.«',
                feedbackDa: 'Rigtigt! **Codziennie rano** (hver morgen) og **wychodzę z domu** (jeg går hjemmefra).'
            },
            {
                contextDa: 'Chefen spørger, hvordan Anna når bussen:',
                contextPl: 'Szef pyta, jak Anna zdąża na autobus:',
                questionDa: 'Hvordan løber du til bussen, når du har travlt?',
                keyHintDa: 'Spørgsmålet begynder med **Jak** (= Hvordan?) → vælg **mådesadverbiet** for fart.',
                lines: [
                    { speaker: 'Szef', text: '»Jak biegniesz na autobus, kiedy masz mało czasu?«' },
                    { speaker: 'Anna', text: '»Biegnę bardzo ___, więc zawsze zdążam!«' }
                ],
                promptDa: 'Vælg det rigtige mådesadverbium:',
                promptPl: 'Wybierz odpowiedni przysłówek sposobu:',
                options: ['szybko', 'spokojnie', 'głośno', 'blisko'],
                correct: 0,
                feedbackPl: 'Świetnie! »Biegnę bardzo **szybko**, więc zawsze zdążam!«',
                feedbackDa: 'Rigtigt! **bardzo szybko** (meget hurtigt), **więc** (så) **zawsze** (altid) når hun det.'
            },
            {
                contextDa: 'En kollega ved kaffemaskinen spørger Anna:',
                contextPl: 'Koleżanka przy ekspresie pyta Annę:',
                questionDa: 'Drikker du kold eller varm kaffe om morgenen?',
                keyHintDa: 'Vælg **adjektivet** for varm (hunkøn, matcher *kawę* - se Annas intro).',
                lines: [
                    { speaker: 'Koleżanka', text: '»Czy pijesz zimną czy ciepłą kawę rano?«' },
                    { speaker: 'Anna', text: '»Zawsze piję ___ kawę przed pracą.«' }
                ],
                promptDa: 'Vælg det rigtige adjektiv:',
                promptPl: 'Wybierz odpowiedni przymiotnik:',
                options: ['gorącą', 'ciemną', 'ciężką', 'smutną'],
                correct: 0,
                feedbackPl: 'Dobrze! »Zawsze piję **gorącą** kawę przed pracą.«',
                feedbackDa: 'Rigtigt! **gorącą kawę** (varm kaffe) - samme ord som *gorący ogień* (varm ild) i eventyret!'
            },
            {
                contextDa: 'En kollega spørger om stemningen på kontoret:',
                contextPl: 'Kolega pyta o atmosferę w biurze:',
                questionDa: 'Er der altid stille på kontoret?',
                keyHintDa: 'Om morgenen er der stille, **men** om eftermiddagen støjer det → vælg **modsætningsordet**.',
                lines: [
                    { speaker: 'Kolega', text: '»Czy w biurze jest zawsze cicho?«' },
                    { speaker: 'Anna', text: '»Rano w biurze jest cicho, ___ po południu jest głośno.«' }
                ],
                promptDa: 'Vælg det rigtige sammenhængsord:',
                promptPl: 'Wybierz właściwy spójnik:',
                options: ['ale', 'bo', 'więc', 'kiedy'],
                correct: 0,
                feedbackPl: 'Idealnie! »Rano w biurze jest cicho, **ale** po południu jest głośno.«',
                feedbackDa: 'Perfekt! **ale** (men) sætter **cicho** (stille) op mod **głośno** (støjende/højt).'
            }
        ],
        personal: {
            promptDa: 'Skriv din egen polske sætning om din morgen:',
            promptPl: 'Napisz zdanie o swoim poranku:',
            prefix: 'Codziennie rano ',
            middle: ', bo ',
            suffix: '.',
            prefixDa: 'Hver morgen ',
            middleDa: ', fordi ',
            suffixDa: '.',
            chips1: ['piję gorącą kawę', 'wychodzę z domu', 'idę do pracy', 'szybko jem śniadanie'],
            chips1Da: {
                'piję gorącą kawę': 'drikker jeg varm kaffe',
                'wychodzę z domu': 'går jeg hjemmefra',
                'idę do pracy': 'tager jeg på arbejde',
                'szybko jem śniadanie': 'spiser jeg hurtigt morgenmad'
            },
            chips2: ['mam dużo pracy', 'lubię spokojny poranek', 'jestem zawsze głodny'],
            chips2Da: {
                'mam dużo pracy': 'jeg har meget arbejde',
                'lubię spokojny poranek': 'jeg godt kan lide en rolig morgen',
                'jestem zawsze głodny': 'jeg altid er sulten'
            },
            hintDa: 'Ordhjælp: **Codziennie rano** (hver morgen), **bo** (fordi), **gorącą** (varm), **szybko** (hurtigt).'
        }
    },
    {
        id: 'piotr',
        person: 'Piotr',
        titlePl: 'Miasto i transport',
        titleDa: 'By & transport',
        icon: ICONS.train,
        accent: '#7ec4ce',
        transferWords: ['stał', 'wysoki', 'szeroka', 'jednak', 'ale'],
        storyIntroPl: 'Nad szeroką ulicą stał wysoki dworzec. Piotr czekał tam na pociąg, ale pociąg był opóźniony. Było zimno, jednak Piotr stał spokojnie z biletem w ręku.',
        storyIntroDa: 'Piotr venter på toget ved en stor station i byen. Genkend ordene: **szeroką**, **stał**, **wysoki**, **ale**, **jednak**, **spokojnie**.',
        mirror: {
            fairyQuote: 'Nad szeroką **rzeką** stał wysoki **zamek** na wzgórzu.',
            everydayTemplate: 'Przy szerokiej **ulicy** stał wysoki ___ w centrum.',
            promptDa: 'Skift **zamek** ud med et hverdagsord i hankøn (passer med **wysoki** og **stał**):',
            promptPl: 'Zamień **zamek** na codzienne słowo rodzaju męskiego:',
            options: ['dworzec', 'jaskinia', 'owce', 'miasto'],
            correct: 0,
            feedbackPl: 'Tak! »Przy szerokiej ulicy stał wysoki **dworzec** w centrum.«',
            feedbackDa: 'Rigtigt! **dworzec** (banegård, hankøn) matcher **wysoki** (høj) og **stał** (stod) - nøjagtig samme grammatik som *wysoki zamek stał*!'
        },
        builder: {
            instructionDa: 'Byg en sætning om Piotr med **ale**:',
            instructionPl: 'Ułóż zdanie ze spójnikiem **ale**:',
            meaningDa: 'Piotr ventede der på toget, men toget var forsinket.',
            chunks: [
                { text: 'Piotr', role: 'sub', slotLabel: '1. Hvem' },
                { text: 'czekał tam', role: 'vrb', slotLabel: '2. Handling + sted' },
                { text: 'na pociąg,', role: 'adv', slotLabel: '3. På hvad' },
                { text: 'ale pociąg był opóźniony.', role: 'konj', slotLabel: '4. Modsætning' }
            ],
            shuffleOrder: [1, 3, 2, 0],
            feedbackPl: 'Brawo! »Piotr czekał tam na pociąg, ale pociąg był opóźniony.«',
            feedbackDa: 'Super! **czekał tam** (ventede der), **ale** (men), **był opóźniony** (var forsinket).'
        },
        dialogs: [
            {
                contextDa: 'En rejsende spørger Piotr på stationen:',
                contextPl: 'Podróżny pyta Piotra na dworcu:',
                questionDa: 'Ligger banegården langt herfra?',
                keyHintDa: 'Spørgsmålet spørger om **afstand** (`daleko?` = langt væk?) → svaret skal bruge det modsatte **stedsord**.',
                lines: [
                    { speaker: 'Podróżny', text: '»Czy dworzec jest daleko stąd?«' },
                    { speaker: 'Piotr', text: '»Nie, dworzec jest ___, ale pociąg jest opóźniony.«' }
                ],
                promptDa: 'Indsæt det rigtige stedsadverbium:',
                promptPl: 'Wstaw odpowiedni przysłówek miejsca:',
                options: ['blisko', 'głośno', 'zawsze', 'szybko'],
                correct: 0,
                feedbackPl: 'Tak! »Nie, dworzec jest **blisko**, ale pociąg jest opóźniony.«',
                feedbackDa: 'Rigtigt! **blisko** (tæt på) ⟷ **daleko** (langt væk), og **ale** (men) introducerer forsinkelsen (**opóźniony** = forsinket).'
            },
            {
                contextDa: 'En turist spørger om den nye banegård:',
                contextPl: 'Turysta pyta o nowy dworzec:',
                questionDa: 'Hvordan ser den nye banegård i centrum ud?',
                keyHintDa: 'Vælg **adjektivet** (hankøn), som beskriver bygningens højde (se Piotrs intro).',
                lines: [
                    { speaker: 'Podróżny', text: '»Jaki jest ten nowy dworzec w centrum?«' },
                    { speaker: 'Piotr', text: '»Jest bardzo ___ i stoi przy szerokiej ulicy.«' }
                ],
                promptDa: 'Vælg det rigtige adjektiv:',
                promptPl: 'Wybierz odpowiedni przymiotnik:',
                options: ['wysoki', 'głodny', 'smutny', 'ciemny'],
                correct: 0,
                feedbackPl: 'Dobrze! »Jest bardzo **wysoki** i stoi przy szerokiej ulicy.«',
                feedbackDa: 'Rigtigt! **wysoki** (høj - hankøn, ligesom *wysoki zamek*) og **szerokiej ulicy** (bred gade).'
            },
            {
                contextDa: 'En kollega spørger, hvorfor Piotr stadig står på perronen:',
                contextPl: 'Kolega pyta Piotra na peronie:',
                questionDa: 'Hvorfor står du roligt med billetten i hånden?',
                keyHintDa: 'Spørgsmålet begynder med **Dlaczego** (= Hvorfor?) → svaret giver **årsagen**.',
                lines: [
                    { speaker: 'Kolega', text: '»Dlaczego stoisz spokojnie z biletem w ręku?«' },
                    { speaker: 'Piotr', text: '»Czekam na pociąg, ___ mój pociąg jest opóźniony.«' }
                ],
                promptDa: 'Vælg det rigtige sammenhængsord:',
                promptPl: 'Wybierz właściwy spójnik:',
                options: ['bo', 'ale', 'kiedy', 'i'],
                correct: 0,
                feedbackPl: 'Świetnie! »Czekam na pociąg, **bo** mój pociąg jest opóźniony.«',
                feedbackDa: 'Rigtigt! **bo** (fordi) forklarer, hvorfor han venter (**czekam** = jeg venter).'
            },
            {
                contextDa: 'En medpassager taler om vejret på perronen:',
                contextPl: 'Pasażer rozmawia o pogodzie:',
                questionDa: 'Er det varmt her på banegården i dag?',
                keyHintDa: 'Det er koldt, **dog** kommer toget om et minut → vælg **småordet** fra Piotrs intro.',
                lines: [
                    { speaker: 'Podróżny', text: '»Czy jest dzisiaj ciepło na dworcu?«' },
                    { speaker: 'Piotr', text: '»Nie, jest zimno, ___ pociąg przyjeżdża już za minutę!«' }
                ],
                promptDa: 'Vælg det rigtige småord:',
                promptPl: 'Wybierz właściwe słowo:',
                options: ['jednak', 'bardzo', 'szybko', 'zawsze'],
                correct: 0,
                feedbackPl: 'Tak! »Nie, jest zimno, **jednak** pociąg przyjeżdża już za minutę!«',
                feedbackDa: 'Rigtigt! **jednak** (dog / imidlertid) skaber det bløde skift i sætningen.'
            },
            {
                contextDa: 'En kollega spørger om Piotrs billetvane:',
                contextPl: 'Kolega pyta o bilet Piotra:',
                questionDa: 'Hvornår køber du billet til toget?',
                keyHintDa: 'Piotr gør det **hver eneste gang** før arbejde → vælg **tidsadverbiet**.',
                lines: [
                    { speaker: 'Kolega', text: '»Kiedy kupujesz bilet na pociąg?«' },
                    { speaker: 'Piotr', text: '»___ rano przed pracą kupuję bilet na dworcu.«' }
                ],
                promptDa: 'Vælg det rigtige tidsadverbium:',
                promptPl: 'Wybierz odpowiedni przysłówek czasu:',
                options: ['Zawsze', 'Nigdy', 'Blisko', 'Głośno'],
                correct: 0,
                feedbackPl: 'Idealnie! »**Zawsze** rano przed pracą kupuję bilet na dworcu.«',
                feedbackDa: 'Perfekt! **Zawsze** (altid) ⟷ **Nigdy** (aldrig).'
            }
        ],
        personal: {
            promptDa: 'Skriv din egen polske sætning om transport eller din by:',
            promptPl: 'Napisz zdanie o transporcie w twoim mieście:',
            prefix: 'Stacja jest ',
            middle: ', ale ',
            suffix: '.',
            prefixDa: 'Stationen er ',
            middleDa: ', men ',
            suffixDa: '.',
            chips1: ['blisko mojego domu', 'w centrum', 'bardzo duża'],
            chips1Da: {
                'blisko mojego domu': 'tæt på mit hjem',
                'w centrum': 'i centrum',
                'bardzo duża': 'meget stor'
            },
            chips2: ['autobus jedzie wolno', 'rano jest dużo ludzi', 'czasem pada deszcz'],
            chips2Da: {
                'autobus jedzie wolno': 'bussen kører langsomt',
                'rano jest dużo ludzi': 'om morgenen er der mange mennesker',
                'czasem pada deszcz': 'nogle gange regner det'
            },
            hintDa: 'Ordhjælp: **jest** (er), **blisko** (tæt på), **ale** (men), **dużo ludzi** (mange mennesker).'
        }
    },
    {
        id: 'kasia',
        person: 'Kasia',
        titlePl: 'Zakupy i jedzenie',
        titleDa: 'Indkøb & mad',
        icon: ICONS.bag,
        accent: '#7ec4ce',
        transferWords: ['zawsze', 'głodny', 'białe', 'zielone', 'i'],
        storyIntroPl: 'Po pracy Kasia była zawsze głodna. Wchodziła do małego sklepu i kupowała świeży chleb, biały ser i zielone jabłka.',
        storyIntroDa: 'Efter arbejde handler Kasia ind. Læg mærke til ordene fra eventyret: **zawsze**, **głodna** (hunkøn af *głodny*!), **biały**, **zielone**, **i**.',
        mirror: {
            fairyQuote: 'Smok był zawsze głodny, bo zjadał białe **owce** z zielonego **pola**.',
            everydayTemplate: 'Kasia była zawsze głodna, więc kupowała świeży ___ i zielone jabłka.',
            promptDa: 'Skift eventyrmaden ud med et almindeligt polsk hverdagsord for mad:',
            promptPl: 'Wybierz codzienne słowo związane z jedzeniem:',
            options: ['chleb', 'ogień', 'zamek', 'ogon'],
            correct: 0,
            feedbackPl: 'Tak! »Kasia była zawsze głodna, więc kupowała świeży **chleb** i zielone jabłka.«',
            feedbackDa: 'Rigtigt! **chleb** (brød) og **zielone jabłka** (grønne æbler) - mens **była** (var), **zawsze** (altid), **głodna** (sulten) og **więc** (så/derfor) er direkte fra eventyret.'
        },
        builder: {
            instructionDa: 'Byg en indkøbssætning om Kasia med **zawsze** og **i**:',
            instructionPl: 'Ułóż zdanie o zakupach:',
            meaningDa: 'Kasia var altid sulten, så hun købte brød og grønne æbler.',
            chunks: [
                { text: 'Kasia', role: 'sub', slotLabel: '1. Hvem' },
                { text: 'była zawsze głodna,', role: 'vrb', slotLabel: '2. Tilstand' },
                { text: 'więc kupowała', role: 'konj', slotLabel: '3. Følge' },
                { text: 'chleb i zielone jabłka.', role: 'adv', slotLabel: '4. Hvad' }
            ],
            shuffleOrder: [2, 0, 3, 1],
            feedbackPl: 'Świetnie! »Kasia była zawsze głodna, więc kupowała chleb i zielone jabłka.«',
            feedbackDa: 'Flot! **była zawsze głodna** (var altid sulten), **więc** (så/derfor), **i** (og), **zielone jabłka** (grønne æbler).'
        },
        dialogs: [
            {
                contextDa: 'Ekspedienten i butikken spørger Kasia:',
                contextPl: 'Sprzedawca w sklepie pyta Kasię:',
                questionDa: 'Hvad køber du i vores butik i dag?',
                keyHintDa: 'Kasia nævner **to varer** på samme linje → vælg ordet, der **tilføjer** (se Kasias 3 linjer ovenfor).',
                lines: [
                    { speaker: 'Sprzedawca', text: '»Co dzisiaj kupujesz w naszym sklepie?«' },
                    { speaker: 'Kasia', text: '»Poproszę świeży chleb ___ zielone jabłka.«' }
                ],
                promptDa: 'Indsæt sammenhængsordet, der forbinder de to varer:',
                promptPl: 'Wstaw właściwy spójnik:',
                options: ['i', 'bo', 'kiedy', 'jednak'],
                correct: 0,
                feedbackPl: 'Dobrze! »Poproszę świeży chleb **i** zielone jabłka.«',
                feedbackDa: 'Rigtigt! **i** (og) binder to varer sammen: **świeży chleb** (frisk brød) og **zielone jabłka** (grønne æbler).'
            },
            {
                contextDa: 'En veninde spørger, hvorfor Kasia går i butikken efter arbejde:',
                contextPl: 'Koleżanka pyta Kasię po pracy:',
                questionDa: 'Hvorfor går du ind i den lille butik efter arbejde?',
                keyHintDa: 'Kasia er sulten **hver gang** efter arbejde → vælg **tidsadverbiet**.',
                lines: [
                    { speaker: 'Koleżanka', text: '»Dlaczego wchodzisz do sklepu po pracy?«' },
                    { speaker: 'Kasia', text: '»Po pracy jestem ___ głodna, więc kupuję jedzenie.«' }
                ],
                promptDa: 'Vælg det rigtige tidsadverbium:',
                promptPl: 'Wybierz odpowiedni przysłówek czasu:',
                options: ['zawsze', 'blisko', 'głośno', 'dawno'],
                correct: 0,
                feedbackPl: 'Tak! »Po pracy jestem **zawsze** głodna, więc kupuję jedzenie.«',
                feedbackDa: 'Rigtigt! **zawsze** (altid) + **głodna** (sulten, hunkøn), **więc** (så/derfor) køber hun mad.'
            },
            {
                contextDa: 'Ekspedienten peger på frugtkurven:',
                contextPl: 'Sprzedawca wskazuje na owoce:',
                questionDa: 'Hvilke æbler vælger du?',
                keyHintDa: 'Vælg **farve-adjektivet** i flertal fra Kasias intro-tekst.',
                lines: [
                    { speaker: 'Sprzedawca', text: '»Jakie jabłka pani wybiera?«' },
                    { speaker: 'Kasia', text: '»Poproszę te ___ jabłka - są bardzo świeże!«' }
                ],
                promptDa: 'Vælg det rigtige adjektiv:',
                promptPl: 'Wybierz odpowiedni przymiotnik:',
                options: ['zielone', 'ciężkie', 'smutne', 'ciemne'],
                correct: 0,
                feedbackPl: 'Świetnie! »Poproszę te **zielone** jabłka - są bardzo świeże!«',
                feedbackDa: 'Rigtigt! **zielone** (grønne - flertal på `-e`) og **bardzo świeże** (meget friske).'
            },
            {
                contextDa: 'En ven spørger om Kasias lokale butik:',
                contextPl: 'Przyjaciel pyta o mały sklep:',
                questionDa: 'Køber du hvid ost i den lille butik?',
                keyHintDa: 'Butikken ligger **lige i nærheden** → vælg **stedsordet**.',
                lines: [
                    { speaker: 'Przyjaciel', text: '»Czy kupujesz biały ser w małym sklepie?«' },
                    { speaker: 'Kasia', text: '»Tak, sklep jest ___, więc chodzę tam codziennie.«' }
                ],
                promptDa: 'Vælg det rigtige stedsadverbium:',
                promptPl: 'Wybierz odpowiedni przysłówek miejsca:',
                options: ['blisko', 'głośno', 'szybko', 'dawno'],
                correct: 0,
                feedbackPl: 'Idealnie! »Tak, sklep jest **blisko**, więc chodzę tam codziennie.«',
                feedbackDa: 'Perfekt! **blisko** (tæt på), **więc** (så), **codziennie** (hver dag).'
            },
            {
                contextDa: 'En veninde spørger til Kasias indkøbspose:',
                contextPl: 'Koleżanka pyta o zakupy Kasi:',
                questionDa: 'Hvorfor købte du både brød og ost i dag?',
                keyHintDa: 'Kasia giver **årsagen** til sit indkøb → vælg **årsagsordet**.',
                lines: [
                    { speaker: 'Koleżanka', text: '»Dlaczego kupiłaś dzisiaj chleb i ser?«' },
                    { speaker: 'Kasia', text: '»Kupiłam chleb i ser, ___ w domu nic nie było.«' }
                ],
                promptDa: 'Vælg det rigtige sammenhængsord:',
                promptPl: 'Wybierz właściwy spójnik:',
                options: ['bo', 'ale', 'kiedy', 'więc'],
                correct: 0,
                feedbackPl: 'Dobrze! »Kupiłam chleb i ser, **bo** w domu nic nie było.«',
                feedbackDa: 'Rigtigt! **bo** (fordi) forklarer grunden - og bemærk polsk dobbelt nægtelse: **nic nie było** (der var intet).'
            }
        ],
        personal: {
            promptDa: 'Skriv din egen polske sætning om mad eller indkøb:',
            promptPl: 'Napisz zdanie o jedzeniu:',
            prefix: 'Po pracy jestem ',
            middle: ', więc jem ',
            suffix: '.',
            prefixDa: 'Efter arbejde er jeg ',
            middleDa: ', så jeg spiser ',
            suffixDa: '.',
            chips1: ['zawsze głodny', 'bardzo głodna', 'zmęczony'],
            chips1Da: {
                'zawsze głodny': 'altid sulten',
                'bardzo głodna': 'meget sulten',
                'zmęczony': 'træt'
            },
            chips2: ['ciepły obiad', 'chleb i ser', 'zielone jabłka'],
            chips2Da: {
                'ciepły obiad': 'varm aftensmad',
                'chleb i ser': 'brød og ost',
                'zielone jabłka': 'grønne æbler'
            },
            hintDa: 'Ordhjælp: **jestem** (jeg er), **zawsze** (altid), **głodny/głodna** (sulten), **więc** (så/derfor).'
        }
    },
    {
        id: 'tomasz',
        person: 'Tomasz',
        titlePl: 'Rodzina i dzieci',
        titleDa: 'Familie & børn',
        icon: ICONS.users,
        accent: '#7ec4ce',
        transferWords: ['kiedy', 'słyszeli', 'biegli', 'głośno', 'a'],
        storyIntroPl: 'Kiedy dzieci słyszały dzwonek w szkole, szybko biegły do domu. W kuchni rozmawiały bardzo głośno, a Tomasz gotował ciepły obiad.',
        storyIntroDa: 'Tomasz’ børn kommer hjem fra skole. Genkend hele sætningsmønstret fra sætning 7 i eventyret: **Kiedy … słyszały …, szybko biegły do domu**, **głośno**, **a**.',
        mirror: {
            fairyQuote: 'Kiedy ludzie słyszeli **ryk smoka**, szybko biegli do swoich domów.',
            everydayTemplate: 'Kiedy dzieci słyszały **dzwonek** w szkole, szybko biegły do ___.',
            promptDa: 'Fuldfør hverdagssætningen med det rigtige hverdagsord efter **do** (hjem / til):',
            promptPl: 'Uzupełnij codzienne zdanie po przyimku **do**:',
            options: ['domu', 'jaskini', 'smoka', 'rzeki'],
            correct: 0,
            feedbackPl: 'Świetnie! »Kiedy dzieci słyszały dzwonek w szkole, szybko biegły do **domu**.«',
            feedbackDa: 'Rigtigt! **do domu** (hjem). Resten af mønstret kender du allerede: **Kiedy** (når/da), **słyszały** (hørte), **szybko biegły** (løb hurtigt).'
        },
        builder: {
            instructionDa: 'Byg en sætning om Tomasz’ børn med **Kiedy**:',
            instructionPl: 'Ułóż zdanie o dzieciach:',
            meaningDa: 'Når børnene hørte klokken, løb de hurtigt hjem.',
            chunks: [
                { text: 'Kiedy dzieci', role: 'konj', slotLabel: '1. Tid + hvem' },
                { text: 'słyszały dzwonek,', role: 'vrb', slotLabel: '2. Handling' },
                { text: 'szybko biegły', role: 'adv', slotLabel: '3. Måde + handling' },
                { text: 'do domu.', role: 'sub', slotLabel: '4. Hvorhen' }
            ],
            shuffleOrder: [2, 1, 3, 0],
            feedbackPl: 'Brawo! »Kiedy dzieci słyszały dzwonek, szybko biegły do domu.«',
            feedbackDa: 'Flot! **Kiedy** (når/da), **słyszały** (hørte), **szybko biegły** (løb hurtigt), **do domu** (hjem).'
        },
        dialogs: [
            {
                contextDa: 'Tomasz’ nabo spørger om børnene efter skole:',
                contextPl: 'Sąsiad pyta Tomasza o dzieci po szkole:',
                questionDa: 'Hvad laver dine børn efter skole?',
                keyHintDa: 'Tomasz skifter roligt fokus fra børnene til sig selv → vælg det **bløde skifte-ord** (se Tomasz’ 3 linjer ovenfor).',
                lines: [
                    { speaker: 'Sąsiad', text: '»Co robią twoje dzieci po szkole?«' },
                    { speaker: 'Tomasz', text: '»Dzieci rozmawiają głośno w kuchni, ___ ja gotuję ciepły obiad.«' }
                ],
                promptDa: 'Vælg det polske sammenhængsord, der skifter fokus:',
                promptPl: 'Wybierz spójnik zmieniający temat:',
                options: ['a', 'bo', 'więc', 'kiedy'],
                correct: 0,
                feedbackPl: 'Idealnie! »Dzieci rozmawiają głośno w kuchni, **a** ja gotuję ciepły obiad.«',
                feedbackDa: 'Rigtigt! **a** (og/mens) skifter roligt fokus fra **dzieci** (børnene) til **ja** (jeg) - præcis som i sætning 1 af eventyret.'
            },
            {
                contextDa: 'Tomasz’ kone spørger, hvornår børnene løber hjem:',
                contextPl: 'Żona pyta, kiedy dzieci biegną do domu:',
                questionDa: 'Hvornår løber børnene hjem fra skole?',
                keyHintDa: 'To ting sker på samme tidspunkt → vælg **tids-sammenhængsordet**.',
                lines: [
                    { speaker: 'Żona', text: '»Kiedy dzieci biegną do domu ze szkoły?«' },
                    { speaker: 'Tomasz', text: '»___ słyszą dzwonek, szybko biegną do domu!«' }
                ],
                promptDa: 'Vælg det rigtige sammenhængsord:',
                promptPl: 'Wybierz właściwy spójnik:',
                options: ['Kiedy', 'Bo', 'Ale', 'Więc'],
                correct: 0,
                feedbackPl: 'Tak! »**Kiedy** słyszą dzwonek, szybko biegną do domu!«',
                feedbackDa: 'Rigtigt! **Kiedy** (når) binder **słyszą dzwonek** (de hører klokken) sammen med **szybko biegną** (løber hurtigt).'
            },
            {
                contextDa: 'Naboen spørger til lydniveauet hjemme hos Tomasz:',
                contextPl: 'Sąsiad pyta o ciszę w domu Tomasza:',
                questionDa: 'Er der stille i dit køkken om eftermiddagen?',
                keyHintDa: 'Tomasz svarer *nej* - børnene taler det modsatte af stille → vælg **mådesadverbiet**.',
                lines: [
                    { speaker: 'Sąsiad', text: '»Czy w twojej kuchni jest cicho po południu?«' },
                    { speaker: 'Tomasz', text: '»Nie! Dzieci rozmawiają bardzo ___ przy stole.«' }
                ],
                promptDa: 'Vælg det rigtige mådesadverbium:',
                promptPl: 'Wybierz odpowiedni przysłówek:',
                options: ['głośno', 'blisko', 'dawno', 'zawsze'],
                correct: 0,
                feedbackPl: 'Świetnie! »Nie! Dzieci rozmawiają bardzo **głośno** przy stole.«',
                feedbackDa: 'Rigtigt! **bardzo głośno** (meget højt) står i kontrast til **cicho** (stille).'
            },
            {
                contextDa: 'En kollega spørger om børnenes appetit efter skole:',
                contextPl: 'Kolega pyta o apetyt dzieci:',
                questionDa: 'Kan børnene lide varm middagsmad efter skole?',
                keyHintDa: 'Vælg **adjektivet** i flertal for sultne (fra eventyrets *głodny*).',
                lines: [
                    { speaker: 'Kolega', text: '»Czy dzieci lubią ciepły obiad po szkole?«' },
                    { speaker: 'Tomasz', text: '»Tak, po szkole wszystkie dzieci są bardzo ___!«' }
                ],
                promptDa: 'Vælg det rigtige adjektiv i flertal:',
                promptPl: 'Wybierz odpowiedni przymiotnik:',
                options: ['głodne', 'ciemne', 'ciężkie', 'smutne'],
                correct: 0,
                feedbackPl: 'Dobrze! »Tak, po szkole wszystkie dzieci są bardzo **głodne**!«',
                feedbackDa: 'Rigtigt! **głodne** (sultne - flertal på `-e` af **głodny**) og **wszystkie dzieci** (alle børnene).'
            },
            {
                contextDa: 'Naboen spørger, hvad Tomasz laver om eftermiddagen:',
                contextPl: 'Sąsiad pyta, co Tomasz robi po południu:',
                questionDa: 'Hvad laver du, når børnene er hjemme?',
                keyHintDa: 'Tomasz kombinerer **to handlinger** → vælg **tilføjelses-ordet**.',
                lines: [
                    { speaker: 'Sąsiad', text: '»Co robisz, kiedy dzieci są w domu?«' },
                    { speaker: 'Tomasz', text: '»Gotuję ciepły obiad ___ rozmawiam z dziećmi o szkole.«' }
                ],
                promptDa: 'Vælg det rigtige sammenhængsord:',
                promptPl: 'Wybierz właściwy spójnik:',
                options: ['i', 'bo', 'ale', 'więc'],
                correct: 0,
                feedbackPl: 'Idealnie! »Gotuję ciepły obiad **i** rozmawiam z dziećmi o szkole.«',
                feedbackDa: 'Perfekt! **i** (og) binder de to hverdagshandlinger sammen.'
            }
        ],
        personal: {
            promptDa: 'Skriv din egen polske sætning med **Kiedy** (når):',
            promptPl: 'Napisz zdanie ze słowem **Kiedy**:',
            prefix: 'Kiedy wracam do domu, ',
            middle: ' i ',
            suffix: '.',
            prefixDa: 'Når jeg kommer hjem, ',
            middleDa: ' og ',
            suffixDa: '.',
            chips1: ['gotuję obiad', 'piję herbatę', 'rozmawiam z rodziną'],
            chips1Da: {
                'gotuję obiad': 'laver jeg aftensmad',
                'piję herbatę': 'drikker jeg te',
                'rozmawiam z rodziną': 'taler jeg med familien'
            },
            chips2: ['odpoczywam spokojnie', 'słucham muzyki', 'czytam książkę'],
            chips2Da: {
                'odpoczywam spokojnie': 'slapper roligt af',
                'słucham muzyki': 'lytter til musik',
                'czytam książkę': 'læser en bog'
            },
            hintDa: 'Ordhjælp: **Kiedy** (når), **do domu** (hjem), **i** (og), **spokojnie** (roligt).'
        }
    },
    {
        id: 'ewa',
        person: 'Ewa',
        titlePl: 'Wieczór, sen i plany',
        titleDa: 'Aften, søvn & planer',
        icon: ICONS.moon,
        introImage: 'assets/smok_wawelski_hverdag/ewa_intro.jpg',
        accent: '#7ec4ce',
        transferWords: ['śpi', 'smutny', 'ciemna', 'nie', 'uratuje'],
        storyIntroPl: 'Wieczorem ulica jest ciemna i cicha. Czasem Ewa jest smutna, bo nikt nie dzwoni, ale dobra książka zawsze ratuje jej wieczór i potem Ewa śpi spokojnie.',
        storyIntroDa: 'Om aftenen vil Ewa gerne slappe af og sove godt. Genkend ordene fra slutningen af Del 1: **ciemna**, **smutna**, **nikt nie**, **ratuje/uratuje**, **śpi spokojnie**.',
        mirror: {
            fairyQuote: 'Nasz zamek jest silny, ale **nikt nie śpi spokojnie**!',
            everydayTemplate: 'Kiedy na ulicy jest głośno, **nikt nie** ___ spokojnie.',
            promptDa: 'Indsæt det kendte nutidsverbum fra sætning 8 i eventyret:',
            promptPl: 'Wstaw znany czasownik z baśni:',
            options: ['śpi', 'stał', 'ryczał', 'zjadał'],
            correct: 0,
            feedbackPl: 'Tak! »Kiedy na ulicy jest głośno, nikt nie **śpi** spokojnie.«',
            feedbackDa: 'Rigtigt! **nikt nie śpi spokojnie** (ingen sover roligt) - med polsk dobbelt nægtelse **nikt nie**.'
        },
        builder: {
            instructionDa: 'Byg en aften-sætning om Ewa med **bo** og **ale**:',
            instructionPl: 'Ułóż zdanie o wieczorze Ewy:',
            meaningDa: 'Nogle gange er Ewa trist, fordi ingen ringer, men bagefter sover hun roligt.',
            chunks: [
                { text: 'Czasem Ewa', role: 'sub', slotLabel: '1. Tid + hvem' },
                { text: 'jest smutna,', role: 'vrb', slotLabel: '2. Tilstand' },
                { text: 'bo nikt nie dzwoni,', role: 'konj', slotLabel: '3. Årsag' },
                { text: 'ale potem śpi spokojnie.', role: 'adv', slotLabel: '4. Modsætning' }
            ],
            shuffleOrder: [3, 0, 2, 1],
            feedbackPl: 'Świetnie! »Czasem Ewa jest smutna, bo nikt nie dzwoni, ale potem śpi spokojnie.«',
            feedbackDa: 'Flot! **jest smutna** (er trist), **bo nikt nie dzwoni** (fordi ingen ringer - dobbelt nægtelse!), **ale** (men) **śpi spokojnie** (sover roligt).'
        },
        dialogs: [
            {
                contextDa: 'En ven spørger Ewa, hvordan hun har det i aften:',
                contextPl: 'Przyjaciel pyta Ewę wieczorem:',
                questionDa: 'Hvorfor er du trist i dag?',
                keyHintDa: 'Svaret **vender stemningen** fra trist til god → vælg **modsætningsordet** (se Ewas 3 linjer ovenfor).',
                lines: [
                    { speaker: 'Przyjaciel', text: '»Dlaczego jesteś dzisiaj smutna?«' },
                    { speaker: 'Ewa', text: '»Nikt nie dzwoni, ___ dobra książka zawsze ratuje mój wieczór!«' }
                ],
                promptDa: 'Indsæt sammenhængsordet, der vender stemningen:',
                promptPl: 'Wstaw spójnik kontrastu:',
                options: ['ale', 'bo', 'kiedy', 'więc'],
                correct: 0,
                feedbackPl: 'Dobrze! »Nikt nie dzwoni, **ale** dobra książka zawsze ratuje mój wieczór!«',
                feedbackDa: 'Rigtigt! **Nikt nie dzwoni** (ingen ringer), **ale** (men) **zawsze ratuje** (redder altid) - direkte fra eventyret!'
            },
            {
                contextDa: 'En ven spørger om gaden udenfor Ewas vindue:',
                contextPl: 'Przyjaciel pyta o ulicę za oknem Ewy:',
                questionDa: 'Hvordan er din gade om aftenen?',
                keyHintDa: 'Vælg **adjektivet** i hunkøn (`-a`, matcher *ulica*) fra Ewas intro.',
                lines: [
                    { speaker: 'Przyjaciel', text: '»Jaka jest twoja ulica wieczorem?«' },
                    { speaker: 'Ewa', text: '»Wieczorem ulica jest ___ i bardzo cicha.«' }
                ],
                promptDa: 'Vælg det rigtige adjektiv:',
                promptPl: 'Wybierz odpowiedni przymiotnik:',
                options: ['ciemna', 'głodna', 'wysoka', 'szybka'],
                correct: 0,
                feedbackPl: 'Tak! »Wieczorem ulica jest **ciemna** i bardzo cicha.«',
                feedbackDa: 'Rigtigt! **ciemna** (mørk - hunkøn, ligesom *ciemna jaskinia*) og **cicha** (stille).'
            },
            {
                contextDa: 'En veninde spørger, om telefonen forstyrrer Ewa om natten:',
                contextPl: 'Koleżanka pyta o telefon w nocy:',
                questionDa: 'Ringer nogen til dig sent om natten?',
                keyHintDa: 'Polsk dobbelt nægtelse før `nie dzwoni` → vælg ordet for **ingen**.',
                lines: [
                    { speaker: 'Koleżanka', text: '»Czy ktoś dzwoni do ciebie późno w nocy?«' },
                    { speaker: 'Ewa', text: '»Nie, w nocy ___ nie dzwoni, więc śpię spokojnie.«' }
                ],
                promptDa: 'Vælg det rigtige pronomen:',
                promptPl: 'Wybierz odpowiedni zaimek:',
                options: ['nikt', 'kto', 'zawsze', 'bardzo'],
                correct: 0,
                feedbackPl: 'Świetnie! »Nie, w nocy **nikt** nie dzwoni, więc śpię spokojnie.«',
                feedbackDa: 'Rigtigt! **nikt nie dzwoni** (ingen ringer), **więc** (så) **śpię spokojnie** (jeg sover roligt).'
            },
            {
                contextDa: 'En ven spørger, hvordan Ewa sover efter læsning:',
                contextPl: 'Przyjaciel pyta o sen Ewy:',
                questionDa: 'Hvordan sover du, når du læser en god bog før sengetid?',
                keyHintDa: 'Spørgsmålet begynder med **Jak** (= Hvordan?) → vælg **mådesadverbiet** for ro.',
                lines: [
                    { speaker: 'Przyjaciel', text: '»Jak śpisz, kiedy czytasz dobrą książkę przed snem?«' },
                    { speaker: 'Ewa', text: '»Potem śpię bardzo ___ aż do rana.«' }
                ],
                promptDa: 'Vælg det rigtige mådesadverbium:',
                promptPl: 'Wybierz odpowiedni przysłówek:',
                options: ['spokojnie', 'głośno', 'szybko', 'blisko'],
                correct: 0,
                feedbackPl: 'Dobrze! »Potem śpię bardzo **spokojnie** aż do rana.«',
                feedbackDa: 'Rigtigt! **bardzo spokojnie** (meget roligt) - samme udtryk som i eventyret.'
            },
            {
                contextDa: 'En veninde spørger om bogen ved Ewas seng:',
                contextPl: 'Koleżanka pyta o książkę przy łóżku Ewy:',
                questionDa: 'Hvorfor har du altid en god bog ved sengen?',
                keyHintDa: 'Spørgsmålet begynder med **Dlaczego** (= Hvorfor?) → vælg **årsagsordet**.',
                lines: [
                    { speaker: 'Koleżanka', text: '»Dlaczego masz zawsze dobrą książkę przy łóżku?«' },
                    { speaker: 'Ewa', text: '»Czytam wieczorem, ___ książka zawsze ratuje mój wieczór.«' }
                ],
                promptDa: 'Vælg det rigtige sammenhængsord:',
                promptPl: 'Wybierz właściwy spójnik:',
                options: ['bo', 'ale', 'kiedy', 'więc'],
                correct: 0,
                feedbackPl: 'Idealnie! »Czytam wieczorem, **bo** książka zawsze ratuje mój wieczór.«',
                feedbackDa: 'Perfekt! **bo** (fordi), **zawsze** (altid), **ratuje** (redder - samme verbum som *uratuje* i Del 1!).'
            }
        ],
        personal: {
            promptDa: 'Skriv din egen polske sætning om din aften:',
            promptPl: 'Napisz zdanie o swoim wieczorze:',
            prefix: 'Wieczorem ',
            middle: ', więc potem ',
            suffix: '.',
            prefixDa: 'Om aftenen ',
            middleDa: ', så bagefter ',
            suffixDa: '.',
            chips1: ['piję gorącą herbatę', 'czytam książkę', 'zamykam ciężkie drzwi'],
            chips1Da: {
                'piję gorącą herbatę': 'drikker jeg varm te',
                'czytam książkę': 'læser jeg en bog',
                'zamykam ciężkie drzwi': 'lukker jeg den tunge dør'
            },
            chips2: ['śpię bardzo spokojnie', 'jestem spokojny', 'odpoczywam'],
            chips2Da: {
                'śpię bardzo spokojnie': 'sover jeg meget roligt',
                'jestem spokojny': 'er jeg rolig',
                'odpoczywam': 'slapper jeg af'
            },
            hintDa: 'Ordhjælp: **gorącą** (varm), **więc** (så/derfor), **śpię** (jeg sover), **bardzo spokojnie** (meget roligt).'
        }
    }
];

function loadProgress() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    } catch {
        return {};
    }
}

function saveProgress(data) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
        // Ignore storage quota errors
    }
}

function fmtMd(str) {
    return (str || '')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>');
}

function injectWorkshopStyles() {
    if (document.getElementById('sw-hverdag-styles')) return;
    const style = document.createElement('style');
    style.id = 'sw-hverdag-styles';
    style.textContent = `
        .sw-hw-wrap {
            display: flex;
            flex-direction: column;
            gap: 1.25rem;
            color: #e2e8f0;
        }
        .sw-hw-hero {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 14px;
            padding: 1.35rem 1.5rem;
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            gap: 1rem;
            flex-wrap: wrap;
        }
        .sw-hw-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            font-size: 0.76rem;
            font-weight: 700;
            letter-spacing: 0.04em;
            text-transform: uppercase;
            color: #7ec4ce;
            background: rgba(43, 110, 120, 0.22);
            border: 1px solid rgba(126, 196, 206, 0.35);
            padding: 0.25rem 0.65rem;
            border-radius: 999px;
            margin-bottom: 0.55rem;
        }
        .sw-hw-title {
            margin: 0 0 0.35rem 0;
            font-size: 1.45rem;
            font-weight: 700;
            color: #f1f5f9;
        }
        .sw-hw-sub {
            margin: 0;
            font-size: 0.94rem;
            color: #94a3b8;
            max-width: 640px;
            line-height: 1.5;
        }
        .sw-hw-support-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.18);
            color: #cbd5e1;
            padding: 0.45rem 0.85rem;
            border-radius: 999px;
            font-size: 0.82rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.18s ease;
        }
        .sw-hw-support-btn.active {
            border-color: #3d8b96;
            background: rgba(43, 110, 120, 0.24);
            color: #f1f5f9;
        }
        .sw-hw-tag {
            font-size: 0.7rem;
            font-weight: 800;
            padding: 0.12rem 0.4rem;
            border-radius: 5px;
            background: rgba(126, 196, 206, 0.2);
            color: #7ec4ce;
        }

        /* Ord-rygsæk */
        .sw-hw-backpack {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 14px;
            padding: 1rem 1.25rem;
        }
        .sw-hw-backpack-head {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 0.75rem;
            flex-wrap: wrap;
            margin-bottom: 0.8rem;
        }
        .sw-hw-backpack-title {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            font-size: 0.92rem;
            font-weight: 700;
            color: #e2e8f0;
        }
        .sw-hw-backpack-count {
            font-size: 0.8rem;
            color: #7ec4ce;
            font-weight: 600;
        }
        .sw-hw-backpack-groups {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
            gap: 0.75rem;
        }
        .sw-hw-bp-group {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.1);
            border-radius: 10px;
            padding: 0.65rem 0.8rem;
        }
        .sw-hw-bp-label {
            font-size: 0.72rem;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            font-weight: 700;
            margin-bottom: 0.45rem;
        }
        .sw-hw-bp-chips {
            display: flex;
            flex-wrap: wrap;
            gap: 0.35rem;
        }
        .sw-hw-bp-chip {
            font-size: 0.78rem;
            padding: 0.2rem 0.5rem;
            border-radius: 6px;
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.12);
            color: #94a3b8;
            display: inline-flex;
            align-items: center;
            gap: 0.3rem;
        }
        .sw-hw-bp-chip.is-mastered {
            background: rgba(43, 110, 120, 0.28);
            border-color: #4c9ba6;
            color: #f1f5f9;
        }
        .sw-hw-bp-chip-da {
            font-size: 0.71rem;
            color: #7ec4ce;
            opacity: 0.88;
        }

        /* 6-card grid */
        .sw-hw-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(265px, 1fr));
            gap: 1rem;
        }
        .sw-hw-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 14px;
            padding: 1.2rem;
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
            cursor: pointer;
            transition: border-color 0.18s ease, transform 0.18s ease;
            text-align: left;
        }
        .sw-hw-card:hover {
            border-color: #4c9ba6;
            transform: translateY(-2px);
        }
        .sw-hw-card.is-complete {
            border-color: rgba(126, 196, 206, 0.45);
        }
        .sw-hw-card-top {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 0.5rem;
        }
        .sw-hw-card-icon {
            width: 36px;
            height: 36px;
            border-radius: 10px;
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.14);
            color: #7ec4ce;
            display: inline-flex;
            align-items: center;
            justify-content: center;
        }
        .sw-hw-card-progress {
            font-size: 0.76rem;
            font-weight: 700;
            padding: 0.2rem 0.55rem;
            border-radius: 999px;
            background: #1a212b;
            color: #94a3b8;
            border: 1px solid rgba(203, 213, 225, 0.13);
        }
        .sw-hw-card-progress.is-done {
            background: rgba(43, 110, 120, 0.28);
            border-color: #4c9ba6;
            color: #7ec4ce;
        }
        .sw-hw-card-person {
            font-size: 0.78rem;
            font-weight: 700;
            color: #7ec4ce;
            letter-spacing: 0.03em;
            text-transform: uppercase;
        }
        .sw-hw-card-title {
            font-size: 1.08rem;
            font-weight: 700;
            color: #f1f5f9;
            margin: 0.1rem 0 0 0;
        }
        .sw-hw-card-sub {
            font-size: 0.84rem;
            color: #94a3b8;
        }
        .sw-hw-card-words {
            display: flex;
            flex-wrap: wrap;
            gap: 0.3rem;
            margin-top: 0.15rem;
        }
        .sw-hw-word-pill {
            font-size: 0.74rem;
            padding: 0.16rem 0.45rem;
            border-radius: 5px;
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.11);
            color: #cbd5e1;
        }
        .sw-hw-card-cta {
            margin-top: auto;
            padding-top: 0.55rem;
            border-top: 1px solid rgba(203, 213, 225, 0.09);
            font-size: 0.84rem;
            font-weight: 600;
            color: #7ec4ce;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        /* Track detail view */
        .sw-hw-track-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 0.75rem;
            flex-wrap: wrap;
        }
        .sw-hw-back-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.16);
            color: #e2e8f0;
            padding: 0.45rem 0.9rem;
            border-radius: 9px;
            font-size: 0.85rem;
            font-weight: 600;
            cursor: pointer;
        }
        .sw-hw-back-btn:hover {
            border-color: #7ec4ce;
        }
        .sw-hw-intro-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-left: 3px solid #2b6e78;
            border-radius: 12px;
            padding: 1.15rem 1.35rem;
        }
        .sw-hw-intro-card.has-img {
            display: grid;
            grid-template-columns: minmax(0, 1.15fr) minmax(240px, 0.85fr);
            gap: 1.15rem;
            align-items: center;
        }
        @media (max-width: 720px) {
            .sw-hw-intro-card.has-img {
                grid-template-columns: 1fr;
            }
        }
        .sw-hw-intro-img-wrap {
            border-radius: 10px;
            overflow: hidden;
            border: 1px solid rgba(203, 213, 225, 0.16);
            background: #101419;
            aspect-ratio: 16 / 9;
        }
        .sw-hw-intro-img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
        }
        .sw-hw-card-thumb {
            border-radius: 9px;
            overflow: hidden;
            border: 1px solid rgba(203, 213, 225, 0.12);
            aspect-ratio: 16 / 9;
            margin-top: 0.1rem;
        }
        .sw-hw-card-thumb img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
        }
        .sw-hw-dialog-stepper {
            display: flex;
            flex-wrap: wrap;
            gap: 0.4rem;
            align-items: center;
        }
        .sw-hw-dialog-pill {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.15);
            color: #94a3b8;
            padding: 0.3rem 0.65rem;
            border-radius: 999px;
            font-size: 0.78rem;
            font-weight: 600;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 0.3rem;
        }
        .sw-hw-dialog-pill.active {
            background: #2b6e78;
            border-color: #4c9ba6;
            color: #f8fafc;
        }
        .sw-hw-dialog-pill.is-done:not(.active) {
            border-color: #3d8b96;
            color: #7ec4ce;
        }
        .sw-hw-intro-pl {
            font-size: 1.05rem;
            line-height: 1.65;
            color: #f1f5f9;
            margin: 0 0 0.5rem 0;
        }
        .sw-hw-intro-da {
            font-size: 0.86rem;
            color: #94a3b8;
            margin: 0;
            line-height: 1.5;
        }
        .sw-hw-step-tabs {
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
        }
        .sw-hw-step-tab {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.15);
            color: #94a3b8;
            padding: 0.5rem 0.9rem;
            border-radius: 9px;
            font-size: 0.84rem;
            font-weight: 600;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
        }
        .sw-hw-step-tab.active {
            background: #e2e8f0;
            border-color: #e2e8f0;
            color: #0f172a;
        }
        .sw-hw-step-tab.is-done:not(.active) {
            border-color: #3d8b96;
            color: #7ec4ce;
        }
        .sw-hw-stage {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 14px;
            padding: 1.3rem 1.4rem;
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }
        .sw-hw-mirror-box {
            display: flex;
            flex-direction: column;
            gap: 0.65rem;
        }
        .sw-hw-mirror-row {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.12);
            border-radius: 10px;
            padding: 0.85rem 1rem;
        }
        .sw-hw-mirror-row.is-everyday {
            border-color: rgba(126, 196, 206, 0.4);
            background: rgba(43, 110, 120, 0.12);
        }
        .sw-hw-mirror-lbl {
            font-size: 0.72rem;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            font-weight: 700;
            color: #94a3b8;
            margin-bottom: 0.3rem;
        }
        .sw-hw-mirror-row.is-everyday .sw-hw-mirror-lbl {
            color: #7ec4ce;
        }
        .sw-hw-mirror-txt {
            font-size: 1.02rem;
            color: #f1f5f9;
            line-height: 1.5;
        }
        .sw-hw-prompt {
            font-size: 0.94rem;
            color: #cbd5e1;
            line-height: 1.5;
            margin: 0;
        }
        .sw-hw-opts {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
            gap: 0.6rem;
        }
        .sw-hw-opt-btn {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.16);
            color: #f1f5f9;
            padding: 0.75rem 1rem;
            border-radius: 10px;
            font-size: 0.94rem;
            font-weight: 600;
            cursor: pointer;
            text-align: left;
            transition: all 0.16s ease;
        }
        .sw-hw-opt-btn:hover:not(:disabled) {
            border-color: #7ec4ce;
            background: #202937;
        }
        .sw-hw-opt-btn.is-correct {
            border-color: #4ade80;
            background: rgba(34, 197, 94, 0.16);
            color: #dcfce7;
        }
        .sw-hw-opt-btn.is-wrong {
            border-color: #f87171;
            background: rgba(239, 68, 68, 0.15);
            color: #fecaca;
        }
        .sw-hw-feedback {
            border-radius: 10px;
            padding: 0.85rem 1rem;
            font-size: 0.92rem;
            line-height: 1.55;
        }
        .sw-hw-feedback.ok {
            background: rgba(34, 197, 94, 0.12);
            border: 1px solid rgba(74, 222, 128, 0.35);
            color: #dcfce7;
        }
        .sw-hw-feedback.err {
            background: rgba(239, 68, 68, 0.12);
            border: 1px solid rgba(248, 113, 113, 0.35);
            color: #fecaca;
        }
        .sw-hw-feedback-da {
            margin-top: 0.45rem;
            padding-top: 0.45rem;
            border-top: 1px solid rgba(255, 255, 255, 0.12);
            color: #e2e8f0;
            font-size: 0.88rem;
        }

        /* Builder puzzle with role slots */
        .sw-hw-builder-head {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 0.75rem;
            flex-wrap: wrap;
        }
        .sw-hw-meaning-btn {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.18);
            color: #94a3b8;
            padding: 0.32rem 0.72rem;
            border-radius: 999px;
            font-size: 0.78rem;
            font-weight: 600;
            cursor: pointer;
        }
        .sw-hw-meaning-btn:hover {
            border-color: #7ec4ce;
            color: #f1f5f9;
        }
        .sw-hw-meaning-box {
            background: rgba(43, 110, 120, 0.14);
            border: 1px solid rgba(126, 196, 206, 0.32);
            border-radius: 9px;
            padding: 0.6rem 0.85rem;
            font-size: 0.88rem;
            color: #e2e8f0;
        }
        .sw-hw-slots-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            gap: 0.55rem;
        }
        .sw-hw-slot {
            min-height: 66px;
            background: #101419;
            border: 1.5px dashed rgba(203, 213, 225, 0.22);
            border-radius: 10px;
            padding: 0.45rem 0.6rem;
            display: flex;
            flex-direction: column;
            gap: 0.35rem;
            transition: border-color 0.16s ease, background 0.16s ease;
        }
        .sw-hw-slot[data-role="sub"] { border-color: rgba(74, 222, 128, 0.42); }
        .sw-hw-slot[data-role="vrb"] { border-color: rgba(248, 113, 113, 0.45); }
        .sw-hw-slot[data-role="adv"] { border-color: rgba(56, 189, 248, 0.45); }
        .sw-hw-slot[data-role="konj"] { border-color: rgba(192, 132, 252, 0.45); }
        .sw-hw-slot.is-slot-ok {
            border-style: solid;
            border-color: #4ade80 !important;
            background: rgba(34, 197, 94, 0.12);
        }
        .sw-hw-slot.is-slot-err {
            border-style: solid;
            border-color: #f87171 !important;
            background: rgba(239, 68, 68, 0.10);
        }
        .sw-hw-slot-lbl {
            font-size: 0.7rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.04em;
            color: #94a3b8;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .sw-hw-slot[data-role="sub"] .sw-hw-slot-lbl { color: #86efac; }
        .sw-hw-slot[data-role="vrb"] .sw-hw-slot-lbl { color: #fca5a5; }
        .sw-hw-slot[data-role="adv"] .sw-hw-slot-lbl { color: #7dd3fc; }
        .sw-hw-slot[data-role="konj"] .sw-hw-slot-lbl { color: #d8b4fe; }
        .sw-hw-pool {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
        }
        .sw-hw-tile {
            background: #1a212b;
            border: 1.5px solid rgba(203, 213, 225, 0.22);
            color: #f1f5f9;
            padding: 0.45rem 0.85rem;
            border-radius: 8px;
            font-size: 0.92rem;
            font-weight: 600;
            cursor: pointer;
            text-align: left;
        }
        .sw-hw-tile[data-role="sub"] { border-left: 3.5px solid #4ade80; }
        .sw-hw-tile[data-role="vrb"] { border-left: 3.5px solid #f87171; }
        .sw-hw-tile[data-role="adv"] { border-left: 3.5px solid #38bdf8; }
        .sw-hw-tile[data-role="konj"] { border-left: 3.5px solid #c084fc; }
        .sw-hw-tile.is-placed {
            background: rgba(43, 110, 120, 0.26);
            border-color: #7ec4ce;
            width: 100%;
        }
        .sw-hw-tile.is-used {
            opacity: 0.30;
            cursor: default;
        }
        .sw-hw-primary-btn {
            background: #2b6e78;
            border: 1px solid #4c9ba6;
            color: #f8fafc;
            padding: 0.55rem 1.1rem;
            border-radius: 9px;
            font-size: 0.88rem;
            font-weight: 700;
            cursor: pointer;
            align-self: flex-start;
        }
        .sw-hw-primary-btn:hover {
            background: #35838f;
        }

        /* Dialogue */
        .sw-hw-dialog-box {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.12);
            border-radius: 10px;
            padding: 0.95rem 1.1rem;
            display: flex;
            flex-direction: column;
            gap: 0.55rem;
        }
        .sw-hw-dialog-line {
            font-size: 0.98rem;
            line-height: 1.5;
        }
        .sw-hw-dialog-speaker {
            font-weight: 700;
            color: #7ec4ce;
            margin-right: 0.45rem;
        }

        /* Personal sentence */
        .sw-hw-personal-sentence {
            background: #101419;
            border: 1px solid rgba(126, 196, 206, 0.3);
            border-radius: 10px;
            padding: 1rem 1.1rem;
            font-size: 1.02rem;
            line-height: 2;
            color: #f1f5f9;
        }
        .sw-hw-personal-input {
            background: #1a212b;
            border: 1px solid rgba(126, 196, 206, 0.45);
            color: #f8fafc;
            border-radius: 7px;
            padding: 0.25rem 0.6rem;
            font-size: 0.96rem;
            min-width: 170px;
            margin: 0 0.2rem;
        }
        .sw-hw-chip-row {
            display: flex;
            flex-wrap: wrap;
            gap: 0.4rem;
            align-items: center;
        }
        .sw-hw-chip-lbl {
            font-size: 0.78rem;
            color: #94a3b8;
            margin-right: 0.2rem;
        }
        .sw-hw-starter-chip {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.16);
            color: #cbd5e1;
            padding: 0.3rem 0.65rem;
            border-radius: 999px;
            font-size: 0.82rem;
            cursor: pointer;
        }
        .sw-hw-starter-chip:hover {
            border-color: #7ec4ce;
            color: #f1f5f9;
        }
    `;
    document.head.appendChild(style);
}

export function renderSmokWawelskiHverdagWorkshop(container) {
    injectWorkshopStyles();

    let progress = loadProgress();
    let activeTrackId = null;
    let activeStepIdx = 0; // 0: mirror, 1: builder, 2: dialog, 3: personal
    let showSupportDa = localStorage.getItem('hc_task_support_lang_v1') !== 'da-only';

    const wrap = document.createElement('div');
    wrap.className = 'sw-hw-wrap';
    container.appendChild(wrap);

    function getTrackDoneSteps(trackId) {
        const entry = progress[trackId] || {};
        return ['mirror', 'builder', 'dialog', 'personal'].filter(k => Boolean(entry[k])).length;
    }

    function markStepDone(trackId, stepKey, extraVal = true) {
        if (!progress[trackId]) progress[trackId] = {};
        progress[trackId][stepKey] = extraVal;
        saveProgress(progress);
    }

    function renderSupportToggleHtml() {
        return `
            <button type="button" class="sw-hw-support-btn ${showSupportDa ? 'active' : ''}" id="sw-hw-support-toggle">
                <span class="sw-hw-tag">DA</span>
                <span>${showSupportDa ? 'Støtte: Til' : 'Kun polsk'}</span>
            </button>
        `;
    }

    function bindSupportToggle(rootEl) {
        const btn = rootEl.querySelector('#sw-hw-support-toggle');
        if (btn) {
            btn.onclick = () => {
                showSupportDa = !showSupportDa;
                localStorage.setItem('hc_task_support_lang_v1', showSupportDa ? 'on' : 'da-only');
                render();
            };
        }
    }

    function renderOverview() {
        const totalMasteredWords = BACKPACK_GROUPS.reduce((sum, g) => {
            return sum + g.words.filter(w => getTrackDoneSteps(w.trackId) >= 2).length;
        }, 0);
        const totalWords = BACKPACK_GROUPS.reduce((sum, g) => sum + g.words.length, 0);

        wrap.innerHTML = `
            <div class="sw-hw-hero">
                <div>
                    <div class="sw-hw-badge">${ICONS.swap}<span>Fra eventyr til nutiden · 6 personer</span></div>
                    <h2 class="sw-hw-title">Brug eventyrets polske ord i hverdagen</h2>
                    <p class="sw-hw-sub">
                        Drager og slotte er skiftet ud med bolig, arbejde, tog og indkøb - men verberne, adjektiverne, adverbierne og sammenhængsordene fra <em>Smok Wawelski</em> er præcis de samme.
                    </p>
                </div>
                ${renderSupportToggleHtml()}
            </div>

            <div class="sw-hw-backpack">
                <div class="sw-hw-backpack-head">
                    <span class="sw-hw-backpack-title">${ICONS.backpack}<span>Din ord-rygsæk fra Del 1</span></span>
                    <span class="sw-hw-backpack-count">${totalMasteredWords} / ${totalWords} mestret i hverdagen</span>
                </div>
                <div class="sw-hw-backpack-groups">
                    ${BACKPACK_GROUPS.map(g => `
                        <div class="sw-hw-bp-group">
                            <div class="sw-hw-bp-label" style="color:${g.color};">${g.label}</div>
                            <div class="sw-hw-bp-chips">
                                ${g.words.map(w => {
                                    const mastered = getTrackDoneSteps(w.trackId) >= 2;
                                    return `
                                        <span class="sw-hw-bp-chip ${mastered ? 'is-mastered' : ''}">
                                            ${mastered ? ICONS.check : ''}
                                            <span>${w.pl}</span>
                                            ${showSupportDa ? `<span class="sw-hw-bp-chip-da">(${w.da})</span>` : ''}
                                        </span>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="sw-hw-grid" id="sw-hw-grid"></div>
        `;

        bindSupportToggle(wrap);
        const grid = wrap.querySelector('#sw-hw-grid');

        HVERDAG_TRACKS.forEach(track => {
            const done = getTrackDoneSteps(track.id);
            const isComplete = done === 4;
            const card = document.createElement('button');
            card.type = 'button';
            card.className = `sw-hw-card ${isComplete ? 'is-complete' : ''}`;
            card.innerHTML = `
                <div class="sw-hw-card-top">
                    <span class="sw-hw-card-icon">${track.icon}</span>
                    <span class="sw-hw-card-progress ${isComplete ? 'is-done' : ''}">${isComplete ? '4/4 Mestret' : `${done} / 4 trin`}</span>
                </div>
                <div>
                    <div class="sw-hw-card-person">${track.person}</div>
                    <div class="sw-hw-card-title">${track.titlePl}</div>
                    ${showSupportDa ? `<div class="sw-hw-card-sub">${track.titleDa}</div>` : ''}
                </div>
                ${track.introImage ? `<div class="sw-hw-card-thumb"><img src="${track.introImage}" alt="${track.person} - ${track.titlePl}" loading="lazy" /></div>` : ''}
                <div class="sw-hw-card-words">
                    ${track.transferWords.map(w => `<span class="sw-hw-word-pill">${w}</span>`).join('')}
                </div>
                <div class="sw-hw-card-cta">
                    <span>${done > 0 ? 'Fortsæt værksted' : 'Start værksted'}</span>
                    <span>→</span>
                </div>
            `;
            card.onclick = () => {
                activeTrackId = track.id;
                activeStepIdx = 0;
                render();
            };
            grid.appendChild(card);
        });
    }

    function renderTrackDetail(track) {
        const entry = progress[track.id] || {};
        const stepDefs = [
            { key: 'mirror', label: '1. Skift kulissen' },
            { key: 'builder', label: '2. Byg sætningen' },
            { key: 'dialog', label: '3. Mini-dialog' },
            { key: 'personal', label: '4. Din egen sætning' }
        ];

        wrap.innerHTML = `
            <div class="sw-hw-track-bar">
                <button type="button" class="sw-hw-back-btn" id="sw-hw-back">${ICONS.back}<span>Alle 6 hverdags-personer</span></button>
                ${renderSupportToggleHtml()}
            </div>

            <div class="sw-hw-intro-card ${track.introImage ? 'has-img' : ''}">
                <div>
                    <div class="sw-hw-card-person" style="margin-bottom:0.35rem;">${track.person} · ${track.titlePl}${showSupportDa ? ` (${track.titleDa})` : ''}</div>
                    <p class="sw-hw-intro-pl">${track.storyIntroPl}</p>
                    ${showSupportDa ? `<p class="sw-hw-intro-da"><span class="sw-hw-tag" style="margin-right:0.4rem;">DA</span>${fmtMd(track.storyIntroDa)}</p>` : ''}
                </div>
                ${track.introImage ? `
                    <div class="sw-hw-intro-img-wrap">
                        <img src="${track.introImage}" alt="${track.person} - ${track.titlePl}" class="sw-hw-intro-img" />
                    </div>
                ` : ''}
            </div>

            <div class="sw-hw-step-tabs" id="sw-hw-step-tabs">
                ${stepDefs.map((s, idx) => `
                    <button type="button" class="sw-hw-step-tab ${idx === activeStepIdx ? 'active' : ''} ${entry[s.key] ? 'is-done' : ''}" data-step="${idx}">
                        ${entry[s.key] ? ICONS.check : ''}
                        <span>${s.key === 'dialog' ? `3. Mini-dialog (${(track.dialogs || []).length})` : s.label}</span>
                    </button>
                `).join('')}
            </div>

            <div class="sw-hw-stage" id="sw-hw-stage"></div>
        `;

        bindSupportToggle(wrap);
        wrap.querySelector('#sw-hw-back').onclick = () => {
            activeTrackId = null;
            render();
        };
        wrap.querySelectorAll('.sw-hw-step-tab').forEach(btn => {
            btn.onclick = () => {
                activeStepIdx = parseInt(btn.dataset.step, 10);
                render();
            };
        });

        const stage = wrap.querySelector('#sw-hw-stage');
        if (activeStepIdx === 0) renderMirrorStep(stage, track);
        else if (activeStepIdx === 1) renderBuilderStep(stage, track);
        else if (activeStepIdx === 2) renderDialogStep(stage, track);
        else renderPersonalStep(stage, track);
    }

    function renderMirrorStep(stage, track) {
        const m = track.mirror;
        const shuffled = m.options.map((text, idx) => ({ text, isCorrect: idx === m.correct }))
            .sort((a, b) => a.text.localeCompare(b.text));

        stage.innerHTML = `
            <div class="sw-hw-mirror-box">
                <div class="sw-hw-mirror-row">
                    <div class="sw-hw-mirror-lbl">Fra eventyret (Smok Wawelski)</div>
                    <div class="sw-hw-mirror-txt">${fmtMd(m.fairyQuote)}</div>
                </div>
                <div class="sw-hw-mirror-row is-everyday">
                    <div class="sw-hw-mirror-lbl">I hverdagen (${track.person})</div>
                    <div class="sw-hw-mirror-txt">${fmtMd(m.everydayTemplate)}</div>
                </div>
            </div>
            <p class="sw-hw-prompt">${showSupportDa ? fmtMd(m.promptDa) : fmtMd(m.promptPl)}</p>
            <div class="sw-hw-opts" id="sw-hw-mirror-opts"></div>
            <div id="sw-hw-mirror-fb"></div>
        `;

        const optsEl = stage.querySelector('#sw-hw-mirror-opts');
        const fbEl = stage.querySelector('#sw-hw-mirror-fb');

        shuffled.forEach(opt => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'sw-hw-opt-btn';
            btn.textContent = opt.text;
            btn.onclick = () => {
                optsEl.querySelectorAll('button').forEach(b => b.disabled = true);
                if (opt.isCorrect) {
                    btn.classList.add('is-correct');
                    markStepDone(track.id, 'mirror', true);
                    fbEl.innerHTML = `
                        <div class="sw-hw-feedback ok">
                            <div>${fmtMd(m.feedbackPl)}</div>
                            ${showSupportDa ? `<div class="sw-hw-feedback-da"><span class="sw-hw-tag" style="margin-right:0.4rem;">DA</span>${fmtMd(m.feedbackDa)}</div>` : ''}
                        </div>
                        <button type="button" class="sw-hw-primary-btn" style="margin-top:0.75rem;" id="sw-hw-next-step">Næste trin: Byg sætningen →</button>
                    `;
                    fbEl.querySelector('#sw-hw-next-step').onclick = () => {
                        activeStepIdx = 1;
                        render();
                    };
                } else {
                    btn.classList.add('is-wrong');
                    optsEl.querySelectorAll('button').forEach(b => {
                        if (b.textContent === m.options[m.correct]) b.classList.add('is-correct');
                    });
                    fbEl.innerHTML = `
                        <div class="sw-hw-feedback err">
                            <div>${fmtMd(m.feedbackPl)}</div>
                            ${showSupportDa ? `<div class="sw-hw-feedback-da"><span class="sw-hw-tag" style="margin-right:0.4rem;">DA</span>${fmtMd(m.feedbackDa)}</div>` : ''}
                        </div>
                    `;
                }
            };
            optsEl.appendChild(btn);
        });
    }

    function renderBuilderStep(stage, track) {
        const b = track.builder;
        const chunks = b.chunks;
        const poolOrder = b.shuffleOrder || chunks.map((_, i) => i);
        let placed = new Array(chunks.length).fill(null); // index into chunks[]
        let checkedState = null; // null | array of boolean per slot
        let showMeaning = false;

        function drawBuilder() {
            stage.innerHTML = `
                <div class="sw-hw-builder-head">
                    <p class="sw-hw-prompt">${showSupportDa ? fmtMd(b.instructionDa) : fmtMd(b.instructionPl)}</p>
                    ${showSupportDa && b.meaningDa ? `
                        <button type="button" class="sw-hw-meaning-btn" id="sw-hw-toggle-meaning">
                            ${showMeaning ? 'Skjul betydning (DA)' : 'Vis betydning (DA)'}
                        </button>
                    ` : ''}
                </div>
                ${showSupportDa && showMeaning && b.meaningDa ? `
                    <div class="sw-hw-meaning-box">
                        <span class="sw-hw-tag" style="margin-right:0.45rem;">DA</span>
                        <span>${b.meaningDa}</span>
                    </div>
                ` : ''}
                <div class="sw-hw-slots-grid" id="sw-hw-slots"></div>
                <div class="sw-hw-pool" id="sw-hw-pool"></div>
                <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
                    <button type="button" class="sw-hw-primary-btn" id="sw-hw-check-builder">Tjek sætning</button>
                    <button type="button" class="sw-hw-back-btn" id="sw-hw-reset-builder">Nulstil</button>
                </div>
                <div id="sw-hw-builder-fb"></div>
            `;

            const meaningBtn = stage.querySelector('#sw-hw-toggle-meaning');
            if (meaningBtn) {
                meaningBtn.onclick = () => {
                    showMeaning = !showMeaning;
                    drawBuilder();
                };
            }

            const slotsEl = stage.querySelector('#sw-hw-slots');
            const poolEl = stage.querySelector('#sw-hw-pool');
            const fbEl = stage.querySelector('#sw-hw-builder-fb');

            chunks.forEach((slotDef, slotIdx) => {
                const placedChunkIdx = placed[slotIdx];
                const slotStatus = checkedState ? (checkedState[slotIdx] ? 'is-slot-ok' : 'is-slot-err') : '';
                const slotBox = document.createElement('div');
                slotBox.className = `sw-hw-slot ${slotStatus}`;
                slotBox.dataset.role = slotDef.role;
                slotBox.innerHTML = `
                    <div class="sw-hw-slot-lbl">
                        <span>${slotDef.slotLabel}</span>
                        ${checkedState && checkedState[slotIdx] ? ICONS.check : ''}
                    </div>
                `;
                if (placedChunkIdx !== null) {
                    const ch = chunks[placedChunkIdx];
                    const tile = document.createElement('button');
                    tile.type = 'button';
                    tile.className = 'sw-hw-tile is-placed';
                    tile.dataset.role = ch.role;
                    tile.textContent = ch.text;
                    tile.onclick = () => {
                        if (checkedState && checkedState[slotIdx]) return; // keep correct locked slots
                        placed[slotIdx] = null;
                        checkedState = null;
                        drawBuilder();
                    };
                    slotBox.appendChild(tile);
                }
                slotsEl.appendChild(slotBox);
            });

            poolOrder.forEach(chunkIdx => {
                const ch = chunks[chunkIdx];
                const isUsed = placed.includes(chunkIdx);
                const tile = document.createElement('button');
                tile.type = 'button';
                tile.className = `sw-hw-tile ${isUsed ? 'is-used' : ''}`;
                tile.dataset.role = ch.role;
                tile.textContent = ch.text;
                tile.disabled = isUsed;
                tile.onclick = () => {
                    const nextEmpty = placed.indexOf(null);
                    if (nextEmpty !== -1) {
                        placed[nextEmpty] = chunkIdx;
                        checkedState = null;
                        drawBuilder();
                    }
                };
                poolEl.appendChild(tile);
            });

            stage.querySelector('#sw-hw-reset-builder').onclick = () => {
                placed = new Array(chunks.length).fill(null);
                checkedState = null;
                drawBuilder();
            };

            stage.querySelector('#sw-hw-check-builder').onclick = () => {
                if (placed.includes(null)) {
                    fbEl.innerHTML = `<div class="sw-hw-feedback err">Udfyld alle 4 pladser først - klik på klodserne nedenfor.</div>`;
                    return;
                }
                checkedState = placed.map((cIdx, sIdx) => cIdx === sIdx);
                const allOk = checkedState.every(Boolean);
                drawBuilder();
                const freshFb = stage.querySelector('#sw-hw-builder-fb');
                if (allOk) {
                    markStepDone(track.id, 'builder', true);
                    freshFb.innerHTML = `
                        <div class="sw-hw-feedback ok">
                            <div>${fmtMd(b.feedbackPl)}</div>
                            ${showSupportDa ? `<div class="sw-hw-feedback-da"><span class="sw-hw-tag" style="margin-right:0.4rem;">DA</span>${fmtMd(b.feedbackDa)}</div>` : ''}
                        </div>
                        <button type="button" class="sw-hw-primary-btn" style="margin-top:0.75rem;" id="sw-hw-next-dialog">Næste trin: Mini-dialog →</button>
                    `;
                    freshFb.querySelector('#sw-hw-next-dialog').onclick = () => {
                        activeStepIdx = 2;
                        render();
                    };
                } else {
                    const firstErrIdx = checkedState.indexOf(false);
                    const okCount = checkedState.filter(Boolean).length;
                    const errSlotLabel = chunks[firstErrIdx].slotLabel;
                    freshFb.innerHTML = `
                        <div class="sw-hw-feedback err">
                            <div>
                                ${okCount > 0 ? `<strong>${okCount} af ${chunks.length}</strong> pladser er allerede rigtige (låst i grønt). ` : ''}
                                Kig på <strong>${errSlotLabel}</strong> - klik på en rød brik for at flytte den (bemærk farvekanten).
                            </div>
                        </div>
                    `;
                }
            };
        }

        drawBuilder();
    }

    function renderDialogStep(stage, track) {
        const dialogList = Array.isArray(track.dialogs) && track.dialogs.length > 0 ? track.dialogs : [track.dialog];
        let activeDialogIdx = 0;
        const doneMap = (progress[track.id] && typeof progress[track.id].dialogDone === 'object')
            ? { ...progress[track.id].dialogDone }
            : {};

        function drawDialog() {
            const d = dialogList[activeDialogIdx] || dialogList[0];
            const shuffled = d.options.map((text, idx) => ({ text, isCorrect: idx === d.correct }))
                .sort((a, b) => a.text.localeCompare(b.text));
            let showQuestionDa = false;
            let answered = false;

            function drawCurrent() {
                const doneCount = Object.values(doneMap).filter(Boolean).length;
                stage.innerHTML = `
                    <div class="sw-hw-dialog-stepper">
                        ${dialogList.map((_, idx) => `
                            <button type="button" class="sw-hw-dialog-pill ${idx === activeDialogIdx ? 'active' : ''} ${doneMap[idx] ? 'is-done' : ''}" data-didx="${idx}">
                                ${doneMap[idx] ? ICONS.check : ''}
                                <span>Dialog ${idx + 1}</span>
                            </button>
                        `).join('')}
                        <span style="margin-left:auto; font-size:0.78rem; color:#94a3b8;">${doneCount} / ${dialogList.length} løst</span>
                    </div>
                    <div class="sw-hw-builder-head">
                        <p class="sw-hw-prompt">${showSupportDa ? fmtMd(d.contextDa) : fmtMd(d.contextPl)}</p>
                        ${showSupportDa && d.questionDa ? `
                            <button type="button" class="sw-hw-meaning-btn" id="sw-hw-toggle-qda">
                                ${showQuestionDa ? 'Skjul spørgsmål (DA)' : 'Vis spørgsmål (DA)'}
                            </button>
                        ` : ''}
                    </div>
                    <div class="sw-hw-dialog-box">
                        ${d.lines.map(l => `
                            <div class="sw-hw-dialog-line">
                                <span class="sw-hw-dialog-speaker">${l.speaker}:</span>
                                <span>${l.text}</span>
                            </div>
                        `).join('')}
                        ${showSupportDa && showQuestionDa && d.questionDa ? `
                            <div class="sw-hw-meaning-box" style="margin-top:0.35rem;">
                                <span class="sw-hw-tag" style="margin-right:0.45rem;">DA</span>
                                <span>${d.lines[0].speaker}: »${d.questionDa}«</span>
                            </div>
                        ` : ''}
                    </div>
                    ${showSupportDa && d.keyHintDa ? `
                        <div class="sw-hw-meaning-box" style="background:rgba(15,23,42,0.55); border-color:rgba(203,213,225,0.16); color:#cbd5e1;">
                            <span class="sw-hw-tag" style="margin-right:0.45rem;">Nøgle</span>
                            <span>${fmtMd(d.keyHintDa)}</span>
                        </div>
                    ` : ''}
                    <p class="sw-hw-prompt">${showSupportDa ? fmtMd(d.promptDa) : fmtMd(d.promptPl)}</p>
                    <div class="sw-hw-opts" id="sw-hw-dialog-opts"></div>
                    <div id="sw-hw-dialog-fb"></div>
                `;

                stage.querySelectorAll('.sw-hw-dialog-pill').forEach(pBtn => {
                    pBtn.onclick = () => {
                        activeDialogIdx = parseInt(pBtn.dataset.didx, 10);
                        drawDialog();
                    };
                });

                const qBtn = stage.querySelector('#sw-hw-toggle-qda');
                if (qBtn) {
                    qBtn.onclick = () => {
                        showQuestionDa = !showQuestionDa;
                        drawCurrent();
                    };
                }

                const optsEl = stage.querySelector('#sw-hw-dialog-opts');
                const fbEl = stage.querySelector('#sw-hw-dialog-fb');

                shuffled.forEach(opt => {
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.className = 'sw-hw-opt-btn';
                    btn.textContent = opt.text;
                    btn.disabled = answered;
                    btn.onclick = () => {
                        answered = true;
                        optsEl.querySelectorAll('button').forEach(b => b.disabled = true);
                        if (opt.isCorrect) {
                            btn.classList.add('is-correct');
                            doneMap[activeDialogIdx] = true;
                            markStepDone(track.id, 'dialogDone', doneMap);
                            markStepDone(track.id, 'dialog', true);
                            const hasMore = activeDialogIdx < dialogList.length - 1;
                            fbEl.innerHTML = `
                                <div class="sw-hw-feedback ok">
                                    <div>${fmtMd(d.feedbackPl)}</div>
                                    ${showSupportDa ? `
                                        <div class="sw-hw-feedback-da">
                                            ${d.questionDa ? `<div style="margin-bottom:0.35rem; color:#cbd5e1;"><span class="sw-hw-tag" style="margin-right:0.4rem;">DA</span>${d.lines[0].speaker}: »${d.questionDa}«</div>` : ''}
                                            <div><span class="sw-hw-tag" style="margin-right:0.4rem;">DA</span>${fmtMd(d.feedbackDa)}</div>
                                        </div>
                                    ` : ''}
                                </div>
                                <button type="button" class="sw-hw-primary-btn" style="margin-top:0.75rem;" id="sw-hw-next-dlg">
                                    ${hasMore ? `Næste dialog (${activeDialogIdx + 2} af ${dialogList.length}) →` : 'Næste trin: Din egen sætning →'}
                                </button>
                            `;
                            fbEl.querySelector('#sw-hw-next-dlg').onclick = () => {
                                if (hasMore) {
                                    activeDialogIdx++;
                                    drawDialog();
                                } else {
                                    activeStepIdx = 3;
                                    render();
                                }
                            };
                        } else {
                            btn.classList.add('is-wrong');
                            optsEl.querySelectorAll('button').forEach(b => {
                                if (b.textContent === d.options[d.correct]) b.classList.add('is-correct');
                            });
                            fbEl.innerHTML = `
                                <div class="sw-hw-feedback err">
                                    <div>${fmtMd(d.feedbackPl)}</div>
                                    ${showSupportDa ? `
                                        <div class="sw-hw-feedback-da">
                                            ${d.questionDa ? `<div style="margin-bottom:0.35rem; color:#cbd5e1;"><span class="sw-hw-tag" style="margin-right:0.4rem;">DA</span>${d.lines[0].speaker}: »${d.questionDa}«</div>` : ''}
                                            <div><span class="sw-hw-tag" style="margin-right:0.4rem;">DA</span>${fmtMd(d.feedbackDa)}</div>
                                        </div>
                                    ` : ''}
                                </div>
                            `;
                        }
                    };
                    optsEl.appendChild(btn);
                });
            }

            drawCurrent();
        }

        drawDialog();
    }

    function renderPersonalStep(stage, track) {
        const p = track.personal;
        const saved = (progress[track.id] && typeof progress[track.id].personal === 'object')
            ? progress[track.id].personal
            : { v1: '', v2: '' };

        stage.innerHTML = `
            <p class="sw-hw-prompt">${showSupportDa ? fmtMd(p.promptDa) : fmtMd(p.promptPl)}</p>
            <div class="sw-hw-personal-sentence">
                <span>${p.prefix}</span>
                <input type="text" class="sw-hw-personal-input" id="sw-hw-in1" value="${saved.v1 || ''}" placeholder="..." />
                <span>${p.middle}</span>
                <input type="text" class="sw-hw-personal-input" id="sw-hw-in2" value="${saved.v2 || ''}" placeholder="..." />
                <span>${p.suffix}</span>
            </div>
            <div class="sw-hw-chip-row">
                <span class="sw-hw-chip-lbl">Felt 1:</span>
                ${p.chips1.map(c => `<button type="button" class="sw-hw-starter-chip" data-target="1">${c}</button>`).join('')}
            </div>
            <div class="sw-hw-chip-row">
                <span class="sw-hw-chip-lbl">Felt 2:</span>
                ${p.chips2.map(c => `<button type="button" class="sw-hw-starter-chip" data-target="2">${c}</button>`).join('')}
            </div>
            ${showSupportDa ? `<p class="sw-hw-intro-da"><span class="sw-hw-tag" style="margin-right:0.4rem;">DA</span>${fmtMd(p.hintDa)}</p>` : ''}
            <button type="button" class="sw-hw-primary-btn" id="sw-hw-save-personal">Gem min sætning</button>
            <div id="sw-hw-personal-fb"></div>
        `;

        const in1 = stage.querySelector('#sw-hw-in1');
        const in2 = stage.querySelector('#sw-hw-in2');
        const fbEl = stage.querySelector('#sw-hw-personal-fb');

        stage.querySelectorAll('.sw-hw-starter-chip').forEach(btn => {
            btn.onclick = () => {
                if (btn.dataset.target === '1') in1.value = btn.textContent;
                else in2.value = btn.textContent;
            };
        });

        stage.querySelector('#sw-hw-save-personal').onclick = () => {
            const v1 = in1.value.trim();
            const v2 = in2.value.trim();
            if (!v1 || !v2) {
                fbEl.innerHTML = `<div class="sw-hw-feedback err">Udfyld begge felter (eller klik på et forslag ovenfor).</div>`;
                return;
            }
            markStepDone(track.id, 'personal', { v1, v2 });
            const da1 = (p.chips1Da && p.chips1Da[v1]) || v1;
            const da2 = (p.chips2Da && p.chips2Da[v2]) || v2;
            const fullDa = p.prefixDa ? `${p.prefixDa}${da1}${p.middleDa || ''}${da2}${p.suffixDa || '.'}` : '';
            fbEl.innerHTML = `
                <div class="sw-hw-feedback ok">
                    <div>Gemt! Din polske hverdagssætning: <strong>${p.prefix}${v1}${p.middle}${v2}${p.suffix}</strong></div>
                    ${showSupportDa && fullDa ? `
                        <div class="sw-hw-feedback-da">
                            <span class="sw-hw-tag" style="margin-right:0.45rem;">DA</span>
                            <span>${fullDa}</span>
                        </div>
                    ` : ''}
                </div>
                <button type="button" class="sw-hw-primary-btn" style="margin-top:0.75rem;" id="sw-hw-back-overview">Tilbage til alle 6 personer →</button>
            `;
            fbEl.querySelector('#sw-hw-back-overview').onclick = () => {
                activeTrackId = null;
                render();
            };
        };
    }

    function render() {
        if (!activeTrackId) {
            renderOverview();
        } else {
            const track = HVERDAG_TRACKS.find(t => t.id === activeTrackId);
            if (track) renderTrackDetail(track);
            else renderOverview();
        }
    }

    render();
}
