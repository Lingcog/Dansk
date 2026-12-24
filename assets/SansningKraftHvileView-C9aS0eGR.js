import"./translations-bundle-YTSO-kTR.js";import{a as A,g as V}from"./index-e03Q-tNX.js";import{renderVerberKraftHvileView as I}from"./VerberKraftHvileView-COQHlSUd.js";import{renderVerberLiggerLaeserView as _}from"./VerberLiggerLaeserView-DaaSevc6.js";function Q(H,b,f={}){H.innerHTML="",A(V());const i=document.createElement("div");i.className="view-container sansning-station-view";let T="bog",l=!1;const $=[{key:"bog",title:"Bogen og bordet (lægge / ligge)",icon:"📖",left:{x:49,y:78,word:"lægger",sent:"Hun lægger bogen på bordet.",exp:"Hånden griber om bogen, fører den gennem luften og anbringer den (kroppens kraft)."},right:{x:50,y:78,word:"ligger",sent:"Bogen ligger på bordet.",exp:"Bogen hviler vandret i fuldstændig ro uden menneskelig berøring."},aha:"Æ i lÆgge = bevÆgelse/håndkraft. I i lIgge = stIlstand/hvIle."},{key:"kop",title:"Koppen og hylden (stille / stå)",icon:"☕",left:{x:16,y:38,word:"stiller",sent:"Han stiller koppen op på hylden.",exp:"Armen løfter koppen opad og placerer den oprejst på hylden."},right:{x:16,y:37,word:"står",sent:"Koppen står på hylden.",exp:"Koppen befinder sig lodret i ro på hylden."},aha:"Stiller = hånden anbringer tingen oprejst. Står = tingen hviler lodret."},{key:"bamse",title:"Bamsen i sofaen (sætte / sidde)",icon:"🧸",left:{x:80,y:73,word:"sætter",sent:"Pigen sætter bamsen til rette i sofaen.",exp:"Barnets hænder flytter bamsen og anbringer den i sofahjørnet."},right:{x:80,y:72,word:"sidder",sent:"Bamsen sidder i sofaen.",exp:"Bamsen hviler med bunden i puden i ro."},aha:"Sætter = bevæger mod en stilling. Sidder = hviler i stillingen."},{key:"vase",title:"Katten og blomstervasen (vælte)",icon:"🏺",left:{x:69,y:49,word:"væltede",sent:"Katten væltede vasen med halen.",exp:"Kattens krop udøvede en ydre kraft på vasen, der fik den til at falde."},right:{x:38,y:74,word:"ligger væltet",sent:"Vasen væltede og ligger nu på gulvet.",exp:"Vasen hviler nu vandret på gulvtæppet."},aha:"Nogen vælter tingen (kraft) vs. tingen vælter af sig selv (hændelse)."},{key:"avis",title:"Mads med avisen (kropsrammen)",icon:"📰",left:{x:89,y:44,word:"sætter sig",sent:"Han sætter sig i lænestolen.",exp:"Kroppen udfører bevægelsen ned i stolen."},right:{x:88,y:46,word:"sidder og læser",sent:"Han sidder og læser dagens avis.",exp:"Kroppen danner en stabil fysisk ramme om læsningen."},aha:"Sætter sig = selve bevægelsen. Sidder og læser = den rolige kropsramme."}],m=[{prompt:"Jeg er træt i armene, så jeg ... tasken på gulvet.",options:["lægger","ligger"],correct:"lægger",expl:"Hånden og armen udfører en aktiv bevægelse for at anbringe tasken."},{prompt:"Hvor er mine nøgler? De ... henne på køkkenbordet.",options:["lægger","ligger"],correct:"ligger",expl:"Nøglerne befinder sig i ro på bordet uden nogen, der rører ved dem."},{prompt:"Kom indenfor og ... dig i den bløde stol.",options:["sæt","sid"],correct:"sæt",expl:"Du skal flytte din krop ned i stolen (aktiv handling: sæt dig)."},{prompt:"Gæsterne ... allerede ved bordet og venter på maden.",options:["sætter","sidder"],correct:"sidder",expl:"Gæsterne befinder sig i hvilestillingen på stolene."}],j=document.createElement("style");j.textContent=`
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
            border-color: #ec4899;
            background: rgba(30, 41, 59, 0.9);
            transform: translateX(-2px);
        }

        .ss-station-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            background: rgba(236, 72, 153, 0.15);
            border: 1px solid rgba(236, 72, 153, 0.45);
            border-radius: 999px;
            padding: 0.35rem 0.85rem;
            font-size: 0.8rem;
            font-weight: 800;
            color: #f472b6;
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
            background: linear-gradient(135deg, #ec4899 20%, #ffffff 60%, #38bdf8 100%);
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
            background: linear-gradient(135deg, #db2777, #be185d);
            color: #ffffff;
            box-shadow: 0 0 16px rgba(236, 72, 153, 0.4);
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
            border: 1.5px solid rgba(236, 72, 153, 0.35);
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
            border-color: #ec4899;
            color: #ffffff;
        }
        .pure-toggle-btn.active {
            background: rgba(236, 72, 153, 0.3);
            border-color: #ec4899;
            color: #f472b6;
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
            color: #fbcfe8;
            border: 1.5px solid rgba(236, 72, 153, 0.6);
            background: rgba(131, 24, 67, 0.85);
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
        .stage-half.left-half .ss-hotspot { background: #db2777; }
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
            background: #f472b6 !important;
            box-shadow: 0 0 20px rgba(244, 114, 182, 0.9);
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
            border-color: #ec4899;
            color: #ffffff;
        }
        .ss-strip-btn.active {
            background: rgba(236, 72, 153, 0.35);
            border-color: #ec4899;
            color: #ffffff;
            box-shadow: 0 0 12px rgba(236, 72, 153, 0.3);
        }

        .adj-detail-card {
            background: linear-gradient(145deg, rgba(30, 41, 59, 0.95), rgba(15, 23, 42, 0.98));
            border-radius: 20px;
            border: 1.5px solid rgba(236, 72, 153, 0.4);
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
            border: 1.5px solid rgba(236, 72, 153, 0.5);
            color: #f472b6;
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
            background: rgba(236, 72, 153, 0.2);
            border-color: #f472b6;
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
        .ss-contrast-box.kraft {
            background: linear-gradient(145deg, rgba(131, 24, 67, 0.25), rgba(15, 23, 42, 0.85));
            border: 1.5px solid rgba(236, 72, 153, 0.45);
        }
        .ss-contrast-box.hvile {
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
        .ss-contrast-box.kraft .ss-box-badge {
            background: rgba(236, 72, 153, 0.2);
            color: #f472b6;
        }
        .ss-contrast-box.hvile .ss-box-badge {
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
        .ss-contrast-box.kraft .ss-box-verb-highlight {
            background: rgba(236, 72, 153, 0.25);
            color: #f472b6;
            border-bottom: 2px solid #ec4899;
        }
        .ss-contrast-box.hvile .ss-box-verb-highlight {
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
            border: 1px dashed rgba(236, 72, 153, 0.45);
            border-radius: 12px;
            padding: 0.85rem 1.15rem;
            font-size: 0.92rem;
            color: #fbcfe8;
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
        .ss-embedded-subnav {
            display: flex;
            gap: 0.6rem;
            margin-bottom: 1.2rem;
            justify-content: center;
            flex-wrap: wrap;
        }

        /* Quiz styles */
        .ss-quiz-card {
            background: linear-gradient(145deg, rgba(30, 41, 59, 0.9), rgba(15, 23, 42, 0.95));
            border: 1.5px solid rgba(236, 72, 153, 0.4);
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
            border-color: #ec4899;
            background: rgba(236, 72, 153, 0.15);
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
            background: linear-gradient(135deg, #db2777, #be185d);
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
    `,i.appendChild(j);const u=document.createElement("div");u.className="ss-top-bar";const h=document.createElement("button");h.className="ss-back-btn",h.innerHTML=f&&f.from==="overview"?"← Tilbage til sansningsoversigten":"← Tilbage til hovedflade 1",h.onclick=()=>{f&&f.from==="overview"?b("grammatik_sansning"):b("sansning_flade1")},u.appendChild(h);const x=document.createElement("span");x.className="ss-station-badge",x.innerHTML="Station 2.2 • Kroppens kraft vs. tingens hvile",u.appendChild(x),i.appendChild(u);const k=document.createElement("div");k.className="ss-hero",k.innerHTML=`
        <h1>Kroppens kraft (lægge) vs. tingens hvile (ligge)</h1>
        <p>
            Oplev kausative par side om side: 
            <strong>Venstre side</strong> viser håndens aktive kraft (<em>"lægger, sætter, stiller"</em>), 
            mens <strong>højre side</strong> viser tingens rolige hvileposition (<em>"ligger, sidder, står"</em>).
        </p>
    `,i.appendChild(k);const d=document.createElement("div");d.className="ss-tabs-nav",d.innerHTML=`
        <button class="ss-tab-btn active" data-tab="tab_kontrast">
            1. Diktomisk vrimlebillede
        </button>
        <button class="ss-tab-btn" data-tab="tab_quiz">
            2. Træningsbane: kraft eller hvile?
        </button>
        <button class="ss-tab-btn" data-tab="tab_engine">
            3. De originale grammatikflader
        </button>
    `,i.appendChild(d);const g=document.createElement("div"),n=document.createElement("div");n.className="ss-tab-panel active",n.id="panel-kontrast",n.innerHTML=`
        <div class="contrast-canvas-card">
            <div class="contrast-control-bar">
                <div class="contrast-instruction">
                    <em>Klik på et motiv på venstre side (kraft) for at se dets modpol på højre side (hvile).</em>
                </div>
                <button class="pure-toggle-btn" id="pure-toggle-btn">
                    Ren visning: <strong id="pure-status-label">FRA</strong>
                </button>
            </div>

            <div class="contrast-split-stage" id="split-stage">
                <!-- VENSTRE HALVDEL: KROPPENS KRAFT (LÆGGE, SÆTTE, STILLE) -->
                <div class="stage-half left-half">
                    <div class="stage-half-header warm">Venstre: Kroppens kraft - hånden flytter tingen</div>
                    <img src="assets/sansning_kraft_hvile_venstre.jpg" alt="Kroppens kraft - Lægger, sætter, stiller" class="stage-half-img" />
                    <div id="left-hotspots-container"></div>
                </div>

                <!-- HØJRE HALVDEL: TINGENS HVILE (LIGGE, SIDDE, STÅ) -->
                <div class="stage-half right-half">
                    <div class="stage-half-header cool">Højre: Tingens hvile - tingen hviler i ro</div>
                    <img src="assets/sansning_kraft_hvile_hoejre.jpg" alt="Tingens hvile - Ligger, sidder, står" class="stage-half-img" />
                    <div id="right-hotspots-container"></div>
                </div>
            </div>

            <div class="ss-hotspots-strip" id="hotspots-strip"></div>
        </div>

        <div class="adj-detail-card" id="detail-card"></div>
    `,g.appendChild(n);const a=document.createElement("div");a.className="ss-tab-panel",a.id="panel-quiz";let c=0,v=0;function y(){const e=m[c];if(c>=m.length){a.innerHTML=`
                <div class="ss-quiz-card" style="text-align: center;">
                    <h2 style="font-size: 1.8rem; margin: 0.5rem 0 1rem; color: #f472b6;">
                        Træningsbane gennemført!
                    </h2>
                    <p style="font-size: 1.1rem; color: #cbd5e1; margin-bottom: 1.5rem;">
                        Du fik <strong>${v} af ${m.length}</strong> rigtige!
                    </p>
                    <button class="ss-back-btn" id="btn-restart-quiz" style="margin: 0 auto; background: #db2777;">
                        Tag træningsbanen igen
                    </button>
                </div>
            `,a.querySelector("#btn-restart-quiz").onclick=()=>{c=0,v=0,y()};return}a.innerHTML=`
            <div class="ss-quiz-card">
                <div class="ss-quiz-progress">
                    <span>Opgave ${c+1} af ${m.length}</span>
                    <span>Score: ${v} rigtige</span>
                </div>
                
                <div class="ss-quiz-question-box">
                    "${e.prompt}"
                </div>

                <div class="ss-quiz-options">
                    <button class="ss-quiz-opt-btn" data-val="${e.options[0]}">
                        ${e.options[0]} (kroppens kraft)
                    </button>
                    <button class="ss-quiz-opt-btn" data-val="${e.options[1]}">
                        ${e.options[1]} (tingens hvile)
                    </button>
                </div>

                <div class="ss-quiz-feedback" id="quiz-feedback"></div>

                <button class="ss-quiz-next-btn" id="quiz-next-btn">
                    Næste opgave →
                </button>
            </div>
        `;const r=a.querySelector("#quiz-feedback"),t=a.querySelector("#quiz-next-btn");a.querySelectorAll(".ss-quiz-opt-btn").forEach(s=>{s.onclick=()=>{a.querySelectorAll(".ss-quiz-opt-btn").forEach(M=>M.disabled=!0),s.getAttribute("data-val")===e.correct?(v++,s.classList.add("correct"),r.className="ss-quiz-feedback show correct",r.innerHTML=`<strong>Rigtigt!</strong> ${e.expl}`):(s.classList.add("wrong"),a.querySelector(`[data-val="${e.correct}"]`).classList.add("correct"),r.className="ss-quiz-feedback show wrong",r.innerHTML=`<strong>Prøv igen:</strong> Det rigtige er <em>"${e.correct}"</em>. ${e.expl}`),t.style.display="inline-flex"}}),t.onclick=()=>{c++,y()}}y(),g.appendChild(a);const o=document.createElement("div");o.className="ss-tab-panel",o.id="panel-engine",o.innerHTML=`
        <div class="ss-embedded-wrapper">
            <div style="text-align: center; margin-bottom: 1.2rem;">
                <span style="font-size: 0.85rem; font-weight: 800; color: #f472b6; letter-spacing: 0.04em;">
                    De originale moduler
                </span>
                <h2 style="font-size: 1.6rem; margin: 0.3rem 0; color: #ffffff;">
                    Kausative verber og kropsrammen
                </h2>
                <p style="color: #FFC9CD; font-size: 0.95rem; max-width: 720px; margin: 0 auto;">
                    Skift mellem modulet for lægge/ligge (kausative par) og modulet for kropsrammen ("ligger og læser").
                </p>
            </div>
            
            <div class="ss-embedded-subnav">
                <button class="ss-strip-btn active" id="btn-sub-krafthvile">
                    Kausative par (lægge/ligge, sætte/sidde, stille/stå)
                </button>
                <button class="ss-strip-btn" id="btn-sub-liggerlaeser">
                    Kropsrammen ("ligger og læser" vs. "læser")
                </button>
            </div>

            <div id="embedded-module-mount"></div>
        </div>
    `;const w=o.querySelector("#embedded-module-mount");function z(e){w.innerHTML="",e==="krafthvile"?I(w,b,{isEmbedded:!0}):_(w,b,{isEmbedded:!0})}o.querySelector("#btn-sub-krafthvile").onclick=e=>{o.querySelectorAll(".ss-embedded-subnav .ss-strip-btn").forEach(r=>r.classList.remove("active")),e.target.classList.add("active"),z("krafthvile")},o.querySelector("#btn-sub-liggerlaeser").onclick=e=>{o.querySelectorAll(".ss-embedded-subnav .ss-strip-btn").forEach(r=>r.classList.remove("active")),e.target.classList.add("active"),z("liggerlaeser")},z("krafthvile"),g.appendChild(o),i.appendChild(g);const q=n.querySelector("#left-hotspots-container"),L=n.querySelector("#right-hotspots-container"),S=n.querySelector("#hotspots-strip"),C=n.querySelector("#detail-card"),E=n.querySelector("#pure-toggle-btn"),K=n.querySelector("#split-stage");E.onclick=()=>{l=!l,K.classList.toggle("pure-mode",l),E.classList.toggle("active",l),E.querySelector("#pure-status-label").textContent=l?"TIL":"FRA"};function p(e,r="left"){T=e;const t=$.find(s=>s.key===e);t&&(q.querySelectorAll(".ss-hotspot").forEach(s=>{s.classList.remove("active","partner-active"),s.dataset.key===e&&(r==="left"?s.classList.add("active"):s.classList.add("partner-active"))}),L.querySelectorAll(".ss-hotspot").forEach(s=>{s.classList.remove("active","partner-active"),s.dataset.key===e&&(r==="right"?s.classList.add("active"):s.classList.add("partner-active"))}),S.querySelectorAll(".ss-strip-btn").forEach(s=>{s.classList.toggle("active",s.dataset.key===e)}),C.innerHTML=`
            <div class="adj-detail-header">
                <div class="adj-title-group">
                    <span class="adj-main-word">${t.title}</span>
                </div>
                <div class="adj-modpol-pill" id="card-swap-btn" title="Klik for at skifte fokus">
                    <span>${r==="left"?"Skift til hvile":"Skift til kraft"}</span>
                    <strong>${r==="left"?t.right.word+" ➔":t.left.word+" ➔"}</strong>
                </div>
            </div>

            <div class="adj-congruence-grid">
                <!-- Venstre: Håndens kraft -->
                <div class="ss-contrast-box kraft">
                    <span class="ss-box-badge">Venstre: Kroppens kraft (${t.left.word})</span>
                    <div class="ss-box-sent-row">
                        <span class="ss-box-sent">
                            ${t.left.sent.replace(t.left.word,`<span class="ss-box-verb-highlight">${t.left.word}</span>`)}
                        </span>
                    </div>
                    <div class="ss-box-exp">${t.left.exp}</div>
                </div>

                <!-- Højre: Tingens hvile -->
                <div class="ss-contrast-box hvile">
                    <span class="ss-box-badge">Højre: Tingens hvile (${t.right.word})</span>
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
        `,C.querySelector("#card-swap-btn").onclick=()=>{p(e,r==="left"?"right":"left")})}function N(){q.innerHTML="",L.innerHTML="",S.innerHTML="",$.forEach(e=>{const r=document.createElement("button");r.className="ss-hotspot",r.style.left=`${e.left.x}%`,r.style.top=`${e.left.y}%`,r.dataset.key=e.key,r.innerHTML=e.icon,r.title=`${e.title} (Kraft: ${e.left.word})`,r.onclick=()=>p(e.key,"left"),q.appendChild(r);const t=document.createElement("button");t.className="ss-hotspot",t.style.left=`${e.right.x}%`,t.style.top=`${e.right.y}%`,t.dataset.key=e.key,t.innerHTML=e.icon,t.title=`${e.title} (Hvile: ${e.right.word})`,t.onclick=()=>p(e.key,"right"),L.appendChild(t);const s=document.createElement("button");s.className="ss-strip-btn",s.dataset.key=e.key,s.innerHTML=`${e.icon} ${e.title.split(" ")[0]}`,s.onclick=()=>p(e.key,"left"),S.appendChild(s)}),p(T,"left")}N(),d.querySelectorAll(".ss-tab-btn").forEach(e=>{e.onclick=()=>{d.querySelectorAll(".ss-tab-btn").forEach(t=>t.classList.remove("active")),e.classList.add("active");const r=e.getAttribute("data-tab");g.querySelectorAll(".ss-tab-panel").forEach(t=>t.classList.remove("active")),r==="tab_kontrast"?n.classList.add("active"):r==="tab_quiz"?a.classList.add("active"):r==="tab_engine"&&o.classList.add("active")}}),H.appendChild(i)}export{Q as renderSansningKraftHvileView};
