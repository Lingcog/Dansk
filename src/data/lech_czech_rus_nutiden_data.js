/**
 * lech_czech_rus_nutiden_data.js
 *
 * Polsk B2->C1-målsprog + dansk støtte (DA) til "Fra eventyr til nutiden"
 * i det polske sagn "Lech, Czech i Rus" — 9 hverdagspersoner (3 fra Del 1, 3 fra Del 2, 3 fra Del 3),
 * hver med 4 stilladserede trin og én sammenhængende 5-replikkers hverdagssamtale (45 replikker i alt).
 */

export const LECH_CZECH_RUS_NUTIDEN_BACKPACK = [
    {
        "key": "verber",
        "color": "#fca5a5",
        "words": [
            {
                "pl": "wyrusza (wyruszył)",
                "da": "tager af sted / drager ud (drog ud)",
                "trackId": "adam"
            },
            {
                "pl": "rozważa (rozważał)",
                "da": "overvejer (overvejede)",
                "trackId": "karolina"
            },
            {
                "pl": "rozstaje się (rozstał się)",
                "da": "skilles / tager afsked (skiltes)",
                "trackId": "michal"
            },
            {
                "pl": "osiedla się (osiedlił się)",
                "da": "slår sig ned (slog sig ned)",
                "trackId": "natalia"
            },
            {
                "pl": "dostrzega (dostrzegł)",
                "da": "får øje på / bemærker (fik øje på)",
                "trackId": "lukasz"
            },
            {
                "pl": "pielęgnuje (pielęgnował)",
                "da": "plejer / værner om (værnede om)",
                "trackId": "weronika"
            }
        ]
    },
    {
        "key": "adjektiver",
        "color": "#fcd34d",
        "words": [
            {
                "pl": "niezależny",
                "da": "uafhængig / selvstændig",
                "trackId": "michal"
            },
            {
                "pl": "rozległy",
                "da": "vidstrakt / rummelig",
                "trackId": "natalia"
            },
            {
                "pl": "malowniczy",
                "da": "malerisk",
                "trackId": "lukasz"
            },
            {
                "pl": "życzliwy",
                "da": "venlig / imødekommende",
                "trackId": "magda"
            },
            {
                "pl": "wspólny",
                "da": "fælles",
                "trackId": "jakub"
            },
            {
                "pl": "rodzinny",
                "da": "hjemlig / familie-",
                "trackId": "filip"
            }
        ]
    },
    {
        "key": "adverbier",
        "color": "#7dd3fc",
        "words": [
            {
                "pl": "stopniowo",
                "da": "gradvist",
                "trackId": "adam"
            },
            {
                "pl": "świadomie",
                "da": "bevidst",
                "trackId": "karolina"
            },
            {
                "pl": "wyraźnie",
                "da": "tydeligt",
                "trackId": "lukasz"
            },
            {
                "pl": "swobodnie",
                "da": "frit / ubesværet",
                "trackId": "magda"
            },
            {
                "pl": "wspólnie",
                "da": "i fællesskab",
                "trackId": "jakub"
            },
            {
                "pl": "ponownie",
                "da": "på ny / igen",
                "trackId": "filip"
            }
        ]
    },
    {
        "key": "sammenhaeng",
        "color": "#c4b5fd",
        "words": [
            {
                "pl": "mimo że",
                "da": "selvom / til trods for at",
                "trackId": "adam"
            },
            {
                "pl": "zanim",
                "da": "før / inden",
                "trackId": "karolina"
            },
            {
                "pl": "natomiast",
                "da": "derimod / hvorimod",
                "trackId": "michal"
            },
            {
                "pl": "dopiero gdy",
                "da": "først da / først når",
                "trackId": "magda"
            },
            {
                "pl": "wobec tego",
                "da": "derfor / som følge heraf",
                "trackId": "jakub"
            },
            {
                "pl": "niezależnie od tego",
                "da": "uanset hvad / uafhængigt af",
                "trackId": "weronika"
            }
        ]
    }
];

