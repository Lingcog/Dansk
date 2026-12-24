import{h as e}from"./translations-bundle-YTSO-kTR.js";import{r as i}from"./designSystemIcons-BbycS5p3.js";import{a as Q,g as K}from"./index-Dxd-nDON.js";function W(E,S,j={}){E.innerHTML="",Q(K());const d=document.createElement("div");d.className="view-container tror-synes-mener-view";const c=document.createElement("div");c.className="top-bar",c.style.display="flex",c.style.justifyContent="space-between",c.style.alignItems="center",c.style.flexWrap="wrap",c.style.gap="0.8rem";const u=document.createElement("button");u.className="back-btn",u.innerHTML=`← ${e("back")}`;const B=j.from||"dagens_opgave";u.onclick=()=>S(B),c.appendChild(u);const p=document.createElement("button");p.className="back-btn",p.style.background="rgba(56, 189, 248, 0.1)",p.style.borderColor="rgba(56, 189, 248, 0.35)",p.style.color="#38bdf8",p.innerHTML=e("tsm_top_verb_hub","Se Top 100 Verber →"),p.onclick=()=>S("top100_verber"),c.appendChild(p),d.appendChild(c);function M(r){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const t=new SpeechSynthesisUtterance(r);t.lang="da-DK",t.rate=.9,window.speechSynthesis.speak(t)}const H=document.createElement("style");H.textContent=`
        .tror-synes-mener-view {
            max-width: 1150px;
            margin: 0 auto;
            padding: 1rem 1.5rem 4rem;
            color: #f8fafc;
        }
        .tror-synes-mener-view .ds-icon-emoji {
            display: none !important;
        }
        .tror-synes-mener-view .ds-icon-svg {
            display: inline-flex !important;
            align-items: center !important;
            justify-content: center !important;
            vertical-align: middle !important;
            color: currentColor !important;
        }
        .tror-synes-mener-view .ds-icon-svg svg {
            display: inline-block !important;
            vertical-align: middle !important;
        }
        .tsm-hero {
            text-align: center;
            margin-bottom: 2.2rem;
        }
        .tsm-hero h1 {
            font-size: 2.4rem;
            font-weight: 800;
            letter-spacing: -0.02em;
            margin-bottom: 0.75rem;
            background: linear-gradient(180deg, #ffffff 0%, #cbd5e1 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .tsm-hero p {
            color: #94a3b8;
            font-size: 1.1rem;
            max-width: 760px;
            margin: 0 auto 1.5rem;
            line-height: 1.6;
        }
        .tsm-core-badges {
            display: flex;
            justify-content: center;
            gap: 0.8rem;
            flex-wrap: wrap;
        }
        .tsm-pill {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            padding: 0.45rem 1.1rem;
            border-radius: 9999px;
            font-weight: 700;
            font-size: 0.88rem;
            border-width: 1px;
            border-style: solid;
            backdrop-filter: blur(8px);
            transition: all 0.2s ease;
        }
        .pill-synes { background: rgba(245, 158, 11, 0.1); border-color: rgba(245, 158, 11, 0.35); color: #fbbf24; }
        .pill-tror { background: rgba(56, 189, 248, 0.1); border-color: rgba(56, 189, 248, 0.35); color: #7dd3fc; }
        .pill-mener { background: rgba(129, 140, 248, 0.1); border-color: rgba(129, 140, 248, 0.35); color: #a5b4fc; }
        .pill-ved { background: rgba(52, 211, 153, 0.1); border-color: rgba(52, 211, 153, 0.35); color: #6ee7b7; }

        /* Tabs Navigation - Kølig skandinavisk */
        .tsm-tabs-menu {
            display: flex;
            gap: 0.5rem;
            margin: 2rem 0;
            flex-wrap: wrap;
            background: #0f172a;
            padding: 0.45rem;
            border-radius: 14px;
            border: 1px solid rgba(255, 255, 255, 0.08);
        }
        .tsm-tab-btn {
            background: transparent;
            color: #94a3b8;
            border: 1px solid transparent;
            padding: 0.65rem 1.2rem;
            border-radius: 10px;
            font-weight: 600;
            font-size: 0.92rem;
            cursor: pointer;
            transition: all 0.2s ease;
            display: flex;
            align-items: center;
            gap: 0.55rem;
        }
        .tsm-tab-btn svg {
            color: #64748b;
            transition: color 0.2s ease;
        }
        .tsm-tab-btn:hover {
            color: #f1f5f9;
            background: rgba(255, 255, 255, 0.05);
        }
        .tsm-tab-btn:hover svg {
            color: #94a3b8;
        }
        .tsm-tab-btn.active {
            background: #0284c7;
            color: #ffffff;
            border-color: #38bdf8;
            box-shadow: 0 4px 14px rgba(2, 132, 199, 0.35);
        }
        .tsm-tab-btn.active svg {
            color: #ffffff;
        }

        /* Compass Cards Grid */
        .tsm-compass-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
            gap: 1.4rem;
            margin-bottom: 2.5rem;
            align-items: stretch;
        }
        .compass-card {
            background: linear-gradient(180deg, #1e293b 0%, #131d2e 100%);
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 18px;
            padding: 1.5rem;
            display: flex;
            flex-direction: column;
            transition: transform 0.2s ease, box-shadow 0.2s ease;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.25);
        }
        .compass-card:hover {
            transform: translateY(-3px);
            box-shadow: 0 12px 30px rgba(0, 0, 0, 0.35);
        }
        .card-synes { border-top: 3.5px solid #f59e0b; }
        .card-tror { border-top: 3.5px solid #38bdf8; }
        .card-mener { border-top: 3.5px solid #818cf8; }
        .card-ved { border-top: 3.5px solid #34d399; }

        .compass-header {
            display: flex;
            align-items: center;
            gap: 0.85rem;
            margin-bottom: 1.1rem;
            padding-bottom: 0.85rem;
            border-bottom: 1px solid rgba(255, 255, 255, 0.06);
        }
        .compass-icon {
            width: 44px;
            height: 44px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: rgba(255, 255, 255, 0.04);
            border: 1px solid rgba(255, 255, 255, 0.08);
            flex-shrink: 0;
        }
        .card-synes .compass-icon { color: #fbbf24; }
        .card-tror .compass-icon { color: #38bdf8; }
        .card-mener .compass-icon { color: #a5b4fc; }
        .card-ved .compass-icon { color: #34d399; }

        .compass-title-box h3 {
            font-size: 1.35rem;
            font-weight: 800;
            letter-spacing: 0.02em;
            margin: 0;
        }
        .compass-title-box span {
            font-size: 0.78rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.05em;
        }
        .compass-rule {
            font-size: 0.92rem;
            line-height: 1.5;
            color: #cbd5e1;
            margin-bottom: 1rem;
            background: rgba(15, 23, 42, 0.6);
            padding: 0.85rem 1rem;
            border-radius: 12px;
            border-left: 3px solid rgba(255, 255, 255, 0.15);
        }
        .card-synes .compass-rule { border-left-color: #f59e0b; }
        .card-tror .compass-rule { border-left-color: #38bdf8; }
        .card-mener .compass-rule { border-left-color: #818cf8; }
        .card-ved .compass-rule { border-left-color: #34d399; }

        .compass-examples {
            list-style: none;
            padding: 0;
            margin: 0 0 1.2rem 0;
            display: flex;
            flex-direction: column;
            gap: 0.65rem;
            flex-grow: 1;
        }
        .compass-examples li {
            font-size: 0.92rem;
            color: #cbd5e1;
            display: flex;
            align-items: baseline;
            gap: 0.65rem;
            line-height: 1.45;
        }
        .ex-bullet {
            width: 6px;
            height: 6px;
            border-radius: 50%;
            margin-top: 7px;
            flex-shrink: 0;
            background: #64748b;
        }
        .card-synes .ex-bullet { background: #f59e0b; }
        .card-tror .ex-bullet { background: #38bdf8; }
        .card-mener .ex-bullet { background: #818cf8; }
        .card-ved .ex-bullet { background: #34d399; }

        .compass-examples .ex-text {
            flex: 1;
            min-width: 0;
        }
        .card-synes .compass-examples strong { color: #fbbf24; font-weight: 700; }
        .card-tror .compass-examples strong { color: #7dd3fc; font-weight: 700; }
        .card-mener .compass-examples strong { color: #a5b4fc; font-weight: 700; }
        .card-ved .compass-examples strong { color: #6ee7b7; font-weight: 700; }

        .compass-trap {
            background: rgba(15, 23, 42, 0.7);
            border: 1px solid rgba(239, 68, 68, 0.3);
            border-left: 3px solid #ef4444;
            padding: 0.75rem 0.9rem;
            border-radius: 8px;
            font-size: 0.82rem;
            color: #fca5a5;
            line-height: 1.4;
        }
        .compass-trap strong {
            color: #f87171;
            display: block;
            margin-bottom: 0.2rem;
            font-weight: 700;
        }

        /* Case Spotlight Section */
        .spotlight-box {
            background: linear-gradient(180deg, #1e293b 0%, #131d2e 100%);
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 20px;
            padding: 2rem;
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.3);
            margin-bottom: 2.5rem;
        }
        .spotlight-selector {
            display: flex;
            gap: 0.75rem;
            margin-bottom: 1.6rem;
            flex-wrap: wrap;
        }
        .spotlight-btn {
            background: #0f172a;
            border: 1px solid rgba(255, 255, 255, 0.1);
            color: #cbd5e1;
            padding: 0.6rem 1.2rem;
            border-radius: 12px;
            font-weight: 600;
            font-size: 0.92rem;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .spotlight-btn:hover {
            border-color: #38bdf8;
            color: white;
        }
        .spotlight-btn.active {
            background: rgba(2, 132, 199, 0.15);
            border-color: #38bdf8;
            color: #38bdf8;
            box-shadow: 0 0 12px rgba(56, 189, 248, 0.25);
        }
        .spotlight-rows {
            display: flex;
            flex-direction: column;
            gap: 0.9rem;
        }
        .spotlight-row {
            background: rgba(15, 23, 42, 0.7);
            border: 1px solid rgba(255, 255, 255, 0.06);
            border-radius: 14px;
            padding: 1.1rem 1.4rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 1.2rem;
            flex-wrap: wrap;
            transition: all 0.2s ease;
        }
        .spotlight-row:hover {
            border-color: rgba(255, 255, 255, 0.18);
            background: rgba(15, 23, 42, 0.9);
        }
        .spotlight-left {
            display: flex;
            align-items: center;
            gap: 1rem;
            flex-wrap: wrap;
        }
        .spotlight-tag {
            font-weight: 700;
            padding: 0.3rem 0.8rem;
            border-radius: 8px;
            font-size: 0.82rem;
            min-width: 85px;
            text-align: center;
            letter-spacing: 0.03em;
        }
        .spotlight-sentence {
            font-size: 1.1rem;
            color: #f8fafc;
            font-weight: 600;
        }
        .spotlight-explanation {
            font-size: 0.88rem;
            color: #94a3b8;
            max-width: 440px;
            display: inline-flex;
            align-items: flex-start;
            gap: 0.55rem;
            line-height: 1.45;
            text-align: left;
        }
        .spotlight-expl-icon {
            color: #38bdf8;
            flex-shrink: 0;
            margin-top: 2px;
            display: inline-flex;
        }

        /* Quiz Section */
        .tsm-quiz-card {
            background: linear-gradient(180deg, #1e293b 0%, #131d2e 100%);
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 20px;
            padding: 2rem;
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.35);
        }
        .quiz-counter-badge {
            display: inline-block;
            background: rgba(56, 189, 248, 0.1);
            border: 1px solid rgba(56, 189, 248, 0.35);
            color: #38bdf8;
            padding: 0.3rem 0.85rem;
            border-radius: 20px;
            font-size: 0.82rem;
            font-weight: 700;
            margin-bottom: 1.2rem;
        }
        .quiz-sentence-box {
            background: #0f172a;
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 16px;
            padding: 1.5rem 1.8rem;
            font-size: 1.28rem;
            font-weight: 600;
            line-height: 1.6;
            margin-bottom: 1.5rem;
            color: #f8fafc;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
            flex-wrap: wrap;
        }
        .quiz-audio-btn {
            background: rgba(255, 255, 255, 0.06);
            border: 1px solid rgba(255, 255, 255, 0.15);
            color: #38bdf8;
            width: 42px;
            height: 42px;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.2s ease;
        }
        .quiz-audio-btn:hover {
            background: rgba(56, 189, 248, 0.2);
            border-color: #38bdf8;
            transform: scale(1.08);
        }
        .quiz-options-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 1rem;
            margin-bottom: 1.5rem;
        }
        .quiz-opt-btn {
            background: rgba(15, 23, 42, 0.85);
            border: 1.5px solid rgba(255, 255, 255, 0.12);
            border-radius: 14px;
            padding: 1rem;
            color: white;
            font-size: 1.1rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 0.25rem;
        }
        .quiz-opt-btn:hover {
            border-color: #38bdf8;
            transform: translateY(-2px);
            box-shadow: 0 6px 18px rgba(56, 189, 248, 0.2);
        }
        .quiz-opt-btn .opt-sub {
            font-size: 0.78rem;
            font-weight: 600;
            color: #94a3b8;
            text-transform: uppercase;
        }
        .quiz-opt-btn.correct {
            background: rgba(34, 197, 94, 0.2) !important;
            border-color: #22c55e !important;
            color: #4ade80 !important;
            box-shadow: 0 0 18px rgba(34, 197, 94, 0.4) !important;
        }
        .quiz-opt-btn.wrong {
            background: rgba(239, 68, 68, 0.15) !important;
            border-color: #ef4444 !important;
            color: #f87171 !important;
            opacity: 0.65;
        }
        .quiz-feedback-box {
            margin-top: 1.2rem;
            padding: 1.2rem 1.5rem;
            border-radius: 14px;
            animation: fadeIn 0.3s ease;
        }
        .quiz-next-btn {
            background: linear-gradient(135deg, #0284c7 0%, #0ea5e9 100%);
            color: white;
            border: none;
            padding: 0.85rem 1.8rem;
            border-radius: 12px;
            font-size: 1rem;
            font-weight: 700;
            cursor: pointer;
            margin-top: 1.2rem;
            transition: all 0.2s ease;
            box-shadow: 0 4px 14px rgba(2, 132, 199, 0.35);
        }
        .quiz-next-btn:hover {
            transform: translateY(-1px);
            box-shadow: 0 6px 20px rgba(2, 132, 199, 0.5);
        }

        /* Spot Fejlen Section */
        .trap-item {
            background: linear-gradient(180deg, #1e293b 0%, #131d2e 100%);
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 16px;
            padding: 1.3rem 1.5rem;
            margin-bottom: 1.1rem;
            display: flex;
            flex-direction: column;
            gap: 0.9rem;
        }
        .trap-sentence {
            font-size: 1.15rem;
            font-weight: 600;
            color: #f8fafc;
        }
        .trap-buttons {
            display: flex;
            gap: 0.8rem;
        }
        .trap-vote-btn {
            padding: 0.55rem 1.3rem;
            border-radius: 10px;
            font-weight: 700;
            font-size: 0.9rem;
            cursor: pointer;
            border: 1px solid transparent;
            transition: all 0.2s ease;
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
        }
        .trap-btn-right {
            background: rgba(34, 197, 94, 0.12);
            border-color: rgba(34, 197, 94, 0.35);
            color: #4ade80;
        }
        .trap-btn-right:hover {
            background: rgba(34, 197, 94, 0.2);
            border-color: #22c55e;
        }
        .trap-btn-wrong {
            background: rgba(239, 68, 68, 0.12);
            border-color: rgba(239, 68, 68, 0.35);
            color: #f87171;
        }
        .trap-btn-wrong:hover {
            background: rgba(239, 68, 68, 0.2);
            border-color: #ef4444;
        }
        .trap-result {
            padding: 1rem 1.2rem;
            border-radius: 12px;
            font-size: 0.92rem;
            line-height: 1.5;
            animation: fadeIn 0.3s ease;
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(6px); }
            to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 640px) {
            .tror-synes-mener-view {
                padding: 0.75rem 0.75rem 3rem;
            }
            .tsm-hero h1 {
                font-size: 1.8rem;
            }
            .tsm-compass-grid {
                grid-template-columns: 1fr;
            }
            .spotlight-box, .tsm-quiz-card {
                padding: 1.2rem 1rem;
            }
            .spotlight-row {
                flex-direction: column;
                align-items: flex-start;
                gap: 0.75rem;
            }
            .spotlight-explanation {
                text-align: left;
                max-width: 100%;
            }
            .quiz-sentence-box {
                padding: 1.1rem 1.2rem;
                font-size: 1.1rem;
            }
            .quiz-options-grid {
                grid-template-columns: 1fr;
            }
        }
    `,d.appendChild(H);const w=document.createElement("div");w.className="tsm-hero",w.innerHTML=`
        <h1>${e("tsm_hero_title")}</h1>
        <p>${e("tsm_hero_desc")}</p>
        <div class="tsm-core-badges">
            <span class="tsm-pill pill-synes">${e("tsm_badge_synes")}</span>
            <span class="tsm-pill pill-tror">${e("tsm_badge_tror")}</span>
            <span class="tsm-pill pill-mener">${e("tsm_badge_mener")}</span>
            <span class="tsm-pill pill-ved">${e("tsm_badge_ved")}</span>
        </div>
    `,d.appendChild(w);const _=document.createElement("div");_.className="tsm-tabs-menu";const A=[{id:"tab_compass",label:e("tsm_tab_compass","Regel-kompasset"),iconName:"compass"},{id:"tab_spotlight",label:e("tsm_tab_spotlight","Situation-spotlight"),iconName:"search"},{id:"tab_quiz",label:e("tsm_tab_quiz","Interaktiv quiz (10 opgaver)"),iconName:"target"},{id:"tab_fejlen",label:e("tsm_tab_fejlen","Spot fejlen! (Rigtig eller forkert?)"),iconName:"alertTriangle"}];let T="tab_compass";A.forEach(r=>{const t=document.createElement("button");t.className=`tsm-tab-btn ${r.id===T?"active":""}`,t.dataset.tab=r.id,t.innerHTML=`${i(r.iconName,"",{size:17})} <span>${r.label}</span>`,t.onclick=()=>N(r.id),_.appendChild(t)}),d.appendChild(_);const g=document.createElement("div");d.appendChild(g);const z=document.createElement("div");z.id="panel_compass",z.innerHTML=`
        <div class="tsm-compass-grid">
            <!-- 1. SYNES -->
            <div class="compass-card card-synes">
                <div class="compass-header">
                    <div class="compass-icon">${i("eye","",{size:24})}</div>
                    <div class="compass-title-box">
                        <h3 style="color: #fbbf24;">SYNES</h3>
                        <span style="color: #f59e0b;">${e("tsm_synes_tag","Egen smag & sansning")}</span>
                    </div>
                </div>
                <div class="compass-rule">
                    ${e("tsm_synes_rule")}
                </div>
                <ul class="compass-examples">
                    <li><span class="ex-bullet"></span><span class="ex-text">"Jeg <strong>synes</strong>, kaffen smager godt."</span></li>
                    <li><span class="ex-bullet"></span><span class="ex-text">"Hvad <strong>synes</strong> du om filmen?" (efter du har set den)</span></li>
                    <li><span class="ex-bullet"></span><span class="ex-text">"Jeg <strong>synes</strong>, her er koldt i dag."</span></li>
                </ul>
                <div class="compass-trap">
                    <strong>${e("tsm_synes_trap_title","Vigtig sprogregel:")}</strong>
                    ${e("tsm_synes_trap_desc")}
                </div>
            </div>

            <!-- 2. TROR -->
            <div class="compass-card card-tror">
                <div class="compass-header">
                    <div class="compass-icon">${i("thought","",{size:24})}</div>
                    <div class="compass-title-box">
                        <h3 style="color: #7dd3fc;">TROR</h3>
                        <span style="color: #38bdf8;">${e("tsm_tror_tag","Gæt, vejr & fremtid")}</span>
                    </div>
                </div>
                <div class="compass-rule">
                    ${e("tsm_tror_rule")}
                </div>
                <ul class="compass-examples">
                    <li><span class="ex-bullet"></span><span class="ex-text">"Jeg <strong>tror</strong>, det regner i morgen."</span></li>
                    <li><span class="ex-bullet"></span><span class="ex-text">"Jeg <strong>tror</strong>, bussen kommer lige om lidt."</span></li>
                    <li><span class="ex-bullet"></span><span class="ex-text">"Hvor gammel er han? – Jeg <strong>tror</strong>, han er 30."</span></li>
                </ul>
                <div class="compass-trap">
                    <strong>${e("tsm_tror_trap_title","Vigtig sprogregel:")}</strong>
                    ${e("tsm_tror_trap_desc")}
                </div>
            </div>

            <!-- 3. MENER -->
            <div class="compass-card card-mener">
                <div class="compass-header">
                    <div class="compass-icon">${i("scale","",{size:24})}</div>
                    <div class="compass-title-box">
                        <h3 style="color: #a5b4fc;">MENER</h3>
                        <span style="color: #818cf8;">${e("tsm_mener_tag","Holdning, etik & princip")}</span>
                    </div>
                </div>
                <div class="compass-rule">
                    ${e("tsm_mener_rule")}
                </div>
                <ul class="compass-examples">
                    <li><span class="ex-bullet"></span><span class="ex-text">"Jeg <strong>mener</strong>, vi bør passe bedre på klimaet."</span></li>
                    <li><span class="ex-bullet"></span><span class="ex-text">"Hvad <strong>mener</strong> du om den nye regel på arbejdet?"</span></li>
                    <li><span class="ex-bullet"></span><span class="ex-text">"Lægen <strong>mener</strong>, at patienten skal hvile sig."</span></li>
                </ul>
                <div class="compass-trap">
                    <strong>${e("tsm_mener_trap_title","Husk:")}</strong>
                    ${e("tsm_mener_trap_desc")}
                </div>
            </div>

            <!-- 4. VED -->
            <div class="compass-card card-ved">
                <div class="compass-header">
                    <div class="compass-icon">${i("keyRule","",{size:24})}</div>
                    <div class="compass-title-box">
                        <h3 style="color: #6ee7b7;">VED</h3>
                        <span style="color: #34d399;">${e("tsm_ved_tag","100 % fakta & data")}</span>
                    </div>
                </div>
                <div class="compass-rule">
                    ${e("tsm_ved_rule")}
                </div>
                <ul class="compass-examples">
                    <li><span class="ex-bullet"></span><span class="ex-text">"Jeg <strong>ved</strong>, at butikken lukker kl. 18."</span></li>
                    <li><span class="ex-bullet"></span><span class="ex-text">"Jeg <strong>ved</strong>, at Danmarks hovedstad er København."</span></li>
                    <li><span class="ex-bullet"></span><span class="ex-text">"<strong>Ved</strong> du, hvor stationen ligger?"</span></li>
                </ul>
                <div class="compass-trap">
                    <strong>${e("tsm_ved_trap_title","Benægtelse:")}</strong>
                    ${e("tsm_ved_trap_desc")}
                </div>
            </div>
        </div>
    `;const h=document.createElement("div");h.id="panel_spotlight";function R(){return[{id:"kaffe",title:e("tsm_sit_1_title"),desc:e("tsm_sit_1_desc"),items:[{verb:"synes",tagClass:"pill-synes",text:"Jeg synes, kaffen smager dejligt!",expl:e("tsm_sit_1_synes_expl")},{verb:"tror",tagClass:"pill-tror",text:"Jeg tror, kaffen er meget varm – pas på.",expl:e("tsm_sit_1_tror_expl")},{verb:"mener",tagClass:"pill-mener",text:"Jeg mener, alle caféer bør servere økologisk kaffe.",expl:e("tsm_sit_1_mener_expl")},{verb:"ved",tagClass:"pill-ved",text:"Jeg ved, at en kop kaffe her koster 35 kr.",expl:e("tsm_sit_1_ved_expl")}]},{id:"kollega",title:e("tsm_sit_2_title"),desc:e("tsm_sit_2_desc"),items:[{verb:"synes",tagClass:"pill-synes",text:"Jeg synes, Peter virker rigtig flink og hjælpsom.",expl:e("tsm_sit_2_synes_expl")},{verb:"tror",tagClass:"pill-tror",text:"Jeg tror, Peter bor i Odense.",expl:e("tsm_sit_2_tror_expl")},{verb:"mener",tagClass:"pill-mener",text:"Jeg mener, vi bør give Peter en grundigere oplæring.",expl:e("tsm_sit_2_mener_expl")},{verb:"ved",tagClass:"pill-ved",text:"Jeg ved, at Peter starter officielt den 1. november.",expl:e("tsm_sit_2_ved_expl")}]},{id:"vinter",title:e("tsm_sit_3_title"),desc:e("tsm_sit_3_desc"),items:[{verb:"synes",tagClass:"pill-synes",text:"Jeg synes, den danske vinter er alt for lang og mørk.",expl:e("tsm_sit_3_synes_expl")},{verb:"tror",tagClass:"pill-tror",text:"Jeg tror, det begynder at sne i eftermiddag.",expl:e("tsm_sit_3_tror_expl")},{verb:"mener",tagClass:"pill-mener",text:"Klimaforskere mener, at vintrene bliver vådere.",expl:e("tsm_sit_3_mener_expl")},{verb:"ved",tagClass:"pill-ved",text:"Meteorologerne ved, at gennemsnittet var 2 grader.",expl:e("tsm_sit_3_ved_expl")}]}]}let $=0;function J(){const r=R(),t=r[$];h.innerHTML=`
            <div class="spotlight-box">
                <div class="spotlight-selector" id="spotlight-selectors"></div>
                <p style="color: #94a3b8; font-size: 1.05rem; margin-bottom: 1.5rem;">${t.desc}</p>
                <div class="spotlight-rows">
                    ${t.items.map(s=>`
                        <div class="spotlight-row">
                            <div class="spotlight-left">
                                <span class="spotlight-tag ${s.tagClass}">${s.verb.toUpperCase()}</span>
                                <span class="spotlight-sentence">"${s.text}"</span>
                            </div>
                            <div class="spotlight-explanation"><span class="spotlight-expl-icon">${i("lightbulb","",{size:15})}</span><span>${s.expl}</span></div>
                        </div>
                    `).join("")}
                </div>
            </div>
        `;const a=h.querySelector("#spotlight-selectors");r.forEach((s,l)=>{const o=document.createElement("button");o.className=`spotlight-btn ${l===$?"active":""}`,o.textContent=s.title,o.onclick=()=>{$=l,J()},a.appendChild(o)})}J();const q=document.createElement("div");q.id="panel_quiz";function V(){return[{sentenceBefore:"Hvad",sentenceAfter:"du om denne kage? Den smager lidt stærkt af kanel.",correct:"synes",explanation:e("tsm_q1_exp")},{sentenceBefore:"Jeg",sentenceAfter:"at bussen kører kl. 14:15, men lad os lige tjekke Rejseplanen for en sikkerheds skyld.",correct:"tror",explanation:e("tsm_q2_exp")},{sentenceBefore:"Regeringen",sentenceAfter:"at vi bør investere flere penge i den grønne omstilling.",correct:"mener",explanation:e("tsm_q3_exp")},{sentenceBefore:"Jeg",sentenceAfter:"at Danmarks hovedstad hedder København.",correct:"ved",explanation:e("tsm_q4_exp")},{sentenceBefore:"Jeg har aldrig set den nye James Bond film, men jeg",sentenceAfter:"den er rigtig spændende.",correct:"tror",explanation:e("tsm_q5_exp")},{sentenceBefore:"Nu har jeg prøvet jakken på, og jeg",sentenceAfter:"ærmerne er en smule for korte.",correct:"synes",explanation:e("tsm_q6_exp")},{sentenceBefore:"Lægen",sentenceAfter:"at patienten har brug for to ugers sygemelding.",correct:"mener",explanation:e("tsm_q7_exp")},{sentenceBefore:"Undskyld, er der nogen her, der",sentenceAfter:"hvor det nærmeste apotek ligger?",correct:"ved",explanation:e("tsm_q8_exp")},{sentenceBefore:"Hvor gammel er Mette? – Jeg",sentenceAfter:"hun fylder 35 i næste måned.",correct:"tror",explanation:e("tsm_q9_exp")},{sentenceBefore:"Hvad",sentenceAfter:"I, at vi som familie skal prioritere på vores budget?",correct:"mener",explanation:e("tsm_q10_exp")}]}let x=0;const m=document.createElement("div");m.className="tsm-quiz-card";function L(){const r=V();m.innerHTML="";const t=r[x],a=document.createElement("div");a.className="quiz-counter-badge",a.textContent=e("tsm_q_counter",{current:x+1,total:r.length}),m.appendChild(a);const s=`${t.sentenceBefore} ________ ${t.sentenceAfter}`,l=document.createElement("div");l.className="quiz-sentence-box",l.innerHTML=`
            <span>${s}</span>
            <button class="quiz-audio-btn" title="${e("tsm_q_listen_title")}" id="btn-audio-quiz">${i("volume","",{size:18})}</button>
        `,m.appendChild(l),l.querySelector("#btn-audio-quiz").onclick=()=>{M(`${t.sentenceBefore} ${t.correct} ${t.sentenceAfter}`)};const o=document.createElement("div");o.className="quiz-options-grid";const C=[{text:"synes",sub:e("tsm_q_opt_synes_sub")},{text:"tror",sub:e("tsm_q_opt_tror_sub")},{text:"mener",sub:e("tsm_q_opt_mener_sub")},{text:"ved",sub:e("tsm_q_opt_ved_sub")}],n=document.createElement("div");n.className="quiz-feedback-box",n.style.display="none",C.forEach(b=>{const f=document.createElement("button");f.className="quiz-opt-btn",f.innerHTML=`
                <span>${b.text}</span>
                <span class="opt-sub">${b.sub}</span>
            `,f.onclick=()=>{const Y=b.text.toLowerCase()===t.correct.toLowerCase();o.querySelectorAll(".quiz-opt-btn").forEach(k=>k.style.pointerEvents="none"),Y?(f.classList.add("correct"),l.querySelector("span").innerHTML=`${t.sentenceBefore} <strong style="color: #4ade80; text-decoration: underline;">${b.text}</strong> ${t.sentenceAfter}`,n.style.display="block",n.style.background="rgba(34, 197, 94, 0.15)",n.style.border="1px solid #22c55e",n.innerHTML=`
                        <div style="color: #4ade80; font-size: 1.15rem; font-weight: 800; margin-bottom: 0.4rem; display: flex; align-items: center; gap: 0.45rem;">
                            ${i("check","",{size:18})}
                            <span>${e("tsm_q_correct_title")}</span>
                        </div>
                        <div style="color: #cbd5e1; font-size: 1rem; line-height: 1.5;">
                            ${t.explanation}
                        </div>
                    `):(f.classList.add("wrong"),o.querySelectorAll(".quiz-opt-btn").forEach(k=>{k.querySelector("span").textContent.toLowerCase()===t.correct.toLowerCase()&&k.classList.add("correct")}),l.querySelector("span").innerHTML=`${t.sentenceBefore} <strong style="color: #4ade80; text-decoration: underline;">${t.correct}</strong> ${t.sentenceAfter}`,n.style.display="block",n.style.background="rgba(239, 68, 68, 0.15)",n.style.border="1px solid #ef4444",n.innerHTML=`
                        <div style="color: #f87171; font-size: 1.15rem; font-weight: 800; margin-bottom: 0.4rem; display: flex; align-items: center; gap: 0.45rem;">
                            ${i("prohibited","",{size:18})}
                            <span>${e("tsm_q_wrong_title",{correct:t.correct})}</span>
                        </div>
                        <div style="color: #cbd5e1; font-size: 1rem; line-height: 1.5;">
                            ${t.explanation}
                        </div>
                    `);const y=document.createElement("button");y.className="quiz-next-btn",y.textContent=x<r.length-1?e("tsm_q_next_btn"):e("tsm_q_restart_btn"),y.onclick=()=>{x=(x+1)%r.length,L()},n.appendChild(y)},o.appendChild(f)}),m.appendChild(o),m.appendChild(n)}L(),q.appendChild(m);const v=document.createElement("div");v.id="panel_fejlen";function D(){return[{sentence:'"Jeg synes, det bliver solskin på lørdag."',isRight:!1,correction:e("tsm_corr_label",{sentence:"Jeg tror, det bliver solskin på lørdag."}),expl:e("tsm_trap_1_expl")},{sentence:'"Jeg synes, filmen var fantastisk, da jeg så den i biografen."',isRight:!0,correction:e("tsm_corr_perfect"),expl:e("tsm_trap_2_expl")},{sentence:'"Jeg tror, kagen smager for sødt (sagt mens du spiser den)."',isRight:!1,correction:e("tsm_corr_label",{sentence:"Jeg synes, kagen smager for sødt."}),expl:e("tsm_trap_3_expl")},{sentence:'"Lægen mener, at daglig motion nedsætter risikoen for sygdom."',isRight:!0,correction:e("tsm_corr_perfect"),expl:e("tsm_trap_4_expl")},{sentence:'"Jeg synes ikke, hvor rådhuset ligger."',isRight:!1,correction:e("tsm_corr_label",{sentence:"Jeg ved ikke, hvor rådhuset ligger."}),expl:e("tsm_trap_5_expl")},{sentence:'"Hvad mener du om Danmarks nye klimaaftale?"',isRight:!0,correction:e("tsm_corr_perfect"),expl:e("tsm_trap_6_expl")}]}v.innerHTML=`
        <div style="margin-bottom: 1.5rem;">
            <h2 style="font-size: 1.5rem; margin-bottom: 0.5rem;">${e("tsm_trap_header_title")}</h2>
            <p style="color: #94a3b8;">${e("tsm_trap_header_desc")}</p>
        </div>
        <div id="traps-list"></div>
    `;const P=v.querySelector("#traps-list");D().forEach((r,t)=>{const a=document.createElement("div");a.className="trap-item",a.innerHTML=`
            <div class="trap-sentence">${r.sentence}</div>
            <div class="trap-buttons" id="trap-btns-${t}">
                <button class="trap-vote-btn trap-btn-right" id="vote-right-${t}">${i("check","",{size:16})} <span>${e("tsm_btn_vote_right")}</span></button>
                <button class="trap-vote-btn trap-btn-wrong" id="vote-wrong-${t}">${i("prohibited","",{size:16})} <span>${e("tsm_btn_vote_wrong")}</span></button>
            </div>
            <div class="trap-result" id="trap-res-${t}" style="display: none;"></div>
        `;const s=a.querySelector(`#trap-res-${t}`),l=a.querySelector(`#trap-btns-${t}`);a.querySelector(`#vote-right-${t}`).onclick=()=>o(!0),a.querySelector(`#vote-wrong-${t}`).onclick=()=>o(!1);function o(C){l.querySelectorAll("button").forEach(b=>b.style.pointerEvents="none");const n=C===r.isRight;s.style.display="block",n?(s.style.background="rgba(34, 197, 94, 0.15)",s.style.border="1px solid #22c55e",s.innerHTML=`
                    <div style="color: #4ade80; font-weight: 800; font-size: 1.05rem; margin-bottom: 0.35rem; display: flex; align-items: center; gap: 0.45rem;">
                        ${i("check","",{size:18})}
                        <span>${e("tsm_trap_res_correct")}</span>
                    </div>
                    <div style="color: #f1f5f9; font-weight: 700; margin-bottom: 0.3rem;">${r.correction}</div>
                    <div style="color: #cbd5e1;">${r.expl}</div>
                `):(s.style.background="rgba(239, 68, 68, 0.15)",s.style.border="1px solid #ef4444",s.innerHTML=`
                    <div style="color: #f87171; font-weight: 800; font-size: 1.05rem; margin-bottom: 0.35rem; display: flex; align-items: center; gap: 0.45rem;">
                        ${i("prohibited","",{size:18})}
                        <span>${e("tsm_trap_res_wrong")}</span>
                    </div>
                    <div style="color: #f1f5f9; font-weight: 700; margin-bottom: 0.3rem;">${r.correction}</div>
                    <div style="color: #cbd5e1;">${r.expl}</div>
                `)}P.appendChild(a)});function N(r){T=r,_.querySelectorAll(".tsm-tab-btn").forEach(t=>{t.classList.toggle("active",t.dataset.tab===r)}),g.innerHTML="",r==="tab_compass"?g.appendChild(z):r==="tab_spotlight"?g.appendChild(h):r==="tab_quiz"?g.appendChild(q):r==="tab_fejlen"&&g.appendChild(v)}N("tab_compass"),E.appendChild(d)}export{W as renderTrorSynesMenerView};
