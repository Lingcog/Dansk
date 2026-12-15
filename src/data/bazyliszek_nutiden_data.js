/**
 * bazyliszek_nutiden_data.js
 *
 * Polsk B1-målsprog + dansk støtte (DA) til "Fra eventyr til nutiden"
 * i det polske eventyr "Bazyliszek" — 9 hverdagspersoner (3 fra Del 1, 3 fra Del 2, 3 fra Del 3),
 * hver med 4 stilladserede trin og én sammenhængende 5-replikkers hverdagssamtale (45 replikker i alt).
 */

export const BAZYLISZEK_NUTIDEN_BACKPACK = [
    {
        "key": "verber",
        "color": "#fca5a5",
        "words": [
            {
                "pl": "mieszka (mieszkał)",
                "da": "bor (boede)",
                "trackId": "kasia"
            },
            {
                "pl": "myśli (myślał)",
                "da": "tænker (tænkte)",
                "trackId": "tomek"
            },
            {
                "pl": "prosi (poprosił)",
                "da": "beder om (bad om)",
                "trackId": "piotr"
            },
            {
                "pl": "pomaga (pomógł)",
                "da": "hjælper (hjalp)",
                "trackId": "maja"
            },
            {
                "pl": "świętuje (świętował)",
                "da": "fejrer (fejrede)",
                "trackId": "ania"
            },
            {
                "pl": "rozumie (zrozumiał)",
                "da": "forstår (forstod)",
                "trackId": "marek"
            }
        ]
    },
    {
        "key": "adjektiver",
        "color": "#fcd34d",
        "words": [
            {
                "pl": "ciemny",
                "da": "mørk",
                "trackId": "kasia"
            },
            {
                "pl": "odważny",
                "da": "modig",
                "trackId": "kamil"
            },
            {
                "pl": "wąski",
                "da": "smal",
                "trackId": "zosia"
            },
            {
                "pl": "czysty",
                "da": "ren",
                "trackId": "piotr"
            },
            {
                "pl": "spokojny",
                "da": "rolig",
                "trackId": "marek"
            },
            {
                "pl": "wesoły",
                "da": "glad / munter",
                "trackId": "ola"
            }
        ]
    },
    {
        "key": "adverbier",
        "color": "#7dd3fc",
        "words": [
            {
                "pl": "długo",
                "da": "længe",
                "trackId": "tomek"
            },
            {
                "pl": "od razu",
                "da": "med det samme",
                "trackId": "kasia"
            },
            {
                "pl": "ostrożnie",
                "da": "forsigtigt",
                "trackId": "maja"
            },
            {
                "pl": "powoli",
                "da": "langsomt",
                "trackId": "kamil"
            },
            {
                "pl": "natychmiast",
                "da": "straks / øjeblikkeligt",
                "trackId": "ania"
            },
            {
                "pl": "znów",
                "da": "igen",
                "trackId": "ola"
            }
        ]
    },
    {
        "key": "sammenhaeng",
        "color": "#c4b5fd",
        "words": [
            {
                "pl": "ponieważ",
                "da": "fordi",
                "trackId": "kasia"
            },
            {
                "pl": "chociaż",
                "da": "selvom",
                "trackId": "zosia"
            },
            {
                "pl": "zamiast",
                "da": "i stedet for",
                "trackId": "tomek"
            },
            {
                "pl": "aby",
                "da": "for at",
                "trackId": "kamil"
            },
            {
                "pl": "dzięki czemu",
                "da": "hvilket gør at / takket være",
                "trackId": "ania"
            },
            {
                "pl": "dopóki",
                "da": "så længe / indtil",
                "trackId": "zosia"
            }
        ]
    }
];

