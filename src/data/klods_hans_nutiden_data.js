/**
 * klods_hans_nutiden_data.js
 *
 * Dansk hoveddata + engelsk reference-støtte (EN) til "Fra eventyr til nutiden"
 * i H.C. Andersens "Klods-Hans" (A1 · Del 1, Del 2 og Del 3) — 9 naturlige hverdags-personer:
 * - Fra Del 1 (3): Amira (morgenmad), Yusuf (fodboldklub), Sara (på vej til arbejde)
 * - Fra Del 2 (3): Peter (loppemarked), Lina (supermarked), Omar (gåtur i parken)
 * - Fra Del 3 (3): Ali (mundtlig prøve), Mette (madlavning med venner), Fatima (jobsamtale)
 *
 * Princip: Det er ordforrådet fra A1 Del 1–3, der går igen — IKKE eventyrets plot.
 * Alle historier og 45 dialoger er helt naturlige, genkendelige hverdagssamtaler på A1-dansk.
 */

export const KLODS_HANS_NUTIDEN_UI_DA = {
    tag: 'DA',
    badge: 'Fra eventyr til nutiden · A1 (Del 1–3) · 9 personer',
    title: 'Brug A1-ordene fra Klods-Hans i din hverdag',
    sub: 'Gård, slot, krage og riddersal er skiftet ud med køkken, klub, bus, loppemarked, supermarked, park, sprogskole og job — men verberne, adjektiverne, adverbierne og sammenhængsordene fra Del 1, 2 og 3 er de samme.',
    supportOn: 'Støtte: Til',
    daOnly: 'Kun dansk',
    backpackTitle: 'Din ord-rygsæk fra Klods-Hans (A1 · Del 1–3)',
    backpackSuffix: 'mestret i nutiden',
    groups: {
        verber: 'Verber',
        adjektiver: 'Adjektiver',
        adverbier: 'Adverbier',
        sammenhaeng: 'Sammenhængsord'
    },
    filterAll: 'Alle (9)',
    fromDelPrefix: 'Fra Del',
    stepsDone: 'trin',
    mastered: '4/4 Mestret',
    startBtn: 'Start værksted',
    continueBtn: 'Fortsæt værksted',
    backAll: 'Alle 9 personer',
    stepLabels: [
        '1. Skift kulissen',
        '2. Byg sætningen',
        '3. Mini-dialog (5)',
        '4. Din egen sætning'
    ],
    fromFairy: 'Fra eventyret (Klods-Hans · A1)',
    inToday: 'I nutiden',
    showMeaning: 'Vis betydning',
    hideMeaning: 'Skjul betydning',
    showQuestion: 'Vis spørgsmål',
    hideQuestion: 'Skjul spørgsmål',
    keyTag: 'Nøgle',
    dialogWord: 'Dialog',
    solvedWord: 'løst',
    nextDialogBtn: 'Næste dialog',
    checkSentence: 'Tjek sætning',
    reset: 'Nulstil',
    fillAllSlots: 'Udfyld alle 4 pladser først — klik på klodserne nedenfor.',
    nextBuilder: 'Næste trin: Byg sætningen →',
    nextDialog: 'Næste trin: Mini-dialog (5) →',
    nextPersonal: 'Næste trin: Din egen sætning →',
    backOverview: 'Tilbage til alle 9 personer →',
    field1: 'Felt 1:',
    field2: 'Felt 2:',
    saveSentence: 'Gem min sætning',
    fillBothFields: 'Udfyld begge felter (eller klik på et forslag ovenfor).',
    savedPrefix: 'Gemt! Din danske hverdagssætning:',
    slotsOkPrefix: 'pladser er allerede rigtige (låst i grønt).',
    slotErrHint: 'Kig på',
    slotErrAction: '— klik på en rød brik for at flytte den (bemærk farvekanten).'
};

export const KLODS_HANS_NUTIDEN_UI_EN = {
    tag: 'EN',
    badge: 'From Fairy Tale to Today · A1 (Parts 1–3) · 9 people',
    title: 'Use the A1 words from Klods-Hans in everyday life',
    sub: 'Farm, castle, crow, and throne room are replaced by kitchen, sports club, bus, flea market, supermarket, park, language school, and work — while the verbs, adjectives, adverbs, and connectors from Parts 1–3 stay the same.',
    supportOn: 'Support: On',
    daOnly: 'Danish only',
    backpackTitle: 'Your word backpack from Klods-Hans (A1 · Parts 1–3)',
    backpackSuffix: 'mastered in everyday life',
    groups: {
        verber: 'Verbs',
        adjektiver: 'Adjectives',
        adverbier: 'Adverbs',
        sammenhaeng: 'Connectors'
    },
    filterAll: 'All (9)',
    fromDelPrefix: 'From Part',
    stepsDone: 'steps',
    mastered: '4/4 Mastered',
    startBtn: 'Start workshop',
    continueBtn: 'Continue workshop',
    backAll: 'All 9 people',
    stepLabels: [
        '1. Swap the setting',
        '2. Build the sentence',
        '3. Mini-dialogue (5)',
        '4. Your own sentence'
    ],
    fromFairy: 'From the fairy tale (Klods-Hans · A1)',
    inToday: 'In everyday life',
    showMeaning: 'Show meaning',
    hideMeaning: 'Hide meaning',
    showQuestion: 'Show question',
    hideQuestion: 'Hide question',
    keyTag: 'Key',
    dialogWord: 'Dialogue',
    solvedWord: 'solved',
    nextDialogBtn: 'Next dialogue',
    checkSentence: 'Check sentence',
    reset: 'Reset',
    fillAllSlots: 'Fill all 4 slots first — click the blocks below.',
    nextBuilder: 'Next step: Build the sentence →',
    nextDialog: 'Next step: Mini-dialogue (5) →',
    nextPersonal: 'Next step: Your own sentence →',
    backOverview: 'Back to all 9 people →',
    field1: 'Slot 1:',
    field2: 'Slot 2:',
    saveSentence: 'Save my sentence',
    fillBothFields: 'Fill in both slots (or click a suggestion above).',
    savedPrefix: 'Saved! Your Danish everyday sentence:',
    slotsOkPrefix: 'slots are already correct (locked in green).',
    slotErrHint: 'Check',
    slotErrAction: '— click a red block to move it (notice the color border).'
};

export const KLODS_HANS_NUTIDEN_BACKPACK = [
    {
        key: 'verber',
        color: '#fca5a5',
        words: [
            { da: 'bor', en: 'lives', trackId: 'amira' },
            { da: 'kender', en: 'knows', trackId: 'yusuf' },
            { da: 'tager', en: 'takes', trackId: 'sara' },
            { da: 'finder', en: 'finds', trackId: 'peter' },
            { da: 'fylder', en: 'fills', trackId: 'lina' },
            { da: 'husker / glemmer', en: 'remembers / forgets', trackId: 'ali' }
        ]
    },
    {
        key: 'adjektiver',
        color: '#fcd34d',
        words: [
            { da: 'glad', en: 'happy', trackId: 'yusuf' },
            { da: 'gammel', en: 'old', trackId: 'sara' },
            { da: 'fine', en: 'nice / fine (pl.)', trackId: 'peter' },
            { da: 'fantastisk', en: 'fantastic', trackId: 'peter' },
            { da: 'varmt', en: 'warm / hot', trackId: 'ali' },
            { da: 'god', en: 'good', trackId: 'mette' }
        ]
    },
    {
        key: 'adverbier',
        color: '#7dd3fc',
        words: [
            { da: 'godt', en: 'well', trackId: 'yusuf' },
            { da: 'også', en: 'also / too', trackId: 'amira' },
            { da: 'pludselig', en: 'suddenly', trackId: 'omar' },
            { da: 'lidt senere', en: 'a little later', trackId: 'lina' },
            { da: 'alt for', en: 'way too', trackId: 'ali' },
            { da: 'selvfølgelig', en: 'of course', trackId: 'mette' }
        ]
    },
    {
        key: 'sammenhaeng',
        color: '#c4b5fd',
        words: [
            { da: 'men', en: 'but', trackId: 'amira' },
            { da: 'og', en: 'and', trackId: 'yusuf' },
            { da: 'så', en: 'so / then', trackId: 'sara' },
            { da: 'for', en: 'because / for', trackId: 'omar' },
            { da: 'igen', en: 'again', trackId: 'omar' },
            { da: 'ind / inde', en: 'in / inside', trackId: 'fatima' }
        ]
    }
];

