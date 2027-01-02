import{h as t,g as V,d as de,u as z,w as p}from"./translations-bundle-DDsdKZFE.js";import{a as Ae,g as Ne,f as u,e as S}from"./index-wakKy1ft.js";import{s as ie}from"./shuffle-X2-kEKJo.js";import{r as g}from"./designSystemIcons-BbycS5p3.js";function Ie(xe,P,Y={}){xe.innerHTML="",Ae(Ne());const $=document.createElement("div");$.className="view-container adjektiver-fysik-view adjektiver-tilstande-view";const le=document.createElement("div");le.className="top-bar";const J=document.createElement("button");J.className="back-btn",J.innerHTML=`← ${t("adj_back")}`,J.onclick=()=>P("top100_adjektiver"),le.appendChild(J),$.appendChild(le);function ce(e){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const r=new SpeechSynthesisUtterance(e);r.lang="da-DK",r.rate=.9,window.speechSynthesis.speak(r)}const je=document.createElement("style");je.textContent=`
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
    `,$.appendChild(je);const ge=document.createElement("div");ge.className="adj-hero-header",ge.innerHTML=`
        <h1>${t("top100_adj_f5_title")}</h1>
        <p>${t("top100_adj_f5_desc")}</p>
    `,$.appendChild(ge);const Z=document.createElement("div");Z.className="adj-tabs-nav";const Be=[{id:"tab_kontrast",label:t("adj_tab_1"),icon:g("eye","",{size:18})},{id:"tab_antonym",label:t("adj_tab_2"),icon:g("compare","",{size:18})},{id:"tab_synonym",label:t("adj_tab_3"),icon:g("refresh","",{size:18})},{id:"tab_barometer",label:t("adj_tab_4"),icon:g("thermometer","",{size:18})},{id:"tab_kongruens",label:t("adj_tab_5"),icon:g("puzzle","",{size:18})},{id:"tab_historie",label:t("adj_tab_6"),icon:g("bookOpen","",{size:18})}];let we="tab_kontrast";Be.forEach(e=>{const r=document.createElement("button");r.className=`adj-tab-btn ${e.id===we?"active":""}`,r.dataset.tab=e.id,r.innerHTML=`${e.icon} <span>${e.label}</span>`,r.onclick=()=>$e(e.id),Z.appendChild(r)}),$.appendChild(Z);const y=document.createElement("div");$.appendChild(y);function $e(e){we=e;const r=V();history.pushState(null,"","#/"+r+"/adjektiver_tilstande/"+e),Z.querySelectorAll(".adj-tab-btn").forEach(n=>{n.classList.toggle("active",n.dataset.tab===e)}),y.querySelectorAll(".adj-panel").forEach(n=>{n.classList.toggle("active",n.dataset.panel===e)})}const Fe=[{id:"par_1",wordA:{word:"ren",side:"left",x:55,y:62,itemLabel:"Rent træbord",faelles:"en ren skjorte",intet:"et rent gulv",flertal:"de rene tallerkener",context:"Spisebordet i det lyse køkken er helt rent og pænt."},wordB:{word:"beskidt",side:"right",x:56,y:52,itemLabel:"Beskidt bordplade",faelles:"en beskidt jakke",intet:"et beskidt glas",flertal:"de beskidte sko",context:"Tallerkenen på bordet er meget beskidt."}},{id:"par_2",wordA:{word:"sund",side:"left",x:68,y:56,itemLabel:"Sund frugt & grønt",faelles:"en sund krop",intet:"et sundt måltid",flertal:"de sunde vaner",context:"Grøntsager og frugt er meget sund mad."},wordB:{word:"syg",side:"right",x:88,y:80,itemLabel:"Syg plante",faelles:"en syg patient",intet:"et sygt barn",flertal:"de syge dage",context:"Barnet har feber og er sygt i dag."}},{id:"par_3",wordA:{word:"hel",side:"left",x:55,y:58,itemLabel:"Hel tærte",faelles:"en hel uge",intet:"et helt år",flertal:"de hele stykker",context:"Familien spiste en hel pizza til aften."},wordB:{word:"halv",side:"right",x:64,y:43,itemLabel:"Halv mad",faelles:"en halv time",intet:"et halvt æble",flertal:"de halve sandheder",context:"Han spiser et halvt æble i pausen."}},{id:"par_4",wordA:{word:"mange",side:"left",x:16,y:31,itemLabel:"Mange urtepotter",faelles:"mange stole (tællelig)",intet:"mange æbler (tællelig)",flertal:"de mange elever",context:"Der er mange elever i klassen i dag."},wordB:{word:"få",side:"right",x:78,y:48,itemLabel:"Få krummer",faelles:"få stole (tællelig)",intet:"få æbler (tællelig)",flertal:"de få elever",context:"Der er kun få ledige pladser i bussen."}},{id:"par_5",wordA:{word:"sikker",side:"left",x:19,y:64,itemLabel:"Sikker skammel",faelles:"en sikker vej",intet:"et sikkert sted",flertal:"de sikre rammer (bemærk: sikre!)",context:"Den nye cykelhjelm er helt sikker."},wordB:{word:"usikker",side:"right",x:28,y:42,itemLabel:"Usikker knækket stige",faelles:"en usikker trappe",intet:"et usikkert svar",flertal:"de usikre tider",context:"Den gamle stige er meget usikker at stå på."}},{id:"par_6",wordA:{word:"klar",side:"left",x:77,y:58,itemLabel:"Klart vand",faelles:"en klar besked",intet:"et klart svar",flertal:"de klare regler",context:"Vandet i glasset er helt klart og rent."},wordB:{word:"uklar",side:"right",x:90,y:45,itemLabel:"Uklart vand",faelles:"en uklar melding",intet:"et uklart billede",flertal:"de uklare regler",context:"Teksten på tavlen er meget uklar."}},{id:"par_7",wordA:{word:"tør",side:"left",x:40,y:61,itemLabel:"Tørt viskestykke",faelles:"en tør trøje",intet:"et tørt håndklæde",flertal:"de tørre sko",context:"Det hvide viskestykke er helt tørt og rent."},wordB:{word:"våd",side:"right",x:22,y:86,itemLabel:"Vådt kældergulv",faelles:"en våd paraply",intet:"et vådt gulv",flertal:"de våde frakker",context:"Gulvet på badeværelset er meget vådt."}},{id:"par_8",wordA:{word:"lys",side:"left",x:86,y:32,itemLabel:"Lyst vindue",faelles:"en lys stue",intet:"et lyst værelse",flertal:"de lyse dage",context:"Dagslyset strømmer ind gennem det store, lyse vindue."},wordB:{word:"mørk",side:"right",x:39,y:31,itemLabel:"Mørk krog",faelles:"en mørk aften",intet:"et mørkt rum",flertal:"de mørke gader",context:"Gaden uden lamper er meget mørk om natten."}},{id:"par_9",wordA:{word:"grøn",side:"left",x:23,y:44,itemLabel:"Grønne krydderurter",faelles:"en grøn plante",intet:"et grønt lys",flertal:"de grønne træer",context:"I urtepotterne gror friske grønne urter."},wordB:{word:"rød",side:"right",x:76,y:79,itemLabel:"Rød spand",faelles:"en rød mappe",intet:"et rødt æble",flertal:"de røde stole",context:"Bilen foran huset er flot og rød."}},{id:"par_10",wordA:{word:"levende",side:"left",x:82,y:88,itemLabel:"Levende kat",faelles:"en levende hund",intet:"et levende menneske",flertal:"de levende planter (aldrig -t / -e!)",context:"I en zoologisk have kan man se mange levende dyr."},wordB:{word:"død",side:"right",x:91,y:68,itemLabel:"Død gren",faelles:"en død fugl",intet:"et dødt træ",flertal:"de døde blade",context:"Blomsten i vinduet fik ikke vand og er helt død."}},{id:"par_11",wordA:{word:"meget",side:"left",x:63,y:74,itemLabel:"Meget kaffe i kanden",faelles:"meget kaffe (utællelig)",intet:"meget vand (utællelig)",flertal:"- (bruges kun utælleligt)",context:"Der er meget kaffe tilbage i kanden."},wordB:{word:"lidt",side:"right",x:52,y:70,itemLabel:"Lidt vand i glasset",faelles:"lidt kaffe (utællelig)",intet:"lidt vand (utællelig)",flertal:"- (bruges kun utælleligt)",context:"Der er kun lidt mælk tilbage i kartonen."}}],me={};Fe.forEach(e=>{me[e.wordA.word]={me:e.wordA,other:e.wordB,pairId:e.id},me[e.wordB.word]={me:e.wordB,other:e.wordA,pairId:e.id}});const T=document.createElement("div");T.className="adj-panel active",T.dataset.panel="tab_kontrast";const Q=document.createElement("div");Q.className="contrast-canvas-card";const X=document.createElement("div");X.className="contrast-control-bar";const pe=document.createElement("div");pe.className="contrast-instruction",pe.innerHTML=`${g("lightbulb","",{size:18})} <em>${t("adj_click_hotspot_hint")}</em>`,X.appendChild(pe);const H=document.createElement("button");H.className="pure-toggle-btn";const Ee=e=>{const r=typeof V=="function"&&V()==="en";H.innerHTML=e?`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg><span>${r?"Show markers":"Vis pegefelter"}</span>`:`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg><span>${r?"Hide markers":"Skjul pegefelter"}</span>`};let q=!1;Ee(!1),H.onclick=()=>{q=!q,F.classList.toggle("pure-mode",q),H.classList.toggle("active",q),Ee(q)},X.appendChild(H),Q.appendChild(X);const F=document.createElement("div");F.className="contrast-split-stage";const A=document.createElement("div");A.className="stage-half",A.innerHTML=`
        <div class="stage-half-header warm">${t("adj_f5_stage_left")}</div>
        <img src="assets/adjektiver_tilstande_venstre.jpg" alt="Renhed, sundhed og lys i væksthuskøkkenet" />
    `;const N=document.createElement("div");N.className="stage-half",N.innerHTML=`
        <div class="stage-half-header cool">${t("adj_f5_stage_right")}</div>
        <img src="assets/adjektiver_tilstande_hoejre.jpg" alt="Snavs, forfald og mørke i kælderen" />
    `,F.appendChild(A),F.appendChild(N),Q.appendChild(F),T.appendChild(Q);const x=document.createElement("div");x.className="adj-detail-card",x.style.display="none",T.appendChild(x);function be(e){const r=me[e];if(!r)return;ce(r.me.word),F.querySelectorAll(".adj-hotspot").forEach(_=>{_.classList.remove("active","partner-active"),_.dataset.word===r.me.word?_.classList.add("active"):_.dataset.word===r.other.word&&_.classList.add("partner-active")});const n=V(),d=de[r.me.word]?.[n]||(n!=="da"?de[r.me.word]?.en:null),m=d?.meaning,o=d?.sentence,i=de[r.other.word]?.[n]||(n!=="da"?de[r.other.word]?.en:null),l=n!=="da"?i?.meaning:"",a=r.me.word.replace(/å/g,"aa").replace(/ø/g,"oe").replace(/æ/g,"ae"),s=z(`lbl_${a}`,n),w=(z(`cg_${a}`,n)||"").split("•").map(_=>_.trim());x.style.display="flex",x.innerHTML=`
            <div class="adj-detail-header">
                <div class="adj-title-group" style="flex-wrap: wrap;">
                    <span class="adj-main-word">${r.me.word}</span>
                    ${m?`<span class="adj-trans-meaning" style="font-size: 1.15rem; color: #fed7aa; font-weight: 600; margin-left: 0.6rem;">(${m})</span>`:""}
                    <button class="adj-tts-btn" id="card-tts-btn">${g("volume","",{size:16})} ${t("adj_listen_pronunciation")}</button>
                    <span style="color: #fed7aa; font-size: 0.95rem; margin-left: 0.5rem;">(${r.me.itemLabel}${n!=="da"&&s?` - <em>${s}</em>`:""})</span>
                </div>
                <div class="adj-modpol-pill" id="card-swap-btn" title="Klik for at se modpolen">
                    <span>${t("adj_modpol_label")}</span>
                    <strong>${r.other.word}</strong>
                    ${l?`<span style="font-size: 0.88rem; color: #fdba74; font-style: italic;">(${l})</span>`:""}
                    <span>➔</span>
                </div>
            </div>

            <div class="adj-congruence-grid">
                <div class="adj-congruence-box">
                    <div class="adj-congruence-label">${t("adj_faelles_label")}</div>
                    <div class="adj-congruence-val">${u(r.me.faelles)}</div>
                    ${n!=="da"&&w[0]?`<div style="font-size: 0.88rem; color: #fed7aa; font-style: italic; margin-top: 0.25rem;">(${w[0]})</div>`:""}
                </div>
                <div class="adj-congruence-box">
                    <div class="adj-congruence-label">${t("adj_intet_label")}</div>
                    <div class="adj-congruence-val"><mark>${u(r.me.intet)}</mark></div>
                    ${n!=="da"&&w[1]?`<div style="font-size: 0.88rem; color: #fed7aa; font-style: italic; margin-top: 0.25rem;">(${w[1]})</div>`:""}
                </div>
                <div class="adj-congruence-box">
                    <div class="adj-congruence-label">${t("adj_flertal_label")}</div>
                    <div class="adj-congruence-val">${u(r.me.flertal)}</div>
                    ${n!=="da"&&w[2]?`<div style="font-size: 0.88rem; color: #fed7aa; font-style: italic; margin-top: 0.25rem;">(${w[2]})</div>`:""}
                </div>
            </div>

            <div class="adj-example-box">
                <strong>${t("adj_example_sentence")}</strong><br>
                "${u(r.me.context)}"
                ${o?`<div class="adj-trans-sentence" style="font-size: 0.95rem; color: #fed7aa; font-style: italic; margin-top: 0.35rem;">("${o}")</div>`:""}
            </div>
        `,S(x),x.querySelector("#card-tts-btn").onclick=()=>ce(r.me.word),x.querySelector("#card-swap-btn").onclick=()=>be(r.other.word)}Fe.forEach(e=>{const r=document.createElement("div");r.className="adj-hotspot",r.style.left=`${e.wordA.x}%`,r.style.top=`${e.wordA.y}%`,r.textContent="?",r.title=`${e.wordA.word} ➔ Modpol: ${e.wordB.word}`,r.dataset.word=e.wordA.word,r.onclick=()=>be(e.wordA.word),(e.wordA.side==="left"?A:N).appendChild(r);const n=document.createElement("div");n.className="adj-hotspot",n.style.left=`${e.wordB.x}%`,n.style.top=`${e.wordB.y}%`,n.textContent="?",n.title=`${e.wordB.word} ➔ Modpol: ${e.wordA.word}`,n.dataset.word=e.wordB.word,n.onclick=()=>be(e.wordB.word),(e.wordB.side==="left"?A:N).appendChild(n)}),y.appendChild(T);const ee=document.createElement("div");ee.className="adj-panel",ee.dataset.panel="tab_antonym";const M=[{stimulus:"Tallerkenen blev vasket i opvaskemaskinen og er helt <strong>REN</strong>.",question:"Hvad er tallerkenen, før den bliver vasket?",targetWord:"ren",correct:"beskidt",options:["beskidt","syg","usikker","våd"],wrongExplanation:"Modpolen til ren er beskidt.",congruenceBonus:"En <strong>ren</strong> skjorte ↔ En <strong>beskidt</strong> jakke (et rent bord ↔ et beskidt glas)."},{stimulus:"Pigen spiser grøntsager og dyrker motion – hun er sund og <strong>RASK</strong>.",question:"Hvad er barnet, der ligger i sengen med 39 i feber?",targetWord:"sund",correct:"syg",options:["syg","død","træt","uklar"],wrongExplanation:"Når kroppen rammes af feber og virus, er man syg.",congruenceBonus:"En <strong>sund</strong> krop ↔ En <strong>syg</strong> patient (et sundt æble ↔ et sygt barn)."},{stimulus:"Familien spiste en <strong>HEL</strong> pizza til aftensmad.",question:"Hvad kalder man den del, hvis man kun spiser 50% af pizzaen?",targetWord:"hel",correct:"halv",options:["halv","få","lille","kort"],wrongExplanation:"Modpolen til en helhed (100%) i to lige dele er halv (50%).",congruenceBonus:"En <strong>hel</strong> uge ↔ En <strong>halv</strong> time (et helt år ↔ et halvt æble)."},{stimulus:"Der var <strong>MANGE</strong> elever i skolegården i frikvarteret.",question:"Hvad siger man, hvis der kun er to eller tre elever?",targetWord:"mange",correct:"få",options:["få","små","halve","tomme"],wrongExplanation:"Om tællelige antal hedder modpolerne mange og få.",congruenceBonus:"<strong>Mange</strong> stole (tællelig flertal) ↔ <strong>Få</strong> stole. (Modsat væsker/masse: <strong>meget</strong> vand ↔ <strong>lidt</strong> vand)."},{stimulus:"Der er brygget <strong>MEGET</strong> kaffe til hele kontoret.",question:"Hvad siger man, hvis der kun er en lille dråbe tilbage i bunden af kanden?",targetWord:"meget",correct:"lidt",options:["lidt","få","halvt","tørt"],wrongExplanation:"Kaffe er en væske (utællelig masse). Modpolen til meget er lidt (ikke få).",congruenceBonus:"<strong>Meget</strong> kaffe (utællelig) ↔ <strong>Lidt</strong> kaffe. (Modsat tællelige ting: <strong>mange</strong> kopper ↔ <strong>få</strong> kopper)."},{stimulus:"Lås døren, så computeren står på et <strong>SIKKERT</strong> sted.",question:"Hvad kalder man en vakkelvorn stige, som nemt kan vælte?",targetWord:"sikker",correct:"usikker",options:["usikker","uklar","beskidt","farlig"],wrongExplanation:"Noget, der ikke står fast og trygt, er usikkert.",congruenceBonus:"Et <strong>sikkert</strong> sted ↔ Et <strong>usikkert</strong> sted (de sikre rammer)."},{stimulus:"Læreren gav en helt <strong>KLAR</strong> besked til klassen.",question:"Hvad kalder man en besked, der er forvirrende og svær at tyde?",targetWord:"klar",correct:"uklar",options:["uklar","mørk","død","få"],wrongExplanation:"Når noget er tåget, uforståeligt eller utydeligt, er det uklart.",congruenceBonus:"En <strong>klar</strong> melding ↔ En <strong>uklar</strong> melding."},{stimulus:"Tøjet hang i solen og blev helt <strong>TØRT</strong>.",question:"Hvad bliver tøjet, hvis der pludselig falder et regnskyl?",targetWord:"tør",correct:"vådt",options:["vådt","koldt","beskidt","mørkt"],wrongExplanation:"Når noget suger vand til sig, bliver det vådt!",congruenceBonus:"En <strong>tør</strong> trøje ↔ En <strong>våd</strong> trøje (et tørt gulv ↔ et vådt gulv)."},{stimulus:"Stuen har store vinduer og er dejlig <strong>LYS</strong>.",question:"Hvad er kælderen, hvor der slet ikke er nogen vinduer?",targetWord:"lys",correct:"mørk",options:["mørk","uklar","kold","lukket"],wrongExplanation:"Modpolen til lys i belysning er mørk.",congruenceBonus:"Et <strong>lyst</strong> værelse ↔ Et <strong>mørkt</strong> værelse."},{stimulus:"Bilen holder stille for det <strong>RØDE</strong> lyskryds.",question:"Hvilken farve bliver lyset, når man må køre frem?",targetWord:"rød",correct:"grøn",options:["grøn","blå","hvid","gul"],wrongExplanation:"I trafikken er rød (stop) og grøn (kør) det velkendte signalpar.",congruenceBonus:"Et <strong>rødt</strong> lys ↔ Et <strong>grønt</strong> lys."},{stimulus:"I haven svømmede der en <strong>LEVENDE</strong> guldfisk.",question:"Hvad kalder man et blad, der er visnet og faldet af træet?",targetWord:"levende",correct:"dødt",options:["dødt","tørt","sygt","gammelt"],wrongExplanation:"Når liv er ophørt, er det dødt.",congruenceBonus:"En <strong>levende</strong> plante ↔ Et <strong>dødt</strong> blad."}];let D=0,E=0;const f=document.createElement("div");f.className="task-card",ee.appendChild(f);function ke(){const e=M[D],r=D+1;f.innerHTML=`
            <div class="task-top-bar">
                <span class="task-counter">${t("adj_duel_counter").replace("{current}",r).replace("{total}",M.length)}</span>
                <span class="task-score">${t("adj_score_label")} <strong>${E}</strong></span>
            </div>
            <div class="task-prompt-box">
                <div>${u(e.stimulus)}</div>
                ${p(`d${r}_stim`)}
                <div class="task-subprompt">${u(e.question)}</div>
                ${p(`d${r}_q`)}
            </div>
            <div class="task-options-grid" id="duel-options"></div>
            <div id="duel-feedback"></div>
        `,S(f);const n=f.querySelector("#duel-options"),d=f.querySelector("#duel-feedback");ie(e.options).forEach(o=>{const i=document.createElement("button");i.className="task-opt-btn",i.textContent=o,i.onclick=()=>{n.querySelectorAll(".task-opt-btn").forEach(s=>s.disabled=!0),o===e.correct?(i.classList.add("correct"),E++,f.querySelector(".task-score strong").textContent=E,ce(e.correct.split(" ")[0]),d.innerHTML=`
                        <div class="task-feedback-box correct">
                            <strong>${t("adj_correct_feedback")}</strong> Modpolen til <em>${e.targetWord}</em> er <strong>${e.correct}</strong>.
                            ${p(`d${r}_ok`)}
                            <span style="display:block; margin-top:0.55rem; color:#FFFFFF;"><strong>Sætnings-par:</strong> ${u(e.congruenceBonus)}</span>
                            ${p(`d${r}_pair`)}
                        </div>
                    `):(i.classList.add("wrong"),n.querySelectorAll(".task-opt-btn").forEach(s=>{s.textContent===e.correct&&s.classList.add("correct")}),d.innerHTML=`
                        <div class="task-feedback-box wrong">
                            <strong>${t("adj_wrong_feedback")}</strong> ${e.wrongExplanation}<br>
                            ${t("adj_correct_answer_is")} <strong>${e.correct}</strong>.
                            ${p(`d${r}_err`)}
                        </div>
                    `),S(d);const a=document.createElement("button");a.className="task-next-btn",D+1<M.length?(a.textContent=t("adj_next_duel"),a.onclick=()=>{D++,ke()}):(a.textContent=t("adj_result_duel_btn").replace("{score}",E).replace("{total}",M.length),a.onclick=()=>{f.innerHTML=`
                            <div style="text-align:center; padding: 2rem;">
                                <div style="display: flex; justify-content: center; margin-bottom: 1rem;">
                                    ${g("trophy","",{size:56})}
                                </div>
                                <h2 style="font-size: 1.8rem; margin-bottom: 0.8rem; color: #FFFFFF;">${t("adj_duel_modal_title")}</h2>
                                <p style="font-size: 1.15rem; color: var(--adj-text-muted, #fed7aa); margin-bottom: 2rem;">${t("adj_duel_modal_score").replace("{score}",E).replace("{total}",M.length)}</p>
                                <button class="task-next-btn" id="restart-duel-btn">${t("adj_retry_btn")}</button>
                            </div>
                        `,f.querySelector("#restart-duel-btn").onclick=()=>{D=0,E=0,ke()}}),d.appendChild(a)},n.appendChild(i)})}ke(),y.appendChild(ee);const te=document.createElement("div");te.className="adj-panel",te.dataset.panel="tab_synonym";const K=[{word:"ren",sentence:"Bordet var så <strong>RENT</strong>, at det spejlede lyset.",question:"Hvilket ord betyder fuldstændig funklende rent?",correct:"skinnende ren",options:["skinnende ren","våd","klar","tør"],explanation:'"Skinnende ren" bruges om noget, der er vasket til perfektion.'},{word:"beskidt",sentence:"Bilen kørte i mudder og blev utrolig <strong>BESKIDT</strong>.",question:"Hvilket ord betyder dækket af snavs?",correct:"snavset / pløret",options:["snavset / pløret","mørk","usikker","død"],explanation:'"Snavset" er det mest almindelige hverdagsord for beskidt.'},{word:"sund",sentence:"Atleten var i en utrolig <strong>SUND</strong> og god form.",question:"Hvilket ord betyder fri for enhver sygdom?",correct:"rask / karsk",options:["rask / karsk","ren","hel","sikker"],explanation:'At være "rask" betyder at være fri for sygdom.'},{word:"våd",sentence:"Han glemte sin paraply og kom hjem helt <strong>VÅD</strong>.",question:"Hvilket ord betyder gennemblødt af regn?",correct:"plaskvåd / gennemblødt",options:["plaskvåd / gennemblødt","kold","ren","beskidt"],explanation:'"Plaskvåd" bruges, når tøjet drypper af vand.'},{word:"tør",sentence:"Jorden i haven var helt <strong>TØR</strong> efter hedebølgen.",question:"Hvilket ord betyder udtørret som kiks?",correct:"knastør",options:["knastør","hård","sikker","klar"],explanation:'"Knastør" er et klassisk dansk udtryk for absolut intet fugt.'},{word:"lys",sentence:"Stuen var <strong>LYS</strong> og behagelig at opholde sig i.",question:"Hvilket ord betyder fyldt med solskin og lys?",correct:"oplyst / solrig",options:["oplyst / solrig","klar","ren","hel"],explanation:'"Solrig" og "oplyst" beskriver rum med masser af dagslys.'},{word:"mørk",sentence:"Det var en kold og <strong>MØRK</strong> nat i december.",question:"Hvilket ord betyder kulsort mørke?",correct:"bælgmørk / kulsort",options:["bælgmørk / kulsort","uklar","død","kold"],explanation:'"Bælgmørk" betyder så mørkt, at man overhovedet intet kan se.'},{word:"sikker",sentence:"Hun gav et <strong>SIKKERT</strong> håndtryk og svarede uden tøven.",question:"Hvilket ord betyder fuld af overbevisning?",correct:"overbevist / tryg",options:["overbevist / tryg","klar","rask","hel"],explanation:'At være "overbevist" betyder, at man ikke tvivler overhovedet.'},{word:"klar",sentence:"Lærerens forklaring var <strong>KLAR</strong> som kildevand.",question:"Hvilket ord betyder fuldstændig gennemskuelig?",correct:"tydelig / gennemskuelig",options:["tydelig / gennemskuelig","ren","let","simpel"],explanation:'"Tydelig" betyder let at se og forstå.'},{word:"hel",sentence:"Hun spiste et <strong>HELT</strong> stykke kage alene.",question:"Hvilket ord betyder uden manglende bider?",correct:"komplet / fuldstændig",options:["komplet / fuldstændig","sikker","mange","stor"],explanation:'"Komplet" og "fuldstændig" beskriver en hel enhed.'}];let O=0,L=0;const v=document.createElement("div");v.className="task-card",te.appendChild(v);function ue(){const e=K[O],r=O+1;v.innerHTML=`
            <div class="task-top-bar">
                <span class="task-counter">${t("adj_nuance_counter").replace("{current}",r).replace("{total}",K.length)}</span>
                <span class="task-score">${t("adj_score_label")} <strong>${L}</strong></span>
            </div>
            <div class="task-prompt-box">
                <div>${u(e.sentence)}</div>
                ${p(`syn${r}_sent`)}
                <div class="task-subprompt">${u(e.question)}</div>
                ${p(`syn${r}_q`)}
            </div>
            <div class="task-options-grid" id="synonym-options"></div>
            <div id="synonym-feedback"></div>
        `,S(v);const n=v.querySelector("#synonym-options"),d=v.querySelector("#synonym-feedback");ie(e.options).forEach(o=>{const i=document.createElement("button");i.className="task-opt-btn",i.textContent=o,i.onclick=()=>{n.querySelectorAll(".task-opt-btn").forEach(s=>s.disabled=!0),o===e.correct?(i.classList.add("correct"),L++,v.querySelector(".task-score strong").textContent=L,d.innerHTML=`
                        <div class="task-feedback-box correct">
                            <strong>${t("adj_correct_feedback")}</strong> ${e.explanation}
                            ${p(`syn${r}_expl`)}
                        </div>
                    `):(i.classList.add("wrong"),n.querySelectorAll(".task-opt-btn").forEach(s=>{s.textContent===e.correct&&s.classList.add("correct")}),d.innerHTML=`
                        <div class="task-feedback-box wrong">
                            <strong>${t("adj_correct_answer_is")}</strong> ${e.correct}.<br>${e.explanation}
                            ${p(`syn${r}_expl`)}
                        </div>
                    `);const a=document.createElement("button");a.className="task-next-btn",O+1<K.length?(a.textContent=t("adj_next_nuance"),a.onclick=()=>{O++,ue()}):(a.textContent=t("adj_result_syn_btn").replace("{score}",L).replace("{total}",K.length),a.onclick=()=>{v.innerHTML=`
                            <div style="text-align:center; padding: 2rem;">
                                <div style="display: flex; justify-content: center; margin-bottom: 1rem;">
                                    ${g("trophy","",{size:56})}
                                </div>
                                <h2 style="font-size: 1.8rem; margin-bottom: 0.8rem; color: #FFFFFF;">${t("adj_syn_modal_title")}</h2>
                                <p style="font-size: 1.15rem; color: var(--adj-text-muted, #fed7aa); margin-bottom: 2rem;">${t("adj_syn_modal_score").replace("{score}",L).replace("{total}",K.length)}</p>
                                <button class="task-next-btn" id="restart-syn-btn">${t("adj_retry_btn")}</button>
                            </div>
                        `,v.querySelector("#restart-syn-btn").onclick=()=>{O=0,L=0,ue()}}),d.appendChild(a)},n.appendChild(i)})}ue(),y.appendChild(te);const re=document.createElement("div");re.className="adj-panel",re.dataset.panel="tab_barometer";const fe=[{id:"f5_s1",title:"🧽 Skala 1: Renlighed",desc:"Arranger fra mest beskidt til skinnende ren:",lowLabel:"👞 Ulækker / snavset",highLabel:"✨ Skinnende ren",correctOrder:["ulækker","beskidt","støvet","ren","skinnende ren"]},{id:"f5_s2",title:"🍎 Skala 2: Helbred og form",desc:"Arranger fra alvorligt syg til sprudlende sund:",lowLabel:"🤒 Alvorligt syg",highLabel:"💪 Sprudlende sund",correctOrder:["alvorligt syg","syg","utilpas","rask","sprudlende sund"]},{id:"f5_s3",title:"💧 Skala 3: Fugtighed",desc:"Arranger fra knastør til gennemblødt:",lowLabel:"🏜️ Knastør",highLabel:"🌊 Gennemblødt",correctOrder:["knastør","tør","fugtig","våd","gennemblødt"]},{id:"f5_s4",title:"💡 Skala 4: Lysniveau",desc:"Arranger fra bælgmørk til blændende lys:",lowLabel:"🌑 Bælgmørk",highLabel:"☀️ Blændende lys",correctOrder:["bælgmørk","mørk","dæmpet","lys","blændende lys"]},{id:"f5_s5",title:"📊 Skala 5: Tællelig mængde (antal)",desc:"Arranger mængderne fra ingen til utallige (tællelige ting):",lowLabel:"0️⃣ Ingen",highLabel:"♾️ Utallige",correctOrder:["ingen","få","nogle","mange","utallige"]},{id:"f5_s7",title:"☕ Skala 6: Utællelig mængde (masse & væske)",desc:"Arranger mængden af kaffe eller vand fra ingenting til overflod:",lowLabel:"0️⃣ Intet",highLabel:"🌊 Kæmpe mængder",correctOrder:["intet","lidt","noget","meget","enormt meget"]},{id:"f5_s6",title:"🧭 Skala 7: Vished og sikkerhed",desc:"Arranger fra helt usikker til klokkeklar vished:",lowLabel:"❓ Tvivlsom",highLabel:"✔️ Klokkeklar",correctOrder:["tvivlsom","usikker","sandsynlig","sikker","klokkeklar"]}];let I=0;const j=document.createElement("div");j.className="task-card",re.appendChild(j);function ve(){const e=fe[I],r=e.correctOrder.length;let n=[],d=ie(e.correctOrder);const m=V(),o=e.id==="f5_s7"?z("bar_f5_s7_title",m):t(`adj_baro_${e.id}_title`),i=e.id==="f5_s7"?z("bar_f5_s7_desc",m):t(`adj_baro_${e.id}_desc`),l=e.id==="f5_s7"?z("bar_f5_s7_low",m):t(`adj_baro_${e.id}_low`),a=e.id==="f5_s7"?z("bar_f5_s7_high",m):t(`adj_baro_${e.id}_high`),s=m!=="da",w=s&&o&&o!==e.title&&!o.startsWith("adj_baro_")?`<div style="font-size:0.95rem; color:#fed7aa; font-style:italic; font-weight:500; margin-top:0.2rem;">(${o})</div>`:"",_=s&&i&&i!==e.desc&&!i.startsWith("adj_baro_")?`<div style="font-size:0.95rem; color:#fed7aa; font-style:italic; font-weight:500; margin-top:0.25rem;">(${i})</div>`:"",Se=s&&l&&l!==e.lowLabel&&!l.startsWith("adj_baro_")?` <em>(${l})</em>`:"",Te=s&&a&&a!==e.highLabel&&!a.startsWith("adj_baro_")?` <em>(${a})</em>`:"";j.innerHTML=`
            <div class="task-top-bar">
                <span class="task-counter">${t("adj_baro_counter").replace("{current}",I+1).replace("{total}",fe.length)}</span>
                <span class="task-score">${e.title}</span>
            </div>
            <div class="task-prompt-box">
                <div style="font-size:1.3rem; font-weight:700; margin-bottom:0.4rem;">${e.title}${w}</div>
                <div class="task-subprompt">${e.desc}${_}</div>
            </div>

            <div class="scale-indicators">
                <span>1. ${e.lowLabel}${Se}</span>
                <span>${r}. ${e.highLabel}${Te}</span>
            </div>

            <div class="barometer-track" id="barometer-slots"></div>
            <div class="barometer-pool" id="barometer-chips"></div>

            <div style="display:flex; justify-content:center; gap:1rem; margin-top:1.5rem;">
                <button class="task-next-btn" style="background:#475569;" id="reset-scale-btn">${t("adj_baro_reset_btn")}</button>
                <button class="task-next-btn" id="check-scale-btn" disabled>${t("adj_baro_check_btn")}</button>
            </div>
            <div id="barometer-feedback" style="margin-top:1.2rem;"></div>
        `;const Le=j.querySelector("#barometer-slots"),Ce=j.querySelector("#barometer-chips"),ye=j.querySelector("#check-scale-btn"),He=j.querySelector("#reset-scale-btn"),oe=j.querySelector("#barometer-feedback");function se(){Le.innerHTML="";for(let b=0;b<r;b++){const c=document.createElement("div");c.className=`barometer-slot ${n[b]?"filled":""}`,c.textContent=n[b]?`${b+1}. ${n[b]}`:t("adj_baro_step").replace("{n}",b+1),n[b]&&(c.title=t("adj_baro_remove_tooltip"),c.onclick=()=>{n.splice(b,1),se()}),Le.appendChild(c)}Ce.innerHTML="",d.forEach(b=>{const c=document.createElement("button");c.className=`barometer-chip ${n.includes(b)?"used":""}`,c.textContent=b,c.onclick=()=>{n.length<r&&!n.includes(b)&&(n.push(b),se())},Ce.appendChild(c)}),ye.disabled=n.length!==r}He.onclick=()=>{n=[],oe.innerHTML="",se()},ye.onclick=()=>{if(n.every((c,qe)=>c===e.correctOrder[qe])){oe.innerHTML=`
                    <div class="task-feedback-box correct">
                        <strong>Perfekt sorteret! Du placerede ordene i helt rigtig rækkefølge:</strong>
                        ${s?`<div style="font-size:0.95rem; color:#fed7aa; font-style:italic; margin-top:0.2rem;">(${t("adj_baro_success")})</div>`:""}<br>
                        <em>${e.correctOrder.join(" ➔ ")}</em>
                        ${p(`bar_${e.id}_order`)}
                    </div>
                `,ye.style.display="none";const c=document.createElement("button");c.className="task-next-btn",I+1<fe.length?(c.textContent=t("adj_baro_next_btn"),c.onclick=()=>{I++,ve()}):(c.textContent=t("adj_baro_master_btn"),c.onclick=()=>{I=0,ve()}),oe.appendChild(c)}else oe.innerHTML=`
                    <div class="task-feedback-box wrong">
                        <strong>Ikke helt i mål endnu. Nogle af ordene står ikke i rigtig rækkefølge.</strong><br>
                        Tip: Tænk på den mildeste tilstand først og den mest intense til sidst!
                        ${s?`<div style="font-size:0.95rem; color:#fed7aa; font-style:italic; margin-top:0.35rem;">(${t("adj_baro_wrong")} ${t("adj_baro_hint")})</div>`:""}
                    </div>
                `},se()}ve(),y.appendChild(re);const ne=document.createElement("div");ne.className="adj-panel",ne.dataset.panel="tab_kongruens";const W=[{sentence:"Eleverne vaskede det ______ gulv i klassen.",correct:"beskidte",options:["beskidt","beskidte","beskidtt"],rule:"<strong>Bestemt form (det ... gulv):</strong> Får altid <strong>-e</strong> foran substantivet: <em>det beskidte gulv</em>."},{sentence:"Bordet er tørret af, så det er helt ______ nu.",correct:"rent",options:["ren","rent","rene"],rule:'<strong>Prædikativ intetkøn (det er...):</strong> Bord er intetkøn ("et bord") ➔ <em>bordet er rent</em>.'},{sentence:"Familien spiser et ______ måltid hver dag.",correct:"sundt",options:["sund","sundt","sunde"],rule:"<strong>Ubestemt intetkøn (et måltid):</strong> Sund får <strong>-t</strong>: <em>et sundt måltid</em>."},{sentence:"Lægen undersøgte de to ______ børn.",correct:"syge",options:["syg","sygt","syge"],rule:"<strong>Flertal (to børn):</strong> Får <strong>-e</strong>: <em>to syge børn</em>."},{sentence:"Vi boede i Odense et ______ år.",correct:"helt",options:["hel","helt","hele"],rule:"<strong>Ubestemt intetkøn (et år):</strong> Hel får <strong>-t</strong>: <em>et helt år</em>."},{sentence:"Hun spiste et ______ æble i pausen.",correct:"halvt",options:["halv","halvt","halve"],rule:"<strong>Ubestemt intetkøn (et æble):</strong> Halv får <strong>-t</strong>: <em>et halvt æble</em>."},{sentence:"Børnene leger under de ______ rammer på skolen.",correct:"sikre",options:["sikker","sikkert","sikre"],rule:'<strong>⚠️ Bøjningsfælde (sikker):</strong> Mister midterste -e- i flertal og bestemt: <em>sikre rammer</em> (ikke "sikkere").'},{sentence:"Værdigenstandene blev lagt på et ______ sted.",correct:"sikkert",options:["sikker","sikkert","sikre"],rule:"<strong>Ubestemt intetkøn (et sted):</strong> Får <strong>-t</strong>: <em>et sikkert sted</em>."},{sentence:"Efter svømmeturen tog han et ______ håndklæde.",correct:"tørt",options:["tør","tørt","tørre"],rule:"<strong>Ubestemt intetkøn (et håndklæde):</strong> Får <strong>-t</strong>: <em>et tørt håndklæde</em>."},{sentence:"Solen oplyste det store og ______ værelse.",correct:"lyse",options:["lys","lyst","lyse"],rule:"<strong>Bestemt form (det ... værelse):</strong> Får altid <strong>-e</strong>: <em>det lyse værelse</em>."},{sentence:"Jeg må skynde mig videre, for jeg har ikke ______ tid i dag.",correct:"meget",options:["meget","mange","få"],rule:'<strong>⚖️ Utællelig mængde (tid):</strong> "Tid" er et utælleligt begreb. Stor mængde hedder <strong>meget tid</strong> (ikke "mange tid").'},{sentence:"Der kom rigtig ______ gæster til fødselsdagsfesten.",correct:"mange",options:["mange","meget","lidt"],rule:'<strong>⚖️ Tællelig mængde i flertal (gæster):</strong> Enkeltpersoner der kan tælles (en gæst, to gæster...) tager <strong>mange</strong> (ikke "meget gæster").'},{sentence:"Må jeg bede om bare ______ mælk i min kaffe?",correct:"lidt",options:["lidt","få","mange"],rule:'<strong>⚖️ Utællelig mængde (mælk):</strong> Væsker og masser er utællelige uden måleenhed. Lille mængde hedder <strong>lidt mælk</strong> (ikke "få mælk").'},{sentence:"Bussen var næsten propfuld; der var kun ______ ledige sæder.",correct:"få",options:["få","lidt","meget"],rule:'<strong>⚖️ Tællelig mængde i flertal (sæder):</strong> Sæder kan tælles (et sæde, to sæder...). Lille mængde hedder <strong>få sæder</strong> (ikke "lidt sæder").'},{sentence:"Kagen er alt for sød, fordi der er kommet for ______ sukker i.",correct:"meget",options:["meget","mange","få"],rule:'<strong>⚖️ Utællelig masse (sukker):</strong> "Sukker" er en samlet masse uden flertal. Derfor hedder det <strong>for meget sukker</strong>.'},{sentence:"Hun skrev en flot dansk stil med forbavsende ______ fejl.",correct:"få",options:["få","lidt","meget"],rule:'<strong>⚖️ Tællelig mængde i flertal (fejl):</strong> Fejl kan tælles (en fejl, flere fejl). Derfor hedder det <strong>få fejl</strong> (ikke "lidt fejl").'}];let R=0,C=0;const k=document.createElement("div");k.className="task-card",ne.appendChild(k);function he(){const e=W[R],r=R+1;k.innerHTML=`
            <div class="adj-grammar-link-box">
                <div style="display: flex; align-items: center; gap: 0.8rem;">
                    ${g("bookOpen","",{size:28})}
                    <div>
                        <div style="font-weight: 700; color: #FFFFFF; font-size: 1.05rem;">
                            ${t("adj_grammar_banner_title")}
                        </div>
                        <div style="color: #fed7aa; font-size: 0.92rem; margin-top: 0.2rem;">
                            ${t("adj_grammar_banner_desc")}
                        </div>
                    </div>
                </div>
                <button class="adj-go-grammar-btn" id="go-comparison-guide-btn">
                    ${t("adj_grammar_banner_btn")}
                </button>
            </div>

            <div class="adj-quantity-guide-box" style="background: var(--adj-surface-input, #1C0B03); border: 1.5px solid var(--adj-border, #6E3311); border-radius: 16px; padding: 1.1rem; margin: 1rem 0 1.5rem;">
                <div style="font-weight: 700; color: var(--adj-primary, #ea580c); font-size: 1.05rem; display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.6rem;">
                    ${g("scale","",{size:18})} ${t("adj_quantity_box_title")}
                </div>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 0.8rem; font-size: 0.92rem; color: #cbd5e1;">
                    <div style="background: rgba(0, 0, 0, 0.4); padding: 0.75rem 0.9rem; border-radius: 12px; border-left: 3px solid #38bdf8;">
                        <strong style="color: #38bdf8;">${t("adj_quantity_countable_title")}</strong><br>
                        ${t("adj_quantity_countable_large")}<br>
                        ${t("adj_quantity_countable_small")}
                    </div>
                    <div style="background: rgba(0, 0, 0, 0.4); padding: 0.75rem 0.9rem; border-radius: 12px; border-left: 3px solid #f59e0b;">
                        <strong style="color: #f59e0b;">${t("adj_quantity_uncountable_title")}</strong><br>
                        ${t("adj_quantity_uncountable_large")}<br>
                        ${t("adj_quantity_uncountable_small")}
                    </div>
                </div>
            </div>

            <div class="task-top-bar">
                <span class="task-counter">${t("adj_kongruens_counter").replace("{current}",r).replace("{total}",W.length)}</span>
                <span class="task-score">${t("adj_score_label")} <strong>${C}</strong></span>
            </div>
            <div class="task-prompt-box">
                <div>${u(e.sentence)}</div>
                ${p(`k${r}_sent`)}
                <div class="task-subprompt">${t("adj_kongruens_subprompt")}</div>
            </div>
            <div class="task-options-grid" id="kongruens-options"></div>
            <div id="kongruens-feedback"></div>
        `,S(k),k.querySelector("#go-comparison-guide-btn").onclick=()=>{P("adjective_comparison")};const n=k.querySelector("#kongruens-options"),d=k.querySelector("#kongruens-feedback");e.options.forEach(m=>{const o=document.createElement("button");o.className="task-opt-btn",o.textContent=m,o.onclick=()=>{n.querySelectorAll(".task-opt-btn").forEach(s=>s.disabled=!0),m===e.correct?(o.classList.add("correct"),C++,k.querySelector(".task-score strong").textContent=C,d.innerHTML=`
                        <div class="task-feedback-box correct">
                            <strong>${t("adj_correct_feedback")}</strong><br>
                            ${e.rule}
                            ${p(`k${r}_rule`)}
                            <div>
                                <a class="feedback-grammar-link" id="feedback-link-grammar">
                                    ${g("bookOpen","",{size:16})} ${t("adj_grammar_banner_btn")}
                                </a>
                            </div>
                        </div>
                    `):(o.classList.add("wrong"),n.querySelectorAll(".task-opt-btn").forEach(s=>{s.textContent===e.correct&&s.classList.add("correct")}),d.innerHTML=`
                        <div class="task-feedback-box wrong">
                            <strong>${t("adj_wrong_feedback")}</strong> ${t("adj_correct_answer_is")} <strong>${e.correct}</strong>.<br>
                            ${e.rule}
                            ${p(`k${r}_rule`)}
                            <div>
                                <a class="feedback-grammar-link" id="feedback-link-grammar">
                                    ${g("bookOpen","",{size:16})} ${t("adj_grammar_banner_btn")}
                                </a>
                            </div>
                        </div>
                    `);const l=d.querySelector("#feedback-link-grammar");l&&(l.onclick=()=>P("adjective_comparison"));const a=document.createElement("button");a.className="task-next-btn",R+1<W.length?(a.textContent=t("adj_next_kongruens"),a.onclick=()=>{R++,he()}):(a.textContent=t("adj_result_kong_btn").replace("{score}",C).replace("{total}",W.length),a.onclick=()=>{k.innerHTML=`
                            <div style="text-align:center; padding: 2rem;">
                                <div style="display: flex; justify-content: center; margin-bottom: 1rem;">
                                    ${g("trophy","",{size:56})}
                                </div>
                                <h2 style="font-size: 1.8rem; margin-bottom: 0.8rem; color: #FFFFFF;">${t("adj_kong_modal_title")}</h2>
                                <p style="font-size: 1.15rem; color: var(--adj-text-muted, #fed7aa); margin-bottom: 1.5rem;">${t("adj_kong_modal_score").replace("{score}",C).replace("{total}",W.length)}</p>
                                <div style="margin-bottom: 2rem;">
                                    <button class="adj-go-grammar-btn" id="finish-guide-link-btn" style="margin: 0 auto;">
                                        ${g("bookOpen","",{size:16})} ${t("adj_grammar_banner_btn")}
                                    </button>
                                </div>
                                <button class="task-next-btn" id="restart-kong-btn">${t("adj_retry_btn")}</button>
                            </div>
                        `,k.querySelector("#finish-guide-link-btn").onclick=()=>P("adjective_comparison"),k.querySelector("#restart-kong-btn").onclick=()=>{R=0,C=0,he()}}),d.appendChild(a)},n.appendChild(o)})}he(),y.appendChild(ne);const ae=document.createElement("div");ae.className="adj-panel",ae.dataset.panel="tab_historie";const U=[{story:"Regnen væltede ned, og manden glemte sin jakke. Han blev fuldstændig ______.",correct:"våd",options:["våd","tør","ren","lys"],explanation:"Når regnen vælter ned uden overtøj, bliver man våd."},{story:"Eleverne fejede sand og snavs ud af lokalet. Bagefter var gulvet helt ______.",correct:"rent",options:["rent","beskidt","sygt","usikkert"],explanation:"Efter en grundig fejning og vask er gulvet rent."},{story:"Drengen spiste grøntsager og drak masser af vand. Han følte sig stærk og ______.",correct:"sund",options:["sund","syg","død","mørk"],explanation:"Grøntsager og vand gør kroppen sund."},{story:"Lyset gik ud i hele opgangen, og der var ingen lamper. Trappen var helt ______.",correct:"mørk",options:["mørk","lys","våd","halv"],explanation:"Når strømmen går og der ingen lamper er, er der mørkt."},{story:"Brandmændene sørgede for, at alle kom ud af huset og stod et ______ sted på gaden.",correct:"sikkert",options:["sikkert","usikkert","beskidt","dødt"],explanation:"Brandmænd hjælper folk hen på et sikkert sted."},{story:"Bilen kørte frem over krydset, fordi lyskurven skiftede og lyste ______.",correct:"grønt",options:["grønt","rødt","mørkt","tørt"],explanation:"Biler må køre frem, når lyskurven lyser grønt."},{story:"De delte kagen lige over på midten og fik hver et ______ stykke.",correct:"halvt",options:["halvt","helt","få","sikkert"],explanation:"At dele lige over på midten giver to halve stykker."},{story:"Skiltet var skrevet med store, sorte bogstaver. Det gav en helt ______ instruktion.",correct:"klar",options:["klar","uklar","død","våd"],explanation:"Store, tydelige bogstaver giver en klar instruktion."},{story:"Det regnede kraftigt hele eftermiddagen, så der samlede sig rigtig ______ vand på vejen.",correct:"meget",options:["meget","mange","få","rent"],explanation:'Vand er en utællelig væske, så stor mængde hedder "meget vand" (ikke mange).'},{story:"Kunden havde kun en lille smule mønter i lommen og kunne kun købe ______ æbler.",correct:"få",options:["få","lidt","meget","halvt"],explanation:'Æbler er tællelige i flertal, så den lille mængde hedder "få æbler" (ikke lidt).'}];let G=0,B=0;const h=document.createElement("div");h.className="task-card",ae.appendChild(h);function _e(){const e=U[G],r=G+1;h.innerHTML=`
            <div class="task-top-bar">
                <span class="task-counter">${t("adj_situation_counter").replace("{current}",r).replace("{total}",U.length)}</span>
                <span class="task-score">${t("adj_score_label")} <strong>${B}</strong></span>
            </div>
            <div class="task-prompt-box">
                <div>"${u(e.story)}"</div>
                ${p(`h${r}_story`)}
                <div class="task-subprompt">${t("adj_story_subprompt")}</div>
            </div>
            <div class="task-options-grid" id="story-options"></div>
            <div id="story-feedback"></div>
        `,S(h);const n=h.querySelector("#story-options"),d=h.querySelector("#story-feedback");ie(e.options).forEach(m=>{const o=document.createElement("button");o.className="task-opt-btn",o.textContent=m,o.onclick=()=>{n.querySelectorAll(".task-opt-btn").forEach(a=>a.disabled=!0),m===e.correct?(o.classList.add("correct"),B++,h.querySelector(".task-score strong").textContent=B,d.innerHTML=`
                        <div class="task-feedback-box correct">
                            <strong>${t("adj_correct_feedback")}</strong> ${e.explanation}
                            ${p(`h${r}_expl`)}
                        </div>
                    `):(o.classList.add("wrong"),n.querySelectorAll(".task-opt-btn").forEach(a=>{a.textContent===e.correct&&a.classList.add("correct")}),d.innerHTML=`
                        <div class="task-feedback-box wrong">
                            <strong>${t("adj_correct_answer_is")} "${e.correct}":</strong> ${e.explanation}
                            ${p(`h${r}_expl`)}
                        </div>
                    `);const l=document.createElement("button");l.className="task-next-btn",G+1<U.length?(l.textContent=t("adj_next_situation"),l.onclick=()=>{G++,_e()}):(l.textContent=t("adj_result_story_btn").replace("{score}",B).replace("{total}",U.length),l.onclick=()=>{h.innerHTML=`
                            <div style="text-align:center; padding: 2rem;">
                                <div style="display: flex; justify-content: center; margin-bottom: 1rem;">
                                    ${g("trophy","",{size:56})}
                                </div>
                                <h2 style="font-size: 1.8rem; margin-bottom: 0.8rem; color: #FFFFFF;">${t("adj_story_modal_title")}</h2>
                                <p style="font-size: 1.15rem; color: var(--adj-text-muted, #fed7aa); margin-bottom: 2rem;">${t("adj_story_modal_score").replace("{score}",B).replace("{total}",U.length)}</p>
                                <button class="task-next-btn" id="restart-story-btn">${t("adj_retry_btn")}</button>
                            </div>
                        `,h.querySelector("#restart-story-btn").onclick=()=>{G=0,B=0,_e()}}),d.appendChild(l)},n.appendChild(o)})}_e(),y.appendChild(ae);const ze=Y&&(Y.subPath||Y.activeTab||Y.tab)||"tab_kontrast";$e(ze),xe.appendChild($)}export{Ie as renderAdjektiverTilstandeView};
