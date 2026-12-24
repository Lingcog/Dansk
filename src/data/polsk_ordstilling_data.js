// Polsk ordstilling (Sætningsbygning & Fokus) - Data til Bane 1-6
// Farvekodet kognitiv syntaks uden grammatik-tåge og uden Unicode-emojis.

export const POLSK_SYNTAX_ROLES = {
    subj: {
        color: '#38bdf8',
        bg: 'rgba(56,189,248,0.16)',
        border: 'rgba(56,189,248,0.48)',
        labelDa: 'Subjekt (Hvem?)',
        labelPl: 'Podmiot',
        qDa: 'Hvem?',
        qPl: 'Kto?',
    },
    verb: {
        color: '#fbbf24',
        bg: 'rgba(251,191,36,0.16)',
        border: 'rgba(251,191,36,0.48)',
        labelDa: 'Verbum (Handling)',
        labelPl: 'Orzeczenie',
        qDa: 'Hvad gør?',
        qPl: 'Co robi?',
    },
    obj: {
        color: '#4ade80',
        bg: 'rgba(74,222,128,0.16)',
        border: 'rgba(74,222,128,0.48)',
        labelDa: 'Objekt (Hvad / hvem?)',
        labelPl: 'Dopełnienie',
        qDa: 'Hvad / Med hvad?',
        qPl: 'Co / Czym?',
    },
    frame: {
        color: '#2dd4bf',
        bg: 'rgba(45,212,191,0.16)',
        border: 'rgba(45,212,191,0.48)',
        labelDa: 'Tid & sted',
        labelPl: 'Czas i miejsce',
        qDa: 'Hvornår / Hvor?',
        qPl: 'Kiedy / Gdzie?',
    },
    neg: {
        color: '#f87171',
        bg: 'rgba(248,113,113,0.16)',
        border: 'rgba(248,113,113,0.48)',
        labelDa: 'Nægtelse (nie / nikt)',
        labelPl: 'Przeczenie',
        qDa: 'Ikke?',
        qPl: 'Nie?',
    },
    clitic: {
        color: '#c084fc',
        bg: 'rgba(192,132,252,0.16)',
        border: 'rgba(192,132,252,0.48)',
        labelDa: 'Småord & Czy',
        labelPl: 'Enklityki i Czy',
        qDa: 'Spørgsmål / småord',
        qPl: 'Czy / się?',
    },
    adj: {
        color: '#fb923c',
        bg: 'rgba(251,146,60,0.16)',
        border: 'rgba(251,146,60,0.48)',
        labelDa: 'Adjektiv (Type / egenskab)',
        labelPl: 'Przymiotnik',
        qDa: 'Hvilken slags?',
        qPl: 'Jaki / Jaka?',
    },
};

export const POLSK_SYNTAX_INTRO = [
    {
        id: 'no_v2',
        labelDa: 'Ingen V2-inversion',
        labelPl: 'Brak inwersji V2',
        svgMode: 'no_v2',
        daTokens: [
            { text: 'I morgen', role: 'frame' },
            { text: 'kører', role: 'verb' },
            { text: 'Marek', role: 'subj' },
            { text: 'til Kraków', role: 'frame' },
        ],
        plTokens: [
            { text: 'Jutro', role: 'frame' },
            { text: 'Marek', role: 'subj' },
            { text: 'jedzie', role: 'verb' },
            { text: 'do Krakowa', role: 'frame' },
        ],
        pointDa: 'På dansk tvinger "I morgen" verbet op på plads 2 ("kører Marek"). På polsk bliver subjektet stående roligt foran verbet: "Jutro Marek jedzie".',
        pointPl: 'Po duńsku określenie czasu wymusza szyk z czasownikiem na 2. miejscu. Po polsku podmiot zostaje przed czasownikiem: "Jutro Marek jedzie".',
    },
    {
        id: 'known_new',
        labelDa: 'Kendt først, nyt til sidst',
        labelPl: 'Znane na początku, nowe na końcu',
        svgMode: 'known_new',
        daTokens: [
            { text: 'Der', role: 'clitic' },
            { text: 'står', role: 'verb' },
            { text: 'en bog', role: 'subj' },
            { text: 'på bordet', role: 'frame' },
        ],
        plTokens: [
            { text: 'Na stole', role: 'frame' },
            { text: 'stoi', role: 'verb' },
            { text: 'książka', role: 'subj' },
        ],
        pointDa: 'Polsk har ikke "en" eller "den". I stedet styrer pladsen betydningen: det nye ("en bog") lander i projektøren helt til sidst.',
        pointPl: 'Polski nie ma rodzajników. Nowa informacja ("książka" = pewna książka) trafia na sam koniec zdania pod główny akcent.',
    },
    {
        id: 'neg_magnet',
        labelDa: 'Nægtelsens magnet',
        labelPl: 'Magnes przeczenia',
        svgMode: 'neg_magnet',
        daTokens: [
            { text: 'Marek', role: 'subj' },
            { text: 'drikker', role: 'verb' },
            { text: 'ikke', role: 'neg' },
            { text: 'kaffe', role: 'obj' },
        ],
        plTokens: [
            { text: 'Marek', role: 'subj' },
            { text: 'nie', role: 'neg' },
            { text: 'pije', role: 'verb' },
            { text: 'kawy', role: 'obj' },
        ],
        pointDa: 'På dansk kommer "ikke" efter verbet. På polsk sidder "nie" altid magnetisk fast LIGE FORAN verbet - og trækker objektet i genitiv ("kawy").',
        pointPl: 'W języku polskim "nie" stoi zawsze bezpośrednio przed czasownikiem i zmienia dopełnienie w dopełniacz ("kawę" -> "kawy").',
    },
    {
        id: 'czy_q',
        labelDa: 'Spørgsmål med "Czy"',
        labelPl: 'Pytanie z "Czy"',
        svgMode: 'czy_q',
        daTokens: [
            { text: 'Drikker', role: 'verb' },
            { text: 'Marek', role: 'subj' },
            { text: 'kaffe?', role: 'obj' },
        ],
        plTokens: [
            { text: 'Czy', role: 'clitic' },
            { text: 'Marek', role: 'subj' },
            { text: 'pije', role: 'verb' },
            { text: 'kawę?', role: 'obj' },
        ],
        pointDa: 'På dansk bytter subjekt og verbum plads i spørgsmål. På polsk sætter du bare spørgesignalet "Czy" forrest og beholder den rolige rækkefølge.',
        pointPl: 'Zamiast przestawiać czasownik na początek, w polskim pytaniu o rozstrzygnięcie stawiasz "Czy" na początku i zachowujesz zwykły szyk.',
    },
];

