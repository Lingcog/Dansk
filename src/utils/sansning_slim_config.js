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
                ok: 'Rigtigt - stof og drikke uden beholder står uden artikel (kaffe).',
                no: 'Stof i almindelighed står uden artikel: »kaffe«.'
            },
            {
                prompt: 'Må jeg få ___ kaffe?',
                options: ['en kop', 'kop'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt - en kop er en fast, tællelig ting → »en kop«.',
                no: 'Når tingen har fast form og kan tælles, bruges »en / et«.'
            },
            {
                prompt: 'Vi køber altid ___ til bollerne i weekenden.',
                options: ['et mel', 'mel'],
                correct: 1,
                targetMode: 0,
                ok: 'Rigtigt - mel er et løst stof uden fast form → uden artikel (mel).',
                no: 'Løst stof som mel, sukker og mælk står uden artikel.'
            },
            {
                prompt: 'Jeg har ___ med i tasken til togturen.',
                options: ['æble', 'et æble'],
                correct: 1,
                targetMode: 1,
                ok: 'Rigtigt - et æble er én tydelig, tællelig ting → »et æble«.',
                no: 'En enkelt ting med fast form kræver artikel: »et æble«.'
            },
            {
                prompt: 'Husk at drikke ___ , når du cykler i varmen.',
                options: ['vand', 'et vand'],
                correct: 0,
                targetMode: 0,
                ok: 'Rigtigt - vand i almindelighed er stof uden beholder → »vand«.',
                no: 'Når du taler om væske uden flaske eller glas, bruges ingen artikel.'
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
                ok: 'Rigtigt - her er fisk mad/stof (ikke talte enkeltfisk) → »meget«.',
                no: 'Brug »meget« ved stof/mad i ental - og »mange« ved tælleligt flertal.'
            },
            {
                prompt: 'Der svømmer ___ fisk i søen.',
                options: ['meget', 'mange'],
                correct: 1,
                targetMode: 1,
                ok: 'Rigtigt - her tænker vi på enkelte fisk, der kan tælles → »mange«.',
                no: 'Når du kan tælle dem én for én, bruges »mange«.'
            },
            {
                prompt: 'Der er ___ regn i Danmark om efteråret.',
                options: ['mange', 'meget'],
                correct: 1,
                targetMode: 0,
                ok: 'Rigtigt - regn kan ikke tælles én for én → »meget regn«.',
                no: 'Vejr og stof uden flertal bruger altid »meget«.'
            },
            {
                prompt: 'Der holder ___ cykler foran stationen.',
                options: ['mange', 'meget'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt - cykler kan tælles én for én → »mange cykler«.',
                no: 'Når du kan tælle tingene i flertal, bruges »mange«.'
            },
            {
                prompt: 'Vi fik ___ gæster til fødselsdagen i lørdags.',
                options: ['meget', 'mange'],
                correct: 1,
                targetMode: 1,
                ok: 'Rigtigt - gæster er tællelige personer i flertal → »mange«.',
                no: 'Personer og ting i flertal tælles med »mange«.'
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
                ok: 'Rigtigt - først ny (en kop), derefter kendt (Koppen).',
                no: 'Første gang noget nævnes er det ubestemt (en kop); næste gang bestemt (Koppen).'
            },
            {
                prompt: 'Kan du række mig ___ på bordet?',
                options: ['koppen', 'en koppen'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt - vi ved præcis hvilken kop → »koppen«.',
                no: 'I bestemt form flytter »-en« bag på ordet (koppen) - aldrig begge dele.'
            },
            {
                prompt: 'Der ligger ___ nede på hjørnet - jeg har aldrig været der før.',
                options: ['bageren', 'en bager'],
                correct: 1,
                targetMode: 0,
                ok: 'Rigtigt - du introducerer stedet som noget nyt → »en bager«.',
                no: 'Når du nævner et nyt sted første gang, bruges ubestemt form (en bager).'
            },
            {
                prompt: 'Vi mangler ___ til vores nye spisebord.',
                options: ['stole', 'stolene'],
                correct: 0,
                targetMode: 0,
                ok: 'Rigtigt - det er ikke bestemte stole endnu → »stole«.',
                no: 'Når du taler om nogle ubestemte ting i flertal, bruges formen uden »-ne«.'
            },
            {
                prompt: 'Husk at låse ___ , inden du tager på arbejde.',
                options: ['en dør', 'døren'],
                correct: 1,
                targetMode: 1,
                ok: 'Rigtigt - I ved begge præcis hvilken dør der menes → »døren«.',
                no: 'Når det er den bestemte dør i jeres hjem, sættes »-en« bagpå.'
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
                ok: 'Rigtigt - dansk markerer ikke bestemthed to gange (det røde hus).',
                no: 'Når et adjektiv kommer foran, falder »-et« af bagpå: »det røde hus«.'
            },
            {
                prompt: 'Sæt »varm« foran »koppen«:',
                options: ['den varme kop', 'den varme koppen'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt - »den varme kop« (uden »-en« på kop).',
                no: 'Efter »den« + adjektiv på »-e« står navneordet uden endelse: »den varme kop«.'
            },
            {
                prompt: 'Husk at låse ___ ude i gården.',
                options: ['den cyklen', 'cyklen'],
                correct: 1,
                targetMode: 0,
                ok: 'Rigtigt - uden beskrivende ord foran står endelsen blot bagpå: »cyklen«.',
                no: 'Uden adjektiv foran sættes bestemthed kun bag på ordet: »cyklen«.'
            },
            {
                prompt: 'Sæt »ny« foran »jakken«:',
                options: ['den nye jakken', 'den nye jakke'],
                correct: 1,
                targetMode: 1,
                ok: 'Rigtigt - »den« overtager bestemthed, så endelsen bagpå falder af: »den nye jakke«.',
                no: 'Efter »den« + adjektiv på »-e« står navneordet uden endelse.'
            },
            {
                prompt: 'Kan du lukke ___ , før det begynder at regne?',
                options: ['vinduet', 'det vinduet'],
                correct: 0,
                targetMode: 0,
                ok: 'Rigtigt - uden beskrivende ord foran bruges den enkle form »vinduet«.',
                no: 'Uden adjektiv foran sætter dansk blot »-et« bag på ordet.'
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
                ok: 'Rigtigt - efter »kan godt lide« bruger vi en handling: »at løbe«.',
                no: 'Her beskrives selve aktiviteten → brug »at + verbum«.'
            },
            {
                prompt: 'Efter ___ drikker jeg meget vand.',
                options: ['træningen', 'at træne'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt - efter forholdsordet »Efter« passer navneordet »træningen«.',
                no: 'Her taler vi om træningen som en fast begivenhed/ting → »træningen«.'
            },
            {
                prompt: 'Vi skal snart i gang med ___ i køkkenet.',
                options: ['at gøre rent', 'rengøringen'],
                correct: 1,
                targetMode: 1,
                ok: 'Rigtigt - efter »med« pakkes aktiviteten ind som en fast ting: »rengøringen«.',
                no: 'Efter »i gang med« bruger vi navneordet for opgaven: »rengøringen«.'
            },
            {
                prompt: 'Det er hyggeligt ___ mad sammen med venner.',
                options: ['madlavning', 'at lave'],
                correct: 1,
                targetMode: 0,
                ok: 'Rigtigt - »Det er hyggeligt at …« peger på selve handlingen: »at lave«.',
                no: 'Efter »Det er hyggeligt« beskriver vi handlingen med »at + udsagnsord«.'
            },
            {
                prompt: '___ til arbejdet tager tyve minutter på cykel.',
                options: ['Turen', 'At køre'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt - her taler vi om hele turen som en samlet størrelse → »Turen«.',
                no: 'Når vi måler varigheden med »til arbejdet«, passer navneordet »Turen«.'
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
                ok: 'Rigtigt - tilstanden er allerede varm lige nu → »er«.',
                no: 'Brug »er« om en fast tilstand lige nu, og »bliver« om en forandring.'
            },
            {
                prompt: 'Skynd dig, ellers ___ kaffen kold!',
                options: ['er', 'bliver'],
                correct: 1,
                targetMode: 1,
                ok: 'Rigtigt - kaffen skifter fra varm til kold → »bliver«.',
                no: 'Her sker en forandring fra varm til kold → brug »bliver«.'
            },
            {
                prompt: 'Vejret ___ helt stille og klart i dag.',
                options: ['bliver', 'er'],
                correct: 1,
                targetMode: 0,
                ok: 'Rigtigt - vejret har allerede den tilstand lige nu → »er«.',
                no: 'Når du beskriver en rolig tilstand her og nu, bruger dansk »er«.'
            },
            {
                prompt: 'Om vinteren ___ det allerede mørkt kl. 16.',
                options: ['bliver', 'er'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt - lyset skifter fra lyst til mørkt → »bliver«.',
                no: 'Her sker et skift i lyset kl. 16 → brug »bliver«.'
            },
            {
                prompt: 'Suppen ___ klar på komfuret - vi kan spise nu.',
                options: ['er', 'bliver'],
                correct: 0,
                targetMode: 0,
                ok: 'Rigtigt - suppen er allerede færdig i dette øjeblik → »er«.',
                no: 'Når tilstanden allerede er nået, bruges »er«.'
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
                ok: 'Rigtigt - bogen er i ro på bordet → »ligger«.',
                no: 'Ingen bevæger bogen lige nu - den er i ro → »ligger«.'
            },
            {
                prompt: 'Jeg ___ bogen på bordet.',
                options: ['ligger', 'lægger'],
                correct: 1,
                targetMode: 1,
                ok: 'Rigtigt - du bevæger bogen med hånden → »lægger«.',
                no: 'Når du selv placerer en ting et sted, bruges »lægger«.'
            },
            {
                prompt: 'Mælken ___ allerede inde i køleskabet.',
                options: ['stiller', 'står'],
                correct: 1,
                targetMode: 0,
                ok: 'Rigtigt - mælken er i ro på hylden → »står«.',
                no: 'Når tingen allerede er placeret og ikke flyttes, bruges »står«.'
            },
            {
                prompt: 'Jeg ___ lige koppen i opvaskemaskinen.',
                options: ['stiller', 'står'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt - du løfter og placerer koppen med hånden → »stiller«.',
                no: 'Når du aktivt flytter noget på plads, bruges »stiller«.'
            },
            {
                prompt: 'Hun ___ sin jakke over stolen, da hun kommer ind.',
                options: ['ligger', 'lægger'],
                correct: 1,
                targetMode: 1,
                ok: 'Rigtigt - hun udfører bevægelsen og placerer jakken → »lægger«.',
                no: 'Bevægelsen fra hånden hen på stolen hedder »lægger«.'
            }
        ]
    },
    '2.3': {
        title: 'Sidder og … eller sætter sig til at …?',
        btnLabels: ['I gang (sidder og)', 'Starter nu (sætter sig til at)'],
        quickTasks: [
            {
                prompt: 'Han ___ læser avis i sofaen.',
                options: ['sidder og', 'sætter sig til at'],
                correct: 0,
                targetMode: 0,
                ok: 'Rigtigt - han er allerede i gang i ro → »sidder og«.',
                no: 'Når en person allerede er midt i aktiviteten, bruges »sidder og«.'
            },
            {
                prompt: 'Nu ___ han ___ læse avis.',
                options: ['sidder … og', 'sætter … sig til at'],
                correct: 1,
                targetMode: 1,
                ok: 'Rigtigt - nu begynder han på aktiviteten → »sætter sig til at«.',
                no: 'Når aktiviteten lige starter, bruges »sætter sig til at«.'
            },
            {
                prompt: 'Vi ___ drikker te ved køkkenbordet.',
                options: ['sætter os til at', 'sidder og'],
                correct: 1,
                targetMode: 0,
                ok: 'Rigtigt - I er allerede midt i hyggen → »sidder og«.',
                no: 'Når aktiviteten allerede er i gang, bruges »sidder og«.'
            },
            {
                prompt: 'Efter aftensmaden ___ børnene ___ tegne.',
                options: ['sætter … sig til at', 'sidder … og'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt - de begynder på aktiviteten efter maden → »sætter sig til at«.',
                no: 'Når man tager plads for at starte noget nyt, bruges »sætter sig til at«.'
            },
            {
                prompt: 'Min kollega ___ skriver en mail ved sit skrivebord.',
                options: ['sætter sig til at', 'sidder og'],
                correct: 1,
                targetMode: 0,
                ok: 'Rigtigt - kollegaen er midt i at skrive lige nu → »sidder og«.',
                no: 'En rolig aktivitet, der allerede foregår, vises med »sidder og«.'
            }
        ]
    },
    '2.4': {
        title: 'Hjemme (på stedet) eller hjem (bevægelse)?',
        btnLabels: ['På stedet (-e: hjemme · inde)', 'Bevægelse (hjem · ind)'],
        quickTasks: [
            {
                prompt: 'Jeg er ___ hele aftenen.',
                options: ['hjemme', 'hjem'],
                correct: 0,
                targetMode: 0,
                ok: 'Rigtigt - du bliver på stedet → lang form med »-e« (hjemme).',
                no: 'Når du allerede er på stedet, bruges formen med »-e« (hjemme).'
            },
            {
                prompt: 'Nu går jeg ___ fra arbejde.',
                options: ['hjemme', 'hjem'],
                correct: 1,
                targetMode: 1,
                ok: 'Rigtigt - bevægelse hen mod stedet → kort form (hjem).',
                no: 'Ved bevægelse (går, kører, kommer) bruges kort form uden »-e«: »hjem«.'
            },
            {
                prompt: 'Det regner kraftigt, så katten bliver ___ i varmen.',
                options: ['ind', 'inde'],
                correct: 1,
                targetMode: 0,
                ok: 'Rigtigt - katten bliver på stedet → lang form med »-e« (inde).',
                no: 'Når nogen bliver samme sted uden at flytte sig, bruges »inde«.'
            },
            {
                prompt: 'Kom ___ i stuen, kaffen er klar!',
                options: ['ind', 'inde'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt - »Kom« er en bevægelse over tærsklen → kort form »ind«.',
                no: 'Ved bevægelse gennem en dør bruges kort form uden »-e«: »ind«.'
            },
            {
                prompt: 'Børnene leger ___ i haven hele eftermiddagen.',
                options: ['ud', 'ude'],
                correct: 1,
                targetMode: 0,
                ok: 'Rigtigt - de befinder sig på stedet i haven → »ude«.',
                no: 'Når legen foregår på stedet uden retning væk, bruges formen med »-e«.'
            }
        ]
    },
    '2.5': {
        title: 'Partikelverber & tryk (lukke ’op · skrue ’ned · stå ’af)',
        btnLabels: ['Verbum alene', '+ OP ↑', '+ NED ↓', '+ AF ↘'],
        quickTasks: [
            {
                prompt: 'Bussen stopper ved Nørreport, og vi skal stå ___ her.',
                options: ['af', 'op', 'ind'],
                correct: 0,
                targetMode: 3,
                ok: '»af« viser adskillelse – du forlader bussen.',
                no: 'Se pilen på + AF ↘: »af« viser adskillelse fra bussen.'
            },
            {
                prompt: 'Maden smager fantastisk, så jeg spiser det hele ___.',
                options: ['ned', 'op', 'af'],
                correct: 1,
                targetMode: 1,
                ok: '»op« viser, at handlingen når sin grænse – tallerkenen bliver helt tom.',
                no: 'Se + OP ↑ i diagrammet: »op« markerer, at noget bliver helt færdigt eller tomt.'
            },
            {
                prompt: 'Musikken er meget høj. Kan du skrue lidt ___ for lyden?',
                options: ['ned', 'ud', 'af'],
                correct: 0,
                targetMode: 2,
                ok: '»ned« kobler lavere retning med mindre styrke eller lyd.',
                no: 'Se + NED ↓ i diagrammet: »ned« sænker lydniveauet.'
            },
            {
                prompt: 'Jeg ___ døren forsigtigt, så ingen vågner.',
                options: ['lukker op', 'lukker', 'lukker ned'],
                correct: 1,
                targetMode: 0,
                ok: 'Rigtigt - »lukker« alene betyder, at døren bliver lukket i.',
                no: 'Se »Verbum alene«: uden partikel lukker du døren i - med »op« åbner du den.'
            },
            {
                prompt: 'Det er varmt herinde. Kan du lukke vinduet ___?',
                options: ['ned', 'af', 'op'],
                correct: 2,
                targetMode: 1,
                ok: 'Rigtigt - »lukke op« åbner vinduet helt ud mod frisk luft.',
                no: 'Se + OP ↑ i diagrammet: »lukke op« betyder at åbne.'
            }
        ]
    },
    '2.6': {
        title: 'Har eller er i førnutid?',
        btnLabels: ['Aktivitet (har)', 'Skift / flytning (er)'],
        quickTasks: [
            {
                prompt: 'Jeg ___ læst hele bogen.',
                options: ['har', 'er'],
                correct: 0,
                targetMode: 0,
                ok: 'Rigtigt - »at læse« er en aktivitet → »har læst«.',
                no: 'De fleste almindelige handlinger bruger »har«.'
            },
            {
                prompt: 'Toget ___ allerede kørt fra stationen.',
                options: ['har', 'er'],
                correct: 1,
                targetMode: 1,
                ok: 'Rigtigt - toget har flyttet sig væk (stedskift) → »er kørt«.',
                no: 'Ved bevægelse fra et sted til et andet (eller tilstandsskift) bruges »er«.'
            },
            {
                prompt: 'Vi ___ lavet aftensmad til hele familien.',
                options: ['er', 'har'],
                correct: 1,
                targetMode: 0,
                ok: 'Rigtigt - at lave mad er en aktivitet → »har lavet«.',
                no: 'Almindelige aktiviteter uden stedskift bruger »har«.'
            },
            {
                prompt: 'Min nabo ___ flyttet til Aarhus i år.',
                options: ['er', 'har'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt - naboen har skiftet sted → »er flyttet«.',
                no: 'Når en person flytter fra ét sted til et andet, bruger dansk »er«.'
            },
            {
                prompt: 'Isen på søen ___ smeltet i forårssolen.',
                options: ['har', 'er'],
                correct: 1,
                targetMode: 1,
                ok: 'Rigtigt - isen skifter tilstand fra fast til flydende → »er smeltet«.',
                no: 'Ved tilstandsskift (smelte, fryse, vågne) bruges »er«.'
            }
        ]
    },
    '2.7': {
        title: 'Afstand (arbejde på) eller direkte træffer (be-)?',
        btnLabels: ['Afstand (arbejde på · røve fra)', 'Direkte træffer (bearbejde · berøve)'],
        quickTasks: [
            {
                prompt: 'Hun sidder ved skrivebordet og ___ en ny artikel (med »på« som buffer):',
                options: ['arbejder på', 'bearbejder'],
                correct: 0,
                targetMode: 0,
                ok: 'Rigtigt - med »på« holdes handlingen på afstand: »arbejder på en artikel«.',
                no: 'Når du vil have småordet »på« med som buffer, siger vi »arbejder på«.'
            },
            {
                prompt: 'Svindlerne ___ ham hele hans opsparing (direkte træffer uden »fra«):',
                options: ['røvede', 'berøvede'],
                correct: 1,
                targetMode: 1,
                ok: 'Rigtigt - »berøvede ham« rammer personen direkte uden småordet »fra«.',
                no: 'Uden småordet »fra« sætter dansk »be-« foran, så projektøren rammer ham direkte: »berøvede«.'
            },
            {
                prompt: 'Billedet på væggen ___ mig om sommeren ved havet:',
                options: ['påminder', 'minder'],
                correct: 1,
                targetMode: 0,
                ok: 'Rigtigt - billedet vækker bare en tanke hos dig: »minder mig om«.',
                no: 'Et billede giver ikke en direkte påmindelse - vi bruger »minder mig om«.'
            },
            {
                prompt: 'Jeg kom en time for tidligt - jeg må have ___ tidspunktet:',
                options: ['misforstået', 'forstået'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt - »mis-« viser, at forståelsen ramte skævt: »misforstået«.',
                no: 'Når noget går skævt eller bliver forkert opfattet, sætter dansk »mis-« foran: »misforstået«.'
            },
            {
                prompt: 'Selvom der var gået ti år, kunne jeg straks ___ hendes stemme:',
                options: ['kende', 'genkende'],
                correct: 1,
                targetMode: 1,
                ok: 'Rigtigt - »gen-« viser, at du møder og kender stemmen igen: »genkende«.',
                no: 'Når du møder noget, du har kendt før, sætter dansk »gen-« foran: »genkende«.'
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
                ok: 'Rigtigt - tasken er et lukket rum/beholder → »i tasken«.',
                no: 'Når noget er inden i et rum eller en beholder, bruges »i«.'
            },
            {
                prompt: 'Koppen står ___ bordet.',
                options: ['i', 'på'],
                correct: 1,
                targetMode: 1,
                ok: 'Rigtigt - bordet er en flade → »på bordet«.',
                no: 'Når noget står oven på en flade, bruges »på«.'
            },
            {
                prompt: 'Der er frisk mælk ___ køleskabet.',
                options: ['på', 'i'],
                correct: 1,
                targetMode: 0,
                ok: 'Rigtigt - køleskabet er et lukket rum → »i køleskabet«.',
                no: 'Når noget står inde i et skab eller et rum, bruges »i«.'
            },
            {
                prompt: 'Min jakke hænger ___ knagen ude i gangen.',
                options: ['på', 'i'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt - jakken hænger udvendigt på en knage → »på knagen«.',
                no: 'Kontakt med en overflade eller krog bruger »på«.'
            },
            {
                prompt: 'Jeg har glemt min pung ___ lommen på frakken.',
                options: ['på', 'i'],
                correct: 1,
                targetMode: 0,
                ok: 'Rigtigt - en lomme omslutter pungen som en beholder → »i lommen«.',
                no: 'En lomme er et lukket rum omkring tingen → brug »i«.'
            }
        ]
    },
    '3.2': {
        title: 'Griber du hele tingen – eller retter du fokus?',
        btnLabels: ['Direkte greb (Helhed)', '+ PÅ / TIL (Proces & fokus)'],
        quickTasks: [
            {
                prompt: 'De byggede ___ hele sommeren, men taget mangler stadig.',
                options: ['huset', 'på huset'],
                correct: 1,
                targetMode: 1,
                ok: '»på huset« viser, at arbejdet er i gang som en proces – huset står endnu ikke færdigt.',
                no: 'Se lyskeglen i diagrammet: når arbejdet stadig er i gang, bruger dansk »på huset«.'
            },
            {
                prompt: 'Pludselig hørte jeg ___ uden for vinduet.',
                options: ['en høj lyd', 'på en høj lyd'],
                correct: 0,
                targetMode: 0,
                ok: 'Lyden ramte dig direkte, uden at du aktivt lyttede efter den – derfor bruges ingen præposition.',
                no: 'Se den lukkede ramme: når et indtryk rammer dig direkte, bruges ingen præposition.'
            },
            {
                prompt: 'Jeg står ved stoppestedet og venter ___ bus 5C.',
                options: ['på', 'til', '(ingen præposition)'],
                correct: 0,
                targetMode: 1,
                ok: '»vente på« holder din opmærksomhed rettet mod bussen, indtil den ankommer.',
                no: '»vente« bygger altid bro med »på« (vente på bussen).'
            },
            {
                prompt: 'Han læste ___ færdig på én weekend.',
                options: ['på bogen', 'bogen'],
                correct: 1,
                targetMode: 0,
                ok: 'Rigtigt - han nåede hele bogen igennem som en afsluttet helhed → »bogen«.',
                no: 'Når handlingen griber hele tingen til ende, bruges ingen præposition.'
            },
            {
                prompt: 'Jeg elsker at lytte ___ radio, mens jeg laver kaffe.',
                options: ['på', 'til', '(ingen præposition)'],
                correct: 1,
                targetMode: 1,
                ok: 'Rigtigt - »lytte til« retter din aktive opmærksomhed mod lyden.',
                no: 'Når du aktivt retter øret mod noget, bygger dansk bro med »til«.'
            }
        ]
    },
    '3.3': {
        title: 'Denne (tæt på) eller den (længere væk)?',
        btnLabels: ['Tæt på (denne · dette)', 'Længere væk (den · det)'],
        quickTasks: [
            {
                prompt: '___ bog her i min hånd er god.',
                options: ['Denne', 'Den derovre'],
                correct: 0,
                targetMode: 0,
                ok: 'Rigtigt - tæt på dig (her i hånden) → »Denne«.',
                no: 'Når tingen er lige her ved dig, bruges »denne / dette«.'
            },
            {
                prompt: 'Kan du se ___ hus derovre på bakken?',
                options: ['det', 'dette'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt - på afstand (derovre) og et-ord → »det hus«.',
                no: 'På afstand (derovre) bruges »den / det«.'
            },
            {
                prompt: 'Prøv at smage ___ brød her foran os.',
                options: ['det', 'dette'],
                correct: 1,
                targetMode: 0,
                ok: 'Rigtigt - brødet står lige her ved jer (et-ord) → »dette brød«.',
                no: 'Når et-ordet er helt tæt på (her foran os), bruges »dette«.'
            },
            {
                prompt: 'Kan du se ___ cykel helt nede ved hjørnet?',
                options: ['denne', 'den'],
                correct: 1,
                targetMode: 1,
                ok: 'Rigtigt - cyklen er på afstand nede ved hjørnet → »den cykel«.',
                no: 'Når tingen står længere væk, peger dansk med »den / det«.'
            },
            {
                prompt: '___ stol her ved siden af mig er ledig.',
                options: ['Den', 'Denne'],
                correct: 1,
                targetMode: 0,
                ok: 'Rigtigt - stolen er lige ved siden af dig → »Denne stol«.',
                no: 'Ting lige ved siden af dig peger man på med »denne / dette«.'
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
                ok: 'Rigtigt - jakken tilhører Mads selv → »sin«.',
                no: 'Når tingen tilhører subjektet selv (Mads), bruger dansk »sin / sit / sine«.'
            },
            {
                prompt: 'Mads låner Peters cykel. Han kører på ___ cykel.',
                options: ['hans', 'sin'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt - cyklen tilhører Peter (en anden person) → »hans«.',
                no: 'Når tingen tilhører en anden end subjektet, bruges »hans / hendes«.'
            },
            {
                prompt: 'Sara finder ___ nøgler i tasken, før hun går hjem.',
                options: ['hendes', 'sine'],
                correct: 1,
                targetMode: 0,
                ok: 'Rigtigt - det er Saras egne nøgler i flertal → »sine«.',
                no: 'Når tingene tilhører sætningens hovedperson selv (Sara), bruges »sin / sit / sine«.'
            },
            {
                prompt: 'Anna låner Sofies paraply. Hun tager ___ paraply med i regnen.',
                options: ['sin', 'hendes'],
                correct: 1,
                targetMode: 1,
                ok: 'Rigtigt - paraplyen tilhører Sofie (en anden person) → »hendes«.',
                no: 'Når tingen tilhører en anden end hovedpersonen, bruges »hans / hendes«.'
            },
            {
                prompt: 'Jonas vasker ___ nye glas efter morgenmaden.',
                options: ['hans', 'sit'],
                correct: 1,
                targetMode: 0,
                ok: 'Rigtigt - det er Jonas eget glas (et-ord) → »sit«.',
                no: 'Ved et-ord, der tilhører personen selv, bruger dansk »sit«.'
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
                ok: 'Rigtigt - »I går« er et afsluttet tidspunkt → datid (så).',
                no: 'Ved et præcist afsluttet tidspunkt (i går, sidste år) bruger dansk datid.'
            },
            {
                prompt: 'Jeg ___ allerede ___ filmen to gange.',
                options: ['har … set', 'så … se'],
                correct: 0,
                targetMode: 0,
                ok: 'Rigtigt - erfaring op til nu uden fast fortidstidspunkt → »har set«.',
                no: 'Om erfaring op til nu bruger dansk førnutid: »har set«.'
            },
            {
                prompt: 'Sidste sommer ___ vi på ferie ved vestkysten.',
                options: ['har været', 'var'],
                correct: 1,
                targetMode: 1,
                ok: 'Rigtigt - »Sidste sommer« er afsluttet og forbi → datid (var).',
                no: 'Når tidspunktet er helt afsluttet (sidste sommer), bruges datid.'
            },
            {
                prompt: 'Jeg ___ boet i lejligheden i tre år og bor her stadig.',
                options: ['boede', 'har'],
                correct: 1,
                targetMode: 0,
                ok: 'Rigtigt - det rækker helt op til nu → »har boet«.',
                no: 'Når noget begyndte før og stadig gælder nu, bruges »har« + tillægsform.'
            },
            {
                prompt: 'I morges ___ jeg toget kl. 7.30.',
                options: ['tog', 'har taget'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt - kl. 7.30 i morges er et fast, afsluttet tidspunkt → »tog«.',
                no: 'Et præcist klokkeslæt i fortiden peger på afsluttet tid → datid.'
            }
        ]
    },
    '3.6': {
        title: 'Direkte (nutid) eller ekstra høflig (datid)?',
        btnLabels: ['Direkte (vil · kan)', 'Ekstra høflig (ville · kunne)'],
        quickTasks: [
            {
                prompt: 'Hvilken sætning lyder mest høflig på en café?',
                options: ['Kunne jeg få en kop kaffe?', 'Giv mig en kop kaffe!'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt - datid (kunne / ville) giver en venlig, høflig tone på dansk.',
                no: 'På dansk gør datidsformen »kunne / ville« et spørgsmål ekstra høfligt.'
            },
            {
                prompt: '___ du have lyst til at hjælpe mig et øjeblik?',
                options: ['Ville', 'Vil ikke'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt - »Ville du have lyst til…« er varm og høflig dansk.',
                no: 'Brug »Ville« for at gøre en forespørgsel blød og høflig.'
            },
            {
                prompt: 'Til en nær ven ved spisebordet: ___ du lige række mig saltet?',
                options: ['Ville', 'Kan'],
                correct: 1,
                targetMode: 0,
                ok: 'Rigtigt - blandt nære venner lyder direkte nutid (Kan du…) helt naturligt.',
                no: 'I helt afslappede situationer med venner bruger dansk ofte direkte »Kan du…«.'
            },
            {
                prompt: 'Du skriver til en ny kollega om et møde. Hvad lyder mest høfligt?',
                options: ['Kan vi flytte mødet i morgen?', 'Kunne vi flytte mødet i morgen?'],
                correct: 1,
                targetMode: 1,
                ok: 'Rigtigt - »Kunne vi…« giver den anden plads til at svare roligt.',
                no: 'Datid (Kunne) skaber en høflig og blød afstand i forespørgsler.'
            },
            {
                prompt: 'Du giver en hurtig, direkte besked til din bror: Jeg ___ lige hente cyklen nu.',
                options: ['vil', 'ville'],
                correct: 0,
                targetMode: 0,
                ok: 'Rigtigt - når du fortæller direkte, hvad du gør nu, bruges nutid (vil).',
                no: 'En direkte besked om din plan lige nu bruger nutidsformen »vil«.'
            }
        ]
    },
    '3.7': {
        title: 'Virkelighed (nutid) eller ønske / drøm (datid)?',
        btnLabels: ['Virkelig (har)', 'Ønske / tænkt (havde)', 'Fortid (havde haft)'],
        quickTasks: [
            {
                prompt: 'Hvis jeg ___ tid i morgen, kommer jeg.',
                options: ['har', 'havde haft'],
                correct: 0,
                targetMode: 0,
                ok: 'Rigtigt - det er en reel mulighed i morgen → nutid (har).',
                no: 'Når noget er realistisk, bruger dansk nutid (har).'
            },
            {
                prompt: 'Bare jeg ___ en million kroner lige nu!',
                options: ['havde', 'har'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt - et uvirkeligt ønske lige nu bruger datid (havde).',
                no: 'Efter »Bare jeg …« om en drøm bruger dansk datid: »havde«.'
            },
            {
                prompt: 'Hvis jeg ___ tid i går, ville jeg have bagt en kage.',
                options: ['har', 'havde haft'],
                correct: 1,
                targetMode: 2,
                ok: 'Rigtigt - noget der ikke skete i fortiden (i går) bruger »havde haft«.',
                no: 'Når du drømmer om, hvordan fortiden (i går) kunne have været, bruges »havde haft«.'
            },
            {
                prompt: 'Hvis jeg ___ fri i dag, ville jeg cykle til stranden.',
                options: ['har', 'havde'],
                correct: 1,
                targetMode: 1,
                ok: 'Rigtigt - du har ikke fri i dag, så det er en tænkt situation → »havde«.',
                no: 'En tænkt drøm om dagen i dag bruger datid: »havde«.'
            },
            {
                prompt: 'Hvis vejret ___ godt på søndag, spiser vi frokost i haven.',
                options: ['havde været', 'er'],
                correct: 1,
                targetMode: 0,
                ok: 'Rigtigt - det er en helt reel mulighed på søndag → nutid (er).',
                no: 'Når betingelsen sagtens kan ske i virkeligheden, bruger dansk nutid.'
            }
        ]
    },

    // HOVEDFLADE 4: Holdning & vilje
    '4.1': {
        title: 'Synes (din mening) eller tror (dit gæt)?',
        btnLabels: ['Min mening (synes)', 'Mit gæt (tror)'],
        quickTasks: [
            {
                prompt: 'Jeg ___ , at filmen var rigtig god.',
                options: ['synes', 'tror'],
                correct: 0,
                targetMode: 0,
                ok: 'Rigtigt - du har set filmen og giver din egen mening → »synes«.',
                no: 'Når du selv har oplevet noget og vurderer det, bruges »synes«.'
            },
            {
                prompt: 'Jeg ___ , det bliver regnvejr i morgen.',
                options: ['synes', 'tror'],
                correct: 1,
                targetMode: 1,
                ok: 'Rigtigt - du gætter på fremtiden → »tror«.',
                no: 'Når du gætter på noget du ikke ved med sikkerhed, bruges »tror«.'
            },
            {
                prompt: 'Jeg ___ , at den nye kaffe smager rigtig godt.',
                options: ['tror', 'synes'],
                correct: 1,
                targetMode: 0,
                ok: 'Rigtigt - du har selv smagt kaffen og giver din vurdering → »synes«.',
                no: 'Når du vurderer smag eller oplevelse ud fra dig selv, bruges »synes«.'
            },
            {
                prompt: 'Jeg ___ , at bussen kommer om fem minutter.',
                options: ['tror', 'synes'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt - du gætter på et tidspunkt, du ikke kan vide sikkert → »tror«.',
                no: 'Når du gætter på fakta eller fremtid, bruger dansk »tror«.'
            },
            {
                prompt: 'Hvad ___ du om vores nye sofa?',
                options: ['tror', 'synes'],
                correct: 1,
                targetMode: 0,
                ok: 'Rigtigt - du spørger om personens egen smag og mening → »synes«.',
                no: 'Når man spørger til nogens mening om noget synligt, bruges »synes«.'
            }
        ]
    },
    '4.2': {
        title: 'Skal, vil, må og kan',
        btnLabels: ['Vilje & evne (vil · kan)', 'Pligt & lov (skal · må)'],
        quickTasks: [
            {
                prompt: 'Jeg ___ svømme rigtig hurtigt.',
                options: ['kan', 'skal'],
                correct: 0,
                targetMode: 0,
                ok: 'Rigtigt - »kan« handler om evne og færdighed.',
                no: 'Brug »kan« om noget du er i stand til at gøre.'
            },
            {
                prompt: '___ jeg godt låne din blyant?',
                options: ['Må', 'Skal'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt - »Må jeg…?« spørger om lov.',
                no: 'Når man spørger om tilladelse/lov, bruger dansk »Må«.'
            },
            {
                prompt: 'Jeg ___ aflevere rapporten inden kl. 15 i dag.',
                options: ['kan', 'skal'],
                correct: 1,
                targetMode: 1,
                ok: 'Rigtigt - »skal« viser en pligt eller fast aftale udefra.',
                no: 'Når der er en deadline eller pligt, bruger dansk »skal«.'
            },
            {
                prompt: 'Jeg ___ gerne lære at bage surdejsbrød i år.',
                options: ['må', 'vil'],
                correct: 1,
                targetMode: 0,
                ok: 'Rigtigt - »vil gerne« udtrykker dit eget ønske og din vilje.',
                no: 'Når drivkraften er dit eget ønske, bruges »vil«.'
            },
            {
                prompt: 'Man ___ ikke cykle på fortovet i Danmark.',
                options: ['må', 'vil'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt - »må ikke« viser en regel eller et forbud.',
                no: 'Regler om hvad der er tilladt eller forbudt bruger »må«.'
            }
        ]
    },
    '4.3': {
        title: 'Hvor sikker er du? (sikkert · formentlig · måske)',
        btnLabels: ['Helt sikkert (100 %)', 'Sandsynligvis (70 %)', 'Måske (30 %)'],
        quickTasks: [
            {
                prompt: 'Han er syg med feber, så han bliver ___ hjemme i dag.',
                options: ['helt sikkert', 'næppe'],
                correct: 0,
                targetMode: 0,
                ok: 'Rigtigt - »helt sikkert« viser høj sikkerhed.',
                no: 'Vælg ordet der viser høj sikkerhed: »helt sikkert«.'
            },
            {
                prompt: 'Jeg ved det ikke endnu - ___ kommer jeg senere.',
                options: ['måske', 'helt sikkert'],
                correct: 0,
                targetMode: 2,
                ok: 'Rigtigt - »måske« viser, at det er åbent og usikkert.',
                no: 'Når du ikke ved det endnu, bruges »måske«.'
            },
            {
                prompt: 'Skyerne er meget mørke, så det regner ___ om lidt.',
                options: ['næppe', 'formentlig'],
                correct: 1,
                targetMode: 1,
                ok: 'Rigtigt - »formentlig« viser høj sandsynlighed uden 100 % garanti.',
                no: 'Når noget er ret sandsynligt ud fra tegnene, bruges »formentlig«.'
            },
            {
                prompt: 'Jeg har billetten lige her i hånden, så vi kommer ___ med toget.',
                options: ['måske', 'helt sikkert'],
                correct: 1,
                targetMode: 0,
                ok: 'Rigtigt - med billetten i hånden er sikkerheden i top → »helt sikkert«.',
                no: 'Når du har sikkert bevis i hånden, bruges »helt sikkert«.'
            },
            {
                prompt: 'Hun plejer at være præcis, så hun er her ___ kl. 10.',
                options: ['sandsynligvis', 'måske'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt - »sandsynligvis« passer til en fast vane, hvor du er ret sikker.',
                no: 'Når noget plejer at ske, ligger sikkerheden omkring »sandsynligvis«.'
            }
        ]
    },
    '4.4': {
        title: 'Småord: jo, nok, vel og vist',
        btnLabels: ['Det ved vi begge (jo)', 'Jeg gætter (nok · vel)', 'Jeg har hørt (vist)'],
        quickTasks: [
            {
                prompt: 'Du ved ___ godt, at mødet starter kl. 9.',
                options: ['jo', 'vist'],
                correct: 0,
                targetMode: 0,
                ok: 'Rigtigt - »jo« minder om noget, I begge allerede ved.',
                no: 'Når begge personer allerede ved det, bruger dansk »jo«.'
            },
            {
                prompt: 'Det skal ___ gå godt!',
                options: ['nok', 'vist'],
                correct: 0,
                targetMode: 1,
                ok: 'Rigtigt - »nok« beroliger og viser en varm forventning.',
                no: 'Brug »nok« som beroligende gæt: »Det skal nok gå!«'
            },
            {
                prompt: 'Den nye café på hjørnet skulle ___ have rigtig god kaffe.',
                options: ['jo', 'vist'],
                correct: 1,
                targetMode: 2,
                ok: 'Rigtigt - »vist« viser, at du har hørt det fra andre og ikke selv har prøvet det.',
                no: 'Når du bygger på noget, du har hørt eller husker vagt, bruger dansk »vist«.'
            },
            {
                prompt: 'Du skal ___ også med toget kl. 8?',
                options: ['vist', 'vel'],
                correct: 1,
                targetMode: 1,
                ok: 'Rigtigt - »vel« viser et forsigtigt gæt, hvor du søger bekræftelse.',
                no: 'Når du gætter og håber på et ja fra den anden, bruges »vel«.'
            },
            {
                prompt: 'Tag en paraply med - det er ___ november!',
                options: ['vist', 'jo'],
                correct: 1,
                targetMode: 0,
                ok: 'Rigtigt - »jo« peger på noget indlysende, som I begge ved.',
                no: 'Når du minder om en selvfølge, I begge kender, bruges »jo«.'
            }
        ]
    }
};

/**
 * Visuel sti + 2-linjers overgangstekster (og afslutningskort) mellem stationerne
 * i hver af de 5 hovedflader.
 */
export const SANSNING_PATH_AND_BRIDGES = {
    flade1: {
        pathLabels: ['Stof/ting', 'Mængde', 'Nyt/kendt', 'Beskrivelse', 'Handling som ting'],
        bridges: {
            '1.1': {
                text: 'Nu har du skelnet mellem løst stof og faste ting. Næste skridt er mængden: Måler du <em>meget</em> kaffe, eller tæller du <em>mange</em> kopper?'
            },
            '1.2': {
                text: 'Nu hvor tingen har form, skal vi pege på den i samtalen: Er det en helt ny kop, eller kender vi allerede <em>koppen</em>?'
            },
            '1.3': {
                text: 'Du styrer nu bestemt form. Nu tilføjer vi en farve eller egenskab – og ser, hvordan endelsen flytter frem foran ordet: <em>det røde hus</em>.'
            },
            '1.4': {
                text: 'Ikke kun fysiske genstande kan pakkes ind som ting. På sidste station forvandler vi en handling (<em>at træne</em>) til et navneord (<em>træning</em>).'
            },
            '1.5': {
                isEnding: true,
                text: 'Fra flydende stof til afgrænsede ting, kendte genstande og indpakkede handlinger. Du har nu blik for, hvordan dansk giver verden form.'
            }
        }
    },
    flade2: {
        pathLabels: ['Ro/skift', 'Placering', 'I gang', 'Retning', 'Partikelverber', 'Resultat', 'Præfikser'],
        bridges: {
            '2.1': {
                text: 'Fra den helt enkle forskel på ro (<em>er</em>) og forandring (<em>bliver</em>) zoomer vi ind på kroppen og tingene: <em>Ligger</em> bogen stille, eller <em>lægger</em> du den?'
            },
            '2.2': {
                text: 'Nu bruger vi de samme kropsstillinger til at vise tid: Er du allerede midt i aktiviteten (<em>sidder og læser</em>), eller starter du lige nu (<em>sætter sig til at læse</em>)?'
            },
            '2.3': {
                text: 'Nu sætter vi fart på bevægelsen i rummet. Et enkelt <em>-e</em> afgør, om du befinder dig på stedet (<em>hjemme</em>), eller er på vej derhen (<em>hjem</em>).'
            },
            '2.4': {
                text: 'Retningsord som <em>op</em>, <em>ned</em> og <em>af</em> styrer ikke kun din vej i rummet. Når de smelter sammen med et verbum, skaber de helt nye handlinger – og overtager trykket: <em>stå ’af, give ’op</em>.'
            },
            '2.5': {
                text: 'Bevægelsen sætter også spor i datidens hjælpeord: Har du blot udført en aktivitet (<em>har gået</em>), eller har du flyttet dig til et nyt sted (<em>er gået hjem</em>)?'
            },
            '2.6': {
                text: 'Til sidst ser vi, hvordan små forstavelser som <em>be-</em>, <em>mis-</em> og <em>gen-</em> flytter projektøren helt ind på målet - fra <em>arbejde på teksten</em> til <em>bearbejde teksten</em>.'
            },
            '2.7': {
                isEnding: true,
                text: 'Ro på stedet, bevægelse mod et mål, partikler og præfikser. På dansk hænger kropsstilling, retning og projektørlys tæt sammen i ét samlet system.'
            }
        }
    },
    flade3: {
        pathLabels: ['Rum', 'Fokus & kontakt', 'Nærhed', 'Egen/andens', 'Tid', 'Høflighed', 'Drøm'],
        bridges: {
            '3.1': {
                text: 'Du har nu placeret ting i et rum og på en flade. Nu strækker vi kontakten ud i tankerne – når du <em>tænker på</em> en ven, <em>venter på</em> bussen eller <em>hører på</em> musik.'
            },
            '3.2': {
                text: 'Kaffen står på bordet, og opmærksomheden kan nå ud til den. Nu mærker vi afstanden: Er koppen lige her ved dig (<em>denne</em>), eller længere væk (<em>den</em>)?'
            },
            '3.3': {
                text: 'Fra afstand i rum til afstand mellem mennesker: Er det hendes egen kop (<em>sin</em>), eller en andens?'
            },
            '3.4': {
                text: 'Nu forlader vi nuet og træder baglæns i tiden – fra det, der sker lige nu, til det, der skete i går.'
            },
            '3.5': {
                text: 'Datid skaber afstand i tid. Nu bruger vi samme form til at skabe høflig afstand: <em>Kunne jeg få en kop kaffe?</em>'
            },
            '3.6': {
                text: 'Sidste skridt: Brug datid til at træde væk fra virkeligheden og ind i drømme – <em>hvis jeg bare havde en kop kaffe nu.</em>'
            },
            '3.7': {
                isEnding: true,
                text: 'Fra rum, fokus og nærhed til tid, høflighed og drømme. Dansk bruger de samme redskaber til at måle afstand – i rummet, på uret og i tankerne.'
            }
        }
    },
    flade4: {
        pathLabels: ['Mening/gæt', 'Vilje/pligt', 'Sikkerhed', 'Småord'],
        bridges: {
            '4.1': {
                text: 'Nu har du skelnet mellem din egen smag (<em>synes</em>) og dit gæt (<em>tror</em>). Næste skridt er drivkraften bag handlingen: <em>Vil</em> du, <em>skal</em> du, eller <em>må</em> du?'
            },
            '4.2': {
                text: 'Fra vilje og pligt til din egen vurdering. Nu skruer vi op og ned for sikkerheden i dine udsagn – fra <em>helt sikkert</em> til <em>måske</em>.'
            },
            '4.3': {
                text: 'På sidste station finjusterer vi kontakten til den, du taler med. Småord som <em>jo</em> og <em>vel</em> signalerer enighed, tvivl og fælles viden midt i sætningen.'
            },
            '4.4': {
                isEnding: true,
                text: 'Mening, vilje, sikkerhed og kontakt. Du har nu værktøjerne til at vise præcis, hvor du står i en samtale – både direkte og mellem linjerne.'
            }
        }
    },
    flade5: {
        pathLabels: ['Rytme (V2)', 'Årsag/følge', 'Modstand', 'Betingelse/valg'],
        bridges: {
            '5.1': {
                text: 'Verbet sidder nu fast på plads 2. Nu kobler vi to sætninger sammen i en lige linje fra årsag til følge – og mærker, hvordan rytmen holder.'
            },
            '5.2': {
                text: 'Ikke alle veje går lige ud. Nu bygger vi en forhindring op med <em>selvom</em> – og bryder igennem den med <em>alligevel</em> og <em>men</em>.'
            },
            '5.3': {
                text: 'På sidste station åbner vejen sig i flere retninger. Med <em>hvis</em> sætter du en betingelse, med <em>om</em> åbner du et ja/nej-spørgsmål, og med <em>eller</em> vælger du mellem muligheder.'
            },
            '5.4': {
                isEnding: true,
                text: 'Rytme, årsag, modstand og valg. Du kan nu binde dine tanker sammen, så sætningerne flyder naturligt på dansk.'
            }
        }
    }
};
