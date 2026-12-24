/**
 * polsk_sansning_part2.js
 * Hovedflade 4, 5 og 6 (16 stationer) til "Grammatik og min sansning af verden - Polsk".
 * Bygget efter @sansning-principper: jargonfri hverdagskontraster, præcis én kontrast pr. station,
 * hverdagspolsk uden svarlækage og ingen Unicode-emojis.
 */

export const POLSK_SANSNING_REALMS_PART2 = [
  // ===========================================================================
  // HOVEDFLADE 4: Rum, Retning & Perspektiv
  // ===========================================================================
  {
    id: 'pl_flade4',
    num: 4,
    titleDa: 'Rum, retning & perspektiv',
    titlePl: 'Przestrzeń, kierunek i perspektywa',
    subtitleDa: 'På stedet eller på vej derhen?',
    storyRef: { id: 'bazyliszek', label: 'Bazyliszek · Del 2', step: 'del-2' },
    pathLabels: ['Lokativ vs. retning', 'Steds-par', 'Egen vs. andens', 'Køn & fokus', 'Her vs. der', 'Ty vs. Pan/Pani'],
    stations: [
      {
        num: '4.1',
        id: 'pl_lokativ_retning',
        titleDa: 'I ro (lokativ) eller bevægelse?',
        titlePl: 'Miejsce (miejscownik) czy kierunek?',
        svgType: 'loc_dir',
        modes: [
          {
            key: 'loc',
            labelDa: 'I ro på stedet (w biurze · na północy)',
            labelPl: 'W miejscu (w biurze · na północy)',
            sentencePl: 'Marek pracuje w biurze, a jego siostra mieszka na północy.',
            whyDa: 'Når noget er i ro på et sted (hvor?), bruger polsk lokativ - ofte med endelsen -e eller -y/-i: w biurze (på kontoret), na północy (i nord).',
            whyPl: 'Gdy coś znajduje się w jednym miejscu (gdzie?), używamy miejscownika: w biurze, na północy.'
          },
          {
            key: 'dir',
            labelDa: 'Bevægelse hen imod (do biura · na północ)',
            labelPl: 'Ruch w stronę celu (do biura · na północ)',
            sentencePl: 'Rano Marek jedzie do biura, a w piątek leci na północ.',
            whyDa: 'Når noget bevæger sig hen mod et mål (hvorhen?), skifter både forholdsord og endelse: do biura (ind til kontoret - genitiv) og na północ (mod nord - akkusativ).',
            whyPl: 'Gdy mówimy o ruchu do celu (dokąd?), zmieniamy przyimek i przypadek: do biura (dopełniacz), na północ (biernik).'
          }
        ],
        quickTasks: [
          {
            promptDa: 'Anna sidder allerede på kontoret og drikker kaffe. Vælg den rigtige form:',
            promptPl: 'Anna jest już w pracy i pije kawę. Wybierz właściwą formę:',
            sentencePl: 'Anna siedzi dzisiaj ___ i pije kawę.',
            options: ['w biurze', 'do biura'],
            correct: 0,
            targetMode: 'loc',
            feedbackDa: 'Rigtigt - hun sidder allerede i ro på stedet, så vi bruger lokativ: w biurze (på kontoret).',
            feedbackPl: 'Dobrze - Anna już tam jest (gdzie?), więc używamy miejscownika: w biurze.'
          },
          {
            promptDa: 'Bussen kører klokken otte, og Piotr skal ind på kontoret. Vælg:',
            promptPl: 'Autobus odjeżdża o ósmej i Piotr jedzie do pracy. Wybierz:',
            sentencePl: 'O ósmej Piotr jedzie autobusem ___.',
            options: ['w biurze', 'do biura'],
            correct: 1,
            targetMode: 'dir',
            feedbackDa: 'Rigtigt - han er på vej mod et mål (bevægelse), så det hedder do biura (til kontoret).',
            feedbackPl: 'Dobrze - to ruch w stronę celu (dokąd?), więc mówimy: do biura.'
          },
          {
            promptDa: 'I weekenden tager vennerne nordpå til kysten. Vælg:',
            promptPl: 'W weekend przyjaciele jadą nad morze. Wybierz:',
            sentencePl: 'W sobotę znajomi jadą pociągiem ___.',
            options: ['na północy', 'na północ'],
            correct: 1,
            targetMode: 'dir',
            feedbackDa: 'Rigtigt - toget bevæger sig mod nord, så vi bruger retning: na północ (nordpå / mod nord).',
            feedbackPl: 'Dobrze - pociąg jedzie w kierunku celu (dokąd?), więc wybieramy: na północ.'
          },
          {
            promptDa: 'Dine forældre står allerede i køkkenet og laver aftensmad. Vælg:',
            promptPl: 'Twoi rodzice są już w kuchni i przygotowują kolację. Wybierz:',
            sentencePl: 'Moi rodzice gotują już kolację ___.',
            options: ['do kuchni', 'w kuchni'],
            correct: 1,
            targetMode: 'loc',
            feedbackDa: 'Rigtigt - de er allerede i ro på stedet, så vi bruger lokativ: w kuchni (i køkkenet).',
            feedbackPl: 'Dobrze - rodzice już tam są (gdzie?), więc używamy miejscownika: w kuchni.'
          },
          {
            promptDa: 'Din søster har boet fast i det sydlige Polen i tre år. Vælg:',
            promptPl: 'Twoja siostra od trzech lat mieszka w południowej części Polski. Wybierz:',
            sentencePl: 'Moja siostra mieszka od trzech lat ___.',
            options: ['na południu', 'na południe'],
            correct: 0,
            targetMode: 'loc',
            feedbackDa: 'Rigtigt - hun bor fast et sted uden bevægelse mod et mål, så vi bruger lokativ: na południu (i syd).',
            feedbackPl: 'Dobrze - to stałe miejsce zamieszkania (gdzie?), więc wybieramy miejscownik: na południu.'
          }
        ],
        bridgeLines: [
          'Nu kan du høre forskel på et sted i ro (w biurze) og en bevægelse derhen (do biura).',
          'Næste skridt er de korte steds-par i kroppen: nede eller ned, inde eller ind?'
        ],
        isEnding: false
      },
      {
        num: '4.2',
        id: 'pl_steds_par',
        titleDa: 'Steds-par i kroppen: hvor eller hvorhen?',
        titlePl: 'Pary przestrzenne: gdzie czy dokąd?',
        svgType: 'place_pairs',
        modes: [
          {
            key: 'static',
            labelDa: 'På stedet (na dole · w środku · gdzie)',
            labelPl: 'W miejscu (na dole · w środku · gdzie)',
            sentencePl: 'Gdzie są klucze? Leżą na dole, w środku torby.',
            whyDa: 'Ligesom dansk skelner mellem nede/ned og inde/ind, har polsk faste par for ro på stedet: gdzie (hvor), na dole (nede), w środku (inden i).',
            whyPl: 'Dla pozycji bez ruchu (gdzie?) używamy form statycznych: na dole, w środku, gdzie.'
          },
          {
            key: 'toward',
            labelDa: 'På vej ind eller ned (na dół · do środka · dokąd)',
            labelPl: 'Ruch w kierunku (na dół · do środka · dokąd)',
            sentencePl: 'Dokąd idziesz? Schodzę na dół i wchodzę do środka.',
            whyDa: 'Så snart kroppen flytter sig over en grænse, skifter hele parret: dokąd (hvorhen), na dół (ned), do środka (ind i).',
            whyPl: 'Gdy ciało przekracza granicę i porusza się do celu, zmieniamy formy na kierunkowe: dokąd, na dół, do środka.'
          }
        ],
        quickTasks: [
          {
            promptDa: 'Din ven står allerede nede ved indgangen og venter. Vælg:',
            promptPl: 'Twój znajomy już czeka przy wejściu. Wybierz:',
            sentencePl: 'Kamil czeka na nas ___ przy drzwiach.',
            options: ['na dole', 'na dół'],
            correct: 0,
            targetMode: 'static',
            feedbackDa: 'Rigtigt - han står allerede stille dernede, så vi bruger na dole (nede).',
            feedbackPl: 'Dobrze - Kamil stoi w miejscu (gdzie?), więc: na dole.'
          },
          {
            promptDa: 'Det regner udenfor, så I går hurtigt ind i caféen. Vælg:',
            promptPl: 'Na dworze pada deszcz, więc szybko wchodzicie do kawiarni. Wybierz:',
            sentencePl: 'Pada deszcz - chodźmy szybko ___!',
            options: ['w środku', 'do środka'],
            correct: 1,
            targetMode: 'toward',
            feedbackDa: 'Rigtigt - I bevæger jer udefra og ind over dørtrinnet, så det hedder do środka (ind / indenfor).',
            feedbackPl: 'Dobrze - przekraczamy próg (ruch do celu), więc mówimy: do środka.'
          },
          {
            promptDa: 'Du møder din kollega med en kuffert ved bussen og spørger hvorhen hun skal. Vælg:',
            promptPl: 'Spotykasz koleżankę z walizką na przystanku i pytasz o kierunek podróży. Wybierz:',
            sentencePl: '___ jedziesz z taką dużą walizką?',
            options: ['Gdzie', 'Dokąd'],
            correct: 1,
            targetMode: 'toward',
            feedbackDa: 'Rigtigt - når du spørger om retning og rejsemål, hedder det præcist Dokąd (hvorhen).',
            feedbackPl: 'Dobrze - kiedy pytamy o cel ruchu, najdokładniejsze pytanie to: Dokąd.'
          },
          {
            promptDa: 'Mælken står allerede inde i køleskabet efter indkøbsturen. Vælg:',
            promptPl: 'Mleko po zakupach jest już w lodówce. Wybierz:',
            sentencePl: 'Mleko stoi już ___ lodówki.',
            options: ['do środka', 'w środku'],
            correct: 1,
            targetMode: 'static',
            feedbackDa: 'Rigtigt - mælken står stille på sin plads uden bevægelse, så det hedder w środku (inden i).',
            feedbackPl: 'Dobrze - mleko stoi w miejscu (gdzie?), więc mówimy: w środku.'
          },
          {
            promptDa: 'Du kan ikke finde din togbillet i tasken og spørger, hvor den er. Vælg:',
            promptPl: 'Szukasz biletu kolejowego w torbie i pytasz o jego miejsce. Wybierz:',
            sentencePl: '___ jest mój bilet na pociąg?',
            options: ['Gdzie', 'Dokąd'],
            correct: 0,
            targetMode: 'static',
            feedbackDa: 'Rigtigt - du spørger efter en tings faste placering uden bevægelse, så det hedder Gdzie (hvor).',
            feedbackPl: 'Dobrze - pytasz o miejsce, w którym coś leży, więc wybieramy: Gdzie.'
          }
        ],
        bridgeLines: [
          'Nu mærker du tærsklen i kroppen: na dole bliver til na dół, og w środku bliver til do środka.',
          'Næste skridt handler om perspektiv mellem mennesker: er det ens egen ting eller en andens?'
        ],
        isEnding: false
      },
      {
        num: '4.3',
        id: 'pl_swoj_jego',
        titleDa: 'Egen (swój) eller en andens (jego / jej)?',
        titlePl: 'Własne (swój) czy cudze (jego / jej)?',
        svgType: 'reflexive',
        modes: [
          {
            key: 'own',
            labelDa: 'Egen - peger tilbage (swój / swoją)',
            labelPl: 'Własne - wraca do podmiotu (swój / swoją)',
            sentencePl: 'Tomasz czyta swoją książkę przy kawie.',
            whyDa: 'Swój / swoją / swoje fungerer som dansk "sin / sit / sine" - men bruges i ALLE personer (jeg, du, han, hun, vi), så snart ejeren er sætningens eget subjekt.',
            whyPl: 'Zaimek swój (swoją, swoje) zawsze wraca do podmiotu zdania - oznacza rzecz należącą do wykonawcy czynności.'
          },
          {
            key: 'other',
            labelDa: 'En andens - peger ud (jego / jej)',
            labelPl: 'Cudze - wskazuje inną osobę (jego / jej)',
            sentencePl: 'Tomasz czyta jego książkę, bo kolega zapomniał jej zabrać.',
            whyDa: 'Når du bruger jego (hans) eller jej (hendes) om en tredje person, peger det ud på en ANDEN person end subjektet - præcis som dansk "hans/hendes" i stedet for "sin".',
            whyPl: 'Gdy w trzeciej osobie używamy jego albo jej, wskazujemy na inną osobę niż podmiot zdania.'
          }
        ],
        quickTasks: [
          {
            promptDa: 'Maja har glemt sin egen kop på kontoret. Vælg det ord der peger tilbage på Maja:',
            promptPl: 'Maja zapomniała własnego kubka w biurze. Wybierz słowo wskazujące na Maję:',
            sentencePl: 'Maja zapomniała zabrać ___ kubek z pracy.',
            options: ['swój', 'jej'],
            correct: 0,
            targetMode: 'own',
            feedbackDa: 'Rigtigt - det er Majas egen kop, så vi peger tilbage på subjektet med swój (sin).',
            feedbackPl: 'Dobrze - to kubek samej Mai (podmiotu), więc używamy: swój.'
          },
          {
            promptDa: 'Adam har lånt en vens cykel - det er altså ikke Adams egen. Vælg:',
            promptPl: 'Adam pożyczył rower od kolegi - to nie jest rower Adama. Wybierz:',
            sentencePl: 'Adam jedzie do pracy na ___ rowerze.',
            options: ['swoim', 'jego'],
            correct: 1,
            targetMode: 'other',
            feedbackDa: 'Rigtigt - cyklen tilhører en anden mand (vennen), så vi peger væk fra subjektet med jego (hans).',
            feedbackPl: 'Dobrze - rower należy do innej osoby (kolegi), więc mówimy: jego.'
          },
          {
            promptDa: 'Ewa ringer til sin egen søster på vej hjem i bussen. Vælg:',
            promptPl: 'Ewa dzwoni do własnej siostry w drodze powrotnej autobusem. Wybierz:',
            sentencePl: 'W autobusie Ewa dzwoni do ___ siostry.',
            options: ['swojej', 'jej'],
            correct: 0,
            targetMode: 'own',
            feedbackDa: 'Rigtigt - det er Ewas egen søster, så vi bruger swojej (sin). Med jej ville det være en anden kvindes søster.',
            feedbackPl: 'Dobrze - to siostra samej Ewy, więc: swojej. Forma jej oznaczałaby siostrę innej kobiety.'
          },
          {
            promptDa: 'Zofia lufter sin venindes hund, mens veninden er bortrejst - det er altså ikke Zofias egen hund. Vælg:',
            promptPl: 'Zofia opiekuje się psem koleżanki podczas jej wyjazdu - to nie jest pies Zofii. Wybierz:',
            sentencePl: 'Zofia wyszła na spacer z ___ psem.',
            options: ['jej', 'swoim'],
            correct: 0,
            targetMode: 'other',
            feedbackDa: 'Rigtigt - hunden tilhører en anden kvinde (veninden), så vi peger ud fra subjektet med jej (hendes).',
            feedbackPl: 'Dobrze - pies należy do koleżanki, a nie do Zofii, więc używamy: jej.'
          },
          {
            promptDa: 'Kamil laver aftensmad i sin brors køkken, mens broren er på ferie. Vælg:',
            promptPl: 'Kamil gotuje w mieszkaniu brata, który wyjechał na urlop. Wybierz:',
            sentencePl: 'Kamil gotuje obiad w ___ kuchni.',
            options: ['swojej', 'jego'],
            correct: 1,
            targetMode: 'other',
            feedbackDa: 'Rigtigt - køkkenet er brorens og ikke Kamils eget, så vi bruger jego (hans).',
            feedbackPl: 'Dobrze - kuchnia należy do innej osoby (brata), dlatego mówimy: jego.'
          }
        ],
        bridgeLines: [
          'Nu kan du skelne skarpt mellem egen ting (swój) og en andens (jego / jej).',
          'På sidste station i rummet ser vi på fokus-ordet sam og hvordan datiden afslører, hvem der handlede.'
        ],
        isEnding: false
      },
      {
        num: '4.4',
        id: 'pl_datidskoen_sam',
        titleDa: 'Fokus-ordet sam & hvem der handlede i datid',
        titlePl: 'Słowo sam oraz rodzaj w czasie przeszłym',
        svgType: 'past_sam',
        modes: [
          {
            key: 'point',
            labelDa: 'Selve punktet (na sam szczyt · w samym centrum)',
            labelPl: 'Dokładny punkt (na sam szczyt · w samym centrum)',
            sentencePl: 'Marta weszła na sam szczyt i spojrzała na miasto.',
            whyDa: 'Foran et navneord zoomer sam / sama / samo helt ind på selve punktet: na sam szczyt (helt op på selve toppen). Samtidig viser datidsendelsen kønnet: -ł (han), -ła (hun), -ło (intetkøn).',
            whyPl: 'Przed rzeczownikiem słowo sam wzmacnia dokładny punkt (na sam szczyt). Końcówka czasu przeszłego pokazuje rodzaj: -ł (on), -ła (ona), -ło (ono).'
          },
          {
            key: 'alone',
            labelDa: 'Alene / selv (mieszka sam · zrobiła to sama)',
            labelPl: 'Samotnie / samodzielnie (mieszka sam · zrobiła sama)',
            sentencePl: 'Piotr mieszka sam, a obiad ugotował sam.',
            whyDa: 'Står sam / sama efter verbet, betyder det "alene" eller "helt selv". Endelsen følger personen - ligesom datidsverbet: Piotr ugotował sam (-ł), Anna ugotowała sama (-ła).',
            whyPl: 'Po czasowniku sam / sama oznacza "bez nikogo" albo "samodzielnie" i zgadza się z rodzajem podmiotu: ugotował sam, ugotowała sama.'
          }
        ],
        quickTasks: [
          {
            promptDa: 'Caféen ligger helt inde i selve bymidten. Vælg den rigtige form:',
            promptPl: 'Kawiarnia znajduje się dokładnie w środku miasta. Wybierz właściwą formę:',
            sentencePl: 'Ta nowa kawiarnia jest w ___ centrum.',
            options: ['samym', 'sam'],
            correct: 0,
            targetMode: 'point',
            feedbackDa: 'Rigtigt - w samym centrum (i selve centrum) bruger lokativ-formen samym for at zoome helt ind på punktet.',
            feedbackPl: 'Dobrze - w samym centrum (miejscownik) precyzyjnie wskazuje dokładny punkt w mieście.'
          },
          {
            promptDa: 'Karolina (kvinde) bar hele den tunge kasse op ad trappen helt selv. Vælg:',
            promptPl: 'Karolina wniosła ciężkie pudełko po schodach bez pomocy. Wybierz:',
            sentencePl: 'Karolina ___ ciężkie pudełko całkiem sama.',
            options: ['wniosła', 'wniósł'],
            correct: 0,
            targetMode: 'alone',
            feedbackDa: 'Rigtigt - fordi Karolina er kvinde, ender datidsverbet på -ła: wniosła (bar op) sammen med sama (selv).',
            feedbackPl: 'Dobrze - podmiotem jest kobieta (Karolina), więc czas przeszły ma końcówkę -ła: wniosła.'
          },
          {
            promptDa: 'Tomek (mand) boede alene i en lille lejlighed sidste år. Vælg:',
            promptPl: 'Tomek nie miał współlokatorów w zeszłym roku. Wybierz:',
            sentencePl: 'W zeszłym roku Tomek ___ całkiem sam.',
            options: ['mieszkała', 'mieszkał'],
            correct: 1,
            targetMode: 'alone',
            feedbackDa: 'Rigtigt - Tomek er mand, så datiden tager -ł: mieszkał (boede) sammen med sam (alene).',
            feedbackPl: 'Dobrze - Tomek to rodzaj męski, więc czas przeszły ma końcówkę -ł: mieszkał sam.'
          },
          {
            promptDa: 'Vores tog ankom helt til allersidst på dagen. Vælg den rigtige form:',
            promptPl: 'Nasz pociąg dotarł dokładnie na zakończenie dnia. Wybierz właściwą formę:',
            sentencePl: 'Nasz pociąg przyjechał na ___ koniec dnia.',
            options: ['sama', 'sam'],
            correct: 1,
            targetMode: 'point',
            feedbackDa: 'Rigtigt - koniec (slutning) er hankøn, så fokus-ordet hedder sam: na sam koniec (helt til selve slutningen).',
            feedbackPl: 'Dobrze - słowo koniec ma rodzaj męski, więc dla podkreślenia dokładnego punktu mówimy: na sam koniec.'
          },
          {
            promptDa: 'Vores lejlighed ligger lige op ad selve parken. Vælg den rigtige form:',
            promptPl: 'Nasze mieszkanie znajduje się tuż obok parku. Wybierz właściwą formę:',
            sentencePl: 'Mieszkamy przy ___ parku.',
            options: ['samym', 'samo'],
            correct: 0,
            targetMode: 'point',
            feedbackDa: 'Rigtigt - przy samym parku (lige ved selve parken) bruger lokativ-formen samym for at zoome helt ind på stedet.',
            feedbackPl: 'Dobrze - po przyimku przy używamy miejscownika, więc dokładne położenie podkreślamy formą: samym.'
          }
        ],
        bridgeLines: [
          'Nu sidder fokus-ordet sam og datidens kønsendelser sammen i én bevægelse.',
          'Næste skridt er afstanden i rummet: peger du på noget lige her (ten / ta / to) eller derovre (tamten / tamta / tamto)?'
        ],
        isEnding: false
      },
      {
        num: '4.5',
        id: 'pl_ten_tamten',
        titleDa: 'Tæt på (ten / ta / to) eller derovre (tamten / tamta / tamto)?',
        titlePl: 'Blisko (ten / ta / to) czy tam dalej (tamten / tamta / tamto)?',
        svgType: 'near_far',
        modes: [
          {
            key: 'near',
            labelDa: 'Her tæt på (ten · ta · to)',
            labelPl: 'Tutaj blisko (ten · ta · to)',
            sentencePl: 'Ten kubek stoi tuż obok mnie, a ta książka leży na moim stole.',
            whyDa: 'Når noget er lige ved hånden eller tæt på dig, bruger polsk ten (hankøn), ta (hunkøn) og to (intetkøn) - ligesom dansk "denne / dette" eller "den her".',
            whyPl: 'Gdy coś jest blisko nas, w zasięgu ręki, używamy zaimków: ten (rodzaj męski), ta (żeński) oraz to (nijaki).'
          },
          {
            key: 'far',
            labelDa: 'Derovre længere væk (tamten · tamta · tamto)',
            labelPl: 'Tam dalej (tamten · tamta · tamto)',
            sentencePl: 'Tamten stolik przy oknie jest wolny, a tamto okno wychodzi na park.',
            whyDa: 'Når du peger på noget længere væk i rummet, sætter du tam- foran: tamten (den derovre, hankøn), tamta (hunkøn) og tamto (intetkøn).',
            whyPl: 'Gdy wskazujemy coś dalej w przestrzeni, dodajemy cząstkę tam-: tamten (męski), tamta (żeński), tamto (nijaki).'
          }
        ],
        quickTasks: [
          {
            promptDa: 'Du holder en varm kop kaffe i hånden og peger på den. Vælg:',
            promptPl: 'Trzymasz gorącą kawę w ręce i wskazujesz na nią. Wybierz:',
            sentencePl: '___ kawa pachnie naprawdę świetnie!',
            options: ['Ta', 'Tamta'],
            correct: 0,
            targetMode: 'near',
            feedbackDa: 'Rigtigt - koppen er lige i din hånd (tæt på), og kawa (kaffe) er hunkøn, så det hedder Ta (den her).',
            feedbackPl: 'Dobrze - kawa jest tuż przy tobie (rodzaj żeński), więc mówimy: Ta.'
          },
          {
            promptDa: 'I træder ind i en café og ser et ledigt bord helt henne ved vinduet. Vælg:',
            promptPl: 'Wchodzicie do kawiarni i widzicie wolny stolik daleko przy oknie. Wybierz:',
            sentencePl: 'Spójrz - ___ stolik pod oknem jest wolny.',
            options: ['ten', 'tamten'],
            correct: 1,
            targetMode: 'far',
            feedbackDa: 'Rigtigt - bordet (stolik, hankøn) står længere væk ovre ved vinduet, så vi bruger tamten (det derovre).',
            feedbackPl: 'Dobrze - stolik stoi dalej w głębi sali, więc wskazujemy go słowem: tamten.'
          },
          {
            promptDa: 'Du sidder på en bænk og peger over mod et højt træ på den anden side af parken. Vælg:',
            promptPl: 'Siedzisz na ławce i pokazujesz wysokie drzewo po drugiej stronie parku. Wybierz:',
            sentencePl: 'Widzisz ___ wysokie drzewo po drugiej stronie?',
            options: ['to', 'tamto'],
            correct: 1,
            targetMode: 'far',
            feedbackDa: 'Rigtigt - træet (drzewo, intetkøn) står langt væk på den anden side, så vi bruger tamto (det derovre).',
            feedbackPl: 'Dobrze - drzewo (rodzaj nijaki) rośnie daleko, dlatego używamy: tamto.'
          },
          {
            promptDa: 'Du står ved bagerdisken og peger på det friske brød lige foran dig. Vælg:',
            promptPl: 'Stoisz w piekarni i wskazujesz świeży bochenek tuż przed sobą. Wybierz:',
            sentencePl: 'Poproszę ___ świeży chleb.',
            options: ['tamten', 'ten'],
            correct: 1,
            targetMode: 'near',
            feedbackDa: 'Rigtigt - brødet (chleb, hankøn) ligger lige foran dig, så du peger tæt på med ten (det her).',
            feedbackPl: 'Dobrze - chleb leży blisko ciebie (rodzaj męski), więc wybieramy: ten.'
          },
          {
            promptDa: 'Du sidder ved køkkenbordet og peger på æblet lige ved din tallerken. Vælg:',
            promptPl: 'Siedzisz przy stole i wskazujesz owoc leżący tuż przy twoim talerzu. Wybierz:',
            sentencePl: '___ jabłko na stole jest bardzo słodkie.',
            options: ['To', 'Tamto'],
            correct: 0,
            targetMode: 'near',
            feedbackDa: 'Rigtigt - æblet (jabłko, intetkøn) ligger lige ved dig, så vi bruger To (det her).',
            feedbackPl: 'Dobrze - jabłko (rodzaj nijaki) jest blisko ciebie, więc mówimy: To.'
          }
        ],
        bridgeLines: [
          'Nu kan du pege præcist gennem rummet: tæt på med ten / ta / to og længere væk med tamten / tamta / tamto.',
          'På sidste station i rummet mærker vi afstanden mellem mennesker: hvornår siger man ty, og hvornår skifter man til Pan eller Pani?'
        ],
        isEnding: false
      },
      {
        num: '4.6',
        id: 'pl_ty_pan_pani',
        titleDa: 'Tæt på (Ty) eller høflig afstand (Pan / Pani)?',
        titlePl: 'Blisko (Ty) czy z szacunkiem (Pan / Pani)?',
        svgType: 'social_pan',
        modes: [
          {
            key: 'ty',
            labelDa: 'Nær og uformel - 2. person (Ty pijesz)',
            labelPl: 'Blisko, na ty - 2. osoba (Ty pijesz)',
            sentencePl: 'Co pijesz dzisiaj, Kasiu? Usiądź tutaj!',
            whyDa: 'Med venner, familie og jævnaldrende bruger polsk ty (du) og verbet i 2. person (-sz): Co pijesz? (Hvad drikker du?).',
            whyPl: 'Ze znajomymi i rodziną mówimy na ty i używamy 2. osoby czasownika: Co pijesz? Usiądź!'
          },
          {
            key: 'pan_pani',
            labelDa: 'Høflig afstand - 3. person (Pan / Pani pije)',
            labelPl: 'Forma grzecznościowa - 3. osoba (Pan / Pani pije)',
            sentencePl: 'Dzień dobry! Co Pani pije? Czy Pan też zamówi kawę?',
            whyDa: 'Når du taler høfligt til voksne du ikke er dus med, bruger du Pan (til en mand) eller Pani (til en kvinde) - og verbet skifter til 3. person: Co Pani pije? (Hvad drikker De?).',
            whyPl: 'W rozmowie oficjalnej lub z nieznajomymi używamy Pan / Pani z czasownikiem w 3. osobie: Co Pani pije? Czy Pan zamówi?'
          }
        ],
        quickTasks: [
          {
            promptDa: 'Du står på en café og spørger høfligt en fremmed kvinde ved nabobordet, om hun venter på nogen. Vælg:',
            promptPl: 'Jesteś w kawiarni i grzecznie pytasz nieznajomą kobietę przy stoliku obok. Wybierz:',
            sentencePl: 'Przepraszam, czy ___ na kogoś?',
            options: ['czekasz', 'Pani czeka'],
            correct: 1,
            targetMode: 'pan_pani',
            feedbackDa: 'Rigtigt - til en fremmed kvinde bruger man høflig 3. person: Pani czeka (venter De).',
            feedbackPl: 'Dobrze - do nieznajomej kobiety zwracamy się w 3. osobie: czy Pani czeka.'
          },
          {
            promptDa: 'Du møder din gode ven Marek på gaden og spørger, hvordan han har det. Vælg:',
            promptPl: 'Spotykasz dobrego kolegę Marka na ulicy i pytasz o samopoczucie. Wybierz:',
            sentencePl: 'Cześć Marek! Jak ___ się dzisiaj?',
            options: ['czujesz', 'Pan czuje'],
            correct: 0,
            targetMode: 'ty',
            feedbackDa: 'Rigtigt - Marek er din gode ven, så I er dus og bruger 2. person: Jak czujesz się? (Hvordan har du det?).',
            feedbackPl: 'Dobrze - Marek to bliski kolega, więc mówimy na ty w 2. osobie: Jak czujesz się.'
          },
          {
            promptDa: 'Du taler høfligt med en ældre herre i toget og spørger, hvad han drikker. Vælg:',
            promptPl: 'Rozmawiasz uprzejmie ze starszym mężczyzną w pociągu. Wybierz:',
            sentencePl: 'Co ___ - kawę czy herbatę?',
            options: ['Pan pije', 'Pan pijesz'],
            correct: 0,
            targetMode: 'pan_pani',
            feedbackDa: 'Rigtigt - efter Pan og Pani står verbet altid i 3. person, ikke 2. person: Co Pan pije? (Hvad drikker De?).',
            feedbackPl: 'Dobrze - po Pan i Pani czasownik zawsze ma formę 3. osoby: Co Pan pije.'
          },
          {
            promptDa: 'Du spørger din bror i køkkenet, hvad han laver til aftensmad i aften. Vælg:',
            promptPl: 'Pytasz swojego brata w kuchni o dzisiejszą kolację. Wybierz:',
            sentencePl: 'Co dzisiaj ___ na kolację, bracie?',
            options: ['Pan gotuje', 'gotujesz'],
            correct: 1,
            targetMode: 'ty',
            feedbackDa: 'Rigtigt - med familie bruger man uformel 2. person: gotujesz (laver du mad).',
            feedbackPl: 'Dobrze - w rodzinie zwracamy się do siebie na ty w 2. osobie: gotujesz.'
          },
          {
            promptDa: 'Du skriver en besked til din veninde Kasia om, hvornår hun tager hjemmefra i morgen. Vælg:',
            promptPl: 'Piszesz wiadomość do przyjaciółki Kasi przed wspólną podróżą pociągiem. Wybierz:',
            sentencePl: 'O której ___ jutro z domu, Kasiu?',
            options: ['wychodzisz', 'Pani wychodzi'],
            correct: 0,
            targetMode: 'ty',
            feedbackDa: 'Rigtigt - Kasia er din veninde, så I er dus og bruger 2. person: wychodzisz (går du ud / tager du af sted).',
            feedbackPl: 'Dobrze - z przyjaciółką rozmawiamy bezpośrednio w 2. osobie: wychodzisz.'
          }
        ],
        bridgeLines: [
          'Rum, retning, eget perspektiv, nærhed og social afstand sidder nu sammen i én bevægelse.',
          'Du er klar til næste flade, hvor vi træder fra den ydre verden ind i ønsker, grænser og nuancer.'
        ],
        isEnding: true
      }
    ]
  },

  // ===========================================================================
  // HOVEDFLADE 5: Ønske, Grænse & Nuance
  // ===========================================================================
  {
    id: 'pl_flade5',
    num: 5,
    titleDa: 'Ønske, grænse & nuance',
    titlePl: 'Pragnienie, granica i niuans',
    subtitleDa: 'Virkelighed, drøm eller over grænsen?',
    storyRef: { id: 'lech_czech_rus', label: 'Lech, Czech i Rus · Del 1', step: 'del-1' },
    pathLabels: ['Virkelighed vs. drøm', 'Grænse (zbyt)', 'Tidsfase', 'Tempo & fokus', 'Modal & bøn'],
    stations: [
      {
        num: '5.1',
        id: 'pl_irrealis',
        titleDa: 'Virkelighed (jeśli) eller drøm (gdyby … -by)?',
        titlePl: 'Rzeczywistość (jeśli) czy marzenie (gdyby … -by)?',
        svgType: 'irrealis',
        modes: [
          {
            key: 'real',
            labelDa: 'Åben mulighed (jeśli zostanie)',
            labelPl: 'Realna możliwość (jeśli zostanie)',
            sentencePl: 'Jeśli Anna zostanie w pracy dłużej, skończy projekt dzisiaj.',
            whyDa: 'Med jeśli (hvis) er situationen åben og realistisk - det kan faktisk ske, så verbet står i helt almindelig fremtid eller nutid.',
            whyPl: 'Ze słowem jeśli warunek jest realny i możliwy do spełnienia, więc używamy zwykłego czasu przyszłego lub teraźniejszego.'
          },
          {
            key: 'dream',
            labelDa: 'Drøm / tænkt verden (gdyby została, rozwinęłaby · jakby)',
            labelPl: 'Świat wyobrażony (gdyby została, rozwinęłaby · jakby)',
            sentencePl: 'Gdyby Anna została dłużej, rozwinęłaby swój pomysł, jakby miała cały dzień.',
            whyDa: 'Lille -by er polsks signal for en tænkt eller uopfyldt verden: gdyby (hvis bare), rozwinęłaby (ville hun udvikle) og jakby (som om).',
            whyPl: 'Cząstka -by przenosi zdanie w świat wyobrażony lub życzeniowy: gdyby została, rozwinęłaby, jakby.'
          }
        ],
        quickTasks: [
          {
            promptDa: 'Det ser måske ud til regn i eftermiddag - en helt reel mulighed. Vælg:',
            promptPl: 'Po południu może padać deszcz - to realna sytuacja. Wybierz:',
            sentencePl: '___ będzie padać, pojadę do domu autobusem.',
            options: ['Jeśli', 'Gdyby'],
            correct: 0,
            targetMode: 'real',
            feedbackDa: 'Rigtigt - det er en reel, åben mulighed i fremtiden, så vi bruger Jeśli (hvis).',
            feedbackPl: 'Dobrze - to realny warunek na dziś, więc używamy: Jeśli.'
          },
          {
            promptDa: 'Du har desværre ikke tid nu, men du drømmer om at læse bogen færdig. Vælg:',
            promptPl: 'Niestety nie masz teraz czasu, ale marzysz o dokończeniu książki. Wybierz:',
            sentencePl: '___ miał więcej czasu, przeczytałbym tę książkę dzisiaj.',
            options: ['Jeśli', 'Gdybym'],
            correct: 1,
            targetMode: 'dream',
            feedbackDa: 'Rigtigt - du drømmer om noget der ikke er tilfældet lige nu, så du sætter -by på: Gdybym (hvis bare jeg).',
            feedbackPl: 'Dobrze - to sytuacja nierealna lub życzeniowa, dlatego używamy formy z -by: Gdybym.'
          },
          {
            promptDa: 'Din ven smiler, som om han allerede kendte svaret. Vælg:',
            promptPl: 'Twój kolega uśmiecha się w taki sposób, że wygląda, iż zna odpowiedź. Wybierz:',
            sentencePl: 'Marek uśmiecha się, ___ już znał odpowiedź.',
            options: ['jeśli', 'jakby'],
            correct: 1,
            targetMode: 'dream',
            feedbackDa: 'Rigtigt - jakby (som om) bruger -by til at tegne en tænkt sammenligning.',
            feedbackPl: 'Dobrze - słowo jakby wprowadza wyobrażone porównanie ("tak, jak gdyby").'
          },
          {
            promptDa: 'Butikken er måske stadig åben - en helt realistisk plan for indkøb på vej hjem. Vælg:',
            promptPl: 'Sklep może być jeszcze otwarty - to realny plan na zakupy po drodze. Wybierz:',
            sentencePl: '___ sklep będzie jeszcze otwarty, kupię świeże mleko.',
            options: ['Gdyby', 'Jeśli'],
            correct: 1,
            targetMode: 'real',
            feedbackDa: 'Rigtigt - det er en reel, åben mulighed i fremtiden, så vi bruger Jeśli (hvis) med almindelig fremtid.',
            feedbackPl: 'Dobrze - to realna sytuacja na dzisiaj, więc używamy: Jeśli.'
          },
          {
            promptDa: 'Det er helt muligt, at din ven får fri tidligt i morgen, så I kan spise frokost sammen. Vælg:',
            promptPl: 'Całkiem możliwe, że znajomy skończy jutro pracę wcześniej i zjecie razem obiad. Wybierz:',
            sentencePl: '___ skończysz pracę wcześniej, zjemy razem obiad.',
            options: ['Jeśli', 'Gdybyś'],
            correct: 0,
            targetMode: 'real',
            feedbackDa: 'Rigtigt - planen er realistisk og åben, så vi bruger Jeśli (hvis) uden -by.',
            feedbackPl: 'Dobrze - warunek jest realny i możliwy do spełnienia, dlatego mówimy: Jeśli.'
          }
        ],
        bridgeLines: [
          'Nu kan du høre forskel på en åben plan (jeśli) og et skridt ind i drømmeverdenen (gdyby … -by).',
          'Næste skridt er en fin, men vigtig grænse: er noget bare meget godt, eller er det over grænsen?'
        ],
        isEnding: false
      },
      {
        num: '5.2',
        id: 'pl_bardzo_zbyt',
        titleDa: 'Høj grad (bardzo) eller over grænsen (zbyt)?',
        titlePl: 'Wysoki stopień (bardzo) czy przekroczenie granicy (zbyt)?',
        svgType: 'threshold',
        modes: [
          {
            key: 'high',
            labelDa: 'Høj grad - helt fint (bardzo)',
            labelPl: 'Wysoki stopień - w porządku (bardzo)',
            sentencePl: 'Ta kawa jest bardzo gorąca, ale właśnie taką lubię.',
            whyDa: 'Bardzo (meget) skruer styrken højt op uden at krydse grænsen for det behagelige eller mulige.',
            whyPl: 'Słowo bardzo wzmacnia cechę (wysoki stopień), ale nadal mieści się w akceptowalnych granicach.'
          },
          {
            key: 'too_much',
            labelDa: 'Over grænsen - et problem (zbyt)',
            labelPl: 'Za dużo - przekroczona granica (zbyt)',
            sentencePl: 'Ta kawa jest zbyt gorąca - nie mogę jej teraz wypić.',
            whyDa: 'Zbyt (for / alt for) betyder, at grænsen er brudt - der følger næsten altid en begrænsning eller et problem.',
            whyPl: 'Słowo zbyt oznacza przekroczenie granicy - cecha przeszkadza lub coś uniemożliwia.'
          }
        ],
        quickTasks: [
          {
            promptDa: 'Du er så træt, at du ikke kan læse en eneste side mere. Vælg:',
            promptPl: 'Jesteś tak zmęczony, że nie dasz rady przeczytać ani jednej strony. Wybierz:',
            sentencePl: 'Jestem ___ zmęczony, żeby dzisiaj czytać.',
            options: ['bardzo', 'zbyt'],
            correct: 1,
            targetMode: 'too_much',
            feedbackDa: 'Rigtigt - trætheden forhindrer dig i at læse, så grænsen er overskredet: zbyt (for).',
            feedbackPl: 'Dobrze - zmęczenie przekroczyło granicę i coś uniemożliwia, więc: zbyt.'
          },
          {
            promptDa: 'Du anbefaler en bog til din ven, fordi den er virkelig spændende. Vælg:',
            promptPl: 'Polecasz znajomemu książkę, bo świetnie się ją czyta. Wybierz:',
            sentencePl: 'Przeczytaj to - ta książka jest ___ ciekawa!',
            options: ['bardzo', 'zbyt'],
            correct: 0,
            targetMode: 'high',
            feedbackDa: 'Rigtigt - her er det rent positivt og inden for det gode, så vi bruger bardzo (meget).',
            feedbackPl: 'Dobrze - to wysoki stopień w pozytywnym sensie, bez problemu, więc: bardzo.'
          },
          {
            promptDa: 'Musikken i caféen er så høj, at I ikke kan høre hinanden tale. Vælg:',
            promptPl: 'Muzyka w kawiarni przeszkadza wam w rozmowie. Wybierz:',
            sentencePl: 'W tej kawiarni jest ___ głośno, nie słyszę cię.',
            options: ['bardzo', 'zbyt'],
            correct: 1,
            targetMode: 'too_much',
            feedbackDa: 'Rigtigt - støjen gør samtalen umulig, så grænsen er brudt: zbyt (for).',
            feedbackPl: 'Dobrze - hałas przekracza granicę i utrudnia rozmowę, dlatego: zbyt.'
          },
          {
            promptDa: 'Tomatsuppen smager helt fantastisk, og hele familien beder om en portion mere. Vælg:',
            promptPl: 'Zupa pomidorowa smakuje świetnie i cała rodzina prosi o dokładkę. Wybierz:',
            sentencePl: 'Ta zupa pomidorowa jest ___ smaczna!',
            options: ['zbyt', 'bardzo'],
            correct: 1,
            targetMode: 'high',
            feedbackDa: 'Rigtigt - her er der kun begejstring og intet problem, så vi bruger bardzo (meget).',
            feedbackPl: 'Dobrze - to wysoki stopień w pozytywnym sensie, bez przekroczenia granicy, więc: bardzo.'
          },
          {
            promptDa: 'Togturen til Kraków var hurtig og rigtig behagelig. Vælg:',
            promptPl: 'Podróż pociągiem do Krakowa minęła szybko i przyjemnie. Wybierz:',
            sentencePl: 'Podróż pociągiem była ___ wygodna.',
            options: ['bardzo', 'zbyt'],
            correct: 0,
            targetMode: 'high',
            feedbackDa: 'Rigtigt - komforten er rent positiv og inden for det gode, så det hedder bardzo (meget).',
            feedbackPl: 'Dobrze - wysoki komfort bez żadnego problemu wyrażamy słowem: bardzo.'
          }
        ],
        bridgeLines: [
          'Én enkelt nuance flytter betydningen fra begejstring (bardzo) til stopklods (zbyt).',
          'Nu tager vi samme præcision med ind i tiden: er noget allerede sket, stadig i gang eller først lige begyndt?'
        ],
        isEnding: false
      },
      {
        num: '5.3',
        id: 'pl_tidsfase',
        titleDa: 'Tidsfase i samtalen: już, jeszcze eller dopiero?',
        titlePl: 'Faza czasu w rozmowie: już, jeszcze czy dopiero?',
        svgType: 'phase',
        modes: [
          {
            key: 'juz',
            labelDa: 'Allerede / nu forbi (już · już nie)',
            labelPl: 'Zmiana nastąpiła (już · już nie)',
            sentencePl: 'Autobus już przyjechał, więc już nie czekamy.',
            whyDa: 'Już (allerede) markerer, at skiftet er sket - eller med nie (już nie: ikke længere), at en tilstand er slut.',
            whyPl: 'Słowo już pokazuje, że zmiana właśnie nastąpiła; już nie oznacza, że coś się skończyło.'
          },
          {
            key: 'jeszcze',
            labelDa: 'Stadig / endnu ikke (jeszcze · wciąż · jeszcze nie)',
            labelPl: 'Trwa nadal (jeszcze · wciąż · jeszcze nie)',
            sentencePl: 'Kasia wciąż pracuje i jeszcze nie wróciła do domu.',
            whyDa: 'Jeszcze og wciąż (stadig / endnu) viser, at tilstanden fortsætter uden skift - og jeszcze nie betyder "endnu ikke".',
            whyPl: 'Jeszcze oraz wciąż oznaczają, że stan trwa dalej; jeszcze nie znaczy, że zmiana dopiero nadejdzie.'
          },
          {
            key: 'dopiero',
            labelDa: 'Først (senere end ventet: dopiero)',
            labelPl: 'Później niż oczekiwano (dopiero)',
            sentencePl: 'Pociąg odjeżdża dopiero o dziewiątej - mamy dużo czasu.',
            whyDa: 'Dopiero (først) udskyder tidspunktet eller nedtoner mængden: først klokken ni, først lige begyndt.',
            whyPl: 'Słowo dopiero podkreśla, że coś dzieje się później lub w mniejszym stopniu, niż można by sądzić.'
          }
        ],
        quickTasks: [
          {
            promptDa: 'Du kigger ud ad vinduet - din ven er her endnu ikke, men han er på vej. Vælg:',
            promptPl: 'Patrzysz przez okno - znajomego nadal nie ma, ale zaraz będzie. Wybierz:',
            sentencePl: 'Tomek ___ przyszedł, ale jest już blisko.',
            options: ['już nie', 'jeszcze nie', 'dopiero'],
            correct: 1,
            targetMode: 'jeszcze',
            feedbackDa: 'Rigtigt - vi venter stadig på at han kommer, så det hedder jeszcze nie (endnu ikke).',
            feedbackPl: 'Dobrze - czekamy nadal na jego przyjście, więc używamy: jeszcze nie.'
          },
          {
            promptDa: 'Koppen er tom - du har allerede drukket din kaffe. Vælg:',
            promptPl: 'Kubek jest pusty - kawa została wypita. Wybierz:',
            sentencePl: 'Dziękuję, ___ wypiłem swoją kawę.',
            options: ['już', 'jeszcze', 'dopiero'],
            correct: 0,
            targetMode: 'juz',
            feedbackDa: 'Rigtigt - handlingen er afsluttet og skiftet er sket, så vi bruger już (allerede).',
            feedbackPl: 'Dobrze - czynność jest zakończona, więc mówimy: już.'
          },
          {
            promptDa: 'Mødet begynder først klokken ti, så I kan roligt tage en kop kaffe først. Vælg:',
            promptPl: 'Spotkanie zaczyna się później, o dziesiątej, więc macie jeszcze czas. Wybierz:',
            sentencePl: 'Spotkanie zaczyna się ___ o dziesiątej.',
            options: ['już', 'wciąż', 'dopiero'],
            correct: 2,
            targetMode: 'dopiero',
            feedbackDa: 'Rigtigt - dopiero (først) viser, at starttidspunktet ligger længere fremme, så der er god tid.',
            feedbackPl: 'Dobrze - słowo dopiero podkreśla, że do dziesiątej jest jeszcze trochę czasu.'
          },
          {
            promptDa: 'Regnen er holdt op - det regner ikke længere, så I kan gå en tur i parken. Vælg:',
            promptPl: 'Deszcz przestał padać i niebo jest czyste, więc możecie wyjść na spacer. Wybierz:',
            sentencePl: '___ pada deszcz - możemy wyjść na spacer.',
            options: ['Jeszcze nie', 'Dopiero', 'Już nie'],
            correct: 2,
            targetMode: 'juz',
            feedbackDa: 'Rigtigt - regnen er forbi, så tilstanden er afsluttet: Już nie (ikke længere).',
            feedbackPl: 'Dobrze - deszcz się skończył i stan minął, więc mówimy: Już nie.'
          },
          {
            promptDa: 'Du gik først i gang med at lave mad for fem minutter siden, så middagen er ikke klar endnu. Vælg:',
            promptPl: 'Gotowanie zaczęło się zaledwie pięć minut temu, więc obiad nie jest jeszcze gotowy. Wybierz:',
            sentencePl: '___ zacząłem gotować obiad pięć minut temu.',
            options: ['Dopiero', 'Już', 'Wciąż'],
            correct: 0,
            targetMode: 'dopiero',
            feedbackDa: 'Rigtigt - Dopiero (først / først lige) understreger, at starten skete senere eller nyere end ventet.',
            feedbackPl: 'Dobrze - słowo Dopiero podkreśla, że czynność zaczęła się całkiem niedawno.'
          }
        ],
        bridgeLines: [
          'Med już, jeszcze og dopiero placerer du enhver samtale præcist på tidslinjen.',
          'Sidste station på denne flade skærper tempoet og overraskelsen med wkrótce, natychmiast, nawet og jednak.'
        ],
        isEnding: false
      },
      {
        num: '5.4',
        id: 'pl_tempo_fokus',
        titleDa: 'Tempo & fokus-partikler: wkrótce, natychmiast & nawet',
        titlePl: 'Tempo i partykuły fokusu: wkrótce, natychmiast i nawet',
        svgType: 'tempo',
        modes: [
          {
            key: 'soon',
            labelDa: 'Snart - lille afstand (wkrótce)',
            labelPl: 'Za krótki czas (wkrótce)',
            sentencePl: 'Wkrótce spotkamy się w kawiarni po pracy.',
            whyDa: 'Wkrótce (snart / inden længe) efterlader et lille, roligt mellemrum fra nu til hændelsen.',
            whyPl: 'Słowo wkrótce oznacza niewielki, spokojny odstęp czasu od chwili obecnej.'
          },
          {
            key: 'instant',
            labelDa: 'Med det samme - 0 pause (natychmiast)',
            labelPl: 'Zero zwłoki - od razu (natychmiast)',
            sentencePl: 'Gdy usłyszał dzwonek, natychmiast otworzył drzwi.',
            whyDa: 'Natychmiast (straks / øjeblikkeligt) fjerner al forsinkelse - handlingen sker med nul sekunders pause.',
            whyPl: 'Słowo natychmiast likwiduje jakąkolwiek przerwę - reakcja następuje w tej samej sekundzie.'
          },
          {
            key: 'even',
            labelDa: 'Overraskelse & vending (nawet · jednak)',
            labelPl: 'Zaskoczenie i zwrot (nawet · jednak)',
            sentencePl: 'Było zimno, ale nawet Marek przyszedł - jednak warto było wyjść.',
            whyDa: 'Nawet (selv / endda) fremhæver det mest overraskende element, mens jednak (alligevel / dog) drejer forventningen.',
            whyPl: 'Nawet wyróżnia najbardziej zaskakujący element, a jednak odwraca wcześniejsze oczekiwanie.'
          }
        ],
        quickTasks: [
          {
            promptDa: 'Telefonen ringede, og hun svarede uden et eneste sekunds tøven. Vælg:',
            promptPl: 'Zadzwonił telefon, a ona odebrała bez chwili zwłoki. Wybierz:',
            sentencePl: 'Telefon zadzwonił i Anna ___ odebrała.',
            options: ['wkrótce', 'natychmiast', 'nawet'],
            correct: 1,
            targetMode: 'instant',
            feedbackDa: 'Rigtigt - der var nul forsinkelse, så vi bruger natychmiast (straks / med det samme).',
            feedbackPl: 'Dobrze - reakcja była błyskawiczna, bez żadnej przerwy: natychmiast.'
          },
          {
            promptDa: 'Vennen er næsten færdig på arbejde og kommer snart hjem. Vælg:',
            promptPl: 'Znajomy kończy pracę i za niedługi czas będzie w domu. Wybierz:',
            sentencePl: 'Kończę pracę i ___ wracam do domu.',
            options: ['wkrótce', 'natychmiast', 'nawet'],
            correct: 0,
            targetMode: 'soon',
            feedbackDa: 'Rigtigt - der er et kort tidsrum endnu, så wkrótce (snart) passer bedst.',
            feedbackPl: 'Dobrze - chodzi o niedaleką przyszłość z krótkim odstępem czasu: wkrótce.'
          },
          {
            promptDa: 'Alle kom til mødet - overraskende nok også din stille nabo. Vælg:',
            promptPl: 'Wszyscy przyszli na spotkanie - ku zaskoczeniu przyszedł też cichy sąsiad. Wybierz:',
            sentencePl: 'Na spotkanie przyszedł ___ nasz cichy sąsiad.',
            options: ['wkrótce', 'natychmiast', 'nawet'],
            correct: 2,
            targetMode: 'even',
            feedbackDa: 'Rigtigt - nawet (selv / endda) løfter det mest uventede element frem i sætningen.',
            feedbackPl: 'Dobrze - słowo nawet podkreśla najbardziej niespodziewany fakt.'
          },
          {
            promptDa: 'I troede togbilletterne var udsolgt, men til jeres overraskelse lykkedes det alligevel at finde to pladser. Vælg:',
            promptPl: 'Myśleliście, że bilety się skończyły, ale ku zaskoczeniu udało się znaleźć dwa miejsca. Wybierz:',
            sentencePl: 'Myśleliśmy, że nie ma biletów, ale ___ znaleźliśmy dwa miejsca.',
            options: ['wkrótce', 'natychmiast', 'jednak'],
            correct: 2,
            targetMode: 'even',
            feedbackDa: 'Rigtigt - jednak (alligevel / dog) vender forventningen om og viser en overraskende drejning.',
            feedbackPl: 'Dobrze - słowo jednak odwraca wcześniejsze przypuszczenie i wprowadza zwrot.'
          },
          {
            promptDa: 'Mælken begyndte at koge over på komfuret, så Kasia slukkede for varmen uden et sekunds tøven. Vælg:',
            promptPl: 'Mleko zaczęło kipieć na kuchence, więc Kasia zareagowała bez sekundy zwłoki. Wybierz:',
            sentencePl: 'Mleko zaczęło kipieć, więc Kasia ___ wyłączyła gaz.',
            options: ['natychmiast', 'wkrótce', 'nawet'],
            correct: 0,
            targetMode: 'instant',
            feedbackDa: 'Rigtigt - reaktionen skete med nul sekunders pause, så vi bruger natychmiast (straks / med det samme).',
            feedbackPl: 'Dobrze - reakcja była od razu, bez żadnego opóźnienia, więc: natychmiast.'
          }
        ],
        bridgeLines: [
          'Nu har du styr på tempoet og overraskelsen med wkrótce, natychmiast, nawet og jednak.',
          'På sidste station i denne flade mærker vi forskellen på pligt, evne og en venlig, høflig bøn.'
        ],
        isEnding: false
      },
      {
        num: '5.5',
        id: 'pl_modal_hoeflig',
        titleDa: 'Pligt & evne (musieć · móc · chcieć) og høflig bøn',
        titlePl: 'Obowiązek, możliwość (musieć · móc · chcieć) i uprzejma prośba',
        svgType: 'modals_pl',
        modes: [
          {
            key: 'must_can',
            labelDa: 'Skal, kan & vil (muszę · mogę · chcę)',
            labelPl: 'Muszę · mogę · chcę (potrzeba, możliwość, wola)',
            sentencePl: 'Muszę dzisiaj pracować, ale jutro mogę i chcę się z tobą spotkać.',
            whyDa: 'Polsk skelner klart mellem pres udefra (musieć: skal/må), mulighed (móc: kan) og egen vilje (chcieć: vil) - efterfulgt direkte af navnemåde: muszę pracować (jeg skal arbejde).',
            whyPl: 'Musieć wyraża obowiązek, móc - możliwość, a chcieć - chęć lub wolę. Po każdym z nich stoi bezokolicznik.'
          },
          {
            key: 'polite_req',
            labelDa: 'Direkte ordre (chodź!) vs. høflig bøn (czy mógłby Pan…?)',
            labelPl: 'Polecenie (chodź!) czy uprzejma prośba (czy mógłby Pan…?)',
            sentencePl: 'Przepraszam, czy mógłby Pan otworzyć okno? - Chodź, pomogę ci!',
            whyDa: 'Med venner er kort bydeform helt naturlig: Chodź! (Kom!), Daj! (Giv!). Når du vil bede blødt og høfligt, tilføjer du -by på móc: Czy mógłby Pan…? / Czy mogłaby Pani…? (Kunne De…?).',
            whyPl: 'Tryb rozkazujący (Chodź!) jest krótki i bezpośredni. Forma z -by (Czy mógłby Pan / mogłaby Pani…?) zamienia polecenie w uprzejmą prośbę.'
          }
        ],
        quickTasks: [
          {
            promptDa: 'Du har et vigtigt møde klokken ni og er nødt til at gå nu. Vælg:',
            promptPl: 'Masz ważne spotkanie o dziewiątej i nie masz wyboru - pora wychodzić. Wybierz:',
            sentencePl: 'Przepraszam, ale ___ już iść na spotkanie.',
            options: ['muszę', 'mogę', 'chcę'],
            correct: 0,
            targetMode: 'must_can',
            feedbackDa: 'Rigtigt - det er en pligt eller nødvendighed, så vi bruger muszę (jeg må / jeg skal).',
            feedbackPl: 'Dobrze - to obowiązek i konieczność, więc mówimy: muszę.'
          },
          {
            promptDa: 'Du sidder i et varmt tog og beder høfligt en fremmed mand om at åbne vinduet. Vælg:',
            promptPl: 'Jedziesz w ciepłym pociągu i grzecznie prosisz nieznajomego mężczyznę o otwarcie okna. Wybierz:',
            sentencePl: 'Przepraszam - ___',
            options: ['otwórz okno!', 'czy mógłby Pan otworzyć okno?'],
            correct: 1,
            targetMode: 'polite_req',
            feedbackDa: 'Rigtigt - czy mógłby Pan otworzyć okno? (kunne De åbne vinduet?) bruger -by til at gøre anmodningen blød og høflig.',
            feedbackPl: 'Dobrze - forma czy mógłby Pan wyraża bardzo uprzejmą prośbę zamiast bezpośredniego rozkazu.'
          },
          {
            promptDa: 'Du er fri fra arbejde og har mulighed for at hjælpe din ven i eftermiddag. Vælg:',
            promptPl: 'Skończyłeś pracę i masz możliwość pomóc znajomemu po południu. Wybierz:',
            sentencePl: 'Mam wolne popołudnie, więc ___ ci dzisiaj pomóc.',
            options: ['muszę', 'mogę'],
            correct: 1,
            targetMode: 'must_can',
            feedbackDa: 'Rigtigt - du har tid og mulighed uden tvang, så det hedder mogę (jeg kan).',
            feedbackPl: 'Dobrze - masz czas i możliwość, nie przymus, więc używamy: mogę.'
          },
          {
            promptDa: 'Du er færdig med din kaffe på caféen og beder høfligt tjeneren (en kvinde) om regningen. Vælg:',
            promptPl: 'Skończyłeś kawę w kawiarni i uprzejmie prosisz kelnerkę o rachunek. Wybierz:',
            sentencePl: 'Przepraszam, ___',
            options: ['czy mogłaby Pani podać rachunek?', 'podaj rachunek!'],
            correct: 0,
            targetMode: 'polite_req',
            feedbackDa: 'Rigtigt - czy mogłaby Pani podać rachunek? (kunne De give mig regningen?) bruger -by til en blød, høflig bøn.',
            feedbackPl: 'Dobrze - forma czy mogłaby Pani zmienia polecenie w uprzejmą prośbę.'
          },
          {
            promptDa: 'Du har virkelig lyst til at rejse til Gdańsk i sommerferien - det er dit eget ønske. Vælg:',
            promptPl: 'Marzysz o letnim wyjeździe nad morze do Gdańska - to twoja własna chęć. Wybierz:',
            sentencePl: 'Latem bardzo ___ pojechać do Gdańska.',
            options: ['muszę', 'mogę', 'chcę'],
            correct: 2,
            targetMode: 'must_can',
            feedbackDa: 'Rigtigt - det handler om din egen vilje og lyst uden tvang, så vi bruger chcę (jeg vil / har lyst til).',
            feedbackPl: 'Dobrze - to własna wola i chęć, nie obowiązek, dlatego mówimy: chcę.'
          }
        ],
        bridgeLines: [
          'Drøm, grænse, tidsfase, tempo samt pligt og høflig bøn giver nu dit polsk både præcision og varme.',
          'På den sidste flade samler vi tankerne til hele sætninger med logik, informations-flow og modstand.'
        ],
        isEnding: true
      }
    ]
  },

  // ===========================================================================
  // HOVEDFLADE 6: Tankens Vej & Logik
  // ===========================================================================
  {
    id: 'pl_flade6',
    num: 6,
    titleDa: 'Tankens vej & logik',
    titlePl: 'Droga myśli i logika',
    subtitleDa: 'Hvordan polsk bygger rækkefølge, årsag og modstand',
    storyRef: { id: 'lech_czech_rus', label: 'Lech, Czech i Rus · Del 3', step: 'del-3' },
    pathLabels: ['Informations-flow', 'Kendt vs. ny grund', 'Indrømmelse', 'Tidsgrænser', 'Nægtelse & który'],
    stations: [
      {
        num: '6.1',
        id: 'pl_info_flow',
        titleDa: 'Informations-flow uden V2: kendt først, nyt til sidst',
        titlePl: 'Przepływ informacji: znane na początku, nowe na końcu',
        svgType: 'info_flow',
        modes: [
          {
            key: 'neutral',
            labelDa: 'Neutral rækkefølge (Hvad købte Marta?)',
            labelPl: 'Neutralny szyk (Co kupiła Marta?)',
            sentencePl: 'Marta kupiła gorącą kawę.',
            whyDa: 'På polsk binder ingen V2-regel verbet til plads 2. I neutral tale står det kendte (Marta) først, og det nye svar (gorącą kawę - varm kaffe) lander i fokus til sidst.',
            whyPl: 'W języku polskim końcówki przypadków pokazują role w zdaniu. Informacja znana stoi na początku, a nowa (w fokusie) - na końcu.'
          },
          {
            key: 'focus_end',
            labelDa: 'Fokus flyttet til slutningen (Hvem købte kaffen?)',
            labelPl: 'Fokus na końcu (Kto kupił kawę?)',
            sentencePl: 'Gorącą kawę kupiła Marta.',
            whyDa: 'Fordi endelsen -ę allerede viser, at kawę er objektet, kan du flytte Marta helt til sidst for at svare på "Hvem købte kaffen?" - uden at meningen vendes om.',
            whyPl: 'Ponieważ końcówka -ę wskazuje dopełnienie, możemy przesunąć podmiot (Marta) na sam koniec, aby podkreślić, KTO kupił kawę.'
          }
        ],
        quickTasks: [
          {
            promptDa: 'Nogen spørger: "Hvem har skrevet denne bog?" Sæt det nye svar i fokus til sidst:',
            promptPl: 'Ktoś pyta: "Kto napisał tę książkę?" Umieść nową informację na końcu:',
            sentencePl: 'Kto napisał tę książkę? - ___',
            options: [
              'Mój kolega napisał tę książkę.',
              'Tę książkę napisał mój kolega.'
            ],
            correct: 1,
            targetMode: 'focus_end',
            feedbackDa: 'Rigtigt - bogen er allerede kendt fra spørgsmålet, så det nye svar (mój kolega - min kollega) står stærkest til sidst.',
            feedbackPl: 'Dobrze - książka jest już znana z pytania, więc nowa informacja (mój kolega) trafia na koniec zdania.'
          },
          {
            promptDa: 'Nogen spørger: "Hvad købte Piotr på vej hjem?" Sæt det nye svar i fokus til sidst:',
            promptPl: 'Ktoś pyta: "Co kupił Piotr po drodze do domu?" Umieść nową informację na końcu:',
            sentencePl: 'Co kupił Piotr? - ___',
            options: [
              'Piotr kupił świeży chleb.',
              'Świeży chleb kupił Piotr.'
            ],
            correct: 0,
            targetMode: 'neutral',
            feedbackDa: 'Rigtigt - Piotr er kendt fra spørgsmålet, så det nye (świeży chleb - frisk brød) lander naturligt til sidst.',
            feedbackPl: 'Dobrze - Piotr jest znany z pytania, więc nowa informacja (świeży chleb) zamyka zdanie.'
          },
          {
            promptDa: 'Læs sætningen herunder og se på endelsen -ę. Hvem mødte hvem?',
            promptPl: 'Przeczytaj zdanie poniżej i spójrz na końcówkę -ę. Kto jest podmiotem?',
            sentencePl: 'Kasię spotkał Marek w autobusie.',
            options: [
              'Marek mødte Kasia (fokus på at det var Marek)',
              'Kasia mødte Marek (fokus på at det var Kasia)'
            ],
            correct: 0,
            targetMode: 'focus_end',
            feedbackDa: 'Rigtigt - endelsen -ę i Kasię (Kasia som objekt) viser, at Marek er subjektet, der står i fokus til sidst.',
            feedbackPl: 'Dobrze - końcówka -ę (biernik) oznacza, że Kasia jest dopełnieniem, a Marek podmiotem w fokusie na końcu.'
          },
          {
            promptDa: 'Nogen spørger: "Hvad laver Anna til aftensmad?" Sæt det nye svar i fokus til sidst:',
            promptPl: 'Ktoś pyta: "Co gotuje Anna na kolację?" Umieść nową informację na końcu:',
            sentencePl: 'Co gotuje Anna na kolację? - ___',
            options: [
              'Zupę pomidorową gotuje Anna.',
              'Anna gotuje zupę pomidorową.'
            ],
            correct: 1,
            targetMode: 'neutral',
            feedbackDa: 'Rigtigt - Anna er allerede kendt fra spørgsmålet, så det nye svar (zupę pomidorową - tomatsuppe) lander naturligt til sidst.',
            feedbackPl: 'Dobrze - Anna jest znana z pytania, więc nowa informacja (zupę pomidorową) stoi na końcu.'
          },
          {
            promptDa: 'Nogen spørger: "Hvem ringede Tomasz til efter arbejde?" Sæt det nye svar i fokus til sidst:',
            promptPl: 'Ktoś pyta: "Do kogo zadzwonił Tomasz po pracy?" Umieść nową informację na końcu:',
            sentencePl: 'Do kogo zadzwonił Tomasz? - ___',
            options: [
              'Tomasz zadzwonił do swojej siostry.',
              'Do swojej siostry zadzwonił Tomasz.'
            ],
            correct: 0,
            targetMode: 'neutral',
            feedbackDa: 'Rigtigt - Tomasz er kendt fra spørgsmålet, så den nye oplysning (do swojej siostry - til sin søster) står stærkest til sidst.',
            feedbackPl: 'Dobrze - Tomasz jest już znany, więc odpowiedź (do swojej siostry) naturalnie zamyka zdanie.'
          }
        ],
        bridgeLines: [
          'Nu ser du hvorfor kasus giver frihed: du kan altid lade det vigtigste ord lande sidst.',
          'Næste skridt binder to sætninger sammen med årsag - er grunden allerede kendt, eller er den ny?'
        ],
        isEnding: false
      },
      {
        num: '6.2',
        id: 'pl_skoro_poniewaz',
        titleDa: 'Kendt præmis (skoro) eller ny årsag (ponieważ)?',
        titlePl: 'Znana przesłanka (skoro) czy nowa przyczyna (ponieważ)?',
        svgType: 'premise',
        modes: [
          {
            key: 'known',
            labelDa: 'Fælles, kendt udgangspunkt (skoro)',
            labelPl: 'Wspólny, znany fakt (skoro)',
            sentencePl: 'Skoro już jesteś w mieście, wypijmy razem kawę.',
            whyDa: 'Skoro (nu hvor / når nu) tager afsæt i noget, I begge allerede ved, og drager en naturlig konklusion eller et forslag ud fra det.',
            whyPl: 'Słowo skoro odwołuje się do faktu już znanego obu rozmówcom i prowadzi do wniosku lub propozycji.'
          },
          {
            key: 'new_cause',
            labelDa: 'Ny forklaring / årsag (ponieważ)',
            labelPl: 'Nowe wyjaśnienie / powód (ponieważ)',
            sentencePl: 'Wracam dzisiaj autobusem, ponieważ mój rower jest w naprawie.',
            whyDa: 'Ponieważ (fordi / eftersom) giver en ny oplysning som svar på spørgsmålet "Hvorfor?" - noget den anden ikke vidste i forvejen.',
            whyPl: 'Spójnik ponieważ wprowadza nową informację, która wyjaśnia powód i odpowiada na pytanie "dlaczego?".'
          }
        ],
        quickTasks: [
          {
            promptDa: 'I sidder begge to allerede i stuen med kaffe. Du foreslår at planlægge weekenden:',
            promptPl: 'Oboje już siedzicie razem przy kawie. Proponujesz zaplanowanie weekendu:',
            sentencePl: '___ już mamy chwilę czasu, zaplanujmy weekend.',
            options: ['Skoro', 'Ponieważ'],
            correct: 0,
            targetMode: 'known',
            feedbackDa: 'Rigtigt - at I har tid nu er en fælles, kendt situation for jer begge, så vi bruger Skoro (nu hvor).',
            feedbackPl: 'Dobrze - to fakt oczywisty dla obu stron, więc zaczynamy od: Skoro.'
          },
          {
            promptDa: 'Din ven spørger hvorfor du blev hjemme i går, og du giver den nye forklaring:',
            promptPl: 'Znajomy pyta, dlaczego zostałeś w domu, a ty podajesz nowy powód:',
            sentencePl: 'Zostałem w domu, ___ miałem dużo pracy.',
            options: ['skoro', 'ponieważ'],
            correct: 1,
            targetMode: 'new_cause',
            feedbackDa: 'Rigtigt - du giver en ny årsag som svar på "hvorfor", så vi bruger ponieważ (fordi).',
            feedbackPl: 'Dobrze - podajesz nową przyczynę w odpowiedzi na pytanie "dlaczego?", więc: ponieważ.'
          },
          {
            promptDa: 'Din kollega har lige sagt, at han ikke drikker kaffe. Du reagerer på det:',
            promptPl: 'Kolega właśnie powiedział, że nie pije kawy. Reagujesz na ten fakt:',
            sentencePl: '___ nie pijesz kawy, zrobię ci zieloną herbatę.',
            options: ['Skoro', 'Ponieważ'],
            correct: 0,
            targetMode: 'known',
            feedbackDa: 'Rigtigt - du bygger direkte videre på noget, der lige er blevet kendt mellem jer: Skoro (når nu).',
            feedbackPl: 'Dobrze - nawiązujesz do informacji, która właśnie padła w rozmowie: Skoro.'
          },
          {
            promptDa: 'Din kollega spørger hvorfor du kom for sent til mødet, og du giver den nye grund:',
            promptPl: 'Kolega pyta, dlaczego spóźniłeś się na spotkanie, a ty podajesz powód:',
            sentencePl: 'Spóźniłem się, ___ pociąg miał opóźnienie.',
            options: ['ponieważ', 'skoro'],
            correct: 0,
            targetMode: 'new_cause',
            feedbackDa: 'Rigtigt - du giver en ny forklaring på "hvorfor" (opóźnienie - forsinkelse), så vi bruger ponieważ (fordi).',
            feedbackPl: 'Dobrze - podajesz nową przyczynę w odpowiedzi na pytanie "dlaczego?", więc: ponieważ.'
          },
          {
            promptDa: 'Din ven i supermarkedet spørger, hvorfor du køber så mange tomater i dag, og du forklarer:',
            promptPl: 'Znajomy w sklepie pyta, dlaczego kupujesz tyle pomidorów, a ty wyjaśniasz:',
            sentencePl: 'Kupuję tyle pomidorów, ___ robię dzisiaj sos do makaronu.',
            options: ['skoro', 'ponieważ'],
            correct: 1,
            targetMode: 'new_cause',
            feedbackDa: 'Rigtigt - din ven kendte ikke grunden (sos do makaronu - pastasauce), så du leverer den nye årsag med ponieważ (fordi).',
            feedbackPl: 'Dobrze - to nowa informacja wyjaśniająca powód zakupów, więc używamy: ponieważ.'
          }
        ],
        bridgeLines: [
          'Med skoro og ponieważ styrer du præcist, om du bygger på fælles viden eller leverer en ny grund.',
          'Nu vender vi strømmen: hvordan sætter man en hindring op og bryder igennem den?'
        ],
        isEnding: false
      },
      {
        num: '6.3',
        id: 'pl_indroemmelse',
        titleDa: 'Modsætning (ale) eller på trods af modstand (chociaż / mimo że)?',
        titlePl: 'Kontrast (ale) czy przyzwolenie (chociaż / mimo że)?',
        svgType: 'concession',
        modes: [
          {
            key: 'contrast',
            labelDa: 'Almindelig kontrast (ale)',
            labelPl: 'Zwykły kontrast (ale)',
            sentencePl: 'Książka jest długa, ale czyta się ją bardzo szybko.',
            whyDa: 'Ale (men) stiller to ligeværdige sider op mod hinanden midt mellem to hovedsætninger.',
            whyPl: 'Spójnik ale łączy dwa równorzędne zdania i pokazuje zwykły kontrast między nimi.'
          },
          {
            key: 'despite',
            labelDa: 'På trods af modstand (chociaż · mimo że)',
            labelPl: 'Pomimo przeszkody (chociaż · mimo że)',
            sentencePl: 'Chociaż padał deszcz, poszliśmy na spacer po parku.',
            whyDa: 'Chociaż og mimo że (selvom / til trods for at) bygger først en reel modstand op - og viser derefter, at handlingen alligevel vinder.',
            whyPl: 'Chociaż oraz mimo że wprowadzają przeszkodę, która jednak nie zatrzymuje głównej czynności.'
          }
        ],
        quickTasks: [
          {
            promptDa: 'Du starter sætningen med modstanden (bussen var forsinket), før resultatet kommer:',
            promptPl: 'Zaczynasz zdanie od przeszkody (spóźniony autobus), a potem podajesz wynik:',
            sentencePl: '___ autobus się spóźnił, zdążyłem do pracy na czas.',
            options: ['Ale', 'Chociaż'],
            correct: 1,
            targetMode: 'despite',
            feedbackDa: 'Rigtigt - Chociaż (selvom) indleder en indrømmelse med modstand, som hovedhandlingen overvinder.',
            feedbackPl: 'Dobrze - słowo Chociaż otwiera zdanie z przeszkodą, mimo której udało się zdążyć.'
          },
          {
            promptDa: 'Du sammenligner to enkle sider ved en lejlighed: den er lille, men lys. Vælg:',
            promptPl: 'Porównujesz dwie proste cechy mieszkania: jest małe, a jednocześnie jasne. Wybierz:',
            sentencePl: 'Mieszkanie jest małe, ___ bardzo jasne.',
            options: ['ale', 'mimo że'],
            correct: 0,
            targetMode: 'contrast',
            feedbackDa: 'Rigtigt - her er det en enkel, direkte kontrast mellem to egenskaber: ale (men).',
            feedbackPl: 'Dobrze - to prosty kontrast dwóch cech bez rozbudowanego zdania podrzędnego, więc: ale.'
          },
          {
            promptDa: 'Han hjalp sin ven med at flytte, til trods for at han var rigtig træt. Vælg:',
            promptPl: 'Pomógł koledze w przeprowadzce, pomimo zmęczenia. Wybierz:',
            sentencePl: 'Piotr pomógł koledze, ___ był bardzo zmęczony.',
            options: ['ale', 'mimo że'],
            correct: 1,
            targetMode: 'despite',
            feedbackDa: 'Rigtigt - mimo że (til trods for at / selvom) understreger, at hjælpen skete på trods af trætheden.',
            feedbackPl: 'Dobrze - wyrażenie mimo że wyraźnie podkreśla działanie wbrew przeszkodzie.'
          },
          {
            promptDa: 'Du beskriver to enkle sider ved caféen: kaffen er dyr, men rigtig god. Vælg:',
            promptPl: 'Opisujesz dwie proste cechy kawiarni: kawa kosztuje dużo, a smakuje świetnie. Wybierz:',
            sentencePl: 'Kawa w tej kawiarni jest droga, ___ bardzo dobra.',
            options: ['chociaż', 'ale'],
            correct: 1,
            targetMode: 'contrast',
            feedbackDa: 'Rigtigt - her stiller du blot to korte egenskaber over for hinanden (droga - dyr, dobra - god) med ale (men).',
            feedbackPl: 'Dobrze - to prosty kontrast dwóch cech bez zdania podrzędnego, więc: ale.'
          },
          {
            promptDa: 'Du opsummerer vejret på din rejse med to enkle sider: dagen var kølig, men solrig. Vælg:',
            promptPl: 'Podsumowujesz pogodę w podróży dwiema prostymi cechami: chłodno i słonecznie. Wybierz:',
            sentencePl: 'Dzień był chłodny, ___ słoneczny.',
            options: ['ale', 'mimo że'],
            correct: 0,
            targetMode: 'contrast',
            feedbackDa: 'Rigtigt - det er en enkel, ligeværdig kontrast mellem chłodny (kølig) og słoneczny (solrig), så vi bruger ale (men).',
            feedbackPl: 'Dobrze - łączymy dwie proste kontrastujące cechy spójnikiem: ale.'
          }
        ],
        bridgeLines: [
          'Nu kan du både sætte to sider op mod hinanden (ale) og bryde igennem modstand (chociaż / mimo że).',
          'På den allersidste station lægger vi præcise tidsgrænser omkring dine handlinger.'
        ],
        isEnding: false
      },
      {
        num: '6.4',
        id: 'pl_tidsgraenser',
        titleDa: 'Tidsgrænser & varighed: zanim, dopóki og dopóki nie',
        titlePl: 'Granice czasu i trwanie: zanim, dopóki i dopóki nie',
        svgType: 'time_bound',
        modes: [
          {
            key: 'before',
            labelDa: 'Før en hændelse (zanim)',
            labelPl: 'Przed wydarzeniem (zanim)',
            sentencePl: 'Zanim wyjdziesz z domu, weź ze sobą klucze.',
            whyDa: 'Zanim (før / inden) placerer én handling sikkert foran den næste på tidslinjen.',
            whyPl: 'Spójnik zanim ustawia jedną czynność wyraźnie przed następną.'
          },
          {
            key: 'while',
            labelDa: 'Så længe noget varer (dopóki)',
            labelPl: 'Jak długo coś trwa (dopóki)',
            sentencePl: 'Pij kawę, dopóki jest jeszcze gorąca!',
            whyDa: 'Dopóki (så længe) uden nie viser en parallel varighed - gør det, mens tilstanden stadig holder.',
            whyPl: 'Dopóki bez przeczenia oznacza równoczesne trwanie - rób coś, jak długo trwa dany stan.'
          },
          {
            key: 'until',
            labelDa: 'Indtil skiftet sker (dopóki nie)',
            labelPl: 'Aż do momentu zmiany (dopóki nie)',
            sentencePl: 'Zostanę w kawiarni, dopóki nie przestanie padać.',
            whyDa: 'Tilføjer du nie efter dopóki (dopóki nie), bliver det til "indtil" - et fast stoppunkt, hvor ventetiden slutter.',
            whyPl: 'Połączenie dopóki nie oznacza "aż do chwili, gdy coś się wydarzy" - wyznacza moment zakończenia czekania.'
          }
        ],
        quickTasks: [
          {
            promptDa: 'Du drikker altid en kop kaffe, før du tager på arbejde. Vælg:',
            promptPl: 'Zawsze pijesz kawę przed wyjściem do pracy. Wybierz:',
            sentencePl: '___ wyjdę do pracy, zawsze piję kawę.',
            options: ['Zanim', 'Dopóki', 'Dopóki nie'],
            correct: 0,
            targetMode: 'before',
            feedbackDa: 'Rigtigt - kaffen kommer før afgangen, så vi bruger Zanim (før / inden).',
            feedbackPl: 'Dobrze - najpierw kawa, potem wyjście, więc używamy: Zanim.'
          },
          {
            promptDa: 'I går en tur i parken, så længe solen stadig skinner. Vælg:',
            promptPl: 'Spacerujecie po parku, jak długo świeci słońce. Wybierz:',
            sentencePl: 'Chodźmy na spacer, ___ świeci słońce.',
            options: ['zanim', 'dopóki', 'dopóki nie'],
            correct: 1,
            targetMode: 'while',
            feedbackDa: 'Rigtigt - gåturen foregår parallelt med solskinnet, så vi bruger dopóki (så længe) uden nie.',
            feedbackPl: 'Dobrze - spacer trwa równolegle ze słońcem, więc mówimy: dopóki.'
          },
          {
            promptDa: 'Du bliver stående ved busstoppestedet, indtil din ven kommer. Vælg:',
            promptPl: 'Czekasz na przystanku aż do przyjścia znajomego. Wybierz:',
            sentencePl: 'Poczekam tutaj, ___ przyjdziesz.',
            options: ['zanim', 'dopóki', 'dopóki nie'],
            correct: 2,
            targetMode: 'until',
            feedbackDa: 'Rigtigt - ventetiden slutter i det øjeblik vennen kommer, så på polsk hedder "indtil" dopóki nie.',
            feedbackPl: 'Dobrze - czekanie kończy się w momencie przyjścia, dlatego używamy: dopóki nie.'
          },
          {
            promptDa: 'Husk at tjekke indkøbslisten først, inden du tager hen i supermarkedet. Vælg:',
            promptPl: 'Najpierw sprawdź listę zakupów, a dopiero potem jedź do sklepu. Wybierz:',
            sentencePl: 'Sprawdź listę zakupów, ___ pojedziesz do sklepu.',
            options: ['dopóki', 'zanim', 'dopóki nie'],
            correct: 1,
            targetMode: 'before',
            feedbackDa: 'Rigtigt - du tjekker listen (lista zakupów) før turen i butikken, så vi bruger zanim (før / inden).',
            feedbackPl: 'Dobrze - sprawdzenie listy następuje przed wyjazdem, więc używamy: zanim.'
          },
          {
            promptDa: 'Lad brødet blive i ovnen, indtil skorpen er blevet gylden. Vælg:',
            promptPl: 'Trzymaj chleb w piekarniku aż do chwili, gdy nabierze złotego koloru. Wybierz:',
            sentencePl: 'Zostaw chleb w piekarniku, ___ będzie złoty.',
            options: ['dopóki nie', 'dopóki', 'zanim'],
            correct: 0,
            targetMode: 'until',
            feedbackDa: 'Rigtigt - bagningen stopper ved det punkt, hvor brødet bliver gyldent (złoty), så "indtil" hedder dopóki nie.',
            feedbackPl: 'Dobrze - pieczenie trwa aż do momentu zmiany koloru, dlatego mówimy: dopóki nie.'
          }
        ],
        bridgeLines: [
          'Nu kan du ramme præcise tidsgrænser ind med zanim, dopóki og dopóki nie.',
          'På den allersidste station ser vi på to nøglemønstre i hverdagen: dobbelt nægtelse og bindeordet który.'
        ],
        isEnding: false
      },
      {
        num: '6.5',
        id: 'pl_dobbelt_ktory',
        titleDa: 'Dobbelt nægtelse (nikt nic nie) & bindeordet który (som / der)',
        titlePl: 'Podwójne przeczenie (nikt nic nie) i zaimek który',
        svgType: 'neg_rel',
        modes: [
          {
            key: 'double_neg',
            labelDa: 'Dobbelt nægtelse - nie er altid med (nikt nic nie wie)',
            labelPl: 'Podwójne przeczenie - nie zawsze przy czasowniku (nikt nic nie wie)',
            sentencePl: 'Nikt nic nie wie, a ja nigdy nie piję kawy wieczorem.',
            whyDa: 'På dansk ophæver to nægtelser hinanden, men på polsk forstærker de hinanden: selv når du bruger nikt (ingen), nic (intet) eller nigdy (aldrig), SKAL nie stå foran verbet.',
            whyPl: 'W języku polskim przeczenia się wzmacniają: po słowach nikt, nic, nigdy przed czasownikiem zawsze stoi nie.'
          },
          {
            key: 'ktory',
            labelDa: 'Som / der skifter køn & kasus (który · która · którą)',
            labelPl: 'Zaimek względny zmienia formę (który · która · którą)',
            sentencePl: 'To jest kawa, którą piję rano, i kolega, który mieszka obok.',
            whyDa: 'Hvor dansk kun har "som" eller "der", bøjes polsk który efter kønnet på ordet før kommaet og rollen i bisætningen: kolega, który (hankøn subjekt) - kawa, którą piję (hunkøn objekt).',
            whyPl: 'Zaimek który dopasowuje rodzaj do słowa przed przecinkiem, a przypadek do swojej roli w zdaniu podrzędnym: kolega, który…; kawa, którą piję.'
          }
        ],
        quickTasks: [
          {
            promptDa: 'Du drikker aldrig kaffe sent om aftenen. Vælg den rigtige polske form:',
            promptPl: 'Późnym wieczorem unikasz kawy. Wybierz poprawną formę:',
            sentencePl: 'Wieczorem nigdy ___ kawy.',
            options: ['piję', 'nie piję'],
            correct: 1,
            targetMode: 'double_neg',
            feedbackDa: 'Rigtigt - på polsk skal nie altid med foran verbet, også efter nigdy: nigdy nie piję (jeg drikker aldrig).',
            feedbackPl: 'Dobrze - po słowie nigdy zawsze stawiamy nie przed czasownikiem: nigdy nie piję.'
          },
          {
            promptDa: 'Ingen ved endnu, hvornår bussen ankommer. Vælg den rigtige polske form:',
            promptPl: 'Godzina przyjazdu autobusu pozostaje tajemnicą dla wszystkich. Wybierz poprawną formę:',
            sentencePl: 'Nikt jeszcze ___, o której przyjedzie autobus.',
            options: ['wie', 'nie wie'],
            correct: 1,
            targetMode: 'double_neg',
            feedbackDa: 'Rigtigt - efter nikt (ingen) kræver polsk dobbelt nægtelse med nie: Nikt nie wie (ingen ved).',
            feedbackPl: 'Dobrze - po zaimku nikt czasownik wymaga przeczenia nie: Nikt jeszcze nie wie.'
          },
          {
            promptDa: 'Du viser din ven den bog, som du læser lige nu. Vælg den rigtige form af "som":',
            promptPl: 'Pokazujesz znajomemu swoją ulubioną lekturę z tego tygodnia. Wybierz właściwą formę:',
            sentencePl: 'To jest książka, ___ teraz czytam.',
            options: ['który', 'którą'],
            correct: 1,
            targetMode: 'ktory',
            feedbackDa: 'Rigtigt - książka (bog) er hunkøn og objekt for czytam (læser), så bindeordet får akkusativ-endelsen -ą: którą (som).',
            feedbackPl: 'Dobrze - książka to rodzaj żeński, a w zdaniu podrzędnym pełni rolę dopełnienia (kogo? co? czytam), więc: którą.'
          },
          {
            promptDa: 'Du viser din ven den kollega, som bor i samme ejendom som dig. Vælg den rigtige form af "som":',
            promptPl: 'Przedstawiasz znajomemu kolegę z tego samego budynku. Wybierz właściwą formę:',
            sentencePl: 'To jest kolega, ___ mieszka w moim bloku.',
            options: ['który', 'która'],
            correct: 0,
            targetMode: 'ktory',
            feedbackDa: 'Rigtigt - kolega (kollega) er hankøn og subjekt i bisætningen, så bindeordet hedder który (som / der).',
            feedbackPl: 'Dobrze - kolega to rodzaj męski i podmiot w zdaniu podrzędnym, więc: który.'
          },
          {
            promptDa: 'Du peger på den hyggelige café, som har byens bedste kaffe. Vælg den rigtige form af "som":',
            promptPl: 'Wskazujesz przytulną kawiarnię znaną z najlepszej kawy. Wybierz właściwą formę:',
            sentencePl: 'To jest kawiarnia, ___ ma najlepszą kawę w mieście.',
            options: ['który', 'która'],
            correct: 1,
            targetMode: 'ktory',
            feedbackDa: 'Rigtigt - kawiarnia (café) er hunkøn og subjekt for ma (har), så bindeordet bøjes til która (som / der).',
            feedbackPl: 'Dobrze - kawiarnia to rodzaj żeński i podmiot w zdaniu podrzędnym, dlatego: która.'
          }
        ],
        bridgeLines: [
          'Informations-flow, kendte præmisser, modstand, tidsgrænser samt dobbelt nægtelse og który binder nu dine tanker sammen på polsk.',
          'Du har gennemført alle 6 hovedflader i Grammatik og min sansning af verden - Polsk.'
        ],
        isEnding: true
      }
    ]
  }
];
