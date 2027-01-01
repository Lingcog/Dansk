/**
 * dansk_sansning_data.js
 *
 * Samlet data til "Grammatik og min sansning af verden" (5 kognitive flader · 27 stationer).
 * - Følger PolskGrammatikSansningView-standarden:
 *   • 1 skarp eksempelsætning pr. kontrast-tilstand
 *   • Skjult "? Hvorfor?" på maks. 2 korte linjer
 *   • 4–5 entydige hverdagsopgaver pr. station med live diagram-spejling (modeKey)
 *   • Nul emojis, nul dobbelt-tvetydige ord (ingen "kaffe-vand", ingen "fisk" i meget/mange,
 *     og meget/mange holdes strengt i 1.2).
 */

export const DANSK_SANSNING_REALMS = [
    // =========================================================================
    // FLADE 1 · TING & FORM (5 stationer)
    // =========================================================================
    {
        id: 'flade1',
        num: 1,
        badge: '1 · Ting & form',
        title: 'Nyt eller kendt?',
        teaser: 'Se kaffen, der flyder, koppen du kan tælle — og det ene røde hus, der træder tydeligt frem i gaden.',
        image: 'assets/grammatik_flade1_ting_form.jpg',
        chips: ['kaffe vs. en kop', 'meget vs. mange', 'ét eller to ord', 'nogen vs. nogle'],
        pathLabels: ['Stof/ting', 'Mængde', 'Nyt/kendt', 'Beskrivelse', 'Handling → ting', 'Ét/to ord', 'Nogen/nogle'],
        stations: [
            {
                id: 'stof_enhed',
                num: '1.1',
                title: 'Stof (kaffe) eller tællelig ting (en kop)?',
                svgType: 'mass_unit',
                modes: [
                    {
                        key: 'mass',
                        label: 'kaffe (stof)',
                        sentence: 'Jeg drikker **kaffe** hver morgen.',
                        why: 'Stof og væske (kaffe, vand, mælk, brød) har ingen fast kant. Derfor står de uden **en** eller **et**.'
                    },
                    {
                        key: 'unit',
                        label: 'en kop (1 ting)',
                        sentence: 'Jeg stiller **en kop** på bordet.',
                        why: 'Når du kan pege på én afgrænset ting med fast form, sætter du **en** eller **et** foran.'
                    }
                ],
                tasks: [
                    {
                        prompt: 'Jeg drikker ___ hver morgen.',
                        options: ['kaffe', 'en kop'],
                        optionModes: ['mass', 'unit'],
                        correct: 0,
                        feedback: 'Rigtigt! **kaffe** er et stof/en væske uden artikel.'
                    },
                    {
                        prompt: 'Vil du have ___ koldt vand?',
                        options: ['vand', 'et glas'],
                        optionModes: ['mass', 'unit'],
                        correct: 1,
                        feedback: 'Præcis! **et glas** er en afgrænset beholder med fast form.'
                    },
                    {
                        prompt: 'Jeg har købt ___ til min kaffe.',
                        options: ['en kop', 'kop'],
                        optionModes: ['unit', 'mass'],
                        correct: 0,
                        feedback: 'Flot! **en kop** er én tællelig ting og skal have *en* foran.'
                    },
                    {
                        prompt: 'Jeg spiser ofte ___ med ost til frokost.',
                        options: ['brød', 'et brød'],
                        optionModes: ['mass', 'unit'],
                        correct: 0,
                        feedback: 'Ja! **brød** som madstof står uden artikel (*et brød* er et helt brød).'
                    },
                    {
                        prompt: 'Hun tager ___ med i tasken.',
                        options: ['et æble', 'æble'],
                        optionModes: ['unit', 'mass'],
                        correct: 0,
                        feedback: 'Rigtigt! **et æble** er én hel, afgrænset ting.'
                    }
                ]
            },
            {
                id: 'meget_mange',
                num: '1.2',
                title: 'Meget / mindre (stof) eller mange / færre (antal)?',
                svgType: 'amount',
                modes: [
                    {
                        key: 'meget',
                        label: 'meget / mindre (masse)',
                        sentence: 'Der er **meget** mælk i kanden — og **mindre** sukker i teen.',
                        why: 'Brug **meget** og **mindre** ved utællelige masser og begreber (mælk, sukker, vand, tid).'
                    },
                    {
                        key: 'mange',
                        label: 'mange / færre (antal)',
                        sentence: 'Der ligger **mange** æbler i skålen — og **færre** kopper på bordet.',
                        why: 'Brug **mange** og **færre** ved ting i flertal, som du kan tælle én for én (æbler, kopper, mennesker).'
                    }
                ],
                tasks: [
                    {
                        prompt: 'Hvor ___ mælk skal der i pandekagedejen?',
                        options: ['meget', 'mange'],
                        optionModes: ['meget', 'mange'],
                        correct: 0,
                        feedback: 'Rigtigt! **mælk** er en væske (masse) → **meget**.'
                    },
                    {
                        prompt: 'Der står ___ kopper på bordet.',
                        options: ['meget', 'mange'],
                        optionModes: ['meget', 'mange'],
                        correct: 1,
                        feedback: 'Præcis! **kopper** er tælleligt flertal → **mange**.'
                    },
                    {
                        prompt: 'I dag er der ___ mennesker i toget end i går.',
                        options: ['mindre', 'færre'],
                        optionModes: ['meget', 'mange'],
                        correct: 1,
                        feedback: 'Flot! **mennesker** kan tælles én for én → **færre** (ikke *mindre*).'
                    },
                    {
                        prompt: 'Jeg har desværre ___ tid i denne uge end i sidste uge.',
                        options: ['mindre', 'færre'],
                        optionModes: ['meget', 'mange'],
                        correct: 0,
                        feedback: 'Ja! **tid** er en samlet mængde → **mindre**.'
                    },
                    {
                        prompt: 'Vi lavede ___ fejl i opgaven denne gang.',
                        options: ['mindre', 'færre'],
                        optionModes: ['meget', 'mange'],
                        correct: 1,
                        feedback: 'Rigtigt! **fejl** kan tælles (1 fejl, 2 fejl) → **færre**.'
                    }
                ]
            },
            {
                id: 'bestemthed',
                num: '1.3',
                title: 'Nyt (en kop) eller kendt (koppen)?',
                svgType: 'new_known',
                modes: [
                    {
                        key: 'new',
                        label: 'en kop (ny)',
                        sentence: 'Jeg købte **en kop** i går.',
                        why: 'Når du nævner en ting første gang, er den ny for lytteren → **en / et** foran.'
                    },
                    {
                        key: 'known',
                        label: 'koppen (kendt)',
                        sentence: '**Koppen** er blå og varm.',
                        why: 'Når begge ved præcis hvilken ting I taler om, sætter dansk **-en / -et** bagpå.'
                    }
                ],
                tasks: [
                    {
                        prompt: 'Jeg har købt ___ ny jakke. (Første gang du nævner den)',
                        options: ['en', 'jakken'],
                        optionModes: ['new', 'known'],
                        correct: 0,
                        feedback: 'Rigtigt! Ny information bruger ubestemt form: **en** ny jakke.'
                    },
                    {
                        prompt: 'Jeg fandt en nøgle på gulvet. Nu ligger ___ på bordet.',
                        options: ['en nøgle', 'nøglen'],
                        optionModes: ['new', 'known'],
                        correct: 1,
                        feedback: 'Præcis! Nu kender vi den → **nøglen**.'
                    },
                    {
                        prompt: 'Kan du lukke ___? (Der er kun ét vindue i rummet)',
                        options: ['et vindue', 'vinduet'],
                        optionModes: ['new', 'known'],
                        correct: 1,
                        feedback: 'Flot! Begge ved præcis hvilket vindue → **vinduet**.'
                    },
                    {
                        prompt: 'Der sidder ___ kat ude i haven.',
                        options: ['en', 'katten'],
                        optionModes: ['new', 'known'],
                        correct: 0,
                        feedback: 'Ja! Du introducerer katten for første gang → **en** kat.'
                    }
                ]
            },
            {
                id: 'adjektiv_bestemthed',
                num: '1.4',
                title: 'Huset eller det røde hus?',
                svgType: 'adj_frame',
                modes: [
                    {
                        key: 'bare',
                        label: 'huset',
                        sentence: 'Vi bor i **huset** ved parken.',
                        why: 'Uden tillægsord sidder bestemtheden blot bag på ordet (**-en / -et**).'
                    },
                    {
                        key: 'adj',
                        label: 'det røde hus',
                        sentence: 'Vi bor i **det røde hus**.',
                        why: 'Kommer der et tillægsord foran, flytter bestemtheden frem (**den / det / de**) og tillægsordet får **-e**.'
                    }
                ],
                tasks: [
                    {
                        prompt: 'Jeg kan godt lide ___ hus på hjørnet.',
                        options: ['det røde', 'røde'],
                        optionModes: ['adj', 'bare'],
                        correct: 0,
                        feedback: 'Rigtigt! **det røde hus** — foranstillet *det* + *-e* på tillægsordet.'
                    },
                    {
                        prompt: 'Hvor er ___ kop? (*en kop*)',
                        options: ['den blå', 'blå koppen'],
                        optionModes: ['adj', 'bare'],
                        correct: 0,
                        feedback: 'Præcis! Ved en-ord bruger vi **den** + tillægsord + ubestemt substantiv.'
                    },
                    {
                        prompt: 'Jeg elsker ___ sko. (flertal)',
                        options: ['de nye', 'nye skoene'],
                        optionModes: ['adj', 'bare'],
                        correct: 0,
                        feedback: 'Flot! I flertal bruger vi **de** + *-e*: **de nye sko**.'
                    },
                    {
                        prompt: 'Vi spiser i ___. (intet tillægsord)',
                        options: ['køkkenet', 'det køkken'],
                        optionModes: ['bare', 'adj'],
                        correct: 0,
                        feedback: 'Ja! Uden tillægsord nøjes vi med endelsen: **køkkenet**.'
                    }
                ]
            },
            {
                id: 'aktivitet_til_ting',
                num: '1.5',
                title: 'Handling (at træne) eller ting (træning)?',
                svgType: 'action_thing',
                modes: [
                    {
                        key: 'verb',
                        label: 'at træne (handling)',
                        sentence: 'Jeg elsker **at træne** om morgenen.',
                        why: 'Med **at + verbum** mærker du selve handlingen i gang.'
                    },
                    {
                        key: 'noun',
                        label: 'en træning (ting)',
                        sentence: '**Træningen** starter klokken otte.',
                        why: 'Med **-ing** pakker vi handlingen ind som en fast ting, vi kan tale om og sætte på skemaet.'
                    }
                ],
                tasks: [
                    {
                        prompt: 'Jeg skal til ___ klokken fem.',
                        options: ['at træne', 'træning'],
                        optionModes: ['verb', 'noun'],
                        correct: 1,
                        feedback: 'Rigtigt! Efter *til* står aktiviteten som en fast ting: **træning**.'
                    },
                    {
                        prompt: 'Det er vigtigt ___ hver uge.',
                        options: ['at træne', 'træning'],
                        optionModes: ['verb', 'noun'],
                        correct: 0,
                        feedback: 'Præcis! Her peger vi på selve handlingen: **at træne**.'
                    },
                    {
                        prompt: '___ på sprogskolen er rigtig god.',
                        options: ['At undervise', 'Undervisningen'],
                        optionModes: ['verb', 'noun'],
                        correct: 1,
                        feedback: 'Flot! **Undervisningen** er den faste begivenhed i bestemt form.'
                    },
                    {
                        prompt: 'Hun er glad for ___ i skoven.',
                        options: ['at løbe', 'løbning'],
                        optionModes: ['verb', 'noun'],
                        correct: 0,
                        feedback: 'Ja! Efter *glad for* bruger vi selve handlingen: **at løbe**.'
                    }
                ]
            },
            {
                id: 'et_eller_to_ord',
                num: '1.6',
                title: 'Ét sammensat ord (rødvin) eller to ord (rød vin)?',
                svgType: 'compound_word',
                modes: [
                    {
                        key: 'one',
                        label: 'ét ord (1 ting · 1 tryk)',
                        sentence: 'Vi købte en flaske **rødvin** og en **fodboldbane**.',
                        why: 'Når to ord danner ét fast begreb med tryk på første del, skrives de altid i **ét ord** på dansk.'
                    },
                    {
                        key: 'two',
                        label: 'to ord (2 tryk)',
                        sentence: 'Han har en **rød bil** og et **stort bord**.',
                        why: 'Når du beskriver en ting med et selvstændigt tillægsord og tryk på begge ord, skrives de i **to ord**.'
                    }
                ],
                tasks: [
                    {
                        prompt: 'Børnene spiller på den nye ___.',
                        options: ['fodboldbane', 'fodbold bane'],
                        optionModes: ['one', 'two'],
                        correct: 0,
                        feedback: 'Rigtigt! **fodboldbane** er én samlet ting med ét hovedtryk → ét ord.'
                    },
                    {
                        prompt: 'Jeg drikker en kop varm kaffe ved mit ___.',
                        options: ['køkkenbord', 'køkken bord'],
                        optionModes: ['one', 'two'],
                        correct: 0,
                        feedback: 'Præcis! Sammensatte navneord skrives altid i ét ord: **køkkenbord**.'
                    },
                    {
                        prompt: 'Hun kører i ___ med tryk på begge ord.',
                        options: ['en rød bil', 'en rødbil'],
                        optionModes: ['two', 'one'],
                        correct: 0,
                        feedback: 'Flot! *en rød bil* har to selvstændige ord (beskrivelse + ting) → to ord.'
                    },
                    {
                        prompt: 'Hvilken skrivemåde betyder *en bestemt slags vin* (ét begreb)?',
                        options: ['rødvin', 'rød vin'],
                        optionModes: ['one', 'two'],
                        correct: 0,
                        feedback: 'Ja! **rødvin** er ét sammensat ord med tryk på *rød-*.'
                    },
                    {
                        prompt: 'Min søster er lige startet på en ny ___.',
                        options: ['sprogskole', 'sprog skole'],
                        optionModes: ['one', 'two'],
                        correct: 0,
                        feedback: 'Rigtigt! **sprogskole** er ét sammensat ord.'
                    }
                ]
            },
            {
                id: 'nogen_nogle',
                num: '1.7',
                title: 'Nogen (åben søgning) eller nogle (et par stykker)?',
                svgType: 'nogen_nogle',
                modes: [
                    {
                        key: 'nogen',
                        label: 'nogen (åben søgning)',
                        sentence: 'Er der **nogen** hjemme?',
                        why: 'Brug **nogen** i spørgsmål, nægtelser (*ikke nogen*) og når du ikke ved, om der overhovedet findes én.'
                    },
                    {
                        key: 'nogle',
                        label: 'nogle (et par stykker)',
                        sentence: 'Jeg købte **nogle** æbler på torvet.',
                        why: 'Brug **nogle**, når du kan erstatte ordet med *et par* eller *flere* (mindst to konkrete ting/personer).'
                    }
                ],
                tasks: [
                    {
                        prompt: 'Er der ___ der har set mine briller?',
                        options: ['nogen', 'nogle'],
                        optionModes: ['nogen', 'nogle'],
                        correct: 0,
                        feedback: 'Rigtigt! Et åbent spørgsmål («overhovedet én?») → **nogen**.'
                    },
                    {
                        prompt: 'Jeg mødte ___ gamle venner i parken i går.',
                        options: ['nogen', 'nogle'],
                        optionModes: ['nogen', 'nogle'],
                        correct: 1,
                        feedback: 'Præcis! Du kan sige *et par gamle venner* → **nogle**.'
                    },
                    {
                        prompt: 'Vi har desværre ikke ___ mælk tilbage i køleskabet.',
                        options: ['nogen', 'nogle'],
                        optionModes: ['nogen', 'nogle'],
                        correct: 0,
                        feedback: 'Flot! Efter *ikke* (nægtelse) bruges altid **nogen**.'
                    },
                    {
                        prompt: 'Hun tog ___ billeder fra stranden.',
                        options: ['nogen', 'nogle'],
                        optionModes: ['nogen', 'nogle'],
                        correct: 1,
                        feedback: 'Ja! Et par konkrete billeder i flertal → **nogle**.'
                    },
                    {
                        prompt: 'Har du ___ spørgsmål til opgaven?',
                        options: ['nogen', 'nogle'],
                        optionModes: ['nogen', 'nogle'],
                        correct: 0,
                        feedback: 'Rigtigt! Åbent spørgsmål uden at vide om der er et → **nogen**.'
                    }
                ]
            }
        ]
    },

    // =========================================================================
    // FLADE 2 · RO & BEVÆGELSE (7 stationer)
    // =========================================================================
    {
        id: 'flade2',
        num: 2,
        badge: '2 · Ro & bevægelse',
        title: 'Stille eller i bevægelse?',
        teaser: 'Mærk forskellen på bogen, der ligger stille i stuen, og skridtet hen over dørtrinnet udefra og hjem.',
        image: 'assets/grammatik_flade2_ro_bevaegelse.jpg',
        chips: ['er vs. bliver', 'ligger vs. lægger', 'hjemme vs. hjem', 'ad vs. af'],
        pathLabels: ['Ro/skift', 'Placering', 'I gang', 'Retning', 'Partikler', 'Har/er', 'Præfikser', 'Ad / af', 'Nutids-r'],
        stations: [
            {
                id: 'vaere_blive',
                num: '2.1',
                title: 'Er (tilstand) eller bliver (skift)?',
                svgType: 'state_change',
                modes: [
                    {
                        key: 'er',
                        label: 'er (tilstand)',
                        sentence: 'Kaffen **er** kold nu.',
                        why: '**er** beskriver en rolig tilstand, som den allerede er lige nu.'
                    },
                    {
                        key: 'bliver',
                        label: 'bliver (skift)',
                        sentence: 'Kaffen **bliver** hurtigt kold udenfor.',
                        why: '**bliver** viser en forandring fra én tilstand til en ny.'
                    }
                ],
                tasks: [
                    {
                        prompt: 'Klokken er 22, og det ___ mørkt udenfor.',
                        options: ['er', 'bliver'],
                        optionModes: ['er', 'bliver'],
                        correct: 1,
                        feedback: 'Rigtigt! Lyset ændrer sig — det **bliver** mørkt.'
                    },
                    {
                        prompt: 'Han ___ træt efter en lang dag på arbejde.',
                        options: ['er', 'bliver'],
                        optionModes: ['er', 'bliver'],
                        correct: 0,
                        feedback: 'Præcis! Her beskriver vi hans tilstand lige nu: han **er** træt.'
                    },
                    {
                        prompt: 'Jeg ___ altid glad, når solen skinner.',
                        options: ['er', 'bliver'],
                        optionModes: ['er', 'bliver'],
                        correct: 1,
                        feedback: 'Flot! Solen udløser et skift i humør → **bliver** glad.'
                    },
                    {
                        prompt: 'Vejret ___ dejligt i dag.',
                        options: ['er', 'bliver'],
                        optionModes: ['er', 'bliver'],
                        correct: 0,
                        feedback: 'Ja! En rolig beskrivelse af vejret nu → **er**.'
                    }
                ]
            },
            {
                id: 'kraft_hvile',
                num: '2.2',
                title: 'Ligger (i ro) eller lægger (bevægelse)?',
                svgType: 'rest_place',
                modes: [
                    {
                        key: 'ligger',
                        label: 'ligger (i ro)',
                        sentence: 'Bogen **ligger** stille på bordet.',
                        why: '**ligger / står / sidder** viser ro — tingen er allerede på sin plads.'
                    },
                    {
                        key: 'laegger',
                        label: 'lægger (bevægelse)',
                        sentence: 'Jeg **lægger** bogen på bordet.',
                        why: '**lægger / stiller / sætter** er din hånds bevægelse, når du flytter en ting.'
                    }
                ],
                tasks: [
                    {
                        prompt: 'Nøglerne ___ allerede på hylden.',
                        options: ['ligger', 'lægger'],
                        optionModes: ['ligger', 'laegger'],
                        correct: 0,
                        feedback: 'Rigtigt! Nøglerne er i ro → **ligger**.'
                    },
                    {
                        prompt: 'Han ___ sin jakke på stolen.',
                        options: ['ligger', 'lægger'],
                        optionModes: ['ligger', 'laegger'],
                        correct: 1,
                        feedback: 'Præcis! Han flytter jakken med hånden → **lægger**.'
                    },
                    {
                        prompt: 'Koppen ___ på køkkenbordet.',
                        options: ['står', 'stiller'],
                        optionModes: ['ligger', 'laegger'],
                        correct: 0,
                        feedback: 'Flot! Koppen er i ro → **står**.'
                    },
                    {
                        prompt: 'Hun ___ glasset på bordet.',
                        options: ['står', 'stiller'],
                        optionModes: ['ligger', 'laegger'],
                        correct: 1,
                        feedback: 'Ja! En aktiv bevægelse → **stiller**.'
                    }
                ]
            },
            {
                id: 'aspekt_maade',
                num: '2.3',
                title: 'Sidder og … (i gang) eller sætter sig (start)?',
                svgType: 'ongoing_start',
                modes: [
                    {
                        key: 'ongoing',
                        label: 'sidder og … (i gang)',
                        sentence: 'Hun **sidder og** læser i sofaen.',
                        why: 'Dansk bruger *sidder/står/ligger og* til at vise, at noget roligt er i gang lige nu.'
                    },
                    {
                        key: 'start',
                        label: 'sætter sig (start)',
                        sentence: 'Hun **sætter sig** i sofaen for at læse.',
                        why: '*sætter sig / lægger sig* viser selve øjeblikket, hvor du bevæger dig ned i stillingen.'
                    }
                ],
                tasks: [
                    {
                        prompt: 'Lige nu ___ han og drikker kaffe i køkkenet.',
                        options: ['sidder', 'sætter sig'],
                        optionModes: ['ongoing', 'start'],
                        correct: 0,
                        feedback: 'Rigtigt! Handlingen er roligt i gang → **sidder** og drikker.'
                    },
                    {
                        prompt: 'Hun kommer ind i stuen og ___ i stolen.',
                        options: ['sidder', 'sætter sig'],
                        optionModes: ['ongoing', 'start'],
                        correct: 1,
                        feedback: 'Præcis! Selve bevægelsen ned i stolen → **sætter sig**.'
                    },
                    {
                        prompt: 'Han ___ og venter på bussen ved stoppestedet.',
                        options: ['står', 'stiller sig'],
                        optionModes: ['ongoing', 'start'],
                        correct: 0,
                        feedback: 'Flot! Han er midt i at vente → **står** og venter.'
                    },
                    {
                        prompt: 'Barnet er træt og ___ i sengen.',
                        options: ['ligger', 'lægger sig'],
                        optionModes: ['ongoing', 'start'],
                        correct: 1,
                        feedback: 'Ja! Bevægelsen ned i sengen → **lægger sig**.'
                    }
                ]
            },
            {
                id: 'rummet_taersklen',
                num: '2.4',
                title: 'Hjemme (på stedet) eller hjem (bevægelse)?',
                svgType: 'threshold',
                modes: [
                    {
                        key: 'static',
                        label: 'hjemme (-e = ro)',
                        sentence: 'Vi bliver **hjemme** i aften.',
                        why: 'Det lille **-e** i *hjemme, inde, ude, oppe* viser ro på stedet.'
                    },
                    {
                        key: 'motion',
                        label: 'hjem (bevægelse)',
                        sentence: 'Vi går **hjem** nu.',
                        why: 'Uden **-e** (*hjem, ind, ud, op*) krydser du en grænse i bevægelse.'
                    }
                ],
                tasks: [
                    {
                        prompt: 'Jeg cykler ___ efter arbejde.',
                        options: ['hjemme', 'hjem'],
                        optionModes: ['static', 'motion'],
                        correct: 1,
                        feedback: 'Rigtigt! Du er i bevægelse mod huset → **hjem**.'
                    },
                    {
                        prompt: 'Børnene leger ___ i haven.',
                        options: ['ude', 'ud'],
                        optionModes: ['static', 'motion'],
                        correct: 0,
                        feedback: 'Præcis! De er allerede i haven (på stedet) → **ude**.'
                    },
                    {
                        prompt: 'Kom ___! Det regner udenfor.',
                        options: ['inde', 'ind'],
                        optionModes: ['static', 'motion'],
                        correct: 1,
                        feedback: 'Flot! Du krydser dørtrinnet → **ind**.'
                    },
                    {
                        prompt: 'Min far er ___ hele weekenden.',
                        options: ['hjemme', 'hjem'],
                        optionModes: ['static', 'motion'],
                        correct: 0,
                        feedback: 'Ja! Ro på stedet → **hjemme**.'
                    }
                ]
            },
            {
                id: 'partikelverber',
                num: '2.5',
                title: 'Partikelverber & tryk (lukke ’op · skrue ’ned)',
                svgType: 'particle_stress',
                modes: [
                    {
                        key: 'op',
                        label: "lukke 'op / skrue 'op",
                        sentence: 'Kan du lukke **op** for vinduet?',
                        why: 'Trykket ligger på det lille retningsord (**op, ned, af, på**), som bærer selve retningen.'
                    },
                    {
                        key: 'ned',
                        label: "skrue 'ned / stå 'af",
                        sentence: 'Vi står **af** ved næste stop.',
                        why: 'Skifter du partiklen, skifter hele handlingens retning (*stå på* ↔ *stå af*).'
                    }
                ],
                tasks: [
                    {
                        prompt: 'Musikken er for høj — kan du skrue ___?',
                        options: ['op', 'ned'],
                        optionModes: ['op', 'ned'],
                        correct: 1,
                        feedback: 'Rigtigt! Mindre lyd = skrue **ned**.'
                    },
                    {
                        prompt: 'Det er varmt i stuen. Jeg lukker ___ for vinduet.',
                        options: ['op', 'ned'],
                        optionModes: ['op', 'ned'],
                        correct: 0,
                        feedback: 'Præcis! Åbne = lukke **op**.'
                    },
                    {
                        prompt: 'Bussen stopper ved stationen, og jeg står ___.',
                        options: ['op', 'af'],
                        optionModes: ['op', 'ned'],
                        correct: 1,
                        feedback: 'Flot! Ud af bussen = stå **af**.'
                    },
                    {
                        prompt: 'Jeg kan ikke høre radioen — skru lige lidt ___!',
                        options: ['op', 'ned'],
                        optionModes: ['op', 'ned'],
                        correct: 0,
                        feedback: 'Ja! Mere lyd = skrue **op**.'
                    }
                ]
            },
            {
                id: 'har_er',
                num: '2.6',
                title: 'Har eller er i førnutid?',
                svgType: 'har_er',
                modes: [
                    {
                        key: 'har',
                        label: 'har (handling)',
                        sentence: 'Jeg **har** lavet aftensmad.',
                        why: 'De fleste handlinger bruger **har** i førnutid (du har udført en handling).'
                    },
                    {
                        key: 'er',
                        label: 'er (bevægelse / skift)',
                        sentence: 'Bussen **er** allerede kørt.',
                        why: 'Bevægelse fra A til B (*gået, kørt, kommet*) og tilstandsskift (*blevet*) bruger **er**.'
                    }
                ],
                tasks: [
                    {
                        prompt: 'Hun ___ spist morgenmad.',
                        options: ['har', 'er'],
                        optionModes: ['har', 'er'],
                        correct: 0,
                        feedback: 'Rigtigt! At spise er en handling → **har** spist.'
                    },
                    {
                        prompt: 'Min ven ___ flyttet til Aarhus.',
                        options: ['har', 'er'],
                        optionModes: ['har', 'er'],
                        correct: 1,
                        feedback: 'Præcis! Flytte fra ét sted til et andet → **er** flyttet.'
                    },
                    {
                        prompt: 'Det ___ blevet koldt i dag.',
                        options: ['har', 'er'],
                        optionModes: ['har', 'er'],
                        correct: 1,
                        feedback: 'Flot! *blive* viser et skift og bruger altid **er** blevet.'
                    },
                    {
                        prompt: 'Vi ___ læst hele teksten.',
                        options: ['har', 'er'],
                        optionModes: ['har', 'er'],
                        correct: 0,
                        feedback: 'Ja! At læse er en handling → **har** læst.'
                    }
                ]
            },
            {
                id: 'praefikser',
                num: '2.7',
                title: 'Afstand (arbejde på) eller direkte træffer (be-)?',
                svgType: 'prefix_direct',
                modes: [
                    {
                        key: 'prep',
                        label: 'arbejde på (afstand)',
                        sentence: 'Hun **arbejder på** en ny tekst.',
                        why: 'Med et forholdsord (*på, om*) nærmer du dig tingen udefra uden nødvendigvis at færdiggøre den.'
                    },
                    {
                        key: 'be',
                        label: 'bearbejde (direkte)',
                        sentence: 'Hun **bearbejder** teksten grundigt.',
                        why: 'Forstavelsen **be-** fjerner forholdsordet og rammer hele tingen direkte.'
                    }
                ],
                tasks: [
                    {
                        prompt: 'Jeg ___ et brev fra skolen. (uden forholdsord)',
                        options: ['besvarer', 'svarer'],
                        optionModes: ['be', 'prep'],
                        correct: 0,
                        feedback: 'Rigtigt! **besvarer** rammer brevet direkte uden *på*.'
                    },
                    {
                        prompt: 'Vi ___ i et lille hus på landet.',
                        options: ['bor', 'bebor'],
                        optionModes: ['prep', 'be'],
                        correct: 0,
                        feedback: 'Præcis! Med *i* bruger vi det almindelige **bor**.'
                    },
                    {
                        prompt: 'Hun ___ billedet for klassen. (uden forholdsord)',
                        options: ['beskriver', 'skriver'],
                        optionModes: ['be', 'prep'],
                        correct: 0,
                        feedback: 'Flot! **beskriver** tager billedet direkte som objekt.'
                    },
                    {
                        prompt: 'Jeg arbejder ___ et nyt projekt i denne uge.',
                        options: ['på', 'i'],
                        optionModes: ['prep', 'be'],
                        correct: 0,
                        feedback: 'Ja! *arbejde på* viser den igangværende proces.'
                    }
                ]
            },
            {
                id: 'ad_af',
                num: '2.8',
                title: 'Ad (gennem / langs) eller af (væk fra / kilde)?',
                svgType: 'ad_af',
                modes: [
                    {
                        key: 'ad',
                        label: 'ad (gennem / langs)',
                        sentence: 'Han går ud **ad** døren og hen **ad** vejen.',
                        why: 'Brug **ad** ved bevægelse *gennem* en åbning (dør, vindue) eller *langs* en rute (vej, trappe).'
                    },
                    {
                        key: 'af',
                        label: 'af (væk fra / kilde)',
                        sentence: 'Bordet er lavet **af** træ, og hun står **af** bussen.',
                        why: 'Brug **af** ved materiale, årsag (*træt af*) eller bevægelse *væk fra* noget (*tage jakken af*).'
                    }
                ],
                tasks: [
                    {
                        prompt: 'Katten kigger ud ___ vinduet.',
                        options: ['ad', 'af'],
                        optionModes: ['ad', 'af'],
                        correct: 0,
                        feedback: 'Rigtigt! Gennem en åbning (vinduet) → **ad**.'
                    },
                    {
                        prompt: 'Koppen er lavet ___ keramik.',
                        options: ['ad', 'af'],
                        optionModes: ['ad', 'af'],
                        correct: 1,
                        feedback: 'Præcis! Materiale/kilde bruger altid **af**.'
                    },
                    {
                        prompt: 'De cykler langs kysten og videre hen ___ landevejen.',
                        options: ['ad', 'af'],
                        optionModes: ['ad', 'af'],
                        correct: 0,
                        feedback: 'Flot! Bevægelse langs en vej/rute → **ad**.'
                    },
                    {
                        prompt: 'Han tager skoene ___ i entréen.',
                        options: ['ad', 'af'],
                        optionModes: ['ad', 'af'],
                        correct: 1,
                        feedback: 'Ja! Væk fra kroppen → **af**.'
                    },
                    {
                        prompt: 'Hun gik hurtigt op ___ trappen.',
                        options: ['ad', 'af'],
                        optionModes: ['ad', 'af'],
                        correct: 0,
                        feedback: 'Rigtigt! Langs/op gennem en rute (trappen) → **ad**.'
                    }
                ]
            },
            {
                id: 'nutids_r',
                num: '2.9',
                title: 'Nutids-r (forankret handling) eller navneform (ren idé)?',
                svgType: 'nutids_r',
                modes: [
                    {
                        key: 'nutid',
                        label: 'kører (-r = motor tændt)',
                        sentence: 'Han **kører** på arbejde hver morgen.',
                        why: 'Når handlingen faktisk foregår i nutid, er motoren tændt → **-r** på verbet (prøv med *spise/spiser*).'
                    },
                    {
                        key: 'inf',
                        label: 'at / vil køre (ren idé)',
                        sentence: 'Han vil **køre** på arbejde i morgen.',
                        why: 'Efter *at* eller modalverber (*vil, skal, kan, må*) står handlingen som en ren idé **uden -r**.'
                    }
                ],
                tasks: [
                    {
                        prompt: 'Bussen ___ hvert tiende minut.',
                        options: ['kører', 'køre'],
                        optionModes: ['nutid', 'inf'],
                        correct: 0,
                        feedback: 'Rigtigt! Nutid (ligesom *spiser*) → **kører** med -r.'
                    },
                    {
                        prompt: 'Jeg kan godt lide at ___ i regnvejr.',
                        options: ['cykler', 'cykle'],
                        optionModes: ['nutid', 'inf'],
                        correct: 1,
                        feedback: 'Præcis! Efter *at* står den rene idé uden -r → **cykle**.'
                    },
                    {
                        prompt: 'Hun ___ altid musik, mens hun laver mad.',
                        options: ['hører', 'høre'],
                        optionModes: ['nutid', 'inf'],
                        correct: 0,
                        feedback: 'Flot! Aktiv handling i nutid → **hører** med -r.'
                    },
                    {
                        prompt: 'Vi skal ___ nogle nye ord i dag.',
                        options: ['lærer', 'lære'],
                        optionModes: ['nutid', 'inf'],
                        correct: 1,
                        feedback: 'Ja! Efter *skal* står verbet uden -r → **lære**.'
                    },
                    {
                        prompt: 'Han ___ hurtigt, når han har travlt.',
                        options: ['kører', 'køre'],
                        optionModes: ['nutid', 'inf'],
                        correct: 0,
                        feedback: 'Rigtigt! Forankret i nutid (prøv *spiser*) → **kører**.'
                    }
                ]
            }
        ]
    },

    // =========================================================================
    // FLADE 3 · RUM, TID & PERSONER (7 stationer)
    // =========================================================================
    {
        id: 'flade3',
        num: 3,
        badge: '3 · Rum, tid & personer',
        title: 'Tæt på eller langt væk?',
        teaser: 'Æblet i kurven, skålen på bordet, kompasset i hånden — og sejlbåden langt ude i disen ved horisonten.',
        image: 'assets/grammatik_flade3_rum_tid.jpg',
        chips: ['i vs. på', 'denne vs. den', 'sin vs. hans', 'da vs. når'],
        pathLabels: ['I / på', 'Fokus', 'Nærhed', 'Der / det', 'Sin / hans', 'Tid', 'Høflighed', 'Drøm', 'Da / når', 'Før / inden'],
        stations: [
            {
                id: 'i_paa',
                num: '3.1',
                title: 'I (inden i) eller på (oven på)?',
                svgType: 'in_on',
                modes: [
                    {
                        key: 'i',
                        label: 'i (inden i)',
                        sentence: 'Æblet ligger **i** kurven.',
                        why: 'Brug **i**, når noget er omsluttet af et rum, en taske, et hus eller en by.'
                    },
                    {
                        key: 'paa',
                        label: 'på (oven på)',
                        sentence: 'Skålen står **på** bordet.',
                        why: 'Brug **på**, når noget hviler på en flade (bord, gulv, gade, ø).'
                    }
                ],
                tasks: [
                    {
                        prompt: 'Bogen ligger ___ bordet.',
                        options: ['i', 'på'],
                        optionModes: ['i', 'paa'],
                        correct: 1,
                        feedback: 'Rigtigt! Bordet er en flade → **på** bordet.'
                    },
                    {
                        prompt: 'Nøglerne ligger ___ tasken.',
                        options: ['i', 'på'],
                        optionModes: ['i', 'paa'],
                        correct: 0,
                        feedback: 'Præcis! Tasken omslutter nøglerne → **i** tasken.'
                    },
                    {
                        prompt: 'Hun bor ___ Aarhus.',
                        options: ['i', 'på'],
                        optionModes: ['i', 'paa'],
                        correct: 0,
                        feedback: 'Flot! Byer og lande bruger **i**.'
                    },
                    {
                        prompt: 'Der hænger et billede ___ væggen.',
                        options: ['i', 'på'],
                        optionModes: ['i', 'paa'],
                        correct: 1,
                        feedback: 'Ja! Væggen er en flade → **på** væggen.'
                    }
                ]
            },
            {
                id: 'praepositionsverber',
                num: '3.2',
                title: 'Direkte greb eller rettet fokus (på / til)?',
                svgType: 'focus_contact',
                modes: [
                    {
                        key: 'direct',
                        label: 'direkte greb',
                        sentence: 'Jeg **hører** musik i stuen.',
                        why: 'Uden forholdsord (*høre, se*) rammer indtrykket dig bare automatisk.'
                    },
                    {
                        key: 'focus',
                        label: 'rettet fokus (på / til)',
                        sentence: 'Jeg **lytter til** musikken.',
                        why: 'Et lille forholdsord (*lytte til, kigge på, tænke på*) retter din opmærksomhed som en projektør.'
                    }
                ],
                tasks: [
                    {
                        prompt: 'Hun kigger ___ billedet på væggen.',
                        options: ['på', 'i'],
                        optionModes: ['focus', 'direct'],
                        correct: 0,
                        feedback: 'Rigtigt! *kigge på* retter blikket mod fladen.'
                    },
                    {
                        prompt: 'Jeg lytter altid ___ radio om morgenen.',
                        options: ['til', 'på'],
                        optionModes: ['focus', 'direct'],
                        correct: 0,
                        feedback: 'Præcis! *lytte til* retter øret aktivt mod lyden.'
                    },
                    {
                        prompt: 'Vi venter ___ bussen ved stoppestedet.',
                        options: ['på', 'til'],
                        optionModes: ['focus', 'direct'],
                        correct: 0,
                        feedback: 'Flot! På dansk hedder det altid *vente på*.'
                    },
                    {
                        prompt: 'Jeg tænker ofte ___ min familie.',
                        options: ['på', 'i'],
                        optionModes: ['focus', 'direct'],
                        correct: 0,
                        feedback: 'Ja! *tænke på* retter tanken mod nogen.'
                    }
                ]
            },
            {
                id: 'denne_den',
                num: '3.3',
                title: 'Denne (tæt på) eller den (længere væk)?',
                svgType: 'near_far',
                modes: [
                    {
                        key: 'denne',
                        label: 'denne (tæt på)',
                        sentence: '**Denne** kop i min hånd er varm.',
                        why: '**denne / dette / disse** peger på noget helt tæt på dig — ofte inden for rækkevidde.'
                    },
                    {
                        key: 'den',
                        label: 'den (længere væk)',
                        sentence: '**Den** båd derude sejler hurtigt.',
                        why: '**den / det / de** peger ud i afstand — derovre eller længere væk.'
                    }
                ],
                tasks: [
                    {
                        prompt: '___ bog her i min hånd er rigtig god.',
                        options: ['Denne', 'Den derovre'],
                        optionModes: ['denne', 'den'],
                        correct: 0,
                        feedback: 'Rigtigt! Helt tæt på (en bog) → **Denne**.'
                    },
                    {
                        prompt: 'Se ___ hus derovre på den anden side af gaden!',
                        options: ['dette', 'det'],
                        optionModes: ['denne', 'den'],
                        correct: 1,
                        feedback: 'Præcis! Længere væk (et hus) → **det**.'
                    },
                    {
                        prompt: '___ æble her smager fantastisk.',
                        options: ['Dette', 'Den'],
                        optionModes: ['denne', 'den'],
                        correct: 0,
                        feedback: 'Flot! Et-ord tæt på → **Dette** æble.'
                    },
                    {
                        prompt: 'Hvem ejer ___ cykel derude ved porten?',
                        options: ['denne', 'den'],
                        optionModes: ['denne', 'den'],
                        correct: 1,
                        feedback: 'Ja! Længere væk → **den** cykel.'
                    }
                ]
            },
            {
                id: 'der_det',
                num: '3.4',
                title: 'Der (Pilen: et sted) eller det (Paraplyen: hele tilstanden)?',
                svgType: 'der_det',
                modes: [
                    {
                        key: 'der',
                        label: 'der (Pilen · nyt på et sted)',
                        sentence: '**Der** ligger en tung kuffert på gulvet.',
                        why: '**der** er Pilen: du peger på en konkret, ubestemt ting eller person på et bestemt sted (*på gulvet, i koppen, ude foran*).'
                    },
                    {
                        key: 'det',
                        label: 'det (Paraplyen · vejr / tilstand)',
                        sentence: '**Det** er solrigt og varmt i dag.',
                        why: '**det** er Paraplyen: du beskriver vejret, tiden, stemningen som helhed eller en vurdering (*Det er hyggeligt at…*).'
                    }
                ],
                bothCases: [
                    {
                        prompt: 'Husk din varme jakke, for ___ er koldt udenfor i dag.',
                        derExpl: 'Pilen (**der**): Du zoomer ind på det konkrete sted *udenfor*.',
                        detExpl: 'Paraplyen (**det**): Du beskriver vejret og temperaturen som generel tilstand.'
                    },
                    {
                        prompt: 'Tænd venligst lyset. ___ er meget mørkt herinde i stuen.',
                        derExpl: 'Pilen (**der**): Du fokuserer på det afgrænsede rum *herinde i stuen*.',
                        detExpl: 'Paraplyen (**det**): Du beskriver den generelle stemning/belysning omkring jer.'
                    },
                    {
                        prompt: 'Pas på i kælderen! ___ er mørkt under trappen.',
                        derExpl: 'Pilen (**der**): Du peger på et skarpt afgrænset punkt (*under trappen*) — her er **der** ekstra naturligt.',
                        detExpl: 'Paraplyen (**det**): Du beskriver tilstanden (at det er mørkt) generelt.'
                    },
                    {
                        prompt: 'I juli måned er ___ som regel rigtig varmt i Danmark.',
                        derExpl: 'Pilen (**der**): Du fokuserer på stedet (*i Danmark*).',
                        detExpl: 'Paraplyen (**det**): Du taler om sommervejret som helhed.'
                    }
                ],
                tasks: [
                    {
                        prompt: 'Pas på dine tæer! ___ ligger en tung kuffert på gulvet.',
                        options: ['Der', 'Det'],
                        optionModes: ['der', 'det'],
                        correct: 0,
                        feedback: 'Rigtigt! Pilen: en konkret fysisk ting (*en kuffert*) på et bestemt sted (*på gulvet*) → **Der**.'
                    },
                    {
                        prompt: 'Pas på din mund! ___ er meget varm kaffe i koppen.',
                        options: ['Der', 'Det'],
                        optionModes: ['der', 'det'],
                        correct: 0,
                        feedback: 'Præcis! Du zoomer ind på et bestemt sted (*i koppen*) og peger på kaffen dér → **Der**.'
                    },
                    {
                        prompt: 'Hvordan er vejret på din ferie? – ___ er meget solrigt og varmt.',
                        options: ['Der', 'Det'],
                        optionModes: ['der', 'det'],
                        correct: 1,
                        feedback: 'Ja! Paraplyen: vejret og den generelle tilstand → **Det**.'
                    },
                    {
                        prompt: 'Vi må ikke larme, for ___ sover et lille barn inde i soveværelset.',
                        options: ['der', 'det'],
                        optionModes: ['der', 'det'],
                        correct: 0,
                        feedback: 'Flot! Pilen: du introducerer en ny person (*et lille barn*) på et bestemt sted → **der**.'
                    },
                    {
                        prompt: '___ er rigtig hyggeligt at drikke kaffe sammen på altanen.',
                        options: ['Der', 'Det'],
                        optionModes: ['der', 'det'],
                        correct: 1,
                        feedback: 'Rigtigt! Paraplyen: en vurdering med *at + verbum* bruger altid **Det**.'
                    }
                ]
            },
            {
                id: 'sin_hans',
                num: '3.5',
                title: 'Sin (egen) eller hans (en andens)?',
                svgType: 'sin_hans',
                modes: [
                    {
                        key: 'sin',
                        label: 'sin (egen)',
                        sentence: 'Peter tager **sin** jakke på.',
                        why: '**sin / sit / sine** peger altid tilbage på sætningens eget subjekt (Peters egen jakke).'
                    },
                    {
                        key: 'hans',
                        label: 'hans (en andens)',
                        sentence: 'Peter tager **hans** jakke på.',
                        why: '**hans / hendes** peger væk til en anden person (en anden mands jakke).'
                    }
                ],
                tasks: [
                    {
                        prompt: 'Sara cykler på ___ egen cykel.',
                        options: ['sin', 'hendes'],
                        optionModes: ['sin', 'hans'],
                        correct: 0,
                        feedback: 'Rigtigt! Det er Saras egen cykel → **sin**.'
                    },
                    {
                        prompt: 'Omar har glemt ___ nøgle derhjemme. (Omars egen)',
                        options: ['sin', 'hans'],
                        optionModes: ['sin', 'hans'],
                        correct: 0,
                        feedback: 'Præcis! Peger tilbage på Omar → **sin**.'
                    },
                    {
                        prompt: 'Ali låner Peters bil. Han kører i ___ bil.',
                        options: ['sin', 'hans'],
                        optionModes: ['sin', 'hans'],
                        correct: 1,
                        feedback: 'Flot! Bilen tilhører Peter (en anden) → **hans**.'
                    },
                    {
                        prompt: 'Mette elsker ___ nye hus. (*et hus*, Mettes eget)',
                        options: ['sit', 'hendes'],
                        optionModes: ['sin', 'hans'],
                        correct: 0,
                        feedback: 'Ja! Et-ord + eget subjekt → **sit**.'
                    }
                ]
            },
            {
                id: 'verber_tider',
                num: '3.6',
                title: 'Førnutid (bro til nu) eller datid (lukket punkt)?',
                svgType: 'tense_bridge',
                modes: [
                    {
                        key: 'bro',
                        label: 'førnutid (bro til nu)',
                        sentence: 'Jeg **har boet** i Danmark i tre år.',
                        why: 'Brug **har/er + kort tillægsform**, når noget stadig gælder eller rækker ind i nuet.'
                    },
                    {
                        key: 'punkt',
                        label: 'datid (lukket punkt)',
                        sentence: 'Jeg **boede** i Odense i 2020.',
                        why: 'Brug **datid**, når tidspunktet er afsluttet (*i går, sidste år, i 2020*).'
                    }
                ],
                tasks: [
                    {
                        prompt: 'I går ___ jeg en lang tur i parken.',
                        options: ['gik', 'har gået'],
                        optionModes: ['punkt', 'bro'],
                        correct: 0,
                        feedback: 'Rigtigt! *I går* er et lukket tidspunkt → datid (**gik**).'
                    },
                    {
                        prompt: 'Jeg ___ allerede drukket to kopper kaffe i dag.',
                        options: ['drak', 'har'],
                        optionModes: ['punkt', 'bro'],
                        correct: 1,
                        feedback: 'Præcis! *i dag* er ikke slut endnu → førnutid (**har** drukket).'
                    },
                    {
                        prompt: 'Sidste sommer ___ vi på Bornholm.',
                        options: ['var', 'har været'],
                        optionModes: ['punkt', 'bro'],
                        correct: 0,
                        feedback: 'Flot! *Sidste sommer* er afsluttet → datid (**var**).'
                    },
                    {
                        prompt: 'Hun ___ lært meget dansk i år.',
                        options: ['lærte', 'har'],
                        optionModes: ['punkt', 'bro'],
                        correct: 1,
                        feedback: 'Ja! *i år* er stadig i gang → førnutid (**har** lært).'
                    }
                ]
            },
            {
                id: 'social_deiksis',
                num: '3.7',
                title: 'Direkte (nutid) eller ekstra høflig (datid)?',
                svgType: 'politeness',
                modes: [
                    {
                        key: 'direkte',
                        label: 'kan du … (direkte)',
                        sentence: '**Kan** du åbne vinduet?',
                        why: 'Nutid (*kan, vil*) er direkte, ligefrem og naturlig blandt venner.'
                    },
                    {
                        key: 'hoeflig',
                        label: 'kunne du … (blød bue)',
                        sentence: '**Kunne** du måske åbne vinduet?',
                        why: 'Datid (*kunne, ville*) skaber blid afstand og gør en bøn ekstra høflig.'
                    }
                ],
                tasks: [
                    {
                        prompt: 'På et kontor til en fremmed: «Undskyld, ___ du hjælpe mig et øjeblik?»',
                        options: ['kunne', 'skal'],
                        optionModes: ['hoeflig', 'direkte'],
                        correct: 0,
                        feedback: 'Rigtigt! **kunne** gør forespørgslen blød og høflig.'
                    },
                    {
                        prompt: 'I en café (høflig bestilling): «Jeg ___ gerne bestille en kop te.»',
                        options: ['ville', 'skal'],
                        optionModes: ['hoeflig', 'direkte'],
                        correct: 0,
                        feedback: 'Præcis! **ville gerne** (eller *vil gerne*) lyder venligt og høfligt.'
                    },
                    {
                        prompt: 'Hvilket spørgsmål lyder mest blødt og hensynsfuldt?',
                        options: ['Kunne vi måske flytte mødet?', 'Flyt mødet nu!'],
                        optionModes: ['hoeflig', 'direkte'],
                        correct: 0,
                        feedback: 'Flot! Datid (**Kunne**) + *måske* skaber en venlig bue.'
                    },
                    {
                        prompt: 'Til en god ven ved bordet: «___ du lige række mig saltet?»',
                        options: ['Kan', 'Skulle'],
                        optionModes: ['direkte', 'hoeflig'],
                        correct: 0,
                        feedback: 'Ja! Blandt venner er direkte **Kan** helt naturligt.'
                    }
                ]
            },
            {
                id: 'hypotese_datid',
                num: '3.8',
                title: 'Virkelighed (nutid) eller ønske / drøm (datid)?',
                svgType: 'real_dream',
                modes: [
                    {
                        key: 'real',
                        label: 'hvis jeg har (plan)',
                        sentence: 'Hvis jeg **har** tid i morgen, kommer jeg.',
                        why: 'Nutid efter *hvis* betyder, at det sagtens kan ske i virkeligheden.'
                    },
                    {
                        key: 'dream',
                        label: 'hvis jeg havde (drøm)',
                        sentence: 'Hvis jeg **havde** en million, ville jeg rejse.',
                        why: 'Datid efter *hvis* (+ *ville/kunne*) løfter os væk fra nuet ind i en drøm eller hypotese.'
                    }
                ],
                tasks: [
                    {
                        prompt: 'Hvis det ___ i morgen, tager jeg regnjakke på. (realistisk)',
                        options: ['regner', 'regnede'],
                        optionModes: ['real', 'dream'],
                        correct: 0,
                        feedback: 'Rigtigt! En realistisk plan bruger nutid: **regner**.'
                    },
                    {
                        prompt: 'Hvis jeg ___ mere fri, ville jeg læse flere bøger. (ønske)',
                        options: ['har', 'havde'],
                        optionModes: ['real', 'dream'],
                        correct: 1,
                        feedback: 'Præcis! En drøm bruger datid: **havde** + *ville*.'
                    },
                    {
                        prompt: 'Hvis jeg vandt i lotto, ___ jeg købe et hus ved vandet.',
                        options: ['vil', 'ville'],
                        optionModes: ['real', 'dream'],
                        correct: 1,
                        feedback: 'Flot! Datid (*vandt*) følges af **ville**.'
                    },
                    {
                        prompt: 'Hvis bussen ___ til tiden, når vi toget. (plan)',
                        options: ['kommer', 'kom'],
                        optionModes: ['real', 'dream'],
                        correct: 0,
                        feedback: 'Ja! En helt konkret hverdagsplan → **kommer**.'
                    }
                ]
            },
            {
                id: 'da_naar',
                num: '3.9',
                title: 'Da (1 gang i fortiden) eller når (vane / fremtid)?',
                svgType: 'da_naar',
                modes: [
                    {
                        key: 'da',
                        label: 'da (1 gang i fortiden)',
                        sentence: '**Da** jeg flyttede til Danmark i 2022, regnede det.',
                        why: 'Brug **da** om én bestemt, afsluttet begivenhed eller periode i fortiden.'
                    },
                    {
                        key: 'naar',
                        label: 'når (vane / fremtid)',
                        sentence: '**Når** det regner, tager jeg altid min regnjakke på.',
                        why: 'Brug **når** om noget, der gentager sig (hver gang), eller noget i fremtiden.'
                    }
                ],
                tasks: [
                    {
                        prompt: '___ jeg var barn, boede vi tæt på skoven.',
                        options: ['Da', 'Når'],
                        optionModes: ['da', 'naar'],
                        correct: 0,
                        feedback: 'Rigtigt! Én samlet periode i fortiden (din barndom) → **Da**.'
                    },
                    {
                        prompt: '___ vækkeuret ringer om morgenen, står jeg straks op.',
                        options: ['Da', 'Når'],
                        optionModes: ['da', 'naar'],
                        correct: 1,
                        feedback: 'Præcis! Det sker hver morgen (gentagen vane) → **Når**.'
                    },
                    {
                        prompt: 'Jeg ringer til dig, ___ jeg kommer hjem i aften.',
                        options: ['da', 'når'],
                        optionModes: ['da', 'naar'],
                        correct: 1,
                        feedback: 'Flot! Noget der sker i fremtiden → **når**.'
                    },
                    {
                        prompt: '___ vi ankom til stationen i går, var toget lige kørt.',
                        options: ['Da', 'Når'],
                        optionModes: ['da', 'naar'],
                        correct: 0,
                        feedback: 'Ja! Én konkret begivenhed i går → **Da**.'
                    },
                    {
                        prompt: '___ vi har fri i weekenden, bager vi ofte boller.',
                        options: ['Da', 'Når'],
                        optionModes: ['da', 'naar'],
                        correct: 1,
                        feedback: 'Rigtigt! En tilbagevendende vane → **Når**.'
                    }
                ]
            },
            {
                id: 'foer_inden',
                num: '3.10',
                title: 'Før (rækkefølge A → B) eller inden (deadline-ramme)?',
                svgType: 'foer_inden',
                modes: [
                    {
                        key: 'foer',
                        label: 'før (rækkefølge)',
                        sentence: 'Hun kom **før** mig til mødet.',
                        why: 'Brug **før**, når du sammenligner rækkefølgen mellem to ting eller personer (modsat *efter*).'
                    },
                    {
                        key: 'inden',
                        label: 'inden (deadline-ramme)',
                        sentence: 'Du skal sende mailen **inden** klokken tolv.',
                        why: 'Brug **inden** om en grænse eller tidsramme i fremtiden, du skal nå noget indenfor.'
                    }
                ],
                tasks: [
                    {
                        prompt: 'Vi skal være færdige med opgaven ___ fredag eftermiddag.',
                        options: ['før', 'inden'],
                        optionModes: ['foer', 'inden'],
                        correct: 1,
                        feedback: 'Rigtigt! En deadline/tidsramme i fremtiden → **inden**.'
                    },
                    {
                        prompt: 'Min bror kom hjem ___ mig i går aftes.',
                        options: ['før', 'inden'],
                        optionModes: ['foer', 'inden'],
                        correct: 0,
                        feedback: 'Præcis! Rækkefølge mellem to personer (modsat *efter*) → **før**.'
                    },
                    {
                        prompt: 'Husk at slukke lyset, ___ du går hjem.',
                        options: ['inden', 'efter'],
                        optionModes: ['inden', 'foer'],
                        correct: 0,
                        feedback: 'Flot! En fremtidig grænse → **inden** (her kan *før* også bruges, men *inden* markerer rammen tydeligt).'
                    },
                    {
                        prompt: 'Jeg har aldrig prøvet det ___.',
                        options: ['før', 'inden'],
                        optionModes: ['foer', 'inden'],
                        correct: 0,
                        feedback: 'Ja! «tidligere i mit liv» hedder altid **før**.'
                    },
                    {
                        prompt: 'Toget kører ___ fem minutter — skynd dig!',
                        options: ['før', 'inden'],
                        optionModes: ['foer', 'inden'],
                        correct: 1,
                        feedback: 'Rigtigt! En tidsgrænse fremad (*inden fem minutter*) → **inden**.'
                    }
                ]
            }
        ]
    },

    // =========================================================================
    // FLADE 4 · HOLDNING & VILJE (4 stationer)
    // =========================================================================
    {
        id: 'flade4',
        num: 4,
        badge: '4 · Holdning & vilje',
        title: 'Hvor sikker er jeg?',
        teaser: 'Fra fast klippegrund og et friskt æble i sollys — ud mod tågen på broen, hvor man kun gætter og håber.',
        image: 'assets/grammatik_flade4_holdning_vilje.jpg',
        chips: ['synes vs. tror', 'skal · vil · må · kan', 'sikkert vs. måske', 'jo · nok · vel'],
        pathLabels: ['Mening/gæt', 'Vilje/pligt', 'Sikkerhed', 'Småord'],
        stations: [
            {
                id: 'sindets_sansning',
                num: '4.1',
                title: 'Synes (oplevet mening) eller tror (gæt)?',
                svgType: 'taste_guess',
                modes: [
                    {
                        key: 'synes',
                        label: 'synes (mening)',
                        sentence: 'Jeg **synes**, at æblet smager skønt.',
                        why: 'Brug **synes**, når du har smagt, set eller oplevet det selv — din personlige vurdering.'
                    },
                    {
                        key: 'tror',
                        label: 'tror (gæt)',
                        sentence: 'Jeg **tror**, det bliver regn i morgen.',
                        why: 'Brug **tror**, når du gætter på noget, du ikke kan vide med sikkerhed.'
                    }
                ],
                tasks: [
                    {
                        prompt: 'Jeg ___ at filmen i aftes var virkelig god.',
                        options: ['synes', 'tror'],
                        optionModes: ['synes', 'tror'],
                        correct: 0,
                        feedback: 'Rigtigt! Du så filmen selv → personlig mening = **synes**.'
                    },
                    {
                        prompt: 'Jeg ___ at toget kommer om fem minutter.',
                        options: ['synes', 'tror'],
                        optionModes: ['synes', 'tror'],
                        correct: 1,
                        feedback: 'Præcis! Du gætter på et faktum → **tror**.'
                    },
                    {
                        prompt: 'Hvad ___ du om min nye jakke?',
                        options: ['synes', 'tror'],
                        optionModes: ['synes', 'tror'],
                        correct: 0,
                        feedback: 'Flot! Du spørger om smag og vurdering → **synes**.'
                    },
                    {
                        prompt: 'Jeg ___ han bor i Aarhus, men jeg er ikke sikker.',
                        options: ['synes', 'tror'],
                        optionModes: ['synes', 'tror'],
                        correct: 1,
                        feedback: 'Ja! Usikkert gæt → **tror**.'
                    }
                ]
            },
            {
                id: 'modalverbernes_pres',
                num: '4.2',
                title: 'Skal, vil, må og kan',
                svgType: 'modal_force',
                modes: [
                    {
                        key: 'skal',
                        label: 'skal (pligt)',
                        sentence: 'Jeg **skal** møde klokken otte.',
                        why: '**skal** er en aftale, plan eller pligt udefra.'
                    },
                    {
                        key: 'vil',
                        label: 'vil (ønske)',
                        sentence: 'Jeg **vil** gerne lære dansk.',
                        why: '**vil** kommer indefra — din egen vilje og lyst.'
                    },
                    {
                        key: 'maa',
                        label: 'må (lov)',
                        sentence: 'Her **må** man ikke ryge.',
                        why: '**må** handler om tilladelse og regler (åben eller lukket port).'
                    },
                    {
                        key: 'kan',
                        label: 'kan (evne)',
                        sentence: 'Hun **kan** cykle uden hænder.',
                        why: '**kan** viser evne eller mulighed.'
                    }
                ],
                tasks: [
                    {
                        prompt: 'Undskyld, ___ jeg låne din blyant?',
                        options: ['må', 'skal'],
                        optionModes: ['maa', 'skal'],
                        correct: 0,
                        feedback: 'Rigtigt! Du beder om tilladelse → **må**.'
                    },
                    {
                        prompt: 'Jeg ___ desværre gå nu, for mit tog kører om ti minutter.',
                        options: ['skal', 'kan'],
                        optionModes: ['skal', 'kan'],
                        correct: 0,
                        feedback: 'Præcis! En fast aftale/nødvendighed → **skal**.'
                    },
                    {
                        prompt: 'Han ___ tale tre sprog flydende.',
                        options: ['kan', 'må'],
                        optionModes: ['kan', 'maa'],
                        correct: 0,
                        feedback: 'Flot! En evne → **kan**.'
                    },
                    {
                        prompt: 'Jeg ___ gerne have en kop kaffe, tak.',
                        options: ['vil', 'skal'],
                        optionModes: ['vil', 'skal'],
                        correct: 0,
                        feedback: 'Ja! Dit eget ønske → **vil** gerne.'
                    }
                ]
            },
            {
                id: 'fundamentets_fasthed',
                num: '4.3',
                title: 'Hvor sikker er du? (sikkert · formentlig · måske)',
                svgType: 'certainty_scale',
                modes: [
                    {
                        key: 'sikkert',
                        label: 'sikkert (fast)',
                        sentence: 'Han kommer **sikkert** til tiden.',
                        why: '**sikkert** (og *selvfølgelig*) står på fast klippegrund — høj sikkerhed.'
                    },
                    {
                        key: 'formentlig',
                        label: 'formentlig (ret sikker)',
                        sentence: 'Det regner **formentlig** i eftermiddag.',
                        why: '**formentlig** (og *sandsynligvis*) ligger midt på skalaen — mere ja end nej.'
                    },
                    {
                        key: 'maaske',
                        label: 'måske (åben)',
                        sentence: 'Vi ses **måske** på lørdag.',
                        why: '**måske** holder døren helt åben (ca. 50/50).'
                    }
                ],
                tasks: [
                    {
                        prompt: 'Hun elsker kaffe — hun siger ___ ja til en kop! (meget sikker)',
                        options: ['sikkert', 'næppe'],
                        optionModes: ['sikkert', 'maaske'],
                        correct: 0,
                        feedback: 'Rigtigt! Høj vished → **sikkert**.'
                    },
                    {
                        prompt: 'Jeg ved det ikke endnu — ___ kommer jeg forbi i aften.',
                        options: ['Måske', 'Selvfølgelig'],
                        optionModes: ['maaske', 'sikkert'],
                        correct: 0,
                        feedback: 'Præcis! Helt åben mulighed → **Måske**.'
                    },
                    {
                        prompt: 'Skyerne er mørke, så det regner ___ om lidt. (overvejende sandsynligt)',
                        options: ['formentlig', 'aldrig'],
                        optionModes: ['formentlig', 'maaske'],
                        correct: 0,
                        feedback: 'Flot! Gode tegn, men ikke 100 % → **formentlig**.'
                    },
                    {
                        prompt: 'Hvis *måske* står på Plads 1: «Måske ___ vi i biografen.»',
                        options: ['går', 'vi går'],
                        optionModes: ['maaske', 'sikkert'],
                        correct: 0,
                        feedback: 'Ja! Husk V2 efter *Måske* forrest: **Måske går vi…**'
                    }
                ]
            },
            {
                id: 'evidensens_kilde',
                num: '4.4',
                title: 'Småord: jo, nok, vel og vist',
                svgType: 'particles',
                modes: [
                    {
                        key: 'jo',
                        label: 'jo (ved vi)',
                        sentence: 'Det er **jo** søndag i dag!',
                        why: '**jo** peger på noget, som I begge allerede ved.'
                    },
                    {
                        key: 'nok',
                        label: 'nok (ro på)',
                        sentence: 'Det skal **nok** gå godt!',
                        why: '**nok** beroliger og siger: «Jeg er ret tryg ved det.»'
                    },
                    {
                        key: 'vel',
                        label: 'vel (enig?)',
                        sentence: 'Du kommer **vel** med til festen?',
                        why: '**vel** søger en venlig bekræftelse fra den anden.'
                    },
                    {
                        key: 'vist',
                        label: 'vist (usikkert)',
                        sentence: 'Butikken lukker **vist** klokken seks.',
                        why: '**vist** viser, at du kun mener at huske det — ikke helt sikker.'
                    }
                ],
                tasks: [
                    {
                        prompt: 'Du behøver ikke være nervøs — det skal ___ gå fint!',
                        options: ['nok', 'vist'],
                        optionModes: ['nok', 'vist'],
                        correct: 0,
                        feedback: 'Rigtigt! **nok** giver ro og trøst.'
                    },
                    {
                        prompt: 'Vi kan ikke handle nu — det er ___ helligdag i dag!',
                        options: ['jo', 'vist'],
                        optionModes: ['jo', 'vist'],
                        correct: 0,
                        feedback: 'Præcis! Noget I begge ved → **jo**.'
                    },
                    {
                        prompt: 'Jeg husker det ikke helt, men han bor ___ i Odense.',
                        options: ['vist', 'jo'],
                        optionModes: ['vist', 'jo'],
                        correct: 0,
                        feedback: 'Flot! Usikker hukommelse → **vist**.'
                    },
                    {
                        prompt: 'Du har ___ husket dine nøgler? (søger bekræftelse)',
                        options: ['vel', 'vist'],
                        optionModes: ['vel', 'vist'],
                        correct: 0,
                        feedback: 'Ja! Venligt tjek → **vel**.'
                    }
                ]
            }
        ]
    },

    // =========================================================================
    // FLADE 5 · SAMMENHÆNG & ORDSTILLING (4 stationer)
    // =========================================================================
    {
        id: 'flade5',
        num: 5,
        badge: '5 · Sammenhæng & ordstilling',
        title: 'Hvorfor sker det?',
        teaser: 'Broen der forbinder to bredder, cyklisten der trodser vinden — og skillevejen, hvor du vælger retning.',
        image: 'assets/grammatik_flade5_sammenhaeng.jpg',
        chips: ['verbet på plads 2', 'derfor vs. fordi', 'selvom … alligevel', 'hvis vs. eller'],
        pathLabels: ['Rytme (V2)', 'Årsag/følge', 'Modstand', 'Betingelse/valg'],
        stations: [
            {
                id: 'saetningsdansen',
                num: '5.1',
                title: 'Verbet på plads 2 (V2)',
                svgType: 'v2_anchor',
                modes: [
                    {
                        key: 'normal',
                        label: 'Jeg cykler i dag',
                        sentence: '**Jeg** **cykler** på arbejde i dag.',
                        why: 'Når personen står på Plads 1, står verbet roligt lige bagefter på Plads 2.'
                    },
                    {
                        key: 'inv',
                        label: 'I dag cykler jeg',
                        sentence: '**I dag** **cykler** **jeg** på arbejde.',
                        why: 'Sætter du tid eller sted på Plads 1, bliver verbet stående på Plads 2 — og *jeg* hopper om bagved.'
                    }
                ],
                tasks: [
                    {
                        prompt: 'I morgen ___ jeg til møde klokken ni.',
                        options: ['skal', 'jeg skal'],
                        optionModes: ['inv', 'normal'],
                        correct: 0,
                        feedback: 'Rigtigt! Verbet (**skal**) står altid på Plads 2 efter *I morgen*.'
                    },
                    {
                        prompt: 'Hvilken sætning har rigtig V2-ordstilling?',
                        options: ['På lørdag besøger vi min søster.', 'På lørdag vi besøger min søster.'],
                        optionModes: ['inv', 'normal'],
                        correct: 0,
                        feedback: 'Præcis! *På lørdag* (1) + **besøger** (2) + *vi* (3).'
                    },
                    {
                        prompt: 'Efter arbejde ___ han ofte i parken.',
                        options: ['løber', 'han løber'],
                        optionModes: ['inv', 'normal'],
                        correct: 0,
                        feedback: 'Flot! *Efter arbejde* står på Plads 1 → **løber** på Plads 2.'
                    },
                    {
                        prompt: 'Når det regner, ___ jeg bussen.',
                        options: ['tager', 'jeg tager'],
                        optionModes: ['inv', 'normal'],
                        correct: 0,
                        feedback: 'Ja! Hele *Når det regner* er Plads 1 → **tager** på Plads 2.'
                    }
                ]
            },
            {
                id: 'uhindret_fremdrift',
                num: '5.2',
                title: 'Derfor (frem mod følge) eller fordi (tilbage til grund)?',
                svgType: 'cause_effect',
                modes: [
                    {
                        key: 'derfor',
                        label: 'derfor → følge',
                        sentence: 'Det regner. **Derfor** tager jeg bussen.',
                        why: '**Derfor** peger frem mod resultatet — og udløser V2 (*Derfor tager jeg*).'
                    },
                    {
                        key: 'fordi',
                        label: 'fordi ← grund',
                        sentence: 'Jeg tager bussen, **fordi** det regner.',
                        why: '**fordi** forklarer grunden bagefter (husk: *ikke* står før verbet efter *fordi*).'
                    }
                ],
                tasks: [
                    {
                        prompt: 'Bussen var aflyst. ___ tog jeg cyklen.',
                        options: ['Derfor', 'Fordi'],
                        optionModes: ['derfor', 'fordi'],
                        correct: 0,
                        feedback: 'Rigtigt! Først grunden, så følgen med **Derfor** + V2.'
                    },
                    {
                        prompt: 'Jeg bliver hjemme i dag, ___ jeg har feber.',
                        options: ['derfor', 'fordi'],
                        optionModes: ['derfor', 'fordi'],
                        correct: 1,
                        feedback: 'Præcis! Grunden kommer til sidst → **fordi**.'
                    },
                    {
                        prompt: 'Hvilken sætning placerer **ikke** rigtigt efter **fordi**?',
                        options: ['Jeg kom ikke, fordi jeg ikke havde tid.', 'Jeg kom ikke, fordi jeg havde ikke tid.'],
                        optionModes: ['fordi', 'derfor'],
                        correct: 0,
                        feedback: 'Flot! Efter *fordi* hopper *ikke* ind før verbet: *fordi jeg **ikke havde***.'
                    },
                    {
                        prompt: 'Han øver sig hver dag. ___ taler han godt dansk.',
                        options: ['Derfor', 'Fordi'],
                        optionModes: ['derfor', 'fordi'],
                        correct: 0,
                        feedback: 'Ja! Resultatet til sidst → **Derfor**.'
                    }
                ]
            },
            {
                id: 'kraft_mod_modstand',
                num: '5.3',
                title: 'Men (muren) eller selvom … alligevel (gennembrud)?',
                svgType: 'wall_breakthrough',
                modes: [
                    {
                        key: 'men',
                        label: 'men (muren)',
                        sentence: 'Jeg ville cykle, **men** dækket var fladt.',
                        why: '**men** sætter en tydelig modkraft eller forhindring op mod planen.'
                    },
                    {
                        key: 'selvom',
                        label: 'selvom … alligevel',
                        sentence: '**Selvom** det blæser, cykler jeg **alligevel**.',
                        why: '**Selvom** viser muren, mens **alligevel** viser, at du bryder igennem den.'
                    }
                ],
                tasks: [
                    {
                        prompt: '___ det regner meget, går vi en tur alligevel.',
                        options: ['Selvom', 'Men'],
                        optionModes: ['selvom', 'men'],
                        correct: 0,
                        feedback: 'Rigtigt! **Selvom** indleder forhindringen forrest.'
                    },
                    {
                        prompt: 'Jeg vil gerne lave kaffe, ___ vi har ikke mere mælk.',
                        options: ['men', 'alligevel'],
                        optionModes: ['men', 'selvom'],
                        correct: 0,
                        feedback: 'Præcis! Manglende mælk stopper planen → **men**.'
                    },
                    {
                        prompt: 'Hun var meget træt. Hun gik ___ med til festen.',
                        options: ['alligevel', 'men'],
                        optionModes: ['selvom', 'men'],
                        correct: 0,
                        feedback: 'Flot! Gennembrud på trods af træthed → **alligevel**.'
                    },
                    {
                        prompt: 'Selvom opgaven var svær, ___ jeg den færdig.',
                        options: ['gjorde', 'jeg gjorde'],
                        optionModes: ['selvom', 'men'],
                        correct: 0,
                        feedback: 'Ja! V2 efter *Selvom…*-sætningen: **gjorde** jeg.'
                    }
                ]
            },
            {
                id: 'valg_skilleveje',
                num: '5.4',
                title: 'Hvis (betingelse) eller eller (valg)?',
                svgType: 'branch_choice',
                modes: [
                    {
                        key: 'hvis',
                        label: 'hvis … så …',
                        sentence: '**Hvis** solen skinner, går vi i parken.',
                        why: '**Hvis** sætter en betingelse op — når betingelsen opfyldes, sker næste del.'
                    },
                    {
                        key: 'eller',
                        label: 'eller (skillevej)',
                        sentence: 'Vil du have kaffe **eller** te?',
                        why: '**eller** viser to åbne veje ved en skillevej.'
                    }
                ],
                tasks: [
                    {
                        prompt: '___ du har tid på fredag, kan vi drikke kaffe.',
                        options: ['Hvis', 'Eller'],
                        optionModes: ['hvis', 'eller'],
                        correct: 0,
                        feedback: 'Rigtigt! En betingelse → **Hvis**.'
                    },
                    {
                        prompt: 'Tager du bussen ___ cyklen på arbejde?',
                        options: ['hvis', 'eller'],
                        optionModes: ['hvis', 'eller'],
                        correct: 1,
                        feedback: 'Præcis! Et valg mellem to muligheder → **eller**.'
                    },
                    {
                        prompt: 'Hvis vi ikke skynder os, ___ vi bussen.',
                        options: ['misser', 'vi misser'],
                        optionModes: ['hvis', 'eller'],
                        correct: 0,
                        feedback: 'Flot! Husk V2 efter *Hvis…*: **misser** vi.'
                    },
                    {
                        prompt: 'Vi kan spise hjemme ___ gå på café.',
                        options: ['hvis', 'eller'],
                        optionModes: ['hvis', 'eller'],
                        correct: 1,
                        feedback: 'Ja! To valgmuligheder → **eller**.'
                    }
                ]
            }
        ]
    }
];

