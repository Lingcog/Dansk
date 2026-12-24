/**
 * ord_sansning_data.js
 * Komplet datagrundlag for søsterfladen "Ord og min sansning af verden" (#/da/ord_sansning):
 * - 10 sansefelter (50 højfrekvente danske verber) i 3 progressive værkstedstrin
 * - Ordbogs-grenen (Metafor, Metonymi, Meronymi + DDO-link + opdagelsesopgave) på alle 50 ord
 * - Trin 2: Præpositions- & partikelværksted (gå, stå, tage, se × af, på, ned, op, ud)
 */

const ddo = (word) => `https://ordnet.dk/ddo/ordbog?query=${encodeURIComponent(word)}`;

export const ORD_SANSNING_FELTER = [
    // =========================================================================
    // FELT 1–2: TRIN 1 (UDFORSK - 3 VISUELLE MÅLERE + SPORJAGT)
    // =========================================================================
    {
        id: 'felt_1',
        num: 1,
        titel: 'Synet',
        undertitel: 'Fra åbent blik til skarpt fokus',
        trin: 1,
        trinLabel: '4 trin',
        skalaLabel: 'Fokus & styrke (1 = svagt glimt → 5 = låst fokus)',
        skalaOrder: ['skimte', 'se', 'kigge', 'opdage', 'stirre'],
        vrimmelImg: 'assets/ord_felt1_synet.jpg',
        vrimmelAlt: 'Nordisk panoramabillede med fem måder at se på: skimte, se, kigge, opdage og stirre',
        vrimmelZones: [
            { lemma: 'skimte', leftPct: 0, widthPct: 20, cue: 'Svagt omrids i tågen' },
            { lemma: 'se', leftPct: 20, widthPct: 20, cue: 'Åbent blik ud over havnen' },
            { lemma: 'kigge', leftPct: 40, widthPct: 20, cue: 'Rettet blik mod uret' },
            { lemma: 'opdage', leftPct: 60, widthPct: 20, cue: 'Pludseligt fund i tasken' },
            { lemma: 'stirre', leftPct: 80, widthPct: 20, cue: 'Låst, intenst blik' }
        ],
        hvorfor: 'Danske synsverber viser både <strong>retning</strong> (kommer billedet ind til dig, eller sender du blikket ud?), <strong>kraft</strong> (afslappet vs. intenst) og <strong>linse</strong> (bredt overblik eller skarpt punkt).',
        ord: [
            {
                lemma: 'se', kraft: 2, retning: 'ind', linse: 'bred',
                ikonLabel: 'Åbent blik',
                anker: 'Jeg ser huset fra vinduet.',
                ordbog: {
                    metafor: 'at se en løsning (forstå noget med tanken)',
                    metonymi: 'at se gennem fingre med noget (overse en fejl)',
                    meronymi: 'øje → lys → helt billede',
                    ddoUrl: ddo('se'),
                    ddoTask: 'Slå "se" op i DDO og find én fast vending, hvor "se" betyder "forstå" eller "undersøge".'
                }
            },
            {
                lemma: 'kigge', kraft: 3, retning: 'ud', linse: 'smal',
                ikonLabel: 'Rettet blik',
                anker: 'Hun kigger på uret på væggen.',
                ordbog: {
                    metafor: 'at kigge på en sag (undersøge et problem)',
                    metonymi: 'at kigge forbi (komme på et kort besøg)',
                    meronymi: 'vende hovedet → rette blikket → ramme målet',
                    ddoUrl: ddo('kigge'),
                    ddoTask: 'Find forskellen i DDO mellem "kigge på" og "kigge forbi".'
                }
            },
            {
                lemma: 'stirre', kraft: 5, retning: 'ud', linse: 'punkt',
                ikonLabel: 'Låst fokus',
                anker: 'Han stirrer ud i mørket uden at blinke.',
                ordbog: {
                    metafor: 'at stirre sig blind på en detalje (miste overblikket)',
                    metonymi: 'et stift blik (øjnene står for chok eller koncentration)',
                    meronymi: 'fast blik → intet blink → høj spænding',
                    ddoUrl: ddo('stirre'),
                    ddoTask: 'Se i DDO hvilke præpositioner der oftest står efter "stirre" (fx på, ud i, ned i).'
                }
            },
            {
                lemma: 'skimte', kraft: 1, retning: 'ind', linse: 'smal',
                ikonLabel: 'Svagt glimt',
                anker: 'Vi kan lige skimte tårnet gennem tågen.',
                ordbog: {
                    metafor: 'at skimte en mulighed (ane noget svagt i fremtiden)',
                    metonymi: 'et svagt omrids (skyggen står for hele tingen)',
                    meronymi: 'tåge/afstand → svag kontur → genkendelse',
                    ddoUrl: ddo('skimte'),
                    ddoTask: 'Tjek i DDO hvilke ord der ofte står sammen med "skimte" (fx "svagt", "gennem").'
                }
            },
            {
                lemma: 'opdage', kraft: 4, retning: 'ind', linse: 'punkt',
                ikonLabel: 'Pludseligt fund',
                anker: 'Hun opdager en fejl i teksten.',
                ordbog: {
                    metafor: 'at opdage en ny side af sig selv (få indsigt)',
                    metonymi: 'at blive opdaget (synlighed står for afsløring)',
                    meronymi: 'skjult detalje → pludseligt lys → ny viden',
                    ddoUrl: ddo('opdage'),
                    ddoTask: 'Slå "opdage" op i DDO og se, hvad "op-" oprindeligt tilføjer til betydningen.'
                }
            }
        ],
        sporjagt: [
            { saetning: 'Gennem den tætte tåge kan vi kun lige ____ fyrtårnet.', svar: 'skimte', feedback: '»skimte« bruges, når man kun ser et svagt omrids på afstand.' },
            { saetning: 'Hun ____ længe på telefonen uden at sige et ord.', svar: 'stirrer', lemma: 'stirre', feedback: '»stirre« viser et fastlåst, intenst blik.' },
            { saetning: 'Da han åbner tasken, ____ han, at nøglerne mangler.', svar: 'opdager', lemma: 'opdage', feedback: '»opdage« er det pludselige øjeblik, hvor noget skjult bliver synligt.' },
            { saetning: 'Kan du lige ____ på min tekst og give mig et råd?', svar: 'kigge', feedback: '»kigge« sender blikket bevidst og roligt hen mod et mål.' },
            { saetning: 'Fra altanen kan man ____ hele havnen.', svar: 'se', feedback: '»se« er det åbne, brede synsindtryk.' }
        ]
    },
    {
        id: 'felt_2',
        num: 2,
        titel: 'Hørelsen',
        undertitel: 'Fra lyd der rammer dig til aktiv lytning',
        trin: 1,
        trinLabel: '4 trin',
        skalaLabel: 'Opmærksomhed (1 = lukket filter → 5 = skarp sortering)',
        skalaOrder: ['overhøre', 'høre', 'opfange', 'lytte', 'skelne'],
        vrimmelImg: 'assets/ord_felt2_hoerelsen.jpg',
        vrimmelAlt: 'Nordisk panoramabillede med fem måder at høre på: overhøre, høre, opfange, lytte og skelne',
        vrimmelZones: [
            { lemma: 'overhøre', leftPct: 0, widthPct: 20, cue: 'Lader lyden glide forbi' },
            { lemma: 'høre', leftPct: 20, widthPct: 20, cue: 'Regnen rammer øret' },
            { lemma: 'opfange', leftPct: 40, widthPct: 20, cue: 'Fanger et signal i støjen' },
            { lemma: 'lytte', leftPct: 60, widthPct: 20, cue: 'Aktiv, rettet lytning' },
            { lemma: 'skelne', leftPct: 80, widthPct: 20, cue: 'Skiller to toner fra hinanden' }
        ],
        hvorfor: 'Med øret skelner dansk mellem lyd, der blot rammer dig (<em>høre</em>), aktiv opmærksomhed (<em>lytte</em>), fin sortering (<em>skelne</em>) og lukket filter (<em>overhøre</em>).',
        ord: [
            {
                lemma: 'høre', kraft: 2, retning: 'ind', linse: 'bred',
                ikonLabel: 'Lyd rammer øret',
                anker: 'Jeg hører regnen mod ruden.',
                ordbog: {
                    metafor: 'at høre efter (forstå og følge et råd)',
                    metonymi: 'at høre fra nogen (få besked eller opkald)',
                    meronymi: 'lydbølge → trommehinde → indtryk',
                    ddoUrl: ddo('høre'),
                    ddoTask: 'Find i DDO forskellen mellem "høre om", "høre fra" og "høre til".'
                }
            },
            {
                lemma: 'lytte', kraft: 4, retning: 'ud', linse: 'smal',
                ikonLabel: 'Aktivt øre',
                anker: 'Hun lytter opmærksomt til podcasten.',
                ordbog: {
                    metafor: 'at lytte til sin mavefornemmelse (tage sig selv alvorligt)',
                    metonymi: 'et lyttende øre (øret står for omsorg og nærvær)',
                    meronymi: 'vende øret → fokusere → følge lyden',
                    ddoUrl: ddo('lytte'),
                    ddoTask: 'Tjek i DDO hvorfor "lytte" næsten altid bruger præpositionen "til".'
                }
            },
            {
                lemma: 'opfange', kraft: 3, retning: 'ind', linse: 'punkt',
                ikonLabel: 'Fange et signal',
                anker: 'Han opfanger et enkelt ord i larmen.',
                ordbog: {
                    metafor: 'at opfange en stemning i rummet (fornemme noget usagt)',
                    metonymi: 'at fange en bemærkning (hånden bruges som billede på øret)',
                    meronymi: 'støj → svagt signal → grebet i luften',
                    ddoUrl: ddo('opfange'),
                    ddoTask: 'Slå "opfange" op i DDO og se både den fysiske og den overførte betydning.'
                }
            },
            {
                lemma: 'skelne', kraft: 4, retning: 'ud', linse: 'punkt',
                ikonLabel: 'Skille lyde ad',
                anker: 'Kan du skelne mellem y og ø i udtalen?',
                ordbog: {
                    metafor: 'at skelne mellem rigtigt og forkert (vurdere klart)',
                    metonymi: 'en skarp grænse (linjen står for forskellen)',
                    meronymi: 'to lyde → sammenligne → sætte grænse',
                    ddoUrl: ddo('skelne'),
                    ddoTask: 'Find i DDO hvilken præposition der følger efter "skelne" (mellem / fra).'
                }
            },
            {
                lemma: 'overhøre', kraft: 1, retning: 'ro', linse: 'lukket',
                ikonLabel: 'Lyden glider forbi',
                anker: 'Han overhørte med vilje den sure bemærkning.',
                ordbog: {
                    metafor: 'at overhøre en advarsel (ignorere et vigtigt signal)',
                    metonymi: 'hen over hovedet (lyden passerer uden at lande)',
                    meronymi: 'lyd ind → filter lukket → ingen reaktion',
                    ddoUrl: ddo('overhøre'),
                    ddoTask: 'Se i DDO de to helt forskellige betydninger af "overhøre" (ignorere vs. eksaminere).'
                }
            }
        ],
        sporjagt: [
            { saetning: 'Når jeg cykler på arbejde, ____ jeg altid til musik.', svar: 'lytter', lemma: 'lytte', feedback: '»lytte til« viser aktiv, rettet opmærksomhed.' },
            { saetning: 'Pludselig ____ vi et højt brag ude fra gaden.', svar: 'hørte', lemma: 'høre', feedback: '»høre« bruges, når en lyd rammer dig direkte.' },
            { saetning: 'I larmen fra caféen kunne hun kun ____ brudstykker af samtalen.', svar: 'opfange', feedback: '»opfange« er at gribe et svagt signal midt i støjen.' },
            { saetning: 'Det kan være svært at ____ mellem de to vokaler i starten.', svar: 'skelne', feedback: '»skelne« handler om at skille to tætte indtryk fra hinanden.' },
            { saetning: 'Han lod som ingenting og ____ den uhøflige kommentar.', svar: 'overhørte', lemma: 'overhøre', feedback: '»overhøre« betyder at lade en lyd glide forbi uden at reagere.' }
        ]
    },

    // =========================================================================
    // FELT 3–6: TRIN 2 (SÆT SELV BRIKKEN PÅ + SPORJAGT)
    // =========================================================================
    {
        id: 'felt_3',
        num: 3,
        titel: 'Berøring & greb',
        undertitel: 'Fra let berøring til hårdt pres og slip',
        trin: 2,
        trinLabel: '4 trin',
        skalaLabel: 'Kontaktkraft (1 = slip/ingen kraft → 5 = hårdt pres)',
        skalaOrder: ['slippe', 'røre', 'holde', 'gribe', 'klemme'],
        vrimmelImg: 'assets/ord_felt3_beroering.jpg',
        vrimmelAlt: 'Nordisk panoramabillede med fem grader af berøring og greb: slippe, røre, holde, gribe og klemme',
        vrimmelZones: [
            { lemma: 'slippe', leftPct: 0, widthPct: 20, cue: 'Hånden åbner sig - ballonen slipper' },
            { lemma: 'røre', leftPct: 20, widthPct: 20, cue: 'Let fingerspids-kontakt på tæppet' },
            { lemma: 'holde', leftPct: 40, widthPct: 20, cue: 'Roligt greb om kaffekoppen' },
            { lemma: 'gribe', leftPct: 60, widthPct: 20, cue: 'Fart og kraft - fanger bolden' },
            { lemma: 'klemme', leftPct: 80, widthPct: 20, cue: 'Hårdt pres om citronen' }
        ],
        hvorfor: 'Håndens verber måler <strong>kontaktkraft</strong> fra 0 (<em>slippe</em>) og 1 (<em>røre</em>) op til 5 (<em>klemme</em>) - og skelner mellem rolig fastholdelse (<em>holde</em>) og fart + greb (<em>gribe</em>).',
        ord: [
            {
                lemma: 'røre', kraft: 1, retning: 'ro', linse: 'smal',
                ikonLabel: 'Let kontakt',
                anker: 'Hun rører ved det bløde tæppe.',
                ordbog: {
                    metafor: 'en rørende film (noget rammer følelserne blidt)',
                    metonymi: 'at røre en finger (en lille bevægelse står for indsats)',
                    meronymi: 'fingerspids → berøring → overflade',
                    ddoUrl: ddo('røre'),
                    ddoTask: 'Slå "røre" op i DDO og find udtrykket "røre ved" vs. "røre rundt".'
                }
            },
            {
                lemma: 'holde', kraft: 3, retning: 'ro', linse: 'lukket',
                ikonLabel: 'Stabil fastholdelse',
                anker: 'Han holder koppen i hånden.',
                ordbog: {
                    metafor: 'at holde et løfte / at holde af nogen',
                    metonymi: 'at holde øje med (øjet står for opmærksomheden)',
                    meronymi: 'håndflade + fingre → roligt greb',
                    ddoUrl: ddo('holde'),
                    ddoTask: 'Find 2 faste udtryk med "holde" i DDO, som handler om tid eller løfter.'
                }
            },
            {
                lemma: 'gribe', kraft: 4, retning: 'ind', linse: 'punkt',
                ikonLabel: 'Bevægelse + kraft',
                anker: 'Hun griber bolden i luften.',
                ordbog: {
                    metafor: 'at gribe en chance / at begribe en idé',
                    metonymi: 'at gribe til våben (handlingen står for at starte kamp)',
                    meronymi: 'række ud → fange → lukke hånden',
                    ddoUrl: ddo('gribe'),
                    ddoTask: 'Slå "gribe" op i DDO og se sammenhængen med ordet "begribe".'
                }
            },
            {
                lemma: 'klemme', kraft: 5, retning: 'ind', linse: 'punkt',
                ikonLabel: 'Hårdt pres indad',
                anker: 'Han klemmer citronen over fisken.',
                ordbog: {
                    metafor: 'at sidde i klemme (være i en svær situation)',
                    metonymi: 'at give et klem (fysisk pres står for omsorg)',
                    meronymi: 'pres fra begge sider → ny form',
                    ddoUrl: ddo('klemme'),
                    ddoTask: 'Find i DDO hvad det betyder "at være i klemme".'
                }
            },
            {
                lemma: 'slippe', kraft: 0, retning: 'vaek', linse: 'bred',
                ikonLabel: 'Kontakten brydes',
                anker: 'Barnet slipper ballonen.',
                ordbog: {
                    metafor: 'at slippe en bekymring / at slippe for en opgave',
                    metonymi: 'at slippe tøjlerne (at opgive kontrollen)',
                    meronymi: 'åbne hånden → kraften forsvinder',
                    ddoUrl: ddo('slippe'),
                    ddoTask: 'Slå "slippe" op i DDO og sammenlign "slippe noget" med "slippe for noget".'
                }
            }
        ],
        sporjagt: [
            { saetning: 'Malingen på væggen er stadig våd, så du må ikke ____ ved den.', svar: 'røre', feedback: '»røre« er den helt lette overfladekontakt.' },
            { saetning: 'Kaffen er varm, og koppen er fuld, så jeg skal ____ den helt stille.', svar: 'holde', feedback: '»holde« viser stabil balance og rolig fastholdelse.' },
            { saetning: 'Bolden flyver hurtigt gennem luften, men målmanden når lige at ____ den.', svar: 'gribe', feedback: '»gribe« kombinerer fart og pludselig kraft.' },
            { saetning: 'Der er næsten ikke mere tandpasta tilbage i tuben, så hun må ____ den rigtig hårdt.', svar: 'klemme', feedback: '»klemme« skruer kraft-barometeret helt i top.' },
            { saetning: 'Hunden trækker i snoren ude i parken, men han tør ikke ____ den.', svar: 'slippe', feedback: '»slippe« fjerner kraften og bryder forbindelsen.' }
        ]
    },
    {
        id: 'felt_4',
        num: 4,
        titel: 'Lugt',
        undertitel: 'Neutral, behagelig, skarp eller aktiv',
        trin: 2,
        trinLabel: '4 trin',
        skalaLabel: 'Lugtstyrke (1 = svag anelse → 5 = stærk lugt)',
        skalaOrder: ['fornemme', 'dufte', 'lugte', 'snuse', 'stinke'],
        meter3Label: 'Karakter & vurdering',
        vrimmelImg: 'assets/ord_felt4_lugt.jpg',
        vrimmelAlt: 'Nordisk panoramabillede med fem måder at lugte på: fornemme, dufte, lugte, snuse og stinke',
        vrimmelZones: [
            { lemma: 'fornemme', leftPct: 0, widthPct: 20, cue: 'Svag duft af saltvand i luften' },
            { lemma: 'dufte', leftPct: 20, widthPct: 20, cue: 'Behagelig duft af brød og blomster' },
            { lemma: 'lugte', leftPct: 40, widthPct: 20, cue: 'Neutral lugt af en bestemt karakter' },
            { lemma: 'snuse', leftPct: 60, widthPct: 20, cue: 'Aktiv, nysgerrig indånding' },
            { lemma: 'stinke', leftPct: 80, widthPct: 20, cue: 'Stærk, ubehagelig lugt' }
        ],
        hvorfor: '<em>lugte</em> og <em>dufte</em> har samme retning <strong>ud</strong> fra kilden - forskellen ligger i <strong>karakteren</strong>: <em>lugte</em> udsender en lugt af en bestemt (neutral) karakter, <em>dufte</em> udsender en behagelig lugt (+), og <em>stinke</em> en stærk, ubehagelig lugt (−). <em>snuse</em> og <em>fornemme</em> vender pilen <strong>ind</strong> mod den, der sanser.',
        ord: [
            {
                lemma: 'lugte', kraft: 2, retning: 'ud', retningLabel: 'Udsender lugt', linse: 'neutral_lugt',
                ikonLabel: 'Neutral karakter (bestemt lugt)',
                anker: 'Her lugter af frisk maling.',
                ordbog: {
                    metafor: 'at lugte lunten (ane at noget er galt)',
                    metonymi: 'næse for noget (lugtesansen står for intuition)',
                    meronymi: 'kilde → neutral lugt → næsebor',
                    ddoUrl: ddo('lugte'),
                    ddoTask: 'Find i DDO forskellen mellem "det lugter af…" og "jeg lugter til…".'
                }
            },
            {
                lemma: 'dufte', kraft: 2, retning: 'ud', retningLabel: 'Udsender lugt', linse: 'behagelig_lugt',
                ikonLabel: 'Behagelig lugt (+)',
                anker: 'Brødet dufter dejligt fra bageriet.',
                ordbog: {
                    metafor: 'en duft af sommer (en stemning der vækker minder)',
                    metonymi: 'blomsterduft (duften står for selve foråret)',
                    meronymi: 'varme/blomst → let sky → velbehag',
                    ddoUrl: ddo('dufte'),
                    ddoTask: 'Tjek i DDO om "dufte" bruges om både positive og negative lugte.'
                }
            },
            {
                lemma: 'stinke', kraft: 5, retning: 'ud', retningLabel: 'Udsender stærk lugt', linse: 'ubehagelig_lugt',
                ikonLabel: 'Stærk & ubehagelig (−)',
                anker: 'Skraldespanden stinker i varmen.',
                ordbog: {
                    metafor: 'det stinker langt væk (noget er tydeligt uærligt)',
                    metonymi: 'at rynke på næsen (ansigtsudtrykket står for afsky)',
                    meronymi: 'skarp damp → kraftig lugt → afvisning',
                    ddoUrl: ddo('stinke'),
                    ddoTask: 'Find én overført betydning af "stinke" i DDO.'
                }
            },
            {
                lemma: 'snuse', kraft: 3, retning: 'ind', retningLabel: 'Trækker luft aktivt ind', linse: 'smal',
                ikonLabel: 'Aktiv indånding',
                anker: 'Hunden snuser nysgerrigt til græsset.',
                ordbog: {
                    metafor: 'at snuse rundt efter nyheder (være nysgerrig)',
                    metonymi: 'at få færten af noget (dyrets næse står for opdagelse)',
                    meronymi: 'kort indånding → tæt på → undersøgelse',
                    ddoUrl: ddo('snuse'),
                    ddoTask: 'Se i DDO hvad "at snuse til et fag" betyder.'
                }
            },
            {
                lemma: 'fornemme', kraft: 1, retning: 'ind', retningLabel: 'Svagt indtryk når frem', linse: 'svag_anelse',
                ikonLabel: 'Svag antydning',
                anker: 'Jeg kan svagt fornemme røg i luften.',
                ordbog: {
                    metafor: 'at fornemme en god stemning (mærke noget usynligt)',
                    metonymi: 'en svag fornemmelse (et lille spor står for helheden)',
                    meronymi: 'svagt spor → sansning → anelse',
                    ddoUrl: ddo('fornemme'),
                    ddoTask: 'Slå "fornemme" op i DDO og se hvordan ordet binder ydre sanser og mavefornemmelse sammen.'
                }
            }
        ],
        sporjagt: [
            { saetning: 'Hver morgen ____ der skønt af nybagte rundstykker fra bageren.', svar: 'dufter', lemma: 'dufte', feedback: '»dufte« bruges altid om en behagelig lugt.' },
            { saetning: 'Mælken er blevet for gammel - den ____ virkelig grimt!', svar: 'stinker', lemma: 'stinke', feedback: '»stinke« er en stærk, ubehagelig lugt.' },
            { saetning: 'Hunden stopper ved hvert træ for at ____ til nye spor.', svar: 'snuse', feedback: '»snuse« er den aktive, nysgerrige bevægelse med næsen.' },
            { saetning: 'Kan du ____ om kaffen er brændt på?', svar: 'lugte', feedback: '»lugte« er det neutrale standardord.' },
            { saetning: 'Man kan svagt ____ lugten af saltvand, når man nærmer sig kysten.', svar: 'fornemme', feedback: '»fornemme« bruges om et helt svagt, fint indtryk.' }
        ]
    },
    {
        id: 'felt_5',
        num: 5,
        titel: 'Smag & indtagelse',
        undertitel: 'Fra lille slurk til måltid og rolig nydelse',
        trin: 2,
        trinLabel: '4 trin',
        skalaLabel: 'Fra lille prøve til helt måltid (1 = lille dråbe → 5 = fuld nydelse)',
        skalaOrder: ['nippe', 'drikke', 'smage', 'spise', 'nyde'],
        vrimmelImg: 'assets/ord_felt5_smag.jpg',
        vrimmelAlt: 'Nordisk panoramabillede med fem måder at indtage mad og drikke på: nippe, drikke, smage, spise og nyde',
        vrimmelZones: [
            { lemma: 'nippe', leftPct: 0, widthPct: 20, cue: 'Forsigtig lille slurk af varm te' },
            { lemma: 'drikke', leftPct: 20, widthPct: 20, cue: 'Almindelig slurk vand eller kaffe' },
            { lemma: 'smage', leftPct: 40, widthPct: 20, cue: 'Prøver suppen med en ske' },
            { lemma: 'spise', leftPct: 60, widthPct: 20, cue: 'Helt måltid ved spisebordet' },
            { lemma: 'nyde', leftPct: 80, widthPct: 20, cue: 'Roligt velbehag i solen' }
        ],
        hvorfor: 'Mundens verber spænder fra helt små prøver (<em>nippe, smage</em>) over hverdagens kerneord (<em>drikke, spise</em>) til roligt nærvær og velbehag (<em>nyde</em>).',
        ord: [
            {
                lemma: 'nippe', kraft: 1, retning: 'ind', linse: 'punkt',
                ikonLabel: 'Meget lille slurk',
                anker: 'Hun nipper forsigtigt til den varme te.',
                ordbog: {
                    metafor: 'at nippe til en opgave (kun røre overfladen)',
                    metonymi: 'et lille nip (en dråbe står for en lille mængde)',
                    meronymi: 'læber → lille dråbe → pause',
                    ddoUrl: ddo('nippe'),
                    ddoTask: 'Se i DDO hvilken præposition der næsten altid følger "nippe".'
                }
            },
            {
                lemma: 'drikke', kraft: 2, retning: 'ind', linse: 'bred',
                ikonLabel: 'Væske ind',
                anker: 'Han drikker et stort glas koldt vand.',
                ordbog: {
                    metafor: 'at drikke indtrykkene ind (tage alt ind med stor lyst)',
                    metonymi: 'at drikke en kop kaffe sammen (drikken står for samvær)',
                    meronymi: 'løfte glas → slurk → slukke tørst',
                    ddoUrl: ddo('drikke'),
                    ddoTask: 'Slå "drikke" op i DDO og se bøjningen (drikker · drak · har drukket).'
                }
            },
            {
                lemma: 'smage', kraft: 3, retning: 'ind', linse: 'smal',
                ikonLabel: 'Afprøve smag',
                anker: 'Vil du smage på suppen?',
                ordbog: {
                    metafor: 'at få smag for noget (begynde at holde af en aktivitet)',
                    metonymi: 'god smag (tungen står for æstetisk sans)',
                    meronymi: 'lille bid → tunge → vurdering',
                    ddoUrl: ddo('smage'),
                    ddoTask: 'Find i DDO forskellen mellem "suppen smager godt" og "jeg smager på suppen".'
                }
            },
            {
                lemma: 'spise', kraft: 4, retning: 'ind', linse: 'lukket',
                ikonLabel: 'Fast måltid',
                anker: 'Vi spiser rugbrød og grøntsager til frokost.',
                ordbog: {
                    metafor: 'at spise nogen af med en undskyldning (give for lidt)',
                    metonymi: 'at spise ude (måltidet står for restaurantbesøget)',
                    meronymi: 'bid → tygge → blive mæt',
                    ddoUrl: ddo('spise'),
                    ddoTask: 'Find i DDO udtrykkene "spise op" og "spise ude".'
                }
            },
            {
                lemma: 'nyde', kraft: 5, retning: 'ro', linse: 'bred',
                ikonLabel: 'Roligt velbehag',
                anker: 'Vi sidder i solen og nyder kaffen.',
                ordbog: {
                    metafor: 'at nyde godt af en aftale (have fordel af noget)',
                    metonymi: 'en nydelse (følelsen står for selve tingen)',
                    meronymi: 'roligt tempo → nærvær → glæde',
                    ddoUrl: ddo('nyde'),
                    ddoTask: 'Slå "nyde" op i DDO og se eksempler på både mad, vejr og musik.'
                }
            }
        ],
        sporjagt: [
            { saetning: 'Teen er brandvarm, så hun kan kun ____ lidt til koppen.', svar: 'nippe', feedback: '»nippe til« viser en helt lille, forsigtig slurk.' },
            { saetning: 'Efter løbeturen ____ han en hel flaske vand.', svar: 'drikker', lemma: 'drikke', feedback: '»drikke« er hverdagsordet for at indtage væske.' },
            { saetning: 'Kokken rører i gryden for at ____, om der mangler salt.', svar: 'smage', feedback: '»smage« handler om at afprøve smagen.' },
            { saetning: 'Hver aften klokken seks ____ hele familien sammen.', svar: 'spiser', lemma: 'spise', feedback: '»spise« bruges om hele måltidet.' },
            { saetning: 'Efter en lang uge sætter vi os ned og ____ stilheden.', svar: 'nyder', lemma: 'nyde', feedback: '»nyde« er roligt, åbent velbehag.' }
        ]
    },
    {
        id: 'felt_6',
        num: 6,
        titel: 'Indre fornemmelse',
        undertitel: 'Fra kropstryk til følelse og helhed',
        trin: 2,
        trinLabel: '4 trin',
        skalaLabel: 'Oplevelsens styrke (1 = svag anelse → 5 = helhedsoplevelse)',
        skalaOrder: ['fornemme', 'sanse', 'føle', 'mærke', 'opleve'],
        vrimmelImg: 'assets/ord_felt6_indre.jpg',
        vrimmelAlt: 'Nordisk panoramabillede med fem grader af indre fornemmelse: fornemme, sanse, føle, mærke og opleve',
        vrimmelZones: [
            { lemma: 'fornemme', leftPct: 0, widthPct: 20, cue: 'Fin, stille anelse i lokalet' },
            { lemma: 'sanse', leftPct: 20, widthPct: 20, cue: 'Alle sanser åbne i skoven' },
            { lemma: 'føle', leftPct: 40, widthPct: 20, cue: 'Indre ro og tryghed' },
            { lemma: 'mærke', leftPct: 60, widthPct: 20, cue: 'Tydelig kold vind mod huden' },
            { lemma: 'opleve', leftPct: 80, widthPct: 20, cue: 'Stor helhedsoplevelse under nordlyset' }
        ],
        hvorfor: 'Dansk skelner fint mellem <strong>direkte fysisk indtryk</strong> (<em>mærke</em>), <strong>indre tilstand</strong> (<em>føle</em>), <strong>svag anelse</strong> (<em>fornemme</em>), <strong>helheds-hændelse</strong> (<em>opleve</em>) og <strong>åben opmærksomhed</strong> (<em>sanse</em>).',
        ord: [
            {
                lemma: 'mærke', kraft: 3, retning: 'ind', linse: 'punkt',
                ikonLabel: 'Tydeligt indtryk',
                anker: 'Jeg kan mærke den kolde vind i ansigtet.',
                ordbog: {
                    metafor: 'at lægge mærke til noget (opdage en detalje)',
                    metonymi: 'et mærke på huden (sporet står for påvirkningen)',
                    meronymi: 'hud/krop → tydeligt signal → bevidsthed',
                    ddoUrl: ddo('mærke'),
                    ddoTask: 'Find i DDO udtrykket "lægge mærke til" og "mærke efter".'
                }
            },
            {
                lemma: 'føle', kraft: 3, retning: 'ro', linse: 'bred',
                ikonLabel: 'Indre tilstand',
                anker: 'Hun føler sig tryg i det nye kvarter.',
                ordbog: {
                    metafor: 'at føle med nogen (vise empati)',
                    metonymi: 'at føle sig frem (hånden står for forsigtig prøven)',
                    meronymi: 'indre tilstand → stemning → ord',
                    ddoUrl: ddo('føle'),
                    ddoTask: 'Sammenlign i DDO "føle sig træt" med "føle på stoffet".'
                }
            },
            {
                lemma: 'fornemme', kraft: 1, retning: 'ind', linse: 'smal',
                ikonLabel: 'Fin anelse',
                anker: 'Jeg fornemmer, at han er lidt nervøs.',
                ordbog: {
                    metafor: 'en god fornemmelse i maven (intuition)',
                    metonymi: 'mellem linjerne (små tegn står for hele stemningen)',
                    meronymi: 'svage signaler → stille tolkning → anelse',
                    ddoUrl: ddo('fornemme'),
                    ddoTask: 'Se i DDO hvordan "fornemme" adskiller sig fra "vide".'
                }
            },
            {
                lemma: 'opleve', kraft: 4, retning: 'ind', linse: 'bred',
                ikonLabel: 'Helheds-hændelse',
                anker: 'Vi oplevede en fantastisk koncert i går.',
                ordbog: {
                    metafor: 'at opleve modgang (gennemleve en svær periode)',
                    metonymi: 'en oplevelse for livet (øjeblikket står for mindet)',
                    meronymi: 'hændelse → indtryk → minde',
                    ddoUrl: ddo('opleve'),
                    ddoTask: 'Slå "opleve" op i DDO og se eksempler på både begivenheder og følelser.'
                }
            },
            {
                lemma: 'sanse', kraft: 2, retning: 'ind', linse: 'bred',
                ikonLabel: 'Åbne sanser',
                anker: 'I skoven kan man sanse både lyd, lys og duft.',
                ordbog: {
                    metafor: 'at have sans for humor (evne til at opfatte nuancer)',
                    metonymi: 'fra sans og samling (sanserne står for ro og fornuft)',
                    meronymi: 'øjne + ører + hud → samlet nærvær',
                    ddoUrl: ddo('sanse'),
                    ddoTask: 'Find i DDO udtrykket "have sans for".'
                }
            }
        ],
        sporjagt: [
            { saetning: 'Da hun går ud uden jakke, kan hun straks ____ kulden.', svar: 'mærke', feedback: '»mærke« er det direkte, tydelige fysiske indtryk.' },
            { saetning: 'Efter ferien ____ han sig helt udhvilet og glad.', svar: 'føler', lemma: 'føle', feedback: '»føle sig« beskriver en indre tilstand.' },
            { saetning: 'Ingen sagde noget, men jeg kunne ____ en let spænding i lokalet.', svar: 'fornemme', feedback: '»fornemme« bruges om svage, usagte signaler.' },
            { saetning: 'På rejsen til Island ____ de nordlyset for første gang.', svar: 'oplevede', lemma: 'opleve', feedback: '»opleve« omfatter en hel begivenhed, der sætter spor.' },
            { saetning: 'Når man sidder helt stille, kan man ____ hele rummet omkring sig.', svar: 'sanse', feedback: '»sanse« er at tage verden ind med alle sanser åbne.' }
        ]
    },

    // =========================================================================
    // FELT 7–10: TRIN 3 (BYG SELV SKALAEN 1→5 + SPORJAGT)
    // =========================================================================
    {
        id: 'felt_7',
        num: 7,
        titel: 'Stemme & samtale',
        undertitel: 'Fra stille hvisken til fortælling og råb',
        trin: 3,
        trinLabel: '4 trin',
        skalaLabel: 'Lydstyrke & udfoldelse (1 = helt stille → 5 = meget højt)',
        skalaOrder: ['hviske', 'sige', 'tale', 'fortælle', 'råbe'],
        vrimmelImg: 'assets/ord_felt7_stemme.jpg',
        vrimmelAlt: 'Nordisk panoramabillede med fem måder at bruge stemmen på: hviske, sige, tale, fortælle og råbe',
        vrimmelZones: [
            { lemma: 'hviske', leftPct: 0, widthPct: 20, cue: 'Helt stille ind i øret' },
            { lemma: 'sige', leftPct: 20, widthPct: 20, cue: 'Kort, direkte hilsen' },
            { lemma: 'tale', leftPct: 40, widthPct: 20, cue: 'Rolig samtale ved bordet' },
            { lemma: 'fortælle', leftPct: 60, widthPct: 20, cue: 'Levende historie for flere' },
            { lemma: 'råbe', leftPct: 80, widthPct: 20, cue: 'Fuld stemme over pladsen' }
        ],
        hvorfor: 'Stemmeverberne spænder fra helt stille <em>hvisken</em> (1) over kort <em>sige</em> (2), almindelig <em>tale</em> (3) og udfoldet <em>fortælle</em> (4) til fuld lydstyrke i <em>råbe</em> (5).',
        ord: [
            {
                lemma: 'hviske', kraft: 1, retning: 'ud', linse: 'smal',
                ikonLabel: 'Meget stille',
                anker: 'Hun hvisker en hemmelighed i hans øre.',
                ordbog: {
                    metafor: 'vinden hvisker i træerne (blød, lav lyd)',
                    metonymi: 'i krogene (lav stemme står for rygter)',
                    meronymi: 'åndedræt → ingen stemmebånd → tæt kontakt',
                    ddoUrl: ddo('hviske'),
                    ddoTask: 'Slå "hviske" op i DDO og se hvilke ord der beskriver lav stemme.'
                }
            },
            {
                lemma: 'sige', kraft: 2, retning: 'ud', linse: 'punkt',
                ikonLabel: 'Konkret ytring',
                anker: 'Hun siger tak for hjælpen.',
                ordbog: {
                    metafor: 'det siger sig selv (det er helt oplagt)',
                    metonymi: 'at have noget at skulle have sagt (stemmen står for magt)',
                    meronymi: 'tanke → kort sætning → modtager',
                    ddoUrl: ddo('sige'),
                    ddoTask: 'Sammenlign i DDO hvornår dansk bruger "sige" frem for "tale".'
                }
            },
            {
                lemma: 'tale', kraft: 3, retning: 'ud', linse: 'bred',
                ikonLabel: 'Sammenhængende tale',
                anker: 'De taler roligt sammen i en time.',
                ordbog: {
                    metafor: 'tallene taler for sig selv (fakta overbeviser)',
                    metonymi: 'at tage ordet (tiden på scenen står for tale)',
                    meronymi: 'stemme → sætninger → samtale',
                    ddoUrl: ddo('tale'),
                    ddoTask: 'Tjek i DDO udtrykkene "tale med", "tale om" og "tale dansk".'
                }
            },
            {
                lemma: 'fortælle', kraft: 4, retning: 'ud', linse: 'bred',
                ikonLabel: 'Folde en historie ud',
                anker: 'Han fortæller om sin rejse til hele bordet.',
                ordbog: {
                    metafor: 'billedet fortæller en hel historie (viser meget uden ord)',
                    metonymi: 'en god fortæller (stemmen står for selve historien)',
                    meronymi: 'begyndelse → midte → pointe',
                    ddoUrl: ddo('fortælle'),
                    ddoTask: 'Find i DDO forskellen mellem "sige noget" og "fortælle om noget".'
                }
            },
            {
                lemma: 'råbe', kraft: 5, retning: 'ud', linse: 'bred',
                ikonLabel: 'Fuld lydstyrke',
                anker: 'Han råber hendes navn over pladsen.',
                ordbog: {
                    metafor: 'det råber til himlen (noget er helt urimeligt)',
                    metonymi: 'at råbe op (høj lyd står for protest)',
                    meronymi: 'dyb indånding → fuld kraft → lang afstand',
                    ddoUrl: ddo('råbe'),
                    ddoTask: 'Find i DDO forskellen på "råbe til nogen" og "råbe ad nogen".'
                }
            }
        ],
        sporjagt: [
            { saetning: 'Barnet sover, så vi må ____ helt stille.', svar: 'hviske', feedback: '»hviske« ligger lavest på lydskalaen.' },
            { saetning: 'Husk at ____ godmorgen, når du møder kollegerne.', svar: 'sige', feedback: '»sige« bruges om en konkret, afgrænset ytring.' },
            { saetning: 'Hun kan ____ både dansk, engelsk og arabisk.', svar: 'tale', feedback: '»tale« bruges om sprog og længere samtale.' },
            { saetning: 'Bedstefar sidder i sofaen og ____ om sin barndom.', svar: 'fortæller', lemma: 'fortælle', feedback: '»fortælle« folder en sammenhængende historie ud.' },
            { saetning: 'Han stod langt væk på perronen og måtte ____ for at blive hørt.', svar: 'råbe', feedback: '»råbe« har maksimal styrke og rækkevidde.' }
        ]
    },
    {
        id: 'felt_8',
        num: 8,
        titel: 'Bevægelse i rummet',
        undertitel: 'Byg skalaen fra langsom slentren til spurt',
        trin: 3,
        trinLabel: 'Byg skalaen',
        skalaLabel: 'Tempo & energi (1 = helt langsomt → 5 = topfart)',
        skalaOrder: ['slentre', 'gå', 'trave', 'løbe', 'spurte'],
        vrimmelImg: 'assets/ord_felt8_bevaegelse.jpg',
        vrimmelAlt: 'Nordisk panoramabillede med fem måder at bevæge sig på: slentre, gå, trave, løbe og spurte',
        vrimmelZones: [
            { lemma: 'slentre', leftPct: 0, widthPct: 20, cue: 'Hænderne i lommen · roligt ved vandet' },
            { lemma: 'gå', leftPct: 20, widthPct: 20, cue: 'Almindelig gang på fortovet' },
            { lemma: 'trave', leftPct: 40, widthPct: 20, cue: 'Lange, faste skridt med rygsæk' },
            { lemma: 'løbe', leftPct: 60, widthPct: 20, cue: 'Jævnt løb på parkstien' },
            { lemma: 'spurte', leftPct: 80, widthPct: 20, cue: 'Topfart mod togets dør' }
        ],
        hvorfor: 'Danske bevægelsesverber pakker <strong>hastighed og kropsholdning</strong> direkte ind i ét ord - fra afslappet <em>slentre</em> (1) til målrettet <em>trave</em> (3) og maksimal <em>spurte</em> (5).',
        ord: [
            {
                lemma: 'slentre', kraft: 1, retning: 'frem', linse: 'bred',
                ikonLabel: 'Helt afslappet',
                anker: 'Vi slentrer langs havnen i aftensolen.',
                ordbog: {
                    metafor: 'at slentre gennem dagen (tage livet uden hastværk)',
                    metonymi: 'rolige skridt (tempoet står for feriestemning)',
                    meronymi: 'løse skuldre → langsomme skridt → intet mål',
                    ddoUrl: ddo('slentre'),
                    ddoTask: 'Slå "slentre" op i DDO og find et synonym for langsom gang.'
                }
            },
            {
                lemma: 'gå', kraft: 2, retning: 'frem', linse: 'bred',
                ikonLabel: 'Normal gang',
                anker: 'Jeg går til stationen hver morgen.',
                ordbog: {
                    metafor: 'tiden går / det går godt (livet som bevægelse fremad)',
                    metonymi: 'at gå af (træde tilbage fra en post)',
                    meronymi: 'én fod foran den anden → stabil rytme',
                    ddoUrl: ddo('gå'),
                    ddoTask: 'Find 2 overførte betydninger af "gå" i DDO (fx om tid eller maskiner).'
                }
            },
            {
                lemma: 'trave', kraft: 3, retning: 'frem', linse: 'smal',
                ikonLabel: 'Rask & målrettet',
                anker: 'De traver ti kilometer gennem skoven.',
                ordbog: {
                    metafor: 'at trave rundt i de samme tanker (gentage et spor)',
                    metonymi: 'en rask travetur (skridtene står for motion)',
                    meronymi: 'lange skridt → fast rytme → lang distance',
                    ddoUrl: ddo('trave'),
                    ddoTask: 'Se i DDO hvordan "trave" bruges om både mennesker og heste.'
                }
            },
            {
                lemma: 'løbe', kraft: 4, retning: 'frem', linse: 'smal',
                ikonLabel: 'Hurtigt løb',
                anker: 'Hun løber en tur i parken tre gange om ugen.',
                ordbog: {
                    metafor: 'tiden løber fra os / vandet løber (hurtig strøm)',
                    metonymi: 'at løbe en risiko (bevægelsen står for udfordringen)',
                    meronymi: 'afsæt → svæv → hurtig rytme',
                    ddoUrl: ddo('løbe'),
                    ddoTask: 'Find i DDO udtrykket "løbe tør for".'
                }
            },
            {
                lemma: 'spurte', kraft: 5, retning: 'frem', linse: 'punkt',
                ikonLabel: 'Maksimal fart',
                anker: 'Han spurter for at nå det sidste tog.',
                ordbog: {
                    metafor: 'en slutspurt før eksamen (høj indsats til sidst)',
                    metonymi: 'fuld spurt (topfart står for travlhed)',
                    meronymi: 'eksplosivt afsæt → topfart → kort strækning',
                    ddoUrl: ddo('spurte'),
                    ddoTask: 'Slå "spurte" op i DDO og se sammenhængen med "slutspurt".'
                }
            }
        ],
        sporjagt: [
            { saetning: 'Søndag eftermiddag ____ vi stille og roligt ned ad gågaden.', svar: 'slentrer', lemma: 'slentre', feedback: '»slentre« er langsom, afslappet gang uden hastværk.' },
            { saetning: 'Dørene på toget er ved at lukke, så han må ____ de sidste 50 meter!', svar: 'spurte', feedback: '»spurte« er topfart på en kort strækning.' },
            { saetning: 'Vi har gode vandrestøvler på og ____ gennem skoven hele dagen.', svar: 'traver', lemma: 'trave', feedback: '»trave« viser raske, udholdende skridt over længere afstand.' },
            { saetning: 'Der er kun 500 meter, så jeg ____ bare hen til skolen.', svar: 'går', lemma: 'gå', feedback: '»gå« er den neutrale, daglige gang.' },
            { saetning: 'Hun træner til et halvmaraton og ____ næsten hver morgen.', svar: 'løber', lemma: 'løbe', feedback: '»løbe« er almindeligt, hurtigt løb.' }
        ]
    },
    {
        id: 'felt_9',
        num: 9,
        titel: 'Kropsstilling & balance',
        undertitel: 'Byg skalaen fra fuld hvile til oprejst balance',
        trin: 3,
        trinLabel: 'Byg skalaen',
        skalaLabel: 'Kropsspænding (1 = helt afslappet → 5 = oprejst & aktiv)',
        skalaOrder: ['hvile', 'ligge', 'læne sig', 'sidde', 'stå'],
        vrimmelImg: 'assets/ord_felt9_kropsstilling.jpg',
        vrimmelAlt: 'Nordisk panoramabillede med fem kropsstillinger: hvile, ligge, læne sig, sidde og stå',
        vrimmelZones: [
            { lemma: 'hvile', leftPct: 0, widthPct: 20, cue: 'Helt afslappet med lukkede øjne' },
            { lemma: 'ligge', leftPct: 20, widthPct: 20, cue: 'Vandret på sofaen med bog' },
            { lemma: 'læne sig', leftPct: 40, widthPct: 20, cue: 'Skrå støtte mod muren' },
            { lemma: 'sidde', leftPct: 60, widthPct: 20, cue: 'Oprejst ved kaffebordet' },
            { lemma: 'stå', leftPct: 80, widthPct: 20, cue: 'Lodret balance ved vinduet' }
        ],
        hvorfor: 'På dansk beskriver vi sjældent blot at noget "er" et sted - vi mærker straks kroppens eller tingens <strong>balance og spænding</strong>: helt afslappet (<em>hvile</em>), vandret (<em>ligge</em>), støttet (<em>læne sig</em>), siddende (<em>sidde</em>) eller lodret (<em>stå</em>).',
        ord: [
            {
                lemma: 'hvile', kraft: 1, retning: 'ro', linse: 'bred',
                ikonLabel: 'Fuld afslapning',
                anker: 'Han hviler benene efter den lange gåtur.',
                ordbog: {
                    metafor: 'ansvaret hviler på dine skuldre (vægt der ligger fast)',
                    metonymi: 'at hvile i sig selv (ro i kroppen står for indre tryghed)',
                    meronymi: 'afspænding → rolig vejrtrækning → ny energi',
                    ddoUrl: ddo('hvile'),
                    ddoTask: 'Find i DDO udtrykket "hvile i sig selv".'
                }
            },
            {
                lemma: 'ligge', kraft: 2, retning: 'ned', linse: 'bred',
                ikonLabel: 'Vandret flade',
                anker: 'Bogen ligger på bordet, og katten ligger i sofaen.',
                ordbog: {
                    metafor: 'der ligger et stort arbejde bag (noget udgør grundlaget)',
                    metonymi: 'hvordan landet ligger (stillingen står for situationen)',
                    meronymi: 'vandret kontakt → bred støtteflade',
                    ddoUrl: ddo('ligge'),
                    ddoTask: 'Se i DDO hvordan "ligge" bruges om byer og bygninger (fx "Aarhus ligger i Jylland").'
                }
            },
            {
                lemma: 'læne sig', kraft: 3, retning: 'ro', linse: 'smal',
                ikonLabel: 'Støtte mod flade',
                anker: 'Hun læner sig tilbage i stolen og lytter.',
                ordbog: {
                    metafor: 'at læne sig op ad en ekspert (støtte sig til andres viden)',
                    metonymi: 'en skulder at læne sig op ad (fysisk støtte står for hjælp)',
                    meronymi: 'skrå vinkel → kontakt med rygstød → aflastning',
                    ddoUrl: ddo('læne'),
                    ddoTask: 'Slå "læne" op i DDO og find udtrykket "læne sig op ad".'
                }
            },
            {
                lemma: 'sidde', kraft: 4, retning: 'ro', linse: 'smal',
                ikonLabel: 'Oprejst hvile',
                anker: 'Vi sidder omkring bordet og drikker kaffe.',
                ordbog: {
                    metafor: 'jakken sidder godt / ordet sidder fast i hukommelsen',
                    metonymi: 'at sidde i bestyrelsen (pladsen står for posten)',
                    meronymi: 'bøjet krop → stabil base → frie hænder',
                    ddoUrl: ddo('sidde'),
                    ddoTask: 'Find i DDO hvordan "sidde" bruges om tøj, der passer godt.'
                }
            },
            {
                lemma: 'stå', kraft: 5, retning: 'op', linse: 'punkt',
                ikonLabel: 'Lodret balance',
                anker: 'Kaffen står på bordet, og han står ved vinduet.',
                ordbog: {
                    metafor: 'hvordan står det til? / at stå fast på sin mening',
                    metonymi: 'at stå ved sit ord (oprejst krop står for trofasthed)',
                    meronymi: 'fødder i gulvet → lodret rygsøjle → parathed',
                    ddoUrl: ddo('stå'),
                    ddoTask: 'Slå "stå" op i DDO og find udtrykket "stå fast på noget".'
                }
            }
        ],
        sporjagt: [
            { saetning: 'Efter løbeturen har hun brug for at ____ sig lidt på sofaen.', svar: 'hvile', feedback: '»hvile« er helt nede på 1 i spænding - ren restitution.' },
            { saetning: 'Nøglerne ____ fladt ved siden af telefonen.', svar: 'ligger', lemma: 'ligge', feedback: '»ligge« bruges om ting og kroppe i vandret position.' },
            { saetning: 'Han er træt i ryggen og ____ sig op ad muren.', svar: 'læner', lemma: 'læne sig', feedback: '»læne sig« viser skrå støtte mod en flade.' },
            { saetning: 'Alle kursisterne ____ klar ved deres borde.', svar: 'sidder', lemma: 'sidde', feedback: '»sidde« er opret hvile med frie hænder.' },
            { saetning: 'Vasen ____ højt og rankt midt på hylden.', svar: 'står', lemma: 'stå', feedback: '»stå« bruges om lodret balance og opret form.' }
        ]
    },
    {
        id: 'felt_10',
        num: 10,
        titel: 'Kraft & håndtering',
        undertitel: 'Byg skalaen fra roligt tryk til kast gennem luften',
        trin: 3,
        trinLabel: 'Byg skalaen',
        skalaLabel: 'Rækkevidde & bevægelsesenergi (1 = på stedet → 5 = gennem luften)',
        skalaOrder: ['trykke', 'trække', 'skubbe', 'løfte', 'kaste'],
        vrimmelImg: 'assets/ord_felt10_kraft.jpg',
        vrimmelAlt: 'Nordisk panoramabillede med fem måder at bruge fysisk kraft på: trykke, trække, skubbe, løfte og kaste',
        vrimmelZones: [
            { lemma: 'trykke', leftPct: 0, widthPct: 20, cue: 'Punktpres på en knap' },
            { lemma: 'trække', leftPct: 20, widthPct: 20, cue: 'Trækker døren ind mod sig' },
            { lemma: 'skubbe', leftPct: 40, widthPct: 20, cue: 'Skubber barnevognen fremad' },
            { lemma: 'løfte', leftPct: 60, widthPct: 20, cue: 'Løfter kassen opad' },
            { lemma: 'kaste', leftPct: 80, widthPct: 20, cue: 'Kaster bolden gennem luften' }
        ],
        hvorfor: 'Kraftverberne styrer <strong>retning og energi</strong> i rummet: ned på stedet (<em>trykke</em>), ind mod dig selv (<em>trække</em>), væk fra dig (<em>skubbe</em>), op mod tyngdekraften (<em>løfte</em>) og fri flugt gennem luften (<em>kaste</em>).',
        ord: [
            {
                lemma: 'trykke', kraft: 1, retning: 'ned', linse: 'punkt',
                ikonLabel: 'Pres på stedet',
                anker: 'Tryk på den grønne knap for at starte.',
                ordbog: {
                    metafor: 'at trykke stemningen / et tryk på skuldrene (mentalt pres)',
                    metonymi: 'at trykke hånd (håndtrykket står for hilsen eller aftale)',
                    meronymi: 'finger → punktpres → klik',
                    ddoUrl: ddo('trykke'),
                    ddoTask: 'Find i DDO udtrykket "trykke på" og "trykke i hånden".'
                }
            },
            {
                lemma: 'trække', kraft: 2, retning: 'ind', linse: 'smal',
                ikonLabel: 'Kraft ind mod dig',
                anker: 'Du skal trække døren ind mod dig selv.',
                ordbog: {
                    metafor: 'at trække tiden ud / at trække sig tilbage',
                    metonymi: 'at trække vejret (bevægelsen står for ro og liv)',
                    meronymi: 'greb → kraft bagud → tingen nærmer sig',
                    ddoUrl: ddo('trække'),
                    ddoTask: 'Slå "trække" op i DDO og se forskellen på "trække i", "trække fra" og "trække vejret".'
                }
            },
            {
                lemma: 'skubbe', kraft: 3, retning: 'ud', linse: 'smal',
                ikonLabel: 'Kraft væk fra dig',
                anker: 'Hun skubber barnevognen op ad bakken.',
                ordbog: {
                    metafor: 'at skubbe et problem foran sig (udsætte noget svært)',
                    metonymi: 'et kærligt skub (fysisk kraft står for opmuntring)',
                    meronymi: 'håndflader frem → kraft udad → bevægelse væk',
                    ddoUrl: ddo('skubbe'),
                    ddoTask: 'Find i DDO udtrykket "skubbe noget foran sig".'
                }
            },
            {
                lemma: 'løfte', kraft: 4, retning: 'op', linse: 'smal',
                ikonLabel: 'Op mod tyngden',
                anker: 'Han løfter den tunge kasse op på bordet.',
                ordbog: {
                    metafor: 'at løfte stemningen / at løfte en opgave i flok',
                    metonymi: 'et løft i kvaliteten (højde står for forbedring)',
                    meronymi: 'greb nedefra → kraft opad → højere niveau',
                    ddoUrl: ddo('løfte'),
                    ddoTask: 'Se i DDO hvordan "løfte" både er et verbum og et navneord ("et løfte").'
                }
            },
            {
                lemma: 'kaste', kraft: 5, retning: 'vaek', linse: 'bred',
                ikonLabel: 'Gennem luften',
                anker: 'Hun kaster bolden over til sin ven.',
                ordbog: {
                    metafor: 'at kaste sig ud i noget nyt / at kaste lys over en sag',
                    metonymi: 'at kaste et blik på noget (blikket bevæger sig som en bold)',
                    meronymi: 'sving med armen → slip → bue gennem luften',
                    ddoUrl: ddo('kaste'),
                    ddoTask: 'Find i DDO udtrykket "kaste lys over" og "kaste sig ud i".'
                }
            }
        ],
        sporjagt: [
            { saetning: 'Når bussen nærmer sig dit stop, skal du ____ på stopknappen.', svar: 'trykke', feedback: '»trykke« er målrettet pres på ét punkt.' },
            { saetning: 'Der står "TRÆK" på skiltet, så du skal ____ døren ind mod dig.', svar: 'trække', feedback: '»trække« flytter tingen ind mod din egen krop.' },
            { saetning: 'Bilen gik i stå, så vi måtte ____ den ind til siden.', svar: 'skubbe', feedback: '»skubbe« sender kraften væk fra kroppen.' },
            { saetning: 'Kufferten er tung - kan du hjælpe mig med at ____ den op i bagagerummet?', svar: 'løfte', feedback: '»løfte« arbejder opad mod tyngdekraften.' },
            { saetning: 'Han ____ nøglerne over bordet til mig.', svar: 'kastede', lemma: 'kaste', feedback: '»kaste« sender tingen frit gennem luften.' }
        ]
    },
    {
        id: 'felt_11',
        num: 11,
        titel: 'Placere & flytte ting',
        undertitel: 'Fra vandret og lodret placering til flytning i rummet',
        trin: 3,
        trinLabel: '4 trin',
        skalaLabel: 'Bevægelse i rummet (1 = vandret på stedet → 5 = hente udefra)',
        skalaOrder: ['lægge', 'sætte', 'stille', 'flytte', 'hente'],
        vrimmelImg: 'assets/ord_felt11_placere.jpg',
        vrimmelAlt: 'Nordisk panoramabillede med fem måder at placere og flytte ting på: lægge, sætte, stille, flytte og hente',
        vrimmelZones: [
            { lemma: 'lægge', leftPct: 0, widthPct: 20, cue: 'Lægger bogen fladt ned' },
            { lemma: 'sætte', leftPct: 20, widthPct: 20, cue: 'Sætter koppen roligt på bordet' },
            { lemma: 'stille', leftPct: 40, widthPct: 20, cue: 'Stiller den høje vase oprejst' },
            { lemma: 'flytte', leftPct: 60, widthPct: 20, cue: 'Flytter stolen fra A til B' },
            { lemma: 'hente', leftPct: 80, widthPct: 20, cue: 'Henter en pakke med hjem' }
        ],
        hvorfor: 'På dansk afslører placeringsverbet tingens <strong>form</strong>: vandret (<em>lægge</em>), fast base (<em>sætte</em>) eller lodret/høj (<em>stille</em>) - og når tingen skifter sted i rummet bruges <em>flytte</em> og <em>hente</em>.',
        ord: [
            {
                lemma: 'lægge', kraft: 1, retning: 'ned', linse: 'bred',
                ikonLabel: 'Placere vandret',
                anker: 'Jeg lægger bogen fladt på bordet.',
                ordbog: {
                    metafor: 'at lægge mærke til noget / at lægge en plan',
                    metonymi: 'at lægge hovedet i blød (hovedet står for tænkning)',
                    meronymi: 'holde ting → sænke vandret → hvile på flade',
                    ddoUrl: ddo('lægge'),
                    ddoTask: 'Slå "lægge" op i DDO og se bøjningen (lægger · lagde · har lagt).'
                }
            },
            {
                lemma: 'sætte', kraft: 2, retning: 'ned', linse: 'smal',
                ikonLabel: 'Placere med base',
                anker: 'Hun sætter kaffekoppen på bordet.',
                ordbog: {
                    metafor: 'at sætte pris på noget / at sætte grænser',
                    metonymi: 'at sætte sig i nogens sted (pladsen står for perspektivet)',
                    meronymi: 'føre ned → fast bund → ro på stedet',
                    ddoUrl: ddo('sætte'),
                    ddoTask: 'Find i DDO udtrykket "sætte pris på" og "sætte i gang".'
                }
            },
            {
                lemma: 'stille', kraft: 3, retning: 'op', linse: 'punkt',
                ikonLabel: 'Placere oprejst',
                anker: 'Han stiller vasen og skoene pænt på plads.',
                ordbog: {
                    metafor: 'at stille et spørgsmål / at stille krav',
                    metonymi: 'at stille op til valg (at træde frem står for kandidatur)',
                    meronymi: 'løfte op → lodret balance → fast plads',
                    ddoUrl: ddo('stille'),
                    ddoTask: 'Se i DDO hvordan "stille" bruges i "stille et spørgsmål".'
                }
            },
            {
                lemma: 'flytte', kraft: 4, retning: 'frem', linse: 'bred',
                ikonLabel: 'Fra A til B',
                anker: 'Vi flytter bordet hen til vinduet.',
                ordbog: {
                    metafor: 'at flytte grænser (skabe forandring)',
                    metonymi: 'at flytte sammen (adressen står for parforholdet)',
                    meronymi: 'løfte fra A → bære → sætte på B',
                    ddoUrl: ddo('flytte'),
                    ddoTask: 'Slå "flytte" op i DDO og sammenlign "flytte en stol" med "flytte til Aarhus".'
                }
            },
            {
                lemma: 'hente', kraft: 5, retning: 'ind', linse: 'bred',
                ikonLabel: 'Gå ud & tage med ind',
                anker: 'Jeg henter børnene i børnehaven klokken fire.',
                ordbog: {
                    metafor: 'at hente inspiration / at hente hjælp',
                    metonymi: 'at hente en sejr hjem (bevægelsen står for resultatet)',
                    meronymi: 'gå ud → tage med → vende tilbage',
                    ddoUrl: ddo('hente'),
                    ddoTask: 'Find i DDO forskellen på "hente" (ind mod dig) og "bringe" (ud fra dig).'
                }
            }
        ],
        sporjagt: [
            { saetning: 'Du må gerne ____ avisen fladt på sofabordet.', svar: 'lægge', feedback: '»lægge« bruges, når tingen ender vandret.' },
            { saetning: 'Jeg ____ lige kopperne og tallerkenerne på bordet.', svar: 'sætter', lemma: 'sætte', feedback: '»sætte« placerer ting med en stabil base.' },
            { saetning: 'Kan du ____ den høje vase op på hylden?', svar: 'stille', feedback: '»stille« placerer høje, oprejste ting lodret.' },
            { saetning: 'Næste måned skal vi ____ til en større lejlighed.', svar: 'flytte', feedback: '»flytte« skifter placering fra sted A til sted B.' },
            { saetning: 'Jeg skal lige ned på posthuset og ____ en pakke.', svar: 'hente', feedback: '»hente« betyder at tage ud efter noget og bringe det tilbage.' }
        ]
    },
    {
        id: 'felt_12',
        num: 12,
        titel: 'Åbne, lukke & udveksle',
        undertitel: 'Fra lukket ramme til åbning og udveksling mellem mennesker',
        trin: 3,
        trinLabel: '4 trin',
        skalaLabel: 'Åbning & rækkevidde (1 = lukke i → 5 = bringe ud til en anden)',
        skalaOrder: ['lukke', 'åbne', 'tage', 'give', 'bringe'],
        vrimmelImg: 'assets/ord_felt12_udveksle.jpg',
        vrimmelAlt: 'Nordisk panoramabillede med fem handlinger: lukke, åbne, tage, give og bringe',
        vrimmelZones: [
            { lemma: 'lukke', leftPct: 0, widthPct: 20, cue: 'Lukker døren tæt i' },
            { lemma: 'åbne', leftPct: 20, widthPct: 20, cue: 'Åbner vinduet mod frisk luft' },
            { lemma: 'tage', leftPct: 40, widthPct: 20, cue: 'Tager et æble ind til sig' },
            { lemma: 'give', leftPct: 60, widthPct: 20, cue: 'Rækker en gave over til en ven' },
            { lemma: 'bringe', leftPct: 80, widthPct: 20, cue: 'Bærer en pakke ud til en anden' }
        ],
        hvorfor: 'Her styrer du både <strong>grænser</strong> (<em>lukke</em> vs. <em>åbne</em>) og <strong>retningen mellem mennesker</strong>: ind mod dig selv (<em>tage</em>), fra hånd til hånd (<em>give</em>) og ud gennem rummet til en modtager (<em>bringe</em>).',
        ord: [
            {
                lemma: 'lukke', kraft: 1, retning: 'ro', linse: 'lukket',
                ikonLabel: 'Lukke rammen i',
                anker: 'Det trækker - kan du lukke vinduet?',
                ordbog: {
                    metafor: 'at lukke øjnene for et problem (ignorere noget)',
                    metonymi: 'butikken lukker kl. 18 (døren står for åbningstiden)',
                    meronymi: 'føre dør i → klik → lukket rum',
                    ddoUrl: ddo('lukke'),
                    ddoTask: 'Find i DDO forskellen mellem "lukke døren" og "lukke op".'
                }
            },
            {
                lemma: 'åbne', kraft: 2, retning: 'ud', linse: 'bred',
                ikonLabel: 'Bryde rammen op',
                anker: 'Hun åbner vinduet for at få frisk luft.',
                ordbog: {
                    metafor: 'at åbne sig for en ven / at åbne nye døre (skabe muligheder)',
                    metonymi: 'at åbne en konto (starten står for adgangen)',
                    meronymi: 'dreje håndtag → skubbe op → fri passage',
                    ddoUrl: ddo('åbne'),
                    ddoTask: 'Slå "åbne" op i DDO og find udtrykket "åbne op for noget".'
                }
            },
            {
                lemma: 'tage', kraft: 3, retning: 'ind', linse: 'smal',
                ikonLabel: 'Gribe ind mod sig',
                anker: 'Han tager et friskt æble fra skålen.',
                ordbog: {
                    metafor: 'at tage en beslutning / at tage sig tid',
                    metonymi: 'at tage toget (at bruge transportmidlet)',
                    meronymi: 'række ud → gribe → føre ind mod sig',
                    ddoUrl: ddo('tage'),
                    ddoTask: 'Find 3 faste udtryk med "tage" i DDO (fx tage på, tage af, tage fejl).'
                }
            },
            {
                lemma: 'give', kraft: 4, retning: 'ud', linse: 'smal',
                ikonLabel: 'Fra hånd til hånd',
                anker: 'Hun giver sin ven en lille gave.',
                ordbog: {
                    metafor: 'at give mening / at give et godt råd',
                    metonymi: 'at give en hånd med (hånden står for hjælp)',
                    meronymi: 'række frem → overlevere → ny ejer',
                    ddoUrl: ddo('give'),
                    ddoTask: 'Slå "give" op i DDO og find udtrykket "give mening" og "give op".'
                }
            },
            {
                lemma: 'bringe', kraft: 5, retning: 'frem', linse: 'bred',
                ikonLabel: 'Bære ud til modtager',
                anker: 'Buddet bringer blomster ud til døren.',
                ordbog: {
                    metafor: 'at bringe glæde / at bringe et emne på bane',
                    metonymi: 'at bringe nyheder (leveringen står for meddelelsen)',
                    meronymi: 'tage med → bevæge sig → aflevere ved målet',
                    ddoUrl: ddo('bringe'),
                    ddoTask: 'Sammenlign i DDO "bringe" med "hente" - hvilken vej går bevægelsen?'
                }
            }
        ],
        sporjagt: [
            { saetning: 'Husk at ____ hoveddøren, når du går hjemmefra.', svar: 'lukke', feedback: '»lukke« forsegler åbningen igen.' },
            { saetning: 'Der er meget varmt i lokalet - lad os ____ et vindue.', svar: 'åbne', feedback: '»åbne« skaber fri passage for luft og lys.' },
            { saetning: 'Du må gerne ____ et stykke kage mere fra fadet.', svar: 'tage', feedback: '»tage« fører tingen ind mod dig selv.' },
            { saetning: 'På hendes fødselsdag ____ vi hende en buket blomster.', svar: 'giver', lemma: 'give', feedback: '»give« overleverer noget fra dig til en anden.' },
            { saetning: 'Postbuddet ____ breve og pakker ud i hele kvarteret.', svar: 'bringer', lemma: 'bringe', feedback: '»bringe« bærer noget ud gennem rummet til modtageren.' }
        ]
    }
];

