/**
 * sansning_slim_config.js
 * Slank @andersen-konfiguration (jargonfri titler, korte knapper og hurtige "Prøv selv"-opgaver)
 * for alle 20 stationer i Hovedflade 1–4 i "Grammatik og min sansning af verden".
 */
export const SANSNING_SLIM_OVERRIDES = {
    // HOVEDFLADE 1: Ting & form
    '1.1': {
        title: 'Uden artikel eller med en / et?',
        btnLabels: ['Stof (kaffe · mel)', 'Tællelig ting (en kop)'],
        quickTasks: [
            {
                prompt: 'Jeg drikker ___ hver morgen.',
                options: ['kaffe', 'en kaffe-vand'],
                correct: 0,
                targetMode: 0,
                ok: 'Rigtigt — stof og drikke uden beholder står uden artikel (kaffe).',
                no: 'Stof i almindelighed står uden artikel: »kaffe«.'
            },
            {
                prompt: 'Må jeg få ___ kaffe?',
                options: ['en kop', 'kop'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt — en kop er en fast, tællelig ting → »en kop«.',
                no: 'Når tingen har fast form og kan tælles, bruges »en / et«.'
            }
        ]
    },
    '1.2': {
        title: 'Stof (meget) eller antal (mange)?',
        btnLabels: ['Stof (meget · uden artikel)', 'Antal (mange · en / et)'],
        quickTasks: [
            {
                prompt: 'Vi spiser ___ fisk om ugen.',
                options: ['meget', 'mange'],
                correct: 0,
                targetMode: 0,
                ok: 'Rigtigt — her er fisk mad/stof (ikke talte enkeltfisk) → »meget«.',
                no: 'Brug »meget« ved stof/mad i ental — og »mange« ved tælleligt flertal.'
            },
            {
                prompt: 'Der svømmer ___ fisk i søen.',
                options: ['meget', 'mange'],
                correct: 1,
                targetMode: 1,
                ok: 'Rigtigt — her tænker vi på enkelte fisk, der kan tælles → »mange«.',
                no: 'Når du kan tælle dem én for én, bruges »mange«.'
            }
        ]
    },
    '1.3': {
        title: 'Nyt (en kop) eller kendt (koppen)?',
        btnLabels: ['Nyt (en kop · stole)', 'Kendt (koppen · stolene)'],
        quickTasks: [
            {
                prompt: 'Jeg købte ___ i går. ___ står på bordet.',
                options: ['en kop … Koppen', 'koppen … En kop'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt — først ny (en kop), derefter kendt (Koppen).',
                no: 'Første gang noget nævnes er det ubestemt (en kop); næste gang bestemt (Koppen).'
            },
            {
                prompt: 'Kan du række mig ___ på bordet?',
                options: ['koppen', 'en koppen'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt — vi ved præcis hvilken kop → »koppen«.',
                no: 'I bestemt form flytter »-en« bag på ordet (koppen) — aldrig begge dele.'
            }
        ]
    },
    '1.4': {
        title: 'Huset eller det røde hus?',
        btnLabels: ['Uden adjektiv (huset)', 'Med adjektiv (det røde hus)'],
        quickTasks: [
            {
                prompt: 'Sæt »rød« foran »huset«:',
                options: ['det røde hus', 'det røde huset'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt — dansk markerer ikke bestemthed to gange (det røde hus).',
                no: 'Når et adjektiv kommer foran, falder »-et« af bagpå: »det røde hus«.'
            },
            {
                prompt: 'Sæt »varm« foran »koppen«:',
                options: ['den varme kop', 'den varme koppen'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt — »den varme kop« (uden »-en« på kop).',
                no: 'Efter »den« + adjektiv på »-e« står navneordet uden endelse: »den varme kop«.'
            }
        ]
    },
    '1.5': {
        title: 'Handling (at træne) eller ting (træning)?',
        btnLabels: ['Handling (at træne)', 'Navneord (træning)'],
        quickTasks: [
            {
                prompt: 'Jeg kan godt lide ___ i skoven.',
                options: ['at løbe', 'løbning'],
                correct: 0,
                targetMode: 0,
                ok: 'Rigtigt — efter »kan godt lide« bruger vi en handling: »at løbe«.',
                no: 'Her beskrives selve aktiviteten → brug »at + verbum«.'
            },
            {
                prompt: 'Efter ___ drikker jeg meget vand.',
                options: ['træningen', 'at træne'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt — efter forholdsordet »Efter« passer navneordet »træningen«.',
                no: 'Her taler vi om træningen som en fast begivenhed/ting → »træningen«.'
            }
        ]
    },

    // HOVEDFLADE 2: Ro & bevægelse
    '2.1': {
        title: 'Er (tilstand) eller bliver (skift)?',
        btnLabels: ['Tilstand (er)', 'Forandring (bliver)'],
        quickTasks: [
            {
                prompt: 'Kaffen ___ varm lige nu.',
                options: ['er', 'bliver'],
                correct: 0,
                targetMode: 0,
                ok: 'Rigtigt — tilstanden er allerede varm lige nu → »er«.',
                no: 'Brug »er« om en fast tilstand lige nu, og »bliver« om en forandring.'
            },
            {
                prompt: 'Skynd dig, ellers ___ kaffen kold!',
                options: ['er', 'bliver'],
                correct: 1,
                targetMode: 1,
                ok: 'Rigtigt — kaffen skifter fra varm til kold → »bliver«.',
                no: 'Her sker en forandring fra varm til kold → brug »bliver«.'
            }
        ]
    },
    '2.2': {
        title: 'Ligger (i ro) eller lægger (handling)?',
        btnLabels: ['I ro (ligger · står)', 'Handling (lægger · stiller)'],
        quickTasks: [
            {
                prompt: 'Bogen ___ allerede på bordet.',
                options: ['ligger', 'lægger'],
                correct: 0,
                targetMode: 0,
                ok: 'Rigtigt — bogen er i ro på bordet → »ligger«.',
                no: 'Ingen bevæger bogen lige nu — den er i ro → »ligger«.'
            },
            {
                prompt: 'Jeg ___ bogen på bordet.',
                options: ['ligger', 'lægger'],
                correct: 1,
                targetMode: 1,
                ok: 'Rigtigt — du bevæger bogen med hånden → »lægger«.',
                no: 'Når du selv placerer en ting et sted, bruges »lægger«.'
            }
        ]
    },
    '2.3': {
        title: 'Hjemme (på stedet) eller hjem (bevægelse)?',
        btnLabels: ['På stedet (-e: hjemme · inde)', 'Bevægelse (hjem · ind)'],
        quickTasks: [
            {
                prompt: 'Jeg er ___ hele aftenen.',
                options: ['hjemme', 'hjem'],
                correct: 0,
                targetMode: 0,
                ok: 'Rigtigt — du bliver på stedet → lang form med »-e« (hjemme).',
                no: 'Når du allerede er på stedet, bruges formen med »-e« (hjemme).'
            },
            {
                prompt: 'Nu går jeg ___ fra arbejde.',
                options: ['hjemme', 'hjem'],
                correct: 1,
                targetMode: 1,
                ok: 'Rigtigt — bevægelse hen mod stedet → kort form (hjem).',
                no: 'Ved bevægelse (går, kører, kommer) bruges kort form uden »-e«: »hjem«.'
            }
        ]
    },
    '2.4': {
        title: 'Har eller er i førnutid?',
        btnLabels: ['Aktivitet (har)', 'Skift / flytning (er)'],
        quickTasks: [
            {
                prompt: 'Jeg ___ læst hele bogen.',
                options: ['har', 'er'],
                correct: 0,
                targetMode: 0,
                ok: 'Rigtigt — »at læse« er en aktivitet → »har læst«.',
                no: 'De fleste almindelige handlinger bruger »har«.'
            },
            {
                prompt: 'Toget ___ allerede kørt fra stationen.',
                options: ['har', 'er'],
                correct: 1,
                targetMode: 1,
                ok: 'Rigtigt — toget har flyttet sig væk (stedskift) → »er kørt«.',
                no: 'Ved bevægelse fra et sted til et andet (eller tilstandsskift) bruges »er«.'
            }
        ]
    },
    '2.5': {
        title: 'Sidder og … eller sætter sig til at …?',
        btnLabels: ['I gang (sidder og)', 'Starter nu (sætter sig til at)'],
        quickTasks: [
            {
                prompt: 'Han ___ læser avis i sofaen.',
                options: ['sidder og', 'sætter sig til at'],
                correct: 0,
                targetMode: 0,
                ok: 'Rigtigt — han er allerede i gang i ro → »sidder og«.',
                no: 'Når en person allerede er midt i aktiviteten, bruges »sidder og«.'
            },
            {
                prompt: 'Nu ___ han ___ læse avis.',
                options: ['sidder … og', 'sætter … sig til at'],
                correct: 1,
                targetMode: 1,
                ok: 'Rigtigt — nu begynder han på aktiviteten → »sætter sig til at«.',
                no: 'Når aktiviteten lige starter, bruges »sætter sig til at«.'
            }
        ]
    },

    // HOVEDFLADE 3: Rum, tid & personer
    '3.1': {
        title: 'I (inden i) eller på (oven på)?',
        btnLabels: ['Inden i (i)', 'Oven på / flade (på)'],
        quickTasks: [
            {
                prompt: 'Nøglerne ligger ___ tasken.',
                options: ['i', 'på'],
                correct: 0,
                targetMode: 0,
                ok: 'Rigtigt — tasken er et lukket rum/beholder → »i tasken«.',
                no: 'Når noget er inden i et rum eller en beholder, bruges »i«.'
            },
            {
                prompt: 'Koppen står ___ bordet.',
                options: ['i', 'på'],
                correct: 1,
                targetMode: 1,
                ok: 'Rigtigt — bordet er en flade → »på bordet«.',
                no: 'Når noget står oven på en flade, bruges »på«.'
            }
        ]
    },
    '3.2': {
        title: 'Denne (tæt på) eller den (længere væk)?',
        btnLabels: ['Tæt på (denne · dette)', 'Længere væk (den · det)'],
        quickTasks: [
            {
                prompt: '___ bog her i min hånd er god.',
                options: ['Denne', 'Den derovre'],
                correct: 0,
                targetMode: 0,
                ok: 'Rigtigt — tæt på dig (her i hånden) → »Denne«.',
                no: 'Når tingen er lige her ved dig, bruges »denne / dette«.'
            },
            {
                prompt: 'Kan du se ___ hus derovre på bakken?',
                options: ['det', 'dette'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt — på afstand (derovre) og et-ord → »det hus«.',
                no: 'På afstand (derovre) bruges »den / det«.'
            }
        ]
    },
    '3.3': {
        title: 'Direkte (nutid) eller ekstra høflig (datid)?',
        btnLabels: ['Direkte (vil · kan)', 'Ekstra høflig (ville · kunne)'],
        quickTasks: [
            {
                prompt: 'Hvilken sætning lyder mest høflig på en café?',
                options: ['Kunne jeg få en kop kaffe?', 'Giv mig en kop kaffe!'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt — datid (kunne / ville) giver en venlig, høflig tone på dansk.',
                no: 'På dansk gør datidsformen »kunne / ville« et spørgsmål ekstra høfligt.'
            },
            {
                prompt: '___ du have lyst til at hjælpe mig et øjeblik?',
                options: ['Ville', 'Vil ikke'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt — »Ville du have lyst til…« er varm og høflig dansk.',
                no: 'Brug »Ville« for at gøre en forespørgsel blød og høflig.'
            }
        ]
    },
    '3.4': {
        title: 'Sin (egen) eller hans (en andens)?',
        btnLabels: ['Egen (sin · sit · sine)', 'En andens (hans · hendes)'],
        quickTasks: [
            {
                prompt: 'Mads tager ___ egen jakke på.',
                options: ['sin', 'hans'],
                correct: 0,
                targetMode: 0,
                ok: 'Rigtigt — jakken tilhører Mads selv → »sin«.',
                no: 'Når tingen tilhører subjektet selv (Mads), bruger dansk »sin / sit / sine«.'
            },
            {
                prompt: 'Mads låner Peters cykel. Han kører på ___ cykel.',
                options: ['hans', 'sin'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt — cyklen tilhører Peter (en anden person) → »hans«.',
                no: 'Når tingen tilhører en anden end subjektet, bruges »hans / hendes«.'
            }
        ]
    },
    '3.5': {
        title: 'Nutid / førnutid eller datid?',
        btnLabels: ['Nu / op til nu (nutid · har)', 'Afsluttet tid (datid)'],
        quickTasks: [
            {
                prompt: 'I går ___ jeg en god film.',
                options: ['så', 'har set'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt — »I går« er et afsluttet tidspunkt → datid (så).',
                no: 'Ved et præcist afsluttet tidspunkt (i går, sidste år) bruger dansk datid.'
            },
            {
                prompt: 'Jeg ___ allerede ___ filmen to gange.',
                options: ['har … set', 'så … se'],
                correct: 0,
                targetMode: 0,
                ok: 'Rigtigt — erfaring op til nu uden fast fortidstidspunkt → »har set«.',
                no: 'Om erfaring op til nu bruger dansk førnutid: »har set«.'
            }
        ]
    },
    '3.6': {
        title: 'Virkelighed (nutid) eller ønske / drøm (datid)?',
        btnLabels: ['Virkelig (har)', 'Ønske / tænkt (havde)', 'Fortid (havde haft)'],
        quickTasks: [
            {
                prompt: 'Hvis jeg ___ tid i morgen, kommer jeg.',
                options: ['har', 'havde haft'],
                correct: 0,
                targetMode: 0,
                ok: 'Rigtigt — det er en reel mulighed i morgen → nutid (har).',
                no: 'Når noget er realistisk, bruger dansk nutid (har).'
            },
            {
                prompt: 'Bare jeg ___ en million kroner lige nu!',
                options: ['havde', 'har'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt — et uvirkeligt ønske lige nu bruger datid (havde).',
                no: 'Efter »Bare jeg …« om en drøm bruger dansk datid: »havde«.'
            }
        ]
    },

    // HOVEDFLADE 4: Holdning & vilje
    '4.1': {
        title: 'Hvor sikker er du? (sikkert · formentlig · måske)',
        btnLabels: ['Helt sikkert (100 %)', 'Sandsynligvis (70 %)', 'Måske (30 %)'],
        quickTasks: [
            {
                prompt: 'Han er syg med feber, så han bliver ___ hjemme i dag.',
                options: ['helt sikkert', 'næppe'],
                correct: 0,
                targetMode: 0,
                ok: 'Rigtigt — »helt sikkert« viser høj sikkerhed.',
                no: 'Vælg ordet der viser høj sikkerhed: »helt sikkert«.'
            },
            {
                prompt: 'Jeg ved det ikke endnu — ___ kommer jeg senere.',
                options: ['måske', 'helt sikkert'],
                correct: 0,
                targetMode: 2,
                ok: 'Rigtigt — »måske« viser, at det er åbent og usikkert.',
                no: 'Når du ikke ved det endnu, bruges »måske«.'
            }
        ]
    },
    '4.2': {
        title: 'Småord: jo, nok, vel og vist',
        btnLabels: ['Det ved vi begge (jo)', 'Jeg gætter (nok · vel)', 'Jeg har hørt (vist)'],
        quickTasks: [
            {
                prompt: 'Du ved ___ godt, at mødet starter kl. 9.',
                options: ['jo', 'vist'],
                correct: 0,
                targetMode: 0,
                ok: 'Rigtigt — »jo« minder om noget, I begge allerede ved.',
                no: 'Når begge personer allerede ved det, bruger dansk »jo«.'
            },
            {
                prompt: 'Det skal ___ gå godt!',
                options: ['nok', 'vist'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt — »nok« beroliger og viser en varm forventning.',
                no: 'Brug »nok« som beroligende gæt: »Det skal nok gå!«'
            }
        ]
    },
    '4.3': {
        title: 'Synes (din mening) eller tror (dit gæt)?',
        btnLabels: ['Min mening (synes)', 'Mit gæt (tror)'],
        quickTasks: [
            {
                prompt: 'Jeg ___ , at filmen var rigtig god.',
                options: ['synes', 'tror'],
                correct: 0,
                targetMode: 0,
                ok: 'Rigtigt — du har set filmen og giver din egen mening → »synes«.',
                no: 'Når du selv har oplevet noget og vurderer det, bruges »synes«.'
            },
            {
                prompt: 'Jeg ___ , det bliver regnvejr i morgen.',
                options: ['synes', 'tror'],
                correct: 1,
                targetMode: 1,
                ok: 'Rigtigt — du gætter på fremtiden → »tror«.',
                no: 'Når du gætter på noget du ikke ved med sikkerhed, bruges »tror«.'
            }
        ]
    },
    '4.4': {
        title: 'Skal, vil, må og kan',
        btnLabels: ['Vilje & evne (vil · kan)', 'Pligt & lov (skal · må)'],
        quickTasks: [
            {
                prompt: 'Jeg ___ svømme rigtig hurtigt.',
                options: ['kan', 'skal'],
                correct: 0,
                targetMode: 0,
                ok: 'Rigtigt — »kan« handler om evne og færdighed.',
                no: 'Brug »kan« om noget du er i stand til at gøre.'
            },
            {
                prompt: '___ jeg godt låne din blyant?',
                options: ['Må', 'Skal'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt — »Må jeg…?« spørger om lov.',
                no: 'Når man spørger om tilladelse/lov, bruger dansk »Må«.'
            }
        ]
    }
};
