/**
 * BazyliszekReflectionPanel.js
 * Afslutningsflade for Bazyliszek: "Pytania do refleksji" / "Spørgsmål du kan tænke over".
 * 4 refleksionsspørgsmål om livsvisdommen i Bazyliszek (polsk hovedtekst + dansk støtte),
 * stilladseret med 4 farvekodede polske brik-bokse + skrivefelt med localStorage-persistering.
 * Nordisk minimalistisk stil, 0 lyd, 0 Unicode-emojis.
 */

const STORAGE_KEY = 'bazyliszek_reflection_v1';

const REFLECTION_QUESTIONS = [
    {
        num: 1,
        theme: 'Del 1 · Frygt vs. handling',
        q: 'Mieszkańcy Warszawy bali się i zamykali drzwi, a Maciek długo myślał o rozwiązaniu. Jak ty reagujesz, kiedy widzisz trudny problem?',
        qDa: 'Indbyggerne i Warszawa var bange og lukkede dørene, mens Maciek tænkte længe over en løsning. Hvordan reagerer du, når du møder et svært problem?',
        slots: [
            {
                label: '1 · Twoja perspektywa',
                labelDa: 'Din vinkel',
                color: '1',
                chips: [
                    { pl: 'Kiedy widzę trudny problem,', da: 'Når jeg ser et svært problem,' },
                    { pl: 'Na początku czuję strach, ale potem', da: 'I starten føler jeg frygt, men bagefter' },
                    { pl: 'W trudnej sytuacji zazwyczaj', da: 'I en svær situation plejer jeg at' },
                    { pl: 'Podobnie jak Maciek, najpierw', da: 'Ligesom Maciek gør jeg først det, at jeg' },
                    { pl: 'Czasami się boję, ale mimo to', da: 'Nogle gange er jeg bange, men alligevel' }
                ]
            },
            {
                label: '2 · Co robisz',
                labelDa: 'Hvad du gør',
                color: '2',
                chips: [
                    { pl: 'zatrzymuję się i spokojnie myślę', da: 'stopper jeg op og tænker roligt' },
                    { pl: 'szukam prostego i mądrego rozwiązania', da: 'leder jeg efter en enkel og klog løsning' },
                    { pl: 'rozmawiam z kimś bliskim o pomocy', da: 'taler jeg med en nær person om hjælp' },
                    { pl: 'robię mały krok do przodu', da: 'tager jeg et lille skridt fremad' },
                    { pl: 'próbuję zrozumieć, czego naprawdę się boję', da: 'prøver jeg at forstå, hvad jeg egentlig er bange for' }
                ]
            },
            {
                label: '3 · Dlaczego / skutek',
                labelDa: 'Hvorfor / konsekvens',
                color: '3',
                chips: [
                    { pl: ', bo panika nigdy nie pomaga', da: ', for panik hjælper aldrig' },
                    { pl: ', ponieważ spokój daje dobre pomysły', da: ', fordi ro giver gode idéer' },
                    { pl: 'i wtedy problem staje się mniejszy', da: 'og så bliver problemet mindre' },
                    { pl: ', chociaż na początku jest to trudne', da: ', selvom det er svært i starten' },
                    { pl: ', żeby nie zamykać drzwi ze strachu', da: ', for ikke at lukke døren af frygt' }
                ]
            },
            {
                label: '4 · Zakończenie',
                labelDa: 'Afrunding',
                color: '4',
                chips: [
                    { pl: '- krok po kroku.', da: '- skridt for skridt.' },
                    { pl: ', zwłaszcza w nowym miejscu.', da: ', især et nyt sted.' },
                    { pl: 'i to naprawdę działa.', da: 'og det virker faktisk.' },
                    { pl: '- tak jak w tej legendzie.', da: '- ligesom i dette sagn.' },
                    { pl: '(bez dodatku)', da: '(ingen ekstra)' }
                ]
            }
        ],
        defaults: [0, 0, 1, 0]
    },
    {
        num: 2,
        theme: 'Del 2 · Kløgt frem for magt',
        q: 'Bazyliszek był silniejszy niż miecz, ale Maciek pokonał go zwykłym lustrem. Czy rozum i dobry pomysł są silniejsze niż siła?',
        qDa: 'Basilisken var stærkere end sværdet, men Maciek besejrede den med et almindeligt spejl. Er fornuft og en god idé stærkere end rå styrke?',
        slots: [
            {
                label: '1 · Twoje zdanie',
                labelDa: 'Din holdning',
                color: '1',
                chips: [
                    { pl: 'Moim zdaniem rozum jest silniejszy, bo', da: 'Efter min mening er fornuften stærkere, for' },
                    { pl: 'Zgadzam się z tą legendą, ponieważ', da: 'Jeg er enig i dette sagn, fordi' },
                    { pl: 'W życiu często widać, że', da: 'I livet ser man ofte, at' },
                    { pl: 'Myślę, że dobry pomysł wygrywa, gdy', da: 'Jeg tror, en god idé vinder, når' },
                    { pl: 'Dla mnie historia Maćka pokazuje, że', da: 'For mig viser Maćeks historie, at' }
                ]
            },
            {
                label: '2 · Argument',
                labelDa: 'Argument',
                color: '2',
                chips: [
                    { pl: 'sama siła nie rozwiązuje trudnych problemów', da: 'rå styrke alene løser ikke svære problemer' },
                    { pl: 'mądrość pomaga znaleźć bezpieczną drogę', da: 'visdom hjælper med at finde en sikker vej' },
                    { pl: 'zwykła rzecz może mieć wielką moc', da: 'en almindelig ting kan have stor kraft' },
                    { pl: 'spokojna głowa widzi więcej niż miecz', da: 'et roligt hoved ser mere end et sværd' },
                    { pl: 'kreatywny pomysł chroni ludzi przed walką', da: 'en kreativ idé beskytter mennesker mod kamp' }
                ]
            },
            {
                label: '3 · Niuans / kontrast',
                labelDa: 'Nuance / kontrast',
                color: '3',
                chips: [
                    { pl: ', ale czasem potrzeba też odwagi', da: ', men nogle gange kræver det også mod' },
                    { pl: ', chociaż siła bywa łatwiejsza na chwilę', da: ', selvom styrke kan virke nemmere et øjeblik' },
                    { pl: 'i dlatego warto najpierw pomyśleć', da: 'og derfor er det værd at tænke først' },
                    { pl: ', więc nie musimy zawsze walczyć', da: ', så vi behøver ikke altid at kæmpe' },
                    { pl: 'i właśnie to zmienia całą sytuację', da: 'og netop det ændrer hele situationen' }
                ]
            },
            {
                label: '4 · Zakończenie',
                labelDa: 'Afrunding',
                color: '4',
                chips: [
                    { pl: 'w codziennym życiu.', da: 'i hverdagen.' },
                    { pl: '- tak jak lustro Maćka.', da: '- ligesom Maćeks spejl.' },
                    { pl: 'i daje prawdziwy spokój.', da: 'og giver ægte ro.' },
                    { pl: ', nie tylko w legendach.', da: ', ikke kun i sagn.' },
                    { pl: '(bez dodatku)', da: '(ingen ekstra)' }
                ]
            }
        ],
        defaults: [0, 0, 0, 0]
    },
    {
        num: 3,
        theme: 'Del 2–3 · Fællesskab & mod',
        q: 'Maciek był mądry, ale mieszkańcy i szklarz pomogli mu z lustrem i pochodnią. Czy odwaga to coś, co robimy sami - czy razem z innymi?',
        qDa: 'Maciek var klog, men indbyggerne og glarmesteren hjalp ham med spejlet og faklen. Er mod noget, man klarer alene - eller sammen med andre?',
        slots: [
            {
                label: '1 · Twoje zdanie',
                labelDa: 'Din holdning',
                color: '1',
                chips: [
                    { pl: 'Uważam, że prawdziwa odwaga rośnie, kiedy', da: 'Jeg mener, at ægte mod vokser, når' },
                    { pl: 'Myślę, że potrzebujemy innych ludzi, bo', da: 'Jeg tror, vi har brug for andre mennesker, for' },
                    { pl: 'Nawet mądry bohater nie jest sam, ponieważ', da: 'Selv en klog helt er ikke alene, fordi' },
                    { pl: 'W tej legendzie podoba mi się, że', da: 'I dette sagn kan jeg godt lide, at' },
                    { pl: 'W moim życiu często widzę, że', da: 'I mit liv ser jeg ofte, at' }
                ]
            },
            {
                label: '2 · Rola wspólnoty',
                labelDa: 'Fællesskabets rolle',
                color: '2',
                chips: [
                    { pl: 'wsparcie innych daje nam siłę do działania', da: 'støtte fra andre giver os styrke til at handle' },
                    { pl: 'każdy człowiek ma inne umiejętności', da: 'hvert menneske har forskellige evner' },
                    { pl: 'ludzie sobie pomagają w trudnej chwili', da: 'mennesker hjælper hinanden i en svær stund' },
                    { pl: 'pomoc przyjaciół zmienia dobry pomysł w sukces', da: 'venners hjælp gør en god idé til succes' },
                    { pl: 'współpraca buduje zaufanie w grupie', da: 'samarbejde bygger tillid i gruppen' }
                ]
            },
            {
                label: '3 · Niuans',
                labelDa: 'Nuance',
                color: '3',
                chips: [
                    { pl: ', ale pierwszy krok musimy zrobić sami', da: ', men det første skridt må vi tage selv' },
                    { pl: ', chociaż decyzja często należy do jednej osoby', da: ', selvom beslutningen ofte tilhører én person' },
                    { pl: 'i dzięki temu nikt nie zostaje sam', da: 'og takket være det står ingen alene' },
                    { pl: ', więc wspólnota jest tak samo ważna jak plan', da: ', så fællesskabet er lige så vigtigt som planen' },
                    { pl: 'i to uczy nas zaufania do innych', da: 'og det lærer os tillid til andre' }
                ]
            },
            {
                label: '4 · Zakończenie',
                labelDa: 'Afrunding',
                color: '4',
                chips: [
                    { pl: '- tak jak Maciek i szklarz.', da: '- ligesom Maciek og glarmesteren.' },
                    { pl: 'w pracy, w szkole i w rodzinie.', da: 'på arbejde, i skolen og i familien.' },
                    { pl: ', nawet w małych sprawach.', da: ', selv i små ting.' },
                    { pl: 'i daje dużo nadziei.', da: 'og giver meget håb.' },
                    { pl: '(bez dodatku)', da: '(ingen ekstra)' }
                ]
            }
        ],
        defaults: [0, 0, 0, 0]
    },
    {
        num: 4,
        theme: 'Del 3 · Livsvisdommen & spejlet',
        q: 'W legendzie wielkie lustro stało się symbolem mądrości i spokoju. Czego uczy nas ta historia o strachu w codziennym życiu?',
        qDa: 'I eventyret blev det store spejl et symbol på visdom og ro. Hvad lærer denne historie os om frygt i hverdagen?',
        slots: [
            {
                label: '1 · Główna myśl',
                labelDa: 'Hovedtanke',
                color: '1',
                chips: [
                    { pl: 'Ta legenda uczy mnie, że', da: 'Dette sagn lærer mig, at' },
                    { pl: 'Dla mnie symbol lustra oznacza, że', da: 'For mig betyder spejlets symbol, at' },
                    { pl: 'Kiedy myślę o strachu na co dzień, widzę, że', da: 'Når jeg tænker på frygt i hverdagen, ser jeg, at' },
                    { pl: 'Najważniejsza lekcja z tej historii jest taka, że', da: 'Den vigtigste lektie i denne historie er, at' },
                    { pl: 'W codziennym życiu warto pamiętać, że', da: 'I hverdagen er det værd at huske, at' }
                ]
            },
            {
                label: '2 · Czego uczy',
                labelDa: 'Hvad den lærer os',
                color: '2',
                chips: [
                    { pl: 'strach często wygląda na większy, niż jest naprawdę', da: 'frygt ser ofte større ud, end den virkelig er' },
                    { pl: 'nie wolno nam uciekać od każdego problemu', da: 'vi må ikke flygte fra ethvert problem' },
                    { pl: 'spokojne spojrzenie pomaga zobaczyć prawdę', da: 'et roligt blik hjælper med at se sandheden' },
                    { pl: 'mądrość i cierpliwość mogą pokonać lęk', da: 'visdom og tålmodighed kan overvinde angst' },
                    { pl: 'czasem trzeba spojrzeć strachowi prosto w oczy', da: 'nogle gange må man se frygten lige i øjnene' }
                ]
            },
            {
                label: '3 · Co zabierasz',
                labelDa: 'Hvad du tager med',
                color: '3',
                chips: [
                    { pl: 'i wtedy łatwiej odzyskać spokój', da: 'og så er det lettere at genfinde roen' },
                    { pl: ', chociaż każdy człowiek czasem się boi', da: ', selvom ethvert menneske nogle gange er bange' },
                    { pl: ', bo odwaga zaczyna się od małej myśli', da: ', for mod begynder med en lille tanke' },
                    { pl: 'i dzięki temu czujemy się silniejsi', da: 'og takket være det føler vi os stærkere' },
                    { pl: ', więc nie warto zamykać się przed światem', da: ', så det kan ikke betale sig at lukke sig inde fra verden' }
                ]
            },
            {
                label: '4 · Zakończenie',
                labelDa: 'Afrunding',
                color: '4',
                chips: [
                    { pl: 'każdego dnia.', da: 'hver dag.' },
                    { pl: ', szczególnie gdy coś jest nowe.', da: ', især når noget er nyt.' },
                    { pl: 'i to jest mądre przesłanie.', da: 'og det er et klogt budskab.' },
                    { pl: '- dokładnie jak w tej historii.', da: '- præcis som i denne historie.' },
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
    if (document.getElementById('bz-reflection-styles')) return;
    const style = document.createElement('style');
    style.id = 'bz-reflection-styles';
    style.textContent = `
        .bz-refl-wrap {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 14px;
            padding: 1.35rem 1.4rem;
            color: #e2e8f0;
        }
        .bz-refl-header {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.75rem;
            padding-bottom: 0.9rem;
            margin-bottom: 1rem;
            border-bottom: 1px solid rgba(203, 213, 225, 0.12);
        }
        .bz-refl-title {
            margin: 0 0 0.25rem;
            font-size: 1.12rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .bz-refl-sub {
            margin: 0;
            font-size: 0.85rem;
            color: #94a3b8;
            line-height: 1.45;
        }
        .bz-refl-support {
            display: flex;
            align-items: baseline;
            gap: 0.4rem;
            margin-top: 0.3rem;
            font-size: 0.78rem;
            line-height: 1.4;
            color: #94a3b8;
            font-weight: 400;
        }
        .bz-refl-lang-tag {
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
        .bz-refl-support-btn {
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
        .bz-refl-support-btn:hover {
            border-color: rgba(126, 196, 206, 0.55);
            color: #ffffff;
        }
        .bz-refl-support-btn.active {
            background: rgba(43, 110, 120, 0.32);
            border-color: #4c9ba6;
            color: #f8fafc;
        }
        .bz-refl-chip-da {
            display: block;
            margin-top: 0.18rem;
            font-size: 0.72rem;
            line-height: 1.32;
            color: #94a3b8;
            font-weight: 400;
        }
        .bz-refl-slot-da {
            display: inline-block;
            margin-left: 0.4rem;
            font-size: 0.68rem;
            font-weight: 500;
            text-transform: none;
            letter-spacing: 0;
            color: #94a3b8;
        }
        .bz-refl-wrap[data-support-mode="pl-only"] .bz-refl-support,
        .bz-refl-wrap[data-support-mode="pl-only"] .bz-refl-chip-da,
        .bz-refl-wrap[data-support-mode="pl-only"] .bz-refl-slot-da {
            display: none !important;
        }
        .bz-refl-tabs {
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
            margin-bottom: 1rem;
        }
        .bz-refl-tab-btn {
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
        .bz-refl-tab-btn:hover {
            border-color: rgba(126, 196, 206, 0.45);
            color: #e2e8f0;
        }
        .bz-refl-tab-btn.active {
            background: #2b6e78;
            border-color: #4c9ba6;
            color: #ffffff;
        }
        .bz-refl-qcard {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.12);
            border-radius: 12px;
            padding: 1.15rem 1.2rem;
        }
        .bz-refl-theme {
            font-size: 0.72rem;
            font-weight: 700;
            letter-spacing: 0.06em;
            text-transform: uppercase;
            color: #7ec4ce;
            margin-bottom: 0.4rem;
        }
        .bz-refl-q-pl {
            font-size: 1.02rem;
            font-weight: 700;
            color: #f8fafc;
            line-height: 1.5;
            margin: 0;
        }
        .bz-refl-preview {
            margin: 1rem 0 1.05rem;
            background: #151a21;
            border: 1px solid rgba(76, 155, 166, 0.35);
            border-left: 3px solid #4c9ba6;
            border-radius: 10px;
            padding: 0.9rem 1.05rem;
        }
        .bz-refl-preview-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin-bottom: 0.35rem;
        }
        .bz-refl-preview-label {
            font-size: 0.7rem;
            font-weight: 700;
            letter-spacing: 0.06em;
            text-transform: uppercase;
            color: #7ec4ce;
        }
        .bz-refl-copy-btn {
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
        .bz-refl-copy-btn:hover {
            border-color: #4c9ba6;
            color: #ffffff;
        }
        .bz-refl-preview-text {
            font-size: 0.98rem;
            line-height: 1.65;
            color: #f1f5f9;
        }
        .bz-refl-seg-1 { color: #93c5fd; }
        .bz-refl-seg-2 { color: #fdba74; }
        .bz-refl-seg-3 { color: #5eead4; }
        .bz-refl-seg-4 { color: #d8b4fe; }

        .bz-refl-slots {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 0.8rem;
        }
        @media (max-width: 720px) {
            .bz-refl-slots {
                grid-template-columns: 1fr;
            }
        }
        .bz-refl-slot {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.12);
            border-radius: 10px;
            padding: 0.75rem 0.8rem;
        }
        .bz-refl-slot[data-color="1"] { border-top: 2px solid #60a5fa; }
        .bz-refl-slot[data-color="2"] { border-top: 2px solid #fb923c; }
        .bz-refl-slot[data-color="3"] { border-top: 2px solid #2dd4bf; }
        .bz-refl-slot[data-color="4"] { border-top: 2px solid #c084fc; }

        .bz-refl-slot-title {
            font-size: 0.74rem;
            font-weight: 700;
            letter-spacing: 0.04em;
            text-transform: uppercase;
            color: #94a3b8;
            margin-bottom: 0.55rem;
        }
        .bz-refl-slot[data-color="1"] .bz-refl-slot-title { color: #93c5fd; }
        .bz-refl-slot[data-color="2"] .bz-refl-slot-title { color: #fdba74; }
        .bz-refl-slot[data-color="3"] .bz-refl-slot-title { color: #5eead4; }
        .bz-refl-slot[data-color="4"] .bz-refl-slot-title { color: #d8b4fe; }

        .bz-refl-chips {
            display: flex;
            flex-direction: column;
            gap: 0.38rem;
        }
        .bz-refl-chip {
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
        .bz-refl-chip:hover {
            border-color: rgba(203, 213, 225, 0.38);
            color: #ffffff;
        }
        .bz-refl-slot[data-color="1"] .bz-refl-chip.is-selected {
            background: rgba(96, 165, 250, 0.16);
            border-color: #60a5fa;
            color: #eff6ff;
            font-weight: 600;
        }
        .bz-refl-slot[data-color="2"] .bz-refl-chip.is-selected {
            background: rgba(251, 146, 60, 0.16);
            border-color: #fb923c;
            color: #fff7ed;
            font-weight: 600;
        }
        .bz-refl-slot[data-color="3"] .bz-refl-chip.is-selected {
            background: rgba(45, 212, 191, 0.16);
            border-color: #2dd4bf;
            color: #f0fdfa;
            font-weight: 600;
        }
        .bz-refl-slot[data-color="4"] .bz-refl-chip.is-selected {
            background: rgba(192, 132, 252, 0.16);
            border-color: #c084fc;
            color: #faf5ff;
            font-weight: 600;
        }

        .bz-refl-write-box {
            margin-top: 1.1rem;
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 10px;
            padding: 0.9rem 1rem;
        }
        .bz-refl-write-head {
            display: flex;
            align-items: baseline;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.4rem;
            margin-bottom: 0.55rem;
        }
        .bz-refl-write-label {
            font-size: 0.84rem;
            font-weight: 700;
            color: #f1f5f9;
        }
        .bz-refl-saved-hint {
            font-size: 0.72rem;
            color: #64748b;
        }
        .bz-refl-textarea {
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
        .bz-refl-textarea:focus {
            border-color: #4c9ba6;
        }
        .bz-refl-textarea::placeholder {
            color: #64748b;
        }

        .bz-refl-footer {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.6rem;
            margin-top: 1rem;
            padding-top: 0.85rem;
            border-top: 1px solid rgba(203, 213, 225, 0.1);
        }
        .bz-refl-nav-btn {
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
        .bz-refl-nav-btn:hover:not(:disabled) {
            border-color: #4c9ba6;
            color: #ffffff;
        }
        .bz-refl-nav-btn:disabled {
            opacity: 0.4;
            cursor: default;
        }
        .bz-refl-nav-btn.is-next {
            background: #2b6e78;
            border-color: #4c9ba6;
            color: #ffffff;
        }
        .bz-refl-nav-btn.is-next:hover:not(:disabled) {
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
        const seg = `<span class="bz-refl-seg-${part.color}">${escapeHtml(part.text)}</span>`;
        if (idx === 0) return seg;
        return /^[,.;!?]/.test(part.text) ? `${acc}${seg}` : `${acc} ${seg}`;
    }, '');
}

export function renderBazyliszekReflectionPanel(container) {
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
    wrap.className = 'bz-refl-wrap';
    wrap.dataset.supportMode = showSupportLang ? 'on' : 'pl-only';
    container.appendChild(wrap);

    function render() {
        const q = REFLECTION_QUESTIONS[activeIdx];
        const picked = selections[activeIdx];
        const noteKey = `q${q.num}`;
        const currentNote = savedNotes[noteKey] || '';

        wrap.dataset.supportMode = showSupportLang ? 'on' : 'pl-only';
        wrap.innerHTML = `
            <div class="bz-refl-header">
                <div>
                    <h3 class="bz-refl-title">Pytania do refleksji</h3>
                    <p class="bz-refl-sub">Wybierz klocki w 4 polach, aby zbudować swoją odpowiedź po polsku - albo napisz własne zdania poniżej.</p>
                    <div class="bz-refl-support">
                        <span class="bz-refl-lang-tag">DA</span>
                        <span>Spørgsmål du kan tænke over. Klik på brikkerne i de 4 bokse - eller skriv dit eget svar på polsk på linjerne nedenfor.</span>
                    </div>
                </div>
                <button type="button" class="bz-refl-support-btn ${showSupportLang ? 'active' : ''}" title="Skift dansk støttesprog til eller fra">
                    <span class="bz-refl-lang-tag">DA</span>
                    <span>${showSupportLang ? 'Støtte: Til' : 'Kun polsk'}</span>
                </button>
            </div>

            <div class="bz-refl-tabs" role="tablist" aria-label="Refleksionsspørgsmål">
                ${REFLECTION_QUESTIONS.map((item, idx) => `
                    <button type="button" role="tab" aria-selected="${idx === activeIdx}" class="bz-refl-tab-btn ${idx === activeIdx ? 'active' : ''}" data-qidx="${idx}">
                        Spørgsmål ${item.num}
                    </button>
                `).join('')}
            </div>

            <div class="bz-refl-qcard">
                <div class="bz-refl-theme">${escapeHtml(q.theme)}</div>
                <p class="bz-refl-q-pl">${escapeHtml(q.q)}</p>
                <div class="bz-refl-support">
                    <span class="bz-refl-lang-tag">DA</span>
                    <span>${escapeHtml(q.qDa)}</span>
                </div>

                <div class="bz-refl-preview">
                    <div class="bz-refl-preview-head">
                        <span class="bz-refl-preview-label">Sammensat forslag (4 brikker)</span>
                        <button type="button" class="bz-refl-copy-btn">Indsæt på linjerne ↓</button>
                    </div>
                    <div class="bz-refl-preview-text">${buildAnswerHtml(q, picked)}</div>
                </div>

                <div class="bz-refl-slots">
                    ${q.slots.map((slot, slotIdx) => `
                        <div class="bz-refl-slot" data-color="${slot.color}">
                            <div class="bz-refl-slot-title">
                                ${escapeHtml(slot.label)}
                                <span class="bz-refl-slot-da">${escapeHtml(slot.labelDa)}</span>
                            </div>
                            <div class="bz-refl-chips">
                                ${slot.chips.map((chip, chipIdx) => `
                                    <button type="button" class="bz-refl-chip ${picked[slotIdx] === chipIdx ? 'is-selected' : ''}" data-slot="${slotIdx}" data-chip="${chipIdx}">
                                        <span>${escapeHtml(chip.pl)}</span>
                                        <span class="bz-refl-chip-da">${escapeHtml(chip.da)}</span>
                                    </button>
                                `).join('')}
                            </div>
                        </div>
                    `).join('')}
                </div>

                <div class="bz-refl-write-box">
                    <div class="bz-refl-write-head">
                        <div>
                            <div class="bz-refl-write-label">Twoje własne zdania - napisz swoją odpowiedź tutaj:</div>
                            <div class="bz-refl-support" style="margin-top: 0.18rem;">
                                <span class="bz-refl-lang-tag">DA</span>
                                <span>Dine egne linjer - skriv eller tilpas dit svar på polsk her (gemmes lokalt).</span>
                            </div>
                        </div>
                        <span class="bz-refl-saved-hint">${currentNote.trim() ? 'Gemt lokalt' : ''}</span>
                    </div>
                    <textarea class="bz-refl-textarea" rows="4" placeholder="Napisz swoje myśli po polsku …">${escapeHtml(currentNote)}</textarea>
                </div>

                <div class="bz-refl-footer">
                    <button type="button" class="bz-refl-nav-btn" data-nav="prev" ${activeIdx === 0 ? 'disabled' : ''}>← Forrige</button>
                    <span style="font-size: 0.8rem; color: #64748b;">Spørgsmål ${activeIdx + 1} af ${REFLECTION_QUESTIONS.length}</span>
                    <button type="button" class="bz-refl-nav-btn is-next" data-nav="next" ${activeIdx === REFLECTION_QUESTIONS.length - 1 ? 'disabled' : ''}>Næste →</button>
                </div>
            </div>
        `;

        const supportBtn = wrap.querySelector('.bz-refl-support-btn');
        if (supportBtn) {
            supportBtn.onclick = () => {
                showSupportLang = !showSupportLang;
                persist();
                render();
            };
        }

        wrap.querySelectorAll('.bz-refl-tab-btn').forEach(btn => {
            btn.onclick = () => {
                activeIdx = Number(btn.dataset.qidx);
                render();
            };
        });

        wrap.querySelectorAll('.bz-refl-chip').forEach(btn => {
            btn.onclick = () => {
                const sIdx = Number(btn.dataset.slot);
                const cIdx = Number(btn.dataset.chip);
                selections[activeIdx][sIdx] = cIdx;
                persist();
                render();
            };
        });

        const textarea = wrap.querySelector('.bz-refl-textarea');
        const savedHint = wrap.querySelector('.bz-refl-saved-hint');
        if (textarea) {
            textarea.oninput = () => {
                savedNotes[noteKey] = textarea.value;
                persist();
                if (savedHint) savedHint.textContent = textarea.value.trim() ? 'Gemt lokalt' : '';
            };
        }

        const copyBtn = wrap.querySelector('.bz-refl-copy-btn');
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
