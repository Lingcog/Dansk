/**
 * klods_hans_a1_del1.js
 *
 * A1-version af Del 1 i H.C. Andersens "Klods-Hans" (levende prosa i nutid)
 * med 66 opgaver (58 i Lag 1 · Ord + 8 i Lag 2 · Sætningsdele),
 * inkl. mønster-transfer til de 3 hverdagsscenarier i "Fra eventyr til nutiden"
 * (Amira – morgenmad, Yusuf – fodboldtræning, Sara – på vej til arbejde).
 */

export const KLODS_HANS_A1_DEL1_SECTION = {
    chapter: 'Del 1 · Hjemme på gården (A1)',
    chapterEn: 'Part 1 · At the Farm (A1)',
    vrimmelImage: 'assets/klods_hans_scene1.jpg',
    audioText: 'Der er en gammel gård på landet. Her bor en far med tre sønner. En dag siger faren: Prinsessen vil have en mand. Han skal tale godt. Jeg tager til slottet! siger storebror. Jeg kender mange ord. Jeg kan tale godt. Jeg er meget klog! Mellembror siger: Jeg tager også til slottet. Jeg kender flere sange. Jeg synger godt! Så kommer den tredje bror. Han er ikke så klog, men han er glad. Han hedder Klods-Hans. Jeg vil også med! råber Klods-Hans. Brødrene griner af ham. De har to fine heste, og de rider væk. Klods-Hans har kun den gamle ged, men han er glad. Han spørger: Far, må jeg få en hest? Jeg vil også giftes! Nej! svarer faren. Du får ingen hest. Du kan ikke tale godt. Så tager jeg min ged! siger Klods-Hans. Den her ged kan bære mig! Han hopper op på geden og synger. Her kommer jeg! råber han.',
    text: 'Der er en gammel gård på landet. Her bor en far med tre sønner.\n\nEn dag siger faren: »Prinsessen vil have en mand. Han skal tale godt.«\n\n»Jeg tager til slottet!« siger storebror. »Jeg kender mange ord. Jeg kan tale godt. Jeg er meget klog!«\n\nMellembror siger: »Jeg tager også til slottet. Jeg kender flere sange. Jeg synger godt!«\n\nSå kommer den tredje bror. Han er ikke så klog, men han er glad. Han hedder Klods-Hans.\n\n»Jeg vil også med!« råber Klods-Hans. Brødrene griner af ham. De har to fine heste, og de rider væk.\n\nKlods-Hans har kun den gamle ged, men han er glad. Han spørger: »Far, må jeg få en hest? Jeg vil også giftes!«\n\n»Nej!« svarer faren. »Du får ingen hest. Du kan ikke tale godt.«\n\n»Så tager jeg min ged!« siger Klods-Hans. »Den her ged kan bære mig!«\n\nHan hopper op på geden og synger. »Her kommer jeg!« råber han.',
    hotspots: [
        { x: 14, y: 28, type: 'sub', word: 'gård', label: 'en gård', info: 'Substantiv: en gård' },
        { x: 24, y: 58, type: 'sub', word: 'hest', label: 'en hest', info: 'Substantiv: en hest' },
        { x: 42, y: 54, type: 'vrb', word: 'rider', label: 'rider (nutid)', info: 'Verbum: at ride → rider' },
        { x: 62, y: 54, type: 'pro', word: 'jeg', label: 'jeg (subjekt)', info: 'Pronomen: jeg' },
        { x: 74, y: 66, type: 'sub', word: 'ged', label: 'en ged', info: 'Substantiv: en ged' },
        { x: 88, y: 58, type: 'sub', word: 'far', label: 'en far', info: 'Substantiv: en far' },
        { x: 46, y: 40, type: 'adj', word: 'klog', label: 'klog', info: 'Adjektiv: klog' }
    ],
    dialogue: [
        {
            speaker: 'Fortæller',
            speakerIcon: '',
            audioText: 'Der er en gammel gård på landet. Her bor en far med tre sønner.',
            tokens: [
                { text: 'Der', type: 'pro', key: 'der' }, { text: ' ', type: 'plain' },
                { text: 'er', type: 'vrb', key: 'være' }, { text: ' ', type: 'plain' },
                { text: 'en', type: 'plain' }, { text: ' ', type: 'plain' },
                { text: 'gammel', type: 'adj', key: 'gammel' }, { text: ' ', type: 'plain' },
                { text: 'gård', type: 'sub', key: 'gård' }, { text: ' ', type: 'plain' },
                { text: 'på', type: 'prep', key: 'på' }, { text: ' ', type: 'plain' },
                { text: 'landet', type: 'sub', key: 'land' }, { text: '. ', type: 'plain' },
                { text: 'Her', type: 'adv', key: 'her' }, { text: ' ', type: 'plain' },
                { text: 'bor', type: 'vrb', key: 'bo' }, { text: ' ', type: 'plain' },
                { text: 'en', type: 'plain' }, { text: ' ', type: 'plain' },
                { text: 'far', type: 'sub', key: 'far' }, { text: ' ', type: 'plain' },
                { text: 'med', type: 'prep', key: 'med' }, { text: ' ', type: 'plain' },
                { text: 'tre', type: 'plain' }, { text: ' ', type: 'plain' },
                { text: 'sønner', type: 'sub', key: 'søn' }, { text: '.', type: 'plain' }
            ]
        },
        {
            speaker: 'Far',
            speakerIcon: '',
            audioText: 'En dag siger faren: Prinsessen vil have en mand. Han skal tale godt.',
            tokens: [
                { text: 'En dag', type: 'adv', key: 'en dag' }, { text: ' ', type: 'plain' },
                { text: 'siger', type: 'vrb', key: 'sige' }, { text: ' ', type: 'plain' },
                { text: 'faren', type: 'sub', key: 'far' }, { text: ': »', type: 'plain' },
                { text: 'Prinsessen', type: 'sub', key: 'datter' }, { text: ' ', type: 'plain' },
                { text: 'vil', type: 'vrb', key: 'vil' }, { text: ' ', type: 'plain' },
                { text: 'have', type: 'vrb', key: 'have' }, { text: ' ', type: 'plain' },
                { text: 'en', type: 'plain' }, { text: ' ', type: 'plain' },
                { text: 'mand', type: 'sub', key: 'mand' }, { text: '. ', type: 'plain' },
                { text: 'Han', type: 'pro', key: 'han' }, { text: ' ', type: 'plain' },
                { text: 'skal', type: 'vrb', key: 'skal' }, { text: ' ', type: 'plain' },
                { text: 'tale', type: 'vrb', key: 'tale' }, { text: ' ', type: 'plain' },
                { text: 'godt', type: 'adv', key: 'godt' }, { text: '.«', type: 'plain' }
            ]
        },
        {
            speaker: 'Storebror',
            speakerIcon: '',
            audioText: 'Jeg tager til slottet! siger storebror. Jeg kender mange ord. Jeg kan tale godt. Jeg er meget klog!',
            tokens: [
                { text: '»', type: 'plain' },
                { text: 'Jeg', type: 'pro', key: 'jeg' }, { text: ' ', type: 'plain' },
                { text: 'tager', type: 'vrb', key: 'tage' }, { text: ' ', type: 'plain' },
                { text: 'til', type: 'prep', key: 'til' }, { text: ' ', type: 'plain' },
                { text: 'slottet', type: 'sub', key: 'slot' }, { text: '!« ', type: 'plain' },
                { text: 'siger', type: 'vrb', key: 'sige' }, { text: ' ', type: 'plain' },
                { text: 'storebror', type: 'sub', key: 'storebror' }, { text: '. »', type: 'plain' },
                { text: 'Jeg', type: 'pro', key: 'jeg' }, { text: ' ', type: 'plain' },
                { text: 'kender', type: 'vrb', key: 'kende' }, { text: ' ', type: 'plain' },
                { text: 'mange', type: 'pro', key: 'mange' }, { text: ' ', type: 'plain' },
                { text: 'ord', type: 'sub', key: 'ord' }, { text: '. ', type: 'plain' },
                { text: 'Jeg', type: 'pro', key: 'jeg' }, { text: ' ', type: 'plain' },
                { text: 'kan', type: 'vrb', key: 'kunne' }, { text: ' ', type: 'plain' },
                { text: 'tale', type: 'vrb', key: 'tale' }, { text: ' ', type: 'plain' },
                { text: 'godt', type: 'adv', key: 'godt' }, { text: '. ', type: 'plain' },
                { text: 'Jeg', type: 'pro', key: 'jeg' }, { text: ' ', type: 'plain' },
                { text: 'er', type: 'vrb', key: 'være' }, { text: ' ', type: 'plain' },
                { text: 'meget', type: 'adv', key: 'meget' }, { text: ' ', type: 'plain' },
                { text: 'klog', type: 'adj', key: 'klog' }, { text: '!«', type: 'plain' }
            ]
        },
        {
            speaker: 'Mellembror',
            speakerIcon: '',
            audioText: 'Mellembror siger: Jeg tager også til slottet. Jeg kender flere sange. Jeg synger godt!',
            tokens: [
                { text: 'Mellembror', type: 'sub', key: 'mellembror' }, { text: ' ', type: 'plain' },
                { text: 'siger', type: 'vrb', key: 'sige' }, { text: ': »', type: 'plain' },
                { text: 'Jeg', type: 'pro', key: 'jeg' }, { text: ' ', type: 'plain' },
                { text: 'tager', type: 'vrb', key: 'tage' }, { text: ' ', type: 'plain' },
                { text: 'også', type: 'adv', key: 'også' }, { text: ' ', type: 'plain' },
                { text: 'til', type: 'prep', key: 'til' }, { text: ' ', type: 'plain' },
                { text: 'slottet', type: 'sub', key: 'slot' }, { text: '. ', type: 'plain' },
                { text: 'Jeg', type: 'pro', key: 'jeg' }, { text: ' ', type: 'plain' },
                { text: 'kender', type: 'vrb', key: 'kende' }, { text: ' ', type: 'plain' },
                { text: 'flere', type: 'pro', key: 'mange' }, { text: ' ', type: 'plain' },
                { text: 'sange', type: 'sub', key: 'sang' }, { text: '. ', type: 'plain' },
                { text: 'Jeg', type: 'pro', key: 'jeg' }, { text: ' ', type: 'plain' },
                { text: 'synger', type: 'vrb', key: 'synge' }, { text: ' ', type: 'plain' },
                { text: 'godt', type: 'adv', key: 'godt' }, { text: '!«', type: 'plain' }
            ]
        },
        {
            speaker: 'Fortæller',
            speakerIcon: '',
            audioText: 'Så kommer den tredje bror. Han er ikke så klog, men han er glad. Han hedder Klods-Hans.',
            tokens: [
                { text: 'Så', type: 'adv', key: 'så', connType: 'tid' }, { text: ' ', type: 'plain' },
                { text: 'kommer', type: 'vrb', key: 'komme' }, { text: ' ', type: 'plain' },
                { text: 'den', type: 'plain' }, { text: ' ', type: 'plain' },
                { text: 'tredje', type: 'adj', key: 'tredje' }, { text: ' ', type: 'plain' },
                { text: 'bror', type: 'sub', key: 'bror' }, { text: '. ', type: 'plain' },
                { text: 'Han', type: 'pro', key: 'han' }, { text: ' ', type: 'plain' },
                { text: 'er', type: 'vrb', key: 'være' }, { text: ' ', type: 'plain' },
                { text: 'ikke', type: 'adv', key: 'ikke' }, { text: ' ', type: 'plain' },
                { text: 'så', type: 'adv', key: 'så' }, { text: ' ', type: 'plain' },
                { text: 'klog', type: 'adj', key: 'klog' }, { text: ', ', type: 'plain' },
                { text: 'men', type: 'konj', key: 'men', connType: 'modsaetning' }, { text: ' ', type: 'plain' },
                { text: 'han', type: 'pro', key: 'han' }, { text: ' ', type: 'plain' },
                { text: 'er', type: 'vrb', key: 'være' }, { text: ' ', type: 'plain' },
                { text: 'glad', type: 'adj', key: 'glad' }, { text: '. ', type: 'plain' },
                { text: 'Han', type: 'pro', key: 'han' }, { text: ' ', type: 'plain' },
                { text: 'hedder', type: 'vrb', key: 'hedde' }, { text: ' ', type: 'plain' },
                { text: 'Klods-Hans', type: 'sub', key: 'klods-hans' }, { text: '.', type: 'plain' }
            ]
        },
        {
            speaker: 'Klods-Hans',
            speakerIcon: '',
            audioText: 'Jeg vil også med! råber Klods-Hans. Brødrene griner af ham. De har to fine heste, og de rider væk.',
            tokens: [
                { text: '»', type: 'plain' },
                { text: 'Jeg', type: 'pro', key: 'jeg' }, { text: ' ', type: 'plain' },
                { text: 'vil', type: 'vrb', key: 'vil' }, { text: ' ', type: 'plain' },
                { text: 'også', type: 'adv', key: 'også' }, { text: ' ', type: 'plain' },
                { text: 'med', type: 'adv', key: 'med' }, { text: '!« ', type: 'plain' },
                { text: 'råber', type: 'vrb', key: 'råbe' }, { text: ' ', type: 'plain' },
                { text: 'Klods-Hans', type: 'sub', key: 'klods-hans' }, { text: '. ', type: 'plain' },
                { text: 'Brødrene', type: 'sub', key: 'bror' }, { text: ' ', type: 'plain' },
                { text: 'griner', type: 'vrb', key: 'grine' }, { text: ' ', type: 'plain' },
                { text: 'af', type: 'prep', key: 'af' }, { text: ' ', type: 'plain' },
                { text: 'ham', type: 'pro', key: 'ham' }, { text: '. ', type: 'plain' },
                { text: 'De', type: 'pro', key: 'de' }, { text: ' ', type: 'plain' },
                { text: 'har', type: 'vrb', key: 'have' }, { text: ' ', type: 'plain' },
                { text: 'to', type: 'plain' }, { text: ' ', type: 'plain' },
                { text: 'fine', type: 'adj', key: 'fin' }, { text: ' ', type: 'plain' },
                { text: 'heste', type: 'sub', key: 'hest' }, { text: ', ', type: 'plain' },
                { text: 'og', type: 'konj', key: 'og', connType: 'tilfoejelse' }, { text: ' ', type: 'plain' },
                { text: 'de', type: 'pro', key: 'de' }, { text: ' ', type: 'plain' },
                { text: 'rider', type: 'vrb', key: 'ride' }, { text: ' ', type: 'plain' },
                { text: 'væk', type: 'adv', key: 'væk' }, { text: '.', type: 'plain' }
            ]
        },
        {
            speaker: 'Klods-Hans',
            speakerIcon: '',
            audioText: 'Klods-Hans har kun den gamle ged, men han er glad. Han spørger: Far, må jeg få en hest? Jeg vil også giftes!',
            tokens: [
                { text: 'Klods-Hans', type: 'sub', key: 'klods-hans' }, { text: ' ', type: 'plain' },
                { text: 'har', type: 'vrb', key: 'have' }, { text: ' ', type: 'plain' },
                { text: 'kun', type: 'adv', key: 'kun' }, { text: ' ', type: 'plain' },
                { text: 'den', type: 'plain' }, { text: ' ', type: 'plain' },
                { text: 'gamle', type: 'adj', key: 'gammel' }, { text: ' ', type: 'plain' },
                { text: 'ged', type: 'sub', key: 'ged' }, { text: ', ', type: 'plain' },
                { text: 'men', type: 'konj', key: 'men', connType: 'modsaetning' }, { text: ' ', type: 'plain' },
                { text: 'han', type: 'pro', key: 'han' }, { text: ' ', type: 'plain' },
                { text: 'er', type: 'vrb', key: 'være' }, { text: ' ', type: 'plain' },
                { text: 'glad', type: 'adj', key: 'glad' }, { text: '. ', type: 'plain' },
                { text: 'Han', type: 'pro', key: 'han' }, { text: ' ', type: 'plain' },
                { text: 'spørger', type: 'vrb', key: 'spørge' }, { text: ': »', type: 'plain' },
                { text: 'Far', type: 'sub', key: 'far' }, { text: ', ', type: 'plain' },
                { text: 'må', type: 'vrb', key: 'må' }, { text: ' ', type: 'plain' },
                { text: 'jeg', type: 'pro', key: 'jeg' }, { text: ' ', type: 'plain' },
                { text: 'få', type: 'vrb', key: 'få' }, { text: ' ', type: 'plain' },
                { text: 'en', type: 'plain' }, { text: ' ', type: 'plain' },
                { text: 'hest', type: 'sub', key: 'hest' }, { text: '? ', type: 'plain' },
                { text: 'Jeg', type: 'pro', key: 'jeg' }, { text: ' ', type: 'plain' },
                { text: 'vil', type: 'vrb', key: 'vil' }, { text: ' ', type: 'plain' },
                { text: 'også', type: 'adv', key: 'også' }, { text: ' ', type: 'plain' },
                { text: 'giftes', type: 'vrb', key: 'giftes' }, { text: '!«', type: 'plain' }
            ]
        },
        {
            speaker: 'Far',
            speakerIcon: '',
            audioText: 'Nej! svarer faren. Du får ingen hest. Du kan ikke tale godt.',
            tokens: [
                { text: '»', type: 'plain' },
                { text: 'Nej', type: 'adv', key: 'nej' }, { text: '!« ', type: 'plain' },
                { text: 'svarer', type: 'vrb', key: 'svare' }, { text: ' ', type: 'plain' },
                { text: 'faren', type: 'sub', key: 'far' }, { text: '. »', type: 'plain' },
                { text: 'Du', type: 'pro', key: 'du' }, { text: ' ', type: 'plain' },
                { text: 'får', type: 'vrb', key: 'få' }, { text: ' ', type: 'plain' },
                { text: 'ingen', type: 'pro', key: 'ingen' }, { text: ' ', type: 'plain' },
                { text: 'hest', type: 'sub', key: 'hest' }, { text: '. ', type: 'plain' },
                { text: 'Du', type: 'pro', key: 'du' }, { text: ' ', type: 'plain' },
                { text: 'kan', type: 'vrb', key: 'kunne' }, { text: ' ', type: 'plain' },
                { text: 'ikke', type: 'adv', key: 'ikke' }, { text: ' ', type: 'plain' },
                { text: 'tale', type: 'vrb', key: 'tale' }, { text: ' ', type: 'plain' },
                { text: 'godt', type: 'adv', key: 'godt' }, { text: '.«', type: 'plain' }
            ]
        },
        {
            speaker: 'Klods-Hans',
            speakerIcon: '',
            audioText: 'Så tager jeg min ged! siger Klods-Hans. Den her ged kan bære mig! Han hopper op på geden og synger. Her kommer jeg! råber han.',
            tokens: [
                { text: '»', type: 'plain' },
                { text: 'Så', type: 'adv', key: 'så', connType: 'foelge' }, { text: ' ', type: 'plain' },
                { text: 'tager', type: 'vrb', key: 'tage' }, { text: ' ', type: 'plain' },
                { text: 'jeg', type: 'pro', key: 'jeg' }, { text: ' ', type: 'plain' },
                { text: 'min', type: 'pro', key: 'min' }, { text: ' ', type: 'plain' },
                { text: 'ged', type: 'sub', key: 'ged' }, { text: '!« ', type: 'plain' },
                { text: 'siger', type: 'vrb', key: 'sige' }, { text: ' ', type: 'plain' },
                { text: 'Klods-Hans', type: 'sub', key: 'klods-hans' }, { text: '. »', type: 'plain' },
                { text: 'Den her', type: 'pro', key: 'den her' }, { text: ' ', type: 'plain' },
                { text: 'ged', type: 'sub', key: 'ged' }, { text: ' ', type: 'plain' },
                { text: 'kan', type: 'vrb', key: 'kunne' }, { text: ' ', type: 'plain' },
                { text: 'bære', type: 'vrb', key: 'bære' }, { text: ' ', type: 'plain' },
                { text: 'mig', type: 'pro', key: 'mig' }, { text: '!« ', type: 'plain' },
                { text: 'Han', type: 'pro', key: 'han' }, { text: ' ', type: 'plain' },
                { text: 'hopper', type: 'vrb', key: 'hoppe' }, { text: ' ', type: 'plain' },
                { text: 'op', type: 'adv', key: 'op' }, { text: ' ', type: 'plain' },
                { text: 'på', type: 'prep', key: 'på' }, { text: ' ', type: 'plain' },
                { text: 'geden', type: 'sub', key: 'ged' }, { text: ' ', type: 'plain' },
                { text: 'og', type: 'konj', key: 'og', connType: 'tilfoejelse' }, { text: ' ', type: 'plain' },
                { text: 'synger', type: 'vrb', key: 'synge' }, { text: '. »', type: 'plain' },
                { text: 'Her', type: 'adv', key: 'her' }, { text: ' ', type: 'plain' },
                { text: 'kommer', type: 'vrb', key: 'komme' }, { text: ' ', type: 'plain' },
                { text: 'jeg', type: 'pro', key: 'jeg' }, { text: '!« ', type: 'plain' },
                { text: 'råber', type: 'vrb', key: 'råbe' }, { text: ' ', type: 'plain' },
                { text: 'han', type: 'pro', key: 'han' }, { text: '.', type: 'plain' }
            ]
        }
    ],
    tasks: {
        // 0. DETEKTIV (5 opgaver)
        detektiv: {
            title: 'Visuel detektiv (A1)',
            badge: 'Se på billedet',
            icon: '',
            desc: 'Kig på vrimlebilledet og svar på 5 korte spørgsmål:',
            descEn: 'Look at the scene illustration and answer 5 short questions:',
            questions: [
                {
                    id: 'a1_d1',
                    line: 1,
                    prompt: 'Hvem står ved stalddøren til højre?',
                    promptEn: 'Who is standing by the barn door on the right?',
                    options: ['Kongen', 'Faren', 'Prinsessen', 'En lærer'],
                    correct: 1,
                    explanation: 'Det er **faren**, som står ved stalddøren og ser på sine sønner.',
                    explanationEn: 'It is the **father** standing by the barn door looking at his sons.'
                },
                {
                    id: 'a1_d2',
                    line: 6,
                    prompt: 'Hvad rider de to store brødre på?',
                    promptEn: 'What are the two older brothers riding on?',
                    options: ['To geder', 'To cykler', 'To fine heste', 'En bus'],
                    correct: 2,
                    explanation: 'Brødrene rider væk på **to fine heste**.',
                    explanationEn: 'The brothers ride away on **two fine horses**.'
                },
                {
                    id: 'a1_d3',
                    line: 6,
                    prompt: 'Hvad gør brødrene, når Klods-Hans råber »Jeg vil også med!«?',
                    promptEn: 'What do the brothers do when Klods-Hans shouts "I want to come too!"?',
                    options: ['De griner af ham og rider væk', 'De giver ham en hest', 'De stopper og venter', 'De synger sammen med ham'],
                    correct: 0,
                    explanation: 'Brødrene **griner af ham** og rider væk mod slottet.',
                    explanationEn: 'The brothers **laugh at him** and ride away toward the castle.'
                },
                {
                    id: 'a1_d4',
                    line: 9,
                    prompt: 'Hvilket dyr peger Klods-Hans på i midten af billedet?',
                    promptEn: 'Which animal is Klods-Hans pointing at in the middle of the picture?',
                    options: ['En hund', 'Sin egen ged', 'En fugl', 'En kat'],
                    correct: 1,
                    explanation: 'Klods-Hans peger på **sin egen ged** - den kan bære ham til slottet.',
                    explanationEn: 'Klods-Hans points at **his own goat** - it can carry him to the castle.'
                },
                {
                    id: 'a1_d5',
                    line: 8,
                    prompt: 'Hvad siger faren, når Klods-Hans spørger: »Far, må jeg få en hest?«',
                    promptEn: 'What does the father say when Klods-Hans asks: "Dad, may I have a horse?"',
                    options: ['»Ja, værsgo!«', '»Nej! Du får ingen hest.«', '»Tag min cykel!«', '»Kom igen i morgen.«'],
                    correct: 1,
                    explanation: 'Faren siger nej: »Nej! Du får ingen hest. Du kan ikke tale godt.«',
                    explanationEn: 'The father says no: "No! You get no horse. You cannot speak well."'
                }
            ]
        },

        // 1. VERBER (12 opgaver: nutid + vil/skal/kan/må + infinitiv uden -r + transfer)
        verber: {
            title: 'Verber: Nutid og modalverber (A1)',
            badge: 'Nutid · vil · skal · kan · må',
            icon: '',
            desc: 'Træn nutid (-r) og modalverber (vil, skal, kan, må) i eventyret og i hverdagen:',
            descEn: 'Practice present tense (-r) and modal verbs (vil, skal, kan, må) in the story and everyday life:',
            questions: [
                {
                    id: 'a1_v1',
                    line: 1,
                    badge: 'Nutid (-r)',
                    diagramFocus: 'nutid',
                    prompt: 'I teksten står der: »Her ___ en far med tre sønner.« Vælg nutid:',
                    promptEn: 'Choose the present tense verb: "Here lives a father with three sons."',
                    options: ['bo', 'bor', 'boede', 'at bo'],
                    correct: 1,
                    explanation: 'I nutid får de fleste danske verber **-r** til sidst: *at bo → **bor*** (nu).',
                    explanationEn: 'In the present tense, most Danish verbs end in **-r**: *at bo → **bor***.'
                },
                {
                    id: 'a1_v2',
                    line: 6,
                    badge: 'Nutid (-r)',
                    diagramFocus: 'nutid',
                    prompt: '»Brødrene ___ af ham. De ___ væk på fine heste.« Vælg de to nutidsformer:',
                    promptEn: 'Choose the two present tense verbs: "The brothers laugh at him. They ride away."',
                    options: ['grine / ride', 'griner / rider', 'grinede / red', 'griner / ride'],
                    correct: 1,
                    explanation: 'Begge handlinger sker nu i A1-fortællingen: **griner** og **rider** (begge ender på **-r**).',
                    explanationEn: 'Both actions happen in the present tense: **griner** and **rider** (both end in **-r**).'
                },
                {
                    id: 'a1_v3',
                    line: 4,
                    badge: 'Nutid (kender / er)',
                    diagramFocus: 'nutid',
                    prompt: 'Mellembror siger: »Jeg **kender** flere sange. Jeg **synger** godt!« Hvilken tid står **kender** og **synger** i?',
                    promptEn: 'Which tense are **kender** (know) and **synger** (sing) in?',
                    options: ['Datid (før)', 'Nutid (nu / altid)', 'Fremtid (senere)', 'Bydeform (ordre)'],
                    correct: 1,
                    explanation: '**kender** og **synger** er **nutid** - de beskriver noget, der gælder nu.',
                    explanationEn: '**kender** and **synger** are in the **present tense** - describing what is true now.'
                },
                {
                    id: 'a1_v4',
                    line: 9,
                    badge: 'Nutid (transfer)',
                    diagramFocus: 'nutid',
                    prompt: 'I hverdagen (Sara på vej til arbejde): »Sara ___ op på cyklen og ___ en sang.«',
                    promptEn: 'Everyday transfer (Sara going to work): "Sara hops on the bike and sings a song."',
                    options: ['hoppe / synge', 'hopper / synger', 'hopper / synge', 'hoppe / synger'],
                    correct: 1,
                    explanation: 'Ligesom *Klods-Hans **hopper** op på geden og **synger*** bruger vi nutid med **-r**: **hopper** og **synger**.',
                    explanationEn: 'Just like *Klods-Hans **hopper** op ... og **synger***, both verbs take present tense **-r**.'
                },
                {
                    id: 'a1_v5',
                    line: 2,
                    badge: 'Modalverbum: vil (fremtid/ønske)',
                    diagramFocus: 'fremtid',
                    prompt: 'Faren siger: »Prinsessen **vil have** en mand.« Og Klods-Hans råber: »Jeg **vil** også med!« Hvad viser **vil**?',
                    promptEn: 'What does **vil** express in "Prinsessen vil have en mand" and "Jeg vil også med"?',
                    options: ['Noget der skete i går', 'Et ønske / noget der skal ske senere (fremtid)', 'Noget man ikke kan', 'En regel fra politiet'],
                    correct: 1,
                    explanation: '**vil** viser **vilje / ønske** og peger frem i tid (fremtid): noget personen ønsker skal ske.',
                    explanationEn: '**vil** expresses **want / desire** and points toward the future.'
                },
                {
                    id: 'a1_v6',
                    line: 7,
                    badge: 'vil i hverdagen (transfer)',
                    diagramFocus: 'fremtid',
                    prompt: 'I hverdagen (Yusuf til fodboldtræning): »Jeg ___ også spille fodbold i dag!« Hvilket modalverbum viser Yusufs ønske?',
                    promptEn: 'Everyday transfer (Yusuf at football practice): Which modal verb shows Yusuf’s wish?',
                    options: ['vil', 'bor', 'griner', 'har'],
                    correct: 0,
                    explanation: '»Jeg **vil** også spille fodbold!« - **vil** + infinitiv (*spille*) udtrykker ønske og fremtid.',
                    explanationEn: '»Jeg **vil** også spille fodbold!« - **vil** + infinitive (*spille*) expresses a wish/future plan.'
                },
                {
                    id: 'a1_v7',
                    line: 2,
                    badge: 'Modalverbum: skal (krav/plan)',
                    diagramFocus: 'fremtid',
                    prompt: 'Faren siger: »Han **skal** tale godt.« Hvad betyder **skal** her?',
                    promptEn: 'What does **skal** mean in "Han skal tale godt"?',
                    options: ['Han har lyst til det', 'Det er et krav / noget han er nødt til', 'Han gjorde det i går', 'Han får lov til det'],
                    correct: 1,
                    explanation: '**skal** udtrykker et **krav, en pligt eller en fast plan**: Manden skal kunne tale godt for at vinde prinsessen.',
                    explanationEn: '**skal** expresses a **requirement, obligation, or firm plan**.'
                },
                {
                    id: 'a1_v8',
                    line: 3,
                    badge: 'Modalverbum: kan (evne)',
                    diagramFocus: 'nutid',
                    prompt: 'Storebror siger: »Jeg **kan** tale godt.« Faren siger til Klods-Hans: »Du **kan** ikke tale godt.« Hvad viser **kan**?',
                    promptEn: 'What does **kan** express in "Jeg kan tale godt"?',
                    options: ['Evne - hvad man formår at gøre', 'Tilladelse - om man får lov', 'Fremtid - hvad der sker i morgen', 'Sted - hvor man bor'],
                    correct: 0,
                    explanation: '**kan** viser **evne** (hvad man kan/formår): *Den her ged **kan** bære mig!*',
                    explanationEn: '**kan** expresses **ability** (what someone is able to do).'
                },
                {
                    id: 'a1_v9',
                    line: 7,
                    badge: 'Modalverbum: må (tilladelse)',
                    diagramFocus: 'nutid',
                    prompt: 'Klods-Hans spørger: »Far, **må** jeg få en hest?« Og hjemme hos Amira spørger sønnen: »Mor, **må** jeg få en is?« Hvad spørger de om?',
                    promptEn: 'What are Klods-Hans and Amira’s son asking for with **må**?',
                    options: ['Om de kan synge', 'Om tilladelse (om de får lov)', 'Om hvad klokken er', 'Om hvor de bor'],
                    correct: 1,
                    explanation: '**må** bruges, når man spørger om **tilladelse**: *Må jeg få en hest? / Må jeg få en is?*',
                    explanationEn: '**må** is used to ask for **permission** ("may I ...").'
                },
                {
                    id: 'a1_v10',
                    line: 7,
                    badge: 'Fejl-spejl: Modal + infinitiv',
                    diagramFocus: 'fremtid',
                    prompt: 'Pas på! Efter et modalverbum (*vil, skal, kan, må*) må det næste verbum **ikke** have -r. Hvilken sætning er rigtig?',
                    promptEn: 'After a modal verb (vil, skal, kan, må), the next verb has NO -r. Which sentence is correct?',
                    options: ['Jeg kan taler godt.', 'Jeg kan tale godt.', 'Han vil tager cyklen.', 'Må jeg får en hest?'],
                    correct: 1,
                    explanation: 'Rigtigt: **Jeg kan tale godt.** Efter *kan / vil / skal / må* står hovedverbet altid i **infinitiv uden -r** (*tale, tage, få*).',
                    explanationEn: 'Correct: **Jeg kan tale godt.** After a modal verb, the main verb is always in the **infinitive without -r**.'
                },
                {
                    id: 'a1_v11',
                    line: 9,
                    badge: 'Fejl-spejl (transfer)',
                    diagramFocus: 'fremtid',
                    prompt: 'Hvilken hverdagssætning er **rigtig**? (Husk: ingen -r efter *vil*, *kan* og *må*!)',
                    promptEn: 'Which everyday sentence is correct? (Remember: no -r after vil, kan, må!)',
                    options: ['Sara vil tager sin cykel.', 'Yusuf kan spiller fodbold.', 'Amiras søn må få et æble.', 'De skal rider til arbejde.'],
                    correct: 2,
                    explanation: '»Amiras søn **må få** et æble.« (*må* + infinitiv **få** uden -r). De andre har fejl med -r efter modalverbet.',
                    explanationEn: '»Amiras søn **må få** et æble.« (*må* + infinitive **få** without -r).'
                },
                {
                    id: 'a1_v12',
                    line: 6,
                    badge: 'Verbum i dialog',
                    diagramFocus: 'nutid',
                    prompt: 'Klods-Hans siger: »Jeg har en ged.« Brødrene **griner** af ham. Hvilket verbum er et synonym til **griner**?',
                    promptEn: 'Which verb is closest in meaning to **griner** (laugh)?',
                    options: ['ler', 'græder', 'sover', 'spiser'],
                    correct: 0,
                    explanation: '**ler** (at le) betyder det samme som **griner** (at grine). I A2-eventyret står datidsformen *lo*.',
                    explanationEn: '**ler** means the same as **griner** (laugh). In the A2 version, the past tense *lo* is used.'
                }
            ]
        },

        // 2. SUBSTANTIVER (10 opgaver: en/et, ubestemt/bestemt, ental/flertal + transfer)
        substantiver: {
            title: 'Substantiver: Ubestemt, bestemt og flertal (A1)',
            badge: 'en/et · bestemt · flertal',
            icon: '',
            desc: 'Træn en/et, bestemt form (-en/-et/-ne) og flertal fra Del 1 og hverdagen:',
            descEn: 'Practice en/et, definite endings (-en/-et/-ne), and plurals from Part 1 and everyday life:',
            questions: [
                {
                    id: 'a1_s1',
                    line: 1,
                    badge: 'Ubestemt → Bestemt (en-ord)',
                    diagramFocus: 'bestemt',
                    prompt: 'I sætning 1 står der: »Der er **en** gammel **gård** på landet.« Hvad er bestemt form ental af **en gård**?',
                    promptEn: 'What is the definite singular ("the farm") of **en gård**?',
                    options: ['gårdet', 'gården', 'gårde', 'gårdene'],
                    correct: 1,
                    explanation: '**en gård** er et en-ord. I bestemt form flytter **-en** om bag ordet: **gården**.',
                    explanationEn: '**en gård** is an *en*-word. In the definite form, **-en** moves to the end: **gården**.'
                },
                {
                    id: 'a1_s2',
                    line: 2,
                    badge: 'Hvorfor ubestemt?',
                    diagramFocus: 'ubestemt',
                    prompt: 'Faren siger: »Prinsessen vil have **en mand**.« Hvorfor står der **en mand** og ikke **manden**?',
                    promptEn: 'Why does the father say **en mand** ("a husband") instead of **manden** ("the husband")?',
                    options: ['Fordi vi ikke ved endnu, hvem manden bliver (ny / ukendt)', 'Fordi vi allerede kender mandens navn', 'Fordi der er mange mænd', 'Fordi mand ikke kan stå i bestemt form'],
                    correct: 0,
                    explanation: 'Vi bruger **ubestemt form** (*en mand*), når personen er ny eller ukendt. Når vi kender ham, siger vi **manden**.',
                    explanationEn: 'We use the **indefinite form** (*en mand*) when the person is new or unknown.'
                },
                {
                    id: 'a1_s3',
                    line: 3,
                    badge: 'Et-ord (intetkøn)',
                    diagramFocus: 'ubestemt',
                    prompt: 'Storebror siger: »Jeg tager til **slottet**!« Hvad er ubestemt form ental af **slottet**?',
                    promptEn: 'What is the indefinite singular ("a castle") of **slottet**?',
                    options: ['en slot', 'et slot', 'slotte', 'slottene'],
                    correct: 1,
                    explanation: 'Endelsen **-et** i **slottet** viser, at det er et **et-ord**: **et slot**.',
                    explanationEn: 'The **-et** ending in **slottet** shows it is an *et*-word: **et slot**.'
                },
                {
                    id: 'a1_s4',
                    line: 2,
                    badge: 'Fra ubestemt til bestemt',
                    diagramFocus: 'bestemt',
                    prompt: 'Først står der: »Her bor **en far**.« Næste sætning: »En dag siger **faren**.« Hvorfor skifter ordet til **faren**?',
                    promptEn: 'Why does **en far** change to **faren** in the next sentence?',
                    options: ['Fordi der nu er to fædre', 'Fordi vi nu kender ham fra sætningen før', 'Fordi det er datid', 'Fordi far er et et-ord'],
                    correct: 1,
                    explanation: 'Første gang en person nævnes, bruger vi **ubestemt** (*en far*). Derefter kender vi ham og bruger **bestemt** (**faren**).',
                    explanationEn: 'First mention uses **indefinite** (*en far*); once known, we switch to **definite** (**faren**).'
                },
                {
                    id: 'a1_s5',
                    line: 9,
                    badge: 'Alle 4 former',
                    diagramFocus: 'flertal',
                    prompt: 'Klods-Hans har sin egen **ged** og hopper op på **geden**. Hvilken række viser alle 4 former af **en ged** rigtigt?',
                    promptEn: 'Which row shows all 4 forms of **en ged** (a goat) correctly?',
                    options: ['en ged – geden – geder – gederne', 'et ged – gedet – gede – gedene', 'en ged – gedet – geder – gederne', 'en ged – geden – ged – gedene'],
                    correct: 0,
                    explanation: 'Rigtigt: **en ged** (ubestemt ental) – **geden** (bestemt ental) – **geder** (ubestemt flertal) – **gederne** (bestemt flertal).',
                    explanationEn: 'Correct: **en ged – geden – geder – gederne**.'
                },
                {
                    id: 'a1_s6',
                    line: 6,
                    badge: 'Flertal bestemt',
                    diagramFocus: 'flertal',
                    prompt: 'Brødrene har **to fine heste** (ubestemt flertal). Hvordan hedder det i **bestemt flertal** (præcis de to heste)?',
                    promptEn: 'How do you say "the horses" (definite plural) of **heste**?',
                    options: ['hesten', 'hestet', 'hestene', 'hester'],
                    correct: 2,
                    explanation: 'I bestemt flertal sætter vi **-ne** på flertalsformen *heste* → **hestene**.',
                    explanationEn: 'In the definite plural, we add **-ne** to *heste* → **hestene**.'
                },
                {
                    id: 'a1_s7',
                    line: 1,
                    badge: 'Ental → Flertal (uregelmæssigt)',
                    diagramFocus: 'flertal',
                    prompt: 'Faren har tre **sønner**. Storebror og mellembror er **brødre**. Hvad er ental af **brødre**?',
                    promptEn: 'What is the singular of **brødre** (brothers)?',
                    options: ['en brød', 'en bror', 'et bror', 'en broderne'],
                    correct: 1,
                    explanation: '**en bror** → **brødre** (flertal) → **brødrene** (bestemt flertal, som i *»Brødrene griner af ham«*).',
                    explanationEn: '**en bror** (singular) → **brødre** (plural) → **brødrene** (definite plural).'
                },
                {
                    id: 'a1_s8',
                    line: 4,
                    badge: 'Flertal: sange',
                    diagramFocus: 'flertal',
                    prompt: 'Mellembror siger: »Jeg kender flere **sange**.« Hvad er bestemt flertal (alle de sange, vi taler om)?',
                    promptEn: 'What is the definite plural ("the songs") of **sange**?',
                    options: ['sangen', 'sanget', 'sangene', 'sanger'],
                    correct: 2,
                    explanation: '**en sang – sangen – sange – sangene**.',
                    explanationEn: '**en sang – sangen – sange – sangene**.'
                },
                {
                    id: 'a1_s9',
                    line: 9,
                    badge: 'en eller et? (transfer)',
                    diagramFocus: 'ubestemt',
                    prompt: 'I hverdagen (Amira & Sara): Hvilken række har **en** og **et** rigtigt på alle tre hverdagsord?',
                    promptEn: 'Everyday transfer: Which row has **en** and **et** right on all three nouns?',
                    options: ['en køkken · et cykel · en æble', 'et køkken · en cykel · et æble', 'et køkken · et cykel · et æble', 'en køkken · en cykel · en æble'],
                    correct: 1,
                    explanation: 'Det hedder **et køkken** (*køkkenet*), **en cykel** (*cyklen*) og **et æble** (*æblet*).',
                    explanationEn: 'It is **et køkken**, **en cykel**, and **et æble**.'
                },
                {
                    id: 'a1_s10',
                    line: 6,
                    badge: 'Bestemt form (transfer)',
                    diagramFocus: 'bestemt',
                    prompt: 'I hverdagen (Sara på vej til arbejde): »Sara har **en cykel**. Bussen kommer ikke, så hun hopper op på ___.«',
                    promptEn: 'Everyday transfer: "Sara has a bicycle. The bus does not come, so she hops on ___."',
                    options: ['cykel', 'cyklen', 'cyklet', 'cykler'],
                    correct: 1,
                    explanation: 'Først nævnes *en cykel* (ubestemt), og derefter kender vi den: **cyklen** (bestemt form ental).',
                    explanationEn: 'First mentioned as *en cykel* (indefinite), then definite: **cyklen** ("the bicycle").'
                }
            ]
        },

        // 3. PRONOMINER (10 opgaver: subjekt/objekt, demonstrativ, mange/flere/flest)
        pronominer: {
            title: 'Pronominer: Subjekt, objekt, den her og mængde (A1)',
            badge: 'han/ham · den her · mange/flere/flest',
            icon: '',
            desc: 'Træn subjekt/objekt, demonstrative pronominer (den her / det her / de her) og mængdeord (mange – flere – flest):',
            descEn: 'Practice subject/object pronouns, demonstratives (den her / det her / de her), and quantifiers (mange – flere – flest):',
            questions: [
                {
                    id: 'a1_p1',
                    line: 6,
                    badge: 'Objektform (ham)',
                    diagramFocus: 'subjekt_objekt',
                    prompt: 'I teksten står der: »Brødrene griner af ___.« Hvilken form passer efter forholdsordet **af**?',
                    promptEn: 'Choose the right pronoun: "The brothers laugh at ___."',
                    options: ['han', 'ham', 'de', 'jeg'],
                    correct: 1,
                    explanation: 'Efter verber og forholdsord (*af, til, med*) bruger vi **objektform**: **ham** (ikke *han*).',
                    explanationEn: 'After prepositions like *af*, we use the **object form**: **ham**.'
                },
                {
                    id: 'a1_p2',
                    line: 9,
                    badge: 'Objektform (mig)',
                    diagramFocus: 'subjekt_objekt',
                    prompt: 'Klods-Hans siger: »Den her ged kan bære ___!« Vælg det rigtige pronomen:',
                    promptEn: 'Choose the right pronoun: "This goat can carry ___!"',
                    options: ['jeg', 'mig', 'min', 'han'],
                    correct: 1,
                    explanation: 'Geden er subjekt (den bærer), og Klods-Hans er objekt → **mig**.',
                    explanationEn: 'The goat is the subject, and Klods-Hans is the object → **mig**.'
                },
                {
                    id: 'a1_p3',
                    line: 6,
                    badge: 'Subjektform (de)',
                    diagramFocus: 'subjekt_objekt',
                    prompt: '»Brødrene griner af ham. ___ har to fine heste, og ___ rider væk.« Vælg subjektformen:',
                    promptEn: 'Choose the subject pronoun: "___ have two fine horses, and ___ ride away."',
                    options: ['Dem / dem', 'De / de', 'Ham / han', 'De / dem'],
                    correct: 1,
                    explanation: 'Når brødrene **gør** handlingen (subjekt), bruger vi **De / de** (ikke *dem*).',
                    explanationEn: 'When the brothers perform the action (subject), we use **De / de**.'
                },
                {
                    id: 'a1_p4',
                    line: 6,
                    badge: 'Subjekt & objekt (transfer)',
                    diagramFocus: 'subjekt_objekt',
                    prompt: 'I hverdagen (Yusuf til fodbold): »___ vil med til fodbold, men brødrene griner af ___.«',
                    promptEn: 'Everyday transfer (Yusuf): "___ wants to join football, but the brothers laugh at ___."',
                    options: ['Han / ham', 'Ham / han', 'Han / han', 'Ham / ham'],
                    correct: 0,
                    explanation: '**Han** er subjekt (den der vil), og **ham** er objekt efter *af* (*griner af ham*).',
                    explanationEn: '**Han** is the subject, and **ham** is the object after *af*.'
                },
                {
                    id: 'a1_p5',
                    line: 5,
                    badge: 'Fejl-spejl (subjekt)',
                    diagramFocus: 'subjekt_objekt',
                    prompt: 'Pas på! Hvilken sætning er **rigtig**? (Hvem er subjektet?)',
                    promptEn: 'Watch out! Which sentence uses the subject pronoun correctly?',
                    options: ['Ham hedder Klods-Hans.', 'Han hedder Klods-Hans.', 'Mig tager til slottet.', 'Dem rider på heste.'],
                    correct: 1,
                    explanation: 'Rigtigt: **Han hedder Klods-Hans.** Foran udsagnsleddet bruger vi subjektform (*jeg, han, hun, de*).',
                    explanationEn: 'Correct: **Han hedder Klods-Hans.** Subject position takes *jeg, han, hun, de*.'
                },
                {
                    id: 'a1_p6',
                    line: 9,
                    badge: 'Demonstrativ (den her)',
                    diagramFocus: 'demonstrativ',
                    prompt: 'Klods-Hans peger på sin ged (*en ged*) og siger: »___ ged kan bære mig!«',
                    promptEn: 'Klods-Hans points at his goat (*en ged*): "___ goat can carry me!"',
                    options: ['Den her', 'Det her', 'De her', 'Dem her'],
                    correct: 0,
                    explanation: '**en ged** er et en-ord → vi peger på den med **den her** (*den her ged*).',
                    explanationEn: '**en ged** is an *en*-word → we point with **den her**.'
                },
                {
                    id: 'a1_p7',
                    line: 3,
                    badge: 'Demonstrativ (en / et / flertal)',
                    diagramFocus: 'demonstrativ',
                    prompt: 'Hvilken række passer med **en-ord** (*cykel*), **et-ord** (*slot*) og **flertal** (*heste*)?',
                    promptEn: 'Which row matches *en*-word (cykel), *et*-word (slot), and plural (heste)?',
                    options: ['den her cykel · det her slot · de her heste', 'det her cykel · den her slot · de her heste', 'den her cykel · den her slot · det her heste', 'de her cykel · det her slot · den her heste'],
                    correct: 0,
                    explanation: '**den her** = en-ord · **det her** = et-ord · **de her** = flertal.',
                    explanationEn: '**den her** = *en*-word · **det her** = *et*-word · **de her** = plural.'
                },
                {
                    id: 'a1_p8',
                    line: 3,
                    badge: 'Mængde: mange vs. meget',
                    diagramFocus: 'maengde',
                    prompt: 'Storebror siger: »Jeg kender **mange** ord. Jeg er **meget** klog!« Hvorfor hedder det **mange ord**, men **meget klog**?',
                    promptEn: 'Why is it **mange ord** (many words) but **meget klog** (very clever)?',
                    options: ['Man kan tælle ord (1, 2, 3...) → mange. Man kan ikke tælle "klog" → meget.', 'mange bruges kun om dyr', 'meget bruges kun i flertal', 'Der er ingen forskel'],
                    correct: 0,
                    explanation: '**mange** bruges til ting man kan tælle (*mange ord, mange sange*). **meget** bruges til grad og utællelige ting (*meget klog, meget vand*).',
                    explanationEn: '**mange** is for countable plurals (*mange ord*), while **meget** is for degree/uncountables (*meget klog*).'
                },
                {
                    id: 'a1_p9',
                    line: 4,
                    badge: 'Mængde: mange – flere – flest',
                    diagramFocus: 'maengde',
                    prompt: 'Storebror kender **mange** ord. Mellembror kender endnu ___ sange. Vælg den rigtige mængdeform:',
                    promptEn: 'Storebror knows many words. Mellembror knows even ___ songs.',
                    options: ['mange', 'flere', 'flest', 'mere'],
                    correct: 1,
                    explanation: 'Mængdeordet bøjes: **mange** (grundform) → **flere** (sammenligning) → **flest** (højest antal).',
                    explanationEn: 'Quantifier degrees: **mange** (many) → **flere** (more) → **flest** (most).'
                },
                {
                    id: 'a1_p10',
                    line: 4,
                    badge: 'Mængde: flest (transfer)',
                    diagramFocus: 'maengde',
                    prompt: 'På fodboldholdet har Ali 2 bolde, Yusuf har 4 bolde, og træneren har 10 bolde. Træneren har ___ bolde!',
                    promptEn: 'Everyday transfer: Ali has 2 balls, Yusuf has 4, the coach has 10. The coach has the ___ balls!',
                    options: ['mange', 'flere', 'flest', 'mest'],
                    correct: 2,
                    explanation: 'Når man kan tælle tingene (bolde) og taler om det højeste antal, hedder det **flest**: *mange → flere → **flest***!',
                    explanationEn: 'For the highest countable number, use **flest**: *mange → flere → **flest***.'
                }
            ]
        },

        // 4. ADJEKTIVER (8 opgaver: køn og tal + bestemt form + fejl-spejl + gradbøjning)
        adjektiver: {
            title: 'Adjektiver: Bøjning efter køn og tal (A1)',
            badge: 'en / et (+t) / flertal (+e)',
            icon: '',
            desc: 'Træn hvordan adjektiver ændrer sig efter en-ord, et-ord, flertal og bestemt form:',
            descEn: 'Practice how adjectives change with en-words, et-words, plurals, and definite forms:',
            questions: [
                {
                    id: 'a1_adj1',
                    line: 1,
                    badge: 'en-ord (grundform)',
                    diagramFocus: 'koen_tal',
                    prompt: 'I sætning 1 står der: »Der er en **gammel** gård på landet.« Hvad er det modsatte af **gammel**?',
                    promptEn: 'What is the opposite of **gammel** ("an old farm")?',
                    options: ['en stor gård', 'en ny gård', 'en klog gård', 'en varm gård'],
                    correct: 1,
                    explanation: 'Det modsatte af *en gammel gård* er **en ny gård** (om ting/steder). Om en person siger man *ung* (*en gammel far ↔ en ung far*).',
                    explanationEn: 'The opposite of *gammel* for places/things is **ny** (and for people: *ung*).'
                },
                {
                    id: 'a1_adj2',
                    line: 3,
                    badge: 'et-ord (+t)',
                    diagramFocus: 'koen_tal',
                    prompt: 'Brødrene rider til **et ___ slot** (*et slot* er et et-ord). Hvilken form af *fin* er rigtig?',
                    promptEn: 'Choose the right form of *fin* with the *et*-word **et slot**:',
                    options: ['et fin slot', 'et fint slot', 'et fine slot', 'et finere slot'],
                    correct: 1,
                    explanation: 'Ved **et-ord** i ubestemt ental får adjektivet **-t**: *en fin hest*, men **et fint slot**.',
                    explanationEn: 'With an indefinite singular *et*-word, adjectives add **-t**: **et fint slot**.'
                },
                {
                    id: 'a1_adj3',
                    line: 6,
                    badge: 'Flertal (+e)',
                    diagramFocus: 'koen_tal',
                    prompt: 'I teksten står der: »De har to **fine** heste.« Hvorfor får **fin** endelsen **-e** her?',
                    promptEn: 'Why does **fin** get the ending **-e** in "to fine heste"?',
                    options: ['Fordi "heste" er i flertal (mere end én)', 'Fordi "hest" er et et-ord', 'Fordi sætningen er i datid', 'Fordi det står først i sætningen'],
                    correct: 0,
                    explanation: 'I **flertal** får adjektivet altid **-e**: *en fin hest → to **fine** heste*.',
                    explanationEn: 'In the **plural**, adjectives take **-e**: *to **fine** heste*.'
                },
                {
                    id: 'a1_adj4',
                    line: 7,
                    badge: 'Bestemt form (+e)',
                    diagramFocus: 'bestemt_adj',
                    prompt: 'Først: *en **gammel** ged*. Senere i teksten: »Klods-Hans har kun **den ___ ged**.« Hvilken form passer efter **den**?',
                    promptEn: 'Which form of *gammel* fits after definite **den** ("the old goat")?',
                    options: ['gammel', 'gammelt', 'gamle', 'gammeler'],
                    correct: 2,
                    explanation: 'I **bestemt form** (efter *den / det / de* eller *min / din*) får adjektivet **-e**: **den gamle ged**.',
                    explanationEn: 'In the **definite form** (after *den / det / de* or *min*), adjectives take **-e**: **den gamle ged**.'
                },
                {
                    id: 'a1_adj5',
                    line: 6,
                    badge: 'Fejl-spejl (flertal)',
                    diagramFocus: 'koen_tal',
                    prompt: 'Find den **rigtige** sætning! (Pas på bøjning efter køn og tal)',
                    promptEn: 'Find the correct sentence! (Watch gender and plural endings)',
                    options: ['De har to fin heste.', 'De har to fine heste.', 'Han bor i et gammel hus.', 'Sara har en fint cykel.'],
                    correct: 1,
                    explanation: 'Rigtigt: **De har to fine heste.** (*et gammelt hus*, *en fin cykel*).',
                    explanationEn: 'Correct: **De har to fine heste.**'
                },
                {
                    id: 'a1_adj6',
                    line: 1,
                    badge: 'Køn & tal (transfer)',
                    diagramFocus: 'koen_tal',
                    prompt: 'I hverdagen (Amira & Yusuf): Hvilken række er bøjet rigtigt efter **en**, **et** og **flertal**?',
                    promptEn: 'Everyday transfer: Which row has correct adjective endings for *en*, *et*, and plural?',
                    options: ['en rød bold · et rødt æble · to røde støvler', 'en rødt bold · et rød æble · to røde støvler', 'en rød bold · et rød æble · to rød støvler', 'en røde bold · et rødt æble · to rødt støvler'],
                    correct: 0,
                    explanation: '**en** → grundform (*en rød bold*) · **et** → +t (*et rødt æble*) · **flertal** → +e (*to røde støvler*).',
                    explanationEn: '**en** → base (*en rød bold*) · **et** → +t (*et rødt æble*) · **plural** → +e (*to røde støvler*).'
                },
                {
                    id: 'a1_adj7',
                    line: 3,
                    badge: 'Gradbøjning (klog)',
                    diagramFocus: 'grad',
                    prompt: 'Storebror siger: »Jeg er meget **klog**!« Hvordan gradbøjes **klog**?',
                    promptEn: 'How do you compare the adjective **klog** (clever)?',
                    options: ['klog – klogere – klogest', 'klog – mere klog – flest klog', 'klog – klogt – kloge', 'klog – bedre – bedst'],
                    correct: 0,
                    explanation: 'Regelmæssig gradbøjning: **klog – klogere – klogest**.',
                    explanationEn: 'Regular comparison: **klog – klogere – klogest**.'
                },
                {
                    id: 'a1_adj8',
                    line: 5,
                    badge: 'Modsætning (glad)',
                    diagramFocus: 'koen_tal',
                    prompt: 'Om Klods-Hans står der: »Han er ikke så klog, men han er **glad**.« Hvad er det modsatte af **glad**?',
                    promptEn: 'What is the opposite of **glad** (happy)?',
                    options: ['ked af det', 'hurtig', 'gammel', 'varm'],
                    correct: 0,
                    explanation: 'Det modsatte af **glad** er **ked af det** (eller *trist*).',
                    explanationEn: 'The opposite of **glad** is **ked af det** (sad).'
                }
            ]
        },

        // 5. ADVERBIER (7 opgaver: tidsadverbier + adverbier der beskriver verber + sted + grad)
        adverbier: {
            title: 'Adverbier: Tid og hvordan man gør noget (A1)',
            badge: 'Tid · beskriver verber · sted',
            icon: '',
            desc: 'Træn tidsadverbier og hvordan adverbier beskriver verber (fx tale godt, synge godt):',
            descEn: 'Practice time adverbs and how adverbs describe verbs (e.g. tale godt, synge godt):',
            questions: [
                {
                    id: 'a1_adv1',
                    line: 2,
                    badge: 'Tidsadverbium (Hvornår?)',
                    diagramFocus: 'tid',
                    prompt: 'I teksten står der: »**En dag** siger faren: Prinsessen vil have en mand.« Hvad fortæller **En dag** os?',
                    promptEn: 'What does **En dag** ("One day") tell us?',
                    options: ['Hvor faren bor (sted)', 'Hvornår det sker (tid)', 'Hvor mange sønner han har', 'Hvordan han taler'],
                    correct: 1,
                    explanation: '**En dag** er et **tidsudtryk / tidsadverbium** - det svarer på spørgsmålet **hvornår?**. Andre A1-tidsadverbier er *nu, i dag, så, altid*.',
                    explanationEn: '**En dag** answers **when?** - it is a time adverbial.'
                },
                {
                    id: 'a1_adv2',
                    line: 5,
                    badge: 'Tidsadverbium (Så)',
                    diagramFocus: 'tid',
                    prompt: 'Først taler storebror og mellembror. Derefter står der: »**Så** kommer den tredje bror.« Hvad betyder **Så** her?',
                    promptEn: 'What does **Så** mean in "Så kommer den tredje bror"?',
                    options: ['Derefter / nu sker det næste (tid)', 'Hvorfor det sker', 'Hvor han bor', 'Aldrig'],
                    correct: 0,
                    explanation: '**Så** er her et **tidsadverbium**, der betyder *derefter / bagefter* og driver historien frem.',
                    explanationEn: 'Here **Så** is a time adverb meaning *then / next*.'
                },
                {
                    id: 'a1_adv3',
                    line: 4,
                    badge: 'Adverbiet beskriver verbet!',
                    diagramFocus: 'maade',
                    prompt: 'Mellembror siger: »Jeg **synger godt**!« Hvilket ord beskriver **godt**?',
                    promptEn: 'In "Jeg synger godt!", which word does **godt** describe?',
                    options: ['Verbet "synger" (hvordan han synger)', 'Substantivet "sange"', 'Pronomenet "jeg"', 'Slottet'],
                    correct: 0,
                    explanation: 'Et adverbium beskriver ofte et **verbum** (hvordan man gør noget): *Han **synger godt** / Han **taler godt**.* Bemærk **-t** på **godt**!',
                    explanationEn: 'An adverb describes a **verb** (how you do something): *synger **godt***, *taler **godt*** (with **-t**!).'
                },
                {
                    id: 'a1_adv4',
                    line: 3,
                    badge: 'Adjektiv vs. adverbium (god / godt)',
                    diagramFocus: 'maade',
                    prompt: 'Se forskellen! »Det er en **god** sang« (beskriver *sang*), men »Han synger ___« (beskriver *synger*). Hvad mangler?',
                    promptEn: '"Det er en god sang" vs. "Han synger ___" (describes the verb). Which form fits?',
                    options: ['god', 'godt', 'gode', 'bedre end'],
                    correct: 1,
                    explanation: 'Når ordet beskriver en **ting** (*en god sang*), er det et adjektiv (**god**). Når det beskriver et **verbum** (*synger **godt**, spiller **godt***), er det et adverbium med **-t**!',
                    explanationEn: 'Describing a noun → *en **god** sang*. Describing a verb → *synger **godt*** (adverb with **-t**).'
                },
                {
                    id: 'a1_adv5',
                    line: 4,
                    badge: 'Verbum + adverbium (transfer)',
                    diagramFocus: 'maade',
                    prompt: 'I hverdagen (Yusuf & Sara): Hvilken sætning bruger et adverbium med **-t** til at beskrive verbet rigtigt?',
                    promptEn: 'Everyday transfer: Which sentence correctly uses an adverb (-t) to describe the verb?',
                    options: ['Yusuf spiller god fodbold.', 'Sara cykler hurtig til arbejde.', 'Yusuf spiller godt, og Sara cykler hurtigt.', 'Amira laver varmt morgenmad.'],
                    correct: 2,
                    explanation: '**spiller godt** (hvordan spiller han?) og **cykler hurtigt** (hvordan cykler hun?) - begge adverbier beskriver verbet og får **-t**!',
                    explanationEn: '**spiller godt** and **cykler hurtigt** both describe the verb and take **-t**.'
                },
                {
                    id: 'a1_adv6',
                    line: 2,
                    badge: 'Gradbøjning: godt – bedre – bedst',
                    diagramFocus: 'grad',
                    prompt: 'Storebror taler **godt**. Mellembror synger **bedre**. Hvem taler ___ af alle tre?',
                    promptEn: 'Storebror speaks well (godt). Mellembror sings better (bedre). Who speaks ___ of all?',
                    options: ['godtest', 'bedst', 'flest', 'mest'],
                    correct: 1,
                    explanation: 'Uregelmæssig gradbøjning: **godt – bedre – bedst**.',
                    explanationEn: 'Irregular comparison: **godt – bedre – bedst**.'
                },
                {
                    id: 'a1_adv7',
                    line: 1,
                    badge: 'Sted & tillæg (på landet / også)',
                    diagramFocus: 'sted',
                    prompt: '»Der er en gammel gård **på landet**.« Hvad er modsætningen til **på landet**?',
                    promptEn: 'What is the opposite of **på landet** (in the countryside)?',
                    options: ['i byen', 'i gården', 'på hesten', 'om morgenen'],
                    correct: 0,
                    explanation: 'Modsætningen til **på landet** (gårde og marker) er **i byen** (huse, busser og gader - som hvor Sara cykler på arbejde).',
                    explanationEn: 'The opposite of **på landet** is **i byen** (in the city).'
                }
            ]
        },

        // 6. SAMMENHÆNGSMARKØRER (6 opgaver: og, men, så følge vs tid, rækkefølge)
        sammenhaeng: {
            title: 'Sammenhængsord: og, men, så (A1)',
            badge: 'og · men · så · rækkefølge',
            icon: '',
            desc: 'Træn de vigtigste A1-bindeord, der binder sætninger og handlinger sammen:',
            descEn: 'Practice the key A1 connectors that link sentences and actions together:',
            questions: [
                {
                    id: 'a1_c1',
                    line: 9,
                    badge: 'og (tilføjelse)',
                    diagramFocus: 'tilfoejelse',
                    prompt: '»Han hopper op på geden ___ synger.« Hvilket bindeord binder de to handlinger sammen?',
                    promptEn: 'Which connector joins the two actions: "He hops on the goat ___ sings"?',
                    options: ['men', 'og', 'eller', 'fordi'],
                    correct: 1,
                    explanation: '**og** tilføjer en ekstra handling, som sker sammen med den første: *hopper op **og** synger*.',
                    explanationEn: '**og** ("and") adds a second action happening together with the first.'
                },
                {
                    id: 'a1_c2',
                    line: 5,
                    badge: 'men (modsætning)',
                    diagramFocus: 'modsaetning',
                    prompt: '»Han er ikke så klog, ___ han er glad.« Hvilket bindeord viser en modsætning?',
                    promptEn: 'Which connector shows contrast: "He is not so clever, ___ he is happy"?',
                    options: ['og', 'men', 'så', 'først'],
                    correct: 1,
                    explanation: '**men** viser en **modsætning**: ikke klog ↔ alligevel glad.',
                    explanationEn: '**men** ("but") signals a contrast.'
                },
                {
                    id: 'a1_c3',
                    line: 9,
                    badge: 'så (følge / resultat)',
                    diagramFocus: 'foelge',
                    prompt: 'Faren siger: »Du får ingen hest.« Klods-Hans svarer: »**Så** tager jeg min ged!« Hvad viser **Så** her?',
                    promptEn: 'What does **Så** show in "Du får ingen hest. → Så tager jeg min ged!"?',
                    options: ['En følge / et resultat (derfor gør han det)', 'En modsætning', 'Et sted', 'Et spørgsmål'],
                    correct: 0,
                    explanation: '**Så** viser her en **følge (resultat)**: Ingen hest → **så** tager han sin ged!',
                    explanationEn: 'Here **Så** shows a **consequence/result**: No horse → **so** he takes his goat.'
                },
                {
                    id: 'a1_c4',
                    line: 9,
                    badge: 'så i hverdagen (transfer)',
                    diagramFocus: 'foelge',
                    prompt: 'I hverdagen (Sara på vej til arbejde): »Bussen kommer ikke, ___ Sara tager sin cykel.«',
                    promptEn: 'Everyday transfer (Sara): "The bus does not come, ___ Sara takes her bicycle."',
                    options: ['men', 'så', 'eller', 'ikke'],
                    correct: 1,
                    explanation: 'Samme mønster som Klods-Hans! Ingen bus → **så** tager Sara sin cykel (følge).',
                    explanationEn: 'Same pattern as Klods-Hans: No bus → **so** Sara takes her bicycle (consequence).'
                },
                {
                    id: 'a1_c5',
                    line: 7,
                    badge: 'og eller men? (transfer)',
                    diagramFocus: 'modsaetning',
                    prompt: 'I hverdagen (Amira til morgenmad): »Sønnen vil have is, ___ han får et æble.« Hvilket ord passer bedst?',
                    promptEn: 'Everyday transfer (Amira): "The son wants ice cream, ___ he gets an apple."',
                    options: ['og', 'men', 'først', 'her'],
                    correct: 1,
                    explanation: 'Der er en **modsætning** mellem ønsket (is) og resultatet (æble) → **men**.',
                    explanationEn: 'There is a contrast between wanting ice cream and getting an apple → **men** ("but").'
                },
                {
                    id: 'a1_c6',
                    line: 1,
                    badge: 'Rækkefølge: først – så – til sidst',
                    diagramFocus: 'tid',
                    prompt: 'Sæt Del 1 i rigtig rækkefølge med **først – så – til sidst**:',
                    promptEn: 'Put Part 1 in the right order using **først – så – til sidst**:',
                    options: [
                        'Først rider Klods-Hans på geden. Så siger faren nej. Til sidst taler storebror.',
                        'Først taler faren og de to store brødre. Så spørger Klods-Hans om en hest. Til sidst rider han på sin ged.',
                        'Først siger Klods-Hans »Her kommer jeg!«. Så bor faren på gården. Til sidst kommer storebror.',
                        'Først griner brødrene. Så får Klods-Hans en hest. Til sidst bliver han hjemme.'
                    ],
                    correct: 1,
                    explanation: '**Først** fortæller faren om prinsessen og brødrene vil af sted. **Så** spørger Klods-Hans om en hest. **Til sidst** tager han sin ged!',
                    explanationEn: '**First** the father and brothers talk. **Then** Klods-Hans asks for a horse. **Finally** he rides his goat.'
                }
            ]
        }
    }
};