export const KLODS_HANS_NUTIDEN_TRACKS = [
    // =========================================================================
    // DEL 1 — 1. AMIRA (Morgenmad med familien)
    // =========================================================================
    {
        id: 'amira',
        sourceDel: 1,
        person: 'Amira',
        iconKey: 'home',
        introImage: 'assets/klods_hans_nutiden/amira_morgenmad.jpg',
        titleDa: 'Morgenmad med familien',
        titleEn: 'Breakfast with the family',
        transferWords: ['bor', 'vil', 'må', 'også', 'men'],
        storyIntroDa: 'Amira bor i et lille hus med sin mand og deres søn. Om morgenen sidder de i det lyse køkken og spiser morgenmad. Sønnen vil gerne have et æble og brød, men han spørger også, om han må få en is.',
        storyIntroEn: 'Amira lives in a small house with her husband and their son. Notice the Part 1 words: **bor** (lives), **vil** (wants), **må** (may), **også** (also), **men** (but).',
        everydayDialog: [
            { speaker: 'Veninde', da: 'Hej Amira! Hvor bor du?', en: 'Hi Amira! Where do you live?' },
            { speaker: 'Amira', da: 'Jeg bor i et lille hus med min mand og vores søn.', en: 'I live in a small house with my husband and our son.' },
            { speaker: 'Veninde', da: 'Har du også søskende her i Danmark?', en: 'Do you also have siblings here in Denmark?' },
            { speaker: 'Amira', da: 'Ja, jeg har to brødre. Min storebror bor på landet.', en: 'Yes, I have two brothers. My older brother lives in the countryside.' },
            { speaker: 'Veninde', da: 'Må jeg få en kop kaffe?', en: 'May I have a cup of coffee?' },
            { speaker: 'Amira', da: 'Ja, selvfølgelig! Vil du også have et stykke brød?', en: 'Yes, of course! Would you also like a piece of bread?' }
        ],
        mirror: {
            fairyQuote: 'Her **bor** en far med tre sønner på en gammel **gård**.',
            everydayTemplate: 'Amira bor med sin familie i et lille ___.',
            promptDa: 'Skift eventyr-ordet (**gård**) ud med et almindeligt hverdagsord (*et*-ord):',
            promptEn: 'Swap the fairy-tale word (**gård**) for a common everyday noun (*et*-word):',
            options: ['hus', 'slot', 'ged', 'krage'],
            correct: 0,
            feedbackDa: 'Rigtigt! »Amira bor med sin familie i et lille **hus**.«',
            feedbackEn: 'Correct! **et hus** (a house) replaces **en gård** (a farm), while **bor** (lives) works the exact same way.'
        },
        builder: {
            instructionDa: 'Byg en hverdagssætning om Amira (alle ord står i teksten ovenfor):',
            instructionEn: 'Build an everyday sentence about Amira (all words are in the intro above):',
            meaningEn: 'In the morning they sit in the kitchen and eat breakfast.',
            chunks: [
                { text: 'Om morgenen', role: 'adv', slotLabelDa: '1. Tid', slotLabelEn: '1. Time' },
                { text: 'sidder de', role: 'vrb', slotLabelDa: '2. Verbum + hvem', slotLabelEn: '2. Verb + who' },
                { text: 'i køkkenet', role: 'adv', slotLabelDa: '3. Sted', slotLabelEn: '3. Place' },
                { text: 'og spiser morgenmad.', role: 'konj', slotLabelDa: '4. Ekstra handling', slotLabelEn: '4. Second action' }
            ],
            shuffleOrder: [2, 0, 3, 1],
            feedbackDa: 'Flot! »Om morgenen sidder de i køkkenet og spiser morgenmad.« (Husk V2 efter *Om morgenen*!)',
            feedbackEn: 'Great! **sidder de** (V2 after *Om morgenen*), **i køkkenet** (in the kitchen), **og** (and).'
        },
        dialogs: [
            {
                contextDa: 'Ved morgenbordet (1/5) — om kaffe og te:',
                contextEn: 'At the breakfast table (1/5) — coffee and tea:',
                questionEn: 'Do you want coffee or tea this morning?',
                keyHintDa: 'Amira udtrykker sit **ønske** → vælg modalverbet for vilje.',
                keyHintEn: 'Amira expresses what she **wants** → choose the modal verb for desire.',
                lines: [
                    { speaker: 'Mand', text: '»Vil du have kaffe eller te i morges?«' },
                    { speaker: 'Amira', text: '»Jeg ___ gerne have en kop kaffe, tak.«' }
                ],
                promptDa: 'Vælg det rigtige modalverbum:',
                promptEn: 'Choose the right modal verb:',
                options: ['vil', 'bor', 'griner', 'rider'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Jeg **vil** gerne have en kop kaffe, tak.«',
                feedbackEn: 'Correct! **vil gerne have** = "would like to have".'
            },
            {
                contextDa: 'Ved morgenbordet (2/5) — høfligt spørgsmål om mælk:',
                contextEn: 'At the breakfast table (2/5) — polite request for milk:',
                questionEn: 'Is there anything else you need?',
                keyHintDa: 'Sønnen spørger høfligt om **tilladelse** (*___ jeg få...*).',
                keyHintEn: 'The son politely asks for **permission** (*May I have...*).',
                lines: [
                    { speaker: 'Amira', text: '»Er der andet, du mangler ved bordet?«' },
                    { speaker: 'Søn', text: '»Mor, ___ jeg få et glas mælk?«' }
                ],
                promptDa: 'Vælg det rigtige modalverbum:',
                promptEn: 'Choose the right modal verb:',
                options: ['må', 'siger', 'bor', 'tager'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Mor, **må** jeg få et glas mælk?«',
                feedbackEn: 'Correct! **må** = "may" (asking politely).'
            },
            {
                contextDa: 'Ved morgenbordet (3/5) — madpakke med æble:',
                contextEn: 'At the breakfast table (3/5) — lunchbox with apple:',
                questionEn: 'Would you also like an apple in your lunchbox?',
                keyHintDa: 'Ud over brødet vil han **også** have et æble.',
                keyHintEn: 'In addition to bread, he **also** wants an apple.',
                lines: [
                    { speaker: 'Amira', text: '»Vil du have et æble med i madpakken?«' },
                    { speaker: 'Søn', text: '»Ja tak, og jeg vil ___ have et stykke brød.«' }
                ],
                promptDa: 'Vælg det rigtige adverbium:',
                promptEn: 'Choose the right adverb:',
                options: ['også', 'ingen', 'gammel', 'først'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Jeg vil **også** have et stykke brød.«',
                feedbackEn: 'Correct! **også** = "also / too".'
            },
            {
                contextDa: 'Ved morgenbordet (4/5) — modsætning om tiden:',
                contextEn: 'At the breakfast table (4/5) — contrast about time:',
                questionEn: 'Do we have time for another cup of coffee?',
                keyHintDa: 'Der er kaffe nok ↔ men ikke tid nok → vælg **modsætningsordet**.',
                keyHintEn: 'Coffee sounds nice ↔ no time left → choose the **contrast connector**.',
                lines: [
                    { speaker: 'Mand', text: '»Har vi tid til en kop kaffe mere?«' },
                    { speaker: 'Amira', text: '»Det lyder dejligt, ___ vi skal køre om fem minutter.«' }
                ],
                promptDa: 'Vælg det rigtige sammenhængsord:',
                promptEn: 'Choose the right connector:',
                options: ['men', 'hvor', 'først', 'ikke'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Det lyder dejligt, **men** vi skal køre om fem minutter.«',
                feedbackEn: 'Correct! **men** = "but".'
            },
            {
                contextDa: 'Ved hoveddøren (5/5) — afsked om morgenen:',
                contextEn: 'At the front door (5/5) — morning goodbye:',
                questionEn: 'Do you have your keys and your bag?',
                keyHintDa: 'Efter *skal* står verbet i **infinitiv uden -r**.',
                keyHintEn: 'After *skal*, the verb is in the **infinitive without -r**.',
                lines: [
                    { speaker: 'Amira', text: '»Har du husket din taske?«' },
                    { speaker: 'Søn', text: '»Ja, jeg skal bare ___ mine sko på.«' }
                ],
                promptDa: 'Vælg verbet i infinitiv efter *skal*:',
                promptEn: 'Choose the infinitive after *skal*:',
                options: ['tage', 'tager', 'tog', 'taget'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Jeg **skal** bare **tage** mine sko på.«',
                feedbackEn: 'Correct! **skal tage** (modal + infinitive without -r).'
            }
        ],
        personal: {
            promptDa: 'Skriv din egen A1-sætning om din morgen (brug **vil gerne have** og **men**):',
            promptEn: 'Write your own A1 sentence about your morning (using **vil gerne have** and **men**):',
            prefix: 'Om morgenen vil jeg gerne have ',
            middle: ', men ',
            suffix: '.',
            prefixEn: 'In the morning I would like ',
            middleEn: ', but ',
            suffixEn: '.',
            chips1: ['en kop kaffe', 'brød med ost', 'et æble'],
            chips1En: { 'en kop kaffe': 'a cup of coffee', 'brød med ost': 'bread with cheese', 'et æble': 'an apple' },
            chips2: ['jeg har travlt', 'jeg skal på arbejde', 'jeg sover ofte længe'],
            chips2En: { 'jeg har travlt': 'I am busy', 'jeg skal på arbejde': 'I have to go to work', 'jeg sover ofte længe': 'I often sleep in' },
            hintEn: 'Word help: **om morgenen** (in the morning), **vil gerne have** (would like), **men** (but).'
        }
    },

    // =========================================================================
    // DEL 1 — 2. YUSUF (Fodbold i klubben)
    // =========================================================================
    {
        id: 'yusuf',
        sourceDel: 1,
        person: 'Yusuf',
        iconKey: 'users',
        introImage: 'assets/klods_hans_nutiden/yusuf_fodbold.jpg',
        titleDa: 'Fodbold i klubben',
        titleEn: 'Football at the club',
        transferWords: ['kender', 'kan', 'godt', 'glad', 'og'],
        storyIntroDa: 'Yusuf spiller fodbold i en lokal klub to gange om ugen. Han kender mange på holdet, og han kan spille godt på banen. Hans lillebror vil også gerne være med, så Yusuf er glad for at tage ham med til træning.',
        storyIntroEn: 'Yusuf plays football at a local club twice a week. Notice the Part 1 words: **kender** (knows), **kan** (can), **godt** (well), **glad** (happy), **og** (and).',
        everydayDialog: [
            { speaker: 'Yusuf', da: 'Hej! Jeg hedder Yusuf. Hvad hedder du?', en: 'Hi! My name is Yusuf. What is your name?' },
            { speaker: 'Træner', da: 'Hej Yusuf! Jeg hedder Henrik. Hvor bor du?', en: 'Hi Yusuf! My name is Henrik. Where do you live?' },
            { speaker: 'Yusuf', da: 'Jeg bor her i byen. Jeg vil gerne spille med i dag.', en: 'I live here in town. I would like to play along today.' },
            { speaker: 'Træner', da: 'Dejligt! Kender du nogen på holdet?', en: 'Lovely! Do you know anyone on the team?' },
            { speaker: 'Yusuf', da: 'Ja, jeg kender to drenge. Og min lillebror vil også med!', en: 'Yes, I know two boys. And my little brother wants to come too!' },
            { speaker: 'Træner', da: 'Super! I er meget velkomne.', en: 'Great! You are very welcome.' }
        ],
        mirror: {
            fairyQuote: 'Mellembror siger: »Jeg **kender** flere sange. Jeg synger **godt**!«',
            everydayTemplate: 'Yusuf kender mange på ___ i klubben.',
            promptDa: 'Skift eventyr-rammen ud med det rigtige hverdagsord (*et*-ord):',
            promptEn: 'Pick the right everyday noun (*et*-word) for Yusuf’s club:',
            options: ['holdet', 'slottet', 'landet', 'mudderet'],
            correct: 0,
            feedbackDa: 'Rigtigt! »Yusuf kender mange på **holdet** i klubben.«',
            feedbackEn: 'Correct! **holdet** (the team) fits everyday football life, while **kender** (knows) stays the same.'
        },
        builder: {
            instructionDa: 'Byg en hverdagssætning om Yusuf i klubben (alle ord står i teksten ovenfor):',
            instructionEn: 'Build an everyday sentence about Yusuf at the club:',
            meaningEn: 'He knows many on the team, and he can play well.',
            chunks: [
                { text: 'Han kender', role: 'vrb', slotLabelDa: '1. Hvem + verbum', slotLabelEn: '1. Who + verb' },
                { text: 'mange på holdet,', role: 'sub', slotLabelDa: '2. Hvem / hvor', slotLabelEn: '2. Whom / where' },
                { text: 'og han kan', role: 'konj', slotLabelDa: '3. Tilføjelse + modal', slotLabelEn: '3. Addition + modal' },
                { text: 'spille godt.', role: 'adv', slotLabelDa: '4. Handling + hvordan', slotLabelEn: '4. Action + how' }
            ],
            shuffleOrder: [1, 3, 0, 2],
            feedbackDa: 'Flot! »Han kender mange på holdet, og han kan spille godt.«',
            feedbackEn: 'Great! **kender** (knows), **og** (and), **kan spille godt** (can play well).'
        },
        dialogs: [
            {
                contextDa: 'Ved fodboldbanen (1/5) — hilse på en ny holdkammerat:',
                contextEn: 'At the pitch (1/5) — meeting a new teammate:',
                questionEn: 'Hi, do you know our coach?',
                keyHintDa: 'Yusuf svarer med samme verbum for at **kende** en person.',
                keyHintEn: 'Yusuf answers with the verb for **knowing** a person.',
                lines: [
                    { speaker: 'Holdkammerat', text: '»Hej, er du ny her? Kender du træneren?«' },
                    { speaker: 'Yusuf', text: '»Ja, jeg ___ ham godt. Han hedder Anders.«' }
                ],
                promptDa: 'Vælg det rigtige verbum i nutid:',
                promptEn: 'Choose the right present-tense verb:',
                options: ['kender', 'bor', 'rider', 'sveder'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Ja, jeg **kender** ham godt.«',
                feedbackEn: 'Correct! **kender** = "know" (people/places).'
            },
            {
                contextDa: 'Ved fodboldbanen (2/5) — spørge om lillebror må være med:',
                contextEn: 'At the pitch (2/5) — asking if little brother can join:',
                questionEn: 'Who is the boy with the football boots?',
                keyHintDa: 'Lillebror vil gerne **også** træne med holdet.',
                keyHintEn: 'Little brother wants to practice **too**.',
                lines: [
                    { speaker: 'Træner', text: '»Hej Yusuf! Hvem har du med i dag?«' },
                    { speaker: 'Yusuf', text: '»Det er min lillebror. Han vil ___ gerne prøve at spille.«' }
                ],
                promptDa: 'Vælg det rigtige adverbium:',
                promptEn: 'Choose the right adverb:',
                options: ['også', 'ingen', 'ikke', 'væk'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Han vil **også** gerne prøve at spille.«',
                feedbackEn: 'Correct! **også** = "also / too".'
            },
            {
                contextDa: 'Under træningen (3/5) — ros fra træneren:',
                contextEn: 'During practice (3/5) — praise from the coach:',
                questionEn: 'How did the drill go today?',
                keyHintDa: 'Adverbiet beskriver verbet *spiller* (hvordan?) → husk **-t**!',
                keyHintEn: 'The adverb describes the verb *spiller* (how?) → add **-t**!',
                lines: [
                    { speaker: 'Træner', text: '»Flot skud! I spiller virkelig ___ i dag.«' },
                    { speaker: 'Yusuf', text: '»Tak! Vi øver os meget.«' }
                ],
                promptDa: 'Vælg adverbiet (hvordan spiller de?):',
                promptEn: 'Choose the adverb (how do they play?):',
                options: ['godt', 'god', 'gode', 'glad'],
                correct: 0,
                feedbackDa: 'Rigtigt! »I spiller virkelig **godt** i dag.«',
                feedbackEn: 'Correct! **godt** (well) describes the verb *spiller*.'
            },
            {
                contextDa: 'Efter træningen (4/5) — evne med *kan*:',
                contextEn: 'After practice (4/5) — ability with *kan*:',
                questionEn: 'Can your little brother come again on Thursday?',
                keyHintDa: 'Modalverbet for **evne/mulighed**.',
                keyHintEn: 'Choose the modal verb for **can / be able to**.',
                lines: [
                    { speaker: 'Træner', text: '»Kommer din lillebror igen på torsdag?«' },
                    { speaker: 'Yusuf', text: '»Ja, han ___ godt komme efter skole.«' }
                ],
                promptDa: 'Vælg det rigtige modalverbum:',
                promptEn: 'Choose the right modal verb:',
                options: ['kan', 'er', 'har', 'bor'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Ja, han **kan** godt komme efter skole.«',
                feedbackEn: 'Correct! **kan godt komme** = "can easily come".'
            },
            {
                contextDa: 'På vej hjem (5/5) — hvordan gik det?:',
                contextEn: 'On the way home (5/5) — how was it?:',
                questionEn: 'Did your little brother have fun at practice?',
                keyHintDa: 'Vælg adjektivet for en god følelse (*glad*).',
                keyHintEn: 'Choose the adjective for feeling happy.',
                lines: [
                    { speaker: 'Mor', text: '»Hvordan gik træningen for din lillebror?«' },
                    { speaker: 'Yusuf', text: '»Han er meget ___ og vil med igen på torsdag!«' }
                ],
                promptDa: 'Vælg det rigtige adjektiv:',
                promptEn: 'Choose the right adjective:',
                options: ['glad', 'gammel', 'varmt', 'død'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Han er meget **glad**!«',
                feedbackEn: 'Correct! **glad** = "happy".'
            }
        ],
        personal: {
            promptDa: 'Skriv din egen A1-sætning om en fritidsaktivitet (brug **kan** og **glad**):',
            promptEn: 'Write your own A1 sentence about a hobby (using **kan** and **glad**):',
            prefix: 'I min fritid kan jeg godt lide at ',
            middle: ', og jeg bliver glad, når ',
            suffix: '.',
            prefixEn: 'In my free time I like to ',
            middleEn: ', and I feel happy when ',
            suffixEn: '.',
            chips1: ['spille fodbold', 'løbe en tur', 'høre musik'],
            chips1En: { 'spille fodbold': 'play football', 'løbe en tur': 'go for a run', 'høre musik': 'listen to music' },
            chips2: ['jeg er sammen med venner', 'solen skinner', 'jeg har fri'],
            chips2En: { 'jeg er sammen med venner': 'I am with friends', 'solen skinner': 'the sun shines', 'jeg har fri': 'I have time off' },
            hintEn: 'Word help: **fritid** (free time), **kan godt lide** (like), **glad** (happy).'
        }
    },

    // =========================================================================
    // DEL 1 — 3. SARA (På vej til arbejde)
    // =========================================================================
    {
        id: 'sara',
        sourceDel: 1,
        person: 'Sara',
        iconKey: 'train',
        introImage: 'assets/klods_hans_nutiden/sara_cykel.jpg',
        titleDa: 'På vej til arbejde',
        titleEn: 'On the way to work',
        transferWords: ['tager', 'kommer', 'gammel', 'bære', 'så'],
        storyIntroDa: 'Sara arbejder på et kontor i byen. En morgen kommer bussen for sent ved stoppestedet, så hun tager sin gamle cykel i stedet. Cyklen er ikke ny, men den kan godt bære både hende og hendes taske.',
        storyIntroEn: 'Sara works at an office in the city. Notice the Part 1 words: **tager** (takes), **kommer** (comes), **gammel** (old), **bære** (carry), **så** (so).',
        everydayDialog: [
            { speaker: 'Nabo', da: 'Godmorgen Sara! Hvor arbejder du?', en: 'Good morning Sara! Where do you work?' },
            { speaker: 'Sara', da: 'Godmorgen! Jeg arbejder på et kontor i byen.', en: 'Good morning! I work at an office in town.' },
            { speaker: 'Nabo', da: 'Hvornår møder du i dag?', en: 'What time do you start today?' },
            { speaker: 'Sara', da: 'Jeg møder klokken otte. Bussen kommer for sent, så jeg tager min cykel.', en: 'I start at eight. The bus is late, so I am taking my bike.' },
            { speaker: 'Nabo', da: 'Kan din gamle cykel bære den store taske?', en: 'Can your old bike carry that big bag?' },
            { speaker: 'Sara', da: 'Ja, den kan godt! Undskyld, jeg skal skynde mig. Vi ses!', en: 'Yes, it can! Sorry, I have to hurry. See you!' }
        ],
        mirror: {
            fairyQuote: '»Så **tager** jeg min **ged** — den kan godt **bære** mig!«',
            everydayTemplate: 'Bussen kommer for sent, så Sara tager sin gamle ___.',
            promptDa: 'Skift eventyr-ordet (**ged**) ud med et almindeligt dansk transportmiddel (*en*-ord):',
            promptEn: 'Swap the fairy-tale noun (**ged**) for a common Danish mode of transport (*en*-word):',
            options: ['cykel', 'hest', 'krage', 'træsko'],
            correct: 0,
            feedbackDa: 'Rigtigt! »Sara tager sin gamle **cykel**.«',
            feedbackEn: 'Correct! **cykel** (bicycle) replaces **ged** (goat), while **tager** (takes) and **gamle** (old) work the exact same way.'
        },
        builder: {
            instructionDa: 'Byg en hverdagssætning om Saras morgen (alle ord står i teksten ovenfor):',
            instructionEn: 'Build an everyday sentence about Sara’s morning:',
            meaningEn: 'The bus is late, so she takes her old bicycle.',
            chunks: [
                { text: 'Bussen', role: 'sub', slotLabelDa: '1. Hvad', slotLabelEn: '1. What' },
                { text: 'kommer for sent,', role: 'vrb', slotLabelDa: '2. Verbum + tid', slotLabelEn: '2. Verb + time' },
                { text: 'så hun tager', role: 'konj', slotLabelDa: '3. Følge + handling', slotLabelEn: '3. Result + action' },
                { text: 'sin gamle cykel.', role: 'sub', slotLabelDa: '4. Hvad', slotLabelEn: '4. What' }
            ],
            shuffleOrder: [2, 0, 3, 1],
            feedbackDa: 'Flot! »Bussen kommer for sent, så hun tager sin gamle cykel.«',
            feedbackEn: 'Great! **kommer for sent** (is late), **så** (so), **sin gamle cykel** (her old bike).'
        },
        dialogs: [
            {
                contextDa: 'Ved stoppestedet (1/5) — tale med en anden pendler:',
                contextEn: 'At the bus stop (1/5) — talking to another commuter:',
                questionEn: 'Has bus 5A passed by yet?',
                keyHintDa: 'Vælg nutidsverbet for at **komme**.',
                keyHintEn: 'Choose the present-tense verb for **come / arrive**.',
                lines: [
                    { speaker: 'Pendler', text: '»Undskyld, er bus 5A kørt forbi?«' },
                    { speaker: 'Sara', text: '»Nej, den ___ først om ti minutter i dag.«' }
                ],
                promptDa: 'Vælg det rigtige verbum:',
                promptEn: 'Choose the right verb:',
                options: ['kommer', 'bor', 'synger', 'husker'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Den **kommer** først om ti minutter i dag.«',
                feedbackEn: 'Correct! **kommer** = "arrives / comes".'
            },
            {
                contextDa: 'Ved cykelstativet (2/5) — følge med *så*:',
                contextEn: 'By the bike rack (2/5) — consequence with *så*:',
                questionEn: 'Are you waiting for the bus?',
                keyHintDa: 'Bussen er forsinket → **følge**: hun tager cyklen.',
                keyHintEn: 'Bus is delayed → **consequence**: she takes her bike.',
                lines: [
                    { speaker: 'Nabo', text: '»Venter du på bussen, Sara?«' },
                    { speaker: 'Sara', text: '»Nej, den er forsinket, ___ jeg tager cyklen i dag.«' }
                ],
                promptDa: 'Vælg følge-bindeordet:',
                promptEn: 'Choose the consequence connector:',
                options: ['så', 'men', 'ikke', 'eller'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Den er forsinket, **så** jeg tager cyklen i dag.«',
                feedbackEn: 'Correct! **så** = "so / therefore".'
            },
            {
                contextDa: 'På vej ud (3/5) — om cykelkurven:',
                contextEn: 'Heading out (3/5) — about the bike basket:',
                questionEn: 'Is your bag heavy today?',
                keyHintDa: 'Efter *kan* står verbet i infinitiv: *kan godt ___ tasken*.',
                keyHintEn: 'After *kan*, use the infinitive for **carry**.',
                lines: [
                    { speaker: 'Nabo', text: '»Er din taske ikke tung at have med?«' },
                    { speaker: 'Sara', text: '»Lidt, men kurven kan godt ___ den.«' }
                ],
                promptDa: 'Vælg verbet i infinitiv:',
                promptEn: 'Choose the infinitive verb:',
                options: ['bære', 'bærer', 'bar', 'båret'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Kurven kan godt **bære** den.«',
                feedbackEn: 'Correct! **kan bære** = "can carry".'
            },
            {
                contextDa: 'På kontoret (4/5) — snak med en kollega:',
                contextEn: 'At the office (4/5) — chatting with a colleague:',
                questionEn: 'Did you bike to work today?',
                keyHintDa: 'Bestemt form af adjektivet *gammel* efter *min* → husk **-e**!',
                keyHintEn: 'Definite adjective form of *gammel* after *min* → add **-e**!',
                lines: [
                    { speaker: 'Kollega', text: '»Hej Sara! Har du cyklet på arbejde i dag?«' },
                    { speaker: 'Sara', text: '»Ja, på min ___ cykel. Det var faktisk dejligt!«' }
                ],
                promptDa: 'Vælg den rigtige form af *gammel*:',
                promptEn: 'Choose the right form of *gammel*:',
                options: ['gamle', 'gammel', 'gammelt', 'gamler'],
                correct: 0,
                feedbackDa: 'Rigtigt! »På min **gamle** cykel.« (Efter *min/din/den* får adjektivet **-e**.)',
                feedbackEn: 'Correct! **min gamle cykel** (definite adjective takes **-e**).'
            },
            {
                contextDa: 'Ved kaffemaskinen (5/5) — hvornår tager du hjem?:',
                contextEn: 'By the coffee machine (5/5) — when are you heading home?:',
                questionEn: 'When are you going home today?',
                keyHintDa: 'Vælg nutidsverbet for at **tage** (hjem).',
                keyHintEn: 'Choose the present-tense verb for **going / heading** home.',
                lines: [
                    { speaker: 'Kollega', text: '»Hvornår tager du hjem i eftermiddag?«' },
                    { speaker: 'Sara', text: '»Jeg ___ hjem klokken fire.«' }
                ],
                promptDa: 'Vælg det rigtige verbum:',
                promptEn: 'Choose the right verb:',
                options: ['tager', 'tage', 'tog', 'taget'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Jeg **tager** hjem klokken fire.«',
                feedbackEn: 'Correct! **tager hjem** = "go / head home".'
            }
        ],
        personal: {
            promptDa: 'Skriv din egen A1-sætning om transport (brug **tager** og **men**):',
            promptEn: 'Write your own A1 sentence about transport (using **tager** and **men**):',
            prefix: 'Til arbejde eller skole tager jeg ',
            middle: ', men når det regner, tager jeg ',
            suffix: '.',
            prefixEn: 'To work or school I take ',
            middleEn: ', but when it rains I take ',
            suffixEn: '.',
            chips1: ['min cykel', 'bussen', 'toget'],
            chips1En: { 'min cykel': 'my bicycle', 'bussen': 'the bus', 'toget': 'the train' },
            chips2: ['bussen', 'metroen', 'bilen'],
            chips2En: { 'bussen': 'the bus', 'metroen': 'the metro', 'bilen': 'the car' },
            hintEn: 'Word help: **tager** (take), **når det regner** (when it rains).'
        }
    },

    // =========================================================================
    // DEL 2 — 4. PETER (På loppemarked)
    // =========================================================================
    {
        id: 'peter',
        sourceDel: 2,
        person: 'Peter',
        iconKey: 'bag',
        introImage: 'assets/klods_hans_nutiden/peter_loppemarked.jpg',
        titleDa: 'På loppemarked',
        titleEn: 'At the flea market',
        transferWords: ['finder', 'kigger', 'gammel', 'give', 'fantastisk'],
        storyIntroDa: 'Søndag formiddag går Peter på loppemarked i byen og kigger på gamle ting. Pludselig finder han en fin lampe og to kopper på et lille bord. Han vil give lampen til sin søster, for den er helt fantastisk.',
        storyIntroEn: 'On Sunday morning Peter visits a flea market in town. Notice the Part 2 words: **finder** (finds), **kigger** (looks), **gammel** (old), **give** (give), **fantastisk** (fantastic).',
        everydayDialog: [
            { speaker: 'Peter', da: 'Hej! Se den gamle lampe der. Hvad koster den?', en: 'Hi! Look at that old lamp there. How much is it?' },
            { speaker: 'Sælger', da: 'Den koster 75 kroner. Den virker helt fint.', en: 'It costs 75 kroner. It works completely fine.' },
            { speaker: 'Peter', da: 'Den er helt fantastisk! Må jeg også se de to kopper?', en: 'It is fantastic! May I also see those two cups?' },
            { speaker: 'Sælger', da: 'Ja, selvfølgelig. De koster 25 kroner i alt.', en: 'Yes, of course. They are 25 kroner in total.' },
            { speaker: 'Peter', da: 'Jeg tager lampen og kopperne. Jeg vil give lampen til min søster.', en: 'I will take the lamp and the cups. I want to give the lamp to my sister.' },
            { speaker: 'Sælger', da: 'Tak skal du have! God søndag.', en: 'Thank you! Have a nice Sunday.' }
        ],
        mirror: {
            fairyQuote: 'Lidt senere **finder** han en **gammel** træsko i græsset. Den er helt **fantastisk**!',
            everydayTemplate: 'På loppemarkedet finder Peter en fin ___ til sin søster.',
            promptDa: 'Skift eventyr-ordet (**træsko**) ud med en hverdags-ting fra Peters historie (*en*-ord):',
            promptEn: 'Swap the fairy-tale item (**træsko**) for an everyday object from Peter’s story:',
            options: ['lampe', 'krage', 'ged', 'grøft'],
            correct: 0,
            feedbackDa: 'Rigtigt! »Peter finder en fin **lampe** til sin søster.«',
            feedbackEn: 'Correct! **en lampe** (a lamp) replaces **en træsko**, while **finder** (finds) stays the same.'
        },
        builder: {
            instructionDa: 'Byg en hverdagssætning om Peter (alle ord står i teksten ovenfor):',
            instructionEn: 'Build an everyday sentence about Peter:',
            meaningEn: 'He wants to give the lamp to his sister, because it is fantastic.',
            chunks: [
                { text: 'Han vil give', role: 'vrb', slotLabelDa: '1. Hvem + handling', slotLabelEn: '1. Who + action' },
                { text: 'lampen', role: 'sub', slotLabelDa: '2. Hvad', slotLabelEn: '2. What' },
                { text: 'til sin søster,', role: 'adv', slotLabelDa: '3. Modtager', slotLabelEn: '3. Receiver' },
                { text: 'for den er fantastisk.', role: 'konj', slotLabelDa: '4. Grund', slotLabelEn: '4. Reason' }
            ],
            shuffleOrder: [2, 0, 3, 1],
            feedbackDa: 'Flot! »Han vil give lampen til sin søster, for den er fantastisk.«',
            feedbackEn: 'Great! **give** (give), **for** (because/for), **fantastisk** (fantastic).'
        },
        dialogs: [
            {
                contextDa: 'Ved standen (1/5) — spørge om lov til at kigge:',
                contextEn: 'At the stall (1/5) — asking to take a look:',
                questionEn: 'Hi! Are you looking for anything special?',
                keyHintDa: 'Vælg nutidsverbet for at **kigge** rundt.',
                keyHintEn: 'Choose the present-tense verb for **looking** around.',
                lines: [
                    { speaker: 'Sælger', text: '»Hej! Leder du efter noget bestemt i dag?«' },
                    { speaker: 'Peter', text: '»Nej tak, jeg ___ bare lidt rundt.«' }
                ],
                promptDa: 'Vælg det rigtige verbum:',
                promptEn: 'Choose the right verb:',
                options: ['kigger', 'sover', 'rider', 'sveder'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Jeg **kigger** bare lidt rundt.« (Meget brugt dansk hverdagsfrase!)',
                feedbackEn: 'Correct! **Jeg kigger bare lidt rundt** = "I’m just looking around."'
            },
            {
                contextDa: 'Ved standen (2/5) — spørge til prisen:',
                contextEn: 'At the stall (2/5) — asking the price:',
                questionEn: 'How much is that old lamp?',
                keyHintDa: 'Spørgsmål om pris på en **gammel** lampe (bestemt form efter *den* → **-e**).',
                keyHintEn: 'Definite form of *gammel* after *den* → add **-e**.',
                lines: [
                    { speaker: 'Peter', text: '»Hvad koster den ___ lampe her?«' },
                    { speaker: 'Sælger', text: '»Den koster 75 kroner.«' }
                ],
                promptDa: 'Vælg den rigtige form af *gammel*:',
                promptEn: 'Choose the right form of *gammel*:',
                options: ['gamle', 'gammel', 'gammelt', 'gamler'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Hvad koster den **gamle** lampe her?«',
                feedbackEn: 'Correct! **den gamle lampe** (definite singular takes **-e**).'
            },
            {
                contextDa: 'Ved standen (3/5) — hvem skal have den?:',
                contextEn: 'At the stall (3/5) — who is it for?:',
                questionEn: 'Is the lamp for your own living room?',
                keyHintDa: 'Efter *vil* står verbet for at **give** i infinitiv.',
                keyHintEn: 'After *vil*, use the infinitive for **give**.',
                lines: [
                    { speaker: 'Sælger', text: '»Er lampen til din egen stue?«' },
                    { speaker: 'Peter', text: '»Nej, jeg vil ___ den til min søster i fødselsdagsgave.«' }
                ],
                promptDa: 'Vælg det rigtige verbum:',
                promptEn: 'Choose the right verb:',
                options: ['give', 'giver', 'gav', 'givet'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Jeg vil **give** den til min søster.«',
                feedbackEn: 'Correct! **vil give** = "want to give".'
            },
            {
                contextDa: 'Ved standen (4/5) — finde to fine kopper:',
                contextEn: 'At the stall (4/5) — finding two nice cups:',
                questionEn: 'Do you also want the two cups?',
                keyHintDa: '**kopper** er i flertal → adjektivet *fin* får **-e**.',
                keyHintEn: '**kopper** (cups) is plural → *fin* takes **-e**.',
                lines: [
                    { speaker: 'Sælger', text: '»De her kopper passer godt til lampen.«' },
                    { speaker: 'Peter', text: '»Ja, de er virkelig ___! Dem tager jeg også.«' }
                ],
                promptDa: 'Vælg flertalsformen af *fin*:',
                promptEn: 'Choose the plural form of *fin*:',
                options: ['fine', 'fin', 'fint', 'finest'],
                correct: 0,
                feedbackDa: 'Rigtigt! »De er virkelig **fine**!«',
                feedbackEn: 'Correct! **fine** (plural adjective).'
            },
            {
                contextDa: 'Efter købet (5/5) — ringe til søsteren:',
                contextEn: 'After buying (5/5) — calling his sister:',
                questionEn: 'What did you find at the flea market?',
                keyHintDa: 'Peter er begejstret → vælg det stærke positive adjektiv.',
                keyHintEn: 'Peter is excited → choose the strong positive adjective.',
                lines: [
                    { speaker: 'Søster', text: '»Fandt du noget godt på loppemarkedet?«' },
                    { speaker: 'Peter', text: '»Ja, en lampe til dig — den er helt ___!«' }
                ],
                promptDa: 'Vælg det rigtige adjektiv:',
                promptEn: 'Choose the right adjective:',
                options: ['fantastisk', 'død', 'varmt', 'træt'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Den er helt **fantastisk**!«',
                feedbackEn: 'Correct! **helt fantastisk** = "totally fantastic".'
            }
        ],
        personal: {
            promptDa: 'Skriv din egen A1-sætning om en gave (brug **finder** og **give**):',
            promptEn: 'Write your own A1 sentence about a gift (using **finder** and **give**):',
            prefix: 'Når jeg finder ',
            middle: ', vil jeg gerne give den til ',
            suffix: '.',
            prefixEn: 'When I find ',
            middleEn: ', I would like to give it to ',
            suffixEn: '.',
            chips1: ['en fin bog', 'en gammel lampe', 'en god kage'],
            chips1En: { 'en fin bog': 'a nice book', 'en gammel lampe': 'an old lamp', 'en god kage': 'a good cake' },
            chips2: ['min søster', 'min ven', 'min mor'],
            chips2En: { 'min søster': 'my sister', 'min ven': 'my friend', 'min mor': 'my mom' },
            hintEn: 'Word help: **finder** (find), **give til** (give to).'
        }
    },

    // =========================================================================
    // DEL 2 — 5. LINA (Indkøb i supermarkedet)
    // =========================================================================
    {
        id: 'lina',
        sourceDel: 2,
        person: 'Lina',
        iconKey: 'bag',
        introImage: 'assets/klods_hans_nutiden/lina_supermarked.jpg',
        titleDa: 'Indkøb i supermarkedet',
        titleEn: 'Shopping at the supermarket',
        transferWords: ['fylder', 'tænker', 'foran', 'lidt senere', 'videre'],
        storyIntroDa: 'Lina handler ind i supermarkedet efter arbejde. Hun fylder sin kurv med brød, mælk og tomater og tænker på aftensmaden. Lidt senere står der mange mennesker foran kassen, men køen går hurtigt videre.',
        storyIntroEn: 'Lina shops at the supermarket after work. Notice the Part 2 words: **fylder** (fills), **tænker** (thinks), **foran** (in front of), **lidt senere** (a little later), **videre** (on/forward).',
        everydayDialog: [
            { speaker: 'Lina', da: 'Undskyld, hvor finder jeg friske tomater?', en: 'Excuse me, where do I find fresh tomatoes?' },
            { speaker: 'Ansat', da: 'De ligger lige der foran brødet.', en: 'They are right there in front of the bread.' },
            { speaker: 'Lina', da: 'Mange tak! Har I også mælk i små kartoner?', en: 'Thank you very much! Do you also have milk in small cartons?' },
            { speaker: 'Ansat', da: 'Ja, helt nede til venstre ved køleskabet.', en: 'Yes, all the way down to the left by the fridge.' },
            { speaker: 'Lina', da: 'Super, tak for hjælpen! Hav en god dag.', en: 'Great, thanks for the help! Have a nice day.' }
        ],
        mirror: {
            fairyQuote: 'Han **fylder** sin **lomme** med mudder.',
            everydayTemplate: 'Lina fylder sin ___ med brød, mælk og tomater.',
            promptDa: 'Skift eventyr-ordet (**lomme**) ud med det rigtige indkøbsord (*en*-ord):',
            promptEn: 'Swap the fairy-tale word (**lomme**) for the right shopping noun (*en*-word):',
            options: ['kurv', 'træsko', 'ged', 'grøft'],
            correct: 0,
            feedbackDa: 'Rigtigt! »Lina fylder sin **kurv** med brød, mælk og tomater.«',
            feedbackEn: 'Correct! **en kurv** (a basket) replaces **en lomme** (a pocket), while **fylder** (fills) stays the same.'
        },
        builder: {
            instructionDa: 'Byg en hverdagssætning om Lina (alle ord står i teksten ovenfor):',
            instructionEn: 'Build an everyday sentence about Lina:',
            meaningEn: 'A little later many people stand in front of the checkout.',
            chunks: [
                { text: 'Lidt senere', role: 'adv', slotLabelDa: '1. Tid', slotLabelEn: '1. Time' },
                { text: 'står der', role: 'vrb', slotLabelDa: '2. Verbum (V2)', slotLabelEn: '2. Verb (V2)' },
                { text: 'mange mennesker', role: 'sub', slotLabelDa: '3. Hvem', slotLabelEn: '3. Who' },
                { text: 'foran kassen.', role: 'adv', slotLabelDa: '4. Sted', slotLabelEn: '4. Place' }
            ],
            shuffleOrder: [2, 0, 3, 1],
            feedbackDa: 'Flot! »Lidt senere står der mange mennesker foran kassen.«',
            feedbackEn: 'Great! **Lidt senere** (a little later), **står der** (V2), **foran kassen** (in front of the checkout).'
        },
        dialogs: [
            {
                contextDa: 'I supermarkedet (1/5) — spørge en medarbejder:',
                contextEn: 'In the supermarket (1/5) — asking a staff member:',
                questionEn: 'Excuse me, where can I find the milk?',
                keyHintDa: 'Hvilket verbum bruger man, når man leder og **finder** en vare?',
                keyHintEn: 'Which verb means **find**?',
                lines: [
                    { speaker: 'Lina', text: '»Undskyld, hvor ___ jeg mælk?«' },
                    { speaker: 'Medarbejder', text: '»Mælken står helt nede til venstre.«' }
                ],
                promptDa: 'Vælg det rigtige verbum:',
                promptEn: 'Choose the right verb:',
                options: ['finder', 'griner', 'rider', 'klapper'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Undskyld, hvor **finder** jeg mælk?«',
                feedbackEn: 'Correct! **hvor finder jeg ...?** = "where do I find ...?"'
            },
            {
                contextDa: 'I grøntafdelingen (2/5) — tænke på aftensmaden:',
                contextEn: 'In the produce aisle (2/5) — thinking about dinner:',
                questionEn: 'What are we having for dinner tonight?',
                keyHintDa: 'Lina overvejer aftensmaden → vælg verbet for at **tænke**.',
                keyHintEn: 'Lina is thinking about dinner → choose the verb for **think**.',
                lines: [
                    { speaker: 'Partner (SMS)', text: '»Hvad skal vi have til aftensmad?«' },
                    { speaker: 'Lina', text: '»Jeg ___ på pasta med tomater og salat.«' }
                ],
                promptDa: 'Vælg det rigtige verbum:',
                promptEn: 'Choose the right verb:',
                options: ['tænker', 'tænke', 'tænkte', 'tænkt'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Jeg **tænker** på pasta med tomater.«',
                feedbackEn: 'Correct! **tænker på** = "am thinking about".'
            },
            {
                contextDa: 'Ved kassen (3/5) — stille sig i kø:',
                contextEn: 'At the checkout (3/5) — waiting in line:',
                questionEn: 'Is the line long today?',
                keyHintDa: 'Modsat *bagved* — personerne står **foran** Lina.',
                keyHintEn: 'Opposite of *bagved* (behind) — people stand **in front of** Lina.',
                lines: [
                    { speaker: 'Kunde', text: '»Er der lang kø i dag?«' },
                    { speaker: 'Lina', text: '»Nej, der er kun to personer ___ mig.«' }
                ],
                promptDa: 'Vælg det rigtige stedsadverbium:',
                promptEn: 'Choose the right place adverb:',
                options: ['foran', 'højt', 'igen', 'selvfølgelig'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Der er kun to personer **foran** mig.«',
                feedbackEn: 'Correct! **foran** = "in front of".'
            },
            {
                contextDa: 'Ved kassen (4/5) — vil du have en pose?:',
                contextEn: 'At the checkout (4/5) — would you like a bag?:',
                questionEn: 'Would you like a bag for your groceries?',
                keyHintDa: 'Lina svarer høfligt nej tak, hun har allerede en pose.',
                keyHintEn: 'Lina has her own bag, so she says no thanks.',
                lines: [
                    { speaker: 'Kassemedarbejder', text: '»Vil du have en pose med?«' },
                    { speaker: 'Lina', text: '»___ tak, jeg har min egen taske med.«' }
                ],
                promptDa: 'Vælg det rigtige svarord:',
                promptEn: 'Choose the right reply word:',
                options: ['Nej', 'Hvad', 'Foran', 'Pludselig'],
                correct: 0,
                feedbackDa: 'Rigtigt! »**Nej** tak, jeg har min egen taske med.«',
                feedbackEn: 'Correct! **Nej tak** = "No thanks."'
            },
            {
                contextDa: 'Efter indkøb (5/5) — på vej hjem:',
                contextEn: 'After shopping (5/5) — heading home:',
                questionEn: 'When will you be home?',
                keyHintDa: 'Tidsudtrykket for *om et kort øjeblik / lidt efter*.',
                keyHintEn: 'Time phrase for **a little later**.',
                lines: [
                    { speaker: 'Partner', text: '»Er du færdig med at handle?«' },
                    { speaker: 'Lina', text: '»Ja, jeg er hjemme ___.«' }
                ],
                promptDa: 'Vælg tidsudtrykket:',
                promptEn: 'Choose the time expression:',
                options: ['lidt senere', 'foran', 'død', 'højt'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Jeg er hjemme **lidt senere**.«',
                feedbackEn: 'Correct! **lidt senere** = "a little later".'
            }
        ],
        personal: {
            promptDa: 'Skriv din egen A1-sætning om indkøb (brug **fylder** og **for**):',
            promptEn: 'Write your own A1 sentence about shopping (using **fylder** and **for**):',
            prefix: 'I supermarkedet fylder jeg kurven med ',
            middle: ', for jeg vil lave ',
            suffix: '.',
            prefixEn: 'At the supermarket I fill the basket with ',
            middleEn: ', because I want to make ',
            suffixEn: '.',
            chips1: ['brød og ost', 'tomater og pasta', 'frugt og mælk'],
            chips1En: { 'brød og ost': 'bread and cheese', 'tomater og pasta': 'tomatoes and pasta', 'frugt og mælk': 'fruit and milk' },
            chips2: ['god aftensmad', 'salat i aften', 'morgenmad til i morgen'],
            chips2En: { 'god aftensmad': 'a good dinner', 'salat i aften': 'salad tonight', 'morgenmad til i morgen': 'breakfast for tomorrow' },
            hintEn: 'Word help: **fylder** (fill), **for** (because).'
        }
    },

    // =========================================================================
    // DEL 2 — 6. OMAR (Gåtur i parken)
    // =========================================================================
    {
        id: 'omar',
        sourceDel: 2,
        person: 'Omar',
        iconKey: 'sun',
        introImage: 'assets/klods_hans_nutiden/omar_park.jpg',
        titleDa: 'Gåtur i parken',
        titleEn: 'A walk in the park',
        transferWords: ['pludselig', 'vender', 'smiler', 'for', 'igen'],
        storyIntroDa: 'Omar går en tur i parken med sin hund efter frokost. Pludselig hører han nogen råbe hans navn, så han vender sig om. Det er hans gamle ven Jonas, og de smiler og snakker længe sammen, for de har ikke set hinanden i et år.',
        storyIntroEn: 'Omar walks his dog in the park after lunch. Notice the Part 2 words: **pludselig** (suddenly), **vender** (turns), **smiler** (smiles), **for** (because), **igen** (again).',
        everydayDialog: [
            { speaker: 'Jonas', da: 'Hej Omar! Hvordan går det?', en: 'Hi Omar! How are you?' },
            { speaker: 'Omar', da: 'Hej Jonas! Det går rigtig godt, tak. Og med dig?', en: 'Hi Jonas! Really well, thanks. And you?' },
            { speaker: 'Jonas', da: 'Godt! Det er dejligt varmt i dag, ikke?', en: 'Good! It is nicely warm today, isn’t it?' },
            { speaker: 'Omar', da: 'Jo, helt fantastisk vejr! Jeg går tur med min hund i parken.', en: 'Yes, fantastic weather! I am walking my dog in the park.' },
            { speaker: 'Jonas', da: 'Hvad laver du lidt senere? Skal vi drikke en kop kaffe?', en: 'What are you doing a bit later? Shall we have a cup of coffee?' },
            { speaker: 'Omar', da: 'Ja gerne! Det vil jeg meget gerne.', en: 'Yes please! I would love to.' }
        ],
        mirror: {
            fairyQuote: '**Pludselig** finder han en død krage på **landevejen**.',
            everydayTemplate: 'Omar går en dejlig tur i ___ med sin hund.',
            promptDa: 'Skift eventyr-stedet (**landevejen**) ud med Omars hverdagssted (*en*-ord i bestemt form):',
            promptEn: 'Swap the fairy-tale place (**landevejen**) for Omar’s everyday place:',
            options: ['parken', 'grøften', 'riddersalen', 'gården'],
            correct: 0,
            feedbackDa: 'Rigtigt! »Omar går en dejlig tur i **parken** med sin hund.«',
            feedbackEn: 'Correct! **parken** (the park) replaces **landevejen** (the country road).'
        },
        builder: {
            instructionDa: 'Byg en hverdagssætning om Omar i parken (alle ord står i teksten ovenfor):',
            instructionEn: 'Build an everyday sentence about Omar in the park:',
            meaningEn: 'Suddenly he hears someone, so he turns around.',
            chunks: [
                { text: 'Pludselig', role: 'adv', slotLabelDa: '1. Tid / overraskelse', slotLabelEn: '1. Time / surprise' },
                { text: 'hører han', role: 'vrb', slotLabelDa: '2. Verbum + hvem (V2)', slotLabelEn: '2. Verb + who (V2)' },
                { text: 'nogen råbe,', role: 'sub', slotLabelDa: '3. Hvad', slotLabelEn: '3. What' },
                { text: 'så han vender sig om.', role: 'konj', slotLabelDa: '4. Følge', slotLabelEn: '4. Result' }
            ],
            shuffleOrder: [2, 0, 3, 1],
            feedbackDa: 'Flot! »Pludselig hører han nogen råbe, så han vender sig om.«',
            feedbackEn: 'Great! **Pludselig** (suddenly), **hører han** (V2), **vender sig om** (turns around).'
        },
        dialogs: [
            {
                contextDa: 'I parken (1/5) — møde en gammel ven:',
                contextEn: 'In the park (1/5) — bumping into an old friend:',
                questionEn: 'Hi Omar! Long time no see — how are you?',
                keyHintDa: 'Omar er glad og svarer naturligt på hilsenen.',
                keyHintEn: 'Omar answers the greeting warmly.',
                lines: [
                    { speaker: 'Jonas', text: '»Hej Omar! Sikke en overraskelse — hvordan går det?«' },
                    { speaker: 'Omar', text: '»Det går rigtig ___, tak! Hvor er det dejligt at se dig!«' }
                ],
                promptDa: 'Vælg adverbiet:',
                promptEn: 'Choose the adverb:',
                options: ['godt', 'god', 'gode', 'gammel'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Det går rigtig **godt**, tak!«',
                feedbackEn: 'Correct! **Det går rigtig godt** = "Things are going really well."'
            },
            {
                contextDa: 'I parken (2/5) — om hunden:',
                contextEn: 'In the park (2/5) — about the dog:',
                questionEn: 'Is that your dog? What is its name?',
                keyHintDa: 'Samme verbum som i Del 1 (*Han ___ Klods-Hans*).',
                keyHintEn: 'Same verb as in Part 1 for **is called / named**.',
                lines: [
                    { speaker: 'Jonas', text: '»Sød hund! Hvad hedder den?«' },
                    { speaker: 'Omar', text: '»Den ___ Baloo. Den elsker at gå tur her.«' }
                ],
                promptDa: 'Vælg det rigtige verbum:',
                promptEn: 'Choose the right verb:',
                options: ['hedder', 'bor', 'fylder', 'steger'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Den **hedder** Baloo.«',
                feedbackEn: 'Correct! **hedder** = "is called".'
            },
            {
                contextDa: 'I parken (3/5) — begrundelse med *for*:',
                contextEn: 'In the park (3/5) — giving a reason with *for*:',
                questionEn: 'Do you live near the park now?',
                keyHintDa: 'Omar giver en **grund** → vælg årsags-bindeordet fra Del 2.',
                keyHintEn: 'Omar gives a **reason** → choose the cause connector from Part 2.',
                lines: [
                    { speaker: 'Jonas', text: '»Bor du tæt på parken nu?«' },
                    { speaker: 'Omar', text: '»Ja, jeg er her hver dag, ___ jeg bor lige om hjørnet.«' }
                ],
                promptDa: 'Vælg årsags-bindeordet:',
                promptEn: 'Choose the reason connector:',
                options: ['for', 'men', 'eller', 'ikke'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Jeg er her hver dag, **for** jeg bor lige om hjørnet.«',
                feedbackEn: 'Correct! **for** = "because / for".'
            },
            {
                contextDa: 'I parken (4/5) — pludselig regner det:',
                contextEn: 'In the park (4/5) — sudden rain:',
                questionEn: 'Oh, is it starting to rain?',
                keyHintDa: 'Vejret skifter uventet → vælg ordet for **pludselig**.',
                keyHintEn: 'The weather changes unexpectedly → choose **suddenly**.',
                lines: [
                    { speaker: 'Jonas', text: '»Hov, nu begynder det at dryppe!«' },
                    { speaker: 'Omar', text: '»Ja, ___ bliver det gråt i vejret! Skal vi finde en café?«' }
                ],
                promptDa: 'Vælg det rigtige adverbium:',
                promptEn: 'Choose the right adverb:',
                options: ['pludselig', 'foran', 'bagved', 'aldrig'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Ja, **pludselig** bliver det gråt i vejret!«',
                feedbackEn: 'Correct! **pludselig** = "suddenly".'
            },
            {
                contextDa: 'Ved caféen (5/5) — aftale at ses igen:',
                contextEn: 'At the café (5/5) — planning to meet again:',
                questionEn: 'Shall we meet again next week?',
                keyHintDa: 'En gang til → vælg tidsadverbiet **igen**.',
                keyHintEn: 'One more time → choose **again**.',
                lines: [
                    { speaker: 'Jonas', text: '»Det var så hyggeligt! Vi må snart drikke kaffe sammen ___.«' },
                    { speaker: 'Omar', text: '»Ja, helt sikkert! Jeg skriver til dig i weekenden.«' }
                ],
                promptDa: 'Vælg det rigtige tidsadverbium:',
                promptEn: 'Choose the right time adverb:',
                options: ['igen', 'væk', 'død', 'ingen'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Vi må snart drikke kaffe sammen **igen**.«',
                feedbackEn: 'Correct! **igen** = "again".'
            }
        ],
        personal: {
            promptDa: 'Skriv din egen A1-sætning om en gåtur (brug **smiler** og **for**):',
            promptEn: 'Write your own A1 sentence about a walk (using **smiler** and **for**):',
            prefix: 'Jeg kan godt lide at gå tur i ',
            middle: ', for ',
            suffix: '.',
            prefixEn: 'I like to go for a walk in ',
            middleEn: ', because ',
            suffixEn: '.',
            chips1: ['parken', 'skoven', 'byen'],
            chips1En: { 'parken': 'the park', 'skoven': 'the forest', 'byen': 'the city' },
            chips2: ['det er stille og grønt', 'jeg møder ofte venner', 'jeg får frisk luft'],
            chips2En: { 'det er stille og grønt': 'it is quiet and green', 'jeg møder ofte venner': 'I often meet friends', 'jeg får frisk luft': 'I get fresh air' },
            hintEn: 'Word help: **gå tur** (go for a walk), **for** (because).'
        }
    },

    // =========================================================================
    // DEL 3 — 7. ALI (Mundtlig prøve på sprogskolen)
    // =========================================================================
    {
        id: 'ali',
        sourceDel: 3,
        person: 'Ali',
        iconKey: 'work',
        introImage: 'assets/klods_hans_nutiden/ali_proeve.jpg',
        titleDa: 'Mundtlig prøve på sprogskolen',
        titleEn: 'Oral exam at language school',
        transferWords: ['sidder', 'varmt', 'alt for', 'huske', 'glemmer'],
        storyIntroDa: 'Ali sidder i et klasselokale på sprogskolen, for han skal til mundtlig prøve. Der er alt for varmt i lokalet, så han er lidt nervøs for at glemme ordene. Men læreren smiler venligt og giver ham vand, og så kan Ali huske det hele.',
        storyIntroEn: 'Ali sits in a classroom at language school for his oral exam. Notice the Part 3 words: **sidder** (sits), **varmt** (hot), **alt for** (way too), **huske** (remember), **glemmer** (forgets).',
        everydayDialog: [
            { speaker: 'Lærer', da: 'Hej Ali! Kom indenfor og sæt dig. Er du klar?', en: 'Hi Ali! Come in and have a seat. Are you ready?' },
            { speaker: 'Ali', da: 'Hej! Ja, men der er lidt varmt herinde. Må jeg få et glas vand?', en: 'Hi! Yes, but it is a bit warm in here. May I have a glass of water?' },
            { speaker: 'Lærer', da: 'Selvfølgelig! Fortæl lidt om din hverdag i Danmark.', en: 'Of course! Tell me a little about your everyday life in Denmark.' },
            { speaker: 'Ali', da: 'Jeg går på sprogskole om morgenen. Øh, jeg glemmer lige ordet …', en: 'I go to language school in the morning. Um, I forget the word …' },
            { speaker: 'Lærer', da: 'Bare rolig! Forklar det med dine egne ord.', en: 'No worries! Explain it in your own words.' },
            { speaker: 'Ali', da: 'Nu kan jeg huske det! Om eftermiddagen arbejder jeg i en café.', en: 'Now I remember! In the afternoon I work in a café.' }
        ],
        mirror: {
            fairyQuote: 'Inde i **riddersalen** **sidder** kongen. Det er **alt for varmt**!',
            everydayTemplate: 'Ali sidder i et lyst ___ på sprogskolen.',
            promptDa: 'Skift eventyr-stedet (**riddersalen**) ud med Alis hverdagssted (*et*-ord):',
            promptEn: 'Swap the fairy-tale place (**riddersalen**) for Ali’s everyday place (*et*-word):',
            options: ['klasselokale', 'slot', 'mudder', 'trone'],
            correct: 0,
            feedbackDa: 'Rigtigt! »Ali sidder i et lyst **klasselokale** på sprogskolen.«',
            feedbackEn: 'Correct! **et klasselokale** (a classroom) replaces **riddersalen**.'
        },
        builder: {
            instructionDa: 'Byg en hverdagssætning om Ali til prøven (alle ord står i teksten ovenfor):',
            instructionEn: 'Build an everyday sentence about Ali at his exam:',
            meaningEn: 'The teacher smiles kindly, and then Ali can remember everything.',
            chunks: [
                { text: 'Læreren smiler', role: 'sub', slotLabelDa: '1. Hvem + handling', slotLabelEn: '1. Who + action' },
                { text: 'venligt,', role: 'adv', slotLabelDa: '2. Hvordan', slotLabelEn: '2. How' },
                { text: 'og så kan Ali', role: 'konj', slotLabelDa: '3. Følge + modal', slotLabelEn: '3. Result + modal' },
                { text: 'huske det hele.', role: 'vrb', slotLabelDa: '4. Handling + hvad', slotLabelEn: '4. Action + what' }
            ],
            shuffleOrder: [2, 0, 3, 1],
            feedbackDa: 'Flot! »Læreren smiler venligt, og så kan Ali huske det hele.«',
            feedbackEn: 'Great! **smiler** (smiles), **så** (then), **kan huske** (can remember).'
        },
        dialogs: [
            {
                contextDa: 'Ved prøvens start (1/5) — læreren byder velkommen:',
                contextEn: 'Start of the exam (1/5) — the teacher welcomes Ali:',
                questionEn: 'Good morning Ali, please come in and sit down.',
                keyHintDa: 'Bevægelse ind i lokalet → kort form **ind**.',
                keyHintEn: 'Movement into the room → short form **ind**.',
                lines: [
                    { speaker: 'Lærer', text: '»Godmorgen Ali! Kom bare ___ og sæt dig her.«' },
                    { speaker: 'Ali', text: '»Tak! Godmorgen.«' }
                ],
                promptDa: 'Vælg retningsadverbiet:',
                promptEn: 'Choose the direction adverb:',
                options: ['ind', 'inde', 'væk', 'foran'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Kom bare **ind** og sæt dig her.«',
                feedbackEn: 'Correct! **Kom ind** = "Come in" (motion).'
            },
            {
                contextDa: 'Før spørgsmålene (2/5) — temperatur i lokalet:',
                contextEn: 'Before the questions (2/5) — room temperature:',
                questionEn: 'Shall I open the window? Is it too warm?',
                keyHintDa: 'Efter *Det er* får adjektivet *varm* endelsen **-t**.',
                keyHintEn: 'After *Det er*, *varm* takes **-t**.',
                lines: [
                    { speaker: 'Lærer', text: '»Skal jeg åbne vinduet lidt?«' },
                    { speaker: 'Ali', text: '»Ja tak, her er lidt ___.«' }
                ],
                promptDa: 'Vælg den rigtige form af *varm*:',
                promptEn: 'Choose the right form of *varm*:',
                options: ['varmt', 'varm', 'varme', 'varmest'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Her er lidt **varmt**.«',
                feedbackEn: 'Correct! **varmt** (neuter/impersonal).'
            },
            {
                contextDa: 'Under prøven (3/5) — når man glemmer et ord:',
                contextEn: 'During the exam (3/5) — forgetting a word:',
                questionEn: 'Take your time — what do you do on weekends?',
                keyHintDa: 'Efter *kan ikke* står verbet for at **huske** i infinitiv.',
                keyHintEn: 'After *kan ikke*, use the infinitive for **remember**.',
                lines: [
                    { speaker: 'Lærer', text: '»Tag det helt roligt. Hvad laver du i weekenden?«' },
                    { speaker: 'Ali', text: '»Øjeblik, jeg kan ikke lige ___ ordet på dansk... jo, jeg svømmer!«' }
                ],
                promptDa: 'Vælg verbet i infinitiv:',
                promptEn: 'Choose the infinitive verb:',
                options: ['huske', 'husker', 'huskede', 'husket'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Jeg kan ikke lige **huske** ordet.«',
                feedbackEn: 'Correct! **kan ikke huske** = "can’t remember".'
            },
            {
                contextDa: 'Under prøven (4/5) — læreren beder om mere:',
                contextEn: 'During the exam (4/5) — teacher asks for more:',
                questionEn: 'That sounds great! Tell me a little more about it.',
                keyHintDa: 'Læreren bruger bydeformen fra Del 3 (*___ mere!*).',
                keyHintEn: 'The teacher uses the imperative **Tell**.',
                lines: [
                    { speaker: 'Lærer', text: '»Spændende! ___ lidt mere om din svømmeklub.«' },
                    { speaker: 'Ali', text: '»Jeg svømmer hver lørdag morgen med en ven.«' }
                ],
                promptDa: 'Vælg bydeformen:',
                promptEn: 'Choose the imperative:',
                options: ['Fortæl', 'Fortæller', 'Fortalte', 'Fortalt'],
                correct: 0,
                feedbackDa: 'Rigtigt! »**Fortæl** lidt mere om din svømmeklub.«',
                feedbackEn: 'Correct! **Fortæl** = "Tell (me)".'
            },
            {
                contextDa: 'Efter prøven (5/5) — rosende afslutning:',
                contextEn: 'After the exam (5/5) — encouraging wrap-up:',
                questionEn: 'Well done, Ali! You spoke really well.',
                keyHintDa: 'Stærkt forstærkende adverbium fra Del 3 (*___ glad*).',
                keyHintEn: 'Choose the intensifier meaning **really**.',
                lines: [
                    { speaker: 'Lærer', text: '»Flot klaret, Ali! Det gik rigtig godt.«' },
                    { speaker: 'Ali', text: '»Mange tak! Nu er jeg ___ glad!«' }
                ],
                promptDa: 'Vælg forstærkeren:',
                promptEn: 'Choose the intensifier:',
                options: ['virkelig', 'aldrig', 'bagved', 'ingen'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Nu er jeg **virkelig** glad!«',
                feedbackEn: 'Correct! **virkelig glad** = "really happy".'
            }
        ],
        personal: {
            promptDa: 'Skriv din egen A1-sætning om at tale dansk (brug **kan huske** og **glemmer**):',
            promptEn: 'Write your own A1 sentence about speaking Danish (using **kan huske** and **glemmer**):',
            prefix: 'Når jeg taler dansk, kan jeg godt huske ',
            middle: ', men nogle gange glemmer jeg ',
            suffix: '.',
            prefixEn: 'When I speak Danish, I can remember ',
            middleEn: ', but sometimes I forget ',
            suffixEn: '.',
            chips1: ['hverdagsord', 'at hilse pænt', 'mit navn og min adresse'],
            chips1En: { 'hverdagsord': 'everyday words', 'at hilse pænt': 'to greet politely', 'mit navn og min adresse': 'my name and address' },
            chips2: ['ordstillingen', 'et ord', 'om det er en eller et'],
            chips2En: { 'ordstillingen': 'the word order', 'et ord': 'a word', 'om det er en eller et': 'whether it is en or et' },
            hintEn: 'Word help: **huske** (remember), **glemmer** (forget).'
        }
    },

    // =========================================================================
    // DEL 3 — 8. METTE (Madlavning med venner)
    // =========================================================================
    {
        id: 'mette',
        sourceDel: 3,
        person: 'Mette',
        iconKey: 'home',
        introImage: 'assets/klods_hans_nutiden/mette_mad.jpg',
        titleDa: 'Madlavning med venner',
        titleEn: 'Cooking dinner with friends',
        transferWords: ['lave', 'bruge', 'god', 'viser', 'selvfølgelig'],
        storyIntroDa: 'Fredag aften får Mette besøg af to venner, og de vil lave god mad sammen. Hun viser dem køkkenet og spørger, hvilke grøntsager de skal bruge i gryden. De griner og snakker, og selvfølgelig hjælper alle med at dække bord.',
        storyIntroEn: 'On Friday evening Mette cooks dinner with two friends. Notice the Part 3 words: **lave** (make/cook), **bruge** (use), **god** (good), **viser** (shows), **selvfølgelig** (of course).',
        everydayDialog: [
            { speaker: 'Ven', da: 'Hvad skal vi lave til aftensmad i aften, Mette?', en: 'What shall we make for dinner tonight, Mette?' },
            { speaker: 'Mette', da: 'Vi skal stege grøntsager og lave en god sovs.', en: 'We are going to fry vegetables and make a good sauce.' },
            { speaker: 'Ven', da: 'Hvor er den store gryde?', en: 'Where is the big pot?' },
            { speaker: 'Mette', da: 'Den er her i skabet! Vil du hjælpe med at skære tomater?', en: 'It is here in the cupboard! Will you help cut tomatoes?' },
            { speaker: 'Ven', da: 'Ja, selvfølgelig! Skal jeg også dække bord?', en: 'Yes, of course! Shall I also set the table?' },
            { speaker: 'Mette', da: 'Ja tak! Så er maden klar om ti minutter.', en: 'Yes please! Then dinner will be ready in ten minutes.' }
        ],
        mirror: {
            fairyQuote: '»Jeg vil stege den og **lave god mad**!«',
            everydayTemplate: 'Mette og hendes venner vil lave god ___ sammen fredag aften.',
            promptDa: 'Vælg det rigtige hverdagsord, der passer til *lave god ___*:',
            promptEn: 'Choose the right everyday noun for *lave god ___*:',
            options: ['mad', 'træsko', 'krage', 'trone'],
            correct: 0,
            feedbackDa: 'Rigtigt! »Mette og hendes venner vil lave god **mad** sammen.«',
            feedbackEn: 'Correct! **lave god mad** = "cook good food" — identical in the fairy tale and everyday Danish.'
        },
        builder: {
            instructionDa: 'Byg en hverdagssætning om Mette og vennerne (alle ord står i teksten ovenfor):',
            instructionEn: 'Build an everyday sentence about Mette and her friends:',
            meaningEn: 'Friday evening Mette gets a visit, and they want to cook good food.',
            chunks: [
                { text: 'Fredag aften', role: 'adv', slotLabelDa: '1. Tid', slotLabelEn: '1. Time' },
                { text: 'får Mette besøg,', role: 'vrb', slotLabelDa: '2. Verbum + hvem (V2)', slotLabelEn: '2. Verb + who (V2)' },
                { text: 'og de vil', role: 'konj', slotLabelDa: '3. Tilføjelse + modal', slotLabelEn: '3. Addition + modal' },
                { text: 'lave god mad.', role: 'sub', slotLabelDa: '4. Handling + hvad', slotLabelEn: '4. Action + what' }
            ],
            shuffleOrder: [2, 0, 3, 1],
            feedbackDa: 'Flot! »Fredag aften får Mette besøg, og de vil lave god mad.«',
            feedbackEn: 'Great! **Fredag aften** (Friday evening), **får Mette** (V2), **lave god mad** (cook good food).'
        },
        dialogs: [
            {
                contextDa: 'I køkkenet (1/5) — vælge ingredienser:',
                contextEn: 'In the kitchen (1/5) — choosing ingredients:',
                questionEn: 'Which vegetables should we use in the soup?',
                keyHintDa: 'Efter *skal* står verbet for at **bruge** i infinitiv.',
                keyHintEn: 'After *skal*, use the infinitive for **use**.',
                lines: [
                    { speaker: 'Ven', text: '»Hvilke grøntsager skal vi ___ i gryden?«' },
                    { speaker: 'Mette', text: '»Vi bruger gulerødder, løg og tomater.«' }
                ],
                promptDa: 'Vælg verbet i infinitiv:',
                promptEn: 'Choose the infinitive verb:',
                options: ['bruge', 'bruger', 'brugte', 'brugt'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Hvilke grøntsager skal vi **bruge** i gryden?«',
                feedbackEn: 'Correct! **skal bruge** = "should use".'
            },
            {
                contextDa: 'I køkkenet (2/5) — vise hvor knivene ligger:',
                contextEn: 'In the kitchen (2/5) — showing where the knives are:',
                questionEn: 'Where are the cutting boards and knives?',
                keyHintDa: 'Nutidsverbet for at **vise** nogen noget.',
                keyHintEn: 'Present-tense verb for **show**.',
                lines: [
                    { speaker: 'Ven', text: '»Hvor har du skærebræt og knive?«' },
                    { speaker: 'Mette', text: '»Kom, jeg ___ dig skuffen lige her.«' }
                ],
                promptDa: 'Vælg det rigtige verbum:',
                promptEn: 'Choose the right verb:',
                options: ['viser', 'vise', 'viste', 'vist'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Jeg **viser** dig skuffen lige her.«',
                feedbackEn: 'Correct! **viser** = "show".'
            },
            {
                contextDa: 'I køkkenet (3/5) — tilbyde hjælp:',
                contextEn: 'In the kitchen (3/5) — offering to help:',
                questionEn: 'Can I help set the table?',
                keyHintDa: 'Naturligt, varmt bekræftelsesord fra Del 3 (*Ja, ___!*).',
                keyHintEn: 'Warm confirmation word meaning **of course**.',
                lines: [
                    { speaker: 'Ven', text: '»Skal jeg dække bordet nu?«' },
                    { speaker: 'Mette', text: '»Ja, ___! Tallerkenerne står i skabet.«' }
                ],
                promptDa: 'Vælg det rigtige adverbium:',
                promptEn: 'Choose the right adverb:',
                options: ['selvfølgelig', 'ingenting', 'bagved', 'aldrig'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Ja, **selvfølgelig**!«',
                feedbackEn: 'Correct! **selvfølgelig** = "of course".'
            },
            {
                contextDa: 'Ved spisebordet (4/5) — smage på maden:',
                contextEn: 'At the dinner table (4/5) — tasting the food:',
                questionEn: 'How does the sauce taste?',
                keyHintDa: 'Beskriver verbet *smager* → husk **-t**!',
                keyHintEn: 'Describes the verb *smager* (tastes) → add **-t**!',
                lines: [
                    { speaker: 'Mette', text: '»Hvordan smager sovsen? Mangler den salt?«' },
                    { speaker: 'Ven', text: '»Nej, den smager virkelig ___!«' }
                ],
                promptDa: 'Vælg den rigtige form:',
                promptEn: 'Choose the right form:',
                options: ['godt', 'god', 'gode', 'glad'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Den smager virkelig **godt**!«',
                feedbackEn: 'Correct! **smager godt** = "tastes good".'
            },
            {
                contextDa: 'Efter middagen (5/5) — en hyggelig aften:',
                contextEn: 'After dinner (5/5) — a lovely evening:',
                questionEn: 'Thank you for a wonderful evening!',
                keyHintDa: 'De vil gerne gentage det en anden gang → **igen**.',
                keyHintEn: 'They want to do it another time → **again**.',
                lines: [
                    { speaker: 'Ven', text: '»Tak for mad, Mette! Det var så hyggeligt.«' },
                    { speaker: 'Mette', text: '»Selv tak! Vi må snart lave mad sammen ___.«' }
                ],
                promptDa: 'Vælg tidsadverbiet:',
                promptEn: 'Choose the time adverb:',
                options: ['igen', 'væk', 'foran', 'død'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Vi må snart lave mad sammen **igen**.«',
                feedbackEn: 'Correct! **igen** = "again".'
            }
        ],
        personal: {
            promptDa: 'Skriv din egen A1-sætning om madlavning (brug **lave** og **bruge**):',
            promptEn: 'Write your own A1 sentence about cooking (using **lave** and **bruge**):',
            prefix: 'Jeg kan godt lide at lave ',
            middle: ', og jeg bruger ofte ',
            suffix: '.',
            prefixEn: 'I like to make ',
            middleEn: ', and I often use ',
            suffixEn: '.',
            chips1: ['varm suppe', 'pasta med sovs', 'frisk salat'],
            chips1En: { 'varm suppe': 'warm soup', 'pasta med sovs': 'pasta with sauce', 'frisk salat': 'fresh salad' },
            chips2: ['tomater og løg', 'kylling og ris', 'friske grøntsager'],
            chips2En: { 'tomater og løg': 'tomatoes and onions', 'kylling og ris': 'chicken and rice', 'friske grøntsager': 'fresh vegetables' },
            hintEn: 'Word help: **lave** (make/cook), **bruger** (use).'
        }
    },

    // =========================================================================
    // DEL 3 — 9. FATIMA (Til jobsamtale)
    // =========================================================================
    {
        id: 'fatima',
        sourceDel: 3,
        person: 'Fatima',
        iconKey: 'work',
        introImage: 'assets/klods_hans_nutiden/fatima_job.jpg',
        titleDa: 'Til jobsamtale',
        titleEn: 'At a job interview',
        transferWords: ['kommer ind', 'fortæl', 'vælger', 'virkelig', 'glad'],
        storyIntroDa: 'Fatima kommer ind på et lyst kontor til en jobsamtale. Chefen smiler venligt og beder hende fortælle om sin erfaring. To dage senere ringer chefen og siger, at de vælger Fatima til jobbet, og hun bliver virkelig glad.',
        storyIntroEn: 'Fatima walks into a bright office for a job interview. Notice the Part 3 words: **kommer ind** (walks in), **fortæl** (tell), **vælger** (choose), **virkelig** (really), **glad** (happy).',
        everydayDialog: [
            { speaker: 'Chef', da: 'Hej Fatima, velkommen! Fortæl lidt om, hvad du kan.', en: 'Hi Fatima, welcome! Tell me a little about what you can do.' },
            { speaker: 'Fatima', da: 'Hej og tak! Jeg har arbejdet i butik, og jeg kan tale med mange kunder.', en: 'Hi and thanks! I have worked in a shop, and I can talk with many customers.' },
            { speaker: 'Chef', da: 'Hvorfor vil du gerne arbejde her hos os?', en: 'Why would you like to work here with us?' },
            { speaker: 'Fatima', da: 'Jeg kan godt lide at hjælpe mennesker, og jeg vil gerne lære mere dansk.', en: 'I like helping people, and I would like to learn more Danish.' },
            { speaker: 'Chef', da: 'Hvornår kan du starte, hvis vi vælger dig?', en: 'When can you start, if we choose you?' },
            { speaker: 'Fatima', da: 'Jeg kan starte på mandag! Tak for samtalen.', en: 'I can start on Monday! Thank you for the interview.' }
        ],
        mirror: {
            fairyQuote: 'Prinsessen **vælger** dig, Klods-Hans!',
            everydayTemplate: 'Chefen ringer og siger, at de vælger Fatima til ___.',
            promptDa: 'Skift eventyr-målet ud med Fatimas hverdags-mål (*et*-ord i bestemt form):',
            promptEn: 'Pick Fatima’s everyday goal (*et*-word in definite form):',
            options: ['jobbet', 'slottet', 'mudderet', 'græsset'],
            correct: 0,
            feedbackDa: 'Rigtigt! »De vælger Fatima til **jobbet**.«',
            feedbackEn: 'Correct! **jobbet** (the job) is an *et*-word, and **vælger** (choose) works the exact same way.'
        },
        builder: {
            instructionDa: 'Byg en hverdagssætning om Fatima (alle ord står i teksten ovenfor):',
            instructionEn: 'Build an everyday sentence about Fatima:',
            meaningEn: 'Two days later the manager calls, and Fatima becomes really happy.',
            chunks: [
                { text: 'To dage senere', role: 'adv', slotLabelDa: '1. Tid', slotLabelEn: '1. Time' },
                { text: 'ringer chefen,', role: 'vrb', slotLabelDa: '2. Verbum + hvem (V2)', slotLabelEn: '2. Verb + who (V2)' },
                { text: 'og Fatima bliver', role: 'konj', slotLabelDa: '3. Tilføjelse + skift', slotLabelEn: '3. Addition + change' },
                { text: 'virkelig glad.', role: 'adj', slotLabelDa: '4. Følelse', slotLabelEn: '4. Feeling' }
            ],
            shuffleOrder: [2, 0, 3, 1],
            feedbackDa: 'Flot! »To dage senere ringer chefen, og Fatima bliver virkelig glad.«',
            feedbackEn: 'Great! **To dage senere** (two days later), **ringer chefen** (V2), **virkelig glad** (really happy).'
        },
        dialogs: [
            {
                contextDa: 'Ved modtagelsen (1/5) — chefen byder velkommen:',
                contextEn: 'At reception (1/5) — the manager welcomes Fatima:',
                questionEn: 'Welcome Fatima! Come in — would you like a cup of coffee?',
                keyHintDa: 'Høfligt ja tak til kaffe (*Ja ___, meget gerne!*).',
                keyHintEn: 'Polite "yes please" in Danish.',
                lines: [
                    { speaker: 'Chef', text: '»Velkommen Fatima! Vil du have en kop kaffe eller et glas vand?«' },
                    { speaker: 'Fatima', text: '»Ja ___, gerne et glas vand.«' }
                ],
                promptDa: 'Vælg det høflige ord:',
                promptEn: 'Choose the polite word:',
                options: ['tak', 'nej', 'væk', 'foran'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Ja **tak**, gerne et glas vand.«',
                feedbackEn: 'Correct! **Ja tak** = "Yes please."'
            },
            {
                contextDa: 'Til samtalen (2/5) — chefen beder Fatima præsentere sig:',
                contextEn: 'In the interview (2/5) — manager asks Fatima to introduce herself:',
                questionEn: 'Tell us a little about yourself and your experience.',
                keyHintDa: 'Samme bydeform som i Del 3 (*___ mere!*).',
                keyHintEn: 'Same imperative as in Part 3 (**Tell**).',
                lines: [
                    { speaker: 'Chef', text: '»___ lidt om dig selv og hvad du kan lide at arbejde med.«' },
                    { speaker: 'Fatima', text: '»Jeg kan godt lide at hjælpe mennesker og arbejde i et hold.«' }
                ],
                promptDa: 'Vælg bydeformen:',
                promptEn: 'Choose the imperative:',
                options: ['Fortæl', 'Fortæller', 'Fortalte', 'Fortalt'],
                correct: 0,
                feedbackDa: 'Rigtigt! »**Fortæl** lidt om dig selv.«',
                feedbackEn: 'Correct! **Fortæl** = "Tell (us)".'
            },
            {
                contextDa: 'Til samtalen (3/5) — hvornår kan du begynde?:',
                contextEn: 'In the interview (3/5) — when can you start?:',
                questionEn: 'When can you start the job?',
                keyHintDa: 'Modalverbet for **mulighed/evne** (*Jeg ___ starte...*).',
                keyHintEn: 'Modal verb for **can**.',
                lines: [
                    { speaker: 'Chef', text: '»Hvornår kan du begynde, hvis du får jobbet?«' },
                    { speaker: 'Fatima', text: '»Jeg ___ starte den første i næste måned.«' }
                ],
                promptDa: 'Vælg det rigtige modalverbum:',
                promptEn: 'Choose the right modal verb:',
                options: ['kan', 'bor', 'griner', 'rider'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Jeg **kan** starte den første i næste måned.«',
                feedbackEn: 'Correct! **kan starte** = "can start".'
            },
            {
                contextDa: 'To dage senere (4/5) — telefonopkaldet fra chefen:',
                contextEn: 'Two days later (4/5) — the phone call from the manager:',
                questionEn: 'Hi Fatima, we would like to offer you the job!',
                keyHintDa: 'Verbet fra Del 3 for at **vælge** en kandidat.',
                keyHintEn: 'Verb from Part 3 for **choose**.',
                lines: [
                    { speaker: 'Chef', text: '»Hej Fatima! Vi ___ dig til jobbet — vil du have det?«' },
                    { speaker: 'Fatima', text: '»Ja, selvfølgelig! Tusind tak!«' }
                ],
                promptDa: 'Vælg det rigtige verbum:',
                promptEn: 'Choose the right verb:',
                options: ['vælger', 'glemmer', 'sveder', 'ryster'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Vi **vælger** dig til jobbet!«',
                feedbackEn: 'Correct! **vælger** = "choose".'
            },
            {
                contextDa: 'Efter opkaldet (5/5) — dele den gode nyhed:',
                contextEn: 'After the call (5/5) — sharing the good news:',
                questionEn: 'How do you feel about the new job?',
                keyHintDa: 'Forstærker + adjektiv fra Del 3 (*___ glad*).',
                keyHintEn: 'Intensifier meaning **really**.',
                lines: [
                    { speaker: 'Veninde', text: '»Tillykke med jobbet, Fatima! Hvordan har du det?«' },
                    { speaker: 'Fatima', text: '»Jeg er ___ glad! Jeg glæder mig til at starte.«' }
                ],
                promptDa: 'Vælg det rigtige adverbium:',
                promptEn: 'Choose the right adverb:',
                options: ['virkelig', 'aldrig', 'bagved', 'ingenting'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Jeg er **virkelig** glad!«',
                feedbackEn: 'Correct! **virkelig glad** = "really happy".'
            }
        ],
        personal: {
            promptDa: 'Skriv din egen A1-sætning om arbejde (brug **kan godt lide** og **virkelig**):',
            promptEn: 'Write your own A1 sentence about work (using **kan godt lide** and **virkelig**):',
            prefix: 'På arbejde kan jeg godt lide at ',
            middle: ', og det er virkelig vigtigt med ',
            suffix: '.',
            prefixEn: 'At work I like to ',
            middleEn: ', and it is really important to have ',
            suffixEn: '.',
            chips1: ['hjælpe mennesker', 'tale med kolleger', 'lære nye ting'],
            chips1En: { 'hjælpe mennesker': 'help people', 'tale med kolleger': 'talk with colleagues', 'lære nye ting': 'learn new things' },
            chips2: ['gode kolleger', 'en venlig chef', 'et godt arbejdsmiljø'],
            chips2En: { 'gode kolleger': 'good colleagues', 'en venlig chef': 'a friendly manager', 'et godt arbejdsmiljø': 'a good work environment' },
            hintEn: 'Word help: **kan godt lide** (like), **virkelig** (really).'
        }
    }
];