export const BAZYLISZEK_NUTIDEN_TRACKS = [
    {
        "id": "kasia",
        "sourceDel": 1,
        "person": "Kasia",
        "iconKey": "home",
        "introImage": "assets/bazyliszek_nutiden/kasia_intro.jpg",
        "titlePl": "Mieszkanie i sąsiedzi",
        "titleDa": "Bolig & naboer",
        "transferWords": [
            "mieszka",
            "ciemny",
            "od razu",
            "ponieważ"
        ],
        "storyIntroPl": "Kasia mieszka w starej kamienicy i codziennie schodzi do piwnicy po rower. Dziś rano w piwnicy było zupełnie ciemno, ponieważ spaliła się żarówka, a zamek w drzwiach nie działał. Kasia od razu zadzwoniła do dozorcy, żeby zgłosić usterkę.",
        "storyIntroDa": "Kasia bor i en gammel ejendom og ringer til viceværten om den mørke kælder og en ødelagt dørlås. Læg mærke til ordene fra Del 1: **mieszka** (bor), **ciemno / ciemny** (mørkt / mørk), **ponieważ** (fordi), **od razu** (med det samme).",
        "mirror": {
            "fairyQuote": "W tej zimnej **piwnicy** mieszkał bowiem straszny **bazyliszek**.",
            "everydayTemplate": "Kasia mieszka w starej kamienicy, ale w jej piwnicy zepsuł się ___ w drzwiach.",
            "promptDa": "Skift eventyrets uhyre (**bazyliszek**) ud med det rigtige hverdagsproblem i en kælder:",
            "options": [
                "zamek",
                "smok",
                "miecz",
                "rycerz"
            ],
            "correct": 0,
            "feedbackPl": "Świetnie! »Kasia mieszka w starej kamienicy, ale w jej piwnicy zepsuł się **zamek** w drzwiach.«",
            "feedbackDa": "Rigtigt! **zamek** (lås) erstatter **bazyliszek** (basilisk), mens **mieszka** (bor) og **piwnica** (kælder) fungerer præcis som i eventyret."
        },
        "builder": {
            "instructionDa": "Byg en hverdagssætning om Kasias mørke kælder (alle ord står i introduktionen ovenfor):",
            "meaningDa": "Kasia ringer med det samme til viceværten, fordi kælderen er helt mørk.",
            "chunks": [
                {
                    "text": "Kasia",
                    "role": "sub",
                    "slotLabelDa": "1. Hvem"
                },
                {
                    "text": "od razu",
                    "role": "adv",
                    "slotLabelDa": "2. Hvornår"
                },
                {
                    "text": "dzwoni do dozorcy,",
                    "role": "vrb",
                    "slotLabelDa": "3. Handling"
                },
                {
                    "text": "ponieważ piwnica jest ciemna.",
                    "role": "konj",
                    "slotLabelDa": "4. Årsag"
                }
            ],
            "shuffleOrder": [
                2,
                0,
                3,
                1
            ],
            "feedbackPl": "Brawo! »Kasia od razu dzwoni do dozorcy, ponieważ piwnica jest ciemna.«",
            "feedbackDa": "Flot! **od razu** (med det samme), **dzwoni do dozorcy** (ringer til viceværten), **ponieważ** (fordi), **ciemna** (mørk)."
        },
        "dialogs": [
            {
                "contextDa": "Samtale med viceværten (1/5) — Kasia ringer om lyset i kælderen:",
                "questionDa": "Goddag, det er viceværten. Hvordan kan jeg hjælpe?",
                "keyHintDa": "Kasia taler om, hvor hun bor *nu* → vælg udsagnsordet for at bo i nutid.",
                "lines": [
                    {
                        "speaker": "Dozorca",
                        "text": "»Dzień dobry, tu dozorca. W czym mogę pomóc?«"
                    },
                    {
                        "speaker": "Kasia",
                        "text": "»Dzień dobry, ___ pod czwórką. W naszej piwnicy nie ma światła.«"
                    }
                ],
                "promptDa": "Vælg det rigtige verbum:",
                "options": [
                    "mieszkam",
                    "mieszkałam",
                    "myślę",
                    "świętuję"
                ],
                "correct": 0,
                "feedbackPl": "Dobrze! »Dzień dobry, **mieszkam** pod czwórką. W naszej piwnicy nie ma światła.«",
                "feedbackDa": "Rigtigt! **mieszkam** (jeg bor) er nutid af *mieszkać* — i eventyret brugte teksten datid **mieszkał** (boede)."
            },
            {
                "contextDa": "Samtale med viceværten (2/5) — om sigtbarheden i kælderen:",
                "questionDa": "Er det kun ved din boks, eller i hele kælderen?",
                "keyHintDa": "Kasia beskriver manglen på lys → vælg tillægsordet for mørk.",
                "lines": [
                    {
                        "speaker": "Dozorca",
                        "text": "»Czy to tylko przy pani boksie, czy w całej piwnicy?«"
                    },
                    {
                        "speaker": "Kasia",
                        "text": "»Cały korytarz jest ___, nie widać nawet schodów.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adjektiv:",
                "options": [
                    "ciemny",
                    "czysty",
                    "wesoły",
                    "spokojny"
                ],
                "correct": 0,
                "feedbackPl": "Tak! »Cały korytarz jest **ciemny**, nie widać nawet schodów.«",
                "feedbackDa": "Rigtigt! **ciemny** (mørk) beskriver *korytarz* (gangen) uden lys."
            },
            {
                "contextDa": "Samtale med viceværten (3/5) — om årsagen til at hun ikke kunne tage cyklen:",
                "questionDa": "Hvorfor tog du ikke cyklen ud i morges?",
                "keyHintDa": "Kasia giver en forklaring på problemet → vælg bindeordet for årsag.",
                "lines": [
                    {
                        "speaker": "Dozorca",
                        "text": "»Dlaczego nie wyjęła pani roweru dziś rano?«"
                    },
                    {
                        "speaker": "Kasia",
                        "text": "»Nie mogłam otworzyć drzwi, ___ zamek się zaciął.«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "options": [
                    "ponieważ",
                    "zamiast",
                    "dopóki",
                    "chociaż"
                ],
                "correct": 0,
                "feedbackPl": "Świetnie! »Nie mogłam otworzyć drzwi, **ponieważ** zamek się zaciął.«",
                "feedbackDa": "Rigtigt! **ponieważ** (fordi) indleder årsagen: **zamek się zaciął** (låsen satte sig fast)."
            },
            {
                "contextDa": "Samtale med viceværten (4/5) — om hvor hurtigt han kan komme:",
                "questionDa": "Jeg har en ny pære og værktøj. Skal jeg kigge på det senere?",
                "keyHintDa": "Kasia ønsker hjælp uden forsinkelse → vælg biordet for hurtig handling.",
                "lines": [
                    {
                        "speaker": "Dozorca",
                        "text": "»Mam nową żarówkę i narzędzia. Czy mogę zajrzeć później?«"
                    },
                    {
                        "speaker": "Kasia",
                        "text": "»Jeśli pan może, proszę przyjść ___, bo sąsiedzi też tam wchodzą.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adverbium:",
                "options": [
                    "od razu",
                    "długo",
                    "powoli",
                    "znów"
                ],
                "correct": 0,
                "feedbackPl": "Dobrze! »Jeśli pan może, proszę przyjść **od razu**, bo sąsiedzi też tam wchodzą.«",
                "feedbackDa": "Rigtigt! **od razu** (med det samme) udtrykker, at reparationen haster."
            },
            {
                "contextDa": "Samtale med viceværten (5/5) — aftale om nøglen:",
                "questionDa": "Jeg går ned om ti minutter. Har du nøglen til hoveddøren?",
                "keyHintDa": "Kasia lover at blive i opgangen, indtil han dukker op → vælg det tidsmæssige bindeord.",
                "lines": [
                    {
                        "speaker": "Dozorca",
                        "text": "»Zejdę za dziesięć minut. Ma pani klucz do głównych drzwi?«"
                    },
                    {
                        "speaker": "Kasia",
                        "text": "»Tak, poczekam na klatce, ___ pan nie przyjdzie.«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "options": [
                    "dopóki",
                    "ponieważ",
                    "zamiast",
                    "dzięki czemu"
                ],
                "correct": 0,
                "feedbackPl": "Brawo! »Tak, poczekam na klatce, **dopóki** pan nie przyjdzie.«",
                "feedbackDa": "Rigtigt! **dopóki** (indtil / så længe) bruges på polsk med *nie*, når man venter på, at noget sker."
            }
        ],
        "personal": {
            "promptDa": "Byg din egen polske sætning om din bolig og en hverdagsårsag:",
            "prefix": "Mieszkam ",
            "middle": ", ponieważ ",
            "suffix": ".",
            "slot1Suggestions": [
                "w spokojnej dzielnicy",
                "w starej kamienicy",
                "blisko centrum"
            ],
            "slot2Suggestions": [
                "mam tam dobrych sąsiadów",
                "lubię ciszę wieczorem",
                "wszędzie jest blisko"
            ],
            "slot1Da": [
                "i et roligt kvarter",
                "i en gammel ejendom",
                "tæt på centrum"
            ],
            "slot2Da": [
                "jeg har gode naboer der",
                "jeg kan lide stilheden om aftenen",
                "alt er tæt på"
            ],
            "comboPrefixDa": "Jeg bor ",
            "comboMiddleDa": ", fordi ",
            "helpDa": "Ordhjælp: **mieszkam** (jeg bor), **ponieważ** (fordi), **spokojna dzielnica** (roligt kvarter), **sąsiedzi** (naboer)."
        }
    },
    {
        "id": "tomek",
        "sourceDel": 1,
        "person": "Tomek",
        "iconKey": "briefcase",
        "introImage": "assets/bazyliszek_nutiden/tomek_intro.jpg",
        "titlePl": "Praca i trudny problem",
        "titleDa": "Arbejde & problemløsning",
        "transferWords": [
            "myśli",
            "długo",
            "zamiast",
            "spokojny"
        ],
        "storyIntroPl": "Tomek pracuje w biurze nad trudnym projektem dla ważnego klienta. Dziś rano w tabeli pojawił się poważny błąd i wszyscy zaczęli się denerwować. Tomek jednak długo myśli nad rozwiązaniem, zamiast działać w pośpiechu.",
        "storyIntroDa": "Tomek taler med en kollega om at løse et svært arbejdsprojekt roligt i stedet for at skynde sig. Læg mærke til ordene fra Del 1: **myśli** (tænker), **długo** (længe), **zamiast** (i stedet for), **rozwiązanie** (løsning).",
        "mirror": {
            "fairyQuote": "Maciek **zamiast** szukać **broni**, długo zastanawiał się nad mądrym rozwiązaniem.",
            "everydayTemplate": "Tomek zamiast panikować w biurze, długo analizuje trudny ___.",
            "promptDa": "Skift eventyrets kamp (**broń**) ud med det rigtige hverdagsord fra arbejdslivet:",
            "options": [
                "projekt",
                "potwór",
                "zamek",
                "kamień"
            ],
            "correct": 0,
            "feedbackPl": "Świetnie! »Tomek zamiast panikować w biurze, długo analizuje trudny **projekt**.«",
            "feedbackDa": "Rigtigt! **projekt** (projekt) erstatter **broń** (våben), mens **zamiast** (i stedet for) og **długo** (længe) bliver i sætningen."
        },
        "builder": {
            "instructionDa": "Byg en hverdagssætning om, hvordan Tomek griber opgaven an:",
            "meaningDa": "Tomek tænker længe over problemet i stedet for at handle i hast.",
            "chunks": [
                {
                    "text": "Tomek",
                    "role": "sub",
                    "slotLabelDa": "1. Hvem"
                },
                {
                    "text": "długo",
                    "role": "adv",
                    "slotLabelDa": "2. Hvor længe"
                },
                {
                    "text": "myśli nad problemem,",
                    "role": "vrb",
                    "slotLabelDa": "3. Handling"
                },
                {
                    "text": "zamiast działać w pośpiechu.",
                    "role": "konj",
                    "slotLabelDa": "4. Alternativ"
                }
            ],
            "shuffleOrder": [
                1,
                3,
                0,
                2
            ],
            "feedbackPl": "Brawo! »Tomek długo myśli nad problemem, zamiast działać w pośpiechu.«",
            "feedbackDa": "Flot! **długo** (længe), **myśli nad problemem** (tænker over problemet), **zamiast** (i stedet for), **w pośpiechu** (i hast)."
        },
        "dialogs": [
            {
                "contextDa": "Samtale med kollegaen (1/5) — om fejlen i projektet:",
                "questionDa": "Hvad gør vi med denne fejl i rapporten? Kunden venter på svar.",
                "keyHintDa": "Tomek foreslår omtanke frem for panik → vælg bindeordet for et alternativ.",
                "lines": [
                    {
                        "speaker": "Kolega",
                        "text": "»Co robimy z tym błędem w raporcie? Klient czeka na odpowiedź.«"
                    },
                    {
                        "speaker": "Tomek",
                        "text": "»___ wysyłać poprawki na ślepo, sprawdźmy najpierw wszystkie dane.«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "options": [
                    "Zamiast",
                    "Ponieważ",
                    "Dopóki",
                    "Chociaż"
                ],
                "correct": 0,
                "feedbackPl": "Dobrze! »**Zamiast** wysyłać poprawki na ślepo, sprawdźmy najpierw wszystkie dane.«",
                "feedbackDa": "Rigtigt! **Zamiast** (i stedet for) følges af navnemåde (*wysyłać*) ligesom i eventyret (*zamiast szukać broni*)."
            },
            {
                "contextDa": "Samtale med kollegaen (2/5) — om tidsforbruget:",
                "questionDa": "Skal vi sidde med denne tabel helt til i aften?",
                "keyHintDa": "Tomek fortæller, at en grundig gennemgang tager tid → vælg biordet for varighed.",
                "lines": [
                    {
                        "speaker": "Kolega",
                        "text": "»Czy musimy siedzieć nad tą tabelą aż do wieczora?«"
                    },
                    {
                        "speaker": "Tomek",
                        "text": "»Nie, ale lepiej popracować trochę ___ teraz, niż poprawiać błąd jutro.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adverbium:",
                "options": [
                    "dłużej",
                    "od razu",
                    "natychmiast",
                    "znów"
                ],
                "correct": 0,
                "feedbackPl": "Tak! »Nie, ale lepiej popracować trochę **dłużej** teraz, niż poprawiać błąd jutro.«",
                "feedbackDa": "Rigtigt! **dłużej** (længere) er komparativ af **długo** (længe)."
            },
            {
                "contextDa": "Samtale med kollegaen (3/5) — om at finde en løsning:",
                "questionDa": "Har du allerede en idé til, hvordan vi retter formlen?",
                "keyHintDa": "Tomek siger, at han stadig overvejer → vælg verbet for at tænke i nutid.",
                "lines": [
                    {
                        "speaker": "Kolega",
                        "text": "»Masz już pomysł, jak poprawić tę formułę?«"
                    },
                    {
                        "speaker": "Tomek",
                        "text": "»Jeszcze nad tym ___, ale mam już dwie dobre propozycje.«"
                    }
                ],
                "promptDa": "Vælg det rigtige verbum:",
                "options": [
                    "myślę",
                    "mieszkam",
                    "świętuję",
                    "proszę"
                ],
                "correct": 0,
                "feedbackPl": "Świetnie! »Jeszcze nad tym **myślę**, ale mam już dwie dobre propozycje.«",
                "feedbackDa": "Rigtigt! **myślę** (jeg tænker) er 1. person nutid af *myśleć* (datid: **myślał**)."
            },
            {
                "contextDa": "Samtale med kollegaen (4/5) — om stemningen på kontoret:",
                "questionDa": "Hvordan kan du være så fattet før mødet med chefen?",
                "keyHintDa": "Tomek beskriver sin indre ro → vælg tillægsordet for rolig.",
                "lines": [
                    {
                        "speaker": "Kolega",
                        "text": "»Jak możesz być tak opanowany przed spotkaniem z szefem?«"
                    },
                    {
                        "speaker": "Tomek",
                        "text": "»Jestem ___, bo wiem, że mamy dobry plan.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adjektiv:",
                "options": [
                    "spokojny",
                    "ciemny",
                    "wąski",
                    "wesoły"
                ],
                "correct": 0,
                "feedbackPl": "Dobrze! »Jestem **spokojny**, bo wiem, że mamy dobry plan.«",
                "feedbackDa": "Rigtigt! **spokojny** (rolig) passer til en person, der bevarer overblikket."
            },
            {
                "contextDa": "Samtale med kollegaen (5/5) — om næste skridt:",
                "questionDa": "Skal vi skrive til kunden nu, eller først efter tjekket?",
                "keyHintDa": "Tomek forklarer betingelsen: først når alt er tjekket → vælg bindeordet for en tidsgrænse.",
                "lines": [
                    {
                        "speaker": "Kolega",
                        "text": "»Napiszemy do klienta teraz, czy dopiero po sprawdzeniu?«"
                    },
                    {
                        "speaker": "Tomek",
                        "text": "»Poczekajmy, ___ nie sprawdzimy ostatniej kolumny.«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "options": [
                    "dopóki",
                    "zamiast",
                    "ponieważ",
                    "dzięki czemu"
                ],
                "correct": 0,
                "feedbackPl": "Brawo! »Poczekajmy, **dopóki** nie sprawdzimy ostatniej kolumny.«",
                "feedbackDa": "Rigtigt! **dopóki** (indtil) markerer, at de venter med at sende mailen, til sidste kolonne er tjekket."
            }
        ],
        "personal": {
            "promptDa": "Byg din egen polske sætning om, hvordan du løser et problem i hverdagen:",
            "prefix": "Kiedy mam trudny problem, ",
            "middle": ", zamiast ",
            "suffix": ".",
            "slot1Suggestions": [
                "myślę spokojnie",
                "szukam prostego rozwiązania",
                "pytam o radę kolegę"
            ],
            "slot2Suggestions": [
                "działać w pośpiechu",
                "denerwować się od razu",
                "poddawać się zbyt szybko"
            ],
            "slot1Da": [
                "tænker jeg roligt",
                "leder jeg efter en enkel løsning",
                "spørger jeg en kollega til råds"
            ],
            "slot2Da": [
                "at handle i hast",
                "at blive nervøs med det samme",
                "at give op for hurtigt"
            ],
            "comboPrefixDa": "Når jeg har et svært problem, ",
            "comboMiddleDa": ", i stedet for ",
            "helpDa": "Ordhjælp: **myślę** (jeg tænker), **spokojnie** (roligt), **zamiast** (i stedet for), **rozwiązanie** (løsning)."
        }
    },
    {
        "id": "zosia",
        "sourceDel": 1,
        "person": "Zosia",
        "iconKey": "map",
        "introImage": "assets/bazyliszek_nutiden/zosia_intro.jpg",
        "titlePl": "Miasto i droga do szkoły",
        "titleDa": "By & skolevej",
        "transferWords": [
            "wąski",
            "chociaż",
            "dopóki",
            "ostrożnie"
        ],
        "storyIntroPl": "Zosia codziennie rano odprowadza synka do szkoły przez starą, wąską ulicę w centrum. Chociaż ulica jest bardzo ładna, rano bywa tam duży ruch i brakuje szerokiego chodnika. Zosia trzyma dziecko za rękę, dopóki nie przejdą bezpiecznie przez pasy.",
        "storyIntroDa": "Zosia taler med en nabo om den smalle gade, trafikken og turen til skole med sit barn. Læg mærke til ordene fra Del 1: **wąska / wąski** (smal), **chociaż** (selvom), **dopóki** (indtil / så længe), **bezpiecznie** (sikkert).",
        "mirror": {
            "fairyQuote": "Na Starym Mieście ciągnęła się **wąska ulica**, obok której dzieci bały się **potwora**.",
            "everydayTemplate": "Rano na wąskiej ulicy Zosia uważa przede wszystkim na duży ___.",
            "promptDa": "Skift eventyrets fare (**potwór**) ud med den virkelige fare på en smal bygade:",
            "options": [
                "ruch",
                "smok",
                "urok",
                "miecz"
            ],
            "correct": 0,
            "feedbackPl": "Świetnie! »Rano na wąskiej ulicy Zosia uważa przede wszystkim na duży **ruch**.«",
            "feedbackDa": "Rigtigt! **ruch** (trafik) erstatter **potwór** (uhyre), mens **wąska ulica** (smal gade) er præcis som i eventyret."
        },
        "builder": {
            "instructionDa": "Byg en hverdagssætning om Zosias skolevej (alle ord passer til historien ovenfor):",
            "meaningDa": "Selvom gaden er smal, går Zosia altid til fods til skolen.",
            "chunks": [
                {
                    "text": "Chociaż",
                    "role": "konj",
                    "slotLabelDa": "1. Indrømmelse"
                },
                {
                    "text": "ulica jest wąska,",
                    "role": "sub",
                    "slotLabelDa": "2. Situation"
                },
                {
                    "text": "Zosia zawsze",
                    "role": "adv",
                    "slotLabelDa": "3. Hvem + ofte"
                },
                {
                    "text": "chodzi pieszo do szkoły.",
                    "role": "vrb",
                    "slotLabelDa": "4. Handling"
                }
            ],
            "shuffleOrder": [
                2,
                0,
                3,
                1
            ],
            "feedbackPl": "Brawo! »Chociaż ulica jest wąska, Zosia zawsze chodzi pieszo do szkoły.«",
            "feedbackDa": "Flot! **Chociaż** (selvom), **wąska** (smal), **chodzi pieszo** (går til fods)."
        },
        "dialogs": [
            {
                "contextDa": "Samtale med naboen (1/5) — om den smalle gade om morgenen:",
                "questionDa": "Går du virkelig gennem denne gade med din søn hver morgen?",
                "keyHintDa": "Zosia beskriver gaden og fortovet → vælg tillægsordet for smal.",
                "lines": [
                    {
                        "speaker": "Sąsiadka",
                        "text": "»Naprawdę chodzisz tędy z synkiem każdego ranka?«"
                    },
                    {
                        "speaker": "Zosia",
                        "text": "»Tak, chodnik jest tu bardzo ___, ale to najkrótsza droga do szkoły.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adjektiv:",
                "options": [
                    "wąski",
                    "ciemny",
                    "czysty",
                    "wesoły"
                ],
                "correct": 0,
                "feedbackPl": "Dobrze! »Tak, chodnik jest tu bardzo **wąski**, ale to najkrótsza droga do szkoły.«",
                "feedbackDa": "Rigtigt! **wąski** (smal) passer til *chodnik* (fortov)."
            },
            {
                "contextDa": "Samtale med naboen (2/5) — om trafikken på trods af kort afstand:",
                "questionDa": "Er der ikke for mange biler ved skolen klokken otte?",
                "keyHintDa": "Zosia sammenligner tæt trafik med, at det er hurtigt → vælg bindeordet for indrømmelse.",
                "lines": [
                    {
                        "speaker": "Sąsiadka",
                        "text": "»Nie ma tu za dużo samochodów przy szkole o ósmej?«"
                    },
                    {
                        "speaker": "Zosia",
                        "text": "»___ rano jest spory ruch, na piechotę dochodzimy w dziesięć minut.«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "options": [
                    "Chociaż",
                    "Ponieważ",
                    "Zamiast",
                    "Aby"
                ],
                "correct": 0,
                "feedbackPl": "Tak! »**Chociaż** rano jest spory ruch, na piechotę dochodzimy w dziesięć minut.«",
                "feedbackDa": "Rigtigt! **Chociaż** (selvom) skaber kontrasten mellem meget trafik og den korte gåtur."
            },
            {
                "contextDa": "Samtale med naboen (3/5) — om sikkerhed ved fodgængerfeltet:",
                "questionDa": "Løber din søn ikke i forvejen på vejen?",
                "keyHintDa": "Zosia beskriver, hvordan de krydser vejen → vælg biordet for forsigtighed.",
                "lines": [
                    {
                        "speaker": "Sąsiadka",
                        "text": "»Czy twój synek nie biegnie przodem po ulicy?«"
                    },
                    {
                        "speaker": "Zosia",
                        "text": "»Nie, zawsze przechodzimy przez pasy bardzo ___.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adverbium:",
                "options": [
                    "ostrożnie",
                    "długo",
                    "natychmiast",
                    "znów"
                ],
                "correct": 0,
                "feedbackPl": "Świetnie! »Nie, zawsze przechodzimy przez pasy bardzo **ostrożnie**.«",
                "feedbackDa": "Rigtigt! **ostrożnie** (forsigtigt) beskriver måden, de går over fodgængerfeltet på."
            },
            {
                "contextDa": "Samtale med naboen (4/5) — om hvornår hun giver slip på hånden:",
                "questionDa": "Holder du ham i hånden hele vejen ind til porten?",
                "keyHintDa": "Zosia sætter en klar grænse i tid/sted → vælg bindeordet for indtil.",
                "lines": [
                    {
                        "speaker": "Sąsiadka",
                        "text": "»Trzymasz go za rękę aż do samej bramy?«"
                    },
                    {
                        "speaker": "Zosia",
                        "text": "»Tak, nie puszczam go, ___ nie staniemy przed wejściem do szkoły.«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "options": [
                    "dopóki",
                    "ponieważ",
                    "zamiast",
                    "dzięki czemu"
                ],
                "correct": 0,
                "feedbackPl": "Dobrze! »Tak, nie puszczam go, **dopóki** nie staniemy przed wejściem do szkoły.«",
                "feedbackDa": "Rigtigt! **dopóki ... nie** (indtil) markerer, hvornår hun først slipper hans hånd."
            },
            {
                "contextDa": "Samtale med naboen (5/5) — om at bo tæt på skolen:",
                "questionDa": "Det er godt, at I bor så tæt på skolen.",
                "keyHintDa": "Zosia er glad for beliggenheden → vælg verbet for at bo i nutid.",
                "lines": [
                    {
                        "speaker": "Sąsiadka",
                        "text": "»To dobrze, że macie tak blisko do szkoły.«"
                    },
                    {
                        "speaker": "Zosia",
                        "text": "»To prawda, ___ tu od pięciu lat i bardzo lubię tę okolicę.«"
                    }
                ],
                "promptDa": "Vælg det rigtige verbum:",
                "options": [
                    "mieszkam",
                    "pomagam",
                    "świętuję",
                    "rozumiem"
                ],
                "correct": 0,
                "feedbackPl": "Brawo! »To prawda, **mieszkam** tu od pięciu lat i bardzo lubię tę okolicę.«",
                "feedbackDa": "Rigtigt! **mieszkam tu od pięciu lat** (jeg har boet her i fem år — på polsk bruges nutid med *od*)."
            }
        ],
        "personal": {
            "promptDa": "Byg din egen polske sætning om din vej til arbejde eller skole:",
            "prefix": "Chociaż ",
            "middle": ", codziennie ",
            "suffix": ".",
            "slot1Suggestions": [
                "ulica jest wąska",
                "rano bywa duży ruch",
                "pogoda jest czasem chłodna"
            ],
            "slot2Suggestions": [
                "chodzę pieszo",
                "jadę rowerem do pracy",
                "spaceruję przez park"
            ],
            "slot1Da": [
                "gaden er smal",
                "der kan være meget trafik om morgenen",
                "vejret sommetider er køligt"
            ],
            "slot2Da": [
                "går jeg til fods",
                "cykler jeg på arbejde",
                "går jeg tur gennem parken"
            ],
            "comboPrefixDa": "Selvom ",
            "comboMiddleDa": ", så ",
            "helpDa": "Ordhjælp: **chociaż** (selvom), **wąska** (smal), **codziennie** (hver dag), **pieszo** (til fods)."
        }
    },
    {
        "id": "piotr",
        "sourceDel": 2,
        "person": "Piotr",
        "iconKey": "shopping",
        "introImage": "assets/bazyliszek_nutiden/piotr_intro.jpg",
        "titlePl": "Zakupy i remont",
        "titleDa": "Indkøb & indretning",
        "transferWords": [
            "prosi",
            "czysty",
            "od razu",
            "aby"
        ],
        "storyIntroPl": "Piotr właśnie kończy remont przedpokoju i poszedł do sklepu ze szkłem i ramami. Prosi sprzedawcę o duże, czyste lustro w prostej drewnianej ramie. Chce je powiesić przy drzwiach, aby przedpokój wydawał się większy i jaśniejszy.",
        "storyIntroDa": "Piotr er hos glarmesteren/butikken for at købe et rent spejl i træramme til sin entré. Læg mærke til ordene fra Del 2: **prosi** (beder om), **czyste / czysty** (rent / ren), **lustro w drewnianej ramie** (spejl i træramme), **aby** (for at).",
        "mirror": {
            "fairyQuote": "Chłopiec pobiegł do mistrza szklarza i **poprosił** o wielkie **lustro** w drewnianej ramie.",
            "everydayTemplate": "Piotr wchodzi do sklepu i prosi sprzedawcę o czyste lustro do ___.",
            "promptDa": "Skift eventyrets kælder ud med det rigtige rum i en moderne lejlighed:",
            "options": [
                "przedpokoju",
                "piwnicy",
                "jaskini",
                "wieży"
            ],
            "correct": 0,
            "feedbackPl": "Świetnie! »Piotr wchodzi do sklepu i prosi sprzedawcę o czyste lustro do **przedpokoju**.«",
            "feedbackDa": "Rigtigt! **przedpokój** (entré) erstatter eventyrets kælder, mens **prosi** (beder om) og **lustro** (spejl) følger med."
        },
        "builder": {
            "instructionDa": "Byg en hverdagssætning om Piotrs besøg i butikken:",
            "meaningDa": "Piotr beder sælgeren om et stort spejl, for at entréen kan blive lysere.",
            "chunks": [
                {
                    "text": "Piotr",
                    "role": "sub",
                    "slotLabelDa": "1. Hvem"
                },
                {
                    "text": "prosi sprzedawcę",
                    "role": "vrb",
                    "slotLabelDa": "2. Handling"
                },
                {
                    "text": "o duże lustro,",
                    "role": "adv",
                    "slotLabelDa": "3. Hvad"
                },
                {
                    "text": "aby przedpokój był jaśniejszy.",
                    "role": "konj",
                    "slotLabelDa": "4. Formål"
                }
            ],
            "shuffleOrder": [
                3,
                1,
                0,
                2
            ],
            "feedbackPl": "Brawo! »Piotr prosi sprzedawcę o duże lustro, aby przedpokój był jaśniejszy.«",
            "feedbackDa": "Flot! **prosi o** (beder om), **duże lustro** (stort spejl), **aby** (for at), **jaśniejszy** (lysere)."
        },
        "dialogs": [
            {
                "contextDa": "Samtale med sælgeren (1/5) — Piotr forklarer, hvad han leder efter:",
                "questionDa": "Goddag! Hvordan kan jeg hjælpe dig i dag?",
                "keyHintDa": "Piotr beder høfligt om et spejl → vælg verbet for at bede om i nutid.",
                "lines": [
                    {
                        "speaker": "Sprzedawca",
                        "text": "»Dzień dobry! W czym mogę panu dzisiaj pomóc?«"
                    },
                    {
                        "speaker": "Piotr",
                        "text": "»Dzień dobry, ___ o pomoc w wyborze lustra w drewnianej ramie.«"
                    }
                ],
                "promptDa": "Vælg det rigtige verbum:",
                "options": [
                    "proszę",
                    "mieszkam",
                    "świętuję",
                    "myślę"
                ],
                "correct": 0,
                "feedbackPl": "Dobrze! »Dzień dobry, **proszę** o pomoc w wyborze lustra w drewnianej ramie.«",
                "feedbackDa": "Rigtigt! **proszę o** (jeg beder om) er nutid af *prosić* (datid i eventyret: **poprosił**)."
            },
            {
                "contextDa": "Samtale med sælgeren (2/5) — om glassets kvalitet:",
                "questionDa": "Hvad er vigtigst for dig ved spejlet til entréen?",
                "keyHintDa": "Piotr vil have et klart og rent spejlglas → vælg tillægsordet for ren.",
                "lines": [
                    {
                        "speaker": "Sprzedawca",
                        "text": "»Na czym panu najbardziej zależy przy lustrze do przedpokoju?«"
                    },
                    {
                        "speaker": "Piotr",
                        "text": "»Chcę, żeby szkło było idealnie ___ i bez żadnych rys.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adjektiv:",
                "options": [
                    "czyste",
                    "ciemne",
                    "wąskie",
                    "odważne"
                ],
                "correct": 0,
                "feedbackPl": "Tak! »Chcę, żeby szkło było idealnie **czyste** i bez żadnych rys.«",
                "feedbackDa": "Rigtigt! **czyste** (rent) bøjes i intetkøn efter *szkło* (glas)."
            },
            {
                "contextDa": "Samtale med sælgeren (3/5) — om hvorfor rammen skal være smal:",
                "questionDa": "Skal trærammen være bred eller hellere enkel og smal?",
                "keyHintDa": "Piotr beskriver sin entré som smal → vælg tillægsordet for smal.",
                "lines": [
                    {
                        "speaker": "Sprzedawca",
                        "text": "»Czy drewniana rama ma być szeroka, czy raczej prosta i cienka?«"
                    },
                    {
                        "speaker": "Piotr",
                        "text": "»Raczej cienka, bo mój przedpokój jest dosyć ___.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adjektiv:",
                "options": [
                    "wąski",
                    "wesoły",
                    "spokojny",
                    "odważny"
                ],
                "correct": 0,
                "feedbackPl": "Świetnie! »Raczej cienka, bo mój przedpokój jest dosyć **wąski**.«",
                "feedbackDa": "Rigtigt! **wąski** (smal) passer til *przedpokój* (entré)."
            },
            {
                "contextDa": "Samtale med sælgeren (4/5) — om formålet med beslaget:",
                "questionDa": "Skal vi også give dig kraftige beslag til væggen med?",
                "keyHintDa": "Piotr forklarer formålet med beslagene → vælg formålsbindeordet.",
                "lines": [
                    {
                        "speaker": "Sprzedawca",
                        "text": "»Czy dołożyć panu także mocne uchwyty do ściany?«"
                    },
                    {
                        "speaker": "Piotr",
                        "text": "»Tak, bardzo chętnie, ___ lustro wisiało stabilnie i bezpiecznie.«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "options": [
                    "aby",
                    "zamiast",
                    "dopóki",
                    "chociaż"
                ],
                "correct": 0,
                "feedbackPl": "Dobrze! »Tak, bardzo chętnie, **aby** lustro wisiało stabilnie i bezpiecznie.«",
                "feedbackDa": "Rigtigt! **aby** (for at) bruges her til at forklare formålet med de kraftige beslag."
            },
            {
                "contextDa": "Samtale med sælgeren (5/5) — om afhentning i dag:",
                "questionDa": "Vi kan pakke dette spejl ind til dig med det samme. Vil du tage det med i dag?",
                "keyHintDa": "Piotr vil gerne have det med sig straks → vælg biordet for med det samme.",
                "lines": [
                    {
                        "speaker": "Sprzedawca",
                        "text": "»Możemy zapakować to lustro już teraz. Zabierze je pan dzisiaj?«"
                    },
                    {
                        "speaker": "Piotr",
                        "text": "»Tak, wezmę je ___, bo wieczorem kończę remont.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adverbium:",
                "options": [
                    "od razu",
                    "długo",
                    "powoli",
                    "ostrożnie"
                ],
                "correct": 0,
                "feedbackPl": "Brawo! »Tak, wezmę je **od razu**, bo wieczorem kończę remont.«",
                "feedbackDa": "Rigtigt! **od razu** (med det samme) passer perfekt, når han vil tage spejlet med hjem straks."
            }
        ],
        "personal": {
            "promptDa": "Byg din egen polske sætning om et køb eller en forbedring i hjemmet:",
            "prefix": "Kupuję ",
            "middle": ", aby ",
            "suffix": ".",
            "slot1Suggestions": [
                "duże lustro w drewnianej ramie",
                "nową lampę do pokoju",
                "wygodne krzesło do biurka"
            ],
            "slot2Suggestions": [
                "mieszkanie było jaśniejsze",
                "wieczorem lepiej się czytało",
                "praca w domu była wygodna"
            ],
            "slot1Da": [
                "et stort spejl i træramme",
                "en ny lampe til værelset",
                "en behagelig stol til skrivebordet"
            ],
            "slot2Da": [
                "lejligheden kan blive lysere",
                "det er bedre at læse om aftenen",
                "hjemmearbejdet bliver behageligt"
            ],
            "comboPrefixDa": "Jeg køber ",
            "comboMiddleDa": ", for at ",
            "helpDa": "Ordhjælp: **kupuję** (jeg køber), **lustro** (spejl), **aby** (for at), **jaśniejsze** (lysere)."
        }
    },
    {
        "id": "maja",
        "sourceDel": 2,
        "person": "Maja",
        "iconKey": "users",
        "introImage": "assets/bazyliszek_nutiden/maja_intro.jpg",
        "titlePl": "Pomoc w zespole",
        "titleDa": "Samarbejde på jobbet",
        "transferWords": [
            "pomaga",
            "ostrożnie",
            "powoli",
            "ponieważ"
        ],
        "storyIntroPl": "Maja przygotowuje ważną prezentację na jutrzejsze spotkanie z całym zespołem. Koleżanka z biura chętnie jej pomaga i ostrożnie sprawdza każdy slajd oraz wszystkie liczby. Pracują powoli i dokładnie, ponieważ w raporcie nie może być żadnego błędu.",
        "storyIntroDa": "Maja forbereder en præsentation med en kollega, som hjælper hende med at tjekke hver detalje forsigtigt. Læg mærke til ordene fra Del 2: **pomaga** (hjælper), **ostrożnie** (forsigtigt), **powoli** (langsomt), **ponieważ** (fordi).",
        "mirror": {
            "fairyQuote": "Wdzięczni mieszkańcy **pomogli** Maćkowi i dali mu jasną **pochodnię**.",
            "everydayTemplate": "Koleżanka z zespołu pomaga Mai sprawdzić każdy slajd w ważnej ___.",
            "promptDa": "Skift eventyrets fakkel (**pochodnia**) ud med det rigtige hverdagsord fra kontoret:",
            "options": [
                "prezentacji",
                "pochodni",
                "piwnicy",
                "legendzie"
            ],
            "correct": 0,
            "feedbackPl": "Świetnie! »Koleżanka z zespołu pomaga Mai sprawdzić każdy slajd w ważnej **prezentacji**.«",
            "feedbackDa": "Rigtigt! **prezentacja** (præsentation) erstatter **pochodnia** (fakkel), mens **pomaga** (hjælper) bliver det samme."
        },
        "builder": {
            "instructionDa": "Byg en hverdagssætning om Majas samarbejde med kollegaen:",
            "meaningDa": "Kollegaen hjælper Maja forsigtigt, fordi præsentationen er meget vigtig.",
            "chunks": [
                {
                    "text": "Koleżanka",
                    "role": "sub",
                    "slotLabelDa": "1. Hvem"
                },
                {
                    "text": "ostrożnie",
                    "role": "adv",
                    "slotLabelDa": "2. Hvordan"
                },
                {
                    "text": "pomaga Mai,",
                    "role": "vrb",
                    "slotLabelDa": "3. Handling"
                },
                {
                    "text": "ponieważ prezentacja jest ważna.",
                    "role": "konj",
                    "slotLabelDa": "4. Årsag"
                }
            ],
            "shuffleOrder": [
                2,
                3,
                0,
                1
            ],
            "feedbackPl": "Brawo! »Koleżanka ostrożnie pomaga Mai, ponieważ prezentacja jest ważna.«",
            "feedbackDa": "Flot! **ostrożnie** (forsigtigt), **pomaga** (hjælper), **ponieważ** (fordi), **ważna** (vigtig)."
        },
        "dialogs": [
            {
                "contextDa": "Samtale med kollegaen (1/5) — om at gennemgå præsentationen sammen:",
                "questionDa": "Skal vi se på dine slides sammen før mødet i morgen?",
                "keyHintDa": "Maja udtrykker taknemmelighed over hjælpen → vælg verbet for at hjælpe i nutid.",
                "lines": [
                    {
                        "speaker": "Koleżanka",
                        "text": "»Czy mam przejrzeć z tobą te slajdy przed jutrzejszym spotkaniem?«"
                    },
                    {
                        "speaker": "Maja",
                        "text": "»Bardzo dziękuję, że mi ___, sama mogłabym coś przeoczyć.«"
                    }
                ],
                "promptDa": "Vælg det rigtige verbum:",
                "options": [
                    "pomagasz",
                    "mieszkasz",
                    "świętujesz",
                    "prosisz"
                ],
                "correct": 0,
                "feedbackPl": "Dobrze! »Bardzo dziękuję, że mi **pomagasz**, sama mogłabym coś przeoczyć.«",
                "feedbackDa": "Rigtigt! **pomagasz** (du hjælper) er nutid af *pomagać* (datid i eventyret: **pomógł / pomogli**)."
            },
            {
                "contextDa": "Samtale med kollegaen (2/5) — om at tjekke tallene grundigt:",
                "questionDa": "Skal vi tjekke budgettet i tabellen på fjerde slide også?",
                "keyHintDa": "Maja vil være særlig omhyggelig med tallene → vælg biordet for forsigtighed.",
                "lines": [
                    {
                        "speaker": "Koleżanka",
                        "text": "»Sprawdzimy też budżet w tabeli na czwartym slajdzie?«"
                    },
                    {
                        "speaker": "Maja",
                        "text": "»Tak, sprawdźmy każdą liczbę bardzo ___, żeby nie było pomyłki.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adverbium:",
                "options": [
                    "ostrożnie",
                    "znów",
                    "natychmiast",
                    "od razu"
                ],
                "correct": 0,
                "feedbackPl": "Tak! »Tak, sprawdźmy każdą liczbę bardzo **ostrożnie**, żeby nie było pomyłki.«",
                "feedbackDa": "Rigtigt! **ostrożnie** (forsigtigt) understreger, at hvert tal skal tjekkes omhyggeligt."
            },
            {
                "contextDa": "Samtale med kollegaen (3/5) — om tempoet i gennemgangen:",
                "questionDa": "Går jeg for stærkt frem med kommentarerne?",
                "keyHintDa": "Maja beder om et roligere tempo → vælg biordet for langsomt.",
                "lines": [
                    {
                        "speaker": "Koleżanka",
                        "text": "»Czy idę za szybko z moimi uwagami?«"
                    },
                    {
                        "speaker": "Maja",
                        "text": "»Trochę tak — idźmy ___, żebym zdążyła zapisać poprawki.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adverbium:",
                "options": [
                    "powoli",
                    "od razu",
                    "natychmiast",
                    "znów"
                ],
                "correct": 0,
                "feedbackPl": "Świetnie! »Trochę tak — idźmy **powoli**, żebym zdążyła zapisać poprawki.«",
                "feedbackDa": "Rigtigt! **powoli** (langsomt) er det modsatte af *za szybko* (for hurtigt)."
            },
            {
                "contextDa": "Samtale med kollegaen (4/5) — om hvorfor denne præsentation betyder så meget:",
                "questionDa": "Hvorfor er denne præsentation så vigtig for afdelingen?",
                "keyHintDa": "Maja forklarer baggrunden → vælg bindeordet for årsag.",
                "lines": [
                    {
                        "speaker": "Koleżanka",
                        "text": "»Dlaczego ta prezentacja jest aż tak ważna dla naszego działu?«"
                    },
                    {
                        "speaker": "Maja",
                        "text": "»___ jutro na spotkaniu będzie cały zarząd firmy.«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "options": [
                    "Ponieważ",
                    "Zamiast",
                    "Dopóki",
                    "Chociaż"
                ],
                "correct": 0,
                "feedbackPl": "Dobrze! »**Ponieważ** jutro na spotkaniu będzie cały zarząd firmy.«",
                "feedbackDa": "Rigtigt! **Ponieważ** (fordi) giver den direkte forklaring på *Dlaczego?* (Hvorfor?)."
            },
            {
                "contextDa": "Samtale med kollegaen (5/5) — om resultatet af samarbejdet:",
                "questionDa": "Nu er alle slides rene og overskuelige. Føler du dig mere tryg?",
                "keyHintDa": "Maja peger på den gode følge af kollegaens hjælp → vælg bindeordet for en positiv konsekvens.",
                "lines": [
                    {
                        "speaker": "Koleżanka",
                        "text": "»Teraz wszystkie slajdy są przejrzyste. Czujesz się pewniej?«"
                    },
                    {
                        "speaker": "Maja",
                        "text": "»Tak, poprawiłyśmy wszystkie szczegóły, ___ jutro będę zupełnie spokojna.«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "options": [
                    "dzięki czemu",
                    "zamiast",
                    "dopóki",
                    "chociaż"
                ],
                "correct": 0,
                "feedbackPl": "Brawo! »Tak, poprawiłyśmy wszystkie szczegóły, **dzięki czemu** jutro będę zupełnie spokojna.«",
                "feedbackDa": "Rigtigt! **dzięki czemu** (hvilket gør at / takket være dette) viser det positive resultat."
            }
        ],
        "personal": {
            "promptDa": "Byg din egen polske sætning om samarbejde i din hverdag:",
            "prefix": "Kiedy ",
            "middle": ", zawsze pomagam ",
            "suffix": ".",
            "slot1Suggestions": [
                "kolega ma trudne zadanie",
                "przygotowujemy ważny projekt",
                "w zespole jest dużo pracy"
            ],
            "slot2Suggestions": [
                "ostrożnie sprawdzić szczegóły",
                "znaleźć spokojne rozwiązanie",
                "uporządkować wszystkie notatki"
            ],
            "slot1Da": [
                "en kollega har en svær opgave",
                "vi forbereder et vigtigt projekt",
                "der er meget arbejde i teamet"
            ],
            "slot2Da": [
                "med forsigtigt at tjekke detaljerne",
                "med at finde en rolig løsning",
                "med at få styr på alle noterne"
            ],
            "comboPrefixDa": "Når ",
            "comboMiddleDa": ", hjælper jeg altid ",
            "helpDa": "Ordhjælp: **pomagam** (jeg hjælper), **ostrożnie** (forsigtigt), **szczegóły** (detaljer), **zespół** (team)."
        }
    },
    {
        "id": "kamil",
        "sourceDel": 2,
        "person": "Kamil",
        "iconKey": "moon",
        "introImage": "assets/bazyliszek_nutiden/kamil_intro.jpg",
        "titlePl": "Wieczór i przygotowania",
        "titleDa": "Aften & forberedelse",
        "transferWords": [
            "odważny",
            "powoli",
            "aby",
            "ostrożnie"
        ],
        "storyIntroPl": "Jutro rano Kamil ma ważną rozmowę o pracę w nowej firmie. Wieczorem rozmawia ze współlokatorem w kuchni i powoli powtarza odpowiedzi na najtrudniejsze pytania. Przygotowuje też ubranie i dokumenty, aby rano być spokojny i odważny.",
        "storyIntroDa": "Kamil taler med sin bofælle aftenen før en stor jobsamtale. Læg mærke til ordene fra Del 2: **odważny** (modig), **powoli** (langsomt), **aby** (for at), **spokojny** (rolig).",
        "mirror": {
            "fairyQuote": "Zanim Maciek wszedł do środka, ustawił lustro przed twarzą, **aby** chronić własne **oczy**.",
            "everydayTemplate": "Kamil wieczorem przygotowuje notatki, aby jutro pewnie wypaść na ___.",
            "promptDa": "Skift eventyrets kamp ud med Kamils vigtige begivenhed næste morgen:",
            "options": [
                "rozmowie",
                "piwnicy",
                "tarczy",
                "wieży"
            ],
            "correct": 0,
            "feedbackPl": "Świetnie! »Kamil wieczorem przygotowuje notatki, aby jutro pewnie wypaść na **rozmowie**.«",
            "feedbackDa": "Rigtigt! **rozmowa** (samtale / jobsamtale) er den nutidige udfordring, mens **aby** (for at) binder handling og formål sammen."
        },
        "builder": {
            "instructionDa": "Byg en hverdagssætning om Kamils forberedelse om aftenen:",
            "meaningDa": "Kamil gentager svarene langsomt for at være rolig i morgen.",
            "chunks": [
                {
                    "text": "Kamil",
                    "role": "sub",
                    "slotLabelDa": "1. Hvem"
                },
                {
                    "text": "powoli",
                    "role": "adv",
                    "slotLabelDa": "2. Hvordan"
                },
                {
                    "text": "powtarza odpowiedzi,",
                    "role": "vrb",
                    "slotLabelDa": "3. Handling"
                },
                {
                    "text": "aby jutro być spokojny.",
                    "role": "konj",
                    "slotLabelDa": "4. Formål"
                }
            ],
            "shuffleOrder": [
                1,
                3,
                2,
                0
            ],
            "feedbackPl": "Brawo! »Kamil powoli powtarza odpowiedzi, aby jutro być spokojny.«",
            "feedbackDa": "Flot! **powoli** (langsomt), **powtarza odpowiedzi** (gentager svarene), **aby** (for at), **spokojny** (rolig)."
        },
        "dialogs": [
            {
                "contextDa": "Samtale med bofællen (1/5) — om forberedelsen i køkkenet:",
                "questionDa": "Sidder du stadig med dit CV? Klokken er allerede ti om aftenen.",
                "keyHintDa": "Kamil forklarer formålet med at læse igen → vælg formålsbindeordet.",
                "lines": [
                    {
                        "speaker": "Współlokator",
                        "text": "»Jeszcze siedzisz nad swoim CV? Jest już dziesiąta wieczorem.«"
                    },
                    {
                        "speaker": "Kamil",
                        "text": "»Czytam wszystko jeszcze raz, ___ jutro nie zapomnieć ważnych dat.«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "options": [
                    "aby",
                    "ponieważ",
                    "zamiast",
                    "chociaż"
                ],
                "correct": 0,
                "feedbackPl": "Dobrze! »Czytam wszystko jeszcze raz, **aby** jutro nie zapomnieć ważnych dat.«",
                "feedbackDa": "Rigtigt! **aby** (for at) følges her af navnemåde (*nie zapomnieć*), fordi det er samme person i begge led."
            },
            {
                "contextDa": "Samtale med bofællen (2/5) — om at tale i et roligt tempo:",
                "questionDa": "Hvad er sværest for dig ved jobsamtaler?",
                "keyHintDa": "Kamil vil undgå at tale for hurtigt → vælg biordet for et roligt tempo.",
                "lines": [
                    {
                        "speaker": "Współlokator",
                        "text": "»Co jest dla ciebie najtrudniejsze na rozmowach o pracę?«"
                    },
                    {
                        "speaker": "Kamil",
                        "text": "»Gdy się stresuję, mówię za szybko, więc chcę odpowiadać ___.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adverbium:",
                "options": [
                    "powoli",
                    "natychmiast",
                    "od razu",
                    "znów"
                ],
                "correct": 0,
                "feedbackPl": "Tak! »Gdy się stresuję, mówię za szybko, więc chcę odpowiadać **powoli**.«",
                "feedbackDa": "Rigtigt! **powoli** (langsomt) hjælper ham med at lyde rolig og sikker."
            },
            {
                "contextDa": "Samtale med bofællen (3/5) — om at turde stille egne spørgsmål:",
                "questionDa": "Vil du også stille dem spørgsmål om løn og arbejdstider?",
                "keyHintDa": "Kamil vil vise mod til samtalen → vælg tillægsordet for modig.",
                "lines": [
                    {
                        "speaker": "Współlokator",
                        "text": "»Zapytasz ich też o wynagrodzenie i godziny pracy?«"
                    },
                    {
                        "speaker": "Kamil",
                        "text": "»Tak, tym razem chcę być ___ i zapytać o wszystko wprost.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adjektiv:",
                "options": [
                    "odważny",
                    "ciemny",
                    "wąski",
                    "czysty"
                ],
                "correct": 0,
                "feedbackPl": "Świetnie! »Tak, tym razem chcę być **odważny** i zapytać o wszystko wprost.«",
                "feedbackDa": "Rigtigt! **odważny** (modig) bruges her om hverdagsmot: at turde spørge direkte."
            },
            {
                "contextDa": "Samtale med bofællen (4/5) — om at vælge sine ord med omhu:",
                "questionDa": "Hvad hvis de spørger til det svære projekt på dit gamle arbejde?",
                "keyHintDa": "Kamil vil formulere sig diplomatisk → vælg biordet for forsigtigt.",
                "lines": [
                    {
                        "speaker": "Współlokator",
                        "text": "»A jeśli zapytają o ten trudny projekt w poprzedniej pracy?«"
                    },
                    {
                        "speaker": "Kamil",
                        "text": "»Dobra uwaga — dobiorę słowa bardzo ___ i skupię się na wnioskach.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adverbium:",
                "options": [
                    "ostrożnie",
                    "długo",
                    "znów",
                    "natychmiast"
                ],
                "correct": 0,
                "feedbackPl": "Dobrze! »Dobra uwaga — dobiorę słowa bardzo **ostrożnie** i skupię się na wnioskach.«",
                "feedbackDa": "Rigtigt! **ostrożnie** (forsigtigt) passer til *dobrać słowa* (at vælge sine ord)."
            },
            {
                "contextDa": "Samtale med bofællen (5/5) — om at gå i seng i stedet for at bekymre sig:",
                "questionDa": "Skal vi øve en halv time mere, eller går du i seng nu?",
                "keyHintDa": "Kamil vælger søvn frem for at bekymre sig → vælg bindeordet for et alternativ.",
                "lines": [
                    {
                        "speaker": "Współlokator",
                        "text": "»Poćwiczymy jeszcze pół godziny, czy idziesz już spać?«"
                    },
                    {
                        "speaker": "Kamil",
                        "text": "»Idę spać — ___ martwić się w nocy, wolę być jutro wypoczęty.«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "options": [
                    "zamiast",
                    "ponieważ",
                    "dopóki",
                    "dzięki czemu"
                ],
                "correct": 0,
                "feedbackPl": "Brawo! »Idę spać — **zamiast** martwić się w nocy, wolę być jutro wypoczęty.«",
                "feedbackDa": "Rigtigt! **zamiast** (i stedet for) står foran navnemåden *martwić się* (at bekymre sig)."
            }
        ],
        "personal": {
            "promptDa": "Byg din egen polske sætning om, hvordan du forbereder dig før en vigtig dag:",
            "prefix": "Wieczorem ",
            "middle": ", aby następnego dnia ",
            "suffix": ".",
            "slot1Suggestions": [
                "przygotowuję plan dnia",
                "powtarzam najważniejsze notatki",
                "idę wcześnie spać"
            ],
            "slot2Suggestions": [
                "czuć się spokojnie i pewnie",
                "mieć dużo energii rano",
                "działać bez pośpiechu"
            ],
            "slot1Da": [
                "forbereder jeg dagens plan",
                "gentager jeg de vigtigste noter",
                "går jeg tidligt i seng"
            ],
            "slot2Da": [
                "føle mig rolig og sikker",
                "have masser af energi om morgenen",
                "handle uden hastværk"
            ],
            "comboPrefixDa": "Om aftenen ",
            "comboMiddleDa": ", for at jeg næste dag kan ",
            "helpDa": "Ordhjælp: **wieczorem** (om aftenen), **aby** (for at), **spokojnie** (roligt), **bez pośpiechu** (uden hastværk)."
        }
    },
    {
        "id": "ania",
        "sourceDel": 3,
        "person": "Ania",
        "iconKey": "sparkles",
        "introImage": "assets/bazyliszek_nutiden/ania_intro.jpg",
        "titlePl": "Sukces i świętowanie",
        "titleDa": "Succes & fejring",
        "transferWords": [
            "świętuje",
            "natychmiast",
            "dzięki czemu",
            "wesoły"
        ],
        "storyIntroPl": "Ania właśnie zdała trudny egzamin na studiach i natychmiast zadzwoniła do przyjaciółki. Teraz siedzą razem w przytulnej kawiarni przy kawie i cieście, gdzie wesoło świętują ten sukces. Ania uczyła się systematycznie przez cały semestr, dzięki czemu poszło jej znakomicie.",
        "storyIntroDa": "Ania fejrer sin beståede eksamen på en café med sin veninde. Læg mærke til ordene fra Del 3: **świętuje** (fejrer), **natychmiast** (straks / øjeblikkeligt), **dzięki czemu** (hvilket gør at / takket være), **wesoło / wesoły** (muntert / glad).",
        "mirror": {
            "fairyQuote": "Cała Warszawa **świętowała** odwagę mądrego chłopca na **rynku**.",
            "everydayTemplate": "Ania świętuje zdany egzamin z przyjaciółką w ulubionej ___.",
            "promptDa": "Skift eventyrets torv (**rynek**) ud med det hyggelige nutidssted for fejring:",
            "options": [
                "kawiarni",
                "piwnicy",
                "jaskini",
                "baszcie"
            ],
            "correct": 0,
            "feedbackPl": "Świetnie! »Ania świętuje zdany egzamin z przyjaciółką w ulubionej **kawiarni**.«",
            "feedbackDa": "Rigtigt! **kawiarnia** (café) erstatter **rynek** (torvet), mens **świętuje** (fejrer) overføres direkte fra Del 3."
        },
        "builder": {
            "instructionDa": "Byg en hverdagssætning om Anias eksamenssucces:",
            "meaningDa": "Ania læste flittigt, hvilket gjorde at hun straks bestod eksamen.",
            "chunks": [
                {
                    "text": "Ania",
                    "role": "sub",
                    "slotLabelDa": "1. Hvem"
                },
                {
                    "text": "pilnie",
                    "role": "adv",
                    "slotLabelDa": "2. Hvordan"
                },
                {
                    "text": "uczyła się do egzaminu,",
                    "role": "vrb",
                    "slotLabelDa": "3. Handling"
                },
                {
                    "text": "dzięki czemu zdała natychmiast.",
                    "role": "konj",
                    "slotLabelDa": "4. Følge"
                }
            ],
            "shuffleOrder": [
                2,
                0,
                3,
                1
            ],
            "feedbackPl": "Brawo! »Ania pilnie uczyła się do egzaminu, dzięki czemu zdała natychmiast.«",
            "feedbackDa": "Flot! **uczyła się** (læste / studerede), **dzięki czemu** (hvilket gjorde at), **natychmiast** (straks)."
        },
        "dialogs": [
            {
                "contextDa": "Samtale med veninden på caféen (1/5) — om at fejre resultatet:",
                "questionDa": "Stort tillykke! Hvordan fejrer du sådan en stor succes i dag?",
                "keyHintDa": "Ania fortæller, at hun fejrer det lige nu → vælg verbet for at fejre i nutid.",
                "lines": [
                    {
                        "speaker": "Przyjaciółka",
                        "text": "»Ogromne gratulacje! Jak dziś uczcisz taki wielki sukces?«"
                    },
                    {
                        "speaker": "Ania",
                        "text": "»Właśnie ___ z tobą przy dobrej kawie i kawałku tortu!«"
                    }
                ],
                "promptDa": "Vælg det rigtige verbum:",
                "options": [
                    "świętuję",
                    "mieszkam",
                    "proszę",
                    "myślę"
                ],
                "correct": 0,
                "feedbackPl": "Dobrze! »Właśnie **świętuję** z tobą przy dobrej kawie i kawałku tortu!«",
                "feedbackDa": "Rigtigt! **świętuję** (jeg fejrer) er nutid af *świętować* (datid i eventyret: **świętowała**)."
            },
            {
                "contextDa": "Samtale med veninden på caféen (2/5) — om hvornår hun fik nyheden:",
                "questionDa": "Hvornår fik du karakteren efter den mundtlige prøve?",
                "keyHintDa": "Ania fik svaret uden ventetid → vælg biordet for øjeblikkeligt.",
                "lines": [
                    {
                        "speaker": "Przyjaciółka",
                        "text": "»Kiedy dostałaś ocenę po egzaminie ustnym?«"
                    },
                    {
                        "speaker": "Ania",
                        "text": "»Profesor wpisał ocenę ___ po mojej ostatniej odpowiedzi.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adverbium:",
                "options": [
                    "natychmiast",
                    "długo",
                    "powoli",
                    "ostrożnie"
                ],
                "correct": 0,
                "feedbackPl": "Tak! »Profesor wpisał ocenę **natychmiast** po mojej ostatniej odpowiedzi.«",
                "feedbackDa": "Rigtigt! **natychmiast** (straks / øjeblikkeligt) viser, at hun fik karakteren med det samme."
            },
            {
                "contextDa": "Samtale med veninden på caféen (3/5) — om hvorfor det gik så godt:",
                "questionDa": "Var spørgsmålene ikke virkelig svære i år?",
                "keyHintDa": "Ania forbinder sin planlægning med det gode resultat → vælg bindeordet for en positiv følge.",
                "lines": [
                    {
                        "speaker": "Przyjaciółka",
                        "text": "»Czy pytania nie były w tym roku naprawdę trudne?«"
                    },
                    {
                        "speaker": "Ania",
                        "text": "»Były, ale miałam świetne notatki, ___ wszystko dobrze pamiętałam.«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "options": [
                    "dzięki czemu",
                    "zamiast",
                    "dopóki",
                    "chociaż"
                ],
                "correct": 0,
                "feedbackPl": "Świetnie! »Były, ale miałam świetne notatki, **dzięki czemu** wszystko dobrze pamiętałam.«",
                "feedbackDa": "Rigtigt! **dzięki czemu** (hvilket gjorde at) forklarer effekten af de gode noter."
            },
            {
                "contextDa": "Samtale med veninden på caféen (4/5) — om humøret efter eksamen:",
                "questionDa": "Man kan virkelig se, at en stor sten faldt fra dit hjerte!",
                "keyHintDa": "Ania beskriver sin glade stemning → vælg tillægsordet for glad/munter.",
                "lines": [
                    {
                        "speaker": "Przyjaciółka",
                        "text": "»Naprawdę widać, że wielki kamień spadł ci z serca!«"
                    },
                    {
                        "speaker": "Ania",
                        "text": "»Tak, mam dzisiaj wyjątkowo ___ nastrój.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adjektiv:",
                "options": [
                    "wesoły",
                    "ciemny",
                    "wąski",
                    "czysty"
                ],
                "correct": 0,
                "feedbackPl": "Dobrze! »Tak, mam dzisiaj wyjątkowo **wesoły** nastrój.«",
                "feedbackDa": "Rigtigt! **wesoły nastrój** (glad / munter stemning) — i Del 3 blev hele gaden *wesoła* igen."
            },
            {
                "contextDa": "Samtale med veninden på caféen (5/5) — om at have fri igen:",
                "questionDa": "Og hvad er planen for weekenden nu, hvor eksamen er overstået?",
                "keyHintDa": "Ania glæder sig til at slappe af som før → vælg biordet for igen.",
                "lines": [
                    {
                        "speaker": "Przyjaciółka",
                        "text": "»A jaki masz plan na weekend teraz, kiedy już po egzaminie?«"
                    },
                    {
                        "speaker": "Ania",
                        "text": "»Wreszcie mogę ___ spokojnie czytać książki dla przyjemności.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adverbium:",
                "options": [
                    "znów",
                    "ostrożnie",
                    "długo",
                    "powoli"
                ],
                "correct": 0,
                "feedbackPl": "Brawo! »Wreszcie mogę **znów** spokojnie czytać książki dla przyjemności.«",
                "feedbackDa": "Rigtigt! **znów** (igen) markerer, at hun vender tilbage til en god vane efter eksamen."
            }
        ],
        "personal": {
            "promptDa": "Byg din egen polske sætning om noget, du gerne vil fejre:",
            "prefix": "Kiedy ",
            "middle": ", świętuję ",
            "suffix": ".",
            "slot1Suggestions": [
                "kończę ważny projekt",
                "zdaję trudny egzamin",
                "mam wolny weekend"
            ],
            "slot2Suggestions": [
                "z przyjaciółmi w kawiarni",
                "przy dobrej kolacji w domu",
                "na długim spacerze w parku"
            ],
            "slot1Da": [
                "jeg afslutter et vigtigt projekt",
                "jeg består en svær eksamen",
                "jeg har en friweekend"
            ],
            "slot2Da": [
                "med venner på en café",
                "med en god middag derhjemme",
                "på en lang gåtur i parken"
            ],
            "comboPrefixDa": "Når ",
            "comboMiddleDa": ", fejrer jeg det ",
            "helpDa": "Ordhjælp: **świętuję** (jeg fejrer), **kawiarnia** (café), **kolacja** (middag), **przyjaciele** (venner)."
        }
    },
    {
        "id": "marek",
        "sourceDel": 3,
        "person": "Marek",
        "iconKey": "heart",
        "introImage": "assets/bazyliszek_nutiden/marek_intro.jpg",
        "titlePl": "Rozmowa o stresie",
        "titleDa": "Stress & ro i hverdagen",
        "transferWords": [
            "rozumie",
            "spokojny",
            "chociaż",
            "zamiast"
        ],
        "storyIntroPl": "Marek miał bardzo intensywny miesiąc w pracy i czuł coraz większy stres. Podczas spaceru z przyjacielem zrozumiał, że musi zwolnić tempo i lepiej planować odpoczynek. Teraz stara się być spokojny nawet wtedy, gdy pojawia się presja czasu.",
        "storyIntroDa": "Marek taler med en ven om at håndtere stress og bevare roen under pres. Læg mærke til ordene fra Del 3: **rozumie / zrozumiał** (forstår / forstod), **spokojny** (rolig), **chociaż** (selvom), **zamiast** (i stedet for).",
        "mirror": {
            "fairyQuote": "Ludzie **zrozumieli**, że nawet największy **strach** można pokonać rozumem.",
            "everydayTemplate": "Marek zrozumiał, że codzienny ___ najlepiej pokonać spokojnym planem i odpoczynkiem.",
            "promptDa": "Skift eventyrets frygt (**strach**) ud med den klassiske nutidsudfordring:",
            "options": [
                "stres",
                "kamień",
                "miecz",
                "posąg"
            ],
            "correct": 0,
            "feedbackPl": "Świetnie! »Marek zrozumiał, że codzienny **stres** najlepiej pokonać spokojnym planem i odpoczynkiem.«",
            "feedbackDa": "Rigtigt! **stres** (stress) erstatter **strach** (frygt), mens **zrozumiał** (forstod) og **spokojny** (rolig) stammer direkte fra Del 3."
        },
        "builder": {
            "instructionDa": "Byg en hverdagssætning om Mareks nye tilgang til stress:",
            "meaningDa": "Marek forstår nu, at ro hjælper mere end stress.",
            "chunks": [
                {
                    "text": "Marek",
                    "role": "sub",
                    "slotLabelDa": "1. Hvem"
                },
                {
                    "text": "teraz",
                    "role": "adv",
                    "slotLabelDa": "2. Hvornår"
                },
                {
                    "text": "rozumie,",
                    "role": "vrb",
                    "slotLabelDa": "3. Handling"
                },
                {
                    "text": "że spokój pomaga bardziej niż stres.",
                    "role": "konj",
                    "slotLabelDa": "4. Indsigt"
                }
            ],
            "shuffleOrder": [
                3,
                0,
                2,
                1
            ],
            "feedbackPl": "Brawo! »Marek teraz rozumie, że spokój pomaga bardziej niż stres.«",
            "feedbackDa": "Flot! **rozumie** (forstår), **spokój** (ro), **pomaga** (hjælper), **bardziej niż** (mere end)."
        },
        "dialogs": [
            {
                "contextDa": "Samtale med vennen (1/5) — om at opdage advarselstegnene på stress:",
                "questionDa": "Du virker meget mere afslappet i dag. Hvad har ændret sig?",
                "keyHintDa": "Marek har indset noget vigtigt om sin hverdag → vælg verbet for at forstå i nutid.",
                "lines": [
                    {
                        "speaker": "Przyjaciel",
                        "text": "»Wyglądasz dzisiaj na dużo bardziej zrelaksowanego. Co się zmieniło?«"
                    },
                    {
                        "speaker": "Marek",
                        "text": "»Wreszcie ___, że nie muszę robić wszystkiego w jeden dzień.«"
                    }
                ],
                "promptDa": "Vælg det rigtige verbum:",
                "options": [
                    "rozumiem",
                    "mieszkam",
                    "świętuję",
                    "proszę"
                ],
                "correct": 0,
                "feedbackPl": "Dobrze! »Wreszcie **rozumiem**, że nie muszę robić wszystkiego w jeden dzień.«",
                "feedbackDa": "Rigtigt! **rozumiem** (jeg forstår) er nutid af *rozumieć* (datid i eventyret: **zrozumieli**)."
            },
            {
                "contextDa": "Samtale med vennen (2/5) — om at bevare overblikket:",
                "questionDa": "Og hvordan reagerer du nu, når telefonen ringer uafbrudt på kontoret?",
                "keyHintDa": "Marek beskriver sin rolige tilstand → vælg tillægsordet for rolig.",
                "lines": [
                    {
                        "speaker": "Przyjaciel",
                        "text": "»A jak teraz reagujesz, kiedy telefon dzwoni bez przerwy w biurze?«"
                    },
                    {
                        "speaker": "Marek",
                        "text": "»Staram się zostać ___ i po kolei zapisywać najważniejsze sprawy.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adjektiv:",
                "options": [
                    "spokojny",
                    "ciemny",
                    "wąski",
                    "czysty"
                ],
                "correct": 0,
                "feedbackPl": "Tak! »Staram się zostać **spokojny** i po kolei zapisywać najważniejsze sprawy.«",
                "feedbackDa": "Rigtigt! **zostać spokojny** (forblive rolig) udtrykker kontrol under pres."
            },
            {
                "contextDa": "Samtale med vennen (3/5) — om at tage pauser trods travlhed:",
                "questionDa": "Har du virkelig tid til en gåtur i frokostpausen?",
                "keyHintDa": "Marek holder pause trods mange opgaver → vælg bindeordet for indrømmelse.",
                "lines": [
                    {
                        "speaker": "Przyjaciel",
                        "text": "»Naprawdę masz czas na spacer w przerwie na lunch?«"
                    },
                    {
                        "speaker": "Marek",
                        "text": "»___ mam sporo obowiązków, dwadzieścia minut na świeżym powietrzu bardzo mi pomaga.«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "options": [
                    "Chociaż",
                    "Zamiast",
                    "Dopóki",
                    "Aby"
                ],
                "correct": 0,
                "feedbackPl": "Świetnie! »**Chociaż** mam sporo obowiązków, dwadzieścia minut na świeżym powietrzu bardzo mi pomaga.«",
                "feedbackDa": "Rigtigt! **Chociaż** (selvom) sætter travlheden op mod den gode effekt af en kort gåtur."
            },
            {
                "contextDa": "Samtale med vennen (4/5) — om nye aftenrutiner:",
                "questionDa": "Tjekker du stadig arbejdsmails sent om aftenen?",
                "keyHintDa": "Marek har skiftet vanen ud med en bedre → vælg bindeordet for et alternativ.",
                "lines": [
                    {
                        "speaker": "Przyjaciel",
                        "text": "»Czy wciąż sprawdzasz służbowe maile późnym wieczorem?«"
                    },
                    {
                        "speaker": "Marek",
                        "text": "»Nie, ___ patrzeć w ekran, wolę poczytać książkę albo porozmawiać z rodziną.«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "options": [
                    "zamiast",
                    "ponieważ",
                    "dopóki",
                    "dzięki czemu"
                ],
                "correct": 0,
                "feedbackPl": "Dobrze! »Nie, **zamiast** patrzeć w ekran, wolę poczytać książkę albo porozmawiać z rodziną.«",
                "feedbackDa": "Rigtigt! **zamiast patrzeć w ekran** (i stedet for at se på en skærm)."
            },
            {
                "contextDa": "Samtale med vennen (5/5) — om at sove godt igen:",
                "questionDa": "Sover du så bedre nu efter den ændring?",
                "keyHintDa": "Marek fortæller, at han sover roligt som tidligere → vælg biordet for igen.",
                "lines": [
                    {
                        "speaker": "Przyjaciel",
                        "text": "»Czy po tej zmianie śpisz teraz lepiej?«"
                    },
                    {
                        "speaker": "Marek",
                        "text": "»Zdecydowanie — ___ przesypiam całą noc bez budzenia się.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adverbium:",
                "options": [
                    "znów",
                    "ostrożnie",
                    "natychmiast",
                    "powoli"
                ],
                "correct": 0,
                "feedbackPl": "Brawo! »Zdecydowanie — **znów** przesypiam całą noc bez budzenia się.«",
                "feedbackDa": "Rigtigt! **znów** (igen) viser, at den gode nattesøvn er vendt tilbage."
            }
        ],
        "personal": {
            "promptDa": "Byg din egen polske sætning om, hvordan du finder ro i en travl hverdag:",
            "prefix": "Kiedy czuję stres, ",
            "middle": ", dzięki czemu ",
            "suffix": ".",
            "slot1Suggestions": [
                "idę na spokojny spacer",
                "robię krótką przerwę",
                "rozmawiam z bliskim przyjacielem"
            ],
            "slot2Suggestions": [
                "szybko odzyskuję spokój",
                "lepiej rozumiem całą sytuację",
                "mam znów czystą głowę"
            ],
            "slot1Da": [
                "går jeg en rolig tur",
                "tager jeg en kort pause",
                "taler jeg med en nær ven"
            ],
            "slot2Da": [
                "genfinder jeg hurtigt roen",
                "forstår jeg hele situationen bedre",
                "får jeg et klart hoved igen"
            ],
            "comboPrefixDa": "Når jeg mærker stress, ",
            "comboMiddleDa": ", hvilket gør at ",
            "helpDa": "Ordhjælp: **spokojny** (rolig), **dzięki czemu** (hvilket gør at), **rozumiem** (jeg forstår), **znów** (igen)."
        }
    },
    {
        "id": "ola",
        "sourceDel": 3,
        "person": "Ola",
        "iconKey": "sun",
        "introImage": "assets/bazyliszek_nutiden/ola_intro.jpg",
        "titlePl": "Weekend na Starym Mieście",
        "titleDa": "Weekend i byen",
        "transferWords": [
            "wesoły",
            "znów",
            "dzięki czemu",
            "czysty"
        ],
        "storyIntroPl": "W słoneczną sobotę Ola spaceruje po Starym Mieście w Warszawie i przypadkiem spotyka dawnego znajomego. Rynek jest znów pełen ludzi, muzyki i wesołych rozmów, a niebo nad miastem jest zupełnie czyste. Siadają razem na ławce, żeby spokojnie powspominać stare czasy.",
        "storyIntroDa": "Ola møder en bekendt på Warszawas gamle torv en solrig lørdag. Læg mærke til ordene fra Del 3: **wesoły / wesołych** (glad / muntre), **znów** (igen), **czyste / czysty** (rent / ren), **Stare Miasto** (Den Gamle By).",
        "mirror": {
            "fairyQuote": "Od tego dnia ulica Krzywe Koło **znów** była **wesoła** i pełna śmiejących się **dzieci**.",
            "everydayTemplate": "W słoneczną sobotę rynek na Starym Mieście jest znów pełen uśmiechniętych ___.",
            "promptDa": "Skift eventyrets beskrivelse ud med de nutidige besøgende på torvet:",
            "options": [
                "spacerowiczów",
                "potworów",
                "posągów",
                "mieczy"
            ],
            "correct": 0,
            "feedbackPl": "Świetnie! »W słoneczną sobotę rynek na Starym Mieście jest znów pełen uśmiechniętych **spacerowiczów**.«",
            "feedbackDa": "Rigtigt! **spacerowicze** (gående / spadserende) erstatter eventyrets statuer, mens **znów** (igen) og **Stare Miasto** (Den Gamle By) forbinder eventyr og nutid."
        },
        "builder": {
            "instructionDa": "Byg en hverdagssætning om stemningen på torvet i weekenden:",
            "meaningDa": "Torvet i Den Gamle By er igen muntert og fuldt af mennesker.",
            "chunks": [
                {
                    "text": "Rynek na Starym Mieście",
                    "role": "sub",
                    "slotLabelDa": "1. Sted"
                },
                {
                    "text": "znów",
                    "role": "adv",
                    "slotLabelDa": "2. Hvornår"
                },
                {
                    "text": "jest wesoły",
                    "role": "vrb",
                    "slotLabelDa": "3. Tilstand"
                },
                {
                    "text": "i pełen ludzi.",
                    "role": "konj",
                    "slotLabelDa": "4. Tilføjelse"
                }
            ],
            "shuffleOrder": [
                2,
                3,
                0,
                1
            ],
            "feedbackPl": "Brawo! »Rynek na Starym Mieście znów jest wesoły i pełen ludzi.«",
            "feedbackDa": "Flot! **Rynek** (torvet), **znów** (igen), **wesoły** (munter / glad), **pełen ludzi** (fuld af mennesker)."
        },
        "dialogs": [
            {
                "contextDa": "Samtale med bekendten på torvet (1/5) — et uventet gensyn:",
                "questionDa": "Ola, sikke en overraskelse! Jeg har ikke set dig i et helt år!",
                "keyHintDa": "Ola er glad for at mødes efter lang tid → vælg biordet for igen.",
                "lines": [
                    {
                        "speaker": "Znajomy",
                        "text": "»Ola, co za niespodzianka! Nie widziałem cię chyba od roku!«"
                    },
                    {
                        "speaker": "Ola",
                        "text": "»Cześć! Jak miło, że możemy ___ chwilę spokojnie porozmawiać.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adverbium:",
                "options": [
                    "znów",
                    "ostrożnie",
                    "natychmiast",
                    "powoli"
                ],
                "correct": 0,
                "feedbackPl": "Dobrze! »Cześć! Jak miło, że możemy **znów** chwilę spokojnie porozmawiać.«",
                "feedbackDa": "Rigtigt! **znów** (igen) fremhæver gensynet efter et helt år."
            },
            {
                "contextDa": "Samtale med bekendten på torvet (2/5) — om musikken og stemningen:",
                "questionDa": "Kan du høre den gademusikant ved hjørnet? Stemningen her er fantastisk.",
                "keyHintDa": "Ola beskriver den glade lørdagsstemning → vælg tillægsordet for glad/munter.",
                "lines": [
                    {
                        "speaker": "Znajomy",
                        "text": "»Słyszysz tego muzyka na rogu? Atmosfera jest tu świetna.«"
                    },
                    {
                        "speaker": "Ola",
                        "text": "»Tak, cały rynek jest dzisiaj taki ___ i pełen energii.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adjektiv:",
                "options": [
                    "wesoły",
                    "ciemny",
                    "wąski",
                    "odważny"
                ],
                "correct": 0,
                "feedbackPl": "Tak! »Tak, cały rynek jest dzisiaj taki **wesoły** i pełen energii.«",
                "feedbackDa": "Rigtigt! **wesoły** (munter / glad) beskriver den livlige atmosfære på torvet."
            },
            {
                "contextDa": "Samtale med bekendten på torvet (3/5) — om vejret og himlen:",
                "questionDa": "Vi var heldige med vejret efter regnen i går, ikke?",
                "keyHintDa": "Ola beskriver den klare himmel → vælg tillægsordet for ren/klar.",
                "lines": [
                    {
                        "speaker": "Znajomy",
                        "text": "»Mieliśmy szczęście z pogodą po wczorajszym deszczu, prawda?«"
                    },
                    {
                        "speaker": "Ola",
                        "text": "»Oj tak, powietrze jest świeże, a niebo zupełnie ___.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adjektiv:",
                "options": [
                    "czyste",
                    "ciemne",
                    "wąskie",
                    "odważne"
                ],
                "correct": 0,
                "feedbackPl": "Świetnie! »Oj tak, powietrze jest świeże, a niebo zupełnie **czyste**.«",
                "feedbackDa": "Rigtigt! **czyste niebo** (ren / skyfri himmel) — intetkønsformen passer til *niebo*."
            },
            {
                "contextDa": "Samtale med bekendten på torvet (4/5) — om hvorfor det er rart at gå her:",
                "questionDa": "Kommer du ofte her i weekenden?",
                "keyHintDa": "Ola forklarer den gode virkning af at gå tur uden biler → vælg bindeordet for positiv konsekvens.",
                "lines": [
                    {
                        "speaker": "Znajomy",
                        "text": "»Często przychodzisz tu w weekendy?«"
                    },
                    {
                        "speaker": "Ola",
                        "text": "»Tak, nie ma tu samochodów, ___ można spacerować naprawdę spokojnie.«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "options": [
                    "dzięki czemu",
                    "zamiast",
                    "dopóki",
                    "chociaż"
                ],
                "correct": 0,
                "feedbackPl": "Dobrze! »Tak, nie ma tu samochodów, **dzięki czemu** można spacerować naprawdę spokojnie.«",
                "feedbackDa": "Rigtigt! **dzięki czemu** (hvilket gør at) binder den bilfri gade sammen med den rolige gåtur."
            },
            {
                "contextDa": "Samtale med bekendten på torvet (5/5) — om at tage en kop kaffe sammen:",
                "questionDa": "Skal vi drikke en kop kaffe her på hjørnet? Jeg har god tid.",
                "keyHintDa": "Ola vil gerne blive siddende et stykke tid → vælg biordet for længe.",
                "lines": [
                    {
                        "speaker": "Znajomy",
                        "text": "»Wypijemy kawę tu na rogu? Mam dzisiaj dużo czasu.«"
                    },
                    {
                        "speaker": "Ola",
                        "text": "»Chętnie! Nie musimy się spieszyć, możemy posiedzieć trochę ___.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adverbium:",
                "options": [
                    "dłużej",
                    "natychmiast",
                    "od razu",
                    "ostrożnie"
                ],
                "correct": 0,
                "feedbackPl": "Brawo! »Chętnie! Nie musimy się spieszyć, możemy posiedzieć trochę **dłużej**.«",
                "feedbackDa": "Rigtigt! **dłużej** (længere — komparativ af **długo**) viser, at de har god tid i weekenden."
            }
        ],
        "personal": {
            "promptDa": "Byg din egen polske sætning om en god weekend i byen:",
            "prefix": "W weekend lubię ",
            "middle": ", ponieważ wtedy ",
            "suffix": ".",
            "slot1Suggestions": [
                "spacerować po Starym Mieście",
                "spotykać się ze znajomymi",
                "pić kawę na słonecznym rynku"
            ],
            "slot2Suggestions": [
                "ulice są wesołe i pełne życia",
                "mogę spokojnie odpocząć",
                "nie muszę się nigdzie spieszyć"
            ],
            "slot1Da": [
                "at gå tur i Den Gamle By",
                "at mødes med bekendte",
                "at drikke kaffe på det solrige torv"
            ],
            "slot2Da": [
                "gaderne er muntre og fulde af liv",
                "jeg kan slappe roligt af",
                "jeg ikke behøver at skynde mig nogen steder"
            ],
            "comboPrefixDa": "I weekenden kan jeg godt lide ",
            "comboMiddleDa": ", fordi ",
            "helpDa": "Ordhjælp: **wesołe** (muntre), **spokojnie** (roligt), **ponieważ** (fordi), **Stare Miasto** (Den Gamle By)."
        }
    }
];
