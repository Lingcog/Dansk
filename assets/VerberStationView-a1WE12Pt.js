import{h as i,g as A,v as Se,x as Me,y as Ve,z as De,A as Pe,B as Ie}from"./translations-bundle-D79NwlJG.js";import{f as F,d as K}from"./index-D0wa0l8n.js";import{s as q}from"./shuffle-X2-kEKJo.js";import{g as E,r as U,a as Ke}from"./puzzle_slot_hints-B75U4nRH.js";function b(O){return O?O.replace(/[\p{Extended_Pictographic}\uFE0F]/gu,"").trim():""}function Ge(O,ye,h={}){O.innerHTML="",document.body&&document.body.removeAttribute("data-verb-nuance"),document.documentElement&&document.documentElement.removeAttribute("data-verb-nuance");const j=document.createElement("div");j.className="view-container verber-vrimmel-view";const be=document.createElement("div");be.className="top-bar";const J=document.createElement("button");if(J.className="back-btn",J.innerHTML=`← ${i("back")}`,J.onclick=()=>ye("top100_verber"),be.appendChild(J),j.appendChild(be),h&&h.returnView){const e=document.createElement("div");e.className="verb-return-nav-banner";const t=h.targetVerb?h.targetVerb.replace(/^at\s+/,""):"",n=t?`Du undersøger verbet: "at ${t}"`:"Velkommen til Verbumfladen";e.innerHTML=`
            <div class="vrn-left">
                <span class="vrn-pill">Verbum-flade</span>
                <div class="vrn-text">
                    <span class="vrn-title"><strong>${n}</strong></span>
                    <span class="vrn-sub">Se handlingen på billedet nedenfor med nutid og datid.</span>
                </div>
            </div>
            <button class="vrn-back-btn" id="vrn-back-to-substantiv">
                ← Tilbage til ${b(h.returnLabel||"Substantiver")}
            </button>
        `,e.querySelector("#vrn-back-to-substantiv").onclick=()=>{ye(h.returnView,{activeTab:h.returnTab||"tab_vrimmel"})},j.appendChild(e)}function w(e){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const t=new SpeechSynthesisUtterance(e);t.lang="da-DK",t.rate=.9,window.speechSynthesis.speak(t)}const we=document.createElement("style");we.textContent=`        :root {
            --verb-bg: #45050C;
            --verb-bg-glow: #660914;
            --verb-surface: #280D10;
            --verb-surface-hover: #381419;
            --verb-surface-input: #150608;
            --verb-border: #6B1F26;
            --verb-border-focus: #F87171;
            --verb-primary: #EF4444;
            --verb-primary-hover: #DC2626;
            --verb-glow: rgba(239, 68, 68, 0.45);
            --verb-text: #FFFFFF;
            --verb-text-muted: #FEE2E2;
            --verb-text-subtle: #FECACA;
        }

        body[data-verb-nuance] {
            background-color: var(--verb-bg, #45050C) !important;
            background-image: radial-gradient(circle at top right, var(--verb-bg-glow, #660914), var(--verb-bg, #45050C)) !important;
        }

        .verber-vrimmel-view {
            max-width: 1200px;
            margin: 0 auto;
            padding: 1rem 1.5rem 4rem;
            color: var(--verb-text, #f8fafc);
            font-family: var(--vp-font-family, 'Outfit', sans-serif);
        }

        .verb-return-nav-banner {
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: linear-gradient(135deg, rgba(255, 42, 85, 0.18), var(--verb-surface-input, #120205));
            border: 1.5px solid var(--verb-border, #5C121B);
            border-radius: 16px;
            padding: 0.9rem 1.4rem;
            margin-bottom: 1.8rem;
            gap: 1rem;
            flex-wrap: wrap;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.35);
            animation: fadeIn 0.3s ease;
        }
        .vrn-left {
            display: flex;
            align-items: center;
            gap: 0.9rem;
        }
        .vrn-pill {
            background: var(--verb-primary, #FF2A55);
            color: white;
            font-size: 0.8rem;
            font-weight: 800;
            text-transform: uppercase;
            padding: 0.35rem 0.75rem;
            border-radius: 20px;
            letter-spacing: 0.5px;
            box-shadow: 0 2px 10px var(--verb-glow, rgba(255, 42, 85, 0.4));
        }
        .vrn-text {
            display: flex;
            flex-direction: column;
            gap: 0.2rem;
        }
        .vrn-title {
            font-size: 1.1rem;
            color: #f8fafc;
        }
        .vrn-sub {
            font-size: 0.88rem;
            color: var(--verb-text-muted, #cbd5e1);
        }
        .vrn-back-btn {
            background: var(--verb-surface-input, #120205);
            border: 1.5px solid var(--verb-primary, #FF2A55);
            color: var(--verb-text-muted, #fca5a5);
            padding: 0.65rem 1.25rem;
            border-radius: 12px;
            font-weight: 700;
            font-size: 0.95rem;
            cursor: pointer;
            transition: all 0.2s ease;
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
        }
        .vrn-back-btn:hover {
            background: var(--verb-primary, #FF2A55);
            color: white;
            transform: translateY(-2px);
            box-shadow: 0 4px 14px var(--verb-glow);
        }

        .verber-hero-header {
            text-align: center;
            margin-bottom: 2rem;
        }
        .verber-hero-header h1 {
            font-size: 2.2rem;
            font-weight: 800;
            margin-bottom: 0.5rem;
            background: linear-gradient(135deg, var(--verb-primary, #FF2A55), #fb7185, #fbbf24);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .verber-hero-header p {
            color: var(--verb-text-muted, #94a3b8);
            font-size: 1.1rem;
            max-width: 780px;
            margin: 0 auto;
            line-height: 1.5;
        }

        /* Tabs Navigation */
        .verber-tabs {
            display: flex;
            justify-content: center;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin-bottom: 2rem;
            background: var(--verb-surface, #24070B);
            padding: 0.5rem;
            border-radius: 16px;
            border: 1px solid var(--verb-border, #5C121B);
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
        }
        .verber-tab-btn {
            background: transparent;
            color: var(--verb-text-muted, #94a3b8);
            border: none;
            padding: 0.65rem 1.1rem;
            border-radius: 12px;
            font-weight: 600;
            font-size: 0.92rem;
            cursor: pointer;
            transition: all 0.25s ease;
            display: flex;
            align-items: center;
            gap: 0.45rem;
        }
        .verber-tab-btn:hover {
            color: white;
            background: rgba(255, 255, 255, 0.08);
        }
        .verber-tab-btn.active {
            background: var(--verb-primary, #FF2A55);
            color: white;
            box-shadow: 0 4px 14px var(--verb-glow);
            font-weight: 700;
        }

        /* Panels */
        .verber-panel {
            display: none;
        }
        .verber-panel.active {
            display: block;
            animation: fadeIn 0.3s ease;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(6px); }
            to { opacity: 1; transform: translateY(0); }
        }

        /* Vrimmel Card & hotspots */
        .vrimmel-card {
            background: var(--verb-surface, #24070B);
            border-radius: 20px;
            border: 1px solid var(--verb-border, #5C121B);
            overflow: hidden;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
        }
        .radar-control-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 0.9rem 1.4rem;
            background: var(--verb-surface-input, #120205);
            border-bottom: 1px solid var(--verb-border, #5C121B);
            flex-wrap: wrap;
            gap: 0.8rem;
        }
        .pure-image-toggle-btn {
            background: rgba(255, 255, 255, 0.06);
            border: 1px solid var(--verb-border, #5C121B);
            color: #e2e8f0;
            padding: 0.5rem 1rem;
            border-radius: 10px;
            font-size: 0.9rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s ease;
            display: flex;
            align-items: center;
            gap: 0.4rem;
        }
        .pure-image-toggle-btn:hover {
            background: rgba(255, 255, 255, 0.12);
            color: white;
        }
        .pure-image-toggle-btn.active {
            background: var(--verb-primary, #FF2A55);
            border-color: var(--verb-primary, #FF2A55);
            color: white;
            box-shadow: 0 0 12px var(--verb-glow);
        }

        .vrimmel-stage {
            position: relative;
            width: 100%;
            user-select: none;
            overflow: hidden;
        }
        .vrimmel-stage img {
            width: 100%;
            display: block;
            object-fit: cover;
        }

        .vrimmel-hotspot {
            position: absolute;
            transform: translate(-50%, -50%);
            width: 36px;
            height: 36px;
            border-radius: 50%;
            background: var(--verb-primary, #FF2A55);
            border: 2px solid white;
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 800;
            font-size: 1rem;
            cursor: pointer;
            box-shadow: 0 0 16px var(--verb-glow);
            transition: all 0.25s ease;
            z-index: 10;
        }
        .vrimmel-hotspot:hover {
            transform: translate(-50%, -50%) scale(1.25);
            background: var(--verb-primary-hover, #E11D48);
            box-shadow: 0 0 22px var(--verb-primary, #FF2A55);
        }
        .vrimmel-hotspot.active {
            transform: translate(-50%, -50%) scale(1.3);
            background: #f59e0b;
            border-color: #fef08a;
            box-shadow: 0 0 22px #f59e0b;
        }
        .pure-mode .vrimmel-hotspot {
            opacity: 0 !important;
            pointer-events: none !important;
        }

        /* Detail card below vrimmel */
        .hotspot-detail-card {
            background: var(--verb-surface-input, #120205);
            border-radius: 16px;
            padding: 1.4rem;
            margin-top: 1.2rem;
            border: 1px solid var(--verb-border, #5C121B);
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 1.2rem;
            box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4);
        }
        .badge-verbum {
            background: rgba(255, 42, 85, 0.16);
            color: #FFFFFF;
            border: 1.5px solid var(--verb-primary, #FF2A55);
            padding: 0.25rem 0.75rem;
            border-radius: 12px;
            font-weight: 800;
            font-size: 0.82rem;
            text-transform: uppercase;
            box-shadow: 0 0 10px var(--verb-glow);
            letter-spacing: 0.5px;
        }
        .detail-main-word {
            font-size: 1.8rem;
            font-weight: 800;
            color: white;
            margin: 0.4rem 0 0.2rem;
        }
        .detail-forms {
            color: var(--verb-text-muted, #94a3b8);
            font-size: 1rem;
            margin-bottom: 0.4rem;
        }
        .detail-forms strong {
            color: #38bdf8;
        }
        .detail-sentence {
            color: #cbd5e1;
            font-size: 1.05rem;
            font-style: italic;
        }
        .listen-word-btn {
            background: var(--verb-primary, #FF2A55);
            color: white;
            border: none;
            padding: 0.7rem 1.4rem;
            border-radius: 12px;
            font-weight: 700;
            font-size: 1rem;
            cursor: pointer;
            transition: all 0.2s ease;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            box-shadow: 0 4px 14px var(--verb-glow);
        }
        .listen-word-btn:hover { 
            background: var(--verb-primary-hover, #E11D48); 
            transform: scale(1.05); 
        }

        /* Shared Card Layout for Exercises */
        .exercise-card {
            max-width: 820px;
            margin: 0 auto;
            background: var(--verb-surface, #24070B);
            border: 1px solid var(--verb-border, #5C121B);
            border-radius: 20px;
            padding: 2rem;
            text-align: center;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
        }
        .mission-badge {
            display: inline-block;
            background: rgba(255, 42, 85, 0.16);
            border: 1px solid var(--verb-primary, #FF2A55);
            color: var(--verb-text-muted, #FECDD3);
            font-size: 0.85rem;
            font-weight: 800;
            padding: 0.35rem 0.9rem;
            border-radius: 20px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 0.8rem;
        }
        .mission-clue-box {
            background: var(--verb-surface-input, #120205);
            border: 1px solid var(--verb-border, #5C121B);
            padding: 1.2rem;
            border-radius: 14px;
            margin: 1.2rem 0 1.5rem;
            font-size: 1.25rem;
            font-weight: 600;
            color: #f8fafc;
            line-height: 1.5;
        }
        .mission-options-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 1rem;
            margin-top: 1.2rem;
        }
        .mission-opt-btn {
            background: var(--verb-surface-input, #120205);
            border: 2px solid var(--verb-border, #5C121B);
            color: white;
            padding: 1rem;
            border-radius: 14px;
            font-size: 1.05rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .mission-opt-btn:hover {
            border-color: var(--verb-primary, #FF2A55);
            box-shadow: 0 0 12px var(--verb-glow);
            transform: translateY(-2px);
        }
        .mission-opt-btn.correct {
            background: rgba(34, 197, 94, 0.25) !important;
            border-color: #22c55e !important;
            color: #4ade80 !important;
            box-shadow: 0 0 14px rgba(34, 197, 94, 0.4) !important;
        }
        .mission-opt-btn.wrong {
            background: rgba(239, 68, 68, 0.25) !important;
            border-color: #ef4444 !important;
            color: #f87171 !important;
        }
        .mission-next-btn {
            background: var(--verb-primary, #FF2A55);
            color: white;
            border: none;
            padding: 0.8rem 1.6rem;
            border-radius: 12px;
            font-weight: 700;
            font-size: 1rem;
            cursor: pointer;
            margin-top: 1.5rem;
            transition: all 0.2s ease;
            box-shadow: 0 4px 14px var(--verb-glow);
        }
        .mission-next-btn:hover {
            background: var(--verb-primary-hover, #E11D48);
        }

        /* 2. Visual Detective Viewfinder */
        .detective-zoom-frame {
            position: relative;
            width: 100%;
            max-width: 580px;
            height: 240px;
            margin: 0 auto 1.2rem;
            border-radius: 18px;
            overflow: hidden;
            border: 2px solid var(--verb-primary, #FF2A55);
            background-repeat: no-repeat;
            background-size: 340%;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
        }
        .zoom-crosshair-badge {
            position: absolute;
            top: 12px;
            left: 12px;
            background: rgba(18, 2, 5, 0.88);
            border: 1px solid var(--verb-primary, #FF2A55);
            color: var(--verb-text-muted, #FECDD3);
            font-size: 0.8rem;
            font-weight: 800;
            padding: 0.3rem 0.8rem;
            border-radius: 20px;
            backdrop-filter: blur(4px);
        }

        /* 3. Context Actions (Find 3 handlinger) */
        .context-chips-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
            gap: 1rem;
            margin: 1.5rem 0;
        }
        .context-chip-btn {
            background: var(--verb-surface-input, #120205);
            border: 2px solid var(--verb-border, #5C121B);
            color: white;
            padding: 1.1rem 0.8rem;
            border-radius: 14px;
            font-size: 1.05rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.4rem;
        }
        .context-chip-btn:hover {
            border-color: #38bdf8;
            transform: translateY(-2px);
        }
        .context-chip-btn.found {
            background: rgba(34, 197, 94, 0.25) !important;
            border-color: #22c55e !important;
            color: #4ade80 !important;
            cursor: default;
        }
        .context-chip-btn.wrong-shake {
            background: rgba(239, 68, 68, 0.25) !important;
            border-color: #ef4444 !important;
            color: #f87171 !important;
            animation: shakeChip 0.4s ease;
        }
        @keyframes shakeChip {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-6px); }
            75% { transform: translateX(6px); }
        }
        .context-progress-pill {
            display: inline-block;
            background: rgba(56, 189, 248, 0.15);
            border: 1px solid #38bdf8;
            color: #38bdf8;
            font-size: 0.85rem;
            font-weight: 800;
            padding: 0.35rem 0.9rem;
            border-radius: 20px;
            margin-bottom: 0.8rem;
        }

        /* 4. Story */
        .story-container {
            max-width: 800px;
            margin: 0 auto;
        }
        .story-nav-pills {
            display: flex;
            justify-content: center;
            gap: 0.5rem;
            margin-bottom: 2rem;
            flex-wrap: wrap;
        }
        .story-nav-btn {
            background: var(--verb-surface, #24070B);
            border: 1px solid var(--verb-border, #5C121B);
            color: var(--verb-text-muted, #cbd5e1);
            padding: 0.6rem 1.2rem;
            border-radius: 20px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .story-nav-btn.active {
            background: var(--verb-primary, #FF2A55);
            color: white;
            border-color: var(--verb-primary, #FF2A55);
            box-shadow: 0 0 12px var(--verb-glow);
        }
        .story-step-card {
            background: var(--verb-surface-input, #120205);
            border: 1px solid var(--verb-border, #5C121B);
            border-radius: 16px;
            padding: 1.3rem;
            margin-bottom: 1rem;
            transition: all 0.3s ease;
        }
        .story-step-card.active-step {
            border-color: var(--verb-primary, #FF2A55);
            box-shadow: 0 4px 18px var(--verb-glow);
        }
        .story-options-row {
            display: flex;
            gap: 0.6rem;
            flex-wrap: wrap;
            margin-top: 0.8rem;
        }
        .story-opt-btn {
            background: var(--verb-surface, #24070B);
            border: 1px solid var(--verb-border, #5C121B);
            color: white;
            padding: 0.7rem 1.2rem;
            border-radius: 10px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .story-opt-btn:hover { 
            border-color: var(--verb-primary, #FF2A55); 
            box-shadow: 0 0 10px var(--verb-glow);
        }
        .story-opt-btn.correct { background: rgba(34, 197, 94, 0.25); border-color: #22c55e; color: #4ade80; }
        .story-opt-btn.wrong { background: rgba(239, 68, 68, 0.25); border-color: #ef4444; color: #f87171; }
        .story-explanation-box {
            background: var(--verb-surface-input, #120205);
            border: 1px solid var(--verb-border, #5C121B);
            border-radius: 16px;
            padding: 1.5rem;
            margin-top: 1.5rem;
            text-align: center;
        }

        /* 5. Synonyms & Antonyms */
        .synonym-card {
            max-width: 800px;
            margin: 0 auto;
            background: var(--verb-surface, #24070B);
            border: 1px solid var(--verb-border, #5C121B);
            border-radius: 20px;
            padding: 2rem;
            text-align: center;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
        }
        .synonym-type-badge {
            display: inline-block;
            padding: 0.4rem 1rem;
            border-radius: 20px;
            font-size: 0.85rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 1rem;
        }
        .badge-type-synonym {
            background: rgba(56, 189, 248, 0.2);
            color: #38bdf8;
            border: 1px solid #0284c7;
        }
        .badge-type-antonym {
            background: rgba(249, 115, 22, 0.2);
            color: #fb923c;
            border: 1px solid #ea580c;
        }
        .synonym-target-word {
            font-size: 2.2rem;
            font-weight: 800;
            color: white;
            margin: 0.5rem 0 1rem;
        }
        .synonym-target-word span {
            color: var(--verb-primary, #FF2A55);
            text-shadow: 0 0 14px var(--verb-glow);
        }

        /* =========================================
           6. SÆTNINGSBYGGER (UDFORSK & OPGAVER)
           ========================================= */
        .sentence-builder-card {
            max-width: 960px;
            margin: 0 auto;
            background: var(--verb-surface, #24070B);
            border: 1px solid var(--verb-border, #5C121B);
            border-radius: 20px;
            padding: 2rem;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
        }

        /* Sub-navigation for Tab 6 */
        .sb-sub-nav {
            display: flex;
            justify-content: center;
            gap: 1rem;
            margin-bottom: 2rem;
            border-bottom: 1px solid var(--verb-border, #5C121B);
            padding-bottom: 1rem;
            flex-wrap: wrap;
        }
        .sb-sub-btn {
            background: var(--verb-surface-input, #120205);
            color: var(--verb-text-muted, #94a3b8);
            border: 1px solid var(--verb-border, #5C121B);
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
            border-color: var(--verb-primary, #FF2A55);
            background: rgba(255, 42, 85, 0.1);
        }
        .sb-sub-btn.active {
            background: var(--verb-primary, #FF2A55);
            color: white;
            border-color: var(--verb-border-focus, #FF3355);
            box-shadow: 0 4px 15px var(--verb-glow);
        }

        /* Grammar Legend */
        .grammar-legend-bar {
            display: flex;
            justify-content: center;
            flex-wrap: wrap;
            gap: 1.2rem;
            margin-bottom: 1.5rem;
            padding: 0.6rem 1rem;
            background: var(--verb-surface-input, #120205);
            border-radius: 12px;
            border: 1px solid var(--verb-border, #5C121B);
            font-size: 0.85rem;
        }
        .grammar-legend-item { display: flex; align-items: center; gap: 0.4rem; }
        .legend-chip { width: 12px; height: 12px; border-radius: 3px; display: inline-block; }
        .chip-substantiv { background: #22c55e; box-shadow: 0 0 6px rgba(34, 197, 94, 0.6); }
        .chip-verbum { background: var(--verb-primary, #FF2A55); box-shadow: 0 0 8px var(--verb-glow); }
        .chip-adjektiv { background: #f97316; box-shadow: 0 0 6px rgba(249, 115, 22, 0.6); }
        .chip-sted { background: #0284c7; box-shadow: 0 0 6px rgba(2, 132, 199, 0.6); }
        .chip-tid { background: #8b5cf6; box-shadow: 0 0 6px rgba(139, 92, 246, 0.6); }

        /* Free Builder Styles */
        .sb-category-row {
            margin-bottom: 1.3rem;
            background: var(--verb-surface-input, #120205);
            border-radius: 14px;
            padding: 1rem 1.2rem;
            border: 1px solid var(--verb-border, #5C121B);
            border-left: 4px solid #64748b;
        }
        .sb-cat-subjekt { border-left-color: #22c55e; }
        .sb-cat-verbum { border-left-color: var(--verb-primary, #FF2A55); }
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
        .badge-cat-verbum { background: rgba(255, 42, 85, 0.18); color: #FFFFFF; border: 1.5px solid var(--verb-primary, #FF2A55); box-shadow: 0 0 10px var(--verb-glow); }
        .badge-cat-objekt { background: rgba(34, 197, 94, 0.15); color: #4ade80; border: 1px solid rgba(34, 197, 94, 0.3); }
        .badge-cat-sted { background: rgba(2, 132, 199, 0.15); color: #60a5fa; border: 1px solid rgba(2, 132, 199, 0.3); }

        .sb-chips-grid {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
        }
        .sb-chip-btn {
            background: var(--verb-surface, #24070B);
            color: #cbd5e1;
            border: 1px solid var(--verb-border, #5C121B);
            padding: 0.55rem 1rem;
            border-radius: 10px;
            font-size: 0.95rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .sb-chip-btn:hover {
            color: white;
            border-color: var(--verb-border-focus, #FF3355);
            transform: translateY(-2px);
        }
        .sb-chip-btn.selected {
            font-weight: 800 !important;
            transform: translateY(-2px);
        }
        .sb-cat-subjekt .sb-chip-btn.selected {
            background: linear-gradient(135deg, #16a34a 0%, #15803d 100%) !important;
            color: #FFFFFF !important;
            border: 1.5px solid #86efac !important;
            box-shadow: 0 4px 16px rgba(34, 197, 94, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.2) inset !important;
            text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4) !important;
        }
        .sb-cat-verbum .sb-chip-btn.selected {
            background: linear-gradient(135deg, var(--verb-primary, #dc2626) 0%, #800A18 100%) !important;
            color: #FFFFFF !important;
            border: 1.5px solid var(--verb-border-focus, #fca5a5) !important;
            box-shadow: 0 4px 16px var(--verb-glow, rgba(239, 68, 68, 0.6)) !important;
            text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4) !important;
        }
        .sb-cat-objekt .sb-chip-btn.selected {
            background: linear-gradient(135deg, #16a34a 0%, #15803d 100%) !important;
            color: #FFFFFF !important;
            border: 1.5px solid #86efac !important;
            box-shadow: 0 4px 16px rgba(34, 197, 94, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.2) inset !important;
            text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4) !important;
        }
        .sb-cat-sted .sb-chip-btn.selected {
            background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%) !important;
            color: #FFFFFF !important;
            border: 1.5px solid #93c5fd !important;
            box-shadow: 0 4px 16px rgba(2, 132, 199, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.2) inset !important;
            text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4) !important;
        }

        /* Live Result Box */
        .sb-live-box {
            background: var(--verb-surface-input, #120205);
            border: 2px solid var(--verb-border, #5C121B);
            border-radius: 16px;
            padding: 1.4rem;
            margin-top: 1.5rem;
            text-align: center;
            box-shadow: 0 6px 20px rgba(0, 0, 0, 0.35);
        }
        .sb-live-label {
            font-size: 0.8rem;
            color: var(--verb-text-muted, #94a3b8);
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
        .word-verbum { 
            color: var(--verb-primary, #FF2A55); 
            text-shadow: 0 0 10px var(--verb-glow);
        }
        .word-adjektiv { color: #fb923c; }
        .word-sted { color: #60a5fa; }
        .word-tid { color: #c084fc; }

        .sb-listen-btn {
            background: var(--verb-surface, #24070B);
            color: #f8fafc;
            border: 1.5px solid var(--verb-primary, #FF2A55);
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
            background: rgba(255, 42, 85, 0.2);
            box-shadow: 0 0 15px var(--verb-glow);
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
            background: var(--verb-surface-input, #120205);
            color: var(--verb-text-muted, #94a3b8);
            border: 1px solid var(--verb-border, #5C121B);
            font-size: 0.8rem;
            font-weight: 700;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.2s;
        }
        .sb-task-pill.active {
            border-color: var(--verb-border-focus, #FF3355);
            color: white;
            background: var(--verb-primary, #FF2A55);
            box-shadow: 0 0 10px var(--verb-glow);
        }
        .sb-task-pill.done {
            background: #22c55e;
            color: #0f172a;
            border-color: #22c55e;
        }

        /* Step 1: Semantic Match */
        .sb-context-card {
            background: var(--verb-surface-input, #120205);
            border: 1px solid var(--verb-border, #5C121B);
            border-radius: 14px;
            padding: 1.2rem;
            margin-bottom: 1.5rem;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
        }
        .sb-context-title {
            font-size: 1.05rem;
            color: var(--verb-text-muted, #94a3b8);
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
        .sb-context-chip.subjekt, .sb-context-chip.objekt { background: rgba(34, 197, 94, 0.15); color: #4ade80; border: 1px solid rgba(34, 197, 94, 0.35); }
        .sb-context-chip.verbum { 
            background: rgba(255, 42, 85, 0.18); 
            color: #FFFFFF; 
            border: 1.5px solid var(--verb-primary, #FF2A55); 
            box-shadow: 0 0 10px var(--verb-glow);
        }
        .sb-context-chip.sted { background: rgba(2, 132, 199, 0.15); color: #93c5fd; border: 1px solid rgba(2, 132, 199, 0.35); }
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
            background: rgba(255, 42, 85, 0.08);
            border: 1px solid rgba(255, 42, 85, 0.3);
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
            background: var(--verb-surface-input, #120205);
            color: white;
            border: 2px solid var(--verb-border, #5C121B);
            padding: 1rem 1.2rem;
            border-radius: 14px;
            font-size: 1.1rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
            text-align: center;
        }
        .sb-option-btn:hover {
            border-color: var(--verb-primary, #FF2A55);
            box-shadow: 0 0 14px var(--verb-glow);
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

        /* Step 2: Puzzle (ORPUSLESPILLET) - SKARPT LYSENDE VERBUM */
        .sb-puzzle-section {
            background: var(--verb-surface-input, #120205);
            border: 1.5px solid var(--verb-border, #5C121B);
            border-radius: 16px;
            padding: 1.5rem;
            margin-top: 1.5rem;
            animation: fadeIn 0.35s ease;
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5);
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
            color: var(--verb-text-muted, #94a3b8);
            margin-bottom: 1.2rem;
        }
        .sb-puzzle-slots {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
            gap: 1rem;
            margin-bottom: 1.5rem;
        }
        .sb-puzzle-slot {
            background: #0d0205;
            border: 2px dashed #4E2028;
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
            box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.5);
        }
        .sb-puzzle-slot.slot-0 {
            border-color: rgba(34, 197, 94, 0.55);
            background: linear-gradient(180deg, rgba(34, 197, 94, 0.08) 0%, #0d0205 100%);
        }
        .sb-puzzle-slot.slot-1 {
            border-color: var(--verb-primary, #FF2A55);
            background: linear-gradient(180deg, rgba(255, 42, 85, 0.14) 0%, #0d0205 100%);
            box-shadow: inset 0 0 16px rgba(255, 42, 85, 0.18), 0 0 12px var(--verb-glow);
        }
        .sb-puzzle-slot.slot-2 {
            border-color: rgba(34, 197, 94, 0.55);
            background: linear-gradient(180deg, rgba(34, 197, 94, 0.08) 0%, #0d0205 100%);
        }
        .sb-puzzle-slot.slot-3 {
            border-color: rgba(56, 189, 248, 0.55);
            background: linear-gradient(180deg, rgba(56, 189, 248, 0.08) 0%, #0d0205 100%);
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
        .sb-puzzle-slot.slot-1 .slot-trans { color: var(--verb-text-muted, #FECDD3); }
        .sb-puzzle-slot.slot-2 .slot-trans { color: #86efac; }
        .sb-puzzle-slot.slot-3 .slot-trans { color: #7dd3fc; }

        .sb-puzzle-slot .slot-role {
            font-size: 0.78rem;
            text-transform: uppercase;
            letter-spacing: 0.8px;
            margin-top: 0.35rem;
            font-weight: 800;
            opacity: 0.95;
        }
        .sb-puzzle-slot.slot-0 .slot-role { color: #4ade80; }
        .sb-puzzle-slot.slot-1 .slot-role { 
            color: var(--verb-primary, #FF2A55); 
            text-shadow: 0 0 8px var(--verb-glow);
        }
        .sb-puzzle-slot.slot-2 .slot-role { color: #4ade80; }
        .sb-puzzle-slot.slot-3 .slot-role { color: #38bdf8; }

        .sb-puzzle-slot.filled {
            border-style: solid;
            background: var(--verb-surface, #24070B);
            box-shadow: 0 4px 14px rgba(0, 0, 0, 0.45);
        }
        .sb-puzzle-slot.filled.slot-0 { border-color: #22c55e; }
        .sb-puzzle-slot.filled.slot-1 { 
            border: 2px solid var(--verb-primary, #FF2A55); 
            background: linear-gradient(135deg, rgba(255, 42, 85, 0.32) 0%, #0d0205 100%);
            box-shadow: 0 0 20px var(--verb-glow);
        }
        .sb-puzzle-slot.filled.slot-2 { border-color: #22c55e; }
        .sb-puzzle-slot.filled.slot-3 { border-color: #0284c7; }
        .sb-puzzle-slot.filled .slot-filled-word {
            font-weight: 800;
            font-size: 1.25rem;
            line-height: 1.2;
            color: #ffffff;
            margin-bottom: 0.15rem;
            text-shadow: 0 1px 4px rgba(0, 0, 0, 0.8);
        }
        .sb-puzzle-slot.filled.slot-1 .slot-filled-word {
            text-shadow: 0 0 10px var(--verb-glow);
        }
        .sb-puzzle-slot.filled .slot-remove {
            position: absolute;
            top: 6px;
            right: 8px;
            font-size: 0.85rem;
            color: var(--verb-text-muted, #94a3b8);
            transition: color 0.2s;
        }
        .sb-puzzle-slot.filled:hover .slot-remove {
            color: var(--verb-primary, #FF2A55);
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
            background: #0d0205;
            border: 1px solid var(--verb-border, #5C121B);
            border-radius: 12px;
            min-height: 60px;
        }
        .sb-puzzle-chip {
            background: var(--verb-surface, #24070B);
            color: white;
            border: 2px solid var(--verb-border, #5C121B);
            padding: 0.65rem 1.2rem;
            border-radius: 10px;
            font-size: 1rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .sb-puzzle-chip:hover {
            border-color: var(--verb-primary, #FF2A55);
            box-shadow: 0 0 12px var(--verb-glow);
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
            box-shadow: 0 0 14px rgba(34, 197, 94, 0.3);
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
            background: var(--verb-primary, #FF2A55);
            color: white;
            border: none;
            padding: 0.7rem 1.4rem;
            border-radius: 10px;
            font-size: 1rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
            box-shadow: 0 4px 14px var(--verb-glow);
        }
        .sb-action-btn:hover {
            background: var(--verb-primary-hover, #E11D48);
            transform: translateY(-2px);
        }

        /* 7. Time Training (Nutid vs. Datid) */
        .time-marker-badge {
            display: inline-block;
            background: rgba(168, 85, 247, 0.2);
            border: 1px solid #a855f7;
            color: #c084fc;
            font-size: 0.85rem;
            font-weight: 800;
            padding: 0.35rem 0.9rem;
            border-radius: 20px;
            margin-bottom: 0.8rem;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        .time-sentence-box {
            background: var(--verb-surface-input, #120205);
            border: 1px solid var(--verb-border, #5C121B);
            padding: 1.4rem;
            border-radius: 16px;
            margin: 1.2rem 0 1.5rem;
            font-size: 1.35rem;
            line-height: 1.6;
            color: #f8fafc;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.35);
        }
        .time-sentence-box mark {
            background: rgba(168, 85, 247, 0.25);
            color: #d8b4fe;
            border-radius: 6px;
            padding: 0.1rem 0.4rem;
            border: 1px solid rgba(168, 85, 247, 0.4);
            font-weight: 800;
        }
        .time-options-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 1.2rem;
            margin: 1.5rem 0;
        }
        .time-opt-btn {
            background: var(--verb-surface-input, #120205);
            border: 2px solid var(--verb-border, #5C121B);
            color: white;
            padding: 1.2rem;
            border-radius: 14px;
            font-size: 1.2rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 0.3rem;
        }
        .time-opt-btn span.form-label {
            font-size: 0.8rem;
            color: var(--verb-text-muted, #94a3b8);
            text-transform: uppercase;
            font-weight: 800;
        }
        .time-opt-btn:hover {
            border-color: #a855f7;
            transform: translateY(-2px);
        }
        .time-opt-btn.correct {
            background: rgba(34, 197, 94, 0.25) !important;
            border-color: #22c55e !important;
            color: #4ade80 !important;
        }
        .time-opt-btn.wrong {
            background: rgba(239, 68, 68, 0.25) !important;
            border-color: #ef4444 !important;
            color: #f87171 !important;
        }
    `,j.appendChild(we);const me=document.createElement("div");me.className="verber-hero-header",me.innerHTML=`
        <h1>${b(i("top100_verber_scene5_title"))}</h1>
        <p>${i("top100_verber_scene5_desc")}</p>
    `,j.appendChild(me);const W=document.createElement("div");W.className="verber-tabs";const Be=[{id:"tab_vrimmel",label:i("verber_tab_1")},{id:"tab_detektiv",label:i("verber_tab_2")},{id:"tab_handlinger",label:i("verber_tab_3")},{id:"tab_historie",label:i("verber_tab_4")},{id:"tab_synonym_antonym",label:i("verber_tab_5")},{id:"tab_saetning",label:i("verber_tab_6")},{id:"tab_tid_boejning",label:i("verber_tab_7")}];let ze="tab_vrimmel";Be.forEach(e=>{const t=document.createElement("button");t.className=`verber-tab-btn ${e.id===ze?"active":""}`,t.dataset.tab=e.id,t.innerHTML=b(e.label),t.onclick=()=>Ce(e.id),W.appendChild(t)}),j.appendChild(W);const z=document.createElement("div");j.appendChild(z);function Ce(e){ze=e;const t=A();history.pushState(null,"","#/"+t+"/verber_station/"+e),W.querySelectorAll(".verber-tab-btn").forEach(n=>{n.classList.toggle("active",n.dataset.tab===e)}),z.querySelectorAll(".verber-panel").forEach(n=>{n.classList.toggle("active",n.dataset.panel===e)})}const Le=[{word:"at rejse",nutid:"rejser",datid:"rejste",x:55,y:50,sentence:"Passagererne rejser sammen med toget til Jylland."},{word:"at trække",nutid:"trækker",datid:"trak",x:38,y:70,sentence:"Kvinden trækker en tung rullekuffert."},{word:"at betale",nutid:"betaler",datid:"betalte",x:12,y:72,sentence:"Kunden betaler med sit betalingskort."},{word:"at købe",nutid:"køber",datid:"købte",x:10,y:65,sentence:"Manden køber en togbillet i automaten."},{word:"at sælge",nutid:"sælger",datid:"solgte",x:8,y:68,sentence:"Kiosken sælger aviser og varme drikke."},{word:"at vælge",nutid:"vælger",datid:"valgte",x:16,y:58,sentence:"Han vælger en god plads ved vinduet."},{word:"at gælde",nutid:"gælder",datid:"gjaldt",x:25,y:50,sentence:"Billetten gælder i to timer fra nu."},{word:"at virke",nutid:"virker",datid:"virkede",x:22,y:45,sentence:"Billetautomaten virker hurtigt og nemt."},{word:"at mangle",nutid:"mangler",datid:"manglede",x:80,y:78,sentence:"Han mangler sit rejsekort i pungen."},{word:"at begynde",nutid:"begynder",datid:"begyndte",x:50,y:15,sentence:"Rejsen mod vest begynder nu."},{word:"at starte",nutid:"starter",datid:"startede",x:52,y:20,sentence:"Toget starter med at køre ud af hallen."},{word:"at slutte",nutid:"slutter",datid:"sluttede",x:52,y:22,sentence:"Togrejsen slutter først sent i aften."},{word:"at kalde",nutid:"kalder",datid:"kaldte",x:68,y:30,sentence:"Højttaleren kalder passagererne til sporet."},{word:"at bestemme",nutid:"bestemmer",datid:"bestemte",x:30,y:60,sentence:"Køreplanen bestemmer afgangstidspunktet."},{word:"at skabe",nutid:"skaber",datid:"skabte",x:65,y:40,sentence:"Rejsen skaber mange nye oplevelser."},{word:"at kunne",nutid:"kan",datid:"kunne",x:82,y:65,sentence:"Han kan heldigvis nå toget til tiden."},{word:"at skulle",nutid:"skal",datid:"skulle",x:60,y:60,sentence:"Passagererne skal vise gyldig billet."},{word:"at ville",nutid:"vil",datid:"ville",x:22,y:68,sentence:"Kvinden vil købe en flaske vand i kiosken."},{word:"at blive",nutid:"bliver",datid:"blev",x:70,y:22,sentence:"Toget bliver ikke forsinket i dag."},{word:"at få",nutid:"får",datid:"fik",x:18,y:70,sentence:"Hun får sin togbillet udskrevet."}],Y=document.createElement("div");Y.className="verber-panel active",Y.dataset.panel="tab_vrimmel";const Z=document.createElement("div");Z.className="vrimmel-card";const ge=document.createElement("div");ge.className="radar-control-bar";const R=document.createElement("button");R.className="pure-image-toggle-btn";const He=e=>{const t=A()==="en";R.innerHTML=e?`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg><span>${t?"Show markers":"Vis pegefelter"}</span>`:`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg><span>${t?"Hide markers":"Skjul pegefelter"}</span>`};He(!1);let X=!1;R.onclick=()=>{X=!X,M.classList.toggle("pure-mode",X),R.classList.toggle("active",X),He(X)},ge.appendChild(R),Z.appendChild(ge);const M=document.createElement("div");M.className="vrimmel-stage";const ue=document.createElement("img");ue.src="assets/verber_station_vrimmel.jpg",ue.alt="Banegården vrimlebillede",M.appendChild(ue);const _=document.createElement("div");_.className="hotspot-detail-card",_.style.display="none",Le.forEach(e=>{const t=document.createElement("div");t.className="vrimmel-hotspot",t.style.left=`${e.x}%`,t.style.top=`${e.y}%`,t.textContent="?",t.title=`${e.word} (${e.nutid} / ${e.datid})`,t.onclick=()=>{M.querySelectorAll(".vrimmel-hotspot").forEach(d=>d.classList.remove("active")),t.classList.add("active");const n=A(),l=Se[e.word]?.[n]||(n!=="da"?Se[e.word]?.en:null),o=l?.meaning,r=l?.sentence;_.style.display="flex",_.innerHTML=`
                <div>
                    <span class="badge-verbum">${b(i("verber_badge_verbum"))}</span>
                    <div class="detail-main-word">
                        ${e.word}
                        ${o?`<span style="font-size: 1.1rem; color: #94a3b8; font-weight: 500; margin-left: 0.5rem;">(${o})</span>`:""}
                    </div>
                    <div class="detail-forms">${i("verber_form_nutid")} <strong>${e.nutid}</strong> &nbsp;|&nbsp; ${i("verber_form_datid")} <strong>${e.datid}</strong></div>
                    <div class="detail-sentence">"${F(e.sentence)}"</div>
                    ${r?`<div style="font-size: 0.95rem; color: #94a3b8; font-style: italic; margin-top: 0.2rem;">"${r}"</div>`:""}
                </div>
                <div>
                    <button class="listen-word-btn" id="listen-station-verb-btn">${b(i("verber_listen_word"))}</button>
                </div>
            `,K(_),_.querySelector("#listen-station-verb-btn").onclick=()=>{w(e.word)},w(e.word)},M.appendChild(t)}),Z.appendChild(M),Y.appendChild(Z),Y.appendChild(_),z.appendChild(Y);const ee=document.createElement("div");ee.className="verber-panel",ee.dataset.panel="tab_detektiv";const ve=[{title:"Mission 1 af 8",cropX:38,cropY:70,question:"Kig på personen med den store rullekuffert på perronen. Hvad gør personen?",options:[{text:"Trækker kufferten hen over perronen",correct:!0},{text:"Sover på en bænk ved sporet",correct:!1},{text:"Spiser en sandwich i kiosken",correct:!1}]},{title:"Mission 2 af 8",cropX:12,cropY:72,question:"Kig på kunden ved kassen i stationskiosken. Hvad gør kunden?",options:[{text:"Kører i bus mod byen",correct:!1},{text:"Betaler med sit kort for varerne",correct:!0},{text:"Løber en tur i parken",correct:!1}]},{title:"Mission 3 af 8",cropX:10,cropY:65,question:"Kig på manden ved automaten. Hvad gør han?",options:[{text:"Køber en togbillet i automaten",correct:!0},{text:"Læser en avis i sengen",correct:!1},{text:"Skriver en besked på tavlen",correct:!1}]},{title:"Mission 4 af 8",cropX:55,cropY:50,question:"Kig på passagererne med billetterne på perronen. Hvad skal de?",options:[{text:"Skal rejse med toget mod Jylland",correct:!0},{text:"Flytter møbler til en ny lejlighed",correct:!1},{text:"Svømmer i svømmehallen",correct:!1}]},{title:"Mission 5 af 8",cropX:50,cropY:15,question:"Kig på det store røde lyntog ved perronen. Hvad gør toget?",options:[{text:"Begynder sin rejse til tiden mod vest",correct:!0},{text:"Sover i en hængekøje",correct:!1},{text:"Vasker op med sæbe",correct:!1}]},{title:"Mission 6 af 8",cropX:16,cropY:58,question:"Kig på pendlere der tjekker den store afgangsskærm. Hvad gør de?",options:[{text:"Vælger den hurtigste rute og afgang",correct:!0},{text:"Danser på skinnerne",correct:!1},{text:"Spiser en hel fødselsdagskage",correct:!1}]},{title:"Mission 7 af 8",cropX:8,cropY:68,question:"Kig på ekspedienten bag disken i stationskiosken. Hvad gør han?",options:[{text:"Sælger kaffe og aviser til de rejsende",correct:!0},{text:"Kaster med varerne",correct:!1},{text:"Løber væk fra forretningen",correct:!1}]},{title:"Mission 8 af 8",cropX:25,cropY:50,question:"Kig på kontrolløren der tjekker passagerernes billetter. Hvad undersøger han?",options:[{text:"Undersøger om billetten gælder til denne zone",correct:!0},{text:"Kører på en hvid hest",correct:!1},{text:"Svømmer over togsporene",correct:!1}]}];let te=0;const $=document.createElement("div");$.className="exercise-card";function Fe(){$.innerHTML="";const e=ve[te],t=document.createElement("div");t.className="mission-badge",t.textContent=`${e.title} • Visuel detektiv`,$.appendChild(t);const n=document.createElement("div");n.className="detective-zoom-frame",n.style.backgroundImage="url('assets/verber_station_vrimmel.jpg')",n.style.backgroundPosition=`${e.cropX}% ${e.cropY}%`,n.innerHTML='<div class="zoom-crosshair-badge">Fokus på handlingen</div>',$.appendChild(n);const l=document.createElement("div");l.className="mission-clue-box",l.innerHTML=F(e.question),K(l),$.appendChild(l);const o=document.createElement("div");o.className="mission-options-grid";const r=document.createElement("div");r.style.marginTop="1.5rem",q(e.options).forEach(d=>{const a=document.createElement("button");a.className="mission-opt-btn",a.textContent=d.text,a.onclick=()=>{d.correct?(a.classList.add("correct"),o.querySelectorAll(".mission-opt-btn").forEach(s=>s.style.pointerEvents="none"),r.innerHTML=`
                        <div style="color: #4ade80; font-size: 1.25rem; font-weight: 800; margin-bottom: 0.8rem;">
                            ${b(i("verber_correct"))}
                        </div>
                        <button class="mission-next-btn" id="next-visual-station-btn">
                            ${te<ve.length-1?b(i("verber_next_mission")):b(i("verber_restart"))}
                        </button>
                    `,r.querySelector("#next-visual-station-btn").onclick=()=>{te=(te+1)%ve.length,Fe()}):(a.classList.add("wrong"),r.innerHTML=`
                        <div style="color: #f87171; font-size: 1.1rem; font-weight: 700;">
                            ${b(i("verber_wrong"))}
                        </div>
                    `,setTimeout(()=>a.classList.remove("wrong"),700))},o.appendChild(a)}),$.appendChild(o),$.appendChild(r)}Fe(),ee.appendChild($),z.appendChild(ee);const re=document.createElement("div");re.className="verber-panel",re.dataset.panel="tab_handlinger";const fe=[{title:"Opgave 1 af 10: I kiosken på banegården",prompt:"Find 3 handlinger, man kan gøre i kiosken på banegården:",targetCount:3,options:[{text:"at købe",correct:!0},{text:"at sove",correct:!1},{text:"at betale",correct:!0},{text:"at svømme",correct:!1},{text:"at vælge",correct:!0},{text:"at cykle",correct:!1}]},{title:"Opgave 2 af 10: Billetautomaten og regler",prompt:"Find 3 handlinger, der handler om billetter og automater:",targetCount:3,options:[{text:"at spise",correct:!1},{text:"at gælde (billetten)",correct:!0},{text:"at virke (automaten)",correct:!0},{text:"at male",correct:!1},{text:"at mangle (rejsekort)",correct:!0},{text:"at synge",correct:!1}]},{title:"Opgave 3 af 10: Rejsen og afgangen",prompt:"Find 3 handlinger, der har med rejsen og afgangen at gøre:",targetCount:3,options:[{text:"at begynde (turen)",correct:!0},{text:"at trække (kuffert)",correct:!0},{text:"at rejse",correct:!0},{text:"at lave mad",correct:!1},{text:"at sove i seng",correct:!1},{text:"at bygge hus",correct:!1}]},{title:"Opgave 4 af 10: Penge, varer og betaling",prompt:"Find 3 handlinger, der handler om handel og køb på stationen:",targetCount:3,options:[{text:"at betale med kort",correct:!0},{text:"at sove",correct:!1},{text:"at købe en sandwich",correct:!0},{text:"at sælge billetter",correct:!0},{text:"at cykle på taget",correct:!1},{text:"at synge højt",correct:!1}]},{title:"Opgave 5 af 10: Tidens start og afslutning",prompt:"Find 3 handlinger, der markerer begyndelse eller ende på en tur:",targetCount:3,options:[{text:"at starte rejsen",correct:!0},{text:"at spise kage",correct:!1},{text:"at begynde til tiden",correct:!0},{text:"at slutte rejsen",correct:!0},{text:"at male et billede",correct:!1},{text:"at hoppe i trampolin",correct:!1}]},{title:"Opgave 6 af 10: Teknik og funktion på stationen",prompt:"Find 3 handlinger eller tilstande om automater og billetter:",targetCount:3,options:[{text:"at virke perfekt",correct:!0},{text:"at gælde hele dagen",correct:!0},{text:"at danse",correct:!1},{text:"at mangle papir",correct:!0},{text:"at svømme",correct:!1},{text:"at bage brød",correct:!1}]},{title:"Opgave 7 af 10: Valg og beslutninger på rejsen",prompt:"Find 3 handlinger, man gør når man planlægger sin rute:",targetCount:3,options:[{text:"at vælge afgang",correct:!0},{text:"at sove på bænken",correct:!1},{text:"at bestemme rejsetidspunkt",correct:!0},{text:"at kalde på hjælp",correct:!0},{text:"at koge kartofler",correct:!1},{text:"at stege kød",correct:!1}]},{title:"Opgave 8 af 10: Bagage og kufferter på perronen",prompt:"Find 3 handlinger med kufferter og tasker på stationen:",targetCount:3,options:[{text:"at trække rullekufferten",correct:!0},{text:"at svømme",correct:!1},{text:"at bære den tunge taske",correct:!0},{text:"at synge opera",correct:!1},{text:"at løfte kufferten ind",correct:!0},{text:"at male bænken",correct:!1}]},{title:"Opgave 9 af 10: Ankomst og modtagelse",prompt:"Find 3 handlinger, når man når frem til destinationen:",targetCount:3,options:[{text:"at få hjælp til bagagen",correct:!0},{text:"at blive mødt af venner ‍‍",correct:!0},{text:"at sove på gaden",correct:!1},{text:"at rejse videre med bus",correct:!0},{text:"at stege bøffer",correct:!1},{text:"at glemme sit navn",correct:!1}]},{title:"Opgave 10 af 10: Offentlig transport i hverdagen",prompt:"Find 3 handlinger, som rejsende gør hver dag:",targetCount:3,options:[{text:"at rejse med tog",correct:!0},{text:"at vise sin gyldige billet",correct:!0},{text:"at bage boller",correct:!1},{text:"at stige på toget",correct:!0},{text:"at klatre i master",correct:!1},{text:"at danse vals",correct:!1}]}];let ne=0;const T=document.createElement("div");T.className="exercise-card";function Ee(){T.innerHTML="";const e=fe[ne];let t=0;const n=document.createElement("div");n.className="mission-badge",n.textContent=e.title,T.appendChild(n);const l=document.createElement("div");l.className="mission-clue-box",l.innerHTML=F(e.prompt),K(l),T.appendChild(l);const o=document.createElement("div");o.className="context-progress-pill",o.textContent=`Fundet: 0 af ${e.targetCount}`,T.appendChild(o);const r=document.createElement("div");r.className="context-chips-grid";const d=document.createElement("div");d.style.marginTop="1.2rem",q(e.options).forEach(a=>{const s=document.createElement("button");s.className="context-chip-btn",s.textContent=a.text,s.onclick=()=>{s.classList.contains("found")||(a.correct?(s.classList.add("found"),t++,o.textContent=`Fundet: ${t} af ${e.targetCount}`,t===e.targetCount&&(r.querySelectorAll(".context-chip-btn").forEach(m=>{m.classList.contains("found")||(m.style.opacity="0.4")}),d.innerHTML=`
                            <div style="color: #4ade80; font-size: 1.25rem; font-weight: 800; margin-bottom: 0.8rem;">
                                ${b(i("verber_correct"))} Du fandt alle 3 handlinger!
                            </div>
                            <button class="mission-next-btn" id="next-context-station-btn">
                                ${ne<fe.length-1?b(i("verber_next_task")):b(i("verber_restart"))}
                            </button>
                        `,d.querySelector("#next-context-station-btn").onclick=()=>{ne=(ne+1)%fe.length,Ee()})):(s.classList.add("wrong-shake"),d.innerHTML=`
                        <div style="color: #f87171; font-size: 1.05rem; font-weight: 700;">
                            ✗ Ikke i denne situation. Prøv igen!
                        </div>
                    `,setTimeout(()=>s.classList.remove("wrong-shake"),600)))},r.appendChild(s)}),T.appendChild(r),T.appendChild(d)}Ee(),re.appendChild(T),z.appendChild(re);const ae=document.createElement("div");ae.className="verber-panel",ae.dataset.panel="tab_historie";const oe=[{title:"1. På perronen og rejsen",steps:[{q:"1. Hvad skal passagererne i dag?",options:[{text:"De skal rejse med toget",correct:!0},{text:"Bilen flyver",correct:!1},{text:"Solen sover",correct:!1}]},{q:"2. Hvad gør manden med sin kuffert?",options:[{text:"De lægger sig på gulvet",correct:!1},{text:"Han trækker den tunge kuffert",correct:!0},{text:"De svømmer",correct:!1}]},{q:"3. Hvad sker der når toget kører?",options:[{text:"Rejsen mod vest begynder nu",correct:!0},{text:"Toget spiser et æble",correct:!1},{text:"Toget forsvinder",correct:!1}]}]},{title:"2. I kiosken",steps:[{q:"1. Hvad vil manden i kiosken?",options:[{text:"Han vil købe en kaffe",correct:!0},{text:"Han vil sove",correct:!1},{text:"Han vil vaske sit tøj",correct:!1}]},{q:"2. Hvordan betaler han?",options:[{text:"Han glemmer pengene",correct:!1},{text:"Han betaler med sit kort",correct:!0},{text:"Han kaster kortet væk",correct:!1}]},{q:"3. Hvad får han af ekspedienten?",options:[{text:"Han får en cykel",correct:!1},{text:"Han får sin varme kaffe",correct:!0},{text:"Han får en bold",correct:!1}]}]},{title:"3. Billetten og automaten",steps:[{q:"1. Hvordan virker billetautomaten i dag?",options:[{text:"Den virker nemt og hurtigt",correct:!0},{text:"Den kaster med sten",correct:!1},{text:"Den sover i solen",correct:!1}]},{q:"2. Hvilken plads vælger kunden?",options:[{text:"Han vælger en god plads ved vinduet",correct:!0},{text:"Han taber tasken i søen",correct:!1},{text:"Han kaster kufferten væk",correct:!1}]},{q:"3. Hvor længe gælder billetten?",options:[{text:"Billetten gælder i to timer fra nu",correct:!0},{text:"De løber væk",correct:!1},{text:"De sover på taget",correct:!1}]}]},{title:"4. Afgang mod vest",steps:[{q:"1. Hvad kalder højttaleren ud på perronen?",options:[{text:"Højttaleren kalder passagererne til sporet",correct:!0},{text:"Højttaleren synger vuggevise",correct:!1},{text:"Højttaleren græder højt",correct:!1}]},{q:"2. Hvad bestemmer køreplanen for turen?",options:[{text:"Den bestemmer det præcise afgangstidspunkt",correct:!0},{text:"Den maler toget gult",correct:!1},{text:"Den svømmer",correct:!1}]},{q:"3. Hvad kan de rejsende glæde sig til?",options:[{text:"Turen skaber gode nye minder",correct:!0},{text:"De råber af hinanden",correct:!1},{text:"De går hjem hver for sig",correct:!1}]}]},{title:"5. Det forsinkede lyntog",steps:[{q:"1. Hvad kigger de mange pendlere op på i hallen?",options:[{text:"De kigger på den store digitale afgangsskærm",correct:!0},{text:"De kigger på en svævende luftballon",correct:!1},{text:"De kigger på loftslamperne",correct:!1}]},{q:"2. Hvad meddeler stationshøjttaleren om toget mod Odense?",options:[{text:"Toget starter med 10 minutters forsinkelse",correct:!0},{text:"Toget er forvandlet til en hest",correct:!1},{text:"Toget kører baglæns til Kina",correct:!1}]},{q:"3. Hvad gør passagererne, da toget endelig ruller ind?",options:[{text:"De stiger på og finder deres reserverede pladser",correct:!0},{text:"De kaster deres kufferter i skraldespanden",correct:!1},{text:"De lægger sig på perronen",correct:!1}]}]},{title:"6. Den glemte pung ved automaten",steps:[{q:"1. Hvad skal Lotte vælge på billetautomatens touchskærm?",options:[{text:"Hun skal vælge en returbillet til Århus",correct:!0},{text:"Hun skal vælge en pizza med ananas",correct:!1},{text:"Hun skal vælge en ny frakke",correct:!1}]},{q:"2. Hvad opdager hun med forskrækkelse, da hun vil betale?",options:[{text:"Hun opdager, at hun mangler sit betalingskort",correct:!0},{text:"Hun opdager at hun har vinger",correct:!1},{text:"Hun opdager en levende fisk i lommen",correct:!1}]},{q:"3. Hvem hjælper hende og rækker pungen frem med et smil?",options:[{text:"En venlig mand bagved finder den på hylden og giver den til hende",correct:!0},{text:"En tryllekunstner med en kanin",correct:!1},{text:"En politibetjent på rulleskøjter",correct:!1}]}]},{title:"7. Kiosken på spor 2",steps:[{q:"1. Hvad vil den rejsende købe i kiosken før afgang?",options:[{text:"Han vil købe en kop varm kaffe og en flaske kildevand",correct:!0},{text:"Han vil købe en flyvemaskine",correct:!1},{text:"Han vil købe et klaver",correct:!1}]},{q:"2. Hvordan betaler han for varerne ved kassen?",options:[{text:"Han betaler hurtigt og kontaktløst med sin mobiltelefon",correct:!0},{text:"Han betaler med muslingeskaller",correct:!1},{text:"Han synger en sang for kassedamen",correct:!1}]},{q:"3. Hvor trækker han sin kuffert hen bagefter?",options:[{text:"Han trækker kufferten hen foran togvognens dør",correct:!0},{text:"Han trækker den ud på motorvejen",correct:!1},{text:"Han gemmer den i et dueslag",correct:!1}]}]},{title:"8. Den store togrejse ud i Europa",steps:[{q:"1. Hvor drømmer de to venner om at rejse hen til sommer?",options:[{text:"De vil rejse hele vejen gennem Europa med tog",correct:!0},{text:"De vil rejse til Nordpolen i en robåd",correct:!1},{text:"De vil grave en tunnel til Australien",correct:!1}]},{q:"2. Hvad bestemmer de sig for at købe i billetkontoret?",options:[{text:"De køber et Interrail-pas, der gælder i en måned",correct:!0},{text:"De køber en pose gulerødder",correct:!1},{text:"De køber en brugt cykelpumpe",correct:!1}]},{q:"3. Hvad oplever de, da nattoget ruller afsted?",options:[{text:"De oplever suset og glæden ved eventyr og nye kulturer",correct:!0},{text:"De mister alle deres tænder",correct:!1},{text:"De sover igennem hele rejsen i en kuffert",correct:!1}]}]}];let V=0;const C=document.createElement("div");C.className="story-container";function xe(){C.innerHTML="";const e=oe[V],t=document.createElement("div");t.className="story-nav-pills",oe.forEach((d,a)=>{const s=document.createElement("button");s.className=`story-nav-btn ${a===V?"active":""}`,s.textContent=`Historie ${a+1}`,s.onclick=()=>{V=a,xe()},t.appendChild(s)}),C.appendChild(t);const n=document.createElement("h2");n.style.fontSize="1.8rem",n.style.marginBottom="0.4rem",n.style.textAlign="center",n.textContent=e.title,C.appendChild(n);const l=document.createElement("p");l.style.color="#94a3b8",l.style.textAlign="center",l.style.marginBottom="1.8rem",l.textContent="Vælg det rigtige verbum for at bygge historien:",C.appendChild(l);const o=document.createElement("div");e.steps.forEach((d,a)=>{const s=document.createElement("div");s.className=`story-step-card ${a===0?"active-step":""}`,s.id=`station-step-${a}`,a>0&&(s.style.opacity="0.35",s.style.pointerEvents="none");const m=document.createElement("h4");m.style.marginBottom="0.6rem",m.innerHTML=F(d.q),K(m),s.appendChild(m);const k=document.createElement("div");k.className="story-options-row";const v=document.createElement("div");q(d.options).forEach(c=>{const p=document.createElement("button");p.className="story-opt-btn",p.textContent=c.text,p.onclick=()=>{if(c.correct){p.classList.add("correct"),v.innerHTML=`<div style="color: #4ade80; font-weight: 700; margin-top: 0.6rem;">${b(i("verber_correct"))}</div>`,k.querySelectorAll(".story-opt-btn").forEach(g=>g.style.pointerEvents="none");const f=o.querySelector(`#station-step-${a+1}`);if(f)f.style.opacity="1",f.style.pointerEvents="auto",f.classList.add("active-step");else{const g=C.querySelector("#station-story-complete");g&&(g.style.display="block")}}else p.classList.add("wrong"),v.innerHTML=`<div style="color: #f87171; font-weight: 700; margin-top: 0.6rem;">${b(i("verber_wrong"))}</div>`,setTimeout(()=>p.classList.remove("wrong"),700)},k.appendChild(p)}),s.appendChild(k),s.appendChild(v),o.appendChild(s)}),C.appendChild(o);const r=document.createElement("div");r.id="station-story-complete",r.className="story-explanation-box",r.style.display="none",r.innerHTML=`
            <div style="font-size: 1.25rem; font-weight: 800; margin-bottom: 0.5rem; color: #4ade80;">
                ${b(i("verber_story_complete"))}
            </div>
            <button class="mission-next-btn" id="next-station-story-btn">
                ${V<oe.length-1?b(i("verber_next_story")):b(i("verber_restart"))}
            </button>
        `,C.appendChild(r),r.querySelector("#next-station-story-btn").onclick=()=>{V=(V+1)%oe.length,xe()}}xe(),ae.appendChild(C),z.appendChild(ae);const se=document.createElement("div");se.className="verber-panel",se.dataset.panel="tab_synonym_antonym";const ke=[{type:"synonym",word:"at begynde",prompt:"Hvilket verbum er et synonym (betyder næsten det samme som):",options:[{text:"at starte",correct:!0},{text:"at sove",correct:!1},{text:"at spise",correct:!1}]},{type:"antonym",word:"at starte",prompt:"Hvilket verbum er et antonym (det modsatte af):",options:[{text:"at slutte",correct:!0},{text:"at løbe hurtigt",correct:!1},{text:"at synge",correct:!1}]},{type:"antonym",word:"at købe",prompt:"Hvilket verbum er et antonym (det modsatte af):",options:[{text:"at sælge",correct:!0},{text:"at betale",correct:!1},{text:"at smile",correct:!1}]},{type:"synonym",word:"at vælge",prompt:"Hvilket verbum er et synonym (betyder næsten det samme som):",options:[{text:"at bestemme",correct:!0},{text:"at glemme",correct:!1},{text:"at hente",correct:!1}]},{type:"antonym",word:"at mangle",prompt:"Hvilket verbum er et antonym (det modsatte af):",options:[{text:"at have (besidde)",correct:!0},{text:"at miste",correct:!1},{text:"at glemme",correct:!1}]},{type:"synonym",word:"at kunne",prompt:"Hvilket verbum udtrykker næsten det samme som (at have evne til):",options:[{text:"at formå / magte",correct:!0},{text:"at nægte",correct:!1},{text:"at sove",correct:!1}]},{type:"antonym",word:"at købe",prompt:"Hvilket verbum er et antonym (det modsatte af):",options:[{text:"at sælge",correct:!0},{text:"at betale",correct:!1},{text:"at smile",correct:!1}]},{type:"antonym",word:"at starte",prompt:"Hvilket verbum er et antonym (det modsatte af):",options:[{text:"at slutte",correct:!0},{text:"at begynde",correct:!1},{text:"at rejse",correct:!1}]},{type:"synonym",word:"at begynde",prompt:"Hvilket verbum er et synonym (betyder næsten det samme som):",options:[{text:"at starte / indlede",correct:!0},{text:"at slutte",correct:!1},{text:"at sove",correct:!1}]},{type:"synonym",word:"at vælge",prompt:"Hvilket verbum er et synonym (betyder næsten det samme som):",options:[{text:"at udvælge / foretrække",correct:!0},{text:"at miste",correct:!1},{text:"at råbe",correct:!1}]},{type:"antonym",word:"at mangle",prompt:"Hvilket verbum er et antonym (det modsatte af):",options:[{text:"at have rigeligt af / besidde",correct:!0},{text:"at lede efter",correct:!1},{text:"at tabe",correct:!1}]},{type:"synonym",word:"at bestemme",prompt:"Hvilket verbum er et synonym (betyder næsten det samme som):",options:[{text:"at beslutte / afgøre",correct:!0},{text:"at tvivle",correct:!1},{text:"at glemme",correct:!1}]}];let ie=0;const S=document.createElement("div");S.className="synonym-card";function je(){S.innerHTML="";const e=ke[ie],t=A(),n=t!=="da"?Me(e.prompt,t):"",l=document.createElement("div");l.className=`synonym-type-badge ${e.type==="synonym"?"badge-type-synonym":"badge-type-antonym"}`,l.textContent=e.type==="synonym"?"Synonym (betyder næsten det samme)":"Antonym (det modsatte)",S.appendChild(l);const o=document.createElement("div");o.style.color="#94a3b8",o.style.fontSize="1.1rem",o.style.marginBottom="0.5rem",o.innerHTML=`
            <div>${e.prompt}</div>
            ${n?`<div style="font-size: 0.95rem; color: #fca5a5; font-style: italic; margin-top: 0.25rem;">(${n})</div>`:""}
        `,S.appendChild(o);const r=document.createElement("div");r.className="synonym-target-word",r.innerHTML=`<span>${e.word}</span>`,S.appendChild(r);const d=document.createElement("div");d.className="mission-options-grid";const a=document.createElement("div");a.style.marginTop="1.5rem",q(e.options).forEach(s=>{const m=document.createElement("button");m.className="mission-opt-btn",m.textContent=s.text,m.onclick=()=>{s.correct?(m.classList.add("correct"),d.querySelectorAll(".mission-opt-btn").forEach(k=>k.style.pointerEvents="none"),a.innerHTML=`
                        <div style="color: #4ade80; font-size: 1.25rem; font-weight: 800; margin-bottom: 0.8rem;">
                            ${b(i("verber_correct"))}
                        </div>
                        <button class="mission-next-btn" id="next-station-synonym-btn">
                            ${ie<ke.length-1?b(i("verber_next_task")):b(i("verber_restart"))}
                        </button>
                    `,a.querySelector("#next-station-synonym-btn").onclick=()=>{ie=(ie+1)%ke.length,je()}):(m.classList.add("wrong"),a.innerHTML=`
                        <div style="color: #f87171; font-size: 1.1rem; font-weight: 700;">
                            ${b(i("verber_wrong"))}
                        </div>
                    `,setTimeout(()=>m.classList.remove("wrong"),700))},d.appendChild(m)}),S.appendChild(d),S.appendChild(a)}je(),se.appendChild(S),z.appendChild(se);const le=document.createElement("div");le.className="verber-panel",le.dataset.panel="tab_saetning";const G=document.createElement("div");G.className="sentence-builder-card";const de=document.createElement("div");de.className="sb-sub-nav";const D=document.createElement("button");D.className="sb-sub-btn active",D.innerHTML="1. Udforsk og byg selv";const P=document.createElement("button");P.className="sb-sub-btn",P.innerHTML="2. Opgave og puslespil",de.appendChild(D),de.appendChild(P),G.appendChild(de);const B=document.createElement("div");B.className="sb-free-container";const y=document.createElement("div");y.className="sb-challenge-container",y.style.display="none",G.appendChild(B),G.appendChild(y),D.onclick=()=>{D.classList.add("active"),P.classList.remove("active"),B.style.display="block",y.style.display="none"},P.onclick=()=>{P.classList.add("active"),D.classList.remove("active"),B.style.display="none",y.style.display="block"};function _e(){const e=A(),t=Ve(e),n=E(0,e),l=E(1,e),o=E(2,e),r=E(3,e);B.innerHTML=`
            <div style="text-align: center; margin-bottom: 1.5rem;">
                <h3 style="font-size: 1.7rem; color: white; margin-bottom: 0.4rem;">Byg dine egne sætninger på banegården og rejsen</h3>
                <p style="color: #94a3b8; font-size: 1.05rem; max-width: 650px; margin: 0 auto;">
                    Vælg et element fra hver række herunder. Prøv forskellige kombinationer og lyt til hvordan sætningen lyder på dansk!
                </p>
                ${e!=="da"&&t?`
                <p style="color: #e2e8f0; font-size: 0.95rem; opacity: 0.88; max-width: 650px; margin: 0.35rem auto 0; font-style: italic;">
                    ${t}
                </p>`:""}
            </div>

            <!-- Grammatisk farveforklaring -->
            <div class="grammar-legend-bar">
                <div class="grammar-legend-item"><span class="legend-chip chip-substantiv"></span> ${n.danish} <span class="legend-trans">(${n.translation})</span></div>
                <div class="grammar-legend-item"><span class="legend-chip chip-verbum"></span> ${l.danish} <span class="legend-trans">(${l.translation})</span></div>
                <div class="grammar-legend-item"><span class="legend-chip chip-substantiv"></span> ${o.danish} <span class="legend-trans">(${o.translation})</span></div>
                <div class="grammar-legend-item"><span class="legend-chip chip-sted"></span> ${r.danish} <span class="legend-trans">(${r.translation})</span></div>
            </div>

            <div id="free-builder-rows-station-verb"></div>

            <!-- Live Output Sentence -->
            <div class="sb-live-box">
                <div class="sb-live-label">Din samlede sætning</div>
                <div class="sb-live-sentence" id="free-live-sentence-station-verb"></div>
                <button class="sb-listen-btn" id="free-listen-btn-station-verb">Hør udtale</button>
            </div>
        `;const d=[{id:"subjekt",rawQuestion:"Hvem taler vi om?",title:`${n.danish} <span class="sb-cat-trans">(${n.translation})</span> – Hvem taler vi om?`,role:`Subjekt (${n.translation})`,catClass:"sb-cat-subjekt",badgeClass:"badge-cat-subjekt",options:["Passageren","Kunden","Manden","Kvinden","Turisten","Pendleren","Familien","Chaufføren"]},{id:"verbum",rawQuestion:"Hvad laver personen / dyret?",title:`${l.danish} <span class="sb-cat-trans">(${l.translation})</span> – Hvad laver personen / dyret?`,role:`Verbum (${l.translation})`,catClass:"sb-cat-verbum",badgeClass:"badge-cat-verbum",options:["rejser","trækker","køber","betaler for","vælger","får","mangler","venter på"]},{id:"objekt",rawQuestion:"Hvilken genstand eller ting?",title:`${o.danish} <span class="sb-cat-trans">(${o.translation})</span> – Hvilken genstand eller ting?`,role:`Objekt (${o.translation})`,catClass:"sb-cat-objekt",badgeClass:"badge-cat-objekt",options:["en togbillet","en tung kuffert","en kop kaffe","sit rejsekort","en god plads","en flaske vand","det røde tog","en bus"]},{id:"sted",rawQuestion:"Hvor på banegården eller rejsen sker det?",title:`${r.danish} <span class="sb-cat-trans">(${r.translation})</span> – Hvor på banegården eller rejsen sker det?`,role:`Sted (${r.translation})`,catClass:"sb-cat-sted",badgeClass:"badge-cat-sted",options:["på stationen","i toget","ved automaten","på perronen","i kiosken","ved sporet","på rejsen","i hallen"]}];let a=["Passageren","køber","en togbillet","ved automaten"];const s=B.querySelector("#free-builder-rows-station-verb"),m=B.querySelector("#free-live-sentence-station-verb"),k=B.querySelector("#free-listen-btn-station-verb");function v(){m.innerHTML=`
                <span class="grammar-word word-substantiv">${a[0]}</span>
                <span class="grammar-word word-verbum">${a[1]}</span>
                <span class="grammar-word word-substantiv">${a[2]}</span>
                <span class="grammar-word word-sted">${a[3]}</span>.
            `}k.onclick=()=>{w(`${a[0]} ${a[1]} ${a[2]} ${a[3]}`)},d.forEach((c,p)=>{const f=document.createElement("div");f.className=`sb-category-row ${c.catClass}`;const g=e!=="da"?De(c.rawQuestion,e):"";f.innerHTML=`
                <div class="sb-category-header">
                    <div class="sb-category-title" style="display: flex; align-items: center; gap: 0.4rem; flex-wrap: wrap;">
                        <span>${c.title}</span>
                        ${g?`<span class="sb-cat-trans" style="font-size: 0.88rem; opacity: 0.85; font-weight: normal; color: #fca5a5;">(${g})</span>`:""}
                    </div>
                    <span class="sb-category-badge ${c.badgeClass}">${c.role}</span>
                </div>
                <div class="sb-chips-grid"></div>
            `;const N=f.querySelector(".sb-chips-grid");c.options.forEach(u=>{const x=document.createElement("button");x.className=`sb-chip-btn ${a[p]===u?"selected":""}`,x.textContent=u,x.onclick=()=>{a[p]=u,N.querySelectorAll(".sb-chip-btn").forEach(qe=>qe.classList.remove("selected")),x.classList.add("selected"),v(),w(u)},N.appendChild(x)}),s.appendChild(f)}),v()}const Q=[{context:"Passageren står foran den store billetautomat på stationen.",subjekt:"Passageren",objekt:"en togbillet",sted:"i automaten",questionPrompt:"Hvad gør passageren med en togbillet i automaten?",correctVerb:"køber",distractors:["sover","spiser","koger"],pedagogyNote:"Man køber en billet for at have ret til at køre med toget."},{context:"Kvinden har pakket alt sit tøj og går hen mod toget.",subjekt:"Kvinden",objekt:"en tung kuffert",sted:"hen ad perronen",questionPrompt:"Hvad gør kvinden med en tung kuffert hen ad perronen?",correctVerb:"trækker",distractors:["drikker","hopper","kaster"],pedagogyNote:"Man trækker en kuffert på hjul efter sig."},{context:"Kunden tager sit betalingskort frem ved kassen i stationskiosken.",subjekt:"Kunden",objekt:"en kop kaffe",sted:"i kiosken",questionPrompt:"Hvad gør kunden med en kop kaffe i kiosken?",correctVerb:"betaler for",distractors:["cykler","læser","sover"],pedagogyNote:"Man betaler for sine varer med penge eller betalingskort."},{context:"Familien er steget om bord på toget, som nu kører mod vest.",subjekt:"Familien",objekt:"mod Jylland",sted:"med det røde tog",questionPrompt:"Hvad gør familien mod Jylland med det røde tog?",correctVerb:"rejser",distractors:["vasker","koger","steger"],pedagogyNote:"Man rejser, når man tager fra ét sted til et andet med tog eller bus."},{context:"Manden kigger efter et rart sæde med god udsigt til markerne.",subjekt:"Manden",objekt:"en vinduesplads",sted:"i toget",questionPrompt:"Hvad gør manden med en vinduesplads i toget?",correctVerb:"vælger",distractors:["taber","spiser","glemmer"],pedagogyNote:"Man vælger den plads, som man helst vil have."},{context:"Billetten er betalt, og maskinen udskriver papiret med en kvittering.",subjekt:"Kunden",objekt:"sin billet",sted:"fra automaten",questionPrompt:"Hvad gør kunden med sin billet fra automaten?",correctVerb:"får",distractors:["kaster","løber","hopper"],pedagogyNote:"Man får en billet eller kvittering ud af automaten."},{context:"Turisten kigger i sin pung, men kan ikke finde mønter til automaten.",subjekt:"Turisten",objekt:"småpenge",sted:"i pungen",questionPrompt:"Hvad gør turisten i forhold til småpenge i pungen?",correctVerb:"mangler",distractors:["drikker","åbner","rejser"],pedagogyNote:"Man mangler penge, når man ikke har nok."},{context:"Ekspedienten i kiosken rækker en kold sodavand over disken.",subjekt:"Ekspedienten",objekt:"en kold sodavand",sted:"til de rejsende",questionPrompt:"Hvad gør ekspedienten med en kold sodavand til de rejsende?",correctVerb:"sælger",distractors:["falder","sover","bager"],pedagogyNote:"En butik eller kiosk sælger varer til kunderne."}];let L=0;const $e=new Set;function he(){y.innerHTML="";const e=Q[L],t=document.createElement("div");t.className="sb-task-header";const n=document.createElement("div");n.innerHTML=`
            <div style="font-size: 0.85rem; color: #f87171; font-weight: 800; text-transform: uppercase;">
                Udfordring ${L+1} af ${Q.length}
            </div>
            <h3 style="font-size: 1.5rem; color: white; margin: 0.2rem 0;">Find handlingen og saml puslespillet</h3>
        `,t.appendChild(n);const l=document.createElement("div");l.className="sb-task-pills",Q.forEach((N,u)=>{const x=document.createElement("div");x.className=`sb-task-pill ${u===L?"active":""} ${$e.has(u)?"done":""}`,x.textContent=u+1,x.onclick=()=>{L=u,he()},l.appendChild(x)}),t.appendChild(l),y.appendChild(t);const o=A(),r=E(0,o),d=E(1,o),a=E(2,o),s=E(3,o),m=o!=="da"?Pe(e.context,o):"",k=o!=="da"?Ie(e.questionPrompt,o):"",v=document.createElement("div");v.className="sb-context-card",v.innerHTML=`
            <div class="sb-context-title" style="display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.25rem; text-align: center;">
                <div><em>${F(e.context)}</em></div>
                ${m?`<div class="sb-context-trans" style="font-size: 0.92rem; opacity: 0.9; color: #fca5a5; font-style: italic;">(${m})</div>`:""}
            </div>
            <div class="sb-context-elements">
                <div class="sb-context-chip subjekt">
                    <span class="sb-chip-role">${r.danish} <span class="chip-trans">(${r.translation})</span></span>
                    <span>${F(e.subjekt)}</span>
                </div>
                <div class="sb-context-chip objekt">
                    <span class="sb-chip-role">${a.danish} <span class="chip-trans">(${a.translation})</span></span>
                    <span>${F(e.objekt)}</span>
                </div>
                <div class="sb-context-chip sted">
                    <span class="sb-chip-role">${s.danish} <span class="chip-trans">(${s.translation})</span></span>
                    <span>${F(e.sted)}</span>
                </div>
            </div>
        `,K(v),y.appendChild(v);const c=document.createElement("div");c.className="sb-question-box",c.innerHTML=`
            <div style="font-size: 0.92rem; color: #f87171; font-weight: 800; text-transform: uppercase; margin-bottom: 0.35rem; letter-spacing: 0.5px;">
                Spørgsmål 2: ${d.danish} <span style="opacity: 0.85; font-weight: 600; text-transform: none;">(${d.translation})</span> – Handlingen
            </div>
            <div class="sb-question-text">
                ${F(e.questionPrompt)}
                ${k?`<div style="font-size: 0.92rem; opacity: 0.88; font-weight: normal; margin-top: 0.25rem; color: #fca5a5; font-style: italic;">(${k})</div>`:""}
            </div>
        `,K(c),y.appendChild(c);const p=document.createElement("div");p.className="sb-options-grid";const f=q([e.correctVerb,...e.distractors]),g=document.createElement("div");g.className="sb-puzzle-section",g.style.display="none",f.forEach(N=>{const u=document.createElement("button");u.className="sb-option-btn",u.textContent=N,u.onclick=()=>{u.classList.contains("correct")||(N===e.correctVerb?(u.classList.add("correct"),p.querySelectorAll(".sb-option-btn").forEach(x=>{x!==u&&(x.style.opacity="0.4"),x.style.pointerEvents="none"}),w(N),Ne(g,e),g.style.display="block",g.scrollIntoView({behavior:"smooth",block:"nearest"})):(u.classList.add("incorrect"),w("Nej, prøv igen"),setTimeout(()=>u.classList.remove("incorrect"),600)))},p.appendChild(u)}),y.appendChild(p),y.appendChild(g)}function Ne(e,t){const n=A();e.innerHTML=`
            <div class="sb-puzzle-title">Trin 2: Puslespillet – saml hele sætningen!
            </div>
            <div class="sb-puzzle-desc">
                Klik på brikkerne i den rigtige danske ordstilling: <strong>1. Hvem ➔ 2. Handling (V2) ➔ 3. Hvilken ting ➔ 4. Hvor</strong>.
            </div>

            <!-- 4 Slots -->
            <div class="sb-puzzle-slots" id="station-puzzle-slots-verb">
                <div class="sb-puzzle-slot slot-0" data-idx="0">
                    ${U(0,n)}
                </div>
                <div class="sb-puzzle-slot slot-1" data-idx="1">
                    ${U(1,n,"[Verbum - V2]")}
                </div>
                <div class="sb-puzzle-slot slot-2" data-idx="2">
                    ${U(2,n)}
                </div>
                <div class="sb-puzzle-slot slot-3" data-idx="3">
                    ${U(3,n)}
                </div>
            </div>

            <!-- Bank of chips -->
            <div class="sb-puzzle-bank" id="station-puzzle-bank-verb"></div>

            <!-- Feedback -->
            <div class="sb-feedback-box" id="station-puzzle-feedback-verb"></div>
        `;const l=[t.subjekt,t.correctVerb,t.objekt,t.sted],o=q(l);let r=[null,null,null,null];const d=e.querySelector("#station-puzzle-slots-verb"),a=e.querySelector("#station-puzzle-bank-verb"),s=e.querySelector("#station-puzzle-feedback-verb");function m(){d.querySelectorAll(".sb-puzzle-slot").forEach((c,p)=>{const f=r[p],g=E(p,n,p===1?"[Verbum - V2]":null);f?(c.className=`sb-puzzle-slot filled slot-${p}`,c.innerHTML=Ke(f,g.role),c.onclick=()=>{r[p]=null,m()}):(c.className=`sb-puzzle-slot slot-${p}`,c.innerHTML=U(p,n,p===1?"[Verbum - V2]":null),c.onclick=null)}),a.innerHTML="";const v={};r.filter(Boolean).forEach(c=>v[c]=(v[c]||0)+1),o.forEach(c=>{const p=document.createElement("button");p.className="sb-puzzle-chip",p.textContent=c,(v[c]||0)>0?(p.classList.add("placed"),v[c]--):p.onclick=()=>{const g=r.indexOf(null);g!==-1&&(r[g]=c,w(c),m())},a.appendChild(p)}),r.includes(null)?s.innerHTML="":k()}function k(){const v=r.every((p,f)=>p===l[f]),c=`${r[0]} ${r[1]} ${r[2]} ${r[3]}.`;v?($e.add(L),w(c),s.innerHTML=`
                    <div class="sb-feedback-msg success">
                        ${b(i("verber_sb_success"))} "<strong>${c}</strong>" ✓
                    </div>
                    <div style="color: #94a3b8; font-size: 0.95rem; margin-bottom: 0.8rem;">
                        ${t.pedagogyNote}
                    </div>
                    <div class="sb-action-row">
                        <button class="sb-listen-btn" id="station-listen-full-verb">Hør sætningen igen</button>
                        <button class="sb-action-btn" id="station-next-btn-verb">
                            ${L<Q.length-1?b(i("verber_next_task")):b(i("verber_restart"))}
                        </button>
                    </div>
                `,s.querySelector("#station-listen-full-verb").onclick=()=>w(c),s.querySelector("#station-next-btn-verb").onclick=()=>{L=(L+1)%Q.length,he()}):(s.innerHTML=`
                    <div class="sb-feedback-msg error">
                        ${i("verber_sb_order_error")}
                    </div>
                    <div style="color: #94a3b8; font-size: 0.95rem; margin-bottom: 0.6rem;">
                        ${i("verber_sb_order_reminder")}
                    </div>
                    <button class="sb-action-btn" id="station-retry-btn-verb" style="background: #475569;">
                        ${i("verber_sb_reset")}
                    </button>
                `,s.querySelector("#station-retry-btn-verb").onclick=()=>{r=[null,null,null,null],m()})}m()}_e(),he(),le.appendChild(G),z.appendChild(le);const ce=document.createElement("div");ce.className="verber-panel",ce.dataset.panel="tab_tid_boejning";const pe=[{marker:"I går",hint:"peger på fortiden ➔ Datid",sentenceBefore:"I går",sentenceAfter:"Jens sin tunge kuffert hurtigt gennem banegården.",baseVerb:"at trække",options:[{text:"trak",form:"Datid",correct:!0},{text:"trækker",form:"Nutid",correct:!1}],explanation:'"I går" viser, at handlingen skete i fortiden, så verbet skal stå i datid (trak).'},{marker:"Lige nu",hint:"peger på nutiden ➔ Nutid",sentenceBefore:"Lige nu",sentenceAfter:"han sit rejsekort i pungen.",baseVerb:"at mangle",options:[{text:"mangler",form:"Nutid",correct:!0},{text:"manglede",form:"Datid",correct:!1}],explanation:'"Lige nu" viser, at situationen er i dette øjeblik, så verbet skal stå i nutid (mangler).'},{marker:"I morges",hint:"peger på fortiden ➔ Datid",sentenceBefore:"I morges",sentenceAfter:"kunden med sit betalingskort i stationskiosken.",baseVerb:"at betale",options:[{text:"betalte",form:"Datid",correct:!0},{text:"betaler",form:"Nutid",correct:!1}],explanation:'"I morges" viser, at handlingen skete tidligere på dagen (fortid), så verbet skal stå i datid (betalte).'},{marker:"Hver dag",hint:"peger på en vane / nutid ➔ Nutid",sentenceBefore:"Hver dag",sentenceAfter:"rejsen mod vest klokken otte.",baseVerb:"at begynde",options:[{text:"begynder",form:"Nutid",correct:!0},{text:"begyndte",form:"Datid",correct:!1}],explanation:'"Hver dag" viser en gentagen vane i nutid, så verbet skal stå i nutid (begynder).'},{marker:"Sidste uge",hint:"peger på fortiden ➔ Datid",sentenceBefore:"Sidste uge",sentenceAfter:"familien til Jylland med toget.",baseVerb:"at rejse",options:[{text:"rejste",form:"Datid",correct:!0},{text:"rejser",form:"Nutid",correct:!1}],explanation:'"Sidste uge" viser en afsluttet handling i fortiden, så verbet skal stå i datid (rejste).'},{marker:"I dag",sentenceBefore:"I dag",sentenceAfter:"billetautomaten heldigvis helt perfekt.",baseVerb:"at virke",options:[{text:"virker",form:"Nutid",correct:!0},{text:"virkede",form:"Datid",correct:!1}],explanation:'"I dag" angiver nutid, så verbet skal stå i nutid (virker).'},{marker:"I forgårs",sentenceBefore:"I forgårs",sentenceAfter:"hun en togbillet på internettet.",baseVerb:"at købe",options:[{text:"købte",form:"Datid",correct:!0},{text:"køber",form:"Nutid",correct:!1}],explanation:'"I forgårs" peger på fortiden, så verbet skal stå i datid (købte).'},{marker:"Lige nu",sentenceBefore:"Lige nu",sentenceAfter:"toget roligt ind på perron 3.",baseVerb:"at rulle",options:[{text:"ruller",form:"Nutid",correct:!0},{text:"rullede",form:"Datid",correct:!1}],explanation:'"Lige nu" angiver nutid, så verbet skal stå i nutid (ruller).'},{marker:"Sidste måned",sentenceBefore:"Sidste måned",sentenceAfter:"de med tog hele vejen til Berlin.",baseVerb:"at rejse",options:[{text:"rejste",form:"Datid",correct:!0},{text:"rejser",form:"Nutid",correct:!1}],explanation:'"Sidste måned" angiver fortid, så verbet skal stå i datid (rejste).'},{marker:"Hver eftermiddag",sentenceBefore:"Hver eftermiddag",sentenceAfter:"lyntoget fra spor 1 klokken fire.",baseVerb:"at afgå",options:[{text:"afgår",form:"Nutid",correct:!0},{text:"afgik",form:"Datid",correct:!1}],explanation:'"Hver eftermiddag" udtrykker en gentagen vane i nutid, så verbet skal stå i nutid (afgår).'},{marker:"I morges",sentenceBefore:"I morges",sentenceAfter:"rejsen præcis til tiden fra spor 2.",baseVerb:"at begynde",options:[{text:"begyndte",form:"Datid",correct:!0},{text:"begynder",form:"Nutid",correct:!1}],explanation:'"I morges" peger på fortid, så verbet skal stå i datid (begyndte).'},{marker:"I dette øjeblik",sentenceBefore:"I dette øjeblik",sentenceAfter:"automaten perfekt efter reparationen.",baseVerb:"at virke",options:[{text:"virker",form:"Nutid",correct:!0},{text:"virkede",form:"Datid",correct:!1}],explanation:'"I dette øjeblik" angiver nutid, så verbet skal stå i nutid (virker).'}];let I=0;const H=document.createElement("div");H.className="exercise-card";function Te(){H.innerHTML="";const e=pe[I],t=document.createElement("div");t.className="time-marker-badge",t.textContent=`Opgave ${I+1} af ${pe.length} • Tidsmarkør: "${e.marker}"`,H.appendChild(t);const n=document.createElement("h3");n.style.fontSize="1.35rem",n.style.color="#f8fafc",n.style.margin="0.5rem 0 0.8rem",n.textContent=`Vælg den rigtige form af ${e.baseVerb}:`,H.appendChild(n);const l=document.createElement("div");if(l.className="time-sentence-box",l.innerHTML=`<mark>${e.sentenceBefore}</mark> ________ ${e.sentenceAfter} <span style="color: #94a3b8; font-size: 1.05rem;">(${e.baseVerb})</span>`,H.appendChild(l),I<5&&e.hint){const d=document.createElement("div");d.style.color="#cbd5e1",d.style.fontSize="0.95rem",d.style.fontWeight="600",d.style.marginBottom="1rem",d.textContent=`Hint: "${e.marker}" ${e.hint}`,H.appendChild(d)}const o=document.createElement("div");o.className="time-options-grid";const r=document.createElement("div");r.style.marginTop="1.2rem",q(e.options).forEach(d=>{const a=document.createElement("button");a.className="time-opt-btn",a.innerHTML=`
                <span>${d.text}</span>
                <span class="form-label">${d.form}</span>
            `,a.onclick=()=>{d.correct?(a.classList.add("correct"),o.querySelectorAll(".time-opt-btn").forEach(s=>s.style.pointerEvents="none"),l.innerHTML=`<mark>${e.sentenceBefore}</mark> <strong style="color: #4ade80; text-decoration: underline;">${d.text}</strong> ${e.sentenceAfter}`,r.innerHTML=`
                        <div style="color: #4ade80; font-size: 1.25rem; font-weight: 800; margin-bottom: 0.5rem;">
                            ${b(i("verber_correct"))}
                        </div>
                        <div style="color: #94a3b8; font-size: 1rem; margin-bottom: 1rem;">
                            ${e.explanation}
                        </div>
                        <button class="mission-next-btn" id="next-tid-station-btn">
                            ${I<pe.length-1?b(i("verber_next_task")):b(i("verber_restart"))}
                        </button>
                    `,r.querySelector("#next-tid-station-btn").onclick=()=>{I=(I+1)%pe.length,Te()}):(a.classList.add("wrong"),r.innerHTML=`
                        <div style="color: #f87171; font-size: 1.1rem; font-weight: 700;">
                            ${b(i("verber_wrong"))}
                        </div>
                        <div style="color: #94a3b8; font-size: 0.95rem; margin-top: 0.3rem;">
                            ${i("verber_tid_marker_hint",{marker:e.marker})}
                        </div>
                    `,setTimeout(()=>a.classList.remove("wrong"),700))},o.appendChild(a)}),H.appendChild(o),H.appendChild(r)}Te(),ce.appendChild(H),z.appendChild(ce);const Ae=h&&(h.subPath||h.activeTab||h.tab)||"tab_vrimmel";Ce(Ae),O.appendChild(j)}export{Ge as renderVerberStationView};
