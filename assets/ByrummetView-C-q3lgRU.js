import{h as n,g as L,c as Be,C as Oe,D as Ke,E as Ye,F as Ue}from"./translations-bundle-D79NwlJG.js";import{e as _e,h as Fe}from"./index-CQX9KAn1.js";import{s as xe}from"./shuffle-X2-kEKJo.js";import{r as c}from"./designSystemIcons-BbycS5p3.js";import{g as te,r as ne,a as Qe}from"./puzzle_slot_hints-B75U4nRH.js";function nr($e,_,h={}){$e.innerHTML="";const $=document.createElement("div");$.className="view-container byrum-vrimmel-view";const he=document.createElement("div");he.className="top-bar";const oe=document.createElement("button");if(oe.className="back-btn",oe.innerHTML=`← ${n("back")}`,oe.onclick=()=>_("top100_substantiver"),he.appendChild(oe),$.appendChild(he),h&&h.returnTo){const e=document.createElement("div");e.className="return-nav-banner";const r=h.focusWord?`"${h.focusWord}"`:"målordet";e.innerHTML=`
            <div class="return-banner-left">
                <span class="badge-b-pulse">Mulighed B</span>
                <span>Du undersøger ${r} i vrimlebilledet.</span>
            </div>
            <button class="return-banner-btn" id="return-task-btn">
                ← Tilbage til din opgave i Byen og gaden
            </button>
        `,e.querySelector("#return-task-btn").onclick=()=>{_(h.returnTo,{activeTab:h.returnTab||"tab_saetning",taskIdx:h.returnTaskIdx||0})},$.appendChild(e)}function w(e){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const r=new SpeechSynthesisUtterance(e);r.lang="da-DK",r.rate=.9,window.speechSynthesis.speak(r)}const Ne=document.createElement("style");Ne.textContent=`
        .byrum-vrimmel-view {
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
        .return-nav-banner {
            background: linear-gradient(135deg, #0284c7, #2563eb);
            border: 2px solid #38bdf8;
            border-radius: 14px;
            padding: 0.85rem 1.4rem;
            margin-bottom: 1.5rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
            box-shadow: 0 8px 25px rgba(2, 132, 199, 0.4);
            flex-wrap: wrap;
            animation: fadeIn 0.3s ease;
        }
        .return-banner-left {
            display: flex;
            align-items: center;
            gap: 0.8rem;
            color: white;
            font-size: 1.05rem;
        }
        .badge-b-pulse {
            background: #f59e0b;
            color: #0f172a;
            font-weight: 800;
            padding: 0.25rem 0.6rem;
            border-radius: 6px;
            font-size: 0.8rem;
            text-transform: uppercase;
        }
        .return-banner-btn {
            background: white;
            color: #0f172a;
            font-weight: 800;
            font-size: 0.95rem;
            padding: 0.6rem 1.2rem;
            border-radius: 10px;
            border: none;
            cursor: pointer;
            transition: all 0.2s ease;
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        }
        .return-banner-btn:hover {
            background: #f8fafc;
            transform: translateY(-2px);
            box-shadow: 0 6px 16px rgba(0,0,0,0.3);
        }
        .vrimmel-hotspot.b-test-spotlight {
            transform: translate(-50%, -50%) scale(1.6) !important;
            box-shadow: 0 0 25px 6px #f59e0b, 0 0 40px 12px rgba(245, 158, 11, 0.5) !important;
            border-color: #fef08a !important;
            z-index: 50 !important;
            animation: pulseBig 1s infinite alternate !important;
        }
        @keyframes pulseBig {
            from { transform: translate(-50%, -50%) scale(1.3); }
            to { transform: translate(-50%, -50%) scale(1.7); }
        }

        /* Verb Bridge CTA Card (Model B) & Quick Peek (Model A) */
        .verb-bridge-cta-card {
            background: linear-gradient(135deg, rgba(239, 68, 68, 0.22), rgba(249, 115, 22, 0.22));
            border: 2px solid rgba(239, 68, 68, 0.55);
            border-radius: 18px;
            padding: 1.6rem 1.8rem;
            margin: 1.4rem 0;
            text-align: center;
            box-shadow: 0 10px 25px rgba(239, 68, 68, 0.25);
            animation: fadeIn 0.35s ease;
        }
        .verb-bridge-badge {
            display: inline-block;
            background: #ef4444;
            color: white;
            font-weight: 800;
            font-size: 0.82rem;
            padding: 0.3rem 0.85rem;
            border-radius: 20px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 0.7rem;
        }
        .verb-bridge-title {
            font-size: 1.35rem;
            font-weight: 800;
            color: white;
            margin-bottom: 0.5rem;
        }
        .verb-bridge-desc {
            color: #cbd5e1;
            font-size: 1rem;
            line-height: 1.55;
            max-width: 640px;
            margin: 0 auto 1.3rem;
        }
        .verb-bridge-action-btn {
            background: linear-gradient(135deg, #ef4444, #dc2626);
            color: white;
            border: none;
            padding: 0.85rem 1.8rem;
            border-radius: 14px;
            font-weight: 800;
            font-size: 1.05rem;
            cursor: pointer;
            transition: all 0.2s ease;
            box-shadow: 0 4px 15px rgba(239, 68, 68, 0.4);
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
        }
        .verb-bridge-action-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(239, 68, 68, 0.6);
            background: linear-gradient(135deg, #f87171, #ef4444);
        }
        .verb-quick-info-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            margin-left: 0.35rem;
            opacity: 0.75;
            font-size: 0.82rem;
            transition: all 0.2s ease;
        }
        .verb-quick-info-btn:hover {
            opacity: 1;
            transform: scale(1.2);
        }
        .clickable-verb-peek {
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .clickable-verb-peek:hover {
            color: #fca5a5 !important;
            text-decoration: underline dotted #ef4444;
        }
        .verb-chip-info-tag {
            font-size: 0.8rem;
            margin-left: 0.3rem;
            opacity: 0.85;
        }

        .byrum-vrimmel-view .ds-icon-emoji {
            display: none !important;
        }
        .byrum-vrimmel-view .ds-icon-svg {
            display: inline-flex !important;
            align-items: center;
            justify-content: center;
            vertical-align: -0.15em;
            color: currentColor;
        }
        .byrum-vrimmel-view .ds-icon-svg svg {
            display: inline-block;
            vertical-align: middle;
            stroke: currentColor;
        }

        .byrum-hero-header {
            text-align: center;
            margin-bottom: 2rem;
        }
        .byrum-hero-header h1 {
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
        .byrum-hero-header .byrum-hero-icon {
            display: inline-flex;
            align-items: center;
            color: #FFFFFF;
        }
        .byrum-hero-header p {
            color: #FFFFFF !important;
            font-size: 1.1rem;
            max-width: 780px;
            margin: 0 auto;
            line-height: 1.5;
            opacity: 0.95;
        }

        /* Tabs Navigation */
        .byrum-tabs {
            display: flex;
            justify-content: center;
            flex-wrap: wrap;
            gap: 0.6rem;
            margin-bottom: 2rem;
            background: var(--by-surface-input, #02220e);
            padding: 0.5rem;
            border-radius: 16px;
            border: 1.5px solid var(--by-border, #136832);
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
        }
        .byrum-tab-btn {
            background: transparent;
            color: var(--by-text-muted, #a7f3d0);
            border: none;
            padding: 0.7rem 1.2rem;
            border-radius: 12px;
            font-weight: 700;
            font-size: 0.95rem;
            cursor: pointer;
            transition: all 0.25s ease;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .byrum-tab-btn:hover {
            color: #ffffff;
            background: var(--by-surface-hover, #0c4f24);
        }
        .byrum-tab-btn.active {
            background: var(--by-primary, #22c55e);
            color: #02220e;
            font-weight: 800;
            box-shadow: 0 4px 14px rgba(34, 197, 94, 0.45);
        }

        /* Panels */
        .byrum-panel {
            display: none;
            animation: fadeIn 0.3s ease;
        }
        .byrum-panel.active {
            display: block;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(6px); }
            to { opacity: 1; transform: translateY(0); }
        }

        /* Stage Card */
        .vrimmel-card {
            background: var(--by-surface, #073518);
            border: 1.5px solid var(--by-border, #136832);
            border-radius: 20px;
            padding: 1.5rem;
            margin-bottom: 2rem;
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.45);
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
        .radar-toggle-wrapper {
            display: flex;
            align-items: center;
            gap: 1rem;
        }
        .radar-toggle-btn {
            background: var(--by-surface-input, #02220e);
            color: #f1f5f9;
            border: 1.5px solid var(--by-border, #136832);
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
        .radar-toggle-btn:hover {
            background: var(--by-surface-hover, #0c4f24);
            border-color: var(--by-primary, #22c55e);
        }
        .radar-toggle-btn.active {
            background: linear-gradient(135deg, #0284c7, #ea580c);
            border-color: #38bdf8;
            box-shadow: 0 0 20px rgba(56, 189, 248, 0.5);
            color: white;
        }
        .pure-image-toggle-btn {
            background: var(--by-surface-input, #02220e);
            color: #f1f5f9;
            border: 1.5px solid var(--by-border, #136832);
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
            background: linear-gradient(135deg, #059669, #10b981);
            border-color: #34d399;
            box-shadow: 0 0 18px rgba(16, 185, 129, 0.5);
            color: white;
        }
        .vrimmel-stage.pure-mode .vrimmel-hotspot {
            display: none !important;
        }
        .radar-legend {
            display: flex;
            align-items: center;
            gap: 1.2rem;
            font-size: 0.9rem;
        }
        .legend-item {
            display: flex;
            align-items: center;
            gap: 0.4rem;
        }
        .legend-dot-en { width: 14px; height: 14px; border-radius: 50%; background: #38bdf8; box-shadow: 0 0 8px #38bdf8; }
        .legend-dot-et { width: 14px; height: 14px; border-radius: 50%; background: #f97316; box-shadow: 0 0 8px #f97316; }

        /* Stage */
        .vrimmel-stage {
            position: relative;
            width: 100%;
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
            line-height: 0;
            background: #0f172a;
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
            background: rgba(30, 41, 59, 0.85);
            color: #f8fafc;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.6);
        }
        .vrimmel-hotspot:hover {
            transform: translate(-50%, -50%) scale(1.3);
            z-index: 20;
            background: #3b82f6;
            color: white;
        }

        /* Radar Active Pulses */
        .radar-active .vrimmel-hotspot.hotspot-en {
            background: rgba(2, 132, 199, 0.92);
            color: white;
            border-color: #7dd3fc;
            box-shadow: 0 0 14px rgba(56, 189, 248, 0.9);
            animation: pulseBlue 1.6s infinite;
        }
        .radar-active .vrimmel-hotspot.hotspot-et {
            background: rgba(234, 88, 12, 0.92);
            color: white;
            border-color: #fdba74;
            box-shadow: 0 0 14px rgba(249, 115, 22, 0.9);
            animation: pulseOrange 1.6s infinite;
        }
        @keyframes pulseBlue {
            0%, 100% { transform: translate(-50%, -50%) scale(1); box-shadow: 0 0 10px #38bdf8; }
            50% { transform: translate(-50%, -50%) scale(1.22); box-shadow: 0 0 22px #38bdf8; }
        }
        @keyframes pulseOrange {
            0%, 100% { transform: translate(-50%, -50%) scale(1); box-shadow: 0 0 10px #f97316; }
            50% { transform: translate(-50%, -50%) scale(1.22); box-shadow: 0 0 22px #f97316; }
        }

        /* Detail card */
        .hotspot-detail-card {
            background: var(--by-surface, #073518);
            border: 1.5px solid var(--by-border, #136832);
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
        .detail-forms { font-size: 0.95rem; color: #94a3b8; margin-bottom: 0.5rem; }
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
            background: #0f172a;
            color: #f8fafc;
            border: 2px solid #64748b;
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
            border-color: #38bdf8;
            background: #1e293b;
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
            border: 1.5px solid var(--by-border, #136832);
            border-radius: 18px;
            padding: 1.5rem;
            margin-top: 2rem;
            box-shadow: 0 8px 24px rgba(0,0,0,0.3);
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
            background: var(--by-surface-input, #02220e);
            color: var(--by-text-muted, #a7f3d0);
            border: 1px solid var(--by-border, #136832);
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
            border: 1.5px solid var(--by-border, #136832);
            padding: 0.5rem 1rem;
            border-radius: 12px;
            font-weight: 700;
            font-size: 0.9rem;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .sort-word-chip:hover {
            background: var(--by-surface-hover, #0c4f24);
            border-color: var(--by-primary, #22c55e);
            transform: translateY(-2px);
        }
        .sort-word-chip.selected {
            border-color: var(--by-primary, #22c55e);
            box-shadow: 0 0 14px rgba(34, 197, 94, 0.6);
            background: var(--by-surface-input, #02220e);
        }
        .sort-word-chip.placed { opacity: 0.35; pointer-events: none; background: #041d0b; text-decoration: line-through; }
        .reset-sort-btn {
            background: var(--by-surface-input, #02220e);
            color: white;
            border: 1.5px solid var(--by-border, #136832);
            padding: 0.6rem 1.2rem;
            border-radius: 10px;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .reset-sort-btn:hover { background: var(--by-surface-hover, #0c4f24); }

        /* Detective Cards */
        .mission-card {
            background: var(--by-surface, #073518);
            border: 1.5px solid var(--by-border, #136832);
            border-radius: 20px;
            padding: 2rem;
            max-width: 800px;
            margin: 0 auto;
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.45);
        }
        .mission-badge {
            display: inline-block; background: #f59e0b; color: #000; font-weight: 800;
            font-size: 0.85rem; padding: 0.3rem 0.8rem; border-radius: 20px; text-transform: uppercase; margin-bottom: 0.6rem;
        }
        .clues-grid {
            display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 1rem; margin-bottom: 2rem;
        }
        .clue-btn {
            background: var(--by-surface-input, #02220e); border: 1.5px solid var(--by-border, #136832); color: white; padding: 1.2rem;
            border-radius: 14px; font-size: 1.1rem; font-weight: 700; cursor: pointer; transition: all 0.25s ease;
            text-align: center; display: flex; flex-direction: column; align-items: center; gap: 0.4rem;
        }
        .clue-btn:hover { border-color: var(--by-primary, #22c55e); background: var(--by-surface-hover, #0c4f24); transform: translateY(-3px); }
        .clue-btn.selected-correct {
            background: linear-gradient(135deg, #16a34a, #15803d) !important;
            border-color: #86efac !important;
            color: #ffffff !important;
            font-weight: 800 !important;
            box-shadow: 0 4px 16px rgba(34, 197, 94, 0.6) !important;
        }
        .clue-btn.selected-wrong {
            background: linear-gradient(135deg, #dc2626, #b91c1c) !important;
            border-color: #fca5a5 !important;
            color: #ffffff !important;
            font-weight: 800 !important;
            box-shadow: 0 4px 16px rgba(239, 68, 68, 0.6) !important;
        }
        .mission-next-btn {
            background: var(--by-primary, #22c55e); color: #02220e; font-weight: 800; border: none; padding: 0.8rem 1.6rem;
            border-radius: 12px; font-size: 1rem; cursor: pointer; transition: all 0.2s ease;
            box-shadow: 0 4px 14px rgba(34, 197, 94, 0.45);
        }

        /* Micro-story */
        .story-container {
            max-width: 800px; margin: 0 auto; background: var(--by-surface, #073518);
            border: 1.5px solid var(--by-border, #136832); border-radius: 20px; padding: 2rem;
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.45);
        }
        .story-nav-pills {
            display: flex; gap: 0.6rem; justify-content: center; flex-wrap: wrap; margin-bottom: 1.8rem;
        }
        .story-nav-btn {
            background: var(--by-surface-input, #02220e); color: var(--by-text-muted, #a7f3d0); border: 1.5px solid var(--by-border, #136832); padding: 0.6rem 1.2rem;
            border-radius: 12px; font-weight: 700; font-size: 0.95rem; cursor: pointer; transition: all 0.2s ease;
        }
        .story-nav-btn:hover { border-color: var(--by-primary, #22c55e); background: var(--by-surface-hover, #0c4f24); color: white; transform: translateY(-2px); }
        .story-nav-btn.active {
            background: var(--by-primary, #22c55e); color: #02220e; font-weight: 800; border-color: #86efac; box-shadow: 0 4px 14px rgba(34, 197, 94, 0.45);
        }
        .story-step-card {
            background: var(--by-surface-input, #02220e); border-radius: 16px; padding: 1.5rem; margin-bottom: 1.5rem; border: 1px solid var(--by-border, #136832); border-left: 5px solid var(--by-primary, #22c55e);
            transition: all 0.3s ease;
        }
        .story-options-row { display: flex; flex-wrap: wrap; gap: 0.6rem; margin-top: 0.8rem; }
        .story-opt-btn {
            background: #0b3d1b; color: white; border: 1.5px solid var(--by-border, #136832); padding: 0.6rem 1.2rem;
            border-radius: 10px; font-weight: 700; cursor: pointer; transition: all 0.2s ease;
        }
        .story-opt-btn:hover { background: #125727; border-color: var(--by-primary, #22c55e); }
        .story-opt-btn.correct { background: linear-gradient(135deg, #16a34a, #15803d) !important; border-color: #86efac !important; color: #ffffff !important; font-weight: 800 !important; }
        .story-opt-btn.wrong { background: linear-gradient(135deg, #dc2626, #b91c1c) !important; border-color: #fca5a5 !important; color: white !important; font-weight: 800 !important; }
        .story-explanation-box {
            background: rgba(34, 197, 94, 0.2); border: 1.5px solid var(--by-primary, #22c55e); border-radius: 14px;
            padding: 1.2rem; margin-top: 1.5rem; font-size: 1rem; color: var(--by-text-muted, #a7f3d0); text-align: center;
        }

        /* Overemne & underemne (Model C) */
        .category-card {
            max-width: 800px; margin: 0 auto; background: var(--by-surface, #073518);
            border: 1.5px solid var(--by-border, #136832); border-radius: 20px; padding: 2rem;
            text-align: center; box-shadow: 0 8px 30px rgba(0, 0, 0, 0.45);
        }
        .category-badge {
            display: inline-flex; align-items: center; justify-content: center; gap: 0.4rem;
            background: #8b5cf6; color: white; font-weight: 800;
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
            background: var(--by-surface-input, #02220e); border: 1.5px solid var(--by-border, #136832); color: white; padding: 1.1rem;
            border-radius: 14px; font-size: 1.1rem; font-weight: 700; cursor: pointer; transition: all 0.2s ease;
            text-align: center;
        }
        .category-opt-btn:hover { border-color: var(--by-primary, #22c55e); background: var(--by-surface-hover, #0c4f24); transform: translateY(-2px); }
        .category-opt-btn.selected-correct {
            background: linear-gradient(135deg, #16a34a, #15803d) !important; border-color: #86efac !important; color: #ffffff !important; font-weight: 800 !important;
        }
        .category-opt-btn.selected-wrong {
            background: linear-gradient(135deg, #dc2626, #b91c1c) !important; border-color: #fca5a5 !important; color: #f87171 !important; font-weight: 800 !important;
        }

        /* =========================================
           TAB 5: SÆTNINGSBYGGER (UDFORSK & OPGAVER)
           ========================================= */
        .sentence-builder-card {
            max-width: 960px;
            margin: 0 auto;
            background: var(--by-surface, #073518);
            border: 1.5px solid var(--by-border, #136832);
            border-radius: 20px;
            padding: 2rem;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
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
            border: 1.5px solid var(--by-border, #136832);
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
            border-color: #86efac;
            box-shadow: 0 4px 15px rgba(34, 197, 94, 0.45);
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
            background: var(--by-surface-input, #02220e);
            border-radius: 14px;
            padding: 1rem 1.2rem;
            border: 1px solid var(--by-border, #136832);
            border-left: 4px solid #64748b;
            box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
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
            color: #ffffff;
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
        .badge-cat-subjekt { background: rgba(34, 197, 94, 0.2); color: #86efac; border: 1px solid rgba(34, 197, 94, 0.4); }
        .badge-cat-verbum { background: rgba(239, 68, 68, 0.2); color: #fca5a5; border: 1px solid rgba(239, 68, 68, 0.4); }
        .badge-cat-objekt { background: rgba(34, 197, 94, 0.2); color: #86efac; border: 1px solid rgba(34, 197, 94, 0.4); }
        .badge-cat-sted { background: rgba(2, 132, 199, 0.2); color: #93c5fd; border: 1px solid rgba(2, 132, 199, 0.4); }

        .sb-chips-grid {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
        }
        .sb-chip-btn {
            background: rgba(255, 255, 255, 0.08);
            color: #f8fafc;
            border: 1.5px solid rgba(255, 255, 255, 0.18);
            padding: 0.55rem 1rem;
            border-radius: 10px;
            font-size: 0.95rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .sb-chip-btn:hover {
            color: white;
            background: rgba(255, 255, 255, 0.16);
            border-color: rgba(255, 255, 255, 0.35);
            transform: translateY(-2px);
        }
        .sb-chip-btn.selected {
            font-weight: 800;
            transform: translateY(-2px);
        }
        /* LØSNING 1: SOLIDE BRIKKER */
        .sb-cat-subjekt .sb-chip-btn.selected,
        .sb-cat-objekt .sb-chip-btn.selected {
            background: linear-gradient(135deg, #16a34a 0%, #15803d 100%) !important;
            color: #FFFFFF !important;
            border: 1.5px solid #86efac !important;
            box-shadow: 0 4px 16px rgba(34, 197, 94, 0.65), 0 0 0 1px rgba(255, 255, 255, 0.2) inset !important;
            text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4) !important;
        }
        .sb-cat-verbum .sb-chip-btn.selected {
            background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%) !important;
            color: #FFFFFF !important;
            border: 1.5px solid #fca5a5 !important;
            box-shadow: 0 4px 16px rgba(239, 68, 68, 0.65), 0 0 0 1px rgba(255, 255, 255, 0.2) inset !important;
            text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4) !important;
        }
        .sb-cat-sted .sb-chip-btn.selected {
            background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%) !important;
            color: #FFFFFF !important;
            border: 1.5px solid #93c5fd !important;
            box-shadow: 0 4px 16px rgba(2, 132, 199, 0.65), 0 0 0 1px rgba(255, 255, 255, 0.2) inset !important;
            text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4) !important;
        }

        /* Live Result Box */
        .sb-live-box {
            background: var(--by-surface-input, #02220e);
            border: 2px solid var(--by-border, #136832);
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
            background: var(--by-surface, #073518);
            color: #f8fafc;
            border: 1.5px solid var(--by-primary, #22c55e);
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
            background: var(--by-surface-hover, #0c4f24);
            box-shadow: 0 0 15px rgba(34, 197, 94, 0.35);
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
            background: var(--by-surface-input, #02220e);
            color: var(--by-text-muted, #a7f3d0);
            border: 1px solid var(--by-border, #136832);
            font-size: 0.8rem;
            font-weight: 700;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.2s;
        }
        .sb-task-pill.active {
            border-color: var(--by-primary, #22c55e);
            color: #02220e;
            background: var(--by-primary, #22c55e);
            font-weight: 800;
        }
        .sb-task-pill.done {
            background: #16a34a;
            color: #ffffff;
            border-color: #22c55e;
        }

        /* Step 1: Semantic Match */
        .sb-context-card {
            background: var(--by-surface-input, #02220e);
            border: 1px solid var(--by-border, #136832);
            border-radius: 14px;
            padding: 1.2rem;
            margin-bottom: 1.5rem;
        }
        .sb-context-title {
            font-size: 1.05rem;
            color: var(--by-text-muted, #a7f3d0);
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
        .sb-context-chip.subjekt, .sb-context-chip.objekt { background: rgba(34, 197, 94, 0.2); color: #86efac; border: 1px solid rgba(34, 197, 94, 0.4); }
        .sb-context-chip.verbum { background: rgba(239, 68, 68, 0.2); color: #fca5a5; border: 1px solid rgba(239, 68, 68, 0.4); }
        .sb-context-chip.sted { background: rgba(2, 132, 199, 0.2); color: #93c5fd; border: 1px solid rgba(2, 132, 199, 0.4); }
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
            background: rgba(34, 197, 94, 0.12);
            border: 1px solid rgba(34, 197, 94, 0.3);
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
            background: var(--by-surface-input, #02220e);
            color: white;
            border: 1.5px solid var(--by-border, #136832);
            padding: 1rem 1.2rem;
            border-radius: 14px;
            font-size: 1.1rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
            text-align: center;
        }
        .sb-option-btn:hover {
            border-color: var(--by-primary, #22c55e);
            background: var(--by-surface-hover, #0c4f24);
            transform: translateY(-2px);
        }
        .sb-option-btn.correct {
            background: linear-gradient(135deg, #16a34a, #15803d) !important;
            border-color: #86efac !important;
            color: #ffffff !important;
            font-weight: 800 !important;
            box-shadow: 0 0 15px rgba(34, 197, 94, 0.5) !important;
        }
        .sb-option-btn.incorrect {
            background: linear-gradient(135deg, #dc2626, #b91c1c) !important;
            border-color: #fca5a5 !important;
            color: #ffffff !important;
            font-weight: 800 !important;
            animation: shakeBin 0.4s ease;
        }

        /* Step 2: Puzzle */
        .sb-puzzle-section {
            background: var(--by-surface-input, #02220e);
            border: 1px solid var(--by-border, #136832);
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
            color: var(--by-text-muted, #a7f3d0);
            margin-bottom: 1.2rem;
        }
        .sb-puzzle-slots {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
            gap: 1rem;
            margin-bottom: 1.5rem;
        }
        .sb-puzzle-slot {
            background: #041d0b;
            border: 2px dashed var(--by-border, #136832);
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
            box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.35);
        }
        .sb-puzzle-slot.slot-0 {
            border-color: rgba(34, 197, 94, 0.55);
            background: linear-gradient(180deg, rgba(34, 197, 94, 0.12) 0%, rgba(4, 29, 11, 0.95) 100%);
        }
        .sb-puzzle-slot.slot-1 {
            border-color: rgba(239, 68, 68, 0.55);
            background: linear-gradient(180deg, rgba(239, 68, 68, 0.12) 0%, rgba(4, 29, 11, 0.95) 100%);
        }
        .sb-puzzle-slot.slot-2 {
            border-color: rgba(34, 197, 94, 0.55);
            background: linear-gradient(180deg, rgba(34, 197, 94, 0.12) 0%, rgba(4, 29, 11, 0.95) 100%);
        }
        .sb-puzzle-slot.slot-3 {
            border-color: rgba(56, 189, 248, 0.55);
            background: linear-gradient(180deg, rgba(56, 189, 248, 0.12) 0%, rgba(4, 29, 11, 0.95) 100%);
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
            box-shadow: 0 4px 14px rgba(0, 0, 0, 0.45);
        }
        .sb-puzzle-slot.filled.slot-0 {
            background: linear-gradient(135deg, #16a34a, #15803d) !important;
            border-color: #86efac !important;
        }
        .sb-puzzle-slot.filled.slot-1 {
            background: linear-gradient(135deg, #dc2626, #b91c1c) !important;
            border-color: #fca5a5 !important;
        }
        .sb-puzzle-slot.filled.slot-2 {
            background: linear-gradient(135deg, #16a34a, #15803d) !important;
            border-color: #86efac !important;
        }
        .sb-puzzle-slot.filled.slot-3 {
            background: linear-gradient(135deg, #0284c7, #0369a1) !important;
            border-color: #93c5fd !important;
        }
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
            color: #ffffff;
            opacity: 0.8;
            transition: all 0.2s;
        }
        .sb-puzzle-slot.filled:hover .slot-remove {
            opacity: 1;
            transform: scale(1.1);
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
            background: rgba(0, 0, 0, 0.35);
            border: 1px solid var(--by-border, #136832);
            border-radius: 12px;
            min-height: 60px;
        }
        .sb-puzzle-chip {
            background: var(--by-surface, #073518);
            color: white;
            border: 1.5px solid var(--by-border, #136832);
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
            font-weight: 800;
            border: none;
            padding: 0.7rem 1.4rem;
            border-radius: 10px;
            font-size: 1rem;
            cursor: pointer;
            transition: all 0.2s ease;
            box-shadow: 0 4px 14px rgba(34, 197, 94, 0.45);
        }
        .sb-action-btn:hover {
            background: #4ade80;
            transform: translateY(-2px);
        }

        /* ==============================================================
           NORDISK SKIFERSTIL + 6px KØLIG MØRKEGRØN SUBSTANTIV-KANTLINJE
           ============================================================== */
        .byrum-vrimmel-view {
            --by-bg: #0f151d !important;
            --by-surface: #151a21 !important;
            --by-surface-hover: #232d3b !important;
            --by-surface-input: #1a212b !important;
            --by-border: rgba(203, 213, 225, 0.14) !important;
            --by-border-light: rgba(203, 213, 225, 0.22) !important;
            --by-primary: #2b6e78 !important;
            --by-text: #f8fafc !important;
            --by-text-muted: #cbd5e1 !important;
            --by-text-subtle: #94a3b8 !important;
            max-width: 1080px !important;
            font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif !important;
        }
        .byrum-vrimmel-view .byrum-hero-header {
            text-align: left !important;
            background: #151a21 !important;
            border: 1px solid rgba(203, 213, 225, 0.14) !important;
            border-left: 6px solid #1f6b4e !important;
            border-radius: 14px !important;
            padding: 1.25rem 1.4rem !important;
            margin-bottom: 1.2rem !important;
            box-shadow: none !important;
        }
        .byrum-vrimmel-view .byrum-hero-header h1 {
            font-size: 1.65rem !important;
            letter-spacing: -0.02em !important;
            margin: 0 0 0.4rem !important;
            color: #f8fafc !important;
        }
        .byrum-vrimmel-view .byrum-hero-header p {
            color: #cbd5e1 !important;
            opacity: 1 !important;
            font-size: 0.95rem !important;
            margin: 0 !important;
            max-width: 760px !important;
        }
        .byrum-vrimmel-view .byrum-tabs {
            background: #0f151d !important;
            border: 1px solid rgba(203, 213, 225, 0.14) !important;
            border-radius: 12px !important;
            padding: 0.38rem !important;
            box-shadow: none !important;
            gap: 0.38rem !important;
        }
        .byrum-vrimmel-view .byrum-tab-btn {
            background: transparent !important;
            color: #94a3b8 !important;
            border: 1px solid transparent !important;
            border-radius: 9px !important;
            font-size: 0.86rem !important;
            font-weight: 700 !important;
            padding: 0.5rem 0.95rem !important;
        }
        .byrum-vrimmel-view .byrum-tab-btn:hover {
            background: #1a212b !important;
            color: #f8fafc !important;
        }
        .byrum-vrimmel-view .byrum-tab-btn.active {
            background: #2b6e78 !important;
            border-color: #3d8b96 !important;
            color: #f8fafc !important;
            box-shadow: none !important;
        }
        .byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view .vrimmel-card,
        .byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view .mission-card,
        .byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view .story-container,
        .byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view .sorting-game-box,
        .byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view .hotspot-detail-card,
        .byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view .category-card,
        .byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view .sentence-builder-card {
            background: #151a21 !important;
            border: 1px solid rgba(203, 213, 225, 0.14) !important;
            border-left: 6px solid #1f6b4e !important;
            border-radius: 14px !important;
            box-shadow: none !important;
            color: #f8fafc !important;
        }
        .byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view .vrimmel-stage,
        .byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view .clue-btn,
        .byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view .story-step-card,
        .byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view .story-nav-btn,
        .byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view .sort-word-chip,
        .byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view .radar-toggle-btn,
        .byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view .pure-image-toggle-btn,
        .byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view .sb-context-card,
        .byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view .sb-question-box,
        .byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view .sb-live-box,
        .byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view .sb-puzzle-bank,
        .byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view .grammar-legend-bar {
            background: #0f151d !important;
            border: 1px solid rgba(203, 213, 225, 0.15) !important;
            border-radius: 10px !important;
            color: #e2e8f0 !important;
            box-shadow: none !important;
        }
        .byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view.byrum-vrimmel-view .vrimmel-stage {
            border-left: 6px solid #1f6b4e !important;
            border-radius: 12px !important;
        }
        .byrum-vrimmel-view .sb-puzzle-slot.slot-0,
        .byrum-vrimmel-view .sb-puzzle-slot.slot-2 {
            background: linear-gradient(180deg, rgba(34, 197, 94, 0.12) 0%, #0f151d 100%) !important;
        }
        .byrum-vrimmel-view .sb-puzzle-slot.slot-1 {
            background: linear-gradient(180deg, rgba(239, 68, 68, 0.12) 0%, #0f151d 100%) !important;
        }
        .byrum-vrimmel-view .sb-puzzle-slot.slot-3 {
            background: linear-gradient(180deg, rgba(56, 189, 248, 0.12) 0%, #0f151d 100%) !important;
        }
        .byrum-vrimmel-view .sb-action-btn,
        .byrum-vrimmel-view .listen-word-btn,
        .byrum-vrimmel-view .next-mission-btn {
            background: #2b6e78 !important;
            border: 1px solid #3d8b96 !important;
            color: #f8fafc !important;
            box-shadow: none !important;
            border-radius: 9px !important;
        }
        .byrum-vrimmel-view .sb-action-btn:hover,
        .byrum-vrimmel-view .listen-word-btn:hover,
        .byrum-vrimmel-view .next-mission-btn:hover {
            background: #35838f !important;
        }
    `,$.appendChild(Ne);const ke=document.createElement("div");ke.className="byrum-hero-header";const qe=n("byrum_hero_title").replace(/^[\s\p{Emoji}\uFE0F]+/u,"").trim()||"Byen";ke.innerHTML=`
        <h1><span class="byrum-hero-icon">${c("city","",{size:30})}</span> <span>${qe}</span></h1>
        <p>${n("byrum_hero_desc")}</p>
    `,$.appendChild(ke);const ae=document.createElement("div");ae.className="byrum-tabs";const Pe=[{id:"tab_vrimmel",label:n("tab_label_vrimmel"),icon:c("search","",{size:16})},{id:"tab_detektiv",label:n("tab_label_detektiv"),icon:c("eye","",{size:16})},{id:"tab_historie",label:n("tab_label_historie"),icon:c("thought","",{size:16})},{id:"tab_kontekst",label:n("tab_label_kontekst"),icon:c("layers","",{size:16})},{id:"tab_saetning",label:n("tab_label_saetning"),icon:c("edit","",{size:16})}];let Te="tab_vrimmel";Pe.forEach(e=>{const r=document.createElement("button");r.className=`byrum-tab-btn ${e.id===Te?"active":""}`,r.dataset.tab=e.id,r.innerHTML=`<span class="byrum-tab-icon">${e.icon}</span> <span>${e.label}</span>`,r.onclick=()=>ie(e.id),ae.appendChild(r)}),$.appendChild(ae);const S=document.createElement("div");$.appendChild(S);function ie(e){Te=e;const r=L();history.pushState(null,"","#/"+r+"/byrummet_vrimmel/"+e),ae.querySelectorAll(".byrum-tab-btn").forEach(s=>{s.classList.toggle("active",s.dataset.tab===e)}),S.querySelectorAll(".byrum-panel").forEach(s=>{s.classList.toggle("active",s.dataset.panel===e)})}const I=[{word:"en sol",clean:"sol",gender:"en",bestemt:"solen",flertal:"sole",x:65,y:8,iconName:"lightbulb",sentence:"Solen skinner."},{word:"en tid",clean:"tid",gender:"en",bestemt:"tiden",flertal:"tider",x:56,y:17,iconName:"clock",sentence:"Uret viser tiden."},{word:"en by",clean:"by",gender:"en",bestemt:"byen",flertal:"byer",x:35,y:25,iconName:"city",sentence:"Hun bor i en stor by."},{word:"et hus",clean:"hus",gender:"et",bestemt:"huset",flertal:"huse",x:10,y:15,iconName:"home",sentence:"Hun bor i et gult hus."},{word:"et vindue",clean:"vindue",gender:"et",bestemt:"vinduet",flertal:"vinduer",x:4,y:12,iconName:"home",sentence:"Vinduet er åbent."},{word:"en café",clean:"virksomhed",gender:"en",bestemt:"caféen",flertal:"caféer",x:21,y:32,iconName:"coffee",sentence:"De sidder på en café."},{word:"penge",clean:"penge",gender:"en",bestemt:"pengene",flertal:"penge",x:8.5,y:63,iconName:"tag",sentence:"Kunden bruger penge."},{word:"en krone",clean:"krone",gender:"en",bestemt:"kronen",flertal:"kroner",x:5.5,y:55,iconName:"tag",sentence:"Brødet koster tyve kroner."},{word:"et arbejde",clean:"arbejde",gender:"et",bestemt:"arbejdet",flertal:"arbejder",x:14,y:56,iconName:"fileText",sentence:"Hun har et godt arbejde."},{word:"en læge",clean:"læge",gender:"en",bestemt:"lægen",flertal:"læger",x:21,y:74,iconName:"stethoscope",sentence:"Lægen går på gaden."},{word:"en hund",clean:"hund",gender:"en",bestemt:"hunden",flertal:"hunde",x:29.5,y:88,iconName:"user",sentence:"Manden går med en hund."},{word:"et træ",clean:"træ",gender:"et",bestemt:"træet",flertal:"træer",x:39,y:24,iconName:"mapPin",sentence:"Der står et stort træ."},{word:"en kvinde",clean:"kvinde",gender:"en",bestemt:"kvinden",flertal:"kvinder",x:42,y:68,iconName:"user",sentence:"En kvinde cykler på gaden."},{word:"en tur",clean:"tur",gender:"en",bestemt:"turen",flertal:"ture",x:43.5,y:82,iconName:"bicycle",sentence:"Hun går en tur."},{word:"en vej",clean:"vej",gender:"en",bestemt:"vejen",flertal:"veje",x:47,y:74,iconName:"mapPin",sentence:"Der er biler og cykler på vejen."},{word:"en familie",clean:"familie",gender:"en",bestemt:"familien",flertal:"familier",x:50,y:58,iconName:"users",sentence:"En familie går en tur."},{word:"et barn",clean:"barn",gender:"et",bestemt:"barnet",flertal:"børn",x:55.5,y:63,iconName:"user",sentence:"Barnet smiler."},{word:"en plads",clean:"plads",gender:"en",bestemt:"pladsen",flertal:"pladser",x:63,y:56,iconName:"city",sentence:"Der er mange på pladsen."},{word:"en dreng",clean:"dreng",gender:"en",bestemt:"drengen",flertal:"drenge",x:62.5,y:58,iconName:"user",sentence:"En dreng leger i solen."},{word:"en pige",clean:"pige",gender:"en",bestemt:"pigen",flertal:"piger",x:82,y:53,iconName:"user",sentence:"En pige går i skole."},{word:"en skole",clean:"skole",gender:"en",bestemt:"skolen",flertal:"skoler",x:88,y:28,iconName:"graduationCap",sentence:"Børnene går i skole."},{word:"en dør",clean:"dør",gender:"en",bestemt:"døren",flertal:"døre",x:88,y:44,iconName:"door",sentence:"Døren er åben."},{word:"en ven",clean:"ven",gender:"en",bestemt:"vennen",flertal:"venner",x:93,y:60,iconName:"handshake",sentence:"Hun taler med en ven."},{word:"en cykel",clean:"cykel",gender:"en",bestemt:"cyklen",flertal:"cykler",x:71,y:76,iconName:"bicycle",sentence:"Manden har en flad cykel."},{word:"en mand",clean:"mand",gender:"en",bestemt:"manden",flertal:"mænd",x:78.5,y:71,iconName:"user",sentence:"Manden tager sig til hovedet."},{word:"et problem",clean:"problem",gender:"et",bestemt:"problemet",flertal:"problemer",x:75,y:68,iconName:"alertTriangle",sentence:"Manden har et problem: hjulet er fladt."}],Y=document.createElement("div");Y.className="byrum-panel active",Y.dataset.panel="tab_vrimmel";const U=document.createElement("div");U.className="vrimmel-card";const we=document.createElement("div");we.className="radar-control-bar";const Q=document.createElement("button");Q.className="pure-image-toggle-btn";const He=e=>{const r=typeof L=="function"&&L()==="en";Q.innerHTML=e?`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg><span>${r?"Show markers":"Vis pegefelter"}</span>`:`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg><span>${r?"Hide markers":"Skjul pegefelter"}</span>`};let X=!1;He(!1),Q.onclick=()=>{X=!X,J.classList.toggle("pure-mode",X),Q.classList.toggle("active",X),He(X)},we.appendChild(Q),U.appendChild(we);const J=document.createElement("div");J.className="vrimmel-stage";const se=document.createElement("img");se.src="assets/byrum_vrimmel.jpg",se.alt="Byrummet vrimlebillede",se.className="vrimmel-img",J.appendChild(se);const N=document.createElement("div");N.className="hotspot-detail-card",N.innerHTML=`
        <div>
            <div class="detail-word-badge badge-en">${n("byrum_default_badge")}</div>
            <div class="detail-main-word">${n("byrum_default_title")}</div>
            <div class="detail-forms">${n("byrum_default_desc")}</div>
        </div>
    `;const Le=[];I.forEach(e=>{const r=document.createElement("div");r.className=`vrimmel-hotspot hotspot-${e.gender}`,r.style.left=`${e.x}%`,r.style.top=`${e.y}%`,r.textContent="?",r.title=e.word,r.onclick=()=>{const s=L(),i=Be[e.word]?.[s]||(s!=="da"?Be[e.word]?.en:null),b=i?.meaning,l=i?.sentence;N.innerHTML=`
                <div style="flex: 1; min-width: 250px;">
                    <div>
                        <span class="badge-substantiv">${n("vrimmel_badge_substantiv")}</span>
                        <span class="detail-word-badge badge-${e.gender}">${e.gender==="en"?n("vrimmel_badge_en").replace(/^[\s\p{Emoji}\uFE0F]+/u,"").trim():n("vrimmel_badge_et").replace(/^[\s\p{Emoji}\uFE0F]+/u,"").trim()}</span>
                    </div>
                    <div class="detail-main-word" style="display: flex; align-items: center; gap: 0.6rem;">
                        <span>${c(e.iconName||"tag","",{size:24})}</span>
                        <span>${e.word}</span>
                        ${b?`<span style="font-size: 1.1rem; color: #a7f3d0; font-weight: 500; margin-left: 0.5rem;">(${b})</span>`:""}
                    </div>
                    <div class="detail-forms">${n("vrimmel_form_bestemt")} <strong>${e.bestemt}</strong> | ${n("vrimmel_form_flertal")} <strong>${e.flertal}</strong></div>
                    <div class="detail-sentence">"${_e(e.sentence)}"</div>
                    ${l?`<div style="font-size: 0.95rem; color: #a7f3d0; font-style: italic; margin-top: 0.2rem;">"${l}"</div>`:""}
                </div>
                <div style="display: flex; flex-direction: column; gap: 0.6rem; align-items: flex-start;">
                    <div style="display: flex; gap: 0.6rem; flex-wrap: wrap;">
                        <button class="listen-word-btn" id="listen-byrum-word">
                            <span>${c("volume","",{size:18})}</span> <span>${n("vrimmel_listen_btn")}</span>
                        </button>
                        <button class="mic-speak-btn" id="mic-byrum-word">
                            <span>${c("mic","",{size:18})}</span> <span>${n("vrimmel_mic_btn")}</span>
                        </button>
                    </div>
                    <div class="speech-feedback-box" id="speech-feedback-byrum"></div>
                </div>
            `,Fe(N,_,"tab_vrimmel"),N.querySelector("#listen-byrum-word").onclick=()=>{e.audioFile?new Audio(e.audioFile).play().catch(()=>w(e.word)):w(e.word)};const m=N.querySelector("#mic-byrum-word"),o=N.querySelector("#speech-feedback-byrum"),a=window.SpeechRecognition||window.webkitSpeechRecognition;if(!a)m.onclick=()=>{o.className="speech-feedback-box incorrect",o.textContent=n("vrimmel_mic_unsupported")};else{let t=null,f=!1;m.onclick=()=>{if(f&&t){t.stop();return}try{t=new a,t.lang="da-DK",t.interimResults=!1,t.maxAlternatives=1,t.onstart=()=>{f=!0,m.classList.add("listening"),m.innerHTML=`<span>${c("activity","",{size:18})}</span> <span>${n("vrimmel_mic_listening")}</span>`,o.className="speech-feedback-box listening",o.textContent=`${n("vrimmel_mic_prompt")} "${e.clean}"...`},t.onresult=u=>{const p=u.results[0][0].transcript.toLowerCase().trim(),d=p.replace(/[.,!?]/g,"").trim(),g=e.clean.toLowerCase().trim(),v=e.word.toLowerCase().trim();if(d===g||d===v||d.split(" ").includes(g)||g.includes(d)){o.className="speech-feedback-box correct";const K=n("vrimmel_mic_correct").replace(/^[\s\p{Emoji}\uFE0F]+/u,"").trim();o.innerHTML=`✓ ${K} <strong>"${p}"</strong>`}else o.className="speech-feedback-box incorrect",o.innerHTML=n("vrimmel_mic_incorrect").replace("{spoken}",p)},t.onerror=u=>{f=!1,m.classList.remove("listening"),m.innerHTML=`<span>${c("mic","",{size:18})}</span> <span>${n("vrimmel_mic_btn")}</span>`,u.error!=="no-speech"&&(o.className="speech-feedback-box incorrect",o.textContent=`Mikrofon: ${u.error}`)},t.onend=()=>{f=!1,m.classList.remove("listening"),m.innerHTML=`<span>${c("mic","",{size:18})}</span> <span>${n("vrimmel_mic_btn")}</span>`},t.start()}catch{o.className="speech-feedback-box incorrect",o.textContent="Kunne ikke starte mikrofonen."}}}e.audioFile?new Audio(e.audioFile).play().catch(()=>w(e.word)):w(e.word)},J.appendChild(r),Le.push({el:r,bw:e})}),U.appendChild(J),U.appendChild(N),Y.appendChild(U);const A=document.createElement("div");A.className="sorting-game-box";const V=document.createElement("div");V.className="sorting-header-row";const Ie=n("sort_byrum_title").replace(/^[\s\p{Emoji}\uFE0F]+/u,"").trim();V.innerHTML=`
        <div>
            <h3 style="font-size: 1.3rem; margin: 0; display: flex; align-items: center; gap: 0.5rem;">
                <span>${c("layers","",{size:20})}</span>
                <span>${Ie}</span>
            </h3>
            <p style="color: var(--by-text-muted, #a7f3d0); margin: 0.2rem 0 0; font-size: 0.95rem;">${n("sort_instruction")}</p>
        </div>
        <div class="sort-progress-badge" id="byrum-sort-progress">${n("sort_progress_text").replace("{n}",0).replace("{total}",I.length)}</div>
    `,A.appendChild(V);const le=document.createElement("div");le.className="bins-container";const Ae=n("sort_bin_en_title").replace(/^[\s\p{Emoji}\uFE0F]+/u,"").trim(),j=document.createElement("div");j.className="sort-bin bin-en",j.innerHTML=`<div class="bin-title bin-title-en" style="display: flex; align-items: center; justify-content: center; gap: 0.4rem;">${c("tag","",{size:16})} <span>${Ae}</span></div><div class="bin-items-list" id="bin-byrum-en"></div>`;const Ve=n("sort_bin_et_title").replace(/^[\s\p{Emoji}\uFE0F]+/u,"").trim(),M=document.createElement("div");M.className="sort-bin bin-et",M.innerHTML=`<div class="bin-title bin-title-et" style="display: flex; align-items: center; justify-content: center; gap: 0.4rem;">${c("tag","",{size:16})} <span>${Ve}</span></div><div class="bin-items-list" id="bin-byrum-et"></div>`,le.appendChild(j),le.appendChild(M),A.appendChild(le);const D=document.createElement("div");D.className="words-bank-row";let B=null,ce=0;function Se(){D.innerHTML="",I.forEach(e=>{const r=document.createElement("button");r.className="sort-word-chip",r.textContent=e.clean,r.onclick=()=>{B=e,D.querySelectorAll(".sort-word-chip").forEach(s=>s.classList.remove("selected")),r.classList.add("selected")},D.appendChild(r)})}Se(),j.onclick=()=>je("en",j.querySelector("#bin-byrum-en")),M.onclick=()=>je("et",M.querySelector("#bin-byrum-et"));function je(e,r){if(B)if(B.gender===e){const s=document.createElement("div");if(s.className="chip-in-bin",s.textContent=`${e} ${B.clean}`,r.appendChild(s),ce++,V.querySelector("#byrum-sort-progress").textContent=n("sort_progress_text").replace("{n}",ce).replace("{total}",I.length),D.querySelectorAll(".sort-word-chip").forEach(i=>{i.textContent===B.clean&&(i.classList.add("placed"),i.classList.remove("selected"))}),ce===I.length){const i=n("sort_all_complete").replace(/^[\s\p{Emoji}\uFE0F]+/u,"").trim();V.querySelector("#byrum-sort-progress").innerHTML=`✓ ${i}`}B=null}else{const s=e==="en"?j:M;s.classList.add("bin-shake"),setTimeout(()=>s.classList.remove("bin-shake"),400)}}const Z=document.createElement("div");Z.style.marginTop="1.2rem",Z.style.display="flex",Z.style.justifyContent="flex-end";const F=document.createElement("button");F.className="reset-sort-btn";const De=n("sort_reset_btn").replace(/^[\s\p{Emoji}\uFE0F]+/u,"").trim();F.innerHTML=`<span>${c("refresh","",{size:16})}</span> <span>${De}</span>`,F.style.display="inline-flex",F.style.alignItems="center",F.style.gap="0.5rem",F.onclick=()=>{ce=0,B=null,j.querySelector("#bin-byrum-en").innerHTML="",M.querySelector("#bin-byrum-et").innerHTML="",V.querySelector("#byrum-sort-progress").textContent=n("sort_progress_text").replace("{n}",0).replace("{total}",I.length),Se()},Z.appendChild(F),A.appendChild(D),A.appendChild(Z),Y.appendChild(A),S.appendChild(Y);const de=document.createElement("div");de.className="byrum-panel",de.dataset.panel="tab_detektiv";const me=[{id:"byrum_m1_title",title:"Find 3 ord for trafik og transport",iconName:"bicycle",targetCount:3,options:[{text:"en cykel",correct:!0},{text:"et hus",correct:!1},{text:"en tur",correct:!0},{text:"en læge",correct:!1},{text:"en vej",correct:!0},{text:"en sol",correct:!1}]},{title:"Find 3 personer eller roller i byrummet",iconName:"users",targetCount:3,options:[{text:"en læge",correct:!0},{text:"et træ",correct:!1},{text:"en mand",correct:!0},{text:"en bil",correct:!1},{text:"en ven",correct:!0},{text:"et vindue",correct:!1}]},{title:"Find 3 steder eller bygninger",iconName:"city",targetCount:3,options:[{text:"en by",correct:!0},{text:"en hund",correct:!1},{text:"en skole",correct:!0},{text:"en plads",correct:!0},{text:"en krone",correct:!1},{text:"et barn",correct:!1}]},{title:"Find 3 ting med tid eller økonomi",iconName:"clock",targetCount:3,options:[{text:"en tid",correct:!0},{text:"en dør",correct:!1},{text:"penge",correct:!0},{text:"en krone",correct:!0},{text:"en pige",correct:!1},{text:"en hund",correct:!1}]},{title:"Find 3 familiemedlemmer eller børn",iconName:"user",targetCount:3,options:[{text:"en familie",correct:!0},{text:"en vej",correct:!1},{text:"et barn",correct:!0},{text:"en bil",correct:!1},{text:"en dreng",correct:!0},{text:"en café",correct:!1}]},{title:"Find 3 ting på en bygning eller et hus",iconName:"home",targetCount:3,options:[{text:"et hus",correct:!0},{text:"en dør",correct:!0},{text:"en sol",correct:!1},{text:"et vindue",correct:!0},{text:"en læge",correct:!1},{text:"en tur",correct:!1}]},{id:"byrum_m7_title",title:"Find 3 ting i naturen (træ / kat / fugl)",iconName:"mapPin",targetCount:3,options:[{text:"et træ",correct:!0},{text:"penge",correct:!1},{text:"en kat",correct:!0},{text:"en skole",correct:!1},{text:"en fugl",correct:!0},{text:"et problem",correct:!1}]}];let ee=0;const R=document.createElement("div");R.className="mission-card";function Me(){R.innerHTML="";const e=me[ee];let r=0;const s=e.id&&n(e.id)?n(e.id):e.title,i=s.replace(/\s*[\(\[\{][^\)\]\}]*[\)\]\}]\s*$/,"").replace(/[\p{Extended_Pictographic}\uFE0F]+/gu,"").replace(/\s+/g," ").trim()||s,b=document.createElement("div");b.className="mission-header",b.innerHTML=`
            <div class="mission-badge" style="display: inline-flex; align-items: center; gap: 0.4rem;">
                <span>${c("search","",{size:14})}</span>
                <span>${n("tab_label_detektiv")} ${ee+1} / ${me.length}</span>
            </div>
            <div style="font-size: 1.6rem; font-weight: 800; color: white; margin-bottom: 0.4rem; display: flex; align-items: center; justify-content: center; gap: 0.6rem;">
                <span>${c(e.iconName||"search","",{size:22})}</span>
                <span>${i}</span>
            </div>
            <div style="font-size: 0.95rem; color: var(--by-text-muted, #a7f3d0);">${n("byrum_detektiv_count_prompt")}</div>
        `,R.appendChild(b);const l=document.createElement("div");l.className="clues-grid";const m=document.createElement("div");m.style.textAlign="center",m.style.minHeight="50px",m.style.marginTop="1rem",L(),xe(e.options).forEach(o=>{const a=document.createElement("button");a.className="clue-btn",a.innerHTML=`<span>${o.text}</span>`,a.onclick=()=>{if(!(a.classList.contains("selected-correct")||a.classList.contains("selected-wrong")))if(o.correct)if(a.classList.add("selected-correct"),r++,r===e.targetCount){const t=n("byrum_detektiv_complete").replace(/^[\s\p{Emoji}\uFE0F]+/u,"").trim(),f=ee<me.length-1?n("byrum_detektiv_next"):n("byrum_detektiv_restart").replace(/[\p{Extended_Pictographic}\uFE0F]+/gu,"").replace(/\s+/g," ").trim();m.innerHTML=`
                            <div style="color: #4ade80; font-size: 1.3rem; font-weight: 800; margin-bottom: 0.8rem; display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
                                <span>${c("check","",{size:20})}</span>
                                <span>Rigtigt svaret! ${t}</span>
                            </div>
                            <button class="mission-next-btn" id="next-byrum-mission">
                                ${f}
                            </button>
                        `,m.querySelector("#next-byrum-mission").onclick=()=>{ee=(ee+1)%me.length,Me()}}else m.innerHTML=`
                            <div style="color: #4ade80; font-size: 1.1rem; font-weight: 700; margin-bottom: 0.8rem; display: flex; align-items: center; justify-content: center; gap: 0.4rem;">
                                <span>${c("check","",{size:16})}</span>
                                <span>Rigtigt svaret! (${r} af ${e.targetCount})</span>
                            </div>
                        `;else a.classList.add("selected-wrong"),m.innerHTML=`
                        <div style="color: #f87171; font-size: 1.1rem; font-weight: 700; margin-bottom: 0.8rem;">
                            ✗ ${n("top100_wrong_try_again")}
                        </div>
                    `,setTimeout(()=>a.classList.remove("selected-wrong"),800)},l.appendChild(a)}),R.appendChild(l),R.appendChild(m)}Me(),de.appendChild(R),S.appendChild(de);const be=document.createElement("div");be.className="byrum-panel",be.dataset.panel="tab_historie";const pe=[{title:"1. En flad cykel",fullStoryText:"Der er biler og cykler på vejen. Manden har en flad cykel. Manden tager sig til hovedet. Manden har et problem: hjulet er fladt.",steps:[{q:"1. Hvad er der på vejen?",options:[{text:"Biler og cykler",correct:!0},{text:"En seng",correct:!1},{text:"Et træ",correct:!1}]},{q:"2. Hvad har manden?",options:[{text:"En kage",correct:!1},{text:"En flad cykel",correct:!0},{text:"En gave",correct:!1}]},{q:"3. Hvad gør manden?",options:[{text:"Manden sover",correct:!1},{text:"Manden tager sig til hovedet",correct:!0},{text:"Manden spiser mad",correct:!1}]},{q:"4. Hvad er mandens problem?",options:[{text:"Døren er åben",correct:!1},{text:"Hjulet er fladt",correct:!0},{text:"Brødet koster penge",correct:!1}]}]},{title:"2. På café på pladsen",fullStoryText:"Der er mange på pladsen. De sidder på en café. Hun taler med en ven. Kunden bruger penge. Brødet koster tyve kroner.",steps:[{q:"1. Hvor er der mange mennesker?",options:[{text:"På pladsen",correct:!0},{text:"I sengen",correct:!1},{text:"I skoven",correct:!1}]},{q:"2. Hvor sidder de?",options:[{text:"I en skole",correct:!1},{text:"På en café",correct:!0},{text:"I et træ",correct:!1}]},{q:"3. Hvem taler hun med?",options:[{text:"En ven",correct:!0},{text:"En læge",correct:!1},{text:"En hund",correct:!1}]},{q:"4. Hvad koster brødet?",options:[{text:"Fem kroner",correct:!1},{text:"Tyve kroner",correct:!0},{text:"Hundrede kroner",correct:!1}]}]},{title:"3. På vej i skole",fullStoryText:"Hun bor i en stor by. Hun bor i et gult hus. Døren er åben, og vinduet er åbent. En pige går i skole. Børnene går i skole.",steps:[{q:"1. Hvilket hus bor hun i?",options:[{text:"Et gult hus",correct:!0},{text:"Et rødt hus",correct:!1},{text:"Et blåt hus",correct:!1}]},{q:"2. Hvordan er døren og vinduet?",options:[{text:"De er lukket",correct:!1},{text:"De er åbne",correct:!0},{text:"De er gået i stykker",correct:!1}]},{q:"3. Hvor går pigen hen?",options:[{text:"I seng",correct:!1},{text:"I skole",correct:!0},{text:"På café",correct:!1}]},{q:"4. Hvem går i skole?",options:[{text:"Lægen",correct:!1},{text:"Børnene",correct:!0},{text:"Hunden",correct:!1}]}]},{title:"4. En tur i solen",fullStoryText:"Solen skinner. Der står et stort træ. Manden går med en hund. En familie går en tur. Barnet smiler, og en dreng leger i solen.",steps:[{q:"1. Hvad gør solen?",options:[{text:"Solen skinner",correct:!0},{text:"Det regner",correct:!1},{text:"Solen sover",correct:!1}]},{q:"2. Hvad står der i byen?",options:[{text:"Et stort træ",correct:!0},{text:"En seng",correct:!1},{text:"En ovn",correct:!1}]},{q:"3. Hvem går manden med?",options:[{text:"En hest",correct:!1},{text:"En hund",correct:!0},{text:"En kat",correct:!1}]},{q:"4. Hvad gør barnet?",options:[{text:"Barnet græder",correct:!1},{text:"Barnet smiler",correct:!0},{text:"Barnet sover",correct:!1}]}]}];let W=0;const z=document.createElement("div");z.className="story-container";function ze(){z.innerHTML="";const e=pe[W],r=document.createElement("div");r.className="story-nav-pills",pe.forEach((o,a)=>{const t=document.createElement("button");t.className=`story-nav-btn ${a===W?"active":""}`,t.textContent=`Historie ${a+1}`,t.onclick=()=>{W=a,ze()},r.appendChild(t)}),z.appendChild(r);const s=document.createElement("h2");s.style.fontSize="1.8rem",s.style.marginBottom="0.4rem",s.style.textAlign="center",s.textContent=e.title,z.appendChild(s);const i=document.createElement("p");if(i.style.color="#94a3b8",i.style.textAlign="center",i.style.marginBottom="1.2rem",i.textContent="Læs historien eller vælg det rigtige svar:",z.appendChild(i),e.fullStoryText){const o=document.createElement("div");o.className="story-text-preview-box",o.style.background="var(--by-surface-input, #02220e)",o.style.border="1px solid var(--by-border, #136832)",o.style.borderRadius="14px",o.style.padding="1rem 1.4rem",o.style.marginBottom="1.8rem",o.style.fontSize="1.08rem",o.style.lineHeight="1.65",o.style.color="#e2e8f0",o.innerHTML=`
                <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.4rem; color: var(--by-text-muted, #a7f3d0); font-weight: 800;">
                    <span>${c("bookOpen","",{size:18})}</span>
                    <span>Historie:</span>
                </div>
                <div>${_e(e.fullStoryText)}</div>
            `,z.appendChild(o)}const b=document.createElement("div");b.className="story-steps-list",e.steps.forEach((o,a)=>{const t=document.createElement("div");t.className=`story-step-card ${a===0?"active-step":""}`,t.id=`byrum-step-${a}`,a>0&&(t.style.opacity="0.35",t.style.pointerEvents="none");const f=document.createElement("h4");f.style.marginBottom="0.6rem",f.innerHTML=_e(o.q),t.appendChild(f);const u=document.createElement("div");u.className="story-options-row";const p=document.createElement("div");p.className="story-step-feedback",xe(o.options).forEach(d=>{const g=document.createElement("button");g.className="story-opt-btn",g.textContent=d.text,g.onclick=()=>{if(d.correct){g.classList.add("correct"),p.innerHTML='<div style="color: #4ade80; font-weight: 700; margin-top: 0.6rem;">✓ Rigtigt svaret!</div>',u.querySelectorAll(".story-opt-btn").forEach(x=>{x.style.pointerEvents="none"});const v=b.querySelector(`#byrum-step-${a+1}`);if(v)v.style.opacity="1",v.style.pointerEvents="auto",v.classList.add("active-step");else{const x=z.querySelector("#byrum-story-complete-box");x&&(x.style.display="block",x.scrollIntoView({behavior:"smooth",block:"nearest"}))}}else g.classList.add("wrong"),p.innerHTML=`<div style="color: #f87171; font-weight: 700; margin-top: 0.6rem;">✗ ${n("top100_wrong_try_again")}</div>`,setTimeout(()=>g.classList.remove("wrong"),700)},u.appendChild(g)}),t.appendChild(u),t.appendChild(p),b.appendChild(t)}),z.appendChild(b);const l=document.createElement("div");l.id="byrum-story-complete-box",l.className="story-explanation-box",l.style.display="none";const m=W===pe.length-1;l.innerHTML=`
            <div style="font-size: 1.25rem; font-weight: 800; margin-bottom: 0.5rem; display: flex; align-items: center; justify-content: center; gap: 0.5rem; color: #4ade80;">
                <span>${c("check","",{size:22})}</span>
                <span>Flot klaret! Du har gennemført historien.</span>
            </div>
            <div style="display: flex; gap: 0.8rem; justify-content: center; flex-wrap: wrap; margin-top: 1rem;">
                <button class="story-opt-btn" id="btn-next-byrum-story" style="background: var(--by-primary, #22c55e); color: #02220e; font-weight: 800; display: inline-flex; align-items: center; gap: 0.5rem;">
                    <span>${m?"Start forfra":"Gå til næste historie"}</span> <span>➔</span>
                </button>
            </div>
        `,z.appendChild(l),l.querySelector("#btn-next-byrum-story").onclick=()=>{W=(W+1)%pe.length,ze()},Fe(z,_,"tab_historie")}ze(),be.appendChild(z),S.appendChild(be);const ge=document.createElement("div");ge.className="byrum-panel",ge.dataset.panel="tab_kontekst";const ue=[{type:"find_overemne",subwords:["en bil","en cykel","en bus"],question:"Hvilket overemne passer til disse underemner?",options:[{text:"Transport",correct:!0},{text:"Møbler",correct:!1},{text:"Mad",correct:!1}]},{type:"find_overemne",subwords:["et hus","en skole","en butik"],question:"Hvilket overemne passer til disse underemner?",options:[{text:"Bygninger og steder",correct:!0},{text:"Kroppen",correct:!1},{text:"Tøj",correct:!1}]},{type:"find_underemner",overemne:"Penge og handel",targetCount:3,question:"Vælg de 3 underemner, der passer til overemnet:",options:[{text:"penge",correct:!0},{text:"en krone",correct:!0},{text:"en pris",correct:!0},{text:"et træ",correct:!1},{text:"en seng",correct:!1},{text:"en hund",correct:!1}]},{type:"find_underemner",overemne:"Mennesker og roller",targetCount:3,question:"Vælg de 3 underemner, der passer til overemnet:",options:[{text:"en mand",correct:!0},{text:"en pige",correct:!0},{text:"en ven",correct:!0},{text:"en vej",correct:!1},{text:"en dør",correct:!1},{text:"et vindue",correct:!1}]},{type:"find_overemne",subwords:["en mor","en far","et barn"],question:"Hvilket overemne passer til disse underemner?",options:[{text:"Familie",correct:!0},{text:"Vejret",correct:!1},{text:"Møbler",correct:!1}]},{type:"find_overemne",subwords:["en sol","et træ","en vind"],question:"Hvilket overemne passer til disse underemner?",options:[{text:"Natur og vejr",correct:!0},{text:"Skole",correct:!1},{text:"Transport",correct:!1}]},{type:"find_underemner",overemne:"Byens steder og rum",targetCount:3,question:"Vælg de 3 underemner, der passer til overemnet:",options:[{text:"en by",correct:!0},{text:"en plads",correct:!0},{text:"en café",correct:!0},{text:"en seng",correct:!1},{text:"et vindue",correct:!1},{text:"en fisk",correct:!1}]},{type:"find_underemner",overemne:"Husets dele",targetCount:3,question:"Vælg de 3 underemner, der passer til overemnet:",options:[{text:"en dør",correct:!0},{text:"et vindue",correct:!0},{text:"et tag",correct:!0},{text:"en bil",correct:!1},{text:"en læge",correct:!1},{text:"en hund",correct:!1}]}];let q=0;const y=document.createElement("div");y.className="category-card";function fe(){if(y.innerHTML="",q>=ue.length){y.innerHTML=`
                <div style="margin-bottom: 0.6rem; color: var(--by-primary, #22c55e); display: flex; justify-content: center;">
                    ${c("trophy","",{size:48})}
                </div>
                <h2 style="font-size: 1.8rem; color: #4ade80; margin-bottom: 0.6rem;">${n("top100_category_complete_title")}</h2>
                <p style="color: var(--by-text-muted, #a7f3d0); font-size: 1.05rem; margin-bottom: 1.6rem;">
                    ${n("top100_category_complete_desc")}
                </p>
                <div style="display: flex; gap: 0.8rem; justify-content: center; flex-wrap: wrap;">
                    <button class="mission-next-btn" id="restart-byrum-category-btn" style="background: #475569; color: white;">
                        ${n("top100_start_over_btn")}
                    </button>
                    <button class="mission-next-btn" id="byrum-category-next-tab-btn" style="background: var(--by-primary, #22c55e); color: #02220e; font-weight: 800;">
                        ${n("top100_goto_saetning_btn")}
                    </button>
                </div>
            `,y.querySelector("#restart-byrum-category-btn").onclick=()=>{q=0,fe()},y.querySelector("#byrum-category-next-tab-btn").onclick=()=>{ie("tab_saetning")};return}const e=ue[q];let r=0;const s=document.createElement("div");if(s.className="category-badge",s.innerHTML=`${c("tag","",{size:14})} <span>${n("top100_task_counter").replace("{current}",q+1).replace("{total}",ue.length)}</span>`,y.appendChild(s),e.type==="find_overemne"){const i=document.createElement("h3");i.style.fontSize="1.35rem",i.style.color="var(--by-text-muted, #a7f3d0)",i.style.margin="0.3rem 0 0.8rem",i.textContent=n("top100_underemner_label"),y.appendChild(i);const b=document.createElement("div");b.className="category-subwords-row",e.subwords.forEach(a=>{const t=document.createElement("span");t.className="category-word-chip",t.textContent=a,b.appendChild(t)}),y.appendChild(b);const l=document.createElement("div");l.style.fontSize="1.25rem",l.style.fontWeight="800",l.style.color="#f8fafc",l.style.marginBottom="1.2rem",l.textContent=n("top100_q_find_overemne"),y.appendChild(l);const m=document.createElement("div");m.className="category-options-grid";const o=document.createElement("div");o.style.marginTop="1.2rem",xe(e.options).forEach(a=>{const t=document.createElement("button");t.className="category-opt-btn",t.textContent=a.text,t.onclick=()=>{if(a.correct){t.classList.add("selected-correct"),m.querySelectorAll(".category-opt-btn").forEach(u=>u.style.pointerEvents="none");const f=n("top100_correct_overemne_prefix").replace(/^[\s\p{Emoji}\uFE0F]+/u,"").trim();o.innerHTML=`
                            <div style="color: #4ade80; font-size: 1.2rem; font-weight: 800; margin-bottom: 0.8rem; display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
                                <span>${c("check","",{size:20})}</span>
                                <span>${f} ${a.text}</span>
                            </div>
                            <button class="mission-next-btn" id="next-category-btn">${n("top100_next_task_btn")}</button>
                        `,o.querySelector("#next-category-btn").onclick=()=>{q++,fe()}}else t.classList.add("selected-wrong"),o.innerHTML=`
                            <div style="color: #f87171; font-size: 1.1rem; font-weight: 700; margin-bottom: 0.8rem;">
                                ✗ ${n("top100_wrong_try_again")}
                            </div>
                        `,setTimeout(()=>t.classList.remove("selected-wrong"),700)},m.appendChild(t)}),y.appendChild(m),y.appendChild(o)}else{const i=document.createElement("div");i.style.fontSize="0.95rem",i.style.color="var(--by-text-muted, #a7f3d0)",i.style.textTransform="uppercase",i.style.letterSpacing="0.5px",i.textContent=n("top100_overemne_label"),y.appendChild(i);const b=document.createElement("h2");b.style.fontSize="1.8rem",b.style.color="#38bdf8",b.style.margin="0.3rem 0 0.8rem",b.textContent=e.overemne,y.appendChild(b);const l=document.createElement("p");l.style.color="#cbd5e1",l.style.fontSize="1.05rem",l.style.marginBottom="1.2rem",l.textContent=n("top100_q_find_underemner"),y.appendChild(l);const m=document.createElement("div");m.className="category-options-grid";const o=document.createElement("div");o.style.marginTop="1.2rem",xe(e.options).forEach(a=>{const t=document.createElement("button");t.className="category-opt-btn",t.textContent=a.text,t.onclick=()=>{if(!(t.classList.contains("selected-correct")||t.classList.contains("selected-wrong")))if(a.correct)if(t.classList.add("selected-correct"),r++,r===e.targetCount){const f=n("top100_correct_all_underemner").replace(/^[\s\p{Emoji}\uFE0F]+/u,"").trim();o.innerHTML=`
                                <div style="color: #4ade80; font-size: 1.2rem; font-weight: 800; margin-bottom: 0.8rem; display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
                                    <span>${c("check","",{size:20})}</span>
                                    <span>${f}</span>
                                </div>
                                <button class="mission-next-btn" id="next-category-btn">
                                    ${q<ue.length-1?n("top100_next_task_btn"):n("top100_see_result_btn")}
                                </button>
                            `,o.querySelector("#next-category-btn").onclick=()=>{q++,fe()}}else o.innerHTML=`
                                <div style="color: #4ade80; font-size: 1.1rem; font-weight: 700; margin-bottom: 0.8rem; display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
                                    <span>${c("check","",{size:16})}</span>
                                    <span>Rigtigt svaret! (${r} af ${e.targetCount})</span>
                                </div>
                            `;else t.classList.add("selected-wrong"),o.innerHTML=`
                            <div style="color: #f87171; font-size: 1.1rem; font-weight: 700; margin-bottom: 0.8rem;">
                                ✗ ${n("top100_wrong_try_again")}
                            </div>
                        `,setTimeout(()=>t.classList.remove("selected-wrong"),700)},m.appendChild(t)}),y.appendChild(m),y.appendChild(o)}}fe(),ge.appendChild(y),S.appendChild(ge);const ve=document.createElement("div");ve.className="byrum-panel",ve.dataset.panel="tab_saetning";const re=document.createElement("div");re.className="sentence-builder-card";const ye=document.createElement("div");ye.className="sb-sub-nav";const G=document.createElement("button");G.className="sb-sub-btn active",G.innerHTML=`<span>${c("edit","",{size:16})}</span> <span>1. Udforsk & byg selv</span>`;const O=document.createElement("button");O.className="sb-sub-btn",O.innerHTML=`<span>${c("puzzle","",{size:16})}</span> <span>2. Opgave & puslespil</span>`,ye.appendChild(G),ye.appendChild(O),re.appendChild(ye);const T=document.createElement("div");T.className="sb-free-container";const C=document.createElement("div");C.className="sb-challenge-container",C.style.display="none",re.appendChild(T),re.appendChild(C),G.onclick=()=>{G.classList.add("active"),O.classList.remove("active"),T.style.display="block",C.style.display="none"},O.onclick=()=>{O.classList.add("active"),G.classList.remove("active"),T.style.display="none",C.style.display="block"};function Re(){const e=L(),r=Oe(e);T.innerHTML=`
            <div style="text-align: center; margin-bottom: 1.5rem;">
                <h3 style="font-size: 1.7rem; color: white; margin-bottom: 0.4rem;">Byg dine egne sætninger i byrummet</h3>
                <p style="color: var(--by-text-muted, #a7f3d0); font-size: 1.05rem; max-width: 650px; margin: 0 auto;">
                    Vælg et element fra hver række herunder. Prøv forskellige kombinationer og lyt til hvordan sætningen lyder på dansk!
                </p>
                ${e!=="da"&&r?`
                <p style="color: #e2e8f0; font-size: 0.95rem; opacity: 0.88; max-width: 650px; margin: 0.35rem auto 0; font-style: italic;">
                    ${r}
                </p>`:""}
            </div>

            <!-- Grammatisk farveforklaring -->
            <div class="grammar-legend-bar">
                <div class="grammar-legend-item"><span class="legend-chip chip-substantiv"></span> <strong>1. Hvem?</strong> (Subjekt - grøn)</div>
                <div class="grammar-legend-item"><span class="legend-chip chip-verbum"></span> <strong>2. Handling</strong> (Verbum - rød)</div>
                <div class="grammar-legend-item"><span class="legend-chip chip-substantiv"></span> <strong>3. Hvilken ting?</strong> (Objekt - grøn)</div>
                <div class="grammar-legend-item"><span class="legend-chip chip-sted"></span> <strong>4. Hvor?</strong> (Sted - blå)</div>
            </div>

            <div id="free-builder-rows-byrum"></div>

            <!-- Live Output Sentence -->
            <div class="sb-live-box">
                <div class="sb-live-label">Din samlede sætning</div>
                <div class="sb-live-sentence" id="free-live-sentence-byrum"></div>
                <button class="sb-listen-btn" id="free-listen-btn-byrum">
                    <span>${c("volume","",{size:16})}</span> <span>Hør udtale</span>
                </button>
            </div>
        `;const s=[{id:"subjekt",title:"1. Hvem taler vi om?",role:"Subjekt",catClass:"sb-cat-subjekt",badgeClass:"badge-cat-subjekt",iconName:"user",options:["Manden","Kvinden","Lægen","Drengen","Pigen","Familien","Vennen","Chaufføren"]},{id:"verbum",title:"2. Hvad laver personen / dyret?",role:"Verbum",catClass:"sb-cat-verbum",badgeClass:"badge-cat-verbum",iconName:"zap",options:["kører i","går en tur på","betaler med","åbner","møder","kigger på","venter på","har"]},{id:"objekt",title:"3. Hvilken genstand eller ting?",role:"Objekt (Ting)",catClass:"sb-cat-objekt",badgeClass:"badge-cat-objekt",iconName:"tag",options:["penge","en cykel","en dør","en ven","en hund","et træ","en café","et problem"]},{id:"sted",title:"4. Hvor i byrummet sker det?",role:"Sted (Rum)",catClass:"sb-cat-sted",badgeClass:"badge-cat-sted",iconName:"mapPin",options:["på gaden","på torvet","ved caféen","foran skolen","ved lyskrydset","på vejen","i byen","ved huset"]}];let i=["Manden","kigger på","en cykel","på vejen"];const b=T.querySelector("#free-builder-rows-byrum"),l=T.querySelector("#free-live-sentence-byrum"),m=T.querySelector("#free-listen-btn-byrum");function o(){l.innerHTML=`
                <span class="grammar-word word-substantiv">${i[0]}</span>
                <span class="grammar-word word-verbum clickable-verb-peek" title="Gå til verbumfladen for '${i[1]}'">${i[1]}</span>
                <span class="grammar-word word-substantiv">${i[2]}</span>
                <span class="grammar-word word-sted">${i[3]}</span>.
            `;const a=l.querySelector(".clickable-verb-peek");a&&(a.onclick=()=>{_("verber_byrum",{targetVerb:i[1],returnView:"byrummet_vrimmel",returnTab:"tab_saetning",returnLabel:"Byrummet (sætningsbyggeren)"})})}m.onclick=()=>{w(`${i[0]} ${i[1]} ${i[2]} ${i[3]}`)},s.forEach((a,t)=>{const f=document.createElement("div");f.className=`sb-category-row ${a.catClass}`;const u=e!=="da"?Ke(a.title,e):"";f.innerHTML=`
                <div class="sb-category-header">
                    <div class="sb-category-title" style="display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap;">
                        <span>${c(a.iconName,"",{size:18})}</span>
                        <span>${a.title}</span>
                        ${u?`<span class="sb-cat-trans" style="font-size: 0.88rem; opacity: 0.85; font-weight: normal; color: #a7f3d0;">(${u})</span>`:""}
                    </div>
                    <span class="sb-category-badge ${a.badgeClass}">${a.role}</span>
                </div>
                <div class="sb-chips-grid"></div>
            `;const p=f.querySelector(".sb-chips-grid");a.options.forEach(d=>{const g=document.createElement("button");if(g.className=`sb-chip-btn ${i[t]===d?"selected":""}`,a.id==="verbum"){g.innerHTML=`<span>${d}</span> <span class="verb-quick-info-btn" title="Gå til verbumfladen for '${d}'">${c("link","",{size:12})}</span>`;const v=g.querySelector(".verb-quick-info-btn");v&&(v.onclick=x=>{x.stopPropagation(),_("verber_byrum",{targetVerb:d,returnView:"byrummet_vrimmel",returnTab:"tab_saetning",returnLabel:"Byrummet (sætningsbyggeren)"})})}else g.textContent=d;g.onclick=()=>{i[t]=d,p.querySelectorAll(".sb-chip-btn").forEach(v=>v.classList.remove("selected")),g.classList.add("selected"),o(),w(d)},p.appendChild(g)}),b.appendChild(f)}),o()}const P=[{context:"Manden sidder ved et bord udenfor på caféen og skal betale regningen.",subjekt:"Manden",verbum:"betaler med",sted:"på caféen",questionPrompt:"Hvad betaler manden med på caféen?",targetWord:"penge",distractors:["en bil","et træ","en dør"],pedagogyNote:"Man bruger penge til at betale for kaffe og kage!"},{context:"Manden skal cykle en tur, men dækket er fladt.",subjekt:"Manden",verbum:"kigger på",sted:"på vejen",questionPrompt:"Hvad kigger manden på på vejen?",targetWord:"en cykel",distractors:["en hund","penge","et hus"],pedagogyNote:"Manden kigger opgivende på sin flade cykel."},{context:"Klokken ringer ind til første time i skolen.",subjekt:"Drengen",verbum:"åbner",sted:"foran skolen",questionPrompt:"Hvad åbner drengen foran skolen?",targetWord:"en dør",distractors:["penge","en bil","tiden"],pedagogyNote:"Drengen åbner døren for at gå ind i klasselokalet."},{context:"Lægen har fri fra arbejde og går en tur på det store torv.",subjekt:"Lægen",verbum:"møder",sted:"på torvet",questionPrompt:"Hvem møder lægen på torvet?",targetWord:"en ven",distractors:["en vej","en dør","en krone"],pedagogyNote:"Det er hyggeligt at møde en god ven i byen."},{context:"Familien er ude at nyde det dejlige solskinsvejr på gaden.",subjekt:"Familien",verbum:"går med",sted:"på gaden",questionPrompt:"Hvad går familien med på gaden?",targetWord:"en hund",distractors:["et hus","et arbejde","penge"],pedagogyNote:"Hunden logrer med halen, når den går tur med familien."},{context:"Pigen kigger op i den store grønne krone midt i byen.",subjekt:"Pigen",verbum:"kigger på",sted:"i byen",questionPrompt:"Hvad kigger pigen på i byen?",targetWord:"et træ",distractors:["en dør","en café","et arbejde"],pedagogyNote:"Der står et smukt, grønt træ midt på pladsen."},{context:"Cyklen er flad, og manden tager sig til hovedet.",subjekt:"Manden",verbum:"har",sted:"på vejen",questionPrompt:"Hvad har manden på vejen?",targetWord:"et problem",distractors:["en sol","en hund","en plads"],pedagogyNote:"Når cyklen er flad, har manden et problem."},{context:"Vennen står utålmodigt og kigger på uret foran caféen.",subjekt:"Vennen",verbum:"venter på",sted:"ved caféen",questionPrompt:"Hvad venter vennen på ved caféen?",targetWord:"en ven",distractors:["et træ","et hus","penge"],pedagogyNote:"Det er rart at følges ad til en kop kaffe."}];let E=0;const Ce=new Set;function Ee(){C.innerHTML="";const e=P[E],r=document.createElement("div");r.className="sb-task-header";const s=document.createElement("div");s.innerHTML=`
            <div style="font-size: 0.85rem; color: #38bdf8; font-weight: 800; text-transform: uppercase;">
                Udfordring ${E+1} af ${P.length}
            </div>
            <h3 style="font-size: 1.5rem; color: white; margin: 0.2rem 0;">Find tingen & saml puslespillet</h3>
        `,r.appendChild(s);const i=document.createElement("div");i.className="sb-task-pills",P.forEach((K,k)=>{const H=document.createElement("div");H.className=`sb-task-pill ${k===E?"active":""} ${Ce.has(k)?"done":""}`,H.textContent=k+1,H.onclick=()=>{E=k,Ee()},i.appendChild(H)}),r.appendChild(i),C.appendChild(r);const b=L(),l=te(0,b),m=te(1,b),o=te(2,b),a=te(3,b),t=b!=="da"?Ye(e.context,b):"",f=b!=="da"?Ue(e.questionPrompt,b):"",u=document.createElement("div");u.className="sb-context-card",u.innerHTML=`
            <div class="sb-context-title" style="display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.25rem; text-align: center;">
                <div style="display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
                    <span>${c("mapPin","",{size:16})}</span>
                    <em>${e.context}</em>
                </div>
                ${t?`<div class="sb-context-trans" style="font-size: 0.92rem; opacity: 0.9; color: #a7f3d0; font-style: italic;">(${t})</div>`:""}
            </div>
            <div class="sb-context-elements">
                <div class="sb-context-chip subjekt">
                    <span class="sb-chip-role">${l.danish} <span class="chip-trans">(${l.translation})</span></span>
                    <span>${e.subjekt}</span>
                </div>
                <div class="sb-context-chip verbum clickable-verb-peek" title="Gå til verbumfladen for '${e.verbum}'" style="cursor: pointer;">
                    <span class="sb-chip-role">${m.danish} <span class="chip-trans">(${m.translation})</span></span>
                    <span style="display: inline-flex; align-items: center; gap: 0.25rem;">${e.verbum} <span class="verb-chip-info-tag">${c("link","",{size:12})}</span></span>
                </div>
                <div class="sb-context-chip sted">
                    <span class="sb-chip-role">${a.danish} <span class="chip-trans">(${a.translation})</span></span>
                    <span>${e.sted}</span>
                </div>
            </div>
        `;const p=u.querySelector(".sb-context-chip.verbum");p&&(p.onclick=()=>{_("verber_byrum",{targetVerb:e.verbum,returnView:"byrummet_vrimmel",returnTab:"tab_saetning",returnLabel:"Byrummet (sætningsbyggeren)"})}),C.appendChild(u);const d=document.createElement("div");d.className="sb-question-box",d.innerHTML=`
            <div style="font-size: 0.92rem; color: #38bdf8; font-weight: 800; text-transform: uppercase; margin-bottom: 0.35rem; letter-spacing: 0.5px;">
                Spørgsmål 3: ${o.danish} <span style="opacity: 0.85; font-weight: 600; text-transform: none;">(${o.translation})</span> – Genstand / Objekt
            </div>
            <div class="sb-question-text">
                ${e.questionPrompt}
                ${f?`<div style="font-size: 0.92rem; opacity: 0.88; font-weight: normal; margin-top: 0.25rem; color: #bae6fd;">(${f})</div>`:""}
            </div>
        `,C.appendChild(d);const g=document.createElement("div");g.className="sb-options-grid";const v=[e.targetWord,...e.distractors].sort(()=>Math.random()-.5),x=document.createElement("div");x.className="sb-puzzle-section",x.style.display="none",v.forEach(K=>{const k=document.createElement("button");k.className="sb-option-btn",k.textContent=K,k.onclick=()=>{k.classList.contains("correct")||(K===e.targetWord?(k.classList.add("correct"),g.querySelectorAll(".sb-option-btn").forEach(H=>{H!==k&&(H.style.opacity="0.4"),H.style.pointerEvents="none"}),w(K),We(x,e),x.style.display="block",x.scrollIntoView({behavior:"smooth",block:"nearest"})):(k.classList.add("incorrect"),w("Nej, prøv igen"),setTimeout(()=>k.classList.remove("incorrect"),600)))},g.appendChild(k)}),C.appendChild(g),C.appendChild(x)}function We(e,r){const s=L();e.innerHTML=`
            <div class="sb-puzzle-title" style="display: flex; align-items: center; gap: 0.5rem;">
                <span>${c("puzzle","",{size:20})}</span>
                <span>Trin 2: Puslespillet – Saml hele sætningen!</span>
            </div>
            <div class="sb-puzzle-desc">
                Klik på brikkerne i den rigtige danske ordstilling: <strong>1. Hvem ➔ 2. Handling ➔ 3. Hvilken ting ➔ 4. Hvor</strong>.
            </div>

            <!-- 4 Slots -->
            <div class="sb-puzzle-slots" id="byrum-puzzle-slots">
                <div class="sb-puzzle-slot slot-0" data-idx="0">
                    ${ne(0,s)}
                </div>
                <div class="sb-puzzle-slot slot-1" data-idx="1">
                    ${ne(1,s)}
                </div>
                <div class="sb-puzzle-slot slot-2" data-idx="2">
                    ${ne(2,s)}
                </div>
                <div class="sb-puzzle-slot slot-3" data-idx="3">
                    ${ne(3,s)}
                </div>
            </div>

            <!-- Bank of chips -->
            <div class="sb-puzzle-bank" id="byrum-puzzle-bank"></div>

            <!-- Feedback -->
            <div class="sb-feedback-box" id="byrum-puzzle-feedback"></div>
        `;const i=[r.subjekt,r.verbum,r.targetWord,r.sted],b=[...i].sort(()=>Math.random()-.5);let l=[null,null,null,null];const m=e.querySelector("#byrum-puzzle-slots"),o=e.querySelector("#byrum-puzzle-bank"),a=e.querySelector("#byrum-puzzle-feedback");function t(){m.querySelectorAll(".sb-puzzle-slot").forEach((p,d)=>{const g=l[d],v=te(d,s);g?(p.className=`sb-puzzle-slot filled slot-${d}`,p.innerHTML=Qe(g,v.role),p.onclick=()=>{l[d]=null,t()}):(p.className=`sb-puzzle-slot slot-${d}`,p.innerHTML=ne(d,s),p.onclick=null)}),o.innerHTML="";const u={};l.filter(Boolean).forEach(p=>u[p]=(u[p]||0)+1),b.forEach(p=>{const d=document.createElement("button");d.className="sb-puzzle-chip",d.textContent=p,(u[p]||0)>0?(d.classList.add("placed"),u[p]--):d.onclick=()=>{const v=l.indexOf(null);v!==-1&&(l[v]=p,w(p),t())},o.appendChild(d)}),l.includes(null)?a.innerHTML="":f()}function f(){const u=l.every((d,g)=>d===i[g]),p=`${l[0]} ${l[1]} ${l[2]} ${l[3]}.`;if(u){Ce.add(E),w(p);const d=Ce.size>=P.length,g=E===P.length-1;a.innerHTML=`
                    <div class="sb-feedback-msg success" style="display: inline-flex; align-items: center; gap: 0.5rem;">
                        <span>${c("check","",{size:18})}</span>
                        <span>Fantastisk! "<strong>${p}</strong>"</span>
                    </div>
                    <div style="color: var(--by-text-muted, #a7f3d0); font-size: 0.95rem; margin-bottom: 0.8rem; display: flex; align-items: center; justify-content: center; gap: 0.4rem;">
                        <span>${c("lightbulb","",{size:16})}</span>
                        <span>${r.pedagogyNote}</span>
                    </div>

                    ${d||g?`
                        <div class="verb-bridge-cta-card">
                            <div class="verb-bridge-badge" style="display: inline-flex; align-items: center; gap: 0.4rem;">
                                <span>${c("zap","",{size:14})}</span>
                                <span>Næste skridt i dit sprog</span>
                            </div>
                            <h4 class="verb-bridge-title">Du mestrer byens ting – vil du mestre handlingerne?</h4>
                            <p class="verb-bridge-desc">
                                I dine sætninger brugte du handlinger som <strong>kører, møder, venter</strong> og <strong>kigger</strong>.<br>
                                I <em>De 100 verber: Byrummet</em> kan du lære alle 20 handlinger i byen med vrimlebilleder, datid, synonymer og detektiv-missioner!
                            </p>
                            <button class="verb-bridge-action-btn" id="go-to-verber-byrum-cta">
                                <span>Gå til "De 100 verber – Byen og gaden"</span> <span>➔</span>
                            </button>
                        </div>
                    `:""}

                    <div class="sb-action-row">
                        <button class="sb-listen-btn" id="byrum-listen-full">
                            <span>${c("volume","",{size:16})}</span> <span>Hør sætningen igen</span>
                        </button>
                        <button class="sb-action-btn" id="byrum-next-btn">
                            ${E<P.length-1?"Næste opgave ➔":"Start forfra ➔"}
                        </button>
                    </div>
                `;const v=a.querySelector("#go-to-verber-byrum-cta");v&&(v.onclick=()=>_("verber_byrum")),a.querySelector("#byrum-listen-full").onclick=()=>w(p),a.querySelector("#byrum-next-btn").onclick=()=>{E=(E+1)%P.length,Ee()}}else a.innerHTML=`
                    <div class="sb-feedback-msg error">
                        ✗ Rækkefølgen er ikke helt rigtig.
                    </div>
                    <div style="color: var(--by-text-muted, #a7f3d0); font-size: 0.95rem; margin-bottom: 0.6rem;">
                        Husk rækkefølgen på dansk: 1. Hvem (Subjekt) ➔ 2. Handling (Verbum) ➔ 3. Hvilken ting (Objekt) ➔ 4. Hvor (Sted).
                    </div>
                    <button class="sb-action-btn" id="byrum-retry-btn" style="background: #475569; display: inline-flex; align-items: center; gap: 0.5rem;">
                        <span>${c("refresh","",{size:16})}</span> <span>Nulstil brikker</span>
                    </button>
                `,a.querySelector("#byrum-retry-btn").onclick=()=>{l=[null,null,null,null],t()}}t()}if(Re(),Ee(),ve.appendChild(re),S.appendChild(ve),h&&h.focusWord){const e=h.focusWord.toLowerCase().trim(),r=Le.find(s=>s.bw.clean.toLowerCase()===e||s.bw.word.toLowerCase().includes(e));r&&(ie("tab_vrimmel"),setTimeout(()=>{r.el.click(),r.el.scrollIntoView({behavior:"smooth",block:"center"}),r.el.classList.add("b-test-spotlight")},350))}const Ge=h&&(h.subPath||h.activeTab||h.tab)||"tab_vrimmel";ie(Ge),$e.appendChild($)}export{nr as renderByrummetView};
