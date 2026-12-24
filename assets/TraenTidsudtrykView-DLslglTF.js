import{h as e,i as Q,g as Y}from"./translations-bundle-YTSO-kTR.js";import{b as de}from"./index-Dxd-nDON.js";function ce(R,X,Z={}){R.innerHTML="";const L=document.createElement("div");L.className="view-container tidsudtryk-view";const P=document.createElement("div");P.className="top-bar";const A=document.createElement("button");A.className="back-btn",A.innerHTML=`← ${e("back")}`,A.onclick=()=>X("dagens_opgave"),P.appendChild(A),L.appendChild(P);function $(g){if(!("speechSynthesis"in window)||!g)return;window.speechSynthesis.cancel();const t=new SpeechSynthesisUtterance(g);t.lang="da-DK",t.rate=.9,window.speechSynthesis.speak(t)}const W=document.createElement("style");W.textContent=`
        .tidsudtryk-view {
            width: 100%;
            max-width: min(1040px, 100%);
            min-width: 0;
            margin: 0 auto;
            padding: 0.5rem 1.25rem 4rem;
            color: #f8fafc;
            box-sizing: border-box;
            overflow-x: clip;
        }
        .tidsudtryk-view *,
        .tidsudtryk-view *::before,
        .tidsudtryk-view *::after {
            box-sizing: border-box;
        }

        /* Hero */
        .tids-hero {
            text-align: center;
            margin-bottom: 2rem;
        }
        .byggeplads-pills {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            background: rgba(15, 23, 42, 0.7);
            border: 1px solid rgba(255, 255, 255, 0.1);
            padding: 0.3rem 0.9rem;
            border-radius: 9999px;
            margin-bottom: 0.8rem;
            font-size: 0.82rem;
            font-weight: 600;
        }
        .pill-vrb { color: #f87171; background: rgba(239, 68, 68, 0.15); padding: 0.15rem 0.5rem; border-radius: 8px; }
        .pill-adv { color: #38bdf8; background: rgba(56, 189, 248, 0.15); padding: 0.15rem 0.5rem; border-radius: 8px; }
        .pill-plus { color: #94a3b8; }

        .tids-hero h1 {
            font-size: 2.1rem;
            font-weight: 800;
            margin: 0 0 0.5rem;
            color: #ffffff;
            letter-spacing: -0.02em;
        }
        .tids-hero p {
            color: #94a3b8;
            font-size: 1.05rem;
            max-width: 720px;
            margin: 0 auto;
            line-height: 1.55;
        }

        /* Regel-banner */
        .golden-rule-banner {
            background: rgba(14, 165, 233, 0.08);
            border: 1px solid rgba(56, 189, 248, 0.3);
            border-radius: 16px;
            padding: 1.2rem 1.4rem;
            margin-bottom: 2rem;
            display: flex;
            align-items: center;
            gap: 1.2rem;
        }
        .golden-rule-icon {
            font-size: 2.2rem;
            flex-shrink: 0;
        }
        .golden-rule-content h3 {
            font-size: 1.1rem;
            font-weight: 700;
            color: #38bdf8;
            margin: 0 0 0.3rem;
        }
        .golden-rule-content p {
            color: #e2e8f0;
            font-size: 0.92rem;
            line-height: 1.5;
            margin: 0;
        }
        .golden-rule-highlight {
            color: #fde047;
            font-weight: 600;
        }

        /* Fanemenu */
        .tids-tabs-nav {
            display: flex;
            gap: 0.4rem;
            margin-bottom: 1.8rem;
            background: rgba(15, 23, 42, 0.8);
            padding: 0.35rem;
            border-radius: 14px;
            border: 1px solid rgba(255, 255, 255, 0.08);
            overflow-x: auto;
        }
        .tids-tab-btn {
            background: transparent;
            color: #94a3b8;
            border: none;
            padding: 0.65rem 1.15rem;
            border-radius: 10px;
            font-weight: 600;
            font-size: 0.92rem;
            cursor: pointer;
            transition: all 0.2s ease;
            white-space: nowrap;
        }
        .tids-tab-btn:hover {
            color: white;
            background: rgba(255, 255, 255, 0.05);
        }
        .tids-tab-btn.active {
            background: #0ea5e9;
            color: white;
            font-weight: 700;
        }

        /* TAB 1: Vrimlebillede Stage med Tids-knapper */
        .vrimmel-stage-card {
            background: #1e293b;
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 18px;
            overflow: hidden;
            margin-bottom: 2rem;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }
        .vrimmel-stage-header {
            padding: 1.2rem 1.4rem;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }
        .vrimmel-stage-title {
            font-size: 1.15rem;
            font-weight: 700;
            color: #ffffff;
            margin-bottom: 0.25rem;
        }
        .vrimmel-stage-subtitle {
            font-size: 0.88rem;
            color: #94a3b8;
        }

        /* Række af tids-knapper til at vælge direkte */
        .vrimmel-time-filter-bar {
            padding: 0.75rem 1.25rem;
            background: #0f172a;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
            display: flex;
            align-items: center;
            gap: 0.5rem;
            overflow-x: auto;
        }
        .vrimmel-time-label {
            font-size: 0.8rem;
            color: #94a3b8;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.04em;
            white-space: nowrap;
            margin-right: 0.3rem;
        }
        .time-filter-btn {
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.15);
            color: #e2e8f0;
            padding: 0.4rem 0.8rem;
            border-radius: 9999px;
            font-size: 0.85rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s;
            white-space: nowrap;
            display: flex;
            align-items: center;
            gap: 0.4rem;
        }
        .time-filter-btn:hover {
            background: rgba(255, 255, 255, 0.12);
            color: white;
            transform: translateY(-1px);
        }
        .time-filter-btn.active {
            background: #38bdf8;
            border-color: #38bdf8;
            color: #0f172a;
            font-weight: 800;
        }

        .vrimmel-img-container {
            position: relative;
            width: 100%;
            line-height: 0;
            background: #0f172a;
        }
        .vrimmel-img {
            width: 100%;
            height: auto;
            display: block;
        }

        /* Hotspot Pins: Tydelig fokus på TIDSANKERET */
        .tids-pin {
            position: absolute;
            transform: translate(-50%, -50%);
            width: 36px;
            height: 36px;
            border-radius: 50%;
            border: 2px solid #ffffff;
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.05rem;
            cursor: pointer;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.6);
            transition: all 0.25s ease;
            z-index: 10;
        }
        .tids-pin:hover, .tids-pin.active {
            transform: translate(-50%, -50%) scale(1.25) !important;
            z-index: 30;
            box-shadow: 0 0 20px #ffffff, 0 4px 15px rgba(0, 0, 0, 0.8);
        }
        .tids-pin-pill {
            position: absolute;
            bottom: 115%;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(15, 23, 42, 0.95);
            backdrop-filter: blur(8px);
            color: #ffffff;
            border: 1px solid rgba(255, 255, 255, 0.25);
            padding: 0.25rem 0.65rem;
            border-radius: 20px;
            font-size: 0.82rem;
            font-weight: 700;
            white-space: nowrap;
            pointer-events: none;
            display: flex;
            align-items: center;
            gap: 0.3rem;
            box-shadow: 0 4px 12px rgba(0,0,0,0.5);
            transition: all 0.2s ease;
        }
        .tids-pin:hover .tids-pin-pill, .tids-pin.active .tids-pin-pill {
            transform: translateX(-50%) scale(1.1);
            background: #0f172a;
            border-color: #38bdf8;
        }

        /* Inspektør for valgt tidspunkt */
        .hotspot-inspector {
            padding: 1.5rem;
            background: #0f172a;
            border-top: 1px solid rgba(255, 255, 255, 0.08);
        }
        .inspector-top {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 0.8rem;
            margin-bottom: 1rem;
        }
        .inspector-title-area {
            display: flex;
            align-items: center;
            gap: 0.75rem;
        }
        .inspector-icon { font-size: 1.8rem; }
        .inspector-time-heading {
            font-size: 1.25rem;
            font-weight: 800;
            color: white;
            margin: 0;
        }
        .inspector-badge {
            display: inline-block;
            padding: 0.2rem 0.65rem;
            border-radius: 9999px;
            font-size: 0.8rem;
            font-weight: 700;
            border: 1px solid;
        }

        .sentence-display-box {
            background: #1e293b;
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 14px;
            padding: 1.25rem 1.4rem;
            margin-bottom: 1.25rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
            flex-wrap: wrap;
        }
        .sentence-text-lead {
            font-size: 1.25rem;
            font-weight: 700;
            color: white;
            line-height: 1.5;
        }
        .hl-verb {
            color: #f87171;
            text-decoration: underline;
            text-underline-offset: 4px;
        }
        .hl-time {
            color: #38bdf8;
            text-decoration: underline;
            text-underline-offset: 4px;
        }
        .sentence-actions {
            display: flex;
            gap: 0.6rem;
            flex-wrap: wrap;
        }
        .btn-action-listen, .btn-action-invert {
            background: rgba(255, 255, 255, 0.06);
            border: 1px solid rgba(255, 255, 255, 0.15);
            color: #f1f5f9;
            padding: 0.55rem 0.95rem;
            border-radius: 10px;
            font-size: 0.88rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s;
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
        }
        .btn-action-listen:hover, .btn-action-invert:hover {
            background: rgba(56, 189, 248, 0.2);
            border-color: #38bdf8;
            color: white;
        }

        .inspector-analysis-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
            gap: 1rem;
        }
        .analysis-card {
            background: #1e293b;
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 12px;
            padding: 1rem 1.15rem;
        }
        .analysis-card-title {
            font-size: 0.78rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.04em;
            margin-bottom: 0.35rem;
            color: #94a3b8;
        }
        .analysis-card-val {
            font-size: 1.1rem;
            font-weight: 700;
            color: #ffffff;
            margin-bottom: 0.25rem;
        }
        .analysis-card-desc {
            font-size: 0.88rem;
            color: #cbd5e1;
            line-height: 1.45;
        }

        /* Ugedage & præpositioner: Didaktisk Signallampe */
        .weekday-signal-card {
            background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
            border: 1.5px solid rgba(56, 189, 248, 0.35);
            border-radius: 18px;
            padding: 1.4rem;
            margin: 1.5rem 0;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
        }
        .signal-card-header {
            display: flex;
            align-items: center;
            gap: 0.9rem;
            margin-bottom: 1.25rem;
            padding-bottom: 0.9rem;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }
        .signal-icon {
            font-size: 2rem;
            line-height: 1;
        }
        .signal-title {
            font-size: 1.2rem;
            font-weight: 800;
            color: #ffffff;
            margin-bottom: 0.2rem;
        }
        .signal-subtitle {
            font-size: 0.9rem;
            color: #94a3b8;
        }
        .signal-columns-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
            gap: 1.2rem;
        }
        .signal-col {
            background: rgba(15, 23, 42, 0.75);
            border-radius: 14px;
            padding: 1.2rem;
            display: flex;
            flex-direction: column;
            border: 1px solid rgba(255, 255, 255, 0.1);
            transition: transform 0.2s, border-color 0.2s;
        }
        .signal-col:hover {
            transform: translateY(-2px);
        }
        .signal-col-past {
            border-top: 4px solid #ef4444;
            border-color: rgba(239, 68, 68, 0.35);
        }
        .signal-col-future {
            border-top: 4px solid #38bdf8;
            border-color: rgba(56, 189, 248, 0.35);
        }
        .signal-col-prep {
            border-top: 4px solid #4ade80;
            border-color: rgba(74, 222, 128, 0.35);
        }
        .signal-badge-top {
            font-size: 0.75rem;
            font-weight: 800;
            letter-spacing: 0.05em;
            text-transform: uppercase;
            margin-bottom: 0.6rem;
        }
        .badge-past { color: #f87171; }
        .badge-future { color: #38bdf8; }
        .badge-prep { color: #4ade80; }
        .signal-formula {
            background: #0b1120;
            border: 1px solid rgba(255, 255, 255, 0.12);
            border-radius: 10px;
            padding: 0.6rem 0.8rem;
            font-size: 1rem;
            font-weight: 700;
            color: #ffffff;
            margin-bottom: 0.8rem;
            display: flex;
            align-items: center;
            gap: 0.4rem;
            flex-wrap: wrap;
        }
        .prep-pill {
            background: #0284c7;
            color: white;
            padding: 0.15rem 0.55rem;
            border-radius: 6px;
            font-size: 0.88rem;
            font-weight: 800;
            letter-spacing: 0.03em;
        }
        .prep-pill.prep-paa {
            background: #2563eb;
        }
        .s-pill {
            background: #ef4444;
            color: #ffffff;
            padding: 0.15rem 0.6rem;
            border-radius: 6px;
            font-size: 0.95rem;
            font-weight: 900;
            box-shadow: 0 0 10px rgba(239, 68, 68, 0.65);
            animation: pulse-s-pill 2s infinite ease-in-out;
        }
        @keyframes pulse-s-pill {
            0%, 100% { box-shadow: 0 0 6px rgba(239, 68, 68, 0.5); }
            50% { box-shadow: 0 0 14px rgba(239, 68, 68, 0.9); }
        }
        .signal-rule-desc {
            font-size: 0.87rem;
            color: #cbd5e1;
            line-height: 1.45;
            margin-bottom: 0.9rem;
        }
        .signal-examples-box {
            display: flex;
            flex-direction: column;
            gap: 0.45rem;
            background: rgba(0, 0, 0, 0.25);
            padding: 0.65rem 0.8rem;
            border-radius: 8px;
            border: 1px solid rgba(255, 255, 255, 0.05);
            font-size: 0.85rem;
        }
        .signal-example-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.4rem;
        }
        .arrow-sign {
            color: #94a3b8;
            font-size: 0.85rem;
        }
        .s-highlight {
            color: #ffffff;
            background: #ef4444;
            padding: 0.1rem 0.35rem;
            border-radius: 4px;
            font-weight: 900;
            box-shadow: 0 0 6px rgba(239, 68, 68, 0.7);
        }
        .pin-s-signal {
            color: #fca5a5;
            font-weight: 900;
            text-decoration: underline;
            text-underline-offset: 2px;
        }
        .verb-highlight {
            color: #f87171;
            font-weight: 700;
        }
        .verb-highlight.verb-future {
            color: #38bdf8;
        }
        .inspector-signal-banner {
            margin-top: 1rem;
            padding: 0.9rem 1.1rem;
            border-radius: 12px;
            display: flex;
            align-items: flex-start;
            gap: 0.85rem;
            font-size: 0.9rem;
            line-height: 1.45;
        }
        .inspector-signal-banner.banner-past-s {
            background: rgba(239, 68, 68, 0.15);
            border: 1.5px solid rgba(239, 68, 68, 0.45);
            color: #fecaca;
        }
        .inspector-signal-banner.banner-future-paa {
            background: rgba(56, 189, 248, 0.15);
            border: 1.5px solid rgba(56, 189, 248, 0.45);
            color: #bae6fd;
        }
        .inspector-signal-banner.banner-prep-i {
            background: rgba(74, 222, 128, 0.15);
            border: 1.5px solid rgba(74, 222, 128, 0.45);
            color: #bbf7d0;
        }
        .signal-banner-icon {
            font-size: 1.5rem;
            line-height: 1;
            flex-shrink: 0;
        }

        /* TAB 2: Nutid som Fremtid */
        .future-lab-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
            gap: 1.25rem;
            margin-bottom: 2rem;
        }
        .future-model-card {
            background: #1e293b;
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 16px;
            padding: 1.5rem;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
        }
        .model-card-tag {
            font-size: 0.78rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.04em;
            margin-bottom: 0.5rem;
        }
        .tag-model-1 { color: #4ade80; }
        .tag-model-2 { color: #fcd34d; }
        .tag-model-3 { color: #c084fc; }
        .future-model-title {
            font-size: 1.25rem;
            font-weight: 700;
            color: #ffffff;
            margin-bottom: 0.5rem;
        }
        .future-model-desc {
            font-size: 0.9rem;
            color: #cbd5e1;
            line-height: 1.5;
            margin-bottom: 1rem;
        }
        .example-list {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
            margin-bottom: 1.2rem;
        }
        .example-item {
            background: #0f172a;
            border-radius: 10px;
            padding: 0.65rem 0.9rem;
            font-size: 0.92rem;
            color: #f1f5f9;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .listen-icon-btn {
            background: transparent;
            border: none;
            color: #38bdf8;
            cursor: pointer;
            padding: 0 0.2rem;
            font-size: 0.95rem;
        }

        .mini-quiz-card {
            background: #1e293b;
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 18px;
            padding: 1.6rem;
            margin-bottom: 2rem;
        }
        .mini-quiz-header h3 {
            font-size: 1.2rem;
            font-weight: 700;
            color: #ffffff;
            margin: 0 0 0.3rem;
        }
        .mini-quiz-header p {
            color: #94a3b8;
            font-size: 0.9rem;
            margin: 0 0 1.25rem;
        }
        .quiz-card-item {
            background: #0f172a;
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 12px;
            padding: 1.1rem;
            margin-bottom: 0.85rem;
        }
        .quiz-sentence-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 1.05rem;
            font-weight: 700;
            color: #ffffff;
            margin-bottom: 0.75rem;
        }
        .quiz-options-row {
            display: flex;
            gap: 0.6rem;
            flex-wrap: wrap;
        }
        .quiz-opt-btn {
            background: rgba(255, 255, 255, 0.06);
            border: 1px solid rgba(255, 255, 255, 0.12);
            color: #cbd5e1;
            padding: 0.5rem 1rem;
            border-radius: 8px;
            font-size: 0.88rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s;
        }
        .quiz-opt-btn:hover {
            border-color: #38bdf8;
            color: white;
        }
        .quiz-opt-btn.correct {
            background: rgba(34, 197, 94, 0.2) !important;
            border-color: #22c55e !important;
            color: #4ade80 !important;
        }
        .quiz-opt-btn.wrong {
            background: rgba(239, 68, 68, 0.15) !important;
            border-color: #ef4444 !important;
            color: #f87171 !important;
        }
        .quiz-feedback-box {
            font-size: 0.88rem;
            line-height: 1.45;
            padding: 0.65rem 0.9rem;
            border-radius: 8px;
            margin-top: 0.65rem;
            display: none;
        }

        /* TAB 3: Opgaver */
        .vaerksted-card {
            background: #1e293b;
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 18px;
            padding: 1.75rem;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }
        .vaerksted-progress-bar {
            width: 100%;
            height: 6px;
            background: rgba(255, 255, 255, 0.08);
            border-radius: 6px;
            overflow: hidden;
            margin-bottom: 1.25rem;
        }
        .vaerksted-progress-fill {
            height: 100%;
            background: #0ea5e9;
            transition: width 0.3s ease;
        }
        .vaerksted-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.25rem;
            color: #94a3b8;
            font-size: 0.88rem;
            font-weight: 600;
        }
        .vaerksted-sentence-box {
            background: #0f172a;
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 14px;
            padding: 1.5rem;
            text-align: center;
            font-size: 1.35rem;
            font-weight: 700;
            color: white;
            margin-bottom: 1.5rem;
            line-height: 1.5;
        }
        .blank-placeholder {
            display: inline-block;
            min-width: 110px;
            padding: 0.1rem 0.6rem;
            border-bottom: 2px solid #38bdf8;
            color: #38bdf8;
            background: rgba(56, 189, 248, 0.08);
            border-radius: 6px;
        }
        .vaerksted-choices-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 0.85rem;
            margin-bottom: 1.25rem;
        }
        .vaerksted-choice-btn {
            background: #0f172a;
            border: 1.5px solid rgba(255, 255, 255, 0.12);
            color: #f1f5f9;
            padding: 0.95rem 1rem;
            border-radius: 12px;
            font-size: 1.05rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s;
            text-align: center;
        }
        .vaerksted-choice-btn:hover {
            border-color: #38bdf8;
            background: rgba(56, 189, 248, 0.08);
        }
        .vaerksted-choice-btn.selected-correct {
            background: rgba(34, 197, 94, 0.2) !important;
            border-color: #22c55e !important;
            color: #4ade80 !important;
        }
        .vaerksted-choice-btn.selected-wrong {
            background: rgba(239, 68, 68, 0.15) !important;
            border-color: #ef4444 !important;
            color: #f87171 !important;
        }
        .vaerksted-feedback-banner {
            border-radius: 10px;
            padding: 1rem 1.15rem;
            margin-bottom: 1.25rem;
            font-size: 0.95rem;
            line-height: 1.5;
            display: none;
        }
        .vaerksted-feedback-banner.correct {
            display: block;
            background: rgba(34, 197, 94, 0.12);
            border: 1px solid rgba(34, 197, 94, 0.4);
            color: #4ade80;
        }
        .vaerksted-feedback-banner.wrong {
            display: block;
            background: rgba(239, 68, 68, 0.12);
            border: 1px solid rgba(239, 68, 68, 0.4);
            color: #f87171;
        }
        .vaerksted-actions-row {
            display: flex;
            justify-content: flex-end;
            gap: 0.8rem;
        }
        .btn-next-question {
            background: #0ea5e9;
            color: white;
            border: none;
            padding: 0.75rem 1.6rem;
            border-radius: 10px;
            font-size: 0.95rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s;
            display: none;
        }
        .btn-next-question:hover {
            background: #0284c7;
        }

        /* TAB 4: Tidslinje og frekvens */
        .timeline-section-card {
            background: #1e293b;
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 18px;
            padding: 1.75rem;
            margin-bottom: 2rem;
        }
        .timeline-track {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
            gap: 1.2rem;
            margin-bottom: 2rem;
        }
        .timeline-column {
            background: #0f172a;
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 14px;
            padding: 1.2rem;
        }
        .timeline-col-header {
            font-size: 1.05rem;
            font-weight: 700;
            margin-bottom: 0.8rem;
            display: flex;
            align-items: center;
            gap: 0.45rem;
        }
        .col-past { color: #f87171; }
        .col-now { color: #4ade80; }
        .col-future { color: #38bdf8; }

        .tidsord-chip-list {
            display: flex;
            flex-direction: column;
            gap: 0.45rem;
        }
        .tidsord-chip {
            background: rgba(255, 255, 255, 0.04);
            border: 1px solid rgba(255, 255, 255, 0.08);
            padding: 0.55rem 0.8rem;
            border-radius: 8px;
            font-size: 0.88rem;
            color: #e2e8f0;
            display: flex;
            justify-content: space-between;
            align-items: center;
            cursor: pointer;
            transition: all 0.2s;
        }
        .tidsord-chip:hover {
            background: rgba(56, 189, 248, 0.15);
            border-color: #38bdf8;
            color: white;
        }

        .frekvens-barometer {
            background: #0f172a;
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 14px;
            padding: 1.25rem;
        }
        .frekvens-scale {
            display: flex;
            gap: 0.6rem;
            margin-top: 1rem;
            flex-wrap: wrap;
        }
        .frekvens-step {
            flex: 1;
            min-width: 90px;
            background: rgba(255, 255, 255, 0.04);
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 8px;
            padding: 0.75rem 0.5rem;
            text-align: center;
            cursor: pointer;
            transition: all 0.2s;
        }
        .frekvens-step:hover {
            background: rgba(245, 158, 11, 0.15);
            border-color: #f59e0b;
        }
        .frekvens-pct { font-size: 0.75rem; color: #f59e0b; font-weight: 700; }
        .frekvens-word { font-size: 0.95rem; font-weight: 700; color: white; margin-top: 0.2rem; }

        /* Interaktive øvelser på Tidslinje-fanen */
        .tids-exercise-card {
            background: #1e293b;
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 18px;
            padding: 1.6rem;
            margin-top: 1.8rem;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.25);
        }
        .tids-exercise-header {
            margin-bottom: 1.25rem;
        }
        .tids-exercise-tag {
            display: inline-block;
            font-size: 0.75rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            padding: 0.2rem 0.6rem;
            border-radius: 6px;
            background: rgba(56, 189, 248, 0.15);
            color: #38bdf8;
            margin-bottom: 0.4rem;
        }
        .tids-exercise-title {
            font-size: 1.25rem;
            font-weight: 700;
            color: white;
            margin: 0 0 0.3rem;
        }
        .tids-exercise-desc {
            color: #94a3b8;
            font-size: 0.92rem;
            margin: 0;
            line-height: 1.5;
        }

        /* 3-vejs Sortering */
        .tids-sorter-active {
            background: #0f172a;
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 14px;
            padding: 1.4rem;
            text-align: center;
            margin-bottom: 1.4rem;
        }
        .tids-sorter-word {
            font-size: 1.6rem;
            font-weight: 800;
            color: #ffffff;
            margin-bottom: 1.2rem;
        }
        .tids-sorter-buttons {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
            gap: 0.75rem;
            margin-bottom: 0.5rem;
        }
        .tids-pick-btn {
            background: #1e293b;
            border: 1.5px solid rgba(255, 255, 255, 0.12);
            color: white;
            padding: 0.85rem 1rem;
            border-radius: 12px;
            font-size: 0.95rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.4rem;
        }
        .btn-pick-past:hover {
            border-color: #f87171;
            background: rgba(239, 68, 68, 0.12);
            color: #fca5a5;
        }
        .btn-pick-now:hover {
            border-color: #4ade80;
            background: rgba(34, 197, 94, 0.12);
            color: #86efac;
        }
        .btn-pick-future:hover {
            border-color: #38bdf8;
            background: rgba(56, 189, 248, 0.12);
            color: #7dd3fc;
        }

        .tids-sorter-buckets {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 1rem;
        }
        .tids-bucket {
            background: #0f172a;
            border-radius: 12px;
            padding: 1rem;
            border: 1.5px solid rgba(255, 255, 255, 0.08);
            min-height: 120px;
        }
        .tids-bucket-header {
            font-size: 0.9rem;
            font-weight: 700;
            margin-bottom: 0.6rem;
            display: flex;
            align-items: center;
            gap: 0.35rem;
        }
        .bucket-past { border-color: rgba(239, 68, 68, 0.3); }
        .bucket-past .tids-bucket-header { color: #f87171; }
        .bucket-now { border-color: rgba(34, 197, 94, 0.3); }
        .bucket-now .tids-bucket-header { color: #4ade80; }
        .bucket-future { border-color: rgba(56, 189, 248, 0.3); }
        .bucket-future .tids-bucket-header { color: #38bdf8; }

        .tids-bucket-flow {
            display: flex;
            flex-wrap: wrap;
            gap: 0.4rem;
        }
        .placed-chip {
            font-size: 0.8rem;
            font-weight: 600;
            padding: 0.25rem 0.55rem;
            border-radius: 6px;
        }
        .placed-past {
            background: rgba(239, 68, 68, 0.18);
            color: #fca5a5;
            border: 1px solid rgba(239, 68, 68, 0.35);
        }
        .placed-now {
            background: rgba(34, 197, 94, 0.18);
            color: #86efac;
            border: 1px solid rgba(34, 197, 94, 0.35);
        }
        .placed-future {
            background: rgba(56, 189, 248, 0.18);
            color: #7dd3fc;
            border: 1px solid rgba(56, 189, 248, 0.35);
        }

        /* Frekvens Quiz */
        .frekvens-quiz-box {
            background: #0f172a;
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 14px;
            padding: 1.35rem;
            margin-top: 1.25rem;
        }
        .frekvens-q-text {
            font-size: 1.15rem;
            font-weight: 700;
            color: white;
            margin-bottom: 1.1rem;
            line-height: 1.45;
        }
        .frekvens-options-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
            gap: 0.75rem;
            margin-bottom: 1rem;
        }
        .frekvens-opt-btn {
            background: #1e293b;
            border: 1.5px solid rgba(255, 255, 255, 0.15);
            color: white;
            padding: 0.85rem;
            border-radius: 10px;
            font-size: 1.05rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s;
            text-align: center;
        }
        .frekvens-opt-btn:hover {
            border-color: #f59e0b;
            background: rgba(245, 158, 11, 0.1);
            color: #fde68a;
        }
        .frekvens-opt-btn.correct {
            background: rgba(34, 197, 94, 0.2) !important;
            border-color: #22c55e !important;
            color: #4ade80 !important;
        }
        .frekvens-opt-btn.wrong {
            background: rgba(239, 68, 68, 0.15) !important;
            border-color: #ef4444 !important;
            color: #f87171 !important;
        }

        /* TAB 5: i eller på? (Ugedage & tidsudtryk-illustration) */
        .ip-guide-card {
            background: #1e293b;
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 18px;
            padding: 1.4rem;
            margin-bottom: 1.5rem;
        }
        .ip-guide-img {
            width: 100%;
            max-width: 520px;
            height: auto;
            display: block;
            margin: 0 auto 1.2rem;
            border-radius: 14px;
            border: 1px solid rgba(255, 255, 255, 0.14);
            box-shadow: 0 10px 28px rgba(0, 0, 0, 0.35);
        }
        .ip-rules-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
            gap: 0.85rem;
        }
        .ip-rule-box {
            background: #0f172a;
            border-radius: 12px;
            padding: 0.95rem 1.05rem;
            border: 1px solid rgba(255, 255, 255, 0.08);
        }
        .ip-rule-box.datid { border-left: 3px solid #f59e0b; }
        .ip-rule-box.fremtid { border-left: 3px solid #38bdf8; }
        .ip-rule-title {
            font-size: 0.82rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.04em;
            margin-bottom: 0.4rem;
        }
        .ip-rule-box.datid .ip-rule-title { color: #fbbf24; }
        .ip-rule-box.fremtid .ip-rule-title { color: #38bdf8; }
        .ip-rule-list {
            margin: 0;
            padding-left: 1.1rem;
            color: #cbd5e1;
            font-size: 0.88rem;
            line-height: 1.55;
        }
        .ip-quiz-card {
            background: #1e293b;
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 18px;
            padding: 1.4rem;
        }
        .ip-quiz-sentence {
            background: #0f172a;
            border: 1px solid rgba(56, 189, 248, 0.25);
            border-radius: 12px;
            padding: 1rem 1.1rem;
            font-size: 1.15rem;
            font-weight: 700;
            color: #f8fafc;
            text-align: center;
            margin: 0.8rem 0 1rem;
            line-height: 1.5;
        }
        .ip-blank {
            display: inline-block;
            min-width: 96px;
            padding: 0.05rem 0.55rem;
            border-bottom: 2.5px dashed #38bdf8;
            color: #38bdf8;
            margin: 0 0.15rem;
        }
        .ip-blank.filled-ok { border-bottom-style: solid; border-bottom-color: #4ade80; color: #4ade80; }
        .ip-blank.filled-err { border-bottom-style: solid; border-bottom-color: #f87171; color: #f87171; }
        .ip-opts-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
            gap: 0.65rem;
            margin-bottom: 0.9rem;
        }
        .ip-opt-btn {
            background: #0f172a;
            border: 1.5px solid rgba(255, 255, 255, 0.16);
            color: #f1f5f9;
            padding: 0.75rem 0.85rem;
            border-radius: 11px;
            font-size: 0.96rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.16s ease;
        }
        .ip-opt-btn:hover:not(:disabled) {
            border-color: #38bdf8;
            background: rgba(56, 189, 248, 0.12);
        }
        .ip-opt-btn.ok {
            background: rgba(34, 197, 94, 0.18) !important;
            border-color: #22c55e !important;
            color: #86efac !important;
        }
        .ip-opt-btn.err {
            background: rgba(239, 68, 68, 0.18) !important;
            border-color: #ef4444 !important;
            color: #fca5a5 !important;
        }

        @media (max-width: 768px) {
            .tidsudtryk-view {
                width: 100%;
                max-width: 100vw;
                padding: 0.25rem 0.55rem 2.5rem;
            }
            .tids-hero {
                margin-bottom: 0.8rem;
            }
            .tids-hero h1 {
                font-size: 1.3rem;
                margin-bottom: 0.25rem;
            }
            .tids-hero p {
                font-size: 0.82rem;
                line-height: 1.4;
            }
            .byggeplads-pills {
                max-width: 100%;
                font-size: 0.72rem;
                padding: 0.28rem 0.6rem;
                gap: 0.3rem;
                flex-wrap: wrap;
                justify-content: center;
                margin-bottom: 0.5rem;
            }
            .golden-rule-banner {
                flex-direction: row;
                text-align: left;
                gap: 0.65rem;
                padding: 0.65rem 0.85rem;
                margin-bottom: 0.85rem;
                border-radius: 12px;
                max-width: 100%;
            }
            .golden-rule-icon {
                font-size: 1.3rem;
            }
            .golden-rule-content {
                min-width: 0;
            }
            .golden-rule-content h3 {
                font-size: 0.88rem;
                margin-bottom: 0.15rem;
            }
            .golden-rule-content p {
                font-size: 0.78rem;
                line-height: 1.35;
            }
            .tids-tabs-nav {
                margin-bottom: 0.85rem;
                gap: 0.3rem;
                padding: 0.3rem;
                flex-wrap: wrap;
                overflow-x: visible;
                max-width: 100%;
            }
            .tids-tab-btn {
                flex: 1 1 calc(50% - 0.3rem);
                min-width: 0;
                padding: 0.5rem 0.55rem;
                font-size: 0.78rem;
                white-space: normal;
                text-align: center;
                line-height: 1.25;
            }
            .vrimmel-stage-card {
                border-radius: 14px;
                margin-bottom: 0.9rem;
                max-width: 100%;
            }
            .vrimmel-stage-header {
                padding: 0.65rem 0.85rem;
            }
            .vrimmel-stage-title {
                font-size: 0.95rem;
            }
            .vrimmel-stage-subtitle {
                font-size: 0.75rem;
            }
            .vrimmel-time-filter-bar {
                padding: 0.5rem 0.65rem;
                gap: 0.35rem;
                flex-wrap: wrap;
                overflow-x: visible;
                max-width: 100%;
            }
            .time-filter-btn {
                padding: 0.32rem 0.58rem;
                font-size: 0.74rem;
            }
            .tids-pin {
                width: 28px;
                height: 28px;
                font-size: 0.8rem;
            }
            .tids-pin:not(.active) .tids-pin-pill {
                display: none;
            }
            .tids-pin.active .tids-pin-pill {
                display: flex;
                padding: 0.2rem 0.5rem;
                font-size: 0.7rem;
            }
            .hotspot-inspector {
                padding: 0.85rem 0.75rem;
            }
            .inspector-top {
                gap: 0.4rem;
                margin-bottom: 0.6rem;
            }
            .inspector-icon {
                font-size: 1.25rem;
            }
            .inspector-time-heading {
                font-size: 0.98rem;
            }
            .inspector-badge {
                font-size: 0.7rem;
                padding: 0.12rem 0.45rem;
            }
            .sentence-display-box {
                flex-direction: column;
                align-items: flex-start;
                padding: 0.75rem 0.85rem;
                gap: 0.6rem;
                border-radius: 10px;
                margin-bottom: 0.85rem;
            }
            .sentence-text-lead {
                font-size: 0.98rem;
                line-height: 1.4;
            }
            .sentence-actions {
                width: 100%;
                justify-content: flex-start;
                gap: 0.35rem;
            }
            .btn-action-listen, .btn-action-invert {
                font-size: 0.78rem;
                padding: 0.4rem 0.65rem;
            }
            .inspector-analysis-grid {
                grid-template-columns: 1fr;
                gap: 0.5rem;
            }
            .analysis-card {
                padding: 0.65rem 0.75rem;
                border-radius: 10px;
            }
            .analysis-card-title {
                font-size: 0.7rem;
            }
            .analysis-card-val {
                font-size: 0.92rem;
            }
            .analysis-card-desc {
                font-size: 0.78rem;
                line-height: 1.35;
            }
            .weekday-signal-card {
                padding: 0.85rem;
                margin: 0.85rem 0;
                border-radius: 14px;
            }
            .signal-card-header {
                gap: 0.5rem;
                margin-bottom: 0.75rem;
                padding-bottom: 0.5rem;
            }
            .signal-icon {
                font-size: 1.4rem;
            }
            .signal-title {
                font-size: 0.95rem;
            }
            .signal-subtitle {
                font-size: 0.75rem;
            }
            .signal-columns-grid {
                grid-template-columns: 1fr;
                gap: 0.75rem;
            }
            .signal-col {
                padding: 0.85rem;
            }
            .signal-formula {
                font-size: 0.85rem;
                padding: 0.45rem 0.6rem;
            }
            .inspector-signal-banner {
                padding: 0.65rem 0.75rem;
                font-size: 0.78rem;
                gap: 0.5rem;
            }
            .signal-banner-icon {
                font-size: 1.2rem;
            }
            .future-lab-grid {
                grid-template-columns: 1fr;
                gap: 0.75rem;
                margin-bottom: 0.9rem;
            }
            .future-model-card {
                padding: 0.85rem;
                border-radius: 12px;
            }
            .future-model-title {
                font-size: 0.98rem;
            }
            .future-model-desc {
                font-size: 0.8rem;
                margin-bottom: 0.6rem;
                line-height: 1.35;
            }
            .example-item {
                font-size: 0.8rem;
                padding: 0.45rem 0.65rem;
            }
            .mini-quiz-card {
                padding: 0.85rem;
                border-radius: 12px;
                margin-bottom: 0.9rem;
            }
            .mini-quiz-header h3 {
                font-size: 0.98rem;
            }
            .quiz-sentence-row {
                font-size: 0.9rem;
            }
            .quiz-opt-btn {
                padding: 0.4rem 0.7rem;
                font-size: 0.8rem;
            }
            .vaerksted-card {
                padding: 0.85rem 0.75rem;
                border-radius: 14px;
            }
            .vaerksted-sentence-box {
                padding: 0.85rem 0.65rem;
                font-size: 1rem;
                margin-bottom: 0.85rem;
                line-height: 1.4;
                border-radius: 12px;
            }
            .blank-placeholder {
                min-width: 60px;
                padding: 0.05rem 0.35rem;
                font-size: 0.92rem;
            }
            .vaerksted-choices-grid {
                grid-template-columns: 1fr;
                gap: 0.5rem;
                margin-bottom: 0.85rem;
            }
            .vaerksted-choice-btn {
                padding: 0.65rem 0.75rem;
                font-size: 0.88rem;
                border-radius: 10px;
            }
            .vaerksted-feedback-banner {
                padding: 0.75rem 0.85rem;
                font-size: 0.84rem;
            }
            .btn-next-question {
                width: 100%;
                text-align: center;
                padding: 0.65rem 1rem;
                font-size: 0.88rem;
            }
            .timeline-section-card {
                padding: 0.85rem;
                border-radius: 12px;
                margin-bottom: 0.9rem;
            }
            .timeline-track {
                grid-template-columns: 1fr;
                gap: 0.6rem;
                margin-bottom: 0.9rem;
            }
            .timeline-column {
                padding: 0.75rem;
                border-radius: 10px;
            }
            .timeline-col-header {
                font-size: 0.9rem;
                margin-bottom: 0.5rem;
            }
            .tidsord-chip {
                padding: 0.4rem 0.55rem;
                font-size: 0.78rem;
            }
            .frekvens-barometer {
                padding: 0.75rem;
                border-radius: 12px;
            }
            .frekvens-scale {
                gap: 0.3rem;
                margin-top: 0.6rem;
            }
            .frekvens-step {
                min-width: 48px;
                padding: 0.4rem 0.2rem;
                border-radius: 6px;
            }
            .frekvens-pct {
                font-size: 0.65rem;
            }
            .frekvens-word {
                font-size: 0.72rem;
            }
            .tids-exercise-card {
                padding: 0.85rem;
                border-radius: 12px;
                margin-top: 0.9rem;
            }
            .tids-exercise-title {
                font-size: 1rem;
            }
            .tids-exercise-desc {
                font-size: 0.8rem;
            }
            .tids-sorter-active {
                padding: 0.85rem 0.65rem;
                margin-bottom: 0.85rem;
                border-radius: 10px;
            }
            .tids-sorter-word {
                font-size: 1.15rem;
                margin-bottom: 0.6rem;
            }
            .tids-sorter-buttons {
                grid-template-columns: 1fr;
                gap: 0.45rem;
            }
            .tids-pick-btn {
                padding: 0.65rem 0.8rem;
                font-size: 0.84rem;
            }
            .tids-sorter-buckets {
                grid-template-columns: 1fr;
                gap: 0.65rem;
            }
            .tids-bucket {
                min-height: 50px;
                padding: 0.65rem;
                border-radius: 10px;
            }
            .frekvens-quiz-box {
                padding: 0.85rem;
                border-radius: 12px;
            }
            .frekvens-q-text {
                font-size: 0.92rem;
                margin-bottom: 0.65rem;
            }
            .frekvens-options-grid {
                grid-template-columns: 1fr 1fr;
                gap: 0.45rem;
            }
            .frekvens-opt-btn {
                padding: 0.6rem 0.5rem;
                font-size: 0.86rem;
            }
        }

        @media (max-width: 480px) {
            .tidsudtryk-view {
                padding: 0.2rem 0.4rem 2.2rem;
            }
            .tids-hero h1 {
                font-size: 1.2rem;
            }
            .tids-hero p {
                font-size: 0.78rem;
            }
            .golden-rule-banner {
                padding: 0.6rem 0.75rem;
            }
            .frekvens-options-grid {
                grid-template-columns: 1fr;
            }
            .tids-tab-btn {
                padding: 0.4rem 0.6rem;
                font-size: 0.75rem;
            }
        }
    `,L.appendChild(W);const F=document.createElement("div");F.className="tids-hero",F.innerHTML=`
        <div class="byggeplads-pills">
            <span>${e("tids_byggeplads")}</span>
            <span class="pill-vrb">${e("tids_verb_action")}</span>
            <span class="pill-plus">+</span>
            <span class="pill-adv">${e("tids_adv_time")}</span>
        </div>
        <h1>${e("tids_hero_title")}</h1>
        <p>${e("tids_hero_desc")}</p>
    `,L.appendChild(F);const J=document.createElement("div");J.className="golden-rule-banner",J.innerHTML=`
        <div class="golden-rule-icon">💡</div>
        <div class="golden-rule-content">
            <h3>${e("tids_golden_title")}</h3>
            <p>${e("tids_golden_desc")}</p>
        </div>
    `,L.appendChild(J);const M=document.createElement("div");M.className="tids-tabs-nav";const O=[{id:"vrimmel",label:e("tids_tab_vrimmel","Vrimlebillede: tid og handling")},{id:"i_eller_paa",label:e("tids_tab_i_eller_paa","i eller på? (Ugedage)")},{id:"nutid_fremtid",label:e("tids_tab_nutid_fremtid","Nutid som fremtid")},{id:"vaerksted",label:e("tids_tab_vaerksted","Træn tidsudtryk (15 opgaver)")},{id:"tidslinje",label:e("tids_tab_tidslinje","Tidslinje og frekvens")}];let T=Z.subPath||"vrimmel";O.some(g=>g.id===T)||(T="vrimmel");const B=document.createElement("div");B.className="tids-content-area",O.forEach(g=>{const t=document.createElement("button");t.className=`tids-tab-btn ${g.id===T?"active":""}`,t.textContent=g.label,t.onclick=()=>{T=g.id,M.querySelectorAll(".tids-tab-btn").forEach(p=>p.classList.remove("active")),t.classList.add("active");const f=Q.lang||Y();window.history.pushState(null,"",`#/${f}/traen_tidsudtryk/${g.id}`),G()},M.appendChild(t)}),L.appendChild(M),L.appendChild(B);function ee(){return[{id:"rejser_imorgen",timeTitle:e("tids_spot_1_title","I morgen"),timeCategory:e("tids_spot_1_cat","Fremtid (planlagt)"),icon:"🔵",color:"#38bdf8",badgeBg:"rgba(56, 189, 248, 0.15)",badgeBorder:"#38bdf8",x:51,y:74,straightSentence:"Jeg rejser til Italien i morgen.",inversionSentence:"I morgen rejser jeg til Italien.",verb:"rejser",verbTense:"Nutid (præsens)",timeWord:"i morgen",signalType:null,pedagogicalTip:e("tids_spot_1_tip",'Selvom rejsen sker i morgen, står verbet i almindelig nutid: "Jeg rejser i morgen".')},{id:"drikker_kaffe_nu",timeTitle:e("tids_spot_2_title","Lige nu"),timeCategory:e("tids_spot_2_cat","Nutid (aktuel handling)"),icon:"🟢",color:"#4ade80",badgeBg:"rgba(34, 197, 94, 0.15)",badgeBorder:"#22c55e",x:67,y:80,straightSentence:"Vi drikker kaffe og spiser kage nu.",inversionSentence:"Nu drikker vi kaffe og spiser kage.",verb:"drikker",verbTense:"Nutid (præsens)",timeWord:"nu / lige nu",signalType:null,pedagogicalTip:e("tids_spot_2_tip","Handlingen foregår i dette øjeblik sammen med tidsudtrykket nu.")},{id:"drak_kaffe_imorges",timeTitle:e("tids_spot_3_title","I morges"),timeCategory:e("tids_spot_3_cat","Datid (afsluttet tidspunkt)"),icon:"🔴",color:"#f87171",badgeBg:"rgba(239, 68, 68, 0.15)",badgeBorder:"#ef4444",x:89,y:83,straightSentence:"Jeg drak kaffe i morges.",inversionSentence:"I morges drak jeg kaffe.",verb:"drak",verbTense:"Datid (præteritum)",timeWord:"i morges",signalType:null,pedagogicalTip:e("tids_spot_3_tip",'Tidspunktet "i morges" er afsluttet, og verbet skal derfor stå i datid (drak).')},{id:"spiste_iloerdags",timeTitle:e("tids_spot_7_title","I lørdags"),timeCategory:e("tids_spot_7_cat","Datid (-s signal)"),icon:"🍽️",color:"#ef4444",badgeBg:"rgba(239, 68, 68, 0.18)",badgeBorder:"#ef4444",x:26,y:78,straightSentence:"Vi spiste en dejlig frokost på caféen i lørdags.",inversionSentence:"I lørdags spiste vi en dejlig frokost på caféen.",verb:"spiste",verbTense:"Datid (præteritum)",timeWord:"i lørdags",signalType:"datid_s",pedagogicalTip:e("tids_spot_7_tip",'Endelsen -s på ugedagen er det sikre signal om datid: "i lørdags" skete i fortiden, og verbet skal hedde spiste.')},{id:"startede_imandags",timeTitle:e("tids_spot_8_title","I mandags"),timeCategory:e("tids_spot_8_cat","Datid (-s signal)"),icon:"💼",color:"#ef4444",badgeBg:"rgba(239, 68, 68, 0.18)",badgeBorder:"#ef4444",x:44,y:48,straightSentence:"Han startede på sit nye arbejde i mandags.",inversionSentence:"I mandags startede han på sit nye arbejde.",verb:"startede",verbTense:"Datid (præteritum)",timeWord:"i mandags",signalType:"datid_s",pedagogicalTip:e("tids_spot_8_tip",'Præpositionen "i" + ugedag med "-s" (i mandags) viser, at mandagen er overstået. Verbet står i datid: startede.')},{id:"slappedeaf_iweekenden",timeTitle:e("tids_spot_9_title","I weekenden"),timeCategory:e("tids_spot_9_cat","Datid (forgangen weekend)"),icon:"🌳",color:"#f87171",badgeBg:"rgba(239, 68, 68, 0.15)",badgeBorder:"#ef4444",x:34,y:32,straightSentence:"Vi slappede helt af i haven i weekenden.",inversionSentence:"I weekenden slappede vi helt af i haven.",verb:"slappede",verbTense:"Datid (præteritum)",timeWord:"i weekenden",signalType:"prep_i",pedagogicalTip:e("tids_spot_9_tip",'Husk præpositionen: På dansk hedder det altid "i weekenden" (med præpositionen i, aldrig "på weekenden").')},{id:"moedes_paaonsdag",timeTitle:e("tids_spot_10_title","På onsdag"),timeCategory:e("tids_spot_10_cat","Fremtid (på uden -s)"),icon:"🗓️",color:"#38bdf8",badgeBg:"rgba(56, 189, 248, 0.15)",badgeBorder:"#38bdf8",x:74,y:48,straightSentence:"Vi mødes til eksamenslæsning på onsdag.",inversionSentence:"På onsdag mødes vi til eksamenslæsning.",verb:"mødes",verbTense:"Nutid om fremtid",timeWord:"på onsdag",signalType:"fremtid_paa",pedagogicalTip:e("tids_spot_10_tip",'Præpositionen "på" foran en ugedag uden -s peger frem mod den kommende dag. Verbet står i almindelig nutid: mødes.')},{id:"flytter_inaesteuge",timeTitle:e("tids_spot_11_title","I næste uge"),timeCategory:e("tids_spot_11_cat","Fremtid (planlagt handling)"),icon:"📦",color:"#38bdf8",badgeBg:"rgba(56, 189, 248, 0.15)",badgeBorder:"#38bdf8",x:15,y:28,straightSentence:"De flytter ind i den nye lejlighed i næste uge.",inversionSentence:"I næste uge flytter de ind i den nye lejlighed.",verb:"flytter",verbTense:"Nutid om fremtid",timeWord:"i næste uge",signalType:"prep_i",pedagogicalTip:e("tids_spot_11_tip",'Præpositionen er "i": i næste uge. Verbet står i nutid (flytter) brugt om planlagt fremtid.')},{id:"ses_iaften",timeTitle:e("tids_spot_4_title","I aften"),timeCategory:e("tids_spot_4_cat","Nær fremtid (aftale)"),icon:"🟣",color:"#c084fc",badgeBg:"rgba(168, 85, 247, 0.15)",badgeBorder:"#a855f7",x:18,y:72,straightSentence:"Vi ses til middag i aften!",inversionSentence:"I aften ses vi til middag!",verb:"ses",verbTense:"Nutid (reciprok form)",timeWord:"i aften",signalType:null,pedagogicalTip:e("tids_spot_4_tip",'Vendingen "Vi ses i aften" er en fast hverdagsaftale, der udtrykkes i nutid med fremtidig betydning.')},{id:"toget_afgaar",timeTitle:e("tids_spot_5_title","Klokken 11.15"),timeCategory:e("tids_spot_5_cat","Køreplan og tidsplan"),icon:"⏱️",color:"#38bdf8",badgeBg:"rgba(56, 189, 248, 0.15)",badgeBorder:"#38bdf8",x:82,y:22,straightSentence:"Toget afgår klokken 11.15.",inversionSentence:"Klokken 11.15 afgår toget.",verb:"afgår",verbTense:"Nutid (præsens)",timeWord:"klokken 11.15",signalType:null,pedagogicalTip:e("tids_spot_5_tip",'I køreplaner og faste programmer bruges altid nutid: "Toget afgår kl. 11.15".')},{id:"cykler_altid",timeTitle:e("tids_spot_6_title","Altid / hver dag"),timeCategory:e("tids_spot_6_cat","Vane og gentagelse"),icon:"🔄",color:"#fbbf24",badgeBg:"rgba(245, 158, 11, 0.15)",badgeBorder:"#f59e0b",x:39,y:62,straightSentence:"Hun cykler altid på arbejde.",inversionSentence:"Hver dag cykler hun på arbejde.",verb:"cykler",verbTense:"Nutid (vane/gentagelse)",timeWord:"altid / hver dag",signalType:null,pedagogicalTip:e("tids_spot_6_tip","Frekvensord som altid, tit og aldrig fortæller, hvor ofte handlingen gentager sig.")}]}let N=ee(),o=N[0],V=!1;function G(){B.innerHTML="",T==="vrimmel"?te(B):T==="i_eller_paa"?se(B):T==="nutid_fremtid"?ie(B):T==="vaerksted"?re(B):T==="tidslinje"&&ne(B)}function te(g){const t=document.createElement("div");t.className="vrimmel-stage-card",t.innerHTML=`
            <div class="vrimmel-stage-header">
                <div class="vrimmel-stage-title">${e("tids_vrimmel_title","Tidsudtrykkene i byens hverdag")}</div>
                <div class="vrimmel-stage-subtitle">${e("tids_vrimmel_subtitle","Vælg et tidsanker på knapperne herunder eller tryk direkte på tidsmærkerne i billedet:")}</div>
            </div>

            <!-- Tids-knaprække: Intuitiv styring af tiderne -->
            <div class="vrimmel-time-filter-bar" id="time-filter-bar">
                <span class="vrimmel-time-label">${e("tids_vrimmel_time_anchors","Tidsankre:")}</span>
                ${N.map(i=>{let r=i.timeTitle;return i.signalType==="datid_s"&&(r=r.replace(/(s)$/i,'<span class="s-highlight">$1</span>')),`
                        <button type="button" class="time-filter-btn ${i.id===o.id?"active":""}" data-id="${i.id}">
                            <span>${i.icon}</span>
                            <span>${r}</span>
                        </button>
                    `}).join("")}
            </div>

            <div class="vrimmel-img-container" id="vrimmel-container">
                <img src="assets/tidsudtryk_vrimmel.jpg" alt="Vrimlebillede over tidsudtryk i København" class="vrimmel-img" />
            </div>

            <div class="hotspot-inspector" id="hotspot-inspector"></div>
        `;const f=t.querySelector("#vrimmel-container"),p=t.querySelector("#hotspot-inspector"),a=t.querySelector("#time-filter-bar");N.forEach(i=>{const r=document.createElement("button");r.type="button",r.className=`tids-pin ${i.id===o.id?"active":""}`,r.style.left=`${i.x}%`,r.style.top=`${i.y}%`,r.style.background=i.color,r.title=`${i.timeTitle} (${i.timeCategory})`;let m=i.timeTitle;i.signalType==="datid_s"&&(m=m.replace(/(s)$/i,'<span class="pin-s-signal">$1</span>')),r.innerHTML=`
                <span>${i.icon}</span>
                <div class="tids-pin-pill">${i.icon} ${m}</div>
            `,r.onclick=h=>{h.stopPropagation(),l(i)},f.appendChild(r)}),a.querySelectorAll(".time-filter-btn").forEach(i=>{i.onclick=()=>{const r=i.getAttribute("data-id"),m=N.find(h=>h.id===r);m&&l(m)}});function l(i){o=i,V=!1,t.querySelectorAll(".tids-pin").forEach((r,m)=>{r.classList.toggle("active",N[m].id===i.id)}),a.querySelectorAll(".time-filter-btn").forEach(r=>{r.classList.toggle("active",r.getAttribute("data-id")===i.id)}),v(p)}function v(i){const r=V?o.inversionSentence:o.straightSentence;let m=r.replace(o.verb,`<span class="hl-verb" title="Verbum">${o.verb}</span>`);o.timeWord.split(" / ").forEach(w=>{const k=new RegExp(`(${w})`,"gi");m=m.replace(k,'<span class="hl-time" title="Tidsudtryk">$1</span>')});let n="";o.signalType==="datid_s"?n=`
                    <div class="inspector-signal-banner banner-past-s">
                        <span class="signal-banner-icon">⚡</span>
                        <div>
                            <strong style="color: #f87171; letter-spacing: 0.03em;">DIDAKTISK SIGNAL: -S PÅ UGEDAGE = DATID!</strong><br>
                            Læg mærke til <strong>${o.timeWord.replace(/(s)$/i,'<span class="s-highlight">$1</span>')}</strong>.
                            Endelsen <strong>-s</strong> er det afgørende grammatiske signal om, at ugedagen er overstået.
                            Verbet SKAL derfor stå i <strong>datid</strong> (<em>${o.verb}</em>).
                        </div>
                    </div>
                `:o.signalType==="fremtid_paa"?n=`
                    <div class="inspector-signal-banner banner-future-paa">
                        <span class="signal-banner-icon">📅</span>
                        <div>
                            <strong style="color: #38bdf8; letter-spacing: 0.03em;">DIDAKTISK SIGNAL: PÅ (UDEN -S) = FREMTID!</strong><br>
                            <strong>${o.timeWord}</strong> har præpositionen <strong>på</strong> og <em>intet -s</em>.
                            Det peger fremad mod den kommende dag ➔ Verbet står i <strong>nutid</strong> (<em>${o.verb}</em>).
                        </div>
                    </div>
                `:o.signalType==="prep_i"&&(n=`
                    <div class="inspector-signal-banner banner-prep-i">
                        <span class="signal-banner-icon">💡</span>
                        <div>
                            <strong style="color: #4ade80; letter-spacing: 0.03em;">PRÆPOSITIONEN "I" MED WEEKEND & UGE:</strong><br>
                            På dansk hedder det altid <strong>${o.timeWord}</strong> med præpositionen <strong>i</strong> (aldrig "på weekenden" eller "på ugen").
                        </div>
                    </div>
                `),i.innerHTML=`
                <div class="inspector-top">
                    <div class="inspector-title-area">
                        <span class="inspector-icon">${o.icon}</span>
                        <div>
                            <h3 class="inspector-time-heading">${e("tids_inspector_heading",{title:o.timeTitle})}</h3>
                        </div>
                    </div>
                    <span class="inspector-badge" style="background: ${o.badgeBg}; border-color: ${o.badgeBorder}; color: ${o.color};">
                        ${o.timeCategory}
                    </span>
                </div>

                <div class="sentence-display-box">
                    <div class="sentence-text-lead">${m}</div>
                    <div class="sentence-actions">
                        <button type="button" class="btn-action-listen" id="btn-listen">
                            <span>🔊</span>
                            <span>${e("tids_listen_sentence","Hør sætning")}</span>
                        </button>
                        <button type="button" class="btn-action-invert" id="btn-invert" title="Skift mellem ligefrem ordstilling og inversion">
                            <span>🔄</span>
                            <span>${V?e("tids_show_straight","Vis ligefrem ordstilling"):e("tids_show_inversion","Vend: sæt tiden forrest (inversion)")}</span>
                        </button>
                    </div>
                </div>

                ${n}

                <div class="inspector-analysis-grid" style="margin-top: 1rem;">
                    <div class="analysis-card">
                        <div class="analysis-card-title">${e("tids_card_verb_title","🔴 Verbum (handlingen)")}</div>
                        <div class="analysis-card-val" style="color: #f87171;">${o.verb}</div>
                        <div class="analysis-card-desc">${e("tids_card_verb_desc",{tense:o.verbTense})}</div>
                    </div>
                    <div class="analysis-card">
                        <div class="analysis-card-title">${e("tids_card_time_title","🔵 Tidsudtryk (tidsankeret)")}</div>
                        <div class="analysis-card-val" style="color: #38bdf8;">${o.timeWord}</div>
                        <div class="analysis-card-desc">${e("tids_card_time_desc",{cat:o.timeCategory})}</div>
                    </div>
                    <div class="analysis-card">
                        <div class="analysis-card-title">${e("tids_card_point_title","💡 Grammatisk pointe")}</div>
                        <div class="analysis-card-desc">${o.pedagogicalTip}</div>
                    </div>
                </div>
            `,i.querySelector("#btn-listen").onclick=()=>{$(r)},i.querySelector("#btn-invert").onclick=()=>{V=!V,v(i)}}v(p),g.appendChild(t);const d=document.createElement("div");d.className="weekday-signal-card",d.innerHTML=`
            <div class="signal-card-header">
                <span class="signal-icon">⚡</span>
                <div>
                    <div class="signal-title">Didaktisk signallampe: Ugedage og tidspræpositioner</div>
                    <div class="signal-subtitle">Læg især mærke til endelsen <strong>-s</strong> – den afslører, om tiden er datid eller fremtid!</div>
                </div>
            </div>
            <div class="signal-columns-grid">
                <!-- Kolonne 1: Datid (-s) -->
                <div class="signal-col signal-col-past">
                    <div class="signal-badge-top badge-past">🔴 FORTID (DATID)</div>
                    <div class="signal-formula">
                        <span class="prep-pill">i</span> + ugedag + <span class="s-pill">-S</span>
                    </div>
                    <div class="signal-rule-desc">
                        Endelsen <strong>-s</strong> betyder, at dagen er <strong>afsluttet</strong> i fortiden. Verbet skal altid stå i <strong>datid</strong>!
                    </div>
                    <div class="signal-examples-box">
                        <div class="signal-example-row">
                            <span><strong>i mandag<span class="s-highlight">s</span></strong></span>
                            <span class="arrow-sign">➔</span>
                            <span class="verb-highlight">startede</span> (datid)
                        </div>
                        <div class="signal-example-row">
                            <span><strong>i lørdag<span class="s-highlight">s</span></strong></span>
                            <span class="arrow-sign">➔</span>
                            <span class="verb-highlight">spiste</span> (datid)
                        </div>
                        <div class="signal-example-row">
                            <span><strong>i fredag<span class="s-highlight">s</span></strong></span>
                            <span class="arrow-sign">➔</span>
                            <span class="verb-highlight">drak</span> (datid)
                        </div>
                    </div>
                </div>

                <!-- Kolonne 2: Fremtid (på uden -s) -->
                <div class="signal-col signal-col-future">
                    <div class="signal-badge-top badge-future">🔵 FREMTID (PLANLAGT)</div>
                    <div class="signal-formula">
                        <span class="prep-pill prep-paa">på</span> + ugedag (UDEN -S)
                    </div>
                    <div class="signal-rule-desc">
                        Præpositionen <strong>på</strong> (uden -s) peger fremad mod den <strong>kommende</strong> dag. Verbet står i <strong>nutid</strong>!
                    </div>
                    <div class="signal-examples-box">
                        <div class="signal-example-row">
                            <span><strong>på onsdag</strong></span>
                            <span class="arrow-sign">➔</span>
                            <span class="verb-highlight verb-future">mødes</span> (nutid)
                        </div>
                        <div class="signal-example-row">
                            <span><strong>på fredag</strong></span>
                            <span class="arrow-sign">➔</span>
                            <span class="verb-highlight verb-future">rejser</span> (nutid)
                        </div>
                        <div class="signal-example-row">
                            <span><strong>på mandag</strong></span>
                            <span class="arrow-sign">➔</span>
                            <span class="verb-highlight verb-future">ses</span> (nutid)
                        </div>
                    </div>
                </div>

                <!-- Kolonne 3: Præpositionen 'I' (weekend & uge) -->
                <div class="signal-col signal-col-prep">
                    <div class="signal-badge-top badge-prep">🟢 PRÆPOSITIONEN "I"</div>
                    <div class="signal-formula">
                        <span class="prep-pill">i</span> + weekenden / uge
                    </div>
                    <div class="signal-rule-desc">
                        På dansk bruger vi altid <strong>i</strong> for weekender og uger (aldrig "på weekenden" eller "på ugen"):
                    </div>
                    <div class="signal-examples-box">
                        <div class="signal-example-row">
                            <span><strong>i weekenden</strong></span>
                            <span class="arrow-sign">➔</span>
                            <span><em>slappede af</em> (datid)</span>
                        </div>
                        <div class="signal-example-row">
                            <span><strong>i næste uge</strong></span>
                            <span class="arrow-sign">➔</span>
                            <span class="verb-highlight verb-future">flytter</span> (nutid)
                        </div>
                        <div class="signal-example-row">
                            <span><strong>i sidste uge</strong></span>
                            <span class="arrow-sign">➔</span>
                            <span class="verb-highlight">købte</span> (datid)
                        </div>
                    </div>
                </div>
            </div>
        `,g.appendChild(d)}function ie(g){const t=document.createElement("div");t.className="future-lab-grid",t.innerHTML=`
            <!-- Model 1 -->
            <div class="future-model-card">
                <div>
                    <div class="model-card-tag tag-model-1">${e("tids_m1_tag")}</div>
                    <div class="future-model-title">${e("tids_m1_title")}</div>
                    <div class="future-model-desc">
                        ${e("tids_m1_desc")}
                    </div>
                    <div class="example-list">
                        <div class="example-item">
                            <span>✈️ <strong>Jeg rejser</strong> til Italien i morgen.</span>
                            <button class="listen-icon-btn" onclick="window.speechSynthesis.speak(new SpeechSynthesisUtterance('Jeg rejser til Italien i morgen.'))">🔊</button>
                        </div>
                        <div class="example-item">
                            <span>🍕 <strong>Vi spiser</strong> pizza i aften kl. 18.</span>
                            <button class="listen-icon-btn" onclick="window.speechSynthesis.speak(new SpeechSynthesisUtterance('Vi spiser pizza i aften klokken 18.'))">🔊</button>
                        </div>
                        <div class="example-item">
                            <span>🚆 Toget <strong>kører</strong> om fem minutter.</span>
                            <button class="listen-icon-btn" onclick="window.speechSynthesis.speak(new SpeechSynthesisUtterance('Toget kører om fem minutter.'))">🔊</button>
                        </div>
                    </div>
                </div>
                <div style="font-size: 0.85rem; color: #4ade80; font-weight: 600;">
                    ${e("tids_m1_sub")}
                </div>
            </div>

            <!-- Model 2 -->
            <div class="future-model-card">
                <div>
                    <div class="model-card-tag tag-model-2">${e("tids_m2_tag")}</div>
                    <div class="future-model-title">${e("tids_m2_title")}</div>
                    <div class="future-model-desc">
                        ${e("tids_m2_desc")}
                    </div>
                    <div class="example-list">
                        <div class="example-item">
                            <span>🦷 Jeg <strong>skal</strong> til tandlægen på mandag.</span>
                            <button class="listen-icon-btn" onclick="window.speechSynthesis.speak(new SpeechSynthesisUtterance('Jeg skal til tandlægen på mandag.'))">🔊</button>
                        </div>
                        <div class="example-item">
                            <span>💼 Han <strong>skal</strong> starte på nyt arbejde snart.</span>
                            <button class="listen-icon-btn" onclick="window.speechSynthesis.speak(new SpeechSynthesisUtterance('Han skal starte på nyt arbejde snart.'))">🔊</button>
                        </div>
                        <div class="example-item">
                            <span>✈️ Jeg <strong>skal</strong> rejse tidligt i morgen.</span>
                            <button class="listen-icon-btn" onclick="window.speechSynthesis.speak(new SpeechSynthesisUtterance('Jeg skal rejse tidligt i morgen.'))">🔊</button>
                        </div>
                    </div>
                </div>
                <div style="font-size: 0.85rem; color: #fcd34d; font-weight: 600;">
                    ${e("tids_m2_sub")}
                </div>
            </div>

            <!-- Model 3 -->
            <div class="future-model-card">
                <div>
                    <div class="model-card-tag tag-model-3">${e("tids_m3_tag")}</div>
                    <div class="future-model-title">${e("tids_m3_title")}</div>
                    <div class="future-model-desc">
                        ${e("tids_m3_desc")}
                    </div>
                    <div class="example-list">
                        <div class="example-item">
                            <span>☕ Jeg <strong>vil</strong> gerne have en kop kaffe.</span>
                            <button class="listen-icon-btn" onclick="window.speechSynthesis.speak(new SpeechSynthesisUtterance('Jeg vil gerne have en kop kaffe.'))">🔊</button>
                        </div>
                        <div class="example-item">
                            <span>🌧️ Det <strong>vil</strong> regne i eftermiddag.</span>
                            <button class="listen-icon-btn" onclick="window.speechSynthesis.speak(new SpeechSynthesisUtterance('Det vil regne i eftermiddag.'))">🔊</button>
                        </div>
                        <div class="example-item">
                            <span>🏠 Vi <strong>vil</strong> gerne købe et hus en dag.</span>
                            <button class="listen-icon-btn" onclick="window.speechSynthesis.speak(new SpeechSynthesisUtterance('Vi vil gerne købe et hus en dag.'))">🔊</button>
                        </div>
                    </div>
                </div>
                <div style="font-size: 0.85rem; color: #c084fc; font-weight: 600;">
                    ${e("tids_m3_sub")}
                </div>
            </div>
        `,g.appendChild(t);const f=document.createElement("div");f.className="mini-quiz-card",f.innerHTML=`
            <div class="mini-quiz-header">
                <h3>${e("tids_mq_header_title")}</h3>
                <p>${e("tids_mq_header_desc")}</p>
            </div>
            <div id="quiz-list-container"></div>
        `;const p=[{sentence:"Jeg ringer til dig i morgen tidlig.",correct:"fremtid",explanation:e("tids_mq_q1_exp")},{sentence:"Lige nu drikker jeg en kop kaffe på bænken.",correct:"ligenu",explanation:e("tids_mq_q2_exp")},{sentence:"Vi flytter i næste måned.",correct:"fremtid",explanation:e("tids_mq_q3_exp")},{sentence:"Toget afgår om to minutter.",correct:"fremtid",explanation:e("tids_mq_q4_exp")}],a=f.querySelector("#quiz-list-container");p.forEach((l,v)=>{const d=document.createElement("div");d.className="quiz-card-item",d.innerHTML=`
                <div class="quiz-sentence-row">
                    <span>${l.sentence}</span>
                    <button class="listen-icon-btn" title="Lyt">🔊</button>
                </div>
                <div class="quiz-options-row">
                    <button type="button" class="quiz-opt-btn" data-choice="ligenu">${e("tids_mq_choice_now")}</button>
                    <button type="button" class="quiz-opt-btn" data-choice="fremtid">${e("tids_mq_choice_future")}</button>
                </div>
                <div class="quiz-feedback-box" id="q-feedback-${v}"></div>
            `,d.querySelector(".listen-icon-btn").onclick=()=>$(l.sentence);const i=d.querySelectorAll(".quiz-opt-btn"),r=d.querySelector(`#q-feedback-${v}`);i.forEach(m=>{m.onclick=()=>{const h=m.getAttribute("data-choice");i.forEach(n=>n.classList.remove("correct","wrong")),h===l.correct?(m.classList.add("correct"),r.style.display="block",r.style.background="rgba(34, 197, 94, 0.12)",r.style.border="1px solid rgba(34, 197, 94, 0.4)",r.style.color="#4ade80",r.innerHTML=e("tids_mq_correct",{exp:l.explanation})):(m.classList.add("wrong"),r.style.display="block",r.style.background="rgba(239, 68, 68, 0.12)",r.style.border="1px solid rgba(239, 68, 68, 0.4)",r.style.color="#f87171",r.innerHTML=e("tids_mq_try_again",{exp:l.explanation}))}}),a.appendChild(d)}),g.appendChild(f)}function re(g){const t=document.createElement("div");t.className="vaerksted-card";function f(){return[{textBefore:"Jeg rejser til Italien ",textAfter:".",correct:"i morgen",options:["i morgen","i går","for to dage siden"],tip:e("tids_v_tip_1",'I moderne dansk bruger vi nutid ("rejser") sammen med "i morgen" om fremtidige rejser.'),verbContext:e("tids_v_ctx_1","nutid om fremtid"),hasHint:!0,hintText:e("tids_v_hint_1","Handlingen er en planlagt rejse i fremtiden.")},{textBefore:"Jeg drak en dejlig kop kaffe ",textAfter:".",correct:"i morges",options:["i morges","i morgen","nu"],tip:e("tids_v_tip_2",'Verbet "drak" er datid (i fortiden). Derfor passer "i morges".'),verbContext:e("tids_v_ctx_2","datid (afsluttet tid)"),hasHint:!0,hintText:e("tids_v_hint_2",'Læg mærke til datidsformen "drak".')},{textBefore:"",textAfter:" rejser vi til Italien.",correct:"I morgen",options:["I morgen","I går","Forleden"],tip:e("tids_v_tip_3",'Her har vi inversion: Tidsudtrykket "I morgen" står på 1. plads, og verbet "rejser" følger på 2. plads.'),verbContext:e("tids_v_ctx_3","tiden forrest (inversion)"),hasHint:!0,hintText:e("tids_v_hint_3","Handlingen sker i fremtiden, og tiden står forrest.")},{textBefore:"Toget mod Århus afgår ",textAfter:".",correct:"om fem minutter",options:["om fem minutter","i går aftes","sidste uge"],tip:e("tids_v_tip_4",'Køreplaner omtales altid i nutid: "Toget afgår om fem minutter".'),verbContext:e("tids_v_ctx_4","køreplan i nutid"),hasHint:!0,hintText:e("tids_v_hint_4","Køreplaner angives med nutidsform.")},{textBefore:"Vi ses til middag ",textAfter:"!",correct:"i aften",options:["i aften","i forgårs","for en uge siden"],tip:e("tids_v_tip_5",'"Vi ses i aften" er en klassisk hverdagsaftale i nær fremtid.'),verbContext:e("tids_v_ctx_5","aftale i nær fremtid"),hasHint:!0,hintText:e("tids_v_hint_5","Aftalen gælder senere i dag.")},{textBefore:"Vi spiste en dejlig frokost på caféen ",textAfter:".",correct:"i lørdags",options:["i lørdags","på lørdag","i morgen"],tip:e("tids_v_tip_6",'Verbet "spiste" er datid! Endelsen -s på "i lørdags" er det sikre signal om, at ugedagen er overstået (datid). "På lørdag" uden -s ville være fremtid.'),verbContext:e("tids_v_ctx_11","datid (-s signal)"),hasHint:!0,hintText:e("tids_v_hint_6",'Verbet er i datid ("spiste") – kig efter ugedagen med -s!')},{textBefore:"Peter startede på sit nye arbejde ",textAfter:".",correct:"i mandags",options:["i mandags","på mandag","i overmorgen"],tip:e("tids_v_tip_11",'Verbet "startede" er datid. Præpositionen "i" + ugedag med "-s" (i mandags) markerer en afsluttet ugedag i fortiden.'),verbContext:e("tids_v_ctx_11","datid (-s signal)"),hasHint:!0,hintText:e("tids_v_hint_7",'"Startede" er datid. Vælg ugedagen med endelsen -s!')},{textBefore:"Vi mødes til eksamenslæsning ",textAfter:".",correct:"på onsdag",options:["på onsdag","i onsdags","for to uger siden"],tip:e("tids_v_tip_12",'"Mødes" er nutid brugt om fremtiden. Præpositionen "på" foran ugedagen (uden -s!) peger fremad mod den kommende onsdag.'),verbContext:e("tids_v_ctx_12","fremtid (på uden -s)"),hasHint:!0,hintText:e("tids_v_hint_8",'"Mødes" er en fremtidig aftale. Vælg udtrykket med "på" uden -s.')},{textBefore:"Vi slappede helt af i sommerhuset ",textAfter:".",correct:"i weekenden",options:["i weekenden","på weekenden","ved weekenden"],tip:e("tids_v_tip_13",'På dansk bruger vi altid præpositionen "i": "i weekenden" (aldrig "på weekenden"). "Slappede af" er datid.'),verbContext:e("tids_v_ctx_13",'præpositionen "i"'),hasHint:!1},{textBefore:"De flytter ind i deres nye lejlighed ",textAfter:".",correct:"i næste uge",options:["i næste uge","på næste uge","i mandags"],tip:e("tids_v_tip_10",'På dansk hedder det altid "i næste uge" med præpositionen "i". Verbet "flytter" er nutid brugt om planlagt fremtid.'),verbContext:e("tids_v_ctx_10","planlagt fremtid"),hasHint:!1},{textBefore:"I mandags ",textAfter:" han en ny cykel i butikken.",correct:"købte",options:["købte","køber","vil købe"],tip:e("tids_v_tip_11",'Endelsen -s i "i mandags" er et signal om datid! Derfor skal verbet også stå i datid ("købte").'),verbContext:e("tids_v_ctx_14","datid (-s signal)"),hasHint:!0,hintText:"Husk signalet: -s på ugedagen betyder, at handlingen er i fortiden (datid)."},{textBefore:"På onsdag ",textAfter:" vi til eksamen på skolen.",correct:"skal",options:["skal","skulle","har skullet"],tip:e("tids_v_tip_12",'"På onsdag" (uden -s) peger fremad mod den næste onsdag. Derfor bruges nutid ("skal").'),verbContext:e("tids_v_ctx_15","på + ugedag = fremtid"),hasHint:!1},{textBefore:"Hun cykler ",textAfter:" på arbejde gennem byen.",correct:"altid",options:["altid","i går morges","i forgårs"],tip:e("tids_v_tip_6",'"Altid" er et frekvensadverbium, som beskriver en fast hverdagsrutine.'),verbContext:e("tids_v_ctx_6","gentagelse og vane"),hasHint:!1},{textBefore:"I lørdags ",textAfter:" vi til en stor fødselsdagsfest.",correct:"var",options:["var","er","bliver"],tip:e("tids_v_tip_14",'"I lørdags" har det afgørende -s signal, der låser sætningen til fortiden. Verbet skal derfor være datid ("var").'),verbContext:e("tids_v_ctx_14","datid (-s signal)"),hasHint:!1},{textBefore:"Vi holder afslutningsfest ",textAfter:" inden ferien.",correct:"på onsdag",options:["på onsdag","i onsdags","i går"],tip:e("tids_v_tip_15",'"Holder" er nutid om en planlagt fremtidig begivenhed: "på onsdag" (med "på" og uden -s).'),verbContext:e("tids_v_ctx_15","på + ugedag = fremtid"),hasHint:!1}]}const p=f();let a=0,l=0;function v(){t.innerHTML="";const i=p[a],r=Math.round((a+1)/p.length*100);t.innerHTML=`
                <div class="vaerksted-progress-bar">
                    <div class="vaerksted-progress-fill" style="width: ${r}%;"></div>
                </div>
                <div class="vaerksted-header">
                    <span>${e("tids_v_task_count",{current:a+1,total:p.length})}</span>
                    <span style="color: #38bdf8;">${e("tids_v_context_label",{context:i.verbContext})}</span>
                </div>

                <div class="vaerksted-sentence-box">
                    <span>${i.textBefore}</span>
                    <span class="blank-placeholder" id="blank-target">...</span>
                    <span>${i.textAfter}</span>
                </div>

                ${i.hasHint?`
                    <div style="color: #38bdf8; font-size: 0.9rem; margin-bottom: 1.25rem; text-align: center;">
                        ${e("tids_v_hint_label",{hint:i.hintText})}
                    </div>
                `:""}

                <div class="vaerksted-choices-grid" id="choices-grid"></div>

                <div class="vaerksted-feedback-banner" id="feedback-banner"></div>

                <div class="vaerksted-actions-row">
                    <button type="button" class="btn-action-listen" id="btn-audio-full" style="display: none;">
                        <span>🔊</span>
                        <span>${e("tids_v_btn_listen")}</span>
                    </button>
                    <button type="button" class="btn-next-question" id="btn-next">${a===p.length-1?e("tids_v_btn_see_result"):e("tids_v_btn_next")}</button>
                </div>
            `;const m=t.querySelector("#choices-grid"),h=t.querySelector("#blank-target"),n=t.querySelector("#feedback-banner"),w=t.querySelector("#btn-next"),k=t.querySelector("#btn-audio-full");i.options.forEach(x=>{const b=document.createElement("button");b.type="button",b.className="vaerksted-choice-btn",b.textContent=x,b.onclick=()=>{m.querySelectorAll(".vaerksted-choice-btn").forEach(u=>u.disabled=!0),h.textContent=x;const H=`${i.textBefore}${x}${i.textAfter}`;x.toLowerCase()===i.correct.toLowerCase()?(l++,b.classList.add("selected-correct"),n.className="vaerksted-feedback-banner correct",n.innerHTML=e("tids_v_feedback_correct",{tip:i.tip})):(b.classList.add("selected-wrong"),m.querySelectorAll(".vaerksted-choice-btn").forEach(u=>{u.textContent.toLowerCase()===i.correct.toLowerCase()&&u.classList.add("selected-correct")}),n.className="vaerksted-feedback-banner wrong",n.innerHTML=e("tids_v_feedback_wrong",{correct:i.correct,tip:i.tip})),k.style.display="inline-flex",k.onclick=()=>$(H),w.style.display="inline-block",a===p.length-1&&(w.textContent=e("tids_v_btn_see_result"))},m.appendChild(b)}),w.onclick=()=>{a<p.length-1?(a++,v()):d()}}function d(){t.innerHTML=`
                <div style="text-align: center; padding: 2rem 1rem;">
                    <h2 style="font-size: 1.8rem; color: white; margin-bottom: 0.5rem;">${e("tids_v_res_title")}</h2>
                    <p style="color: #94a3b8; font-size: 1.15rem; margin-bottom: 1.5rem;">
                        ${e("tids_v_res_score",{score:l,total:p.length})}
                    </p>
                    <p style="color: #cbd5e1; max-width: 600px; margin: 0 auto 2rem; line-height: 1.6;">
                        ${e("tids_v_res_desc")}
                    </p>
                    <div style="display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap;">
                        <button type="button" class="btn-action-listen" id="btn-restart" style="padding: 0.75rem 1.5rem; font-weight: 700; cursor: pointer;">
                            ${e("tids_v_btn_restart")}
                        </button>
                    </div>
                </div>
            `,t.querySelector("#btn-restart").onclick=()=>{a=0,l=0,v()}}v(),g.appendChild(t)}function ne(g){const t=document.createElement("div");t.className="timeline-section-card",t.innerHTML=`
            <div style="margin-bottom: 1.5rem;">
                <h3 style="font-size: 1.25rem; font-weight: 700; color: white; margin: 0 0 0.3rem;">
                    ${e("tids_axis_heading")}
                </h3>
                <p style="color: #94a3b8; font-size: 0.92rem; margin: 0;">
                    ${e("tids_axis_sub")}
                </p>
            </div>

            <div class="timeline-track">
                <!-- Fortid -->
                <div class="timeline-column">
                    <div class="timeline-col-header col-past">
                        <span>${e("tids_col_past")}</span>
                    </div>
                    <div class="tidsord-chip-list">
                        <div class="tidsord-chip" data-sentence="I morges drak jeg kaffe.">
                            <span><strong>i morges</strong></span>
                            <span>🔊</span>
                        </div>
                        <div class="tidsord-chip" data-sentence="I går var jeg træt.">
                            <span><strong>i går</strong></span>
                            <span>🔊</span>
                        </div>
                        <div class="tidsord-chip" data-sentence="I forgårs cyklede vi i parken.">
                            <span><strong>i forgårs</strong></span>
                            <span>🔊</span>
                        </div>
                        <div class="tidsord-chip" data-sentence="I lørdags var vi til fest.">
                            <span><strong>i lørdag<span class="s-highlight">s</span></strong> <span style="font-size:0.75rem; background:rgba(239,68,68,0.25); color:#fca5a5; padding:1px 5px; border-radius:4px; margin-left:4px;">(-s = datid)</span></span>
                            <span>🔊</span>
                        </div>
                        <div class="tidsord-chip" data-sentence="I mandags startede han på arbejde.">
                            <span><strong>i mandag<span class="s-highlight">s</span></strong> <span style="font-size:0.75rem; background:rgba(239,68,68,0.25); color:#fca5a5; padding:1px 5px; border-radius:4px; margin-left:4px;">(-s = datid)</span></span>
                            <span>🔊</span>
                        </div>
                        <div class="tidsord-chip" data-sentence="I weekenden slappede vi af i haven.">
                            <span><strong>i weekenden</strong></span>
                            <span>🔊</span>
                        </div>
                        <div class="tidsord-chip" data-sentence="Sidste uge købte vi en ny cykel.">
                            <span><strong>sidste uge</strong></span>
                            <span>🔊</span>
                        </div>
                    </div>
                </div>

                <!-- Nutid -->
                <div class="timeline-column">
                    <div class="timeline-col-header col-now">
                        <span>${e("tids_col_now","Nutid (lige nu)")}</span>
                    </div>
                    <div class="tidsord-chip-list">
                        <div class="tidsord-chip" data-sentence="Nu drikker vi kaffe.">
                            <span><strong>nu</strong></span>
                            <span>🔊</span>
                        </div>
                        <div class="tidsord-chip" data-sentence="Lige nu sidder jeg på caféen.">
                            <span><strong>lige nu</strong></span>
                            <span>🔊</span>
                        </div>
                        <div class="tidsord-chip" data-sentence="I dag skinner solen i København.">
                            <span><strong>i dag</strong></span>
                            <span>🔊</span>
                        </div>
                        <div class="tidsord-chip" data-sentence="I dette øjeblik kører bussen.">
                            <span><strong>i dette øjeblik</strong></span>
                            <span>🔊</span>
                        </div>
                    </div>
                </div>

                <!-- Fremtid -->
                <div class="timeline-column">
                    <div class="timeline-col-header col-future">
                        <span>${e("tids_col_future","Fremtid (planlagt handling)")}</span>
                    </div>
                    <div class="tidsord-chip-list">
                        <div class="tidsord-chip" data-sentence="Jeg rejser til Italien i morgen.">
                            <span><strong>i morgen</strong> ${e("tids_chip_present_suffix","(nutid)")}</span>
                            <span>🔊</span>
                        </div>
                        <div class="tidsord-chip" data-sentence="Vi ses til middag i aften.">
                            <span><strong>i aften</strong> ${e("tids_chip_present_suffix","(nutid)")}</span>
                            <span>🔊</span>
                        </div>
                        <div class="tidsord-chip" data-sentence="Toget kører om lidt.">
                            <span><strong>om lidt</strong> ${e("tids_chip_present_suffix","(nutid)")}</span>
                            <span>🔊</span>
                        </div>
                        <div class="tidsord-chip" data-sentence="På onsdag mødes vi til undervisning.">
                            <span><strong>på onsdag</strong> <span style="font-size:0.75rem; background:rgba(56,189,248,0.25); color:#7dd3fc; padding:1px 5px; border-radius:4px; margin-left:4px;">(uden -s)</span></span>
                            <span>🔊</span>
                        </div>
                        <div class="tidsord-chip" data-sentence="På fredag holder vi fest.">
                            <span><strong>på fredag</strong> ${e("tids_chip_present_suffix","(nutid)")}</span>
                            <span>🔊</span>
                        </div>
                        <div class="tidsord-chip" data-sentence="Vi starter i næste uge.">
                            <span><strong>i næste uge</strong> ${e("tids_chip_present_suffix","(nutid)")}</span>
                            <span>🔊</span>
                        </div>
                    </div>
                </div>
            </div>
        `,t.querySelectorAll(".tidsord-chip").forEach(c=>{c.onclick=()=>{const C=c.getAttribute("data-sentence");$(C)}}),g.appendChild(t);const f=document.createElement("div");f.className="tids-exercise-card";const p=[{word:"i morges",target:"past",label:e("tids_col_past","Fortid (datid)")},{word:"i går",target:"past",label:e("tids_col_past","Fortid (datid)")},{word:"i forgårs",target:"past",label:e("tids_col_past","Fortid (datid)")},{word:"i lørdags",target:"past",label:e("tids_col_past","Fortid (datid)")},{word:"i mandags",target:"past",label:e("tids_col_past","Fortid (datid)")},{word:"i weekenden",target:"past",label:e("tids_col_past","Fortid (datid)")},{word:"sidste uge",target:"past",label:e("tids_col_past","Fortid (datid)")},{word:"nu",target:"now",label:e("tids_col_now","Nutid (lige nu)")},{word:"lige nu",target:"now",label:e("tids_col_now","Nutid (lige nu)")},{word:"i dag",target:"now",label:e("tids_col_now","Nutid (lige nu)")},{word:"i dette øjeblik",target:"now",label:e("tids_col_now","Nutid (lige nu)")},{word:"i morgen",target:"future",label:e("tids_col_future","Fremtid (planlagt)")},{word:"i aften",target:"future",label:e("tids_col_future","Fremtid (planlagt)")},{word:"om lidt",target:"future",label:e("tids_col_future","Fremtid (planlagt)")},{word:"på onsdag",target:"future",label:e("tids_col_future","Fremtid (planlagt)")},{word:"på fredag",target:"future",label:e("tids_col_future","Fremtid (planlagt)")},{word:"i næste uge",target:"future",label:e("tids_col_future","Fremtid (planlagt)")}];let a=[...p].sort(()=>Math.random()-.5),l=[],v=[],d=[];function i(){f.innerHTML="";const c=document.createElement("div");if(c.className="tids-exercise-header",c.innerHTML=`
                <span class="tids-exercise-tag">${e("tids_ex1_tag")}</span>
                <h3 class="tids-exercise-title">${e("tids_ex1_title")}</h3>
                <p class="tids-exercise-desc">${e("tids_ex1_desc")}</p>
            `,f.appendChild(c),a.length>0){let q=function(j){j===s.target?(_.style.display="block",_.style.color="#4ade80",_.textContent=e("tids_ex1_correct",{word:s.word,label:s.label.toLowerCase()}),j==="past"?l.push(s.word):j==="now"?v.push(s.word):d.push(s.word),a.shift(),setTimeout(()=>i(),500)):(_.style.display="block",_.style.color="#f87171",_.textContent=e("tids_ex1_wrong",{word:s.word,label:s.label.toLowerCase()}))};const s=a[0],z=document.createElement("div");z.className="tids-sorter-active",z.innerHTML=`
                    <div style="font-size: 0.85rem; color: #94a3b8; font-weight: 600; margin-bottom: 0.4rem;">
                        ${e("tids_ex1_q",{count:a.length})}
                    </div>
                    <div class="tids-sorter-word">"${s.word}"</div>
                    <div class="tids-sorter-buttons">
                        <button type="button" class="tids-pick-btn btn-pick-past" id="btn-pick-past">
                            <span>📍</span>
                            <span>${e("tids_ex1_btn_past")}</span>
                        </button>
                        <button type="button" class="tids-pick-btn btn-pick-now" id="btn-pick-now">
                            <span>🟢</span>
                            <span>${e("tids_ex1_btn_now")}</span>
                        </button>
                        <button type="button" class="tids-pick-btn btn-pick-future" id="btn-pick-future">
                            <span>🔵</span>
                            <span>${e("tids_ex1_btn_future")}</span>
                        </button>
                    </div>
                    <div id="sorter-feedback" style="display: none; margin-top: 0.8rem; font-size: 0.92rem; font-weight: 700;"></div>
                `;const _=z.querySelector("#sorter-feedback");z.querySelector("#btn-pick-past").onclick=()=>q("past"),z.querySelector("#btn-pick-now").onclick=()=>q("now"),z.querySelector("#btn-pick-future").onclick=()=>q("future"),f.appendChild(z)}else{const s=document.createElement("div");s.className="tids-sorter-active",s.innerHTML=`
                    <div style="color: #4ade80; font-size: 1.3rem; font-weight: 800; margin-bottom: 0.5rem;">
                        ${e("tids_ex1_done_title")}
                    </div>
                    <p style="color: #94a3b8; font-size: 0.95rem; margin-bottom: 1.2rem;">
                        ${e("tids_ex1_done_desc")}
                    </p>
                    <button type="button" class="task-next-btn" id="btn-restart-sorter">${e("tids_ex1_btn_restart")}</button>
                `,s.querySelector("#btn-restart-sorter").onclick=()=>{a=[...p].sort(()=>Math.random()-.5),l=[],v=[],d=[],i()},f.appendChild(s)}const C=document.createElement("div");C.className="tids-sorter-buckets",C.innerHTML=`
                <div class="tids-bucket bucket-past">
                    <div class="tids-bucket-header">
                        <span>📍</span>
                        <span>${e("tids_bucket_past",{count:l.length})}</span>
                    </div>
                    <div class="tids-bucket-flow">
                        ${l.map(s=>`<span class="placed-chip placed-past">${s}</span>`).join("")}
                    </div>
                </div>

                <div class="tids-bucket bucket-now">
                    <div class="tids-bucket-header">
                        <span>🟢</span>
                        <span>${e("tids_bucket_now",{count:v.length})}</span>
                    </div>
                    <div class="tids-bucket-flow">
                        ${v.map(s=>`<span class="placed-chip placed-now">${s}</span>`).join("")}
                    </div>
                </div>

                <div class="tids-bucket bucket-future">
                    <div class="tids-bucket-header">
                        <span>🔵</span>
                        <span>${e("tids_bucket_future",{count:d.length})}</span>
                    </div>
                    <div class="tids-bucket-flow">
                        ${d.map(s=>`<span class="placed-chip placed-future">${s}</span>`).join("")}
                    </div>
                </div>
            `,f.appendChild(C)}i(),g.appendChild(f);const r=document.createElement("div");r.className="tids-exercise-card";function m(){return[{sentenceBefore:"Hvad laver du ",sentenceAfter:"? – Jeg vasker op.",options:["lige nu","i forgårs","i morges"],correct:"lige nu",tenseCategory:"nutid",tenseCategoryLabel:e("tids_ex2_tense_nutid","nutid"),explanation:e("tids_ex2_exp_1",'Verbet "laver" står i nutid og beskriver den igangværende handling: "lige nu".'),fullSentence:"Hvad laver du lige nu? – Jeg vasker op."},{sentenceBefore:"Vi spiste en dejlig middag hos mormor ",sentenceAfter:".",options:["i lørdags","om lidt","nu"],correct:"i lørdags",tenseCategory:"fortid",tenseCategoryLabel:e("tids_ex2_tense_fortid","datid"),explanation:e("tids_ex2_exp_2",'"Spiste" er datid. Endelsen -s på "i lørdags" er signalet om afsluttet fortid.'),fullSentence:"Vi spiste en dejlig middag hos mormor i lørdags."},{sentenceBefore:"Flyet afgår ",sentenceAfter:", så vi skal skynde os.",options:["om lidt","i går","i forgårs"],correct:"om lidt",tenseCategory:"fremtid",tenseCategoryLabel:e("tids_ex2_tense_fremtid","fremtid"),explanation:e("tids_ex2_exp_3",'"Afgår" er nutid brugt om en nær handling i fremtiden: "om lidt".'),fullSentence:"Flyet afgår om lidt, så vi skal skynde os."},{sentenceBefore:"Peter startede på sit nye arbejde ",sentenceAfter:" med stor glæde.",options:["i mandags","på mandag","i morgen"],correct:"i mandags",tenseCategory:"fortid",tenseCategoryLabel:e("tids_ex2_tense_fortid","datid"),explanation:'Verbet "startede" er datid. Endelsen -s i "i mandags" er det afgørende signal om, at mandagen er overstået.',fullSentence:"Peter startede på sit nye arbejde i mandags med stor glæde."},{sentenceBefore:"Børnene cyklede i skole ",sentenceAfter:" klokken 8.00.",options:["i morges","i aften","i næste uge"],correct:"i morges",tenseCategory:"fortid",tenseCategoryLabel:e("tids_ex2_tense_fortid","datid"),explanation:e("tids_ex2_exp_4",'"Cyklede" er datid og refererer til et overstået tidspunkt tidligere på dagen: "i morges".'),fullSentence:"Børnene cyklede i skole i morges klokken 8.00."},{sentenceBefore:"Vi skal til tandlægen ",sentenceAfter:" klokken 14.30.",options:["på onsdag","i onsdags","i går"],correct:"på onsdag",tenseCategory:"fremtid",tenseCategoryLabel:e("tids_ex2_tense_fremtid","fremtid"),explanation:'"Skal" er nutid om en planlagt fremtidig aftale. "På onsdag" (med "på" og uden -s) peger fremad mod den kommende onsdag.',fullSentence:"Vi skal til tandlægen på onsdag klokken 14.30."},{sentenceBefore:"Solen skinner dejligt ",sentenceAfter:" over hele byen.",options:["i dag","sidste uge","i forgårs"],correct:"i dag",tenseCategory:"nutid",tenseCategoryLabel:e("tids_ex2_tense_nutid","nutid"),explanation:e("tids_ex2_exp_5",'"Skinner" er nutid og beskriver vejret på selve dagen: "i dag".'),fullSentence:"Solen skinner dejligt i dag over hele byen."},{sentenceBefore:"Familien slappede helt af i sommerhuset ",sentenceAfter:".",options:["i weekenden","på weekenden","ved weekenden"],correct:"i weekenden",tenseCategory:"fortid",tenseCategoryLabel:e("tids_ex2_tense_fortid","datid"),explanation:'På dansk bruger vi altid præpositionen "i": "i weekenden" (aldrig "på weekenden"). "Slappede af" er datid.',fullSentence:"Familien slappede helt af i sommerhuset i weekenden."},{sentenceBefore:"Vi holder stor havefest ",sentenceAfter:", hvis det bliver godt vejr.",options:["på fredag","i forgårs","i går"],correct:"på fredag",tenseCategory:"fremtid",tenseCategoryLabel:e("tids_ex2_tense_fremtid","fremtid"),explanation:e("tids_ex2_exp_6",'"Holder" er nutid brugt om en planlagt handling i fremtiden: "på fredag".'),fullSentence:"Vi holder stor havefest på fredag, hvis det bliver godt vejr."},{sentenceBefore:"De flytter ind i deres nye lejlighed ",sentenceAfter:".",options:["i næste uge","i går","i morges"],correct:"i næste uge",tenseCategory:"fremtid",tenseCategoryLabel:e("tids_ex2_tense_fremtid","fremtid"),explanation:'"Flytter" er nutid om en planlagt handling i fremtiden. Præpositionen er "i": "i næste uge".',fullSentence:"De flytter ind i deres nye lejlighed i næste uge."}]}const h=m();let n=0,w=0;function k(){r.innerHTML="";const c=h[n],C=Math.round((n+1)/h.length*100);r.innerHTML=`
                <div class="tids-exercise-header">
                    <span class="tids-exercise-tag">${e("tids_ex2_tag")}</span>
                    <h3 class="tids-exercise-title">${e("tids_ex2_title")}</h3>
                    <p class="tids-exercise-desc">${e("tids_ex2_desc")}</p>
                </div>

                <div class="vaerksted-progress-bar">
                    <div class="vaerksted-progress-fill" style="width: ${C}%;"></div>
                </div>
                <div class="vaerksted-header">
                    <span>${e("tids_ex2_task_count",{current:n+1,total:h.length})}</span>
                    <span style="color: #38bdf8; text-transform: capitalize;">${e("tids_ex2_tense_label",{tense:c.tenseCategoryLabel})}</span>
                </div>

                <div class="vaerksted-sentence-box">
                    <span>${c.sentenceBefore}</span>
                    <span class="blank-placeholder" id="sentence-blank">...</span>
                    <span>${c.sentenceAfter}</span>
                </div>

                <div class="vaerksted-choices-grid" id="sentence-choices"></div>

                <div class="vaerksted-feedback-banner" id="sentence-feedback"></div>

                <div class="vaerksted-actions-row">
                    <button type="button" class="btn-action-listen" id="btn-listen-sentence" style="display: none;">
                        <span>🔊</span>
                        <span>${e("tids_v_btn_listen")}</span>
                    </button>
                    <button type="button" class="btn-next-question" id="btn-sentence-next">${n===h.length-1?e("tids_v_btn_see_result"):e("tids_v_btn_next")}</button>
                </div>
            `;const s=r.querySelector("#sentence-choices"),z=r.querySelector("#sentence-blank"),_=r.querySelector("#sentence-feedback"),q=r.querySelector("#btn-sentence-next"),j=r.querySelector("#btn-listen-sentence");c.options.forEach(I=>{const y=document.createElement("button");y.type="button",y.className="vaerksted-choice-btn",y.textContent=I,y.onclick=()=>{s.querySelectorAll(".vaerksted-choice-btn").forEach(E=>E.disabled=!0),z.textContent=I,I===c.correct?(w++,y.classList.add("selected-correct"),_.className="vaerksted-feedback-banner correct",_.innerHTML=`<strong>${e("tids_correct")}</strong> ${c.explanation}`):(y.classList.add("selected-wrong"),s.querySelectorAll(".vaerksted-choice-btn").forEach(E=>{E.textContent===c.correct&&E.classList.add("selected-correct")}),_.className="vaerksted-feedback-banner wrong",_.innerHTML=`${e("tids_v_feedback_wrong",{correct:c.correct,tip:c.explanation})}`),j.style.display="inline-flex",j.onclick=()=>$(c.fullSentence),q.style.display="inline-block",n===h.length-1&&(q.textContent=e("tids_v_btn_see_result"))},s.appendChild(y)}),q.onclick=()=>{n<h.length-1?(n++,k()):x()}}function x(){r.innerHTML=`
                <div style="text-align: center; padding: 2rem 1rem;">
                    <span class="tids-exercise-tag">${e("tids_ex2_res_tag")}</span>
                    <h2 style="font-size: 1.8rem; color: white; margin: 0.8rem 0 0.5rem;">${e("tids_ex2_res_title")}</h2>
                    <p style="color: #94a3b8; font-size: 1.15rem; margin-bottom: 1.5rem;">
                        ${e("tids_ex2_res_score",{score:w,total:h.length})}
                    </p>
                    <p style="color: #cbd5e1; max-width: 580px; margin: 0 auto 2rem; line-height: 1.6;">
                        ${e("tids_ex2_res_desc")}
                    </p>
                    <button type="button" class="task-next-btn" id="btn-restart-sentence">${e("tids_ex2_btn_restart")}</button>
                </div>
            `,r.querySelector("#btn-restart-sentence").onclick=()=>{n=0,w=0,k()}}k(),g.appendChild(r);const b=document.createElement("div");b.className="timeline-section-card",b.style.marginTop="2rem",b.innerHTML=`
            <div class="frekvens-barometer">
                <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem;">
                    <div style="font-weight: 700; font-size: 1.05rem; color: white;">
                        ${e("tids_fq_heading")}
                    </div>
                    <span style="font-size: 0.8rem; color: #f59e0b; font-weight: 600;">${e("tids_fq_sub")}</span>
                </div>
                <div class="frekvens-scale">
                    <div class="frekvens-step" id="step-0">
                        <div class="frekvens-pct">0 %</div>
                        <div class="frekvens-word">aldrig</div>
                    </div>
                    <div class="frekvens-step" id="step-20">
                        <div class="frekvens-pct">20 %</div>
                        <div class="frekvens-word">sjældent</div>
                    </div>
                    <div class="frekvens-step" id="step-50">
                        <div class="frekvens-pct">50 %</div>
                        <div class="frekvens-word">sommetider</div>
                    </div>
                    <div class="frekvens-step" id="step-75">
                        <div class="frekvens-pct">75 %</div>
                        <div class="frekvens-word">tit / ofte</div>
                    </div>
                    <div class="frekvens-step" id="step-100">
                        <div class="frekvens-pct">100 %</div>
                        <div class="frekvens-word">altid</div>
                    </div>
                </div>
            </div>

            <!-- Quiz container -->
            <div id="frekvens-quiz-container"></div>
        `,b.querySelector("#step-0").onclick=()=>$("De kører aldrig i bil."),b.querySelector("#step-20").onclick=()=>$("Han kommer sjældent for sent."),b.querySelector("#step-50").onclick=()=>$("Sommetider går vi en tur ved vandet."),b.querySelector("#step-75").onclick=()=>$("Bussen kommer tit forbi."),b.querySelector("#step-100").onclick=()=>$("Bageren smiler altid til kunderne.");function H(){return[{question:e("tids_fq_q1"),options:["altid","sommetider","aldrig","sjældent"],correct:"altid",explanation:e("tids_fq_q1_exp"),exampleSentence:"Bageren smiler altid til kunderne."},{question:e("tids_fq_q2"),options:["20 %","50 %","75 %","0 %"],correct:"20 %",explanation:e("tids_fq_q2_exp"),exampleSentence:"Han kommer sjældent for sent."},{question:e("tids_fq_q3"),options:["aldrig","sjældent","sommetider","tit / ofte"],correct:"aldrig",explanation:e("tids_fq_q3_exp"),exampleSentence:"De kører aldrig i bil."},{question:e("tids_fq_q4"),options:["50 %","20 %","75 %","100 %"],correct:"50 %",explanation:e("tids_fq_q4_exp"),exampleSentence:"Sommetider går vi en tur ved vandet."},{question:e("tids_fq_q5"),options:["tit / ofte","sjældent","sommetider","aldrig"],correct:"tit / ofte",explanation:e("tids_fq_q5_exp"),exampleSentence:"Bussen kommer tit forbi."}]}const u=H();let S=0,U=0;const D=b.querySelector("#frekvens-quiz-container");function K(){D.innerHTML="";const c=u[S],C=Math.round((S+1)/u.length*100),s=document.createElement("div");s.className="frekvens-quiz-box",s.innerHTML=`
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.8rem;">
                    <span class="tids-exercise-tag" style="background: rgba(245, 158, 11, 0.15); color: #f59e0b;">
                        ${e("tids_fq_tag")}
                    </span>
                    <span style="font-size: 0.85rem; color: #94a3b8; font-weight: 600;">
                        ${e("tids_fq_q_count",{current:S+1,total:u.length})}
                    </span>
                </div>

                <div class="vaerksted-progress-bar" style="margin-bottom: 1rem;">
                    <div class="vaerksted-progress-fill" style="width: ${C}%; background: #f59e0b;"></div>
                </div>

                <div class="frekvens-q-text">${c.question}</div>

                <div class="frekvens-options-grid" id="fq-options"></div>

                <div class="vaerksted-feedback-banner" id="fq-feedback"></div>

                <div class="vaerksted-actions-row">
                    <button type="button" class="btn-action-listen" id="btn-fq-listen" style="display: none;">
                        <span>🔊</span>
                        <span>${e("tids_fq_btn_listen")}</span>
                    </button>
                    <button type="button" class="btn-next-question" id="btn-fq-next" style="background: #f59e0b; color: #0f172a;">
                        ${S===u.length-1?e("tids_fq_btn_see_res"):e("tids_fq_btn_next")}
                    </button>
                </div>
            `;const z=s.querySelector("#fq-options"),_=s.querySelector("#fq-feedback"),q=s.querySelector("#btn-fq-next"),j=s.querySelector("#btn-fq-listen");c.options.forEach(I=>{const y=document.createElement("button");y.type="button",y.className="frekvens-opt-btn",y.textContent=I,y.onclick=()=>{z.querySelectorAll(".frekvens-opt-btn").forEach(E=>E.disabled=!0),I===c.correct?(U++,y.classList.add("correct"),_.className="vaerksted-feedback-banner correct",_.innerHTML=`<strong>${e("tids_correct")}</strong> ${c.explanation}`):(y.classList.add("wrong"),z.querySelectorAll(".frekvens-opt-btn").forEach(E=>{E.textContent===c.correct&&E.classList.add("correct")}),_.className="vaerksted-feedback-banner wrong",_.innerHTML=e("tids_v_feedback_wrong",{correct:c.correct,tip:c.explanation})),j.style.display="inline-flex",j.onclick=()=>$(c.exampleSentence),q.style.display="inline-block",S===u.length-1&&(q.textContent=e("tids_fq_btn_see_res"))},z.appendChild(y)}),q.onclick=()=>{S<u.length-1?(S++,K()):ae()},D.appendChild(s)}function ae(){D.innerHTML=`
                <div class="frekvens-quiz-box" style="text-align: center; padding: 2rem 1rem;">
                    <span class="tids-exercise-tag" style="background: rgba(245, 158, 11, 0.15); color: #f59e0b;">
                        ${e("tids_fq_res_tag")}
                    </span>
                    <h3 style="font-size: 1.6rem; color: white; margin: 0.8rem 0 0.4rem;">${e("tids_fq_res_title")}</h3>
                    <p style="color: #94a3b8; font-size: 1.15rem; margin-bottom: 1.4rem;">
                        ${e("tids_fq_res_score",{score:U,total:u.length})}
                    </p>
                    <p style="color: #cbd5e1; max-width: 520px; margin: 0 auto 1.8rem; line-height: 1.6;">
                        ${e("tids_fq_res_desc")}
                    </p>
                    <button type="button" class="task-next-btn" id="btn-restart-fq" style="background: #f59e0b; color: #0f172a;">
                        ${e("tids_fq_btn_restart")}
                    </button>
                </div>
            `,D.querySelector("#btn-restart-fq").onclick=()=>{S=0,U=0,K()}}K(),g.appendChild(b)}function se(g){const t=(Q.lang||Y())==="en",f=document.createElement("div");f.className="ip-guide-card",f.innerHTML=`
            <div style="margin-bottom: 1rem;">
                <h2 style="margin: 0 0 0.3rem; font-size: 1.2rem; color: #ffffff;">
                    ${t?"i or på? Past & Future Time Expressions":"i eller på? Datid og fremtid med ugedage"}
                </h2>
                <p style="margin: 0; font-size: 0.88rem; color: #94a3b8; line-height: 1.5;">
                    ${t?'Use the illustration to see the difference between past ("i + weekday + -s", "i morges", "i sidste uge") and future ("på + weekday", "i morgen", "i næste uge").':"Brug illustrationen til at huske forskellen på datid (<strong>i + ugedag + -s</strong>) og fremtid (<strong>på + ugedag</strong>) samt faste udtryk med <strong>i</strong>."}
                </p>
            </div>
            <img class="ip-guide-img" src="${de}tider_guide.png" alt="Illustration af tidsudtryk: i og på i datid og fremtid (i tirsdags, på tirsdag, i morges, i morgen)" />
            <div class="ip-rules-grid">
                <div class="ip-rule-box datid">
                    <div class="ip-rule-title">${t?"Past (Datid - happened)":"Datid (sket)"}</div>
                    <ul class="ip-rule-list">
                        <li><strong>i + ugedag + -s</strong>: i tirsdags, i mandags, i lørdags</li>
                        <li><strong>i morges</strong> · <strong>i sidste uge</strong></li>
                        <li>${t?"Verb in past tense (datid):":"Verbum i datid:"} <em>Jeg <strong>gik</strong> til lægen i tirsdags.</em></li>
                    </ul>
                </div>
                <div class="ip-rule-box fremtid">
                    <div class="ip-rule-title">${t?"Future (Fremtid - coming)":"Fremtid (kommer)"}</div>
                    <ul class="ip-rule-list">
                        <li><strong>på + ugedag</strong> (uden -s): på tirsdag, på lørdag</li>
                        <li><strong>i morgen</strong> · <strong>i næste uge</strong></li>
                        <li>${t?"Verb in present tense (nutid):":"Verbum i nutid:"} <em>Vi <strong>mødes</strong> på tirsdag.</em></li>
                    </ul>
                </div>
            </div>
        `,g.appendChild(f);const p=[{before:"Jeg gik til lægen",after:".",answer:"i tirsdags",options:["i tirsdags","på tirsdag","på tirsdags"],full:"Jeg gik til lægen i tirsdags.",expl:t?'"gik" is past tense → use <strong>i + weekday + -s</strong>: <em>i tirsdags</em>.':"Verbet <strong>gik</strong> står i datid → brug <strong>i + ugedag + -s</strong>: <em>i tirsdags</em>."},{before:"Vi går i biografen",after:".",answer:"på lørdag",options:["på lørdag","i lørdags","i sidste uge"],full:"Vi går i biografen på lørdag.",expl:t?'"går" is present tense pointing to the future → use <strong>på + weekday</strong> (no -s): <em>på lørdag</em>.':"Verbet <strong>går</strong> er nutid om fremtid → brug <strong>på + ugedag</strong> uden -s: <em>på lørdag</em>."},{before:"Jeg drak kaffe",after:"klokken syv.",answer:"i morges",options:["i morges","i morgen","på morgen"],full:"Jeg drak kaffe i morges klokken syv.",expl:t?'"drak" is past tense (earlier today) → <strong>i morges</strong>.':"Verbet <strong>drak</strong> er datid (tidligere i dag) → <strong>i morges</strong>."},{before:"Hun starter på nyt arbejde",after:".",answer:"i næste uge",options:["i næste uge","i sidste uge","på næste uge"],full:"Hun starter på nyt arbejde i næste uge.",expl:t?'"starter" points to next week → <strong>i næste uge</strong> (always "i", not "på").':"Verbet <strong>starter</strong> peger fremad → <strong>i næste uge</strong> (altid med <em>i</em>)."},{before:"Vi spillede fodbold",after:"efter arbejde.",answer:"i mandags",options:["i mandags","på mandag","i morgen"],full:"Vi spillede fodbold i mandags efter arbejde.",expl:t?'"spillede" is past tense → <strong>i + mandag + -s</strong> = <em>i mandags</em>.':"Verbet <strong>spillede</strong> står i datid → <strong>i + mandag + -s</strong> = <em>i mandags</em>."},{before:"Jeg ringer til dig",after:"klokken ti.",answer:"i morgen",options:["i morgen","i morges","i sidste uge"],full:"Jeg ringer til dig i morgen klokken ti.",expl:t?'"ringer" points to tomorrow → <strong>i morgen</strong>.':"Verbet <strong>ringer</strong> peger frem til næste dag → <strong>i morgen</strong>."}],a=document.createElement("div");a.className="ip-quiz-card",g.appendChild(a);let l=0,v=0,d=!1,i=null;const r={};function m(n,w){if(!r[n]){const k=[...w];for(let x=k.length-1;x>0;x--){const b=Math.floor(Math.random()*(x+1));[k[x],k[b]]=[k[b],k[x]]}r[n]=k}return r[n]}function h(){if(l>=p.length){a.innerHTML=`
                    <div style="text-align: center; padding: 1.2rem 0.5rem;">
                        <h3 style="margin: 0 0 0.4rem; font-size: 1.35rem; color: #ffffff;">
                            ${t?"Exercise completed!":"Øvelsen er gennemført!"}
                        </h3>
                        <p style="color: #94a3b8; font-size: 1rem; margin: 0 0 1.2rem;">
                            ${t?`You got <strong style="color:#4ade80;">${v} of ${p.length}</strong> right.`:`Du fik <strong style="color:#4ade80;">${v} af ${p.length}</strong> rigtige.`}
                        </p>
                        <button type="button" class="task-next-btn" id="ip-restart-btn">
                            ${t?"Try again":"Prøv igen"}
                        </button>
                    </div>
                `,a.querySelector("#ip-restart-btn").onclick=()=>{l=0,v=0,d=!1,i=null,Object.keys(r).forEach(u=>delete r[u]),h()};return}const n=p[l],w=m(l,n.options),k=Math.round((l+(d?1:0))/p.length*100),x=i===n.answer;a.innerHTML=`
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem; margin-bottom:0.5rem;">
                    <strong style="font-size:0.95rem; color:#f8fafc;">${t?"Mini-exercise: Choose i or på":"Lille øvelse: Vælg det rigtige tidsudtryk"}</strong>
                    <span style="font-size:0.82rem; color:#94a3b8; font-weight:700;">${l+1} / ${p.length} · Score: ${v}</span>
                </div>
                <div class="vaerksted-progress-bar" style="margin-bottom:0.8rem;">
                    <div class="vaerksted-progress-fill" style="width:${k}%;"></div>
                </div>
                <div class="ip-quiz-sentence">
                    ${n.before}
                    <span class="ip-blank ${d?x?"filled-ok":"filled-err":""}">${d?n.answer:"______"}</span>
                    ${n.after}
                </div>
                <div class="ip-opts-grid">
                    ${w.map(u=>{let S="ip-opt-btn";return d&&(u===n.answer?S+=" ok":u===i&&(S+=" err")),`<button type="button" class="${S}" data-ip-opt="${u}" ${d?"disabled":""}>${u}</button>`}).join("")}
                </div>
                ${d?`
                    <div style="background:#0f172a; border-left:3px solid ${x?"#22c55e":"#f59e0b"}; border-radius:10px; padding:0.75rem 0.95rem; font-size:0.88rem; color:#e2e8f0; margin-bottom:0.9rem; line-height:1.5;">
                        <strong>${x?t?"Correct!":"Rigtigt!":t?"Look at the rule:":"Se reglen:"}</strong> ${n.expl}
                    </div>
                    <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
                        <button type="button" class="btn-action-listen" id="ip-listen-btn" style="padding:0.55rem 1rem; font-size:0.85rem;">
                            🔊 ${t?"Listen":"Lyt til sætningen"}
                        </button>
                        <button type="button" class="task-next-btn" id="ip-next-btn" style="margin-top:0;">
                            ${l<p.length-1?t?"Next →":"Næste →":t?"See result →":"Se resultat →"}
                        </button>
                    </div>
                `:""}
            `,a.querySelectorAll("[data-ip-opt]").forEach(u=>{u.onclick=()=>{d||(i=u.dataset.ipOpt,d=!0,i===n.answer&&v++,h())}});const b=a.querySelector("#ip-listen-btn");b&&(b.onclick=()=>$(n.full));const H=a.querySelector("#ip-next-btn");H&&(H.onclick=()=>{l++,d=!1,i=null,h()})}h()}G(),R.appendChild(L)}export{ce as renderTraenTidsudtrykView};
