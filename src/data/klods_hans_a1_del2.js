/**
 * klods_hans_a1_del2.js
 *
 * A1-version af Del 2 i H.C. Andersens "Klods-Hans" (På landevejen - levende prosa i nutid)
 * med 45 målrettede A1-opgaver fordelt på 7 kategorier:
 * detektiv (5), verber (8), substantiver (8), pronominer (6),
 * adjektiver (6), adverbier (6), sammenhaeng (6).
 */

export const KLODS_HANS_A1_DEL2_SECTION = {
    chapter: 'Del 2 · På landevejen (A1)',
    chapterEn: 'Part 2 · On the Country Road (A1)',
    vrimmelImage: 'assets/klods_hans_scene2.jpg',
    audioText: 'De to brødre rider foran på deres fine heste. De taler ikke, for de tænker på alle de kloge ord. Klods-Hans rider bagved på sin ged. Han er glad og kigger ud over vejen. Pludselig finder han en død krage på landevejen. Se, hvad jeg finder! råber han til brødrene. Brødrene vender sig om og griner højt. Hvad vil du med en død krage? spørger de. Jeg vil give den til prinsessen! svarer Klods-Hans og smiler. Lidt senere finder han en gammel træsko i græsset. Den er helt fantastisk! råber han. Brødrene ryster på hovedet og rider videre. Du er ikke klog! siger de. Så ser han mudder i grøften. Han fylder sin lomme med mudder. Det er den fineste slags! siger han. Klods-Hans rider glad videre mod slottet. Her kommer jeg! råber han højt.',
    text: 'De to brødre rider foran på deres fine heste. De taler ikke, for de tænker på alle de kloge ord.\n\nKlods-Hans rider bagved på sin ged. Han er glad og kigger ud over vejen.\n\nPludselig finder han en død krage på landevejen. »Se, hvad jeg finder!« råber han til brødrene.\n\nBrødrene vender sig om og griner højt. »Hvad vil du med en død krage?« spørger de.\n\n»Jeg vil give den til prinsessen!« svarer Klods-Hans og smiler.\n\nLidt senere finder han en gammel træsko i græsset. »Den er helt fantastisk!« råber han.\n\nBrødrene ryster på hovedet og rider videre. »Du er ikke klog!« siger de.\n\nSå ser han mudder i grøften. Han fylder sin lomme med mudder. »Det er den fineste slags!« siger han.\n\nKlods-Hans rider glad videre mod slottet. »Her kommer jeg!« råber han højt.',
    hotspots: [
        { x: 74, y: 44, type: 'vrb', word: 'rider', label: 'rider bagefter', info: 'Verbum: at ride' },
        { x: 74, y: 70, type: 'sub', word: 'ged', label: 'en ged', info: 'Substantiv: en ged' },
        { x: 81, y: 20, type: 'sub', word: 'fugl', label: 'en død krage', info: 'Substantiv: en fugl (krage)' },
        { x: 34, y: 45, type: 'sub', word: 'bror', label: 'storebror', info: 'Substantiv: en bror' },
        { x: 42, y: 48, type: 'vrb', word: 'tænker', label: 'at tænke', info: 'Verbum: at tænke' },
        { x: 38, y: 55, type: 'sub', word: 'hest', label: 'to heste', info: 'Substantiv: to heste' },
        { x: 19, y: 88, type: 'sub', word: 'træsko', label: 'en gammel træsko', info: 'Substantiv: en træsko' },
        { x: 23, y: 82, type: 'sub', word: 'mudder', label: 'mudder / pludder', info: 'Substantiv: mudder' },
        { x: 50, y: 50, type: 'sub', word: 'vej', label: 'en landevej', info: 'Substantiv: en landevej' },
        { x: 37, y: 20, type: 'sub', word: 'slot', label: 'et slot', info: 'Substantiv: et slot' }
    ],
    dialogue: [
        {
            speaker: 'Fortæller',
            speakerIcon: '',
            audioText: 'De to brødre rider foran på deres fine heste. De taler ikke, for de tænker på alle de kloge ord.',
            tokens: [
                { text: 'De', type: 'plain' }, { text: ' ', type: 'plain' },
                { text: 'to', type: 'plain' }, { text: ' ', type: 'plain' },
                { text: 'brødre', type: 'sub', key: 'bror' }, { text: ' ', type: 'plain' },
                { text: 'rider', type: 'vrb', key: 'ride' }, { text: ' ', type: 'plain' },
                { text: 'foran', type: 'adv', key: 'foran' }, { text: ' ', type: 'plain' },
                { text: 'på', type: 'prep', key: 'på' }, { text: ' ', type: 'plain' },
                { text: 'deres', type: 'pro', key: 'deres' }, { text: ' ', type: 'plain' },
                { text: 'fine', type: 'adj', key: 'fin' }, { text: ' ', type: 'plain' },
                { text: 'heste', type: 'sub', key: 'hest' }, { text: '. ', type: 'plain' },
                { text: 'De', type: 'pro', key: 'de' }, { text: ' ', type: 'plain' },
                { text: 'taler', type: 'vrb', key: 'tale' }, { text: ' ', type: 'plain' },
                { text: 'ikke', type: 'adv', key: 'ikke' }, { text: ', ', type: 'plain' },
                { text: 'for', type: 'konj', key: 'for', connType: 'aarsag' }, { text: ' ', type: 'plain' },
                { text: 'de', type: 'pro', key: 'de' }, { text: ' ', type: 'plain' },
                { text: 'tænker', type: 'vrb', key: 'tænke' }, { text: ' ', type: 'plain' },
                { text: 'på', type: 'prep', key: 'på' }, { text: ' ', type: 'plain' },
                { text: 'alle', type: 'pro', key: 'alle' }, { text: ' ', type: 'plain' },
                { text: 'de', type: 'plain' }, { text: ' ', type: 'plain' },
                { text: 'kloge', type: 'adj', key: 'klog' }, { text: ' ', type: 'plain' },
                { text: 'ord', type: 'sub', key: 'ord' }, { text: '.', type: 'plain' }
            ]
        },
        {
            speaker: 'Fortæller',
            speakerIcon: '',
            audioText: 'Klods-Hans rider bagved på sin ged. Han er glad og kigger ud over vejen.',
            tokens: [
                { text: 'Klods-Hans', type: 'sub', key: 'klods-hans' }, { text: ' ', type: 'plain' },
                { text: 'rider', type: 'vrb', key: 'ride' }, { text: ' ', type: 'plain' },
                { text: 'bagved', type: 'adv', key: 'bagved' }, { text: ' ', type: 'plain' },
                { text: 'på', type: 'prep', key: 'på' }, { text: ' ', type: 'plain' },
                { text: 'sin', type: 'pro', key: 'sin' }, { text: ' ', type: 'plain' },
                { text: 'ged', type: 'sub', key: 'ged' }, { text: '. ', type: 'plain' },
                { text: 'Han', type: 'pro', key: 'han' }, { text: ' ', type: 'plain' },
                { text: 'er', type: 'vrb', key: 'være' }, { text: ' ', type: 'plain' },
                { text: 'glad', type: 'adj', key: 'glad' }, { text: ' ', type: 'plain' },
                { text: 'og', type: 'konj', key: 'og', connType: 'tilfoejelse' }, { text: ' ', type: 'plain' },
                { text: 'kigger', type: 'vrb', key: 'kigge' }, { text: ' ', type: 'plain' },
                { text: 'ud', type: 'adv', key: 'ud' }, { text: ' ', type: 'plain' },
                { text: 'over', type: 'prep', key: 'over' }, { text: ' ', type: 'plain' },
                { text: 'vejen', type: 'sub', key: 'vej' }, { text: '.', type: 'plain' }
            ]
        },
        {
            speaker: 'Klods-Hans',
            speakerIcon: '',
            audioText: 'Pludselig finder han en død krage på landevejen. Se, hvad jeg finder! råber han til brødrene.',
            tokens: [
                { text: 'Pludselig', type: 'adv', key: 'pludselig', connType: 'tid' }, { text: ' ', type: 'plain' },
                { text: 'finder', type: 'vrb', key: 'finde' }, { text: ' ', type: 'plain' },
                { text: 'han', type: 'pro', key: 'han' }, { text: ' ', type: 'plain' },
                { text: 'en', type: 'plain' }, { text: ' ', type: 'plain' },
                { text: 'død', type: 'adj', key: 'død' }, { text: ' ', type: 'plain' },
                { text: 'krage', type: 'sub', key: 'krage' }, { text: ' ', type: 'plain' },
                { text: 'på', type: 'prep', key: 'på' }, { text: ' ', type: 'plain' },
                { text: 'landevejen', type: 'sub', key: 'landevej' }, { text: '. »', type: 'plain' },
                { text: 'Se', type: 'vrb', key: 'se' }, { text: ', ', type: 'plain' },
                { text: 'hvad', type: 'pro', key: 'hvad' }, { text: ' ', type: 'plain' },
                { text: 'jeg', type: 'pro', key: 'jeg' }, { text: ' ', type: 'plain' },
                { text: 'finder', type: 'vrb', key: 'finde' }, { text: '!« ', type: 'plain' },
                { text: 'råber', type: 'vrb', key: 'råbe' }, { text: ' ', type: 'plain' },
                { text: 'han', type: 'pro', key: 'han' }, { text: ' ', type: 'plain' },
                { text: 'til', type: 'prep', key: 'til' }, { text: ' ', type: 'plain' },
                { text: 'brødrene', type: 'sub', key: 'bror' }, { text: '.', type: 'plain' }
            ]
        },
        {
            speaker: 'Brødrene',
            speakerIcon: '',
            audioText: 'Brødrene vender sig om og griner højt. Hvad vil du med en død krage? spørger de.',
            tokens: [
                { text: 'Brødrene', type: 'sub', key: 'bror' }, { text: ' ', type: 'plain' },
                { text: 'vender', type: 'vrb', key: 'vende' }, { text: ' ', type: 'plain' },
                { text: 'sig', type: 'pro', key: 'sig' }, { text: ' ', type: 'plain' },
                { text: 'om', type: 'adv', key: 'om' }, { text: ' ', type: 'plain' },
                { text: 'og', type: 'konj', key: 'og', connType: 'tilfoejelse' }, { text: ' ', type: 'plain' },
                { text: 'griner', type: 'vrb', key: 'grine' }, { text: ' ', type: 'plain' },
                { text: 'højt', type: 'adv', key: 'højt' }, { text: '. »', type: 'plain' },
                { text: 'Hvad', type: 'pro', key: 'hvad' }, { text: ' ', type: 'plain' },
                { text: 'vil', type: 'vrb', key: 'vil' }, { text: ' ', type: 'plain' },
                { text: 'du', type: 'pro', key: 'du' }, { text: ' ', type: 'plain' },
                { text: 'med', type: 'prep', key: 'med' }, { text: ' ', type: 'plain' },
                { text: 'en', type: 'plain' }, { text: ' ', type: 'plain' },
                { text: 'død', type: 'adj', key: 'død' }, { text: ' ', type: 'plain' },
                { text: 'krage', type: 'sub', key: 'krage' }, { text: '?« ', type: 'plain' },
                { text: 'spørger', type: 'vrb', key: 'spørge' }, { text: ' ', type: 'plain' },
                { text: 'de', type: 'pro', key: 'de' }, { text: '.', type: 'plain' }
            ]
        },
        {
            speaker: 'Klods-Hans',
            speakerIcon: '',
            audioText: 'Jeg vil give den til prinsessen! svarer Klods-Hans og smiler.',
            tokens: [
                { text: '»', type: 'plain' },
                { text: 'Jeg', type: 'pro', key: 'jeg' }, { text: ' ', type: 'plain' },
                { text: 'vil', type: 'vrb', key: 'vil' }, { text: ' ', type: 'plain' },
                { text: 'give', type: 'vrb', key: 'give' }, { text: ' ', type: 'plain' },
                { text: 'den', type: 'pro', key: 'den' }, { text: ' ', type: 'plain' },
                { text: 'til', type: 'prep', key: 'til' }, { text: ' ', type: 'plain' },
                { text: 'prinsessen', type: 'sub', key: 'datter' }, { text: '!« ', type: 'plain' },
                { text: 'svarer', type: 'vrb', key: 'svare' }, { text: ' ', type: 'plain' },
                { text: 'Klods-Hans', type: 'sub', key: 'klods-hans' }, { text: ' ', type: 'plain' },
                { text: 'og', type: 'konj', key: 'og', connType: 'tilfoejelse' }, { text: ' ', type: 'plain' },
                { text: 'smiler', type: 'vrb', key: 'smile' }, { text: '.', type: 'plain' }
            ]
        },
        {
            speaker: 'Fortæller',
            speakerIcon: '',
            audioText: 'Lidt senere finder han en gammel træsko i græsset. Den er helt fantastisk! råber han.',
            tokens: [
                { text: 'Lidt', type: 'adv', key: 'lidt' }, { text: ' ', type: 'plain' },
                { text: 'senere', type: 'adv', key: 'senere', connType: 'tid' }, { text: ' ', type: 'plain' },
                { text: 'finder', type: 'vrb', key: 'finde' }, { text: ' ', type: 'plain' },
                { text: 'han', type: 'pro', key: 'han' }, { text: ' ', type: 'plain' },
                { text: 'en', type: 'plain' }, { text: ' ', type: 'plain' },
                { text: 'gammel', type: 'adj', key: 'gammel' }, { text: ' ', type: 'plain' },
                { text: 'træsko', type: 'sub', key: 'træsko' }, { text: ' ', type: 'plain' },
                { text: 'i', type: 'prep', key: 'i' }, { text: ' ', type: 'plain' },
                { text: 'græsset', type: 'sub', key: 'græs' }, { text: '. »', type: 'plain' },
                { text: 'Den', type: 'pro', key: 'den' }, { text: ' ', type: 'plain' },
                { text: 'er', type: 'vrb', key: 'være' }, { text: ' ', type: 'plain' },
                { text: 'helt', type: 'adv', key: 'helt' }, { text: ' ', type: 'plain' },
                { text: 'fantastisk', type: 'adj', key: 'fantastisk' }, { text: '!« ', type: 'plain' },
                { text: 'råber', type: 'vrb', key: 'råbe' }, { text: ' ', type: 'plain' },
                { text: 'han', type: 'pro', key: 'han' }, { text: '.', type: 'plain' }
            ]
        },
        {
            speaker: 'Brødrene',
            speakerIcon: '',
            audioText: 'Brødrene ryster på hovedet og rider videre. Du er ikke klog! siger de.',
            tokens: [
                { text: 'Brødrene', type: 'sub', key: 'bror' }, { text: ' ', type: 'plain' },
                { text: 'ryster', type: 'vrb', key: 'ryste' }, { text: ' ', type: 'plain' },
                { text: 'på', type: 'prep', key: 'på' }, { text: ' ', type: 'plain' },
                { text: 'hovedet', type: 'sub', key: 'hoved' }, { text: ' ', type: 'plain' },
                { text: 'og', type: 'konj', key: 'og', connType: 'tilfoejelse' }, { text: ' ', type: 'plain' },
                { text: 'rider', type: 'vrb', key: 'ride' }, { text: ' ', type: 'plain' },
                { text: 'videre', type: 'adv', key: 'videre' }, { text: '. »', type: 'plain' },
                { text: 'Du', type: 'pro', key: 'du' }, { text: ' ', type: 'plain' },
                { text: 'er', type: 'vrb', key: 'være' }, { text: ' ', type: 'plain' },
                { text: 'ikke', type: 'adv', key: 'ikke' }, { text: ' ', type: 'plain' },
                { text: 'klog', type: 'adj', key: 'klog' }, { text: '!« ', type: 'plain' },
                { text: 'siger', type: 'vrb', key: 'sige' }, { text: ' ', type: 'plain' },
                { text: 'de', type: 'pro', key: 'de' }, { text: '.', type: 'plain' }
            ]
        },
        {
            speaker: 'Klods-Hans',
            speakerIcon: '',
            audioText: 'Så ser han mudder i grøften. Han fylder sin lomme med mudder. Det er den fineste slags! siger han.',
            tokens: [
                { text: 'Så', type: 'adv', key: 'så', connType: 'tid' }, { text: ' ', type: 'plain' },
                { text: 'ser', type: 'vrb', key: 'se' }, { text: ' ', type: 'plain' },
                { text: 'han', type: 'pro', key: 'han' }, { text: ' ', type: 'plain' },
                { text: 'mudder', type: 'sub', key: 'mudder' }, { text: ' ', type: 'plain' },
                { text: 'i', type: 'prep', key: 'i' }, { text: ' ', type: 'plain' },
                { text: 'grøften', type: 'sub', key: 'grøft' }, { text: '. ', type: 'plain' },
                { text: 'Han', type: 'pro', key: 'han' }, { text: ' ', type: 'plain' },
                { text: 'fylder', type: 'vrb', key: 'fylde' }, { text: ' ', type: 'plain' },
                { text: 'sin', type: 'pro', key: 'sin' }, { text: ' ', type: 'plain' },
                { text: 'lomme', type: 'sub', key: 'lomme' }, { text: ' ', type: 'plain' },
                { text: 'med', type: 'prep', key: 'med' }, { text: ' ', type: 'plain' },
                { text: 'mudder', type: 'sub', key: 'mudder' }, { text: '. »', type: 'plain' },
                { text: 'Det', type: 'pro', key: 'det' }, { text: ' ', type: 'plain' },
                { text: 'er', type: 'vrb', key: 'være' }, { text: ' ', type: 'plain' },
                { text: 'den', type: 'plain' }, { text: ' ', type: 'plain' },
                { text: 'fineste', type: 'adj', key: 'fin' }, { text: ' ', type: 'plain' },
                { text: 'slags', type: 'sub', key: 'slags' }, { text: '!« ', type: 'plain' },
                { text: 'siger', type: 'vrb', key: 'sige' }, { text: ' ', type: 'plain' },
                { text: 'han', type: 'pro', key: 'han' }, { text: '.', type: 'plain' }
            ]
        },
        {
            speaker: 'Fortæller',
            speakerIcon: '',
            audioText: 'Klods-Hans rider glad videre mod slottet. Her kommer jeg! råber han højt.',
            tokens: [
                { text: 'Klods-Hans', type: 'sub', key: 'klods-hans' }, { text: ' ', type: 'plain' },
                { text: 'rider', type: 'vrb', key: 'ride' }, { text: ' ', type: 'plain' },
                { text: 'glad', type: 'adj', key: 'glad' }, { text: ' ', type: 'plain' },
                { text: 'videre', type: 'adv', key: 'videre' }, { text: ' ', type: 'plain' },
                { text: 'mod', type: 'prep', key: 'mod' }, { text: ' ', type: 'plain' },
                { text: 'slottet', type: 'sub', key: 'slot' }, { text: '. »', type: 'plain' },
                { text: 'Her', type: 'adv', key: 'her' }, { text: ' ', type: 'plain' },
                { text: 'kommer', type: 'vrb', key: 'komme' }, { text: ' ', type: 'plain' },
                { text: 'jeg', type: 'pro', key: 'jeg' }, { text: '!« ', type: 'plain' },
                { text: 'råber', type: 'vrb', key: 'råbe' }, { text: ' ', type: 'plain' },
                { text: 'han', type: 'pro', key: 'han' }, { text: ' ', type: 'plain' },
                { text: 'højt', type: 'adv', key: 'højt' }, { text: '.', type: 'plain' }
            ]
        }
    ],
    tasks: {
        // 0. DETEKTIV (5 opgaver)
        detektiv: {
            title: 'Visuel detektiv (A1)',
            badge: 'Se på billedet',
            icon: '',
            desc: 'Kig på vrimlebilledet af landevejen og svar på 5 korte spørgsmål:',
            descEn: 'Look at the country road illustration and answer 5 short questions:',
            questions: [
                {
                    id: 'a1_s2_d1',
                    line: 1,
                    badge: 'Foran på vejen',
                    prompt: 'Hvem rider foran på landevejen mod slottet?',
                    promptEn: 'Who is riding ahead on the road toward the castle?',
                    options: ['De to store brødre på fine heste', 'Klods-Hans på sin ged', 'Faren fra gården', 'Prinsessen fra slottet'],
                    correct: 0,
                    explanation: '**De to store brødre** rider foran på deres fine heste og tænker på alle de kloge ord.',
                    explanationEn: '**The two older brothers** ride ahead on their fine horses, thinking about all the clever words.'
                },
                {
                    id: 'a1_s2_d2',
                    line: 3,
                    badge: 'Fund 1',
                    prompt: 'Hvad finder Klods-Hans først på landevejen?',
                    promptEn: 'What does Klods-Hans find first on the country road?',
                    options: ['En ny cykel', 'En død krage', 'En kurv med frugt', 'En nøgle'],
                    correct: 1,
                    explanation: 'Pludselig finder Klods-Hans **en død krage** på landevejen og løfter den op.',
                    explanationEn: 'Suddenly Klods-Hans finds **a dead crow** on the road and holds it up.'
                },
                {
                    id: 'a1_s2_d3',
                    line: 6,
                    badge: 'Fund 2',
                    prompt: 'Hvad finder Klods-Hans lidt senere i græsset?',
                    promptEn: 'What does Klods-Hans find a little later in the grass?',
                    options: ['En varm jakke', 'En rød bold', 'En gammel træsko', 'En lille kat'],
                    correct: 2,
                    explanation: 'Lidt senere finder han **en gammel træsko** i græsset og råber: »Den er helt fantastisk!«',
                    explanationEn: 'A little later he finds **an old wooden shoe** in the grass and shouts: "It is completely fantastic!"'
                },
                {
                    id: 'a1_s2_d4',
                    line: 8,
                    badge: 'Fund 3',
                    prompt: 'Hvad fylder Klods-Hans sin lomme med fra grøften?',
                    promptEn: 'What does Klods-Hans fill his pocket with from the ditch?',
                    options: ['Blomster', 'Guldpenge', 'Frisk græs', 'Mudder'],
                    correct: 3,
                    explanation: 'Han ser **mudder** i grøften og fylder sin lomme med mudder.',
                    explanationEn: 'He sees **mud** in the ditch and fills his pocket with mud.'
                },
                {
                    id: 'a1_s2_d5',
                    line: 9,
                    badge: 'Målet forude',
                    prompt: 'Hvad rider brødrene og Klods-Hans hen imod for enden af vejen?',
                    promptEn: 'What are the brothers and Klods-Hans riding toward at the end of the road?',
                    options: ['Slottet på bakken', 'En lille skole', 'En stor skov', 'Stranden ved havet'],
                    correct: 0,
                    explanation: 'For enden af landevejen ligger **slottet**, hvor prinsessen bor.',
                    explanationEn: 'At the end of the country road stands **the castle**, where the princess lives.'
                }
            ]
        },

        // 1. VERBER (8 opgaver: nutid -r, modalverbum vil + infinitiv uden -r, refleksivt verbum, transfer)
        verber: {
            title: 'Verber: Nutid (-r) og vil + infinitiv (A1)',
            badge: 'Nutid (-r) · vil · infinitiv',
            icon: '',
            desc: 'Træn nutid (-r) og modalverbet vil + infinitiv i Del 2 og hverdagen:',
            descEn: 'Practice present tense (-r) and modal verb vil + infinitive in Part 2 and everyday life:',
            questions: [
                {
                    id: 'a1_s2_v1',
                    line: 1,
                    badge: 'Nutid (-r)',
                    diagramFocus: 'nutid',
                    prompt: '»De to brødre ___ foran på deres fine heste. De ___ ikke.« Vælg de to nutidsformer:',
                    promptEn: 'Choose the two present tense verbs: "The two brothers ride ahead... They do not speak."',
                    options: ['ride / tale', 'rider / taler', 'red / talte', 'rider / tale'],
                    correct: 1,
                    explanation: 'I nutid ender verberne på **-r**: *at ride → **rider*** og *at tale → **taler***.',
                    explanationEn: 'In the present tense, the verbs end in **-r**: **rider** and **taler**.'
                },
                {
                    id: 'a1_s2_v2',
                    line: 2,
                    badge: 'Nutid (-r)',
                    diagramFocus: 'nutid',
                    prompt: '»Han er glad og ___ ud over vejen.« Hvilken form af *at kigge* passer i nutid?',
                    promptEn: 'Choose the present tense of *at kigge* ("looks"): "He is happy and ___ out over the road."',
                    options: ['kigge', 'kiggede', 'kigger', 'kig'],
                    correct: 2,
                    explanation: 'Nutid af *at kigge* er **kigger** (stamme + **-r**).',
                    explanationEn: 'The present tense of *at kigge* is **kigger** (ending in **-r**).'
                },
                {
                    id: 'a1_s2_v3',
                    line: 3,
                    badge: 'Nutid (-r)',
                    diagramFocus: 'nutid',
                    prompt: '»Pludselig ___ han en død krage på landevejen.« Vælg nutid af *at finde*:',
                    promptEn: 'Choose the present tense of *at finde*: "Suddenly he ___ a dead crow on the road."',
                    options: ['finder', 'finde', 'fandt', 'find'],
                    correct: 0,
                    explanation: 'Nutid af *at finde* er **finder** (*han finder / jeg finder*).',
                    explanationEn: 'The present tense of *at finde* is **finder**.'
                },
                {
                    id: 'a1_s2_v4',
                    line: 5,
                    badge: 'Modalverbum: vil + infinitiv',
                    diagramFocus: 'fremtid',
                    prompt: 'Klods-Hans siger: »Jeg vil ___ den til prinsessen!« Husk: ingen -r efter **vil**!',
                    promptEn: 'Remember: no -r after **vil**! "I want to ___ it to the princess!"',
                    options: ['giver', 'give', 'gav', 'givet'],
                    correct: 1,
                    explanation: 'Efter modalverbet **vil** står hovedverbet i **infinitiv uden -r**: **Jeg vil give den**.',
                    explanationEn: 'After the modal verb **vil**, the main verb is in the **infinitive without -r**: **vil give**.'
                },
                {
                    id: 'a1_s2_v5',
                    line: 7,
                    badge: 'Nutid (to verber)',
                    diagramFocus: 'nutid',
                    prompt: '»Brødrene ___ på hovedet og ___ videre.« Vælg de rigtige nutidsformer:',
                    promptEn: 'Choose the right present tense verbs: "The brothers shake their heads and ride on."',
                    options: ['ryste / ride', 'ryster / ride', 'ryster / rider', 'rystede / red'],
                    correct: 2,
                    explanation: 'Begge handlinger sker i nutid → **ryster** og **rider** (begge med **-r**).',
                    explanationEn: 'Both actions are in the present tense → **ryster** and **rider** (both end in **-r**).'
                },
                {
                    id: 'a1_s2_v6',
                    line: 8,
                    badge: 'Nutid (se / fylde)',
                    diagramFocus: 'nutid',
                    prompt: '»Så ___ han mudder i grøften. Han ___ sin lomme med mudder.« Vælg nutid:',
                    promptEn: 'Choose the present tense: "Then he sees mud... He fills his pocket with mud."',
                    options: ['se / fylde', 'ser / fylder', 'så / fyldte', 'ser / fylde'],
                    correct: 1,
                    explanation: '*at se → **ser*** og *at fylde → **fylder*** i nutid.',
                    explanationEn: '*at se → **ser*** and *at fylde → **fylder*** in the present tense.'
                },
                {
                    id: 'a1_s2_v7',
                    line: 4,
                    badge: 'Fejl-spejl: vil + infinitiv',
                    diagramFocus: 'fremtid',
                    prompt: 'Pas på! Hvilken hverdagssætning med **vil** er **rigtig**?',
                    promptEn: 'Watch out! Which everyday sentence with **vil** is correct?',
                    options: ['Sara vil giver sin ven en gave.', 'Yusuf vil finder sin bold.', 'Amira vil lave te i køkkenet.', 'De vil rider til slottet.'],
                    correct: 2,
                    explanation: 'Rigtigt: **Amira vil lave te i køkkenet.** Efter **vil** bruger vi infinitiv uden -r (*lave*, ikke *laver*).',
                    explanationEn: 'Correct: **Amira vil lave te i køkkenet.** After **vil**, use the infinitive without -r (*lave*).'
                },
                {
                    id: 'a1_s2_v8',
                    line: 5,
                    badge: 'Nutid i hverdagen (transfer)',
                    diagramFocus: 'nutid',
                    prompt: 'I hverdagen (Sara på vej til arbejde): »Sara ___ en mønt på vejen og ___.«',
                    promptEn: 'Everyday transfer (Sara): "Sara finds a coin on the road and smiles."',
                    options: ['finder / smiler', 'finde / smile', 'finder / smile', 'fandt / smiler'],
                    correct: 0,
                    explanation: 'Ligesom i Del 2 bruger vi nutid med **-r** på begge verber: **finder** og **smiler**.',
                    explanationEn: 'Just like in Part 2, both verbs take present tense **-r**: **finder** and **smiler**.'
                }
            ]
        },

        // 2. SUBSTANTIVER (8 opgaver: en/et, bestemt -en/-et, flertal, utælleligt mudder)
        substantiver: {
            title: 'Substantiver: en/et, bestemt form og flertal (A1)',
            badge: 'en/et · bestemt · flertal',
            icon: '',
            desc: 'Træn en/et, bestemt form (-en/-et/-ne) og flertal fra landevejen:',
            descEn: 'Practice en/et, definite endings (-en/-et/-ne), and plurals from the country road:',
            questions: [
                {
                    id: 'a1_s2_s1',
                    line: 3,
                    badge: 'en-ord (krage)',
                    diagramFocus: 'ubestemt',
                    prompt: 'Klods-Hans finder **___ død krage** på landevejen. Hedder det **en** eller **et** krage?',
                    promptEn: 'Is **krage** (crow) an **en**-word or an **et**-word?',
                    options: ['en', 'et', 'de', 'det'],
                    correct: 0,
                    explanation: 'Det hedder **en krage** (en-ord). I bestemt form: **kragen**.',
                    explanationEn: 'It is **en krage** (*en*-word). Definite form: **kragen**.'
                },
                {
                    id: 'a1_s2_s2',
                    line: 6,
                    badge: 'et-ord (græsset)',
                    diagramFocus: 'bestemt',
                    prompt: 'I teksten står der: »Lidt senere finder han en gammel træsko i **græsset**.« Hvilket køn er *græs*?',
                    promptEn: 'In "i græsset" (in the grass), what gender is **græs**?',
                    options: ['Et en-ord (en græs)', 'Et et-ord (et græs → græsset)', 'Et flertalsord', 'Et verbum'],
                    correct: 1,
                    explanation: 'Endelsen **-et** i **græsset** viser, at det er et **et-ord** (intetkøn): *et græs → **græsset***.',
                    explanationEn: 'The **-et** ending in **græsset** shows it is an **et**-word.'
                },
                {
                    id: 'a1_s2_s3',
                    line: 7,
                    badge: 'et-ord (hovedet)',
                    diagramFocus: 'bestemt',
                    prompt: '»Brødrene ryster på **hovedet**.« Hvad er ubestemt form ental af **hovedet**?',
                    promptEn: 'What is the indefinite singular ("a head") of **hovedet**?',
                    options: ['en hoved', 'et hoved', 'hoveder', 'hovedene'],
                    correct: 1,
                    explanation: '**hovedet** ender på **-et**, så ubestemt form er **et hoved**.',
                    explanationEn: '**hovedet** ends in **-et**, so the indefinite form is **et hoved**.'
                },
                {
                    id: 'a1_s2_s4',
                    line: 8,
                    badge: 'Bestemt form (grøften)',
                    diagramFocus: 'bestemt',
                    prompt: '»Så ser han mudder i **grøften**.« Hvad er ubestemt form ental af **grøften**?',
                    promptEn: 'What is the indefinite singular ("a ditch") of **grøften**?',
                    options: ['et grøft', 'en grøft', 'grøfter', 'grøftene'],
                    correct: 1,
                    explanation: 'Endelsen **-en** i **grøften** viser, at det er et en-ord: **en grøft**.',
                    explanationEn: 'The **-en** ending in **grøften** shows it is an *en*-word: **en grøft**.'
                },
                {
                    id: 'a1_s2_s5',
                    line: 8,
                    badge: 'Utælleligt ord (mudder)',
                    diagramFocus: 'ubestemt',
                    prompt: 'I teksten står der: »Han fylder sin lomme med **mudder**.« Hvorfor står der IKKE *en mudder*?',
                    promptEn: 'Why does the text say **mudder** without *en* or *et*?',
                    options: ['Fordi mudder er et stof, man ikke kan tælle (1, 2, 3...)', 'Fordi mudder er et adjektiv', 'Fordi der kun findes ét mudder i verden', 'Fordi ordet er i datid'],
                    correct: 0,
                    explanation: 'Stoffer man ikke kan tælle (*mudder, vand, kaffe, sukker*) står uden *en/et* i ubestemt form.',
                    explanationEn: 'Uncountable substances (*mudder, vand, kaffe*) do not take *en/et* in the indefinite form.'
                },
                {
                    id: 'a1_s2_s6',
                    line: 1,
                    badge: 'Flertal bestemt (brødrene)',
                    diagramFocus: 'flertal',
                    prompt: 'Først: »De to **brødre** rider foran.« Senere: »**___** vender sig om og griner højt.« Vælg bestemt flertal:',
                    promptEn: 'Choose the definite plural ("the brothers"): "___ turn around and laugh loudly."',
                    options: ['Bror', 'Broren', 'Brødre', 'Brødrene'],
                    correct: 3,
                    explanation: '**en bror – broren – brødre – brødrene** (bestemt flertal med **-ne**).',
                    explanationEn: '**en bror – broren – brødre – brødrene** (definite plural with **-ne**).'
                },
                {
                    id: 'a1_s2_s7',
                    line: 6,
                    badge: 'Ubestemt → Bestemt (træsko)',
                    diagramFocus: 'bestemt',
                    prompt: 'Klods-Hans finder **en gammel træsko**. Hvis vi taler om den bagefter, hedder det bestemt form:',
                    promptEn: 'What is the definite singular ("the wooden shoe") of **en træsko**?',
                    options: ['træskoen', 'træskoet', 'træskor', 'træskoner'],
                    correct: 0,
                    explanation: '**en træsko** er et en-ord → bestemt form ental er **træskoen**.',
                    explanationEn: '**en træsko** is an *en*-word → definite singular is **træskoen**.'
                },
                {
                    id: 'a1_s2_s8',
                    line: 9,
                    badge: 'en eller et? (opsummering)',
                    diagramFocus: 'ubestemt',
                    prompt: 'Hvilken række har **en** og **et** rigtigt på alle tre ord fra Del 2?',
                    promptEn: 'Which row has **en** and **et** right for all three words from Part 2?',
                    options: ['en vej · en lomme · et slot', 'et vej · en lomme · en slot', 'en vej · et lomme · et slot', 'et vej · et lomme · en slot'],
                    correct: 0,
                    explanation: 'Rigtigt: **en vej** (*vejen*), **en lomme** (*lommen*) og **et slot** (*slottet*).',
                    explanationEn: 'Correct: **en vej** (*vejen*), **en lomme** (*lommen*), and **et slot** (*slottet*).'
                }
            ]
        },

        // 3. PRONOMINER (6 opgaver: han/ham, sin/deres, den/det, sig)
        pronominer: {
            title: 'Pronominer: han/ham, sin/deres og den/det (A1)',
            badge: 'sin · deres · den/det · sig',
            icon: '',
            desc: 'Træn personlige pronominer, ejestedord (sin/deres) og den/det i Del 2:',
            descEn: 'Practice personal pronouns, possessives (sin/deres), and den/det in Part 2:',
            questions: [
                {
                    id: 'a1_s2_p1',
                    line: 2,
                    badge: 'Ejestedord: sin (egen)',
                    diagramFocus: 'ejestedord',
                    prompt: '»Klods-Hans rider bagved på ___ ged.« Hvilket ejestedord viser, at det er hans egen ged?',
                    promptEn: 'Which possessive shows it is his own goat: "Klods-Hans rides behind on ___ goat"?',
                    options: ['sin', 'sit', 'sine', 'deres'],
                    correct: 0,
                    explanation: '**en ged** er et en-ord, og den tilhører subjektet (*Klods-Hans*) → **sin ged**.',
                    explanationEn: '**en ged** is an *en*-word belonging to the subject (*Klods-Hans*) → **sin ged**.'
                },
                {
                    id: 'a1_s2_p2',
                    line: 1,
                    badge: 'Ejestedord: deres (flertal)',
                    diagramFocus: 'ejestedord',
                    prompt: '»De to brødre rider foran på ___ fine heste.« Hvilket ejestedord passer til **de**?',
                    promptEn: 'Which possessive matches **de** (they): "The two brothers ride ahead on ___ fine horses"?',
                    options: ['hans', 'sin', 'deres', 'min'],
                    correct: 2,
                    explanation: 'Når flere personer (**de**) ejer noget, bruger vi altid **deres** (*deres fine heste*).',
                    explanationEn: 'When several people (**de**) own something, we always use **deres** ("their").'
                },
                {
                    id: 'a1_s2_p3',
                    line: 5,
                    badge: 'den vs. det (en-ord)',
                    diagramFocus: 'subjekt_objekt',
                    prompt: 'Klods-Hans finder **en død krage**. Han siger: »Jeg vil give ___ til prinsessen!« Hvorfor **den**?',
                    promptEn: 'Klods-Hans says: "Jeg vil give ___ til prinsessen!" Why is it **den**?',
                    options: ['Fordi krage er et en-ord (en krage → den)', 'Fordi krage er et et-ord', 'Fordi der er to krager', 'Fordi prinsessen er en person'],
                    correct: 0,
                    explanation: 'Vi erstatter et **en-ord** (*en krage*, *en træsko*) med **den**: *Jeg vil give **den** til prinsessen!*',
                    explanationEn: 'An **en**-word (*en krage*, *en træsko*) is replaced by **den**.'
                },
                {
                    id: 'a1_s2_p4',
                    line: 8,
                    badge: 'den vs. det (mudder)',
                    diagramFocus: 'subjekt_objekt',
                    prompt: 'Klods-Hans fylder sin lomme med **mudder** (*mudderet* = et-ord). Han siger: »___ er den fineste slags!«',
                    promptEn: 'Choose **Den** or **Det** for *mudder* (an *et*-word): "___ er den fineste slags!"',
                    options: ['Den', 'Det', 'De', 'Han'],
                    correct: 1,
                    explanation: '**mudder** er et et-ord (*mudderet*) - og vi bruger **Det** til at præsentere noget: **Det er den fineste slags!**',
                    explanationEn: '**mudder** is an *et*-word, and Danish uses **Det** to introduce things: **Det er den fineste slags!**'
                },
                {
                    id: 'a1_s2_p5',
                    line: 4,
                    badge: 'Refleksivt pronomen (sig)',
                    diagramFocus: 'subjekt_objekt',
                    prompt: '»Brødrene vender ___ om og griner højt.« Hvilket pronomen hører til **vender ... om**?',
                    promptEn: 'Choose the reflexive pronoun: "The brothers turn ___ around and laugh loudly."',
                    options: ['dem', 'sig', 'ham', 'mig'],
                    correct: 1,
                    explanation: 'Når subjektet (*han, hun, de*) gør noget mod sig selv, bruger vi **sig**: *Brødrene vender **sig** om.*',
                    explanationEn: 'When the subject (*han, hun, de*) acts on itself, Danish uses **sig**: *vender **sig** om*.'
                },
                {
                    id: 'a1_s2_p6',
                    line: 8,
                    badge: 'sin vs. hans (transfer)',
                    diagramFocus: 'ejestedord',
                    prompt: 'I hverdagen (Yusuf): »Yusuf fylder ___ taske med bolde.« (Det er Yusufs egen taske - *en taske*.)',
                    promptEn: 'Everyday transfer: "Yusuf fills ___ bag with balls." (It is Yusuf’s own bag - *en taske*.)',
                    options: ['sin', 'sit', 'deres', 'ham'],
                    correct: 0,
                    explanation: 'Ligesom *Klods-Hans fylder **sin** lomme* bruger vi **sin** om subjektets egen *en*-ting: **sin taske**.',
                    explanationEn: 'Just like *fylder **sin** lomme*, use **sin** for the subject’s own *en*-word: **sin taske**.'
                }
            ]
        },

        // 4. ADJEKTIVER (6 opgaver: køn/tal, flertal +e, superlativ, modsætning, fejl-spejl)
        adjektiver: {
            title: 'Adjektiver: Køn, flertal og gradbøjning (A1)',
            badge: 'en / et (+t) / flertal (+e) / -est',
            icon: '',
            desc: 'Træn adjektiver i grundform, flertal (-e) og højeste grad (-este) fra Del 2:',
            descEn: 'Practice adjectives in base form, plural (-e), and superlative (-este) from Part 2:',
            questions: [
                {
                    id: 'a1_s2_adj1',
                    line: 1,
                    badge: 'Flertal (+e)',
                    diagramFocus: 'koen_tal',
                    prompt: '»De to brødre rider på deres **fine** heste og tænker på alle de **kloge** ord.« Hvorfor har begge adjektiver **-e**?',
                    promptEn: 'Why do both **fine** and **kloge** end in **-e** here?',
                    options: ['Fordi de står i flertal (heste, ord)', 'Fordi de er verber', 'Fordi det er datid', 'Fordi de står sidst i sætningen'],
                    correct: 0,
                    explanation: 'I **flertal** (og i bestemt form) får adjektiver endelsen **-e**: *fin → **fine***, *klog → **kloge***.',
                    explanationEn: 'In the **plural** (and definite form), adjectives take **-e**: *fine heste*, *kloge ord*.'
                },
                {
                    id: 'a1_s2_adj2',
                    line: 3,
                    badge: 'en-ord (grundform)',
                    diagramFocus: 'koen_tal',
                    prompt: 'Klods-Hans finder **en ___ krage** og **en ___ træsko**. Vælg grundformen (en-ord):',
                    promptEn: 'Choose the base forms for *en*-words: "a dead crow and an old wooden shoe".',
                    options: ['dødt / gammelt', 'død / gammel', 'døde / gamle', 'død / gamle'],
                    correct: 1,
                    explanation: 'Ved ubestemte **en-ord** står adjektivet i grundform uden ekstra endelse: **en død krage**, **en gammel træsko**.',
                    explanationEn: 'With indefinite **en**-words, adjectives stay in base form: **en død krage**, **en gammel træsko**.'
                },
                {
                    id: 'a1_s2_adj3',
                    line: 8,
                    badge: 'Højeste grad (fineste)',
                    diagramFocus: 'grad',
                    prompt: 'Klods-Hans siger om mudderet: »Det er den **fineste** slags!« Hvordan gradbøjes **fin**?',
                    promptEn: 'How do you compare the adjective **fin** (fine)?',
                    options: ['fin – finere – finest', 'fin – mere fin – mest fin', 'fin – fint – fine', 'fin – bedre – bedst'],
                    correct: 0,
                    explanation: 'Regelmæssig gradbøjning: **fin – finere – finest** (og med *den*: **den fineste**).',
                    explanationEn: 'Regular comparison: **fin – finere – finest** (with *den*: **den fineste**).'
                },
                {
                    id: 'a1_s2_adj4',
                    line: 6,
                    badge: 'et-ord (+t)',
                    diagramFocus: 'koen_tal',
                    prompt: 'Vi siger *en **gammel** træsko* (en-ord). Hvordan siger vi det med **et slot** (et-ord)?',
                    promptEn: 'How does **gammel** change with the *et*-word **et slot**?',
                    options: ['et gammel slot', 'et gammelt slot', 'et gamle slot', 'et gammeler slot'],
                    correct: 1,
                    explanation: 'Ved et ubestemt **et-ord** får adjektivet **-t**: **et gammelt slot**.',
                    explanationEn: 'With an indefinite **et**-word, the adjective adds **-t**: **et gammelt slot**.'
                },
                {
                    id: 'a1_s2_adj5',
                    line: 7,
                    badge: 'Modsætning (klog / glad)',
                    diagramFocus: 'koen_tal',
                    prompt: 'Brødrene siger: »Du er ikke **klog**!« Hvad er det modsatte af **klog**?',
                    promptEn: 'What is the opposite of **klog** (clever)?',
                    options: ['dum', 'glad', 'fin', 'gammel'],
                    correct: 0,
                    explanation: 'Det modsatte af **klog** er **dum** (mens det modsatte af *glad* er *ked af det*).',
                    explanationEn: 'The opposite of **klog** is **dum** (silly/stupid).'
                },
                {
                    id: 'a1_s2_adj6',
                    line: 2,
                    badge: 'Fejl-spejl (en / et / flertal)',
                    diagramFocus: 'koen_tal',
                    prompt: 'Find den **rigtige** sætning! (Pas på endelserne -t og -e)',
                    promptEn: 'Find the correct sentence! (Watch the -t and -e endings)',
                    options: ['Han har et klogt ord.', 'Han har to fin heste.', 'Hun finder en gammelt træsko.', 'De har en fine ged.'],
                    correct: 0,
                    explanation: 'Rigtigt: **Han har et klogt ord.** (*et ord* = et-ord → **klogt**). De andre mangler eller har forkerte endelser.',
                    explanationEn: 'Correct: **Han har et klogt ord.** (*et ord* is an *et*-word → **klogt**).'
                }
            ]
        },

        // 5. ADVERBIER (6 opgaver: foran/bagved, højt på verbum, pludselig, lidt senere, ikke, helt)
        adverbier: {
            title: 'Adverbier: Sted, tid og hvordan (A1)',
            badge: 'foran/bagved · højt · pludselig · ikke',
            icon: '',
            desc: 'Træn steds-, tids- og mådesadverbier fra landevejen:',
            descEn: 'Practice place, time, and manner adverbs from the country road:',
            questions: [
                {
                    id: 'a1_s2_adv1',
                    line: 1,
                    badge: 'Sted: foran vs. bagved',
                    diagramFocus: 'sted',
                    prompt: '»De to brødre rider **foran**. Klods-Hans rider **___**.« Hvad er det modsatte af **foran**?',
                    promptEn: 'What is the opposite of **foran** (in front)?',
                    options: ['bagved', 'højt', 'pludselig', 'ikke'],
                    correct: 0,
                    explanation: '**foran** (først i rækken) og **bagved** (bagest i rækken) er stedsadverbier, der er hinandens modsætninger.',
                    explanationEn: '**foran** (in front) and **bagved** (behind) are opposite place adverbs.'
                },
                {
                    id: 'a1_s2_adv2',
                    line: 4,
                    badge: 'Adverbium beskriver verbet (højt)',
                    diagramFocus: 'maade',
                    prompt: '»Brødrene griner **højt**.« Og senere: »Klods-Hans råber **højt**.« Hvorfor slutter **højt** på **-t**?',
                    promptEn: 'Why does **højt** end in **-t** in "griner højt" and "råber højt"?',
                    options: ['Fordi det beskriver verbet (hvordan de griner og råber)', 'Fordi brødrene er i flertal', 'Fordi det står først i sætningen', 'Fordi grine er et et-ord'],
                    correct: 0,
                    explanation: 'Når et ord beskriver **hvordan** man gør et verbum (*griner **højt**, råber **højt***), er det et adverbium med **-t**!',
                    explanationEn: 'When a word describes **how** a verb is done (*griner **højt**, råber **højt***), it is an adverb with **-t**.'
                },
                {
                    id: 'a1_s2_adv3',
                    line: 3,
                    badge: 'Tidsadverbium (Pludselig)',
                    diagramFocus: 'tid',
                    prompt: '»**Pludselig** finder han en død krage på landevejen.« Hvad betyder **Pludselig**?',
                    promptEn: 'What does **Pludselig** mean?',
                    options: ['Meget langsomt', 'Uventet og med det samme', 'Hver mandag', 'Aldrig'],
                    correct: 1,
                    explanation: '**Pludselig** betyder *uventet / lige med ét* - og fordi det står på plads 1, kommer verbet på plads 2: *Pludselig **finder** han...*',
                    explanationEn: '**Pludselig** means *suddenly / unexpectedly*.'
                },
                {
                    id: 'a1_s2_adv4',
                    line: 6,
                    badge: 'Tid (Lidt senere)',
                    diagramFocus: 'tid',
                    prompt: '»**Lidt senere** finder han en gammel træsko i græsset.« Hvad fortæller **Lidt senere**?',
                    promptEn: 'What does **Lidt senere** ("A little later") tell us?',
                    options: ['Hvor han er (sted)', 'Hvornår det sker (tid)', 'Hvem han taler med', 'Hvilken farve træskoen har'],
                    correct: 1,
                    explanation: '**Lidt senere** svarer på spørgsmålet **hvornår?** - det flytter historien frem i tid.',
                    explanationEn: '**Lidt senere** answers **when?** - moving the story forward in time.'
                },
                {
                    id: 'a1_s2_adv5',
                    line: 6,
                    badge: 'Grad (helt)',
                    diagramFocus: 'grad',
                    prompt: 'Klods-Hans råber: »Den er **helt** fantastisk!« Hvilken rolle har ordet **helt** foran *fantastisk*?',
                    promptEn: 'What is the role of **helt** ("completely") before *fantastisk*?',
                    options: ['Det forstærker adjektivet (grad: 100 % fantastisk)', 'Det gør sætningen negativ', 'Det viser et sted', 'Det er et forholdsord'],
                    correct: 0,
                    explanation: '**helt** er et gradsadverbium, der forstærker adjektivet: *helt fantastisk*, *helt ny*, *helt rigtigt*.',
                    explanationEn: '**helt** is a degree adverb intensifying the adjective: *completely fantastic*.'
                },
                {
                    id: 'a1_s2_adv6',
                    line: 7,
                    badge: 'Nægtelse: ikke (plads)',
                    diagramFocus: 'maade',
                    prompt: 'Se linje 1 og linje 7: »De taler **ikke**.« og »Du er **ikke** klog!« Hvor står **ikke** i en almindelig hovedsætning?',
                    promptEn: 'Where does **ikke** ("not") stand in a normal main clause?',
                    options: ['Lige efter verbet (taler ikke / er ikke)', 'Helt først i sætningen', 'Foran subjektet', 'Mellem "de" og "taler"'],
                    correct: 0,
                    explanation: 'I en almindelig hovedsætning står **ikke** lige efter det første verbum: *De taler **ikke**.* / *Du er **ikke** klog!*',
                    explanationEn: 'In a standard main clause, **ikke** goes right after the finite verb: *De taler **ikke*** / *Du er **ikke** klog*.'
                }
            ]
        },

        // 6. SAMMENHÆNGSMARKØRER (6 opgaver: for, og, så, men, rækkefølge)
        sammenhaeng: {
            title: 'Sammenhængsord: for, og, så, men (A1)',
            badge: 'for · og · så · rækkefølge',
            icon: '',
            desc: 'Træn bindeordene der forklarer årsag (for), tilføjelse (og), modsætning (men) og rækkefølge:',
            descEn: 'Practice the connectors showing reason (for), addition (og), contrast (men), and sequence:',
            questions: [
                {
                    id: 'a1_s2_c1',
                    line: 1,
                    badge: 'for (årsag / hvorfor)',
                    diagramFocus: 'aarsag',
                    prompt: '»De taler ikke, **___** de tænker på alle de kloge ord.« Hvilket bindeord forklarer **hvorfor** de ikke taler?',
                    promptEn: 'Which connector explains **why** they do not speak?',
                    options: ['men', 'for', 'eller', 'højt'],
                    correct: 1,
                    explanation: '**for** forklarer **årsagen (hvorfor)** i en hovedsætning: De taler ikke, **for** de tænker på kloge ord.',
                    explanationEn: '**for** ("because / for") introduces the reason in a main clause.'
                },
                {
                    id: 'a1_s2_c2',
                    line: 4,
                    badge: 'og (to handlinger)',
                    diagramFocus: 'tilfoejelse',
                    prompt: '»Brødrene vender sig om **___** griner højt.« Hvilket bindeord binder de to handlinger sammen?',
                    promptEn: 'Which connector joins the two actions: "The brothers turn around ___ laugh loudly"?',
                    options: ['for', 'men', 'og', 'eller'],
                    correct: 2,
                    explanation: '**og** binder to handlinger sammen, som brødrene gør lige efter hinanden: *vender sig om **og** griner højt*.',
                    explanationEn: '**og** ("and") joins two actions done by the same subject.'
                },
                {
                    id: 'a1_s2_c3',
                    line: 8,
                    badge: 'Så (næste skridt i tiden)',
                    diagramFocus: 'tid',
                    prompt: 'Først finder han en krage. Lidt senere finder han en træsko. »**Så** ser han mudder i grøften.« Hvad viser **Så** her?',
                    promptEn: 'What does **Så** signal in "Så ser han mudder i grøften"?',
                    options: ['Næste trin i historien (derefter)', 'En modsætning', 'En årsag', 'Et spørgsmål'],
                    correct: 0,
                    explanation: '**Så** driver fortællingen videre til det næste, der sker: *derefter ser han mudder*.',
                    explanationEn: '**Så** ("then") moves the narrative to the next event.'
                },
                {
                    id: 'a1_s2_c4',
                    line: 7,
                    badge: 'men (modsætning)',
                    diagramFocus: 'modsaetning',
                    prompt: '»Brødrene ryster på hovedet, **___** Klods-Hans er glad og rider videre.« Hvilket bindeord passer bedst?',
                    promptEn: 'Which connector fits best: "The brothers shake their heads, ___ Klods-Hans is happy and rides on"?',
                    options: ['og', 'men', 'for', 'så'],
                    correct: 1,
                    explanation: 'Der er en klar **modsætning** mellem brødrene (de ryster på hovedet) og Klods-Hans (han er glad) → **men**.',
                    explanationEn: 'There is a clear contrast between the brothers and Klods-Hans → **men** ("but").'
                },
                {
                    id: 'a1_s2_c5',
                    line: 1,
                    badge: 'for i hverdagen (transfer)',
                    diagramFocus: 'aarsag',
                    prompt: 'I hverdagen (Sara på vej til arbejde): »Sara cykler hurtigt, **___** hun vil komme til tiden.«',
                    promptEn: 'Everyday transfer (Sara): "Sara cycles fast, ___ she wants to arrive on time."',
                    options: ['for', 'men', 'eller', 'ikke'],
                    correct: 0,
                    explanation: 'Ligesom i sætning 1 forklarer **for** årsagen (hvorfor cykler hun hurtigt?).',
                    explanationEn: 'Just like in line 1, **for** ("because") gives the reason.'
                },
                {
                    id: 'a1_s2_c6',
                    line: 3,
                    badge: 'Rækkefølge: først – så – til sidst',
                    diagramFocus: 'tid',
                    prompt: 'I hvilken rækkefølge finder Klods-Hans sine tre ting på landevejen?',
                    promptEn: 'In what order does Klods-Hans find his three things on the road?',
                    options: [
                        'Først mudder. Så en træsko. Til sidst en død krage.',
                        'Først en gammel træsko. Så en død krage. Til sidst mudder.',
                        'Først en død krage. Så en gammel træsko. Til sidst mudder i grøften.',
                        'Først slottet. Så en ged. Til sidst en hest.'
                    ],
                    correct: 2,
                    explanation: '**Først** finder han en død krage. **Så** (lidt senere) finder han en gammel træsko. **Til sidst** fylder han sin lomme med mudder!',
                    explanationEn: '**First** a dead crow, **then** an old wooden shoe, and **finally** mud in the ditch.'
                }
            ]
        }
    }
};
