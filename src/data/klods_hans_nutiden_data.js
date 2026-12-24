/**
 * klods_hans_nutiden_data.js
 *
 * Dansk hoveddata + engelsk reference-støtte (EN) til "Fra eventyr til nutiden"
 * i H.C. Andersens "Klods-Hans" (Del 1 · A1) - 3 realistiske hverdagspersoner:
 * 1. Amira – Morgenmad med familien
 * 2. Yusuf – Fodboldtræning
 * 3. Sara – På vej til arbejde
 */

export const KLODS_HANS_NUTIDEN_UI_DA = {
    tag: 'DA',
    badge: 'Fra eventyr til nutiden · Del 1 (A1) · 3 personer',
    title: 'Brug ordene fra Klods-Hans i din hverdag',
    sub: 'Gård, slot og heste er skiftet ud med køkken, fodboldbane og cykel på vej til arbejde - men verberne, modalverberne (vil, kan, må, skal), adjektiverne, adverbierne og sammenhængsordene fra Del 1 er præcis de samme.',
    supportOn: 'Støtte: Til',
    daOnly: 'Kun dansk',
    backpackTitle: 'Din ord-rygsæk fra Klods-Hans (Del 1 · A1)',
    backpackSuffix: 'mestret i nutiden',
    groups: {
        verber: 'Verber',
        adjektiver: 'Adjektiver',
        adverbier: 'Adverbier',
        sammenhaeng: 'Sammenhængsord'
    },
    fromDelPrefix: 'Fra Del',
    stepsDone: 'trin',
    mastered: '4/4 Mestret',
    startBtn: 'Start værksted',
    continueBtn: 'Fortsæt værksted',
    backAll: 'Alle 3 personer',
    stepLabels: [
        '1. Skift kulissen',
        '2. Byg sætningen',
        '3. Mini-dialog (5)',
        '4. Din egen sætning'
    ],
    fromFairy: 'Fra eventyret (Klods-Hans · Del 1)',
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
    fillAllSlots: 'Udfyld alle 4 pladser først - klik på klodserne nedenfor.',
    nextBuilder: 'Næste trin: Byg sætningen →',
    nextDialog: 'Næste trin: Mini-dialog (5) →',
    nextPersonal: 'Næste trin: Din egen sætning →',
    backOverview: 'Tilbage til alle 3 personer →',
    field1: 'Felt 1:',
    field2: 'Felt 2:',
    saveSentence: 'Gem min sætning',
    fillBothFields: 'Udfyld begge felter (eller klik på et forslag ovenfor).',
    savedPrefix: 'Gemt! Din danske hverdagssætning:',
    slotsOkPrefix: 'pladser er allerede rigtige (låst i grønt).',
    slotErrHint: 'Kig på',
    slotErrAction: '- klik på en rød brik for at flytte den (bemærk farvekanten).'
};

export const KLODS_HANS_NUTIDEN_UI_EN = {
    tag: 'EN',
    badge: 'From Fairy Tale to Today · Part 1 (A1) · 3 people',
    title: 'Use the words from Klods-Hans in everyday life',
    sub: 'Farm, castle, and horses are replaced by kitchen, football pitch, and biking to work - while the verbs, modal verbs (vil, kan, må, skal), adjectives, adverbs, and connectors from Part 1 stay the same.',
    supportOn: 'Support: On',
    daOnly: 'Danish only',
    backpackTitle: 'Your word backpack from Klods-Hans (Part 1 · A1)',
    backpackSuffix: 'mastered in everyday life',
    groups: {
        verber: 'Verbs',
        adjektiver: 'Adjectives',
        adverbier: 'Adverbs',
        sammenhaeng: 'Connectors'
    },
    fromDelPrefix: 'From Part',
    stepsDone: 'steps',
    mastered: '4/4 Mastered',
    startBtn: 'Start workshop',
    continueBtn: 'Continue workshop',
    backAll: 'All 3 people',
    stepLabels: [
        '1. Swap the setting',
        '2. Build the sentence',
        '3. Mini-dialogue (5)',
        '4. Your own sentence'
    ],
    fromFairy: 'From the fairy tale (Klods-Hans · Part 1)',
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
    fillAllSlots: 'Fill all 4 slots first - click the blocks below.',
    nextBuilder: 'Next step: Build the sentence →',
    nextDialog: 'Next step: Mini-dialogue (5) →',
    nextPersonal: 'Next step: Your own sentence →',
    backOverview: 'Back to all 3 people →',
    field1: 'Slot 1:',
    field2: 'Slot 2:',
    saveSentence: 'Save my sentence',
    fillBothFields: 'Fill in both slots (or click a suggestion above).",',
    savedPrefix: 'Saved! Your Danish everyday sentence:',
    slotsOkPrefix: 'slots are already correct (locked in green).',
    slotErrHint: 'Check',
    slotErrAction: '- click a red block to move it (notice the color border).'
};

