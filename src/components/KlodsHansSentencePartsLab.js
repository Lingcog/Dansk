/**
 * KlodsHansSentencePartsLab.js
 *
 * Lag 2 ("Sætningsdele") til Opgaver til scenen i Klods-Hans (Scene 1: På bondegården).
 * Gør det tydeligt gennem konkret manipulation, at en sætning består af sammenhængende
 * byggeklodser: Hvem & Handling, Navne-pakker, Sted & Tid (V2), og Uddybninger (som/der).
 *
 * Stil: Kølig skandinavisk minimalisme (skifer + monokrome knapper + én petrol-accent), nul emojis.
 */

import { KLODS_HANS_A1_DEL1_PARTS_CATEGORIES } from '../data/klods_hans_a1_del1.js';

const PARTS_CATEGORIES = [
    {
        key: 'hvem_handling',
        label: 'Hvem & handling',
        subLabel: 'Subjekt & verbal',
        tasks: [
            {
                id: 'hh_1',
                kind: 'pick_chunk',
                instruction: 'Klik på hele »Hvem«-klodsen (subjektet) i sætningen:',
                chunks: [
                    { text: 'En dag', role: 'tid' },
                    { text: 'fortalte', role: 'vrb' },
                    { text: 'den gamle far', role: 'sub', isCorrect: true },
                    { text: 'dem', role: 'obj' }
                ],
                feedbackOk: 'Rigtigt. »den gamle far« er én samlet Hvem-klods (subjekt) på tre ord.',
                feedbackNo: 'Prøv igen - find den samlede klods, der fortæller hvem der gør handlingen.'
            },
            {
                id: 'hh_2',
                kind: 'insert_slot',
                instruction: 'Verbal-tangen: Klik der hvor »også« skal stå i sætningen:',
                wordToInsert: 'også',
                segments: ['Jeg', 'vil', 'gå!'],
                correctSlot: 2, // mellem 'vil' og 'gå!'
                feedbackOk: 'Rigtigt: »Jeg vil også gå!« - det lille ord lægger sig inde i verbal-tangen mellem »vil« og »gå«.',
                feedbackNo: 'Ikke helt. Prøv at lægge »også« inde mellem de to verber (»vil« og »gå«).'
            },
            {
                id: 'hh_3',
                kind: 'pick_chunk',
                instruction: 'Hvad er hele »Hvem«-klodsen (subjektet) foran »vinder hende«?',
                chunks: [
                    { text: 'Den, som taler bedst', role: 'sub', isCorrect: true },
                    { text: 'vinder', role: 'vrb' },
                    { text: 'hende', role: 'obj' }
                ],
                feedbackOk: 'Rigtigt. Hele klodsen »Den, som taler bedst« fungerer som ét samlet subjekt.',
                feedbackNo: 'Prøv igen - hvem er det, der vinder hende?'
            }
        ]
    },
    {
        key: 'navne_pakker',
        label: 'Navne-pakker',
        subLabel: 'Adjektiv + navneord',
        tasks: [
            {
                id: 'np_1',
                kind: 'puzzle',
                instruction: 'Saml navne-pakken i rigtig rækkefølge (ubestemt form):',
                pieces: ['gård', 'en', 'gammel'],
                answer: ['en', 'gammel', 'gård'],
                feedbackOk: 'Rigtigt: »en gammel gård« - kendeord + adjektiv + navneord danner én fast pakke.',
                feedbackNo: 'Tjek rækkefølgen: først kendeord (en), så beskrivelse (gammel), så tingen (gård).'
            },
            {
                id: 'np_2',
                kind: 'puzzle',
                instruction: 'Saml navne-pakken i bestemt form (læg mærke til -e på »gamle«):',
                pieces: ['far', 'gamle', 'den'],
                answer: ['den', 'gamle', 'far'],
                feedbackOk: 'Rigtigt: »den gamle far« - når pakken starter med »den«, får adjektivet -e.',
                feedbackNo: 'Prøv igen: først »den«, så »gamle«, så »far«.'
            },
            {
                id: 'np_3',
                kind: 'puzzle',
                instruction: 'Saml den store navne-pakke fra storebrors replik:',
                pieces: ['ting', 'komplicerede', 'store', 'og'],
                answer: ['store', 'og', 'komplicerede', 'ting'],
                feedbackOk: 'Rigtigt: »store og komplicerede ting« - alle fire ord bevæger sig som én samlet klods.',
                feedbackNo: 'Prøv igen: sæt de to beskrivelser foran navneordet »ting«.'
            }
        ]
    },
    {
        key: 'sted_tid',
        label: 'Sted & tid',
        subLabel: 'Præpositionsfraser & V2',
        tasks: [
            {
                id: 'st_1',
                kind: 'v2_flip',
                instruction: 'Flyt tidspakken »En dag« forrest i sætningen. Hvad sker der med verbet?',
                baseChunks: ['Den gamle far', 'fortalte', 'dem', 'en dag.'],
                movedChunk: 'En dag',
                choices: [
                    { label: 'En dag fortalte den gamle far dem.', isCorrect: true },
                    { label: 'En dag den gamle far fortalte dem.', isCorrect: false }
                ],
                feedbackOk: 'Rigtigt. Verbet (»fortalte«) bliver stående på plads 2, så subjektet hopper om bagved.',
                feedbackNo: 'Husk plads 2-reglen på dansk: verbet (»fortalte«) skal stå lige efter »En dag«.'
            },
            {
                id: 'st_2',
                kind: 'v2_flip',
                instruction: 'Flyt stedpakken »Til slottet« forrest i storebrors sætning:',
                baseChunks: ['Jeg', 'tager', 'til slottet.'],
                movedChunk: 'Til slottet',
                choices: [
                    { label: 'Til slottet tager jeg.', isCorrect: true },
                    { label: 'Til slottet jeg tager.', isCorrect: false }
                ],
                feedbackOk: 'Rigtigt: »Til slottet tager jeg.« - stedpakken fylder plads 1, og verbet står fast på plads 2.',
                feedbackNo: 'Prøv igen - verbet (»tager«) skal stå på plads 2 lige efter »Til slottet«.'
            },
            {
                id: 'st_3',
                kind: 'puzzle',
                instruction: 'Saml stedpakken fra eventyrets første linje:',
                pieces: ['landet', 'Ude', 'på'],
                answer: ['Ude', 'på', 'landet'],
                feedbackOk: 'Rigtigt: »Ude på landet« er én samlet stedpakke, der sætter scenen på plads 1.',
                feedbackNo: 'Prøv igen: start med »Ude«, så »på«, så »landet«.'
            }
        ]
    },
    {
        key: 'uddybninger',
        label: 'Uddybninger (som/der)',
        subLabel: 'Relativsætninger',
        tasks: [
            {
                id: 'ud_1',
                kind: 'merge_rel',
                instruction: 'Flet de to korte sætninger sammen til én med det rigtige bindeord:',
                leftSentence: 'I den var der en gammel far.',
                rightSentence: 'Han havde tre sønner.',
                templateBefore: 'I den var der en gammel far, ',
                templateAfter: ' havde tre sønner.',
                choices: [
                    { label: 'som', isCorrect: true },
                    { label: 'men', isCorrect: false },
                    { label: 'fordi', isCorrect: false }
                ],
                feedbackOk: 'Rigtigt: »en gammel far, som havde tre sønner« - »som« hægter uddybningen fast på faren.',
                feedbackNo: 'Prøv igen - hvilket ord peger tilbage på »en gammel far«?'
            },
            {
                id: 'ud_2',
                kind: 'pick_chunk',
                instruction: 'Hvilken navne-pakke uddyber klodsen »der var så kloge«?',
                chunks: [
                    { text: 'en gammel gård', role: 'np' },
                    { text: 'en gammel far', role: 'np' },
                    { text: 'tre sønner', role: 'np', isCorrect: true }
                ],
                feedbackOk: 'Rigtigt. »der var så kloge« hænger fast på »tre sønner«.',
                feedbackNo: 'Prøv igen - læs sætningen: hvem var det, der var så kloge?'
            },
            {
                id: 'ud_3',
                kind: 'fold_rel',
                instruction: 'Klik på uddybningen for at folde den ind og ud. Kan hovedsætningen stå alene uden den?',
                mainBefore: 'I den var der en gammel far',
                relClause: ', som havde tre sønner',
                mainAfter: '.',
                choices: [
                    { label: 'Ja - hovedsætningen giver stadig mening alene', isCorrect: true },
                    { label: 'Nej - hovedsætningen falder fra hinanden', isCorrect: false }
                ],
                feedbackOk: 'Rigtigt. En relativsætning er en ekstra klods, man kan hægte på eller tage af.',
                feedbackNo: 'Prøv at klikke på klodsen for at skjule den - »I den var der en gammel far.« virker helt fint alene.'
            }
        ]
    }
];

const SCENE_2_PARTS_CATEGORIES = [
    {
        key: 'hvem_handling',
        label: 'Hvem & handling',
        subLabel: 'Subjekt & verbal',
        tasks: [
            {
                id: 's2_hh_1',
                kind: 'pick_chunk',
                instruction: 'Klik på hele »Hvem«-klodsen (subjektet) i sætning 1:',
                chunks: [
                    { text: 'De to brødre', role: 'sub', isCorrect: true },
                    { text: 'red', role: 'vrb' },
                    { text: 'foran', role: 'tid' },
                    { text: 'på deres heste', role: 'tid' }
                ],
                feedbackOk: 'Rigtigt. »De to brødre« er én samlet Hvem-klods (subjekt) på tre ord.',
                feedbackNo: 'Prøv igen - hvem er det, der rider foran?'
            },
            {
                id: 's2_hh_2',
                kind: 'insert_slot',
                instruction: 'Verbal-tangen: Klik der hvor »også« skal stå i brødrenes spørgsmål:',
                wordToInsert: 'også',
                segments: ['Skal prinsessen', 'have', 'den?'],
                correctSlot: 1,
                feedbackOk: 'Rigtigt: »Skal prinsessen også have den?« - småordet lægger sig mellem subjektet og det andet verbum.',
                feedbackNo: 'Prøv igen - læg »også« lige før »have«.'
            },
            {
                id: 's2_hh_3',
                kind: 'pick_chunk',
                instruction: 'Klik på hele »Hvad«-klodsen (objektet) i sætning 2:',
                chunks: [
                    { text: 'Så', role: 'tid' },
                    { text: 'viste', role: 'vrb' },
                    { text: 'han dem', role: 'sub' },
                    { text: 'en død krage', role: 'np', isCorrect: true }
                ],
                feedbackOk: 'Rigtigt. »en død krage« er én samlet ting-klods, som Klods-Hans viser dem.',
                feedbackNo: 'Prøv igen - hvad er det, han viser dem?'
            }
        ]
    },
    {
        key: 'navne_pakker',
        label: 'Navne-pakker',
        subLabel: 'Adjektiv + navneord',
        tasks: [
            {
                id: 's2_np_1',
                kind: 'puzzle',
                instruction: 'Saml navne-pakken for fund 1 (ubestemt form):',
                pieces: ['krage', 'en', 'død'],
                answer: ['en', 'død', 'krage'],
                feedbackOk: 'Rigtigt: »en død krage« - kendeord + adjektiv + navneord.',
                feedbackNo: 'Tjek rækkefølgen: først kendeord (en), så beskrivelse (død), så dyret (krage).'
            },
            {
                id: 's2_np_2',
                kind: 'puzzle',
                instruction: 'Saml navne-pakken for fund 2 (ubestemt form):',
                pieces: ['træsko', 'gammel', 'en'],
                answer: ['en', 'gammel', 'træsko'],
                feedbackOk: 'Rigtigt: »en gammel træsko« - kendeord + adjektiv + navneord.',
                feedbackNo: 'Prøv igen: først »en«, så »gammel«, så »træsko«.'
            },
            {
                id: 's2_np_3',
                kind: 'puzzle',
                instruction: 'Saml navne-pakken i bestemt superlativ (læg mærke til -e på »fineste«):',
                pieces: ['slags', 'den', 'fineste'],
                answer: ['den', 'fineste', 'slags'],
                feedbackOk: 'Rigtigt: »den fineste slags« - efter »den« får superlativen -e.',
                feedbackNo: 'Prøv igen: først »den«, så »fineste«, så »slags«.'
            }
        ]
    },
    {
        key: 'sted_tid',
        label: 'Sted & tid (V2)',
        subLabel: 'Adverbial + verbum',
        tasks: [
            {
                id: 's2_st_1',
                kind: 'v2_flip',
                instruction: 'Flyt stedspakken »På landevejen« forrest. Hvad sker der med verbet »fandt« (V2)?',
                baseChunks: ['Jeg', 'fandt', 'en død krage', 'på landevejen'],
                choices: [
                    { label: 'På landevejen fandt jeg en død krage.', isCorrect: true },
                    { label: 'På landevejen jeg fandt en død krage.', isCorrect: false }
                ],
                feedbackOk: 'Rigtigt (V2-reglen). Når »På landevejen« står på plads 1, skal verbet »fandt« straks på plads 2.',
                feedbackNo: 'Husk V2-reglen: verbet (»fandt«) skal altid stå på plads 2 lige efter »På landevejen«.'
            },
            {
                id: 's2_st_2',
                kind: 'v2_flip',
                instruction: 'Flyt »Lidt længere fremme« forrest - hvilken rækkefølge følger dansk V2?',
                baseChunks: ['Han', 'råbte', 'igen', 'lidt længere fremme'],
                choices: [
                    { label: 'Lidt længere fremme råbte han igen.', isCorrect: true },
                    { label: 'Lidt længere fremme han råbte igen.', isCorrect: false }
                ],
                feedbackOk: 'Rigtigt: »Lidt længere fremme råbte han igen.« - verbet »råbte« står fast på plads 2.',
                feedbackNo: 'Husk V2: »råbte« skal komme før »han«, når »Lidt længere fremme« åbner sætningen.'
            },
            {
                id: 's2_st_3',
                kind: 'puzzle',
                instruction: 'Saml præpositions-pakken fra sætning 9:',
                pieces: ['grøften', 'mudder', 'fra'],
                answer: ['mudder', 'fra', 'grøften'],
                feedbackOk: 'Rigtigt: »mudder fra grøften«.',
                feedbackNo: 'Prøv igen: først tingen (mudder), så præpositionen (fra), så stedet (grøften).'
            }
        ]
    },
    {
        key: 'uddybninger',
        label: 'Uddybninger',
        subLabel: 'for / som / hvad',
        tasks: [
            {
                id: 's2_ud_1',
                kind: 'merge_rel',
                instruction: 'Flet de to sætninger fra sætning 1 med et årsags-bindeord:',
                leftSentence: 'De talte ikke.',
                rightSentence: 'De tænkte over alt det kloge.',
                templateBefore: 'De talte ikke, ',
                templateAfter: ' de tænkte over alt det kloge.',
                choices: [
                    { label: 'for', isCorrect: true },
                    { label: 'men', isCorrect: false },
                    { label: 'eller', isCorrect: false }
                ],
                feedbackOk: 'Rigtigt. »for« giver årsagen til, at brødrene ikke talte.',
                feedbackNo: 'Prøv igen - hvilket bindeord forklarer årsagen (hvorfor)?'
            },
            {
                id: 's2_ud_2',
                kind: 'pick_chunk',
                instruction: 'Hvilken navne-pakke uddyber klodsen »han havde fundet« i sætning 2?',
                chunks: [
                    { text: 'en død krage', role: 'np', isCorrect: true },
                    { text: 'på landevejen', role: 'tid' },
                    { text: 'de to brødre', role: 'sub' }
                ],
                feedbackOk: 'Rigtigt. »han havde fundet« uddyber præcis »en død krage«.',
                feedbackNo: 'Prøv igen - hvad var det, han havde fundet?'
            },
            {
                id: 's2_ud_3',
                kind: 'fold_rel',
                instruction: 'Klik på uddybningen for at folde den ind og ud. Giver hovedsætningen stadig mening alene?',
                mainBefore: 'Og så viste han dem en død krage',
                relClause: ', han havde fundet',
                mainAfter: '.',
                choices: [
                    { label: 'Ja - hovedsætningen giver stadig mening alene', isCorrect: true },
                    { label: 'Nej - hovedsætningen falder fra hinanden', isCorrect: false }
                ],
                feedbackOk: 'Rigtigt. Uddybningen er en ekstra klods, man kan hægte på eller tage af.',
                feedbackNo: 'Klik på klodsen for at skjule den - »Og så viste han dem en død krage.« fungerer helt fint alene.'
            }
        ]
    }
];

