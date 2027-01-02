import { getTranslation, getLang } from '../utils/i18n.js';
import { adjektiverWordTranslations } from '../utils/top100_adjektiver_translations.js';
import { tAdj5, adj5TransBlock, adj5TransSpan } from '../utils/adjektiver_tilstande_extra_translations.js';
import { formatNounLinks, attachNounLinkListeners } from '../utils/nounQuickPeekModal.js';
import { shuffleArray } from '../utils/shuffle.js';
import { renderDsIcon } from '../utils/designSystemIcons.js';
import { getActiveAdjNuance, applyAdjNuance } from '../components/DesignSystemToggle.js';

/**
 * AdjektiverTilstandeView - Felt 5: Farver, mængder og tilstande
 * Dækker 22 af de mest almindelige tilstands-, mængde- og farveadjektiver på dansk (11 kontrast-par):
 * 1. Kontrast-studiet (Visuel flade i klasselokalet og kontoret med 22 hotspots og modpol-kobling)
 * 2. Find modpolen (Antonym-duellen - tilstande og mængder i hverdagen)
 * 3. Synonymer & Nuancer (Tilstandsnuancer)
 * 4. Barometret (Skalaer for renhed, helbred, fugtighed, lys, mængde og sikkerhed)
 * 5. Kongruens-byggeren (Fælde-træning: tællelig/utællelig "mange/få" vs. "meget/lidt", "sikker/sikre", -t og -e)
 * 6. Kontekst & Historie (Hverdagssituationer fra sundhed, mængder, rengøring, vejr og dagligdag)
 */
