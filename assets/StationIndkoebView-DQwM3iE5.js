import{h as r,g as F,a as Le,C as Re,D as Ve,E as Ie,F as Ke}from"./translations-bundle-D79NwlJG.js";import{s as xe}from"./shuffle-X2-kEKJo.js";import{g as ee,r as te,a as We}from"./puzzle_slot_hints-B75U4nRH.js";import{r as b}from"./designSystemIcons-BbycS5p3.js";function I(K){return K?K.replace(/^[\s\p{Emoji}\uFE0F]+/u,"").trim():""}function Xe(K,je,re={}){K.innerHTML="";const $=document.createElement("div");$.className="view-container station-vrimmel-view";const ye=document.createElement("div");ye.className="top-bar";const ne=document.createElement("button");ne.className="back-btn",ne.innerHTML=`← ${r("back")}`,ne.onclick=()=>je("top100_substantiver"),ye.appendChild(ne),$.appendChild(ye);function w(e){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const n=new SpeechSynthesisUtterance(e);n.lang="da-DK",n.rate=.9,window.speechSynthesis.speak(n)}const _e=document.createElement("style");_e.textContent=`
        .station-vrimmel-view {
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
        .station-vrimmel-view .ds-icon-emoji {
            display: none !important;
        }
        .station-vrimmel-view .ds-icon-svg {
            display: inline-flex !important;
            align-items: center;
            justify-content: center;
            vertical-align: -0.15em;
            color: currentColor;
        }
        .station-vrimmel-view .ds-icon-svg svg {
            display: inline-block;
            vertical-align: middle;
            stroke: currentColor;
        }

        .station-hero-header {
            text-align: center;
            margin-bottom: 2rem;
        }
        .station-hero-header h1 {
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
        .station-hero-header p {
            color: #FFFFFF !important;
            font-size: 1.1rem;
            max-width: 780px;
            margin: 0 auto;
            line-height: 1.5;
            opacity: 0.95;
        }

        /* Tabs Navigation */
        .station-tabs {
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
        .station-tab-btn {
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
        .station-tab-btn:hover {
            color: white;
            background: var(--by-surface-hover, #0c4f24);
        }
        .station-tab-btn.active {
            background: var(--by-primary, #22c55e);
            color: #02220e;
            font-weight: 800;
            box-shadow: 0 4px 14px rgba(34, 197, 94, 0.4);
        }

        /* Panels */
        .station-panel {
            display: none;
            animation: fadeIn 0.3s ease;
        }
        .station-panel.active {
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
            border-color: #f59e0b;
            color: #0f172a;
            background: #f59e0b;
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

        /* Løsning 1: Højkontrast solide slots */
        .sb-puzzle-slot.filled {
            border-style: solid !important;
            color: #FFFFFF !important;
        }
        .sb-puzzle-slot.filled.slot-0,
        .sb-puzzle-slot.filled.slot-2 {
            background: linear-gradient(135deg, #16a34a, #15803d) !important;
            border-color: #86efac !important;
            box-shadow: 0 4px 16px rgba(22, 163, 74, 0.5) !important;
        }
        .sb-puzzle-slot.filled.slot-1 {
            background: linear-gradient(135deg, #dc2626, #b91c1c) !important;
            border-color: #fca5a5 !important;
            box-shadow: 0 4px 16px rgba(220, 38, 38, 0.5) !important;
        }
        .sb-puzzle-slot.filled.slot-3 {
            background: linear-gradient(135deg, #0284c7, #0369a1) !important;
            border-color: #93c5fd !important;
            box-shadow: 0 4px 16px rgba(2, 132, 199, 0.5) !important;
        }
        .sb-puzzle-slot.filled .sb-puzzle-slot-role {
            color: #FFFFFF !important;
            opacity: 0.9 !important;
        }
        .sb-puzzle-slot.filled .sb-puzzle-slot-text {
            color: #FFFFFF !important;
            font-weight: 800 !important;
        }
        .sb-puzzle-slot.filled .slot-remove {
            position: absolute;
            top: 6px;
            right: 8px;
            font-size: 0.85rem;
            color: #FFFFFF;
            transition: color 0.2s;
        }
        .sb-puzzle-slot.filled:hover .slot-remove {
            color: #fca5a5;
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
            border: 1px solid var(--by-border, #136832);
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
            background: var(--by-surface-hover, #0c4f24);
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
            display: flex;
            align-items: center;
            gap: 0.4rem;
        }
        .sb-action-btn:hover {
            background: #4ade80;
            transform: translateY(-2px);
        }
    `,$.appendChild(_e);const he=document.createElement("div");he.className="station-hero-header";const Fe=I(r("station_hero_title"))||"Stationen, indkøb og tiden";he.innerHTML=`
        <h1><span class="station-hero-icon">${b("clock","",{size:30})}</span> <span>${Fe}</span></h1>
        <p>${r("station_hero_desc")}</p>
    `,$.appendChild(he);const oe=document.createElement("div");oe.className="station-tabs";const Me=[{id:"tab_vrimmel",label:r("tab_label_vrimmel"),icon:b("search","",{size:16})},{id:"tab_detektiv",label:r("tab_label_detektiv"),icon:b("eye","",{size:16})},{id:"tab_historie",label:r("tab_label_historie"),icon:b("thought","",{size:16})},{id:"tab_kontekst",label:r("tab_label_kontekst"),icon:b("layers","",{size:16})},{id:"tab_saetning",label:r("tab_label_saetning"),icon:b("edit","",{size:16})}];let Ee="tab_vrimmel";Me.forEach(e=>{const n=document.createElement("button");n.className=`station-tab-btn ${e.id===Ee?"active":""}`,n.dataset.tab=e.id,n.innerHTML=`<span>${e.icon}</span> ${e.label}`,n.onclick=()=>ke(e.id),oe.appendChild(n)}),$.appendChild(oe);const H=document.createElement("div");$.appendChild(H);function ke(e){Ee=e;const n=F();history.pushState(null,"","#/"+n+"/station_indkoeb/"+e),oe.querySelectorAll(".station-tab-btn").forEach(a=>{a.classList.toggle("active",a.dataset.tab===e)}),H.querySelectorAll(".station-panel").forEach(a=>{a.classList.toggle("active",a.dataset.panel===e)})}const M=[{word:"en butik",clean:"butik",gender:"en",bestemt:"butikken",flertal:"butikker",x:20,y:12,iconName:"tag",sentence:"Manden handler i en butik."},{word:"en verden",clean:"verden",gender:"en",bestemt:"verdenen",flertal:"verdener",x:6,y:24,iconName:"globe",sentence:"Der er mange lande i verden."},{word:"et land",clean:"land",gender:"et",bestemt:"landet",flertal:"lande",x:9.5,y:23,iconName:"mapPin",sentence:"Danmark er et lille land."},{word:"et år",clean:"år",gender:"et",bestemt:"året",flertal:"år",x:8,y:33,iconName:"clock",sentence:"Et år har tolv måneder."},{word:"en måned",clean:"måned",gender:"en",bestemt:"måneden",flertal:"måneder",x:4.5,y:33,iconName:"clock",sentence:"Maj er en forårsmåned."},{word:"en uge",clean:"uge",gender:"en",bestemt:"ugen",flertal:"uger",x:6,y:39,iconName:"clock",sentence:"En uge har syv dage."},{word:"en dag",clean:"dag",gender:"en",bestemt:"dagen",flertal:"dage",x:6.5,y:36,iconName:"clock",sentence:"Det er tirsdag i dag."},{word:"et brød",clean:"brød",gender:"et",bestemt:"brødet",flertal:"brød",x:6.5,y:81,iconName:"coffee",sentence:"Hun køber et frisk brød."},{word:"en pris",clean:"pris",gender:"en",bestemt:"prisen",flertal:"priser",x:13.5,y:91.5,iconName:"tag",sentence:"Skiltet viser varens pris."},{word:"en mælk",clean:"mælk",gender:"en",bestemt:"mælken",flertal:"mælk",x:15,y:78,iconName:"coffee",sentence:"Hun køber en karton mælk."},{word:"en flaske",clean:"flaske",gender:"en",bestemt:"flasken",flertal:"flasker",x:19.5,y:71,iconName:"coffee",sentence:"Der står en flaske vand."},{word:"et æble",clean:"æble",gender:"et",bestemt:"æblet",flertal:"æbler",x:22.5,y:76,iconName:"tag",sentence:"Drengen spiser et æble."},{word:"en pose",clean:"pose",gender:"en",bestemt:"posen",flertal:"poser",x:29,y:63,iconName:"tag",sentence:"Hun bærer en pose."},{word:"en bus",clean:"bus",gender:"en",bestemt:"bussen",flertal:"busser",x:43.5,y:47,iconName:"compass",sentence:"Bussen kører ind til byen."},{word:"en cykel",clean:"cykel",gender:"en",bestemt:"cyklen",flertal:"cykler",x:53,y:63,iconName:"bicycle",sentence:"En cykel holder ved stationen."},{word:"en time",clean:"time",gender:"en",bestemt:"timen",flertal:"timer",x:48.5,y:15.5,iconName:"clock",sentence:"Toget kører om en time."},{word:"en morgen",clean:"morgen",gender:"en",bestemt:"morgenen",flertal:"morgener",x:57,y:7.5,iconName:"clock",sentence:"Hun rejser tidligt om morgenen."},{word:"en aften",clean:"aften",gender:"en",bestemt:"aftenen",flertal:"aftener",x:66.5,y:7.5,iconName:"clock",sentence:"Toget kører om aftenen."},{word:"en nat",clean:"nat",gender:"en",bestemt:"natten",flertal:"nætter",x:71,y:7.5,iconName:"clock",sentence:"Det er mørkt om natten."},{word:"et tog",clean:"tog",gender:"et",bestemt:"toget",flertal:"tog",x:88,y:46,iconName:"compass",sentence:"Toget holder ved perronen."},{word:"en billet",clean:"billet",gender:"en",bestemt:"billetten",flertal:"billetter",x:81.5,y:76,iconName:"tag",sentence:"Hun viser sin billet."}],W=document.createElement("div");W.className="station-panel active",W.dataset.panel="tab_vrimmel";const O=document.createElement("div");O.className="vrimmel-card";const we=document.createElement("div");we.className="radar-control-bar";const G=document.createElement("button");G.className="pure-image-toggle-btn",I(r("vrimmel_pure_btn"));const $e=e=>{const n=typeof F=="function"&&F()==="en";G.innerHTML=e?`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg><span>${n?"Show markers":"Vis pegefelter"}</span>`:`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg><span>${n?"Hide markers":"Skjul pegefelter"}</span>`};let Y=!1;$e(!1),G.onclick=()=>{Y=!Y,U.classList.toggle("pure-mode",Y),G.classList.toggle("active",Y),$e(Y)},we.appendChild(G),O.appendChild(we);const U=document.createElement("div");U.className="vrimmel-stage";const ae=document.createElement("img");ae.src="assets/station_indkoeb_vrimmel.jpg",ae.alt="Stationen, indkøb og tiden vrimlebillede",ae.className="vrimmel-img",U.appendChild(ae);const S=document.createElement("div");S.className="hotspot-detail-card",S.innerHTML=`
        <div>
            <div class="detail-word-badge badge-en">${r("station_default_badge")}</div>
            <div class="detail-main-word">${r("station_default_title")}</div>
            <div class="detail-forms">${r("station_default_desc")}</div>
        </div>
    `,M.forEach(e=>{const n=document.createElement("div");n.className=`vrimmel-hotspot hotspot-${e.gender}`,n.style.left=`${e.x}%`,n.style.top=`${e.y}%`,n.textContent="?",n.title=e.word,n.onclick=()=>{const a=F(),o=Le[e.word]?.[a]||(a!=="da"?Le[e.word]?.en:null),c=o?.meaning,s=o?.sentence;S.innerHTML=`
                <div style="flex: 1; min-width: 250px;">
                    <div>
                        <span class="badge-substantiv">${r("vrimmel_badge_substantiv")}</span>
                        <span class="detail-word-badge badge-${e.gender}">${e.gender==="en"?r("vrimmel_badge_en"):r("vrimmel_badge_et")}</span>
                    </div>
                    <div class="detail-main-word" style="display: flex; align-items: center; gap: 0.6rem;">
                        <span>${b(e.iconName||"tag","",{size:24})}</span>
                        <span>${e.word}</span>
                        ${c?`<span style="font-size: 1.1rem; color: var(--by-text-muted, #a7f3d0); font-weight: 500; margin-left: 0.5rem;">(${c})</span>`:""}
                    </div>
                    <div class="detail-forms">${r("vrimmel_form_bestemt")} <strong>${e.bestemt}</strong> | ${r("vrimmel_form_flertal")} <strong>${e.flertal}</strong></div>
                    <div class="detail-sentence">"${e.sentence}"</div>
                    ${s?`<div style="font-size: 0.95rem; color: var(--by-text-muted, #a7f3d0); font-style: italic; margin-top: 0.2rem;">"${s}"</div>`:""}
                </div>
                <div style="display: flex; flex-direction: column; gap: 0.6rem; align-items: flex-start;">
                    <div style="display: flex; gap: 0.6rem; flex-wrap: wrap;">
                        <button class="listen-word-btn" id="listen-station-word">
                            <span>${b("volume","",{size:16})}</span> <span>${r("vrimmel_listen_btn")}</span>
                        </button>
                        <button class="mic-speak-btn" id="mic-station-word">
                            <span>${b("mic","",{size:16})}</span> <span>${r("vrimmel_mic_btn")}</span>
                        </button>
                    </div>
                    <div class="speech-feedback-box" id="speech-feedback-station"></div>
                </div>
            `,S.querySelector("#listen-station-word").onclick=()=>{w(e.word)};const d=S.querySelector("#mic-station-word"),i=S.querySelector("#speech-feedback-station"),l=window.SpeechRecognition||window.webkitSpeechRecognition;if(!l)d.onclick=()=>{i.className="speech-feedback-box incorrect",i.textContent=r("vrimmel_mic_unsupported")};else{let t=null,f=!1;d.onclick=()=>{if(f&&t){t.stop();return}try{t=new l,t.lang="da-DK",t.interimResults=!1,t.maxAlternatives=1,t.onstart=()=>{f=!0,d.classList.add("listening"),d.innerHTML=`<span>🔴</span> ${r("vrimmel_mic_listening")}`,i.className="speech-feedback-box listening",i.textContent=`${r("vrimmel_mic_prompt")} "${e.clean}"...`},t.onresult=g=>{const p=g.results[0][0].transcript.toLowerCase().trim(),m=p.replace(/[.,!?]/g,"").trim(),u=e.clean.toLowerCase().trim(),v=e.word.toLowerCase().trim();m===u||m===v||m.split(" ").includes(u)||u.includes(m)?(i.className="speech-feedback-box correct",i.innerHTML=`${r("vrimmel_mic_correct")} <strong>"${p}"</strong> ✓`):(i.className="speech-feedback-box incorrect",i.innerHTML=r("vrimmel_mic_incorrect").replace("{spoken}",p))},t.onerror=g=>{f=!1,d.classList.remove("listening"),d.innerHTML=`<span>🎤</span> ${r("vrimmel_mic_btn")}`,g.error!=="no-speech"&&(i.className="speech-feedback-box incorrect",i.textContent=`Mikrofon: ${g.error}`)},t.onend=()=>{f=!1,d.classList.remove("listening"),d.innerHTML=`<span>🎤</span> ${r("vrimmel_mic_btn")}`},t.start()}catch{i.className="speech-feedback-box incorrect",i.textContent="Kunne ikke starte mikrofonen."}}}w(e.word)},U.appendChild(n)}),O.appendChild(U),O.appendChild(S),W.appendChild(O);const q=document.createElement("div");q.className="sorting-game-box";const B=document.createElement("div");B.className="sorting-header-row";const qe=I(r("sort_station_title"))||"Sorter efter køn (en / et)";B.innerHTML=`
        <div>
            <h3 style="font-size: 1.3rem; margin: 0; display: flex; align-items: center; gap: 0.5rem;">
                <span>${b("layers","",{size:20})}</span>
                <span>${qe}</span>
            </h3>
            <p style="color: var(--by-text-muted, #a7f3d0); margin: 0.2rem 0 0; font-size: 0.95rem;">${r("sort_instruction")}</p>
        </div>
        <div class="sort-progress-badge" id="station-sort-progress">${r("sort_progress_text").replace("{n}",0).replace("{total}",M.length)}</div>
    `,q.appendChild(B);const se=document.createElement("div");se.className="bins-container";const T=document.createElement("div");T.className="sort-bin bin-en",T.innerHTML=`<div class="bin-title bin-title-en">${r("sort_bin_en_title")}</div><div class="bin-items-list" id="bin-station-en"></div>`;const N=document.createElement("div");N.className="sort-bin bin-et",N.innerHTML=`<div class="bin-title bin-title-et">${r("sort_bin_et_title")}</div><div class="bin-items-list" id="bin-station-et"></div>`,se.appendChild(T),se.appendChild(N),q.appendChild(se);const P=document.createElement("div");P.className="words-bank-row";let L=null,ie=0;function He(){P.innerHTML="",M.forEach(e=>{const n=document.createElement("button");n.className="sort-word-chip",n.textContent=e.clean,n.onclick=()=>{L=e,P.querySelectorAll(".sort-word-chip").forEach(a=>a.classList.remove("selected")),n.classList.add("selected")},P.appendChild(n)})}He(),T.onclick=()=>Se("en",T.querySelector("#bin-station-en")),N.onclick=()=>Se("et",N.querySelector("#bin-station-et"));function Se(e,n){if(L)if(L.gender===e){const a=document.createElement("div");a.className="chip-in-bin",a.textContent=`${e} ${L.clean}`,n.appendChild(a),ie++,B.querySelector("#station-sort-progress").textContent=r("sort_progress_text").replace("{n}",ie).replace("{total}",M.length),P.querySelectorAll(".sort-word-chip").forEach(o=>{o.textContent===L.clean&&(o.classList.add("placed"),o.classList.remove("selected"))}),ie===M.length&&(B.querySelector("#station-sort-progress").innerHTML=r("sort_all_complete")),L=null}else{const a=e==="en"?T:N;a.classList.add("bin-shake"),setTimeout(()=>a.classList.remove("bin-shake"),400)}}const X=document.createElement("div");X.style.marginTop="1.2rem",X.style.display="flex",X.style.justifyContent="flex-end";const le=document.createElement("button");le.className="reset-sort-btn";const Be=I(r("sort_reset_btn"))||"Nulstil";le.innerHTML=`<span>${b("refresh","",{size:14})}</span> <span>${Be}</span>`,le.onclick=()=>{ie=0,L=null,T.querySelector("#bin-station-en").innerHTML="",N.querySelector("#bin-station-et").innerHTML="",B.querySelector("#station-sort-progress").textContent=r("sort_progress_text").replace("{n}",0).replace("{total}",M.length),He()},X.appendChild(le),q.appendChild(P),q.appendChild(X),W.appendChild(q),H.appendChild(W);const ce=document.createElement("div");ce.className="station-panel",ce.dataset.panel="tab_detektiv";const de=[{title:"Find 3 madvarer i butikken",targetCount:3,options:[{text:"et brød",correct:!0},{text:"et tog",correct:!1},{text:"en mælk",correct:!0},{text:"en cykel",correct:!1},{text:"et æble",correct:!0},{text:"en nat",correct:!1}]},{title:"Find 3 transportmidler på stationen",targetCount:3,options:[{text:"et tog",correct:!0},{text:"et brød",correct:!1},{text:"en bus",correct:!0},{text:"en flaske",correct:!1},{text:"en cykel",correct:!0},{text:"et år",correct:!1}]},{title:"Find 3 tider på døgnet",targetCount:3,options:[{text:"en morgen",correct:!0},{text:"en pose",correct:!1},{text:"en aften",correct:!0},{text:"en nat",correct:!0},{text:"en butik",correct:!1},{text:"en pris",correct:!1}]},{title:"Find 3 ord fra kalenderen",targetCount:3,options:[{text:"et år",correct:!0},{text:"en billet",correct:!1},{text:"en måned",correct:!0},{text:"en uge",correct:!0},{text:"en mælk",correct:!1},{text:"et æble",correct:!1}]},{title:"Find 3 ting man pakker eller bærer varer i",targetCount:3,options:[{text:"en pose",correct:!0},{text:"et tog",correct:!1},{text:"en flaske",correct:!0},{text:"et år",correct:!1},{text:"et brød",correct:!0},{text:"en verden",correct:!1}]},{title:"Find 3 ord om rejse og billetter",targetCount:3,options:[{text:"en billet",correct:!0},{text:"en mælk",correct:!1},{text:"en cykel",correct:!0},{text:"en aften",correct:!1},{text:"en bus",correct:!0},{text:"et æble",correct:!1}]},{title:"Find 3 ord om geografi og samfund",targetCount:3,options:[{text:"en verden",correct:!0},{text:"et minut",correct:!1},{text:"et land",correct:!0},{text:"en mælk",correct:!1},{text:"en butik",correct:!0},{text:"en nat",correct:!1}]},{title:"Find 3 ord om priser og tidsenheder",targetCount:3,options:[{text:"en pris",correct:!0},{text:"en flaske",correct:!1},{text:"en time",correct:!0},{text:"en bus",correct:!1},{text:"en uge",correct:!0},{text:"et brød",correct:!1}]}];let Q=0;const D=document.createElement("div");D.className="mission-card";function Te(){D.innerHTML="";const e=de[Q];let n=0;const a=document.createElement("div");a.className="mission-header",a.innerHTML=`
            <div class="mission-badge" style="display: inline-flex; align-items: center; gap: 0.4rem;">
                <span>${b("eye","",{size:14})}</span>
                <span>${r("tab_label_detektiv")} ${Q+1} / ${de.length}</span>
            </div>
            <div style="font-size: 1.6rem; font-weight: 800; color: white; margin-bottom: 0.4rem;">${e.title}</div>
            <div style="font-size: 0.95rem; color: var(--by-text-muted, #a7f3d0);">${r("station_detektiv_count_prompt")}</div>
        `,D.appendChild(a);const o=document.createElement("div");o.className="clues-grid";const c=document.createElement("div");c.style.textAlign="center",c.style.minHeight="50px",c.style.marginTop="1rem",xe(e.options).forEach(s=>{const d=document.createElement("button");d.className="clue-btn",d.innerHTML=`<span>${s.text}</span>`,d.onclick=()=>{if(!(d.classList.contains("selected-correct")||d.classList.contains("selected-wrong")))if(s.correct)if(d.classList.add("selected-correct"),n++,n===e.targetCount){const i=I(r("station_detektiv_next"))||"Næste opgave",l=I(r("station_detektiv_restart"))||"Start forfra";c.innerHTML=`
                            <div style="color: #4ade80; font-size: 1.3rem; font-weight: 800; margin-bottom: 0.8rem; display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
                                <span>${b("check","",{size:18})}</span>
                                <span>Rigtigt svaret! ${r("station_detektiv_complete")}</span>
                            </div>
                            <button class="mission-next-btn" id="next-station-mission">
                                ${Q<de.length-1?i:l}
                            </button>
                        `,c.querySelector("#next-station-mission").onclick=()=>{Q=(Q+1)%de.length,Te()}}else c.innerHTML=`
                            <div style="color: #4ade80; font-size: 1.1rem; font-weight: 700; margin-bottom: 0.8rem; display: flex; align-items: center; justify-content: center; gap: 0.4rem;">
                                <span>${b("check","",{size:16})}</span>
                                <span>Rigtigt svaret! (${n} af ${e.targetCount})</span>
                            </div>
                        `;else d.classList.add("selected-wrong"),c.innerHTML=`
                        <div style="color: #f87171; font-size: 1.1rem; font-weight: 700; margin-bottom: 0.8rem;">
                            ✗ ${r("top100_wrong_try_again")}
                        </div>
                    `,setTimeout(()=>d.classList.remove("selected-wrong"),800)},o.appendChild(d)}),D.appendChild(o),D.appendChild(c)}Te(),ce.appendChild(D),H.appendChild(ce);const pe=document.createElement("div");pe.className="station-panel",pe.dataset.panel="tab_historie";const me=[{title:"1. Toget er forsinket",fullStoryText:"Kvinden venter på et tog. Toget er forsinket. Hun har et problem. Hun tager bussen med sin billet.",steps:[{q:"1. Hvad venter kvinden på?",options:[{text:"Et tog",correct:!0},{text:"En seng",correct:!1},{text:"Et træ",correct:!1}]},{q:"2. Hvad sker der med tiden?",options:[{text:"En fest",correct:!1},{text:"Toget er forsinket",correct:!0},{text:"En blomst",correct:!1}]},{q:"3. Hvad har hun nu?",options:[{text:"Et problem",correct:!0},{text:"En gave",correct:!1},{text:"Et æble",correct:!1}]},{q:"4. Hvad gør hun?",options:[{text:"Hun sover på perronen",correct:!1},{text:"Hun tager bussen med sin billet",correct:!0}]}]},{title:"2. En tur i butikken",fullStoryText:"Manden handler i en butik. Han køber mælk og brød. Skiltet viser varens pris. Kunden lægger maden i en pose.",steps:[{q:"1. Hvor handler manden?",options:[{text:"I en butik",correct:!0},{text:"I skoven",correct:!1},{text:"På stranden",correct:!1}]},{q:"2. Hvad køber han?",options:[{text:"En cykel",correct:!1},{text:"Mælk og brød",correct:!0},{text:"En seng",correct:!1}]},{q:"3. Hvad viser skiltet?",options:[{text:"Varens pris",correct:!0},{text:"Et tog",correct:!1},{text:"En sang",correct:!1}]},{q:"4. Hvor lægger kunden maden?",options:[{text:"På gulvet",correct:!1},{text:"I en pose",correct:!0},{text:"I lommen",correct:!1}]}]},{title:"3. Morgentoget på arbejde",fullStoryText:"Hun rejser tidligt om morgenen. Cyklen står ved stationen. Hun viser sin billet. Toget kører til tiden.",steps:[{q:"1. Hvornår rejser hun?",options:[{text:"Tidligt om morgenen",correct:!0},{text:"Midt om natten",correct:!1},{text:"Aldrig",correct:!1}]},{q:"2. Hvor står cyklen?",options:[{text:"I stuen",correct:!1},{text:"Ved stationen",correct:!0},{text:"I vandet",correct:!1}]},{q:"3. Hvad viser hun?",options:[{text:"Sin billet",correct:!0},{text:"Et æble",correct:!1},{text:"En sko",correct:!1}]},{q:"4. Hvad gør toget?",options:[{text:"Toget stopper for altid",correct:!1},{text:"Toget kører til tiden",correct:!0},{text:"Toget sover",correct:!1}]}]},{title:"4. Planlæg en tur",fullStoryText:"Det er tirsdag i dag. Maj er en forårsmåned. Familien vil rejse rundt i Danmark. Toget kører om en time.",steps:[{q:"1. Hvilken dag er det?",options:[{text:"Det er tirsdag i dag",correct:!0},{text:"Det er jul",correct:!1},{text:"Det er nat",correct:!1}]},{q:"2. Hvilken måned rejser de i?",options:[{text:"December er kold",correct:!1},{text:"Maj er en forårsmåned",correct:!0},{text:"Natten er lang",correct:!1}]},{q:"3. Hvor vil de rejse hen?",options:[{text:"Rundt i Danmark",correct:!0},{text:"Til månen",correct:!1},{text:"I kælderen",correct:!1}]},{q:"4. Hvornår kører toget?",options:[{text:"Toget kørte for et år siden",correct:!1},{text:"Toget kører om en time",correct:!0},{text:"Aldrig",correct:!1}]}]}];let A=0;const z=document.createElement("div");z.className="story-container";function ze(){z.innerHTML="";const e=me[A],n=document.createElement("div");n.className="story-nav-pills",me.forEach((i,l)=>{const t=document.createElement("button");t.className=`story-nav-btn ${l===A?"active":""}`,t.textContent=`Historie ${l+1}`,t.onclick=()=>{A=l,ze()},n.appendChild(t)}),z.appendChild(n);const a=document.createElement("h2");a.style.fontSize="1.8rem",a.style.marginBottom="0.4rem",a.style.textAlign="center",a.textContent=e.title,z.appendChild(a);const o=document.createElement("p");o.style.color="var(--by-text-muted, #a7f3d0)",o.style.textAlign="center",o.style.marginBottom="1.8rem",o.textContent="Vælg det rigtige ord for at bygge historien:",z.appendChild(o);const c=document.createElement("div");c.className="story-steps-list",e.steps.forEach((i,l)=>{const t=document.createElement("div");t.className=`story-step-card ${l===0?"active-step":""}`,t.id=`station-step-${l}`,l>0&&(t.style.opacity="0.35",t.style.pointerEvents="none");const f=document.createElement("h4");f.style.marginBottom="0.6rem",f.textContent=i.q,t.appendChild(f);const g=document.createElement("div");g.className="story-options-row";const p=document.createElement("div");p.className="story-step-feedback",xe(i.options).forEach(m=>{const u=document.createElement("button");u.className="story-opt-btn",u.textContent=m.text,u.onclick=()=>{if(m.correct){u.classList.add("correct"),p.innerHTML=`<div style="color: #4ade80; font-weight: 700; margin-top: 0.6rem; display: flex; align-items: center; gap: 0.4rem;"><span>${b("check","",{size:16})}</span> <span>Rigtigt svaret!</span></div>`,g.querySelectorAll(".story-opt-btn").forEach(k=>{k.style.pointerEvents="none"});const v=c.querySelector(`#station-step-${l+1}`);if(v)v.style.opacity="1",v.style.pointerEvents="auto",v.classList.add("active-step");else{const k=z.querySelector("#station-story-complete-box");k&&(k.style.display="block",k.scrollIntoView({behavior:"smooth",block:"nearest"}))}}else u.classList.add("wrong"),p.innerHTML=`<div style="color: #f87171; font-weight: 700; margin-top: 0.6rem;">✗ ${r("top100_wrong_try_again")}</div>`,setTimeout(()=>u.classList.remove("wrong"),700)},g.appendChild(u)}),t.appendChild(g),t.appendChild(p),c.appendChild(t)}),z.appendChild(c);const s=document.createElement("div");s.id="station-story-complete-box",s.className="story-explanation-box",s.style.display="none";const d=A===me.length-1;s.innerHTML=`
            <div style="font-size: 1.25rem; font-weight: 800; margin-bottom: 0.5rem; display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
                <span>${b("check","",{size:24})}</span>
                <span>Flot klaret! Du har gennemført historien.</span>
            </div>
            <div style="display: flex; gap: 0.8rem; justify-content: center; flex-wrap: wrap; margin-top: 1rem;">
                <button class="story-opt-btn" id="btn-next-station-story" style="background: var(--by-primary, #22c55e); color: #02220e; font-weight: 800;">
                    ${d?"Start forfra ➔":"Gå til næste historie ➔"}
                </button>
            </div>
        `,z.appendChild(s),s.querySelector("#btn-next-station-story").onclick=()=>{A=(A+1)%me.length,ze()}}ze(),pe.appendChild(z),H.appendChild(pe);const be=document.createElement("div");be.className="station-panel",be.dataset.panel="tab_kontekst";const ge=[{type:"find_overemne",subwords:["en dag","en time","en uge"],question:"Hvilket overemne passer til disse underemner?",options:[{text:"Tid",correct:!0},{text:"Kæledyr",correct:!1},{text:"Møbler",correct:!1}]},{type:"find_overemne",subwords:["et tog","en bus","en billet"],question:"Hvilket overemne passer til disse underemner?",options:[{text:"Offentlig transport",correct:!0},{text:"Kroppen",correct:!1},{text:"Vejret",correct:!1}]},{type:"find_underemner",overemne:"Indkøb i butikken",targetCount:3,question:"Vælg de 3 underemner, der passer til overemnet:",options:[{text:"en butik",correct:!0},{text:"en pose",correct:!0},{text:"en vare",correct:!0},{text:"et træ",correct:!1},{text:"en seng",correct:!1},{text:"en skov",correct:!1}]},{type:"find_underemner",overemne:"Årets tidspunkter",targetCount:3,question:"Vælg de 3 underemner, der passer til overemnet:",options:[{text:"et minut",correct:!0},{text:"en måned",correct:!0},{text:"et år",correct:!0},{text:"en cykel",correct:!1},{text:"en kop",correct:!1},{text:"en hund",correct:!1}]},{type:"find_overemne",subwords:["en morgen","en aften","en nat"],question:"Hvilket overemne passer til disse underemner?",options:[{text:"Døgnets tider",correct:!0},{text:"Møbler",correct:!1},{text:"Kroppen",correct:!1}]},{type:"find_overemne",subwords:["en verden","et land","en by"],question:"Hvilket overemne passer til disse underemner?",options:[{text:"Geografi og verden",correct:!0},{text:"Mad",correct:!1},{text:"Teknologi",correct:!1}]},{type:"find_underemner",overemne:"Dagligvarer i kurven",targetCount:3,question:"Vælg de 3 underemner, der passer til overemnet:",options:[{text:"en mælk",correct:!0},{text:"et brød",correct:!0},{text:"et æble",correct:!0},{text:"et tog",correct:!1},{text:"en cykel",correct:!1},{text:"et land",correct:!1}]},{type:"find_underemner",overemne:"Rejse og transport",targetCount:3,question:"Vælg de 3 underemner, der passer til overemnet:",options:[{text:"en cykel",correct:!0},{text:"en billet",correct:!0},{text:"en bus",correct:!0},{text:"en flaske",correct:!1},{text:"en seng",correct:!1},{text:"et ur",correct:!1}]}];let j=0;const x=document.createElement("div");x.className="category-card";function ue(){if(x.innerHTML="",j>=ge.length){x.innerHTML=`
                <div style="font-size: 2.8rem; margin-bottom: 0.6rem;">${b("trophy","",{size:36})}</div>
                <h2 style="font-size: 1.8rem; color: #4ade80; margin-bottom: 0.6rem;">${r("top100_category_complete_title")}</h2>
                <p style="color: var(--by-text-muted, #a7f3d0); font-size: 1.05rem; margin-bottom: 1.6rem;">
                    ${r("top100_category_complete_desc")}
                </p>
                <div style="display: flex; gap: 0.8rem; justify-content: center; flex-wrap: wrap;">
                    <button class="mission-next-btn" id="restart-station-category-btn" style="background: #475569; color: white;">
                        ${r("top100_start_over_btn")}
                    </button>
                    <button class="mission-next-btn" id="station-category-next-tab-btn" style="background: #22c55e; color: #0f172a;">
                        ${r("top100_goto_saetning_btn")}
                    </button>
                </div>
            `,x.querySelector("#restart-station-category-btn").onclick=()=>{j=0,ue()},x.querySelector("#station-category-next-tab-btn").onclick=()=>{ke("tab_saetning")};return}const e=ge[j];let n=0;const a=document.createElement("div");if(a.className="category-badge",a.innerHTML=`${b("tag","",{size:14})} <span>${r("top100_task_counter").replace("{current}",j+1).replace("{total}",ge.length)}</span>`,x.appendChild(a),e.type==="find_overemne"){const o=document.createElement("h3");o.style.fontSize="1.35rem",o.style.color="var(--by-text-muted, #a7f3d0)",o.style.margin="0.3rem 0 0.8rem",o.textContent=r("top100_underemner_label"),x.appendChild(o);const c=document.createElement("div");c.className="category-subwords-row",e.subwords.forEach(l=>{const t=document.createElement("span");t.className="category-word-chip",t.textContent=l,c.appendChild(t)}),x.appendChild(c);const s=document.createElement("div");s.style.fontSize="1.25rem",s.style.fontWeight="800",s.style.color="#f8fafc",s.style.marginBottom="1.2rem",s.textContent=r("top100_q_find_overemne"),x.appendChild(s);const d=document.createElement("div");d.className="category-options-grid";const i=document.createElement("div");i.style.marginTop="1.2rem",xe(e.options).forEach(l=>{const t=document.createElement("button");t.className="category-opt-btn",t.textContent=l.text,t.onclick=()=>{if(l.correct){t.classList.add("selected-correct"),d.querySelectorAll(".category-opt-btn").forEach(g=>g.style.pointerEvents="none");const f=r("top100_correct_overemne_prefix").replace(/^[\s\p{Emoji}\uFE0F]+/u,"").trim();i.innerHTML=`
                            <div style="color: #4ade80; font-size: 1.2rem; font-weight: 800; margin-bottom: 0.8rem; display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
                                <span>${b("check","",{size:20})}</span>
                                <span>${f} ${l.text}</span>
                            </div>
                            <button class="mission-next-btn" id="next-category-btn">${r("top100_next_task_btn")}</button>
                        `,i.querySelector("#next-category-btn").onclick=()=>{j++,ue()}}else t.classList.add("selected-wrong"),i.innerHTML=`
                            <div style="color: #f87171; font-size: 1.1rem; font-weight: 700; margin-bottom: 0.8rem;">
                                ✗ ${r("top100_wrong_try_again")}
                            </div>
                        `,setTimeout(()=>t.classList.remove("selected-wrong"),700)},d.appendChild(t)}),x.appendChild(d),x.appendChild(i)}else{const o=document.createElement("div");o.style.fontSize="0.95rem",o.style.color="#94a3b8",o.style.textTransform="uppercase",o.style.letterSpacing="0.5px",o.textContent=r("top100_overemne_label"),x.appendChild(o);const c=document.createElement("h2");c.style.fontSize="1.8rem",c.style.color="#38bdf8",c.style.margin="0.3rem 0 0.8rem",c.textContent=e.overemne,x.appendChild(c);const s=document.createElement("p");s.style.color="var(--by-text-muted, #a7f3d0)",s.style.fontSize="1.05rem",s.style.marginBottom="1.2rem",s.textContent=r("top100_q_find_underemner"),x.appendChild(s);const d=document.createElement("div");d.className="category-options-grid";const i=document.createElement("div");i.style.marginTop="1.2rem",xe(e.options).forEach(l=>{const t=document.createElement("button");t.className="category-opt-btn",t.textContent=l.text,t.onclick=()=>{if(!(t.classList.contains("selected-correct")||t.classList.contains("selected-wrong")))if(l.correct)if(t.classList.add("selected-correct"),n++,n===e.targetCount){const f=r("top100_correct_all_underemner").replace(/^[\s\p{Emoji}\uFE0F]+/u,"").trim();i.innerHTML=`
                                <div style="color: #4ade80; font-size: 1.2rem; font-weight: 800; margin-bottom: 0.8rem; display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
                                    <span>${b("check","",{size:20})}</span>
                                    <span>${f}</span>
                                </div>
                                <button class="mission-next-btn" id="next-category-btn">
                                    ${j<ge.length-1?r("top100_next_task_btn"):r("top100_see_result_btn")}
                                </button>
                            `,i.querySelector("#next-category-btn").onclick=()=>{j++,ue()}}else i.innerHTML=`
                                <div style="color: #4ade80; font-size: 1.1rem; font-weight: 700; margin-bottom: 0.8rem; display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
                                    <span>${b("check","",{size:16})}</span>
                                    <span>Rigtigt svaret! (${n} af ${e.targetCount})</span>
                                </div>
                            `;else t.classList.add("selected-wrong"),i.innerHTML=`
                            <div style="color: #f87171; font-size: 1.1rem; font-weight: 700; margin-bottom: 0.8rem;">
                                ✗ ${r("top100_wrong_try_again")}
                            </div>
                        `,setTimeout(()=>t.classList.remove("selected-wrong"),700)},d.appendChild(t)}),x.appendChild(d),x.appendChild(i)}}ue(),be.appendChild(x),H.appendChild(be);const fe=document.createElement("div");fe.className="station-panel",fe.dataset.panel="tab_saetning";const Z=document.createElement("div");Z.className="sentence-builder-card";const ve=document.createElement("div");ve.className="sb-sub-nav";const R=document.createElement("button");R.className="sb-sub-btn active",R.innerHTML=`<span>${b("edit","",{size:16})}</span> <span>1. Udforsk & byg selv</span>`;const V=document.createElement("button");V.className="sb-sub-btn",V.innerHTML=`<span>${b("puzzle","",{size:16})}</span> <span>2. Opgave & puslespil</span>`,ve.appendChild(R),ve.appendChild(V),Z.appendChild(ve);const C=document.createElement("div");C.className="sb-free-container";const h=document.createElement("div");h.className="sb-challenge-container",h.style.display="none",Z.appendChild(C),Z.appendChild(h),R.onclick=()=>{R.classList.add("active"),V.classList.remove("active"),C.style.display="block",h.style.display="none"},V.onclick=()=>{V.classList.add("active"),R.classList.remove("active"),C.style.display="none",h.style.display="block"};function Pe(){const e=F(),n=Re(e);C.innerHTML=`
            <div style="text-align: center; margin-bottom: 1.5rem;">
                <h3 style="font-size: 1.7rem; color: white; margin-bottom: 0.4rem;">Byg dine egne sætninger om stationen og indkøb</h3>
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

            <div id="free-builder-rows-station"></div>

            <!-- Live Output Sentence -->
            <div class="sb-live-box">
                <div class="sb-live-label">Din samlede sætning</div>
                <div class="sb-live-sentence" id="free-live-sentence-station"></div>
                <button class="sb-listen-btn" id="free-listen-btn-station">
                    <span>${b("volume","",{size:16})}</span> <span>Hør udtale</span>
                </button>
            </div>
        `;const a=[{id:"subjekt",title:"1. Hvem taler vi om?",role:"Subjekt",catClass:"sb-cat-subjekt",badgeClass:"badge-cat-subjekt",iconName:"user",options:["Passageren","Kunden","Manden","Kvinden","Drengen","Barnet","Chaufføren","Turisten"]},{id:"verbum",title:"2. Hvad laver personen / dyret?",role:"Verbum",catClass:"sb-cat-verbum",badgeClass:"badge-cat-verbum",iconName:"zap",options:["køber","viser","venter på","spiser","drikker","bærer","kører i","hælder"]},{id:"objekt",title:"3. Hvilken genstand eller ting?",role:"Objekt (Ting)",catClass:"sb-cat-objekt",badgeClass:"badge-cat-objekt",iconName:"tag",options:["en billet","et frisk brød","et rødt æble","en flaske vand","en liter mælk","en pose","et tog","en bus"]},{id:"sted",title:"4. Hvor sker det?",role:"Sted (Rum)",catClass:"sb-cat-sted",badgeClass:"badge-cat-sted",iconName:"mapPin",options:["på stationen","i butikken","ved perronen","i bussen","ved kassen","i toget","på gaden","ved stoppestedet"]}];let o=["Passageren","viser","en billet","i toget"];const c=C.querySelector("#free-builder-rows-station"),s=C.querySelector("#free-live-sentence-station"),d=C.querySelector("#free-listen-btn-station");function i(){s.innerHTML=`
                <span class="grammar-word word-substantiv">${o[0]}</span>
                <span class="grammar-word word-verbum">${o[1]}</span>
                <span class="grammar-word word-substantiv">${o[2]}</span>
                <span class="grammar-word word-sted">${o[3]}</span>.
            `}d.onclick=()=>{w(`${o[0]} ${o[1]} ${o[2]} ${o[3]}`)},a.forEach((l,t)=>{const f=document.createElement("div");f.className=`sb-category-row ${l.catClass}`;const g=e!=="da"?Ve(l.title,e):"";f.innerHTML=`
                <div class="sb-category-header">
                    <div class="sb-category-title" style="display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap;">
                        <span>${b(l.iconName,"",{size:18})}</span>
                        <span>${l.title}</span>
                        ${g?`<span class="sb-cat-trans" style="font-size: 0.88rem; opacity: 0.85; font-weight: normal; color: #a7f3d0;">(${g})</span>`:""}
                    </div>
                    <span class="sb-category-badge ${l.badgeClass}">${l.role}</span>
                </div>
                <div class="sb-chips-grid"></div>
            `;const p=f.querySelector(".sb-chips-grid");l.options.forEach(m=>{const u=document.createElement("button");u.className=`sb-chip-btn ${o[t]===m?"selected":""}`,u.textContent=m,u.onclick=()=>{o[t]=m,p.querySelectorAll(".sb-chip-btn").forEach(v=>v.classList.remove("selected")),u.classList.add("selected"),i(),w(m)},p.appendChild(u)}),c.appendChild(f)}),i()}const J=[{context:"Kontrolløren går gennem vognen for at tjekke de rejsende.",subjekt:"Passageren",verbum:"viser",sted:"i toget",questionPrompt:"Hvad viser passageren i toget?",targetWord:"en billet",distractors:["en cykel","et æble","et land"],pedagogyNote:"Man skal altid have gyldig billet for at køre med toget."},{context:"Det dufter dejligt af nybagte varer ved bagerdisken.",subjekt:"Kunden",verbum:"køber",sted:"i butikken",questionPrompt:"Hvad køber kunden i butikken?",targetWord:"et frisk brød",distractors:["en bus","en time","en billet"],pedagogyNote:"Man kan købe varmt og frisk brød hos bageren i butikken."},{context:"Han sidder og hviler sig efter en lang gåtur i byen.",subjekt:"Drengen",verbum:"spiser",sted:"på bænken",questionPrompt:"Hvad spiser drengen på bænken?",targetWord:"et rødt æble",distractors:["en flaske","et tog","en verden"],pedagogyNote:"Et saftigt æble er en sund og god snack."},{context:"Rejsende står klar med kufferter på perron 2 og kigger på skærmen.",subjekt:"Pendlere",verbum:"venter på",sted:"ved perronen",questionPrompt:"Hvad venter pendlere på ved perronen?",targetWord:"et tog",distractors:["en mælk","en pose","et brød"],pedagogyNote:"Toget ankommer til tiden og kører videre til næste by."},{context:"Solen bager på den lange togtur mod København.",subjekt:"Kvinden",verbum:"drikker",sted:"på rejsen",questionPrompt:"Hvad drikker kvinden på rejsen?",targetWord:"en flaske vand",distractors:["et tog","en cykel","en pris"],pedagogyNote:"Det er vigtigt at slukke tørsten med en flaske koldt vand."},{context:"Varerne er betalt, og det er tid til at gå hjem og lave mad.",subjekt:"Manden",verbum:"bærer",sted:"fra butikken",questionPrompt:"Hvad bærer manden fra butikken?",targetWord:"en pose",distractors:["en bus","et år","en morgen"],pedagogyNote:"Man pakker sine dagligvarer i en pose ved kassen."},{context:"Den rejsende har fundet stoppestedet og skal ind til rådhuset.",subjekt:"Turisten",verbum:"kører i",sted:"ind til byen",questionPrompt:"Hvad kører turisten i ind til byen?",targetWord:"en bus",distractors:["en mælk","et brød","en aften"],pedagogyNote:"Bussen er et praktisk transportmiddel i byen."},{context:"Morgenmaden er serveret på bordet inden skole og arbejde.",subjekt:"Pigen",verbum:"hælder",sted:"i glasset",questionPrompt:"Hvad hælder pigen i glasset?",targetWord:"en liter mælk",distractors:["en cykel","et tog","en billet"],pedagogyNote:"Mælk er hvid og god at drikke til havregrynene."}];let _=0;const Ne=new Set;function Ce(){h.innerHTML="";const e=J[_],n=document.createElement("div");n.className="sb-task-header";const a=document.createElement("div");a.innerHTML=`
            <div style="font-size: 0.85rem; color: #f59e0b; font-weight: 800; text-transform: uppercase;">
                Udfordring ${_+1} af ${J.length}
            </div>
            <h3 style="font-size: 1.5rem; color: white; margin: 0.2rem 0;">Find tingen & saml puslespillet</h3>
        `,n.appendChild(a);const o=document.createElement("div");o.className="sb-task-pills",J.forEach((k,y)=>{const E=document.createElement("div");E.className=`sb-task-pill ${y===_?"active":""} ${Ne.has(y)?"done":""}`,E.textContent=y+1,E.onclick=()=>{_=y,Ce()},o.appendChild(E)}),n.appendChild(o),h.appendChild(n);const c=F(),s=ee(0,c),d=ee(1,c),i=ee(2,c),l=ee(3,c),t=c!=="da"?Ie(e.context,c):"",f=c!=="da"?Ke(e.questionPrompt,c):"",g=document.createElement("div");g.className="sb-context-card",g.innerHTML=`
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
                    <span class="sb-chip-role">${l.danish} <span class="chip-trans">(${l.translation})</span></span>
                    <span>${e.sted}</span>
                </div>
            </div>
        `,h.appendChild(g);const p=document.createElement("div");p.className="sb-question-box",p.innerHTML=`
            <div style="font-size: 0.92rem; color: #38bdf8; font-weight: 800; text-transform: uppercase; margin-bottom: 0.35rem; letter-spacing: 0.5px;">
                Spørgsmål 3: ${i.danish} <span style="opacity: 0.85; font-weight: 600; text-transform: none;">(${i.translation})</span> – Genstand / Objekt
            </div>
            <div class="sb-question-text">
                ${e.questionPrompt}
                ${f?`<div style="font-size: 0.92rem; opacity: 0.88; font-weight: normal; margin-top: 0.25rem; color: #bae6fd;">(${f})</div>`:""}
            </div>
        `,h.appendChild(p);const m=document.createElement("div");m.className="sb-options-grid";const u=[e.targetWord,...e.distractors].sort(()=>Math.random()-.5),v=document.createElement("div");v.className="sb-puzzle-section",v.style.display="none",u.forEach(k=>{const y=document.createElement("button");y.className="sb-option-btn",y.textContent=k,y.onclick=()=>{y.classList.contains("correct")||(k===e.targetWord?(y.classList.add("correct"),m.querySelectorAll(".sb-option-btn").forEach(E=>{E!==y&&(E.style.opacity="0.4"),E.style.pointerEvents="none"}),w(k),De(v,e),v.style.display="block",v.scrollIntoView({behavior:"smooth",block:"nearest"})):(y.classList.add("incorrect"),w("Nej, prøv igen"),setTimeout(()=>y.classList.remove("incorrect"),600)))},m.appendChild(y)}),h.appendChild(m),h.appendChild(v)}function De(e,n){const a=F();e.innerHTML=`
            <div class="sb-puzzle-title" style="display: flex; align-items: center; gap: 0.5rem;">
                <span>${b("puzzle","",{size:20})}</span>
                <span>Trin 2: Puslespillet – Saml hele sætningen!</span>
            </div>
            <div class="sb-puzzle-desc">
                Klik på brikkerne i den rigtige danske ordstilling: <strong>1. Hvem ➔ 2. Handling ➔ 3. Hvilken ting ➔ 4. Hvor</strong>.
            </div>

            <!-- 4 Slots -->
            <div class="sb-puzzle-slots" id="station-puzzle-slots">
                <div class="sb-puzzle-slot slot-0" data-idx="0">
                    ${te(0,a)}
                </div>
                <div class="sb-puzzle-slot slot-1" data-idx="1">
                    ${te(1,a)}
                </div>
                <div class="sb-puzzle-slot slot-2" data-idx="2">
                    ${te(2,a)}
                </div>
                <div class="sb-puzzle-slot slot-3" data-idx="3">
                    ${te(3,a)}
                </div>
            </div>

            <!-- Bank of chips -->
            <div class="sb-puzzle-bank" id="station-puzzle-bank"></div>

            <!-- Feedback -->
            <div class="sb-feedback-box" id="station-puzzle-feedback"></div>
        `;const o=[n.subjekt,n.verbum,n.targetWord,n.sted],c=[...o].sort(()=>Math.random()-.5);let s=[null,null,null,null];const d=e.querySelector("#station-puzzle-slots"),i=e.querySelector("#station-puzzle-bank"),l=e.querySelector("#station-puzzle-feedback");function t(){d.querySelectorAll(".sb-puzzle-slot").forEach((p,m)=>{const u=s[m],v=ee(m,a);u?(p.className=`sb-puzzle-slot filled slot-${m}`,p.innerHTML=We(u,v.role),p.onclick=()=>{s[m]=null,t()}):(p.className=`sb-puzzle-slot slot-${m}`,p.innerHTML=te(m,a),p.onclick=null)}),i.innerHTML="";const g={};s.filter(Boolean).forEach(p=>g[p]=(g[p]||0)+1),c.forEach(p=>{const m=document.createElement("button");m.className="sb-puzzle-chip",m.textContent=p,(g[p]||0)>0?(m.classList.add("placed"),g[p]--):m.onclick=()=>{const v=s.indexOf(null);v!==-1&&(s[v]=p,w(p),t())},i.appendChild(m)}),s.includes(null)?l.innerHTML="":f()}function f(){const g=s.every((m,u)=>m===o[u]),p=`${s[0]} ${s[1]} ${s[2]} ${s[3]}.`;g?(Ne.add(_),w(p),l.innerHTML=`
                    <div class="sb-feedback-msg success" style="display: inline-flex; align-items: center; gap: 0.5rem;">
                        <span>${b("check","",{size:18})}</span>
                        <span>Fantastisk! "<strong>${p}</strong>"</span>
                    </div>
                    <div style="color: var(--by-text-muted, #a7f3d0); font-size: 0.95rem; margin-bottom: 0.8rem; display: flex; align-items: center; justify-content: center; gap: 0.4rem;">
                        <span>${b("lightbulb","",{size:16})}</span>
                        <span>${n.pedagogyNote}</span>
                    </div>
                    <div class="sb-action-row">
                        <button class="sb-listen-btn" id="station-listen-full">
                            <span>${b("volume","",{size:16})}</span> <span>Hør sætningen igen</span>
                        </button>
                        <button class="sb-action-btn" id="station-next-btn">
                            ${_<J.length-1?"Næste opgave ➔":"Start forfra ➔"}
                        </button>
                    </div>
                `,l.querySelector("#station-listen-full").onclick=()=>w(p),l.querySelector("#station-next-btn").onclick=()=>{_=(_+1)%J.length,Ce()}):(l.innerHTML=`
                    <div class="sb-feedback-msg error">
                        ✗ Rækkefølgen er ikke helt rigtig.
                    </div>
                    <div style="color: var(--by-text-muted, #a7f3d0); font-size: 0.95rem; margin-bottom: 0.6rem;">
                        Husk rækkefølgen på dansk: 1. Hvem (Subjekt) ➔ 2. Handling (Verbum) ➔ 3. Hvilken ting (Objekt) ➔ 4. Hvor (Sted).
                    </div>
                    <button class="sb-action-btn" id="station-retry-btn" style="background: #475569;">
                        Nulstil brikker
                    </button>
                `,l.querySelector("#station-retry-btn").onclick=()=>{s=[null,null,null,null],t()})}t()}Pe(),Ce(),fe.appendChild(Z),H.appendChild(fe);const Ae=re&&(re.subPath||re.activeTab||re.tab)||"tab_vrimmel";ke(Ae),K.appendChild($)}export{Xe as renderStationIndkoebView};
