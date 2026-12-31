/**
 * ArgumentationWorkshop.js
 *
 * Underfane 3 i "Skrivehjælp → Skriveteknik": "3. Argumentation"
 * - Grafisk stil: @andersen kølig nordisk skifer (#101419 / #151a21 / #1a212b), petrol (#2b6e78), rav (#d9a54c), koralrød (#d96b6b), 0 emojis
 * - Stilladserende optakt (Kapitel 1–5):
 *   01. Læserens hjerne & troværdighed (3 spørgsmål + Med/uden kendt krog)
 *   02. Kræfter i sproget (Interaktivt SVG-kraftdiagram: Medvind, Muren, Gennembrud + Øvelse 1)
 *   03. Undgå «og»-fælden (Kolon & kraft-ord + Øvelse 2)
 *   04. Retning & ordstilling (Spejlvender: for vs. så · fordi vs. da/eftersom · ikke-placering + Øvelse 3)
 *   05. Små samtaleord (altså, ellers, da, nu, godt + Øvelse 4)
 */

const STORAGE_KEY = 'sh_argumentation_v1';

const ICON_ARROW_RIGHT = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`;
const ICON_REFRESH = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>`;

const HOOK_DEMO_DATA = {
    good: {
        label: 'Med kendt krog — stafetten bliver grebet',
        html: `
            <p class="arg-prose">
                Jeg tager <span class="arg-hl-new">bussen</span> på arbejde hver morgen.
                <span class="arg-hl-known">Bussen</span> kører lige uden for min dør, <span class="arg-hl-bridge">så</span> jeg sparer meget tid.
                <span class="arg-hl-known">Den ekstra tid</span> bruger jeg på at drikke en rolig kop kaffe.
            </p>
            <p class="arg-hint">Slutningen af sætning 1 (<em>bussen</em>) bliver starten på sætning 2. Slutningen af sætning 2 (<em>meget tid</em>) bliver starten på sætning 3.</p>
        `
    },
    bad: {
        label: 'Uden krog — sætningerne hopper',
        html: `
            <p class="arg-prose">
                Jeg arbejder på et kontor. En bil er dyr i benzin. En kop kaffe smager godt om morgenen. Bussen stopper klokken otte.
            </p>
            <p class="arg-hint">Her mangler den kendte krog. Hver sætning starter med noget helt nyt, og læseren må selv gætte sammenhængen.</p>
        `
    }
};

const FORCE_DEMO_DATA = {
    tailwind: {
        label: '1. Medvind (så / fordi)',
        title: 'Medvind & dominospil: «Jeg fik fri tidligt, så jeg købte ind.»',
        desc: 'Én begivenhed skubber næste begivenhed fremad — præcis som når den første dominobrik vælter den næste. Bindeord som <strong>så</strong> og <strong>fordi</strong> viser den direkte kraft.',
        svg: `
            <rect x="16" y="16" width="728" height="178" rx="14" fill="#101419" stroke="rgba(203,213,225,0.16)" stroke-width="1.5"/>
            <rect x="52" y="60" width="215" height="86" rx="12" fill="rgba(43,110,120,0.22)" stroke="#4c9ba6" stroke-width="1.8"/>
            <text x="159" y="98" text-anchor="middle" fill="#f8fafc" font-size="15" font-weight="700">Jeg fik fri tidligt</text>
            <text x="159" y="122" text-anchor="middle" fill="#7ec4ce" font-size="12">(Kraften / Grunden)</text>

            <line x1="282" y1="103" x2="438" y2="103" stroke="#4c9ba6" stroke-width="4.5" stroke-linecap="round"/>
            <polygon points="438,92 464,103 438,114" fill="#4c9ba6"/>
            <rect x="336" y="62" width="66" height="28" rx="14" fill="#e2e8f0"/>
            <text x="369" y="81" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="700">så</text>

            <rect x="478" y="60" width="228" height="86" rx="12" fill="rgba(217,165,76,0.16)" stroke="#d9a54c" stroke-width="1.8"/>
            <text x="592" y="98" text-anchor="middle" fill="#f8fafc" font-size="15" font-weight="700">jeg købte ind</text>
            <text x="592" y="122" text-anchor="middle" fill="#fef3c7" font-size="12">(Resultatet)</text>
        `
    },
    wall: {
        label: '2. Muren (men)',
        title: 'Muren stopper dig: «Jeg ville cykle, men mit dæk var fladt.»',
        desc: 'Du har en kraft og en plan fremad, men møder en modkraft. Ordet <strong>men</strong> sætter en tydelig mur op foran planen.',
        svg: `
            <rect x="16" y="16" width="728" height="178" rx="14" fill="#101419" stroke="rgba(203,213,225,0.16)" stroke-width="1.5"/>
            <rect x="52" y="60" width="205" height="86" rx="12" fill="rgba(43,110,120,0.22)" stroke="#4c9ba6" stroke-width="1.8"/>
            <text x="154" y="98" text-anchor="middle" fill="#f8fafc" font-size="15" font-weight="700">Jeg ville cykle</text>
            <text x="154" y="122" text-anchor="middle" fill="#7ec4ce" font-size="12">(Planen fremad)</text>

            <line x1="270" y1="103" x2="364" y2="103" stroke="#4c9ba6" stroke-width="4.5" stroke-linecap="round"/>
            <polygon points="364,93 386,103 364,113" fill="#4c9ba6"/>

            <rect x="394" y="42" width="26" height="126" rx="5" fill="#d96b6b"/>
            <rect x="371" y="12" width="72" height="26" rx="13" fill="#e2e8f0"/>
            <text x="407" y="30" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="700">men</text>

            <rect x="444" y="60" width="262" height="86" rx="12" fill="rgba(217,107,107,0.14)" stroke="#d96b6b" stroke-width="1.8"/>
            <text x="575" y="98" text-anchor="middle" fill="#f8fafc" font-size="15" font-weight="700">mit dæk var fladt</text>
            <text x="575" y="122" text-anchor="middle" fill="#fecaca" font-size="12">(Muren stopper turen)</text>
        `
    },
    breakthrough: {
        label: '3. Gennembrud (selvom … alligevel)',
        title: 'Gennembruddet: «Selvom det blæser meget, går jeg alligevel en tur.»',
        desc: '<strong>Selvom</strong> viser muren (vinden). Men din egen vilje er stærkere! Ordet <strong>alligevel</strong> viser gennembruddet, hvor du kommer hen over muren.',
        svg: `
            <rect x="16" y="16" width="728" height="178" rx="14" fill="#101419" stroke="rgba(203,213,225,0.16)" stroke-width="1.5"/>
            <rect x="52" y="60" width="215" height="86" rx="12" fill="rgba(217,107,107,0.14)" stroke="#d96b6b" stroke-width="1.8"/>
            <text x="159" y="98" text-anchor="middle" fill="#f8fafc" font-size="15" font-weight="700">Selvom det blæser</text>
            <text x="159" y="122" text-anchor="middle" fill="#fecaca" font-size="12">(Muren er der)</text>

            <rect x="330" y="54" width="20" height="106" rx="5" fill="#d96b6b" opacity="0.45"/>
            <path d="M 282 104 Q 340 40 436 104" fill="none" stroke="#5eead4" stroke-width="4.5" stroke-linecap="round"/>
            <polygon points="432,92 456,108 426,114" fill="#5eead4"/>
            <rect x="308" y="30" width="98" height="28" rx="14" fill="#e2e8f0"/>
            <text x="357" y="49" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="700">alligevel</text>

            <rect x="468" y="60" width="238" height="86" rx="12" fill="rgba(43,110,120,0.24)" stroke="#4c9ba6" stroke-width="1.8"/>
            <text x="587" y="98" text-anchor="middle" fill="#f8fafc" font-size="15" font-weight="700">går jeg en tur</text>
            <text x="587" y="122" text-anchor="middle" fill="#7ec4ce" font-size="12">(Gennembruddet!)</text>
        `
    }
};

