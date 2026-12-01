import { getLang } from '../utils/i18n.js';
import { getJuletraeetT, RTL_LANGS } from '../utils/juletraeet_translations.js';

/**
 * SangJuletraeetPyntView.js
 * Pædagogisk og interaktiv sang- og julekultur-flade for:
 * "Juletræet med sin pynt" (Tekst: Mogens Lorentzen, 1939 · Melodi: Egil Harder, 1940)
 *
 * Opbygget efter samme forlæg og grafiske stil som SangGodmorgenLilleLandView.js:
 * - 6 monokrome SVG-faner under hinanden (nul farvede emojis)
 * - Fane 1: Interaktivt vrimlebillede med 12 jule-pegefelter + kategorifilter + skjul/vis pegefelter
 * - Fane 2: Sangens nøgleudtryk, vers og udtalerytme (normal & langsom oplæsning)
 * - Fane 3: Ord-detektiv (billedjagt direkte på vrimlebilledet)
 * - Fane 4: Sætningsbygger & Puslespil (julesætninger + V2-ordstilling)
 * - Fane 5: Dansk julekultur & Parring (par pynt/tradition med betydning)
 * - Fane 6: Samtale & Svarbygger: Din december og vinterfest
 */
export function renderSangJuletraeetPyntView(container, navigateFn, extraData = {}) {
    const lang = getLang();
    const t = getJuletraeetT(lang);
    const isRtl = RTL_LANGS.has(lang);
    const dirAttr = isRtl ? 'dir="rtl"' : '';
    container.innerHTML = '';

    let activeSpeechBtn = null;

    function speakDanish(text, btnElement = null, rate = 0.88) {
        if (!('speechSynthesis' in window) || !text) return;
        window.speechSynthesis.cancel();
        if (activeSpeechBtn) {
            activeSpeechBtn.classList.remove('speaking-active');
            activeSpeechBtn = null;
        }
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'da-DK';
        utterance.rate = rate;
        if (btnElement) {
            activeSpeechBtn = btnElement;
            btnElement.classList.add('speaking-active');
        }
        const clearBtn = () => {
            if (activeSpeechBtn) {
                activeSpeechBtn.classList.remove('speaking-active');
                activeSpeechBtn = null;
            }
        };
        utterance.onend = clearBtn;
        utterance.onerror = clearBtn;
        window.speechSynthesis.speak(utterance);
    }

    const viewContainer = document.createElement('div');
    viewContainer.className = 'view-container sang-juletrae-view';

    const style = document.createElement('style');
    style.textContent = `
        .sang-juletrae-view {
            max-width: 1180px;
            margin: 0 auto;
            padding: 1rem 1rem 4rem;
            color: #f8fafc;
            font-family: 'Inter', system-ui, -apple-system, sans-serif;
            box-sizing: border-box;
            width: 100%;
            overflow-x: hidden;
        }
        .sang-juletrae-view [dir="rtl"] {
            text-align: right;
        }
        .sang-juletrae-view .jt-ltr {
            direction: ltr;
            text-align: left;
        }
        .sang-juletrae-view *,
        .sang-juletrae-view *::before,
        .sang-juletrae-view *::after {
            box-sizing: border-box;
        }

        /* Song Switcher Bar */
        .jt-switcher-bar {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin: 0.75rem 0 1.25rem;
            padding: 0.65rem;
            background: rgba(15, 23, 42, 0.7);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 14px;
            align-items: center;
        }
        .jt-switcher-label {
            font-size: 0.8rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #94a3b8;
            padding: 0 0.5rem;
        }
        .jt-switch-pill {
            background: #1e293b;
            color: #cbd5e1;
            border: 1px solid rgba(255, 255, 255, 0.1);
            padding: 0.5rem 0.95rem;
            border-radius: 10px;
            font-weight: 700;
            font-size: 0.86rem;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .jt-switch-pill:hover {
            background: #334155;
            color: #ffffff;
        }
        .jt-switch-pill.active {
            background: linear-gradient(135deg, #0ea5e9, #0284c7);
            color: #ffffff;
            border-color: #38bdf8;
            box-shadow: 0 4px 12px rgba(14, 165, 233, 0.3);
        }

        /* Hero Header */
        .jt-hero {
            text-align: center;
            margin-bottom: 1.4rem;
        }
        .jt-hero-badge {
            display: inline-block;
            background: rgba(56, 189, 248, 0.14);
            border: 1px solid rgba(56, 189, 248, 0.45);
            color: #7dd3fc;
            padding: 0.35rem 1rem;
            border-radius: 999px;
            font-size: 0.82rem;
            font-weight: 800;
            margin-bottom: 0.6rem;
        }
        .jt-hero h1 {
            font-size: clamp(1.75rem, 4vw, 2.45rem);
            font-weight: 900;
            margin: 0 0 0.5rem;
            color: #ffffff;
            letter-spacing: -0.02em;
        }
        .jt-hero p {
            color: #cbd5e1;
            max-width: 740px;
            margin: 0 auto;
            font-size: 1rem;
            line-height: 1.55;
        }

        /* Credit Banner */
        .jt-credit-banner {
            background: rgba(15, 23, 42, 0.72);
            border: 1px solid rgba(148, 163, 184, 0.2);
            border-left: 3px solid #38bdf8;
            border-radius: 12px;
            padding: 0.85rem 1.1rem;
            margin-bottom: 1.35rem;
        }
        .jt-credit-title {
            font-size: 0.9rem;
            font-weight: 800;
            color: #e2e8f0;
            margin-bottom: 0.2rem;
        }
        .jt-credit-sub {
            font-size: 0.83rem;
            color: #94a3b8;
            line-height: 1.45;
        }

        /* Vertical Monochrome Tabs Menu (exact Godmorgen pattern) */
        .jt-tabs-nav {
            display: flex;
            flex-direction: column;
            gap: 0.48rem;
            margin-bottom: 1.5rem;
        }
        .jt-tab-btn {
            display: flex;
            align-items: center;
            gap: 0.7rem;
            width: 100%;
            text-align: left;
            background: rgba(15, 23, 42, 0.75);
            border: 1px solid rgba(255, 255, 255, 0.1);
            color: #cbd5e1;
            padding: 0.78rem 1rem;
            border-radius: 12px;
            font-size: 0.94rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .jt-tab-btn:hover {
            background: rgba(30, 41, 59, 0.9);
            border-color: rgba(56, 189, 248, 0.45);
            color: #ffffff;
        }
        .jt-tab-btn.active {
            background: linear-gradient(135deg, rgba(14, 165, 233, 0.22), rgba(2, 132, 199, 0.16));
            border-color: #38bdf8;
            color: #ffffff;
            box-shadow: 0 4px 16px rgba(14, 165, 233, 0.18);
        }
        .jt-tab-btn .mono-svg-icon {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            color: #7dd3fc;
            flex-shrink: 0;
        }

        /* Panels */
        .jt-panel {
            display: none;
        }
        .jt-panel.active {
            display: block;
        }

        /* Vrimmel Controls + Stage */
        .jt-vrimmel-toolbar {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.6rem;
            margin-bottom: 0.8rem;
        }
        .jt-filter-row {
            display: flex;
            flex-wrap: wrap;
            gap: 0.4rem;
        }
        .jt-filter-btn, .jt-pins-toggle {
            background: #151c28;
            border: 1px solid rgba(203, 213, 225, 0.2);
            color: #cbd5e1;
            border-radius: 999px;
            padding: 0.35rem 0.85rem;
            font-size: 0.8rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.16s ease;
        }
        .jt-filter-btn.active {
            background: #0ea5e9;
            border-color: #38bdf8;
            color: #ffffff;
        }
        .jt-pins-toggle:hover {
            border-color: #38bdf8;
            color: #ffffff;
        }
        .jt-vrimmel-stage {
            position: relative;
            width: 100%;
            border-radius: 16px;
            overflow: hidden;
            border: 1.5px solid rgba(148, 163, 184, 0.25);
            background: #0b1220;
            margin-bottom: 1rem;
        }
        .jt-vrimmel-img {
            display: block;
            width: 100%;
            height: auto;
        }
        .jt-vrimmel-stage.pins-hidden .jt-pin {
            display: none;
        }
        .jt-pin {
            position: absolute;
            transform: translate(-50%, -50%);
            width: 28px;
            height: 28px;
            border-radius: 50%;
            background: rgba(15, 23, 42, 0.88);
            border: 2px solid #38bdf8;
            color: #ffffff;
            font-size: 0.78rem;
            font-weight: 800;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            box-shadow: 0 3px 10px rgba(0, 0, 0, 0.55);
            transition: transform 0.16s ease, background 0.16s ease;
            padding: 0;
        }
        .jt-pin:hover, .jt-pin.active {
            transform: translate(-50%, -50%) scale(1.18);
            background: #0ea5e9;
            border-color: #ffffff;
            z-index: 5;
        }
        .jt-pin.dimmed {
            opacity: 0.22;
        }

        /* Detail Card under Vrimmel */
        .jt-detail-card {
            background: rgba(15, 23, 42, 0.86);
            border: 1px solid rgba(56, 189, 248, 0.35);
            border-radius: 14px;
            padding: 1.1rem 1.25rem;
            margin-bottom: 1.1rem;
        }
        .jt-detail-top {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.6rem;
            margin-bottom: 0.55rem;
        }
        .jt-detail-badge {
            font-size: 0.76rem;
            font-weight: 800;
            color: #7dd3fc;
            background: rgba(56, 189, 248, 0.14);
            border: 1px solid rgba(56, 189, 248, 0.35);
            padding: 0.22rem 0.65rem;
            border-radius: 999px;
        }
        .jt-detail-title {
            font-size: 1.2rem;
            font-weight: 800;
            color: #ffffff;
            margin: 0 0 0.35rem;
        }
        .jt-detail-quote {
            font-size: 0.92rem;
            font-style: italic;
            color: #fde68a;
            margin-bottom: 0.45rem;
        }
        .jt-detail-desc {
            font-size: 0.93rem;
            color: #cbd5e1;
            line-height: 1.55;
            margin: 0 0 0.5rem;
        }
        .jt-detail-vocab {
            font-size: 0.84rem;
            color: #94a3b8;
            padding-top: 0.45rem;
            border-top: 1px dashed rgba(203, 213, 225, 0.16);
        }
        .jt-audio-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.38rem;
            background: rgba(56, 189, 248, 0.16);
            border: 1px solid rgba(56, 189, 248, 0.45);
            color: #e0f2fe;
            border-radius: 9px;
            padding: 0.38rem 0.75rem;
            font-size: 0.8rem;
            font-weight: 700;
            cursor: pointer;
        }
        .jt-audio-btn:hover, .jt-audio-btn.speaking-active {
            background: #0ea5e9;
            color: #ffffff;
        }

        /* Quick list of all 12 items */
        .jt-chip-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
            gap: 0.5rem;
        }
        .jt-chip-btn {
            display: flex;
            align-items: center;
            gap: 0.55rem;
            background: rgba(15, 23, 42, 0.65);
            border: 1px solid rgba(255, 255, 255, 0.1);
            color: #e2e8f0;
            border-radius: 10px;
            padding: 0.55rem 0.75rem;
            text-align: left;
            font-size: 0.86rem;
            font-weight: 600;
            cursor: pointer;
        }
        .jt-chip-btn:hover, .jt-chip-btn.active {
            border-color: #38bdf8;
            background: rgba(14, 165, 233, 0.16);
            color: #ffffff;
        }
        .jt-chip-num {
            width: 22px;
            height: 22px;
            border-radius: 50%;
            background: rgba(56, 189, 248, 0.2);
            color: #7dd3fc;
            font-size: 0.75rem;
            font-weight: 800;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
        }

        /* Tab 2: Verses & Rhythm */
        .jt-verse-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 1rem;
        }
        .jt-verse-card {
            background: rgba(15, 23, 42, 0.78);
            border: 1px solid rgba(255, 255, 255, 0.12);
            border-radius: 14px;
            padding: 1.1rem 1.2rem;
            display: flex;
            flex-direction: column;
            gap: 0.65rem;
        }
        .jt-verse-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.5rem;
        }
        .jt-verse-num {
            font-size: 0.8rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #7dd3fc;
        }
        .jt-verse-lines {
            margin: 0;
            font-size: 0.98rem;
            line-height: 1.72;
            color: #f8fafc;
            white-space: pre-line;
        }
        .jt-verse-note {
            font-size: 0.82rem;
            color: #94a3b8;
            border-top: 1px dashed rgba(203, 213, 225, 0.15);
            padding-top: 0.5rem;
        }

        /* Tab 3: Detektiv */
        .jt-det-box {
            background: rgba(15, 23, 42, 0.82);
            border: 1px solid rgba(56, 189, 248, 0.3);
            border-radius: 14px;
            padding: 1rem 1.2rem;
            margin-bottom: 1rem;
        }
        .jt-det-prompt {
            font-size: 1.05rem;
            font-weight: 800;
            color: #ffffff;
            margin: 0.3rem 0 0.5rem;
        }
        .jt-det-fb {
            font-size: 0.9rem;
            font-weight: 700;
            min-height: 1.4rem;
            margin-top: 0.45rem;
        }
        .jt-det-fb.ok { color: #4ade80; }
        .jt-det-fb.no { color: #fca5a5; }

        /* Tab 4: Sætningsbygger */
        .jt-puzzle-card {
            background: rgba(15, 23, 42, 0.82);
            border: 1px solid rgba(255, 255, 255, 0.12);
            border-radius: 14px;
            padding: 1.1rem 1.2rem;
            margin-bottom: 0.95rem;
        }
        .jt-puzzle-tray {
            min-height: 46px;
            background: #0c1424;
            border: 1.5px dashed rgba(148, 163, 184, 0.3);
            border-radius: 10px;
            padding: 0.45rem 0.65rem;
            display: flex;
            flex-wrap: wrap;
            gap: 0.4rem;
            align-items: center;
            margin: 0.6rem 0;
        }
        .jt-word-row {
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
            margin-top: 0.5rem;
        }
        .jt-word-btn {
            background: #1e293b;
            border: 1px solid rgba(255, 255, 255, 0.18);
            color: #f8fafc;
            border-radius: 8px;
            padding: 0.42rem 0.8rem;
            font-size: 0.9rem;
            font-weight: 700;
            cursor: pointer;
        }
        .jt-word-btn:hover { border-color: #38bdf8; }
        .jt-word-btn.used { opacity: 0.28; pointer-events: none; }

        /* Tab 5: Parring */
        .jt-match-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 0.9rem;
        }
        @media (max-width: 680px) {
            .jt-match-grid { grid-template-columns: 1fr; }
        }
        .jt-match-col {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
        }
        .jt-match-btn {
            background: rgba(15, 23, 42, 0.8);
            border: 1.5px solid rgba(255, 255, 255, 0.14);
            color: #f1f5f9;
            border-radius: 11px;
            padding: 0.72rem 0.95rem;
            text-align: left;
            font-size: 0.9rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.16s ease;
        }
        .jt-match-btn.selected { border-color: #38bdf8; background: rgba(14, 165, 233, 0.22); }
        .jt-match-btn.matched { border-color: #22c55e; background: rgba(34, 197, 94, 0.18); color: #bbf7d0; pointer-events: none; }
        .jt-match-btn.wrong { border-color: #ef4444; background: rgba(239, 68, 68, 0.2); }

        /* Tab 6: Samtale */
        .jt-chat-card {
            background: rgba(15, 23, 42, 0.82);
            border: 1px solid rgba(255, 255, 255, 0.12);
            border-radius: 14px;
            padding: 1.1rem 1.2rem;
            margin-bottom: 0.95rem;
        }
        .jt-chat-q {
            font-size: 1.05rem;
            font-weight: 800;
            color: #7dd3fc;
            margin: 0 0 0.35rem;
        }
        .jt-chat-sub {
            font-size: 0.85rem;
            color: #94a3b8;
            margin: 0 0 0.7rem;
        }
        .jt-starter-btn {
            background: #172133;
            border: 1px solid rgba(56, 189, 248, 0.28);
            color: #e2e8f0;
            border-radius: 9px;
            padding: 0.45rem 0.8rem;
            font-size: 0.86rem;
            font-weight: 600;
            cursor: pointer;
            margin: 0 0.4rem 0.4rem 0;
        }
        .jt-starter-btn:hover { background: rgba(14, 165, 233, 0.22); color: #ffffff; }
        .jt-answer-preview {
            margin-top: 0.6rem;
            padding: 0.65rem 0.85rem;
            border-radius: 9px;
            background: #0c1424;
            border: 1px solid rgba(56, 189, 248, 0.25);
            color: #f8fafc;
            font-size: 0.94rem;
            min-height: 2.4rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.5rem;
        }
    `;
    viewContainer.appendChild(style);

    // Top Navigation Bar
    const topBar = document.createElement('div');
    topBar.className = 'top-bar';
    const backBtn = document.createElement('button');
    backBtn.className = 'back-btn';
    backBtn.textContent = t.backBtn;
    backBtn.onclick = () => navigateFn('sange');
    topBar.appendChild(backBtn);
    viewContainer.appendChild(topBar);

    // Song Switcher Bar
    const switcher = document.createElement('div');
    switcher.className = 'jt-switcher-bar';
    switcher.innerHTML = `
        <span class="jt-switcher-label">${t.switcherLabel}</span>
        <button type="button" class="jt-switch-pill" data-target="sang_enebaerbusk">Så går vi rundt om en enebærbusk</button>
        <button type="button" class="jt-switch-pill" data-target="sang_godmorgen_lille_land">Godmorgen, lille land</button>
        <button type="button" class="jt-switch-pill active" data-target="sang_juletraeet_pynt">Juletræet med sin pynt</button>
    `;
    switcher.querySelectorAll('.jt-switch-pill').forEach(btn => {
        btn.onclick = () => {
            const target = btn.dataset.target;
            if (target && target !== 'sang_juletraeet_pynt') navigateFn(target);
        };
    });
    viewContainer.appendChild(switcher);

    // Hero Header
    const hero = document.createElement('div');
    hero.className = 'jt-hero';
    hero.innerHTML = `
        <div class="jt-hero-badge">${t.heroBadge}</div>
        <h1>Juletræet med sin pynt</h1>
        <p ${dirAttr}>${t.heroDesc}</p>
    `;
    viewContainer.appendChild(hero);

    // Credit Banner
    const creditBanner = document.createElement('div');
    creditBanner.className = 'jt-credit-banner';
    creditBanner.innerHTML = `
        <div class="jt-credit-title" ${dirAttr}>${t.creditTitle}</div>
        <div class="jt-credit-sub" ${dirAttr}>${t.creditSub}</div>
    `;
    viewContainer.appendChild(creditBanner);

    // Monochrome SVG Icons
    const monoSvgs = {
        map: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 5 11 9 11 4 18 20 18 15 11 19 11 12 2"/><line x1="12" y1="18" x2="12" y2="22"/></svg>`,
        music: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
        search: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
        puzzle: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>`,
        star: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.7 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>`,
        chat: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
        audio: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>`
    };

    const tabsData = [
        { id: 'tab_vrimmel', icon: monoSvgs.map, label: t.tabs.tab_vrimmel },
        { id: 'tab_sang', icon: monoSvgs.music, label: t.tabs.tab_sang },
        { id: 'tab_detektiv', icon: monoSvgs.search, label: t.tabs.tab_detektiv },
        { id: 'tab_saetning', icon: monoSvgs.puzzle, label: t.tabs.tab_saetning },
        { id: 'tab_tradition', icon: monoSvgs.star, label: t.tabs.tab_tradition },
        { id: 'tab_samtale', icon: monoSvgs.chat, label: t.tabs.tab_samtale }
    ];

    let currentTab = extraData.activeTab || extraData.subPath || 'tab_vrimmel';
    if (!tabsData.some(t => t.id === currentTab)) currentTab = 'tab_vrimmel';

    const tabsMenu = document.createElement('div');
    tabsMenu.className = 'jt-tabs-nav';
    tabsData.forEach(tab => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `jt-tab-btn ${tab.id === currentTab ? 'active' : ''}`;
        btn.dataset.tab = tab.id;
        btn.innerHTML = `<span class="mono-svg-icon">${tab.icon}</span> <span>${tab.label}</span>`;
        btn.onclick = () => switchTab(tab.id);
        tabsMenu.appendChild(btn);
    });
    viewContainer.appendChild(tabsMenu);

    const panelsHolder = document.createElement('div');
    viewContainer.appendChild(panelsHolder);

    function switchTab(tabId) {
        currentTab = tabId;
        history.pushState(null, '', `#/${getLang()}/sang_juletraeet_pynt/${currentTab}`);
        tabsMenu.querySelectorAll('.jt-tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === currentTab));
        panelsHolder.querySelectorAll('.jt-panel').forEach(p => p.classList.toggle('active', p.dataset.panel === currentTab));
    }

    // =========================================================================
    // DATA: 12 PEGEFELTER PÅ VRIMLEBILLEDET (FORANKRET I ALLE 5 VERS)
    // =========================================================================
    const christmasItems = [
        {
            num: 1, id: 'stjerne', cat: 'pynt', catLabel: t.cats.pynt,
            quote: '»Og fra selve himlen gled vist den store stjerne ned.« (1. vers)',
            title: t.items.stjerne.title,
            vocab: 'en stjerne → stjernen · himlen · at glide → gled (datid) · vist (måske)',
            desc: t.items.stjerne.desc,
            saetning: 'Fra selve himlen gled den store stjerne ned i toppen af træet.',
            x: 50, y: 10
        },
        {
            num: 2, id: 'lys', cat: 'magi', catLabel: t.cats.magi,
            quote: '»og når alle lys er tændt, og her lugter brunt og brændt, er det som en sommerdag der, hvor træet kommer fra.« (3. vers)',
            title: t.items.lys.title,
            vocab: 'et lys → lysene · at tænde → tændt · at lugte brunt og brændt · en sommerdag',
            desc: t.items.lys.desc,
            saetning: 'Når alle lys er tændt, dufter stuen som en varm sommerdag i skoven.',
            x: 41, y: 26
        },
        {
            num: 3, id: 'hjerter', cat: 'pynt', catLabel: t.cats.pynt,
            quote: '»Hjerter klippet med en saks af den fingernemme slags« (2. vers)',
            title: t.items.hjerter.title,
            vocab: 'et hjerte → hjerter · at klippe → klippet · en saks · fingernem',
            desc: t.items.hjerter.desc,
            saetning: 'Hjerterne er klippet og flettet med en saks af fingernemme hænder.',
            x: 42, y: 50
        },
        {
            num: 4, id: 'spind', cat: 'magi', catLabel: t.cats.magi,
            quote: '»Alle vegne ud og ind glimrer edderkoppespind« (4. vers)',
            title: t.items.spind.title,
            vocab: 'alle vegne · at glimre · et edderkoppespind · sølvtråde / englehår',
            desc: t.items.spind.desc,
            saetning: 'Alle vegne mellem grenene glimrer det fine edderkoppespind.',
            x: 56, y: 40
        },
        {
            num: 5, id: 'spurv', cat: 'magi', catLabel: t.cats.magi,
            quote: '»mon der ikke bor en spurv her i denne lille kurv?« (4. vers)',
            title: t.items.spurv.title,
            vocab: 'mon · en spurv · en kurv → kurven · at bo',
            desc: t.items.spurv.desc,
            saetning: 'Mon der bor en lille spurv her i denne flettede kurv?',
            x: 56, y: 54
        },
        {
            num: 6, id: 'kraemmerhus', cat: 'pynt', catLabel: t.cats.pynt,
            quote: '»kræmmerhus med krøllet hank, som så let får en skavank« · »Kræmmerhus med nødder i er grangiv’lig kogleri.« (2. & 4. vers)',
            title: t.items.kraemmerhus.title,
            vocab: 'et kræmmerhus · en hank · en skavank · grangiv’lig · kogleri',
            desc: t.items.kraemmerhus.desc,
            saetning: 'Kræmmerhuset med nødder ligner ægte kogler — rent kogleri!',
            x: 52, y: 72
        },
        {
            num: 7, id: 'flag_kugler', cat: 'pynt', catLabel: t.cats.pynt,
            quote: '»kurve, kugler, fugle, flag, op og ned og for og bag.« (2. vers)',
            title: t.items.flag_kugler.title,
            vocab: 'en kurv · en kugle · en fugl · et flag · op og ned · for og bag',
            desc: t.items.flag_kugler.desc,
            saetning: 'Der hænger kurve, kugler, fugle og flag op og ned på hele træet.',
            x: 63, y: 61
        },
        {
            num: 8, id: 'saks_bord', cat: 'pynt', catLabel: t.cats.pynt,
            quote: '»Hjerter klippet med en saks af den fingernemme slags« (2. vers)',
            title: t.items.saks_bord.title,
            vocab: 'en saks · glanspapir · nødder · grankogler · at lave julepynt',
            desc: t.items.saks_bord.desc,
            saetning: 'På bordet ligger saksen, rødt papir og nødder til julepynten.',
            x: 11, y: 85
        },
        {
            num: 9, id: 'familie', cat: 'natur', catLabel: t.cats.forventning,
            quote: '»Juletræet med sin pynt venter på, vi får begyndt.« (1. vers)',
            title: t.items.familie.title,
            vocab: 'at vente på · at begynde → får begyndt · aldrig · grønt · kønt',
            desc: t.items.familie.desc,
            saetning: 'Juletræet står klar og venter på, at familien får begyndt.',
            x: 20, y: 46
        },
        {
            num: 10, id: 'skovbund', cat: 'magi', catLabel: t.cats.magi,
            quote: '»Aldrig har det vær’t så grønt, aldrig har det vær’t så kønt.« (1. vers)',
            title: t.items.skovbund.title,
            vocab: 'en grankogle · en gren · en gave → gaver · vær’t (været)',
            desc: t.items.skovbund.desc,
            saetning: 'Under træet ligger både gaver, nødder og små grankogler fra skoven.',
            x: 46, y: 92
        },
        {
            num: 11, id: 'eg_og_boeg', cat: 'natur', catLabel: t.cats.natur,
            quote: '»Juletræet på besøg hilser os fra eg og bøg« (5. vers)',
            title: t.items.eg_og_boeg.title,
            vocab: 'på besøg · at hilse fra · en eg · en bøg · derudefra',
            desc: t.items.eg_og_boeg.desc,
            saetning: 'Uden for vinduet står skovens eg og bøg og sender en hilsen med juletræet.',
            x: 78, y: 31
        },
        {
            num: 12, id: 'solen', cat: 'natur', catLabel: t.cats.natur,
            quote: '»med besked derude fra, at det lysner dag for dag, og at solen fra sit skjul ønsker os en glæd’lig jul.« (5. vers)',
            title: t.items.solen.title,
            vocab: 'en besked · at lysne · dag for dag · et skjul · en glæd’lig jul',
            desc: t.items.solen.desc,
            saetning: 'Solen kigger frem ved horisonten og minder os om, at det lysner dag for dag.',
            x: 85, y: 46
        }
    ];

    // =========================================================================
    // TAB 1: VRIMLEBILLEDE & 12 PEGEFELTER
    // =========================================================================
    const panel1 = document.createElement('div');
    panel1.className = `jt-panel ${currentTab === 'tab_vrimmel' ? 'active' : ''}`;
    panel1.dataset.panel = 'tab_vrimmel';

    let activeCat = 'alle';
    let activeItemId = christmasItems[0].id;
    let pinsHidden = false;

    function renderPanel1() {
        const currentItem = christmasItems.find(it => it.id === activeItemId) || christmasItems[0];
        panel1.innerHTML = `
            <div class="jt-vrimmel-toolbar">
                <div class="jt-filter-row">
                    <button type="button" class="jt-filter-btn ${activeCat === 'alle' ? 'active' : ''}" data-cat="alle">${t.filters.alle}</button>
                    <button type="button" class="jt-filter-btn ${activeCat === 'pynt' ? 'active' : ''}" data-cat="pynt">${t.filters.pynt}</button>
                    <button type="button" class="jt-filter-btn ${activeCat === 'magi' ? 'active' : ''}" data-cat="magi">${t.filters.magi}</button>
                    <button type="button" class="jt-filter-btn ${activeCat === 'natur' ? 'active' : ''}" data-cat="natur">${t.filters.natur}</button>
                </div>
                <button type="button" class="jt-pins-toggle" id="jt-pins-toggle">
                    ${pinsHidden ? t.ui.showPins : t.ui.hidePins}
                </button>
            </div>

            <div class="jt-vrimmel-stage ${pinsHidden ? 'pins-hidden' : ''}">
                <img src="assets/sang_juletraeet_pynt_vrimmel.jpg?v=2" alt="Juletræet med sin pynt vrimlebillede" class="jt-vrimmel-img" />
                ${christmasItems.map(it => {
                    const dimmed = activeCat !== 'alle' && it.cat !== activeCat;
                    return `<button type="button" class="jt-pin ${it.id === activeItemId ? 'active' : ''} ${dimmed ? 'dimmed' : ''}" style="left:${it.x}%; top:${it.y}%;" data-id="${it.id}" title="${it.title}">${it.num}</button>`;
                }).join('')}
            </div>

            <div class="jt-detail-card">
                <div class="jt-detail-top">
                    <span class="jt-detail-badge">${currentItem.num}. ${currentItem.catLabel}</span>
                    <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
                        <button type="button" class="jt-audio-btn" id="jt-speak-normal">${monoSvgs.audio} <span>${t.ui.listenNormal}</span></button>
                        <button type="button" class="jt-audio-btn" id="jt-speak-slow">${monoSvgs.audio} <span>${t.ui.listenSlow}</span></button>
                    </div>
                </div>
                <h3 class="jt-detail-title" ${dirAttr}>${currentItem.title}</h3>
                <div class="jt-detail-quote jt-ltr">${currentItem.quote}</div>
                <p class="jt-detail-desc" ${dirAttr}>${currentItem.desc}</p>
                <p class="jt-detail-desc jt-ltr" style="color:#e0f2fe; font-weight:600;">${t.ui.example}: »${currentItem.saetning}«</p>
                <div class="jt-detail-vocab jt-ltr"><strong>${t.ui.vocab}:</strong> ${currentItem.vocab}</div>
            </div>

            <div class="jt-chip-grid">
                ${christmasItems
                    .filter(it => activeCat === 'alle' || it.cat === activeCat)
                    .map(it => `
                        <button type="button" class="jt-chip-btn ${it.id === activeItemId ? 'active' : ''}" data-id="${it.id}">
                            <span class="jt-chip-num">${it.num}</span>
                            <span>${it.title.split(' (')[0]}</span>
                        </button>
                    `).join('')}
            </div>
        `;

        panel1.querySelectorAll('.jt-filter-btn').forEach(btn => {
            btn.onclick = () => {
                activeCat = btn.dataset.cat;
                renderPanel1();
            };
        });
        panel1.querySelector('#jt-pins-toggle').onclick = () => {
            pinsHidden = !pinsHidden;
            renderPanel1();
        };
        panel1.querySelectorAll('[data-id]').forEach(el => {
            el.onclick = () => {
                activeItemId = el.dataset.id;
                renderPanel1();
            };
        });
        panel1.querySelector('#jt-speak-normal').onclick = (e) => {
            speakDanish(`${currentItem.title.split(' (')[0]}. ${currentItem.saetning}`, e.currentTarget, 0.92);
        };
        panel1.querySelector('#jt-speak-slow').onclick = (e) => {
            speakDanish(`${currentItem.title.split(' (')[0]}. ${currentItem.saetning}`, e.currentTarget, 0.68);
        };
    }
    renderPanel1();
    panelsHolder.appendChild(panel1);

    // =========================================================================
    // TAB 2: SANGENS VERS & UDTALERYTME (Public Domain: Mogens Lorentzen, 1939)
    // =========================================================================
    const panel2 = document.createElement('div');
    panel2.className = `jt-panel ${currentTab === 'tab_sang' ? 'active' : ''}`;
    panel2.dataset.panel = 'tab_sang';

    const verses = [
        {
            num: t.verseNums[0],
            lines: 'Juletræet med sin pynt\nventer på, vi får begyndt.\nAldrig har det vær’t så grønt,\naldrig har det vær’t så kønt.\nOg fra selve himlen gled\nvist den store stjerne ned.',
            note: t.verseNotes[0]
        },
        {
            num: t.verseNums[1],
            lines: 'Hjerter klippet med en saks\naf den fingernemme slags,\nkræmmerhus med krøllet hank,\nsom så let får en skavank,\nkurve, kugler, fugle, flag,\nop og ned og for og bag.',
            note: t.verseNotes[1]
        },
        {
            num: t.verseNums[2],
            lines: 'Når de mange fine ting\nhænger roligt rundt omkring,\nog når alle lys er tændt,\nog her lugter brunt og brændt,\ner det som en sommerdag\nder, hvor træet kommer fra.',
            note: t.verseNotes[2]
        },
        {
            num: t.verseNums[3],
            lines: 'Alle vegne ud og ind\nglimrer edderkoppespind,\nmon der ikke bor en spurv\nher i denne lille kurv?\nKræmmerhus med nødder i\ner grangiv’lig kogleri.',
            note: t.verseNotes[3]
        },
        {
            num: t.verseNums[4],
            lines: 'Juletræet på besøg\nhilser os fra eg og bøg\nmed besked derude fra,\nat det lysner dag for dag,\nog at solen fra sit skjul\nønsker os en glæd’lig jul.',
            note: t.verseNotes[4]
        }
    ];

    panel2.innerHTML = `
        <div class="jt-verse-grid">
            ${verses.map((v, idx) => `
                <div class="jt-verse-card">
                    <div class="jt-verse-head">
                        <span class="jt-verse-num">${v.num}</span>
                        <div style="display:flex; gap:0.4rem;">
                            <button type="button" class="jt-audio-btn" data-vidx="${idx}" data-rate="0.9">${monoSvgs.audio} <span>${t.ui.listen}</span></button>
                            <button type="button" class="jt-audio-btn" data-vidx="${idx}" data-rate="0.68">${monoSvgs.audio} <span>${t.ui.slow}</span></button>
                        </div>
                    </div>
                    <p class="jt-verse-lines jt-ltr">${v.lines}</p>
                    <div class="jt-verse-note" ${dirAttr}>${v.note}</div>
                </div>
            `).join('')}
        </div>
    `;
    panel2.querySelectorAll('[data-vidx]').forEach(btn => {
        btn.onclick = () => {
            const v = verses[Number(btn.dataset.vidx)];
            speakDanish(v.lines.replace(/\n/g, '. '), btn, Number(btn.dataset.rate));
        };
    });
    panelsHolder.appendChild(panel2);

    // =========================================================================
    // TAB 3: ORD-DETEKTIV (BILLEDJAGT PÅ VRIMLEBILLEDET)
    // =========================================================================
    const panel3 = document.createElement('div');
    panel3.className = `jt-panel ${currentTab === 'tab_detektiv' ? 'active' : ''}`;
    panel3.dataset.panel = 'tab_detektiv';

    const huntQuestions = [
        { targetId: 'stjerne', q: t.hunt[0].q, hint: t.hunt[0].hint },
        { targetId: 'saks_bord', q: t.hunt[1].q, hint: t.hunt[1].hint },
        { targetId: 'lys', q: t.hunt[2].q, hint: t.hunt[2].hint },
        { targetId: 'spind', q: t.hunt[3].q, hint: t.hunt[3].hint },
        { targetId: 'spurv', q: t.hunt[4].q, hint: t.hunt[4].hint },
        { targetId: 'kraemmerhus', q: t.hunt[5].q, hint: t.hunt[5].hint },
        { targetId: 'eg_og_boeg', q: t.hunt[6].q, hint: t.hunt[6].hint },
        { targetId: 'solen', q: t.hunt[7].q, hint: t.hunt[7].hint }
    ];
    let huntIdx = 0;
    let huntScore = 0;
    let huntFb = { text: '', cls: '' };

    function renderPanel3() {
        const done = huntIdx >= huntQuestions.length;
        const cur = huntQuestions[huntIdx];
        panel3.innerHTML = `
            <div class="jt-det-box">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
                    <span class="jt-detail-badge">${t.ui.huntBadge} · ${Math.min(huntIdx + 1, huntQuestions.length)} / ${huntQuestions.length}</span>
                    <span class="jt-detail-badge">${t.ui.points}: ${huntScore} / ${huntQuestions.length}</span>
                </div>
                ${done ? `
                    <p class="jt-det-prompt" ${dirAttr}>${t.ui.huntDone.replace('{score}', huntScore).replace('{total}', huntQuestions.length)}</p>
                    <button type="button" class="jt-audio-btn" id="jt-hunt-restart">${t.ui.huntRestart}</button>
                ` : `
                    <p class="jt-det-prompt" ${dirAttr}>${cur.q}</p>
                    <div style="font-size:0.84rem; color:#94a3b8;" ${dirAttr}>${t.ui.tip}: ${cur.hint}</div>
                    <div class="jt-det-fb ${huntFb.cls}" ${dirAttr}>${huntFb.text}</div>
                `}
            </div>
            <div class="jt-vrimmel-stage">
                <img src="assets/sang_juletraeet_pynt_vrimmel.jpg?v=2" alt="Juletræet billedjagt" class="jt-vrimmel-img" />
                ${christmasItems.map(it => `
                    <button type="button" class="jt-pin" style="left:${it.x}%; top:${it.y}%;" data-hunt-id="${it.id}">${it.num}</button>
                `).join('')}
            </div>
        `;
        if (done) {
            panel3.querySelector('#jt-hunt-restart').onclick = () => {
                huntIdx = 0;
                huntScore = 0;
                huntFb = { text: '', cls: '' };
                renderPanel3();
            };
        } else {
            panel3.querySelectorAll('[data-hunt-id]').forEach(btn => {
                btn.onclick = () => {
                    const picked = btn.dataset.huntId;
                    if (picked === cur.targetId) {
                        huntScore++;
                        const matched = christmasItems.find(it => it.id === picked);
                        huntFb = { text: `${t.ui.correct} ${matched ? matched.title : ''}`, cls: 'ok' };
                        speakDanish(matched ? matched.saetning : 'Rigtigt', null, 0.9);
                        huntIdx++;
                        renderPanel3();
                    } else {
                        huntFb = { text: t.ui.tryAgainPin, cls: 'no' };
                        renderPanel3();
                    }
                };
            });
        }
    }
    renderPanel3();
    panelsHolder.appendChild(panel3);

    // =========================================================================
    // TAB 4: SÆTNINGSBYGGER & PUSLESPIL (JUL & V2)
    // =========================================================================
    const panel4 = document.createElement('div');
    panel4.className = `jt-panel ${currentTab === 'tab_saetning' ? 'active' : ''}`;
    panel4.dataset.panel = 'tab_saetning';

    const puzzles = [
        {
            id: 'p1',
            title: t.puzzles[0].title,
            hint: t.puzzles[0].hint,
            pieces: ['den store stjerne', 'gled', 'Fra himlen', 'ned.'],
            answer: ['Fra himlen', 'gled', 'den store stjerne', 'ned.']
        },
        {
            id: 'p2',
            title: t.puzzles[1].title,
            hint: t.puzzles[1].hint,
            pieces: ['det som en sommerdag.', 'Når alle lys er tændt,', 'er'],
            answer: ['Når alle lys er tændt,', 'er', 'det som en sommerdag.']
        },
        {
            id: 'p3',
            title: t.puzzles[2].title,
            hint: t.puzzles[2].hint,
            pieces: ['der måske en spurv.', 'I den lille kurv', 'bor'],
            answer: ['I den lille kurv', 'bor', 'der måske en spurv.']
        },
        {
            id: 'p4',
            title: t.puzzles[3].title,
            hint: t.puzzles[3].hint,
            pieces: ['fra eg og bøg.', 'Juletræet', 'os', 'hilser'],
            answer: ['Juletræet', 'hilser', 'os', 'fra eg og bøg.']
        }
    ];
    const puzzleState = {};

    function renderPanel4() {
        panel4.innerHTML = '';
        puzzles.forEach(pz => {
            const st = puzzleState[pz.id] || { built: [], status: '' };
            const card = document.createElement('div');
            card.className = 'jt-puzzle-card';
            card.innerHTML = `
                <div style="font-weight:800; color:#7dd3fc; font-size:0.95rem;" ${dirAttr}>${pz.title}</div>
                <div style="font-size:0.84rem; color:#94a3b8; margin-top:0.2rem;" ${dirAttr}>${pz.hint}</div>
                <div class="jt-puzzle-tray jt-ltr">
                    ${st.built.length === 0
                        ? `<span style="color:#64748b; font-size:0.84rem;" ${dirAttr}>${t.ui.puzzlePlaceholder}</span>`
                        : st.built.map((w, i) => `<button type="button" class="jt-word-btn" data-remove="${i}">${w}</button>`).join('')}
                </div>
                <div class="jt-word-row jt-ltr">
                    ${pz.pieces.map(w => `<button type="button" class="jt-word-btn ${st.built.includes(w) ? 'used' : ''}" data-add="${w}">${w}</button>`).join('')}
                    ${st.built.length > 0 ? `<button type="button" class="jt-pins-toggle" data-reset="1">${t.ui.reset}</button>` : ''}
                </div>
                ${st.status === 'ok' ? `<div style="margin-top:0.6rem; color:#4ade80; font-weight:700; font-size:0.88rem;" ${dirAttr}>${t.ui.correct} »${pz.answer.join(' ')}«</div>` : ''}
                ${st.status === 'no' ? `<div style="margin-top:0.6rem; color:#fca5a5; font-weight:700; font-size:0.88rem;" ${dirAttr}>${t.ui.puzzleWrong}</div>` : ''}
            `;
            card.querySelectorAll('[data-add]').forEach(b => {
                b.onclick = () => {
                    const next = [...st.built, b.dataset.add];
                    let status = '';
                    if (next.length === pz.answer.length) {
                        status = next.join(' ') === pz.answer.join(' ') ? 'ok' : 'no';
                        if (status === 'ok') speakDanish(next.join(' '), null, 0.9);
                    }
                    puzzleState[pz.id] = { built: next, status };
                    renderPanel4();
                };
            });
            card.querySelectorAll('[data-remove]').forEach(b => {
                b.onclick = () => {
                    const idx = Number(b.dataset.remove);
                    puzzleState[pz.id] = { built: st.built.filter((_, i) => i !== idx), status: '' };
                    renderPanel4();
                };
            });
            const rst = card.querySelector('[data-reset]');
            if (rst) {
                rst.onclick = () => {
                    puzzleState[pz.id] = { built: [], status: '' };
                    renderPanel4();
                };
            }
            panel4.appendChild(card);
        });
    }
    renderPanel4();
    panelsHolder.appendChild(panel4);

    // =========================================================================
    // TAB 5: DANSK JULEKULTUR & PARRING
    // =========================================================================
    const panel5 = document.createElement('div');
    panel5.className = `jt-panel ${currentTab === 'tab_tradition' ? 'active' : ''}`;
    panel5.dataset.panel = 'tab_tradition';

    const matchPairs = [
        { id: 'm1', left: 'Fingernem (2. vers)', right: t.matchRights[0] },
        { id: 'm2', left: 'En skavank (2. vers)', right: t.matchRights[1] },
        { id: 'm3', left: 'Lugter brunt og brændt (3. vers)', right: t.matchRights[2] },
        { id: 'm4', left: 'Glimrende edderkoppespind (4. vers)', right: t.matchRights[3] },
        { id: 'm5', left: 'Grangiv’lig kogleri (4. vers)', right: t.matchRights[4] },
        { id: 'm6', left: 'Det lysner dag for dag (5. vers)', right: t.matchRights[5] }
    ];
    const rightShuffled = [matchPairs[2], matchPairs[5], matchPairs[0], matchPairs[4], matchPairs[1], matchPairs[3]];
    let selLeft = null;
    const matchedIds = new Set();
    let wrongFlash = null;

    function renderPanel5() {
        panel5.innerHTML = `
            <div class="jt-det-box">
                <div style="font-weight:800; color:#7dd3fc;" ${dirAttr}>${t.ui.matchPrompt} (${matchedIds.size} / ${matchPairs.length})</div>
                ${matchedIds.size === matchPairs.length ? `<div style="margin-top:0.45rem; color:#4ade80; font-weight:700;" ${dirAttr}>${t.ui.matchAllFound}</div>` : ''}
            </div>
            <div class="jt-match-grid">
                <div class="jt-match-col">
                    ${matchPairs.map(p => `
                        <button type="button" class="jt-match-btn jt-ltr ${matchedIds.has(p.id) ? 'matched' : ''} ${selLeft === p.id ? 'selected' : ''}" data-left="${p.id}">
                            ${p.left}
                        </button>
                    `).join('')}
                </div>
                <div class="jt-match-col">
                    ${rightShuffled.map(p => `
                        <button type="button" class="jt-match-btn ${matchedIds.has(p.id) ? 'matched' : ''} ${wrongFlash === p.id ? 'wrong' : ''}" ${dirAttr} data-right="${p.id}">
                            ${p.right}
                        </button>
                    `).join('')}
                </div>
            </div>
        `;
        panel5.querySelectorAll('[data-left]').forEach(btn => {
            btn.onclick = () => {
                selLeft = btn.dataset.left;
                wrongFlash = null;
                renderPanel5();
            };
        });
        panel5.querySelectorAll('[data-right]').forEach(btn => {
            btn.onclick = () => {
                if (!selLeft) return;
                const rid = btn.dataset.right;
                if (rid === selLeft) {
                    matchedIds.add(rid);
                    const p = matchPairs.find(x => x.id === rid);
                    if (p) speakDanish(p.left, null, 0.9);
                    selLeft = null;
                    wrongFlash = null;
                    renderPanel5();
                } else {
                    wrongFlash = rid;
                    renderPanel5();
                }
            };
        });
    }
    renderPanel5();
    panelsHolder.appendChild(panel5);

    // =========================================================================
    // TAB 6: SAMTALE & SVARBYGGER (DIN DECEMBER & VINTERFEST)
    // =========================================================================
    const panel6 = document.createElement('div');
    panel6.className = `jt-panel ${currentTab === 'tab_samtale' ? 'active' : ''}`;
    panel6.dataset.panel = 'tab_samtale';

    const chatQuestions = [
        {
            id: 'c1',
            q: t.chat[0].q,
            sub: t.chat[0].sub,
            starters: [
                'I mit hjemland fejrer vi...',
                'I december er det koldt, så vi spiser varm mad sammen.',
                'Vi holder ikke jul, men vi har en stor familiefest om vinteren.',
                'Jeg kan godt lide lysene i gaderne i december.'
            ]
        },
        {
            id: 'c2',
            q: t.chat[1].q,
            sub: t.chat[1].sub,
            starters: [
                'Jeg synes, det er meget hyggeligt at danse rundt om træet.',
                'Jeg kan bedst lide de flettede julehjerter og de levende lys.',
                'Første gang jeg så et dansk juletræ, blev jeg overrasket over flagene.',
                'Det vigtigste for mig er at være sammen med familie og venner.'
            ]
        },
        {
            id: 'c3',
            q: t.chat[2].q,
            sub: t.chat[2].sub,
            starters: [
                'Når det er koldt udenfor, drikker jeg gerne varm te eller kaffe.',
                'Jeg har prøvet danske æbleskiver, og de smager godt.',
                'Jeg elsker hjemmelavet mad og kager sammen med min familie.'
            ]
        }
    ];
    const chatState = {};

    function renderPanel6() {
        panel6.innerHTML = '';
        chatQuestions.forEach(cq => {
            const picked = chatState[cq.id] || [];
            const fullAnswer = picked.join(' ');
            const card = document.createElement('div');
            card.className = 'jt-chat-card';
            card.innerHTML = `
                <h3 class="jt-chat-q" ${dirAttr}>${cq.q}</h3>
                <p class="jt-chat-sub" ${dirAttr}>${cq.sub}</p>
                <div class="jt-ltr">
                    ${cq.starters.map((s, idx) => `<button type="button" class="jt-starter-btn" data-sidx="${idx}">${s}</button>`).join('')}
                </div>
                <div class="jt-answer-preview jt-ltr">
                    <span>${fullAnswer || `<span style="color:#64748b;" ${dirAttr}>${t.ui.chatPlaceholder}</span>`}</span>
                    ${fullAnswer ? `<div style="display:flex; gap:0.4rem; flex-shrink:0;">
                        <button type="button" class="jt-audio-btn" data-speak="1">${monoSvgs.audio} <span>${t.ui.listen}</span></button>
                        <button type="button" class="jt-pins-toggle" data-clear="1">${t.ui.clear}</button>
                    </div>` : ''}
                </div>
            `;
            card.querySelectorAll('[data-sidx]').forEach(btn => {
                btn.onclick = () => {
                    const text = cq.starters[Number(btn.dataset.sidx)];
                    if (!picked.includes(text)) {
                        chatState[cq.id] = [...picked, text];
                        renderPanel6();
                    }
                };
            });
            const spk = card.querySelector('[data-speak]');
            if (spk) spk.onclick = () => speakDanish(fullAnswer, spk, 0.88);
            const clr = card.querySelector('[data-clear]');
            if (clr) {
                clr.onclick = () => {
                    chatState[cq.id] = [];
                    renderPanel6();
                };
            }
            panel6.appendChild(card);
        });
    }
    renderPanel6();
    panelsHolder.appendChild(panel6);

    viewContainer.appendChild(panelsHolder);
    container.appendChild(viewContainer);
}