export function findDanishSansningTarget(subPath) {
    if (!subPath) return null;
    const rawParts = String(subPath).toLowerCase().trim().split('/').filter(Boolean);
    if (!rawParts.length) return null;

    // Realm-level aliases
    const realmAlias = {
        flade1: 0, substans: 0, flade1_substans: 0, sansning_flade1: 0, sansning_substans: 0,
        flade2: 1, dynamik: 1, flade1_dynamik: 1, flade2_dynamik: 1, sansning_flade2: 1,
        flade3: 2, rum_tid: 2, flade2_rum_tid: 2, flade3_rum_tid: 2, sansning_flade3: 2,
        flade4: 3, modalitet: 3, flade3_modalitet: 3, flade4_modalitet: 3, sansning_flade4: 3,
        flade5: 4, tekstflow: 4, flow: 4, flade4_flow: 4, flade5_flow: 4, sansning_flade5: 4
    };

    // Station-level aliases
    const stationAlias = {
        form_masse: 'meget_mange',
        station1: 'vaere_blive',
        station1_2: 'stof_enhed',
        sansning_praefikser: 'praefikser'
    };

    const openOverfoert = rawParts.includes('overfoert');
    const openDerDetBegge = rawParts.includes('begge');
    const bestemthedPanel = rawParts.includes('historier')
        ? 'historier'
        : (rawParts.includes('byg') ? 'byg' : null);
    const p0 = rawParts[0];
    const p1 = rawParts[1] && !['overfoert', 'historier', 'byg', 'begge'].includes(rawParts[1]) ? rawParts[1] : null;

    if (p0 in realmAlias) {
        const rIdx = realmAlias[p0];
        if (!p1) return { realmIdx: rIdx, stationIdx: 0, openOverfoert, bestemthedPanel, openDerDetBegge };
        const norm1 = stationAlias[p1] || p1.replace(/^sansning_/, '');
        const sIdx = DANSK_SANSNING_REALMS[rIdx].stations.findIndex((st) => st.id === norm1 || st.num === norm1);
        return { realmIdx: rIdx, stationIdx: sIdx >= 0 ? sIdx : 0, openOverfoert, bestemthedPanel, openDerDetBegge };
    }

    const norm = stationAlias[p0] || p0.replace(/^sansning_/, '');
    for (let r = 0; r < DANSK_SANSNING_REALMS.length; r++) {
        const idx = DANSK_SANSNING_REALMS[r].stations.findIndex((st) => st.id === norm || st.num === norm);
        if (idx >= 0) return { realmIdx: r, stationIdx: idx, openOverfoert, bestemthedPanel, openDerDetBegge };
    }
    return null;
}