// 7. ENKEL SÆTNINGSOPBYGNING (Lag 2 · Sætningsdele - 8 A1-opgaver)
export const KLODS_HANS_A1_DEL1_PARTS_CATEGORIES = [
    {
        key: 'hvem_handling',
        label: 'Hvem & handling',
        subLabel: 'Subjekt & også',
        tasks: [
            {
                id: 'a1_hh_1',
                kind: 'pick_chunk',
                instruction: 'Klik på »Hvem«-klodsen (subjektet) i sætningen fra Del 1:',
                chunks: [
                    { text: 'Brødrene', role: 'sub', isCorrect: true },
                    { text: 'griner', role: 'vrb' },
                    { text: 'af ham', role: 'obj' }
                ],
                feedbackOk: 'Rigtigt! »Brødrene« er subjektet - det er dem, der griner.',
                feedbackNo: 'Spørg: Hvem griner? Klik på »Brødrene«.'
            },
            {
                id: 'a1_hh_2',
                kind: 'insert_slot',
                instruction: 'Klik der hvor »også« skal stå i Klods-Hans’ sætning:',
                wordToInsert: 'også',
                segments: ['Jeg', 'vil', 'med!'],
                correctSlot: 2,
                feedbackOk: 'Præcis! »Jeg vil også med!« - småord som »også« og »ikke« står lige efter modalverbet (vil).',
                feedbackNo: 'Prøv pladsen lige efter »vil«: Jeg vil også med!'
            }
        ]
    },
    {
        key: 'navne_pakker',
        label: 'Navne-pakker',
        subLabel: 'Ubestemt & bestemt',
        tasks: [
            {
                id: 'a1_np_1',
                kind: 'puzzle',
                instruction: 'Saml navne-pakken fra sætning 1 (ubestemt form):',
                pieces: ['gård', 'en', 'gammel'],
                answer: ['en', 'gammel', 'gård'],
                feedbackOk: 'Flot! »en gammel gård« = kendeord (en) + adjektiv (gammel) + substantiv (gård).',
                feedbackNo: 'Start med »en«, derefter »gammel«, og til sidst »gård«.'
            },
            {
                id: 'a1_np_2',
                kind: 'puzzle',
                instruction: 'Saml navne-pakken i bestemt form (læg mærke til -e på »gamle«):',
                pieces: ['ged', 'gamle', 'den'],
                answer: ['den', 'gamle', 'ged'],
                feedbackOk: 'Rigtigt! »den gamle ged« - efter »den« får adjektivet -e.',
                feedbackNo: 'Start med »den«, derefter »gamle«, og til sidst »ged«.'
            }
        ]
    },
    {
        key: 'sted_tid',
        label: 'Tid & replik (V2)',
        subLabel: 'Verbet på plads 2',
        tasks: [
            {
                id: 'a1_tsr_1',
                kind: 'v2_flip',
                instruction: 'Flyt tidspakken »En dag« forrest i sætningen. Hvad sker der med verbet?',
                baseChunks: ['Faren', 'siger', 'det', 'en dag.'],
                movedChunk: 'En dag',
                choices: [
                    { label: 'En dag siger faren det.', isCorrect: true },
                    { label: 'En dag faren siger det.', isCorrect: false }
                ],
                feedbackOk: 'Rigtigt! »En dag« (1) + »siger« (2) + »faren« (3). Verbet bliver på plads 2!',
                feedbackNo: 'Husk V2-reglen: Når »En dag« står først, skal »siger« stå lige bagefter på plads 2.'
            },
            {
                id: 'a1_tsr_2',
                kind: 'v2_flip',
                instruction: 'Replikken først! Når replikken står før hvem der taler, kommer verbet før navnet:',
                baseChunks: ['Klods-Hans', 'råber:', '»Jeg vil også med!«'],
                movedChunk: '»Jeg vil også med!«',
                choices: [
                    { label: '»Jeg vil også med!« råber Klods-Hans.', isCorrect: true },
                    { label: '»Jeg vil også med!« Klods-Hans råber.', isCorrect: false }
                ],
                feedbackOk: 'Præcis! Hele replikken tæller som plads 1 → derfor kommer »råber« på plads 2 før »Klods-Hans«!',
                feedbackNo: 'Replikken er plads 1, så verbet »råber« skal stå på plads 2: »...« råber Klods-Hans.'
            }
        ]
    },
    {
        key: 'spoergsmaal_og_saa',
        label: 'Spørgsmål & så',
        subLabel: 'Må jeg…? · Så tager jeg',
        tasks: [
            {
                id: 'a1_sp_1',
                kind: 'puzzle',
                instruction: 'Byg Klods-Hans’ spørgsmål til faren (verbet først i ja/nej-spørgsmål):',
                pieces: ['en hest?', 'jeg', 'Må', 'få'],
                answer: ['Må', 'jeg', 'få', 'en hest?'],
                feedbackOk: 'Flot! »Må jeg få en hest?« - i ja/nej-spørgsmål står verbet (Må) på plads 1!',
                feedbackNo: 'Start med modalverbet »Må«, derefter »jeg«, »få« og »en hest?«.'
            },
            {
                id: 'a1_sp_2',
                kind: 'v2_flip',
                instruction: '»Så« (følge) står på plads 1. Hvilken sætning har verbet på plads 2?',
                baseChunks: ['Jeg', 'tager', 'min ged', 'så!'],
                movedChunk: 'Så',
                choices: [
                    { label: 'Så tager jeg min ged!', isCorrect: true },
                    { label: 'Så jeg tager min ged!', isCorrect: false }
                ],
                feedbackOk: 'Rigtigt! »Så« (1) + »tager« (2) + »jeg« (3). Det samme gælder i hverdagen: »Så tager jeg min cykel!«',
                feedbackNo: 'Husk V2: Når »Så« står først, kommer »tager« lige bagefter: »Så tager jeg min ged!«'
            }
        ]
    }
];
