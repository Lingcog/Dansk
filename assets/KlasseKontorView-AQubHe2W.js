import{h as r,g as q,k as Se,C as Oe,D as We,E as Ve,F as Ge}from"./translations-bundle-DDsdKZFE.js";import{s as xe}from"./shuffle-X2-kEKJo.js";import{r as m}from"./designSystemIcons-BbycS5p3.js";import{g as te,r as re,a as Ye}from"./puzzle_slot_hints-B2G9Mb5z.js";function w(V){return V?V.replace(/^[\p{Extended_Pictographic}\s\uFE0F]+/u,"").trim():""}function Ze(V,je,ne={}){V.innerHTML="";const H=document.createElement("div");H.className="view-container klasse-vrimmel-view";const ye=document.createElement("div");ye.className="top-bar";const oe=document.createElement("button");oe.className="back-btn",oe.innerHTML=`← ${r("back")}`,oe.onclick=()=>je("top100_substantiver"),ye.appendChild(oe),H.appendChild(ye);function z(e){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const n=new SpeechSynthesisUtterance(e);n.lang="da-DK",n.rate=.9,window.speechSynthesis.speak(n)}const Ee=document.createElement("style");Ee.textContent=`
        .klasse-vrimmel-view {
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
        .klasse-vrimmel-view .ds-icon-emoji {
            display: none !important;
        }
        .klasse-vrimmel-view .ds-icon-svg {
            display: inline-flex !important;
            align-items: center;
            justify-content: center;
            vertical-align: -0.15em;
            color: currentColor;
        }
        .klasse-vrimmel-view .ds-icon-svg svg {
            display: inline-block;
            vertical-align: middle;
            stroke: currentColor;
        }

        .klasse-hero-header {
            text-align: center;
            margin-bottom: 2rem;
        }
        .klasse-hero-header h1 {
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
        .klasse-hero-header p {
            color: #FFFFFF !important;
            font-size: 1.1rem;
            max-width: 780px;
            margin: 0 auto;
            line-height: 1.5;
            opacity: 0.95;
        }

        /* Tabs Navigation */
        .klasse-tabs {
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
        .klasse-tab-btn {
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
        .klasse-tab-btn:hover {
            color: white;
            background: var(--by-surface-hover, #0c4f24);
        }
        .klasse-tab-btn.active {
            background: var(--by-primary, #22c55e);
            color: #02220e;
            font-weight: 800;
            box-shadow: 0 4px 14px rgba(34, 197, 94, 0.4);
        }

        /* Panels */
        .klasse-panel {
            display: none;
            animation: fadeIn 0.3s ease;
        }
        .klasse-panel.active {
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
            margin-bottom: 1.5rem;
            padding: 0.6rem 1rem;
            background: rgba(15, 23, 42, 0.7);
            border-radius: 12px;
            border: 1px solid rgba(255, 255, 255, 0.08);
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
    `,H.appendChild(Ee);const he=document.createElement("div");he.className="klasse-hero-header";const Fe=w(r("klasse_hero_title"))||"Undervisningslokalet og kontoret";he.innerHTML=`
        <h1><span class="klasse-hero-icon">${m("graduationCap","",{size:30})}</span> <span>${Fe}</span></h1>
        <p>${r("klasse_hero_desc")}</p>
    `,H.appendChild(he);const ae=document.createElement("div");ae.className="klasse-tabs";const Me=[{id:"tab_vrimmel",label:r("tab_label_vrimmel"),icon:m("search","",{size:16})},{id:"tab_detektiv",label:r("tab_label_detektiv"),icon:m("eye","",{size:16})},{id:"tab_historie",label:r("tab_label_historie"),icon:m("thought","",{size:16})},{id:"tab_kontekst",label:r("tab_label_kontekst"),icon:m("layers","",{size:16})},{id:"tab_saetning",label:r("tab_label_saetning"),icon:m("edit","",{size:16})}];let _e="tab_vrimmel";Me.forEach(e=>{const n=document.createElement("button");n.className=`klasse-tab-btn ${e.id===_e?"active":""}`,n.dataset.tab=e.id,n.innerHTML=`<span class="klasse-tab-icon">${e.icon}</span> <span>${e.label}</span>`,n.onclick=()=>ke(e.id),ae.appendChild(n)}),H.appendChild(ae);const N=document.createElement("div");H.appendChild(N);function ke(e){_e=e;const n=q();history.pushState(null,"","#/"+n+"/klasse_kontor/"+e),ae.querySelectorAll(".klasse-tab-btn").forEach(a=>{a.classList.toggle("active",a.dataset.tab===e)}),N.querySelectorAll(".klasse-panel").forEach(a=>{a.classList.toggle("active",a.dataset.panel===e)})}const B=[{word:"et billede",clean:"billede",gender:"et",bestemt:"billedet",flertal:"billeder",x:9,y:35,iconName:"image",sentence:"Der hænger et billede på væggen."},{word:"en lampe",clean:"lampe",gender:"en",bestemt:"lampen",flertal:"lamper",x:26,y:16,iconName:"lightbulb",sentence:"Lampen giver lys."},{word:"et ur",clean:"ur",gender:"et",bestemt:"uret",flertal:"ure",x:42.5,y:19,iconName:"clock",sentence:"Uret hænger på væggen."},{word:"en tavle",clean:"tavle",gender:"en",bestemt:"tavlen",flertal:"tavler",x:33,y:41,iconName:"edit",sentence:"Læreren skriver på tavlen."},{word:"et sprog",clean:"sprog",gender:"et",bestemt:"sproget",flertal:"sprog",x:38,y:34,iconName:"globe",sentence:"Kursisterne lærer dansk."},{word:"et spørgsmål",clean:"spørgsmål",gender:"et",bestemt:"spørgsmålet",flertal:"spørgsmål",x:23.5,y:36,iconName:"thought",sentence:"Eleven stiller et spørgsmål."},{word:"en elev",clean:"elev",gender:"en",bestemt:"eleven",flertal:"elever",x:22,y:53,iconName:"user",sentence:"En elev rækker hånden op."},{word:"en lærer",clean:"lærer",gender:"en",bestemt:"læreren",flertal:"lærere",x:54.5,y:45,iconName:"graduationCap",sentence:"En lærer underviser klassen."},{word:"et svar",clean:"svar",gender:"et",bestemt:"svaret",flertal:"svar",x:61,y:29,iconName:"check",sentence:"Læreren kender svaret."},{word:"en bog",clean:"bog",gender:"en",bestemt:"bogen",flertal:"bøger",x:19.5,y:67,iconName:"bookOpen",sentence:"Han læser i en bog."},{word:"et bord",clean:"bord",gender:"et",bestemt:"bordet",flertal:"borde",x:23,y:73,iconName:"home",sentence:"Bogen ligger på bordet."},{word:"en stol",clean:"stol",gender:"en",bestemt:"stolen",flertal:"stole",x:9,y:75,iconName:"home",sentence:"Kursisten sidder på en stol."},{word:"et papir",clean:"papir",gender:"et",bestemt:"papiret",flertal:"papirer",x:39,y:70,iconName:"fileText",sentence:"Hun skriver på et papir."},{word:"en opgave",clean:"opgave",gender:"en",bestemt:"opgaven",flertal:"opgaver",x:34,y:64,iconName:"edit",sentence:"Hun løser en opgave."},{word:"en blyant",clean:"blyant",gender:"en",bestemt:"blyanten",flertal:"blyanter",x:43,y:71.5,iconName:"edit",sentence:"Han skriver med en blyant."},{word:"en telefon",clean:"telefon",gender:"en",bestemt:"telefonen",flertal:"telefoner",x:46,y:71,iconName:"smartphone",sentence:"Telefonen ligger på bordet."},{word:"en taske",clean:"taske",gender:"en",bestemt:"tasken",flertal:"tasker",x:50,y:90,iconName:"tag",sentence:"Tasken står på gulvet."},{word:"et arbejde",clean:"arbejde",gender:"et",bestemt:"arbejdet",flertal:"arbejder",x:70,y:47,iconName:"fileText",sentence:"Hun er på arbejde."},{word:"et møde",clean:"møde",gender:"et",bestemt:"mødet",flertal:"møder",x:78.5,y:44,iconName:"handshake",sentence:"De har et møde i dag."},{word:"en idé",clean:"idé",gender:"en",bestemt:"idéen",flertal:"idéer",x:84.5,y:25.5,iconName:"lightbulb",sentence:"Han får en god idé."},{word:"et brev",clean:"brev",gender:"et",bestemt:"brevet",flertal:"breve",x:83.5,y:47.5,iconName:"fileText",sentence:"Hun åbner et brev."},{word:"et vindue",clean:"vindue",gender:"et",bestemt:"vinduet",flertal:"vinduer",x:97,y:31,iconName:"home",sentence:"Lyset kommer ind ad et vindue."},{word:"en computer",clean:"computer",gender:"en",bestemt:"computeren",flertal:"computere",x:82.5,y:83,iconName:"smartphone",sentence:"Manden arbejder ved en computer."},{word:"et problem",clean:"problem",gender:"et",bestemt:"problemet",flertal:"problemer",x:80.5,y:74,iconName:"alertTriangle",sentence:"Der er et problem med computeren."}],G=document.createElement("div");G.className="klasse-panel active",G.dataset.panel="tab_vrimmel";const Y=document.createElement("div");Y.className="vrimmel-card";const we=document.createElement("div");we.className="radar-control-bar";const U=document.createElement("button");U.className="pure-image-toggle-btn";const $e=e=>{const n=typeof q=="function"&&q()==="en";U.innerHTML=e?`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg><span>${n?"Show markers":"Vis pegefelter"}</span>`:`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg><span>${n?"Hide markers":"Skjul pegefelter"}</span>`};let I=!1;$e(!1),U.onclick=()=>{I=!I,X.classList.toggle("pure-mode",I),U.classList.toggle("active",I),$e(I)},we.appendChild(U),Y.appendChild(we);const X=document.createElement("div");X.className="vrimmel-stage";const se=document.createElement("img");se.src="assets/klasse_kontor_vrimmel.jpg",se.alt="Undervisningslokalet og kontoret vrimlebillede",se.className="vrimmel-img",X.appendChild(se);const L=document.createElement("div");L.className="hotspot-detail-card",L.innerHTML=`
        <div>
            <div class="detail-word-badge badge-en">${r("klasse_default_badge")}</div>
            <div class="detail-main-word">${r("klasse_default_title")}</div>
            <div class="detail-forms">${r("klasse_default_desc")}</div>
        </div>
    `,B.forEach(e=>{const n=document.createElement("div");n.className=`vrimmel-hotspot hotspot-${e.gender}`,n.style.left=`${e.x}%`,n.style.top=`${e.y}%`,n.textContent="?",n.title=e.word,n.onclick=()=>{const a=q(),o=Se[e.word]?.[a]||(a!=="da"?Se[e.word]?.en:null),c=o?.meaning,s=o?.sentence;L.innerHTML=`
                <div style="flex: 1; min-width: 250px;">
                    <div>
                        <span class="badge-substantiv">${r("vrimmel_badge_substantiv")}</span>
                        <span class="detail-word-badge badge-${e.gender}">${e.gender==="en"?w(r("vrimmel_badge_en")):w(r("vrimmel_badge_et"))}</span>
                    </div>
                    <div class="detail-main-word" style="display: flex; align-items: center; gap: 0.6rem;">
                        <span>${m(e.iconName||"tag","",{size:24})}</span>
                        <span>${e.word}</span>
                        ${c?`<span style="font-size: 1.1rem; color: #a7f3d0; font-weight: 500; margin-left: 0.5rem;">(${c})</span>`:""}
                    </div>
                    <div class="detail-forms">${r("vrimmel_form_bestemt")} <strong>${e.bestemt}</strong> | ${r("vrimmel_form_flertal")} <strong>${e.flertal}</strong></div>
                    <div class="detail-sentence">"${e.sentence}"</div>
                    ${s?`<div style="font-size: 0.95rem; color: #a7f3d0; font-style: italic; margin-top: 0.2rem;">"${s}"</div>`:""}
                </div>
                <div style="display: flex; flex-direction: column; gap: 0.6rem; align-items: flex-start;">
                    <div style="display: flex; gap: 0.6rem; flex-wrap: wrap;">
                        <button class="listen-word-btn" id="listen-klasse-word">
                            <span>${m("volume","",{size:18})}</span> <span>${r("vrimmel_listen_btn")}</span>
                        </button>
                        <button class="mic-speak-btn" id="mic-klasse-word">
                            <span>${m("mic","",{size:18})}</span> <span>${r("vrimmel_mic_btn")}</span>
                        </button>
                    </div>
                    <div class="speech-feedback-box" id="speech-feedback-klasse"></div>
                </div>
            `,L.querySelector("#listen-klasse-word").onclick=()=>{z(e.word)};const d=L.querySelector("#mic-klasse-word"),i=L.querySelector("#speech-feedback-klasse"),l=window.SpeechRecognition||window.webkitSpeechRecognition;if(!l)d.onclick=()=>{i.className="speech-feedback-box incorrect",i.textContent=r("vrimmel_mic_unsupported")};else{let t=null,f=!1;d.onclick=()=>{if(f&&t){t.stop();return}try{t=new l,t.lang="da-DK",t.interimResults=!1,t.maxAlternatives=1,t.onstart=()=>{f=!0,d.classList.add("listening"),d.innerHTML=`<span>${m("activity","",{size:18})}</span> <span>${r("vrimmel_mic_listening")}</span>`,i.className="speech-feedback-box listening",i.textContent=`${r("vrimmel_mic_prompt")} "${e.clean}"...`},t.onresult=g=>{const p=g.results[0][0].transcript.toLowerCase().trim(),b=p.replace(/[.,!?]/g,"").trim(),u=e.clean.toLowerCase().trim(),v=e.word.toLowerCase().trim();b===u||b===v||b.split(" ").includes(u)||u.includes(b)?(i.className="speech-feedback-box correct",i.innerHTML=`${r("vrimmel_mic_correct")} <strong>"${p}"</strong> ✓`):(i.className="speech-feedback-box incorrect",i.innerHTML=r("vrimmel_mic_incorrect").replace("{spoken}",p))},t.onerror=g=>{f=!1,d.classList.remove("listening"),d.innerHTML=`<span>${m("mic","",{size:18})}</span> <span>${r("vrimmel_mic_btn")}</span>`,g.error!=="no-speech"&&(i.className="speech-feedback-box incorrect",i.textContent=`Mikrofon: ${g.error}`)},t.onend=()=>{f=!1,d.classList.remove("listening"),d.innerHTML=`<span>${m("mic","",{size:18})}</span> <span>${r("vrimmel_mic_btn")}</span>`},t.start()}catch{i.className="speech-feedback-box incorrect",i.textContent="Kunne ikke starte mikrofonen."}}}z(e.word)},X.appendChild(n)}),Y.appendChild(X),Y.appendChild(L),G.appendChild(Y);const P=document.createElement("div");P.className="sorting-game-box";const K=document.createElement("div");K.className="sorting-header-row";const qe=w(r("sort_klasse_title"));K.innerHTML=`
        <div>
            <h3 style="font-size: 1.3rem; margin: 0; display: flex; align-items: center; gap: 0.5rem;">
                <span>${m("layers","",{size:20})}</span>
                <span>${qe}</span>
            </h3>
            <p style="color: var(--by-text-muted, #a7f3d0); margin: 0.2rem 0 0; font-size: 0.95rem;">${r("sort_instruction")}</p>
        </div>
        <div class="sort-progress-badge" id="klasse-sort-progress">${r("sort_progress_text").replace("{n}",0).replace("{total}",B.length)}</div>
    `,P.appendChild(K);const ie=document.createElement("div");ie.className="bins-container";const Be=w(r("sort_bin_en_title")),T=document.createElement("div");T.className="sort-bin bin-en",T.innerHTML=`<div class="bin-title bin-title-en" style="display: flex; align-items: center; justify-content: center; gap: 0.4rem;">${m("tag","",{size:16})} <span>${Be}</span></div><div class="bin-items-list" id="bin-klasse-en"></div>`;const Pe=w(r("sort_bin_et_title")),S=document.createElement("div");S.className="sort-bin bin-et",S.innerHTML=`<div class="bin-title bin-title-et" style="display: flex; align-items: center; justify-content: center; gap: 0.4rem;">${m("tag","",{size:16})} <span>${Pe}</span></div><div class="bin-items-list" id="bin-klasse-et"></div>`,ie.appendChild(T),ie.appendChild(S),P.appendChild(ie);const D=document.createElement("div");D.className="words-bank-row";let j=null,le=0;function He(){D.innerHTML="",B.forEach(e=>{const n=document.createElement("button");n.className="sort-word-chip",n.textContent=e.clean,n.onclick=()=>{j=e,D.querySelectorAll(".sort-word-chip").forEach(a=>a.classList.remove("selected")),n.classList.add("selected")},D.appendChild(n)})}He(),T.onclick=()=>Ne("en",T.querySelector("#bin-klasse-en")),S.onclick=()=>Ne("et",S.querySelector("#bin-klasse-et"));function Ne(e,n){if(j)if(j.gender===e){const a=document.createElement("div");if(a.className="chip-in-bin",a.textContent=`${e} ${j.clean}`,n.appendChild(a),le++,K.querySelector("#klasse-sort-progress").textContent=r("sort_progress_text").replace("{n}",le).replace("{total}",B.length),D.querySelectorAll(".sort-word-chip").forEach(o=>{o.textContent===j.clean&&(o.classList.add("placed"),o.classList.remove("selected"))}),le===B.length){const o=w(r("sort_all_complete"));K.querySelector("#klasse-sort-progress").innerHTML=`✓ ${o}`}j=null}else{const a=e==="en"?T:S;a.classList.add("bin-shake"),setTimeout(()=>a.classList.remove("bin-shake"),400)}}const Q=document.createElement("div");Q.style.marginTop="1.2rem",Q.style.display="flex",Q.style.justifyContent="flex-end";const F=document.createElement("button");F.className="reset-sort-btn";const Ke=w(r("sort_reset_btn"));F.innerHTML=`<span>${m("refresh","",{size:16})}</span> <span>${Ke}</span>`,F.style.display="inline-flex",F.style.alignItems="center",F.style.gap="0.5rem",F.onclick=()=>{le=0,j=null,T.querySelector("#bin-klasse-en").innerHTML="",S.querySelector("#bin-klasse-et").innerHTML="",K.querySelector("#klasse-sort-progress").textContent=r("sort_progress_text").replace("{n}",0).replace("{total}",B.length),He()},Q.appendChild(F),P.appendChild(D),P.appendChild(Q),G.appendChild(P),N.appendChild(G);const ce=document.createElement("div");ce.className="klasse-panel",ce.dataset.panel="tab_detektiv";const de=[{title:"Find 3 ting, man læser eller skriver med",iconName:"bookOpen",targetCount:3,options:[{text:"en bog",correct:!0},{text:"en lampe",correct:!1},{text:"et papir",correct:!0},{text:"et vindue",correct:!1},{text:"en blyant",correct:!0},{text:"en stol",correct:!1}]},{title:"Find 3 ord om sprog og kommunikation",iconName:"thought",targetCount:3,options:[{text:"et spørgsmål",correct:!0},{text:"en taske",correct:!1},{text:"et svar",correct:!0},{text:"et bord",correct:!1},{text:"et sprog",correct:!0},{text:"et ur",correct:!1}]},{title:"Find 3 personer eller aktiviteter i lokalet",iconName:"users",targetCount:3,options:[{text:"en lærer",correct:!0},{text:"en blyant",correct:!1},{text:"en elev",correct:!0},{text:"et møde",correct:!0},{text:"et billede",correct:!1},{text:"en lampe",correct:!1}]},{title:"Find 3 ting med teknologi eller kontor",iconName:"smartphone",targetCount:3,options:[{text:"en computer",correct:!0},{text:"en stol",correct:!1},{text:"en telefon",correct:!0},{text:"et brev",correct:!0},{text:"en tavle",correct:!1},{text:"en taske",correct:!1}]},{title:"Find 3 møbler eller inventar i lokalet",iconName:"home",targetCount:3,options:[{text:"et bord",correct:!0},{text:"en blyant",correct:!1},{text:"en stol",correct:!0},{text:"en elev",correct:!1},{text:"en lampe",correct:!0},{text:"et sprog",correct:!1}]},{title:"Find 3 ting i skoletasken",iconName:"tag",targetCount:3,options:[{text:"en taske",correct:!0},{text:"en tavle",correct:!1},{text:"en bog",correct:!0},{text:"et vindue",correct:!1},{text:"en blyant",correct:!0},{text:"et møde",correct:!1}]},{title:"Find 3 ord om tid og planlægning",iconName:"clock",targetCount:3,options:[{text:"et ur",correct:!0},{text:"en lærer",correct:!1},{text:"en opgave",correct:!0},{text:"en computer",correct:!1},{text:"et møde",correct:!0},{text:"et papir",correct:!1}]},{title:"Find 3 ord om tanker og idéer",iconName:"lightbulb",targetCount:3,options:[{text:"en idé",correct:!0},{text:"en stol",correct:!1},{text:"et spørgsmål",correct:!0},{text:"en taske",correct:!1},{text:"et svar",correct:!0},{text:"en lampe",correct:!1}]}];let Z=0;const A=document.createElement("div");A.className="mission-card";function Le(){A.innerHTML="";const e=de[Z];let n=0;const a=document.createElement("div");a.className="mission-header",a.innerHTML=`
            <div class="mission-badge" style="display: inline-flex; align-items: center; gap: 0.4rem;">
                <span>${m("search","",{size:14})}</span>
                <span>${r("tab_label_detektiv")} ${Z+1} / ${de.length}</span>
            </div>
            <div style="font-size: 1.6rem; font-weight: 800; color: white; margin-bottom: 0.4rem; display: flex; align-items: center; justify-content: center; gap: 0.6rem;">
                <span>${m(e.iconName||"search","",{size:22})}</span>
                <span>${e.title}</span>
            </div>
            <div style="font-size: 0.95rem; color: var(--by-text-muted, #a7f3d0);">${r("klasse_detektiv_count_prompt")}</div>
        `,A.appendChild(a);const o=document.createElement("div");o.className="clues-grid";const c=document.createElement("div");c.style.textAlign="center",c.style.minHeight="50px",c.style.marginTop="1rem",xe(e.options).forEach(s=>{const d=document.createElement("button");d.className="clue-btn",d.innerHTML=`<span>${s.text}</span>`,d.onclick=()=>{if(!(d.classList.contains("selected-correct")||d.classList.contains("selected-wrong")))if(s.correct)if(d.classList.add("selected-correct"),n++,n===e.targetCount){const i=w(r("klasse_detektiv_complete")),l=Z<de.length-1?r("klasse_detektiv_next"):w(r("klasse_detektiv_restart"));c.innerHTML=`
                            <div style="color: #4ade80; font-size: 1.3rem; font-weight: 800; margin-bottom: 0.8rem; display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
                                <span>${m("check","",{size:20})}</span>
                                <span>Rigtigt svaret! ${i}</span>
                            </div>
                            <button class="mission-next-btn" id="next-klasse-mission">
                                ${l}
                            </button>
                        `,c.querySelector("#next-klasse-mission").onclick=()=>{Z=(Z+1)%de.length,Le()}}else c.innerHTML=`
                            <div style="color: #4ade80; font-size: 1.1rem; font-weight: 700; margin-bottom: 0.8rem; display: flex; align-items: center; justify-content: center; gap: 0.4rem;">
                                <span>${m("check","",{size:16})}</span>
                                <span>Rigtigt svaret! (${n} af ${e.targetCount})</span>
                            </div>
                        `;else d.classList.add("selected-wrong"),c.innerHTML=`
                        <div style="color: #f87171; font-size: 1.1rem; font-weight: 700; margin-bottom: 0.8rem;">
                            ✗ ${r("top100_wrong_try_again")}
                        </div>
                    `,setTimeout(()=>d.classList.remove("selected-wrong"),800)},o.appendChild(d)}),A.appendChild(o),A.appendChild(c)}Le(),ce.appendChild(A),N.appendChild(ce);const pe=document.createElement("div");pe.className="klasse-panel",pe.dataset.panel="tab_historie";const me=[{title:"1. Computeren driller",fullStoryText:"Manden arbejder ved en computer. Der er en fejl på skærmen. Manden har et problem med computeren. Han stiller et spørgsmål og får hjælp.",steps:[{q:"1. Hvad arbejder han ved?",options:[{text:"En computer",correct:!0},{text:"En seng",correct:!1},{text:"Et træ",correct:!1}]},{q:"2. Hvad sker der?",options:[{text:"En ferie",correct:!1},{text:"Der er en fejl",correct:!0},{text:"En kage",correct:!1}]},{q:"3. Hvad har manden?",options:[{text:"Et problem med computeren",correct:!0},{text:"En gave",correct:!1},{text:"En sol",correct:!1}]},{q:"4. Hvad gør han?",options:[{text:"Han sover på gulvet",correct:!1},{text:"Han stiller et spørgsmål",correct:!0}]}]},{title:"2. Kursisterne lærer dansk",fullStoryText:"Læreren skriver på tavlen. Kursisterne læser i en bog. En elev stiller et spørgsmål. Læreren giver et svar.",steps:[{q:"1. Hvad gør læreren?",options:[{text:"Læreren skriver på tavlen",correct:!0},{text:"Læreren sover",correct:!1},{text:"Læreren spiser is",correct:!1}]},{q:"2. Hvad læser kursisterne i?",options:[{text:"De kigger på en sko",correct:!1},{text:"De læser i en bog",correct:!0},{text:"De læser på et træ",correct:!1}]},{q:"3. Hvad gør en elev?",options:[{text:"Eleven stiller et spørgsmål",correct:!0},{text:"Eleven løber hjem",correct:!1},{text:"Eleven gemmer sig",correct:!1}]},{q:"4. Hvad gør læreren?",options:[{text:"Læreren giver et svar",correct:!0},{text:"Læreren slukker lyset",correct:!1},{text:"Læreren går",correct:!1}]}]},{title:"3. Et møde på kontoret",fullStoryText:"To kolleger har et møde. De kigger på et papir. En kollega får en god idé.",steps:[{q:"1. Hvad har de to kolleger?",options:[{text:"De har et møde",correct:!0},{text:"De holder en fest",correct:!1},{text:"De sover",correct:!1}]},{q:"2. Hvad kigger de på?",options:[{text:"En hund",correct:!1},{text:"Et papir",correct:!0},{text:"En bil",correct:!1}]},{q:"3. Hvad får kollegaen?",options:[{text:"En god idé",correct:!0},{text:"En kop te",correct:!1},{text:"En ny sko",correct:!1}]}]},{title:"4. Opgaven er færdig",fullStoryText:"Hun tager en blyant fra tasken. Hun skriver ord med blyanten. Hun løser opgaven.",steps:[{q:"1. Hvor tager hun blyanten fra?",options:[{text:"Fra tasken",correct:!0},{text:"Fra køleskabet",correct:!1},{text:"Fra haven",correct:!1}]},{q:"2. Hvad gør hun?",options:[{text:"Hun klipper papiret",correct:!1},{text:"Hun skriver ord med en blyant",correct:!0},{text:"Hun sover",correct:!1}]},{q:"3. Hvad sker der til sidst?",options:[{text:"Hun glemmer opgaven",correct:!1},{text:"Hun løser opgaven",correct:!0},{text:"Hun går hjem",correct:!1}]}]}];let R=0;const C=document.createElement("div");C.className="story-container";function ze(){C.innerHTML="";const e=me[R],n=document.createElement("div");n.className="story-nav-pills",me.forEach((i,l)=>{const t=document.createElement("button");t.className=`story-nav-btn ${l===R?"active":""}`,t.textContent=`Historie ${l+1}`,t.onclick=()=>{R=l,ze()},n.appendChild(t)}),C.appendChild(n);const a=document.createElement("h2");a.style.fontSize="1.8rem",a.style.marginBottom="0.4rem",a.style.textAlign="center",a.textContent=e.title,C.appendChild(a);const o=document.createElement("p");o.style.color="#94a3b8",o.style.textAlign="center",o.style.marginBottom="1.8rem",o.textContent="Vælg det rigtige ord for at bygge historien:",C.appendChild(o);const c=document.createElement("div");c.className="story-steps-list",e.steps.forEach((i,l)=>{const t=document.createElement("div");t.className=`story-step-card ${l===0?"active-step":""}`,t.id=`klasse-step-${l}`,l>0&&(t.style.opacity="0.35",t.style.pointerEvents="none");const f=document.createElement("h4");f.style.marginBottom="0.6rem",f.textContent=i.q,t.appendChild(f);const g=document.createElement("div");g.className="story-options-row";const p=document.createElement("div");p.className="story-step-feedback",xe(i.options).forEach(b=>{const u=document.createElement("button");u.className="story-opt-btn",u.textContent=b.text,u.onclick=()=>{if(b.correct){u.classList.add("correct"),p.innerHTML='<div style="color: #4ade80; font-weight: 700; margin-top: 0.6rem;">✓ Rigtigt svaret!</div>',g.querySelectorAll(".story-opt-btn").forEach(k=>{k.style.pointerEvents="none"});const v=c.querySelector(`#klasse-step-${l+1}`);if(v)v.style.opacity="1",v.style.pointerEvents="auto",v.classList.add("active-step");else{const k=C.querySelector("#klasse-story-complete-box");k&&(k.style.display="block",k.scrollIntoView({behavior:"smooth",block:"nearest"}))}}else u.classList.add("wrong"),p.innerHTML=`<div style="color: #f87171; font-weight: 700; margin-top: 0.6rem;">✗ ${r("top100_wrong_try_again")}</div>`,setTimeout(()=>u.classList.remove("wrong"),700)},g.appendChild(u)}),t.appendChild(g),t.appendChild(p),c.appendChild(t)}),C.appendChild(c);const s=document.createElement("div");s.id="klasse-story-complete-box",s.className="story-explanation-box",s.style.display="none";const d=R===me.length-1;s.innerHTML=`
            <div style="font-size: 1.25rem; font-weight: 800; margin-bottom: 0.5rem;">
                🎉 Flot klaret! Du har gennemført historien.
            </div>
            <div style="display: flex; gap: 0.8rem; justify-content: center; flex-wrap: wrap; margin-top: 1rem;">
                <button class="story-opt-btn" id="btn-next-klasse-story" style="background: #22c55e; color: #0f172a; font-weight: 800;">
                    ${d?"Start forfra ↺":"Gå til næste historie ➔"}
                </button>
            </div>
        `,C.appendChild(s),s.querySelector("#btn-next-klasse-story").onclick=()=>{R=(R+1)%me.length,ze()}}ze(),pe.appendChild(C),N.appendChild(pe);const be=document.createElement("div");be.className="klasse-panel",be.dataset.panel="tab_kontekst";const ge=[{type:"find_overemne",subwords:["en lærer","en elev","en klasse"],question:"Hvilket overemne passer til disse underemner?",options:[{text:"Skole og undervisning",correct:!0},{text:"Transport",correct:!1},{text:"Køkken",correct:!1}]},{type:"find_overemne",subwords:["en computer","en skærm","en mus"],question:"Hvilket overemne passer til disse underemner?",options:[{text:"Teknologi og IT",correct:!0},{text:"Møbler",correct:!1},{text:"Dyr",correct:!1}]},{type:"find_underemner",overemne:"Skrive- og læsemateriale",targetCount:3,question:"Vælg de 3 underemner, der passer til overemnet:",options:[{text:"en bog",correct:!0},{text:"en blyant",correct:!0},{text:"et papir",correct:!0},{text:"et komfur",correct:!1},{text:"en seng",correct:!1},{text:"en bil",correct:!1}]},{type:"find_underemner",overemne:"Arbejde og opgaver",targetCount:3,question:"Vælg de 3 underemner, der passer til overemnet:",options:[{text:"et møde",correct:!0},{text:"en opgave",correct:!0},{text:"en pause",correct:!0},{text:"et træ",correct:!1},{text:"en kat",correct:!1},{text:"en vej",correct:!1}]},{type:"find_overemne",subwords:["et bord","en stol","en reol"],question:"Hvilket overemne passer til disse underemner?",options:[{text:"Møbler i lokalet",correct:!0},{text:"Mad",correct:!1},{text:"Dyr",correct:!1}]},{type:"find_overemne",subwords:["en telefon","et brev","en e-mail"],question:"Hvilket overemne passer til disse underemner?",options:[{text:"Kommunikation",correct:!0},{text:"Transport",correct:!1},{text:"Tøj",correct:!1}]},{type:"find_underemner",overemne:"Udstyr i undervisningen",targetCount:3,question:"Vælg de 3 underemner, der passer til overemnet:",options:[{text:"en taske",correct:!0},{text:"en tavle",correct:!0},{text:"en lampe",correct:!0},{text:"en cykel",correct:!1},{text:"en hund",correct:!1},{text:"et brød",correct:!1}]},{type:"find_underemner",overemne:"Sprog og læring",targetCount:3,question:"Vælg de 3 underemner, der passer til overemnet:",options:[{text:"et sprog",correct:!0},{text:"et spørgsmål",correct:!0},{text:"et svar",correct:!0},{text:"en seng",correct:!1},{text:"et vindue",correct:!1},{text:"en kop",correct:!1}]}];let M=0;const x=document.createElement("div");x.className="category-card";function ue(){if(x.innerHTML="",M>=ge.length){x.innerHTML=`
                <div style="margin-bottom: 0.6rem; color: var(--by-primary, #22c55e); display: flex; justify-content: center;">
                    ${m("trophy","",{size:48})}
                </div>
                <h2 style="font-size: 1.8rem; color: #4ade80; margin-bottom: 0.6rem;">${r("top100_category_complete_title")}</h2>
                <p style="color: var(--by-text-muted, #a7f3d0); font-size: 1.05rem; margin-bottom: 1.6rem;">
                    ${r("top100_category_complete_desc")}
                </p>
                <div style="display: flex; gap: 0.8rem; justify-content: center; flex-wrap: wrap;">
                    <button class="mission-next-btn" id="restart-klasse-category-btn" style="background: #475569; color: white;">
                        ${r("top100_start_over_btn")}
                    </button>
                    <button class="mission-next-btn" id="klasse-category-next-tab-btn" style="background: var(--by-primary, #22c55e); color: #02220e; font-weight: 800;">
                        ${r("top100_goto_saetning_btn")}
                    </button>
                </div>
            `,x.querySelector("#restart-klasse-category-btn").onclick=()=>{M=0,ue()},x.querySelector("#klasse-category-next-tab-btn").onclick=()=>{ke("tab_saetning")};return}const e=ge[M];let n=0;const a=document.createElement("div");if(a.className="category-badge",a.innerHTML=`${m("tag","",{size:14})} <span>${r("top100_task_counter").replace("{current}",M+1).replace("{total}",ge.length)}</span>`,x.appendChild(a),e.type==="find_overemne"){const o=document.createElement("h3");o.style.fontSize="1.35rem",o.style.color="var(--by-text-muted, #a7f3d0)",o.style.margin="0.3rem 0 0.8rem",o.textContent=r("top100_underemner_label"),x.appendChild(o);const c=document.createElement("div");c.className="category-subwords-row",e.subwords.forEach(l=>{const t=document.createElement("span");t.className="category-word-chip",t.textContent=l,c.appendChild(t)}),x.appendChild(c);const s=document.createElement("div");s.style.fontSize="1.25rem",s.style.fontWeight="800",s.style.color="#f8fafc",s.style.marginBottom="1.2rem",s.textContent=r("top100_q_find_overemne"),x.appendChild(s);const d=document.createElement("div");d.className="category-options-grid";const i=document.createElement("div");i.style.marginTop="1.2rem",xe(e.options).forEach(l=>{const t=document.createElement("button");t.className="category-opt-btn",t.textContent=l.text,t.onclick=()=>{if(l.correct){t.classList.add("selected-correct"),d.querySelectorAll(".category-opt-btn").forEach(g=>g.style.pointerEvents="none");const f=r("top100_correct_overemne_prefix").replace(/^[\s\p{Emoji}\uFE0F]+/u,"").trim();i.innerHTML=`
                            <div style="color: #4ade80; font-size: 1.2rem; font-weight: 800; margin-bottom: 0.8rem; display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
                                <span>${m("check","",{size:20})}</span>
                                <span>${f} ${l.text}</span>
                            </div>
                            <button class="mission-next-btn" id="next-category-btn">${r("top100_next_task_btn")}</button>
                        `,i.querySelector("#next-category-btn").onclick=()=>{M++,ue()}}else t.classList.add("selected-wrong"),i.innerHTML=`
                            <div style="color: #f87171; font-size: 1.1rem; font-weight: 700; margin-bottom: 0.8rem;">
                                ✗ ${r("top100_wrong_try_again")}
                            </div>
                        `,setTimeout(()=>t.classList.remove("selected-wrong"),700)},d.appendChild(t)}),x.appendChild(d),x.appendChild(i)}else{const o=document.createElement("div");o.style.fontSize="0.95rem",o.style.color="#94a3b8",o.style.textTransform="uppercase",o.style.letterSpacing="0.5px",o.textContent=r("top100_overemne_label"),x.appendChild(o);const c=document.createElement("h2");c.style.fontSize="1.8rem",c.style.color="#38bdf8",c.style.margin="0.3rem 0 0.8rem",c.textContent=e.overemne,x.appendChild(c);const s=document.createElement("p");s.style.color="var(--by-text-muted, #a7f3d0)",s.style.fontSize="1.05rem",s.style.marginBottom="1.2rem",s.textContent=r("top100_q_find_underemner"),x.appendChild(s);const d=document.createElement("div");d.className="category-options-grid";const i=document.createElement("div");i.style.marginTop="1.2rem",xe(e.options).forEach(l=>{const t=document.createElement("button");t.className="category-opt-btn",t.textContent=l.text,t.onclick=()=>{if(!(t.classList.contains("selected-correct")||t.classList.contains("selected-wrong")))if(l.correct)if(t.classList.add("selected-correct"),n++,n===e.targetCount){const f=r("top100_correct_all_underemner").replace(/^[\s\p{Emoji}\uFE0F]+/u,"").trim();i.innerHTML=`
                                <div style="color: #4ade80; font-size: 1.2rem; font-weight: 800; margin-bottom: 0.8rem; display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
                                    <span>${m("check","",{size:20})}</span>
                                    <span>${f}</span>
                                </div>
                                <button class="mission-next-btn" id="next-category-btn">
                                    ${M<ge.length-1?r("top100_next_task_btn"):r("top100_see_result_btn")}
                                </button>
                            `,i.querySelector("#next-category-btn").onclick=()=>{M++,ue()}}else i.innerHTML=`
                                <div style="color: #4ade80; font-size: 1.1rem; font-weight: 700; margin-bottom: 0.8rem; display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
                                    <span>${m("check","",{size:16})}</span>
                                    <span>Rigtigt svaret! (${n} af ${e.targetCount})</span>
                                </div>
                            `;else t.classList.add("selected-wrong"),i.innerHTML=`
                            <div style="color: #f87171; font-size: 1.1rem; font-weight: 700; margin-bottom: 0.8rem;">
                                ✗ ${r("top100_wrong_try_again")}
                            </div>
                        `,setTimeout(()=>t.classList.remove("selected-wrong"),700)},d.appendChild(t)}),x.appendChild(d),x.appendChild(i)}}ue(),be.appendChild(x),N.appendChild(be);const fe=document.createElement("div");fe.className="klasse-panel",fe.dataset.panel="tab_saetning";const J=document.createElement("div");J.className="sentence-builder-card";const ve=document.createElement("div");ve.className="sb-sub-nav";const O=document.createElement("button");O.className="sb-sub-btn active",O.innerHTML=`<span>${m("edit","",{size:16})}</span> <span>1. Udforsk & byg selv</span>`;const W=document.createElement("button");W.className="sb-sub-btn",W.innerHTML=`<span>${m("puzzle","",{size:16})}</span> <span>2. Opgave & puslespil</span>`,ve.appendChild(O),ve.appendChild(W),J.appendChild(ve);const E=document.createElement("div");E.className="sb-free-container";const h=document.createElement("div");h.className="sb-challenge-container",h.style.display="none",J.appendChild(E),J.appendChild(h),O.onclick=()=>{O.classList.add("active"),W.classList.remove("active"),E.style.display="block",h.style.display="none"},W.onclick=()=>{W.classList.add("active"),O.classList.remove("active"),E.style.display="none",h.style.display="block"};function De(){const e=q(),n=Oe(e);E.innerHTML=`
            <div style="text-align: center; margin-bottom: 1.5rem;">
                <h3 style="font-size: 1.7rem; color: white; margin-bottom: 0.4rem;">Byg dine egne sætninger i klassen & på kontoret</h3>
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

            <div id="free-builder-rows-klasse"></div>

            <!-- Live Output Sentence -->
            <div class="sb-live-box">
                <div class="sb-live-label">Din samlede sætning</div>
                <div class="sb-live-sentence" id="free-live-sentence-klasse"></div>
                <button class="sb-listen-btn" id="free-listen-btn-klasse">
                    <span>${m("volume","",{size:16})}</span> <span>Hør udtale</span>
                </button>
            </div>
        `;const a=[{id:"subjekt",title:"1. Hvem taler vi om?",role:"Subjekt",catClass:"sb-cat-subjekt",badgeClass:"badge-cat-subjekt",iconName:"user",options:["Læreren","Eleven","Kursisten","Kollegaen","Chefen","Manden","Kvinden","Gruppen"]},{id:"verbum",title:"2. Hvad laver personen / dyret?",role:"Verbum",catClass:"sb-cat-verbum",badgeClass:"badge-cat-verbum",iconName:"zap",options:["læser i","skriver med","løser","stiller","åbner","tænder for","holder","kigger på"]},{id:"objekt",title:"3. Hvilken genstand eller ting?",role:"Objekt (Ting)",catClass:"sb-cat-objekt",badgeClass:"badge-cat-objekt",iconName:"tag",options:["en bog","en blyant","en opgave","et spørgsmål","computeren","et møde","et brev","uret"]},{id:"sted",title:"4. Hvor sker det?",role:"Sted (Rum)",catClass:"sb-cat-sted",badgeClass:"badge-cat-sted",iconName:"mapPin",options:["i klassen","på kontoret","ved bordet","på stolen","foran tavlen","ved computeren","i lokalet","ved vinduet"]}];let o=["Læreren","skriver med","en blyant","ved bordet"];const c=E.querySelector("#free-builder-rows-klasse"),s=E.querySelector("#free-live-sentence-klasse"),d=E.querySelector("#free-listen-btn-klasse");function i(){s.innerHTML=`
                <span class="grammar-word word-substantiv">${o[0]}</span>
                <span class="grammar-word word-verbum">${o[1]}</span>
                <span class="grammar-word word-substantiv">${o[2]}</span>
                <span class="grammar-word word-sted">${o[3]}</span>.
            `}d.onclick=()=>{z(`${o[0]} ${o[1]} ${o[2]} ${o[3]}`)},a.forEach((l,t)=>{const f=document.createElement("div");f.className=`sb-category-row ${l.catClass}`;const g=e!=="da"?We(l.title,e):"";f.innerHTML=`
                <div class="sb-category-header">
                    <div class="sb-category-title" style="display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap;">
                        <span>${m(l.iconName,"",{size:18})}</span>
                        <span>${l.title}</span>
                        ${g?`<span class="sb-cat-trans" style="font-size: 0.88rem; opacity: 0.85; font-weight: normal; color: #a7f3d0;">(${g})</span>`:""}
                    </div>
                    <span class="sb-category-badge ${l.badgeClass}">${l.role}</span>
                </div>
                <div class="sb-chips-grid"></div>
            `;const p=f.querySelector(".sb-chips-grid");l.options.forEach(b=>{const u=document.createElement("button");u.className=`sb-chip-btn ${o[t]===b?"selected":""}`,u.textContent=b,u.onclick=()=>{o[t]=b,p.querySelectorAll(".sb-chip-btn").forEach(v=>v.classList.remove("selected")),u.classList.add("selected"),i(),z(b)},p.appendChild(u)}),c.appendChild(f)}),i()}const ee=[{context:"Læreren retter en dansk opgave på papiret.",subjekt:"Læreren",verbum:"skriver med",sted:"ved bordet",questionPrompt:"Hvad skriver læreren med ved bordet?",targetWord:"en blyant",distractors:["en stol","en taske","et vindue"],pedagogyNote:"Man skriver med en spidset blyant på papiret."},{context:"Eleven forstår ikke et ord i grammatikken.",subjekt:"Eleven",verbum:"stiller",sted:"i timen",questionPrompt:"Hvad stiller eleven i timen?",targetWord:"et spørgsmål",distractors:["et ur","et billede","en lampe"],pedagogyNote:"Man rækker hånden op og stiller et spørgsmål til læreren."},{context:"Kursisten forbereder sig til dagens læseundervisning.",subjekt:"Kursisten",verbum:"læser i",sted:"i klassen",questionPrompt:"Hvad læser kursisten i i klassen?",targetWord:"en bog",distractors:["en computer","en telefon","et møde"],pedagogyNote:"Kursisten fordyber sig og læser teksten i bogen."},{context:"Manden sætter sig ved sit skrivebord for at arbejde.",subjekt:"Manden",verbum:"tænder for",sted:"på kontoret",questionPrompt:"Hvad tænder manden for på kontoret?",targetWord:"computeren",distractors:["tasken","stolen","brevet"],pedagogyNote:"Manden tænder skærmen og computeren for at skrive e-mails."},{context:"Postbudet har lige afleveret dagens vigtige post.",subjekt:"Chefen",verbum:"åbner",sted:"ved bordet",questionPrompt:"Hvad åbner chefen ved bordet?",targetWord:"et brev",distractors:["en blyant","en tavle","et ur"],pedagogyNote:"Chefen sprætter konvolutten op og læser brevet."},{context:"Eleverne har fået udleveret dagens grammatikøvelse.",subjekt:"Pigen",verbum:"løser",sted:"i lokalet",questionPrompt:"Hvad løser pigen i lokalet?",targetWord:"en opgave",distractors:["en stol","et vindue","en lampe"],pedagogyNote:"Pigen tænker sig godt om og løser opgaven."},{context:"Kollegerne samles i mødelokalet for at aftale nye projekter.",subjekt:"Gruppen",verbum:"holder",sted:"på kontoret",questionPrompt:"Hvad holder gruppen på kontoret?",targetWord:"et møde",distractors:["en taske","en blyant","en bog"],pedagogyNote:"Kollegerne diskuterer og holder et vigtigt møde."},{context:"Læreren vil se, hvor mange minutter der er tilbage af timen.",subjekt:"Læreren",verbum:"kigger på",sted:"på væggen",questionPrompt:"Hvad kigger læreren på på væggen?",targetWord:"uret",distractors:["bordet","brevet","sproget"],pedagogyNote:"Uret viser præcis hvad klokken er."}];let _=0;const Te=new Set;function Ce(){h.innerHTML="";const e=ee[_],n=document.createElement("div");n.className="sb-task-header";const a=document.createElement("div");a.innerHTML=`
            <div style="font-size: 0.85rem; color: #38bdf8; font-weight: 800; text-transform: uppercase;">
                Udfordring ${_+1} af ${ee.length}
            </div>
            <h3 style="font-size: 1.5rem; color: white; margin: 0.2rem 0;">Find tingen & saml puslespillet</h3>
        `,n.appendChild(a);const o=document.createElement("div");o.className="sb-task-pills",ee.forEach((k,y)=>{const $=document.createElement("div");$.className=`sb-task-pill ${y===_?"active":""} ${Te.has(y)?"done":""}`,$.textContent=y+1,$.onclick=()=>{_=y,Ce()},o.appendChild($)}),n.appendChild(o),h.appendChild(n);const c=q(),s=te(0,c),d=te(1,c),i=te(2,c),l=te(3,c),t=c!=="da"?Ve(e.context,c):"",f=c!=="da"?Ge(e.questionPrompt,c):"",g=document.createElement("div");g.className="sb-context-card",g.innerHTML=`
            <div class="sb-context-title" style="display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.25rem; text-align: center;">
                <div style="display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
                    <span>${m("mapPin","",{size:16})}</span>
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
        `,h.appendChild(p);const b=document.createElement("div");b.className="sb-options-grid";const u=[e.targetWord,...e.distractors].sort(()=>Math.random()-.5),v=document.createElement("div");v.className="sb-puzzle-section",v.style.display="none",u.forEach(k=>{const y=document.createElement("button");y.className="sb-option-btn",y.textContent=k,y.onclick=()=>{y.classList.contains("correct")||(k===e.targetWord?(y.classList.add("correct"),b.querySelectorAll(".sb-option-btn").forEach($=>{$!==y&&($.style.opacity="0.4"),$.style.pointerEvents="none"}),z(k),Ae(v,e),v.style.display="block",v.scrollIntoView({behavior:"smooth",block:"nearest"})):(y.classList.add("incorrect"),z("Nej, prøv igen"),setTimeout(()=>y.classList.remove("incorrect"),600)))},b.appendChild(y)}),h.appendChild(b),h.appendChild(v)}function Ae(e,n){const a=q();e.innerHTML=`
            <div class="sb-puzzle-title" style="display: flex; align-items: center; gap: 0.5rem;">
                <span>${m("puzzle","",{size:20})}</span>
                <span>Trin 2: Puslespillet – Saml hele sætningen!</span>
            </div>
            <div class="sb-puzzle-desc">
                Klik på brikkerne i den rigtige danske ordstilling: <strong>1. Hvem ➔ 2. Handling ➔ 3. Hvilken ting ➔ 4. Hvor</strong>.
            </div>

            <!-- 4 Slots -->
            <div class="sb-puzzle-slots" id="klasse-puzzle-slots">
                <div class="sb-puzzle-slot slot-0" data-idx="0">
                    ${re(0,a)}
                </div>
                <div class="sb-puzzle-slot slot-1" data-idx="1">
                    ${re(1,a)}
                </div>
                <div class="sb-puzzle-slot slot-2" data-idx="2">
                    ${re(2,a)}
                </div>
                <div class="sb-puzzle-slot slot-3" data-idx="3">
                    ${re(3,a)}
                </div>
            </div>

            <!-- Bank of chips -->
            <div class="sb-puzzle-bank" id="klasse-puzzle-bank"></div>

            <!-- Feedback -->
            <div class="sb-feedback-box" id="klasse-puzzle-feedback"></div>
        `;const o=[n.subjekt,n.verbum,n.targetWord,n.sted],c=[...o].sort(()=>Math.random()-.5);let s=[null,null,null,null];const d=e.querySelector("#klasse-puzzle-slots"),i=e.querySelector("#klasse-puzzle-bank"),l=e.querySelector("#klasse-puzzle-feedback");function t(){d.querySelectorAll(".sb-puzzle-slot").forEach((p,b)=>{const u=s[b],v=te(b,a);u?(p.className=`sb-puzzle-slot filled slot-${b}`,p.innerHTML=Ye(u,v.role),p.onclick=()=>{s[b]=null,t()}):(p.className=`sb-puzzle-slot slot-${b}`,p.innerHTML=re(b,a),p.onclick=null)}),i.innerHTML="";const g={};s.filter(Boolean).forEach(p=>g[p]=(g[p]||0)+1),c.forEach(p=>{const b=document.createElement("button");b.className="sb-puzzle-chip",b.textContent=p,(g[p]||0)>0?(b.classList.add("placed"),g[p]--):b.onclick=()=>{const v=s.indexOf(null);v!==-1&&(s[v]=p,z(p),t())},i.appendChild(b)}),s.includes(null)?l.innerHTML="":f()}function f(){const g=s.every((b,u)=>b===o[u]),p=`${s[0]} ${s[1]} ${s[2]} ${s[3]}.`;g?(Te.add(_),z(p),l.innerHTML=`
                    <div class="sb-feedback-msg success" style="display: inline-flex; align-items: center; gap: 0.5rem;">
                        <span>${m("check","",{size:18})}</span>
                        <span>Fantastisk! "<strong>${p}</strong>"</span>
                    </div>
                    <div style="color: var(--by-text-muted, #a7f3d0); font-size: 0.95rem; margin-bottom: 0.8rem; display: flex; align-items: center; justify-content: center; gap: 0.4rem;">
                        <span>${m("lightbulb","",{size:16})}</span>
                        <span>${n.pedagogyNote}</span>
                    </div>
                    <div class="sb-action-row">
                        <button class="sb-listen-btn" id="klasse-listen-full">
                            <span>${m("volume","",{size:16})}</span> <span>Hør sætningen igen</span>
                        </button>
                        <button class="sb-action-btn" id="klasse-next-btn">
                            ${_<ee.length-1?"Næste opgave ➔":"Start forfra ➔"}
                        </button>
                    </div>
                `,l.querySelector("#klasse-listen-full").onclick=()=>z(p),l.querySelector("#klasse-next-btn").onclick=()=>{_=(_+1)%ee.length,Ce()}):(l.innerHTML=`
                    <div class="sb-feedback-msg error">
                        ✗ Rækkefølgen er ikke helt rigtig.
                    </div>
                    <div style="color: var(--by-text-muted, #a7f3d0); font-size: 0.95rem; margin-bottom: 0.6rem;">
                        Husk rækkefølgen på dansk: 1. Hvem (Subjekt) ➔ 2. Handling (Verbum) ➔ 3. Hvilken ting (Objekt) ➔ 4. Hvor (Sted).
                    </div>
                    <button class="sb-action-btn" id="klasse-retry-btn" style="background: #475569;">
                        Nulstil brikker
                    </button>
                `,l.querySelector("#klasse-retry-btn").onclick=()=>{s=[null,null,null,null],t()})}t()}De(),Ce(),fe.appendChild(J),N.appendChild(fe);const Re=ne&&(ne.subPath||ne.activeTab||ne.tab)||"tab_vrimmel";ke(Re),V.appendChild(H)}export{Ze as renderKlasseKontorView};
