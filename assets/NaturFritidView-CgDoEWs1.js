import{h as r,g as q,n as Se,C as Pe,D as De,E as Ve,F as Ae}from"./translations-bundle-D79NwlJG.js";import{s as ve}from"./shuffle-X2-kEKJo.js";import{g as J,r as ee,a as Re}from"./puzzle_slot_hints-B75U4nRH.js";import{r as b}from"./designSystemIcons-BbycS5p3.js";function Ce(W){return W?W.replace(/^[\s\p{Emoji}\uFE0F]+/u,"").trim():""}function Ye(W,Te,te={}){W.innerHTML="";const $=document.createElement("div");$.className="view-container natur-vrimmel-view";const xe=document.createElement("div");xe.className="top-bar";const re=document.createElement("button");re.className="back-btn",re.innerHTML=`← ${r("back")}`,re.onclick=()=>Te("top100_substantiver"),xe.appendChild(re),$.appendChild(xe);function w(e){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const n=new SpeechSynthesisUtterance(e);n.lang="da-DK",n.rate=.9,window.speechSynthesis.speak(n)}const Ee=document.createElement("style");Ee.textContent=`
        .natur-vrimmel-view {
            --by-bg: #4A040B;
            --by-surface: #073518;
            --by-surface-hover: #0c4f24;
            --by-surface-input: #02220e;
            --by-border: #136832;
            --by-border-light: #1b793c;
            --by-primary: #22c55e;
            --by-text: #FFFFFF;
            --by-text-muted: #a7f3d0;
            --by-text-subtle: #86efac;

            max-width: 1200px;
            margin: 0 auto;
            padding: 1rem 1.5rem 4rem;
            color: #f8fafc;
        }
        .natur-vrimmel-view .ds-icon-emoji {
            display: none !important;
        }
        .natur-vrimmel-view .ds-icon-svg {
            display: inline-flex !important;
            align-items: center;
            justify-content: center;
            vertical-align: -0.15em;
            color: currentColor;
        }
        .natur-vrimmel-view .ds-icon-svg svg {
            display: inline-block;
            vertical-align: middle;
            stroke: currentColor;
        }

        .natur-hero-header {
            text-align: center;
            margin-bottom: 2rem;
        }
        .natur-hero-header h1 {
            font-size: 2.2rem;
            font-weight: 800;
            margin-bottom: 0.5rem;
            color: #FFFFFF !important;
            background: none !important;
            -webkit-background-clip: unset !important;
            -webkit-text-fill-color: #FFFFFF !important;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 0.6rem;
        }
        .natur-hero-header p {
            color: #FFFFFF !important;
            font-size: 1.1rem;
            max-width: 780px;
            margin: 0 auto;
            line-height: 1.5;
            opacity: 0.95;
        }

        /* Tabs Navigation */
        .natur-tabs {
            display: flex;
            justify-content: center;
            flex-wrap: wrap;
            gap: 0.6rem;
            margin-bottom: 2rem;
            background: var(--by-surface, #073518);
            padding: 0.5rem;
            border-radius: 16px;
            border: 1px solid var(--by-border, #136832);
        }
        .natur-tab-btn {
            background: transparent;
            color: var(--by-text-muted, #a7f3d0);
            border: none;
            padding: 0.7rem 1.2rem;
            border-radius: 12px;
            font-weight: 600;
            font-size: 0.95rem;
            cursor: pointer;
            transition: all 0.25s ease;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .natur-tab-btn:hover {
            color: white;
            background: var(--by-surface-hover, #0c4f24);
        }
        .natur-tab-btn.active {
            background: var(--by-primary, #22c55e);
            color: #02220e;
            font-weight: 800;
            box-shadow: 0 4px 14px rgba(34, 197, 94, 0.4);
        }

        /* Panels */
        .natur-panel {
            display: none;
            animation: fadeIn 0.3s ease;
        }
        .natur-panel.active {
            display: block;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(6px); }
            to { opacity: 1; transform: translateY(0); }
        }

        /* Stage Card */
        .vrimmel-card {
            background: var(--by-surface, #073518);
            border: 1px solid var(--by-border, #136832);
            border-radius: 20px;
            padding: 1.5rem;
            margin-bottom: 2rem;
        }
        .radar-control-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 1rem;
            margin-bottom: 1.2rem;
            padding-bottom: 1rem;
            border-bottom: 1px solid var(--by-border, #136832);
        }
        .pure-image-toggle-btn {
            background: var(--by-surface-input, #02220e);
            color: var(--by-text);
            border: 2px solid var(--by-border, #136832);
            padding: 0.6rem 1.3rem;
            border-radius: 25px;
            font-weight: 700;
            font-size: 0.95rem;
            cursor: pointer;
            transition: all 0.25s ease;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .pure-image-toggle-btn:hover {
            border-color: var(--by-primary, #22c55e);
            background: var(--by-surface-hover, #0c4f24);
        }
        .pure-image-toggle-btn.active {
            background: linear-gradient(135deg, #15803d, #22c55e);
            border-color: #86efac;
            box-shadow: 0 0 18px rgba(34, 197, 94, 0.5);
            color: white;
        }
        .vrimmel-stage.pure-mode .vrimmel-hotspot {
            display: none !important;
        }

        /* Stage */
        .vrimmel-stage {
            position: relative;
            width: 100%;
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
            line-height: 0;
            background: var(--by-surface-input, #02220e);
        }
        .vrimmel-img {
            width: 100%;
            height: auto;
            display: block;
            user-select: none;
        }
        .vrimmel-hotspot {
            position: absolute;
            transform: translate(-50%, -50%);
            width: 30px;
            height: 30px;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 800;
            font-size: 0.75rem;
            border: 2px solid white;
            transition: all 0.25s ease;
            z-index: 10;
            background: rgba(7, 53, 24, 0.85);
            color: #f8fafc;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.6);
        }
        .vrimmel-hotspot:hover {
            transform: translate(-50%, -50%) scale(1.3);
            z-index: 20;
            background: var(--by-primary, #22c55e);
            color: #02220e;
        }

        /* Detail card */
        .hotspot-detail-card {
            background: var(--by-surface, #073518);
            border: 1px solid var(--by-border, #136832);
            border-radius: 16px;
            padding: 1.5rem;
            margin-top: 1.5rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 1.5rem;
            flex-wrap: wrap;
            box-shadow: 0 8px 24px rgba(0,0,0,0.3);
        }
        .detail-word-badge {
            display: inline-block;
            padding: 0.35rem 0.8rem;
            border-radius: 8px;
            font-size: 0.85rem;
            font-weight: 700;
            text-transform: uppercase;
            margin-bottom: 0.5rem;
        }
        .badge-substantiv {
            background: rgba(34, 197, 94, 0.2);
            color: #4ade80;
            border: 1px solid #22c55e;
            padding: 0.35rem 0.8rem;
            border-radius: 8px;
            font-size: 0.85rem;
            font-weight: 700;
            text-transform: uppercase;
            display: inline-block;
            margin-bottom: 0.5rem;
            margin-right: 0.4rem;
        }
        .badge-en { background: rgba(56, 189, 248, 0.2); color: #38bdf8; border: 1px solid #0284c7; }
        .badge-et { background: rgba(249, 115, 22, 0.2); color: #fb923c; border: 1px solid #ea580c; }
        .detail-main-word { font-size: 1.6rem; font-weight: 800; color: white; margin-bottom: 0.3rem; }
        .detail-forms { font-size: 0.95rem; color: var(--by-text-muted, #a7f3d0); margin-bottom: 0.5rem; }
        .detail-sentence { font-size: 1.05rem; color: #e2e8f0; font-style: italic; }
        .listen-word-btn {
            background: #2563eb;
            color: white;
            border: none;
            padding: 0.8rem 1.4rem;
            border-radius: 12px;
            font-weight: 700;
            font-size: 1rem;
            cursor: pointer;
            transition: all 0.2s ease;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .listen-word-btn:hover { background: #1d4ed8; transform: scale(1.05); }
        .mic-speak-btn {
            background: var(--by-surface-input, #02220e);
            color: #f8fafc;
            border: 2px solid var(--by-border, #136832);
            padding: 0.8rem 1.4rem;
            border-radius: 12px;
            font-weight: 700;
            font-size: 1rem;
            cursor: pointer;
            transition: all 0.2s ease;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .mic-speak-btn:hover {
            border-color: var(--by-primary, #22c55e);
            background: var(--by-surface-hover, #0c4f24);
        }
        .mic-speak-btn.listening {
            border-color: #ef4444;
            background: rgba(239, 68, 68, 0.2);
            color: #fca5a5;
            animation: micGlow 1.2s infinite ease-in-out;
        }
        @keyframes micGlow {
            0%, 100% { box-shadow: 0 0 5px rgba(239, 68, 68, 0.4); transform: scale(1); }
            50% { box-shadow: 0 0 20px rgba(239, 68, 68, 0.8); transform: scale(1.05); }
        }
        .speech-feedback-box {
            width: 100%;
            margin-top: 0.6rem;
            font-size: 0.95rem;
            font-weight: 600;
            padding: 0.5rem 0.8rem;
            border-radius: 8px;
            display: none;
        }
        .speech-feedback-box.correct {
            display: block;
            background: rgba(34, 197, 94, 0.15);
            color: #4ade80;
            border: 1px solid #22c55e;
        }
        .speech-feedback-box.incorrect {
            display: block;
            background: rgba(249, 115, 22, 0.15);
            color: #fb923c;
            border: 1px solid #ea580c;
        }
        .speech-feedback-box.listening {
            display: block;
            background: rgba(56, 189, 248, 0.15);
            color: #38bdf8;
            border: 1px solid #0284c7;
        }
        @keyframes shakeBin {
            0%, 100% { transform: translateX(0); }
            20%, 60% { transform: translateX(-6px); }
            40%, 80% { transform: translateX(6px); }
        }
        .bin-shake {
            animation: shakeBin 0.4s ease;
            border-color: #ef4444 !important;
        }

        /* Sorting Game */
        .sorting-game-box {
            background: var(--by-surface, #073518);
            border: 1px solid var(--by-border, #136832);
            border-radius: 18px;
            padding: 1.5rem;
            margin-top: 2rem;
        }
        .sorting-header-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 1rem;
            margin-bottom: 1.2rem;
        }
        .sort-progress-badge {
            background: rgba(34, 197, 94, 0.2);
            color: var(--by-text-subtle, #86efac);
            border: 1px solid var(--by-border-light, #1b793c);
            padding: 0.4rem 1rem;
            border-radius: 20px;
            font-weight: 800;
            font-size: 0.9rem;
        }
        .bins-container {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1.2rem;
            margin-bottom: 1.5rem;
        }
        .sort-bin {
            border-radius: 16px;
            padding: 1.2rem;
            min-height: 200px;
            transition: all 0.2s ease;
            cursor: pointer;
        }
        .bin-en { background: rgba(2, 132, 199, 0.12); border: 2px dashed #0284c7; }
        .bin-en:hover { background: rgba(2, 132, 199, 0.22); }
        .bin-et { background: rgba(234, 88, 12, 0.12); border: 2px dashed #ea580c; }
        .bin-et:hover { background: rgba(234, 88, 12, 0.22); }
        .bin-title { font-size: 1.15rem; font-weight: 800; margin-bottom: 0.8rem; text-align: center; }
        .bin-title-en { color: #38bdf8; }
        .bin-title-et { color: #fb923c; }
        .bin-items-list { display: flex; flex-wrap: wrap; gap: 0.5rem; }
        .chip-in-bin {
            background: var(--by-surface-input, #02220e);
            padding: 0.4rem 0.8rem;
            border-radius: 8px;
            font-size: 0.9rem;
            font-weight: 600;
            color: white;
            box-shadow: 0 2px 6px rgba(0,0,0,0.3);
            border: 1px solid var(--by-border, #136832);
        }
        .words-bank-row {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            justify-content: center;
            background: var(--by-surface-input, #02220e);
            padding: 1.2rem;
            border-radius: 14px;
            border: 1px solid var(--by-border, #136832);
        }
        .sort-word-chip {
            background: var(--by-surface, #073518);
            color: white;
            border: 2px solid var(--by-border, #136832);
            padding: 0.5rem 1rem;
            border-radius: 12px;
            font-weight: 700;
            font-size: 0.9rem;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .sort-word-chip:hover { background: var(--by-surface-hover, #0c4f24); transform: translateY(-2px); }
        .sort-word-chip.selected { border-color: var(--by-primary, #22c55e); box-shadow: 0 0 14px rgba(34, 197, 94, 0.6); background: var(--by-surface-hover, #0c4f24); }
        .sort-word-chip.placed { opacity: 0.35; pointer-events: none; background: #02220e; text-decoration: line-through; }
        .reset-sort-btn {
            background: #475569; color: white; border: none; padding: 0.6rem 1.2rem;
            border-radius: 10px; font-weight: 700; cursor: pointer; transition: all 0.2s ease;
        }
        .reset-sort-btn:hover { background: #64748b; }

        /* Detective Cards */
        .mission-card {
            background: var(--by-surface, #073518);
            border: 1px solid var(--by-border, #136832);
            border-radius: 20px;
            padding: 2rem;
            max-width: 800px;
            margin: 0 auto;
        }
        .mission-badge {
            display: inline-block; background: #f59e0b; color: #000; font-weight: 800;
            font-size: 0.85rem; padding: 0.3rem 0.8rem; border-radius: 20px; text-transform: uppercase; margin-bottom: 0.6rem;
        }
        .clues-grid {
            display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 1rem; margin-bottom: 2rem;
        }
        .clue-btn {
            background: var(--by-surface-input, #02220e); border: 2px solid var(--by-border, #136832); color: white; padding: 1.2rem;
            border-radius: 14px; font-size: 1.1rem; font-weight: 700; cursor: pointer; transition: all 0.25s ease;
            text-align: center; display: flex; flex-direction: column; align-items: center; gap: 0.4rem;
        }
        .clue-btn:hover { border-color: var(--by-primary, #22c55e); transform: translateY(-3px); }
        .clue-btn.selected-correct { background: rgba(34, 197, 94, 0.25); border-color: #22c55e; color: #4ade80; }
        .clue-btn.selected-wrong { background: rgba(239, 68, 68, 0.25); border-color: #ef4444; color: #f87171; }
        .mission-next-btn {
            background: var(--by-primary, #22c55e); color: #02220e; font-weight: 800; border: none; padding: 0.8rem 1.6rem;
            border-radius: 12px; font-size: 1rem; cursor: pointer; transition: all 0.2s ease;
        }

        /* Micro-story */
        .story-container {
            max-width: 800px; margin: 0 auto; background: var(--by-surface, #073518);
            border: 1px solid var(--by-border, #136832); border-radius: 20px; padding: 2rem;
        }
        .story-nav-pills {
            display: flex; gap: 0.6rem; justify-content: center; flex-wrap: wrap; margin-bottom: 1.8rem;
        }
        .story-nav-btn {
            background: var(--by-surface-input, #02220e); color: var(--by-text-muted, #a7f3d0); border: 2px solid var(--by-border, #136832); padding: 0.6rem 1.2rem;
            border-radius: 12px; font-weight: 700; font-size: 0.95rem; cursor: pointer; transition: all 0.2s ease;
        }
        .story-nav-btn:hover { border-color: var(--by-primary, #22c55e); color: white; transform: translateY(-2px); }
        .story-nav-btn.active {
            background: var(--by-primary, #22c55e); color: #02220e; border-color: var(--by-border-light, #1b793c); font-weight: 800; box-shadow: 0 4px 12px rgba(34, 197, 94, 0.35);
        }
        .story-step-card {
            background: var(--by-surface-input, #02220e); border-radius: 16px; padding: 1.5rem; margin-bottom: 1.5rem; border-left: 5px solid var(--by-primary, #22c55e);
            transition: all 0.3s ease;
        }
        .story-options-row { display: flex; flex-wrap: wrap; gap: 0.6rem; margin-top: 0.8rem; }
        .story-opt-btn {
            background: var(--by-surface, #073518); color: white; border: 1px solid var(--by-border, #136832); padding: 0.6rem 1.2rem;
            border-radius: 10px; font-weight: 700; cursor: pointer; transition: all 0.2s ease;
        }
        .story-opt-btn:hover { background: var(--by-surface-hover, #0c4f24); }
        .story-opt-btn.correct { background: #22c55e !important; color: #0f172a; }
        .story-opt-btn.wrong { background: #ef4444 !important; color: white; }
        .story-explanation-box {
            background: rgba(34, 197, 94, 0.15); border: 1px solid #22c55e; border-radius: 14px;
            padding: 1.2rem; margin-top: 1.5rem; font-size: 1rem; color: #4ade80; text-align: center;
        }

        /* Overemne & underemne (Model C) */
        .category-card {
            max-width: 800px; margin: 0 auto; background: var(--by-surface, #073518);
            border: 1px solid var(--by-border, #136832); border-radius: 20px; padding: 2rem;
            text-align: center;
        }
        .category-badge {
            display: inline-block; background: #8b5cf6; color: white; font-weight: 800;
            font-size: 0.85rem; padding: 0.35rem 0.9rem; border-radius: 20px; text-transform: uppercase;
            letter-spacing: 0.5px; margin-bottom: 0.8rem;
        }
        .category-subwords-row {
            display: flex; justify-content: center; gap: 0.8rem; flex-wrap: wrap; margin: 1.2rem 0 1.6rem;
        }
        .category-word-chip {
            background: var(--by-surface-input, #02220e); border: 2px solid var(--by-primary, #22c55e); color: #f8fafc;
            padding: 0.6rem 1.2rem; border-radius: 12px; font-weight: 700; font-size: 1.1rem;
        }
        .category-options-grid {
            display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 1rem; margin-top: 1.2rem;
        }
        .category-opt-btn {
            background: var(--by-surface-input, #02220e); border: 2px solid var(--by-border, #136832); color: white; padding: 1.1rem;
            border-radius: 14px; font-size: 1.1rem; font-weight: 700; cursor: pointer; transition: all 0.2s ease;
            text-align: center;
        }
        .category-opt-btn:hover { border-color: var(--by-primary, #22c55e); transform: translateY(-2px); }
        .category-opt-btn.selected-correct {
            background: rgba(34, 197, 94, 0.25) !important; border-color: #22c55e !important; color: #4ade80 !important;
        }
        .category-opt-btn.selected-wrong {
            background: rgba(239, 68, 68, 0.25) !important; border-color: #ef4444 !important; color: #f87171 !important;
        }

        /* =========================================
           TAB 5: SÆTNINGSBYGGER (UDFORSK & OPGAVER)
           ========================================= */
        .sentence-builder-card {
            max-width: 960px;
            margin: 0 auto;
            background: var(--by-surface, #073518);
            border: 1px solid var(--by-border, #136832);
            border-radius: 20px;
            padding: 2rem;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }

        /* Sub-navigation for Tab 5 */
        .sb-sub-nav {
            display: flex;
            justify-content: center;
            gap: 1rem;
            margin-bottom: 2rem;
            border-bottom: 1px solid var(--by-border, #136832);
            padding-bottom: 1rem;
            flex-wrap: wrap;
        }
        .sb-sub-btn {
            background: var(--by-surface-input, #02220e);
            color: var(--by-text-muted, #a7f3d0);
            border: 1px solid var(--by-border, #136832);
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
            border-color: var(--by-primary, #22c55e);
            background: var(--by-surface-hover, #0c4f24);
        }
        .sb-sub-btn.active {
            background: var(--by-primary, #22c55e);
            color: #02220e;
            font-weight: 800;
            border-color: var(--by-border-light, #1b793c);
            box-shadow: 0 4px 15px rgba(34, 197, 94, 0.4);
        }

        /* Grammar Legend */
        .grammar-legend-bar {
            display: flex;
            justify-content: center;
            flex-wrap: wrap;
            gap: 1.2rem;
            margin-bottom: 1.5rem;
            padding: 0.6rem 1rem;
            background: var(--by-surface-input, #02220e);
            border-radius: 12px;
            border: 1px solid var(--by-border, #136832);
            font-size: 0.85rem;
        }
        .grammar-legend-item { display: flex; align-items: center; gap: 0.4rem; }
        .legend-chip { width: 12px; height: 12px; border-radius: 3px; display: inline-block; }
        .chip-substantiv { background: #22c55e; box-shadow: 0 0 6px rgba(34, 197, 94, 0.6); }
        .chip-verbum { background: #ef4444; box-shadow: 0 0 6px rgba(239, 68, 68, 0.6); }
        .chip-adjektiv { background: #f97316; box-shadow: 0 0 6px rgba(249, 115, 22, 0.6); }
        .chip-sted { background: #0284c7; box-shadow: 0 0 6px rgba(2, 132, 199, 0.6); }
        .chip-tid { background: #8b5cf6; box-shadow: 0 0 6px rgba(139, 92, 246, 0.6); }

        /* Free Builder Styles */
        .sb-category-row {
            margin-bottom: 1.3rem;
            background: rgba(15, 23, 42, 0.45);
            border-radius: 14px;
            padding: 1rem 1.2rem;
            border: 1px solid rgba(255, 255, 255, 0.06);
            border-left: 4px solid #64748b;
        }
        .sb-cat-subjekt { border-left-color: #22c55e; }
        .sb-cat-verbum { border-left-color: #ef4444; }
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
        .badge-cat-verbum { background: rgba(239, 68, 68, 0.15); color: #f87171; border: 1px solid rgba(239, 68, 68, 0.3); }
        .badge-cat-objekt { background: rgba(34, 197, 94, 0.15); color: #4ade80; border: 1px solid rgba(34, 197, 94, 0.3); }
        .badge-cat-sted { background: rgba(2, 132, 199, 0.15); color: #60a5fa; border: 1px solid rgba(2, 132, 199, 0.3); }

        .sb-chips-grid {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
        }
        .sb-chip-btn {
            background: #1e293b;
            color: #cbd5e1;
            border: 1px solid #475569;
            padding: 0.55rem 1rem;
            border-radius: 10px;
            font-size: 0.95rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .sb-chip-btn:hover {
            color: white;
            border-color: #94a3b8;
            transform: translateY(-2px);
        }
        .sb-chip-btn.selected {
            font-weight: 800;
            transform: translateY(-2px);
        }
        /* Løsning 1: Højkontrast solide chips */
        .sb-category-row.sb-cat-subjekt .sb-chip-btn.selected,
        .sb-category-row.sb-cat-objekt .sb-chip-btn.selected {
            background: linear-gradient(135deg, #16a34a, #15803d) !important;
            color: #FFFFFF !important;
            border-color: #86efac !important;
            font-weight: 800 !important;
            box-shadow: 0 4px 14px rgba(22, 163, 74, 0.45) !important;
        }
        .sb-category-row.sb-cat-verbum .sb-chip-btn.selected {
            background: linear-gradient(135deg, #dc2626, #b91c1c) !important;
            color: #FFFFFF !important;
            border-color: #fca5a5 !important;
            font-weight: 800 !important;
            box-shadow: 0 4px 14px rgba(220, 38, 38, 0.45) !important;
        }
        .sb-category-row.sb-cat-sted .sb-chip-btn.selected {
            background: linear-gradient(135deg, #0284c7, #0369a1) !important;
            color: #FFFFFF !important;
            border-color: #93c5fd !important;
            font-weight: 800 !important;
            box-shadow: 0 4px 14px rgba(2, 132, 199, 0.45) !important;
        }

        /* Live Result Box */
        .sb-live-box {
            background: #0f172a;
            border: 2px solid #334155;
            border-radius: 16px;
            padding: 1.4rem;
            margin-top: 1.5rem;
            text-align: center;
        }
        .sb-live-label {
            font-size: 0.8rem;
            color: #94a3b8;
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
        .word-verbum { color: #f87171; }
        .word-adjektiv { color: #fb923c; }
        .word-sted { color: #60a5fa; }
        .word-tid { color: #c084fc; }

        .sb-listen-btn {
            background: #1e293b;
            color: #f8fafc;
            border: 1px solid #38bdf8;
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
            background: rgba(56, 189, 248, 0.15);
            box-shadow: 0 0 15px rgba(56, 189, 248, 0.3);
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
            background: #1e293b;
            color: #94a3b8;
            border: 1px solid #475569;
            font-size: 0.8rem;
            font-weight: 700;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.2s;
        }
        .sb-task-pill.active {
            border-color: #38bdf8;
            color: white;
            background: #0284c7;
        }
        .sb-task-pill.done {
            background: #22c55e;
            color: #0f172a;
            border-color: #22c55e;
        }

        /* Step 1: Semantic Match */
        .sb-context-card {
            background: rgba(15, 23, 42, 0.6);
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 14px;
            padding: 1.2rem;
            margin-bottom: 1.5rem;
        }
        .sb-context-title {
            font-size: 1.05rem;
            color: #94a3b8;
            margin-bottom: 0.8rem;
        }
        .sb-context-elements {
            display: flex;
            gap: 0.8rem;
            flex-wrap: wrap;
            margin-bottom: 0.8rem;
        }
        .sb-context-chip {
            padding: 0.5rem 0.9rem;
            border-radius: 8px;
            font-weight: 700;
            font-size: 0.95rem;
            display: flex;
            flex-direction: column;
            gap: 0.15rem;
        }
        .sb-context-chip.subjekt { background: rgba(34, 197, 94, 0.15); color: #4ade80; border: 1px solid rgba(34, 197, 94, 0.3); }
        .sb-context-chip.verbum { background: rgba(239, 68, 68, 0.15); color: #fca5a5; border: 1px solid rgba(239, 68, 68, 0.3); }
        .sb-context-chip.sted { background: rgba(2, 132, 199, 0.15); color: #93c5fd; border: 1px solid rgba(2, 132, 199, 0.3); }
        .sb-chip-role { font-size: 0.72rem; text-transform: uppercase; opacity: 0.8; }

        .sb-question-box {
            background: rgba(56, 189, 248, 0.08);
            border: 1px solid rgba(56, 189, 248, 0.25);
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
            background: #1e293b;
            color: white;
            border: 2px solid #475569;
            padding: 1rem 1.2rem;
            border-radius: 14px;
            font-size: 1.1rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
            text-align: center;
        }
        .sb-option-btn:hover {
            border-color: #38bdf8;
            background: #334155;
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

        /* Step 2: Puzzle */
        .sb-puzzle-section {
            background: rgba(15, 23, 42, 0.7);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 16px;
            padding: 1.5rem;
            margin-top: 1.5rem;
            animation: fadeIn 0.35s ease;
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
            color: #94a3b8;
            margin-bottom: 1.2rem;
        }
        .sb-puzzle-slots {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
            gap: 1rem;
            margin-bottom: 1.5rem;
        }
        .sb-puzzle-slot {
            background: #0b1329;
            border: 2px dashed #475569;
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
            box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.25);
        }
        .sb-puzzle-slot.slot-0 {
            border-color: rgba(34, 197, 94, 0.55);
            background: linear-gradient(180deg, rgba(34, 197, 94, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%);
        }
        .sb-puzzle-slot.slot-1 {
            border-color: rgba(239, 68, 68, 0.55);
            background: linear-gradient(180deg, rgba(239, 68, 68, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%);
        }
        .sb-puzzle-slot.slot-2 {
            border-color: rgba(34, 197, 94, 0.55);
            background: linear-gradient(180deg, rgba(34, 197, 94, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%);
        }
        .sb-puzzle-slot.slot-3 {
            border-color: rgba(56, 189, 248, 0.55);
            background: linear-gradient(180deg, rgba(56, 189, 248, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%);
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
        .sb-puzzle-slot.slot-1 .slot-trans { color: #fca5a5; }
        .sb-puzzle-slot.slot-2 .slot-trans { color: #86efac; }
        .sb-puzzle-slot.slot-3 .slot-trans { color: #7dd3fc; }

        .sb-puzzle-slot .slot-role {
            font-size: 0.78rem;
            text-transform: uppercase;
            letter-spacing: 0.8px;
            margin-top: 0.35rem;
            font-weight: 800;
            opacity: 0.9;
        }
        .sb-puzzle-slot.slot-0 .slot-role { color: #4ade80; }
        .sb-puzzle-slot.slot-1 .slot-role { color: #f87171; }
        .sb-puzzle-slot.slot-2 .slot-role { color: #4ade80; }
        .sb-puzzle-slot.slot-3 .slot-role { color: #38bdf8; }

        .sb-puzzle-slot.filled {
            border-style: solid;
            background: #1e293b;
            box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
        }
        .sb-puzzle-slot.filled.slot-0 { border-color: #22c55e; }
        .sb-puzzle-slot.filled.slot-1 { border-color: #ef4444; }
        .sb-puzzle-slot.filled.slot-2 { border-color: #22c55e; }
        .sb-puzzle-slot.filled.slot-3 { border-color: #0284c7; }
        .sb-puzzle-slot.filled .slot-filled-word {
            font-weight: 800;
            font-size: 1.25rem;
            line-height: 1.2;
            color: #ffffff;
            margin-bottom: 0.15rem;
        }
        .sb-puzzle-slot.filled .slot-remove {
            position: absolute;
            top: 6px;
            right: 8px;
            font-size: 0.85rem;
            color: #94a3b8;
            transition: color 0.2s;
        }
        .sb-puzzle-slot.filled:hover .slot-remove {
            color: #f87171;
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
            background: var(--by-surface-input, #02220e);
            border-radius: 12px;
            min-height: 60px;
        }
        .sb-puzzle-chip {
            background: var(--by-surface, #073518);
            color: white;
            border: 2px solid var(--by-border, #136832);
            padding: 0.65rem 1.2rem;
            border-radius: 10px;
            font-size: 1rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .sb-puzzle-chip:hover {
            border-color: var(--by-primary, #22c55e);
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
            background: var(--by-primary, #22c55e);
            color: #02220e;
            border: none;
            padding: 0.7rem 1.4rem;
            border-radius: 10px;
            font-size: 1rem;
            font-weight: 800;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .sb-action-btn:hover {
            background: #4ade80;
            transform: translateY(-2px);
        }
    `,$.appendChild(Ee);const he=document.createElement("div");he.className="natur-hero-header",he.innerHTML=`
        <h1>${b("compass","",{size:30})} <span>${Ce(r("natur_hero_title"))}</span></h1>
        <p>${r("natur_hero_desc")}</p>
    `,$.appendChild(he);const ne=document.createElement("div");ne.className="natur-tabs";const qe=[{id:"tab_vrimmel",label:r("tab_label_vrimmel"),iconName:"search"},{id:"tab_detektiv",label:r("tab_label_detektiv"),iconName:"eye"},{id:"tab_historie",label:r("tab_label_historie"),iconName:"thought"},{id:"tab_kontekst",label:r("tab_label_kontekst"),iconName:"layers"},{id:"tab_saetning",label:r("tab_label_saetning"),iconName:"edit"}];let _e="tab_vrimmel";qe.forEach(e=>{const n=document.createElement("button");n.className=`natur-tab-btn ${e.id===_e?"active":""}`,n.dataset.tab=e.id,n.innerHTML=`<span>${b(e.iconName,"",{size:18})}</span> <span>${e.label}</span>`,n.onclick=()=>ye(e.id),ne.appendChild(n)}),$.appendChild(ne);const N=document.createElement("div");$.appendChild(N);function ye(e){_e=e;const n=q();history.pushState(null,"","#/"+n+"/natur_fritid/"+e),ne.querySelectorAll(".natur-tab-btn").forEach(a=>{a.classList.toggle("active",a.dataset.tab===e)}),N.querySelectorAll(".natur-panel").forEach(a=>{a.classList.toggle("active",a.dataset.panel===e)})}const M=[{word:"en fugl",clean:"fugl",gender:"en",bestemt:"fuglen",flertal:"fugle",x:18,y:10,iconName:"user",sentence:"En fugl flyver på himlen."},{word:"en luft",clean:"luft",gender:"en",bestemt:"luften",flertal:"lufte",x:25,y:24,iconName:"activity",sentence:"Luften er frisk ude ved havet."},{word:"et vejr",clean:"vejr",gender:"et",bestemt:"vejret",flertal:"vejr",x:41,y:11,iconName:"thermometer",sentence:"Det er godt vejr i dag."},{word:"et vand",clean:"vand",gender:"et",bestemt:"vandet",flertal:"vande",x:10,y:41,iconName:"tag",sentence:"Vandet er koldt."},{word:"en strand",clean:"strand",gender:"en",bestemt:"stranden",flertal:"strande",x:26,y:46,iconName:"mapPin",sentence:"Børnene leger på en strand."},{word:"en bold",clean:"bold",gender:"en",bestemt:"bolden",flertal:"bolde",x:14.5,y:71,iconName:"activity",sentence:"De spiller med en bold."},{word:"en blomst",clean:"blomst",gender:"en",bestemt:"blomsten",flertal:"blomster",x:21,y:86,iconName:"tag",sentence:"Hun plukker en blomst."},{word:"en skov",clean:"skov",gender:"en",bestemt:"skoven",flertal:"skove",x:73,y:20,iconName:"mapPin",sentence:"De går en tur i en skov."},{word:"en musik",clean:"musik",gender:"en",bestemt:"musikken",flertal:"musik",x:37,y:47,iconName:"volume",sentence:"De lytter til musik."},{word:"en ferie",clean:"ferie",gender:"en",bestemt:"ferien",flertal:"ferier",x:48,y:45,iconName:"compass",sentence:"Familien holder ferie."},{word:"en fest",clean:"fest",gender:"en",bestemt:"festen",flertal:"fester",x:57,y:48,iconName:"trophy",sentence:"De holder en fest."},{word:"et hjerte",clean:"hjerte",gender:"et",bestemt:"hjertet",flertal:"hjerter",x:60.5,y:31,iconName:"activity",sentence:"Ballonen ligner et hjerte."},{word:"en gave",clean:"gave",gender:"en",bestemt:"gaven",flertal:"gaver",x:51,y:59,iconName:"tag",sentence:"Hun åbner en gave."},{word:"en film",clean:"film",gender:"en",bestemt:"filmen",flertal:"film",x:46.5,y:71.5,iconName:"film",sentence:"De ser en film."},{word:"et spil",clean:"spil",gender:"et",bestemt:"spillet",flertal:"spil",x:53.5,y:67,iconName:"puzzle",sentence:"De spiller et spil."},{word:"et liv",clean:"liv",gender:"et",bestemt:"livet",flertal:"liv",x:64,y:55,iconName:"user",sentence:"Der er liv i parken."},{word:"et menneske",clean:"menneske",gender:"et",bestemt:"mennesket",flertal:"mennesker",x:76.5,y:53,iconName:"user",sentence:"Et venligt menneske hjælper."},{word:"en hånd",clean:"hånd",gender:"en",bestemt:"hånden",flertal:"hænder",x:83,y:61,iconName:"user",sentence:"Han rækker en hånd frem."},{word:"et hoved",clean:"hoved",gender:"et",bestemt:"hovedet",flertal:"hoveder",x:88.5,y:50,iconName:"user",sentence:"Han har ondt i hovedet."},{word:"et øje",clean:"øje",gender:"et",bestemt:"øjet",flertal:"øjne",x:87.5,y:53.5,iconName:"eye",sentence:"Han lukker et øje."},{word:"en fod",clean:"fod",gender:"en",bestemt:"foden",flertal:"fødder",x:83.5,y:77.5,iconName:"user",sentence:"Han har ondt i foden."}],G=document.createElement("div");G.className="natur-panel active",G.dataset.panel="tab_vrimmel";const O=document.createElement("div");O.className="vrimmel-card";const ke=document.createElement("div");ke.className="radar-control-bar";const I=document.createElement("button");I.className="pure-image-toggle-btn";const $e=e=>{const n=typeof q=="function"&&q()==="en";I.innerHTML=e?`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg><span>${n?"Show markers":"Vis pegefelter"}</span>`:`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg><span>${n?"Hide markers":"Skjul pegefelter"}</span>`};let Y=!1;$e(!1),I.onclick=()=>{Y=!Y,K.classList.toggle("pure-mode",Y),I.classList.toggle("active",Y),$e(Y)},ke.appendChild(I),O.appendChild(ke);const K=document.createElement("div");K.className="vrimmel-stage";const oe=document.createElement("img");oe.src="assets/natur_fritid_vrimmel.jpg",oe.alt="Naturen og fritiden vrimlebillede",oe.className="vrimmel-img",K.appendChild(oe);const H=document.createElement("div");H.className="hotspot-detail-card",H.innerHTML=`
        <div>
            <div class="detail-word-badge badge-en">${r("natur_default_badge")}</div>
            <div class="detail-main-word">${r("natur_default_title")}</div>
            <div class="detail-forms">${r("natur_default_desc")}</div>
        </div>
    `,M.forEach(e=>{const n=document.createElement("div");n.className=`vrimmel-hotspot hotspot-${e.gender}`,n.style.left=`${e.x}%`,n.style.top=`${e.y}%`,n.textContent="?",n.title=e.word,n.onclick=()=>{const a=q(),o=Se[e.word]?.[a]||(a!=="da"?Se[e.word]?.en:null),i=o?.meaning,s=o?.sentence;H.innerHTML=`
                <div style="flex: 1; min-width: 250px;">
                    <div>
                        <span class="badge-substantiv">${r("vrimmel_badge_substantiv")}</span>
                        <span class="detail-word-badge badge-${e.gender}">${e.gender==="en"?r("vrimmel_badge_en"):r("vrimmel_badge_et")}</span>
                    </div>
                    <div class="detail-main-word" style="display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap;">
                        <span>${b(e.iconName,"",{size:24})}</span>
                        <span>${e.word}</span>
                        ${i?`<span style="font-size: 1.1rem; color: #94a3b8; font-weight: 500; margin-left: 0.5rem;">(${i})</span>`:""}
                    </div>
                    <div class="detail-forms">${r("vrimmel_form_bestemt")} <strong>${e.bestemt}</strong> | ${r("vrimmel_form_flertal")} <strong>${e.flertal}</strong></div>
                    <div class="detail-sentence">"${e.sentence}"</div>
                    ${s?`<div style="font-size: 0.95rem; color: #94a3b8; font-style: italic; margin-top: 0.2rem;">"${s}"</div>`:""}
                </div>
                <div style="display: flex; flex-direction: column; gap: 0.6rem; align-items: flex-start;">
                    <div style="display: flex; gap: 0.6rem; flex-wrap: wrap;">
                        <button class="listen-word-btn" id="listen-natur-word">
                            <span>${b("volume","",{size:18})}</span> <span>${r("vrimmel_listen_btn")}</span>
                        </button>
                        <button class="mic-speak-btn" id="mic-natur-word">
                            <span>${b("mic","",{size:18})}</span> <span>${r("vrimmel_mic_btn")}</span>
                        </button>
                    </div>
                    <div class="speech-feedback-box" id="speech-feedback-natur"></div>
                </div>
            `,H.querySelector("#listen-natur-word").onclick=()=>{w(e.word)};const d=H.querySelector("#mic-natur-word"),l=H.querySelector("#speech-feedback-natur"),c=window.SpeechRecognition||window.webkitSpeechRecognition;if(!c)d.onclick=()=>{l.className="speech-feedback-box incorrect",l.textContent=r("vrimmel_mic_unsupported")};else{let t=null,f=!1;d.onclick=()=>{if(f&&t){t.stop();return}try{t=new c,t.lang="da-DK",t.interimResults=!1,t.maxAlternatives=1,t.onstart=()=>{f=!0,d.classList.add("listening"),d.innerHTML=`<span>${b("mic","",{size:18})}</span> <span>${r("vrimmel_mic_listening")}</span>`,l.className="speech-feedback-box listening",l.textContent=`${r("vrimmel_mic_prompt")} "${e.clean}"...`},t.onresult=g=>{const p=g.results[0][0].transcript.toLowerCase().trim(),m=p.replace(/[.,!?]/g,"").trim(),u=e.clean.toLowerCase().trim(),v=e.word.toLowerCase().trim();m===u||m===v||m.split(" ").includes(u)||u.includes(m)?(l.className="speech-feedback-box correct",l.innerHTML=`${r("vrimmel_mic_correct")} <strong>"${p}"</strong> ✓`):(l.className="speech-feedback-box incorrect",l.innerHTML=r("vrimmel_mic_incorrect").replace("{spoken}",p))},t.onerror=g=>{f=!1,d.classList.remove("listening"),d.innerHTML=`<span>${b("mic","",{size:18})}</span> <span>${r("vrimmel_mic_btn")}</span>`,g.error!=="no-speech"&&(l.className="speech-feedback-box incorrect",l.textContent=`Mikrofon: ${g.error}`)},t.onend=()=>{f=!1,d.classList.remove("listening"),d.innerHTML=`<span>${b("mic","",{size:18})}</span> <span>${r("vrimmel_mic_btn")}</span>`},t.start()}catch{l.className="speech-feedback-box incorrect",l.textContent="Kunne ikke starte mikrofonen."}}}w(e.word)},K.appendChild(n)}),O.appendChild(K),O.appendChild(H),G.appendChild(O);const F=document.createElement("div");F.className="sorting-game-box";const B=document.createElement("div");B.className="sorting-header-row",B.innerHTML=`
        <div>
            <h3 style="font-size: 1.3rem; margin: 0; display: flex; align-items: center; gap: 0.5rem;">
                <span>${b("layers","",{size:20})}</span>
                <span>${Ce(r("sort_natur_title"))}</span>
            </h3>
            <p style="color: var(--by-text-muted, #a7f3d0); margin: 0.2rem 0 0; font-size: 0.95rem;">${r("sort_instruction")}</p>
        </div>
        <div class="sort-progress-badge" id="natur-sort-progress">${r("sort_progress_text").replace("{n}",0).replace("{total}",M.length)}</div>
    `,F.appendChild(B);const ae=document.createElement("div");ae.className="bins-container";const j=document.createElement("div");j.className="sort-bin bin-en",j.innerHTML=`<div class="bin-title bin-title-en">${r("sort_bin_en_title")}</div><div class="bin-items-list" id="bin-natur-en"></div>`;const L=document.createElement("div");L.className="sort-bin bin-et",L.innerHTML=`<div class="bin-title bin-title-et">${r("sort_bin_et_title")}</div><div class="bin-items-list" id="bin-natur-et"></div>`,ae.appendChild(j),ae.appendChild(L),F.appendChild(ae);const P=document.createElement("div");P.className="words-bank-row";let S=null,se=0;function Ne(){P.innerHTML="",M.forEach(e=>{const n=document.createElement("button");n.className="sort-word-chip",n.textContent=e.clean,n.onclick=()=>{S=e,P.querySelectorAll(".sort-word-chip").forEach(a=>a.classList.remove("selected")),n.classList.add("selected")},P.appendChild(n)})}Ne(),j.onclick=()=>He("en",j.querySelector("#bin-natur-en")),L.onclick=()=>He("et",L.querySelector("#bin-natur-et"));function He(e,n){if(S)if(S.gender===e){const a=document.createElement("div");a.className="chip-in-bin",a.textContent=`${e} ${S.clean}`,n.appendChild(a),se++,B.querySelector("#natur-sort-progress").textContent=r("sort_progress_text").replace("{n}",se).replace("{total}",M.length),P.querySelectorAll(".sort-word-chip").forEach(o=>{o.textContent===S.clean&&(o.classList.add("placed"),o.classList.remove("selected"))}),se===M.length&&(B.querySelector("#natur-sort-progress").innerHTML=r("sort_all_complete")),S=null}else{const a=e==="en"?j:L;a.classList.add("bin-shake"),setTimeout(()=>a.classList.remove("bin-shake"),400)}}const U=document.createElement("div");U.style.marginTop="1.2rem",U.style.display="flex",U.style.justifyContent="flex-end";const ie=document.createElement("button");ie.className="reset-sort-btn",ie.innerHTML=`<span>${b("refresh","",{size:16})}</span> <span>${Ce(r("sort_reset_btn"))}</span>`,ie.onclick=()=>{se=0,S=null,j.querySelector("#bin-natur-en").innerHTML="",L.querySelector("#bin-natur-et").innerHTML="",B.querySelector("#natur-sort-progress").textContent=r("sort_progress_text").replace("{n}",0).replace("{total}",M.length),Ne()},U.appendChild(ie),F.appendChild(P),F.appendChild(U),G.appendChild(F),N.appendChild(G);const le=document.createElement("div");le.className="natur-panel",le.dataset.panel="tab_detektiv";const ce=[{title:"Find 3 dele af kroppen",targetCount:3,options:[{text:"en hånd",correct:!0},{text:"en skov",correct:!1},{text:"et hoved",correct:!0},{text:"en gave",correct:!1},{text:"en fod",correct:!0},{text:"en strand",correct:!1}]},{title:"Find 3 ting i naturen og landskabet",targetCount:3,options:[{text:"en skov",correct:!0},{text:"et spil",correct:!1},{text:"en strand",correct:!0},{text:"en film",correct:!1},{text:"en blomst",correct:!0},{text:"en fest",correct:!1}]},{title:"Find 3 ord om fest og ferie",targetCount:3,options:[{text:"en fest",correct:!0},{text:"en fod",correct:!1},{text:"en gave",correct:!0},{text:"et hjerte",correct:!0},{text:"et vand",correct:!1},{text:"en luft",correct:!1}]},{title:"Find 3 ting til leg og underholdning",targetCount:3,options:[{text:"en bold",correct:!0},{text:"et hoved",correct:!1},{text:"et spil",correct:!0},{text:"en film",correct:!0},{text:"en fugl",correct:!1},{text:"et vejr",correct:!1}]},{title:"Find 3 ord om sanser og hovedet",targetCount:3,options:[{text:"et øje",correct:!0},{text:"en skov",correct:!1},{text:"et hoved",correct:!0},{text:"en bold",correct:!1},{text:"et hjerte",correct:!0},{text:"en ferie",correct:!1}]},{title:"Find 3 elementer i vejret og luften",targetCount:3,options:[{text:"en luft",correct:!0},{text:"en gave",correct:!1},{text:"et vejr",correct:!0},{text:"et spil",correct:!1},{text:"et vand",correct:!0},{text:"en hånd",correct:!1}]},{title:"Find 3 levende væsner i naturen",targetCount:3,options:[{text:"en fugl",correct:!0},{text:"en film",correct:!1},{text:"en blomst",correct:!0},{text:"en strand",correct:!1},{text:"et menneske",correct:!0},{text:"en fod",correct:!1}]},{title:"Find 3 ord om kultur og fritid",targetCount:3,options:[{text:"en musik",correct:!0},{text:"en luft",correct:!1},{text:"en film",correct:!0},{text:"et hoved",correct:!1},{text:"en ferie",correct:!0},{text:"et vand",correct:!1}]}];let X=0;const D=document.createElement("div");D.className="mission-card";function je(){D.innerHTML="";const e=ce[X];let n=0;const a=document.createElement("div");a.className="mission-header",a.innerHTML=`
            <div class="mission-badge" style="display: inline-flex; align-items: center; gap: 0.4rem;">
                <span>${b("eye","",{size:14})}</span>
                <span>${r("tab_label_detektiv")} ${X+1} / ${ce.length}</span>
            </div>
            <div style="font-size: 1.6rem; font-weight: 800; color: white; margin-bottom: 0.4rem;">${e.title}</div>
            <div style="font-size: 0.95rem; color: var(--by-text-muted, #a7f3d0);">${r("natur_detektiv_count_prompt")}</div>
        `,D.appendChild(a);const o=document.createElement("div");o.className="clues-grid";const i=document.createElement("div");i.style.textAlign="center",i.style.minHeight="50px",i.style.marginTop="1rem",ve(e.options).forEach(s=>{const d=document.createElement("button");d.className="clue-btn",d.innerHTML=`<span>${s.text}</span>`,d.onclick=()=>{d.classList.contains("selected-correct")||d.classList.contains("selected-wrong")||(s.correct?(d.classList.add("selected-correct"),n++,n===e.targetCount?(i.innerHTML=`
                            <div style="color: #4ade80; font-size: 1.3rem; font-weight: 800; margin-bottom: 0.8rem; display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
                                <span>${b("check","",{size:20})}</span>
                                <span>Rigtigt svaret! ${r("natur_detektiv_complete")}</span>
                            </div>
                            <button class="mission-next-btn" id="next-natur-mission">
                                ${X<ce.length-1?r("natur_detektiv_next"):r("natur_detektiv_restart")}
                            </button>
                        `,i.querySelector("#next-natur-mission").onclick=()=>{X=(X+1)%ce.length,je()}):i.innerHTML=`
                            <div style="color: #4ade80; font-size: 1.1rem; font-weight: 700; margin-bottom: 0.8rem; display: flex; align-items: center; justify-content: center; gap: 0.4rem;">
                                <span>${b("check","",{size:16})}</span>
                                <span>Rigtigt svaret! (${n} af ${e.targetCount})</span>
                            </div>
                        `):(d.classList.add("selected-wrong"),i.innerHTML=`
                        <div style="color: #f87171; font-size: 1.1rem; font-weight: 700; margin-bottom: 0.8rem;">
                            ✗ ${r("top100_wrong_try_again")}
                        </div>
                    `,setTimeout(()=>d.classList.remove("selected-wrong"),800)))},o.appendChild(d)}),D.appendChild(o),D.appendChild(i)}je(),le.appendChild(D),N.appendChild(le);const de=document.createElement("div");de.className="natur-panel",de.dataset.panel="tab_historie";const pe=[{title:"1. Løberen slår foden",fullStoryText:"Han har ondt i foden. Der skete et uheld på stien. Løberen har et problem. En ven hjælper ham.",steps:[{q:"1. Hvor har løberen ondt?",options:[{text:"I foden",correct:!0},{text:"I bogen",correct:!1},{text:"I bilen",correct:!1}]},{q:"2. Hvad skete der?",options:[{text:"En ferie",correct:!1},{text:"Et uheld på stien",correct:!0},{text:"En kage",correct:!1}]},{q:"3. Hvad har løberen?",options:[{text:"Et problem",correct:!0},{text:"En gave",correct:!1},{text:"En bold",correct:!1}]},{q:"4. Hvem hjælper ham?",options:[{text:"En kat løber forbi",correct:!1},{text:"En ven giver en hånd",correct:!0}]}]},{title:"2. En dag i parken",fullStoryText:"Der er sol og godt vejr i dag. Luften er frisk ude ved havet. De lytter til musik. Pigen finder en smuk blomst.",steps:[{q:"1. Hvordan er vejret?",options:[{text:"Godt vejr og sol",correct:!0},{text:"Sne og frost",correct:!1},{text:"Det er nat",correct:!1}]},{q:"2. Hvordan er luften?",options:[{text:"Luften er mørk",correct:!1},{text:"Luften er frisk ude ved havet",correct:!0},{text:"Luften er meget kold",correct:!1}]},{q:"3. Hvad lytter de til?",options:[{text:"De lytter til musik",correct:!0},{text:"De lytter til et tog",correct:!1},{text:"De lytter til en bil",correct:!1}]},{q:"4. Hvad finder pigen?",options:[{text:"En computer",correct:!1},{text:"En smuk blomst",correct:!0},{text:"En seng",correct:!1}]}]},{title:"3. Bold på stranden",fullStoryText:"Børnene leger på stranden. Vandet er friskt. De spiller med en bold.",steps:[{q:"1. Hvor leger børnene?",options:[{text:"På stranden",correct:!0},{text:"I et skab",correct:!1},{text:"På et tag",correct:!1}]},{q:"2. Hvordan er vandet?",options:[{text:"Vandet er varmt som kaffe",correct:!1},{text:"Vandet er friskt",correct:!0},{text:"Vandet er tørt",correct:!1}]},{q:"3. Hvad leger de med?",options:[{text:"En blyant",correct:!1},{text:"En bold",correct:!0},{text:"En computer",correct:!1}]}]},{title:"4. Fest under træet",fullStoryText:"Familien holder en fest under træet. Pigen åbner en gave. De spiller et spil sammen.",steps:[{q:"1. Hvad holder familien?",options:[{text:"En fest",correct:!0},{text:"En pause i sengen",correct:!1},{text:"Et møde på kontoret",correct:!1}]},{q:"2. Hvad åbner pigen?",options:[{text:"Et vindue",correct:!1},{text:"En gave",correct:!0},{text:"En dør",correct:!1}]},{q:"3. Hvad gør de sammen?",options:[{text:"De sover",correct:!1},{text:"De spiller et spil",correct:!0},{text:"De løber væk",correct:!1}]}]}];let V=0;const z=document.createElement("div");z.className="story-container";function we(){z.innerHTML="";const e=pe[V],n=document.createElement("div");n.className="story-nav-pills",pe.forEach((l,c)=>{const t=document.createElement("button");t.className=`story-nav-btn ${c===V?"active":""}`,t.textContent=`Historie ${c+1}`,t.onclick=()=>{V=c,we()},n.appendChild(t)}),z.appendChild(n);const a=document.createElement("h2");a.style.fontSize="1.8rem",a.style.marginBottom="0.4rem",a.style.textAlign="center",a.textContent=e.title,z.appendChild(a);const o=document.createElement("p");o.style.color="#94a3b8",o.style.textAlign="center",o.style.marginBottom="1.8rem",o.textContent="Vælg det rigtige ord for at bygge historien:",z.appendChild(o);const i=document.createElement("div");i.className="story-steps-list",e.steps.forEach((l,c)=>{const t=document.createElement("div");t.className=`story-step-card ${c===0?"active-step":""}`,t.id=`natur-step-${c}`,c>0&&(t.style.opacity="0.35",t.style.pointerEvents="none");const f=document.createElement("h4");f.style.marginBottom="0.6rem",f.textContent=l.q,t.appendChild(f);const g=document.createElement("div");g.className="story-options-row";const p=document.createElement("div");p.className="story-step-feedback",ve(l.options).forEach(m=>{const u=document.createElement("button");u.className="story-opt-btn",u.textContent=m.text,u.onclick=()=>{if(m.correct){u.classList.add("correct"),p.innerHTML='<div style="color: #4ade80; font-weight: 700; margin-top: 0.6rem;">✓ Rigtigt svaret!</div>',g.querySelectorAll(".story-opt-btn").forEach(k=>{k.style.pointerEvents="none"});const v=i.querySelector(`#natur-step-${c+1}`);if(v)v.style.opacity="1",v.style.pointerEvents="auto",v.classList.add("active-step");else{const k=z.querySelector("#natur-story-complete-box");k&&(k.style.display="block",k.scrollIntoView({behavior:"smooth",block:"nearest"}))}}else u.classList.add("wrong"),p.innerHTML=`<div style="color: #f87171; font-weight: 700; margin-top: 0.6rem;">✗ ${r("top100_wrong_try_again")}</div>`,setTimeout(()=>u.classList.remove("wrong"),700)},g.appendChild(u)}),t.appendChild(g),t.appendChild(p),i.appendChild(t)}),z.appendChild(i);const s=document.createElement("div");s.id="natur-story-complete-box",s.className="story-explanation-box",s.style.display="none";const d=V===pe.length-1;s.innerHTML=`
            <div style="font-size: 1.25rem; font-weight: 800; margin-bottom: 0.5rem; display: flex; align-items: center; justify-content: center; gap: 0.5rem; color: #4ade80;">
                <span>${b("check","",{size:22})}</span>
                <span>Flot klaret! Du har gennemført historien.</span>
            </div>
            <div style="display: flex; gap: 0.8rem; justify-content: center; flex-wrap: wrap; margin-top: 1rem;">
                <button class="story-opt-btn" id="btn-next-natur-story" style="background: var(--by-primary, #22c55e); color: #02220e; font-weight: 800; display: inline-flex; align-items: center; gap: 0.5rem;">
                    <span>${d?"Start forfra":"Gå til næste historie"}</span> <span>➔</span>
                </button>
            </div>
        `,z.appendChild(s),s.querySelector("#btn-next-natur-story").onclick=()=>{V=(V+1)%pe.length,we()}}we(),de.appendChild(z),N.appendChild(de);const me=document.createElement("div");me.className="natur-panel",me.dataset.panel="tab_kontekst";const be=[{type:"find_overemne",subwords:["sol","vind","luft"],question:"Hvilket overemne passer til disse underemner?",options:[{text:"Vejret",correct:!0},{text:"Møbler",correct:!1},{text:"Teknologi",correct:!1}]},{type:"find_overemne",subwords:["en fod","en hånd","et hoved"],question:"Hvilket overemne passer til disse underemner?",options:[{text:"Kroppen",correct:!0},{text:"Transport",correct:!1},{text:"Mad",correct:!1}]},{type:"find_underemner",overemne:"Fritid og leg",targetCount:3,question:"Vælg de 3 underemner, der passer til overemnet:",options:[{text:"en bold",correct:!0},{text:"et spil",correct:!0},{text:"musik",correct:!0},{text:"en stol",correct:!1},{text:"en butik",correct:!1},{text:"et kontor",correct:!1}]},{type:"find_underemner",overemne:"Naturen",targetCount:3,question:"Vælg de 3 underemner, der passer til overemnet:",options:[{text:"et træ",correct:!0},{text:"en blomst",correct:!0},{text:"en skov",correct:!0},{text:"en computer",correct:!1},{text:"en seng",correct:!1},{text:"penge",correct:!1}]},{type:"find_overemne",subwords:["en luft","et vejr","en regn"],question:"Hvilket overemne passer til disse underemner?",options:[{text:"Vejr og elementer",correct:!0},{text:"Møbler",correct:!1},{text:"Tøj",correct:!1}]},{type:"find_overemne",subwords:["en film","et spil","en musik"],question:"Hvilket overemne passer til disse underemner?",options:[{text:"Underholdning",correct:!0},{text:"Kroppen",correct:!1},{text:"Mad",correct:!1}]},{type:"find_underemner",overemne:"Kroppen og sundhed",targetCount:3,question:"Vælg de 3 underemner, der passer til overemnet:",options:[{text:"et hjerte",correct:!0},{text:"et øje",correct:!0},{text:"en hånd",correct:!0},{text:"en strand",correct:!1},{text:"et vejr",correct:!1},{text:"en bold",correct:!1}]},{type:"find_underemner",overemne:"Ferie og udflugt",targetCount:3,question:"Vælg de 3 underemner, der passer til overemnet:",options:[{text:"en strand",correct:!0},{text:"en skov",correct:!0},{text:"en ferie",correct:!0},{text:"en bog",correct:!1},{text:"et kontor",correct:!1},{text:"en bil",correct:!1}]}];let T=0;const x=document.createElement("div");x.className="category-card";function ge(){if(x.innerHTML="",T>=be.length){x.innerHTML=`
                <div style="margin-bottom: 0.6rem; color: var(--by-primary, #22c55e); display: flex; justify-content: center;">
                    ${b("trophy","",{size:48})}
                </div>
                <h2 style="font-size: 1.8rem; color: #4ade80; margin-bottom: 0.6rem;">${r("top100_category_complete_title")}</h2>
                <p style="color: var(--by-text-muted, #a7f3d0); font-size: 1.05rem; margin-bottom: 1.6rem;">
                    ${r("top100_category_complete_desc")}
                </p>
                <div style="display: flex; gap: 0.8rem; justify-content: center; flex-wrap: wrap;">
                    <button class="mission-next-btn" id="restart-natur-category-btn" style="background: #475569; color: white;">
                        ${r("top100_start_over_btn")}
                    </button>
                    <button class="mission-next-btn" id="natur-category-next-tab-btn" style="background: var(--by-primary, #22c55e); color: #02220e; font-weight: 800;">
                        ${r("top100_goto_saetning_btn")}
                    </button>
                </div>
            `,x.querySelector("#restart-natur-category-btn").onclick=()=>{T=0,ge()},x.querySelector("#natur-category-next-tab-btn").onclick=()=>{ye("tab_saetning")};return}const e=be[T];let n=0;const a=document.createElement("div");if(a.className="category-badge",a.innerHTML=`${b("tag","",{size:14})} <span>${r("top100_task_counter").replace("{current}",T+1).replace("{total}",be.length)}</span>`,x.appendChild(a),e.type==="find_overemne"){const o=document.createElement("h3");o.style.fontSize="1.35rem",o.style.color="var(--by-text-muted, #a7f3d0)",o.style.margin="0.3rem 0 0.8rem",o.textContent=r("top100_underemner_label"),x.appendChild(o);const i=document.createElement("div");i.className="category-subwords-row",e.subwords.forEach(c=>{const t=document.createElement("span");t.className="category-word-chip",t.textContent=c,i.appendChild(t)}),x.appendChild(i);const s=document.createElement("div");s.style.fontSize="1.25rem",s.style.fontWeight="800",s.style.color="#f8fafc",s.style.marginBottom="1.2rem",s.textContent=r("top100_q_find_overemne"),x.appendChild(s);const d=document.createElement("div");d.className="category-options-grid";const l=document.createElement("div");l.style.marginTop="1.2rem",ve(e.options).forEach(c=>{const t=document.createElement("button");t.className="category-opt-btn",t.textContent=c.text,t.onclick=()=>{if(c.correct){t.classList.add("selected-correct"),d.querySelectorAll(".category-opt-btn").forEach(g=>g.style.pointerEvents="none");const f=r("top100_correct_overemne_prefix").replace(/^[\s\p{Emoji}\uFE0F]+/u,"").trim();l.innerHTML=`
                            <div style="color: #4ade80; font-size: 1.2rem; font-weight: 800; margin-bottom: 0.8rem; display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
                                <span>${b("check","",{size:20})}</span>
                                <span>${f} ${c.text}</span>
                            </div>
                            <button class="mission-next-btn" id="next-category-btn">${r("top100_next_task_btn")}</button>
                        `,l.querySelector("#next-category-btn").onclick=()=>{T++,ge()}}else t.classList.add("selected-wrong"),l.innerHTML=`
                            <div style="color: #f87171; font-size: 1.1rem; font-weight: 700; margin-bottom: 0.8rem;">
                                ✗ ${r("top100_wrong_try_again")}
                            </div>
                        `,setTimeout(()=>t.classList.remove("selected-wrong"),700)},d.appendChild(t)}),x.appendChild(d),x.appendChild(l)}else{const o=document.createElement("div");o.style.fontSize="0.95rem",o.style.color="#94a3b8",o.style.textTransform="uppercase",o.style.letterSpacing="0.5px",o.textContent=r("top100_overemne_label"),x.appendChild(o);const i=document.createElement("h2");i.style.fontSize="1.8rem",i.style.color="#38bdf8",i.style.margin="0.3rem 0 0.8rem",i.textContent=e.overemne,x.appendChild(i);const s=document.createElement("p");s.style.color="var(--by-text-muted, #a7f3d0)",s.style.fontSize="1.05rem",s.style.marginBottom="1.2rem",s.textContent=r("top100_q_find_underemner"),x.appendChild(s);const d=document.createElement("div");d.className="category-options-grid";const l=document.createElement("div");l.style.marginTop="1.2rem",ve(e.options).forEach(c=>{const t=document.createElement("button");t.className="category-opt-btn",t.textContent=c.text,t.onclick=()=>{if(!(t.classList.contains("selected-correct")||t.classList.contains("selected-wrong")))if(c.correct)if(t.classList.add("selected-correct"),n++,n===e.targetCount){const f=r("top100_correct_all_underemner").replace(/^[\s\p{Emoji}\uFE0F]+/u,"").trim();l.innerHTML=`
                                <div style="color: #4ade80; font-size: 1.2rem; font-weight: 800; margin-bottom: 0.8rem; display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
                                    <span>${b("check","",{size:20})}</span>
                                    <span>${f}</span>
                                </div>
                                <button class="mission-next-btn" id="next-category-btn">
                                    ${T<be.length-1?r("top100_next_task_btn"):r("top100_see_result_btn")}
                                </button>
                            `,l.querySelector("#next-category-btn").onclick=()=>{T++,ge()}}else l.innerHTML=`
                                <div style="color: #4ade80; font-size: 1.1rem; font-weight: 700; margin-bottom: 0.8rem; display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
                                    <span>${b("check","",{size:16})}</span>
                                    <span>Rigtigt svaret! (${n} af ${e.targetCount})</span>
                                </div>
                            `;else t.classList.add("selected-wrong"),l.innerHTML=`
                            <div style="color: #f87171; font-size: 1.1rem; font-weight: 700; margin-bottom: 0.8rem;">
                                ✗ ${r("top100_wrong_try_again")}
                            </div>
                        `,setTimeout(()=>t.classList.remove("selected-wrong"),700)},d.appendChild(t)}),x.appendChild(d),x.appendChild(l)}}ge(),me.appendChild(x),N.appendChild(me);const ue=document.createElement("div");ue.className="natur-panel",ue.dataset.panel="tab_saetning";const Q=document.createElement("div");Q.className="sentence-builder-card";const fe=document.createElement("div");fe.className="sb-sub-nav";const A=document.createElement("button");A.className="sb-sub-btn active",A.innerHTML=`<span>${b("edit","",{size:16})}</span> <span>1. Udforsk & byg selv</span>`;const R=document.createElement("button");R.className="sb-sub-btn",R.innerHTML=`<span>${b("puzzle","",{size:16})}</span> <span>2. Opgave & puslespil</span>`,fe.appendChild(A),fe.appendChild(R),Q.appendChild(fe);const C=document.createElement("div");C.className="sb-free-container";const y=document.createElement("div");y.className="sb-challenge-container",y.style.display="none",Q.appendChild(C),Q.appendChild(y),A.onclick=()=>{A.classList.add("active"),R.classList.remove("active"),C.style.display="block",y.style.display="none"},R.onclick=()=>{R.classList.add("active"),A.classList.remove("active"),C.style.display="none",y.style.display="block"};function Me(){const e=q(),n=Pe(e);C.innerHTML=`
            <div style="text-align: center; margin-bottom: 1.5rem;">
                <h3 style="font-size: 1.7rem; color: white; margin-bottom: 0.4rem;">Byg dine egne sætninger i naturen og fritiden</h3>
                <p style="color: var(--by-text-muted, #a7f3d0); font-size: 1.05rem; max-width: 650px; margin: 0 auto;">
                    Vælg et element fra hver række herunder. Prøv forskellige kombinationer og lyt til hvordan sætningen lyder på dansk!
                </p>
                ${e!=="da"&&n?`
                <p style="color: #e2e8f0; font-size: 0.95rem; opacity: 0.88; max-width: 650px; margin: 0.35rem auto 0; font-style: italic;">
                    ${n}
                </p>`:""}
            </div>

            <!-- Grammatisk farveforklaring -->
            <div class="grammar-legend-bar">
                <div class="grammar-legend-item"><span class="legend-chip chip-substantiv"></span> <strong>1. Hvem?</strong> (Subjekt - grøn)</div>
                <div class="grammar-legend-item"><span class="legend-chip chip-verbum"></span> <strong>2. Handling</strong> (Verbum - rød)</div>
                <div class="grammar-legend-item"><span class="legend-chip chip-substantiv"></span> <strong>3. Hvilken ting?</strong> (Objekt - grøn)</div>
                <div class="grammar-legend-item"><span class="legend-chip chip-sted"></span> <strong>4. Hvor?</strong> (Sted - blå)</div>
            </div>

            <div id="free-builder-rows-natur"></div>

            <!-- Live Output Sentence -->
            <div class="sb-live-box">
                <div class="sb-live-label">Din samlede sætning</div>
                <div class="sb-live-sentence" id="free-live-sentence-natur"></div>
                <button class="sb-listen-btn" id="free-listen-btn-natur">
                    <span>${b("volume","",{size:16})}</span> <span>Hør udtale</span>
                </button>
            </div>
        `;const a=[{id:"subjekt",title:"1. Hvem taler vi om?",role:"Subjekt",catClass:"sb-cat-subjekt",badgeClass:"badge-cat-subjekt",iconName:"user",options:["Børnene","Familien","Manden","Pigen","Drengen","Vennerne","Gæsten","Fuglen"]},{id:"verbum",title:"2. Hvad laver personen / dyret?",role:"Verbum",catClass:"sb-cat-verbum",badgeClass:"badge-cat-verbum",iconName:"zap",options:["spiller med","plukker","lytter til","åbner","kigger på","svømmer i","holder","spiller"]},{id:"objekt",title:"3. Hvilken genstand eller ting?",role:"Objekt (Ting)",catClass:"sb-cat-objekt",badgeClass:"badge-cat-objekt",iconName:"tag",options:["en bold","en blomst","god musik","en gave","et spil","det kolde vand","en ferie","en fugl"]},{id:"sted",title:"4. Hvor i naturen / fritiden sker det?",role:"Sted (Rum)",catClass:"sb-cat-sted",badgeClass:"badge-cat-sted",iconName:"mapPin",options:["på stranden","i skoven","i parken","i haven","ved vandet","til festen","på græsset","i naturen"]}];let o=["Børnene","spiller med","en bold","på stranden"];const i=C.querySelector("#free-builder-rows-natur"),s=C.querySelector("#free-live-sentence-natur"),d=C.querySelector("#free-listen-btn-natur");function l(){s.innerHTML=`
                <span class="grammar-word word-substantiv">${o[0]}</span>
                <span class="grammar-word word-verbum">${o[1]}</span>
                <span class="grammar-word word-substantiv">${o[2]}</span>
                <span class="grammar-word word-sted">${o[3]}</span>.
            `}d.onclick=()=>{w(`${o[0]} ${o[1]} ${o[2]} ${o[3]}`)},a.forEach((c,t)=>{const f=document.createElement("div");f.className=`sb-category-row ${c.catClass}`;const g=e!=="da"?De(c.title,e):"";f.innerHTML=`
                <div class="sb-category-header">
                    <div class="sb-category-title" style="display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap;">
                        <span>${b(c.iconName,"",{size:18})}</span>
                        <span>${c.title}</span>
                        ${g?`<span class="sb-cat-trans" style="font-size: 0.88rem; opacity: 0.85; font-weight: normal; color: #a7f3d0;">(${g})</span>`:""}
                    </div>
                    <span class="sb-category-badge ${c.badgeClass}">${c.role}</span>
                </div>
                <div class="sb-chips-grid"></div>
            `;const p=f.querySelector(".sb-chips-grid");c.options.forEach(m=>{const u=document.createElement("button");u.className=`sb-chip-btn ${o[t]===m?"selected":""}`,u.textContent=m,u.onclick=()=>{o[t]=m,p.querySelectorAll(".sb-chip-btn").forEach(v=>v.classList.remove("selected")),u.classList.add("selected"),l(),w(m)},p.appendChild(u)}),i.appendChild(f)}),l()}const Z=[{context:"Solen skinner og vennerne løber rundt i sandet ved havet.",subjekt:"Børnene",verbum:"spiller med",sted:"på stranden",questionPrompt:"Hvad spiller børnene med på stranden?",targetWord:"en bold",distractors:["en blomst","en gave","et træ"],pedagogyNote:"Man kan kaste og sparke til en bold på stranden."},{context:"I foråret går pigen rundt mellem de grønne træer.",subjekt:"Pigen",verbum:"plukker",sted:"i skoven",questionPrompt:"Hvad plukker pigen i skoven?",targetWord:"en blomst",distractors:["en bold","et spil","et vejr"],pedagogyNote:"Der gror mange smukke blomster i skovbunden."},{context:"De unge sidder sammen på et tæppe i det grønne område.",subjekt:"Vennerne",verbum:"lytter til",sted:"i parken",questionPrompt:"Hvad lytter vennerne til i parken?",targetWord:"god musik",distractors:["en hånd","et spil","en blomst"],pedagogyNote:"Man kan slappe af og lytte til god musik i parken."},{context:"Flagene er hejst, og alle synger fødselsdagssang for pigen.",subjekt:"Fødselsdagsbarnet",verbum:"åbner",sted:"til festen",questionPrompt:"Hvad åbner fødselsdagsbarnet til festen?",targetWord:"en gave",distractors:["en fugl","en bold","en ferie"],pedagogyNote:"Gæsterne har fine gaver med til festen."},{context:"Det er en varm sommerdag, og bølgerne ruller ind mod kysten.",subjekt:"Familien",verbum:"svømmer i",sted:"ved stranden",questionPrompt:"Hvad svømmer familien i ved stranden?",targetWord:"det kolde vand",distractors:["en blomst","en film","en bold"],pedagogyNote:"Det er forfriskende at bade og svømme i det kolde vand."},{context:"Eftermiddagen er hyggelig, og brikkerne findes frem på bordet.",subjekt:"Drengen",verbum:"spiller",sted:"i haven",questionPrompt:"Hvad spiller drengen i haven?",targetWord:"et spil",distractors:["en gave","en fugl","et vejr"],pedagogyNote:"Man kan samle familien om et sjovt spil."},{context:"Kufferten er pakket, og sommeren skal nydes i en uge.",subjekt:"Turisterne",verbum:"holder",sted:"ved havet",questionPrompt:"Hvad holder turisterne ved havet?",targetWord:"en ferie",distractors:["en bold","en hånd","et spil"],pedagogyNote:"Når man har fri fra arbejde eller skole, holder man ferie."},{context:"Der lyder en kvidren højt oppe fra grenene.",subjekt:"Pigen",verbum:"kigger på",sted:"i træet",questionPrompt:"Hvad kigger pigen på i træet?",targetWord:"en fugl",distractors:["en gave","en film","en bold"],pedagogyNote:"Fuglen sidder på grenen og synger i den friske luft."}];let E=0;const Le=new Set;function ze(){y.innerHTML="";const e=Z[E],n=document.createElement("div");n.className="sb-task-header";const a=document.createElement("div");a.innerHTML=`
            <div style="font-size: 0.85rem; color: #34d399; font-weight: 800; text-transform: uppercase;">
                Udfordring ${E+1} af ${Z.length}
            </div>
            <h3 style="font-size: 1.5rem; color: white; margin: 0.2rem 0;">Find tingen & saml puslespillet</h3>
        `,n.appendChild(a);const o=document.createElement("div");o.className="sb-task-pills",Z.forEach((k,h)=>{const _=document.createElement("div");_.className=`sb-task-pill ${h===E?"active":""} ${Le.has(h)?"done":""}`,_.textContent=h+1,_.onclick=()=>{E=h,ze()},o.appendChild(_)}),n.appendChild(o),y.appendChild(n);const i=q(),s=J(0,i),d=J(1,i),l=J(2,i),c=J(3,i),t=i!=="da"?Ve(e.context,i):"",f=i!=="da"?Ae(e.questionPrompt,i):"",g=document.createElement("div");g.className="sb-context-card",g.innerHTML=`
            <div class="sb-context-title" style="display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.25rem; text-align: center;">
                <div style="display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
                    <span>${b("mapPin","",{size:16})}</span>
                    <em>${e.context}</em>
                </div>
                ${t?`<div class="sb-context-trans" style="font-size: 0.92rem; opacity: 0.9; color: #a7f3d0; font-style: italic;">(${t})</div>`:""}
            </div>
            <div class="sb-context-elements">
                <div class="sb-context-chip subjekt">
                    <span class="sb-chip-role">${s.danish} <span class="chip-trans">(${s.translation})</span></span>
                    <span>${e.subjekt}</span>
                </div>
                <div class="sb-context-chip verbum">
                    <span class="sb-chip-role">${d.danish} <span class="chip-trans">(${d.translation})</span></span>
                    <span>${e.verbum}</span>
                </div>
                <div class="sb-context-chip sted">
                    <span class="sb-chip-role">${c.danish} <span class="chip-trans">(${c.translation})</span></span>
                    <span>${e.sted}</span>
                </div>
            </div>
        `,y.appendChild(g);const p=document.createElement("div");p.className="sb-question-box",p.innerHTML=`
            <div style="font-size: 0.92rem; color: #38bdf8; font-weight: 800; text-transform: uppercase; margin-bottom: 0.35rem; letter-spacing: 0.5px;">
                Spørgsmål 3: ${l.danish} <span style="opacity: 0.85; font-weight: 600; text-transform: none;">(${l.translation})</span> – Genstand / Objekt
            </div>
            <div class="sb-question-text">
                ${e.questionPrompt}
                ${f?`<div style="font-size: 0.92rem; opacity: 0.88; font-weight: normal; margin-top: 0.25rem; color: #bae6fd;">(${f})</div>`:""}
            </div>
        `,y.appendChild(p);const m=document.createElement("div");m.className="sb-options-grid";const u=[e.targetWord,...e.distractors].sort(()=>Math.random()-.5),v=document.createElement("div");v.className="sb-puzzle-section",v.style.display="none",u.forEach(k=>{const h=document.createElement("button");h.className="sb-option-btn",h.textContent=k,h.onclick=()=>{h.classList.contains("correct")||(k===e.targetWord?(h.classList.add("correct"),m.querySelectorAll(".sb-option-btn").forEach(_=>{_!==h&&(_.style.opacity="0.4"),_.style.pointerEvents="none"}),w(k),Fe(v,e),v.style.display="block",v.scrollIntoView({behavior:"smooth",block:"nearest"})):(h.classList.add("incorrect"),w("Nej, prøv igen"),setTimeout(()=>h.classList.remove("incorrect"),600)))},m.appendChild(h)}),y.appendChild(m),y.appendChild(v)}function Fe(e,n){const a=q();e.innerHTML=`
            <div class="sb-puzzle-title" style="display: flex; align-items: center; gap: 0.5rem;">
                <span>${b("puzzle","",{size:20})}</span>
                <span>Trin 2: Puslespillet – Saml hele sætningen!</span>
            </div>
            <div class="sb-puzzle-desc">
                Klik på brikkerne i den rigtige danske ordstilling: <strong>1. Hvem ➔ 2. Handling ➔ 3. Hvilken ting ➔ 4. Hvor</strong>.
            </div>

            <!-- 4 Slots -->
            <div class="sb-puzzle-slots" id="natur-puzzle-slots">
                <div class="sb-puzzle-slot slot-0" data-idx="0">
                    ${ee(0,a)}
                </div>
                <div class="sb-puzzle-slot slot-1" data-idx="1">
                    ${ee(1,a)}
                </div>
                <div class="sb-puzzle-slot slot-2" data-idx="2">
                    ${ee(2,a)}
                </div>
                <div class="sb-puzzle-slot slot-3" data-idx="3">
                    ${ee(3,a)}
                </div>
            </div>

            <!-- Bank of chips -->
            <div class="sb-puzzle-bank" id="natur-puzzle-bank"></div>

            <!-- Feedback -->
            <div class="sb-feedback-box" id="natur-puzzle-feedback"></div>
        `;const o=[n.subjekt,n.verbum,n.targetWord,n.sted],i=[...o].sort(()=>Math.random()-.5);let s=[null,null,null,null];const d=e.querySelector("#natur-puzzle-slots"),l=e.querySelector("#natur-puzzle-bank"),c=e.querySelector("#natur-puzzle-feedback");function t(){d.querySelectorAll(".sb-puzzle-slot").forEach((p,m)=>{const u=s[m],v=J(m,a);u?(p.className=`sb-puzzle-slot filled slot-${m}`,p.innerHTML=Re(u,v.role),p.onclick=()=>{s[m]=null,t()}):(p.className=`sb-puzzle-slot slot-${m}`,p.innerHTML=ee(m,a),p.onclick=null)}),l.innerHTML="";const g={};s.filter(Boolean).forEach(p=>g[p]=(g[p]||0)+1),i.forEach(p=>{const m=document.createElement("button");m.className="sb-puzzle-chip",m.textContent=p,(g[p]||0)>0?(m.classList.add("placed"),g[p]--):m.onclick=()=>{const v=s.indexOf(null);v!==-1&&(s[v]=p,w(p),t())},l.appendChild(m)}),s.includes(null)?c.innerHTML="":f()}function f(){const g=s.every((m,u)=>m===o[u]),p=`${s[0]} ${s[1]} ${s[2]} ${s[3]}.`;g?(Le.add(E),w(p),c.innerHTML=`
                    <div class="sb-feedback-msg success" style="display: inline-flex; align-items: center; gap: 0.5rem;">
                        <span>${b("check","",{size:18})}</span>
                        <span>Fantastisk! "<strong>${p}</strong>"</span>
                    </div>
                    <div style="color: var(--by-text-muted, #a7f3d0); font-size: 0.95rem; margin-bottom: 0.8rem; display: flex; align-items: center; justify-content: center; gap: 0.4rem;">
                        <span>${b("lightbulb","",{size:16})}</span>
                        <span>${n.pedagogyNote}</span>
                    </div>
                    <div class="sb-action-row">
                        <button class="sb-listen-btn" id="natur-listen-full">
                            <span>${b("volume","",{size:16})}</span> <span>Hør sætningen igen</span>
                        </button>
                        <button class="sb-action-btn" id="natur-next-btn">
                            ${E<Z.length-1?"Næste opgave ➔":"Start forfra ➔"}
                        </button>
                    </div>
                `,c.querySelector("#natur-listen-full").onclick=()=>w(p),c.querySelector("#natur-next-btn").onclick=()=>{E=(E+1)%Z.length,ze()}):(c.innerHTML=`
                    <div class="sb-feedback-msg error">
                        ✗ Rækkefølgen er ikke helt rigtig.
                    </div>
                    <div style="color: var(--by-text-muted, #a7f3d0); font-size: 0.95rem; margin-bottom: 0.6rem;">
                        Husk rækkefølgen på dansk: 1. Hvem (Subjekt) ➔ 2. Handling (Verbum) ➔ 3. Hvilken ting (Objekt) ➔ 4. Hvor (Sted).
                    </div>
                    <button class="sb-action-btn" id="natur-retry-btn" style="background: #475569;">
                        Nulstil brikker
                    </button>
                `,c.querySelector("#natur-retry-btn").onclick=()=>{s=[null,null,null,null],t()})}t()}Me(),ze(),ue.appendChild(Q),N.appendChild(ue);const Be=te&&(te.subPath||te.activeTab||te.tab)||"tab_vrimmel";ye(Be),W.appendChild($)}export{Ye as renderNaturFritidView};
