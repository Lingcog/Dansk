/**
 * grantraeet_nutiden_data.js
 *
 * Dansk hoveddata + engelsk reference-støtte (EN) til "Fra eventyr til nutiden"
 * i H.C. Andersens "Grantræet" — 9 hverdags-personer (3 fra Del 1, 3 fra Del 2, 3 fra Del 3),
 * hver med 4 stilladserede trin og én sammenhængende 5-replikkers hverdagssamtale (45 replikker i alt).
 */

export const GRANTRAEET_NUTIDEN_UI_DA = {
    "tag": "DA",
    "badge": "Fra eventyr til nutiden · 9 personer",
    "title": "Brug ordene fra Grantræet i din hverdag",
    "sub": "Skov, guldstjerner og loft er skiftet ud med lejlighed, arbejde, tog, fest og familie — men verberne, adjektiverne, adverbierne og sammenhængsordene fra eventyret er præcis de samme.",
    "supportOn": "Støtte: Til",
    "daOnly": "Kun dansk",
    "backpackTitle": "Din ord-rygsæk fra Grantræet",
    "backpackSuffix": "mestret i nutiden",
    "groups": {
        "verber": "Verber",
        "adjektiver": "Adjektiver",
        "adverbier": "Adverbier",
        "sammenhaeng": "Sammenhængsord"
    },
    "filterAll": "Alle (9)",
    "fromDelPrefix": "Fra Del",
    "stepsDone": "trin",
    "mastered": "4/4 Mestret",
    "startBtn": "Start værksted",
    "continueBtn": "Fortsæt værksted",
    "backAll": "Alle 9 personer",
    "stepLabels": [
        "1. Skift kulissen",
        "2. Byg sætningen",
        "3. Mini-dialog (5)",
        "4. Din egen sætning"
    ],
    "fromFairy": "Fra eventyret (Grantræet)",
    "inToday": "I nutiden",
    "showMeaning": "Vis betydning",
    "hideMeaning": "Skjul betydning",
    "showQuestion": "Vis spørgsmål",
    "hideQuestion": "Skjul spørgsmål",
    "keyTag": "Nøgle",
    "dialogWord": "Dialog",
    "solvedWord": "løst",
    "nextDialogBtn": "Næste dialog",
    "checkSentence": "Tjek sætning",
    "reset": "Nulstil",
    "fillAllSlots": "Udfyld alle 4 pladser først — klik på klodserne nedenfor.",
    "nextBuilder": "Næste trin: Byg sætningen →",
    "nextDialog": "Næste trin: Mini-dialog (5) →",
    "nextPersonal": "Næste trin: Din egen sætning →",
    "backOverview": "Tilbage til alle 9 personer →",
    "field1": "Felt 1:",
    "field2": "Felt 2:",
    "saveSentence": "Gem min sætning",
    "fillBothFields": "Udfyld begge felter (eller klik på et forslag ovenfor).",
    "savedPrefix": "Gemt! Din danske hverdagssætning:",
    "slotsOkPrefix": "pladser er allerede rigtige (låst i grønt).",
    "slotErrHint": "Kig på",
    "slotErrAction": "— klik på en rød brik for at flytte den (bemærk farvekanten)."
};

export const GRANTRAEET_NUTIDEN_UI_EN = {
    "tag": "EN",
    "badge": "From Fairy Tale to Today · 9 people",
    "title": "Use the words from The Fir Tree in everyday life",
    "sub": "Forest, gold stars, and attic are replaced by apartment, work, train, party, and family — while the verbs, adjectives, adverbs, and connectors from the fairy tale stay the same.",
    "supportOn": "Support: On",
    "daOnly": "Danish only",
    "backpackTitle": "Your word backpack from The Fir Tree",
    "backpackSuffix": "mastered in everyday life",
    "groups": {
        "verber": "Verbs",
        "adjektiver": "Adjectives",
        "adverbier": "Adverbs",
        "sammenhaeng": "Connectors"
    },
    "filterAll": "All (9)",
    "fromDelPrefix": "From Part",
    "stepsDone": "steps",
    "mastered": "4/4 Mastered",
    "startBtn": "Start workshop",
    "continueBtn": "Continue workshop",
    "backAll": "All 9 people",
    "stepLabels": [
        "1. Swap the setting",
        "2. Build the sentence",
        "3. Mini-dialogue (5)",
        "4. Your own sentence"
    ],
    "fromFairy": "From the fairy tale (The Fir Tree)",
    "inToday": "In everyday life",
    "showMeaning": "Show meaning",
    "hideMeaning": "Hide meaning",
    "showQuestion": "Show question",
    "hideQuestion": "Hide question",
    "keyTag": "Key",
    "dialogWord": "Dialogue",
    "solvedWord": "solved",
    "nextDialogBtn": "Next dialogue",
    "checkSentence": "Check sentence",
    "reset": "Reset",
    "fillAllSlots": "Fill all 4 slots first — click the blocks below.",
    "nextBuilder": "Next step: Build the sentence →",
    "nextDialog": "Next step: Mini-dialogue (5) →",
    "nextPersonal": "Next step: Your own sentence →",
    "backOverview": "Back to all 9 people →",
    "field1": "Slot 1:",
    "field2": "Slot 2:",
    "saveSentence": "Save my sentence",
    "fillBothFields": "Fill in both slots (or click a suggestion above).",
    "savedPrefix": "Saved! Your Danish everyday sentence:",
    "slotsOkPrefix": "slots are already correct (locked in green).",
    "slotErrHint": "Check",
    "slotErrAction": "— click a red block to move it (notice the color border)."
};

export const GRANTRAEET_NUTIDEN_BACKPACK = [
    {
        "key": "verber",
        "color": "#fca5a5",
        "words": [
            {
                "da": "står (stod)",
                "en": "stands (stood)",
                "trackId": "sofie"
            },
            {
                "da": "vokser (voksede)",
                "en": "grows (grew)",
                "trackId": "emil"
            },
            {
                "da": "tager (tog)",
                "en": "takes (took)",
                "trackId": "kasper"
            },
            {
                "da": "danser (dansede)",
                "en": "dances (danced)",
                "trackId": "clara"
            },
            {
                "da": "begynder",
                "en": "begins",
                "trackId": "jonas"
            },
            {
                "da": "glæder sig (glædede sig)",
                "en": "looks forward (looked forward)",
                "trackId": "maja"
            }
        ]
    },
    {
        "key": "adjektiver",
        "color": "#fcd34d",
        "words": [
            {
                "da": "varm",
                "en": "warm",
                "trackId": "sofie"
            },
            {
                "da": "kold",
                "en": "cold",
                "trackId": "nadia"
            },
            {
                "da": "små",
                "en": "small (pl.)",
                "trackId": "kasper"
            },
            {
                "da": "stille",
                "en": "quiet",
                "trackId": "clara"
            },
            {
                "da": "gammel",
                "en": "old",
                "trackId": "maja"
            },
            {
                "da": "lys",
                "en": "bright / light",
                "trackId": "omar"
            }
        ]
    },
    {
        "key": "adverbier",
        "color": "#7dd3fc",
        "words": [
            {
                "da": "altid",
                "en": "always",
                "trackId": "nadia"
            },
            {
                "da": "ude",
                "en": "outside",
                "trackId": "emil"
            },
            {
                "da": "pludselig",
                "en": "suddenly",
                "trackId": "henrik"
            },
            {
                "da": "endelig",
                "en": "finally",
                "trackId": "jonas"
            },
            {
                "da": "aldrig",
                "en": "never",
                "trackId": "maja"
            },
            {
                "da": "faktisk",
                "en": "actually",
                "trackId": "omar"
            }
        ]
    },
    {
        "key": "sammenhaeng",
        "color": "#c4b5fd",
        "words": [
            {
                "da": "men",
                "en": "but",
                "trackId": "sofie"
            },
            {
                "da": "da",
                "en": "when (past)",
                "trackId": "nadia"
            },
            {
                "da": "for",
                "en": "for / because",
                "trackId": "kasper"
            },
            {
                "da": "før",
                "en": "before",
                "trackId": "clara"
            },
            {
                "da": "fordi",
                "en": "because",
                "trackId": "jonas"
            },
            {
                "da": "indtil",
                "en": "until",
                "trackId": "omar"
            }
        ]
    }
];