const GRANTRAEET_PARTS_BY_SCENE = {
    0: [
        {
            key: 'hvem_handling',
            label: 'Hvem & handling',
            subLabel: 'Subjekt & verbal',
            tasks: [
                {
                    id: 'gr1_hh_1',
                    kind: 'pick_chunk',
                    instruction: 'Klik på hele »Hvem«-klodsen (subjektet) i sætning 10:',
                    chunks: [
                        { text: 'En kold decemberdag', role: 'tid' },
                        { text: 'fældede', role: 'vrb' },
                        { text: 'nogle mænd med skarpe økser', role: 'sub', isCorrect: true },
                        { text: 'det unge grantræ', role: 'np' }
                    ],
                    feedbackOk: 'Rigtigt. »nogle mænd med skarpe økser« er hele Hvem-klodsen.',
                    feedbackNo: 'Prøv igen - hvem er det, der fælder grantræet?'
                },
                {
                    id: 'gr1_hh_2',
                    kind: 'insert_slot',
                    instruction: 'Verbal-tangen: Klik der hvor »slet ikke« skal stå i sætning 5:',
                    wordToInsert: 'slet ikke',
                    segments: ['Det kunne grantræet', 'lide', 'at høre.'],
                    correctSlot: 1,
                    feedbackOk: 'Rigtigt: »Det kunne grantræet slet ikke lide at høre.« - nægtelsen lægger sig inde i verbal-tangen.',
                    feedbackNo: 'Prøv igen - læg »slet ikke« mellem »grantræet« og »lide«.'
                },
                {
                    id: 'gr1_hh_3',
                    kind: 'pick_chunk',
                    instruction: 'Klik på hele »Hvad«-klodsen (objektet) i sætning 10:',
                    chunks: [
                        { text: 'En kold decemberdag', role: 'tid' },
                        { text: 'fældede', role: 'vrb' },
                        { text: 'mændene', role: 'sub' },
                        { text: 'det unge grantræ', role: 'np', isCorrect: true }
                    ],
                    feedbackOk: 'Rigtigt. »det unge grantræ« er hele Hvad-klodsen (objektet).',
                    feedbackNo: 'Prøv igen - hvad er det, mændene fælder?'
                }
            ]
        },
        {
            key: 'navne_pakker',
            label: 'Navne-pakker',
            subLabel: 'Adjektiv + navneord',
            tasks: [
                {
                    id: 'gr1_np_1',
                    kind: 'puzzle',
                    instruction: 'Saml navne-pakken fra sætning 1 (ubestemt intetkøn):',
                    pieces: ['grantræ', 'smukt', 'et'],
                    answer: ['et', 'smukt', 'grantræ'],
                    feedbackOk: 'Rigtigt: »et smukt grantræ« - et-ord giver -t på adjektivet.',
                    feedbackNo: 'Prøv igen: først »et«, så »smukt«, så »grantræ«.'
                },
                {
                    id: 'gr1_np_2',
                    kind: 'puzzle',
                    instruction: 'Saml navne-pakken i bestemt form fra sætning 10 (-e på »unge«):',
                    pieces: ['grantræ', 'det', 'unge'],
                    answer: ['det', 'unge', 'grantræ'],
                    feedbackOk: 'Rigtigt: »det unge grantræ« - efter »det« får adjektivet -e.',
                    feedbackNo: 'Prøv igen: først »det«, så »unge«, så »grantræ«.'
                },
                {
                    id: 'gr1_np_3',
                    kind: 'puzzle',
                    instruction: 'Saml navne-pakken i bestemt superlativ fra sætning 9:',
                    pieces: ['ting', 'dejligste', 'de'],
                    answer: ['de', 'dejligste', 'ting'],
                    feedbackOk: 'Rigtigt: »de dejligste ting« - efter »de« får superlativen -e.',
                    feedbackNo: 'Prøv igen: først »de«, så »dejligste«, så »ting«.'
                }
            ]
        },
        {
            key: 'sted_tid',
            label: 'Inversion: Tid & sted (V2)',
            subLabel: 'Tid/sted først → verbum på plads 2',
            tasks: [
                {
                    id: 'gr1_st_1',
                    kind: 'v2_flip',
                    instruction: 'Flyt »Om sommeren« forrest - hvilken rækkefølge følger dansk V2?',
                    baseChunks: ['Børnene', 'kom', 'ind i skoven', 'om sommeren'],
                    choices: [
                        { label: 'Om sommeren kom børnene ind i skoven.', isCorrect: true },
                        { label: 'Om sommeren børnene kom ind i skoven.', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt (V2): verbet »kom« bliver stående på plads 2 lige efter »Om sommeren«.',
                    feedbackNo: 'Husk V2-reglen: verbet (»kom«) skal stå på plads 2.'
                },
                {
                    id: 'gr1_st_2',
                    kind: 'v2_flip',
                    instruction: 'Flyt »Ude i skoven« forrest - hvor står verbet »stod«?',
                    baseChunks: ['Der', 'stod', 'et lille grantræ', 'ude i skoven'],
                    choices: [
                        { label: 'Ude i skoven stod der et lille grantræ.', isCorrect: true },
                        { label: 'Ude i skoven der stod et lille grantræ.', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt: »Ude i skoven stod der et lille grantræ.«',
                    feedbackNo: 'Husk V2: »stod« skal komme før »der«.'
                },
                {
                    id: 'gr1_st_3',
                    kind: 'v2_flip',
                    instruction: 'Flyt »En kold decemberdag« forrest - hvor står verbet »fældede«?',
                    baseChunks: ['Mændene', 'fældede', 'det unge grantræ', 'en kold decemberdag'],
                    choices: [
                        { label: 'En kold decemberdag fældede mændene det unge grantræ.', isCorrect: true },
                        { label: 'En kold decemberdag mændene fældede det unge grantræ.', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt: »En kold decemberdag fældede mændene det unge grantræ.« - verbet er låst på plads 2.',
                    feedbackNo: 'Husk V2: »fældede« skal komme lige efter »En kold decemberdag«.'
                },
                {
                    id: 'gr1_st_4',
                    kind: 'v2_flip',
                    instruction: 'Flyt tidsleddet »Hvert år« forrest i sætningen (inversion):',
                    baseChunks: ['Grantræet', 'voksede', 'lidt højere', 'hvert år'],
                    choices: [
                        { label: 'Hvert år voksede grantræet lidt højere.', isCorrect: true },
                        { label: 'Hvert år grantræet voksede lidt højere.', isCorrect: false },
                        { label: 'Hvert år voksede lidt højere grantræet.', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt: »Hvert år voksede grantræet lidt højere.« - tid på plads 1, verbet på plads 2 og subjektet på plads 3.',
                    feedbackNo: 'Husk inversion: først »Hvert år« (1), så verbet »voksede« (2), så subjektet »grantræet« (3).'
                },
                {
                    id: 'gr1_st_5',
                    kind: 'v2_flip',
                    instruction: 'Flyt tidsleddet »Om vinteren« forrest i sætningen (inversion):',
                    baseChunks: ['Sneen', 'lå', 'hvid og kold i skoven', 'om vinteren'],
                    choices: [
                        { label: 'Om vinteren lå sneen hvid og kold i skoven.', isCorrect: true },
                        { label: 'Om vinteren sneen lå hvid og kold i skoven.', isCorrect: false },
                        { label: 'Om vinteren lå hvid og kold sneen i skoven.', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt: »Om vinteren lå sneen hvid og kold i skoven.« - verbet »lå« står fast på plads 2.',
                    feedbackNo: 'Husk inversion: verbet (»lå«) skal stå på plads 2 lige efter »Om vinteren«, og subjektet (»sneen«) på plads 3.'
                }
            ]
        },
        {
            key: 'uddybninger',
            label: 'Uddybninger',
            subLabel: 'for / men / at',
            tasks: [
                {
                    id: 'gr1_ud_1',
                    kind: 'merge_rel',
                    instruction: 'Flet de to sætninger fra sætning 5 med et årsags-bindeord:',
                    leftSentence: 'Det kunne grantræet ikke lide.',
                    rightSentence: 'Det ville være stort.',
                    templateBefore: 'Det kunne grantræet ikke lide, ',
                    templateAfter: ' det ville være stort.',
                    choices: [
                        { label: 'for', isCorrect: true },
                        { label: 'eller', isCorrect: false },
                        { label: 'men', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt. »for« giver årsagen (hvorfor).',
                    feedbackNo: 'Prøv igen - hvilket bindeord forklarer årsagen?'
                },
                {
                    id: 'gr1_ud_2',
                    kind: 'merge_rel',
                    instruction: 'Flet sætningen fra sætning 8 med et modsætnings-bindeord:',
                    leftSentence: 'Solstrålerne sagde: Glæd dig!',
                    rightSentence: 'Grantræet lyttede ikke.',
                    templateBefore: 'Solstrålerne sagde: »Glæd dig!«, ',
                    templateAfter: ' grantræet lyttede ikke.',
                    choices: [
                        { label: 'men', isCorrect: true },
                        { label: 'for', isCorrect: false },
                        { label: 'eller', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt. »men« viser modsætningen mellem opfordringen og grantræets reaktion.',
                    feedbackNo: 'Prøv igen - hvilket bindeord viser en modsætning?'
                },
                {
                    id: 'gr1_ud_3',
                    kind: 'fold_rel',
                    instruction: 'Klik på bisætningen fra sætning 9 for at folde den ind og ud. Kan hovedsætningen stå alene?',
                    mainBefore: 'En dag fortalte de små gråspurve',
                    relClause: ', at nogle træer bliver fældet og pyntet',
                    mainAfter: '.',
                    choices: [
                        { label: 'Nej - »fortalte« mangler at sige HVAD de fortalte', isCorrect: true },
                        { label: 'Ja - bisætningen har intet med »fortalte« at gøre', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt. En »at«-sætning fungerer her som objekt (HVAD de fortalte) for verbet »fortalte«.',
                    feedbackNo: 'Læs sætningen uden klodsen: »En dag fortalte de små gråspurve.« - man mangler straks at høre HVAD!'
                }
            ]
        }
    ],
    1: [
        {
            key: 'hvem_handling',
            label: 'Hvem & handling',
            subLabel: 'Subjekt & verbal',
            tasks: [
                {
                    id: 'gr2_hh_1',
                    kind: 'pick_chunk',
                    instruction: 'Klik på hele »Hvem«-klodsen (subjektet) i sætning 6:',
                    chunks: [
                        { text: 'en flok glade børn', role: 'sub', isCorrect: true },
                        { text: 'løb', role: 'vrb' },
                        { text: 'ind i stuen', role: 'tid' }
                    ],
                    feedbackOk: 'Rigtigt. »en flok glade børn« er én samlet Hvem-klods på fire ord.',
                    feedbackNo: 'Prøv igen - hvem er det, der løber ind i stuen?'
                },
                {
                    id: 'gr2_hh_2',
                    kind: 'pick_chunk',
                    instruction: 'Klik på hele »Hvad«-klodsen (objektet) i sætning 5:',
                    chunks: [
                        { text: 'De', role: 'sub' },
                        { text: 'tændte', role: 'vrb' },
                        { text: 'alle de små lys', role: 'np', isCorrect: true }
                    ],
                    feedbackOk: 'Rigtigt. »alle de små lys« er hele objektet for verbet »tændte«.',
                    feedbackNo: 'Prøv igen - hvad er det, pigerne tænder?'
                },
                {
                    id: 'gr2_hh_3',
                    kind: 'insert_slot',
                    instruction: 'Verbal-tangen: Klik der hvor »igen« naturligt står i sætning 8:',
                    wordToInsert: 'igen',
                    segments: ['I morgen bliver jeg', 'pyntet', '!'],
                    correctSlot: 2,
                    feedbackOk: 'Rigtigt: »I morgen bliver jeg pyntet igen!«',
                    feedbackNo: 'Prøv igen - hvor klinger »igen« mest naturligt i sætningen?'
                }
            ]
        },
        {
            key: 'navne_pakker',
            label: 'Navne-pakker',
            subLabel: 'Adjektiv + navneord',
            tasks: [
                {
                    id: 'gr2_np_1',
                    kind: 'puzzle',
                    instruction: 'Saml navne-pakken i bestemt flertal fra sætning 5:',
                    pieces: ['lys', 'de', 'små'],
                    answer: ['de', 'små', 'lys'],
                    feedbackOk: 'Rigtigt: »de små lys« - »små« bruges altid i flertal for »lille«.',
                    feedbackNo: 'Prøv igen: først »de«, så »små«, så »lys«.'
                },
                {
                    id: 'gr2_np_2',
                    kind: 'puzzle',
                    instruction: 'Saml navne-pakken fra sætning 1:',
                    pieces: ['stue', 'en', 'varm'],
                    answer: ['en', 'varm', 'stue'],
                    feedbackOk: 'Rigtigt: »en varm stue«.',
                    feedbackNo: 'Prøv igen: først »en«, så »varm«, så »stue«.'
                },
                {
                    id: 'gr2_np_3',
                    kind: 'puzzle',
                    instruction: 'Saml navne-pakken i bestemt flertal fra sætning 6:',
                    pieces: ['døre', 'store', 'de'],
                    answer: ['de', 'store', 'døre'],
                    feedbackOk: 'Rigtigt: »de store døre« - efter »de« får adjektivet -e.',
                    feedbackNo: 'Prøv igen: først »de«, så »store«, så »døre«.'
                }
            ]
        },
        {
            key: 'sted_tid',
            label: 'Inversion: Tid & sted (V2)',
            subLabel: 'Tid/sted først → verbum på plads 2',
            tasks: [
                {
                    id: 'gr2_st_1',
                    kind: 'v2_flip',
                    instruction: 'Flyt »I aften« forrest - hvilken rækkefølge følger dansk V2?',
                    baseChunks: ['Det', 'skal', 'stråle', 'i aften'],
                    choices: [
                        { label: 'I aften skal det stråle!', isCorrect: true },
                        { label: 'I aften det skal stråle!', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt: »I aften skal det stråle!« - verbet »skal« står fast på plads 2.',
                    feedbackNo: 'Husk V2: »skal« skal komme før »det«.'
                },
                {
                    id: 'gr2_st_2',
                    kind: 'v2_flip',
                    instruction: 'Flyt »Helt oppe i toppen« forrest (sætning 4) - hvor står verbet »satte«?',
                    baseChunks: ['De', 'satte', 'en stor guldstjerne', 'helt oppe i toppen'],
                    choices: [
                        { label: 'Helt oppe i toppen satte de en stor guldstjerne.', isCorrect: true },
                        { label: 'Helt oppe i toppen de satte en stor guldstjerne.', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt (V2): verbet »satte« står på plads 2 lige efter stedspakken.',
                    feedbackNo: 'Husk V2: »satte« skal stå før »de«.'
                },
                {
                    id: 'gr2_st_3',
                    kind: 'v2_flip',
                    instruction: 'Flyt »I morgen« forrest (sætning 8) - hvilken rækkefølge er rigtig?',
                    baseChunks: ['Jeg', 'bliver', 'pyntet igen', 'i morgen'],
                    choices: [
                        { label: 'I morgen bliver jeg pyntet igen!', isCorrect: true },
                        { label: 'I morgen jeg bliver pyntet igen!', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt: »I morgen bliver jeg pyntet igen!« - »bliver« står på plads 2.',
                    feedbackNo: 'Husk V2: »bliver« skal stå lige efter »I morgen«.'
                },
                {
                    id: 'gr2_st_4',
                    kind: 'v2_flip',
                    instruction: 'Flyt »Pludselig« forrest (sætning 6) - hvad sker der med verbet »gik«?',
                    baseChunks: ['De store døre', 'gik', 'op', 'pludselig'],
                    choices: [
                        { label: 'Pludselig gik de store døre op.', isCorrect: true },
                        { label: 'Pludselig de store døre gik op.', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt (inversion): »Pludselig gik de store døre op.« - verbet »gik« står på plads 2.',
                    feedbackNo: 'Husk V2: når »Pludselig« står på plads 1, skal verbet »gik« stå før »de store døre«.'
                },
                {
                    id: 'gr2_st_5',
                    kind: 'v2_flip',
                    instruction: 'Flyt »Så« forrest (sætning 3) - hvilken ordstilling er dansk V2?',
                    baseChunks: ['To piger', 'kom', 'ind med store kurve', 'så'],
                    choices: [
                        { label: 'Så kom to piger ind med store kurve.', isCorrect: true },
                        { label: 'Så to piger kom ind med store kurve.', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt (V2): »Så kom to piger ind med store kurve.« - »kom« står fast på plads 2.',
                    feedbackNo: 'Husk V2: verbet »kom« skal komme lige efter »Så«.'
                }
            ]
        },
        {
            key: 'uddybninger',
            label: 'Uddybninger',
            subLabel: 'så / før / og',
            tasks: [
                {
                    id: 'gr2_ud_1',
                    kind: 'merge_rel',
                    instruction: 'Flet sætningen fra sætning 5 med følge-bindeordet:',
                    leftSentence: 'Træet blev helt overvældet.',
                    rightSentence: 'Grenene rystede lidt.',
                    templateBefore: 'Træet blev helt overvældet, ',
                    templateAfter: ' grenene rystede lidt.',
                    choices: [
                        { label: 'så', isCorrect: true },
                        { label: 'men', isCorrect: false },
                        { label: 'eller', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt. »så« viser følgen af, at træet blev overvældet.',
                    feedbackNo: 'Prøv igen - hvilket bindeord viser følgen/resultatet?'
                },
                {
                    id: 'gr2_ud_2',
                    kind: 'merge_rel',
                    instruction: 'Flet sætningen fra sætning 6 med tids-bindeordet:',
                    leftSentence: 'Børnene stod helt stille et øjeblik.',
                    rightSentence: 'De jublede højt.',
                    templateBefore: 'Børnene stod helt stille et øjeblik, ',
                    templateAfter: ' de jublede højt.',
                    choices: [
                        { label: 'før', isCorrect: true },
                        { label: 'for', isCorrect: false },
                        { label: 'eller', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt. »før« viser rækkefølgen i tid (først stille, så jubel).',
                    feedbackNo: 'Prøv igen - hvilket bindeord viser rækkefølgen i tid?'
                },
                {
                    id: 'gr2_ud_3',
                    kind: 'fold_rel',
                    instruction: 'Klik på bisætningen fra sætning 6 for at folde den ind og ud. Kan hovedsætningen stå alene?',
                    mainBefore: 'En flok glade børn stod helt stille et øjeblik',
                    relClause: ', før de jublede højt',
                    mainAfter: '.',
                    choices: [
                        { label: 'Ja - hovedsætningen giver stadig mening alene', isCorrect: true },
                        { label: 'Nej - hovedsætningen mangler et verbum', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt. Tidsbisætningen giver ekstra oplysning, men hovedsætningen fungerer helt fint alene.',
                    feedbackNo: 'Klik på klodsen for at skjule den - »En flok glade børn stod helt stille et øjeblik.« giver fin mening alene.'
                }
            ]
        }
    ],
    2: [
        {
            key: 'hvem_handling',
            label: 'Hvem & handling',
            subLabel: 'Subjekt & verbal',
            tasks: [
                {
                    id: 'gr3_hh_1',
                    kind: 'pick_chunk',
                    instruction: 'Klik på hele »Hvem«-klodsen i sætning 7:',
                    chunks: [
                        { text: 'En af de små drenge', role: 'sub', isCorrect: true },
                        { text: 'løb', role: 'vrb' },
                        { text: 'hen til grantræet', role: 'tid' }
                    ],
                    feedbackOk: 'Rigtigt. »En af de små drenge« fungerer som én samlet Hvem-klods.',
                    feedbackNo: 'Prøv igen - hvem løb hen til grantræet?'
                }
            ]
        },
        {
            key: 'navne_pakker',
            label: 'Navne-pakker',
            subLabel: 'Adjektiv + navneord',
            tasks: [
                {
                    id: 'gr3_np_1',
                    kind: 'puzzle',
                    instruction: 'Saml navne-pakken i bestemt form fra sætning 5:',
                    pieces: ['gård', 'lyse', 'den'],
                    answer: ['den', 'lyse', 'gård'],
                    feedbackOk: 'Rigtigt: »den lyse gård«.',
                    feedbackNo: 'Prøv igen: først »den«, så »lyse«, så »gård«.'
                }
            ]
        },
        {
            key: 'sted_tid',
            label: 'Inversion: Tid & sted (V2)',
            subLabel: 'Tid/sted først → verbum på plads 2',
            tasks: [
                {
                    id: 'gr3_st_1',
                    kind: 'v2_flip',
                    instruction: 'Flyt »Næste morgen« forrest - hvilken rækkefølge følger dansk V2?',
                    baseChunks: ['Tjenestefolkene', 'kom', 'ind i stuen', 'næste morgen'],
                    choices: [
                        { label: 'Næste morgen kom tjenestefolkene ind i stuen.', isCorrect: true },
                        { label: 'Næste morgen tjenestefolkene kom ind i stuen.', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt (V2): verbet »kom« bliver på plads 2 lige efter »Næste morgen«.',
                    feedbackNo: 'Husk V2: »kom« skal komme før »tjenestefolkene«.'
                },
                {
                    id: 'gr3_st_2',
                    kind: 'v2_flip',
                    instruction: 'Flyt »Til foråret« forrest (sætning 2) - hvor står verbet »planter«?',
                    baseChunks: ['De', 'planter', 'mig ude igen', 'til foråret'],
                    choices: [
                        { label: 'Til foråret de planter mig ude igen.', isCorrect: false },
                        { label: 'Til foråret planter de mig ude igen.', isCorrect: true }
                    ],
                    feedbackOk: 'Rigtigt (V2): »Til foråret planter de mig ude igen.« - »planter« står på plads 2.',
                    feedbackNo: 'Husk V2: verbet »planter« skal stå før »de«, når »Til foråret« åbner sætningen.'
                },
                {
                    id: 'gr3_st_3',
                    kind: 'v2_flip',
                    instruction: 'Flyt »Nu« forrest (sætning 6) - hvilken ordstilling er dansk V2?',
                    baseChunks: ['Livet', 'begynder', 'igen', 'nu'],
                    choices: [
                        { label: 'Nu begynder livet igen!', isCorrect: true },
                        { label: 'Nu livet begynder igen!', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt: »Nu begynder livet igen!« - verbet »begynder« står fast på plads 2.',
                    feedbackNo: 'Husk V2: »begynder« skal komme lige efter »Nu«.'
                },
                {
                    id: 'gr3_st_4',
                    kind: 'v2_flip',
                    instruction: 'Flyt »Da« forrest (sætning 8) - hvad sker der med verbet »sukkede«?',
                    baseChunks: ['Grantræet', 'sukkede', 'stille i forårssolen', 'da'],
                    choices: [
                        { label: 'Da grantræet sukkede stille i forårssolen.', isCorrect: false },
                        { label: 'Da sukkede grantræet stille i forårssolen.', isCorrect: true }
                    ],
                    feedbackOk: 'Rigtigt (inversion): »Da sukkede grantræet stille i forårssolen.« - her betyder »Da« »på det tidspunkt«, og verbet står på plads 2.',
                    feedbackNo: 'Husk V2: når tidsordet »Da« (= så / på det tidspunkt) står på plads 1, skal »sukkede« stå før »grantræet«.'
                },
                {
                    id: 'gr3_st_5',
                    kind: 'v2_flip',
                    instruction: 'Flyt hele tidsbisætningen »Da foråret endelig kom« forrest (sætning 5) - hvor står hovedsætningens verbum?',
                    baseChunks: ['Nogle mænd', 'åbnede', 'loftsdøren', 'da foråret endelig kom'],
                    choices: [
                        { label: 'Da foråret endelig kom, åbnede nogle mænd loftsdøren.', isCorrect: true },
                        { label: 'Da foråret endelig kom, nogle mænd åbnede loftsdøren.', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt: hele bisætningen er plads 1, så »åbnede« står på plads 2 lige efter kommaet.',
                    feedbackNo: 'Husk V2: hele »Da foråret endelig kom« tæller som plads 1 - derfor kommer »åbnede« før »nogle mænd«.'
                }
            ]
        },
        {
            key: 'uddybninger',
            label: 'Uddybninger',
            subLabel: 'der / hvor',
            tasks: [
                {
                    id: 'gr3_ud_1',
                    kind: 'fold_rel',
                    instruction: 'Klik på uddybningen for at folde den ind og ud. Kan hovedsætningen stå alene?',
                    mainBefore: 'En af de små drenge',
                    relClause: ', der havde danset rundt om træet til jul',
                    mainAfter: ', løb hen til grantræet.',
                    choices: [
                        { label: 'Ja - hovedsætningen giver stadig mening alene', isCorrect: true },
                        { label: 'Nej - hovedsætningen falder fra hinanden', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt. En relativsætning er en ekstra klods, man kan hægte på eller tage af.',
                    feedbackNo: 'Klik på klodsen for at skjule den - »En af de små drenge løb hen til grantræet.« virker helt fint alene.'
                }
            ]
        }
    ]
};

const SMOK_WAWELSKI_PARTS_BY_SCENE = {
    0: [
        {
            key: 'hvem_handling',
            label: 'Hvem & handling',
            subLabel: 'Subjekt & verbum på polsk',
            tasks: [
                {
                    id: 'sw1_hh_1',
                    kind: 'pick_chunk',
                    instruction: 'Klik på hele »Hvem«-klodsen (subjektet) i sætning 2:',
                    chunks: [
                        { text: 'W pięknym zamku', role: 'tid' },
                        { text: 'mieszkał', role: 'vrb' },
                        { text: 'mądry król Krak', role: 'sub', isCorrect: true }
                    ],
                    feedbackOk: 'Rigtigt: »mądry król Krak« er hele subjektet - derfor ender verbet »mieszkał« på hankønsendelsen -ł.',
                    feedbackNo: 'Prøv igen - hvem er det, der bor i slottet?'
                },
                {
                    id: 'sw1_hh_2',
                    kind: 'pick_chunk',
                    instruction: 'Klik på »Hvad«-klodsen (objektet) i sætning 6:',
                    chunks: [
                        { text: 'Smok', role: 'sub' },
                        { text: 'zjadał', role: 'vrb' },
                        { text: 'białe owce', role: 'np', isCorrect: true }
                    ],
                    feedbackOk: 'Rigtigt: »białe owce« er hele objekt-pakken for »zjadał«.',
                    feedbackNo: 'Prøv igen - hvad spiser dragen?'
                }
            ]
        },
        {
            key: 'navne_pakker',
            label: 'Navne-pakker',
            subLabel: 'Adjektiv + substantiv (køn)',
            tasks: [
                {
                    id: 'sw1_np_1',
                    kind: 'puzzle',
                    instruction: 'Saml navne-pakken i hankøn fra sætning 1:',
                    pieces: ['zamek', 'wysoki'],
                    answer: ['wysoki', 'zamek'],
                    feedbackOk: 'Rigtigt: »wysoki zamek« (adjektiv før substantiv, begge hankøn).',
                    feedbackNo: 'Prøv igen: først adjektivet »wysoki«, så substantivet »zamek«.'
                },
                {
                    id: 'sw1_np_2',
                    kind: 'puzzle',
                    instruction: 'Saml navne-pakken i hunkøn fra sætning 3:',
                    pieces: ['jaskinia', 'głęboka,', 'ciemna'],
                    answer: ['głęboka,', 'ciemna', 'jaskinia'],
                    feedbackOk: 'Rigtigt: »głęboka, ciemna jaskinia« - alle tre ord har hunkønsendelsen -a.',
                    feedbackNo: 'Prøv igen: »głęboka,« + »ciemna« + »jaskinia«.'
                },
                {
                    id: 'sw1_np_3',
                    kind: 'puzzle',
                    instruction: 'Saml navne-pakken i flertal fra sætning 7:',
                    pieces: ['drzwi', 'ciężkie'],
                    answer: ['ciężkie', 'drzwi'],
                    feedbackOk: 'Rigtigt: »ciężkie drzwi« (adjektiv i flertal med -e før substantivet).',
                    feedbackNo: 'Prøv igen: først »ciężkie«, så »drzwi«.'
                }
            ]
        },
        {
            key: 'sted_tid',
            label: 'Tid & sted',
            subLabel: 'Polsk ordstilling uden fast V2',
            tasks: [
                {
                    id: 'sw1_st_1',
                    kind: 'v2_flip',
                    instruction: 'På polsk har man IKKE tvungen V2 som på dansk! Hvilken sætning står der i teksten (sætning 5)?',
                    baseChunks: ['Codziennie rano', 'smok', 'wychodził', 'z ciemnej jaskini'],
                    choices: [
                        { label: 'Codziennie rano smok wychodził z ciemnej jaskini.', isCorrect: true },
                        { label: 'Codziennie rano wychodził z ciemnej jaskini smok zjadał.', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt! Læg mærke til kontrasten til dansk: »Codziennie rano smok wychodził« (Tid + Subjekt + Verbum - polsk tillader SV efter tidsled!).',
                    feedbackNo: 'Kig på sætning 5 i teksten: »Codziennie rano smok wychodził z ciemnej jaskini.«'
                }
            ]
        },
        {
            key: 'uddybninger',
            label: 'Sammenhæng',
            subLabel: 'bo / więc / ale / kiedy',
            tasks: [
                {
                    id: 'sw1_ud_1',
                    kind: 'pick_chunk',
                    instruction: 'Klik på hele årsags-leddet (indledt med »bo«) i sætning 6:',
                    chunks: [
                        { text: 'Był zawsze głodny,', role: 'sub' },
                        { text: 'bo zjadał białe owce z zielonego pola', role: 'ud', isCorrect: true }
                    ],
                    feedbackOk: 'Rigtigt: »bo zjadał białe owce z zielonego pola« forklarer årsagen til, at dragen var sulten.',
                    feedbackNo: 'Prøv igen - hvilket led begynder med »bo«?'
                }
            ]
        }
    ],
    1: [
        {
            key: 'hvem_handling',
            label: 'Hvem & handling',
            subLabel: 'Subjekt & verbum på polsk',
            tasks: [
                {
                    id: 'sw2_hh_1',
                    kind: 'pick_chunk',
                    instruction: 'Klik på hele »Hvem«-klodsen (subjektet) i sætningen fra Del 2:',
                    chunks: [
                        { text: 'Wieczorem', role: 'tid' },
                        { text: 'młody szewc Skuba', role: 'sub', isCorrect: true },
                        { text: 'położył', role: 'vrb' },
                        { text: 'białą owcę', role: 'np' }
                    ],
                    feedbackOk: 'Rigtigt: »młody szewc Skuba« (den unge skomager Skuba) er hele subjektet - derfor ender verbet »położył« (lagde) på hankønsendelsen -ł.',
                    feedbackNo: 'Prøv igen - hvem er det, der lægger fåret foran hulen?'
                },
                {
                    id: 'sw2_hh_2',
                    kind: 'pick_chunk',
                    instruction: 'Klik på »Hvad«-klodsen (objektet) i sætningen:',
                    chunks: [
                        { text: 'Skuba', role: 'sub' },
                        { text: 'położył', role: 'vrb' },
                        { text: 'białą owcę', role: 'np', isCorrect: true },
                        { text: 'przed ciemną jaskinią', role: 'tid' }
                    ],
                    feedbackOk: 'Rigtigt: »białą owcę« (et hvidt får) er objektet i akkusativ hunkøn (-ą / -ę) efter »położył« (lagde).',
                    feedbackNo: 'Prøv igen - hvad lagde Skuba foran den mørke hule?'
                }
            ]
        },
        {
            key: 'navne_pakker',
            label: 'Navne-pakker',
            subLabel: 'Adjektiv + substantiv (køn/kasus)',
            tasks: [
                {
                    id: 'sw2_np_1',
                    kind: 'puzzle',
                    instruction: 'Saml navne-pakken i hankøn (subjekt):',
                    pieces: ['Skuba', 'szewc', 'młody'],
                    answer: ['młody', 'szewc', 'Skuba'],
                    feedbackOk: 'Rigtigt: »młody szewc Skuba« (den unge skomager Skuba) - adjektivet »młody« står foran substantivet i hankøn.',
                    feedbackNo: 'Prøv igen: først adjektivet »młody« (ung), så »szewc« (skomager), så navnet »Skuba«.'
                },
                {
                    id: 'sw2_np_2',
                    kind: 'puzzle',
                    instruction: 'Saml objekt-pakken i akkusativ hunkøn (læg mærke til -ą og -ę):',
                    pieces: ['owcę', 'białą'],
                    answer: ['białą', 'owcę'],
                    feedbackOk: 'Rigtigt: »białą owcę« (et hvidt får) - i akkusativ hunkøn ender adjektivet på -ą og substantivet på -ę.',
                    feedbackNo: 'Prøv igen: først adjektivet »białą« (hvidt), så substantivet »owcę« (får).'
                },
                {
                    id: 'sw2_np_3',
                    kind: 'puzzle',
                    instruction: 'Saml stedpakken efter præpositionen »przed« (foran):',
                    pieces: ['jaskinią', 'przed', 'ciemną'],
                    answer: ['przed', 'ciemną', 'jaskinią'],
                    feedbackOk: 'Rigtigt: »przed ciemną jaskinią« (foran den mørke hule) - efter »przed« får begge hunkønsord endelsen -ą.',
                    feedbackNo: 'Prøv igen: præpositionen »przed« (foran) + »ciemną« (mørke) + »jaskinią« (hule).'
                }
            ]
        },
        {
            key: 'sted_tid',
            label: 'Tid & sted',
            subLabel: 'Polsk ordstilling uden fast V2',
            tasks: [
                {
                    id: 'sw2_st_1',
                    kind: 'v2_flip',
                    instruction: 'På polsk har man IKKE tvungen V2 som på dansk! Når »Wieczorem« (om aftenen) står først, hvilken sætning er rigtig?',
                    baseChunks: ['Skuba', 'położył', 'białą owcę przed jaskinią', 'Wieczorem'],
                    choices: [
                        { label: 'Wieczorem Skuba położył białą owcę przed jaskinią.', isCorrect: true },
                        { label: 'Wieczorem położył białą owcę Skuba przed jaskinią.', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt! »Wieczorem Skuba położył białą owcę przed jaskinią.« - Tid + Subjekt + Verbum (polsk tillader SV direkte efter tidsleddet).',
                    feedbackNo: 'Husk polsk ordstilling: efter »Wieczorem« (om aftenen) står subjektet »Skuba« lige foran verbet »położył« (lagde).'
                }
            ]
        },
        {
            key: 'uddybninger',
            label: 'Sammenhæng',
            subLabel: 'bo / i / ale / kiedy',
            tasks: [
                {
                    id: 'sw2_ud_1',
                    kind: 'pick_chunk',
                    instruction: 'Klik på hele årsags-leddet (indledt med »bo« = fordi):',
                    chunks: [
                        { text: 'Skuba nie użył miecza,', role: 'sub' },
                        { text: 'bo miał mądry plan z żółtą siarką', role: 'ud', isCorrect: true }
                    ],
                    feedbackOk: 'Rigtigt: »bo miał mądry plan z żółtą siarką« (fordi han havde en klog plan med gult svovl) forklarer årsagen.',
                    feedbackNo: 'Prøv igen - hvilket led begynder med bindeordet »bo« (fordi)?'
                },
                {
                    id: 'sw2_ud_2',
                    kind: 'merge_rel',
                    instruction: 'Flet de to handlinger sammen med det rigtige polske bindeord:',
                    leftSentence: 'Smok zobaczył białą owcę.',
                    rightSentence: 'Szybko ją zjadł.',
                    templateBefore: 'Smok zobaczył białą owcę ',
                    templateAfter: ' szybko ją zjadł.',
                    choices: [
                        { label: 'i', isCorrect: true },
                        { label: 'bo', isCorrect: false },
                        { label: 'ale', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt: »i« (og) kobler »zobaczył« (så) og »zjadł« (spiste) sammen i én sammenhængende handling.',
                    feedbackNo: 'Prøv igen - hvilket lille polsk bindeord betyder »og«?'
                }
            ]
        }
    ],
    2: [
        {
            key: 'hvem_handling',
            label: 'Hvem & handling',
            subLabel: 'Subjekt & verbum på polsk',
            tasks: [
                {
                    id: 'sw3_hh_1',
                    kind: 'pick_chunk',
                    instruction: 'Klik på hele »Hvem«-klodsen (subjektet) i sætningen fra Del 3:',
                    chunks: [
                        { text: 'Nad rzeką Wisłą', role: 'tid' },
                        { text: 'wielki smok', role: 'sub', isCorrect: true },
                        { text: 'pił', role: 'vrb' },
                        { text: 'zimną wodę', role: 'np' }
                    ],
                    feedbackOk: 'Rigtigt: »wielki smok« (den store drage) er subjektet - derfor har datidsverbet »pił« (drak) hankønsendelsen -ł.',
                    feedbackNo: 'Prøv igen - hvem er det, der drikker koldt vand ved Wisła?'
                },
                {
                    id: 'sw3_hh_2',
                    kind: 'pick_chunk',
                    instruction: 'Klik på »Hvad«-klodsen (objektet) i sætningen:',
                    chunks: [
                        { text: 'Smok', role: 'sub' },
                        { text: 'pił', role: 'vrb' },
                        { text: 'zimną wodę', role: 'np', isCorrect: true },
                        { text: 'nad rzeką Wisłą', role: 'tid' }
                    ],
                    feedbackOk: 'Rigtigt: »zimną wodę« (koldt vand) er hele objekt-pakken for »pił« (drak).',
                    feedbackNo: 'Prøv igen - hvad drak dragen ved floden?'
                }
            ]
        },
        {
            key: 'navne_pakker',
            label: 'Navne-pakker',
            subLabel: 'Adjektiv + substantiv (køn/kasus)',
            tasks: [
                {
                    id: 'sw3_np_1',
                    kind: 'puzzle',
                    instruction: 'Saml objekt-pakken i akkusativ hunkøn:',
                    pieces: ['wodę', 'zimną'],
                    answer: ['zimną', 'wodę'],
                    feedbackOk: 'Rigtigt: »zimną wodę« (koldt vand) - adjektivet »zimną« (-ą) står før substantivet »wodę« (-ę).',
                    feedbackNo: 'Prøv igen: først adjektivet »zimną« (koldt), så substantivet »wodę« (vand).'
                },
                {
                    id: 'sw3_np_2',
                    kind: 'puzzle',
                    instruction: 'Saml stedpakken efter præpositionen »nad« (ved):',
                    pieces: ['Wisłą', 'nad', 'rzeką'],
                    answer: ['nad', 'rzeką', 'Wisłą'],
                    feedbackOk: 'Rigtigt: »nad rzeką Wisłą« (ved floden Wisła) - efter »nad« får både »rzeką« og »Wisłą« endelsen -ą.',
                    feedbackNo: 'Prøv igen: præpositionen »nad« (ved) + »rzeką« (floden) + »Wisłą«.'
                },
                {
                    id: 'sw3_np_3',
                    kind: 'puzzle',
                    instruction: 'Saml navne-pakken i flertal fra fejringen i Kraków:',
                    pieces: ['ludzie', 'szczęśliwi'],
                    answer: ['szczęśliwi', 'ludzie'],
                    feedbackOk: 'Rigtigt: »szczęśliwi ludzie« (lykkelige mennesker) - adjektivet har person-flertalsendelsen -i foran »ludzie«.',
                    feedbackNo: 'Prøv igen: først adjektivet »szczęśliwi« (lykkelige), så substantivet »ludzie« (mennesker).'
                }
            ]
        },
        {
            key: 'sted_tid',
            label: 'Tid & sted',
            subLabel: 'Polsk ordstilling uden fast V2',
            tasks: [
                {
                    id: 'sw3_st_1',
                    kind: 'v2_flip',
                    instruction: 'Flyt stedpakken »Nad rzeką Wisłą« forrest. Hvilken sætning følger naturlig polsk ordstilling (uden tvungen V2)?',
                    baseChunks: ['Smok', 'pił', 'zimną wodę', 'Nad rzeką Wisłą'],
                    choices: [
                        { label: 'Nad rzeką Wisłą smok pił zimną wodę.', isCorrect: true },
                        { label: 'Nad rzeką Wisłą zimną wodę pił smok pił.', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt! »Nad rzeką Wisłą smok pił zimną wodę.« (Sted + Subjekt + Verbum + Objekt - polsk beholder SV efter stedleddet).',
                    feedbackNo: 'Prøv igen: efter »Nad rzeką Wisłą« (ved floden Wisła) kommer »smok« (dragen) + »pił« (drak) + »zimną wodę« (koldt vand).'
                }
            ]
        },
        {
            key: 'uddybninger',
            label: 'Sammenhæng',
            subLabel: 'więc / bo / ale / kiedy',
            tasks: [
                {
                    id: 'sw3_ud_1',
                    kind: 'pick_chunk',
                    instruction: 'Klik på hele følge-leddet (indledt med »więc« = derfor / så):',
                    chunks: [
                        { text: 'Smok wypił za dużo wody,', role: 'sub' },
                        { text: 'więc pękł z głośnym hukiem', role: 'ud', isCorrect: true }
                    ],
                    feedbackOk: 'Rigtigt: »więc pękł z głośnym hukiem« (så den sprængtes med et højt brag) viser følgen af, at dragen drak for meget vand.',
                    feedbackNo: 'Prøv igen - hvilket led begynder med bindeordet »więc« (derfor / så)?'
                },
                {
                    id: 'sw3_ud_2',
                    kind: 'merge_rel',
                    instruction: 'Flet de to sætninger sammen med det rigtige polske årsags-bindeord:',
                    leftSentence: 'Kraków znowu był bezpieczny.',
                    rightSentence: 'Mądry Skuba uratował miasto.',
                    templateBefore: 'Kraków znowu był bezpieczny, ',
                    templateAfter: ' mądry Skuba uratował miasto.',
                    choices: [
                        { label: 'bo', isCorrect: true },
                        { label: 'ale', isCorrect: false },
                        { label: 'lub', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt: »bo« (fordi) forklarer årsagen - »mądry Skuba uratował miasto« (kloge Skuba reddede byen).',
                    feedbackNo: 'Prøv igen - hvilket polsk bindeord betyder »fordi«?'
                }
            ]
        }
    ]
};

const BAZYLISZEK_PARTS_BY_SCENE = {
    0: [
        {
            key: 'hvem_handling',
            label: 'Hvem & handling',
            subLabel: 'Subjekt & verbum på polsk',
            tasks: [
                {
                    id: 'bz1_hh_1',
                    kind: 'pick_chunk',
                    instruction: 'Klik på hele »Hvem«-klodsen (subjektet) i sætningen fra Del 1:',
                    chunks: [
                        { text: 'Pod starym domem', role: 'tid' },
                        { text: 'straszny bazyliszek', role: 'sub', isCorrect: true },
                        { text: 'mieszkał', role: 'vrb' },
                        { text: 'w ciemnej piwnicy', role: 'tid' }
                    ],
                    feedbackOk: 'Rigtigt: »straszny bazyliszek« (den skræmmende basilisk) er hele subjektet - derfor ender datidsverbet »mieszkał« (boede) på hankønsendelsen -ł.',
                    feedbackNo: 'Prøv igen - hvem er det, der bor i den mørke kælder under det gamle hus?'
                },
                {
                    id: 'bz1_hh_2',
                    kind: 'pick_chunk',
                    instruction: 'Klik på hele »Hvad«-klodsen (objektet) i sætningen om borgernes frygt:',
                    chunks: [
                        { text: 'Mieszkańcy Starego Miasta', role: 'sub' },
                        { text: 'omijali', role: 'vrb' },
                        { text: 'tę mroczną uliczkę', role: 'np', isCorrect: true }
                    ],
                    feedbackOk: 'Rigtigt: »tę mroczną uliczkę« (denne mørke gyde) er objekt-pakken i akkusativ hunkøn (-ę / -ą / -ę) efter »omijali« (gik uden om).',
                    feedbackNo: 'Prøv igen - hvad gik indbyggerne i den gamle bydel uden om?'
                }
            ]
        },
        {
            key: 'navne_pakker',
            label: 'Navne-pakker',
            subLabel: 'Adjektiv + substantiv (køn/kasus)',
            tasks: [
                {
                    id: 'bz1_np_1',
                    kind: 'puzzle',
                    instruction: 'Saml navne-pakken i hankøn (subjekt):',
                    pieces: ['bazyliszek', 'straszny'],
                    answer: ['straszny', 'bazyliszek'],
                    feedbackOk: 'Rigtigt: »straszny bazyliszek« (en skræmmende basilisk) - adjektivet »straszny« (skræmmende) står foran substantivet i hankøn.',
                    feedbackNo: 'Prøv igen: først adjektivet »straszny« (skræmmende), så substantivet »bazyliszek« (basilisk).'
                },
                {
                    id: 'bz1_np_2',
                    kind: 'puzzle',
                    instruction: 'Saml stedpakken i lokativ hunkøn efter »w« (i):',
                    pieces: ['piwnicy', 'w', 'ciemnej'],
                    answer: ['w', 'ciemnej', 'piwnicy'],
                    feedbackOk: 'Rigtigt: »w ciemnej piwnicy« (i den mørke kælder) - i lokativ hunkøn ender adjektivet på -ej (»ciemnej«) og substantivet på -y (»piwnicy«).',
                    feedbackNo: 'Prøv igen: præpositionen »w« (i) + »ciemnej« (mørke) + »piwnicy« (kælder).'
                },
                {
                    id: 'bz1_np_3',
                    kind: 'puzzle',
                    instruction: 'Saml stedpakken i instrumentalis hankøn efter »pod« (under):',
                    pieces: ['domem', 'starym', 'pod'],
                    answer: ['pod', 'starym', 'domem'],
                    feedbackOk: 'Rigtigt: »pod starym domem« (under det gamle hus) - efter »pod« får hankønsadjektivet -ym og substantivet -em.',
                    feedbackNo: 'Prøv igen: præpositionen »pod« (under) + »starym« (gamle) + »domem« (hus).'
                }
            ]
        },
        {
            key: 'sted_tid',
            label: 'Tid & sted',
            subLabel: 'Polsk ordstilling uden fast V2',
            tasks: [
                {
                    id: 'bz1_st_1',
                    kind: 'v2_flip',
                    instruction: 'På polsk har man IKKE tvungen V2 som på dansk! Når »Pod starym domem« (under det gamle hus) står først, hvilken sætning er naturlig?',
                    baseChunks: ['Straszny bazyliszek', 'mieszkał', 'w ciemnej piwnicy', 'Pod starym domem'],
                    choices: [
                        { label: 'Pod starym domem straszny bazyliszek mieszkał w ciemnej piwnicy.', isCorrect: true },
                        { label: 'Pod starym domem w ciemnej piwnicy straszny mieszkał bazyliszek.', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt! »Pod starym domem straszny bazyliszek mieszkał w ciemnej piwnicy.« - Sted + Subjekt + Verbum (polsk tillader SV direkte efter stedleddet).',
                    feedbackNo: 'Husk polsk ordstilling: efter »Pod starym domem« (under det gamle hus) kommer subjektet »straszny bazyliszek« direkte foran verbet »mieszkał« (boede).'
                }
            ]
        },
        {
            key: 'uddybninger',
            label: 'Sammenhæng',
            subLabel: 'ponieważ / dlatego / który',
            tasks: [
                {
                    id: 'bz1_ud_1',
                    kind: 'pick_chunk',
                    instruction: 'Klik på hele årsags-leddet (indledt med »ponieważ« = fordi):',
                    chunks: [
                        { text: 'Nikt nie schodził na dół,', role: 'sub' },
                        { text: 'ponieważ spojrzenie potwora zamieniało ludzi w kamień', role: 'ud', isCorrect: true }
                    ],
                    feedbackOk: 'Rigtigt: »ponieważ spojrzenie potwora zamieniało ludzi w kamień« (fordi uhyrets blik forvandlede mennesker til sten) forklarer årsagen.',
                    feedbackNo: 'Prøv igen - hvilket led begynder med bindeordet »ponieważ« (fordi)?'
                },
                {
                    id: 'bz1_ud_2',
                    kind: 'merge_rel',
                    instruction: 'Flet de to sætninger sammen med det rigtige polske følge-bindeord (B1):',
                    leftSentence: 'W piwnicy czaił się groźny potwór.',
                    rightSentence: 'Uliczka była pusta nawet w dzień.',
                    templateBefore: 'W piwnicy czaił się groźny potwór, ',
                    templateAfter: ' uliczka była pusta nawet w dzień.',
                    choices: [
                        { label: 'dlatego', isCorrect: true },
                        { label: 'ponieważ', isCorrect: false },
                        { label: 'chociaż', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt: »dlatego« (derfor) viser konsekvensen - »uliczka była pusta« (gyden var tom).',
                    feedbackNo: 'Prøv igen - hvilket polsk bindeord betyder »derfor«?'
                }
            ]
        }
    ],
    1: [
        {
            key: 'hvem_handling',
            label: 'Hvem & handling',
            subLabel: 'Subjekt & verbum på polsk',
            tasks: [
                {
                    id: 'bz2_hh_1',
                    kind: 'pick_chunk',
                    instruction: 'Klik på hele »Hvem«-klodsen (subjektet) i sætningen fra Del 2:',
                    chunks: [
                        { text: 'Przed swoją twarzą', role: 'tid' },
                        { text: 'mądry chłopiec', role: 'sub', isCorrect: true },
                        { text: 'trzymał', role: 'vrb' },
                        { text: 'wielkie lustro', role: 'np' }
                    ],
                    feedbackOk: 'Rigtigt: »mądry chłopiec« (den kloge dreng) er hele subjektet - derfor har datidsverbet »trzymał« (holdt) hankønsendelsen -ł.',
                    feedbackNo: 'Prøv igen - hvem er det, der holder det store spejl foran sit ansigt?'
                },
                {
                    id: 'bz2_hh_2',
                    kind: 'pick_chunk',
                    instruction: 'Klik på hele »Hvad«-klodsen (objektet) i sætningen:',
                    chunks: [
                        { text: 'Mądry chłopiec', role: 'sub' },
                        { text: 'trzymał', role: 'vrb' },
                        { text: 'wielkie lustro', role: 'np', isCorrect: true },
                        { text: 'przed swoją twarzą', role: 'tid' }
                    ],
                    feedbackOk: 'Rigtigt: »wielkie lustro« (et stort spejl) er objektet i intetkøn for »trzymał« (holdt).',
                    feedbackNo: 'Prøv igen - hvad holdt den kloge dreng foran sit ansigt?'
                }
            ]
        },
        {
            key: 'navne_pakker',
            label: 'Navne-pakker',
            subLabel: 'Adjektiv + substantiv (køn/kasus)',
            tasks: [
                {
                    id: 'bz2_np_1',
                    kind: 'puzzle',
                    instruction: 'Saml objekt-pakken i intetkøn (læg mærke til -e og -o):',
                    pieces: ['lustro', 'wielkie'],
                    answer: ['wielkie', 'lustro'],
                    feedbackOk: 'Rigtigt: »wielkie lustro« (et stort spejl) - intetkøn har -e/-ie på adjektivet og -o på substantivet.',
                    feedbackNo: 'Prøv igen: først adjektivet »wielkie« (stort), så substantivet »lustro« (spejl).'
                },
                {
                    id: 'bz2_np_2',
                    kind: 'puzzle',
                    instruction: 'Saml stedpakken efter præpositionen »przed« (foran):',
                    pieces: ['twarzą', 'przed', 'swoją'],
                    answer: ['przed', 'swoją', 'twarzą'],
                    feedbackOk: 'Rigtigt: »przed swoją twarzą« (foran sit eget ansigt) - »swoją« (sit eget) og »twarzą« (ansigt) får instrumentalis-endelsen -ą efter »przed«.',
                    feedbackNo: 'Prøv igen: præpositionen »przed« (foran) + »swoją« (sit) + »twarzą« (ansigt).'
                },
                {
                    id: 'bz2_np_3',
                    kind: 'puzzle',
                    instruction: 'Saml navne-pakken i hankøn (subjekt):',
                    pieces: ['chłopiec', 'mądry'],
                    answer: ['mądry', 'chłopiec'],
                    feedbackOk: 'Rigtigt: »mądry chłopiec« (den kloge dreng) - adjektivet »mądry« (klog) står foran »chłopiec« (dreng).',
                    feedbackNo: 'Prøv igen: først »mądry« (klog), så »chłopiec« (dreng).'
                }
            ]
        },
        {
            key: 'sted_tid',
            label: 'Tid & sted',
            subLabel: 'Polsk ordstilling uden fast V2',
            tasks: [
                {
                    id: 'bz2_st_1',
                    kind: 'v2_flip',
                    instruction: 'Flyt stedpakken »Przed swoją twarzą« forrest. Hvilken sætning følger naturlig polsk ordstilling (uden tvungen V2)?',
                    baseChunks: ['Mądry chłopiec', 'trzymał', 'wielkie lustro', 'Przed swoją twarzą'],
                    choices: [
                        { label: 'Przed swoją twarzą mądry chłopiec trzymał wielkie lustro.', isCorrect: true },
                        { label: 'Przed swoją twarzą wielkie lustro trzymał mądry trzymał.', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt! »Przed swoją twarzą mądry chłopiec trzymał wielkie lustro.« (Sted + Subjekt + Verbum + Objekt).',
                    feedbackNo: 'Prøv igen: efter »Przed swoją twarzą« (foran sit ansigt) kommer »mądry chłopiec« (den kloge dreng) + »trzymał« (holdt) + »wielkie lustro« (et stort spejl).'
                }
            ]
        },
        {
            key: 'uddybninger',
            label: 'Sammenhæng',
            subLabel: 'chociaż / żeby / kiedy',
            tasks: [
                {
                    id: 'bz2_ud_1',
                    kind: 'pick_chunk',
                    instruction: 'Klik på hele hensigts-leddet (indledt med »żeby« = for at):',
                    chunks: [
                        { text: 'Maciek zabrał wielkie lustro,', role: 'sub' },
                        { text: 'żeby pokonać bazyliszka jego własną bronią', role: 'ud', isCorrect: true }
                    ],
                    feedbackOk: 'Rigtigt: »żeby pokonać bazyliszka jego własną bronią« (for at besejre basilisken med dens eget våben) angiver hensigten.',
                    feedbackNo: 'Prøv igen - hvilket led begynder med bindeordet »żeby« (for at)?'
                },
                {
                    id: 'bz2_ud_2',
                    kind: 'merge_rel',
                    instruction: 'Flet de to sætninger sammen med det rigtige polske indrømmelses-bindeord (B1):',
                    leftSentence: 'W piwnicy było bardzo ciemno.',
                    rightSentence: 'Chłopiec nie cofnął się ani o krok.',
                    templateBefore: '',
                    templateAfter: ' w piwnicy było bardzo ciemno, chłopiec nie cofnął się ani o krok.',
                    choices: [
                        { label: 'Chociaż', isCorrect: true },
                        { label: 'Ponieważ', isCorrect: false },
                        { label: 'Dlatego', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt: »Chociaż« (selvom) skaber kontrasten - »nie cofnął się ani o krok« (han veg ikke et eneste skridt tilbage).',
                    feedbackNo: 'Prøv igen - hvilket polsk bindeord betyder »selvom«?'
                }
            ]
        }
    ],
    2: [
        {
            key: 'hvem_handling',
            label: 'Hvem & handling',
            subLabel: 'Subjekt & verbum på polsk',
            tasks: [
                {
                    id: 'bz3_hh_1',
                    kind: 'pick_chunk',
                    instruction: 'Klik på hele »Hvem«-klodsen (subjektet) i sætningen fra Del 3:',
                    chunks: [
                        { text: 'Na jasnym rynku', role: 'tid' },
                        { text: 'cała Warszawa', role: 'sub', isCorrect: true },
                        { text: 'świętowała', role: 'vrb' },
                        { text: 'odwagę Maćka', role: 'np' }
                    ],
                    feedbackOk: 'Rigtigt: »cała Warszawa« (hele Warszawa) er subjektet i hunkøn - derfor ender datidsverbet »świętowała« (fejrede) på hunkønsendelsen -ła.',
                    feedbackNo: 'Prøv igen - hvem er det, der fejrer Macieks mod på det lyse torv?'
                },
                {
                    id: 'bz3_hh_2',
                    kind: 'pick_chunk',
                    instruction: 'Klik på hele »Hvad«-klodsen (objektet) i sætningen:',
                    chunks: [
                        { text: 'Cała Warszawa', role: 'sub' },
                        { text: 'świętowała', role: 'vrb' },
                        { text: 'odwagę Maćka', role: 'np', isCorrect: true },
                        { text: 'na jasnym rynku', role: 'tid' }
                    ],
                    feedbackOk: 'Rigtigt: »odwagę Maćka« (Macieks mod) er objektet - »odwagę« står i akkusativ hunkøn (-ę) og »Maćka« i genitiv (ejefald).',
                    feedbackNo: 'Prøv igen - hvad fejrede hele Warszawa på det lyse torv?'
                }
            ]
        },
        {
            key: 'navne_pakker',
            label: 'Navne-pakker',
            subLabel: 'Adjektiv + substantiv (køn/kasus)',
            tasks: [
                {
                    id: 'bz3_np_1',
                    kind: 'puzzle',
                    instruction: 'Saml stedpakken i lokativ hankøn efter »na« (på):',
                    pieces: ['rynku', 'na', 'jasnym'],
                    answer: ['na', 'jasnym', 'rynku'],
                    feedbackOk: 'Rigtigt: »na jasnym rynku« (på det lyse torv) - i lokativ hankøn får adjektivet -ym (»jasnym«) og substantivet -u (»rynku«).',
                    feedbackNo: 'Prøv igen: præpositionen »na« (på) + »jasnym« (lyse) + »rynku« (torv).'
                },
                {
                    id: 'bz3_np_2',
                    kind: 'puzzle',
                    instruction: 'Saml objekt-pakken med ejefald (hvem tilhører modet?):',
                    pieces: ['Maćka', 'odwagę'],
                    answer: ['odwagę', 'Maćka'],
                    feedbackOk: 'Rigtigt: »odwagę Maćka« (Macieks mod) - på polsk står ejeren i genitiv (»Maćka«) lige efter tingen (»odwagę«).',
                    feedbackNo: 'Prøv igen: først »odwagę« (modet), så »Maćka« (Macieks).'
                },
                {
                    id: 'bz3_np_3',
                    kind: 'puzzle',
                    instruction: 'Saml subjekt-pakken i hunkøn (læg mærke til -a på begge ord):',
                    pieces: ['Warszawa', 'cała'],
                    answer: ['cała', 'Warszawa'],
                    feedbackOk: 'Rigtigt: »cała Warszawa« (hele Warszawa) - både »cała« og »Warszawa« er hunkøn, og styrer »świętowała« (-ła).',
                    feedbackNo: 'Prøv igen: først »cała« (hele), så »Warszawa«.'
                }
            ]
        },
        {
            key: 'sted_tid',
            label: 'Tid & sted',
            subLabel: 'Polsk ordstilling uden fast V2',
            tasks: [
                {
                    id: 'bz3_st_1',
                    kind: 'v2_flip',
                    instruction: 'Flyt stedpakken »Na jasnym rynku« forrest. Hvilken sætning følger naturlig polsk ordstilling (uden tvungen V2)?',
                    baseChunks: ['Cała Warszawa', 'świętowała', 'odwagę Maćka', 'Na jasnym rynku'],
                    choices: [
                        { label: 'Na jasnym rynku cała Warszawa świętowała odwagę Maćka.', isCorrect: true },
                        { label: 'Na jasnym rynku odwagę Maćka cała świętowała Warszawa.', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt! »Na jasnym rynku cała Warszawa świętowała odwagę Maćka.« (Sted + Subjekt + Verbum + Objekt - polsk beholder SV efter stedleddet).',
                    feedbackNo: 'Prøv igen: efter »Na jasnym rynku« (på det lyse torv) kommer »cała Warszawa« (hele Warszawa) + »świętowała« (fejrede) + »odwagę Maćka« (Macieks mod).'
                }
            ]
        },
        {
            key: 'uddybninger',
            label: 'Sammenhæng',
            subLabel: 'kiedy / ponieważ / który',
            tasks: [
                {
                    id: 'bz3_ud_1',
                    kind: 'pick_chunk',
                    instruction: 'Klik på hele tids-leddet (indledt med »kiedy« = da):',
                    chunks: [
                        { text: 'Kiedy potwór zobaczył własne odbicie,', role: 'ud', isCorrect: true },
                        { text: 'natychmiast zamienił się w zimny kamień', role: 'sub' }
                    ],
                    feedbackOk: 'Rigtigt: »Kiedy potwór zobaczył własne odbicie« (da uhyret så sit eget spejlbillede) sætter tidspunktet for forvandlingen.',
                    feedbackNo: 'Prøv igen - hvilket led begynder med bindeordet »Kiedy« (da)?'
                },
                {
                    id: 'bz3_ud_2',
                    kind: 'merge_rel',
                    instruction: 'Flet de to sætninger sammen med det rigtige polske årsags-bindeord (B1):',
                    leftSentence: 'Ludzie znowu spacerowali spokojnie po mieście.',
                    rightSentence: 'Strach przed bazyliszkiem zniknął na zawsze.',
                    templateBefore: 'Ludzie znowu spacerowali spokojnie po mieście, ',
                    templateAfter: ' strach przed bazyliszkiem zniknął na zawsze.',
                    choices: [
                        { label: 'ponieważ', isCorrect: true },
                        { label: 'chociaż', isCorrect: false },
                        { label: 'żeby', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt: »ponieważ« (fordi) forklarer årsagen - »strach ... zniknął na zawsze« (frygten forsvandt for altid).',
                    feedbackNo: 'Prøv igen - hvilket polsk bindeord betyder »fordi«?'
                }
            ]
        }
    ]
};

const LECH_CZECH_RUS_PARTS_BY_SCENE = {
    0: [
        {
            key: 'hvem_handling',
            label: 'Hvem & handling',
            subLabel: 'Subjekt & verbum (B2–C1)',
            tasks: [
                {
                    id: 'lcr1_hh_1',
                    kind: 'pick_chunk',
                    instruction: 'Klik på hele »Hvem«-klodsen (subjektet i mandlig flertal) i sætningen fra Del 1:',
                    chunks: [
                        { text: 'Wśród puszcz', role: 'tid' },
                        { text: 'trzej bracia', role: 'sub', isCorrect: true },
                        { text: 'szukali', role: 'vrb' },
                        { text: 'własnej ojczyzny', role: 'np' }
                    ],
                    feedbackOk: 'Rigtigt: »trzej bracia« (de tre brødre) er subjektet i mandlig flertal (męskoosobowy) - derfor ender datidsverbet »szukali« (søgte) på -li.',
                    feedbackNo: 'Prøv igen - hvem er det, der søger et eget fædreland blandt urskovene?'
                },
                {
                    id: 'lcr1_hh_2',
                    kind: 'pick_chunk',
                    instruction: 'Klik på hele »Hvad«-klodsen (objektet i genitiv efter »szukali« = søgte efter):',
                    chunks: [
                        { text: 'Trzej bracia', role: 'sub' },
                        { text: 'szukali', role: 'vrb' },
                        { text: 'własnej ojczyzny', role: 'np', isCorrect: true },
                        { text: 'wśród puszcz', role: 'tid' }
                    ],
                    feedbackOk: 'Rigtigt: »własnej ojczyzny« (et eget fædreland) er objektet - verbet »szukać« (søge) styrer altid genitiv (-ej / -y i hunkøn).',
                    feedbackNo: 'Prøv igen - hvad søgte de tre brødre blandt urskovene?'
                }
            ]
        },
        {
            key: 'navne_pakker',
            label: 'Navne-pakker',
            subLabel: 'Kasus & styring (B2–C1)',
            tasks: [
                {
                    id: 'lcr1_np_1',
                    kind: 'puzzle',
                    instruction: 'Saml subjekt-pakken i mandlig flertal (talord + substantiv):',
                    pieces: ['bracia', 'trzej'],
                    answer: ['trzej', 'bracia'],
                    feedbackOk: 'Rigtigt: »trzej bracia« (de tre brødre) - talordet »trzej« bruges specifikt om mænd/personer i nominativ flertal og styrer flertalsverbet »szukali« (-li).',
                    feedbackNo: 'Prøv igen: først talordet »trzej« (tre), så substantivet »bracia« (brødre).'
                },
                {
                    id: 'lcr1_np_2',
                    kind: 'puzzle',
                    instruction: 'Saml objekt-pakken i genitiv hunkøn (efter »szukali« = søgte):',
                    pieces: ['ojczyzny', 'własnej'],
                    answer: ['własnej', 'ojczyzny'],
                    feedbackOk: 'Rigtigt: »własnej ojczyzny« (et eget fædreland) - i genitiv hunkøn får adjektivet -ej (»własnej«) og substantivet -y (»ojczyzny«).',
                    feedbackNo: 'Prøv igen: først »własnej« (eget), så »ojczyzny« (fædreland).'
                },
                {
                    id: 'lcr1_np_3',
                    kind: 'puzzle',
                    instruction: 'Saml stedpakken i genitiv flertal efter »wśród« (blandt):',
                    pieces: ['puszcz', 'wśród'],
                    answer: ['wśród', 'puszcz'],
                    feedbackOk: 'Rigtigt: »wśród puszcz« (blandt urskovene) - præpositionen »wśród« styrer altid genitiv, og »puszcz« er genitiv flertal af »puszcza« (urskov).',
                    feedbackNo: 'Prøv igen: først præpositionen »wśród« (blandt), så »puszcz« (urskovene).'
                }
            ]
        },
        {
            key: 'sted_tid',
            label: 'Tid & sted',
            subLabel: 'Polsk ordstilling uden fast V2',
            tasks: [
                {
                    id: 'lcr1_st_1',
                    kind: 'v2_flip',
                    instruction: 'På polsk har man IKKE tvungen V2 som på dansk! Når »Wśród puszcz« (blandt urskovene) står først, hvilken sætning følger naturlig polsk ordstilling?',
                    baseChunks: ['Trzej bracia', 'szukali', 'własnej ojczyzny', 'Wśród puszcz'],
                    choices: [
                        { label: 'Wśród puszcz trzej bracia szukali własnej ojczyzny.', isCorrect: true },
                        { label: 'Wśród puszcz własnej szukali trzej ojczyzny bracia.', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt! »Wśród puszcz trzej bracia szukali własnej ojczyzny.« - Sted + Subjekt + Verbum + Objekt (polsk beholder SV efter stedleddet).',
                    feedbackNo: 'Husk polsk ordstilling: efter »Wśród puszcz« (blandt urskovene) kommer subjektet »trzej bracia« direkte foran verbet »szukali« (søgte).'
                }
            ]
        },
        {
            key: 'uddybninger',
            label: 'Sammenhæng',
            subLabel: 'aby / dopóki / zanim (B2–C1)',
            tasks: [
                {
                    id: 'lcr1_ud_1',
                    kind: 'pick_chunk',
                    instruction: 'Klik på hele hensigts-leddet (indledt med »aby« = for at):',
                    chunks: [
                        { text: 'Bracia wyruszyli w nieznane,', role: 'sub' },
                        { text: 'aby odnaleźć ziemię zdolną wyżywić ich ludy', role: 'ud', isCorrect: true }
                    ],
                    feedbackOk: 'Rigtigt: »aby odnaleźć ziemię zdolną wyżywić ich ludy« (for at finde et land, der kunne brødføde deres folk) angiver målet med vandringen.',
                    feedbackNo: 'Prøv igen - hvilket led begynder med bindeordet »aby« (for at)?'
                },
                {
                    id: 'lcr1_ud_2',
                    kind: 'merge_rel',
                    instruction: 'Flet de to sætninger sammen med det rigtige polske kontrast-bindeord (B2–C1):',
                    leftSentence: 'Wędrówka przez bezkresne bory była wyczerpująca.',
                    rightSentence: 'Żaden z braci nie zwątpił w sens wyprawy.',
                    templateBefore: '',
                    templateAfter: ' wędrówka przez bezkresne bory była wyczerpująca, żaden z braci nie zwątpił w sens wyprawy.',
                    choices: [
                        { label: 'Mimo że', isCorrect: true },
                        { label: 'Ponieważ', isCorrect: false },
                        { label: 'Zanim', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt: »Mimo że« (selvom / til trods for at) skaber den skarpe B2–C1-kontrast til »nie zwątpił« (tvivlede ikke).',
                    feedbackNo: 'Prøv igen - hvilket polsk bindeord betyder »selvom / til trods for at«?'
                }
            ]
        }
    ],
    1: [
        {
            key: 'hvem_handling',
            label: 'Hvem & handling',
            subLabel: 'Subjekt & refleksivt verbum',
            tasks: [
                {
                    id: 'lcr2_hh_1',
                    kind: 'pick_chunk',
                    instruction: 'Klik på hele »Hvem«-klodsen (subjektet) i sætningen fra Del 2:',
                    chunks: [
                        { text: 'O zachodzie słońca', role: 'tid' },
                        { text: 'biały orzeł', role: 'sub', isCorrect: true },
                        { text: 'unosił się', role: 'vrb' },
                        { text: 'nad starym dębem', role: 'tid' }
                    ],
                    feedbackOk: 'Rigtigt: »biały orzeł« (den hvide ørn) er subjektet i hankøn - derfor har datidsverbet »unosił się« (svævede) hankønsendelsen -ł.',
                    feedbackNo: 'Prøv igen - hvem er det, der svæver over den gamle eg ved solnedgang?'
                },
                {
                    id: 'lcr2_hh_2',
                    kind: 'pick_chunk',
                    instruction: 'Klik på hele sted-klodsen (hvor svævede ørnen?) i sætningen:',
                    chunks: [
                        { text: 'Biały orzeł', role: 'sub' },
                        { text: 'unosił się', role: 'vrb' },
                        { text: 'nad starym dębem', role: 'tid', isCorrect: true },
                        { text: 'o zachodzie słońca', role: 'tid' }
                    ],
                    feedbackOk: 'Rigtigt: »nad starym dębem« (over den gamle eg) angiver stedet i instrumentalis hankøn (-ym / -em) efter »nad« (over).',
                    feedbackNo: 'Prøv igen - hvor over landskabet svævede den hvide ørn?'
                }
            ]
        },
        {
            key: 'navne_pakker',
            label: 'Navne-pakker',
            subLabel: 'Instrumentalis & lokativ (B2–C1)',
            tasks: [
                {
                    id: 'lcr2_np_1',
                    kind: 'puzzle',
                    instruction: 'Saml stedpakken i instrumentalis hankøn efter »nad« (over):',
                    pieces: ['dębem', 'starym', 'nad'],
                    answer: ['nad', 'starym', 'dębem'],
                    feedbackOk: 'Rigtigt: »nad starym dębem« (over den gamle eg) - efter »nad« får hankønsadjektivet -ym (»starym«) og substantivet -em (»dębem«).',
                    feedbackNo: 'Prøv igen: præpositionen »nad« (over) + »starym« (gamle) + »dębem« (eg).'
                },
                {
                    id: 'lcr2_np_2',
                    kind: 'puzzle',
                    instruction: 'Saml tidsudtrykket i lokativ + genitiv (ved solnedgang):',
                    pieces: ['słońca', 'o', 'zachodzie'],
                    answer: ['o', 'zachodzie', 'słońca'],
                    feedbackOk: 'Rigtigt: »o zachodzie słońca« (ved solnedgang) - »o« styrer lokativ (»zachodzie«), og »słońca« (solens) står i genitiv.',
                    feedbackNo: 'Prøv igen: præpositionen »o« (ved) + »zachodzie« (nedgang) + »słońca« (solens).'
                },
                {
                    id: 'lcr2_np_3',
                    kind: 'puzzle',
                    instruction: 'Saml subjekt-pakken i hankøn (adjektiv + substantiv):',
                    pieces: ['orzeł', 'biały'],
                    answer: ['biały', 'orzeł'],
                    feedbackOk: 'Rigtigt: »biały orzeł« (en hvid ørn) - adjektivet »biały« (hvid) står foran »orzeł« (ørn) i hankøn nominativ.',
                    feedbackNo: 'Prøv igen: først »biały« (hvid), så »orzeł« (ørn).'
                }
            ]
        },
        {
            key: 'sted_tid',
            label: 'Tid & sted',
            subLabel: 'Polsk ordstilling uden fast V2',
            tasks: [
                {
                    id: 'lcr2_st_1',
                    kind: 'v2_flip',
                    instruction: 'Flyt tidsleddet »O zachodzie słońca« forrest. Hvilken sætning følger naturlig polsk ordstilling (uden tvungen V2)?',
                    baseChunks: ['Biały orzeł', 'unosił się', 'nad starym dębem', 'O zachodzie słońca'],
                    choices: [
                        { label: 'O zachodzie słońca biały orzeł unosił się nad starym dębem.', isCorrect: true },
                        { label: 'O zachodzie słońca nad starym biały dębem unosił się orzeł.', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt! »O zachodzie słońca biały orzeł unosił się nad starym dębem.« (Tid + Subjekt + Verbum + Sted).',
                    feedbackNo: 'Prøv igen: efter »O zachodzie słońca« (ved solnedgang) kommer »biały orzeł« (den hvide ørn) + »unosił się« (svævede) + »nad starym dębem« (over den gamle eg).'
                }
            ]
        },
        {
            key: 'uddybninger',
            label: 'Sammenhæng',
            subLabel: 'gdy / skoro / na tle (B2–C1)',
            tasks: [
                {
                    id: 'lcr2_ud_1',
                    kind: 'pick_chunk',
                    instruction: 'Klik på hele tids-leddet (indledt med »gdy« = da/idet):',
                    chunks: [
                        { text: 'Gdy ptak rozpostarł skrzydła na tle purpurowego nieba,', role: 'ud', isCorrect: true },
                        { text: 'Lech rozpoznał w tym widoku pomyślny znak', role: 'sub' }
                    ],
                    feedbackOk: 'Rigtigt: »Gdy ptak rozpostarł skrzydła na tle purpurowego nieba« (da fuglen bredte vingerne ud mod den purpurrøde himmel) sætter øjeblikket for Lechs erkendelse.',
                    feedbackNo: 'Prøv igen - hvilket led begynder med bindeordet »Gdy« (da)?'
                },
                {
                    id: 'lcr2_ud_2',
                    kind: 'merge_rel',
                    instruction: 'Flet de to sætninger sammen med det rigtige polske årsags-bindeord (B2–C1):',
                    leftSentence: 'Lech postanowił zakończyć tułaczkę właśnie na tej polanie.',
                    rightSentence: 'Ujrzał gniazdo orła jako zapowiedź trwałej przyszłości.',
                    templateBefore: 'Lech postanowił zakończyć tułaczkę właśnie na tej polanie, ',
                    templateAfter: ' ujrzał gniazdo orła jako zapowiedź trwałej przyszłości.',
                    choices: [
                        { label: 'ponieważ', isCorrect: true },
                        { label: 'chociaż', isCorrect: false },
                        { label: 'zanim', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt: »ponieważ« (fordi) forklarer begrundelsen - »ujrzał gniazdo orła« (han fik øje på ørnens rede).',
                    feedbackNo: 'Prøv igen - hvilket polsk bindeord betyder »fordi«?'
                }
            ]
        }
    ],
    2: [
        {
            key: 'hvem_handling',
            label: 'Hvem & handling',
            subLabel: 'Subjekt & fuldendt verbum',
            tasks: [
                {
                    id: 'lcr3_hh_1',
                    kind: 'pick_chunk',
                    instruction: 'Klik på hele »Hvem«-klodsen (subjektet) i sætningen fra Del 3:',
                    chunks: [
                        { text: 'Na zielonym wzgórzu', role: 'tid' },
                        { text: 'mądry Lech', role: 'sub', isCorrect: true },
                        { text: 'założył', role: 'vrb' },
                        { text: 'gród Gniezno', role: 'np' }
                    ],
                    feedbackOk: 'Rigtigt: »mądry Lech« (den kloge Lech) er subjektet i hankøn - derfor har det perfektive datidsverbum »założył« (grundlagde) endelsen -ł.',
                    feedbackNo: 'Prøv igen - hvem er det, der grundlægger borgen Gniezno på den grønne høj?'
                },
                {
                    id: 'lcr3_hh_2',
                    kind: 'pick_chunk',
                    instruction: 'Klik på hele »Hvad«-klodsen (objektet) i sætningen:',
                    chunks: [
                        { text: 'Mądry Lech', role: 'sub' },
                        { text: 'założył', role: 'vrb' },
                        { text: 'gród Gniezno', role: 'np', isCorrect: true },
                        { text: 'na zielonym wzgórzu', role: 'tid' }
                    ],
                    feedbackOk: 'Rigtigt: »gród Gniezno« (borgen Gniezno) er objektet for »założył« (grundlagde) - navnet »Gniezno« er afledt af »gniazdo« (rede).',
                    feedbackNo: 'Prøv igen - hvad grundlagde den kloge Lech på den grønne høj?'
                }
            ]
        },
        {
            key: 'navne_pakker',
            label: 'Navne-pakker',
            subLabel: 'Lokativ intetkøn & apposition',
            tasks: [
                {
                    id: 'lcr3_np_1',
                    kind: 'puzzle',
                    instruction: 'Saml stedpakken i lokativ intetkøn efter »na« (på):',
                    pieces: ['wzgórzu', 'na', 'zielonym'],
                    answer: ['na', 'zielonym', 'wzgórzu'],
                    feedbackOk: 'Rigtigt: »na zielonym wzgórzu« (på den grønne høj) - i lokativ intetkøn får adjektivet -ym (»zielonym«) og substantivet -u (»wzgórzu«).',
                    feedbackNo: 'Prøv igen: præpositionen »na« (på) + »zielonym« (grønne) + »wzgórzu« (høj).'
                },
                {
                    id: 'lcr3_np_2',
                    kind: 'puzzle',
                    instruction: 'Saml objekt-pakken (substantiv + egennavn):',
                    pieces: ['Gniezno', 'gród'],
                    answer: ['gród', 'Gniezno'],
                    feedbackOk: 'Rigtigt: »gród Gniezno« (borgen Gniezno) - på polsk står fællesnavnet »gród« (borg/befæstet by) foran egennavnet »Gniezno«.',
                    feedbackNo: 'Prøv igen: først »gród« (borgen), så »Gniezno«.'
                },
                {
                    id: 'lcr3_np_3',
                    kind: 'puzzle',
                    instruction: 'Saml subjekt-pakken i hankøn (adjektiv + egennavn):',
                    pieces: ['Lech', 'mądry'],
                    answer: ['mądry', 'Lech'],
                    feedbackOk: 'Rigtigt: »mądry Lech« (den kloge Lech) - adjektivet »mądry« (klog) står foran navnet og styrer »założył« (-ł).',
                    feedbackNo: 'Prøv igen: først »mądry« (klog), så »Lech«.'
                }
            ]
        },
        {
            key: 'sted_tid',
            label: 'Tid & sted',
            subLabel: 'Polsk ordstilling uden fast V2',
            tasks: [
                {
                    id: 'lcr3_st_1',
                    kind: 'v2_flip',
                    instruction: 'Flyt stedpakken »Na zielonym wzgórzu« forrest. Hvilken sætning følger naturlig polsk ordstilling (uden tvungen V2)?',
                    baseChunks: ['Mądry Lech', 'założył', 'gród Gniezno', 'Na zielonym wzgórzu'],
                    choices: [
                        { label: 'Na zielonym wzgórzu mądry Lech założył gród Gniezno.', isCorrect: true },
                        { label: 'Na zielonym wzgórzu gród założył mądry Gniezno Lech.', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt! »Na zielonym wzgórzu mądry Lech założył gród Gniezno.« (Sted + Subjekt + Verbum + Objekt - polsk beholder SV efter stedleddet).',
                    feedbackNo: 'Prøv igen: efter »Na zielonym wzgórzu« (på den grønne høj) kommer »mądry Lech« (den kloge Lech) + »założył« (grundlagde) + »gród Gniezno« (borgen Gniezno).'
                }
            ]
        },
        {
            key: 'uddybninger',
            label: 'Sammenhæng',
            subLabel: 'podczas gdy / stąd / który (B2–C1)',
            tasks: [
                {
                    id: 'lcr3_ud_1',
                    kind: 'pick_chunk',
                    instruction: 'Klik på hele kontrast-leddet (indledt med »podczas gdy« = mens/hvorimod):',
                    chunks: [
                        { text: 'Lech osiadł na północy,', role: 'sub' },
                        { text: 'podczas gdy Czech i Rus powiedli swe plemiona na południe i wschód', role: 'ud', isCorrect: true }
                    ],
                    feedbackOk: 'Rigtigt: »podczas gdy Czech i Rus powiedli swe plemiona na południe i wschód« (hvorimod Czech og Rus førte deres stammer mod syd og øst) modstiller brødrenes veje.',
                    feedbackNo: 'Prøv igen - hvilket led begynder med bindeordet »podczas gdy« (mens / hvorimod)?'
                },
                {
                    id: 'lcr3_ud_2',
                    kind: 'merge_rel',
                    instruction: 'Flet de to sætninger sammen med det rigtige polske følge-bindeord (B2–C1):',
                    leftSentence: 'Biały orzeł w czerwieni nieba stał się znakiem rozpoznawczym rodu.',
                    rightSentence: 'Do dziś pozostaje on godłem Polski.',
                    templateBefore: 'Biały orzeł w czerwieni nieba stał się znakiem rozpoznawczym rodu, ',
                    templateAfter: ' do dziś pozostaje on godłem Polski.',
                    choices: [
                        { label: 'dlatego', isCorrect: true },
                        { label: 'chociaż', isCorrect: false },
                        { label: 'zanim', isCorrect: false }
                    ],
                    feedbackOk: 'Rigtigt: »dlatego« (derfor) forbinder årsagen med resultatet - »do dziś pozostaje on godłem Polski« (til i dag forbliver den Polens rigsvåben).',
                    feedbackNo: 'Prøv igen - hvilket polsk bindeord betyder »derfor«?'
                }
            ]
        }
    ]
};

export function createSentencePartsLab({ storyId = 'klods_hans', sceneIndex = 0, level = 'a2', onHighlightParts = null } = {}) {
    if (!document.getElementById('kh-parts-lab-styles')) {
        const st = document.createElement('style');
        st.id = 'kh-parts-lab-styles';
        st.textContent = `
            .kh-parts-lab {
                display: flex;
                flex-direction: column;
                gap: 0.9rem;
            }
            .kh-parts-subtabs {
                display: flex;
                flex-wrap: wrap;
                gap: 0.45rem;
            }
            .kh-parts-tab {
                background: #1a212b;
                border: 1px solid rgba(203, 213, 225, 0.15);
                color: #94a3b8;
                padding: 0.45rem 0.85rem;
                border-radius: 9px;
                font-size: 0.84rem;
                font-weight: 600;
                cursor: pointer;
                display: inline-flex;
                flex-direction: column;
                align-items: flex-start;
                gap: 0.1rem;
                transition: all 0.18s ease;
            }
            .kh-parts-tab:hover {
                border-color: rgba(203, 213, 225, 0.35);
                color: #f1f5f9;
            }
            .kh-parts-tab.active {
                background: #e2e8f0;
                border-color: #e2e8f0;
                color: #0f172a;
            }
            .kh-parts-tab-sub {
                font-size: 0.7rem;
                opacity: 0.72;
                font-weight: 500;
            }
            .kh-parts-list {
                display: flex;
                flex-direction: column;
                gap: 0.8rem;
            }
            .kh-part-card {
                background: #12171e;
                border: 1px solid rgba(203, 213, 225, 0.13);
                border-radius: 12px;
                padding: 0.95rem 1.05rem;
                display: flex;
                flex-direction: column;
                gap: 0.7rem;
            }
            .kh-part-instr {
                font-size: 0.9rem;
                font-weight: 700;
                color: #f1f5f9;
                margin: 0;
            }
            .kh-chunk-row {
                display: flex;
                flex-wrap: wrap;
                gap: 0.45rem;
                align-items: center;
            }
            .kh-chunk-btn {
                background: #1a212b;
                border: 1px solid rgba(203, 213, 225, 0.22);
                color: #e2e8f0;
                padding: 0.45rem 0.85rem;
                border-radius: 9px;
                font-size: 0.9rem;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.16s ease;
            }
            .kh-chunk-btn:hover {
                border-color: #4c9ba6;
                color: #ffffff;
            }
            .kh-chunk-btn.is-correct {
                background: rgba(43, 110, 120, 0.32);
                border-color: #4c9ba6;
                color: #e2f5f7;
            }
            .kh-chunk-btn.is-wrong {
                background: rgba(185, 28, 28, 0.22);
                border-color: rgba(248, 113, 113, 0.65);
                color: #fecaca;
            }
            .kh-chunk-btn.used {
                opacity: 0.32;
                pointer-events: none;
            }
            .kh-puzzle-tray {
                min-height: 44px;
                background: #151a21;
                border: 1px dashed rgba(203, 213, 225, 0.24);
                border-radius: 10px;
                padding: 0.45rem 0.65rem;
                display: flex;
                flex-wrap: wrap;
                gap: 0.4rem;
                align-items: center;
            }
            .kh-puzzle-placeholder {
                color: #64748b;
                font-size: 0.82rem;
            }
            .kh-puzzle-actions {
                display: flex;
                gap: 0.5rem;
                align-items: center;
            }
            .kh-mini-btn {
                background: transparent;
                border: 1px solid rgba(203, 213, 225, 0.22);
                color: #94a3b8;
                padding: 0.32rem 0.7rem;
                border-radius: 8px;
                font-size: 0.78rem;
                font-weight: 600;
                cursor: pointer;
            }
            .kh-mini-btn:hover {
                color: #f1f5f9;
                border-color: rgba(203, 213, 225, 0.45);
            }
            .kh-slot-btn {
                background: rgba(43, 110, 120, 0.14);
                border: 1.5px dashed rgba(76, 155, 166, 0.6);
                color: #7ec4ce;
                padding: 0.32rem 0.6rem;
                border-radius: 8px;
                font-size: 0.8rem;
                font-weight: 700;
                cursor: pointer;
            }
            .kh-slot-btn:hover {
                background: rgba(43, 110, 120, 0.3);
            }
            .kh-static-word {
                padding: 0.4rem 0.7rem;
                border-radius: 8px;
                background: #1a212b;
                border: 1px solid rgba(203, 213, 225, 0.14);
                color: #f1f5f9;
                font-weight: 700;
                font-size: 0.92rem;
            }
            .kh-static-word.highlight {
                border-color: rgba(76, 155, 166, 0.6);
                color: #7ec4ce;
            }
            .kh-fold-sentence {
                background: #151a21;
                border: 1px solid rgba(203, 213, 225, 0.14);
                border-radius: 10px;
                padding: 0.75rem 0.95rem;
                font-size: 0.96rem;
                line-height: 1.65;
                color: #e2e8f0;
            }
            .kh-fold-clause {
                display: inline-block;
                padding: 0.1rem 0.45rem;
                margin: 0 0.15rem;
                border-radius: 6px;
                background: rgba(43, 110, 120, 0.24);
                border: 1px solid rgba(76, 155, 166, 0.55);
                color: #7ec4ce;
                cursor: pointer;
                transition: all 0.2s ease;
            }
            .kh-fold-clause.folded {
                background: rgba(203, 213, 225, 0.06);
                border-style: dashed;
                color: #64748b;
                text-decoration: line-through;
            }
            .kh-part-feedback {
                font-size: 0.83rem;
                line-height: 1.45;
                padding: 0.5rem 0.75rem;
                border-radius: 8px;
                display: none;
            }
            .kh-part-feedback.ok {
                display: block;
                background: rgba(43, 110, 120, 0.22);
                border: 1px solid rgba(76, 155, 166, 0.5);
                color: #d7f0f4;
            }
            .kh-part-feedback.no {
                display: block;
                background: rgba(185, 28, 28, 0.16);
                border: 1px solid rgba(248, 113, 113, 0.45);
                color: #fecaca;
            }
        `;
        document.head.appendChild(st);
    }

    const wrap = document.createElement('div');
    wrap.className = 'kh-parts-lab';

    const activeCategories = storyId === 'grantraeet'
        ? (GRANTRAEET_PARTS_BY_SCENE[sceneIndex] || GRANTRAEET_PARTS_BY_SCENE[0])
        : (storyId === 'lech_czech_rus'
            ? (LECH_CZECH_RUS_PARTS_BY_SCENE[sceneIndex] || LECH_CZECH_RUS_PARTS_BY_SCENE[0])
            : (storyId === 'bazyliszek'
                ? (BAZYLISZEK_PARTS_BY_SCENE[sceneIndex] || BAZYLISZEK_PARTS_BY_SCENE[0])
                : (storyId === 'smok_wawelski'
                    ? (SMOK_WAWELSKI_PARTS_BY_SCENE[sceneIndex] || SMOK_WAWELSKI_PARTS_BY_SCENE[0])
                    : (sceneIndex === 1
                        ? SCENE_2_PARTS_CATEGORIES
                        : (level === 'a1' ? KLODS_HANS_A1_DEL1_PARTS_CATEGORIES : PARTS_CATEGORIES)))));
    let activeCatKey = activeCategories[0].key;
    const stateMap = {};

    function emitHighlight(payload) {
        if (onHighlightParts) {
            onHighlightParts({ category: activeCatKey, ...(payload || {}) });
        }
    }

    wrap.getActiveCategory = () => activeCatKey;

    function render() {
        wrap.innerHTML = '';

        // Sub-tabs for Lag 2
        const subTabs = document.createElement('div');
        subTabs.className = 'kh-parts-subtabs';

        activeCategories.forEach(cat => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `kh-parts-tab ${cat.key === activeCatKey ? 'active' : ''}`;
            btn.dataset.partsCat = cat.key;
            btn.innerHTML = `
                <span>${cat.label}</span>
                <span class="kh-parts-tab-sub">${cat.subLabel}</span>
            `;
            btn.onclick = () => {
                activeCatKey = cat.key;
                emitHighlight({ phrase: null, role: null });
                render();
            };
            subTabs.appendChild(btn);
        });
        wrap.appendChild(subTabs);

        const activeCat = activeCategories.find(c => c.key === activeCatKey) || activeCategories[0];
        const list = document.createElement('div');
        list.className = 'kh-parts-list';

        activeCat.tasks.forEach(task => {
            const st = stateMap[task.id] || {};
            const card = document.createElement('div');
            card.className = 'kh-part-card';
            card.dataset.taskId = task.id;

            const instr = document.createElement('p');
            instr.className = 'kh-part-instr';
            instr.textContent = task.instruction;
            card.appendChild(instr);

            const fb = document.createElement('div');
            fb.className = `kh-part-feedback ${st.status || ''}`;
            fb.textContent = st.status === 'ok' ? task.feedbackOk : (st.status === 'no' ? task.feedbackNo : '');

            if (task.kind === 'pick_chunk') {
                const row = document.createElement('div');
                row.className = 'kh-chunk-row';
                task.chunks.forEach((ch, idx) => {
                    const b = document.createElement('button');
                    b.type = 'button';
                    let cls = 'kh-chunk-btn';
                    if (st.picked === idx) cls += ch.isCorrect ? ' is-correct' : ' is-wrong';
                    b.className = cls;
                    b.textContent = ch.text;
                    b.onclick = () => {
                        stateMap[task.id] = { picked: idx, status: ch.isCorrect ? 'ok' : 'no' };
                        emitHighlight({ phrase: ch.text, role: ch.role || null });
                        render();
                    };
                    row.appendChild(b);
                });
                card.appendChild(row);
            } else if (task.kind === 'insert_slot') {
                const row = document.createElement('div');
                row.className = 'kh-chunk-row';
                task.segments.forEach((seg, idx) => {
                    if (idx > 0) {
                        const slotBtn = document.createElement('button');
                        slotBtn.type = 'button';
                        const isPicked = st.pickedSlot === idx;
                        const ok = idx === task.correctSlot;
                        slotBtn.className = `kh-slot-btn ${isPicked ? (ok ? 'is-correct' : 'is-wrong') : ''}`;
                        slotBtn.textContent = isPicked ? task.wordToInsert : `+ ${task.wordToInsert}`;
                        slotBtn.onclick = () => {
                            stateMap[task.id] = { pickedSlot: idx, status: ok ? 'ok' : 'no' };
                            emitHighlight({ phrase: task.wordToInsert, role: 'adv' });
                            render();
                        };
                        row.appendChild(slotBtn);
                    }
                    const w = document.createElement('span');
                    w.className = 'kh-static-word';
                    w.textContent = seg;
                    row.appendChild(w);
                });
                card.appendChild(row);
            } else if (task.kind === 'puzzle') {
                const assembled = st.assembled || [];
                const tray = document.createElement('div');
                tray.className = 'kh-puzzle-tray';
                if (assembled.length === 0) {
                    tray.innerHTML = `<span class="kh-puzzle-placeholder">Klik på klodserne nedenfor for at samle pakken...</span>`;
                } else {
                    assembled.forEach((word, pos) => {
                        const chip = document.createElement('button');
                        chip.type = 'button';
                        chip.className = `kh-chunk-btn ${st.status === 'ok' ? 'is-correct' : (st.status === 'no' ? 'is-wrong' : '')}`;
                        chip.textContent = word;
                        chip.onclick = () => {
                            const next = assembled.filter((_, i) => i !== pos);
                            stateMap[task.id] = { assembled: next, status: '' };
                            render();
                        };
                        tray.appendChild(chip);
                    });
                }
                card.appendChild(tray);

                const bank = document.createElement('div');
                bank.className = 'kh-chunk-row';
                task.pieces.forEach(piece => {
                    const isUsed = assembled.includes(piece);
                    const b = document.createElement('button');
                    b.type = 'button';
                    b.className = `kh-chunk-btn ${isUsed ? 'used' : ''}`;
                    b.textContent = piece;
                    b.onclick = () => {
                        const next = [...assembled, piece];
                        let status = '';
                        if (next.length === task.answer.length) {
                            status = next.join(' ') === task.answer.join(' ') ? 'ok' : 'no';
                        }
                        stateMap[task.id] = { assembled: next, status };
                        emitHighlight({ phrase: next.join(' '), role: 'np' });
                        render();
                    };
                    bank.appendChild(b);
                });
                card.appendChild(bank);

                if (assembled.length > 0) {
                    const actions = document.createElement('div');
                    actions.className = 'kh-puzzle-actions';
                    const resetBtn = document.createElement('button');
                    resetBtn.type = 'button';
                    resetBtn.className = 'kh-mini-btn';
                    resetBtn.textContent = 'Nulstil';
                    resetBtn.onclick = () => {
                        stateMap[task.id] = { assembled: [], status: '' };
                        render();
                    };
                    actions.appendChild(resetBtn);
                    card.appendChild(actions);
                }
            } else if (task.kind === 'v2_flip') {
                const baseRow = document.createElement('div');
                baseRow.className = 'kh-chunk-row';
                task.baseChunks.forEach((ch, idx) => {
                    const sp = document.createElement('span');
                    sp.className = `kh-static-word ${idx === task.baseChunks.length - 1 ? 'highlight' : ''}`;
                    sp.textContent = ch;
                    baseRow.appendChild(sp);
                });
                card.appendChild(baseRow);

                const choicesRow = document.createElement('div');
                choicesRow.className = 'kh-chunk-row';
                task.choices.forEach((ch, idx) => {
                    const b = document.createElement('button');
                    b.type = 'button';
                    let cls = 'kh-chunk-btn';
                    if (st.picked === idx) cls += ch.isCorrect ? ' is-correct' : ' is-wrong';
                    b.className = cls;
                    b.textContent = ch.label;
                    b.onclick = () => {
                        stateMap[task.id] = { picked: idx, status: ch.isCorrect ? 'ok' : 'no' };
                        emitHighlight({ phrase: ch.label, role: 'tid' });
                        render();
                    };
                    choicesRow.appendChild(b);
                });
                card.appendChild(choicesRow);
            } else if (task.kind === 'merge_rel') {
                const preview = document.createElement('div');
                preview.className = 'kh-fold-sentence';
                const chosenLabel = st.picked !== undefined ? task.choices[st.picked].label : '___';
                preview.innerHTML = `
                    <div style="font-size:0.82rem; color:#94a3b8; margin-bottom:0.35rem;">${task.leftSentence} + ${task.rightSentence}</div>
                    <div>${task.templateBefore}<span class="kh-static-word highlight" style="padding:0.12rem 0.5rem;">${chosenLabel}</span>${task.templateAfter}</div>
                `;
                card.appendChild(preview);

                const choicesRow = document.createElement('div');
                choicesRow.className = 'kh-chunk-row';
                task.choices.forEach((ch, idx) => {
                    const b = document.createElement('button');
                    b.type = 'button';
                    let cls = 'kh-chunk-btn';
                    if (st.picked === idx) cls += ch.isCorrect ? ' is-correct' : ' is-wrong';
                    b.className = cls;
                    b.textContent = ch.label;
                    b.onclick = () => {
                        stateMap[task.id] = { picked: idx, status: ch.isCorrect ? 'ok' : 'no' };
                        emitHighlight({ phrase: ch.label, role: 'rel' });
                        render();
                    };
                    choicesRow.appendChild(b);
                });
                card.appendChild(choicesRow);
            } else if (task.kind === 'fold_rel') {
                const isFolded = !!st.folded;
                const box = document.createElement('div');
                box.className = 'kh-fold-sentence';
                box.innerHTML = `
                    <span>${task.mainBefore}</span><span class="kh-fold-clause ${isFolded ? 'folded' : ''}" title="Klik for at folde ind/ud">${task.relClause}</span><span>${task.mainAfter}</span>
                `;
                box.querySelector('.kh-fold-clause').onclick = () => {
                    stateMap[task.id] = { ...st, folded: !isFolded };
                    emitHighlight({ phrase: task.relClause, role: 'rel' });
                    render();
                };
                card.appendChild(box);

                const choicesRow = document.createElement('div');
                choicesRow.className = 'kh-chunk-row';
                task.choices.forEach((ch, idx) => {
                    const b = document.createElement('button');
                    b.type = 'button';
                    let cls = 'kh-chunk-btn';
                    if (st.picked === idx) cls += ch.isCorrect ? ' is-correct' : ' is-wrong';
                    b.className = cls;
                    b.textContent = ch.label;
                    b.onclick = () => {
                        stateMap[task.id] = { ...st, picked: idx, status: ch.isCorrect ? 'ok' : 'no' };
                        render();
                    };
                    choicesRow.appendChild(b);
                });
                card.appendChild(choicesRow);
            }

            card.appendChild(fb);
            list.appendChild(card);
        });

        wrap.appendChild(list);
    }

    render();
    return wrap;
}
