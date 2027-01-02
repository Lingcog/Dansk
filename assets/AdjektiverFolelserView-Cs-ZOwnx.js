import{h as n,g as te,d as we}from"./translations-bundle-D79NwlJG.js";import{a as Le,c as Ce,f as b,d as $}from"./index-D0wa0l8n.js";import{s as re}from"./shuffle-X2-kEKJo.js";import{r as c}from"./designSystemIcons-BbycS5p3.js";function Te(fe,P,I={}){fe.innerHTML="",Le(Ce());const j=document.createElement("div");j.className="view-container adjektiver-fysik-view adjektiver-folelser-view";const ne=document.createElement("div");ne.className="top-bar";const R=document.createElement("button");R.className="back-btn",R.innerHTML=`← ${n("adj_back")}`,R.onclick=()=>P("top100_adjektiver"),ne.appendChild(R),j.appendChild(ne);function oe(e){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const t=new SpeechSynthesisUtterance(e);t.lang="da-DK",t.rate=.9,window.speechSynthesis.speak(t)}const ve=document.createElement("style");ve.textContent=`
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

        .adjektiver-folelser-view {
            max-width: 1240px;
            margin: 0 auto;
            padding: 1rem 1.5rem 4rem;
            color: var(--adj-text, #FFFFFF);
            font-family: var(--vp-font-family, 'Outfit', sans-serif);
        }

        /* Top Bar & Back Button */
        .adjektiver-folelser-view .top-bar {
            margin-bottom: 1.2rem;
        }
        .adjektiver-folelser-view .back-btn {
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
        .adjektiver-folelser-view .back-btn:hover {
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
            .view-container.adjektiver-folelser-view {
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
    `,j.appendChild(ve);const ae=document.createElement("div");ae.className="adj-hero-header",ae.innerHTML=`
        <h1>${n("top100_adj_f4_title")}</h1>
        <p>${n("top100_adj_f4_desc")}</p>
    `,j.appendChild(ae);const U=document.createElement("div");U.className="adj-tabs-nav";const _e=[{id:"tab_kontrast",label:n("adj_tab_1"),icon:c("eye","",{size:18})},{id:"tab_antonym",label:n("adj_tab_2"),icon:c("compare","",{size:18})},{id:"tab_synonym",label:n("adj_tab_3"),icon:c("refresh","",{size:18})},{id:"tab_barometer",label:n("adj_tab_4"),icon:c("thermometer","",{size:18})},{id:"tab_kongruens",label:n("adj_tab_5"),icon:c("puzzle","",{size:18})},{id:"tab_historie",label:n("adj_tab_6"),icon:c("bookOpen","",{size:18})}];let ke="tab_kontrast";_e.forEach(e=>{const t=document.createElement("button");t.className=`adj-tab-btn ${e.id===ke?"active":""}`,t.dataset.tab=e.id,t.innerHTML=`${e.icon} <span>${e.label}</span>`,t.onclick=()=>he(e.id),U.appendChild(t)}),j.appendChild(U);const k=document.createElement("div");j.appendChild(k);function he(e){ke=e;const t=te();history.pushState(null,"","#/"+t+"/adjektiver_folelser/"+e),U.querySelectorAll(".adj-tab-btn").forEach(r=>{r.classList.toggle("active",r.dataset.tab===e)}),k.querySelectorAll(".adj-panel").forEach(r=>{r.classList.toggle("active",r.dataset.panel===e)})}const xe=[{id:"par_1",wordA:{word:"glad",side:"left",x:48,y:46,itemLabel:"Glad mor",faelles:"en glad kvinde",intet:"et glad barn (aldrig -t!)",flertal:"de glade venner",context:"Barnet smiler og er meget glad."},wordB:{word:"trist",side:"right",x:16,y:58,itemLabel:"Trist dreng",faelles:"en trist mand",intet:"et trist syn",flertal:"de triste dage",context:"Manden ser trist ud i dag."}},{id:"par_2",wordA:{word:"venlig",side:"left",x:62,y:44,itemLabel:"Venlig mand",faelles:"en venlig nabo",intet:"et venligt smil",flertal:"de venlige kolleger",context:"Læreren er altid meget venlig over for eleverne."},wordB:{word:"uvenlig",side:"right",x:94,y:37,itemLabel:"Uvenlig chauffør",faelles:"en uvenlig mand",intet:"et uvenligt svar",flertal:"de uvenlige blikke",context:"Manden i butikken var meget uvenlig."}},{id:"par_3",wordA:{word:"frisk",side:"left",x:33,y:55,itemLabel:"Frisk cyklist",faelles:"en frisk pige",intet:"et friskt æble",flertal:"de friske løbere",context:"Hun drikker et glas koldt og friskt vand."},wordB:{word:"træt",side:"right",x:51,y:56,itemLabel:"Træt studerende",faelles:"en træt elev",intet:"et træt barn",flertal:"de trætte ben (bemærk: trætte!)",context:"Kursisten er meget træt efter en lang dag."}},{id:"par_4",wordA:{word:"tryg",side:"left",x:13,y:53,itemLabel:"Trygt barn",faelles:"en tryg barndom",intet:"et trygt hjem",flertal:"de trygge rammer",context:"Lejligheden er et rart og trygt hjem."},wordB:{word:"bange",side:"right",x:32,y:61,itemLabel:"Bange hundehvalp",faelles:"en bange dreng",intet:"et bange dyr (aldrig -t!)",flertal:"de bange børn (aldrig -e!)",context:"Den lille hund er bange for tordenvejr."}},{id:"par_5",wordA:{word:"sød",side:"left",x:56,y:56,itemLabel:"Sød pige",faelles:"en sød pige",intet:"et sødt smil",flertal:"de søde børn",context:"Pigen deler kage og er meget sød."},wordB:{word:"sur",side:"right",x:71,y:45,itemLabel:"Sur mand",faelles:"en sur chef",intet:"et surt æble",flertal:"de sure miner",context:"Manden står i regnen og ser sur ud."}},{id:"par_6",wordA:{word:"rolig",side:"left",x:27,y:84,itemLabel:"Rolig hund",faelles:"en rolig lærer",intet:"et roligt sind",flertal:"de rolige gæster",context:"Læreren i klassen er altid rolig."},wordB:{word:"nervøs",side:"right",x:79,y:45,itemLabel:"Nervøs kvinde",faelles:"en nervøs ansøger",intet:"et nervøst hjerte",flertal:"de nervøse elever",context:"Eleven er nervøs før den mundtlige prøve."}},{id:"par_7",wordA:{word:"stolt",side:"left",x:66,y:54,itemLabel:"Stolt dreng",faelles:"en stolt far",intet:"et stolt øjeblik",flertal:"de stolte forældre",context:"Faren er meget stolt af sin datter."},wordB:{word:"flov",side:"right",x:66,y:67,itemLabel:"Flov pige",faelles:"en flov dreng",intet:"et flovt smil",flertal:"de flove ansigter",context:"Pigen spildte kaffe på jakken og ser meget flov ud."}},{id:"par_8",wordA:{word:"hjælpsom",side:"left",x:92,y:57,itemLabel:"Hjælpsom dreng",faelles:"en hjælpsom nabo",intet:"et hjælpsomt menneske",flertal:"de hjælpsomme venner",context:"Drengen er hjælpsom og bærer den tunge frugtkurv."},wordB:{word:"egoistisk",side:"right",x:73,y:52,itemLabel:"Egoistisk passager",faelles:"en egoistisk person",intet:"et egoistisk valg",flertal:"de egoistiske handlinger",context:"Manden er egoistisk og vil ikke dele."}},{id:"par_9",wordA:{word:"social",side:"left",x:76,y:62,itemLabel:"Social vennegruppe",faelles:"en social person",intet:"et socialt samvær",flertal:"de sociale aktiviteter",context:"Pigen har mange venner og er meget social."},wordB:{word:"ensom",side:"right",x:33,y:41,itemLabel:"Ensom skikkelse",faelles:"en ensom mand",intet:"et ensomt hjerte",flertal:"de ensomme stunder",context:"Den gamle mand føler sig ofte ensom."}},{id:"par_10",wordA:{word:"tilfreds",side:"left",x:84,y:61,itemLabel:"Tilfreds pige",faelles:"en tilfreds kunde",intet:"et tilfreds smil",flertal:"de tilfredse gæster",context:"Kunden er meget tilfreds med maden."},wordB:{word:"utilfreds",side:"right",x:91,y:56,itemLabel:"Utilfreds mand",faelles:"en utilfreds borger",intet:"et utilfreds svar",flertal:"de utilfredse kunder",context:"Passageren er utilfreds med den forsinkede bus."}}],se={};xe.forEach(e=>{se[e.wordA.word]={me:e.wordA,other:e.wordB,pairId:e.id},se[e.wordB.word]={me:e.wordB,other:e.wordA,pairId:e.id}});const L=document.createElement("div");L.className="adj-panel active",L.dataset.panel="tab_kontrast";const K=document.createElement("div");K.className="contrast-canvas-card";const W=document.createElement("div");W.className="contrast-control-bar";const ie=document.createElement("div");ie.className="contrast-instruction",ie.innerHTML=`${c("lightbulb","",{size:18})} <em>${n("adj_click_hotspot_hint")}</em>`,W.appendChild(ie);const C=document.createElement("button");C.className="pure-toggle-btn";const je=e=>{const t=typeof te=="function"&&te()==="en";C.innerHTML=e?`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg><span>${t?"Show markers":"Vis pegefelter"}</span>`:`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg><span>${t?"Hide markers":"Skjul pegefelter"}</span>`};let S=!1;je(!1),C.onclick=()=>{S=!S,y.classList.toggle("pure-mode",S),C.classList.toggle("active",S),je(S)},W.appendChild(C),K.appendChild(W);const y=document.createElement("div");y.className="contrast-split-stage";const B=document.createElement("div");B.className="stage-half",B.innerHTML=`
        <div class="stage-half-header warm">${n("adj_f4_stage_left")}</div>
        <img src="assets/adjektiver_folelser_venstre.jpg" alt="Glæde og fællesskab i parken" />
    `;const H=document.createElement("div");H.className="stage-half",H.innerHTML=`
        <div class="stage-half-header cool">${n("adj_f4_stage_right")}</div>
        <img src="assets/adjektiver_folelser_hoejre.jpg" alt="Modgang og uro i regnvejret" />
    `,y.appendChild(B),y.appendChild(H),K.appendChild(y),L.appendChild(K);const h=document.createElement("div");h.className="adj-detail-card",h.style.display="none",L.appendChild(h);function de(e){const t=se[e];if(!t)return;oe(t.me.word),y.querySelectorAll(".adj-hotspot").forEach(o=>{o.classList.remove("active","partner-active"),o.dataset.word===t.me.word?o.classList.add("active"):o.dataset.word===t.other.word&&o.classList.add("partner-active")});const r=te(),m=t.me.word==="rolig"?"rolig_4":t.me.word,a=we[m]?.[r]||(r!=="da"?we[m]?.en:null),s=a?.meaning,l=a?.sentence;h.style.display="flex",h.innerHTML=`
            <div class="adj-detail-header">
                <div class="adj-title-group">
                    <span class="adj-main-word">${t.me.word}</span>
                    ${s?`<span class="adj-trans-meaning" style="font-size: 1.15rem; color: #fed7aa; font-weight: 600; margin-left: 0.6rem;">(${s})</span>`:""}
                    <button class="adj-tts-btn" id="card-tts-btn">${c("volume","",{size:16})} ${n("adj_listen_pronunciation")}</button>
                    <span style="color: #fed7aa; font-size: 0.95rem; margin-left: 0.5rem;">(${t.me.itemLabel})</span>
                </div>
                <div class="adj-modpol-pill" id="card-swap-btn" title="Klik for at se modpolen">
                    <span>${n("adj_modpol_label")}</span>
                    <strong>${t.other.word}</strong>
                    <span>➔</span>
                </div>
            </div>

            <div class="adj-congruence-grid">
                <div class="adj-congruence-box">
                    <div class="adj-congruence-label">${n("adj_faelles_label")}</div>
                    <div class="adj-congruence-val">${b(t.me.faelles)}</div>
                </div>
                <div class="adj-congruence-box">
                    <div class="adj-congruence-label">${n("adj_intet_label")}</div>
                    <div class="adj-congruence-val"><mark>${b(t.me.intet)}</mark></div>
                </div>
                <div class="adj-congruence-box">
                    <div class="adj-congruence-label">${n("adj_flertal_label")}</div>
                    <div class="adj-congruence-val">${b(t.me.flertal)}</div>
                </div>
            </div>

            <div class="adj-example-box">
                <strong>${n("adj_example_sentence")}</strong><br>
                "${b(t.me.context)}"
                ${l?`<div class="adj-trans-sentence" style="font-size: 0.95rem; color: #94a3b8; font-style: italic; margin-top: 0.35rem;">"${l}"</div>`:""}
            </div>
        `,$(h),h.querySelector("#card-tts-btn").onclick=()=>oe(t.me.word),h.querySelector("#card-swap-btn").onclick=()=>de(t.other.word)}xe.forEach(e=>{const t=document.createElement("div");t.className="adj-hotspot",t.style.left=`${e.wordA.x}%`,t.style.top=`${e.wordA.y}%`,t.textContent="?",t.title=`${e.wordA.word} ➔ Modpol: ${e.wordB.word}`,t.dataset.word=e.wordA.word,t.onclick=()=>de(e.wordA.word),(e.wordA.side==="left"?B:H).appendChild(t);const r=document.createElement("div");r.className="adj-hotspot",r.style.left=`${e.wordB.x}%`,r.style.top=`${e.wordB.y}%`,r.textContent="?",r.title=`${e.wordB.word} ➔ Modpol: ${e.wordA.word}`,r.dataset.word=e.wordB.word,r.onclick=()=>de(e.wordB.word),(e.wordB.side==="left"?B:H).appendChild(r)}),k.appendChild(L);const V=document.createElement("div");V.className="adj-panel",V.dataset.panel="tab_antonym";const z=[{stimulus:"Pigen smiler og griner – hun er meget <strong>GLAD</strong>.",question:"Hvad er drengen, der græder over sit tabte legetøj?",targetWord:"glad",correct:"trist",options:["trist","træt","bange","nervøs"],wrongExplanation:"Modpolen til glad er trist.",congruenceBonus:"En <strong>glad</strong> pige ↔ En <strong>trist</strong> dreng (et glad barn ↔ et trist barn)."},{stimulus:"Naboen sagde godmorgen med et <strong>VENLIGT</strong> smil.",question:"Hvad er personen, der smækker døren i hovedet på dig?",targetWord:"venlig",correct:"uvenlig",options:["uvenlig","egoistisk","ensom","sur"],wrongExplanation:"Når man opfører sig uhøfligt og afvisende, er man uvenlig.",congruenceBonus:"En <strong>venlig</strong> nabo ↔ En <strong>uvenlig</strong> nabo."},{stimulus:"Barnet gaber efter en lang skoledag og er meget <strong>TRÆT</strong>.",question:"Hvad er eleven, der vågner veludhvilet klokken syv?",targetWord:"træt",correct:"frisk",options:["frisk","glad","rolig","stolt"],wrongExplanation:"Når man har masser af energi efter en god nats søvn, er man frisk!",congruenceBonus:"En <strong>træt</strong> elev ↔ En <strong>frisk</strong> elev."},{stimulus:"Hunden føler sig <strong>TRYG</strong> sammen med sin familie.",question:"Hvad er hunden under et højt tordenvejr med lyn?",targetWord:"tryg",correct:"bange",options:["bange","sur","træt","flov"],wrongExplanation:"Når man føler frygt og usikkerhed, er man bange.",congruenceBonus:"Et <strong>trygt</strong> hjem ↔ Et <strong>bange</strong> barn (bange bøjes aldrig!)."},{stimulus:"Manden kiggede vredt ned i jorden og var rigtig <strong>SUR</strong>.",question:"Hvad er den rare veninde, der deler sine boller med dig?",targetWord:"sur",correct:"sød",options:["sød","glad","rolig","frisk"],wrongExplanation:"På dansk er sur og sød direkte modpoler om personlighed og humør!",congruenceBonus:"En <strong>sur</strong> mand ↔ En <strong>sød</strong> veninde."},{stimulus:"Læreren tog det helt <strong>ROLIGT</strong> og talte med dæmpet stemme.",question:"Hvad er eleven, hvis hjerte banker hurtigt før eksamen?",targetWord:"rolig",correct:"nervøs",options:["nervøs","bange","uvenlig","ensom"],wrongExplanation:"Når man er urolig og spændt før en præstation, er man nervøs.",congruenceBonus:"Et <strong>roligt</strong> sind ↔ Et <strong>nervøst</strong> hjerte."},{stimulus:"Faren var utrolig <strong>STOLT</strong>, da sønnen fik sit eksamensbevis.",question:"Hvad var eleven, der kom til at vælte lærerens kaffekop foran alle?",targetWord:"stolt",correct:"flov",options:["flov","trist","bange","sur"],wrongExplanation:"Når man skammer sig over en pinlig situation, er man flov.",congruenceBonus:"En <strong>stolt</strong> far ↔ En <strong>flov</strong> elev."},{stimulus:"Naboen er meget <strong>HJÆLPSOM</strong> og hjælper alle i opgangen.",question:"Hvad er personen, der kun tænker på sig selv og sine egne fordele?",targetWord:"hjælpsom",correct:"egoistisk",options:["egoistisk","ensom","uvenlig","utilfreds"],wrongExplanation:"En person, der kun tænker på sig selv, er egoistisk.",congruenceBonus:"Et <strong>hjælpsomt</strong> menneske ↔ Et <strong>egoistisk</strong> menneske."},{stimulus:"Manden boede alene i skoven og følte sig ofte <strong>ENSOM</strong>.",question:"Hvad er personen, der elsker at være sammen med venner til fester?",targetWord:"ensom",correct:"social",options:["social","glad","venlig","frisk"],wrongExplanation:"Når man søger selskab og fællesskab med andre, er man social.",congruenceBonus:"Et <strong>ensomt</strong> hjerte ↔ Et <strong>socialt</strong> samvær."},{stimulus:"Kunden fik en fantastisk service og gik <strong>TILFREDS</strong> hjem.",question:"Hvad er borgeren, der klager over en dårlig behandling?",targetWord:"tilfreds",correct:"utilfreds",options:["utilfreds","sur","trist","uvenlig"],wrongExplanation:"Modpolen til tilfreds er utilfreds.",congruenceBonus:"En <strong>tilfreds</strong> kunde ↔ En <strong>utilfreds</strong> kunde."}];let T=0,w=0;const u=document.createElement("div");u.className="task-card",V.appendChild(u);function le(){const e=z[T];u.innerHTML=`
            <div class="task-top-bar">
                <span class="task-counter">Duel ${T+1} af ${z.length}</span>
                <span class="task-score">Point: <strong>${w}</strong></span>
            </div>
            <div class="task-prompt-box">
                ${b(e.stimulus)}
                <div class="task-subprompt">${b(e.question)}</div>
            </div>
            <div class="task-options-grid" id="duel-options"></div>
            <div id="duel-feedback"></div>
        `,$(u);const t=u.querySelector("#duel-options"),r=u.querySelector("#duel-feedback");re(e.options).forEach(a=>{const s=document.createElement("button");s.className="task-opt-btn",s.textContent=a,s.onclick=()=>{t.querySelectorAll(".task-opt-btn").forEach(d=>d.disabled=!0),a===e.correct?(s.classList.add("correct"),w++,u.querySelector(".task-score strong").textContent=w,oe(e.correct.split(" ")[0]),r.innerHTML=`
                        <div class="task-feedback-box correct">
                            <strong>Rigtigt!</strong> Modpolen til <em>${e.targetWord}</em> er <strong>${e.correct}</strong>.<br>
                            <span style="display:inline-block; margin-top:0.5rem; color:#FFFFFF;"><strong>Sætnings-par:</strong> ${b(e.congruenceBonus)}</span>
                        </div>
                    `):(s.classList.add("wrong"),t.querySelectorAll(".task-opt-btn").forEach(d=>{d.textContent===e.correct&&d.classList.add("correct")}),r.innerHTML=`
                        <div class="task-feedback-box wrong">
                            <strong>Ikke helt:</strong> ${e.wrongExplanation}<br>
                            Det rigtige svar er <strong>${e.correct}</strong>.
                        </div>
                    `),$(r);const o=document.createElement("button");o.className="task-next-btn",T+1<z.length?(o.textContent="Næste duel ➔",o.onclick=()=>{T++,le()}):(o.textContent=`Se resultat (${w}/${z.length})`,o.onclick=()=>{u.innerHTML=`
                            <div style="text-align:center; padding: 2rem;">
                                <div style="display: flex; justify-content: center; margin-bottom: 1rem;">
                                    ${c("trophy","",{size:56})}
                                </div>
                                <h2 style="font-size: 1.8rem; margin-bottom: 0.8rem; color: #FFFFFF;">Flot klaret i Følelses-duellen!</h2>
                                <p style="font-size: 1.15rem; color: var(--adj-text-muted, #fed7aa); margin-bottom: 2rem;">Du fik <strong>${w}</strong> ud af <strong>${z.length}</strong> rigtige modpoler.</p>
                                <button class="task-next-btn" id="restart-duel-btn">Prøv igen</button>
                            </div>
                        `,u.querySelector("#restart-duel-btn").onclick=()=>{T=0,w=0,le()}}),r.appendChild(o)},t.appendChild(s)})}le(),k.appendChild(V);const Y=document.createElement("div");Y.className="adj-panel",Y.dataset.panel="tab_synonym";const A=[{word:"glad",sentence:"Børnene var jublende <strong>GLADE</strong> over turen til stranden.",question:"Hvilket ord betyder overstrømmende glad?",correct:"lykkelig / begejstret",options:["lykkelig / begejstret","rolig","træt","venlig"],explanation:'"Lykkelig" og "begejstret" udtrykker intens og dyb glæde.'},{word:"trist",sentence:"Han følte sig <strong>TRIST</strong> efter samtalen.",question:"Hvilket ord betyder næsten det samme som trist?",correct:"ked af det / modløs",options:["ked af det / modløs","sur","bange","flov"],explanation:'"Ked af det" er det mest almindelige hverdagsudtryk for trist.'},{word:"venlig",sentence:"Lægen talte med en <strong>VENLIG</strong> og varm stemme.",question:"Hvilket ord beskriver en meget omsorgsfuld person?",correct:"hjertevarm / imødekommende",options:["hjertevarm / imødekommende","stolt","frisk","rolig"],explanation:'"Imødekommende" bruges om folk, der møder andre med smil og åbenhed.'},{word:"træt",sentence:"Efter løbeturen var han helt <strong>TRÆT</strong> i kroppen.",question:"Hvilket ord betyder fuldstændig uden kræfter?",correct:"udmattet",options:["udmattet","ked af det","bange","ensom"],explanation:'"Udmattet" betyder så træt, at man slet ikke kan mere.'},{word:"rolig",sentence:"Barnet sov i en <strong>ROLIG</strong> søvn.",question:"Hvilket ord betyder fredfyldt uden bekymringer?",correct:"afslappet / fredelig",options:["afslappet / fredelig","nervøs","frisk","social"],explanation:'"Afslappet" beskriver en krop og et sind uden spændinger.'},{word:"bange",sentence:"Drengen var <strong>BANGE</strong> for mørket på værelset.",question:"Hvilket ord betyder meget bange?",correct:"bangebuks / skræmt",options:["bangebuks / skræmt","sur","træt","utilfreds"],explanation:'"Skræmt" betyder grebet af frygt.'},{word:"sur",sentence:"Chefen var rigtig <strong>SUR</strong> over forsinkelsen.",question:"Hvilket ord betyder vred og irriteret?",correct:"gnaven / vred",options:["gnaven / vred","ked af det","egoistisk","stolt"],explanation:'"Gnaven" og "vred" bruges om folk i dårligt humør.'},{word:"stolt",sentence:"Moren var <strong>STOLT</strong> over sin datters tegning.",question:"Hvilket udtryk betyder næsten det samme?",correct:"ærefuld / kry",options:["ærefuld / kry","flov","rolig","sød"],explanation:'At være "kry" er et klassisk dansk udtryk for at være sundt stolt.'},{word:"hjælpsom",sentence:"Kollegaen er altid meget <strong>HJÆLPSOM</strong>.",question:"Hvilket ord betyder altid parat til at træde til?",correct:"tjenstvillig",options:["tjenstvillig","social","tilfreds","venlig"],explanation:'"Tjenstvillig" beskriver én, der med glæde yder en indsats for andre.'},{word:"ensom",sentence:"Den gamle mand følte sig <strong>ENSOM</strong> i weekenderne.",question:"Hvilket ord betyder forladt af andre?",correct:"forladt / alene",options:["forladt / alene","træt","sur","bange"],explanation:'"Forladt" og "alene" udtrykker fraværet af andre mennesker.'}];let N=0,_=0;const f=document.createElement("div");f.className="task-card",Y.appendChild(f);function ce(){const e=A[N];f.innerHTML=`
            <div class="task-top-bar">
                <span class="task-counter">Nuance ${N+1} af ${A.length}</span>
                <span class="task-score">Point: <strong>${_}</strong></span>
            </div>
            <div class="task-prompt-box">
                ${b(e.sentence)}
                <div class="task-subprompt">${b(e.question)}</div>
            </div>
            <div class="task-options-grid" id="synonym-options"></div>
            <div id="synonym-feedback"></div>
        `,$(f);const t=f.querySelector("#synonym-options"),r=f.querySelector("#synonym-feedback");re(e.options).forEach(a=>{const s=document.createElement("button");s.className="task-opt-btn",s.textContent=a,s.onclick=()=>{t.querySelectorAll(".task-opt-btn").forEach(d=>d.disabled=!0),a===e.correct?(s.classList.add("correct"),_++,f.querySelector(".task-score strong").textContent=_,r.innerHTML=`
                        <div class="task-feedback-box correct">
                            <strong>Rigtigt!</strong> ${e.explanation}
                        </div>
                    `):(s.classList.add("wrong"),t.querySelectorAll(".task-opt-btn").forEach(d=>{d.textContent===e.correct&&d.classList.add("correct")}),r.innerHTML=`
                        <div class="task-feedback-box wrong">
                            <strong>Svaret er:</strong> ${e.correct}.<br>${e.explanation}
                        </div>
                    `);const o=document.createElement("button");o.className="task-next-btn",N+1<A.length?(o.textContent="Næste nuance ➔",o.onclick=()=>{N++,ce()}):(o.textContent=`Afslut synonymer (${_}/${A.length})`,o.onclick=()=>{f.innerHTML=`
                            <div style="text-align:center; padding: 2rem;">
                                <div style="display: flex; justify-content: center; margin-bottom: 1rem;">
                                    ${c("trophy","",{size:56})}
                                </div>
                                <h2 style="font-size: 1.8rem; margin-bottom: 0.8rem; color: #FFFFFF;">Flot følelsesforståelse!</h2>
                                <p style="font-size: 1.15rem; color: var(--adj-text-muted, #fed7aa); margin-bottom: 2rem;">Du fik <strong>${_}</strong> ud af <strong>${A.length}</strong> rigtige nuancer.</p>
                                <button class="task-next-btn" id="restart-syn-btn">Prøv igen</button>
                            </div>
                        `,f.querySelector("#restart-syn-btn").onclick=()=>{N=0,_=0,ce()}}),r.appendChild(o)},t.appendChild(s)})}ce(),k.appendChild(Y);const J=document.createElement("div");J.className="adj-panel",J.dataset.panel="tab_barometer";const ge=[{id:"f4_s1",title:"😊 Skala 1: Glæde og humør",desc:"Arranger følelserne fra mest trist til mest lykkelig:",lowLabel:"😢 Sønderknust",highLabel:"🎉 Lykkelig",correctOrder:["sønderknust","trist","tilfreds","glad","lykkelig"]},{id:"f4_s2",title:"⚡ Skala 2: Energi og oplagthed",desc:"Arranger energiniveauet fra helt udkørt til sprængfyldt:",lowLabel:"🪫 Udmattet",highLabel:"🔋 Sprængfyldt",correctOrder:["udmattet","træt","moderat vågen","frisk","sprængfyldt med energi"]},{id:"f4_s3",title:"🧘 Skala 3: Ro vs. nervøsitet",desc:"Arranger fra roligst til mest bange/panisk:",lowLabel:"🕊️ Helt rolig",highLabel:"😱 Panisk",correctOrder:["helt rolig","afslappet","spændt","nervøs","panisk"]},{id:"f4_s4",title:"🧸 Skala 4: Tryghed og frygt",desc:"Arranger fra fuldstændig tryg til rædselsslagen:",lowLabel:"🛡️ Helt tryg",highLabel:"😨 Rædselsslagen",correctOrder:["fuldstændig tryg","tryg","urolig","bange","rædselsslagen"]},{id:"f4_s5",title:"💖 Skala 5: Venlighed",desc:"Arranger adfærden fra mest uvenlig til mest hjertevarm:",lowLabel:"🧊 Uvenlig / kold",highLabel:"☀️ Hjertevarm",correctOrder:["fjendtlig","uvenlig","neutral","venlig","hjertevarm"]},{id:"f4_s6",title:"👍 Skala 6: Tilfredshed",desc:"Arranger kundens reaktion fra rasende til begejstret:",lowLabel:"😡 Rasende",highLabel:"🤩 Begejstret",correctOrder:["rasende","utilfreds","neutral","tilfreds","begejstret"]}];let q=0;const x=document.createElement("div");x.className="task-card",J.appendChild(x);function me(){const e=ge[q],t=e.correctOrder.length;let r=[],m=re(e.correctOrder);const a=n(`adj_baro_${e.id}_title`)||e.title,s=n(`adj_baro_${e.id}_desc`)||e.desc,l=n(`adj_baro_${e.id}_low`)||e.lowLabel,o=n(`adj_baro_${e.id}_high`)||e.highLabel;x.innerHTML=`
            <div class="task-top-bar">
                <span class="task-counter">${n("adj_baro_counter").replace("{current}",q+1).replace("{total}",ge.length)}</span>
                <span class="task-score">${a}</span>
            </div>
            <div class="task-prompt-box">
                <div style="font-size:1.3rem; font-weight:700; margin-bottom:0.4rem;">${a}</div>
                <div class="task-subprompt">${s}</div>
            </div>

            <div class="scale-indicators">
                <span>1. ${l}</span>
                <span>${t}. ${o}</span>
            </div>

            <div class="barometer-track" id="barometer-slots"></div>
            <div class="barometer-pool" id="barometer-chips"></div>

            <div style="display:flex; justify-content:center; gap:1rem; margin-top:1.5rem;">
                <button class="task-next-btn" style="background:#475569;" id="reset-scale-btn">${n("adj_baro_reset_btn")}</button>
                <button class="task-next-btn" id="check-scale-btn" disabled>${n("adj_baro_check_btn")}</button>
            </div>
            <div id="barometer-feedback" style="margin-top:1.2rem;"></div>
        `;const d=x.querySelector("#barometer-slots"),ye=x.querySelector("#barometer-chips"),ue=x.querySelector("#check-scale-btn"),Ee=x.querySelector("#reset-scale-btn"),X=x.querySelector("#barometer-feedback");function ee(){d.innerHTML="";for(let g=0;g<t;g++){const i=document.createElement("div");i.className=`barometer-slot ${r[g]?"filled":""}`,i.textContent=r[g]?`${g+1}. ${r[g]}`:n("adj_baro_step").replace("{n}",g+1),r[g]&&(i.title=n("adj_baro_remove_tooltip"),i.onclick=()=>{r.splice(g,1),ee()}),d.appendChild(i)}ye.innerHTML="",m.forEach(g=>{const i=document.createElement("button");i.className=`barometer-chip ${r.includes(g)?"used":""}`,i.textContent=g,i.onclick=()=>{r.length<t&&!r.includes(g)&&(r.push(g),ee())},ye.appendChild(i)}),ue.disabled=r.length!==t}Ee.onclick=()=>{r=[],X.innerHTML="",ee()},ue.onclick=()=>{if(r.every((i,$e)=>i===e.correctOrder[$e])){X.innerHTML=`
                    <div class="task-feedback-box correct">
                        <strong>${n("adj_baro_success")}</strong><br>
                        <em>${e.correctOrder.join(" ➔ ")}</em>
                    </div>
                `,ue.style.display="none";const i=document.createElement("button");i.className="task-next-btn",q+1<ge.length?(i.textContent=n("adj_baro_next_btn"),i.onclick=()=>{q++,me()}):(i.textContent=n("adj_baro_master_btn"),i.onclick=()=>{q=0,me()}),X.appendChild(i)}else X.innerHTML=`
                    <div class="task-feedback-box wrong">
                        <strong>${n("adj_baro_wrong")}</strong><br>
                        ${n("adj_baro_hint")}
                    </div>
                `},ee()}me(),k.appendChild(J);const Z=document.createElement("div");Z.className="adj-panel",Z.dataset.panel="tab_kongruens";const M=[{sentence:"Barnet leger og er et meget ______ barn.",correct:"glad",options:["glad","gladt","glade"],rule:'<strong>⚠️ Stor bøjningsfælde (glad):</strong> Adjektivet "glad" får <strong>ALDRIG -t</strong> i intetkøn! Man siger <em>et glad barn</em> (aldrig "gladt").'},{sentence:"Forældrene kiggede på de to ______ børn.",correct:"glade",options:["glad","gladt","glade"],rule:"<strong>Flertal (to børn):</strong> I flertal får glad normalt <strong>-e</strong>: <em>glade børn</em>."},{sentence:"Efter turen i skoven lagde det ______ barn sig til at sove.",correct:"trætte",options:["træt","trætt","trætte"],rule:"<strong>Bestemt form (det ... barn):</strong> Bestemt form får <strong>-e</strong> og fordobler t: <em>det trætte barn</em>."},{sentence:"Hunden var meget ______ for de høje brag fra fyrværkeriet.",correct:"bange",options:["bange","banget","bangee"],rule:'<strong>⚠️ Ubøjeligt adjektiv (bange):</strong> "Bange" ender allerede på -e og bøjes <strong>ALDRIG</strong>! Det hedder <em>en bange hund</em>, <em>et bange barn</em> og <em>de bange børn</em>.'},{sentence:"Læreren mødte eleverne med et ______ smil.",correct:"venligt",options:["venlig","venligt","venlige"],rule:"<strong>Ubestemt intetkøn (et smil):</strong> Venlig får normalt <strong>-t</strong>: <em>et venligt smil</em>."},{sentence:"Pigen gav ham et ______ æble fra haven.",correct:"surt",options:["sur","surt","sure"],rule:"<strong>Ubestemt intetkøn (et æble):</strong> Får <strong>-t</strong>: <em>et surt æble</em>."},{sentence:"Babyen kiggede på moren med et ______ smil.",correct:"sødt",options:["sød","sødt","søde"],rule:"<strong>Ubestemt intetkøn (et smil):</strong> Får <strong>-t</strong>: <em>et sødt smil</em>."},{sentence:"Faren oplevede et meget ______ øjeblik ved eksamen.",correct:"stolt",options:["stolt","stoltt","stolte"],rule:"<strong>Ubestemt intetkøn (et øjeblik):</strong> Stolt ender allerede på -t, så det forbliver uændret: <em>et stolt øjeblik</em>."},{sentence:"Han følte sig som et ______ menneske i den fremmede by.",correct:"ensomt",options:["ensom","ensomt","ensomme"],rule:"<strong>Ubestemt intetkøn (et menneske):</strong> Får <strong>-t</strong>: <em>et ensomt menneske</em>."},{sentence:"Familien boede i et meget ______ hjem.",correct:"trygt",options:["tryg","trygt","trygge"],rule:"<strong>Ubestemt intetkøn (et hjem):</strong> Tryg får <strong>-t</strong>: <em>et trygt hjem</em>."}];let D=0,F=0;const p=document.createElement("div");p.className="task-card",Z.appendChild(p);function pe(){const e=M[D];p.innerHTML=`
            <div class="adj-grammar-link-box">
                <div style="display: flex; align-items: center; gap: 0.8rem;">
                    ${c("bookOpen","",{size:28})}
                    <div>
                        <div style="font-weight: 700; color: #FFFFFF; font-size: 1.05rem;">
                            ${n("adj_grammar_banner_title")}
                        </div>
                        <div style="color: #fed7aa; font-size: 0.92rem; margin-top: 0.2rem;">
                            ${n("adj_grammar_banner_desc")}
                        </div>
                    </div>
                </div>
                <button class="adj-go-grammar-btn" id="go-comparison-guide-btn">
                    ${n("adj_grammar_banner_btn")}
                </button>
            </div>

            <div class="task-top-bar">
                <span class="task-counter">${n("adj_kongruens_counter").replace("{current}",D+1).replace("{total}",M.length)}</span>
                <span class="task-score">${n("adj_score_label")} <strong>${F}</strong></span>
            </div>
            <div class="task-prompt-box">
                ${b(e.sentence)}
                <div class="task-subprompt">${n("adj_kongruens_subprompt")}</div>
            </div>
            <div class="task-options-grid" id="kongruens-options"></div>
            <div id="kongruens-feedback"></div>
        `,$(p),p.querySelector("#go-comparison-guide-btn").onclick=()=>{P("adjective_comparison")};const t=p.querySelector("#kongruens-options"),r=p.querySelector("#kongruens-feedback");e.options.forEach(m=>{const a=document.createElement("button");a.className="task-opt-btn",a.textContent=m,a.onclick=()=>{t.querySelectorAll(".task-opt-btn").forEach(d=>d.disabled=!0),m===e.correct?(a.classList.add("correct"),F++,p.querySelector(".task-score strong").textContent=F,r.innerHTML=`
                        <div class="task-feedback-box correct">
                            <strong>Helt rigtigt!</strong><br>
                            ${e.rule}
                            <div>
                                <a class="feedback-grammar-link" id="feedback-link-grammar">
                                    ${c("bookOpen","",{size:16})} Læs mere i bøjningsguiden her ➔
                                </a>
                            </div>
                        </div>
                    `):(a.classList.add("wrong"),t.querySelectorAll(".task-opt-btn").forEach(d=>{d.textContent===e.correct&&d.classList.add("correct")}),r.innerHTML=`
                        <div class="task-feedback-box wrong">
                            <strong>Forkert form:</strong> Rigtigt er <strong>${e.correct}</strong>.<br>
                            ${e.rule}
                            <div>
                                <a class="feedback-grammar-link" id="feedback-link-grammar">
                                    ${c("bookOpen","",{size:16})} Se bøjningsguiden for hjælp til undtagelserne ➔
                                </a>
                            </div>
                        </div>
                    `);const l=r.querySelector("#feedback-link-grammar");l&&(l.onclick=()=>P("adjective_comparison"));const o=document.createElement("button");o.className="task-next-btn",D+1<M.length?(o.textContent="Næste sætning ➔",o.onclick=()=>{D++,pe()}):(o.textContent=`Se bøjningsresultat (${F}/${M.length})`,o.onclick=()=>{p.innerHTML=`
                            <div style="text-align:center; padding: 2rem;">
                                <div style="display: flex; justify-content: center; margin-bottom: 1rem;">
                                    ${c("trophy","",{size:56})}
                                </div>
                                <h2 style="font-size: 1.8rem; margin-bottom: 0.8rem; color: #FFFFFF;">Stærk kongruens i følelser!</h2>
                                <p style="font-size: 1.15rem; color: var(--adj-text-muted, #fed7aa); margin-bottom: 1.5rem;">Du fik <strong>${F}</strong> ud af <strong>${M.length}</strong> rigtige endelser.</p>
                                <div style="margin-bottom: 2rem;">
                                    <button class="adj-go-grammar-btn" id="finish-guide-link-btn" style="margin: 0 auto;">
                                        ${c("bookOpen","",{size:16})} Gå til den store bøjningsguide ➔
                                    </button>
                                </div>
                                <button class="task-next-btn" id="restart-kong-btn">Prøv igen</button>
                            </div>
                        `,p.querySelector("#finish-guide-link-btn").onclick=()=>P("adjective_comparison"),p.querySelector("#restart-kong-btn").onclick=()=>{D=0,F=0,pe()}}),r.appendChild(o)},t.appendChild(a)})}pe(),k.appendChild(Z);const Q=document.createElement("div");Q.className="adj-panel",Q.dataset.panel="tab_historie";const O=[{story:"Datteren kom hjem med et 12-tal i matematik. Hendes forældre var utrolig ______.",correct:"stolte",options:["stolte","flove","trætte","sure"],explanation:"Når ens barn klarer sig godt, bliver man stolt (og forældre er flertal: stolte)."},{story:"Det lille barn gemte sig bag morens ben, da den store hund gøede. Barnet var ______.",correct:"bange",options:["bange","stolt","frisk","sur"],explanation:"En gøende hund gør et lille barn bange."},{story:"Kollegaen hjalp ham med det samme, da hans computer gik ned. Han var meget ______.",correct:"hjælpsom",options:["hjælpsom","egoistisk","ensom","nervøs"],explanation:"At hjælpe en kollega i nød er hjælpsomt."},{story:"Katten ligger i solskinnet på sofaen og spinder blidt. Den er helt ______.",correct:"rolig",options:["rolig","nervøs","bange","uvenlig"],explanation:"En spindende kat i solen er rolig og afslappet."},{story:"Han har løbet 10 kilometer i regnvejr og kan næsten ikke gå. Han er fuldstændig ______.",correct:"træt",options:["træt","frisk","sød","glad"],explanation:"Efter 10 kilometer i regnen er kroppen meget træt."},{story:"Manden smilede varmt og bød de nye naboer velkommen med kaffe. Han var meget ______.",correct:"venlig",options:["venlig","uvenlig","sur","flov"],explanation:"At byde nye naboer velkommen med kaffe er en venlig handling."},{story:"Maden på restauranten var kold, og tjeneren ignorerede dem. Gæsterne var meget ______.",correct:"utilfredse",options:["utilfredse","tilfredse","stolte","rolige"],explanation:"Kold mad og dårlig service gør restaurantgæster utilfredse."},{story:"Hun tabte kagen på gulvet midt foran alle gæsterne. Hun blev rød i hovedet og var ______.",correct:"flov",options:["flov","stolt","frisk","social"],explanation:"At tabe kagen foran gæsterne gør én flov."}];let G=0,E=0;const v=document.createElement("div");v.className="task-card",Q.appendChild(v);function be(){const e=O[G];v.innerHTML=`
            <div class="task-top-bar">
                <span class="task-counter">${n("adj_situation_counter").replace("{current}",G+1).replace("{total}",O.length)}</span>
                <span class="task-score">${n("adj_score_label")} <strong>${E}</strong></span>
            </div>
            <div class="task-prompt-box">
                "${b(e.story)}"
                <div class="task-subprompt">${n("adj_story_subprompt")}</div>
            </div>
            <div class="task-options-grid" id="story-options"></div>
            <div id="story-feedback"></div>
        `,$(v);const t=v.querySelector("#story-options"),r=v.querySelector("#story-feedback");re(e.options).forEach(m=>{const a=document.createElement("button");a.className="task-opt-btn",a.textContent=m,a.onclick=()=>{t.querySelectorAll(".task-opt-btn").forEach(o=>o.disabled=!0),m===e.correct?(a.classList.add("correct"),E++,v.querySelector(".task-score strong").textContent=E,r.innerHTML=`
                        <div class="task-feedback-box correct">
                            <strong>Helt rigtigt!</strong> ${e.explanation}
                        </div>
                    `):(a.classList.add("wrong"),t.querySelectorAll(".task-opt-btn").forEach(o=>{o.textContent===e.correct&&o.classList.add("correct")}),r.innerHTML=`
                        <div class="task-feedback-box wrong">
                            <strong>Svaret er "${e.correct}":</strong> ${e.explanation}
                        </div>
                    `);const l=document.createElement("button");l.className="task-next-btn",G+1<O.length?(l.textContent="Næste situation ➔",l.onclick=()=>{G++,be()}):(l.textContent=`Se resultat (${E}/${O.length})`,l.onclick=()=>{v.innerHTML=`
                            <div style="text-align:center; padding: 2rem;">
                                <div style="display: flex; justify-content: center; margin-bottom: 1rem;">
                                    ${c("trophy","",{size:56})}
                                </div>
                                <h2 style="font-size: 1.8rem; margin-bottom: 0.8rem; color: #FFFFFF;">Super flot forståelse af følelser og relationer!</h2>
                                <p style="font-size: 1.15rem; color: var(--adj-text-muted, #fed7aa); margin-bottom: 2rem;">Du fik <strong>${E}</strong> ud af <strong>${O.length}</strong> rigtige svar.</p>
                                <button class="task-next-btn" id="restart-story-btn">Prøv igen</button>
                            </div>
                        `,v.querySelector("#restart-story-btn").onclick=()=>{G=0,E=0,be()}}),r.appendChild(l)},t.appendChild(a)})}be(),k.appendChild(Q);const Fe=I&&(I.subPath||I.activeTab||I.tab)||"tab_kontrast";he(Fe),fe.appendChild(j)}export{Te as renderAdjektiverFolelserView};
