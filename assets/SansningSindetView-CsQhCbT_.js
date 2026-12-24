import"./translations-bundle-YTSO-kTR.js";import{a as _,g as K}from"./index-CcpUiu8l.js";import{renderTrorSynesMenerView as O}from"./TrorSynesMenerView-DSkUNfsn.js";import"./designSystemIcons-BbycS5p3.js";function U(M,k,o={}){M.innerHTML="",_(K());const p=document.createElement("div");p.className="view-container sansning-station-view";let b=0,t="left",q=!1;const S=[{key:"suppe",title:"Middagsbordet og suppen",icon:"🍲",left:{x:35,y:60,word:"synes",sent:"Jeg synes, suppen smager fantastisk af ingefær og chili.",exp:"Kroppen mærker det direkte på tungen og i munden. Det er din helt egen kropslige sanseoplevelse, som ingen kan bestride."},right:{x:35,y:60,word:"tror",sent:"Jeg tror, der er chili i suppen (inden jeg smager).",exp:"Et gæt i hovedet før sanserne har mærket det. Hovedet forestiller sig noget om fremtiden eller det ukendte."},aha:"Synes bor på tungen og i sanserne. Tror bor i panden som et gæt."},{key:"vejr",title:"Vinduet og uvejret",icon:"🌧️",left:{x:75,y:35,word:"synes",sent:"Jeg synes, det trækker koldt her ved vinduet.",exp:"Huden mærker kuldegyset og trækket direkte på kroppen lige her og nu."},right:{x:75,y:35,word:"tror",sent:"Jeg tror, det begynder at regne lige om lidt.",exp:"Du kigger på de mørke skyer og spår om fremtiden. Du kan ikke mærke dråberne på huden endnu."},aha:"Synes = mærkes på huden nu. Tror = formodning om fremtiden."},{key:"kaffe",title:"Kaffekoppen og bitterhed",icon:"☕",left:{x:20,y:45,word:"synes",sent:"Jeg synes, kaffen er alt for stærk uden mælk.",exp:"Personlig smag og kropslig behag/ubehag er altid SYNES på dansk!"},right:{x:20,y:45,word:"tror",sent:"Jeg tror, kaffen er økologiske bønner fra Colombia.",exp:"En hypotese om oprindelsen, som du ikke kan smage dig til med 100% vished."},aha:"Smag og behag = altid SYNES! Oprindelse/fakta = TROR eller VED."},{key:"debat",title:"Avisen og debatten",icon:"📰",left:{x:52,y:55,word:"synes",sent:"Jeg synes, det er anstrengende at sidde i den propfyldte bus.",exp:"Den kropslige oplevelse af larm, trængsel og mangel på siddepladser."},right:{x:52,y:55,word:"mener",sent:"Jeg mener, vi bør investere mere i offentlig transport.",exp:"En principiel, politisk og intellektuel holdning baseret på argumenter og værdier."},aha:'Synes = kropslig oplevelse. Mener = holdning i en debat (kræver ofte et "fordi...").'},{key:"fakta",title:"Uret og køreplanen",icon:"⌚",left:{x:82,y:65,word:"synes",sent:"Jeg synes, bussen altid kommer for sent.",exp:"En følelsesmæssig og subjektiv frustration over ventetiden."},right:{x:82,y:65,word:"ved",sent:"Jeg ved, at bussen kører præcis klokken 20:15 ifølge køreplanen.",exp:"En objektiv kendsgerning, der kan bevises og verificeres sort på hvidt."},aha:"Synes = din subjektive oplevelse. Ved = objektiv, beviselig virkelighed."}],y=[{prompt:"Mmm, den her kage er fantastisk! Hvad ... du?",options:["synes","tror"],correct:"synes",expl:"I spiser begge af kagen og mærker smagen direkte på tungen."},{prompt:"Kommer Mads til festen i aften? Jeg ... det, for han sagde han ville prøve.",options:["synes","tror"],correct:"tror",expl:"Det handler om fremtiden og en uvis formodning."},{prompt:"Jeg har ondt i ryggen. Jeg ... den her stol er for hård.",options:["synes","tror"],correct:"synes",expl:"Kroppen mærker hårdheden direkte mod ryggen."},{prompt:'Politikeren sagde i tv: "Vi ... at skatten skal sænkes for de unge."',options:["mener","synes"],correct:"mener",expl:"Det er en politisk og principiel holdning i samfundsdebatten."},{prompt:"Hvad er klokken? Jeg ... den er cirka 14:30.",options:["tror","ved"],correct:"tror",expl:"Du har ikke kigget på uret endnu, så det er et skøn/gæt."},{prompt:"Hvor mange bor der i Danmark? Jeg ..., der bor omkring 6 millioner.",options:["ved","synes"],correct:"ved",expl:"Befolkningstallet er et objektivt faktum."}],N=document.createElement("style");N.textContent=`
        /* Skjul vrimlebillede på abstrakt station */
        .contrast-split-stage, .split-stage, .stage-split-wrapper, .vrimmel-split-stage { display: none !important; }

        .sansning-station-view {
            max-width: 1180px;
            margin: 0 auto;
            padding: 1rem 1.25rem 5rem;
            color: #f8fafc;
            font-family: var(--vp-font-family, 'Outfit', sans-serif);
        }

        .ss-top-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.2rem;
            flex-wrap: wrap;
            gap: 0.75rem;
        }

        .ss-back-btn {
            background: rgba(15, 23, 42, 0.85);
            border: 1.5px solid rgba(148, 163, 184, 0.25);
            color: #f8fafc;
            padding: 0.55rem 1.1rem;
            border-radius: 12px;
            font-weight: 700;
            font-size: 0.9rem;
            cursor: pointer;
            transition: all 0.2s ease;
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
        }
        .ss-back-btn:hover {
            border-color: #06b6d4;
            background: rgba(30, 41, 59, 0.9);
            transform: translateX(-2px);
        }

        .ss-station-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            background: rgba(6, 182, 212, 0.15);
            border: 1px solid rgba(6, 182, 212, 0.45);
            border-radius: 999px;
            padding: 0.35rem 0.85rem;
            font-size: 0.8rem;
            font-weight: 800;
            color: #67e8f9;
            text-transform: uppercase;
            letter-spacing: 0.05em;
        }

        .ss-hero {
            text-align: center;
            margin-bottom: 1.5rem;
        }
        .ss-hero h1 {
            font-size: 2.2rem;
            font-weight: 900;
            margin: 0 0 0.4rem;
            letter-spacing: -0.02em;
            background: linear-gradient(135deg, #06b6d4 20%, #ffffff 60%, #a855f7 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .ss-hero p {
            color: #cbd5e1;
            font-size: 1.02rem;
            max-width: 780px;
            margin: 0 auto;
            line-height: 1.5;
        }

        .ss-tabs-nav {
            display: flex;
            justify-content: center;
            flex-wrap: wrap;
            gap: 0.6rem;
            margin-bottom: 1.8rem;
            background: rgba(15, 23, 42, 0.8);
            border: 1.5px solid rgba(148, 163, 184, 0.22);
            padding: 0.45rem;
            border-radius: 16px;
        }
        .ss-tab-btn {
            background: transparent;
            border: none;
            color: #94a3b8;
            padding: 0.6rem 1.15rem;
            border-radius: 12px;
            font-size: 0.88rem;
            font-weight: 800;
            cursor: pointer;
            transition: all 0.2s ease;
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
        }
        .ss-tab-btn:hover {
            color: #ffffff;
            background: rgba(255, 255, 255, 0.06);
        }
        .ss-tab-btn.active {
            background: linear-gradient(135deg, #0891b2, #0e7490);
            color: #ffffff;
            box-shadow: 0 0 16px rgba(6, 182, 212, 0.4);
        }

        .ss-tab-panel {
            display: none;
            animation: fadeIn 0.25s ease;
        }
        .ss-tab-panel.active {
            display: block;
        }

        /* Diktomisk Split-Stage */
        .contrast-canvas-card {
            background: linear-gradient(180deg, rgba(15, 23, 42, 0.95), rgba(9, 14, 28, 0.98));
            border: 1.5px solid rgba(6, 182, 212, 0.35);
            border-radius: 20px;
            overflow: hidden;
            box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5);
            margin-bottom: 1.5rem;
        }
        .contrast-control-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 0.75rem 1.25rem;
            background: rgba(15, 23, 42, 0.9);
            border-bottom: 1px solid rgba(148, 163, 184, 0.18);
            flex-wrap: wrap;
            gap: 0.75rem;
        }
        .contrast-instruction {
            color: #cbd5e1;
            font-size: 0.88rem;
            display: flex;
            align-items: center;
            gap: 0.45rem;
        }
        .pure-toggle-btn {
            background: rgba(30, 41, 59, 0.85);
            border: 1px solid rgba(148, 163, 184, 0.25);
            color: #cbd5e1;
            padding: 0.4rem 0.85rem;
            border-radius: 10px;
            font-size: 0.8rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.18s ease;
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
        }
        .pure-toggle-btn:hover {
            border-color: #06b6d4;
            color: #ffffff;
        }
        .pure-toggle-btn.active {
            background: rgba(6, 182, 212, 0.3);
            border-color: #06b6d4;
            color: #67e8f9;
        }

        .contrast-split-stage {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 2px;
            background: #090d16;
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
            background: #090d16;
            line-height: 0;
        }
        .stage-half-header {
            position: absolute;
            top: 12px;
            left: 12px;
            z-index: 10;
            background: rgba(15, 23, 42, 0.9);
            backdrop-filter: blur(8px);
            padding: 0.4rem 0.9rem;
            border-radius: 20px;
            font-size: 0.82rem;
            font-weight: 800;
            letter-spacing: 0.04em;
            pointer-events: none;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
            line-height: 1.4;
        }
        .stage-half-header.cool {
            color: #67e8f9;
            border: 1.5px solid rgba(6, 182, 212, 0.6);
            background: rgba(8, 145, 178, 0.85);
        }
        .stage-half-header.warm {
            color: #fed7aa;
            border: 1.5px solid rgba(251, 146, 60, 0.6);
            background: rgba(154, 52, 18, 0.85);
        }

        .stage-half img,
        .stage-half-img,
        .stage-half svg {
            width: 100%;
            height: auto;
            display: block;
            filter: brightness(0.98);
        }

        .ss-hotspot {
            position: absolute;
            transform: translate(-50%, -50%);
            width: 38px;
            height: 38px;
            border-radius: 50%;
            border: 2px solid #ffffff;
            color: #ffffff;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.1rem;
            cursor: pointer;
            box-shadow: 0 4px 14px rgba(0, 0, 0, 0.5);
            transition: all 0.22s cubic-bezier(0.34, 1.56, 0.64, 1);
            z-index: 5;
        }
        .stage-half.left-half .ss-hotspot { background: #0891b2; }
        .stage-half.right-half .ss-hotspot { background: #ea580c; }

        .ss-hotspot:hover {
            transform: translate(-50%, -50%) scale(1.22);
            box-shadow: 0 0 20px rgba(255, 255, 255, 0.8);
            z-index: 8;
        }
        .ss-hotspot.active {
            background: #10b981 !important;
            border-color: #ffffff !important;
            transform: translate(-50%, -50%) scale(1.3);
            box-shadow: 0 0 24px rgba(16, 185, 129, 0.95);
            z-index: 10;
        }
        .ss-hotspot.partner-active {
            border-color: #fde68a !important;
            transform: translate(-50%, -50%) scale(1.22);
            animation: pulsePartner 1.5s infinite ease-in-out;
            z-index: 9;
        }
        .stage-half.left-half .ss-hotspot.partner-active {
            background: #67e8f9 !important;
            box-shadow: 0 0 20px rgba(103, 232, 249, 0.9);
        }
        .stage-half.right-half .ss-hotspot.partner-active {
            background: #f97316 !important;
            box-shadow: 0 0 20px rgba(249, 115, 22, 0.9);
        }

        @keyframes pulsePartner {
            0%, 100% { box-shadow: 0 0 10px rgba(253, 230, 138, 0.5); }
            50% { box-shadow: 0 0 24px rgba(253, 230, 138, 0.95); }
        }

        .pure-mode .ss-hotspot {
            display: none !important;
        }

        .ss-hotspots-strip {
            display: flex;
            gap: 0.5rem;
            overflow-x: auto;
            padding: 0.75rem 1.25rem;
            background: rgba(15, 23, 42, 0.8);
            border-top: 1px solid rgba(148, 163, 184, 0.15);
        }
        .ss-strip-btn {
            flex-shrink: 0;
            background: rgba(30, 41, 59, 0.7);
            border: 1px solid rgba(148, 163, 184, 0.25);
            border-radius: 10px;
            padding: 0.45rem 0.85rem;
            color: #cbd5e1;
            font-size: 0.82rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.18s ease;
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
        }
        .ss-strip-btn:hover {
            border-color: #06b6d4;
            color: #ffffff;
        }
        .ss-strip-btn.active {
            background: rgba(6, 182, 212, 0.35);
            border-color: #06b6d4;
            color: #ffffff;
            box-shadow: 0 0 12px rgba(6, 182, 212, 0.3);
        }

        .adj-detail-card {
            background: linear-gradient(145deg, rgba(30, 41, 59, 0.95), rgba(15, 23, 42, 0.98));
            border-radius: 20px;
            border: 1.5px solid rgba(6, 182, 212, 0.4);
            padding: 1.5rem 1.6rem;
            margin-top: 1.5rem;
            box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
            display: flex;
            flex-direction: column;
            gap: 1.1rem;
        }
        .adj-detail-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 0.8rem;
            border-bottom: 1px solid rgba(148, 163, 184, 0.18);
            padding-bottom: 0.8rem;
        }
        .adj-title-group {
            display: flex;
            align-items: center;
            gap: 0.6rem;
            flex-wrap: wrap;
        }
        .adj-main-word {
            font-size: 1.5rem;
            font-weight: 900;
            color: #ffffff;
        }
        .adj-modpol-pill {
            background: rgba(15, 23, 42, 0.85);
            border: 1.5px solid rgba(6, 182, 212, 0.5);
            color: #67e8f9;
            padding: 0.4rem 0.9rem;
            border-radius: 999px;
            font-size: 0.84rem;
            font-weight: 800;
            cursor: pointer;
            transition: all 0.2s ease;
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
        }
        .adj-modpol-pill:hover {
            background: rgba(6, 182, 212, 0.2);
            border-color: #67e8f9;
            color: #ffffff;
            transform: scale(1.04);
        }

        .adj-congruence-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1.2rem;
        }
        @media (max-width: 768px) {
            .adj-congruence-grid {
                grid-template-columns: 1fr;
            }
        }
        .adj-box {
            background: rgba(15, 23, 42, 0.7);
            border: 1.5px solid rgba(148, 163, 184, 0.2);
            border-radius: 14px;
            padding: 1.1rem 1.25rem;
            display: flex;
            flex-direction: column;
            gap: 0.55rem;
            transition: all 0.2s ease;
        }
        .adj-box.active-side {
            border-color: #10b981;
            background: rgba(16, 185, 129, 0.08);
            box-shadow: 0 0 16px rgba(16, 185, 129, 0.15);
        }
        .adj-box-badge {
            font-size: 0.76rem;
            font-weight: 800;
            text-transform: uppercase;
            padding: 0.2rem 0.6rem;
            border-radius: 6px;
            width: fit-content;
        }
        .adj-box.left .adj-box-badge {
            background: rgba(6, 182, 212, 0.2);
            color: #67e8f9;
        }
        .adj-box.right .adj-box-badge {
            background: rgba(249, 115, 22, 0.2);
            color: #fdba74;
        }
        .adj-box-sent-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 0.6rem;
        }
        .adj-box-sent {
            font-size: 1.1rem;
            font-weight: 800;
            color: #ffffff;
            line-height: 1.4;
        }
        .adj-highlight {
            padding: 0.1rem 0.4rem;
            border-radius: 6px;
        }
        .adj-box.left .adj-highlight {
            background: rgba(6, 182, 212, 0.25);
            color: #22d3ee;
            border-bottom: 2px solid #0891b2;
        }
        .adj-box.right .adj-highlight {
            background: rgba(249, 115, 22, 0.25);
            color: #fb923c;
            border-bottom: 2px solid #ea580c;
        }
        .adj-tts-btn {
            background: rgba(255, 255, 255, 0.1);
            border: 1px solid rgba(255, 255, 255, 0.2);
            color: #ffffff;
            border-radius: 8px;
            width: 34px;
            height: 34px;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            transition: all 0.18s ease;
        }
        .adj-tts-btn:hover {
            background: rgba(255, 255, 255, 0.25);
            transform: scale(1.08);
        }
        .adj-box-exp {
            font-size: 0.9rem;
            color: #cbd5e1;
            line-height: 1.45;
        }

        .adj-aha-bar {
            background: rgba(15, 23, 42, 0.7);
            border: 1px dashed rgba(6, 182, 212, 0.4);
            border-radius: 12px;
            padding: 0.9rem 1.15rem;
            font-size: 0.92rem;
            color: #a5f3fc;
            display: flex;
            align-items: center;
            gap: 0.65rem;
        }

        /* Quiz */
        .ss-quiz-card {
            background: linear-gradient(145deg, rgba(30, 41, 59, 0.9), rgba(15, 23, 42, 0.95));
            border: 1.5px solid rgba(6, 182, 212, 0.35);
            border-radius: 20px;
            padding: 1.75rem 1.85rem;
            max-width: 780px;
            margin: 0 auto;
            box-shadow: 0 14px 36px rgba(0, 0, 0, 0.45);
        }
        .ss-quiz-progress {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.25rem;
            font-size: 0.86rem;
            font-weight: 800;
            color: #94a3b8;
        }
        .ss-quiz-question-box {
            background: rgba(15, 23, 42, 0.7);
            border: 1px solid rgba(148, 163, 184, 0.2);
            border-radius: 14px;
            padding: 1.25rem 1.4rem;
            margin-bottom: 1.35rem;
            font-size: 1.15rem;
            font-weight: 700;
            color: #ffffff;
            line-height: 1.5;
        }
        .ss-quiz-options {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1rem;
            margin-bottom: 1.25rem;
        }
        @media (max-width: 540px) {
            .ss-quiz-options { grid-template-columns: 1fr; }
        }
        .ss-quiz-opt-btn {
            background: rgba(30, 41, 59, 0.85);
            border: 2px solid rgba(148, 163, 184, 0.25);
            border-radius: 14px;
            padding: 1rem 1.25rem;
            font-size: 1.1rem;
            font-weight: 800;
            color: #ffffff;
            cursor: pointer;
            transition: all 0.2s ease;
            text-align: center;
        }
        .ss-quiz-opt-btn:hover {
            border-color: #06b6d4;
            background: rgba(6, 182, 212, 0.15);
            transform: translateY(-2px);
        }
        .ss-quiz-opt-btn.correct {
            background: rgba(16, 185, 129, 0.25);
            border-color: #10b981;
            color: #34d399;
        }
        .ss-quiz-opt-btn.wrong {
            background: rgba(239, 68, 68, 0.25);
            border-color: #ef4444;
            color: #fca5a5;
        }
        .ss-quiz-feedback {
            padding: 1rem 1.2rem;
            border-radius: 12px;
            font-size: 0.95rem;
            margin-bottom: 1.25rem;
            display: none;
            line-height: 1.5;
        }
        .ss-quiz-feedback.show { display: block; }
        .ss-quiz-feedback.correct {
            background: rgba(16, 185, 129, 0.15);
            border: 1px solid rgba(16, 185, 129, 0.4);
            color: #a7f3d0;
        }
        .ss-quiz-feedback.wrong {
            background: rgba(239, 68, 68, 0.15);
            border: 1px solid rgba(239, 68, 68, 0.4);
            color: #fecaca;
        }
        .ss-quiz-next-btn {
            background: linear-gradient(135deg, #0891b2, #0e7490);
            border: none;
            color: #ffffff;
            padding: 0.75rem 1.5rem;
            border-radius: 12px;
            font-weight: 800;
            font-size: 0.95rem;
            cursor: pointer;
            display: none;
            margin-left: auto;
            transition: all 0.2s ease;
        }
    `,p.appendChild(N);const w=document.createElement("div");w.className="ss-top-bar";const z=document.createElement("button");z.className="ss-back-btn",z.innerHTML=o&&o.from==="overview"?"← Tilbage til sansningsoversigten":o&&o.from==="flade3"?"← Tilbage til hovedflade 3":"← Tilbage til hovedflade 1",z.onclick=()=>{o&&o.from==="overview"?k("grammatik_sansning"):o&&o.from==="flade3"?k("sansning_flade3"):k("sansning_flade1")},w.appendChild(z);const E=document.createElement("span");E.className="ss-station-badge",E.innerHTML=(o&&o.from==="flade3","Station 4.1 • Sindets sansning"),w.appendChild(E),p.appendChild(w);const L=document.createElement("div");L.className="ss-hero",L.innerHTML=`
        <h1>Sindets sansning: synes vs. tror vs. mener vs. ved</h1>
        <p>
            På dansk afslører verbet sindets kilde: <strong>Synes</strong> udspringer direkte af kroppens 
            smagsløg, hud og sanser her og nu. <strong>Tror</strong> er hovedets gæt om en uvis fremtid. 
            <strong>Mener</strong> er en principiel holdning i samtalen. <strong>Ved</strong> er faktuel sandhed.
        </p>
    `,p.appendChild(L);const u=document.createElement("div");u.className="ss-tabs-nav",u.innerHTML=`
        <button class="ss-tab-btn active" data-tab="tab_vrimmel">
            1. Diktomisk vrimlebillede
        </button>
        <button class="ss-tab-btn" data-tab="tab_quiz">
            2. Sanse-træner: synes, tror eller mener?
        </button>
        <button class="ss-tab-btn" data-tab="tab_original">
            3. Det komplette værksted (tror, synes, mener og ved)
        </button>
    `,p.appendChild(u);const h=document.createElement("div"),s=document.createElement("div");s.className="ss-tab-panel active",s.id="panel-vrimmel",s.innerHTML=`
        <div class="contrast-canvas-card">
            <div class="contrast-control-bar">
                <span class="contrast-instruction">
                    Klik på motiverne i venstre eller højre side for at se modsætningen lyse op!
                </span>
                <button class="pure-toggle-btn" id="pure-toggle-btn">
                    Ren visning: <strong id="pure-status-label">Fra</strong>
                </button>
            </div>

            <div class="contrast-split-stage" id="split-stage">
                <!-- VENSTRE HALVDEL: KROPPENS SANSE-SANDHED (Væren / Synes) -->
                <div class="stage-half left-half" id="stage-left">
                    <div class="stage-half-header cool">
                        Venstre: Kroppens sanse-sandhed (synes)
                    </div>
                    <img src="assets/sansning_sindet_venstre.jpg" alt="Kroppens sansning - Synes" class="stage-half-img" />
                    <div id="hotspots-left"></div>
                </div>

                <!-- HØJRE HALVDEL: HOVEDETS TANKER OG VURDERING (Forvandling / Tror, mener og ved) -->
                <div class="stage-half right-half" id="stage-right">
                    <div class="stage-half-header warm">
                        Højre: Hovedets tanker og debat (tror, mener og ved)
                    </div>
                    <img src="assets/sansning_sindet_hoejre.jpg" alt="Hovedets tanker - Tror, mener, ved" class="stage-half-img" />
                    <div id="hotspots-right"></div>
                </div>
            </div>

            <!-- Hurtig-knapper til de 5 par -->
            <div class="ss-hotspots-strip" id="hotspots-strip"></div>
        </div>

        <!-- DETALJE-KORT MED MODPOL -->
        <div class="adj-detail-card" id="detail-card"></div>
    `,h.appendChild(s);const a=document.createElement("div");a.className="ss-tab-panel",a.id="panel-quiz";let v=0,j=0;function $(){const e=y[v];if(v>=y.length){a.innerHTML=`
                <div class="ss-quiz-card" style="text-align: center;">
                    <h2 style="font-size: 1.8rem; margin: 0.5rem 0 1rem; color: #67e8f9;">
                        Træningsbane gennemført!
                    </h2>
                    <p style="font-size: 1.1rem; color: #cbd5e1; margin-bottom: 1.5rem;">
                        Du fik <strong>${j} af ${y.length}</strong> rigtige!
                    </p>
                    <button class="ss-back-btn" id="btn-restart-quiz" style="margin: 0 auto; background: #0891b2;">
                        Tag træningsbanen igen
                    </button>
                </div>
            `,a.querySelector("#btn-restart-quiz").onclick=()=>{v=0,j=0,$()};return}a.innerHTML=`
            <div class="ss-quiz-card">
                <div class="ss-quiz-progress">
                    <span>Opgave ${v+1} af ${y.length}</span>
                    <span>Score: ${j} rigtige</span>
                </div>
                
                <div class="ss-quiz-question-box">
                    "${e.prompt}"
                </div>

                <div class="ss-quiz-options">
                    <button class="ss-quiz-opt-btn" data-val="${e.options[0]}">
                        ${e.options[0]}
                    </button>
                    <button class="ss-quiz-opt-btn" data-val="${e.options[1]}">
                        ${e.options[1]}
                    </button>
                </div>

                <div class="ss-quiz-feedback" id="quiz-feedback"></div>

                <button class="ss-quiz-next-btn" id="quiz-next-btn">
                    Næste opgave →
                </button>
            </div>
        `;const n=a.querySelector("#quiz-feedback"),g=a.querySelector("#quiz-next-btn");a.querySelectorAll(".ss-quiz-opt-btn").forEach(m=>{m.onclick=()=>{a.querySelectorAll(".ss-quiz-opt-btn").forEach(c=>c.disabled=!0),m.getAttribute("data-val")===e.correct?(j++,m.classList.add("correct"),n.className="ss-quiz-feedback show correct",n.innerHTML=`<strong>Rigtigt!</strong> ${e.expl}`):(m.classList.add("wrong"),a.querySelector(`[data-val="${e.correct}"]`).classList.add("correct"),n.className="ss-quiz-feedback show wrong",n.innerHTML=`<strong>Prøv igen:</strong> Det rigtige er <em>"${e.correct}"</em>. ${e.expl}`),g.style.display="inline-flex"}}),g.onclick=()=>{v++,$()}}$(),h.appendChild(a);const f=document.createElement("div");f.className="ss-tab-panel",f.id="panel-original",f.innerHTML=`
        <div class="ss-embedded-wrapper" style="background: rgba(15, 23, 42, 0.9); border: 1.5px solid rgba(6, 182, 212, 0.35); border-radius: 20px; padding: 1.5rem; box-shadow: 0 12px 32px rgba(0,0,0,0.4);">
            <div style="text-align: center; margin-bottom: 1.2rem;">
                <span style="font-size: 0.85rem; font-weight: 800; color: #67e8f9; text-transform: uppercase;">
                    Det komplette sindets værksted (100% bevaret)
                </span>
                <h2 style="font-size: 1.6rem; margin: 0.3rem 0; color: #ffffff;">
                    Tror, synes, mener og ved
                </h2>
                <p style="color: #cbd5e1; font-size: 0.95rem; max-width: 720px; margin: 0 auto;">
                    Herunder finder du det fulde originale modul med interaktiv quiz og dybdegående teori.
                </p>
            </div>
            <div id="embedded-trorsynes-mount"></div>
        </div>
    `;const P=f.querySelector("#embedded-trorsynes-mount");O(P,k,{}),h.appendChild(f),p.appendChild(h);const C=s.querySelector("#split-stage"),V=s.querySelector("#hotspots-left"),J=s.querySelector("#hotspots-right"),D=s.querySelector("#hotspots-strip"),A=s.querySelector("#detail-card"),T=s.querySelector("#pure-toggle-btn");T.onclick=()=>{q=!q;const e=s.querySelector("#pure-status-label");q?(C.classList.add("pure-mode"),T.classList.add("active"),e&&(e.textContent="Til")):(C.classList.remove("pure-mode"),T.classList.remove("active"),e&&(e.textContent="Fra"))};function x(){V.innerHTML="",J.innerHTML="",S.forEach((r,c)=>{const i=c===b,d=document.createElement("button");d.className="ss-hotspot",i&&t==="left"&&d.classList.add("active"),i&&t==="right"&&d.classList.add("partner-active"),d.style.left=`${r.left.x}%`,d.style.top=`${r.left.y}%`,d.innerHTML=r.icon,d.title=`${r.left.word} (${r.title})`,d.onclick=H=>{H.stopPropagation(),b=c,t="left",x()},V.appendChild(d);const l=document.createElement("button");l.className="ss-hotspot",i&&t==="right"&&l.classList.add("active"),i&&t==="left"&&l.classList.add("partner-active"),l.style.left=`${r.right.x}%`,l.style.top=`${r.right.y}%`,l.innerHTML=r.icon,l.title=`${r.right.word} (${r.title})`,l.onclick=H=>{H.stopPropagation(),b=c,t="right",x()},J.appendChild(l)}),D.innerHTML="",S.forEach((r,c)=>{const i=document.createElement("button");i.className=`ss-strip-btn ${c===b?"active":""}`,i.innerHTML=`${r.icon} ${r.left.word} / ${r.right.word}`,i.onclick=()=>{b=c,x()},D.appendChild(i)});const e=S[b],n=t==="left"?e.left:e.right,g=t==="left"?"right":"left";t==="left"?e.right:e.left;const m=t==="left"?`Skift til: ${e.right.word} (forvandling / hovedet)`:`Skift til: ${e.left.word} (væren / kroppen)`;A.innerHTML=`
            <div class="adj-detail-header">
                <div class="adj-title-group">
                    <span class="adj-main-word">${n.word}</span>
                    <span style="color: #94a3b8; font-size: 0.9rem;">(${e.title})</span>
                </div>
                <button class="adj-modpol-pill" id="card-swap-btn">
                    <span>⇄</span>
                    <span>${m}</span>
                </button>
            </div>

            <div class="adj-congruence-grid">
                <div class="adj-box left ${t==="left"?"active-side":""}">
                    <span class="adj-box-badge">Venstre: Kroppens sanse-sandhed (synes)</span>
                    <div class="adj-box-sent-row">
                        <div class="adj-box-sent">
                            "${e.left.sent.replace(e.left.word,`<span class="adj-highlight">${e.left.word}</span>`)}"
                        </div>
                    </div>
                    <div class="adj-box-exp">${e.left.exp}</div>
                </div>

                <div class="adj-box right ${t==="right"?"active-side":""}">
                    <span class="adj-box-badge">Højre: Hovedets tanker (tror, mener og ved)</span>
                    <div class="adj-box-sent-row">
                        <div class="adj-box-sent">
                            "${e.right.sent.replace(e.right.word,`<span class="adj-highlight">${e.right.word}</span>`)}"
                        </div>
                    </div>
                    <div class="adj-box-exp">${e.right.exp}</div>
                </div>
            </div>

            <div class="adj-aha-bar">
                <span><strong>Sanse-nøglen:</strong> ${e.aha}</span>
            </div>
        `,A.querySelector("#card-swap-btn").onclick=()=>{t=g,x()}}x(),u.querySelectorAll(".ss-tab-btn").forEach(e=>{e.onclick=()=>{u.querySelectorAll(".ss-tab-btn").forEach(g=>g.classList.remove("active")),e.classList.add("active");const n=e.getAttribute("data-tab");h.querySelectorAll(".ss-tab-panel").forEach(g=>g.classList.remove("active")),n==="tab_vrimmel"&&s.classList.add("active"),n==="tab_quiz"&&a.classList.add("active"),n==="tab_original"&&f.classList.add("active")}}),M.appendChild(p)}export{U as renderSansningSindetView};