// =============================================================================
// TRIN 2: PRÆPOSITIONS- OG PARTIKELVÆRKSTED MED BETYDNINGS-TRAPPEN (FYSISK → UDVIDET → OVERFØRT)
// Kun ægte, produktive kombinationer for gå, løbe, stå, tage og se.
// =============================================================================
export const ORD_PARTIKEL_VAERKSTED = {
    partikler: [
        { id: 'op', label: '+ OP ↑', retning: 'op', rolle: 'Højere op, åbning eller op i bevidstheden' },
        { id: 'ned', label: '+ NED ↓', retning: 'ned', rolle: 'Lavere niveau, ro eller fald i energi' },
        { id: 'af', label: '+ AF ↘', retning: 'af', rolle: 'Adskillelse, stop eller væk fra en flade' },
        { id: 'på', label: '+ PÅ →', retning: 'paa', rolle: 'Kontakt med en flade, tilføjelse eller vedvarende fokus' },
        { id: 'ud', label: '+ UD ↗', retning: 'ud', rolle: 'Ud af et rum, forbi en grænse eller synlighed' }
    ],
    verber: [
        {
            id: 'gå',
            lemma: 'gå',
            fromFieldId: 'felt_8',
            fromFieldLabel: 'Felt 8 · Bevægelse i rummet',
            grund: 'Bevægelse fremad på fødderne',
            kombis: {
                op: {
                    udtryk: "gå 'op",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Hun går 'op ad trappen til 3. sal.", cue: 'højere op i rummet', speak: 'Hun går op ad trappen til tredje sal.' },
                        { trin: '2. Udvidet', tekst: "Prisen på kaffe går 'op i år.", cue: 'tallet stiger', speak: 'Prisen på kaffe går op i år.' },
                        { trin: '3. Overført', tekst: "Pludselig gik det 'op for mig, hvad han mente!", cue: 'lyset tændes i tanken', speak: 'Pludselig gik det op for mig, hvad han mente.' }
                    ]
                },
                ned: {
                    udtryk: "gå 'ned",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Vi går 'ned i kælderen efter cyklerne.", cue: 'lavere ned i rummet', speak: 'Vi går ned i kælderen efter cyklerne.' },
                        { trin: '2. Udvidet', tekst: "Solen går 'ned over havet klokken ni.", cue: 'forsvinder under horisonten', speak: 'Solen går ned over havet klokken ni.' },
                        { trin: '3. Overført', tekst: "Han gik desværre helt 'ned med stress.", cue: 'energien falder helt sammen', speak: 'Han gik desværre helt ned med stress.' }
                    ]
                },
                af: {
                    udtryk: "gå 'af",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Malingen går 'af, når man vasker den med vand.", cue: 'slipper overfladen', speak: 'Malingen går af, når man vasker den med vand.' },
                        { trin: '2. Udvidet', tekst: "Toget går 'af sporet i snestormen.", cue: 'mister kontakten til sporet', speak: 'Toget går af sporet i snestormen.' },
                        { trin: '3. Overført', tekst: "Direktøren går 'af efter ti år på posten.", cue: 'træder fri af en stilling', speak: 'Direktøren går af efter ti år på posten.' }
                    ]
                },
                ud: {
                    udtryk: "gå 'ud",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Hun går 'ud i haven med en kop te.", cue: 'ud af det lukkede rum', speak: 'Hun går ud i haven med en kop te.' },
                        { trin: '2. Udvidet', tekst: "Lyset gik 'ud i hele opgangen.", cue: 'strømmen/ilden forsvinder', speak: 'Lyset gik ud i hele opgangen.' },
                        { trin: '3. Overført', tekst: "Konflikten må ikke gå 'ud over børnene.", cue: 'rammer uden for målet', speak: 'Konflikten må ikke gå ud over børnene.' }
                    ]
                }
            },
            traening: [
                {
                    id: 'fysisk',
                    titel: 'Runde 1 · Fysisk retning',
                    kort: '1. Fysisk',
                    farve: '#38bdf8',
                    opgaver: [
                        {
                            anker: 'Retning: Mod en højere etage i bygningen.',
                            saetning: 'Elevatoren er i stykker, så vi må gå ____ ad trappen til 4. sal.',
                            valg: ['op', 'ned', 'af', 'ud'],
                            svar: 'op',
                            feedback: "»gå 'op ad trappen« viser den fysiske bevægelse højere i rummet."
                        },
                        {
                            anker: 'Retning: Mod et lavere niveau under jorden.',
                            saetning: 'Kan du lige gå ____ i kælderen og hente to flasker vand?',
                            valg: ['op', 'ned', 'af', 'ud'],
                            svar: 'ned',
                            feedback: "»gå 'ned i kælderen« viser den fysiske bevægelse til et lavere niveau."
                        },
                        {
                            anker: 'Billede: Noget slipper overfladen og forsvinder fra stoffet.',
                            saetning: 'Kaffepletten på skjorten gik heldigvis helt ____ i vaskemaskinen.',
                            valg: ['op', 'ned', 'af', 'ud'],
                            svar: 'af',
                            feedback: "»gå 'af« viser fysisk adskillelse - pletten slipper stoffet."
                        },
                        {
                            anker: 'Retning: Fra et lukket rum til den friske luft.',
                            saetning: 'Det er dejligt vejr, så børnene går ____ i haven for at lege.',
                            valg: ['op', 'ned', 'af', 'ud'],
                            svar: 'ud',
                            feedback: "»gå 'ud i haven« viser bevægelsen fra det lukkede rum til det åbne."
                        }
                    ]
                },
                {
                    id: 'udvidet',
                    titel: 'Runde 2 · Udvidet brug',
                    kort: '2. Udvidet',
                    farve: '#5eead4',
                    opgaver: [
                        {
                            anker: 'Fysisk billede: Et tal bevæger sig mod et højere niveau.',
                            saetning: 'Huslejen går desværre ____ igen fra næste måned.',
                            valg: ['op', 'ned', 'af', 'ud'],
                            svar: 'op',
                            feedback: "Fra det fysiske »gå 'op ad trappen«: i »huslejen går 'op« stiger et tal til et højere niveau."
                        },
                        {
                            anker: 'Fysisk billede: Bevægelse under horisonten sidst på dagen.',
                            saetning: 'Om vinteren går solen allerede ____ omkring klokken halv fire.',
                            valg: ['op', 'ned', 'af', 'ud'],
                            svar: 'ned',
                            feedback: "Fra det fysiske »gå 'ned i kælderen«: i »solen går 'ned« synker solen under horisonten."
                        },
                        {
                            anker: 'Fysisk billede: Hjulene mister kontakten til skinnerne.',
                            saetning: 'På grund af kraftig sne gik et godstog ____ sporet i nat.',
                            valg: ['op', 'ned', 'af', 'ud'],
                            svar: 'af',
                            feedback: "Fra det fysiske »malingen går 'af«: i »gå 'af sporet« brydes kontakten til sporet."
                        },
                        {
                            anker: 'Fysisk billede: Strømmen forlader rummet og forsvinder helt.',
                            saetning: 'Under tordenvejret gik strømmen pludselig ____ i hele kvarteret.',
                            valg: ['op', 'ned', 'af', 'ud'],
                            svar: 'ud',
                            feedback: "Fra det fysiske »gå 'ud af rummet«: i »strømmen går 'ud« forsvinder energien helt."
                        }
                    ]
                },
                {
                    id: 'overfoert',
                    titel: 'Runde 3 · Overført betydning',
                    kort: '3. Overført',
                    farve: '#fbbf24',
                    opgaver: [
                        {
                            anker: 'Fysisk billede: En sammenhæng stiger frem i lyset og bliver tydelig.',
                            saetning: 'Først bagefter gik det ____ for hende, hvorfor han havde smilet.',
                            valg: ['op', 'ned', 'af', 'ud'],
                            svar: 'op',
                            feedback: "Fra det fysiske »gå 'op ad trappen«: i »gå 'op for én« stiger en indsigt frem i tanken."
                        },
                        {
                            anker: 'Fysisk billede: Energien falder helt til bunds uden kraft tilbage.',
                            saetning: 'Han arbejdede alt for meget og gik til sidst ____ med stress.',
                            valg: ['op', 'ned', 'af', 'ud'],
                            svar: 'ned',
                            feedback: "Fra det fysiske »gå 'ned i kælderen«: i »gå 'ned med stress« bliver lavere retning et billede på sammenbrud i energi."
                        },
                        {
                            anker: 'Fysisk billede: En person slipper sin faste plads og træder fri.',
                            saetning: 'Efter femten år som formand valgte hun at gå ____ til sommer.',
                            valg: ['op', 'ned', 'af', 'ud'],
                            svar: 'af',
                            feedback: "Fra det fysiske »malingen går 'af«: i »gå 'af« træder man fri af en stilling eller post."
                        },
                        {
                            anker: 'Fysisk billede: En virkning spreder sig forbi grænsen og rammer andre.',
                            saetning: 'Selvom vi har travlt, må det ikke gå ____ over kvaliteten.',
                            valg: ['op', 'ned', 'af', 'ud'],
                            svar: 'ud',
                            feedback: "Fra det fysiske »gå 'ud over kanten«: i »gå 'ud over« rammer en negativ virkning noget udenfor."
                        }
                    ]
                }
            ]
        },
        {
            id: 'løbe',
            lemma: 'løbe',
            fromFieldId: 'felt_8',
            fromFieldLabel: 'Felt 8 · Bevægelse i rummet',
            grund: 'Hurtig bevægelse fremad',
            kombis: {
                op: {
                    udtryk: "løbe 'op",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Han løber 'op ad bakken i parken.", cue: 'hurtigt opad', speak: 'Han løber op ad bakken i parken.' },
                        { trin: '2. Udvidet', tekst: "Regningen løb hurtigt 'op i over 5.000 kroner.", cue: 'beløbet stiger hurtigt', speak: 'Regningen løb hurtigt op i over fem tusind kroner.' },
                        { trin: '3. Overført', tekst: "Rygterne løber 'op og ned ad gaden.", cue: 'spreder sig i høj fart', speak: 'Rygterne løber op og ned ad gaden.' }
                    ]
                },
                af: {
                    udtryk: "løbe 'af",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Regnvandet løber 'af det skrå tag.", cue: 'glider væk fra fladen', speak: 'Regnvandet løber af det skrå tag.' },
                        { trin: '2. Udvidet', tekst: "Mødet løb roligt 'af uden problemer.", cue: 'forløber fra start til slut', speak: 'Mødet løb roligt af uden problemer.' },
                        { trin: '3. Overført', tekst: "Vores hold løb 'af med sejren til sidst.", cue: 'tager præmien med sig væk', speak: 'Vores hold løb af med sejren til sidst.' }
                    ]
                },
                på: {
                    udtryk: "løbe 'på",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Skibet løb 'på grund tæt ved kysten.", cue: 'rammer en fast flade', speak: 'Skibet løb på grund tæt ved kysten.' },
                        { trin: '2. Udvidet', tekst: "Jeg løb tilfældigt 'på min gamle nabo i byen.", cue: 'støder pludselig ind i en person', speak: 'Jeg løb tilfældigt på min gamle nabo i byen.' },
                        { trin: '3. Overført', tekst: "Projektet løb 'på en uventet forhindring.", cue: 'rammer et problem i farten', speak: 'Projektet løb på en uventet forhindring.' }
                    ]
                },
                ud: {
                    udtryk: "løbe 'ud",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Vandet løber 'ud over kanten af glasset.", cue: 'strømmer ud over grænsen', speak: 'Vandet løber ud over kanten af glasset.' },
                        { trin: '2. Udvidet', tekst: "Min lejekontrakt løber 'ud til sommer.", cue: 'tiden når sin slutgrænse', speak: 'Min lejekontrakt løber ud til sommer.' },
                        { trin: '3. Overført', tekst: "Den gode idé løb desværre 'ud i sandet.", cue: 'forsvandt uden resultat', speak: 'Den gode idé løb desværre ud i sandet.' }
                    ]
                }
            },
            traening: [
                {
                    id: 'fysisk',
                    titel: 'Runde 1 · Fysisk retning',
                    kort: '1. Fysisk',
                    farve: '#38bdf8',
                    opgaver: [
                        {
                            anker: 'Retning: Hurtig bevægelse mod toppen af bakken.',
                            saetning: 'Hver morgen løber hun ____ ad bakken i skoven som træning.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'op',
                            feedback: "»løbe 'op ad bakken« viser hurtig bevægelse højere i terrænet."
                        },
                        {
                            anker: 'Billede: Vand glider væk fra en skrå flade.',
                            saetning: 'Regnen løber hurtigt ____ taget og ned i tagrenden.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'af',
                            feedback: "»løbe 'af taget« viser, at vandet slipper overfladen."
                        },
                        {
                            anker: 'Billede: Et skib rammer en fast flade under vandet.',
                            saetning: 'I tågen løb den lille båd desværre ____ grund ved revet.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'på',
                            feedback: "»løbe 'på grund« bruger kontakt-billedet: skibet støder mod bunden."
                        },
                        {
                            anker: 'Billede: Væske forlader glasset forbi den øverste kant.',
                            saetning: 'Pas på - kaffen løber ____ over kanten af koppen!',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'ud',
                            feedback: "»løbe 'ud over kanten« viser bevægelsen forbi beholderens grænse."
                        }
                    ]
                },
                {
                    id: 'udvidet',
                    titel: 'Runde 2 · Udvidet brug',
                    kort: '2. Udvidet',
                    farve: '#5eead4',
                    opgaver: [
                        {
                            anker: 'Fysisk billede: Et beløb stiger hurtigt mod et højere tal.',
                            saetning: 'Tandlægeregningen løb hurtigt ____ i over 4.000 kroner.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'op',
                            feedback: "Fra det fysiske »løbe 'op ad bakken«: i »løbe 'op i« stiger beløbet hurtigt."
                        },
                        {
                            anker: 'Fysisk billede: Et forløb glider roligt fra start til slut.',
                            saetning: 'Heldigvis løb hele festen helt fredeligt ____ uden uheld.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'af',
                            feedback: "Fra det fysiske »løbe 'af«: i »løbe roligt 'af« forløber en begivenhed glat."
                        },
                        {
                            anker: 'Fysisk billede: Man støder pludselig direkte mod nogen i farten.',
                            saetning: 'I supermarkedet løb jeg helt tilfældigt ____ min gamle kollega.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'på',
                            feedback: "Fra det fysiske »skibet løb 'på grund«: i »løbe 'på nogen« møder man pludselig en person."
                        },
                        {
                            anker: 'Fysisk billede: En tidsperiode når sin yderste slutkant.',
                            saetning: 'Mit pas løber ____ om to måneder, så jeg skal bestille et nyt.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'ud',
                            feedback: "Fra det fysiske »vandet løber 'ud over kanten«: i »løbe 'ud« udløber tiden."
                        }
                    ]
                },
                {
                    id: 'overfoert',
                    titel: 'Runde 3 · Overført betydning',
                    kort: '3. Overført',
                    farve: '#fbbf24',
                    opgaver: [
                        {
                            anker: 'Fysisk billede: Noget bevæger sig i høj fart langs hele gaden.',
                            saetning: 'Efter mødet løb rygterne hurtigt ____ og ned ad gangene.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'op',
                            feedback: "Fra det fysiske »løbe 'op ad bakken«: i »løbe 'op og ned« spreder rygter sig med fart."
                        },
                        {
                            anker: 'Fysisk billede: Man griber præmien og bevæger sig væk med den.',
                            saetning: 'Efter en spændende finale løb gæsterne ____ med førstepræmien.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'af',
                            feedback: "Fra det fysiske »løbe 'af«: i »løbe 'af med sejren« tager man gevinsten med sig."
                        },
                        {
                            anker: 'Fysisk billede: Et projekt støder direkte ind i en mur i farten.',
                            saetning: 'Byggeriet løb desværre ____ en uventet forhindring i kommunen.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'på',
                            feedback: "Fra det fysiske »skibet løb 'på grund«: i »løbe 'på en forhindring« rammer man et problem."
                        },
                        {
                            anker: 'Fysisk billede: Vand forsvinder i tørt sand uden at efterlade spor.',
                            saetning: 'Planen om en ny klub løb desværre ____ i sandet efter sommeren.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'ud',
                            feedback: "Fra det fysiske »vandet løber 'ud«: i »løbe 'ud i sandet« forsvinder en idé uden resultat."
                        }
                    ]
                }
            ]
        },
        {
            id: 'stå',
            lemma: 'stå',
            fromFieldId: 'felt_9',
            fromFieldLabel: 'Felt 9 · Kropsstilling & balance',
            grund: 'Oprejst balance på stedet',
            kombis: {
                op: {
                    udtryk: "stå 'op",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Jeg står 'op klokken halv syv hver morgen.", cue: 'rejser kroppen lodret op', speak: 'Jeg står op klokken halv syv hver morgen.' },
                        { trin: '2. Udvidet', tekst: "Solen står 'op over Øresund klokken fem.", cue: 'stiger op over horisonten', speak: 'Solen står op over Øresund klokken fem.' },
                        { trin: '3. Overført', tekst: "De står 'op for deres kollega på mødet.", cue: 'rejser sig mentalt for en sag', speak: 'De står op for deres kollega på mødet.' }
                    ]
                },
                af: {
                    udtryk: "stå 'af",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Vi står 'af bussen ved Nørreport.", cue: 'træder fri af køretøjet', speak: 'Vi står af bussen ved Nørreport.' },
                        { trin: '2. Udvidet', tekst: "Han stod 'af cyklen op ad den stejle bakke.", cue: 'slipper kontakten til cyklen', speak: 'Han stod af cyklen op ad den stejle bakke.' },
                        { trin: '3. Overført', tekst: "Her står jeg 'af - det forstår jeg simpelthen ikke.", cue: 'trækker sig mentalt fra samtalen', speak: 'Her står jeg af, det forstår jeg simpelthen ikke.' }
                    ]
                },
                på: {
                    udtryk: "stå 'på",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Passagererne står 'på toget ved perron 2.", cue: 'træder ind på fladen', speak: 'Passagererne står på toget ved perron to.' },
                        { trin: '2. Udvidet', tekst: "Mødet stod 'på i næsten to timer.", cue: 'varer ved i tiden', speak: 'Mødet stod på i næsten to timer.' },
                        { trin: '3. Overført', tekst: "Hun står fast 'på sin ret til at klage.", cue: 'bliver stående urokkeligt på sit punkt', speak: 'Hun står fast på sin ret til at klage.' }
                    ]
                },
                ud: {
                    udtryk: "stå 'ud",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "En gren står 'ud fra træstammen.", cue: 'rækker ud i rummet', speak: 'En gren står ud fra træstammen.' },
                        { trin: '2. Udvidet', tekst: "Den røde dør står tydeligt 'ud på den hvide mur.", cue: 'er synlig mod baggrunden', speak: 'Den røde dør står tydeligt ud på den hvide mur.' },
                        { trin: '3. Overført', tekst: "Hendes ansøgning stod virkelig 'ud fra mængden.", cue: 'skiller sig stærkt ud', speak: 'Hendes ansøgning stod virkelig ud fra mængden.' }
                    ]
                }
            },
            traening: [
                {
                    id: 'fysisk',
                    titel: 'Runde 1 · Fysisk retning',
                    kort: '1. Fysisk',
                    farve: '#38bdf8',
                    opgaver: [
                        {
                            anker: 'Retning: Kroppen rejser sig lodret fra sengen om morgenen.',
                            saetning: 'På hverdage står jeg altid ____ klokken seks.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'op',
                            feedback: "»stå 'op« viser den fysiske bevægelse fra liggende til oprejst."
                        },
                        {
                            anker: 'Billede: Man forlader køretøjet ved stoppestedet.',
                            saetning: 'Husk at trykke på stop, hvis vi skal stå ____ ved stationen.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'af',
                            feedback: "»stå 'af« viser fysisk adskillelse fra bussen eller toget."
                        },
                        {
                            anker: 'Billede: Man træder ind i køretøjet ved perronen.',
                            saetning: 'Mange pendlere står ____ toget ved hovedbanegården.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'på',
                            feedback: "»stå 'på« viser kontakt med køretøjets flade."
                        },
                        {
                            anker: 'Billede: En gren rækker frem fra stammen i rummet.',
                            saetning: 'Pas på hovedet - en tyk gren står ____ over cykelstien.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'ud',
                            feedback: "»stå 'ud« viser, at noget rækker synligt frem i rummet."
                        }
                    ]
                },
                {
                    id: 'udvidet',
                    titel: 'Runde 2 · Udvidet brug',
                    kort: '2. Udvidet',
                    farve: '#5eead4',
                    opgaver: [
                        {
                            anker: 'Fysisk billede: Noget stiger lodret over horisonten om morgenen.',
                            saetning: 'Om sommeren står solen tidligt ____ over havet.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'op',
                            feedback: "Fra det fysiske »stå 'op«: solen rejser sig over horisonten."
                        },
                        {
                            anker: 'Fysisk billede: Man slipper pedalerne og forlader sadlen.',
                            saetning: 'Bakken var så stejl, at jeg måtte stå ____ cyklen og trække den.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'af',
                            feedback: "Fra det fysiske »stå 'af bussen«: man slipper kontakten til cyklen."
                        },
                        {
                            anker: 'Fysisk billede: En begivenhed fortsætter uafbrudt i tiden.',
                            saetning: 'Koncerten stod ____ i næsten tre timer i parken.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'på',
                            feedback: "Fra det fysiske »stå 'på«: i »stod 'på« fastholdes en aktivitet over tid."
                        },
                        {
                            anker: 'Fysisk billede: En stærk farve træder tydeligt frem mod baggrunden.',
                            saetning: 'De gule vinduer står flot ____ mod den mørke mur.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'ud',
                            feedback: "Fra det fysiske »grenen står 'ud«: farven træder synligt frem."
                        }
                    ]
                },
                {
                    id: 'overfoert',
                    titel: 'Runde 3 · Overført betydning',
                    kort: '3. Overført',
                    farve: '#fbbf24',
                    opgaver: [
                        {
                            anker: 'Fysisk billede: Man rejser sig rank og forsvarer en anden.',
                            saetning: 'Det var modigt af ham at stå ____ for sin lærling på mødet.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'op',
                            feedback: "Fra det fysiske »stå 'op«: at »stå 'op for nogen« er at rejse sig mentalt for en sag."
                        },
                        {
                            anker: 'Fysisk billede: Man forlader en samtale, når det bliver for svært.',
                            saetning: 'Nu bliver det alt for teknisk - her står jeg simpelthen ____.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'af',
                            feedback: "Fra det fysiske »stå 'af bussen«: at »stå 'af« betyder at stoppe med at følge med."
                        },
                        {
                            anker: 'Fysisk billede: Man bliver stående urokkeligt samme sted uden at flytte sig.',
                            saetning: 'Hun stod fast ____ sin ret til at få en ny aftale.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'på',
                            feedback: "Fra det fysiske »stå 'på«: at »stå fast 'på« betyder ikke at vige fra sit punkt."
                        },
                        {
                            anker: 'Fysisk billede: En tekst træder tydeligt frem blandt mange andre.',
                            saetning: 'Blandt halvtreds ansøgninger stod hendes CV klart ____.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'ud',
                            feedback: "Fra det fysiske »stå 'ud«: noget skiller sig markant frem fra mængden."
                        }
                    ]
                }
            ]
        },
        {
            id: 'tage',
            lemma: 'tage',
            fromFieldId: 'felt_12',
            fromFieldLabel: 'Felt 12 · Åbne, lukke & udveksle',
            grund: 'Gribe fat om en ting med hånden',
            kombis: {
                op: {
                    udtryk: "tage 'op",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Han tager bogen 'op fra gulvet.", cue: 'løfter tingen op med hånden', speak: 'Han tager bogen op fra gulvet.' },
                        { trin: '2. Udvidet', tekst: "Vi tager emnet 'op på mødet i morgen.", cue: 'løfter et emne ind i samtalen', speak: 'Vi tager emnet op på mødet i morgen.' },
                        { trin: '3. Overført', tekst: "Hun tager den svære udfordring 'op.", cue: 'griber og accepterer opgaven', speak: 'Hun tager den svære udfordring op.' }
                    ]
                },
                af: {
                    udtryk: "tage 'af",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Det er varmt, så jeg tager jakken 'af.", cue: 'fjerner tøj fra kroppen', speak: 'Det er varmt, så jeg tager jakken af.' },
                        { trin: '2. Udvidet', tekst: "Vi tager bordet 'af efter aftensmaden.", cue: 'fjerner tingene fra bordfladen', speak: 'Vi tager bordet af efter aftensmaden.' },
                        { trin: '3. Overført', tekst: "Stormen tager heldigvis 'af i løbet af natten.", cue: 'styrken falder væk', speak: 'Stormen tager heldigvis af i løbet af natten.' }
                    ]
                },
                på: {
                    udtryk: "tage 'på",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Husk at tage en varm frakke 'på.", cue: 'lægger tøj på kroppen', speak: 'Husk at tage en varm frakke på.' },
                        { trin: '2. Udvidet', tekst: "Han har taget tre kilo 'på i ferien.", cue: 'lægger ekstra vægt på', speak: 'Han har taget tre kilo på i ferien.' },
                        { trin: '3. Overført', tekst: "Hun tager hele ansvaret 'på sig.", cue: 'bærer en mental byrde på skuldrene', speak: 'Hun tager hele ansvaret på sig.' }
                    ]
                },
                ud: {
                    udtryk: "tage 'ud",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Hun tager den varme kage 'ud af ovnen.", cue: 'griber og flytter ud af rummet', speak: 'Hun tager den varme kage ud af ovnen.' },
                        { trin: '2. Udvidet', tekst: "Han tager en ekstra fridag 'ud i næste uge.", cue: 'henter optjent tid ud', speak: 'Han tager en ekstra fridag ud i næste uge.' },
                        { trin: '3. Overført', tekst: "Træneren tager hende 'ud til landsholdet.", cue: 'vælger ud fra gruppen', speak: 'Træneren tager hende ud til landsholdet.' }
                    ]
                }
            },
            traening: [
                {
                    id: 'fysisk',
                    titel: 'Runde 1 · Fysisk retning',
                    kort: '1. Fysisk',
                    farve: '#38bdf8',
                    opgaver: [
                        {
                            anker: 'Retning: Hånden løfter en ting fra gulvet mod højden.',
                            saetning: 'Du tabte dine nøgler - jeg tager dem lige ____ fra gulvet.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'op',
                            feedback: "»tage 'op« viser den fysiske løftebevægelse med hånden."
                        },
                        {
                            anker: 'Billede: Tøj fjernes væk fra kroppen i varmen.',
                            saetning: 'Her er virkelig varmt i stuen, så jeg tager min trøje ____.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'af',
                            feedback: "»tage 'af« viser adskillelse fra kroppen."
                        },
                        {
                            anker: 'Billede: Tøj lægges tæt mod kroppen mod kulden.',
                            saetning: 'Det blæser meget i dag, så husk at tage halstørklæde ____.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'på',
                            feedback: "»tage 'på« viser kontakt med kroppen."
                        },
                        {
                            anker: 'Retning: En varm ting hentes fri fra det lukkede rum i ovnen.',
                            saetning: 'Brødet er færdigt - kan du tage det ____ af ovnen?',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'ud',
                            feedback: "»tage 'ud« viser bevægelsen fri fra det lukkede rum."
                        }
                    ]
                },
                {
                    id: 'udvidet',
                    titel: 'Runde 2 · Udvidet brug',
                    kort: '2. Udvidet',
                    farve: '#5eead4',
                    opgaver: [
                        {
                            anker: 'Fysisk billede: Et emne løftes frem, så alle ved bordet ser det.',
                            saetning: 'Lad os tage spørgsmålet om arbejdstider ____ på fredagens møde.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'op',
                            feedback: "Fra det fysiske »tage bogen 'op«: et emne løftes ind i samtalen."
                        },
                        {
                            anker: 'Fysisk billede: Tallerkener og glas fjernes fra bordfladen.',
                            saetning: 'Børnene hjælper med at tage bordet ____ efter aftensmaden.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'af',
                            feedback: "Fra det fysiske »tage jakken 'af«: tingene fjernes fra bordfladen."
                        },
                        {
                            anker: 'Fysisk billede: Ekstra vægt lægges til kroppen.',
                            saetning: 'Efter ferien i Italien har han taget to kilo ____.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'på',
                            feedback: "Fra det fysiske »tage frakke 'på«: vægt tilføjes kroppen."
                        },
                        {
                            anker: 'Fysisk billede: Optjent tid hentes fri fra kontoen til brug.',
                            saetning: 'Jeg har meget overarbejde, så jeg tager en fridag ____ på fredag.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'ud',
                            feedback: "Fra det fysiske »tage 'ud af ovnen«: optjent tid hentes frem."
                        }
                    ]
                },
                {
                    id: 'overfoert',
                    titel: 'Runde 3 · Overført betydning',
                    kort: '3. Overført',
                    farve: '#fbbf24',
                    opgaver: [
                        {
                            anker: 'Fysisk billede: Man griber en svær opgave og løfter den med vilje.',
                            saetning: 'Stillingen er krævende, men hun er klar til at tage udfordringen ____.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'op',
                            feedback: "Fra det fysiske »tage 'op«: at »tage en udfordring 'op« er at gribe opgaven."
                        },
                        {
                            anker: 'Fysisk billede: En stærk kraft svinder væk og bliver roligere.',
                            saetning: 'Heldigvis begynder stormen at tage ____ i løbet af aftenen.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'af',
                            feedback: "Fra det fysiske »tage 'af«: styrken slipper og aftager."
                        },
                        {
                            anker: 'Fysisk billede: Man lægger en tung mental byrde over sine skuldre.',
                            saetning: 'Lederen valgte at tage hele ansvaret ____ sig efter fejlen.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'på',
                            feedback: "Fra det fysiske »tage frakke 'på«: ansvaret bæres som en byrde."
                        },
                        {
                            anker: 'Fysisk billede: En person vælges frem fra en større gruppe.',
                            saetning: 'Den unge spiller blev taget ____ til juniorlandsholdet i år.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'ud',
                            feedback: "Fra det fysiske »tage 'ud«: en person udvælges fra gruppen."
                        }
                    ]
                }
            ]
        },
        {
            id: 'se',
            lemma: 'se',
            fromFieldId: 'felt_1',
            fromFieldLabel: 'Felt 1 · Synet',
            grund: 'Tage et billede ind gennem øjnene',
            kombis: {
                op: {
                    udtryk: "se 'op",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Hun ser 'op mod fuglene på himlen.", cue: 'løfter blikket opad', speak: 'Hun ser op mod fuglene på himlen.' },
                        { trin: '2. Udvidet', tekst: "Han ser 'op fra bogen, da døren åbner.", cue: 'løfter blikket mod verden', speak: 'Han ser op fra bogen, da døren åbner.' },
                        { trin: '3. Overført', tekst: "Hun ser meget 'op til sin ældre søster.", cue: 'beundrer nogen (højt = værdifuldt)', speak: 'Hun ser meget op til sin ældre søster.' }
                    ]
                },
                ned: {
                    udtryk: "se 'ned",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Han ser 'ned på sine sko i bussen.", cue: 'sænker blikket nedad', speak: 'Han ser ned på sine sko i bussen.' },
                        { trin: '2. Udvidet', tekst: "Fra tårnet ser vi 'ned over hele byen.", cue: 'kigger ovenfra og ned', speak: 'Fra tårnet ser vi ned over hele byen.' },
                        { trin: '3. Overført', tekst: "Man må aldrig se 'ned på andre mennesker.", cue: 'vurderer andre som mindre værd', speak: 'Man må aldrig se ned på andre mennesker.' }
                    ]
                },
                på: {
                    udtryk: "se 'på",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Maria ser 'på, mens børnene leger i haven.", cue: 'er rolig tilskuer (tryk på på)', speak: 'Maria ser på, mens børnene leger i haven.' },
                        { trin: '2. Udvidet', tekst: "Mekanikeren ser 'på bilen i eftermiddag.", cue: 'undersøger en opgave', speak: 'Mekanikeren ser på bilen i eftermiddag.' },
                        { trin: '3. Overført', tekst: "Vi ser meget forskelligt 'på sagen.", cue: 'har forskellige holdninger', speak: 'Vi ser meget forskelligt på sagen.' }
                    ]
                },
                ud: {
                    udtryk: "se 'ud",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Hun ser 'ud ad vinduet mod gaden.", cue: 'sender blikket ud af rummet', speak: 'Hun ser ud ad vinduet mod gaden.' },
                        { trin: '2. Udvidet', tekst: "Du ser rigtig glad 'ud i dag!", cue: 'ydre synligt udtryk', speak: 'Du ser rigtig glad ud i dag!' },
                        { trin: '3. Overført', tekst: "Det ser 'ud til, at aftalen falder på plads.", cue: 'tyder på et bestemt resultat', speak: 'Det ser ud til, at aftalen falder på plads.' }
                    ]
                }
            },
            traening: [
                {
                    id: 'fysisk',
                    titel: 'Runde 1 · Fysisk retning',
                    kort: '1. Fysisk',
                    farve: '#38bdf8',
                    opgaver: [
                        {
                            anker: 'Retning: Blikket løftes mod himlen over hovedet.',
                            saetning: 'Om aftenen ser vi ____ mod stjernerne over haven.',
                            valg: ['op', 'ned', 'på', 'ud'],
                            svar: 'op',
                            feedback: "»se 'op« viser den fysiske bevægelse af blikket mod højden."
                        },
                        {
                            anker: 'Retning: Blikket sænkes mod jorden foran fødderne.',
                            saetning: 'Han var genert og så stille ____ i gulvet.',
                            valg: ['op', 'ned', 'på', 'ud'],
                            svar: 'ned',
                            feedback: "»se 'ned« viser blikkets bevægelse mod et lavere punkt."
                        },
                        {
                            anker: 'Billede: Man er rolig tilskuer uden selv at deltage.',
                            saetning: 'Bedsteforældrene sidder på bænken og ser ____, mens børnene spiller bold.',
                            valg: ['op', 'ned', 'på', 'ud'],
                            svar: 'på',
                            feedback: "»se 'på« (med tryk på 'på) betyder at være tilskuer."
                        },
                        {
                            anker: 'Retning: Blikket sendes gennem ruden mod gaden.',
                            saetning: 'Katten sidder i vindueskarmen og ser ____ i gården.',
                            valg: ['op', 'ned', 'på', 'ud'],
                            svar: 'ud',
                            feedback: "»se 'ud« sender blikket fra rummet mod verden udenfor."
                        }
                    ]
                },
                {
                    id: 'udvidet',
                    titel: 'Runde 2 · Udvidet brug',
                    kort: '2. Udvidet',
                    farve: '#5eead4',
                    opgaver: [
                        {
                            anker: 'Fysisk billede: Man løfter blikket væk fra skærmen mod rummet.',
                            saetning: 'Hun så kort ____ fra computeren, da telefonen ringede.',
                            valg: ['op', 'ned', 'på', 'ud'],
                            svar: 'op',
                            feedback: "Fra det fysiske »se 'op«: blikket løftes fra arbejdet mod omverdenen."
                        },
                        {
                            anker: 'Fysisk billede: Blikket hviler ovenfra over hele landskabet.',
                            saetning: 'Fra bakketoppen kan man se ____ over hele fjorden.',
                            valg: ['op', 'ned', 'på', 'ud'],
                            svar: 'ned',
                            feedback: "Fra det fysiske »se 'ned«: man betragter et område ovenfra."
                        },
                        {
                            anker: 'Fysisk billede: Man retter blikket aktivt for at undersøge en fejl.',
                            saetning: 'Elektrikeren kommer i morgen og ser ____ den ødelagte lampe.',
                            valg: ['op', 'ned', 'på', 'ud'],
                            svar: 'på',
                            feedback: "Fra det fysiske »se 'på«: blikket bruges til at undersøge en opgave."
                        },
                        {
                            anker: 'Fysisk billede: Et synligt ydre indtryk viser sig for andre.',
                            saetning: 'Du ser virkelig frisk og udhvilet ____ efter ferien!',
                            valg: ['op', 'ned', 'på', 'ud'],
                            svar: 'ud',
                            feedback: "Fra det fysiske »se 'ud«: »se ... 'ud« beskriver det synlige ydre udtryk."
                        }
                    ]
                },
                {
                    id: 'overfoert',
                    titel: 'Runde 3 · Overført betydning',
                    kort: '3. Overført',
                    farve: '#fbbf24',
                    opgaver: [
                        {
                            anker: 'Fysisk billede: Højden bliver billede på stor respekt og beundring.',
                            saetning: 'Mange unge atleter ser meget ____ til holdets anfører.',
                            valg: ['op', 'ned', 'på', 'ud'],
                            svar: 'op',
                            feedback: "Fra det fysiske »se 'op mod himlen«: at »se 'op til« er at beundre nogen."
                        },
                        {
                            anker: 'Fysisk billede: Et lavere blik bliver billede på at vurdere andre ringere.',
                            saetning: 'Det er aldrig i orden at se ____ på folk, der taler et andet sprog.',
                            valg: ['op', 'ned', 'på', 'ud'],
                            svar: 'ned',
                            feedback: "Fra det fysiske »se 'ned«: at »se 'ned på« betyder at nedvurdere andre."
                        },
                        {
                            anker: 'Fysisk billede: Forskellige blikvinkler bliver til forskellige holdninger.',
                            saetning: 'Vi har arbejdet tæt sammen, selvom vi ser forskelligt ____ sagen.',
                            valg: ['op', 'ned', 'på', 'ud'],
                            svar: 'på',
                            feedback: "Fra det fysiske »se 'på«: at »se forskelligt 'på« handler om perspektiv og holdning."
                        },
                        {
                            anker: 'Fysisk billede: Det synlige billede peger mod et sandsynligt resultat.',
                            saetning: 'Det ser ____ til, at vi når fristen før weekenden.',
                            valg: ['op', 'ned', 'på', 'ud'],
                            svar: 'ud',
                            feedback: "Fra det fysiske »se 'ud«: »det ser 'ud til« viser, hvad tegnene peger mod."
                        }
                    ]
                }
            ]
        },
        {
            id: 'høre',
            lemma: 'høre',
            fromFieldId: 'felt_2',
            fromFieldLabel: 'Felt 2 · Hørelsen',
            grund: 'Lyd rammer øret',
            kombis: {
                op: {
                    udtryk: "høre 'op",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Regnen hører 'op, og solen bryder frem.", cue: 'lyden og handlingen stopper', speak: 'Regnen hører op, og solen bryder frem.' },
                        { trin: '2. Udvidet', tekst: "Larmen fra gaden hørte 'op ved midnat.", cue: 'noget afslutter helt', speak: 'Larmen fra gaden hørte op ved midnat.' },
                        { trin: '3. Overført', tekst: "Det gamle samarbejde hørte 'op sidste år.", cue: 'en aftale slutter endeligt', speak: 'Det gamle samarbejde hørte op sidste år.' }
                    ]
                },
                på: {
                    udtryk: "høre 'på",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Hun hører 'på musik i stuen.", cue: 'retter øret mod lyden', speak: 'Hun hører på musik i stuen.' },
                        { trin: '2. Udvidet', tekst: "Han hørte roligt 'på hele foredraget.", cue: 'aktiv opmærksomhed', speak: 'Han hørte roligt på hele foredraget.' },
                        { trin: '3. Overført', tekst: "Du må høre 'på, hvad eksperterne siger.", cue: 'tage et råd alvorligt', speak: 'Du må høre på, hvad eksperterne siger.' }
                    ]
                },
                ud: {
                    udtryk: "høre 'ud",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Lad ham tale færdig og hør ham 'ud.", cue: 'lytte helt til slutningen', speak: 'Lad ham tale færdig og hør ham ud.' },
                        { trin: '2. Udvidet', tekst: "Dommeren hørte alle vidnerne 'ud.", cue: 'give plads til hele forklaringen', speak: 'Dommeren hørte alle vidnerne ud.' },
                        { trin: '3. Overført', tekst: "Det er klogt at høre modparten 'ud, før man dømmer.", cue: 'rumme hele perspektivet', speak: 'Det er klogt at høre modparten ud, før man dømmer.' }
                    ]
                }
            },
            traening: [
                {
                    id: 'fysisk',
                    titel: 'Runde 1 · Fysisk retning',
                    kort: '1. Fysisk',
                    farve: '#38bdf8',
                    opgaver: [
                        {
                            anker: 'Billede: En lyd eller regn når sin grænse og stopper helt.',
                            saetning: 'Heldigvis hørte regnen ____, lige da vi skulle cykle hjem.',
                            valg: ['op', 'på', 'ud'],
                            svar: 'op',
                            feedback: "»høre 'op« viser, at en lyd eller hændelse stopper helt."
                        },
                        {
                            anker: 'Billede: Øret rettes aktivt mod en bestemt lydkilde.',
                            saetning: 'Om aftenen sidder han i sofaen og hører ____ radio.',
                            valg: ['op', 'på', 'ud'],
                            svar: 'på',
                            feedback: "»høre 'på« viser aktiv opmærksomhed rettet mod lyden."
                        },
                        {
                            anker: 'Billede: Man lytter hele vejen til talerens sidste ord.',
                            saetning: 'Afbryd ham ikke - lad ham lige tale færdig og hør ham ____.',
                            valg: ['op', 'på', 'ud'],
                            svar: 'ud',
                            feedback: "»høre nogen 'ud« betyder at lytte helt til slutningen."
                        }
                    ]
                },
                {
                    id: 'udvidet',
                    titel: 'Runde 2 · Udvidet brug',
                    kort: '2. Udvidet',
                    farve: '#5eead4',
                    opgaver: [
                        {
                            anker: 'Fysisk billede: En langvarig støj når sit fulde stop.',
                            saetning: 'Byggestøjen fra nabogrunden hørte endelig ____ klokken fire.',
                            valg: ['op', 'på', 'ud'],
                            svar: 'op',
                            feedback: "Fra det fysiske »regnen hører 'op«: støjen slutter helt."
                        },
                        {
                            anker: 'Fysisk billede: Man holder opmærksomheden fast under en hel tale.',
                            saetning: 'Alle i salen hørte stille ____ den lange velkomsttale.',
                            valg: ['op', 'på', 'ud'],
                            svar: 'på',
                            feedback: "Fra det fysiske »høre 'på musik«: aktiv lytning til et foredrag."
                        },
                        {
                            anker: 'Fysisk billede: Man giver plads til hele forklaringen til ende.',
                            saetning: 'Læreren hørte begge elever ____, før hun traf en beslutning.',
                            valg: ['op', 'på', 'ud'],
                            svar: 'ud',
                            feedback: "Fra det fysiske »høre ham 'ud«: give plads til hele forklaringen."
                        }
                    ]
                },
                {
                    id: 'overfoert',
                    titel: 'Runde 3 · Overført betydning',
                    kort: '3. Overført',
                    farve: '#fbbf24',
                    opgaver: [
                        {
                            anker: 'Fysisk billede: En fast ordning eller aftale slutter endeligt.',
                            saetning: 'Den gamle busrute hørte ____ med at køre i efteråret.',
                            valg: ['op', 'på', 'ud'],
                            svar: 'op',
                            feedback: "Fra det fysiske »høre 'op«: en fast ordning ophører."
                        },
                        {
                            anker: 'Fysisk billede: Man tager et vigtigt råd til sig med fuld opmærksomhed.',
                            saetning: 'Det er klogt at høre ____, hvad din læge anbefaler.',
                            valg: ['op', 'på', 'ud'],
                            svar: 'på',
                            feedback: "Fra det fysiske »høre 'på«: at tage et råd alvorligt."
                        },
                        {
                            anker: 'Fysisk billede: Man rummer modpartens hele synsvinkel før en dom.',
                            saetning: 'I en svær konflikt bør man altid høre modparten ____.',
                            valg: ['op', 'på', 'ud'],
                            svar: 'ud',
                            feedback: "Fra det fysiske »høre 'ud«: rumme hele perspektivet til ende."
                        }
                    ]
                }
            ]
        },
        {
            id: 'holde',
            lemma: 'holde',
            fromFieldId: 'felt_3',
            fromFieldLabel: 'Felt 3 · Berøring & greb',
            grund: 'Stabil fastholdelse med hånden',
            kombis: {
                op: {
                    udtryk: "holde 'op",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Han holder skiltet 'op i luften.", cue: 'løfter og fastholder oppe', speak: 'Han holder skiltet op i luften.' },
                        { trin: '2. Udvidet', tekst: "Endelig holdt det 'op med at regne.", cue: 'en tilstand stopper', speak: 'Endelig holdt det op med at regne.' },
                        { trin: '3. Overført', tekst: "Hun holdt 'op med at ryge i januar.", cue: 'bryder en fast vane', speak: 'Hun holdt op med at ryge i januar.' }
                    ]
                },
                af: {
                    udtryk: "holde 'af",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Hold hunden 'af vejen for cyklerne.", cue: 'holde på afstand', speak: 'Hold hunden af vejen for cyklerne.' },
                        { trin: '2. Udvidet', tekst: "Jeg holder meget 'af friskbrygget kaffe.", cue: 'synes rigtig godt om', speak: 'Jeg holder meget af friskbrygget kaffe.' },
                        { trin: '3. Overført', tekst: "Han holder dybt 'af sin familie.", cue: 'varm, varig omsorg', speak: 'Han holder dybt af sin familie.' }
                    ]
                },
                på: {
                    udtryk: "holde 'på",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Hold godt 'på hatten - det blæser!", cue: 'fastholder tingen mod vind', speak: 'Hold godt på hatten, det blæser.' },
                        { trin: '2. Udvidet', tekst: "Hun holder 'på, at mødet starter kl. ni.", cue: 'fastholder en påstand', speak: 'Hun holder på, at mødet starter klokken ni.' },
                        { trin: '3. Overført', tekst: "De holder fast 'på deres værdier.", cue: 'giver ikke slip på principper', speak: 'De holder fast på deres værdier.' }
                    ]
                },
                ud: {
                    udtryk: "holde 'ud",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Han holder armen 'ud fra kroppen.", cue: 'strækker ud i rummet', speak: 'Han holder armen ud fra kroppen.' },
                        { trin: '2. Udvidet', tekst: "Kan du holde 'ud at vente ti minutter mere?", cue: 'tåle en kort belastning', speak: 'Kan du holde ud at vente ti minutter mere?' },
                        { trin: '3. Overført', tekst: "De holdt 'ud gennem hele den svære vinter.", cue: 'vise udholdenhed over tid', speak: 'De holdt ud gennem hele den svære vinter.' }
                    ]
                }
            },
            traening: [
                {
                    id: 'fysisk',
                    titel: 'Runde 1 · Fysisk retning',
                    kort: '1. Fysisk',
                    farve: '#38bdf8',
                    opgaver: [
                        {
                            anker: 'Retning: Hånden løfter et skilt i vejret, så alle ser det.',
                            saetning: 'Guiden holder en gul paraply ____ i luften foran gruppen.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'op',
                            feedback: "»holde 'op« viser, at man løfter og fastholder noget i højden."
                        },
                        {
                            anker: 'Billede: Man skaber afstand og holder noget væk fra sporet.',
                            saetning: 'Hold cyklerne ____ vejen foran hoveddøren.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'af',
                            feedback: "»holde 'af vejen« viser fysisk afstand fra en passage."
                        },
                        {
                            anker: 'Billede: Man griber fast, så vinden ikke blæser tingen væk.',
                            saetning: 'Det blæser kraftigt ved havnen - hold godt ____ din kasket!',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'på',
                            feedback: "»holde 'på« viser fast, stabil kontakt mod en ydre kraft."
                        },
                        {
                            anker: 'Retning: Armen strækkes helt væk fra kroppen i luften.',
                            saetning: 'Fysioterapeuten bad ham holde venstre arm ____ til siden.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'ud',
                            feedback: "»holde armen 'ud« strækker kroppen frem i rummet."
                        }
                    ]
                },
                {
                    id: 'udvidet',
                    titel: 'Runde 2 · Udvidet brug',
                    kort: '2. Udvidet',
                    farve: '#5eead4',
                    opgaver: [
                        {
                            anker: 'Fysisk billede: Et uvejr når sin grænse og stopper helt.',
                            saetning: 'Vi venter i cafeen, indtil det holder ____ med at sne.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'op',
                            feedback: "Fra det fysiske »holde 'op«: en vejrtilstand stopper."
                        },
                        {
                            anker: 'Fysisk billede: Varm følelse over for noget man nyder i hverdagen.',
                            saetning: 'Hun holder rigtig meget ____ at bage surdejsbrød i weekenden.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'af',
                            feedback: "»holde 'af« udtrykker, at man synes rigtig godt om noget."
                        },
                        {
                            anker: 'Fysisk billede: Man fastholder sin egen forklaring uden at slippe den.',
                            saetning: 'Han holdt fast ____, at brevet var sendt i sidste uge.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'på',
                            feedback: "Fra det fysiske »holde 'på hatten«: man fastholder en påstand."
                        },
                        {
                            anker: 'Fysisk billede: Man strækker sin tålmodighed gennem en ventetid.',
                            saetning: 'Varmen var voldsom, men de holdt ____ til koncerten sluttede.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'ud',
                            feedback: "Fra det fysiske »holde armen 'ud«: at tåle en belastning til ende."
                        }
                    ]
                },
                {
                    id: 'overfoert',
                    titel: 'Runde 3 · Overført betydning',
                    kort: '3. Overført',
                    farve: '#fbbf24',
                    opgaver: [
                        {
                            anker: 'Fysisk billede: Man sætter et endeligt punktum for en fast vane.',
                            saetning: 'Sidste år holdt han helt ____ med at drikke sodavand.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'op',
                            feedback: "Fra det fysiske »holde 'op«: at bryde en fast vane."
                        },
                        {
                            anker: 'Fysisk billede: Dyb, varig omsorg og kærlighed til et menneske.',
                            saetning: 'Alle i klassen holder utrolig meget ____ deres lærer.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'af',
                            feedback: "»holde 'af nogen« udtrykker varm, varig omsorg."
                        },
                        {
                            anker: 'Fysisk billede: Man fastholder sine vigtigste principper uden at vige.',
                            saetning: 'Selvom presset er stort, holder holdet fast ____ sine værdier.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'på',
                            feedback: "Fra det fysiske »holde 'på«: man holder fast i sine principper."
                        },
                        {
                            anker: 'Fysisk billede: Man strækker sin styrke gennem en lang, svær tid.',
                            saetning: 'Det var et hårdt år, men familien holdt ____ sammen.',
                            valg: ['op', 'af', 'på', 'ud'],
                            svar: 'ud',
                            feedback: "Fra det fysiske »holde armen 'ud«: udholdenhed over lang tid."
                        }
                    ]
                }
            ]
        },
        {
            id: 'trække',
            lemma: 'trække',
            fromFieldId: 'felt_10',
            fromFieldLabel: 'Felt 10 · Kraft & håndtering',
            grund: 'Kraft ind mod dig selv',
            kombis: {
                op: {
                    udtryk: "trække 'op",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Hun trækker gardinet 'op om morgenen.", cue: 'trækker opad', speak: 'Hun trækker gardinet op om morgenen.' },
                        { trin: '2. Udvidet', tekst: "Han trækker proppen 'op af flasken.", cue: 'åbner med et træk opad', speak: 'Han trækker proppen op af flasken.' },
                        { trin: '3. Overført', tekst: "Der trækker mørke skyer 'op over forhandlingerne.", cue: 'noget truende samler sig', speak: 'Der trækker mørke skyer op over forhandlingerne.' }
                    ]
                },
                ned: {
                    udtryk: "trække 'ned",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Jeg trækker persiennen 'ned mod solen.", cue: 'trækker nedad', speak: 'Jeg trækker persiennen ned mod solen.' },
                        { trin: '2. Udvidet', tekst: "De mange fejl trak karakteren 'ned.", cue: 'sænker et resultat', speak: 'De mange fejl trak karakteren ned.' },
                        { trin: '3. Overført', tekst: "Den dårlige stemning trak humøret helt 'ned.", cue: 'sænker energien mentalt', speak: 'Den dårlige stemning trak humøret helt ned.' }
                    ]
                },
                ud: {
                    udtryk: "trække 'ud",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Han trækker skuffen helt 'ud.", cue: 'forlænger ud i rummet', speak: 'Han trækker skuffen helt ud.' },
                        { trin: '2. Udvidet', tekst: "Mødet trak 'ud til klokken seks.", cue: 'varer længere end planlagt', speak: 'Mødet trak ud til klokken seks.' },
                        { trin: '3. Overført', tekst: "De forsøgte at trække beslutningen 'ud.", cue: 'forhale en afgørelse', speak: 'De forsøgte at trække beslutningen ud.' }
                    ]
                }
            },
            traening: [
                {
                    id: 'fysisk',
                    titel: 'Runde 1 · Fysisk retning',
                    kort: '1. Fysisk',
                    farve: '#38bdf8',
                    opgaver: [
                        {
                            anker: 'Retning: Et rullegardin løftes mod toppen af vinduet.',
                            saetning: 'Det er lyst udenfor - kan du trække gardinet ____?',
                            valg: ['op', 'ned', 'ud'],
                            svar: 'op',
                            feedback: "»trække gardinet 'op« viser en træk-bevægelse mod højden."
                        },
                        {
                            anker: 'Retning: Persiennen sænkes mod bunden af vinduet mod solen.',
                            saetning: 'Solen skinner lige i øjnene, så jeg trækker rullegardinet ____.',
                            valg: ['op', 'ned', 'ud'],
                            svar: 'ned',
                            feedback: "»trække 'ned« viser en træk-bevægelse mod et lavere niveau."
                        },
                        {
                            anker: 'Billede: En skuffe forlænges væk fra skabet i rummet.',
                            saetning: 'Hun trak den øverste skuffe helt ____ for at finde saksen.',
                            valg: ['op', 'ned', 'ud'],
                            svar: 'ud',
                            feedback: "»trække skuffen 'ud« forlænger skuffen frem i rummet."
                        }
                    ]
                },
                {
                    id: 'udvidet',
                    titel: 'Runde 2 · Udvidet brug',
                    kort: '2. Udvidet',
                    farve: '#5eead4',
                    opgaver: [
                        {
                            anker: 'Fysisk billede: En prop løftes fri fra flaskehalsen for at åbne.',
                            saetning: 'Han fandt proptrækkeren og trak flasken ____ til middagen.',
                            valg: ['op', 'ned', 'ud'],
                            svar: 'op',
                            feedback: "Fra det fysiske »trække 'op«: flasken åbnes med et træk i højden."
                        },
                        {
                            anker: 'Fysisk billede: Et gennemsnit eller resultat sænkes i niveau.',
                            saetning: 'En enkelt dårlig prøve trak desværre hele gennemsnittet ____.',
                            valg: ['op', 'ned', 'ud'],
                            svar: 'ned',
                            feedback: "Fra det fysiske »trække 'ned«: resultatet sænkes i niveau."
                        },
                        {
                            anker: 'Fysisk billede: En samtale eller et møde forlænges i tid.',
                            saetning: 'Personalemødet trak desværre ____ til næsten klokken sytten.',
                            valg: ['op', 'ned', 'ud'],
                            svar: 'ud',
                            feedback: "Fra det fysiske »trække skuffen 'ud«: tiden forlænges."
                        }
                    ]
                },
                {
                    id: 'overfoert',
                    titel: 'Runde 3 · Overført betydning',
                    kort: '3. Overført',
                    farve: '#fbbf24',
                    opgaver: [
                        {
                            anker: 'Fysisk billede: Tunge skyer samler sig i højden før et uvejr.',
                            saetning: 'Der trækker mørke skyer ____ over årets lønforhandlinger.',
                            valg: ['op', 'ned', 'ud'],
                            svar: 'op',
                            feedback: "Fra det fysiske »trække 'op«: noget truende samler sig i horisonten."
                        },
                        {
                            anker: 'Fysisk billede: Dårlig energi sænker humøret til bunden.',
                            saetning: 'Den konstante kritik trak hele holdets motivation ____.',
                            valg: ['op', 'ned', 'ud'],
                            svar: 'ned',
                            feedback: "Fra det fysiske »trække 'ned«: energien sænkes mentalt."
                        },
                        {
                            anker: 'Fysisk billede: Man forlænger en proces med vilje for at vinde tid.',
                            saetning: 'Modparten prøvede at trække afgørelsen ____ i flere måneder.',
                            valg: ['op', 'ned', 'ud'],
                            svar: 'ud',
                            feedback: "Fra det fysiske »trække skuffen 'ud«: man forhaler en beslutning."
                        }
                    ]
                }
            ]
        },
        {
            id: 'lægge',
            lemma: 'lægge',
            fromFieldId: 'felt_11',
            fromFieldLabel: 'Felt 11 · Placere & flytte ting',
            grund: 'Placere vandret på en flade',
            kombis: {
                op: {
                    udtryk: "lægge 'op",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Skrædderen lægger bukserne 'op.", cue: 'folder kanten højere op', speak: 'Skrædderen lægger bukserne op.' },
                        { trin: '2. Udvidet', tekst: "Hun lagde billederne 'op på hjemmesiden.", cue: 'placerer synligt på en flade', speak: 'Hun lagde billederne op på hjemmesiden.' },
                        { trin: '3. Overført', tekst: "Rapporten lægger 'op til en stor forandring.", cue: 'forbereder og inviterer til næste skridt', speak: 'Rapporten lægger op til en stor forandring.' }
                    ]
                },
                på: {
                    udtryk: "lægge 'på",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Vi lægger en ren dug 'på bordet.", cue: 'placerer oven på en flade', speak: 'Vi lægger en ren dug på bordet.' },
                        { trin: '2. Udvidet', tekst: "Han sagde farvel og lagde 'på.", cue: 'afslutter telefonopkaldet', speak: 'Han sagde farvel og lagde på.' },
                        { trin: '3. Overført', tekst: "Der bliver lagt ekstra arbejde 'på afdelingen.", cue: 'tilføjer en ny byrde/opgave', speak: 'Der bliver lagt ekstra arbejde på afdelingen.' }
                    ]
                },
                ud: {
                    udtryk: "lægge 'ud",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Hun lægger tæppet 'ud på græsset.", cue: 'breder ud over en flade', speak: 'Hun lægger tæppet ud på græsset.' },
                        { trin: '2. Udvidet', tekst: "Jeg kan godt lægge 'ud for billetterne i dag.", cue: 'betale på forhånd for en anden', speak: 'Jeg kan godt lægge ud for billetterne i dag.' },
                        { trin: '3. Overført', tekst: "De lagde stærkt 'ud i starten af kampen.", cue: 'åbner et forløb med energi', speak: 'De lagde stærkt ud i starten af kampen.' }
                    ]
                }
            },
            traening: [
                {
                    id: 'fysisk',
                    titel: 'Runde 1 · Fysisk retning',
                    kort: '1. Fysisk',
                    farve: '#38bdf8',
                    opgaver: [
                        {
                            anker: 'Retning: Buksekanten foldes højere i længden.',
                            saetning: 'Bukserne er for lange, så skrædderen lægger dem ____.',
                            valg: ['op', 'på', 'ud'],
                            svar: 'op',
                            feedback: "»lægge bukser 'op« folder kanten højere."
                        },
                        {
                            anker: 'Billede: En ren dug placeres vandret over bordets flade.',
                            saetning: 'Gæsterne kommer snart - vil du lægge den hvide dug ____?',
                            valg: ['op', 'på', 'ud'],
                            svar: 'på',
                            feedback: "»lægge dug 'på« placerer noget direkte over en flade."
                        },
                        {
                            anker: 'Billede: Et tæppe bredes fladt frem over græsset i det åbne rum.',
                            saetning: 'Vi lagde et stort tæppe ____ i parken til vores picnic.',
                            valg: ['op', 'på', 'ud'],
                            svar: 'ud',
                            feedback: "»lægge tæppet 'ud« breder det frem over en åben flade."
                        }
                    ]
                },
                {
                    id: 'udvidet',
                    titel: 'Runde 2 · Udvidet brug',
                    kort: '2. Udvidet',
                    farve: '#5eead4',
                    opgaver: [
                        {
                            anker: 'Fysisk billede: Fotos placeres synligt på en digital opslagstavle.',
                            saetning: 'Efter turen lagde hun de bedste billeder ____ på skolens side.',
                            valg: ['op', 'på', 'ud'],
                            svar: 'op',
                            feedback: "Fra det fysiske »lægge 'op«: billederne placeres synligt på nettet."
                        },
                        {
                            anker: 'Fysisk billede: Telefonrøret sættes tilbage i holderen ved slutningen af samtalen.',
                            saetning: 'Han sagde tak for snakken og lagde roligt ____.',
                            valg: ['op', 'på', 'ud'],
                            svar: 'på',
                            feedback: "Fra det fysiske »lægge 'på«: man afslutter et telefonopkald."
                        },
                        {
                            anker: 'Fysisk billede: Man stiller sine egne penge frem på forhånd for en ven.',
                            saetning: 'Hvis du mangler kontanter, kan jeg godt lægge ____ for kaffen.',
                            valg: ['op', 'på', 'ud'],
                            svar: 'ud',
                            feedback: "Fra det fysiske »lægge tæppet 'ud«: »lægge 'ud for« er at betale på forhånd."
                        }
                    ]
                },
                {
                    id: 'overfoert',
                    titel: 'Runde 3 · Overført betydning',
                    kort: '3. Overført',
                    farve: '#fbbf24',
                    opgaver: [
                        {
                            anker: 'Fysisk billede: Man forbereder banen og inviterer til det næste skridt.',
                            saetning: 'Det nye forslag lægger ____ til en tættere dialog med borgerne.',
                            valg: ['op', 'på', 'ud'],
                            svar: 'op',
                            feedback: "Fra det fysiske »lægge 'op«: at »lægge 'op til« er at forberede næste skridt."
                        },
                        {
                            anker: 'Fysisk billede: En ekstra vægt eller opgave placeres oven i det eksisterende.',
                            saetning: 'Der bliver desværre lagt for mange opgaver ____ de unge lærere.',
                            valg: ['op', 'på', 'ud'],
                            svar: 'på',
                            feedback: "Fra det fysiske »lægge 'på«: ekstra ansvar lægges som en byrde."
                        },
                        {
                            anker: 'Fysisk billede: Man åbner et forløb fremad med høj energi fra første sekund.',
                            saetning: 'Hjemmeholdet lagde meget stærkt ____ i de første ti minutter.',
                            valg: ['op', 'på', 'ud'],
                            svar: 'ud',
                            feedback: "Fra det fysiske »lægge 'ud«: at starte et forløb med energi."
                        }
                    ]
                }
            ]
        },
        {
            id: 'sætte',
            lemma: 'sætte',
            fromFieldId: 'felt_11',
            fromFieldLabel: 'Felt 11 · Placere & flytte ting',
            grund: 'Placere fast med en base',
            kombis: {
                op: {
                    udtryk: "sætte 'op",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Vi sætter en ny hylde 'op på væggen.", cue: 'monterer højere oppe', speak: 'Vi sætter en ny hylde op på væggen.' },
                        { trin: '2. Udvidet', tekst: "Bageren sætter prisen 'op på brød.", cue: 'hæver et niveau', speak: 'Bageren sætter prisen op på brød.' },
                        { trin: '3. Overført', tekst: "Holdet satte tempoet 'op i sidste uge.", cue: 'øger intensiteten', speak: 'Holdet satte tempoet op i sidste uge.' }
                    ]
                },
                ned: {
                    udtryk: "sætte 'ned",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Hun sætter den tunge taske 'ned på gulvet.", cue: 'placerer lavere', speak: 'Hun sætter den tunge taske ned på gulvet.' },
                        { trin: '2. Udvidet', tekst: "Butikken sætter prisen 'ned med 30 procent.", cue: 'sænker beløbet', speak: 'Butikken sætter prisen ned med tredive procent.' },
                        { trin: '3. Overført', tekst: "Chaufføren satte farten 'ned i regnvejret.", cue: 'dæmper tempoet', speak: 'Chaufføren satte farten ned i regnvejret.' }
                    ]
                },
                på: {
                    udtryk: "sætte 'på",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Han sætter gryden 'på komfuret.", cue: 'placerer på en varm flade', speak: 'Han sætter gryden på komfuret.' },
                        { trin: '2. Udvidet', tekst: "Kan du sætte noget rolig musik 'på?", cue: 'starter lyd eller maskine', speak: 'Kan du sætte noget rolig musik på?' },
                        { trin: '3. Overført', tekst: "Det er svært at sætte ord 'på den følelse.", cue: 'give en tanke sproglig form', speak: 'Det er svært at sætte ord på den følelse.' }
                    ]
                }
            },
            traening: [
                {
                    id: 'fysisk',
                    titel: 'Runde 1 · Fysisk retning',
                    kort: '1. Fysisk',
                    farve: '#38bdf8',
                    opgaver: [
                        {
                            anker: 'Retning: En ny hylde monteres fast i højden mod væggen.',
                            saetning: 'I weekenden sætter vi to nye boghylder ____ i stuen.',
                            valg: ['op', 'ned', 'på'],
                            svar: 'op',
                            feedback: "»sætte en hylde 'op« placerer tingen fast i højden."
                        },
                        {
                            anker: 'Retning: En tung kuffert placeres roligt mod gulvets niveau.',
                            saetning: 'Du ser træt ud - sæt bare den tunge taske ____ på gulvet.',
                            valg: ['op', 'ned', 'på'],
                            svar: 'ned',
                            feedback: "»sætte tasken 'ned« flytter tingen til et lavere niveau."
                        },
                        {
                            anker: 'Billede: En gryde placeres direkte over komfurets varme flade.',
                            saetning: 'Jeg sætter vand til te ____, så snart jeg kommer hjem.',
                            valg: ['op', 'ned', 'på'],
                            svar: 'på',
                            feedback: "»sætte vand 'på« placerer gryden/kedlen på kogepladen."
                        }
                    ]
                },
                {
                    id: 'udvidet',
                    titel: 'Runde 2 · Udvidet brug',
                    kort: '2. Udvidet',
                    farve: '#5eead4',
                    opgaver: [
                        {
                            anker: 'Fysisk billede: Et tal eller en pris hæves til et højere niveau.',
                            saetning: 'Desværre sætter togselskabet billetprisen ____ til januar.',
                            valg: ['op', 'ned', 'på'],
                            svar: 'op',
                            feedback: "Fra det fysiske »sætte 'op«: et beløb hæves til et højere niveau."
                        },
                        {
                            anker: 'Fysisk billede: En pris sænkes til et lavere beløb ved udsalg.',
                            saetning: 'Skobutikken har sat vinterstøvlerne ____ med 40 procent.',
                            valg: ['op', 'ned', 'på'],
                            svar: 'ned',
                            feedback: "Fra det fysiske »sætte 'ned«: beløbet flyttes til et lavere niveau."
                        },
                        {
                            anker: 'Fysisk billede: Man tænder lyd eller en maskine, så den går i gang.',
                            saetning: 'Det er helt stille her - skal jeg sætte noget jazz ____?',
                            valg: ['op', 'ned', 'på'],
                            svar: 'på',
                            feedback: "Fra det fysiske »sætte 'på«: man starter musik eller en maskine."
                        }
                    ]
                },
                {
                    id: 'overfoert',
                    titel: 'Runde 3 · Overført betydning',
                    kort: '3. Overført',
                    farve: '#fbbf24',
                    opgaver: [
                        {
                            anker: 'Fysisk billede: Man øger farten og intensiteten i arbejdet.',
                            saetning: 'Vi bliver nødt til at sætte tempoet ____, hvis vi skal nå det.',
                            valg: ['op', 'ned', 'på'],
                            svar: 'op',
                            feedback: "Fra det fysiske »sætte 'op«: tempoet og intensiteten hæves."
                        },
                        {
                            anker: 'Fysisk billede: Man dæmper hastigheden til et roligere niveau.',
                            saetning: 'Der var glat på vejen, så bussen satte farten ____.',
                            valg: ['op', 'ned', 'på'],
                            svar: 'ned',
                            feedback: "Fra det fysiske »sætte 'ned«: tempoet sænkes."
                        },
                        {
                            anker: 'Fysisk billede: Man klistrer en tydelig sproglig mærkat fast mod en følelse.',
                            saetning: 'Det hjalp mig meget endelig at sætte ord ____ min bekymring.',
                            valg: ['op', 'ned', 'på'],
                            svar: 'på',
                            feedback: "Fra det fysiske »sætte 'på«: at »sætte ord 'på« giver en indre tanke form."
                        }
                    ]
                }
            ]
        },
        {
            id: 'give',
            lemma: 'give',
            fromFieldId: 'felt_12',
            fromFieldLabel: 'Felt 12 · Åbne, lukke & udveksle',
            grund: 'Overlevere fra hånd til hånd',
            kombis: {
                op: {
                    udtryk: "give 'op",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Han slipper grebet og giver 'op på den tunge sten.", cue: 'slipper forsøget', speak: 'Han slipper grebet og giver op på den tunge sten.' },
                        { trin: '2. Udvidet', tekst: "Opgaven er svær, men du må ikke give 'op.", cue: 'ikke stoppe kampen', speak: 'Opgaven er svær, men du må ikke give op.' },
                        { trin: '3. Overført', tekst: "Hun gav aldrig 'op på sin drøm om at blive sygeplejerske.", cue: 'fastholde et livsmål', speak: 'Hun gav aldrig op på sin drøm om at blive sygeplejerske.' }
                    ]
                },
                ud: {
                    udtryk: "give 'ud",
                    trappe: [
                        { trin: '1. Fysisk', tekst: "Læreren giver arkene 'ud til hele klassen.", cue: 'fordeler ud i rummet', speak: 'Læreren giver arkene ud til hele klassen.' },
                        { trin: '2. Udvidet', tekst: "Forfatteren giver en ny bog 'ud til efteråret.", cue: 'sender ud til offentligheden', speak: 'Forfatteren giver en ny bog ud til efteråret.' },
                        { trin: '3. Overført', tekst: "Han gav sig 'ud for at være ekspert.", cue: 'præsenterer en rolle udadtil', speak: 'Han gav sig ud for at være ekspert.' }
                    ]
                }
            },
            traening: [
                {
                    id: 'fysisk',
                    titel: 'Runde 1 · Fysisk retning',
                    kort: '1. Fysisk',
                    farve: '#38bdf8',
                    opgaver: [
                        {
                            anker: 'Billede: Hænderne slipper grebet, fordi vægten er for tung.',
                            saetning: 'Kassen var alt for tung, så han måtte til sidst give ____.',
                            valg: ['op', 'ud', 'af'],
                            svar: 'op',
                            feedback: "»give 'op« viser, at man slipper forsøget og stopper."
                        },
                        {
                            anker: 'Retning: Papirer fordeles fra én hånd til alle i lokalet.',
                            saetning: 'Læreren giver de nye opgaveark ____ til alle kursisterne.',
                            valg: ['op', 'ud', 'af'],
                            svar: 'ud',
                            feedback: "»give arkene 'ud« fordeler noget fra én person til hele rummet."
                        }
                    ]
                },
                {
                    id: 'udvidet',
                    titel: 'Runde 2 · Udvidet brug',
                    kort: '2. Udvidet',
                    farve: '#5eead4',
                    opgaver: [
                        {
                            anker: 'Fysisk billede: Man nægter at slippe kampen, selvom modstanden er hård.',
                            saetning: 'Grammatikken virker svær i starten, men du må ikke give ____!',
                            valg: ['op', 'ud', 'af'],
                            svar: 'op',
                            feedback: "Fra det fysiske »give 'op«: at nægte at stoppe forsøget."
                        },
                        {
                            anker: 'Fysisk billede: En færdig bog sendes til boghandlere og læsere.',
                            saetning: 'Det lille forlag giver tre nye romaner ____ i efteråret.',
                            valg: ['op', 'ud', 'af'],
                            svar: 'ud',
                            feedback: "Fra det fysiske »give arkene 'ud«: »give en bog 'ud« sender den til offentligheden."
                        }
                    ]
                },
                {
                    id: 'overfoert',
                    titel: 'Runde 3 · Overført betydning',
                    kort: '3. Overført',
                    farve: '#fbbf24',
                    opgaver: [
                        {
                            anker: 'Fysisk billede: Man slipper aldrig et stort mål, man bærer med sig.',
                            saetning: 'Selvom det tog fem år, gav hun aldrig ____ på sin drøm.',
                            valg: ['op', 'ud', 'af'],
                            svar: 'op',
                            feedback: "Fra det fysiske »give 'op«: at holde fast i et livsmål."
                        },
                        {
                            anker: 'Fysisk billede: En person viser en falsk facade frem mod omverdenen.',
                            saetning: 'Svindleren gav sig ____ for at være ansat i banken.',
                            valg: ['op', 'ud', 'af'],
                            svar: 'ud',
                            feedback: "Fra det fysiske »give 'ud«: at »give sig 'ud for« er at præsentere en rolle udadtil."
                        }
                    ]
                }
            ]
        }
    ],
    kontekstOpgaver: [
        {
            anker: 'Fysisk billede: Noget stiger frem i højden og bliver tydeligt.',
            saetning: 'Pludselig gik det ____ for mig, hvad han egentlig mente.',
            valg: ['op', 'af', 'ned'],
            svar: 'op',
            feedback: "Fra det fysiske »gå 'op ad trappen«: i »gå 'op for én« stiger en sammenhæng frem og bliver klar i tanken."
        },
        {
            anker: 'Fysisk billede: Vandet forlader glasset og når sin yderste kant.',
            saetning: 'Min tidsbegrænsede kontrakt løber ____ den 1. juli.',
            valg: ['ud', 'på', 'op'],
            svar: 'ud',
            feedback: "Fra det fysiske »vandet løber 'ud over kanten«: i »løbe 'ud« når tiden eller kontrakten sin slutgrænse."
        },
        {
            anker: 'Fysisk billede: Bevægelse mod toppen af en høj bakke.',
            saetning: 'Reparationen af bilen løb desværre ____ i over 8.000 kroner.',
            valg: ['ned', 'op', 'af'],
            svar: 'op',
            feedback: "Fra det fysiske »løbe 'op ad bakken«: i »løbe 'op i« kobles højere retning med et stigende beløb."
        },
        {
            anker: 'Fysisk billede: Skibet rammer en flade / støder direkte mod noget.',
            saetning: 'I går løb jeg helt tilfældigt ____ min gamle dansklærer på stationen.',
            valg: ['på', 'ud', 'ned'],
            svar: 'på',
            feedback: "Fra det fysiske »skibet løb 'på grund«: i »løbe 'på nogen« bruger man samme kontakt-billede - man støder pludselig ind i en person."
        },
        {
            anker: 'Fysisk billede: Malingen slipper væggen og skiller sig fra fladen.',
            saetning: 'Direktøren valgte at gå ____ efter ti år i virksomheden.',
            valg: ['af', 'op', 'på'],
            svar: 'af',
            feedback: "Fra det fysiske »malingen går 'af«: i »gå 'af« viser partiklen adskillelse fra en stilling eller post."
        },
        {
            anker: 'Fysisk billede: Bevægelse mod kælderen - lavere og lavere i niveau.',
            saetning: 'Efter et meget travlt år gik han desværre helt ____ med stress.',
            valg: ['ned', 'ud', 'op'],
            svar: 'ned',
            feedback: "Fra det fysiske »gå 'ned i kælderen«: i »gå 'ned med stress« bliver lavere retning et billede på manglende energi."
        },
        {
            anker: 'Fysisk billede: En skuffe forlænges væk fra skabet i rummet.',
            saetning: 'Mødet trak desværre ____ til klokken seks.',
            valg: ['ud', 'af', 'ned'],
            svar: 'ud',
            feedback: "Fra det fysiske »trække skuffen 'ud«: i »trække 'ud« flyttes den fysiske forlængelse over i tid."
        },
        {
            anker: 'Fysisk billede: En tung taske flyttes fra hånden til gulvets niveau.',
            saetning: 'Butikken sætter prisen ____ med 30 procent i denne uge.',
            valg: ['ned', 'op', 'ud'],
            svar: 'ned',
            feedback: "Fra det fysiske »sætte tasken 'ned på gulvet«: i »sætte 'ned« kobles lavere placering med et lavere beløb eller tempo."
        },
        {
            anker: 'Fysisk billede: En bog løftes fra gulvet, så alle kan se den.',
            saetning: 'Vi tager emnet ____ på personalemødet i morgen.',
            valg: ['op', 'af', 'ned'],
            svar: 'op',
            feedback: "Fra det fysiske »tage bogen 'op fra gulvet«: i »tage 'op« løftes et emne frem i den fælles samtale."
        },
        {
            anker: 'Fysisk billede: Blikket løftes mod fuglene højt på himlen.',
            saetning: 'Hun ser meget ____ til sin ældre søster.',
            valg: ['op', 'ud', 'ned'],
            svar: 'op',
            feedback: "Fra det fysiske »se 'op mod himlen«: i »se 'op til« bliver højden et billede på respekt og beundring."
        },
        {
            anker: 'Fysisk billede: Armen strækkes helt væk fra kroppen og fastholdes hele vejen til kanten.',
            saetning: 'De holdt ____ gennem hele den kolde vinter.',
            valg: ['ud', 'af', 'på'],
            svar: 'ud',
            feedback: "Fra det fysiske »holde armen 'ud«: i »holde 'ud« viser det at strække sin styrke gennem en hel svær periode."
        },
        {
            anker: 'Fysisk billede: Et tæppe bredes frem i det åbne rum, så andre kan bruge det.',
            saetning: 'Jeg kan godt lægge ____ for togbilletterne i dag.',
            valg: ['ud', 'op', 'på'],
            svar: 'ud',
            feedback: "Fra det fysiske »lægge tæppet 'ud på græsset«: i »lægge 'ud for« stiller man penge frem på forhånd for en anden."
        }
    ]
};

