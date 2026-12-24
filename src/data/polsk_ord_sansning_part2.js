/**
 * Ord og min sansning af verden - Polsk (Del 2: Felter 7–12 + Præfiks-værksted)
 *
 * Kognitiv-semantisk model: kropslig kraft, rumlig retning, opmærksomhedslinse,
 * metafor, metonymi, meronymi og polske rumlige præfikser (w-, wy-, przy-, od-, prze-, do-).
 */

const wsjp = (word) => `https://wsjp.pl/szukaj/podstawowe/wyniki?szukaj=${encodeURIComponent(word)}`;

export const POLSK_ORD_FELTER_PART2 = [
    // =========================================================================
    // FELT 7: Stemme & samtale / Głos i rozmowa
    // =========================================================================
    {
        id: 'pl_ord_7',
        num: 7,
        titelDa: 'Stemme & samtale',
        titelPl: 'Głos i rozmowa',
        undertitelDa: 'Fra stille hvisken til høj råben - hvordan stemmen bærer i rummet',
        undertitelPl: 'Od cichego szeptu do głośnego krzyku - jak głos rozchodzi się w przestrzeni',
        skalaLabelDa: 'Lydstyrke & spændvidde (1 = helt tæt og svagt, 5 = fuld kraft ud i rummet)',
        skalaLabelPl: 'Siła głosu i zasięg (1 = cicho i blisko, 5 = pełna moc w przestrzeni)',
        vrimmelImg: 'assets/ord_felt7_stemme.jpg',
        vrimmelZones: [
            { lemma: 'szeptać', leftPct: 0, widthPct: 20, cueDa: 'Hvisker stille tæt ved øret', cuePl: 'Szepcze cicho do ucha' },
            { lemma: 'mówić', leftPct: 20, widthPct: 20, cueDa: 'Taler klart og roligt', cuePl: 'Mówi spokojnie i wyraźnie' },
            { lemma: 'rozmawiać', leftPct: 40, widthPct: 20, cueDa: 'Samtaler frem og tilbage', cuePl: 'Rozmawiają ze sobą w dialogu' },
            { lemma: 'opowiadać', leftPct: 60, widthPct: 20, cueDa: 'Folder en historie ud for andre', cuePl: 'Opowiada historię słuchaczom' },
            { lemma: 'krzyczeć', leftPct: 80, widthPct: 20, cueDa: 'Råber med fuld stemmekraft', cuePl: 'Krzyczy z pełną siłą głosu' }
        ],
        hvorforDa: 'På polsk vælger man ikke bare ét ord for at "snakke". Valget viser både <strong>lydstyrken</strong>, <strong>retningen</strong> (til én person, frem og tilbage mellem to, eller ud i et helt rum) og om du bygger en sammenhængende historie op.',
        hvorforPl: 'W języku polskim wybór czasownika mowy pokazuje nie tylko <strong>głośność</strong>, ale też <strong>kierunek komunikacji</strong> - cichy szept do ucha, wymianę zdań w dwie strony, budowanie opowieści lub krzyk na cały pokój.',
        ord: [
            {
                lemma: 'szeptać',
                aspektPar: 'szeptać (NDK) / szepnąć (DK)',
                daGloss: 'hviske',
                kraft: 1,
                retning: 'ud',
                linse: 'punkt',
                ikonLabelDa: 'Stille luftstrøm',
                ikonLabelPl: 'Cichy szept',
                ankerPl: 'Marek szepcze coś cicho do ucha kolegi.',
                ankerDa: 'Marek hvisker noget stille i sin vens øre.',
                ordbog: {
                    metaforDa: 'Stemmen skrues ned til ren luft for at beskytte et hemmeligt rum mellem to personer.',
                    metaforPl: 'Głos ściszony niemal do samego oddechu, tworzący zamkniętą, prywatną przestrzeń.',
                    metonymiDa: 'Tæt fysisk afstand, hemmeligheder, bibliotek eller et sovende barn.',
                    metonymiPl: 'Bliskość fizyczna, tajemnica, biblioteka lub śpiące dziecko.',
                    meronymiDa: 'Læber + let luftstrøm uden stemmebånd + kort afstand til modtagerens øre.',
                    meronymiPl: 'Usta + lekki strumień powietrza bez wibracji głosu + mały dystans do ucha.',
                    wsjpUrl: wsjp('szeptać')
                }
            },
            {
                lemma: 'mówić',
                aspektPar: 'mówić (NDK) / powiedzieć (DK)',
                daGloss: 'tale / sige',
                kraft: 2,
                retning: 'ud',
                linse: 'smal',
                ikonLabelDa: 'Klar stemme ud',
                ikonLabelPl: 'Zwykła mowa',
                ankerPl: 'Anna mówi powoli i bardzo wyraźnie po polsku.',
                ankerDa: 'Anna taler langsomt og meget tydeligt på polsk.',
                ordbog: {
                    metaforDa: 'At sende tanker ud som hørbare ord i en jævn, kontrolleret strøm.',
                    metaforPl: 'Przekazywanie myśli na zewnątrz w postaci wyraźnych, uporządkowanych słów.',
                    metonymiDa: 'Daglig besked, sprogfærdighed ("mówić po polsku") og tydelig udtale.',
                    metonymiPl: 'Codzienny komunikat, znajomość języka („mówić po polsku”) i wyraźna wymowa.',
                    meronymiDa: 'Afsender + klar stemme + sproglig besked i én hovedretning.',
                    meronymiPl: 'Nadawca + wyraźny głos + treść językowa kierowana do słuchacza.',
                    wsjpUrl: wsjp('mówić')
                }
            },
            {
                lemma: 'rozmawiać',
                aspektPar: 'rozmawiać (NDK) / porozmawiać (DK)',
                daGloss: 'samtale / snakke sammen',
                kraft: 3,
                retning: 'neutral',
                linse: 'bred',
                ikonLabelDa: 'Frem og tilbage',
                ikonLabelPl: 'Wymiana zdań',
                ankerPl: 'Rozmawiamy przy kawie o naszych planach na weekend.',
                ankerDa: 'Vi snakker over en kop kaffe om vores planer for weekenden.',
                ordbog: {
                    metaforDa: 'Ord bevæger sig som en bold frem og tilbage mellem to eller flere mennesker.',
                    metaforPl: 'Słowa krążą w obie strony jak w dialogu - nikt nie jest tylko słuchaczem.',
                    metonymiDa: 'Kaffebord, telefonopkald, møde og gensidig kontakt.',
                    metonymiPl: 'Spotkanie przy kawie, rozmowa telefoniczna, dialog i wzajemny kontakt.',
                    meronymiDa: 'To eller flere stemmer + skiftevis tale og lytten + fælles emne.',
                    meronymiPl: 'Co najmniej dwie osoby + naprzemienne mówienie i słuchanie + wspólny temat.',
                    wsjpUrl: wsjp('rozmawiać')
                }
            },
            {
                lemma: 'opowiadać',
                aspektPar: 'opowiadać (NDK) / opowiedzieć (DK)',
                daGloss: 'fortælle',
                kraft: 4,
                retning: 'ud',
                linse: 'bred',
                ikonLabelDa: 'Folde en historie ud',
                ikonLabelPl: 'Rozwijanie historii',
                ankerPl: 'Dziadek opowiada wnukom o swojej podróży nad morze.',
                ankerDa: 'Bedstefar fortæller børnebørnene om sin rejse til havet.',
                ordbog: {
                    metaforDa: 'At rulle en hel film eller række af billeder ud med stemmen, så lytteren kan se det for sig.',
                    metaforPl: 'Rozwijanie ciągu obrazów i zdarzeń słowami, aby słuchacz mógł je sobie wyobrazić.',
                    metonymiDa: 'Rejseminder, eventyr, vittigheder og aftensnak i sofaen.',
                    metonymiPl: 'Wspomnienia z podróży, bajki, żarty i wieczorne rozmowy.',
                    meronymiDa: 'Fortæller + tidsforløb (begyndelse, midte, slutning) + lyttende publikum.',
                    meronymiPl: 'Opowiadający + ciąg zdarzeń w czasie + uwaga słuchaczy.',
                    wsjpUrl: wsjp('opowiadać')
                }
            },
            {
                lemma: 'krzyczeć',
                aspektPar: 'krzyczeć (NDK) / krzyknąć (DK)',
                daGloss: 'råbe / skrige',
                kraft: 5,
                retning: 'ud',
                linse: 'bred',
                ikonLabelDa: 'Fuld lydbølge',
                ikonLabelPl: 'Głośny krzyk',
                ankerPl: 'Dzieci krzyczą z radości na placu zabaw.',
                ankerDa: 'Børnene råber af glæde på legepladsen.',
                ordbog: {
                    metaforDa: 'Stemmen eksploderer ud i hele rummet for at bryde gennem støj, afstand eller stærke følelser.',
                    metaforPl: 'Gwałtowny wyrzut głosu w przestrzeń, przebijający hałas, dystans lub silne emocje.',
                    metonymiDa: 'Advarsel i trafikken, vrede, begejstring på stadion eller leg udendørs.',
                    metonymiPl: 'Ostrzeżenie, złość, radość na boisku lub zabawa na podwórku.',
                    meronymiDa: 'Fuld lungekraft + spændte stemmebånd + maksimal rækkevidde i rummet.',
                    meronymiPl: 'Pełna siła płuc + napięte struny głosowe + maksymalny zasięg dźwięku.',
                    wsjpUrl: wsjp('krzyczeć')
                }
            }
        ],
        sporjagt: [
            {
                promptDa: 'Vælg det verbum, der passer til situationen i rummet:',
                promptPl: 'Wybierz czasownik najlepiej pasujący do sytuacji:',
                sentencePl: 'W bibliotece jest zupełnie cicho, więc Marta ____ do koleżanki, żeby nikomu nie przeszkadzać.',
                options: ['krzyczy', 'szepcze', 'opowiada'],
                correct: 1,
                targetLemma: 'szeptać',
                feedbackDa: '<strong>szeptać</strong> = hviske. Når det er helt stille på biblioteket, skruer man stemmen helt ned til luft. (cicho = stille, przeszkadzać = forstyrre)',
                feedbackPl: '<strong>szeptać</strong> oznacza mówić bardzo cicho, bez przeszkadzania innym osobom w bibliotece.'
            },
            {
                promptDa: 'Vælg det rigtige verbum om sprog og tydelig udtale:',
                promptPl: 'Wybierz właściwy czasownik:',
                sentencePl: 'Mój sąsiad ____ płynnie po polsku i po duńsku.',
                options: ['mówi', 'krzyczy', 'szepcze'],
                correct: 0,
                targetLemma: 'mówić',
                feedbackDa: '<strong>mówić</strong> bruges om selve det at tale et sprog tydeligt og neutralt. (sąsiad = nabo, płynnie = flydende)',
                feedbackPl: 'Czasownika <strong>mówić</strong> używamy, gdy określamy znajomość języka: <em>mówić po polsku</em>.'
            },
            {
                promptDa: 'Her går ordene frem og tilbage mellem to venner:',
                promptPl: 'Tu dwie osoby wymieniają się zdaniami:',
                sentencePl: 'Od godziny siedzimy w kawiarni i ____ o nowej pracy.',
                options: ['krzyczymy', 'szepczemy', 'rozmawiamy'],
                correct: 2,
                targetLemma: 'rozmawiać',
                feedbackDa: '<strong>rozmawiać</strong> = samtale / snakke sammen (to-vejs dialog med <em>o</em> + lokativ). (kawiarnia = café, praca = arbejde)',
                feedbackPl: '<strong>rozmawiać</strong> podkreśla dwustronną wymianę zdań między ludźmi.'
            },
            {
                promptDa: 'En person folder en hel rejsehistorie ud for de andre:',
                promptPl: 'Jedna osoba rozwija dłuższą historię dla słuchaczy:',
                sentencePl: 'Wieczorem Piotr ciekawie ____ o swojej wyprawie w góry.',
                options: ['opowiada', 'szepcze', 'krzyczy'],
                correct: 0,
                targetLemma: 'opowiadać',
                feedbackDa: '<strong>opowiadać</strong> = fortælle en sammenhængende historie med detaljer og forløb. (wyprawa = tur/ekspedition, góry = bjerge)',
                feedbackPl: '<strong>opowiadać</strong> oznacza przedstawiać dłuższą historię krok po kroku.'
            },
            {
                promptDa: 'Der er larm og fare - stemmen skal helt ud i rummet:',
                promptPl: 'Jest hałas i trzeba użyć pełnej siły głosu:',
                sentencePl: 'Uważaj, jedzie samochód! - ____ głośno przechodzień z drugiej strony ulicy.',
                options: ['szepcze', 'rozmawia', 'krzyczy'],
                correct: 2,
                targetLemma: 'krzyczeć',
                feedbackDa: '<strong>krzyczeć</strong> = råbe / skrige med fuld lydstyrke på tværs af gaden. (uważaj = pas på, przechodzień = forbipasserende)',
                feedbackPl: '<strong>krzyczeć</strong> oddaje maksymalną siłę głosu potrzebną na odległość.'
            }
        ]
    },

    // =========================================================================
    // FELT 8: Bevægelse i rummet / Ruch w przestrzeni
    // =========================================================================
    {
        id: 'pl_ord_8',
        num: 8,
        titelDa: 'Bevægelse i rummet',
        titelPl: 'Ruch w przestrzeni',
        undertitelDa: 'Fra rolig slentretur til hurtigt løb og kørsel - tempo, retning og transportmiddel',
        undertitelPl: 'Od spokojnego spaceru po szybki bieg i jazdę - tempo, kierunek i środek transportu',
        skalaLabelDa: 'Fart & fremdrift (1 = rolig rundtur, 5 = høj fart med køretøj)',
        skalaLabelPl: 'Prędkość i dynamika ruchu (1 = spokojny spacer, 5 = szybka jazda pojazdem)',
        vrimmelImg: 'assets/ord_felt8_bevaegelse.jpg',
        vrimmelZones: [
            { lemma: 'spacerować', leftPct: 0, widthPct: 20, cueDa: 'Slentrer roligt uden hastværk', cuePl: 'Spokojnie spaceruje bez pośpiechu' },
            { lemma: 'chodzić', leftPct: 20, widthPct: 20, cueDa: 'Går omkring / fast vane til fods', cuePl: 'Chodzi regularnie lub w różnych kierunkach' },
            { lemma: 'iść', leftPct: 40, widthPct: 20, cueDa: 'Går målrettet i én retning nu', cuePl: 'Idzie w jednym kierunku właśnie teraz' },
            { lemma: 'biec', leftPct: 60, widthPct: 20, cueDa: 'Løber hurtigt fremad', cuePl: 'Biegnie szybko do przodu' },
            { lemma: 'jechać', leftPct: 80, widthPct: 20, cueDa: 'Kører med køretøj i høj fart', cuePl: 'Jedzie pojazdem z dużą prędkością' }
        ],
        hvorforDa: 'Polsk skelner skarpt mellem <strong>hvordan</strong> du bevæger dig (til fods vs. med køretøj) og <strong>mønstret</strong> i bevægelsen: om du bevæger dig i én lige linje mod et mål lige nu (<em>iść</em>), eller går frem og tilbage / som fast vane (<em>chodzić</em>).',
        hvorforPl: 'Polszczyzna wyraźnie odróżnia <strong>sposób poruszania się</strong> (pieszo czy pojazdem) oraz <strong>charakter ruchu</strong>: jednokierunkowy ruch w tej chwili (<em>iść</em>) od ruchu powtarzalnego lub wielokierunkowego (<em>chodzić</em>).',
        ord: [
            {
                lemma: 'spacerować',
                aspektPar: 'spacerować (NDK) / pospacerować (DK)',
                daGloss: 'slentre / gå tur',
                kraft: 1,
                retning: 'neutral',
                linse: 'bred',
                ikonLabelDa: 'Rolig rundtur',
                ikonLabelPl: 'Spokojny spacer',
                ankerPl: 'W niedzielę chętnie spacerujemy po parku.',
                ankerDa: 'Om søndagen går vi gerne en rolig tur i parken.',
                ordbog: {
                    metaforDa: 'Bevægelsen er selve målet - kroppen flyder uden hastværk gennem landskabet.',
                    metaforPl: 'Sam ruch jest celem - ciało płynie bez pośpiechu przez otwartą przestrzeń.',
                    metonymiDa: 'Søndagstur, parksti, frisk luft og afslappede skridt.',
                    metonymiPl: 'Niedzielne popołudnie, parkowa alejka, świeże powietrze i relaks.',
                    meronymiDa: 'Lette skridt + lavt tempo + ingen fast slutdestination.',
                    meronymiPl: 'Powolne kroki + niskie tempo + brak sztywnego celu drogi.',
                    wsjpUrl: wsjp('spacerować')
                }
            },
            {
                lemma: 'chodzić',
                aspektPar: 'chodzić (NDK - gentagen) / pójść (DK)',
                daGloss: 'gå (ofte / omkring)',
                kraft: 2,
                retning: 'neutral',
                linse: 'bred',
                ikonLabelDa: 'Flere retninger / vane',
                ikonLabelPl: 'Ruch wielokierunkowy',
                ankerPl: 'Codziennie chodzę pieszo do pracy.',
                ankerDa: 'Hver dag går jeg til fods på arbejde.',
                ordbog: {
                    metaforDa: 'Et kendt spor, du træder igen og igen, eller en bevægelse i flere retninger inden for et område.',
                    metaforPl: 'Powtarzalna ścieżka albo swobodne krążenie w różnych kierunkach.',
                    metonymiDa: 'Daglige rutiner, skolegang ("chodzić do szkoły") og at gå rundt i en butik.',
                    metonymiPl: 'Codzienna rutyna, uczęszczanie do szkoły lub krążenie po sklepie.',
                    meronymiDa: 'Gentagne skridt + frem-og-tilbage-mønster + vane over tid.',
                    meronymiPl: 'Powtarzające się kroki + trasa tam i z powrotem + regularność.',
                    wsjpUrl: wsjp('chodzić')
                }
            },
            {
                lemma: 'iść',
                aspektPar: 'iść (NDK - én retning nu) / pójść (DK)',
                daGloss: 'gå (på vej nu)',
                kraft: 3,
                retning: 'ud',
                linse: 'smal',
                ikonLabelDa: 'Lige pil til fods',
                ikonLabelPl: 'Kierunek pieszo',
                ankerPl: 'Teraz idę prosto na dworzec kolejowy.',
                ankerDa: 'Nu går jeg direkte hen til togstationen.',
                ordbog: {
                    metaforDa: 'En ret pil fra her til et konkret mål lige nu - ét skridt foran det næste.',
                    metaforPl: 'Prosta strzałka prowadząca z punktu A do konkretnego celu w tej chwili.',
                    metonymiDa: 'Afsted nu, kurs mod et møde, en butik eller et busstoppested.',
                    metonymiPl: 'Droga w tej chwili, konkretny cel i wyraźny kierunek marszu.',
                    meronymiDa: 'Fødder i jævn rytme + fast sigtepunkt + nutidig bevægelse i én retning.',
                    meronymiPl: 'Rytmiczne kroki + jeden kierunek + ruch odbywający się teraz.',
                    wsjpUrl: wsjp('iść')
                }
            },
            {
                lemma: 'biec',
                aspektPar: 'biec (NDK - én retning nu) / pobiec (DK)',
                daGloss: 'løbe',
                kraft: 4,
                retning: 'ud',
                linse: 'punkt',
                ikonLabelDa: 'Hurtigt afsæt',
                ikonLabelPl: 'Szybki bieg',
                ankerPl: 'Tomasz biegnie szybko na ostatni autobus.',
                ankerDa: 'Tomasz løber hurtigt efter den sidste bus.',
                ordbog: {
                    metaforDa: 'Kroppen læner sig frem og kaster sig gennem luften mellem hvert skridt for at vinde tid.',
                    metaforPl: 'Ciało pochyla się do przodu i w krótkich skokach pokonuje dystans z dużą prędkością.',
                    metonymiDa: 'Travlt på vej til bussen, sportstræning, puls og forpustet vejrtrækning.',
                    metonymiPl: 'Pośpiech na autobus, trening sportowy, przyspieszony oddech.',
                    meronymiDa: 'Kraftigt fraspark + kort svævefase + højt tempo mod et mål.',
                    meronymiPl: 'Mocne odbicie stopy + faza lotu + wysoka prędkość do przodu.',
                    wsjpUrl: wsjp('biec')
                }
            },
            {
                lemma: 'jechać',
                aspektPar: 'jechać (NDK - én retning nu) / pojechać (DK)',
                daGloss: 'køre / rejse',
                kraft: 5,
                retning: 'ud',
                linse: 'smal',
                ikonLabelDa: 'Hjul og høj fart',
                ikonLabelPl: 'Jazda pojazdem',
                ankerPl: 'Jutro jedziemy pociągiem do Gdańska.',
                ankerDa: 'I morgen kører vi med tog til Gdańsk.',
                ordbog: {
                    metaforDa: 'Et køretøj overtager kroppens arbejde og bærer dig over lange afstande på hjul eller skinner.',
                    metaforPl: 'Pojazd przejmuje wysiłek mięśni i przenosi człowieka na duże odległości.',
                    metonymiDa: 'Bil, tog, cykel, sporvogn, motorvej og by-til-by-rejse.',
                    metonymiPl: 'Samochód, pociąg, rower, tramwaj i podróż między miastami.',
                    meronymiDa: 'Passager eller fører + køretøj (hjul/motor) + længere strækning mod et mål.',
                    meronymiPl: 'Pasażer lub kierowca + pojazd na kołach + wyraźny kierunek podróży.',
                    wsjpUrl: wsjp('jechać')
                }
            }
        ],
        sporjagt: [
            {
                promptDa: 'En rolig tur uden travlhed og uden fast mål:',
                promptPl: 'Spokojny ruch bez pośpiechu i bez konkretnego celu:',
                sentencePl: 'Po obiedzie lubimy powoli ____ wzdłuż plaży.',
                options: ['biec', 'spacerować', 'jechać'],
                correct: 1,
                targetLemma: 'spacerować',
                feedbackDa: '<strong>spacerować</strong> = slentre / gå tur i roligt tempo. (po obiedzie = efter middag, wzdłuż plaży = langs stranden)',
                feedbackPl: '<strong>spacerować</strong> oznacza iść powoli dla przyjemności i odpoczynku.'
            },
            {
                promptDa: 'Det handler om en fast vane hver eneste uge:',
                promptPl: 'Tu chodzi o stały, powtarzający się nawyk:',
                sentencePl: 'Dwa razy w tygodniu ____ pieszo na kurs języka polskiego.',
                options: ['chodzę', 'idę', 'jadę'],
                correct: 0,
                targetLemma: 'chodzić',
                feedbackDa: '<strong>chodzić</strong> bruges om gentagne vaner til fods ("dwa razy w tygodniu" = to gange om ugen).',
                feedbackPl: 'Gdy czynność powtarza się regularnie (<em>dwa razy w tygodniu</em>), wybieramy <strong>chodzić</strong>.'
            },
            {
                promptDa: 'Bevægelsen sker lige nu i én direkte retning til fods:',
                promptPl: 'Ruch odbywa się właśnie teraz w jednym kierunku pieszo:',
                sentencePl: 'Przepraszam, spieszę się - właśnie ____ do lekarza.',
                options: ['chodzę', 'spaceruję', 'idę'],
                correct: 2,
                targetLemma: 'iść',
                feedbackDa: '<strong>iść</strong> (jeg går = <em>idę</em>) viser en konkret bevægelse i én retning lige nu (<em>właśnie</em> = lige nu).',
                feedbackPl: '<strong>iść</strong> opisuje jednorazowy ruch pieszo w konkretnym kierunku w tej chwili.'
            },
            {
                promptDa: 'Der er kun to minutter tilbage - tempoet skal helt op til fods:',
                promptPl: 'Zostały tylko dwie minuty - trzeba przyspieszyć pieszo:',
                sentencePl: 'Autobus już stoi na przystanku, więc Kasia ____ ile sił w nogach!',
                options: ['biegnie', 'spaceruje', 'chodzi'],
                correct: 0,
                targetLemma: 'biec',
                feedbackDa: '<strong>biec</strong> (hun løber = <em>biegnie</em>) bruges når man sætter i løb for at nå noget. (przystanek = stoppested)',
                feedbackPl: '<strong>biec</strong> oznacza bardzo szybkie poruszanie się pieszo.'
            },
            {
                promptDa: 'Rejsen foregår med tog - husk polsk skelner mellem ben og køretøj:',
                promptPl: 'Podróż odbywa się pociągiem - wybierz właściwy czasownik:',
                sentencePl: 'W sobotę ____ samochodem do Krakowa.',
                options: ['idziemy', 'jedziemy', 'biegniemy'],
                correct: 1,
                targetLemma: 'jechać',
                feedbackDa: '<strong>jechać</strong> (vi kører = <em>jedziemy</em>) bruges altid ved bil, tog, bus og cykel. (samochodem = i bil)',
                feedbackPl: 'Z pojazdami (<em>samochodem, pociągiem, rowerem</em>) zawsze używamy czasownika <strong>jechać</strong>.'
            }
        ]
    },

    // =========================================================================
    // FELT 9: Kropsstilling & balance / Pozycja ciała
    // =========================================================================
    {
        id: 'pl_ord_9',
        num: 9,
        titelDa: 'Kropsstilling & balance',
        titelPl: 'Pozycja ciała',
        undertitelDa: 'Fra fuld afspænding til opret balance mod tyngdekraften',
        undertitelPl: 'Od pełnego rozluźnienia do wyprostowanej postawy wobec grawitacji',
        skalaLabelDa: 'Kropslig spænding (1 = helt afspændt, 5 = fuldt opret mod tyngdekraften)',
        skalaLabelPl: 'Napięcie i pionizacja ciała (1 = pełny relaks, 5 = pełny pion na nogach)',
        vrimmelImg: 'assets/polsk_ord_felt9_kropsstilling.jpg',
        vrimmelZones: [
            { lemma: 'odpoczywać', leftPct: 0, widthPct: 20, cueDa: 'Hviler og genoplader helt afspændt', cuePl: 'Odpoczywa i regeneruje siły' },
            { lemma: 'leżeć', leftPct: 20, widthPct: 20, cueDa: 'Ligger vandret udstrakt', cuePl: 'Leży poziomo na podłożu' },
            { lemma: 'opierać się', leftPct: 40, widthPct: 20, cueDa: 'Læner vægten mod en støtteflade', cuePl: 'Opiera się o ścianę lub barierkę' },
            { lemma: 'siedzieć', leftPct: 60, widthPct: 20, cueDa: 'Sidder stabilt med oprejst ryg', cuePl: 'Siedzi stabilnie na krześle' },
            { lemma: 'stać', leftPct: 80, widthPct: 20, cueDa: 'Står helt opret i lodret balance', cuePl: 'Stoi prosto w pełnym pionie' }
        ],
        hvorforDa: 'Vores måde at beskrive ro og hvile på begynder i <strong>tyngdekraften</strong>. Jo mere kroppen rejser sig fra vandret til lodret, jo mere muskelarbejde holder balancen - og det spejler sig direkte i de polske kropsverber.',
        hvorforPl: 'Czasowniki pozycji ciała układają się wzdłuż <strong>osi grawitacji</strong>: od całkowitego rozluźnienia i pozycji poziomej, przez podparcie, aż po utrzymywanie pionu na własnych nogach.',
        ord: [
            {
                lemma: 'odpoczywać',
                aspektPar: 'odpoczywać (NDK) / odpocząć (DK)',
                daGloss: 'hvile sig',
                kraft: 1,
                retning: 'ind',
                linse: 'bred',
                ikonLabelDa: 'Genoplade energi',
                ikonLabelPl: 'Regeneracja sił',
                ankerPl: 'Po długim dniu pracy odpoczywam w fotelu.',
                ankerDa: 'Efter en lang arbejdsdag hviler jeg mig i lænestolen.',
                ordbog: {
                    metaforDa: 'Kroppen lukker for udadgående anstrengelse og trækker kræfterne ind for at fylde batteriet op.',
                    metaforPl: 'Zatrzymanie wysiłku i zbieranie sił do środka po zmęczeniu.',
                    metonymiDa: 'Weekend, ferie, lukkede øjne, stilhed og pusterum.',
                    metonymiPl: 'Weekend, urlop, cisza, chwila przerwy i ulga dla ciała.',
                    meronymiDa: 'Afspændte muskler + rolig vejrtrækning + pause fra aktivitet.',
                    meronymiPl: 'Rozluźnione mięśnie + spokojny oddech + przerwa w działaniu.',
                    wsjpUrl: wsjp('odpoczywać')
                }
            },
            {
                lemma: 'leżeć',
                aspektPar: 'leżeć (NDK) / poleżeć (DK)',
                daGloss: 'ligge',
                kraft: 2,
                retning: 'neutral',
                linse: 'bred',
                ikonLabelDa: 'Vandret flade',
                ikonLabelPl: 'Pozycja pozioma',
                ankerPl: 'Kot leży spokojnie na ciepłym dywanie.',
                ankerDa: 'Katten ligger roligt på det varme tæppe.',
                ordbog: {
                    metaforDa: 'Hele kroppens vægt hviler fladt udstrakt mod underlaget uden modstand mod tyngdekraften.',
                    metaforPl: 'Cały ciężar ciała spoczywa poziomo na podłożu bez walki z grawitacją.',
                    metonymiDa: 'Seng, sofa, strandhåndklæde, søvn og flade ting på et bord.',
                    metonymiPl: 'Łóżko, kanapa, koc na plaży oraz płaskie przedmioty na stole.',
                    meronymiDa: 'Vandret krop + bred kontaktflade mod underlag + minimal muskelspænding.',
                    meronymiPl: 'Poziomy układ ciała + pełne podparcie + brak napięcia nóg.',
                    wsjpUrl: wsjp('leżeć')
                }
            },
            {
                lemma: 'opierać się',
                aspektPar: 'opierać się (NDK) / oprzeć się (DK)',
                daGloss: 'læne sig op ad',
                kraft: 3,
                retning: 'ind',
                linse: 'smal',
                ikonLabelDa: 'Skæv støtte mod væg',
                ikonLabelPl: 'Oparcie o punkt',
                ankerPl: 'Jan opiera się plecami o chłodną ścianę.',
                ankerDa: 'Jan læner sig med ryggen op ad den kølige væg.',
                ordbog: {
                    metaforDa: 'Kroppen deler sin vægt med en væg, et gelænder eller et bord - halvvejs mellem hvile og oprejsthed.',
                    metaforPl: 'Przeniesienie części ciężaru ciała na ścianę, poręcz lub stół.',
                    metonymiDa: 'Væg, altangelænder, vindueskarm - og i overført betydning: at støtte sig til et argument.',
                    metonymiPl: 'Ściana, barierka, parapet - a przenośnie także opieranie się na faktach.',
                    meronymiDa: 'Skrå kropsvinkel + kontaktpunkt (ryg/albue) + fast støtteflade.',
                    meronymiPl: 'Lekki skos ciała + punkt styku (plecy, łokieć) + stabilna podpora.',
                    wsjpUrl: wsjp('opierać się')
                }
            },
            {
                lemma: 'siedzieć',
                aspektPar: 'siedzieć (NDK) / posiedzieć (DK)',
                daGloss: 'sidde',
                kraft: 4,
                retning: 'neutral',
                linse: 'smal',
                ikonLabelDa: 'Bøjet og stabil',
                ikonLabelPl: 'Pozycja siedząca',
                ankerPl: 'Siedzimy razem przy dużym stole w kuchni.',
                ankerDa: 'Vi sidder sammen ved det store bord i køkkenet.',
                ordbog: {
                    metaforDa: 'Overkroppen er oprejst og klar til fokus, mens underkroppen hviler på et sæde.',
                    metaforPl: 'Góra ciała jest w pionie i gotowa do działania, a ciężar spoczywa na siedzisku.',
                    metonymiDa: 'Stol, skrivebord, måltid, klasseværelse og togsæde.',
                    metonymiPl: 'Krzesło, biurko, wspólny posiłek, klasa i miejsce w pociągu.',
                    meronymiDa: 'Bøjede hofter og knæ + oprejst ryg + støtte under sædet.',
                    meronymiPl: 'Zgięte kolana + wyprostowany tułów + podparcie na krześle.',
                    wsjpUrl: wsjp('siedzieć')
                }
            },
            {
                lemma: 'stać',
                aspektPar: 'stać (NDK) / postać (DK)',
                daGloss: 'stå',
                kraft: 5,
                retning: 'ud',
                linse: 'punkt',
                ikonLabelDa: 'Fuld lodret balance',
                ikonLabelPl: 'Pełny pion',
                ankerPl: 'Pasażerowie stoją na peronie i czekają na pociąg.',
                ankerDa: 'Passagererne står på perronen og venter på toget.',
                ordbog: {
                    metaforDa: 'Kroppen rejser sig som en lodret søjle direkte mod tyngdekraften - klar til at handle eller gå.',
                    metaforPl: 'Ciało tworzy pionową kolumnę na własnych stopach - pełna gotowość do ruchu.',
                    metonymiDa: 'Kø, perron, oprejst holdning og ting der står på ben eller bund (kop, lampe, hus).',
                    metonymiPl: 'Kolejka, peron, wyprostowana sylwetka oraz przedmioty z podstawą (kubek, dom).',
                    meronymiDa: 'Begge fødder på jorden + strakte ben + aktiv kernemuskulatur i balance.',
                    meronymiPl: 'Stopy na podłożu + wyprostowane nogi + aktywna równowaga w pionie.',
                    wsjpUrl: wsjp('stać')
                }
            }
        ],
        sporjagt: [
            {
                promptDa: 'Kroppen er træt og har brug for at samle kræfter igen:',
                promptPl: 'Ciało jest zmęczone i potrzebuje regeneracji:',
                sentencePl: 'Po całym tygodniu nauki wreszcie ____ w domu.',
                options: ['stoję', 'odpoczywam', 'opieram się'],
                correct: 1,
                targetLemma: 'odpoczywać',
                feedbackDa: '<strong>odpoczywać</strong> = hvile sig og genoplade kræfterne efter anstrengelse. (nauka = studie/læsning, wreszcie = endelig)',
                feedbackPl: '<strong>odpoczywać</strong> oznacza regenerować siły po wysiłku.'
            },
            {
                promptDa: 'Hele kroppen er strakt vandret ud på underlaget:',
                promptPl: 'Całe ciało jest rozciągnięte poziomo:',
                sentencePl: 'Jestem przeziębiony, więc dzisiaj ____ pod ciepłym kocem.',
                options: ['stoję', 'siedzę', 'leżę'],
                correct: 2,
                targetLemma: 'leżeć',
                feedbackDa: '<strong>leżeć</strong> = ligge vandret (fx under et varmt tæppe, <em>pod ciepłym kocem</em>). (przeziębiony = forkølet)',
                feedbackPl: '<strong>leżeć</strong> opisuje pozycję poziomą, np. w łóżku lub pod kocem.'
            },
            {
                promptDa: 'En person tager en del af vægten af ved at støtte mod rækværket:',
                promptPl: 'Osoba przenosi część ciężaru ciała na barierkę:',
                sentencePl: 'Zosia ____ łokciami o parapet i patrzy na deszcz.',
                options: ['opiera się', 'leży', 'odpoczywa'],
                correct: 0,
                targetLemma: 'opierać się',
                feedbackDa: '<strong>opierać się o + akkusativ</strong> = læne sig op ad noget (<em>o parapet</em> = op ad vindueskarmen). (łokieć = albue)',
                feedbackPl: '<strong>opierać się o coś</strong> oznacza podeprzeć ciało o ścianę, stół lub parapet.'
            },
            {
                promptDa: 'Overkroppen er oprejst ved bordet på en stol:',
                promptPl: 'Góra ciała jest wyprostowana na krześle przy stole:',
                sentencePl: 'Wszyscy goście już ____ przy stole i czekają na kolację.',
                options: ['leżą', 'siedzą', 'opierają się'],
                correct: 1,
                targetLemma: 'siedzieć',
                feedbackDa: '<strong>siedzieć</strong> = sidde (ved bordet = <em>przy stole</em>). (goście = gæster, kolacja = aftensmad)',
                feedbackPl: 'Przy stole na krzesłach zazwyczaj <strong>siedzimy</strong>.'
            },
            {
                promptDa: 'Der er ingen ledige sæder - kroppen holder sig selv oppe i lodret balance:',
                promptPl: 'Nie ma wolnych miejsc - trzeba utrzymać ciało w pionie:',
                sentencePl: 'W tramwaju jest tłok, więc całą drogę ____ przy drzwiach.',
                options: ['leżę', 'odpoczywam', 'stoję'],
                correct: 2,
                targetLemma: 'stać',
                feedbackDa: '<strong>stać</strong> = stå op på egne ben i sporvognen. (tłok = trængsel, przy drzwiach = ved døren)',
                feedbackPl: 'Gdy brakuje miejsc siedzących, <strong>stoimy</strong> na własnych nogach.'
            }
        ]
    },

    // =========================================================================
    // FELT 10: Kraft & håndtering / Siła i ruch rzeczy
    // =========================================================================
    {
        id: 'pl_ord_10',
        num: 10,
        titelDa: 'Kraft & håndtering',
        titelPl: 'Siła i ruch rzeczy',
        undertitelDa: 'Tryk, træk, skub, løft og kast - når hånden ændrer tingenes bevægelse',
        undertitelPl: 'Nacisk, ciągnięcie, pchanie, podnoszenie i rzut - jak ręka przekazuje siłę',
        skalaLabelDa: 'Fysisk kraft & retning (1 = let fingertryk, 5 = fuldt kast ud i luften)',
        skalaLabelPl: 'Siła fizyczna i rozmach (1 = lekki nacisk palcem, 5 = mocny rzut w przestrzeń)',
        vrimmelImg: 'assets/polsk_ord_felt10_kraft.jpg',
        vrimmelZones: [
            { lemma: 'naciskać', leftPct: 0, widthPct: 20, cueDa: 'Trykker på en knap i ét punkt', cuePl: 'Naciska przycisk palcem' },
            { lemma: 'ciągnąć', leftPct: 20, widthPct: 20, cueDa: 'Trækker noget ind mod kroppen', cuePl: 'Ciągnie przedmiot do siebie' },
            { lemma: 'pchać', leftPct: 40, widthPct: 20, cueDa: 'Skubber fremad væk fra kroppen', cuePl: 'Pcha ciężar od siebie' },
            { lemma: 'podnosić', leftPct: 60, widthPct: 20, cueDa: 'Løfter lodret op mod tyngdekraften', cuePl: 'Podnosi ciężar pionowo w górę' },
            { lemma: 'rzucać', leftPct: 80, widthPct: 20, cueDa: 'Kaster i en bue gennem luften', cuePl: 'Rzuca przedmiot w powietrze' }
        ],
        hvorforDa: 'Hvert af disse fem polske verber har en helt klar <strong>kraftpil</strong>: ind mod en knap (<em>naciskać</em>), ind mod kroppen (<em>ciągnąć</em>), væk fra kroppen (<em>pchać</em>), lodret op mod tyngdekraften (<em>podnosić</em>) og sluppet frit ud i luften (<em>rzucać</em>).',
        hvorforPl: 'Każdy z tych pięciu czasowników ma wyraźny <strong>wektor siły</strong>: w głąb przycisku (<em>naciskać</em>), do siebie (<em>ciągnąć</em>), od siebie (<em>pchać</em>), w górę wbrew grawitacji (<em>podnosić</em>) oraz wyrzut w powietrze (<em>rzucać</em>).',
        ord: [
            {
                lemma: 'naciskać',
                aspektPar: 'naciskać (NDK) / nacisnąć (DK)',
                daGloss: 'trykke på',
                kraft: 1,
                retning: 'ind',
                linse: 'punkt',
                ikonLabelDa: 'Punkttryk ind',
                ikonLabelPl: 'Nacisk w punkt',
                ankerPl: 'Naciskam zielony przycisk i włączam ekspres do kawy.',
                ankerDa: 'Jeg trykker på den grønne knap og tænder kaffemaskinen.',
                ordbog: {
                    metaforDa: 'En koncentreret kraft i ét lille punkt, der udløser en mekanisme eller reaktion.',
                    metaforPl: 'Skupiona siła w jednym punkcie, która uruchamia mechanizm lub wywiera presję.',
                    metonymiDa: 'Dørklokke, elevator-knap, tastatur, pedal - og billedligt: at lægge pres på nogen.',
                    metonymiPl: 'Dzwonek do drzwi, przycisk w windzie, pedał gazu - a przenośnie presja.',
                    meronymiDa: 'Fingerspids eller håndflade + kort bevægelse indad + klik eller modstand.',
                    meronymiPl: 'Palec lub dłoń + krótki ruch w głąb + opór lub kliknięcie.',
                    wsjpUrl: wsjp('naciskać')
                }
            },
            {
                lemma: 'ciągnąć',
                aspektPar: 'ciągnąć (NDK) / pociągnąć (DK)',
                daGloss: 'trække',
                kraft: 2,
                retning: 'ind',
                linse: 'smal',
                ikonLabelDa: 'Kraft ind mod dig',
                ikonLabelPl: 'Ruch do siebie',
                ankerPl: 'Żeby otworzyć te drzwi, musisz mocno ciągnąć klamkę do siebie.',
                ankerDa: 'For at åbne denne dør skal du trække hårdt i håndtaget ind mod dig selv.',
                ordbog: {
                    metaforDa: 'Et stramt greb der haler noget tættere ind mod din egen krop langs en linje.',
                    metaforPl: 'Pewny chwyt, który przyciąga przedmiot w stronę własnego ciała.',
                    metonymiDa: 'Dørskilt ("Ciągnąć!"), rullekuffert, hundesnor og skuffe.',
                    metonymiPl: 'Napis na drzwiach („Ciągnąć”), walizka na kółkach, smycz i szuflada.',
                    meronymiDa: 'Lukket hånd omkring greb + spænding i armen + bevægelse indad mod kroppen.',
                    meronymiPl: 'Chwyt dłonią + napięcie ramienia + przesunięcie obiektu do siebie.',
                    wsjpUrl: wsjp('ciągnąć')
                }
            },
            {
                lemma: 'pchać',
                aspektPar: 'pchać (NDK) / pchnąć (DK)',
                daGloss: 'skubbe',
                kraft: 3,
                retning: 'ud',
                linse: 'smal',
                ikonLabelDa: 'Kraft væk fra dig',
                ikonLabelPl: 'Ruch od siebie',
                ankerPl: 'Tata pcha wózek z zakupami między półkami.',
                ankerDa: 'Far skubber indkøbsvognen mellem hylderne.',
                ordbog: {
                    metaforDa: 'Kroppen lægger vægt bag håndfladerne og flytter en tung masse væk fra sig selv.',
                    metaforPl: 'Ciało przenosi ciężar na dłonie i odsuwa obiekt do przodu, od siebie.',
                    metonymiDa: 'Indkøbsvogn, barnevogn, svingdør ("Pchać!") og tungt møbel.',
                    metonymiPl: 'Wózek sklepowy, wózek dziecięcy, napis „Pchać” na drzwiach.',
                    meronymiDa: 'Åbne håndflader + fremadlænet kropsvægt + bevægelse væk fra kroppen.',
                    meronymiPl: 'Otwarte dłonie + nacisk tułowia + przesunięcie przed siebie.',
                    wsjpUrl: wsjp('pchać')
                }
            },
            {
                lemma: 'podnosić',
                aspektPar: 'podnosić (NDK) / podnieść (DK)',
                daGloss: 'løfte op',
                kraft: 4,
                retning: 'ud',
                linse: 'smal',
                ikonLabelDa: 'Lodret kraft opad',
                ikonLabelPl: 'Ruch w górę',
                ankerPl: 'Kamil podnosi ciężką walizkę i wkłada ją do bagażnika.',
                ankerDa: 'Kamil løfter den tunge kuffert op og lægger den ind i bagagerummet.',
                ordbog: {
                    metaforDa: 'At overvinde tyngdekraften og hæve noget fra gulvet op i højden (også humør eller priser).',
                    metaforPl: 'Pokonanie grawitacji i uniesienie czegoś w górę (także nastroju lub poziomu).',
                    metonymiDa: 'Kuffert, tabt nøgle, hånd i vejret i skolen og vægtløftning.',
                    metonymiPl: 'Ciężka walizka, upuszczony klucz, ręka w górze na lekcji.',
                    meronymiDa: 'Grebet nedefra + opadgående muskelkraft + genstanden slipper gulvet.',
                    meronymiPl: 'Chwyt od dołu + praca mięśni w górę + oderwanie przedmiotu od podłoża.',
                    wsjpUrl: wsjp('podnosić')
                }
            },
            {
                lemma: 'rzucać',
                aspektPar: 'rzucać (NDK) / rzucić (DK)',
                daGloss: 'kaste',
                kraft: 5,
                retning: 'ud',
                linse: 'bred',
                ikonLabelDa: 'Slippe i en bue',
                ikonLabelPl: 'Wyrzut w powietrze',
                ankerPl: 'Chłopiec rzuca piłkę wysoko nad siatką.',
                ankerDa: 'Drengen kaster bolden højt over nettet.',
                ordbog: {
                    metaforDa: 'Et hurtigt sving med armen, hvor hånden slipper tingen, så den fortsætter gennem luften på egen hånd.',
                    metaforPl: 'Dynamiczny zamach ręki i wypuszczenie przedmiotu, który leci dalej sam w powietrzu.',
                    metonymiDa: 'Boldspil, skrald i spanden, blik ("rzucić okiem") og at droppe en dårlig vane ("rzucić palenie").',
                    metonymiPl: 'Gra w piłkę, wrzucanie do kosza, szybkie spojrzenie („rzucić okiem”) lub zerwanie z nałogiem.',
                    meronymiDa: 'Sving med armen + slip i hånden + fri flyvebane gennem luften.',
                    meronymiPl: 'Zamach ramienia + otwarcie dłoni + swobodny lot przedmiotu.',
                    wsjpUrl: wsjp('rzucać')
                }
            }
        ],
        sporjagt: [
            {
                promptDa: 'En lille bevægelse med fingeren ind på en knap:',
                promptPl: 'Krótki ruch palca skierowany w punkt:',
                sentencePl: 'Kiedy winda nie jedzie, ____ jeszcze raz przycisk z numerem cztery.',
                options: ['naciskam', 'rzucam', 'ciągnę'],
                correct: 0,
                targetLemma: 'naciskać',
                feedbackDa: '<strong>naciskać</strong> = trykke på en knap eller pedal. (winda = elevator, przycisk = knap)',
                feedbackPl: 'Przyciski w windzie lub dzwonku zawsze <strong>naciskamy</strong>.'
            },
            {
                promptDa: 'Kraften går ind mod din egen krop:',
                promptPl: 'Siła skierowana jest w stronę twojego ciała:',
                sentencePl: 'Na drzwiach sklepu jest napis: „____ do siebie!”.',
                options: ['Pchać', 'Ciągnąć', 'Podnosić'],
                correct: 1,
                targetLemma: 'ciągnąć',
                feedbackDa: '<strong>ciągnąć</strong> = trække (ind mod dig selv: <em>do siebie</em>). Et klassisk skilt på polske døre!',
                feedbackPl: '<strong>ciągnąć</strong> oznacza ruch w swoją stronę - w przeciwieństwie do <em>pchać</em>.'
            },
            {
                promptDa: 'Kraften skubber noget fremad væk fra kroppen:',
                promptPl: 'Siła przesuwa przedmiot do przodu, od ciała:',
                sentencePl: 'Mama ____ wózek z dzieckiem pod małą górkę.',
                options: ['rzuca', 'naciska', 'pcha'],
                correct: 2,
                targetLemma: 'pchać',
                feedbackDa: '<strong>pchać</strong> = skubbe fremad (fx en barnevogn op ad en lille bakke). (wózek = vogn, górka = bakke)',
                feedbackPl: '<strong>pchać</strong> oznacza przesuwać coś przed sobą, od własnego ciała.'
            },
            {
                promptDa: 'Noget er faldet ned på gulvet og skal op i luften igen:',
                promptPl: 'Coś leży na podłodze i trzeba to unieść w górę:',
                sentencePl: 'Upadły mi klucze - proszę, ____ je z podłogi!',
                options: ['podnieś', 'rzuć', 'naciśnij'],
                correct: 0,
                targetLemma: 'podnosić',
                feedbackDa: '<strong>podnosić / podnieść</strong> = løfte op fra gulvet. (upadły = faldt ned, podłoga = gulv)',
                feedbackPl: '<strong>podnieść</strong> (DK od <em>podnosić</em>) oznacza unieść przedmiot z ziemi w górę.'
            },
            {
                promptDa: 'Hånden slipper bolden i en bue gennem luften til hunden:',
                promptPl: 'Dłoń wypuszcza przedmiot w locie przez powietrze:',
                sentencePl: 'W parku zawsze ____ psu jego ulubioną piłkę.',
                options: ['pcham', 'rzucam', 'ciągnę'],
                correct: 1,
                targetLemma: 'rzucać',
                feedbackDa: '<strong>rzucać</strong> = kaste gennem luften. (pies/psu = hund/til hunden, ulubiona piłka = yndlingsbold)',
                feedbackPl: '<strong>rzucać</strong> oznacza posłać przedmiot w powietrze ruchem ręki.'
            }
        ]
    },

    // =========================================================================
    // FELT 11: Placere & flytte ting / Układanie rzeczy
    // =========================================================================
    {
        id: 'pl_ord_11',
        num: 11,
        titelDa: 'Placere & flytte ting',
        titelPl: 'Układanie rzeczy',
        undertitelDa: 'Lægge fladt, stille opret, putte ind i eller bære til et nyt sted',
        undertitelPl: 'Poziomo, pionowo, do środka czy w nowe miejsce - geometria rzeczy',
        skalaLabelDa: 'Rumlig rækkevidde (1 = tæt på flade, 5 = bære helt hen til modtageren)',
        skalaLabelPl: 'Zasięg w przestrzeni (1 = blisko na płasko, 5 = przyniesienie do odbiorcy)',
        vrimmelImg: 'assets/polsk_ord_felt11_placere.jpg',
        vrimmelZones: [
            { lemma: 'kłaść', leftPct: 0, widthPct: 20, cueDa: 'Lægger fladt ned på bordet', cuePl: 'Kładzie płasko na blacie' },
            { lemma: 'stawiać', leftPct: 20, widthPct: 20, cueDa: 'Stiller opret på bunden', cuePl: 'Stawia pionowo na podstawie' },
            { lemma: 'wkładać', leftPct: 40, widthPct: 20, cueDa: 'Putter ind i en beholder', cuePl: 'Wkłada do środka pojemnika' },
            { lemma: 'przenosić', leftPct: 60, widthPct: 20, cueDa: 'Flytter over fra A til B', cuePl: 'Przenosi z miejsca A do B' },
            { lemma: 'przynosić', leftPct: 80, widthPct: 20, cueDa: 'Bærer helt hen til modtageren', cuePl: 'Przynosi prosto do odbiorcy' }
        ],
        hvorforDa: 'Ligesom dansk skelner polsk skarpt mellem <strong>vandret</strong> (<em>kłaść</em> = lægge) og <strong>lodret</strong> (<em>stawiać</em> = stille). Derudover bruger polsk rumlige forstavelser som <em>w-</em> (ind i), <em>prze-</em> (over til et nyt sted) og <em>przy-</em> (hen til os) til at tegne hele ruten.',
        hvorforPl: 'Polszczyzna precyzyjnie rozróżnia położenie <strong>poziome</strong> (<em>kłaść</em>) i <strong>pionowe</strong> (<em>stawiać</em>), a przedrostki <em>w-</em>, <em>prze-</em> i <em>przy-</em> natychmiast rysują trasę przedmiotu w przestrzeni.',
        ord: [
            {
                lemma: 'kłaść',
                aspektPar: 'kłaść (NDK) / położyć (DK)',
                daGloss: 'lægge (vandret)',
                kraft: 1,
                retning: 'neutral',
                linse: 'smal',
                ikonLabelDa: 'Lægge fladt ned',
                ikonLabelPl: 'Układanie poziomo',
                ankerPl: 'Kładę klucze i telefon na małym stoliku.',
                ankerDa: 'Jeg lægger nøglerne og telefonen på det lille bord.',
                ordbog: {
                    metaforDa: 'At lade en ting komme til hvile fladt på en overflade (modstykket til <em>leżeć</em>).',
                    metaforPl: 'Umieszczenie przedmiotu w pozycji poziomej, aby leżał płasko na powierzchni.',
                    metonymiDa: 'Bog, telefon, nøgler, kniv og gaffel eller et barn der lægges i seng.',
                    metonymiPl: 'Książka, telefon, klucze, sztućce na stole albo dziecko w łóżku.',
                    meronymiDa: 'Hånd + sænkning ned mod flade + genstand lander vandret.',
                    meronymiPl: 'Ruch dłoni w dół + płaska powierzchnia + poziomy spoczynek rzeczy.',
                    wsjpUrl: wsjp('kłaść')
                }
            },
            {
                lemma: 'stawiać',
                aspektPar: 'stawiać (NDK) / postawić (DK)',
                daGloss: 'stille (lodret)',
                kraft: 2,
                retning: 'neutral',
                linse: 'punkt',
                ikonLabelDa: 'Stille opret på bund',
                ikonLabelPl: 'Ustawianie w pionie',
                ankerPl: 'Stawiam gorący kubek z herbatą na podstawce.',
                ankerDa: 'Jeg stiller det varme krus med te på bordskåneren.',
                ordbog: {
                    metaforDa: 'At placere en ting med bund eller ben, så den står opret og stabilt (modstykket til <em>stać</em>).',
                    metaforPl: 'Umieszczenie przedmiotu pionowo na podstawie lub nogach, aby stabilnie stał.',
                    metonymiDa: 'Kop, flaske, vase, lampe, stol - og billedligt: at stille et spørgsmål ("stawiać pytanie").',
                    metonymiPl: 'Kubek, butelka, wazon, lampa, krzesło - oraz „stawiać pytanie” lub „stawiać krok”.',
                    meronymiDa: 'Genstand med bund/fod + kontrolleret kontakt + lodret balance.',
                    meronymiPl: 'Przedmiot z podstawą + oparcie o blat + stabilny pion.',
                    wsjpUrl: wsjp('stawiać')
                }
            },
            {
                lemma: 'wkładać',
                aspektPar: 'wkładać (NDK) / włożyć (DK)',
                daGloss: 'lægge ind i / putte i',
                kraft: 3,
                retning: 'ind',
                linse: 'punkt',
                ikonLabelDa: 'Ind i en beholder',
                ikonLabelPl: 'Do środka',
                ankerPl: 'Wkładam zeszyt i długopis do plecaka.',
                ankerDa: 'Jeg lægger hæftet og kuglepennen ned i rygsækken.',
                ordbog: {
                    metaforDa: 'Præfikset <em>w-</em> fører tingen ind gennem en åbning og ind i et lukket rum eller en beholder.',
                    metaforPl: 'Przedrostek <em>w-</em> kieruje przedmiot przez otwór do wnętrza pojemnika lub ubrania.',
                    metonymiDa: 'Taske, lomme, skuffe, ovn - og at tage tøj på ("wkładać kurtkę").',
                    metonymiPl: 'Plecak, kieszeń, szuflada, lodówka - a także zakładanie ubrania („wkładać płaszcz”).',
                    meronymiDa: 'Åbning/beholder + bevægelse indad (<em>w-</em>) + tingen er nu indeni.',
                    meronymiPl: 'Pojemnik z wnętrzem + ruch do środka (<em>w-</em>) + zamknięta przestrzeń.',
                    wsjpUrl: wsjp('wkładać')
                }
            },
            {
                lemma: 'przenosić',
                aspektPar: 'przenosić (NDK) / przenieść (DK)',
                daGloss: 'flytte / bære over',
                kraft: 4,
                retning: 'ud',
                linse: 'bred',
                ikonLabelDa: 'Over fra A til B',
                ikonLabelPl: 'Z miejsca A do B',
                ankerPl: 'Przenosimy ciężkie kartony z korytarza do salonu.',
                ankerDa: 'Vi bærer de tunge flyttekasser fra gangen ind i stuen.',
                ordbog: {
                    metaforDa: 'Præfikset <em>prze-</em> tegner en bro fra ét sted til et andet, så tingen skifter plads.',
                    metaforPl: 'Przedrostek <em>prze-</em> wyznacza trasę z jednego punktu do drugiego.',
                    metonymiDa: 'Flytning, ommøblering, flyttekasser - og at flytte en aftale til en anden dag.',
                    metonymiPl: 'Przeprowadzka, przestawianie mebli - albo przesunięcie terminu spotkania.',
                    meronymiDa: 'Udgangspunkt A + løft og transport + nyt sted B.',
                    meronymiPl: 'Punkt wyjścia A + przeniesienie w rękach + nowe miejsce B.',
                    wsjpUrl: wsjp('przenosić')
                }
            },
            {
                lemma: 'przynosić',
                aspektPar: 'przynosić (NDK) / przynieść (DK)',
                daGloss: 'bringe / komme med',
                kraft: 5,
                retning: 'ind',
                linse: 'bred',
                ikonLabelDa: 'Helt hen til os',
                ikonLabelPl: 'Dostarczenie do celu',
                ankerPl: 'Kelner przynosi nam świeżą kawę i dwa kawałki ciasta.',
                ankerDa: 'Tjeneren kommer med frisk kaffe og to stykker kage til os.',
                ordbog: {
                    metaforDa: 'Præfikset <em>przy-</em> binder bevægelsen til modtageren: noget bliver båret hele vejen hen, hvor vi er.',
                    metaforPl: 'Przedrostek <em>przy-</em> kieruje ruch w stronę odbiorcy - rzecz trafia prosto do celu.',
                    metonymiDa: 'Servering, gave til en vært, postbud og hjælpsomhed.',
                    metonymiPl: 'Kelner z zamówieniem, prezent dla gospodarzy, pomoc w codziennych sprawach.',
                    meronymiDa: 'Bærer + genstand + ankomst helt frem til modtagerens sted.',
                    meronymiPl: 'Osoba niosąca + przedmiot + dotarcie dokładnie tam, gdzie czeka odbiorca.',
                    wsjpUrl: wsjp('przynosić')
                }
            }
        ],
        sporjagt: [
            {
                promptDa: 'En flad bog skal hvile vandret på bordet:',
                promptPl: 'Płaska książka ma spocząć poziomo na blacie:',
                sentencePl: 'Zawsze ____ książkę obok łóżka przed snem.',
                options: ['kładę', 'stawiam', 'przynoszę'],
                correct: 0,
                targetLemma: 'kłaść',
                feedbackDa: '<strong>kłaść</strong> (jeg lægger = <em>kładę</em>) bruges når noget placeres fladt og vandret. (obok łóżka = ved siden af sengen)',
                feedbackPl: 'Książkę umieszczamy poziomo, dlatego używamy czasownika <strong>kłaść</strong>.'
            },
            {
                promptDa: 'En vase har bund og skal stå lodret og stabilt:',
                promptPl: 'Wazon ma podstawę i ma stać pionowo:',
                sentencePl: 'Kupiłam świeże tulipany i ____ wazon na środku stołu.',
                options: ['kładę', 'stawiam', 'wkładam'],
                correct: 1,
                targetLemma: 'stawiać',
                feedbackDa: '<strong>stawiać</strong> = stille lodret på bunden (en vase står opret, den ligger ikke). (na środku = midt på)',
                feedbackPl: 'Wazon ma podstawę i stoi w pionie, więc go <strong>stawiamy</strong>.'
            },
            {
                promptDa: 'Noget skal ind gennem en åbning og ind i et lukket rum:',
                promptPl: 'Coś trafia przez otwór do wnętrza pojemnika:',
                sentencePl: 'Po zakupach zawsze od razu ____ mleko do lodówki.',
                options: ['stawiam', 'kładę', 'wkładam'],
                correct: 2,
                targetLemma: 'wkładać',
                feedbackDa: '<strong>wkładać</strong> (med <em>w-</em> = ind i) bruges når noget puttes ind i et køleskab, en taske eller en skuffe. (lodówka = køleskab)',
                feedbackPl: 'Ruch do wnętrza lodówki wyraża przedrostek <em>w-</em> w czasowniku <strong>wkładać</strong>.'
            },
            {
                promptDa: 'En ting flyttes fra ét rum til et helt andet sted:',
                promptPl: 'Przedmiot zmienia miejsce z jednego pokoju do drugiego:',
                sentencePl: 'Robimy remont, więc ____ wszystkie książki z pokoju do korytarza.',
                options: ['przenosimy', 'wkładamy', 'kładziemy'],
                correct: 0,
                targetLemma: 'przenosić',
                feedbackDa: '<strong>przenosić</strong> (med <em>prze-</em> = over fra A til B) viser selve flytningen fra ét rum til et andet. (remont = renovering)',
                feedbackPl: '<strong>przenosić</strong> opisuje przemieszczanie rzeczy z jednego miejsca na drugie.'
            },
            {
                promptDa: 'Nogen kommer helt hen til os med noget i hænderne:',
                promptPl: 'Ktoś dociera do nas z rzeczą w rękach:',
                sentencePl: 'Kiedy idę w gości, zawsze ____ małe pudełko czekoladek.',
                options: ['kładę', 'przynoszę', 'stawiam'],
                correct: 1,
                targetLemma: 'przynosić',
                feedbackDa: '<strong>przynosić</strong> (med <em>przy-</em> = hen til modtageren) = bringe / komme med. (w gości = på besøg, czekoladki = chokolader)',
                feedbackPl: '<strong>przynosić</strong> oznacza dostarczyć coś ze sobą w miejsce spotkania.'
            }
        ]
    },

    // =========================================================================
    // FELT 12: Åbne, lukke & udveksle / Otwieranie i wymiana
    // =========================================================================
    {
        id: 'pl_ord_12',
        num: 12,
        titelDa: 'Åbne, lukke & udveksle',
        titelPl: 'Otwieranie i wymiana',
        undertitelDa: 'Grænser der lukker sig og åbner sig - og ting der skifter hænder',
        undertitelPl: 'Granice, które się zamykają i otwierają - oraz rzeczy przechodzące z rąk do rąk',
        skalaLabelDa: 'Åbenhed & udveksling (1 = lukket grænse, 5 = fuld tovejs-udveksling)',
        skalaLabelPl: 'Otwartość i przepływ (1 = zamknięta granica, 5 = pełna wymiana w dwie strony)',
        vrimmelImg: 'assets/polsk_ord_felt12_udveksle.jpg',
        vrimmelZones: [
            { lemma: 'zamykać', leftPct: 0, widthPct: 20, cueDa: 'Lukker grænsen tæt til', cuePl: 'Zamyka granicę i odcina przestrzeń' },
            { lemma: 'otwierać', leftPct: 20, widthPct: 20, cueDa: 'Åbner og skaber fri passage', cuePl: 'Otwiera i tworzy wolne przejście' },
            { lemma: 'brać', leftPct: 40, widthPct: 20, cueDa: 'Tager noget ind til sig', cuePl: 'Bierze rzecz do siebie' },
            { lemma: 'dawać', leftPct: 60, widthPct: 20, cueDa: 'Rækker noget ud til en anden', cuePl: 'Daje i przekazuje drugiej osobie' },
            { lemma: 'wymieniać', leftPct: 80, widthPct: 20, cueDa: 'Udveksler begge veje på én gang', cuePl: 'Wymienia w obie strony naraz' }
        ],
        hvorforDa: 'Hverdagen er fuld af <strong>grænser og overgange</strong>: døre og vinduer lukker rummet af eller åbner det op, og mellem mennesker flytter ting sig ind i din hånd (<em>brać</em>), ud af din hånd (<em>dawać</em>) eller begge veje på én gang (<em>wymieniać</em>).',
        hvorforPl: 'Codzienność opiera się na <strong>granicach i przepływie</strong>: zamykanie odcina przestrzeń, otwieranie tworzy przejście, a między ludźmi rzeczy płyną do nas (<em>brać</em>), od nas (<em>dawać</em>) albo w obie strony naraz (<em>wymieniać</em>).',
        ord: [
            {
                lemma: 'zamykać',
                aspektPar: 'zamykać (NDK) / zamknąć (DK)',
                daGloss: 'lukke',
                kraft: 1,
                retning: 'ind',
                linse: 'punkt',
                ikonLabelDa: 'Lukke grænsen',
                ikonLabelPl: 'Zamknięta granica',
                ankerPl: 'Wieczorem zawsze zamykam okna i drzwi na klucz.',
                ankerDa: 'Om aftenen lukker jeg altid vinduerne og låser døren.',
                ordbog: {
                    metaforDa: 'At trække en grænse tæt sammen, så intet slipper ind eller ud - rummet bliver afskærmet.',
                    metaforPl: 'Domknięcie granicy, które oddziela wnętrze od świata zewnętrznego.',
                    metonymiDa: 'Dør, vindue, bog, butik ved lukketid og øjne der lukkes.',
                    metonymiPl: 'Drzwi, okno, książka, sklep wieczorem oraz zamknięte oczy.',
                    meronymiDa: 'Åbning + bevægelse sammen + tæt lukning eller lås.',
                    meronymiPl: 'Przejście + ruch domykający + szczelna granica lub zamek.',
                    wsjpUrl: wsjp('zamykać')
                }
            },
            {
                lemma: 'otwierać',
                aspektPar: 'otwierać (NDK) / otworzyć (DK)',
                daGloss: 'åbne',
                kraft: 2,
                retning: 'ud',
                linse: 'bred',
                ikonLabelDa: 'Skabe passage',
                ikonLabelPl: 'Otwarcie przejścia',
                ankerPl: 'Rano otwieram okno, żeby wpuścić świeże powietrze.',
                ankerDa: 'Om morgenen åbner jeg vinduet for at lukke frisk luft ind.',
                ordbog: {
                    metaforDa: 'At fjerne en barriere og skabe fri passage for luft, lys, mennesker eller nye muligheder.',
                    metaforPl: 'Usunięcie bariery, aby stworzyć swobodne przejście dla powietrza, ludzi lub nowych spraw.',
                    metonymiDa: 'Hoveddør, vindue, gavepakke, ny café og en fil på computeren.',
                    metonymiPl: 'Drzwi wejściowe, okno, paczka, nowa kawiarnia i plik na komputerze.',
                    meronymiDa: 'Lukket spærring + drejning eller træk + frit indblik og adgang.',
                    meronymiPl: 'Zamknięta bariera + ruch otwierający + wolny dostęp do środka.',
                    wsjpUrl: wsjp('otwierać')
                }
            },
            {
                lemma: 'brać',
                aspektPar: 'brać (NDK) / wziąć (DK)',
                daGloss: 'tage',
                kraft: 3,
                retning: 'ind',
                linse: 'smal',
                ikonLabelDa: 'Gribe ind til sig',
                ikonLabelPl: 'Chwyt do siebie',
                ankerPl: 'Biorę parasol, bo na niebie są ciemne chmury.',
                ankerDa: 'Jeg tager en paraply, for der er mørke skyer på himlen.',
                ordbog: {
                    metaforDa: 'Hånden rækker ud, lukker sig om noget og fører det ind i din egen sfære.',
                    metaforPl: 'Dłoń sięga po rzecz, chwyta ją i włącza do własnej przestrzeni.',
                    metonymiDa: 'Paraply i entreen, taske med på farten, medicin og ansvar ("brać odpowiedzialność").',
                    metonymiPl: 'Parasol przed wyjściem, zakupy do ręki, lekarstwo i odpowiedzialność.',
                    meronymiDa: 'Udrakt hånd + greb + bevægelse ind mod ejerens egen krop.',
                    meronymiPl: 'Wyciągnięta ręka + chwyt + przeniesienie rzeczy w swoją stronę.',
                    wsjpUrl: wsjp('brać')
                }
            },
            {
                lemma: 'dawać',
                aspektPar: 'dawać (NDK) / dać (DK)',
                daGloss: 'give',
                kraft: 4,
                retning: 'ud',
                linse: 'smal',
                ikonLabelDa: 'Række ud til en anden',
                ikonLabelPl: 'Przekazanie komuś',
                ankerPl: 'Babcia daje wnuczce ciepły szalik na zimę.',
                ankerDa: 'Bedstemor giver barnebarnet et varmt halstørklæde til vinteren.',
                ordbog: {
                    metaforDa: 'En åben hånd flytter noget ud af din egen sfære og over i en andens - ejerskabet skifter side.',
                    metaforPl: 'Otwarta dłoń przekazuje rzecz ze swojej przestrzeni w ręce drugiej osoby.',
                    metonymiDa: 'Gave, billet, råd ("dawać radę"), hjælp og venlighed.',
                    metonymiPl: 'Prezent, bilet, dobra rada, wsparcie i gest życzliwości.',
                    meronymiDa: 'Giver + åben bevægelse udad + modtager der overtager tingen.',
                    meronymiPl: 'Dawca + ruch od siebie + odbiorca przejmujący przedmiot.',
                    wsjpUrl: wsjp('dawać')
                }
            },
            {
                lemma: 'wymieniać',
                aspektPar: 'wymieniać (NDK) / wymienić (DK)',
                daGloss: 'bytte / udveksle',
                kraft: 5,
                retning: 'neutral',
                linse: 'bred',
                ikonLabelDa: 'To veje på én gang',
                ikonLabelPl: 'Wymiana w obie strony',
                ankerPl: 'Na lotnisku wymieniamy korony duńskie na polskie złote.',
                ankerDa: 'I lufthavnen veksler vi danske kroner til polske złoty.',
                ordbog: {
                    metaforDa: 'Gammel og ny ting krydser hinanden i modsatte retninger: én går ud, og en anden kommer ind i stedet.',
                    metaforPl: 'Dwie rzeczy mijają się w przeciwnych kierunkach: jedna odchodzi, a na jej miejsce wchodzi nowa.',
                    metonymiDa: 'Valutaveksling, ombytning af tøj, batteriskift og udveksling af erfaringer.',
                    metonymiPl: 'Kantor walut, wymiana rozmiaru w sklepie, zmiana baterii oraz wymiana doświadczeń.',
                    meronymiDa: 'To genstande eller parter + samtidig udlevering og modtagelse + ny balance.',
                    meronymiPl: 'Dwa obiekty lub dwie strony + jednoczesne oddanie i otrzymanie.',
                    wsjpUrl: wsjp('wymieniać')
                }
            }
        ],
        sporjagt: [
            {
                promptDa: 'Det trækker koldt - grænsen ud til gaden skal lukkes tæt:',
                promptPl: 'Wieje zimny wiatr - trzeba odciąć wnętrze od chłodu:',
                sentencePl: 'Robi się chłodno, więc ____ drzwi na balkon.',
                options: ['zamykam', 'otwieram', 'wymieniam'],
                correct: 0,
                targetLemma: 'zamykać',
                feedbackDa: '<strong>zamykać</strong> = lukke (for at holde kulden ude). (chłodno = køligt, drzwi na balkon = altandøren)',
                feedbackPl: 'Gdy jest chłodno, <strong>zamykamy</strong> drzwi lub okno.'
            },
            {
                promptDa: 'En ny boghandel slår dørene op og skaber adgang for kunderne:',
                promptPl: 'Nowa księgarnia usuwa barierę i zaprasza klientów do środka:',
                sentencePl: 'Tę księgarnię ____ codziennie punktualnie o dziewiątej rano.',
                options: ['zamykają', 'otwierają', 'biorą'],
                correct: 1,
                targetLemma: 'otwierać',
                feedbackDa: '<strong>otwierać</strong> = åbne (om morgenen kl. 9). (księgarnia = boghandel, punktualnie = præcis)',
                feedbackPl: 'Rano o dziewiątej sklepy i księgarnie się <strong>otwiera</strong>.'
            },
            {
                promptDa: 'Du griber noget og tager det med ind i din egen sfære:',
                promptPl: 'Chwytasz rzecz i zabierasz ją ze sobą:',
                sentencePl: 'Wychodzę na zakupy i ____ ze sobą dużą torbę materiałową.',
                options: ['daję', 'zamykam', 'biorę'],
                correct: 2,
                targetLemma: 'brać',
                feedbackDa: '<strong>brać</strong> (jeg tager = <em>biorę</em>) = tage noget med sig (<em>ze sobą</em>). (torba = taske/pose)',
                feedbackPl: '<strong>brać ze sobą</strong> oznacza chwycić rzecz i mieć ją przy sobie.'
            },
            {
                promptDa: 'Noget skifter hånd fra dig og ud til en anden person:',
                promptPl: 'Rzecz przechodzi z twojej ręki do drugiej osoby:',
                sentencePl: 'Na urodziny zawsze ____ mamie bukiet jej ulubionych kwiatów.',
                options: ['daję', 'biorę', 'zamykam'],
                correct: 0,
                targetLemma: 'dawać',
                feedbackDa: '<strong>dawać</strong> (jeg giver = <em>daję</em>) viser overdragelse ud til modtageren (<em>mamie</em> = til mor).',
                feedbackPl: '<strong>dawać</strong> oznacza przekazywać prezent lub przedmiot drugiej osobie.'
            },
            {
                promptDa: 'Én ting går ud, og en anden kommer ind i stedet:',
                promptPl: 'Jedna rzecz wychodzi, a na jej miejsce wchodzi druga:',
                sentencePl: 'Sweter jest za mały, więc jutro idę do sklepu i ____ go na większy rozmiar.',
                options: ['otwieram', 'wymieniam', 'zamykam'],
                correct: 1,
                targetLemma: 'wymieniać',
                feedbackDa: '<strong>wymieniać</strong> = bytte / udveksle (en for lille sweater til en større størrelse). (rozmiar = størrelse)',
                feedbackPl: '<strong>wymieniać</strong> oznacza oddać jedną rzecz i otrzymać w zamian inną.'
            }
        ]
    }
];