const MIRROR_DEMO_DATA = {
    for: {
        leftBadge: '1. Konklusion først',
        leftText: 'De er hjemme,',
        bridge: 'for',
        rightBadge: '2. Grunden bagefter',
        rightText: 'lyset er tændt i stuen.',
        note: 'Med <strong>for</strong> siger du først din konklusion og kigger bagefter bagud på beviset. («For» kan aldrig stå helt først i sætningen.)'
    },
    saa: {
        leftBadge: '1. Grunden først',
        leftText: 'Lyset er tændt i stuen,',
        bridge: 'så',
        rightBadge: '2. Konklusion bagefter',
        rightText: 'de er hjemme.',
        note: 'Med <strong>så</strong> starter du med det, du ser (grunden), og peger frem mod din konklusion.'
    }
};

const EX1_TASKS = [
    { id: 'ex1_0', prompt: '___ det regner meget, cykler jeg alligevel på arbejde.', choices: ['Selvom (muren)', 'Fordi (grunden)', 'Så (resultatet)'], correct: 0, explainOk: 'Rigtigt! «Selvom» viser muren (regnen), som du bryder igennem med «alligevel».', explainBad: 'Regn er en forhindring (en mur), og «alligevel» viser et gennembrud — derfor «Selvom».' },
    { id: 'ex1_1', prompt: 'Peter glemte sin nøgle derhjemme, ___ han kunne ikke komme ind.', choices: ['så (medvind / resultat)', 'selvom (mur)', 'for (kigger bagud)'], correct: 0, explainOk: 'Præcis! Den glemte nøgle skubber til resultatet som et dominospil — derfor «så».', explainBad: 'Først glemte han nøglen, og resultatet er, at han ikke kan komme ind. Det peger fremad med «så».' },
    { id: 'ex1_2', prompt: 'Jeg vil gerne lave kaffe, ___ vi har ikke mere mælk.', choices: ['men (mur / stop)', 'fordi (grund)', 'så (resultat)'], correct: 0, explainOk: 'Helt rigtigt! Manglende mælk stopper planen — det er muren med «men».', explainBad: 'Planen (kaffe) møder et stop (ingen mælk). Det kræver «men».' },
    { id: 'ex1_3', prompt: 'Mette var meget træt efter arbejde. Hun gik ___ med til festen.', choices: ['alligevel (gennembrud)', 'fordi (grund)', 'så (resultat)'], correct: 0, explainOk: 'Flot! Selvom hun var træt (muren), brød hun igennem og tog af sted «alligevel».', explainBad: 'Træthed burde stoppe hende, men hun går med på trods af det. Det er gennembruddet «alligevel».' },
    { id: 'ex1_4', prompt: 'Jeg tager min varme jakke på, ___ det er koldt udenfor.', choices: ['fordi (grunden)', 'selvom (muren)', 'alligevel (gennembrud)'], correct: 0, explainOk: 'Ja! Kulden er grunden til jakken — ren medvind med «fordi».', explainBad: 'Kulde og varm jakke arbejder sammen (ikke imod hinanden) — brug «fordi».' }
];

