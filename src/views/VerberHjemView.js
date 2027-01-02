import { getTranslation, getLang } from '../utils/i18n.js';
import { verberWordTranslations } from '../utils/top100_verber_translations.js';
import { formatNounLinks, attachNounLinkListeners } from '../utils/nounQuickPeekModal.js';
import { shuffleArray } from '../utils/shuffle.js';
import { getGrammarSlotHint, renderPuzzleSlotInnerHtml, renderPuzzleSlotFilledHtml } from '../utils/puzzle_slot_hints.js';
import { getActiveVerbNuance, applyVerbNuance } from '../components/DesignSystemToggle.js';
import {
    getVerberInstruction,
    getVerberCategoryQuestion,
    getVerberContextTranslation,
    getVerberQuestionPromptTranslation,
    getVerberSynonymPromptTranslation
} from '../utils/verber_saetningsbygger_translations.js';

function stripAllEmojis(text) {
    if (!text) return '';
    return text.replace(/[\p{Extended_Pictographic}\uFE0F]/gu, '').trim();
}

/**
 * VerberHjemView - Didaktisk vrimlebillede for Scene 2: Hjemmet & Køkkenet
 * Dækker 20 højfrekvente verber for huslige handlinger, morgenrutiner og familiens gøremål.
 * 7 interaktive opgaveflader for maksimal pædagogisk progression.
 */