// =============================================================================
// PRÆFIKS-VÆRKSTED: 6 rumlige præfikser × 4 verberødder = 24 kombinationer + 10 opgaver
// =============================================================================
export const POLSK_PRAEFIKS_VAERKSTED = {
    hvorforDa: 'På dansk sætter vi et løst småord efter verbet (gå ind, gå ud, gå over). På polsk <strong>smelter retningen fast foran på verbet</strong> som et præfiks - og forvandler samtidig verbet til et afsluttet resultat (DK).',
    hvorforPl: 'W języku polskim przedrostek łączy się z czasownikiem i jednocześnie nadaje <strong>kierunek ruchu</strong> oraz <strong>aspekt dokonany</strong>.',
    praefikser: [
        { key: 'w', label: 'w- / we-', daMeaning: 'IND i et rum', plMeaning: 'DO ŚRODKA', vectorDescDa: 'Ind over tærsklen' },
        { key: 'wy', label: 'wy-', daMeaning: 'UD af et rum', plMeaning: 'NA ZEWNĄTRZ', vectorDescDa: 'Ud over tærsklen' },
        { key: 'przy', label: 'przy-', daMeaning: 'HEN TIL / ankomst', plMeaning: 'DO CELU / PRZYBYCIE', vectorDescDa: 'Frem til modtageren' },
        { key: 'od', label: 'od- / ode-', daMeaning: 'VÆK FRA et punkt', plMeaning: 'OD PUNKTU / ODDALENIE', vectorDescDa: 'Bort fra udgangspunktet' },
        { key: 'prze', label: 'prze-', daMeaning: 'TVÆRS IGENNEM / over', plMeaning: 'PRZEZ / NA DRUGĄ STRONĘ', vectorDescDa: 'Fra den ene side til den anden' },
        { key: 'do', label: 'do-', daMeaning: 'HELT FREM TIL målet', plMeaning: 'AŻ DO GRANICY', vectorDescDa: 'Rører selve målstregen' }
    ],
    roedder: [
        {
            key: 'jsc',
            label: '-jść (til fods)',
            labelPl: '-jść (pieszo)',
            basePl: 'iść',
            baseDa: 'gå',
            combos: {
                w: { verb: 'wejść', ndk: 'wchodzić', da: 'gå ind', ankerPl: 'Proszę wejść do środka.', ankerDa: 'Vær venlig at gå indenfor.' },
                wy: { verb: 'wyjść', ndk: 'wychodzić', da: 'gå ud', ankerPl: 'Wyszłam z domu o ósmej.', ankerDa: 'Jeg gik hjemmefra klokken otte.' },
                przy: { verb: 'przyjść', ndk: 'przychodzić', da: 'komme (til fods)', ankerPl: 'Przyjdź do nas wieczorem.', ankerDa: 'Kom over til os i aften.' },
                od: { verb: 'odejść', ndk: 'odchodzić', da: 'gå væk / forlade', ankerPl: 'Pociąg odszedł przed chwilą.', ankerDa: 'Toget kørte lige for lidt siden.' },
                prze: { verb: 'przejść', ndk: 'przechodzić', da: 'gå over / igennem', ankerPl: 'Przeszliśmy przez most.', ankerDa: 'Vi gik over broen.' },
                do: { verb: 'dojść', ndk: 'dochodzić', da: 'nå frem til fods', ankerPl: 'Doszliśmy do stacji na czas.', ankerDa: 'Vi nåede frem til stationen til tiden.' }
            }
        },
        {
            key: 'jechac',
            label: '-jechać (køre)',
            labelPl: '-jechać (pojazdem)',
            basePl: 'jechać',
            baseDa: 'køre',
            combos: {
                w: { verb: 'wjechać', ndk: 'wjeżdżać', da: 'køre ind', ankerPl: 'Samochód wjechał do garażu.', ankerDa: 'Bilen kørte ind i garagen.' },
                wy: { verb: 'wyjechać', ndk: 'wyjeżdżać', da: 'køre ud / rejse bort', ankerPl: 'Jutro wyjeżdżamy na urlop.', ankerDa: 'I morgen tager vi afsted på ferie.' },
                przy: { verb: 'przyjechać', ndk: 'przyjeżdżać', da: 'ankomme (kørende)', ankerPl: 'Goście przyjechali pociągiem z Warszawy.', ankerDa: 'Gæsterne ankom med tog fra Warszawa.' },
                od: { verb: 'odjechać', ndk: 'odjeżdżać', da: 'køre væk / afgå', ankerPl: 'Autobus odjechał dwie minuty temu.', ankerDa: 'Bussen kørte for to minutter siden.' },
                prze: { verb: 'przejechać', ndk: 'przejeżdżać', da: 'køre over / igennem', ankerPl: 'Przejechaliśmy przez długi tunel.', ankerDa: 'Vi kørte igennem en lang tunnel.' },
                do: { verb: 'dojechać', ndk: 'dojeżdżać', da: 'nå frem (kørende)', ankerPl: 'Szczęśliwie dojechaliśmy do hotelu.', ankerDa: 'Vi nåede godt frem til hotellet.' }
            }
        },
        {
            key: 'niesc',
            label: '-nieść (bære)',
            labelPl: '-nieść (nieść w rękach)',
            basePl: 'nieść',
            baseDa: 'bære',
            combos: {
                w: { verb: 'wnieść', ndk: 'wnosić', da: 'bære ind / op', ankerPl: 'Pomóż mi wnieść walizki do mieszkania.', ankerDa: 'Hjælp mig med at bære kufferterne ind i lejligheden.' },
                wy: { verb: 'wynieść', ndk: 'wynosić', da: 'bære ud', ankerPl: 'Muszę jeszcze wynieść śmieci.', ankerDa: 'Jeg skal lige bære skraldet ud.' },
                przy: { verb: 'przynieść', ndk: 'przynosić', da: 'bringe hen til', ankerPl: 'Przyniosłem świeży chleb z piekarni.', ankerDa: 'Jeg har bragt frisk brød fra bageren.' },
                od: { verb: 'odnieść', ndk: 'odnosić', da: 'bære tilbage', ankerPl: 'Odniosłam książki do biblioteki.', ankerDa: 'Jeg afleverede bøgerne tilbage på biblioteket.' },
                prze: { verb: 'przenieść', ndk: 'przenosić', da: 'bære over / flytte', ankerPl: 'Przenieśliśmy stół bliżej okna.', ankerDa: 'Vi flyttede bordet tættere på vinduet.' },
                do: { verb: 'donieść', ndk: 'donosić', da: 'bære helt frem', ankerPl: 'Ledwo doniosłem te ciężkie zakupy do domu.', ankerDa: 'Jeg kunne knap nok bære de tunge indkøb helt hjem.' }
            }
        },
        {
            key: 'pisac',
            label: '-pisać (skrive - metaforisk rum)',
            labelPl: '-pisać (przestrzeń tekstu)',
            basePl: 'pisać',
            baseDa: 'skrive',
            combos: {
                w: { verb: 'wpisać', ndk: 'wpisywać', da: 'skrive ind / indtaste', ankerPl: 'Proszę wpisać swoje imię w formularzu.', ankerDa: 'Indtast venligst dit navn i formularen.' },
                wy: { verb: 'wypisać', ndk: 'wypisywać', da: 'skrive ud / udskrive', ankerPl: 'Lekarz wypisał receptę na syrop.', ankerDa: 'Lægen udskrev en recept på hostesaft.' },
                przy: { verb: 'przypisać', ndk: 'przypisywać', da: 'tilskrive / knytte til', ankerPl: 'System przypisał mi nowy numer.', ankerDa: 'Systemet tildelte mig et nyt nummer.' },
                od: { verb: 'odpisać', ndk: 'odpisywać', da: 'svare skriftligt', ankerPl: 'Zaraz odpiszę na twoją wiadomość.', ankerDa: 'Jeg svarer straks på din besked.' },
                prze: { verb: 'przepisać', ndk: 'przepisywać', da: 'skrive af / omskrive', ankerPl: 'Przepisałam notatki czysto do zeszytu.', ankerDa: 'Jeg skrev noterne rent over i hæftet.' },
                do: { verb: 'dopisać', ndk: 'dopisywać', da: 'tilføje skriftligt', ankerPl: 'Dopisz jeszcze masło do listy zakupów.', ankerDa: 'Tilføj lige smør på indkøbslisten.' }
            }
        }
    ],
    opgaver: [
        {
            promptDa: 'Vælg præfiks-verbet der passer til bevægelsen:',
            promptPl: 'Wybierz czasownik z właściwym przedrostkiem:',
            sentencePl: 'Zimno na dworze - proszę ____ do mieszkania!',
            options: ['wejść', 'wyjść', 'odejść'],
            correct: 0,
            targetRoot: 'jsc',
            targetPrefix: 'w',
            feedbackDa: '<strong>w- / we-</strong> viser bevægelse IND i et rum: <em>wejść</em> = gå ind. (zimno = koldt, mieszkanie = lejlighed)',
            feedbackPl: 'Przedrostek <strong>we-</strong> oznacza ruch do środka: <em>wejść do mieszkania</em>.'
        },
        {
            promptDa: 'Bevægelsen går over fra den ene side af gaden til den anden:',
            promptPl: 'Ruch prowadzi z jednej strony ulicy na drugą:',
            sentencePl: 'Na zielonym świetle możemy bezpiecznie ____ przez pasy.',
            options: ['dojść', 'przejść', 'przyjść'],
            correct: 1,
            targetRoot: 'jsc',
            targetPrefix: 'prze',
            feedbackDa: '<strong>prze-</strong> betyder TVÆRS OVER / IGENNEM: <em>przejść przez pasy</em> = gå over fodgængerfeltet. (bezpiecznie = sikkert)',
            feedbackPl: 'Przedrostek <strong>prze-</strong> wyraża przekroczenie przestrzeni na drugą stronę.'
        },
        {
            promptDa: 'Gæsterne ankommer kørende med tog helt frem til byen:',
            promptPl: 'Goście docierają pociągiem do celu:',
            sentencePl: 'Moi przyjaciele z Danii ____ jutro pociągiem do Gdańska.',
            options: ['odjadą', 'wyjadą', 'przyjadą'],
            correct: 2,
            targetRoot: 'jechac',
            targetPrefix: 'przy',
            feedbackDa: '<strong>przy-</strong> viser ANKOMST hen til modtageren, og <em>-jechać</em> bruges ved tog/bil: <em>przyjadą</em> = de ankommer kørende.',
            feedbackPl: 'Przedrostek <strong>przy-</strong> z czasownikiem <em>jechać</em> oznacza przybycie pojazdem.'
        },
        {
            promptDa: 'Toget forlader perronen og fjerner sig fra stationen:',
            promptPl: 'Pociąg opuszcza peron i oddala się od stacji:',
            sentencePl: 'Spóźniliśmy się minutę - pociąg właśnie ____ z peronu drugiego.',
            options: ['odjechał', 'wjechał', 'dojechał'],
            correct: 0,
            targetRoot: 'jechac',
            targetPrefix: 'od',
            feedbackDa: '<strong>od-</strong> viser bevægelse VÆK FRA et punkt: <em>odjechał</em> = kørte væk / afgik. (spóźnić się = komme for sent)',
            feedbackPl: 'Przedrostek <strong>od-</strong> oznacza oddalenie się od punktu startu (peronu).'
        },
        {
            promptDa: 'De når hele vejen frem til målstregen i bil:',
            promptPl: 'Samochód dociera aż do samego celu podróży:',
            sentencePl: 'Mimo korków udało nam się ____ na lotnisko przed odlotem.',
            options: ['wyjechać', 'dojechać', 'odjechać'],
            correct: 1,
            targetRoot: 'jechac',
            targetPrefix: 'do',
            feedbackDa: '<strong>do-</strong> betyder HELT FREM TIL målet: <em>dojechać na lotnisko</em> = nå frem til lufthavnen. (korki = trafikpropper)',
            feedbackPl: 'Przedrostek <strong>do-</strong> podkreśla dotarcie aż do samej granicy celu.'
        },
        {
            promptDa: 'Skraldeposen skal bæres UD af lejligheden:',
            promptPl: 'Worek ze śmieciami trzeba zabrać na zewnątrz:',
            sentencePl: 'Czy możesz ____ śmieci, kiedy będziesz schodzić na dół?',
            options: ['wnieść', 'przynieść', 'wynieść'],
            correct: 2,
            targetRoot: 'niesc',
            targetPrefix: 'wy',
            feedbackDa: '<strong>wy-</strong> betyder UD af et rum: <em>wynieść śmieci</em> = bære skraldet ud. (schodzić na dół = gå nedenunder)',
            feedbackPl: 'Przedrostek <strong>wy-</strong> wskazuje ruch z wnętrza na zewnątrz.'
        },
        {
            promptDa: 'Bøgerne skal bæres TILBAGE til biblioteket, hvor de kom fra:',
            promptPl: 'Książki wracają tam, skąd zostały wypożyczone:',
            sentencePl: 'Termin minął wczoraj - muszę dzisiaj ____ książki do biblioteki.',
            options: ['odnieść', 'przenieść', 'wnieść'],
            correct: 0,
            targetRoot: 'niesc',
            targetPrefix: 'od',
            feedbackDa: '<strong>od-</strong> kan også vise "væk fra dig / tilbage til ejeren": <em>odnieść</em> = bære tilbage. (termin minął = fristen udløb)',
            feedbackPl: '<strong>odnieść</strong> oznacza zanieść przedmiot z powrotem na jego miejsce.'
        },
        {
            promptDa: 'Metaforisk rum: du sætter din adgangskode IND i et felt på skærmen:',
            promptPl: 'Przestrzeń tekstu: wprowadzasz hasło do środka pola:',
            sentencePl: 'Aby się zalogować, musisz najpierw ____ swoje hasło.',
            options: ['wypisać', 'wpisać', 'odpisać'],
            correct: 1,
            targetRoot: 'pisac',
            targetPrefix: 'w',
            feedbackDa: '<strong>w-</strong> virker også i tekst! <em>wpisać</em> = skrive IND i et felt eller skema. (hasło = adgangskode)',
            feedbackPl: 'Przedrostek <strong>w-</strong> w czasowniku <em>wpisać</em> oznacza umieszczenie tekstu wewnątrz pola.'
        },
        {
            promptDa: 'Metaforisk rum: du sender et skriftligt svar TILBAGE til afsenderen:',
            promptPl: 'Przestrzeń tekstu: wysyłasz odpowiedź zwrotną na wiadomość:',
            sentencePl: 'Dziękuję za e-mail, ____ ci dokładnie dziś wieczorem.',
            options: ['przepiszę', 'dopiszę', 'odpiszę'],
            correct: 2,
            targetRoot: 'pisac',
            targetPrefix: 'od',
            feedbackDa: '<strong>od-</strong> sender svaret tilbage fra dig: <em>odpisać</em> = svare skriftligt. (dokładnie = grundigt/præcist)',
            feedbackPl: '<strong>odpisać</strong> oznacza wysłać pisemną odpowiedź w reakcji na czyjąś wiadomość.'
        },
        {
            promptDa: 'Metaforisk rum: du tilføjer én ting mere helt ude i slutningen af listen:',
            promptPl: 'Przestrzeń tekstu: dodajesz jeszcze jeden punkt na końcu listy:',
            sentencePl: 'Zapomniałam o kawie - proszę, ____ ją jeszcze na dole listy.',
            options: ['dopisz', 'wypisz', 'przepisz'],
            correct: 0,
            targetRoot: 'pisac',
            targetPrefix: 'do',
            feedbackDa: '<strong>do-</strong> tilføjer helt frem til slutningen: <em>dopisać</em> = tilføje skriftligt til en liste. (zapomniałam = jeg glemte)',
            feedbackPl: 'Przedrostek <strong>do-</strong> w czasowniku <em>dopisać</em> oznacza uzupełnienie tekstu o brakujący element.'
        }
    ]
};