export const LECH_CZECH_RUS_NUTIDEN_TRACKS = [
    {
        "id": "adam",
        "sourceDel": 1,
        "person": "Adam",
        "iconKey": "compass",
        "introImage": "assets/bazyliszek_nutiden/kasia_intro.jpg",
        "titlePl": "Przeprowadzka do nowego miasta",
        "titleDa": "Flytning til en ny by",
        "transferWords": [
            "wyrusza",
            "stopniowo",
            "mimo że",
            "rozważa"
        ],
        "storyIntroPl": "Adam wyrusza w przyszłym miesiącu do Gdańska, ponieważ przyjął ofertę pracy w nowym studiu architektonicznym. Mimo że od dawna rozważał taką zmianę, dopiero teraz spakował cały swój dorobek w kartony. Stopniowo oswaja się z myślą, że zaczyna zupełnie nowy rozdział z dala od dotychczasowych znajomych.",
        "storyIntroDa": "Adam flytter til Gdańsk i næste måned for et nyt arkitektjob og vænner sig til tanken om en ny begyndelse. Læg mærke til ordene fra Del 1: **wyrusza** (tager af sted), **mimo że** (selvom), **rozważał** (overvejede), **stopniowo** (gradvist).",
        "mirror": {
            "fairyQuote": "Trzej bracia **wyruszyli** w długą drogę, aby znaleźć dla swoich **plemion** nową ziemię.",
            "everydayTemplate": "Adam wyrusza do Gdańska, aby rozpocząć tam nowy ___ w swojej karierze.",
            "promptDa": "Skift sagnets historiske ramme (**plemiona** / ny jord) ud med det rette nutidsord for et nyt kapitel:",
            "options": [
                "etap",
                "gród",
                "dwór",
                "orzeł"
            ],
            "correct": 0,
            "feedbackPl": "Świetnie! »Adam wyrusza do Gdańska, aby rozpocząć tam nowy **etap** w swojej karierze.«",
            "feedbackDa": "Rigtigt! **etap** (fase / kapitel) erstatter sagnets bosættelse, mens **wyrusza** (tager af sted) og **aby** (for at) fungerer helt på samme måde."
        },
        "builder": {
            "instructionDa": "Byg en polsk B2–C1-sætning om Adams flytning (alle nøgleord findes i introduktionen ovenfor):",
            "meaningDa": "Adam tager af sted til Gdańsk, selvom han gradvist vænner sig til tanken om forandringen.",
            "chunks": [
                {
                    "text": "Adam",
                    "role": "sub",
                    "slotLabelDa": "1. Hvem"
                },
                {
                    "text": "wyrusza do Gdańska,",
                    "role": "vrb",
                    "slotLabelDa": "2. Handling"
                },
                {
                    "text": "mimo że",
                    "role": "konj",
                    "slotLabelDa": "3. Indrømmelse"
                },
                {
                    "text": "stopniowo oswaja się ze zmianą.",
                    "role": "adv",
                    "slotLabelDa": "4. Proces"
                }
            ],
            "shuffleOrder": [
                2,
                0,
                3,
                1
            ],
            "feedbackPl": "Brawo! »Adam wyrusza do Gdańska, mimo że stopniowo oswaja się ze zmianą.«",
            "feedbackDa": "Flot! **wyrusza** (tager af sted), **mimo że** (selvom), **stopniowo** (gradvist), **oswaja się ze zmianą** (vænner sig til forandringen)."
        },
        "dialogs": [
            {
                "contextDa": "Afskedssamtale med en kollega (1/5) — om selve afrejsedagen:",
                "questionDa": "Er det virkelig i næste uge, du tager af sted mod kysten?",
                "keyHintDa": "Adam taler om sin nært forestående afrejse → vælg udsagnsordet for at tage af sted i nutid.",
                "lines": [
                    {
                        "speaker": "Kolega",
                        "text": "»To naprawdę już w przyszłym tygodniu jedziesz nad morze?«"
                    },
                    {
                        "speaker": "Adam",
                        "text": "»Tak, ___ w poniedziałek rano, zanim zaczną się korki na trasie.«"
                    }
                ],
                "promptDa": "Vælg det rigtige verbum:",
                "options": [
                    "wyruszam",
                    "wyruszyłem",
                    "pielęgnuję",
                    "dostrzegam"
                ],
                "correct": 0,
                "feedbackPl": "Dobrze! »Tak, **wyruszam** w poniedziałek rano, zanim zaczną się korki na trasie.«",
                "feedbackDa": "Rigtigt! **wyruszam** (jeg tager af sted) bruges om planlagt afrejse i nutid, modsat datidsformen **wyruszyłem** (jeg tog af sted)."
            },
            {
                "contextDa": "Afskedssamtale med en kollega (2/5) — om tøven før beslutningen:",
                "questionDa": "Var det ikke svært at forlade et trygt kontor og kendte venner?",
                "keyHintDa": "Adam indrømmer en vanskelighed, men fastholder beslutningen → vælg det indrømmende bindeord.",
                "lines": [
                    {
                        "speaker": "Kolega",
                        "text": "»Nie było ci trudno zostawić pewne biuro i znajomych?«"
                    },
                    {
                        "speaker": "Adam",
                        "text": "»Było, ___ wiedziałem, że potrzebuję większego wyzwania.«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "options": [
                    "mimo że",
                    "zanim",
                    "wobec tego",
                    "dopiero gdy"
                ],
                "correct": 0,
                "feedbackPl": "Świetnie! »Było, **mimo że** wiedziałem, że potrzebuję większego wyzwania.«",
                "feedbackDa": "Rigtigt! **mimo że** (selvom) binder modsætningen mellem, at det var svært, og at han kendte behovet for en ny udfordring."
            },
            {
                "contextDa": "Afskedssamtale med en kollega (3/5) — om at pakke og afslutte opgaver:",
                "questionDa": "Har du allerede fået styr på hele flytningen?",
                "keyHintDa": "Adam beskriver en rolig fremgang skridt for skridt → vælg biordet for gradvis udvikling.",
                "lines": [
                    {
                        "speaker": "Kolega",
                        "text": "»Udało ci się już ogarnąć całą przeprowadzkę?«"
                    },
                    {
                        "speaker": "Adam",
                        "text": "»Prawie — ___ pakuję rzeczy i zamykam ostatnie formalności.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adverbium:",
                "options": [
                    "stopniowo",
                    "ponownie",
                    "wyraźnie",
                    "wspólnie"
                ],
                "correct": 0,
                "feedbackPl": "Tak! »Prawie — **stopniowo** pakuję rzeczy i zamykam ostatnie formalności.«",
                "feedbackDa": "Rigtigt! **stopniowo** (gradvist) viser, at pakningen sker i roligt tempo uden stress."
            },
            {
                "contextDa": "Afskedssamtale med en kollega (4/5) — om et alternativt jobtilbud:",
                "questionDa": "Havde du ikke også et tilbud fra et firma i Kraków?",
                "keyHintDa": "Adam taler om at veje en mulighed i datid → vælg udsagnsordet for at overveje.",
                "lines": [
                    {
                        "speaker": "Kolega",
                        "text": "»Czy nie miałeś też propozycji z firmy w Krakowie?«"
                    },
                    {
                        "speaker": "Adam",
                        "text": "»Miałem i długo ją ___, ale ostatecznie wybrałem Gdańsk.«"
                    }
                ],
                "promptDa": "Vælg det rigtige verbum:",
                "options": [
                    "rozważałem",
                    "rozstawałem się",
                    "osiedlałem się",
                    "pielęgnowałem"
                ],
                "correct": 0,
                "feedbackPl": "Dobrze! »Miałem i długo ją **rozważałem**, ale ostatecznie wybrałem Gdańsk.«",
                "feedbackDa": "Rigtigt! **rozważałem** (jeg overvejede) bruges med akkusativ (*ją* = den, dvs. *propozycję*)."
            },
            {
                "contextDa": "Afskedssamtale med en kollega (5/5) — om at holde kontakten:",
                "questionDa": "Glemmer du os ikke, når du først er faldet til deroppe?",
                "keyHintDa": "Adam forsikrer, at afstanden ikke ændrer noget → vælg udtrykket for 'uanset hvad'.",
                "lines": [
                    {
                        "speaker": "Kolega",
                        "text": "»Nie zapomnisz o nas, kiedy już się tam urządzisz?«"
                    },
                    {
                        "speaker": "Adam",
                        "text": "»Na pewno nie — ___ od odległości będę wpadał do was przy każdej wizycie.«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "options": [
                    "niezależnie",
                    "natomiast",
                    "zanim",
                    "wobec tego"
                ],
                "correct": 0,
                "feedbackPl": "Brawo! »Na pewno nie — **niezależnie** od odległości będę wpadał do was przy każdej wizycie.«",
                "feedbackDa": "Rigtigt! **niezależnie od** (uafhængigt af / uanset) styrer genitiv (*odległości* = afstanden)."
            }
        ],
        "personal": {
            "promptDa": "Byg din egen polske B2–C1-sætning om en forandring eller rejse:",
            "prefix": "Stopniowo przygotowuję się do ",
            "middle": ", mimo że ",
            "suffix": ".",
            "slot1Suggestions": [
                "przeprowadzki do innego miasta",
                "nowego etapu w pracy",
                "dłuższej podróży za granicę"
            ],
            "slot2Suggestions": [
                "wymaga to sporo odwagi",
                "nie wszystko jest jeszcze pewne",
                "trudno mi zostawić znane miejsce"
            ],
            "slot1Da": [
                "en flytning til en anden by",
                "et nyt kapitel på arbejdet",
                "en længere rejse til udlandet"
            ],
            "slot2Da": [
                "det kræver en del mod",
                "alt endnu ikke er sikkert",
                "det er svært for mig at forlade et velkendt sted"
            ],
            "comboPrefixDa": "Jeg forbereder mig gradvist på ",
            "comboMiddleDa": ", selvom ",
            "helpDa": "Ordhjælp: **stopniowo** (gradvist), **mimo że** (selvom), **nowy etap** (et nyt kapitel), **odwaga** (mod)."
        }
    },
    {
        "id": "karolina",
        "sourceDel": 1,
        "person": "Karolina",
        "iconKey": "work",
        "introImage": "assets/bazyliszek_nutiden/tomek_intro.jpg",
        "titlePl": "Zmiana kariery",
        "titleDa": "Karriereskift og mod til en ny vej",
        "transferWords": [
            "rozważa",
            "świadomie",
            "zanim",
            "niezależny"
        ],
        "storyIntroPl": "Karolina od ponad roku rozważa odejście z korporacji i otwarcie własnej pracowni projektowej. Zanim złoży wypowiedzenie, świadomie buduje poduszkę finansową i kończy specjalistyczny kurs. Marzy o tym, by prowadzić niezależną działalność, która daje jej realny wpływ na każdy projekt.",
        "storyIntroDa": "Karolina overvejer at forlade en stor virksomhed for at blive selvstændig og forbereder skiftet grundigt. Læg mærke til ordene fra Del 1: **rozważa** (overvejer), **zanim** (inden), **świadomie** (bevidst), **niezależną** (uafhængig / selvstændig).",
        "mirror": {
            "fairyQuote": "Zanim bracia podjęli decyzję, długo **rozważali**, w którym kierunku poprowadzić swój lud.",
            "everydayTemplate": "Zanim Karolina zmieniła branżę, długo rozważała, czy założyć własną ___.",
            "promptDa": "Skift sagnets folk og ledelse ud med det rette nutidsord for en selvstændig virksomhed:",
            "options": [
                "pracownię",
                "twierdzę",
                "koronę",
                "legendę"
            ],
            "correct": 0,
            "feedbackPl": "Świetnie! »Zanim Karolina zmieniła branżę, długo rozważała, czy założyć własną **pracownię**.«",
            "feedbackDa": "Rigtigt! **pracownia** (værksted / tegnestue / studio) er nutidens modsvar, mens strukturen **zanim ... rozważała** (før ... overvejede) bevares."
        },
        "builder": {
            "instructionDa": "Byg en polsk sætning om Karolinas velovervejede karriereskift:",
            "meaningDa": "Inden Karolina træffer en beslutning, overvejer hun bevidst alle risici.",
            "chunks": [
                {
                    "text": "Zanim",
                    "role": "konj",
                    "slotLabelDa": "1. Tidspunkt"
                },
                {
                    "text": "Karolina podejmie decyzję,",
                    "role": "sub",
                    "slotLabelDa": "2. Betinget handling"
                },
                {
                    "text": "świadomie",
                    "role": "adv",
                    "slotLabelDa": "3. Måde"
                },
                {
                    "text": "rozważa wszystkie ryzyka.",
                    "role": "vrb",
                    "slotLabelDa": "4. Hovedhandling"
                }
            ],
            "shuffleOrder": [
                3,
                1,
                0,
                2
            ],
            "feedbackPl": "Brawo! »Zanim Karolina podejmie decyzję, świadomie rozważa wszystkie ryzyka.«",
            "feedbackDa": "Flot! **zanim** (inden), **podejmie decyzję** (træffer en beslutning), **świadomie** (bevidst), **rozważa** (overvejer)."
        },
        "dialogs": [
            {
                "contextDa": "Samtale med en mentor (1/5) — om planerne for det kommende år:",
                "questionDa": "Hvad er det vigtigste skridt, du tænker på lige nu?",
                "keyHintDa": "Karolina nævner noget, hun nøje overvejer → vælg udsagnsordet for at overveje.",
                "lines": [
                    {
                        "speaker": "Mentorka",
                        "text": "»Jaki jest najważniejszy krok, o którym teraz myślisz?«"
                    },
                    {
                        "speaker": "Karolina",
                        "text": "»Od kilku miesięcy ___ przejście na własną działalność.«"
                    }
                ],
                "promptDa": "Vælg det rigtige verbum:",
                "options": [
                    "rozważam",
                    "osiedlam się",
                    "rozstaję się",
                    "dostrzegam"
                ],
                "correct": 0,
                "feedbackPl": "Dobrze! »Od kilku miesięcy **rozważam** przejście na własną działalność.«",
                "feedbackDa": "Rigtigt! **rozważam** (jeg overvejer) passer perfekt til langsigtede karrierevalg."
            },
            {
                "contextDa": "Samtale med en mentor (2/5) — om rækkefølgen i forberedelserne:",
                "questionDa": "Vil du sige op allerede i denne måned?",
                "keyHintDa": "Karolina sætter en tidsgrænse for, hvad der skal ske først → vælg tidsbindeordet.",
                "lines": [
                    {
                        "speaker": "Mentorka",
                        "text": "»Czy chcesz złożyć wypowiedzenie jeszcze w tym miesiącu?«"
                    },
                    {
                        "speaker": "Karolina",
                        "text": "»Nie, chcę skończyć dwa kluczowe zlecenia, ___ odejdę z firmy.«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "options": [
                    "zanim",
                    "natomiast",
                    "wobec tego",
                    "mimo że"
                ],
                "correct": 0,
                "feedbackPl": "Tak! »Nie, chcę skończyć dwa kluczowe zlecenia, **zanim** odejdę z firmy.«",
                "feedbackDa": "Rigtigt! **zanim** (inden / før) kræver normalt perfektivt verbum i fremtid (*odejdę* = jeg forlader)."
            },
            {
                "contextDa": "Samtale med en mentor (3/5) — om hvordan hun planlægger økonomien:",
                "questionDa": "Er du ikke bange for en mere uforudsigelig indkomst i starten?",
                "keyHintDa": "Karolina forklarer, at hun handler velovervejet og målrettet → vælg biordet for bevidst handling.",
                "lines": [
                    {
                        "speaker": "Mentorka",
                        "text": "»Nie obawiasz się mniej przewidywalnych dochodów na początku?«"
                    },
                    {
                        "speaker": "Karolina",
                        "text": "»Trochę tak, ale ___ planuję budżet i odkładam rezerwę na pół roku.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adverbium:",
                "options": [
                    "świadomie",
                    "ponownie",
                    "swobodnie",
                    "wyraźnie"
                ],
                "correct": 0,
                "feedbackPl": "Świetnie! »Trochę tak, ale **świadomie** planuję budżet i odkładam rezerwę na pół roku.«",
                "feedbackDa": "Rigtigt! **świadomie** (bevidst) viser, at hun styrer risikoen med fuldt overblik."
            },
            {
                "contextDa": "Samtale med en mentor (4/5) — om motivationen bag skiftet:",
                "questionDa": "Hvad tiltaler dig egentlig mest ved at have dit eget firma?",
                "keyHintDa": "Karolina fremhæver frihed til selv at træffe valg → vælg tillægsordet for uafhængig.",
                "lines": [
                    {
                        "speaker": "Mentorka",
                        "text": "»Co właściwie najbardziej pociąga cię w prowadzeniu własnej firmy?«"
                    },
                    {
                        "speaker": "Karolina",
                        "text": "»Chcę być ___ w wyborze klientów i harmonogramu pracy.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adjektiv:",
                "options": [
                    "niezależna",
                    "malownicza",
                    "rozległa",
                    "rodzinna"
                ],
                "correct": 0,
                "feedbackPl": "Dobrze! »Chcę być **niezależna** w wyborze klientów i harmonogramu pracy.«",
                "feedbackDa": "Rigtigt! **niezależna** (uafhængig / selvstændig, hunkøn) stemmer overens med Karolina."
            },
            {
                "contextDa": "Samtale med en mentor (5/5) — om næste konkrete skridt:",
                "questionDa": "Du har både opsparing og de første kunder klar. Hvad er så konklusionen?",
                "keyHintDa": "Karolina drager en logisk følge af situationen → vælg det konkluderende sammenhængsord.",
                "lines": [
                    {
                        "speaker": "Mentorka",
                        "text": "»Masz już oszczędności i pierwszych klientów. Jaki z tego wniosek?«"
                    },
                    {
                        "speaker": "Karolina",
                        "text": "»___ w przyszłym kwartale rejestruję działalność i startuję.«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "options": [
                    "Wobec tego",
                    "Mimo że",
                    "Zanim",
                    "Natomiast"
                ],
                "correct": 0,
                "feedbackPl": "Brawo! »**Wobec tego** w przyszłym kwartale rejestruję działalność i startuję.«",
                "feedbackDa": "Rigtigt! **wobec tego** (derfor / som følge heraf) er et præcist B2–C1-udtryk til at drage en konklusion."
            }
        ],
        "personal": {
            "promptDa": "Byg din egen polske B2–C1-sætning om en vigtig beslutning:",
            "prefix": "Zanim ",
            "middle": ", świadomie ",
            "suffix": ".",
            "slot1Suggestions": [
                "zmienię pracę",
                "podejmę ważną decyzję",
                "rozpocznę nowy projekt"
            ],
            "slot2Suggestions": [
                "rozważam wszystkie za i przeciw",
                "zbieram potrzebne informacje",
                "konsultuję się z zaufanymi osobami"
            ],
            "slot1Da": [
                "jeg skifter job",
                "jeg træffer en vigtig beslutning",
                "jeg starter et nyt projekt"
            ],
            "slot2Da": [
                "overvejer jeg alle fordele og ulemper",
                "indsamler jeg den nødvendige viden",
                "rådfører jeg mig med folk, jeg stoler på"
            ],
            "comboPrefixDa": "Inden ",
            "comboMiddleDa": ", ",
            "helpDa": "Ordhjælp: **zanim** (inden), **świadomie** (bevidst), **rozważam** (jeg overvejer), **za i przeciw** (for og imod)."
        }
    },
    {
        "id": "michal",
        "sourceDel": 1,
        "person": "Michał",
        "iconKey": "users",
        "introImage": "assets/bazyliszek_nutiden/zosia_intro.jpg",
        "titlePl": "Rodzeństwo i różne drogi",
        "titleDa": "Søskende med forskellige livsvalg",
        "transferWords": [
            "rozstaje się",
            "natomiast",
            "niezależny",
            "rodzinny"
        ],
        "storyIntroPl": "Michał i jego dwaj bracia wychowali się w tym samym rodzinnym domu, ale po studiach wybrali zupełnie inne kierunki. Najstarszy wyjechał do Pragi, średni przeniósł się na wschód kraju, natomiast Michał został blisko rodziców. Choć po każdym święcie rozstają się z lekkim żalem, wszyscy cenią sobie niezależny styl życia.",
        "storyIntroDa": "Michał og hans to brødre voksede op sammen, men valgte vidt forskellige byer og livsbaner — præcis som de tre brødre i sagnet. Læg mærke til ordene fra Del 1: **rodzinnym** (hjemlig / familie-), **natomiast** (derimod), **rozstają się** (skilles), **niezależny** (uafhængig).",
        "mirror": {
            "fairyQuote": "Czech skierował się na południe, Rus ruszył na wschód, **natomiast** Lech podążył na północ.",
            "everydayTemplate": "Jeden brat wyjechał na południe Europy, drugi pracuje zdalnie z zagranicy, natomiast Michał wybrał życie blisko ___.",
            "promptDa": "Skift sagnets landområder ud med det rette nutidsord for familiebaggrund og nære bånd:",
            "options": [
                "rodziny",
                "puszczy",
                "drużyny",
                "granicy"
            ],
            "correct": 0,
            "feedbackPl": "Świetnie! »Jeden brat wyjechał na południe Europy, drugi pracuje zdalnie z zagranicy, natomiast Michał wybrał życie blisko **rodziny**.«",
            "feedbackDa": "Rigtigt! **rodziny** (familien, genitiv efter *blisko*) passer i nutiden, mens kontrastordet **natomiast** (derimod) fungerer præcis som i sagnet."
        },
        "builder": {
            "instructionDa": "Byg en polsk sætning om Michał og hans brødres forskellige valg:",
            "meaningDa": "Brødrene vælger forskellige byer, hvorimod de altid bevarer et nært bånd.",
            "chunks": [
                {
                    "text": "Bracia",
                    "role": "sub",
                    "slotLabelDa": "1. Hvem"
                },
                {
                    "text": "wybierają różne miasta,",
                    "role": "vrb",
                    "slotLabelDa": "2. Første valg"
                },
                {
                    "text": "natomiast",
                    "role": "konj",
                    "slotLabelDa": "3. Kontrast"
                },
                {
                    "text": "zawsze utrzymują bliską więź.",
                    "role": "adv",
                    "slotLabelDa": "4. Modspil"
                }
            ],
            "shuffleOrder": [
                1,
                3,
                0,
                2
            ],
            "feedbackPl": "Brawo! »Bracia wybierają różne miasta, natomiast zawsze utrzymują bliską więź.«",
            "feedbackDa": "Flot! **natomiast** (hvorimod / derimod) sætter to forhold over for hinanden; **utrzymują bliską więź** (bevarer et nært bånd)."
        },
        "dialogs": [
            {
                "contextDa": "Samtale med en veninde på en café (1/5) — om forskellen mellem brødrene:",
                "questionDa": "Har du og dine brødre lignende planer for de kommende år?",
                "keyHintDa": "Michał fremhæver forskellen mellem brødrenes valg og sit eget → vælg kontrastbindeordet.",
                "lines": [
                    {
                        "speaker": "Znajoma",
                        "text": "»Czy ty i twoi bracia macie podobne plany na najbliższe lata?«"
                    },
                    {
                        "speaker": "Michał",
                        "text": "»Oni wolą duże metropolie, ___ ja najlepiej czuję się w mniejszym mieście.«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "options": [
                    "natomiast",
                    "zanim",
                    "dopiero gdy",
                    "wobec tego"
                ],
                "correct": 0,
                "feedbackPl": "Dobrze! »Oni wolą duże metropolie, **natomiast** ja najlepiej czuję się w mniejszym mieście.«",
                "feedbackDa": "Rigtigt! **natomiast** (derimod / hvorimod) markerer en skarp, neutral kontrast mellem to personer."
            },
            {
                "contextDa": "Samtale med en veninde på en café (2/5) — om at sige farvel efter højtiderne:",
                "questionDa": "Hvordan plejer jeres familiefester at slutte, når alle skal rejse hjem?",
                "keyHintDa": "Michał beskriver selve afskeden på banegården → vælg det refleksive udsagnsord for at skilles.",
                "lines": [
                    {
                        "speaker": "Znajoma",
                        "text": "»Jak zwykle kończą się wasze święta, kiedy każdy wraca do siebie?«"
                    },
                    {
                        "speaker": "Michał",
                        "text": "»Zawsze ___ na dworcu z obietnicą, że za miesiąc znów się zobaczymy.«"
                    }
                ],
                "promptDa": "Vælg det rigtige verbum:",
                "options": [
                    "rozstajemy się",
                    "osiedlamy się",
                    "rozważamy",
                    "pielęgnujemy"
                ],
                "correct": 0,
                "feedbackPl": "Świetnie! »Zawsze **rozstajemy się** na dworcu z obietnicą, że za miesiąc znów się zobaczymy.«",
                "feedbackDa": "Rigtigt! **rozstajemy się** (vi skilles / tager afsked) er 1. person flertal nutid af *rozstawać się*."
            },
            {
                "contextDa": "Samtale med en veninde på en café (3/5) — om selvstændighed i familien:",
                "questionDa": "Blander jeres forældre sig ikke i, hvor I bor?",
                "keyHintDa": "Michał beskriver, at alle tre søskende selv styrer deres liv → vælg tillægsordet for uafhængig.",
                "lines": [
                    {
                        "speaker": "Znajoma",
                        "text": "»Czy rodzice nie próbują wpływać na to, gdzie mieszkacie?«"
                    },
                    {
                        "speaker": "Michał",
                        "text": "»Nie, od dawna szanują to, że każdy z nas jest ___.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adjektiv:",
                "options": [
                    "niezależny",
                    "malowniczy",
                    "rozległy",
                    "wspólny"
                ],
                "correct": 0,
                "feedbackPl": "Tak! »Nie, od dawna szanują to, że każdy z nas jest **niezależny**.«",
                "feedbackDa": "Rigtigt! **niezależny** (uafhængig / selvstændig) beskriver retten til at vælge sin egen vej."
            },
            {
                "contextDa": "Samtale med en veninde på en café (4/5) — om hjemmet fra barndommen:",
                "questionDa": "Hvor mødes I oftest, når hele familien samles?",
                "keyHintDa": "Michał henviser til forældrenes hus → vælg tillægsordet for familie- / hjemlig.",
                "lines": [
                    {
                        "speaker": "Znajoma",
                        "text": "»Gdzie spotykacie się najczęściej, kiedy zjeżdża się cała rodzina?«"
                    },
                    {
                        "speaker": "Michał",
                        "text": "»Najchętniej w naszym ___ domu, bo tam wszyscy mamy swoje wspomnienia.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adjektiv:",
                "options": [
                    "rodzinnym",
                    "życzliwym",
                    "malowniczym",
                    "niezależnym"
                ],
                "correct": 0,
                "feedbackPl": "Dobrze! »Najchętniej w naszym **rodzinnym** domu, bo tam wszyscy mamy swoje wspomnienia.«",
                "feedbackDa": "Rigtigt! **rodzinnym** (familie- / barndoms-, lokativ hankøn efter *w*) danner det faste udtryk *dom rodzinny*."
            },
            {
                "contextDa": "Samtale med en veninde på en café (5/5) — om at holde traditionen i live:",
                "questionDa": "Er det svært at bevare et tæt forhold på trods af afstanden?",
                "keyHintDa": "Michał siger, at de aktivt passer på relationen → vælg udsagnsordet for at pleje / værne om.",
                "lines": [
                    {
                        "speaker": "Znajoma",
                        "text": "»Trudno utrzymać bliski kontakt mimo tylu kilometrów?«"
                    },
                    {
                        "speaker": "Michał",
                        "text": "»Wymaga to wysiłku, ale świadomie ___ naszą relację co tydzień.«"
                    }
                ],
                "promptDa": "Vælg det rigtige verbum:",
                "options": [
                    "pielęgnujemy",
                    "wyruszamy",
                    "dostrzegamy",
                    "rozstajemy się"
                ],
                "correct": 0,
                "feedbackPl": "Brawo! »Wymaga to wysiłku, ale świadomie **pielęgnujemy** naszą relację co tydzień.«",
                "feedbackDa": "Rigtigt! **pielęgnujemy** (vi plejer / værner om) bruges på B2–C1-niveau om både relationer, traditioner og sprog."
            }
        ],
        "personal": {
            "promptDa": "Byg din egen polske sætning med en kontrast mellem to livsvalg:",
            "prefix": "Moi bliscy cenią sobie ",
            "middle": ", natomiast ja wolę ",
            "suffix": ".",
            "slot1Suggestions": [
                "życie w dużym mieście",
                "częste podróże służbowe",
                "spokojną rutynę"
            ],
            "slot2Suggestions": [
                "bliskość natury",
                "niezależny tryb pracy",
                "nowe wyzwania za granicą"
            ],
            "slot1Da": [
                "livet i en storby",
                "hyppige forretningsrejser",
                "en rolig rutine"
            ],
            "slot2Da": [
                "nærhed til naturen",
                "en uafhængig arbejdsform",
                "nye udfordringer i udlandet"
            ],
            "comboPrefixDa": "Mine nærmeste sætter pris på ",
            "comboMiddleDa": ", hvorimod jeg foretrækker ",
            "helpDa": "Ordhjælp: **natomiast** (hvorimod / derimod), **bliskość natury** (nærhed til naturen), **niezależny** (uafhængig)."
        }
    },
    {
        "id": "natalia",
        "sourceDel": 2,
        "person": "Natalia",
        "iconKey": "home",
        "introImage": "assets/bazyliszek_nutiden/piotr_intro.jpg",
        "titlePl": "Szukanie mieszkania",
        "titleDa": "Boligjagt og at finde sit hjem",
        "transferWords": [
            "osiedla się",
            "rozległy",
            "dostrzega",
            "dopiero gdy"
        ],
        "storyIntroPl": "Natalia od pół roku szuka mieszkania, w którym mogłaby osiedlić się na dłużej. Dopiero gdy obejrzała jasne mieszkanie na obrzeżach miasta z rozległym widokiem na park, poczuła, że to właściwe miejsce. Od razu dostrzegła w nim potencjał, choć wnętrze wymaga jeszcze niewielkiego remontu.",
        "storyIntroDa": "Natalia leder efter en bolig at slå sig ned i og finder et lyst hjem med vid udsigt over parken. Læg mærke til ordene fra Del 2: **osiedlić się** (slå sig ned), **dopiero gdy** (først da), **rozległym** (vidstrakt), **dostrzegła** (bemærkede).",
        "mirror": {
            "fairyQuote": "Lech postanowił **osiedlić się** na wzgórzu otoczonym przez **rozległą** dolinę.",
            "everydayTemplate": "Natalia postanowiła osiedlić się w dzielnicy z rozległym ___ obok bloku.",
            "promptDa": "Skift sagnets dal ud med det rette nutidsord for et grønt byområde:",
            "options": [
                "parkiem",
                "dębem",
                "gniazdem",
                "szlakiem"
            ],
            "correct": 0,
            "feedbackPl": "Świetnie! »Natalia postanowiła osiedlić się w dzielnicy z rozległym **parkiem** obok bloku.«",
            "feedbackDa": "Rigtigt! **parkiem** (park, instrumentalis efter *z*) flytter sagnets landskab ind i byen, mens **osiedlić się** (slå sig ned) og **rozległy** (vidstrakt) genbruges direkte."
        },
        "builder": {
            "instructionDa": "Byg en polsk sætning om øjeblikket, hvor Natalia finder den rette bolig:",
            "meaningDa": "Først da Natalia så den vidstrakte udsigt, bemærkede hun stedets potentiale.",
            "chunks": [
                {
                    "text": "Dopiero gdy",
                    "role": "konj",
                    "slotLabelDa": "1. Vendepunkt"
                },
                {
                    "text": "Natalia zobaczyła rozległy widok,",
                    "role": "sub",
                    "slotLabelDa": "2. Indtryk"
                },
                {
                    "text": "dostrzegła",
                    "role": "vrb",
                    "slotLabelDa": "3. Erkendelse"
                },
                {
                    "text": "prawdziwy potencjał tego miejsca.",
                    "role": "adv",
                    "slotLabelDa": "4. Genstand"
                }
            ],
            "shuffleOrder": [
                2,
                0,
                3,
                1
            ],
            "feedbackPl": "Brawo! »Dopiero gdy Natalia zobaczyła rozległy widok, dostrzegła prawdziwy potencjał tego miejsca.«",
            "feedbackDa": "Flot! **dopiero gdy** (først da), **rozległy widok** (vidstrakt udsigt), **dostrzegła** (bemærkede / fik øje på)."
        },
        "dialogs": [
            {
                "contextDa": "Samtale med en ejendomsmægler (1/5) — om hvad hun leder efter:",
                "questionDa": "Søger du en lejlighed til et par år, eller noget mere permanent?",
                "keyHintDa": "Natalia vil slå sig ned et fast sted → vælg det refleksive udsagnsord i infinitiv.",
                "lines": [
                    {
                        "speaker": "Pośrednik",
                        "text": "»Szuka pani mieszkania na kilka lat czy czegoś na stałe?«"
                    },
                    {
                        "speaker": "Natalia",
                        "text": "»Chcę wreszcie ___ w spokojnej okolicy i nie przeprowadzać się co sezon.«"
                    }
                ],
                "promptDa": "Vælg det rigtige verbum:",
                "options": [
                    "osiedlić się",
                    "rozstać się",
                    "wyruszyć",
                    "rozważyć"
                ],
                "correct": 0,
                "feedbackPl": "Dobrze! »Chcę wreszcie **osiedlić się** w spokojnej okolicy i nie przeprowadzać się co sezon.«",
                "feedbackDa": "Rigtigt! **osiedlić się** (slå sig ned) udtrykker ønsket om en varig base."
            },
            {
                "contextDa": "Samtale med en ejendomsmægler (2/5) — om udsigten fra altanen:",
                "questionDa": "Hvad tænker du om selve beliggenheden og udsigten fra fjerde sal?",
                "keyHintDa": "Natalia beskriver et stort, åbent udsyn over grønne arealer → vælg tillægsordet for vidstrakt.",
                "lines": [
                    {
                        "speaker": "Pośrednik",
                        "text": "»Co pani sądzi o samej lokalizacji i widoku z czwartego piętra?«"
                    },
                    {
                        "speaker": "Natalia",
                        "text": "»Ten ___ teren zielony za oknem robi ogromne wrażenie.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adjektiv:",
                "options": [
                    "rozległy",
                    "życzliwy",
                    "niezależny",
                    "rodzinny"
                ],
                "correct": 0,
                "feedbackPl": "Tak! »Ten **rozległy** teren zielony za oknem robi ogromne wrażenie.«",
                "feedbackDa": "Rigtigt! **rozległy** (vidstrakt / udstrakt) passer både til landskaber, parker og grønne områder."
            },
            {
                "contextDa": "Samtale med en ejendomsmægler (3/5) — om lejlighedens stand:",
                "questionDa": "Skræmmer de gamle gulve og den lille renovering dig ikke?",
                "keyHintDa": "Natalia peger på, at hun ser muligheder trods fejlene → vælg udsagnsordet for at få øje på / bemærke.",
                "lines": [
                    {
                        "speaker": "Pośrednik",
                        "text": "»Nie zniechęcają pani stare podłogi i drobny remont?«"
                    },
                    {
                        "speaker": "Natalia",
                        "text": "»Wręcz przeciwnie — od razu ___ tutaj świetny układ pomieszczeń.«"
                    }
                ],
                "promptDa": "Vælg det rigtige verbum:",
                "options": [
                    "dostrzegam",
                    "wyruszam",
                    "pielęgnuję",
                    "rozstaję się"
                ],
                "correct": 0,
                "feedbackPl": "Świetnie! »Wręcz przeciwnie — od razu **dostrzegam** tutaj świetny układ pomieszczeń.«",
                "feedbackDa": "Rigtigt! **dostrzegam** (jeg bemærker / ser tydeligt) fremhæver et skarpt blik for detaljer."
            },
            {
                "contextDa": "Samtale med en ejendomsmægler (4/5) — om hvornår hun blev overbevist:",
                "questionDa": "Var du sikker på kvarteret allerede inden fremvisningen?",
                "keyHintDa": "Natalia forklarer, at overbevisningen først kom på et bestemt tidspunkt → vælg tidsudtrykket.",
                "lines": [
                    {
                        "speaker": "Pośrednik",
                        "text": "»Czy była pani przekonana do tej dzielnicy jeszcze przed obejrzeniem mieszkania?«"
                    },
                    {
                        "speaker": "Natalia",
                        "text": "»Nie, przekonałam się, ___ przeszłam się spacerem wzdłuż parku.«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "options": [
                    "dopiero gdy",
                    "wobec tego",
                    "natomiast",
                    "zanim"
                ],
                "correct": 0,
                "feedbackPl": "Dobrze! »Nie, przekonałam się, **dopiero gdy** przeszłam się spacerem wzdłuż parku.«",
                "feedbackDa": "Rigtigt! **dopiero gdy** (først da) markerer præcis det vendepunkt, hvor tvivlen forsvandt."
            },
            {
                "contextDa": "Samtale med en ejendomsmægler (5/5) — om at komme tilbage med en arkitekt:",
                "questionDa": "Vil du gerne se lejligheden én gang til, før du afgiver et bud?",
                "keyHintDa": "Natalia vil gentage besøget i næste uge → vælg biordet for 'på ny / igen'.",
                "lines": [
                    {
                        "speaker": "Pośrednik",
                        "text": "»Czy chciałaby pani obejrzeć mieszkanie jeszcze raz przed złożeniem oferty?«"
                    },
                    {
                        "speaker": "Natalia",
                        "text": "»Tak, chętnie przyjdę tu ___ we wtorek razem z architektem wnętrz.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adverbium:",
                "options": [
                    "ponownie",
                    "stopniowo",
                    "swobodnie",
                    "świadomie"
                ],
                "correct": 0,
                "feedbackPl": "Brawo! »Tak, chętnie przyjdę tu **ponownie** we wtorek razem z architektem wnętrz.«",
                "feedbackDa": "Rigtigt! **ponownie** (på ny / igen) er det elegante B2–C1-alternativ til *znowu* i formelle samtaler."
            }
        ],
        "personal": {
            "promptDa": "Byg din egen polske sætning om et sted, der gjorde indtryk på dig:",
            "prefix": "Dopiero gdy ",
            "middle": ", dostrzegłem / dostrzegłam ",
            "suffix": ".",
            "slot1Suggestions": [
                "zobaczyłem / zobaczyłam okolicę o poranku",
                "spędziłem / spędziłam tam kilka dni",
                "porozmawiałem / porozmawiałam z sąsiadami"
            ],
            "slot2Suggestions": [
                "jak spokojne jest to miejsce",
                "ogromny potencjał tego mieszkania",
                "wyjątkowy klimat tej dzielnicy"
            ],
            "slot1Da": [
                "jeg så kvarteret om morgenen",
                "jeg tilbragte et par dage der",
                "jeg talte med naboerne"
            ],
            "slot2Da": [
                "hvor roligt stedet er",
                "lejlighedens enorme potentiale",
                "kvarterets særlige atmosfære"
            ],
            "comboPrefixDa": "Først da ",
            "comboMiddleDa": ", bemærkede jeg ",
            "helpDa": "Ordhjælp: **dopiero gdy** (først da), **dostrzegłem / dostrzegłam** (jeg bemærkede), **potencjał** (potentiale)."
        }
    },
    {
        "id": "lukasz",
        "sourceDel": 2,
        "person": "Łukasz",
        "iconKey": "sun",
        "introImage": "assets/bazyliszek_nutiden/maja_intro.jpg",
        "titlePl": "Wycieczka nad jezioro",
        "titleDa": "Weekendtur i naturen ved solnedgang",
        "transferWords": [
            "dostrzega",
            "malowniczy",
            "wyraźnie",
            "rozległy"
        ],
        "storyIntroPl": "Łukasz spędza weekend nad malowniczym jeziorem na Pojezierzu Wielkopolskim, z dala od miejskiego zgiełku. O zachodzie słońca dostrzega nad starymi dębami bielika krążącego na tle czerwonego nieba. W tej ciszy wyraźnie czuje, jak odzyskuje spokój i dystans do codziennego pośpiechu.",
        "storyIntroDa": "Łukasz holder weekend ved en malerisk sø og får ved solnedgang øje på en havørn over gamle egetræer — et direkte ekko af Lechs syn. Læg mærke til ordene fra Del 2: **malowniczym** (malerisk), **dostrzega** (får øje på), **wyraźnie** (tydeligt).",
        "mirror": {
            "fairyQuote": "Na tle czerwonego nieba Lech **dostrzegł** białego orła siedzącego na szczycie starego dębu.",
            "everydayTemplate": "O zachodzie słońca Łukasz dostrzegł nad jeziorem dzikiego ptaka i zrobił mu wyjątkowe ___.",
            "promptDa": "Skift sagnets våbenskjold ud med det rette nutidsord for at fastholde øjeblikket:",
            "options": [
                "zdjęcie",
                "godło",
                "berło",
                "plemię"
            ],
            "correct": 0,
            "feedbackPl": "Świetnie! »O zachodzie słońca Łukasz dostrzegł nad jeziorem dzikiego ptaka i zrobił mu wyjątkowe **zdjęcie**.«",
            "feedbackDa": "Rigtigt! **zdjęcie** (foto) er nutidens måde at bevare øjeblikket på, mens **dostrzegł** (fik øje på) er direkte fra sagnet."
        },
        "builder": {
            "instructionDa": "Byg en polsk sætning om Łukasz' naturoplevelse ved søen:",
            "meaningDa": "Ved solnedgang får Łukasz tydeligt øje på fuglens silhuet over den maleriske sø.",
            "chunks": [
                {
                    "text": "O zachodzie słońca",
                    "role": "adv",
                    "slotLabelDa": "1. Tidspunkt"
                },
                {
                    "text": "Łukasz",
                    "role": "sub",
                    "slotLabelDa": "2. Hvem"
                },
                {
                    "text": "wyraźnie dostrzega",
                    "role": "vrb",
                    "slotLabelDa": "3. Sanseindtryk"
                },
                {
                    "text": "sylwetkę ptaka nad malowniczym jeziorem.",
                    "role": "konj",
                    "slotLabelDa": "4. Motiv & sted"
                }
            ],
            "shuffleOrder": [
                2,
                3,
                0,
                1
            ],
            "feedbackPl": "Brawo! »O zachodzie słońca Łukasz wyraźnie dostrzega sylwetkę ptaka nad malowniczym jeziorem.«",
            "feedbackDa": "Flot! **wyraźnie** (tydeligt), **dostrzega** (får øje på), **malowniczym jeziorem** (malerisk sø, instrumentalis efter *nad*)."
        },
        "dialogs": [
            {
                "contextDa": "Samtale ved bådebroen med kæresten (1/5) — om stedet:",
                "questionDa": "Var det turen værd at køre så langt uden for byen?",
                "keyHintDa": "Łukasz beskriver landskabets skønhed som på et maleri → vælg tillægsordet for malerisk.",
                "lines": [
                    {
                        "speaker": "Partnerka",
                        "text": "»Warto było jechać aż tak daleko za miasto?«"
                    },
                    {
                        "speaker": "Łukasz",
                        "text": "»Zdecydowanie — dawno nie widziałem tak ___ krajobrazu.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adjektiv:",
                "options": [
                    "malowniczego",
                    "życzliwego",
                    "niezależnego",
                    "wspólnego"
                ],
                "correct": 0,
                "feedbackPl": "Dobrze! »Zdecydowanie — dawno nie widziałem tak **malowniczego** krajobrazu.«",
                "feedbackDa": "Rigtigt! **malowniczego** (malerisk, genitiv hankøn efter nægtelsen *nie widziałem*)."
            },
            {
                "contextDa": "Samtale ved bådebroen med kæresten (2/5) — om fuglen over trætoppene:",
                "questionDa": "Hvad peger du på over egetræerne på den anden bred?",
                "keyHintDa": "Łukasz peger på noget, han lige har fået øje på → vælg udsagnsordet for at bemærke / se.",
                "lines": [
                    {
                        "speaker": "Partnerka",
                        "text": "»Na co pokazujesz nad dębami po drugiej stronie brzegu?«"
                    },
                    {
                        "speaker": "Łukasz",
                        "text": "»Spójrz w górę — czy ___ tego wielkiego ptaka na tle chmur?«"
                    }
                ],
                "promptDa": "Vælg det rigtige verbum:",
                "options": [
                    "dostrzegasz",
                    "rozważasz",
                    "pielęgnujesz",
                    "wyruszasz"
                ],
                "correct": 0,
                "feedbackPl": "Świetnie! »Spójrz w górę — czy **dostrzegasz** tego wielkiego ptaka na tle chmur?«",
                "feedbackDa": "Rigtigt! **dostrzegasz** (ser du / får du øje på) er 2. person ental nutid af *dostrzegać*."
            },
            {
                "contextDa": "Samtale ved bådebroen med kæresten (3/5) — om sigtbarheden i aftenlyset:",
                "questionDa": "Kan man virkelig se den så skarpt uden kikkert?",
                "keyHintDa": "Łukasz bekræfter, at konturerne står skarpt mod himlen → vælg biordet for tydeligt.",
                "lines": [
                    {
                        "speaker": "Partnerka",
                        "text": "»Naprawdę widać go aż tak dobrze bez lornetki?«"
                    },
                    {
                        "speaker": "Łukasz",
                        "text": "»Tak, przy zachodzącym słońcu ___ widać rozpiętość jego skrzydeł.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adverbium:",
                "options": [
                    "wyraźnie",
                    "stopniowo",
                    "ponownie",
                    "wspólnie"
                ],
                "correct": 0,
                "feedbackPl": "Tak! »Tak, przy zachodzącym słońcu **wyraźnie** widać rozpiętość jego skrzydeł.«",
                "feedbackDa": "Rigtigt! **wyraźnie** (tydeligt) beskriver skarpheden i synsindtrykket (*rozpiętość skrzydeł* = vingefang)."
            },
            {
                "contextDa": "Samtale ved bådebroen med kæresten (4/5) — om vandreturen næste morgen:",
                "questionDa": "Hvor lang er den sti, der går rundt om reservatet?",
                "keyHintDa": "Łukasz beskriver et stort, udstrakt naturområde → vælg tillægsordet for vidstrakt.",
                "lines": [
                    {
                        "speaker": "Partnerka",
                        "text": "»Jak długa jest ta ścieżka wokół rezerwatu?«"
                    },
                    {
                        "speaker": "Łukasz",
                        "text": "»Cały rezerwat jest bardzo ___, więc przejście zajmie nam około trzech godzin.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adjektiv:",
                "options": [
                    "rozległy",
                    "rodzinny",
                    "życzliwy",
                    "niezależny"
                ],
                "correct": 0,
                "feedbackPl": "Dobrze! »Cały rezerwat jest bardzo **rozległy**, więc przejście zajmie nam około trzech godzin.«",
                "feedbackDa": "Rigtigt! **rozległy** (vidstrakt / stort i udstrækning) beskriver naturreservatets areal."
            },
            {
                "contextDa": "Samtale ved bådebroen med kæresten (5/5) — om at koble helt af:",
                "questionDa": "Føler du endelig, at du har sluppet ugens arbejde?",
                "keyHintDa": "Łukasz forklarer, at roen først indfandt sig, da de kom væk fra byen → vælg tidsudtrykket for vendepunktet.",
                "lines": [
                    {
                        "speaker": "Partnerka",
                        "text": "»Czujesz wreszcie, że odpocząłeś od pracy w tym tygodniu?«"
                    },
                    {
                        "speaker": "Łukasz",
                        "text": "»Tak — ___ wyłączyliśmy telefony, naprawdę poczułem spokój.«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "options": [
                    "dopiero gdy",
                    "mimo że",
                    "natomiast",
                    "zanim"
                ],
                "correct": 0,
                "feedbackPl": "Brawo! »Tak — **dopiero gdy** wyłączyliśmy telefony, naprawdę poczułem spokój.«",
                "feedbackDa": "Rigtigt! **dopiero gdy** (først da) fremhæver, at roen først kom efter, at telefonerne blev slukket."
            }
        ],
        "personal": {
            "promptDa": "Byg din egen polske sætning om et roligt øjeblik i naturen:",
            "prefix": "W malowniczym miejscu wyraźnie ",
            "middle": ", mimo że ",
            "suffix": ".",
            "slot1Suggestions": [
                "dostrzegam detale przyrody",
                "odzyskuję wewnętrzny spokój",
                "czuję dystans do codziennych spraw"
            ],
            "slot2Suggestions": [
                "w tygodniu brakuje mi czasu",
                "na co dzień mieszkam w dużym mieście",
                "pogoda bywa zmienna"
            ],
            "slot1Da": [
                "bemærker jeg naturens detaljer",
                "genvinder jeg indre ro",
                "mærker jeg afstand til hverdagens gøremål"
            ],
            "slot2Da": [
                "jeg mangler tid i løbet af ugen",
                "jeg til daglig bor i en storby",
                "vejret kan være skiftende"
            ],
            "comboPrefixDa": "På et malerisk sted ",
            "comboMiddleDa": " tydeligt, selvom ",
            "helpDa": "Ordhjælp: **malowniczy** (malerisk), **wyraźnie** (tydeligt), **odzyskuję spokój** (jeg genvinder ro)."
        }
    },
    {
        "id": "magda",
        "sourceDel": 2,
        "person": "Magda",
        "iconKey": "shield",
        "introImage": "assets/bazyliszek_nutiden/kamil_intro.jpg",
        "titlePl": "Pierwszy dzień w nowym zespole",
        "titleDa": "At finde sin plads på en ny arbejdsplads",
        "transferWords": [
            "życzliwy",
            "swobodnie",
            "dopiero gdy",
            "stopniowo"
        ],
        "storyIntroPl": "Magda zaczyna dziś pracę w nowym dziale analiz i na początku czuje naturalną tremę. Dopiero gdy poznaje życzliwy zespół przy porannej kawie, napięcie wyraźnie opada. Stopniowo wdraża się w zadania i już po południu rozmawia z kolegami zupełnie swobodnie.",
        "storyIntroDa": "Magda har første dag i et nyt team og mærker, hvordan en venlig modtagelse får hende til at falde til. Læg mærke til ordene fra Del 2: **dopiero gdy** (først da), **życzliwy** (venlig / imødekommende), **stopniowo** (gradvist), **swobodnie** (frit / ubesværet).",
        "mirror": {
            "fairyQuote": "Na nowej ziemi Lech zbudował bezpieczną **osadę**, w której ludzie czuli się jak u siebie.",
            "everydayTemplate": "W nowym biurze Magda szybko poczuła się częścią zgranego ___.",
            "promptDa": "Skift sagnets bosættelse (**osada**) ud med det rette nutidsord for et arbejdsfællesskab:",
            "options": [
                "zespołu",
                "grodu",
                "gniazda",
                "wzgórza"
            ],
            "correct": 0,
            "feedbackPl": "Świetnie! »W nowym biurze Magda szybko poczuła się częścią zgranego **zespołu**.«",
            "feedbackDa": "Rigtigt! **zespołu** (teamet, genitiv efter *częścią*) erstatter sagnets **osada** (bosættelse) i moderne arbejdsliv."
        },
        "builder": {
            "instructionDa": "Byg en polsk sætning om Magdas første dag i det nye team:",
            "meaningDa": "Først da Magda mødte det imødekommende team, begyndte hun at tale helt frit.",
            "chunks": [
                {
                    "text": "Dopiero gdy",
                    "role": "konj",
                    "slotLabelDa": "1. Vendepunkt"
                },
                {
                    "text": "Magda poznała życzliwy zespół,",
                    "role": "sub",
                    "slotLabelDa": "2. Møde"
                },
                {
                    "text": "zaczęła rozmawiać",
                    "role": "vrb",
                    "slotLabelDa": "3. Reaktion"
                },
                {
                    "text": "zupełnie swobodnie.",
                    "role": "adv",
                    "slotLabelDa": "4. Måde"
                }
            ],
            "shuffleOrder": [
                3,
                1,
                2,
                0
            ],
            "feedbackPl": "Brawo! »Dopiero gdy Magda poznała życzliwy zespół, zaczęła rozmawiać zupełnie swobodnie.«",
            "feedbackDa": "Flot! **dopiero gdy** (først da), **życzliwy zespół** (imødekommende team), **swobodnie** (frit / ubesværet)."
        },
        "dialogs": [
            {
                "contextDa": "Frokostsamtale med en ny kollega (1/5) — om det første indtryk:",
                "questionDa": "Hvordan var dine første timer her på kontoret?",
                "keyHintDa": "Magda beskriver stemningen og kollegernes varme modtagelse → vælg tillægsordet for venlig / imødekommende.",
                "lines": [
                    {
                        "speaker": "Kamil",
                        "text": "»Jak minęły ci pierwsze godziny w naszym biurze?«"
                    },
                    {
                        "speaker": "Magda",
                        "text": "»Bardzo dobrze — wszyscy są tu naprawdę ___ i chętnie pomagają.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adjektiv:",
                "options": [
                    "życzliwi",
                    "rozlegli",
                    "malowniczy",
                    "rodzinni"
                ],
                "correct": 0,
                "feedbackPl": "Dobrze! »Bardzo dobrze — wszyscy są tu naprawdę **życzliwi** i chętnie pomagają.«",
                "feedbackDa": "Rigtigt! **życzliwi** (venlige / imødekommende) er den maskulin-personlige flertalsform til *wszyscy*."
            },
            {
                "contextDa": "Frokostsamtale med en ny kollega (2/5) — om hvornår nervøsiteten slap:",
                "questionDa": "Var du spændt inden morgendagens introduktionsmøde?",
                "keyHintDa": "Magda angiver det præcise øjeblik, hvor hun faldt til ro → vælg tidsudtrykket for 'først da'.",
                "lines": [
                    {
                        "speaker": "Kamil",
                        "text": "»Stresowałaś się przed porannym spotkaniem wprowadzającym?«"
                    },
                    {
                        "speaker": "Magda",
                        "text": "»Trochę tak, ale ___ usiedliśmy razem do kawy, stres od razu minął.«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "options": [
                    "dopiero gdy",
                    "wobec tego",
                    "natomiast",
                    "zanim"
                ],
                "correct": 0,
                "feedbackPl": "Świetnie! »Trochę tak, ale **dopiero gdy** usiedliśmy razem do kawy, stres od razu minął.«",
                "feedbackDa": "Rigtigt! **dopiero gdy** (først da) fremhæver, at kaffepausen med kollegerne gjorde hele forskellen."
            },
            {
                "contextDa": "Frokostsamtale med en ny kollega (3/5) — om at stille spørgsmål på møder:",
                "questionDa": "Du skal endelig bare spørge, hvis noget i systemet virker uklart.",
                "keyHintDa": "Magda fortæller, at hun allerede føler sig tryg nok til at tale åbent → vælg biordet for frit / ubesværet.",
                "lines": [
                    {
                        "speaker": "Kamil",
                        "text": "»Śmiało pytaj, jeśli cokolwiek w systemie wyda ci się niejasne.«"
                    },
                    {
                        "speaker": "Magda",
                        "text": "»Dzięki — dzięki takiej atmosferze czuję się tu na tyle ___, że nie boję się pytać.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adverbium:",
                "options": [
                    "swobodnie",
                    "ponownie",
                    "wyraźnie",
                    "wspólnie"
                ],
                "correct": 0,
                "feedbackPl": "Tak! »Dzięki — dzięki takiej atmosferze czuję się tu na tyle **swobodnie**, że nie boję się pytać.«",
                "feedbackDa": "Rigtigt! **swobodnie** (frit / afslappet / ubesværet) beskriver tryghed i dialogen på arbejdspladsen."
            },
            {
                "contextDa": "Frokostsamtale med en ny kollega (4/5) — om oplæringsplanen:",
                "questionDa": "Skal du overtage alle rapporter allerede i denne uge?",
                "keyHintDa": "Magda forklarer, at ansvaret øges trin for trin → vælg biordet for gradvist.",
                "lines": [
                    {
                        "speaker": "Kamil",
                        "text": "»Czy przejmujesz wszystkie raporty już w tym tygodniu?«"
                    },
                    {
                        "speaker": "Magda",
                        "text": "»Nie, kierowniczka zaplanowała wdrożenie tak, żebym ___ przejmowała kolejne zadania.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adverbium:",
                "options": [
                    "stopniowo",
                    "świadomie",
                    "ponownie",
                    "wyraźnie"
                ],
                "correct": 0,
                "feedbackPl": "Dobrze! »Nie, kierowniczka zaplanowała wdrożenie tak, żebym **stopniowo** przejmowała kolejne zadania.«",
                "feedbackDa": "Rigtigt! **stopniowo** (gradvist) viser en struktureret onboarding (*wdrożenie*)."
            },
            {
                "contextDa": "Frokostsamtale med en ny kollega (5/5) — om at samarbejde om et første projekt:",
                "questionDa": "Har du lyst til, at vi kigger på den nye kundecase i eftermiddag?",
                "keyHintDa": "Magda glæder sig til at løse opgaven sammen → vælg biordet for 'i fællesskab'.",
                "lines": [
                    {
                        "speaker": "Kamil",
                        "text": "»Masz ochotę zajrzeć po południu do nowego projektu dla klienta?«"
                    },
                    {
                        "speaker": "Magda",
                        "text": "»Chętnie — dobrze będzie przeanalizować pierwsze dane ___.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adverbium:",
                "options": [
                    "wspólnie",
                    "swobodnie",
                    "świadomie",
                    "stopniowo"
                ],
                "correct": 0,
                "feedbackPl": "Brawo! »Chętnie — dobrze będzie przeanalizować pierwsze dane **wspólnie**.«",
                "feedbackDa": "Rigtigt! **wspólnie** (i fællesskab) understreger samarbejdet i det nye team."
            }
        ],
        "personal": {
            "promptDa": "Byg din egen polske sætning om at falde til i nye omgivelser:",
            "prefix": "W nowym środowisku czuję się swobodnie, dopiero gdy ",
            "middle": ", a inni okazują ",
            "suffix": ".",
            "slot1Suggestions": [
                "poznam rytm pracy zespołu",
                "porozmawiam z ludźmi bez pośpiechu",
                "zrozumiem zasady działania firmy"
            ],
            "slot2Suggestions": [
                "życzliwe podejście",
                "otwartość i cierpliwość",
                "gotowość do współpracy"
            ],
            "slot1Da": [
                "jeg lærer teamets arbejdsrytme at kende",
                "jeg taler med folk uden hastværk",
                "jeg forstår firmaets måde at arbejde på"
            ],
            "slot2Da": [
                "en imødekommende holdning",
                "åbenhed og tålmodighed",
                "vilje til samarbejde"
            ],
            "comboPrefixDa": "I nye omgivelser føler jeg mig først helt fri, når ",
            "comboMiddleDa": ", og andre viser ",
            "helpDa": "Ordhjælp: **swobodnie** (frit / afslappet), **dopiero gdy** (først når), **życzliwe podejście** (imødekommende holdning)."
        }
    },
    {
        "id": "jakub",
        "sourceDel": 3,
        "person": "Jakub",
        "iconKey": "heart",
        "introImage": "assets/bazyliszek_nutiden/ania_intro.jpg",
        "titlePl": "Wspólny projekt sąsiedzki",
        "titleDa": "Lokalforening og fællesskab i gården",
        "transferWords": [
            "wspólny",
            "wspólnie",
            "wobec tego",
            "życzliwy"
        ],
        "storyIntroPl": "Jakub zaproponował mieszkańcom swojej kamienicy wspólny projekt zazielenienia zaniedbanego podwórka. Na zebraniu sąsiedzi okazali się zaskakująco życzliwi i od razu zgłosili konkretne pomysły. Wobec tego w sobotę wspólnie sadzą drzewa, malują ławki i tworzą miejsce spotkań dla całego osiedla.",
        "storyIntroDa": "Jakub samler beboerne i ejendommen om et fælles gårdprojekt, hvor naboerne samarbejder om at skabe et grønt mødested. Læg mærke til ordene fra Del 3: **wspólny** (fælles), **życzliwi** (venlige / imødekommende), **wobec tego** (derfor), **wspólnie** (i fællesskab).",
        "mirror": {
            "fairyQuote": "Ludzie pod przewodnictwem Lecha **wspólnie** wznieśli gród, który stał się ich bezpiecznym domem.",
            "everydayTemplate": "Sąsiedzi z kamienicy Jakuba wspólnie odnowili zaniedbane ___.",
            "promptDa": "Skift sagnets borg (**gród**) ud med det rette nutidsord for ejendommens fælles uderum:",
            "options": [
                "podwórko",
                "gniazdo",
                "plemię",
                "wzgórze"
            ],
            "correct": 0,
            "feedbackPl": "Świetnie! »Sąsiedzi z kamienicy Jakuba wspólnie odnowili zaniedbane **podwórko**.«",
            "feedbackDa": "Rigtigt! **podwórko** (gård / baggård) er nutidens fælles rum, hvor man bygger sammen med **wspólnie** (i fællesskab)."
        },
        "builder": {
            "instructionDa": "Byg en polsk sætning om naboprojektet i Jakubs gård:",
            "meaningDa": "Naboerne støttede ideen, og derfor skaber de i fællesskab en fælles have i gården.",
            "chunks": [
                {
                    "text": "Sąsiedzi poparli ten pomysł,",
                    "role": "sub",
                    "slotLabelDa": "1. Baggrund"
                },
                {
                    "text": "wobec tego",
                    "role": "konj",
                    "slotLabelDa": "2. Følge"
                },
                {
                    "text": "wspólnie",
                    "role": "adv",
                    "slotLabelDa": "3. Samarbejde"
                },
                {
                    "text": "tworzą wspólny ogród na podwórku.",
                    "role": "vrb",
                    "slotLabelDa": "4. Resultat"
                }
            ],
            "shuffleOrder": [
                2,
                0,
                3,
                1
            ],
            "feedbackPl": "Brawo! »Sąsiedzi poparli ten pomysł, wobec tego wspólnie tworzą wspólny ogród na podwórku.«",
            "feedbackDa": "Flot! **wobec tego** (derfor / som følge heraf), **wspólnie** (i fællesskab), **wspólny ogród** (fælles have)."
        },
        "dialogs": [
            {
                "contextDa": "Beboermøde i gården (1/5) — om formålet med initiativet:",
                "questionDa": "Hvad er egentlig hovedtanken bag dit forslag til gården?",
                "keyHintDa": "Jakub understreger, at pladsen skal tilhøre og gavne alle → vælg tillægsordet for fælles.",
                "lines": [
                    {
                        "speaker": "Sąsiadka",
                        "text": "»Jaka jest właściwie główna idea pana propozycji dla podwórka?«"
                    },
                    {
                        "speaker": "Jakub",
                        "text": "»Chcemy stworzyć ___ przestrzeń, z której skorzystają i dzieci, i seniorzy.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adjektiv:",
                "options": [
                    "wspólną",
                    "niezależną",
                    "rozległą",
                    "rodzinną"
                ],
                "correct": 0,
                "feedbackPl": "Dobrze! »Chcemy stworzyć **wspólną** przestrzeń, z której skorzystają i dzieci, i seniorzy.«",
                "feedbackDa": "Rigtigt! **wspólną** (fælles, akkusativ hunkøn) passer til *przestrzeń* (rum / plads)."
            },
            {
                "contextDa": "Beboermøde i gården (2/5) — om hvordan arbejdet skal organiseres:",
                "questionDa": "Skal vi hyre et dyrt firma til at ordne det hele, eller gør vi det selv?",
                "keyHintDa": "Jakub foreslår, at beboerne løfter opgaven sammen → vælg biordet for 'i fællesskab'.",
                "lines": [
                    {
                        "speaker": "Sąsiadka",
                        "text": "»Zatrudnimy drogą firmę do wszystkich prac czy zrobimy to sami?«"
                    },
                    {
                        "speaker": "Jakub",
                        "text": "»Większość prac możemy wykonać ___ w jeden weekend, jeśli podzielimy zadania.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adverbium:",
                "options": [
                    "wspólnie",
                    "wyraźnie",
                    "stopniowo",
                    "ponownie"
                ],
                "correct": 0,
                "feedbackPl": "Świetnie! »Większość prac możemy wykonać **wspólnie** w jeden weekend, jeśli podzielimy zadania.«",
                "feedbackDa": "Rigtigt! **wspólnie** (i fællesskab) beskriver den kollektive indsats."
            },
            {
                "contextDa": "Beboermøde i gården (3/5) — om den logiske konsekvens af budgettet:",
                "questionDa": "Kommunen har netop bevilget os et tilskud til planter og bænke.",
                "keyHintDa": "Jakub drager den direkte konklusion af tilskuddet → vælg det konkluderende sammenhængsord.",
                "lines": [
                    {
                        "speaker": "Sąsiadka",
                        "text": "»Miasto właśnie przyznało nam dotację na rośliny i ławki.«"
                    },
                    {
                        "speaker": "Jakub",
                        "text": "»___ możemy zamówić materiały już w poniedziałek i ruszyć z pracami.«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "options": [
                    "Wobec tego",
                    "Mimo że",
                    "Natomiast",
                    "Zanim"
                ],
                "correct": 0,
                "feedbackPl": "Tak! »**Wobec tego** możemy zamówić materiały już w poniedziałek i ruszyć z pracami.«",
                "feedbackDa": "Rigtigt! **wobec tego** (derfor / følgelig) kobler årsag og næste skridt på et klart B2–C1-niveau."
            },
            {
                "contextDa": "Beboermøde i gården (4/5) — om stemningen blandt beboerne:",
                "questionDa": "Er du overrasket over, hvor mange der meldte sig til arbejdsdagen?",
                "keyHintDa": "Jakub roser naboernes åbne og venlige reaktion → vælg tillægsordet for imødekommende.",
                "lines": [
                    {
                        "speaker": "Sąsiadka",
                        "text": "»Zaskoczyło pana, ile osób zgłosiło się do sobotniej akcji?«"
                    },
                    {
                        "speaker": "Jakub",
                        "text": "»Przyjemnie — nie spodziewałem się aż tak ___ odzewu ze strony całego bloku.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adjektiv:",
                "options": [
                    "życzliwego",
                    "malowniczego",
                    "rozległego",
                    "niezależnego"
                ],
                "correct": 0,
                "feedbackPl": "Dobrze! »Przyjemnie — nie spodziewałem się aż tak **życzliwego** odzewu ze strony całego bloku.«",
                "feedbackDa": "Rigtigt! **życzliwego odzewu** (imødekommende respons, genitiv efter nægtelsen *nie spodziewałem się*)."
            },
            {
                "contextDa": "Beboermøde i gården (5/5) — om vedligeholdelse fremover:",
                "questionDa": "Hvem skal passe planterne, når sommeren kommer?",
                "keyHintDa": "Jakub siger, at beboerne løbende passer haven sammen → vælg udsagnsordet for at pleje / passe på.",
                "lines": [
                    {
                        "speaker": "Sąsiadka",
                        "text": "»Kto będzie dbał o rośliny, kiedy nadejdzie lato?«"
                    },
                    {
                        "speaker": "Jakub",
                        "text": "»Ustalimy prosty grafik, żebyśmy regularnie ___ nasz ogród.«"
                    }
                ],
                "promptDa": "Vælg det rigtige verbum:",
                "options": [
                    "pielęgnowali",
                    "wyruszali",
                    "rozstawali się",
                    "rozważali"
                ],
                "correct": 0,
                "feedbackPl": "Brawo! »Ustalimy prosty grafik, żebyśmy regularnie **pielęgnowali** nasz ogród.«",
                "feedbackDa": "Rigtigt! **pielęgnowali** (plejede / passede, konjunktiv efter *żebyśmy*) bruges helt bogstaveligt om planter og i overført betydning om fællesskab."
            }
        ],
        "personal": {
            "promptDa": "Byg din egen polske sætning om et fælles projekt eller samarbejde:",
            "prefix": "Kiedy wspólnie ",
            "middle": ", wobec tego ",
            "suffix": ".",
            "slot1Suggestions": [
                "planujemy lokalną inicjatywę",
                "dzielimy się obowiązkami",
                "słuchamy różnych pomysłów"
            ],
            "slot2Suggestions": [
                "łatwiej osiągnąć trwały efekt",
                "wzrasta zaufanie między ludźmi",
                "każdy czuje się częścią wspólnoty"
            ],
            "slot1Da": [
                "vi planlægger et lokalt initiativ",
                "vi deler opgaverne mellem os",
                "vi lytter til forskellige idéer"
            ],
            "slot2Da": [
                "er det lettere at opnå et varigt resultat",
                "vokser tilliden mellem mennesker",
                "føler alle sig som en del af fællesskabet"
            ],
            "comboPrefixDa": "Når ",
            "comboMiddleDa": " i fællesskab, så ",
            "helpDa": "Ordhjælp: **wspólnie** (i fællesskab), **wobec tego** (derfor), **wspólnota** (fællesskab)."
        }
    },
    {
        "id": "weronika",
        "sourceDel": 3,
        "person": "Weronika",
        "iconKey": "book",
        "introImage": "assets/bazyliszek_nutiden/marek_intro.jpg",
        "titlePl": "Tradycja i nowoczesność",
        "titleDa": "Samtale om rødder og kulturarv",
        "transferWords": [
            "pielęgnuje",
            "niezależnie od tego",
            "świadomie",
            "wspólny"
        ],
        "storyIntroPl": "Weronika prowadzi w muzeum warsztaty poświęcone temu, jak dawne symbole i opowieści funkcjonują we współczesnej kulturze. Niezależnie od tego, jak szybko zmienia się świat technologii, wiele osób świadomie pielęgnuje lokalne tradycje. Podczas dyskusji uczestnicy odkrywają, że wspólne dziedzictwo może łączyć pokolenia zamiast je dzielić.",
        "storyIntroDa": "Weronika leder museumsworkshops om, hvordan gamle fortællinger og symboler lever videre i en moderne verden. Læg mærke til ordene fra Del 3: **niezależnie od tego** (uanset), **świadomie** (bevidst), **pielęgnuje** (værner om / plejer), **wspólne** (fælles).",
        "mirror": {
            "fairyQuote": "Opowieść o białym orle przetrwała wieki, ponieważ kolejne pokolenia **pielęgnowały** pamięć o początkach kraju.",
            "everydayTemplate": "Weronika prowadzi zajęcia, podczas których młodzi ludzie odkrywają lokalne ___.",
            "promptDa": "Skift sagnets krønike ud med det rette nutidsord for kulturarv:",
            "options": [
                "dziedzictwo",
                "wzgórze",
                "gniazdo",
                "plemię"
            ],
            "correct": 0,
            "feedbackPl": "Świetnie! »Weronika prowadzi zajęcia, podczas których młodzi ludzie odkrywają lokalne **dziedzictwo**.«",
            "feedbackDa": "Rigtigt! **dziedzictwo** (kulturarv / arv) forbinder sagnets historie med nutidens kulturdebat."
        },
        "builder": {
            "instructionDa": "Byg en polsk B2–C1-sætning om forholdet mellem tradition og nutid:",
            "meaningDa": "Uanset hvor hurtigt verden forandrer sig, værner vi bevidst om den fælles tradition.",
            "chunks": [
                {
                    "text": "Niezależnie od tego,",
                    "role": "konj",
                    "slotLabelDa": "1. Indrømmende ramme"
                },
                {
                    "text": "jak szybko zmienia się świat,",
                    "role": "sub",
                    "slotLabelDa": "2. Udvikling"
                },
                {
                    "text": "świadomie",
                    "role": "adv",
                    "slotLabelDa": "3. Holdning"
                },
                {
                    "text": "pielęgnujemy wspólną tradycję.",
                    "role": "vrb",
                    "slotLabelDa": "4. Hovedhandling"
                }
            ],
            "shuffleOrder": [
                2,
                3,
                1,
                0
            ],
            "feedbackPl": "Brawo! »Niezależnie od tego, jak szybko zmienia się świat, świadomie pielęgnujemy wspólną tradycję.«",
            "feedbackDa": "Flot! **niezależnie od tego, jak...** (uanset hvor...), **świadomie** (bevidst), **pielęgnujemy** (vi værner om)."
        },
        "dialogs": [
            {
                "contextDa": "Diskussion efter en museumsworkshop (1/5) — om hvorfor myter stadig betyder noget:",
                "questionDa": "Har gamle legender overhovedet en plads i en digital tidsalder?",
                "keyHintDa": "Weronika siger, at mennesker aktivt passer på og viderefører kulturarv → vælg udsagnsordet for at værne om.",
                "lines": [
                    {
                        "speaker": "Uczestnik",
                        "text": "»Czy dawne legendy mają jeszcze jakieś znaczenie w epoce cyfrowej?«"
                    },
                    {
                        "speaker": "Weronika",
                        "text": "»Oczywiście — w ten sposób społeczeństwo ___ swoją pamięć i tożsamość.«"
                    }
                ],
                "promptDa": "Vælg det rigtige verbum:",
                "options": [
                    "pielęgnuje",
                    "wyrusza",
                    "rozstaje się",
                    "osiedla się"
                ],
                "correct": 0,
                "feedbackPl": "Dobrze! »Oczywiście — w ten sposób społeczeństwo **pielęgnuje** swoją pamięć i tożsamość.«",
                "feedbackDa": "Rigtigt! **pielęgnuje** (værner om / plejer) er et centralt C1-verbum i kultursamtaler."
            },
            {
                "contextDa": "Diskussion efter en museumsworkshop (2/5) — om yngre og ældre generationer:",
                "questionDa": "Interesserer unge sig overhovedet for lokalhistorie i dag?",
                "keyHintDa": "Weronika viser, at interessen ikke afhænger af alder → vælg udtrykket for 'uanset'.",
                "lines": [
                    {
                        "speaker": "Uczestnik",
                        "text": "»Czy młodzi ludzie w ogóle interesują się dziś lokalną historią?«"
                    },
                    {
                        "speaker": "Weronika",
                        "text": "»___, ile uczestnicy mają lat, dobre historie zawsze budzą ciekawość.«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "options": [
                    "Niezależnie od tego",
                    "Wobec tego",
                    "Dopiero gdy",
                    "Zanim"
                ],
                "correct": 0,
                "feedbackPl": "Świetnie! »**Niezależnie od tego**, ile uczestnicy mają lat, dobre historie zawsze budzą ciekawość.«",
                "feedbackDa": "Rigtigt! **niezależnie od tego, ile...** (uanset hvor mange...) styrer en hel ledsætning."
            },
            {
                "contextDa": "Diskussion efter en museumsworkshop (3/5) — om at vælge, hvad man fører videre:",
                "questionDa": "Skal man bevare enhver gammel skik uden at stille spørgsmål?",
                "keyHintDa": "Weronika mener, at man bør vælge med omtanke og refleksion → vælg biordet for bevidst.",
                "lines": [
                    {
                        "speaker": "Uczestnik",
                        "text": "»Czy każdy dawny zwyczaj trzeba zachować bez żadnych zmian?«"
                    },
                    {
                        "speaker": "Weronika",
                        "text": "»Nie — warto ___ wybierać to, co nadal wnosi wartość w nasze życie.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adverbium:",
                "options": [
                    "świadomie",
                    "ponownie",
                    "swobodnie",
                    "stopniowo"
                ],
                "correct": 0,
                "feedbackPl": "Tak! »Nie — warto **świadomie** wybierać to, co nadal wnosi wartość w nasze życie.«",
                "feedbackDa": "Rigtigt! **świadomie** (bevidst) udtrykker et reflekteret forhold til tradition."
            },
            {
                "contextDa": "Diskussion efter en museumsworkshop (4/5) — om hvad der binder naboer og lande sammen:",
                "questionDa": "Hvad er det vigtigste, deltagerne tager med fra samtalen om de tre brødre?",
                "keyHintDa": "Weronika peger på delte rødder på tværs af forskelle → vælg tillægsordet for fælles.",
                "lines": [
                    {
                        "speaker": "Uczestnik",
                        "text": "»Co najważniejszego uczestnicy wynoszą z rozmowy o trzech braciach?«"
                    },
                    {
                        "speaker": "Weronika",
                        "text": "»Przekonanie, że mimo różnych dróg wciąż mamy ___ korzenie kulturowe.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adjektiv:",
                "options": [
                    "wspólne",
                    "rozległe",
                    "malownicze",
                    "życzliwe"
                ],
                "correct": 0,
                "feedbackPl": "Dobrze! »Przekonanie, że mimo różnych dróg wciąż mamy **wspólne** korzenie kulturowe.«",
                "feedbackDa": "Rigtigt! **wspólne korzenie** (fælles rødder) samler sagnets pointe i moderne sprogbrug."
            },
            {
                "contextDa": "Diskussion efter en museumsworkshop (5/5) — om at koble historie og nutid:",
                "questionDa": "Forskellen mellem fortid og nutid virker nogle gange enorm — hvordan bygger du bro?",
                "keyHintDa": "Weronika peger på en kontrast mellem ydre rammer og menneskers følelser → vælg kontrastbindeordet.",
                "lines": [
                    {
                        "speaker": "Uczestnik",
                        "text": "»Różnica między przeszłością a teraźniejszością wydaje się ogromna — jak budujesz pomost?«"
                    },
                    {
                        "speaker": "Weronika",
                        "text": "»Zmieniają się realia i narzędzia, ___ ludzkie dylematy pozostają zaskakująco podobne.«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "options": [
                    "natomiast",
                    "zanim",
                    "wobec tego",
                    "dopiero gdy"
                ],
                "correct": 0,
                "feedbackPl": "Brawo! »Zmieniają się realia i narzędzia, **natomiast** ludzkie dylematy pozostają zaskakująco podobne.«",
                "feedbackDa": "Rigtigt! **natomiast** (derimod / hvorimod) skaber en præcis, stilistisk skarp kontrast."
            }
        ],
        "personal": {
            "promptDa": "Byg din egen polske B2–C1-sætning om tradition og forandring:",
            "prefix": "Niezależnie od tego, ",
            "middle": ", świadomie pielęgnuję ",
            "suffix": ".",
            "slot1Suggestions": [
                "gdzie aktualnie mieszkam",
                "jak intensywny mam tydzień",
                "jak szybko zmieniają się trendy"
            ],
            "slot2Suggestions": [
                "kontakt z językiem i literaturą",
                "rodzinne spotkania przy wspólnym stole",
                "lokalne zwyczaje z mojego regionu"
            ],
            "slot1Da": [
                "hvor jeg aktuelt bor",
                "hvor travl min uge er",
                "hvor hurtigt tendenser ændrer sig"
            ],
            "slot2Da": [
                "kontakten til sprog og litteratur",
                "familiesammenkomster omkring et fælles bord",
                "lokale skikke fra min egn"
            ],
            "comboPrefixDa": "Uanset ",
            "comboMiddleDa": ", værner jeg bevidst om ",
            "helpDa": "Ordhjælp: **niezależnie od tego** (uanset), **świadomie** (bevidst), **pielęgnuję** (jeg værner om / plejer)."
        }
    },
    {
        "id": "filip",
        "sourceDel": 3,
        "person": "Filip",
        "iconKey": "train",
        "introImage": "assets/bazyliszek_nutiden/ola_intro.jpg",
        "titlePl": "Powrót do rodzinnego miasta",
        "titleDa": "Besøg i hjembyen og perspektiv",
        "transferWords": [
            "rodzinny",
            "ponownie",
            "wyraźnie",
            "mimo że"
        ],
        "storyIntroPl": "Po pięciu latach spędzonych za granicą Filip przyjeżdża ponownie do swojego rodzinnego miasta pod Poznaniem. Mimo że wiele ulic przeszło gruntowny remont, wyraźnie rozpoznaje ulubione miejsca z dzieciństwa. Podczas wieczornego spaceru z tatą rozważa, czy kiedyś nie wrócić tu na stałe.",
        "storyIntroDa": "Efter fem år i udlandet besøger Filip igen sin hjemby og ser den med nye øjne. Læg mærke til ordene fra Del 3: **ponownie** (på ny / igen), **rodzinnego** (hjemlig / familie-), **mimo że** (selvom), **wyraźnie** (tydeligt).",
        "mirror": {
            "fairyQuote": "Z biegiem lat pierwsza osada rozrosła się w potężny **gród**, lecz pamięć o jej początkach pozostała żywa.",
            "everydayTemplate": "Mimo nowoczesnych zmian Filip wciąż czuje silną więź ze swoim rodzinnym ___.",
            "promptDa": "Skift sagnets borg (**gród**) ud med det rette nutidsord for hjemby:",
            "options": [
                "miastem",
                "gniazdem",
                "szlakiem",
                "dębem"
            ],
            "correct": 0,
            "feedbackPl": "Świetnie! »Mimo nowoczesnych zmian Filip wciąż czuje silną więź ze swoim rodzinnym **miastem**.«",
            "feedbackDa": "Rigtigt! **miastem** (byen, instrumentalis efter *z / ze*) danner det faste udtryk *rodzinne miasto* (hjemby)."
        },
        "builder": {
            "instructionDa": "Byg en polsk sætning om Filips gensyn med sin hjemby:",
            "meaningDa": "Selvom meget har ændret sig, genkender Filip tydeligt gaderne i sin hjemby.",
            "chunks": [
                {
                    "text": "Mimo że",
                    "role": "konj",
                    "slotLabelDa": "1. Indrømmelse"
                },
                {
                    "text": "wiele się zmieniło,",
                    "role": "sub",
                    "slotLabelDa": "2. Forandring"
                },
                {
                    "text": "Filip wyraźnie rozpoznaje",
                    "role": "vrb",
                    "slotLabelDa": "3. Gensyn"
                },
                {
                    "text": "ulice swojego rodzinnego miasta.",
                    "role": "adv",
                    "slotLabelDa": "4. Sted"
                }
            ],
            "shuffleOrder": [
                3,
                1,
                0,
                2
            ],
            "feedbackPl": "Brawo! »Mimo że wiele się zmieniło, Filip wyraźnie rozpoznaje ulice swojego rodzinnego miasta.«",
            "feedbackDa": "Flot! **mimo że** (selvom), **wyraźnie rozpoznaje** (genkender tydeligt), **rodzinnego miasta** (sin hjemby, genitiv)."
        },
        "dialogs": [
            {
                "contextDa": "Aftentur med faren i hjembyen (1/5) — om gensynet efter fem år:",
                "questionDa": "Hvordan føles det at gå en tur på torvet efter så lang tid?",
                "keyHintDa": "Filip beskriver sin hjemby med et tillægsord om tilhørsforhold → vælg tillægsordet for hjemlig / familie-.",
                "lines": [
                    {
                        "speaker": "Tata",
                        "text": "»Jak to jest przejść się po rynku po tak długiej przerwie?«"
                    },
                    {
                        "speaker": "Filip",
                        "text": "»Niesamowicie — dopiero z dystansu doceniam urok naszego ___ miasta.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adjektiv:",
                "options": [
                    "rodzinnego",
                    "niezależnego",
                    "życzliwego",
                    "rozległego"
                ],
                "correct": 0,
                "feedbackPl": "Dobrze! »Niesamowicie — dopiero z dystansu doceniam urok naszego **rodzinnego** miasta.«",
                "feedbackDa": "Rigtigt! **rodzinnego** (hjembyens, genitiv intetkøn) passer til *miasta*."
            },
            {
                "contextDa": "Aftentur med faren i hjembyen (2/5) — om at komme oftere på besøg:",
                "questionDa": "Hvornår regner du med at kigge forbi næste gang?",
                "keyHintDa": "Filip lover at komme tilbage igen til sommer → vælg biordet for 'på ny / igen'.",
                "lines": [
                    {
                        "speaker": "Tata",
                        "text": "»Kiedy planujesz nas odwiedzić następnym razem?«"
                    },
                    {
                        "speaker": "Filip",
                        "text": "»Postaram się przyjechać ___ już w lipcu, tym razem na całe dwa tygodnie.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adverbium:",
                "options": [
                    "ponownie",
                    "stopniowo",
                    "świadomie",
                    "swobodnie"
                ],
                "correct": 0,
                "feedbackPl": "Tak! »Postaram się przyjechać **ponownie** już w lipcu, tym razem na całe dwa tygodnie.«",
                "feedbackDa": "Rigtigt! **ponownie** (på ny / igen) understreger et planlagt gensyn."
            },
            {
                "contextDa": "Aftentur med faren i hjembyen (3/5) — om hvordan byen har udviklet sig:",
                "questionDa": "Kan du se en forskel på byen i forhold til for fem år siden?",
                "keyHintDa": "Filip bekræfter, at forandringen er let at få øje på → vælg biordet for tydeligt.",
                "lines": [
                    {
                        "speaker": "Tata",
                        "text": "»Widzisz różnicę w porównaniu z tym, jak miasto wyglądało pięć lat temu?«"
                    },
                    {
                        "speaker": "Filip",
                        "text": "»Tak, ___ widać, że centrum odżyło i przybyło nowych kawiarni.«"
                    }
                ],
                "promptDa": "Vælg det rigtige adverbium:",
                "options": [
                    "wyraźnie",
                    "wspólnie",
                    "ponownie",
                    "swobodnie"
                ],
                "correct": 0,
                "feedbackPl": "Świetnie! »Tak, **wyraźnie** widać, że centrum odżyło i przybyło nowych kawiarni.«",
                "feedbackDa": "Rigtigt! **wyraźnie widać** (det ses tydeligt) er en fast og meget brugbar B2–C1-kollokation."
            },
            {
                "contextDa": "Aftentur med faren i hjembyen (4/5) — om muligheden for en dag at flytte hjem:",
                "questionDa": "Kunne du overhovedet forestille dig at vende hjem en dag?",
                "keyHintDa": "Filip indrømmer, at han trives i udlandet, men udelukker ikke en tilbagevenden → vælg det indrømmende bindeord.",
                "lines": [
                    {
                        "speaker": "Tata",
                        "text": "»Czy w ogóle wyobrażasz sobie, że kiedyś tu wrócisz?«"
                    },
                    {
                        "speaker": "Filip",
                        "text": "»___ dobrze mi się pracuje za granicą, coraz częściej biorę to pod uwagę.«"
                    }
                ],
                "promptDa": "Vælg det rigtige sammenhængsord:",
                "options": [
                    "Mimo że",
                    "Wobec tego",
                    "Zanim",
                    "Dopiero gdy"
                ],
                "correct": 0,
                "feedbackPl": "Dobrze! »**Mimo że** dobrze mi się pracuje za granicą, coraz częściej biorę to pod uwagę.«",
                "feedbackDa": "Rigtigt! **mimo że** (selvom) indleder en indrømmende bisætning før hovedsætningen."
            },
            {
                "contextDa": "Aftentur med faren i hjembyen (5/5) — om at skabe sig en fast base:",
                "questionDa": "Hvor ser du dig selv om ti år?",
                "keyHintDa": "Filip taler om engang at finde et blivende sted at bo → vælg det refleksive udsagnsord for at slå sig ned.",
                "lines": [
                    {
                        "speaker": "Tata",
                        "text": "»Gdzie widzisz siebie za dziesięć lat?«"
                    },
                    {
                        "speaker": "Filip",
                        "text": "»Możliwe, że kiedyś ___ właśnie tutaj, bliżej rodziny i starych znajomych.«"
                    }
                ],
                "promptDa": "Vælg det rigtige verbum:",
                "options": [
                    "osiedlę się",
                    "rozstanę się",
                    "wyruszę",
                    "dostrzegę"
                ],
                "correct": 0,
                "feedbackPl": "Brawo! »Możliwe, że kiedyś **osiedlę się** właśnie tutaj, bliżej rodziny i starych znajomych.«",
                "feedbackDa": "Rigtigt! **osiedlę się** (jeg slår mig ned, perfektiv fremtid) runder hele rejsen fra opbrud til hjemkomst af."
            }
        ],
        "personal": {
            "promptDa": "Byg din egen polske sætning om at besøge et velkendt sted på ny:",
            "prefix": "Kiedy ponownie odwiedzam ",
            "middle": ", wyraźnie zauważam, że ",
            "suffix": ".",
            "slot1Suggestions": [
                "moje rodzinne miasto",
                "miejsca z dzieciństwa",
                "ulubioną okolicę sprzed lat"
            ],
            "slot2Suggestions": [
                "zmieniło się moje spojrzenie na świat",
                "wiele dawnych miejsc ma nowy charakter",
                "wciąż czuję się tam jak u siebie"
            ],
            "slot1Da": [
                "min hjemby",
                "stederne fra min barndom",
                "mit yndlingskvarter fra tidligere"
            ],
            "slot2Da": [
                "mit syn på verden har ændret sig",
                "mange gamle steder har fået en ny karakter",
                "jeg stadig føler mig hjemme der"
            ],
            "comboPrefixDa": "Når jeg på ny besøger ",
            "comboMiddleDa": ", lægger jeg tydeligt mærke til, at ",
            "helpDa": "Ordhjælp: **ponownie** (på ny / igen), **rodzinne miasto** (hjemby), **wyraźnie** (tydeligt)."
        }
    }
];
