import{h as a,g as ye,d as je}from"./translations-bundle-fVTytiEd.js";import{c as we,d as _e,i as Le,k as Se,l as b,m as C}from"./index-C_coYxuu.js";import{s as te}from"./shuffle-X2-kEKJo.js";import{r as l}from"./designSystemIcons-BbycS5p3.js";function He(ue,O,P={}){ue.innerHTML="",we(_e());const k=document.createElement("div");k.className="view-container adjektiver-fysik-view adjektiver-kvalitet-view";const re=document.createElement("div");re.className="top-bar";const K=document.createElement("button");if(K.className="back-btn",K.innerHTML=`← ${a("adj_back")}`,K.onclick=()=>O("top100_adjektiver"),re.appendChild(K),k.appendChild(re),Le()){const e=_e(),t=document.createElement("div");t.className="adj-localhost-toggle-bar",t.innerHTML=`
            <div class="adj-toggle-label">
                <span class="adj-pulse-dot"></span>
                <strong>Localhost Nuance-vælger:</strong>
                <span class="adj-toggle-hint">Vælg mellem 4 mørke orange nuancer live:</span>
            </div>
            <div class="adj-toggle-buttons">
                ${Object.values(Se).map(r=>`
                    <button class="adj-nuance-btn ${r.id===e?"active":""}" 
                            data-nuance="${r.id}" 
                            title="${r.desc}">
                        ${r.name}
                    </button>
                `).join("")}
            </div>
        `,t.querySelectorAll(".adj-nuance-btn").forEach(r=>{r.onclick=()=>{const g=r.dataset.nuance;we(g),t.querySelectorAll(".adj-nuance-btn").forEach(o=>{o.classList.toggle("active",o.dataset.nuance===g)})}}),k.appendChild(t)}function ae(e){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const t=new SpeechSynthesisUtterance(e);t.lang="da-DK",t.rate=.9,window.speechSynthesis.speak(t)}const fe=document.createElement("style");fe.textContent=`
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

        .adjektiver-kvalitet-view {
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
        .adjektiver-kvalitet-view .top-bar {
            margin-bottom: 1.2rem;
        }
        .adjektiver-kvalitet-view .back-btn {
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
        .adjektiver-kvalitet-view .back-btn:hover {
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
            color: white !important;
            transform: translate(-50%, -50%) scale(1.3);
            box-shadow: 0 0 25px rgba(34, 197, 94, 0.9);
            z-index: 8;
        }
        .adj-hotspot.partner-active {
            background: #38bdf8 !important;
            border-color: white !important;
            color: white !important;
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
            .view-container.adjektiver-kvalitet-view {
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
    `,k.appendChild(fe);const ne=document.createElement("div");ne.className="adj-hero-header",ne.innerHTML=`
        <h1>${a("top100_adj_f3_title")}</h1>
        <p>${a("top100_adj_f3_desc")}</p>
    `,k.appendChild(ne);const R=document.createElement("div");R.className="adj-tabs-nav";const Fe=[{id:"tab_kontrast",label:a("adj_tab_1"),icon:l("eye","",{size:18})},{id:"tab_antonym",label:a("adj_tab_2"),icon:l("compare","",{size:18})},{id:"tab_synonym",label:a("adj_tab_3"),icon:l("refresh","",{size:18})},{id:"tab_barometer",label:a("adj_tab_4"),icon:l("thermometer","",{size:18})},{id:"tab_kongruens",label:a("adj_tab_5"),icon:l("puzzle","",{size:18})},{id:"tab_historie",label:a("adj_tab_6"),icon:l("bookOpen","",{size:18})}];let ve="tab_kontrast";Fe.forEach(e=>{const t=document.createElement("button");t.className=`adj-tab-btn ${e.id===ve?"active":""}`,t.dataset.tab=e.id,t.innerHTML=`<span class="adj-tab-icon">${e.icon}</span> <span>${e.label}</span>`,t.onclick=()=>ke(e.id),R.appendChild(t)}),k.appendChild(R);const h=document.createElement("div");k.appendChild(h);function ke(e){ve=e;const t=ye();history.pushState(null,"","#/"+t+"/adjektiver_kvalitet/"+e),R.querySelectorAll(".adj-tab-btn").forEach(r=>{r.classList.toggle("active",r.dataset.tab===e)}),h.querySelectorAll(".adj-panel").forEach(r=>{r.classList.toggle("active",r.dataset.panel===e)})}const he=[{id:"par_1",wordA:{word:"god",side:"left",x:58,y:73,itemLabel:"God kaffe",faelles:"en god kaffe",intet:"et godt måltid",flertal:"de gode croissanter",context:"Kaffen på caféen er rigtig god."},wordB:{word:"dårlig",side:"right",x:32,y:72,itemLabel:"Dårlig kaffe",faelles:"en dårlig kaffe",intet:"et dårligt måltid",flertal:"de dårlige kopper",context:"Maden på restauranten var meget dårlig."}},{id:"par_2",wordA:{word:"let",side:"left",x:70,y:42,itemLabel:"Let adgang",faelles:"en let lektie",intet:"et let spil",flertal:"de lette opgaver",context:"Lektien til i dag er meget let."},wordB:{word:"svær",side:"right",x:36,y:32,itemLabel:"Svær reparation",faelles:"en svær opgave",intet:"et svært spørgsmål",flertal:"de svære værktøjer",context:"Opgaven i skolen er meget svær."}},{id:"par_3",wordA:{word:"dyr",side:"left",x:32,y:48,itemLabel:"Dyrt guldur",faelles:"en dyr jakke",intet:"et dyrt ur",flertal:"de dyre butikker",context:"Gulduret i butiksvinduet er meget dyrt."},wordB:{word:"billig",side:"right",x:23,y:53,itemLabel:"Billigt legetøj",faelles:"en billig kasse",intet:"et billigt stykke legetøj",flertal:"de billige varer",context:"Cyklen i genbrugsbutikken var meget billig."}},{id:"par_4",wordA:{word:"vigtig",side:"left",x:21,y:38,itemLabel:"Vigtig aftale",faelles:"en vigtig besked",intet:"et vigtigt brev",flertal:"de vigtige papirer",context:"Brevet fra lægen er meget vigtigt."},wordB:{word:"ligegyldig",side:"right",x:58,y:45,itemLabel:"Ligegyldigt skab",faelles:"en ligegyldig snak",intet:"et ligegyldigt rygte",flertal:"de ligegyldige ting",context:"Beskeden i telefonen var helt ligegyldig."}},{id:"par_5",wordA:{word:"nødvendig",side:"left",x:50,y:8,itemLabel:"Nødvendig markise",faelles:"en nødvendig pause",intet:"et nødvendigt tag",flertal:"de nødvendige ting",context:"En varm jakke er nødvendig om vinteren."},wordB:{word:"unødvendig",side:"right",x:8,y:35,itemLabel:"Unødvendigt ragelse",faelles:"en unødvendig udgift",intet:"et unødvendigt køb",flertal:"de unødvendige ting",context:"En ekstra taske er helt unødvendig."}},{id:"par_6",wordA:{word:"rigtig",side:"left",x:92,y:46,itemLabel:"Rigtig vej",faelles:"en rigtig vej",intet:"et rigtigt svar",flertal:"de rigtige adresser",context:"Svaret på opgaven er helt rigtigt."},wordB:{word:"forkert",side:"right",x:12,y:74,itemLabel:"Forkert vej",faelles:"en forkert vej",intet:"et forkert svar",flertal:"de forkerte veje",context:"Bussen kørte desværre den forkerte vej."}},{id:"par_7",wordA:{word:"perfekt",side:"left",x:72,y:71,itemLabel:"Perfekt croissant",faelles:"en perfekt dag",intet:"et perfekt bagværk",flertal:"de perfekte rammer",context:"Vejret på vores ferie var helt perfekt."},wordB:{word:"mangelfuld",side:"right",x:76,y:48,itemLabel:"Mangelfuld cykel",faelles:"en mangelfuld cykel",intet:"et mangelfuldt hjul",flertal:"de mangelfulde dele",context:"Informationen på opslaget var meget mangelfuld."}},{id:"par_8",wordA:{word:"nyttig",side:"left",x:66,y:84,itemLabel:"Nyttig app",faelles:"en nyttig app",intet:"et nyttigt råd",flertal:"de nyttige apps",context:"En ordbog på telefonen er meget nyttig."},wordB:{word:"ubrugelig",side:"right",x:42,y:83,itemLabel:"Ubrugelig nøgle",faelles:"en ubrugelig nøgle",intet:"et ubrugeligt værktøj",flertal:"de ubrugelige nøgler",context:"Den bøjede nøgle passer ikke til låsen og er ubrugelig."}},{id:"par_9",wordA:{word:"gratis",side:"left",x:84,y:74,itemLabel:"Gratis gave",faelles:"en gratis gave",intet:"et gratis måltid (aldrig -t!)",flertal:"de gratis gaver (aldrig -e!)",context:"Kaffen på sprogskolen er helt gratis."},wordB:{word:"betalt",side:"right",x:88,y:78,itemLabel:"Betalte penge",faelles:"en betalt regning",intet:"et betalt arbejde",flertal:"de betalte sedler",context:"Regningen for huslejen er allerede betalt."}},{id:"par_10",wordA:{word:"simpel",side:"left",x:3,y:72,itemLabel:"Simpel krukke",faelles:"en simpel krukke",intet:"et simpelt design",flertal:"de simple krukker",context:"Opskriften på maden er helt simpel."},wordB:{word:"kompliceret",side:"right",x:67,y:73,itemLabel:"Kompliceret kabelrod",faelles:"en kompliceret sag",intet:"et kompliceret kabelnet",flertal:"de komplicerede ledninger",context:"Opgaven i bogen er meget kompliceret."}}],oe={};he.forEach(e=>{oe[e.wordA.word]={me:e.wordA,other:e.wordB,pairId:e.id},oe[e.wordB.word]={me:e.wordB,other:e.wordA,pairId:e.id}});const L=document.createElement("div");L.className="adj-panel active",L.dataset.panel="tab_kontrast";const V=document.createElement("div");V.className="contrast-canvas-card";const Y=document.createElement("div");Y.className="contrast-control-bar";const ie=document.createElement("div");ie.className="contrast-instruction",ie.innerHTML=`${l("lightbulb","",{size:18})} <em>${a("adj_click_hotspot_hint")}</em>`,Y.appendChild(ie);const j=document.createElement("button");j.className="pure-toggle-btn",j.innerHTML=`${l("image","",{size:16})} ${a("adj_pure_label")} <strong id="pure-status-label">${a("adj_status_off")}</strong>`;let S=!1;j.onclick=()=>{S=!S,w.classList.toggle("pure-mode",S),j.classList.toggle("active",S),j.querySelector("#pure-status-label").textContent=S?a("adj_status_on"):a("adj_status_off")},Y.appendChild(j),V.appendChild(Y);const w=document.createElement("div");w.className="contrast-split-stage";const B=document.createElement("div");B.className="stage-half",B.innerHTML=`
        <div class="stage-half-header warm">${a("adj_f3_stage_left")}</div>
        <img src="assets/adjektiver_kvalitet_venstre.jpg" alt="Høj kvalitet og orden" />
    `;const z=document.createElement("div");z.className="stage-half",z.innerHTML=`
        <div class="stage-half-header cool">${a("adj_f3_stage_right")}</div>
        <img src="assets/adjektiver_kvalitet_hoejre.jpg" alt="Mangler og slid" />
    `,w.appendChild(B),w.appendChild(z),V.appendChild(w),L.appendChild(V);const x=document.createElement("div");x.className="adj-detail-card",x.style.display="none",L.appendChild(x);function se(e){const t=oe[e];if(!t)return;ae(t.me.word),w.querySelectorAll(".adj-hotspot").forEach(n=>{n.classList.remove("active","partner-active"),n.dataset.word===t.me.word?n.classList.add("active"):n.dataset.word===t.other.word&&n.classList.add("partner-active")});const r=ye(),g=t.me.word==="let"?"let_3":t.me.word,o=je[g]?.[r]||(r!=="da"?je[g]?.en:null),i=o?.meaning,c=o?.sentence;x.style.display="flex",x.innerHTML=`
            <div class="adj-detail-header">
                <div class="adj-title-group">
                    <span class="adj-main-word">${t.me.word}</span>
                    ${i?`<span class="adj-trans-meaning" style="font-size: 1.15rem; color: #fed7aa; font-weight: 600; margin-left: 0.6rem;">(${i})</span>`:""}
                    <button class="adj-tts-btn" id="card-tts-btn">${l("volume","",{size:16})} ${a("adj_listen_pronunciation")}</button>
                    <span style="color: #fed7aa; font-size: 0.95rem; margin-left: 0.5rem;">(${t.me.itemLabel})</span>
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
                ${c?`<div class="adj-trans-sentence" style="font-size: 0.95rem; color: #fed7aa; font-style: italic; margin-top: 0.35rem;">"${c}"</div>`:""}
            </div>
        `,C(x),x.querySelector("#card-tts-btn").onclick=()=>ae(t.me.word),x.querySelector("#card-swap-btn").onclick=()=>se(t.other.word)}he.forEach(e=>{const t=document.createElement("div");t.className="adj-hotspot",t.style.left=`${e.wordA.x}%`,t.style.top=`${e.wordA.y}%`,t.textContent="●",t.title=`${e.wordA.word} ➔ Modpol: ${e.wordB.word}`,t.dataset.word=e.wordA.word,t.onclick=()=>se(e.wordA.word),(e.wordA.side==="left"?B:z).appendChild(t);const r=document.createElement("div");r.className="adj-hotspot",r.style.left=`${e.wordB.x}%`,r.style.top=`${e.wordB.y}%`,r.textContent="●",r.title=`${e.wordB.word} ➔ Modpol: ${e.wordA.word}`,r.dataset.word=e.wordB.word,r.onclick=()=>se(e.wordB.word),(e.wordB.side==="left"?B:z).appendChild(r)}),h.appendChild(L);const W=document.createElement("div");W.className="adj-panel",W.dataset.panel="tab_antonym";const T=[{stimulus:"Maden på restauranten var rigtig <strong>GOD</strong>.",question:"Hvad var maden, hvis den smagte brændt og uspiseligt?",targetWord:"god",correct:"dårlig",options:["dårlig","svær","dyr","forkert"],wrongExplanation:"Modpolen til god kvalitet er dårlig.",congruenceBonus:"En <strong>god</strong> ven ↔ En <strong>dårlig</strong> ven (et godt måltid ↔ et dårligt måltid)."},{stimulus:"Opgaven i skolen var meget <strong>SVÆR</strong>.",question:"Hvad er opgaven, som eleven kan løse på to minutter?",targetWord:"svær",correct:"let",options:["let","billig","gratis","simpel"],wrongExplanation:"Når vi taler om sværhedsgrad, er modpolen til svær let!",congruenceBonus:"En <strong>svær</strong> opgave ↔ En <strong>let</strong> opgave (et svært spørgsmål ↔ et let spørgsmål)."},{stimulus:"Jakken i butikken koster 3.000 kroner – den er <strong>DYR</strong>.",question:"Hvad er jakken, der kun koster 100 kroner?",targetWord:"dyr",correct:"billig",options:["billig","let","gratis","dårlig"],wrongExplanation:"Om priser og økonomi hedder modpolerne dyr og billig.",congruenceBonus:"En <strong>dyr</strong> jakke ↔ En <strong>billig</strong> jakke (et dyrt ur ↔ et billigt ur)."},{stimulus:"Det var en meget <strong>VIGTIG</strong> besked fra lægen.",question:"Hvad er et rygte, som ingen behøver at bekymre sig om?",targetWord:"vigtig",correct:"ligegyldig",options:["ligegyldig","forkert","mangelfuld","ubrugelig"],wrongExplanation:"Noget, der har stor betydning, er vigtigt. Det modsatte er ligegyldigt.",congruenceBonus:"En <strong>vigtig</strong> aftale ↔ En <strong>ligegyldig</strong> detalje."},{stimulus:"Et pas er <strong>NØDVENDIGT</strong> for at rejse til udlandet.",question:"Hvad er en ekstra udgift, man sagtens kan undvære?",targetWord:"nødvendig",correct:"unødvendig",options:["unødvendig","billig","forkert","simpel"],wrongExplanation:"Det man ikke behøver, er unødvendigt.",congruenceBonus:"En <strong>nødvendig</strong> ting ↔ En <strong>unødvendig</strong> ting."},{stimulus:"Eleven gav det helt <strong>RIGTIGE</strong> svar til læreren.",question:"Hvad kalder man et svar, der indeholder en fejl?",targetWord:"rigtig",correct:"forkert",options:["forkert","dårlig","ubrugelig","svær"],wrongExplanation:"Korrekt hedder rigtig på dansk, og med fejl hedder forkert.",congruenceBonus:"Et <strong>rigtigt</strong> svar ↔ Et <strong>forkert</strong> svar."},{stimulus:"Kagen var bagt med et <strong>PERFEKT</strong> resultat.",question:"Hvad kalder man et resultat, hvor halvdelen af ingredienserne mangler?",targetWord:"perfekt",correct:"mangelfuld",options:["mangelfuld","svær","kompliceret","dyr"],wrongExplanation:"Når noget mangler vigtige dele, er det mangelfuldt.",congruenceBonus:"En <strong>perfekt</strong> dag ↔ En <strong>mangelfuld</strong> rapport."},{stimulus:"Kortet på telefonen var yderst <strong>NYTTIGT</strong> i den fremmede by.",question:"Hvad er nøglen, der er knækket og ikke kan åbne døren?",targetWord:"nyttig",correct:"ubrugelig",options:["ubrugelig","billig","forkert","unødvendig"],wrongExplanation:"Når noget ikke kan bruges til sit formål, er det ubrugeligt.",congruenceBonus:"Et <strong>nyttigt</strong> råd ↔ En <strong>ubrugelig</strong> nøgle."},{stimulus:"Avisen koster 0 kroner – den er helt <strong>GRATIS</strong>.",question:"Hvad kalder man en vare eller ydelse, man skal betale for?",targetWord:"gratis",correct:"betalt",options:["betalt","dyr","nødvendig","svær"],wrongExplanation:"Modpolen til gratis er betalt.",congruenceBonus:"En <strong>gratis</strong> avis ↔ En <strong>betalt</strong> regning."},{stimulus:"Opskriften var helt <strong>SIMPEL</strong> med kun tre ingredienser.",question:"Hvad kalder man en lovtekst, der er svær at forstå med 50 paragraffer?",targetWord:"simpel",correct:"kompliceret",options:["kompliceret","mangelfuld","ubrugelig","dårlig"],wrongExplanation:"Noget med mange indviklede dele er kompliceret.",congruenceBonus:"En <strong>simpel</strong> regel ↔ En <strong>kompliceret</strong> regel."}];let N=0,_=0;const u=document.createElement("div");u.className="task-card",W.appendChild(u);function de(){const e=T[N];u.innerHTML=`
            <div class="task-top-bar">
                <span class="task-counter">Duel ${N+1} af ${T.length}</span>
                <span class="task-score">Point: <strong>${_}</strong></span>
            </div>
            <div class="task-prompt-box">
                ${b(e.stimulus)}
                <div class="task-subprompt">${b(e.question)}</div>
            </div>
            <div class="task-options-grid" id="duel-options"></div>
            <div id="duel-feedback"></div>
        `,C(u);const t=u.querySelector("#duel-options"),r=u.querySelector("#duel-feedback");te(e.options).forEach(o=>{const i=document.createElement("button");i.className="task-opt-btn",i.textContent=o,i.onclick=()=>{t.querySelectorAll(".task-opt-btn").forEach(d=>d.disabled=!0),o===e.correct?(i.classList.add("correct"),_++,u.querySelector(".task-score strong").textContent=_,ae(e.correct.split(" ")[0]),r.innerHTML=`
                        <div class="task-feedback-box correct">
                            <strong>Rigtigt!</strong> Modpolen til <em>${e.targetWord}</em> er <strong>${e.correct}</strong>.<br>
                            <span style="display:inline-block; margin-top:0.5rem; color:#fed7aa;"><strong>Sætnings-par:</strong> ${b(e.congruenceBonus)}</span>
                        </div>
                    `):(i.classList.add("wrong"),t.querySelectorAll(".task-opt-btn").forEach(d=>{d.textContent===e.correct&&d.classList.add("correct")}),r.innerHTML=`
                        <div class="task-feedback-box wrong">
                            <strong>Ikke helt:</strong> ${e.wrongExplanation}<br>
                            Det rigtige svar er <strong>${e.correct}</strong>.
                        </div>
                    `),C(r);const n=document.createElement("button");n.className="task-next-btn",N+1<T.length?(n.textContent="Næste duel ➔",n.onclick=()=>{N++,de()}):(n.textContent=`Se resultat (${_}/${T.length})`,n.onclick=()=>{u.innerHTML=`
                            <div style="text-align:center; padding: 2rem;">
                                <div style="display: flex; justify-content: center; margin-bottom: 1rem;">${l("trophy","",{size:56})}</div>
                                <h2 style="font-size: 1.8rem; margin-bottom: 0.8rem; color: #FFFFFF;">Flot klaret i Antonym-duellen!</h2>
                                <p style="font-size: 1.15rem; color: #fed7aa; margin-bottom: 2rem;">Du fik <strong>${_}</strong> ud af <strong>${T.length}</strong> rigtige modpoler.</p>
                                <button class="task-next-btn" id="restart-duel-btn">Prøv igen</button>
                            </div>
                        `,u.querySelector("#restart-duel-btn").onclick=()=>{N=0,_=0,de()}}),r.appendChild(n)},t.appendChild(i)})}de(),h.appendChild(W);const U=document.createElement("div");U.className="adj-panel",U.dataset.panel="tab_synonym";const H=[{word:"god",sentence:"Maden på bordet smagte <strong>GODT</strong>.",question:"Hvilket ord betyder usædvanlig god?",correct:"fremragende / lækker",options:["fremragende / lækker","dyr","let","simpel"],explanation:'"Fremragende" bruges om noget, der er i særklasse godt.'},{word:"dårlig",sentence:"Filmen i biografen var utrolig <strong>DÅRLIG</strong>.",question:"Hvilket ord betyder helt forfærdelig dårlig?",correct:"elendig",options:["elendig","billig","svær","ubrugelig"],explanation:'"Elendig" udtrykker meget ringe kvalitet.'},{word:"svær",sentence:"Eksamen var meget <strong>SVÆR</strong> for eleverne.",question:"Hvilket ord betyder det samme som svær?",correct:"vanskelig",options:["vanskelig","tung","kompliceret","umulig"],explanation:'"Vanskelig" er et meget almindeligt synonym for svær.'},{word:"let",sentence:"Det var en meget <strong>LET</strong> opgave.",question:"Hvilket hverdagsudtryk betyder, at det er let som en leg?",correct:"nem",options:["nem","billig","rolig","lille"],explanation:'"Nem" bruges hver eneste dag i talesprog om opgaver, der er lette.'},{word:"dyr",sentence:"Bilen koster en formue – den er <strong>DYR</strong>.",question:"Hvilket udtryk beskriver en meget høj pris?",correct:"pebret / kostbar",options:["pebret / kostbar","svær","vigtig","betalt"],explanation:'Man siger ofte i folkemunde: "Det var godt nok en pebret pris!"'},{word:"billig",sentence:"Trøjen var sat ned til halv pris og var <strong>BILLIG</strong>.",question:"Hvilket ord beskriver et godt økonomisk tilbud?",correct:"prisvenlig",options:["prisvenlig","gratis","enkel","mangelfuld"],explanation:'"Prisvenlig" bruges om varer, som de fleste har råd til.'},{word:"vigtig",sentence:"Mødet med chefen er af <strong>VIGTIG</strong> betydning.",question:"Hvilket ord betyder afgørende vigtig?",correct:"betydningsfuld / essentiel",options:["betydningsfuld / essentiel","ligegyldig","simpel","punktlig"],explanation:'"Betydningsfuld" og "essentiel" understreger sagens store vægt.'},{word:"rigtig",sentence:"Kunden indtastede den <strong>RIGTIGE</strong> kode.",question:"Hvilket fremmedord bruges ofte på dansk for rigtig?",correct:"korrekt",options:["korrekt","perfekt","nyttig","enkel"],explanation:'"Korrekt" betyder fri for fejl og helt i overensstemmelse med facit.'},{word:"nyttig",sentence:"Rådene fra studievejlederen var meget <strong>NYTTIGE</strong>.",question:"Hvilket ord betyder det samme?",correct:"gavnlig / brugbar",options:["gavnlig / brugbar","billig","svær","rolig"],explanation:"Noget, man har gavn af i praksis, er gavnligt eller brugbart."},{word:"simpel",sentence:"Vejledningen til maskinen var meget <strong>SIMPEL</strong>.",question:"Hvilket ord betyder overskuelig og let at forstå?",correct:"enkel",options:["enkel","kort","ubrugelig","gratis"],explanation:'"Enkel" er det mest naturlige danske synonym for simpel.'}];let q=0,F=0;const f=document.createElement("div");f.className="task-card",U.appendChild(f);function le(){const e=H[q];f.innerHTML=`
            <div class="task-top-bar">
                <span class="task-counter">Nuance ${q+1} af ${H.length}</span>
                <span class="task-score">Point: <strong>${F}</strong></span>
            </div>
            <div class="task-prompt-box">
                ${b(e.sentence)}
                <div class="task-subprompt">${b(e.question)}</div>
            </div>
            <div class="task-options-grid" id="synonym-options"></div>
            <div id="synonym-feedback"></div>
        `,C(f);const t=f.querySelector("#synonym-options"),r=f.querySelector("#synonym-feedback");te(e.options).forEach(o=>{const i=document.createElement("button");i.className="task-opt-btn",i.textContent=o,i.onclick=()=>{t.querySelectorAll(".task-opt-btn").forEach(d=>d.disabled=!0),o===e.correct?(i.classList.add("correct"),F++,f.querySelector(".task-score strong").textContent=F,r.innerHTML=`
                        <div class="task-feedback-box correct">
                            <strong>Rigtigt!</strong> ${e.explanation}
                        </div>
                    `):(i.classList.add("wrong"),t.querySelectorAll(".task-opt-btn").forEach(d=>{d.textContent===e.correct&&d.classList.add("correct")}),r.innerHTML=`
                        <div class="task-feedback-box wrong">
                            <strong>Svaret er:</strong> ${e.correct}.<br>${e.explanation}
                        </div>
                    `);const n=document.createElement("button");n.className="task-next-btn",q+1<H.length?(n.textContent="Næste nuance ➔",n.onclick=()=>{q++,le()}):(n.textContent=`Afslut synonymer (${F}/${H.length})`,n.onclick=()=>{f.innerHTML=`
                            <div style="text-align:center; padding: 2rem;">
                                <div style="display: flex; justify-content: center; margin-bottom: 1rem;">${l("trophy","",{size:56})}</div>
                                <h2 style="font-size: 1.8rem; margin-bottom: 0.8rem; color: #FFFFFF;">Flot ordforråd i vurdering!</h2>
                                <p style="font-size: 1.15rem; color: #fed7aa; margin-bottom: 2rem;">Du fik <strong>${F}</strong> ud af <strong>${H.length}</strong> rigtige nuancer.</p>
                                <button class="task-next-btn" id="restart-syn-btn">Prøv igen</button>
                            </div>
                        `,f.querySelector("#restart-syn-btn").onclick=()=>{q=0,F=0,le()}}),r.appendChild(n)},t.appendChild(i)})}le(),h.appendChild(U);const J=document.createElement("div");J.className="adj-panel",J.dataset.panel="tab_barometer";const ce=[{id:"f3_s1",title:"⭐ Skala 1: Kvalitet",desc:"Arranger vurderingerne fra dårligst til bedst:",lowLabel:"🗑️ Dårligst",highLabel:"🏆 Bedst",correctOrder:["elendig","dårlig","jævn","god","fremragende"]},{id:"f3_s2",title:"🧠 Skala 2: Sværhedsgrad",desc:"Arranger opgaverne fra lettest til sværest:",lowLabel:"👶 Lettest",highLabel:"🧩 Sværest",correctOrder:["børnelet","let","overkommelig","svær","umulig"]},{id:"f3_s3",title:"💰 Skala 3: Prisniveau",desc:"Arranger efter pris fra koster intet til ekstremt dyr:",lowLabel:"🪙 0 kr.",highLabel:"💎 Formue",correctOrder:["gratis","billig","rimelig","dyr","ubetalelig"]},{id:"f3_s4",title:"📌 Skala 4: Vigtighed og prioritet",desc:"Arranger informationer fra helt ligegyldig til uundværlig:",lowLabel:"💤 Ligegyldig",highLabel:"🚨 Uundværlig",correctOrder:["ligegyldig","mindre vigtig","vigtig","uundværlig"]},{id:"f3_s5",title:"🔍 Skala 5: Fuldstændighed",desc:"Arranger rapportens kvalitet fra ubrugelig til perfekt:",lowLabel:"❌ Ubrugelig",highLabel:"💯 Perfekt",correctOrder:["ubrugelig","mangelfuld","godkendt","perfekt"]},{id:"f3_s6",title:"⚙️ Skala 6: Kompleksitet",desc:"Arranger reglerne fra simpleste til mest komplicerede:",lowLabel:"🔹 Simplest",highLabel:"🌀 Mest kompliceret",correctOrder:["ultrasimpel","simpel","detaljeret","kompliceret"]}];let A=0;const y=document.createElement("div");y.className="task-card",J.appendChild(y);function ge(){const e=ce[A],t=e.correctOrder.length;let r=[],g=te(e.correctOrder);const o=a(`adj_baro_${e.id}_title`)||e.title,i=a(`adj_baro_${e.id}_desc`)||e.desc,c=a(`adj_baro_${e.id}_low`)||e.lowLabel,n=a(`adj_baro_${e.id}_high`)||e.highLabel;y.innerHTML=`
            <div class="task-top-bar">
                <span class="task-counter">${a("adj_baro_counter").replace("{current}",A+1).replace("{total}",ce.length)}</span>
                <span class="task-score">${o}</span>
            </div>
            <div class="task-prompt-box">
                <div style="font-size:1.3rem; font-weight:700; margin-bottom:0.4rem;">${o}</div>
                <div class="task-subprompt">${i}</div>
            </div>

            <div class="scale-indicators">
                <span>1. ${c}</span>
                <span>${t}. ${n}</span>
            </div>

            <div class="barometer-track" id="barometer-slots"></div>
            <div class="barometer-pool" id="barometer-chips"></div>

            <div style="display:flex; justify-content:center; gap:1rem; margin-top:1.5rem;">
                <button class="task-next-btn" style="background:#475569;" id="reset-scale-btn">${a("adj_baro_reset_btn")}</button>
                <button class="task-next-btn" id="check-scale-btn" disabled>${a("adj_baro_check_btn")}</button>
            </div>
            <div id="barometer-feedback" style="margin-top:1.2rem;"></div>
        `;const d=y.querySelector("#barometer-slots"),xe=y.querySelector("#barometer-chips"),be=y.querySelector("#check-scale-btn"),$e=y.querySelector("#reset-scale-btn"),Z=y.querySelector("#barometer-feedback");function ee(){d.innerHTML="";for(let m=0;m<t;m++){const s=document.createElement("div");s.className=`barometer-slot ${r[m]?"filled":""}`,s.textContent=r[m]?`${m+1}. ${r[m]}`:a("adj_baro_step").replace("{n}",m+1),r[m]&&(s.title=a("adj_baro_remove_tooltip"),s.onclick=()=>{r.splice(m,1),ee()}),d.appendChild(s)}xe.innerHTML="",g.forEach(m=>{const s=document.createElement("button");s.className=`barometer-chip ${r.includes(m)?"used":""}`,s.textContent=m,s.onclick=()=>{r.length<t&&!r.includes(m)&&(r.push(m),ee())},xe.appendChild(s)}),be.disabled=r.length!==t}$e.onclick=()=>{r=[],Z.innerHTML="",ee()},be.onclick=()=>{if(r.every((s,Ce)=>s===e.correctOrder[Ce])){Z.innerHTML=`
                    <div class="task-feedback-box correct">
                        <strong>${a("adj_baro_success")}</strong><br>
                        <em>${e.correctOrder.join(" ➔ ")}</em>
                    </div>
                `,be.style.display="none";const s=document.createElement("button");s.className="task-next-btn",A+1<ce.length?(s.textContent=a("adj_baro_next_btn"),s.onclick=()=>{A++,ge()}):(s.textContent=a("adj_baro_master_btn"),s.onclick=()=>{A=0,ge()}),Z.appendChild(s)}else Z.innerHTML=`
                    <div class="task-feedback-box wrong">
                        <strong>${a("adj_baro_wrong")}</strong><br>
                        ${a("adj_baro_hint")}
                    </div>
                `},ee()}ge(),h.appendChild(J);const Q=document.createElement("div");Q.className="adj-panel",Q.dataset.panel="tab_kongruens";const M=[{sentence:"Maden smagte helt fantastisk, det var et ______ måltid.",correct:"godt",options:["god","godt","gode"],rule:"<strong>Ubestemt intetkøn (et måltid):</strong> God får <strong>-t</strong> i intetkøn: <em>et godt måltid</em>."},{sentence:"Hun læste de ______ bøger på biblioteket.",correct:"gode",options:["god","godt","gode"],rule:"<strong>Flertal (de bøger):</strong> Får altid <strong>-e</strong>: <em>de gode bøger</em>."},{sentence:"Læreren stillede et meget ______ spørgsmål.",correct:"svært",options:["svær","svært","svære"],rule:"<strong>Ubestemt intetkøn (et spørgsmål):</strong> Svær får <strong>-t</strong>: <em>et svært spørgsmål</em>."},{sentence:"Uret i butikken er alt for ______.",correct:"dyrt",options:["dyr","dyrt","dyre"],rule:'<strong>Prædikativ form (uret er...):</strong> Ur er intetkøn ("et ur") ➔ <em>uret er dyrt</em> (jakken er dyr).'},{sentence:"Postbuddet havde et ______ brev med til familien.",correct:"vigtigt",options:["vigtig","vigtigt","vigtige"],rule:"<strong>Ubestemt intetkøn (et brev):</strong> Får <strong>-t</strong>: <em>et vigtigt brev</em>."},{sentence:"De to studerende tog det ______ tog mod Odense.",correct:"rigtige",options:["rigtig","rigtigt","rigtige"],rule:"<strong>Bestemt form (det ... tog):</strong> Når der står <em>det</em> foran, ender adjektivet altid på <strong>-e</strong>: <em>det rigtige tog</em>."},{sentence:"Skolen tilbyder et ______ kursus i dansk for alle borgere.",correct:"gratis",options:["gratis","gratist","gratise"],rule:'<strong>⚠️ Stor bøjningsfælde (gratis):</strong> Adjektivet "gratis" bøjes <strong>ALDRIG</strong>! Det hedder <em>en gratis avis</em>, <em>et gratis kursus</em> og <em>to gratis billetter</em>.'},{sentence:"Vi fik to ______ billetter til biografen.",correct:"gratis",options:["gratis","gratise","gratisere"],rule:"<strong>⚠️ Flertal af gratis:</strong> Får heller ikke -e! Det hedder altid bare <em>gratis billetter</em>."},{sentence:"Spillet har nogle meget ______ regler, som alle kan forstå.",correct:"simple",options:["simpel","simpelt","simple"],rule:'<strong>Flertal af simpel:</strong> Simpel mister midterste -e- og får -e til sidst: <em>simple regler</em> (ikke "simpele").'},{sentence:"Regningen blev betalt, så den er ______ nu.",correct:"betalt",options:["betalt","betalte","betaltede"],rule:"<strong>Ental fælleskøn:</strong> En regning er <em>betalt</em> (regningerne er <em>betalte</em>)."}];let D=0,E=0;const p=document.createElement("div");p.className="task-card",Q.appendChild(p);function me(){const e=M[D];p.innerHTML=`
            <div class="adj-grammar-link-box">
                <div style="display: flex; align-items: center; gap: 0.8rem;">
                    ${l("bookOpen","",{size:28})}
                    <div>
                        <div style="font-weight: 700; color: #FFFFFF; font-size: 1.05rem;">
                            ${a("adj_grammar_banner_title")}
                        </div>
                        <div style="color: #fed7aa; font-size: 0.92rem; margin-top: 0.2rem;">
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
        `,C(p),p.querySelector("#go-comparison-guide-btn").onclick=()=>{O("adjective_comparison")};const t=p.querySelector("#kongruens-options"),r=p.querySelector("#kongruens-feedback");e.options.forEach(g=>{const o=document.createElement("button");o.className="task-opt-btn",o.textContent=g,o.onclick=()=>{t.querySelectorAll(".task-opt-btn").forEach(d=>d.disabled=!0),g===e.correct?(o.classList.add("correct"),E++,p.querySelector(".task-score strong").textContent=E,r.innerHTML=`
                        <div class="task-feedback-box correct">
                            <strong>Helt rigtigt!</strong><br>
                            ${e.rule}
                            <div>
                                <a class="feedback-grammar-link" id="feedback-link-grammar">
                                    ${l("bookOpen","",{size:16})} Læs hele bøjningsreglen her ➔
                                </a>
                            </div>
                        </div>
                    `):(o.classList.add("wrong"),t.querySelectorAll(".task-opt-btn").forEach(d=>{d.textContent===e.correct&&d.classList.add("correct")}),r.innerHTML=`
                        <div class="task-feedback-box wrong">
                            <strong>Forkert form:</strong> Rigtigt er <strong>${e.correct}</strong>.<br>
                            ${e.rule}
                            <div>
                                <a class="feedback-grammar-link" id="feedback-link-grammar">
                                    ${l("bookOpen","",{size:16})} Se bøjningsguiden for hjælp til reglerne ➔
                                </a>
                            </div>
                        </div>
                    `);const c=r.querySelector("#feedback-link-grammar");c&&(c.onclick=()=>O("adjective_comparison"));const n=document.createElement("button");n.className="task-next-btn",D+1<M.length?(n.textContent="Næste sætning ➔",n.onclick=()=>{D++,me()}):(n.textContent=`Se bøjningsresultat (${E}/${M.length})`,n.onclick=()=>{p.innerHTML=`
                            <div style="text-align:center; padding: 2rem;">
                                <div style="display: flex; justify-content: center; margin-bottom: 1rem;">${l("trophy","",{size:56})}</div>
                                <h2 style="font-size: 1.8rem; margin-bottom: 0.8rem; color: #FFFFFF;">Stærk bøjningsindsigt!</h2>
                                <p style="font-size: 1.15rem; color: #fed7aa; margin-bottom: 1.5rem;">Du fik <strong>${E}</strong> ud af <strong>${M.length}</strong> rigtige endelser.</p>
                                <div style="margin-bottom: 2rem;">
                                    <button class="adj-go-grammar-btn" id="finish-guide-link-btn" style="margin: 0 auto;">
                                        ${l("bookOpen","",{size:16})} Gå til den store bøjningsguide ➔
                                    </button>
                                </div>
                                <button class="task-next-btn" id="restart-kong-btn">Prøv igen</button>
                            </div>
                        `,p.querySelector("#finish-guide-link-btn").onclick=()=>O("adjective_comparison"),p.querySelector("#restart-kong-btn").onclick=()=>{D=0,E=0,me()}}),r.appendChild(n)},t.appendChild(o)})}me(),h.appendChild(Q);const X=document.createElement("div");X.className="adj-panel",X.dataset.panel="tab_historie";const I=[{story:"Bogen koster 0 kroner, fordi biblioteket låner den ud. Det er helt ______.",correct:"gratis",options:["gratis","dyrt","svært","vigtigt"],explanation:"Når noget koster 0 kroner, er det gratis."},{story:"Manden steg ind i linje 5A i stedet for 2A og endte i den forkerte bydel. Han tog den ______ bus.",correct:"forkerte",options:["forkerte","rigtige","dyre","simple"],explanation:"Når man tager den bus, der kører et andet sted hen, er det den forkerte bus."},{story:"Hun har glemt koden til sit dankort og kan ikke betale. Det er et meget ______ problem.",correct:"stort",options:["stort","ligegyldigt","billigt","nemt"],explanation:"Ikke at kunne betale i et supermarked er et stort og vigtigt problem."},{story:"En cykel til 15.000 kroner koster rigtig mange penge. Den er meget ______.",correct:"dyr",options:["dyr","billig","gratis","ubrugelig"],explanation:"En cykel til så mange penge er en dyr cykel."},{story:"Kollegaen hjalp ham med at finde den bedste løsning på computeren. Det var et meget ______ råd.",correct:"nyttigt",options:["nyttigt","ubrugeligt","forkert","dyrt"],explanation:"Et råd, der hjælper én videre, er nyttigt og gavnligt."},{story:"Kagen smagte helt vidunderligt, og alle gæsterne tog to stykker. Kagen var ______.",correct:"god",options:["god","dårlig","svær","mangelfuld"],explanation:"Når kagen smager vidunderligt, er den god."},{story:"Vejledningen havde kun to simple trin: tryk på den grønne knap. Det var en ______ vejledning.",correct:"simpel",options:["simpel","kompliceret","svær","dyr"],explanation:"To enkle trin gør en vejledning simpel."},{story:"Han manglede sit pas og sit ID, så han kunne ikke komme ind i banken. Papirerne var ______.",correct:"mangelfulde",options:["mangelfulde","perfekte","gratis","lette"],explanation:"Når vigtige dokumenter mangler, er papirerne mangelfulde."}];let G=0,$=0;const v=document.createElement("div");v.className="task-card",X.appendChild(v);function pe(){const e=I[G];v.innerHTML=`
            <div class="task-top-bar">
                <span class="task-counter">${a("adj_situation_counter").replace("{current}",G+1).replace("{total}",I.length)}</span>
                <span class="task-score">${a("adj_score_label")} <strong>${$}</strong></span>
            </div>
            <div class="task-prompt-box">
                "${b(e.story)}"
                <div class="task-subprompt">${a("adj_story_subprompt")}</div>
            </div>
            <div class="task-options-grid" id="story-options"></div>
            <div id="story-feedback"></div>
        `,C(v);const t=v.querySelector("#story-options"),r=v.querySelector("#story-feedback");te(e.options).forEach(g=>{const o=document.createElement("button");o.className="task-opt-btn",o.textContent=g,o.onclick=()=>{t.querySelectorAll(".task-opt-btn").forEach(n=>n.disabled=!0),g===e.correct?(o.classList.add("correct"),$++,v.querySelector(".task-score strong").textContent=$,r.innerHTML=`
                        <div class="task-feedback-box correct">
                            <strong>Helt rigtigt!</strong> ${e.explanation}
                        </div>
                    `):(o.classList.add("wrong"),t.querySelectorAll(".task-opt-btn").forEach(n=>{n.textContent===e.correct&&n.classList.add("correct")}),r.innerHTML=`
                        <div class="task-feedback-box wrong">
                            <strong>Svaret er "${e.correct}":</strong> ${e.explanation}
                        </div>
                    `);const c=document.createElement("button");c.className="task-next-btn",G+1<I.length?(c.textContent="Næste situation ➔",c.onclick=()=>{G++,pe()}):(c.textContent=`Se resultat (${$}/${I.length})`,c.onclick=()=>{v.innerHTML=`
                            <div style="text-align:center; padding: 2rem;">
                                <div style="display: flex; justify-content: center; margin-bottom: 1rem;">${l("trophy","",{size:56})}</div>
                                <h2 style="font-size: 1.8rem; margin-bottom: 0.8rem; color: #FFFFFF;">Super flot forståelse af kvalitet og økonomi!</h2>
                                <p style="font-size: 1.15rem; color: #fed7aa; margin-bottom: 2rem;">Du fik <strong>${$}</strong> ud af <strong>${I.length}</strong> rigtige svar.</p>
                                <button class="task-next-btn" id="restart-story-btn">Prøv igen</button>
                            </div>
                        `,v.querySelector("#restart-story-btn").onclick=()=>{G=0,$=0,pe()}}),r.appendChild(c)},t.appendChild(o)})}pe(),h.appendChild(X);const Ee=P&&(P.subPath||P.activeTab||P.tab)||"tab_kontrast";ke(Ee),ue.appendChild(k)}export{He as renderAdjektiverKvalitetView};
