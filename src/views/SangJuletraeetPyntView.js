import { getLang } from '../utils/i18n.js';
import { getJuletraeetT, RTL_LANGS } from '../utils/juletraeet_translations.js';
import { getJuletraeetTab4T } from '../utils/juletraeet_tab4_i18n.js';
import { getJuletraeetSamtaleT } from '../utils/juletraeet_samtale_i18n.js';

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
        .jt-melody-bar {
            margin: 0.9rem auto 1.35rem;
            background: rgba(15, 23, 42, 0.84);
            border: 1px solid rgba(255, 255, 255, 0.12);
            border-radius: 14px;
            padding: 0.75rem 1rem;
        }
        .jt-melody-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.65rem;
        }
        .jt-melody-label {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            font-size: 0.9rem;
            font-weight: 800;
            color: #f1f5f9;
        }
        .jt-melody-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            align-items: center;
        }
        .jt-yt-link {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            background: #dc2626;
            color: #ffffff;
            text-decoration: none;
            padding: 0.45rem 0.95rem;
            border-radius: 9px;
            font-size: 0.84rem;
            font-weight: 800;
            transition: background 0.16s ease;
        }
        .jt-yt-link:hover { background: #b91c1c; }
        .jt-yt-embed {
            margin-top: 0.85rem;
            border-radius: 10px;
            overflow: hidden;
            border: 1px solid rgba(255, 255, 255, 0.12);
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

        /* Tab 4: Sætningsopbygning via spørgsmål (stillads til Fane 5) */
        .jt-puzzle-card {
            background: rgba(15, 23, 42, 0.84);
            border: 1px solid rgba(255, 255, 255, 0.12);
            border-radius: 15px;
            padding: 1.1rem 1.2rem;
            margin-bottom: 1rem;
        }
        .jt-qslots-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            gap: 0.55rem;
            margin: 0.75rem 0;
        }
        .jt-qslot {
            background: #0b1220;
            border: 1.5px dashed rgba(148, 163, 184, 0.3);
            border-radius: 10px;
            padding: 0.55rem 0.7rem;
            min-height: 62px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            gap: 0.25rem;
            transition: all 0.18s ease;
        }
        .jt-qslot.active-step {
            border-style: solid;
            border-color: #38bdf8;
            background: rgba(14, 165, 233, 0.12);
            box-shadow: 0 0 0 2px rgba(56, 189, 248, 0.25);
        }
        .jt-qslot.filled-1 { border-style: solid; border-color: #38bdf8; background: rgba(56, 189, 248, 0.14); }
        .jt-qslot.filled-2 { border-style: solid; border-color: #4ade80; background: rgba(34, 197, 94, 0.14); }
        .jt-qslot.filled-3 { border-style: solid; border-color: #fb923c; background: rgba(249, 115, 22, 0.14); }
        .jt-qslot.filled-4 { border-style: solid; border-color: #c084fc; background: rgba(168, 85, 247, 0.14); }
        .jt-qslot-q {
            font-size: 0.74rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.03em;
            color: #94a3b8;
        }
        .jt-qslot.active-step .jt-qslot-q { color: #7dd3fc; }
        .jt-qslot-val {
            font-size: 0.94rem;
            font-weight: 800;
            color: #ffffff;
        }
        .jt-qslot-empty {
            font-size: 0.8rem;
            color: #475569;
            font-style: italic;
        }
        .jt-word-row {
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
            margin-top: 0.55rem;
        }
        .jt-word-btn {
            background: #1e293b;
            border: 1px solid rgba(255, 255, 255, 0.18);
            color: #f8fafc;
            border-radius: 9px;
            padding: 0.45rem 0.85rem;
            font-size: 0.9rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.15s ease;
        }
        .jt-word-btn:hover { border-color: #38bdf8; background: #26354d; }
        .jt-word-btn.used { opacity: 0.25; pointer-events: none; }
        .jt-word-btn.wrong-shake { border-color: #ef4444; background: rgba(239, 68, 68, 0.22); }
        .jt-bridge-cta {
            margin-top: 1.2rem;
            padding: 1rem 1.2rem;
            border-radius: 14px;
            background: rgba(14, 165, 233, 0.14);
            border: 1px solid rgba(56, 189, 248, 0.4);
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.75rem;
        }

        /* Tab 5: Samtale-puslesætninger (samme 4-boksers model som Godmorgen, lille land) */
        .jt-samtale-intro {
            background: rgba(15, 23, 42, 0.82);
            border: 1px solid rgba(56, 189, 248, 0.25);
            border-radius: 14px;
            padding: 1rem 1.2rem;
            margin-bottom: 1.1rem;
        }
        .jt-samtale-intro h2 {
            margin: 0 0 0.25rem;
            font-size: 1.15rem;
            font-weight: 800;
            color: #ffffff;
        }
        .jt-samtale-intro p {
            margin: 0;
            font-size: 0.88rem;
            color: #cbd5e1;
            line-height: 1.45;
        }
        .jt-samtale-card {
            background: rgba(15, 23, 42, 0.86);
            border: 1px solid rgba(255, 255, 255, 0.12);
            border-radius: 16px;
            padding: 1.15rem 1.25rem;
            margin-bottom: 1.15rem;
        }
        .jt-samtale-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.75rem;
            flex-wrap: wrap;
            margin-bottom: 0.8rem;
        }
        .jt-samtale-qwrap {
            display: flex;
            align-items: center;
            gap: 0.65rem;
            flex: 1;
            min-width: 220px;
        }
        .jt-samtale-qnum {
            width: 28px;
            height: 28px;
            border-radius: 50%;
            background: rgba(56, 189, 248, 0.2);
            border: 1px solid #38bdf8;
            color: #7dd3fc;
            font-weight: 900;
            font-size: 0.85rem;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
        }
        .jt-chat-q {
            font-size: 1.04rem;
            font-weight: 800;
            color: #f8fafc;
            margin: 0;
        }
        .jt-assembled-box {
            position: sticky;
            top: 0.65rem;
            z-index: 20;
            background: rgba(11, 18, 32, 0.96);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            border: 1.5px solid rgba(56, 189, 248, 0.42);
            border-radius: 12px;
            padding: 0.85rem 1rem;
            margin-bottom: 0.9rem;
            box-shadow: 0 10px 26px rgba(2, 6, 23, 0.55);
            transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .jt-assembled-box.jt-just-updated {
            border-color: rgba(125, 211, 252, 0.9);
            box-shadow: 0 10px 28px rgba(14, 165, 233, 0.28);
        }
        @media (max-width: 640px) {
            .jt-assembled-box {
                top: 0.4rem;
                padding: 0.7rem 0.85rem;
                max-height: 42vh;
                overflow-y: auto;
            }
            .jt-assembled-text {
                font-size: 0.96rem;
                line-height: 1.5;
            }
        }
        .jt-assembled-text {
            font-size: 1.05rem;
            line-height: 1.65;
            font-weight: 700;
            margin-bottom: 0.65rem;
            color: #f8fafc;
        }
        .jt-piece { padding: 0.08rem 0.28rem; border-radius: 5px; }
        .jt-piece-1 { color: #7dd3fc; background: rgba(56, 189, 248, 0.14); }
        .jt-piece-2 { color: #86efac; background: rgba(34, 197, 94, 0.14); }
        .jt-piece-3 { color: #fdba74; background: rgba(249, 115, 22, 0.14); }
        .jt-piece-4 { color: #d8b4fe; background: rgba(168, 85, 247, 0.14); }
        .jt-assembled-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
        }
        .jt-slot-row {
            margin-bottom: 0.7rem;
        }
        .jt-slot-row:last-child { margin-bottom: 0; }
        .jt-slot-head {
            display: flex;
            align-items: center;
            gap: 0.45rem;
            margin-bottom: 0.4rem;
            font-size: 0.82rem;
            font-weight: 800;
        }
        .jt-slot-num {
            width: 20px;
            height: 20px;
            border-radius: 50%;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-size: 0.72rem;
            font-weight: 900;
            color: #0b1220;
        }
        .jt-slot-num-1 { background: #38bdf8; }
        .jt-slot-num-2 { background: #4ade80; }
        .jt-slot-num-3 { background: #fb923c; }
        .jt-slot-num-4 { background: #c084fc; }
        .jt-slot-label-1 { color: #7dd3fc; }
        .jt-slot-label-2 { color: #86efac; }
        .jt-slot-label-3 { color: #fdba74; }
        .jt-slot-label-4 { color: #d8b4fe; }
        .jt-slot-chips {
            display: flex;
            flex-wrap: wrap;
            gap: 0.4rem;
        }
        .jt-slot-chip {
            background: #172133;
            border: 1px solid rgba(255, 255, 255, 0.14);
            color: #cbd5e1;
            border-radius: 9px;
            padding: 0.4rem 0.78rem;
            font-size: 0.85rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.15s ease;
        }
        .jt-slot-chip:hover { color: #ffffff; border-color: rgba(255, 255, 255, 0.35); }
        .jt-slot-chip.slot-active-1 { background: rgba(14, 165, 233, 0.28); border-color: #38bdf8; color: #ffffff; }
        .jt-slot-chip.slot-active-2 { background: rgba(34, 197, 94, 0.25); border-color: #4ade80; color: #ffffff; }
        .jt-slot-chip.slot-active-3 { background: rgba(249, 115, 22, 0.25); border-color: #fb923c; color: #ffffff; }
        .jt-slot-chip.slot-active-4 { background: rgba(168, 85, 247, 0.25); border-color: #c084fc; color: #ffffff; }
        .jt-samtale-intro-row {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.75rem;
        }
        .jt-samtale-tr-q {
            margin: 0.3rem 0 0;
            font-size: 0.86rem;
            color: #94a3b8;
            font-weight: 500;
            line-height: 1.4;
        }
        .jt-assembled-tr {
            margin-top: 0.45rem;
            padding-top: 0.45rem;
            border-top: 1px solid rgba(255, 255, 255, 0.08);
            font-size: 0.9rem;
            color: #94a3b8;
            font-weight: 500;
            line-height: 1.45;
        }
        .jt-slot-label-tr {
            font-size: 0.78rem;
            color: #94a3b8;
            font-weight: 500;
            margin-left: 0.35rem;
        }
        .jt-slot-chip {
            text-align: left;
            display: inline-flex;
            flex-direction: column;
            gap: 0.14rem;
        }
        .jt-chip-tr {
            display: block;
            font-size: 0.74rem;
            font-weight: 400;
            color: #94a3b8;
            line-height: 1.3;
        }
        .jt-slot-chip[class*="slot-active-"] .jt-chip-tr {
            color: rgba(255, 255, 255, 0.82);
        }
        .jt-panel[data-samtale-tr="off"] .jt-samtale-tr-q,
        .jt-panel[data-samtale-tr="off"] .jt-assembled-tr,
        .jt-panel[data-samtale-tr="off"] .jt-slot-label-tr,
        .jt-panel[data-samtale-tr="off"] .jt-chip-tr {
            display: none !important;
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

    // Hero Header (skåret ind til benet — info står kun én gang)
    const hero = document.createElement('div');
    hero.className = 'jt-hero';
    hero.innerHTML = `
        <div class="jt-hero-badge">${t.heroBadge}</div>
        <h1>Juletræet med sin pynt</h1>
        <p ${dirAttr}>${t.creditTitle}</p>
    `;
    viewContainer.appendChild(hero);

    // Melodi-bjælke (YouTube-link + valgfri indbygget afspiller)
    const melodyBar = document.createElement('div');
    melodyBar.className = 'jt-melody-bar';
    const ytLinkText = lang === 'en' ? 'Listen to melody on YouTube' : 'Hør melodi på YouTube';
    const showPlayerText = lang === 'en' ? 'Show player' : 'Vis afspiller';
    const hidePlayerText = lang === 'en' ? 'Hide player' : 'Skjul afspiller';
    melodyBar.innerHTML = `
        <div class="jt-melody-row">
            <span class="jt-melody-label">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
                <span>${lang === 'en' ? 'Melody: Juletræet med sin pynt' : 'Melodi: Juletræet med sin pynt'}</span>
            </span>
            <div class="jt-melody-actions">
                <a href="https://youtu.be/koQhGVhmtzY?si=k5jDustfXp4NTQCF" target="_blank" rel="noopener noreferrer" class="jt-yt-link">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>
                    <span>${ytLinkText}</span>
                </a>
                <button type="button" class="jt-pins-toggle" id="jt-toggle-yt">${showPlayerText}</button>
            </div>
        </div>
        <div class="jt-yt-embed" id="jt-yt-embed" style="display:none;">
            <iframe
                width="100%"
                height="315"
                src="https://www.youtube-nocookie.com/embed/koQhGVhmtzY"
                title="Juletræet med sin pynt - Melodi"
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen>
            </iframe>
        </div>
    `;
    const ytToggleBtn = melodyBar.querySelector('#jt-toggle-yt');
    const ytEmbedBox = melodyBar.querySelector('#jt-yt-embed');
    ytToggleBtn.onclick = () => {
        const isHidden = ytEmbedBox.style.display === 'none';
        ytEmbedBox.style.display = isHidden ? 'block' : 'none';
        ytToggleBtn.textContent = isHidden ? hidePlayerText : showPlayerText;
    };
    viewContainer.appendChild(melodyBar);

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
    // DATA: 12 PEGEFELTER PÅ VRIMLEBILLEDET (KRONOLOGISK FRA VERS 1 TIL VERS 5)
    // =========================================================================
    const christmasItems = [
        {
            num: 1, id: 'familie', cat: 'natur', catLabel: t.cats.forventning,
            quote: '»Juletræet med sin pynt venter på, vi får begyndt.« (1. vers)',
            title: t.items.familie.title,
            vocab: 'at vente på · at begynde → får begyndt · aldrig · grønt · kønt',
            desc: t.items.familie.desc,
            saetning: 'Juletræet står klar og venter på, at familien får begyndt.',
            x: 20, y: 46
        },
        {
            num: 2, id: 'skovbund', cat: 'magi', catLabel: t.cats.magi,
            quote: '»Aldrig har det vær’t så grønt, aldrig har det vær’t så kønt.« (1. vers)',
            title: t.items.skovbund.title,
            vocab: 'en grankogle · en gren · en gave → gaver · vær’t (været)',
            desc: t.items.skovbund.desc,
            saetning: 'Under træet ligger både gaver, nødder og små grankogler fra skoven.',
            x: 46, y: 92
        },
        {
            num: 3, id: 'stjerne', cat: 'pynt', catLabel: t.cats.pynt,
            quote: '»Og fra selve himlen gled vist den store stjerne ned.« (1. vers)',
            title: t.items.stjerne.title,
            vocab: 'en stjerne → stjernen · himlen · at glide → gled (datid) · vist (måske)',
            desc: t.items.stjerne.desc,
            saetning: 'Fra selve himlen gled den store stjerne ned i toppen af træet.',
            x: 50, y: 10
        },
        {
            num: 4, id: 'hjerter', cat: 'pynt', catLabel: t.cats.pynt,
            quote: '»Hjerter klippet med en saks af den fingernemme slags« (2. vers)',
            title: t.items.hjerter.title,
            vocab: 'et hjerte → hjerter · at klippe → klippet · en saks · fingernem',
            desc: t.items.hjerter.desc,
            saetning: 'Hjerterne er klippet og flettet med en saks af fingernemme hænder.',
            x: 42, y: 50
        },
        {
            num: 5, id: 'saks_bord', cat: 'pynt', catLabel: t.cats.pynt,
            quote: '»Hjerter klippet med en saks af den fingernemme slags« (2. vers)',
            title: t.items.saks_bord.title,
            vocab: 'en saks · glanspapir · nødder · grankogler · at lave julepynt',
            desc: t.items.saks_bord.desc,
            saetning: 'På bordet ligger saksen, rødt papir og nødder til julepynten.',
            x: 11, y: 85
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
            num: 8, id: 'lys', cat: 'magi', catLabel: t.cats.magi,
            quote: '»og når alle lys er tændt, og her lugter brunt og brændt, er det som en sommerdag der, hvor træet kommer fra.« (3. vers)',
            title: t.items.lys.title,
            vocab: 'et lys → lysene · at tænde → tændt · at lugte brunt og brændt · en sommerdag',
            desc: t.items.lys.desc,
            saetning: 'Når alle lys er tændt, dufter stuen som en varm sommerdag i skoven.',
            x: 41, y: 26
        },
        {
            num: 9, id: 'spind', cat: 'magi', catLabel: t.cats.magi,
            quote: '»Alle vegne ud og ind glimrer edderkoppespind« (4. vers)',
            title: t.items.spind.title,
            vocab: 'alle vegne · at glimre · et edderkoppespind · sølvtråde / englehår',
            desc: t.items.spind.desc,
            saetning: 'Alle vegne mellem grenene glimrer det fine edderkoppespind.',
            x: 56, y: 40
        },
        {
            num: 10, id: 'spurv', cat: 'magi', catLabel: t.cats.magi,
            quote: '»mon der ikke bor en spurv her i denne lille kurv?« (4. vers)',
            title: t.items.spurv.title,
            vocab: 'mon · en spurv · en kurv → kurven · at bo',
            desc: t.items.spurv.desc,
            saetning: 'Mon der bor en lille spurv her i denne flettede kurv?',
            x: 56, y: 54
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
    const rawFocus = (extraData.focusWord || extraData.targetWord || '').toString().toLowerCase().trim();
    const initialMatch = rawFocus
        ? christmasItems.find(it =>
            it.id === rawFocus ||
            it.title.toLowerCase().includes(rawFocus) ||
            it.vocab.toLowerCase().includes(rawFocus)
        )
        : null;
    let activeItemId = initialMatch ? initialMatch.id : christmasItems[0].id;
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
                    return `<button type="button" class="jt-pin ${it.id === activeItemId ? 'active' : ''} ${dimmed ? 'dimmed' : ''}" style="left:${it.x}%; top:${it.y}%;" data-id="${it.id}" data-word="${it.id}" title="${it.title}">${it.num}</button>`;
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
                history.replaceState(null, '', `#/${getLang()}/sang_juletraeet_pynt/ord/${encodeURIComponent(activeItemId)}`);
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

    // 12 pusleopgaver (samme 4-pladsers spørgsmålsmodel som Min Sprogskole)
    const t2q = getJuletraeetTab4T(lang);
    const sangPuzzles = [
        { verse: t.verseNums[0], slots: [t2q.q.hvem, t2q.q.goer_hvad, t2q.q.hvor, t2q.q.hvornaar_forrest.replace(/\s*\(.*?\)/, '')], target: ['Familien', 'venter', 'ved juletræet', 'juleaften'], pool: ['ved juletræet', 'juleaften', 'Familien', 'venter'] },
        { verse: t.verseNums[0], slots: [t2q.q.hvad, t2q.q.goer_hvad, t2q.q.hvordan, t2q.q.hvor], target: ['Juletræet', 'står', 'grønt og kønt', 'i stuen'], pool: ['grønt og kønt', 'Juletræet', 'i stuen', 'står'] },
        { verse: t.verseNums[0], slots: [t2q.q.hvor_forrest, t2q.q.goer_hvad_v2, t2q.q.hvad, t2q.q.hvor], target: ['Fra himlen', 'gled', 'den store stjerne', 'ned i toppen'], pool: ['den store stjerne', 'gled', 'Fra himlen', 'ned i toppen'] },
        { verse: t.verseNums[1], slots: [t2q.q.hvem, t2q.q.goer_hvad, t2q.q.hvad, t2q.q.med_hvad], target: ['Børnene', 'klipper', 'røde julehjerter', 'med en saks'], pool: ['røde julehjerter', 'med en saks', 'Børnene', 'klipper'] },
        { verse: t.verseNums[1], slots: [t2q.q.hvem, t2q.q.goer_hvad, t2q.q.hvad, t2q.q.hvor], target: ['De', 'lægger', 'saks og papir', 'på bordet'], pool: ['saks og papir', 'på bordet', 'De', 'lægger'] },
        { verse: t.verseNums[1], slots: [t2q.q.hvad, t2q.q.goer_hvad, t2q.q.hvad, t2q.q.hvor], target: ['Kræmmerhuset', 'får', 'let en skavank', 'på hanken'], pool: ['let en skavank', 'Kræmmerhuset', 'på hanken', 'får'] },
        { verse: t.verseNums[1], slots: [t2q.q.hvad, t2q.q.goer_hvad, t2q.q.hvordan, t2q.q.hvor], target: ['Kugler og flag', 'hænger', 'op og ned', 'på hele træet'], pool: ['op og ned', 'på hele træet', 'Kugler og flag', 'hænger'] },
        { verse: t.verseNums[2], slots: [t2q.q.hvad, t2q.q.goer_hvad, t2q.q.hvordan, t2q.q.hvor], target: ['Alle lysene', 'brænder', 'varmt og roligt', 'på grenene'], pool: ['varmt og roligt', 'Alle lysene', 'på grenene', 'brænder'] },
        { verse: t.verseNums[3], slots: [t2q.q.hvad, t2q.q.goer_hvad, t2q.q.hvordan, t2q.q.hvor], target: ['Sølvtrådene', 'glimrer', 'som edderkoppespind', 'mellem grenene'], pool: ['som edderkoppespind', 'mellem grenene', 'Sølvtrådene', 'glimrer'] },
        { verse: t.verseNums[3], slots: [t2q.q.hvor_forrest, t2q.q.goer_hvad_v2, t2q.q.hvem, t2q.q.hvor], target: ['I den lille kurv', 'bor', 'der måske en spurv', 'midt på træet'], pool: ['der måske en spurv', 'bor', 'I den lille kurv', 'midt på træet'] },
        { verse: t.verseNums[4], slots: [t2q.q.hvem, t2q.q.goer_hvad, t2q.q.hvem, t2q.q.hvor], target: ['Juletræet', 'hilser', 'os alle', 'fra eg og bøg'], pool: ['os alle', 'fra eg og bøg', 'Juletræet', 'hilser'] },
        { verse: t.verseNums[4], slots: [t2q.q.hvad, t2q.q.goer_hvad, t2q.q.hvad, t2q.q.hvor], target: ['Solen', 'ønsker', 'os glædelig jul', 'fra sit skjul'], pool: ['os glædelig jul', 'Solen', 'fra sit skjul', 'ønsker'] }
    ];

    const sangPuzBox = document.createElement('div');
    sangPuzBox.className = 'jt-puzzle-card';
    sangPuzBox.style.marginTop = '1.25rem';
    let sangPuzIdx = 0;
    let sangPuzPlaced = [];
    let sangPuzStatus = null;
    const slotHex = ['#38bdf8', '#4ade80', '#fb923c', '#c084fc'];

    function renderSangPuzzle() {
        const puz = sangPuzzles[sangPuzIdx];
        const fullTarget = puz.target.join(' ') + '.';
        sangPuzBox.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.7rem;">
                <div>
                    <div style="font-weight:800; color:#7dd3fc; font-size:0.98rem;" ${dirAttr}>${t2q.introTitle}</div>
                    <div style="font-size:0.8rem; color:#94a3b8;">${puz.verse}</div>
                </div>
                <span class="jt-detail-badge">${sangPuzIdx + 1} / ${sangPuzzles.length}</span>
            </div>
            <div class="jt-qslots-grid jt-ltr">
                ${[0, 1, 2, 3].map(i => `
                    <div class="jt-qslot" data-sp-rm="${i}" style="cursor:pointer; border-style:${sangPuzPlaced[i] ? 'solid' : 'dashed'}; border-color:${sangPuzPlaced[i] ? slotHex[i] : 'rgba(148,163,184,0.3)'};">
                        <span class="jt-qslot-q" style="color:${slotHex[i]};" ${dirAttr}>${i + 1}. ${puz.slots[i]}</span>
                        <span class="${sangPuzPlaced[i] ? 'jt-qslot-val' : 'jt-qslot-empty'}">${sangPuzPlaced[i] || '—'}</span>
                    </div>
                `).join('')}
            </div>
            <div class="jt-word-row jt-ltr" style="margin-bottom:0.8rem;">
                ${puz.pool.map(w => `
                    <button type="button" class="jt-word-btn ${sangPuzPlaced.includes(w) ? 'used' : ''}" data-sp-add="${w}">${w}</button>
                `).join('')}
            </div>
            <div style="display:flex; gap:0.45rem; flex-wrap:wrap; align-items:center;">
                <button type="button" class="jt-audio-btn" id="sp-check" ${sangPuzPlaced.length < 4 ? 'disabled style="opacity:0.45; cursor:not-allowed;"' : ''}>${lang === 'en' ? 'Check sentence' : 'Tjek sætning'}</button>
                <button type="button" class="jt-pins-toggle" id="sp-clear">${t.ui.clear}</button>
                ${sangPuzStatus === 'ok' ? `<button type="button" class="jt-audio-btn" id="sp-listen">${monoSvgs.audio} <span>${t.ui.listen}</span></button>` : ''}
                <div style="margin-left:auto; display:flex; gap:0.4rem;">
                    ${sangPuzIdx > 0 ? `<button type="button" class="jt-pins-toggle" id="sp-prev">←</button>` : ''}
                    <button type="button" class="jt-audio-btn" id="sp-next">${sangPuzIdx < sangPuzzles.length - 1 ? (lang === 'en' ? 'Next puzzle →' : 'Næste pusleopgave →') : (lang === 'en' ? 'Start over' : 'Start forfra')}</button>
                </div>
            </div>
            ${sangPuzStatus ? `<div style="margin-top:0.65rem; font-size:0.9rem; font-weight:700; color:${sangPuzStatus === 'ok' ? '#4ade80' : '#fca5a5'};" ${sangPuzStatus === 'ok' ? 'class="jt-ltr"' : dirAttr}>${sangPuzStatus === 'ok' ? `»${fullTarget}«` : t.ui.puzzleWrong}</div>` : ''}
        `;

        sangPuzBox.querySelectorAll('[data-sp-add]').forEach(btn => {
            btn.onclick = () => {
                if (sangPuzPlaced.length < 4 && !sangPuzPlaced.includes(btn.dataset.spAdd)) {
                    sangPuzPlaced.push(btn.dataset.spAdd);
                    sangPuzStatus = null;
                    renderSangPuzzle();
                }
            };
        });
        sangPuzBox.querySelectorAll('[data-sp-rm]').forEach(slot => {
            slot.onclick = () => {
                const idx = Number(slot.dataset.spRm);
                if (sangPuzPlaced[idx]) {
                    sangPuzPlaced.splice(idx, 1);
                    sangPuzStatus = null;
                    renderSangPuzzle();
                }
            };
        });
        sangPuzBox.querySelector('#sp-check').onclick = () => {
            if (sangPuzPlaced.length < 4) return;
            sangPuzStatus = sangPuzPlaced.every((w, i) => w === puz.target[i]) ? 'ok' : 'wrong';
            if (sangPuzStatus === 'ok') speakDanish(fullTarget, null, 0.9);
            renderSangPuzzle();
        };
        sangPuzBox.querySelector('#sp-clear').onclick = () => {
            sangPuzPlaced = [];
            sangPuzStatus = null;
            renderSangPuzzle();
        };
        const spListen = sangPuzBox.querySelector('#sp-listen');
        if (spListen) spListen.onclick = (e) => speakDanish(fullTarget, e.currentTarget, 0.9);
        const spPrev = sangPuzBox.querySelector('#sp-prev');
        if (spPrev) spPrev.onclick = () => { sangPuzIdx--; sangPuzPlaced = []; sangPuzStatus = null; renderSangPuzzle(); };
        sangPuzBox.querySelector('#sp-next').onclick = () => {
            sangPuzIdx = (sangPuzIdx + 1) % sangPuzzles.length;
            sangPuzPlaced = [];
            sangPuzStatus = null;
            renderSangPuzzle();
        };
    }
    renderSangPuzzle();
    panel2.appendChild(sangPuzBox);

    panelsHolder.appendChild(panel2);

    // =========================================================================
    // TAB 3: ORD-DETEKTIV (BILLEDJAGT PÅ VRIMLEBILLEDET)
    // =========================================================================
    const panel3 = document.createElement('div');
    panel3.className = `jt-panel ${currentTab === 'tab_detektiv' ? 'active' : ''}`;
    panel3.dataset.panel = 'tab_detektiv';

    const daT = getJuletraeetT('da');
    const huntQuestions = [
        { targetId: 'stjerne', q: daT.hunt[0].q, hint: t.hunt[0].hint },
        { targetId: 'saks_bord', q: daT.hunt[1].q, hint: t.hunt[1].hint },
        { targetId: 'lys', q: daT.hunt[2].q, hint: t.hunt[2].hint },
        { targetId: 'spind', q: daT.hunt[3].q, hint: t.hunt[3].hint },
        { targetId: 'spurv', q: daT.hunt[4].q, hint: t.hunt[4].hint },
        { targetId: 'kraemmerhus', q: daT.hunt[5].q, hint: t.hunt[5].hint },
        { targetId: 'eg_og_boeg', q: daT.hunt[6].q, hint: t.hunt[6].hint },
        { targetId: 'solen', q: daT.hunt[7].q, hint: t.hunt[7].hint }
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
                    <p class="jt-det-prompt jt-ltr">${cur.q}</p>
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
    // TAB 4: SÆTNINGSOPBYGNING VIA SPØRGSMÅL (STILLADS TIL FANE 5)
    // Konstaterende sætninger som man siger i stuen sammen med familien på billedet
    // =========================================================================
    const panel4 = document.createElement('div');
    panel4.className = `jt-panel ${currentTab === 'tab_saetning' ? 'active' : ''}`;
    panel4.dataset.panel = 'tab_saetning';

    const t4 = getJuletraeetTab4T(lang);
    const puzzles = [
        {
            id: 'p1',
            context: t4.contexts[0],
            steps: [
                { q: `1. ${t4.q.hvem}`, color: '1', ans: 'Familien' },
                { q: `2. ${t4.q.goer_hvad}`, color: '2', ans: 'står' },
                { q: `3. ${t4.q.hvor}`, color: '3', ans: 'ved det grønne juletræ' },
                { q: `4. ${t4.q.hvordan}`, color: '4', ans: 'og holder i hånd.' }
            ],
            shuffled: ['ved det grønne juletræ', 'Familien', 'og holder i hånd.', 'står']
        },
        {
            id: 'p2',
            context: t4.contexts[1],
            steps: [
                { q: `1. ${t4.q.hvem}`, color: '1', ans: 'Børnene' },
                { q: `2. ${t4.q.goer_hvad}`, color: '2', ans: 'klipper' },
                { q: `3. ${t4.q.hvad}`, color: '3', ans: 'røde julehjerter' },
                { q: `4. ${t4.q.med_hvad}`, color: '4', ans: 'med en saks.' }
            ],
            shuffled: ['røde julehjerter', 'med en saks.', 'Børnene', 'klipper']
        },
        {
            id: 'p3',
            context: t4.contexts[2],
            steps: [
                { q: `1. ${t4.q.hvor_forrest}`, color: '1', ans: 'I toppen af træet' },
                { q: `2. ${t4.q.goer_hvad_v2}`, color: '2', ans: 'sidder' },
                { q: `3. ${t4.q.hvad}`, color: '3', ans: 'en stor guldstjerne' },
                { q: `4. ${t4.q.hvordan}`, color: '4', ans: 'og skinner.' }
            ],
            shuffled: ['en stor guldstjerne', 'sidder', 'I toppen af træet', 'og skinner.']
        },
        {
            id: 'p4',
            context: t4.contexts[3],
            steps: [
                { q: `1. ${t4.q.hvad}`, color: '1', ans: 'De tændte lys' },
                { q: `2. ${t4.q.goer_hvad}`, color: '2', ans: 'gør' },
                { q: `3. ${t4.q.hvad}`, color: '3', ans: 'hele stuen varm' },
                { q: `4. ${t4.q.hvorfor}`, color: '4', ans: 'mens det dufter af gran.' }
            ],
            shuffled: ['hele stuen varm', 'De tændte lys', 'mens det dufter af gran.', 'gør']
        },
        {
            id: 'p5',
            context: t4.contexts[4],
            steps: [
                { q: `1. ${t4.q.hvor_forrest}`, color: '1', ans: 'Uden for vinduet' },
                { q: `2. ${t4.q.goer_hvad_v2}`, color: '2', ans: 'skinner' },
                { q: `3. ${t4.q.hvad}`, color: '3', ans: 'vintersolen' },
                { q: `4. ${t4.q.hvor}`, color: '4', ans: 'over eg og bøg.' }
            ],
            shuffled: ['vintersolen', 'Uden for vinduet', 'over eg og bøg.', 'skinner']
        },
        {
            id: 'p6',
            context: t4.contexts[5],
            steps: [
                { q: `1. ${t4.q.hvornaar_forrest}`, color: '1', ans: 'I juleferien' },
                { q: `2. ${t4.q.goer_hvad_v2}`, color: '2', ans: 'slapper' },
                { q: `3. ${t4.q.hvem}`, color: '3', ans: 'jeg' },
                { q: `4. ${t4.q.med_hvem}`, color: '4', ans: 'af sammen med min familie.' }
            ],
            shuffled: ['jeg', 'af sammen med min familie.', 'I juleferien', 'slapper']
        }
    ];
    const puzzleState = {};

    function renderPanel4() {
        panel4.innerHTML = `
            <div class="jt-samtale-intro">
                <h2 ${dirAttr}>${t4.introTitle}</h2>
                <p ${dirAttr}>${t4.introDesc}</p>
            </div>
        `;

        puzzles.forEach(pz => {
            const st = puzzleState[pz.id] || { step: 0, wrongWord: '', fb: '' };
            const done = st.step >= pz.steps.length;
            const activeStep = !done ? pz.steps[st.step] : null;
            const fullSentence = pz.steps.map(s => s.ans).join(' ');

            const card = document.createElement('div');
            card.className = 'jt-puzzle-card';
            card.innerHTML = `
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
                    <div style="font-weight:800; color:#7dd3fc; font-size:0.95rem;" ${dirAttr}>${pz.context}</div>
                    ${st.step > 0 ? `<button type="button" class="jt-pins-toggle" data-reset="1">${t.ui.reset}</button>` : ''}
                </div>
                <div class="jt-qslots-grid jt-ltr">
                    ${pz.steps.map((s, idx) => {
                        const isFilled = idx < st.step;
                        const isActive = idx === st.step;
                        return `
                            <div class="jt-qslot ${isFilled ? `filled-${s.color}` : ''} ${isActive ? 'active-step' : ''}">
                                <span class="jt-qslot-q" ${dirAttr}>${s.q}</span>
                                ${isFilled
                                    ? `<span class="jt-qslot-val">${s.ans}</span>`
                                    : `<span class="jt-qslot-empty" ${dirAttr}>${isActive ? t4.pickBelow : '...'}</span>`}
                            </div>
                        `;
                    }).join('')}
                </div>
                ${done ? `
                    <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.5rem; margin-top:0.5rem;">
                        <div style="color:#4ade80; font-weight:800; font-size:0.95rem;" class="jt-ltr">»${fullSentence}«</div>
                        <div style="display:flex; gap:0.4rem;">
                            <button type="button" class="jt-audio-btn" data-speak-full="0.9">${monoSvgs.audio} <span>${t.ui.listen}</span></button>
                            <button type="button" class="jt-audio-btn" data-speak-full="0.68">${monoSvgs.audio} <span>${t.ui.slow}</span></button>
                        </div>
                    </div>
                ` : `
                    <div class="jt-word-row jt-ltr">
                        ${pz.shuffled.map(w => {
                            const used = pz.steps.slice(0, st.step).some(s => s.ans === w);
                            const isWrong = st.wrongWord === w;
                            return `<button type="button" class="jt-word-btn ${used ? 'used' : ''} ${isWrong ? 'wrong-shake' : ''}" data-pick="${w}">${w}</button>`;
                        }).join('')}
                    </div>
                    ${st.fb ? `<div style="margin-top:0.5rem; color:#fca5a5; font-weight:700; font-size:0.85rem;" ${dirAttr}>${st.fb}</div>` : ''}
                `}
            `;

            card.querySelectorAll('[data-pick]').forEach(b => {
                b.onclick = () => {
                    const picked = b.dataset.pick;
                    if (activeStep && picked === activeStep.ans) {
                        const nextStep = st.step + 1;
                        puzzleState[pz.id] = { step: nextStep, wrongWord: '', fb: '' };
                        if (nextStep >= pz.steps.length) {
                            speakDanish(fullSentence, null, 0.9);
                        }
                        renderPanel4();
                    } else if (activeStep) {
                        puzzleState[pz.id] = {
                            step: st.step,
                            wrongWord: picked,
                            fb: `${t4.tryAgainPrefix} ${activeStep.q}`
                        };
                        renderPanel4();
                    }
                };
            });

            card.querySelectorAll('[data-speak-full]').forEach(b => {
                b.onclick = () => speakDanish(fullSentence, b, Number(b.dataset.speakFull));
            });

            const rst = card.querySelector('[data-reset]');
            if (rst) {
                rst.onclick = () => {
                    puzzleState[pz.id] = { step: 0, wrongWord: '', fb: '' };
                    renderPanel4();
                };
            }
            panel4.appendChild(card);
        });

        const bridge = document.createElement('div');
        bridge.className = 'jt-bridge-cta';
        bridge.innerHTML = `
            <span style="font-weight:700; color:#e0f2fe; font-size:0.92rem;" ${dirAttr}>${t4.bridgeText}</span>
            <button type="button" class="jt-audio-btn" id="jt-goto-samtale">${t4.bridgeBtn}</button>
        `;
        bridge.querySelector('#jt-goto-samtale').onclick = () => switchTab('tab_samtale');
        panel4.appendChild(bridge);
    }
    renderPanel4();
    panelsHolder.appendChild(panel4);

    // =========================================================================
    // TAB 5: SAMTALE & PUSLESÆTNINGER (6 SPØRGSMÅL · 4-BOKSERS MODEL)
    // =========================================================================
    const panelSamtale = document.createElement('div');
    panelSamtale.className = `jt-panel ${currentTab === 'tab_samtale' ? 'active' : ''}`;
    panelSamtale.dataset.panel = 'tab_samtale';

    const tSam = getJuletraeetSamtaleT(lang);
    let samtaleShowTr = Boolean(tSam);
    panelSamtale.dataset.samtaleTr = samtaleShowTr ? 'on' : 'off';

    const samtaleIntro = document.createElement('div');
    samtaleIntro.className = 'jt-samtale-intro';
    samtaleIntro.innerHTML = `
        <div class="jt-samtale-intro-row">
            <div>
                <h2 ${dirAttr}>${tSam ? tSam.introTitle : 'Byg dine egne svar: December, traditioner & vinterlys'}</h2>
                <p ${dirAttr}>${tSam ? tSam.introDesc : 'Klik på brikkerne i de 4 farvede bokse for at sammensætte dit eget svar, og lyt til udtalen.'}</p>
            </div>
            ${tSam ? `<button type="button" class="jt-pins-toggle" id="jt-samtale-tr-toggle" ${dirAttr}>${tSam.supportOn}</button>` : ''}
        </div>
    `;
    const trToggleBtn = samtaleIntro.querySelector('#jt-samtale-tr-toggle');
    if (trToggleBtn && tSam) {
        trToggleBtn.onclick = () => {
            samtaleShowTr = !samtaleShowTr;
            panelSamtale.dataset.samtaleTr = samtaleShowTr ? 'on' : 'off';
            trToggleBtn.textContent = samtaleShowTr ? tSam.supportOn : tSam.daOnly;
        };
    }
    panelSamtale.appendChild(samtaleIntro);

    const samtalePuzzles = [
        {
            num: 1,
            q: 'Hvordan fejrer man december eller vinteren der, hvor du kommer fra?',
            slots: [
                {
                    label: 'Start (Hvor & hvem)',
                    color: '1',
                    chips: ['I mit hjemland fejrer vi', 'Min familie og jeg plejer at fejre', 'Hvor jeg kommer fra, samles man om', 'Vi holder ikke jul, men vi fejrer', 'I december nyder vi']
                },
                {
                    label: 'Tradition / Fest',
                    color: '2',
                    chips: ['nytår og vinterferie', 'en stor familiefest med god mad', 'jul med lys og gaver', 'vinterens højtider', 'hyggelige aftener indendørs', 'lysene i gaderne og butikkerne']
                },
                {
                    label: 'Hvad gør man?',
                    color: '3',
                    chips: ['hvor vi spiser varm mad sammen', 'hvor vi giver hinanden små gaver', 'hvor vi besøger familie og venner', 'hvor vi synger og hører musik', 'hvor børnene leger og får søde sager']
                },
                {
                    label: 'Afrunding',
                    color: '4',
                    chips: ['og det giver en dejlig stemning.', 'selvom det er koldt udenfor.', 'og det glæder jeg mig altid til.', 'på vores helt egen måde.', '(ingen ekstra)']
                }
            ],
            defaults: [0, 0, 0, 0]
        },
        {
            num: 2,
            q: 'Hvad synes du om den danske tradition med juletræ og dans?',
            slots: [
                {
                    label: 'Din holdning',
                    color: '1',
                    chips: ['Jeg synes, at traditionen med juletræ', 'Efter min mening er dansen om træet', 'Første gang jeg så et dansk juletræ, syntes jeg, det', 'Jeg kan rigtig godt lide, at familien', 'Jeg bliver glad, når jeg ser, at man']
                },
                {
                    label: 'Oplevelse / Indtryk',
                    color: '2',
                    chips: ['er meget hyggelig og varm', 'er lidt anderledes, men rigtig sød', 'skaber et stærkt fællesskab', 'holder hinanden i hånden og synger', 'sætter små danske flag og levende lys på træet']
                },
                {
                    label: 'Begrundelse',
                    color: '3',
                    chips: ['fordi børn og voksne er sammen', 'fordi det gør stuen lys i mørket', 'fordi alle kan synge med på sangene', 'fordi træet dufter friskt af skov', 'fordi man tager sig tid til hinanden']
                },
                {
                    label: 'Afrunding',
                    color: '4',
                    chips: ['juleaften den 24. december.', 'og det vil jeg gerne prøve igen.', 'som en smuk dansk tradition.', 'midt i den mørke vinter.', '(ingen ekstra)']
                }
            ],
            defaults: [0, 0, 0, 0]
        },
        {
            num: 3,
            q: 'Hvad spiser eller drikker du helst, når det er koldt og mørkt udenfor?',
            slots: [
                {
                    label: 'Når det er koldt',
                    color: '1',
                    chips: ['Når det er koldt udenfor, drikker jeg helst', 'På en mørk decemberaften elsker jeg', 'I vintermånederne laver jeg gerne', 'Efter en kold gåtur vil jeg gerne have', 'Sammen med venner nyder jeg ofte']
                },
                {
                    label: 'Mad & Drikke',
                    color: '2',
                    chips: ['varm te med citron eller krydderier', 'en stor kop kaffe eller varm kakao', 'hjemmelavet suppe og frisk brød', 'lune æbleskiver og pebernødder', 'risengrød med kanel og smør', 'varm mad fra mit eget hjemland']
                },
                {
                    label: 'Hvor & med hvem?',
                    color: '3',
                    chips: ['hjemme i sofaen med et tæppe', 'rundt om bordet med min familie', 'på en hyggelig café i byen', 'med tændte stearinlys på bordet', 'mens jeg snakker med gode venner']
                },
                {
                    label: 'Afrunding',
                    color: '4',
                    chips: ['fordi det giver varme i kroppen.', 'og det smager helt fantastisk.', 'så glemmer man kulden udenfor.', 'og så er det rigtig hygge.', '(ingen ekstra)']
                }
            ],
            defaults: [0, 0, 0, 0]
        },
        {
            num: 4,
            q: 'Hvilken pynt eller detalje på juletræet kan du bedst lide – og hvorfor?',
            slots: [
                {
                    label: 'Dit valg',
                    color: '1',
                    chips: ['Jeg kan bedst lide', 'Min yndlingspynt på træet er', 'Jeg lægger altid mærke til', 'Jeg synes, det fineste på træet er', 'Hvis jeg skal pynte et træ, vælger jeg']
                },
                {
                    label: 'Pynt / Detalje',
                    color: '2',
                    chips: ['den store guldstjerne i toppen', 'de flettede røde og hvide julehjerter', 'de levende hvide stearinlys', 'kræmmerhusene med nødder i', 'de små danske flag og glaskugler', 'den lille spurv i kurven og sølvtrådene']
                },
                {
                    label: 'Hvorfor?',
                    color: '3',
                    chips: ['fordi det er lavet i hånden', 'fordi det lyser så varmt i stuen', 'fordi det minder om skoven og naturen', 'fordi det ser festligt og farverigt ud', 'fordi det hører til i sangen']
                },
                {
                    label: 'Afrunding',
                    color: '4',
                    chips: ['og det gør træet helt levende.', 'og jeg vil gerne prøve at flette selv.', 'når hele familien kigger på træet.', 'fra top til tå.', '(ingen ekstra)']
                }
            ],
            defaults: [0, 0, 0, 0]
        },
        {
            num: 5,
            q: 'Hvordan mærker du mørket og lyset i Danmark i december?',
            slots: [
                {
                    label: 'Din oplevelse',
                    color: '1',
                    chips: ['I december synes jeg, at mørket', 'Når dagene er korte i Danmark, bliver jeg', 'Jeg har lagt mærke til, at danskerne', 'Lige efter den 21. december glæder jeg mig over, at', 'Om vinteren har jeg ekstra meget brug for']
                },
                {
                    label: 'Mørke & Lys',
                    color: '2',
                    chips: ['kan føles lidt tungt om eftermiddagen', 'tænder stearinlys og lyskæder overalt', 'det langsomt lysner dag for dag', 'solen kigger frem fra sit skjul', 'frisk luft og dagslys midt på dagen', 'træt tidligere end om sommeren']
                },
                {
                    label: 'Hvad hjælper dig?',
                    color: '3',
                    chips: ['så jeg går en tur, mens det er lyst', 'og lysene i vinduerne gør mig glad', 'så jeg hygger mig inde med te og musik', 'og jeg glæder mig allerede til foråret', 'og jeg tænder selv levende lys derhjemme']
                },
                {
                    label: 'Afrunding',
                    color: '4',
                    chips: ['præcis som i sangens sidste vers.', 'så vinteren føles lettere.', 'sammen med dem, jeg holder af.', 'indtil de lyse dage kommer tilbage.', '(ingen ekstra)']
                }
            ],
            defaults: [0, 0, 0, 0]
        },
        {
            num: 6,
            q: 'Hvad betyder naturen og skoven for dig om vinteren?',
            slots: [
                {
                    label: 'Forhold til naturen',
                    color: '1',
                    chips: ['For mig betyder naturen om vinteren', 'Selvom det er koldt, elsker jeg at gå i', 'Når jeg mærker duften af gran og skov,', 'Jeg kan godt lide at tage lidt natur med ind,', 'I en dansk vinterskov med eg og bøg']
                },
                {
                    label: 'Hvad oplever du?',
                    color: '2',
                    chips: ['ro i hovedet og frisk luft', 'skoven mellem de høje træer', 'minder det mig om en varm sommerdag', 'som grønne grene og kogler i stuen', 'kan man høre fuglene og mærke stilheden', 'smuk hvid sne og klar vinterluft']
                },
                {
                    label: 'Aktivitet / Følelse',
                    color: '3',
                    chips: ['hvor jeg kan slappe helt af', 'når jeg går tur i weekenden', 'som giver mig ny energi i hverdagen', 'hvor man glemmer travlheden i byen', 'sammen med min familie eller alene']
                },
                {
                    label: 'Afrunding',
                    color: '4',
                    chips: ['og det gør mig i godt humør.', 'selv på en grå vinterdag.', 'og så smager varm kaffe endnu bedre bagefter.', 'fordi naturen altid lever videre.', '(ingen ekstra)']
                }
            ],
            defaults: [0, 0, 0, 0]
        },
        {
            num: 7,
            q: 'Hvis du ikke holder jul, hvad laver du så i juleferien?',
            slots: [
                {
                    label: 'Start (I juleferien)',
                    color: '1',
                    chips: ['Jeg holder ikke jul, så i juleferien', 'Når der er juleferie, plejer jeg at', 'I fridagene i december kan jeg godt lide at', 'Selvom jeg ikke holder jul, nyder jeg at', 'Hvis jeg har fri i juleferien, vil jeg helst']
                },
                {
                    label: 'Aktivitet',
                    color: '2',
                    chips: ['slappe helt af derhjemme', 'besøge min familie og mine venner', 'lave god mad og se film', 'rejse på ferie eller besøge mit hjemland', 'gå lange ture i byen eller naturen', 'arbejde, fordi der er ekstra vagter', 'læse dansk og øve mig i ro og mag']
                },
                {
                    label: 'Med hvem / Hvordan?',
                    color: '3',
                    chips: ['sammen med min familie', 'sammen med gode venner', 'i roligt tempo uden stress', 'mens gaderne er stille og rolige', 'og sove længe om morgenen']
                },
                {
                    label: 'Afrunding',
                    color: '4',
                    chips: ['så jeg får ny energi til det nye år.', 'og det er dejligt med nogle fridage.', 'fordi alt alligevel holder lukket.', 'inden hverdagen begynder igen.', '(ingen ekstra)']
                }
            ],
            defaults: [0, 0, 0, 0]
        }
    ];

    samtalePuzzles.forEach((pz, pzIdx) => {
        const currentChoices = [...pz.defaults];
        const trPz = (tSam && Array.isArray(tSam.puzzles)) ? tSam.puzzles[pzIdx] : null;
        const card = document.createElement('div');
        card.className = 'jt-samtale-card';

        const head = document.createElement('div');
        head.className = 'jt-samtale-head';
        head.innerHTML = `
            <div class="jt-samtale-qwrap">
                <span class="jt-samtale-qnum">${pz.num}</span>
                <div>
                    <h3 class="jt-chat-q jt-ltr">${pz.q}</h3>
                    ${trPz && trPz.q ? `<p class="jt-samtale-tr-q" ${dirAttr}>${trPz.q}</p>` : ''}
                </div>
            </div>
            <button type="button" class="jt-audio-btn jt-speak-q">${monoSvgs.audio} <span>${tSam ? tSam.listenQ : 'Lyt til spørgsmål'}</span></button>
        `;
        head.querySelector('.jt-speak-q').onclick = (e) => speakDanish(pz.q, e.currentTarget, 0.88);
        card.appendChild(head);

        const assembledBox = document.createElement('div');
        assembledBox.className = 'jt-assembled-box jt-ltr';

        const assembledText = document.createElement('div');
        assembledText.className = 'jt-assembled-text';
        assembledBox.appendChild(assembledText);

        let assembledTr = null;
        if (trPz) {
            assembledTr = document.createElement('div');
            assembledTr.className = 'jt-assembled-tr';
            if (isRtl) assembledTr.setAttribute('dir', 'rtl');
            assembledBox.appendChild(assembledTr);
        }

        const actionsRow = document.createElement('div');
        actionsRow.className = 'jt-assembled-actions';
        actionsRow.innerHTML = `
            <button type="button" class="jt-audio-btn jt-listen-ans">${monoSvgs.audio} <span>${tSam ? tSam.listenAns : 'Lyt til dit svar'}</span></button>
            <button type="button" class="jt-audio-btn jt-listen-slow">${monoSvgs.audio} <span>${t.ui.slow}</span></button>
            <button type="button" class="jt-pins-toggle jt-reset-ans">${t.ui.reset}</button>
        `;
        assembledBox.appendChild(actionsRow);
        card.appendChild(assembledBox);

        const slotsWrap = document.createElement('div');
        slotsWrap.className = 'jt-ltr';

        function getParts() {
            const parts = [];
            pz.slots.forEach((slot, sIdx) => {
                const cIdx = currentChoices[sIdx];
                const txt = slot.chips[cIdx];
                if (txt && txt !== '(ingen ekstra)') {
                    const trTxt = (trPz && trPz.chips && trPz.chips[sIdx]) ? trPz.chips[sIdx][cIdx] : '';
                    parts.push({ text: txt, trText: trTxt, color: slot.color });
                }
            });
            return parts;
        }

        function getSpoken(parts) {
            let full = parts.map(p => p.text).join(' ').trim().replace(/\s+([.,!?;])/g, '$1');
            if (!/[.!?]$/.test(full)) full += '.';
            return full;
        }

        function updateDisplay() {
            const parts = getParts();
            let html = parts.map(p => `<span class="jt-piece jt-piece-${p.color}">${p.text}</span>`).join(' ');
            if (parts.length > 0 && !/[.!?]$/.test(parts[parts.length - 1].text)) {
                html += '<span>.</span>';
            }
            assembledText.innerHTML = `»${html}«`;

            if (assembledTr) {
                const trParts = parts.map(p => p.trText).filter(Boolean);
                let trSentence = trParts.join(' ').trim().replace(/\s+([.,!?;،。])/g, '$1');
                if (trSentence && !/[.!?。؟]$/.test(trSentence)) trSentence += '.';
                assembledTr.textContent = trSentence;
            }
        }

        const chipGroups = [];
        pz.slots.forEach((slot, sIdx) => {
            const trLabel = (trPz && trPz.labels && trPz.labels[sIdx]) ? trPz.labels[sIdx] : '';
            const trChips = (trPz && trPz.chips && trPz.chips[sIdx]) ? trPz.chips[sIdx] : null;
            const row = document.createElement('div');
            row.className = 'jt-slot-row';
            row.innerHTML = `
                <div class="jt-slot-head">
                    <span class="jt-slot-num jt-slot-num-${slot.color}">${sIdx + 1}</span>
                    <span class="jt-slot-label-${slot.color}">${slot.label}:</span>
                    ${trLabel ? `<span class="jt-slot-label-tr" ${dirAttr}>${trLabel}</span>` : ''}
                </div>
            `;
            const group = document.createElement('div');
            group.className = 'jt-slot-chips';
            slot.chips.forEach((cText, cIdx) => {
                const trChipTxt = (trChips && trChips[cIdx]) ? trChips[cIdx] : '';
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = `jt-slot-chip ${currentChoices[sIdx] === cIdx ? `slot-active-${slot.color}` : ''}`;
                btn.innerHTML = `
                    <span>${cText}</span>
                    ${trChipTxt ? `<span class="jt-chip-tr" ${dirAttr}>${trChipTxt}</span>` : ''}
                `;
                btn.onclick = () => {
                    currentChoices[sIdx] = cIdx;
                    group.querySelectorAll('.jt-slot-chip').forEach((b, idx) => {
                        b.className = `jt-slot-chip ${idx === cIdx ? `slot-active-${slot.color}` : ''}`;
                    });
                    updateDisplay();
                    assembledBox.classList.remove('jt-just-updated');
                    void assembledBox.offsetWidth;
                    assembledBox.classList.add('jt-just-updated');
                    setTimeout(() => assembledBox.classList.remove('jt-just-updated'), 450);
                };
                group.appendChild(btn);
            });
            chipGroups.push({ group, color: slot.color });
            row.appendChild(group);
            slotsWrap.appendChild(row);
        });

        card.appendChild(slotsWrap);

        actionsRow.querySelector('.jt-listen-ans').onclick = (e) => speakDanish(getSpoken(getParts()), e.currentTarget, 0.9);
        actionsRow.querySelector('.jt-listen-slow').onclick = (e) => speakDanish(getSpoken(getParts()), e.currentTarget, 0.68);
        actionsRow.querySelector('.jt-reset-ans').onclick = () => {
            pz.defaults.forEach((defIdx, sIdx) => {
                currentChoices[sIdx] = defIdx;
                const { group, color } = chipGroups[sIdx];
                group.querySelectorAll('.jt-slot-chip').forEach((b, idx) => {
                    b.className = `jt-slot-chip ${idx === defIdx ? `slot-active-${color}` : ''}`;
                });
            });
            updateDisplay();
        };

        updateDisplay();
        panelSamtale.appendChild(card);
    });

    panelsHolder.appendChild(panelSamtale);

    viewContainer.appendChild(panelsHolder);
    container.appendChild(viewContainer);
}