const EX3_TASKS = [
    { id: 'ex3_0', prompt: 'Bussen kom ikke, ___ jeg måtte gå hele vejen til stationen.', choices: ['så', 'for', 'fordi'], correct: 0, explainOk: 'Rigtigt! Først grunden (ingen bus), så resultatet (gå til stationen) = «så».', explainBad: '«Jeg måtte gå» er resultatet til sidst — derfor «så».' },
    { id: 'ex3_1', prompt: 'Jeg tager en paraply med, ___ det ser ud til regn.', choices: ['for', 'så', 'da'], correct: 0, explainOk: 'Flot! Først handlingen/konklusionen, og bagefter grunden med «for».', explainBad: 'Her kommer grunden til sidst efter et komma — «for» peger bagud på beviset.' },
    { id: 'ex3_2', prompt: 'Læreren spørger: «Hvorfor kom du for sent?» — «___ mit vækkeur ikke ringede.»', choices: ['Fordi', 'Da', 'For'], correct: 0, explainOk: 'Helt rigtigt! Et direkte svar på «Hvorfor?» skal altid bruge «Fordi».', explainBad: 'På et «Hvorfor?»-spørgsmål kan man ikke svare med «Da» eller «For» — brug «Fordi».' },
    { id: 'ex3_3', prompt: '___ klokken allerede er ti, må vi hellere sige godnat nu.', choices: ['Da', 'For', 'Så'], correct: 0, explainOk: 'Ja! «Da» står roligt forrest med baggrunden. («For» og «Så» må aldrig stå først).', explainBad: '«For» og «Så» kan aldrig stå helt forrest som bindeord for en grund. Brug «Da».' },
    { id: 'ex3_4', context: 'Ordstilling (Hvem: jeg · Handling: kan):', prompt: 'Jeg bliver hjemme i dag, for jeg ___ på arbejde.', choices: ['kan ikke tage', 'ikke kan tage'], correct: 0, explainOk: 'Perfekt! Efter «for» står ordene normalt: subjekt (jeg) → verbum (kan) → ikke.', explainBad: 'Ved «for» og «så» står verbet (kan) før «ikke».' },
    { id: 'ex3_5', context: 'Ordstilling (Hvem: jeg · Handling: kan):', prompt: 'Jeg bliver hjemme i dag, fordi jeg ___ på arbejde.', choices: ['kan ikke tage', 'ikke kan tage'], correct: 1, explainOk: 'Super! Efter «fordi» hopper «ikke» ind mellem subjekt (jeg) og verbum (kan): «fordi jeg ikke kan».', explainBad: 'Efter «fordi», «da» og «selvom» står «ikke» før verbet: «ikke kan tage».' }
];

const EX4_TASKS = [
    { id: 'ex4_0', context: 'Far vækker sin søn, der stadig vil sove videre:', prompt: '«Skynd dig! Klokken er ___ næsten otte, du kommer for sent!»', choices: ['altså', 'ellers', 'godt'], correct: 0, explainOk: 'Rigtigt! «Altså» giver et venligt skub for at få den anden til at ændre sin plan.', explainBad: 'Her vil faren skubbe til sønnens plan om at sove videre — brug «altså».' },
    { id: 'ex4_1', context: 'Ven på café: «Nej tak, jeg vil ikke have suppe.»', prompt: 'Du svarer: «Den smager ___ rigtig godt — der er frisk brød til!»', choices: ['ellers', 'altså', 'godt'], correct: 0, explainOk: 'Præcis! «Ellers» svarer på et nej med et lokkende modargument.', explainBad: 'Når den anden har sagt nej, og du giver et modargument, bruger man «ellers».' },
    { id: 'ex4_2', context: 'Nabo: «Du tror vist ikke, at jeg forstår dit problem.»', prompt: 'Du svarer: «Jo, jeg forstår ___, at du havde meget travlt i går.»', choices: ['godt', 'ellers', 'da'], correct: 0, explainOk: 'Helt rigtigt! «Godt» fjerner den andens tvivl («Jeg forstår dig skam!»).', explainBad: 'Når du fjerner tvivl om, hvad du forstår eller kan, bruger du «godt».' },
    { id: 'ex4_3', context: 'Kollega: «Læser du aldrig danske nyheder?»', prompt: 'Du svarer: «Jo, jeg læser ___ nyheder på nettet hver morgen.»', choices: ['da', 'ellers', 'altså'], correct: 0, explainOk: 'Flot! «Da» svarer bestemt tilbage på en forkert tanke.', explainBad: 'Her siger du bestemt imod en påstand om dig selv — brug «da».' },
    { id: 'ex4_4', context: 'Ven: «Alle unge kigger kun ned i deres telefon hele dagen.»', prompt: 'Du svarer blødt: «Der er ___ også mange unge, der elsker at læse bøger.»', choices: ['nu', 'ellers', 'godt'], correct: 0, explainOk: 'Super! «Nu» er en blid, høflig måde at give et lille modsynspunkt på.', explainBad: 'Til en blød indvending mod en stor påstand passer «nu» rigtig godt.' }
];

