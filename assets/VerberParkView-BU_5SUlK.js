import{h as i,g as A,v as Be,x as Me,y as De,z as Ve,A as Pe,B as Ie}from"./translations-bundle-DDsdKZFE.js";import{f as H,e as Y}from"./index-wakKy1ft.js";import{s as q}from"./shuffle-X2-kEKJo.js";import{g as E,r as U,a as Ye}from"./puzzle_slot_hints-B2G9Mb5z.js";function b(O){return O?O.replace(/[\p{Extended_Pictographic}\uFE0F]/gu,"").trim():""}function Re(O,ye,h={}){O.innerHTML="",document.body&&document.body.removeAttribute("data-verb-nuance"),document.documentElement&&document.documentElement.removeAttribute("data-verb-nuance");const $=document.createElement("div");$.className="view-container verber-vrimmel-view";const be=document.createElement("div");be.className="top-bar";const W=document.createElement("button");if(W.className="back-btn",W.innerHTML=`← ${i("back")}`,W.onclick=()=>ye("top100_verber"),be.appendChild(W),$.appendChild(be),h&&h.returnView){const e=document.createElement("div");e.className="verb-return-nav-banner";const r=h.targetVerb?h.targetVerb.replace(/^at\s+/,""):"",n=r?`Du undersøger verbet: "at ${r}"`:"Velkommen til Verbumfladen";e.innerHTML=`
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
        `,e.querySelector("#vrn-back-to-substantiv").onclick=()=>{ye(h.returnView,{activeTab:h.returnTab||"tab_vrimmel"})},$.appendChild(e)}function w(e){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const r=new SpeechSynthesisUtterance(e);r.lang="da-DK",r.rate=.9,window.speechSynthesis.speak(r)}const we=document.createElement("style");we.textContent=`        :root {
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
        <h1>${b(i("top100_verber_scene4_title"))}</h1>
        <p>${i("top100_verber_scene4_desc")}</p>
    `,$.appendChild(me);const J=document.createElement("div");J.className="verber-tabs";const _e=[{id:"tab_vrimmel",label:i("verber_tab_1")},{id:"tab_detektiv",label:i("verber_tab_2")},{id:"tab_handlinger",label:i("verber_tab_3")},{id:"tab_historie",label:i("verber_tab_4")},{id:"tab_synonym_antonym",label:i("verber_tab_5")},{id:"tab_saetning",label:i("verber_tab_6")},{id:"tab_tid_boejning",label:i("verber_tab_7")}];let ze="tab_vrimmel";_e.forEach(e=>{const r=document.createElement("button");r.className=`verber-tab-btn ${e.id===ze?"active":""}`,r.dataset.tab=e.id,r.innerHTML=b(e.label),r.onclick=()=>Ce(e.id),J.appendChild(r)}),$.appendChild(J);const z=document.createElement("div");$.appendChild(z);function Ce(e){ze=e;const r=A();history.pushState(null,"","#/"+r+"/verber_park/"+e),J.querySelectorAll(".verber-tab-btn").forEach(n=>{n.classList.toggle("active",n.dataset.tab===e)}),z.querySelectorAll(".verber-panel").forEach(n=>{n.classList.toggle("active",n.dataset.panel===e)})}const Te=[{word:"at løbe",nutid:"løber",datid:"løb",x:78,y:65,sentence:"Løberen løber hurtigt forbi bænken."},{word:"at spille",nutid:"spiller",datid:"spillede",x:82,y:60,sentence:"Børnene spiller bold på plænen."},{word:"at vinde",nutid:"vinder",datid:"vandt",x:85,y:58,sentence:"Holdet vinder fodboldkampen!"},{word:"at tabe",nutid:"taber",datid:"tabte",x:80,y:70,sentence:"Pigen taber bolden på græsset."},{word:"at kaste",nutid:"kaster",datid:"kastede",x:86,y:50,sentence:"Drengen kaster en pind til sin hund."},{word:"at gribe",nutid:"griber",datid:"greb",x:88,y:55,sentence:"Hunden griber pinden i luften."},{word:"at nyde",nutid:"nyder",datid:"nød",x:26,y:60,sentence:"Gæsterne nyder den dejlige formiddag."},{word:"at føle",nutid:"føler",datid:"følte",x:48,y:50,sentence:"Hun føler varmen fra solen."},{word:"at mærke",nutid:"mærker",datid:"mærkede",x:46,y:60,sentence:"Han mærker den bløde vind."},{word:"at skinne",nutid:"skinner",datid:"skinnede",x:50,y:10,sentence:"Solen skinner fra en skyfri himmel."},{word:"at vokse",nutid:"vokser",datid:"voksede",x:62,y:35,sentence:"Træerne vokser sig store og grønne."},{word:"at leve",nutid:"lever",datid:"levede",x:50,y:25,sentence:"Fuglene lever frit i træerne."},{word:"at elske",nutid:"elsker",datid:"elskede",x:38,y:58,sentence:"De elsker at gå ture i den smukke park."},{word:"at ønske",nutid:"ønsker",datid:"ønskede",x:28,y:50,sentence:"Hun ønsker sig en dejlig sommer."},{word:"at prøve",nutid:"prøver",datid:"prøvede",x:22,y:72,sentence:"Hun prøver en ny rute gennem parken."},{word:"at opleve",nutid:"oplever",datid:"oplevede",x:55,y:45,sentence:"De oplever den dejlige forårsdag."},{word:"at fortælle",nutid:"fortæller",datid:"fortalte",x:32,y:62,sentence:"Bedstefar fortæller en sjov historie på bænken."},{word:"at tro",nutid:"tror",datid:"troede",x:25,y:55,sentence:"Jeg tror solen skinner hele eftermiddagen."},{word:"at kende",nutid:"kender",datid:"kendte",x:42,y:65,sentence:"De kender hinanden rigtig godt fra kvarteret."},{word:"at ændre",nutid:"ændrer",datid:"ændrede",x:55,y:15,sentence:"Vejret ændrer sig hurtigt over parken."}],K=document.createElement("div");K.className="verber-panel active",K.dataset.panel="tab_vrimmel";const Z=document.createElement("div");Z.className="vrimmel-card";const ge=document.createElement("div");ge.className="radar-control-bar";const G=document.createElement("button");G.className="pure-image-toggle-btn";const Fe=e=>{const r=A()==="en";G.innerHTML=e?`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg><span>${r?"Show markers":"Vis pegefelter"}</span>`:`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg><span>${r?"Hide markers":"Skjul pegefelter"}</span>`};Fe(!1);let X=!1;G.onclick=()=>{X=!X,M.classList.toggle("pure-mode",X),G.classList.toggle("active",X),Fe(X)},ge.appendChild(G),Z.appendChild(ge);const M=document.createElement("div");M.className="vrimmel-stage";const ve=document.createElement("img");ve.src="assets/verber_park_vrimmel.jpg",ve.alt="Parken og caféen vrimlebillede",M.appendChild(ve);const N=document.createElement("div");N.className="hotspot-detail-card",N.style.display="none",Te.forEach(e=>{const r=document.createElement("div");r.className="vrimmel-hotspot",r.style.left=`${e.x}%`,r.style.top=`${e.y}%`,r.textContent="?",r.title=`${e.word} (${e.nutid} / ${e.datid})`,r.onclick=()=>{M.querySelectorAll(".vrimmel-hotspot").forEach(l=>l.classList.remove("active")),r.classList.add("active");const n=A(),d=Be[e.word]?.[n]||(n!=="da"?Be[e.word]?.en:null),s=d?.meaning,t=d?.sentence;N.style.display="flex",N.innerHTML=`
                <div>
                    <span class="badge-verbum">${b(i("verber_badge_verbum"))}</span>
                    <div class="detail-main-word">
                        ${e.word}
                        ${s?`<span style="font-size: 1.1rem; color: #94a3b8; font-weight: 500; margin-left: 0.5rem;">(${s})</span>`:""}
                    </div>
                    <div class="detail-forms">${i("verber_form_nutid")} <strong>${e.nutid}</strong> &nbsp;|&nbsp; ${i("verber_form_datid")} <strong>${e.datid}</strong></div>
                    <div class="detail-sentence">"${H(e.sentence)}"</div>
                    ${t?`<div style="font-size: 0.95rem; color: #94a3b8; font-style: italic; margin-top: 0.2rem;">"${t}"</div>`:""}
                </div>
                <div>
                    <button class="listen-word-btn" id="listen-park-verb-btn">${b(i("verber_listen_word"))}</button>
                </div>
            `,Y(N),N.querySelector("#listen-park-verb-btn").onclick=()=>{w(e.word)},w(e.word)},M.appendChild(r)}),Z.appendChild(M),K.appendChild(Z),K.appendChild(N),z.appendChild(K);const ee=document.createElement("div");ee.className="verber-panel",ee.dataset.panel="tab_detektiv";const ue=[{title:"Mission 1 af 8",cropX:82,cropY:60,question:"Kig på børnene på den grønne græsplæne. Hvad gør de?",options:[{text:"Spiller bold sammen på plænen",correct:!0},{text:"Arbejder på kontor ved en computer",correct:!1},{text:"Køber togbilletter i automaten",correct:!1}]},{title:"Mission 2 af 8",cropX:78,cropY:65,question:"Kig på personen i sportstøjet på stien. Hvad gør personen?",options:[{text:"Løber hurtigt forbi bænken",correct:!0},{text:"Ligger og sover på jorden",correct:!1},{text:"Kører i en rød bus",correct:!1}]},{title:"Mission 3 af 8",cropX:86,cropY:50,question:"Kig på drengen og hunden i det grønne. Hvad gør drengen?",options:[{text:"Kaster en pind til hunden",correct:!0},{text:"Skriver med en kuglepen",correct:!1},{text:"Vasker vinduer med sæbe",correct:!1}]},{title:"Mission 4 af 8",cropX:32,cropY:62,question:"Kig på den ældre mand på bænken. Hvad gør han?",options:[{text:"Fortæller en historie til barnet",correct:!0},{text:"Svømmer i det kolde vand",correct:!1},{text:"Taler i mikrofon på scenen",correct:!1}]},{title:"Mission 5 af 8",cropX:26,cropY:60,question:"Kig på de to personer på picnictæppet i det grønne. Hvad gør de?",options:[{text:"Nyder det gode vejr og den varme sol",correct:!0},{text:"Sover i et mørkt værelse",correct:!1},{text:"Vasker gulv med spand og klud",correct:!1}]},{title:"Mission 6 af 8",cropX:86,cropY:50,question:"Kig på pigen der kaster frisbee over græsplænen. Hvad gør hun?",options:[{text:"Kaster frisbee’en højt op i luften mod sin ven",correct:!0},{text:"Kører i en bus",correct:!1},{text:"Laver mad over bål",correct:!1}]},{title:"Mission 7 af 8",cropX:88,cropY:55,question:"Kig på drengen der strækker armene ud for at fange bolden. Hvad gør han?",options:[{text:"Griber bolden sikkert i luften",correct:!0},{text:"Læser en tyk avis",correct:!1},{text:"Svømmer over søen",correct:!1}]},{title:"Mission 8 af 8",cropX:46,cropY:60,question:"Kig på vandreren der standser op på stien. Hvad mærker han?",options:[{text:"Føler og mærker den milde forårsvind",correct:!0},{text:"Tænder en radiator",correct:!1},{text:"Kører på elektrisk løbehjul",correct:!1}]}];let re=0;const j=document.createElement("div");j.className="exercise-card";function He(){j.innerHTML="";const e=ue[re],r=document.createElement("div");r.className="mission-badge",r.textContent=`${e.title} • Visuel detektiv`,j.appendChild(r);const n=document.createElement("div");n.className="detective-zoom-frame",n.style.backgroundImage="url('assets/verber_park_vrimmel.jpg')",n.style.backgroundPosition=`${e.cropX}% ${e.cropY}%`,n.innerHTML='<div class="zoom-crosshair-badge">Fokus på handlingen</div>',j.appendChild(n);const d=document.createElement("div");d.className="mission-clue-box",d.innerHTML=H(e.question),Y(d),j.appendChild(d);const s=document.createElement("div");s.className="mission-options-grid";const t=document.createElement("div");t.style.marginTop="1.5rem",q(e.options).forEach(l=>{const o=document.createElement("button");o.className="mission-opt-btn",o.textContent=l.text,o.onclick=()=>{l.correct?(o.classList.add("correct"),s.querySelectorAll(".mission-opt-btn").forEach(a=>a.style.pointerEvents="none"),t.innerHTML=`
                        <div style="color: #4ade80; font-size: 1.25rem; font-weight: 800; margin-bottom: 0.8rem;">
                            ${b(i("verber_correct"))}
                        </div>
                        <button class="mission-next-btn" id="next-visual-park-btn">
                            ${re<ue.length-1?b(i("verber_next_mission")):b(i("verber_restart"))}
                        </button>
                    `,t.querySelector("#next-visual-park-btn").onclick=()=>{re=(re+1)%ue.length,He()}):(o.classList.add("wrong"),t.innerHTML=`
                        <div style="color: #f87171; font-size: 1.1rem; font-weight: 700;">
                            ${b(i("verber_wrong"))}
                        </div>
                    `,setTimeout(()=>o.classList.remove("wrong"),700))},s.appendChild(o)}),j.appendChild(s),j.appendChild(t)}He(),ee.appendChild(j),z.appendChild(ee);const te=document.createElement("div");te.className="verber-panel",te.dataset.panel="tab_handlinger";const fe=[{title:"Opgave 1 af 10: Sanser og oplevelser i parken",prompt:"Find 3 handlinger, der udtrykker sanser og følelser i naturen:",targetCount:3,options:[{text:"at nyde",correct:!0},{text:"at betale penge",correct:!1},{text:"at føle",correct:!0},{text:"at lukke dør",correct:!1},{text:"at mærke",correct:!0},{text:"at købe billet",correct:!1}]},{title:"Opgave 2 af 10: Sport og bevægelse på plænen",prompt:"Find 3 handlinger, man gør under boldspil og sport i parken:",targetCount:3,options:[{text:"at sove",correct:!1},{text:"at spille",correct:!0},{text:"at løbe",correct:!0},{text:"at skrive lektier",correct:!1},{text:"at vinde",correct:!0},{text:"at vaske op",correct:!1}]},{title:"Opgave 3 af 10: Leg med bold og hund",prompt:"Find 3 handlinger, man gør når man kaster og leger i parken:",targetCount:3,options:[{text:"at kaste",correct:!0},{text:"at gribe",correct:!0},{text:"at tabe",correct:!0},{text:"at køre tog",correct:!1},{text:"at taste kode",correct:!1},{text:"at reparere cykel",correct:!1}]},{title:"Opgave 4 af 10: Sport og konkurrence",prompt:"Find 3 handlinger, der har med spil og konkurrence at gøre:",targetCount:3,options:[{text:"at spille fodbold",correct:!0},{text:"at vinde en pokal",correct:!0},{text:"at sove",correct:!1},{text:"at tabe en kamp",correct:!0},{text:"at bage boller",correct:!1},{text:"at spise kage",correct:!1}]},{title:"Opgave 5 af 10: Boldleg og motorik",prompt:"Find 3 handlinger, man typisk udfører med en bold:",targetCount:3,options:[{text:"at kaste bolden",correct:!0},{text:"at sove i sengen",correct:!1},{text:"at gribe den med handsken",correct:!0},{text:"at sparke med foden",correct:!0},{text:"at male med pensel",correct:!1},{text:"at synge opera",correct:!1}]},{title:"Opgave 6 af 10: Følelser og velvære i det fri",prompt:"Find 3 handlinger, der beskriver følelser og nydelse:",targetCount:3,options:[{text:"at nyde solen",correct:!0},{text:"at cykle på gaden",correct:!1},{text:"at føle glæde",correct:!0},{text:"at skrive e-mails",correct:!1},{text:"at mærke den friske luft",correct:!0},{text:"at tænde en pære",correct:!1}]},{title:"Opgave 7 af 10: Naturens egne processer",prompt:"Find 3 handlinger, der sker i naturen helt af sig selv:",targetCount:3,options:[{text:"at skinne fra himlen",correct:!0},{text:"at køre bil",correct:!1},{text:"at vokse sig stor",correct:!0},{text:"at leve i skoven",correct:!0},{text:"at betale med kort",correct:!1},{text:"at stege kød",correct:!1}]},{title:"Opgave 8 af 10: Håb, ønsker og kærlighed",prompt:"Find 3 handlinger, der handler om hjertet og drømme:",targetCount:3,options:[{text:"at elske naturen",correct:!0},{text:"at svømme over søen",correct:!1},{text:"at ønske sig fred",correct:!0},{text:"at tro på det bedste",correct:!0},{text:"at koge kartofler",correct:!1},{text:"at vaske vinduer",correct:!1}]},{title:"Opgave 9 af 10: Motion og træning i parken",prompt:"Find 3 handlinger, man gør for at få motion i parken:",targetCount:3,options:[{text:"at løbe en tur",correct:!0},{text:"at prøve en ny øvelse",correct:!0},{text:"at sove på bænken",correct:!1},{text:"at strække kroppen ud",correct:!0},{text:"at spise fastfood",correct:!1},{text:"at råbe højt",correct:!1}]},{title:"Opgave 10 af 10: Samtaler og historiefortælling",prompt:"Find 3 handlinger, to venner gør sammen på bænken:",targetCount:3,options:[{text:"at fortælle historier",correct:!0},{text:"at klatre i en lygtepæl",correct:!1},{text:"at lytte opmærksomt",correct:!0},{text:"at smile til hinanden",correct:!0},{text:"at bage kringle",correct:!1},{text:"at svømme i fontænen",correct:!1}]}];let ne=0;const L=document.createElement("div");L.className="exercise-card";function Ee(){L.innerHTML="";const e=fe[ne];let r=0;const n=document.createElement("div");n.className="mission-badge",n.textContent=e.title,L.appendChild(n);const d=document.createElement("div");d.className="mission-clue-box",d.innerHTML=H(e.prompt),Y(d),L.appendChild(d);const s=document.createElement("div");s.className="context-progress-pill",s.textContent=`Fundet: 0 af ${e.targetCount}`,L.appendChild(s);const t=document.createElement("div");t.className="context-chips-grid";const l=document.createElement("div");l.style.marginTop="1.2rem",q(e.options).forEach(o=>{const a=document.createElement("button");a.className="context-chip-btn",a.textContent=o.text,a.onclick=()=>{a.classList.contains("found")||(o.correct?(a.classList.add("found"),r++,s.textContent=`Fundet: ${r} af ${e.targetCount}`,r===e.targetCount&&(t.querySelectorAll(".context-chip-btn").forEach(m=>{m.classList.contains("found")||(m.style.opacity="0.4")}),l.innerHTML=`
                            <div style="color: #4ade80; font-size: 1.25rem; font-weight: 800; margin-bottom: 0.8rem;">
                                ${b(i("verber_correct"))} Du fandt alle 3 handlinger!
                            </div>
                            <button class="mission-next-btn" id="next-context-park-btn">
                                ${ne<fe.length-1?b(i("verber_next_task")):b(i("verber_restart"))}
                            </button>
                        `,l.querySelector("#next-context-park-btn").onclick=()=>{ne=(ne+1)%fe.length,Ee()})):(a.classList.add("wrong-shake"),l.innerHTML=`
                        <div style="color: #f87171; font-size: 1.05rem; font-weight: 700;">
                            ✗ Ikke i denne situation. Prøv igen!
                        </div>
                    `,setTimeout(()=>a.classList.remove("wrong-shake"),600)))},t.appendChild(a)}),L.appendChild(t),L.appendChild(l)}Ee(),te.appendChild(L),z.appendChild(te);const oe=document.createElement("div");oe.className="verber-panel",oe.dataset.panel="tab_historie";const ae=[{title:"1. Boldspil i parken",steps:[{q:"1. Hvad laver børnene på græsplænen?",options:[{text:"De spiller bold sammen",correct:!0},{text:"De maler græsset blåt",correct:!1},{text:"De sover under bordet",correct:!1}]},{q:"2. Hvad gør Peter med bolden?",options:[{text:"Han kaster bolden til sin ven",correct:!0},{text:"Han svømmer i søen",correct:!1},{text:"Han klatrer op i et træ",correct:!1}]},{q:"3. Hvad sker der i kampen til sidst?",options:[{text:"Vores hold vinder kampen",correct:!0},{text:"Bolden forvandler sig til en fugl",correct:!1},{text:"De løber væk i panik",correct:!1}]}]},{title:"2. Hunden henter pinden",steps:[{q:"1. Hvad kaster drengen hen ad stien?",options:[{text:"Han kaster en lille pind",correct:!0},{text:"Han kaster sine sko væk",correct:!1},{text:"Han kaster en bog i søen",correct:!1}]},{q:"2. Hvad gør hunden i luften?",options:[{text:"Hunden griber pinden med munden",correct:!0},{text:"Hunden læser en avis",correct:!1},{text:"Hunden kører i bil",correct:!1}]},{q:"3. Hvad gør han over for sin hund bagefter?",options:[{text:"Han roser og elsker sin hund",correct:!0},{text:"Han græder og går hjem",correct:!1},{text:"Han gemmer sig i en busk",correct:!1}]}]},{title:"3. En forårsdag i parken",steps:[{q:"1. Hvordan er vejret på himlen?",options:[{text:"Solen skinner fra en skyfri himmel",correct:!0},{text:"Det sner voldsomt",correct:!1},{text:"Månen falder ned",correct:!1}]},{q:"2. Hvad kan de besøgende mærke?",options:[{text:"De mærker den milde forårsvind",correct:!0},{text:"De ser et spøgelse",correct:!1},{text:"De ser en ubåd i græsset",correct:!1}]},{q:"3. Hvad gør folk i det grønne?",options:[{text:"De nyder den dejlige dag",correct:!0},{text:"De sover hele dagen i en seng",correct:!1},{text:"De smider deres penge væk",correct:!1}]}]},{title:"4. En fortælling på bænken",steps:[{q:"1. Hvad gør den gamle bedstefar på bænken?",options:[{text:"Han fortæller en spændende historie",correct:!0},{text:"Han hopper op og ned på bænken",correct:!1},{text:"Han sover i en barnevogn",correct:!1}]},{q:"2. Hvad gør børnene imens?",options:[{text:"De lytter og oplever historien",correct:!0},{text:"De råber og skriger højt",correct:!1},{text:"De kaster deres jakker i søen",correct:!1}]},{q:"3. Hvad ønsker de sig, da historien er slut?",options:[{text:"De ønsker at høre mere",correct:!0},{text:"De løber deres vej i vrede",correct:!1},{text:"De taber deres tasker",correct:!1}]}]},{title:"5. Fodboldkampen på plænen",steps:[{q:"1. Hvad samles de unge for at gøre på den store græsplæne?",options:[{text:"De vil spille en spændende fodboldkamp sammen",correct:!0},{text:"De vil bygge en murstensskorsten",correct:!1},{text:"De vil sove i en hule",correct:!1}]},{q:"2. Hvad gør målmanden, da det afgørende skud sendes afsted?",options:[{text:"Han springer op og griber bolden sikkert i luften",correct:!0},{text:"Han spiser en sandwich",correct:!1},{text:"Han gemmer sig bag et træ",correct:!1}]},{q:"3. Hvad råber holdkammeraterne, da dommeren fløjter af?",options:[{text:"De jubler og fejrer, at de vandt kampen",correct:!0},{text:"De kaster deres sko i søen",correct:!1},{text:"De maler græsset gult",correct:!1}]}]},{title:"6. Solopgang over søen",steps:[{q:"1. Hvad begynder at skinne over trækronerne tidligt om morgenen?",options:[{text:"Morgensolen skinner varmt og gyldent over vandet",correct:!0},{text:"En stor grøn laserkanon",correct:!1},{text:"Et blinkende neonskilt",correct:!1}]},{q:"2. Hvad mærker motionisten, mens han løber på stien?",options:[{text:"Han mærker den rene friske luft fylde lungerne",correct:!0},{text:"Han mærker en tung sten i lommen",correct:!1},{text:"Han mærker at han svæver til månen",correct:!1}]},{q:"3. Hvad nyder han fra bænken ved søbredden bagefter?",options:[{text:"Han nyder den fredelige udsigt og stilheden",correct:!0},{text:"Han lytter til en larmende motorsav",correct:!1},{text:"Han smider sit ur i vandet",correct:!1}]}]},{title:"7. Det lille frø der voksede",steps:[{q:"1. Hvad lægger pigen forsigtigt ned i parkens blomsterbed?",options:[{text:"Hun lægger et lille solsikkefrø i jorden",correct:!0},{text:"Hun lægger en gammel cykelslange",correct:!1},{text:"Hun lægger et stykke kridt",correct:!1}]},{q:"2. Hvad sker der med planten efter regn og solskin?",options:[{text:"Planten vokser sig høj, stærk og flot",correct:!0},{text:"Den bliver til en kaffekande",correct:!1},{text:"Den flyver væk med vinden",correct:!1}]},{q:"3. Hvad oplever forbipasserende, da den springer ud?",options:[{text:"De oplever en smuk blomst, som alle beundrer",correct:!0},{text:"De taber deres briller i græsset",correct:!1},{text:"De klipper blomsten i stykker",correct:!1}]}]},{title:"8. Picnic under de store bøgetræer",steps:[{q:"1. Hvor breder familien det store tæppe ud?",options:[{text:"De breder det ud i skyggen under bøgetræerne",correct:!0},{text:"De lægger det midt på kørebanen",correct:!1},{text:"De hænger det op i en flagstang",correct:!1}]},{q:"2. Hvad deler forældre og børn med hinanden fra kurven?",options:[{text:"De deler frisk frugt, brød og kold saft",correct:!0},{text:"De deler gamle aviser",correct:!1},{text:"De deler grannåle",correct:!1}]},{q:"3. Hvad fortæller bedstefar børnene med et glimt i øjet?",options:[{text:"Han fortæller sjove og spændende historier fra sin barndom",correct:!0},{text:"Han hvisker til en myre",correct:!1},{text:"Han råber ad skyerne",correct:!1}]}]}];let D=0;const C=document.createElement("div");C.className="story-container";function xe(){C.innerHTML="";const e=ae[D],r=document.createElement("div");r.className="story-nav-pills",ae.forEach((l,o)=>{const a=document.createElement("button");a.className=`story-nav-btn ${o===D?"active":""}`,a.textContent=`Historie ${o+1}`,a.onclick=()=>{D=o,xe()},r.appendChild(a)}),C.appendChild(r);const n=document.createElement("h2");n.style.fontSize="1.8rem",n.style.marginBottom="0.4rem",n.style.textAlign="center",n.textContent=e.title,C.appendChild(n);const d=document.createElement("p");d.style.color="#94a3b8",d.style.textAlign="center",d.style.marginBottom="1.8rem",d.textContent="Vælg det rigtige verbum for at bygge historien:",C.appendChild(d);const s=document.createElement("div");e.steps.forEach((l,o)=>{const a=document.createElement("div");a.className=`story-step-card ${o===0?"active-step":""}`,a.id=`park-step-${o}`,o>0&&(a.style.opacity="0.35",a.style.pointerEvents="none");const m=document.createElement("h4");m.style.marginBottom="0.6rem",m.innerHTML=H(l.q),Y(m),a.appendChild(m);const v=document.createElement("div");v.className="story-options-row";const g=document.createElement("div");q(l.options).forEach(c=>{const p=document.createElement("button");p.className="story-opt-btn",p.textContent=c.text,p.onclick=()=>{if(c.correct){p.classList.add("correct"),g.innerHTML=`<div style="color: #4ade80; font-weight: 700; margin-top: 0.6rem;">${b(i("verber_correct"))}</div>`,v.querySelectorAll(".story-opt-btn").forEach(u=>u.style.pointerEvents="none");const x=s.querySelector(`#park-step-${o+1}`);if(x)x.style.opacity="1",x.style.pointerEvents="auto",x.classList.add("active-step");else{const u=C.querySelector("#park-story-complete");u&&(u.style.display="block")}}else p.classList.add("wrong"),g.innerHTML=`<div style="color: #f87171; font-weight: 700; margin-top: 0.6rem;">${b(i("verber_wrong"))}</div>`,setTimeout(()=>p.classList.remove("wrong"),700)},v.appendChild(p)}),a.appendChild(v),a.appendChild(g),s.appendChild(a)}),C.appendChild(s);const t=document.createElement("div");t.id="park-story-complete",t.className="story-explanation-box",t.style.display="none",t.innerHTML=`
            <div style="font-size: 1.25rem; font-weight: 800; margin-bottom: 0.5rem; color: #4ade80;">
                ${b(i("verber_story_complete"))}
            </div>
            <button class="mission-next-btn" id="next-park-story-btn">
                ${D<ae.length-1?b(i("verber_next_story")):b(i("verber_restart"))}
            </button>
        `,C.appendChild(t),t.querySelector("#next-park-story-btn").onclick=()=>{D=(D+1)%ae.length,xe()}}xe(),oe.appendChild(C),z.appendChild(oe);const se=document.createElement("div");se.className="verber-panel",se.dataset.panel="tab_synonym_antonym";const ke=[{type:"synonym",word:"at føle",prompt:"Hvilket verbum er et synonym (betyder næsten det samme som):",options:[{text:"at mærke",correct:!0},{text:"at høre",correct:!1},{text:"at smage",correct:!1}]},{type:"synonym",word:"at prøve",prompt:"Hvilket verbum er et synonym (betyder næsten det samme som):",options:[{text:"at forsøge",correct:!0},{text:"at råbe",correct:!1},{text:"at sove",correct:!1}]},{type:"antonym",word:"at elske",prompt:"Hvilket verbum er et antonym (det modsatte af):",options:[{text:"at hade",correct:!0},{text:"at synge",correct:!1},{text:"at spise",correct:!1}]},{type:"antonym",word:"at vinde",prompt:"Hvilket verbum er et antonym (det modsatte af):",options:[{text:"at tabe",correct:!0},{text:"at prøve",correct:!1},{text:"at score et mål",correct:!1}]},{type:"antonym",word:"at kaste",prompt:"Hvilket verbum er et antonym / modstykke til:",options:[{text:"at gribe",correct:!0},{text:"at gemme",correct:!1},{text:"at se",correct:!1}]},{type:"antonym",word:"at leve",prompt:"Hvilket verbum er et antonym (det modsatte af):",options:[{text:"at dø",correct:!0},{text:"at hvile sig",correct:!1},{text:"at ligge ned",correct:!1}]},{type:"antonym",word:"at vinde",prompt:"Hvilket verbum er et antonym (det modsatte af):",options:[{text:"at tabe",correct:!0},{text:"at spille",correct:!1},{text:"at smile",correct:!1}]},{type:"antonym",word:"at kaste",prompt:"Hvilket verbum er et antonym (det modsatte af):",options:[{text:"at gribe",correct:!0},{text:"at løbe",correct:!1},{text:"at nyde",correct:!1}]},{type:"synonym",word:"at nyde",prompt:"Hvilket verbum er et synonym (betyder næsten det samme som):",options:[{text:"at fryde sig over / værdsætte",correct:!0},{text:"at sove",correct:!1},{text:"at græde",correct:!1}]},{type:"synonym",word:"at føle",prompt:"Hvilket verbum er et synonym (betyder næsten det samme som):",options:[{text:"at mærke / sanse",correct:!0},{text:"at spise",correct:!1},{text:"at køre",correct:!1}]},{type:"antonym",word:"at elske",prompt:"Hvilket verbum er et antonym (det modsatte af):",options:[{text:"at hade",correct:!0},{text:"at ønske",correct:!1},{text:"at tro",correct:!1}]},{type:"synonym",word:"at fortælle",prompt:"Hvilket verbum er et synonym (betyder næsten det samme som):",options:[{text:"at berette / skildre",correct:!0},{text:"at tie stille",correct:!1},{text:"at tabe",correct:!1}]}];let ie=0;const B=document.createElement("div");B.className="synonym-card";function $e(){B.innerHTML="";const e=ke[ie],r=A(),n=r!=="da"?Me(e.prompt,r):"",d=e.type==="synonym",s=document.createElement("div");s.className=`synonym-type-badge ${d?"badge-type-synonym":"badge-type-antonym"}`,s.textContent=d?"Find synonym (samme betydning)":"Find antonym (modsætning)",B.appendChild(s);const t=document.createElement("div");t.style.color="#cbd5e1",t.style.fontSize="1.1rem",t.style.marginBottom="0.5rem",t.innerHTML=`
            <div>${e.prompt}</div>
            ${n?`<div style="font-size: 0.95rem; color: #fca5a5; font-style: italic; margin-top: 0.25rem;">(${n})</div>`:""}
        `,B.appendChild(t);const l=document.createElement("div");l.className="synonym-target-word",l.innerHTML=`<span>${e.word}</span>`,B.appendChild(l);const o=document.createElement("div");o.className="mission-options-grid";const a=document.createElement("div");a.style.marginTop="1.5rem",q(e.options).forEach(m=>{const v=document.createElement("button");v.className="mission-opt-btn",v.textContent=m.text,v.onclick=()=>{m.correct?(v.classList.add("correct"),o.querySelectorAll(".mission-opt-btn").forEach(g=>g.style.pointerEvents="none"),a.innerHTML=`
                        <div style="color: #4ade80; font-size: 1.25rem; font-weight: 800; margin-bottom: 0.8rem;">
                            ${b(i("verber_correct"))}
                        </div>
                        <button class="mission-next-btn" id="next-park-synonym-btn">
                            ${ie<ke.length-1?b(i("verber_next_task")):b(i("verber_restart"))}
                        </button>
                    `,a.querySelector("#next-park-synonym-btn").onclick=()=>{ie=(ie+1)%ke.length,$e()}):(v.classList.add("wrong"),a.innerHTML=`
                        <div style="color: #f87171; font-size: 1.1rem; font-weight: 700;">
                            ${b(i("verber_wrong"))}
                        </div>
                    `,setTimeout(()=>v.classList.remove("wrong"),700))},o.appendChild(v)}),B.appendChild(o),B.appendChild(a)}$e(),se.appendChild(B),z.appendChild(se);const de=document.createElement("div");de.className="verber-panel",de.dataset.panel="tab_saetning";const R=document.createElement("div");R.className="sentence-builder-card";const le=document.createElement("div");le.className="sb-sub-nav";const V=document.createElement("button");V.className="sb-sub-btn active",V.innerHTML="1. Udforsk og byg selv";const P=document.createElement("button");P.className="sb-sub-btn",P.innerHTML="2. Opgave og puslespil",le.appendChild(V),le.appendChild(P),R.appendChild(le);const _=document.createElement("div");_.className="sb-free-container";const y=document.createElement("div");y.className="sb-challenge-container",y.style.display="none",R.appendChild(_),R.appendChild(y),V.onclick=()=>{V.classList.add("active"),P.classList.remove("active"),_.style.display="block",y.style.display="none"},P.onclick=()=>{P.classList.add("active"),V.classList.remove("active"),_.style.display="none",y.style.display="block"};function Ne(){const e=A(),r=De(e),n=E(0,e),d=E(1,e),s=E(2,e),t=E(3,e);_.innerHTML=`
            <div style="text-align: center; margin-bottom: 1.5rem;">
                <h3 style="font-size: 1.7rem; color: white; margin-bottom: 0.4rem;">Byg dine egne sætninger i parken og fritiden</h3>
                <p style="color: #94a3b8; font-size: 1.05rem; max-width: 650px; margin: 0 auto;">
                    Vælg et element fra hver række herunder. Prøv forskellige kombinationer og lyt til hvordan sætningen lyder på dansk!
                </p>
                ${e!=="da"&&r?`
                <p style="color: #e2e8f0; font-size: 0.95rem; opacity: 0.88; max-width: 650px; margin: 0.35rem auto 0; font-style: italic;">
                    ${r}
                </p>`:""}
            </div>

            <!-- Grammatisk farveforklaring -->
            <div class="grammar-legend-bar">
                <div class="grammar-legend-item"><span class="legend-chip chip-substantiv"></span> ${n.danish} <span class="legend-trans">(${n.translation})</span></div>
                <div class="grammar-legend-item"><span class="legend-chip chip-verbum"></span> ${d.danish} <span class="legend-trans">(${d.translation})</span></div>
                <div class="grammar-legend-item"><span class="legend-chip chip-substantiv"></span> ${s.danish} <span class="legend-trans">(${s.translation})</span></div>
                <div class="grammar-legend-item"><span class="legend-chip chip-sted"></span> ${t.danish} <span class="legend-trans">(${t.translation})</span></div>
            </div>

            <div id="free-builder-rows-park-verb"></div>

            <!-- Live Output Sentence -->
            <div class="sb-live-box">
                <div class="sb-live-label">Din samlede sætning</div>
                <div class="sb-live-sentence" id="free-live-sentence-park-verb"></div>
                <button class="sb-listen-btn" id="free-listen-btn-park-verb">Hør udtale</button>
            </div>
        `;const l=[{id:"subjekt",rawQuestion:"Hvem taler vi om?",title:`${n.danish} <span class="sb-cat-trans">(${n.translation})</span> – Hvem taler vi om?`,role:`Subjekt (${n.translation})`,catClass:"sb-cat-subjekt",badgeClass:"badge-cat-subjekt",options:["Løberen","Børnene","Drengen","Pigen","Familien","Hunden","Bedstefar","Vennerne"]},{id:"verbum",rawQuestion:"Hvad laver personen / dyret?",title:`${d.danish} <span class="sb-cat-trans">(${d.translation})</span> – Hvad laver personen / dyret?`,role:`Verbum (${d.translation})`,catClass:"sb-cat-verbum",badgeClass:"badge-cat-verbum",options:["løber","spiller","kaster","griber","nyder","mærker","fortæller","oplever"]},{id:"objekt",rawQuestion:"Hvilken genstand eller ting?",title:`${s.danish} <span class="sb-cat-trans">(${s.translation})</span> – Hvilken genstand eller ting?`,role:`Objekt (${s.translation})`,catClass:"sb-cat-objekt",badgeClass:"badge-cat-objekt",options:["en bold","en pind","den friske luft","en sjov historie","et spil","solens varme","den grønne park","en gåtur"]},{id:"sted",rawQuestion:"Hvor i parken eller naturen sker det?",title:`${t.danish} <span class="sb-cat-trans">(${t.translation})</span> – Hvor i parken eller naturen sker det?`,role:`Sted (${t.translation})`,catClass:"sb-cat-sted",badgeClass:"badge-cat-sted",options:["i parken","på græsset","ved søen","på stien","under træet","på bænken","i naturen","i det fri"]}];let o=["Drengen","kaster","en bold","på græsset"];const a=_.querySelector("#free-builder-rows-park-verb"),m=_.querySelector("#free-live-sentence-park-verb"),v=_.querySelector("#free-listen-btn-park-verb");function g(){m.innerHTML=`
                <span class="grammar-word word-substantiv">${o[0]}</span>
                <span class="grammar-word word-verbum">${o[1]}</span>
                <span class="grammar-word word-substantiv">${o[2]}</span>
                <span class="grammar-word word-sted">${o[3]}</span>.
            `}v.onclick=()=>{w(`${o[0]} ${o[1]} ${o[2]} ${o[3]}`)},l.forEach((c,p)=>{const x=document.createElement("div");x.className=`sb-category-row ${c.catClass}`;const u=e!=="da"?Ve(c.rawQuestion,e):"";x.innerHTML=`
                <div class="sb-category-header">
                    <div class="sb-category-title" style="display: flex; align-items: center; gap: 0.4rem; flex-wrap: wrap;">
                        <span>${c.title}</span>
                        ${u?`<span class="sb-cat-trans" style="font-size: 0.88rem; opacity: 0.85; font-weight: normal; color: #fca5a5;">(${u})</span>`:""}
                    </div>
                    <span class="sb-category-badge ${c.badgeClass}">${c.role}</span>
                </div>
                <div class="sb-chips-grid"></div>
            `;const S=x.querySelector(".sb-chips-grid");c.options.forEach(f=>{const k=document.createElement("button");k.className=`sb-chip-btn ${o[p]===f?"selected":""}`,k.textContent=f,k.onclick=()=>{o[p]=f,S.querySelectorAll(".sb-chip-btn").forEach(qe=>qe.classList.remove("selected")),k.classList.add("selected"),g(),w(f)},S.appendChild(k)}),a.appendChild(x)}),g()}const Q=[{context:"Løberen har taget løbesko på og træner til et maraton.",subjekt:"Løberen",objekt:"en lang tur",sted:"på stien",questionPrompt:"Hvad gør løberen med en lang tur på stien?",correctVerb:"løber",distractors:["sover","koger","spiser"],pedagogyNote:"Man løber stærkt for at træne kroppen og få god kondition."},{context:"Børnene har taget en fodbold med ud i det gode vejr.",subjekt:"Børnene",objekt:"et sjovt boldspil",sted:"på græsset",questionPrompt:"Hvad gør børnene med et sjovt boldspil på græsset?",correctVerb:"spiller",distractors:["vasker","køber","åbner"],pedagogyNote:"Man spiller spil eller fodbold sammen med vennerne."},{context:"Hunden logrer med halen og venter på, at pinden flyver af sted.",subjekt:"Drengen",objekt:"en træpind",sted:"til sin hund",questionPrompt:"Hvad gør drengen med en træpind til sin hund?",correctVerb:"kaster",distractors:["drikker","læser","sover"],pedagogyNote:"Man kaster en pind eller en bold med armen."},{context:"Bolden flyver højt gennem luften, og pigen rækker begge hænder op.",subjekt:"Pigen",objekt:"den røde bold",sted:"i luften",questionPrompt:"Hvad gør pigen med den røde bold i luften?",correctVerb:"griber",distractors:["steger","koger","svømmer"],pedagogyNote:"Man griber en bold med hænderne, før den rører jorden."},{context:"Solen skinner dejligt fra en blå himmel, og familien slapper af.",subjekt:"Familien",objekt:"det gode vejr",sted:"i parken",questionPrompt:"Hvad gør familien med det gode vejr i parken?",correctVerb:"nyder",distractors:["glemmer","slukker","falder"],pedagogyNote:"Man nyder solen, maden eller en pause, når man har det dejligt."},{context:"Vinden blæser blidt hen over vandet, og pigen lukker øjnene.",subjekt:"Pigen",objekt:"den friske vind",sted:"ved søen",questionPrompt:"Hvad gør pigen med den friske vind ved søen?",correctVerb:"mærker",distractors:["drikker","spiser","kaster"],pedagogyNote:"Man mærker kulde, varme eller vind på kroppen."},{context:"Bedstefar sidder sammen med børnene og fortæller om gamle dage.",subjekt:"Bedstefar",objekt:"en spændende historie",sted:"på bænken",questionPrompt:"Hvad gør bedstefar med en spændende historie på bænken?",correctVerb:"fortæller",distractors:["løber","hopper","koger"],pedagogyNote:"Man fortæller historier og nyheder til andre mennesker."},{context:"Efter en hård og sjov fodboldkamp råber det grønne hold hurra.",subjekt:"Vennerne",objekt:"den store kamp",sted:"på plænen",questionPrompt:"Hvad gør vennerne i den store kamp på plænen?",correctVerb:"vinder",distractors:["taber","sover","åbner"],pedagogyNote:"Man vinder en kamp, når man får flest mål eller point."}];let T=0;const je=new Set;function he(){y.innerHTML="";const e=Q[T],r=document.createElement("div");r.className="sb-task-header";const n=document.createElement("div");n.innerHTML=`
            <div style="font-size: 0.85rem; color: #f87171; font-weight: 800; text-transform: uppercase;">
                Udfordring ${T+1} af ${Q.length}
            </div>
            <h3 style="font-size: 1.5rem; color: white; margin: 0.2rem 0;">Find handlingen og saml puslespillet</h3>
        `,r.appendChild(n);const d=document.createElement("div");d.className="sb-task-pills",Q.forEach((S,f)=>{const k=document.createElement("div");k.className=`sb-task-pill ${f===T?"active":""} ${je.has(f)?"done":""}`,k.textContent=f+1,k.onclick=()=>{T=f,he()},d.appendChild(k)}),r.appendChild(d),y.appendChild(r);const s=A(),t=E(0,s),l=E(1,s),o=E(2,s),a=E(3,s),m=s!=="da"?Pe(e.context,s):"",v=s!=="da"?Ie(e.questionPrompt,s):"",g=document.createElement("div");g.className="sb-context-card",g.innerHTML=`
            <div class="sb-context-title" style="display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.25rem; text-align: center;">
                <div><em>${H(e.context)}</em></div>
                ${m?`<div class="sb-context-trans" style="font-size: 0.92rem; opacity: 0.9; color: #fca5a5; font-style: italic;">(${m})</div>`:""}
            </div>
            <div class="sb-context-elements">
                <div class="sb-context-chip subjekt">
                    <span class="sb-chip-role">${t.danish} <span class="chip-trans">(${t.translation})</span></span>
                    <span>${H(e.subjekt)}</span>
                </div>
                <div class="sb-context-chip objekt">
                    <span class="sb-chip-role">${o.danish} <span class="chip-trans">(${o.translation})</span></span>
                    <span>${H(e.objekt)}</span>
                </div>
                <div class="sb-context-chip sted">
                    <span class="sb-chip-role">${a.danish} <span class="chip-trans">(${a.translation})</span></span>
                    <span>${H(e.sted)}</span>
                </div>
            </div>
        `,Y(g),y.appendChild(g);const c=document.createElement("div");c.className="sb-question-box",c.innerHTML=`
            <div style="font-size: 0.92rem; color: #f87171; font-weight: 800; text-transform: uppercase; margin-bottom: 0.35rem; letter-spacing: 0.5px;">
                Spørgsmål 2: ${l.danish} <span style="opacity: 0.85; font-weight: 600; text-transform: none;">(${l.translation})</span> – Handlingen
            </div>
            <div class="sb-question-text">
                ${H(e.questionPrompt)}
                ${v?`<div style="font-size: 0.92rem; opacity: 0.88; font-weight: normal; margin-top: 0.25rem; color: #fca5a5; font-style: italic;">(${v})</div>`:""}
            </div>
        `,Y(c),y.appendChild(c);const p=document.createElement("div");p.className="sb-options-grid";const x=q([e.correctVerb,...e.distractors]),u=document.createElement("div");u.className="sb-puzzle-section",u.style.display="none",x.forEach(S=>{const f=document.createElement("button");f.className="sb-option-btn",f.textContent=S,f.onclick=()=>{f.classList.contains("correct")||(S===e.correctVerb?(f.classList.add("correct"),p.querySelectorAll(".sb-option-btn").forEach(k=>{k!==f&&(k.style.opacity="0.4"),k.style.pointerEvents="none"}),w(S),Se(u,e),u.style.display="block",u.scrollIntoView({behavior:"smooth",block:"nearest"})):(f.classList.add("incorrect"),w("Nej, prøv igen"),setTimeout(()=>f.classList.remove("incorrect"),600)))},p.appendChild(f)}),y.appendChild(p),y.appendChild(u)}function Se(e,r){const n=A();e.innerHTML=`
            <div class="sb-puzzle-title">Trin 2: Puslespillet – saml hele sætningen!
            </div>
            <div class="sb-puzzle-desc">
                Klik på brikkerne i den rigtige danske ordstilling: <strong>1. Hvem ➔ 2. Handling (V2) ➔ 3. Hvilken ting ➔ 4. Hvor</strong>.
            </div>

            <!-- 4 Slots -->
            <div class="sb-puzzle-slots" id="park-puzzle-slots-verb">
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
            <div class="sb-puzzle-bank" id="park-puzzle-bank-verb"></div>

            <!-- Feedback -->
            <div class="sb-feedback-box" id="park-puzzle-feedback-verb"></div>
        `;const d=[r.subjekt,r.correctVerb,r.objekt,r.sted],s=q(d);let t=[null,null,null,null];const l=e.querySelector("#park-puzzle-slots-verb"),o=e.querySelector("#park-puzzle-bank-verb"),a=e.querySelector("#park-puzzle-feedback-verb");function m(){l.querySelectorAll(".sb-puzzle-slot").forEach((c,p)=>{const x=t[p],u=E(p,n,p===1?"[Verbum - V2]":null);x?(c.className=`sb-puzzle-slot filled slot-${p}`,c.innerHTML=Ye(x,u.role),c.onclick=()=>{t[p]=null,m()}):(c.className=`sb-puzzle-slot slot-${p}`,c.innerHTML=U(p,n,p===1?"[Verbum - V2]":null),c.onclick=null)}),o.innerHTML="";const g={};t.filter(Boolean).forEach(c=>g[c]=(g[c]||0)+1),s.forEach(c=>{const p=document.createElement("button");p.className="sb-puzzle-chip",p.textContent=c,(g[c]||0)>0?(p.classList.add("placed"),g[c]--):p.onclick=()=>{const u=t.indexOf(null);u!==-1&&(t[u]=c,w(c),m())},o.appendChild(p)}),t.includes(null)?a.innerHTML="":v()}function v(){const g=t.every((p,x)=>p===d[x]),c=`${t[0]} ${t[1]} ${t[2]} ${t[3]}.`;g?(je.add(T),w(c),a.innerHTML=`
                    <div class="sb-feedback-msg success">
                        ${b(i("verber_sb_success"))} "<strong>${c}</strong>" ✓
                    </div>
                    <div style="color: #94a3b8; font-size: 0.95rem; margin-bottom: 0.8rem;">
                        ${r.pedagogyNote}
                    </div>
                    <div class="sb-action-row">
                        <button class="sb-listen-btn" id="park-listen-full-verb">Hør sætningen igen</button>
                        <button class="sb-action-btn" id="park-next-btn-verb">
                            ${T<Q.length-1?b(i("verber_next_task")):b(i("verber_restart"))}
                        </button>
                    </div>
                `,a.querySelector("#park-listen-full-verb").onclick=()=>w(c),a.querySelector("#park-next-btn-verb").onclick=()=>{T=(T+1)%Q.length,he()}):(a.innerHTML=`
                    <div class="sb-feedback-msg error">
                        ${i("verber_sb_order_error")}
                    </div>
                    <div style="color: #94a3b8; font-size: 0.95rem; margin-bottom: 0.6rem;">
                        ${i("verber_sb_order_reminder")}
                    </div>
                    <button class="sb-action-btn" id="park-retry-btn-verb" style="background: #475569;">
                        ${i("verber_sb_reset")}
                    </button>
                `,a.querySelector("#park-retry-btn-verb").onclick=()=>{t=[null,null,null,null],m()})}m()}Ne(),he(),de.appendChild(R),z.appendChild(de);const ce=document.createElement("div");ce.className="verber-panel",ce.dataset.panel="tab_tid_boejning";const pe=[{marker:"I går aftes",hint:"peger på fortiden ➔ Datid",sentenceBefore:"I går aftes",sentenceAfter:"vi en fantastisk solnedgang over søen.",baseVerb:"at opleve",options:[{text:"oplevede",form:"Datid",correct:!0},{text:"oplever",form:"Nutid",correct:!1}],explanation:'"I går aftes" viser, at handlingen skete i fortiden, så verbet skal stå i datid (oplevede).'},{marker:"Lige nu",hint:"peger på nutiden ➔ Nutid",sentenceBefore:"Lige nu",sentenceAfter:"solen dejligt og varmer hele parken.",baseVerb:"at skinne",options:[{text:"skinner",form:"Nutid",correct:!0},{text:"skinnede",form:"Datid",correct:!1}],explanation:'"Lige nu" viser, at handlingen sker i dette øjeblik, så verbet skal stå i nutid (skinner).'},{marker:"I søndags",hint:"peger på fortiden ➔ Datid",sentenceBefore:"I søndags",sentenceAfter:"drengen sin kasket under den vilde leg.",baseVerb:"at tabe",options:[{text:"tabte",form:"Datid",correct:!0},{text:"taber",form:"Nutid",correct:!1}],explanation:'"I søndags" viser, at handlingen skete i fortiden, så verbet skal stå i datid (tabte).'},{marker:"Hver eftermiddag",hint:"peger på en vane / nutid ➔ Nutid",sentenceBefore:"Hver eftermiddag",sentenceAfter:"gæsterne den friske luft på terrassen.",baseVerb:"at nyde",options:[{text:"nyder",form:"Nutid",correct:!0},{text:"nød",form:"Datid",correct:!1}],explanation:'"Hver eftermiddag" viser en gentagen vane i nutid, så verbet skal stå i nutid (nyder).'},{marker:"For to timer siden",hint:"peger på fortiden ➔ Datid",sentenceBefore:"For to timer siden",sentenceAfter:"fodboldholdet den spændende kamp på plænen.",baseVerb:"at vinde",options:[{text:"vandt",form:"Datid",correct:!0},{text:"vinder",form:"Nutid",correct:!1}],explanation:'"For to timer siden" viser en afsluttet handling i fortiden, så verbet skal stå i datid (vandt).'},{marker:"I dag",sentenceBefore:"I dag",sentenceAfter:"motionisterne hurtigt rundt ad grusstierne.",baseVerb:"at løbe",options:[{text:"løber",form:"Nutid",correct:!0},{text:"løb",form:"Datid",correct:!1}],explanation:'"I dag" angiver nutid, så verbet skal stå i nutid (løber).'},{marker:"Sidste søndag",sentenceBefore:"Sidste søndag",sentenceAfter:"børnene en spændende fodboldkamp i parken.",baseVerb:"at spille",options:[{text:"spillede",form:"Datid",correct:!0},{text:"spiller",form:"Nutid",correct:!1}],explanation:'"Sidste søndag" angiver fortid, så verbet skal stå i datid (spillede).'},{marker:"Lige nu",sentenceBefore:"Lige nu",sentenceAfter:"solen fantastisk over de grønne trækroner.",baseVerb:"at skinne",options:[{text:"skinner",form:"Nutid",correct:!0},{text:"skinnede",form:"Datid",correct:!1}],explanation:'"Lige nu" viser nutid, så verbet skal stå i nutid (skinner).'},{marker:"I fjor",sentenceBefore:"I fjor",sentenceAfter:"det lille bøgetræ sig dobbelt så højt.",baseVerb:"at vokse",options:[{text:"voksede",form:"Datid",correct:!0},{text:"vokser",form:"Nutid",correct:!1}],explanation:'"I fjor" betyder sidste år (fortid), så verbet skal stå i datid (voksede).'},{marker:"Hver sommer",sentenceBefore:"Hver sommer",sentenceAfter:"mange familier den friske natur og bader.",baseVerb:"at nyde",options:[{text:"nyder",form:"Nutid",correct:!0},{text:"nød",form:"Datid",correct:!1}],explanation:'"Hver sommer" angiver en vane i nutid, så verbet skal stå i nutid (nyder).'},{marker:"I går morges",sentenceBefore:"I går morges",sentenceAfter:"drengen bolden med begge hænder.",baseVerb:"at gribe",options:[{text:"greb",form:"Datid",correct:!0},{text:"griber",form:"Nutid",correct:!1}],explanation:'"I går morges" peger på fortid, så verbet skal stå i datid (greb).'},{marker:"I dette øjeblik",sentenceBefore:"I dette øjeblik",sentenceAfter:"fuglen frit i den blå luft.",baseVerb:"at leve",options:[{text:"lever",form:"Nutid",correct:!0},{text:"levede",form:"Datid",correct:!1}],explanation:'"I dette øjeblik" angiver nutid, så verbet skal stå i nutid (lever).'}];let I=0;const F=document.createElement("div");F.className="exercise-card";function Le(){F.innerHTML="";const e=pe[I],r=document.createElement("div");r.className="time-marker-badge",r.textContent=`Opgave ${I+1} af ${pe.length} • Tidsmarkør: "${e.marker}"`,F.appendChild(r);const n=document.createElement("h3");n.style.fontSize="1.35rem",n.style.color="#f8fafc",n.style.margin="0.5rem 0 0.8rem",n.textContent=`Vælg den rigtige form af ${e.baseVerb}:`,F.appendChild(n);const d=document.createElement("div");if(d.className="time-sentence-box",d.innerHTML=`<mark>${e.sentenceBefore}</mark> ________ ${e.sentenceAfter} <span style="color: #94a3b8; font-size: 1.05rem;">(${e.baseVerb})</span>`,F.appendChild(d),I<5&&e.hint){const l=document.createElement("div");l.style.color="#cbd5e1",l.style.fontSize="0.95rem",l.style.fontWeight="600",l.style.marginBottom="1rem",l.textContent=`Hint: "${e.marker}" ${e.hint}`,F.appendChild(l)}const s=document.createElement("div");s.className="time-options-grid";const t=document.createElement("div");t.style.marginTop="1.2rem",q(e.options).forEach(l=>{const o=document.createElement("button");o.className="time-opt-btn",o.innerHTML=`
                <span>${l.text}</span>
                <span class="form-label">${l.form}</span>
            `,o.onclick=()=>{l.correct?(o.classList.add("correct"),s.querySelectorAll(".time-opt-btn").forEach(a=>a.style.pointerEvents="none"),d.innerHTML=`<mark>${e.sentenceBefore}</mark> <strong style="color: #4ade80; text-decoration: underline;">${l.text}</strong> ${e.sentenceAfter}`,t.innerHTML=`
                        <div style="color: #4ade80; font-size: 1.25rem; font-weight: 800; margin-bottom: 0.5rem;">
                            ${b(i("verber_correct"))}
                        </div>
                        <div style="color: #94a3b8; font-size: 1rem; margin-bottom: 1rem;">
                            ${e.explanation}
                        </div>
                        <button class="mission-next-btn" id="next-tid-park-btn">
                            ${I<pe.length-1?b(i("verber_next_task")):b(i("verber_restart"))}
                        </button>
                    `,t.querySelector("#next-tid-park-btn").onclick=()=>{I=(I+1)%pe.length,Le()}):(o.classList.add("wrong"),t.innerHTML=`
                        <div style="color: #f87171; font-size: 1.1rem; font-weight: 700;">
                            ${b(i("verber_wrong"))}
                        </div>
                        <div style="color: #94a3b8; font-size: 0.95rem; margin-top: 0.3rem;">
                            ${i("verber_tid_marker_hint",{marker:e.marker})}
                        </div>
                    `,setTimeout(()=>o.classList.remove("wrong"),700))},s.appendChild(o)}),F.appendChild(s),F.appendChild(t)}Le(),ce.appendChild(F),z.appendChild(ce);const Ae=h&&(h.subPath||h.activeTab||h.tab)||"tab_vrimmel";Ce(Ae),O.appendChild($)}export{Re as renderVerberParkView};