// Fix typo in fillBothFields above cleanly
KLODS_HANS_NUTIDEN_UI_EN.fillBothFields = 'Fill in both slots (or click a suggestion above).';

export const KLODS_HANS_NUTIDEN_BACKPACK = [
    {
        key: 'verber',
        color: '#fca5a5',
        words: [
            { da: 'må få', en: 'may have', trackId: 'amira' },
            { da: 'vil', en: 'want / will', trackId: 'amira' },
            { da: 'kan', en: 'can', trackId: 'yusuf' },
            { da: 'tager', en: 'takes', trackId: 'sara' }
        ]
    },
    {
        key: 'adjektiver',
        color: '#fcd34d',
        words: [
            { da: 'glad', en: 'happy', trackId: 'amira' },
            { da: 'fine', en: 'nice / fine (pl.)', trackId: 'yusuf' },
            { da: 'gammel', en: 'old', trackId: 'sara' },
            { da: 'klog', en: 'clever', trackId: 'yusuf' }
        ]
    },
    {
        key: 'adverbier',
        color: '#7dd3fc',
        words: [
            { da: 'ikke', en: 'not', trackId: 'amira' },
            { da: 'også', en: 'also / too', trackId: 'yusuf' },
            { da: 'godt', en: 'well', trackId: 'yusuf' },
            { da: 'en dag', en: 'one day', trackId: 'sara' }
        ]
    },
    {
        key: 'sammenhaeng',
        color: '#c4b5fd',
        words: [
            { da: 'men', en: 'but', trackId: 'amira' },
            { da: 'og', en: 'and', trackId: 'yusuf' },
            { da: 'så (følge)', en: 'so (result)', trackId: 'sara' },
            { da: 'så (tid)', en: 'then (next)', trackId: 'sara' }
        ]
    }
];