export const POLSK_SYNTAX_TRACKS = [
    {
        id: 'ingen_v2',
        num: 1,
        shortDa: 'Ingen V2',
        shortPl: 'Brak V2',
        titleDa: 'Ingen V2 - Tid & sted forrest',
        titlePl: 'Brak V2 - Czas i miejsce na początku',
        hvorforDa: 'Danskere bytter automatisk om på subjekt og verbum, når sætningen starter med tid eller sted. På polsk slapper du af: Tid/Sted -> Subjekt -> Verbum.',
        hvorforPl: 'Kiedy zdanie zaczyna się od czasu lub miejsca, po polsku nie trzeba przestawiać czasownika przed podmiot. Układ pozostaje naturalny: Czas/Miejsce -> Podmiot -> Czasownik.',
        tasks: [
            {
                id: 'v2_1',
                cueDa: 'I morgen kører Marek til Kraków. (Ingen inversion!)',
                cuePl: 'Ułóż zdanie zaczynające się od czasu bez inwersji.',
                tiles: [
                    { text: 'Jutro', role: 'frame' },
                    { text: 'Marek', role: 'subj' },
                    { text: 'jedzie', role: 'verb' },
                    { text: 'do Krakowa', role: 'frame' },
                ],
                acceptedOrders: [
                    ['Jutro', 'Marek', 'jedzie', 'do Krakowa'],
                ],
                feedbackDa: '"Jutro" (i morgen) sætter tidsrammen, og "Marek" (subjekt) bliver roligt stående foran "jedzie" (kører). Ingen dansk V2-ombytning.',
                feedbackPl: '"Jutro" otwiera zdanie, a podmiot "Marek" zostaje spokojnie przed czasownikiem "jedzie".',
            },
            {
                id: 'v2_2',
                cueDa: 'Om morgenen drikker Anna varm kaffe.',
                cuePl: 'Zacznij od pory dnia, a potem podmiot i orzeczenie.',
                tiles: [
                    { text: 'Rano', role: 'frame' },
                    { text: 'Anna', role: 'subj' },
                    { text: 'pije', role: 'verb' },
                    { text: 'gorącą', role: 'adj' },
                    { text: 'kawę', role: 'obj' },
                ],
                acceptedOrders: [
                    ['Rano', 'Anna', 'pije', 'gorącą', 'kawę'],
                ],
                feedbackDa: '"Rano" (om morgenen) efterfølges direkte af "Anna pije" (Anna drikker). "gorącą kawę" (varm kaffe) står samlet i akkusativ.',
                feedbackPl: 'Po "Rano" idzie naturalny ciąg: "Anna pije gorącą kawę".',
            },
            {
                id: 'v2_3',
                cueDa: 'I Warszawa studerer Piotr medicin.',
                cuePl: 'Zacznij od miejsca, zachowując szyk Podmiot -> Czasownik.',
                tiles: [
                    { text: 'W Warszawie', role: 'frame' },
                    { text: 'Piotr', role: 'subj' },
                    { text: 'studiuje', role: 'verb' },
                    { text: 'medycynę', role: 'obj' },
                ],
                acceptedOrders: [
                    ['W Warszawie', 'Piotr', 'studiuje', 'medycynę'],
                ],
                feedbackDa: 'Selv med sted forrest ("W Warszawie" = i Warszawa) bliver "Piotr" stående før "studiuje" (studerer).',
                feedbackPl: 'Nawet po okoliczniku miejsca ("W Warszawie") podmiot "Piotr" stoi przed czasownikiem "studiuje".',
            },
            {
                id: 'v2_4',
                cueDa: 'Om aftenen læser børnene en spændende bog.',
                cuePl: 'Ułóż zdanie o wieczornym czytaniu bez przestawiania czasownika.',
                tiles: [
                    { text: 'Wieczorem', role: 'frame' },
                    { text: 'dzieci', role: 'subj' },
                    { text: 'czytają', role: 'verb' },
                    { text: 'ciekawą', role: 'adj' },
                    { text: 'książkę', role: 'obj' },
                ],
                acceptedOrders: [
                    ['Wieczorem', 'dzieci', 'czytają', 'ciekawą', 'książkę'],
                ],
                feedbackDa: '"Wieczorem" (om aftenen) -> "dzieci" (børnene) -> "czytają" (læser) -> "ciekawą książkę" (en spændende bog).',
                feedbackPl: 'Czas na początku ("Wieczorem"), potem "dzieci czytają" i całe dopełnienie "ciekawą książkę".',
            },
            {
                id: 'v2_5',
                cueDa: 'Om lørdagen laver familien suppe derhjemme.',
                cuePl: 'Zacznij od dnia tygodnia i dodaj resztę zdania w naturalnym szyku.',
                tiles: [
                    { text: 'W sobotę', role: 'frame' },
                    { text: 'rodzina', role: 'subj' },
                    { text: 'gotuje', role: 'verb' },
                    { text: 'zupę', role: 'obj' },
                    { text: 'w domu', role: 'frame' },
                ],
                acceptedOrders: [
                    ['W sobotę', 'rodzina', 'gotuje', 'zupę', 'w domu'],
                    ['W sobotę', 'rodzina', 'w domu', 'gotuje', 'zupę'],
                ],
                feedbackDa: '"W sobotę" (om lørdagen) åbner rammen, "rodzina gotuje" (familien laver) holder sig samlet, og "w domu" (derhjemme) afrunder scenen.',
                feedbackPl: '"W sobotę" wyznacza czas, a "rodzina gotuje" zachowuje spokojny szyk podmiot + orzeczenie.',
            },
        ],
    },
    {
        id: 'kendt_nyt',
        num: 2,
        shortDa: 'Kendt -> Nyt',
        shortPl: 'Znane -> Nowe',
        titleDa: 'Kendt -> nyt (polsk uden "en / den")',
        titlePl: 'Znane -> Nowe (Polski bez rodzajników)',
        hvorforDa: 'Uden kendeord ("en/den") bruger polsk rækkefølgen som projektør: det kendte står først, og det nye ("en bog", "en kat") står til sidst.',
        hvorforPl: 'W języku polskim brak rodzajników zastępuje szyk zdania: to, co znane (określone), stoi na początku, a nowa informacja (nieokreślona) na końcu.',
        tasks: [
            {
                id: 'kn_1',
                cueDa: 'Der ligger EN bog på bordet. (Nyt i projektøren til sidst!)',
                cuePl: 'Na stole jest jakaś (nowa) książka - postaw ją na końcu.',
                tiles: [
                    { text: 'Na stole', role: 'frame' },
                    { text: 'leży', role: 'verb' },
                    { text: 'książka', role: 'subj' },
                ],
                acceptedOrders: [
                    ['Na stole', 'leży', 'książka'],
                ],
                feedbackDa: 'Bordet ("Na stole") er scenen, og "książka" (en bog) er den nye oplysning - derfor står "książka" helt til sidst.',
                feedbackPl: 'Miejsce ("Na stole") jest tłem, a nowa informacja ("książka") stoi na końcu zdania.',
            },
            {
                id: 'kn_2',
                cueDa: 'BOGEN ligger på bordet. (Kendt ting først!)',
                cuePl: 'Mówimy o konkretnej, znanej już książce - postaw ją na początku.',
                tiles: [
                    { text: 'Książka', role: 'subj' },
                    { text: 'leży', role: 'verb' },
                    { text: 'na stole', role: 'frame' },
                ],
                acceptedOrders: [
                    ['Książka', 'leży', 'na stole'],
                ],
                feedbackDa: 'Nu er bogen kendt ("Książka" = bogen), så den starter sætningen, mens stedet ("na stole" = på bordet) er den nye oplysning til sidst.',
                feedbackPl: 'Teraz "Książka" jest tematem znanym z kontekstu, a nowa informacja to miejsce: "na stole".',
            },
            {
                id: 'kn_3',
                cueDa: 'Der sover EN kat i værelset. (Nyt til sidst!)',
                cuePl: 'W pokoju śpi jakiś kot - nowa informacja trafia na koniec.',
                tiles: [
                    { text: 'W pokoju', role: 'frame' },
                    { text: 'śpi', role: 'verb' },
                    { text: 'kot', role: 'subj' },
                ],
                acceptedOrders: [
                    ['W pokoju', 'śpi', 'kot'],
                ],
                feedbackDa: 'Polsk bruger intet "der". Du maler først rummet ("W pokoju"), så handlingen ("śpi") og afslører til sidst det nye ("kot" = en kat).',
                feedbackPl: 'Zaczynamy od miejsca ("W pokoju"), a nieznany wcześniej "kot" pojawia się na końcu.',
            },
            {
                id: 'kn_4',
                cueDa: 'KATTEN sover i værelset. (Kendt kat først!)',
                cuePl: 'Mówimy o znanym kocie - gdzie on teraz śpi?',
                tiles: [
                    { text: 'Kot', role: 'subj' },
                    { text: 'śpi', role: 'verb' },
                    { text: 'w pokoju', role: 'frame' },
                ],
                acceptedOrders: [
                    ['Kot', 'śpi', 'w pokoju'],
                ],
                feedbackDa: 'Når "Kot" står forrest, opfatter polakker den automatisk som bestemt ("katten"), og "w pokoju" besvarer hvor den er.',
                feedbackPl: '"Kot" na początku zdania oznacza naszego znanego kota, a "w pokoju" podaje jego miejsce.',
            },
            {
                id: 'kn_5',
                cueDa: 'Der holder EN ny bil foran huset. (Nyt til sidst!)',
                cuePl: 'Przed domem stoi jakiś nowy samochód - postaw go w punkcie skupienia na końcu.',
                tiles: [
                    { text: 'Przed domem', role: 'frame' },
                    { text: 'stoi', role: 'verb' },
                    { text: 'nowy', role: 'adj' },
                    { text: 'samochód', role: 'subj' },
                ],
                acceptedOrders: [
                    ['Przed domem', 'stoi', 'nowy', 'samochód'],
                ],
                feedbackDa: '"Przed domem" (foran huset) sætter scenen, "stoi" (holder/står) forbinder, og "nowy samochód" (en ny bil) får projektøren til sidst.',
                feedbackPl: 'Scena ("Przed domem") otwiera zdanie, a nowa rzecz ("nowy samochód") zamyka je pod akcentem.',
            },
        ],
    },
    {
        id: 'naegtelse',
        num: 3,
        shortDa: 'Nægtelse',
        shortPl: 'Przeczenie',
        titleDa: 'Nægtelsens magnet ("nie" + dobbelt nægtelse)',
        titlePl: 'Magnes przeczenia ("nie" + podwójne przeczenie)',
        hvorforDa: '"nie" må aldrig slippe forsiden af verbet. Og med "nikt" (ingen), "nigdy" (aldrig) og "nic" (ingenting) SKAL "nie" stadig blive foran verbet.',
        hvorforPl: 'Słówko "nie" stoi zawsze tuż przed czasownikiem. Przy słowach "nikt", "nigdy", "nic" język polski wymaga podwójnego przeczenia z "nie".',
        tasks: [
            {
                id: 'neg_1',
                cueDa: 'Marek drikker ikke kaffe.',
                cuePl: 'Postaw "nie" bezpośrednio przed czasownikiem.',
                tiles: [
                    { text: 'Marek', role: 'subj' },
                    { text: 'nie', role: 'neg' },
                    { text: 'pije', role: 'verb' },
                    { text: 'kawy', role: 'obj' },
                ],
                acceptedOrders: [
                    ['Marek', 'nie', 'pije', 'kawy'],
                ],
                feedbackDa: '"nie" klæber til forsiden af "pije" (drikker), og nægtelsen skifter "kawę" til genitiv "kawy".',
                feedbackPl: '"nie" stoi tuż przed "pije", a po przeczeniu używamy dopełniacza "kawy".',
            },
            {
                id: 'neg_2',
                cueDa: 'I dag har jeg ikke tid.',
                cuePl: 'Zacznij od "Dziś" i połącz "nie" z czasownikiem.',
                tiles: [
                    { text: 'Dziś', role: 'frame' },
                    { text: 'nie', role: 'neg' },
                    { text: 'mam', role: 'verb' },
                    { text: 'czasu', role: 'obj' },
                ],
                acceptedOrders: [
                    ['Dziś', 'nie', 'mam', 'czasu'],
                ],
                feedbackDa: 'Verbet "mam" (jeg har) rummer allerede subjektet "jeg". "nie" sidder lige foran, og "czasu" (tid) står i genitiv.',
                feedbackPl: 'W "nie mam" podmiot "ja" jest ukryty w końcówce czasownika, a "czasu" stoi w dopełniaczu.',
            },
            {
                id: 'neg_3',
                cueDa: 'Ingen kender svaret. (Husk dobbelt nægtelse!)',
                cuePl: 'Użyj podwójnego przeczenia: "Nikt" + "nie".',
                tiles: [
                    { text: 'Nikt', role: 'neg' },
                    { text: 'nie', role: 'neg' },
                    { text: 'zna', role: 'verb' },
                    { text: 'odpowiedzi', role: 'obj' },
                ],
                acceptedOrders: [
                    ['Nikt', 'nie', 'zna', 'odpowiedzi'],
                ],
                feedbackDa: 'På dansk nøjes vi med "ingen", men på polsk skal "Nikt" (ingen) altid have selskab af "nie" lige foran "zna" (kender).',
                feedbackPl: 'W języku polskim "Nikt" zawsze łączy się z "nie" przed czasownikiem: "Nikt nie zna odpowiedzi".',
            },
            {
                id: 'neg_4',
                cueDa: 'Jeg spiser aldrig kød. (Dobbelt nægtelse!)',
                cuePl: 'Połącz "Nigdy" z "nie" przed czasownikiem.',
                tiles: [
                    { text: 'Nigdy', role: 'neg' },
                    { text: 'nie', role: 'neg' },
                    { text: 'jem', role: 'verb' },
                    { text: 'mięsa', role: 'obj' },
                ],
                acceptedOrders: [
                    ['Nigdy', 'nie', 'jem', 'mięsa'],
                ],
                feedbackDa: '"Nigdy" (aldrig) + "nie" (ikke) + "jem" (spiser jeg) + "mięsa" (kød i genitiv). Dobbelt nægtelse er helt normal polsk logik.',
                feedbackPl: 'Podwójne przeczenie "Nigdy nie jem" oraz dopełniacz "mięsa" to naturalny standard.',
            },
            {
                id: 'neg_5',
                cueDa: 'Anna siger ingenting. (Dobbelt nægtelse!)',
                cuePl: 'Postaw "nic" przed "nie mówi".',
                tiles: [
                    { text: 'Anna', role: 'subj' },
                    { text: 'nic', role: 'neg' },
                    { text: 'nie', role: 'neg' },
                    { text: 'mówi', role: 'verb' },
                ],
                acceptedOrders: [
                    ['Anna', 'nic', 'nie', 'mówi'],
                    ['Anna', 'nie', 'mówi', 'nic'],
                ],
                feedbackDa: '"Anna nic nie mówi" samler nægtelsesparret "nic nie" lige foran verbet "mówi" (siger). Det giver den mest naturlige polske rytme.',
                feedbackPl: 'Najbardziej naturalny szyk to "Anna nic nie mówi" - dwa elementy przeczenia stoją razem przed czasownikiem.',
            },
        ],
    },
    {
        id: 'klitika',
        num: 4,
        shortDa: 'Småord',
        shortPl: 'Enklityki',
        titleDa: 'Småord på plads ("się", "go", "mi", "ci")',
        titlePl: 'Krótkie słowa na miejscu ("się", "go", "mi", "ci")',
        hvorforDa: 'Tryksvage småord ("się", "go", "mi", "ci") kan ikke bære tryk. De må ALDRIG stå allerførst i sætningen - de læner sig op ad et ord foran.',
        hvorforPl: 'Nieakcentowane enklityki ("się", "go", "mi", "ci") nie mogą stać na samym początku zdania. Zawsze opierają się o słowo stojące przed nimi.',
        tasks: [
            {
                id: 'kl_1',
                cueDa: 'Jeg lærer polsk. ("się" må aldrig stå først!)',
                cuePl: 'Postaw "się" zaraz po czasowniku "Uczę".',
                tiles: [
                    { text: 'Uczę', role: 'verb' },
                    { text: 'się', role: 'clitic' },
                    { text: 'języka', role: 'obj' },
                    { text: 'polskiego', role: 'adj' },
                ],
                acceptedOrders: [
                    ['Uczę', 'się', 'języka', 'polskiego'],
                ],
                feedbackDa: '"Uczę się" (jeg lærer) starter med verbet, så "się" kan læne sig op ad det. "języka polskiego" (polsk sprog) står i genitiv.',
                feedbackPl: 'Enklityka "się" opiera się o czasownik "Uczę", a całość łączy się z dopełniaczem "języka polskiego".',
            },
            {
                id: 'kl_2',
                cueDa: 'Marek smiler ofte.',
                cuePl: 'Wstaw "się" w środek zdania - nie na początek ani nie na sam koniec.',
                tiles: [
                    { text: 'Marek', role: 'subj' },
                    { text: 'często', role: 'frame' },
                    { text: 'się', role: 'clitic' },
                    { text: 'uśmiecha', role: 'verb' },
                ],
                acceptedOrders: [
                    ['Marek', 'często', 'się', 'uśmiecha'],
                    ['Marek', 'uśmiecha', 'się', 'często'],
                ],
                feedbackDa: 'Både "Marek często się uśmiecha" og "Marek uśmiecha się często" holder "się" trygt inde i sætningens midte.',
                feedbackPl: 'Zarówno "Marek często się uśmiecha", jak i "Marek uśmiecha się często" to naturalne położenie "się" w środku zdania.',
            },
            {
                id: 'kl_3',
                cueDa: 'Jeg ser ham hver dag i parken.',
                cuePl: 'Krótkie "go" opiera się o czasownik "Widzę".',
                tiles: [
                    { text: 'Widzę', role: 'verb' },
                    { text: 'go', role: 'clitic' },
                    { text: 'codziennie', role: 'frame' },
                    { text: 'w parku', role: 'frame' },
                ],
                acceptedOrders: [
                    ['Widzę', 'go', 'codziennie', 'w parku'],
                    ['Widzę', 'go', 'w parku', 'codziennie'],
                ],
                feedbackDa: 'Kortformen "go" (ham) står tryksvagt lige efter "Widzę" (jeg ser) - aldrig først i sætningen.',
                feedbackPl: 'Krótka forma "go" stoi zaraz po czasowniku "Widzę" i nie przejmuje głównego akcentu.',
            },
            {
                id: 'kl_4',
                cueDa: 'Marek giver mig nøglen.',
                cuePl: 'Umieść krótkie "mi" w naturalnym miejscu w środku zdania.',
                tiles: [
                    { text: 'Marek', role: 'subj' },
                    { text: 'daje', role: 'verb' },
                    { text: 'mi', role: 'clitic' },
                    { text: 'klucz', role: 'obj' },
                ],
                acceptedOrders: [
                    ['Marek', 'daje', 'mi', 'klucz'],
                    ['Marek', 'mi', 'daje', 'klucz'],
                ],
                feedbackDa: '"mi" (mig) glider let ind mellem verbet "daje" (giver) og "klucz" (nøglen), så "klucz" får hovedtrykket til sidst.',
                feedbackPl: 'Krótkie "mi" stoi gładko w środku zdania ("Marek daje mi klucz"), zostawiając akcent na "klucz".',
            },
            {
                id: 'kl_5',
                cueDa: 'I morgen hjælper jeg dig på arbejdet.',
                cuePl: 'Połącz "Jutro" z enklityką "ci" przed lub po czasowniku.',
                tiles: [
                    { text: 'Jutro', role: 'frame' },
                    { text: 'ci', role: 'clitic' },
                    { text: 'pomogę', role: 'verb' },
                    { text: 'w pracy', role: 'frame' },
                ],
                acceptedOrders: [
                    ['Jutro', 'ci', 'pomogę', 'w pracy'],
                    ['Jutro', 'pomogę', 'ci', 'w pracy'],
                ],
                feedbackDa: '"Jutro" (i morgen) giver "ci" (dig) noget at læne sig op ad. Begge varianter - "Jutro ci pomogę" og "Jutro pomogę ci" - lyder helt naturligt.',
                feedbackPl: 'Słowo "Jutro" daje oparcie dla "ci". Obie wersje ("Jutro ci pomogę" i "Jutro pomogę ci") są bardzo naturalne.',
            },
        ],
    },
    {
        id: 'spoergsmaal_adj',
        num: 5,
        shortDa: 'Spørgsmål & adj.',
        shortPl: 'Pytania i Przym.',
        titleDa: 'Spørgsmål ("Czy...?") & adjektivets plads',
        titlePl: 'Pytania ("Czy...?") i miejsce przymiotnika',
        hvorforDa: '"Czy" laver et ja/nej-spørgsmål uden ombytning. Og adjektiver har to pladser: egenskab står FORAN ("gorąca herbata"), mens fast type/kategori står BAGVED ("język polski", "dworzec główny").',
        hvorforPl: '"Czy" tworzy pytanie bez zmiany szyku. Przymiotnik opisujący cechę stoi PRZED rzeczownikiem ("gorąca herbata"), a określający stały typ - PO nim ("język polski", "kawa czarna").',
        tasks: [
            {
                id: 'qa_1',
                cueDa: 'Drikker Marek kaffe? (Åbn med "Czy" - ingen inversion!)',
                cuePl: 'Zbuduj pytanie o rozstrzygnięcie ze słowem "Czy".',
                tiles: [
                    { text: 'Czy', role: 'clitic' },
                    { text: 'Marek', role: 'subj' },
                    { text: 'pije', role: 'verb' },
                    { text: 'kawę?', role: 'obj' },
                ],
                acceptedOrders: [
                    ['Czy', 'Marek', 'pije', 'kawę?'],
                ],
                feedbackDa: '"Czy" tænder spørgsmålet forrest, og resten er bare den helt almindelige sætning "Marek pije kawę?".',
                feedbackPl: '"Czy" otwiera pytanie, a dalej zostaje zwykły szyk "Marek pije kawę?".',
            },
            {
                id: 'qa_2',
                cueDa: 'Anna kan lide det polske sprog. (Kategori/type står BAGVED!)',
                cuePl: 'Ułóż zdanie z wyrażeniem "język polski" (typ po rzeczowniku).',
                tiles: [
                    { text: 'Anna', role: 'subj' },
                    { text: 'lubi', role: 'verb' },
                    { text: 'język', role: 'obj' },
                    { text: 'polski', role: 'adj' },
                ],
                acceptedOrders: [
                    ['Anna', 'lubi', 'język', 'polski'],
                ],
                feedbackDa: '"język polski" er en fast kategori (hvilket sprog?). Derfor står "polski" bagved "język".',
                feedbackPl: '"język polski" to stała nazwa kategorii, dlatego przymiotnik "polski" stoi po rzeczowniku.',
            },
            {
                id: 'qa_3',
                cueDa: 'På menuen er der sort kaffe. (Fast kaffetype: adjektivet BAGVED!)',
                cuePl: 'W karcie dań typ kawy stoi po rzeczowniku: "kawa czarna".',
                tiles: [
                    { text: 'W menu', role: 'frame' },
                    { text: 'jest', role: 'verb' },
                    { text: 'kawa', role: 'subj' },
                    { text: 'czarna', role: 'adj' },
                ],
                acceptedOrders: [
                    ['W menu', 'jest', 'kawa', 'czarna'],
                ],
                feedbackDa: 'Når "kawa czarna" betegner en fast type på menukortet (modsat "kawa biała" med mælk), placeres "czarna" bagved.',
                feedbackPl: 'Jako stały rodzaj napoju w menu mówimy "kawa czarna" - przymiotnik klasyfikujący stoi po rzeczowniku.',
            },
            {
                id: 'qa_4',
                cueDa: 'Hvor er hovedbanegården? (Fast betegnelse: adjektivet BAGVED!)',
                cuePl: 'Zapytaj o "dworzec główny" (stała nazwa z przymiotnikiem na końcu).',
                tiles: [
                    { text: 'Gdzie', role: 'clitic' },
                    { text: 'jest', role: 'verb' },
                    { text: 'dworzec', role: 'subj' },
                    { text: 'główny?', role: 'adj' },
                ],
                acceptedOrders: [
                    ['Gdzie', 'jest', 'dworzec', 'główny?'],
                ],
                feedbackDa: '"dworzec główny" (hovedbanegård) er en fast betegnelse, så "główny" står bagved "dworzec". Spørgeordet "Gdzie" (hvor) åbner sætningen.',
                feedbackPl: '"dworzec główny" to stała nazwa instytucji/miejsca, więc przymiotnik stoi po rzeczowniku.',
            },
            {
                id: 'qa_5',
                cueDa: 'På bordet står der varm te. (Egenskab/tilstand står FORAN!)',
                cuePl: '"gorąca" opisuje chwilową cechę herbaty - postaw przymiotnik PRZED rzeczownikiem.',
                tiles: [
                    { text: 'Na stole', role: 'frame' },
                    { text: 'stoi', role: 'verb' },
                    { text: 'gorąca', role: 'adj' },
                    { text: 'herbata', role: 'subj' },
                ],
                acceptedOrders: [
                    ['Na stole', 'stoi', 'gorąca', 'herbata'],
                ],
                feedbackDa: '"gorąca" (varm) beskriver teen lige nu, ikke en fast kategori - derfor står det FORAN "herbata". Og nyt ("gorąca herbata") lander til sidst!',
                feedbackPl: '"gorąca" to cecha opisowa, dlatego stoi PRZED rzeczownikiem ("gorąca herbata"), a całość zamyka zdanie.',
            },
        ],
    },

    // =========================================================================
    // BANE 6 - Ledsætninger (uden inversion!)
    // =========================================================================
    {
        id: 'ledsaetninger',
        num: 6,
        shortDa: 'Ledsætninger',
        shortPl: 'Zdania podrzędne',
        titleDa: 'Ledsætninger uden inversion (kiedy · jeśli · chociaż · że)',
        titlePl: 'Zdania podrzędne bez inwersji (kiedy · jeśli · chociaż · że)',
        hvorforDa: 'På dansk tvinger en foranstillet ledsætning verbet frem efter kommaet ("Når det regner, <strong>tager Marek</strong> toget"). På polsk sker der <strong>ingen inversion</strong> efter kommaet ("Kiedy pada deszcz, <strong>Marek jedzie</strong> pociągiem") - og <strong>że</strong> (at) skal altid med efter kommaet!',
        hvorforPl: 'Po zdaniu podrzędnym na początku (kiedy, jeśli, chociaż) w języku polskim nie ma inwersji - podmiot spokojnie stoi przed czasownikiem, a spójnik „że” jest zawsze obowiązkowy.',
        tasks: [
            {
                id: 'led_1',
                cueDa: 'Når det regner, kører Marek med toget. (Ingen inversion efter kommaet!)',
                cuePl: 'Zbuduj zdanie ze spójnikiem „Kiedy” na początku - bez inwersji po przecinku.',
                tiles: [
                    { text: 'Kiedy', role: 'frame' },
                    { text: 'pada deszcz,', role: 'verb' },
                    { text: 'Marek', role: 'subj' },
                    { text: 'jedzie', role: 'verb' },
                    { text: 'pociągiem', role: 'obj' },
                ],
                acceptedOrders: [
                    ['Kiedy', 'pada deszcz,', 'Marek', 'jedzie', 'pociągiem'],
                ],
                feedbackDa: 'Helt rigtigt - efter "Kiedy pada deszcz," bliver "Marek" stående foran "jedzie" (ingen dansk V2-ombytning!). (pada deszcz = det regner, pociągiem = med toget)',
                feedbackPl: 'Świetnie! Po zdaniu czasowym „Kiedy pada deszcz,” podmiot (Marek) stoi normalnie przed czasownikiem (jedzie).',
            },
            {
                id: 'led_2',
                cueDa: 'Hvis du har tid, kan vi mødes. (Ingen inversion efter "Jeśli"!)',
                cuePl: 'Ułóż zdanie warunkowe z „Jeśli” - pamiętaj też o pozycji „się”.',
                tiles: [
                    { text: 'Jeśli', role: 'frame' },
                    { text: 'masz', role: 'verb' },
                    { text: 'czas,', role: 'obj' },
                    { text: 'możemy', role: 'verb' },
                    { text: 'się', role: 'clitic' },
                    { text: 'spotkać', role: 'verb' },
                ],
                acceptedOrders: [
                    ['Jeśli', 'masz', 'czas,', 'możemy', 'się', 'spotkać'],
                    ['Jeśli', 'masz', 'czas,', 'możemy', 'spotkać', 'się'],
                ],
                feedbackDa: '"Jeśli masz czas," (hvis du har tid) følges af helt almindeligt polsk: "możemy się spotkać" (vi kan mødes). (jeśli = hvis, czas = tid)',
                feedbackPl: 'Bardzo dobrze! Po „Jeśli masz czas,” następuje zwykły szyk zdania: „możemy się spotkać”.',
            },
            {
                id: 'led_3',
                cueDa: 'Selvom Anna er træt, arbejder hun videre. (Ingen inversion efter "Chociaż"!)',
                cuePl: 'Ułóż zdanie przyzwalające z „Chociaż” bez inwersji po przecinku.',
                tiles: [
                    { text: 'Chociaż', role: 'frame' },
                    { text: 'Anna', role: 'subj' },
                    { text: 'jest zmęczona,', role: 'verb' },
                    { text: 'ona', role: 'subj' },
                    { text: 'pracuje', role: 'verb' },
                    { text: 'dalej', role: 'frame' },
                ],
                acceptedOrders: [
                    ['Chociaż', 'Anna', 'jest zmęczona,', 'ona', 'pracuje', 'dalej'],
                ],
                feedbackDa: 'Lige i øjet! På dansk siger vi "arbejder hun videre", men på polsk bliver "ona" foran "pracuje" efter "Chociaż...". (chociaż = selvom, zmęczona = træt, dalej = videre)',
                feedbackPl: 'Doskonale! Po „Chociaż Anna jest zmęczona,” podmiot „ona” stoi przed orzeczeniem „pracuje”.',
            },
            {
                id: 'led_4',
                cueDa: 'Jeg tror, at Marek har ret. ("że" skal ALTID med efter kommaet!)',
                cuePl: 'Ułóż zdanie ze spójnikiem „że” - w polskim nie wolno go pominąć.',
                tiles: [
                    { text: 'Myślę,', role: 'verb' },
                    { text: 'że', role: 'clitic' },
                    { text: 'Marek', role: 'subj' },
                    { text: 'ma', role: 'verb' },
                    { text: 'rację', role: 'obj' },
                ],
                acceptedOrders: [
                    ['Myślę,', 'że', 'Marek', 'ma', 'rację'],
                ],
                feedbackDa: 'På dansk kan man udelade "at", men på polsk er ", że" obligatorisk efter "myślę" (jeg tror) og "wiem" (jeg ved). (mieć rację = have ret)',
                feedbackPl: 'Poprawnie! Spójnik „że” (z przecinkiem przed nim) jest w języku polskim zawsze wymagany.',
            },
            {
                id: 'led_5',
                cueDa: 'Jeg ved ikke, om bussen allerede er kørt. ("czy" = om ved tvivl!)',
                cuePl: 'Ułóż pytanie zależne ze spójnikiem „czy” po przecinku.',
                tiles: [
                    { text: 'Nie wiem,', role: 'neg' },
                    { text: 'czy', role: 'clitic' },
                    { text: 'autobus', role: 'subj' },
                    { text: 'już', role: 'frame' },
                    { text: 'odjechał', role: 'verb' },
                ],
                acceptedOrders: [
                    ['Nie wiem,', 'czy', 'autobus', 'już', 'odjechał'],
                    ['Nie wiem,', 'czy', 'autobus', 'odjechał', 'już'],
                ],
                feedbackDa: 'Efter "Nie wiem," (jeg ved ikke) bruger polsk "czy" (= dansk "om"), og bagefter følger subjektet ("autobus") roligt før verbet ("odjechał"). (już = allerede)',
                feedbackPl: 'Świetnie! Po „Nie wiem,” stawiamy „czy”, a następnie podmiot „autobus” przed czasownikiem „odjechał”.',
            },
        ],
    },
];

