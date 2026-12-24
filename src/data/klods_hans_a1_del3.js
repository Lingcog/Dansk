/**
 * klods_hans_a1_del3.js
 *
 * A1-version af Del 3 i H.C. Andersens "Klods-Hans" (levende prosa i nutid)
 * - På slottet hos prinsessen - med 45 målrettede A1-opgaver fordelt på
 * 7 kategorier (detektiv, verber, substantiver, pronominer, adjektiver,
 * adverbier og sammenhængsord) inkl. fejl-spejl og hverdags-transfer.
 */

export const KLODS_HANS_A1_DEL3_SECTION = {
    chapter: 'Del 3 · På slottet hos prinsessen (A1)',
    chapterEn: 'Part 3 · At the Castle with the Princess (A1)',
    vrimmelImage: 'assets/klods_hans_scene3.jpg',
    audioText: 'Inde i riddersalen sidder kongen på sin trone. Vis, hvad I kan! siger han. Storebror sveder og stammer. Det er så varmt. Jeg kan ikke huske! siger han. Mellembror sveder også. Jeg glemmer alt. Det er alt for varmt! stønner han. Så kommer Klods-Hans ind med sin ged. Hej! Jeg har en død krage, en træsko og mudder! siger han. Prinsessen lyser op og smiler. Fortæl mere, Klods-Hans! Hvad vil du bruge kragen til? spørger hun. Jeg vil stege den og lave god mad! svarer Klods-Hans. Og hvad vil du stege den i? spørger prinsessen. I træskoen, selvfølgelig! siger han uden at tøve. Hun griner og spørger igen: Og hvad med sovsen? Den er her! råber Klods-Hans og viser mudderet frem. Prinsessen klapper i hænderne. Du er virkelig anderledes! Dig vil jeg have! siger hun. Kongen rejser sig fra tronen. Prinsessen vælger dig, Klods-Hans. Du vinder hendes hjerte! siger han. Hele salen jubler i kor: Hurra for Klods-Hans og prinsessen!',
    text: 'Inde i riddersalen sidder kongen på sin trone. »Vis, hvad I kan!« siger han.\n\nStorebror sveder og stammer. »Det er så varmt. Jeg kan ikke huske!« siger han.\n\nMellembror sveder også. »Jeg glemmer alt. Det er alt for varmt!« stønner han.\n\nSå kommer Klods-Hans ind med sin ged. »Hej! Jeg har en død krage, en træsko og mudder!« siger han.\n\nPrinsessen lyser op og smiler. »Fortæl mere, Klods-Hans! Hvad vil du bruge kragen til?« spørger hun.\n\n»Jeg vil stege den og lave god mad!« svarer Klods-Hans.\n\n»Og hvad vil du stege den i?« spørger prinsessen.\n\n»I træskoen, selvfølgelig!« siger han uden at tøve.\n\nHun griner og spørger igen: »Og hvad med sovsen?«\n\n»Den er her!« råber Klods-Hans og viser mudderet frem.\n\nPrinsessen klapper i hænderne. »Du er virkelig anderledes! Dig vil jeg have!« siger hun.\n\nKongen rejser sig fra tronen. »Prinsessen vælger dig, Klods-Hans. Du vinder hendes hjerte!« siger han.\n\nHele salen jubler i kor: »Hurra for Klods-Hans og prinsessen!«',
    hotspots: [
        { x: 78, y: 52, type: 'sub', word: 'prinsesse', label: 'en prinsesse', info: 'Substantiv: en prinsesse' },
        { x: 86, y: 53, type: 'sub', word: 'konge', label: 'en konge', info: 'Substantiv: en konge' },
        { x: 74, y: 55, type: 'adj', word: 'varm', label: 'varm ovn', info: 'Adjektiv: varm' },
        { x: 42, y: 50, type: 'sub', word: 'fugl', label: 'kragen', info: 'Substantiv: en krage' },
        { x: 44, y: 53, type: 'sub', word: 'sko', label: 'træskoen', info: 'Substantiv: en sko' },
        { x: 55, y: 58, type: 'sub', word: 'mudder', label: 'sovs (mudder)', info: 'Substantiv: mudder' },
        { x: 61, y: 71, type: 'sub', word: 'ged', label: 'geden', info: 'Substantiv: en ged' },
        { x: 13, y: 53, type: 'vrb', word: 'huske', label: 'huske', info: 'Verbum: at huske' },
        { x: 23, y: 56, type: 'vrb', word: 'glemme', label: 'glemt', info: 'Verbum: at glemme' }
    ],
    dialogue: [
        {
            speaker: 'Kongen',
            speakerIcon: '',
            audioText: 'Inde i riddersalen sidder kongen på sin trone. Vis, hvad I kan! siger han.',
            tokens: [
                { text: 'Inde', type: 'adv', key: 'inde' }, { text: ' ', type: 'plain' },
                { text: 'i', type: 'prep', key: 'i' }, { text: ' ', type: 'plain' },
                { text: 'riddersalen', type: 'sub', key: 'riddersal' }, { text: ' ', type: 'plain' },
                { text: 'sidder', type: 'vrb', key: 'sidde' }, { text: ' ', type: 'plain' },
                { text: 'kongen', type: 'sub', key: 'konge' }, { text: ' ', type: 'plain' },
                { text: 'på', type: 'prep', key: 'på' }, { text: ' ', type: 'plain' },
                { text: 'sin', type: 'pro', key: 'sin' }, { text: ' ', type: 'plain' },
                { text: 'trone', type: 'sub', key: 'trone' }, { text: '. »', type: 'plain' },
                { text: 'Vis', type: 'vrb', key: 'vise' }, { text: ', hvad ', type: 'plain' },
                { text: 'I', type: 'pro', key: 'i' }, { text: ' ', type: 'plain' },
                { text: 'kan', type: 'vrb', key: 'kunne' }, { text: '!« ', type: 'plain' },
                { text: 'siger', type: 'vrb', key: 'sige' }, { text: ' ', type: 'plain' },
                { text: 'han', type: 'pro', key: 'han' }, { text: '.', type: 'plain' }
            ]
        },
        {
            speaker: 'Storebror',
            speakerIcon: '',
            audioText: 'Storebror sveder og stammer. Det er så varmt. Jeg kan ikke huske! siger han.',
            tokens: [
                { text: 'Storebror', type: 'sub', key: 'storebror' }, { text: ' ', type: 'plain' },
                { text: 'sveder', type: 'vrb', key: 'svede' }, { text: ' ', type: 'plain' },
                { text: 'og', type: 'konj', key: 'og', connType: 'tilfoejelse' }, { text: ' ', type: 'plain' },
                { text: 'stammer', type: 'vrb', key: 'stamme' }, { text: '. »', type: 'plain' },
                { text: 'Det', type: 'pro', key: 'det' }, { text: ' ', type: 'plain' },
                { text: 'er', type: 'vrb', key: 'være' }, { text: ' ', type: 'plain' },
                { text: 'så', type: 'adv', key: 'så' }, { text: ' ', type: 'plain' },
                { text: 'varmt', type: 'adj', key: 'varm' }, { text: '. ', type: 'plain' },
                { text: 'Jeg', type: 'pro', key: 'jeg' }, { text: ' ', type: 'plain' },
                { text: 'kan', type: 'vrb', key: 'kunne' }, { text: ' ', type: 'plain' },
                { text: 'ikke', type: 'adv', key: 'ikke' }, { text: ' ', type: 'plain' },
                { text: 'huske', type: 'vrb', key: 'huske' }, { text: '!« ', type: 'plain' },
                { text: 'siger', type: 'vrb', key: 'sige' }, { text: ' ', type: 'plain' },
                { text: 'han', type: 'pro', key: 'han' }, { text: '.', type: 'plain' }
            ]
        },
        {
            speaker: 'Mellembror',
            speakerIcon: '',
            audioText: 'Mellembror sveder også. Jeg glemmer alt. Det er alt for varmt! stønner han.',
            tokens: [
                { text: 'Mellembror', type: 'sub', key: 'mellembror' }, { text: ' ', type: 'plain' },
                { text: 'sveder', type: 'vrb', key: 'svede' }, { text: ' ', type: 'plain' },
                { text: 'også', type: 'adv', key: 'også' }, { text: '. »', type: 'plain' },
                { text: 'Jeg', type: 'pro', key: 'jeg' }, { text: ' ', type: 'plain' },
                { text: 'glemmer', type: 'vrb', key: 'glemme' }, { text: ' alt. ', type: 'plain' },
                { text: 'Det', type: 'pro', key: 'det' }, { text: ' ', type: 'plain' },
                { text: 'er', type: 'vrb', key: 'være' }, { text: ' ', type: 'plain' },
                { text: 'alt for', type: 'adv', key: 'alt_for' }, { text: ' ', type: 'plain' },
                { text: 'varmt', type: 'adj', key: 'varm' }, { text: '!« ', type: 'plain' },
                { text: 'stønner', type: 'vrb', key: 'stønne' }, { text: ' ', type: 'plain' },
                { text: 'han', type: 'pro', key: 'han' }, { text: '.', type: 'plain' }
            ]
        },
        {
            speaker: 'Klods-Hans',
            speakerIcon: '',
            audioText: 'Så kommer Klods-Hans ind med sin ged. Hej! Jeg har en død krage, en træsko og mudder! siger han.',
            tokens: [
                { text: 'Så', type: 'adv', key: 'så', connType: 'tid' }, { text: ' ', type: 'plain' },
                { text: 'kommer', type: 'vrb', key: 'komme' }, { text: ' ', type: 'plain' },
                { text: 'Klods-Hans', type: 'sub', key: 'klods-hans' }, { text: ' ', type: 'plain' },
                { text: 'ind', type: 'adv', key: 'ind' }, { text: ' ', type: 'plain' },
                { text: 'med', type: 'prep', key: 'med' }, { text: ' ', type: 'plain' },
                { text: 'sin', type: 'pro', key: 'sin' }, { text: ' ', type: 'plain' },
                { text: 'ged', type: 'sub', key: 'ged' }, { text: '. »Hej! ', type: 'plain' },
                { text: 'Jeg', type: 'pro', key: 'jeg' }, { text: ' ', type: 'plain' },
                { text: 'har', type: 'vrb', key: 'have' }, { text: ' en ', type: 'plain' },
                { text: 'død', type: 'adj', key: 'død' }, { text: ' ', type: 'plain' },
                { text: 'krage', type: 'sub', key: 'fugl' }, { text: ', en ', type: 'plain' },
                { text: 'træsko', type: 'sub', key: 'sko' }, { text: ' ', type: 'plain' },
                { text: 'og', type: 'konj', key: 'og', connType: 'tilfoejelse' }, { text: ' ', type: 'plain' },
                { text: 'mudder', type: 'sub', key: 'mudder' }, { text: '!« ', type: 'plain' },
                { text: 'siger', type: 'vrb', key: 'sige' }, { text: ' ', type: 'plain' },
                { text: 'han', type: 'pro', key: 'han' }, { text: '.', type: 'plain' }
            ]
        },
        {
            speaker: 'Prinsessen',
            speakerIcon: '',
            audioText: 'Prinsessen lyser op og smiler. Fortæl mere, Klods-Hans! Hvad vil du bruge kragen til? spørger hun.',
            tokens: [
                { text: 'Prinsessen', type: 'sub', key: 'prinsesse' }, { text: ' ', type: 'plain' },
                { text: 'lyser', type: 'vrb', key: 'lyse' }, { text: ' ', type: 'plain' },
                { text: 'op', type: 'adv', key: 'op' }, { text: ' ', type: 'plain' },
                { text: 'og', type: 'konj', key: 'og', connType: 'tilfoejelse' }, { text: ' ', type: 'plain' },
                { text: 'smiler', type: 'vrb', key: 'smile' }, { text: '. »', type: 'plain' },
                { text: 'Fortæl', type: 'vrb', key: 'fortælle' }, { text: ' ', type: 'plain' },
                { text: 'mere', type: 'adv', key: 'mere' }, { text: ', ', type: 'plain' },
                { text: 'Klods-Hans', type: 'sub', key: 'klods-hans' }, { text: '! Hvad ', type: 'plain' },
                { text: 'vil', type: 'vrb', key: 'ville' }, { text: ' ', type: 'plain' },
                { text: 'du', type: 'pro', key: 'du' }, { text: ' ', type: 'plain' },
                { text: 'bruge', type: 'vrb', key: 'bruge' }, { text: ' ', type: 'plain' },
                { text: 'kragen', type: 'sub', key: 'fugl' }, { text: ' ', type: 'plain' },
                { text: 'til', type: 'prep', key: 'til' }, { text: '?« ', type: 'plain' },
                { text: 'spørger', type: 'vrb', key: 'spørge' }, { text: ' ', type: 'plain' },
                { text: 'hun', type: 'pro', key: 'hun' }, { text: '.', type: 'plain' }
            ]
        },
        {
            speaker: 'Klods-Hans',
            speakerIcon: '',
            audioText: 'Jeg vil stege den og lave god mad! svarer Klods-Hans.',
            tokens: [
                { text: '»', type: 'plain' },
                { text: 'Jeg', type: 'pro', key: 'jeg' }, { text: ' ', type: 'plain' },
                { text: 'vil', type: 'vrb', key: 'ville' }, { text: ' stege ', type: 'plain' },
                { text: 'den', type: 'pro', key: 'den' }, { text: ' ', type: 'plain' },
                { text: 'og', type: 'konj', key: 'og', connType: 'tilfoejelse' }, { text: ' ', type: 'plain' },
                { text: 'lave', type: 'vrb', key: 'gøre' }, { text: ' ', type: 'plain' },
                { text: 'god', type: 'adj', key: 'god' }, { text: ' ', type: 'plain' },
                { text: 'mad', type: 'sub', key: 'mad' }, { text: '!« ', type: 'plain' },
                { text: 'svarer', type: 'vrb', key: 'svare' }, { text: ' ', type: 'plain' },
                { text: 'Klods-Hans', type: 'sub', key: 'klods-hans' }, { text: '.', type: 'plain' }
            ]
        },
        {
            speaker: 'Prinsessen',
            speakerIcon: '',
            audioText: 'Og hvad vil du stege den i? spørger prinsessen.',
            tokens: [
                { text: '»', type: 'plain' },
                { text: 'Og', type: 'konj', key: 'og', connType: 'tilfoejelse' }, { text: ' hvad ', type: 'plain' },
                { text: 'vil', type: 'vrb', key: 'ville' }, { text: ' ', type: 'plain' },
                { text: 'du', type: 'pro', key: 'du' }, { text: ' stege ', type: 'plain' },
                { text: 'den', type: 'pro', key: 'den' }, { text: ' ', type: 'plain' },
                { text: 'i', type: 'prep', key: 'i' }, { text: '?« ', type: 'plain' },
                { text: 'spørger', type: 'vrb', key: 'spørge' }, { text: ' ', type: 'plain' },
                { text: 'prinsessen', type: 'sub', key: 'prinsesse' }, { text: '.', type: 'plain' }
            ]
        },
        {
            speaker: 'Klods-Hans',
            speakerIcon: '',
            audioText: 'I træskoen, selvfølgelig! siger han uden at tøve.',
            tokens: [
                { text: '»', type: 'plain' },
                { text: 'I', type: 'prep', key: 'i' }, { text: ' ', type: 'plain' },
                { text: 'træskoen', type: 'sub', key: 'sko' }, { text: ', ', type: 'plain' },
                { text: 'selvfølgelig', type: 'adv', key: 'selvfoelgelig' }, { text: '!« ', type: 'plain' },
                { text: 'siger', type: 'vrb', key: 'sige' }, { text: ' ', type: 'plain' },
                { text: 'han', type: 'pro', key: 'han' }, { text: ' ', type: 'plain' },
                { text: 'uden', type: 'prep', key: 'uden' }, { text: ' at ', type: 'plain' },
                { text: 'tøve', type: 'vrb', key: 'tøve' }, { text: '.', type: 'plain' }
            ]
        },
        {
            speaker: 'Prinsessen',
            speakerIcon: '',
            audioText: 'Hun griner og spørger igen: Og hvad med sovsen?',
            tokens: [
                { text: 'Hun', type: 'pro', key: 'hun' }, { text: ' ', type: 'plain' },
                { text: 'griner', type: 'vrb', key: 'grine' }, { text: ' ', type: 'plain' },
                { text: 'og', type: 'konj', key: 'og', connType: 'tilfoejelse' }, { text: ' ', type: 'plain' },
                { text: 'spørger', type: 'vrb', key: 'spørge' }, { text: ' ', type: 'plain' },
                { text: 'igen', type: 'adv', key: 'igen' }, { text: ': »', type: 'plain' },
                { text: 'Og', type: 'konj', key: 'og', connType: 'tilfoejelse' }, { text: ' hvad ', type: 'plain' },
                { text: 'med', type: 'prep', key: 'med' }, { text: ' sovsen?«', type: 'plain' }
            ]
        },
        {
            speaker: 'Klods-Hans',
            speakerIcon: '',
            audioText: 'Den er her! råber Klods-Hans og viser mudderet frem.',
            tokens: [
                { text: '»', type: 'plain' },
                { text: 'Den', type: 'pro', key: 'den' }, { text: ' ', type: 'plain' },
                { text: 'er', type: 'vrb', key: 'være' }, { text: ' ', type: 'plain' },
                { text: 'her', type: 'adv', key: 'her' }, { text: '!« ', type: 'plain' },
                { text: 'råber', type: 'vrb', key: 'råbe' }, { text: ' ', type: 'plain' },
                { text: 'Klods-Hans', type: 'sub', key: 'klods-hans' }, { text: ' ', type: 'plain' },
                { text: 'og', type: 'konj', key: 'og', connType: 'tilfoejelse' }, { text: ' ', type: 'plain' },
                { text: 'viser', type: 'vrb', key: 'vise' }, { text: ' ', type: 'plain' },
                { text: 'mudderet', type: 'sub', key: 'mudder' }, { text: ' ', type: 'plain' },
                { text: 'frem', type: 'adv', key: 'frem' }, { text: '.', type: 'plain' }
            ]
        },
        {
            speaker: 'Prinsessen',
            speakerIcon: '',
            audioText: 'Prinsessen klapper i hænderne. Du er virkelig anderledes! Dig vil jeg have! siger hun.',
            tokens: [
                { text: 'Prinsessen', type: 'sub', key: 'prinsesse' }, { text: ' ', type: 'plain' },
                { text: 'klapper', type: 'vrb', key: 'klappe' }, { text: ' ', type: 'plain' },
                { text: 'i', type: 'prep', key: 'i' }, { text: ' ', type: 'plain' },
                { text: 'hænderne', type: 'sub', key: 'hånd' }, { text: '. »', type: 'plain' },
                { text: 'Du', type: 'pro', key: 'du' }, { text: ' ', type: 'plain' },
                { text: 'er', type: 'vrb', key: 'være' }, { text: ' ', type: 'plain' },
                { text: 'virkelig', type: 'adv', key: 'virkelig' }, { text: ' anderledes! ', type: 'plain' },
                { text: 'Dig', type: 'pro', key: 'dig' }, { text: ' ', type: 'plain' },
                { text: 'vil', type: 'vrb', key: 'ville' }, { text: ' ', type: 'plain' },
                { text: 'jeg', type: 'pro', key: 'jeg' }, { text: ' ', type: 'plain' },
                { text: 'have', type: 'vrb', key: 'have' }, { text: '!« ', type: 'plain' },
                { text: 'siger', type: 'vrb', key: 'sige' }, { text: ' ', type: 'plain' },
                { text: 'hun', type: 'pro', key: 'hun' }, { text: '.', type: 'plain' }
            ]
        },
        {
            speaker: 'Kongen',
            speakerIcon: '',
            audioText: 'Kongen rejser sig fra tronen. Prinsessen vælger dig, Klods-Hans. Du vinder hendes hjerte! siger han.',
            tokens: [
                { text: 'Kongen', type: 'sub', key: 'konge' }, { text: ' ', type: 'plain' },
                { text: 'rejser', type: 'vrb', key: 'rejse' }, { text: ' ', type: 'plain' },
                { text: 'sig', type: 'pro', key: 'sig' }, { text: ' ', type: 'plain' },
                { text: 'fra', type: 'prep', key: 'fra' }, { text: ' ', type: 'plain' },
                { text: 'tronen', type: 'sub', key: 'trone' }, { text: '. »', type: 'plain' },
                { text: 'Prinsessen', type: 'sub', key: 'prinsesse' }, { text: ' ', type: 'plain' },
                { text: 'vælger', type: 'vrb', key: 'vælge' }, { text: ' ', type: 'plain' },
                { text: 'dig', type: 'pro', key: 'dig' }, { text: ', ', type: 'plain' },
                { text: 'Klods-Hans', type: 'sub', key: 'klods-hans' }, { text: '. ', type: 'plain' },
                { text: 'Du', type: 'pro', key: 'du' }, { text: ' ', type: 'plain' },
                { text: 'vinder', type: 'vrb', key: 'vinde' }, { text: ' ', type: 'plain' },
                { text: 'hendes', type: 'pro', key: 'hendes' }, { text: ' ', type: 'plain' },
                { text: 'hjerte', type: 'sub', key: 'hjerte' }, { text: '!« ', type: 'plain' },
                { text: 'siger', type: 'vrb', key: 'sige' }, { text: ' ', type: 'plain' },
                { text: 'han', type: 'pro', key: 'han' }, { text: '.', type: 'plain' }
            ]
        },
        {
            speaker: 'Alle',
            speakerIcon: '',
            audioText: 'Hele salen jubler i kor: Hurra for Klods-Hans og prinsessen!',
            tokens: [
                { text: 'Hele', type: 'adj', key: 'hel' }, { text: ' ', type: 'plain' },
                { text: 'salen', type: 'sub', key: 'sal' }, { text: ' ', type: 'plain' },
                { text: 'jubler', type: 'vrb', key: 'juble' }, { text: ' ', type: 'plain' },
                { text: 'i', type: 'prep', key: 'i' }, { text: ' ', type: 'plain' },
                { text: 'kor', type: 'sub', key: 'kor' }, { text: ': »Hurra for ', type: 'plain' },
                { text: 'Klods-Hans', type: 'sub', key: 'klods-hans' }, { text: ' ', type: 'plain' },
                { text: 'og', type: 'konj', key: 'og', connType: 'tilfoejelse' }, { text: ' ', type: 'plain' },
                { text: 'prinsessen', type: 'sub', key: 'prinsesse' }, { text: '!«', type: 'plain' }
            ]
        }
    ],
    tasks: {
        // 0. DETEKTIV (5 opgaver)
        detektiv: {
            title: 'Visuel detektiv (A1)',
            badge: 'Se på billedet',
            icon: '',
            desc: 'Kig på vrimlebilledet fra riddersalen og svar på 5 korte spørgsmål:',
            descEn: 'Look at the scene illustration in the great hall and answer 5 short questions:',
            questions: [
                {
                    id: 'a1_d3_1',
                    line: 1,
                    badge: 'Personer på slottet',
                    diagramFocus: 'detektiv',
                    prompt: 'Hvem sidder til højre på sin trone i riddersalen?',
                    promptEn: 'Who is sitting on his throne on the right side of the great hall?',
                    options: ['Faren fra gården', 'Kongen', 'Storebror', 'En lærer'],
                    correct: 1,
                    explanation: 'Det er **kongen**, som sidder på sin trone ved siden af prinsessen.',
                    explanationEn: 'It is the **king** sitting on his throne next to the princess.'
                },
                {
                    id: 'a1_d3_2',
                    line: 2,
                    badge: 'Hvorfor sveder brødrene?',
                    diagramFocus: 'detektiv',
                    prompt: 'Hvad står der bag ved prinsessen, som gør rummet meget varmt?',
                    promptEn: 'What is behind the princess making the room very hot?',
                    options: ['En stor varm ovn', 'Et koldt vindue', 'En swimmingpool', 'En cykel'],
                    correct: 0,
                    explanation: 'Der står en **varm ovn** i salen - derfor sveder storebror og mellembror og glemmer alt.',
                    explanationEn: 'There is a **hot oven/stove** in the hall - that is why the older brothers sweat and forget everything.'
                },
                {
                    id: 'a1_d3_3',
                    line: 4,
                    badge: 'Hvad har Klods-Hans med?',
                    diagramFocus: 'detektiv',
                    prompt: 'Hvilke tre ting har Klods-Hans med ind i riddersalen?',
                    promptEn: 'Which three things does Klods-Hans bring into the great hall?',
                    options: ['En bog, en sang og en hest', 'En død krage, en træsko og mudder', 'Et æble, en kop te og brød', 'En krone, en ring og en kage'],
                    correct: 1,
                    explanation: 'Klods-Hans kommer ind på sin ged med **en død krage, en træsko og mudder**.',
                    explanationEn: 'Klods-Hans rides in on his goat with **a dead crow, a wooden clog, and mud**.'
                },
                {
                    id: 'a1_d3_4',
                    line: 8,
                    badge: 'Madlavning i salen',
                    diagramFocus: 'detektiv',
                    prompt: 'Hvad vil Klods-Hans stege kragen i?',
                    promptEn: 'What does Klods-Hans want to roast the crow in?',
                    options: ['I en gryde', 'I træskoen', 'I sin taske', 'På en tallerken'],
                    correct: 1,
                    explanation: 'Klods-Hans svarer uden at tøve: »**I træskoen**, selvfølgelig!«',
                    explanationEn: 'Klods-Hans answers without hesitating: "**In the wooden clog**, of course!"'
                },
                {
                    id: 'a1_d3_5',
                    line: 11,
                    badge: 'Prinsessens valg',
                    diagramFocus: 'detektiv',
                    prompt: 'Hvordan reagerer prinsessen, da Klods-Hans viser mudderet som sovs?',
                    promptEn: 'How does the princess react when Klods-Hans shows the mud as sauce?',
                    options: ['Hun bliver sur og går ud', 'Hun griner, klapper i hænderne og vælger Klods-Hans', 'Hun falder i søvn', 'Hun vælger storebror'],
                    correct: 1,
                    explanation: 'Prinsessen **griner og klapper i hænderne**: »Du er virkelig anderledes! Dig vil jeg have!«',
                    explanationEn: 'The princess **laughs and claps her hands**: "You are truly different! You are the one I want!"'
                }
            ]
        },

        // 1. VERBER (8 opgaver: nutid -r, bydeform, modalverbum + infinitiv, fejl-spejl, transfer)
        verber: {
            title: 'Verber: Nutid, bydeform og modalverber (A1)',
            badge: 'Nutid (-r) · bydeform · vil/kan',
            icon: '',
            desc: 'Træn nutid (-r), bydeform (Vis!, Fortæl!) og modalverber (kan, vil) fra Del 3 og hverdagen:',
            descEn: 'Practice present tense (-r), imperatives (Vis!, Fortæl!), and modal verbs (kan, vil) from Part 3 and everyday life:',
            questions: [
                {
                    id: 'a1_d3_v1',
                    line: 1,
                    badge: 'Nutid (-r)',
                    diagramFocus: 'nutid',
                    prompt: 'I sætning 1 står der: »Inde i riddersalen ___ kongen på sin trone.« Vælg nutid:',
                    promptEn: 'Choose the present tense verb: "Inside the great hall the king sits on his throne."',
                    options: ['sidde', 'sidder', 'sad', 'at sidde'],
                    correct: 1,
                    explanation: 'I nutid får verbet **-r**: *at sidde → **sidder*** (nu).',
                    explanationEn: 'In the present tense, the verb takes **-r**: *at sidde → **sidder***.'
                },
                {
                    id: 'a1_d3_v2',
                    line: 2,
                    badge: 'Nutid (-r) · to verber',
                    diagramFocus: 'nutid',
                    prompt: '»Storebror ___ og ___.« Vælg de to rigtige nutidsformer:',
                    promptEn: 'Choose the two present tense verbs: "Storebror sweats and stammers."',
                    options: ['svede / stamme', 'sveder / stammer', 'svedte / stammede', 'sveder / stamme'],
                    correct: 1,
                    explanation: 'Begge handlinger sker nu: **sveder** (*at svede*) og **stammer** (*at stamme*) - begge ender på **-r**.',
                    explanationEn: 'Both actions happen now: **sveder** and **stammer** (both end in **-r**).'
                },
                {
                    id: 'a1_d3_v3',
                    line: 1,
                    badge: 'Bydeform (imperativ)',
                    diagramFocus: 'bydeform',
                    prompt: 'Kongen siger: »**Vis**, hvad I kan!« Og prinsessen siger: »**Fortæl** mere!« Hvilken form er **Vis** og **Fortæl**?',
                    promptEn: 'Which verb form are **Vis** (Show!) and **Fortæl** (Tell!)?',
                    options: ['Nutid med -r', 'Bydeform (en opfordring / ordre uden -e)', 'Datid (før i tiden)', 'Et substantiv'],
                    correct: 1,
                    explanation: 'I **bydeform** (imperativ) fjerner vi **-e** fra infinitiv: *at vise → **Vis!*** og *at fortælle → **Fortæl!***',
                    explanationEn: 'In the **imperative**, we drop **-e** from the infinitive: *vise → **Vis!***, *fortælle → **Fortæl!***'
                },
                {
                    id: 'a1_d3_v4',
                    line: 6,
                    badge: 'Modalverbum: vil + infinitiv',
                    diagramFocus: 'fremtid',
                    prompt: 'Klods-Hans svarer: »Jeg **vil** ___ den og ___ god mad!« Hvilke to former passer efter **vil**?',
                    promptEn: 'Which two verb forms fit after **vil** ("I want to roast it and make good food")?',
                    options: ['steger / laver', 'stege / lave', 'stegt / lavet', 'stege / laver'],
                    correct: 1,
                    explanation: 'Efter modalverbet **vil** står begge verber i **infinitiv uden -r**: *vil **stege** ... og **lave***!',
                    explanationEn: 'After the modal verb **vil**, both verbs stay in the **infinitive without -r**: *stege* and *lave*.'
                },
                {
                    id: 'a1_d3_v5',
                    line: 2,
                    badge: 'Fejl-spejl: kan + infinitiv',
                    diagramFocus: 'nutid',
                    prompt: 'Pas på! Efter *kan* må det næste verbum **ikke** have -r. Hvilken sætning er **rigtig**?',
                    promptEn: 'Watch out! After *kan*, the next verb must NOT have -r. Which sentence is correct?',
                    options: ['Jeg kan ikke husker!', 'Jeg kan ikke huske!', 'Hvad vil du bruger kragen til?', 'Han vil steger den i træskoen.'],
                    correct: 1,
                    explanation: 'Rigtigt: **Jeg kan ikke huske!** Efter *kan* og *vil* bruger vi infinitiv uden -r (*huske, bruge, stege*).',
                    explanationEn: 'Correct: **Jeg kan ikke huske!** After *kan* and *vil*, use the infinitive without -r.'
                },
                {
                    id: 'a1_d3_v6',
                    line: 3,
                    badge: 'Modsætning: huske vs. glemme',
                    diagramFocus: 'nutid',
                    prompt: 'Storebror kan ikke **huske**. Mellembror **glemmer** alt. Hvad er forholdet mellem **huske** og **glemme**?',
                    promptEn: 'What is the relationship between **huske** (remember) and **glemme** (forget)?',
                    options: ['De betyder det samme', 'De er modsætninger', 'Begge er substantiver', 'Begge er datid'],
                    correct: 1,
                    explanation: '**at huske** og **at glemme** er **modsætninger**: Når man ikke kan huske noget, glemmer man det.',
                    explanationEn: '**huske** (remember) and **glemme** (forget) are **opposites**.'
                },
                {
                    id: 'a1_d3_v7',
                    line: 12,
                    badge: 'Nutid (vælger / vinder)',
                    diagramFocus: 'nutid',
                    prompt: 'Kongen siger: »Prinsessen ___ dig, Klods-Hans. Du ___ hendes hjerte!« Vælg de to nutidsformer:',
                    promptEn: 'Choose the present tense verbs: "The princess chooses you. You win her heart!"',
                    options: ['vælge / vinde', 'vælger / vinder', 'valgte / vandt', 'vælger / vinde'],
                    correct: 1,
                    explanation: 'I nutid: *at vælge → **vælger*** og *at vinde → **vinder*** (begge ender på **-r**).',
                    explanationEn: 'Present tense: *vælge → **vælger*** and *vinde → **vinder*** (both end in **-r**).'
                },
                {
                    id: 'a1_d3_v8',
                    line: 6,
                    badge: 'Nutid & vil (transfer)',
                    diagramFocus: 'fremtid',
                    prompt: 'I hverdagen (Amira i køkkenet): »Amira ___ i køkkenet. Hun vil ___ god mad til familien.«',
                    promptEn: 'Everyday transfer (Amira in the kitchen): "Amira smiles in the kitchen. She wants to make good food."',
                    options: ['smile / laver', 'smiler / lave', 'smiler / laver', 'smile / lave'],
                    correct: 1,
                    explanation: '**Amira smiler** (nutid med **-r**), og efter **vil** står infinitiv uden -r: **vil lave**.',
                    explanationEn: '**Amira smiler** (present **-r**), and after **vil** comes the infinitive without -r: **vil lave**.'
                }
            ]
        },

        // 2. SUBSTANTIVER (8 opgaver: en/et, ubestemt → bestemt, flertal, utællelige + transfer)
        substantiver: {
            title: 'Substantiver: Ubestemt, bestemt og flertal (A1)',
            badge: 'en/et · bestemt · flertal',
            icon: '',
            desc: 'Træn en/et, bestemt form (-en/-et/-ne) og flertal fra riddersalen og hverdagen:',
            descEn: 'Practice en/et, definite endings (-en/-et/-ne), and plurals from the great hall and everyday life:',
            questions: [
                {
                    id: 'a1_d3_s1',
                    line: 4,
                    badge: 'Fra ubestemt til bestemt',
                    diagramFocus: 'bestemt',
                    prompt: 'Først siger Klods-Hans: »Jeg har **en død krage**.« Bagefter spørger prinsessen: »Hvad vil du bruge **kragen** til?« Hvorfor skifter ordet til **kragen**?',
                    promptEn: 'Why does **en krage** change to **kragen** in the princess’s question?',
                    options: ['Fordi der pludselig er to krager', 'Fordi vi nu ved præcis hvilken krage de taler om (bestemt form)', 'Fordi krage er et et-ord', 'Fordi det er et verbum'],
                    correct: 1,
                    explanation: 'Første gang er kragen ny (**en krage**). Når vi kender den, bruger vi bestemt form med **-en** → **kragen**.',
                    explanationEn: 'First mention is indefinite (**en krage**); once known, it becomes definite (**kragen**).'
                },
                {
                    id: 'a1_d3_s2',
                    line: 8,
                    badge: 'Ubestemt → Bestemt (en-ord)',
                    diagramFocus: 'bestemt',
                    prompt: 'Klods-Hans har **en træsko**. Da han peger på den, siger han: »I **___**, selvfølgelig!«',
                    promptEn: 'Choose the definite form of **en træsko** ("in the wooden clog"):',
                    options: ['træskoet', 'træskoen', 'træskone', 'træskoer'],
                    correct: 1,
                    explanation: '**en træsko** er et en-ord → i bestemt form ental hedder den **træskoen**.',
                    explanationEn: '**en træsko** is an *en*-word → definite singular is **træskoen**.'
                },
                {
                    id: 'a1_d3_s3',
                    line: 10,
                    badge: 'Et-ord: mudder → mudderet',
                    diagramFocus: 'bestemt',
                    prompt: 'I linje 10 står der: »Klods-Hans viser **mudderet** frem.« Hvilket køn viser endelsen **-et**?',
                    promptEn: 'Which gender does the **-et** ending in **mudderet** ("the mud") show?',
                    options: ['en-ord (fælleskøn)', 'et-ord (intetkøn)', 'flertal (mange)', 'adjektiv'],
                    correct: 1,
                    explanation: 'Endelsen **-et** viser, at **mudder** er et **et-ord** (intetkøn): *mudder → **mudderet*** (utælleligt stof).',
                    explanationEn: 'The **-et** ending shows **mudder** is an *et*-word (neuter mass noun).'
                },
                {
                    id: 'a1_d3_s4',
                    line: 1,
                    badge: 'en-ord: konge og trone',
                    diagramFocus: 'bestemt',
                    prompt: 'I linje 1: »Inde i riddersalen sidder **kongen** på sin **trone**.« I linje 12 rejser han sig fra **___**. Vælg bestemt form:',
                    promptEn: 'Choose the definite form of **en trone** ("from the throne"):',
                    options: ['tronet', 'tronen', 'troner', 'tronene'],
                    correct: 1,
                    explanation: '**en trone** er et en-ord → bestemt ental hedder **tronen**.',
                    explanationEn: '**en trone** is an *en*-word → definite singular is **tronen**.'
                },
                {
                    id: 'a1_d3_s5',
                    line: 11,
                    badge: 'Uregelmæssigt flertal (hånd)',
                    diagramFocus: 'flertal',
                    prompt: 'Prinsessen klapper i **hænderne** (bestemt flertal). Hvad er ubestemt ental af **hænderne**?',
                    promptEn: 'What is the indefinite singular ("a hand") of **hænderne**?',
                    options: ['en hånd', 'et hånd', 'en hænd', 'et hænder'],
                    correct: 0,
                    explanation: 'Uregelmæssig bøjning (å → æ i flertal): **en hånd – hånden – hænder – hænderne**.',
                    explanationEn: 'Irregular plural (vowel change å → æ): **en hånd – hånden – hænder – hænderne**.'
                },
                {
                    id: 'a1_d3_s6',
                    line: 12,
                    badge: 'Et-ord: et hjerte',
                    diagramFocus: 'ubestemt',
                    prompt: 'Kongen siger: »Du vinder hendes **hjerte**!« Hvilken række viser alle 4 former af **et hjerte** rigtigt?',
                    promptEn: 'Which row shows all 4 forms of **et hjerte** (a heart) correctly?',
                    options: ['et hjerte – hjertet – hjerter – hjerterne', 'en hjerte – hjerten – hjerte – hjertene', 'et hjerte – hjerten – hjerter – hjerterne', 'en hjerte – hjertet – hjerter – hjerterne'],
                    correct: 0,
                    explanation: '**et hjerte** er et et-ord: **et hjerte – hjertet – hjerter – hjerterne**.',
                    explanationEn: '**et hjerte** is an *et*-word: **et hjerte – hjertet – hjerter – hjerterne**.'
                },
                {
                    id: 'a1_d3_s7',
                    line: 5,
                    badge: 'Alle 4 former (en prinsesse)',
                    diagramFocus: 'flertal',
                    prompt: 'Hvilken række viser alle 4 former af **en prinsesse** rigtigt?',
                    promptEn: 'Which row shows all 4 forms of **en prinsesse** correctly?',
                    options: ['en prinsesse – prinsessen – prinsesser – prinsesserne', 'et prinsesse – prinsesset – prinsesser – prinsesserne', 'en prinsesse – prinsessen – prinsesse – prinsessene', 'en prinsesse – prinsesset – prinsesser – prinsessene'],
                    correct: 0,
                    explanation: '**en prinsesse – prinsessen – prinsesser – prinsesserne**.',
                    explanationEn: '**en prinsesse – prinsessen – prinsesser – prinsesserne**.'
                },
                {
                    id: 'a1_d3_s8',
                    line: 6,
                    badge: 'Bestemt form i køkkenet (transfer)',
                    diagramFocus: 'bestemt',
                    prompt: 'I hverdagen (Amira laver mad): »Amira har **en gryde** og **en ovn**. Hun sætter maden i ___.«',
                    promptEn: 'Everyday transfer (Amira cooking): "Amira has a pot and an oven. She puts the food in ___."',
                    options: ['ovn', 'ovnen', 'ovnet', 'ovne'],
                    correct: 1,
                    explanation: 'Først nævnes *en ovn* (ubestemt), og derefter kender vi den: **ovnen** (bestemt form ental af et en-ord).',
                    explanationEn: 'First *en ovn* (indefinite), then definite: **ovnen** ("the oven").'
                }
            ]
        },

        // 3. PRONOMINER (6 opgaver: han/hun, du/dig, den, sin/hendes, fejl-spejl, transfer)
        pronominer: {
            title: 'Pronominer: Du/dig, den, sin og hendes (A1)',
            badge: 'du/dig · den · sin · hendes',
            icon: '',
            desc: 'Træn personlige pronominer (du/dig, den) og ejestedord (sin, hendes) fra Del 3 og hverdagen:',
            descEn: 'Practice personal pronouns (du/dig, den) and possessives (sin, hendes) from Part 3 and everyday life:',
            questions: [
                {
                    id: 'a1_d3_p1',
                    line: 11,
                    badge: 'Subjekt (du) vs. objekt (dig)',
                    diagramFocus: 'subjekt_objekt',
                    prompt: 'Prinsessen siger: »**___** er virkelig anderledes! **___** vil jeg have!« Vælg de to rigtige former:',
                    promptEn: 'Choose subject vs. object pronoun: "___ are truly different! ___ I want!"',
                    options: ['Dig / Du', 'Du / Dig', 'Du / Du', 'Dig / Dig'],
                    correct: 1,
                    explanation: '**Du** er subjekt (*Du er anderledes*). **Dig** er objekt (*Dig vil jeg have* - »jeg« er subjektet, der vælger »dig«).',
                    explanationEn: '**Du** is the subject (*Du er*), while **Dig** is the object (*Dig vil jeg have*).'
                },
                {
                    id: 'a1_d3_p2',
                    line: 6,
                    badge: 'Pronomen for ting: den (en-ord)',
                    diagramFocus: 'demonstrativ',
                    prompt: 'Prinsessen spørger om **kragen** (*en krage*). Klods-Hans svarer: »Jeg vil stege **___**!« Hvorfor bruger han **den**?',
                    promptEn: 'Why does Klods-Hans say **den** ("it") when referring to **en krage**?',
                    options: ['Fordi "en krage" er et en-ord (en → den)', 'Fordi "krage" er i flertal', 'Fordi "en krage" er et et-ord', 'Fordi det er en person'],
                    correct: 0,
                    explanation: 'Til et **en-ord** (*en krage, en sovs*) bruger vi pronomenet **den**. Til et **et-ord** (*et æble*) bruger vi **det**.',
                    explanationEn: 'For an *en*-word (*en krage, en sovs*), we use **den**. For an *et*-word, we use **det**.'
                },
                {
                    id: 'a1_d3_p3',
                    line: 10,
                    badge: 'Hvad peger "Den" på?',
                    diagramFocus: 'demonstrativ',
                    prompt: 'Prinsessen spørger: »Og hvad med **sovsen**?« Klods-Hans råber: »**Den** er her!« Hvad erstatter **Den**?',
                    promptEn: 'What does **Den** replace in "Den er her!"?',
                    options: ['Tronen', 'Sovsen (en sovs)', 'Kongen', 'Hænderne'],
                    correct: 1,
                    explanation: '**Den** peger tilbage på **sovsen** (*en sovs* → **den**).',
                    explanationEn: '**Den** refers back to **sovsen** (*en sovs* → **den**).'
                },
                {
                    id: 'a1_d3_p4',
                    line: 4,
                    badge: 'Ejestedord: sin (egen)',
                    diagramFocus: 'ejestedord',
                    prompt: 'I linje 1 sidder kongen på **sin** trone, og i linje 4 kommer Klods-Hans ind med **sin** ged. Hvem ejer geden?',
                    promptEn: 'In "Klods-Hans kommer ind med sin ged", whose goat is it?',
                    options: ['Kongens ged', 'Klods-Hans’ egen ged', 'Prinsessens ged', 'Storebrors ged'],
                    correct: 1,
                    explanation: '**sin** viser tilbage til sætningens eget subjekt (han/hun): Klods-Hans har **sin egen** ged med.',
                    explanationEn: '**sin** refers back to the subject of the sentence: Klods-Hans’s **own** goat.'
                },
                {
                    id: 'a1_d3_p5',
                    line: 12,
                    badge: 'Ejestedord: hendes',
                    diagramFocus: 'ejestedord',
                    prompt: 'Kongen siger til Klods-Hans: »Du vinder **___** hjerte!« (prinsessens hjerte). Hvilket ord passer?',
                    promptEn: 'Choose the right possessive pronoun: "You win ___ heart!" (the princess’s heart)',
                    options: ['hans', 'hendes', 'min', 'deres'],
                    correct: 1,
                    explanation: 'Prinsessen er en kvinde (*hun*) → hendes ejestedord er **hendes** (*hendes hjerte*).',
                    explanationEn: 'The princess is female (*hun*) → her possessive pronoun is **hendes**.'
                },
                {
                    id: 'a1_d3_p6',
                    line: 12,
                    badge: 'Fejl-spejl: du / dig (transfer)',
                    diagramFocus: 'subjekt_objekt',
                    prompt: 'I hverdagen (Yusuf til fodbold): Hvilken sætning bruger **du** og **dig** rigtigt?',
                    promptEn: 'Everyday transfer (Yusuf at football): Which sentence uses **du** and **dig** correctly?',
                    options: ['Træneren vælger du i dag.', 'Træneren vælger dig, for du spiller godt!', 'Dig spiller godt i dag.', 'Du vælger træneren dig.'],
                    correct: 1,
                    explanation: 'Rigtigt: »Træneren vælger **dig** (objekt), for **du** (subjekt) spiller godt!«',
                    explanationEn: 'Correct: »Træneren vælger **dig** (object), for **du** (subject) spiller godt!«'
                }
            ]
        },

        // 4. ADJEKTIVER (6 opgaver: en-ord, et-ord +t, bestemt +e, modsætninger, transfer)
        adjektiver: {
            title: 'Adjektiver: Bøjning efter køn og tal (A1)',
            badge: 'en · et (+t) · bestemt (+e)',
            icon: '',
            desc: 'Træn hvordan adjektiver som varm, død, god og hel bøjes i Del 3 og i hverdagen:',
            descEn: 'Practice how adjectives like varm, død, god, and hel change in Part 3 and everyday life:',
            questions: [
                {
                    id: 'a1_d3_adj1',
                    line: 2,
                    badge: 'et-ord / "Det er..." (+t)',
                    diagramFocus: 'koen_tal',
                    prompt: 'Storebror siger: »Det er så **varmt**.« Hvorfor ender **varm** på **-t** her?',
                    promptEn: 'Why does **varm** end in **-t** in "Det er så varmt"?',
                    options: ['Fordi det står sammen med "Det" (et-form → +t)', 'Fordi der er mange ovne', 'Fordi det er datid', 'Fordi det står først i sætningen'],
                    correct: 0,
                    explanation: 'Efter **Det er...** (og ved et-ord som *et varmt rum*) får adjektivet **-t**: *Det er **varmt** / Det er **koldt***!',
                    explanationEn: 'After **Det er...** (and neuter *et*-words), adjectives take **-t**: *Det er **varmt***.'
                },
                {
                    id: 'a1_d3_adj2',
                    line: 4,
                    badge: 'en-ord (grundform)',
                    diagramFocus: 'koen_tal',
                    prompt: 'Klods-Hans siger: »Jeg har en **død** krage.« Hvorfor har **død** ingen ekstra endelse her?',
                    promptEn: 'Why has **død** no extra ending in "en død krage"?',
                    options: ['Fordi "en krage" er et en-ord i ubestemt ental (grundform)', 'Fordi "krage" er i flertal', 'Fordi det er bestemt form', 'Fordi "død" er et verbum'],
                    correct: 0,
                    explanation: 'Ved et **en-ord** i ubestemt ental står adjektivet i grundform: *en **død** krage*, *en **god** mad*.',
                    explanationEn: 'With an indefinite singular *en*-word, the adjective stays in its base form: *en **død** krage*.'
                },
                {
                    id: 'a1_d3_adj3',
                    line: 6,
                    badge: 'en-ord vs. et-ord (god / godt)',
                    diagramFocus: 'koen_tal',
                    prompt: 'Klods-Hans vil lave **god mad** (*mad* er et en-ord). Hvordan hedder det med **et måltid** (et-ord)?',
                    promptEn: 'How do you say "a good meal" with the *et*-word **et måltid**?',
                    options: ['et god måltid', 'et godt måltid', 'et gode måltid', 'en godt måltid'],
                    correct: 1,
                    explanation: 'Ved **et-ord** i ubestemt ental får *god* et **-t**: *en god mad*, men **et godt måltid**.',
                    explanationEn: 'With an indefinite singular *et*-word, *god* adds **-t**: **et godt måltid**.'
                },
                {
                    id: 'a1_d3_adj4',
                    line: 2,
                    badge: 'Modsætning: varmt ↔ koldt',
                    diagramFocus: 'koen_tal',
                    prompt: 'I riddersalen siger brødrene: »Det er alt for **varmt**!« Hvad er det modsatte af **varmt**?',
                    promptEn: 'What is the opposite of **varmt** (hot/warm)?',
                    options: ['stort', 'koldt', 'glad', 'nyt'],
                    correct: 1,
                    explanation: 'Modsætningen til **varmt** er **koldt**: *I riddersalen er det varmt. Udenfor om vinteren er det **koldt**.*',
                    explanationEn: 'The opposite of **varmt** is **koldt** (cold).'
                },
                {
                    id: 'a1_d3_adj5',
                    line: 13,
                    badge: 'Bestemt form: hele salen',
                    diagramFocus: 'bestemt_adj',
                    prompt: 'I linje 13 står der: »**Hele salen** jubler i kor!« Hvorfor hedder det **hele** (med -e) og ikke *hel*?',
                    promptEn: 'Why is it **Hele salen** (with -e) instead of *hel salen*?',
                    options: ['Fordi "salen" er i bestemt form → hele (+e)', 'Fordi "sal" er et et-ord', 'Fordi det er et verbum', 'Fordi det er et spørgsmål'],
                    correct: 0,
                    explanation: 'Foran et substantiv i **bestemt form** (*salen, dagen, familien*) bruger vi **hele** (med -e): **hele salen**, **hele dagen**.',
                    explanationEn: 'Before a definite noun (*salen, dagen*), we use **hele** (with -e).'
                },
                {
                    id: 'a1_d3_adj6',
                    line: 2,
                    badge: 'Fejl-spejl: køn og tal (transfer)',
                    diagramFocus: 'koen_tal',
                    prompt: 'I hverdagen (Sara på arbejde): Find den **rigtige** sætning! (Pas på en / et / flertal)',
                    promptEn: 'Everyday transfer (Sara at work): Find the correct sentence! (Watch en / et / plural)',
                    options: ['Det er et varm kontor.', 'Det er et varmt kontor, og hun drikker koldt vand.', 'Hun har en varmt kop te.', 'De har to varm kopper.'],
                    correct: 1,
                    explanation: 'Rigtigt: **et varmt kontor** (*et-ord + t*) og **koldt vand** (*et vand → koldt*).',
                    explanationEn: 'Correct: **et varmt kontor** and **koldt vand** (both neuter *et*-words take **-t**).'
                }
            ]
        },

        // 5. ADVERBIER (6 opgaver: sted/retning inde vs ind, grad så/alt for/virkelig, også, igen)
        adverbier: {
            title: 'Adverbier: Sted, retning og grad (A1)',
            badge: 'inde/ind · alt for · også · igen',
            icon: '',
            desc: 'Træn sted/retning (inde/ind, her), gradsadverbier (så, alt for, virkelig) og tidsadverbier (igen):',
            descEn: 'Practice place/direction (inde/ind, her), degree adverbs (så, alt for, virkelig), and time adverbs (igen):',
            questions: [
                {
                    id: 'a1_d3_adv1',
                    line: 1,
                    badge: 'Sted (inde) vs. retning (ind)',
                    diagramFocus: 'sted',
                    prompt: 'Se forskellen i Del 3: »**Inde** i riddersalen sidder kongen.« Men: »Så kommer Klods-Hans **ind**.« Hvorfor skifter **inde** til **ind**?',
                    promptEn: 'Why does **inde** (inside) change to **ind** (in/into) when Klods-Hans enters?',
                    options: ['inde = roligt sted (sidder) · ind = bevægelse (kommer ind)', 'ind bruges kun om dyr', 'inde bruges kun om konger', 'Der er ingen forskel'],
                    correct: 0,
                    explanation: 'På dansk er **inde** et **sted** (hvor? *sidder inde*), mens **ind** viser **bevægelse** (hvorhen? *kommer ind*).',
                    explanationEn: '**inde** marks a static **place** (*sidder inde*), while **ind** marks **movement** (*kommer ind*).'
                },
                {
                    id: 'a1_d3_adv2',
                    line: 3,
                    badge: 'Gradsadverbium: alt for',
                    diagramFocus: 'grad',
                    prompt: 'Mellembror stønner: »Det er **alt for** varmt!« Hvad betyder **alt for**?',
                    promptEn: 'What does **alt for** mean in "Det er alt for varmt!"?',
                    options: ['En lille smule varmt', 'Mere end godt er (for meget!)', 'Slet ikke varmt', 'Dejligt og behageligt'],
                    correct: 1,
                    explanation: '**alt for** betyder *alt for meget / mere end man kan tåle*: *alt for varmt, alt for dyrt, alt for sent*.',
                    explanationEn: '**alt for** means "way too" (more than is good): *alt for varmt*.'
                },
                {
                    id: 'a1_d3_adv3',
                    line: 3,
                    badge: 'Adverbiet: også',
                    diagramFocus: 'tid',
                    prompt: 'Først sveder storebror. Derefter står der: »Mellembror sveder **også**.« Hvad viser **også**?',
                    promptEn: 'What does **også** ("also/too") show in "Mellembror sveder også"?',
                    options: ['At mellembror gør det modsatte', 'At det samme gælder for mellembror', 'At mellembror aldrig sveder', 'Hvor mellembror bor'],
                    correct: 1,
                    explanation: '**også** viser, at det samme gælder for en person mere: Storebror sveder, og mellembror sveder **også**.',
                    explanationEn: '**også** shows that the same thing is true for another person too.'
                },
                {
                    id: 'a1_d3_adv4',
                    line: 9,
                    badge: 'Tidsadverbium: igen',
                    diagramFocus: 'tid',
                    prompt: 'Prinsessen har allerede spurgt to gange. I linje 9 står der: »Hun griner og spørger **igen**.« Hvad betyder **igen**?',
                    promptEn: 'What does **igen** mean in "Hun griner og spørger igen"?',
                    options: ['For første gang', 'En gang til (på ny)', 'Aldrig mere', 'I går'],
                    correct: 1,
                    explanation: '**igen** betyder *en gang til*: Hun spørger en gang til om sovsen.',
                    explanationEn: '**igen** means "again" (one more time).'
                },
                {
                    id: 'a1_d3_adv5',
                    line: 11,
                    badge: 'Gradsadverbium: virkelig',
                    diagramFocus: 'grad',
                    prompt: 'Prinsessen siger: »Du er **virkelig** anderledes!« Hvilket ord har næsten samme betydning som **virkelig** her?',
                    promptEn: 'Which word has almost the same meaning as **virkelig** ("really/truly") here?',
                    options: ['rigtig / helt', 'ikke', 'aldrig', 'lidt'],
                    correct: 0,
                    explanation: '**virkelig** forstærker adjektivet (ligesom *rigtig* eller *meget*): *Du er **virkelig** anderledes! / Du er **rigtig** sjov!*',
                    explanationEn: '**virkelig** intensifies the adjective, similar to *rigtig* ("really").'
                },
                {
                    id: 'a1_d3_adv6',
                    line: 4,
                    badge: 'inde vs. ind (transfer)',
                    diagramFocus: 'sted',
                    prompt: 'I hverdagen (Amira & familien): »Børnene leger ___ i stuen. Så går Amira ___ med aftensmaden.«',
                    promptEn: 'Everyday transfer (Amira): "The children play ___ in the living room. Then Amira walks ___ with dinner."',
                    options: ['ind / inde', 'inde / ind', 'ind / ind', 'inde / inde'],
                    correct: 1,
                    explanation: '**leger inde** (sted - hvor er de?) og **går ind** (bevægelse - hvorhen går hun?).',
                    explanationEn: '**leger inde** (static place) and **går ind** (movement into the room).'
                }
            ]
        },

        // 6. SAMMENHÆNGSMARKØRER (6 opgaver: og, så tid, spørgsmål+svar, rækkefølge + transfer)
        sammenhaeng: {
            title: 'Sammenhængsord: og, så og rækkefølge (A1)',
            badge: 'og · så · rækkefølge · dialog',
            icon: '',
            desc: 'Træn bindeord og tekstsammenhæng, der binder dialogen og handlingen i Del 3 sammen:',
            descEn: 'Practice connectors and cohesion that link the dialogue and events in Part 3:',
            questions: [
                {
                    id: 'a1_d3_c1',
                    line: 5,
                    badge: 'og (to handlinger sammen)',
                    diagramFocus: 'tilfoejelse',
                    prompt: '»Prinsessen lyser op ___ smiler.« Hvilket bindeord binder de to positive handlinger sammen?',
                    promptEn: 'Which connector links the two actions: "The princess lights up ___ smiles"?',
                    options: ['men', 'og', 'eller', 'fordi'],
                    correct: 1,
                    explanation: '**og** tilføjer en ekstra handling, der sker samtidig: *lyser op **og** smiler*.',
                    explanationEn: '**og** ("and") joins two actions happening together.'
                },
                {
                    id: 'a1_d3_c2',
                    line: 4,
                    badge: 'Så (næste trin i historien)',
                    diagramFocus: 'tid',
                    prompt: 'Først sveder storebror og mellembror. Derefter står der: »**Så** kommer Klods-Hans ind med sin ged.« Hvad gør **Så** her?',
                    promptEn: 'What does **Så** do in "Så kommer Klods-Hans ind med sin ged"?',
                    options: ['Det viser, hvad der sker som det næste (tid)', 'Det viser en modsætning', 'Det stiller et spørgsmål', 'Det viser et sted'],
                    correct: 0,
                    explanation: '**Så** er her et **tidsbindeord** (*derefter*), som fører os videre til næste person i salen.',
                    explanationEn: 'Here **Så** ("then") moves the story forward to the next event.'
                },
                {
                    id: 'a1_d3_c3',
                    line: 7,
                    badge: 'Og i spørgsmål (bygger videre)',
                    diagramFocus: 'tilfoejelse',
                    prompt: 'Prinsessen spørger først om kragen. Bagefter siger hun: »**Og** hvad vil du stege den i?« Hvorfor starter hun med **Og**?',
                    promptEn: 'Why does the princess start her next question with **Og** ("And")?',
                    options: ['Hun bygger videre på samtalen med et nyt spørgsmål', 'Hun vil stoppe samtalen', 'Hun er uenig', 'Hun taler til kongen'],
                    correct: 0,
                    explanation: '**Og** i starten af et spørgsmål viser, at hun er nysgerrig og **bygger videre** på Klods-Hans’ svar.',
                    explanationEn: 'Starting with **Og** ("And...") builds directly on Klods-Hans’s previous answer.'
                },
                {
                    id: 'a1_d3_c4',
                    line: 2,
                    badge: 'Årsag i teksten (så / derfor)',
                    diagramFocus: 'foelge',
                    prompt: 'Storebror siger: »Det er så varmt. Jeg kan ikke huske!« Hvordan kan vi binde de to sætninger sammen med ét bindeord?',
                    promptEn: 'How can we link "Det er så varmt" and "jeg kan ikke huske" with one connector?',
                    options: ['Det er så varmt, så jeg kan ikke huske.', 'Det er så varmt, men jeg kan ikke huske.', 'Det er så varmt, eller jeg kan ikke huske.', 'Det er så varmt, først jeg kan ikke huske.'],
                    correct: 0,
                    explanation: '**så** viser **følgen (resultatet)**: Det er varmt → **så** kan han ikke huske!',
                    explanationEn: '**så** ("so") shows the consequence/result of the heat.'
                },
                {
                    id: 'a1_d3_c5',
                    line: 11,
                    badge: 'og / men / så (transfer)',
                    diagramFocus: 'modsaetning',
                    prompt: 'I hverdagen (Yusuf & Sara): »De to store brødre er nervøse, ___ Klods-Hans er rolig og sjov.« Hvilket bindeord viser modsætningen?',
                    promptEn: 'Which connector shows the contrast: "The two older brothers are nervous, ___ Klods-Hans is calm and funny"?',
                    options: ['og', 'men', 'så', 'først'],
                    correct: 1,
                    explanation: '**men** viser **modsætningen** mellem brødrene (nervøse) og Klods-Hans (rolig og sjov).',
                    explanationEn: '**men** ("but") marks the contrast between the brothers and Klods-Hans.'
                },
                {
                    id: 'a1_d3_c6',
                    line: 1,
                    badge: 'Rækkefølge: først – så – til sidst',
                    diagramFocus: 'tid',
                    prompt: 'Sæt hele Del 3 i rigtig rækkefølge med **først – så – til sidst**:',
                    promptEn: 'Put Part 3 in the right order using **først – så – til sidst**:',
                    options: [
                        'Først jubler hele salen. Så sveder storebror. Til sidst sidder kongen på tronen.',
                        'Først glemmer storebror og mellembror alt i varmen. Så viser Klods-Hans kragen, træskoen og mudderet. Til sidst vælger prinsessen ham, og hele salen jubler.',
                        'Først vælger prinsessen Klods-Hans. Så kommer han ind på geden. Til sidst spørger hun om sovsen.',
                        'Først steger Klods-Hans kragen. Så siger kongen nej. Til sidst rider brødrene væk.'
                    ],
                    correct: 1,
                    explanation: '**Først** sveder og glemmer brødrene alt. **Så** taler Klods-Hans sjovt om kragen, træskoen og mudderet. **Til sidst** vælger prinsessen ham, og hele salen råber hurra!',
                    explanationEn: '**First** the brothers sweat and forget. **Then** Klods-Hans presents his crow, clog, and mud. **Finally** the princess chooses him and everyone cheers!'
                }
            ]
        }
    }
};
