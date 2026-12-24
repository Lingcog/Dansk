import"./translations-bundle-YTSO-kTR.js";import{a as N,g as R}from"./index-CfYM68Hl.js";import{renderVerberHarErView as V}from"./VerberHarErView-BZ75gjDY.js";function K(E,x,p={}){E.innerHTML="",N(R());const o=document.createElement("div");o.className="view-container sansning-station-view";let H="cykel",d=!1;const L=[{key:"cykel",title:"Cyklisten (I skoven vs. På arbejde)",icon:"🚴",left:{x:35,y:65,word:"har cyklet",sent:"Hun har cyklet i skoven i 2 timer.",exp:"Motoren i benene kørte rundt i cirkler. Ren fysisk aktivitet uden skift fra A til B."},right:{x:35,y:65,word:"er cyklet",sent:"Hun er cyklet på arbejde.",exp:"Hun krydsede bygrænsen og flyttede sin fysiske position fra hjemmet til kontoret."},aha:"Cyklet rundt på stien = HAR (motoren kører). Cyklet hen til et nyt sted = ER (skift af sted)."},{key:"maler",title:"Malerne og huset",icon:"🎨",left:{x:75,y:35,word:"har malet",sent:"Malerne har malet facaden i dag.",exp:"Fokus på håndværkerne og deres arbejde med pensler og malerspande."},right:{x:75,y:35,word:"er malet",sent:"Huset er malet nu.",exp:"Arbejdet er fuldført, og huset står i en ny, flot tilstand."},aha:"Handlingen der udføres = HAR malet. Den nye egenskab ved tingen = ER malet."},{key:"tog",title:"Toget ved stationen",icon:"🚆",left:{x:52,y:50,word:"har kørt",sent:"Toget har kørt 120 km/t.",exp:"Fokus på togets motorkraft og fart igennem landskabet."},right:{x:52,y:50,word:"er kørt",sent:"Toget er kørt fra perronen.",exp:"Perronen er nu tom! Toget har forladt stedet og er ikke længere til stede."},aha:"Har kørt stærkt = motoren. Er kørt = toget er væk fra perronen."},{key:"kage",title:"Bageriet og kagen",icon:"🥐",left:{x:20,y:40,word:"har bagt",sent:"Bageren har bagt kanelsnegle i morges.",exp:"Mennesket der æltede dejen og arbejdede ved den varme ovn."},right:{x:20,y:40,word:"er bagt",sent:"Kagen er bagt og klar til kaffen.",exp:"Kagen er færdig forvandlet og står som et sprødt resultat."},aha:"Bageren HAR bagt (aktivitet) -> Kagen ER bagt (tilstand/resultat)."},{key:"blomst",title:"Blomsterne i krukken",icon:"🌸",left:{x:82,y:65,word:"har vandet",sent:"Gartneren har vandet blomsterne.",exp:"Den aktive pleje og handling udført af gartneren."},right:{x:82,y:65,word:"er sprunget ud",sent:"Blomsterne er sprunget ud i fuldt flor.",exp:"Blomsterne gennemgik den biologiske forvandling til en ny tilstand."},aha:"Aktiv handling (har vandet) vs. biologisk tilstandsændring (er sprunget ud)."}],f=[{prompt:"Mads er ikke på kontoret længere. Han ... gået hjem.",options:["har","er"],correct:"er",expl:"Han har flyttet sig fra kontoret til hjemmet - et stedskift."},{prompt:"Vi trænede i fitness i dag. Vi ... svømmet 1000 meter.",options:["har","er"],correct:"har",expl:"Svømning frem og tilbage i bassinet er en ren fysisk aktivitet."},{prompt:"Maden dufter fantastisk! Mor ... lavet lasagne.",options:["har","er"],correct:"har",expl:"Mor er motoren, der udførte madlavningen."},{prompt:"Vinteren er slut, og sneen på plænen ... smeltet.",options:["har","er"],correct:"er",expl:"Sneen gennemgik en forvandling fra fast form til vand - tilstandsændring!"}],T=document.createElement("style");T.textContent=`
        /* Skjul vrimlebillede på abstrakt station */
        .contrast-split-stage, .split-stage, .stage-split-wrapper, .vrimmel-split-stage { display: none !important; }

        .sansning-station-view {
            max-width: 1200px;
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
            border-color: #10b981;
            background: rgba(30, 41, 59, 0.9);
            transform: translateX(-2px);
        }

        .ss-station-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            background: rgba(16, 185, 129, 0.15);
            border: 1px solid rgba(16, 185, 129, 0.45);
            border-radius: 999px;
            padding: 0.35rem 0.85rem;
            font-size: 0.8rem;
            font-weight: 800;
            color: #6ee7b7;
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
            background: linear-gradient(135deg, #10b981 20%, #ffffff 60%, #38bdf8 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .ss-hero p {
            color: #cbd5e1;
            font-size: 1.02rem;
            max-width: 820px;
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
            background: linear-gradient(135deg, #059669, #047857);
            color: #ffffff;
            box-shadow: 0 0 16px rgba(16, 185, 129, 0.4);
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
            border: 1.5px solid rgba(16, 185, 129, 0.35);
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
            border-color: #10b981;
            color: #ffffff;
        }
        .pure-toggle-btn.active {
            background: rgba(16, 185, 129, 0.3);
            border-color: #10b981;
            color: #6ee7b7;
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
        .stage-half-header.warm {
            color: #fed7aa;
            border: 1.5px solid rgba(251, 146, 60, 0.6);
            background: rgba(154, 52, 18, 0.85);
        }
        .stage-half-header.cool {
            color: #7dd3fc;
            border: 1.5px solid rgba(56, 189, 248, 0.6);
            background: rgba(12, 74, 110, 0.85);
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
        .stage-half.left-half .ss-hotspot { background: #ea580c; }
        .stage-half.right-half .ss-hotspot { background: #0284c7; }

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
            background: #fb923c !important;
            box-shadow: 0 0 20px rgba(251, 146, 60, 0.9);
        }
        .stage-half.right-half .ss-hotspot.partner-active {
            background: #38bdf8 !important;
            box-shadow: 0 0 20px rgba(56, 189, 248, 0.9);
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
            border-color: #10b981;
            color: #ffffff;
        }
        .ss-strip-btn.active {
            background: rgba(16, 185, 129, 0.35);
            border-color: #10b981;
            color: #ffffff;
            box-shadow: 0 0 12px rgba(16, 185, 129, 0.3);
        }

        .adj-detail-card {
            background: linear-gradient(145deg, rgba(30, 41, 59, 0.95), rgba(15, 23, 42, 0.98));
            border-radius: 20px;
            border: 1.5px solid rgba(16, 185, 129, 0.4);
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
            border: 1.5px solid rgba(16, 185, 129, 0.5);
            color: #6ee7b7;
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
            background: rgba(16, 185, 129, 0.2);
            border-color: #34d399;
            color: #ffffff;
            transform: scale(1.04);
        }

        .adj-congruence-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1.15rem;
        }
        @media (max-width: 768px) {
            .adj-congruence-grid { grid-template-columns: 1fr; }
        }

        .ss-contrast-box {
            border-radius: 14px;
            padding: 1.15rem 1.25rem;
            display: flex;
            flex-direction: column;
            gap: 0.55rem;
        }
        .ss-contrast-box.motoren {
            background: linear-gradient(145deg, rgba(154, 52, 18, 0.25), rgba(15, 23, 42, 0.85));
            border: 1.5px solid rgba(251, 146, 60, 0.45);
        }
        .ss-contrast-box.doeren {
            background: linear-gradient(145deg, rgba(12, 74, 110, 0.25), rgba(15, 23, 42, 0.85));
            border: 1.5px solid rgba(56, 189, 248, 0.45);
        }
        .ss-box-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.35rem;
            font-size: 0.76rem;
            font-weight: 800;
            text-transform: uppercase;
            padding: 0.25rem 0.65rem;
            border-radius: 6px;
            width: fit-content;
        }
        .ss-contrast-box.motoren .ss-box-badge {
            background: rgba(251, 146, 60, 0.2);
            color: #fdba74;
        }
        .ss-contrast-box.doeren .ss-box-badge {
            background: rgba(56, 189, 248, 0.2);
            color: #7dd3fc;
        }
        .ss-box-sent-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 0.6rem;
        }
        .ss-box-sent {
            font-size: 1.1rem;
            font-weight: 800;
            color: #ffffff;
            line-height: 1.4;
        }
        .ss-box-verb-highlight {
            padding: 0.1rem 0.45rem;
            border-radius: 6px;
        }
        .ss-contrast-box.motoren .ss-box-verb-highlight {
            background: rgba(251, 146, 60, 0.25);
            color: #fb923c;
            border-bottom: 2px solid #fb923c;
        }
        .ss-contrast-box.doeren .ss-box-verb-highlight {
            background: rgba(56, 189, 248, 0.25);
            color: #38bdf8;
            border-bottom: 2px solid #38bdf8;
        }
        .ss-tts-audio-btn {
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
        .ss-tts-audio-btn:hover {
            background: rgba(255, 255, 255, 0.25);
            transform: scale(1.08);
        }
        .ss-box-exp {
            font-size: 0.9rem;
            color: #cbd5e1;
            line-height: 1.5;
        }

        .ss-insp-aha {
            background: rgba(15, 23, 42, 0.7);
            border: 1px dashed rgba(16, 185, 129, 0.45);
            border-radius: 12px;
            padding: 0.85rem 1.15rem;
            font-size: 0.92rem;
            color: #a7f3d0;
            display: flex;
            align-items: center;
            gap: 0.65rem;
        }

        .ss-embedded-wrapper {
            background: rgba(15, 23, 42, 0.85);
            border: 1.5px solid rgba(148, 163, 184, 0.22);
            border-radius: 20px;
            padding: 1rem;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
        }

        /* Quiz styles */
        .ss-quiz-card {
            background: linear-gradient(145deg, rgba(30, 41, 59, 0.9), rgba(15, 23, 42, 0.95));
            border: 1.5px solid rgba(16, 185, 129, 0.4);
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
            font-size: 1.08rem;
            font-weight: 800;
            color: #ffffff;
            cursor: pointer;
            transition: all 0.2s ease;
            text-align: center;
        }
        .ss-quiz-opt-btn:hover:not(:disabled) {
            border-color: #10b981;
            background: rgba(16, 185, 129, 0.15);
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
            background: linear-gradient(135deg, #059669, #047857);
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
    `,o.appendChild(T);const m=document.createElement("div");m.className="ss-top-bar";const u=document.createElement("button");u.className="ss-back-btn",u.innerHTML=p&&p.from==="overview"?"← Tilbage til sansningsoversigten":"← Tilbage til hovedflade 1",u.onclick=()=>{p&&p.from==="overview"?x("grammatik_sansning"):x("sansning_flade1")},m.appendChild(u);const k=document.createElement("span");k.className="ss-station-badge",k.innerHTML="Station 2.6 • Aktivitet vs. resultat (har vs. er)",m.appendChild(k),o.appendChild(m);const v=document.createElement("div");v.className="ss-hero",v.innerHTML=`
        <h1>Aktivitet (har) vs. tilstandsskift (er)</h1>
        <p>
            Se modpolerne side om side: 
            <strong>Venstre side</strong> viser motoren der arbejder (<em>"Hun har cyklet i skoven"</em>), 
            mens <strong>højre side</strong> viser det fuldførte skift til et nyt sted eller resultat (<em>"Hun er cyklet på arbejde"</em>).
        </p>
    `,o.appendChild(v);const l=document.createElement("div");l.className="ss-tabs-nav",l.innerHTML=`
        <button class="ss-tab-btn active" data-tab="tab_kontrast">
            1. Diktomisk vrimlebillede
        </button>
        <button class="ss-tab-btn" data-tab="tab_quiz">
            2. Træningsbane: har eller er?
        </button>
        <button class="ss-tab-btn" data-tab="tab_engine">
            3. Det originale har/er-værksted
        </button>
    `,o.appendChild(l);const c=document.createElement("div"),n=document.createElement("div");n.className="ss-tab-panel active",n.id="panel-kontrast",n.innerHTML=`
        <div class="contrast-canvas-card">
            <div class="contrast-control-bar">
                <div class="contrast-instruction">
                    <em>Klik på et motiv på venstre side (har) for at se dets modpol på højre side (er).</em>
                </div>
                <button class="pure-toggle-btn" id="pure-toggle-btn">
                    Ren visning: <strong id="pure-status-label">FRA</strong>
                </button>
            </div>

            <div class="contrast-split-stage" id="split-stage">
                <!-- VENSTRE HALVDEL: HAR (MOTOREN / AKTIVITET) -->
                <div class="stage-half left-half">
                    <div class="stage-half-header warm">Venstre: Motoren (har) - aktiviteten i arbejde</div>
                    <img src="assets/sansning_har_er_venstre.jpg" alt="Har - Motoren og aktiviteten i gang" class="stage-half-img" />
                    <div id="left-hotspots-container"></div>
                </div>

                <!-- HØJRE HALVDEL: ER (DØREN / RESULTATET) -->
                <div class="stage-half right-half">
                    <div class="stage-half-header cool">Højre: Døren og skiftet (er) - ny tilstand og sted</div>
                    <img src="assets/sansning_har_er_hoejre.jpg" alt="Er - Resultatet og det nye sted" class="stage-half-img" />
                    <div id="right-hotspots-container"></div>
                </div>
            </div>

            <div class="ss-hotspots-strip" id="hotspots-strip"></div>
        </div>

        <div class="adj-detail-card" id="detail-card"></div>
    `,c.appendChild(n);const s=document.createElement("div");s.className="ss-tab-panel",s.id="panel-quiz";let g=0,h=0;function y(){const e=f[g];if(g>=f.length){s.innerHTML=`
                <div class="ss-quiz-card" style="text-align: center;">
                    <h2 style="font-size: 1.8rem; margin: 0.5rem 0 1rem; color: #a7f3d0;">
                        Træningsbane gennemført!
                    </h2>
                    <p style="font-size: 1.1rem; color: #cbd5e1; margin-bottom: 1.5rem;">
                        Du fik <strong>${h} af ${f.length}</strong> rigtige!
                    </p>
                    <button class="ss-back-btn" id="btn-restart-quiz" style="margin: 0 auto; background: #059669;">
                        Tag træningsbanen igen
                    </button>
                </div>
            `,s.querySelector("#btn-restart-quiz").onclick=()=>{g=0,h=0,y()};return}s.innerHTML=`
            <div class="ss-quiz-card">
                <div class="ss-quiz-progress">
                    <span>Opgave ${g+1} af ${f.length}</span>
                    <span>Score: ${h} rigtige</span>
                </div>
                
                <div class="ss-quiz-question-box">
                    "${e.prompt}"
                </div>

                <div class="ss-quiz-options">
                    <button class="ss-quiz-opt-btn" data-val="har">
                        har (motoren i arbejde)
                    </button>
                    <button class="ss-quiz-opt-btn" data-val="er">
                        er (tilstandsskift / ny placering)
                    </button>
                </div>

                <div class="ss-quiz-feedback" id="quiz-feedback"></div>

                <button class="ss-quiz-next-btn" id="quiz-next-btn">
                    Næste opgave →
                </button>
            </div>
        `;const a=s.querySelector("#quiz-feedback"),t=s.querySelector("#quiz-next-btn");s.querySelectorAll(".ss-quiz-opt-btn").forEach(r=>{r.onclick=()=>{s.querySelectorAll(".ss-quiz-opt-btn").forEach(A=>A.disabled=!0),r.getAttribute("data-val")===e.correct?(h++,r.classList.add("correct"),a.className="ss-quiz-feedback show correct",a.innerHTML=`<strong>Rigtigt!</strong> ${e.expl}`):(r.classList.add("wrong"),s.querySelector(`[data-val="${e.correct}"]`).classList.add("correct"),a.className="ss-quiz-feedback show wrong",a.innerHTML=`<strong>Prøv igen:</strong> Det rigtige er <em>"${e.correct}"</em>. ${e.expl}`),t.style.display="inline-flex"}}),t.onclick=()=>{g++,y()}}y(),c.appendChild(s);const i=document.createElement("div");i.className="ss-tab-panel",i.id="panel-engine",i.innerHTML=`
        <div class="ss-embedded-wrapper">
            <div style="text-align: center; margin-bottom: 1.2rem;">
                <span style="font-size: 0.85rem; font-weight: 800; color: #a7f3d0; letter-spacing: 0.04em;">
                    Det komplette har/er-værksted
                </span>
                <h2 style="font-size: 1.6rem; margin: 0.3rem 0; color: #ffffff;">
                    De 3 stadier: proces <-> tilstand <-> adjektiv
                </h2>
                <p style="color: #FFC9CD; font-size: 0.95rem; max-width: 720px; margin: 0 auto;">
                    Herunder finder du det fulde originale har/er-modul med aha-værksted og de 3 træningsbaner.
                </p>
            </div>
            <div id="embedded-harer-mount"></div>
        </div>
    `;const M=i.querySelector("#embedded-harer-mount");V(M,x,{isEmbedded:!0}),c.appendChild(i),o.appendChild(c);const w=n.querySelector("#left-hotspots-container"),z=n.querySelector("#right-hotspots-container"),q=n.querySelector("#hotspots-strip"),S=n.querySelector("#detail-card"),j=n.querySelector("#pure-toggle-btn"),$=n.querySelector("#split-stage");j.onclick=()=>{d=!d,$.classList.toggle("pure-mode",d),j.classList.toggle("active",d),j.querySelector("#pure-status-label").textContent=d?"TIL":"FRA"};function b(e,a="left"){H=e;const t=L.find(r=>r.key===e);t&&(w.querySelectorAll(".ss-hotspot").forEach(r=>{r.classList.remove("active","partner-active"),r.dataset.key===e&&(a==="left"?r.classList.add("active"):r.classList.add("partner-active"))}),z.querySelectorAll(".ss-hotspot").forEach(r=>{r.classList.remove("active","partner-active"),r.dataset.key===e&&(a==="right"?r.classList.add("active"):r.classList.add("partner-active"))}),q.querySelectorAll(".ss-strip-btn").forEach(r=>{r.classList.toggle("active",r.dataset.key===e)}),S.innerHTML=`
            <div class="adj-detail-header">
                <div class="adj-title-group">
                    <span class="adj-main-word">${t.title}</span>
                </div>
                <div class="adj-modpol-pill" id="card-swap-btn" title="Klik for at skifte fokus">
                    <span>${a==="left"?"Skift til skiftet":"Skift til motoren"}</span>
                    <strong>${a==="left"?"er ➔":"har ➔"}</strong>
                </div>
            </div>

            <div class="adj-congruence-grid">
                <!-- Venstre: Motoren (har) -->
                <div class="ss-contrast-box motoren">
                    <span class="ss-box-badge">Venstre: Motoren i arbejde (har)</span>
                    <div class="ss-box-sent-row">
                        <span class="ss-box-sent">
                            ${t.left.sent.replace(t.left.word,`<span class="ss-box-verb-highlight">${t.left.word}</span>`)}
                        </span>
                    </div>
                    <div class="ss-box-exp">${t.left.exp}</div>
                </div>

                <!-- Højre: Døren (er) -->
                <div class="ss-contrast-box doeren">
                    <span class="ss-box-badge">Højre: Skiftet til ny tilstand (er)</span>
                    <div class="ss-box-sent-row">
                        <span class="ss-box-sent">
                            ${t.right.sent.replace(t.right.word,`<span class="ss-box-verb-highlight">${t.right.word}</span>`)}
                        </span>
                    </div>
                    <div class="ss-box-exp">${t.right.exp}</div>
                </div>
            </div>

            <div class="ss-insp-aha">
                <span><strong>Sanse-nøglen:</strong> ${t.aha}</span>
            </div>
        `,S.querySelector("#card-swap-btn").onclick=()=>{b(e,a==="left"?"right":"left")})}function C(){w.innerHTML="",z.innerHTML="",q.innerHTML="",L.forEach(e=>{const a=document.createElement("button");a.className="ss-hotspot",a.style.left=`${e.left.x}%`,a.style.top=`${e.left.y}%`,a.dataset.key=e.key,a.innerHTML=e.icon,a.title=`${e.title} (Motoren: ${e.left.word})`,a.onclick=()=>b(e.key,"left"),w.appendChild(a);const t=document.createElement("button");t.className="ss-hotspot",t.style.left=`${e.right.x}%`,t.style.top=`${e.right.y}%`,t.dataset.key=e.key,t.innerHTML=e.icon,t.title=`${e.title} (Skiftet: ${e.right.word})`,t.onclick=()=>b(e.key,"right"),z.appendChild(t);const r=document.createElement("button");r.className="ss-strip-btn",r.dataset.key=e.key,r.innerHTML=`${e.icon} ${e.title.split(" ")[0]}`,r.onclick=()=>b(e.key,"left"),q.appendChild(r)}),b(H,"left")}C(),l.querySelectorAll(".ss-tab-btn").forEach(e=>{e.onclick=()=>{l.querySelectorAll(".ss-tab-btn").forEach(t=>t.classList.remove("active")),e.classList.add("active");const a=e.getAttribute("data-tab");c.querySelectorAll(".ss-tab-panel").forEach(t=>t.classList.remove("active")),a==="tab_kontrast"?n.classList.add("active"):a==="tab_quiz"?s.classList.add("active"):a==="tab_engine"&&i.classList.add("active")}}),E.appendChild(o)}export{K as renderSansningHarErView};
