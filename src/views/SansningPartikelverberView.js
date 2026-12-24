import { speakSansningDanish } from '../components/SansningIntegration.js';

/**
 * SansningPartikelverberView - Station 2.5: Partikelverber & enhedstryk
 * Retnings-magneten (Verbum alene / + OP / + NED / + AF) + 2 øvelsesbaner.
 */
export function renderSansningPartikelverberView(container, navigateFn, extraData = {}) {
    container.innerHTML = '';

    const wrapper = document.createElement('div');
    wrapper.className = 'sansning-station-view';
    wrapper.style.maxWidth = '960px';
    wrapper.style.margin = '0 auto';
    wrapper.style.padding = '1rem 1rem 3rem';

    const style = document.createElement('style');
    style.textContent = `
        .spv-topbar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.75rem;
            margin-bottom: 1.1rem;
        }
        .spv-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 16px;
            padding: 1.25rem 1.35rem;
            margin-bottom: 1.15rem;
        }
        .spv-title {
            margin: 0 0 0.3rem;
            font-size: 1.45rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .spv-sub {
            margin: 0;
            font-size: 0.94rem;
            color: #94a3b8;
            line-height: 1.5;
        }
        .spv-tabs {
            display: flex;
            gap: 0.45rem;
            flex-wrap: wrap;
            margin-bottom: 1.1rem;
        }
        .spv-tab {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.16);
            color: #94a3b8;
            border-radius: 999px;
            padding: 0.48rem 0.95rem;
            font-size: 0.86rem;
            font-weight: 700;
            cursor: pointer;
            transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
        }
        .spv-tab:hover {
            color: #f1f5f9;
            border-color: rgba(203, 213, 225, 0.35);
        }
        .spv-tab.active {
            background: #e2e8f0;
            border-color: #e2e8f0;
            color: #0f172a;
        }
        .spv-magnet-stage {
            background: #0f141b;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 14px;
            padding: 1.1rem;
            margin-bottom: 0.95rem;
        }
        .spv-magnet-chips {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(145px, 1fr));
            gap: 0.55rem;
            margin-bottom: 0.95rem;
        }
        .spv-magnet-chip {
            background: #1a212b;
            border: 1.5px solid rgba(203, 213, 225, 0.18);
            color: #cbd5e1;
            border-radius: 12px;
            padding: 0.65rem 0.85rem;
            font-size: 0.92rem;
            font-weight: 800;
            cursor: pointer;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 0.18rem;
            transition: border-color 0.15s ease, background 0.15s ease, color 0.15s ease;
        }
        .spv-magnet-chip:hover {
            border-color: rgba(203, 213, 225, 0.42);
            color: #f8fafc;
        }
        .spv-magnet-chip.active {
            background: rgba(43, 110, 120, 0.28);
            border-color: #5eead4;
            color: #f8fafc;
        }
        .spv-magnet-chip small {
            font-size: 0.73rem;
            font-weight: 600;
            color: #94a3b8;
        }
        .spv-magnet-chip.active small {
            color: #99f6e4;
        }
        .spv-stress-bar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.65rem;
            background: rgba(21, 26, 33, 0.95);
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 11px;
            padding: 0.72rem 0.95rem;
            margin-top: 0.75rem;
        }
        .spv-stress-sent {
            font-size: 1.06rem;
            font-weight: 700;
            color: #f8fafc;
        }
        .spv-stress-mark {
            color: #fbbf24;
            font-weight: 900;
        }
        .spv-stress-dim {
            color: #94a3b8;
            font-weight: 600;
        }
        .spv-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.38rem;
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.2);
            color: #e2e8f0;
            border-radius: 999px;
            padding: 0.42rem 0.85rem;
            font-size: 0.84rem;
            font-weight: 700;
            cursor: pointer;
        }
        .spv-btn:hover {
            border-color: rgba(203, 213, 225, 0.42);
            color: #ffffff;
        }
        .spv-btn.primary {
            background: #2b6e78;
            border-color: #3d8b96;
            color: #ffffff;
        }
        .spv-btn.primary:hover {
            background: #35838f;
        }
        .spv-q-box {
            background: #0f141b;
            border: 1px solid rgba(203, 213, 225, 0.15);
            border-radius: 14px;
            padding: 1.05rem 1.15rem;
            margin-bottom: 0.85rem;
        }
        .spv-q-meta {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 0.5rem;
            font-size: 0.78rem;
            font-weight: 800;
            color: #94a3b8;
        }
        .spv-q-kicker {
            color: #fbbf24;
            text-transform: uppercase;
            letter-spacing: 0.05em;
        }
        .spv-q-prompt {
            font-size: 1.05rem;
            font-weight: 700;
            color: #f8fafc;
            margin-bottom: 0.8rem;
            line-height: 1.45;
        }
        .spv-opts {
            display: flex;
            flex-wrap: wrap;
            gap: 0.55rem;
        }
        .spv-opts.col {
            flex-direction: column;
        }
        .spv-opt-row {
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .spv-opt-btn {
            background: #1a212b;
            border: 1.5px solid rgba(203, 213, 225, 0.22);
            color: #f8fafc;
            border-radius: 11px;
            padding: 0.58rem 1.05rem;
            font-size: 0.95rem;
            font-weight: 800;
            cursor: pointer;
            text-align: left;
            transition: border-color 0.15s ease, background 0.15s ease;
        }
        .spv-opt-btn:hover:not(:disabled) {
            border-color: rgba(203, 213, 225, 0.5);
        }
        .spv-opt-btn.correct {
            background: rgba(22, 163, 74, 0.22);
            border-color: #4ade80;
            color: #bbf7d0;
        }
        .spv-opt-btn.wrong {
            background: rgba(220, 38, 38, 0.2);
            border-color: #f87171;
            color: #fecaca;
        }
        .spv-fb {
            margin-top: 0.75rem;
            padding: 0.68rem 0.9rem;
            border-radius: 10px;
            font-size: 0.9rem;
            line-height: 1.45;
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.6rem;
        }
        .spv-fb.ok {
            background: rgba(22, 163, 74, 0.14);
            border: 1px solid rgba(74, 222, 128, 0.35);
            color: #bbf7d0;
        }
        .spv-fb.no {
            background: rgba(251, 191, 36, 0.12);
            border: 1px solid rgba(251, 191, 36, 0.35);
            color: #fde68a;
        }
    `;
    wrapper.appendChild(style);

    const audioSvg = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;

    const MAGNET_STATES = [
        {
            id: 'base',
            label: 'Verbum alene',
            sub: 'Rolig ramme',
            verbBlock: "'LUKKER",
            particleBlock: null,
            sentenceHtml: `Han <span class="spv-stress-mark">'lukker</span> døren. <span style="color:#94a3b8; font-size:0.86rem; font-weight:500;">(Døren går i)</span>`,
            speak: 'Han lukker døren.',
            rule: 'Når verbet står alene, bærer verbet selv trykket (<strong>\'lukker</strong>), og handlingen forbliver inden for sin egen ramme.',
            svg: `
                <svg viewBox="0 0 420 155" width="100%" style="max-width:460px; display:block; margin:0 auto;">
                    <rect x="20" y="18" width="380" height="118" rx="14" fill="#151a21" stroke="#334155" stroke-width="1.5"/>
                    <!-- Stabil blok + rolig cirkel -->
                    <rect x="44" y="52" width="128" height="48" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
                    <text x="108" y="81" text-anchor="middle" fill="#f8fafc" font-size="14" font-weight="800">'LUKKER</text>
                    <circle cx="290" cy="76" r="34" fill="rgba(56,189,248,0.1)" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5 4"/>
                    <rect x="275" y="54" width="30" height="44" rx="4" fill="#1e293b" stroke="#7dd3fc" stroke-width="2"/>
                    <circle cx="298" cy="76" r="2.5" fill="#7dd3fc"/>
                    <text x="290" y="126" text-anchor="middle" fill="#94a3b8" font-size="11" font-weight="700">Ingen pil - døren lukker i</text>
                </svg>
            `
        },
        {
            id: 'op',
            label: '+ OP ↑',
            sub: 'Åbning / helt færdig',
            verbBlock: '₀lukker',
            particleBlock: "'OP ↑",
            sentenceHtml: `Han <span class="spv-stress-dim">₀lukker</span> <span class="spv-stress-mark">'op</span>. &nbsp;·&nbsp; Hun <span class="spv-stress-dim">₀spiser</span> <span class="spv-stress-mark">'op</span>.`,
            speak: 'Han lukker op. Hun spiser op.',
            rule: '<strong>OP (↑)</strong> bryder en lukket ramme (<em>lukke \'op</em>) eller viser, at noget når sin grænse helt til kanten (<em>spise \'op, give \'op</em>). Trykket flytter fra verbet til <strong>\'op</strong>.',
            svg: `
                <svg viewBox="0 0 420 155" width="100%" style="max-width:460px; display:block; margin:0 auto;">
                    <rect x="20" y="18" width="380" height="118" rx="14" fill="#151a21" stroke="#334155" stroke-width="1.5"/>
                    <rect x="38" y="52" width="96" height="48" rx="10" fill="#1a212b" stroke="#475569" stroke-width="1.5"/>
                    <text x="86" y="81" text-anchor="middle" fill="#94a3b8" font-size="13" font-weight="700">₀lukker</text>
                    <rect x="138" y="52" width="76" height="48" rx="10" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" stroke-width="2.2"/>
                    <text x="176" y="81" text-anchor="middle" fill="#fde68a" font-size="14" font-weight="900">'OP ↑</text>
                    <!-- Ramme der åbner sig -->
                    <path d="M275 104 L275 50 L315 50" fill="none" stroke="#5eead4" stroke-width="2.5" stroke-linecap="round"/>
                    <path d="M315 50 L345 34" fill="none" stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round"/>
                    <line x1="305" y1="98" x2="305" y2="56" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>
                    <polyline points="296,65 305,54 314,65" fill="none" stroke="#fbbf24" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                    <text x="310" y="126" text-anchor="middle" fill="#99f6e4" font-size="11" font-weight="700">Rammen åbner sig / tømmes helt</text>
                </svg>
            `
        },
        {
            id: 'ned',
            label: '+ NED ↓',
            sub: 'Sænke / fastholde',
            verbBlock: '₀skruer',
            particleBlock: "'NED ↓",
            sentenceHtml: `Hun <span class="spv-stress-dim">₀skruer</span> <span class="spv-stress-mark">'ned</span>. &nbsp;·&nbsp; Han <span class="spv-stress-dim">₀skriver</span> <span class="spv-stress-mark">'ned</span>.`,
            speak: 'Hun skruer ned. Han skriver ned.',
            rule: '<strong>NED (↓)</strong> sænker et niveau (<em>skrue \'ned</em>) eller får noget til at lande fast på en flade, så det ikke forsvinder (<em>skrive \'ned</em>). Trykket ligger på <strong>\'ned</strong>.',
            svg: `
                <svg viewBox="0 0 420 155" width="100%" style="max-width:460px; display:block; margin:0 auto;">
                    <rect x="20" y="18" width="380" height="118" rx="14" fill="#151a21" stroke="#334155" stroke-width="1.5"/>
                    <rect x="38" y="52" width="96" height="48" rx="10" fill="#1a212b" stroke="#475569" stroke-width="1.5"/>
                    <text x="86" y="81" text-anchor="middle" fill="#94a3b8" font-size="13" font-weight="700">₀skruer</text>
                    <rect x="138" y="52" width="82" height="48" rx="10" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" stroke-width="2.2"/>
                    <text x="179" y="81" text-anchor="middle" fill="#fde68a" font-size="14" font-weight="900">'NED ↓</text>
                    <!-- Niveau der sænkes mod fast flade -->
                    <line x1="258" y1="102" x2="365" y2="102" stroke="#5eead4" stroke-width="2.5" stroke-linecap="round"/>
                    <path d="M262 56 Q274 36 286 56 T310 74 T334 88 T358 96" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/>
                    <line x1="312" y1="42" x2="312" y2="88" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>
                    <polyline points="303,79 312,90 321,79" fill="none" stroke="#fbbf24" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                    <text x="312" y="126" text-anchor="middle" fill="#99f6e4" font-size="11" font-weight="700">Niveauet falder / låses på fladen</text>
                </svg>
            `
        },
        {
            id: 'af',
            label: '+ AF ↘',
            sub: 'Adskillelse / slippe',
            verbBlock: '₀står',
            particleBlock: "'AF ↘",
            sentenceHtml: `Vi <span class="spv-stress-dim">₀står</span> <span class="spv-stress-mark">'af</span>. &nbsp;·&nbsp; Jeg <span class="spv-stress-dim">₀tager</span> jakken <span class="spv-stress-mark">'af</span>.`,
            speak: 'Vi står af. Jeg tager jakken af.',
            rule: '<strong>AF (↘)</strong> viser, at to ting slipper hinanden (<em>stå \'af</em> bussen, <em>tage jakken \'af</em>). Partiklen overtager trykket som ét samlet udtryk.',
            svg: `
                <svg viewBox="0 0 420 155" width="100%" style="max-width:460px; display:block; margin:0 auto;">
                    <rect x="20" y="18" width="380" height="118" rx="14" fill="#151a21" stroke="#334155" stroke-width="1.5"/>
                    <rect x="38" y="52" width="90" height="48" rx="10" fill="#1a212b" stroke="#475569" stroke-width="1.5"/>
                    <text x="83" y="81" text-anchor="middle" fill="#94a3b8" font-size="13" font-weight="700">₀står</text>
                    <rect x="132" y="52" width="76" height="48" rx="10" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" stroke-width="2.2"/>
                    <text x="170" y="81" text-anchor="middle" fill="#fde68a" font-size="14" font-weight="900">'AF ↘</text>
                    <!-- To elementer der slipper hinanden -->
                    <rect x="250" y="54" width="46" height="36" rx="7" fill="#1e293b" stroke="#7dd3fc" stroke-width="2"/>
                    <circle cx="348" cy="92" r="14" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" stroke-width="2.2"/>
                    <line x1="302" y1="68" x2="332" y2="84" stroke="#fbbf24" stroke-width="2.8" stroke-linecap="round"/>
                    <polyline points="321,86 334,85 328,74" fill="none" stroke="#fbbf24" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
                    <text x="308" y="126" text-anchor="middle" fill="#99f6e4" font-size="11" font-weight="700">To ting slipper hinanden (adskillelse)</text>
                </svg>
            `
        }
    ];

    const PART1_QUESTIONS = [
        {
            prompt: 'Bussen stopper ved Nørreport, og vi skal stå ___ her.',
            options: ['af', 'op', 'ind'],
            correct: 0,
            fullSentence: 'Bussen stopper ved Nørreport, og vi skal stå af her.',
            feedback: '»af« viser adskillelse – du forlader bussen.'
        },
        {
            prompt: 'Maden smager fantastisk, så jeg spiser det hele ___.',
            options: ['ned', 'op', 'af'],
            correct: 1,
            fullSentence: 'Maden smager fantastisk, så jeg spiser det hele op.',
            feedback: '»op« viser, at handlingen når sin grænse – tallerkenen bliver helt tom.'
        },
        {
            prompt: 'Opgaven er svær, men du må ikke give ___.',
            options: ['op', 'ud', 'ind'],
            correct: 0,
            fullSentence: 'Opgaven er svær, men du må ikke give op.',
            feedback: '»give \'op« betyder at slippe kampen og stoppe forsøget.'
        },
        {
            prompt: 'Det er et godt telefonnummer – jeg skriver det lige ___ på en seddel.',
            options: ['op', 'ned', 'af'],
            correct: 1,
            fullSentence: 'Det er et godt telefonnummer – jeg skriver det lige ned på en seddel.',
            feedback: '»ned« viser, at du fastholder informationen på papiret, så den ikke forsvinder.'
        },
        {
            prompt: 'Musikken er meget høj. Kan du skrue lidt ___ for lyden?',
            options: ['ned', 'ud', 'af'],
            correct: 0,
            fullSentence: 'Musikken er meget høj. Kan du skrue lidt ned for lyden?',
            feedback: '»ned« kobler lavere retning med mindre styrke eller lyd.'
        },
        {
            prompt: 'Det er varmt i stuen, så jeg tager min jakke ___.',
            options: ['op', 'af', 'ind'],
            correct: 1,
            fullSentence: 'Det er varmt i stuen, så jeg tager min jakke af.',
            feedback: '»af« viser adskillelse – jakken kommer væk fra kroppen.'
        }
    ];

    const PART2_QUESTIONS = [
        {
            prompt: 'Hvilken sætning betyder, at Maria kigger uden at deltage?',
            options: [
                { label: "A) Maria 'ser på billedet.", speak: 'Maria ser på billedet.' },
                { label: "B) Maria ser 'på, mens børnene leger.", speak: 'Maria ser på, mens børnene leger.' }
            ],
            correct: 1,
            feedback: "Når 'på tager trykket (ser 'på), smelter ordene sammen til betydningen at være tilskuer."
        },
        {
            prompt: 'Hvilken sætning betyder, at han åbner døren?',
            options: [
                { label: "A) Han 'lukker døren.", speak: 'Han lukker døren.' },
                { label: "B) Han lukker 'op.", speak: 'Han lukker op.' }
            ],
            correct: 1,
            feedback: "Partiklen 'op vender hele handlingen om – fra at lukke i til at åbne."
        }
    ];

    let activeTab = 'magnet'; // 'magnet' | 'del1' | 'del2'
    let magnetIdx = 1; // start on + OP so the magnet effect is immediately visible
    let showRule = false;

    let p1Idx = 0;
    let p1Choice = null;
    let p1Score = 0;
    let p1Done = false;

    let p2Idx = 0;
    let p2Choice = null;
    let p2Score = 0;
    let p2Done = false;

    // Topbar
    const topBar = document.createElement('div');
    topBar.className = 'spv-topbar';
    const backBtn = document.createElement('button');
    backBtn.className = 'ss-back-btn';
    backBtn.textContent = '← Tilbage til 2. Tilstand & bevægelse';
    backBtn.onclick = () => navigateFn(extraData.from === 'overview' ? 'grammatik_sansning' : 'sansning_flade2');

    const badge = document.createElement('span');
    badge.className = 'ss-station-badge';
    badge.textContent = 'Station 2.5 • Partikelverber & tryk';

    topBar.appendChild(backBtn);
    topBar.appendChild(badge);
    wrapper.appendChild(topBar);

    const bodyEl = document.createElement('div');
    wrapper.appendChild(bodyEl);

    function render() {
        const ms = MAGNET_STATES[magnetIdx];

        bodyEl.innerHTML = `
            <div class="spv-card" style="padding-bottom:1rem;">
                <h1 class="spv-title">Partikelverber &amp; tryk (stå 'af · lukke 'op · skrue 'ned)</h1>
                <p class="spv-sub">Når et retningsord smelter sammen med et verbum, skaber det en ny handling - og overtager trykket.</p>
            </div>

            <div class="spv-tabs">
                <button type="button" class="spv-tab ${activeTab === 'magnet' ? 'active' : ''}" data-tab="magnet">1. Retnings-magneten</button>
                <button type="button" class="spv-tab ${activeTab === 'del1' ? 'active' : ''}" data-tab="del1">2. Vælg partikel (${PART1_QUESTIONS.length})</button>
                <button type="button" class="spv-tab ${activeTab === 'del2' ? 'active' : ''}" data-tab="del2">3. Tryk &amp; betydning (${PART2_QUESTIONS.length})</button>
            </div>

            ${activeTab === 'magnet' ? `
                <div class="spv-card">
                    <div class="spv-magnet-chips">
                        ${MAGNET_STATES.map((st, idx) => `
                            <button type="button" class="spv-magnet-chip ${idx === magnetIdx ? 'active' : ''}" data-mag="${idx}">
                                <span>${st.label}</span>
                                <small>${st.sub}</small>
                            </button>
                        `).join('')}
                    </div>

                    <div class="spv-magnet-stage">
                        ${ms.svg}
                        <div class="spv-stress-bar">
                            <div class="spv-stress-sent">${ms.sentenceHtml}</div>
                            <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
                                <button type="button" class="spv-btn" id="spv-speak-mag">${audioSvg} <span>Lyt</span></button>
                                <button type="button" class="spv-btn" id="spv-toggle-rule" style="border-color:rgba(251,191,36,0.45); color:#fde68a;">
                                    ${showRule ? 'Skjul regel' : '? Hvorfor?'}
                                </button>
                            </div>
                        </div>
                        ${showRule ? `
                            <div style="margin-top:0.65rem; padding:0.65rem 0.9rem; border-left:3px solid #fbbf24; background:rgba(21,26,33,0.85); border-radius:8px; font-size:0.89rem; color:#cbd5e1; line-height:1.5;">
                                ${ms.rule}
                            </div>
                        ` : ''}
                    </div>

                    <div style="display:flex; justify-content:flex-end;">
                        <button type="button" class="spv-btn primary" id="spv-go-del1">Gå til øvelse: Vælg partikel →</button>
                    </div>
                </div>
            ` : ''}

            ${activeTab === 'del1' ? renderPart1Html() : ''}
            ${activeTab === 'del2' ? renderPart2Html() : ''}
        `;

        // Wire tabs
        bodyEl.querySelectorAll('[data-tab]').forEach(btn => {
            btn.onclick = () => {
                activeTab = btn.getAttribute('data-tab');
                render();
            };
        });

        // Wire magnet
        bodyEl.querySelectorAll('[data-mag]').forEach(btn => {
            btn.onclick = () => {
                magnetIdx = parseInt(btn.getAttribute('data-mag'), 10);
                render();
                speakSansningDanish(MAGNET_STATES[magnetIdx].speak);
            };
        });
        const speakMagBtn = bodyEl.querySelector('#spv-speak-mag');
        if (speakMagBtn) speakMagBtn.onclick = () => speakSansningDanish(ms.speak);
        const toggleRuleBtn = bodyEl.querySelector('#spv-toggle-rule');
        if (toggleRuleBtn) toggleRuleBtn.onclick = () => { showRule = !showRule; render(); };
        const goDel1Btn = bodyEl.querySelector('#spv-go-del1');
        if (goDel1Btn) goDel1Btn.onclick = () => { activeTab = 'del1'; render(); };

        // Wire Part 1
        bodyEl.querySelectorAll('[data-p1-opt]').forEach(btn => {
            btn.onclick = () => {
                if (p1Choice !== null) return;
                const picked = parseInt(btn.getAttribute('data-p1-opt'), 10);
                p1Choice = picked;
                if (picked === PART1_QUESTIONS[p1Idx].correct) p1Score++;
                render();
            };
        });
        const p1Speak = bodyEl.querySelector('#spv-p1-speak');
        if (p1Speak) p1Speak.onclick = () => speakSansningDanish(PART1_QUESTIONS[p1Idx].fullSentence);
        const p1Next = bodyEl.querySelector('#spv-p1-next');
        if (p1Next) {
            p1Next.onclick = () => {
                if (p1Idx < PART1_QUESTIONS.length - 1) {
                    p1Idx++;
                    p1Choice = null;
                } else {
                    p1Done = true;
                }
                render();
            };
        }
        const p1Retry = bodyEl.querySelector('#spv-p1-retry');
        if (p1Retry) {
            p1Retry.onclick = () => {
                p1Idx = 0; p1Choice = null; p1Score = 0; p1Done = false; render();
            };
        }
        const p1ToDel2 = bodyEl.querySelector('#spv-p1-to-del2');
        if (p1ToDel2) p1ToDel2.onclick = () => { activeTab = 'del2'; render(); };

        // Wire Part 2
        bodyEl.querySelectorAll('[data-p2-speak]').forEach(btn => {
            btn.onclick = (e) => {
                e.stopPropagation();
                const oIdx = parseInt(btn.getAttribute('data-p2-speak'), 10);
                speakSansningDanish(PART2_QUESTIONS[p2Idx].options[oIdx].speak);
            };
        });
        bodyEl.querySelectorAll('[data-p2-opt]').forEach(btn => {
            btn.onclick = () => {
                if (p2Choice !== null) return;
                const picked = parseInt(btn.getAttribute('data-p2-opt'), 10);
                p2Choice = picked;
                if (picked === PART2_QUESTIONS[p2Idx].correct) p2Score++;
                render();
            };
        });
        const p2Next = bodyEl.querySelector('#spv-p2-next');
        if (p2Next) {
            p2Next.onclick = () => {
                if (p2Idx < PART2_QUESTIONS.length - 1) {
                    p2Idx++;
                    p2Choice = null;
                } else {
                    p2Done = true;
                }
                render();
            };
        }
        const p2Retry = bodyEl.querySelector('#spv-p2-retry');
        if (p2Retry) {
            p2Retry.onclick = () => {
                p2Idx = 0; p2Choice = null; p2Score = 0; p2Done = false; render();
            };
        }
    }

    function renderPart1Html() {
        if (p1Done) {
            return `
                <div class="spv-card">
                    <div class="spv-q-meta"><span class="spv-q-kicker">Del 1 gennemført</span><span>${p1Score} / ${PART1_QUESTIONS.length} rigtige</span></div>
                    <p style="margin:0 0 1rem; color:#e2e8f0; font-size:0.98rem;">Godt gået! Nu kan du lytte efter forskellen på tryk og betydning i Del 2.</p>
                    <div style="display:flex; gap:0.55rem; flex-wrap:wrap;">
                        <button type="button" class="spv-btn" id="spv-p1-retry">Prøv igen ↻</button>
                        <button type="button" class="spv-btn primary" id="spv-p1-to-del2">Videre til Del 2: Tryk &amp; betydning →</button>
                    </div>
                </div>
            `;
        }
        const q = PART1_QUESTIONS[p1Idx];
        const isCorrect = p1Choice === q.correct;
        return `
            <div class="spv-card">
                <div class="spv-q-box">
                    <div class="spv-q-meta">
                        <span class="spv-q-kicker">Del 1 · Vælg den rigtige partikel</span>
                        <span>${p1Idx + 1} / ${PART1_QUESTIONS.length}</span>
                    </div>
                    <div class="spv-q-prompt">${q.prompt}</div>
                    <div class="spv-opts">
                        ${q.options.map((opt, idx) => {
                            let cls = 'spv-opt-btn';
                            if (p1Choice !== null) {
                                if (idx === q.correct) cls += ' correct';
                                else if (idx === p1Choice) cls += ' wrong';
                            }
                            return `<button type="button" class="${cls}" data-p1-opt="${idx}" ${p1Choice !== null ? 'disabled' : ''}>${opt}</button>`;
                        }).join('')}
                    </div>
                    ${p1Choice !== null ? `
                        <div class="spv-fb ${isCorrect ? 'ok' : 'no'}">
                            <span>${isCorrect ? '✓ ' : ''}${q.feedback}</span>
                            <div style="display:flex; gap:0.45rem; align-items:center;">
                                <button type="button" class="spv-btn" id="spv-p1-speak">${audioSvg} <span>Lyt</span></button>
                                <button type="button" class="spv-btn primary" id="spv-p1-next">
                                    ${p1Idx < PART1_QUESTIONS.length - 1 ? 'Næste →' : 'Se resultat →'}
                                </button>
                            </div>
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
    }

    function renderPart2Html() {
        if (p2Done) {
            return `
                <div class="spv-card">
                    <div class="spv-q-meta"><span class="spv-q-kicker">Del 2 gennemført</span><span>${p2Score} / ${PART2_QUESTIONS.length} rigtige</span></div>
                    <p style="margin:0 0 1rem; color:#e2e8f0; font-size:0.98rem;">Du kan nu høre og se, hvordan enhedstrykket flytter over på partiklen og ændrer hele betydningen.</p>
                    <button type="button" class="spv-btn" id="spv-p2-retry">Prøv igen ↻</button>
                </div>
            `;
        }
        const q = PART2_QUESTIONS[p2Idx];
        const isCorrect = p2Choice === q.correct;
        return `
            <div class="spv-card">
                <div class="spv-q-box">
                    <div class="spv-q-meta">
                        <span class="spv-q-kicker">Del 2 · Hør og se forskellen (Enhedstryk)</span>
                        <span>${p2Idx + 1} / ${PART2_QUESTIONS.length}</span>
                    </div>
                    <div class="spv-q-prompt">${q.prompt}</div>
                    <div class="spv-opts col">
                        ${q.options.map((opt, idx) => {
                            let cls = 'spv-opt-btn';
                            if (p2Choice !== null) {
                                if (idx === q.correct) cls += ' correct';
                                else if (idx === p2Choice) cls += ' wrong';
                            }
                            return `
                                <div class="spv-opt-row">
                                    <button type="button" class="${cls}" style="flex:1;" data-p2-opt="${idx}" ${p2Choice !== null ? 'disabled' : ''}>${opt.label}</button>
                                    <button type="button" class="spv-btn" data-p2-speak="${idx}" title="Lyt til sætningen">${audioSvg}</button>
                                </div>
                            `;
                        }).join('')}
                    </div>
                    ${p2Choice !== null ? `
                        <div class="spv-fb ${isCorrect ? 'ok' : 'no'}">
                            <span>${isCorrect ? '✓ ' : ''}${q.feedback}</span>
                            <button type="button" class="spv-btn primary" id="spv-p2-next">
                                ${p2Idx < PART2_QUESTIONS.length - 1 ? 'Næste →' : 'Se resultat →'}
                            </button>
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
    }

    render();
    container.appendChild(wrapper);
}