export function renderAdjektiverTilstandeView(container, navigateFn, extraData = {}) {
    container.innerHTML = '';

    // Aktivér mørk orange nuance (standard: Mørk Rav)
    applyAdjNuance(getActiveAdjNuance());

    const viewContainer = document.createElement('div');
    viewContainer.className = 'view-container adjektiver-fysik-view adjektiver-tilstande-view';

    // Top Bar with back button
    const topBar = document.createElement('div');
    topBar.className = 'top-bar';

    const backBtn = document.createElement('button');
    backBtn.className = 'back-btn';
    backBtn.innerHTML = `← ${getTranslation('adj_back')}`;
    backBtn.onclick = () => navigateFn('top100_adjektiver');
    topBar.appendChild(backBtn);
    viewContainer.appendChild(topBar);

    // TTS Audio Helper
    function speakDanish(text) {
        if (!('speechSynthesis' in window)) return;
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'da-DK';
        utterance.rate = 0.9;
        window.speechSynthesis.speak(utterance);
    }

    // Styles
    const style = document.createElement('style');
    style.textContent = `
        :root {
            --adj-bg: #4A040B;
            --adj-bg-glow: #6B0F1A;
            --adj-surface: #341808;
            --adj-surface-hover: #48230D;
            --adj-surface-input: #1C0B03;
            --adj-border: #6E3311;
            --adj-border-focus: #fb923c;
            --adj-primary: #ea580c;
            --adj-primary-hover: #f97316;
            --adj-text: #FFFFFF;
            --adj-text-muted: #fed7aa;
            --adj-text-subtle: #fdba74;
        }

        body[data-adj-nuance] {
            background-color: var(--adj-bg) !important;
            background-image: radial-gradient(circle at top right, var(--adj-bg-glow), var(--adj-bg)) !important;
        }

        .adjektiver-tilstande-view {
            max-width: 1240px;
            margin: 0 auto;
            padding: 1rem 1.5rem 4rem;
            color: var(--adj-text, #FFFFFF);
            font-family: var(--vp-font-family, 'Outfit', sans-serif);
        }

        /* Top Bar & Back Button */
        .adjektiver-tilstande-view .top-bar {
            margin-bottom: 1.2rem;
        }
        .adjektiver-tilstande-view .back-btn {
            background: var(--adj-surface-input, #1C0B03);
            border: 1.5px solid var(--adj-border, #6E3311);
            color: #FFFFFF;
            padding: 0.5rem 1rem;
            border-radius: 10px;
            font-weight: 700;
            font-size: 0.9rem;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .adjektiver-tilstande-view .back-btn:hover {
            background: var(--adj-surface-hover, #48230D);
            border-color: var(--adj-primary, #ea580c);
        }

        /* Hero Header */
        .adj-hero-header {
            text-align: center;
            margin-bottom: 2rem;
        }
        .adj-hero-header h1 {
            font-size: 2.2rem;
            font-weight: 800;
            margin-bottom: 0.5rem;
            color: #FFFFFF;
            letter-spacing: -0.02em;
            text-shadow: 0 2px 10px rgba(0, 0, 0, 0.4);
        }
        .adj-hero-header p {
            color: var(--adj-text-muted, #fed7aa);
            font-size: 1.05rem;
            max-width: 800px;
            margin: 0 auto;
            line-height: 1.5;
        }

        /* Tabs Navigation */
        .adj-tabs-nav {
            display: flex;
            justify-content: center;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin-bottom: 2rem;
            background: var(--adj-surface-input, #1C0B03);
            padding: 0.5rem;
            border-radius: 16px;
            border: 1.5px solid var(--adj-border, #6E3311);
            box-shadow: 0 4px 14px rgba(0, 0, 0, 0.3);
        }
        .adj-tab-btn {
            background: transparent;
            color: var(--adj-text-muted, #fed7aa);
            border: none;
            padding: 0.65rem 1.1rem;
            border-radius: 12px;
            font-weight: 700;
            font-size: 0.92rem;
            cursor: pointer;
            transition: all 0.25s ease;
            display: flex;
            align-items: center;
            gap: 0.45rem;
        }
        .adj-tab-btn:hover {
            color: #FFFFFF;
            background: var(--adj-surface-hover, #48230D);
        }
        .adj-tab-btn.active {
            background: var(--adj-primary, #ea580c);
            color: #FFFFFF;
            font-weight: 800;
            box-shadow: 0 4px 14px rgba(234, 88, 12, 0.45);
        }

        /* Panels */
        .adj-panel {
            display: none;
        }
        .adj-panel.active {
            display: block;
            animation: fadeIn 0.3s ease;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(6px); }
            to { opacity: 1; transform: translateY(0); }
        }

        /* Canvas Stage */
        .contrast-canvas-card {
            background: var(--adj-surface, #341808);
            border-radius: 20px;
            border: 1.5px solid var(--adj-border, #6E3311);
            overflow: hidden;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
            margin-bottom: 2rem;
        }
        .contrast-control-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 0.9rem 1.4rem;
            background: var(--adj-surface-input, #1C0B03);
            border-bottom: 1.5px solid var(--adj-border, #6E3311);
            flex-wrap: wrap;
            gap: 0.8rem;
        }
        .contrast-instruction {
            color: var(--adj-text-muted, #fed7aa);
            font-size: 0.95rem;
            font-weight: 600;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .pure-toggle-btn {
            background: rgba(255, 255, 255, 0.08);
            border: 1px solid var(--adj-border, #6E3311);
            color: var(--adj-text-muted, #fed7aa);
            padding: 0.5rem 1rem;
            border-radius: 10px;
            font-size: 0.9rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
            display: flex;
            align-items: center;
            gap: 0.4rem;
        }
        .pure-toggle-btn:hover {
            background: var(--adj-surface-hover, #48230D);
            color: #FFFFFF;
        }
        .pure-toggle-btn.active {
            background: var(--adj-primary, #ea580c);
            border-color: var(--adj-border-focus, #fb923c);
            color: #FFFFFF;
        }

        .contrast-split-stage {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 2px;
            background: var(--adj-surface-input, #1C0B03);
            position: relative;
        }
        @media (max-width: 820px) {
            .contrast-split-stage {
                grid-template-columns: 1fr;
            }
        }
        .stage-half {
            position: relative;
            overflow: hidden;
            background: var(--adj-surface-input, #1C0B03);
        }
        .stage-half-header {
            position: absolute;
            top: 12px;
            left: 12px;
            z-index: 10;
            background: rgba(28, 11, 3, 0.88);
            backdrop-filter: blur(8px);
            padding: 0.35rem 0.85rem;
            border-radius: 20px;
            font-size: 0.85rem;
            font-weight: 700;
            border: 1.5px solid var(--adj-border, #6E3311);
            pointer-events: none;
            color: #FFFFFF;
        }
        .stage-half-header.warm { color: #fed7aa; border-color: var(--adj-border-focus, #fb923c); }
        .stage-half-header.cool { color: #fed7aa; border-color: var(--adj-border, #6E3311); }

        .stage-half img {
            width: 100%;
            height: auto;
            display: block;
            user-select: none;
        }

        /* Hotspots */
        .adj-hotspot {
            position: absolute;
            transform: translate(-50%, -50%);
            width: 38px;
            height: 38px;
            border-radius: 50%;
            background: rgba(234, 88, 12, 0.9);
            border: 2px solid white;
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 800;
            font-size: 1.1rem;
            cursor: pointer;
            transition: all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
            z-index: 5;
        }
        .adj-hotspot:hover {
            transform: translate(-50%, -50%) scale(1.22);
            background: var(--adj-primary, #ea580c);
            box-shadow: 0 0 18px rgba(234, 88, 12, 0.8);
        }
        .adj-hotspot.active {
            background: #16a34a !important;
            border-color: white !important;
            color: white !important;
            transform: translate(-50%, -50%) scale(1.3);
            box-shadow: 0 0 25px rgba(22, 163, 74, 0.9);
            z-index: 8;
        }
        .adj-hotspot.partner-active {
            background: var(--adj-border-focus, #fb923c) !important;
            border-color: white !important;
            color: white !important;
            transform: translate(-50%, -50%) scale(1.2);
            box-shadow: 0 0 20px rgba(251, 146, 60, 0.8);
            animation: pulseAdjAmber 1.6s infinite ease-in-out;
            z-index: 7;
        }
        @keyframes pulseAdjAmber {
            0%, 100% { box-shadow: 0 0 10px rgba(251, 146, 60, 0.6); }
            50% { box-shadow: 0 0 24px rgba(251, 146, 60, 1); }
        }
        .pure-mode .adj-hotspot {
            display: none !important;
        }

        /* Detail Card */
        .adj-detail-card {
            background: var(--adj-surface, #341808);
            border-radius: 20px;
            border: 1.5px solid var(--adj-border, #6E3311);
            padding: 1.8rem;
            margin-top: 1.5rem;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
            display: flex;
            flex-direction: column;
            gap: 1.2rem;
        }
        .adj-detail-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 1rem;
            border-bottom: 1.5px solid var(--adj-border, #6E3311);
            padding-bottom: 1rem;
        }
        .adj-title-group {
            display: flex;
            align-items: center;
            gap: 0.8rem;
        }
        .adj-main-word {
            font-size: 2rem;
            font-weight: 800;
            color: #FFFFFF;
        }
        .adj-tts-btn {
            background: var(--adj-primary, #ea580c);
            border: none;
            color: white;
            padding: 0.5rem 0.9rem;
            border-radius: 12px;
            font-size: 0.95rem;
            font-weight: 700;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            transition: all 0.2s ease;
        }
        .adj-tts-btn:hover {
            background: var(--adj-primary-hover, #f97316);
            transform: scale(1.05);
        }
        .adj-modpol-pill {
            background: var(--adj-surface-input, #1C0B03);
            border: 1.5px solid var(--adj-border-focus, #fb923c);
            color: var(--adj-text-muted, #fed7aa);
            padding: 0.5rem 1.1rem;
            border-radius: 20px;
            font-size: 1rem;
            font-weight: 700;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .adj-modpol-pill:hover {
            background: var(--adj-surface-hover, #48230D);
            border-color: #FFFFFF;
            transform: translateY(-2px);
            color: #FFFFFF;
        }

        .adj-congruence-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 1rem;
        }
        .adj-congruence-box {
            background: var(--adj-surface-input, #1C0B03);
            border: 1.5px solid var(--adj-border, #6E3311);
            padding: 1rem;
            border-radius: 14px;
        }
        .adj-congruence-label {
            font-size: 0.8rem;
            text-transform: uppercase;
            font-weight: 800;
            color: var(--adj-text-muted, #fed7aa);
            letter-spacing: 0.5px;
            margin-bottom: 0.4rem;
        }
        .adj-congruence-val {
            font-size: 1.15rem;
            font-weight: 700;
            color: #FFFFFF;
        }
        .adj-congruence-val mark {
            background: transparent;
            color: var(--adj-primary, #ea580c);
            font-weight: 800;
        }
        .adj-example-box {
            background: var(--adj-surface-input, #1C0B03);
            border-left: 4px solid var(--adj-primary, #ea580c);
            border-top: 1px solid var(--adj-border, #6E3311);
            border-right: 1px solid var(--adj-border, #6E3311);
            border-bottom: 1px solid var(--adj-border, #6E3311);
            padding: 1.2rem;
            border-radius: 10px;
            font-size: 1.15rem;
            color: #FFFFFF;
            line-height: 1.5;
        }

        /* Generic Interactive Task Layouts */
        .task-card {
            max-width: 850px;
            margin: 0 auto;
            background: var(--adj-surface, #341808);
            border: 1.5px solid var(--adj-border, #6E3311);
            border-radius: 24px;
            padding: 2.2rem;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
        }
        .task-top-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.5rem;
            border-bottom: 1.5px solid var(--adj-border, #6E3311);
            padding-bottom: 1rem;
        }
        .task-counter {
            font-size: 0.95rem;
            font-weight: 700;
            color: var(--adj-text-muted, #fed7aa);
        }
        .task-score {
            font-size: 0.95rem;
            color: var(--adj-text-muted, #fed7aa);
            font-weight: 600;
        }
        .task-prompt-box {
            background: var(--adj-surface-input, #1C0B03);
            border: 1.5px solid var(--adj-border, #6E3311);
            padding: 1.4rem;
            border-radius: 16px;
            margin-bottom: 1.6rem;
            font-size: 1.3rem;
            line-height: 1.5;
            color: #FFFFFF;
            text-align: center;
        }
        .task-prompt-box strong {
            color: var(--adj-primary, #ea580c);
            font-size: 1.4rem;
        }
        .task-subprompt {
            font-size: 1.1rem;
            color: var(--adj-text-muted, #fed7aa);
            margin-top: 0.6rem;
        }
        .task-options-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 1rem;
            margin-bottom: 1.5rem;
        }
        .task-opt-btn {
            background: var(--adj-surface-input, #1C0B03);
            border: 2px solid var(--adj-border, #6E3311);
            color: white;
            padding: 1.1rem;
            border-radius: 14px;
            font-size: 1.15rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
            text-align: center;
        }
        .task-opt-btn:hover:not(:disabled) {
            border-color: var(--adj-primary, #ea580c);
            transform: translateY(-2px);
            background: var(--adj-surface-hover, #48230D);
        }
        .task-opt-btn.correct {
            background: rgba(34, 197, 94, 0.25) !important;
            border-color: #22c55e !important;
            color: #4ade80 !important;
        }
        .task-opt-btn.wrong {
            background: rgba(239, 68, 68, 0.25) !important;
            border-color: #ef4444 !important;
            color: #f87171 !important;
        }
        .task-feedback-box {
            background: var(--adj-surface-input, #1C0B03);
            border: 1.5px solid var(--adj-border, #6E3311);
            padding: 1.3rem;
            border-radius: 14px;
            margin-top: 1.2rem;
            font-size: 1.05rem;
            line-height: 1.5;
        }
        .task-feedback-box.correct {
            border-color: #22c55e;
            color: #86efac;
        }
        .task-feedback-box.wrong {
            border-color: #ef4444;
            color: #fca5a5;
        }
        .task-next-btn {
            background: var(--adj-primary, #ea580c);
            color: white;
            border: none;
            padding: 0.85rem 1.8rem;
            border-radius: 12px;
            font-weight: 700;
            font-size: 1rem;
            cursor: pointer;
            margin-top: 1.5rem;
            display: inline-block;
            transition: all 0.2s ease;
        }
        .task-next-btn:hover {
            background: var(--adj-primary-hover, #f97316);
            box-shadow: 0 4px 14px rgba(234, 88, 12, 0.4);
        }

        /* Grammar Guide Link Banner in Tab 5 */
        .adj-grammar-link-box {
            background: var(--adj-surface-input, #1C0B03);
            border: 1.5px solid var(--adj-border, #6E3311);
            border-radius: 16px;
            padding: 1.2rem 1.5rem;
            margin-bottom: 1.8rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 1rem;
        }
        .adj-go-grammar-btn {
            background: var(--adj-primary, #ea580c);
            color: white;
            border: none;
            padding: 0.65rem 1.2rem;
            border-radius: 10px;
            font-weight: 700;
            font-size: 0.95rem;
            cursor: pointer;
            transition: all 0.2s ease;
            text-decoration: none;
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
        }
        .adj-go-grammar-btn:hover {
            background: var(--adj-primary-hover, #f97316);
            transform: translateY(-2px);
        }
        .feedback-grammar-link {
            display: inline-flex;
            align-items: center;
            gap: 0.3rem;
            color: var(--adj-primary, #ea580c);
            font-weight: 700;
            margin-top: 0.6rem;
            text-decoration: underline;
            cursor: pointer;
        }
        .feedback-grammar-link:hover {
            color: var(--adj-primary-hover, #f97316);
        }

        /* Tab 4: Barometret Specific Styles */
        .barometer-track {
            display: flex;
            align-items: center;
            justify-content: space-between;
            background: var(--adj-surface-input, #1C0B03);
            border: 2px dashed var(--adj-border, #6E3311);
            padding: 1rem;
            border-radius: 16px;
            min-height: 80px;
            gap: 0.8rem;
            overflow-x: auto;
        }
        .barometer-slot {
            flex: 1;
            min-width: 120px;
            height: 60px;
            border: 2px solid var(--adj-border, #6E3311);
            background: rgba(255, 255, 255, 0.03);
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 700;
            color: var(--adj-text-muted, #fed7aa);
            font-size: 0.95rem;
            position: relative;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .barometer-slot.filled {
            border-color: var(--adj-border-focus, #fb923c);
            background: var(--adj-surface-hover, #48230D);
            color: white;
            font-size: 1.05rem;
        }
        .barometer-pool {
            display: flex;
            flex-wrap: wrap;
            gap: 0.8rem;
            justify-content: center;
            margin: 1.2rem 0;
        }
        .barometer-chip {
            background: var(--adj-surface-input, #1C0B03);
            border: 2px solid var(--adj-primary, #ea580c);
            color: white;
            padding: 0.75rem 1.3rem;
            border-radius: 20px;
            font-weight: 700;
            font-size: 1.05rem;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .barometer-chip:hover {
            transform: scale(1.06);
            background: var(--adj-primary, #ea580c);
            color: white;
        }
        .barometer-chip.used {
            opacity: 0.3;
            pointer-events: none;
            border-color: var(--adj-border, #6E3311);
        }
        .scale-indicators {
            display: flex;
            justify-content: space-between;
            font-size: 0.85rem;
            font-weight: 800;
            color: var(--adj-text-muted, #fed7aa);
            text-transform: uppercase;
            padding: 0 0.5rem;
        }

        #check-scale-btn {
            background: var(--adj-primary, #ea580c) !important;
            border: none !important;
            color: #FFFFFF !important;
            font-weight: 800 !important;
            box-shadow: 0 4px 14px rgba(234, 88, 12, 0.4) !important;
        }
        #check-scale-btn:hover:not(:disabled) {
            background: var(--adj-primary-hover, #f97316) !important;
            box-shadow: 0 6px 18px rgba(234, 88, 12, 0.55) !important;
            transform: translateY(-2px);
        }
        #check-scale-btn:disabled {
            opacity: 0.4 !important;
            cursor: not-allowed !important;
            box-shadow: none !important;
            transform: none !important;
        }

        @media (max-width: 680px) {
            .view-container.adjektiver-tilstande-view {
                padding: 0.5rem 0.65rem 3rem;
            }
            .adj-hero-header {
                margin-bottom: 1.2rem;
            }
            .adj-hero-header h1 {
                font-size: 1.35rem;
            }
            .adj-hero-header p {
                font-size: 0.88rem;
                line-height: 1.45;
            }
            .adj-tabs-nav {
                overflow-x: auto;
                padding: 0.25rem;
                gap: 0.25rem;
                margin-bottom: 1.2rem;
            }
            .adj-tab-btn {
                padding: 0.45rem 0.75rem;
                font-size: 0.82rem;
                white-space: nowrap;
            }
            .task-card {
                padding: 1.1rem 0.85rem;
                border-radius: 16px;
                margin: 0 auto;
                width: 100%;
                box-sizing: border-box;
            }
            .task-top-bar {
                margin-bottom: 1rem;
                padding-bottom: 0.75rem;
            }
            .task-prompt-box {
                padding: 0.85rem 1rem;
                margin-bottom: 1rem;
                border-radius: 12px;
            }
            .task-prompt-box div:first-child {
                font-size: 1.1rem !important;
            }
            .task-subprompt {
                font-size: 0.88rem !important;
            }
            .barometer-container {
                margin: 0.85rem 0;
                gap: 0.75rem;
            }
            .barometer-track {
                flex-direction: column;
                padding: 0.65rem;
                gap: 0.45rem;
                min-height: auto;
                overflow-x: visible;
                width: 100%;
                box-sizing: border-box;
            }
            .barometer-slot {
                min-width: 0;
                width: 100%;
                height: 48px;
                font-size: 0.95rem;
                border-radius: 10px;
                box-sizing: border-box;
            }
            .barometer-slot.filled {
                font-size: 1rem;
            }
            .scale-indicators {
                display: flex;
                justify-content: space-between;
                font-size: 0.82rem;
                padding: 0 0.3rem;
                margin-bottom: 0.4rem;
                font-weight: 700;
            }
            .barometer-pool {
                gap: 0.45rem;
                margin: 0.9rem 0;
            }
            .barometer-chip {
                padding: 0.55rem 0.95rem;
                font-size: 0.92rem;
                border-radius: 14px;
            }
            .task-secondary-btn, .task-next-btn {
                padding: 0.65rem 1.2rem;
                font-size: 0.92rem;
                border-radius: 10px;
            }
        }
    `;
    viewContainer.appendChild(style);

    // Hero Header
    const heroHeader = document.createElement('div');
    heroHeader.className = 'adj-hero-header';
    heroHeader.innerHTML = `
        <h1>${getTranslation('top100_adj_f5_title')}</h1>
        <p>${getTranslation('top100_adj_f5_desc')}</p>
    `;
    viewContainer.appendChild(heroHeader);

    // 6 Tabs Menu
    const tabsMenu = document.createElement('div');
    tabsMenu.className = 'adj-tabs-nav';
    const tabs = [
        { id: 'tab_kontrast', label: getTranslation('adj_tab_1'), icon: renderDsIcon('eye', '', { size: 18 }) },
        { id: 'tab_antonym', label: getTranslation('adj_tab_2'), icon: renderDsIcon('compare', '', { size: 18 }) },
        { id: 'tab_synonym', label: getTranslation('adj_tab_3'), icon: renderDsIcon('refresh', '', { size: 18 }) },
        { id: 'tab_barometer', label: getTranslation('adj_tab_4'), icon: renderDsIcon('thermometer', '', { size: 18 }) },
        { id: 'tab_kongruens', label: getTranslation('adj_tab_5'), icon: renderDsIcon('puzzle', '', { size: 18 }) },
        { id: 'tab_historie', label: getTranslation('adj_tab_6'), icon: renderDsIcon('bookOpen', '', { size: 18 }) }
    ];

    let currentTab = 'tab_kontrast';

    tabs.forEach(t => {
        const btn = document.createElement('button');
        btn.className = `adj-tab-btn ${t.id === currentTab ? 'active' : ''}`;
        btn.dataset.tab = t.id;
        btn.innerHTML = `${t.icon} <span>${t.label}</span>`;
        btn.onclick = () => switchTab(t.id);
        tabsMenu.appendChild(btn);
    });
    viewContainer.appendChild(tabsMenu);

    const panelsHolder = document.createElement('div');
    viewContainer.appendChild(panelsHolder);

    function switchTab(tabId) {
        currentTab = tabId;
        const lang = getLang();
        history.pushState(null, '', '#/' + lang + '/adjektiver_tilstande/' + tabId);
        tabsMenu.querySelectorAll('.adj-tab-btn').forEach(b => {
            b.classList.toggle('active', b.dataset.tab === tabId);
        });
        panelsHolder.querySelectorAll('.adj-panel').forEach(p => {
            p.classList.toggle('active', p.dataset.panel === tabId);
        });
    }

    // ========================================================
    // --- DATA: 10 MODPOL-PAR (20 ADJEKTIVER) I FELT 5 ---
    // ========================================================
    const adjektivPar = [
        {
            id: 'par_1',
            wordA: {
                word: 'ren',
                side: 'left',
                x: 55, y: 62,
                itemLabel: 'Rent træbord',
                faelles: 'en ren skjorte',
                intet: 'et rent gulv',
                flertal: 'de rene tallerkener',
                context: 'Spisebordet i det lyse køkken er helt rent og pænt.'
            },
            wordB: {
                word: 'beskidt',
                side: 'right',
                x: 56, y: 52,
                itemLabel: 'Beskidt bordplade',
                faelles: 'en beskidt jakke',
                intet: 'et beskidt glas',
                flertal: 'de beskidte sko',
                context: 'Tallerkenen på bordet er meget beskidt.'
            }
        },
        {
            id: 'par_2',
            wordA: {
                word: 'sund',
                side: 'left',
                x: 68, y: 56,
                itemLabel: 'Sund frugt & grønt',
                faelles: 'en sund krop',
                intet: 'et sundt måltid',
                flertal: 'de sunde vaner',
                context: 'Grøntsager og frugt er meget sund mad.'
            },
            wordB: {
                word: 'syg',
                side: 'right',
                x: 88, y: 80,
                itemLabel: 'Syg plante',
                faelles: 'en syg patient',
                intet: 'et sygt barn',
                flertal: 'de syge dage',
                context: 'Barnet har feber og er sygt i dag.'
            }
        },
        {
            id: 'par_3',
            wordA: {
                word: 'hel',
                side: 'left',
                x: 55, y: 58,
                itemLabel: 'Hel tærte',
                faelles: 'en hel uge',
                intet: 'et helt år',
                flertal: 'de hele stykker',
                context: 'Familien spiste en hel pizza til aften.'
            },
            wordB: {
                word: 'halv',
                side: 'right',
                x: 64, y: 43,
                itemLabel: 'Halv mad',
                faelles: 'en halv time',
                intet: 'et halvt æble',
                flertal: 'de halve sandheder',
                context: 'Han spiser et halvt æble i pausen.'
            }
        },
        {
            id: 'par_4',
            wordA: {
                word: 'mange',
                side: 'left',
                x: 16, y: 31,
                itemLabel: 'Mange urtepotter',
                faelles: 'mange stole (tællelig)',
                intet: 'mange æbler (tællelig)',
                flertal: 'de mange elever',
                context: 'Der er mange elever i klassen i dag.'
            },
            wordB: {
                word: 'få',
                side: 'right',
                x: 78, y: 48,
                itemLabel: 'Få krummer',
                faelles: 'få stole (tællelig)',
                intet: 'få æbler (tællelig)',
                flertal: 'de få elever',
                context: 'Der er kun få ledige pladser i bussen.'
            }
        },
        {
            id: 'par_5',
            wordA: {
                word: 'sikker',
                side: 'left',
                x: 19, y: 64,
                itemLabel: 'Sikker skammel',
                faelles: 'en sikker vej',
                intet: 'et sikkert sted',
                flertal: 'de sikre rammer (bemærk: sikre!)',
                context: 'Den nye cykelhjelm er helt sikker.'
            },
            wordB: {
                word: 'usikker',
                side: 'right',
                x: 28, y: 42,
                itemLabel: 'Usikker knækket stige',
                faelles: 'en usikker trappe',
                intet: 'et usikkert svar',
                flertal: 'de usikre tider',
                context: 'Den gamle stige er meget usikker at stå på.'
            }
        },
        {
            id: 'par_6',
            wordA: {
                word: 'klar',
                side: 'left',
                x: 77, y: 58,
                itemLabel: 'Klart vand',
                faelles: 'en klar besked',
                intet: 'et klart svar',
                flertal: 'de klare regler',
                context: 'Vandet i glasset er helt klart og rent.'
            },
            wordB: {
                word: 'uklar',
                side: 'right',
                x: 90, y: 45,
                itemLabel: 'Uklart vand',
                faelles: 'en uklar melding',
                intet: 'et uklart billede',
                flertal: 'de uklare regler',
                context: 'Teksten på tavlen er meget uklar.'
            }
        },
        {
            id: 'par_7',
            wordA: {
                word: 'tør',
                side: 'left',
                x: 40, y: 61,
                itemLabel: 'Tørt viskestykke',
                faelles: 'en tør trøje',
                intet: 'et tørt håndklæde',
                flertal: 'de tørre sko',
                context: 'Det hvide viskestykke er helt tørt og rent.'
            },
            wordB: {
                word: 'våd',
                side: 'right',
                x: 22, y: 86,
                itemLabel: 'Vådt kældergulv',
                faelles: 'en våd paraply',
                intet: 'et vådt gulv',
                flertal: 'de våde frakker',
                context: 'Gulvet på badeværelset er meget vådt.'
            }
        },
        {
            id: 'par_8',
            wordA: {
                word: 'lys',
                side: 'left',
                x: 86, y: 32,
                itemLabel: 'Lyst vindue',
                faelles: 'en lys stue',
                intet: 'et lyst værelse',
                flertal: 'de lyse dage',
                context: 'Dagslyset strømmer ind gennem det store, lyse vindue.'
            },
            wordB: {
                word: 'mørk',
                side: 'right',
                x: 39, y: 31,
                itemLabel: 'Mørk krog',
                faelles: 'en mørk aften',
                intet: 'et mørkt rum',
                flertal: 'de mørke gader',
                context: 'Gaden uden lamper er meget mørk om natten.'
            }
        },
        {
            id: 'par_9',
            wordA: {
                word: 'grøn',
                side: 'left',
                x: 23, y: 44,
                itemLabel: 'Grønne krydderurter',
                faelles: 'en grøn plante',
                intet: 'et grønt lys',
                flertal: 'de grønne træer',
                context: 'I urtepotterne gror friske grønne urter.'
            },
            wordB: {
                word: 'rød',
                side: 'right',
                x: 76, y: 79,
                itemLabel: 'Rød spand',
                faelles: 'en rød mappe',
                intet: 'et rødt æble',
                flertal: 'de røde stole',
                context: 'Bilen foran huset er flot og rød.'
            }
        },
        {
            id: 'par_10',
            wordA: {
                word: 'levende',
                side: 'left',
                x: 82, y: 88,
                itemLabel: 'Levende kat',
                faelles: 'en levende hund',
                intet: 'et levende menneske',
                flertal: 'de levende planter (aldrig -t / -e!)',
                context: 'I en zoologisk have kan man se mange levende dyr.'
            },
            wordB: {
                word: 'død',
                side: 'right',
                x: 91, y: 68,
                itemLabel: 'Død gren',
                faelles: 'en død fugl',
                intet: 'et dødt træ',
                flertal: 'de døde blade',
                context: 'Blomsten i vinduet fik ikke vand og er helt død.'
            }
        },
        {
            id: 'par_11',
            wordA: {
                word: 'meget',
                side: 'left',
                x: 63, y: 74,
                itemLabel: 'Meget kaffe i kanden',
                faelles: 'meget kaffe (utællelig)',
                intet: 'meget vand (utællelig)',
                flertal: '- (bruges kun utælleligt)',
                context: 'Der er meget kaffe tilbage i kanden.'
            },
            wordB: {
                word: 'lidt',
                side: 'right',
                x: 52, y: 70,
                itemLabel: 'Lidt vand i glasset',
                faelles: 'lidt kaffe (utællelig)',
                intet: 'lidt vand (utællelig)',
                flertal: '- (bruges kun utælleligt)',
                context: 'Der er kun lidt mælk tilbage i kartonen.'
            }
        }
    ];

    const alleOrdMap = {};
    adjektivPar.forEach(pair => {
        alleOrdMap[pair.wordA.word] = { me: pair.wordA, other: pair.wordB, pairId: pair.id };
        alleOrdMap[pair.wordB.word] = { me: pair.wordB, other: pair.wordA, pairId: pair.id };
    });

    // ========================================================
    // --- TAB 1: KONTRAST-STUDIET (VISUEL FLADE MED 20 HOTSPOTS)
    // ========================================================
    const panelKontrast = document.createElement('div');
    panelKontrast.className = 'adj-panel active';
    panelKontrast.dataset.panel = 'tab_kontrast';

    const contrastCard = document.createElement('div');
    contrastCard.className = 'contrast-canvas-card';

    const ctrlBar = document.createElement('div');
    ctrlBar.className = 'contrast-control-bar';

    const instructionText = document.createElement('div');
    instructionText.className = 'contrast-instruction';
    instructionText.innerHTML = `${renderDsIcon('lightbulb', '', { size: 18 })} <em>${getTranslation('adj_click_hotspot_hint')}</em>`;
    ctrlBar.appendChild(instructionText);

    const pureBtn = document.createElement('button');
    pureBtn.className = 'pure-toggle-btn';
    const _renderPureBtn = (hidden) => {
        const isEn = typeof getLang === "function" && getLang() === "en";
        pureBtn.innerHTML = hidden
            ? `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg><span>${isEn ? "Show markers" : "Vis pegefelter"}</span>`
            : `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg><span>${isEn ? "Hide markers" : "Skjul pegefelter"}</span>`;
    };
    let isPureMode = false;
    _renderPureBtn(false);
    pureBtn.onclick = () => {
        isPureMode = !isPureMode;
        stage.classList.toggle("pure-mode", isPureMode);
        pureBtn.classList.toggle("active", isPureMode);
        _renderPureBtn(isPureMode);
    };
    ctrlBar.appendChild(pureBtn);
    contrastCard.appendChild(ctrlBar);

    const stage = document.createElement('div');
    stage.className = 'contrast-split-stage';

    const leftHalf = document.createElement('div');
    leftHalf.className = 'stage-half';
    leftHalf.innerHTML = `
        <div class="stage-half-header warm">${getTranslation('adj_f5_stage_left')}</div>
        <img src="assets/adjektiver_tilstande_venstre.jpg" alt="Renhed, sundhed og lys i væksthuskøkkenet" />
    `;

    const rightHalf = document.createElement('div');
    rightHalf.className = 'stage-half';
    rightHalf.innerHTML = `
        <div class="stage-half-header cool">${getTranslation('adj_f5_stage_right')}</div>
        <img src="assets/adjektiver_tilstande_hoejre.jpg" alt="Snavs, forfald og mørke i kælderen" />
    `;

    stage.appendChild(leftHalf);
    stage.appendChild(rightHalf);
    contrastCard.appendChild(stage);
    panelKontrast.appendChild(contrastCard);

    const detailCard = document.createElement('div');
    detailCard.className = 'adj-detail-card';
    detailCard.style.display = 'none';
    panelKontrast.appendChild(detailCard);

    function selectAdjective(wordKey) {
        const item = alleOrdMap[wordKey];
        if (!item) return;

        speakDanish(item.me.word);

        stage.querySelectorAll('.adj-hotspot').forEach(dot => {
            dot.classList.remove('active', 'partner-active');
            if (dot.dataset.word === item.me.word) {
                dot.classList.add('active');
            } else if (dot.dataset.word === item.other.word) {
                dot.classList.add('partner-active');
            }
        });

        const lang = getLang();
        const wordTrans = adjektiverWordTranslations[item.me.word]?.[lang]
            || (lang !== 'da' ? adjektiverWordTranslations[item.me.word]?.['en'] : null);
        const transMeaning = wordTrans?.meaning;
        const transSentence = wordTrans?.sentence;

        const otherTrans = adjektiverWordTranslations[item.other.word]?.[lang]
            || (lang !== 'da' ? adjektiverWordTranslations[item.other.word]?.['en'] : null);
        const otherMeaning = lang !== 'da' ? otherTrans?.meaning : '';

        const slug = item.me.word.replace(/å/g, 'aa').replace(/ø/g, 'oe').replace(/æ/g, 'ae');
        const labelTrans = tAdj5(`lbl_${slug}`, lang);
        const cgTransParts = (tAdj5(`cg_${slug}`, lang) || '').split('•').map(s => s.trim());

        detailCard.style.display = 'flex';
        detailCard.innerHTML = `
            <div class="adj-detail-header">
                <div class="adj-title-group" style="flex-wrap: wrap;">
                    <span class="adj-main-word">${item.me.word}</span>
                    ${transMeaning ? `<span class="adj-trans-meaning" style="font-size: 1.15rem; color: #fed7aa; font-weight: 600; margin-left: 0.6rem;">(${transMeaning})</span>` : ''}
                    <button class="adj-tts-btn" id="card-tts-btn">${renderDsIcon('volume', '', { size: 16 })} ${getTranslation('adj_listen_pronunciation')}</button>
                    <span style="color: #fed7aa; font-size: 0.95rem; margin-left: 0.5rem;">(${item.me.itemLabel}${lang !== 'da' && labelTrans ? ` - <em>${labelTrans}</em>` : ''})</span>
                </div>
                <div class="adj-modpol-pill" id="card-swap-btn" title="Klik for at se modpolen">
                    <span>${getTranslation('adj_modpol_label')}</span>
                    <strong>${item.other.word}</strong>
                    ${otherMeaning ? `<span style="font-size: 0.88rem; color: #fdba74; font-style: italic;">(${otherMeaning})</span>` : ''}
                    <span>➔</span>
                </div>
            </div>

            <div class="adj-congruence-grid">
                <div class="adj-congruence-box">
                    <div class="adj-congruence-label">${getTranslation('adj_faelles_label')}</div>
                    <div class="adj-congruence-val">${formatNounLinks(item.me.faelles)}</div>
                    ${lang !== 'da' && cgTransParts[0] ? `<div style="font-size: 0.88rem; color: #fed7aa; font-style: italic; margin-top: 0.25rem;">(${cgTransParts[0]})</div>` : ''}
                </div>
                <div class="adj-congruence-box">
                    <div class="adj-congruence-label">${getTranslation('adj_intet_label')}</div>
                    <div class="adj-congruence-val"><mark>${formatNounLinks(item.me.intet)}</mark></div>
                    ${lang !== 'da' && cgTransParts[1] ? `<div style="font-size: 0.88rem; color: #fed7aa; font-style: italic; margin-top: 0.25rem;">(${cgTransParts[1]})</div>` : ''}
                </div>
                <div class="adj-congruence-box">
                    <div class="adj-congruence-label">${getTranslation('adj_flertal_label')}</div>
                    <div class="adj-congruence-val">${formatNounLinks(item.me.flertal)}</div>
                    ${lang !== 'da' && cgTransParts[2] ? `<div style="font-size: 0.88rem; color: #fed7aa; font-style: italic; margin-top: 0.25rem;">(${cgTransParts[2]})</div>` : ''}
                </div>
            </div>

            <div class="adj-example-box">
                <strong>${getTranslation('adj_example_sentence')}</strong><br>
                "${formatNounLinks(item.me.context)}"
                ${transSentence ? `<div class="adj-trans-sentence" style="font-size: 0.95rem; color: #fed7aa; font-style: italic; margin-top: 0.35rem;">("${transSentence}")</div>` : ''}
            </div>
        `;

        attachNounLinkListeners(detailCard);
        detailCard.querySelector('#card-tts-btn').onclick = () => speakDanish(item.me.word);
        detailCard.querySelector('#card-swap-btn').onclick = () => selectAdjective(item.other.word);
    }

    adjektivPar.forEach(pair => {
        const dotA = document.createElement('div');
        dotA.className = 'adj-hotspot';
        dotA.style.left = `${pair.wordA.x}%`;
        dotA.style.top = `${pair.wordA.y}%`;
        dotA.textContent = '?';
        dotA.title = `${pair.wordA.word} ➔ Modpol: ${pair.wordB.word}`;
        dotA.dataset.word = pair.wordA.word;
        dotA.onclick = () => selectAdjective(pair.wordA.word);
        (pair.wordA.side === 'left' ? leftHalf : rightHalf).appendChild(dotA);

        const dotB = document.createElement('div');
        dotB.className = 'adj-hotspot';
        dotB.style.left = `${pair.wordB.x}%`;
        dotB.style.top = `${pair.wordB.y}%`;
        dotB.textContent = '?';
        dotB.title = `${pair.wordB.word} ➔ Modpol: ${pair.wordA.word}`;
        dotB.dataset.word = pair.wordB.word;
        dotB.onclick = () => selectAdjective(pair.wordB.word);
        (pair.wordB.side === 'left' ? leftHalf : rightHalf).appendChild(dotB);
    });

    panelsHolder.appendChild(panelKontrast);

    // ========================================================
    // --- TAB 2: FIND MODPOLEN (ANTONYM-DUELLEN) ---
    // ========================================================
    const panelAntonym = document.createElement('div');
    panelAntonym.className = 'adj-panel';
    panelAntonym.dataset.panel = 'tab_antonym';

    const antonymDuels = [
        {
            stimulus: 'Tallerkenen blev vasket i opvaskemaskinen og er helt <strong>REN</strong>.',
            question: 'Hvad er tallerkenen, før den bliver vasket?',
            targetWord: 'ren',
            correct: 'beskidt',
            options: ['beskidt', 'syg', 'usikker', 'våd'],
            wrongExplanation: 'Modpolen til ren er beskidt.',
            congruenceBonus: 'En <strong>ren</strong> skjorte ↔ En <strong>beskidt</strong> jakke (et rent bord ↔ et beskidt glas).'
        },
        {
            stimulus: 'Pigen spiser grøntsager og dyrker motion – hun er sund og <strong>RASK</strong>.',
            question: 'Hvad er barnet, der ligger i sengen med 39 i feber?',
            targetWord: 'sund',
            correct: 'syg',
            options: ['syg', 'død', 'træt', 'uklar'],
            wrongExplanation: 'Når kroppen rammes af feber og virus, er man syg.',
            congruenceBonus: 'En <strong>sund</strong> krop ↔ En <strong>syg</strong> patient (et sundt æble ↔ et sygt barn).'
        },
        {
            stimulus: 'Familien spiste en <strong>HEL</strong> pizza til aftensmad.',
            question: 'Hvad kalder man den del, hvis man kun spiser 50% af pizzaen?',
            targetWord: 'hel',
            correct: 'halv',
            options: ['halv', 'få', 'lille', 'kort'],
            wrongExplanation: 'Modpolen til en helhed (100%) i to lige dele er halv (50%).',
            congruenceBonus: 'En <strong>hel</strong> uge ↔ En <strong>halv</strong> time (et helt år ↔ et halvt æble).'
        },
        {
            stimulus: 'Der var <strong>MANGE</strong> elever i skolegården i frikvarteret.',
            question: 'Hvad siger man, hvis der kun er to eller tre elever?',
            targetWord: 'mange',
            correct: 'få',
            options: ['få', 'små', 'halve', 'tomme'],
            wrongExplanation: 'Om tællelige antal hedder modpolerne mange og få.',
            congruenceBonus: '<strong>Mange</strong> stole (tællelig flertal) ↔ <strong>Få</strong> stole. (Modsat væsker/masse: <strong>meget</strong> vand ↔ <strong>lidt</strong> vand).'
        },
        {
            stimulus: 'Der er brygget <strong>MEGET</strong> kaffe til hele kontoret.',
            question: 'Hvad siger man, hvis der kun er en lille dråbe tilbage i bunden af kanden?',
            targetWord: 'meget',
            correct: 'lidt',
            options: ['lidt', 'få', 'halvt', 'tørt'],
            wrongExplanation: 'Kaffe er en væske (utællelig masse). Modpolen til meget er lidt (ikke få).',
            congruenceBonus: '<strong>Meget</strong> kaffe (utællelig) ↔ <strong>Lidt</strong> kaffe. (Modsat tællelige ting: <strong>mange</strong> kopper ↔ <strong>få</strong> kopper).'
        },
        {
            stimulus: 'Lås døren, så computeren står på et <strong>SIKKERT</strong> sted.',
            question: 'Hvad kalder man en vakkelvorn stige, som nemt kan vælte?',
            targetWord: 'sikker',
            correct: 'usikker',
            options: ['usikker', 'uklar', 'beskidt', 'farlig'],
            wrongExplanation: 'Noget, der ikke står fast og trygt, er usikkert.',
            congruenceBonus: 'Et <strong>sikkert</strong> sted ↔ Et <strong>usikkert</strong> sted (de sikre rammer).'
        },
        {
            stimulus: 'Læreren gav en helt <strong>KLAR</strong> besked til klassen.',
            question: 'Hvad kalder man en besked, der er forvirrende og svær at tyde?',
            targetWord: 'klar',
            correct: 'uklar',
            options: ['uklar', 'mørk', 'død', 'få'],
            wrongExplanation: 'Når noget er tåget, uforståeligt eller utydeligt, er det uklart.',
            congruenceBonus: 'En <strong>klar</strong> melding ↔ En <strong>uklar</strong> melding.'
        },
        {
            stimulus: 'Tøjet hang i solen og blev helt <strong>TØRT</strong>.',
            question: 'Hvad bliver tøjet, hvis der pludselig falder et regnskyl?',
            targetWord: 'tør',
            correct: 'vådt',
            options: ['vådt', 'koldt', 'beskidt', 'mørkt'],
            wrongExplanation: 'Når noget suger vand til sig, bliver det vådt!',
            congruenceBonus: 'En <strong>tør</strong> trøje ↔ En <strong>våd</strong> trøje (et tørt gulv ↔ et vådt gulv).'
        },
        {
            stimulus: 'Stuen har store vinduer og er dejlig <strong>LYS</strong>.',
            question: 'Hvad er kælderen, hvor der slet ikke er nogen vinduer?',
            targetWord: 'lys',
            correct: 'mørk',
            options: ['mørk', 'uklar', 'kold', 'lukket'],
            wrongExplanation: 'Modpolen til lys i belysning er mørk.',
            congruenceBonus: 'Et <strong>lyst</strong> værelse ↔ Et <strong>mørkt</strong> værelse.'
        },
        {
            stimulus: 'Bilen holder stille for det <strong>RØDE</strong> lyskryds.',
            question: 'Hvilken farve bliver lyset, når man må køre frem?',
            targetWord: 'rød',
            correct: 'grøn',
            options: ['grøn', 'blå', 'hvid', 'gul'],
            wrongExplanation: 'I trafikken er rød (stop) og grøn (kør) det velkendte signalpar.',
            congruenceBonus: 'Et <strong>rødt</strong> lys ↔ Et <strong>grønt</strong> lys.'
        },
        {
            stimulus: 'I haven svømmede der en <strong>LEVENDE</strong> guldfisk.',
            question: 'Hvad kalder man et blad, der er visnet og faldet af træet?',
            targetWord: 'levende',
            correct: 'dødt',
            options: ['dødt', 'tørt', 'sygt', 'gammelt'],
            wrongExplanation: 'Når liv er ophørt, er det dødt.',
            congruenceBonus: 'En <strong>levende</strong> plante ↔ Et <strong>dødt</strong> blad.'
        }
    ];

    let currentDuelIndex = 0;
    let duelScore = 0;

    const antonymCard = document.createElement('div');
    antonymCard.className = 'task-card';
    panelAntonym.appendChild(antonymCard);

    function renderDuel() {
        const item = antonymDuels[currentDuelIndex];
        const dNum = currentDuelIndex + 1;
        antonymCard.innerHTML = `
            <div class="task-top-bar">
                <span class="task-counter">${getTranslation('adj_duel_counter').replace('{current}', dNum).replace('{total}', antonymDuels.length)}</span>
                <span class="task-score">${getTranslation('adj_score_label')} <strong>${duelScore}</strong></span>
            </div>
            <div class="task-prompt-box">
                <div>${formatNounLinks(item.stimulus)}</div>
                ${adj5TransBlock(`d${dNum}_stim`)}
                <div class="task-subprompt">${formatNounLinks(item.question)}</div>
                ${adj5TransBlock(`d${dNum}_q`)}
            </div>
            <div class="task-options-grid" id="duel-options"></div>
            <div id="duel-feedback"></div>
        `;

        attachNounLinkListeners(antonymCard);

        const optionsGrid = antonymCard.querySelector('#duel-options');
        const feedbackContainer = antonymCard.querySelector('#duel-feedback');

        const shuffled = shuffleArray(item.options);

        shuffled.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'task-opt-btn';
            btn.textContent = opt;

            btn.onclick = () => {
                optionsGrid.querySelectorAll('.task-opt-btn').forEach(b => b.disabled = true);
                const isCorrect = opt === item.correct;

                if (isCorrect) {
                    btn.classList.add('correct');
                    duelScore++;
                    antonymCard.querySelector('.task-score strong').textContent = duelScore;
                    speakDanish(item.correct.split(' ')[0]);

                    feedbackContainer.innerHTML = `
                        <div class="task-feedback-box correct">
                            <strong>${getTranslation('adj_correct_feedback')}</strong> Modpolen til <em>${item.targetWord}</em> er <strong>${item.correct}</strong>.
                            ${adj5TransBlock(`d${dNum}_ok`)}
                            <span style="display:block; margin-top:0.55rem; color:#FFFFFF;"><strong>Sætnings-par:</strong> ${formatNounLinks(item.congruenceBonus)}</span>
                            ${adj5TransBlock(`d${dNum}_pair`)}
                        </div>
                    `;
                } else {
                    btn.classList.add('wrong');
                    optionsGrid.querySelectorAll('.task-opt-btn').forEach(b => {
                        if (b.textContent === item.correct) b.classList.add('correct');
                    });
                    feedbackContainer.innerHTML = `
                        <div class="task-feedback-box wrong">
                            <strong>${getTranslation('adj_wrong_feedback')}</strong> ${item.wrongExplanation}<br>
                            ${getTranslation('adj_correct_answer_is')} <strong>${item.correct}</strong>.
                            ${adj5TransBlock(`d${dNum}_err`)}
                        </div>
                    `;
                }

                attachNounLinkListeners(feedbackContainer);

                const nextBtn = document.createElement('button');
                nextBtn.className = 'task-next-btn';
                if (currentDuelIndex + 1 < antonymDuels.length) {
                    nextBtn.textContent = getTranslation('adj_next_duel');
                    nextBtn.onclick = () => {
                        currentDuelIndex++;
                        renderDuel();
                    };
                } else {
                    nextBtn.textContent = getTranslation('adj_result_duel_btn').replace('{score}', duelScore).replace('{total}', antonymDuels.length);
                    nextBtn.onclick = () => {
                        antonymCard.innerHTML = `
                            <div style="text-align:center; padding: 2rem;">
                                <div style="display: flex; justify-content: center; margin-bottom: 1rem;">
                                    ${renderDsIcon('trophy', '', { size: 56 })}
                                </div>
                                <h2 style="font-size: 1.8rem; margin-bottom: 0.8rem; color: #FFFFFF;">${getTranslation('adj_duel_modal_title')}</h2>
                                <p style="font-size: 1.15rem; color: var(--adj-text-muted, #fed7aa); margin-bottom: 2rem;">${getTranslation('adj_duel_modal_score').replace('{score}', duelScore).replace('{total}', antonymDuels.length)}</p>
                                <button class="task-next-btn" id="restart-duel-btn">${getTranslation('adj_retry_btn')}</button>
                            </div>
                        `;
                        antonymCard.querySelector('#restart-duel-btn').onclick = () => {
                            currentDuelIndex = 0;
                            duelScore = 0;
                            renderDuel();
                        };
                    };
                }
                feedbackContainer.appendChild(nextBtn);
            };

            optionsGrid.appendChild(btn);
        });
    }

    renderDuel();
    panelsHolder.appendChild(panelAntonym);

    // ========================================================
    // --- TAB 3: SYNONYMER & NUANCER ---
    // ========================================================
    const panelSynonym = document.createElement('div');
    panelSynonym.className = 'adj-panel';
    panelSynonym.dataset.panel = 'tab_synonym';

    const synonymTasks = [
        {
            word: 'ren',
            sentence: 'Bordet var så <strong>RENT</strong>, at det spejlede lyset.',
            question: 'Hvilket ord betyder fuldstændig funklende rent?',
            correct: 'skinnende ren',
            options: ['skinnende ren', 'våd', 'klar', 'tør'],
            explanation: '"Skinnende ren" bruges om noget, der er vasket til perfektion.'
        },
        {
            word: 'beskidt',
            sentence: 'Bilen kørte i mudder og blev utrolig <strong>BESKIDT</strong>.',
            question: 'Hvilket ord betyder dækket af snavs?',
            correct: 'snavset / pløret',
            options: ['snavset / pløret', 'mørk', 'usikker', 'død'],
            explanation: '"Snavset" er det mest almindelige hverdagsord for beskidt.'
        },
        {
            word: 'sund',
            sentence: 'Atleten var i en utrolig <strong>SUND</strong> og god form.',
            question: 'Hvilket ord betyder fri for enhver sygdom?',
            correct: 'rask / karsk',
            options: ['rask / karsk', 'ren', 'hel', 'sikker'],
            explanation: 'At være "rask" betyder at være fri for sygdom.'
        },
        {
            word: 'våd',
            sentence: 'Han glemte sin paraply og kom hjem helt <strong>VÅD</strong>.',
            question: 'Hvilket ord betyder gennemblødt af regn?',
            correct: 'plaskvåd / gennemblødt',
            options: ['plaskvåd / gennemblødt', 'kold', 'ren', 'beskidt'],
            explanation: '"Plaskvåd" bruges, når tøjet drypper af vand.'
        },
        {
            word: 'tør',
            sentence: 'Jorden i haven var helt <strong>TØR</strong> efter hedebølgen.',
            question: 'Hvilket ord betyder udtørret som kiks?',
            correct: 'knastør',
            options: ['knastør', 'hård', 'sikker', 'klar'],
            explanation: '"Knastør" er et klassisk dansk udtryk for absolut intet fugt.'
        },
        {
            word: 'lys',
            sentence: 'Stuen var <strong>LYS</strong> og behagelig at opholde sig i.',
            question: 'Hvilket ord betyder fyldt med solskin og lys?',
            correct: 'oplyst / solrig',
            options: ['oplyst / solrig', 'klar', 'ren', 'hel'],
            explanation: '"Solrig" og "oplyst" beskriver rum med masser af dagslys.'
        },
        {
            word: 'mørk',
            sentence: 'Det var en kold og <strong>MØRK</strong> nat i december.',
            question: 'Hvilket ord betyder kulsort mørke?',
            correct: 'bælgmørk / kulsort',
            options: ['bælgmørk / kulsort', 'uklar', 'død', 'kold'],
            explanation: '"Bælgmørk" betyder så mørkt, at man overhovedet intet kan se.'
        },
        {
            word: 'sikker',
            sentence: 'Hun gav et <strong>SIKKERT</strong> håndtryk og svarede uden tøven.',
            question: 'Hvilket ord betyder fuld af overbevisning?',
            correct: 'overbevist / tryg',
            options: ['overbevist / tryg', 'klar', 'rask', 'hel'],
            explanation: 'At være "overbevist" betyder, at man ikke tvivler overhovedet.'
        },
        {
            word: 'klar',
            sentence: 'Lærerens forklaring var <strong>KLAR</strong> som kildevand.',
            question: 'Hvilket ord betyder fuldstændig gennemskuelig?',
            correct: 'tydelig / gennemskuelig',
            options: ['tydelig / gennemskuelig', 'ren', 'let', 'simpel'],
            explanation: '"Tydelig" betyder let at se og forstå.'
        },
        {
            word: 'hel',
            sentence: 'Hun spiste et <strong>HELT</strong> stykke kage alene.',
            question: 'Hvilket ord betyder uden manglende bider?',
            correct: 'komplet / fuldstændig',
            options: ['komplet / fuldstændig', 'sikker', 'mange', 'stor'],
            explanation: '"Komplet" og "fuldstændig" beskriver en hel enhed.'
        }
    ];

    let currentSynonymIndex = 0;
    let synonymScore = 0;

    const synonymCard = document.createElement('div');
    synonymCard.className = 'task-card';
    panelSynonym.appendChild(synonymCard);

    function renderSynonymTask() {
        const item = synonymTasks[currentSynonymIndex];
        const sNum = currentSynonymIndex + 1;
        synonymCard.innerHTML = `
            <div class="task-top-bar">
                <span class="task-counter">${getTranslation('adj_nuance_counter').replace('{current}', sNum).replace('{total}', synonymTasks.length)}</span>
                <span class="task-score">${getTranslation('adj_score_label')} <strong>${synonymScore}</strong></span>
            </div>
            <div class="task-prompt-box">
                <div>${formatNounLinks(item.sentence)}</div>
                ${adj5TransBlock(`syn${sNum}_sent`)}
                <div class="task-subprompt">${formatNounLinks(item.question)}</div>
                ${adj5TransBlock(`syn${sNum}_q`)}
            </div>
            <div class="task-options-grid" id="synonym-options"></div>
            <div id="synonym-feedback"></div>
        `;

        attachNounLinkListeners(synonymCard);

        const optionsGrid = synonymCard.querySelector('#synonym-options');
        const feedbackContainer = synonymCard.querySelector('#synonym-feedback');

        const shuffled = shuffleArray(item.options);

        shuffled.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'task-opt-btn';
            btn.textContent = opt;

            btn.onclick = () => {
                optionsGrid.querySelectorAll('.task-opt-btn').forEach(b => b.disabled = true);
                const isCorrect = opt === item.correct;

                if (isCorrect) {
                    btn.classList.add('correct');
                    synonymScore++;
                    synonymCard.querySelector('.task-score strong').textContent = synonymScore;
                    feedbackContainer.innerHTML = `
                        <div class="task-feedback-box correct">
                            <strong>${getTranslation('adj_correct_feedback')}</strong> ${item.explanation}
                            ${adj5TransBlock(`syn${sNum}_expl`)}
                        </div>
                    `;
                } else {
                    btn.classList.add('wrong');
                    optionsGrid.querySelectorAll('.task-opt-btn').forEach(b => {
                        if (b.textContent === item.correct) b.classList.add('correct');
                    });
                    feedbackContainer.innerHTML = `
                        <div class="task-feedback-box wrong">
                            <strong>${getTranslation('adj_correct_answer_is')}</strong> ${item.correct}.<br>${item.explanation}
                            ${adj5TransBlock(`syn${sNum}_expl`)}
                        </div>
                    `;
                }

                const nextBtn = document.createElement('button');
                nextBtn.className = 'task-next-btn';
                if (currentSynonymIndex + 1 < synonymTasks.length) {
                    nextBtn.textContent = getTranslation('adj_next_nuance');
                    nextBtn.onclick = () => {
                        currentSynonymIndex++;
                        renderSynonymTask();
                    };
                } else {
                    nextBtn.textContent = getTranslation('adj_result_syn_btn').replace('{score}', synonymScore).replace('{total}', synonymTasks.length);
                    nextBtn.onclick = () => {
                        synonymCard.innerHTML = `
                            <div style="text-align:center; padding: 2rem;">
                                <div style="display: flex; justify-content: center; margin-bottom: 1rem;">
                                    ${renderDsIcon('trophy', '', { size: 56 })}
                                </div>
                                <h2 style="font-size: 1.8rem; margin-bottom: 0.8rem; color: #FFFFFF;">${getTranslation('adj_syn_modal_title')}</h2>
                                <p style="font-size: 1.15rem; color: var(--adj-text-muted, #fed7aa); margin-bottom: 2rem;">${getTranslation('adj_syn_modal_score').replace('{score}', synonymScore).replace('{total}', synonymTasks.length)}</p>
                                <button class="task-next-btn" id="restart-syn-btn">${getTranslation('adj_retry_btn')}</button>
                            </div>
                        `;
                        synonymCard.querySelector('#restart-syn-btn').onclick = () => {
                            currentSynonymIndex = 0;
                            synonymScore = 0;
                            renderSynonymTask();
                        };
                    };
                }
                feedbackContainer.appendChild(nextBtn);
            };

            optionsGrid.appendChild(btn);
        });
    }

    renderSynonymTask();
    panelsHolder.appendChild(panelSynonym);

    // ========================================================
    // --- TAB 4: BAROMETRET (SKALAER FOR RENHED, HELBRED OG LYS) ---
    // ========================================================
    const panelBarometer = document.createElement('div');
    panelBarometer.className = 'adj-panel';
    panelBarometer.dataset.panel = 'tab_barometer';

    const barometerChallenges = [
        {
            id: 'f5_s1',
            title: '🧽 Skala 1: Renlighed',
            desc: 'Arranger fra mest beskidt til skinnende ren:',
            lowLabel: '👞 Ulækker / snavset',
            highLabel: '✨ Skinnende ren',
            correctOrder: ['ulækker', 'beskidt', 'støvet', 'ren', 'skinnende ren']
        },
        {
            id: 'f5_s2',
            title: '🍎 Skala 2: Helbred og form',
            desc: 'Arranger fra alvorligt syg til sprudlende sund:',
            lowLabel: '🤒 Alvorligt syg',
            highLabel: '💪 Sprudlende sund',
            correctOrder: ['alvorligt syg', 'syg', 'utilpas', 'rask', 'sprudlende sund']
        },
        {
            id: 'f5_s3',
            title: '💧 Skala 3: Fugtighed',
            desc: 'Arranger fra knastør til gennemblødt:',
            lowLabel: '🏜️ Knastør',
            highLabel: '🌊 Gennemblødt',
            correctOrder: ['knastør', 'tør', 'fugtig', 'våd', 'gennemblødt']
        },
        {
            id: 'f5_s4',
            title: '💡 Skala 4: Lysniveau',
            desc: 'Arranger fra bælgmørk til blændende lys:',
            lowLabel: '🌑 Bælgmørk',
            highLabel: '☀️ Blændende lys',
            correctOrder: ['bælgmørk', 'mørk', 'dæmpet', 'lys', 'blændende lys']
        },
        {
            id: 'f5_s5',
            title: '📊 Skala 5: Tællelig mængde (antal)',
            desc: 'Arranger mængderne fra ingen til utallige (tællelige ting):',
            lowLabel: '0️⃣ Ingen',
            highLabel: '♾️ Utallige',
            correctOrder: ['ingen', 'få', 'nogle', 'mange', 'utallige']
        },
        {
            id: 'f5_s7',
            title: '☕ Skala 6: Utællelig mængde (masse & væske)',
            desc: 'Arranger mængden af kaffe eller vand fra ingenting til overflod:',
            lowLabel: '0️⃣ Intet',
            highLabel: '🌊 Kæmpe mængder',
            correctOrder: ['intet', 'lidt', 'noget', 'meget', 'enormt meget']
        },
        {
            id: 'f5_s6',
            title: '🧭 Skala 7: Vished og sikkerhed',
            desc: 'Arranger fra helt usikker til klokkeklar vished:',
            lowLabel: '❓ Tvivlsom',
            highLabel: '✔️ Klokkeklar',
            correctOrder: ['tvivlsom', 'usikker', 'sandsynlig', 'sikker', 'klokkeklar']
        }
    ];

    let currentBarometerIndex = 0;
    const barometerCard = document.createElement('div');
    barometerCard.className = 'task-card';
    panelBarometer.appendChild(barometerCard);

    function renderBarometerChallenge() {
        const item = barometerChallenges[currentBarometerIndex];
        const totalSlots = item.correctOrder.length;
        let placed = [];
        let pool = shuffleArray(item.correctOrder);
        const lang = getLang();

        const rawTitleTrans = item.id === 'f5_s7'
            ? tAdj5('bar_f5_s7_title', lang)
            : getTranslation(`adj_baro_${item.id}_title`);
        const rawDescTrans = item.id === 'f5_s7'
            ? tAdj5('bar_f5_s7_desc', lang)
            : getTranslation(`adj_baro_${item.id}_desc`);
        const rawLowTrans = item.id === 'f5_s7'
            ? tAdj5('bar_f5_s7_low', lang)
            : getTranslation(`adj_baro_${item.id}_low`);
        const rawHighTrans = item.id === 'f5_s7'
            ? tAdj5('bar_f5_s7_high', lang)
            : getTranslation(`adj_baro_${item.id}_high`);

        const showTrans = lang !== 'da';
        const titleTransHtml = (showTrans && rawTitleTrans && rawTitleTrans !== item.title && !rawTitleTrans.startsWith('adj_baro_'))
            ? `<div style="font-size:0.95rem; color:#fed7aa; font-style:italic; font-weight:500; margin-top:0.2rem;">(${rawTitleTrans})</div>`
            : '';
        const descTransHtml = (showTrans && rawDescTrans && rawDescTrans !== item.desc && !rawDescTrans.startsWith('adj_baro_'))
            ? `<div style="font-size:0.95rem; color:#fed7aa; font-style:italic; font-weight:500; margin-top:0.25rem;">(${rawDescTrans})</div>`
            : '';
        const lowTransStr = (showTrans && rawLowTrans && rawLowTrans !== item.lowLabel && !rawLowTrans.startsWith('adj_baro_'))
            ? ` <em>(${rawLowTrans})</em>`
            : '';
        const highTransStr = (showTrans && rawHighTrans && rawHighTrans !== item.highLabel && !rawHighTrans.startsWith('adj_baro_'))
            ? ` <em>(${rawHighTrans})</em>`
            : '';

        barometerCard.innerHTML = `
            <div class="task-top-bar">
                <span class="task-counter">${getTranslation('adj_baro_counter').replace('{current}', currentBarometerIndex + 1).replace('{total}', barometerChallenges.length)}</span>
                <span class="task-score">${item.title}</span>
            </div>
            <div class="task-prompt-box">
                <div style="font-size:1.3rem; font-weight:700; margin-bottom:0.4rem;">${item.title}${titleTransHtml}</div>
                <div class="task-subprompt">${item.desc}${descTransHtml}</div>
            </div>

            <div class="scale-indicators">
                <span>1. ${item.lowLabel}${lowTransStr}</span>
                <span>${totalSlots}. ${item.highLabel}${highTransStr}</span>
            </div>

            <div class="barometer-track" id="barometer-slots"></div>
            <div class="barometer-pool" id="barometer-chips"></div>

            <div style="display:flex; justify-content:center; gap:1rem; margin-top:1.5rem;">
                <button class="task-next-btn" style="background:#475569;" id="reset-scale-btn">${getTranslation('adj_baro_reset_btn')}</button>
                <button class="task-next-btn" id="check-scale-btn" disabled>${getTranslation('adj_baro_check_btn')}</button>
            </div>
            <div id="barometer-feedback" style="margin-top:1.2rem;"></div>
        `;

        const slotsContainer = barometerCard.querySelector('#barometer-slots');
        const chipsContainer = barometerCard.querySelector('#barometer-chips');
        const checkBtn = barometerCard.querySelector('#check-scale-btn');
        const resetBtn = barometerCard.querySelector('#reset-scale-btn');
        const feedbackBox = barometerCard.querySelector('#barometer-feedback');

        function updateUI() {
            slotsContainer.innerHTML = '';
            for (let i = 0; i < totalSlots; i++) {
                const slot = document.createElement('div');
                slot.className = `barometer-slot ${placed[i] ? 'filled' : ''}`;
                slot.textContent = placed[i] ? `${i + 1}. ${placed[i]}` : getTranslation('adj_baro_step').replace('{n}', i + 1);
                if (placed[i]) {
                    slot.title = getTranslation('adj_baro_remove_tooltip');
                    slot.onclick = () => {
                        placed.splice(i, 1);
                        updateUI();
                    };
                }
                slotsContainer.appendChild(slot);
            }

            chipsContainer.innerHTML = '';
            pool.forEach(word => {
                const chip = document.createElement('button');
                chip.className = `barometer-chip ${placed.includes(word) ? 'used' : ''}`;
                chip.textContent = word;
                chip.onclick = () => {
                    if (placed.length < totalSlots && !placed.includes(word)) {
                        placed.push(word);
                        updateUI();
                    }
                };
                chipsContainer.appendChild(chip);
            });

            checkBtn.disabled = placed.length !== totalSlots;
        }

        resetBtn.onclick = () => {
            placed = [];
            feedbackBox.innerHTML = '';
            updateUI();
        };

        checkBtn.onclick = () => {
            const isAllCorrect = placed.every((w, idx) => w === item.correctOrder[idx]);
            if (isAllCorrect) {
                feedbackBox.innerHTML = `
                    <div class="task-feedback-box correct">
                        <strong>Perfekt sorteret! Du placerede ordene i helt rigtig rækkefølge:</strong>
                        ${showTrans ? `<div style="font-size:0.95rem; color:#fed7aa; font-style:italic; margin-top:0.2rem;">(${getTranslation('adj_baro_success')})</div>` : ''}<br>
                        <em>${item.correctOrder.join(' ➔ ')}</em>
                        ${adj5TransBlock(`bar_${item.id}_order`)}
                    </div>
                `;
                checkBtn.style.display = 'none';

                const nextBtn = document.createElement('button');
                nextBtn.className = 'task-next-btn';
                if (currentBarometerIndex + 1 < barometerChallenges.length) {
                    nextBtn.textContent = getTranslation('adj_baro_next_btn');
                    nextBtn.onclick = () => {
                        currentBarometerIndex++;
                        renderBarometerChallenge();
                    };
                } else {
                    nextBtn.textContent = getTranslation('adj_baro_master_btn');
                    nextBtn.onclick = () => {
                        currentBarometerIndex = 0;
                        renderBarometerChallenge();
                    };
                }
                feedbackBox.appendChild(nextBtn);
            } else {
                feedbackBox.innerHTML = `
                    <div class="task-feedback-box wrong">
                        <strong>Ikke helt i mål endnu. Nogle af ordene står ikke i rigtig rækkefølge.</strong><br>
                        Tip: Tænk på den mildeste tilstand først og den mest intense til sidst!
                        ${showTrans ? `<div style="font-size:0.95rem; color:#fed7aa; font-style:italic; margin-top:0.35rem;">(${getTranslation('adj_baro_wrong')} ${getTranslation('adj_baro_hint')})</div>` : ''}
                    </div>
                `;
            }
        };

        updateUI();
    }

    renderBarometerChallenge();
    panelsHolder.appendChild(panelBarometer);

    // ========================================================
    // --- TAB 5: KONGRUENS-BYGGEREN (SIKKER/SIKRE, -T OG -E) ---
    // ========================================================
    const panelKongruens = document.createElement('div');
    panelKongruens.className = 'adj-panel';
    panelKongruens.dataset.panel = 'tab_kongruens';

    const kongruensTasks = [
        {
            sentence: 'Eleverne vaskede det ______ gulv i klassen.',
            correct: 'beskidte',
            options: ['beskidt', 'beskidte', 'beskidtt'],
            rule: '<strong>Bestemt form (det ... gulv):</strong> Får altid <strong>-e</strong> foran substantivet: <em>det beskidte gulv</em>.'
        },
        {
            sentence: 'Bordet er tørret af, så det er helt ______ nu.',
            correct: 'rent',
            options: ['ren', 'rent', 'rene'],
            rule: '<strong>Prædikativ intetkøn (det er...):</strong> Bord er intetkøn ("et bord") ➔ <em>bordet er rent</em>.'
        },
        {
            sentence: 'Familien spiser et ______ måltid hver dag.',
            correct: 'sundt',
            options: ['sund', 'sundt', 'sunde'],
            rule: '<strong>Ubestemt intetkøn (et måltid):</strong> Sund får <strong>-t</strong>: <em>et sundt måltid</em>.'
        },
        {
            sentence: 'Lægen undersøgte de to ______ børn.',
            correct: 'syge',
            options: ['syg', 'sygt', 'syge'],
            rule: '<strong>Flertal (to børn):</strong> Får <strong>-e</strong>: <em>to syge børn</em>.'
        },
        {
            sentence: 'Vi boede i Odense et ______ år.',
            correct: 'helt',
            options: ['hel', 'helt', 'hele'],
            rule: '<strong>Ubestemt intetkøn (et år):</strong> Hel får <strong>-t</strong>: <em>et helt år</em>.'
        },
        {
            sentence: 'Hun spiste et ______ æble i pausen.',
            correct: 'halvt',
            options: ['halv', 'halvt', 'halve'],
            rule: '<strong>Ubestemt intetkøn (et æble):</strong> Halv får <strong>-t</strong>: <em>et halvt æble</em>.'
        },
        {
            sentence: 'Børnene leger under de ______ rammer på skolen.',
            correct: 'sikre',
            options: ['sikker', 'sikkert', 'sikre'],
            rule: '<strong>⚠️ Bøjningsfælde (sikker):</strong> Mister midterste -e- i flertal og bestemt: <em>sikre rammer</em> (ikke "sikkere").'
        },
        {
            sentence: 'Værdigenstandene blev lagt på et ______ sted.',
            correct: 'sikkert',
            options: ['sikker', 'sikkert', 'sikre'],
            rule: '<strong>Ubestemt intetkøn (et sted):</strong> Får <strong>-t</strong>: <em>et sikkert sted</em>.'
        },
        {
            sentence: 'Efter svømmeturen tog han et ______ håndklæde.',
            correct: 'tørt',
            options: ['tør', 'tørt', 'tørre'],
            rule: '<strong>Ubestemt intetkøn (et håndklæde):</strong> Får <strong>-t</strong>: <em>et tørt håndklæde</em>.'
        },
        {
            sentence: 'Solen oplyste det store og ______ værelse.',
            correct: 'lyse',
            options: ['lys', 'lyst', 'lyse'],
            rule: '<strong>Bestemt form (det ... værelse):</strong> Får altid <strong>-e</strong>: <em>det lyse værelse</em>.'
        },
        {
            sentence: 'Jeg må skynde mig videre, for jeg har ikke ______ tid i dag.',
            correct: 'meget',
            options: ['meget', 'mange', 'få'],
            rule: '<strong>⚖️ Utællelig mængde (tid):</strong> "Tid" er et utælleligt begreb. Stor mængde hedder <strong>meget tid</strong> (ikke "mange tid").'
        },
        {
            sentence: 'Der kom rigtig ______ gæster til fødselsdagsfesten.',
            correct: 'mange',
            options: ['mange', 'meget', 'lidt'],
            rule: '<strong>⚖️ Tællelig mængde i flertal (gæster):</strong> Enkeltpersoner der kan tælles (en gæst, to gæster...) tager <strong>mange</strong> (ikke "meget gæster").'
        },
        {
            sentence: 'Må jeg bede om bare ______ mælk i min kaffe?',
            correct: 'lidt',
            options: ['lidt', 'få', 'mange'],
            rule: '<strong>⚖️ Utællelig mængde (mælk):</strong> Væsker og masser er utællelige uden måleenhed. Lille mængde hedder <strong>lidt mælk</strong> (ikke "få mælk").'
        },
        {
            sentence: 'Bussen var næsten propfuld; der var kun ______ ledige sæder.',
            correct: 'få',
            options: ['få', 'lidt', 'meget'],
            rule: '<strong>⚖️ Tællelig mængde i flertal (sæder):</strong> Sæder kan tælles (et sæde, to sæder...). Lille mængde hedder <strong>få sæder</strong> (ikke "lidt sæder").'
        },
        {
            sentence: 'Kagen er alt for sød, fordi der er kommet for ______ sukker i.',
            correct: 'meget',
            options: ['meget', 'mange', 'få'],
            rule: '<strong>⚖️ Utællelig masse (sukker):</strong> "Sukker" er en samlet masse uden flertal. Derfor hedder det <strong>for meget sukker</strong>.'
        },
        {
            sentence: 'Hun skrev en flot dansk stil med forbavsende ______ fejl.',
            correct: 'få',
            options: ['få', 'lidt', 'meget'],
            rule: '<strong>⚖️ Tællelig mængde i flertal (fejl):</strong> Fejl kan tælles (en fejl, flere fejl). Derfor hedder det <strong>få fejl</strong> (ikke "lidt fejl").'
        }
    ];

    let currentKongruensIndex = 0;
    let kongruensScore = 0;

    const kongruensCard = document.createElement('div');
    kongruensCard.className = 'task-card';
    panelKongruens.appendChild(kongruensCard);

    function renderKongruensTask() {
        const item = kongruensTasks[currentKongruensIndex];
        const kNum = currentKongruensIndex + 1;
        kongruensCard.innerHTML = `
            <div class="adj-grammar-link-box">
                <div style="display: flex; align-items: center; gap: 0.8rem;">
                    ${renderDsIcon('bookOpen', '', { size: 28 })}
                    <div>
                        <div style="font-weight: 700; color: #FFFFFF; font-size: 1.05rem;">
                            ${getTranslation('adj_grammar_banner_title')}
                        </div>
                        <div style="color: #fed7aa; font-size: 0.92rem; margin-top: 0.2rem;">
                            ${getTranslation('adj_grammar_banner_desc')}
                        </div>
                    </div>
                </div>
                <button class="adj-go-grammar-btn" id="go-comparison-guide-btn">
                    ${getTranslation('adj_grammar_banner_btn')}
                </button>
            </div>

            <div class="adj-quantity-guide-box" style="background: var(--adj-surface-input, #1C0B03); border: 1.5px solid var(--adj-border, #6E3311); border-radius: 16px; padding: 1.1rem; margin: 1rem 0 1.5rem;">
                <div style="font-weight: 700; color: var(--adj-primary, #ea580c); font-size: 1.05rem; display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.6rem;">
                    ${renderDsIcon('scale', '', { size: 18 })} ${getTranslation('adj_quantity_box_title')}
                </div>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 0.8rem; font-size: 0.92rem; color: #cbd5e1;">
                    <div style="background: rgba(0, 0, 0, 0.4); padding: 0.75rem 0.9rem; border-radius: 12px; border-left: 3px solid #38bdf8;">
                        <strong style="color: #38bdf8;">${getTranslation('adj_quantity_countable_title')}</strong><br>
                        ${getTranslation('adj_quantity_countable_large')}<br>
                        ${getTranslation('adj_quantity_countable_small')}
                    </div>
                    <div style="background: rgba(0, 0, 0, 0.4); padding: 0.75rem 0.9rem; border-radius: 12px; border-left: 3px solid #f59e0b;">
                        <strong style="color: #f59e0b;">${getTranslation('adj_quantity_uncountable_title')}</strong><br>
                        ${getTranslation('adj_quantity_uncountable_large')}<br>
                        ${getTranslation('adj_quantity_uncountable_small')}
                    </div>
                </div>
            </div>

            <div class="task-top-bar">
                <span class="task-counter">${getTranslation('adj_kongruens_counter').replace('{current}', kNum).replace('{total}', kongruensTasks.length)}</span>
                <span class="task-score">${getTranslation('adj_score_label')} <strong>${kongruensScore}</strong></span>
            </div>
            <div class="task-prompt-box">
                <div>${formatNounLinks(item.sentence)}</div>
                ${adj5TransBlock(`k${kNum}_sent`)}
                <div class="task-subprompt">${getTranslation('adj_kongruens_subprompt')}</div>
            </div>
            <div class="task-options-grid" id="kongruens-options"></div>
            <div id="kongruens-feedback"></div>
        `;

        attachNounLinkListeners(kongruensCard);

        kongruensCard.querySelector('#go-comparison-guide-btn').onclick = () => {
            navigateFn('adjective_comparison');
        };

        const optionsGrid = kongruensCard.querySelector('#kongruens-options');
        const feedbackContainer = kongruensCard.querySelector('#kongruens-feedback');

        item.options.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'task-opt-btn';
            btn.textContent = opt;

            btn.onclick = () => {
                optionsGrid.querySelectorAll('.task-opt-btn').forEach(b => b.disabled = true);
                const isCorrect = opt === item.correct;

                if (isCorrect) {
                    btn.classList.add('correct');
                    kongruensScore++;
                    kongruensCard.querySelector('.task-score strong').textContent = kongruensScore;
                    feedbackContainer.innerHTML = `
                        <div class="task-feedback-box correct">
                            <strong>${getTranslation('adj_correct_feedback')}</strong><br>
                            ${item.rule}
                            ${adj5TransBlock(`k${kNum}_rule`)}
                            <div>
                                <a class="feedback-grammar-link" id="feedback-link-grammar">
                                    ${renderDsIcon('bookOpen', '', { size: 16 })} ${getTranslation('adj_grammar_banner_btn')}
                                </a>
                            </div>
                        </div>
                    `;
                } else {
                    btn.classList.add('wrong');
                    optionsGrid.querySelectorAll('.task-opt-btn').forEach(b => {
                        if (b.textContent === item.correct) b.classList.add('correct');
                    });
                    feedbackContainer.innerHTML = `
                        <div class="task-feedback-box wrong">
                            <strong>${getTranslation('adj_wrong_feedback')}</strong> ${getTranslation('adj_correct_answer_is')} <strong>${item.correct}</strong>.<br>
                            ${item.rule}
                            ${adj5TransBlock(`k${kNum}_rule`)}
                            <div>
                                <a class="feedback-grammar-link" id="feedback-link-grammar">
                                    ${renderDsIcon('bookOpen', '', { size: 16 })} ${getTranslation('adj_grammar_banner_btn')}
                                </a>
                            </div>
                        </div>
                    `;
                }

                const linkEl = feedbackContainer.querySelector('#feedback-link-grammar');
                if (linkEl) {
                    linkEl.onclick = () => navigateFn('adjective_comparison');
                }

                const nextBtn = document.createElement('button');
                nextBtn.className = 'task-next-btn';
                if (currentKongruensIndex + 1 < kongruensTasks.length) {
                    nextBtn.textContent = getTranslation('adj_next_kongruens');
                    nextBtn.onclick = () => {
                        currentKongruensIndex++;
                        renderKongruensTask();
                    };
                } else {
                    nextBtn.textContent = getTranslation('adj_result_kong_btn').replace('{score}', kongruensScore).replace('{total}', kongruensTasks.length);
                    nextBtn.onclick = () => {
                        kongruensCard.innerHTML = `
                            <div style="text-align:center; padding: 2rem;">
                                <div style="display: flex; justify-content: center; margin-bottom: 1rem;">
                                    ${renderDsIcon('trophy', '', { size: 56 })}
                                </div>
                                <h2 style="font-size: 1.8rem; margin-bottom: 0.8rem; color: #FFFFFF;">${getTranslation('adj_kong_modal_title')}</h2>
                                <p style="font-size: 1.15rem; color: var(--adj-text-muted, #fed7aa); margin-bottom: 1.5rem;">${getTranslation('adj_kong_modal_score').replace('{score}', kongruensScore).replace('{total}', kongruensTasks.length)}</p>
                                <div style="margin-bottom: 2rem;">
                                    <button class="adj-go-grammar-btn" id="finish-guide-link-btn" style="margin: 0 auto;">
                                        ${renderDsIcon('bookOpen', '', { size: 16 })} ${getTranslation('adj_grammar_banner_btn')}
                                    </button>
                                </div>
                                <button class="task-next-btn" id="restart-kong-btn">${getTranslation('adj_retry_btn')}</button>
                            </div>
                        `;
                        kongruensCard.querySelector('#finish-guide-link-btn').onclick = () => navigateFn('adjective_comparison');
                        kongruensCard.querySelector('#restart-kong-btn').onclick = () => {
                            currentKongruensIndex = 0;
                            kongruensScore = 0;
                            renderKongruensTask();
                        };
                    };
                }
                feedbackContainer.appendChild(nextBtn);
            };

            optionsGrid.appendChild(btn);
        });
    }

    renderKongruensTask();
    panelsHolder.appendChild(panelKongruens);

    // ========================================================
    // --- TAB 6: KONTEKST & HISTORIE ---
    // ========================================================
    const panelHistorie = document.createElement('div');
    panelHistorie.className = 'adj-panel';
    panelHistorie.dataset.panel = 'tab_historie';

    const historieTasks = [
        {
            story: 'Regnen væltede ned, og manden glemte sin jakke. Han blev fuldstændig ______.',
            correct: 'våd',
            options: ['våd', 'tør', 'ren', 'lys'],
            explanation: 'Når regnen vælter ned uden overtøj, bliver man våd.'
        },
        {
            story: 'Eleverne fejede sand og snavs ud af lokalet. Bagefter var gulvet helt ______.',
            correct: 'rent',
            options: ['rent', 'beskidt', 'sygt', 'usikkert'],
            explanation: 'Efter en grundig fejning og vask er gulvet rent.'
        },
        {
            story: 'Drengen spiste grøntsager og drak masser af vand. Han følte sig stærk og ______.',
            correct: 'sund',
            options: ['sund', 'syg', 'død', 'mørk'],
            explanation: 'Grøntsager og vand gør kroppen sund.'
        },
        {
            story: 'Lyset gik ud i hele opgangen, og der var ingen lamper. Trappen var helt ______.',
            correct: 'mørk',
            options: ['mørk', 'lys', 'våd', 'halv'],
            explanation: 'Når strømmen går og der ingen lamper er, er der mørkt.'
        },
        {
            story: 'Brandmændene sørgede for, at alle kom ud af huset og stod et ______ sted på gaden.',
            correct: 'sikkert',
            options: ['sikkert', 'usikkert', 'beskidt', 'dødt'],
            explanation: 'Brandmænd hjælper folk hen på et sikkert sted.'
        },
        {
            story: 'Bilen kørte frem over krydset, fordi lyskurven skiftede og lyste ______.',
            correct: 'grønt',
            options: ['grønt', 'rødt', 'mørkt', 'tørt'],
            explanation: 'Biler må køre frem, når lyskurven lyser grønt.'
        },
        {
            story: 'De delte kagen lige over på midten og fik hver et ______ stykke.',
            correct: 'halvt',
            options: ['halvt', 'helt', 'få', 'sikkert'],
            explanation: 'At dele lige over på midten giver to halve stykker.'
        },
        {
            story: 'Skiltet var skrevet med store, sorte bogstaver. Det gav en helt ______ instruktion.',
            correct: 'klar',
            options: ['klar', 'uklar', 'død', 'våd'],
            explanation: 'Store, tydelige bogstaver giver en klar instruktion.'
        },
        {
            story: 'Det regnede kraftigt hele eftermiddagen, så der samlede sig rigtig ______ vand på vejen.',
            correct: 'meget',
            options: ['meget', 'mange', 'få', 'rent'],
            explanation: 'Vand er en utællelig væske, så stor mængde hedder "meget vand" (ikke mange).'
        },
        {
            story: 'Kunden havde kun en lille smule mønter i lommen og kunne kun købe ______ æbler.',
            correct: 'få',
            options: ['få', 'lidt', 'meget', 'halvt'],
            explanation: 'Æbler er tællelige i flertal, så den lille mængde hedder "få æbler" (ikke lidt).'
        }
    ];

    let currentStoryIndex = 0;
    let storyScore = 0;

    const storyCard = document.createElement('div');
    storyCard.className = 'task-card';
    panelHistorie.appendChild(storyCard);

    function renderStoryTask() {
        const item = historieTasks[currentStoryIndex];
        const hNum = currentStoryIndex + 1;
        storyCard.innerHTML = `
            <div class="task-top-bar">
                <span class="task-counter">${getTranslation('adj_situation_counter').replace('{current}', hNum).replace('{total}', historieTasks.length)}</span>
                <span class="task-score">${getTranslation('adj_score_label')} <strong>${storyScore}</strong></span>
            </div>
            <div class="task-prompt-box">
                <div>"${formatNounLinks(item.story)}"</div>
                ${adj5TransBlock(`h${hNum}_story`)}
                <div class="task-subprompt">${getTranslation('adj_story_subprompt')}</div>
            </div>
            <div class="task-options-grid" id="story-options"></div>
            <div id="story-feedback"></div>
        `;

        attachNounLinkListeners(storyCard);

        const optionsGrid = storyCard.querySelector('#story-options');
        const feedbackContainer = storyCard.querySelector('#story-feedback');

        shuffleArray(item.options).forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'task-opt-btn';
            btn.textContent = opt;

            btn.onclick = () => {
                optionsGrid.querySelectorAll('.task-opt-btn').forEach(b => b.disabled = true);
                const isCorrect = opt === item.correct;

                if (isCorrect) {
                    btn.classList.add('correct');
                    storyScore++;
                    storyCard.querySelector('.task-score strong').textContent = storyScore;
                    feedbackContainer.innerHTML = `
                        <div class="task-feedback-box correct">
                            <strong>${getTranslation('adj_correct_feedback')}</strong> ${item.explanation}
                            ${adj5TransBlock(`h${hNum}_expl`)}
                        </div>
                    `;
                } else {
                    btn.classList.add('wrong');
                    optionsGrid.querySelectorAll('.task-opt-btn').forEach(b => {
                        if (b.textContent === item.correct) b.classList.add('correct');
                    });
                    feedbackContainer.innerHTML = `
                        <div class="task-feedback-box wrong">
                            <strong>${getTranslation('adj_correct_answer_is')} "${item.correct}":</strong> ${item.explanation}
                            ${adj5TransBlock(`h${hNum}_expl`)}
                        </div>
                    `;
                }

                const nextBtn = document.createElement('button');
                nextBtn.className = 'task-next-btn';
                if (currentStoryIndex + 1 < historieTasks.length) {
                    nextBtn.textContent = getTranslation('adj_next_situation');
                    nextBtn.onclick = () => {
                        currentStoryIndex++;
                        renderStoryTask();
                    };
                } else {
                    nextBtn.textContent = getTranslation('adj_result_story_btn').replace('{score}', storyScore).replace('{total}', historieTasks.length);
                    nextBtn.onclick = () => {
                        storyCard.innerHTML = `
                            <div style="text-align:center; padding: 2rem;">
                                <div style="display: flex; justify-content: center; margin-bottom: 1rem;">
                                    ${renderDsIcon('trophy', '', { size: 56 })}
                                </div>
                                <h2 style="font-size: 1.8rem; margin-bottom: 0.8rem; color: #FFFFFF;">${getTranslation('adj_story_modal_title')}</h2>
                                <p style="font-size: 1.15rem; color: var(--adj-text-muted, #fed7aa); margin-bottom: 2rem;">${getTranslation('adj_story_modal_score').replace('{score}', storyScore).replace('{total}', historieTasks.length)}</p>
                                <button class="task-next-btn" id="restart-story-btn">${getTranslation('adj_retry_btn')}</button>
                            </div>
                        `;
                        storyCard.querySelector('#restart-story-btn').onclick = () => {
                            currentStoryIndex = 0;
                            storyScore = 0;
                            renderStoryTask();
                        };
                    };
                }
                feedbackContainer.appendChild(nextBtn);
            };

            optionsGrid.appendChild(btn);
        });
    }

    renderStoryTask();
    panelsHolder.appendChild(panelHistorie);

    const initialTab = (extraData && (extraData.subPath || extraData.activeTab || extraData.tab)) || 'tab_kontrast';
    switchTab(initialTab);

    container.appendChild(viewContainer);
}
