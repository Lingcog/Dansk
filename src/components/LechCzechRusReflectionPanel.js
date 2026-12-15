/**
 * LechCzechRusReflectionPanel.js
 * Afslutningsflade for Legenda o Lechu, Czechu i Rusie: "Pytania do refleksji" / "Spørgsmål du kan tænke over".
 * 4 B2–C1 refleksionsspørgsmål om livsvisdommen i Legenda o Lechu, Czechu i Rusie (polsk hovedtekst + dansk støtte),
 * stilladseret med 4 farvekodede polske brik-bokse + skrivefelt med localStorage-persistering.
 * Nordisk minimalistisk stil, 0 lyd, 0 Unicode-emojis.
 */

const STORAGE_KEY = 'lech_czech_rus_reflection_v1';

const REFLECTION_QUESTIONS = [
    {
        num: 1,
        theme: 'Del 1 · Egen vej vs. tryghed',
        q: 'Trzej bracia rozumieli, że choć łączą ich wspólne korzenie, każdy musi wybrać własną drogę. Kiedy w życiu warto odważyć się na rozstanie z tym, co znane?',
        qDa: 'De tre brødre forstod, at selv om de deler rødder, må hver vælge sin egen vej. Hvornår i livet er det værd at turde forlade det velkendte?',
        slots: [
            {
                label: '1 · Punkt wyjścia',
                labelDa: 'Udgangspunkt',
                color: '1',
                chips: [
                    { pl: 'Moim zdaniem warto opuścić strefę komfortu wtedy, gdy', da: 'Efter min mening er det værd at forlade komfortzonen, når' },
                    { pl: 'Na rozstanie z tym, co znane, należy się odważyć w chwili, gdy', da: 'Man bør turde forlade det velkendte i det øjeblik, hvor' },
                    { pl: 'Z perspektywy życiowej zmiana staje się konieczna, kiedy', da: 'Set i et livsperspektiv bliver forandring nødvendig, når' },
                    { pl: 'Podobnie jak w legendzie, czas na własną drogę nadchodzi, gdy', da: 'Ligesom i sagnet kommer tiden til ens egen vej, når' },
                    { pl: 'Według mnie człowiek dojrzewa do wyruszenia w nieznane wtedy, kiedy', da: 'Ifølge mig modnes et menneske til at drage ud i det ukendte, når' }
                ]
            },
            {
                label: '2 · Impuls do zmiany',
                labelDa: 'Drivkraft til forandring',
                color: '2',
                chips: [
                    { pl: 'dotychczasowe miejsce przestaje dawać przestrzeń do rozwoju', da: 'det hidtidige sted ikke længere giver plads til udvikling' },
                    { pl: 'poczucie bezpieczeństwa zamienia się w rutynę i zastój', da: 'tryghedsfølelsen forvandles til rutine og stilstand' },
                    { pl: 'wewnętrzna intuicja podpowiada, że pora podjąć nowe wyzwanie', da: 'den indre intuition antyder, at det er tid til en ny udfordring' },
                    { pl: 'własne ambicje i wartości wymagają bardziej samodzielnego wyboru', da: 'egne ambitioner og værdier kræver et mere selvstændigt valg' },
                    { pl: 'zostawanie w jednym miejscu ogranicza naszą wyobraźnię i odwagę', da: 'det at blive ét sted begrænser vores fantasi og mod' }
                ]
            },
            {
                label: '3 · Refleksja i niuans',
                labelDa: 'Refleksion og nuance',
                color: '3',
                chips: [
                    { pl: ', nawet jeśli wiąże się to z niepewnością i lękiem przed błędem', da: ', selv hvis det indebærer usikkerhed og frygt for at fejle' },
                    { pl: ', ponieważ bez ryzyka trudno odkryć własny potencjał', da: ', fordi det uden risiko er svært at opdage sit eget potentiale' },
                    { pl: ', chociaż pożegnanie z bliskim otoczeniem zawsze bywa bolesne', da: ', selvom afskeden med det nære miljø altid kan være smertefuld' },
                    { pl: 'i właśnie wtedy zyskujemy prawdziwą sprawczość w swoim życiu', da: 'og netop da opnår vi ægte handlekraft i vores liv' },
                    { pl: ', o ile nie zapominamy przy tym, skąd pochodzimy', da: ', så længe vi ikke glemmer, hvor vi kommer fra' }
                ]
            },
            {
                label: '4 · Puenta',
                labelDa: 'Afrunding',
                color: '4',
                chips: [
                    { pl: '— tak jak Lech, Czech i Rus na rozstaju dróg.', da: '— ligesom Lech, Czech og Rus ved skillevejen.' },
                    { pl: ', co w dłuższej perspektywie przynosi spełnienie.', da: ', hvilket på længere sigt giver opfyldelse.' },
                    { pl: 'i kształtuje naszą dojrzałość.', da: 'og former vores modenhed.' },
                    { pl: ', niezależnie od wieku i etapu życia.', da: ', uanset alder og livsfase.' },
                    { pl: '(bez dodatku)', da: '(ingen ekstra)' }
                ]
            }
        ],
        defaults: [0, 0, 1, 0]
    },
    {
        num: 2,
        theme: 'Del 2 · At genkende sit hjem',
        q: 'Lech rozpoznał swoje miejsce dopiero wtedy, gdy zobaczył białego orła na tle zachodzącego słońca. Po czym człowiek poznaje, że naprawdę znalazł swój dom?',
        qDa: 'Lech genkendte først sit sted, da han så den hvide ørn mod aftenhimlen. Hvordan mærker et menneske, at det virkelig har fundet sit hjem?',
        slots: [
            {
                label: '1 · Twoje ujęcie',
                labelDa: 'Din synsvinkel',
                color: '1',
                chips: [
                    { pl: 'Moim zdaniem prawdziwy dom rozpoznaje się po tym, że', da: 'Efter min mening genkender man et ægte hjem på, at' },
                    { pl: 'Dla mnie poczucie zadomowienia pojawia się w momencie, gdy czujemy, że', da: 'For mig opstår følelsen af at høre hjemme i det øjeblik, vi mærker, at' },
                    { pl: 'Z doświadczenia wiem, że swoje miejsce na ziemi poznaje się po tym, że', da: 'Af erfaring ved jeg, at man kender sit sted på jorden på, at' },
                    { pl: 'Historia Lecha uświadamia mi, że o znalezieniu domu świadczy fakt, że', da: 'Lechs historie gør mig bevidst om, at det vidner om at have fundet hjem, at' },
                    { pl: 'Uważam, że głęboką przynależność można rozpoznać wtedy, gdy widzimy, że', da: 'Jeg mener, at dyb samhørighed kan genkendes, når vi ser, at' }
                ]
            },
            {
                label: '2 · Oznaka domu',
                labelDa: 'Tegn på hjem',
                color: '2',
                chips: [
                    { pl: 'nie musimy już nikogo udawać i możemy być w pełni sobą', da: 'vi ikke længere behøver at forstille os og kan være helt os selv' },
                    { pl: 'otaczający nas krajobraz i ludzie dają nam wewnętrzny spokój', da: 'landskabet og menneskene omkring os giver os indre ro' },
                    { pl: 'zwykła codzienność przestaje męczyć, a zaczyna nabierać sensu', da: 'den almindelige hverdag holder op med at udmatte og begynder at give mening' },
                    { pl: 'mamy ochotę zapuścić korzenie i budować przyszłość właśnie tutaj', da: 'vi får lyst til at slå rødder og bygge fremtiden netop her' },
                    { pl: 'nawet po długiej podróży wracamy w to miejsce z autentyczną ulgą', da: 'selv efter en lang rejse vender vi tilbage til stedet med ægte lettelse' }
                ]
            },
            {
                label: '3 · Pogłębienie',
                labelDa: 'Uddybning',
                color: '3',
                chips: [
                    { pl: ', ponieważ dom to nie tylko budynek, lecz stan ducha', da: ', fordi et hjem ikke kun er en bygning, men en sindstilstand' },
                    { pl: ', choć czasem potrzeba długich poszukiwań, by to zrozumieć', da: ', selvom det nogle gange kræver lang søgen at forstå det' },
                    { pl: 'i wtedy nie trzeba już szukać żadnych wielkich znaków z zewnątrz', da: 'og da behøver man ikke længere lede efter store ydre tegn' },
                    { pl: ', gdyż to właśnie relacje i wartości nadają przestrzeni znaczenie', da: ', idet det netop er relationer og værdier, der giver rummet betydning' },
                    { pl: 'i z tą świadomością łatwiej przyjąć codzienne trudności', da: 'og med den bevidsthed er det lettere at møde hverdagens vanskeligheder' }
                ]
            },
            {
                label: '4 · Puenta',
                labelDa: 'Afrunding',
                color: '4',
                chips: [
                    { pl: '— zupełnie jak Lech pod dębem w Gnieźnie.', da: '— præcis som Lech under egen i Gniezno.' },
                    { pl: ', niezależnie od szerokości geograficznej.', da: ', uanset breddegrad.' },
                    { pl: 'i właśnie na tym polega prawdziwe zakorzenienie.', da: 'og netop deri består ægte rodfæstethed.' },
                    { pl: ', nawet jeśli po drodze zmienialiśmy miejsce zamieszkania.', da: ', selv hvis vi undervejs har skiftet bopæl.' },
                    { pl: '(bez dodatku)', da: '(ingen ekstra)' }
                ]
            }
        ],
        defaults: [0, 0, 0, 0]
    },
    {
        num: 3,
        theme: 'Del 3 · Rødder & selvstændighed',
        q: 'Mimo że bracia osiedlili się w różnych stronach świata, zachowali wzajemny szacunek. Czy można pozostać bliskim rodzinie, wybierając zupełnie inne życie?',
        qDa: 'Selv om brødrene slog sig ned i forskellige verdenshjørner, bevarede de respekten for hinanden. Kan man forblive tæt på sin familie, når man vælger et helt andet liv?',
        slots: [
            {
                label: '1 · Stanowisko',
                labelDa: 'Holdning',
                color: '1',
                chips: [
                    { pl: 'Uważam, że bliskość z rodziną jest jak najbardziej możliwa, pod warunkiem że', da: 'Jeg mener, at nærhed med familien er fuldt ud mulig, forudsat at' },
                    { pl: 'Zdecydowanie można wybrać własną drogę i zachować więź, o ile', da: 'Man kan absolut vælge sin egen vej og bevare båndet, så længe' },
                    { pl: 'Odmienny styl życia nie musi oznaczać oddalenia, jeśli', da: 'En anden livsstil behøver ikke at betyde afstand, hvis' },
                    { pl: 'Z obserwacji współczesnych rodzin wynika, że relacja przetrwa dystans, gdy', da: 'Observationer af nutidige familier viser, at relationen overlever afstand, når' },
                    { pl: 'Bliskość emocjonalna nie zależy od wspólnego adresu, lecz od tego, czy', da: 'Følelsesmæssig nærhed afhænger ikke af en fælles adresse, men af om' }
                ]
            },
            {
                label: '2 · Warunek więzi',
                labelDa: 'Forudsætning for båndet',
                color: '2',
                chips: [
                    { pl: 'obie strony potrafią uszanować odmienne wybory i granice', da: 'begge parter formår at respektere forskellige valg og grænser' },
                    { pl: 'w relacji pozostaje szczera rozmowa, życzliwość i wzajemna ciekawość', da: 'der i relationen bevares ærlig samtale, velvilje og gensidig nysgerrighed' },
                    { pl: 'nikt nie próbuje narzucać drugiemu własnej wizji szczęścia', da: 'ingen forsøger at påtvinge den anden sin egen vision om lykke' },
                    { pl: 'regularny kontakt i pamięć o wspólnych korzeniach są pielęgnowane', da: 'regelmæssig kontakt og mindet om fælles rødder bliver plejet' },
                    { pl: 'różnice życiowe traktujemy jako bogactwo, a nie zagrożenie', da: 'vi betragter livsforskelle som en rigdom og ikke en trussel' }
                ]
            },
            {
                label: '3 · Niuans / wyzwanie',
                labelDa: 'Nuance / udfordring',
                color: '3',
                chips: [
                    { pl: ', choć wymaga to dojrzałości i gotowości do kompromisu', da: ', selvom det kræver modenhed og vilje til kompromis' },
                    { pl: ', mimo że odległość geograficzna i brak czasu bywają poważną próbą', da: ', til trods for at geografisk afstand og tidspres kan være en alvorlig prøve' },
                    { pl: 'i wówczas samodzielność paradoksalnie wzmacnia rodzinne zaufanie', da: 'og så styrker selvstændighed paradoksalt nok familiens tillid' },
                    { pl: ', ponieważ prawdziwa lojalność nie polega na bezkrytycznym powielaniu wzorców', da: ', fordi ægte loyalitet ikke består i ukritisk at kopiere mønstre' },
                    { pl: ', co pozwala budować relację opartą na partnerstwie zamiast zależności', da: ', hvilket gør det muligt at bygge en relation baseret på ligeværd frem for afhængighed' }
                ]
            },
            {
                label: '4 · Puenta',
                labelDa: 'Afrunding',
                color: '4',
                chips: [
                    { pl: '— w duchu braterskiego szacunku z tej legendy.', da: '— i ånden af den broderlige respekt fra dette sagn.' },
                    { pl: ', nawet jeśli dzielą nas tysiące kilometrów.', da: ', selv hvis tusindvis af kilometer adskiller os.' },
                    { pl: 'i daje poczucie wolności bez utraty korzeni.', da: 'og giver en følelse af frihed uden at miste rødderne.' },
                    { pl: ', co szczególnie widać w dzisiejszym mobilnym świecie.', da: ', hvilket især ses i nutidens mobile verden.' },
                    { pl: '(bez dodatku)', da: '(ingen ekstra)' }
                ]
            }
        ],
        defaults: [0, 0, 0, 0]
    },
    {
        num: 4,
        theme: 'Del 3 · Symboler & fællesskab',
        q: 'Biały orzeł i nazwa Gniezno stały się wspólnym symbolem na wieki. Jaką rolę odgrywają dziś wspólne opowieści i symbole w budowaniu poczucia przynależności?',
        qDa: 'Den hvide ørn og navnet Gniezno blev et fælles symbol i århundreder. Hvilken rolle spiller fælles fortællinger og symboler i dag for følelsen af at høre til?',
        slots: [
            {
                label: '1 · Główna teza',
                labelDa: 'Hovedtese',
                color: '1',
                chips: [
                    { pl: 'Współcześnie wspólne opowieści i symbole sprawiają, że', da: 'I dag bevirker fælles fortællinger og symboler, at' },
                    { pl: 'Moim zdaniem kulturowe mity i znaki są ważne przede wszystkim dlatego, że', da: 'Efter min mening er kulturelle myter og tegn først og fremmest vigtige, fordi' },
                    { pl: 'W szybko zmieniającym się świecie tradycyjne narracje pokazują, że', da: 'I en hurtigt foranderlig verden viser traditionelle fortællinger, at' },
                    { pl: 'Z punktu widzenia wspólnoty symbol taki jak biały orzeł dowodzi, że', da: 'Set fra fællesskabets synsvinkel beviser et symbol som den hvide ørn, at' },
                    { pl: 'Dla budowania tożsamości kluczowe znaczenie ma to, że', da: 'For identitetsopbygningen har det afgørende betydning, at' }
                ]
            },
            {
                label: '2 · Funkcja symboli',
                labelDa: 'Symbolernes funktion',
                color: '2',
                chips: [
                    { pl: 'ludzie z różnych pokoleń odnajdują wspólny język i punkt odniesienia', da: 'mennesker fra forskellige generationer finder et fælles sprog og referencepunkt' },
                    { pl: 'zbiorowa pamięć łączy przeszłość z wyzwaniami teraźniejszości', da: 'den kollektive erindring forbinder fortiden med nutidens udfordringer' },
                    { pl: 'abstrakcyjne wartości, takie jak odwaga czy wolność, stają się namacalne', da: 'abstrakte værdier som mod eller frihed bliver håndgribelige' },
                    { pl: 'jednostka może poczuć się częścią większej i ciągłej historii', da: 'individet kan føle sig som en del af en større og sammenhængende historie' },
                    { pl: 'wspólne znaki pomagają pielęgnować dumę z własnego dziedzictwa', da: 'fælles tegn hjælper med at pleje stoltheden over ens egen kulturarv' }
                ]
            },
            {
                label: '3 · Krytyczny niuans',
                labelDa: 'Kritisk nuance',
                color: '3',
                chips: [
                    { pl: ', pod warunkiem że nie zamykają one wspólnoty na inne kultury', da: ', forudsat at de ikke lukker fællesskabet af over for andre kulturer' },
                    { pl: ', choć każde pokolenie musi odczytywać je na nowo i po swojemu', da: ', selvom hver generation må fortolke dem på ny og på sin egen måde' },
                    { pl: ', co buduje poczucie ciągłości w niepewnych czasach', da: ', hvilket skaber en følelse af kontinuitet i usikre tider' },
                    { pl: ', o ile służą dialogowi i jedności, a nie podziałom', da: ', så længe de tjener dialog og sammenhold og ikke splittelse' },
                    { pl: 'i dlatego legendy pozostają żywe mimo upływu stuleci', da: 'og derfor forbliver sagnene levende trods århundredernes gang' }
                ]
            },
            {
                label: '4 · Puenta',
                labelDa: 'Afrunding',
                color: '4',
                chips: [
                    { pl: '— dokładnie tak jak opowieść o początkach Gniezna.', da: '— præcis som fortællingen om Gnieznos oprindelse.' },
                    { pl: 'w kulturze, języku i codziennych rozmowach.', da: 'i kulturen, sproget og hverdagens samtaler.' },
                    { pl: ', łącząc szacunek dla tradycji z otwartością na przyszłość.', da: ', ved at forene respekt for traditionen med åbenhed over for fremtiden.' },
                    { pl: ', nadając głębszy sens wspólnemu życiu.', da: ', og giver dybere mening til det fælles liv.' },
                    { pl: '(bez dodatku)', da: '(ingen ekstra)' }
                ]
            }
        ],
        defaults: [0, 0, 0, 0]
    }
];

