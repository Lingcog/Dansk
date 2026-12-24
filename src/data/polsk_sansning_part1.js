export const POLSK_SANSNING_REALMS_PART1 = [
  {
    id: 'pl_flade1',
    num: 1,
    titleDa: 'Ting, køn & liv',
    titlePl: 'Rzeczy, rodzaj i życie',
    subtitleDa: 'Hvad er det - og lever det?',
    storyRef: { id: 'smok_wawelski', label: 'Smok Wawelski · Del 1', step: 'del-1' },
    pathLabels: ['Køn', 'Magnet-pakke', 'Menneske-flertal', 'Adjektiv-plads', 'Mængde & tælling'],
    stations: [
      {
        num: '1.1',
        id: 'pl_koen',
        titleDa: 'Han, hun eller intet?',
        titlePl: 'Rodzaj męski, żeński czy nijaki?',
        svgType: 'gender',
        modes: [
          {
            key: 'masc',
            labelDa: 'Hankøn (konsonant)',
            labelPl: 'Męski (spółgłoska)',
            sentencePl: 'To jest wysoki **zamek** i mądry **król**.',
            whyDa: 'Ord der ender på en konsonant er næsten altid hankøn på polsk (zamek = slot, król = konge, smok = drage). Tillægsordet ender typisk på -y eller -i.',
            whyPl: 'Rzeczowniki zakończone na spółgłoskę są zazwyczaj rodzaju męskiego, a przymiotnik ma końcówkę -y lub -i.'
          },
          {
            key: 'fem',
            labelDa: 'Hunkøn (-a)',
            labelPl: 'Żeński (-a)',
            sentencePl: 'Pod górą leży ciemna **jaskinia**.',
            whyDa: 'Ord der ender på -a er næsten altid hunkøn (jaskinia = hule, kawa = kaffe, książka = bog). Tillægsordet følger med og får også -a.',
            whyPl: 'Rzeczowniki zakończone na -a są prawie zawsze rodzaju żeńskiego, a przymiotnik dostaje końcówkę -a.'
          },
          {
            key: 'neut',
            labelDa: 'Intetkøn (-o / -e)',
            labelPl: 'Nijaki (-o / -e)',
            sentencePl: 'Stare **miasto** budzi się rano.',
            whyDa: 'Ord der ender på -o eller -e er intetkøn (miasto = by, okno = vindue, morze = hav). Tillægsordet får endelsen -e.',
            whyPl: 'Rzeczowniki zakończone na -o lub -e są rodzaju nijakiego, a przymiotnik przyjmuje końcówkę -e.'
          }
        ],
        quickTasks: [
          {
            promptDa: 'Vælg den form af tillægsordet, der passer til **kawiarnia** (café).',
            promptPl: 'Wybierz formę przymiotnika pasującą do rzeczownika **kawiarnia**.',
            sentencePl: 'To jest bardzo ___ kawiarnia w centrum.',
            options: ['mały', 'mała', 'małe'],
            correct: 1,
            targetMode: 'fem',
            feedbackDa: 'Rigtigt! **kawiarnia** (café) ender på -a og er hunkøn, så tillægsordet får -a: **mała** (lille).',
            feedbackPl: 'Dobrze! Rzeczownik żeński kawiarnia wymaga końcówki -a: mała kawiarnia.'
          },
          {
            promptDa: 'Vælg den form, der passer til **okno** (vindue).',
            promptPl: 'Wybierz formę pasującą do rzeczownika **okno**.',
            sentencePl: 'W kuchni jest ___ okno z widokiem na park.',
            options: ['duży', 'duża', 'duże'],
            correct: 2,
            targetMode: 'neut',
            feedbackDa: 'Præcis! **okno** (vindue) ender på -o og er intetkøn, så tillægsordet ender på -e: **duże** (stort).',
            feedbackPl: 'Świetnie! Rzeczownik nijaki okno łączy się z końcówką -e: duże okno.'
          },
          {
            promptDa: 'Vælg den form, der passer til **autobus** (bus).',
            promptPl: 'Wybierz formę pasującą do rzeczownika **autobus**.',
            sentencePl: 'Zaraz przyjedzie ___ autobus na lotnisko.',
            options: ['nowy', 'nowa', 'nowe'],
            correct: 0,
            targetMode: 'masc',
            feedbackDa: 'Ja! **autobus** (bus) ender på en konsonant (hankøn), så tillægsordet får -y: **nowy** (ny).',
            feedbackPl: 'Zgadza się! Rzeczownik męski autobus wymaga końcówki -y: nowy autobus.'
          },
          {
            promptDa: 'Vælg den form, der passer til **pogoda** (vejr).',
            promptPl: 'Wybierz formę przymiotnika pasującą do rzeczownika **pogoda**.',
            sentencePl: 'Dzisiaj jest ___ pogoda na spacer po parku.',
            options: ['słoneczna', 'słoneczny', 'słoneczne'],
            correct: 0,
            targetMode: 'fem',
            feedbackDa: 'Rigtigt! **pogoda** (vejr) ender på -a og er hunkøn, så tillægsordet får -a: **słoneczna** (solrigt).',
            feedbackPl: 'Dobrze! Rzeczownik żeński pogoda łączy się z końcówką -a: słoneczna pogoda.'
          },
          {
            promptDa: 'Vælg den form, der passer til **mieszkanie** (lejlighed).',
            promptPl: 'Wybierz formę pasującą do rzeczownika **mieszkanie**.',
            sentencePl: 'Mój brat wynajmuje ___ mieszkanie blisko dworca.',
            options: ['jasny', 'jasna', 'jasne'],
            correct: 2,
            targetMode: 'neut',
            feedbackDa: 'Præcis! **mieszkanie** (lejlighed) ender på -e og er intetkøn, så tillægsordet får -e: **jasne** (lys).',
            feedbackPl: 'Świetnie! Rzeczownik nijaki mieszkanie wymaga końcówki -e: jasne mieszkanie.'
          }
        ],
        bridgeLines: [
          'Du kan nu aflæse kønnet direkte på ordets sidste bogstav.',
          'Næste trin viser, hvordan hele gruppen omkring ordet skifter endelse sammen som en magnet-pakke.'
        ],
        isEnding: false
      },
      {
        num: '1.2',
        id: 'pl_kongruens',
        titleDa: 'Magnet-pakken: alle skifter tøj sammen',
        titlePl: 'Pakiet magnetyczny: wszystko zmienia się razem',
        svgType: 'magnet',
        modes: [
          {
            key: 'nom',
            labelDa: 'Grundform (hvem?)',
            labelPl: 'Mianownik (kto? co?)',
            sentencePl: 'Ten **wielki smok** mieszka w jaskini.',
            whyDa: 'Når ordet er sætningens hovedperson, står pegeord, tillægsord og navneord i grundform: ten wielki smok (denne store drage).',
            whyPl: 'W mianowniku zaimek, przymiotnik i rzeczownik tworzą spójną podstawową formę.'
          },
          {
            key: 'acc',
            labelDa: 'Greb (hvem ser jeg?)',
            labelPl: 'Biernik (kogo widzę?)',
            sentencePl: 'Ludzie boją się i widzą tego **wielkiego smoka**.',
            whyDa: 'Når hele pakken flytter rolle i sætningen, følger alle ord med på én gang: ten wielki smok bliver til tego wielkiego smoka (denne store drage).',
            whyPl: 'Gdy rzeczownik zmienia przypadek, zaimek i przymiotnik natychmiast dopasowują swoje końcówki.'
          },
          {
            key: 'loc',
            labelDa: 'Sted (hvor inde?)',
            labelPl: 'Miejscownik (gdzie?)',
            sentencePl: 'Skarb leży **w ciemnej piwnicy**.',
            whyDa: 'Efter stedordet w (i) skifter hele hunkønspakken sammen: ciemna piwnica (mørk kælder) bliver til w ciemnej piwnicy (i den mørke kælder).',
            whyPl: 'Po przyimku „w” przymiotnik żeński dostaje -ej, a rzeczownik końcówkę miejscownika: w ciemnej piwnicy.'
          }
        ],
        quickTasks: [
          {
            promptDa: 'Fuldfør pakken efter **w** (i) med **nowa praca** (nyt arbejde).',
            promptPl: 'Uzupełnij zdanie po przyimku **w** z wyrażeniem **nowa praca**.',
            sentencePl: 'Od poniedziałku pracuję w ___ pracy.',
            options: ['nowa', 'nowej', 'nową'],
            correct: 1,
            targetMode: 'loc',
            feedbackDa: 'Rigtigt! Efter **w** (i) skifter både tillægsord og navneord sammen: **w nowej pracy** (på det nye arbejde).',
            feedbackPl: 'Dobrze! W miejscowniku przymiotnik żeński ma końcówkę -ej: w nowej pracy.'
          },
          {
            promptDa: 'Sæt hele pakken på plads, når du møder **stary kolega** (gammel kollega).',
            promptPl: 'Dopasuj formę do zdania z **stary kolega**.',
            sentencePl: 'W autobusie spotkałam ___ kolegę ze studiów.',
            options: ['stary', 'starego', 'starym'],
            correct: 1,
            targetMode: 'acc',
            feedbackDa: 'Flot! Fordi **kolega** (kollega) er et levende hankønsord, trækker magnet-pakken tillægsordet med til **starego** (gammel).',
            feedbackPl: 'Świetnie! Z rzeczownikiem męskoosobowym w bierniku przymiotnik ma formę starego.'
          },
          {
            promptDa: 'Fuldfør pakken for "varm kaffe", når den står som sætningens grundled.',
            promptPl: 'Uzupełnij zdanie w formie podstawowej (ciepły + kawa).',
            sentencePl: 'Rano na stole stoi ___ kawa.',
            options: ['ciepła', 'ciepłej', 'ciepłą'],
            correct: 0,
            targetMode: 'nom',
            feedbackDa: 'Præcis! Her står **ciepła kawa** (varm kaffe) som sætningens grundled, så hele pakken beholder grundformen -a.',
            feedbackPl: 'Zgadza się! Podmiot zdania stoi w mianowniku: ciepła kawa.'
          },
          {
            promptDa: 'Fuldfør grundforms-pakken for **świeży chleb** (frisk brød) i bageriet.',
            promptPl: 'Uzupełnij zdanie w mianowniku dla wyrażenia **świeży chleb**.',
            sentencePl: 'Rano w piekarni pachnie ___ chleb.',
            options: ['świeżego', 'świeżym', 'świeży'],
            correct: 2,
            targetMode: 'nom',
            feedbackDa: 'Rigtigt! **świeży chleb** (frisk brød) er sætningens grundled, så både tillægsord og navneord bliver i grundform.',
            feedbackPl: 'Dobrze! W mianowniku cały pakiet pozostaje w formie podstawowej: świeży chleb.'
          },
          {
            promptDa: 'Fuldfør pakken efter **w** (i) med **mała kuchnia** (lille køkken).',
            promptPl: 'Uzupełnij zdanie po przyimku **w** z wyrażeniem **mała kuchnia**.',
            sentencePl: 'Wieczorem pijemy herbatę w ___ kuchni.',
            options: ['małej', 'mała', 'małą'],
            correct: 0,
            targetMode: 'loc',
            feedbackDa: 'Flot! Efter **w** (i) skifter hele hunkønspakken sammen til stedform: **w małej kuchni** (i det lille køkken).',
            feedbackPl: 'Świetnie! Po przyimku „w” przymiotnik żeński przyjmuje -ej: w małej kuchni.'
          }
        ],
        bridgeLines: [
          'Du ser nu navneordet og dets tillægsord som én samlet pakke, der altid bevæger sig i takt.',
          'Næste trin viser, hvordan polsk flertal skelner skarpt mellem grupper med mænd og alt andet.'
        ],
        isEnding: false
      },
      {
        num: '1.3',
        id: 'pl_menneske_flertal',
        titleDa: 'Menneske-flertal eller ting?',
        titlePl: 'Rodzaj męskoosobowy czy niemęskoosobowy?',
        svgType: 'virile',
        modes: [
          {
            key: 'virile',
            labelDa: 'Gruppe med mænd (-li)',
            labelPl: 'Męskoosobowy (-li)',
            sentencePl: 'Trzej **bracia** długo **szli** przez las.',
            whyDa: 'Så snart en flertalsgruppe indeholder mindst én mand (bracia = brødre, koledzy = kolleger, przyjaciele = venner), får datidsverbet endelsen -li (szli = gik).',
            whyPl: 'Jeśli w grupie jest choć jeden mężczyzna, czasownik w czasie przeszłym ma końcówkę -li.'
          },
          {
            key: 'nonvirile',
            labelDa: 'Kvinder, dyr & ting (-ły)',
            labelPl: 'Niemęskoosobowy (-ły)',
            sentencePl: 'Białe **owce** spokojnie **stały** na łące.',
            whyDa: 'Grupper af dyr, ting eller kun kvinder (owce = får, książki = bøger, koleżanki = veninder) får endelsen -ły i datid (stały = stod) og bløde -e på tillægsordet (białe = hvide).',
            whyPl: 'Dla zwierząt, rzeczy i grup samych kobiet używamy końcówki -ły w czasie przeszłym oraz -e w przymiotniku.'
          }
        ],
        quickTasks: [
          {
            promptDa: 'Vælg den rigtige datidsform for **koledzy** (mandlige/blandede kolleger).',
            promptPl: 'Wybierz poprawną formę czasu przeszłego dla **koledzy**.',
            sentencePl: 'Moi koledzy z pracy ___ wczoraj pyszną kawę.',
            options: ['pili', 'piły', 'piło'],
            correct: 0,
            targetMode: 'virile',
            feedbackDa: 'Rigtigt! **koledzy** (kolleger) er menneske-flertal med mænd, så verbet ender på -li: **pili** (drak).',
            feedbackPl: 'Dobrze! Z rzeczownikiem męskoosobowym koledzy łączymy formę pili.'
          },
          {
            promptDa: 'Vælg den rigtige datidsform for **książki** (bøger).',
            promptPl: 'Wybierz poprawną formę dla rzeczownika **książki**.',
            sentencePl: 'Nowe książki ___ na biurku cały tydzień.',
            options: ['leżeli', 'leżały', 'leżał'],
            correct: 1,
            targetMode: 'nonvirile',
            feedbackDa: 'Præcis! **książki** (bøger) er ting, så datidsverbet får -ły: **leżały** (lå).',
            feedbackPl: 'Świetnie! Książki to rzeczy, więc używamy końcówki -ły: leżały.'
          },
          {
            promptDa: 'Vælg den rigtige form for en gruppe veninder: **koleżanki** (kun kvinder).',
            promptPl: 'Wybierz poprawną formę dla grupy kobiet: **koleżanki**.',
            sentencePl: 'Moje koleżanki ___ po pracy do kina.',
            options: ['poszli', 'poszły', 'poszedł'],
            correct: 1,
            targetMode: 'nonvirile',
            feedbackDa: 'Ja! En gruppe med kun kvinder (**koleżanki** = veninder) bruger -ły ligesom ting og dyr: **poszły** (gik).',
            feedbackPl: 'Zgadza się! Grupa samych kobiet ma końcówkę -ły: koleżanki poszły.'
          },
          {
            promptDa: 'Vælg datidsformen for **rodzice** (forældre - en blandet gruppe med en mand).',
            promptPl: 'Wybierz formę czasu przeszłego dla rzeczownika **rodzice**.',
            sentencePl: 'Moi rodzice ___ wczoraj obiad dla całej rodziny.',
            options: ['gotowały', 'gotował', 'gotowali'],
            correct: 2,
            targetMode: 'virile',
            feedbackDa: 'Rigtigt! **rodzice** (forældre) er en gruppe med en mand, så datidsverbet får -li: **gotowali** (lavede mad).',
            feedbackPl: 'Dobrze! Rzeczownik rodzice jest męskoosobowy, więc czasownik ma końcówkę -li: gotowali.'
          },
          {
            promptDa: 'Vælg datidsformen for **pasażerowie** (passagerer på perronen).',
            promptPl: 'Wybierz poprawną formę dla grupy **pasażerowie**.',
            sentencePl: 'Pasażerowie długo ___ na spóźniony pociąg.',
            options: ['czekali', 'czekały', 'czekało'],
            correct: 0,
            targetMode: 'virile',
            feedbackDa: 'Præcis! **pasażerowie** (passagerer) bruger menneske-flertal med -li: **czekali** (ventede).',
            feedbackPl: 'Świetnie! Z rzeczownikiem męskoosobowym pasażerowie łączymy końcówkę -li: czekali.'
          }
        ],
        bridgeLines: [
          'Du kan nu høre forskellen på -li (gruppe med mænd) og -ły (kvinder, dyr og ting).',
          'Næste trin viser, hvordan placeringen af et tillægsord ændrer betydningen.'
        ],
        isEnding: false
      },
      {
        num: '1.4',
        id: 'pl_adj_plads',
        titleDa: 'Vurdering foran eller type bagved?',
        titlePl: 'Ocena z przodu czy kategoria z tyłu?',
        svgType: 'adj_pos',
        modes: [
          {
            key: 'before',
            labelDa: 'Vurdering foran',
            labelPl: 'Cecha przed rzeczownikiem',
            sentencePl: 'To jest **nowoczesny dom** z ogrodem.',
            whyDa: 'Når du beskriver en egenskab, størrelse eller din vurdering (nowoczesny = moderne, drogi = dyr, ładny = pæn), står tillægsordet foran navneordet - ligesom på dansk.',
            whyPl: 'Przymiotniki oceniające i opisujące wygląd stawiamy przed rzeczownikiem.'
          },
          {
            key: 'after',
            labelDa: 'Fast type bagved',
            labelPl: 'Typ za rzeczownikiem',
            sentencePl: 'Obok parku stoi **budynek mieszkalny**.',
            whyDa: 'Når tillægsordet definerer en fast kategori eller type (budynek mieszkalny = beboelsesejendom, język polski = polsk sprog, kawa czarna = sort kaffe), står det bagefter navneordet.',
            whyPl: 'Przymiotniki klasyfikujące (określające rodzaj lub gatunek) stawiamy zazwyczaj po rzeczowniku.'
          }
        ],
        quickTasks: [
          {
            promptDa: 'Du vil sige "polsk sprog" som en fast kategori. Hvilken rækkefølge lyder naturligt på polsk?',
            promptPl: 'Jak brzmi naturalny szyk dla tej stałej kategorii?',
            sentencePl: 'Codziennie uczę się, jak działa ___.',
            options: ['polski język', 'język polski', 'język polska'],
            correct: 1,
            targetMode: 'after',
            feedbackDa: 'Rigtigt! **język polski** (det polske sprog) er en fast kategori, så typen **polski** står bagved.',
            feedbackPl: 'Dobrze! Język polski to stała kategoria, dlatego przymiotnik stoi z tyłu.'
          },
          {
            promptDa: 'Du beskriver en venlig, ny kollega med din egen vurdering. Hvor står tillægsordet?',
            promptPl: 'Opisujesz miłą cechę kolegi. Gdzie postawisz przymiotnik?',
            sentencePl: 'W naszym biurze pracuje bardzo ___.',
            options: ['kolega miły', 'miły kolega', 'miła kolega'],
            correct: 1,
            targetMode: 'before',
            feedbackDa: 'Præcis! **miły** (venlig) er en vurdering, så det står foran: **miły kolega** (venlig kollega).',
            feedbackPl: 'Świetnie! Ocena stoi przed rzeczownikiem: miły kolega.'
          },
          {
            promptDa: 'Du bestiller et fast produkt på en café: mineralvand. Hvilken rækkefølge bruges?',
            promptPl: 'Zamawiasz stały typ napoju w kawiarni. Który szyk jest naturalny?',
            sentencePl: 'Poproszę małą kawę i ___.',
            options: ['mineralną wodę', 'wodę mineralną', 'wodę mineralny'],
            correct: 1,
            targetMode: 'after',
            feedbackDa: 'Ja! **woda mineralna** (mineralvand) er en fast vandtype, så **mineralną** står bagved: **wodę mineralną**.',
            feedbackPl: 'Zgadza się! Rodzaj wody podajemy za rzeczownikiem: wodę mineralną.'
          },
          {
            promptDa: 'Du beskriver en egenskab ved maden efter en regnfuld gåtur: varm suppe (**ciepła** = varm, **zupa** = suppe).',
            promptPl: 'Opisujesz przyjemną cechę jedzenia po deszczu. Który szyk brzmi naturalnie?',
            sentencePl: 'Po spacerze w deszczu najlepiej smakuje ___.',
            options: ['ciepła zupa', 'zupa ciepła', 'ciepły zupa'],
            correct: 0,
            targetMode: 'before',
            feedbackDa: 'Rigtigt! **ciepła** (varm) beskriver en egenskab, så tillægsordet står foran: **ciepła zupa** (varm suppe).',
            feedbackPl: 'Dobrze! Cecha opisująca temperaturę i wrażenie stoi przed rzeczownikiem: ciepła zupa.'
          },
          {
            promptDa: 'Du roser jeres hotelværelse som dejligt stille (**cichy** = stille, **pokój** = værelse).',
            promptPl: 'Chwalisz cechę pokoju w hotelu. Gdzie postawisz przymiotnik?',
            sentencePl: 'W hotelu dostaliśmy bardzo ___.',
            options: ['pokój cichy', 'cicha pokój', 'cichy pokój'],
            correct: 2,
            targetMode: 'before',
            feedbackDa: 'Præcis! **cichy** (stille) er din vurdering af værelset, så det står foran: **cichy pokój** (stille værelse).',
            feedbackPl: 'Świetnie! Przymiotnik oceniający stawiamy z przodu: cichy pokój.'
          }
        ],
        bridgeLines: [
          'Du kan nu mærke forskellen på en personlig vurdering foran og en fast type bagved navneordet.',
          'Sidste trin i første flade viser, hvordan polsk skifter form, når du måler mængder og tæller fra 2–4 til 5 og derover.'
        ],
        isEnding: false
      },
      {
        num: '1.5',
        id: 'pl_maengde_taelling',
        titleDa: 'Mængde, stof & tælling (1 · 2–4 · 5+)',
        titlePl: 'Ilość, substancja i liczenie (1 · 2–4 · 5+)',
        svgType: 'count_mass',
        modes: [
          {
            key: 'mass_gen',
            labelDa: 'Mængdeord + Genitiv',
            labelPl: 'Określenie ilości + dopełniacz',
            sentencePl: 'W butelce jest **dużo wody**, a my mamy **mało czasu** i widzimy **dużo ludzi**.',
            whyDa: 'Efter mængdeord som dużo (meget/mange), mało (lidt/få) og trochę (en smule) skifter både stoffer og flertal til mængdeform (genitiv): dużo wody (meget vand), mało czasu (lidt tid), dużo ludzi (mange mennesker).',
            whyPl: 'Po określeniach ilości, takich jak dużo, mało czy trochę, rzeczownik zawsze przechodzi w dopełniacz: dużo wody, mało czasu, dużo ludzi.'
          },
          {
            key: 'count_2_4',
            labelDa: '2–4 (enkelte ting)',
            labelPl: '2–4 (pojedyncze sztuki)',
            sentencePl: 'Na tarasie siedzą **dwa koty**, a na stole stoją **trzy kawy**.',
            whyDa: 'Når du tæller 2, 3 eller 4, ser polsk stadig tingene én for én i almindeligt flertal: dwa koty (to katte), trzy kawy (tre kaffer).',
            whyPl: 'Przy liczebnikach 2, 3 i 4 widzimy jeszcze pojedyncze sztuki i używamy zwykłego mianownika liczby mnogiej: dwa koty, trzy kawy.'
          },
          {
            key: 'count_5plus',
            labelDa: '5+ (samlet mængde → Genitiv)',
            labelPl: '5+ (cała grupa → dopełniacz)',
            sentencePl: 'Na podwórku biega **pięć kotów**, a kelner niesie **sześć kaw**.',
            whyDa: 'Fra 5 og opefter skifter blikket fra enkelte ting til en samlet mængde - ligesom efter dużo (mange) - så navneordet skifter til flertals-genitiv: pięć kotów (fem katte), sześć kaw (seks kaffer).',
            whyPl: 'Od liczby 5 w górę traktujemy grupę jako całość ilościową i używamy dopełniacza liczby mnogiej: pięć kotów, sześć kaw.'
          }
        ],
        quickTasks: [
          {
            promptDa: 'Det er varmt i dag, og du vil sige "meget vand" (**woda** = vand). Vælg formen efter **dużo**.',
            promptPl: 'Wybierz poprawną formę rzeczownika **woda** po określeniu **dużo**.',
            sentencePl: 'W upalny dzień trzeba pić dużo ___.',
            options: ['woda', 'wodę', 'wody'],
            correct: 2,
            targetMode: 'mass_gen',
            feedbackDa: 'Rigtigt! Efter mængdeordet **dużo** (meget) skifter **woda** (vand) til genitiv: **dużo wody** (meget vand).',
            feedbackPl: 'Dobrze! Po słowie „dużo” rzeczownik stoi w dopełniaczu: dużo wody.'
          },
          {
            promptDa: 'Du bestiller tre kaffer (**kawa** = kaffe) til bordet. Hvordan tæller polsk 2–4 ting?',
            promptPl: 'Zamawiasz 3 sztuki do stolika (**kawa**). Która forma pasuje do liczb 2–4?',
            sentencePl: 'Poproszę ___ do naszego stolika.',
            options: ['trzy kawy', 'trzy kaw', 'trzech kaw'],
            correct: 0,
            targetMode: 'count_2_4',
            feedbackDa: 'Præcis! Ved 2–4 tæller man enkelte ting i almindeligt flertal: **trzy kawy** (tre kaffer).',
            feedbackPl: 'Świetnie! Z liczbami 2–4 używamy zwykłej liczby mnogiej: trzy kawy.'
          },
          {
            promptDa: 'Der bor fem katte (**kot** = kat) i opgangen. Hvordan skifter ordet ved 5 og derover?',
            promptPl: 'Wybierz poprawną formę rzeczownika **kot** po liczebniku **pięć**.',
            sentencePl: 'W naszym bloku na parterze mieszka pięć ___.',
            options: ['koty', 'kotów', 'kota'],
            correct: 1,
            targetMode: 'count_5plus',
            feedbackDa: 'Ja! Fra 5 og op bliver gruppen en samlet mængde i flertals-genitiv: **pięć kotów** (fem katte).',
            feedbackPl: 'Zgadza się! Od pięciu w górę używamy dopełniacza liczby mnogiej: pięć kotów.'
          },
          {
            promptDa: 'Du køber to billetter (**bilet** = billet) til toget i morgen. Vælg formen for 2–4.',
            promptPl: 'Kupujesz 2 sztuki (**bilet**). Która forma pasuje do liczb 2–4?',
            sentencePl: 'Kupię ___ na jutrzejszy pociąg do Gdańska.',
            options: ['dwa biletów', 'dwa bilety', 'dwóch biletów'],
            correct: 1,
            targetMode: 'count_2_4',
            feedbackDa: 'Rigtigt! Ved 2–4 ser polsk stadig enkelte ting i almindeligt flertal: **dwa bilety** (to billetter).',
            feedbackPl: 'Dobrze! Z liczbami 2–4 używamy zwykłego mianownika liczby mnogiej: dwa bilety.'
          },
          {
            promptDa: 'Bussen kører om fem minutter (**minuta** = minut). Hvordan bøjes ordet efter **pięć**?',
            promptPl: 'Wybierz formę rzeczownika **minuta** po liczebniku **pięć**.',
            sentencePl: 'Autobus do centrum odjeżdża za pięć ___.',
            options: ['minuty', 'minutę', 'minut'],
            correct: 2,
            targetMode: 'count_5plus',
            feedbackDa: 'Præcis! Fra 5 og opefter skifter **minuta** (minut) til flertals-genitiv uden endelse: **pięć minut** (fem minutter).',
            feedbackPl: 'Świetnie! Po liczebniku pięć używamy dopełniacza liczby mnogiej: pięć minut.'
          }
        ],
        bridgeLines: [
          'Stærkt gået - du har gennemført hele Flade 1: Ting, køn, liv & mængder.',
          'Nu er du klar til Flade 2, hvor ordene får roller i sætningen gennem greb, mangel, modtager og redskab.'
        ],
        isEnding: true
      }
    ]
  },
  {
    id: 'pl_flade2',
    num: 2,
    titleDa: 'Roller, greb & mangel (kasus)',
    titlePl: 'Role, chwyt i brak (przypadki)',
    subtitleDa: 'Hvem rører ved hvad - og hvad mangler?',
    storyRef: { id: 'bazyliszek', label: 'Bazyliszek · Del 1', step: 'del-1' },
    pathLabels: ['Direkte greb', 'Mangel & nej', 'Modtager', 'Redskab & rolle'],
    stations: [
      {
        num: '2.1',
        id: 'pl_akkusativ',
        titleDa: 'Direkte greb: ting, dyr eller hunkøn?',
        titlePl: 'Bezpośredni chwyt (biernik)',
        svgType: 'acc',
        modes: [
          {
            key: 'inanim',
            labelDa: 'Død ting (uændret)',
            labelPl: 'Rzecz (bez zmian)',
            sentencePl: 'Z okna **widzę** stary **zamek**.',
            whyDa: 'Når du griber om eller ser en livløs hankønsting (zamek = slot, telefon = telefon, bilet = billet), ændrer ordet sig ikke overhovedet.',
            whyPl: 'Rzeczowniki męskie nieżywotne w bierniku pozostają takie same jak w mianowniku.'
          },
          {
            key: 'anim',
            labelDa: 'Levende hankøn (-a)',
            labelPl: 'Żywotny męski (-a)',
            sentencePl: 'Rycerz **widzi** groźnego **smoka**.',
            whyDa: 'Når et hankønsord lever (smok = drage, pies = hund, brat = bror), får det endelsen -a, så man kan høre, at det er målet for handlingen.',
            whyPl: 'Rzeczowniki męskie żywotne (ludzie i zwierzęta) otrzymują w bierniku końcówkę -a.'
          },
          {
            key: 'fem_e',
            labelDa: 'Hunkøn (-ę)',
            labelPl: 'Żeński (-ę)',
            sentencePl: 'Szewczyk prowadzi **białą owcę**.',
            whyDa: 'Hunkønsord på -a skifter til -ę, og tillægsordet skifter fra -a til -ą: biała owca (hvidt får) bliver til białą owcę.',
            whyPl: 'W rodzaju żeńskim końcówka -a zmienia się na -ę w rzeczowniku i na -ą w przymiotniku.'
          }
        ],
        quickTasks: [
          {
            promptDa: 'Du bestiller sort kaffe (**czarna kawa**). Vælg den rigtige form efter **piję** (jeg drikker).',
            promptPl: 'Wybierz poprawną formę po czasowniku **piję** dla wyrażenia **czarna kawa**.',
            sentencePl: 'Każdego ranka piję ___.',
            options: ['czarna kawa', 'czarną kawę', 'czarnej kawy'],
            correct: 1,
            targetMode: 'fem_e',
            feedbackDa: 'Rigtigt! **kawa** (kaffe) er hunkøn og mål for **piję** (drikker), så -a skifter til -ą / -ę: **czarną kawę**.',
            feedbackPl: 'Dobrze! W bierniku rzeczownik żeński ma -ę, a przymiotnik -ą: czarną kawę.'
          },
          {
            promptDa: 'Du møder din hund (**pies**) eller kat (**kot**). Vælg formen for **kot** efter **mam** (jeg har).',
            promptPl: 'Wybierz formę dla rzeczownika **kot** po czasowniku **mam**.',
            sentencePl: 'W domu mam małego ___.',
            options: ['kot', 'kota', 'kotem'],
            correct: 1,
            targetMode: 'anim',
            feedbackDa: 'Præcis! **kot** (kat) er et levende hankønsord, så det får -a efter **mam** (har): **kota**.',
            feedbackPl: 'Świetnie! Kot to rzeczownik męski żywotny, więc w bierniku przyjmuje -a: kota.'
          },
          {
            promptDa: 'Du køber en busbillet (**bilet**). Vælg formen efter **kupuję** (jeg køber).',
            promptPl: 'Wybierz formę dla rzeczownika **bilet** po czasowniku **kupuję**.',
            sentencePl: 'Na dworcu kupuję ___ na pociąg.',
            options: ['bilet', 'bileta', 'biletę'],
            correct: 0,
            targetMode: 'inanim',
            feedbackDa: 'Ja! **bilet** (billet) er en livløs hankønsting, så den forbliver helt uændret: **bilet**.',
            feedbackPl: 'Zgadza się! Bilet to rzecz nieżywotna, więc forma w bierniku nie zmienia się.'
          },
          {
            promptDa: 'Du har altid din telefon (**telefon** = telefon) i lommen. Vælg formen efter **noszę** (jeg bærer).',
            promptPl: 'Wybierz formę rzeczownika **telefon** po czasowniku **noszę**.',
            sentencePl: 'Zawsze noszę w kieszeni swój ___.',
            options: ['telefona', 'telefonem', 'telefon'],
            correct: 2,
            targetMode: 'inanim',
            feedbackDa: 'Rigtigt! **telefon** (telefon) er en livløs hankønsting, så formen ændrer sig ikke i direkte greb: **telefon**.',
            feedbackPl: 'Dobrze! Telefon to rzeczownik nieżywotny, dlatego w bierniku ma tę samą formę.'
          },
          {
            promptDa: 'Du spiser en varm suppe (**zupa** = suppe) til frokost. Vælg hunkønsformen efter **jem** (jeg spiser).',
            promptPl: 'Wybierz formę rzeczownika żeńskiego **zupa** po czasowniku **jem**.',
            sentencePl: 'Na obiad jem gorącą ___.',
            options: ['zupę', 'zupa', 'zupy'],
            correct: 0,
            targetMode: 'fem_e',
            feedbackDa: 'Præcis! **zupa** (suppe) er hunkøn i direkte greb efter **jem** (spiser), så -a skifter til -ę: **zupę**.',
            feedbackPl: 'Świetnie! Rzeczownik żeński w bierniku zmienia -a na -ę: gorącą zupę.'
          }
        ],
        bridgeLines: [
          'Du kan nu mærke forskellen på døde ting, levende væsener og hunkøn i direkte greb.',
          'Næste trin viser, hvad der sker i det øjeblik du sætter ordet "nie" (ikke) foran.'
        ],
        isEnding: false
      },
      {
        num: '2.2',
        id: 'pl_genitiv_nie',
        titleDa: 'Mangel & nej: når noget forsvinder',
        titlePl: 'Brak i przeczenie (dopełniacz)',
        svgType: 'gen_neg',
        modes: [
          {
            key: 'has',
            labelDa: 'Har / findes',
            labelPl: 'Mam / jest',
            sentencePl: 'Dzisiaj **mam czas** i **piję kawę**.',
            whyDa: 'Når noget er til stede, bruger du almindeligt direkte greb (akkusativ): mam czas (jeg har tid), piję kawę (jeg drikker kaffe).',
            whyPl: 'W zdaniu twierdzącym używamy biernika: mam czas, piję kawę.'
          },
          {
            key: 'missing',
            labelDa: 'Ikke / mangler',
            labelPl: 'Nie mam / nie ma',
            sentencePl: 'Dzisiaj **nie mam czasu** i **nie zaznamy spokoju**.',
            whyDa: 'Så snart ordet nie (ikke) kommer på, åbner der sig et "hul" i virkeligheden (genitiv): czas bliver til czasu (tid), spokój bliver til spokoju (ro), og kawa bliver til kawy (kaffe).',
            whyPl: 'Po przeczeniu „nie” biernik zawsze zmienia się w dopełniacz: nie mam czasu, nie piję kawy.'
          }
        ],
        quickTasks: [
          {
            promptDa: 'Du har ikke tid i dag (**czas** = tid). Vælg formen efter **nie mam**.',
            promptPl: 'Wybierz poprawną formę rzeczownika **czas** po **nie mam**.',
            sentencePl: 'Przepraszam, ale dzisiaj nie mam ___ na spotkanie.',
            options: ['czas', 'czasu', 'czasem'],
            correct: 1,
            targetMode: 'missing',
            feedbackDa: 'Rigtigt! Efter **nie mam** (jeg har ikke) skifter **czas** (tid) til mangel-formen **czasu**.',
            feedbackPl: 'Dobrze! Po przeczeniu używamy dopełniacza: nie mam czasu.'
          },
          {
            promptDa: 'Du drikker ikke kaffe om aftenen (**kawa** = kaffe). Vælg den rigtige form.',
            promptPl: 'Wybierz formę rzeczownika **kawa** po przeczeniu **nie piję**.',
            sentencePl: 'Wieczorem nigdy nie piję ___.',
            options: ['kawa', 'kawę', 'kawy'],
            correct: 2,
            targetMode: 'missing',
            feedbackDa: 'Flot! Uden "nie" hedder det piję kawę, men med **nie** skifter hunkøn til -y: **nie piję kawy** (drikker ikke kaffe).',
            feedbackPl: 'Świetnie! W przeczeniu żeńskie -ę zmienia się w -y: nie piję kawy.'
          },
          {
            promptDa: 'Her HAR du din bog med (**książka** = bog). Vælg formen uden nægtelse.',
            promptPl: 'Wybierz formę w zdaniu twierdzącym z **książka**.',
            sentencePl: 'W plecaku mam ciekawą ___.',
            options: ['książkę', 'książki', 'książka'],
            correct: 0,
            targetMode: 'has',
            feedbackDa: 'Præcis! Der er intet "nie" i sætningen, så du bruger direkte greb: **książkę** (bog).',
            feedbackPl: 'Zgadza się! W zdaniu twierdzącym używamy biernika: mam ciekawą książkę.'
          },
          {
            promptDa: 'Efter aftensmaden drikker du grøn te (**herbata** = te) - uden nægtelse.',
            promptPl: 'Wybierz formę rzeczownika **herbata** w zdaniu twierdzącym.',
            sentencePl: 'Po kolacji zawsze piję zieloną ___.',
            options: ['herbaty', 'herbatę', 'herbata'],
            correct: 1,
            targetMode: 'has',
            feedbackDa: 'Rigtigt! Uden **nie** bruger du almindeligt direkte greb: **zieloną herbatę** (grøn te).',
            feedbackPl: 'Dobrze! Bez przeczenia używamy biernika: piję zieloną herbatę.'
          },
          {
            promptDa: 'Der er ikke mere sukker i køkkenet (**cukier** = sukker). Vælg mangel-formen efter **nie ma**.',
            promptPl: 'Wybierz poprawną formę rzeczownika **cukier** po wyrażeniu **nie ma**.',
            sentencePl: 'W kuchni niestety nie ma już ___.',
            options: ['cukru', 'cukier', 'cukrem'],
            correct: 0,
            targetMode: 'missing',
            feedbackDa: 'Flot! Efter **nie ma** (der er ikke) skifter **cukier** (sukker) til mangel-formen **cukru**.',
            feedbackPl: 'Świetnie! Wyrażenie „nie ma” zawsze łączy się z dopełniaczem: nie ma cukru.'
          }
        ],
        bridgeLines: [
          'Du kan nu mærke skiftet fra "at have" til "ikke at have" efter ordet nie.',
          'Næste trin retter pilen mod den person, der modtager en gave, hjælp eller tak.'
        ],
        isEnding: false
      },
      {
        num: '2.3',
        id: 'pl_dativ',
        titleDa: 'Modtager: hvem giver eller hjælper du?',
        titlePl: 'Odbiorca: komu dajesz lub pomagasz? (celownik)',
        svgType: 'dative',
        modes: [
          {
            key: 'masc_owi',
            labelDa: 'Hankøn (-owi / -emu)',
            labelPl: 'Męski (-owi / -emu)',
            sentencePl: 'Król **dał** nagrodę **odważnemu szewczykowi**.',
            whyDa: 'Når en mand eller dreng er modtager (giver til, hjælper, takker), får tillægsordet -emu og navneordet -owi: odważnemu szewczykowi (den modige skomagerdreng).',
            whyPl: 'W celowniku przymiotnik męski dostaje końcówkę -emu, a rzeczownik najczęściej -owi.'
          },
          {
            key: 'fem_e',
            labelDa: 'Hunkøn (-ej / -e eller -i)',
            labelPl: 'Żeński (-ej / -e lub -i)',
            sentencePl: 'Brat **pomógł** **młodej siostrze**.',
            whyDa: 'Når en kvinde er modtager, får tillægsordet -ej og navneordet en blød endelse (-e eller -i): młodej siostrze (den unge søster), dobrej koleżance (en god veninde).',
            whyPl: 'W rodzaju żeńskim przymiotnik w celowniku ma końcówkę -ej, a rzeczownik najczęściej -e lub -i.'
          }
        ],
        quickTasks: [
          {
            promptDa: 'Du hjælper din bror (**brat** = bror). Vælg modtager-formen efter **pomagam**.',
            promptPl: 'Wybierz formę odbiorcy dla **brat** po czasowniku **pomagam**.',
            sentencePl: 'W weekend pomagam ___ w przeprowadzce.',
            options: ['brat', 'brata', 'bratu'],
            correct: 2,
            targetMode: 'masc_owi',
            feedbackDa: 'Rigtigt! Efter **pomagam** (jeg hjælper) står modtageren i dativ: **bratu** (bror - et kort ord der får -u i stedet for -owi).',
            feedbackPl: 'Dobrze! Czasownik pomagać wymaga celownika: pomagam bratu.'
          },
          {
            promptDa: 'Du takker din chef (**dyrektor** = direktør/chef). Vælg modtager-formen.',
            promptPl: 'Wybierz formę odbiorcy dla **dyrektor** po **dziękuję**.',
            sentencePl: 'Bardzo dziękuję ___ za szybką odpowiedź.',
            options: ['dyrektorowi', 'dyrektora', 'dyrektorem'],
            correct: 0,
            targetMode: 'masc_owi',
            feedbackDa: 'Præcis! Efter **dziękuję** (jeg takker) får hankønsordet -owi: **dyrektorowi** (chefen).',
            feedbackPl: 'Świetnie! Po czasowniku dziękować stawiamy celownik z końcówką -owi: dyrektorowi.'
          },
          {
            promptDa: 'Du giver blomster til din mor (**mama** = mor). Vælg den rigtige form.',
            promptPl: 'Wybierz formę odbiorcy dla **mama** po czasowniku **daję**.',
            sentencePl: 'Na urodziny daję ___ bukiet kwiatów.',
            options: ['mamę', 'mamie', 'mamy'],
            correct: 1,
            targetMode: 'fem_e',
            feedbackDa: 'Ja! **mama** (mor) som modtager efter **daję** (jeg giver) bliver til **mamie**.',
            feedbackPl: 'Zgadza się! W celowniku rzeczownik mama przyjmuje formę mamie.'
          },
          {
            promptDa: 'Efter arbejde sender du en besked til en god veninde (**koleżanka** = veninde). Vælg modtager-formen.',
            promptPl: 'Wybierz formę odbiorcy dla **koleżanka** po czasowniku **wysyłam**.',
            sentencePl: 'Po pracy wysyłam wiadomość dobrej ___.',
            options: ['koleżankę', 'koleżanki', 'koleżance'],
            correct: 2,
            targetMode: 'fem_e',
            feedbackDa: 'Rigtigt! Som modtager efter **wysyłam** (jeg sender) skifter **koleżanka** (veninde) til **koleżance**.',
            feedbackPl: 'Dobrze! W celowniku rzeczownik koleżanka ma formę koleżance.'
          },
          {
            promptDa: 'Du låner ofte bøger ud til din søster (**siostra** = søster). Vælg modtager-formen.',
            promptPl: 'Wybierz formę odbiorcy dla **siostra** po czasowniku **pożyczam**.',
            sentencePl: 'Często pożyczam książki mojej ___.',
            options: ['siostrze', 'siostrę', 'siostry'],
            correct: 0,
            targetMode: 'fem_e',
            feedbackDa: 'Præcis! Efter **pożyczam** (jeg låner ud) står modtageren i dativ: **mojej siostrze** (min søster).',
            feedbackPl: 'Świetnie! Po czasowniku pożyczać odbiorca stoi w celowniku: mojej siostrze.'
          }
        ],
        bridgeLines: [
          'Du kan nu sende en handling direkte hen til en modtager efter verber som give, hjælpe og takke.',
          'Sidste trin i Flade 2 viser, hvordan du udtrykker redskaber og roller i livet.'
        ],
        isEnding: false
      },
      {
        num: '2.4',
        id: 'pl_instrumentalis',
        titleDa: 'Redskab & rolle: med hvad - og som hvem?',
        titlePl: 'Narzędzie i rola (narzędnik)',
        svgType: 'instr',
        modes: [
          {
            key: 'tool',
            labelDa: 'Redskab / transport',
            labelPl: 'Narzędzie / transport',
            sentencePl: 'Piszę **długopisem**, a rycerz walczy **mieczem**.',
            whyDa: 'Når du gør noget MED et redskab eller rejser med et transportmiddel, sætter polsk endelsen -em (hankøn/intetkøn) eller -ą (hunkøn) direkte på ordet - helt uden et ekstra "med": długopisem (med kuglepen), autobusem (med bus).',
            whyPl: 'Narzędnik wyraża narzędzie lub środek transportu bez przyimka „z”: piszę długopisem, jadę autobusem.'
          },
          {
            key: 'role',
            labelDa: 'Rolle / job / forvandling',
            labelPl: 'Zawód / rola / zmiana',
            sentencePl: 'Ona została **architektką**, a jaskinia stała się **miejscem** legendy.',
            whyDa: 'Efter być (at være), zostać (at blive) og stać się (at blive til) står dit job, din rolle eller din nye identitet i instrumentalis: architektką (arkitekt), miejscem (et sted).',
            whyPl: 'Po czasownikach być, zostać i stać się zawód lub rola stoją w narzędniku.'
          }
        ],
        quickTasks: [
          {
            promptDa: 'Du tager bussen (**autobus** = bus) på arbejde. Vælg redskabs-formen.',
            promptPl: 'Wybierz poprawną formę środka transportu: **autobus**.',
            sentencePl: 'Codziennie rano jadę do pracy ___.',
            options: ['autobus', 'autobusem', 'autobusu'],
            correct: 1,
            targetMode: 'tool',
            feedbackDa: 'Rigtigt! Transportmidler står i instrumentalis uden "z": **autobusem** (med bus).',
            feedbackPl: 'Dobrze! Środek transportu wyrażamy narzędnikiem: jadę autobusem.'
          },
          {
            promptDa: 'Din ven er lærer (**nauczyciel** = lærer). Vælg rolle-formen efter **jest**.',
            promptPl: 'Wybierz formę zawodu **nauczyciel** po czasowniku **jest**.',
            sentencePl: 'Mój znajomy jest ___ w szkole podstawowej.',
            options: ['nauczyciel', 'nauczyciela', 'nauczycielem'],
            correct: 2,
            targetMode: 'role',
            feedbackDa: 'Flot! Efter **jest** (er) får job og roller endelsen -em i hankøn: **nauczycielem** (lærer).',
            feedbackPl: 'Świetnie! Po czasowniku być zawód stoi w narzędniku: jest nauczycielem.'
          },
          {
            promptDa: 'Du spiser suppe med en ske (**łyżka** = ske). Vælg den rigtige hunkønsform.',
            promptPl: 'Wybierz formę narzędzia dla rzeczownika żeńskiego **łyżka**.',
            sentencePl: 'Gorącą zupę jem zawsze ___.',
            options: ['łyżką', 'łyżkę', 'łyżki'],
            correct: 0,
            targetMode: 'tool',
            feedbackDa: 'Præcis! Hunkønsord får -ą som redskab: **łyżką** (med en ske).',
            feedbackPl: 'Zgadza się! Rzeczowniki żeńskie w narzędniku mają końcówkę -ą: łyżką.'
          },
          {
            promptDa: 'Din storesøster blev læge (**lekarka** = kvindelig læge) på hospitalet. Vælg rolle-formen efter **została**.',
            promptPl: 'Wybierz formę zawodu **lekarka** po czasowniku **została**.',
            sentencePl: 'Moja starsza siostra została ___ w szpitalu.',
            options: ['lekarką', 'lekarkę', 'lekarka'],
            correct: 0,
            targetMode: 'role',
            feedbackDa: 'Rigtigt! Efter **została** (blev) får hunkøns-jobbet endelsen -ą: **lekarką** (læge).',
            feedbackPl: 'Dobrze! Po czasowniku zostać zawód żeński ma końcówkę -ą: została lekarką.'
          },
          {
            promptDa: 'Din nabo er kok (**kucharz** = kok) på en lille restaurant. Vælg rolle-formen efter **jest**.',
            promptPl: 'Wybierz formę zawodu **kucharz** po czasowniku **jest**.',
            sentencePl: 'Mój sąsiad jest świetnym ___ w małej restauracji.',
            options: ['kucharza', 'kucharzem', 'kucharz'],
            correct: 1,
            targetMode: 'role',
            feedbackDa: 'Flot! Efter **jest** (er) står erhvervet i instrumentalis med -em: **kucharzem** (kok).',
            feedbackPl: 'Świetnie! Po czasowniku być zawód męski przyjmuje końcówkę -em: jest świetnym kucharzem.'
          }
        ],
        bridgeLines: [
          'Flot klaret - du har nu styr på alle fire centrale roller i Flade 2.',
          'I Flade 3 skifter fokus fra tingene til tiden: ser du handlingen som en løbende film eller et færdigt foto?'
        ],
        isEnding: true
      }
    ]
  },
  {
    id: 'pl_flade3',
    num: 3,
    titleDa: 'Proces, resultat & bevægelse (aspekt)',
    titlePl: 'Proces, rezultat i ruch (aspekt)',
    subtitleDa: 'Er det i gang, er det færdigt - eller på vej?',
    storyRef: { id: 'lech_czech_rus', label: 'Lech, Czech i Rus · Del 2', step: 'del-2' },
    pathLabels: ['Datid: film/foto', 'Baggrund + indbrud', 'Fremtid', 'Bevægelse i 2 spor', 'Skjult subjekt', '3× się', 'Passiv'],
    stations: [
      {
        num: '3.1',
        id: 'pl_aspekt_datid',
        titleDa: 'Datid: løbende film eller færdigt foto?',
        titlePl: 'Czas przeszły: film w toku czy gotowy wynik?',
        svgType: 'aspect_past',
        modes: [
          {
            key: 'ndk',
            labelDa: 'Film i gang (NDK)',
            labelPl: 'Proces (niedokonany)',
            sentencePl: 'Smok **pił i pił** wodę, a Marek długo **czytał** książkę.',
            whyDa: 'Det uafsluttede verbum (NDK) viser handlingen indefra som en film, der ruller: pił (drak og drak), czytał (sad og læste). Vi ved ikke, om han blev færdig.',
            whyPl: 'Czasownik niedokonany pokazuje sam proces lub powtarzanie czynności bez skupienia na końcu.'
          },
          {
            key: 'dk',
            labelDa: 'Færdigt foto (DK)',
            labelPl: 'Rezultat (dokonany)',
            sentencePl: 'Smok **wypił** całą rzekę, a Marek **przeczytał** książkę do końca.',
            whyDa: 'Det afsluttede verbum (DK) - ofte med et forstavelse som wy- eller prze- - klikker som et færdigt foto: wypił (drak ud), przeczytał (læste færdig). Resultatet er nået.',
            whyPl: 'Czasownik dokonany podkreśla zamknięty rezultat: wypił wszystko, przeczytał do końca.'
          }
        ],
        quickTasks: [
          {
            promptDa: 'Du sad og læste i to timer i går - fokus er på selve tiden og processen.',
            promptPl: 'Skupiasz się na samym procesie czytania przez dwie godziny.',
            sentencePl: 'Wczoraj wieczorem przez dwie godziny ___ książkę.',
            options: ['czytałem', 'przeczytałem', 'przeczytam'],
            correct: 0,
            targetMode: 'ndk',
            feedbackDa: 'Rigtigt! "przez dwie godziny" (i to timer) peger på processen, så du vælger filmen: **czytałem** (sad og læste).',
            feedbackPl: 'Dobrze! Określenie „przez dwie godziny” łączy się z procesem: czytałem.'
          },
          {
            promptDa: 'Du drak hele koppen tom på ét minut - fokus er på det færdige resultat.',
            promptPl: 'Kawa zniknęła z kubka - liczy się gotowy rezultat.',
            sentencePl: 'Rano szybko ___ całą kawę i wyszedłem z domu.',
            options: ['piłem', 'wypiłem', 'piję'],
            correct: 1,
            targetMode: 'dk',
            feedbackDa: 'Præcis! **całą kawę** (hele kaffen) er et afsluttet resultat, så du vælger **wypiłem** (drak ud).',
            feedbackPl: 'Świetnie! Zamknięty rezultat wymaga czasownika dokonanego: wypiłem całą kawę.'
          },
          {
            promptDa: 'Din ven skrev hele e-mailen færdig og sendte den. Vælg resultat-formen.',
            promptPl: 'E-mail jest gotowy i wysłany. Wybierz formę dokonaną.',
            sentencePl: 'Kolega ___ długi e-mail i od razu go wysłał.',
            options: ['pisał', 'napisał', 'pisze'],
            correct: 1,
            targetMode: 'dk',
            feedbackDa: 'Ja! **napisał** (skrev færdig) viser, at e-mailen blev helt klar til at blive sendt.',
            feedbackPl: 'Zgadza się! Napisał oznacza, że wiadomość została ukończona.'
          },
          {
            promptDa: 'I lørdags brugte du to timer på at lave suppe - fokus er på selve madlavningen og tiden.',
            promptPl: 'Skupiasz się na samym gotowaniu przez dwie godziny, a nie na końcu.',
            sentencePl: 'W sobotę przez dwie godziny ___ zupę na obiad.',
            options: ['ugotowałam', 'ugotuję', 'gotowałam'],
            correct: 2,
            targetMode: 'ndk',
            feedbackDa: 'Rigtigt! **przez dwie godziny** (i to timer) peger på processen, så du vælger det åbne verbum **gotowałam** (stod og kogte/lavede).',
            feedbackPl: 'Dobrze! Wyrażenie „przez dwie godziny” wskazuje na proces, więc wybieramy gotowałam.'
          },
          {
            promptDa: 'På caféen sad I og snakkede længe med vennerne om ferien. Fokus er på varigheden.',
            promptPl: 'Rozmowa w kawiarni trwała długo - liczy się sam proces.',
            sentencePl: 'W kawiarni długo ___ z przyjaciółmi o wakacjach.',
            options: ['rozmawialiśmy', 'porozmawialiśmy', 'porozmawiamy'],
            correct: 0,
            targetMode: 'ndk',
            feedbackDa: 'Præcis! **długo** (længe) hører sammen med den rullende film: **rozmawialiśmy** (sad og snakkede).',
            feedbackPl: 'Świetnie! Słowo „długo” łączy się z aspektem niedokonanym: rozmawialiśmy.'
          }
        ],
        bridgeLines: [
          'Du kan nu mærke forskellen på en åben film (NDK) og et afsluttet resultat (DK) i datid.',
          'Næste trin kombinerer de to i samme sætning: en rolig baggrund, der brydes af et skarpt øjeblik.'
        ],
        isEnding: false
      },
      {
        num: '3.2',
        id: 'pl_baggrund_indbrud',
        titleDa: 'Baggrund + indbrud i samme sætning',
        titlePl: 'Tło i nagłe wydarzenie w jednym zdaniu',
        svgType: 'bg_event',
        modes: [
          {
            key: 'bg',
            labelDa: 'Rolig baggrund (NDK)',
            labelPl: 'Tło w toku (NDK)',
            sentencePl: 'Gdy deszcz powoli **ustawał**, szła przez park.',
            whyDa: 'Den lange baggrundshandling - det der stod på, mens noget andet skete - bruger altid det åbne verbum (NDK): ustawał (var ved at stilne af), szła (gik).',
            whyPl: 'Czynność stanowiąca tło (trwająca w danym momencie) zawsze ma aspekt niedokonany.'
          },
          {
            key: 'event',
            labelDa: 'Skarpt indbrud (DK)',
            labelPl: 'Punkt zwrotny (DK)',
            sentencePl: 'Gdy deszcz ustawał, wreszcie **dotarła** do domu.',
            whyDa: 'Det pludselige vendepunkt eller øjeblik, der bryder ind i baggrunden, bruger det lukkede verbum (DK): dotarła (nåede frem), zadzwonił (ringede).',
            whyPl: 'Nagłe zdarzenie lub punkt zwrotny przerywający tło ma aspekt dokonany.'
          }
        ],
        quickTasks: [
          {
            promptDa: 'Baggrunden kører: du lavede aftensmad, da telefonen pludselig ringede. Vælg det pludselige indbrud.',
            promptPl: 'Robiłeś kolację (tło), gdy nagle nastąpiło przerwanie. Wybierz punkt zwrotny.',
            sentencePl: 'Kiedy gotowałem obiad, nagle ___ telefon.',
            options: ['dzwonił', 'zadzwonił', 'dzwoni'],
            correct: 1,
            targetMode: 'event',
            feedbackDa: 'Rigtigt! **nagle** (pludselig) markerer det skarpe indbrud i din baggrund: **zadzwonił** (ringede).',
            feedbackPl: 'Dobrze! Słowo „nagle” wskazuje na dokonany punkt zwrotny: zadzwonił.'
          },
          {
            promptDa: 'Vælg baggrundshandlingen, der var i gang, da du så din ven på gaden.',
            promptPl: 'Wybierz czynność w tle, która trwała, gdy zobaczyłeś znajomego.',
            sentencePl: 'Kiedy ___ na autobus, zobaczyłem starego znajomego.',
            options: ['czekałem', 'poczekałem', 'zaczekałem'],
            correct: 0,
            targetMode: 'bg',
            feedbackDa: 'Præcis! At vente på bussen var den løbende baggrund: **czekałem** (stod og ventede).',
            feedbackPl: 'Świetnie! Czekanie na autobus to trwające tło, więc używamy formy niedokonanej: czekałem.'
          },
          {
            promptDa: 'Du gik hjem gennem byen, da det pludselig begyndte at regne. Vælg indbruddet.',
            promptPl: 'Szedłeś do domu, gdy nagle zaczęło padać. Wybierz formę nagłej zmiany.',
            sentencePl: 'Gdy wracałem z pracy, ___ mocno padać.',
            options: ['zaczynało', 'zaczęło', 'zaczyna'],
            correct: 1,
            targetMode: 'event',
            feedbackDa: 'Flot! **wracałem** (var på vej hjem) er baggrunden, og **zaczęło** (begyndte) er det skarpe omslag.',
            feedbackPl: 'Zgadza się! Nagły początek deszczu wymaga czasownika dokonanego: zaczęło.'
          },
          {
            promptDa: 'Du sad i toget på vej på arbejde, da strømmen pludselig gik. Vælg baggrundshandlingen.',
            promptPl: 'Byłeś w drodze pociągiem (tło), gdy nagle zgasło światło. Wybierz formę dla tła.',
            sentencePl: 'Gdy ___ pociągiem do pracy, nagle wysiadł prąd.',
            options: ['pojechałem', 'dojechałem', 'jechałem'],
            correct: 2,
            targetMode: 'bg',
            feedbackDa: 'Rigtigt! Selve togturen var i gang som baggrund, så du vælger det åbne verbum **jechałem** (kørte/var på vej).',
            feedbackPl: 'Dobrze! Trwająca podróż pociągiem to tło, dlatego używamy formy niedokonanej: jechałem.'
          },
          {
            promptDa: 'Du sad roligt og drak te i køkkenet, da nogen bankede på døren. Vælg baggrunden.',
            promptPl: 'Spokojnie piłaś herbatę (tło), gdy ktoś zapukał. Wybierz czynność w tle.',
            sentencePl: 'Kiedy spokojnie ___ herbatę w kuchni, ktoś zapukał do drzwi.',
            options: ['piłam', 'wypiłam', 'wypiję'],
            correct: 0,
            targetMode: 'bg',
            feedbackDa: 'Præcis! **spokojnie** (roligt) viser den løbende baggrund før banket på døren: **piłam** (sad og drak).',
            feedbackPl: 'Świetnie! Czynność w tle przed zapukaniem wyrażamy aspektem niedokonanym: piłam.'
          }
        ],
        bridgeLines: [
          'Du kan nu flette baggrund (NDK) og vendepunkt (DK) sammen i naturlige fortællinger.',
          'Næste trin tager samme kontrast med ind i fremtiden.'
        ],
        isEnding: false
      },
      {
        num: '3.3',
        id: 'pl_aspekt_fremtid',
        titleDa: 'Fremtid: planlagt proces eller færdigt mål?',
        titlePl: 'Przyszłość: proces czy gotowy cel?',
        svgType: 'aspect_fut',
        modes: [
          {
            key: 'ndk_fut',
            labelDa: 'Proces i fremtid (będzie + …)',
            labelPl: 'Proces (będzie + …)',
            sentencePl: 'Jutro rano Marek **będzie pisał** długi raport.',
            whyDa: 'Når du taler om, hvad du vil sidde og lave i et stykke tid i morgen, bruger du hjælpeordet będzie (vil være) + det åbne verbum: będzie pisał (vil sidde og skrive).',
            whyPl: 'Przyszłość niedokonaną tworzymy za pomocą „będzie” + czasownik niedokonany, gdy liczy się sam czas trwania.'
          },
          {
            key: 'dk_fut',
            labelDa: 'Færdigt mål (ét ord)',
            labelPl: 'Gotowy cel (jedno słowo)',
            sentencePl: 'Do piątku Marek **napisze** cały raport.',
            whyDa: 'Når du lover et færdigt resultat, bruger du IKKE "będzie" - selve det lukkede verbum i nutidsform peger direkte ind i fremtiden: napisze (får skrevet færdig).',
            whyPl: 'Czasownik dokonany w formie osobowej sam wyraża przyszłość z rezultatem: napisze.'
          }
        ],
        quickTasks: [
          {
            promptDa: 'Du lover din chef, at e-mailen er helt færdig inden frokost. Vælg den enkle mål-form.',
            promptPl: 'Obiecujesz gotowy efekt przed obiadem. Wybierz formę z rezultatem.',
            sentencePl: 'Spokojnie, do południa ___ ten ważny e-mail.',
            options: ['będę pisał', 'napiszę', 'będę napisał'],
            correct: 1,
            targetMode: 'dk_fut',
            feedbackDa: 'Rigtigt! **napiszę** (skriver færdig) i ét ord lover et færdigt resultat - brug aldrig "będę" sammen med et lukket verbum.',
            feedbackPl: 'Dobrze! Czasownik dokonany napiszę sam wyraża przyszłość i gotowy cel.'
          },
          {
            promptDa: 'I morgen bruger du hele eftermiddagen på at læse. Fokus er på selve aktiviteten.',
            promptPl: 'Jutro po południu skupiasz się na samej czynności czytania.',
            sentencePl: 'Jutro po pracy ___ książkę na balkonie.',
            options: ['przeczytam', 'będę czytać', 'będę przeczytać'],
            correct: 1,
            targetMode: 'ndk_fut',
            feedbackDa: 'Præcis! **będę czytać** (vil sidde og læse) viser den åbne aktivitet uden krav om at nå sidste side.',
            feedbackPl: 'Świetnie! Do opisu samej czynności w przyszłości używamy formy będę czytać.'
          },
          {
            promptDa: 'Du køber kaffe på vejen hjem, så I har den i aften. Vælg resultat-formen.',
            promptPl: 'Obiecujesz konkretny zakup w drodze do domu. Wybierz formę dokonaną.',
            sentencePl: 'Po drodze do domu ___ świeżą kawę.',
            options: ['kupię', 'będę kupować', 'będę kupił'],
            correct: 0,
            targetMode: 'dk_fut',
            feedbackDa: 'Ja! **kupię** (køber / får købt) er et konkret, afsluttet mål i fremtiden.',
            feedbackPl: 'Zgadza się! Konkretny, zamknięty plan w przyszłości wyrażamy jednym słowem: kupię.'
          },
          {
            promptDa: 'På søndag eftermiddag skal I hygge jer med at lave mad sammen med børnene - fokus er på selve aktiviteten.',
            promptPl: 'W niedzielę skupiacie się na wspólnym czasie w kuchni, nie na jednym gotowym wyniku.',
            sentencePl: 'W niedzielę po południu ___ razem z dziećmi w kuchni.',
            options: ['ugotujemy', 'będziemy ugotować', 'będziemy gotować'],
            correct: 2,
            targetMode: 'ndk_fut',
            feedbackDa: 'Rigtigt! **będziemy gotować** (vi skal stå og lave mad) beskriver selve den fælles proces i fremtiden.',
            feedbackPl: 'Dobrze! Wspólny proces w przyszłości wyrażamy przez będziemy + bezokolicznik niedokonany: będziemy gotować.'
          },
          {
            promptDa: 'Hele lørdagen vil du blot slappe af derhjemme og høre musik. Vælg proces-formen i fremtid.',
            promptPl: 'Całą sobotę poświęcasz na sam proces odpoczynku. Wybierz właściwą formę.',
            sentencePl: 'Całą sobotę ___ w domu i słuchać muzyki.',
            options: ['będę odpoczywać', 'odpocznę', 'będę odpocząć'],
            correct: 0,
            targetMode: 'ndk_fut',
            feedbackDa: 'Præcis! **Całą sobotę** (hele lørdagen) peger på varigheden, så du bruger **będę odpoczywać** (vil slappe af).',
            feedbackPl: 'Świetnie! Określenie „całą sobotę” wymaga przyszłości niedokonanej: będę odpoczywać.'
          }
        ],
        bridgeLines: [
          'Du undgår nu den klassiske fælde med "będzie" + lukket verbum og kan skelne mellem proces og løfte.',
          'Næste trin viser polsk bevægelse i to spor: på vej lige nu eller frem og tilbage som vane.'
        ],
        isEnding: false
      },
      {
        num: '3.4',
        id: 'pl_bevaegelse_2spor',
        titleDa: 'Bevægelse i 2 spor: lige nu eller vane?',
        titlePl: 'Ruch dwutorowy: teraz w jedną stronę czy zwykle?',
        svgType: 'motion_2way',
        modes: [
          {
            key: 'oneway',
            labelDa: 'Én retning lige nu',
            labelPl: 'Jednorazowo w jedną stronę',
            sentencePl: 'Teraz Anna **idzie** do parku, a Piotr **jedzie** pociągiem.',
            whyDa: 'Når du ser nogen på vej mod et bestemt mål lige nu i én retning, bruger polsk enkeltsporet: idzie (går lige nu), jedzie (kører lige nu).',
            whyPl: 'Czasowniki iść i jechać opisują konkretny ruch w jednym kierunku w danej chwili.'
          },
          {
            key: 'habit',
            labelDa: 'Vane / frem og tilbage',
            labelPl: 'Zwyczaj / w obie strony',
            sentencePl: 'Anna codziennie **chodzi** do parku, a Piotr często **jeździ** pociągiem.',
            whyDa: 'Når bevægelsen gentager sig som vane, eller går frem og tilbage uden ét enkelt mål, skifter sporet: chodzi (går plejer/frem og tilbage), jeździ (kører jævnligt).',
            whyPl: 'Czasowniki chodzić i jeździć służą do opisu nawyków, powtarzalności i ruchu bez jednego kierunku.'
          }
        ],
        quickTasks: [
          {
            promptDa: 'Din ven ringer, mens du er på vej ned til bussen lige nu. Hvilket verbum vælger du?',
            promptPl: 'Jesteś właśnie w drodze na przystanek. Który czasownik wybierzesz?',
            sentencePl: 'Przepraszam, właśnie ___ na przystanek autobusowy.',
            options: ['idę', 'chodzę', 'jeżdżę'],
            correct: 0,
            targetMode: 'oneway',
            feedbackDa: 'Rigtigt! **właśnie** (lige nu) i én retning mod stoppestedet kræver **idę** (går lige nu).',
            feedbackPl: 'Dobrze! Ruch w jednym kierunku w tej chwili wymaga czasownika idę.'
          },
          {
            promptDa: 'Du fortæller, at du cykler på arbejde hver eneste dag (vane).',
            promptPl: 'Opowiadasz o codziennym nawyku dojazdu rowerem.',
            sentencePl: 'Codziennie rano ___ do pracy rowerem.',
            options: ['jadę', 'jeżdżę', 'idę'],
            correct: 1,
            targetMode: 'habit',
            feedbackDa: 'Præcis! **Codziennie** (hver dag) er en fast vane frem og tilbage, så du bruger **jeżdżę** (kører/cykler jævnligt).',
            feedbackPl: 'Świetnie! Codzienny nawyk wyrażamy czasownikiem wielokrotnym: jeżdżę.'
          },
          {
            promptDa: 'I sidder i toget lige nu på vej til Kraków. Vælg den rigtige form.',
            promptPl: 'Siedzicie teraz w pociągu w drodze do Krakowa. Wybierz właściwą formę.',
            sentencePl: 'Siedzimy już w pociągu i ___ do Krakowa.',
            options: ['jedziemy', 'jeździmy', 'chodzimy'],
            correct: 0,
            targetMode: 'oneway',
            feedbackDa: 'Ja! I er i bevægelse én vej lige nu, så det hedder **jedziemy** (kører/rejser lige nu).',
            feedbackPl: 'Zgadza się! Konkretna podróż w jednym kierunku teraz to jedziemy.'
          },
          {
            promptDa: 'Hver lørdag morgen går du til fods på markedet efter friske grøntsager (fast vane).',
            promptPl: 'Co sobotę masz nawyk chodzenia na targ pieszo. Wybierz właściwy czasownik.',
            sentencePl: 'W każdą sobotę rano ___ na targ po świeże warzywa.',
            options: ['idę', 'jadę', 'chodzę'],
            correct: 2,
            targetMode: 'habit',
            feedbackDa: 'Rigtigt! **W każdą sobotę** (hver lørdag) er en fast vane til fods, så du bruger **chodzę** (går jævnligt).',
            feedbackPl: 'Dobrze! Regularny nawyk chodzenia pieszo wymaga czasownika chodzę.'
          },
          {
            promptDa: 'Om vinteren tager I ofte toget til dine forældre i bjergene (gentagen rejse).',
            promptPl: 'Opowiadasz o częstych podróżach pociągiem zimą. Wybierz formę wielokrotną.',
            sentencePl: 'Zimą często ___ pociągiem do rodziców w górach.',
            options: ['jedziemy', 'jeździmy', 'idziemy'],
            correct: 1,
            targetMode: 'habit',
            feedbackDa: 'Præcis! **często** (ofte) viser gentagen rejse frem og tilbage, så du vælger **jeździmy** (kører/rejser jævnligt).',
            feedbackPl: 'Świetnie! Powtarzalne podróże środkiem transportu wyrażamy formą jeździmy.'
          }
        ],
        bridgeLines: [
          'Du kan nu mærke forskellen på bevægelse i én retning lige nu og vanebevægelse frem og tilbage.',
          'Næste trin viser, hvorfor polsk normalt skjuler personen inde i selve verbets endelse.'
        ],
        isEnding: false
      },
      {
        num: '3.5',
        id: 'pl_skjult_subjekt',
        titleDa: 'Skjult subjekt: personen sidder i verbet',
        titlePl: 'Podmiot domyślny: osoba jest w czasowniku',
        svgType: 'pro_drop',
        modes: [
          {
            key: 'hidden',
            labelDa: 'Skjult person (normalt)',
            labelPl: 'Bez zaimka (naturalnie)',
            sentencePl: 'Rano **piję** kawę i **czytamy** wiadomości.',
            whyDa: 'På polsk sidder personen allerede i verbets endelse (-ę = jeg, -my = vi), så man udelader normalt ja, ty og my: piję kawę (jeg drikker kaffe), czytamy (vi læser).',
            whyPl: 'Końcówka czasownika jasno wskazuje osobę, więc zaimki ja, ty i my zazwyczaj pomijamy.'
          },
          {
            key: 'contrast',
            labelDa: 'Med tryk / kontrast (JA)',
            labelPl: 'Z akcentem / kontrastem (JA)',
            sentencePl: '**JA** piję kawę, a **ON** pije herbatę.',
            whyDa: 'Du sætter først ja (jeg), ty (du) eller on (han) ind, når du vil lægge tryk på hvem eller stille to personer op mod hinanden: JA piję kawę (det er MIG der drikker kaffe).',
            whyPl: 'Zaimek osobowy dodajemy wtedy, gdy chcemy wyraźnie podkreślić osobę lub zaznaczyć kontrast.'
          }
        ],
        quickTasks: [
          {
            promptDa: 'Du fortæller helt neutralt om din morgenrutine uden at fremhæve dig selv. Hvad lyder mest naturligt?',
            promptPl: 'Opowiadasz neutralnie o codziennej drodze do pracy. Która forma brzmi najnaturalniej?',
            sentencePl: 'Codziennie o ósmej ___ do pracy autobusem.',
            options: ['jadę', 'ja jadę', 'ja jedzie'],
            correct: 0,
            targetMode: 'hidden',
            feedbackDa: 'Rigtigt! Endelsen -ę viser allerede "jeg", så i en neutral sætning nøjes du med **jadę** (jeg kører/tager afsted).',
            feedbackPl: 'Dobrze! W neutralnym zdaniu końcówka -ę wystarcza, więc mówimy po prostu jadę.'
          },
          {
            promptDa: 'Du vil skabe en skarp kontrast mellem Kasia og dig selv: hun foretrækker te, men DU drikker sort kaffe.',
            promptPl: 'Chcesz wyraźnie skontrastować siebie z Kasią. Którą opcję wybierzesz?',
            sentencePl: 'Kasia woli herbatę, ale ___ czarną kawę.',
            options: ['piję', 'ja piję', 'my pijemy'],
            correct: 1,
            targetMode: 'contrast',
            feedbackDa: 'Præcis! Ved tydelig kontrast mellem to personer sætter du **ja** foran for at give tryk: **ja piję** (JEG drikker).',
            feedbackPl: 'Świetnie! Przy wyraźnym kontraście między osobami dodajemy zaimek: ja piję.'
          },
          {
            promptDa: 'I fortæller afslappet om jeres aften uden kontrast. Vælg den naturlige polske form for "vi ser".',
            promptPl: 'Opowiadacie spokojnie o wspólnym wieczorze bez kontrastu. Wybierz naturalną formę.',
            sentencePl: 'Wieczorem spokojnie ___ film w domu.',
            options: ['my oglądamy', 'oglądamy', 'my ogląda'],
            correct: 1,
            targetMode: 'hidden',
            feedbackDa: 'Ja! Endelsen -my rummer allerede "vi", så neutralt hedder det blot **oglądamy** (vi ser).',
            feedbackPl: 'Zgadza się! Końcówka -my sama oznacza osobę „my”, więc naturalnie mówimy oglądamy.'
          },
          {
            promptDa: 'De andre foretrækker at blive inde, men I vil fremhæve kontrasten: VI går en tur trods regnen.',
            promptPl: 'Podkreślasz wyraźny kontrast między nimi a wami. Którą formę wybierzesz?',
            sentencePl: 'Oni wolą zostać w domu, ale ___ na spacer mimo deszczu.',
            options: ['idziemy', 'ja idę', 'my idziemy'],
            correct: 2,
            targetMode: 'contrast',
            feedbackDa: 'Rigtigt! Ved direkte kontrast mod **oni** (de) sætter du **my** (vi) foran for at lægge tryk: **my idziemy** (VI går).',
            feedbackPl: 'Dobrze! Kontrast między „oni” a „my” wymaga wyraźnego zaimka: my idziemy.'
          },
          {
            promptDa: 'I fordeler opgaverne derhjemme med tydeligt tryk på hver person: JEG køber ind, og DU laver maden.',
            promptPl: 'Dzielicie zadania z wyraźnym akcentem na obie osoby. Wybierz formę z kontrastem.',
            sentencePl: 'Ja zrobię zakupy w sklepie, a ___ obiad w domu.',
            options: ['ty ugotujesz', 'ugotujesz', 'on ugotuje'],
            correct: 0,
            targetMode: 'contrast',
            feedbackDa: 'Præcis! Fordi **ja** (jeg) stilles op mod dig, bruger du **ty** for at markere kontrasten: **ty ugotujesz** (DU laver mad).',
            feedbackPl: 'Świetnie! Wyraźny podział ról między osobami wymaga zaimka „ty”: ty ugotujesz.'
          }
        ],
        bridgeLines: [
          'Du kan nu lade verbet bære personen alene - og gemme ja/ty/on til de øjeblikke, hvor du vil skabe kontrast.',
          'Næste trin viser de tre roller, som det lille ord się spiller i hverdagens polsk.'
        ],
        isEnding: false
      },
      {
        num: '3.6',
        id: 'pl_sie_roller',
        titleDa: 'De 3 ansigter af się: sig selv, hinanden eller man',
        titlePl: 'Trzy role „się”: siebie, nawzajem czy bezosobowo',
        svgType: 'sie_3roles',
        modes: [
          {
            key: 'self',
            labelDa: 'Sig selv (tilbage på mig)',
            labelPl: 'Zwrotne (na siebie)',
            sentencePl: 'Rano szybko **myję się** i **ubieram się**.',
            whyDa: 'Her sender det lille ord się (sig) handlingen direkte tilbage til personen selv - uanset om det er jeg, du eller han: myję się (jeg vasker mig), ubieram się (jeg klæder mig på).',
            whyPl: 'Zaimek „się” kieruje czynność z powrotem na wykonawcę: myję się, ubieram się.'
          },
          {
            key: 'mutual',
            labelDa: 'Hinanden (gensidigt)',
            labelPl: 'Wzajemne (nawzajem)',
            sentencePl: 'W piątek po pracy **spotykamy się** w kawiarni.',
            whyDa: 'Når to eller flere gør noget mod hinanden, betyder się "hinanden": spotykamy się (vi mødes / møder hinanden), dobrze się znamy (vi kender hinanden godt).',
            whyPl: 'W liczbie mnogiej „się” wyraża czynność wzajemną między ludźmi: spotykamy się, znamy się.'
          },
          {
            key: 'impersonal',
            labelDa: 'Man (generelt / upersonligt)',
            labelPl: 'Bezosobowo (ogólna zasada)',
            sentencePl: 'Tu **się mówi** po polsku i **pije się** dobrą kawę.',
            whyDa: 'Med 3. person ental + się udtrykker polsk det danske "man" - en almen regel eller vane uden en bestemt person: tu się mówi po polsku (her taler man polsk).',
            whyPl: 'Czasownik w 3. osobie liczby pojedynczej z „się” wyraża ogólną zasadę lub zwyczaj bez wskazania konkretnej osoby.'
          }
        ],
        quickTasks: [
          {
            promptDa: 'Du fortæller, at du vasker dig selv med koldt vand om morgenen. Vælg den rigtige form.',
            promptPl: 'Mówisz, że rano myjesz samego siebie zimną wodą. Wybierz poprawną formę.',
            sentencePl: 'Rano po przebudzeniu zawsze ___ zimną wodą.',
            options: ['myję', 'myję się', 'myje się'],
            correct: 1,
            targetMode: 'self',
            feedbackDa: 'Rigtigt! Handlingen peger tilbage på dig selv, så du bruger **myję się** (jeg vasker mig).',
            feedbackPl: 'Dobrze! Czynność skierowana na samego siebie wymaga zaimka zwrotnego: myję się.'
          },
          {
            promptDa: 'I har ikke set hinanden i en måned og aftaler at mødes i centrum i morgen. Vælg den gensidige form.',
            promptPl: 'Umawiacie się na spotkanie nawzajem w centrum. Wybierz formę wzajemną.',
            sentencePl: 'Nie widzieliśmy ich od miesiąca - jutro wieczorem ___ w centrum.',
            options: ['spotykamy się', 'spotyka się', 'spotykam'],
            correct: 0,
            targetMode: 'mutual',
            feedbackDa: 'Præcis! **spotykamy się** (vi mødes / møder hinanden) viser den gensidige handling mellem jer.',
            feedbackPl: 'Świetnie! Czynność wzajemna między wami to spotykamy się.'
          },
          {
            promptDa: 'Du forklarer en generel regel i butikken: her betaler MAN kun med kort. Vælg den upersonlige form.',
            promptPl: 'Wyjaśniasz ogólną zasadę w sklepie (bez wskazywania osoby). Wybierz formę bezosobową.',
            sentencePl: 'W tym sklepie ___ tylko kartą, nie gotówką.',
            options: ['płacę się', 'płaci się', 'płacimy się'],
            correct: 1,
            targetMode: 'impersonal',
            feedbackDa: 'Ja! 3. person ental + się udtrykker det danske "man": **płaci się** (man betaler).',
            feedbackPl: 'Zgadza się! Formę ogólną tworzymy w 3. osobie liczby pojedynczej z „się”: płaci się.'
          },
          {
            promptDa: 'Det er koldt udenfor, så du klæder dig varmt på, inden du går ud. Vælg den tilbagepegende form.',
            promptPl: 'Jest zimno, więc ubierasz samego siebie ciepło przed wyjściem. Wybierz właściwą formę.',
            sentencePl: 'Na dworze jest zimno, więc ciepło ___ przed wyjściem.',
            options: ['ubieram', 'ubiera się', 'ubieram się'],
            correct: 2,
            targetMode: 'self',
            feedbackDa: 'Rigtigt! Handlingen peger tilbage på dig selv, så du bruger **ubieram się** (jeg klæder mig på).',
            feedbackPl: 'Dobrze! Kiedy ubierasz samego siebie, używasz formy zwrotnej: ubieram się.'
          },
          {
            promptDa: 'Du giver et generelt tip om bageriet: her køber MAN byens bedste brød om morgenen.',
            promptPl: 'Mówisz o ogólnym zwyczaju w piekarni (bez wskazywania konkretnej osoby). Wybierz formę bezosobową.',
            sentencePl: 'W tej piekarni rano ___ najlepszy chleb w mieście.',
            options: ['kupuje się', 'kupuję się', 'kupujemy się'],
            correct: 0,
            targetMode: 'impersonal',
            feedbackDa: 'Præcis! 3. person ental + **się** udtrykker det almene "man": **kupuje się** (man køber).',
            feedbackPl: 'Świetnie! Ogólny zwyczaj wyrażamy 3. osobą liczby pojedynczej z „się”: kupuje się.'
          }
        ],
        bridgeLines: [
          'Du kan nu skelne klart mellem de tre roller af się: sig selv, hinanden og det almene "man".',
          'Sidste trin i Flade 3 viser forskellen på en færdig tilstand og en konkret hændelse i passiv.'
        ],
        isEnding: false
      },
      {
        num: '3.7',
        id: 'pl_passiv_tilstand',
        titleDa: 'Tilstand vs. hændelse (Passiv)',
        titlePl: 'Stan a wydarzenie (strona bierna)',
        svgType: 'passive_state',
        modes: [
          {
            key: 'state',
            labelDa: 'Tilstand (są / jest = er)',
            labelPl: 'Stan (jest / są)',
            sentencePl: 'Wieczorem **drzwi są zamknięte**, a sklep **jest otwarty** do ósmej.',
            whyDa: 'Med być (jest / są = er) beskriver du selve tilstanden, som den står foran dine øjne nu: drzwi są zamknięte (døren er lukket), sklep jest otwarty (butikken er åben).',
            whyPl: 'Czasownik „być” (jest, są) z imiesłowem opisuje gotowy stan, który widzimy w danym momencie.'
          },
          {
            key: 'event',
            labelDa: 'Hændelse (zostały / został = blev)',
            labelPl: 'Wydarzenie (został / zostały)',
            sentencePl: 'O dziewiętnastej **drzwi zostały zamknięte** przez ochronę.',
            whyDa: 'Med zostać (został / została / zostały = blev) sætter du fokus på selve øjeblikket, hvor handlingen skete: drzwi zostały zamknięte (døren blev lukket).',
            whyPl: 'Czasownik „zostać” (został, zostały) podkreśla sam moment wykonania czynności i zmianę stanu.'
          }
        ],
        quickTasks: [
          {
            promptDa: 'Du konstaterer den nuværende tilstand ved indgangen: museet ER lukket i dag.',
            promptPl: 'Opisujesz obecny stan przed wejściem do muzeum. Wybierz właściwe słowo.',
            sentencePl: 'Nie możemy tam wejść - muzeum ___ dzisiaj zamknięte.',
            options: ['jest', 'zostało', 'zostanie'],
            correct: 0,
            targetMode: 'state',
            feedbackDa: 'Rigtigt! Du beskriver tilstanden lige nu, så du bruger **jest** (er): **jest zamknięte** (er lukket).',
            feedbackPl: 'Dobrze! Do opisu obecnego stanu używamy czasownika być: muzeum jest zamknięte.'
          },
          {
            promptDa: 'Du fortæller om selve begivenheden sidste år, da den nye bro BLEV åbnet.',
            promptPl: 'Mówisz o konkretnym wydarzeniu z zeszłego roku. Wybierz formę dla wydarzenia.',
            sentencePl: 'Nowy most nad rzeką ___ otwarty w zeszłym roku.',
            options: ['jest', 'został', 'są'],
            correct: 1,
            targetMode: 'event',
            feedbackDa: 'Præcis! Fokus er på selve hændelsen sidste år, så polsk bruger **został** (blev): **został otwarty** (blev åbnet).',
            feedbackPl: 'Świetnie! Moment wydarzenia i zmiany stanu wyrażamy przez zostać: most został otwarty.'
          },
          {
            promptDa: 'Inden sengetid beder du om et tjek af tilstanden: om alle vinduerne ER ordentligt lukkede.',
            promptPl: 'Chcesz sprawdzić obecny stan wszystkich okien przed snem. Wybierz właściwe słowo.',
            sentencePl: 'Sprawdź przed snem, czy wszystkie okna ___ dokładnie zamknięte.',
            options: ['zostały', 'są', 'zostaną'],
            correct: 1,
            targetMode: 'state',
            feedbackDa: 'Ja! Du spørger til tilstanden nu (flertal **okna** = vinduer), så du vælger **są** (er): **są zamknięte** (er lukkede).',
            feedbackPl: 'Zgadza się! Pytamy o stan okien w tej chwili, więc używamy formy są zamknięte.'
          },
          {
            promptDa: 'Du fortæller om selve hændelsen i går morges, da pakken med bøger BLEV afsendt af buddet.',
            promptPl: 'Mówisz o konkretnym wydarzeniu z wczorajszego ranka. Wybierz formę dla wydarzenia.',
            sentencePl: 'Paczka z książkami ___ już wczoraj rano przez kuriera.',
            options: ['jest wysłana', 'są wysłane', 'została wysłana'],
            correct: 2,
            targetMode: 'event',
            feedbackDa: 'Rigtigt! **wczoraj rano** (i går morges) og **przez kuriera** (af buddet) markerer selve hændelsen: **została wysłana** (blev sendt).',
            feedbackPl: 'Dobrze! Konkretne wydarzenie z wykonawcą wyrażamy przez zostać: paczka została wysłana.'
          },
          {
            promptDa: 'På grund af kraftig vind BLEV jeres tog aflyst for ti minutter siden. Vælg hændelses-formen.',
            promptPl: 'Z powodu wiatru nastąpiło nagłe odwołanie pociągu. Wybierz formę dla wydarzenia.',
            sentencePl: 'Z powodu silnego wiatru nasz pociąg ___ dziesięć minut temu.',
            options: ['został odwołany', 'jest odwołany', 'były odwołane'],
            correct: 0,
            targetMode: 'event',
            feedbackDa: 'Præcis! **dziesięć minut temu** (for ti minutter siden) peger på selve øjeblikket, hvor det skete: **został odwołany** (blev aflyst).',
            feedbackPl: 'Świetnie! Sam moment zdarzenia dziesięć minut temu opisujemy przez zostać: pociąg został odwołany.'
          }
        ],
        bridgeLines: [
          'Stærkt - du har nu gennemført hele Flade 3: Proces, resultat, bevægelse & perspektiv.',
          'Du har nu både tingenes køn og mængder, rollerne i sætningen og tiden, personen og perspektivet helt inde under huden.'
        ],
        isEnding: true
      }
    ]
  }
];
