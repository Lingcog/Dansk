import{h as i,g as q,v as Le,x as qe,y as Ve,z as Pe,A as Ie,B as De}from"./translations-bundle-DDsdKZFE.js";import{f as E,e as Y}from"./index-wakKy1ft.js";import{s as V}from"./shuffle-X2-kEKJo.js";import{g as $,r as W,a as Ke}from"./puzzle_slot_hints-B2G9Mb5z.js";function b(O){return O?O.replace(/[\p{Extended_Pictographic}\uFE0F]/gu,"").trim():""}function Re(O,Ce,m={}){O.innerHTML="",document.body&&document.body.removeAttribute("data-verb-nuance"),document.documentElement&&document.documentElement.removeAttribute("data-verb-nuance");const j=document.createElement("div");j.className="view-container verber-vrimmel-view";const me=document.createElement("div");me.className="top-bar";const J=document.createElement("button");if(J.className="back-btn",J.innerHTML=`← ${i("back")}`,J.onclick=()=>Ce("top100_verber"),me.appendChild(J),j.appendChild(me),m&&m.returnView){const e=document.createElement("div");e.className="verb-return-nav-banner";const t=m.targetVerb?m.targetVerb.replace(/^at\s+/,""):"",r=t?`Du undersøger verbet: "at ${t}"`:"Velkommen til Verbumfladen";e.innerHTML=`
            <div class="vrn-left">
                <span class="vrn-pill">Verbum-flade</span>
                <div class="vrn-text">
                    <span class="vrn-title"><strong>${r}</strong></span>
                    <span class="vrn-sub">Se handlingen på billedet nedenfor med nutid og datid.</span>
                </div>
            </div>
            <button class="vrn-back-btn" id="vrn-back-to-substantiv">
                ← Tilbage til ${b(m.returnLabel||"Byrummet (Substantiver)")}
            </button>
        `,e.querySelector("#vrn-back-to-substantiv").onclick=()=>{Ce(m.returnView,{activeTab:m.returnTab||"tab_vrimmel"})},j.appendChild(e)}function z(e){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const t=new SpeechSynthesisUtterance(e);t.lang="da-DK",t.rate=.9,window.speechSynthesis.speak(t)}let ge="tab_vrimmel",P=0,w=0;const He=document.createElement("style");He.textContent=`
        :root {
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
        /* Verbum slot: Lyser markant op uden at mudre */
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
        /* Verbum slot role: Neon-rød med glow */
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
        /* Udfyldt verbum slot: Lyser kraftigt rødt op med luksuriøs glød */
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
    `,j.appendChild(He);const ue=document.createElement("div");ue.className="verber-hero-header",ue.innerHTML=`
        <h1>${b(i("top100_verber_scene1_title"))}</h1>
        <p>${i("top100_verber_scene1_desc")}</p>
    `,j.appendChild(ue);const Z=document.createElement("div");Z.className="verber-tabs";const _e=[{id:"tab_vrimmel",label:i("verber_tab_1")},{id:"tab_detektiv",label:i("verber_tab_2")},{id:"tab_handlinger",label:i("verber_tab_3")},{id:"tab_historie",label:i("verber_tab_4")},{id:"tab_synonym_antonym",label:i("verber_tab_5")},{id:"tab_saetning",label:i("verber_tab_6")},{id:"tab_tid_boejning",label:i("verber_tab_7")}];ge="tab_vrimmel",_e.forEach(e=>{const t=document.createElement("button");t.className=`verber-tab-btn ${e.id===ge?"active":""}`,t.dataset.tab=e.id,t.innerHTML=b(e.label),t.onclick=()=>ve(e.id),Z.appendChild(t)}),j.appendChild(Z);const C=document.createElement("div");j.appendChild(C);function ve(e){ge=e;const t=q();history.pushState(null,"","#/"+t+"/verber_byrum/"+e),Z.querySelectorAll(".verber-tab-btn").forEach(r=>{r.classList.toggle("active",r.dataset.tab===e)}),C.querySelectorAll(".verber-panel").forEach(r=>{r.classList.toggle("active",r.dataset.panel===e)})}const Fe=[{word:"at gå",nutid:"går",datid:"gik",x:60,y:48,sentence:"Folk går på den hyggelige gågade."},{word:"at komme",nutid:"kommer",datid:"kom",x:85,y:26,sentence:"Den blå bybus kommer kørende."},{word:"at møde",nutid:"møder",datid:"mødte",x:47,y:46,sentence:"De to venner møder hinanden på gaden."},{word:"at køre",nutid:"kører",datid:"kørte",x:82,y:28,sentence:"Bussen kører gennem byen."},{word:"at cykle",nutid:"cykler",datid:"cyklede",x:35,y:68,sentence:"Manden cykler sikkert på cykelstien."},{word:"at stoppe",nutid:"stopper",datid:"stoppede",x:78,y:44,sentence:"Manden stopper ved fodgængerfeltet."},{word:"at vente",nutid:"venter",datid:"ventede",x:67,y:72,sentence:"Kvinden venter tålmodigt på bænken."},{word:"at kigge",nutid:"kigger",datid:"kiggede",x:27,y:48,sentence:"Kvinden kigger ind ad butiksvinduet."},{word:"at se",nutid:"ser",datid:"så",x:85,y:76,sentence:"Hun ser de flotte farverige blomster."},{word:"at smile",nutid:"smiler",datid:"smilede",x:50,y:44,sentence:"Vennerne smiler til hinanden da de ses."},{word:"at hente",nutid:"henter",datid:"hentede",x:16,y:56,sentence:"Hun henter frisk brød og grøntsager i butikken."},{word:"at bringe",nutid:"bringer",datid:"bragte",x:53,y:76,sentence:"Anders bringer pakker ud."},{word:"at finde",nutid:"finder",datid:"fandt",x:88,y:82,sentence:"Pigen finder en flot buket blomster."},{word:"at miste",nutid:"mister",datid:"mistede",x:74,y:48,sentence:"Pas på ikke at miste din pung i menneskemængden!"},{word:"at passe",nutid:"passer",datid:"passede",x:38,y:75,sentence:"Cyklisten passer godt på fodgængerne."},{word:"at hjælpe",nutid:"hjælper",datid:"hjalp",x:8,y:60,sentence:"Ekspedienten hjælper kunden i butikken."},{word:"at følge",nutid:"følger",datid:"fulgte",x:62,y:45,sentence:"Parret følger hinanden hen ad fortovet."},{word:"at ske",nutid:"sker",datid:"skete",x:50,y:35,sentence:"Der sker mange spændende ting i byen."},{word:"at handle",nutid:"handler",datid:"handlede",x:6,y:52,sentence:"Mange mennesker handler i de små butikker."},{word:"at bo",nutid:"bor",datid:"boede",x:60,y:15,sentence:"Mange familier bor i de smukke byhuse."}],X=document.createElement("div");X.className="verber-panel active",X.dataset.panel="tab_vrimmel";const ee=document.createElement("div");ee.className="vrimmel-card";const fe=document.createElement("div");fe.className="radar-control-bar";const G=document.createElement("button");G.className="pure-image-toggle-btn";const Ee=e=>{const t=q()==="en";G.innerHTML=e?`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg><span>${t?"Show markers":"Vis pegefelter"}</span>`:`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg><span>${t?"Hide markers":"Skjul pegefelter"}</span>`};Ee(!1);let R=!1;G.onclick=()=>{R=!R,N.classList.toggle("pure-mode",R),G.classList.toggle("active",R),Ee(R)},fe.appendChild(G),ee.appendChild(fe);const N=document.createElement("div");N.className="vrimmel-stage";const xe=document.createElement("img");xe.src="assets/verber_byrum_vrimmel.jpg",xe.alt="Byen og gaden vrimlebillede",N.appendChild(xe);const S=document.createElement("div");S.className="hotspot-detail-card",S.style.display="none",Fe.forEach(e=>{const t=document.createElement("div");t.className="vrimmel-hotspot",t.style.left=`${e.x}%`,t.style.top=`${e.y}%`,t.textContent="?",t.title=`${e.word} (${e.nutid} / ${e.datid})`,t.onclick=()=>{N.querySelectorAll(".vrimmel-hotspot").forEach(l=>l.classList.remove("active")),t.classList.add("active");const r=q(),d=Le[e.word]?.[r]||(r!=="da"?Le[e.word]?.en:null),s=d?.meaning,n=d?.sentence;S.style.display="flex",S.innerHTML=`
                <div>
                    <span class="badge-verbum">${b(i("verber_badge_verbum"))}</span>
                    <div class="detail-main-word">
                        ${e.word}
                        ${s?`<span style="font-size: 1.1rem; color: #94a3b8; font-weight: 500; margin-left: 0.5rem;">(${s})</span>`:""}
                    </div>
                    <div class="detail-forms">${i("verber_form_nutid")} <strong>${e.nutid}</strong> &nbsp;|&nbsp; ${i("verber_form_datid")} <strong>${e.datid}</strong></div>
                    <div class="detail-sentence">"${E(e.sentence)}"</div>
                    ${n?`<div style="font-size: 0.95rem; color: #94a3b8; font-style: italic; margin-top: 0.2rem;">"${n}"</div>`:""}
                </div>
                <div>
                    <button class="listen-word-btn" id="listen-byrum-verb-btn">
                        ${b(i("verber_listen_word"))}
                    </button>
                </div>
            `,Y(S),S.querySelector("#listen-byrum-verb-btn").onclick=()=>{z(e.word)},z(e.word)},N.appendChild(t)}),ee.appendChild(N),X.appendChild(ee),X.appendChild(S),C.appendChild(X);const te=document.createElement("div");te.className="verber-panel",te.dataset.panel="tab_detektiv";const he=[{title:"Mission 1 af 8",cropX:35,cropY:68,question:"Kig på manden på cykelstien tæt ved vejen. Hvad gør han?",options:[{text:"Cykler sikkert gennem byen",correct:!0},{text:"Sover på en bænk i parken",correct:!1},{text:"Spiser en sandwich i caféen",correct:!1}]},{title:"Mission 2 af 8",cropX:48,cropY:46,question:"Kig på de to venner midt på vejen foran et hus. Hvad gør de?",options:[{text:"Løber et maraton i skoven",correct:!1},{text:"Møder hinanden og giver hånd",correct:!0},{text:"Kaster med store sten",correct:!1}]},{title:"Mission 3 af 8",cropX:67,cropY:72,question:"Kig på kvinden der sidder på bænken foran skolen. Hvad gør hun?",options:[{text:"Venter tålmodigt ved stoppestedet",correct:!0},{text:"Kører i en hurtig bil",correct:!1},{text:"Vasker tøj i floden",correct:!1}]},{title:"Mission 4 af 8",cropX:86,cropY:76,question:"Kig på kvinden der står ved døren til butikken med blomster. Hvad gør hun?",options:[{text:"Lukker butiksdøren i regnen",correct:!1},{text:"Ser og dufter til de smukke blomster",correct:!0},{text:"Sover i sin seng",correct:!1}]},{title:"Mission 5 af 8",cropX:60,cropY:48,question:"Kig på manden der går en tur på vejen med sin hund. Hvad gør han?",options:[{text:"Går en tur gennem gaden",correct:!0},{text:"Svømmer i en sø",correct:!1},{text:"Klatrer i et højt træ",correct:!1}]},{title:"Mission 6 af 8",cropX:82,cropY:28,question:"Kig på den store gule bybus der kører børnene hen til skolen. Hvad gør chaufføren?",options:[{text:"Kører bussen frem til passagererne",correct:!0},{text:"Sover på bagsædet",correct:!1},{text:"Maler bussen med pensel",correct:!1}]},{title:"Mission 7 af 8",cropX:27,cropY:48,question:"Kig på manden foran et hus på vejen. Hvad gør han?",options:[{text:"Kigger nysgerrigt på varerne i vinduet",correct:!0},{text:"Flyver med en drage",correct:!1},{text:"Stryger sit tøj",correct:!1}]},{title:"Mission 8 af 8",cropX:78,cropY:44,question:"Kig på bilen der holder stille foran huset. Hvad gør manden i bilen?",options:[{text:"Stopper bilen ved lyskrydset",correct:!0},{text:"Drikker en kop varm suppe",correct:!1},{text:"Spiller guitar på taget",correct:!1}]}];P=0;const B=document.createElement("div");B.className="exercise-card";function ke(){B.innerHTML="";const e=he[P],t=document.createElement("div");t.className="mission-badge",t.textContent=`${e.title} • Visuel detektiv`,B.appendChild(t);const r=document.createElement("div");r.className="detective-zoom-frame",r.style.backgroundImage="url('assets/verber_byrum_vrimmel.jpg')",r.style.backgroundPosition=`${e.cropX}% ${e.cropY}%`,r.innerHTML='<div class="zoom-crosshair-badge">Fokus på handlingen</div>',B.appendChild(r);const d=document.createElement("div");d.className="mission-clue-box",d.innerHTML=E(e.question),Y(d),B.appendChild(d);const s=document.createElement("div");s.className="mission-options-grid";const n=document.createElement("div");n.style.marginTop="1.5rem",V(e.options).forEach(l=>{const o=document.createElement("button");o.className="mission-opt-btn",o.textContent=l.text,o.onclick=()=>{l.correct?(o.classList.add("correct"),s.querySelectorAll(".mission-opt-btn").forEach(a=>a.style.pointerEvents="none"),n.innerHTML=`
                        <div style="color: #4ade80; font-size: 1.25rem; font-weight: 800; margin-bottom: 0.8rem;">
                            ${b(i("verber_correct"))}
                        </div>
                        <button class="mission-next-btn" id="next-visual-byrum-btn">
                            ${P<he.length-1?b(i("verber_next_mission")):b(i("verber_restart"))}
                        </button>
                    `,n.querySelector("#next-visual-byrum-btn").onclick=()=>{P=(P+1)%he.length,ke()}):(o.classList.add("wrong"),n.innerHTML=`
                        <div style="color: #f87171; font-size: 1.1rem; font-weight: 700;">
                            ${b(i("verber_wrong"))}
                        </div>
                    `,setTimeout(()=>o.classList.remove("wrong"),700))},s.appendChild(o)}),B.appendChild(s),B.appendChild(n)}ke(),te.appendChild(B),C.appendChild(te);const re=document.createElement("div");re.className="verber-panel",re.dataset.panel="tab_handlinger";const ye=[{title:"Opgave 1 af 10: Transport og bevægelse i byen",prompt:"Find 3 handlinger, der handler om transport og bevægelse i byen:",targetCount:3,options:[{text:"at cykle",correct:!0},{text:"at sove",correct:!1},{text:"at gå",correct:!0},{text:"at spise",correct:!1},{text:"at køre",correct:!0},{text:"at male",correct:!1}]},{title:"Opgave 2 af 10: Møder og kontakt på gaden",prompt:"Find 3 handlinger, man gør når man møder andre på gaden:",targetCount:3,options:[{text:"at svømme",correct:!1},{text:"at møde",correct:!0},{text:"at smile",correct:!0},{text:"at bage",correct:!1},{text:"at se",correct:!0},{text:"at vaske",correct:!1}]},{title:"Opgave 3 af 10: Indkøb og ærinder i byen",prompt:"Find 3 handlinger, man gør når man har ærinder i butikkerne:",targetCount:3,options:[{text:"at handle",correct:!0},{text:"at hente",correct:!0},{text:"at flyve",correct:!1},{text:"at finde",correct:!0},{text:"at sove i seng",correct:!1},{text:"at danse",correct:!1}]},{title:"Opgave 4 af 10: Færdsel og sikkerhed på vejen",prompt:"Find 3 handlinger, der handler om sikkerhed i trafikken:",targetCount:3,options:[{text:"at stoppe",correct:!0},{text:"at passe på",correct:!0},{text:"at sove",correct:!1},{text:"at kigge sig for",correct:!0},{text:"at spise kage",correct:!1},{text:"at synge højt",correct:!1}]},{title:"Opgave 5 af 10: Hjælp og venlighed mellem mennesker",prompt:"Find 3 handlinger, der viser hjælpsomhed og venlighed i byen:",targetCount:3,options:[{text:"at hjælpe",correct:!0},{text:"at råbe af folk",correct:!1},{text:"at smile",correct:!0},{text:"at tabe sine ting",correct:!1},{text:"at følge nogen over vejen",correct:!0},{text:"at glemme nøgler",correct:!1}]},{title:"Opgave 6 af 10: At miste og lede efter ting",prompt:"Find 3 handlinger, man gør hvis man har tabt sine nøgler:",targetCount:3,options:[{text:"at miste",correct:!0},{text:"at danse",correct:!1},{text:"at kigge grundigt efter",correct:!0},{text:"at cykle hurtigt",correct:!1},{text:"at finde nøglerne",correct:!0},{text:"at sove på bænken",correct:!1}]},{title:"Opgave 7 af 10: Beboelse og hverdag i byen",prompt:"Find 3 handlinger, der handler om at leve og bo i byen:",targetCount:3,options:[{text:"at bo i lejlighed",correct:!0},{text:"at flyve i rummet",correct:!1},{text:"at komme hjem",correct:!0},{text:"at gå på trapper",correct:!0},{text:"at sejle i kano",correct:!1},{text:"at klatre på bjerge",correct:!1}]},{title:"Opgave 8 af 10: Post og pakker i gadebilledet",prompt:"Find 3 handlinger, der handler om at modtage og bringe pakker:",targetCount:3,options:[{text:"at hente en pakke",correct:!0},{text:"at svømme",correct:!1},{text:"at bringe pakker ud",correct:!0},{text:"at stege kød",correct:!1},{text:"at vente ved pakkeboksen",correct:!0},{text:"at synge opera",correct:!1}]},{title:"Opgave 9 af 10: At observere og holde øje",prompt:"Find 3 handlinger, der handler om at bruge øjnene i byrummet:",targetCount:3,options:[{text:"at se",correct:!0},{text:"at spise sandwich",correct:!1},{text:"at kigge i butiksruder",correct:!0},{text:"at sove til middag",correct:!1},{text:"at passe på lyssignalet",correct:!0},{text:"at vaske gulv",correct:!1}]},{title:"Opgave 10 af 10: På farten til fods og på to hjul",prompt:"Find 3 handlinger, når man bevæger sig gennem byen:",targetCount:3,options:[{text:"at gå en tur",correct:!0},{text:"at cykle på cykelstien",correct:!0},{text:"at bage boller",correct:!1},{text:"at køre med bussen",correct:!0},{text:"at sidde i en sofa",correct:!1},{text:"at tegne huse",correct:!1}]}];let ne=0;const T=document.createElement("div");T.className="exercise-card";function $e(){T.innerHTML="";const e=ye[ne];let t=0;const r=document.createElement("div");r.className="mission-badge",r.textContent=e.title,T.appendChild(r);const d=document.createElement("div");d.className="mission-clue-box",d.innerHTML=E(e.prompt),Y(d),T.appendChild(d);const s=document.createElement("div");s.className="context-progress-pill",s.textContent=`Fundet: 0 af ${e.targetCount}`,T.appendChild(s);const n=document.createElement("div");n.className="context-chips-grid";const l=document.createElement("div");l.style.marginTop="1.2rem",V(e.options).forEach(o=>{const a=document.createElement("button");a.className="context-chip-btn",a.textContent=o.text,a.onclick=()=>{a.classList.contains("found")||(o.correct?(a.classList.add("found"),t++,s.textContent=`Fundet: ${t} af ${e.targetCount}`,t===e.targetCount&&(n.querySelectorAll(".context-chip-btn").forEach(g=>{g.classList.contains("found")||(g.style.opacity="0.4")}),l.innerHTML=`
                            <div style="color: #4ade80; font-size: 1.25rem; font-weight: 800; margin-bottom: 0.8rem;">
                                ${b(i("verber_correct"))} Du fandt alle 3 handlinger!
                            </div>
                            <button class="mission-next-btn" id="next-context-byrum-btn">
                                ${ne<ye.length-1?b(i("verber_next_task")):b(i("verber_restart"))}
                            </button>
                        `,l.querySelector("#next-context-byrum-btn").onclick=()=>{ne=(ne+1)%ye.length,$e()})):(a.classList.add("wrong-shake"),l.innerHTML=`
                        <div style="color: #f87171; font-size: 1.05rem; font-weight: 700;">
                            ✗ Ikke i denne situation. Prøv igen!
                        </div>
                    `,setTimeout(()=>a.classList.remove("wrong-shake"),600)))},n.appendChild(a)}),T.appendChild(n),T.appendChild(l)}$e(),re.appendChild(T),C.appendChild(re);const oe=document.createElement("div");oe.className="verber-panel",oe.dataset.panel="tab_historie";const ae=[{title:"1. En gåtur gennem byen",steps:[{q:"1. Hvad gør Sofie på gågaden?",options:[{text:"Hun går en tur i det fine vejr",correct:!0},{text:"Hun sover på gaden",correct:!1},{text:"Hun maler bilerne",correct:!1}]},{q:"2. Hvem møder hun ved caféen?",options:[{text:"Hun møder sin gode ven Peter",correct:!0},{text:"Hun møder en løve",correct:!1},{text:"Hun flyver op i skyerne",correct:!1}]},{q:"3. Hvad gør de da de ser hinanden?",options:[{text:"De smiler og hilser pænt",correct:!0},{text:"De råber og skændes",correct:!1},{text:"De løber væk",correct:!1}]}]},{title:"2. På to hjul",steps:[{q:"1. Hvordan transporterer Lars sig?",options:[{text:"Han cykler på sin grønne cykel",correct:!0},{text:"Han svømmer i kanalen",correct:!1},{text:"Han klatrer over taget",correct:!1}]},{q:"2. Hvad gør han ved fodgængerfeltet?",options:[{text:"Han stopper pænt for de gående",correct:!0},{text:"Han lukker øjnene",correct:!1},{text:"Han kaster cyklen væk",correct:!1}]},{q:"3. Hvad gør han bagefter?",options:[{text:"Han kører videre mod sit arbejde",correct:!0},{text:"Han lægger sig til at sove",correct:!1},{text:"Han synger i mikrofon",correct:!1}]}]},{title:"3. Indkøb og ærinder",steps:[{q:"1. Hvad kigger kvinden på i butikken?",options:[{text:"Hun kigger på de friske madvarer",correct:!0},{text:"Hun kigger på en raket",correct:!1},{text:"Hun kaster en bold",correct:!1}]},{q:"2. Hvad henter hun ved disken?",options:[{text:"Hun henter sin pose med grøntsager",correct:!0},{text:"Hun henter en stor kuffert",correct:!1},{text:"Hun taber sine sko",correct:!1}]},{q:"3. Hvor går hun hen bagefter?",options:[{text:"Hun går hjem til sin lejlighed",correct:!0},{text:"Hun svømmer over søen",correct:!1},{text:"Hun bygger et telt",correct:!1}]}]},{title:"4. Anders bringer pakker ud",steps:[{q:"1. Hvad laver Anders på fortovet?",options:[{text:"Han bringer pakker ud til beboerne",correct:!0},{text:"Han sover på asfalten",correct:!1},{text:"Han spiser en stor kage",correct:!1}]},{q:"2. Hvad bærer han i armene?",options:[{text:"Han bærer en stak papkasser",correct:!0},{text:"Han bærer en levende krokodille",correct:!1},{text:"Han bærer en spand maling",correct:!1}]},{q:"3. Hvad gør kvinden på bænken lige ved siden af?",options:[{text:"Hun kigger på sit ur og venter",correct:!0},{text:"Hun hopper i faldskærm",correct:!1},{text:"Hun spiller trommer",correct:!1}]}]},{title:"5. Den glemte paraply",steps:[{q:"1. Hvad gør Sarah, da det pludselig begynder at regne?",options:[{text:"Hun går hurtigt ind på den hyggelige café",correct:!0},{text:"Hun lægger sig til at sove på fortovet",correct:!1},{text:"Hun klatrer op i en lygtepæl",correct:!1}]},{q:"2. Hvad gør hun ved kassen, da hun bestiller kaffe?",options:[{text:"Hun kigger i sin taske og finder pengene frem",correct:!0},{text:"Hun smider kaffen på gulvet",correct:!1},{text:"Hun løber ud af bagdøren",correct:!1}]},{q:"3. Hvad opdager tjeneren, da Sarah forlader caféen?",options:[{text:"Tjeneren ser hendes glemte paraply og bringer den til hende",correct:!0},{text:"Tjeneren kaster med kopper",correct:!1},{text:"Tjeneren maler væggen rød",correct:!1}]}]},{title:"6. Den lille bortløbne hund",steps:[{q:"1. Hvad ser Mads løbe forvirret rundt på gågaden?",options:[{text:"Han ser en lille hund, der leder efter sin ejer",correct:!0},{text:"Han ser en vild tiger i fuld fart",correct:!1},{text:"Han ser en flyvende tallerken",correct:!1}]},{q:"2. Hvad gør han for at hjælpe hunden?",options:[{text:"Han stopper op og kalder roligt på den",correct:!0},{text:"Han sparker til en lygtepæl",correct:!1},{text:"Han hopper i havnebassinet",correct:!1}]},{q:"3. Hvad sker der, da ejeren kommer løbende?",options:[{text:"Ejeren smiler taknemmeligt og henter sin hund",correct:!0},{text:"Ejeren bygger et sandslot",correct:!1},{text:"Ejeren kører væk i en traktor",correct:!1}]}]},{title:"7. Indkøbsturen til weekenden",steps:[{q:"1. Hvor cykler familien hen lørdag formiddag?",options:[{text:"De cykler hen til supermarkedet på torvet",correct:!0},{text:"De cykler direkte ud i havet",correct:!1},{text:"De cykler op på taget af rådhuset",correct:!1}]},{q:"2. Hvad gør de inde i butikken?",options:[{text:"De handler friske grøntsager og brød",correct:!0},{text:"De leger gemmeleg i fryseren",correct:!1},{text:"De synger i en megafon",correct:!1}]},{q:"3. Hvad gør de, da de kommer hjem med bæreposerne?",options:[{text:"De sætter maden på plads i køleskabet",correct:!0},{text:"De kaster poserne ud ad vinduet",correct:!1},{text:"De klipper poserne i små stykker",correct:!1}]}]},{title:"8. En hjælpende hånd ved krydset",steps:[{q:"1. Hvem venter tålmodigt ved det røde lyssignal?",options:[{text:"En ældre mand med en tung indkøbstaske",correct:!0},{text:"En pingvin i smoking",correct:!1},{text:"En klovn på stylter",correct:!1}]},{q:"2. Hvad gør en ung kvinde, da lyset skifter til grønt?",options:[{text:"Hun hjælper manden og følger ham sikkert over vejen",correct:!0},{text:"Hun løber væk i panik",correct:!1},{text:"Hun lægger sig til at sove",correct:!1}]},{q:"3. Hvad gør den ældre mand som tak?",options:[{text:"Han smiler varmt og takker for hjælpen",correct:!0},{text:"Han kaster sin taske i kanalen",correct:!1},{text:"Han råber ad en bus",correct:!1}]}]}];let I=0;const H=document.createElement("div");H.className="story-container";function we(){H.innerHTML="";const e=ae[I],t=document.createElement("div");t.className="story-nav-pills",ae.forEach((l,o)=>{const a=document.createElement("button");a.className=`story-nav-btn ${o===I?"active":""}`,a.textContent=`Historie ${o+1}`,a.onclick=()=>{I=o,we()},t.appendChild(a)}),H.appendChild(t);const r=document.createElement("h2");r.style.fontSize="1.8rem",r.style.marginBottom="0.4rem",r.style.textAlign="center",r.textContent=e.title,H.appendChild(r);const d=document.createElement("p");d.style.color="#94a3b8",d.style.textAlign="center",d.style.marginBottom="1.8rem",d.textContent="Vælg det rigtige verbum for at bygge historien:",H.appendChild(d);const s=document.createElement("div");e.steps.forEach((l,o)=>{const a=document.createElement("div");a.className=`story-step-card ${o===0?"active-step":""}`,a.id=`byrum-step-${o}`,o>0&&(a.style.opacity="0.35",a.style.pointerEvents="none");const g=document.createElement("h4");g.style.marginBottom="0.6rem",g.innerHTML=E(l.q),Y(g),a.appendChild(g);const v=document.createElement("div");v.className="story-options-row";const u=document.createElement("div");V(l.options).forEach(c=>{const p=document.createElement("button");p.className="story-opt-btn",p.textContent=c.text,p.onclick=()=>{if(c.correct){p.classList.add("correct"),u.innerHTML=`<div style="color: #4ade80; font-weight: 700; margin-top: 0.6rem;">${i("verber_correct")}</div>`,v.querySelectorAll(".story-opt-btn").forEach(f=>f.style.pointerEvents="none");const h=s.querySelector(`#byrum-step-${o+1}`);if(h)h.style.opacity="1",h.style.pointerEvents="auto",h.classList.add("active-step");else{const f=H.querySelector("#byrum-story-complete");f&&(f.style.display="block")}}else p.classList.add("wrong"),u.innerHTML=`<div style="color: #f87171; font-weight: 700; margin-top: 0.6rem;">${i("verber_wrong")}</div>`,setTimeout(()=>p.classList.remove("wrong"),700)},v.appendChild(p)}),a.appendChild(v),a.appendChild(u),s.appendChild(a)}),H.appendChild(s);const n=document.createElement("div");n.id="byrum-story-complete",n.className="story-explanation-box",n.style.display="none",n.innerHTML=`
            <div style="font-size: 1.25rem; font-weight: 800; margin-bottom: 0.5rem; color: #4ade80;">
                ${b(i("verber_story_complete"))}
            </div>
            <button class="mission-next-btn" id="next-byrum-story-btn">
                ${I<ae.length-1?b(i("verber_next_story")):b(i("verber_restart"))}
            </button>
        `,H.appendChild(n),n.querySelector("#next-byrum-story-btn").onclick=()=>{I=(I+1)%ae.length,we()}}we(),oe.appendChild(H),C.appendChild(oe);const se=document.createElement("div");se.className="verber-panel",se.dataset.panel="tab_synonym_antonym";const ze=[{type:"synonym",word:"at kigge",prompt:"Hvilket verbum er et synonym (betyder næsten det samme som):",options:[{text:"at se",correct:!0},{text:"at sove",correct:!1},{text:"at spise",correct:!1}]},{type:"antonym",word:"at gå",prompt:"Hvilket verbum er et antonym (det modsatte af):",options:[{text:"at stoppe",correct:!0},{text:"at løbe",correct:!1},{text:"at smile",correct:!1}]},{type:"antonym",word:"at finde",prompt:"Hvilket verbum er et antonym (det modsatte af):",options:[{text:"at miste",correct:!0},{text:"at hente",correct:!1},{text:"at kigge",correct:!1}]},{type:"synonym",word:"at handle",prompt:"Hvilket verbum er et synonym (betyder næsten det samme som):",options:[{text:"at købe ind",correct:!0},{text:"at danse",correct:!1},{text:"at råbe",correct:!1}]},{type:"antonym",word:"at smile",prompt:"Hvilket verbum er et antonym (det modsatte af):",options:[{text:"at græde",correct:!0},{text:"at grine",correct:!1},{text:"at gå",correct:!1}]},{type:"synonym",word:"at køre",prompt:"Hvilket verbum er et synonym (betyder næsten det samme som):",options:[{text:"at transportere sig",correct:!0},{text:"at sove",correct:!1},{text:"at spise",correct:!1}]},{type:"antonym",word:"at komme",prompt:"Hvilket verbum er et antonym (det modsatte af):",options:[{text:"at gå væk / forlade",correct:!0},{text:"at ankomme",correct:!1},{text:"at smile",correct:!1}]},{type:"synonym",word:"at hjælpe",prompt:"Hvilket verbum er et synonym (betyder næsten det samme som):",options:[{text:"at assistere / støtte",correct:!0},{text:"at drille",correct:!1},{text:"at sove",correct:!1}]},{type:"antonym",word:"at hente",prompt:"Hvilket verbum er et antonym (det modsatte af):",options:[{text:"at aflevere",correct:!0},{text:"at tage",correct:!1},{text:"at løbe",correct:!1}]},{type:"synonym",word:"at bo",prompt:"Hvilket verbum er et synonym (betyder næsten det samme som):",options:[{text:"at have hjemme",correct:!0},{text:"at rejse",correct:!1},{text:"at spise",correct:!1}]},{type:"antonym",word:"at starte",prompt:"Hvilket verbum er et antonym (det modsatte af):",options:[{text:"at stoppe / standse",correct:!0},{text:"at begynde",correct:!1},{text:"at køre",correct:!1}]},{type:"synonym",word:"at bringe",prompt:"Hvilket verbum er et synonym (betyder næsten det samme som):",options:[{text:"at levere / aflevere",correct:!0},{text:"at miste",correct:!1},{text:"at synge",correct:!1}]}];let ie=0;const L=document.createElement("div");L.className="synonym-card";function je(){L.innerHTML="";const e=ze[ie],t=q(),r=t!=="da"?qe(e.prompt,t):"",d=e.type==="synonym",s=document.createElement("div");s.className=`synonym-type-badge ${d?"badge-type-synonym":"badge-type-antonym"}`,s.textContent=d?"Find synonym (samme betydning)":"Find antonym (modsætning)",L.appendChild(s);const n=document.createElement("div");n.style.color="#cbd5e1",n.style.fontSize="1.1rem",n.style.marginBottom="0.5rem",n.innerHTML=`
            <div>${e.prompt}</div>
            ${r?`<div style="font-size: 0.95rem; color: #fca5a5; font-style: italic; margin-top: 0.25rem;">(${r})</div>`:""}
        `,L.appendChild(n);const l=document.createElement("div");l.className="synonym-target-word",l.innerHTML=`<span>${e.word}</span>`,L.appendChild(l);const o=document.createElement("div");o.className="mission-options-grid";const a=document.createElement("div");a.style.marginTop="1.5rem",V(e.options).forEach(g=>{const v=document.createElement("button");v.className="mission-opt-btn",v.textContent=g.text,v.onclick=()=>{g.correct?(v.classList.add("correct"),o.querySelectorAll(".mission-opt-btn").forEach(u=>u.style.pointerEvents="none"),a.innerHTML=`
                        <div style="color: #4ade80; font-size: 1.25rem; font-weight: 800; margin-bottom: 0.8rem;">
                            ${b(i("verber_correct"))}
                        </div>
                        <button class="mission-next-btn" id="next-byrum-synonym-btn">
                            ${ie<ze.length-1?b(i("verber_next_task")):b(i("verber_restart"))}
                        </button>
                    `,a.querySelector("#next-byrum-synonym-btn").onclick=()=>{ie=(ie+1)%ze.length,je()}):(v.classList.add("wrong"),a.innerHTML=`
                        <div style="color: #f87171; font-size: 1.1rem; font-weight: 700;">
                            ${b(i("verber_wrong"))}
                        </div>
                    `,setTimeout(()=>v.classList.remove("wrong"),700))},o.appendChild(v)}),L.appendChild(o),L.appendChild(a)}je(),se.appendChild(L),C.appendChild(se);const de=document.createElement("div");de.className="verber-panel",de.dataset.panel="tab_saetning";const Q=document.createElement("div");Q.className="sentence-builder-card";const le=document.createElement("div");le.className="sb-sub-nav";const D=document.createElement("button");D.className="sb-sub-btn active",D.innerHTML="1. Udforsk og byg selv";const A=document.createElement("button");A.className="sb-sub-btn",A.innerHTML="2. Opgave og puslespil",le.appendChild(D),le.appendChild(A),Q.appendChild(le);const _=document.createElement("div");_.className="sb-free-container";const y=document.createElement("div");y.className="sb-challenge-container",y.style.display="none",Q.appendChild(_),Q.appendChild(y),D.onclick=()=>{D.classList.add("active"),A.classList.remove("active"),_.style.display="block",y.style.display="none"},A.onclick=()=>{A.classList.add("active"),D.classList.remove("active"),_.style.display="none",y.style.display="block"};function Ne(){const e=q(),t=Ve(e),r=$(0,e),d=$(1,e),s=$(2,e),n=$(3,e);_.innerHTML=`
            <div style="text-align: center; margin-bottom: 1.5rem;">
                <h3 style="font-size: 1.7rem; color: white; margin-bottom: 0.4rem;">Byg dine egne sætninger i byrummet</h3>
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
                <div class="grammar-legend-item"><span class="legend-chip chip-substantiv"></span> ${r.danish} <span class="legend-trans">(${r.translation})</span></div>
                <div class="grammar-legend-item"><span class="legend-chip chip-verbum"></span> ${d.danish} <span class="legend-trans">(${d.translation})</span></div>
                <div class="grammar-legend-item"><span class="legend-chip chip-substantiv"></span> ${s.danish} <span class="legend-trans">(${s.translation})</span></div>
                <div class="grammar-legend-item"><span class="legend-chip chip-sted"></span> ${n.danish} <span class="legend-trans">(${n.translation})</span></div>
            </div>

            <div id="free-builder-rows-byrum-verb"></div>

            <!-- Live Output Sentence -->
            <div class="sb-live-box">
                <div class="sb-live-label">Din samlede sætning</div>
                <div class="sb-live-sentence" id="free-live-sentence-byrum-verb"></div>
                <button class="sb-listen-btn" id="free-listen-btn-byrum-verb">
                    Hør udtale
                </button>
            </div>
        `;const l=[{id:"subjekt",rawQuestion:"Hvem taler vi om?",title:`${r.danish} <span class="sb-cat-trans">(${r.translation})</span> – Hvem taler vi om?`,role:`Subjekt (${r.translation})`,catClass:"sb-cat-subjekt",badgeClass:"badge-cat-subjekt",options:["Manden","Kvinden","Børnene","Cyklisten","Chaufføren","Vennerne","Turisten","Naboen"]},{id:"verbum",rawQuestion:"Hvad laver personen / dyret?",title:`${d.danish} <span class="sb-cat-trans">(${d.translation})</span> – Hvad laver personen / dyret?`,role:`Verbum (${d.translation})`,catClass:"sb-cat-verbum",badgeClass:"badge-cat-verbum",options:["går på","cykler på","møder","venter på","kigger på","henter","hjælper med","kører i"]},{id:"objekt",rawQuestion:"Hvilken genstand eller person?",title:`${s.danish} <span class="sb-cat-trans">(${s.translation})</span> – Hvilken genstand eller person?`,role:`Objekt (${s.translation})`,catClass:"sb-cat-objekt",badgeClass:"badge-cat-objekt",options:["en ven","en cykel","en rød bus","et butiksvindue","frisk brød","de tunge poser","en bil","en vej"]},{id:"sted",rawQuestion:"Hvor i byrummet sker det?",title:`${n.danish} <span class="sb-cat-trans">(${n.translation})</span> – Hvor i byrummet sker det?`,role:`Sted (${n.translation})`,catClass:"sb-cat-sted",badgeClass:"badge-cat-sted",options:["på gaden","på cykelstien","ved lyskrydset","ved stoppestedet","på torvet","i byen","foran butikken","på fortovet"]}];let o=["Manden","cykler på","en cykel","på cykelstien"];const a=_.querySelector("#free-builder-rows-byrum-verb"),g=_.querySelector("#free-live-sentence-byrum-verb"),v=_.querySelector("#free-listen-btn-byrum-verb");function u(){g.innerHTML=`
                <span class="grammar-word word-substantiv">${o[0]}</span>
                <span class="grammar-word word-verbum">${o[1]}</span>
                <span class="grammar-word word-substantiv">${o[2]}</span>
                <span class="grammar-word word-sted">${o[3]}</span>.
            `}v.onclick=()=>{z(`${o[0]} ${o[1]} ${o[2]} ${o[3]}`)},l.forEach((c,p)=>{const h=document.createElement("div");h.className=`sb-category-row ${c.catClass}`;const f=e!=="da"?Pe(c.rawQuestion,e):"";h.innerHTML=`
                <div class="sb-category-header">
                    <div class="sb-category-title" style="display: flex; align-items: center; gap: 0.4rem; flex-wrap: wrap;">
                        <span>${c.title}</span>
                        ${f?`<span class="sb-cat-trans" style="font-size: 0.88rem; opacity: 0.85; font-weight: normal; color: #fca5a5;">(${f})</span>`:""}
                    </div>
                    <span class="sb-category-badge ${c.badgeClass}">${c.role}</span>
                </div>
                <div class="sb-chips-grid"></div>
            `;const M=h.querySelector(".sb-chips-grid");c.options.forEach(x=>{const k=document.createElement("button");k.className=`sb-chip-btn ${o[p]===x?"selected":""}`,k.textContent=x,k.onclick=()=>{o[p]=x,M.querySelectorAll(".sb-chip-btn").forEach(Me=>Me.classList.remove("selected")),k.classList.add("selected"),u(),z(x)},M.appendChild(k)}),a.appendChild(h)}),u()}const U=[{context:"Morgensolen skinner foran et hus, og en mand gør sin cykel klar.",subjekt:"Manden",objekt:"på en cykel",sted:"på cykelstien ved vejen",questionPrompt:"Hvad gør manden på en cykel på cykelstien?",correctVerb:"cykler",distractors:["sover","koger","drikker"],pedagogyNote:"Man cykler på en to-hjulet cykel for at komme hurtigt frem."},{context:"To gode venner møder hinanden på vejen foran skolen.",subjekt:"Vennerne",objekt:"hinanden",sted:"på gaden",questionPrompt:"Hvad gør vennerne med hinanden på gaden?",correctVerb:"møder",distractors:["taber","steger","falder"],pedagogyNote:"Man møder andre mennesker, når man støder ind i dem i byen."},{context:"Kvinden åbner døren til butikken for at handle ind.",subjekt:"Kvinden",objekt:"friske varer",sted:"i butikken",questionPrompt:"Hvad gør kvinden med friske varer i butikken?",correctVerb:"handler",distractors:["flyver","svømmer","sover"],pedagogyNote:"At handle betyder at købe varer ind i butikken."},{context:"Manden holder stille med sin bil foran et hus og venter.",subjekt:"Manden i bilen",objekt:"på sin ven",sted:"ved vejen",questionPrompt:"Hvad gør manden i bilen på vejen?",correctVerb:"venter på",distractors:["læser i","koger","kaster"],pedagogyNote:"Man venter på transportmidler eller på sin ven."},{context:"Børnene har skoletasker på ryggen og går glade i skole.",subjekt:"Børnene",objekt:"til fods",sted:"i skole",questionPrompt:"Hvad gør børnene til fods i skole?",correctVerb:"går",distractors:["koger","bager","drikker"],pedagogyNote:"At gå er at bevæge sig fremad på sine egne fødder."},{context:"Trafiklyset skifter til rødt foran et hus, og en bil skal standse på vejen.",subjekt:"Chaufføren",objekt:"den store bil",sted:"ved lyskrydset",questionPrompt:"Hvad gør chaufføren med bilen ved lyskrydset?",correctVerb:"stopper",distractors:["drikker","sover","lægger"],pedagogyNote:"Chaufføren stopper køretøjet, når lyset er rødt."},{context:"Turisten kigger på døren til museet og leder efter vejen foran et hus.",subjekt:"Turisten",objekt:"et stort bykort",sted:"på vejen",questionPrompt:"Hvad gør turisten med et stort bykort på vejen?",correctVerb:"kigger på",distractors:["steger","hopper","falder"],pedagogyNote:"Man kigger på noget med sine øjne for at orientere sig."},{context:"Manden går på vejen sammen med sin hund foran døren til naboens hus.",subjekt:"Manden og hunden",objekt:"de tunge poser",sted:"foran døren",questionPrompt:"Hvad gør manden og hunden foran døren?",correctVerb:"hjælper med",distractors:["cykler i","flyver over","mister"],pedagogyNote:"Det er god stil at hjælpe andre, når poserne er tunge."}];w=0;const Be=new Set;function ce(){y.innerHTML="";const e=U[w],t=document.createElement("div");t.className="sb-task-header";const r=document.createElement("div");r.innerHTML=`
            <div style="font-size: 0.85rem; color: #f87171; font-weight: 800; text-transform: uppercase;">
                Udfordring ${w+1} af ${U.length}
            </div>
            <h3 style="font-size: 1.5rem; color: white; margin: 0.2rem 0;">Find handlingen og saml puslespillet</h3>
        `,t.appendChild(r);const d=document.createElement("div");d.className="sb-task-pills",U.forEach((M,x)=>{const k=document.createElement("div");k.className=`sb-task-pill ${x===w?"active":""} ${Be.has(x)?"done":""}`,k.textContent=x+1,k.onclick=()=>{w=x,ce()},d.appendChild(k)}),t.appendChild(d),y.appendChild(t);const s=q(),n=$(0,s),l=$(1,s),o=$(2,s),a=$(3,s),g=s!=="da"?Ie(e.context,s):"",v=s!=="da"?De(e.questionPrompt,s):"",u=document.createElement("div");u.className="sb-context-card",u.innerHTML=`
            <div class="sb-context-title" style="display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.25rem; text-align: center;">
                <div><em>${E(e.context)}</em></div>
                ${g?`<div class="sb-context-trans" style="font-size: 0.92rem; opacity: 0.9; color: #fca5a5; font-style: italic;">(${g})</div>`:""}
            </div>
            <div class="sb-context-elements">
                <div class="sb-context-chip subjekt">
                    <span class="sb-chip-role">${n.danish} <span class="chip-trans">(${n.translation})</span></span>
                    <span>${E(e.subjekt)}</span>
                </div>
                <div class="sb-context-chip objekt">
                    <span class="sb-chip-role">${o.danish} <span class="chip-trans">(${o.translation})</span></span>
                    <span>${E(e.objekt)}</span>
                </div>
                <div class="sb-context-chip sted">
                    <span class="sb-chip-role">${a.danish} <span class="chip-trans">(${a.translation})</span></span>
                    <span>${E(e.sted)}</span>
                </div>
            </div>
        `,Y(u),y.appendChild(u);const c=document.createElement("div");c.className="sb-question-box",c.innerHTML=`
            <div style="font-size: 0.92rem; color: #f87171; font-weight: 800; text-transform: uppercase; margin-bottom: 0.35rem; letter-spacing: 0.5px;">
                Spørgsmål 2: ${l.danish} <span style="opacity: 0.85; font-weight: 600; text-transform: none;">(${l.translation})</span> – Handlingen
            </div>
            <div class="sb-question-text">
                ${E(e.questionPrompt)}
                ${v?`<div style="font-size: 0.92rem; opacity: 0.88; font-weight: normal; margin-top: 0.25rem; color: #fca5a5; font-style: italic;">(${v})</div>`:""}
            </div>
        `,Y(c),y.appendChild(c);const p=document.createElement("div");p.className="sb-options-grid";const h=V([e.correctVerb,...e.distractors]),f=document.createElement("div");f.className="sb-puzzle-section",f.style.display="none",h.forEach(M=>{const x=document.createElement("button");x.className="sb-option-btn",x.textContent=M,x.onclick=()=>{x.classList.contains("correct")||(M===e.correctVerb?(x.classList.add("correct"),p.querySelectorAll(".sb-option-btn").forEach(k=>{k!==x&&(k.style.opacity="0.4"),k.style.pointerEvents="none"}),z(M),Se(f,e),f.style.display="block",f.scrollIntoView({behavior:"smooth",block:"nearest"})):(x.classList.add("incorrect"),z("Nej, prøv igen"),setTimeout(()=>x.classList.remove("incorrect"),600)))},p.appendChild(x)}),y.appendChild(p),y.appendChild(f)}function Se(e,t){const r=q();e.innerHTML=`
            <div class="sb-puzzle-title">
                Trin 2: Puslespillet – saml hele sætningen!
            </div>
            <div class="sb-puzzle-desc">
                Klik på brikkerne i den rigtige danske ordstilling: <strong>1. Hvem ➔ 2. Handling (V2) ➔ 3. Hvilken ting ➔ 4. Hvor</strong>.
            </div>

            <!-- 4 Slots -->
            <div class="sb-puzzle-slots" id="byrum-puzzle-slots-verb">
                <div class="sb-puzzle-slot slot-0" data-idx="0">
                    ${W(0,r)}
                </div>
                <div class="sb-puzzle-slot slot-1" data-idx="1">
                    ${W(1,r,"[Verbum - V2]")}
                </div>
                <div class="sb-puzzle-slot slot-2" data-idx="2">
                    ${W(2,r)}
                </div>
                <div class="sb-puzzle-slot slot-3" data-idx="3">
                    ${W(3,r)}
                </div>
            </div>

            <!-- Bank of chips -->
            <div class="sb-puzzle-bank" id="byrum-puzzle-bank-verb"></div>

            <!-- Feedback -->
            <div class="sb-feedback-box" id="byrum-puzzle-feedback-verb"></div>
        `;const d=[t.subjekt,t.correctVerb,t.objekt,t.sted],s=V(d);let n=[null,null,null,null];const l=e.querySelector("#byrum-puzzle-slots-verb"),o=e.querySelector("#byrum-puzzle-bank-verb"),a=e.querySelector("#byrum-puzzle-feedback-verb");function g(){l.querySelectorAll(".sb-puzzle-slot").forEach((c,p)=>{const h=n[p],f=$(p,r,p===1?"[Verbum - V2]":null);h?(c.className=`sb-puzzle-slot filled slot-${p}`,c.innerHTML=Ke(h,f.role),c.onclick=()=>{n[p]=null,g()}):(c.className=`sb-puzzle-slot slot-${p}`,c.innerHTML=W(p,r,p===1?"[Verbum - V2]":null),c.onclick=null)}),o.innerHTML="";const u={};n.filter(Boolean).forEach(c=>u[c]=(u[c]||0)+1),s.forEach(c=>{const p=document.createElement("button");p.className="sb-puzzle-chip",p.textContent=c,(u[c]||0)>0?(p.classList.add("placed"),u[c]--):p.onclick=()=>{const f=n.indexOf(null);f!==-1&&(n[f]=c,z(c),g())},o.appendChild(p)}),n.includes(null)?a.innerHTML="":v()}function v(){const u=n.every((p,h)=>p===d[h]),c=`${n[0]} ${n[1]} ${n[2]} ${n[3]}.`;u?(Be.add(w),z(c),a.innerHTML=`
                    <div class="sb-feedback-msg success">
                        ${b(i("verber_sb_success"))} "<strong>${c}</strong>" ✓
                    </div>
                    <div style="color: #94a3b8; font-size: 0.95rem; margin-bottom: 0.8rem;">
                        ${t.pedagogyNote}
                    </div>
                    <div class="sb-action-row">
                        <button class="sb-listen-btn" id="byrum-listen-full-verb">
                            Hør sætningen igen
                        </button>
                        <button class="sb-action-btn" id="byrum-next-btn-verb">
                            ${w<U.length-1?b(i("verber_next_task")):b(i("verber_restart"))}
                        </button>
                    </div>
                `,a.querySelector("#byrum-listen-full-verb").onclick=()=>z(c),a.querySelector("#byrum-next-btn-verb").onclick=()=>{w=(w+1)%U.length,ce()}):(a.innerHTML=`
                    <div class="sb-feedback-msg error">
                        ${i("verber_sb_order_error")}
                    </div>
                    <div style="color: #94a3b8; font-size: 0.95rem; margin-bottom: 0.6rem;">
                        ${i("verber_sb_order_reminder")}
                    </div>
                    <button class="sb-action-btn" id="byrum-retry-btn-verb" style="background: #475569;">
                        ${i("verber_sb_reset")}
                    </button>
                `,a.querySelector("#byrum-retry-btn-verb").onclick=()=>{n=[null,null,null,null],g()})}g()}Ne(),ce(),de.appendChild(Q),C.appendChild(de);const pe=document.createElement("div");pe.className="verber-panel",pe.dataset.panel="tab_tid_boejning";const be=[{marker:"I går",hint:"peger på fortiden ➔ Datid",sentenceBefore:"I går",sentenceAfter:"Jens en lang tur gennem byens gader.",baseVerb:"at gå",options:[{text:"gik",form:"Datid",correct:!0},{text:"går",form:"Nutid",correct:!1}],explanation:'"I går" viser, at handlingen skete i fortiden, så verbet skal stå i datid (gik).'},{marker:"Lige nu",hint:"peger på nutiden ➔ Nutid",sentenceBefore:"Lige nu",sentenceAfter:"manden sikkert over fodgængerfeltet.",baseVerb:"at cykle",options:[{text:"cykler",form:"Nutid",correct:!0},{text:"cyklede",form:"Datid",correct:!1}],explanation:'"Lige nu" viser, at handlingen sker i dette øjeblik, så verbet skal stå i nutid (cykler).'},{marker:"I morges",hint:"peger på fortiden ➔ Datid",sentenceBefore:"I morges",sentenceAfter:"hun sin gamle ven ved butikken.",baseVerb:"at møde",options:[{text:"mødte",form:"Datid",correct:!0},{text:"møder",form:"Nutid",correct:!1}],explanation:'"I morges" viser, at handlingen skete tidligere (fortid), så verbet skal stå i datid (mødte).'},{marker:"Hver dag",hint:"peger på en vane / nutid ➔ Nutid",sentenceBefore:"Hver dag",sentenceAfter:"den blå bybus forbi klokken ti.",baseVerb:"at køre",options:[{text:"kører",form:"Nutid",correct:!0},{text:"kørte",form:"Datid",correct:!1}],explanation:'"Hver dag" viser en gentagen vane i nutid, så verbet skal stå i nutid (kører).'},{marker:"I går aftes",hint:"peger på fortiden ➔ Datid",sentenceBefore:"I går aftes",sentenceAfter:"de en pakke i butikken.",baseVerb:"at hente",options:[{text:"hentede",form:"Datid",correct:!0},{text:"henter",form:"Nutid",correct:!1}],explanation:'"I går aftes" viser en afsluttet handling i fortiden, så verbet skal stå i datid (hentede).'},{marker:"Nu",sentenceBefore:"Nu",sentenceAfter:"kvinden tålmodigt på bænken ved stoppestedet.",baseVerb:"at vente",options:[{text:"venter",form:"Nutid",correct:!0},{text:"ventede",form:"Datid",correct:!1}],explanation:'"Nu" angiver nutid, så verbet skal stå i nutid (venter).'},{marker:"Sidste sommer",sentenceBefore:"Sidste sommer",sentenceAfter:"hun i en hyggelig lejlighed midt i byen.",baseVerb:"at bo",options:[{text:"boede",form:"Datid",correct:!0},{text:"bor",form:"Nutid",correct:!1}],explanation:'"Sidste sommer" viser fortid, så verbet skal stå i datid (boede).'},{marker:"I dette øjeblik",sentenceBefore:"I dette øjeblik",sentenceAfter:"to venner varmt til hinanden på fortovet.",baseVerb:"at smile",options:[{text:"smiler",form:"Nutid",correct:!0},{text:"smilede",form:"Datid",correct:!1}],explanation:'"I dette øjeblik" viser nutid, så verbet skal stå i nutid (smiler).'},{marker:"I forgårs",sentenceBefore:"I forgårs",sentenceAfter:"Mads sin pung i bussen.",baseVerb:"at miste",options:[{text:"mistede",form:"Datid",correct:!0},{text:"mister",form:"Nutid",correct:!1}],explanation:'"I forgårs" angiver en afsluttet handling i fortiden, så verbet skal stå i datid (mistede).'},{marker:"Altid",sentenceBefore:"Bilisterne",sentenceAfter:"altid pænt for fodgængerne ved overgangen.",baseVerb:"at stoppe",options:[{text:"stopper",form:"Nutid",correct:!0},{text:"stoppede",form:"Datid",correct:!1}],explanation:'"Altid" udtrykker en generel regel i nutid, så verbet skal stå i nutid (stopper).'},{marker:"I morges kl. 8",sentenceBefore:"I morges kl. 8",sentenceAfter:"børnene glade hen til skolen.",baseVerb:"at gå",options:[{text:"gik",form:"Datid",correct:!0},{text:"går",form:"Nutid",correct:!1}],explanation:'"I morges" peger på en bestemt tid i fortiden, så verbet skal stå i datid (gik).'},{marker:"Lige straks",sentenceBefore:"Lige straks",sentenceAfter:"den næste bus om hjørnet.",baseVerb:"at komme",options:[{text:"kommer",form:"Nutid",correct:!0},{text:"kom",form:"Datid",correct:!1}],explanation:'"Lige straks" bruges med nutidsform (kommer) til at udtrykke en forestående handling.'}];let K=0;const F=document.createElement("div");F.className="exercise-card";function Te(){F.innerHTML="";const e=be[K],t=document.createElement("div");t.className="time-marker-badge",t.textContent=`Opgave ${K+1} af ${be.length} • Tidsmarkør: "${e.marker}"`,F.appendChild(t);const r=document.createElement("h3");r.style.fontSize="1.35rem",r.style.color="#f8fafc",r.style.margin="0.5rem 0 0.8rem",r.textContent=`Vælg den rigtige form af ${e.baseVerb}:`,F.appendChild(r);const d=document.createElement("div");if(d.className="time-sentence-box",d.innerHTML=`<mark>${e.sentenceBefore}</mark> ________ ${e.sentenceAfter} <span style="color: #94a3b8; font-size: 1.05rem;">(${e.baseVerb})</span>`,F.appendChild(d),K<5&&e.hint){const l=document.createElement("div");l.style.color="#cbd5e1",l.style.fontSize="0.95rem",l.style.fontWeight="600",l.style.marginBottom="1rem",l.textContent=`Hint: "${e.marker}" ${e.hint}`,F.appendChild(l)}const s=document.createElement("div");s.className="time-options-grid";const n=document.createElement("div");n.style.marginTop="1.2rem",V(e.options).forEach(l=>{const o=document.createElement("button");o.className="time-opt-btn",o.innerHTML=`
                <span>${l.text}</span>
                <span class="form-label">${l.form}</span>
            `,o.onclick=()=>{l.correct?(o.classList.add("correct"),s.querySelectorAll(".time-opt-btn").forEach(a=>a.style.pointerEvents="none"),d.innerHTML=`<mark>${e.sentenceBefore}</mark> <strong style="color: #4ade80; text-decoration: underline;">${l.text}</strong> ${e.sentenceAfter}`,n.innerHTML=`
                        <div style="color: #4ade80; font-size: 1.25rem; font-weight: 800; margin-bottom: 0.5rem;">
                            ${b(i("verber_correct"))}
                        </div>
                        <div style="color: #94a3b8; font-size: 1rem; margin-bottom: 1rem;">
                            ${e.explanation}
                        </div>
                        <button class="mission-next-btn" id="next-tid-byrum-btn">
                            ${K<be.length-1?b(i("verber_next_task")):b(i("verber_restart"))}
                        </button>
                    `,n.querySelector("#next-tid-byrum-btn").onclick=()=>{K=(K+1)%be.length,Te()}):(o.classList.add("wrong"),n.innerHTML=`
                        <div style="color: #f87171; font-size: 1.1rem; font-weight: 700;">
                            ${b(i("verber_wrong"))}
                        </div>
                        <div style="color: #94a3b8; font-size: 0.95rem; margin-top: 0.3rem;">
                            ${i("verber_tid_marker_hint",{marker:e.marker})}
                        </div>
                    `,setTimeout(()=>o.classList.remove("wrong"),700))},s.appendChild(o)}),F.appendChild(s),F.appendChild(n)}Te(),pe.appendChild(F),C.appendChild(pe);const Ae=m&&(m.subPath||m.activeTab||m.tab)||"tab_vrimmel";if(ve(Ae),m&&(m.activeTab||m.subPath)&&(m.activeTab==="tab_saetning"?(A.click(),m.taskIdx!==void 0&&(w=parseInt(m.taskIdx,10)||0,ce())):m.activeTab==="tab_detektiv"&&m.taskIdx!==void 0&&(P=parseInt(m.taskIdx,10)||0,ke())),m&&m.targetVerb){const e=m.targetVerb.toLowerCase().replace(/^at\s+/,"").trim(),t=Fe.findIndex(r=>r.word.toLowerCase().includes(e)||r.nutid.toLowerCase()===e||r.datid.toLowerCase()===e);t!==-1&&(ve("tab_vrimmel"),setTimeout(()=>{const r=N.querySelectorAll(".vrimmel-hotspot");r[t]&&(r[t].click(),r[t].scrollIntoView({behavior:"smooth",block:"center"}),r[t].classList.add("b-test-spotlight"))},300))}O.appendChild(j)}export{Re as renderVerberByrumView};