// =============================================================================
// TRIN 3: INTERAKTIVT ORDBOGS-VÆRKSTED (3 TRÆNINGSBANER)
// =============================================================================
export const ORD_ORDBOG_VAERKSTED = {
    hvorfor: 'I ordbogen ligner et enkelt verbum ofte 10–15 løse betydninger - men i kroppen hænger de sammen. Når du mærker den fysiske kraft i grundhandlingen (fx <em>grebet</em> i <strong>holde</strong> eller <em>skridtet</em> i <strong>gå</strong>), kan du se den lille historie bag hver ny betydning og huske den uden udenadslære.',

    // Bane A (Spor C): Mærk kraften i ordet - 8 højfrekvente kerneverber direkte fra DDO
    kraftOrd: [
        {
            id: 'holde',
            ord: 'holde',
            anker: 'Han holder koppen i hånden.',
            ddoRange: 'DDO bet. 1–10',
            ddoUrl: 'https://ordnet.dk/ddo/ordbog/holde',
            kraefter: [
                { id: 'fastholde', icon: 'grip', color: '#38bdf8', title: 'Fastholde (ikke give slip)', ddo: 'DDO bet. 1, 2, 3, 7', ex: 'holde koppen · holde orden · holde fest / tale' },
                { id: 'stoppe', icon: 'stop', color: '#fbbf24', title: 'Stoppe bevægelse', ddo: 'DDO bet. 4, 5, 6', ex: 'holde op · bussen holder · holde mund' },
                { id: 'taale', icon: 'load', color: '#4ade80', title: 'Tåle pres over tid', ddo: 'DDO bet. 10', ex: 'isen holder · løftet holder · mælken holder sig' },
                { id: 'hos_sig', icon: 'keep', color: '#c084fc', title: 'Have hos sig (varetægt)', ddo: 'DDO bet. 8, 9', ex: 'holde husdyr · holde avis · holde bil' }
            ],
            opgaver: [
                { ddo: 'DDO bet. 5', citat: 'Bussen <strong>holder</strong> lige ude foran stationen.', svar: 'stoppe', feedback: 'Før i tiden holdt kusken i tøjlerne, så hesten stoppede. I dag mærker vi stadig den samme kraft: bevægelsen er bremset helt ned.' },
                { ddo: 'DDO bet. 10', citat: 'Tror du, isen på søen <strong>holder</strong>, hvis vi går ud på den?', svar: 'taale', feedback: 'Et stærkt greb giver ikke efter under vægt. Her mærker man modstanden mod pres - præcis som når et løfte »holder«.' },
                { ddo: 'DDO bet. 9', citat: 'Mine bedsteforældre <strong>holder</strong> stadig en papiravis hver morgen.', svar: 'hos_sig', feedback: 'Det man holder tæt hos sig, har man fast i sin husholdning - ligesom at holde høns eller holde bil.' },
                { ddo: 'DDO bet. 2', citat: 'På lørdag <strong>holder</strong> vi en lille fest for naboerne.', svar: 'fastholde', feedback: 'Ligesom hånden holder sammen om koppen, holder værten sammen på rammen og stemningen hele aftenen.' }
            ]
        },
        {
            id: 'gaa',
            ord: 'gå',
            anker: 'Hun går stille ned ad gaden.',
            ddoRange: 'DDO bet. 1–12',
            ddoUrl: 'https://ordnet.dk/ddo/ordbog/g%C3%A5',
            kraefter: [
                { id: 'skridt', icon: 'step', color: '#38bdf8', title: 'Skridt fremad i rummet', ddo: 'DDO bet. 1, 3, 6', ex: 'gå en tur · gå til lægen · gå sin vej' },
                { id: 'tid', icon: 'flow', color: '#fbbf24', title: 'Tid & forløb (bevæger sig)', ddo: 'DDO bet. 4, 5', ex: 'tiden går · det går godt · dagen gik hurtigt' },
                { id: 'linje', icon: 'line', color: '#4ade80', title: 'Linje & udstrækning', ddo: 'DDO bet. 7, 9', ex: 'vejen går mod nord · grænsen går her' },
                { id: 'tilstand', icon: 'shift', color: '#c084fc', title: 'Skifte tilstand / bære i hverdagen', ddo: 'DDO bet. 2, 8, 12', ex: 'gå i stykker · gå i sort tøj · gå og tænke' }
            ],
            opgaver: [
                { ddo: 'DDO bet. 5', citat: 'Ferien <strong>gik</strong> alt for hurtigt i år.', svar: 'tid', feedback: 'Vi oplever tiden som noget, der bevæger sig forbi os skridt for skridt - ligesom fødderne på en sti.' },
                { ddo: 'DDO bet. 9', citat: 'Den gamle cykelsti <strong>går</strong> hele vejen langs fjorden.', svar: 'linje', feedback: 'Stien bevæger sig ikke selv, men øjet »går« langs dens linje fra startpunkt til slutpunkt.' },
                { ddo: 'DDO bet. 12', citat: 'Han <strong>går</strong> næsten altid i mørkeblå skjorter.', svar: 'tilstand', feedback: 'Det tøj man har på, følger med hvert eneste skridt i hverdagen - derfor siger dansk »at gå i« tøj.' },
                { ddo: 'DDO bet. 3', citat: 'I eftermiddag skal jeg <strong>gå</strong> til tandlægen.', svar: 'skridt', feedback: 'Her er vi tæt på selve den fysiske bevægelse hen til et bestemt sted for at gøre noget.' }
            ]
        },
        {
            id: 'staa',
            ord: 'stå',
            anker: 'Han står oprejst ved vinduet.',
            ddoRange: 'DDO bet. 1–13',
            ddoUrl: 'https://ordnet.dk/ddo/ordbog/st%C3%A5',
            kraefter: [
                { id: 'plads', icon: 'pillar', color: '#38bdf8', title: 'Oprejst på en fast plads', ddo: 'DDO bet. 1, 3', ex: 'stå i kø · koppen står på bordet · huset står der' },
                { id: 'skrift', icon: 'text', color: '#fbbf24', title: 'Fastholdt på tryk / i skrift', ddo: 'DDO bet. 4', ex: 'hvad står der i brevet? · prisen står på skiltet' },
                { id: 'stand', icon: 'load', color: '#4ade80', title: 'Holde stand mod pres', ddo: 'DDO bet. 5, 6', ex: 'stå ved sit ord · stå stærkt i gruppen' },
                { id: 'stige', icon: 'rise', color: '#c084fc', title: 'Stige, strømme eller finde sted', ddo: 'DDO bet. 7, 8, 10', ex: 'stå på bussen · røgen står op · festen står i haven' }
            ],
            opgaver: [
                { ddo: 'DDO bet. 4', citat: 'Hvad <strong>står</strong> der egentlig på skiltet ved indgangen?', svar: 'skrift', feedback: 'Ordene på et skilt eller en side »står« fast på deres plads - de flytter sig ikke, når man kigger på dem.' },
                { ddo: 'DDO bet. 5', citat: 'Selvom de andre er uenige, <strong>står</strong> hun fast ved sin mening.', svar: 'stand', feedback: 'Ligesom kroppen planter fødderne i jorden og ikke vælter, holder hun sin holdning oprejst under pres.' },
                { ddo: 'DDO bet. 8', citat: 'Dampen <strong>stod</strong> tykt op fra gryden i køkkenet.', svar: 'stige', feedback: 'Når damp, røg eller lys rejser sig lodret i luften i stor mængde, danner det en slags oprejst søjle.' },
                { ddo: 'DDO bet. 3', citat: 'Den blå kande <strong>står</strong> på øverste hylde i skabet.', svar: 'plads', feedback: 'Genstande med en bund hviler lodret og stabilt på fladen - præcis som en oprejst krop.' }
            ]
        },
        {
            id: 'tage',
            ord: 'tage',
            anker: 'Han tager nøglen fra bordet.',
            ddoRange: 'DDO bet. 1–15',
            ddoUrl: 'https://ordnet.dk/ddo/ordbog/tage',
            kraefter: [
                { id: 'flytte', icon: 'grip', color: '#38bdf8', title: 'Gribe, flytte eller fjerne', ddo: 'DDO bet. 1, 2, 4', ex: 'tage bogen · tage jakken af · politiet tog tyven' },
                { id: 'ind_i', icon: 'keep', color: '#fbbf24', title: 'Føre ind i sig (mad, plads, ansvar)', ddo: 'DDO bet. 6, 8, 10', ex: 'tage en kop kaffe · bilen tager 5 · tage ansvaret' },
                { id: 'vaelge', icon: 'pick', color: '#4ade80', title: 'Vælge blandt muligheder', ddo: 'DDO bet. 5, 13', ex: 'tage bussen · tage det blå par sko' },
                { id: 'taale', icon: 'load', color: '#c084fc', title: 'Tåle & reagere på noget', ddo: 'DDO bet. 9, 14, 15', ex: 'tage det roligt · tage imod kritik · han tog det pænt' }
            ],
            opgaver: [
                { ddo: 'DDO bet. 13', citat: 'Det regner - jeg tror, vi <strong>tager</strong> bussen i dag.', svar: 'vaelge', feedback: 'Når hånden rækker ud og griber én ting ud af flere, bliver det samme billede til at vælge én mulighed.' },
                { ddo: 'DDO bet. 8', citat: 'Den lille elbil <strong>tager</strong> desværre kun fire passagerer.', svar: 'ind_i', feedback: 'Ligesom kroppen tager mad ind, »tager« et rum eller en bil mennesker ind inden for sine rammer.' },
                { ddo: 'DDO bet. 14', citat: 'Hun <strong>tog</strong> den svære besked utroligt roligt.', svar: 'taale', feedback: 'At »tage« en besked eller kritik er som at tage imod et kast med hænderne uden at tabe balancen.' },
                { ddo: 'DDO bet. 4', citat: 'Kan du ikke <strong>tage</strong> skoene af i gangen?', svar: 'flytte', feedback: 'Hånden griber fat om noget og fjerner det fra det sted, hvor det har siddet.' }
            ]
        },
        {
            id: 'se',
            ord: 'se',
            anker: 'Jeg ser fuglene i træet.',
            ddoRange: 'DDO bet. 1–13',
            ddoUrl: 'https://ordnet.dk/ddo/ordbog/se',
            kraefter: [
                { id: 'oeje', icon: 'eye', color: '#38bdf8', title: 'Opfatte med øjnene', ddo: 'DDO bet. 1, 2, 3', ex: 'se solen · se en film · se ud ad vinduet' },
                { id: 'forstaa', icon: 'bulb', color: '#fbbf24', title: 'Forstå & gennemskue', ddo: 'DDO bet. 4, 5, 7', ex: 'jeg ser, hvad du mener · se på problemet' },
                { id: 'moede', icon: 'keep', color: '#4ade80', title: 'Opleve & mødes med nogen', ddo: 'DDO bet. 6, 8', ex: 'han har set meget i livet · vi ses i morgen' },
                { id: 'passe', icon: 'pillar', color: '#c084fc', title: 'Passe på & afvente', ddo: 'DDO bet. 9, 11', ex: 'se til børnene · lad os se tiden an' }
            ],
            opgaver: [
                { ddo: 'DDO bet. 5', citat: 'Nu <strong>ser</strong> jeg endelig, hvorfor regnestykket ikke stemte!', svar: 'forstaa', feedback: 'Når lyset falder på en sag i tanken, bliver den tydelig - på dansk er »at se« tæt forbundet med »at forstå«.' },
                { ddo: 'DDO bet. 8', citat: 'Jeg skal <strong>se</strong> min gamle studiekammerat i aften.', svar: 'moede', feedback: 'Når man mødes ansigt til ansigt, ser man hinanden - derfor står »se« for selve mødet.' },
                { ddo: 'DDO bet. 9', citat: 'Kan du lige <strong>se</strong> til suppen, mens jeg henter brødet?', svar: 'passe', feedback: 'Et vågent blik på gryden eller barnet betyder, at man holder øje og sørger for, at alt er i orden.' },
                { ddo: 'DDO bet. 3', citat: 'Vi sad i sofaen og <strong>så</strong> en god dokumentar i går.', svar: 'oeje', feedback: 'Her retter man øjnene bevidst og koncentreret mod billederne over længere tid.' }
            ]
        },
        {
            id: 'loebe',
            ord: 'løbe',
            anker: 'Han løber hurtigt gennem parken.',
            ddoRange: 'DDO bet. 1–6',
            ddoUrl: 'https://ordnet.dk/ddo/ordbog/l%C3%B8be',
            kraefter: [
                { id: 'fart', icon: 'step', color: '#38bdf8', title: 'Fart med kroppen', ddo: 'DDO bet. 1, 2', ex: 'løbe en tur · løbe på skøjter / ski' },
                { id: 'vaeske', icon: 'flow', color: '#fbbf24', title: 'Væske i jævn strøm', ddo: 'DDO bet. 3', ex: 'vandet løber · næsen løber · tårerne løber' },
                { id: 'forloeb', icon: 'line', color: '#4ade80', title: 'Linje, vej eller tid i forløb', ddo: 'DDO bet. 4', ex: 'stien løber langs kysten · kontrakten løber i 2 år' },
                { id: 'oploes', icon: 'shift', color: '#c084fc', title: 'Gå i opløsning (tråd/maske)', ddo: 'DDO bet. 6', ex: 'strømpen er løbet · masken løber' }
            ],
            opgaver: [
                { ddo: 'DDO bet. 3', citat: 'Du glemte at lukke hanen - vandet <strong>løber</strong> stadig i køkkenet.', svar: 'vaeske', feedback: 'Vandet bevæger sig hurtigt og uafbrudt fremad i en strøm - samme jævne fart som et løb.' },
                { ddo: 'DDO bet. 4', citat: 'Mit abonnement <strong>løber</strong> automatisk videre til næste måned.', svar: 'forloeb', feedback: 'En aftale eller vej har et sammenhængende forløb fremad, som om den »løber« langs en linje.' },
                { ddo: 'DDO bet. 6', citat: 'Øv, min strømpebuks er <strong>løbet</strong> hele vejen ned ad benet.', svar: 'oploes', feedback: 'Når én maske slipper, »løber« tråden hurtigt nedad i ét langt, ustoppeligt træk.' },
                { ddo: 'DDO bet. 2', citat: 'Om vinteren elsker børnene at <strong>løbe</strong> på skøjter.', svar: 'fart', feedback: 'Kroppen glider hurtigt og let fremad i afsæt - præcis som når man løber til fods.' }
            ]
        },
        {
            id: 'saette',
            ord: 'sætte',
            anker: 'Hun sætter koppen på bordet.',
            ddoRange: 'DDO bet. 1–8',
            ddoUrl: 'https://ordnet.dk/ddo/ordbog/s%C3%A6tte',
            kraefter: [
                { id: 'plads', icon: 'pillar', color: '#38bdf8', title: 'Anbringe fast et sted', ddo: 'DDO bet. 1, 2, 3', ex: 'sætte koppen · sætte sig ned · sætte penge i banken' },
                { id: 'graense', icon: 'stop', color: '#fbbf24', title: 'Fastlægge grænse eller mål', ddo: 'DDO bet. 4', ex: 'sætte en grænse · sætte sig et mål · sætte en frist' },
                { id: 'niveau', icon: 'rise', color: '#4ade80', title: 'Flytte et niveau op eller ned', ddo: 'DDO bet. 5', ex: 'sætte prisen ned · sætte farten op' },
                { id: 'igang', icon: 'shift', color: '#c084fc', title: 'Sætte i gang eller skabe form', ddo: 'DDO bet. 6, 7, 8', ex: 'sætte maskinen i gang · træet sætter knopper' }
            ],
            opgaver: [
                { ddo: 'DDO bet. 4', citat: 'Det er vigtigt at kunne <strong>sætte</strong> klare grænser på sit arbejde.', svar: 'graense', feedback: 'Ligesom man sætter en pæl fast i jorden, placerer man en tydelig linje, som andre ikke må krydse.' },
                { ddo: 'DDO bet. 5', citat: 'Butikken har <strong>sat</strong> prisen på vinterjakker ned med 30 procent.', svar: 'niveau', feedback: 'Prisen forestiller vi os på en lodret skala - at »sætte ned« er at anbringe den et trin lavere.' },
                { ddo: 'DDO bet. 8', citat: 'Allerede i marts begynder frugttræerne at <strong>sætte</strong> knopper.', svar: 'igang', feedback: 'Træet anbringer små nye knopper på grenene - en ny vækst sættes synligt i verden.' },
                { ddo: 'DDO bet. 3', citat: 'Hver måned <strong>sætter</strong> han et lille beløb ind på sin opsparing.', svar: 'plads', feedback: 'Penge »sættes« i banken på en fast, sikker plads - samme billede som at sætte en ting på hylden.' }
            ]
        },
        {
            id: 'traekke',
            ord: 'trække',
            anker: 'Han trækker den tunge kuffert efter sig.',
            ddoRange: 'DDO bet. 1–15',
            ddoUrl: 'https://ordnet.dk/ddo/ordbog/tr%C3%A6kke',
            kraefter: [
                { id: 'hive', icon: 'grip', color: '#38bdf8', title: 'Hive, føre eller fjerne med kraft', ddo: 'DDO bet. 1, 6, 11', ex: 'trække døren op · trække et nummer · trække penge' },
                { id: 'straekke', icon: 'line', color: '#fbbf24', title: 'Strække ud i rum eller tid', ddo: 'DDO bet. 3, 4, 12', ex: 'trække en streg · mødet trækker ud · skyer trækker' },
                { id: 'smag', icon: 'flow', color: '#4ade80', title: 'Suge til sig / give smag', ddo: 'DDO bet. 10', ex: 'teen skal trække i 4 min · suppen trækker smag' },
                { id: 'lokke', icon: 'pick', color: '#c084fc', title: 'Lokke folk til eller blæse ind', ddo: 'DDO bet. 13, 15', ex: 'koncerten trækker mange · det trækker fra vinduet' }
            ],
            opgaver: [
                { ddo: 'DDO bet. 10', citat: 'Lad teen <strong>trække</strong> i fire minutter, før du tager posen op.', svar: 'smag', feedback: 'Vandet »trækker« langsomt smagen og farven ud af tebladene, som en stille indre kraft.' },
                { ddo: 'DDO bet. 4', citat: 'Mødet <strong>trak</strong> ud, så vi kom først hjem klokken seks.', svar: 'straekke', feedback: 'Ligesom en elastik der trækkes længere, bliver mødet trukket ud i længden på tidslinjen.' },
                { ddo: 'DDO bet. 13', citat: 'Den gratis sommerkoncert <strong>trækker</strong> altid mange mennesker til parken.', svar: 'lokke', feedback: 'Musikken virker som en usynlig magnetisk kraft, der fører folk hen mod samme sted.' },
                { ddo: 'DDO bet. 11', citat: 'Beløbet bliver først <strong>trukket</strong> fra din konto, når pakken sendes.', svar: 'hive', feedback: 'Ligesom man trækker en ting ud af en skuffe, fjernes pengene ud fra kontoen.' }
            ]
        }
    ],

    // Bane A (legacy): Hvilken vej gik ordet? (metafor | metonymi | meronymi)
    baneA: [
        {
            ord: 'gribe',
            citat: 'Hun <strong>greb</strong> chancen og søgte jobbet med det samme.',
            svar: 'metafor',
            feedback: '<strong>Krop → Tanke (metafor):</strong> At fange en bold i luften bliver til at fange en god mulighed i tanken.'
        },
        {
            ord: 'holde',
            citat: 'Kan du <strong>holde øje med</strong> kufferten et øjeblik?',
            svar: 'metonymi',
            feedback: '<strong>Nabo i scenen (metonymi):</strong> Øjet er en fysisk del af scenen, der står for din fulde opmærksomhed.'
        },
        {
            ord: 'røre',
            citat: 'Fingerspids → let berøring → kontakt med overfladen.',
            svar: 'meronymi',
            feedback: '<strong>Del → Helhed (meronymi):</strong> Her ser vi de enkelte deltrin, der tilsammen udgør handlingen »at røre«.'
        },
        {
            ord: 'tygge',
            citat: 'Det er et stort forslag - jeg må lige <strong>tygge på</strong> det til i morgen.',
            svar: 'metafor',
            feedback: '<strong>Krop → Tanke (metafor):</strong> At bearbejde hård mad grundigt i munden flyttes over til at tænke grundigt over en idé.'
        },
        {
            ord: 'klemme',
            citat: 'Hun gav sin ven et varmt <strong>klem</strong> ved stationen.',
            svar: 'metonymi',
            feedback: '<strong>Nabo i scenen (metonymi):</strong> Det fysiske pres mellem to arme står direkte for omsorg og nærhed.'
        },
        {
            ord: 'kaste',
            citat: 'Sving med armen → åbne hånden → bue gennem luften.',
            svar: 'meronymi',
            feedback: '<strong>Del → Helhed (meronymi):</strong> Handlingen »at kaste« splittes op i sine tre fysiske faser.'
        },
        {
            ord: 'sluge',
            citat: 'Romanen var så spændende, at hun <strong>slugte</strong> den på én aften.',
            svar: 'metafor',
            feedback: '<strong>Krop → Tanke (metafor):</strong> At spise noget hurtigt i store bidder bliver til at læse hurtigt og opslugt.'
        },
        {
            ord: 'sidde',
            citat: 'Hun har <strong>siddet i bestyrelsen</strong> i fem år.',
            svar: 'metonymi',
            feedback: '<strong>Nabo i scenen (metonymi):</strong> Pladsen på stolen omkring mødebordet står for selve posten og ansvaret.'
        }
    ],

    // Bane B (Model 2): Byg broen - sæt det rigtige kropsverbum ind i hullet (____)
    baneB: [
        {
            felt: 'Smag & mund',
            saetning: 'Det er et stort forslag - jeg skal lige ____ på det til i morgen.',
            valg: [
                { ord: 'tygge', kraft: 'bearbejde noget grundigt og langsomt' },
                { ord: 'sluge', kraft: 'tage noget hurtigt ind i én stor bid' },
                { ord: 'nippe', kraft: 'kun lige smage forsigtigt på overfladen' }
            ],
            correct: 0,
            speak: 'Det er et stort forslag - jeg skal lige tygge på det til i morgen.',
            feedback: 'At <strong>tygge</strong> er at bearbejde noget grundigt over tid - præcis som når man tænker et vigtigt forslag igennem.'
        },
        {
            felt: 'Berøring & greb',
            saetning: 'Da drømmejobbet blev slået op, måtte hun ____ chancen med det samme.',
            valg: [
                { ord: 'slippe', kraft: 'åbne hånden og lade noget gå' },
                { ord: 'gribe', kraft: 'fange noget i fart, før det forsvinder' },
                { ord: 'klemme', kraft: 'presse hårdt sammen med lukket hånd' }
            ],
            correct: 1,
            speak: 'Da drømmejobbet blev slået op, måtte hun gribe chancen med det samme.',
            feedback: 'At <strong>gribe</strong> kræver fart og timing - ligesom når man fanger en bold i luften, fanger man en god mulighed i nuet.'
        },
        {
            felt: 'Smag & mund',
            saetning: 'Krimien var så spændende, at han ____ hele bogen på én weekend.',
            valg: [
                { ord: 'tyggede', kraft: 'bearbejdede noget langsomt bid for bid' },
                { ord: 'smagte', kraft: 'prøvede forsigtigt en lille smule' },
                { ord: 'slugte', kraft: 'tog det hele ind hurtigt uden at stoppe op' }
            ],
            correct: 2,
            speak: 'Krimien var så spændende, at han slugte hele bogen på én weekend.',
            feedback: 'At <strong>sluge</strong> er at tage noget hurtigt og ivrigt ind - ligesom en sulten krop, der spiser i store bidder.'
        },
        {
            felt: 'Kraft & tryk',
            saetning: 'Mødet ____ desværre ud, så vi kom først hjem klokken seks.',
            valg: [
                { ord: 'skubbede', kraft: 'pressede noget væk fra sig med et stød' },
                { ord: 'trak', kraft: 'førte noget længere ud langs en linje' },
                { ord: 'løftede', kraft: 'hævede noget op fra underlaget' }
            ],
            correct: 1,
            speak: 'Mødet trak desværre ud, så vi kom først hjem klokken seks.',
            feedback: 'Ligesom en elastik, der <strong>trækkes</strong> længere, bliver mødet trukket ud i længden på tidslinjen (DDO bet. 4).'
        },
        {
            felt: 'Synet & blikket',
            saetning: 'Når man kigger på budgettet, kan man tydeligt ____, hvor pengene forsvinder hen.',
            valg: [
                { ord: 'se', kraft: 'få et klart og samlet overblik' },
                { ord: 'stirre', kraft: 'holde blikket stift og ubevægeligt på ét punkt' },
                { ord: 'skimte', kraft: 'ane noget svagt i mørke eller tåge' }
            ],
            correct: 0,
            speak: 'Når man kigger på budgettet, kan man tydeligt se, hvor pengene forsvinder hen.',
            feedback: 'At <strong>se</strong> bruges på dansk direkte om at forstå en sammenhæng klart (DDO bet. 5).'
        },
        {
            felt: 'Berøring & greb',
            saetning: 'Hvis du lover at komme klokken otte, må du også ____ dit ord.',
            valg: [
                { ord: 'røre', kraft: 'strejfe overfladen helt let' },
                { ord: 'kaste', kraft: 'sende noget af sted gennem luften' },
                { ord: 'holde', kraft: 'fastholde stabilt uden at give slip' }
            ],
            correct: 2,
            speak: 'Hvis du lover at komme klokken otte, må du også holde dit ord.',
            feedback: 'Ligesom hånden <strong>holder</strong> koppen stabilt uden at slippe, holder man fast i sit løfte.'
        },
        {
            felt: 'Kropsholdning',
            saetning: 'Selvom de andre var uenige, valgte hun at ____ fast ved sin beslutning.',
            valg: [
                { ord: 'stå', kraft: 'plante fødderne oprejst og holde stand mod pres' },
                { ord: 'ligge', kraft: 'hvile vandret og passivt på et underlag' },
                { ord: 'hvile', kraft: 'slappe af og samle nye kræfter' }
            ],
            correct: 0,
            speak: 'Selvom de andre var uenige, valgte hun at stå fast ved sin beslutning.',
            feedback: 'At <strong>stå</strong> oprejst uden at vælte bliver i tanken til at fastholde sin holdning under pres (DDO bet. 5).'
        },
        {
            felt: 'Placering',
            saetning: 'For at få ro i hverdagen lærte han at ____ tydelige grænser på arbejdet.',
            valg: [
                { ord: 'hente', kraft: 'gå hen efter noget og tage det med tilbage' },
                { ord: 'flytte', kraft: 'ændre placeringen fra ét sted til et andet' },
                { ord: 'sætte', kraft: 'anbringe noget fast på en bestemt plads' }
            ],
            correct: 2,
            speak: 'For at få ro i hverdagen lærte han at sætte tydelige grænser på arbejdet.',
            feedback: 'Ligesom man <strong>sætter</strong> en pæl fast i jorden, fastlægger man en klar linje, som andre respekterer (DDO bet. 4).'
        }
    ],

    // Bane C: Ordbogs-detektiv (DDO-missioner)
    baneC: [
        {
            ord: 'overhøre',
            ddoUrl: ddo('overhøre'),
            mission: 'Slå <strong>overhøre</strong> op i Den Danske Ordbog. Hvilke to meget forskellige betydninger har ordet?',
            valg: [
                'At lade som om man ikke hører noget - ELLER at stille spørgsmål/eksaminere en elev',
                'At tale meget højt - ELLER at hviske i nogens øre',
                'At høre musik i hovedtelefoner - ELLER at synge i kor'
            ],
            correct: 0,
            feedback: 'Præcis! I DDO kan du se, at »overhøre« både kan betyde at ignorere en lyd og at høre en elev i lektier.'
        },
        {
            ord: 'gribe',
            ddoUrl: ddo('gribe'),
            mission: 'Slå <strong>gribe</strong> op i DDO og find den faste vending <em>»gribe ind«</em>. Hvad betyder den?',
            valg: [
                'At tage fat og stoppe eller ændre en situation, der er ved at gå galt',
                'At lukke en dør indefra med en nøgle',
                'At tabe noget på gulvet ved et uheld'
            ],
            correct: 0,
            feedback: 'Rigtigt - »gribe ind« bygger på håndens hurtige greb: man træder aktivt ind i en situation.'
        },
        {
            ord: 'løbe',
            ddoUrl: ddo('løbe'),
            mission: 'Slå <strong>løbe</strong> op i DDO og find udtrykket <em>»løbe tør for«</em>. Hvad betyder det?',
            valg: [
                'At løbe hurtigt uden at svede',
                'At have brugt det hele op, så der ikke er mere tilbage',
                'At tørre sit løbetøj efter regnvejr'
            ],
            correct: 1,
            feedback: 'Rigtigt - i DDO ligger »løbe tør for« under de faste udtryk og betyder, at lageret er tomt (fx løbe tør for kaffe eller tid).'
        },
        {
            ord: 'stå',
            ddoUrl: ddo('stå'),
            mission: 'Slå <strong>stå</strong> op i DDO og tjek vendingen <em>»stå fast på noget«</em>. Hvad betyder den?',
            valg: [
                'At holde fast i sin mening eller beslutning uden at give efter',
                'At vente på en bus i lang tid',
                'At sidde helt stille på en stol'
            ],
            correct: 0,
            feedback: 'Rigtigt - den lodrette, urokkelige kropsbalance fra »stå« bliver til mental fasthed i »stå fast på sin mening«.'
        },
        {
            ord: 'slippe',
            ddoUrl: ddo('slippe'),
            mission: 'Slå <strong>slippe</strong> op i DDO og sammenlign <em>»slippe noget«</em> med <em>»slippe for noget«</em>. Hvad betyder <em>»slippe for«</em>?',
            valg: [
                'At undgå noget ubehageligt eller en pligt, man ikke har lyst til',
                'At holde endnu bedre fast i en opgave',
                'At betale dobbelt pris for en vare'
            ],
            correct: 0,
            feedback: 'Præcis - præpositionen »for« vender »slippe« til at blive fri for en pligt (fx slippe for at vaske op).'
        }
    ]
};
