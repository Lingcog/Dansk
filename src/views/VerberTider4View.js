import { getTranslation, getLang } from '../utils/i18n.js';
import { renderDsIcon } from '../utils/designSystemIcons.js';

/**
 * VerberTider4View - Del 1: De 4 tider (Nu · Før · Bro til nu · Før-før)
 * Nordisk @sansning-design (skifer & petrol), skjult ? Hvorfor?-regel,
 * 1-opgave-ad-gangen med nul svar-læk og error-mirroring i tidsdiagrammet.
 */
export function renderVerberTider4View(container, navigateFn, extraData = {}) {
    container.innerHTML = '';
    if (document.body) document.body.removeAttribute('data-verb-nuance');

    const viewContainer = document.createElement('div');
    viewContainer.className = 'view-container verber-tider4-view';

    const audioSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;

    function speakDanish(text) {
        if (!('speechSynthesis' in window) || !text) return;
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'da-DK';
        u.rate = 0.92;
        window.speechSynthesis.speak(u);
    }

    const style = document.createElement('style');
    style.textContent = `
        .verber-tider4-view {
            max-width: 1020px;
            margin: 0 auto;
            padding: 1.25rem 1rem 4.5rem;
            color: #e2e8f0;
            font-family: -apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', sans-serif;
            -webkit-font-smoothing: antialiased;
        }
        .vt4-nav-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 14px;
            padding: 0.6rem 0.85rem;
            margin-bottom: 1rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.5rem;
        }
        .vt4-pill {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.16);
            color: #cbd5e1;
            border-radius: 999px;
            padding: 0.4rem 0.88rem;
            font-size: 0.82rem;
            font-weight: 700;
            cursor: pointer;
            transition: border-color 0.16s ease, background 0.16s ease, color 0.16s ease;
        }
        .vt4-pill:hover { border-color: #4c9ba6; color: #f8fafc; }
        .vt4-pill.active {
            background: #f8fafc;
            color: #0f172a;
            border-color: #f8fafc;
        }
        .vt4-pill.primary {
            background: #2b6e78;
            border-color: #4c9ba6;
            color: #ffffff;
        }
        .vt4-pill.primary:hover { background: #35838f; }
        .vt4-hero {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 16px;
            padding: 1.25rem 1.4rem;
            margin-bottom: 1rem;
        }
        .vt4-hero-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            padding: 0.22rem 0.7rem;
            border-radius: 999px;
            background: rgba(43, 110, 120, 0.24);
            border: 1px solid rgba(76, 155, 166, 0.45);
            color: #7ec4ce;
            font-size: 0.72rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.06em;
            margin-bottom: 0.5rem;
        }
        .vt4-hero h1 {
            font-size: clamp(1.4rem, 2.6vw, 1.85rem);
            font-weight: 800;
            color: #f8fafc;
            margin: 0 0 0.3rem;
            letter-spacing: -0.02em;
        }
        .vt4-hero p {
            color: #94a3b8;
            font-size: 0.93rem;
            max-width: 68ch;
            margin: 0;
            line-height: 1.5;
        }
        .vt4-tabs-nav {
            display: flex;
            gap: 0.45rem;
            flex-wrap: wrap;
            margin-bottom: 1rem;
        }
        .vt4-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 16px;
            padding: 1.25rem 1.35rem;
            margin-bottom: 1rem;
        }
        .vt4-diagram-wrap {
            background: #0f141b;
            border: 1px solid rgba(203, 213, 225, 0.12);
            border-radius: 12px;
            overflow: hidden;
            transition: border-color 0.22s ease, box-shadow 0.22s ease;
        }
        .vt4-diagram-wrap.vt4-flash {
            border-color: #fbbf24;
            box-shadow: 0 0 0 3px rgba(251, 191, 36, 0.22);
        }
        .vt4-q-box {
            background: #0f141b;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 14px;
            padding: 1.15rem 1.25rem;
        }
        .vt4-q-meta {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 0.45rem;
            font-size: 0.76rem;
            font-weight: 800;
            color: #94a3b8;
            margin-bottom: 0.55rem;
        }
        .vt4-opt-btn {
            background: #1a212b;
            border: 1.5px solid rgba(203, 213, 225, 0.18);
            color: #f8fafc;
            padding: 0.78rem 1rem;
            border-radius: 11px;
            font-weight: 700;
            font-size: 0.94rem;
            cursor: pointer;
            transition: border-color 0.16s ease, background 0.16s ease;
            text-align: left;
            width: 100%;
        }
        .vt4-opt-btn:hover:not(:disabled) {
            border-color: #4c9ba6;
            background: #1f2937;
        }
        .vt4-opt-btn:disabled { cursor: default; }
        .vt4-opt-btn.correct {
            background: rgba(22, 163, 74, 0.22);
            border-color: #4ade80;
            color: #ffffff;
        }
        .vt4-opt-btn.wrong {
            background: rgba(220, 38, 38, 0.18);
            border-color: #f87171;
            color: #fecaca;
        }
    `;
    viewContainer.appendChild(style);

    // Top Bar + visuel sti
    const topBar = document.createElement('div');
    topBar.className = 'vt4-nav-card';
    topBar.innerHTML = `
        <div style="display:flex; gap:0.4rem; flex-wrap:wrap; align-items:center;">
            <button type="button" class="vt4-pill" data-nav="verber_grammatik">← Oversigt</button>
            <button type="button" class="vt4-pill active">1. De 4 tider</button>
            <span style="color:#64748b; font-size:0.8rem;">→</span>
            <button type="button" class="vt4-pill" data-nav="verber_har_er">2. Har eller er?</button>
            <span style="color:#64748b; font-size:0.8rem;">→</span>
            <button type="button" class="vt4-pill" data-nav="verber_kraft_hvile">3. Ro eller handling?</button>
            <span style="color:#64748b; font-size:0.8rem;">→</span>
            <button type="button" class="vt4-pill" data-nav="verber_ligger_og_laeser">4. I gang</button>
        </div>
    `;
    topBar.querySelectorAll('[data-nav]').forEach(b => {
        b.onclick = () => navigateFn(b.dataset.nav);
    });
    viewContainer.appendChild(topBar);

    // Hero
    const hero = document.createElement('div');
    hero.className = 'vt4-hero';
    hero.innerHTML = `
        <span class="vt4-hero-badge">Del 1 · De 4 tider på dansk</span>
        <h1>Nu · Før · Bro til nu · Før-før</h1>
        <p>
            Mærk forskellen på <strong>nutid</strong>, <strong>datid</strong>, <strong>førnutid</strong> og <strong>førdatid</strong> - gennem tidsdiagrammet, tidsord og korte hverdagssituationer.
        </p>
    `;
    viewContainer.appendChild(hero);

    // Statisk 4-linjers diagram generator
    function renderStatic4LinesSvg(activeTense) {
        const isNu = activeTense === 'nutid';
        const isDa = activeTense === 'datid';
        const isFN = activeTense === 'foernutid';
        const isFD = activeTense === 'foerdatid';

        return `
            <svg viewBox="0 0 680 198" style="width:100%; height:auto; display:block; background:radial-gradient(circle at 50% 20%, rgba(30,41,59,0.92), rgba(9,13,26,0.98)); border-radius:14px; border:1px solid rgba(148,163,184,0.2);">
                <defs>
                    <filter id="t4Glow" x="-25%" y="-25%" width="150%" height="150%">
                        <feGaussianBlur stdDeviation="4" result="blur"/>
                        <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                    </filter>
                </defs>
                <rect x="16" y="10" width="370" height="178" rx="12" fill="rgba(248, 113, 113, 0.05)" stroke="rgba(248, 113, 113, 0.22)" stroke-dasharray="5 5"/>
                <text x="201" y="27" fill="#fca5a5" font-size="9.5" font-weight="900" text-anchor="middle">AFSTANDS-RAMME (Datidsramme: Fortid / Fiktion / Høflighed)</text>

                <rect x="398" y="10" width="266" height="178" rx="12" fill="rgba(56, 189, 248, 0.06)" stroke="rgba(56, 189, 248, 0.25)" stroke-dasharray="5 5"/>
                <text x="531" y="27" fill="#7dd3fc" font-size="9.5" font-weight="900" text-anchor="middle">NÆRHEDS-RAMME (Nutidsramme: HER & NU)</text>

                <line x1="36" y1="162" x2="644" y2="162" stroke="#475569" stroke-width="2.5"/>
                <polygon points="644,157 654,162 644,167" fill="#475569"/>

                <line x1="85" y1="45" x2="85" y2="168" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 4"/>
                <text x="85" y="181" fill="#94a3b8" font-size="9" font-weight="800" text-anchor="middle">FØR-DA</text>

                <line x1="255" y1="38" x2="255" y2="168" stroke="${isDa || isFD ? '#f87171' : '#64748b'}" stroke-width="${isDa || isFD ? '2.5' : '1.5'}" stroke-dasharray="4 4"/>
                <text x="255" y="181" fill="${isDa || isFD ? '#fca5a5' : '#cbd5e1'}" font-size="9.5" font-weight="900" text-anchor="middle">DA (Biograffilm / Afstand)</text>

                <line x1="545" y1="38" x2="545" y2="168" stroke="${isNu || isFN ? '#38bdf8' : '#64748b'}" stroke-width="${isNu || isFN ? '2.5' : '1.5'}"/>
                <text x="545" y="181" fill="${isNu || isFN ? '#38bdf8' : '#cbd5e1'}" font-size="10" font-weight="900" text-anchor="middle">NU (Taleren står her)</text>

                <!-- 1. NUTID -->
                <g opacity="${isNu ? '1' : '0.25'}" style="cursor:pointer;" data-tense-click="nutid">
                    <line x1="505" y1="68" x2="585" y2="68" stroke="#38bdf8" stroke-width="${isNu ? '6' : '3'}" stroke-linecap="round" ${isNu ? 'filter="url(#t4Glow)"' : ''}/>
                    <circle cx="545" cy="68" r="${isNu ? '9' : '5.5'}" fill="#38bdf8" ${isNu ? 'filter="url(#t4Glow)"' : ''}/>
                    <rect x="478" y="38" width="134" height="20" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="${isNu ? '2' : '1'}"/>
                    <text x="545" y="52" fill="#38bdf8" font-size="9.5" font-weight="900" text-anchor="middle">1. NUTID (maler / vil)</text>
                </g>

                <!-- 2. DATID -->
                <g opacity="${isDa ? '1' : '0.25'}" style="cursor:pointer;" data-tense-click="datid">
                    <path d="M 540 80 Q 400 58 265 80" fill="none" stroke="#f87171" stroke-width="${isDa ? '2.5' : '1.5'}" stroke-dasharray="6 5"/>
                    <line x1="210" y1="82" x2="300" y2="82" stroke="#f87171" stroke-width="${isDa ? '6' : '3'}" stroke-linecap="round" ${isDa ? 'filter="url(#t4Glow)"' : ''}/>
                    <circle cx="255" cy="82" r="${isDa ? '9' : '5.5'}" fill="#f87171" ${isDa ? 'filter="url(#t4Glow)"' : ''}/>
                    <rect x="175" y="50" width="160" height="20" rx="6" fill="#0f172a" stroke="#f87171" stroke-width="${isDa ? '2' : '1'}"/>
                    <text x="255" y="64" fill="#f87171" font-size="9.5" font-weight="900" text-anchor="middle">2. DATID (tabte / boede / ville)</text>
                </g>

                <!-- 3. FØRNUTID -->
                <g opacity="${isFN ? '1' : '0.25'}" style="cursor:pointer;" data-tense-click="foernutid">
                    <circle cx="340" cy="120" r="5" fill="#fbbf24"/>
                    <line x1="340" y1="120" x2="533" y2="120" stroke="#fbbf24" stroke-width="${isFN ? '6' : '3'}" stroke-linecap="round" ${isFN ? 'filter="url(#t4Glow)"' : ''}/>
                    <polygon points="533,112 547,120 533,128" fill="#fbbf24" ${isFN ? 'filter="url(#t4Glow)"' : ''}/>
                    <rect x="358" y="92" width="170" height="20" rx="6" fill="#0f172a" stroke="#fbbf24" stroke-width="${isFN ? '2' : '1'}"/>
                    <text x="443" y="106" fill="#fbbf24" font-size="9.5" font-weight="900" text-anchor="middle">3. FØRNUTID (har tabt / er kørt)</text>
                </g>

                <!-- 4. FØRDATID -->
                <g opacity="${isFD ? '1' : '0.25'}" style="cursor:pointer;" data-tense-click="foerdatid">
                    <circle cx="85" cy="136" r="5" fill="#c084fc"/>
                    <line x1="85" y1="136" x2="243" y2="136" stroke="#c084fc" stroke-width="${isFD ? '6' : '3'}" stroke-linecap="round" ${isFD ? 'filter="url(#t4Glow)"' : ''}/>
                    <polygon points="243,128 257,136 243,144" fill="#c084fc" ${isFD ? 'filter="url(#t4Glow)"' : ''}/>
                    <rect x="82" y="108" width="164" height="20" rx="6" fill="#0f172a" stroke="#c084fc" stroke-width="${isFD ? '2' : '1'}"/>
                    <text x="164" y="122" fill="#c084fc" font-size="9.5" font-weight="900" text-anchor="middle">4. FØRDATID (havde/var kørt)</text>
                </g>
            </svg>
        `;
    }

    function renderAnimatedCameraSvg(mode) {
        const svgStyle = `width:100%; height:auto; display:block; background:radial-gradient(circle at 50% 20%, rgba(30,41,59,0.92), rgba(9,13,26,0.98)); border-radius:14px; border:1px solid rgba(148,163,184,0.2);`;
        if (mode === 'nutid') {
            return `
                <svg viewBox="0 0 600 175" style="${svgStyle}">
                    <defs>
                        <radialGradient id="t4LiveGlow" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.35"/>
                            <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
                        </radialGradient>
                    </defs>
                    <line x1="30" y1="145" x2="570" y2="145" stroke="#334155" stroke-width="2.5"/>
                    <ellipse cx="300" cy="92" rx="215" ry="62" fill="url(#t4LiveGlow)" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="10 6">
                        <animate attributeName="stroke-dashoffset" from="32" to="0" dur="1.2s" repeatCount="infinite"/>
                    </ellipse>
                    <rect x="200" y="10" width="200" height="22" rx="11" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/>
                    <text x="300" y="25" fill="#38bdf8" font-size="11" font-weight="900" text-anchor="middle">NÆRHED • LIVE-SCENE HER OG NU</text>
                    <g transform="translate(150, 78)">
                        <circle cx="0" cy="10" r="12" fill="#38bdf8"/>
                        <path d="M -12 36 Q 0 22 12 36 L 12 65 L -12 65 Z" fill="#0284c7"/>
                        <text x="0" y="82" fill="#cbd5e1" font-size="11" font-weight="800" text-anchor="middle">Taleren (NU)</text>
                    </g>
                    <polygon points="170,92 375,58 375,126" fill="rgba(56, 189, 248, 0.24)">
                        <animate attributeName="opacity" values="0.45;0.95;0.45" dur="1.6s" repeatCount="infinite"/>
                    </polygon>
                    <line x1="172" y1="92" x2="368" y2="92" stroke="#38bdf8" stroke-width="3.5" stroke-dasharray="8 5">
                        <animate attributeName="stroke-dashoffset" from="26" to="0" dur="0.7s" repeatCount="infinite"/>
                    </line>
                    <g transform="translate(425, 62)">
                        <rect x="-46" y="4" width="92" height="62" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2.5"/>
                        <text x="0" y="32" fill="#ffffff" font-size="12" font-weight="900" text-anchor="middle">HANDLING</text>
                        <text x="0" y="50" fill="#4ade80" font-size="10.5" font-weight="800" text-anchor="middle">I GANG NU</text>
                    </g>
                </svg>
            `;
        } else if (mode === 'datid') {
            return `
                <svg viewBox="0 0 600 175" style="${svgStyle}">
                    <line x1="30" y1="145" x2="570" y2="145" stroke="#334155" stroke-width="2.5"/>
                    <g transform="translate(95, 78)">
                        <circle cx="0" cy="10" r="11" fill="#94a3b8"/>
                        <path d="M -11 36 Q 0 22 11 36 L 11 65 L -11 65 Z" fill="#64748b"/>
                        <text x="0" y="82" fill="#94a3b8" font-size="11" font-weight="800" text-anchor="middle">Taleren (NU)</text>
                    </g>
                    <line x1="125" y1="94" x2="315" y2="94" stroke="#f87171" stroke-width="3" stroke-dasharray="8 6">
                        <animate attributeName="stroke-dashoffset" from="28" to="0" dur="1.1s" repeatCount="infinite"/>
                    </line>
                    <rect x="135" y="62" width="170" height="22" rx="11" fill="#0f172a" stroke="#f87171" stroke-width="1.5"/>
                    <text x="220" y="77" fill="#fca5a5" font-size="10" font-weight="900" text-anchor="middle">MENTAL / HØFLIG AFSTAND ➔</text>
                    <g transform="translate(330, 26)">
                        <rect x="0" y="0" width="225" height="110" rx="12" fill="rgba(239, 68, 68, 0.14)" stroke="#f87171" stroke-width="2.5"/>
                        <line x1="12" y1="12" x2="213" y2="12" stroke="#f87171" stroke-width="3.5" stroke-dasharray="8 7" opacity="0.65"/>
                        <line x1="12" y1="98" x2="213" y2="98" stroke="#f87171" stroke-width="3.5" stroke-dasharray="8 7" opacity="0.65"/>
                        <text x="112" y="45" fill="#fca5a5" font-size="11" font-weight="900" text-anchor="middle">BIOGRAFFILM & HØFLIGHED</text>
                        <text x="112" y="68" fill="#ffffff" font-size="12" font-weight="900" text-anchor="middle">"tabte brillerne" / "Var der andet?"</text>
                    </g>
                </svg>
            `;
        } else if (mode === 'foernutid') {
            return `
                <svg viewBox="0 0 600 175" style="${svgStyle}">
                    <line x1="30" y1="145" x2="570" y2="145" stroke="#334155" stroke-width="2.5"/>
                    <g transform="translate(465, 62)" opacity="0.5">
                        <circle cx="0" cy="30" r="32" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 5"/>
                        <text x="0" y="27" fill="#cbd5e1" font-size="10" font-weight="800" text-anchor="middle">Førhen</text>
                        <text x="0" y="41" fill="#94a3b8" font-size="9.5" text-anchor="middle">(Handling)</text>
                    </g>
                    <path d="M 428 92 Q 335 58 252 88" fill="none" stroke="#fbbf24" stroke-width="4" stroke-dasharray="10 6">
                        <animate attributeName="stroke-dashoffset" from="0" to="32" dur="0.8s" repeatCount="infinite"/>
                    </path>
                    <polygon points="252,82 238,90 254,95" fill="#fbbf24"/>
                    <g transform="translate(95, 74)">
                        <circle cx="0" cy="12" r="12" fill="#fbbf24"/>
                        <path d="M -12 38 Q 0 24 12 38 L 12 68 L -12 68 Z" fill="#d97706"/>
                        <text x="0" y="86" fill="#fde68a" font-size="11" font-weight="900" text-anchor="middle">Taleren står i NU</text>
                    </g>
                    <g transform="translate(142, 28)">
                        <rect x="0" y="0" width="92" height="102" rx="8" fill="#f8fafc" stroke="#fbbf24" stroke-width="3">
                            <animate attributeName="stroke-width" values="2.5;4.5;2.5" dur="1.5s" repeatCount="infinite"/>
                        </rect>
                        <rect x="8" y="9" width="76" height="62" rx="4" fill="#0f172a"/>
                        <text x="46" y="36" fill="#fbbf24" font-size="10.5" font-weight="900" text-anchor="middle">POLAROID</text>
                        <text x="46" y="54" fill="#4ade80" font-size="10.5" font-weight="900" text-anchor="middle">STATUS NU!</text>
                        <text x="46" y="88" fill="#0f172a" font-size="10.5" font-weight="900" text-anchor="middle">HAR / ER</text>
                    </g>
                </svg>
            `;
        } else {
            return `
                <svg viewBox="0 0 600 175" style="${svgStyle}">
                    <line x1="30" y1="145" x2="570" y2="145" stroke="#334155" stroke-width="2.5"/>
                    <g transform="translate(75, 80)" opacity="0.55">
                        <circle cx="0" cy="10" r="10" fill="#94a3b8"/>
                        <path d="M -10 34 Q 0 22 10 34 L 10 62 L -10 62 Z" fill="#64748b"/>
                        <text x="0" y="78" fill="#94a3b8" font-size="10" font-weight="700" text-anchor="middle">NU</text>
                    </g>
                    <g transform="translate(300, 48)">
                        <rect x="-68" y="0" width="136" height="84" rx="12" fill="rgba(192, 132, 252, 0.16)" stroke="#c084fc" stroke-width="2.5"/>
                        <text x="0" y="28" fill="#e9d5ff" font-size="10.5" font-weight="900" text-anchor="middle">DATIDS-ANKER</text>
                        <text x="0" y="50" fill="#ffffff" font-size="11.5" font-weight="900" text-anchor="middle">"Da jeg kom..."</text>
                        <text x="0" y="70" fill="#c084fc" font-size="10" font-weight="800" text-anchor="middle">(Polaroid dengang)</text>
                    </g>
                    <path d="M 495 92 Q 430 55 372 86" fill="none" stroke="#c084fc" stroke-width="3.5" stroke-dasharray="9 5">
                        <animate attributeName="stroke-dashoffset" from="0" to="28" dur="0.85s" repeatCount="infinite"/>
                    </path>
                    <g transform="translate(510, 62)">
                        <circle cx="0" cy="30" r="34" fill="rgba(192,132,252,0.12)" stroke="#c084fc" stroke-width="2" stroke-dasharray="5 4"/>
                        <text x="0" y="26" fill="#e9d5ff" font-size="10" font-weight="900" text-anchor="middle">FØR DET:</text>
                        <text x="0" y="42" fill="#ffffff" font-size="10" font-weight="800" text-anchor="middle">havde / var</text>
                    </g>
                </svg>
            `;
        }
    }

    let diagramVisualMode = 'lines'; // 'lines' | 'scenes'
    function renderCurrent4LinesOrScene(activeTense) {
        return diagramVisualMode === 'scenes'
            ? renderAnimatedCameraSvg(activeTense)
            : renderStatic4LinesSvg(activeTense);
    }

    // Tabs
    const tabs = [
        { id: 'aha', label: '1. Overblik & eksempler' },
        { id: 'kamera', label: '2. Vælg den rigtige tid (6)' },
        { id: 'sporhunde', label: '3. Find tidsordet (6)' },
        { id: 'duel', label: '4. Se forskellen (4)' }
    ];

    let currentTab = (extraData && extraData.subPath && tabs.some(t => t.id === extraData.subPath))
        ? extraData.subPath
        : 'aha';

    const nav = document.createElement('div');
    nav.className = 'vt4-tabs-nav';
    viewContainer.appendChild(nav);

    const tabContent = document.createElement('div');
    viewContainer.appendChild(tabContent);

    function switchTab(tabId) {
        currentTab = tabId;
        const lang = getLang();
        if (!(extraData && extraData.isEmbedded)) {
            history.pushState(null, '', `#/${lang}/verber_tider_4/${tabId}`);
        }
        nav.innerHTML = '';
        tabs.forEach(t => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = `vt4-pill ${currentTab === t.id ? 'active' : ''}`;
            b.textContent = t.label;
            b.onclick = () => switchTab(t.id);
            nav.appendChild(b);
        });

        tabContent.innerHTML = '';
        if (tabId === 'aha') renderTabAha(tabContent);
        else if (tabId === 'kamera') renderTabKamera(tabContent);
        else if (tabId === 'sporhunde') renderTabSporhunde(tabContent);
        else if (tabId === 'duel') renderTabDuel(tabContent);
    }

    // =========================================================================
    // FANE 1: OVERBLIK & EKSEMPLER (med skjult ? Hvorfor? som default)
    // =========================================================================
    function renderTabAha(parent) {
        let selTense = 'foernutid';
        let showWhy = false;
        let selPairIdx = 0;

        const TENSE_INFO = {
            nutid: {
                badge: '1. Nu (Nutid) · Sker lige nu eller som vane',
                color: '#38bdf8',
                metaphor: 'Tæt på her og nu',
                rule: 'Brug nutid om det, der sker lige nu, eller noget du plejer at gøre. I en butik kan nutid (»Hvad vil du have?«) dog lyde lidt hårdt.',
                examples: ['Malerne maler huset lige nu.', 'Jeg bor i Danmark.', 'Hvad vil du have? (Meget direkte)']
            },
            datid: {
                badge: '2. Før (Datid) · Fortid eller høflig afstand',
                color: '#f87171',
                metaphor: 'Fortids-film eller høflig form',
                rule: 'Brug datid: 1) Når du fortæller om noget i fortiden (»i går«), 2) Når noget er slut (»boede i 10 år«), eller 3) Når du vil spørge høfligt (»Var der andet?«).',
                examples: ['Først gik han ind, og så så han et brev.', 'Helle boede i København i 10 år.', 'Var der andet? / Hvad ville du have?']
            },
            foernutid: {
                badge: '3. Bro til nu (Førnutid · har / er)',
                color: '#fbbf24',
                metaphor: 'Vigtigt for situationen lige nu',
                rule: 'Brug førnutid, når noget skete før, men resultatet gælder LIGE NU - eller når noget startede før og stadig fortsætter i dag.',
                examples: ['Jeg har tabt mine nøgler!', 'Bussen er kørt!', 'Helle har boet i København i 10 år.']
            },
            foerdatid: {
                badge: '4. Før-før (Førdatid · havde / var)',
                color: '#c084fc',
                metaphor: 'Før fortiden',
                rule: 'Brug førdatid, når noget allerede var sket FØR et tidspunkt i fortiden (»Da jeg kom, var bussen kørt«).',
                examples: ['Da jeg nåede stoppestedet, var bussen kørt.', 'Han kunne ikke komme ind, for han havde tabt sine nøgler.']
            }
        };

        const PAIRS = [
            {
                title: '1. Brillerne',
                a: 'Han har tabt sine briller.',
                aTag: 'Bro til nu (Førnutid)',
                aDesc: 'Han mangler dem lige nu!',
                b: 'Han tabte sine briller.',
                bTag: 'Afsluttet før (Datid)',
                bDesc: 'Det skete dengang - måske fandt han dem igen.'
            },
            {
                title: '2. Bopæl i 10 år',
                a: 'Helle har boet i København i 10 år.',
                aTag: 'Bro til nu (Førnutid)',
                aDesc: 'Hun bor stadig i København i dag.',
                b: 'Helle boede i København i 10 år.',
                bTag: 'Afsluttet før (Datid)',
                bDesc: 'Det er slut - nu bor hun i en anden by.'
            },
            {
                title: '3. I butikken',
                a: 'Hvad vil du have?',
                aTag: 'Nu (Direkte)',
                aDesc: 'Meget direkte - kan lyde lidt hårdt.',
                b: 'Hvad ville du have? / Var der andet?',
                bTag: 'Afstand (Høflig datid)',
                bDesc: 'Venligt og høfligt over for kunden.'
            }
        ];

        const wrap = document.createElement('div');
        parent.appendChild(wrap);

        function draw() {
            const info = TENSE_INFO[selTense];
            const pair = PAIRS[selPairIdx];

            wrap.innerHTML = `
                <!-- TRIN 1: DIAGRAM -->
                <div class="vt4-card">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.8rem;">
                        <div>
                            <span style="font-size:0.72rem; font-weight:800; color:${info.color}; text-transform:uppercase; letter-spacing:0.06em;">Trin 1 · Klik på de 4 tider</span>
                            <h2 style="margin:0.15rem 0 0; font-size:1.22rem; font-weight:800; color:#f8fafc;">${info.badge}</h2>
                        </div>
                        <div style="display:flex; gap:0.4rem; flex-wrap:wrap; align-items:center;">
                            <button type="button" class="vt4-pill" id="vt4-toggle-vmode" style="padding:0.32rem 0.72rem; font-size:0.76rem;">
                                ${diagramVisualMode === 'scenes' ? 'Vis linjer' : 'Vis animation'}
                            </button>
                            <button type="button" class="vt4-pill" id="vt4-aha-why" style="padding:0.32rem 0.72rem; font-size:0.76rem; border-color:rgba(251,191,36,0.4); color:#fde68a;">
                                ${showWhy ? 'Skjul regel' : '? Hvorfor?'}
                            </button>
                        </div>
                    </div>

                    <div style="display:flex; gap:0.4rem; flex-wrap:wrap; margin-bottom:0.8rem;">
                        ${[
                            { k: 'nutid', l: '1. Nu (Nutid)', c: '#38bdf8' },
                            { k: 'datid', l: '2. Før (Datid)', c: '#f87171' },
                            { k: 'foernutid', l: '3. Bro til nu (har/er)', c: '#fbbf24' },
                            { k: 'foerdatid', l: '4. Før-før (havde/var)', c: '#c084fc' }
                        ].map(b => `
                            <button type="button" class="vt4-pill ${selTense === b.k ? 'active' : ''}" data-tense-click="${b.k}">
                                ${b.l}
                            </button>
                        `).join('')}
                    </div>

                    <div class="vt4-diagram-wrap">
                        ${renderCurrent4LinesOrScene(selTense)}
                    </div>

                    <div style="margin-top:0.85rem; background:#0f141b; border:1px solid rgba(203,213,225,0.12); border-left:3px solid ${info.color}; border-radius:10px; padding:0.75rem 0.95rem;">
                        <div style="display:flex; gap:0.45rem; flex-wrap:wrap; align-items:center;">
                            ${info.examples.map(ex => `
                                <button type="button" class="vt4-pill" data-speak-ex="${ex}" style="padding:0.32rem 0.72rem; font-size:0.84rem;">
                                    ${audioSvg} <span>»${ex}«</span>
                                </button>
                            `).join('')}
                        </div>
                        ${showWhy ? `
                            <div style="margin-top:0.7rem; padding-top:0.65rem; border-top:1px solid rgba(203,213,225,0.12); font-size:0.88rem; color:#cbd5e1; line-height:1.5;">
                                <strong style="color:${info.color};">${info.metaphor}:</strong> ${info.rule}
                            </div>
                        ` : ''}
                    </div>
                </div>

                <!-- TRIN 2: TIDSORD SOM HJÆLPER -->
                <div class="vt4-card">
                    <span style="font-size:0.72rem; font-weight:800; color:#7ec4ce; text-transform:uppercase; letter-spacing:0.06em;">Trin 2 · Tidsordene i sætningen</span>
                    <h2 style="margin:0.15rem 0 0.8rem; font-size:1.2rem; font-weight:800; color:#f8fafc;">Hvilke tidsord hører til Før (Datid) og Bro til nu (Førnutid)?</h2>
                    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(290px, 1fr)); gap:0.85rem;">
                        <div style="background:#0f141b; border:1px solid rgba(203,213,225,0.12); border-left:3px solid #f87171; border-radius:12px; padding:0.9rem 1rem;">
                            <div style="font-size:0.76rem; font-weight:800; color:#fca5a5; text-transform:uppercase;">Fast tid i fortiden → Datid</div>
                            <p style="font-size:0.83rem; color:#94a3b8; margin:0.25rem 0 0.6rem;">Tiden er helt afsluttet:</p>
                            <div style="display:flex; gap:0.38rem; flex-wrap:wrap;">
                                ${['i går', 'i morges', 'da jeg var barn', 'for tre dage siden', 'i 1998', 'kl. 14.00'].map(w => `
                                    <span style="background:#1a212b; border:1px solid rgba(248,113,113,0.3); color:#e2e8f0; padding:0.25rem 0.6rem; border-radius:8px; font-size:0.8rem; font-weight:700;">${w}</span>
                                `).join('')}
                            </div>
                        </div>
                        <div style="background:#0f141b; border:1px solid rgba(203,213,225,0.12); border-left:3px solid #fbbf24; border-radius:12px; padding:0.9rem 1rem;">
                            <div style="font-size:0.76rem; font-weight:800; color:#fde68a; text-transform:uppercase;">Rækker op til nu → Førnutid (har / er)</div>
                            <p style="font-size:0.83rem; color:#94a3b8; margin:0.25rem 0 0.6rem;">Det handler om i dag eller indtil nu:</p>
                            <div style="display:flex; gap:0.38rem; flex-wrap:wrap;">
                                ${['i dag', 'i år', 'allerede', 'lige', 'i mange år (og stadig)', 'aldrig / nogensinde'].map(w => `
                                    <span style="background:#1a212b; border:1px solid rgba(251,191,36,0.3); color:#e2e8f0; padding:0.25rem 0.6rem; border-radius:8px; font-size:0.8rem; font-weight:700;">${w}</span>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                </div>

                <!-- TRIN 3: SAMMENLIGN TO SÆTNINGER -->
                <div class="vt4-card" style="margin-bottom:0;">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.8rem;">
                        <div>
                            <span style="font-size:0.72rem; font-weight:800; color:#4ade80; text-transform:uppercase; letter-spacing:0.06em;">Trin 3 · Se forskellen på betydningen</span>
                            <h2 style="margin:0.15rem 0 0; font-size:1.2rem; font-weight:800; color:#f8fafc;">To næsten ens sætninger - forskellig betydning</h2>
                        </div>
                        <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
                            ${PAIRS.map((p, idx) => `
                                <button type="button" class="vt4-pill ${selPairIdx === idx ? 'active' : ''}" data-pair-idx="${idx}" style="padding:0.32rem 0.72rem; font-size:0.78rem;">
                                    ${p.title}
                                </button>
                            `).join('')}
                        </div>
                    </div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(290px, 1fr)); gap:0.85rem;">
                        <div style="background:#0f141b; border:1px solid rgba(203,213,225,0.12); border-left:3px solid #fbbf24; border-radius:12px; padding:0.9rem 1rem;">
                            <div style="font-size:0.72rem; font-weight:800; color:#fde68a; text-transform:uppercase;">${pair.aTag}</div>
                            <div style="font-size:1.06rem; font-weight:800; color:#f8fafc; margin:0.28rem 0;">»${pair.a}«</div>
                            <div style="font-size:0.85rem; color:#94a3b8;">→ ${pair.aDesc}</div>
                        </div>
                        <div style="background:#0f141b; border:1px solid rgba(203,213,225,0.12); border-left:3px solid #f87171; border-radius:12px; padding:0.9rem 1rem;">
                            <div style="font-size:0.72rem; font-weight:800; color:#fca5a5; text-transform:uppercase;">${pair.bTag}</div>
                            <div style="font-size:1.06rem; font-weight:800; color:#f8fafc; margin:0.28rem 0;">»${pair.b}«</div>
                            <div style="font-size:0.85rem; color:#94a3b8;">→ ${pair.bDesc}</div>
                        </div>
                    </div>
                </div>
            `;

            const vToggle = wrap.querySelector('#vt4-toggle-vmode');
            if (vToggle) vToggle.onclick = () => { diagramVisualMode = diagramVisualMode === 'lines' ? 'scenes' : 'lines'; draw(); };
            const whyBtn = wrap.querySelector('#vt4-aha-why');
            if (whyBtn) whyBtn.onclick = () => { showWhy = !showWhy; draw(); };
            wrap.querySelectorAll('[data-tense-click]').forEach(el => {
                el.onclick = () => { selTense = el.dataset.tenseClick; draw(); };
            });
            wrap.querySelectorAll('[data-pair-idx]').forEach(el => {
                el.onclick = () => { selPairIdx = Number(el.dataset.pairIdx); draw(); };
            });
            wrap.querySelectorAll('[data-speak-ex]').forEach(el => {
                el.onclick = () => speakDanish(el.dataset.speakEx);
            });
        }

        draw();
    }

    // =========================================================================
    // FANE 2: VÆLG DEN RIGTIGE TID (1 opgave ad gangen · nul svar-læk · error-mirroring)
    // =========================================================================
    function renderTabKamera(parent) {
        const QUESTIONS = [
            {
                situation: 'Du står foran din låste dør og kan ikke finde dine nøgler:',
                sentence: 'Jeg kan ikke komme ind, for jeg ____ mine nøgler!',
                speak: 'Jeg kan ikke komme ind, for jeg har tabt mine nøgler!',
                options: [
                    { text: 'har tabt', tense: 'foernutid', correct: true },
                    { text: 'tabte', tense: 'datid', correct: false }
                ],
                targetTense: 'foernutid',
                explain: 'Du står ved døren LIGE NU uden nøgler - resultatet gælder nu → førnutid (har tabt).'
            },
            {
                situation: 'Du arbejder i et bageri og vil spørge kunden høfligt:',
                sentence: 'Værsgo, her er rugbrødet. ____ der andet?',
                speak: 'Værsgo, her er rugbrødet. Var der andet?',
                options: [
                    { text: 'Er', tense: 'nutid', correct: false },
                    { text: 'Var', tense: 'datid', correct: true }
                ],
                targetTense: 'datid',
                explain: 'På dansk bruger vi datid (»Var der andet? / Hvad ville du have?«) for at lyde venlige og høflige.'
            },
            {
                situation: 'Du fortæller om noget, der skete i går på gaden:',
                sentence: 'Først åbnede han døren, så kiggede han ud, og pludselig ____ han en mand.',
                speak: 'Først åbnede han døren, så kiggede han ud, og pludselig så han en mand.',
                options: [
                    { text: 'har set', tense: 'foernutid', correct: false },
                    { text: 'så', tense: 'datid', correct: true }
                ],
                targetTense: 'datid',
                explain: 'Når du fortæller en afsluttet historie i fortiden (»Først…, så…«), bruger du datid (så).'
            },
            {
                situation: 'En kollega spørger, om du vil have kaffe. Du siger pænt nej tak:',
                sentence: 'Nej tak, jeg ____ lige kaffe.',
                speak: 'Nej tak, jeg har lige drukket kaffe.',
                options: [
                    { text: 'har drukket', tense: 'foernutid', correct: true },
                    { text: 'drak', tense: 'datid', correct: false }
                ],
                targetTense: 'foernutid',
                explain: 'Det betyder: »Jeg behøver ikke kaffe lige nu« - bro til nutiden → førnutid (har drukket).'
            },
            {
                situation: 'Du kom for sent til toget i morges:',
                sentence: 'Da jeg kom ned på perronen, ____ toget allerede.',
                speak: 'Da jeg kom ned på perronen, var toget allerede kørt.',
                options: [
                    { text: 'er kørt', tense: 'foernutid', correct: false },
                    { text: 'var kørt', tense: 'foerdatid', correct: true }
                ],
                targetTense: 'foerdatid',
                explain: 'Toget kørte FØR du kom derhen i morges → før-før / førdatid (var kørt).'
            },
            {
                situation: 'Du kigger ud ad vinduet lige nu:',
                sentence: 'Se! Naboen ____ sin nye bil ude på vejen.',
                speak: 'Se! Naboen vasker sin nye bil ude på vejen.',
                options: [
                    { text: 'vasker', tense: 'nutid', correct: true },
                    { text: 'har vasket', tense: 'foernutid', correct: false }
                ],
                targetTense: 'nutid',
                explain: '»Se!« viser, at han er midt i det lige nu → nutid (vasker).'
            }
        ];

        let qIdx = 0;
        let choice = null;
        let score = 0;
        let done = false;
        let activeDiagramTense = 'foernutid';
        let shouldFlash = false;

        const wrap = document.createElement('div');
        parent.appendChild(wrap);

        function draw() {
            if (done) {
                wrap.innerHTML = `
                    <div class="vt4-card" style="border-color:rgba(74,222,128,0.4);">
                        <div class="vt4-q-meta">
                            <span style="color:#86efac; text-transform:uppercase;">Øvelse gennemført</span>
                            <span>${score} / ${QUESTIONS.length} rigtige</span>
                        </div>
                        <p style="margin:0 0 0.85rem; color:#e2e8f0; font-size:0.94rem;">Godt gået! Du kan nu mærke forskellen på de 4 tider ud fra selve situationen.</p>
                        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                            <button type="button" class="vt4-pill" id="vt4-k-retry">Prøv igen ↻</button>
                            <button type="button" class="vt4-pill primary" id="vt4-k-next-tab">Videre til: Find tidsordet →</button>
                        </div>
                    </div>
                `;
                wrap.querySelector('#vt4-k-retry').onclick = () => { qIdx = 0; choice = null; score = 0; done = false; draw(); };
                wrap.querySelector('#vt4-k-next-tab').onclick = () => switchTab('sporhunde');
                return;
            }

            const q = QUESTIONS[qIdx];
            const isAnswered = choice !== null;
            const isOk = isAnswered && q.options[choice].correct;
            const correctOpt = q.options.find(o => o.correct);
            const displaySent = isAnswered
                ? q.sentence.replace('____', `<strong style="color:#4ade80; text-decoration:underline; text-underline-offset:3px;">${correctOpt.text}</strong>`)
                : q.sentence.replace('____', `<span style="display:inline-block; min-width:4.5rem; border-bottom:2px solid #38bdf8; color:#7dd3fc; text-align:center;">____</span>`);

            wrap.innerHTML = `
                <div class="vt4-card">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem; margin-bottom:0.55rem;">
                        <span style="font-size:0.72rem; font-weight:800; color:#7ec4ce; text-transform:uppercase; letter-spacing:0.06em;">
                            ${isAnswered ? (isOk ? 'Tidsdiagrammet bekræfter dit valg' : 'Se den rigtige tidslinje i diagrammet') : 'Tidsdiagram · Svar herunder for at se tidslinjen'}
                        </span>
                    </div>
                    <div class="vt4-diagram-wrap ${shouldFlash ? 'vt4-flash' : ''}" id="vt4-k-diag">
                        ${renderStatic4LinesSvg(activeDiagramTense)}
                    </div>
                </div>

                <div class="vt4-card" style="margin-bottom:0;">
                    <div class="vt4-q-box">
                        <div class="vt4-q-meta">
                            <span style="color:#fbbf24; text-transform:uppercase; letter-spacing:0.05em;">Vælg den rigtige tid</span>
                            <span>${qIdx + 1} / ${QUESTIONS.length}</span>
                        </div>
                        <div style="font-size:0.88rem; color:#94a3b8; margin-bottom:0.4rem;">${q.situation}</div>
                        <div style="font-size:1.12rem; font-weight:800; color:#f8fafc; margin-bottom:0.9rem; line-height:1.5;">»${displaySent}«</div>
                        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:0.55rem;">
                            ${q.options.map((opt, oIdx) => {
                                let cls = 'vt4-opt-btn';
                                if (isAnswered) {
                                    if (opt.correct) cls += ' correct';
                                    else if (choice === oIdx) cls += ' wrong';
                                }
                                return `<button type="button" class="${cls}" data-k-opt="${oIdx}" ${isAnswered ? 'disabled' : ''}>${opt.text}</button>`;
                            }).join('')}
                        </div>
                        ${isAnswered ? `
                            <div style="margin-top:0.85rem; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.55rem; font-size:0.88rem; color:${isOk ? '#86efac' : '#fde68a'};">
                                <span>${isOk ? '✓ Præcis! ' : ''}${q.explain}</span>
                                <div style="display:flex; gap:0.45rem; align-items:center;">
                                    <button type="button" class="vt4-pill" id="vt4-k-speak">${audioSvg} <span>Lyt</span></button>
                                    <button type="button" class="vt4-pill primary" id="vt4-k-next">${qIdx < QUESTIONS.length - 1 ? 'Næste →' : 'Se resultat →'}</button>
                                </div>
                            </div>
                        ` : ''}
                    </div>
                </div>
            `;

            shouldFlash = false;

            wrap.querySelectorAll('[data-k-opt]').forEach(btn => {
                btn.onclick = () => {
                    if (choice !== null) return;
                    choice = Number(btn.dataset.kOpt);
                    const pickedCorrect = q.options[choice].correct;
                    if (pickedCorrect) score++;
                    // Error-mirroring: vis altid den rigtige tidslinje, og flash blødt ved fejl
                    activeDiagramTense = q.targetTense;
                    shouldFlash = !pickedCorrect;
                    draw();
                };
            });
            const spkBtn = wrap.querySelector('#vt4-k-speak');
            if (spkBtn) spkBtn.onclick = () => speakDanish(q.speak);
            const nextBtn = wrap.querySelector('#vt4-k-next');
            if (nextBtn) {
                nextBtn.onclick = () => {
                    if (qIdx < QUESTIONS.length - 1) { qIdx++; choice = null; }
                    else { done = true; }
                    draw();
                };
            }
        }

        draw();
    }

    // =========================================================================
    // FANE 3: FIND TIDSORDET (1 opgave ad gangen · nul svar-læk · error-mirroring)
    // =========================================================================
    function renderTabSporhunde(parent) {
        const ITEMS = [
            {
                sent: 'Jeg ____ en ny cykel i går.',
                speak: 'Jeg købte en ny cykel i går.',
                clue: 'i går',
                opts: ['købte', 'har købt'],
                correct: 0,
                tense: 'datid',
                note: '»I går« er helt afsluttet → brug datid (købte).'
            },
            {
                sent: 'Jeg ____ allerede tre kopper kaffe i dag.',
                speak: 'Jeg har allerede drukket tre kopper kaffe i dag.',
                clue: 'allerede … i dag',
                opts: ['drak', 'har drukket'],
                correct: 1,
                tense: 'foernutid',
                note: '»Allerede« og »i dag« tæller op til lige nu → brug førnutid (har drukket).'
            },
            {
                sent: 'Familien ____ til Odense i 1998.',
                speak: 'Familien flyttede til Odense i 1998.',
                clue: 'i 1998',
                opts: ['flyttede', 'er flyttet'],
                correct: 0,
                tense: 'datid',
                note: '»I 1998« er et fast årstal i fortiden → brug datid (flyttede).'
            },
            {
                sent: 'Bussen ____ lige - vi nåede den ikke.',
                speak: 'Bussen er lige kørt - vi nåede den ikke.',
                clue: 'lige',
                opts: ['kørte', 'er kørt'],
                correct: 1,
                tense: 'foernutid',
                note: '»Er lige kørt« viser resultatet her og nu (bussen er væk).'
            },
            {
                sent: 'Da jeg var barn, ____ vi altid ved stranden.',
                speak: 'Da jeg var barn, badede vi altid ved stranden.',
                clue: 'Da jeg var barn',
                opts: ['badede', 'har badet'],
                correct: 0,
                tense: 'datid',
                note: '»Da jeg var barn« er afsluttet fortid → brug datid (badede).'
            },
            {
                sent: 'Jeg ____ aldrig i Japan, men jeg vil gerne derhen.',
                speak: 'Jeg har aldrig været i Japan, men jeg vil gerne derhen.',
                clue: 'aldrig',
                opts: ['var', 'har været'],
                correct: 1,
                tense: 'foernutid',
                note: '»Aldrig« handler om hele dit liv indtil i dag → brug førnutid (har været).'
            }
        ];

        let sIdx = 0;
        let picked = null;
        let score = 0;
        let done = false;
        let activeTense = 'datid';
        let shouldFlash = false;

        const wrap = document.createElement('div');
        parent.appendChild(wrap);

        function draw() {
            if (done) {
                wrap.innerHTML = `
                    <div class="vt4-card" style="border-color:rgba(74,222,128,0.4);">
                        <div class="vt4-q-meta">
                            <span style="color:#86efac; text-transform:uppercase;">Tidsord-banen gennemført</span>
                            <span>${score} / ${ITEMS.length} rigtige</span>
                        </div>
                        <p style="margin:0 0 0.85rem; color:#e2e8f0; font-size:0.94rem;">Du kan nu bruge tidsordene som sikker ledetråd mellem datid og førnutid.</p>
                        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                            <button type="button" class="vt4-pill" id="vt4-s-retry">Prøv igen ↻</button>
                            <button type="button" class="vt4-pill primary" id="vt4-s-next-tab">Videre til: Se forskellen →</button>
                        </div>
                    </div>
                `;
                wrap.querySelector('#vt4-s-retry').onclick = () => { sIdx = 0; picked = null; score = 0; done = false; draw(); };
                wrap.querySelector('#vt4-s-next-tab').onclick = () => switchTab('duel');
                return;
            }

            const it = ITEMS[sIdx];
            const isAnswered = picked !== null;
            const isOk = isAnswered && picked === it.correct;
            const displaySent = isAnswered
                ? it.sent.replace('____', `<strong style="color:#4ade80; text-decoration:underline; text-underline-offset:3px;">${it.opts[it.correct]}</strong>`)
                : it.sent.replace('____', `<span style="display:inline-block; min-width:4.5rem; border-bottom:2px solid #38bdf8; color:#7dd3fc; text-align:center;">____</span>`);

            wrap.innerHTML = `
                <div class="vt4-card">
                    <div style="font-size:0.72rem; font-weight:800; color:#7ec4ce; text-transform:uppercase; letter-spacing:0.06em; margin-bottom:0.5rem;">
                        ${isAnswered ? (isOk ? 'Tidsdiagrammet bekræfter dit valg' : 'Se den rigtige tidslinje i diagrammet') : 'Kig på tidsordet i sætningen'}
                    </div>
                    <div class="vt4-diagram-wrap ${shouldFlash ? 'vt4-flash' : ''}">
                        ${renderStatic4LinesSvg(activeTense)}
                    </div>
                </div>

                <div class="vt4-card" style="margin-bottom:0;">
                    <div class="vt4-q-box">
                        <div class="vt4-q-meta">
                            <span style="background:rgba(251,191,36,0.14); border:1px solid rgba(251,191,36,0.4); color:#fde68a; padding:0.18rem 0.6rem; border-radius:999px;">
                                Tidsord: »${it.clue}«
                            </span>
                            <span>${sIdx + 1} / ${ITEMS.length}</span>
                        </div>
                        <div style="font-size:1.12rem; font-weight:800; color:#f8fafc; margin-bottom:0.9rem; line-height:1.5;">»${displaySent}«</div>
                        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:0.55rem;">
                            ${it.opts.map((o, oIdx) => {
                                let cls = 'vt4-opt-btn';
                                if (isAnswered) {
                                    if (oIdx === it.correct) cls += ' correct';
                                    else if (picked === oIdx) cls += ' wrong';
                                }
                                return `<button type="button" class="${cls}" data-so="${oIdx}" ${isAnswered ? 'disabled' : ''}>${o}</button>`;
                            }).join('')}
                        </div>
                        ${isAnswered ? `
                            <div style="margin-top:0.85rem; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.55rem; font-size:0.88rem; color:${isOk ? '#86efac' : '#fde68a'};">
                                <span>${isOk ? '✓ Præcis! ' : ''}${it.note}</span>
                                <div style="display:flex; gap:0.45rem; align-items:center;">
                                    <button type="button" class="vt4-pill" id="vt4-s-speak">${audioSvg} <span>Lyt</span></button>
                                    <button type="button" class="vt4-pill primary" id="vt4-s-next">${sIdx < ITEMS.length - 1 ? 'Næste →' : 'Se resultat →'}</button>
                                </div>
                            </div>
                        ` : ''}
                    </div>
                </div>
            `;

            shouldFlash = false;

            wrap.querySelectorAll('[data-so]').forEach(b => {
                b.onclick = () => {
                    if (picked !== null) return;
                    picked = Number(b.dataset.so);
                    const ok = picked === it.correct;
                    if (ok) score++;
                    activeTense = it.tense;
                    shouldFlash = !ok;
                    draw();
                };
            });
            const spkBtn = wrap.querySelector('#vt4-s-speak');
            if (spkBtn) spkBtn.onclick = () => speakDanish(it.speak);
            const nextBtn = wrap.querySelector('#vt4-s-next');
            if (nextBtn) {
                nextBtn.onclick = () => {
                    if (sIdx < ITEMS.length - 1) { sIdx++; picked = null; }
                    else { done = true; }
                    draw();
                };
            }
        }

        draw();
    }

    // =========================================================================
    // FANE 4: SE FORSKELLEN (4 minimale par · 1 ad gangen + overgangsbro til Del 2)
    // =========================================================================
    function renderTabDuel(parent) {
        const DUELS = [
            {
                prompt: 'Hvilken sætning betyder, at Helle STADIG bor i København i dag?',
                targetTense: 'foernutid',
                opts: [
                    { text: '»Helle boede i København i 10 år.«', ok: false, why: 'Datid = det er slut (hun bor der ikke længere).' },
                    { text: '»Helle har boet i København i 10 år.«', ok: true, why: 'Førnutid (har boet) bygger bro til nu - hun bor der stadig.' }
                ]
            },
            {
                prompt: 'Hvilken sætning betyder, at manden mangler sine briller LIGE NU?',
                targetTense: 'foernutid',
                opts: [
                    { text: '»Han har tabt sine briller.«', ok: true, why: 'Førnutid viser resultatet lige nu (han kan ikke se).' },
                    { text: '»Han tabte sine briller.«', ok: false, why: 'Datid fortæller kun om dengang - måske fandt han dem igen.' }
                ]
            },
            {
                prompt: 'Hvilken sætning lyder mest HØFLIG i en butik?',
                targetTense: 'datid',
                opts: [
                    { text: '»Hvad vil du have?«', ok: false, why: 'Nutid lyder her meget direkte og lidt hårdt.' },
                    { text: '»Hvad ville du have? / Var der andet?«', ok: true, why: 'Datid skaber venlig, høflig afstand på dansk.' }
                ]
            },
            {
                prompt: 'Hvilken sætning betyder, at han allerede var VÆK, da jeg kom?',
                targetTense: 'foerdatid',
                opts: [
                    { text: '»Da jeg kom, gik han.«', ok: false, why: 'Her gik han i samme øjeblik, som jeg kom.' },
                    { text: '»Da jeg kom, var han gået.«', ok: true, why: 'Førdatid (var gået) betyder, at han gik FØR jeg kom.' }
                ]
            }
        ];

        let dIdx = 0;
        let chosen = null;
        let score = 0;
        let done = false;
        let activeTense = 'foernutid';
        let shouldFlash = false;

        const wrap = document.createElement('div');
        parent.appendChild(wrap);

        function draw() {
            if (done) {
                wrap.innerHTML = `
                    <div class="vt4-card" style="border-color:rgba(74,222,128,0.4);">
                        <div class="vt4-q-meta">
                            <span style="color:#86efac; text-transform:uppercase;">Del 1 gennemført · De 4 tider</span>
                            <span>${score} / ${DUELS.length} rigtige</span>
                        </div>
                        <p style="margin:0 0 0.85rem; color:#e2e8f0; font-size:0.94rem;">
                            Du kan nu se, hvordan tiden ændrer betydningen. Næste skridt er at mærke forskellen på <strong>har</strong> og <strong>er</strong> i førnutid.
                        </p>
                        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                            <button type="button" class="vt4-pill" id="vt4-d-retry">Prøv igen ↻</button>
                            <button type="button" class="vt4-pill primary" id="vt4-d-next-part">Næste del: 2. Har eller er? →</button>
                        </div>
                    </div>
                `;
                wrap.querySelector('#vt4-d-retry').onclick = () => { dIdx = 0; chosen = null; score = 0; done = false; draw(); };
                wrap.querySelector('#vt4-d-next-part').onclick = () => navigateFn('verber_har_er');
                return;
            }

            const d = DUELS[dIdx];
            const isAnswered = chosen !== null;
            const isOk = isAnswered && d.opts[chosen].ok;

            wrap.innerHTML = `
                <div class="vt4-card">
                    <div class="vt4-diagram-wrap ${shouldFlash ? 'vt4-flash' : ''}">
                        ${renderStatic4LinesSvg(activeTense)}
                    </div>
                </div>

                <div class="vt4-card" style="margin-bottom:0;">
                    <div class="vt4-q-box">
                        <div class="vt4-q-meta">
                            <span style="color:#4ade80; text-transform:uppercase; letter-spacing:0.05em;">Se forskellen · Vælg sætningen der passer</span>
                            <span>${dIdx + 1} / ${DUELS.length}</span>
                        </div>
                        <div style="font-size:1.06rem; font-weight:800; color:#f8fafc; margin-bottom:0.9rem;">${d.prompt}</div>
                        <div style="display:flex; flex-direction:column; gap:0.55rem;">
                            ${d.opts.map((o, oIdx) => {
                                let cls = 'vt4-opt-btn';
                                if (isAnswered) {
                                    if (o.ok) cls += ' correct';
                                    else if (chosen === oIdx) cls += ' wrong';
                                }
                                return `<button type="button" class="${cls}" data-do="${oIdx}" ${isAnswered ? 'disabled' : ''}>${o.text}</button>`;
                            }).join('')}
                        </div>
                        ${isAnswered ? `
                            <div style="margin-top:0.85rem; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.55rem; font-size:0.88rem; color:${isOk ? '#86efac' : '#fde68a'};">
                                <span>${isOk ? '✓ Præcis! ' : ''}${d.opts[chosen].why}</span>
                                <button type="button" class="vt4-pill primary" id="vt4-d-next">${dIdx < DUELS.length - 1 ? 'Næste →' : 'Se resultat →'}</button>
                            </div>
                        ` : ''}
                    </div>
                </div>
            `;

            shouldFlash = false;

            wrap.querySelectorAll('[data-do]').forEach(b => {
                b.onclick = () => {
                    if (chosen !== null) return;
                    chosen = Number(b.dataset.do);
                    const ok = d.opts[chosen].ok;
                    if (ok) score++;
                    activeTense = d.targetTense;
                    shouldFlash = !ok;
                    draw();
                };
            });
            const nextBtn = wrap.querySelector('#vt4-d-next');
            if (nextBtn) {
                nextBtn.onclick = () => {
                    if (dIdx < DUELS.length - 1) { dIdx++; chosen = null; }
                    else { done = true; }
                    draw();
                };
            }
        }

        draw();
    }

    switchTab(currentTab);
    container.appendChild(viewContainer);
}