export const KLODS_HANS_NUTIDEN_TRACKS = [
    // =========================================================================
    // 1. AMIRA - Morgenmad med familien
    // =========================================================================
    {
        id: 'amira',
        sourceDel: 1,
        person: 'Amira',
        iconKey: 'home',
        introImage: 'assets/klods_hans_nutiden/amira_morgenmad.jpg',
        titleDa: 'Morgenmad med familien',
        titleEn: 'Breakfast with the family',
        transferWords: ['må', 'få', 'vil', 'ingen', 'men'],
        storyIntroDa: 'Amira sidder i et lyst køkken med sin familie og spiser morgenmad. Hendes søn vil have en is, men Amira siger nej. Han får ingen is, men han får et rødt æble og er glad.',
        storyIntroEn: 'Amira sits in a bright kitchen with her family having breakfast. Her son wants an ice cream, but Amira says no. Notice the Part 1 words: **må** (may), **få** (get/have), **vil** (wants), **ingen** (no), **men** (but).',
        mirror: {
            fairyQuote: '»Far, **må jeg få** en **hest**?« - »Nej! Du får **ingen hest**.«',
            everydayTemplate: 'Amira sidder i et lyst ___ med sin familie.',
            promptDa: 'Skift eventyr-stedet (**gård**) ud med det rigtige hverdagsord (*et*-ord):',
            promptEn: 'Swap the fairy-tale place (**gård**) for the right everyday noun (*et*-word):',
            options: ['køkken', 'slot', 'ged', 'hest'],
            correct: 0,
            feedbackDa: 'Rigtigt! »Amira sidder i et lyst **køkken** med sin familie.«',
            feedbackEn: 'Correct! **et køkken** (a kitchen) is an *et*-word, which is why **lyst** has **-t**.'
        },
        builder: {
            instructionDa: 'Byg hverdagssætningen om Amiras søn (alle ord står i teksten ovenfor):',
            instructionEn: 'Build the everyday sentence about Amira’s son (all words are in the intro above):',
            meaningEn: 'Her son wants an ice cream, but Amira says no.',
            chunks: [
                { text: 'Hendes søn', role: 'sub', slotLabelDa: '1. Hvem', slotLabelEn: '1. Who' },
                { text: 'vil have', role: 'vrb', slotLabelDa: '2. Modal + verbum', slotLabelEn: '2. Modal + verb' },
                { text: 'en is,', role: 'sub', slotLabelDa: '3. Hvad', slotLabelEn: '3. What' },
                { text: 'men Amira siger nej.', role: 'konj', slotLabelDa: '4. Modsætning', slotLabelEn: '4. Contrast' }
            ],
            shuffleOrder: [2, 0, 3, 1],
            feedbackDa: 'Flot! »Hendes søn vil have en is, men Amira siger nej.«',
            feedbackEn: 'Great! **vil have** (wants to have - modal + infinitive without -r), **men** (but).'
        },
        dialogs: [
            {
                contextDa: 'Ved morgenbordet (1/5) - sønnen spørger om tilladelse:',
                contextEn: 'At the breakfast table (1/5) - the son asks for permission:',
                questionEn: 'What do you want for breakfast?',
                keyHintDa: 'Han spørger om **tilladelse** - brug samme modalverbum som Klods-Hans (*___ jeg få en hest?*).',
                keyHintEn: 'He is asking for **permission** - use the same modal verb as Klods-Hans.',
                lines: [
                    { speaker: 'Amira', text: '»Hvad vil du have til morgenmad?«' },
                    { speaker: 'Søn', text: '»Mor, ___ jeg få en is?«' }
                ],
                promptDa: 'Vælg det rigtige modalverbum:',
                promptEn: 'Choose the right modal verb:',
                options: ['må', 'bor', 'griner', 'rider'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Mor, **må** jeg få en is?« - **må** bruges til at spørge om tilladelse.',
                feedbackEn: 'Correct! **må** = "may" (asking for permission).'
            },
            {
                contextDa: 'Ved morgenbordet (2/5) - Amira svarer nej:',
                contextEn: 'At the breakfast table (2/5) - Amira says no:',
                questionEn: 'Mom, may I have an ice cream?',
                keyHintDa: 'Amira siger nej ligesom faren i Del 1: *Du får ___ hest* → *Du får ___ is*.',
                keyHintEn: 'Amira refuses just like the father in Part 1: *Du får ___ is*.',
                lines: [
                    { speaker: 'Søn', text: '»Mor, må jeg få en is?«' },
                    { speaker: 'Amira', text: '»Nej! Du får ___ is til morgenmad.«' }
                ],
                promptDa: 'Vælg det rigtige nægtende ord:',
                promptEn: 'Choose the right negative word:',
                options: ['ingen', 'mange', 'flere', 'godt'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Du får **ingen** is til morgenmad.«',
                feedbackEn: 'Correct! **ingen** = "no / none".'
            },
            {
                contextDa: 'Ved morgenbordet (3/5) - et andet forslag:',
                contextEn: 'At the breakfast table (3/5) - another option:',
                questionEn: 'What may I have then?',
                keyHintDa: 'Efter modalverbet *må* står verbet i **infinitiv uden -r**.',
                keyHintEn: 'After the modal verb *må*, the verb is in the **infinitive without -r**.',
                lines: [
                    { speaker: 'Søn', text: '»Hvad må jeg få så?«' },
                    { speaker: 'Amira', text: '»Du må ___ et rødt æble.«' }
                ],
                promptDa: 'Vælg den rigtige verbumform efter *må*:',
                promptEn: 'Choose the right verb form after *må*:',
                options: ['få', 'får', 'fik', 'fået'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Du **må få** et rødt æble.« (Ingen -r efter modalverbet **må**!)',
                feedbackEn: 'Correct! **må få** - no **-r** after a modal verb.'
            },
            {
                contextDa: 'Ved morgenbordet (4/5) - et-ord med adjektiv:',
                contextEn: 'At the breakfast table (4/5) - *et*-word with adjective:',
                questionEn: 'Do you want this apple?',
                keyHintDa: '**et æble** er et *et*-ord - vælg det rigtige demonstrative pronomen (*den her / det her / de her*).',
                keyHintEn: '**et æble** is an *et*-word - pick the matching demonstrative.',
                lines: [
                    { speaker: 'Amira', text: '»Vil du have æblet?«' },
                    { speaker: 'Søn', text: '»Ja! ___ æble er godt!«' }
                ],
                promptDa: 'Vælg det rigtige demonstrative pronomen:',
                promptEn: 'Choose the right demonstrative:',
                options: ['Det her', 'Den her', 'De her', 'Dem her'],
                correct: 0,
                feedbackDa: 'Rigtigt! **et æble** → **Det her** æble!',
                feedbackEn: 'Correct! **et æble** (*et*-word) takes **Det her**.'
            },
            {
                contextDa: 'Ved morgenbordet (5/5) - modsætning med *men*:',
                contextEn: 'At the breakfast table (5/5) - contrast with *men*:',
                questionEn: 'Is he sad now?',
                keyHintDa: 'Han får ingen is ↔ han er alligevel glad → vælg **modsætningsordet**.',
                keyHintEn: 'He gets no ice cream ↔ yet he is happy → choose the **contrast connector**.',
                lines: [
                    { speaker: 'Far', text: '»Er han ked af det nu?«' },
                    { speaker: 'Amira', text: '»Nej, han får ingen is, ___ han er glad!«' }
                ],
                promptDa: 'Vælg det rigtige sammenhængsord:',
                promptEn: 'Choose the right connector:',
                options: ['men', 'først', 'ikke', 'hvor'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Han får ingen is, **men** han er glad!«',
                feedbackEn: 'Correct! **men** ("but") marks the contrast.'
            }
        ],
        personal: {
            promptDa: 'Skriv din egen A1-sætning om morgenmad (brug **vil have** og **men**):',
            promptEn: 'Write your own A1 sentence about breakfast (using **vil have** and **men**):',
            prefix: 'Til morgenmad vil jeg have ',
            middle: ', men ',
            suffix: '.',
            prefixEn: 'For breakfast I want ',
            middleEn: ', but ',
            suffixEn: '.',
            chips1: ['en kop kaffe', 'et rødt æble', 'brød med ost'],
            chips1En: {
                'en kop kaffe': 'a cup of coffee',
                'et rødt æble': 'a red apple',
                'brød med ost': 'bread with cheese'
            },
            chips2: ['jeg har ingen mælk', 'jeg skal på arbejde nu', 'min familie sover endnu'],
            chips2En: {
                'jeg har ingen mælk': 'I have no milk',
                'jeg skal på arbejde nu': 'I have to go to work now',
                'min familie sover endnu': 'my family is still sleeping'
            },
            hintEn: 'Word help: **vil have** (want), **men** (but), **ingen** (no).'
        }
    },

    // =========================================================================
    // 2. YUSUF - Fodboldtræning
    // =========================================================================
    {
        id: 'yusuf',
        sourceDel: 1,
        person: 'Yusuf',
        iconKey: 'users',
        introImage: 'assets/klods_hans_nutiden/yusuf_fodbold.jpg',
        titleDa: 'Fodboldtræning med brødrene',
        titleEn: 'Football practice with the brothers',
        transferWords: ['vil', 'også', 'griner', 'kan', 'godt'],
        storyIntroDa: 'Yusufs to store brødre spiller på et hold på en grøn bane. De har fine støvler og en ny bold, og de griner af Yusuf. Men Yusuf råber: »Jeg vil også med til træning! Jeg kan spille godt!«',
        storyIntroEn: 'Yusuf’s two older brothers play on a team on a green pitch. Notice the Part 1 words: **vil** (want), **også** (too), **griner** (laugh), **kan** (can), **godt** (well).',
        mirror: {
            fairyQuote: '»**Jeg vil også med!**« råber Klods-Hans. Brødrene **griner** af ham.',
            everydayTemplate: 'De har fine støvler og en ny ___.',
            promptDa: 'Skift eventyr-ordet (**hest**) ud med det rigtige hverdagsord til fodbold (*en*-ord):',
            promptEn: 'Swap the fairy-tale noun (**hest**) for the right football noun (*en*-word):',
            options: ['bold', 'ged', 'gård', 'krage'],
            correct: 0,
            feedbackDa: 'Rigtigt! »De har fine støvler og en ny **bold**.«',
            feedbackEn: 'Correct! **en bold** (a ball) fits Yusuf’s football practice.'
        },
        builder: {
            instructionDa: 'Byg Yusufs sætning til brødrene (alle ord står i teksten ovenfor):',
            instructionEn: 'Build Yusuf’s sentence to his brothers (all words are in the intro above):',
            meaningEn: 'I also want to come to practice, and I can play well!',
            chunks: [
                { text: 'Jeg', role: 'pro', slotLabelDa: '1. Hvem', slotLabelEn: '1. Who' },
                { text: 'vil også med', role: 'vrb', slotLabelDa: '2. Modal + også', slotLabelEn: '2. Modal + also' },
                { text: 'til træning,', role: 'adv', slotLabelDa: '3. Hvorhen', slotLabelEn: '3. Where to' },
                { text: 'og jeg kan spille godt!', role: 'konj', slotLabelDa: '4. Tilføjelse + evne', slotLabelEn: '4. Addition + ability' }
            ],
            shuffleOrder: [1, 3, 0, 2],
            feedbackDa: 'Flot! »Jeg vil også med til træning, og jeg kan spille godt!«',
            feedbackEn: 'Great! **vil også med** (want to come too), **kan spille godt** (can play well).'
        },
        dialogs: [
            {
                contextDa: 'På fodboldbanen (1/5) - Yusuf vil med:',
                contextEn: 'On the football pitch (1/5) - Yusuf wants to join:',
                questionEn: 'We are going to football practice now.',
                keyHintDa: 'Hvor står småordet **også**? Lige efter modalverbet *vil*.',
                keyHintEn: 'Which word means "too / also" right after *vil*?',
                lines: [
                    { speaker: 'Storebror', text: '»Vi går til fodboldtræning nu.«' },
                    { speaker: 'Yusuf', text: '»Jeg vil ___ med til træning!«' }
                ],
                promptDa: 'Vælg det rigtige adverbium:',
                promptEn: 'Choose the right adverb:',
                options: ['også', 'ingen', 'gammel', 'først'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Jeg vil **også** med til træning!«',
                feedbackEn: 'Correct! **også** ("too / also") stands right after **vil**.'
            },
            {
                contextDa: 'På fodboldbanen (2/5) - subjekt og objekt:',
                contextEn: 'On the football pitch (2/5) - subject and object:',
                questionEn: 'Why is Yusuf running after his brothers?',
                keyHintDa: 'Efter forholdsordet **af** bruger vi **objektform** (*han* → ?).',
                keyHintEn: 'After the preposition **af**, use the **object form** (*han* → ?).',
                lines: [
                    { speaker: 'Træner', text: '»Hvorfor råber Yusuf efter sine brødre?«' },
                    { speaker: 'Ven', text: '»Fordi brødrene griner af ___!«' }
                ],
                promptDa: 'Vælg objektformen:',
                promptEn: 'Choose the object pronoun:',
                options: ['ham', 'han', 'de', 'jeg'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Brødrene griner af **ham**!« (Objektform efter *af*.)',
                feedbackEn: 'Correct! **ham** is the object form after *af*.'
            },
            {
                contextDa: 'På fodboldbanen (3/5) - adverbium beskriver verbet:',
                contextEn: 'On the football pitch (3/5) - adverb describes the verb:',
                questionEn: 'Can you play football, Yusuf?',
                keyHintDa: 'Ordet beskriver verbet **spille** (hvordan han spiller) → husk **-t**!',
                keyHintEn: 'The word describes the verb **spille** (how he plays) → add **-t**!',
                lines: [
                    { speaker: 'Træner', text: '»Kan du spille fodbold, Yusuf?«' },
                    { speaker: 'Yusuf', text: '»Ja, jeg kan spille ___!«' }
                ],
                promptDa: 'Vælg den rigtige adverbiumsform:',
                promptEn: 'Choose the right adverb form:',
                options: ['godt', 'god', 'gode', 'bedre end'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Jeg kan spille **godt**!« (Ligesom *tale godt* og *synge godt* i Del 1.)',
                feedbackEn: 'Correct! **godt** (well) describes the verb *spille*.'
            },
            {
                contextDa: 'På fodboldbanen (4/5) - adjektiv i flertal:',
                contextEn: 'On the football pitch (4/5) - plural adjective:',
                questionEn: 'Are those your brothers’ boots?',
                keyHintDa: '**støvler** er i **flertal** - adjektivet får **-e** (*to ___ heste* → *to ___ støvler*).',
                keyHintEn: '**støvler** (boots) is **plural** - adjectives take **-e**.',
                lines: [
                    { speaker: 'Træner', text: '»Er det dine brødres støvler?«' },
                    { speaker: 'Yusuf', text: '»Ja, de har to ___ støvler!«' }
                ],
                promptDa: 'Vælg flertalsformen af *fin*:',
                promptEn: 'Choose the plural form of *fin*:',
                options: ['fine', 'fin', 'fint', 'finest'],
                correct: 0,
                feedbackDa: 'Rigtigt! »De har to **fine** støvler!« (Flertal = **-e**.)',
                feedbackEn: 'Correct! Plural nouns take **-e**: **fine støvler**.'
            },
            {
                contextDa: 'På fodboldbanen (5/5) - mængde (flere / flest):',
                contextEn: 'On the football pitch (5/5) - quantity (mange / flere / flest):',
                questionEn: 'Who scores the most goals on the team?',
                keyHintDa: 'Højeste antal af noget man kan tælle (*mål*): *mange → flere → ___*.',
                keyHintEn: 'Highest countable number: *mange → flere → ___*.',
                lines: [
                    { speaker: 'Storebror', text: '»Jeg scorer mange mål, og han scorer flere mål.«' },
                    { speaker: 'Yusuf', text: '»Men i dag scorer jeg ___ mål!«' }
                ],
                promptDa: 'Vælg den højeste grad af *mange*:',
                promptEn: 'Choose the superlative of *mange*:',
                options: ['flest', 'mest', 'mange', 'meget'],
                correct: 0,
                feedbackDa: 'Rigtigt! **mange – flere – flest** (når man kan tælle målene!).',
                feedbackEn: 'Correct! **mange – flere – flest** for countable nouns.'
            }
        ],
        personal: {
            promptDa: 'Skriv din egen A1-sætning om noget, du kan gøre godt (brug **kan** og **også**):',
            promptEn: 'Write your own A1 sentence about something you can do well (using **kan** and **også**):',
            prefix: 'Jeg kan ',
            middle: ' godt, og jeg vil også ',
            suffix: '.',
            prefixEn: 'I can ',
            middleEn: ' well, and I also want to ',
            suffixEn: '.',
            chips1: ['spille fodbold', 'lave mad', 'synge'],
            chips1En: {
                'spille fodbold': 'play football',
                'lave mad': 'cook',
                'synge': 'sing'
            },
            chips2: ['lære mere dansk', 'spille på et hold', 'tale med mine venner'],
            chips2En: {
                'lære mere dansk': 'learn more Danish',
                'spille på et hold': 'play on a team',
                'tale med mine venner': 'talk with my friends'
            },
            hintEn: 'Word help: **kan** (can), **godt** (well), **vil også** (also want to).'
        }
    },

    // =========================================================================
    // 3. SARA - På vej til arbejde
    // =========================================================================
    {
        id: 'sara',
        sourceDel: 1,
        person: 'Sara',
        iconKey: 'train',
        introImage: 'assets/klods_hans_nutiden/sara_cykel.jpg',
        titleDa: 'På vej til arbejde',
        titleEn: 'On the way to work',
        transferWords: ['en dag', 'så', 'tager', 'den her', 'hopper op'],
        storyIntroDa: 'En dag står Sara ved et stoppested, men bussen kommer ikke. »Så tager jeg min gamle cykel!« siger Sara. Hun tager sin hjelm på, hopper op på cyklen og cykler til arbejde.',
        storyIntroEn: 'One day Sara waits at a bus stop, but the bus does not come. "Then I will take my old bicycle!" she says. Notice the Part 1 words: **en dag** (one day), **så** (so/then), **tager** (takes), **den her** (this), **hopper op** (hops on).',
        mirror: {
            fairyQuote: '»**Så tager jeg min ged!**« siger Klods-Hans. Han **hopper op på geden**.',
            everydayTemplate: '»Så tager jeg min gamle ___!« siger Sara.',
            promptDa: 'Skift eventyr-ordet (**ged**) ud med Saras hverdags-transport (*en*-ord):',
            promptEn: 'Swap the fairy-tale noun (**ged**) for Sara’s everyday transport (*en*-word):',
            options: ['cykel', 'hest', 'gård', 'søn'],
            correct: 0,
            feedbackDa: 'Rigtigt! »Så tager jeg min gamle **cykel**!« (Samme struktur som *Så tager jeg min ged!*).',
            feedbackEn: 'Correct! **en cykel** (a bicycle) replaces **en ged** (a goat).'
        },
        builder: {
            instructionDa: 'Byg Saras sætning med V2 efter »Så« (alle ord står i teksten ovenfor):',
            instructionEn: 'Build Sara’s sentence with V2 word order after »Så«:',
            meaningEn: 'The bus does not come, so Sara takes her old bicycle.',
            chunks: [
                { text: 'Bussen kommer ikke,', role: 'sub', slotLabelDa: '1. Problem', slotLabelEn: '1. Problem' },
                { text: 'så', role: 'konj', slotLabelDa: '2. Følge', slotLabelEn: '2. Result' },
                { text: 'tager Sara', role: 'vrb', slotLabelDa: '3. Verbum + hvem', slotLabelEn: '3. Verb + who' },
                { text: 'sin gamle cykel.', role: 'sub', slotLabelDa: '4. Hvad', slotLabelEn: '4. What' }
            ],
            shuffleOrder: [3, 0, 2, 1],
            feedbackDa: 'Flot! »Bussen kommer ikke, så tager Sara sin gamle cykel.«',
            feedbackEn: 'Great! **så** (so) shows the result, and **gamle** has **-e** after *sin*.'
        },
        dialogs: [
            {
                contextDa: 'Ved stoppestedet (1/5) - følge med *så*:',
                contextEn: 'At the bus stop (1/5) - result with *så*:',
                questionEn: 'Is the bus coming soon?',
                keyHintDa: 'Ingen bus → derfor cykler hun. Brug **følge-ordet** fra Klods-Hans (*___ tager jeg min ged!*).',
                keyHintEn: 'No bus → therefore she bikes. Use the **consequence connector** from Klods-Hans.',
                lines: [
                    { speaker: 'Nabo', text: '»Kommer bussen snart?«' },
                    { speaker: 'Sara', text: '»Nej, bussen kommer ikke. ___ tager jeg min cykel!«' }
                ],
                promptDa: 'Vælg det rigtige sammenhængsord:',
                promptEn: 'Choose the right connector:',
                options: ['Så', 'Men', 'Ikke', 'Hvornår'],
                correct: 0,
                feedbackDa: 'Rigtigt! »**Så** tager jeg min cykel!« - **Så** viser følgen og udløser V2 (*Så tager jeg*).',
                feedbackEn: 'Correct! **Så** ("Then / So") shows the consequence and triggers V2 (*Så tager jeg*).'
            },
            {
                contextDa: 'Ved stoppestedet (2/5) - demonstrativ (en cykel):',
                contextEn: 'At the bus stop (2/5) - demonstrative (en cykel):',
                questionEn: 'Is your old bicycle working?',
                keyHintDa: '**en cykel** er et *en*-ord - ligesom *___ ged kan bære mig!*',
                keyHintEn: '**en cykel** is an *en*-word - just like *___ ged kan bære mig!*',
                lines: [
                    { speaker: 'Nabo', text: '»Virker din gamle cykel?«' },
                    { speaker: 'Sara', text: '»Ja! ___ cykel kan bære mig til arbejde!«' }
                ],
                promptDa: 'Vælg det rigtige demonstrative pronomen:',
                promptEn: 'Choose the right demonstrative:',
                options: ['Den her', 'Det her', 'De her', 'Dem her'],
                correct: 0,
                feedbackDa: 'Rigtigt! **en cykel** → **Den her** cykel!',
                feedbackEn: 'Correct! **en cykel** (*en*-word) takes **Den her**.'
            },
            {
                contextDa: 'På vej til arbejde (3/5) - bestemt form ental:',
                contextEn: 'On the way to work (3/5) - definite singular:',
                questionEn: 'Where is Sara going?',
                keyHintDa: 'Først nævnes *en cykel*. Nu kender vi den → **bestemt form**.',
                keyHintEn: 'First mentioned as *en cykel*. Now it is known → **definite form**.',
                lines: [
                    { speaker: 'Kollega', text: '»Hvordan kommer Sara i dag?«' },
                    { speaker: 'Ven', text: '»Hun hopper op på ___ og cykler hurtigt!«' }
                ],
                promptDa: 'Vælg bestemt form af *en cykel*:',
                promptEn: 'Choose the definite form of *en cykel*:',
                options: ['cyklen', 'cykel', 'cyklet', 'cykler'],
                correct: 0,
                feedbackDa: 'Rigtigt! **en cykel → cyklen** (ligesom *en ged → geden*).',
                feedbackEn: 'Correct! **en cykel → cyklen** ("the bicycle").'
            },
            {
                contextDa: 'På arbejde (4/5) - tidsadverbium (En dag / Nu):',
                contextEn: 'At work (4/5) - time adverbial:',
                questionEn: 'When are you arriving at work?',
                keyHintDa: 'Sara er lige kommet ind ad døren - vælg **tidsadverbiet** for dette øjeblik.',
                keyHintEn: 'Sara just walked in the door - choose the **time adverb** for right now.',
                lines: [
                    { speaker: 'Kollega', text: '»Hej Sara! Er du på arbejde allerede?«' },
                    { speaker: 'Sara', text: '»Ja, ___ er jeg her!«' }
                ],
                promptDa: 'Vælg tidsadverbiet:',
                promptEn: 'Choose the time adverb:',
                options: ['nu', 'men', 'ingen', 'gammel'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Ja, **nu** er jeg her!« (Bemærk V2: *nu* + *er* + *jeg*.)',
                feedbackEn: 'Correct! **nu** ("now") is a time adverb and triggers V2 (*nu er jeg*).'
            },
            {
                contextDa: 'På arbejde (5/5) - replikken først (V2):',
                contextEn: 'At work (5/5) - quote first (V2):',
                questionEn: 'Which sentence has the right word order after a quote?',
                keyHintDa: 'Når replikken står først, kommer **verbet før navnet** (*»Her kommer jeg!« råber han*).',
                keyHintEn: 'When the quote comes first, the **verb comes before the name**.',
                lines: [
                    { speaker: 'Fortæller', text: 'Sara smiler med sin hjelm i hånden.' },
                    { speaker: 'Fortæller', text: '»Her kommer jeg!« ___.' }
                ],
                promptDa: 'Vælg den rigtige ordstilling efter replikken:',
                promptEn: 'Choose the right word order after the quote:',
                options: ['siger Sara', 'Sara siger', 'Sara at sige', 'sige Sara'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Her kommer jeg!« **siger Sara**. (Verbet på plads 2 efter replikken!)',
                feedbackEn: 'Correct! **siger Sara** - verb in position 2 after the quote.'
            }
        ],
        personal: {
            promptDa: 'Skriv din egen A1-sætning om transport (brug **kommer ikke** og **så tager jeg**):',
            promptEn: 'Write your own A1 sentence about transport (using **kommer ikke** and **så tager jeg**):',
            prefix: 'Hvis ',
            middle: ' kommer for sent, så tager jeg ',
            suffix: '.',
            prefixEn: 'If ',
            middleEn: ' is late, then I take ',
            suffixEn: '.',
            chips1: ['bussen', 'toget', 'min ven'],
            chips1En: {
                'bussen': 'the bus',
                'toget': 'the train',
                'min ven': 'my friend'
            },
            chips2: ['min cykel', 'metroen', 'mine ben og går'],
            chips2En: {
                'min cykel': 'my bicycle',
                'metroen': 'the metro',
                'mine ben og går': 'my legs and walk'
            },
            hintEn: 'Word help: **så tager jeg** (then I take), **min cykel** (my bicycle).'
        }
    }
];