const ALL_TASK_GROUPS = [
    { key: 'ex1', tasks: EX1_TASKS },
    { key: 'ex3', tasks: EX3_TASKS },
    { key: 'ex4', tasks: EX4_TASKS }
];

function loadState() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) return JSON.parse(raw);
    } catch { /* ignore */ }
    return {};
}

function saveState(st) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
    } catch { /* ignore */ }
}

export function renderArgumentationWorkshop(container, options = {}) {
    const { onOpenWriteTab, onGoToDu3Modul4 } = options;
    container.innerHTML = '';

    if (!document.getElementById('arg-workshop-styles')) {
        const style = document.createElement('style');
        style.id = 'arg-workshop-styles';
        style.textContent = `
            .arg-root {
                max-width: 920px;
                margin: 0 auto;
                display: flex;
                flex-direction: column;
                gap: 1.5rem;
                color: #e2e8f0;
                font-family: 'Outfit', system-ui, -apple-system, sans-serif;
            }
            .arg-card {
                background: #151a21;
                border: 1px solid rgba(203, 213, 225, 0.13);
                border-radius: 16px;
                padding: 1.45rem 1.6rem;
            }
            .arg-kicker {
                font-size: 0.72rem;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.07em;
                color: #7ec4ce;
                margin-bottom: 0.3rem;
            }
            .arg-h2 {
                margin: 0 0 0.45rem;
                font-size: 1.36rem;
                font-weight: 700;
                color: #f8fafc;
                line-height: 1.24;
            }
            .arg-p {
                margin: 0;
                font-size: 0.95rem;
                color: #cbd5e1;
                line-height: 1.6;
                max-width: 68ch;
            }
            .arg-btn-row {
                display: flex;
                flex-wrap: wrap;
                gap: 0.5rem;
                align-items: center;
                margin-top: 0.9rem;
            }
            .arg-pill {
                display: inline-flex;
                align-items: center;
                gap: 0.38rem;
                background: #1a212b;
                color: #94a3b8;
                border: 1px solid rgba(203, 213, 225, 0.14);
                border-radius: 999px;
                padding: 0.44rem 0.92rem;
                font-size: 0.83rem;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.16s ease;
            }
            .arg-pill:hover { color: #f8fafc; border-color: rgba(203, 213, 225, 0.32); }
            .arg-pill.active { background: #e2e8f0; color: #0f172a; border-color: #e2e8f0; }
            .arg-primary-btn {
                display: inline-flex;
                align-items: center;
                gap: 0.45rem;
                background: #2b6e78;
                color: #f8fafc;
                border: 1px solid #3d8b96;
                border-radius: 10px;
                padding: 0.56rem 1.08rem;
                font-size: 0.88rem;
                font-weight: 700;
                cursor: pointer;
            }
            .arg-primary-btn:hover { background: #35838f; }
            .arg-grid-3 {
                display: grid;
                grid-template-columns: repeat(3, minmax(0, 1fr));
                gap: 0.75rem;
                margin-top: 1rem;
            }
            @media (max-width: 720px) { .arg-grid-3 { grid-template-columns: 1fr; } }
            .arg-grid-2 {
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 0.85rem;
                margin-top: 1rem;
            }
            @media (max-width: 680px) { .arg-grid-2 { grid-template-columns: 1fr; } }
            .arg-subcard {
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.13);
                border-radius: 12px;
                padding: 1rem 1.1rem;
                display: flex;
                flex-direction: column;
                gap: 0.35rem;
            }
            .arg-subcard.is-petrol { border-color: rgba(76, 155, 166, 0.45); background: rgba(43, 110, 120, 0.12); }
            .arg-subcard.is-warn { border-color: rgba(217, 107, 107, 0.42); background: rgba(217, 107, 107, 0.08); }
            .arg-subcard.is-gold { border-color: rgba(217, 165, 76, 0.4); background: rgba(217, 165, 76, 0.09); }
            .arg-num {
                font-size: 1.35rem;
                font-weight: 800;
                color: #7ec4ce;
                line-height: 1;
            }
            .arg-prose {
                margin: 0;
                font-size: 1.02rem;
                line-height: 1.75;
                color: #f1f5f9;
            }
            .arg-hint {
                margin: 0.45rem 0 0;
                font-size: 0.86rem;
                color: #94a3b8;
                line-height: 1.5;
            }
            .arg-hl-known {
                background: rgba(43, 110, 120, 0.28);
                border: 1px solid #4c9ba6;
                color: #e0f7fa;
                padding: 0.06rem 0.42rem;
                border-radius: 6px;
                font-weight: 700;
            }
            .arg-hl-new {
                background: rgba(217, 165, 76, 0.2);
                border: 1px solid #d9a54c;
                color: #fef3c7;
                padding: 0.06rem 0.42rem;
                border-radius: 6px;
                font-weight: 700;
            }
            .arg-hl-bridge {
                background: #e2e8f0;
                color: #0f172a;
                padding: 0.06rem 0.48rem;
                border-radius: 999px;
                font-weight: 700;
            }
            .arg-table-wrap {
                overflow-x: auto;
                margin-top: 0.9rem;
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.13);
                border-radius: 12px;
            }
            .arg-table {
                width: 100%;
                border-collapse: collapse;
                text-align: left;
                font-size: 0.9rem;
            }
            .arg-table th {
                font-size: 0.72rem;
                text-transform: uppercase;
                letter-spacing: 0.06em;
                color: #94a3b8;
                padding: 0.7rem 0.95rem;
                border-bottom: 1px solid rgba(203, 213, 225, 0.15);
            }
            .arg-table td {
                padding: 0.75rem 0.95rem;
                border-bottom: 1px solid rgba(203, 213, 225, 0.08);
                color: #e2e8f0;
                vertical-align: top;
            }
            .arg-table tr:last-child td { border-bottom: 0; }
            .arg-ex-wrap {
                margin-top: 1.2rem;
                padding-top: 1.05rem;
                border-top: 1px solid rgba(203, 213, 225, 0.12);
            }
            .arg-task {
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.13);
                border-radius: 12px;
                padding: 0.9rem 1.05rem;
                margin-top: 0.65rem;
            }
            .arg-task.is-ok { border-color: rgba(76, 155, 166, 0.55); background: rgba(43, 110, 120, 0.12); }
            .arg-task.is-bad { border-color: rgba(217, 107, 107, 0.5); background: rgba(217, 107, 107, 0.08); }
            .arg-opt {
                background: #1a212b;
                color: #e2e8f0;
                border: 1px solid rgba(203, 213, 225, 0.18);
                border-radius: 999px;
                padding: 0.45rem 0.9rem;
                font-size: 0.86rem;
                font-weight: 600;
                cursor: pointer;
            }
            .arg-opt:hover { border-color: rgba(203, 213, 225, 0.4); }
            .arg-opt.picked-ok { background: #2b6e78; border-color: #4c9ba6; color: #f8fafc; }
            .arg-opt.picked-bad { background: rgba(217, 107, 107, 0.28); border-color: #d96b6b; color: #fecaca; }
            .arg-fb {
                margin-top: 0.6rem;
                font-size: 0.86rem;
                padding: 0.55rem 0.8rem;
                border-radius: 8px;
                line-height: 1.45;
            }
            .arg-fb.ok { background: rgba(43, 110, 120, 0.2); border-left: 3px solid #4c9ba6; color: #e0f7fa; }
            .arg-fb.bad { background: rgba(217, 107, 107, 0.14); border-left: 3px solid #d96b6b; color: #fecaca; }
            .arg-progress-track {
                height: 8px;
                border-radius: 999px;
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.14);
                overflow: hidden;
                margin-top: 0.65rem;
            }
            .arg-progress-fill { height: 100%; background: #2b6e78; transition: width 0.25s ease; }
        `;
        document.head.appendChild(style);
    }

    const saved = loadState();
    const state = {
        hookMode: saved.hookMode || 'good',
        forceMode: saved.forceMode || 'tailwind',
        mirrorMode: saved.mirrorMode || 'for',
        answers: saved.answers || {}
    };

    function persist() {
        saveState(state);
    }

    function countCorrect(tasks) {
        return tasks.reduce((acc, t) => acc + (state.answers[t.id] === t.correct ? 1 : 0), 0);
    }

    function buildExerciseBlock(title, kicker, tasks) {
        const solved = countCorrect(tasks);
        const wrap = document.createElement('div');
        wrap.className = 'arg-ex-wrap';
        wrap.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
                <div>
                    <div class="arg-kicker" style="margin:0;">${kicker}</div>
                    <strong style="font-size:1.02rem;color:#f8fafc;">${title}</strong>
                </div>
                <span style="font-size:0.8rem;font-weight:700;color:#7ec4ce;">${solved} / ${tasks.length} rigtige</span>
            </div>
        `;

        tasks.forEach((task, idx) => {
            const picked = state.answers[task.id];
            const hasPicked = typeof picked === 'number';
            const isOk = hasPicked && picked === task.correct;

            const box = document.createElement('div');
            box.className = `arg-task ${hasPicked ? (isOk ? 'is-ok' : 'is-bad') : ''}`;

            let promptText = task.prompt || task.sentence || '';
            if (hasPicked && isOk && task.repaired) {
                promptText = task.repaired;
            } else if (promptText.includes('___')) {
                const fill = hasPicked ? task.choices[picked].split(' (')[0] : '___';
                promptText = promptText.replace('___', `<span class="arg-hl-known">${fill}</span>`);
            }

            box.innerHTML = `
                ${task.context ? `<div style="font-size:0.82rem;color:#94a3b8;margin-bottom:0.25rem;">${task.context}</div>` : ''}
                <div style="font-size:0.96rem;color:#f8fafc;font-weight:600;line-height:1.5;">${idx + 1}. ${promptText}</div>
            `;

            const row = document.createElement('div');
            row.className = 'arg-btn-row';
            row.style.marginTop = '0.55rem';
            task.choices.forEach((ch, cIdx) => {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = 'arg-opt';
                if (hasPicked && picked === cIdx) {
                    b.classList.add(cIdx === task.correct ? 'picked-ok' : 'picked-bad');
                }
                b.textContent = ch;
                b.onclick = () => {
                    state.answers[task.id] = cIdx;
                    persist();
                    render();
                };
                row.appendChild(b);
            });
            box.appendChild(row);

            if (hasPicked) {
                const fb = document.createElement('div');
                fb.className = `arg-fb ${isOk ? 'ok' : 'bad'}`;
                fb.textContent = isOk ? task.explainOk : task.explainBad;
                box.appendChild(fb);
            }
            wrap.appendChild(box);
        });

        return wrap;
    }

    function render() {
        container.innerHTML = '';
        const root = document.createElement('div');
        root.className = 'arg-root';

        const totalTasks = ALL_TASK_GROUPS.reduce((s, g) => s + g.tasks.length, 0);
        const totalSolved = ALL_TASK_GROUPS.reduce((s, g) => s + countCorrect(g.tasks), 0);
        const pct = Math.round((totalSolved / totalTasks) * 100);

        // --- HERO & OVERBLIK ---
        const hero = document.createElement('section');
        hero.className = 'arg-card';
        const hTop = document.createElement('div');
        hTop.style.cssText = 'display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:0.75rem;';
        hTop.innerHTML = `
            <div>
                <div class="arg-kicker">3 · Argumentation · Fra flere sætninger til overbevisende tekst</div>
                <h2 class="arg-h2">Skriv så læseren følger med — og bliver overbevist</h2>
                <p class="arg-p">
                    Nu bygger vi oven på <strong>Plads 1</strong> og <strong>Informationsflow</strong>: Brug kroppens egne billeder af <strong>medvind, mur og gennembrud</strong>, styr retningen med <em>for, så, fordi, da</em>, og svar på læserens tanker med små danske samtaleord.
                </p>
            </div>
        `;
        const resetBtn = document.createElement('button');
        resetBtn.type = 'button';
        resetBtn.className = 'arg-pill';
        resetBtn.innerHTML = `${ICON_REFRESH}<span>Nulstil (${totalSolved}/${totalTasks})</span>`;
        resetBtn.onclick = () => {
            state.answers = {};
            persist();
            render();
        };
        hTop.appendChild(resetBtn);
        hero.appendChild(hTop);

        const bar = document.createElement('div');
        bar.className = 'arg-progress-track';
        bar.innerHTML = `<div class="arg-progress-fill" style="width:${pct}%"></div>`;
        hero.appendChild(bar);

        const jumpRow = document.createElement('div');
        jumpRow.className = 'arg-btn-row';
        [
            ['arg-1', '1. Læserens hjerne'],
            ['arg-2', '2. Kræfter i sproget'],
            ['arg-3', '3. For, så, fordi, da'],
            ['arg-4', '4. Små samtaleord']
        ].forEach(([id, lbl]) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'arg-pill';
            b.textContent = lbl;
            b.onclick = () => {
                const el = root.querySelector('#' + id);
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            };
            jumpRow.appendChild(b);
        });
        hero.appendChild(jumpRow);
        root.appendChild(hero);

        // --- KAPITEL 1: LÆSERENS HJERNE & TROVÆRDIGHED ---
        const kap1 = document.createElement('section');
        kap1.className = 'arg-card';
        kap1.id = 'arg-1';
        kap1.innerHTML = `
            <div class="arg-kicker">01 · Samspil med modtageren</div>
            <h2 class="arg-h2">Læseren tjekker tre ting — og leder efter en kendt krog</h2>
            <p class="arg-p">God argumentation er et møde mellem dig og læseren. Når læseren skal stole på din mening, tjekker hjernen automatisk tre enkle spørgsmål:</p>
            <div class="arg-grid-3">
                <div class="arg-subcard is-gold">
                    <span class="arg-num">01</span>
                    <strong style="color:#f8fafc;">Er det sandt?</strong>
                    <span style="font-size:0.86rem;color:#cbd5e1;line-height:1.5;">Passer dine fakta? Siger du «bussen er altid forsinket», men den kun var sen én gang, mister du tillid.</span>
                </div>
                <div class="arg-subcard is-petrol">
                    <span class="arg-num">02</span>
                    <strong style="color:#f8fafc;">Mener du det ærligt?</strong>
                    <span style="font-size:0.86rem;color:#cbd5e1;line-height:1.5;">Når du er ærlig om både fordele og ulemper, lytter læseren meget bedre.</span>
                </div>
                <div class="arg-subcard is-gold">
                    <span class="arg-num">03</span>
                    <strong style="color:#f8fafc;">Er det rimeligt?</strong>
                    <span style="font-size:0.86rem;color:#cbd5e1;line-height:1.5;">Et stærkt argument tænker også på, hvordan andre oplever situationen.</span>
                </div>
            </div>
        `;
        const hookBtns = document.createElement('div');
        hookBtns.className = 'arg-btn-row';
        hookBtns.style.marginTop = '1.1rem';
        [['good', 'Med kendt krog (klart)'], ['bad', 'Uden krog (forvirrende)']].forEach(([m, lbl]) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = `arg-pill ${state.hookMode === m ? 'active' : ''}`;
            b.textContent = lbl;
            b.onclick = () => { state.hookMode = m; persist(); render(); };
            hookBtns.appendChild(b);
        });
        kap1.appendChild(hookBtns);

        const hookOut = document.createElement('div');
        hookOut.className = `arg-subcard ${state.hookMode === 'good' ? 'is-petrol' : 'is-warn'}`;
        hookOut.style.marginTop = '0.65rem';
        const hd = HOOK_DEMO_DATA[state.hookMode] || HOOK_DEMO_DATA.good;
        hookOut.innerHTML = `<div class="arg-kicker" style="margin:0;">${hd.label}</div>${hd.html}`;
        kap1.appendChild(hookOut);
        root.appendChild(kap1);

        // --- KAPITEL 2: KRÆFTER I SPROGET ---
        const kap2 = document.createElement('section');
        kap2.className = 'arg-card';
        kap2.id = 'arg-2';
        const fd = FORCE_DEMO_DATA[state.forceMode] || FORCE_DEMO_DATA.tailwind;
        kap2.innerHTML = `
            <div class="arg-kicker">02 · Kroppens logik</div>
            <h2 class="arg-h2">Årsag og modstand er kræfter i bevægelse</h2>
            <p class="arg-p">Ord som <em>så, fordi, men, selvom</em> og <em>alligevel</em> følger kroppens fysik: noget skubber os fremad (<strong>medvind</strong>), noget stopper os (<strong>muren</strong>), eller vi kommer igennem trods modstand (<strong>gennembrud</strong>).</p>
        `;
        const fBtns = document.createElement('div');
        fBtns.className = 'arg-btn-row';
        Object.keys(FORCE_DEMO_DATA).forEach((k) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = `arg-pill ${state.forceMode === k ? 'active' : ''}`;
            b.textContent = FORCE_DEMO_DATA[k].label;
            b.onclick = () => { state.forceMode = k; persist(); render(); };
            fBtns.appendChild(b);
        });
        kap2.appendChild(fBtns);

        const vizWrap = document.createElement('div');
        vizWrap.style.cssText = 'margin-top:0.85rem;';
        vizWrap.innerHTML = `
            <svg viewBox="0 0 760 210" width="100%" style="display:block;" role="img" aria-label="Kraftdiagram">${fd.svg}</svg>
            <div class="arg-subcard" style="margin-top:0.65rem;">
                <strong style="color:#f8fafc;font-size:1rem;">${fd.title}</strong>
                <p class="arg-p" style="font-size:0.9rem;">${fd.desc}</p>
            </div>
        `;
        kap2.appendChild(vizWrap);
        kap2.appendChild(buildExerciseBlock('Find kraften i sætningen', 'Øvelse 1 · 5 opgaver', EX1_TASKS));
        root.appendChild(kap2);

        // --- KAPITEL 3: FOR, SÅ, FORDI, DA/EFTERSOM + ORDSTILLING ---
        const kap4 = document.createElement('section');
        kap4.className = 'arg-card';
        kap4.id = 'arg-3';
        const md = MIRROR_DEMO_DATA[state.mirrorMode] || MIRROR_DEMO_DATA.for;
        kap4.innerHTML = `
            <div class="arg-kicker">03 · Retning og ordstilling</div>
            <h2 class="arg-h2">Grund eller konklusion? Kend forskel på broerne</h2>
            <p class="arg-p"><strong>For</strong> og <strong>så</strong> er spejlvendte — og <strong>fordi</strong> (spotlight på grunden) og <strong>da / eftersom</strong> (rolig baggrund) flytter «ikke» ind før verbet.</p>
        `;
        const mBtns = document.createElement('div');
        mBtns.className = 'arg-btn-row';
        [['for', 'Brug «for» (konklusion først)'], ['saa', 'Brug «så» (grund først)']].forEach(([m, lbl]) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = `arg-pill ${state.mirrorMode === m ? 'active' : ''}`;
            b.textContent = lbl;
            b.onclick = () => { state.mirrorMode = m; persist(); render(); };
            mBtns.appendChild(b);
        });
        kap4.appendChild(mBtns);

        const mirrorGrid = document.createElement('div');
        mirrorGrid.className = 'arg-grid-2';
        mirrorGrid.innerHTML = `
            <div class="arg-subcard is-gold">
                <span class="arg-kicker" style="color:#fef3c7;margin:0;">${md.leftBadge}</span>
                <strong style="font-size:1.05rem;color:#f8fafc;">${md.leftText} <span class="arg-hl-bridge">${md.bridge}</span></strong>
            </div>
            <div class="arg-subcard is-petrol">
                <span class="arg-kicker" style="margin:0;">${md.rightBadge}</span>
                <strong style="font-size:1.05rem;color:#f8fafc;">${md.rightText}</strong>
            </div>
        `;
        kap4.appendChild(mirrorGrid);

        const mirrorNote = document.createElement('p');
        mirrorNote.className = 'arg-hint';
        mirrorNote.innerHTML = md.note;
        kap4.appendChild(mirrorNote);

        const orderTable = document.createElement('div');
        orderTable.className = 'arg-table-wrap';
        orderTable.innerHTML = `
            <table class="arg-table">
                <thead>
                    <tr><th>Bindeord</th><th>Rækkefølge med «ikke»</th><th>Eksempel</th></tr>
                </thead>
                <tbody>
                    <tr>
                        <td><strong>for / så</strong></td>
                        <td>Hvem → Handling → <strong>ikke</strong></td>
                        <td>Jeg går hjem, <strong>for</strong> jeg <span class="arg-hl-known">er ikke</span> rask.</td>
                    </tr>
                    <tr>
                        <td><strong>fordi / da / eftersom / selvom</strong></td>
                        <td>Hvem → <strong>ikke</strong> → Handling</td>
                        <td>Jeg går hjem, <strong>fordi</strong> jeg <span class="arg-hl-new">ikke er</span> rask.</td>
                    </tr>
                </tbody>
            </table>
        `;
        kap4.appendChild(orderTable);
        kap4.appendChild(buildExerciseBlock('Vælg den rigtige bro — og tjek «ikke»', 'Øvelse 2 · 6 opgaver', EX3_TASKS));
        root.appendChild(kap4);

        // --- KAPITEL 4: SMÅ SAMTALEORD ---
        const kap5 = document.createElement('section');
        kap5.className = 'arg-card';
        kap5.id = 'arg-4';
        kap5.innerHTML = `
            <div class="arg-kicker">04 · Svar på usynlige tanker</div>
            <h2 class="arg-h2">Små samtaleord, der overbeviser</h2>
            <p class="arg-p">Danskere putter ofte små ord ind midt i sætningen: <strong>altså, ellers, da, nu</strong> og <strong>godt</strong>. De svarer direkte på det, modtageren måske tænker mellem linjerne.</p>
            <div class="arg-table-wrap">
                <table class="arg-table">
                    <thead>
                        <tr><th>Ord</th><th>Hvad siger du mellem linjerne?</th><th>Eksempel</th></tr>
                    </thead>
                    <tbody>
                        <tr><td><span class="arg-hl-known">altså</span></td><td>«Stop lige og tænk dig om!»</td><td>Klokken er <strong>altså</strong> syv — du skal op nu!</td></tr>
                        <tr><td><span class="arg-hl-new">ellers</span></td><td>«Du sagde nej, men her er et godt modargument.»</td><td>Vil du ikke have suppen? Der er <strong>ellers</strong> bacon i!</td></tr>
                        <tr><td><span class="arg-hl-known">da</span></td><td>«Det ved vi jo begge — jeg holder fast.»</td><td>Det skal jeg <strong>da</strong> ikke betale for!</td></tr>
                        <tr><td><span class="arg-hl-new">nu</span></td><td>Blød indrømmelse: «Jeg flytter mig lidt.»</td><td>Der er <strong>nu</strong> noget rigtigt i det, du siger.</td></tr>
                        <tr><td><span class="arg-hl-known">godt</span></td><td>«Du tror måske jeg ikke forstår — men det gør jeg!»</td><td>Jeg forstår <strong>godt</strong>, at du er træt i dag.</td></tr>
                    </tbody>
                </table>
            </div>
        `;
        kap5.appendChild(buildExerciseBlock('Svar på modsynspunktet i en samtale', 'Øvelse 3 · 5 opgaver', EX4_TASKS));
        root.appendChild(kap5);

        // --- AFSLUTNING: BRO TIL DU3 MODUL 4 & SKRIVEVÆRKSTED ---
        if (typeof onGoToDu3Modul4 === 'function' || typeof onOpenWriteTab === 'function') {
            const foot = document.createElement('section');
            foot.className = 'arg-card';
            foot.style.cssText = 'display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.8rem;';
            foot.innerHTML = `
                <div>
                    <div class="arg-kicker" style="margin:0;">Næste skridt i Skriveteknik</div>
                    <strong style="color:#f8fafc;font-size:1rem;">Prøv det hele på en rigtig DU3 Modul 4-blogopgave!</strong>
                </div>
            `;
            const actions = document.createElement('div');
            actions.style.cssText = 'display:flex;flex-wrap:wrap;gap:0.55rem;';
            if (typeof onGoToDu3Modul4 === 'function') {
                const du3Btn = document.createElement('button');
                du3Btn.type = 'button';
                du3Btn.className = 'arg-primary-btn';
                du3Btn.innerHTML = `<span>Videre til 4. DU3 Modul 4</span>${ICON_ARROW_RIGHT}`;
                du3Btn.onclick = () => onGoToDu3Modul4();
                actions.appendChild(du3Btn);
            }
            if (typeof onOpenWriteTab === 'function') {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'arg-pill';
                btn.style.cssText = 'padding:0.65rem 1.05rem;font-size:0.88rem;';
                btn.innerHTML = `<span>Åbn Skriveværkstedet</span>${ICON_ARROW_RIGHT}`;
                btn.onclick = () => onOpenWriteTab();
                actions.appendChild(btn);
            }
            foot.appendChild(actions);
            root.appendChild(foot);
        }

        container.appendChild(root);
    }

    render();
}