export const POLSK_SYNTAX_ZOOM = [
    {
        id: 'zoom_kafe',
        titleDa: 'På café i Kraków',
        titlePl: 'W kawiarni w Krakowie',
        blocks: [
            {
                role: 'frame',
                labelDa: 'Tid & sted',
                labelPl: 'Czas i miejsce',
                levels: [
                    {
                        pl: 'Rano',
                        da: 'Om morgenen',
                        noteDa: 'Kort tidsramme i starten - ingen V2 på polsk.',
                        notePl: 'Krótkie określenie czasu na początku zdania.',
                    },
                    {
                        pl: 'Rano w małej kawiarni',
                        da: 'Om morgenen på en lille café',
                        noteDa: 'Lokativ-lås: "małej" og "kawiarni" bøjes sammen inde i samme grønblå blok.',
                        notePl: 'Miejscownik łączy przymiotnik i rzeczownik w jeden blok: "w małej kawiarni".',
                    },
                    {
                        pl: 'Rano w małej, cichej kawiarni w Krakowie',
                        da: 'Om morgenen på en lille, stille café i Kraków',
                        noteDa: 'Hele scene-blokken kan vokse frit uden at flytte verbet fra sin plads.',
                        notePl: 'Cały blok czasu i miejsca może się rozrastać, nie burząc szyku reszty zdania.',
                    },
                ],
            },
            {
                role: 'subj',
                labelDa: 'Subjekt (Hvem?)',
                labelPl: 'Podmiot',
                levels: [
                    {
                        pl: 'Anna',
                        da: 'Anna',
                        noteDa: 'Simpel kerne i nominativ.',
                        notePl: 'Prosty podmiot w mianowniku.',
                    },
                    {
                        pl: 'moja koleżanka Anna',
                        da: 'min veninde Anna',
                        noteDa: 'Hunkøns-enighed i nominativ: "moja" + "koleżanka" ender begge på -a.',
                        notePl: 'Zgoda rodzaju żeńskiego w mianowniku: "moja koleżanka".',
                    },
                    {
                        pl: 'moja dobra koleżanka Anna z Gdańska',
                        da: 'min gode veninde Anna fra Gdańsk',
                        noteDa: 'Alle beskrivelser af Anna sidder låst inde i samme blå subjekt-blok.',
                        notePl: 'Wszystkie określenia Anny tworzą jeden zwarty blok podmiotu.',
                    },
                ],
            },
            {
                role: 'verb',
                labelDa: 'Verbum (Handling)',
                labelPl: 'Orzeczenie',
                levels: [
                    {
                        pl: 'pije',
                        da: 'drikker',
                        noteDa: 'Selve handlingen i 3. person ental.',
                        notePl: 'Sama czynność w 3. osobie liczby pojedynczej.',
                    },
                    {
                        pl: 'spokojnie pije',
                        da: 'drikker roligt',
                        noteDa: 'Mådesbiordet "spokojnie" klæber direkte foran verbet.',
                        notePl: 'Przysłówek "spokojnie" stoi tuż przed czasownikiem.',
                    },
                    {
                        pl: 'bardzo spokojnie pije',
                        da: 'drikker meget roligt',
                        noteDa: 'Forstærker + biord + verbum virker som én samlet handlingsklods.',
                        notePl: 'Cała grupa orzeczenia rozbudowana o "bardzo spokojnie".',
                    },
                ],
            },
            {
                role: 'obj',
                labelDa: 'Objekt (Hvad?)',
                labelPl: 'Dopełnienie',
                levels: [
                    {
                        pl: 'kawę',
                        da: 'kaffe',
                        noteDa: 'Akkusativ hunkøn: "kawa" -> "kawę".',
                        notePl: 'Biernik rodzaju żeńskiego: "kawa" -> "kawę".',
                    },
                    {
                        pl: 'gorącą kawę',
                        da: 'varm kaffe',
                        noteDa: 'Akkusativ-lås: adjektivet får "-ą" og substantivet "-ę".',
                        notePl: 'Biernik spina przymiotnik z rzeczownikiem: "gorącą kawę".',
                    },
                    {
                        pl: 'gorącą czarną kawę bez cukru',
                        da: 'varm sort kaffe uden sukker',
                        noteDa: 'To adjektiver i akkusativ + "bez cukru" (genitiv) - alt holdt sammen i én grøn objekt-blok.',
                        notePl: 'Rozbudowane dopełnienie w bierniku z dodatkiem "bez cukru" w dopełniaczu.',
                    },
                ],
            },
        ],
    },
    {
        id: 'zoom_tog',
        titleDa: 'På rejse til Warszawa',
        titlePl: 'W podróży do Warszawy',
        blocks: [
            {
                role: 'frame',
                labelDa: 'Tid',
                labelPl: 'Czas',
                levels: [
                    {
                        pl: 'Jutro',
                        da: 'I morgen',
                        noteDa: 'Enkelt tidsord som startpunkt.',
                        notePl: 'Pojedynczy punkt w czasie.',
                    },
                    {
                        pl: 'Jutro o ósmej',
                        da: 'I morgen klokken otte',
                        noteDa: 'Tidspunktet præciseres med lokativ ("o ósmej").',
                        notePl: 'Dokładna godzina w miejscowniku ("o ósmej").',
                    },
                    {
                        pl: 'Jutro wcześnie rano o ósmej',
                        da: 'I morgen tidligt om morgenen klokken otte',
                        noteDa: 'Flere tidsled kan pakkes ind i samme blok uden at skubbe subjektet bag verbet.',
                        notePl: 'Rozbudowana rama czasowa nadal nie wymaga inwersji.',
                    },
                ],
            },
            {
                role: 'subj',
                labelDa: 'Subjekt (Hvem?)',
                labelPl: 'Podmiot',
                levels: [
                    {
                        pl: 'Marek',
                        da: 'Marek',
                        noteDa: 'Kort navn i nominativ.',
                        notePl: 'Krótki podmiot w mianowniku.',
                    },
                    {
                        pl: 'mój starszy brat Marek',
                        da: 'min storebror Marek',
                        noteDa: 'Hankøns-enighed i nominativ: "mój starszy brat".',
                        notePl: 'Zgoda w rodzaju męskim: "mój starszy brat".',
                    },
                    {
                        pl: 'mój starszy brat Marek ze swoją żoną',
                        da: 'min storebror Marek med sin kone',
                        noteDa: 'Efter "ze" (med) skifter "swoją żoną" sammen i instrumental.',
                        notePl: 'Po przyimku "ze" oba słowa stoją w narzędniku: "swoją żoną".',
                    },
                ],
            },
            {
                role: 'verb',
                labelDa: 'Verbum & transport',
                labelPl: 'Orzeczenie i środek transportu',
                levels: [
                    {
                        pl: 'jedzie',
                        da: 'tager / kører',
                        noteDa: 'Bevægelsesverbum med transportmiddel.',
                        notePl: 'Czasownik ruchu pojazdem.',
                    },
                    {
                        pl: 'jedzie pociągiem',
                        da: 'tager med tog',
                        noteDa: 'Transportmiddel på polsk bruger ren instrumental uden præposition: "pociągiem".',
                        notePl: 'Środek transportu bez przyimka, w narzędniku: "pociągiem".',
                    },
                    {
                        pl: 'jedzie szybkim pociągiem',
                        da: 'tager med hurtigtog',
                        noteDa: 'Instrumental-lås: både "szybkim" og "pociągiem" tager instrumental-endelse.',
                        notePl: 'Zgoda w narzędniku: "szybkim pociągiem".',
                    },
                ],
            },
            {
                role: 'frame',
                labelDa: 'Mål / Sted',
                labelPl: 'Cel / Miejsce',
                levels: [
                    {
                        pl: 'do Warszawy',
                        da: 'til Warszawa',
                        noteDa: '"do" (til) kræver genitiv: "Warszawa" -> "Warszawy".',
                        notePl: 'Przyimek "do" wymaga dopełniacza: "do Warszawy".',
                    },
                    {
                        pl: 'do centrum Warszawy',
                        da: 'til Warszawas centrum',
                        noteDa: 'Målet udvides med genitiv-kæde i samme blok.',
                        notePl: 'Rozwinięcie celu w jednym bloku miejsca.',
                    },
                    {
                        pl: 'na dworzec główny w Warszawie',
                        da: 'til hovedbanegården i Warszawa',
                        noteDa: 'Fast betegnelse ("dworzec główny" med adjektivet bagved) + lokativ ("w Warszawie").',
                        notePl: 'Stała nazwa "dworzec główny" połączona z miejscownikiem "w Warszawie".',
                    },
                ],
            },
        ],
    },
    {
        id: 'zoom_bog',
        titleDa: 'Ny bog i projektøren',
        titlePl: 'Nowa książka w świetle reflektora',
        blocks: [
            {
                role: 'frame',
                labelDa: 'Sted (Kendt scene)',
                labelPl: 'Miejsce (Znane tło)',
                levels: [
                    {
                        pl: 'Na stole',
                        da: 'På bordet',
                        noteDa: 'Kendt sted i lokativ åbner scenen.',
                        notePl: 'Znane miejsce w miejscowniku otwiera scenę.',
                    },
                    {
                        pl: 'Na dużym stole',
                        da: 'På det store bord',
                        noteDa: 'Lokativ-lås: "dużym" + "stole" bøjes sammen inde i sted-blokken.',
                        notePl: 'Miejscownik wiąże przymiotnik z rzeczownikiem: "Na dużym stole".',
                    },
                    {
                        pl: 'Na dużym drewnianym stole w salonie',
                        da: 'På det store træbord i stuen',
                        noteDa: 'Hele sted-rammen vokser, men lader stadig pladsen til sidst være fri til det nye.',
                        notePl: 'Rozbudowane tło miejsca wciąż zostawia koniec zdania dla nowej informacji.',
                    },
                ],
            },
            {
                role: 'verb',
                labelDa: 'Verbum',
                labelPl: 'Orzeczenie',
                levels: [
                    {
                        pl: 'leży',
                        da: 'ligger',
                        noteDa: 'Kort bindeled mellem sted og ny ting.',
                        notePl: 'Krótki łącznik między miejscem a nowym przedmiotem.',
                    },
                    {
                        pl: 'od rana leży',
                        da: 'ligger fra morgenstunden',
                        noteDa: '"od rana" (fra om morgenen, genitiv) udvider verbet uden at bryde rytmen.',
                        notePl: '"od rana" dopełnia czas trwania czynności.',
                    },
                    {
                        pl: 'od samego rana leży',
                        da: 'ligger helt fra morgenstunden',
                        noteDa: 'Genitiv-lås i udtrykket "od samego rana".',
                        notePl: 'Zgoda w dopełniaczu: "od samego rana".',
                    },
                ],
            },
            {
                role: 'subj',
                labelDa: 'Subjekt (Nyt til sidst!)',
                labelPl: 'Podmiot (Nowe na końcu!)',
                levels: [
                    {
                        pl: 'książka',
                        da: 'en bog',
                        noteDa: 'Slutpladsen gør "książka" ubestemt ("en bog") uden kendeord.',
                        notePl: 'Końcowa pozycja wskazuje nową, nieznaną wcześniej książkę.',
                    },
                    {
                        pl: 'ciekawa książka',
                        da: 'en spændende bog',
                        noteDa: 'Nominativ hunkøn: "ciekawa" og "książka" matcher på "-a".',
                        notePl: 'Mianownik rodzaju żeńskiego: "ciekawa książka".',
                    },
                    {
                        pl: 'bardzo ciekawa polska książka o historii',
                        da: 'en meget spændende polsk bog om historie',
                        noteDa: 'Hele den nye oplysning vokser samlet i projektøren helt til sidst i sætningen.',
                        notePl: 'Cała rozbudowana nowa informacja pozostaje w punkcie skupienia na końcu.',
                    },
                ],
            },
        ],
    },
    {
        id: 'zoom_naegtelse',
        titleDa: 'Nægtelse & genitiv-lås',
        titlePl: 'Przeczenie i dopełniacz',
        blocks: [
            {
                role: 'subj',
                labelDa: 'Subjekt (Hvem?)',
                labelPl: 'Podmiot',
                levels: [
                    {
                        pl: 'Piotr',
                        da: 'Piotr',
                        noteDa: 'Simpelt subjekt i nominativ.',
                        notePl: 'Prosty podmiot w mianowniku.',
                    },
                    {
                        pl: 'Nasz sąsiad Piotr',
                        da: 'Vores nabo Piotr',
                        noteDa: 'Hankøns-blok i nominativ: "Nasz sąsiad Piotr".',
                        notePl: 'Rozwinięty podmiot w mianowniku: "Nasz sąsiad Piotr".',
                    },
                    {
                        pl: 'Nasz młody sąsiad Piotr z pierwszego piętra',
                        da: 'Vores unge nabo Piotr fra første sal',
                        noteDa: '"z pierwszego piętra" (genitiv efter "z") bliver pænt inde i den blå subjekt-blok.',
                        notePl: 'Określenie "z pierwszego piętra" w dopełniaczu należy do bloku podmiotu.',
                    },
                ],
            },
            {
                role: 'neg',
                labelDa: 'Nægtelse',
                labelPl: 'Przeczenie',
                levels: [
                    {
                        pl: 'nie',
                        da: 'ikke',
                        noteDa: 'Grundmagneten foran verbet.',
                        notePl: 'Podstawowe przeczenie tuż przed czasownikiem.',
                    },
                    {
                        pl: 'nigdy nie',
                        da: 'aldrig',
                        noteDa: 'Dobbelt nægtelse: "nigdy" + "nie" sidder tæt sammen.',
                        notePl: 'Podwójne przeczenie: "nigdy nie".',
                    },
                    {
                        pl: 'prawie nigdy nie',
                        da: 'næsten aldrig',
                        noteDa: 'Selv med "prawie" (næsten) bliver "nie" låst lige foran verbet.',
                        notePl: 'Nawet z "prawie" słowo "nie" nie odrywa się od czasownika.',
                    },
                ],
            },
            {
                role: 'verb',
                labelDa: 'Verbum',
                labelPl: 'Orzeczenie',
                levels: [
                    {
                        pl: 'kupuje',
                        da: 'køber',
                        noteDa: 'Verbet direkte efter "nie".',
                        notePl: 'Czasownik zaraz po "nie".',
                    },
                    {
                        pl: 'kupuje w sklepie',
                        da: 'køber i butikken',
                        noteDa: 'Stedet tilføjes i lokativ ("w sklepie").',
                        notePl: 'Miejsce dodane w miejscowniku ("w sklepie").',
                    },
                    {
                        pl: 'kupuje w tym drogim sklepie',
                        da: 'køber i den dyre butik',
                        noteDa: 'Lokativ-lås: "tym", "drogim" og "sklepie" bøjes sammen.',
                        notePl: 'Pełna zgoda w miejscowniku: "w tym drogim sklepie".',
                    },
                ],
            },
            {
                role: 'obj',
                labelDa: 'Objekt (Genitiv efter "nie"!)',
                labelPl: 'Dopełnienie (Dopełniacz po "nie"!)',
                levels: [
                    {
                        pl: 'chleba',
                        da: 'brød',
                        noteDa: 'Fordi sætningen har "nie", skifter "chleb" til genitiv: "chleba".',
                        notePl: 'Po przeczeniu "nie" używamy dopełniacza: "chleb" -> "chleba".',
                    },
                    {
                        pl: 'białego chleba',
                        da: 'hvidt brød',
                        noteDa: 'Genitiv-lås: både adjektivet ("białego") og substantivet ("chleba") står i genitiv.',
                        notePl: 'Dopełniacz obejmuje cały blok: "białego chleba".',
                    },
                    {
                        pl: 'białego chleba ani słodkich bułek',
                        da: 'hvidt brød eller søde boller',
                        noteDa: 'Hele objekt-blokken - både ental ("białego chleba") og flertal ("słodkich bułek") - holdes i genitiv af nægtelsen.',
                        notePl: 'Zarówno liczba pojedyncza ("białego chleba"), jak i mnoga ("słodkich bułek") stoją w dopełniaczu.',
                    },
                ],
            },
        ],
    },
];

