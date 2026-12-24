import{h as a,g as je,d as ye}from"./translations-bundle-YTSO-kTR.js";import{c as we,d as _e,i as Ce,k as Be,l as b,m as L}from"./index-CfYM68Hl.js";import{s as te}from"./shuffle-X2-kEKJo.js";import{r as g}from"./designSystemIcons-BbycS5p3.js";function Ne(ue,P,G={}){ue.innerHTML="",we(_e());const v=document.createElement("div");v.className="view-container adjektiver-fysik-view";const re=document.createElement("div");re.className="top-bar";const V=document.createElement("button");if(V.className="back-btn",V.innerHTML=`← ${a("back")}`,V.onclick=()=>P("top100_adjektiver"),re.appendChild(V),v.appendChild(re),Ce()){const e=_e(),t=document.createElement("div");t.className="adj-localhost-toggle-bar",t.innerHTML=`
            <div class="adj-toggle-label">
                <span class="adj-pulse-dot"></span>
                <strong>Localhost Nuance-vælger:</strong>
                <span class="adj-toggle-hint">Vælg mellem 4 mørke orange nuancer live:</span>
            </div>
            <div class="adj-toggle-buttons">
                ${Object.values(Be).map(r=>`
                    <button class="adj-nuance-btn ${r.id===e?"active":""}" 
                            data-nuance="${r.id}" 
                            title="${r.desc}">
                        ${r.name}
                    </button>
                `).join("")}
            </div>
        `,t.querySelectorAll(".adj-nuance-btn").forEach(r=>{r.onclick=()=>{const c=r.dataset.nuance;we(c),t.querySelectorAll(".adj-nuance-btn").forEach(o=>{o.classList.toggle("active",o.dataset.nuance===c)})}}),v.appendChild(t)}function ae(e){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const t=new SpeechSynthesisUtterance(e);t.lang="da-DK",t.rate=.9,window.speechSynthesis.speak(t)}const fe=document.createElement("style");fe.textContent=`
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

        .adjektiver-fysik-view {
            max-width: 1240px;
            margin: 0 auto;
            padding: 1rem 1.5rem 4rem;
            color: var(--adj-text, #FFFFFF);
            font-family: var(--vp-font-family, 'Outfit', sans-serif);
        }

        /* Localhost Nuance Toggle Bar */
        .adj-localhost-toggle-bar {
            background: var(--adj-surface-input, #1C0B03);
            border: 1.5px solid var(--adj-border, #6E3311);
            border-radius: 16px;
            padding: 0.85rem 1.2rem;
            margin-bottom: 1.8rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
            flex-wrap: wrap;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
        }
        .adj-toggle-label {
            display: flex;
            align-items: center;
            gap: 0.6rem;
            font-size: 0.92rem;
            color: #FFFFFF;
        }
        .adj-pulse-dot {
            width: 10px;
            height: 10px;
            border-radius: 50%;
            background: var(--adj-primary, #ea580c);
            box-shadow: 0 0 10px var(--adj-primary, #ea580c);
            display: inline-block;
            animation: adjPulse 1.8s infinite ease-in-out;
        }
        @keyframes adjPulse {
            0%, 100% { opacity: 0.6; transform: scale(1); }
            50% { opacity: 1; transform: scale(1.3); }
        }
        .adj-toggle-hint {
            color: var(--adj-text-muted, #fed7aa);
            font-size: 0.85rem;
        }
        .adj-toggle-buttons {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            flex-wrap: wrap;
        }
        .adj-nuance-btn {
            background: rgba(255, 255, 255, 0.05);
            border: 1.5px solid var(--adj-border, #6E3311);
            color: var(--adj-text-muted, #fed7aa);
            padding: 0.45rem 0.9rem;
            border-radius: 9999px;
            font-weight: 700;
            font-size: 0.84rem;
            cursor: pointer;
            transition: all 0.2s ease;
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
        }
        .adj-nuance-btn:hover {
            color: #FFFFFF;
            background: var(--adj-surface-hover, #48230D);
            border-color: var(--adj-primary, #ea580c);
            transform: translateY(-1px);
        }
        .adj-nuance-btn.active {
            background: var(--adj-primary, #ea580c);
            color: #FFFFFF;
            border-color: var(--adj-border-focus, #fb923c);
            box-shadow: 0 0 12px rgba(234, 88, 12, 0.5);
            font-weight: 800;
        }

        /* Top Bar & Back Button */
        .adjektiver-fysik-view .top-bar {
            margin-bottom: 1.2rem;
        }
        .adjektiver-fysik-view .back-btn {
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
        .adjektiver-fysik-view .back-btn:hover {
            background: var(--adj-surface-hover, #48230D);
            border-color: var(--adj-primary, #ea580c);
        }

        /* Hero Header: Ren hvid tekst uden forstyrrende gradient-fill */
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

        /* Tab 1: Split-Screen Contrast Canvas */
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
            background: rgba(20, 8, 3, 0.88);
            backdrop-filter: blur(8px);
            padding: 0.35rem 0.85rem;
            border-radius: 20px;
            font-size: 0.85rem;
            font-weight: 700;
            border: 1px solid var(--adj-border, #6E3311);
            pointer-events: none;
            color: var(--adj-text-muted, #fed7aa);
        }
        .stage-half-header.warm { color: #f59e0b; border-color: rgba(245, 158, 11, 0.4); }
        .stage-half-header.cool { color: #38bdf8; border-color: rgba(56, 189, 248, 0.4); }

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
            background: var(--adj-primary, #ea580c);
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
            background: var(--adj-primary-hover, #f97316);
            box-shadow: 0 0 18px rgba(234, 88, 12, 0.8);
        }
        .adj-hotspot.active {
            background: #22c55e !important;
            border-color: white !important;
            transform: translate(-50%, -50%) scale(1.3);
            box-shadow: 0 0 25px rgba(34, 197, 94, 0.9);
            z-index: 8;
        }
        .adj-hotspot.partner-active {
            background: #38bdf8 !important;
            border-color: white !important;
            transform: translate(-50%, -50%) scale(1.2);
            box-shadow: 0 0 20px rgba(56, 189, 248, 0.8);
            animation: pulseBlue 1.6s infinite ease-in-out;
            z-index: 7;
        }
        @keyframes pulseBlue {
            0%, 100% { box-shadow: 0 0 10px rgba(56, 189, 248, 0.6); }
            50% { box-shadow: 0 0 24px rgba(56, 189, 248, 1); }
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
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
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
            border-bottom: 1px solid var(--adj-border, #6E3311);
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
            background: rgba(234, 88, 12, 0.15);
            border: 1px solid var(--adj-primary, #ea580c);
            color: var(--adj-border-focus, #fb923c);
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
            background: rgba(234, 88, 12, 0.25);
            transform: translateY(-2px);
        }

        .adj-congruence-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 1rem;
        }
        .adj-congruence-box {
            background: var(--adj-surface-input, #1C0B03);
            border: 1px solid var(--adj-border, #6E3311);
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
            color: var(--adj-border-focus, #fb923c);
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
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
            color: #FFFFFF;
        }
        .task-top-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.5rem;
            border-bottom: 1px solid var(--adj-border, #6E3311);
            padding-bottom: 1rem;
        }
        .task-counter {
            font-size: 0.95rem;
            font-weight: 800;
            color: var(--adj-border-focus, #fb923c);
        }
        .task-score {
            font-size: 0.95rem;
            color: var(--adj-text-muted, #fed7aa);
            font-weight: 700;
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
            color: var(--adj-border-focus, #fb923c);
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
            font-weight: 800;
            font-size: 1rem;
            cursor: pointer;
            margin-top: 1.5rem;
            display: inline-block;
            transition: all 0.2s ease;
            box-shadow: 0 4px 14px rgba(234, 88, 12, 0.4);
        }
        .task-next-btn:hover {
            background: var(--adj-primary-hover, #f97316);
            box-shadow: 0 6px 18px rgba(234, 88, 12, 0.55);
            transform: translateY(-2px);
        }
        .task-secondary-btn {
            background: var(--adj-surface-hover, #48230D);
            border: 1.5px solid var(--adj-border, #6E3311);
            color: #FFFFFF;
            padding: 0.85rem 1.8rem;
            border-radius: 12px;
            font-weight: 700;
            font-size: 1rem;
            cursor: pointer;
            margin-top: 1.5rem;
            display: inline-block;
            transition: all 0.2s ease;
        }
        .task-secondary-btn:hover {
            background: var(--adj-border, #6E3311);
            transform: translateY(-2px);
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
            color: var(--adj-border-focus, #fb923c);
            font-weight: 700;
            margin-top: 0.6rem;
            text-decoration: underline;
            cursor: pointer;
        }
        .feedback-grammar-link:hover {
            color: #fed7aa;
        }

        /* Tab 4: Barometret Specific Styles */
        .barometer-container {
            margin: 1.5rem 0;
            display: flex;
            flex-direction: column;
            gap: 1.2rem;
        }
        .barometer-track {
            display: flex;
            align-items: center;
            justify-content: space-between;
            background: var(--adj-surface-input, #1C0B03);
            border: 2px dashed var(--adj-border, #6E3311);
            padding: 1.2rem;
            border-radius: 16px;
            min-height: 85px;
            gap: 0.8rem;
            overflow-x: auto;
            box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.4);
        }
        .barometer-slot {
            flex: 1;
            min-width: 125px;
            height: 64px;
            border: 2px solid var(--adj-border, #6E3311);
            background: rgba(255, 255, 255, 0.04);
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
            user-select: none;
        }
        .barometer-slot:hover {
            border-color: var(--adj-primary, #ea580c);
            background: var(--adj-surface-hover, #48230D);
        }
        .barometer-slot.filled {
            border-color: var(--adj-border-focus, #fb923c);
            background: linear-gradient(135deg, var(--adj-primary, #ea580c) 0%, #c2410c 100%);
            color: #FFFFFF;
            font-weight: 800;
            font-size: 1.05rem;
            box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
            text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
        }
        .barometer-pool {
            display: flex;
            flex-wrap: wrap;
            gap: 0.8rem;
            justify-content: center;
            margin: 1.4rem 0;
        }
        .barometer-chip {
            background: var(--adj-surface-input, #1C0B03);
            border: 2px solid var(--adj-primary, #ea580c);
            color: #FFFFFF;
            padding: 0.75rem 1.4rem;
            border-radius: 20px;
            font-weight: 800;
            font-size: 1.05rem;
            cursor: pointer;
            transition: all 0.2s ease;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        }
        .barometer-chip:hover:not(.used) {
            transform: scale(1.06) translateY(-2px);
            background: var(--adj-primary, #ea580c);
            color: #FFFFFF;
            box-shadow: 0 6px 18px rgba(234, 88, 12, 0.45);
        }
        .barometer-chip.used {
            opacity: 0.25;
            pointer-events: none;
            border-color: var(--adj-border, #6E3311);
            transform: none;
        }
        .scale-indicators {
            display: flex;
            justify-content: space-between;
            font-size: 0.9rem;
            font-weight: 800;
            color: var(--adj-text-muted, #fed7aa);
            text-transform: uppercase;
            letter-spacing: 0.5px;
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
            .view-container.adjektiver-fysik-view {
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
    `,v.appendChild(fe);const oe=document.createElement("div");oe.className="adj-hero-header",oe.innerHTML=`
        <h1>${a("top100_adj_f1_title")}</h1>
        <p>${a("top100_adj_f1_desc")}</p>
    `,v.appendChild(oe);const I=document.createElement("div");I.className="adj-tabs-nav";const Fe=[{id:"tab_kontrast",label:a("adj_tab_1"),icon:g("eye","",{size:18})},{id:"tab_antonym",label:a("adj_tab_2"),icon:g("compare","",{size:18})},{id:"tab_synonym",label:a("adj_tab_3"),icon:g("refresh","",{size:18})},{id:"tab_barometer",label:a("adj_tab_4"),icon:g("thermometer","",{size:18})},{id:"tab_kongruens",label:a("adj_tab_5"),icon:g("puzzle","",{size:18})},{id:"tab_historie",label:a("adj_tab_6"),icon:g("bookOpen","",{size:18})}];let ke="tab_kontrast";Fe.forEach(e=>{const t=document.createElement("button");t.className=`adj-tab-btn ${e.id===ke?"active":""}`,t.dataset.tab=e.id,t.innerHTML=`<span class="adj-tab-icon">${e.icon}</span> <span>${e.label}</span>`,t.onclick=()=>ve(e.id),I.appendChild(t)}),v.appendChild(I);const h=document.createElement("div");v.appendChild(h);function ve(e){ke=e;const t=je();history.pushState(null,"","#/"+t+"/adjektiver_fysik/"+e),I.querySelectorAll(".adj-tab-btn").forEach(r=>{r.classList.toggle("active",r.dataset.tab===e)}),h.querySelectorAll(".adj-panel").forEach(r=>{r.classList.toggle("active",r.dataset.panel===e)})}const he=[{id:"par_1",wordA:{word:"stor",side:"left",x:82,y:86,itemLabel:"Stor taske",faelles:"en stor taske",intet:"et stort hus",flertal:"de store tasker",context:"Manden bærer en stor taske."},wordB:{word:"lille",side:"right",x:51,y:49,itemLabel:"Lille taske",faelles:"en lille taske",intet:"et lille hus",flertal:"de små huse (bemærk: små!)",context:"Pigen har en lille taske."}},{id:"par_2",wordA:{word:"lang",side:"left",x:67,y:39,itemLabel:"Lang vej",faelles:"en lang vej",intet:"et langt brev",flertal:"de lange veje",context:"Det er en lang vej til skolen."},wordB:{word:"kort",side:"right",x:48,y:22,itemLabel:"Kort pause",faelles:"en kort tur",intet:"et kort brev",flertal:"de korte ture",context:"De holder en kort pause på arbejdet."}},{id:"par_3",wordA:{word:"høj",side:"left",x:12,y:34,itemLabel:"Høj mand",faelles:"en høj mand",intet:"et højt træ",flertal:"de høje træer",context:"Læreren i klassen er en høj mand."},wordB:{word:"lav",side:"right",x:43,y:86,itemLabel:"Lav stol",faelles:"en lav stol",intet:"et lavt bord",flertal:"de lave stole",context:"Barnet sidder på en lav stol."}},{id:"par_4",wordA:{word:"bred",side:"left",x:25,y:58,itemLabel:"Bred vej",faelles:"en bred vej",intet:"et bredt bord",flertal:"de brede veje",context:"Bilen kører på en bred vej."},wordB:{word:"smal",side:"right",x:65,y:83,itemLabel:"Smal dør",faelles:"en smal dør",intet:"et smalt vindue",flertal:"de smalle døre",context:"Det er en meget smal dør."}},{id:"par_5",wordA:{word:"tung",side:"right",x:59,y:65,itemLabel:"Tung taske",faelles:"en tung taske",intet:"et tungt bord",flertal:"de tunge tasker",context:"Tasken med bøger er meget tung."},wordB:{word:"let",side:"left",x:49,y:11,itemLabel:"Let pose",faelles:"en let pose",intet:"et let arbejde",flertal:"de lette poser",context:"Posen med brød er let at bære."}},{id:"par_6",wordA:{word:"varm",side:"left",x:64,y:67,itemLabel:"Varm kaffe",faelles:"en varm kop kaffe",intet:"et varmt brød",flertal:"de varme kopper",context:"Kaffen i koppen er dejlig varm."},wordB:{word:"kold",side:"right",x:10,y:53,itemLabel:"Koldt vand",faelles:"en kold mælk",intet:"et koldt glas vand",flertal:"de kolde dage",context:"Vandet i glasset er koldt."}},{id:"par_7",wordA:{word:"hård",side:"right",x:32,y:69,itemLabel:"Hård stol",faelles:"en hård stol",intet:"et hårdt bord",flertal:"de hårde stole",context:"Stolen af træ er hård at sidde på."},wordB:{word:"blød",side:"left",x:52,y:63,itemLabel:"Blød seng",faelles:"en blød seng",intet:"et blødt stykke tøj",flertal:"de bløde senge",context:"Sengen i soveværelset er dejlig blød."}},{id:"par_8",wordA:{word:"fast",side:"right",x:89,y:81,itemLabel:"Fast arbejde",faelles:"en fast dør",intet:"et fast arbejde",flertal:"de faste stole",context:"Manden har et fast arbejde."},wordB:{word:"løs",side:"left",x:12,y:80,itemLabel:"Løs sko",faelles:"en løs sko",intet:"et løst stykke tøj",flertal:"de løse sko",context:"Skoen er for stor, så den er løs."}},{id:"par_9",wordA:{word:"fuld",side:"left",x:70,y:65,itemLabel:"Fuld bus",faelles:"en fuld bus",intet:"et fuldt glas",flertal:"de fulde busser",context:"Bussen til byen er helt fuld."},wordB:{word:"tom",side:"right",x:91,y:16,itemLabel:"Tom kop",faelles:"en tom taske",intet:"et tomt glas",flertal:"de tomme kopper",context:"Koppen er tom, fordi hun har drukket kaffen."}},{id:"par_10",wordA:{word:"åben",side:"left",x:83,y:46,itemLabel:"Åben dør",faelles:"en åben dør",intet:"et åbent vindue",flertal:"de åbne butikker",context:"Døren til huset er åben."},wordB:{word:"lukket",side:"right",x:65,y:29,itemLabel:"Lukket butik",faelles:"en lukket butik",intet:"et lukket vindue",flertal:"de lukkede døre",context:"Butikken er lukket om aftenen."}}],ne={};he.forEach(e=>{ne[e.wordA.word]={me:e.wordA,other:e.wordB,pairId:e.id},ne[e.wordB.word]={me:e.wordB,other:e.wordA,pairId:e.id}});const C=document.createElement("div");C.className="adj-panel active",C.dataset.panel="tab_kontrast";const R=document.createElement("div");R.className="contrast-canvas-card";const W=document.createElement("div");W.className="contrast-control-bar";const se=document.createElement("div");se.className="contrast-instruction",se.innerHTML=`<em>${a("adj_click_hotspot_hint")}</em>`,W.appendChild(se);const y=document.createElement("button");y.className="pure-toggle-btn",y.innerHTML=`<span>${g("image","",{size:16})}</span> <span>${a("adj_pure_label")}</span> <strong id="pure-status-label">${a("adj_status_off")}</strong>`;let B=!1;y.onclick=()=>{B=!B,w.classList.toggle("pure-mode",B),y.classList.toggle("active",B),y.querySelector("#pure-status-label").textContent=B?a("adj_status_on"):a("adj_status_off")},W.appendChild(y),R.appendChild(W);const w=document.createElement("div");w.className="contrast-split-stage";const S=document.createElement("div");S.className="stage-half",S.innerHTML=`
        <div class="stage-half-header warm">${a("adj_f1_stage_warm")}</div>
        <img src="assets/adjektiver_fysik_venstre.jpg" alt="Det lune og bløde hjem" />
    `;const z=document.createElement("div");z.className="stage-half",z.innerHTML=`
        <div class="stage-half-header cool">${a("adj_f1_stage_cool")}</div>
        <img src="assets/adjektiver_fysik_hoejre.jpg" alt="Det kølige og faste værksted" />
    `,w.appendChild(S),w.appendChild(z),R.appendChild(w),C.appendChild(R);const x=document.createElement("div");x.className="adj-detail-card",x.style.display="none",C.appendChild(x);function de(e){const t=ne[e];if(!t)return;ae(t.me.word),w.querySelectorAll(".adj-hotspot").forEach(d=>{d.classList.remove("active","partner-active"),d.dataset.word===t.me.word?d.classList.add("active"):d.dataset.word===t.other.word&&d.classList.add("partner-active")});const r=je(),c=ye[t.me.word]?.[r]||(r!=="da"?ye[t.me.word]?.en:null),o=c?.meaning,s=c?.sentence;x.style.display="flex",x.innerHTML=`
            <div class="adj-detail-header">
                <div class="adj-title-group">
                    <span class="adj-main-word">${t.me.word}</span>
                    ${o?`<span class="adj-trans-meaning" style="font-size: 1.15rem; color: #cbd5e1; font-weight: 600; margin-left: 0.6rem;">(${o})</span>`:""}
                    <button class="adj-tts-btn" id="card-tts-btn">${g("volume","",{size:16})} <span>${a("adj_listen_pronunciation")}</span></button>
                    <span style="color: #94a3b8; font-size: 0.95rem; margin-left: 0.5rem;">(${t.me.itemLabel})</span>
                </div>
                <div class="adj-modpol-pill" id="card-swap-btn" title="Klik for at se modpolen">
                    <span>${a("adj_modpol_label")}</span>
                    <strong>${t.other.word}</strong>
                    <span>➔</span>
                </div>
            </div>

            <div class="adj-congruence-grid">
                <div class="adj-congruence-box">
                    <div class="adj-congruence-label">${a("adj_faelles_label")}</div>
                    <div class="adj-congruence-val">${b(t.me.faelles)}</div>
                </div>
                <div class="adj-congruence-box">
                    <div class="adj-congruence-label">${a("adj_intet_label")}</div>
                    <div class="adj-congruence-val"><mark>${b(t.me.intet)}</mark></div>
                </div>
                <div class="adj-congruence-box">
                    <div class="adj-congruence-label">${a("adj_flertal_label")}</div>
                    <div class="adj-congruence-val">${b(t.me.flertal)}</div>
                </div>
            </div>

            <div class="adj-example-box">
                <strong>${a("adj_example_sentence")}</strong><br>
                "${b(t.me.context)}"
                ${s?`<div class="adj-trans-sentence" style="font-size: 0.95rem; color: #94a3b8; font-style: italic; margin-top: 0.35rem;">"${s}"</div>`:""}
            </div>
        `,L(x),x.querySelector("#card-tts-btn").onclick=()=>ae(t.me.word),x.querySelector("#card-swap-btn").onclick=()=>de(t.other.word)}he.forEach(e=>{const t=document.createElement("div");t.className="adj-hotspot",t.style.left=`${e.wordA.x}%`,t.style.top=`${e.wordA.y}%`,t.textContent="●",t.title=`${e.wordA.word} ➔ Modpol: ${e.wordB.word}`,t.dataset.word=e.wordA.word,t.onclick=()=>de(e.wordA.word),(e.wordA.side==="left"?S:z).appendChild(t);const r=document.createElement("div");r.className="adj-hotspot",r.style.left=`${e.wordB.x}%`,r.style.top=`${e.wordB.y}%`,r.textContent="●",r.title=`${e.wordB.word} ➔ Modpol: ${e.wordA.word}`,r.dataset.word=e.wordB.word,r.onclick=()=>de(e.wordB.word),(e.wordB.side==="left"?S:z).appendChild(r)}),h.appendChild(C);const U=document.createElement("div");U.className="adj-panel",U.dataset.panel="tab_antonym";const H=[{stimulus:"Kaffen i koppen er meget <strong>VARM</strong>.",question:"Hvad er vandet med isterninger i glasset?",targetWord:"varm",correct:"kold",options:["kold","hård","blød","lun"],wrongExplanation:"Hård og blød handler om overfladen på en stol. Til temperatur hedder det kold!",congruenceBonus:"En <strong>varm</strong> kop kaffe ↔ Et <strong>koldt</strong> glas vand."},{stimulus:"Manden bærer en taske med 20 bøger. Den er meget <strong>TUNG</strong>.",question:"Hvad er posen med ét brød?",targetWord:"tung",correct:"let",options:["let","lille","løs","lav"],wrongExplanation:"Når det gælder vægt og kilo, er modpolen til tung altid let!",congruenceBonus:"En <strong>tung</strong> taske ↔ En <strong>let</strong> pose."},{stimulus:"Stolen af træ er <strong>HÅRD</strong> at sidde på.",question:"Hvad er sengen at sove i?",targetWord:"hård",correct:"blød",options:["blød","varm","let","fast"],wrongExplanation:"Varm handler om temperatur. Når vi mærker på en stol eller seng, er modpolen blød!",congruenceBonus:"En <strong>hård</strong> stol ↔ En <strong>blød</strong> seng."},{stimulus:"Familien bor i et <strong>STORT</strong> hus med mange værelser.",question:"Hvad er et hus med kun ét lille værelse?",targetWord:"stor",correct:"lille",options:["lille","kort","smal","lav"],wrongExplanation:"Kort er tid, og smal er bredde. Modpolen til stor er lille!",congruenceBonus:"Et <strong>stort</strong> hus ↔ Et <strong>lille</strong> hus (og de små børn)."},{stimulus:"Døren til butikken er <strong>ÅBEN</strong>.",question:"Hvad er døren, når butikken lukker om aftenen?",targetWord:"åben",correct:"lukket",options:["lukket","tom","fast","smal"],wrongExplanation:"En dør eller et vindue er enten åbent eller lukket!",congruenceBonus:"En <strong>åben</strong> dør ↔ En <strong>lukket</strong> dør (et åbent vindue ↔ et lukket vindue)."},{stimulus:"Bussen er helt <strong>FULD</strong> af mennesker klokken 8.",question:"Hvad er bussen, når der ikke er nogen mennesker?",targetWord:"fuld",correct:"tom",options:["tom","løs","let","kort"],wrongExplanation:"Når en bus eller et glas ikke har noget indhold, er den tom!",congruenceBonus:"En <strong>fuld</strong> bus ↔ En <strong>tom</strong> bus (et fuldt glas ↔ et tomt glas)."},{stimulus:"Vejen til byen er meget <strong>LANG</strong>.",question:"Hvad er en pause på to minutter?",targetWord:"lang",correct:"kort",options:["kort","lille","smal","lav"],wrongExplanation:"Om tid og vej er modpolen til lang altid kort!",congruenceBonus:"En <strong>lang</strong> vej ↔ En <strong>kort</strong> pause (en kort tur)."},{stimulus:"Læreren i klassen er en meget <strong>HØJ</strong> mand.",question:"Hvad er det lille barn på fire år?",targetWord:"høj",correct:"lav",options:["lav","kort","lille","blød"],wrongExplanation:"Når vi måler højden på en person eller et bord, er modpolen lav!",congruenceBonus:"En <strong>høj</strong> mand ↔ En <strong>lav</strong> mand (et højt bord ↔ et lavt bord)."},{stimulus:"Bilen kører på en <strong>BRED</strong> vej.",question:"Hvad er stien, hvor to cykler ikke kan køre ved siden af hinanden?",targetWord:"bred",correct:"smal",options:["smal","kort","lav","lille"],wrongExplanation:"Når vi taler om vejens bredde, hedder modpolerne bred og smal!",congruenceBonus:"En <strong>bred</strong> vej ↔ En <strong>smal</strong> vej (en bred seng ↔ en smal seng)."},{stimulus:"Døren er låst og sidder helt <strong>FAST</strong>.",question:"Hvad er skoen, hvis den er lige ved at falde af?",targetWord:"fast",correct:"løs",options:["løs","blød","let","åben"],wrongExplanation:"Når en sko eller en dør ikke sidder fast, er den løs!",congruenceBonus:"En <strong>fast</strong> dør ↔ En <strong>løs</strong> sko."}];let T=0,_=0;const u=document.createElement("div");u.className="task-card",U.appendChild(u);function ie(){const e=H[T];u.innerHTML=`
            <div class="task-top-bar">
                <span class="task-counter">Duel ${T+1} af ${H.length}</span>
                <span class="task-score">Point: <strong>${_}</strong></span>
            </div>
            <div class="task-prompt-box">
                ${b(e.stimulus)}
                <div class="task-subprompt">${b(e.question)}</div>
            </div>
            <div class="task-options-grid" id="duel-options"></div>
            <div id="duel-feedback"></div>
        `,L(u);const t=u.querySelector("#duel-options"),r=u.querySelector("#duel-feedback");te(e.options).forEach(o=>{const s=document.createElement("button");s.className="task-opt-btn",s.textContent=o,s.onclick=()=>{t.querySelectorAll(".task-opt-btn").forEach(l=>l.disabled=!0),o===e.correct?(s.classList.add("correct"),_++,u.querySelector(".task-score strong").textContent=_,ae(e.correct.split(" ")[0]),r.innerHTML=`
                        <div class="task-feedback-box correct">
                            <strong>Rigtigt!</strong> Modpolen til <em>${e.targetWord}</em> er <strong>${e.correct}</strong>.<br>
                            <span style="display:inline-block; margin-top:0.5rem; color:#f8fafc;"><strong>Sætnings-par:</strong> ${b(e.congruenceBonus)}</span>
                        </div>
                    `):(s.classList.add("wrong"),t.querySelectorAll(".task-opt-btn").forEach(l=>{l.textContent===e.correct&&l.classList.add("correct")}),r.innerHTML=`
                        <div class="task-feedback-box wrong">
                            <strong>Ikke helt:</strong> ${e.wrongExplanation}<br>
                            Det rigtige svar er <strong>${e.correct}</strong>.
                        </div>
                    `),L(r);const n=document.createElement("button");n.className="task-next-btn",T+1<H.length?(n.textContent="Næste duel ➔",n.onclick=()=>{T++,ie()}):(n.textContent=`Se resultat (${_}/${H.length})`,n.onclick=()=>{u.innerHTML=`
                            <div style="text-align:center; padding: 2rem;">
                                <div style="margin-bottom: 1rem; color: #f59e0b;">${g("trophy","",{size:56})}</div>
                                <h2 style="font-size: 1.8rem; margin-bottom: 0.8rem; color: #f8fafc;">Flot klaret i Antonym-duellen!</h2>
                                <p style="font-size: 1.15rem; color: #94a3b8; margin-bottom: 2rem;">Du fik <strong>${_}</strong> ud af <strong>${H.length}</strong> rigtige modpoler.</p>
                                <button class="task-next-btn" id="restart-duel-btn">Prøv igen</button>
                            </div>
                        `,u.querySelector("#restart-duel-btn").onclick=()=>{T=0,_=0,ie()}}),r.appendChild(n)},t.appendChild(s)})}ie(),h.appendChild(U);const Y=document.createElement("div");Y.className="adj-panel",Y.dataset.panel="tab_synonym";const N=[{word:"hurtig",sentence:"Manden cykler meget <strong>HURTIGT</strong> på vejen.",question:"Hvilket ord betyder næsten det samme som hurtig?",correct:"kvik / rap",options:["kvik / rap","stille","tung","langsom"],explanation:'"Kvik" og "rap" bruges om nogen, der bevæger sig eller tænker hurtigt.'},{word:"kold",sentence:"Vandet i glasset er meget <strong>KOLDT</strong>.",question:"Hvilket ord betyder næsten det samme?",correct:"kølig / iskold",options:["kølig / iskold","våd","blød","varm"],explanation:'"Kølig" er let kold, og "iskold" er meget kold.'},{word:"hård",sentence:"Stolen af træ er alt for <strong>HÅRD</strong> at sidde på.",question:"Hvilket ord betyder næsten det samme?",correct:"fast / stiv",options:["fast / stiv","tung","rund","skarp"],explanation:'En "fast" eller "stiv" stol giver sig ikke, når man sidder på den.'},{word:"blød",sentence:"Katten sover i en dejlig <strong>BLØD</strong> seng.",question:"Hvilket ord beskriver noget rart og blødt?",correct:"vamset / behagelig",options:["vamset / behagelig","varm","løs","let"],explanation:'"Vamset" bruges om bløde trøjer, tæpper og senge.'},{word:"stor",sentence:"Familien bor i et <strong>STORT</strong> hus.",question:"Hvilket ord betyder næsten det samme som stor?",correct:"rummelig / kæmpe",options:["rummelig / kæmpe","bred","høj","tung"],explanation:'Et "rummeligt" hus har masser af plads og store værelser.'},{word:"lille",sentence:"De holder en <strong>LILLE</strong> pause fra arbejdet.",question:"Hvilket ord betyder næsten det samme som en lille pause?",correct:"kort / beskeden",options:["kort / beskeden","smal","lav","stille"],explanation:'En "kort" pause varer kun få minutter.'},{word:"tung",sentence:"Manden bærer et meget <strong>TUNGT</strong> bord.",question:"Hvilket ord betyder det samme om vægten?",correct:"massiv / vægtig",options:["massiv / vægtig","hård","stor","mørk"],explanation:'Et "massivt" bord af træ vejer mange kilo.'},{word:"let",sentence:"Barnet bærer en pose, som kun vejer lidt – posen er <strong>LET</strong>.",question:"Hvilket udtryk betyder næsten det samme?",correct:"fjerlet / luftig",options:["fjerlet / luftig","tynd","hurtig","løs"],explanation:'"Fjerlet" betyder, at det næsten intet vejer (som en fjer).'},{word:"fuld",sentence:"Bussen til byen er helt <strong>FULD</strong> af mennesker.",question:"Hvilket ord bruges tit i hverdagen?",correct:"proppet / overfyldt",options:["proppet / overfyldt","tung","bred","hel"],explanation:'Man siger tit: "Bussen var helt proppet med mennesker!"'},{word:"tom",sentence:"Gaden og byen var helt <strong>TOM</strong> om natten.",question:"Hvilket ord betyder det samme som en tom gade?",correct:"øde / forladt",options:["øde / forladt","ren","stille","åben"],explanation:'En "øde" by har ingen mennesker på gaden.'}];let q=0,F=0;const f=document.createElement("div");f.className="task-card",Y.appendChild(f);function le(){const e=N[q];f.innerHTML=`
            <div class="task-top-bar">
                <span class="task-counter">Nuance ${q+1} af ${N.length}</span>
                <span class="task-score">Point: <strong>${F}</strong></span>
            </div>
            <div class="task-prompt-box">
                ${b(e.sentence)}
                <div class="task-subprompt">${b(e.question)}</div>
            </div>
            <div class="task-options-grid" id="synonym-options"></div>
            <div id="synonym-feedback"></div>
        `,L(f);const t=f.querySelector("#synonym-options"),r=f.querySelector("#synonym-feedback");te(e.options).forEach(o=>{const s=document.createElement("button");s.className="task-opt-btn",s.textContent=o,s.onclick=()=>{t.querySelectorAll(".task-opt-btn").forEach(l=>l.disabled=!0),o===e.correct?(s.classList.add("correct"),F++,f.querySelector(".task-score strong").textContent=F,r.innerHTML=`
                        <div class="task-feedback-box correct">
                            <strong>Rigtigt!</strong> ${e.explanation}
                        </div>
                    `):(s.classList.add("wrong"),t.querySelectorAll(".task-opt-btn").forEach(l=>{l.textContent===e.correct&&l.classList.add("correct")}),r.innerHTML=`
                        <div class="task-feedback-box wrong">
                            <strong>Svaret er:</strong> ${e.correct}.<br>${e.explanation}
                        </div>
                    `);const n=document.createElement("button");n.className="task-next-btn",q+1<N.length?(n.textContent="Næste nuance ➔",n.onclick=()=>{q++,le()}):(n.textContent=`Afslut synonymer (${F}/${N.length})`,n.onclick=()=>{f.innerHTML=`
                            <div style="text-align:center; padding: 2rem;">
                                <div style="margin-bottom: 1rem; color: #f59e0b;">${g("trophy","",{size:56})}</div>
                                <h2 style="font-size: 1.8rem; margin-bottom: 0.8rem; color: #f8fafc;">Godt ordforråd!</h2>
                                <p style="font-size: 1.15rem; color: #94a3b8; margin-bottom: 2rem;">Du fik <strong>${F}</strong> ud af <strong>${N.length}</strong> rigtige nuancer.</p>
                                <button class="task-next-btn" id="restart-syn-btn">Prøv igen</button>
                            </div>
                        `,f.querySelector("#restart-syn-btn").onclick=()=>{q=0,F=0,le()}}),r.appendChild(n)},t.appendChild(s)})}le(),h.appendChild(Y);const J=document.createElement("div");J.className="adj-panel",J.dataset.panel="tab_barometer";const ce=[{id:"f1_s1",title:"Skala 1: Temperatur",desc:"Arranger ordene efter temperatur fra koldest til varmest:",lowLabel:"🥶 Koldest",highLabel:"🔥 Varmest",correctOrder:["iskold","kold","lun","varm","kogende"]},{id:"f1_s2",title:"Skala 2: Størrelse",desc:"Arranger ordene efter størrelse fra mindst til størst:",lowLabel:"Mindst",highLabel:"Størst",correctOrder:["lillebitte","lille","mellemstor","stor","enorm"]},{id:"f1_s3",title:"Skala 3: Vægt",desc:"Arranger ordene fra lettest til tungest:",lowLabel:"Lettest",highLabel:"Tungest",correctOrder:["fjerlet","let","tung","blytung"]},{id:"f1_s4",title:"Skala 4: Hårdhed og tekstur",desc:"Arranger ordene fra blødest til hårdest:",lowLabel:"Blødest",highLabel:"Hårdest",correctOrder:["fløjlsblød","blød","fast","stenhård"]},{id:"f1_s5",title:"Skala 5: Rumindhold",desc:"Arranger ordene fra tomt til fuldt:",lowLabel:"Helt tomt",highLabel:"Helt fyldt",correctOrder:["helt tom","halvtom","halvfuld","propfuld"]},{id:"f1_s6",title:"Skala 6: Længde og varighed",desc:"Arranger ordene fra kortest til længst:",lowLabel:"Kortest",highLabel:"Længst",correctOrder:["ultrakort","kort","lang","uendelig lang"]}];let A=0;const j=document.createElement("div");j.className="task-card",J.appendChild(j);function me(){const e=ce[A],t=e.correctOrder.length;let r=[],c=te(e.correctOrder);const o=a(`adj_baro_${e.id}_title`)||e.title,s=a(`adj_baro_${e.id}_desc`)||e.desc,d=a(`adj_baro_${e.id}_low`)||e.lowLabel,n=a(`adj_baro_${e.id}_high`)||e.highLabel;j.innerHTML=`
            <div class="task-top-bar">
                <span class="task-counter">${a("adj_baro_counter").replace("{current}",A+1).replace("{total}",ce.length)}</span>
                <span class="task-score">${o}</span>
            </div>
            <div class="task-prompt-box">
                <div style="font-size:1.3rem; font-weight:700; margin-bottom:0.4rem;">${o}</div>
                <div class="task-subprompt">${s}</div>
            </div>

            <div class="scale-indicators">
                <span>1. ${d}</span>
                <span>${t}. ${n}</span>
            </div>

            <div class="barometer-track" id="barometer-slots"></div>

            <div class="barometer-pool" id="barometer-chips"></div>

            <div style="display:flex; justify-content:center; gap:1rem; margin-top:1.5rem; flex-wrap:wrap;">
                <button class="task-secondary-btn" id="reset-scale-btn">${a("adj_baro_reset_btn")}</button>
                <button class="task-next-btn" id="check-scale-btn" disabled>${a("adj_baro_check_btn")}</button>
            </div>
            <div id="barometer-feedback" style="margin-top:1.2rem;"></div>
        `;const l=j.querySelector("#barometer-slots"),xe=j.querySelector("#barometer-chips"),be=j.querySelector("#check-scale-btn"),$e=j.querySelector("#reset-scale-btn"),Z=j.querySelector("#barometer-feedback");function ee(){l.innerHTML="";for(let m=0;m<t;m++){const i=document.createElement("div");i.className=`barometer-slot ${r[m]?"filled":""}`,i.textContent=r[m]?`${m+1}. ${r[m]}`:a("adj_baro_step").replace("{n}",m+1),r[m]&&(i.title=a("adj_baro_remove_tooltip"),i.onclick=()=>{r.splice(m,1),ee()}),l.appendChild(i)}xe.innerHTML="",c.forEach(m=>{const i=document.createElement("button");i.className=`barometer-chip ${r.includes(m)?"used":""}`,i.textContent=m,i.onclick=()=>{r.length<t&&!r.includes(m)&&(r.push(m),ee())},xe.appendChild(i)}),be.disabled=r.length!==t}$e.onclick=()=>{r=[],Z.innerHTML="",ee()},be.onclick=()=>{if(r.every((i,Le)=>i===e.correctOrder[Le])){Z.innerHTML=`
                    <div class="task-feedback-box correct">
                        <strong>${a("adj_baro_success")}</strong><br>
                        <em>${e.correctOrder.join(" ➔ ")}</em>
                    </div>
                `,be.style.display="none";const i=document.createElement("button");i.className="task-next-btn",A+1<ce.length?(i.textContent=a("adj_baro_next_btn"),i.onclick=()=>{A++,me()}):(i.textContent=a("adj_baro_master_btn"),i.onclick=()=>{A=0,me()}),Z.appendChild(i)}else Z.innerHTML=`
                    <div class="task-feedback-box wrong">
                        <strong>${a("adj_baro_wrong")}</strong><br>
                        ${a("adj_baro_hint")}
                    </div>
                `},ee()}me(),h.appendChild(J);const Q=document.createElement("div");Q.className="adj-panel",Q.dataset.panel="tab_kongruens";const M=[{sentence:"Børnene bader i det ______ vand ved stranden.",correct:"kolde",options:["kold","koldt","kolde"],rule:'<strong>1. Bestemt form (det ... vand):</strong> Når der står <em>det</em> foran et intetkønsord, får adjektivet altid <strong>-e</strong>: <em>det kolde vand</em> (ikke "koldt"!).'},{sentence:"Manden drikker et ______ glas mælk.",correct:"koldt",options:["kold","koldt","kolde"],rule:'<strong>Ubestemt form (et glas):</strong> Intetkøn uden "det" foran får <strong>-t</strong>: <em>et koldt glas</em>.'},{sentence:"Kvinden sover i den ______ seng på værelset.",correct:"bløde",options:["blød","blødt","bløde"],rule:"<strong>2. Bestemt form (den ... seng):</strong> Når der står <em>den</em> foran, får adjektivet altid <strong>-e</strong>: <em>den bløde seng</em>."},{sentence:"Peter drikker en ______ kop kaffe om morgenen.",correct:"varm",options:["varm","varmt","varme"],rule:"<strong>Ubestemt form (en kop):</strong> Fælleskøn ental har <strong>ingen endelse</strong>: <em>en varm kop</em>."},{sentence:"Familien købte det ______ hus i byen.",correct:"store",options:["stor","stort","store"],rule:"<strong>3. Bestemt form (det ... hus):</strong> Får altid <strong>-e</strong> foran substantivet: <em>det store hus</em>."},{sentence:"Manden bærer et meget ______ bord.",correct:"tungt",options:["tung","tungt","tunge"],rule:"<strong>Ubestemt intetkøn (et bord):</strong> Får <strong>-t</strong>: <em>et tungt bord</em>."},{sentence:"Manden har to ______ tasker med bøger.",correct:"tunge",options:["tung","tungt","tunge"],rule:"<strong>Ubestemt flertal (to tasker):</strong> Adjektiver i flertal får altid <strong>-e</strong>: <em>tunge tasker</em>."},{sentence:"Hvor er de ______ kopper til kaffen?",correct:"store",options:["stor","stort","store"],rule:"<strong>4. Bestemt flertal (de ... kopper):</strong> I bestemt flertal får adjektivet altid <strong>-e</strong>: <em>de store kopper</em>."},{sentence:"Koppen på bordet er helt ______.",correct:"tom",options:["tom","tomt","tomme"],rule:'<strong>Prædikativ form (koppen er...):</strong> Kop er fælleskøn ("en kop") ➔ <em>koppen er tom</em> (et glas er tomt).'},{sentence:"Vinduet i stuen er ______.",correct:"åbent",options:["åben","åbent","åbne"],rule:'<strong>Prædikativ form (vinduet er...):</strong> Vindue er intetkøn ("et vindue") ➔ får <strong>-t</strong>: <em>vinduet er åbent</em> (døren er åben).'}];let D=0,E=0;const p=document.createElement("div");p.className="task-card",Q.appendChild(p);function ge(){const e=M[D];p.innerHTML=`
            <!-- Grammatisk Guide Banner med direkte link -->
            <div class="adj-grammar-link-box">
                <div style="display: flex; align-items: center; gap: 0.8rem;">
                    <span style="display:inline-flex; align-items:center; color:#f8fafc;">${g("bookOpen","",{size:28})}</span>
                    <div>
                        <div style="font-weight: 700; color: #f8fafc; font-size: 1.05rem;">
                            ${a("adj_grammar_banner_title")}
                        </div>
                        <div style="color: #94a3b8; font-size: 0.92rem; margin-top: 0.2rem;">
                            ${a("adj_grammar_banner_desc")}
                        </div>
                    </div>
                </div>
                <button class="adj-go-grammar-btn" id="go-comparison-guide-btn">
                    ${a("adj_grammar_banner_btn")}
                </button>
            </div>

            <div class="task-top-bar">
                <span class="task-counter">${a("adj_kongruens_counter").replace("{current}",D+1).replace("{total}",M.length)}</span>
                <span class="task-score">${a("adj_score_label")} <strong>${E}</strong></span>
            </div>
            <div class="task-prompt-box">
                ${b(e.sentence)}
                <div class="task-subprompt">${a("adj_kongruens_subprompt")}</div>
            </div>
            <div class="task-options-grid" id="kongruens-options"></div>
            <div id="kongruens-feedback"></div>
        `,L(p),p.querySelector("#go-comparison-guide-btn").onclick=()=>{P("adjective_comparison")};const t=p.querySelector("#kongruens-options"),r=p.querySelector("#kongruens-feedback");e.options.forEach(c=>{const o=document.createElement("button");o.className="task-opt-btn",o.textContent=c,o.onclick=()=>{t.querySelectorAll(".task-opt-btn").forEach(l=>l.disabled=!0),c===e.correct?(o.classList.add("correct"),E++,p.querySelector(".task-score strong").textContent=E,r.innerHTML=`
                        <div class="task-feedback-box correct">
                            <strong>Helt rigtigt!</strong><br>
                            ${e.rule}
                            <div>
                                <a class="feedback-grammar-link" id="feedback-link-grammar">
                                    Læs hele reglen i bøjningsguiden her ➔
                                </a>
                            </div>
                        </div>
                    `):(o.classList.add("wrong"),t.querySelectorAll(".task-opt-btn").forEach(l=>{l.textContent===e.correct&&l.classList.add("correct")}),r.innerHTML=`
                        <div class="task-feedback-box wrong">
                            <strong>Forkert form:</strong> Rigtigt er <strong>${e.correct}</strong>.<br>
                            ${e.rule}
                            <div>
                                <a class="feedback-grammar-link" id="feedback-link-grammar">
                                    Se bøjningsguiden for hjælp til -t og -e ➔
                                </a>
                            </div>
                        </div>
                    `);const d=r.querySelector("#feedback-link-grammar");d&&(d.onclick=()=>P("adjective_comparison"));const n=document.createElement("button");n.className="task-next-btn",D+1<M.length?(n.textContent="Næste sætning ➔",n.onclick=()=>{D++,ge()}):(n.textContent=`Se bøjningsresultat (${E}/${M.length})`,n.onclick=()=>{p.innerHTML=`
                            <div style="text-align:center; padding: 2rem;">
                                <div style="margin-bottom: 1rem; color: #f59e0b;">${g("trophy","",{size:56})}</div>
                                <h2 style="font-size: 1.8rem; margin-bottom: 0.8rem; color: #f8fafc;">Stærk kongruens-træning!</h2>
                                <p style="font-size: 1.15rem; color: #94a3b8; margin-bottom: 1.5rem;">Du fik <strong>${E}</strong> ud af <strong>${M.length}</strong> rigtige endelser.</p>
                                <div style="margin-bottom: 2rem;">
                                    <button class="adj-go-grammar-btn" id="finish-guide-link-btn" style="margin: 0 auto;">
                                        Gå til den store bøjningsguide ➔
                                    </button>
                                </div>
                                <button class="task-next-btn" id="restart-kong-btn">Prøv igen</button>
                            </div>
                        `,p.querySelector("#finish-guide-link-btn").onclick=()=>P("adjective_comparison"),p.querySelector("#restart-kong-btn").onclick=()=>{D=0,E=0,ge()}}),r.appendChild(n)},t.appendChild(o)})}ge(),h.appendChild(Q);const X=document.createElement("div");X.className="adj-panel",X.dataset.panel="tab_historie";const K=[{story:"Manden har 20 bøger i sin taske. Tasken er meget ______.",correct:"tung",options:["tung","let","blød","kort"],explanation:"Bøger vejer mange kilo, så tasken er tung."},{story:"Kaffen koger i kanden. Den er for ______ at drikke lige nu.",correct:"varm",options:["varm","kold","hård","bred"],explanation:"Kogende kaffe er for varm til at drikke med det samme."},{story:"Det sner udenfor, og der er frost. Vejret er meget ______.",correct:"koldt",options:["koldt","varmt","blødt","let"],explanation:"Sne og frost betyder, at vejret er koldt."},{story:"Pigen på fire år kan ikke nå æblet på træet. Hun er for ______.",correct:"lav",options:["lav","høj","varm","tung"],explanation:"Et lille barn er for lavt til at nå op i træet."},{story:"Der er ikke en dråbe vand i flasken. Den er helt ______.",correct:"tom",options:["tom","fuld","fast","åben"],explanation:"Når der ikke er noget vand tilbage, er flasken tom."},{story:"Kvinden er træt og lægger sig i sengen. Sengen er dejlig ______.",correct:"blød",options:["blød","hård","smal","tom"],explanation:"En god seng er blød og behagelig at sove i."},{story:"Bilen kan ikke køre ind ad vejen. Vejen er for ______.",correct:"smal",options:["smal","bred","lav","varm"],explanation:"Hvis der ikke er plads til bilen, er vejen for smal."},{story:"Klokken er 23 om natten. Butikken er mørk og ______.",correct:"lukket",options:["lukket","åben","hård","tung"],explanation:"Sent om natten er butikken lukket."}];let O=0,$=0;const k=document.createElement("div");k.className="task-card",X.appendChild(k);function pe(){const e=K[O];k.innerHTML=`
            <div class="task-top-bar">
                <span class="task-counter">${a("adj_situation_counter").replace("{current}",O+1).replace("{total}",K.length)}</span>
                <span class="task-score">${a("adj_score_label")} <strong>${$}</strong></span>
            </div>
            <div class="task-prompt-box">
                "${b(e.story)}"
                <div class="task-subprompt">${a("adj_story_subprompt")}</div>
            </div>
            <div class="task-options-grid" id="story-options"></div>
            <div id="story-feedback"></div>
        `,L(k);const t=k.querySelector("#story-options"),r=k.querySelector("#story-feedback");te(e.options).forEach(c=>{const o=document.createElement("button");o.className="task-opt-btn",o.textContent=c,o.onclick=()=>{t.querySelectorAll(".task-opt-btn").forEach(n=>n.disabled=!0),c===e.correct?(o.classList.add("correct"),$++,k.querySelector(".task-score strong").textContent=$,r.innerHTML=`
                        <div class="task-feedback-box correct">
                            <strong>Helt rigtigt!</strong> ${e.explanation}
                        </div>
                    `):(o.classList.add("wrong"),t.querySelectorAll(".task-opt-btn").forEach(n=>{n.textContent===e.correct&&n.classList.add("correct")}),r.innerHTML=`
                        <div class="task-feedback-box wrong">
                            <strong>Svaret er "${e.correct}":</strong> ${e.explanation}
                        </div>
                    `);const d=document.createElement("button");d.className="task-next-btn",O+1<K.length?(d.textContent="Næste situation ➔",d.onclick=()=>{O++,pe()}):(d.textContent=`Se resultat (${$}/${K.length})`,d.onclick=()=>{k.innerHTML=`
                            <div style="text-align:center; padding: 2rem;">
                                <div style="margin-bottom: 1rem; color: #f59e0b;">${g("trophy","",{size:56})}</div>
                                <h2 style="font-size: 1.8rem; margin-bottom: 0.8rem; color: #f8fafc;">Super flot forståelse!</h2>
                                <p style="font-size: 1.15rem; color: #94a3b8; margin-bottom: 2rem;">Du fik <strong>${$}</strong> ud af <strong>${K.length}</strong> rigtige svar.</p>
                                <button class="task-next-btn" id="restart-story-btn">Prøv igen</button>
                            </div>
                        `,k.querySelector("#restart-story-btn").onclick=()=>{O=0,$=0,pe()}}),r.appendChild(d)},t.appendChild(o)})}pe(),h.appendChild(X);const Ee=G&&(G.subPath||G.activeTab||G.tab)||"tab_kontrast";ve(Ee),ue.appendChild(v)}export{Ne as renderAdjektiverFysikView};