export function renderVerberHjemView(container, navigateFn, extraData = {}) {
    container.innerHTML = '';

    if (document.body) document.body.removeAttribute('data-verb-nuance');
    if (document.documentElement) document.documentElement.removeAttribute('data-verb-nuance');

    const viewContainer = document.createElement('div');
    viewContainer.className = 'view-container verber-vrimmel-view';

    // Top Bar with back button
    const topBar = document.createElement('div');
    topBar.className = 'top-bar';

    const backBtn = document.createElement('button');
    backBtn.className = 'back-btn';
    backBtn.innerHTML = `← ${getTranslation('back')}`;
    backBtn.onclick = () => navigateFn('top100_verber');
    topBar.appendChild(backBtn);
    viewContainer.appendChild(topBar);

    // Return banner if navigated from Substantivfladen
    if (extraData && extraData.returnView) {
        const returnBanner = document.createElement('div');
        returnBanner.className = 'verb-return-nav-banner';
        const cleanName = extraData.targetVerb ? extraData.targetVerb.replace(/^at\s+/, '') : '';
        const targetTitle = cleanName ? `Du undersøger verbet: "at ${cleanName}"` : 'Velkommen til Verbumfladen';
        returnBanner.innerHTML = `
            <div class="vrn-left">
                <span class="vrn-pill">Verbum-flade</span>
                <div class="vrn-text">
                    <span class="vrn-title"><strong>${targetTitle}</strong></span>
                    <span class="vrn-sub">Se handlingen på billedet nedenfor med nutid og datid.</span>
                </div>
            </div>
            <button class="vrn-back-btn" id="vrn-back-to-substantiv">
                ← Tilbage til ${stripAllEmojis(extraData.returnLabel || 'Substantiver')}
            </button>
        `;
        returnBanner.querySelector('#vrn-back-to-substantiv').onclick = () => {
            navigateFn(extraData.returnView, { activeTab: extraData.returnTab || 'tab_vrimmel' });
        };
        viewContainer.appendChild(returnBanner);
    }


    // TTS Audio Helper (KUN brugt til målordet i Tab 1)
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
    style.textContent = `        :root {
            --verb-bg: #45050C;
            --verb-bg-glow: #660914;
            --verb-surface: #280D10;
            --verb-surface-hover: #381419;
            --verb-surface-input: #150608;
            --verb-border: #6B1F26;
            --verb-border-focus: #F87171;
            --verb-primary: #EF4444;
            --verb-primary-hover: #DC2626;
            --verb-glow: rgba(239, 68, 68, 0.45);
            --verb-text: #FFFFFF;
            --verb-text-muted: #FEE2E2;
            --verb-text-subtle: #FECACA;
        }

        body[data-verb-nuance] {
            background-color: var(--verb-bg, #45050C) !important;
            background-image: radial-gradient(circle at top right, var(--verb-bg-glow, #660914), var(--verb-bg, #45050C)) !important;
        }

        .verber-vrimmel-view {
            max-width: 1200px;
            margin: 0 auto;
            padding: 1rem 1.5rem 4rem;
            color: var(--verb-text, #f8fafc);
            font-family: var(--vp-font-family, 'Outfit', sans-serif);
        }

        .verb-return-nav-banner {
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: linear-gradient(135deg, rgba(255, 42, 85, 0.18), var(--verb-surface-input, #120205));
            border: 1.5px solid var(--verb-border, #5C121B);
            border-radius: 16px;
            padding: 0.9rem 1.4rem;
            margin-bottom: 1.8rem;
            gap: 1rem;
            flex-wrap: wrap;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.35);
            animation: fadeIn 0.3s ease;
        }
        .vrn-left {
            display: flex;
            align-items: center;
            gap: 0.9rem;
        }
        .vrn-pill {
            background: var(--verb-primary, #FF2A55);
            color: white;
            font-size: 0.8rem;
            font-weight: 800;
            text-transform: uppercase;
            padding: 0.35rem 0.75rem;
            border-radius: 20px;
            letter-spacing: 0.5px;
            box-shadow: 0 2px 10px var(--verb-glow, rgba(255, 42, 85, 0.4));
        }
        .vrn-text {
            display: flex;
            flex-direction: column;
            gap: 0.2rem;
        }
        .vrn-title {
            font-size: 1.1rem;
            color: #f8fafc;
        }
        .vrn-sub {
            font-size: 0.88rem;
            color: var(--verb-text-muted, #cbd5e1);
        }
        .vrn-back-btn {
            background: var(--verb-surface-input, #120205);
            border: 1.5px solid var(--verb-primary, #FF2A55);
            color: var(--verb-text-muted, #fca5a5);
            padding: 0.65rem 1.25rem;
            border-radius: 12px;
            font-weight: 700;
            font-size: 0.95rem;
            cursor: pointer;
            transition: all 0.2s ease;
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
        }
        .vrn-back-btn:hover {
            background: var(--verb-primary, #FF2A55);
            color: white;
            transform: translateY(-2px);
            box-shadow: 0 4px 14px var(--verb-glow);
        }

        .verber-hero-header {
            text-align: center;
            margin-bottom: 2rem;
        }
        .verber-hero-header h1 {
            font-size: 2.2rem;
            font-weight: 800;
            margin-bottom: 0.5rem;
            background: linear-gradient(135deg, var(--verb-primary, #FF2A55), #fb7185, #fbbf24);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .verber-hero-header p {
            color: var(--verb-text-muted, #94a3b8);
            font-size: 1.1rem;
            max-width: 780px;
            margin: 0 auto;
            line-height: 1.5;
        }

        /* Tabs Navigation */
        .verber-tabs {
            display: flex;
            justify-content: center;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin-bottom: 2rem;
            background: var(--verb-surface, #24070B);
            padding: 0.5rem;
            border-radius: 16px;
            border: 1px solid var(--verb-border, #5C121B);
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
        }
        .verber-tab-btn {
            background: transparent;
            color: var(--verb-text-muted, #94a3b8);
            border: none;
            padding: 0.65rem 1.1rem;
            border-radius: 12px;
            font-weight: 600;
            font-size: 0.92rem;
            cursor: pointer;
            transition: all 0.25s ease;
            display: flex;
            align-items: center;
            gap: 0.45rem;
        }
        .verber-tab-btn:hover {
            color: white;
            background: rgba(255, 255, 255, 0.08);
        }
        .verber-tab-btn.active {
            background: var(--verb-primary, #FF2A55);
            color: white;
            box-shadow: 0 4px 14px var(--verb-glow);
            font-weight: 700;
        }

        /* Panels */
        .verber-panel {
            display: none;
        }
        .verber-panel.active {
            display: block;
            animation: fadeIn 0.3s ease;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(6px); }
            to { opacity: 1; transform: translateY(0); }
        }

        /* Vrimmel Card & hotspots */
        .vrimmel-card {
            background: var(--verb-surface, #24070B);
            border-radius: 20px;
            border: 1px solid var(--verb-border, #5C121B);
            overflow: hidden;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
        }
        .radar-control-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 0.9rem 1.4rem;
            background: var(--verb-surface-input, #120205);
            border-bottom: 1px solid var(--verb-border, #5C121B);
            flex-wrap: wrap;
            gap: 0.8rem;
        }
        .pure-image-toggle-btn {
            background: rgba(255, 255, 255, 0.06);
            border: 1px solid var(--verb-border, #5C121B);
            color: #e2e8f0;
            padding: 0.5rem 1rem;
            border-radius: 10px;
            font-size: 0.9rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s ease;
            display: flex;
            align-items: center;
            gap: 0.4rem;
        }
        .pure-image-toggle-btn:hover {
            background: rgba(255, 255, 255, 0.12);
            color: white;
        }
        .pure-image-toggle-btn.active {
            background: var(--verb-primary, #FF2A55);
            border-color: var(--verb-primary, #FF2A55);
            color: white;
            box-shadow: 0 0 12px var(--verb-glow);
        }

        .vrimmel-stage {
            position: relative;
            width: 100%;
            user-select: none;
            overflow: hidden;
        }
        .vrimmel-stage img {
            width: 100%;
            display: block;
            object-fit: cover;
        }

        .vrimmel-hotspot {
            position: absolute;
            transform: translate(-50%, -50%);
            width: 36px;
            height: 36px;
            border-radius: 50%;
            background: var(--verb-primary, #FF2A55);
            border: 2px solid white;
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 800;
            font-size: 1rem;
            cursor: pointer;
            box-shadow: 0 0 16px var(--verb-glow);
            transition: all 0.25s ease;
            z-index: 10;
        }
        .vrimmel-hotspot:hover {
            transform: translate(-50%, -50%) scale(1.25);
            background: var(--verb-primary-hover, #E11D48);
            box-shadow: 0 0 22px var(--verb-primary, #FF2A55);
        }
        .vrimmel-hotspot.active {
            transform: translate(-50%, -50%) scale(1.3);
            background: #f59e0b;
            border-color: #fef08a;
            box-shadow: 0 0 22px #f59e0b;
        }
        .pure-mode .vrimmel-hotspot {
            opacity: 0 !important;
            pointer-events: none !important;
        }

        /* Detail card below vrimmel */
        .hotspot-detail-card {
            background: var(--verb-surface-input, #120205);
            border-radius: 16px;
            padding: 1.4rem;
            margin-top: 1.2rem;
            border: 1px solid var(--verb-border, #5C121B);
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 1.2rem;
            box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4);
        }
        .badge-verbum {
            background: rgba(255, 42, 85, 0.16);
            color: #FFFFFF;
            border: 1.5px solid var(--verb-primary, #FF2A55);
            padding: 0.25rem 0.75rem;
            border-radius: 12px;
            font-weight: 800;
            font-size: 0.82rem;
            text-transform: uppercase;
            box-shadow: 0 0 10px var(--verb-glow);
            letter-spacing: 0.5px;
        }
        .detail-main-word {
            font-size: 1.8rem;
            font-weight: 800;
            color: white;
            margin: 0.4rem 0 0.2rem;
        }
        .detail-forms {
            color: var(--verb-text-muted, #94a3b8);
            font-size: 1rem;
            margin-bottom: 0.4rem;
        }
        .detail-forms strong {
            color: #38bdf8;
        }
        .detail-sentence {
            color: #cbd5e1;
            font-size: 1.05rem;
            font-style: italic;
        }
        .listen-word-btn {
            background: var(--verb-primary, #FF2A55);
            color: white;
            border: none;
            padding: 0.7rem 1.4rem;
            border-radius: 12px;
            font-weight: 700;
            font-size: 1rem;
            cursor: pointer;
            transition: all 0.2s ease;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            box-shadow: 0 4px 14px var(--verb-glow);
        }
        .listen-word-btn:hover { 
            background: var(--verb-primary-hover, #E11D48); 
            transform: scale(1.05); 
        }

        /* Shared Card Layout for Exercises */
        .exercise-card {
            max-width: 820px;
            margin: 0 auto;
            background: var(--verb-surface, #24070B);
            border: 1px solid var(--verb-border, #5C121B);
            border-radius: 20px;
            padding: 2rem;
            text-align: center;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
        }
        .mission-badge {
            display: inline-block;
            background: rgba(255, 42, 85, 0.16);
            border: 1px solid var(--verb-primary, #FF2A55);
            color: var(--verb-text-muted, #FECDD3);
            font-size: 0.85rem;
            font-weight: 800;
            padding: 0.35rem 0.9rem;
            border-radius: 20px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 0.8rem;
        }
        .mission-clue-box {
            background: var(--verb-surface-input, #120205);
            border: 1px solid var(--verb-border, #5C121B);
            padding: 1.2rem;
            border-radius: 14px;
            margin: 1.2rem 0 1.5rem;
            font-size: 1.25rem;
            font-weight: 600;
            color: #f8fafc;
            line-height: 1.5;
        }
        .mission-options-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 1rem;
            margin-top: 1.2rem;
        }
        .mission-opt-btn {
            background: var(--verb-surface-input, #120205);
            border: 2px solid var(--verb-border, #5C121B);
            color: white;
            padding: 1rem;
            border-radius: 14px;
            font-size: 1.05rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .mission-opt-btn:hover {
            border-color: var(--verb-primary, #FF2A55);
            box-shadow: 0 0 12px var(--verb-glow);
            transform: translateY(-2px);
        }
        .mission-opt-btn.correct {
            background: rgba(34, 197, 94, 0.25) !important;
            border-color: #22c55e !important;
            color: #4ade80 !important;
            box-shadow: 0 0 14px rgba(34, 197, 94, 0.4) !important;
        }
        .mission-opt-btn.wrong {
            background: rgba(239, 68, 68, 0.25) !important;
            border-color: #ef4444 !important;
            color: #f87171 !important;
        }
        .mission-next-btn {
            background: var(--verb-primary, #FF2A55);
            color: white;
            border: none;
            padding: 0.8rem 1.6rem;
            border-radius: 12px;
            font-weight: 700;
            font-size: 1rem;
            cursor: pointer;
            margin-top: 1.5rem;
            transition: all 0.2s ease;
            box-shadow: 0 4px 14px var(--verb-glow);
        }
        .mission-next-btn:hover {
            background: var(--verb-primary-hover, #E11D48);
        }

        /* 2. Visual Detective Viewfinder */
        .detective-zoom-frame {
            position: relative;
            width: 100%;
            max-width: 580px;
            height: 240px;
            margin: 0 auto 1.2rem;
            border-radius: 18px;
            overflow: hidden;
            border: 2px solid var(--verb-primary, #FF2A55);
            background-repeat: no-repeat;
            background-size: 340%;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
        }
        .zoom-crosshair-badge {
            position: absolute;
            top: 12px;
            left: 12px;
            background: rgba(18, 2, 5, 0.88);
            border: 1px solid var(--verb-primary, #FF2A55);
            color: var(--verb-text-muted, #FECDD3);
            font-size: 0.8rem;
            font-weight: 800;
            padding: 0.3rem 0.8rem;
            border-radius: 20px;
            backdrop-filter: blur(4px);
        }

        /* 3. Context Actions (Find 3 handlinger) */
        .context-chips-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
            gap: 1rem;
            margin: 1.5rem 0;
        }
        .context-chip-btn {
            background: var(--verb-surface-input, #120205);
            border: 2px solid var(--verb-border, #5C121B);
            color: white;
            padding: 1.1rem 0.8rem;
            border-radius: 14px;
            font-size: 1.05rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.4rem;
        }
        .context-chip-btn:hover {
            border-color: #38bdf8;
            transform: translateY(-2px);
        }
        .context-chip-btn.found {
            background: rgba(34, 197, 94, 0.25) !important;
            border-color: #22c55e !important;
            color: #4ade80 !important;
            cursor: default;
        }
        .context-chip-btn.wrong-shake {
            background: rgba(239, 68, 68, 0.25) !important;
            border-color: #ef4444 !important;
            color: #f87171 !important;
            animation: shakeChip 0.4s ease;
        }
        @keyframes shakeChip {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-6px); }
            75% { transform: translateX(6px); }
        }
        .context-progress-pill {
            display: inline-block;
            background: rgba(56, 189, 248, 0.15);
            border: 1px solid #38bdf8;
            color: #38bdf8;
            font-size: 0.85rem;
            font-weight: 800;
            padding: 0.35rem 0.9rem;
            border-radius: 20px;
            margin-bottom: 0.8rem;
        }

        /* 4. Story */
        .story-container {
            max-width: 800px;
            margin: 0 auto;
        }
        .story-nav-pills {
            display: flex;
            justify-content: center;
            gap: 0.5rem;
            margin-bottom: 2rem;
            flex-wrap: wrap;
        }
        .story-nav-btn {
            background: var(--verb-surface, #24070B);
            border: 1px solid var(--verb-border, #5C121B);
            color: var(--verb-text-muted, #cbd5e1);
            padding: 0.6rem 1.2rem;
            border-radius: 20px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .story-nav-btn.active {
            background: var(--verb-primary, #FF2A55);
            color: white;
            border-color: var(--verb-primary, #FF2A55);
            box-shadow: 0 0 12px var(--verb-glow);
        }
        .story-step-card {
            background: var(--verb-surface-input, #120205);
            border: 1px solid var(--verb-border, #5C121B);
            border-radius: 16px;
            padding: 1.3rem;
            margin-bottom: 1rem;
            transition: all 0.3s ease;
        }
        .story-step-card.active-step {
            border-color: var(--verb-primary, #FF2A55);
            box-shadow: 0 4px 18px var(--verb-glow);
        }
        .story-options-row {
            display: flex;
            gap: 0.6rem;
            flex-wrap: wrap;
            margin-top: 0.8rem;
        }
        .story-opt-btn {
            background: var(--verb-surface, #24070B);
            border: 1px solid var(--verb-border, #5C121B);
            color: white;
            padding: 0.7rem 1.2rem;
            border-radius: 10px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .story-opt-btn:hover { 
            border-color: var(--verb-primary, #FF2A55); 
            box-shadow: 0 0 10px var(--verb-glow);
        }
        .story-opt-btn.correct { background: rgba(34, 197, 94, 0.25); border-color: #22c55e; color: #4ade80; }
        .story-opt-btn.wrong { background: rgba(239, 68, 68, 0.25); border-color: #ef4444; color: #f87171; }
        .story-explanation-box {
            background: var(--verb-surface-input, #120205);
            border: 1px solid var(--verb-border, #5C121B);
            border-radius: 16px;
            padding: 1.5rem;
            margin-top: 1.5rem;
            text-align: center;
        }

        /* 5. Synonyms & Antonyms */
        .synonym-card {
            max-width: 800px;
            margin: 0 auto;
            background: var(--verb-surface, #24070B);
            border: 1px solid var(--verb-border, #5C121B);
            border-radius: 20px;
            padding: 2rem;
            text-align: center;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
        }
        .synonym-type-badge {
            display: inline-block;
            padding: 0.4rem 1rem;
            border-radius: 20px;
            font-size: 0.85rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 1rem;
        }
        .badge-type-synonym {
            background: rgba(56, 189, 248, 0.2);
            color: #38bdf8;
            border: 1px solid #0284c7;
        }
        .badge-type-antonym {
            background: rgba(249, 115, 22, 0.2);
            color: #fb923c;
            border: 1px solid #ea580c;
        }
        .synonym-target-word {
            font-size: 2.2rem;
            font-weight: 800;
            color: white;
            margin: 0.5rem 0 1rem;
        }
        .synonym-target-word span {
            color: var(--verb-primary, #FF2A55);
            text-shadow: 0 0 14px var(--verb-glow);
        }

        /* =========================================
           6. SÆTNINGSBYGGER (UDFORSK & OPGAVER)
           ========================================= */
        .sentence-builder-card {
            max-width: 960px;
            margin: 0 auto;
            background: var(--verb-surface, #24070B);
            border: 1px solid var(--verb-border, #5C121B);
            border-radius: 20px;
            padding: 2rem;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
        }

        /* Sub-navigation for Tab 6 */
        .sb-sub-nav {
            display: flex;
            justify-content: center;
            gap: 1rem;
            margin-bottom: 2rem;
            border-bottom: 1px solid var(--verb-border, #5C121B);
            padding-bottom: 1rem;
            flex-wrap: wrap;
        }
        .sb-sub-btn {
            background: var(--verb-surface-input, #120205);
            color: var(--verb-text-muted, #94a3b8);
            border: 1px solid var(--verb-border, #5C121B);
            padding: 0.75rem 1.4rem;
            border-radius: 12px;
            font-size: 1rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.25s ease;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .sb-sub-btn:hover {
            color: white;
            border-color: var(--verb-primary, #FF2A55);
            background: rgba(255, 42, 85, 0.1);
        }
        .sb-sub-btn.active {
            background: var(--verb-primary, #FF2A55);
            color: white;
            border-color: var(--verb-border-focus, #FF3355);
            box-shadow: 0 4px 15px var(--verb-glow);
        }

        /* Grammar Legend */
        .grammar-legend-bar {
            display: flex;
            justify-content: center;
            flex-wrap: wrap;
            gap: 1.2rem;
            margin-bottom: 1.5rem;
            padding: 0.6rem 1rem;
            background: var(--verb-surface-input, #120205);
            border-radius: 12px;
            border: 1px solid var(--verb-border, #5C121B);
            font-size: 0.85rem;
        }
        .grammar-legend-item { display: flex; align-items: center; gap: 0.4rem; }
        .legend-chip { width: 12px; height: 12px; border-radius: 3px; display: inline-block; }
        .chip-substantiv { background: #22c55e; box-shadow: 0 0 6px rgba(34, 197, 94, 0.6); }
        .chip-verbum { background: var(--verb-primary, #FF2A55); box-shadow: 0 0 8px var(--verb-glow); }
        .chip-adjektiv { background: #f97316; box-shadow: 0 0 6px rgba(249, 115, 22, 0.6); }
        .chip-sted { background: #0284c7; box-shadow: 0 0 6px rgba(2, 132, 199, 0.6); }
        .chip-tid { background: #8b5cf6; box-shadow: 0 0 6px rgba(139, 92, 246, 0.6); }

        /* Free Builder Styles */
        .sb-category-row {
            margin-bottom: 1.3rem;
            background: var(--verb-surface-input, #120205);
            border-radius: 14px;
            padding: 1rem 1.2rem;
            border: 1px solid var(--verb-border, #5C121B);
            border-left: 4px solid #64748b;
        }
        .sb-cat-subjekt { border-left-color: #22c55e; }
        .sb-cat-verbum { border-left-color: var(--verb-primary, #FF2A55); }
        .sb-cat-objekt { border-left-color: #22c55e; }
        .sb-cat-sted { border-left-color: #0284c7; }

        .sb-category-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 0.7rem;
            flex-wrap: wrap;
            gap: 0.4rem;
        }
        .sb-category-title {
            font-size: 0.95rem;
            font-weight: 700;
            color: #e2e8f0;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .sb-category-badge {
            font-size: 0.75rem;
            font-weight: 800;
            text-transform: uppercase;
            padding: 0.2rem 0.5rem;
            border-radius: 6px;
        }
        .badge-cat-subjekt { background: rgba(34, 197, 94, 0.15); color: #4ade80; border: 1px solid rgba(34, 197, 94, 0.3); }
        .badge-cat-verbum { background: rgba(255, 42, 85, 0.18); color: #FFFFFF; border: 1.5px solid var(--verb-primary, #FF2A55); box-shadow: 0 0 10px var(--verb-glow); }
        .badge-cat-objekt { background: rgba(34, 197, 94, 0.15); color: #4ade80; border: 1px solid rgba(34, 197, 94, 0.3); }
        .badge-cat-sted { background: rgba(2, 132, 199, 0.15); color: #60a5fa; border: 1px solid rgba(2, 132, 199, 0.3); }

        .sb-chips-grid {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
        }
        .sb-chip-btn {
            background: var(--verb-surface, #24070B);
            color: #cbd5e1;
            border: 1px solid var(--verb-border, #5C121B);
            padding: 0.55rem 1rem;
            border-radius: 10px;
            font-size: 0.95rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .sb-chip-btn:hover {
            color: white;
            border-color: var(--verb-border-focus, #FF3355);
            transform: translateY(-2px);
        }
        .sb-chip-btn.selected {
            font-weight: 800 !important;
            transform: translateY(-2px);
        }
        .sb-cat-subjekt .sb-chip-btn.selected {
            background: linear-gradient(135deg, #16a34a 0%, #15803d 100%) !important;
            color: #FFFFFF !important;
            border: 1.5px solid #86efac !important;
            box-shadow: 0 4px 16px rgba(34, 197, 94, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.2) inset !important;
            text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4) !important;
        }
        .sb-cat-verbum .sb-chip-btn.selected {
            background: linear-gradient(135deg, var(--verb-primary, #dc2626) 0%, #800A18 100%) !important;
            color: #FFFFFF !important;
            border: 1.5px solid var(--verb-border-focus, #fca5a5) !important;
            box-shadow: 0 4px 16px var(--verb-glow, rgba(239, 68, 68, 0.6)) !important;
            text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4) !important;
        }
        .sb-cat-objekt .sb-chip-btn.selected {
            background: linear-gradient(135deg, #16a34a 0%, #15803d 100%) !important;
            color: #FFFFFF !important;
            border: 1.5px solid #86efac !important;
            box-shadow: 0 4px 16px rgba(34, 197, 94, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.2) inset !important;
            text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4) !important;
        }
        .sb-cat-sted .sb-chip-btn.selected {
            background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%) !important;
            color: #FFFFFF !important;
            border: 1.5px solid #93c5fd !important;
            box-shadow: 0 4px 16px rgba(2, 132, 199, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.2) inset !important;
            text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4) !important;
        }

        /* Live Result Box */
        .sb-live-box {
            background: var(--verb-surface-input, #120205);
            border: 2px solid var(--verb-border, #5C121B);
            border-radius: 16px;
            padding: 1.4rem;
            margin-top: 1.5rem;
            text-align: center;
            box-shadow: 0 6px 20px rgba(0, 0, 0, 0.35);
        }
        .sb-live-label {
            font-size: 0.8rem;
            color: var(--verb-text-muted, #94a3b8);
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 0.6rem;
            font-weight: 700;
        }
        .sb-live-sentence {
            font-size: 1.35rem;
            font-weight: 800;
            margin-bottom: 1rem;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            flex-wrap: wrap;
        }
        .grammar-word { font-weight: 800; }
        .word-substantiv { color: #4ade80; }
        .word-verbum { 
            color: var(--verb-primary, #FF2A55); 
            text-shadow: 0 0 10px var(--verb-glow);
        }
        .word-adjektiv { color: #fb923c; }
        .word-sted { color: #60a5fa; }
        .word-tid { color: #c084fc; }

        .sb-listen-btn {
            background: var(--verb-surface, #24070B);
            color: #f8fafc;
            border: 1.5px solid var(--verb-primary, #FF2A55);
            padding: 0.65rem 1.4rem;
            border-radius: 25px;
            font-size: 1rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
        }
        .sb-listen-btn:hover {
            background: rgba(255, 42, 85, 0.2);
            box-shadow: 0 0 15px var(--verb-glow);
            transform: scale(1.03);
        }

        /* Challenge / Task Mode */
        .sb-task-container {
            animation: fadeIn 0.3s ease;
        }
        .sb-task-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.5rem;
            flex-wrap: wrap;
            gap: 0.8rem;
        }
        .sb-task-pills {
            display: flex;
            gap: 0.35rem;
            flex-wrap: wrap;
        }
        .sb-task-pill {
            width: 28px;
            height: 28px;
            border-radius: 50%;
            background: var(--verb-surface-input, #120205);
            color: var(--verb-text-muted, #94a3b8);
            border: 1px solid var(--verb-border, #5C121B);
            font-size: 0.8rem;
            font-weight: 700;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.2s;
        }
        .sb-task-pill.active {
            border-color: var(--verb-border-focus, #FF3355);
            color: white;
            background: var(--verb-primary, #FF2A55);
            box-shadow: 0 0 10px var(--verb-glow);
        }
        .sb-task-pill.done {
            background: #22c55e;
            color: #0f172a;
            border-color: #22c55e;
        }

        /* Step 1: Semantic Match */
        .sb-context-card {
            background: var(--verb-surface-input, #120205);
            border: 1px solid var(--verb-border, #5C121B);
            border-radius: 14px;
            padding: 1.2rem;
            margin-bottom: 1.5rem;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
        }
        .sb-context-title {
            font-size: 1.05rem;
            color: var(--verb-text-muted, #94a3b8);
            margin-bottom: 0.8rem;
        }
        .sb-context-elements {
            display: flex;
            gap: 0.8rem;
            flex-wrap: wrap;
            margin-bottom: 0.8rem;
        }
        .sb-context-chip {
            padding: 0.6rem 1rem;
            border-radius: 10px;
            font-weight: 700;
            font-size: 1.05rem;
            display: flex;
            flex-direction: column;
            gap: 0.2rem;
        }
        .sb-context-chip.subjekt, .sb-context-chip.objekt { background: rgba(34, 197, 94, 0.15); color: #4ade80; border: 1px solid rgba(34, 197, 94, 0.35); }
        .sb-context-chip.verbum { 
            background: rgba(255, 42, 85, 0.18); 
            color: #FFFFFF; 
            border: 1.5px solid var(--verb-primary, #FF2A55); 
            box-shadow: 0 0 10px var(--verb-glow);
        }
        .sb-context-chip.sted { background: rgba(2, 132, 199, 0.15); color: #93c5fd; border: 1px solid rgba(2, 132, 199, 0.35); }
        .sb-chip-role {
            font-size: 0.82rem;
            text-transform: uppercase;
            font-weight: 800;
            letter-spacing: 0.5px;
            opacity: 0.95;
        }
        .sb-chip-role .chip-trans {
            font-weight: 600;
            text-transform: none;
            opacity: 0.85;
            margin-left: 0.25rem;
        }
        .legend-trans, .sb-cat-trans {
            font-weight: 600;
            opacity: 0.85;
            font-size: 0.9em;
        }

        .sb-question-box {
            background: rgba(255, 42, 85, 0.08);
            border: 1px solid rgba(255, 42, 85, 0.3);
            border-radius: 12px;
            padding: 1rem 1.3rem;
            margin-bottom: 1.5rem;
            text-align: center;
        }
        .sb-question-text {
            font-size: 1.25rem;
            font-weight: 800;
            color: white;
        }
        .sb-options-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
            gap: 0.8rem;
            margin-bottom: 1.5rem;
        }
        .sb-option-btn {
            background: var(--verb-surface-input, #120205);
            color: white;
            border: 2px solid var(--verb-border, #5C121B);
            padding: 1rem 1.2rem;
            border-radius: 14px;
            font-size: 1.1rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
            text-align: center;
        }
        .sb-option-btn:hover {
            border-color: var(--verb-primary, #FF2A55);
            box-shadow: 0 0 14px var(--verb-glow);
            transform: translateY(-2px);
        }
        .sb-option-btn.correct {
            background: rgba(34, 197, 94, 0.25);
            border-color: #22c55e;
            color: #4ade80;
            box-shadow: 0 0 15px rgba(34, 197, 94, 0.4);
        }
        .sb-option-btn.incorrect {
            background: rgba(239, 68, 68, 0.2);
            border-color: #ef4444;
            color: #f87171;
            animation: shakeBin 0.4s ease;
        }

        /* Step 2: Puzzle (ORPUSLESPILLET) - SKARPT LYSENDE VERBUM */
        .sb-puzzle-section {
            background: var(--verb-surface-input, #120205);
            border: 1.5px solid var(--verb-border, #5C121B);
            border-radius: 16px;
            padding: 1.5rem;
            margin-top: 1.5rem;
            animation: fadeIn 0.35s ease;
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5);
        }
        .sb-puzzle-title {
            font-size: 1.15rem;
            font-weight: 800;
            color: #f8fafc;
            margin-bottom: 0.4rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .sb-puzzle-desc {
            font-size: 0.9rem;
            color: var(--verb-text-muted, #94a3b8);
            margin-bottom: 1.2rem;
        }
        .sb-puzzle-slots {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
            gap: 1rem;
            margin-bottom: 1.5rem;
        }
        .sb-puzzle-slot {
            background: #0d0205;
            border: 2px dashed #4E2028;
            border-radius: 14px;
            padding: 1rem 0.8rem;
            min-height: 104px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            cursor: pointer;
            transition: all 0.25s ease;
            text-align: center;
            position: relative;
            box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.5);
        }
        .sb-puzzle-slot.slot-0 {
            border-color: rgba(34, 197, 94, 0.55);
            background: linear-gradient(180deg, rgba(34, 197, 94, 0.08) 0%, #0d0205 100%);
        }
        .sb-puzzle-slot.slot-1 {
            border-color: var(--verb-primary, #FF2A55);
            background: linear-gradient(180deg, rgba(255, 42, 85, 0.14) 0%, #0d0205 100%);
            box-shadow: inset 0 0 16px rgba(255, 42, 85, 0.18), 0 0 12px var(--verb-glow);
        }
        .sb-puzzle-slot.slot-2 {
            border-color: rgba(34, 197, 94, 0.55);
            background: linear-gradient(180deg, rgba(34, 197, 94, 0.08) 0%, #0d0205 100%);
        }
        .sb-puzzle-slot.slot-3 {
            border-color: rgba(56, 189, 248, 0.55);
            background: linear-gradient(180deg, rgba(56, 189, 248, 0.08) 0%, #0d0205 100%);
        }

        .sb-puzzle-slot .slot-hint {
            font-size: 1.15rem;
            color: #ffffff;
            font-weight: 800;
            line-height: 1.25;
            letter-spacing: -0.2px;
            text-shadow: 0 1px 3px rgba(0, 0, 0, 0.6);
        }
        .sb-puzzle-slot .slot-trans {
            font-size: 0.92rem;
            font-weight: 600;
            line-height: 1.25;
            margin-top: 0.2rem;
            letter-spacing: 0.2px;
        }
        .sb-puzzle-slot.slot-0 .slot-trans { color: #86efac; }
        .sb-puzzle-slot.slot-1 .slot-trans { color: var(--verb-text-muted, #FECDD3); }
        .sb-puzzle-slot.slot-2 .slot-trans { color: #86efac; }
        .sb-puzzle-slot.slot-3 .slot-trans { color: #7dd3fc; }

        .sb-puzzle-slot .slot-role {
            font-size: 0.78rem;
            text-transform: uppercase;
            letter-spacing: 0.8px;
            margin-top: 0.35rem;
            font-weight: 800;
            opacity: 0.95;
        }
        .sb-puzzle-slot.slot-0 .slot-role { color: #4ade80; }
        .sb-puzzle-slot.slot-1 .slot-role { 
            color: var(--verb-primary, #FF2A55); 
            text-shadow: 0 0 8px var(--verb-glow);
        }
        .sb-puzzle-slot.slot-2 .slot-role { color: #4ade80; }
        .sb-puzzle-slot.slot-3 .slot-role { color: #38bdf8; }

        .sb-puzzle-slot.filled {
            border-style: solid;
            background: var(--verb-surface, #24070B);
            box-shadow: 0 4px 14px rgba(0, 0, 0, 0.45);
        }
        .sb-puzzle-slot.filled.slot-0 { border-color: #22c55e; }
        .sb-puzzle-slot.filled.slot-1 { 
            border: 2px solid var(--verb-primary, #FF2A55); 
            background: linear-gradient(135deg, rgba(255, 42, 85, 0.32) 0%, #0d0205 100%);
            box-shadow: 0 0 20px var(--verb-glow);
        }
        .sb-puzzle-slot.filled.slot-2 { border-color: #22c55e; }
        .sb-puzzle-slot.filled.slot-3 { border-color: #0284c7; }
        .sb-puzzle-slot.filled .slot-filled-word {
            font-weight: 800;
            font-size: 1.25rem;
            line-height: 1.2;
            color: #ffffff;
            margin-bottom: 0.15rem;
            text-shadow: 0 1px 4px rgba(0, 0, 0, 0.8);
        }
        .sb-puzzle-slot.filled.slot-1 .slot-filled-word {
            text-shadow: 0 0 10px var(--verb-glow);
        }
        .sb-puzzle-slot.filled .slot-remove {
            position: absolute;
            top: 6px;
            right: 8px;
            font-size: 0.85rem;
            color: var(--verb-text-muted, #94a3b8);
            transition: color 0.2s;
        }
        .sb-puzzle-slot.filled:hover .slot-remove {
            color: var(--verb-primary, #FF2A55);
        }

        @media (max-width: 640px) {
            .sb-puzzle-slots {
                grid-template-columns: repeat(2, 1fr);
                gap: 0.6rem;
            }
            .sb-puzzle-slot {
                min-height: 96px;
                padding: 0.8rem 0.5rem;
            }
            .sb-puzzle-slot .slot-hint {
                font-size: 1.05rem;
            }
            .sb-puzzle-slot .slot-trans {
                font-size: 0.85rem;
            }
            .sb-puzzle-slot .slot-role {
                font-size: 0.72rem;
            }
        }

        .sb-puzzle-bank {
            display: flex;
            flex-wrap: wrap;
            gap: 0.6rem;
            justify-content: center;
            margin-bottom: 1.2rem;
            padding: 1rem;
            background: #0d0205;
            border: 1px solid var(--verb-border, #5C121B);
            border-radius: 12px;
            min-height: 60px;
        }
        .sb-puzzle-chip {
            background: var(--verb-surface, #24070B);
            color: white;
            border: 2px solid var(--verb-border, #5C121B);
            padding: 0.65rem 1.2rem;
            border-radius: 10px;
            font-size: 1rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .sb-puzzle-chip:hover {
            border-color: var(--verb-primary, #FF2A55);
            box-shadow: 0 0 12px var(--verb-glow);
            transform: translateY(-2px);
        }
        .sb-puzzle-chip.placed {
            opacity: 0.25;
            pointer-events: none;
            cursor: default;
        }
        .sb-feedback-box {
            margin-top: 1rem;
            text-align: center;
        }
        .sb-feedback-msg {
            padding: 0.8rem 1.2rem;
            border-radius: 10px;
            font-weight: 700;
            font-size: 1.05rem;
            margin-bottom: 0.8rem;
            display: inline-block;
        }
        .sb-feedback-msg.success {
            background: rgba(34, 197, 94, 0.2);
            color: #4ade80;
            border: 1px solid #22c55e;
            box-shadow: 0 0 14px rgba(34, 197, 94, 0.3);
        }
        .sb-feedback-msg.error {
            background: rgba(239, 68, 68, 0.2);
            color: #f87171;
            border: 1px solid #ef4444;
        }
        .sb-action-row {
            display: flex;
            justify-content: center;
            gap: 0.8rem;
            flex-wrap: wrap;
            margin-top: 0.6rem;
        }
        .sb-action-btn {
            background: var(--verb-primary, #FF2A55);
            color: white;
            border: none;
            padding: 0.7rem 1.4rem;
            border-radius: 10px;
            font-size: 1rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
            box-shadow: 0 4px 14px var(--verb-glow);
        }
        .sb-action-btn:hover {
            background: var(--verb-primary-hover, #E11D48);
            transform: translateY(-2px);
        }

        /* 7. Time Training (Nutid vs. Datid) */
        .time-marker-badge {
            display: inline-block;
            background: rgba(168, 85, 247, 0.2);
            border: 1px solid #a855f7;
            color: #c084fc;
            font-size: 0.85rem;
            font-weight: 800;
            padding: 0.35rem 0.9rem;
            border-radius: 20px;
            margin-bottom: 0.8rem;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        .time-sentence-box {
            background: var(--verb-surface-input, #120205);
            border: 1px solid var(--verb-border, #5C121B);
            padding: 1.4rem;
            border-radius: 16px;
            margin: 1.2rem 0 1.5rem;
            font-size: 1.35rem;
            line-height: 1.6;
            color: #f8fafc;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.35);
        }
        .time-sentence-box mark {
            background: rgba(168, 85, 247, 0.25);
            color: #d8b4fe;
            border-radius: 6px;
            padding: 0.1rem 0.4rem;
            border: 1px solid rgba(168, 85, 247, 0.4);
            font-weight: 800;
        }
        .time-options-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 1.2rem;
            margin: 1.5rem 0;
        }
        .time-opt-btn {
            background: var(--verb-surface-input, #120205);
            border: 2px solid var(--verb-border, #5C121B);
            color: white;
            padding: 1.2rem;
            border-radius: 14px;
            font-size: 1.2rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 0.3rem;
        }
        .time-opt-btn span.form-label {
            font-size: 0.8rem;
            color: var(--verb-text-muted, #94a3b8);
            text-transform: uppercase;
            font-weight: 800;
        }
        .time-opt-btn:hover {
            border-color: #a855f7;
            transform: translateY(-2px);
        }
        .time-opt-btn.correct {
            background: rgba(34, 197, 94, 0.25) !important;
            border-color: #22c55e !important;
            color: #4ade80 !important;
        }
        .time-opt-btn.wrong {
            background: rgba(239, 68, 68, 0.25) !important;
            border-color: #ef4444 !important;
            color: #f87171 !important;
        }
    `;
    viewContainer.appendChild(style);

    // Hero Header
    const heroHeader = document.createElement('div');
    heroHeader.className = 'verber-hero-header';
    heroHeader.innerHTML = `
        <h1>${stripAllEmojis(getTranslation('top100_verber_scene2_title'))}</h1>
        <p>${getTranslation('top100_verber_scene2_desc')}</p>
    `;
    viewContainer.appendChild(heroHeader);

    // 7 Tabs Navigation
    const tabsMenu = document.createElement('div');
    tabsMenu.className = 'verber-tabs';
    const tabs = [
        { id: 'tab_vrimmel', label: getTranslation('verber_tab_1') },
        { id: 'tab_detektiv', label: getTranslation('verber_tab_2') },
        { id: 'tab_handlinger', label: getTranslation('verber_tab_3') },
        { id: 'tab_historie', label: getTranslation('verber_tab_4') },
        { id: 'tab_synonym_antonym', label: getTranslation('verber_tab_5') },
        { id: 'tab_saetning', label: getTranslation('verber_tab_6') },
        { id: 'tab_tid_boejning', label: getTranslation('verber_tab_7') }
    ];

    let currentTab = 'tab_vrimmel';

    tabs.forEach(t => {
        const btn = document.createElement('button');
        btn.className = `verber-tab-btn ${t.id === currentTab ? 'active' : ''}`;
        btn.dataset.tab = t.id;
        btn.innerHTML = stripAllEmojis(t.label);
        btn.onclick = () => switchTab(t.id);
        tabsMenu.appendChild(btn);
    });
    viewContainer.appendChild(tabsMenu);

    const panelsHolder = document.createElement('div');
    viewContainer.appendChild(panelsHolder);

    function switchTab(tabId) {
        currentTab = tabId;
        const lang = getLang();
        history.pushState(null, '', '#/' + lang + '/verber_hjem/' + tabId);
        tabsMenu.querySelectorAll('.verber-tab-btn').forEach(b => {
            b.classList.toggle('active', b.dataset.tab === tabId);
        });
        panelsHolder.querySelectorAll('.verber-panel').forEach(p => {
            p.classList.toggle('active', p.dataset.panel === tabId);
        });
    }

    // ========================================================
    // --- 20 VERBER I HJEMMET & KØKKENET med DATID
    // ========================================================
    const hjemVerber = [
        { word: 'at spise', nutid: 'spiser', datid: 'spiste', x: 48, y: 56, sentence: 'Pigen sidder ved bordet og spiser morgenmad.' },
        { word: 'at drikke', nutid: 'drikker', datid: 'drak', x: 55, y: 62, sentence: 'Hun drikker mælk af koppen.' },
        { word: 'at åbne', nutid: 'åbner', datid: 'åbnede', x: 30, y: 42, sentence: 'Manden åbner køleskabet for at tage mælk.' },
        { word: 'at lukke', nutid: 'lukker', datid: 'lukkede', x: 34, y: 35, sentence: 'Husk at lukke køleskabsdøren.' },
        { word: 'at gøre', nutid: 'gør', datid: 'gjorde', x: 18, y: 60, sentence: 'Kvinden gør morgenmaden klar.' },
        { word: 'at sidde', nutid: 'sidder', datid: 'sad', x: 84, y: 60, sentence: 'Bedstemor sidder i den bløde lænestol.' },
        { word: 'at stå', nutid: 'står', datid: 'stod', x: 20, y: 68, sentence: 'Kvinden står ved køkkenbordet og skærer brød.' },
        { word: 'at ligge', nutid: 'ligger', datid: 'lå', x: 88, y: 82, sentence: 'Katten ligger og sover på det varme gulvtæppe.' },
        { word: 'at lægge', nutid: 'lægger', datid: 'lagde', x: 14, y: 75, sentence: 'Hun lægger brødet i brødristeren.' },
        { word: 'at sætte', nutid: 'sætter', datid: 'satte', x: 74, y: 46, sentence: 'Manden sætter den fine blomstervase på reolen.' },
        { word: 'at holde', nutid: 'holder', datid: 'holdt', x: 82, y: 55, sentence: 'Hun holder den spændende bog i hænderne.' },
        { word: 'at tage', nutid: 'tager', datid: 'tog', x: 36, y: 44, sentence: 'Manden tager en karton mælk ud.' },
        { word: 'at give', nutid: 'giver', datid: 'gav', x: 45, y: 58, sentence: 'Faren giver sin datter en skål mysli.' },
        { word: 'at have', nutid: 'har', datid: 'havde', x: 10, y: 50, sentence: 'De har mange krydderier på hylden.' },
        { word: 'at være', nutid: 'er', datid: 'var', x: 62, y: 32, sentence: 'Pigen er vågen og strækker armene i soveværelset.' },
        { word: 'at lade', nutid: 'lader', datid: 'lod', x: 65, y: 25, sentence: 'Han lader døren til soveværelset stå åben.' },
        { word: 'at ringe', nutid: 'ringer', datid: 'ringede', x: 78, y: 28, sentence: 'Telefonen ringer inde fra værelset.' },
        { word: 'at dele', nutid: 'deler', datid: 'delte', x: 50, y: 65, sentence: 'Børnene deler det friske brød.' },
        { word: 'at falde', nutid: 'falder', datid: 'faldt', x: 92, y: 85, sentence: 'Katten falder i søvn i solskinnet.' },
        { word: 'at flytte', nutid: 'flytter', datid: 'flyttede', x: 70, y: 50, sentence: 'Han flytter vasen over på den lave hylde.' }
    ];

    // ========================================================
    // --- 1. TAB: VRIMLEBILLEDE MED HOTSPOTS (MÅLORD + DATID)
    // ========================================================
    const vrimmelPanel = document.createElement('div');
    vrimmelPanel.className = 'verber-panel active';
    vrimmelPanel.dataset.panel = 'tab_vrimmel';

    const vrimmelCard = document.createElement('div');
    vrimmelCard.className = 'vrimmel-card';

    // Control bar
    const controlBar = document.createElement('div');
    controlBar.className = 'radar-control-bar';

    const pureBtn = document.createElement('button');
    pureBtn.className = 'pure-image-toggle-btn';
    const updatePureBtnLabel = (isPure) => {
        const isEn = getLang() === 'en';
        pureBtn.innerHTML = isPure
            ? `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg><span>${isEn ? "Show markers" : "Vis pegefelter"}</span>`
            : `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg><span>${isEn ? "Hide markers" : "Skjul pegefelter"}</span>`;
    };
    updatePureBtnLabel(false);

    let pureModeActive = false;
    pureBtn.onclick = () => {
        pureModeActive = !pureModeActive;
        stage.classList.toggle('pure-mode', pureModeActive);
        pureBtn.classList.toggle('active', pureModeActive);
        updatePureBtnLabel(pureModeActive);
    };

    controlBar.appendChild(pureBtn);
    vrimmelCard.appendChild(controlBar);

    // Stage
    const stage = document.createElement('div');
    stage.className = 'vrimmel-stage';

    const img = document.createElement('img');
    img.src = 'assets/verber_hjem_vrimmel.jpg';
    img.alt = 'Hjemmet og køkkenet vrimlebillede';
    stage.appendChild(img);

    // Detail card container
    const detailCard = document.createElement('div');
    detailCard.className = 'hotspot-detail-card';
    detailCard.style.display = 'none';

    // Create hotspots (20 velplacerede pegefelter)
    hjemVerber.forEach(item => {
        const dot = document.createElement('div');
        dot.className = 'vrimmel-hotspot';
        dot.style.left = `${item.x}%`;
        dot.style.top = `${item.y}%`;
        dot.textContent = '?';
        dot.title = `${item.word} (${item.nutid} / ${item.datid})`;

        dot.onclick = () => {
            stage.querySelectorAll('.vrimmel-hotspot').forEach(d => d.classList.remove('active'));
            dot.classList.add('active');

            // Show detail card med nutid og datid
            const lang = getLang();
            const wordTrans = verberWordTranslations[item.word]?.[lang] || (lang !== 'da' ? verberWordTranslations[item.word]?.['en'] : null);
            const transMeaning = wordTrans?.meaning;
            const transSentence = wordTrans?.sentence;

            detailCard.style.display = 'flex';
            detailCard.innerHTML = `
                <div>
                    <span class="badge-verbum">${stripAllEmojis(getTranslation('verber_badge_verbum'))}</span>
                    <div class="detail-main-word">
                        ${item.word}
                        ${transMeaning ? `<span style="font-size: 1.1rem; color: #94a3b8; font-weight: 500; margin-left: 0.5rem;">(${transMeaning})</span>` : ''}
                    </div>
                    <div class="detail-forms">${getTranslation('verber_form_nutid')} <strong>${item.nutid}</strong> &nbsp;|&nbsp; ${getTranslation('verber_form_datid')} <strong>${item.datid}</strong></div>
                    <div class="detail-sentence">"${formatNounLinks(item.sentence)}"</div>
                    ${transSentence ? `<div style="font-size: 0.95rem; color: #94a3b8; font-style: italic; margin-top: 0.2rem;">"${transSentence}"</div>` : ''}
                </div>
                <div>
                    <button class="listen-word-btn" id="listen-hjem-verb-btn">${stripAllEmojis(getTranslation('verber_listen_word'))}</button>
                </div>
            `;
            attachNounLinkListeners(detailCard, navigateFn, 'tab_vrimmel');

            detailCard.querySelector('#listen-hjem-verb-btn').onclick = () => {
                speakDanish(item.word);
            };

            // Speak word on click in Tab 1
            speakDanish(item.word);
        };

        stage.appendChild(dot);
    });

    vrimmelCard.appendChild(stage);
    vrimmelPanel.appendChild(vrimmelCard);
    vrimmelPanel.appendChild(detailCard);
    panelsHolder.appendChild(vrimmelPanel);

    // ========================================================
    // --- 2. TAB: VISUEL DETEKTIV (Model 1 - Billedudsnit)
    // ========================================================
    const detektivPanel = document.createElement('div');
    detektivPanel.className = 'verber-panel';
    detektivPanel.dataset.panel = 'tab_detektiv';

    const hjemVisualMissions = [
        {
            title: "Mission 1 af 8",
            cropX: 20,
            cropY: 65,
            question: "Kig på kvinden ved køkkenbordet. Hvad gør hun?",
            options: [
                { text: "Skærer brød og gør morgenmad klar", correct: true },
                { text: "Sover på gulvet", correct: false },
                { text: "Cykler på gaden", correct: false }
            ]
        },
        {
            title: "Mission 2 af 8",
            cropX: 32,
            cropY: 40,
            question: "Kig på manden ved det store blå køleskab. Hvad gør han?",
            options: [
                { text: "Læser en avis", correct: false },
                { text: "Åbner køleskabet og tager mælk ud", correct: true },
                { text: "Kaster en bold", correct: false }
            ]
        },
        {
            title: "Mission 3 af 8",
            cropX: 84,
            cropY: 60,
            question: "Kig på kvinden i den gule lænestol. Hvad gør hun?",
            options: [
                { text: "Sidder afslappet og læser i sin bog", correct: true },
                { text: "Vasker op i hånden", correct: false },
                { text: "Løber stærkt", correct: false }
            ]
        },
        {
            title: "Mission 4 af 8",
            cropX: 62,
            cropY: 30,
            question: "Kig på personen i døråbningen til soveværelset. Hvad gør hun?",
            options: [
                { text: "Køber en togbillet", correct: false },
                { text: "Er lige vågnet og strækker armene", correct: true },
                { text: "Laver mad i en gryde", correct: false }
            ]
        },
        {
            title: "Mission 5 af 8",
            cropX: 48,
            cropY: 56,
            question: "Kig på personen der dækker bordet i spisestuen. Hvad gør personen?",
            options: [
                { text: "Sætter tallerkener og glas på bordet", correct: true },
                { text: "Sover på gulvet", correct: false },
                { text: "Vasker en bil", correct: false }
            ]
        },
        {
            title: "Mission 6 af 8",
            cropX: 55,
            cropY: 62,
            question: "Kig på barnet der rækker skålen videre. Hvad gør barnet?",
            options: [
                { text: "Deler maden med sin familie", correct: true },
                { text: "Kaster maden ud af vinduet", correct: false },
                { text: "Løber en tur i skoven", correct: false }
            ]
        },
        {
            title: "Mission 7 af 8",
            cropX: 20,
            cropY: 68,
            question: "Kig på personen ved køkkenvasken. Hvad gør han?",
            options: [
                { text: "Står op og skyller grøntsager i vasken", correct: true },
                { text: "Flyver med en drage", correct: false },
                { text: "Kører på motorcykel", correct: false }
            ]
        },
        {
            title: "Mission 8 af 8",
            cropX: 88,
            cropY: 82,
            question: "Kig på katten på det bløde tæppe ved sofaen. Hvad gør den?",
            options: [
                { text: "Ligger trygt og slapper af", correct: true },
                { text: "Cykler på to hjul", correct: false },
                { text: "Taler i mobiltelefon", correct: false }
            ]
        }
    ];

    let currHjemVisualIdx = 0;
    const visualMissionCard = document.createElement('div');
    visualMissionCard.className = 'exercise-card';

    function renderHjemVisualMission() {
        visualMissionCard.innerHTML = '';
        const mission = hjemVisualMissions[currHjemVisualIdx];

        const badge = document.createElement('div');
        badge.className = 'mission-badge';
        badge.textContent = `${mission.title} • Visuel detektiv`;
        visualMissionCard.appendChild(badge);

        // Zoom viewfinder frame
        const zoomFrame = document.createElement('div');
        zoomFrame.className = 'detective-zoom-frame';
        zoomFrame.style.backgroundImage = "url('assets/verber_hjem_vrimmel.jpg')";
        zoomFrame.style.backgroundPosition = `${mission.cropX}% ${mission.cropY}%`;
        zoomFrame.innerHTML = `<div class="zoom-crosshair-badge">Fokus på handlingen</div>`;
        visualMissionCard.appendChild(zoomFrame);

        const clueBox = document.createElement('div');
        clueBox.className = 'mission-clue-box';
        clueBox.innerHTML = formatNounLinks(mission.question);
        attachNounLinkListeners(clueBox);
        visualMissionCard.appendChild(clueBox);

        const grid = document.createElement('div');
        grid.className = 'mission-options-grid';

        const feedbackBox = document.createElement('div');
        feedbackBox.style.marginTop = '1.5rem';

        shuffleArray(mission.options).forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'mission-opt-btn';
            btn.textContent = opt.text;

            btn.onclick = () => {
                if (opt.correct) {
                    btn.classList.add('correct');
                    grid.querySelectorAll('.mission-opt-btn').forEach(b => b.style.pointerEvents = 'none');
                    feedbackBox.innerHTML = `
                        <div style="color: #4ade80; font-size: 1.25rem; font-weight: 800; margin-bottom: 0.8rem;">
                            ${stripAllEmojis(getTranslation('verber_correct'))}
                        </div>
                        <button class="mission-next-btn" id="next-visual-hjem-btn">
                            ${currHjemVisualIdx < hjemVisualMissions.length - 1 ? stripAllEmojis(getTranslation('verber_next_mission')) : stripAllEmojis(getTranslation('verber_restart'))}
                        </button>
                    `;
                    feedbackBox.querySelector('#next-visual-hjem-btn').onclick = () => {
                        currHjemVisualIdx = (currHjemVisualIdx + 1) % hjemVisualMissions.length;
                        renderHjemVisualMission();
                    };
                } else {
                    btn.classList.add('wrong');
                    feedbackBox.innerHTML = `
                        <div style="color: #f87171; font-size: 1.1rem; font-weight: 700;">
                            ${stripAllEmojis(getTranslation('verber_wrong'))}
                        </div>
                    `;
                    setTimeout(() => btn.classList.remove('wrong'), 700);
                }
            };
            grid.appendChild(btn);
        });

        visualMissionCard.appendChild(grid);
        visualMissionCard.appendChild(feedbackBox);
    }

    renderHjemVisualMission();
    detektivPanel.appendChild(visualMissionCard);
    panelsHolder.appendChild(detektivPanel);

    // ========================================================
    // --- 3. TAB: FIND HANDLINGER I KONTEKST (Model 2)
    // ========================================================
    const handlingerPanel = document.createElement('div');
    handlingerPanel.className = 'verber-panel';
    handlingerPanel.dataset.panel = 'tab_handlinger';

    const hjemContextTasks = [
        {
            title: "Opgave 1 af 10: Morgenmad i køkkenet",
            prompt: "Find 3 handlinger, man gør ved morgenmaden i køkkenet:",
            targetCount: 3,
            options: [
                { text: "at spise", correct: true },
                { text: "at sove", correct: false },
                { text: "at drikke", correct: true },
                { text: "at køre bil", correct: false },
                { text: "at åbne (køleskab)", correct: true },
                { text: "at cykle", correct: false }
            ]
        },
        {
            title: "Opgave 2 af 10: Afslapning i stuen",
            prompt: "Find 3 handlinger, man gør for at slappe af i stuen:",
            targetCount: 3,
            options: [
                { text: "at løbe maraton", correct: false },
                { text: "at sidde", correct: true },
                { text: "at ligge", correct: true },
                { text: "at bygge vej", correct: false },
                { text: "at holde (en bog)", correct: true },
                { text: "at købe billet", correct: false }
            ]
        },
        {
            title: "Opgave 3 af 10: Orden og ting i hjemmet",
            prompt: "Find 3 handlinger, man gør når man flytter og ordner ting i hjemmet:",
            targetCount: 3,
            options: [
                { text: "at sætte", correct: true },
                { text: "at lægge", correct: true },
                { text: "at svømme", correct: false },
                { text: "at flytte", correct: true },
                { text: "at flyve", correct: false },
                { text: "at danse opera", correct: false }
            ]
        },
        {
            title: "Opgave 4 af 10: Tilberedning af måltider",
            prompt: "Find 3 handlinger, man gør når man laver mad i køkkenet:",
            targetCount: 3,
            options: [
                { text: "at lave mad", correct: true },
                { text: "at åbne en dåse", correct: true },
                { text: "at sove", correct: false },
                { text: "at smage på saucen", correct: true },
                { text: "at cykle", correct: false },
                { text: "at danse", correct: false }
            ]
        },
        {
            title: "Opgave 5 af 10: Kropsstillinger i hjemmet",
            prompt: "Find 3 handlinger, der beskriver hvordan kroppen placeres:",
            targetCount: 3,
            options: [
                { text: "at sidde", correct: true },
                { text: "at flyve", correct: false },
                { text: "at stå", correct: true },
                { text: "at svømme", correct: false },
                { text: "at ligge", correct: true },
                { text: "at male", correct: false }
            ]
        },
        {
            title: "Opgave 6 af 10: Placering og oprydning",
            prompt: "Find 3 handlinger, når man sætter ting på plads i hjemmet:",
            targetCount: 3,
            options: [
                { text: "at sætte en kop", correct: true },
                { text: "at synge højt", correct: false },
                { text: "at lægge en bog", correct: true },
                { text: "at græde", correct: false },
                { text: "at tage tallerkener", correct: true },
                { text: "at løbe maraton", correct: false }
            ]
        },
        {
            title: "Opgave 7 af 10: Døre, skabe og vinduer",
            prompt: "Find 3 handlinger med låger og vinduer i huset:",
            targetCount: 3,
            options: [
                { text: "at åbne", correct: true },
                { text: "at spise", correct: false },
                { text: "at lukke", correct: true },
                { text: "at holde døren", correct: true },
                { text: "at koge vand", correct: false },
                { text: "at bide", correct: false }
            ]
        },
        {
            title: "Opgave 8 af 10: Fællesskab og samtale ved bordet",
            prompt: "Find 3 handlinger, familien gør sammen under aftensmaden:",
            targetCount: 3,
            options: [
                { text: "at dele maden", correct: true },
                { text: "at sove", correct: false },
                { text: "at give saltet videre", correct: true },
                { text: "at have det hyggeligt", correct: true },
                { text: "at køre bil", correct: false },
                { text: "at svømme", correct: false }
            ]
        },
        {
            title: "Opgave 9 af 10: Kontakt til familie og venner",
            prompt: "Find 3 handlinger, man gør for at tale med bedsteforældrene:",
            targetCount: 3,
            options: [
                { text: "at ringe op", correct: true },
                { text: "at stege kød", correct: false },
                { text: "at svare i telefonen", correct: true },
                { text: "at tale sammen", correct: true },
                { text: "at ligge i sengen", correct: false },
                { text: "at bage brød", correct: false }
            ]
        },
        {
            title: "Opgave 10 af 10: Drikkevarer og forfriskninger",
            prompt: "Find 3 handlinger, når man slukker tørsten i køkkenet:",
            targetCount: 3,
            options: [
                { text: "at drikke vand", correct: true },
                { text: "at hælde kaffe op", correct: true },
                { text: "at tage et rent glas", correct: true },
                { text: "at hoppe", correct: false },
                { text: "at sove", correct: false },
                { text: "at tabe ting", correct: false }
            ]
        }
    ];

    let currContextTaskIdx = 0;
    const contextCard = document.createElement('div');
    contextCard.className = 'exercise-card';

    function renderHjemContextTask() {
        contextCard.innerHTML = '';
        const task = hjemContextTasks[currContextTaskIdx];
        let foundCount = 0;

        const badge = document.createElement('div');
        badge.className = 'mission-badge';
        badge.textContent = task.title;
        contextCard.appendChild(badge);

        const clueBox = document.createElement('div');
        clueBox.className = 'mission-clue-box';
        clueBox.innerHTML = formatNounLinks(task.prompt);
        attachNounLinkListeners(clueBox);
        contextCard.appendChild(clueBox);

        const progressPill = document.createElement('div');
        progressPill.className = 'context-progress-pill';
        progressPill.textContent = `Fundet: 0 af ${task.targetCount}`;
        contextCard.appendChild(progressPill);

        const chipsGrid = document.createElement('div');
        chipsGrid.className = 'context-chips-grid';

        const feedbackBox = document.createElement('div');
        feedbackBox.style.marginTop = '1.2rem';

        shuffleArray(task.options).forEach(opt => {
            const chip = document.createElement('button');
            chip.className = 'context-chip-btn';
            chip.textContent = opt.text;

            chip.onclick = () => {
                if (chip.classList.contains('found')) return;

                if (opt.correct) {
                    chip.classList.add('found');
                    foundCount++;
                    progressPill.textContent = `Fundet: ${foundCount} af ${task.targetCount}`;

                    if (foundCount === task.targetCount) {
                        chipsGrid.querySelectorAll('.context-chip-btn').forEach(b => {
                            if (!b.classList.contains('found')) b.style.opacity = '0.4';
                        });
                        feedbackBox.innerHTML = `
                            <div style="color: #4ade80; font-size: 1.25rem; font-weight: 800; margin-bottom: 0.8rem;">
                                ${stripAllEmojis(getTranslation('verber_correct'))} Du fandt alle 3 handlinger!
                            </div>
                            <button class="mission-next-btn" id="next-context-hjem-btn">
                                ${currContextTaskIdx < hjemContextTasks.length - 1 ? stripAllEmojis(getTranslation('verber_next_task')) : stripAllEmojis(getTranslation('verber_restart'))}
                            </button>
                        `;
                        feedbackBox.querySelector('#next-context-hjem-btn').onclick = () => {
                            currContextTaskIdx = (currContextTaskIdx + 1) % hjemContextTasks.length;
                            renderHjemContextTask();
                        };
                    }
                } else {
                    chip.classList.add('wrong-shake');
                    feedbackBox.innerHTML = `
                        <div style="color: #f87171; font-size: 1.05rem; font-weight: 700;">
                            ✗ Ikke i denne situation. Prøv igen!
                        </div>
                    `;
                    setTimeout(() => chip.classList.remove('wrong-shake'), 600);
                }
            };

            chipsGrid.appendChild(chip);
        });

        contextCard.appendChild(chipsGrid);
        contextCard.appendChild(feedbackBox);
    }

    renderHjemContextTask();
    handlingerPanel.appendChild(contextCard);
    panelsHolder.appendChild(handlingerPanel);

    // ========================================================
    // --- 4. TAB: HISTORIE (Byg en historie - INGEN TTS)
    // ========================================================
    const historiePanel = document.createElement('div');
    historiePanel.className = 'verber-panel';
    historiePanel.dataset.panel = 'tab_historie';

    const hjemStories = [
        {
            title: "1. En god morgen",
            steps: [
                {
                    q: "1. Hvad gør pigen da hun vågner?",
                    options: [
                        { text: "Hun strækker armene og står op", correct: true },
                        { text: "Hun svømmer i søen", correct: false },
                        { text: "Hun cykler i skoven", correct: false }
                    ]
                },
                {
                    q: "2. Hvad spiser hun ved spisebordet?",
                    options: [
                        { text: "Hun spiser en skål mysli med mælk", correct: true },
                        { text: "Hun spiser en bog", correct: false },
                        { text: "Hun spiser en kuffert", correct: false }
                    ]
                },
                {
                    q: "3. Hvad drikker hun bagefter?",
                    options: [
                        { text: "Hun drikker et glas juice", correct: true },
                        { text: "Hun taber stolen", correct: false },
                        { text: "Hun råber ad døren", correct: false }
                    ]
                }
            ]
        },
        {
            title: "2. I køkkenet",
            steps: [
                {
                    q: "1. Hvad åbner faren for at finde mælk?",
                    options: [
                        { text: "Han åbner det store køleskab", correct: true },
                        { text: "Han åbner vinduet og hopper ud", correct: false },
                        { text: "Han åbner en skraldespand", correct: false }
                    ]
                },
                {
                    q: "2. Hvad tager han ud af køleskabet?",
                    options: [
                        { text: "Han tager en karton kold mælk", correct: true },
                        { text: "Han tager en cykel ud", correct: false },
                        { text: "Han tager en sko ud", correct: false }
                    ]
                },
                {
                    q: "3. Hvad giver han til sin datter?",
                    options: [
                        { text: "Han giver hende et glas mælk", correct: true },
                        { text: "Han kaster mælken på gulvet", correct: false },
                        { text: "Han gemmer sig i skabet", correct: false }
                    ]
                },
                {
                    q: "4. Hvad gør faren så med mælken?",
                    options: [
                        { text: "Han sætter den på plads", correct: true },
                        { text: "Han hælder den i vaskemaskinen", correct: false },
                        { text: "Han vander blomsterne med den", correct: false }
                    ]
                }
            ]
        },
        {
            title: "3. Læsestund i stuen",
            steps: [
                {
                    q: "1. Hvor sidder bedstemor henne?",
                    options: [
                        { text: "Hun sidder i den bløde lænestol", correct: true },
                        { text: "Hun sidder på taget", correct: false },
                        { text: "Hun svømmer under bordet", correct: false }
                    ]
                },
                {
                    q: "2. Hvad holder hun i sine hænder?",
                    options: [
                        { text: "Hun holder en god bog", correct: true },
                        { text: "Hun holder en hammer", correct: false },
                        { text: "Hun holder en bil", correct: false }
                    ]
                },
                {
                    q: "3. Hvad gør katten ved hendes fødder?",
                    options: [
                        { text: "Katten ligger og sover på tæppet", correct: true },
                        { text: "Katten flyver væk", correct: false },
                        { text: "Katten laver mad", correct: false }
                    ]
                }
            ]
        },
        {
            title: "4. Oprydning og pynt",
            steps: [
                {
                    q: "1. Hvad flytter manden over på hylden?",
                    options: [
                        { text: "Han flytter en smuk blomstervase", correct: true },
                        { text: "Han flytter et helt hus", correct: false },
                        { text: "Han flytter et tog", correct: false }
                    ]
                },
                {
                    q: "2. Hvor sætter han vasen?",
                    options: [
                        { text: "Han sætter den forsigtigt på reolen", correct: true },
                        { text: "Han kaster den ud ad vinduet", correct: false },
                        { text: "Han gemmer den i ovnen", correct: false }
                    ]
                },
                {
                    q: "3. Hvad gør han da han er færdig?",
                    options: [
                        { text: "Han smiler og beundrer stuen", correct: true },
                        { text: "Han løber sin vej", correct: false },
                        { text: "Han sover på bordet", correct: false }
                    ]
                }
            ]
        },
        {
            title: "5. Pandekager en søndag",
            steps: [
                {
                    q: "1. Hvad laver far og datter i køkkenet søndag formiddag?",
                    options: [
                        { text: "De rører en stor skål pandekagedej sammen", correct: true },
                        { text: "De bygger en murstensvæg", correct: false },
                        { text: "De reparerer en cykel på bordet", correct: false }
                    ]
                },
                {
                    q: "2. Hvad åbner datteren for at hente frisk mælk?",
                    options: [
                        { text: "Hun åbner det kolde køleskab", correct: true },
                        { text: "Hun åbner kaminen", correct: false },
                        { text: "Hun åbner en paraply", correct: false }
                    ]
                },
                {
                    q: "3. Hvad gør de, da pandekagerne er bagt gyldne?",
                    options: [
                        { text: "De sætter sig ved spisebordet og spiser med syltetøj", correct: true },
                        { text: "De kaster dem ud i haven", correct: false },
                        { text: "De gemmer dem under sengen", correct: false }
                    ]
                }
            ]
        },
        {
            title: "6. En varm kop aften-te",
            steps: [
                {
                    q: "1. Hvad koger moren i elkanden efter aftensmaden?",
                    options: [
                        { text: "Hun koger vand til en beroligende kop te", correct: true },
                        { text: "Hun koger havvand", correct: false },
                        { text: "Hun koger sten", correct: false }
                    ]
                },
                {
                    q: "2. Hvor sætter hun sig for at slappe af?",
                    options: [
                        { text: "Hun sætter sig i den bløde lænestol i stuen", correct: true },
                        { text: "Hun sætter sig på tagryggen", correct: false },
                        { text: "Hun sætter sig i en vandpyt", correct: false }
                    ]
                },
                {
                    q: "3. Hvad gør hun, mens hun drikker sin te?",
                    options: [
                        { text: "Hun læser et kapitel i en god bog", correct: true },
                        { text: "Hun spiller trommer", correct: false },
                        { text: "Hun støvsuger haven", correct: false }
                    ]
                }
            ]
        },
        {
            title: "7. Oprydning efter festen",
            steps: [
                {
                    q: "1. Hvad gør forældrene, efter fødselsdagsgæsterne er gået hjem?",
                    options: [
                        { text: "De tager tallerkener og fade af bordet", correct: true },
                        { text: "De hopper på spisebordet", correct: false },
                        { text: "De sover under sofaen", correct: false }
                    ]
                },
                {
                    q: "2. Hvor lægger de det rene viskestykke?",
                    options: [
                        { text: "De lægger det pænt ved siden af vasken", correct: true },
                        { text: "De kaster det i ovnen", correct: false },
                        { text: "De smider det ud af vinduet", correct: false }
                    ]
                },
                {
                    q: "3. Hvad lukker de omhyggeligt, inden de går i seng?",
                    options: [
                        { text: "De lukker vinduet og låser hoveddøren", correct: true },
                        { text: "De lukker øjnene og danser", correct: false },
                        { text: "De lukker for radioen med en hammer", correct: false }
                    ]
                }
            ]
        },
        {
            title: "8. Telefonopkaldet til mormor",
            steps: [
                {
                    q: "1. Hvem ringer barnebarnet til om eftermiddagen?",
                    options: [
                        { text: "Han ringer op til sin mormor på landet", correct: true },
                        { text: "Han ringer til politiet for sjov", correct: false },
                        { text: "Han ringer til julemanden", correct: false }
                    ]
                },
                {
                    q: "2. Hvad fortæller han glad om i telefonen?",
                    options: [
                        { text: "Han fortæller om sin gode dag og en ny ven", correct: true },
                        { text: "Han hvisker hemmeligheder til en plante", correct: false },
                        { text: "Han råber ad fjernsynet", correct: false }
                    ]
                },
                {
                    q: "3. Hvad aftaler de to at gøre i næste weekend?",
                    options: [
                        { text: "De aftaler at bage kanelsnegle sammen", correct: true },
                        { text: "De aftaler at flyve til månen", correct: false },
                        { text: "De aftaler at bygge en ubåd", correct: false }
                    ]
                }
            ]
        }
    ];

    let currHjemStoryIdx = 0;
    const storyContainer = document.createElement('div');
    storyContainer.className = 'story-container';

    function renderActiveHjemStory() {
        storyContainer.innerHTML = '';
        const story = hjemStories[currHjemStoryIdx];

        const navBar = document.createElement('div');
        navBar.className = 'story-nav-pills';
        hjemStories.forEach((s, idx) => {
            const btn = document.createElement('button');
            btn.className = `story-nav-btn ${idx === currHjemStoryIdx ? 'active' : ''}`;
            btn.textContent = `Historie ${idx + 1}`;
            btn.onclick = () => {
                currHjemStoryIdx = idx;
                renderActiveHjemStory();
            };
            navBar.appendChild(btn);
        });
        storyContainer.appendChild(navBar);

        const titleEl = document.createElement('h2');
        titleEl.style.fontSize = '1.8rem';
        titleEl.style.marginBottom = '0.4rem';
        titleEl.style.textAlign = 'center';
        titleEl.textContent = story.title;
        storyContainer.appendChild(titleEl);

        const descEl = document.createElement('p');
        descEl.style.color = '#94a3b8';
        descEl.style.textAlign = 'center';
        descEl.style.marginBottom = '1.8rem';
        descEl.textContent = 'Vælg det rigtige verbum for at bygge historien:';
        storyContainer.appendChild(descEl);

        const stepsHolder = document.createElement('div');

        story.steps.forEach((step, sIdx) => {
            const stepCard = document.createElement('div');
            stepCard.className = `story-step-card ${sIdx === 0 ? 'active-step' : ''}`;
            stepCard.id = `hjem-step-${sIdx}`;
            if (sIdx > 0) {
                stepCard.style.opacity = '0.35';
                stepCard.style.pointerEvents = 'none';
            }

            const qEl = document.createElement('h4');
            qEl.style.marginBottom = '0.6rem';
            qEl.innerHTML = formatNounLinks(step.q);
            attachNounLinkListeners(qEl);
            stepCard.appendChild(qEl);

            const optRow = document.createElement('div');
            optRow.className = 'story-options-row';

            const stepFeedback = document.createElement('div');

            shuffleArray(step.options).forEach(opt => {
                const optBtn = document.createElement('button');
                optBtn.className = 'story-opt-btn';
                optBtn.textContent = opt.text;

                optBtn.onclick = () => {
                    if (opt.correct) {
                        optBtn.classList.add('correct');
                        stepFeedback.innerHTML = `<div style="color: #4ade80; font-weight: 700; margin-top: 0.6rem;">${stripAllEmojis(getTranslation('verber_correct'))}</div>`;
                        optRow.querySelectorAll('.story-opt-btn').forEach(b => b.style.pointerEvents = 'none');

                        const nextCard = stepsHolder.querySelector(`#hjem-step-${sIdx + 1}`);
                        if (nextCard) {
                            nextCard.style.opacity = '1';
                            nextCard.style.pointerEvents = 'auto';
                            nextCard.classList.add('active-step');
                        } else {
                            const completeBox = storyContainer.querySelector('#hjem-story-complete');
                            if (completeBox) completeBox.style.display = 'block';
                        }
                    } else {
                        optBtn.classList.add('wrong');
                        stepFeedback.innerHTML = `<div style="color: #f87171; font-weight: 700; margin-top: 0.6rem;">${stripAllEmojis(getTranslation('verber_wrong'))}</div>`;
                        setTimeout(() => optBtn.classList.remove('wrong'), 700);
                    }
                };
                optRow.appendChild(optBtn);
            });

            stepCard.appendChild(optRow);
            stepCard.appendChild(stepFeedback);
            stepsHolder.appendChild(stepCard);
        });

        storyContainer.appendChild(stepsHolder);

        const completeBox = document.createElement('div');
        completeBox.id = 'hjem-story-complete';
        completeBox.className = 'story-explanation-box';
        completeBox.style.display = 'none';
        completeBox.innerHTML = `
            <div style="font-size: 1.25rem; font-weight: 800; margin-bottom: 0.5rem; color: #4ade80;">
                ${stripAllEmojis(getTranslation('verber_story_complete'))}
            </div>
            <button class="mission-next-btn" id="next-hjem-story-btn">
                ${currHjemStoryIdx < hjemStories.length - 1 ? stripAllEmojis(getTranslation('verber_next_story')) : stripAllEmojis(getTranslation('verber_restart'))}
            </button>
        `;
        storyContainer.appendChild(completeBox);

        completeBox.querySelector('#next-hjem-story-btn').onclick = () => {
            currHjemStoryIdx = (currHjemStoryIdx + 1) % hjemStories.length;
            renderActiveHjemStory();
        };
    }

    renderActiveHjemStory();
    historiePanel.appendChild(storyContainer);
    panelsHolder.appendChild(historiePanel);

    // ========================================================
    // --- 5. TAB: SYNONYMER & ANTONYMER (INGEN TTS)
    // ========================================================
    const synonymPanel = document.createElement('div');
    synonymPanel.className = 'verber-panel';
    synonymPanel.dataset.panel = 'tab_synonym_antonym';

    const hjemSynonymTasks = [
        {
            type: 'antonym',
            word: 'at åbne',
            prompt: 'Hvilket verbum er et antonym (det modsatte af):',
            options: [
                { text: 'at lukke', correct: true },
                { text: 'at se', correct: false },
                { text: 'at drikke', correct: false }
            ]
        },
        {
            type: 'antonym',
            word: 'at sidde',
            prompt: 'Hvilket verbum er et antonym (det modsatte af):',
            options: [
                { text: 'at stå', correct: true },
                { text: 'at sove', correct: false },
                { text: 'at spise', correct: false }
            ]
        },
        {
            type: 'antonym',
            word: 'at give',
            prompt: 'Hvilket verbum er et antonym (det modsatte af):',
            options: [
                { text: 'at tage', correct: true },
                { text: 'at smile', correct: false },
                { text: 'at bage', correct: false }
            ]
        },
        {
            type: 'synonym',
            word: 'at sætte',
            prompt: 'Hvilket verbum er et synonym (betyder næsten det samme som):',
            options: [
                { text: 'at placere', correct: true },
                { text: 'at tabe', correct: false },
                { text: 'at råbe', correct: false }
            ]
        },
        {
            type: 'synonym',
            word: 'at lave mad',
            prompt: 'Hvilket verbum er et synonym (betyder næsten det samme som):',
            options: [
                { text: 'at tilberede', correct: true },
                { text: 'at vaske tøj', correct: false },
                { text: 'at sove', correct: false }
            ]
        },
        {
            type: 'synonym',
            word: 'at lave mad',
            prompt: 'Hvilket verbum er et synonym (betyder næsten det samme som):',
            options: [
                { text: 'at tilberede mad', correct: true },
                { text: 'at sove', correct: false },
                { text: 'at cykle', correct: false }
            ]
        },
        {
            type: 'antonym',
            word: 'at åbne',
            prompt: 'Hvilket verbum er et antonym (det modsatte af):',
            options: [
                { text: 'at lukke', correct: true },
                { text: 'at kigge', correct: false },
                { text: 'at hente', correct: false }
            ]
        },
        {
            type: 'antonym',
            word: 'at give',
            prompt: 'Hvilket verbum er et antonym (det modsatte af):',
            options: [
                { text: 'at modtage / tage', correct: true },
                { text: 'at smile', correct: false },
                { text: 'at gå', correct: false }
            ]
        },
        {
            type: 'synonym',
            word: 'at sidde',
            prompt: 'Hvilket verbum er et synonym (betyder næsten det samme som):',
            options: [
                { text: 'at tage plads på', correct: true },
                { text: 'at løbe', correct: false },
                { text: 'at koge', correct: false }
            ]
        },
        {
            type: 'antonym',
            word: 'at stå',
            prompt: 'Hvilket verbum er et antonym (det modsatte af):',
            options: [
                { text: 'at ligge / sidde', correct: true },
                { text: 'at råbe', correct: false },
                { text: 'at spise', correct: false }
            ]
        },
        {
            type: 'synonym',
            word: 'at ringe',
            prompt: 'Hvilket verbum er et synonym (betyder næsten det samme som):',
            options: [
                { text: 'at telefonere', correct: true },
                { text: 'at male', correct: false },
                { text: 'at sove', correct: false }
            ]
        },
        {
            type: 'antonym',
            word: 'at sætte',
            prompt: 'Hvilket verbum er et antonym (det modsatte af):',
            options: [
                { text: 'at fjerne / tage væk', correct: true },
                { text: 'at stille', correct: false },
                { text: 'at kigge', correct: false }
            ]
        }
    ];

    let currHjemSynonymIdx = 0;
    const synonymCard = document.createElement('div');
    synonymCard.className = 'synonym-card';

    function renderHjemSynonymTask() {
        synonymCard.innerHTML = '';
        const task = hjemSynonymTasks[currHjemSynonymIdx];
        const lang = getLang();
        const promptTrans = lang !== 'da' ? getVerberSynonymPromptTranslation(task.prompt, lang) : '';

        const isSynonym = task.type === 'synonym';
        const typeBadge = document.createElement('div');
        typeBadge.className = `synonym-type-badge ${isSynonym ? 'badge-type-synonym' : 'badge-type-antonym'}`;
        typeBadge.textContent = isSynonym ? 'Find synonym (samme betydning)' : 'Find antonym (modsætning)';
        synonymCard.appendChild(typeBadge);

        const promptText = document.createElement('div');
        promptText.style.color = '#cbd5e1';
        promptText.style.fontSize = '1.1rem';
        promptText.style.marginBottom = '0.5rem';
        promptText.innerHTML = `
            <div>${task.prompt}</div>
            ${promptTrans ? `<div style="font-size: 0.95rem; color: #fca5a5; font-style: italic; margin-top: 0.25rem;">(${promptTrans})</div>` : ''}
        `;
        synonymCard.appendChild(promptText);

        const wordEl = document.createElement('div');
        wordEl.className = 'synonym-target-word';
        wordEl.innerHTML = `<span>${task.word}</span>`;
        synonymCard.appendChild(wordEl);

        const grid = document.createElement('div');
        grid.className = 'mission-options-grid';

        const feedbackBox = document.createElement('div');
        feedbackBox.style.marginTop = '1.5rem';

        shuffleArray(task.options).forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'mission-opt-btn';
            btn.textContent = opt.text;

            btn.onclick = () => {
                if (opt.correct) {
                    btn.classList.add('correct');
                    grid.querySelectorAll('.mission-opt-btn').forEach(b => b.style.pointerEvents = 'none');
                    feedbackBox.innerHTML = `
                        <div style="color: #4ade80; font-size: 1.25rem; font-weight: 800; margin-bottom: 0.8rem;">
                            ${stripAllEmojis(getTranslation('verber_correct'))}
                        </div>
                        <button class="mission-next-btn" id="next-hjem-synonym-btn">
                            ${currHjemSynonymIdx < hjemSynonymTasks.length - 1 ? stripAllEmojis(getTranslation('verber_next_task')) : stripAllEmojis(getTranslation('verber_restart'))}
                        </button>
                    `;
                    feedbackBox.querySelector('#next-hjem-synonym-btn').onclick = () => {
                        currHjemSynonymIdx = (currHjemSynonymIdx + 1) % hjemSynonymTasks.length;
                        renderHjemSynonymTask();
                    };
                } else {
                    btn.classList.add('wrong');
                    feedbackBox.innerHTML = `
                        <div style="color: #f87171; font-size: 1.1rem; font-weight: 700;">
                            ${stripAllEmojis(getTranslation('verber_wrong'))}
                        </div>
                    `;
                    setTimeout(() => btn.classList.remove('wrong'), 700);
                }
            };
            grid.appendChild(btn);
        });

        synonymCard.appendChild(grid);
        synonymCard.appendChild(feedbackBox);
    }

    renderHjemSynonymTask();
    synonymPanel.appendChild(synonymCard);
    panelsHolder.appendChild(synonymPanel);

    // ========================================================
    // --- 6. TAB: SÆTNINGSBYGGER (UDFORSK & OPGAVER)
    // ========================================================
    const saetningPanel = document.createElement('div');
    saetningPanel.className = 'verber-panel';
    saetningPanel.dataset.panel = 'tab_saetning';

    const sentenceCard = document.createElement('div');
    sentenceCard.className = 'sentence-builder-card';

    // Sub-navigation: 1. Udforsk & Byg selv vs 2. Opgave & Puslespil
    const sbSubNav = document.createElement('div');
    sbSubNav.className = 'sb-sub-nav';

    const subTab1Btn = document.createElement('button');
    subTab1Btn.className = 'sb-sub-btn active';
    subTab1Btn.innerHTML = `1. Udforsk og byg selv`;

    const subTab2Btn = document.createElement('button');
    subTab2Btn.className = 'sb-sub-btn';
    subTab2Btn.innerHTML = `2. Opgave og puslespil`;

    sbSubNav.appendChild(subTab1Btn);
    sbSubNav.appendChild(subTab2Btn);
    sentenceCard.appendChild(sbSubNav);

    // Containers for the two sub-tabs
    const freeBuilderContainer = document.createElement('div');
    freeBuilderContainer.className = 'sb-free-container';

    const challengeContainer = document.createElement('div');
    challengeContainer.className = 'sb-challenge-container';
    challengeContainer.style.display = 'none';

    sentenceCard.appendChild(freeBuilderContainer);
    sentenceCard.appendChild(challengeContainer);

    subTab1Btn.onclick = () => {
        subTab1Btn.classList.add('active');
        subTab2Btn.classList.remove('active');
        freeBuilderContainer.style.display = 'block';
        challengeContainer.style.display = 'none';
    };

    subTab2Btn.onclick = () => {
        subTab2Btn.classList.add('active');
        subTab1Btn.classList.remove('active');
        freeBuilderContainer.style.display = 'none';
        challengeContainer.style.display = 'block';
    };

    // ========================================================
    // --- SUB-TAB 1: DEN FRIE SÆTNINGSBYGGER (UDFORSK)
    // ========================================================
    function setupFreeBuilder() {
        const lang = getLang();
        const instructionTrans = getVerberInstruction(lang);
        const h0 = getGrammarSlotHint(0, lang);
        const h1 = getGrammarSlotHint(1, lang);
        const h2 = getGrammarSlotHint(2, lang);
        const h3 = getGrammarSlotHint(3, lang);

        freeBuilderContainer.innerHTML = `
            <div style="text-align: center; margin-bottom: 1.5rem;">
                <h3 style="font-size: 1.7rem; color: white; margin-bottom: 0.4rem;">Byg dine egne sætninger i hjemmet og køkkenet</h3>
                <p style="color: #94a3b8; font-size: 1.05rem; max-width: 650px; margin: 0 auto;">
                    Vælg et element fra hver række herunder. Prøv forskellige kombinationer og lyt til hvordan sætningen lyder på dansk!
                </p>
                ${lang !== 'da' && instructionTrans ? `
                <p style="color: #e2e8f0; font-size: 0.95rem; opacity: 0.88; max-width: 650px; margin: 0.35rem auto 0; font-style: italic;">
                    ${instructionTrans}
                </p>` : ''}
            </div>

            <!-- Grammatisk farveforklaring -->
            <div class="grammar-legend-bar">
                <div class="grammar-legend-item"><span class="legend-chip chip-substantiv"></span> ${h0.danish} <span class="legend-trans">(${h0.translation})</span></div>
                <div class="grammar-legend-item"><span class="legend-chip chip-verbum"></span> ${h1.danish} <span class="legend-trans">(${h1.translation})</span></div>
                <div class="grammar-legend-item"><span class="legend-chip chip-substantiv"></span> ${h2.danish} <span class="legend-trans">(${h2.translation})</span></div>
                <div class="grammar-legend-item"><span class="legend-chip chip-sted"></span> ${h3.danish} <span class="legend-trans">(${h3.translation})</span></div>
            </div>

            <div id="free-builder-rows-hjem-verb"></div>

            <!-- Live Output Sentence -->
            <div class="sb-live-box">
                <div class="sb-live-label">Din samlede sætning</div>
                <div class="sb-live-sentence" id="free-live-sentence-hjem-verb"></div>
                <button class="sb-listen-btn" id="free-listen-btn-hjem-verb">Hør udtale</button>
            </div>
        `;

        const freeCategories = [
            {
                id: 'subjekt',
                rawQuestion: 'Hvem taler vi om?',
                title: `${h0.danish} <span class="sb-cat-trans">(${h0.translation})</span> – Hvem taler vi om?`,
                role: `Subjekt (${h0.translation})`,
                catClass: 'sb-cat-subjekt',
                badgeClass: 'badge-cat-subjekt',
                options: ['Faren', 'Moren', 'Pigen', 'Drengen', 'Bedstemor', 'Katten', 'Gæsten', 'Familien']
            },
            {
                id: 'verbum',
                rawQuestion: 'Hvad laver personen / dyret?',
                title: `${h1.danish} <span class="sb-cat-trans">(${h1.translation})</span> – Hvad laver personen / dyret?`,
                role: `Verbum (${h1.translation})`,
                catClass: 'sb-cat-verbum',
                badgeClass: 'badge-cat-verbum',
                options: ['spiser', 'drikker', 'laver', 'åbner', 'sidder i', 'tager', 'deler', 'koger']
            },
            {
                id: 'objekt',
                rawQuestion: 'Hvilken genstand eller ting?',
                title: `${h2.danish} <span class="sb-cat-trans">(${h2.translation})</span> – Hvilken genstand eller ting?`,
                role: `Objekt (${h2.translation})`,
                catClass: 'sb-cat-objekt',
                badgeClass: 'badge-cat-objekt',
                options: ['en kop kaffe', 'morgenmad', 'mad', 'køleskabet', 'en kold mælk', 'en kage', 'vand', 'en lænestol']
            },
            {
                id: 'sted',
                rawQuestion: 'Hvor i hjemmet sker det?',
                title: `${h3.danish} <span class="sb-cat-trans">(${h3.translation})</span> – Hvor i hjemmet sker det?`,
                role: `Sted (${h3.translation})`,
                catClass: 'sb-cat-sted',
                badgeClass: 'badge-cat-sted',
                options: ['i køkkenet', 'ved bordet', 'i stuen', 'ved ovnen', 'på stolen', 'i hjemmet', 'ved vasken', 'i sofaen']
            }
        ];

        let selected = ['Faren', 'drikker', 'en kop kaffe', 'ved bordet'];

        const rowsContainer = freeBuilderContainer.querySelector('#free-builder-rows-hjem-verb');
        const liveSentenceEl = freeBuilderContainer.querySelector('#free-live-sentence-hjem-verb');
        const listenBtn = freeBuilderContainer.querySelector('#free-listen-btn-hjem-verb');

        function updateSentence() {
            liveSentenceEl.innerHTML = `
                <span class="grammar-word word-substantiv">${selected[0]}</span>
                <span class="grammar-word word-verbum">${selected[1]}</span>
                <span class="grammar-word word-substantiv">${selected[2]}</span>
                <span class="grammar-word word-sted">${selected[3]}</span>.
            `;
        }

        listenBtn.onclick = () => {
            speakDanish(`${selected[0]} ${selected[1]} ${selected[2]} ${selected[3]}`);
        };

        freeCategories.forEach((cat, catIdx) => {
            const row = document.createElement('div');
            row.className = `sb-category-row ${cat.catClass}`;
            const catTrans = lang !== 'da' ? getVerberCategoryQuestion(cat.rawQuestion, lang) : '';

            row.innerHTML = `
                <div class="sb-category-header">
                    <div class="sb-category-title" style="display: flex; align-items: center; gap: 0.4rem; flex-wrap: wrap;">
                        <span>${cat.title}</span>
                        ${catTrans ? `<span class="sb-cat-trans" style="font-size: 0.88rem; opacity: 0.85; font-weight: normal; color: #fca5a5;">(${catTrans})</span>` : ''}
                    </div>
                    <span class="sb-category-badge ${cat.badgeClass}">${cat.role}</span>
                </div>
                <div class="sb-chips-grid"></div>
            `;

            const grid = row.querySelector('.sb-chips-grid');

            cat.options.forEach(opt => {
                const btn = document.createElement('button');
                btn.className = `sb-chip-btn ${selected[catIdx] === opt ? 'selected' : ''}`;
                btn.textContent = opt;

                btn.onclick = () => {
                    selected[catIdx] = opt;
                    grid.querySelectorAll('.sb-chip-btn').forEach(b => b.classList.remove('selected'));
                    btn.classList.add('selected');
                    updateSentence();
                    speakDanish(opt);
                };

                grid.appendChild(btn);
            });

            rowsContainer.appendChild(row);
        });

        updateSentence();
    }

    // ========================================================
    // --- SUB-TAB 2: OPGAVE & PUSLESPIL (UDFORDRINGEN)
    // ========================================================
    const hjemChallengeTasks = [
        {
            context: "Faren står tidligt op og tænder for kaffemaskinen i køkkenet.",
            subjekt: "Faren",
            objekt: "en kop varm kaffe",
            sted: "ved bordet",
            questionPrompt: "Hvad gør faren med en kop varm kaffe ved bordet?",
            correctVerb: "drikker",
            distractors: ["sover", "cykler", "kaster"],
            pedagogyNote: "Man drikker kaffe, te og vand, når man er tørstig."
        },
        {
            context: "Morgenmaden er serveret, og pigen har fået sin skål havregryn.",
            subjekt: "Pigen",
            objekt: "sin morgenmad",
            sted: "i køkkenet",
            questionPrompt: "Hvad gør pigen med sin morgenmad i køkkenet?",
            correctVerb: "spiser",
            distractors: ["kører", "åbner", "flytter"],
            pedagogyNote: "Man spiser mad for at få energi til dagen."
        },
        {
            context: "Drengen er sulten efter skole og skal finde mælken frem.",
            subjekt: "Drengen",
            objekt: "det kolde køleskab",
            sted: "i køkkenet",
            questionPrompt: "Hvad gør drengen med det kolde køleskab i køkkenet?",
            correctVerb: "åbner",
            distractors: ["drikker", "sidder", "læser"],
            pedagogyNote: "Man åbner køleskabet for at tage mad og drikke ud."
        },
        {
            context: "Bedstemor har taget en god bog frem for at slappe af i stuen.",
            subjekt: "Bedstemor",
            objekt: "den bløde lænestol",
            sted: "i stuen",
            questionPrompt: "Hvad gør bedstemor i den bløde lænestol i stuen?",
            correctVerb: "sidder i",
            distractors: ["koger", "steger", "løber"],
            pedagogyNote: "Man sidder i en lænestol, når man vil hvile sig."
        },
        {
            context: "Manden står ved det åbne køleskab og mangler mælk til kaffen.",
            subjekt: "Manden",
            objekt: "en kold mælk",
            sted: "fra køleskabet",
            questionPrompt: "Hvad gør manden med en kold mælk fra køleskabet?",
            correctVerb: "tager",
            distractors: ["sover", "kører", "falder"],
            pedagogyNote: "Man tager en genstand med hånden."
        },
        {
            context: "Moren har fået smukke blomster og vil pynte stuen op.",
            subjekt: "Moren",
            objekt: "en flot vase",
            sted: "på reolen",
            questionPrompt: "Hvad gør moren med en flot vase på reolen?",
            correctVerb: "sætter",
            distractors: ["drikker", "spiser", "åbner"],
            pedagogyNote: "Man sætter en vase eller kop ned på en flade."
        },
        {
            context: "Kagen er nybagt og dufter dejligt, og alle vil have et stykke.",
            subjekt: "Familien",
            objekt: "den varme kage",
            sted: "ved spisebordet",
            questionPrompt: "Hvad gør familien med den varme kage ved spisebordet?",
            correctVerb: "deler",
            distractors: ["lukker", "ringer", "står"],
            pedagogyNote: "Når man deler, får alle et stykke af kagen."
        },
        {
            context: "Efter en god skål mad hviler den lille kat sig på det varme tæppe.",
            subjekt: "Katten",
            objekt: "på gulvtæppet",
            sted: "i stuen",
            questionPrompt: "Hvad gør katten på gulvtæppet i stuen?",
            correctVerb: "ligger",
            distractors: ["koger", "drikker", "åbner"],
            pedagogyNote: "Katte ligger ned og sover, når de er mætte og trygge."
        }
    ];

    let currentHjemChallengeIdx = 0;
    const completedHjemChallenges = new Set();

    function setupHjemChallenge() {
        challengeContainer.innerHTML = '';
        const task = hjemChallengeTasks[currentHjemChallengeIdx];

        // Header with pills
        const header = document.createElement('div');
        header.className = 'sb-task-header';

        const titleDiv = document.createElement('div');
        titleDiv.innerHTML = `
            <div style="font-size: 0.85rem; color: #f87171; font-weight: 800; text-transform: uppercase;">
                Udfordring ${currentHjemChallengeIdx + 1} af ${hjemChallengeTasks.length}
            </div>
            <h3 style="font-size: 1.5rem; color: white; margin: 0.2rem 0;">Find handlingen og saml puslespillet</h3>
        `;
        header.appendChild(titleDiv);

        const pills = document.createElement('div');
        pills.className = 'sb-task-pills';
        hjemChallengeTasks.forEach((_, idx) => {
            const pill = document.createElement('div');
            pill.className = `sb-task-pill ${idx === currentHjemChallengeIdx ? 'active' : ''} ${completedHjemChallenges.has(idx) ? 'done' : ''}`;
            pill.textContent = idx + 1;
            pill.onclick = () => {
                currentHjemChallengeIdx = idx;
                setupHjemChallenge();
            };
            pills.appendChild(pill);
        });
        header.appendChild(pills);
        challengeContainer.appendChild(header);

        // Step 1: Context & Semantic Match
        const lang = getLang();
        const h0 = getGrammarSlotHint(0, lang);
        const h1 = getGrammarSlotHint(1, lang);
        const h2 = getGrammarSlotHint(2, lang);
        const h3 = getGrammarSlotHint(3, lang);
        const contextTrans = lang !== 'da' ? getVerberContextTranslation(task.context, lang) : '';
        const qTrans = lang !== 'da' ? getVerberQuestionPromptTranslation(task.questionPrompt, lang) : '';

        const contextCard = document.createElement('div');
        contextCard.className = 'sb-context-card';
        contextCard.innerHTML = `
            <div class="sb-context-title" style="display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.25rem; text-align: center;">
                <div><em>${formatNounLinks(task.context)}</em></div>
                ${contextTrans ? `<div class="sb-context-trans" style="font-size: 0.92rem; opacity: 0.9; color: #fca5a5; font-style: italic;">(${contextTrans})</div>` : ''}
            </div>
            <div class="sb-context-elements">
                <div class="sb-context-chip subjekt">
                    <span class="sb-chip-role">${h0.danish} <span class="chip-trans">(${h0.translation})</span></span>
                    <span>${formatNounLinks(task.subjekt)}</span>
                </div>
                <div class="sb-context-chip objekt">
                    <span class="sb-chip-role">${h2.danish} <span class="chip-trans">(${h2.translation})</span></span>
                    <span>${formatNounLinks(task.objekt)}</span>
                </div>
                <div class="sb-context-chip sted">
                    <span class="sb-chip-role">${h3.danish} <span class="chip-trans">(${h3.translation})</span></span>
                    <span>${formatNounLinks(task.sted)}</span>
                </div>
            </div>
        `;
        attachNounLinkListeners(contextCard);
        challengeContainer.appendChild(contextCard);

        // Question box: Spørgsmål 2 (Verbet / Handlingen)
        const qBox = document.createElement('div');
        qBox.className = 'sb-question-box';
        qBox.innerHTML = `
            <div style="font-size: 0.92rem; color: #f87171; font-weight: 800; text-transform: uppercase; margin-bottom: 0.35rem; letter-spacing: 0.5px;">
                Spørgsmål 2: ${h1.danish} <span style="opacity: 0.85; font-weight: 600; text-transform: none;">(${h1.translation})</span> – Handlingen
            </div>
            <div class="sb-question-text">
                ${formatNounLinks(task.questionPrompt)}
                ${qTrans ? `<div style="font-size: 0.92rem; opacity: 0.88; font-weight: normal; margin-top: 0.25rem; color: #fca5a5; font-style: italic;">(${qTrans})</div>` : ''}
            </div>
        `;
        attachNounLinkListeners(qBox);
        challengeContainer.appendChild(qBox);

        // Options Grid (4 verber fra scenen)
        const optionsGrid = document.createElement('div');
        optionsGrid.className = 'sb-options-grid';

        const allOptions = shuffleArray([task.correctVerb, ...task.distractors]);

        const puzzleContainer = document.createElement('div');
        puzzleContainer.className = 'sb-puzzle-section';
        puzzleContainer.style.display = 'none';

        allOptions.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'sb-option-btn';
            btn.textContent = opt;

            btn.onclick = () => {
                if (btn.classList.contains('correct')) return;

                if (opt === task.correctVerb) {
                    btn.classList.add('correct');
                    optionsGrid.querySelectorAll('.sb-option-btn').forEach(b => {
                        if (b !== btn) b.style.opacity = '0.4';
                        b.style.pointerEvents = 'none';
                    });

                    speakDanish(opt);

                    // Show Step 2: Puslespil
                    renderHjemPuzzleStep(puzzleContainer, task);
                    puzzleContainer.style.display = 'block';
                    puzzleContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                } else {
                    btn.classList.add('incorrect');
                    speakDanish("Nej, prøv igen");
                    setTimeout(() => btn.classList.remove('incorrect'), 600);
                }
            };

            optionsGrid.appendChild(btn);
        });

        challengeContainer.appendChild(optionsGrid);
        challengeContainer.appendChild(puzzleContainer);
    }

    // Step 2: Puzzle (Saml sætningen i V2 / SVO-rækkefølge)
    function renderHjemPuzzleStep(container, task) {
        const lang = getLang();

        container.innerHTML = `
            <div class="sb-puzzle-title">Trin 2: Puslespillet – saml hele sætningen!
            </div>
            <div class="sb-puzzle-desc">
                Klik på brikkerne i den rigtige danske ordstilling: <strong>1. Hvem ➔ 2. Handling (V2) ➔ 3. Hvilken ting ➔ 4. Hvor</strong>.
            </div>

            <!-- 4 Slots -->
            <div class="sb-puzzle-slots" id="hjem-puzzle-slots-verb">
                <div class="sb-puzzle-slot slot-0" data-idx="0">
                    ${renderPuzzleSlotInnerHtml(0, lang)}
                </div>
                <div class="sb-puzzle-slot slot-1" data-idx="1">
                    ${renderPuzzleSlotInnerHtml(1, lang, '[Verbum - V2]')}
                </div>
                <div class="sb-puzzle-slot slot-2" data-idx="2">
                    ${renderPuzzleSlotInnerHtml(2, lang)}
                </div>
                <div class="sb-puzzle-slot slot-3" data-idx="3">
                    ${renderPuzzleSlotInnerHtml(3, lang)}
                </div>
            </div>

            <!-- Bank of chips -->
            <div class="sb-puzzle-bank" id="hjem-puzzle-bank-verb"></div>

            <!-- Feedback -->
            <div class="sb-feedback-box" id="hjem-puzzle-feedback-verb"></div>
        `;

        const correctOrder = [task.subjekt, task.correctVerb, task.objekt, task.sted];
        const scrambledWords = shuffleArray(correctOrder);

        let placedSlots = [null, null, null, null];

        const slotsEl = container.querySelector('#hjem-puzzle-slots-verb');
        const bankEl = container.querySelector('#hjem-puzzle-bank-verb');
        const feedbackEl = container.querySelector('#hjem-puzzle-feedback-verb');

        function updateSlotsAndBank() {
            // Update slots
            slotsEl.querySelectorAll('.sb-puzzle-slot').forEach((slot, idx) => {
                const word = placedSlots[idx];
                const hint = getGrammarSlotHint(idx, lang, idx === 1 ? '[Verbum - V2]' : null);

                if (word) {
                    slot.className = `sb-puzzle-slot filled slot-${idx}`;
                    slot.innerHTML = renderPuzzleSlotFilledHtml(word, hint.role);
                    slot.onclick = () => {
                        placedSlots[idx] = null;
                        updateSlotsAndBank();
                    };
                } else {
                    slot.className = `sb-puzzle-slot slot-${idx}`;
                    slot.innerHTML = renderPuzzleSlotInnerHtml(idx, lang, idx === 1 ? '[Verbum - V2]' : null);
                    slot.onclick = null;
                }
            });

            // Update bank
            bankEl.innerHTML = '';
            const usedCounts = {};
            placedSlots.filter(Boolean).forEach(w => usedCounts[w] = (usedCounts[w] || 0) + 1);

            scrambledWords.forEach(word => {
                const btn = document.createElement('button');
                btn.className = 'sb-puzzle-chip';
                btn.textContent = word;

                const isPlaced = (usedCounts[word] || 0) > 0;
                if (isPlaced) {
                    btn.classList.add('placed');
                    usedCounts[word]--;
                } else {
                    btn.onclick = () => {
                        const firstEmpty = placedSlots.indexOf(null);
                        if (firstEmpty !== -1) {
                            placedSlots[firstEmpty] = word;
                            speakDanish(word);
                            updateSlotsAndBank();
                        }
                    };
                }

                bankEl.appendChild(btn);
            });

            // Check if all 4 are filled
            if (!placedSlots.includes(null)) {
                checkPuzzle();
            } else {
                feedbackEl.innerHTML = '';
            }
        }

        function checkPuzzle() {
            const isCorrect = placedSlots.every((w, i) => w === correctOrder[i]);
            const fullSentence = `${placedSlots[0]} ${placedSlots[1]} ${placedSlots[2]} ${placedSlots[3]}.`;

            if (isCorrect) {
                completedHjemChallenges.add(currentHjemChallengeIdx);
                speakDanish(fullSentence);

                feedbackEl.innerHTML = `
                    <div class="sb-feedback-msg success">
                        ${stripAllEmojis(getTranslation('verber_sb_success'))} "<strong>${fullSentence}</strong>" ✓
                    </div>
                    <div style="color: #94a3b8; font-size: 0.95rem; margin-bottom: 0.8rem;">
                        ${task.pedagogyNote}
                    </div>
                    <div class="sb-action-row">
                        <button class="sb-listen-btn" id="hjem-listen-full-verb">Hør sætningen igen</button>
                        <button class="sb-action-btn" id="hjem-next-btn-verb">
                            ${currentHjemChallengeIdx < hjemChallengeTasks.length - 1 ? stripAllEmojis(getTranslation('verber_next_task')) : stripAllEmojis(getTranslation('verber_restart'))}
                        </button>
                    </div>
                `;

                feedbackEl.querySelector('#hjem-listen-full-verb').onclick = () => speakDanish(fullSentence);
                feedbackEl.querySelector('#hjem-next-btn-verb').onclick = () => {
                    currentHjemChallengeIdx = (currentHjemChallengeIdx + 1) % hjemChallengeTasks.length;
                    setupHjemChallenge();
                };
            } else {
                feedbackEl.innerHTML = `
                    <div class="sb-feedback-msg error">
                        ${getTranslation('verber_sb_order_error')}
                    </div>
                    <div style="color: #94a3b8; font-size: 0.95rem; margin-bottom: 0.6rem;">
                        ${getTranslation('verber_sb_order_reminder')}
                    </div>
                    <button class="sb-action-btn" id="hjem-retry-btn-verb" style="background: #475569;">
                        ${getTranslation('verber_sb_reset')}
                    </button>
                `;

                feedbackEl.querySelector('#hjem-retry-btn-verb').onclick = () => {
                    placedSlots = [null, null, null, null];
                    updateSlotsAndBank();
                };
            }
        }

        updateSlotsAndBank();
    }

    // Initialize both sub-tabs
    setupFreeBuilder();
    setupHjemChallenge();
    saetningPanel.appendChild(sentenceCard);
    panelsHolder.appendChild(saetningPanel);

    // ========================================================
    // --- 7. TAB: NUTID & DATID (Tidsmarkør-træning - INGEN TTS)
    // ========================================================
    const tidBoejningPanel = document.createElement('div');
    tidBoejningPanel.className = 'verber-panel';
    tidBoejningPanel.dataset.panel = 'tab_tid_boejning';

    const hjemTidTasks = [
        {
            marker: "I morges",
            hint: "peger på fortiden ➔ Datid",
            sentenceBefore: "I morges",
            sentenceAfter: "manden mælken ud af køleskabet.",
            baseVerb: "at tage",
            options: [
                { text: "tog", form: "Datid", correct: true },
                { text: "tager", form: "Nutid", correct: false }
            ],
            explanation: '"I morges" viser, at handlingen skete tidligere (fortid), så verbet skal stå i datid (tog).'
        },
        {
            marker: "Lige nu",
            hint: "peger på nutiden ➔ Nutid",
            sentenceBefore: "Lige nu",
            sentenceAfter: "pigen ved spisebordet og spiser.",
            baseVerb: "at sidde",
            options: [
                { text: "sidder", form: "Nutid", correct: true },
                { text: "sad", form: "Datid", correct: false }
            ],
            explanation: '"Lige nu" viser, at handlingen sker i dette øjeblik, så verbet skal stå i nutid (sidder).'
        },
        {
            marker: "I går",
            hint: "peger på fortiden ➔ Datid",
            sentenceBefore: "I går",
            sentenceAfter: "kvinden aftensmaden klar klokken seks.",
            baseVerb: "at gøre",
            options: [
                { text: "gjorde", form: "Datid", correct: true },
                { text: "gør", form: "Nutid", correct: false }
            ],
            explanation: '"I går" viser, at handlingen skete i fortiden, så verbet skal stå i datid (gjorde).'
        },
        {
            marker: "Hver morgen",
            hint: "peger på en vane / nutid ➔ Nutid",
            sentenceBefore: "Hver morgen",
            sentenceAfter: "han en kop varm kaffe i køkkenet.",
            baseVerb: "at drikke",
            options: [
                { text: "drikker", form: "Nutid", correct: true },
                { text: "drak", form: "Datid", correct: false }
            ],
            explanation: '"Hver morgen" viser en gentagen vane i nutid, så verbet skal stå i nutid (drikker).'
        },
        {
            marker: "I går aftes",
            hint: "peger på fortiden ➔ Datid",
            sentenceBefore: "I går aftes",
            sentenceAfter: "katten på det bløde gulvtæppe.",
            baseVerb: "at ligge",
            options: [
                { text: "lå", form: "Datid", correct: true },
                { text: "ligger", form: "Nutid", correct: false }
            ],
            explanation: '"I går aftes" viser en afsluttet handling i fortiden, så verbet skal stå i datid (lå).'
        },
        {
            marker: "Nu",
            sentenceBefore: "Nu",
            sentenceAfter: "familien dejlig morgenmad sammen.",
            baseVerb: "at spise",
            options: [
                { text: "spiser", form: "Nutid", correct: true },
                { text: "spiste", form: "Datid", correct: false }
            ],
            explanation: '"Nu" angiver nutid, så verbet skal stå i nutid (spiser).'
        },
        {
            marker: "I aftes",
            sentenceBefore: "I aftes",
            sentenceAfter: "mor en lækker grøntsagssuppe til os alle.",
            baseVerb: "at lave mad",
            options: [
                { text: "lavede", form: "Datid", correct: true },
                { text: "laver", form: "Nutid", correct: false }
            ],
            explanation: '"I aftes" viser fortid, så verbet skal stå i datid (lavede).'
        },
        {
            marker: "Lige nu",
            sentenceBefore: "Lige nu",
            sentenceAfter: "katten og sover i den bløde sofa.",
            baseVerb: "at ligge",
            options: [
                { text: "ligger", form: "Nutid", correct: true },
                { text: "lå", form: "Datid", correct: false }
            ],
            explanation: '"Lige nu" viser nutid, så verbet skal stå i nutid (ligger).'
        },
        {
            marker: "For en time siden",
            sentenceBefore: "For en time siden",
            sentenceAfter: "de døren til haven op for at lufte ud.",
            baseVerb: "at åbne",
            options: [
                { text: "åbnede", form: "Datid", correct: true },
                { text: "åbner", form: "Nutid", correct: false }
            ],
            explanation: '"For en time siden" angiver fortid, så verbet skal stå i datid (åbnede).'
        },
        {
            marker: "Hver morgen",
            sentenceBefore: "Hver morgen",
            sentenceAfter: "hun et stort glas koldt vand før morgenmaden.",
            baseVerb: "at drikke",
            options: [
                { text: "drikker", form: "Nutid", correct: true },
                { text: "drak", form: "Datid", correct: false }
            ],
            explanation: '"Hver morgen" udtrykker en vane i nutid, så verbet skal stå i nutid (drikker).'
        },
        {
            marker: "I morges",
            sentenceBefore: "I morges",
            sentenceAfter: "drengen sin varme jakke på før han gik ud.",
            baseVerb: "at tage",
            options: [
                { text: "tog", form: "Datid", correct: true },
                { text: "tager", form: "Nutid", correct: false }
            ],
            explanation: '"I morges" peger på fortid, så verbet skal stå i datid (tog).'
        },
        {
            marker: "I dette øjeblik",
            sentenceBefore: "I dette øjeblik",
            sentenceAfter: "telefonen ude i entréen.",
            baseVerb: "at ringe",
            options: [
                { text: "ringer", form: "Nutid", correct: true },
                { text: "ringede", form: "Datid", correct: false }
            ],
            explanation: '"I dette øjeblik" angiver nutid, så verbet skal stå i nutid (ringer).'
        }
    ];

    let currTidTaskIdx = 0;
    const tidCard = document.createElement('div');
    tidCard.className = 'exercise-card';

    function renderHjemTidTask() {
        tidCard.innerHTML = '';
        const task = hjemTidTasks[currTidTaskIdx];

        const badge = document.createElement('div');
        badge.className = 'time-marker-badge';
        badge.textContent = `Opgave ${currTidTaskIdx + 1} af ${hjemTidTasks.length} • Tidsmarkør: "${task.marker}"`;
        tidCard.appendChild(badge);

        const heading = document.createElement('h3');
        heading.style.fontSize = '1.35rem';
        heading.style.color = '#f8fafc';
        heading.style.margin = '0.5rem 0 0.8rem';
        heading.textContent = `Vælg den rigtige form af ${task.baseVerb}:`;
        tidCard.appendChild(heading);

        const sentenceBox = document.createElement('div');
        sentenceBox.className = 'time-sentence-box';
        sentenceBox.innerHTML = `<mark>${task.sentenceBefore}</mark> ________ ${task.sentenceAfter} <span style="color: #94a3b8; font-size: 1.05rem;">(${task.baseVerb})</span>`;
        tidCard.appendChild(sentenceBox);

        if (currTidTaskIdx < 5 && task.hint) {
            const hintInfo = document.createElement('div');
            hintInfo.style.color = '#cbd5e1';
            hintInfo.style.fontSize = '0.95rem';
            hintInfo.style.fontWeight = '600';
            hintInfo.style.marginBottom = '1rem';
            hintInfo.textContent = `Hint: "${task.marker}" ${task.hint}`;
            tidCard.appendChild(hintInfo);
        }

        const optionsGrid = document.createElement('div');
        optionsGrid.className = 'time-options-grid';

        const feedbackBox = document.createElement('div');
        feedbackBox.style.marginTop = '1.2rem';

        shuffleArray(task.options).forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'time-opt-btn';
            btn.innerHTML = `
                <span>${opt.text}</span>
                <span class="form-label">${opt.form}</span>
            `;

            btn.onclick = () => {
                if (opt.correct) {
                    btn.classList.add('correct');
                    optionsGrid.querySelectorAll('.time-opt-btn').forEach(b => b.style.pointerEvents = 'none');
                    sentenceBox.innerHTML = `<mark>${task.sentenceBefore}</mark> <strong style="color: #4ade80; text-decoration: underline;">${opt.text}</strong> ${task.sentenceAfter}`;
                    feedbackBox.innerHTML = `
                        <div style="color: #4ade80; font-size: 1.25rem; font-weight: 800; margin-bottom: 0.5rem;">
                            ${stripAllEmojis(getTranslation('verber_correct'))}
                        </div>
                        <div style="color: #94a3b8; font-size: 1rem; margin-bottom: 1rem;">
                            ${task.explanation}
                        </div>
                        <button class="mission-next-btn" id="next-tid-hjem-btn">
                            ${currTidTaskIdx < hjemTidTasks.length - 1 ? stripAllEmojis(getTranslation('verber_next_task')) : stripAllEmojis(getTranslation('verber_restart'))}
                        </button>
                    `;
                    feedbackBox.querySelector('#next-tid-hjem-btn').onclick = () => {
                        currTidTaskIdx = (currTidTaskIdx + 1) % hjemTidTasks.length;
                        renderHjemTidTask();
                    };
                } else {
                    btn.classList.add('wrong');
                    feedbackBox.innerHTML = `
                        <div style="color: #f87171; font-size: 1.1rem; font-weight: 700;">
                            ${stripAllEmojis(getTranslation('verber_wrong'))}
                        </div>
                        <div style="color: #94a3b8; font-size: 0.95rem; margin-top: 0.3rem;">
                            ${getTranslation('verber_tid_marker_hint', { marker: task.marker })}
                        </div>
                    `;
                    setTimeout(() => btn.classList.remove('wrong'), 700);
                }
            };

            optionsGrid.appendChild(btn);
        });

        tidCard.appendChild(optionsGrid);
        tidCard.appendChild(feedbackBox);
    }

    renderHjemTidTask();
    tidBoejningPanel.appendChild(tidCard);
    panelsHolder.appendChild(tidBoejningPanel);

    const initialTab = (extraData && (extraData.subPath || extraData.activeTab || extraData.tab)) || 'tab_vrimmel';
    switchTab(initialTab);

    container.appendChild(viewContainer);
}
