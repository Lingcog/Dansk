import{h as i,g as M,v as _e,x as Ae,y as Ve,z as De,A as Pe,B as Ie}from"./translations-bundle-D79NwlJG.js";import{f as F,d as K}from"./index-D0wa0l8n.js";import{s as q}from"./shuffle-X2-kEKJo.js";import{g as j,r as U,a as Ke}from"./puzzle_slot_hints-B75U4nRH.js";function b(O){return O?O.replace(/[\p{Extended_Pictographic}\uFE0F]/gu,"").trim():""}function Re(O,ye,h={}){O.innerHTML="",document.body&&document.body.removeAttribute("data-verb-nuance"),document.documentElement&&document.documentElement.removeAttribute("data-verb-nuance");const E=document.createElement("div");E.className="view-container verber-vrimmel-view";const be=document.createElement("div");be.className="top-bar";const W=document.createElement("button");if(W.className="back-btn",W.innerHTML=`← ${i("back")}`,W.onclick=()=>ye("top100_verber"),be.appendChild(W),E.appendChild(be),h&&h.returnView){const e=document.createElement("div");e.className="verb-return-nav-banner";const t=h.targetVerb?h.targetVerb.replace(/^at\s+/,""):"",n=t?`Du undersøger verbet: "at ${t}"`:"Velkommen til Verbumfladen";e.innerHTML=`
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
        `,e.querySelector("#vrn-back-to-substantiv").onclick=()=>{ye(h.returnView,{activeTab:h.returnTab||"tab_vrimmel"})},E.appendChild(e)}function w(e){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const t=new SpeechSynthesisUtterance(e);t.lang="da-DK",t.rate=.9,window.speechSynthesis.speak(t)}const we=document.createElement("style");we.textContent=`        :root {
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
    `,E.appendChild(we);const me=document.createElement("div");me.className="verber-hero-header",me.innerHTML=`
        <h1>${b(i("top100_verber_scene2_title"))}</h1>
        <p>${i("top100_verber_scene2_desc")}</p>
    `,E.appendChild(me);const Z=document.createElement("div");Z.className="verber-tabs";const Te=[{id:"tab_vrimmel",label:i("verber_tab_1")},{id:"tab_detektiv",label:i("verber_tab_2")},{id:"tab_handlinger",label:i("verber_tab_3")},{id:"tab_historie",label:i("verber_tab_4")},{id:"tab_synonym_antonym",label:i("verber_tab_5")},{id:"tab_saetning",label:i("verber_tab_6")},{id:"tab_tid_boejning",label:i("verber_tab_7")}];let ze="tab_vrimmel";Te.forEach(e=>{const t=document.createElement("button");t.className=`verber-tab-btn ${e.id===ze?"active":""}`,t.dataset.tab=e.id,t.innerHTML=b(e.label),t.onclick=()=>He(e.id),Z.appendChild(t)}),E.appendChild(Z);const z=document.createElement("div");E.appendChild(z);function He(e){ze=e;const t=M();history.pushState(null,"","#/"+t+"/verber_hjem/"+e),Z.querySelectorAll(".verber-tab-btn").forEach(n=>{n.classList.toggle("active",n.dataset.tab===e)}),z.querySelectorAll(".verber-panel").forEach(n=>{n.classList.toggle("active",n.dataset.panel===e)})}const Ne=[{word:"at spise",nutid:"spiser",datid:"spiste",x:48,y:56,sentence:"Pigen sidder ved bordet og spiser morgenmad."},{word:"at drikke",nutid:"drikker",datid:"drak",x:55,y:62,sentence:"Hun drikker mælk af koppen."},{word:"at åbne",nutid:"åbner",datid:"åbnede",x:30,y:42,sentence:"Manden åbner køleskabet for at tage mælk."},{word:"at lukke",nutid:"lukker",datid:"lukkede",x:34,y:35,sentence:"Husk at lukke køleskabsdøren."},{word:"at gøre",nutid:"gør",datid:"gjorde",x:18,y:60,sentence:"Kvinden gør morgenmaden klar."},{word:"at sidde",nutid:"sidder",datid:"sad",x:84,y:60,sentence:"Bedstemor sidder i den bløde lænestol."},{word:"at stå",nutid:"står",datid:"stod",x:20,y:68,sentence:"Kvinden står ved køkkenbordet og skærer brød."},{word:"at ligge",nutid:"ligger",datid:"lå",x:88,y:82,sentence:"Katten ligger og sover på det varme gulvtæppe."},{word:"at lægge",nutid:"lægger",datid:"lagde",x:14,y:75,sentence:"Hun lægger brødet i brødristeren."},{word:"at sætte",nutid:"sætter",datid:"satte",x:74,y:46,sentence:"Manden sætter den fine blomstervase på reolen."},{word:"at holde",nutid:"holder",datid:"holdt",x:82,y:55,sentence:"Hun holder den spændende bog i hænderne."},{word:"at tage",nutid:"tager",datid:"tog",x:36,y:44,sentence:"Manden tager en karton mælk ud."},{word:"at give",nutid:"giver",datid:"gav",x:45,y:58,sentence:"Faren giver sin datter en skål mysli."},{word:"at have",nutid:"har",datid:"havde",x:10,y:50,sentence:"De har mange krydderier på hylden."},{word:"at være",nutid:"er",datid:"var",x:62,y:32,sentence:"Pigen er vågen og strækker armene i soveværelset."},{word:"at lade",nutid:"lader",datid:"lod",x:65,y:25,sentence:"Han lader døren til soveværelset stå åben."},{word:"at ringe",nutid:"ringer",datid:"ringede",x:78,y:28,sentence:"Telefonen ringer inde fra værelset."},{word:"at dele",nutid:"deler",datid:"delte",x:50,y:65,sentence:"Børnene deler det friske brød."},{word:"at falde",nutid:"falder",datid:"faldt",x:92,y:85,sentence:"Katten falder i søvn i solskinnet."},{word:"at flytte",nutid:"flytter",datid:"flyttede",x:70,y:50,sentence:"Han flytter vasen over på den lave hylde."}],Y=document.createElement("div");Y.className="verber-panel active",Y.dataset.panel="tab_vrimmel";const J=document.createElement("div");J.className="vrimmel-card";const ge=document.createElement("div");ge.className="radar-control-bar";const X=document.createElement("button");X.className="pure-image-toggle-btn";const Ce=e=>{const t=M()==="en";X.innerHTML=e?`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg><span>${t?"Show markers":"Vis pegefelter"}</span>`:`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg><span>${t?"Hide markers":"Skjul pegefelter"}</span>`};Ce(!1);let G=!1;X.onclick=()=>{G=!G,A.classList.toggle("pure-mode",G),X.classList.toggle("active",G),Ce(G)},ge.appendChild(X),J.appendChild(ge);const A=document.createElement("div");A.className="vrimmel-stage";const ve=document.createElement("img");ve.src="assets/verber_hjem_vrimmel.jpg",ve.alt="Hjemmet og køkkenet vrimlebillede",A.appendChild(ve);const B=document.createElement("div");B.className="hotspot-detail-card",B.style.display="none",Ne.forEach(e=>{const t=document.createElement("div");t.className="vrimmel-hotspot",t.style.left=`${e.x}%`,t.style.top=`${e.y}%`,t.textContent="?",t.title=`${e.word} (${e.nutid} / ${e.datid})`,t.onclick=()=>{A.querySelectorAll(".vrimmel-hotspot").forEach(l=>l.classList.remove("active")),t.classList.add("active");const n=M(),d=_e[e.word]?.[n]||(n!=="da"?_e[e.word]?.en:null),s=d?.meaning,r=d?.sentence;B.style.display="flex",B.innerHTML=`
                <div>
                    <span class="badge-verbum">${b(i("verber_badge_verbum"))}</span>
                    <div class="detail-main-word">
                        ${e.word}
                        ${s?`<span style="font-size: 1.1rem; color: #94a3b8; font-weight: 500; margin-left: 0.5rem;">(${s})</span>`:""}
                    </div>
                    <div class="detail-forms">${i("verber_form_nutid")} <strong>${e.nutid}</strong> &nbsp;|&nbsp; ${i("verber_form_datid")} <strong>${e.datid}</strong></div>
                    <div class="detail-sentence">"${F(e.sentence)}"</div>
                    ${r?`<div style="font-size: 0.95rem; color: #94a3b8; font-style: italic; margin-top: 0.2rem;">"${r}"</div>`:""}
                </div>
                <div>
                    <button class="listen-word-btn" id="listen-hjem-verb-btn">${b(i("verber_listen_word"))}</button>
                </div>
            `,K(B),B.querySelector("#listen-hjem-verb-btn").onclick=()=>{w(e.word)},w(e.word)},A.appendChild(t)}),J.appendChild(A),Y.appendChild(J),Y.appendChild(B),z.appendChild(Y);const ee=document.createElement("div");ee.className="verber-panel",ee.dataset.panel="tab_detektiv";const ue=[{title:"Mission 1 af 8",cropX:20,cropY:65,question:"Kig på kvinden ved køkkenbordet. Hvad gør hun?",options:[{text:"Skærer brød og gør morgenmad klar",correct:!0},{text:"Sover på gulvet",correct:!1},{text:"Cykler på gaden",correct:!1}]},{title:"Mission 2 af 8",cropX:32,cropY:40,question:"Kig på manden ved det store blå køleskab. Hvad gør han?",options:[{text:"Læser en avis",correct:!1},{text:"Åbner køleskabet og tager mælk ud",correct:!0},{text:"Kaster en bold",correct:!1}]},{title:"Mission 3 af 8",cropX:84,cropY:60,question:"Kig på kvinden i den gule lænestol. Hvad gør hun?",options:[{text:"Sidder afslappet og læser i sin bog",correct:!0},{text:"Vasker op i hånden",correct:!1},{text:"Løber stærkt",correct:!1}]},{title:"Mission 4 af 8",cropX:62,cropY:30,question:"Kig på personen i døråbningen til soveværelset. Hvad gør hun?",options:[{text:"Køber en togbillet",correct:!1},{text:"Er lige vågnet og strækker armene",correct:!0},{text:"Laver mad i en gryde",correct:!1}]},{title:"Mission 5 af 8",cropX:48,cropY:56,question:"Kig på personen der dækker bordet i spisestuen. Hvad gør personen?",options:[{text:"Sætter tallerkener og glas på bordet",correct:!0},{text:"Sover på gulvet",correct:!1},{text:"Vasker en bil",correct:!1}]},{title:"Mission 6 af 8",cropX:55,cropY:62,question:"Kig på barnet der rækker skålen videre. Hvad gør barnet?",options:[{text:"Deler maden med sin familie",correct:!0},{text:"Kaster maden ud af vinduet",correct:!1},{text:"Løber en tur i skoven",correct:!1}]},{title:"Mission 7 af 8",cropX:20,cropY:68,question:"Kig på personen ved køkkenvasken. Hvad gør han?",options:[{text:"Står op og skyller grøntsager i vasken",correct:!0},{text:"Flyver med en drage",correct:!1},{text:"Kører på motorcykel",correct:!1}]},{title:"Mission 8 af 8",cropX:88,cropY:82,question:"Kig på katten på det bløde tæppe ved sofaen. Hvad gør den?",options:[{text:"Ligger trygt og slapper af",correct:!0},{text:"Cykler på to hjul",correct:!1},{text:"Taler i mobiltelefon",correct:!1}]}];let te=0;const $=document.createElement("div");$.className="exercise-card";function Fe(){$.innerHTML="";const e=ue[te],t=document.createElement("div");t.className="mission-badge",t.textContent=`${e.title} • Visuel detektiv`,$.appendChild(t);const n=document.createElement("div");n.className="detective-zoom-frame",n.style.backgroundImage="url('assets/verber_hjem_vrimmel.jpg')",n.style.backgroundPosition=`${e.cropX}% ${e.cropY}%`,n.innerHTML='<div class="zoom-crosshair-badge">Fokus på handlingen</div>',$.appendChild(n);const d=document.createElement("div");d.className="mission-clue-box",d.innerHTML=F(e.question),K(d),$.appendChild(d);const s=document.createElement("div");s.className="mission-options-grid";const r=document.createElement("div");r.style.marginTop="1.5rem",q(e.options).forEach(l=>{const a=document.createElement("button");a.className="mission-opt-btn",a.textContent=l.text,a.onclick=()=>{l.correct?(a.classList.add("correct"),s.querySelectorAll(".mission-opt-btn").forEach(o=>o.style.pointerEvents="none"),r.innerHTML=`
                        <div style="color: #4ade80; font-size: 1.25rem; font-weight: 800; margin-bottom: 0.8rem;">
                            ${b(i("verber_correct"))}
                        </div>
                        <button class="mission-next-btn" id="next-visual-hjem-btn">
                            ${te<ue.length-1?b(i("verber_next_mission")):b(i("verber_restart"))}
                        </button>
                    `,r.querySelector("#next-visual-hjem-btn").onclick=()=>{te=(te+1)%ue.length,Fe()}):(a.classList.add("wrong"),r.innerHTML=`
                        <div style="color: #f87171; font-size: 1.1rem; font-weight: 700;">
                            ${b(i("verber_wrong"))}
                        </div>
                    `,setTimeout(()=>a.classList.remove("wrong"),700))},s.appendChild(a)}),$.appendChild(s),$.appendChild(r)}Fe(),ee.appendChild($),z.appendChild(ee);const re=document.createElement("div");re.className="verber-panel",re.dataset.panel="tab_handlinger";const fe=[{title:"Opgave 1 af 10: Morgenmad i køkkenet",prompt:"Find 3 handlinger, man gør ved morgenmaden i køkkenet:",targetCount:3,options:[{text:"at spise",correct:!0},{text:"at sove",correct:!1},{text:"at drikke",correct:!0},{text:"at køre bil",correct:!1},{text:"at åbne (køleskab)",correct:!0},{text:"at cykle",correct:!1}]},{title:"Opgave 2 af 10: Afslapning i stuen",prompt:"Find 3 handlinger, man gør for at slappe af i stuen:",targetCount:3,options:[{text:"at løbe maraton",correct:!1},{text:"at sidde",correct:!0},{text:"at ligge",correct:!0},{text:"at bygge vej",correct:!1},{text:"at holde (en bog)",correct:!0},{text:"at købe billet",correct:!1}]},{title:"Opgave 3 af 10: Orden og ting i hjemmet",prompt:"Find 3 handlinger, man gør når man flytter og ordner ting i hjemmet:",targetCount:3,options:[{text:"at sætte",correct:!0},{text:"at lægge",correct:!0},{text:"at svømme",correct:!1},{text:"at flytte",correct:!0},{text:"at flyve",correct:!1},{text:"at danse opera",correct:!1}]},{title:"Opgave 4 af 10: Tilberedning af måltider",prompt:"Find 3 handlinger, man gør når man laver mad i køkkenet:",targetCount:3,options:[{text:"at lave mad",correct:!0},{text:"at åbne en dåse",correct:!0},{text:"at sove",correct:!1},{text:"at smage på saucen",correct:!0},{text:"at cykle",correct:!1},{text:"at danse",correct:!1}]},{title:"Opgave 5 af 10: Kropsstillinger i hjemmet",prompt:"Find 3 handlinger, der beskriver hvordan kroppen placeres:",targetCount:3,options:[{text:"at sidde",correct:!0},{text:"at flyve",correct:!1},{text:"at stå",correct:!0},{text:"at svømme",correct:!1},{text:"at ligge",correct:!0},{text:"at male",correct:!1}]},{title:"Opgave 6 af 10: Placering og oprydning",prompt:"Find 3 handlinger, når man sætter ting på plads i hjemmet:",targetCount:3,options:[{text:"at sætte en kop",correct:!0},{text:"at synge højt",correct:!1},{text:"at lægge en bog",correct:!0},{text:"at græde",correct:!1},{text:"at tage tallerkener",correct:!0},{text:"at løbe maraton",correct:!1}]},{title:"Opgave 7 af 10: Døre, skabe og vinduer",prompt:"Find 3 handlinger med låger og vinduer i huset:",targetCount:3,options:[{text:"at åbne",correct:!0},{text:"at spise",correct:!1},{text:"at lukke",correct:!0},{text:"at holde døren",correct:!0},{text:"at koge vand",correct:!1},{text:"at bide",correct:!1}]},{title:"Opgave 8 af 10: Fællesskab og samtale ved bordet",prompt:"Find 3 handlinger, familien gør sammen under aftensmaden:",targetCount:3,options:[{text:"at dele maden",correct:!0},{text:"at sove",correct:!1},{text:"at give saltet videre",correct:!0},{text:"at have det hyggeligt",correct:!0},{text:"at køre bil",correct:!1},{text:"at svømme",correct:!1}]},{title:"Opgave 9 af 10: Kontakt til familie og venner",prompt:"Find 3 handlinger, man gør for at tale med bedsteforældrene:",targetCount:3,options:[{text:"at ringe op",correct:!0},{text:"at stege kød",correct:!1},{text:"at svare i telefonen",correct:!0},{text:"at tale sammen",correct:!0},{text:"at ligge i sengen",correct:!1},{text:"at bage brød",correct:!1}]},{title:"Opgave 10 af 10: Drikkevarer og forfriskninger",prompt:"Find 3 handlinger, når man slukker tørsten i køkkenet:",targetCount:3,options:[{text:"at drikke vand",correct:!0},{text:"at hælde kaffe op",correct:!0},{text:"at tage et rent glas",correct:!0},{text:"at hoppe",correct:!1},{text:"at sove",correct:!1},{text:"at tabe ting",correct:!1}]}];let ne=0;const L=document.createElement("div");L.className="exercise-card";function je(){L.innerHTML="";const e=fe[ne];let t=0;const n=document.createElement("div");n.className="mission-badge",n.textContent=e.title,L.appendChild(n);const d=document.createElement("div");d.className="mission-clue-box",d.innerHTML=F(e.prompt),K(d),L.appendChild(d);const s=document.createElement("div");s.className="context-progress-pill",s.textContent=`Fundet: 0 af ${e.targetCount}`,L.appendChild(s);const r=document.createElement("div");r.className="context-chips-grid";const l=document.createElement("div");l.style.marginTop="1.2rem",q(e.options).forEach(a=>{const o=document.createElement("button");o.className="context-chip-btn",o.textContent=a.text,o.onclick=()=>{o.classList.contains("found")||(a.correct?(o.classList.add("found"),t++,s.textContent=`Fundet: ${t} af ${e.targetCount}`,t===e.targetCount&&(r.querySelectorAll(".context-chip-btn").forEach(m=>{m.classList.contains("found")||(m.style.opacity="0.4")}),l.innerHTML=`
                            <div style="color: #4ade80; font-size: 1.25rem; font-weight: 800; margin-bottom: 0.8rem;">
                                ${b(i("verber_correct"))} Du fandt alle 3 handlinger!
                            </div>
                            <button class="mission-next-btn" id="next-context-hjem-btn">
                                ${ne<fe.length-1?b(i("verber_next_task")):b(i("verber_restart"))}
                            </button>
                        `,l.querySelector("#next-context-hjem-btn").onclick=()=>{ne=(ne+1)%fe.length,je()})):(o.classList.add("wrong-shake"),l.innerHTML=`
                        <div style="color: #f87171; font-size: 1.05rem; font-weight: 700;">
                            ✗ Ikke i denne situation. Prøv igen!
                        </div>
                    `,setTimeout(()=>o.classList.remove("wrong-shake"),600)))},r.appendChild(o)}),L.appendChild(r),L.appendChild(l)}je(),re.appendChild(L),z.appendChild(re);const ae=document.createElement("div");ae.className="verber-panel",ae.dataset.panel="tab_historie";const oe=[{title:"1. En god morgen",steps:[{q:"1. Hvad gør pigen da hun vågner?",options:[{text:"Hun strækker armene og står op",correct:!0},{text:"Hun svømmer i søen",correct:!1},{text:"Hun cykler i skoven",correct:!1}]},{q:"2. Hvad spiser hun ved spisebordet?",options:[{text:"Hun spiser en skål mysli med mælk",correct:!0},{text:"Hun spiser en bog",correct:!1},{text:"Hun spiser en kuffert",correct:!1}]},{q:"3. Hvad drikker hun bagefter?",options:[{text:"Hun drikker et glas juice",correct:!0},{text:"Hun taber stolen",correct:!1},{text:"Hun råber ad døren",correct:!1}]}]},{title:"2. I køkkenet",steps:[{q:"1. Hvad åbner faren for at finde mælk?",options:[{text:"Han åbner det store køleskab",correct:!0},{text:"Han åbner vinduet og hopper ud",correct:!1},{text:"Han åbner en skraldespand",correct:!1}]},{q:"2. Hvad tager han ud af køleskabet?",options:[{text:"Han tager en karton kold mælk",correct:!0},{text:"Han tager en cykel ud",correct:!1},{text:"Han tager en sko ud",correct:!1}]},{q:"3. Hvad giver han til sin datter?",options:[{text:"Han giver hende et glas mælk",correct:!0},{text:"Han kaster mælken på gulvet",correct:!1},{text:"Han gemmer sig i skabet",correct:!1}]},{q:"4. Hvad gør faren så med mælken?",options:[{text:"Han sætter den på plads",correct:!0},{text:"Han hælder den i vaskemaskinen",correct:!1},{text:"Han vander blomsterne med den",correct:!1}]}]},{title:"3. Læsestund i stuen",steps:[{q:"1. Hvor sidder bedstemor henne?",options:[{text:"Hun sidder i den bløde lænestol",correct:!0},{text:"Hun sidder på taget",correct:!1},{text:"Hun svømmer under bordet",correct:!1}]},{q:"2. Hvad holder hun i sine hænder?",options:[{text:"Hun holder en god bog",correct:!0},{text:"Hun holder en hammer",correct:!1},{text:"Hun holder en bil",correct:!1}]},{q:"3. Hvad gør katten ved hendes fødder?",options:[{text:"Katten ligger og sover på tæppet",correct:!0},{text:"Katten flyver væk",correct:!1},{text:"Katten laver mad",correct:!1}]}]},{title:"4. Oprydning og pynt",steps:[{q:"1. Hvad flytter manden over på hylden?",options:[{text:"Han flytter en smuk blomstervase",correct:!0},{text:"Han flytter et helt hus",correct:!1},{text:"Han flytter et tog",correct:!1}]},{q:"2. Hvor sætter han vasen?",options:[{text:"Han sætter den forsigtigt på reolen",correct:!0},{text:"Han kaster den ud ad vinduet",correct:!1},{text:"Han gemmer den i ovnen",correct:!1}]},{q:"3. Hvad gør han da han er færdig?",options:[{text:"Han smiler og beundrer stuen",correct:!0},{text:"Han løber sin vej",correct:!1},{text:"Han sover på bordet",correct:!1}]}]},{title:"5. Pandekager en søndag",steps:[{q:"1. Hvad laver far og datter i køkkenet søndag formiddag?",options:[{text:"De rører en stor skål pandekagedej sammen",correct:!0},{text:"De bygger en murstensvæg",correct:!1},{text:"De reparerer en cykel på bordet",correct:!1}]},{q:"2. Hvad åbner datteren for at hente frisk mælk?",options:[{text:"Hun åbner det kolde køleskab",correct:!0},{text:"Hun åbner kaminen",correct:!1},{text:"Hun åbner en paraply",correct:!1}]},{q:"3. Hvad gør de, da pandekagerne er bagt gyldne?",options:[{text:"De sætter sig ved spisebordet og spiser med syltetøj",correct:!0},{text:"De kaster dem ud i haven",correct:!1},{text:"De gemmer dem under sengen",correct:!1}]}]},{title:"6. En varm kop aften-te",steps:[{q:"1. Hvad koger moren i elkanden efter aftensmaden?",options:[{text:"Hun koger vand til en beroligende kop te",correct:!0},{text:"Hun koger havvand",correct:!1},{text:"Hun koger sten",correct:!1}]},{q:"2. Hvor sætter hun sig for at slappe af?",options:[{text:"Hun sætter sig i den bløde lænestol i stuen",correct:!0},{text:"Hun sætter sig på tagryggen",correct:!1},{text:"Hun sætter sig i en vandpyt",correct:!1}]},{q:"3. Hvad gør hun, mens hun drikker sin te?",options:[{text:"Hun læser et kapitel i en god bog",correct:!0},{text:"Hun spiller trommer",correct:!1},{text:"Hun støvsuger haven",correct:!1}]}]},{title:"7. Oprydning efter festen",steps:[{q:"1. Hvad gør forældrene, efter fødselsdagsgæsterne er gået hjem?",options:[{text:"De tager tallerkener og fade af bordet",correct:!0},{text:"De hopper på spisebordet",correct:!1},{text:"De sover under sofaen",correct:!1}]},{q:"2. Hvor lægger de det rene viskestykke?",options:[{text:"De lægger det pænt ved siden af vasken",correct:!0},{text:"De kaster det i ovnen",correct:!1},{text:"De smider det ud af vinduet",correct:!1}]},{q:"3. Hvad lukker de omhyggeligt, inden de går i seng?",options:[{text:"De lukker vinduet og låser hoveddøren",correct:!0},{text:"De lukker øjnene og danser",correct:!1},{text:"De lukker for radioen med en hammer",correct:!1}]}]},{title:"8. Telefonopkaldet til mormor",steps:[{q:"1. Hvem ringer barnebarnet til om eftermiddagen?",options:[{text:"Han ringer op til sin mormor på landet",correct:!0},{text:"Han ringer til politiet for sjov",correct:!1},{text:"Han ringer til julemanden",correct:!1}]},{q:"2. Hvad fortæller han glad om i telefonen?",options:[{text:"Han fortæller om sin gode dag og en ny ven",correct:!0},{text:"Han hvisker hemmeligheder til en plante",correct:!1},{text:"Han råber ad fjernsynet",correct:!1}]},{q:"3. Hvad aftaler de to at gøre i næste weekend?",options:[{text:"De aftaler at bage kanelsnegle sammen",correct:!0},{text:"De aftaler at flyve til månen",correct:!1},{text:"De aftaler at bygge en ubåd",correct:!1}]}]}];let V=0;const H=document.createElement("div");H.className="story-container";function xe(){H.innerHTML="";const e=oe[V],t=document.createElement("div");t.className="story-nav-pills",oe.forEach((l,a)=>{const o=document.createElement("button");o.className=`story-nav-btn ${a===V?"active":""}`,o.textContent=`Historie ${a+1}`,o.onclick=()=>{V=a,xe()},t.appendChild(o)}),H.appendChild(t);const n=document.createElement("h2");n.style.fontSize="1.8rem",n.style.marginBottom="0.4rem",n.style.textAlign="center",n.textContent=e.title,H.appendChild(n);const d=document.createElement("p");d.style.color="#94a3b8",d.style.textAlign="center",d.style.marginBottom="1.8rem",d.textContent="Vælg det rigtige verbum for at bygge historien:",H.appendChild(d);const s=document.createElement("div");e.steps.forEach((l,a)=>{const o=document.createElement("div");o.className=`story-step-card ${a===0?"active-step":""}`,o.id=`hjem-step-${a}`,a>0&&(o.style.opacity="0.35",o.style.pointerEvents="none");const m=document.createElement("h4");m.style.marginBottom="0.6rem",m.innerHTML=F(l.q),K(m),o.appendChild(m);const v=document.createElement("div");v.className="story-options-row";const g=document.createElement("div");q(l.options).forEach(c=>{const p=document.createElement("button");p.className="story-opt-btn",p.textContent=c.text,p.onclick=()=>{if(c.correct){p.classList.add("correct"),g.innerHTML=`<div style="color: #4ade80; font-weight: 700; margin-top: 0.6rem;">${b(i("verber_correct"))}</div>`,v.querySelectorAll(".story-opt-btn").forEach(u=>u.style.pointerEvents="none");const x=s.querySelector(`#hjem-step-${a+1}`);if(x)x.style.opacity="1",x.style.pointerEvents="auto",x.classList.add("active-step");else{const u=H.querySelector("#hjem-story-complete");u&&(u.style.display="block")}}else p.classList.add("wrong"),g.innerHTML=`<div style="color: #f87171; font-weight: 700; margin-top: 0.6rem;">${b(i("verber_wrong"))}</div>`,setTimeout(()=>p.classList.remove("wrong"),700)},v.appendChild(p)}),o.appendChild(v),o.appendChild(g),s.appendChild(o)}),H.appendChild(s);const r=document.createElement("div");r.id="hjem-story-complete",r.className="story-explanation-box",r.style.display="none",r.innerHTML=`
            <div style="font-size: 1.25rem; font-weight: 800; margin-bottom: 0.5rem; color: #4ade80;">
                ${b(i("verber_story_complete"))}
            </div>
            <button class="mission-next-btn" id="next-hjem-story-btn">
                ${V<oe.length-1?b(i("verber_next_story")):b(i("verber_restart"))}
            </button>
        `,H.appendChild(r),r.querySelector("#next-hjem-story-btn").onclick=()=>{V=(V+1)%oe.length,xe()}}xe(),ae.appendChild(H),z.appendChild(ae);const se=document.createElement("div");se.className="verber-panel",se.dataset.panel="tab_synonym_antonym";const ke=[{type:"antonym",word:"at åbne",prompt:"Hvilket verbum er et antonym (det modsatte af):",options:[{text:"at lukke",correct:!0},{text:"at se",correct:!1},{text:"at drikke",correct:!1}]},{type:"antonym",word:"at sidde",prompt:"Hvilket verbum er et antonym (det modsatte af):",options:[{text:"at stå",correct:!0},{text:"at sove",correct:!1},{text:"at spise",correct:!1}]},{type:"antonym",word:"at give",prompt:"Hvilket verbum er et antonym (det modsatte af):",options:[{text:"at tage",correct:!0},{text:"at smile",correct:!1},{text:"at bage",correct:!1}]},{type:"synonym",word:"at sætte",prompt:"Hvilket verbum er et synonym (betyder næsten det samme som):",options:[{text:"at placere",correct:!0},{text:"at tabe",correct:!1},{text:"at råbe",correct:!1}]},{type:"synonym",word:"at lave mad",prompt:"Hvilket verbum er et synonym (betyder næsten det samme som):",options:[{text:"at tilberede",correct:!0},{text:"at vaske tøj",correct:!1},{text:"at sove",correct:!1}]},{type:"synonym",word:"at lave mad",prompt:"Hvilket verbum er et synonym (betyder næsten det samme som):",options:[{text:"at tilberede mad",correct:!0},{text:"at sove",correct:!1},{text:"at cykle",correct:!1}]},{type:"antonym",word:"at åbne",prompt:"Hvilket verbum er et antonym (det modsatte af):",options:[{text:"at lukke",correct:!0},{text:"at kigge",correct:!1},{text:"at hente",correct:!1}]},{type:"antonym",word:"at give",prompt:"Hvilket verbum er et antonym (det modsatte af):",options:[{text:"at modtage / tage",correct:!0},{text:"at smile",correct:!1},{text:"at gå",correct:!1}]},{type:"synonym",word:"at sidde",prompt:"Hvilket verbum er et synonym (betyder næsten det samme som):",options:[{text:"at tage plads på",correct:!0},{text:"at løbe",correct:!1},{text:"at koge",correct:!1}]},{type:"antonym",word:"at stå",prompt:"Hvilket verbum er et antonym (det modsatte af):",options:[{text:"at ligge / sidde",correct:!0},{text:"at råbe",correct:!1},{text:"at spise",correct:!1}]},{type:"synonym",word:"at ringe",prompt:"Hvilket verbum er et synonym (betyder næsten det samme som):",options:[{text:"at telefonere",correct:!0},{text:"at male",correct:!1},{text:"at sove",correct:!1}]},{type:"antonym",word:"at sætte",prompt:"Hvilket verbum er et antonym (det modsatte af):",options:[{text:"at fjerne / tage væk",correct:!0},{text:"at stille",correct:!1},{text:"at kigge",correct:!1}]}];let ie=0;const _=document.createElement("div");_.className="synonym-card";function Ee(){_.innerHTML="";const e=ke[ie],t=M(),n=t!=="da"?Ae(e.prompt,t):"",d=e.type==="synonym",s=document.createElement("div");s.className=`synonym-type-badge ${d?"badge-type-synonym":"badge-type-antonym"}`,s.textContent=d?"Find synonym (samme betydning)":"Find antonym (modsætning)",_.appendChild(s);const r=document.createElement("div");r.style.color="#cbd5e1",r.style.fontSize="1.1rem",r.style.marginBottom="0.5rem",r.innerHTML=`
            <div>${e.prompt}</div>
            ${n?`<div style="font-size: 0.95rem; color: #fca5a5; font-style: italic; margin-top: 0.25rem;">(${n})</div>`:""}
        `,_.appendChild(r);const l=document.createElement("div");l.className="synonym-target-word",l.innerHTML=`<span>${e.word}</span>`,_.appendChild(l);const a=document.createElement("div");a.className="mission-options-grid";const o=document.createElement("div");o.style.marginTop="1.5rem",q(e.options).forEach(m=>{const v=document.createElement("button");v.className="mission-opt-btn",v.textContent=m.text,v.onclick=()=>{m.correct?(v.classList.add("correct"),a.querySelectorAll(".mission-opt-btn").forEach(g=>g.style.pointerEvents="none"),o.innerHTML=`
                        <div style="color: #4ade80; font-size: 1.25rem; font-weight: 800; margin-bottom: 0.8rem;">
                            ${b(i("verber_correct"))}
                        </div>
                        <button class="mission-next-btn" id="next-hjem-synonym-btn">
                            ${ie<ke.length-1?b(i("verber_next_task")):b(i("verber_restart"))}
                        </button>
                    `,o.querySelector("#next-hjem-synonym-btn").onclick=()=>{ie=(ie+1)%ke.length,Ee()}):(v.classList.add("wrong"),o.innerHTML=`
                        <div style="color: #f87171; font-size: 1.1rem; font-weight: 700;">
                            ${b(i("verber_wrong"))}
                        </div>
                    `,setTimeout(()=>v.classList.remove("wrong"),700))},a.appendChild(v)}),_.appendChild(a),_.appendChild(o)}Ee(),se.appendChild(_),z.appendChild(se);const de=document.createElement("div");de.className="verber-panel",de.dataset.panel="tab_saetning";const R=document.createElement("div");R.className="sentence-builder-card";const le=document.createElement("div");le.className="sb-sub-nav";const D=document.createElement("button");D.className="sb-sub-btn active",D.innerHTML="1. Udforsk og byg selv";const P=document.createElement("button");P.className="sb-sub-btn",P.innerHTML="2. Opgave og puslespil",le.appendChild(D),le.appendChild(P),R.appendChild(le);const T=document.createElement("div");T.className="sb-free-container";const y=document.createElement("div");y.className="sb-challenge-container",y.style.display="none",R.appendChild(T),R.appendChild(y),D.onclick=()=>{D.classList.add("active"),P.classList.remove("active"),T.style.display="block",y.style.display="none"},P.onclick=()=>{P.classList.add("active"),D.classList.remove("active"),T.style.display="none",y.style.display="block"};function Be(){const e=M(),t=Ve(e),n=j(0,e),d=j(1,e),s=j(2,e),r=j(3,e);T.innerHTML=`
            <div style="text-align: center; margin-bottom: 1.5rem;">
                <h3 style="font-size: 1.7rem; color: white; margin-bottom: 0.4rem;">Byg dine egne sætninger i hjemmet og køkkenet</h3>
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
                <div class="grammar-legend-item"><span class="legend-chip chip-verbum"></span> ${d.danish} <span class="legend-trans">(${d.translation})</span></div>
                <div class="grammar-legend-item"><span class="legend-chip chip-substantiv"></span> ${s.danish} <span class="legend-trans">(${s.translation})</span></div>
                <div class="grammar-legend-item"><span class="legend-chip chip-sted"></span> ${r.danish} <span class="legend-trans">(${r.translation})</span></div>
            </div>

            <div id="free-builder-rows-hjem-verb"></div>

            <!-- Live Output Sentence -->
            <div class="sb-live-box">
                <div class="sb-live-label">Din samlede sætning</div>
                <div class="sb-live-sentence" id="free-live-sentence-hjem-verb"></div>
                <button class="sb-listen-btn" id="free-listen-btn-hjem-verb">Hør udtale</button>
            </div>
        `;const l=[{id:"subjekt",rawQuestion:"Hvem taler vi om?",title:`${n.danish} <span class="sb-cat-trans">(${n.translation})</span> – Hvem taler vi om?`,role:`Subjekt (${n.translation})`,catClass:"sb-cat-subjekt",badgeClass:"badge-cat-subjekt",options:["Faren","Moren","Pigen","Drengen","Bedstemor","Katten","Gæsten","Familien"]},{id:"verbum",rawQuestion:"Hvad laver personen / dyret?",title:`${d.danish} <span class="sb-cat-trans">(${d.translation})</span> – Hvad laver personen / dyret?`,role:`Verbum (${d.translation})`,catClass:"sb-cat-verbum",badgeClass:"badge-cat-verbum",options:["spiser","drikker","laver","åbner","sidder i","tager","deler","koger"]},{id:"objekt",rawQuestion:"Hvilken genstand eller ting?",title:`${s.danish} <span class="sb-cat-trans">(${s.translation})</span> – Hvilken genstand eller ting?`,role:`Objekt (${s.translation})`,catClass:"sb-cat-objekt",badgeClass:"badge-cat-objekt",options:["en kop kaffe","morgenmad","mad","køleskabet","en kold mælk","en kage","vand","en lænestol"]},{id:"sted",rawQuestion:"Hvor i hjemmet sker det?",title:`${r.danish} <span class="sb-cat-trans">(${r.translation})</span> – Hvor i hjemmet sker det?`,role:`Sted (${r.translation})`,catClass:"sb-cat-sted",badgeClass:"badge-cat-sted",options:["i køkkenet","ved bordet","i stuen","ved ovnen","på stolen","i hjemmet","ved vasken","i sofaen"]}];let a=["Faren","drikker","en kop kaffe","ved bordet"];const o=T.querySelector("#free-builder-rows-hjem-verb"),m=T.querySelector("#free-live-sentence-hjem-verb"),v=T.querySelector("#free-listen-btn-hjem-verb");function g(){m.innerHTML=`
                <span class="grammar-word word-substantiv">${a[0]}</span>
                <span class="grammar-word word-verbum">${a[1]}</span>
                <span class="grammar-word word-substantiv">${a[2]}</span>
                <span class="grammar-word word-sted">${a[3]}</span>.
            `}v.onclick=()=>{w(`${a[0]} ${a[1]} ${a[2]} ${a[3]}`)},l.forEach((c,p)=>{const x=document.createElement("div");x.className=`sb-category-row ${c.catClass}`;const u=e!=="da"?De(c.rawQuestion,e):"";x.innerHTML=`
                <div class="sb-category-header">
                    <div class="sb-category-title" style="display: flex; align-items: center; gap: 0.4rem; flex-wrap: wrap;">
                        <span>${c.title}</span>
                        ${u?`<span class="sb-cat-trans" style="font-size: 0.88rem; opacity: 0.85; font-weight: normal; color: #fca5a5;">(${u})</span>`:""}
                    </div>
                    <span class="sb-category-badge ${c.badgeClass}">${c.role}</span>
                </div>
                <div class="sb-chips-grid"></div>
            `;const S=x.querySelector(".sb-chips-grid");c.options.forEach(f=>{const k=document.createElement("button");k.className=`sb-chip-btn ${a[p]===f?"selected":""}`,k.textContent=f,k.onclick=()=>{a[p]=f,S.querySelectorAll(".sb-chip-btn").forEach(qe=>qe.classList.remove("selected")),k.classList.add("selected"),g(),w(f)},S.appendChild(k)}),o.appendChild(x)}),g()}const Q=[{context:"Faren står tidligt op og tænder for kaffemaskinen i køkkenet.",subjekt:"Faren",objekt:"en kop varm kaffe",sted:"ved bordet",questionPrompt:"Hvad gør faren med en kop varm kaffe ved bordet?",correctVerb:"drikker",distractors:["sover","cykler","kaster"],pedagogyNote:"Man drikker kaffe, te og vand, når man er tørstig."},{context:"Morgenmaden er serveret, og pigen har fået sin skål havregryn.",subjekt:"Pigen",objekt:"sin morgenmad",sted:"i køkkenet",questionPrompt:"Hvad gør pigen med sin morgenmad i køkkenet?",correctVerb:"spiser",distractors:["kører","åbner","flytter"],pedagogyNote:"Man spiser mad for at få energi til dagen."},{context:"Drengen er sulten efter skole og skal finde mælken frem.",subjekt:"Drengen",objekt:"det kolde køleskab",sted:"i køkkenet",questionPrompt:"Hvad gør drengen med det kolde køleskab i køkkenet?",correctVerb:"åbner",distractors:["drikker","sidder","læser"],pedagogyNote:"Man åbner køleskabet for at tage mad og drikke ud."},{context:"Bedstemor har taget en god bog frem for at slappe af i stuen.",subjekt:"Bedstemor",objekt:"den bløde lænestol",sted:"i stuen",questionPrompt:"Hvad gør bedstemor i den bløde lænestol i stuen?",correctVerb:"sidder i",distractors:["koger","steger","løber"],pedagogyNote:"Man sidder i en lænestol, når man vil hvile sig."},{context:"Manden står ved det åbne køleskab og mangler mælk til kaffen.",subjekt:"Manden",objekt:"en kold mælk",sted:"fra køleskabet",questionPrompt:"Hvad gør manden med en kold mælk fra køleskabet?",correctVerb:"tager",distractors:["sover","kører","falder"],pedagogyNote:"Man tager en genstand med hånden."},{context:"Moren har fået smukke blomster og vil pynte stuen op.",subjekt:"Moren",objekt:"en flot vase",sted:"på reolen",questionPrompt:"Hvad gør moren med en flot vase på reolen?",correctVerb:"sætter",distractors:["drikker","spiser","åbner"],pedagogyNote:"Man sætter en vase eller kop ned på en flade."},{context:"Kagen er nybagt og dufter dejligt, og alle vil have et stykke.",subjekt:"Familien",objekt:"den varme kage",sted:"ved spisebordet",questionPrompt:"Hvad gør familien med den varme kage ved spisebordet?",correctVerb:"deler",distractors:["lukker","ringer","står"],pedagogyNote:"Når man deler, får alle et stykke af kagen."},{context:"Efter en god skål mad hviler den lille kat sig på det varme tæppe.",subjekt:"Katten",objekt:"på gulvtæppet",sted:"i stuen",questionPrompt:"Hvad gør katten på gulvtæppet i stuen?",correctVerb:"ligger",distractors:["koger","drikker","åbner"],pedagogyNote:"Katte ligger ned og sover, når de er mætte og trygge."}];let N=0;const $e=new Set;function he(){y.innerHTML="";const e=Q[N],t=document.createElement("div");t.className="sb-task-header";const n=document.createElement("div");n.innerHTML=`
            <div style="font-size: 0.85rem; color: #f87171; font-weight: 800; text-transform: uppercase;">
                Udfordring ${N+1} af ${Q.length}
            </div>
            <h3 style="font-size: 1.5rem; color: white; margin: 0.2rem 0;">Find handlingen og saml puslespillet</h3>
        `,t.appendChild(n);const d=document.createElement("div");d.className="sb-task-pills",Q.forEach((S,f)=>{const k=document.createElement("div");k.className=`sb-task-pill ${f===N?"active":""} ${$e.has(f)?"done":""}`,k.textContent=f+1,k.onclick=()=>{N=f,he()},d.appendChild(k)}),t.appendChild(d),y.appendChild(t);const s=M(),r=j(0,s),l=j(1,s),a=j(2,s),o=j(3,s),m=s!=="da"?Pe(e.context,s):"",v=s!=="da"?Ie(e.questionPrompt,s):"",g=document.createElement("div");g.className="sb-context-card",g.innerHTML=`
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
                    <span class="sb-chip-role">${o.danish} <span class="chip-trans">(${o.translation})</span></span>
                    <span>${F(e.sted)}</span>
                </div>
            </div>
        `,K(g),y.appendChild(g);const c=document.createElement("div");c.className="sb-question-box",c.innerHTML=`
            <div style="font-size: 0.92rem; color: #f87171; font-weight: 800; text-transform: uppercase; margin-bottom: 0.35rem; letter-spacing: 0.5px;">
                Spørgsmål 2: ${l.danish} <span style="opacity: 0.85; font-weight: 600; text-transform: none;">(${l.translation})</span> – Handlingen
            </div>
            <div class="sb-question-text">
                ${F(e.questionPrompt)}
                ${v?`<div style="font-size: 0.92rem; opacity: 0.88; font-weight: normal; margin-top: 0.25rem; color: #fca5a5; font-style: italic;">(${v})</div>`:""}
            </div>
        `,K(c),y.appendChild(c);const p=document.createElement("div");p.className="sb-options-grid";const x=q([e.correctVerb,...e.distractors]),u=document.createElement("div");u.className="sb-puzzle-section",u.style.display="none",x.forEach(S=>{const f=document.createElement("button");f.className="sb-option-btn",f.textContent=S,f.onclick=()=>{f.classList.contains("correct")||(S===e.correctVerb?(f.classList.add("correct"),p.querySelectorAll(".sb-option-btn").forEach(k=>{k!==f&&(k.style.opacity="0.4"),k.style.pointerEvents="none"}),w(S),Se(u,e),u.style.display="block",u.scrollIntoView({behavior:"smooth",block:"nearest"})):(f.classList.add("incorrect"),w("Nej, prøv igen"),setTimeout(()=>f.classList.remove("incorrect"),600)))},p.appendChild(f)}),y.appendChild(p),y.appendChild(u)}function Se(e,t){const n=M();e.innerHTML=`
            <div class="sb-puzzle-title">Trin 2: Puslespillet – saml hele sætningen!
            </div>
            <div class="sb-puzzle-desc">
                Klik på brikkerne i den rigtige danske ordstilling: <strong>1. Hvem ➔ 2. Handling (V2) ➔ 3. Hvilken ting ➔ 4. Hvor</strong>.
            </div>

            <!-- 4 Slots -->
            <div class="sb-puzzle-slots" id="hjem-puzzle-slots-verb">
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
            <div class="sb-puzzle-bank" id="hjem-puzzle-bank-verb"></div>

            <!-- Feedback -->
            <div class="sb-feedback-box" id="hjem-puzzle-feedback-verb"></div>
        `;const d=[t.subjekt,t.correctVerb,t.objekt,t.sted],s=q(d);let r=[null,null,null,null];const l=e.querySelector("#hjem-puzzle-slots-verb"),a=e.querySelector("#hjem-puzzle-bank-verb"),o=e.querySelector("#hjem-puzzle-feedback-verb");function m(){l.querySelectorAll(".sb-puzzle-slot").forEach((c,p)=>{const x=r[p],u=j(p,n,p===1?"[Verbum - V2]":null);x?(c.className=`sb-puzzle-slot filled slot-${p}`,c.innerHTML=Ke(x,u.role),c.onclick=()=>{r[p]=null,m()}):(c.className=`sb-puzzle-slot slot-${p}`,c.innerHTML=U(p,n,p===1?"[Verbum - V2]":null),c.onclick=null)}),a.innerHTML="";const g={};r.filter(Boolean).forEach(c=>g[c]=(g[c]||0)+1),s.forEach(c=>{const p=document.createElement("button");p.className="sb-puzzle-chip",p.textContent=c,(g[c]||0)>0?(p.classList.add("placed"),g[c]--):p.onclick=()=>{const u=r.indexOf(null);u!==-1&&(r[u]=c,w(c),m())},a.appendChild(p)}),r.includes(null)?o.innerHTML="":v()}function v(){const g=r.every((p,x)=>p===d[x]),c=`${r[0]} ${r[1]} ${r[2]} ${r[3]}.`;g?($e.add(N),w(c),o.innerHTML=`
                    <div class="sb-feedback-msg success">
                        ${b(i("verber_sb_success"))} "<strong>${c}</strong>" ✓
                    </div>
                    <div style="color: #94a3b8; font-size: 0.95rem; margin-bottom: 0.8rem;">
                        ${t.pedagogyNote}
                    </div>
                    <div class="sb-action-row">
                        <button class="sb-listen-btn" id="hjem-listen-full-verb">Hør sætningen igen</button>
                        <button class="sb-action-btn" id="hjem-next-btn-verb">
                            ${N<Q.length-1?b(i("verber_next_task")):b(i("verber_restart"))}
                        </button>
                    </div>
                `,o.querySelector("#hjem-listen-full-verb").onclick=()=>w(c),o.querySelector("#hjem-next-btn-verb").onclick=()=>{N=(N+1)%Q.length,he()}):(o.innerHTML=`
                    <div class="sb-feedback-msg error">
                        ${i("verber_sb_order_error")}
                    </div>
                    <div style="color: #94a3b8; font-size: 0.95rem; margin-bottom: 0.6rem;">
                        ${i("verber_sb_order_reminder")}
                    </div>
                    <button class="sb-action-btn" id="hjem-retry-btn-verb" style="background: #475569;">
                        ${i("verber_sb_reset")}
                    </button>
                `,o.querySelector("#hjem-retry-btn-verb").onclick=()=>{r=[null,null,null,null],m()})}m()}Be(),he(),de.appendChild(R),z.appendChild(de);const ce=document.createElement("div");ce.className="verber-panel",ce.dataset.panel="tab_tid_boejning";const pe=[{marker:"I morges",hint:"peger på fortiden ➔ Datid",sentenceBefore:"I morges",sentenceAfter:"manden mælken ud af køleskabet.",baseVerb:"at tage",options:[{text:"tog",form:"Datid",correct:!0},{text:"tager",form:"Nutid",correct:!1}],explanation:'"I morges" viser, at handlingen skete tidligere (fortid), så verbet skal stå i datid (tog).'},{marker:"Lige nu",hint:"peger på nutiden ➔ Nutid",sentenceBefore:"Lige nu",sentenceAfter:"pigen ved spisebordet og spiser.",baseVerb:"at sidde",options:[{text:"sidder",form:"Nutid",correct:!0},{text:"sad",form:"Datid",correct:!1}],explanation:'"Lige nu" viser, at handlingen sker i dette øjeblik, så verbet skal stå i nutid (sidder).'},{marker:"I går",hint:"peger på fortiden ➔ Datid",sentenceBefore:"I går",sentenceAfter:"kvinden aftensmaden klar klokken seks.",baseVerb:"at gøre",options:[{text:"gjorde",form:"Datid",correct:!0},{text:"gør",form:"Nutid",correct:!1}],explanation:'"I går" viser, at handlingen skete i fortiden, så verbet skal stå i datid (gjorde).'},{marker:"Hver morgen",hint:"peger på en vane / nutid ➔ Nutid",sentenceBefore:"Hver morgen",sentenceAfter:"han en kop varm kaffe i køkkenet.",baseVerb:"at drikke",options:[{text:"drikker",form:"Nutid",correct:!0},{text:"drak",form:"Datid",correct:!1}],explanation:'"Hver morgen" viser en gentagen vane i nutid, så verbet skal stå i nutid (drikker).'},{marker:"I går aftes",hint:"peger på fortiden ➔ Datid",sentenceBefore:"I går aftes",sentenceAfter:"katten på det bløde gulvtæppe.",baseVerb:"at ligge",options:[{text:"lå",form:"Datid",correct:!0},{text:"ligger",form:"Nutid",correct:!1}],explanation:'"I går aftes" viser en afsluttet handling i fortiden, så verbet skal stå i datid (lå).'},{marker:"Nu",sentenceBefore:"Nu",sentenceAfter:"familien dejlig morgenmad sammen.",baseVerb:"at spise",options:[{text:"spiser",form:"Nutid",correct:!0},{text:"spiste",form:"Datid",correct:!1}],explanation:'"Nu" angiver nutid, så verbet skal stå i nutid (spiser).'},{marker:"I aftes",sentenceBefore:"I aftes",sentenceAfter:"mor en lækker grøntsagssuppe til os alle.",baseVerb:"at lave mad",options:[{text:"lavede",form:"Datid",correct:!0},{text:"laver",form:"Nutid",correct:!1}],explanation:'"I aftes" viser fortid, så verbet skal stå i datid (lavede).'},{marker:"Lige nu",sentenceBefore:"Lige nu",sentenceAfter:"katten og sover i den bløde sofa.",baseVerb:"at ligge",options:[{text:"ligger",form:"Nutid",correct:!0},{text:"lå",form:"Datid",correct:!1}],explanation:'"Lige nu" viser nutid, så verbet skal stå i nutid (ligger).'},{marker:"For en time siden",sentenceBefore:"For en time siden",sentenceAfter:"de døren til haven op for at lufte ud.",baseVerb:"at åbne",options:[{text:"åbnede",form:"Datid",correct:!0},{text:"åbner",form:"Nutid",correct:!1}],explanation:'"For en time siden" angiver fortid, så verbet skal stå i datid (åbnede).'},{marker:"Hver morgen",sentenceBefore:"Hver morgen",sentenceAfter:"hun et stort glas koldt vand før morgenmaden.",baseVerb:"at drikke",options:[{text:"drikker",form:"Nutid",correct:!0},{text:"drak",form:"Datid",correct:!1}],explanation:'"Hver morgen" udtrykker en vane i nutid, så verbet skal stå i nutid (drikker).'},{marker:"I morges",sentenceBefore:"I morges",sentenceAfter:"drengen sin varme jakke på før han gik ud.",baseVerb:"at tage",options:[{text:"tog",form:"Datid",correct:!0},{text:"tager",form:"Nutid",correct:!1}],explanation:'"I morges" peger på fortid, så verbet skal stå i datid (tog).'},{marker:"I dette øjeblik",sentenceBefore:"I dette øjeblik",sentenceAfter:"telefonen ude i entréen.",baseVerb:"at ringe",options:[{text:"ringer",form:"Nutid",correct:!0},{text:"ringede",form:"Datid",correct:!1}],explanation:'"I dette øjeblik" angiver nutid, så verbet skal stå i nutid (ringer).'}];let I=0;const C=document.createElement("div");C.className="exercise-card";function Le(){C.innerHTML="";const e=pe[I],t=document.createElement("div");t.className="time-marker-badge",t.textContent=`Opgave ${I+1} af ${pe.length} • Tidsmarkør: "${e.marker}"`,C.appendChild(t);const n=document.createElement("h3");n.style.fontSize="1.35rem",n.style.color="#f8fafc",n.style.margin="0.5rem 0 0.8rem",n.textContent=`Vælg den rigtige form af ${e.baseVerb}:`,C.appendChild(n);const d=document.createElement("div");if(d.className="time-sentence-box",d.innerHTML=`<mark>${e.sentenceBefore}</mark> ________ ${e.sentenceAfter} <span style="color: #94a3b8; font-size: 1.05rem;">(${e.baseVerb})</span>`,C.appendChild(d),I<5&&e.hint){const l=document.createElement("div");l.style.color="#cbd5e1",l.style.fontSize="0.95rem",l.style.fontWeight="600",l.style.marginBottom="1rem",l.textContent=`Hint: "${e.marker}" ${e.hint}`,C.appendChild(l)}const s=document.createElement("div");s.className="time-options-grid";const r=document.createElement("div");r.style.marginTop="1.2rem",q(e.options).forEach(l=>{const a=document.createElement("button");a.className="time-opt-btn",a.innerHTML=`
                <span>${l.text}</span>
                <span class="form-label">${l.form}</span>
            `,a.onclick=()=>{l.correct?(a.classList.add("correct"),s.querySelectorAll(".time-opt-btn").forEach(o=>o.style.pointerEvents="none"),d.innerHTML=`<mark>${e.sentenceBefore}</mark> <strong style="color: #4ade80; text-decoration: underline;">${l.text}</strong> ${e.sentenceAfter}`,r.innerHTML=`
                        <div style="color: #4ade80; font-size: 1.25rem; font-weight: 800; margin-bottom: 0.5rem;">
                            ${b(i("verber_correct"))}
                        </div>
                        <div style="color: #94a3b8; font-size: 1rem; margin-bottom: 1rem;">
                            ${e.explanation}
                        </div>
                        <button class="mission-next-btn" id="next-tid-hjem-btn">
                            ${I<pe.length-1?b(i("verber_next_task")):b(i("verber_restart"))}
                        </button>
                    `,r.querySelector("#next-tid-hjem-btn").onclick=()=>{I=(I+1)%pe.length,Le()}):(a.classList.add("wrong"),r.innerHTML=`
                        <div style="color: #f87171; font-size: 1.1rem; font-weight: 700;">
                            ${b(i("verber_wrong"))}
                        </div>
                        <div style="color: #94a3b8; font-size: 0.95rem; margin-top: 0.3rem;">
                            ${i("verber_tid_marker_hint",{marker:e.marker})}
                        </div>
                    `,setTimeout(()=>a.classList.remove("wrong"),700))},s.appendChild(a)}),C.appendChild(s),C.appendChild(r)}Le(),ce.appendChild(C),z.appendChild(ce);const Me=h&&(h.subPath||h.activeTab||h.tab)||"tab_vrimmel";He(Me),O.appendChild(E)}export{Re as renderVerberHjemView};
