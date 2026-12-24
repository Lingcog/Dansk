const wsjp = (word) => `https://wsjp.pl/szukaj/podstawowe/wyniki?szukaj=${encodeURIComponent(word)}`;

export const POLSK_ORDBOG_VAERKSTED = {
    hvorforDa: 'I den polske standardordbog (WSJP) ligner ét enkelt verbum ofte 10–15 løse betydninger - men i kroppen hænger de sammen. Når du mærker den fysiske kraft i grundhandlingen (fx <em>grebet</em> i <strong>trzymać</strong> eller <em>skridtet</em> i <strong>iść</strong>), kan du se broen til de overførte betydninger uden udenadslære.',
    hvorforPl: 'W Wielkim słowniku języka polskiego (WSJP) jeden czasownik ma często kilkanaście znaczeń - ale w doświadczeniu ciała tworzą one spójną sieć. Gdy czujesz fizyczną siłę rdzenia (np. chwyt w <strong>trzymać</strong> lub krok w <strong>iść</strong>), rozumiesz znaczenia przenośne bez wkuwania.',

    kraftOrd: [
        {
            id: 'trzymac',
            ord: 'trzymać',
            daGloss: 'holde',
            ankerPl: 'Trzyma kubek w dłoni.',
            ankerDa: 'Han holder koppen i hånden.',
            wsjpRange: 'WSJP · kernebetydninger',
            wsjpUrl: wsjp('trzymać'),
            kraefter: [
                {
                    id: 'fastholde',
                    color: '#38bdf8',
                    titleDa: 'Fastholde (ikke give slip)',
                    titlePl: 'Utrzymywać w uścisku',
                    ex: 'trzymać kubek · trzymać słowo · trzymać fason'
                },
                {
                    id: 'opbevare',
                    color: '#fbbf24',
                    titleDa: 'Opbevare på en fast plads',
                    titlePl: 'Przechowywać w stałym miejscu',
                    ex: 'trzymać mleko w lodówce · trzymać klucze w szufladzie'
                },
                {
                    id: 'tilstand',
                    color: '#4ade80',
                    titleDa: 'Holde en tilstand i gang',
                    titlePl: 'Utrzymywać stan lub poziom',
                    ex: 'trzymać porządek · trzymać dietę · trzymać ciepło'
                },
                {
                    id: 'stoette',
                    color: '#c084fc',
                    titleDa: 'Holde med & ønske held',
                    titlePl: 'Wspierać i być po czyjejś stronie',
                    ex: 'trzymać kciuki · trzymać czyjąś stronę · trzymać się razem'
                }
            ],
            opgaver: [
                {
                    citatPl: 'Jutro masz egzamin - <strong>trzymam</strong> za ciebie kciuki!',
                    citatDa: 'I morgen har du eksamen - jeg krydser fingre for dig!',
                    svar: 'stoette',
                    feedbackDa: 'På polsk knytter man begge hænder fast om hver sin tommelfinger (som tysk »Daumen drücken« og svensk »hålla tummarna«) - et fast greb, der holder på heldet for en anden. (kciuki = tommelfingre)',
                    feedbackPl: 'Zaciśnięta dłoń z kciukiem w środku wyraża symboliczne wsparcie i życzenie powodzenia.'
                },
                {
                    citatPl: 'Gdzie <strong>trzymasz</strong> zapasowe klucze do mieszkania?',
                    citatDa: 'Hvor opbevarer du ekstranøglerne til lejligheden?',
                    svar: 'opbevare',
                    feedbackDa: 'Ligesom hånden holder fast om en ting, »holder« et skab eller en skuffe tingen samlet på ét fast sted.',
                    feedbackPl: 'Tak jak dłoń pilnuje przedmiotu, tak szuflada lub pokój przechowuje go w jednym miejscu.'
                },
                {
                    citatPl: 'Zawsze <strong>trzyma</strong> słowo, kiedy coś obieca.',
                    citatDa: 'Han holder altid sit ord, når han lover noget.',
                    svar: 'fastholde',
                    feedbackDa: 'Ligesom hånden ikke slipper koppen, slipper man ikke sit løfte. (słowo = ord, obiecać = love)',
                    feedbackPl: 'Tak jak dłoń nie puszcza przedmiotu, tak człowiek nie odstępuje od obietnicy.'
                },
                {
                    citatPl: 'Ten termos dobrze <strong>trzyma</strong> ciepło nawet na mrozie.',
                    citatDa: 'Den termokande holder godt på varmen selv i frostvejr.',
                    svar: 'tilstand',
                    feedbackDa: 'Grebet bliver til at fastholde et niveau over tid - varme, orden eller en rytme, der ikke må slippe ud.',
                    feedbackPl: 'Fizyczny chwyt przenosi się na podtrzymywanie temperatury, porządku lub rytmu w czasie.'
                }
            ]
        },
        {
            id: 'isc',
            ord: 'iść',
            daGloss: 'gå',
            ankerPl: 'Idzie wolno wzdłuż rzeki.',
            ankerDa: 'Hun går langsomt langs floden.',
            wsjpRange: 'WSJP · kernebetydninger',
            wsjpUrl: wsjp('iść'),
            kraefter: [
                {
                    id: 'skridt',
                    color: '#38bdf8',
                    titleDa: 'Skridt fremad i rummet',
                    titlePl: 'Krok naprzód w przestrzeni',
                    ex: 'iść do pracy · iść na spacer · iść prosto'
                },
                {
                    id: 'forloeb',
                    color: '#fbbf24',
                    titleDa: 'Forløb, fremgang & tid',
                    titlePl: 'Przebieg spraw i upływ czasu',
                    ex: 'jak idzie nauka? · wszystko idzie dobrze · czas idzie'
                },
                {
                    id: 'retning',
                    color: '#4ade80',
                    titleDa: 'Retning, sammenhæng & mål',
                    titlePl: 'Kierunek, para i cel',
                    ex: 'iść w parze · iść na kompromis · o co tu idzie?'
                },
                {
                    id: 'drift',
                    color: '#c084fc',
                    titleDa: 'Køre, spille eller forbruges',
                    titlePl: 'Trwać, działać lub zużywać się',
                    ex: 'w kinie idzie film · na to idzie dużo czasu'
                }
            ],
            opgaver: [
                {
                    citatPl: 'Jak ci <strong>idzie</strong> nauka języka polskiego?',
                    citatDa: 'Hvordan går det med at lære polsk?',
                    svar: 'forloeb',
                    feedbackDa: 'En læreproces opleves som en vandring fremad: hvert skridt viser, hvor let eller tungt forløbet bevæger sig.',
                    feedbackPl: 'Postęp w nauce lub pracy postrzegamy jak ruch do przodu krok po kroku.'
                },
                {
                    citatPl: 'Dobra organizacja <strong>idzie</strong> w parze ze spokojem.',
                    citatDa: 'God organisering går hånd i hånd med ro.',
                    svar: 'retning',
                    feedbackDa: 'To ting, der »går i par« (iść w parze), følges ad i samme retning - ligesom to mennesker side om side.',
                    feedbackPl: 'Dwie cechy, które »idą w parze«, poruszają się razem w tym samym kierunku.'
                },
                {
                    citatPl: 'W tym tygodniu w kinie <strong>idzie</strong> świetny dokument.',
                    citatDa: 'I denne uge går der en fremragende dokumentar i biografen.',
                    svar: 'drift',
                    feedbackDa: 'Når en film eller forestilling »går«, ruller den fremad i et fast program - præcis som en maskine i gang.',
                    feedbackPl: 'Film lub spektakl »idzie«, czyli toczy się w bieżącym repertuarze bez przerwy.'
                },
                {
                    citatPl: 'Po obiedzie <strong>idziemy</strong> na krótki spacer do parku.',
                    citatDa: 'Efter middagen går vi en kort tur i parken.',
                    svar: 'skridt',
                    feedbackDa: 'Her er vi helt inde i grundhandlingen: kroppen flytter sig skridt for skridt mod et konkret sted.',
                    feedbackPl: 'To podstawowe znaczenie fizyczne - przemieszczanie się pieszo w konkretnym kierunku.'
                }
            ]
        },
        {
            id: 'brac',
            ord: 'brać',
            daGloss: 'tage',
            ankerPl: 'Bierze klucze ze stołu.',
            ankerDa: 'Han tager nøglerne fra bordet.',
            wsjpRange: 'WSJP · kernebetydninger',
            wsjpUrl: wsjp('brać'),
            kraefter: [
                {
                    id: 'gribe',
                    color: '#38bdf8',
                    titleDa: 'Gribe & tage med sig',
                    titlePl: 'Chwytać i zabierać ze sobą',
                    ex: 'brać parasol · brać torbę · brać książkę'
                },
                {
                    id: 'deltage',
                    color: '#fbbf24',
                    titleDa: 'Træde ind i & gå i gang',
                    titlePl: 'Włączać się w działanie',
                    ex: 'brać udział · brać się do pracy · brać kurs'
                },
                {
                    id: 'indtryk',
                    color: '#4ade80',
                    titleDa: 'Tage til sig i tanke & følelse',
                    titlePl: 'Przyjmować do serca lub rozumu',
                    ex: 'brać do serca · brać pod uwagę · brać na poważnie'
                },
                {
                    id: 'kilde',
                    color: '#c084fc',
                    titleDa: 'Hente fra en kilde / opstå',
                    titlePl: 'Czerpać źródło lub początek',
                    ex: 'skąd to się bierze? · brać przykład · brać urlop'
                }
            ],
            opgaver: [
                {
                    citatPl: 'Nie <strong>bierz</strong> tego tak bardzo do serca - to był tylko żart.',
                    citatDa: 'Tag det ikke så meget til hjertet - det var bare en spøg.',
                    svar: 'indtryk',
                    feedbackDa: 'Ligesom hånden fører en ting tæt ind til kroppen, kan sindet »tage« ord helt ind i hjertet. (żart = spøg)',
                    feedbackPl: 'Tak jak ręka przyciąga przedmiot, tak emocje przyjmują słowa głęboko do wnętrza.'
                },
                {
                    citatPl: 'Ponad sto osób <strong>bierze</strong> udział w sobotnim biegu.',
                    citatDa: 'Over hundrede mennesker deltager i lørdagens løb.',
                    svar: 'deltage',
                    feedbackDa: 'At »tage sin del« (brać udział) betyder at række ud og gribe sin plads i en fælles aktivitet.',
                    feedbackPl: '»Brać udział« to dosłownie zabierać swoją część we wspólnym przedsięwzięciu.'
                },
                {
                    citatPl: 'Skąd się <strong>bierze</strong> tyle energii w tym zespole?',
                    citatDa: 'Hvor kommer al den energi i det hold fra?',
                    svar: 'kilde',
                    feedbackDa: 'Med refleksivt <em>się</em> spørger polsk, hvorfra noget »henter sig selv« - altså hvad dets kilde eller årsag er.',
                    feedbackPl: 'Zwrot »skąd się bierze« pyta o źródło i przyczynę, z której coś czerpie swój początek.'
                },
                {
                    citatPl: 'Pada deszcz, więc <strong>biorę</strong> parasol i płaszcz.',
                    citatDa: 'Det regner, så jeg tager paraply og frakke med.',
                    svar: 'gribe',
                    feedbackDa: 'Her ser vi selve den fysiske bevægelse: hånden griber fat om genstande og fører dem med ud ad døren.',
                    feedbackPl: 'To podstawowy ruch dłoni: chwytamy przedmioty i zabieramy je ze sobą.'
                }
            ]
        },
        {
            id: 'stawiac',
            ord: 'stawiać',
            daGloss: 'stille oprejst',
            ankerPl: 'Stawia dzbanek na stole.',
            ankerDa: 'Hun stiller kanden på bordet.',
            wsjpRange: 'WSJP · kernebetydninger',
            wsjpUrl: wsjp('stawiać'),
            kraefter: [
                {
                    id: 'oprejst',
                    color: '#38bdf8',
                    titleDa: 'Stille oprejst på en flade',
                    titlePl: 'Ustawiać pionowo na powierzchni',
                    ex: 'stawiać kubek · stawiać dom · stawiać namiot'
                },
                {
                    id: 'ramme',
                    color: '#fbbf24',
                    titleDa: 'Opstille krav, mål eller spørgsmål',
                    titlePl: 'Wyznaczać cele, warunki i pytania',
                    ex: 'stawiać warunek · stawiać pytanie · stawiać diagnozę'
                },
                {
                    id: 'satse',
                    color: '#4ade80',
                    titleDa: 'Satse på & sætte sin vilje igennem',
                    titlePl: 'Kierować stawkę i wolę',
                    ex: 'stawiać na jakość · postawić na swoim · stawiać na jedną kartę'
                },
                {
                    id: 'give_omgang',
                    color: '#c084fc',
                    titleDa: 'Give en omgang (sætte på bordet)',
                    titlePl: 'Fundować poczęstunek innym',
                    ex: 'stawiać kawę · dzisiaj ja stawiam · stawiać obiad'
                }
            ],
            opgaver: [
                {
                    citatPl: 'Schowaj portfel - dzisiaj to ja <strong>stawiam</strong> kawę!',
                    citatDa: 'Gem pungen væk - i dag giver jeg kaffen!',
                    svar: 'give_omgang',
                    feedbackDa: 'Billedet kommer fra værtshuset og bordet: den, der betaler, »stiller« kopperne eller glassene frem for selskabet.',
                    feedbackPl: 'Obraz pochodzi wprost ze stołu: ten, kto płaci, »stawia« napój przed resztą towarzystwa.'
                },
                {
                    citatPl: 'Nauczycielka <strong>stawia</strong> jasne wymagania od pierwszego dnia.',
                    citatDa: 'Læreren stiller klare krav fra første dag.',
                    svar: 'ramme',
                    feedbackDa: 'Et krav eller et mål »stilles op« foran én ligesom en synlig markering, man kan måle sig op imod.',
                    feedbackPl: 'Wymagania i cele »stawia się« przed kimś jak wyraźny, pionowy punkt odniesienia.'
                },
                {
                    citatPl: 'W tej piekarni <strong>stawiają</strong> przede wszystkim na naturalne składniki.',
                    citatDa: 'I det bageri satser de frem for alt på naturlige ingredienser.',
                    svar: 'satse',
                    feedbackDa: 'Ligesom man stiller en indsats (stawka) på et felt i et spil, placerer man sin tillid og prioritet på én ting.',
                    feedbackPl: 'Tak jak stawia się żeton na wybrane pole w grze, tak kieruje się zaufanie na jedną wartość.'
                },
                {
                    citatPl: 'Goście <strong>stawiają</strong> mokre buty na wycieraczce w przedpokoju.',
                    citatDa: 'Gæsterne stiller de våde sko på måtten i entreen.',
                    svar: 'oprejst',
                    feedbackDa: 'Den konkrete fysiske handling: en genstand med bund sættes stabilt og oprejst på en flade.',
                    feedbackPl: 'Bezpośredni ruch fizyczny: przedmiot opiera się stabilnie na płaskiej powierzchni.'
                }
            ]
        },
        {
            id: 'rzucac',
            ord: 'rzucać',
            daGloss: 'kaste',
            ankerPl: 'Rzuca piłkę przez podwórko.',
            ankerDa: 'Han kaster bolden hen over gården.',
            wsjpRange: 'WSJP · kernebetydninger',
            wsjpUrl: wsjp('rzucać'),
            kraefter: [
                {
                    id: 'kast',
                    color: '#38bdf8',
                    titleDa: 'Sende fysisk gennem luften',
                    titlePl: 'Posyłać przedmiot w powietrzu',
                    ex: 'rzucać piłkę · rzucać kamyk · rzucać śnieżką'
                },
                {
                    id: 'blik_lys',
                    color: '#fbbf24',
                    titleDa: 'Sende et hurtigt blik, lys eller ord',
                    titlePl: 'Posyłać spojrzenie, światło lub słowo',
                    ex: 'rzucać okiem · rzucać światło · rzucać hasło'
                },
                {
                    id: 'opgive',
                    color: '#4ade80',
                    titleDa: 'Kaste fra sig (stoppe / opgive)',
                    titlePl: 'Porzucać nawyk lub zajęcie',
                    ex: 'rzucać palenie · rzucać pracę · rzucać studia'
                },
                {
                    id: 'springe_i_oejne',
                    color: '#c084fc',
                    titleDa: 'Springe i øjnene (ramme sansen)',
                    titlePl: 'Zwracać nagłą uwagę',
                    ex: 'rzucać się w oczy · rzucać się na pomoc'
                }
            ],
            opgaver: [
                {
                    citatPl: 'Mój brat w zeszłym roku <strong>rzucił</strong> palenie i czuje się świetnie.',
                    citatDa: 'Min bror stoppede med at ryge sidste år og har det fantastisk.',
                    svar: 'opgive',
                    feedbackDa: 'Når man kaster en ting helt væk fra sig, slipper man forbindelsen til den - på polsk bruges det om vaner og job.',
                    feedbackPl: 'Odrzucenie czegoś od siebie w jednym zdecydowanym geście oznacza definitywne zerwanie z nawykiem.'
                },
                {
                    citatPl: 'Ten czerwony płaszcz od razu <strong>rzuca</strong> się w oczy w tłumie.',
                    citatDa: 'Den røde frakke springer straks i øjnene i mængden.',
                    svar: 'springe_i_oejne',
                    feedbackDa: 'Farven virker så stærk, at den næsten »kaster sig« direkte mod øjnene uden at spørge om lov.',
                    feedbackPl: 'Wyrazisty kolor lub kształt zdaje się sam »rzucać« w stronę wzroku obserwatora.'
                },
                {
                    citatPl: 'Nowe badania <strong>rzucają</strong> światło na historię tego miasta.',
                    citatDa: 'Ny forskning kaster lys over denne bys historie.',
                    svar: 'blik_lys',
                    feedbackDa: 'Ligesom et hurtigt kast når hen over et rum, sender nyt lys eller et hurtigt blik opmærksomheden direkte frem.',
                    feedbackPl: 'Światło, spojrzenie lub krótka uwaga lecą przez przestrzeń równie szybko jak rzucony przedmiot.'
                },
                {
                    citatPl: 'Dzieci <strong>rzucają</strong> sobie piłkę na plaży.',
                    citatDa: 'Børnene kaster bold til hinanden på stranden.',
                    svar: 'kast',
                    feedbackDa: 'Her er selve grundkraften i kroppen: armen svinger og sender bolden gennem luften.',
                    feedbackPl: 'To rdzeń fizyczny: zamach ręki posyła przedmiot po łuku przez powietrze.'
                }
            ]
        },
        {
            id: 'widziec',
            ord: 'widzieć',
            daGloss: 'se',
            ankerPl: 'Widzę góry z okna pociągu.',
            ankerDa: 'Jeg ser bjergene fra togvinduet.',
            wsjpRange: 'WSJP · kernebetydninger',
            wsjpUrl: wsjp('widzieć'),
            kraefter: [
                {
                    id: 'syn',
                    color: '#38bdf8',
                    titleDa: 'Opfatte med øjnene',
                    titlePl: 'Postrzegać wzrokiem',
                    ex: 'widzieć morze · widzieć znajomego · widzieć wyraźnie'
                },
                {
                    id: 'forstaa',
                    color: '#fbbf24',
                    titleDa: 'Forstå & gennemskue sammenhæng',
                    titlePl: 'Rozumieć i dostrzegać sens',
                    ex: 'widzieć sens · widzieć różnicę · widzieć problem'
                },
                {
                    id: 'synsvinkel',
                    color: '#4ade80',
                    titleDa: 'Opfatte fra en synsvinkel',
                    titlePl: 'Oceniać z własnej perspektywy',
                    ex: 'widzieć to inaczej · widzieć szansę · widzieć przyszłość'
                },
                {
                    id: 'moedes',
                    color: '#c084fc',
                    titleDa: 'Ses & mødes med nogen',
                    titlePl: 'Spotykać się z kimś',
                    ex: 'widzieć się z przyjaciółmi · widzimy się w piątek'
                }
            ],
            opgaver: [
                {
                    citatPl: 'Nie <strong>widzę</strong> sensu w powtarzaniu tej samej dyskusji.',
                    citatDa: 'Jeg ser ingen mening i at gentage den samme diskussion.',
                    svar: 'forstaa',
                    feedbackDa: 'Når en idé bliver klar i tanken, »ser« vi den for os - ligesom når tågen letter fra et landskab.',
                    feedbackPl: 'Zrozumienie działa jak wyraźny obraz: gdy coś ma sens, »widzimy« to jasno w myślach.'
                },
                {
                    citatPl: 'Dawno się nie <strong>widzieliśmy</strong> - może pójdziemy na herbatę?',
                    citatDa: 'Vi har ikke set hinanden længe - skal vi tage en kop te?',
                    svar: 'moedes',
                    feedbackDa: 'At »se hinanden« (widzieć się) er kroppens mest direkte tegn på, at man faktisk er i samme rum og mødes.',
                    feedbackPl: 'Wzajemne »widzenie się« oznacza osobiste spotkanie twarzą w twarz.'
                },
                {
                    citatPl: 'Każdy z nas <strong>widzi</strong> tę sprawę z nieco innej strony.',
                    citatDa: 'Hver af os ser denne sag fra en lidt anden vinkel.',
                    svar: 'synsvinkel',
                    feedbackDa: 'Hvor man står i rummet, afgør hvad øjet rammer - derfor bliver »at se« også til ens personlige vurdering.',
                    feedbackPl: 'Miejsce, z którego patrzymy, zmienia obraz - stąd czasownik oznacza też osobistą ocenę.'
                },
                {
                    citatPl: 'Z tarasu <strong>widzimy</strong> cały port i latarnię morską.',
                    citatDa: 'Fra terrassen ser vi hele havnen og fyrtårnet.',
                    svar: 'syn',
                    feedbackDa: 'Den rene sanseoplevelse med øjnene: synet rækker frit ud over vandet og bygningerne.',
                    feedbackPl: 'Podstawowe doświadczenie zmysłu wzroku - bezpośrednie postrzeganie przestrzeni.'
                }
            ]
        },
        {
            id: 'czuc',
            ord: 'czuć',
            daGloss: 'mærke / føle / lugte',
            ankerPl: 'Czuję ciepło słońca na twarzy.',
            ankerDa: 'Jeg mærker solens varme i ansigtet.',
            wsjpRange: 'WSJP · kernebetydninger',
            wsjpUrl: wsjp('czuć'),
            kraefter: [
                {
                    id: 'krop',
                    color: '#38bdf8',
                    titleDa: 'Mærke fysisk i kroppen',
                    titlePl: 'Odczuwać ciałem',
                    ex: 'czuć zimno · czuć zmęczenie · czuć ból'
                },
                {
                    id: 'lugt',
                    color: '#fbbf24',
                    titleDa: 'Lugte & smage i luften',
                    titlePl: 'Wyczuwać zapach lub smak',
                    ex: 'czuć kawę · czuć zapach chleba · czuć czosnek'
                },
                {
                    id: 'trivsel',
                    color: '#4ade80',
                    titleDa: 'Føle sig (indre stemning / trivsel)',
                    titlePl: 'Mieć samopoczucie i emocje',
                    ex: 'czuć się jak w domu · czuć się dobrze · czuć radość'
                },
                {
                    id: 'fornemme',
                    color: '#c084fc',
                    titleDa: 'Ane & fornemme en stemning',
                    titlePl: 'Wyczuwać nastrój lub intencję',
                    ex: 'czuć pismo nosem · czuć atmosferę · czuć zmianę'
                }
            ],
            opgaver: [
                {
                    citatPl: 'Już od progu <strong>czuję</strong> zapach świeżo pieczonego chleba.',
                    citatDa: 'Allerede fra dørtærsklen mærker jeg duften af friskbagt brød.',
                    svar: 'lugt',
                    feedbackDa: 'På polsk dækker <strong>czuć</strong> også næsens sansning - hvor dansk oftere skifter til »lugte« eller »dufte«.',
                    feedbackPl: 'W języku polskim <strong>czuć</strong> naturalnie obejmuje także zmysł węchu i smaku.'
                },
                {
                    citatPl: 'U was zawsze <strong>czuję</strong> się jak w domu.',
                    citatDa: 'Hos jer føler jeg mig altid som hjemme.',
                    svar: 'trivsel',
                    feedbackDa: 'Med <em>się</em> vender sansningen indad mod ens egen tilstand: hvordan kroppen og sindet har det i rummet.',
                    feedbackPl: 'Forma zwrotna <em>czuć się</em> opisuje wewnętrzny stan, komfort i nastrój człowieka.'
                },
                {
                    citatPl: 'W pokoju było cicho, ale każdy <strong>czuł</strong> lekkie napięcie.',
                    citatDa: 'Der var stille i rummet, men alle fornemmede en let spænding.',
                    svar: 'fornemme',
                    feedbackDa: 'Ligesom huden mærker et vejrskifte, registrerer sanserne en usynlig stemning mellem mennesker.',
                    feedbackPl: 'Tak jak skóra rejestruje zmianę pogody, tak intuicja wyczuwa napięcie w rozmowie.'
                },
                {
                    citatPl: 'Po długim marszu <strong>czuję</strong> przyjemne zmęczenie w nogach.',
                    citatDa: 'Efter den lange gåtur mærker jeg en behagelig træthed i benene.',
                    svar: 'krop',
                    feedbackDa: 'Den direkte kropslige fornemmelse i muskler og hud - kernen som alle de andre betydninger vokser ud af.',
                    feedbackPl: 'Bezpośrednie odczucie płynące z mięśni i ciała - punkt wyjścia dla pozostałych znaczeń.'
                }
            ]
        },
        {
            id: 'dawac',
            ord: 'dawać',
            daGloss: 'give',
            ankerPl: 'Daje dziecku jabłko do ręki.',
            ankerDa: 'Hun giver barnet et æble i hånden.',
            wsjpRange: 'WSJP · kernebetydninger',
            wsjpUrl: wsjp('dawać'),
            kraefter: [
                {
                    id: 'overraekke',
                    color: '#38bdf8',
                    titleDa: 'Overrække noget fysisk',
                    titlePl: 'Przekazywać do ręki',
                    ex: 'dawać prezent · dawać klucz · dawać bilet'
                },
                {
                    id: 'signal',
                    color: '#fbbf24',
                    titleDa: 'Give besked, tegn eller råd',
                    titlePl: 'Przekazywać sygnał lub informację',
                    ex: 'dać znać · dawać przykład · dawać radę (poradę)'
                },
                {
                    id: 'effekt',
                    color: '#4ade80',
                    titleDa: 'Skabe resultat & magte noget',
                    titlePl: 'Przynosić efekt i radzić sobie',
                    ex: 'dać radę · dawać efekty · dawać nadzieję'
                },
                {
                    id: 'plads',
                    color: '#c084fc',
                    titleDa: 'Give plads, fred eller lov',
                    titlePl: 'Pozwalać i zostawiać przestrzeń',
                    ex: 'daj mi spokój · dawać czas · dawać możliwość'
                }
            ],
            opgaver: [
                {
                    citatPl: '<strong>Daj</strong> znać, kiedy bezpiecznie dotrzesz na miejsce.',
                    citatDa: 'Giv besked, når du er nået sikkert frem.',
                    svar: 'signal',
                    feedbackDa: 'En besked rækkes over til modtageren ligesom en seddel i hånden. <em>Dać znać</em> er en af polsks mest brugte hverdagsfraser.',
                    feedbackPl: 'Informacja zostaje przekazana drugiej osobie niczym przedmiot z ręki do ręki.'
                },
                {
                    citatPl: 'Nie martw się tym zadaniem - na pewno <strong>dasz</strong> radę!',
                    citatDa: 'Bekymr dig ikke om den opgave - du skal nok klare det!',
                    svar: 'effekt',
                    feedbackDa: '<em>Dać radę</em> betyder bogstaveligt at »give udvej/løsning« - altså at finde kraften til at klare en opgave.',
                    feedbackPl: 'Zwrot <em>dać radę</em> oznacza znalezienie sposobu i siły, by sprostać wyzwaniu.'
                },
                {
                    citatPl: '<strong>Daj</strong> sobie jeszcze chwilę na spokojną decyzję.',
                    citatDa: 'Giv dig selv et øjeblik mere til en rolig beslutning.',
                    svar: 'plads',
                    feedbackDa: 'Man kan også »række« tid, ro og frirum til sig selv eller andre, så der er plads til at handle.',
                    feedbackPl: 'Można podarować sobie lub innym czas, spokój i przestrzeń do działania.'
                },
                {
                    citatPl: 'Na urodziny <strong>dajemy</strong> babci album ze wspólnymi zdjęciami.',
                    citatDa: 'Til fødselsdagen giver vi bedstemor et album med fælles billeder.',
                    svar: 'overraekke',
                    feedbackDa: 'Den konkrete grundbevægelse: en fysisk gave skifter ejer fra én hånd til en anden.',
                    feedbackPl: 'Podstawowy gest fizyczny: przekazanie konkretnego przedmiotu z rąk do rąk.'
                }
            ]
        }
    ],

    baneB: [
        {
            feltDa: 'Kraft & håndtering',
            feltPl: 'Siła i ruch rzeczy',
            saetningPl: 'Możesz tylko ____ okiem na ten e-mail przed wysłaniem?',
            saetningDa: 'Kan du lige kaste et blik på denne e-mail, før den sendes?',
            valg: [
                { ord: 'rzucić', kraftDa: 'sende noget hurtigt gennem luften i ét kast', kraftPl: 'posłać coś szybko jednym ruchem' },
                { ord: 'podnieść', kraftDa: 'løfte en tung ting op fra gulvet', kraftPl: 'unieść ciężki przedmiot w górę' },
                { ord: 'ciągnąć', kraftDa: 'trække noget tungt langsomt mod sig', kraftPl: 'przyciągać coś powoli do siebie' }
            ],
            correct: 0,
            feedbackDa: '<strong>rzucić okiem</strong> (kaste et blik) bruger kastets hurtige, korte bevægelse til et lynhurtigt overblik.',
            feedbackPl: '<strong>rzucić okiem</strong> przenosi szybki, krótki ruch rzutu na przelotne spojrzenie.'
        },
        {
            feltDa: 'Greb & støtte',
            feltPl: 'Chwyt i wsparcie',
            saetningPl: 'Jutro mam ważną rozmowę - ____ za mnie kciuki!',
            saetningDa: 'I morgen har jeg en vigtig samtale - kryds fingre for mig!',
            valg: [
                { ord: 'rzuć', kraftDa: 'slippe en ting og kaste den væk', kraftPl: 'puścić przedmiot i cisnąć nim przed siebie' },
                { ord: 'trzymaj', kraftDa: 'lukke hånden fast om noget uden at give slip', kraftPl: 'zacisnąć dłoń i nie puszczać' },
                { ord: 'otwórz', kraftDa: 'åbne en dør eller et låg på vid gab', kraftPl: 'rozewrzeć drzwi lub pokrywkę' }
            ],
            correct: 1,
            feedbackDa: '<strong>trzymać kciuki</strong> bygger på den fysiske gestus, hvor man knytter begge hænder fast om hver sin tommelfinger - man holder fast på heldet for en anden.',
            feedbackPl: '<strong>trzymać kciuki</strong> opiera się na mocnym uścisku dłoni, który symbolicznie zatrzymuje szczęście.'
        },
        {
            feltDa: 'Deltagelse & fællesskab',
            feltPl: 'Udział i wspólnota',
            saetningPl: 'Czy w tym roku też ____ udział w lokalnym biegu?',
            saetningDa: 'Deltager du også i det lokale løb i år?',
            valg: [
                { ord: 'kładziesz', kraftDa: 'lægge en ting vandret ned på en flade', kraftPl: 'położyć rzecz poziomo na powierzchni' },
                { ord: 'rzucasz', kraftDa: 'kaste en genstand bort gennem luften', kraftPl: 'odrzucić przedmiot przez powietrze' },
                { ord: 'bierzesz', kraftDa: 'række ud og gribe sin egen del ind til sig', kraftPl: 'sięgnąć ręką i przejąć swoją część' }
            ],
            correct: 2,
            feedbackDa: '<strong>brać udział</strong> (tage del) billedliggør, at du rækker ud og tager din plads i fællesskabet.',
            feedbackPl: '<strong>brać udział</strong> obrazuje gest sięgnięcia po własną część we wspólnym wydarzeniu.'
        },
        {
            feltDa: 'Vilje & balance',
            feltPl: 'Wola i postawa',
            saetningPl: 'Mimo trudnych negocjacji udało jej się ____ na swoim.',
            saetningDa: 'Trods svære forhandlinger lykkedes det hende at få sin vilje igennem.',
            valg: [
                { ord: 'położyć', kraftDa: 'lægge noget fladt ned til hvile', kraftPl: 'ułożyć coś płasko na boku' },
                { ord: 'postawić', kraftDa: 'stille noget fast og oprejst på sit eget felt', kraftPl: 'ustawić coś mocno i pionowo na swoim miejscu' },
                { ord: 'zwinąć', kraftDa: 'rulle et tæppe eller papir sammen', kraftPl: 'zwinąć dywan lub papier w rulon' }
            ],
            correct: 1,
            feedbackDa: '<strong>postawić na swoim</strong> bruger den oprejste, faste placering til at vise, at man holder fast i sin egen beslutning.',
            feedbackPl: '<strong>postawić na swoim</strong> łączy stabilne, pionowe ustawienie z obroną własnego zdania.'
        },
        {
            feltDa: 'Bevægelse & retning',
            feltPl: 'Ruch i kierunek',
            saetningPl: 'Cierpliwość często ____ w parze z dobrymi wynikami.',
            saetningDa: 'Tålmodighed går ofte hånd i hånd med gode resultater.',
            valg: [
                { ord: 'idzie', kraftDa: 'bevæge sig fremad side om side i samme takt', kraftPl: 'poruszać się naprzód ramię w ramię' },
                { ord: 'siedzi', kraftDa: 'hvile stille på en stol uden at flytte sig', kraftPl: 'spoczywać nieruchomo na krześle' },
                { ord: 'leży', kraftDa: 'ligge vandret og urørligt på gulvet', kraftPl: 'spoczywać płasko i bez ruchu' }
            ],
            correct: 0,
            feedbackDa: '<strong>iść w parze</strong> viser to ting, der vandrer i samme retning i samme takt - ligesom et par på stien.',
            feedbackPl: '<strong>iść w parze</strong> pokazuje dwa zjawiska, które kroczą razem w tym samym tempie.'
        },
        {
            feltDa: 'Syn & indsigt',
            feltPl: 'Wzrok i zrozumienie',
            saetningPl: 'Po tej rozmowie wreszcie ____ sens całego projektu.',
            saetningDa: 'Efter den samtale ser jeg endelig meningen med hele projektet.',
            valg: [
                { ord: 'słyszę', kraftDa: 'opfatte en lyd gennem ørerne', kraftPl: 'odbierać dźwięk uszami' },
                { ord: 'trzymam', kraftDa: 'holde fast om en fysisk genstand i hånden', kraftPl: 'ściskać przedmiot w dłoni' },
                { ord: 'widzę', kraftDa: 'opfatte et klart billede foran øjnene', kraftPl: 'dostrzegać wyraźny obraz przed oczami' }
            ],
            correct: 2,
            feedbackDa: '<strong>widzieć sens</strong> forbinder klart syn med klar forståelse - når mønsteret træder frem, kan man »se« det.',
            feedbackPl: '<strong>widzieć sens</strong> łączy ostrość wzroku z jasnością myśli i zrozumieniem całości.'
        },
        {
            feltDa: 'Sansning & rum',
            feltPl: 'Zmysły i przestrzeń',
            saetningPl: 'Rozgość się proszę i ____ się u nas jak w domu.',
            saetningDa: 'Gør dig det endelig bekvemt og føl dig som hjemme hos os.',
            valg: [
                { ord: 'patrz', kraftDa: 'rette blikket skarpt ud mod en ting', kraftPl: 'skierować wzrok na konkretny punkt' },
                { ord: 'czuj', kraftDa: 'mærke varme, ro og tryghed i hele kroppen', kraftPl: 'odczuwać ciepło i swobodę całym ciałem' },
                { ord: 'stój', kraftDa: 'blive stående oprejst på én fast plet', kraftPl: 'pozostać nieruchomo w pionie' }
            ],
            correct: 1,
            feedbackDa: '<strong>czuć się jak w domu</strong> bruger kroppens sansning af tryghed og ro til at beskrive gæstfrihed.',
            feedbackPl: '<strong>czuć się jak w domu</strong> przenosi fizyczne poczucie bezpieczeństwa na atmosferę gościnności.'
        },
        {
            feltDa: 'Udveksling & handlekraft',
            feltPl: 'Wymiana i sprawczość',
            saetningPl: 'To ciężka walizka, ale spokojnie ____ radę ją wnieść.',
            saetningDa: 'Det er en tung kuffert, men jeg skal nok klare at bære den op.',
            valg: [
                { ord: 'dam', kraftDa: 'række en løsning eller kraft frem til opgaven', kraftPl: 'przekazać siłę i rozwiązanie wobec zadania' },
                { ord: 'wezmę', kraftDa: 'samle en ting op fra bordet til sig selv', kraftPl: 'zabrać przedmiot ze stołu do siebie' },
                { ord: 'rzucę', kraftDa: 'kaste noget hurtigt væk gennem luften', kraftPl: 'cisnąć coś szybko przed siebie' }
            ],
            correct: 0,
            feedbackDa: '<strong>dać radę</strong> (egentlig »give råd/udvej«) er polsks hverdagsudtryk for at magte og klare en opgave.',
            feedbackPl: '<strong>dać radę</strong> to podstawowy polski zwrot oznaczający sprostanie trudnemu zadaniu.'
        }
    ],

    baneC: [
        {
            ord: 'stać',
            wsjpUrl: wsjp('stać'),
            missionDa: 'Slå <strong>stać</strong> op i WSJP. Ud over »at stå oprejst« findes vendingen <em>»stać mnie na to«</em> - hvad betyder den?',
            missionPl: 'Sprawdź <strong>stać</strong> w WSJP. Oprócz pozycji pionowej istnieje zwrot <em>»stać mnie na to«</em> - co oznacza?',
            valgDa: [
                'At have råd til / økonomisk eller mental bæreevne til noget',
                'At stå i kø ved kassen i supermarkedet',
                'At stoppe uret på væggen'
            ],
            valgPl: [
                'Mieć wystarczające środki finansowe lub możliwości na coś',
                'Stać w kolejce przy kasie w sklepie',
                'Zatrzymać zegar na ścianie'
            ],
            correct: 0,
            feedbackDa: 'Præcis! Den fysiske bæreevne i at kunne »stå fast« bliver i polsk til økonomisk eller menneskelig formåen: <em>stać mnie na nowy rower</em> (jeg har råd til en ny cykel).',
            feedbackPl: 'Dokładnie! Fizyczna zdolność utrzymania się w pionie przenosi się na zasoby i możliwości: <em>stać mnie na nowy rower</em>.'
        },
        {
            ord: 'chodzić',
            wsjpUrl: wsjp('chodzić'),
            missionDa: 'Slå <strong>chodzić</strong> op i WSJP. Hvad betyder det allestedsnærværende hverdagsspørgsmål <em>»o co chodzi?«</em>?',
            missionPl: 'Sprawdź <strong>chodzić</strong> w WSJP. Co oznacza codzienne pytanie <em>»o co chodzi?«</em>?',
            valgDa: [
                'Hvilken bus der kører mod banegården',
                'Hvor mange kilometer man har gået i dag',
                'Hvad det drejer sig om / hvad sagen handler om'
            ],
            valgPl: [
                'Który autobus jedzie w stronę dworca',
                'Ile kilometrów przeszło się dzisiaj pieszo',
                'Czego dotyczy sprawa i jaki jest jej sedno'
            ],
            correct: 2,
            feedbackDa: 'Lige præcis! Bevægelsen i <em>chodzić</em> bruges billedligt om det emne eller mål, en samtale »kredser omkring«: <em>o co tu chodzi?</em>',
            feedbackPl: 'Świetnie! Ruch z czasownika <em>chodzić</em> oznacza w przenośni cel lub główny temat, wokół którego toczy się rozmowa.'
        },
        {
            ord: 'trzymać',
            wsjpUrl: wsjp('trzymać'),
            missionDa: 'Slå <strong>trzymać</strong> op i WSJP. Når man siger <em>»trzymać fason«</em>, hvilken betydning gemmer sig bag grebet?',
            missionPl: 'Sprawdź <strong>trzymać</strong> w WSJP. Co oznacza frazeologizm <em>»trzymać fason«</em>?',
            valgDa: [
                'At sy knapper i en gammel vinterjakke',
                'At bevare fatningen, stilen og værdigheden under pres',
                'At holde døren åben for naboerne'
            ],
            valgPl: [
                'Przyszywać guziki do starej kurtki zimowej',
                'Zachować spokój, klasę i opanowanie mimo trudności',
                'Przytrzymać drzwi otwarte dla sąsiadów'
            ],
            correct: 1,
            feedbackDa: 'Rigtigt! <em>Fason</em> betyder snit eller form - at »holde formen« betyder at bevare roen og værdigheden, selv når noget bliver presset.',
            feedbackPl: 'Zgadza się! <em>Trzymać fason</em> to utrzymać dobrą formę i opanowanie nawet w wymagającej sytuacji.'
        },
        {
            ord: 'rzucić',
            wsjpUrl: wsjp('rzucić'),
            missionDa: 'Slå <strong>rzucić</strong> op i WSJP. I vendingen <em>»rzucić palenie«</em> bruges kastet på en særlig måde - hvad betyder udtrykket?',
            missionPl: 'Sprawdź <strong>rzucić</strong> w WSJP. Jakie znaczenie ma czasownik w codziennym zwrocie <em>»rzucić palenie«</em>?',
            valgDa: [
                'At stoppe helt med at ryge (kaste vanen fra sig)',
                'At tænde et bål i haven om aftenen',
                'At kaste en pakke tændstikker hen over bordet'
            ],
            valgPl: [
                'Całkowicie przestać palić papierosy (zerwać z nałogiem)',
                'Rozpalić wieczorem ognisko w ogrodzie',
                'Przerzucić pudełko zapałek przez stół'
            ],
            correct: 0,
            feedbackDa: 'Præcis! At kaste noget fra sig med ét beslutsomt sving bruges på polsk om at droppe en vane, et job eller et studium: <em>rzucić palenie / pracę</em>.',
            feedbackPl: 'Dokładnie! Zdecydowany ruch odrzucenia przedmiotu oznacza w polszczyźnie całkowite rozstanie z nawykiem lub zajęciem.'
        },
        {
            ord: 'brać',
            wsjpUrl: wsjp('brać'),
            missionDa: 'Slå <strong>brać</strong> op i WSJP. Hvad betyder den idiomatiske vending <em>»brać coś za dobrą monetę«</em>?',
            missionPl: 'Sprawdź <strong>brać</strong> w WSJP. Co oznacza idiom <em>»brać coś za dobrą monetę«</em>?',
            valgDa: [
                'At veksle danske kroner til polske złoty i banken',
                'At samle gamle mønter på et loppemarked',
                'At tage noget for gode varer og tro på det uden mistanke'
            ],
            valgPl: [
                'Wymieniać duńskie korony na polskie złote w banku',
                'Zbierać stare monety na pchlim targu',
                'Przyjąć coś z pełnym zaufaniem jako prawdziwe i szczere'
            ],
            correct: 2,
            feedbackDa: 'Spot on! Ligesom man tager imod en ægte mønt uden at bide i den, tager man en andens ord for gode varer - fuldstændig som på dansk!',
            feedbackPl: 'Celnie! Tak jak przyjmuje się prawdziwą monetę bez sprawdzania, tak przyjmuje się czyjeś słowa jako szczere.'
        }
    ]
};
