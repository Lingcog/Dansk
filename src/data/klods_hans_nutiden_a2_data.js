/**
 * klods_hans_nutiden_a2_data.js
 *
 * Dansk hoveddata + engelsk reference-støtte (EN) til "Fra eventyr til nutiden"
 * i H.C. Andersens "Klods-Hans" (A2 · Del 1, Del 2 og Del 3) — 9 naturlige hverdags-personer:
 * - Fra Del 1 (3): Amira, Yusuf, Sara
 * - Fra Del 2 (3): Peter, Lina, Omar
 * - Fra Del 3 (3): Ali, Mette, Fatima
 *
 * Fokus på A2-ordforråd og strukturer fra Klods-Hans A2:
 * datid, førnutid (har fundet / har glemt / har valgt), ledsætninger (som, hvis, mens, da, at, for),
 * samt nuancerede hverdagsord (alligevel, komplicerede, jo, stolt, anderledes, længere fremme).
 */

export const KLODS_HANS_NUTIDEN_A2_UI_DA = {
    tag: 'DA',
    badge: 'Fra eventyr til nutiden · A2 (Del 1–3) · 9 personer',
    title: 'Brug A2-ordene fra Klods-Hans i din hverdag',
    sub: 'Samme 9 hverdagssituationer — nu løftet til A2 med datid, førnutid, ledsætninger (hvis, mens, som, da, for) og nuancerede hverdagsord (alligevel, komplicerede, jo, anderledes) direkte fra Klods-Hans A2.',
    supportOn: 'Støtte: Til',
    daOnly: 'Kun dansk',
    backpackTitle: 'Din ord-rygsæk fra Klods-Hans (A2 · Del 1–3)',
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
    fromFairy: 'Fra eventyret (Klods-Hans · A2)',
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

export const KLODS_HANS_NUTIDEN_A2_UI_EN = {
    tag: 'EN',
    badge: 'From Fairy Tale to Today · A2 (Parts 1–3) · 9 people',
    title: 'Use the A2 words from Klods-Hans in everyday life',
    sub: 'The same 9 everyday situations — now at A2 level with past tense, present perfect, subordinate clauses (hvis, mens, som, da, for), and nuanced everyday words (alligevel, komplicerede, jo, anderledes) from Klods-Hans A2.',
    supportOn: 'Support: On',
    daOnly: 'Danish only',
    backpackTitle: 'Your word backpack from Klods-Hans (A2 · Parts 1–3)',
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
    fromFairy: 'From the fairy tale (Klods-Hans · A2)',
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

export const KLODS_HANS_NUTIDEN_A2_BACKPACK = [
    {
        key: 'verber',
        color: '#fca5a5',
        words: [
            { da: 'fortalte', en: 'told', trackId: 'amira' },
            { da: 'sprang / tog af sted', en: 'jumped / set off', trackId: 'sara' },
            { da: 'har fundet', en: 'have found', trackId: 'peter' },
            { da: 'vendte sig om', en: 'turned around', trackId: 'omar' },
            { da: 'har glemt', en: 'have forgotten', trackId: 'ali' },
            { da: 'har valgt', en: 'have chosen', trackId: 'fatima' }
        ]
    },
    {
        key: 'adjektiver',
        color: '#fcd34d',
        words: [
            { da: 'komplicerede', en: 'complicated', trackId: 'yusuf' },
            { da: 'stolt', en: 'proud', trackId: 'yusuf' },
            { da: 'egen', en: 'own', trackId: 'sara' },
            { da: 'fineste', en: 'finest', trackId: 'peter' },
            { da: 'varmt', en: 'warm / hot', trackId: 'ali' },
            { da: 'anderledes', en: 'different', trackId: 'fatima' }
        ]
    },
    {
        key: 'adverbier',
        color: '#7dd3fc',
        words: [
            { da: 'altid', en: 'always', trackId: 'yusuf' },
            { da: 'alligevel', en: 'anyway / still', trackId: 'amira' },
            { da: 'længere fremme', en: 'further ahead', trackId: 'lina' },
            { da: 'jo', en: 'you know / after all', trackId: 'peter' },
            { da: 'lige', en: 'just / right', trackId: 'mette' },
            { da: 'selvfølgelig', en: 'of course', trackId: 'mette' }
        ]
    },
    {
        key: 'sammenhaeng',
        color: '#c4b5fd',
        words: [
            { da: 'som', en: 'who / which', trackId: 'yusuf' },
            { da: 'hvis', en: 'if', trackId: 'amira' },
            { da: 'mens', en: 'while', trackId: 'amira' },
            { da: 'for', en: 'because / for', trackId: 'omar' },
            { da: 'at', en: 'that', trackId: 'ali' },
            { da: 'da', en: 'when (past)', trackId: 'fatima' }
        ]
    }
];

export const KLODS_HANS_NUTIDEN_A2_TRACKS = [
    // =========================================================================
    // DEL 1 — 1. AMIRA (Morgenmad & ugeplan med familien)
    // =========================================================================
    {
        id: 'amira',
        sourceDel: 1,
        person: 'Amira',
        iconKey: 'home',
        introImage: 'assets/klods_hans_nutiden/amira_morgenmad.jpg',
        titleDa: 'Morgenmad & ugeplan',
        titleEn: 'Breakfast & weekly planning',
        transferWords: ['fortalte', 'hvis', 'mens', 'alligevel', 'egen'],
        storyIntroDa: 'I morges sad Amira ved køkkenbordet med sin mand og deres søn. Mens de spiste morgenmad, fortalte manden, at han skulle arbejde sent. Hvis det regner i eftermiddag, henter Amira sønnen i bil, men ellers cykler de hjem alligevel.',
        storyIntroEn: 'This morning Amira and her family planned the day over breakfast. Notice the Part 1 A2 words: **fortalte** (told), **hvis** (if), **mens** (while), **alligevel** (anyway), **egen** (own).',
        everydayDialog: [
            { speaker: 'Amira', da: 'Hvis du henter vores søn klokken fire, så køber jeg ind på vej hjem.', en: 'If you pick up our son at four, then I will do the shopping on the way home.' },
            { speaker: 'Mand', da: 'Det passer mig fint. Jeg har jo et møde til halv fire, men jeg når det alligevel.', en: 'That suits me fine. I have a meeting until 3:30, you know, but I will make it anyway.' },
            { speaker: 'Amira', da: 'Skal vi lave noget nemt til aftensmad? Jeg er ret træt i dag.', en: 'Shall we make something easy for dinner? I am quite tired today.' },
            { speaker: 'Mand', da: 'Ja, bare pasta eller suppe. Min søster fortalte forresten, at hun kommer forbi på søndag.', en: 'Yes, just pasta or soup. By the way, my sister told me she is dropping by on Sunday.' },
            { speaker: 'Amira', da: 'Ej, hvor hyggeligt! Så bager jeg boller søndag morgen, mens I dækker bord.', en: 'Oh, how nice! Then I will bake buns Sunday morning while you set the table.' }
        ],
        mirror: {
            fairyQuote: 'En dag **fortalte** den gamle far dem, at kongens datter skulle finde en mand.',
            everydayTemplate: 'Mens de spiste morgenmad, fortalte manden om sin lange ___ på kontoret.',
            promptDa: 'Skift eventyr-indholdet ud med det rigtige hverdagsord (*en*-ord):',
            promptEn: 'Pick the right everyday noun (*en*-word) for Amira’s husband:',
            options: ['arbejdsdag', 'kongedatter', 'hest', 'gård'],
            correct: 0,
            feedbackDa: 'Rigtigt! »Manden fortalte om sin lange **arbejdsdag** på kontoret.«',
            feedbackEn: 'Correct! **arbejdsdag** (workday) replaces the fairy-tale news, while **fortalte** (told) stays the same.'
        },
        builder: {
            instructionDa: 'Byg en A2-sætning med ledsætning (alle ord står i teksten ovenfor):',
            instructionEn: 'Build an A2 sentence with a subordinate clause:',
            meaningEn: 'While they ate breakfast, the husband told that he had to work late.',
            chunks: [
                { text: 'Mens de spiste,', role: 'konj', slotLabelDa: '1. Tid (ledsætning)', slotLabelEn: '1. Time (clause)' },
                { text: 'fortalte manden,', role: 'vrb', slotLabelDa: '2. Verbum + hvem (V2)', slotLabelEn: '2. Verb + who (V2)' },
                { text: 'at han skulle', role: 'konj', slotLabelDa: '3. Indledning + modal', slotLabelEn: '3. Intro + modal' },
                { text: 'arbejde sent.', role: 'vrb', slotLabelDa: '4. Handling + tid', slotLabelEn: '4. Action + time' }
            ],
            shuffleOrder: [2, 0, 3, 1],
            feedbackDa: 'Flot! »Mens de spiste, fortalte manden, at han skulle arbejde sent.« (Bemærk V2 efter ledsætningen!)',
            feedbackEn: 'Great! **Mens** (while), **fortalte manden** (V2 after the fronted clause), **at** (that).'
        },
        dialogs: [
            {
                contextDa: 'Ved morgenbordet (1/5) — planlægge afhentning:',
                contextEn: 'At the breakfast table (1/5) — planning pickup:',
                questionEn: 'What do we do if I finish late today?',
                keyHintDa: 'Betingelse (*___ det regner / ___ du kommer sent*).',
                keyHintEn: 'Choose the condition word meaning **if**.',
                lines: [
                    { speaker: 'Mand', text: '»Jeg har et sent møde i eftermiddag.«' },
                    { speaker: 'Amira', text: '»Intet problem — ___ du bliver forsinket, henter jeg bare i børnehaven.«' }
                ],
                promptDa: 'Vælg betingelsesordet:',
                promptEn: 'Choose the conditional connector:',
                options: ['hvis', 'mens', 'altid', 'selvfølgelig'],
                correct: 0,
                feedbackDa: 'Rigtigt! »**Hvis** du bliver forsinket, henter jeg bare i børnehaven.«',
                feedbackEn: 'Correct! **hvis** = "if".'
            },
            {
                contextDa: 'Ved morgenbordet (2/5) — to ting samtidig:',
                contextEn: 'At the breakfast table (2/5) — two things at once:',
                questionEn: 'When did you pack the lunchboxes?',
                keyHintDa: 'To handlinger der sker **samtidig** → vælg *mens*.',
                keyHintEn: 'Two actions happening **at the same time** → choose *while*.',
                lines: [
                    { speaker: 'Mand', text: '»Hvornår nåede du at smøre madpakkerne?«' },
                    { speaker: 'Amira', text: '»Jeg lavede dem, ___ kaffen bryggede.«' }
                ],
                promptDa: 'Vælg bindeordet for samtidighed:',
                promptEn: 'Choose the connector for "while":',
                options: ['mens', 'hvis', 'alligevel', 'for'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Jeg lavede dem, **mens** kaffen bryggede.«',
                feedbackEn: 'Correct! **mens** = "while".'
            },
            {
                contextDa: 'Ved morgenbordet (3/5) — trods regnvejr:',
                contextEn: 'At the breakfast table (3/5) — despite the rain:',
                questionEn: 'Are you taking the bike even though it looks gray?',
                keyHintDa: 'Trods en forhindring gør hun det **alligevel**.',
                keyHintEn: 'Despite an obstacle, she does it **anyway**.',
                lines: [
                    { speaker: 'Mand', text: '»Det ser ud til regn — tager du cyklen?«' },
                    { speaker: 'Amira', text: '»Ja, jeg har regntøj med, så jeg cykler ___.«' }
                ],
                promptDa: 'Vælg det rigtige adverbium:',
                promptEn: 'Choose the right adverb:',
                options: ['alligevel', 'altid', 'foran', 'aldrig'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Jeg cykler **alligevel**.«',
                feedbackEn: 'Correct! **alligevel** = "anyway / still".'
            },
            {
                contextDa: 'Ved morgenbordet (4/5) — genfortælle i datid:',
                contextEn: 'At the breakfast table (4/5) — retelling in past tense:',
                questionEn: 'What did the teacher say yesterday?',
                keyHintDa: 'Datidsverbet for at **fortælle** fra Del 1.',
                keyHintEn: 'Past-tense verb for **told**.',
                lines: [
                    { speaker: 'Amira', text: '»Hvad sagde pædagogen i går?«' },
                    { speaker: 'Mand', text: '»Hun ___, at de skal på tur i skoven på fredag.«' }
                ],
                promptDa: 'Vælg datidsformen:',
                promptEn: 'Choose the past tense:',
                options: ['fortalte', 'fortæller', 'fortælle', 'fortalt'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Hun **fortalte**, at de skal på tur på fredag.«',
                feedbackEn: 'Correct! **fortalte** = "told".'
            },
            {
                contextDa: 'Ved døren (5/5) — sin egen madkasse:',
                contextEn: 'By the door (5/5) — his own lunchbox:',
                questionEn: 'Whose lunchbox is that on the table?',
                keyHintDa: 'Sønnen understreger, at det er hans **egen** madkasse.',
                keyHintEn: 'Word emphasizing **own** (*en*-word).',
                lines: [
                    { speaker: 'Amira', text: '»Hov, er det min eller din madkasse?«' },
                    { speaker: 'Søn', text: '»Det er min ___! Jeg har selv pakket den.«' }
                ],
                promptDa: 'Vælg det rigtige ord:',
                promptEn: 'Choose the right word:',
                options: ['egen', 'eget', 'egne', 'anderledes'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Det er min **egen**!« (*en madkasse* → **egen**).',
                feedbackEn: 'Correct! **min egen** = "my own".'
            }
        ],
        personal: {
            promptDa: 'Skriv din egen A2-sætning med **hvis** og **alligevel**:',
            promptEn: 'Write your own A2 sentence using **hvis** (if) and **alligevel** (anyway):',
            prefix: 'Hvis ',
            middle: ', gør jeg det alligevel, for ',
            suffix: '.',
            prefixEn: 'If ',
            middleEn: ', I do it anyway, because ',
            suffixEn: '.',
            chips1: ['det regner i morgen', 'jeg er lidt træt', 'det er koldt udenfor'],
            chips1En: { 'det regner i morgen': 'it rains tomorrow', 'jeg er lidt træt': 'I am a bit tired', 'det er koldt udenfor': 'it is cold outside' },
            chips2: ['jeg har brug for frisk luft', 'det gør mig i godt humør', 'jeg har lovet det'],
            chips2En: { 'jeg har brug for frisk luft': 'I need fresh air', 'det gør mig i godt humør': 'it puts me in a good mood', 'jeg har lovet det': 'I promised' },
            hintEn: 'Word help: **hvis** (if), **alligevel** (anyway), **for** (because).'
        }
    },

    // =========================================================================
    // DEL 1 — 2. YUSUF (Fodboldklub & holdtaktik)
    // =========================================================================
    {
        id: 'yusuf',
        sourceDel: 1,
        person: 'Yusuf',
        iconKey: 'users',
        introImage: 'assets/klods_hans_nutiden/yusuf_fodbold.jpg',
        titleDa: 'Fodboldklub & taktik',
        titleEn: 'Football club & tactics',
        transferWords: ['stolt', 'altid', 'komplicerede', 'som', 'trådte frem'],
        storyIntroDa: 'I lørdags spillede Yusufs hold en svær kamp mod et stærkt hold. Træneren forklarede nogle komplicerede regler før kampen, men Yusuf holdt hovedet koldt. Da hans lillebror trådte frem og scorede et mål, var Yusuf meget stolt af ham.',
        storyIntroEn: 'Last Saturday Yusuf’s team played a tough match. Notice the Part 1 A2 words: **stolt** (proud), **altid** (always), **komplicerede** (complicated), **som** (who/which), **trådte frem** (stepped forward).',
        everydayDialog: [
            { speaker: 'Holdkammerat', da: 'God træning i dag, Yusuf! Du var virkelig god til at dække op.', en: 'Good practice today, Yusuf! You were really good at defending.' },
            { speaker: 'Yusuf', da: 'Tak! Jeg er stadig ikke så hurtig som jer andre, men jeg øver mig hver uge.', en: 'Thanks! I am still not as fast as the rest of you, but I practice every week.' },
            { speaker: 'Holdkammerat', da: 'Træneren sagde jo også, at du er blevet meget bedre på det sidste.', en: 'The coach also said, you know, that you have improved a lot lately.' },
            { speaker: 'Yusuf', da: 'Det gør mig faktisk ret stolt. I starten syntes jeg, reglerne var lidt komplicerede.', en: 'That actually makes me quite proud. At first I thought the rules were a bit complicated.' },
            { speaker: 'Holdkammerat', da: 'Har du lyst til en kop kaffe i klubhuset, inden vi tager hjem?', en: 'Do you feel like a cup of coffee in the clubhouse before we head home?' },
            { speaker: 'Yusuf', da: 'Ja gerne! Jeg har tyve minutter, så jeg bliver lige lidt endnu.', en: 'Yes please! I have twenty minutes, so I will stay a little longer.' }
        ],
        mirror: {
            fairyQuote: '»Jeg kan tale om store og **komplicerede** ting!« sagde storebror **stolt**.',
            everydayTemplate: 'Træneren forklarede nogle komplicerede ___ før kampen.',
            promptDa: 'Skift eventyr-ordet (**ting**) ud med et præcist hverdagsord fra sport:',
            promptEn: 'Pick the right everyday sports noun (plural):',
            options: ['regler', 'konger', 'krager', 'slotte'],
            correct: 0,
            feedbackDa: 'Rigtigt! »Træneren forklarede nogle komplicerede **regler** før kampen.«',
            feedbackEn: 'Correct! **komplicerede regler** (complicated rules).'
        },
        builder: {
            instructionDa: 'Byg en A2-sætning med **som** (relativ ledsætning):',
            instructionEn: 'Build an A2 sentence with a **som** relative clause:',
            meaningEn: 'Yusuf has a teammate who always arrives on time.',
            chunks: [
                { text: 'Yusuf har', role: 'vrb', slotLabelDa: '1. Hvem + verbum', slotLabelEn: '1. Who + verb' },
                { text: 'en holdkammerat,', role: 'sub', slotLabelDa: '2. Hvem (objekt)', slotLabelEn: '2. Whom (object)' },
                { text: 'som altid', role: 'konj', slotLabelDa: '3. Uddybning + tid', slotLabelEn: '3. Relative + frequency' },
                { text: 'møder til tiden.', role: 'vrb', slotLabelDa: '4. Handling', slotLabelEn: '4. Action' }
            ],
            shuffleOrder: [2, 0, 3, 1],
            feedbackDa: 'Flot! »Yusuf har en holdkammerat, som altid møder til tiden.« (Husk: *altid* står før verbet i ledsætningen!)',
            feedbackEn: 'Great! **som altid møder** — notice **altid** comes before the verb inside the subordinate clause!'
        },
        dialogs: [
            {
                contextDa: 'I omklædningsrummet (1/5) — forstå taktikken:',
                contextEn: 'In the locker room (1/5) — understanding tactics:',
                questionEn: 'Did you understand the coach’s new plan?',
                keyHintDa: 'Planen var svær at forstå → vælg adjektivet for *indviklede / svære*.',
                keyHintEn: 'The tactics were hard to follow → choose **complicated**.',
                lines: [
                    { speaker: 'Holdkammerat', text: '»Forstod du trænerens nye taktik?«' },
                    { speaker: 'Yusuf', text: '»Ikke helt — nogle af øvelserne var lidt ___.«' }
                ],
                promptDa: 'Vælg det rigtige adjektiv:',
                promptEn: 'Choose the right adjective:',
                options: ['komplicerede', 'gamle', 'varme', 'døde'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Nogle af øvelserne var lidt **komplicerede**.«',
                feedbackEn: 'Correct! **komplicerede** = "complicated".'
            },
            {
                contextDa: 'Efter kampen (2/5) — tale om lillebror:',
                contextEn: 'After the match (2/5) — talking about his brother:',
                questionEn: 'Your little brother scored the winning goal!',
                keyHintDa: 'Hvilken følelse har Yusuf over sin brors præstation?',
                keyHintEn: 'Which adjective means **proud**?',
                lines: [
                    { speaker: 'Træner', text: '»Din lillebror spillede fantastisk i dag!«' },
                    { speaker: 'Yusuf', text: '»Ja, jeg er virkelig ___ af ham!«' }
                ],
                promptDa: 'Vælg det rigtige adjektiv:',
                promptEn: 'Choose the right adjective:',
                options: ['stolt', 'træt', 'kold', 'gammel'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Jeg er virkelig **stolt** af ham!«',
                feedbackEn: 'Correct! **stolt af** = "proud of".'
            },
            {
                contextDa: 'Efter kampen (3/5) — hvem møder altid op?:',
                contextEn: 'After the match (3/5) — who always shows up?:',
                questionEn: 'Does your brother train every week?',
                keyHintDa: '100 % af gangene → vælg tidsadverbiet **altid**.',
                keyHintEn: '100% of the time → choose **always**.',
                lines: [
                    { speaker: 'Træner', text: '»Træner din bror hver uge?«' },
                    { speaker: 'Yusuf', text: '»Ja, han kommer ___ i god tid, også når det regner.«' }
                ],
                promptDa: 'Vælg tidsadverbiet:',
                promptEn: 'Choose the time adverb:',
                options: ['altid', 'aldrig', 'pludselig', 'alligevel'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Han kommer **altid** i god tid.«',
                feedbackEn: 'Correct! **altid** = "always".'
            },
            {
                contextDa: 'På vej ud (4/5) — binde to oplysninger sammen med *som*:',
                contextEn: 'Heading out (4/5) — linking info with *som*:',
                questionEn: 'Who is that talking to the referee?',
                keyHintDa: 'Uddybning om en person (*en spiller, ___ ...*).',
                keyHintEn: 'Relative word meaning **who / that**.',
                lines: [
                    { speaker: 'Ven', text: '»Hvem er det, der taler med dommeren?«' },
                    { speaker: 'Yusuf', text: '»Det er vores anfører, ___ har spillet her i fem år.«' }
                ],
                promptDa: 'Vælg det rigtige bindeord:',
                promptEn: 'Choose the right relative word:',
                options: ['som', 'hvis', 'mens', 'men'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Det er vores anfører, **som** har spillet her i fem år.«',
                feedbackEn: 'Correct! **som** = "who".'
            },
            {
                contextDa: 'Hjemme efter kampen (5/5) — fortælle hvem der tog ansvar:',
                contextEn: 'At home after the match (5/5) — who stepped up:',
                questionEn: 'Who took the penalty kick?',
                keyHintDa: 'Udtrykket fra Del 1 for at gå frem og tage ansvar (*___ frem*).',
                keyHintEn: 'Past-tense phrase from Part 1 meaning **stepped forward**.',
                lines: [
                    { speaker: 'Far', text: '»Hvem turde tage straffesparket til sidst?«' },
                    { speaker: 'Yusuf', text: '»Min lillebror ___ frem og skød den lige ind!«' }
                ],
                promptDa: 'Vælg datidsverbet:',
                promptEn: 'Choose the past-tense verb:',
                options: ['trådte', 'træder', 'stammede', 'rystede'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Min lillebror **trådte** frem og skød den lige ind!«',
                feedbackEn: 'Correct! **trådte frem** = "stepped forward".'
            }
        ],
        personal: {
            promptDa: 'Skriv din egen A2-sætning med **som** og **stolt**:',
            promptEn: 'Write your own A2 sentence using **som** and **stolt**:',
            prefix: 'Jeg er stolt af ',
            middle: ', som altid ',
            suffix: '.',
            prefixEn: 'I am proud of ',
            middleEn: ', who always ',
            suffixEn: '.',
            chips1: ['min familie', 'min gode ven', 'mit hold'],
            chips1En: { 'min familie': 'my family', 'min gode ven': 'my good friend', 'mit hold': 'my team' },
            chips2: ['hjælper andre', 'arbejder hårdt', 'holder humøret højt'],
            chips2En: { 'hjælper andre': 'helps others', 'arbejder hårdt': 'works hard', 'holder humøret højt': 'keeps spirits high' },
            hintEn: 'Word help: **stolt af** (proud of), **som altid** (who always).'
        }
    },

    // =========================================================================
    // DEL 1 — 3. SARA (Pendling & aflyst tog)
    // =========================================================================
    {
        id: 'sara',
        sourceDel: 1,
        person: 'Sara',
        iconKey: 'train',
        introImage: 'assets/klods_hans_nutiden/sara_cykel.jpg',
        titleDa: 'Aflyst bus på vej til arbejde',
        titleEn: 'Cancelled bus on the way to work',
        transferWords: ['af sted', 'sprang', 'egen', 'alligevel', 'bære'],
        storyIntroDa: 'I morges skulle Sara til et vigtigt møde på kontoret, men hendes bus blev aflyst. Hun sprang hurtigt op på sin egen cykel og kørte af sted i modvind. Selv om hun fik sved på panden, nåede hun frem til tiden alligevel.',
        storyIntroEn: 'This morning Sara’s bus was cancelled before an important meeting. Notice the Part 1 A2 words: **af sted** (off), **sprang** (jumped), **egen** (own), **alligevel** (anyway), **bære** (carry).',
        everydayDialog: [
            { speaker: 'Sara', da: 'Undskyld, at jeg kommer fem minutter for sent!', en: 'Sorry that I am five minutes late!' },
            { speaker: 'Kollega', da: 'Det er helt i orden, vi er lige startet. Var der problemer med bussen?', en: 'That is completely fine, we just started. Were there problems with the bus?' },
            { speaker: 'Sara', da: 'Ja, den blev aflyst, mens jeg stod ved stoppestedet.', en: 'Yes, it was cancelled while I was standing at the stop.' },
            { speaker: 'Kollega', da: 'Øv, hvordan kom du så herind så hurtigt?', en: 'Ugh, how did you get in here so quickly then?' },
            { speaker: 'Sara', da: 'Jeg gik bare hjem og tog min egen cykel — så nåede jeg mødet alligevel.', en: 'I just went home and took my own bike — so I made the meeting anyway.' },
            { speaker: 'Kollega', da: 'Godt klaret! Sæt dig bare, så gennemgår vi planen sammen.', en: 'Well done! Just have a seat, and we will go through the plan together.' }
        ],
        mirror: {
            fairyQuote: 'Han **sprang** op på geden og red **af sted** ud ad vejen.',
            everydayTemplate: 'Sara sprang op på sin egen ___ og kørte af sted mod kontoret.',
            promptDa: 'Skift eventyr-ordet (**geden**) ud med Saras hverdags-transport (*en*-ord):',
            promptEn: 'Swap the fairy-tale word (**geden**) for Sara’s everyday transport:',
            options: ['cykel', 'hest', 'krage', 'trone'],
            correct: 0,
            feedbackDa: 'Rigtigt! »Sara sprang op på sin egen **cykel** og kørte af sted.«',
            feedbackEn: 'Correct! **cykel** (bicycle) replaces **ged** (goat).'
        },
        builder: {
            instructionDa: 'Byg en A2-sætning om Saras morgen i datid:',
            instructionEn: 'Build an A2 past-tense sentence about Sara’s morning:',
            meaningEn: 'She jumped onto her own bike and rode off.',
            chunks: [
                { text: 'Hun sprang hurtigt', role: 'vrb', slotLabelDa: '1. Hvem + handling', slotLabelEn: '1. Who + action' },
                { text: 'op på sin egen cykel', role: 'adv', slotLabelDa: '2. Hvorhen', slotLabelEn: '2. Where onto' },
                { text: 'og kørte af sted', role: 'konj', slotLabelDa: '3. Næste handling', slotLabelEn: '3. Next action' },
                { text: 'mod kontoret.', role: 'adv', slotLabelDa: '4. Retning', slotLabelEn: '4. Direction' }
            ],
            shuffleOrder: [2, 0, 3, 1],
            feedbackDa: 'Flot! »Hun sprang hurtigt op på sin egen cykel og kørte af sted mod kontoret.«',
            feedbackEn: 'Great! **sprang** (jumped), **egen** (own), **af sted** (off).'
        },
        dialogs: [
            {
                contextDa: 'På kontoret (1/5) — forklare hvorfor hun har cykelhjelm i hånden:',
                contextEn: 'At the office (1/5) — explaining the bike helmet:',
                questionEn: 'Did you bike in this wind?',
                keyHintDa: 'Udtrykket for at tage hurtigt **af sted** hjemmefra.',
                keyHintEn: 'Phrase meaning **set off / head out**.',
                lines: [
                    { speaker: 'Kollega', text: '»Bussen var aflyst i morges, ikke?«' },
                    { speaker: 'Sara', text: '»Jo, så jeg tog bare ___ på cyklen i stedet.«' }
                ],
                promptDa: 'Vælg det faste retningsudtryk:',
                promptEn: 'Choose the fixed phrase:',
                options: ['af sted', 'inde', 'foran', 'bagved'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Jeg tog bare **af sted** på cyklen.«',
                feedbackEn: 'Correct! **tog af sted** = "headed off".'
            },
            {
                contextDa: 'På kontoret (2/5) — nåede du mødet?:',
                contextEn: 'At the office (2/5) — did you make the meeting?:',
                questionEn: 'Did you make it to the 9 o’clock meeting?',
                keyHintDa: 'Trods modvind nåede hun det **alligevel**.',
                keyHintEn: 'Despite the headwind she made it **anyway**.',
                lines: [
                    { speaker: 'Kollega', text: '»Nåede du mødet klokken ni trods modvinden?«' },
                    { speaker: 'Sara', text: '»Ja, jeg nåede det fem minutter før ___!«' }
                ],
                promptDa: 'Vælg adverbiet:',
                promptEn: 'Choose the adverb:',
                options: ['alligevel', 'aldrig', 'hvis', 'for'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Jeg nåede det fem minutter før **alligevel**!«',
                feedbackEn: 'Correct! **alligevel** = "anyway / still".'
            },
            {
                contextDa: 'Ved kaffemaskinen (3/5) — hurtig reaktion i datid:',
                contextEn: 'By the coffee machine (3/5) — quick reaction in past tense:',
                questionEn: 'What did you do when the bus didn’t show up?',
                keyHintDa: 'Datidsverbet for at **springe** op på cyklen.',
                keyHintEn: 'Past tense of *at springe* (jump).',
                lines: [
                    { speaker: 'Kollega', text: '»Hvad gjorde du, da du så skærmen ved stoppestedet?«' },
                    { speaker: 'Sara', text: '»Jeg ___ bare hjem efter min cykel.«' }
                ],
                promptDa: 'Vælg datidsformen:',
                promptEn: 'Choose the past tense:',
                options: ['sprang', 'springer', 'springe', 'sprunget'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Jeg **sprang** bare hjem efter min cykel.«',
                feedbackEn: 'Correct! **sprang** = "ran/jumped".'
            },
            {
                contextDa: 'Til frokost (4/5) — om en tung computertaske:',
                contextEn: 'At lunch (4/5) — about a heavy laptop bag:',
                questionEn: 'Could your bike basket hold the laptop?',
                keyHintDa: 'Efter datids-modalverbet *kunne* står verbet i infinitiv.',
                keyHintEn: 'After *kunne*, use the infinitive for **carry**.',
                lines: [
                    { speaker: 'Kollega', text: '»Var det ikke tungt med både computer og madpakke?«' },
                    { speaker: 'Sara', text: '»Nej, bagagebæreren kunne nemt ___ tasken.«' }
                ],
                promptDa: 'Vælg infinitivformen:',
                promptEn: 'Choose the infinitive:',
                options: ['bære', 'bærer', 'bar', 'båret'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Bagagebæreren kunne nemt **bære** tasken.«',
                feedbackEn: 'Correct! **kunne bære** = "could carry".'
            },
            {
                contextDa: 'Sidst på dagen (5/5) — egen cykel vs. lånecykel:',
                contextEn: 'End of the day (5/5) — own bike vs. rental:',
                questionEn: 'Is it nice to have your own bicycle?',
                keyHintDa: '*en cykel* → **egen** (ikke *eget*).',
                keyHintEn: 'Common gender (*en*-word) form of **own**.',
                lines: [
                    { speaker: 'Kollega', text: '»Det er da smart at have sin ___ cykel i byen.«' },
                    { speaker: 'Sara', text: '»Ja, så er man ikke afhængig af bussen.«' }
                ],
                promptDa: 'Vælg den rigtige form:',
                promptEn: 'Choose the right form:',
                options: ['egen', 'eget', 'egne', 'første'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Sin **egen** cykel.«',
                feedbackEn: 'Correct! **sin egen cykel** = "one’s own bicycle".'
            }
        ],
        personal: {
            promptDa: 'Skriv din egen A2-sætning om en uventet morgen (brug **da** og **alligevel**):',
            promptEn: 'Write your own A2 sentence about an unexpected morning (using **da** and **alligevel**):',
            prefix: 'Da ',
            middle: ', nåede jeg det alligevel, for ',
            suffix: '.',
            prefixEn: 'When ',
            middleEn: ', I still made it anyway, because ',
            suffixEn: '.',
            chips1: ['bussen blev aflyst', 'jeg sov over mig', 'det begyndte at sne'],
            chips1En: { 'bussen blev aflyst': 'the bus was cancelled', 'jeg sov over mig': 'I overslept', 'det begyndte at sne': 'it started snowing' },
            chips2: ['jeg tog min cykel', 'min nabo gav mig et lift', 'jeg tog af sted med det samme'],
            chips2En: { 'jeg tog min cykel': 'I took my bike', 'min nabo gav mig et lift': 'my neighbor gave me a ride', 'jeg tog af sted med det samme': 'I left right away' },
            hintEn: 'Word help: **da** (when, past), **alligevel** (anyway), **for** (because).'
        }
    },

    // =========================================================================
    // DEL 2 — 4. PETER (Loppemarked & genbrugsfund)
    // =========================================================================
    {
        id: 'peter',
        sourceDel: 2,
        person: 'Peter',
        iconKey: 'bag',
        introImage: 'assets/klods_hans_nutiden/peter_loppemarked.jpg',
        titleDa: 'Genbrugsfund på loppemarked',
        titleEn: 'Second-hand finds at the flea market',
        transferWords: ['har fundet', 'viste', 'fineste', 'jo', 'for'],
        storyIntroDa: 'I søndags gik Peter på loppemarked og fandt den fineste gamle messinglampe. Da han kom hjem, viste han lampen til sin veninde og sagde: »Se, hvad jeg har fundet!« Hun blev begejstret, for den passede jo perfekt til stuen.',
        storyIntroEn: 'Last Sunday Peter found a vintage brass lamp at a flea market. Notice the Part 2 A2 words: **har fundet** (have found), **viste** (showed), **fineste** (finest), **jo** (you know/after all), **for** (because).',
        everydayDialog: [
            { speaker: 'Peter', da: 'Hej! Virker den her lampe stadig, eller skal ledningen skiftes?', en: 'Hi! Does this lamp still work, or does the cord need replacing?' },
            { speaker: 'Sælger', da: 'Den virker helt fint — jeg testede den jo lige i morges.', en: 'It works completely fine — I just tested it this morning, you know.' },
            { speaker: 'Peter', da: 'Hvad skal du have for den, hvis jeg også tager de to kopper?', en: 'What do you want for it if I also take those two cups?' },
            { speaker: 'Sælger', da: 'Lad os sige 150 kroner i alt, for det er jo søndag.', en: 'Let’s say 150 kroner in total, because it is Sunday after all.' },
            { speaker: 'Peter', da: 'Det er en aftale! Tager du MobilePay, eller skal det være kontant?', en: 'Deal! Do you take MobilePay, or should it be cash?' },
            { speaker: 'Sælger', da: 'MobilePay er helt fint — nummeret står bare her på skiltet.', en: 'MobilePay is totally fine — the number is just right here on the sign.' }
        ],
        mirror: {
            fairyQuote: '»Se, hvad jeg **har fundet** på landevejen!« Og så **viste** han dem en død krage.',
            everydayTemplate: 'Peter viste stolt den gamle ___ frem, som han havde fundet på loppemarkedet.',
            promptDa: 'Skift eventyr-fundet (**krage**) ud med Peters genbrugsfund (*en*-ord):',
            promptEn: 'Swap the fairy-tale find (**krage**) for Peter’s flea-market find:',
            options: ['lampe', 'træsko', 'ged', 'grøft'],
            correct: 0,
            feedbackDa: 'Rigtigt! »Peter viste stolt den gamle **lampe** frem.«',
            feedbackEn: 'Correct! **lampe** (lamp) replaces **krage**, while **har fundet** and **viste** stay the same.'
        },
        builder: {
            instructionDa: 'Byg en A2-sætning om Peters fund (alle ord står i teksten ovenfor):',
            instructionEn: 'Build an A2 sentence about Peter’s find:',
            meaningEn: 'When he came home, he showed the lamp to his friend.',
            chunks: [
                { text: 'Da han kom hjem,', role: 'konj', slotLabelDa: '1. Tid (ledsætning)', slotLabelEn: '1. Time (clause)' },
                { text: 'viste han', role: 'vrb', slotLabelDa: '2. Verbum + hvem (V2)', slotLabelEn: '2. Verb + who (V2)' },
                { text: 'den gamle lampe', role: 'sub', slotLabelDa: '3. Hvad', slotLabelEn: '3. What' },
                { text: 'til sin veninde.', role: 'adv', slotLabelDa: '4. Modtager', slotLabelEn: '4. Receiver' }
            ],
            shuffleOrder: [2, 0, 3, 1],
            feedbackDa: 'Flot! »Da han kom hjem, viste han den gamle lampe til sin veninde.«',
            feedbackEn: 'Great! **Da han kom hjem** (when he came home), **viste han** (V2).'
        },
        dialogs: [
            {
                contextDa: 'Hjemme i stuen (1/5) — vise sit fund frem:',
                contextEn: 'At home (1/5) — showing his find:',
                questionEn: 'What is in that bag?',
                keyHintDa: 'Førnutid af *at finde* (*Se, hvad jeg ___!*).',
                keyHintEn: 'Present perfect of *at finde* ("have found").',
                lines: [
                    { speaker: 'Veninde', text: '»Hvad har du i posen?«' },
                    { speaker: 'Peter', text: '»Se, hvad jeg ___ på loppemarkedet i dag!«' }
                ],
                promptDa: 'Vælg førnutidsformen:',
                promptEn: 'Choose the present perfect:',
                options: ['har fundet', 'finder', 'finde', 'fundet'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Se, hvad jeg **har fundet**!«',
                feedbackEn: 'Correct! **har fundet** = "have found".'
            },
            {
                contextDa: 'Hjemme i stuen (2/5) — dansk samtale-småord *jo*:',
                contextEn: 'At home (2/5) — Danish discourse particle *jo*:',
                questionEn: 'Did it cost a lot?',
                keyHintDa: 'Peter minder om noget de begge godt ved → småordet **jo**.',
                keyHintEn: 'Particle signaling shared knowledge ("you know / after all").',
                lines: [
                    { speaker: 'Veninde', text: '»Var den ikke dyr?«' },
                    { speaker: 'Peter', text: '»Nej, på loppemarked er tingene ___ tit billige.«' }
                ],
                promptDa: 'Vælg samtale-småordet:',
                promptEn: 'Choose the discourse particle:',
                options: ['jo', 'ikke', 'hvis', 'foran'],
                correct: 0,
                feedbackDa: 'Rigtigt! »På loppemarked er tingene **jo** tit billige.«',
                feedbackEn: 'Correct! **jo** signals something the listener already knows.'
            },
            {
                contextDa: 'Hjemme i stuen (3/5) — superlativ *fineste*:',
                contextEn: 'At home (3/5) — superlative *fineste*:',
                questionEn: 'Where should we put the lamp?',
                keyHintDa: 'Højeste grad af *fin* i bestemt form (*den ___ slags / plads*).',
                keyHintEn: 'Superlative definite form of *fin* ("finest").',
                lines: [
                    { speaker: 'Veninde', text: '»Den har virkelig den ___ farve!«' },
                    { speaker: 'Peter', text: '»Ja, lad os stille den ved reolen.«' }
                ],
                promptDa: 'Vælg superlativformen:',
                promptEn: 'Choose the superlative:',
                options: ['fineste', 'fin', 'fint', 'finere'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Den **fineste** farve!«',
                feedbackEn: 'Correct! **den fineste** = "the finest".'
            },
            {
                contextDa: 'Hjemme i stuen (4/5) — begrundelse med *for*:',
                contextEn: 'At home (4/5) — giving a reason with *for*:',
                questionEn: 'Why did you also buy two ceramic cups?',
                keyHintDa: 'Peter giver årsagen → vælg bindeordet **for**.',
                keyHintEn: 'Choose the connector introducing a reason.',
                lines: [
                    { speaker: 'Veninde', text: '»Hvorfor købte du også to kopper?«' },
                    { speaker: 'Peter', text: '»Jeg købte dem, ___ vi manglede kaffekopper til gæster.«' }
                ],
                promptDa: 'Vælg årsags-bindeordet:',
                promptEn: 'Choose the reason connector:',
                options: ['for', 'men', 'hvis', 'mens'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Jeg købte dem, **for** vi manglede kaffekopper.«',
                feedbackEn: 'Correct! **for** = "because / for".'
            },
            {
                contextDa: 'Dagen efter (5/5) — genfortælle i datid:',
                contextEn: 'The next day (5/5) — retelling in past tense:',
                questionEn: 'Did your sister like the lamp?',
                keyHintDa: 'Datidsform af *at vise* (*Jeg ___ hende billedet*).',
                keyHintEn: 'Past tense of *at vise* (showed).',
                lines: [
                    { speaker: 'Kollega', text: '»Så din søster dit loppemarkedsfund?«' },
                    { speaker: 'Peter', text: '»Ja, jeg ___ hende et billede i aftes, og hun elskede den!«' }
                ],
                promptDa: 'Vælg datidsformen:',
                promptEn: 'Choose the past tense:',
                options: ['viste', 'viser', 'vise', 'vist'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Jeg **viste** hende et billede i aftes.«',
                feedbackEn: 'Correct! **viste** = "showed".'
            }
        ],
        personal: {
            promptDa: 'Skriv din egen A2-sætning med **har fundet** og **for**:',
            promptEn: 'Write your own A2 sentence using **har fundet** and **for**:',
            prefix: 'Jeg er glad, fordi jeg har fundet ',
            middle: ', for ',
            suffix: '.',
            prefixEn: 'I am happy because I have found ',
            middleEn: ', because ',
            suffixEn: '.',
            chips1: ['en god genbrugsbutik', 'en fin lampe', 'en dejlig bog'],
            chips1En: { 'en god genbrugsbutik': 'a good thrift shop', 'en fin lampe': 'a nice lamp', 'en dejlig bog': 'a lovely book' },
            chips2: ['den var billig og flot', 'jeg manglede den i stuen', 'jeg elsker genbrug'],
            chips2En: { 'den var billig og flot': 'it was cheap and nice', 'jeg manglede den i stuen': 'I needed it in the living room', 'jeg elsker genbrug': 'I love second-hand' },
            hintEn: 'Word help: **har fundet** (have found), **genbrug** (second-hand).'
        }
    },

    // =========================================================================
    // DEL 2 — 5. LINA (Travl eftermiddag i supermarkedet)
    // =========================================================================
    {
        id: 'lina',
        sourceDel: 2,
        person: 'Lina',
        iconKey: 'bag',
        introImage: 'assets/klods_hans_nutiden/lina_supermarked.jpg',
        titleDa: 'Travl eftermiddag i supermarkedet',
        titleEn: 'Busy afternoon at the supermarket',
        transferWords: ['tænkte', 'fyldte', 'længere fremme', 'spurgte', 'videre'],
        storyIntroDa: 'I går eftermiddags var der travlt i supermarkedet, da Lina handlede ind. Hun fyldte kurven med grøntsager og brød, mens hun tænkte på ugens madplan. Lidt længere fremme ved kassen spurgte en venlig mand, om hun ville foran ham, fordi hun kun havde få varer.',
        storyIntroEn: 'Yesterday afternoon the supermarket was busy when Lina went shopping. Notice the Part 2 A2 words: **tænkte** (thought), **fyldte** (filled), **længere fremme** (further ahead), **spurgte** (asked), **videre** (on).',
        everydayDialog: [
            { speaker: 'Lina', da: 'Undskyld, I har jo ikke flere af de små mælk her — er de udsolgt?', en: 'Excuse me, you don’t have any more of the small milks here — are they sold out?' },
            { speaker: 'Ansat', da: 'Lad mig lige kigge. Der står nogle flere lidt længere fremme på nederste hylde.', en: 'Let me just look. There are some more a bit further ahead on the bottom shelf.' },
            { speaker: 'Lina', da: 'Åh, dem havde jeg ikke set! Mange tak for hjælpen.', en: 'Oh, I hadn’t seen those! Thank you very much for the help.' },
            { speaker: 'Ansat', da: 'Det var så lidt. Hvis du skal til kassen, så åbner vi kasse to lige om lidt.', en: 'You’re welcome. If you are heading to checkout, we are opening register two in a moment.' },
            { speaker: 'Lina', da: 'Perfekt, for jeg har lidt travlt i dag. Hav en god eftermiddag!', en: 'Perfect, because I am in a bit of a hurry today. Have a nice afternoon!' }
        ],
        mirror: {
            fairyQuote: 'Og så **fyldte** han **lommen** med mudder fra grøften.',
            everydayTemplate: 'Lina fyldte sin ___ med friske grøntsager og brød.',
            promptDa: 'Skift eventyr-ordet (**lommen**) ud med Linas indkøbsord (*en*-ord):',
            promptEn: 'Swap the fairy-tale word (**lommen**) for Lina’s shopping word:',
            options: ['indkøbskurv', 'træsko', 'grøft', 'stald'],
            correct: 0,
            feedbackDa: 'Rigtigt! »Lina fyldte sin **indkøbskurv** med friske grøntsager og brød.«',
            feedbackEn: 'Correct! **indkøbskurv** (shopping basket) replaces **lomme**.'
        },
        builder: {
            instructionDa: 'Byg en A2-sætning i datid med **længere fremme**:',
            instructionEn: 'Build an A2 past-tense sentence with **længere fremme**:',
            meaningEn: 'A little further ahead a man asked if she wanted to go ahead.',
            chunks: [
                { text: 'Lidt længere fremme', role: 'adv', slotLabelDa: '1. Sted', slotLabelEn: '1. Place' },
                { text: 'spurgte en mand,', role: 'vrb', slotLabelDa: '2. Verbum + hvem (V2)', slotLabelEn: '2. Verb + who (V2)' },
                { text: 'om hun ville', role: 'konj', slotLabelDa: '3. Indirekte spørgsmål', slotLabelEn: '3. Indirect question' },
                { text: 'foran i køen.', role: 'adv', slotLabelDa: '4. Hvorhen', slotLabelEn: '4. Where to' }
            ],
            shuffleOrder: [2, 0, 3, 1],
            feedbackDa: 'Flot! »Lidt længere fremme spurgte en mand, om hun ville foran i køen.«',
            feedbackEn: 'Great! **Lidt længere fremme** (a little further ahead), **spurgte en mand** (V2).'
        },
        dialogs: [
            {
                contextDa: 'Ved kassen (1/5) — venlig gestus i køen:',
                contextEn: 'At the checkout (1/5) — kind gesture in line:',
                questionEn: 'You only have a few items — would you like to go ahead of me?',
                keyHintDa: 'Høfligt svar når nogen tilbyder en plads **foran** i køen.',
                keyHintEn: 'Polite gratitude when someone lets you go ahead.',
                lines: [
                    { speaker: 'Kunde', text: '»Du har jo kun tre ting — vil du ikke foran mig?«' },
                    { speaker: 'Lina', text: '»Tusind tak, hvor er det ___ af dig!«' }
                ],
                promptDa: 'Vælg det passende adjektiv:',
                promptEn: 'Choose the fitting adjective:',
                options: ['venligt', 'kompliceret', 'dødt', 'varmt'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Hvor er det **venligt** af dig!«',
                feedbackEn: 'Correct! **hvor er det venligt af dig** = "how kind of you".'
            },
            {
                contextDa: 'Hjemme efter indkøb (2/5) — genfortælle i datid:',
                contextEn: 'At home after shopping (2/5) — retelling in past tense:',
                questionEn: 'Did you buy everything on the list?',
                keyHintDa: 'Datid af *at fylde* (*Jeg ___ hele kurven*).',
                keyHintEn: 'Past tense of *at fylde* (filled).',
                lines: [
                    { speaker: 'Partner', text: '»Fik du købt ind til hele ugen?«' },
                    { speaker: 'Lina', text: '»Ja, jeg ___ hele indkøbskurven til randen!«' }
                ],
                promptDa: 'Vælg datidsformen:',
                promptEn: 'Choose the past tense:',
                options: ['fyldte', 'fylder', 'fylde', 'fyldt'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Jeg **fyldte** hele indkøbskurven.«',
                feedbackEn: 'Correct! **fyldte** = "filled".'
            },
            {
                contextDa: 'Hjemme (3/5) — genfortælle spørgsmål i datid:',
                contextEn: 'At home (3/5) — retelling a question in past tense:',
                questionEn: 'Why were you home so fast?',
                keyHintDa: 'Datidsform af *at spørge* (*spurgte*).',
                keyHintEn: 'Past tense of *at spørge* (asked).',
                lines: [
                    { speaker: 'Partner', text: '»Du kom hurtigt hjem — var der ingen kø?«' },
                    { speaker: 'Lina', text: '»Jo, men en sød mand ___ om jeg ville foran ham.«' }
                ],
                promptDa: 'Vælg datidsformen:',
                promptEn: 'Choose the past tense:',
                options: ['spurgte', 'spørger', 'spørge', 'spurgt'],
                correct: 0,
                feedbackDa: 'Rigtigt! »En sød mand **spurgte**, om jeg ville foran ham.«',
                feedbackEn: 'Correct! **spurgte** = "asked".'
            },
            {
                contextDa: 'I supermarkedet (4/5) — finde varer længere fremme:',
                contextEn: 'In the supermarket (4/5) — finding items further ahead:',
                questionEn: 'Where is the coffee section?',
                keyHintDa: 'Udtrykket fra Del 2 for **lidt længere nede ad gangen**.',
                keyHintEn: 'Phrase from Part 2 meaning **further ahead**.',
                lines: [
                    { speaker: 'Lina', text: '»Undskyld, hvor står kaffen?«' },
                    { speaker: 'Medarbejder', text: '»Lidt ___ på venstre hånd, lige ved teen.«' }
                ],
                promptDa: 'Vælg stedsudtrykket:',
                promptEn: 'Choose the location phrase:',
                options: ['længere fremme', 'alligevel', 'pludselig', 'altid'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Lidt **længere fremme** på venstre hånd.«',
                feedbackEn: 'Correct! **længere fremme** = "further ahead".'
            },
            {
                contextDa: 'Hjemme (5/5) — tænke på madplanen i datid:',
                contextEn: 'At home (5/5) — thinking about dinner in past tense:',
                questionEn: 'Why did you buy fresh basil?',
                keyHintDa: 'Datid af *at tænke* (*Jeg ___ på tomatsuppe*).',
                keyHintEn: 'Past tense of *at tænke* (thought).',
                lines: [
                    { speaker: 'Partner', text: '»Åh, du købte frisk basilikum?«' },
                    { speaker: 'Lina', text: '»Ja, jeg ___ på, at vi kunne lave tomatsuppe i aften.«' }
                ],
                promptDa: 'Vælg datidsformen:',
                promptEn: 'Choose the past tense:',
                options: ['tænkte', 'tænker', 'tænke', 'tænkt'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Jeg **tænkte** på, at vi kunne lave tomatsuppe.«',
                feedbackEn: 'Correct! **tænkte på** = "thought about".'
            }
        ],
        personal: {
            promptDa: 'Skriv din egen A2-sætning i datid med **tænkte på** og **mens**:',
            promptEn: 'Write your own A2 past-tense sentence with **tænkte på** and **mens**:',
            prefix: 'I går tænkte jeg på ',
            middle: ', mens jeg ',
            suffix: '.',
            prefixEn: 'Yesterday I thought about ',
            middleEn: ', while I ',
            suffixEn: '.',
            chips1: ['aftensmaden', 'min weekend', 'en gammel ven'],
            chips1En: { 'aftensmaden': 'dinner', 'min weekend': 'my weekend', 'en gammel ven': 'an old friend' },
            chips2: ['handlede ind', 'gik tur i parken', 'lavede kaffe'],
            chips2En: { 'handlede ind': 'was grocery shopping', 'gik tur i parken': 'walked in the park', 'lavede kaffe': 'made coffee' },
            hintEn: 'Word help: **tænkte på** (thought about), **mens** (while).'
        }
    },

    // =========================================================================
    // DEL 2 — 6. OMAR (Uventet gensyn i parken)
    // =========================================================================
    {
        id: 'omar',
        sourceDel: 2,
        person: 'Omar',
        iconKey: 'sun',
        introImage: 'assets/klods_hans_nutiden/omar_park.jpg',
        titleDa: 'Gensyn i parken',
        titleEn: 'Reunion in the park',
        transferWords: ['vendte sig om', 'lo', 'for', 'jo', 'videre'],
        storyIntroDa: 'I går eftermiddags gik Omar tur i parken med sin hund. Pludselig hørte han en kendt stemme bag sig, så han vendte sig om. Det var hans gamle studiekammerat Jonas, og de lo højt sammen, for de havde ikke set hinanden i to år.',
        storyIntroEn: 'Yesterday afternoon Omar bumped into an old classmate in the park. Notice the Part 2 A2 words: **vendte sig om** (turned around), **lo** (laughed), **for** (because), **jo** (you know), **videre** (on).',
        everydayDialog: [
            { speaker: 'Jonas', da: 'Ej, Omar! Hvor er det lang tid siden! Hvordan har du det?', en: 'Hey, Omar! Long time no see! How have you been?' },
            { speaker: 'Omar', da: 'Hej Jonas! Det går rigtig godt. Min søster fortalte, at du har fået nyt job?', en: 'Hi Jonas! Really well. My sister told me you got a new job?' },
            { speaker: 'Jonas', da: 'Ja, jeg startede i marts. Det er jo lidt anderledes end før, men jeg er meget glad for det.', en: 'Yes, I started in March. It is a bit different than before, you know, but I am very happy with it.' },
            { speaker: 'Omar', da: 'Hvor er det godt at høre! Bor du stadig i den samme lejlighed?', en: 'How great to hear! Do you still live in the same apartment?' },
            { speaker: 'Jonas', da: 'Nej, vi flyttede sidste måned, for vi ville gerne have lidt mere plads.', en: 'No, we moved last month, because we wanted a bit more space.' },
            { speaker: 'Omar', da: 'Har du lyst til at ses til en kop kaffe næste uge? Så skriver jeg bare til dig.', en: 'Do you feel like meeting for a cup of coffee next week? Then I will just text you.' }
        ],
        mirror: {
            fairyQuote: 'De **vendte sig om**, **lo** højt og red **videre** ad landevejen.',
            everydayTemplate: 'Omar vendte sig om og genkendte straks sin gamle ___ fra studiet.',
            promptDa: 'Skift eventyr-personen ud med det rigtige hverdagsord (*en*-ord):',
            promptEn: 'Pick the right everyday person noun (*en*-word):',
            options: ['studiekammerat', 'konge', 'prinsesse', 'bonde'],
            correct: 0,
            feedbackDa: 'Rigtigt! »Omar genkendte straks sin gamle **studiekammerat**.«',
            feedbackEn: 'Correct! **studiekammerat** (fellow student / classmate).'
        },
        builder: {
            instructionDa: 'Byg en A2-sætning i datid om gensynet (alle ord står i teksten ovenfor):',
            instructionEn: 'Build an A2 past-tense sentence about the reunion:',
            meaningEn: 'He heard a familiar voice, so he turned around.',
            chunks: [
                { text: 'Pludselig hørte han', role: 'adv', slotLabelDa: '1. Tid + verbum + hvem', slotLabelEn: '1. Time + verb + who' },
                { text: 'en kendt stemme,', role: 'sub', slotLabelDa: '2. Hvad', slotLabelEn: '2. What' },
                { text: 'så han', role: 'konj', slotLabelDa: '3. Følge + hvem', slotLabelEn: '3. Result + who' },
                { text: 'vendte sig om.', role: 'vrb', slotLabelDa: '4. Handling', slotLabelEn: '4. Action' }
            ],
            shuffleOrder: [2, 0, 3, 1],
            feedbackDa: 'Flot! »Pludselig hørte han en kendt stemme, så han vendte sig om.«',
            feedbackEn: 'Great! **Pludselig hørte han** (V2), **vendte sig om** (turned around).'
        },
        dialogs: [
            {
                contextDa: 'I parken (1/5) — fortælle hvad der skete:',
                contextEn: 'In the park (1/5) — describing what happened:',
                questionEn: 'How did you spot Jonas in the park?',
                keyHintDa: 'Datidsudtrykket fra Del 2 for at **vende sig om**.',
                keyHintEn: 'Past-tense phrase from Part 2 for **turned around**.',
                lines: [
                    { speaker: 'Kæreste', text: '»Hvordan fik du øje på Jonas i parken?«' },
                    { speaker: 'Omar', text: '»Han råbte mit navn, så jeg ___ mig om og så ham stå der!«' }
                ],
                promptDa: 'Vælg datidsformen:',
                promptEn: 'Choose the past tense:',
                options: ['vendte', 'vender', 'vende', 'vendt'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Jeg **vendte** mig om.«',
                feedbackEn: 'Correct! **vendte sig om** = "turned around".'
            },
            {
                contextDa: 'I parken (2/5) — grine sammen i datid:',
                contextEn: 'In the park (2/5) — laughing together in past tense:',
                questionEn: 'Did you talk about old times?',
                keyHintDa: 'Uregelmæssig datid af *at le* fra Del 1 & 2 (**lo**).',
                keyHintEn: 'Irregular past tense of *at le* ("laughed").',
                lines: [
                    { speaker: 'Kæreste', text: '»Snakkede I om studietiden?«' },
                    { speaker: 'Omar', text: '»Ja, vi ___ højt over alle de sjove minder!«' }
                ],
                promptDa: 'Vælg datidsformen:',
                promptEn: 'Choose the past tense:',
                options: ['lo', 'ler', 'le', 'leet'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Vi **lo** højt over alle de sjove minder!«',
                feedbackEn: 'Correct! **lo** = "laughed".'
            },
            {
                contextDa: 'I parken (3/5) — forklare med *for*:',
                contextEn: 'In the park (3/5) — explaining with *for*:',
                questionEn: 'Why did you stay so long at the café?',
                keyHintDa: 'Årsags-bindeordet fra Del 2 (**for**).',
                keyHintEn: 'Reason connector from Part 2.',
                lines: [
                    { speaker: 'Kæreste', text: '»I blev længe på caféen?«' },
                    { speaker: 'Omar', text: '»Ja, ___ vi havde så meget at indhente.«' }
                ],
                promptDa: 'Vælg årsags-bindeordet:',
                promptEn: 'Choose the reason connector:',
                options: ['for', 'hvis', 'mens', 'men'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Ja, **for** vi havde så meget at indhente.«',
                feedbackEn: 'Correct! **for** = "because / for".'
            },
            {
                contextDa: 'I parken (4/5) — gå videre sammen:',
                contextEn: 'In the park (4/5) — walking on together:',
                questionEn: 'Did Jonas walk with you and the dog?',
                keyHintDa: 'Retningsadverbiet for at fortsætte fremad (**videre**).',
                keyHintEn: 'Adverb meaning **on / further**.',
                lines: [
                    { speaker: 'Kæreste', text: '»Gik Jonas med dig og hunden?«' },
                    { speaker: 'Omar', text: '»Ja, vi gik ___ sammen helt ned til søen.«' }
                ],
                promptDa: 'Vælg adverbiet:',
                promptEn: 'Choose the adverb:',
                options: ['videre', 'foran', 'alligevel', 'altid'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Vi gik **videre** sammen helt ned til søen.«',
                feedbackEn: 'Correct! **gik videre** = "walked on".'
            },
            {
                contextDa: 'Hjemme (5/5) — fælles viden med *jo*:',
                contextEn: 'At home (5/5) — shared knowledge with *jo*:',
                questionEn: 'Should we invite Jonas over for dinner?',
                keyHintDa: 'Småordet **jo** minder om, at han bor tæt på.',
                keyHintEn: 'Discourse particle **jo** ("after all / you know").',
                lines: [
                    { speaker: 'Kæreste', text: '»Skal vi invitere Jonas på middag en dag?«' },
                    { speaker: 'Omar', text: '»God idé! Han bor ___ lige i nærheden nu.«' }
                ],
                promptDa: 'Vælg samtale-småordet:',
                promptEn: 'Choose the discourse particle:',
                options: ['jo', 'ikke', 'hvis', 'da'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Han bor **jo** lige i nærheden nu.«',
                feedbackEn: 'Correct! **jo** = "after all / you know".'
            }
        ],
        personal: {
            promptDa: 'Skriv din egen A2-sætning om et godt gensyn (brug **da** og **lo**):',
            promptEn: 'Write your own A2 sentence about a happy reunion (using **da** and **lo**):',
            prefix: 'Da jeg mødte ',
            middle: ', lo vi sammen, for ',
            suffix: '.',
            prefixEn: 'When I met ',
            middleEn: ', we laughed together, because ',
            suffixEn: '.',
            chips1: ['en gammel ven', 'min tidligere kollega', 'min søster'],
            chips1En: { 'en gammel ven': 'an old friend', 'min tidligere kollega': 'my former colleague', 'min søster': 'my sister' },
            chips2: ['vi huskede en sjov historie', 'det var så hyggeligt at ses igen', 'vi havde ikke set hinanden længe'],
            chips2En: { 'vi huskede en sjov historie': 'we remembered a funny story', 'det var så hyggeligt at ses igen': 'it was so nice to meet again', 'vi havde ikke set hinanden længe': 'we hadn’t seen each other in a long time' },
            hintEn: 'Word help: **da** (when, past), **lo** (laughed), **for** (because).'
        }
    },

    // =========================================================================
    // DEL 3 — 7. ALI (Efter den mundtlige prøve)
    // =========================================================================
    {
        id: 'ali',
        sourceDel: 3,
        person: 'Ali',
        iconKey: 'work',
        introImage: 'assets/klods_hans_nutiden/ali_proeve.jpg',
        titleDa: 'Efter den mundtlige prøve',
        titleEn: 'After the oral exam',
        transferWords: ['sad', 'svedte', 'har glemt', 'alt for', 'at'],
        storyIntroDa: 'I formiddags var Ali til mundtlig prøve på sprogskolen. Da han sad ved bordet, var lokalet alt for varmt, så han svedte lidt og troede et øjeblik, at han havde glemt alt. Men læreren smilede roligt, og da Ali begyndte at tale, gik det rigtig godt.',
        storyIntroEn: 'This morning Ali took his oral exam at language school. Notice the Part 3 A2 words: **sad** (sat), **svedte** (sweated), **har glemt** (have forgotten), **alt for** (way too), **at** (that).',
        everydayDialog: [
            { speaker: 'Ali', da: 'Tak for timen i dag! Må jeg lige spørge dig om noget?', en: 'Thanks for class today! May I just ask you something?' },
            { speaker: 'Lærer', da: 'Ja, selvfølgelig, Ali. Hvad tænker du på?', en: 'Yes, of course, Ali. What are you thinking about?' },
            { speaker: 'Ali', da: 'Jeg synes stadig, at de komplicerede ord er svære, når jeg er nervøs.', en: 'I still think that the complicated words are hard when I am nervous.' },
            { speaker: 'Lærer', da: 'Det er helt normalt! Hvis du glemmer et ord, så brug bare et enklere ord i stedet.', en: 'That is completely normal! If you forget a word, just use a simpler word instead.' },
            { speaker: 'Ali', da: 'Okay, det giver god mening. Jeg øver mig ti minutter hver aften, så det hjælper jo også.', en: 'Okay, that makes good sense. I practice ten minutes every evening, so that helps too.' },
            { speaker: 'Lærer', da: 'Ja, du er allerede blevet meget mere sikker — det skal nok gå rigtig godt!', en: 'Yes, you have already become much more confident — it will go really well!' }
        ],
        mirror: {
            fairyQuote: '»Jeg **har glemt**, hvad jeg vil sige... Det er **alt for varmt**!«',
            everydayTemplate: 'Ali var bange for at glemme ordene til sin mundtlige ___ på sprogskolen.',
            promptDa: 'Skift eventyr-situationen ud med det rigtige hverdagsord (*en*-ord):',
            promptEn: 'Pick the right everyday school noun (*en*-word):',
            options: ['prøve', 'trone', 'krage', 'ged'],
            correct: 0,
            feedbackDa: 'Rigtigt! »Til sin mundtlige **prøve** på sprogskolen.«',
            feedbackEn: 'Correct! **mundtlig prøve** (oral exam).'
        },
        builder: {
            instructionDa: 'Byg en A2-sætning om Alis oplevelse i datid:',
            instructionEn: 'Build an A2 past-tense sentence about Ali’s exam:',
            meaningEn: 'When he sat at the table, the room was way too hot.',
            chunks: [
                { text: 'Da han sad', role: 'konj', slotLabelDa: '1. Tid + hvem + verbum', slotLabelEn: '1. Time + who + verb' },
                { text: 'ved bordet,', role: 'adv', slotLabelDa: '2. Sted', slotLabelEn: '2. Place' },
                { text: 'var lokalet', role: 'vrb', slotLabelDa: '3. Verbum + hvad (V2)', slotLabelEn: '3. Verb + what (V2)' },
                { text: 'alt for varmt.', role: 'adj', slotLabelDa: '4. Tilstand', slotLabelEn: '4. State' }
            ],
            shuffleOrder: [2, 0, 3, 1],
            feedbackDa: 'Flot! »Da han sad ved bordet, var lokalet alt for varmt.«',
            feedbackEn: 'Great! **Da han sad** (when he sat), **var lokalet** (V2), **alt for varmt** (way too hot).'
        },
        dialogs: [
            {
                contextDa: 'Uden for lokalet (1/5) — lige efter prøven:',
                contextEn: 'Outside the room (1/5) — right after the exam:',
                questionEn: 'How did the exam go, Ali?',
                keyHintDa: 'Bindeordet **at** indleder, hvad Ali troede.',
                keyHintEn: 'Connector **at** ("that") introduces what Ali thought.',
                lines: [
                    { speaker: 'Klassekammerat', text: '»Hvordan gik det derinde, Ali?«' },
                    { speaker: 'Ali', text: '»Først troede jeg, ___ jeg ikke kunne huske noget — men det gik godt!«' }
                ],
                promptDa: 'Vælg det rigtige bindeord:',
                promptEn: 'Choose the right connector:',
                options: ['at', 'hvis', 'mens', 'alligevel'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Først troede jeg, **at** jeg ikke kunne huske noget.«',
                feedbackEn: 'Correct! **at** = "that".'
            },
            {
                contextDa: 'På gangen (2/5) — førnutid *har glemt*:',
                contextEn: 'In the hallway (2/5) — present perfect *har glemt*:',
                questionEn: 'Where is your notebook?',
                keyHintDa: 'Førnutid af *at glemme* (**har glemt**).',
                keyHintEn: 'Present perfect of *at glemme* ("have forgotten").',
                lines: [
                    { speaker: 'Klassekammerat', text: '»Hvor er din notesbog?«' },
                    { speaker: 'Ali', text: '»Åh nej, jeg ___ den inde på bordet! Jeg henter den lige.«' }
                ],
                promptDa: 'Vælg førnutidsformen:',
                promptEn: 'Choose the present perfect:',
                options: ['har glemt', 'glemmer', 'glemme', 'glemt'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Jeg **har glemt** den inde på bordet!«',
                feedbackEn: 'Correct! **har glemt** = "have forgotten".'
            },
            {
                contextDa: 'I kantinen (3/5) — fortælle om nervøsitet i datid:',
                contextEn: 'In the cafeteria (3/5) — talking about nerves in past tense:',
                questionEn: 'Were you nervous in the beginning?',
                keyHintDa: 'Datid af *at svede* (**svedte**).',
                keyHintEn: 'Past tense of *at svede* ("sweated").',
                lines: [
                    { speaker: 'Klassekammerat', text: '»Var du meget nervøs i starten?«' },
                    { speaker: 'Ali', text: '»Ja, jeg ___ helt i hænderne de første to minutter.«' }
                ],
                promptDa: 'Vælg datidsformen:',
                promptEn: 'Choose the past tense:',
                options: ['svedte', 'sveder', 'svede', 'svedt'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Jeg **svedte** helt i hænderne.«',
                feedbackEn: 'Correct! **svedte** = "sweated".'
            },
            {
                contextDa: 'I kantinen (4/5) — forstærkeren *alt for*:',
                contextEn: 'In the cafeteria (4/5) — intensifier *alt for*:',
                questionEn: 'Why did you open the window?',
                keyHintDa: 'Mere end bare varmt → **alt for** varmt.',
                keyHintEn: 'Stronger than just warm → **way too** hot.',
                lines: [
                    { speaker: 'Klassekammerat', text: '»Hvorfor åbnede læreren vinduet?«' },
                    { speaker: 'Ali', text: '»Fordi der var ___ varmt i lokalet.«' }
                ],
                promptDa: 'Vælg forstærkeren:',
                promptEn: 'Choose the intensifier:',
                options: ['alt for', 'aldrig', 'alligevel', 'igen'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Der var **alt for** varmt i lokalet.«',
                feedbackEn: 'Correct! **alt for** = "way too".'
            },
            {
                contextDa: 'I kantinen (5/5) — datid af *at sidde*:',
                contextEn: 'In the cafeteria (5/5) — past tense of *at sidde*:',
                questionEn: 'Where did you wait before your turn?',
                keyHintDa: 'Uregelmæssig datid af *at sidde* (**sad**).',
                keyHintEn: 'Irregular past tense of *at sidde* ("sat").',
                lines: [
                    { speaker: 'Klassekammerat', text: '»Hvor ventede du, før det blev din tur?«' },
                    { speaker: 'Ali', text: '»Jeg ___ på bænken ude på gangen og læste mine noter.«' }
                ],
                promptDa: 'Vælg datidsformen:',
                promptEn: 'Choose the past tense:',
                options: ['sad', 'sidder', 'sidde', 'siddet'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Jeg **sad** på bænken ude på gangen.«',
                feedbackEn: 'Correct! **sad** = "sat".'
            }
        ],
        personal: {
            promptDa: 'Skriv din egen A2-sætning om en prøve eller præsentation (brug **troede, at** og **men**):',
            promptEn: 'Write your own A2 sentence about an exam or presentation (using **troede, at** and **men**):',
            prefix: 'Før prøven troede jeg, at ',
            middle: ', men til sidst ',
            suffix: '.',
            prefixEn: 'Before the test I thought that ',
            middleEn: ', but in the end ',
            suffixEn: '.',
            chips1: ['jeg ville glemme alt', 'det ville blive alt for svært', 'jeg ikke kunne huske ordene'],
            chips1En: { 'jeg ville glemme alt': 'I would forget everything', 'det ville blive alt for svært': 'it would be way too hard', 'jeg ikke kunne huske ordene': 'I couldn’t remember the words' },
            chips2: ['gik det rigtig godt', 'blev jeg rolig og bestod', 'kunne jeg huske det hele'],
            chips2En: { 'gik det rigtig godt': 'it went really well', 'blev jeg rolig og bestod': 'I calmed down and passed', 'kunne jeg huske det hele': 'I could remember everything' },
            hintEn: 'Word help: **troede, at** (thought that), **bestod** (passed).'
        }
    },

    // =========================================================================
    // DEL 3 — 8. METTE (Middag & opskrifter med venner)
    // =========================================================================
    {
        id: 'mette',
        sourceDel: 3,
        person: 'Mette',
        iconKey: 'home',
        introImage: 'assets/klods_hans_nutiden/mette_mad.jpg',
        titleDa: 'Middag & opskrifter med venner',
        titleEn: 'Dinner & recipes with friends',
        transferWords: ['tænkte', 'selvfølgelig', 'lige', 'tøve', 'ville'],
        storyIntroDa: 'I fredags inviterede Mette to venner på middag. Hun tænkte på at lave en varm gryderet med friske grøntsager, og da hun spurgte, om de ville hjælpe i køkkenet, sagde de ja uden at tøve. De smagte lige på sovsen undervejs, og selvfølgelig blev maden en succes.',
        storyIntroEn: 'Last Friday Mette invited two friends over for dinner. Notice the Part 3 A2 words: **tænkte** (thought), **selvfølgelig** (of course), **lige** (just), **tøve** (hesitate), **ville** (wanted).',
        everydayDialog: [
            { speaker: 'Ven', da: 'Kan jeg hjælpe med noget her i køkkenet, Mette?', en: 'Can I help with anything here in the kitchen, Mette?' },
            { speaker: 'Mette', da: 'Ja tak! Vil du skære løgene, mens jeg varmer panden?', en: 'Yes please! Will you chop the onions while I heat the pan?' },
            { speaker: 'Ven', da: 'Selvfølgelig. Skal der meget chili i sovsen?', en: 'Of course. Should there be a lot of chili in the sauce?' },
            { speaker: 'Mette', da: 'Nej, bare lidt — jeg plejer ikke at spise stærk mad, men jeg kan godt lide lidt smag alligevel.', en: 'No, just a little — I don’t usually eat spicy food, but I like a bit of flavor anyway.' },
            { speaker: 'Ven', da: 'Det dufter allerede rigtig godt! Skal jeg sætte brødet ind på bordet?', en: 'It already smells really good! Shall I put the bread on the table?' },
            { speaker: 'Mette', da: 'Ja, gør bare det, for vi kan spise om fem minutter.', en: 'Yes, just do that, because we can eat in five minutes.' }
        ],
        mirror: {
            fairyQuote: '»Jeg **tænkte** på at stege den og lave god mad!«',
            everydayTemplate: 'Mette tænkte på at lave en varm ___ med friske grøntsager.',
            promptDa: 'Skift eventyr-retten ud med et almindeligt dansk madord (*en*-ord):',
            promptEn: 'Pick a common Danish dish (*en*-word):',
            options: ['gryderet', 'krage', 'træsko', 'grøft'],
            correct: 0,
            feedbackDa: 'Rigtigt! »Mette tænkte på at lave en varm **gryderet**.«',
            feedbackEn: 'Correct! **en gryderet** (a stew).'
        },
        builder: {
            instructionDa: 'Byg en A2-sætning med **uden at tøve**:',
            instructionEn: 'Build an A2 sentence with **uden at tøve** (without hesitating):',
            meaningEn: 'When she asked them, they said yes without hesitating.',
            chunks: [
                { text: 'Da hun spurgte dem,', role: 'konj', slotLabelDa: '1. Tid (ledsætning)', slotLabelEn: '1. Time (clause)' },
                { text: 'sagde de ja', role: 'vrb', slotLabelDa: '2. Verbum + hvem (V2)', slotLabelEn: '2. Verb + who (V2)' },
                { text: 'uden at tøve,', role: 'adv', slotLabelDa: '3. Hvordan', slotLabelEn: '3. How' },
                { text: 'for de elsker madlavning.', role: 'konj', slotLabelDa: '4. Grund', slotLabelEn: '4. Reason' }
            ],
            shuffleOrder: [2, 0, 3, 1],
            feedbackDa: 'Flot! »Da hun spurgte dem, sagde de ja uden at tøve, for de elsker madlavning.«',
            feedbackEn: 'Great! **Da hun spurgte** (when she asked), **sagde de** (V2), **uden at tøve** (without hesitating).'
        },
        dialogs: [
            {
                contextDa: 'I køkkenet (1/5) — det danske småord *lige*:',
                contextEn: 'In the kitchen (1/5) — the Danish word *lige*:',
                questionEn: 'Can you taste the sauce for a second?',
                keyHintDa: 'Blødgørende hverdagsord (*Kan du ___ smage?*).',
                keyHintEn: 'Softening everyday adverb meaning **just**.',
                lines: [
                    { speaker: 'Mette', text: '»Kan du ___ smage på sovsen, om den mangler peber?«' },
                    { speaker: 'Ven', text: '»Ja da! Mm, den smager helt perfekt!«' }
                ],
                promptDa: 'Vælg det blødgørende småord:',
                promptEn: 'Choose the softening adverb:',
                options: ['lige', 'aldrig', 'foran', 'død'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Kan du **lige** smage på sovsen?« (Meget naturligt hverdagsdansk!)',
                feedbackEn: 'Correct! **lige** makes requests sound warm and natural.'
            },
            {
                contextDa: 'I køkkenet (2/5) — svare uden at tøve:',
                contextEn: 'In the kitchen (2/5) — answering without hesitating:',
                questionEn: 'Did your friends want to help cook?',
                keyHintDa: 'Udtrykket fra Del 3: *uden at ___*.',
                keyHintEn: 'Verb from Part 3 meaning **hesitate**.',
                lines: [
                    { speaker: 'Søster', text: '»Ville dine venner hjælpe med at hakke grøntsager?«' },
                    { speaker: 'Mette', text: '»Ja, de sagde ja uden at ___!«' }
                ],
                promptDa: 'Vælg verbet i infinitiv:',
                promptEn: 'Choose the infinitive verb:',
                options: ['tøve', 'tøver', 'tøvede', 'tøvet'],
                correct: 0,
                feedbackDa: 'Rigtigt! »De sagde ja uden at **tøve**!«',
                feedbackEn: 'Correct! **uden at tøve** = "without hesitating".'
            },
            {
                contextDa: 'Ved bordet (3/5) — dele opskriften:',
                contextEn: 'At the table (3/5) — sharing the recipe:',
                questionEn: 'May I have the recipe for this stew?',
                keyHintDa: 'Varmt, selvfølgeligt ja (*Ja, ___!*).',
                keyHintEn: 'Adverb meaning **of course**.',
                lines: [
                    { speaker: 'Ven', text: '»Må jeg få opskriften på den her gryderet?«' },
                    { speaker: 'Mette', text: '»Ja, ___! Jeg sender den på SMS i morgen.«' }
                ],
                promptDa: 'Vælg det rigtige adverbium:',
                promptEn: 'Choose the right adverb:',
                options: ['selvfølgelig', 'alligevel', 'aldrig', 'bagved'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Ja, **selvfølgelig**!«',
                feedbackEn: 'Correct! **selvfølgelig** = "of course".'
            },
            {
                contextDa: 'Ved bordet (4/5) — høre om planen i datid:',
                contextEn: 'At the table (4/5) — asking about the plan in past tense:',
                questionEn: 'How did you think of this dish?',
                keyHintDa: 'Datid af *at tænke* (*Jeg ___ på at lave...*).',
                keyHintEn: 'Past tense of *at tænke* ("thought").',
                lines: [
                    { speaker: 'Ven', text: '»Hvordan fandt du på at lave den her ret?«' },
                    { speaker: 'Mette', text: '»Jeg ___ på, at det er så koldt udenfor, så varm mad er bedst.«' }
                ],
                promptDa: 'Vælg datidsformen:',
                promptEn: 'Choose the past tense:',
                options: ['tænkte', 'tænker', 'tænke', 'tænkt'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Jeg **tænkte** på, at varm mad er bedst.«',
                feedbackEn: 'Correct! **tænkte på** = "thought about".'
            },
            {
                contextDa: 'Efter middagen (5/5) — datid af *vil* (*ville*):',
                contextEn: 'After dinner (5/5) — past tense of *vil* (*ville*):',
                questionEn: 'Did anyone want dessert?',
                keyHintDa: 'Datid af modalverbet *vil* → **ville**.',
                keyHintEn: 'Past tense of *vil* ("wanted").',
                lines: [
                    { speaker: 'Søster', text: '»Spiste I også dessert?«' },
                    { speaker: 'Mette', text: '»Alle ___ have en kop te og et lille stykke kage.«' }
                ],
                promptDa: 'Vælg datidsformen af *vil*:',
                promptEn: 'Choose the past tense of *vil*:',
                options: ['ville', 'vil', 'skal', 'kan'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Alle **ville** have en kop te og kage.«',
                feedbackEn: 'Correct! **ville have** = "wanted to have".'
            }
        ],
        personal: {
            promptDa: 'Skriv din egen A2-sætning med **tænkte på** og **selvfølgelig**:',
            promptEn: 'Write your own A2 sentence using **tænkte på** and **selvfølgelig**:',
            prefix: 'Sidste weekend tænkte jeg på at ',
            middle: ', og selvfølgelig ',
            suffix: '.',
            prefixEn: 'Last weekend I thought about ',
            middleEn: ', and of course ',
            suffixEn: '.',
            chips1: ['invitere venner på middag', 'bage en kage', 'prøve en ny opskrift'],
            chips1En: { 'invitere venner på middag': 'inviting friends for dinner', 'bage en kage': 'baking a cake', 'prøve en ny opskrift': 'trying a new recipe' },
            chips2: ['blev det rigtig hyggeligt', 'smagte det fantastisk', 'hjalp alle til i køkkenet'],
            chips2En: { 'blev det rigtig hyggeligt': 'it turned out really cozy', 'smagte det fantastisk': 'it tasted fantastic', 'hjalp alle til i køkkenet': 'everyone helped in the kitchen' },
            hintEn: 'Word help: **tænkte på at** (thought about), **selvfølgelig** (of course).'
        }
    },

    // =========================================================================
    // DEL 3 — 9. FATIMA (Jobsamtale & nyt job)
    // =========================================================================
    {
        id: 'fatima',
        sourceDel: 3,
        person: 'Fatima',
        iconKey: 'work',
        introImage: 'assets/klods_hans_nutiden/fatima_job.jpg',
        titleDa: 'Jobsamtale & nyt kapitel',
        titleEn: 'Job interview & a new chapter',
        transferWords: ['hilste', 'anderledes', 'har valgt', 'da', 'virkelig'],
        storyIntroDa: 'I tirsdags var Fatima til jobsamtale på et plejehjem. Da hun kom ind på kontoret, hilste chefen varmt på hende og sagde, at hendes anderledes erfaring fra udlandet var en stor styrke. I dag ringede chefen og fortalte, at de har valgt Fatima til stillingen.',
        storyIntroEn: 'Last Tuesday Fatima had a job interview at a care home. Notice the Part 3 A2 words: **hilste** (greeted), **anderledes** (different), **har valgt** (have chosen), **da** (when, past), **virkelig** (really).',
        everydayDialog: [
            { speaker: 'Chef', da: 'Hvad var du særligt glad for på dit sidste arbejde, Fatima?', en: 'What did you especially enjoy at your last job, Fatima?' },
            { speaker: 'Fatima', da: 'Jeg var god til at bevare roen, når der var travlt, og jeg kunne godt lide kontakten med borgerne.', en: 'I was good at staying calm when it was busy, and I liked the contact with the residents.' },
            { speaker: 'Chef', da: 'Hvordan har du det med at arbejde hver anden weekend?', en: 'How do you feel about working every other weekend?' },
            { speaker: 'Fatima', da: 'Det passer mig fint. Hvis jeg ved vagtplanen i god tid, så kan jeg også tage ekstra vagter.', en: 'That suits me fine. If I know the shift schedule in good time, I can also take extra shifts.' },
            { speaker: 'Chef', da: 'Det lyder virkelig godt. Har du selv nogle spørgsmål til os?', en: 'That sounds really good. Do you have any questions for us?' },
            { speaker: 'Fatima', da: 'Ja, hvornår regner I med at give svar? Jeg har nemlig virkelig lyst til jobbet.', en: 'Yes, when do you expect to get back to me? I really want the job.' }
        ],
        mirror: {
            fairyQuote: '»Du er virkelig **anderledes**, Klods-Hans! Det ser ud til, at prinsessen **har valgt**.«',
            everydayTemplate: 'Chefen sagde, at Fatimas anderledes ___ fra udlandet var en stor styrke.',
            promptDa: 'Skift eventyr-rammen ud med det rigtige hverdagsord fra arbejdslivet (*en*-ord):',
            promptEn: 'Pick the right everyday work noun (*en*-word):',
            options: ['erfaring', 'krage', 'trone', 'ged'],
            correct: 0,
            feedbackDa: 'Rigtigt! »Fatimas anderledes **erfaring** fra udlandet var en stor styrke.«',
            feedbackEn: 'Correct! **erfaring** (experience).'
        },
        builder: {
            instructionDa: 'Byg en A2-sætning med **da** i datid (alle ord står i teksten ovenfor):',
            instructionEn: 'Build an A2 past-tense sentence with **da** (when):',
            meaningEn: 'When she came into the office, the manager greeted her warmly.',
            chunks: [
                { text: 'Da hun kom ind', role: 'konj', slotLabelDa: '1. Tid + bevægelse', slotLabelEn: '1. Time + motion' },
                { text: 'på kontoret,', role: 'adv', slotLabelDa: '2. Sted', slotLabelEn: '2. Place' },
                { text: 'hilste chefen', role: 'vrb', slotLabelDa: '3. Verbum + hvem (V2)', slotLabelEn: '3. Verb + who (V2)' },
                { text: 'varmt på hende.', role: 'adv', slotLabelDa: '4. Hvordan + hvem', slotLabelEn: '4. How + whom' }
            ],
            shuffleOrder: [2, 0, 3, 1],
            feedbackDa: 'Flot! »Da hun kom ind på kontoret, hilste chefen varmt på hende.«',
            feedbackEn: 'Great! **Da hun kom ind** (when she came in), **hilste chefen** (V2).'
        },
        dialogs: [
            {
                contextDa: 'Til veninden (1/5) — fortælle om velkomsten:',
                contextEn: 'To her friend (1/5) — describing the welcome:',
                questionEn: 'Was the manager friendly?',
                keyHintDa: 'Datid af *at hilse* (**hilste** på).',
                keyHintEn: 'Past tense of *at hilse* ("greeted").',
                lines: [
                    { speaker: 'Veninde', text: '»Var chefen venlig til samtalen?«' },
                    { speaker: 'Fatima', text: '»Ja, hun ___ varmt på mig og bød straks på kaffe.«' }
                ],
                promptDa: 'Vælg datidsformen:',
                promptEn: 'Choose the past tense:',
                options: ['hilste', 'hilser', 'hilse', 'hilst'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Hun **hilste** varmt på mig.«',
                feedbackEn: 'Correct! **hilste på** = "greeted".'
            },
            {
                contextDa: 'Til veninden (2/5) — en anderledes baggrund som styrke:',
                contextEn: 'To her friend (2/5) — a different background as a strength:',
                questionEn: 'What did the manager say about your CV?',
                keyHintDa: 'Adjektivet fra Del 3 for noget unikt / **anderledes**.',
                keyHintEn: 'Adjective from Part 3 meaning **different**.',
                lines: [
                    { speaker: 'Veninde', text: '»Hvad sagde hun til din baggrund?«' },
                    { speaker: 'Fatima', text: '»Hun sagde, at det er en styrke at tænke lidt ___.«' }
                ],
                promptDa: 'Vælg adjektivet:',
                promptEn: 'Choose the adjective:',
                options: ['anderledes', 'gammel', 'varmt', 'død'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Det er en styrke at tænke lidt **anderledes**.«',
                feedbackEn: 'Correct! **anderledes** = "different(ly)".'
            },
            {
                contextDa: 'I telefonen (3/5) — den gode nyhed i førnutid:',
                contextEn: 'On the phone (3/5) — the good news in present perfect:',
                questionEn: 'Hi Fatima, we have made our decision!',
                keyHintDa: 'Førnutid af *at vælge* (**har valgt**).',
                keyHintEn: 'Present perfect of *at vælge* ("have chosen").',
                lines: [
                    { speaker: 'Chef', text: '»Hej Fatima! Vi ___ dig blandt alle ansøgerne — stillingen er din!«' },
                    { speaker: 'Fatima', text: '»Ej, hvor er jeg glad! Tusind tak for tilliden!«' }
                ],
                promptDa: 'Vælg førnutidsformen:',
                promptEn: 'Choose the present perfect:',
                options: ['har valgt', 'vælger', 'vælge', 'valgt'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Vi **har valgt** dig!«',
                feedbackEn: 'Correct! **har valgt** = "have chosen".'
            },
            {
                contextDa: 'Til veninden (4/5) — tidspunkt i datid med *da*:',
                contextEn: 'To her friend (4/5) — past time with *da*:',
                questionEn: 'When did she call you?',
                keyHintDa: 'Enkelt begivenhed i datid → **da** (ikke *når*).',
                keyHintEn: 'Single past event → **da** ("when").',
                lines: [
                    { speaker: 'Veninde', text: '»Hvornår ringede chefen?«' },
                    { speaker: 'Fatima', text: '»Hun ringede lige, ___ jeg stod ved bussen!«' }
                ],
                promptDa: 'Vælg tids-bindeordet i datid:',
                promptEn: 'Choose the past-time connector:',
                options: ['da', 'hvis', 'for', 'men'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Lige **da** jeg stod ved bussen!«',
                feedbackEn: 'Correct! **da** = "when" (single event in the past).'
            },
            {
                contextDa: 'Til veninden (5/5) — fejre nyheden:',
                contextEn: 'To her friend (5/5) — celebrating the news:',
                questionEn: 'You must be so excited to start!',
                keyHintDa: 'Forstærkeren fra Del 3 (**virkelig**).',
                keyHintEn: 'Intensifier meaning **really**.',
                lines: [
                    { speaker: 'Veninde', text: '»Du må være så spændt på første arbejdsdag!«' },
                    { speaker: 'Fatima', text: '»Ja, jeg glæder mig ___ meget!«' }
                ],
                promptDa: 'Vælg forstærkeren:',
                promptEn: 'Choose the intensifier:',
                options: ['virkelig', 'aldrig', 'bagved', 'foran'],
                correct: 0,
                feedbackDa: 'Rigtigt! »Jeg glæder mig **virkelig** meget!«',
                feedbackEn: 'Correct! **virkelig meget** = "really much / so much".'
            }
        ],
        personal: {
            promptDa: 'Skriv din egen A2-sætning om en god nyhed (brug **da** og **virkelig**):',
            promptEn: 'Write your own A2 sentence about good news (using **da** and **virkelig**):',
            prefix: 'Da jeg hørte, at ',
            middle: ', blev jeg virkelig ',
            suffix: '.',
            prefixEn: 'When I heard that ',
            middleEn: ', I became really ',
            suffixEn: '.',
            chips1: ['jeg havde fået jobbet', 'jeg havde bestået prøven', 'min ven kom på besøg'],
            chips1En: { 'jeg havde fået jobbet': 'I had gotten the job', 'jeg havde bestået prøven': 'I had passed the exam', 'min ven kom på besøg': 'my friend was coming to visit' },
            chips2: ['glad og lettet', 'stolt af mig selv', 'spændt på fremtiden'],
            chips2En: { 'glad og lettet': 'happy and relieved', 'stolt af mig selv': 'proud of myself', 'spændt på fremtiden': 'excited about the future' },
            hintEn: 'Word help: **da** (when, past), **virkelig** (really), **lettet** (relieved).'
        }
    }
];
