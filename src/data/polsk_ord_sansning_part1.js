const wsjp = (word) => `https://wsjp.pl/szukaj/podstawowe/wyniki?szukaj=${encodeURIComponent(word)}`;

export const POLSK_ORD_FELTER_PART1 = [
    {
        id: 'pl_ord_1',
        num: 1,
        titelDa: 'Synet',
        titelPl: 'Wzrok',
        undertitelDa: 'Fra svagt glimt til låst fokus',
        undertitelPl: 'Od słabego błysku do skupionego spojrzenia',
        skalaLabelDa: 'Fokus & styrke (1 = svagt glimt -> 5 = låst fokus)',
        skalaLabelPl: 'Skupienie i siła (1 = słaby błysk -> 5 = pełne skupienie)',
        vrimmelImg: 'assets/ord_felt1_synet.jpg',
        vrimmelZones: [
            { lemma: 'dostrzegać', leftPct: 0, widthPct: 20, cueDa: 'Svagt omrids i tågen', cuePl: 'Słaby zarys we mgle' },
            { lemma: 'widzieć', leftPct: 20, widthPct: 20, cueDa: 'Åbent blik ud over havnen', cuePl: 'Otwarte spojrzenie na port' },
            { lemma: 'patrzeć', leftPct: 40, widthPct: 20, cueDa: 'Rettet blik mod uret', cuePl: 'Wzrok skierowany na zegar' },
            { lemma: 'obserwować', leftPct: 60, widthPct: 20, cueDa: 'Følger opmærksomt detaljerne', cuePl: 'Uważnie śledzi szczegóły' },
            { lemma: 'wpatrywać się', leftPct: 80, widthPct: 20, cueDa: 'Låst, intenst blik', cuePl: 'Utkwiony, skupiony wzrok' }
        ],
        hvorforDa: 'Polsk skelner skarpt mellem det, der <strong>rammer øjet udefra</strong> (dostrzegać, widzieć), og det, du <strong>aktivt styrer blikket mod</strong> (patrzeć, obserwować, wpatrywać się). Jo højere på skalaen, desto længere og mere låst er din opmærksomhed.',
        hvorforPl: 'Język polski wyraźnie rozróżnia to, co <strong>samo trafia do oka</strong> (dostrzegać, widzieć), od tego, na co <strong>świadomie kierujesz wzrok</strong> (patrzeć, obserwować, wpatrywać się). Im wyżej na skali, tym dłuższe i głębsze skupienie.',
        ord: [
            {
                lemma: 'dostrzegać',
                aspektPar: 'dostrzegać (NDK) / dostrzec (DK)',
                daGloss: 'skimte / få øje på',
                kraft: 1,
                retning: 'ind',
                linse: 'smal',
                ikonLabelDa: 'Svagt glimt',
                ikonLabelPl: 'Słaby zarys',
                ankerPl: 'Przez mgłę dostrzegam zarys wieży.',
                ankerDa: 'Gennem tågen skimter jeg omridset af tårnet.',
                ordbog: {
                    metaforDa: 'dostrzec problem - at få øje på et problem med tanken',
                    metaforPl: 'dostrzec problem (zauważyć trudność myślą)',
                    metonymiDa: 'et svagt omrids står for hele objektet',
                    metonymiPl: 'zarys zastępuje cały obiekt',
                    meronymiDa: 'tåge/afstand -> svag kontur -> genkendelse',
                    meronymiPl: 'mgła -> kontur -> rozpoznanie',
                    wsjpUrl: wsjp('dostrzegać')
                }
            },
            {
                lemma: 'widzieć',
                aspektPar: 'widzieć (NDK) / zobaczyć (DK)',
                daGloss: 'se (registrere passivt)',
                kraft: 2,
                retning: 'ind',
                linse: 'bred',
                ikonLabelDa: 'Åbent synsfelt',
                ikonLabelPl: 'Otwarte pole',
                ankerPl: 'Z okna pociągu widzę pola i małe domy.',
                ankerDa: 'Fra togvinduet ser jeg marker og små huse.',
                ordbog: {
                    metaforDa: 'widzę, o co ci chodzi - at se bruges for at forstå',
                    metaforPl: 'widzę, o co ci chodzi (rozumieć = widzieć)',
                    metonymiDa: 'øjets billede står for hele opfattelsen af situationen',
                    metonymiPl: 'obraz w oku zastępuje ocenę całej sytuacji',
                    meronymiDa: 'lys -> åbent blik -> hele rummet på én gang',
                    meronymiPl: 'światło -> otwarte oko -> cała scena naraz',
                    wsjpUrl: wsjp('widzieć')
                }
            },
            {
                lemma: 'patrzeć',
                aspektPar: 'patrzeć (NDK) / spojrzeć (DK)',
                daGloss: 'kigge / rette blikket mod',
                kraft: 3,
                retning: 'ud',
                linse: 'smal',
                ikonLabelDa: 'Retter blikket',
                ikonLabelPl: 'Kieruje wzrok',
                ankerPl: 'Patrzę na zegarek, bo zaraz odjeżdża autobus.',
                ankerDa: 'Jeg kigger på uret, for bussen kører lige om lidt.',
                ordbog: {
                    metaforDa: 'patrzeć w przyszłość - at rette blikket mod det kommende',
                    metaforPl: 'patrzeć w przyszłość (myśleć o tym, co nadejdzie)',
                    metonymiDa: 'blikretningen (na coś) står for selve opmærksomheden',
                    metonymiPl: 'kierunek spojrzenia oznacza skupienie uwagi',
                    meronymiDa: 'hoveddrejning -> blikretning -> valgt punkt',
                    meronymiPl: 'ruch głowy -> kierunek wzroku -> wybrany obiekt',
                    wsjpUrl: wsjp('patrzeć')
                }
            },
            {
                lemma: 'obserwować',
                aspektPar: 'obserwować (NDK) / zaobserwować (DK)',
                daGloss: 'iagttage / følge over tid',
                kraft: 4,
                retning: 'ud',
                linse: 'bred',
                ikonLabelDa: 'Følger forløb',
                ikonLabelPl: 'Śledzi zmianę',
                ankerPl: 'W kawiarni lubię obserwować ludzi na ulicy.',
                ankerDa: 'På caféen kan jeg godt lide at iagttage folk på gaden.',
                ordbog: {
                    metaforDa: 'obserwować rynek - at følge udviklinger og mønstre systematisk',
                    metaforPl: 'obserwować rynek (śledzić zmiany i tendencje)',
                    metonymiDa: 'at se over tid står for at analysere adfærd',
                    metonymiPl: 'dłuższe patrzenie zastępuje analizę zachowania',
                    meronymiDa: 'afstand -> roligt blik -> bevægelse og mønster over tid',
                    meronymiPl: 'dystans -> spokojny wzrok -> ruch i wzór w czasie',
                    wsjpUrl: wsjp('obserwować')
                }
            },
            {
                lemma: 'wpatrywać się',
                aspektPar: 'wpatrywać się (NDK) / wpatrzyć się (DK)',
                daGloss: 'stirre intenst / fordybe blikket i',
                kraft: 5,
                retning: 'ud',
                linse: 'punkt',
                ikonLabelDa: 'Låst fokus',
                ikonLabelPl: 'Utkwiony wzrok',
                ankerPl: 'Długo wpatruje się w ekran telefonu i nie słyszy pytania.',
                ankerDa: 'Hun stirrer længe ind i telefonskærmen og hører ikke spørgsmålet.',
                ordbog: {
                    metaforDa: 'wpatrzony w kogoś jak w obrazek - helt opslugt af beundring',
                    metaforPl: 'wpatrzony jak w obrazek (całkowicie pochłonięty podziwem)',
                    metonymiDa: 'præfikset w- (ind i) + się viser, at blikket synker ind i målet',
                    metonymiPl: 'przedrostek w- i się pokazują zanurzenie wzroku w obiekcie',
                    meronymiDa: 'stille krop -> fastlåst blik -> omverdenen forsvinder',
                    meronymiPl: 'bezruch -> utkwione oko -> zanik tła',
                    wsjpUrl: wsjp('wpatrywać się')
                }
            }
        ],
        sporjagt: [
            {
                promptDa: 'Vælg det mest præcise polske verbum:',
                promptPl: 'Wybierz najdokładniejszy czasownik:',
                sentencePl: 'Przez gęstą mgłę ledwo ____ latarnię przy przystanku.',
                options: ['dostrzegamy', 'wpatrujemy się', 'obserwujemy'],
                correct: 0,
                targetLemma: 'dostrzegać',
                feedbackDa: '<strong>dostrzegamy</strong> (skimter/får øje på) bruges, når noget kun lige viser sig gennem tåge eller afstand. (gęsta mgła = tæt tåge, przystanek = stoppested)',
                feedbackPl: '<strong>dostrzegamy</strong> oznacza zauważenie słabego kształtu na granicy widoczności.'
            },
            {
                promptDa: 'Vælg det mest præcise polske verbum:',
                promptPl: 'Wybierz najdokładniejszy czasownik:',
                sentencePl: 'Bez okularów źle ____ napisy na tablicy w biurze.',
                options: ['patrzę', 'widzę', 'wpatruję się'],
                correct: 1,
                targetLemma: 'widzieć',
                feedbackDa: '<strong>widzę</strong> (ser) handler om selve synsevnen og det, der rammer øjet. (bez okularów = uden briller, tablica = tavle)',
                feedbackPl: '<strong>widzę</strong> dotyczy samej zdolności wzroku i wyraźnego odbioru obrazu.'
            },
            {
                promptDa: 'Vælg det mest præcise polske verbum:',
                promptPl: 'Wybierz najdokładniejszy czasownik:',
                sentencePl: '____ na mapę w telefonie, żeby znaleźć wejście do parku.',
                options: ['Widzę', 'Dostrzegam', 'Patrzę'],
                correct: 2,
                targetLemma: 'patrzeć',
                feedbackDa: '<strong>Patrzę</strong> (kigger) bruges med <em>na + akkusativ</em>, når du aktivt retter blikket mod noget bestemt. (wejście = indgang)',
                feedbackPl: '<strong>Patrzę</strong> (na coś) oznacza świadome skierowanie wzroku na konkretny punkt.'
            },
            {
                promptDa: 'Vælg det mest præcise polske verbum:',
                promptPl: 'Wybierz najdokładniejszy czasownik:',
                sentencePl: 'Siedzimy w parku na ławce i spokojnie ____ biegające psy.',
                options: ['obserwujemy', 'dostrzegamy', 'widzimy'],
                correct: 0,
                targetLemma: 'obserwować',
                feedbackDa: '<strong>obserwujemy</strong> (iagttager) passer, når man roligt følger en bevægelse eller adfærd over tid. (ławka = bænk, biegające psy = løbende hunde)',
                feedbackPl: '<strong>obserwujemy</strong> opisuje dłuższe, spokojne śledzenie ruchu i zachowań.'
            },
            {
                promptDa: 'Vælg det mest præcise polske verbum:',
                promptPl: 'Wybierz najdokładniejszy czasownik:',
                sentencePl: 'Marek milczy i od dziesięciu minut ____ w okno pociągu.',
                options: ['widzi', 'wpatruje się', 'dostrzega'],
                correct: 1,
                targetLemma: 'wpatrywać się',
                feedbackDa: '<strong>wpatruje się</strong> (stirrer intenst ind i) bruger <em>w + akkusativ</em> og viser et helt låst, fordybet blik. (milczy = tier stille, pociąg = tog)',
                feedbackPl: '<strong>wpatruje się</strong> (w coś) wyraża głębokie, nieruchome skupienie wzroku.'
            }
        ]
    },
    {
        id: 'pl_ord_2',
        num: 2,
        titelDa: 'Hørelsen',
        titelPl: 'Słuch',
        undertitelDa: 'Fra misforstået lyd til dyb fordybelse',
        undertitelPl: 'Od pomyłki słuchowej do pełnego wsłuchania',
        skalaLabelDa: 'Lyttefokus (1 = misforstået lyd -> 5 = dyb fordybelse)',
        skalaLabelPl: 'Skupienie słuchu (1 = pomyłka -> 5 = głębokie wsłuchanie)',
        vrimmelImg: 'assets/ord_felt2_hoerelsen.jpg',
        vrimmelZones: [
            { lemma: 'przesłyszeć się', leftPct: 0, widthPct: 20, cueDa: 'Hører skævt i støjen', cuePl: 'Pomyłka słuchowa w hałasie' },
            { lemma: 'słyszeć', leftPct: 20, widthPct: 20, cueDa: 'Åbent øre mod rummet', cuePl: 'Bierny odbiór dźwięków' },
            { lemma: 'wyłapywać', leftPct: 40, widthPct: 20, cueDa: 'Opfanger enkelte ord', cuePl: 'Wychwytuje pojedyncze słowa' },
            { lemma: 'słuchać', leftPct: 60, widthPct: 20, cueDa: 'Lytter aktivt og roligt', cuePl: 'Aktywnie i uważnie słucha' },
            { lemma: 'wsłuchiwać się', leftPct: 80, widthPct: 20, cueDa: 'Fordyber sig helt i lyden', cuePl: 'Głęboko wsłuchuje się w ton' }
        ],
        hvorforDa: 'Lyd kan glide forbi eller blive misforstået (przesłyszeć się, słyszeć), men på polsk kan du også <strong>fiske enkelte ord ud af støj</strong> (wyłapywać) eller <strong>synke helt ind i lyden</strong> (wsłuchiwać się).',
        hvorforPl: 'Dźwięk może umknąć lub dotrzeć mimowolnie (przesłyszeć się, słyszeć), ale możesz też <strong>wybierać słowa z hałasu</strong> (wyłapywać) albo <strong>zanurzyć się w dźwięku</strong> (wsłuchiwać się).',
        ord: [
            {
                lemma: 'przesłyszeć się',
                aspektPar: 'przesłyszeć się (DK - uden NDK-par)',
                daGloss: 'høre forkert / overhøre noget skævt',
                kraft: 1,
                retning: 'ind',
                linse: 'smal',
                ikonLabelDa: 'Fejlhøring',
                ikonLabelPl: 'Pomyłka ucha',
                ankerPl: 'Przepraszam, chyba się przesłyszałem - o której jest spotkanie?',
                ankerDa: 'Undskyld, jeg hørte vist forkert - hvornår er mødet?',
                ordbog: {
                    metaforDa: 'prze- (forbi/skævt) viser, at lyden ramte ved siden af meningen',
                    metaforPl: 'przedrostek prze- pokazuje, że dźwięk minął właściwy sens',
                    metonymiDa: 'øre-fejlen står for hele misforståelsen i samtalen',
                    metonymiPl: 'błąd ucha zastępuje całe nieporozumienie',
                    meronymiDa: 'støj/fart -> uklar lyd -> forkert ord i hovedet',
                    meronymiPl: 'hałas -> niejasny dźwięk -> błędne słowo',
                    wsjpUrl: wsjp('przesłyszeć się')
                }
            },
            {
                lemma: 'słyszeć',
                aspektPar: 'słyszeć (NDK) / usłyszeć (DK)',
                daGloss: 'høre (passivt modtage lyd)',
                kraft: 2,
                retning: 'ind',
                linse: 'bred',
                ikonLabelDa: 'Åben hørelse',
                ikonLabelPl: 'Odbiór dźwięku',
                ankerPl: 'W kuchni słyszę, jak na dworze pada deszcz.',
                ankerDa: 'I køkkenet hører jeg, hvordan det regner udenfor.',
                ordbog: {
                    metaforDa: 'słyszałem o tym - at høre står for at kende til en nyhed',
                    metaforPl: 'słyszałem o tym (wiedzieć ze słyszenia)',
                    metonymiDa: 'lyden i øret står for den information, den bærer',
                    metonymiPl: 'sam dźwięk zastępuje wiadomość',
                    meronymiDa: 'lydbølge -> trommehinde -> automatisk opfattelse',
                    meronymiPl: 'fala dźwiękowa -> ucho -> bierny odbiór',
                    wsjpUrl: wsjp('słyszeć')
                }
            },
            {
                lemma: 'wyłapywać',
                aspektPar: 'wyłapywać (NDK) / wyłapać (DK)',
                daGloss: 'opfange / fiske ord ud af støj',
                kraft: 3,
                retning: 'ind',
                linse: 'punkt',
                ikonLabelDa: 'Fanger ord',
                ikonLabelPl: 'Chwyta słowa',
                ankerPl: 'W głośnej kawiarni wyłapuję pojedyncze polskie słowa.',
                ankerDa: 'På den støjende café opfanger jeg enkelte polske ord.',
                ordbog: {
                    metaforDa: 'billedet er fra łapać (gribe): øret "griber" små bidder ud af lydstrømmen',
                    metaforPl: 'metafora z łapać: ucho chwyta pojedyncze fragmenty z potoku mowy',
                    metonymiDa: 'et fanget nøgleord står for hele sætningens mening',
                    metonymiPl: 'wyłapane słowo kluczowe daje sens wypowiedzi',
                    meronymiDa: 'baggrundsstøj -> hurtig udskilning -> enkelt klart ord',
                    meronymiPl: 'szum tła -> szybki wybór -> wyraźny fragment',
                    wsjpUrl: wsjp('wyłapywać')
                }
            },
            {
                lemma: 'słuchać',
                aspektPar: 'słuchać (NDK) / posłuchać (DK)',
                daGloss: 'lytte aktivt til',
                kraft: 4,
                retning: 'ud',
                linse: 'bred',
                ikonLabelDa: 'Aktiv lytning',
                ikonLabelPl: 'Aktywne słuchanie',
                ankerPl: 'W pociągu często słucham podcastu po polsku.',
                ankerDa: 'I toget lytter jeg ofte til en podcast på polsk.',
                ordbog: {
                    metaforDa: 'słuchać rady - at lytte betyder også at følge et råd eller adlyde',
                    metaforPl: 'słuchać rady (stosować się do wskazówki)',
                    metonymiDa: 'at vende øret mod nogen står for respekt og opmærksomhed',
                    metonymiPl: 'słuchanie kogoś oznacza szacunek i uwagę',
                    meronymiDa: 'bevidst valg -> genitiv-objekt (słuchać czegoś) -> sammenhængende lyd',
                    meronymiPl: 'świadomy wybór -> dopełniacz -> ciągły przekaz',
                    wsjpUrl: wsjp('słuchać')
                }
            },
            {
                lemma: 'wsłuchiwać się',
                aspektPar: 'wsłuchiwać się (NDK) / wsłuchać się (DK)',
                daGloss: 'lytte intenst ind i / fordybe sig i lyden',
                kraft: 5,
                retning: 'ud',
                linse: 'punkt',
                ikonLabelDa: 'Dyb fordybelse',
                ikonLabelPl: 'Głębokie wsłuchanie',
                ankerPl: 'Wieczorem wsłuchuję się w ciszę w parku.',
                ankerDa: 'Om aftenen lytter jeg intenst til stilheden i parken.',
                ordbog: {
                    metaforDa: 'wsłuchać się w siebie - at lytte indad til egne behov og følelser',
                    metaforPl: 'wsłuchać się w siebie (rozpoznać własne potrzeby)',
                    metonymiDa: 'præfikset w- + się viser, at lytteren træder helt ind i lydrummet',
                    metonymiPl: 'przedrostek w- i się pokazują pełne zanurzenie w dźwięku',
                    meronymiDa: 'ro -> finjusteret øre -> de mindste nuancer i rytme og tone',
                    meronymiPl: 'cisza -> czułe ucho -> najdrobniejsze niuanse',
                    wsjpUrl: wsjp('wsłuchiwać się')
                }
            }
        ],
        sporjagt: [
            {
                promptDa: 'Vælg det mest præcise polske verbum:',
                promptPl: 'Wybierz najdokładniejszy czasownik:',
                sentencePl: 'Chyba się ____ - powiedziałeś „piątek” czy „wtorek”?',
                options: ['słuchałem', 'przesłyszałem', 'wsłuchiwałem'],
                correct: 1,
                targetLemma: 'przesłyszeć się',
                feedbackDa: '<strong>przesłyszałem</strong> (hørte forkert) bruges med <em>się</em>, når et ord blev opfattet skævt. (piątek = fredag, wtorek = tirsdag)',
                feedbackPl: '<strong>przesłyszałem się</strong> oznacza chwilową pomyłkę w zrozumieniu usłyszanego słowa.'
            },
            {
                promptDa: 'Vælg det mest præcise polske verbum:',
                promptPl: 'Wybierz najdokładniejszy czasownik:',
                sentencePl: 'Przepraszam, jest tu głośno i nie ____ cię dobrze.',
                options: ['słyszę', 'słucham', 'wyłapuję'],
                correct: 0,
                targetLemma: 'słyszeć',
                feedbackDa: '<strong>słyszę</strong> (hører) handler om, hvorvidt lyden overhovedet når tydeligt frem til øret. (głośno = højt/støjende)',
                feedbackPl: '<strong>słyszę</strong> dotyczy samego fizycznego odbioru głosu.'
            },
            {
                promptDa: 'Vælg det mest præcise polske verbum:',
                promptPl: 'Wybierz najdokładniejszy czasownik:',
                sentencePl: 'Gdy znajomi mówią szybko, ____ tylko najważniejsze słowa.',
                options: ['słyszę', 'przesłyszę się', 'wyłapuję'],
                correct: 2,
                targetLemma: 'wyłapywać',
                feedbackDa: '<strong>wyłapuję</strong> (opfanger/fisker ud) passer præcist, når man kun fanger enkelte ord i hurtig tale. (znajomi = bekendte/venner, szybko = hurtigt)',
                feedbackPl: '<strong>wyłapuję</strong> oznacza wychwytywanie pojedynczych słów z szybkiej mowy.'
            },
            {
                promptDa: 'Vælg det mest præcise polske verbum:',
                promptPl: 'Wybierz najdokładniejszy czasownik:',
                sentencePl: 'Podczas gotowania w kuchni chętnie ____ radia.',
                options: ['słyszę', 'słucham', 'wyłapuję'],
                correct: 1,
                targetLemma: 'słuchać',
                feedbackDa: '<strong>słucham</strong> (lytter til) styrer genitiv (<em>radia</em>) og viser aktiv lytning. (gotowanie = madlavning, chętnie = gerne)',
                feedbackPl: '<strong>słucham</strong> (czegoś - radia) wyraża świadome, aktywne słuchanie.'
            },
            {
                promptDa: 'Vælg det mest præcise polske verbum:',
                promptPl: 'Wybierz najdokładniejszy czasownik:',
                sentencePl: 'Zamknęła oczy i zaczęła ____ w melodię graną na pianinie.',
                options: ['wsłuchiwać się', 'słyszeć', 'przesłyszeć się'],
                correct: 0,
                targetLemma: 'wsłuchiwać się',
                feedbackDa: '<strong>wsłuchiwać się</strong> (lytte intenst ind i) bruges med <em>w + akkusativ</em> (<em>w melodię</em>) ved dyb koncentration. (zamknęła oczy = lukkede øjnene)',
                feedbackPl: '<strong>wsłuchiwać się</strong> (w coś) oddaje pełne skupienie na każdym dźwięku.'
            }
        ]
    },
    {
        id: 'pl_ord_3',
        num: 3,
        titelDa: 'Berøring & greb',
        titelPl: 'Dotyk i chwyt',
        undertitelDa: 'Fra let kontakt til kraft og slip',
        undertitelPl: 'Od lekkiego dotyku po uścisk i puszczenie',
        skalaLabelDa: 'Kropslig kraft & greb (1 = let kontakt -> 5 = give slip)',
        skalaLabelPl: 'Siła chwytu (1 = lekki dotyk -> 5 = puszczenie)',
        vrimmelImg: 'assets/ord_felt3_beroering.jpg',
        vrimmelZones: [
            { lemma: 'puszczać', leftPct: 0, widthPct: 20, cueDa: 'Åbner hånden og slipper ballonen', cuePl: 'Otwiera dłoń i puszcza balon' },
            { lemma: 'dotykać', leftPct: 20, widthPct: 20, cueDa: 'Let berøring med fingerspidsen', cuePl: 'Lekki dotyk koniuszkiem palca' },
            { lemma: 'trzymać', leftPct: 40, widthPct: 20, cueDa: 'Holder stabilt om kaffekoppen', cuePl: 'Pewnie trzyma kubek z kawą' },
            { lemma: 'łapać', leftPct: 60, widthPct: 20, cueDa: 'Griber bolden i bevægelse', cuePl: 'Chwyta piłkę w locie' },
            { lemma: 'ściskać', leftPct: 80, widthPct: 20, cueDa: 'Klemmer hårdt om citronen', cuePl: 'Mocno ściska cytrynę w dłoni' }
        ],
        hvorforDa: 'Hånden danner en hel bevægelsesbue på polsk: fra <strong>let overfladekontakt</strong> (dotykać), gennem <strong>stabilt hold, hurtigt greb og hårdt pres</strong> (trzymać, łapać, ściskać), til det bevidste øjeblik hvor du <strong>åbner hånden igen</strong> (puszczać).',
        hvorforPl: 'Dłoń tworzy w języku pełny łuk ruchu: od <strong>lekkiego kontaktu</strong> (dotykać), przez <strong>podtrzymanie, szybki chwyt i mocny nacisk</strong> (trzymać, łapać, ściskać), aż po świadome <strong>otwarcie dłoni</strong> (puszczać).',
        ord: [
            {
                lemma: 'dotykać',
                aspektPar: 'dotykać (NDK) / dotknąć (DK)',
                daGloss: 'røre ved / berøre let',
                kraft: 1,
                retning: 'ud',
                linse: 'punkt',
                ikonLabelDa: 'Let kontakt',
                ikonLabelPl: 'Lekki dotyk',
                ankerPl: 'Delikatnie dotykam kubka, żeby sprawdzić, czy herbata jest gorąca.',
                ankerDa: 'Jeg rører forsigtigt ved kruset for at tjekke, om teen er varm.',
                ordbog: {
                    metaforDa: 'dotknąć ważnego tematu - at berøre et følsomt eller vigtigt emne',
                    metaforPl: 'dotknąć ważnego tematu (poruszyć istotną sprawę)',
                    metonymiDa: 'fingerspidsens kontakt står for første møde med en overflade',
                    metonymiPl: 'kontakt palca zastępuje pierwsze zetknięcie',
                    meronymiDa: 'hånd frem -> hud mod overflade -> temperatur og tekstur',
                    meronymiPl: 'ruch dłoni -> kontakt skóry -> ciepło i faktura',
                    wsjpUrl: wsjp('dotykać')
                }
            },
            {
                lemma: 'trzymać',
                aspektPar: 'trzymać (NDK) / przytrzymać (DK)',
                daGloss: 'holde fast i / bære i hånden',
                kraft: 2,
                retning: 'neutral',
                linse: 'bred',
                ikonLabelDa: 'Stabilt hold',
                ikonLabelPl: 'Pewny uchwyt',
                ankerPl: 'W tramwaju mocno trzymam poręcz.',
                ankerDa: 'I sporvognen holder jeg godt fast i gelænderet.',
                ordbog: {
                    metaforDa: 'trzymać słowo - at holde sit ord som noget fast i hånden',
                    metaforPl: 'trzymać słowo (dotrzymać obietnicy jak pewnego chwytu)',
                    metonymiDa: 'den lukkede hånd står for kontrol og stabilitet',
                    metonymiPl: 'zamknięta dłoń oznacza kontrolę i pewność',
                    meronymiDa: 'fingre omkring -> jævn kraft -> tingen bliver på plads',
                    meronymiPl: 'objęcie palcami -> stała siła -> rzecz nie spada',
                    wsjpUrl: wsjp('trzymać')
                }
            },
            {
                lemma: 'łapać',
                aspektPar: 'łapać (NDK) / złapać (DK)',
                daGloss: 'gribe / fange i bevægelse',
                kraft: 3,
                retning: 'ind',
                linse: 'punkt',
                ikonLabelDa: 'Hurtigt greb',
                ikonLabelPl: 'Szybki chwyt',
                ankerPl: 'Biegnę na przystanek, żeby złapać ostatni autobus.',
                ankerDa: 'Jeg løber til stoppestedet for at nå (gribe) den sidste bus.',
                ordbog: {
                    metaforDa: 'łapać okazję / łapać sens - at gribe en chance eller hurtigt fange pointen',
                    metaforPl: 'łapać okazję / łapać sens (szybko wykorzystać szansę lub zrozumieć)',
                    metonymiDa: 'håndens hurtige snap står for at fange noget, før det forsvinder',
                    metonymiPl: 'szybki ruch dłoni oznacza zatrzymanie czegoś w locie',
                    meronymiDa: 'bevægelse -> hurtig reaktion -> lukket greb om målet',
                    meronymiPl: 'ruch -> refleks -> zatrzymanie obiektu',
                    wsjpUrl: wsjp('łapać')
                }
            },
            {
                lemma: 'ściskać',
                aspektPar: 'ściskać (NDK) / ścisnąć (DK)',
                daGloss: 'klemme / trykke hårdt sammen',
                kraft: 4,
                retning: 'ind',
                linse: 'smal',
                ikonLabelDa: 'Hårdt pres',
                ikonLabelPl: 'Mocny uścisk',
                ankerPl: 'Na powitanie mocno ściska mi dłoń.',
                ankerDa: 'Til hilsen klemmer han min hånd fast.',
                ordbog: {
                    metaforDa: 'ściska mnie w gardle - når følelser klemmer sammen i halsen',
                    metaforPl: 'ściska w gardle (napięcie emocjonalne jak fizyczny ucisk)',
                    metonymiDa: 'et kraftigt klem står for varme, nærhed eller stærkt pres',
                    metonymiPl: 'mocny uścisk zastępuje serdeczność albo napięcie',
                    meronymiDa: 'lukket hånd -> tryk indad fra begge sider -> modstand',
                    meronymiPl: 'zamknięta dłoń -> nacisk do środka -> opór',
                    wsjpUrl: wsjp('ściskać')
                }
            },
            {
                lemma: 'puszczać',
                aspektPar: 'puszczać (NDK) / puścić (DK)',
                daGloss: 'slippe / lade gå',
                kraft: 5,
                retning: 'ud',
                linse: 'bred',
                ikonLabelDa: 'Giver slip',
                ikonLabelPl: 'Otwiera dłoń',
                ankerPl: 'W parku puszczam psa ze smyczy na polanie.',
                ankerDa: 'I parken slipper jeg hunden løs fra snoren på lysningen.',
                ordbog: {
                    metaforDa: 'puścić coś w niepamięć - at give slip på vrede eller gamle fejl',
                    metaforPl: 'puścić w niepamięć (uwolnić się od urazy)',
                    metonymiDa: 'den åbne hånd står for frihed og bevægelse, der får lov at starte',
                    metonymiPl: 'otwarcie dłoni oznacza swobodę i początek ruchu',
                    meronymiDa: 'spændt greb -> fingre åbner -> objektet bevæger sig frit',
                    meronymiPl: 'napięty chwyt -> otwarcie palców -> swobodny ruch',
                    wsjpUrl: wsjp('puszczać')
                }
            }
        ],
        sporjagt: [
            {
                promptDa: 'Vælg det mest præcise polske verbum:',
                promptPl: 'Wybierz najdokładniejszy czasownik:',
                sentencePl: 'Nie ____ jeszcze gorącej blachy, dopiero wyjęłam ją z piekarnika.',
                options: ['trzymaj', 'dotykaj', 'puszczaj'],
                correct: 1,
                targetLemma: 'dotykać',
                feedbackDa: '<strong>dotykaj</strong> (rør ved) bruges med genitiv (<em>gorącej blachy</em>) ved let hudkontakt med en varm flade. (blacha = bageplade, piekarnik = ovn)',
                feedbackPl: '<strong>dotykaj</strong> (czegoś) odnosi się do samego zetknięcia dłoni z gorącą powierzchnią.'
            },
            {
                promptDa: 'Vælg det mest præcise polske verbum:',
                promptPl: 'Wybierz najdokładniejszy czasownik:',
                sentencePl: 'Możesz przez chwilę ____ moją torbę, kiedy szukam kluczy?',
                options: ['potrzymać', 'złapać', 'puścić'],
                correct: 0,
                targetLemma: 'trzymać',
                feedbackDa: '<strong>potrzymać</strong> (holde kort - perfektum til <em>trzymać</em>) bruges, når nogen skal holde en taske stille et øjeblik. (torba = taske, klucze = nøgler)',
                feedbackPl: '<strong>potrzymać</strong> (od trzymać) oznacza krótkie podtrzymanie czegoś w ręku.'
            },
            {
                promptDa: 'Vælg det mest præcise polske verbum:',
                promptPl: 'Wybierz najdokładniejszy czasownik:',
                sentencePl: 'Uwaga, kubek spada ze stołu - ____ go!',
                options: ['dotknij', 'puść', 'złap'],
                correct: 2,
                targetLemma: 'łapać',
                feedbackDa: '<strong>złap</strong> (grib! - perfektum til <em>łapać</em>) bruges om et hurtigt greb om noget i bevægelse. (spada ze stołu = falder ned fra bordet)',
                feedbackPl: '<strong>złap</strong> (od łapać) wyraża szybki ruch, żeby zatrzymać spadający przedmiot.'
            },
            {
                promptDa: 'Vælg det mest præcise polske verbum:',
                promptPl: 'Wybierz najdokładniejszy czasownik:',
                sentencePl: 'Ze stresu mocno ____ długopis w ręku podczas prezentacji.',
                options: ['puszcza', 'ściska', 'dotyka'],
                correct: 1,
                targetLemma: 'ściskać',
                feedbackDa: '<strong>ściska</strong> (klemmer hårdt om) viser spænding og tryk i hånden. (długopis = kuglepen, prezentacja = præsentation)',
                feedbackPl: '<strong>ściska</strong> pokazuje silny, nerwowy nacisk palców na przedmiot.'
            },
            {
                promptDa: 'Vælg det mest præcise polske verbum:',
                promptPl: 'Wybierz najdokładniejszy czasownik:',
                sentencePl: 'Dziecko uczy się jeździć na rowerze, więc tata powoli ____ siodełko.',
                options: ['puszcza', 'ściska', 'łapie'],
                correct: 0,
                targetLemma: 'puszczać',
                feedbackDa: '<strong>puszcza</strong> (slipper) beskriver øjeblikket, hvor hånden åbner sig og giver slip. (rower = cykel, siodełko = sadel)',
                feedbackPl: '<strong>puszcza</strong> opisuje powolne otwarcie dłoni i oddanie swobody ruchu.'
            }
        ]
    },
    {
        id: 'pl_ord_4',
        num: 4,
        titelDa: 'Lugt & luft',
        titelPl: 'Zapach',
        undertitelDa: 'Fra det, der dufter selv, til aktiv snusen og spor',
        undertitelPl: 'Od samego zapachu do aktywnego wąchania i tropienia',
        skalaLabelDa: 'Aktiv snusen & præcision (1 = kilden dufter -> 5 = opsporer fin note)',
        skalaLabelPl: 'Aktywność i precyzja (1 = źródło pachnie -> 5 = wyczuwa niuans)',
        vrimmelImg: 'assets/ord_felt4_lugt.jpg',
        vrimmelZones: [
            { lemma: 'wyczuwać', leftPct: 0, widthPct: 20, cueDa: 'Opsnuser svag salt luft', cuePl: 'Wyczuwa delikatną nutę soli w powietrzu' },
            { lemma: 'pachnieć', leftPct: 20, widthPct: 20, cueDa: 'Frisk brød og blomster dufter', cuePl: 'Świeży chleb i kwiaty ładnie pachną' },
            { lemma: 'czuć', leftPct: 40, widthPct: 20, cueDa: 'Mærker en neutral lugt i luften', cuePl: 'Czuje zapach unoszący się w powietrzu' },
            { lemma: 'wąchać', leftPct: 60, widthPct: 20, cueDa: 'Snuser aktivt tæt på kilden', cuePl: 'Aktywnie wącha z bliska' },
            { lemma: 'śmierdzieć', leftPct: 80, widthPct: 20, cueDa: 'Skarp, ubehagelig stank', cuePl: 'Ostry, nieprzyjemny zapach' }
        ],
        hvorforDa: 'Ved lugt skifter polsk perspektiv mellem <strong>tingen, der udsender lugten</strong> (pachnieć, śmierdzieć), og <strong>dig, der modtager eller undersøger den</strong> (czuć, wąchać, wyczuwać). Det gør forskellen mellem passiv luft og aktiv efterforskning helt klar.',
        hvorforPl: 'Przy zapachu polszczyzna zmienia perspektywę między <strong>rzeczą wydającą woń</strong> (pachnieć, śmierdzieć) a <strong>sobą, która ją odbiera lub bada</strong> (czuć, wąchać, wyczuwać). To jasno oddziela tło od świadomego tropienia.',
        ord: [
            {
                lemma: 'pachnieć',
                aspektPar: 'pachnieć (NDK) / zapachnieć (DK)',
                daGloss: 'dufte (godt)',
                kraft: 1,
                retning: 'ud',
                linse: 'bred',
                ikonLabelDa: 'God duft',
                ikonLabelPl: 'Miła woń',
                ankerPl: 'Rano w piekarni pięknie pachnie świeży chleb.',
                ankerDa: 'Om morgenen i bageriet dufter det friske brød dejligt.',
                ordbog: {
                    metaforDa: 'pachnie wiosną / pachnie przygodą - noget varsler en god stemning i luften',
                    metaforPl: 'pachnie wiosną (czuć w powietrzu zapowiedź czegoś dobrego)',
                    metonymiDa: 'duften (ofte med instrumentalis: pachnieć kawą) står for selve tingen',
                    metonymiPl: 'woń (pachnieć czymś) przywołuje od razu samo źródło',
                    meronymiDa: 'varm kilde -> duft i rummet -> behagelig stemning',
                    meronymiPl: 'źródło -> rozchodzenie się w powietrzu -> przyjemne wrażenie',
                    wsjpUrl: wsjp('pachnieć')
                }
            },
            {
                lemma: 'śmierdzieć',
                aspektPar: 'śmierdzieć (NDK) / zaśmierdzieć (DK)',
                daGloss: 'stinke / lugte grimt',
                kraft: 2,
                retning: 'ud',
                linse: 'bred',
                ikonLabelDa: 'Skarp stank',
                ikonLabelPl: 'Brzydki zapach',
                ankerPl: 'W lodówce coś brzydko śmierdzi - chyba stare mleko.',
                ankerDa: 'I køleskabet stinker noget grimt - vist gammel mælk.',
                ordbog: {
                    metaforDa: 'ta sprawa śmierdzi - noget føles uærligt eller mistænkeligt',
                    metaforPl: 'ta sprawa śmierdzi (coś budzi podejrzenia i niechęć)',
                    metonymiDa: 'den dårlige lugt står for forrådnelse eller fare',
                    metonymiPl: 'brzydki zapach sygnalizuje zepsucie lub zagrożenie',
                    meronymiDa: 'fordærvet kilde -> skarp lugt -> kroppen trækker sig væk',
                    meronymiPl: 'zepsute źródło -> ostra woń -> odruch odsunięcia',
                    wsjpUrl: wsjp('śmierdzieć')
                }
            },
            {
                lemma: 'czuć',
                aspektPar: 'czuć (NDK) / poczuć (DK)',
                daGloss: 'lugte / mærke en lugt i luften',
                kraft: 3,
                retning: 'ind',
                linse: 'bred',
                ikonLabelDa: 'Mærker lugt',
                ikonLabelPl: 'Czuje w powietrzu',
                ankerPl: 'Wchodzę do kawiarni i od razu czuję zapach kawy.',
                ankerDa: 'Jeg går ind på caféen og lugter straks duften af kaffe.',
                ordbog: {
                    metaforDa: 'czuć pismo nosem - at ane, at noget er under opsejling',
                    metaforPl: 'czuć pismo nosem (przeczuwać ukryty zamiar)',
                    metonymiDa: 'det brede sanseord czuć bruges direkte om næsens opfattelse',
                    metonymiPl: 'ogólne czuć obejmuje też bezpośredni odbiór węchem',
                    meronymiDa: 'indånding -> lugt rammer næsen -> øjeblikkelig genkendelse',
                    meronymiPl: 'wdech -> sygnał w nosie -> szybkie rozpoznanie',
                    wsjpUrl: wsjp('czuć')
                }
            },
            {
                lemma: 'wąchać',
                aspektPar: 'wąchać (NDK) / powąchać (DK)',
                daGloss: 'lugte til / snuse aktivt til',
                kraft: 4,
                retning: 'ud',
                linse: 'smal',
                ikonLabelDa: 'Snuser til',
                ikonLabelPl: 'Bada nosem',
                ankerPl: 'Wącham mleko przed wlaniem do kawy, żeby sprawdzić świeżość.',
                ankerDa: 'Jeg lugter til mælken, før jeg hælder den i kaffen, for at tjekke friskheden.',
                ordbog: {
                    metaforDa: 'wąchać się z czymś (hverdagsligt: tøve/snuse rundt) - at undersøge forsigtigt tæt på',
                    metaforPl: 'wąchać coś z bliska (aktywnie sprawdzać przed decyzją)',
                    metonymiDa: 'bevægelsen med næsen hen mod tingen står for en kvalitetskontrol',
                    metonymiPl: 'zbliżenie nosa zastępuje sprawdzenie jakości',
                    meronymiDa: 'næse tæt på -> dyb indånding -> vurdering af duft',
                    meronymiPl: 'zbliżenie -> głęboki wdech -> ocena zapachu',
                    wsjpUrl: wsjp('wąchać')
                }
            },
            {
                lemma: 'wyczuwać',
                aspektPar: 'wyczuwać (NDK) / wyczuć (DK)',
                daGloss: 'opsnuse / skelne en svag note',
                kraft: 5,
                retning: 'ind',
                linse: 'punkt',
                ikonLabelDa: 'Sporer nuance',
                ikonLabelPl: 'Wyczuwa nutę',
                ankerPl: 'W tej herbacie wyczuwam delikatną nutę cytryny i mięty.',
                ankerDa: 'I denne te kan jeg fornemme en fin note af citron og mynte.',
                ordbog: {
                    metaforDa: 'wyczuć nastrój w pokoju - at opsnuse en svag stemning mellem mennesker',
                    metaforPl: 'wyczuć nastrój (rozpoznać subtelne emocje bez słów)',
                    metonymiDa: 'præfikset wy- (ud af) viser, at næsen skiller én note ud fra blandingen',
                    metonymiPl: 'przedrostek wy- oznacza wydobycie jednego tonu z całości',
                    meronymiDa: 'sammensat duft -> koncentreret sans -> enkelt skjult spor',
                    meronymiPl: 'złożona woń -> skupiony zmysł -> pojedynczy ślad',
                    wsjpUrl: wsjp('wyczuwać')
                }
            }
        ],
        sporjagt: [
            {
                promptDa: 'Vælg det mest præcise polske verbum:',
                promptPl: 'Wybierz najdokładniejszy czasownik:',
                sentencePl: 'Po deszczu w parku bardzo świeżo ____ mokra trawa.',
                options: ['pachnie', 'wącha', 'wyczuwa'],
                correct: 0,
                targetLemma: 'pachnieć',
                feedbackDa: '<strong>pachnie</strong> (dufter) bruges, når selve tingen (<em>mokra trawa</em>) er subjekt og udsender en god duft. (po deszczu = efter regnen, trawa = græs)',
                feedbackPl: '<strong>pachnie</strong> ma za podmiot samo źródło przyjemnego zapachu (trawa).'
            },
            {
                promptDa: 'Vælg det mest præcise polske verbum:',
                promptPl: 'Wybierz najdokładniejszy czasownik:',
                sentencePl: 'Trzeba wynieść kosz, bo w kuchni już ____ śmieciami.',
                options: ['pachnie', 'śmierdzi', 'wącha'],
                correct: 1,
                targetLemma: 'śmierdzieć',
                feedbackDa: '<strong>śmierdzi</strong> (stinker) beskriver en ubehagelig lugt - her upersonligt med instrumentalis (<em>śmieciami</em>). (wynieść kosz = bære skraldespanden ud)',
                feedbackPl: '<strong>śmierdzi</strong> (czymś - śmieciami) oznacza wyraźny, nieprzyjemny zapach.'
            },
            {
                promptDa: 'Vælg det mest præcise polske verbum:',
                promptPl: 'Wybierz najdokładniejszy czasownik:',
                sentencePl: 'Otwórz okno - czy ty też ____ dym z korytarza?',
                options: ['pachniesz', 'śmierdzisz', 'czujesz'],
                correct: 2,
                targetLemma: 'czuć',
                feedbackDa: '<strong>czujesz</strong> (lugter/mærker) bruges, når personen opfanger en lugt i luften. (otwórz okno = åbn vinduet, dym = røg)',
                feedbackPl: '<strong>czujesz</strong> opisuje moment, gdy osoba odbiera zapach unoszący się w powietrzu.'
            },
            {
                promptDa: 'Vælg det mest præcise polske verbum:',
                promptPl: 'Wybierz najdokładniejszy czasownik:',
                sentencePl: 'W kwiaciarni Anna uważnie ____ żółte tulipany.',
                options: ['wącha', 'pachnie', 'śmierdzi'],
                correct: 0,
                targetLemma: 'wąchać',
                feedbackDa: '<strong>wącha</strong> (lugter til/snuser til) er den aktive handling, hvor man stikker næsen hen til blomsterne. (kwiaciarnia = blomsterbutik, uważnie = omhyggeligt)',
                feedbackPl: '<strong>wącha</strong> oznacza świadome zbliżenie nosa do kwiatów, żeby poznać ich zapach.'
            },
            {
                promptDa: 'Vælg det mest præcise polske verbum:',
                promptPl: 'Wybierz najdokładniejszy czasownik:',
                sentencePl: 'W tym sosie pomidorowym ____ odrobinę czosnku i bazylii.',
                options: ['pachnę', 'wyczuwam', 'śmierdzę'],
                correct: 1,
                targetLemma: 'wyczuwać',
                feedbackDa: '<strong>wyczuwam</strong> (fornemmer/opsnuser) bruges, når man skelner en fin ingrediens eller svag note i en blanding. (odrobina = en lille smule, czosnek = hvidløg)',
                feedbackPl: '<strong>wyczuwam</strong> oznacza wychwycenie delikatnej nuty ukrytej w mieszance.'
            }
        ]
    },
    {
        id: 'pl_ord_5',
        num: 5,
        titelDa: 'Smag & indtagelse',
        titelPl: 'Smak',
        undertitelDa: 'Fra første lille bid til ren nydelse',
        undertitelPl: 'Od pierwszego kęsa do pełnej przyjemności',
        skalaLabelDa: 'Nydelse & fordybelse (1 = lille smagsprøve -> 5 = langsom nydelse)',
        skalaLabelPl: 'Przyjemność i tempo (1 = mała próba -> 5 = powolne delektowanie)',
        vrimmelImg: 'assets/ord_felt5_smag.jpg',
        vrimmelZones: [
            { lemma: 'smakować', leftPct: 0, widthPct: 20, cueDa: 'Rolig tår af varm te - smager godt', cuePl: 'Spokojny łyk ciepłej herbaty - smakuje' },
            { lemma: 'pić', leftPct: 20, widthPct: 20, cueDa: 'Drikker vand eller kaffe', cuePl: 'Pije wodę lub kawę' },
            { lemma: 'próbować', leftPct: 40, widthPct: 20, cueDa: 'Smager på suppen med en ske', cuePl: 'Próbuje zupy łyżką' },
            { lemma: 'jeść', leftPct: 60, widthPct: 20, cueDa: 'Spiser et helt måltid ved bordet', cuePl: 'Je pełny posiłek przy stole' },
            { lemma: 'delektować się', leftPct: 80, widthPct: 20, cueDa: 'Nyder smagen langsomt i solen', cuePl: 'Powoli delektuje się smakiem w słońcu' }
        ],
        hvorforDa: 'Når vi spiser og drikker, bevæger polsk sig fra <strong>en forsigtig test</strong> (próbować), over <strong>hverdagsindtagelse</strong> (pić, jeść), til <strong>bevidst vurdering og ren nydelse</strong> (smakować, delektować się).',
        hvorforPl: 'W jedzeniu i piciu polszczyzna prowadzi od <strong>ostrożnego testu</strong> (próbować), przez <strong>codzienne spożywanie</strong> (pić, jeść), aż po <strong>świadomą ocenę smaku i czystą przyjemność</strong> (smakować, delektować się).',
        ord: [
            {
                lemma: 'próbować',
                aspektPar: 'próbować (NDK) / spróbować (DK)',
                daGloss: 'smage på / prøve en lille bid',
                kraft: 1,
                retning: 'ind',
                linse: 'punkt',
                ikonLabelDa: 'Smagsprøve',
                ikonLabelPl: 'Pierwszy kęs',
                ankerPl: 'Próbuję zupy łyżką, żeby sprawdzić, czy trzeba dodać soli.',
                ankerDa: 'Jeg smager på suppen med en ske for at tjekke, om der skal salt i.',
                ordbog: {
                    metaforDa: 'spróbować swoich sił - at teste sig selv i en ny opgave, som en smagsprøve',
                    metaforPl: 'spróbować swoich sił (przetestować możliwości w nowym zadaniu)',
                    metonymiDa: 'én ske eller én bid står for vurderingen af hele retten',
                    metonymiPl: 'jedna łyżka wystarcza do oceny całej potrawy',
                    meronymiDa: 'lille mængde -> tunge -> første dom over smagen',
                    meronymiPl: 'mała porcja -> język -> pierwsza ocena',
                    wsjpUrl: wsjp('próbować')
                }
            },
            {
                lemma: 'pić',
                aspektPar: 'pić (NDK) / wypić (DK)',
                daGloss: 'drikke',
                kraft: 2,
                retning: 'ind',
                linse: 'bred',
                ikonLabelDa: 'Flydende indtag',
                ikonLabelPl: 'Picie płynu',
                ankerPl: 'Rano w biurze zawsze piję czarną kawę bez cukru.',
                ankerDa: 'Om morgenen på kontoret drikker jeg altid sort kaffe uden sukker.',
                ordbog: {
                    metaforDa: 'pić do czegoś - i talesprog: at hentyde til noget bestemt',
                    metaforPl: 'pić do czegoś (robić aluzję do jakiejś sprawy)',
                    metonymiDa: 'en kop kaffe (wypić kawę) står for en hel pause eller samtale',
                    metonymiPl: 'wypić kawę oznacza często spotkanie i chwilę rozmowy',
                    meronymiDa: 'kop/glas -> slurk -> tørsten stilles',
                    meronymiPl: 'kubek/szklanka -> łyk -> ugaszenie pragnienia',
                    wsjpUrl: wsjp('pić')
                }
            },
            {
                lemma: 'jeść',
                aspektPar: 'jeść (NDK) / zjeść (DK)',
                daGloss: 'spise',
                kraft: 3,
                retning: 'ind',
                linse: 'bred',
                ikonLabelDa: 'Måltid',
                ikonLabelPl: 'Posiłek',
                ankerPl: 'O pierwszej jemy obiad ze znajomymi blisko pracy.',
                ankerDa: 'Klokken et spiser vi frokost/middag med venner tæt på arbejdet.',
                ordbog: {
                    metaforDa: 'jeść komuś z ręki - at være helt tam eller medgørlig',
                    metaforPl: 'jeść komuś z ręki (być całkowicie uległym)',
                    metonymiDa: 'at spise sammen står for fællesskab omkring bordet',
                    metonymiPl: 'wspólne jedzenie zastępuje budowanie bliskości',
                    meronymiDa: 'bid -> tygge -> mæthed og energi',
                    meronymiPl: 'kęs -> gryzienie -> sytość i energia',
                    wsjpUrl: wsjp('jeść')
                }
            },
            {
                lemma: 'smakować',
                aspektPar: 'smakować (NDK) / posmakować (DK)',
                daGloss: 'smage godt / smage opmærksomt på',
                kraft: 4,
                retning: 'neutral',
                linse: 'smal',
                ikonLabelDa: 'God smag',
                ikonLabelPl: 'Ocena smaku',
                ankerPl: 'Bardzo mi smakuje to domowe ciasto z jabłkami.',
                ankerDa: 'Den her hjemmelavede æblekage smager mig rigtig godt.',
                ordbog: {
                    metaforDa: 'smakować życie - at mærke livets oplevelser fuldt og bevidst',
                    metaforPl: 'smakować życie (doświadczać chwil z uwagą)',
                    metonymiDa: 'dativ-formen (smakuje mi) gør maden aktiv og smagen til en gave',
                    metonymiPl: 'konstrukcja „smakuje mi” stawia potrawę w centrum odczucia',
                    meronymiDa: 'smagsnuance -> roligt tempo -> behagelig dom',
                    meronymiPl: 'niuanse smaku -> spokojne tempo -> przyjemna ocena',
                    wsjpUrl: wsjp('smakować')
                }
            },
            {
                lemma: 'delektować się',
                aspektPar: 'delektować się (NDK - uden DK-par)',
                daGloss: 'nyde langsomt og i fulde drag',
                kraft: 5,
                retning: 'ind',
                linse: 'punkt',
                ikonLabelDa: 'Langsom nydelse',
                ikonLabelPl: 'Pełna rozkosz',
                ankerPl: 'W niedzielę rano delektuję się ciepłym rogalikiem i espresso.',
                ankerDa: 'Søndag morgen nyder jeg langsomt en lun croissant og en espresso.',
                ordbog: {
                    metaforDa: 'delektować się ciszą / chwilą - at nyde ro eller skønhed som en delikatesse',
                    metaforPl: 'delektować się ciszą (czerpać powolną przyjemność ze spokoju)',
                    metonymiDa: 'instrumentalis (czymś) viser smagen som selve redskabet for nydelsen',
                    metonymiPl: 'narzędnik (czymś) podkreśla smak jako źródło pełnej przyjemności',
                    meronymiDa: 'ingen hast -> små bidder/slurke -> maksimal nydelse',
                    meronymiPl: 'brak pośpiechu -> małe kęsy -> pełne skupienie na przyjemności',
                    wsjpUrl: wsjp('delektować się')
                }
            }
        ],
        sporjagt: [
            {
                promptDa: 'Vælg det mest præcise polske verbum:',
                promptPl: 'Wybierz najdokładniejszy czasownik:',
                sentencePl: 'Zanim zamówisz cały deser, możesz ____ mojego sernika.',
                options: ['wypić', 'spróbować', 'zjeść'],
                correct: 1,
                targetLemma: 'próbować',
                feedbackDa: '<strong>spróbować</strong> (smage på - perfektum til <em>próbować</em>) styrer genitiv (<em>mojego sernika</em>) for en lille smagsprøve. (zamówić = bestille, sernik = cheesecake)',
                feedbackPl: '<strong>spróbować</strong> (czegoś) oznacza wzięcie małego kęsa na próbę.'
            },
            {
                promptDa: 'Vælg det mest præcise polske verbum:',
                promptPl: 'Wybierz najdokładniejszy czasownik:',
                sentencePl: 'W upalny dzień w parku ____ dużo zimnej wody.',
                options: ['pijemy', 'jemy', 'smakujemy'],
                correct: 0,
                targetLemma: 'pić',
                feedbackDa: '<strong>pijemy</strong> (drikker) bruges ved væsker som vand, kaffe og te. (upalny dzień = brændvarm dag, zimna woda = koldt vand)',
                feedbackPl: '<strong>pijemy</strong> odnosi się do przyjmowania płynów.'
            },
            {
                promptDa: 'Vælg det mest præcise polske verbum:',
                promptPl: 'Wybierz najdokładniejszy czasownik:',
                sentencePl: 'Po długiej podróży pociągiem chętnie ____ coś ciepłego w domu.',
                options: ['wypiję', 'posmakuję', 'zjem'],
                correct: 2,
                targetLemma: 'jeść',
                feedbackDa: '<strong>zjem</strong> (vil spise op - perfektum til <em>jeść</em>) bruges om et rigtigt måltid, når man er sulten. (podróż = rejse, coś ciepłego = noget varmt)',
                feedbackPl: '<strong>zjem</strong> (od jeść) oznacza zjedzenie konkretnego, ciepłego posiłku.'
            },
            {
                promptDa: 'Vælg det mest præcise polske verbum:',
                promptPl: 'Wybierz najdokładniejszy czasownik:',
                sentencePl: 'Czy ____ ci ta zupa pomidorowa z makaronem?',
                options: ['smakuje', 'je', 'próbuje'],
                correct: 0,
                targetLemma: 'smakować',
                feedbackDa: '<strong>smakuje</strong> (smager godt) kombineres med dativ (<em>ci</em> = dig) og selve retten som subjekt (<em>ta zupa</em>). (zupa pomidorowa = tomatsuppe, makaron = pasta)',
                feedbackPl: '<strong>smakuje</strong> (komuś - ci) to naturalne pytanie o to, czy potrawa jest dobra.'
            },
            {
                promptDa: 'Vælg det mest præcise polske verbum:',
                promptPl: 'Wybierz najdokładniejszy czasownik:',
                sentencePl: 'Nie spieszy się - siedzi na balkonie i powoli ____ kawą.',
                options: ['pije', 'delektuje się', 'próbuje'],
                correct: 1,
                targetLemma: 'delektować się',
                feedbackDa: '<strong>delektuje się</strong> (nyder i fulde drag) styrer instrumentalis (<em>kawą</em>) og understreger langsom, fuld nydelse. (nie spieszy się = har ikke travlt)',
                feedbackPl: '<strong>delektuje się</strong> (czymś - kawą) podkreśla spokojne, powolne cieszenie się smakiem.'
            }
        ]
    },
    {
        id: 'pl_ord_6',
        num: 6,
        titelDa: 'Indre fornemmelse & sind',
        titelPl: 'Wnętrze i odczucia',
        undertitelDa: 'Fra øjeblikkelig mærken til klar erkendelse',
        undertitelPl: 'Od prostego odczucia do pełnego zrozumienia',
        skalaLabelDa: 'Indre dybde & klarhed (1 = mærker straks -> 5 = fuld erkendelse)',
        skalaLabelPl: 'Głębia i jasność (1 = nagłe uczucie -> 5 = pełna świadomość)',
        vrimmelImg: 'assets/polsk_ord_felt6_indre.jpg',
        vrimmelZones: [
            { lemma: 'czuć', leftPct: 0, widthPct: 20, cueDa: 'Varmt krus og lukkede øjne', cuePl: 'Ciepły kubek i zamknięte oczy' },
            { lemma: 'odczuwać', leftPct: 20, widthPct: 20, cueDa: 'Mærker stemningen ved regnvinduet', cuePl: 'Odczuwa nastrój przy deszczowym oknie' },
            { lemma: 'przeżywać', leftPct: 40, widthPct: 20, cueDa: 'Lever sig dybt ind i cellomusikken', cuePl: 'Głęboko przeżywa muzykę wiolonczeli' },
            { lemma: 'rozumieć', leftPct: 60, widthPct: 20, cueDa: 'Pludselig klarhed over notesbogen', cuePl: 'Nagłe zrozumienie nad notatnikiem' },
            { lemma: 'uświadamiać sobie', leftPct: 80, widthPct: 20, cueDa: 'Rolig erkendelse foran spejlet', cuePl: 'Spokojna refleksja przed lustrem' }
        ],
        hvorforDa: 'Indre oplevelser i polsk bevæger sig fra <strong>kropslig mærken</strong> (czuć) og <strong>vedvarende sansning</strong> (odczuwać), over <strong>følelsesmæssig gennemlevelse</strong> (przeżywać), til <strong>tanke og pludselig klarhed</strong> (rozumieć, uświadamiać sobie).',
        hvorforPl: 'Wewnętrzne doświadczenia przechodzą od <strong>prostego czucia</strong> (czuć) i <strong>dłuższego odczuwania</strong> (odczuwać), przez <strong>emocjonalne przeżywanie</strong> (przeżywać), aż po <strong>zrozumienie i jasne uświadomienie</strong> (rozumieć, uświadamiać sobie).',
        ord: [
            {
                lemma: 'czuć',
                aspektPar: 'czuć (NDK) / poczuć (DK)',
                daGloss: 'føle / mærke lige nu',
                kraft: 1,
                retning: 'ind',
                linse: 'bred',
                ikonLabelDa: 'Øjebliks-følelse',
                ikonLabelPl: 'Chwilowe uczucie',
                ankerPl: 'Po spacerze w parku czuję przyjemne zmęczenie.',
                ankerDa: 'Efter gåturen i parken føler jeg en behagelig træthed.',
                ordbog: {
                    metaforDa: 'czuć ulgę - at mærke lettelse fysisk i kroppen',
                    metaforPl: 'czuć ulgę (odbiór emocji jak fizycznego ciężaru, który znika)',
                    metonymiDa: 'kroppens signal står for selve følelsen',
                    metonymiPl: 'sygnał ciała zastępuje stan wewnętrzny',
                    meronymiDa: 'impuls -> mærken i kroppen -> enkel fornemmelse',
                    meronymiPl: 'bodziec -> wrażenie w ciele -> proste uczucie',
                    wsjpUrl: wsjp('czuć')
                }
            },
            {
                lemma: 'odczuwać',
                aspektPar: 'odczuwać (NDK) / odczuć (DK)',
                daGloss: 'fornemme tydeligt / opleve virkningen af',
                kraft: 2,
                retning: 'ind',
                linse: 'smal',
                ikonLabelDa: 'Tydelig virkning',
                ikonLabelPl: 'Wyraźny skutek',
                ankerPl: 'Zimą wyraźnie odczuwam brak słońca.',
                ankerDa: 'Om vinteren mærker jeg tydeligt manglen på sol.',
                ordbog: {
                    metaforDa: 'odczuć konsekwencje - at mærke virkningen af en beslutning på egen krop',
                    metaforPl: 'odczuć konsekwencje (doświadczyć skutków na sobie)',
                    metonymiDa: 'præfikset od- viser svaret i kroppen på noget udefra',
                    metonymiPl: 'przedrostek od- pokazuje reakcję organizmu na zewnętrzny wpływ',
                    meronymiDa: 'ydre faktor -> indre reaktion -> vedvarende fornemmelse',
                    meronymiPl: 'czynnik zewnętrzny -> reakcja -> trwałe odczucie',
                    wsjpUrl: wsjp('odczuwać')
                }
            },
            {
                lemma: 'przeżywać',
                aspektPar: 'przeżywać (NDK) / przeżyć (DK)',
                daGloss: 'gennemleve / gå op i med stærke følelser',
                kraft: 3,
                retning: 'neutral',
                linse: 'bred',
                ikonLabelDa: 'Gennemlever dybt',
                ikonLabelPl: 'Silne przeżycie',
                ankerPl: 'Bardzo przeżywa pierwszą rozmowę o pracę.',
                ankerDa: 'Hun går meget følelsesmæssigt op i den første jobsamtale.',
                ordbog: {
                    metaforDa: 'prze- (igennem) + żyć (leve): man bevæger sig hele vejen igennem en oplevelse',
                    metaforPl: 'prze- + żyć: przejście całym sobą przez ważne wydarzenie',
                    metonymiDa: 'den indre uro står for hele begivenhedens betydning',
                    metonymiPl: 'silne emocje oddają wagę wydarzenia',
                    meronymiDa: 'vigtig hændelse -> følelsesbølge -> dybt spor i sindet',
                    meronymiPl: 'ważne zdarzenie -> fala emocji -> ślad w pamięci',
                    wsjpUrl: wsjp('przeżywać')
                }
            },
            {
                lemma: 'rozumieć',
                aspektPar: 'rozumieć (NDK) / zrozumieć (DK)',
                daGloss: 'forstå / gribe sammenhængen',
                kraft: 4,
                retning: 'ind',
                linse: 'smal',
                ikonLabelDa: 'Klar sammenhæng',
                ikonLabelPl: 'Jasny sens',
                ankerPl: 'Teraz lepiej rozumiem, dlaczego zmieniłeś pracę.',
                ankerDa: 'Nu forstår jeg bedre, hvorfor du skiftede job.',
                ordbog: {
                    metaforDa: 'rozumieć się bez słów - to menneskers tanker passer sammen som brikker',
                    metaforPl: 'rozumieć się bez słów (pełna zgodność myśli)',
                    metonymiDa: 'roden rozum (forstand) står for både logik og menneskelig indlevelse',
                    metonymiPl: 'rdzeń rozum łączy logikę i empatię',
                    meronymiDa: 'spredte oplysninger -> mønster -> sammenhængende mening',
                    meronymiPl: 'fragmenty informacji -> wzór -> spójny sens',
                    wsjpUrl: wsjp('rozumieć')
                }
            },
            {
                lemma: 'uświadamiać sobie',
                aspektPar: 'uświadamiać sobie (NDK) / uświadomić sobie (DK)',
                daGloss: 'blive klar over / indse for sig selv',
                kraft: 5,
                retning: 'ind',
                linse: 'punkt',
                ikonLabelDa: 'Fuld erkendelse',
                ikonLabelPl: 'Pełna świadomość',
                ankerPl: 'Dopiero w pociągu uświadomiłem sobie, że zapomniałem biletu.',
                ankerDa: 'Først i toget gik det op for mig, at jeg havde glemt billetten.',
                ordbog: {
                    metaforDa: 'światło/świadomość: noget der før lå i skygge bliver pludselig belyst for dig selv (sobie)',
                    metaforPl: 'świadomość jak światło: ukryta prawda staje się nagle wyraźna dla samego siebie',
                    metonymiDa: 'dativen sobie peger erkendelsen direkte tilbage til ens eget sind',
                    metonymiPl: 'celownik sobie kieruje odkrycie wprost do własnego umysłu',
                    meronymiDa: 'ubevidst detalje -> pludseligt stop -> klar indsigt',
                    meronymiPl: 'ukryty fakt -> chwila zatrzymania -> pełne olśnienie',
                    wsjpUrl: wsjp('uświadamiać sobie')
                }
            }
        ],
        sporjagt: [
            {
                promptDa: 'Vælg det mest præcise polske verbum:',
                promptPl: 'Wybierz najdokładniejszy czasownik:',
                sentencePl: 'Gdy piję ciepłą herbatę po mrozie, od razu ____ ulgę.',
                options: ['rozumiem', 'czuję', 'uświadamiam sobie'],
                correct: 1,
                targetLemma: 'czuć',
                feedbackDa: '<strong>czuję</strong> (føler/mærker) bruges om den umiddelbare fornemmelse af lettelse (<em>ulga</em>). (po mrozie = efter frosten, od razu = med det samme)',
                feedbackPl: '<strong>czuję</strong> wyraża bezpośrednie, natychmiastowe wrażenie ulgi.'
            },
            {
                promptDa: 'Vælg det mest præcise polske verbum:',
                promptPl: 'Wybierz najdokładniejszy czasownik:',
                sentencePl: 'Po trzech nocach bez dobrego snu mocno ____ zmęczenie.',
                options: ['odczuwam', 'przeżywam', 'rozumiem'],
                correct: 0,
                targetLemma: 'odczuwać',
                feedbackDa: '<strong>odczuwam</strong> (mærker tydeligt virkningen af) passer til en vedvarende tilstand som mangel på søvn. (sen = søvn, zmęczenie = træthed)',
                feedbackPl: '<strong>odczuwam</strong> opisuje wyraźny, dłużej utrzymujący się skutek braku snu.'
            },
            {
                promptDa: 'Vælg det mest præcise polske verbum:',
                promptPl: 'Wybierz najdokładniejszy czasownik:',
                sentencePl: 'Tomasz zawsze bardzo ____ mecze swojej ulubionej drużyny.',
                options: ['rozumie', 'odczuwa', 'przeżywa'],
                correct: 2,
                targetLemma: 'przeżywać',
                feedbackDa: '<strong>przeżywa</strong> (lever sig følelsesmæssigt ind i) bruges, når nogen går stærkt op i en oplevelse. (ulubiona drużyna = yndlingshold)',
                feedbackPl: '<strong>przeżywa</strong> oznacza silne, emocjonalne zaangażowanie w przebieg wydarzenia.'
            },
            {
                promptDa: 'Vælg det mest præcise polske verbum:',
                promptPl: 'Wybierz najdokładniejszy czasownik:',
                sentencePl: 'Mów proszę trochę wolniej, wtedy wszystko dobrze ____.',
                options: ['rozumiem', 'przeżywam', 'odczuwam'],
                correct: 0,
                targetLemma: 'rozumieć',
                feedbackDa: '<strong>rozumiem</strong> (forstår) handler om at gribe meningen i det, der bliver sagt. (trochę wolniej = lidt langsommere, wtedy = så/da)',
                feedbackPl: '<strong>rozumiem</strong> dotyczy jasnego uchwycenia sensu wypowiedzi.'
            },
            {
                promptDa: 'Vælg det mest præcise polske verbum:',
                promptPl: 'Wybierz najdokładniejszy czasownik:',
                sentencePl: 'Dopiero po rozmowie z przyjaciółką ____, jak bardzo potrzebuję odpoczynku.',
                options: ['czułem', 'uświadomiłem sobie', 'przeżywałem'],
                correct: 1,
                targetLemma: 'uświadamiać sobie',
                feedbackDa: '<strong>uświadomiłem sobie</strong> (blev klar over / indså - perfektum til <em>uświadamiać sobie</em>) markerer øjeblikket, hvor noget går op for én. (przyjaciółka = veninde, odpoczynek = hvile)',
                feedbackPl: '<strong>uświadomiłem sobie</strong> oznacza moment jasnego odkrycia prawdy o samym sobie.'
            }
        ]
    }
];
