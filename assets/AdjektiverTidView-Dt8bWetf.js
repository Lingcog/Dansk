import{h as n,g as he,d as xe}from"./translations-bundle-YTSO-kTR.js";import{c as ye,d as je,i as $e,k as Le,l as b,m as L}from"./index-CcpUiu8l.js";import{s as Z}from"./shuffle-X2-kEKJo.js";import{r as l}from"./designSystemIcons-BbycS5p3.js";function ze(pe,I,P={}){pe.innerHTML="",ye(je());const v=document.createElement("div");v.className="view-container adjektiver-fysik-view adjektiver-tid-view";const ee=document.createElement("div");ee.className="top-bar";const G=document.createElement("button");if(G.className="back-btn",G.innerHTML=`← ${n("adj_back")}`,G.onclick=()=>I("top100_adjektiver"),ee.appendChild(G),v.appendChild(ee),$e()){const e=je(),t=document.createElement("div");t.className="adj-localhost-toggle-bar",t.innerHTML=`
            <div class="adj-toggle-label">
                <span class="adj-pulse-dot"></span>
                <strong>Localhost Nuance-vælger:</strong>
                <span class="adj-toggle-hint">Vælg mellem 4 mørke orange nuancer live:</span>
            </div>
            <div class="adj-toggle-buttons">
                ${Object.values(Le).map(r=>`
                    <button class="adj-nuance-btn ${r.id===e?"active":""}" 
                            data-nuance="${r.id}" 
                            title="${r.desc}">
                        ${r.name}
                    </button>
                `).join("")}
            </div>
        `,t.querySelectorAll(".adj-nuance-btn").forEach(r=>{r.onclick=()=>{const g=r.dataset.nuance;ye(g),t.querySelectorAll(".adj-nuance-btn").forEach(o=>{o.classList.toggle("active",o.dataset.nuance===g)})}}),v.appendChild(t)}function te(e){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const t=new SpeechSynthesisUtterance(e);t.lang="da-DK",t.rate=.9,window.speechSynthesis.speak(t)}const be=document.createElement("style");be.textContent=`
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

        .adjektiver-tid-view {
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
        .adjektiver-tid-view .top-bar {
            margin-bottom: 1.2rem;
        }
        .adjektiver-tid-view .back-btn {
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
        .adjektiver-tid-view .back-btn:hover {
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

        /* Tab 1: Single Stage Contrast Canvas */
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

        .contrast-single-stage {
            position: relative;
            overflow: hidden;
            background: var(--adj-surface-input, #1C0B03);
        }
        .contrast-single-stage img {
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
            .view-container.adjektiver-tid-view {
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
    `,v.appendChild(be);const re=document.createElement("div");re.className="adj-hero-header",re.innerHTML=`
        <h1>${n("top100_adj_f2_title")}</h1>
        <p>${n("top100_adj_f2_desc")}</p>
    `,v.appendChild(re);const O=document.createElement("div");O.className="adj-tabs-nav";const we=[{id:"tab_kontrast",label:n("adj_tab_1"),icon:l("eye","",{size:18})},{id:"tab_antonym",label:n("adj_tab_2"),icon:l("compare","",{size:18})},{id:"tab_synonym",label:n("adj_tab_3"),icon:l("refresh","",{size:18})},{id:"tab_barometer",label:n("adj_tab_4"),icon:l("thermometer","",{size:18})},{id:"tab_kongruens",label:n("adj_tab_5"),icon:l("puzzle","",{size:18})},{id:"tab_historie",label:n("adj_tab_6"),icon:l("bookOpen","",{size:18})}];let ue="tab_kontrast";we.forEach(e=>{const t=document.createElement("button");t.className=`adj-tab-btn ${e.id===ue?"active":""}`,t.dataset.tab=e.id,t.innerHTML=`<span class="adj-tab-icon">${e.icon}</span> <span>${e.label}</span>`,t.onclick=()=>fe(e.id),O.appendChild(t)}),v.appendChild(O);const h=document.createElement("div");v.appendChild(h);function fe(e){ue=e;const t=he();history.pushState(null,"","#/"+t+"/adjektiver_tid/"+e),O.querySelectorAll(".adj-tab-btn").forEach(r=>{r.classList.toggle("active",r.dataset.tab===e)}),h.querySelectorAll(".adj-panel").forEach(r=>{r.classList.toggle("active",r.dataset.panel===e)})}const ke=[{id:"par_1",wordA:{word:"ny",x:18,y:72,itemLabel:"Ny cykel",faelles:"en ny cykel",intet:"et nyt ur",flertal:"de nye sko",context:"Hun cykler på arbejde på en ny cykel."},wordB:{word:"gammel",x:32,y:68,itemLabel:"Gammel cykel",faelles:"en gammel taske",intet:"et gammelt hus",flertal:"de gamle bøger (bemærk: gamle!)",context:"Den gamle cykel står ved stationen."}},{id:"par_2",wordA:{word:"ung",x:48,y:65,itemLabel:"Ung studerende",faelles:"en ung kvinde",intet:"et ungt menneske",flertal:"de unge elever",context:"En ung kvinde venter på bussen."},wordB:{word:"gammel",x:62,y:74,itemLabel:"Gammel mand",faelles:"en gammel mand",intet:"et gammelt træ",flertal:"de gamle naboer",context:"En gammel mand sidder på bænken."}},{id:"par_3",wordA:{word:"tidlig",x:58,y:22,itemLabel:"Tidlig afgang",faelles:"en tidlig morgen",intet:"et tidligt tog",flertal:"de tidlige timer",context:"Hun tager et tidligt tog på arbejde."},wordB:{word:"sen",x:74,y:22,itemLabel:"Sen aften",faelles:"en sen aften",intet:"et sent tog",flertal:"de sene timer",context:"Han tager en sen bus hjem om aftenen."}},{id:"par_4",wordA:{word:"hurtig",x:82,y:55,itemLabel:"Hurtigt tog",faelles:"en hurtig bus",intet:"et hurtigt tog",flertal:"de hurtige cyklister",context:"Toget til København er meget hurtigt."},wordB:{word:"langsom",x:12,y:52,itemLabel:"Langsom gåtur",faelles:"en langsom bus",intet:"et langsomt tog",flertal:"de langsomme biler",context:"Bussen i myldretiden er meget langsom."}},{id:"par_5",wordA:{word:"kortvarig",x:38,y:34,itemLabel:"Kortvarig regn",faelles:"en kortvarig pause",intet:"et kortvarigt stop",flertal:"de kortvarige pauser",context:"De holder en kortvarig pause i arbejdet."},wordB:{word:"langvarig",x:44,y:45,itemLabel:"Langvarig ventetid",faelles:"en langvarig uddannelse",intet:"et langvarigt kursus",flertal:"de langvarige samtaler",context:"Ventetiden på bussen var meget langvarig."}},{id:"par_6",wordA:{word:"hyppig",x:25,y:36,itemLabel:"Hyppig afgang",faelles:"en hyppig gæst",intet:"et hyppigt problem",flertal:"de hyppige togafgange",context:"Afgangen med metroen er meget hyppig."},wordB:{word:"sjælden",x:88,y:38,itemLabel:"Sjælden bus",faelles:"en sjælden fugl",intet:"et sjældent syn",flertal:"de sjældne afgange",context:"Bussen til landsbyen er et sjældent syn."}},{id:"par_7",wordA:{word:"nuværende",x:68,y:48,itemLabel:"Nuværende køreplan",faelles:"den nuværende adresse",intet:"det nuværende arbejde",flertal:"de nuværende regler",context:"Kunderne kigger på den nuværende køreplan."},wordB:{word:"tidligere",x:72,y:62,itemLabel:"Tidligere billet",faelles:"den tidligere bolig",intet:"det tidligere job",flertal:"de tidligere priser",context:"De tidligere billetter gælder ikke mere."}},{id:"par_8",wordA:{word:"pludselig",x:52,y:82,itemLabel:"Pludseligt stop",faelles:"en pludselig lyd",intet:"et pludseligt stop",flertal:"de pludselige ændringer",context:"Det var et pludseligt stop ved krydset."},wordB:{word:"gradvis",x:35,y:84,itemLabel:"Gradvis fart",faelles:"en gradvis stigning",intet:"et gradvist fald",flertal:"de gradvise forbedringer",context:"Der er en gradvis stigning i billetprisen."}},{id:"par_9",wordA:{word:"travl",x:60,y:55,itemLabel:"Travl perron",faelles:"en travl dag",intet:"et travlt kontor",flertal:"de travle gader",context:"Perronen er meget travl om morgenen."},wordB:{word:"rolig",x:15,y:26,itemLabel:"Rolig krog",faelles:"en rolig aften",intet:"et roligt sted",flertal:"de rolige stunder",context:"Manden sidder i et roligt hjørne og drikker kaffe."}},{id:"par_10",wordA:{word:"forsinket",x:80,y:76,itemLabel:"Forsinket bus",faelles:"en forsinket bus",intet:"et forsinket tog",flertal:"de forsinkede passagerer",context:"Toget til Odense er 10 minutter forsinket."},wordB:{word:"punktlig",x:85,y:18,itemLabel:"Punktlig afgang",faelles:"en punktlig chauffør",intet:"et punktligt tog",flertal:"de punktlige afgange",context:"Toget til Odense er altid punktligt."}}],ne={};ke.forEach(e=>{ne[e.wordA.word]={me:e.wordA,other:e.wordB,pairId:e.id},ne[e.wordB.word]={me:e.wordB,other:e.wordA,pairId:e.id}});const C=document.createElement("div");C.className="adj-panel active",C.dataset.panel="tab_kontrast";const K=document.createElement("div");K.className="contrast-canvas-card";const R=document.createElement("div");R.className="contrast-control-bar";const ae=document.createElement("div");ae.className="contrast-instruction",ae.innerHTML=`${l("lightbulb","",{size:18})} <em>${n("adj_click_hotspot_hint")}</em>`,R.appendChild(ae);const w=document.createElement("button");w.className="pure-toggle-btn",w.innerHTML=`${l("image","",{size:16})} ${n("adj_pure_label")} <strong id="pure-status-label">${n("adj_status_off")}</strong>`;let T=!1;w.onclick=()=>{T=!T,j.classList.toggle("pure-mode",T),w.classList.toggle("active",T),w.querySelector("#pure-status-label").textContent=T?n("adj_status_on"):n("adj_status_off")},R.appendChild(w),K.appendChild(R);const j=document.createElement("div");j.className="contrast-single-stage",j.innerHTML='<img src="assets/station_indkoeb_vrimmel.jpg" alt="Station og indkøb - Tid og tempo" />',K.appendChild(j),C.appendChild(K);const x=document.createElement("div");x.className="adj-detail-card",x.style.display="none",C.appendChild(x);function oe(e){const t=ne[e];if(!t)return;te(t.me.word),j.querySelectorAll(".adj-hotspot").forEach(a=>{a.classList.remove("active","partner-active"),a.dataset.word===t.me.word?a.classList.add("active"):a.dataset.word===t.other.word&&a.classList.add("partner-active")});const r=he(),g=t.me.word==="gammel"&&t.pairId==="par_2"?"gammel_2":t.me.word,o=xe[g]?.[r]||(r!=="da"?xe[g]?.en:null),s=o?.meaning,c=o?.sentence;x.style.display="flex",x.innerHTML=`
            <div class="adj-detail-header">
                <div class="adj-title-group">
                    <span class="adj-main-word">${t.me.word}</span>
                    ${s?`<span class="adj-trans-meaning" style="font-size: 1.15rem; color: #fed7aa; font-weight: 600; margin-left: 0.6rem;">(${s})</span>`:""}
                    <button class="adj-tts-btn" id="card-tts-btn">${l("volume","",{size:16})} ${n("adj_listen_pronunciation")}</button>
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
                ${c?`<div class="adj-trans-sentence" style="font-size: 0.95rem; color: #94a3b8; font-style: italic; margin-top: 0.35rem;">"${c}"</div>`:""}
            </div>
        `,L(x),x.querySelector("#card-tts-btn").onclick=()=>te(t.me.word),x.querySelector("#card-swap-btn").onclick=()=>oe(t.other.word)}ke.forEach(e=>{const t=document.createElement("div");t.className="adj-hotspot",t.style.left=`${e.wordA.x}%`,t.style.top=`${e.wordA.y}%`,t.textContent="●",t.title=`${e.wordA.word} ➔ Modpol: ${e.wordB.word}`,t.dataset.word=e.wordA.word,t.onclick=()=>oe(e.wordA.word),j.appendChild(t);const r=document.createElement("div");r.className="adj-hotspot",r.style.left=`${e.wordB.x}%`,r.style.top=`${e.wordB.y}%`,r.textContent="●",r.title=`${e.wordB.word} ➔ Modpol: ${e.wordA.word}`,r.dataset.word=e.wordB.word,r.onclick=()=>oe(e.wordB.word),j.appendChild(r)}),h.appendChild(C);const Y=document.createElement("div");Y.className="adj-panel",Y.dataset.panel="tab_antonym";const S=[{stimulus:"Manden købte en <strong>NY</strong> cykel i butikken.",question:"Hvad er den cykel, han har haft i 15 år?",targetWord:"ny",correct:"gammel",options:["gammel","sen","langsom","kortvarig"],wrongExplanation:"Når noget er købt for nylig, er det nyt. Det modsatte af nyt er gammelt!",congruenceBonus:"En <strong>ny</strong> cykel ↔ En <strong>gammel</strong> cykel (og et nyt ur ↔ et gammelt ur)."},{stimulus:"Toget kører klokken 05:30 på en meget <strong>TIDLIG</strong> morgen.",question:"Hvad er toget, der først kører klokken 23:45?",targetWord:"tidlig",correct:"sen",options:["sen","langsom","rolig","ung"],wrongExplanation:"Tidlig og sen handler om tidspunktet på døgnet.",congruenceBonus:"En <strong>tidlig</strong> morgen ↔ En <strong>sen</strong> aften (et tidligt tog ↔ et sent tog)."},{stimulus:"Lyntoget til Odense er meget <strong>HURTIGT</strong>.",question:"Hvad er bussen, som holder for rødt lys hele tiden?",targetWord:"hurtig",correct:"langsom",options:["langsom","forsinket","gammel","tidlig"],wrongExplanation:"Forsinket betyder, at man kommer for sent. Men selve tempoet er langsomt!",congruenceBonus:"En <strong>hurtig</strong> bus ↔ En <strong>langsom</strong> bus (et hurtigt tog ↔ et langsomt tog)."},{stimulus:"Perronen på stationen er utrolig <strong>TRAVL</strong> klokken otte.",question:"Hvad er ventesalen, hvor der næsten ingen mennesker er?",targetWord:"travl",correct:"rolig",options:["rolig","sjælden","punktlig","kortvarig"],wrongExplanation:"Når der ikke er stress og mange mennesker, er der roligt.",congruenceBonus:"En <strong>travl</strong> dag ↔ En <strong>rolig</strong> dag (et travlt kontor ↔ et roligt kontor)."},{stimulus:"Bussen kom 15 minutter for sent og var <strong>FORSINKET</strong>.",question:"Hvad er toget, der ankommer præcis på sekundet?",targetWord:"forsinket",correct:"punktlig",options:["punktlig","hurtig","ny","tidlig"],wrongExplanation:"Når man overholder køreplanen præcist til tiden, er man punktlig!",congruenceBonus:"En <strong>forsinket</strong> bus ↔ En <strong>punktlig</strong> bus (et forsinket tog ↔ et punktligt tog)."},{stimulus:"Der kørte en <strong>UNG</strong> kvinde med bussen.",question:"Hvad kalder man personen, der er 85 år gammel?",targetWord:"ung",correct:"gammel",options:["gammel","sen","travl","tidligere"],wrongExplanation:"Modpolen til ung i alder er gammel.",congruenceBonus:"En <strong>ung</strong> person ↔ En <strong>gammel</strong> person (og de unge ↔ de gamle)."},{stimulus:"Det var et <strong>KORTVARIGT</strong> stop på to minutter.",question:"Hvad kalder man en ventetid på tre timer?",targetWord:"kortvarig",correct:"langvarig",options:["langvarig","langsom","forsinket","hyppig"],wrongExplanation:"Noget, der tager lang tid at gennemføre eller vente på, er langvarigt.",congruenceBonus:"Et <strong>kortvarigt</strong> stop ↔ En <strong>langvarig</strong> ventetid."},{stimulus:"Metroen i byen har en <strong>HYPPIG</strong> afgang hvert andet minut.",question:"Hvad er bussen, der kun kører én gang om dagen?",targetWord:"hyppig",correct:"sjælden",options:["sjælden","forsinket","rolig","sen"],wrongExplanation:"Noget, der sker tit, er hyppigt. Noget, der sker sjældent, har modsat frekvens!",congruenceBonus:"En <strong>hyppig</strong> afgang ↔ En <strong>sjælden</strong> afgang."},{stimulus:"De kigger på den <strong>NUVÆRENDE</strong> køreplan for i år.",question:"Hvad kalder man køreplanen fra sidste år?",targetWord:"nuværende",correct:"tidligere",options:["tidligere","gammel","sen","forsinket"],wrongExplanation:"Den der gælder nu er nuværende, og den førhenværende er tidligere.",congruenceBonus:"Den <strong>nuværende</strong> adresse ↔ Den <strong>tidligere</strong> adresse."},{stimulus:"Toget standsede med et <strong>PLUDSELIGT</strong> ryk.",question:"Hvad kalder man en forandring, der sker stille og roligt trin for trin?",targetWord:"pludselig",correct:"gradvis",options:["gradvis","langsom","rolig","forsinket"],wrongExplanation:"En gradvis ændring sker lidt efter lidt, modsat en pludselig hændelse.",congruenceBonus:"Et <strong>pludseligt</strong> stop ↔ En <strong>gradvis</strong> opbremsning."}];let H=0,_=0;const u=document.createElement("div");u.className="task-card",Y.appendChild(u);function se(){const e=S[H];u.innerHTML=`
            <div class="task-top-bar">
                <span class="task-counter">Duel ${H+1} af ${S.length}</span>
                <span class="task-score">Point: <strong>${_}</strong></span>
            </div>
            <div class="task-prompt-box">
                ${b(e.stimulus)}
                <div class="task-subprompt">${b(e.question)}</div>
            </div>
            <div class="task-options-grid" id="duel-options"></div>
            <div id="duel-feedback"></div>
        `,L(u);const t=u.querySelector("#duel-options"),r=u.querySelector("#duel-feedback");Z(e.options).forEach(o=>{const s=document.createElement("button");s.className="task-opt-btn",s.textContent=o,s.onclick=()=>{t.querySelectorAll(".task-opt-btn").forEach(d=>d.disabled=!0),o===e.correct?(s.classList.add("correct"),_++,u.querySelector(".task-score strong").textContent=_,te(e.correct.split(" ")[0]),r.innerHTML=`
                        <div class="task-feedback-box correct">
                            <strong>Rigtigt!</strong> Modpolen til <em>${e.targetWord}</em> er <strong>${e.correct}</strong>.<br>
                            <span style="display:inline-block; margin-top:0.5rem; color:#fed7aa;"><strong>Sætnings-par:</strong> ${b(e.congruenceBonus)}</span>
                        </div>
                    `):(s.classList.add("wrong"),t.querySelectorAll(".task-opt-btn").forEach(d=>{d.textContent===e.correct&&d.classList.add("correct")}),r.innerHTML=`
                        <div class="task-feedback-box wrong">
                            <strong>Ikke helt:</strong> ${e.wrongExplanation}<br>
                            Det rigtige svar er <strong>${e.correct}</strong>.
                        </div>
                    `),L(r);const a=document.createElement("button");a.className="task-next-btn",H+1<S.length?(a.textContent="Næste duel ➔",a.onclick=()=>{H++,se()}):(a.textContent=`Se resultat (${_}/${S.length})`,a.onclick=()=>{u.innerHTML=`
                            <div style="text-align:center; padding: 2rem;">
                                <div style="display: flex; justify-content: center; margin-bottom: 1rem;">${l("trophy","",{size:56})}</div>
                                <h2 style="font-size: 1.8rem; margin-bottom: 0.8rem; color: #FFFFFF;">Flot klaret i Antonym-duellen!</h2>
                                <p style="font-size: 1.15rem; color: #fed7aa; margin-bottom: 2rem;">Du fik <strong>${_}</strong> ud af <strong>${S.length}</strong> rigtige modpoler.</p>
                                <button class="task-next-btn" id="restart-duel-btn">Prøv igen</button>
                            </div>
                        `,u.querySelector("#restart-duel-btn").onclick=()=>{H=0,_=0,se()}}),r.appendChild(a)},t.appendChild(s)})}se(),h.appendChild(Y);const U=document.createElement("div");U.className="adj-panel",U.dataset.panel="tab_synonym";const z=[{word:"hurtig",sentence:"Toget kørte utrolig <strong>HURTIGT</strong>.",question:"Hvilket ord betyder ekstremt hurtigt?",correct:"lynhurtig",options:["lynhurtig","langsom","forsinket","tidlig"],explanation:'"Lynhurtig" betyder så hurtig som et lyn.'},{word:"ny",sentence:"Hun har købt en <strong>NY</strong> jakke i butikken.",question:"Hvilket ord understreger, at den aldrig er brugt før?",correct:"splinterny",options:["splinterny","gammeldags","pæn","sjælden"],explanation:'"Splinterny" bruges om ting, der lige er pakket ud af æsken.'},{word:"gammel",sentence:"Slottet i byen er meget <strong>GAMMELT</strong>.",question:"Hvilket ord betyder flere hundrede år gammelt?",correct:"urgammel / antik",options:["urgammel / antik","tidligere","langvarig","rolig"],explanation:'"Urgammel" og "antik" bruges om meget høj alder og historie.'},{word:"rolig",sentence:"Byen og gaden var helt <strong>ROLIG</strong> om natten.",question:"Hvilket ord betyder næsten det samme som rolig?",correct:"fredelig / stille",options:["fredelig / stille","travl","hurtig","sen"],explanation:'"Fredelig" og "stille" beskriver en atmosfære uden støj og stress.'},{word:"punktlig",sentence:"Chaufføren ankommer altid <strong>PUNKTLIGT</strong> på minuttet.",question:"Hvilket udtryk betyder det samme i daglig tale?",correct:"præcis til tiden",options:["præcis til tiden","tidligt om morgenen","i god behold","med det samme"],explanation:"At være punktlig betyder præcis at overholde det aftalte klokkeslæt."},{word:"kortvarig",sentence:"De holdt en <strong>KORTVARIG</strong> pause fra arbejdet.",question:"Hvilket ord beskriver noget, der kun varer et lille øjeblik?",correct:"midlertidig / kort",options:["midlertidig / kort","uendelig","forsinket","travl"],explanation:'"Midlertidig" og "kort" betyder, at det kun eksisterer i en begrænset stund.'},{word:"travl",sentence:"Kontoret havde en meget <strong>TRAVL</strong> uge.",question:"Hvilket ord betyder, at der er masser af pres og gøremål?",correct:"hektisk",options:["hektisk","rolig","tom","sjælden"],explanation:'"Hektisk" beskriver høj aktivitet med højt tempo og travlhed.'},{word:"pludselig",sentence:"Bilen bremsede med en <strong>PLUDSELIG</strong> bevægelse.",question:"Hvilket ord betyder næsten det samme?",correct:"uventet / brat",options:["uventet / brat","gradvis","langvarig","rolig"],explanation:'Et "brat" stop sker helt uden varsel og uventet.'},{word:"hyppig",sentence:"Der er <strong>HYPPIGE</strong> tog mellem byerne.",question:"Hvilket ord betyder næsten det samme?",correct:"tætte / regelmæssige",options:["tætte / regelmæssige","sjældne","langsomme","enkelte"],explanation:"Når togafgange er tætte og regelmæssige, afgår de hyppigt."},{word:"tidligere",sentence:"Han mødte sin <strong>TIDLIGERE</strong> kollega på banegården.",question:"Hvilket ord betyder det samme som tidligere?",correct:"forhenværende",options:["forhenværende","nuværende","kommende","punktlige"],explanation:'"Forhenværende" betyder en person eller stilling, man havde før i tiden.'}];let B=0,F=0;const f=document.createElement("div");f.className="task-card",U.appendChild(f);function ie(){const e=z[B];f.innerHTML=`
            <div class="task-top-bar">
                <span class="task-counter">Nuance ${B+1} af ${z.length}</span>
                <span class="task-score">Point: <strong>${F}</strong></span>
            </div>
            <div class="task-prompt-box">
                ${b(e.sentence)}
                <div class="task-subprompt">${b(e.question)}</div>
            </div>
            <div class="task-options-grid" id="synonym-options"></div>
            <div id="synonym-feedback"></div>
        `,L(f);const t=f.querySelector("#synonym-options"),r=f.querySelector("#synonym-feedback");Z(e.options).forEach(o=>{const s=document.createElement("button");s.className="task-opt-btn",s.textContent=o,s.onclick=()=>{t.querySelectorAll(".task-opt-btn").forEach(d=>d.disabled=!0),o===e.correct?(s.classList.add("correct"),F++,f.querySelector(".task-score strong").textContent=F,r.innerHTML=`
                        <div class="task-feedback-box correct">
                            <strong>Rigtigt!</strong> ${e.explanation}
                        </div>
                    `):(s.classList.add("wrong"),t.querySelectorAll(".task-opt-btn").forEach(d=>{d.textContent===e.correct&&d.classList.add("correct")}),r.innerHTML=`
                        <div class="task-feedback-box wrong">
                            <strong>Svaret er:</strong> ${e.correct}.<br>${e.explanation}
                        </div>
                    `);const a=document.createElement("button");a.className="task-next-btn",B+1<z.length?(a.textContent="Næste nuance ➔",a.onclick=()=>{B++,ie()}):(a.textContent=`Afslut synonymer (${F}/${z.length})`,a.onclick=()=>{f.innerHTML=`
                            <div style="text-align:center; padding: 2rem;">
                                <div style="display: flex; justify-content: center; margin-bottom: 1rem;">${l("trophy","",{size:56})}</div>
                                <h2 style="font-size: 1.8rem; margin-bottom: 0.8rem; color: #FFFFFF;">Godt tidsordforråd!</h2>
                                <p style="font-size: 1.15rem; color: #fed7aa; margin-bottom: 2rem;">Du fik <strong>${F}</strong> ud af <strong>${z.length}</strong> rigtige nuancer.</p>
                                <button class="task-next-btn" id="restart-syn-btn">Prøv igen</button>
                            </div>
                        `,f.querySelector("#restart-syn-btn").onclick=()=>{B=0,F=0,ie()}}),r.appendChild(a)},t.appendChild(s)})}ie(),h.appendChild(U);const W=document.createElement("div");W.className="adj-panel",W.dataset.panel="tab_barometer";const de=[{id:"f2_s1",title:"🏃 Skala 1: Hastighed og tempo",desc:"Arranger ordene efter hastighed fra langsomst til hurtigst:",lowLabel:"🐢 Langsomst",highLabel:"⚡ Hurtigst",correctOrder:["sneglelangsom","langsom","moderat","hurtig","lynhurtig"]},{id:"f2_s2",title:"🎂 Skala 2: Alder",desc:"Arranger ordene fra yngst til ældst:",lowLabel:"👶 Yngst",highLabel:"👴 Ældst",correctOrder:["spæd","ung","midaldrende","gammel","urgammel"]},{id:"f2_s3",title:"⏳ Skala 3: Varighed",desc:"Arranger begivenhederne fra kortest til længst varighed:",lowLabel:"⚡ Få sekunder",highLabel:"♾️ Meget lang tid",correctOrder:["kortvarig","midlertidig","langvarig","permanent"]},{id:"f2_s4",title:"🔄 Skala 4: Hyppighed",desc:"Arranger ordene efter hvor ofte noget sker:",lowLabel:"🚫 Næsten aldrig",highLabel:"🔁 Hele tiden",correctOrder:["sjælden","lejlighedsvis","hyppig","konstant"]},{id:"f2_s5",title:"🎯 Skala 5: Punktlighed og præcision",desc:"Arranger fra mest forsinket til absolut præcis:",lowLabel:"⚠️ Meget for sent",highLabel:"🎯 Lige til tiden",correctOrder:["meget forsinket","lidt forsinket","rettidig","punktlig"]},{id:"f2_s6",title:"📅 Skala 6: Aktualitet",desc:"Arranger stadierne i en proces fra fortid til nutid:",lowLabel:"📜 Fortid",highLabel:"📍 Lige nu",correctOrder:["tidligere","forhenværende","aktuel","nuværende"]}];let N=0;const y=document.createElement("div");y.className="task-card",W.appendChild(y);function le(){const e=de[N],t=e.correctOrder.length;let r=[],g=Z(e.correctOrder);const o=n(`adj_baro_${e.id}_title`)||e.title,s=n(`adj_baro_${e.id}_desc`)||e.desc,c=n(`adj_baro_${e.id}_low`)||e.lowLabel,a=n(`adj_baro_${e.id}_high`)||e.highLabel;y.innerHTML=`
            <div class="task-top-bar">
                <span class="task-counter">${n("adj_baro_counter").replace("{current}",N+1).replace("{total}",de.length)}</span>
                <span class="task-score">${o}</span>
            </div>
            <div class="task-prompt-box">
                <div style="font-size:1.3rem; font-weight:700; margin-bottom:0.4rem;">${o}</div>
                <div class="task-subprompt">${s}</div>
            </div>

            <div class="scale-indicators">
                <span>1. ${c}</span>
                <span>${t}. ${a}</span>
            </div>

            <div class="barometer-track" id="barometer-slots"></div>
            <div class="barometer-pool" id="barometer-chips"></div>

            <div style="display:flex; justify-content:center; gap:1rem; margin-top:1.5rem;">
                <button class="task-next-btn" style="background:#475569;" id="reset-scale-btn">${n("adj_baro_reset_btn")}</button>
                <button class="task-next-btn" id="check-scale-btn" disabled>${n("adj_baro_check_btn")}</button>
            </div>
            <div id="barometer-feedback" style="margin-top:1.2rem;"></div>
        `;const d=y.querySelector("#barometer-slots"),ve=y.querySelector("#barometer-chips"),me=y.querySelector("#check-scale-btn"),Fe=y.querySelector("#reset-scale-btn"),Q=y.querySelector("#barometer-feedback");function X(){d.innerHTML="";for(let m=0;m<t;m++){const i=document.createElement("div");i.className=`barometer-slot ${r[m]?"filled":""}`,i.textContent=r[m]?`${m+1}. ${r[m]}`:n("adj_baro_step").replace("{n}",m+1),r[m]&&(i.title=n("adj_baro_remove_tooltip"),i.onclick=()=>{r.splice(m,1),X()}),d.appendChild(i)}ve.innerHTML="",g.forEach(m=>{const i=document.createElement("button");i.className=`barometer-chip ${r.includes(m)?"used":""}`,i.textContent=m,i.onclick=()=>{r.length<t&&!r.includes(m)&&(r.push(m),X())},ve.appendChild(i)}),me.disabled=r.length!==t}Fe.onclick=()=>{r=[],Q.innerHTML="",X()},me.onclick=()=>{if(r.every((i,Ee)=>i===e.correctOrder[Ee])){Q.innerHTML=`
                    <div class="task-feedback-box correct">
                        <strong>${n("adj_baro_success")}</strong><br>
                        <em>${e.correctOrder.join(" ➔ ")}</em>
                    </div>
                `,me.style.display="none";const i=document.createElement("button");i.className="task-next-btn",N+1<de.length?(i.textContent=n("adj_baro_next_btn"),i.onclick=()=>{N++,le()}):(i.textContent=n("adj_baro_master_btn"),i.onclick=()=>{N=0,le()}),Q.appendChild(i)}else Q.innerHTML=`
                    <div class="task-feedback-box wrong">
                        <strong>${n("adj_baro_wrong")}</strong><br>
                        ${n("adj_baro_hint")}
                    </div>
                `},X()}le(),h.appendChild(W);const V=document.createElement("div");V.className="adj-panel",V.dataset.panel="tab_kongruens";const A=[{sentence:"Vi nåede det ______ tog mod Aarhus.",correct:"tidlige",options:["tidlig","tidligt","tidlige"],rule:'<strong>Bestemt form (det ... tog):</strong> Når der står <em>det</em> foran, ender adjektivet altid på <strong>-e</strong>: <em>det tidlige tog</em> (ikke "tidligt"!).'},{sentence:"Hun har købt et ______ ur i butikken.",correct:"nyt",options:["ny","nyt","nye"],rule:"<strong>Ubestemt intetkøn (et ur):</strong> Får <strong>-t</strong>: <em>et nyt ur</em> (en ny cykel)."},{sentence:"Manden kørte i det ______ tog.",correct:"hurtige",options:["hurtig","hurtigt","hurtige"],rule:"<strong>Bestemt form (det ... tog):</strong> Får altid <strong>-e</strong>: <em>det hurtige tog</em>."},{sentence:"Toget til København var meget ______.",correct:"hurtigt",options:["hurtig","hurtigt","hurtige"],rule:'<strong>Prædikativ form (toget var...):</strong> Tog er intetkøn ("et tog") ➔ <em>toget var hurtigt</em> (bussen var hurtig).'},{sentence:"Hvor er de ______ sko henne?",correct:"nye",options:["ny","nyt","nye"],rule:"<strong>Flertal (de sko):</strong> I flertal får adjektivet <strong>-e</strong>: <em>de nye sko</em>."},{sentence:"Manden boede i et ______ hus på landet.",correct:"gammelt",options:["gammel","gammelt","gamle"],rule:"<strong>Ubestemt intetkøn (et hus):</strong> Gammel hedder <em>gammelt</em> i intetkøn."},{sentence:"De to ______ venner gik en tur i parken.",correct:"gamle",options:["gammel","gammelt","gamle"],rule:"<strong>Flertal (to venner):</strong> Hedder <em>gamle</em> i flertal."},{sentence:"Vi ventede i en ______ pause.",correct:"kortvarig",options:["kortvarig","kortvarigt","kortvarige"],rule:"<strong>Ubestemt fælleskøn (en pause):</strong> Ingen endelse: <em>en kortvarig pause</em>."},{sentence:"Bussen var desværre ______ i morges.",correct:"forsinket",options:["forsinket","forsinkede","forsinketere"],rule:"<strong>Prædikativ ental (bussen var...):</strong> Fælleskøn ental: <em>bussen var forsinket</em> (busserne var forsinkede)."},{sentence:"Alle togene var ______ på grund af sneen.",correct:"forsinkede",options:["forsinket","forsinkede","forsinketere"],rule:"<strong>Prædikativ flertal (togene var...):</strong> Flertal får altid <strong>-e</strong>: <em>togene var forsinkede</em>."}];let q=0,E=0;const p=document.createElement("div");p.className="task-card",V.appendChild(p);function ce(){const e=A[q];p.innerHTML=`
            <div class="adj-grammar-link-box">
                <div style="display: flex; align-items: center; gap: 0.8rem;">
                    ${l("bookOpen","",{size:28})}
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
                <span class="task-counter">${n("adj_kongruens_counter").replace("{current}",q+1).replace("{total}",A.length)}</span>
                <span class="task-score">${n("adj_score_label")} <strong>${E}</strong></span>
            </div>
            <div class="task-prompt-box">
                ${b(e.sentence)}
                <div class="task-subprompt">${n("adj_kongruens_subprompt")}</div>
            </div>
            <div class="task-options-grid" id="kongruens-options"></div>
            <div id="kongruens-feedback"></div>
        `,L(p),p.querySelector("#go-comparison-guide-btn").onclick=()=>{I("adjective_comparison")};const t=p.querySelector("#kongruens-options"),r=p.querySelector("#kongruens-feedback");e.options.forEach(g=>{const o=document.createElement("button");o.className="task-opt-btn",o.textContent=g,o.onclick=()=>{t.querySelectorAll(".task-opt-btn").forEach(d=>d.disabled=!0),g===e.correct?(o.classList.add("correct"),E++,p.querySelector(".task-score strong").textContent=E,r.innerHTML=`
                        <div class="task-feedback-box correct">
                            <strong>Helt rigtigt!</strong><br>
                            ${e.rule}
                            <div>
                                <a class="feedback-grammar-link" id="feedback-link-grammar">
                                    ${l("bookOpen","",{size:16})} Læs hele reglen i bøjningsguiden her ➔
                                </a>
                            </div>
                        </div>
                    `):(o.classList.add("wrong"),t.querySelectorAll(".task-opt-btn").forEach(d=>{d.textContent===e.correct&&d.classList.add("correct")}),r.innerHTML=`
                        <div class="task-feedback-box wrong">
                            <strong>Forkert form:</strong> Rigtigt er <strong>${e.correct}</strong>.<br>
                            ${e.rule}
                            <div>
                                <a class="feedback-grammar-link" id="feedback-link-grammar">
                                    ${l("bookOpen","",{size:16})} Se bøjningsguiden for hjælp til -t og -e ➔
                                </a>
                            </div>
                        </div>
                    `);const c=r.querySelector("#feedback-link-grammar");c&&(c.onclick=()=>I("adjective_comparison"));const a=document.createElement("button");a.className="task-next-btn",q+1<A.length?(a.textContent="Næste sætning ➔",a.onclick=()=>{q++,ce()}):(a.textContent=`Se bøjningsresultat (${E}/${A.length})`,a.onclick=()=>{p.innerHTML=`
                            <div style="text-align:center; padding: 2rem;">
                                <div style="display: flex; justify-content: center; margin-bottom: 1rem;">${l("trophy","",{size:56})}</div>
                                <h2 style="font-size: 1.8rem; margin-bottom: 0.8rem; color: #FFFFFF;">Stærk tids-kongruens!</h2>
                                <p style="font-size: 1.15rem; color: #fed7aa; margin-bottom: 1.5rem;">Du fik <strong>${E}</strong> ud af <strong>${A.length}</strong> rigtige endelser.</p>
                                <div style="margin-bottom: 2rem;">
                                    <button class="adj-go-grammar-btn" id="finish-guide-link-btn" style="margin: 0 auto;">
                                        ${l("bookOpen","",{size:16})} Gå til den store bøjningsguide ➔
                                    </button>
                                </div>
                                <button class="task-next-btn" id="restart-kong-btn">Prøv igen</button>
                            </div>
                        `,p.querySelector("#finish-guide-link-btn").onclick=()=>I("adjective_comparison"),p.querySelector("#restart-kong-btn").onclick=()=>{q=0,E=0,ce()}}),r.appendChild(a)},t.appendChild(o)})}ce(),h.appendChild(V);const J=document.createElement("div");J.className="adj-panel",J.dataset.panel="tab_historie";const M=[{story:"Klokken er kun 05:00 om morgenen, og gaden er mørk. Det er en meget ______ morgen.",correct:"tidlig",options:["tidlig","sen","hurtig","ung"],explanation:"Fem om morgenen er et meget tidligt tidspunkt på døgnet."},{story:"Toget skulle have kørt klokken 14:10, men det kører først 14:40. Toget er ______.",correct:"forsinket",options:["forsinket","punktligt","tidligt","roligt"],explanation:"Når et tog kører en halv time for sent, er det forsinket."},{story:"Lyntoget stopper ikke i de små byer. Det er et meget ______ tog.",correct:"hurtigt",options:["hurtigt","langsomt","gammelt","tidligt"],explanation:"Et lyntog kører hurtigt forbi de små stationer."},{story:"Han har arbejdet som læge i 40 år. Han er en ______ mand nu.",correct:"gammel",options:["gammel","ung","ny","kortvarig"],explanation:"Efter 40 års arbejde er man en ældre eller gammel mand."},{story:"Mange mennesker løber for at nå deres tog på banegården. Der er meget ______.",correct:"travlt",options:["travlt","roligt","sjældent","forsinket"],explanation:"Når folk løber frem og tilbage, er der travlt på stationen."},{story:"Kaffen på bordet blev kold under mødet, fordi mødet var meget ______.",correct:"langvarigt",options:["langvarigt","kortvarigt","hurtigt","punktligt"],explanation:"Et langvarigt møde tager mange timer."},{story:"Bussen kører hvert femte minut hele dagen. Det er en meget ______ afgang.",correct:"hyppig",options:["hyppig","sjælden","rolig","tidlig"],explanation:"Afgange hvert 5. minut er særdeles hyppige."},{story:"Toget standsede med ét stort brag, helt uden varsel. Det var et ______ stop.",correct:"pludseligt",options:["pludseligt","gradvist","roligt","langsomt"],explanation:"Et stop uden varsel kaldes et pludseligt stop."}];let D=0,$=0;const k=document.createElement("div");k.className="task-card",J.appendChild(k);function ge(){const e=M[D];k.innerHTML=`
            <div class="task-top-bar">
                <span class="task-counter">${n("adj_situation_counter").replace("{current}",D+1).replace("{total}",M.length)}</span>
                <span class="task-score">${n("adj_score_label")} <strong>${$}</strong></span>
            </div>
            <div class="task-prompt-box">
                "${b(e.story)}"
                <div class="task-subprompt">${n("adj_story_subprompt")}</div>
            </div>
            <div class="task-options-grid" id="story-options"></div>
            <div id="story-feedback"></div>
        `,L(k);const t=k.querySelector("#story-options"),r=k.querySelector("#story-feedback");Z(e.options).forEach(g=>{const o=document.createElement("button");o.className="task-opt-btn",o.textContent=g,o.onclick=()=>{t.querySelectorAll(".task-opt-btn").forEach(a=>a.disabled=!0),g===e.correct?(o.classList.add("correct"),$++,k.querySelector(".task-score strong").textContent=$,r.innerHTML=`
                        <div class="task-feedback-box correct">
                            <strong>Helt rigtigt!</strong> ${e.explanation}
                        </div>
                    `):(o.classList.add("wrong"),t.querySelectorAll(".task-opt-btn").forEach(a=>{a.textContent===e.correct&&a.classList.add("correct")}),r.innerHTML=`
                        <div class="task-feedback-box wrong">
                            <strong>Svaret er "${e.correct}":</strong> ${e.explanation}
                        </div>
                    `);const c=document.createElement("button");c.className="task-next-btn",D+1<M.length?(c.textContent="Næste situation ➔",c.onclick=()=>{D++,ge()}):(c.textContent=`Se resultat (${$}/${M.length})`,c.onclick=()=>{k.innerHTML=`
                            <div style="text-align:center; padding: 2rem;">
                                <div style="display: flex; justify-content: center; margin-bottom: 1rem;">${l("trophy","",{size:56})}</div>
                                <h2 style="font-size: 1.8rem; margin-bottom: 0.8rem; color: #FFFFFF;">Super flot forståelse af tid og tempo!</h2>
                                <p style="font-size: 1.15rem; color: #fed7aa; margin-bottom: 2rem;">Du fik <strong>${$}</strong> ud af <strong>${M.length}</strong> rigtige svar.</p>
                                <button class="task-next-btn" id="restart-story-btn">Prøv igen</button>
                            </div>
                        `,k.querySelector("#restart-story-btn").onclick=()=>{D=0,$=0,ge()}}),r.appendChild(c)},t.appendChild(o)})}ge(),h.appendChild(J);const _e=P&&(P.subPath||P.activeTab||P.tab)||"tab_kontrast";fe(_e),pe.appendChild(v)}export{ze as renderAdjektiverTidView};