export const POLSK_SYNTAX_BUILDERS = {
    ingen_v2: {
        titleDa: 'Byg sætningen ved at svare på spørgsmålene (Ingen V2)',
        titlePl: 'Zbuduj zdanie, odpowiadając na pytania',
        noteDa: 'Skift frit i hvert spørgsmålsfelt - læg mærke til at <strong>Hvem? (Subjekt)</strong> altid bliver foran <strong>Hvad gør? (Verbum)</strong>, selv når <strong>Hvornår?</strong> står først!',
        notePl: 'Zmieniaj słowa w polach - podmiot zostaje przed czasownikiem nawet po określeniu czasu.',
        slots: [
            {
                role: 'frame',
                qDa: 'Hvornår?',
                qPl: 'Kiedy?',
                options: [
                    { pl: 'Rano', da: 'Om morgenen' },
                    { pl: 'Jutro', da: 'I morgen' },
                    { pl: 'Codziennie', da: 'Hver dag' },
                ],
            },
            {
                role: 'subj',
                qDa: 'Hvem?',
                qPl: 'Kto?',
                options: [
                    { pl: 'kobieta', da: 'kvinden' },
                    { pl: 'Anna', da: 'Anna' },
                    { pl: 'Marek', da: 'Marek' },
                ],
            },
            {
                role: 'verb',
                qDa: 'Hvad gør?',
                qPl: 'Co robi?',
                options: [
                    { pl: 'jedzie', da: 'kører / cykler' },
                    { pl: 'wraca', da: 'vender hjem' },
                ],
            },
            {
                role: 'obj',
                qDa: 'Med hvad?',
                qPl: 'Czym?',
                options: [
                    { pl: 'rowerem', da: 'på cykel' },
                    { pl: 'tramwajem', da: 'med sporvogn' },
                    { pl: 'metrem', da: 'med metro' },
                ],
            },
            {
                role: 'frame',
                qDa: 'Hvor?',
                qPl: 'Gdzie?',
                options: [
                    { pl: 'po ulicy.', da: 'på gaden.' },
                    { pl: 'do pracy.', da: 'på arbejde.' },
                    { pl: 'przez park.', da: 'gennem parken.' },
                ],
            },
        ],
    },
    kendt_nyt: {
        titleDa: 'Byg sætningen: Kendt scene først -> Nyt til sidst',
        titlePl: 'Zbuduj zdanie: Znane tło najpierw -> Nowe na końcu',
        noteDa: 'Polsk bruger ingen "en / et". Start med <strong>Hvor? (det kendte)</strong> og lad <strong>Hvem? (det nye)</strong> lande i projektøren helt til sidst.',
        notePl: 'Polski nie ma rodzajników - zacznij od znanego miejsca, a nową osobę lub rzecz postaw na samym końcu.',
        slots: [
            {
                role: 'frame',
                qDa: 'Hvor?',
                qPl: 'Gdzie?',
                options: [
                    { pl: 'Po ulicy', da: 'På gaden' },
                    { pl: 'Przez miasto', da: 'Gennem byen' },
                    { pl: 'Obok parku', da: 'Forbi parken' },
                ],
            },
            {
                role: 'verb',
                qDa: 'Hvad gør?',
                qPl: 'Co robi?',
                options: [
                    { pl: 'jedzie', da: 'kører' },
                    { pl: 'przejeżdża', da: 'kører forbi' },
                ],
            },
            {
                role: 'subj',
                qDa: 'Hvem? (NYT!)',
                qPl: 'Kto? (NOWE!)',
                options: [
                    { pl: 'kobieta na rowerze.', da: 'en kvinde på cykel.' },
                    { pl: 'młody rowerzysta.', da: 'en ung cyklist.' },
                    { pl: 'cichy tramwaj.', da: 'en stille sporvogn.' },
                ],
            },
        ],
    },
    naegtelse: {
        titleDa: 'Byg sætningen med nægtelsens magnet ("nie")',
        titlePl: 'Zbuduj zdanie z magnesem przeczenia ("nie")',
        noteDa: '<strong>Ikke? (nie / nigdy nie)</strong> klæber altid fast lige foran <strong>Hvad gør? (Verbum)</strong> - aldrig efter verbet som på dansk.',
        notePl: 'Słówko "nie" (oraz podwójne "nigdy nie") stoi zawsze bezpośrednio przed czasownikiem.',
        slots: [
            {
                role: 'subj',
                qDa: 'Hvem?',
                qPl: 'Kto?',
                options: [
                    { pl: 'Kobieta', da: 'Kvinden' },
                    { pl: 'Anna', da: 'Anna' },
                    { pl: 'Marek', da: 'Marek' },
                ],
            },
            {
                role: 'neg',
                qDa: 'Ikke?',
                qPl: 'Nie?',
                options: [
                    { pl: 'nie', da: 'ikke' },
                    { pl: 'nigdy nie', da: 'aldrig' },
                ],
            },
            {
                role: 'verb',
                qDa: 'Hvad gør?',
                qPl: 'Co robi?',
                options: [
                    { pl: 'jeździ', da: 'kører (til daglig)' },
                ],
            },
            {
                role: 'obj',
                qDa: 'Med hvad?',
                qPl: 'Czym?',
                options: [
                    { pl: 'samochodem', da: 'i bil' },
                    { pl: 'autobusem', da: 'med bus' },
                    { pl: 'pociągiem', da: 'med tog' },
                ],
            },
            {
                role: 'frame',
                qDa: 'Hvornår / Hvor?',
                qPl: 'Kiedy / Gdzie?',
                options: [
                    { pl: 'do pracy.', da: 'på arbejde.' },
                    { pl: 'rano.', da: 'om morgenen.' },
                    { pl: 'w zimie.', da: 'om vinteren.' },
                ],
            },
        ],
    },
    klitika: {
        titleDa: 'Byg sætningen med småordet "się" på plads',
        titlePl: 'Zbuduj zdanie z enklityką "się" we właściwym miejscu',
        noteDa: 'Småordet <strong>się</strong> må aldrig stå først i sætningen - her læner det sig trygt op ad <strong>Hvad gør? (Verbum)</strong> inde i midten.',
        notePl: 'Krótkie "się" nie może stać na początku zdania - opiera się o czasownik w środku zdania.',
        slots: [
            {
                role: 'subj',
                qDa: 'Hvem?',
                qPl: 'Kto?',
                options: [
                    { pl: 'Kobieta', da: 'Kvinden' },
                    { pl: 'Anna', da: 'Anna' },
                    { pl: 'Marek', da: 'Marek' },
                ],
            },
            {
                role: 'verb',
                qDa: 'Hvad gør?',
                qPl: 'Co robi?',
                options: [
                    { pl: 'uśmiecha', da: 'smiler' },
                    { pl: 'cieszy', da: 'glæder sig' },
                    { pl: 'śpieszy', da: 'skynder sig' },
                ],
            },
            {
                role: 'clitic',
                qDa: 'Småord',
                qPl: 'Czy / się?',
                options: [
                    { pl: 'się', da: '(sig)' },
                ],
            },
            {
                role: 'frame',
                qDa: 'Hvornår / Hvor?',
                qPl: 'Kiedy / Gdzie?',
                options: [
                    { pl: 'rano na ulicy.', da: 'om morgenen på gaden.' },
                    { pl: 'w drodze do pracy.', da: 'på vej på arbejde.' },
                    { pl: 'w słoneczny dzień.', da: 'på en solskinsdag.' },
                ],
            },
        ],
    },
    spoergsmaal_adj: {
        titleDa: 'Byg spørgsmålet med "Czy" + cykeltype BAGVED',
        titlePl: 'Zbuduj pytanie z "Czy" + typ roweru PO rzeczowniku',
        noteDa: 'Sæt <strong>Czy</strong> forrest uden ombytning af subjekt og verbum - og læg mærke til at <strong>Hvilken slags? (cykeltype)</strong> står BAGVED <strong>rower</strong>!',
        notePl: 'Postaw "Czy" na początku bez inwersji, a przymiotnik klasyfikujący typ roweru po słowie "rower".',
        slots: [
            {
                role: 'clitic',
                qDa: 'Spørgsmål?',
                qPl: 'Czy?',
                options: [
                    { pl: 'Czy', da: '(Spørgeord)' },
                ],
            },
            {
                role: 'subj',
                qDa: 'Hvem?',
                qPl: 'Kto?',
                options: [
                    { pl: 'kobieta', da: 'kvinden' },
                    { pl: 'Anna', da: 'Anna' },
                    { pl: 'Marek', da: 'Marek' },
                ],
            },
            {
                role: 'verb',
                qDa: 'Hvad gør?',
                qPl: 'Co robi?',
                options: [
                    { pl: 'ma', da: 'har' },
                    { pl: 'wybiera', da: 'vælger' },
                    { pl: 'lubi', da: 'kan lide' },
                ],
            },
            {
                role: 'obj',
                qDa: 'Hvad?',
                qPl: 'Co?',
                options: [
                    { pl: 'rower', da: 'en cykel / cyklen' },
                ],
            },
            {
                role: 'adj',
                qDa: 'Hvilken slags? (EFTER!)',
                qPl: 'Jaki typ? (PO!)',
                options: [
                    { pl: 'miejski?', da: 'bycykel?' },
                    { pl: 'górski?', da: 'mountainbike?' },
                    { pl: 'elektryczny?', da: 'elcykel?' },
                ],
            },
        ],
    },
    ledsaetninger: {
        titleDa: 'Byg ledsætningen uden dansk inversion efter kommaet',
        titlePl: 'Zbuduj zdanie podrzędne bez inwersji po przecinku',
        noteDa: 'Skift frit i første felt (<strong>Kiedy / Jeśli / Chociaż</strong>) - læg mærke til at <strong>Hvem? (Subjekt)</strong> altid bliver foran <strong>Hvad gør? (Verbum)</strong> lige efter kommaet!',
        notePl: 'Zmieniaj zdanie na początku - po przecinku podmiot zawsze zostaje przed czasownikiem.',
        slots: [
            {
                role: 'frame',
                qDa: 'Hvornår / Hvis / Selvom?',
                qPl: 'Kiedy / Jeśli / Chociaż?',
                options: [
                    { pl: 'Kiedy pada deszcz,', da: 'Når det regner,' },
                    { pl: 'Jeśli jest zimno,', da: 'Hvis det er koldt,' },
                    { pl: 'Chociaż wieje wiatr,', da: 'Selvom det blæser,' },
                ],
            },
            {
                role: 'subj',
                qDa: 'Hvem? (før verbet!)',
                qPl: 'Kto?',
                options: [
                    { pl: 'kobieta', da: 'kvinden' },
                    { pl: 'Anna', da: 'Anna' },
                    { pl: 'Marek', da: 'Marek' },
                ],
            },
            {
                role: 'verb',
                qDa: 'Hvad gør?',
                qPl: 'Co robi?',
                options: [
                    { pl: 'jedzie', da: 'kører' },
                    { pl: 'wraca', da: 'vender hjem' },
                ],
            },
            {
                role: 'obj',
                qDa: 'Med hvad?',
                qPl: 'Czym?',
                options: [
                    { pl: 'tramwajem', da: 'med sporvogn' },
                    { pl: 'autobusem', da: 'med bus' },
                    { pl: 'rowerem', da: 'på cykel' },
                ],
            },
            {
                role: 'frame',
                qDa: 'Hvorhen?',
                qPl: 'Dokąd?',
                options: [
                    { pl: 'do pracy.', da: 'på arbejde.' },
                    { pl: 'do domu.', da: 'hjem.' },
                ],
            },
        ],
    },
};
