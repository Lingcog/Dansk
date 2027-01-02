import{h as i,g as A,v as _e,x as qe,y as Ve,z as De,A as Ke,B as Pe}from"./translations-bundle-D79NwlJG.js";import{f as F,d as I}from"./index-CQX9KAn1.js";import{s as M}from"./shuffle-X2-kEKJo.js";import{g as E,r as Q,a as Ie}from"./puzzle_slot_hints-B75U4nRH.js";function b(Y){return Y?Y.replace(/[\p{Extended_Pictographic}\uFE0F]/gu,"").trim():""}function Re(Y,ye,h={}){Y.innerHTML="",document.body&&document.body.removeAttribute("data-verb-nuance"),document.documentElement&&document.documentElement.removeAttribute("data-verb-nuance");const $=document.createElement("div");$.className="view-container verber-vrimmel-view";const be=document.createElement("div");be.className="top-bar";const W=document.createElement("button");if(W.className="back-btn",W.innerHTML=`← ${i("back")}`,W.onclick=()=>ye("top100_verber"),be.appendChild(W),$.appendChild(be),h&&h.returnView){const e=document.createElement("div");e.className="verb-return-nav-banner";const t=h.targetVerb?h.targetVerb.replace(/^at\s+/,""):"",n=t?`Du undersøger verbet: "at ${t}"`:"Velkommen til Verbumfladen";e.innerHTML=`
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
        `,e.querySelector("#vrn-back-to-substantiv").onclick=()=>{ye(h.returnView,{activeTab:h.returnTab||"tab_vrimmel"})},$.appendChild(e)}function w(e){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const t=new SpeechSynthesisUtterance(e);t.lang="da-DK",t.rate=.9,window.speechSynthesis.speak(t)}const we=document.createElement("style");we.textContent=`        :root {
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
    `,$.appendChild(we);const me=document.createElement("div");me.className="verber-hero-header",me.innerHTML=`
        <h1>${b(i("top100_verber_scene3_title"))}</h1>
        <p>${i("top100_verber_scene3_desc")}</p>
    `,$.appendChild(me);const Z=document.createElement("div");Z.className="verber-tabs";const Ne=[{id:"tab_vrimmel",label:i("verber_tab_1")},{id:"tab_detektiv",label:i("verber_tab_2")},{id:"tab_handlinger",label:i("verber_tab_3")},{id:"tab_historie",label:i("verber_tab_4")},{id:"tab_synonym_antonym",label:i("verber_tab_5")},{id:"tab_saetning",label:i("verber_tab_6")},{id:"tab_tid_boejning",label:i("verber_tab_7")}];let ze="tab_vrimmel";Ne.forEach(e=>{const t=document.createElement("button");t.className=`verber-tab-btn ${e.id===ze?"active":""}`,t.dataset.tab=e.id,t.innerHTML=b(e.label),t.onclick=()=>Ce(e.id),Z.appendChild(t)}),$.appendChild(Z);const z=document.createElement("div");$.appendChild(z);function Ce(e){ze=e;const t=A();history.pushState(null,"","#/"+t+"/verber_klasse/"+e),Z.querySelectorAll(".verber-tab-btn").forEach(n=>{n.classList.toggle("active",n.dataset.tab===e)}),z.querySelectorAll(".verber-panel").forEach(n=>{n.classList.toggle("active",n.dataset.panel===e)})}const Te=[{word:"at sige",nutid:"siger",datid:"sagde",x:48,y:45,sentence:"Læreren siger godmorgen til klassen."},{word:"at tale",nutid:"taler",datid:"talte",x:45,y:52,sentence:"Kursisterne taler dansk i timerne."},{word:"at spørge",nutid:"spørger",datid:"spurgte",x:38,y:50,sentence:"En elev spørger læreren om et ord."},{word:"at svare",nutid:"svarer",datid:"svarede",x:58,y:48,sentence:"Læreren svarer venligt på spørgsmålet."},{word:"at høre",nutid:"hører",datid:"hørte",x:78,y:55,sentence:"Eleverne hører en dansk lydfil."},{word:"at læse",nutid:"læser",datid:"læste",x:22,y:65,sentence:"Kvinden læser en historie i bogen."},{word:"at skrive",nutid:"skriver",datid:"skrev",x:20,y:70,sentence:"Eleven skriver en sætning med blyant."},{word:"at tænke",nutid:"tænker",datid:"tænkte",x:65,y:50,sentence:"Hun tænker over det svære spørgsmål."},{word:"at forstå",nutid:"forstår",datid:"forstod",x:44,y:60,sentence:"Nu forstår alle grammatikken."},{word:"at lære",nutid:"lærer",datid:"lærte",x:32,y:68,sentence:"De lærer mange nye danske ord."},{word:"at huske",nutid:"husker",datid:"huskede",x:68,y:45,sentence:"Husk at skrive lektier til i morgen!"},{word:"at glemme",nutid:"glemmer",datid:"glemte",x:15,y:80,sentence:"Hun glemmer sit penalhus på bordet."},{word:"at forklare",nutid:"forklarer",datid:"forklarede",x:42,y:48,sentence:"Underviseren forklarer reglen en gang til."},{word:"at vise",nutid:"viser",datid:"viste",x:52,y:28,sentence:"Læreren viser et billede på tavlen."},{word:"at bruge",nutid:"bruger",datid:"brugte",x:72,y:70,sentence:"Manden bruger sin bærbare computer."},{word:"at arbejde",nutid:"arbejder",datid:"arbejdede",x:85,y:65,sentence:"De to kolleger arbejder sammen i gruppen."},{word:"at sende",nutid:"sender",datid:"sendte",x:75,y:75,sentence:"Kollegaen sender en vigtig e-mail."},{word:"at søge",nutid:"søger",datid:"søgte",x:70,y:68,sentence:"Han søger efter et ord i ordbogen."},{word:"at mene",nutid:"mener",datid:"mente",x:40,y:55,sentence:"Hvad mener du om teksten?"},{word:"at synes",nutid:"synes",datid:"syntes",x:30,y:60,sentence:"Han synes dansk er spændende."}],O=document.createElement("div");O.className="verber-panel active",O.dataset.panel="tab_vrimmel";const J=document.createElement("div");J.className="vrimmel-card";const ge=document.createElement("div");ge.className="radar-control-bar";const X=document.createElement("button");X.className="pure-image-toggle-btn";const He=e=>{const t=A()==="en";X.innerHTML=e?`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg><span>${t?"Show markers":"Vis pegefelter"}</span>`:`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg><span>${t?"Hide markers":"Skjul pegefelter"}</span>`};He(!1);let G=!1;X.onclick=()=>{G=!G,q.classList.toggle("pure-mode",G),X.classList.toggle("active",G),He(G)},ge.appendChild(X),J.appendChild(ge);const q=document.createElement("div");q.className="vrimmel-stage";const ve=document.createElement("img");ve.src="assets/verber_klasse_vrimmel.jpg",ve.alt="Klasseværelset og kontoret vrimlebillede",q.appendChild(ve);const B=document.createElement("div");B.className="hotspot-detail-card",B.style.display="none",Te.forEach(e=>{const t=document.createElement("div");t.className="vrimmel-hotspot",t.style.left=`${e.x}%`,t.style.top=`${e.y}%`,t.textContent="?",t.title=`${e.word} (${e.nutid} / ${e.datid})`,t.onclick=()=>{q.querySelectorAll(".vrimmel-hotspot").forEach(d=>d.classList.remove("active")),t.classList.add("active");const n=A(),l=_e[e.word]?.[n]||(n!=="da"?_e[e.word]?.en:null),s=l?.meaning,r=l?.sentence;B.style.display="flex",B.innerHTML=`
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
                    <button class="listen-word-btn" id="listen-klasse-verb-btn">${b(i("verber_listen_word"))}</button>
                </div>
            `,I(B),B.querySelector("#listen-klasse-verb-btn").onclick=()=>{w(e.word)},w(e.word)},q.appendChild(t)}),J.appendChild(q),O.appendChild(J),O.appendChild(B),z.appendChild(O);const ee=document.createElement("div");ee.className="verber-panel",ee.dataset.panel="tab_detektiv";const ue=[{title:"Mission 1 af 8",cropX:52,cropY:28,question:"Kig på læreren foran den store tavle. Hvad gør læreren?",options:[{text:"Viser et billede og ord på tavlen",correct:!0},{text:"Sover på gulvet",correct:!1},{text:"Køber en billet i butikken",correct:!1}]},{title:"Mission 2 af 8",cropX:20,cropY:70,question:"Kig på eleven med blyanten i hånden. Hvad gør eleven?",options:[{text:"Kører i bus mod byen",correct:!1},{text:"Skriver en sætning med blyant",correct:!0},{text:"Ringer med en klokke",correct:!1}]},{title:"Mission 3 af 8",cropX:72,cropY:70,question:"Kig på personen foran computerskærmen. Hvad gør han?",options:[{text:"Bruger sin bærbare computer",correct:!0},{text:"Spiser en stor is i solen",correct:!1},{text:"Vasker vinduer med vand",correct:!1}]},{title:"Mission 4 af 8",cropX:38,cropY:50,question:"Kig på eleven der rækker hånden op mod læreren. Hvad gør eleven?",options:[{text:"Lukker døren forsigtigt",correct:!1},{text:"Spørger læreren om et ord",correct:!0},{text:"Løber en tur i skoven",correct:!1}]},{title:"Mission 5 af 8",cropX:45,cropY:52,question:"Kig på de to kursister ved bordet. Hvad gør de sammen?",options:[{text:"Taler sammen om den svære opgave",correct:!0},{text:"Sover på bordet",correct:!1},{text:"Spiser en stor middag",correct:!1}]},{title:"Mission 6 af 8",cropX:22,cropY:65,question:"Kig på eleven der sidder bøjet over den tykke ordbog. Hvad gør eleven?",options:[{text:"Læser en tekst og slår ord op",correct:!0},{text:"Kaster med ordbogen",correct:!1},{text:"Cykler på gangen",correct:!1}]},{title:"Mission 7 af 8",cropX:48,cropY:45,question:"Kig på læreren der peger på tavlen. Hvad gør læreren for eleverne?",options:[{text:"Siger og forklarer en vigtig grammatikregel ‍",correct:!0},{text:"Vasker vinduer med sæbe",correct:!1},{text:"Danser tango foran klassen",correct:!1}]},{title:"Mission 8 af 8",cropX:32,cropY:68,question:"Kig på kursisten der lytter koncentreret med høretelefoner. Hvad gør han?",options:[{text:"Hører en dansk lydfil og lærer udtalen",correct:!0},{text:"Spiller høj rockmusik for alle",correct:!1},{text:"Bager boller i klassen",correct:!1}]}];let te=0;const L=document.createElement("div");L.className="exercise-card";function Fe(){L.innerHTML="";const e=ue[te],t=document.createElement("div");t.className="mission-badge",t.textContent=`${e.title} • Visuel detektiv`,L.appendChild(t);const n=document.createElement("div");n.className="detective-zoom-frame",n.style.backgroundImage="url('assets/verber_klasse_vrimmel.jpg')",n.style.backgroundPosition=`${e.cropX}% ${e.cropY}%`,n.innerHTML='<div class="zoom-crosshair-badge">Fokus på handlingen</div>',L.appendChild(n);const l=document.createElement("div");l.className="mission-clue-box",l.innerHTML=F(e.question),I(l),L.appendChild(l);const s=document.createElement("div");s.className="mission-options-grid";const r=document.createElement("div");r.style.marginTop="1.5rem",M(e.options).forEach(d=>{const o=document.createElement("button");o.className="mission-opt-btn",o.textContent=d.text,o.onclick=()=>{d.correct?(o.classList.add("correct"),s.querySelectorAll(".mission-opt-btn").forEach(a=>a.style.pointerEvents="none"),r.innerHTML=`
                        <div style="color: #4ade80; font-size: 1.25rem; font-weight: 800; margin-bottom: 0.8rem;">
                            ${b(i("verber_correct"))}
                        </div>
                        <button class="mission-next-btn" id="next-visual-klasse-btn">
                            ${te<ue.length-1?b(i("verber_next_mission")):b(i("verber_restart"))}
                        </button>
                    `,r.querySelector("#next-visual-klasse-btn").onclick=()=>{te=(te+1)%ue.length,Fe()}):(o.classList.add("wrong"),r.innerHTML=`
                        <div style="color: #f87171; font-size: 1.1rem; font-weight: 700;">
                            ${b(i("verber_wrong"))}
                        </div>
                    `,setTimeout(()=>o.classList.remove("wrong"),700))},s.appendChild(o)}),L.appendChild(s),L.appendChild(r)}Fe(),ee.appendChild(L),z.appendChild(ee);const re=document.createElement("div");re.className="verber-panel",re.dataset.panel="tab_handlinger";const fe=[{title:"Opgave 1 af 10: Læreren i undervisningen",prompt:"Find 3 handlinger, læreren gør i undervisningen:",targetCount:3,options:[{text:"at forklare",correct:!0},{text:"at sove",correct:!1},{text:"at vise",correct:!0},{text:"at cykle",correct:!1},{text:"at svare",correct:!0},{text:"at svømme",correct:!1}]},{title:"Opgave 2 af 10: Kursisterne arbejder med sproget",prompt:"Find 3 handlinger, kursisterne gør med det danske sprog:",targetCount:3,options:[{text:"at male",correct:!1},{text:"at tale",correct:!0},{text:"at skrive",correct:!0},{text:"at køre tog",correct:!1},{text:"at læse",correct:!0},{text:"at lave mad",correct:!1}]},{title:"Opgave 3 af 10: Ved computeren på kontoret",prompt:"Find 3 handlinger, man gør foran computeren på kontoret:",targetCount:3,options:[{text:"at sende (e-mail)",correct:!0},{text:"at søge (på internettet)",correct:!0},{text:"at danse",correct:!1},{text:"at bruge (pc)",correct:!0},{text:"at sove i seng",correct:!1},{text:"at klatre i træer",correct:!1}]},{title:"Opgave 4 af 10: Mundtlig dialog og samtale",prompt:"Find 3 handlinger, man bruger i en mundtlig samtale:",targetCount:3,options:[{text:"at tale",correct:!0},{text:"at sove",correct:!1},{text:"at sige",correct:!0},{text:"at svømme",correct:!1},{text:"at lytte",correct:!0},{text:"at male",correct:!1}]},{title:"Opgave 5 af 10: Skriftlig kommunikation",prompt:"Find 3 handlinger, der handler om at skrive og læse:",targetCount:3,options:[{text:"at skrive",correct:!0},{text:"at køre bil",correct:!1},{text:"at læse",correct:!0},{text:"at stege kød",correct:!1},{text:"at sende en mail",correct:!0},{text:"at synge",correct:!1}]},{title:"Opgave 6 af 10: Hukommelse og glemsel",prompt:"Find 3 handlinger, der har med hukommelsen at gøre:",targetCount:3,options:[{text:"at huske",correct:!0},{text:"at spise sandwich",correct:!1},{text:"at glemme",correct:!0},{text:"at repetere ordene",correct:!0},{text:"at hoppe",correct:!1},{text:"at vaske gulv",correct:!1}]},{title:"Opgave 7 af 10: Meninger og synspunkter",prompt:"Find 3 handlinger, man bruger til at udtrykke sin holdning:",targetCount:3,options:[{text:"at synes",correct:!0},{text:"at cykle",correct:!1},{text:"at mene",correct:!0},{text:"at tro",correct:!0},{text:"at sove",correct:!1},{text:"at bage",correct:!1}]},{title:"Opgave 8 af 10: Informationssøgning og IT",prompt:"Find 3 handlinger, når man arbejder ved computeren:",targetCount:3,options:[{text:"at søge oplysninger",correct:!0},{text:"at bruge musen",correct:!0},{text:"at svømme",correct:!1},{text:"at skrive på tastatur",correct:!0},{text:"at klatre",correct:!1},{text:"at danse",correct:!1}]},{title:"Opgave 9 af 10: Læring og forståelse",prompt:"Find 3 handlinger, der fører til ny viden:",targetCount:3,options:[{text:"at lære nyt",correct:!0},{text:"at forstå reglen",correct:!0},{text:"at råbe højt",correct:!1},{text:"at tænke sig om",correct:!0},{text:"at tabe ting",correct:!1},{text:"at sove",correct:!1}]},{title:"Opgave 10 af 10: Undervisning og instruktion",prompt:"Find 3 handlinger, som en underviser typisk udfører:",targetCount:3,options:[{text:"at forklare stoffet ‍",correct:!0},{text:"at vise et eksempel",correct:!0},{text:"at sove på bordet",correct:!1},{text:"at stille et spørgsmål",correct:!0},{text:"at stege bøffer",correct:!1},{text:"at løbe væk",correct:!1}]}];let ne=0;const j=document.createElement("div");j.className="exercise-card";function Ee(){j.innerHTML="";const e=fe[ne];let t=0;const n=document.createElement("div");n.className="mission-badge",n.textContent=e.title,j.appendChild(n);const l=document.createElement("div");l.className="mission-clue-box",l.innerHTML=F(e.prompt),I(l),j.appendChild(l);const s=document.createElement("div");s.className="context-progress-pill",s.textContent=`Fundet: 0 af ${e.targetCount}`,j.appendChild(s);const r=document.createElement("div");r.className="context-chips-grid";const d=document.createElement("div");d.style.marginTop="1.2rem",M(e.options).forEach(o=>{const a=document.createElement("button");a.className="context-chip-btn",a.textContent=o.text,a.onclick=()=>{a.classList.contains("found")||(o.correct?(a.classList.add("found"),t++,s.textContent=`Fundet: ${t} af ${e.targetCount}`,t===e.targetCount&&(r.querySelectorAll(".context-chip-btn").forEach(m=>{m.classList.contains("found")||(m.style.opacity="0.4")}),d.innerHTML=`
                            <div style="color: #4ade80; font-size: 1.25rem; font-weight: 800; margin-bottom: 0.8rem;">
                                ${b(i("verber_correct"))} Du fandt alle 3 handlinger!
                            </div>
                            <button class="mission-next-btn" id="next-context-klasse-btn">
                                ${ne<fe.length-1?b(i("verber_next_task")):b(i("verber_restart"))}
                            </button>
                        `,d.querySelector("#next-context-klasse-btn").onclick=()=>{ne=(ne+1)%fe.length,Ee()})):(a.classList.add("wrong-shake"),d.innerHTML=`
                        <div style="color: #f87171; font-size: 1.05rem; font-weight: 700;">
                            ✗ Ikke i denne situation. Prøv igen!
                        </div>
                    `,setTimeout(()=>a.classList.remove("wrong-shake"),600)))},r.appendChild(a)}),j.appendChild(r),j.appendChild(d)}Ee(),re.appendChild(j),z.appendChild(re);const oe=document.createElement("div");oe.className="verber-panel",oe.dataset.panel="tab_historie";const ae=[{title:"1. I dansktimen",steps:[{q:"1. Hvad gør læreren på tavlen?",options:[{text:"Læreren viser et nyt ord",correct:!0},{text:"Læreren sover på gulvet",correct:!1},{text:"Læreren spiser en kage",correct:!1}]},{q:"2. Hvad gør kursisterne?",options:[{text:"De lytter opmærksomt",correct:!0},{text:"De løber ud af døren",correct:!1},{text:"De råber højt",correct:!1}]},{q:"3. Hvad sker der bagefter?",options:[{text:"De forstår grammatikken",correct:!0},{text:"De glemmer deres navne",correct:!1},{text:"De kaster deres bøger",correct:!1}]}]},{title:"2. En svær opgave",steps:[{q:"1. Hvad gør eleven først i bogen?",options:[{text:"Han læser teksten grundigt",correct:!0},{text:"Han tegner på væggen",correct:!1},{text:"Han klipper papiret i stykker",correct:!1}]},{q:"2. Hvad gør han når det er svært?",options:[{text:"Han tænker over spørgsmålet",correct:!0},{text:"Han går hjem med det samme",correct:!1},{text:"Han taber sin stol",correct:!1}]},{q:"3. Hvad gør han til sidst?",options:[{text:"Han skriver det rigtige svar",correct:!0},{text:"Han river bogen over",correct:!1},{text:"Han lukker øjnene og sover",correct:!1}]}]},{title:"3. Samtale i klassen",steps:[{q:"1. Hvad gør læreren til hele klassen?",options:[{text:"Læreren spørger om et nyt emne",correct:!0},{text:"Læreren synger en sang",correct:!1},{text:"Læreren slukker lyset",correct:!1}]},{q:"2. Hvad gør Maria da hun rækker hånden op?",options:[{text:"Hun svarer på dansk",correct:!0},{text:"Hun råber på læreren",correct:!1},{text:"Hun gemmer sig under bordet",correct:!1}]},{q:"3. Hvad gør alle i klassen bagefter?",options:[{text:"De smiler og roser hende",correct:!0},{text:"De græder af sorg",correct:!1},{text:"De går deres vej",correct:!1}]}]},{title:"4. Arbejde ved computeren",steps:[{q:"1. Hvad gør kollegaen først?",options:[{text:"Hun bruger sin computer",correct:!0},{text:"Hun kaster computeren ud",correct:!1},{text:"Hun tager skoene af",correct:!1}]},{q:"2. Hvad skriver hun på tastaturet?",options:[{text:"Hun skriver en vigtig e-mail",correct:!0},{text:"Hun tegner et træ",correct:!1},{text:"Hun vasker skærmen med vand",correct:!1}]},{q:"3. Hvad gør hun når mailen er færdig?",options:[{text:"Hun sender mailen af sted",correct:!0},{text:"Hun sletter hele teksten",correct:!1},{text:"Hun lukker computeren og græder",correct:!1}]}]},{title:"5. Den vigtige aflevering",steps:[{q:"1. Hvad skriver kursisten færdig på sin bærbare computer?",options:[{text:"Hun skriver sin store månedsopgave i dansk",correct:!0},{text:"Hun skriver et brev til en trold",correct:!1},{text:"Hun tegner et billede af en ost",correct:!1}]},{q:"2. Hvem spørger hun om hjælp til et svært ord?",options:[{text:"Hun spørger sin lærer ved tavlen ‍",correct:!0},{text:"Hun spørger lampen i loftet",correct:!1},{text:"Hun spørger gulvtæppet",correct:!1}]},{q:"3. Hvor sender hun opgaven hen bagefter?",options:[{text:"Hun sender den som PDF-fil til skolens portal",correct:!0},{text:"Hun kaster den ud af vinduet",correct:!1},{text:"Hun gemmer den i en skraldespand",correct:!1}]}]},{title:"6. Gruppearbejdet i pausen",steps:[{q:"1. Hvad taler de tre kursister sammen om i pausen?",options:[{text:"De taler sammen om de nye verber og deres bøjning",correct:!0},{text:"De taler om at flyve til Mars",correct:!1},{text:"De diskuterer dinosaurernes madvaner",correct:!1}]},{q:"2. Hvad søger de efter på internettet?",options:[{text:"De søger efter gode eksempelsætninger",correct:!0},{text:"De leder efter en bortløben elefant",correct:!1},{text:"De køber 500 kilo mel",correct:!1}]},{q:"3. Hvad viser de foran klassen efter pausen?",options:[{text:"De viser en flot planche med bøjningsformer",correct:!0},{text:"De viser et tryllekunst med en hat",correct:!1},{text:"De sover foran tavlen",correct:!1}]}]},{title:"7. Den glemte blyant",steps:[{q:"1. Hvad opdager Ali i tasken, da timen starter?",options:[{text:"Han opdager, at han har glemt sit penalhus derhjemme",correct:!0},{text:"Han opdager en levende krabbe i tasken",correct:!1},{text:"Han opdager en stor vandmelon",correct:!1}]},{q:"2. Hvad gør hans venlige sidemand straks?",options:[{text:"Sidemanden smiler og låner ham en god blyant",correct:!0},{text:"Sidemanden råber ad ham",correct:!1},{text:"Sidemanden løber ud af lokalet",correct:!1}]},{q:"3. Hvad skriver Ali flittigt i sin skrivebog?",options:[{text:"Han skriver alle de nye gloser pænt ned",correct:!0},{text:"Han river siderne ud",correct:!1},{text:"Han maler bogen helt sort",correct:!1}]}]},{title:"8. Den mundtlige prøve",steps:[{q:"1. Hvad tænker Maria grundigt over før prøven?",options:[{text:"Hun tænker over de emner, læreren har gennemgået",correct:!0},{text:"Hun tænker på en ny bil",correct:!1},{text:"Hun tænker på at bestige et bjerg",correct:!1}]},{q:"2. Hvordan svarer hun, da læreren stiller et spørgsmål?",options:[{text:"Hun svarer roligt og tydeligt på godt dansk",correct:!0},{text:"Hun synger en vuggevise",correct:!1},{text:"Hun gemmer sig under bordet",correct:!1}]},{q:"3. Hvad siger læreren til hende med et smil bagefter?",options:[{text:"Læreren roser hende for hendes flotte indsats",correct:!0},{text:"Læreren giver hende en bøde",correct:!1},{text:"Læreren slukker lyset og går",correct:!1}]}]}];let V=0;const C=document.createElement("div");C.className="story-container";function xe(){C.innerHTML="";const e=ae[V],t=document.createElement("div");t.className="story-nav-pills",ae.forEach((d,o)=>{const a=document.createElement("button");a.className=`story-nav-btn ${o===V?"active":""}`,a.textContent=`Historie ${o+1}`,a.onclick=()=>{V=o,xe()},t.appendChild(a)}),C.appendChild(t);const n=document.createElement("h2");n.style.fontSize="1.8rem",n.style.marginBottom="0.4rem",n.style.textAlign="center",n.textContent=e.title,C.appendChild(n);const l=document.createElement("p");l.style.color="#94a3b8",l.style.textAlign="center",l.style.marginBottom="1.8rem",l.textContent="Vælg det rigtige verbum for at bygge historien:",C.appendChild(l);const s=document.createElement("div");e.steps.forEach((d,o)=>{const a=document.createElement("div");a.className=`story-step-card ${o===0?"active-step":""}`,a.id=`klasse-step-${o}`,o>0&&(a.style.opacity="0.35",a.style.pointerEvents="none");const m=document.createElement("h4");m.style.marginBottom="0.6rem",m.innerHTML=F(d.q),I(m),a.appendChild(m);const v=document.createElement("div");v.className="story-options-row";const g=document.createElement("div");M(d.options).forEach(c=>{const p=document.createElement("button");p.className="story-opt-btn",p.textContent=c.text,p.onclick=()=>{if(c.correct){p.classList.add("correct"),g.innerHTML=`<div style="color: #4ade80; font-weight: 700; margin-top: 0.6rem;">${b(i("verber_correct"))}</div>`,v.querySelectorAll(".story-opt-btn").forEach(u=>u.style.pointerEvents="none");const x=s.querySelector(`#klasse-step-${o+1}`);if(x)x.style.opacity="1",x.style.pointerEvents="auto",x.classList.add("active-step");else{const u=C.querySelector("#klasse-story-complete");u&&(u.style.display="block")}}else p.classList.add("wrong"),g.innerHTML=`<div style="color: #f87171; font-weight: 700; margin-top: 0.6rem;">${b(i("verber_wrong"))}</div>`,setTimeout(()=>p.classList.remove("wrong"),700)},v.appendChild(p)}),a.appendChild(v),a.appendChild(g),s.appendChild(a)}),C.appendChild(s);const r=document.createElement("div");r.id="klasse-story-complete",r.className="story-explanation-box",r.style.display="none",r.innerHTML=`
            <div style="font-size: 1.25rem; font-weight: 800; margin-bottom: 0.5rem; color: #4ade80;">
                ${b(i("verber_story_complete"))}
            </div>
            <button class="mission-next-btn" id="next-klasse-story-btn">
                ${V<ae.length-1?b(i("verber_next_story")):b(i("verber_restart"))}
            </button>
        `,C.appendChild(r),r.querySelector("#next-klasse-story-btn").onclick=()=>{V=(V+1)%ae.length,xe()}}xe(),oe.appendChild(C),z.appendChild(oe);const se=document.createElement("div");se.className="verber-panel",se.dataset.panel="tab_synonym_antonym";const ke=[{type:"synonym",word:"at tale",prompt:"Hvilket verbum er et synonym (betyder næsten det samme som):",options:[{text:"at snakke",correct:!0},{text:"at tie stille",correct:!1},{text:"at sove",correct:!1}]},{type:"synonym",word:"at høre",prompt:"Hvilket verbum er et synonym (betyder næsten det samme som):",options:[{text:"at lytte efter",correct:!0},{text:"at råbe højt",correct:!1},{text:"at løbe stærkt",correct:!1}]},{type:"synonym",word:"at mene",prompt:"Hvilket verbum er et synonym (betyder næsten det samme som):",options:[{text:"at synes",correct:!0},{text:"at glemme",correct:!1},{text:"at spise",correct:!1}]},{type:"antonym",word:"at spørge",prompt:"Hvilket verbum er et antonym (det modsatte af):",options:[{text:"at svare",correct:!0},{text:"at gætte",correct:!1},{text:"at råbe",correct:!1}]},{type:"antonym",word:"at huske",prompt:"Hvilket verbum er et antonym (det modsatte af):",options:[{text:"at glemme",correct:!0},{text:"at tænke",correct:!1},{text:"at lære",correct:!1}]},{type:"antonym",word:"at sende",prompt:"Hvilket verbum er et antonym (det modsatte af):",options:[{text:"at modtage (få)",correct:!0},{text:"at gemme",correct:!1},{text:"at kaste",correct:!1}]},{type:"synonym",word:"at forklare",prompt:"Hvilket verbum er et synonym (betyder næsten det samme som):",options:[{text:"at redegøre for / udlægge",correct:!0},{text:"at sove",correct:!1},{text:"at spise",correct:!1}]},{type:"antonym",word:"at huske",prompt:"Hvilket verbum er et antonym (det modsatte af):",options:[{text:"at glemme",correct:!0},{text:"at tænke",correct:!1},{text:"at smile",correct:!1}]},{type:"synonym",word:"at tænke",prompt:"Hvilket verbum er et synonym (betyder næsten det samme som):",options:[{text:"at overveje / reflektere",correct:!0},{text:"at løbe",correct:!1},{text:"at male",correct:!1}]},{type:"antonym",word:"at spørge",prompt:"Hvilket verbum er et antonym (det modsatte af):",options:[{text:"at svare",correct:!0},{text:"at kigge",correct:!1},{text:"at råbe",correct:!1}]},{type:"synonym",word:"at bruge",prompt:"Hvilket verbum er et synonym (betyder næsten det samme som):",options:[{text:"at anvende / benytte",correct:!0},{text:"at miste",correct:!1},{text:"at synge",correct:!1}]},{type:"antonym",word:"at forstå",prompt:"Hvilket verbum er et antonym (det modsatte af):",options:[{text:"at misforstå",correct:!0},{text:"at vide",correct:!1},{text:"at høre",correct:!1}]}];let ie=0;const _=document.createElement("div");_.className="synonym-card";function $e(){_.innerHTML="";const e=ke[ie],t=A(),n=t!=="da"?qe(e.prompt,t):"",l=e.type==="synonym",s=document.createElement("div");s.className=`synonym-type-badge ${l?"badge-type-synonym":"badge-type-antonym"}`,s.textContent=l?"Find synonym (samme betydning)":"Find antonym (modsætning)",_.appendChild(s);const r=document.createElement("div");r.style.color="#cbd5e1",r.style.fontSize="1.1rem",r.style.marginBottom="0.5rem",r.innerHTML=`
            <div>${e.prompt}</div>
            ${n?`<div style="font-size: 0.95rem; color: #fca5a5; font-style: italic; margin-top: 0.25rem;">(${n})</div>`:""}
        `,_.appendChild(r);const d=document.createElement("div");d.className="synonym-target-word",d.innerHTML=`<span>${e.word}</span>`,_.appendChild(d);const o=document.createElement("div");o.className="mission-options-grid";const a=document.createElement("div");a.style.marginTop="1.5rem",M(e.options).forEach(m=>{const v=document.createElement("button");v.className="mission-opt-btn",v.textContent=m.text,v.onclick=()=>{m.correct?(v.classList.add("correct"),o.querySelectorAll(".mission-opt-btn").forEach(g=>g.style.pointerEvents="none"),a.innerHTML=`
                        <div style="color: #4ade80; font-size: 1.25rem; font-weight: 800; margin-bottom: 0.8rem;">
                            ${b(i("verber_correct"))}
                        </div>
                        <button class="mission-next-btn" id="next-klasse-synonym-btn">
                            ${ie<ke.length-1?b(i("verber_next_task")):b(i("verber_restart"))}
                        </button>
                    `,a.querySelector("#next-klasse-synonym-btn").onclick=()=>{ie=(ie+1)%ke.length,$e()}):(v.classList.add("wrong"),a.innerHTML=`
                        <div style="color: #f87171; font-size: 1.1rem; font-weight: 700;">
                            ${b(i("verber_wrong"))}
                        </div>
                    `,setTimeout(()=>v.classList.remove("wrong"),700))},o.appendChild(v)}),_.appendChild(o),_.appendChild(a)}$e(),se.appendChild(_),z.appendChild(se);const le=document.createElement("div");le.className="verber-panel",le.dataset.panel="tab_saetning";const R=document.createElement("div");R.className="sentence-builder-card";const de=document.createElement("div");de.className="sb-sub-nav";const D=document.createElement("button");D.className="sb-sub-btn active",D.innerHTML="1. Udforsk og byg selv";const K=document.createElement("button");K.className="sb-sub-btn",K.innerHTML="2. Opgave og puslespil",de.appendChild(D),de.appendChild(K),R.appendChild(de);const N=document.createElement("div");N.className="sb-free-container";const y=document.createElement("div");y.className="sb-challenge-container",y.style.display="none",R.appendChild(N),R.appendChild(y),D.onclick=()=>{D.classList.add("active"),K.classList.remove("active"),N.style.display="block",y.style.display="none"},K.onclick=()=>{K.classList.add("active"),D.classList.remove("active"),N.style.display="none",y.style.display="block"};function Be(){const e=A(),t=Ve(e),n=E(0,e),l=E(1,e),s=E(2,e),r=E(3,e);N.innerHTML=`
            <div style="text-align: center; margin-bottom: 1.5rem;">
                <h3 style="font-size: 1.7rem; color: white; margin-bottom: 0.4rem;">Byg dine egne sætninger i klassen og på kontoret</h3>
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
                <div class="grammar-legend-item"><span class="legend-chip chip-substantiv"></span> ${s.danish} <span class="legend-trans">(${s.translation})</span></div>
                <div class="grammar-legend-item"><span class="legend-chip chip-sted"></span> ${r.danish} <span class="legend-trans">(${r.translation})</span></div>
            </div>

            <div id="free-builder-rows-klasse-verb"></div>

            <!-- Live Output Sentence -->
            <div class="sb-live-box">
                <div class="sb-live-label">Din samlede sætning</div>
                <div class="sb-live-sentence" id="free-live-sentence-klasse-verb"></div>
                <button class="sb-listen-btn" id="free-listen-btn-klasse-verb">Hør udtale</button>
            </div>
        `;const d=[{id:"subjekt",rawQuestion:"Hvem taler vi om?",title:`${n.danish} <span class="sb-cat-trans">(${n.translation})</span> – Hvem taler vi om?`,role:`Subjekt (${n.translation})`,catClass:"sb-cat-subjekt",badgeClass:"badge-cat-subjekt",options:["Læreren","Eleven","Kursisten","Kollegaen","Underviseren","Kvinden","Manden","Klassen"]},{id:"verbum",rawQuestion:"Hvad laver personen / dyret?",title:`${l.danish} <span class="sb-cat-trans">(${l.translation})</span> – Hvad laver personen / dyret?`,role:`Verbum (${l.translation})`,catClass:"sb-cat-verbum",badgeClass:"badge-cat-verbum",options:["læser","skriver","forklarer","spørger om","hører","lærer","bruger","sender"]},{id:"objekt",rawQuestion:"Hvilken genstand eller ting?",title:`${s.danish} <span class="sb-cat-trans">(${s.translation})</span> – Hvilken genstand eller ting?`,role:`Objekt (${s.translation})`,catClass:"sb-cat-objekt",badgeClass:"badge-cat-objekt",options:["en lektie","en sætning","en grammatikregel","et nyt ord","en lydfil","dansk","en computer","en vigtig e-mail"]},{id:"sted",rawQuestion:"Hvor i klassen eller på kontoret sker det?",title:`${r.danish} <span class="sb-cat-trans">(${r.translation})</span> – Hvor i klassen eller på kontoret sker det?`,role:`Sted (${r.translation})`,catClass:"sb-cat-sted",badgeClass:"badge-cat-sted",options:["i klassen","på tavlen","i hæftet","på kontoret","ved bordet","i skolen","foran skærmen","i lokalet"]}];let o=["Læreren","forklarer","en grammatikregel","på tavlen"];const a=N.querySelector("#free-builder-rows-klasse-verb"),m=N.querySelector("#free-live-sentence-klasse-verb"),v=N.querySelector("#free-listen-btn-klasse-verb");function g(){m.innerHTML=`
                <span class="grammar-word word-substantiv">${o[0]}</span>
                <span class="grammar-word word-verbum">${o[1]}</span>
                <span class="grammar-word word-substantiv">${o[2]}</span>
                <span class="grammar-word word-sted">${o[3]}</span>.
            `}v.onclick=()=>{w(`${o[0]} ${o[1]} ${o[2]} ${o[3]}`)},d.forEach((c,p)=>{const x=document.createElement("div");x.className=`sb-category-row ${c.catClass}`;const u=e!=="da"?De(c.rawQuestion,e):"";x.innerHTML=`
                <div class="sb-category-header">
                    <div class="sb-category-title" style="display: flex; align-items: center; gap: 0.4rem; flex-wrap: wrap;">
                        <span>${c.title}</span>
                        ${u?`<span class="sb-cat-trans" style="font-size: 0.88rem; opacity: 0.85; font-weight: normal; color: #fca5a5;">(${u})</span>`:""}
                    </div>
                    <span class="sb-category-badge ${c.badgeClass}">${c.role}</span>
                </div>
                <div class="sb-chips-grid"></div>
            `;const S=x.querySelector(".sb-chips-grid");c.options.forEach(f=>{const k=document.createElement("button");k.className=`sb-chip-btn ${o[p]===f?"selected":""}`,k.textContent=f,k.onclick=()=>{o[p]=f,S.querySelectorAll(".sb-chip-btn").forEach(Me=>Me.classList.remove("selected")),k.classList.add("selected"),g(),w(f)},S.appendChild(k)}),a.appendChild(x)}),g()}const U=[{context:"Læreren står foran tavlen og hjælper alle kursisterne med sproget.",subjekt:"Læreren",objekt:"en grammatikregel",sted:"på tavlen",questionPrompt:"Hvad gør læreren med en grammatikregel på tavlen?",correctVerb:"forklarer",distractors:["drikker","sover","koger"],pedagogyNote:"Læreren forklarer reglerne, så kursisterne forstår dem."},{context:"Eleven sidder ved sit bord med en blyant og skal lave sine opgaver.",subjekt:"Eleven",objekt:"en god sætning",sted:"i sit hæfte",questionPrompt:"Hvad gør eleven med en god sætning i sit hæfte?",correctVerb:"skriver",distractors:["hopper","kører","cykler"],pedagogyNote:"Man skriver med en blyant eller kuglepen i et hæfte."},{context:"Kursisten har slået op på side 20 for at forstå dagens tekst.",subjekt:"Kursisten",objekt:"den svære tekst",sted:"i bogen",questionPrompt:"Hvad gør kursisten med den svære tekst i bogen?",correctVerb:"læser",distractors:["steger","vasker","kaster"],pedagogyNote:"Man læser tekster i bøger og aviser med øjnene."},{context:"Der er noget i opgaven, som kursisten ikke forstår, og hånden rækkes op.",subjekt:"Kursisten",objekt:"hjælp til opgaven",sted:"i undervisningen",questionPrompt:"Hvad gør kursisten i forhold til hjælp til opgaven i undervisningen?",correctVerb:"spørger om",distractors:["køber","spiser","åbner"],pedagogyNote:"Man spørger om hjælp, når man er i tvivl."},{context:"Klassen har hovedtelefoner på for at lytte til den danske udtale.",subjekt:"Klassen",objekt:"en lydfil med udtale",sted:"foran computeren",questionPrompt:"Hvad gør klassen med en lydfil med udtale foran computeren?",correctVerb:"hører",distractors:["løber","sidder","deler"],pedagogyNote:"Man hører lydfiler og samtaler med ørerne."},{context:"Kursisterne øver sig flittigt hver dag for at bestå prøven.",subjekt:"Kursisterne",objekt:"mange nye ord",sted:"i sprogskolen",questionPrompt:"Hvad gør kursisterne med mange nye ord i sprogskolen?",correctVerb:"lærer",distractors:["taber","glemmer","slukker"],pedagogyNote:"Når man træner og øver sig, lærer man et nyt sprog."},{context:"Medarbejderen tænder for sin bærbare for at skrive dagens rapport.",subjekt:"Kollegaen",objekt:"en bærbar computer",sted:"på kontoret",questionPrompt:"Hvad gør kollegaen med en bærbar computer på kontoret?",correctVerb:"bruger",distractors:["drikker","koger","spiller"],pedagogyNote:"Man bruger et redskab eller en computer til arbejdet."},{context:"Rapporten er færdig, og chefen skal modtage den med det samme.",subjekt:"Kollegaen",objekt:"en vigtig e-mail",sted:"til chefen",questionPrompt:"Hvad gør kollegaen med en vigtig e-mail til chefen?",correctVerb:"sender",distractors:["spiser","kaster","falder"],pedagogyNote:"Man sender breve, beskeder og e-mails til andre."}];let T=0;const Le=new Set;function he(){y.innerHTML="";const e=U[T],t=document.createElement("div");t.className="sb-task-header";const n=document.createElement("div");n.innerHTML=`
            <div style="font-size: 0.85rem; color: #f87171; font-weight: 800; text-transform: uppercase;">
                Udfordring ${T+1} af ${U.length}
            </div>
            <h3 style="font-size: 1.5rem; color: white; margin: 0.2rem 0;">Find handlingen og saml puslespillet</h3>
        `,t.appendChild(n);const l=document.createElement("div");l.className="sb-task-pills",U.forEach((S,f)=>{const k=document.createElement("div");k.className=`sb-task-pill ${f===T?"active":""} ${Le.has(f)?"done":""}`,k.textContent=f+1,k.onclick=()=>{T=f,he()},l.appendChild(k)}),t.appendChild(l),y.appendChild(t);const s=A(),r=E(0,s),d=E(1,s),o=E(2,s),a=E(3,s),m=s!=="da"?Ke(e.context,s):"",v=s!=="da"?Pe(e.questionPrompt,s):"",g=document.createElement("div");g.className="sb-context-card",g.innerHTML=`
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
                    <span class="sb-chip-role">${o.danish} <span class="chip-trans">(${o.translation})</span></span>
                    <span>${F(e.objekt)}</span>
                </div>
                <div class="sb-context-chip sted">
                    <span class="sb-chip-role">${a.danish} <span class="chip-trans">(${a.translation})</span></span>
                    <span>${F(e.sted)}</span>
                </div>
            </div>
        `,I(g),y.appendChild(g);const c=document.createElement("div");c.className="sb-question-box",c.innerHTML=`
            <div style="font-size: 0.92rem; color: #f87171; font-weight: 800; text-transform: uppercase; margin-bottom: 0.35rem; letter-spacing: 0.5px;">
                Spørgsmål 2: ${d.danish} <span style="opacity: 0.85; font-weight: 600; text-transform: none;">(${d.translation})</span> – Handlingen
            </div>
            <div class="sb-question-text">
                ${F(e.questionPrompt)}
                ${v?`<div style="font-size: 0.92rem; opacity: 0.88; font-weight: normal; margin-top: 0.25rem; color: #fca5a5; font-style: italic;">(${v})</div>`:""}
            </div>
        `,I(c),y.appendChild(c);const p=document.createElement("div");p.className="sb-options-grid";const x=M([e.correctVerb,...e.distractors]),u=document.createElement("div");u.className="sb-puzzle-section",u.style.display="none",x.forEach(S=>{const f=document.createElement("button");f.className="sb-option-btn",f.textContent=S,f.onclick=()=>{f.classList.contains("correct")||(S===e.correctVerb?(f.classList.add("correct"),p.querySelectorAll(".sb-option-btn").forEach(k=>{k!==f&&(k.style.opacity="0.4"),k.style.pointerEvents="none"}),w(S),Se(u,e),u.style.display="block",u.scrollIntoView({behavior:"smooth",block:"nearest"})):(f.classList.add("incorrect"),w("Nej, prøv igen"),setTimeout(()=>f.classList.remove("incorrect"),600)))},p.appendChild(f)}),y.appendChild(p),y.appendChild(u)}function Se(e,t){const n=A();e.innerHTML=`
            <div class="sb-puzzle-title">Trin 2: Puslespillet – saml hele sætningen!
            </div>
            <div class="sb-puzzle-desc">
                Klik på brikkerne i den rigtige danske ordstilling: <strong>1. Hvem ➔ 2. Handling (V2) ➔ 3. Hvilken ting ➔ 4. Hvor</strong>.
            </div>

            <!-- 4 Slots -->
            <div class="sb-puzzle-slots" id="klasse-puzzle-slots-verb">
                <div class="sb-puzzle-slot slot-0" data-idx="0">
                    ${Q(0,n)}
                </div>
                <div class="sb-puzzle-slot slot-1" data-idx="1">
                    ${Q(1,n,"[Verbum - V2]")}
                </div>
                <div class="sb-puzzle-slot slot-2" data-idx="2">
                    ${Q(2,n)}
                </div>
                <div class="sb-puzzle-slot slot-3" data-idx="3">
                    ${Q(3,n)}
                </div>
            </div>

            <!-- Bank of chips -->
            <div class="sb-puzzle-bank" id="klasse-puzzle-bank-verb"></div>

            <!-- Feedback -->
            <div class="sb-feedback-box" id="klasse-puzzle-feedback-verb"></div>
        `;const l=[t.subjekt,t.correctVerb,t.objekt,t.sted],s=M(l);let r=[null,null,null,null];const d=e.querySelector("#klasse-puzzle-slots-verb"),o=e.querySelector("#klasse-puzzle-bank-verb"),a=e.querySelector("#klasse-puzzle-feedback-verb");function m(){d.querySelectorAll(".sb-puzzle-slot").forEach((c,p)=>{const x=r[p],u=E(p,n,p===1?"[Verbum - V2]":null);x?(c.className=`sb-puzzle-slot filled slot-${p}`,c.innerHTML=Ie(x,u.role),c.onclick=()=>{r[p]=null,m()}):(c.className=`sb-puzzle-slot slot-${p}`,c.innerHTML=Q(p,n,p===1?"[Verbum - V2]":null),c.onclick=null)}),o.innerHTML="";const g={};r.filter(Boolean).forEach(c=>g[c]=(g[c]||0)+1),s.forEach(c=>{const p=document.createElement("button");p.className="sb-puzzle-chip",p.textContent=c,(g[c]||0)>0?(p.classList.add("placed"),g[c]--):p.onclick=()=>{const u=r.indexOf(null);u!==-1&&(r[u]=c,w(c),m())},o.appendChild(p)}),r.includes(null)?a.innerHTML="":v()}function v(){const g=r.every((p,x)=>p===l[x]),c=`${r[0]} ${r[1]} ${r[2]} ${r[3]}.`;g?(Le.add(T),w(c),a.innerHTML=`
                    <div class="sb-feedback-msg success">
                        ${b(i("verber_sb_success"))} "<strong>${c}</strong>" ✓
                    </div>
                    <div style="color: #94a3b8; font-size: 0.95rem; margin-bottom: 0.8rem;">
                        ${t.pedagogyNote}
                    </div>
                    <div class="sb-action-row">
                        <button class="sb-listen-btn" id="klasse-listen-full-verb">Hør sætningen igen</button>
                        <button class="sb-action-btn" id="klasse-next-btn-verb">
                            ${T<U.length-1?b(i("verber_next_task")):b(i("verber_restart"))}
                        </button>
                    </div>
                `,a.querySelector("#klasse-listen-full-verb").onclick=()=>w(c),a.querySelector("#klasse-next-btn-verb").onclick=()=>{T=(T+1)%U.length,he()}):(a.innerHTML=`
                    <div class="sb-feedback-msg error">
                        ${i("verber_sb_order_error")}
                    </div>
                    <div style="color: #94a3b8; font-size: 0.95rem; margin-bottom: 0.6rem;">
                        ${i("verber_sb_order_reminder")}
                    </div>
                    <button class="sb-action-btn" id="klasse-retry-btn-verb" style="background: #475569;">
                        ${i("verber_sb_reset")}
                    </button>
                `,a.querySelector("#klasse-retry-btn-verb").onclick=()=>{r=[null,null,null,null],m()})}m()}Be(),he(),le.appendChild(R),z.appendChild(le);const ce=document.createElement("div");ce.className="verber-panel",ce.dataset.panel="tab_tid_boejning";const pe=[{marker:"I går",hint:"peger på fortiden ➔ Datid",sentenceBefore:"I går",sentenceAfter:"læreren den svære grammatikregel en gang til.",baseVerb:"at forklare",options:[{text:"forklarede",form:"Datid",correct:!0},{text:"forklarer",form:"Nutid",correct:!1}],explanation:'"I går" viser, at handlingen skete i fortiden, så verbet skal stå i datid (forklarede).'},{marker:"Lige nu",hint:"peger på nutiden ➔ Nutid",sentenceBefore:"Lige nu",sentenceAfter:"kursisterne dansk sammen i gruppen.",baseVerb:"at tale",options:[{text:"taler",form:"Nutid",correct:!0},{text:"talte",form:"Datid",correct:!1}],explanation:'"Lige nu" viser, at handlingen sker i dette øjeblik, så verbet skal stå i nutid (taler).'},{marker:"I morges",hint:"peger på fortiden ➔ Datid",sentenceBefore:"I morges",sentenceAfter:"eleven sit penalhus derhjemme på bordet.",baseVerb:"at glemme",options:[{text:"glemte",form:"Datid",correct:!0},{text:"glemmer",form:"Nutid",correct:!1}],explanation:'"I morges" viser, at handlingen skete tidligere (fortid), så verbet skal stå i datid (glemte).'},{marker:"Hver dag",hint:"peger på en vane / nutid ➔ Nutid",sentenceBefore:"Hver dag",sentenceAfter:"de mange nye danske ord i skolen.",baseVerb:"at lære",options:[{text:"lærer",form:"Nutid",correct:!0},{text:"lærte",form:"Datid",correct:!1}],explanation:'"Hver dag" viser en gentagen vane i nutid, så verbet skal stå i nutid (lærer).'},{marker:"Sidste mandag",hint:"peger på fortiden ➔ Datid",sentenceBefore:"Sidste mandag",sentenceAfter:"kollegaen en vigtig e-mail til chefen.",baseVerb:"at sende",options:[{text:"sendte",form:"Datid",correct:!0},{text:"sender",form:"Nutid",correct:!1}],explanation:'"Sidste mandag" viser en afsluttet handling i fortiden, så verbet skal stå i datid (sendte).'},{marker:"Nu",sentenceBefore:"Nu",sentenceAfter:"alle i klassen heldigvis lektien rigtig godt.",baseVerb:"at forstå",options:[{text:"forstår",form:"Nutid",correct:!0},{text:"forstod",form:"Datid",correct:!1}],explanation:'"Nu" angiver nutid, så verbet skal stå i nutid (forstår).'},{marker:"I går aftes",sentenceBefore:"I går aftes",sentenceAfter:"hun tre kapitler i lærebogen før sengetid.",baseVerb:"at læse",options:[{text:"læste",form:"Datid",correct:!0},{text:"læser",form:"Nutid",correct:!1}],explanation:'"I går aftes" peger på fortiden, så verbet skal stå i datid (læste).'},{marker:"Lige nu",sentenceBefore:"Lige nu",sentenceAfter:"kursisterne flittigt på deres fælles projekt.",baseVerb:"at arbejde",options:[{text:"arbejder",form:"Nutid",correct:!0},{text:"arbejdede",form:"Datid",correct:!1}],explanation:'"Lige nu" angiver nutid, så verbet skal stå i nutid (arbejder).'},{marker:"I sidste uge",sentenceBefore:"I sidste uge",sentenceAfter:"vi et helt nyt emne om det danske arbejdsmarked.",baseVerb:"at lære",options:[{text:"lærte",form:"Datid",correct:!0},{text:"lærer",form:"Nutid",correct:!1}],explanation:'"I sidste uge" angiver fortid, så verbet skal stå i datid (lærte).'},{marker:"Hver dag",sentenceBefore:"Hver dag",sentenceAfter:"læreren nye nyttige ord på tavlen.",baseVerb:"at skrive",options:[{text:"skriver",form:"Nutid",correct:!0},{text:"skrev",form:"Datid",correct:!1}],explanation:'"Hver dag" viser en vane i nutid, så verbet skal stå i nutid (skriver).'},{marker:"I morges",sentenceBefore:"I morges",sentenceAfter:"eleven et klogt spørgsmål til læreren.",baseVerb:"at stille",options:[{text:"stillede",form:"Datid",correct:!0},{text:"stiller",form:"Nutid",correct:!1}],explanation:'"I morges" peger på fortid, så verbet skal stå i datid (stillede).'},{marker:"I dette øjeblik",sentenceBefore:"I dette øjeblik",sentenceAfter:"kursisten grundigt over svaret.",baseVerb:"at tænke",options:[{text:"tænker",form:"Nutid",correct:!0},{text:"tænkte",form:"Datid",correct:!1}],explanation:'"I dette øjeblik" angiver nutid, så verbet skal stå i nutid (tænker).'}];let P=0;const H=document.createElement("div");H.className="exercise-card";function je(){H.innerHTML="";const e=pe[P],t=document.createElement("div");t.className="time-marker-badge",t.textContent=`Opgave ${P+1} af ${pe.length} • Tidsmarkør: "${e.marker}"`,H.appendChild(t);const n=document.createElement("h3");n.style.fontSize="1.35rem",n.style.color="#f8fafc",n.style.margin="0.5rem 0 0.8rem",n.textContent=`Vælg den rigtige form af ${e.baseVerb}:`,H.appendChild(n);const l=document.createElement("div");if(l.className="time-sentence-box",l.innerHTML=`<mark>${e.sentenceBefore}</mark> ________ ${e.sentenceAfter} <span style="color: #94a3b8; font-size: 1.05rem;">(${e.baseVerb})</span>`,H.appendChild(l),P<5&&e.hint){const d=document.createElement("div");d.style.color="#cbd5e1",d.style.fontSize="0.95rem",d.style.fontWeight="600",d.style.marginBottom="1rem",d.textContent=`Hint: "${e.marker}" ${e.hint}`,H.appendChild(d)}const s=document.createElement("div");s.className="time-options-grid";const r=document.createElement("div");r.style.marginTop="1.2rem",M(e.options).forEach(d=>{const o=document.createElement("button");o.className="time-opt-btn",o.innerHTML=`
                <span>${d.text}</span>
                <span class="form-label">${d.form}</span>
            `,o.onclick=()=>{d.correct?(o.classList.add("correct"),s.querySelectorAll(".time-opt-btn").forEach(a=>a.style.pointerEvents="none"),l.innerHTML=`<mark>${e.sentenceBefore}</mark> <strong style="color: #4ade80; text-decoration: underline;">${d.text}</strong> ${e.sentenceAfter}`,r.innerHTML=`
                        <div style="color: #4ade80; font-size: 1.25rem; font-weight: 800; margin-bottom: 0.5rem;">
                            ${b(i("verber_correct"))}
                        </div>
                        <div style="color: #94a3b8; font-size: 1rem; margin-bottom: 1rem;">
                            ${e.explanation}
                        </div>
                        <button class="mission-next-btn" id="next-tid-klasse-btn">
                            ${P<pe.length-1?b(i("verber_next_task")):b(i("verber_restart"))}
                        </button>
                    `,r.querySelector("#next-tid-klasse-btn").onclick=()=>{P=(P+1)%pe.length,je()}):(o.classList.add("wrong"),r.innerHTML=`
                        <div style="color: #f87171; font-size: 1.1rem; font-weight: 700;">
                            ${b(i("verber_wrong"))}
                        </div>
                        <div style="color: #94a3b8; font-size: 0.95rem; margin-top: 0.3rem;">
                            ${i("verber_tid_marker_hint",{marker:e.marker})}
                        </div>
                    `,setTimeout(()=>o.classList.remove("wrong"),700))},s.appendChild(o)}),H.appendChild(s),H.appendChild(r)}je(),ce.appendChild(H),z.appendChild(ce);const Ae=h&&(h.subPath||h.activeTab||h.tab)||"tab_vrimmel";Ce(Ae),Y.appendChild($)}export{Re as renderVerberKlasseView};