function loadState() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : null;
        if (parsed && typeof parsed === 'object') {
            return {
                notes: (parsed.notes && typeof parsed.notes === 'object') ? parsed.notes : {},
                selections: Array.isArray(parsed.selections) ? parsed.selections : null,
                supportOn: parsed.supportOn !== false
            };
        }
    } catch {
        // Ignorér storage-fejl i privat browsing
    }
    return { notes: {}, selections: null, supportOn: true };
}

function saveState(state) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
        // Ignorér storage-fejl i privat browsing
    }
}

function escapeHtml(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

function injectReflectionStyles() {
    if (document.getElementById('lcr-reflection-styles')) return;
    const style = document.createElement('style');
    style.id = 'lcr-reflection-styles';
    style.textContent = `
        .lcr-refl-wrap {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 14px;
            padding: 1.35rem 1.4rem;
            color: #e2e8f0;
        }
        .lcr-refl-header {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.75rem;
            padding-bottom: 0.9rem;
            margin-bottom: 1rem;
            border-bottom: 1px solid rgba(203, 213, 225, 0.12);
        }
        .lcr-refl-title {
            margin: 0 0 0.25rem;
            font-size: 1.12rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .lcr-refl-sub {
            margin: 0;
            font-size: 0.85rem;
            color: #94a3b8;
            line-height: 1.45;
        }
        .lcr-refl-support {
            display: flex;
            align-items: baseline;
            gap: 0.4rem;
            margin-top: 0.3rem;
            font-size: 0.78rem;
            line-height: 1.4;
            color: #94a3b8;
            font-weight: 400;
        }
        .lcr-refl-lang-tag {
            display: inline-block;
            flex-shrink: 0;
            font-size: 0.64rem;
            font-weight: 700;
            letter-spacing: 0.05em;
            text-transform: uppercase;
            padding: 0.08rem 0.36rem;
            border-radius: 4px;
            background: rgba(126, 196, 206, 0.14);
            border: 1px solid rgba(126, 196, 206, 0.3);
            color: #7ec4ce;
        }
        .lcr-refl-support-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.42rem;
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.2);
            color: #cbd5e1;
            border-radius: 999px;
            padding: 0.32rem 0.78rem;
            font-size: 0.78rem;
            font-weight: 700;
            cursor: pointer;
            transition: border-color 0.15s ease, background 0.15s ease, color 0.15s ease;
        }
        .lcr-refl-support-btn:hover {
            border-color: rgba(126, 196, 206, 0.55);
            color: #ffffff;
        }
        .lcr-refl-support-btn.active {
            background: rgba(43, 110, 120, 0.32);
            border-color: #4c9ba6;
            color: #f8fafc;
        }
        .lcr-refl-chip-da {
            display: block;
            margin-top: 0.18rem;
            font-size: 0.72rem;
            line-height: 1.32;
            color: #94a3b8;
            font-weight: 400;
        }
        .lcr-refl-slot-da {
            display: inline-block;
            margin-left: 0.4rem;
            font-size: 0.68rem;
            font-weight: 500;
            text-transform: none;
            letter-spacing: 0;
            color: #94a3b8;
        }
        .lcr-refl-wrap[data-support-mode="pl-only"] .lcr-refl-support,
        .lcr-refl-wrap[data-support-mode="pl-only"] .lcr-refl-chip-da,
        .lcr-refl-wrap[data-support-mode="pl-only"] .lcr-refl-slot-da {
            display: none !important;
        }
        .lcr-refl-tabs {
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
            margin-bottom: 1rem;
        }
        .lcr-refl-tab-btn {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.16);
            color: #94a3b8;
            border-radius: 999px;
            padding: 0.34rem 0.8rem;
            font-size: 0.8rem;
            font-weight: 700;
            cursor: pointer;
            transition: border-color 0.15s ease, color 0.15s ease, background 0.15s ease;
        }
        .lcr-refl-tab-btn:hover {
            border-color: rgba(126, 196, 206, 0.45);
            color: #e2e8f0;
        }
        .lcr-refl-tab-btn.active {
            background: #2b6e78;
            border-color: #4c9ba6;
            color: #ffffff;
        }
        .lcr-refl-qcard {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.12);
            border-radius: 12px;
            padding: 1.15rem 1.2rem;
        }
        .lcr-refl-theme {
            font-size: 0.72rem;
            font-weight: 700;
            letter-spacing: 0.06em;
            text-transform: uppercase;
            color: #7ec4ce;
            margin-bottom: 0.4rem;
        }
        .lcr-refl-q-pl {
            font-size: 1.02rem;
            font-weight: 700;
            color: #f8fafc;
            line-height: 1.5;
            margin: 0;
        }
        .lcr-refl-preview {
            margin: 1rem 0 1.05rem;
            background: #151a21;
            border: 1px solid rgba(76, 155, 166, 0.35);
            border-left: 3px solid #4c9ba6;
            border-radius: 10px;
            padding: 0.9rem 1.05rem;
        }
        .lcr-refl-preview-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin-bottom: 0.35rem;
        }
        .lcr-refl-preview-label {
            font-size: 0.7rem;
            font-weight: 700;
            letter-spacing: 0.06em;
            text-transform: uppercase;
            color: #7ec4ce;
        }
        .lcr-refl-copy-btn {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.2);
            color: #cbd5e1;
            border-radius: 6px;
            padding: 0.2rem 0.55rem;
            font-size: 0.72rem;
            font-weight: 600;
            cursor: pointer;
            transition: border-color 0.15s ease, color 0.15s ease;
        }
        .lcr-refl-copy-btn:hover {
            border-color: #4c9ba6;
            color: #ffffff;
        }
        .lcr-refl-preview-text {
            font-size: 0.98rem;
            line-height: 1.65;
            color: #f1f5f9;
        }
        .lcr-refl-seg-1 { color: #93c5fd; }
        .lcr-refl-seg-2 { color: #fdba74; }
        .lcr-refl-seg-3 { color: #5eead4; }
        .lcr-refl-seg-4 { color: #d8b4fe; }

        .lcr-refl-slots {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 0.8rem;
        }
        @media (max-width: 720px) {
            .lcr-refl-slots {
                grid-template-columns: 1fr;
            }
        }
        .lcr-refl-slot {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.12);
            border-radius: 10px;
            padding: 0.75rem 0.8rem;
        }
        .lcr-refl-slot[data-color="1"] { border-top: 2px solid #60a5fa; }
        .lcr-refl-slot[data-color="2"] { border-top: 2px solid #fb923c; }
        .lcr-refl-slot[data-color="3"] { border-top: 2px solid #2dd4bf; }
        .lcr-refl-slot[data-color="4"] { border-top: 2px solid #c084fc; }

        .lcr-refl-slot-title {
            font-size: 0.74rem;
            font-weight: 700;
            letter-spacing: 0.04em;
            text-transform: uppercase;
            color: #94a3b8;
            margin-bottom: 0.55rem;
        }
        .lcr-refl-slot[data-color="1"] .lcr-refl-slot-title { color: #93c5fd; }
        .lcr-refl-slot[data-color="2"] .lcr-refl-slot-title { color: #fdba74; }
        .lcr-refl-slot[data-color="3"] .lcr-refl-slot-title { color: #5eead4; }
        .lcr-refl-slot[data-color="4"] .lcr-refl-slot-title { color: #d8b4fe; }

        .lcr-refl-chips {
            display: flex;
            flex-direction: column;
            gap: 0.38rem;
        }
        .lcr-refl-chip {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.16);
            color: #cbd5e1;
            border-radius: 8px;
            padding: 0.42rem 0.65rem;
            font-size: 0.84rem;
            line-height: 1.35;
            text-align: left;
            cursor: pointer;
            transition: border-color 0.14s ease, background 0.14s ease, color 0.14s ease;
        }
        .lcr-refl-chip:hover {
            border-color: rgba(203, 213, 225, 0.38);
            color: #ffffff;
        }
        .lcr-refl-slot[data-color="1"] .lcr-refl-chip.is-selected {
            background: rgba(96, 165, 250, 0.16);
            border-color: #60a5fa;
            color: #eff6ff;
            font-weight: 600;
        }
        .lcr-refl-slot[data-color="2"] .lcr-refl-chip.is-selected {
            background: rgba(251, 146, 60, 0.16);
            border-color: #fb923c;
            color: #fff7ed;
            font-weight: 600;
        }
        .lcr-refl-slot[data-color="3"] .lcr-refl-chip.is-selected {
            background: rgba(45, 212, 191, 0.16);
            border-color: #2dd4bf;
            color: #f0fdfa;
            font-weight: 600;
        }
        .lcr-refl-slot[data-color="4"] .lcr-refl-chip.is-selected {
            background: rgba(192, 132, 252, 0.16);
            border-color: #c084fc;
            color: #faf5ff;
            font-weight: 600;
        }

        .lcr-refl-write-box {
            margin-top: 1.1rem;
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 10px;
            padding: 0.9rem 1rem;
        }
        .lcr-refl-write-head {
            display: flex;
            align-items: baseline;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.4rem;
            margin-bottom: 0.55rem;
        }
        .lcr-refl-write-label {
            font-size: 0.84rem;
            font-weight: 700;
            color: #f1f5f9;
        }
        .lcr-refl-saved-hint {
            font-size: 0.72rem;
            color: #64748b;
        }
        .lcr-refl-textarea {
            width: 100%;
            min-height: 112px;
            resize: vertical;
            box-sizing: border-box;
            background-color: #101419;
            background-image: repeating-linear-gradient(
                to bottom,
                transparent 0px,
                transparent 31px,
                rgba(203, 213, 225, 0.12) 31px,
                rgba(203, 213, 225, 0.12) 32px
            );
            background-attachment: local;
            border: 1px solid rgba(203, 213, 225, 0.18);
            border-radius: 8px;
            padding: 0.45rem 0.75rem;
            color: #f1f5f9;
            font-family: inherit;
            font-size: 0.92rem;
            line-height: 32px;
            outline: none;
            transition: border-color 0.15s ease;
        }
        .lcr-refl-textarea:focus {
            border-color: #4c9ba6;
        }
        .lcr-refl-textarea::placeholder {
            color: #64748b;
        }

        .lcr-refl-footer {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.6rem;
            margin-top: 1rem;
            padding-top: 0.85rem;
            border-top: 1px solid rgba(203, 213, 225, 0.1);
        }
        .lcr-refl-nav-btn {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.18);
            color: #cbd5e1;
            border-radius: 8px;
            padding: 0.42rem 0.85rem;
            font-size: 0.82rem;
            font-weight: 600;
            cursor: pointer;
            transition: border-color 0.15s ease, color 0.15s ease;
        }
        .lcr-refl-nav-btn:hover:not(:disabled) {
            border-color: #4c9ba6;
            color: #ffffff;
        }
        .lcr-refl-nav-btn:disabled {
            opacity: 0.4;
            cursor: default;
        }
        .lcr-refl-nav-btn.is-next {
            background: #2b6e78;
            border-color: #4c9ba6;
            color: #ffffff;
        }
        .lcr-refl-nav-btn.is-next:hover:not(:disabled) {
            background: #35838f;
        }
    `;
    document.head.appendChild(style);
}

function collectParts(q, picked) {
    const parts = picked.map((chipIdx, slotIdx) => {
        const chip = q.slots[slotIdx]?.chips[chipIdx];
        const text = chip ? chip.pl : '';
        if (!text || text === '(bez dodatku)') return null;
        return { color: q.slots[slotIdx].color, text: text.trim() };
    }).filter(Boolean);

    if (parts.length > 0) {
        const last = parts[parts.length - 1];
        if (!/[.!?]$/.test(last.text)) {
            last.text += '.';
        }
    }
    return parts;
}

function getPlainAnswer(q, picked) {
    const parts = collectParts(q, picked);
    return parts.reduce((acc, part, idx) => {
        if (idx === 0) return part.text;
        return /^[,.;!?]/.test(part.text) ? `${acc}${part.text}` : `${acc} ${part.text}`;
    }, '');
}

function buildAnswerHtml(q, picked) {
    const parts = collectParts(q, picked);
    return parts.reduce((acc, part, idx) => {
        const seg = `<span class="lcr-refl-seg-${part.color}">${escapeHtml(part.text)}</span>`;
        if (idx === 0) return seg;
        return /^[,.;!?]/.test(part.text) ? `${acc}${seg}` : `${acc} ${seg}`;
    }, '');
}

export function renderLechCzechRusReflectionPanel(container) {
    if (!container) return;
    injectReflectionStyles();
    container.innerHTML = '';

    const stored = loadState();
    let activeIdx = 0;
    const selections = REFLECTION_QUESTIONS.map((q, idx) => {
        const savedRow = stored.selections && Array.isArray(stored.selections[idx]) ? stored.selections[idx] : null;
        if (savedRow && savedRow.length === q.slots.length) {
            return savedRow.map((val, sIdx) => {
                const n = Number(val);
                return Number.isInteger(n) && n >= 0 && n < q.slots[sIdx].chips.length ? n : q.defaults[sIdx];
            });
        }
        return [...q.defaults];
    });
    const savedNotes = { ...stored.notes };
    let showSupportLang = stored.supportOn;

    function persist() {
        saveState({
            notes: savedNotes,
            selections,
            supportOn: showSupportLang
        });
    }

    const wrap = document.createElement('div');
    wrap.className = 'lcr-refl-wrap';
    wrap.dataset.supportMode = showSupportLang ? 'on' : 'pl-only';
    container.appendChild(wrap);

    function render() {
        const q = REFLECTION_QUESTIONS[activeIdx];
        const picked = selections[activeIdx];
        const noteKey = `q${q.num}`;
        const currentNote = savedNotes[noteKey] || '';

        wrap.dataset.supportMode = showSupportLang ? 'on' : 'pl-only';
        wrap.innerHTML = `
            <div class="lcr-refl-header">
                <div>
                    <h3 class="lcr-refl-title">Pytania do refleksji</h3>
                    <p class="lcr-refl-sub">Wybierz klocki w 4 polach, aby zbudować swoją odpowiedź po polsku — albo napisz własne zdania poniżej.</p>
                    <div class="lcr-refl-support">
                        <span class="lcr-refl-lang-tag">DA</span>
                        <span>Spørgsmål du kan tænke over. Klik på brikkerne i de 4 bokse — eller skriv dit eget svar på polsk på linjerne nedenfor.</span>
                    </div>
                </div>
                <button type="button" class="lcr-refl-support-btn ${showSupportLang ? 'active' : ''}" title="Skift dansk støttesprog til eller fra">
                    <span class="lcr-refl-lang-tag">DA</span>
                    <span>${showSupportLang ? 'Støtte: Til' : 'Kun polsk'}</span>
                </button>
            </div>

            <div class="lcr-refl-tabs" role="tablist" aria-label="Refleksionsspørgsmål">
                ${REFLECTION_QUESTIONS.map((item, idx) => `
                    <button type="button" role="tab" aria-selected="${idx === activeIdx}" class="lcr-refl-tab-btn ${idx === activeIdx ? 'active' : ''}" data-qidx="${idx}">
                        Spørgsmål ${item.num}
                    </button>
                `).join('')}
            </div>

            <div class="lcr-refl-qcard">
                <div class="lcr-refl-theme">${escapeHtml(q.theme)}</div>
                <p class="lcr-refl-q-pl">${escapeHtml(q.q)}</p>
                <div class="lcr-refl-support">
                    <span class="lcr-refl-lang-tag">DA</span>
                    <span>${escapeHtml(q.qDa)}</span>
                </div>

                <div class="lcr-refl-preview">
                    <div class="lcr-refl-preview-head">
                        <span class="lcr-refl-preview-label">Sammensat forslag (4 brikker)</span>
                        <button type="button" class="lcr-refl-copy-btn">Indsæt på linjerne ↓</button>
                    </div>
                    <div class="lcr-refl-preview-text">${buildAnswerHtml(q, picked)}</div>
                </div>

                <div class="lcr-refl-slots">
                    ${q.slots.map((slot, slotIdx) => `
                        <div class="lcr-refl-slot" data-color="${slot.color}">
                            <div class="lcr-refl-slot-title">
                                ${escapeHtml(slot.label)}
                                <span class="lcr-refl-slot-da">${escapeHtml(slot.labelDa)}</span>
                            </div>
                            <div class="lcr-refl-chips">
                                ${slot.chips.map((chip, chipIdx) => `
                                    <button type="button" class="lcr-refl-chip ${picked[slotIdx] === chipIdx ? 'is-selected' : ''}" data-slot="${slotIdx}" data-chip="${chipIdx}">
                                        <span>${escapeHtml(chip.pl)}</span>
                                        <span class="lcr-refl-chip-da">${escapeHtml(chip.da)}</span>
                                    </button>
                                `).join('')}
                            </div>
                        </div>
                    `).join('')}
                </div>

                <div class="lcr-refl-write-box">
                    <div class="lcr-refl-write-head">
                        <div>
                            <div class="lcr-refl-write-label">Twoje własne zdania — napisz swoją odpowiedź tutaj:</div>
                            <div class="lcr-refl-support" style="margin-top: 0.18rem;">
                                <span class="lcr-refl-lang-tag">DA</span>
                                <span>Dine egne linjer — skriv eller tilpas dit svar på polsk her (gemmes lokalt).</span>
                            </div>
                        </div>
                        <span class="lcr-refl-saved-hint">${currentNote.trim() ? 'Gemt lokalt' : ''}</span>
                    </div>
                    <textarea class="lcr-refl-textarea" rows="4" placeholder="Napisz swoje myśli po polsku …">${escapeHtml(currentNote)}</textarea>
                </div>

                <div class="lcr-refl-footer">
                    <button type="button" class="lcr-refl-nav-btn" data-nav="prev" ${activeIdx === 0 ? 'disabled' : ''}>← Forrige</button>
                    <span style="font-size: 0.8rem; color: #64748b;">Spørgsmål ${activeIdx + 1} af ${REFLECTION_QUESTIONS.length}</span>
                    <button type="button" class="lcr-refl-nav-btn is-next" data-nav="next" ${activeIdx === REFLECTION_QUESTIONS.length - 1 ? 'disabled' : ''}>Næste →</button>
                </div>
            </div>
        `;

        const supportBtn = wrap.querySelector('.lcr-refl-support-btn');
        if (supportBtn) {
            supportBtn.onclick = () => {
                showSupportLang = !showSupportLang;
                persist();
                render();
            };
        }

        wrap.querySelectorAll('.lcr-refl-tab-btn').forEach(btn => {
            btn.onclick = () => {
                activeIdx = Number(btn.dataset.qidx);
                render();
            };
        });

        wrap.querySelectorAll('.lcr-refl-chip').forEach(btn => {
            btn.onclick = () => {
                const sIdx = Number(btn.dataset.slot);
                const cIdx = Number(btn.dataset.chip);
                selections[activeIdx][sIdx] = cIdx;
                persist();
                render();
            };
        });

        const textarea = wrap.querySelector('.lcr-refl-textarea');
        const savedHint = wrap.querySelector('.lcr-refl-saved-hint');
        if (textarea) {
            textarea.oninput = () => {
                savedNotes[noteKey] = textarea.value;
                persist();
                if (savedHint) savedHint.textContent = textarea.value.trim() ? 'Gemt lokalt' : '';
            };
        }

        const copyBtn = wrap.querySelector('.lcr-refl-copy-btn');
        if (copyBtn && textarea) {
            copyBtn.onclick = () => {
                const built = getPlainAnswer(q, picked);
                textarea.value = textarea.value.trim()
                    ? `${textarea.value.trim()}\n${built}`
                    : built;
                savedNotes[noteKey] = textarea.value;
                persist();
                if (savedHint) savedHint.textContent = 'Gemt lokalt';
                textarea.focus();
            };
        }

        const prevBtn = wrap.querySelector('[data-nav="prev"]');
        const nextBtn = wrap.querySelector('[data-nav="next"]');
        if (prevBtn) prevBtn.onclick = () => { if (activeIdx > 0) { activeIdx--; render(); } };
        if (nextBtn) nextBtn.onclick = () => { if (activeIdx < REFLECTION_QUESTIONS.length - 1) { activeIdx++; render(); } };
    }

    render();
}