export const GRANTRAEET_NUTIDEN_TRACKS = [
    {
        "id": "sofie",
        "sourceDel": 1,
        "person": "Sofie",
        "iconKey": "home",
        "introImage": "assets/grantraeet_nutiden/sofie_intro.jpg",
        "titleDa": "Bolig & vicevært",
        "titleEn": "Home & janitor",
        "transferWords": [
            "står",
            "virker",
            "lys",
            "kold",
            "men"
        ],
        "storyIntroDa": "Sofie bor i en lys lejlighed på 2. sal. I stuen stod der et stort bord foran radiatoren, men i morges var stuen helt kold. Nu ringer hun til viceværten og arbejder hjemme i den stille lejlighed.",
        "storyIntroEn": "Sofie lives in a bright apartment, but her radiator stopped working. Notice the words from Part 1: **lys** (bright), **stod** (stood), **men** (but), **kold** (cold), **stille** (quiet).",
        "mirror": {
            "fairyQuote": "De satte **grantræet** ind i en stor, varm **stue**.",
            "everydayTemplate": "Sofie bor i en lys ___ på 2. sal.",
            "promptDa": "Skift eventyr-ordet (**stue**) ud med det rigtige hverdagsord (*en*-ord):",
            "promptEn": "Swap the fairy-tale setting (**stue**) for the right everyday noun (*en*-word):",
            "options": [
                "lejlighed",
                "skov",
                "guldstjerne",
                "hare"
            ],
            "correct": 0,
            "feedbackDa": "Rigtigt! »Sofie bor i en lys **lejlighed** på 2. sal.«",
            "feedbackEn": "Correct! **lejlighed** (apartment) replaces **stue** (parlor), while **lys** (bright) works the exact same way."
        },
        "builder": {
            "instructionDa": "Byg en hverdagssætning om Sofies bolig (alle ord står i teksten ovenfor):",
            "instructionEn": "Build an everyday sentence about Sofie’s home (all words are in the intro above):",
            "meaningEn": "In the living room stood a big table, but the room was cold.",
            "chunks": [
                {
                    "text": "I stuen",
                    "role": "adv",
                    "slotLabelDa": "1. Sted",
                    "slotLabelEn": "1. Place"
                },
                {
                    "text": "stod der",
                    "role": "vrb",
                    "slotLabelDa": "2. Verbum (V2)",
                    "slotLabelEn": "2. Verb (V2)"
                },
                {
                    "text": "et stort bord,",
                    "role": "sub",
                    "slotLabelDa": "3. Hvad",
                    "slotLabelEn": "3. What"
                },
                {
                    "text": "men stuen var kold.",
                    "role": "konj",
                    "slotLabelDa": "4. Modsætning",
                    "slotLabelEn": "4. Contrast"
                }
            ],
            "shuffleOrder": [
                2,
                0,
                3,
                1
            ],
            "feedbackDa": "Flot! »I stuen stod der et stort bord, men stuen var kold.« (Husk V2 efter *I stuen*!)",
            "feedbackEn": "Great! **stod der** (there stood — V2 after *I stuen*), **stort** (big), **men** (but), **kold** (cold)."
        },
        "dialogs": [
            {
                "contextDa": "Samtale med viceværten (1/5) — Sofie ringer om radiatoren:",
                "contextEn": "Call with the janitor (1/5) — Sofie calls about the radiator:",
                "questionEn": "Hi, this is the janitor. How can I help?",
                "keyHintDa": "Svaret starter positivt og skifter så til et problem → vælg **modsætningsordet**.",
                "keyHintEn": "The reply starts positively and then turns to a problem → choose the **contrast connector**.",
                "lines": [
                    {
                        "speaker": "Vicevært",
                        "text": "»Hej, det er viceværten. Hvad kan jeg hjælpe med?«"
                    },
                    {
                        "speaker": "Sofie",
                        "text": "»Hej, jeg bor i 2. th. Lejligheden er fin, ___ radiatoren i stuen virker ikke.«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "promptEn": "Choose the right connector:",
                "options": [
                    "men",
                    "indtil",
                    "da",
                    "fordi"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Lejligheden er fin, **men** radiatoren i stuen virker ikke.«",
                "feedbackEn": "Correct! **men** (but) flips the direction from **fin** (nice) to the broken radiator."
            },
            {
                "contextDa": "Samtale med viceværten (2/5) — om temperaturen i stuen:",
                "contextEn": "Call with the janitor (2/5) — about the temperature:",
                "questionEn": "Is it completely cold in the living room now?",
                "keyHintDa": "Sofie bekræfter med **adjektivet** for lav temperatur (*en* stue).",
                "keyHintEn": "Sofie confirms with the **adjective** for low temperature.",
                "lines": [
                    {
                        "speaker": "Vicevært",
                        "text": "»Er der helt koldt i stuen nu?«"
                    },
                    {
                        "speaker": "Sofie",
                        "text": "»Ja, stuen er helt ___, især om morgenen.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adjektiv:",
                "promptEn": "Choose the right adjective:",
                "options": [
                    "kold",
                    "varm",
                    "lys",
                    "stille"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Ja, stuen er helt **kold**, især om morgenen.«",
                "feedbackEn": "Correct! **kold** (cold) agrees with *stuen* (*en*-word, no *-t*)."
            },
            {
                "contextDa": "Samtale med viceværten (3/5) — om de andre rum:",
                "contextEn": "Call with the janitor (3/5) — about the other rooms:",
                "questionEn": "Okay, does the radiator in the bedroom work?",
                "keyHintDa": "Sofie taler om *nu* (**nutid**) → vælg nutidsformen af *at virke*.",
                "keyHintEn": "Sofie talks about *now* (**present tense**) → choose the present form of *at virke*.",
                "lines": [
                    {
                        "speaker": "Vicevært",
                        "text": "»Okay, virker radiatoren i soveværelset?«"
                    },
                    {
                        "speaker": "Sofie",
                        "text": "»Ja, den i soveværelset ___ fint, men den i stuen er helt kold.«"
                    }
                ],
                "promptDa": "Vælg det rigtige verbum i nutid:",
                "promptEn": "Choose the right present-tense verb:",
                "options": [
                    "virker",
                    "virkede",
                    "virke",
                    "virket"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Ja, den i soveværelset **virker** fint, men den i stuen er helt kold.«",
                "feedbackEn": "Correct! **virker** (works) is the present tense of *at virke* (to work/function)."
            },
            {
                "contextDa": "Samtale med viceværten (4/5) — om møbler ved radiatoren:",
                "contextEn": "Call with the janitor (4/5) — about furniture near the radiator:",
                "questionEn": "Is anything standing in front of the radiator?",
                "keyHintDa": "Sofie taler om *nu* (**nutid**) → vælg nutidsformen af *at stå* (eventyret brugte datid *stod*).",
                "keyHintEn": "Sofie talks about *now* (**present tense**) → choose the present form of *at stå* (the fairy tale used past *stod*).",
                "lines": [
                    {
                        "speaker": "Vicevært",
                        "text": "»Står der noget foran radiatoren?«"
                    },
                    {
                        "speaker": "Sofie",
                        "text": "»Nej, der ___ kun en lille stol ved vinduet — bordet har jeg flyttet.«"
                    }
                ],
                "promptDa": "Vælg det rigtige verbum i nutid:",
                "promptEn": "Choose the right present-tense verb:",
                "options": [
                    "står",
                    "stod",
                    "stå",
                    "stået"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Nej, der **står** kun en lille stol ved vinduet — bordet har jeg flyttet.«",
                "feedbackEn": "Correct! **står** (stands) is present tense of *at stå* (past tense in the fairy tale: **stod**)."
            },
            {
                "contextDa": "Samtale med viceværten (5/5) — aftale om besøg:",
                "contextEn": "Call with the janitor (5/5) — agreeing on a visit:",
                "questionEn": "I will come up at two o’clock. Are you home?",
                "keyHintDa": "Sofie beskriver roen i lejligheden → vælg ordet for ro og stilhed.",
                "keyHintEn": "Sofie describes the calm apartment → choose the word for quiet.",
                "lines": [
                    {
                        "speaker": "Vicevært",
                        "text": "»Jeg kommer op klokken to. Er du hjemme?«"
                    },
                    {
                        "speaker": "Sofie",
                        "text": "»Ja, jeg arbejder hjemme, og her er helt ___ i eftermiddag.«"
                    }
                ],
                "promptDa": "Vælg det rigtige ord:",
                "promptEn": "Choose the right word:",
                "options": [
                    "stille",
                    "højt",
                    "aldrig",
                    "ofte"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Ja, jeg arbejder hjemme, og her er helt **stille** i eftermiddag.«",
                "feedbackEn": "Correct! **helt stille** (completely quiet)."
            }
        ],
        "personal": {
            "promptDa": "Skriv din egen danske sætning om din bolig:",
            "promptEn": "Write your own Danish sentence about your home:",
            "prefix": "Min bolig er ",
            "middle": ", men ",
            "suffix": ".",
            "prefixEn": "My home is ",
            "middleEn": ", but ",
            "suffixEn": ".",
            "chips1": [
                "lys og varm",
                "lille og stille",
                "gammel og hyggelig"
            ],
            "chips1En": {
                "lys og varm": "bright and warm",
                "lille og stille": "small and quiet",
                "gammel og hyggelig": "old and cozy"
            },
            "chips2": [
                "gaden er kold",
                "trappen er høj",
                "naboerne taler højt"
            ],
            "chips2En": {
                "gaden er kold": "the street is cold",
                "trappen er høj": "the stairs are steep",
                "naboerne taler højt": "the neighbors speak loudly"
            },
            "hintEn": "Word help: **lys** (bright), **varm** (warm), **stille** (quiet), **men** (but)."
        }
    },
    {
        "id": "nadia",
        "sourceDel": 1,
        "person": "Nadia",
        "iconKey": "train",
        "introImage": "assets/grantraeet_nutiden/nadia_intro.jpg",
        "titleDa": "By & transport",
        "titleEn": "City & transport",
        "transferWords": [
            "altid",
            "kom",
            "kold",
            "ofte",
            "da"
        ],
        "storyIntroDa": "Nadia venter altid på bus 5A i god tid. En kold morgen stod hun ved stoppestedet, da bussen pludselig kom rundt om hjørnet. Ofte er bussen fem minutter forsinket i myldretiden.",
        "storyIntroEn": "Nadia always waits for bus 5A in good time. Notice the Part 1 words: **altid** (always), **kold** (cold), **stod** (stood), **da** (when, past), **pludselig** (suddenly), **ofte** (often).",
        "mirror": {
            "fairyQuote": "En kold decemberdag **kom** der to mænd ind i skoven.",
            "everydayTemplate": "En kold morgen **kom** ___ endelig hen til stationen.",
            "promptDa": "Skift eventyr-personerne ud med et hverdagsord i bestemt form:",
            "promptEn": "Choose the right everyday definite noun for Nadia’s morning:",
            "options": [
                "bussen",
                "musene",
                "haren",
                "gråspurvene"
            ],
            "correct": 0,
            "feedbackDa": "Rigtigt! »En kold morgen kom **bussen** endelig hen til stationen.«",
            "feedbackEn": "Correct! **bussen** (the bus) fits the station, while **kold** (cold), **kom** (came), and **endelig** (finally) come straight from the fairy tale."
        },
        "builder": {
            "instructionDa": "Byg en sætning om Nadia (læg mærke til V2 efter *En kold morgen*):",
            "instructionEn": "Build a sentence about Nadia (notice V2 word order after *En kold morgen*):",
            "meaningEn": "One cold morning Nadia stood at the station when the bus suddenly came.",
            "chunks": [
                {
                    "text": "En kold morgen",
                    "role": "adv",
                    "slotLabelDa": "1. Tid",
                    "slotLabelEn": "1. Time"
                },
                {
                    "text": "stod Nadia",
                    "role": "vrb",
                    "slotLabelDa": "2. Verbum + hvem (V2)",
                    "slotLabelEn": "2. Verb + who (V2)"
                },
                {
                    "text": "ved stationen,",
                    "role": "sub",
                    "slotLabelDa": "3. Sted",
                    "slotLabelEn": "3. Place"
                },
                {
                    "text": "da bussen pludselig kom.",
                    "role": "konj",
                    "slotLabelDa": "4. Tid",
                    "slotLabelEn": "4. Time"
                }
            ],
            "shuffleOrder": [
                2,
                3,
                0,
                1
            ],
            "feedbackDa": "Flot! »En kold morgen stod Nadia ved stationen, da bussen pludselig kom.«",
            "feedbackEn": "Great! **stod** (stood — V2), **da** (when, past), **pludselig** (suddenly), **kom** (came)."
        },
        "dialogs": [
            {
                "contextDa": "Samtale ved busstoppestedet (1/5) — er bussen kørt?",
                "contextEn": "At the bus stop (1/5) — has the bus left?",
                "questionEn": "Excuse me, do you know if bus 5A has left?",
                "keyHintDa": "Nadia gør det **hver eneste gang** (100 %) → vælg **tidsadverbiet**.",
                "keyHintEn": "Nadia does this **every single time** (100%) → choose the **time adverb**.",
                "lines": [
                    {
                        "speaker": "Passager",
                        "text": "»Undskyld, ved du om bus 5A er kørt?«"
                    },
                    {
                        "speaker": "Nadia",
                        "text": "»Nej, jeg venter ___ her ti minutter før, og den er ikke kommet endnu.«"
                    }
                ],
                "promptDa": "Vælg det rigtige tidsadverbium:",
                "promptEn": "Choose the right time adverb:",
                "options": [
                    "altid",
                    "aldrig",
                    "ude",
                    "ned"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Nej, jeg venter **altid** her ti minutter før…«",
                "feedbackEn": "Correct! **altid** (always) ⟷ **aldrig** (never)."
            },
            {
                "contextDa": "Samtale ved busstoppestedet (2/5) — om vejret:",
                "contextEn": "At the bus stop (2/5) — about the weather:",
                "questionEn": "Ugh, it is quite cold standing here waiting.",
                "keyHintDa": "Nadia giver ret med **adjektivet** for lav temperatur (*en* morgen).",
                "keyHintEn": "Nadia agrees with the **adjective** for low temperature.",
                "lines": [
                    {
                        "speaker": "Passager",
                        "text": "»Øv, det er ret koldt at stå og vente.«"
                    },
                    {
                        "speaker": "Nadia",
                        "text": "»Ja, det er en meget ___ morgen i dag.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adjektiv:",
                "promptEn": "Choose the right adjective:",
                "options": [
                    "kold",
                    "varm",
                    "glad",
                    "smuk"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Ja, det er en meget **kold** morgen i dag.«",
                "feedbackEn": "Correct! **kold** (cold) agrees with *en morgen* (*en*-word)."
            },
            {
                "contextDa": "Samtale ved busstoppestedet (3/5) — om forsinkelser:",
                "contextEn": "At the bus stop (3/5) — about delays:",
                "questionEn": "Is the bus frequently late in the morning?",
                "keyHintDa": "Det sker **mange gange** (synonym til *tit*) → vælg **tidsadverbiet**.",
                "keyHintEn": "It happens **many times** → choose the **time adverb**.",
                "lines": [
                    {
                        "speaker": "Passager",
                        "text": "»Kommer bussen tit for sent om morgenen?«"
                    },
                    {
                        "speaker": "Nadia",
                        "text": "»Ja, den er ___ fem minutter forsinket i myldretiden.«"
                    }
                ],
                "promptDa": "Vælg det rigtige tidsadverbium:",
                "promptEn": "Choose the right time adverb:",
                "options": [
                    "ofte",
                    "aldrig",
                    "oppe",
                    "højt"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Ja, den er **ofte** fem minutter forsinket i myldretiden.«",
                "feedbackEn": "Correct! **ofte** (often) means frequently."
            },
            {
                "contextDa": "Samtale ved busstoppestedet (4/5) — bussen dukker op:",
                "contextEn": "At the bus stop (4/5) — the bus appears:",
                "questionEn": "Look, I think it is coming around the corner!",
                "keyHintDa": "Noget der sker **uventet på et øjeblik** → vælg **tidsadverbiet**.",
                "keyHintEn": "Something happening **unexpectedly in an instant** → choose the **time adverb**.",
                "lines": [
                    {
                        "speaker": "Passager",
                        "text": "»Se, der kommer den vist rundt om hjørnet!«"
                    },
                    {
                        "speaker": "Nadia",
                        "text": "»Ja, nu kommer den ___!«"
                    }
                ],
                "promptDa": "Vælg det rigtige tidsadverbium:",
                "promptEn": "Choose the right time adverb:",
                "options": [
                    "pludselig",
                    "aldrig",
                    "stille",
                    "varmt"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Ja, nu kommer den **pludselig**!«",
                "feedbackEn": "Correct! **pludselig** (suddenly) marks the unexpected moment."
            },
            {
                "contextDa": "Samtale ved busstoppestedet (5/5) — om i går:",
                "contextEn": "At the bus stop (5/5) — about yesterday:",
                "questionEn": "Good thing we did not walk over to the train.",
                "keyHintDa": "Én konkret gang i **datid** → vælg **tids-sammenhængsordet** for datid.",
                "keyHintEn": "One specific time in the **past** → choose the **past-time connector**.",
                "lines": [
                    {
                        "speaker": "Passager",
                        "text": "»Godt vi ikke gik over til toget.«"
                    },
                    {
                        "speaker": "Nadia",
                        "text": "»Ja, i går gik jeg mod stationen, ___ bussen lige kørte forbi!«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "promptEn": "Choose the right connector:",
                "options": [
                    "da",
                    "eller",
                    "men",
                    "for"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Ja, i går gik jeg mod stationen, **da** bussen lige kørte forbi!«",
                "feedbackEn": "Correct! **da** (when — once in the past) links the two past actions."
            }
        ],
        "personal": {
            "promptDa": "Skriv din egen danske sætning om transport i hverdagen:",
            "promptEn": "Write your own Danish sentence about daily transport:",
            "prefix": "Jeg tager altid ",
            "middle": ", men nogle gange ",
            "suffix": ".",
            "prefixEn": "I always take ",
            "middleEn": ", but sometimes ",
            "suffixEn": ".",
            "chips1": [
                "bussen til arbejde",
                "toget fra stationen",
                "cyklen gennem byen"
            ],
            "chips1En": {
                "bussen til arbejde": "the bus to work",
                "toget fra stationen": "the train from the station",
                "cyklen gennem byen": "my bike through the city"
            },
            "chips2": [
                "er det meget koldt",
                "kommer bussen for sent",
                "går jeg stille hjem"
            ],
            "chips2En": {
                "er det meget koldt": "it is very cold",
                "kommer bussen for sent": "the bus arrives late",
                "går jeg stille hjem": "I walk quietly home"
            },
            "hintEn": "Word help: **altid** (always), **men** (but), **koldt** (cold), **stille** (quietly)."
        }
    },
    {
        "id": "emil",
        "sourceDel": 1,
        "person": "Emil",
        "iconKey": "tree",
        "introImage": "assets/grantraeet_nutiden/emil_intro.jpg",
        "titleDa": "Sprogskole & fritid",
        "titleEn": "Language school & free time",
        "transferWords": [
            "ude",
            "for",
            "høje",
            "vokser",
            "og"
        ],
        "storyIntroDa": "Efter sprogskole vil Emil gerne være lidt ude i parken, for han har brug for frisk luft. Der er stille under de høje træer ved søen. På altanen har han også planter, der voksede hurtigt i sommer.",
        "storyIntroEn": "After language school, Emil likes to spend time outdoors. Notice the Part 1 words: **ude** (outside), **for** (for/because), **høje** (tall), **voksede** (grew), **og** (and).",
        "mirror": {
            "fairyQuote": "**Ude i skoven** havde det lille grantræ masser af **solskin** og **frisk luft**.",
            "everydayTemplate": "I weekenden får Emil solskin og frisk luft ude i ___.",
            "promptDa": "Skift eventyrets *skoven* ud med Emils hverdagssted fra introen:",
            "promptEn": "Swap *skoven* for Emil’s everyday place from the intro:",
            "options": [
                "parken",
                "vognen",
                "loftet",
                "juletræet"
            ],
            "correct": 0,
            "feedbackDa": "Rigtigt! »I weekenden får Emil solskin og frisk luft ude i **parken**.«",
            "feedbackEn": "Correct! **parken** (the park) is everyday life, while **solskin** (sunshine), **frisk luft** (fresh air), and **ude** (outside) come directly from Del 1."
        },
        "builder": {
            "instructionDa": "Byg en sætning om Emil i parken:",
            "instructionEn": "Build a sentence about Emil in the park:",
            "meaningEn": "On weekends Emil is outside in the park, because he loves fresh air.",
            "chunks": [
                {
                    "text": "I weekenden",
                    "role": "adv",
                    "slotLabelDa": "1. Tid",
                    "slotLabelEn": "1. Time"
                },
                {
                    "text": "er Emil ude",
                    "role": "vrb",
                    "slotLabelDa": "2. Verbum + hvem (V2)",
                    "slotLabelEn": "2. Verb + who (V2)"
                },
                {
                    "text": "i parken,",
                    "role": "sub",
                    "slotLabelDa": "3. Sted",
                    "slotLabelEn": "3. Place"
                },
                {
                    "text": "for han nyder frisk luft.",
                    "role": "konj",
                    "slotLabelDa": "4. Årsag",
                    "slotLabelEn": "4. Cause"
                }
            ],
            "shuffleOrder": [
                3,
                1,
                0,
                2
            ],
            "feedbackDa": "Flot! »I weekenden er Emil ude i parken, for han nyder frisk luft.«",
            "feedbackEn": "Great! **ude** (outside), **for** (because), **frisk luft** (fresh air)."
        },
        "dialogs": [
            {
                "contextDa": "Samtale med naboen ved opgangen (1/5) — efter sprogskolen:",
                "contextEn": "Chat with a neighbor at the entrance (1/5) — after language school:",
                "questionEn": "Hi Emil! Have you been to language school today?",
                "keyHintDa": "Statisk ophold i fri luft (modsat *inde*) → vælg **stedsadverbiet**.",
                "keyHintEn": "Static location outdoors (opposite of *inde*) → choose the **place adverb**.",
                "lines": [
                    {
                        "speaker": "Nabo",
                        "text": "»Hej Emil! Har du været på sprogskole i dag?«"
                    },
                    {
                        "speaker": "Emil",
                        "text": "»Ja, men nu vil jeg gerne være lidt ___ i det gode vejr.«"
                    }
                ],
                "promptDa": "Vælg det rigtige stedsadverbium:",
                "promptEn": "Choose the right place adverb:",
                "options": [
                    "ude",
                    "ud",
                    "ind",
                    "ned"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Ja, men nu vil jeg gerne være lidt **ude** i det gode vejr.«",
                "feedbackEn": "Correct! **ude** (outside — static location) vs. **ud** (out — movement)."
            },
            {
                "contextDa": "Samtale med naboen (2/5) — en tur i parken:",
                "contextEn": "Chat with a neighbor (2/5) — a walk in the park:",
                "questionEn": "Are you heading over to the park?",
                "keyHintDa": "Emil forklarer **grunden** i en hovedsætning → vælg **årsagsordet**.",
                "keyHintEn": "Emil explains the **reason** → choose the **cause connector**.",
                "lines": [
                    {
                        "speaker": "Nabo",
                        "text": "»Skal du over i parken?«"
                    },
                    {
                        "speaker": "Emil",
                        "text": "»Ja, jeg går en tur, ___ jeg har brug for lidt frisk luft.«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "promptEn": "Choose the right connector:",
                "options": [
                    "for",
                    "men",
                    "eller",
                    "da"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Ja, jeg går en tur, **for** jeg har brug for lidt frisk luft.«",
                "feedbackEn": "Correct! **for** (because/for) gives the reason, and **frisk luft** (fresh air) takes no article."
            },
            {
                "contextDa": "Samtale med naboen (3/5) — om parken:",
                "contextEn": "Chat with a neighbor (3/5) — about the park:",
                "questionEn": "It is nice over by the lake too.",
                "keyHintDa": "*træer* står i **flertal** → vælg den rigtige form af adjektivet.",
                "keyHintEn": "*træer* is **plural** → choose the right adjective form.",
                "lines": [
                    {
                        "speaker": "Nabo",
                        "text": "»Det er også rart derovre ved søen.«"
                    },
                    {
                        "speaker": "Emil",
                        "text": "»Ja, der er stille under de ___ træer.«"
                    }
                ],
                "promptDa": "Vælg den rigtige form af adjektivet:",
                "promptEn": "Choose the right adjective form:",
                "options": [
                    "høje",
                    "høj",
                    "højt",
                    "højere"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Ja, der er stille under de **høje** træer.«",
                "feedbackEn": "Correct! **høje** (tall — plural takes **-e**) agrees with **træer** (trees)."
            },
            {
                "contextDa": "Samtale med naboen i opgangen (4/5) — om altanen:",
                "contextEn": "Chat with a neighbor in the hallway (4/5) — about the balcony:",
                "questionEn": "How are your plants on the balcony doing otherwise?",
                "keyHintDa": "Emil taler om *nu* (**nutid**) → vælg nutidsformen af *at vokse* (eventyret brugte datid *voksede*).",
                "keyHintEn": "Emil talks about *now* (**present tense**) → choose the present form of *at vokse* (the fairy tale used past *voksede*).",
                "lines": [
                    {
                        "speaker": "Nabo",
                        "text": "»Hvordan går det ellers med dine planter på altanen?«"
                    },
                    {
                        "speaker": "Emil",
                        "text": "»Rigtig godt, de ___ hurtigt i solen!«"
                    }
                ],
                "promptDa": "Vælg det rigtige verbum i nutid:",
                "promptEn": "Choose the right present-tense verb:",
                "options": [
                    "vokser",
                    "voksede",
                    "vokse",
                    "vokset"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Rigtig godt, de **vokser** hurtigt i solen!«",
                "feedbackEn": "Correct! **vokser** (grow) is present tense of *at vokse* (past tense in the fairy tale: **voksede**)."
            },
            {
                "contextDa": "Samtale med naboen (5/5) — aftale om kaffe:",
                "contextEn": "Chat with a neighbor (5/5) — planning a coffee:",
                "questionEn": "Shall we grab a cup of coffee sometime?",
                "keyHintDa": "Emil nævner **to dage** på samme linje → vælg **tilføjelsesordet**.",
                "keyHintEn": "Emil names **two days** together → choose the **addition connector**.",
                "lines": [
                    {
                        "speaker": "Nabo",
                        "text": "»Skal vi tage en kop kaffe en dag?«"
                    },
                    {
                        "speaker": "Emil",
                        "text": "»Meget gerne! Jeg har fri lørdag ___ søndag.«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "promptEn": "Choose the right connector:",
                "options": [
                    "og",
                    "men",
                    "fordi",
                    "indtil"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Meget gerne! Jeg har fri lørdag **og** søndag.«",
                "feedbackEn": "Correct! **og** (and) links the two days."
            }
        ],
        "personal": {
            "promptDa": "Skriv din egen danske sætning om natur eller fritid:",
            "promptEn": "Write your own Danish sentence about nature or free time:",
            "prefix": "I weekenden er jeg ofte ude i ",
            "middle": ", for ",
            "suffix": ".",
            "prefixEn": "On weekends I am often outside in ",
            "middleEn": ", because ",
            "suffixEn": ".",
            "chips1": [
                "parken",
                "skoven",
                "haven"
            ],
            "chips1En": {
                "parken": "the park",
                "skoven": "the forest",
                "haven": "the garden"
            },
            "chips2": [
                "jeg nyder frisk luft",
                "solskin gør mig glad",
                "der er helt stille"
            ],
            "chips2En": {
                "jeg nyder frisk luft": "I enjoy fresh air",
                "solskin gør mig glad": "sunshine makes me happy",
                "der er helt stille": "it is completely quiet there"
            },
            "hintEn": "Word help: **ude** (outside), **for** (because), **frisk luft** (fresh air), **solskin** (sunshine)."
        }
    },
    {
        "id": "kasper",
        "sourceDel": 2,
        "person": "Kasper",
        "iconKey": "bag",
        "introImage": "assets/grantraeet_nutiden/kasper_intro.jpg",
        "titleDa": "Indkøb & gæster",
        "titleEn": "Shopping & guests",
        "transferWords": [
            "kiggede",
            "tog",
            "små",
            "varm",
            "for"
        ],
        "storyIntroDa": "Kasper handler ind hos bageren og i supermarkedet, for han får gæster til kaffe i eftermiddag. Han køber seks små boller, kiggede på kanelsneglene og tog en pose røde æbler ovre ved indgangen.",
        "storyIntroEn": "Kasper shops for afternoon coffee guests. Notice the Part 2 words: **for** (because), **små** (small), **kiggede** (looked), **tog** (took), **røde** (red).",
        "mirror": {
            "fairyQuote": "De hængte røde **æbler** og små **papirhjerter** på grenene.",
            "everydayTemplate": "Kasper tog røde **æbler** og små ___ i supermarkedet.",
            "promptDa": "Vælg et almindeligt hverdagsord fra Kaspers intro-tekst:",
            "promptEn": "Choose the everyday shopping word from Kasper’s intro above:",
            "options": [
                "kager",
                "grene",
                "mus",
                "økser"
            ],
            "correct": 0,
            "feedbackDa": "Rigtigt! »Kasper tog røde æbler og små **kager** i supermarkedet.«",
            "feedbackEn": "Correct! **kager** (cakes) fits the supermarket, while **tog** (took), **røde æbler** (red apples), and **små** (small) come straight from Part 2."
        },
        "builder": {
            "instructionDa": "Byg en sætning om Kaspers indkøb med **for**:",
            "instructionEn": "Build a sentence about Kasper’s shopping using **for**:",
            "meaningEn": "Kasper took red apples and small cakes, because he was having guests.",
            "chunks": [
                {
                    "text": "Kasper",
                    "role": "sub",
                    "slotLabelDa": "1. Hvem",
                    "slotLabelEn": "1. Who"
                },
                {
                    "text": "tog røde æbler",
                    "role": "vrb",
                    "slotLabelDa": "2. Handling + hvad",
                    "slotLabelEn": "2. Action + what"
                },
                {
                    "text": "og små kager,",
                    "role": "adv",
                    "slotLabelDa": "3. Tilføjelse",
                    "slotLabelEn": "3. Addition"
                },
                {
                    "text": "for han skulle have gæster.",
                    "role": "konj",
                    "slotLabelDa": "4. Årsag",
                    "slotLabelEn": "4. Cause"
                }
            ],
            "shuffleOrder": [
                1,
                3,
                0,
                2
            ],
            "feedbackDa": "Flot! »Kasper tog røde æbler og små kager, for han skulle have gæster.«",
            "feedbackEn": "Great! **tog** (took), **små** (small, plural of *lille*), **for** (because), **skulle have** (was having)."
        },
        "dialogs": [
            {
                "contextDa": "Hos bageren (1/5) — Kasper bestiller brød:",
                "contextEn": "At the bakery (1/5) — Kasper orders bread:",
                "questionEn": "Hi, what can I get you today?",
                "keyHintDa": "Kasper forklarer **grunden** i en hovedsætning → vælg **årsagsordet**.",
                "keyHintEn": "Kasper explains the **reason** → choose the **cause connector**.",
                "lines": [
                    {
                        "speaker": "Ekspedient",
                        "text": "»Hej, hvad må det være i dag?«"
                    },
                    {
                        "speaker": "Kasper",
                        "text": "»Hej, jeg skal have lidt ekstra brød, ___ jeg får gæster i eftermiddag.«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "promptEn": "Choose the right connector:",
                "options": [
                    "for",
                    "men",
                    "eller",
                    "indtil"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Hej, jeg skal have lidt ekstra brød, **for** jeg får gæster i eftermiddag.«",
                "feedbackEn": "Correct! **for** (because/for) explains why he needs extra bread."
            },
            {
                "contextDa": "Hos bageren (2/5) — brød eller boller:",
                "contextEn": "At the bakery (2/5) — loaf or rolls:",
                "questionEn": "Would you like a large loaf or rolls?",
                "keyHintDa": "*boller* er **flertal** → vælg flertalsformen af *lille*.",
                "keyHintEn": "*boller* is **plural** → choose the plural form of *lille*.",
                "lines": [
                    {
                        "speaker": "Ekspedient",
                        "text": "»Skal det være et stort brød eller boller?«"
                    },
                    {
                        "speaker": "Kasper",
                        "text": "»Jeg vil gerne have seks ___ boller til kaffen.«"
                    }
                ],
                "promptDa": "Vælg den rigtige form af adjektivet:",
                "promptEn": "Choose the right adjective form:",
                "options": [
                    "små",
                    "lille",
                    "lillet",
                    "småt"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Jeg vil gerne have seks **små** boller til kaffen.«",
                "feedbackEn": "Correct! **lille** (small, singular) becomes **små** (small) in the plural."
            },
            {
                "contextDa": "Samtale hos bageren / ved kassen (3/5) — frugt:",
                "contextEn": "At the bakery / checkout (3/5) — fruit:",
                "questionEn": "Do you want some fruit as well?",
                "keyHintDa": "Kasper vælger *lige nu* (**nutid**) → vælg nutidsformen af *at tage* (eventyret brugte datid *tog*).",
                "keyHintEn": "Kasper chooses *right now* (**present tense**) → choose the present form of *at tage* (the fairy tale used past *tog*).",
                "lines": [
                    {
                        "speaker": "Ekspedient",
                        "text": "»Skal du have frugt med også?«"
                    },
                    {
                        "speaker": "Kasper",
                        "text": "»Ja, jeg ___ en pose æbler med hjem.«"
                    }
                ],
                "promptDa": "Vælg det rigtige verbum i nutid:",
                "promptEn": "Choose the right present-tense verb:",
                "options": [
                    "tager",
                    "tog",
                    "tage",
                    "taget"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Ja, jeg **tager** en pose æbler med hjem.«",
                "feedbackEn": "Correct! **tager** (take) is present tense of *at tage* (past tense in the fairy tale: **tog**)."
            },
            {
                "contextDa": "Ved kassen (4/5) — hvilke æbler:",
                "contextEn": "At the checkout (4/5) — which apples:",
                "questionEn": "Are those the green or the red apples?",
                "keyHintDa": "*æbler* er **flertal** → vælg den rigtige form af *rød*.",
                "keyHintEn": "*æbler* is **plural** → choose the right form of *rød*.",
                "lines": [
                    {
                        "speaker": "Ekspedient",
                        "text": "»Er det de grønne eller de røde æbler?«"
                    },
                    {
                        "speaker": "Kasper",
                        "text": "»Det er de ___ æbler — de er sødere.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adjektiv:",
                "promptEn": "Choose the right adjective:",
                "options": [
                    "røde",
                    "rød",
                    "rødt",
                    "rødere"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Det er de **røde** æbler — de er sødere.«",
                "feedbackEn": "Correct! **røde** (red — plural takes **-e**) agrees with **æbler**."
            },
            {
                "contextDa": "Ved kassen (5/5) — kanelsnegle til kaffen:",
                "contextEn": "At the checkout (5/5) — cinnamon rolls for coffee:",
                "questionEn": "Would you like cake as well?",
                "keyHintDa": "Kasper taler om *før* (**datid**) → vælg datidsformen af *at kigge*.",
                "keyHintEn": "Kasper talks about earlier (**past tense**) → choose the past form of *at kigge*.",
                "lines": [
                    {
                        "speaker": "Ekspedient",
                        "text": "»Vil du have kage med også?«"
                    },
                    {
                        "speaker": "Kasper",
                        "text": "»Ja tak, jeg ___ på kanelsneglene før — jeg tager fire.«"
                    }
                ],
                "promptDa": "Vælg det rigtige verbum i datid:",
                "promptEn": "Choose the right past-tense verb:",
                "options": [
                    "kiggede",
                    "kigger",
                    "kigge",
                    "kigget"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Ja tak, jeg **kiggede** på kanelsneglene før — jeg tager fire.«",
                "feedbackEn": "Correct! **kiggede** (looked) is past tense of *at kigge*."
            }
        ],
        "personal": {
            "promptDa": "Skriv din egen danske sætning om indkøb:",
            "promptEn": "Write your own Danish sentence about shopping:",
            "prefix": "Jeg køber ofte ",
            "middle": ", for ",
            "suffix": ".",
            "prefixEn": "I often buy ",
            "middleEn": ", because ",
            "suffixEn": ".",
            "chips1": [
                "røde æbler og brød",
                "varm kaffe og små kager",
                "friske grøntsager"
            ],
            "chips1En": {
                "røde æbler og brød": "red apples and bread",
                "varm kaffe og små kager": "warm coffee and small cakes",
                "friske grøntsager": "fresh vegetables"
            },
            "chips2": [
                "jeg får gæster",
                "vi spiser sammen",
                "det smager dejligt"
            ],
            "chips2En": {
                "jeg får gæster": "I am having guests",
                "vi spiser sammen": "we eat together",
                "det smager dejligt": "it tastes lovely"
            },
            "hintEn": "Word help: **ofte** (often), **for** (because), **små** (small), **dejligt** (lovely)."
        }
    },
    {
        "id": "henrik",
        "sourceDel": 2,
        "person": "Henrik",
        "iconKey": "moon",
        "introImage": "assets/grantraeet_nutiden/henrik_intro.jpg",
        "titleDa": "Hos lægen",
        "titleEn": "At the doctor’s",
        "transferWords": [
            "pludselig",
            "stille",
            "varm",
            "så",
            "før"
        ],
        "storyIntroDa": "I går aftes fik Henrik pludselig ondt i halsen. Han lå helt stille i sengen, men kunne ikke sove. I morges drak han en varm kop te med honning, så nu sidder han hos lægen, før weekenden begynder.",
        "storyIntroEn": "Henrik suddenly got a sore throat and is at the doctor’s. Notice the Part 2 words: **pludselig** (suddenly), **stille** (quiet/still), **varm** (warm), **så** (so), **før** (before).",
        "mirror": {
            "fairyQuote": "Træet stod helt **stille** og ventede i den varme **stue**.",
            "everydayTemplate": "Henrik sad stille og ventede hos ___, før det blev hans tur.",
            "promptDa": "Skift eventyr-stedet (*stue*) ud med hverdagsstedet fra Henriks intro:",
            "promptEn": "Swap the fairy-tale place (*stue*) for the everyday place from Henrik’s intro:",
            "options": [
                "lægen",
                "skoven",
                "vognen",
                "juletræet"
            ],
            "correct": 0,
            "feedbackDa": "Rigtigt! »Henrik sad stille og ventede hos **lægen**, før det blev hans tur.«",
            "feedbackEn": "Correct! **lægen** (the doctor) is everyday life, while **stille** (quiet/still) and **før** (before) come straight from Part 2."
        },
        "builder": {
            "instructionDa": "Byg en hverdagssætning om Henrik med **før**:",
            "instructionEn": "Build an everyday sentence about Henrik using **før**:",
            "meaningEn": "Henrik drank a warm cup of tea before he went to the doctor.",
            "chunks": [
                {
                    "text": "Henrik",
                    "role": "sub",
                    "slotLabelDa": "1. Hvem",
                    "slotLabelEn": "1. Who"
                },
                {
                    "text": "drak en varm kop te,",
                    "role": "vrb",
                    "slotLabelDa": "2. Handling",
                    "slotLabelEn": "2. Action"
                },
                {
                    "text": "før",
                    "role": "konj",
                    "slotLabelDa": "3. Tid",
                    "slotLabelEn": "3. Time"
                },
                {
                    "text": "han gik til lægen.",
                    "role": "adv",
                    "slotLabelDa": "4. Hvad der skete",
                    "slotLabelEn": "4. What happened"
                }
            ],
            "shuffleOrder": [
                3,
                0,
                2,
                1
            ],
            "feedbackDa": "Flot! »Henrik drak en varm kop te, før han gik til lægen.«",
            "feedbackEn": "Great! **drak** (drank), **varm** (warm), **før** (before), **lægen** (the doctor)."
        },
        "dialogs": [
            {
                "contextDa": "Hos lægen (1/5) — Henrik fortæller om sin hals:",
                "contextEn": "At the doctor’s (1/5) — Henrik explains his sore throat:",
                "questionEn": "Hi Henrik, what brings you in today?",
                "keyHintDa": "Smerten kom **uventet på et øjeblik** → vælg **tidsadverbiet**.",
                "keyHintEn": "The pain came **unexpectedly in an instant** → choose the **time adverb**.",
                "lines": [
                    {
                        "speaker": "Læge",
                        "text": "»Hej Henrik, hvad kommer du med i dag?«"
                    },
                    {
                        "speaker": "Henrik",
                        "text": "»Jeg har haft ondt i halsen. Det kom ___ i går aftes.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adverbium:",
                "promptEn": "Choose the right adverb:",
                "options": [
                    "pludselig",
                    "aldrig",
                    "oppe",
                    "højt"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Det kom **pludselig** i går aftes.«",
                "feedbackEn": "Correct! **pludselig** (suddenly) marks the sudden onset."
            },
            {
                "contextDa": "Hos lægen (2/5) — om nattesøvnen:",
                "contextEn": "At the doctor’s (2/5) — about sleep:",
                "questionEn": "Did you sleep properly last night?",
                "keyHintDa": "Henrik beskriver **hvordan** han lå i sengen (uden bevægelse/larm) → vælg **mådesadverbiet**.",
                "keyHintEn": "Henrik describes **how** he lay in bed (without moving) → choose the **manner adverb**.",
                "lines": [
                    {
                        "speaker": "Læge",
                        "text": "»Har du sovet ordentligt i nat?«"
                    },
                    {
                        "speaker": "Henrik",
                        "text": "»Ikke rigtig. Jeg lå helt ___ i sengen, men kunne ikke falde i søvn.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adverbium:",
                "promptEn": "Choose the right adverb:",
                "options": [
                    "stille",
                    "højt",
                    "pludselig",
                    "aldrig"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Jeg lå helt **stille** i sengen, men kunne ikke falde i søvn.«",
                "feedbackEn": "Correct! **helt stille** (completely still/quiet)."
            },
            {
                "contextDa": "Hos lægen (3/5) — hvad Henrik har prøvet:",
                "contextEn": "At the doctor’s (3/5) — what Henrik tried:",
                "questionEn": "Have you tried drinking something for your throat?",
                "keyHintDa": "Vælg **adjektivet** for høj temperatur (*en* kop te).",
                "keyHintEn": "Choose the **adjective** for warm (*en* kop te).",
                "lines": [
                    {
                        "speaker": "Læge",
                        "text": "»Har du prøvet at drikke noget for halsen?«"
                    },
                    {
                        "speaker": "Henrik",
                        "text": "»Ja, jeg drak en ___ kop te med honning i morges.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adjektiv:",
                "promptEn": "Choose the right adjective:",
                "options": [
                    "varm",
                    "kold",
                    "mørk",
                    "lille"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Ja, jeg drak en **varm** kop te med honning i morges.«",
                "feedbackEn": "Correct! **varm** (warm) agrees with *en kop te* (*en*-word)."
            },
            {
                "contextDa": "Hos lægen (4/5) — lægens vurdering:",
                "contextEn": "At the doctor’s (4/5) — the doctor’s assessment:",
                "questionEn": "Luckily it just looks like an ordinary cold.",
                "keyHintDa": "Henrik spørger til **konsekvensen/følgen** → vælg **følge-sammenhængsordet**.",
                "keyHintEn": "Henrik asks about the **consequence/result** → choose the **result connector**.",
                "lines": [
                    {
                        "speaker": "Læge",
                        "text": "»Det ser heldigvis bare ud til at være en almindelig forkølelse.«"
                    },
                    {
                        "speaker": "Henrik",
                        "text": "»Okay, ___ jeg skal bare tage den med ro et par dage?«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "promptEn": "Choose the right connector:",
                "options": [
                    "så",
                    "eller",
                    "før",
                    "men"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Okay, **så** jeg skal bare tage den med ro et par dage?«",
                "feedbackEn": "Correct! **så** (so) introduces the logical conclusion."
            },
            {
                "contextDa": "Hos lægen (5/5) — opfølgning:",
                "contextEn": "At the doctor’s (5/5) — follow-up:",
                "questionEn": "Yes, stay home tomorrow and see how you feel.",
                "keyHintDa": "Det handler om **rækkefølge i tid** → vælg **tids-sammenhængsordet**.",
                "keyHintEn": "This is about **time sequence** → choose the **time connector**.",
                "lines": [
                    {
                        "speaker": "Læge",
                        "text": "»Ja, bliv hjemme i morgen og se, hvordan du har det.«"
                    },
                    {
                        "speaker": "Henrik",
                        "text": "»Tak, jeg ringer igen, ___ weekenden begynder, hvis det ikke bliver bedre.«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "promptEn": "Choose the right connector:",
                "options": [
                    "før",
                    "for",
                    "men",
                    "eller"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Tak, jeg ringer igen, **før** weekenden begynder…«",
                "feedbackEn": "Correct! **før** (before — time) vs. **for** (because — cause)."
            }
        ],
        "personal": {
            "promptDa": "Skriv din egen danske sætning om din aften:",
            "promptEn": "Write your own Danish sentence about your evening:",
            "prefix": "Om aftenen tænder jeg ",
            "middle": ", så ",
            "suffix": ".",
            "prefixEn": "In the evening I turn on ",
            "middleEn": ", so ",
            "suffixEn": ".",
            "chips1": [
                "små lys i stuen",
                "lampen ved sofaen",
                "lys på altanen"
            ],
            "chips1En": {
                "små lys i stuen": "small lights in the living room",
                "lampen ved sofaen": "the lamp by the sofa",
                "lys på altanen": "lights on the balcony"
            },
            "chips2": [
                "stuen bliver varm og lys",
                "jeg kan læse stille",
                "aftenen føles hyggelig"
            ],
            "chips2En": {
                "stuen bliver varm og lys": "the living room becomes warm and bright",
                "jeg kan læse stille": "I can read quietly",
                "aftenen føles hyggelig": "the evening feels cozy"
            },
            "hintEn": "Word help: **tænder** (turn on / light), **små lys** (small lights), **så** (so), **stille** (quietly)."
        }
    },
    {
        "id": "clara",
        "sourceDel": 2,
        "person": "Clara",
        "iconKey": "gift",
        "introImage": "assets/grantraeet_nutiden/clara_intro.jpg",
        "titleDa": "Fest & fødselsdag",
        "titleEn": "Party & birthday",
        "transferWords": [
            "gaver",
            "dansede",
            "sang",
            "helt stille",
            "før"
        ],
        "storyIntroDa": "På lørdag holder Clara fødselsdag for sine venner og kolleger. De skal spise klokken seks, før det bliver sent, og hun vil ikke have fine gaver — bare en helt rolig og hyggelig aften. Sidste år sang de og dansede i stuen til over midnat.",
        "storyIntroEn": "Clara is hosting a birthday dinner on Saturday. Notice the Part 2 words: **før** (before), **fine** (nice/fine), **helt** (completely), **sang** (sang), **dansede** (danced).",
        "mirror": {
            "fairyQuote": "Børnene dansede rundt om **juletræet** og sang højt.",
            "everydayTemplate": "Til Claras fødselsdag sang vennerne og dansede rundt om ___.",
            "promptDa": "Skift *juletræet* ud med hverdagsordet fra Claras intro:",
            "promptEn": "Swap *juletræet* for the everyday word from Clara’s intro:",
            "options": [
                "bordet",
                "grantræet",
                "skoven",
                "baljen"
            ],
            "correct": 0,
            "feedbackDa": "Rigtigt! »Til Claras fødselsdag sang vennerne og dansede rundt om **bordet**.«",
            "feedbackEn": "Correct! **bordet** (the table) fits a birthday party, while **sang** (sang), **dansede** (danced), and **rundt om** (around) come directly from Part 2."
        },
        "builder": {
            "instructionDa": "Byg en sætning om Claras fest med **før**:",
            "instructionEn": "Build a sentence about Clara’s party using **før**:",
            "meaningEn": "All her friends stood completely quiet before they sang and danced.",
            "chunks": [
                {
                    "text": "Alle vennerne",
                    "role": "sub",
                    "slotLabelDa": "1. Hvem",
                    "slotLabelEn": "1. Who"
                },
                {
                    "text": "stod helt stille,",
                    "role": "vrb",
                    "slotLabelDa": "2. Handling + måde",
                    "slotLabelEn": "2. Action + manner"
                },
                {
                    "text": "før",
                    "role": "konj",
                    "slotLabelDa": "3. Tid",
                    "slotLabelEn": "3. Time"
                },
                {
                    "text": "de sang og dansede.",
                    "role": "adv",
                    "slotLabelDa": "4. Hvad der skete",
                    "slotLabelEn": "4. What happened"
                }
            ],
            "shuffleOrder": [
                2,
                0,
                3,
                1
            ],
            "feedbackDa": "Flot! »Alle vennerne stod helt stille, før de sang og dansede.«",
            "feedbackEn": "Great! **helt stille** (completely quiet), **før** (before), **sang** (sang), **dansede** (danced)."
        },
        "dialogs": [
            {
                "contextDa": "Invitation til fødselsdag (1/5) — tidspunktet:",
                "contextEn": "Birthday invitation (1/5) — the time:",
                "questionEn": "Hi Clara, are you having a birthday party on Saturday?",
                "keyHintDa": "Det handler om **rækkefølge i tid** → vælg **tids-sammenhængsordet**.",
                "keyHintEn": "This is about **time sequence** → choose the **time connector**.",
                "lines": [
                    {
                        "speaker": "Kollega",
                        "text": "»Hej Clara, holder du fødselsdag på lørdag?«"
                    },
                    {
                        "speaker": "Clara",
                        "text": "»Ja! Kom klokken seks, så vi kan spise, ___ det bliver sent.«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "promptEn": "Choose the right connector:",
                "options": [
                    "før",
                    "for",
                    "men",
                    "eller"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Kom klokken seks, så vi kan spise, **før** det bliver sent.«",
                "feedbackEn": "Correct! **før** (before — time) vs. **for** (because — cause)."
            },
            {
                "contextDa": "Invitation til fødselsdag (2/5) — skal man tage noget med?",
                "contextEn": "Birthday invitation (2/5) — should I bring anything?",
                "questionEn": "I would love to! Should I bring anything?",
                "keyHintDa": "*gaver* står i **flertal** → vælg den rigtige form af *fin*.",
                "keyHintEn": "*gaver* is **plural** → choose the right form of *fin*.",
                "lines": [
                    {
                        "speaker": "Kollega",
                        "text": "»Det vil jeg meget gerne! Skal jeg tage noget med?«"
                    },
                    {
                        "speaker": "Clara",
                        "text": "»Nej, du skal slet ikke tage ___ gaver med — bare kom!«"
                    }
                ],
                "promptDa": "Vælg det rigtige adjektiv:",
                "promptEn": "Choose the right adjective:",
                "options": [
                    "fine",
                    "fin",
                    "fint",
                    "finest"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Nej, du skal slet ikke tage **fine** gaver med — bare kom!«",
                "feedbackEn": "Correct! **fine** (nice/fancy — plural takes **-e**) agrees with **gaver** (gifts)."
            },
            {
                "contextDa": "Invitation til fødselsdag (3/5) — hvor mange kommer der?",
                "contextEn": "Birthday invitation (3/5) — how many are coming?",
                "questionEn": "Will there be many of us for dinner?",
                "keyHintDa": "Vælg forstærkeren, der betyder **100 % / fuldstændig**.",
                "keyHintEn": "Choose the intensifier meaning **100% / completely**.",
                "lines": [
                    {
                        "speaker": "Kollega",
                        "text": "»Bliver vi mange til middagen?«"
                    },
                    {
                        "speaker": "Clara",
                        "text": "»Vi bliver otte, så det bliver ___ roligt og hyggeligt.«"
                    }
                ],
                "promptDa": "Vælg det rigtige gradsadverbium:",
                "promptEn": "Choose the right degree adverb:",
                "options": [
                    "helt",
                    "lidt",
                    "aldrig",
                    "ned"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Vi bliver otte, så det bliver **helt** roligt og hyggeligt.«",
                "feedbackEn": "Correct! **helt** (completely) intensifies **roligt** (calm/relaxed)."
            },
            {
                "contextDa": "Invitation til fødselsdag (4/5) — minder fra sidste år:",
                "contextEn": "Birthday invitation (4/5) — memories from last year:",
                "questionEn": "Last year was a really fun evening.",
                "keyHintDa": "Vælg **datidsformen** af *at synge*.",
                "keyHintEn": "Choose the **past tense** form of *at synge*.",
                "lines": [
                    {
                        "speaker": "Kollega",
                        "text": "»Sidste år var det virkelig en sjov aften.«"
                    },
                    {
                        "speaker": "Clara",
                        "text": "»Ja, kan du huske, at vi ___ fødselsdagssang to gange?«"
                    }
                ],
                "promptDa": "Vælg det rigtige verbum i datid:",
                "promptEn": "Choose the right past-tense verb:",
                "options": [
                    "sang",
                    "synger",
                    "synge",
                    "sunget"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Ja, kan du huske, at vi **sang** fødselsdagssang to gange?«",
                "feedbackEn": "Correct! **sang** (sang) is the irregular past tense of *at synge*."
            },
            {
                "contextDa": "Invitation til fødselsdag (5/5) — musik bagefter:",
                "contextEn": "Birthday invitation (5/5) — music afterwards:",
                "questionEn": "And afterwards we put music on!",
                "keyHintDa": "Vælg **datidsformen** af *at danse*.",
                "keyHintEn": "Choose the **past tense** form of *at danse*.",
                "lines": [
                    {
                        "speaker": "Kollega",
                        "text": "»Og bagefter satte vi musik på!«"
                    },
                    {
                        "speaker": "Clara",
                        "text": "»Ja, vi ___ i stuen til over midnat!«"
                    }
                ],
                "promptDa": "Vælg det rigtige verbum i datid:",
                "promptEn": "Choose the right past-tense verb:",
                "options": [
                    "dansede",
                    "danser",
                    "danse",
                    "danset"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Ja, vi **dansede** i stuen til over midnat!«",
                "feedbackEn": "Correct! **dansede** (danced) is past tense of *at danse*."
            }
        ],
        "personal": {
            "promptDa": "Skriv din egen danske sætning om en fest eller fødselsdag:",
            "promptEn": "Write your own Danish sentence about a party or birthday:",
            "prefix": "Til fest ",
            "middle": ", før ",
            "suffix": ".",
            "prefixEn": "At a party ",
            "middleEn": ", before ",
            "suffixEn": ".",
            "chips1": [
                "spiser vi god mad",
                "synger vi højt",
                "giver vi fine gaver"
            ],
            "chips1En": {
                "spiser vi god mad": "we eat good food",
                "synger vi højt": "we sing loudly",
                "giver vi fine gaver": "we give nice gifts"
            },
            "chips2": [
                "vi danser i stuen",
                "vi drikker varm kaffe",
                "gæsterne går hjem"
            ],
            "chips2En": {
                "vi danser i stuen": "we dance in the living room",
                "vi drikker varm kaffe": "we drink warm coffee",
                "gæsterne går hjem": "the guests go home"
            },
            "hintEn": "Word help: **højt** (loudly), **fine gaver** (nice gifts), **før** (before), **danser** (dance)."
        }
    },
    {
        "id": "jonas",
        "sourceDel": 3,
        "person": "Jonas",
        "iconKey": "work",
        "introImage": "assets/grantraeet_nutiden/jonas_intro.jpg",
        "titleDa": "Nyt arbejde",
        "titleEn": "New job",
        "transferWords": [
            "begynder",
            "endelig",
            "igen",
            "stille",
            "fordi"
        ],
        "storyIntroDa": "Efter flere måneder uden job begynder Jonas endelig på sit nye arbejde. Han er glad igen, fordi hans kolleger er venlige og hjælpsomme. På kontoret er der stille om morgenen, når morgenmødet begynder.",
        "storyIntroEn": "Jonas is starting his new job. Notice the Part 3 words: **begynder** (begins), **endelig** (finally), **igen** (again), **fordi** (because), **stille** (quiet).",
        "mirror": {
            "fairyQuote": "Nu **begynder** livet **igen**, tænkte det gamle grantræ.",
            "everydayTemplate": "I dag **begynder** Jonas endelig på sit nye ___.",
            "promptDa": "Skift eventyret ud med det rigtige hverdagsord (*et*-ord):",
            "promptEn": "Choose the right everyday noun (*et*-word) for Jonas:",
            "options": [
                "arbejde",
                "juletræ",
                "loft",
                "forår"
            ],
            "correct": 0,
            "feedbackDa": "Rigtigt! »I dag begynder Jonas endelig på sit nye **arbejde**.«",
            "feedbackEn": "Correct! **arbejde** (job/work) replaces the fairy tale, while **begynder** (begins) and **endelig** (finally) stay identical."
        },
        "builder": {
            "instructionDa": "Byg en sætning om Jonas med **fordi**:",
            "instructionEn": "Build a sentence about Jonas using **fordi**:",
            "meaningEn": "Jonas is happy again because his colleagues are friendly.",
            "chunks": [
                {
                    "text": "Jonas",
                    "role": "sub",
                    "slotLabelDa": "1. Hvem",
                    "slotLabelEn": "1. Who"
                },
                {
                    "text": "er glad igen,",
                    "role": "vrb",
                    "slotLabelDa": "2. Tilstand",
                    "slotLabelEn": "2. State"
                },
                {
                    "text": "fordi",
                    "role": "konj",
                    "slotLabelDa": "3. Årsag",
                    "slotLabelEn": "3. Cause"
                },
                {
                    "text": "hans kolleger er venlige.",
                    "role": "adv",
                    "slotLabelDa": "4. Forklaring",
                    "slotLabelEn": "4. Reason"
                }
            ],
            "shuffleOrder": [
                3,
                1,
                0,
                2
            ],
            "feedbackDa": "Flot! »Jonas er glad igen, fordi hans kolleger er venlige.«",
            "feedbackEn": "Great! **glad igen** (happy again), **fordi** (because), **venlige** (friendly)."
        },
        "dialogs": [
            {
                "contextDa": "Første dag på nyt job (1/5) — velkomst:",
                "contextEn": "First day at a new job (1/5) — welcome:",
                "questionEn": "Welcome aboard, Jonas! Are you happy to have started?",
                "keyHintDa": "Jonas giver **grunden** i en ledsætning → vælg **årsagsordet**.",
                "keyHintEn": "Jonas gives the **reason** → choose the **cause connector**.",
                "lines": [
                    {
                        "speaker": "Kollega",
                        "text": "»Velkommen til, Jonas! Er du glad for at være startet?«"
                    },
                    {
                        "speaker": "Jonas",
                        "text": "»Ja, meget — ___ jeg har glædet mig til det her job.«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "promptEn": "Choose the right connector:",
                "options": [
                    "fordi",
                    "men",
                    "indtil",
                    "eller"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Ja, meget — **fordi** jeg har glædet mig til det her job.«",
                "feedbackEn": "Correct! **fordi** (because) introduces the reason."
            },
            {
                "contextDa": "Første dag på nyt job (2/5) — efter ventetiden:",
                "contextEn": "First day at a new job (2/5) — after the wait:",
                "questionEn": "The hiring process took a little while too, didn’t it?",
                "keyHintDa": "Jonas viser lettelse **efter en lang ventetid** → vælg **tidsadverbiet**.",
                "keyHintEn": "Jonas expresses relief **after a long wait** → choose the **time adverb**.",
                "lines": [
                    {
                        "speaker": "Kollega",
                        "text": "»Det tog også lidt tid med ansættelsen, ikke?«"
                    },
                    {
                        "speaker": "Jonas",
                        "text": "»Jo, men nu er jeg her ___!«"
                    }
                ],
                "promptDa": "Vælg det rigtige tidsadverbium:",
                "promptEn": "Choose the right time adverb:",
                "options": [
                    "endelig",
                    "aldrig",
                    "ned",
                    "oppe"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Jo, men nu er jeg her **endelig**!«",
                "feedbackEn": "Correct! **endelig** (finally / at last) marks relief after waiting."
            },
            {
                "contextDa": "Første dag på nyt job (3/5) — vagtplan og møder:",
                "contextEn": "First day at a new job (3/5) — schedule and meetings:",
                "questionEn": "Shall we go through your schedule quickly?",
                "keyHintDa": "**Nutidsformen** af *at begynde* bruges om faste rutiner.",
                "keyHintEn": "**Present tense** of *at begynde* is used for regular routines.",
                "lines": [
                    {
                        "speaker": "Kollega",
                        "text": "»Skal vi lige gennemgå din vagtplan?«"
                    },
                    {
                        "speaker": "Jonas",
                        "text": "»Ja tak. Hvornår ___ morgenmødet normalt?«"
                    }
                ],
                "promptDa": "Vælg det rigtige verbum i nutid:",
                "promptEn": "Choose the right present-tense verb:",
                "options": [
                    "begynder",
                    "begyndte",
                    "begynde",
                    "begyndt"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Ja tak. Hvornår **begynder** morgenmødet normalt?«",
                "feedbackEn": "Correct! **begynder** (begins/starts) is present tense of *at begynde*."
            },
            {
                "contextDa": "Første dag på nyt job (4/5) — mange nye ting:",
                "contextEn": "First day at a new job (4/5) — lots of new things:",
                "questionEn": "Half past eight. Is it manageable to remember all the new things?",
                "keyHintDa": "Jonas vil måske spørge **en gang til** → vælg **tidsadverbiet** for gentagelse.",
                "keyHintEn": "Jonas might ask **once more** → choose the **time adverb** for repetition.",
                "lines": [
                    {
                        "speaker": "Kollega",
                        "text": "»Klokken halv ni. Er det til at huske alle de nye ting?«"
                    },
                    {
                        "speaker": "Jonas",
                        "text": "»Det går fint, men måske spørger jeg dig lige ___ i morgen.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adverbium:",
                "promptEn": "Choose the right adverb:",
                "options": [
                    "igen",
                    "aldrig",
                    "ude",
                    "koldt"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »…måske spørger jeg dig lige **igen** i morgen.«",
                "feedbackEn": "Correct! **igen** (again) means once more."
            },
            {
                "contextDa": "Første dag på nyt job (5/5) — indtryk af kontoret:",
                "contextEn": "First day at a new job (5/5) — impression of the office:",
                "questionEn": "Just ask! What do you think of the office here?",
                "keyHintDa": "Kontoret er roligt uden støj → vælg **adjektivet** for stilhed.",
                "keyHintEn": "The office is calm without noise → choose the **adjective** for quiet.",
                "lines": [
                    {
                        "speaker": "Kollega",
                        "text": "»Du spørger bare! Hvordan synes du, her er på kontoret?«"
                    },
                    {
                        "speaker": "Jonas",
                        "text": "»Rigtig rart — her er ___ og nemt at koncentrere sig.«"
                    }
                ],
                "promptDa": "Vælg det rigtige ord:",
                "promptEn": "Choose the right word:",
                "options": [
                    "stille",
                    "højt",
                    "mørkt",
                    "gammelt"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Rigtig rart — her er **stille** og nemt at koncentrere sig.«",
                "feedbackEn": "Correct! **stille** (quiet) makes it easy to focus."
            }
        ],
        "personal": {
            "promptDa": "Skriv din egen danske sætning om arbejde eller en ny begyndelse:",
            "promptEn": "Write your own Danish sentence about work or a new start:",
            "prefix": "Jeg er glad, fordi ",
            "middle": " og ",
            "suffix": ".",
            "prefixEn": "I am happy because ",
            "middleEn": " and ",
            "suffixEn": ".",
            "chips1": [
                "jeg endelig har fri",
                "mit arbejde er stille",
                "jeg begynder på noget nyt"
            ],
            "chips1En": {
                "jeg endelig har fri": "I finally have time off",
                "mit arbejde er stille": "my workplace is quiet",
                "jeg begynder på noget nyt": "I am starting something new"
            },
            "chips2": [
                "mine kolleger er venlige",
                "dagen er lys",
                "jeg har god tid igen"
            ],
            "chips2En": {
                "mine kolleger er venlige": "my colleagues are friendly",
                "dagen er lys": "the day is bright",
                "jeg har god tid igen": "I have plenty of time again"
            },
            "hintEn": "Word help: **fordi** (because), **endelig** (finally), **stille** (quiet), **igen** (again)."
        }
    },
    {
        "id": "maja",
        "sourceDel": 3,
        "person": "Maja",
        "iconKey": "users",
        "introImage": "assets/grantraeet_nutiden/maja_intro.jpg",
        "titleDa": "Børnehave & familie",
        "titleEn": "Kindergarten & family",
        "transferWords": [
            "glædede sig",
            "aldrig",
            "gammel",
            "mens",
            "dejlige"
        ],
        "storyIntroDa": "Majas søn Noah glædede sig hele morgenen til at komme i børnehave. Maja tænkte på ham, mens hun sad på arbejde, og så dejlige billeder på Aula. På søndag skal de besøge hans gamle farmor — hendes pandekager glemmer han aldrig.",
        "storyIntroEn": "Maja picks up her son Noah from kindergarten. Notice the Part 3 words: **glædede sig** (looked forward), **mens** (while), **dejlige** (lovely), **gamle** (old), **aldrig** (never).",
        "mirror": {
            "fairyQuote": "Det gamle grantræ fortalte sine **dejlige historier** til de små **mus**.",
            "everydayTemplate": "Majas gamle farmor fortalte sine dejlige historier til ___.",
            "promptDa": "Skift eventyrets *mus* ud med familie-ordet fra Majas intro:",
            "promptEn": "Swap *mus* (mice) for the everyday family noun from Maja’s intro:",
            "options": [
                "børnene",
                "granerne",
                "stjernerne",
                "grenene"
            ],
            "correct": 0,
            "feedbackDa": "Rigtigt! »Majas gamle farmor fortalte sine dejlige historier til **børnene**.«",
            "feedbackEn": "Correct! **børnene** (the children) replaces the mice, while **gamle** (old) and **dejlige historier** (lovely stories) come straight from Part 3."
        },
        "builder": {
            "instructionDa": "Byg en sætning om Maja og Noah med **mens**:",
            "instructionEn": "Build a sentence about Maja and Noah using **mens**:",
            "meaningEn": "Maja thought about Noah while she sat at work.",
            "chunks": [
                {
                    "text": "Maja",
                    "role": "sub",
                    "slotLabelDa": "1. Hvem",
                    "slotLabelEn": "1. Who"
                },
                {
                    "text": "tænkte på Noah,",
                    "role": "vrb",
                    "slotLabelDa": "2. Handling",
                    "slotLabelEn": "2. Action"
                },
                {
                    "text": "mens",
                    "role": "konj",
                    "slotLabelDa": "3. Samtidighed",
                    "slotLabelEn": "3. Simultaneity"
                },
                {
                    "text": "hun sad på arbejde.",
                    "role": "adv",
                    "slotLabelDa": "4. Hvad hun gjorde",
                    "slotLabelEn": "4. What she did"
                }
            ],
            "shuffleOrder": [
                2,
                0,
                3,
                1
            ],
            "feedbackDa": "Flot! »Maja tænkte på Noah, mens hun sad på arbejde.«",
            "feedbackEn": "Great! **tænkte på** (thought about), **mens** (while), **sad** (sat)."
        },
        "dialogs": [
            {
                "contextDa": "Afhentning i børnehaven (1/5) — hvordan dagen har været:",
                "contextEn": "Pick-up at kindergarten (1/5) — how the day went:",
                "questionEn": "Hi Maja! Today has been a really good day for Noah.",
                "keyHintDa": "Noah så frem til dagen i morges (**datid** + refleksivt pronomen).",
                "keyHintEn": "Noah looked forward to the day this morning (**past tense** + reflexive pronoun).",
                "lines": [
                    {
                        "speaker": "Pædagog",
                        "text": "»Hej Maja! I dag har været en rigtig god dag for Noah.«"
                    },
                    {
                        "speaker": "Maja",
                        "text": "»Hvor godt! Han ___ også hele morgenen til at komme herned.«"
                    }
                ],
                "promptDa": "Vælg den rigtige datidsform:",
                "promptEn": "Choose the right past-tense form:",
                "options": [
                    "glædede sig",
                    "glæder sig",
                    "glæde sig",
                    "glædet sig"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Han **glædede sig** også hele morgenen til at komme herned.«",
                "feedbackEn": "Correct! **glædede sig** (looked forward) is past tense of *at glæde sig*."
            },
            {
                "contextDa": "Afhentning i børnehaven (2/5) — ude på legepladsen:",
                "contextEn": "Pick-up at kindergarten (2/5) — out on the playground:",
                "questionEn": "He played well with the other children out on the playground.",
                "keyHintDa": "To ting skete **på samme tid** → vælg sammenhængsordet for samtidighed.",
                "keyHintEn": "Two things happened **at the same time** → choose the simultaneity connector.",
                "lines": [
                    {
                        "speaker": "Pædagog",
                        "text": "»Han legede godt med de andre børn ude på legepladsen.«"
                    },
                    {
                        "speaker": "Maja",
                        "text": "»Det lyder godt. Jeg tænkte på ham, ___ jeg sad på arbejde.«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "promptEn": "Choose the right connector:",
                "options": [
                    "mens",
                    "fordi",
                    "eller",
                    "men"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Jeg tænkte på ham, **mens** jeg sad på arbejde.«",
                "feedbackEn": "Correct! **mens** (while) links two simultaneous actions."
            },
            {
                "contextDa": "Afhentning i børnehaven (3/5) — weekendplaner:",
                "contextEn": "Pick-up at kindergarten (3/5) — weekend plans:",
                "questionEn": "Are you doing anything special this weekend?",
                "keyHintDa": "Efter ejestedordet *hans* → vælg den rigtige form af *gammel*.",
                "keyHintEn": "After *hans* (his), choose the right form of *gammel*.",
                "lines": [
                    {
                        "speaker": "Pædagog",
                        "text": "»Skal I noget særligt i weekenden?«"
                    },
                    {
                        "speaker": "Maja",
                        "text": "»Ja, vi skal besøge hans ___ farmor på søndag.«"
                    }
                ],
                "promptDa": "Vælg den rigtige form af adjektivet:",
                "promptEn": "Choose the right adjective form:",
                "options": [
                    "gamle",
                    "gammel",
                    "gammelt",
                    "ældst"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Ja, vi skal besøge hans **gamle** farmor på søndag.«",
                "feedbackEn": "Correct! **gammel** (old) contracts to **gamle** after *hans*."
            },
            {
                "contextDa": "Afhentning i børnehaven (4/5) — hos farmor:",
                "contextEn": "Pick-up at kindergarten (4/5) — at grandmother’s:",
                "questionEn": "He will be happy about that!",
                "keyHintDa": "0 % (modsat *altid*) → vælg det nægtende **tidsadverbium**.",
                "keyHintEn": "0% (opposite of *altid*) → choose the negative **time adverb**.",
                "lines": [
                    {
                        "speaker": "Pædagog",
                        "text": "»Det bliver han da glad for!«"
                    },
                    {
                        "speaker": "Maja",
                        "text": "»Ja, han glemmer ___ hendes pandekager og historier.«"
                    }
                ],
                "promptDa": "Vælg det rigtige tidsadverbium:",
                "promptEn": "Choose the right time adverb:",
                "options": [
                    "aldrig",
                    "altid",
                    "ofte",
                    "endelig"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Ja, han glemmer **aldrig** hendes pandekager og historier.«",
                "feedbackEn": "Correct! **aldrig** (never) ⟷ **altid** (always)."
            },
            {
                "contextDa": "Afhentning i børnehaven (5/5) — farvel og tak:",
                "contextEn": "Pick-up at kindergarten (5/5) — goodbye and thanks:",
                "questionEn": "Remember rainwear on Monday if it rains.",
                "keyHintDa": "*billeder* står i **flertal** → vælg den rigtige form af *dejlig*.",
                "keyHintEn": "*billeder* is **plural** → choose the right form of *dejlig*.",
                "lines": [
                    {
                        "speaker": "Pædagog",
                        "text": "»Husk regntøj på mandag, hvis det regner.«"
                    },
                    {
                        "speaker": "Maja",
                        "text": "»Tak for i dag — og tak for nogle ___ billeder på Aula!«"
                    }
                ],
                "promptDa": "Vælg det rigtige adjektiv:",
                "promptEn": "Choose the right adjective:",
                "options": [
                    "dejlige",
                    "dejlig",
                    "dejligt",
                    "kedelig"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Tak for i dag — og tak for nogle **dejlige** billeder på Aula!«",
                "feedbackEn": "Correct! **dejlige** (lovely — plural takes **-e**) agrees with **billeder** (photos)."
            }
        ],
        "personal": {
            "promptDa": "Skriv din egen danske sætning om familie eller venner:",
            "promptEn": "Write your own Danish sentence about family or friends:",
            "prefix": "Jeg glæder mig altid, mens ",
            "middle": " og ",
            "suffix": ".",
            "prefixEn": "I am always happy while ",
            "middleEn": " and ",
            "suffixEn": ".",
            "chips1": [
                "vi spiser sammen",
                "børnene leger",
                "vi taler med familien"
            ],
            "chips1En": {
                "vi spiser sammen": "we eat together",
                "børnene leger": "the children play",
                "vi taler med familien": "we talk with the family"
            },
            "chips2": [
                "drikker varm te",
                "hører gode historier",
                "hygger os i stuen"
            ],
            "chips2En": {
                "drikker varm te": "drink warm tea",
                "hører gode historier": "hear good stories",
                "hygger os i stuen": "relax in the living room"
            },
            "hintEn": "Word help: **glæder mig** (look forward / am happy), **altid** (always), **mens** (while)."
        }
    },
    {
        "id": "omar",
        "sourceDel": 3,
        "person": "Omar",
        "iconKey": "sun",
        "introImage": "assets/grantraeet_nutiden/omar_intro.jpg",
        "titleDa": "Oprydning & gård",
        "titleEn": "Tidying up & courtyard",
        "transferWords": [
            "faktisk",
            "indtil",
            "lys",
            "sikkert",
            "hen til"
        ],
        "storyIntroDa": "I dag rydder Omar op på loftet — det var faktisk på tide, for kasserne har stået der i to år. Naboen hjælper ham med at bære en stor kasse ned ad trappen og hen til containeren. Tingene kan stå i gården, indtil storskrald kommer på torsdag, og Omar er sikkert færdig inden klokken fem.",
        "storyIntroEn": "Omar is clearing out his attic with help from a neighbor. Notice the Part 3 words: **faktisk** (actually), **ned** (down), **hen til** (over to), **indtil** (until), **sikkert** (probably).",
        "mirror": {
            "fairyQuote": "Da foråret endelig kom, trak de det gamle træ ned i den **lyse gård**.",
            "everydayTemplate": "Omar bar kasserne ned i den lyse ___ med sin nabo.",
            "promptDa": "Vælg stedet fra både eventyret og Omars intro:",
            "promptEn": "Choose the everyday place from both the fairy tale and Omar’s intro:",
            "options": [
                "gård",
                "skov",
                "stue",
                "vogn"
            ],
            "correct": 0,
            "feedbackDa": "Rigtigt! »Omar bar kasserne ned i den lyse **gård** med sin nabo.«",
            "feedbackEn": "Correct! **den lyse gård** (the bright courtyard) connects Part 3 directly to modern apartment life."
        },
        "builder": {
            "instructionDa": "Byg en sætning om Omar med **indtil**:",
            "instructionEn": "Build a sentence about Omar using **indtil**:",
            "meaningEn": "The things can stand in the courtyard until bulky waste comes on Thursday.",
            "chunks": [
                {
                    "text": "Tingene",
                    "role": "sub",
                    "slotLabelDa": "1. Hvad",
                    "slotLabelEn": "1. What"
                },
                {
                    "text": "kan stå i gården,",
                    "role": "vrb",
                    "slotLabelDa": "2. Handling + sted",
                    "slotLabelEn": "2. Action + place"
                },
                {
                    "text": "indtil",
                    "role": "konj",
                    "slotLabelDa": "3. Vendepunkt",
                    "slotLabelEn": "3. Turning point"
                },
                {
                    "text": "storskrald kommer på torsdag.",
                    "role": "adv",
                    "slotLabelDa": "4. Hvad der sker",
                    "slotLabelEn": "4. What happens"
                }
            ],
            "shuffleOrder": [
                3,
                0,
                2,
                1
            ],
            "feedbackDa": "Flot! »Tingene kan stå i gården, indtil storskrald kommer på torsdag.«",
            "feedbackEn": "Great! **kan stå** (can stand), **i gården** (in the courtyard), **indtil** (until)."
        },
        "dialogs": [
            {
                "contextDa": "Praktisk snak med naboen i gården (1/5) — oprydning på loftet:",
                "contextEn": "Practical chat with a neighbor in the courtyard (1/5) — tidying the attic:",
                "questionEn": "Hi Omar, are you tidying up the attic?",
                "keyHintDa": "Omar erkender, at det **i virkeligheden** var på tide → vælg **holdningsadverbiet**.",
                "keyHintEn": "Omar admits it was **really / actually** about time → choose the **attitude adverb**.",
                "lines": [
                    {
                        "speaker": "Nabo",
                        "text": "»Hej Omar, er du ved at rydde op på loftet?«"
                    },
                    {
                        "speaker": "Omar",
                        "text": "»Ja, det var ___ på tide — kasserne har stået der i to år.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adverbium:",
                "promptEn": "Choose the right adverb:",
                "options": [
                    "faktisk",
                    "aldrig",
                    "ned",
                    "oppe"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Ja, det var **faktisk** på tide — kasserne har stået der i to år.«",
                "feedbackEn": "Correct! **faktisk** (actually) adds natural nuance."
            },
            {
                "contextDa": "Praktisk snak i gården (2/5) — om storskrald:",
                "contextEn": "Practical chat in the courtyard (2/5) — about bulky waste:",
                "questionEn": "Do you know when bulky waste collection comes?",
                "keyHintDa": "Varighed frem til et **vendepunkt** (torsdag) → vælg **tids-sammenhængsordet**.",
                "keyHintEn": "Duration up to a **turning point** (Thursday) → choose the **time connector**.",
                "lines": [
                    {
                        "speaker": "Nabo",
                        "text": "»Ved du, hvornår storskrald kommer og henter?«"
                    },
                    {
                        "speaker": "Omar",
                        "text": "»Vi kan stille tingene her, ___ bilen kommer på torsdag.«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "promptEn": "Choose the right connector:",
                "options": [
                    "indtil",
                    "men",
                    "eller",
                    "fordi"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Vi kan stille tingene her, **indtil** bilen kommer på torsdag.«",
                "feedbackEn": "Correct! **indtil** (until) marks the endpoint."
            },
            {
                "contextDa": "Praktisk snak i gården (3/5) — hjælp med en kasse:",
                "contextEn": "Practical chat in the courtyard (3/5) — help with a box:",
                "questionEn": "Do you need a hand with the big box?",
                "keyHintDa": "Bevægelse **nedad** ad trappen (kort form = bevægelse) → vælg **retningsadverbiet**.",
                "keyHintEn": "Downward **movement** down the stairs (short form = movement) → choose the **direction adverb**.",
                "lines": [
                    {
                        "speaker": "Nabo",
                        "text": "»Skal du have hjælp med den store kasse?«"
                    },
                    {
                        "speaker": "Omar",
                        "text": "»Ja tak, hvis du lige hjælper mig med at bære den ___ ad trappen.«"
                    }
                ],
                "promptDa": "Vælg det rigtige retningsadverbium:",
                "promptEn": "Choose the right direction adverb:",
                "options": [
                    "ned",
                    "nede",
                    "oppe",
                    "inde"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »…hvis du lige hjælper mig med at bære den **ned** ad trappen.«",
                "feedbackEn": "Correct! **ned** (down — movement) vs. **nede** (down there — static)."
            },
            {
                "contextDa": "Praktisk snak i gården (4/5) — hvornår er du færdig?",
                "contextEn": "Practical chat in the courtyard (4/5) — when will you finish?",
                "questionEn": "Of course! Will you finish today?",
                "keyHintDa": "Omar vurderer sandsynligt, at han når det → vælg **holdningsadverbiet**.",
                "keyHintEn": "Omar estimates he will probably finish → choose the **attitude adverb**.",
                "lines": [
                    {
                        "speaker": "Nabo",
                        "text": "»Selvfølgelig! Bliver du færdig i dag?«"
                    },
                    {
                        "speaker": "Omar",
                        "text": "»Ja, jeg er ___ færdig inden klokken fem.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adverbium:",
                "promptEn": "Choose the right adverb:",
                "options": [
                    "sikkert",
                    "aldrig",
                    "ned",
                    "stille"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Ja, jeg er **sikkert** færdig inden klokken fem.«",
                "feedbackEn": "Correct! **sikkert** (probably / surely) expresses a likely estimate."
            },
            {
                "contextDa": "Praktisk snak i gården (5/5) — hvor skal kassen stå?",
                "contextEn": "Practical chat in the courtyard (5/5) — where should we put the box?",
                "questionEn": "Where should we put the box?",
                "keyHintDa": "Bevægelse **hen imod** et bestemt sted (containeren) → vælg **retningsudtrykket**.",
                "keyHintEn": "Movement **over towards** a specific spot (the container) → choose the **direction phrase**.",
                "lines": [
                    {
                        "speaker": "Nabo",
                        "text": "»Hvor skal vi stille kassen henne?«"
                    },
                    {
                        "speaker": "Omar",
                        "text": "»Bare bær den ___ containeren ovre ved porten.«"
                    }
                ],
                "promptDa": "Vælg det rigtige udtryk:",
                "promptEn": "Choose the right expression:",
                "options": [
                    "hen til",
                    "oppe i",
                    "nede ved",
                    "ude af"
                ],
                "correct": 0,
                "feedbackDa": "Rigtigt! »Bare bær den **hen til** containeren ovre ved porten.«",
                "feedbackEn": "Correct! **hen til** (over to) shows movement toward a target."
            }
        ],
        "personal": {
            "promptDa": "Skriv din egen danske sætning om forår eller nye planer:",
            "promptEn": "Write your own Danish sentence about spring or new plans:",
            "prefix": "Til foråret ",
            "middle": ", indtil ",
            "suffix": ".",
            "prefixEn": "In spring ",
            "middleEn": ", until ",
            "suffixEn": ".",
            "chips1": [
                "går jeg ned i gården",
                "planter jeg nye blomster",
                "sidder jeg i forårssolen"
            ],
            "chips1En": {
                "går jeg ned i gården": "I walk down into the courtyard",
                "planter jeg nye blomster": "I plant new flowers",
                "sidder jeg i forårssolen": "I sit in the spring sun"
            },
            "chips2": [
                "det bliver mørkt",
                "dagen er slut",
                "jeg er helt færdig"
            ],
            "chips2En": {
                "det bliver mørkt": "it gets dark",
                "dagen er slut": "the day is over",
                "jeg er helt færdig": "I am completely finished"
            },
            "hintEn": "Word help: **ned** (down), **forårssolen** (the spring sun), **indtil** (until), **mørkt** (dark)."
        }
    }
];
