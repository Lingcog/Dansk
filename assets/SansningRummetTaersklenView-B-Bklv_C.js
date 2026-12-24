import"./translations-bundle-YTSO-kTR.js";import{a as K,g as _}from"./index-C44V90x8.js";function O(N,z,l={}){N.innerHTML="",K(_());const p=document.createElement("div");p.className="view-container sansning-station-view";let b=0,t="left",q=!1;const L=[{key:"hjem",title:"Bopælen og vejen hjem",icon:"🏡",left:{x:50,y:52,word:"hjemme",sent:"Vi hygger os hjemme i sofaen.",exp:"Kroppen befinder sig i ro inden for hjemmets fire vægge. Ingen dørtrin krydses."},right:{x:50,y:52,word:"hjem",sent:"Vi cykler hjem efter arbejde.",exp:"Kroppen er i bevægelse på vej mod bopælen og skal til at krydse indgangstærsklen."},aha:"-e på hjemme = du er der allerede i ro. Hjem uden e = du er på vej og krydser tærsklen."},{key:"ind",title:"Døren og dørtrinnet (inde vs. ind)",icon:"🚪",left:{x:35,y:60,word:"inde",sent:"Børnene leger inde i stuen, for det regner.",exp:"Børnene er afskærmet af murene. De opholder sig stabilt i rummet."},right:{x:35,y:60,word:"ind",sent:"Børnene løber ind, da regnen begynder.",exp:"Fødderne krydser det fysiske dørtrin fra udendørs til indendørs."},aha:"Inde = ro i stuen. Ind = foden krydser dørtrinnet."},{key:"op",title:"Trappen til 1. sal (oppe vs. op)",icon:"🪜",left:{x:68,y:35,word:"oppe",sent:"Sengen står oppe på 1. sal under skråvæggen.",exp:"Møblet hviler ubevægeligt på overetagen."},right:{x:68,y:35,word:"op",sent:"Han går op ad trappen for at gå i seng.",exp:"Kroppen bevæger sig trin for trin i lodret retning opad."},aha:"Oppe = på etagen i ro. Op = retningen mod toppen af trappen."},{key:"ud",title:"Terrassen og haven (ude vs. ud)",icon:"🌳",left:{x:20,y:65,word:"ude",sent:"Vi spiser frokost ude i det gode vejr.",exp:"Maden og personerne befinder sig i den friske luft under åben himmel."},right:{x:20,y:65,word:"ud",sent:"Vi går ud på terrassen med kaffekanden.",exp:"Man træder ud gennem havedøren og forlader stuen."},aha:"Ude = du sidder i havestolen. Ud = du åbner døren og træder frem."},{key:"ned",title:"Kældertrappen (nede vs. ned)",icon:"📦",left:{x:82,y:70,word:"nede",sent:"Vaskemaskinen står nede i vaskekælderen.",exp:"Maskinen hviler på kælderens betongulv."},right:{x:82,y:70,word:"ned",sent:"Hun bærer vasketøjskurven ned ad kældertrappen.",exp:"Kroppen transporterer vasketøjet nedad mod kælderen."},aha:"NedE = under jorden i ro. Ned = retningen mod bunden."}],k=[{prompt:"Det er koldt i dag, så jeg bliver ... i varmen.",options:["inde","ind"],correct:"inde",expl:"Du bliver på stedet i ro (-e angiver stilstand)."},{prompt:"Luk hunden ... i haven, så den kan tisse.",options:["ude","ud"],correct:"ud",expl:"Hunden skal krydse døren og bevæge sig ud i haven (retning uden -e)."},{prompt:"Jeg er træt efter en lang dag. Jeg vil bare ... og slappe af.",options:["hjemme","hjem"],correct:"hjem",expl:"Du er på farten og bevæger dig i retning af dit hjem (uden -e)."},{prompt:"Er du stadig på arbejde? Nej, jeg er ... nu og laver mad.",options:["hjemme","hjem"],correct:"hjemme",expl:"Du befinder dig i huset og er holdt op med at transportere dig (tilstand med -e)."},{prompt:"Vil du hente min trøje? Den ligger ... på skrivebordet.",options:["oppe","op"],correct:"oppe",expl:"Trøjen hviler ubevægeligt på 1. sal (tilstand med -e)."},{prompt:"Børnene leger ... i haven hele eftermiddagen.",options:["ude","ud"],correct:"ude",expl:"Legen foregår i haven over tid (tilstand med -e)."}],M=document.createElement("style");M.textContent=`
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
            border-color: #8b5cf6;
            background: rgba(30, 41, 59, 0.9);
            transform: translateX(-2px);
        }

        .ss-station-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            background: rgba(139, 92, 246, 0.15);
            border: 1px solid rgba(139, 92, 246, 0.45);
            border-radius: 999px;
            padding: 0.35rem 0.85rem;
            font-size: 0.8rem;
            font-weight: 800;
            color: #c4b5fd;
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
            background: linear-gradient(135deg, #a78bfa 20%, #ffffff 60%, #38bdf8 100%);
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
            background: linear-gradient(135deg, #7c3aed, #6d28d9);
            color: #ffffff;
            box-shadow: 0 0 16px rgba(139, 92, 246, 0.4);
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
            border: 1.5px solid rgba(139, 92, 246, 0.35);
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
            border-color: #8b5cf6;
            color: #ffffff;
        }
        .pure-toggle-btn.active {
            background: rgba(139, 92, 246, 0.3);
            border-color: #8b5cf6;
            color: #c4b5fd;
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
            color: #7dd3fc;
            border: 1.5px solid rgba(56, 189, 248, 0.6);
            background: rgba(12, 74, 110, 0.85);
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
        .stage-half.left-half .ss-hotspot { background: #7c3aed; }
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
            background: #38bdf8 !important;
            box-shadow: 0 0 20px rgba(56, 189, 248, 0.9);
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
            border-color: #8b5cf6;
            color: #ffffff;
        }
        .ss-strip-btn.active {
            background: rgba(139, 92, 246, 0.35);
            border-color: #8b5cf6;
            color: #ffffff;
            box-shadow: 0 0 12px rgba(139, 92, 246, 0.3);
        }

        .adj-detail-card {
            background: linear-gradient(145deg, rgba(30, 41, 59, 0.95), rgba(15, 23, 42, 0.98));
            border-radius: 20px;
            border: 1.5px solid rgba(139, 92, 246, 0.4);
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
            border: 1.5px solid rgba(139, 92, 246, 0.5);
            color: #c4b5fd;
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
            background: rgba(139, 92, 246, 0.2);
            border-color: #c4b5fd;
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
            background: rgba(56, 189, 248, 0.2);
            color: #7dd3fc;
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
            background: rgba(56, 189, 248, 0.25);
            color: #38bdf8;
            border-bottom: 2px solid #38bdf8;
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
            border: 1px dashed rgba(139, 92, 246, 0.4);
            border-radius: 12px;
            padding: 0.9rem 1.15rem;
            font-size: 0.92rem;
            color: #ddd6fe;
            display: flex;
            align-items: center;
            gap: 0.65rem;
        }

        /* Quiz */
        .ss-quiz-card {
            background: linear-gradient(145deg, rgba(30, 41, 59, 0.9), rgba(15, 23, 42, 0.95));
            border: 1.5px solid rgba(139, 92, 246, 0.35);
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
            border-color: #8b5cf6;
            background: rgba(139, 92, 246, 0.15);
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
            background: linear-gradient(135deg, #7c3aed, #6d28d9);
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

        .ss-dimensions-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
            gap: 1.2rem;
            margin-top: 1.2rem;
        }
        .ss-dim-card {
            background: rgba(15, 23, 42, 0.75);
            border: 1.5px solid rgba(148, 163, 184, 0.22);
            border-radius: 16px;
            padding: 1.2rem 1.35rem;
        }
        .ss-dim-head {
            font-weight: 800;
            font-size: 1.05rem;
            color: #ffffff;
            margin-bottom: 0.6rem;
            display: flex;
            align-items: center;
            gap: 0.45rem;
        }
    `,p.appendChild(M);const y=document.createElement("div");y.className="ss-top-bar";const j=document.createElement("button");j.className="ss-back-btn",j.innerHTML=l&&l.from==="overview"?"← Tilbage til sansningsoversigten":l&&l.from==="flade1"?"← Tilbage til hovedflade 1":"← Tilbage til hovedflade 2",j.onclick=()=>{l&&l.from==="overview"?z("grammatik_sansning"):l&&l.from==="flade1"?z("sansning_flade1"):z("sansning_flade2")},y.appendChild(j);const $=document.createElement("span");$.className="ss-station-badge",$.innerHTML="Station 2.4 • Rummet og tærsklen",y.appendChild($),p.appendChild(y);const H=document.createElement("div");H.className="ss-hero",H.innerHTML=`
        <h1>Rummet og tærsklen: hjemme vs. hjem / inde vs. ind</h1>
        <p>
            På dansk afslører det lille bogstav <strong>-e</strong>, om du er i ro i rummet 
            (<strong>hjemme, inde, ude, oppe, nede</strong>), eller om din krop krydser tærsklen 
            i en retningsbevægelse (<strong>hjem, ind, ud, op, ned</strong>).
        </p>
    `,p.appendChild(H);const f=document.createElement("div");f.className="ss-tabs-nav",f.innerHTML=`
        <button class="ss-tab-btn active" data-tab="tab_vrimmel">
            1. Diktomisk vrimlebillede
        </button>
        <button class="ss-tab-btn" data-tab="tab_quiz">
            2. Sanse-træner: med eller uden -e?
        </button>
        <button class="ss-tab-btn" data-tab="tab_dimensions">
            3. De 5 rumlige dimensioner
        </button>
    `,p.appendChild(f);const u=document.createElement("div"),s=document.createElement("div");s.className="ss-tab-panel active",s.id="panel-vrimmel",s.innerHTML=`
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
                <!-- VENSTRE HALVDEL: RO I RUMMET (Stilstand / -e) -->
                <div class="stage-half left-half" id="stage-left">
                    <div class="stage-half-header cool">
                        Venstre: Stilstand i rummet (hjemme, inde, ude, oppe, nede)
                    </div>
                    <img src="assets/sansning_rummet_venstre.jpg" alt="Ro i rummet - Hjemme, inde, ude, oppe, nede" class="stage-half-img" />
                    <div id="hotspots-left"></div>
                </div>

                <!-- HØJRE HALVDEL: KRYDSER TÆRSKLEN (Forvandling / Uden -e) -->
                <div class="stage-half right-half" id="stage-right">
                    <div class="stage-half-header warm">
                        Højre: Forvandling og retning (hjem, ind, ud, op, ned)
                    </div>
                    <img src="assets/sansning_rummet_hoejre.jpg" alt="Krydser tærsklen - Hjem, ind, ud, op, ned" class="stage-half-img" />
                    <div id="hotspots-right"></div>
                </div>
            </div>

            <!-- Hurtig-knapper til de 5 par -->
            <div class="ss-hotspots-strip" id="hotspots-strip"></div>
        </div>

        <!-- DETALJE-KORT MED MODPOL -->
        <div class="adj-detail-card" id="detail-card"></div>
    `,u.appendChild(s);const n=document.createElement("div");n.className="ss-tab-panel",n.id="panel-quiz";let h=0,w=0;function S(){const e=k[h];if(h>=k.length){n.innerHTML=`
                <div class="ss-quiz-card" style="text-align: center;">
                    <h2 style="font-size: 1.8rem; margin: 0.5rem 0 1rem; color: #a78bfa;">
                        Træningsbane gennemført!
                    </h2>
                    <p style="font-size: 1.1rem; color: #cbd5e1; margin-bottom: 1.5rem;">
                        Du fik <strong>${w} af ${k.length}</strong> rigtige!
                    </p>
                    <button class="ss-back-btn" id="btn-restart-quiz" style="margin: 0 auto; background: #7c3aed;">
                        Tag træningsbanen igen
                    </button>
                </div>
            `,n.querySelector("#btn-restart-quiz").onclick=()=>{h=0,w=0,S()};return}n.innerHTML=`
            <div class="ss-quiz-card">
                <div class="ss-quiz-progress">
                    <span>Opgave ${h+1} af ${k.length}</span>
                    <span>Score: ${w} rigtige</span>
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
        `;const a=n.querySelector("#quiz-feedback"),g=n.querySelector("#quiz-next-btn");n.querySelectorAll(".ss-quiz-opt-btn").forEach(m=>{m.onclick=()=>{n.querySelectorAll(".ss-quiz-opt-btn").forEach(c=>c.disabled=!0),m.getAttribute("data-val")===e.correct?(w++,m.classList.add("correct"),a.className="ss-quiz-feedback show correct",a.innerHTML=`<strong>Rigtigt!</strong> ${e.expl}`):(m.classList.add("wrong"),n.querySelector(`[data-val="${e.correct}"]`).classList.add("correct"),a.className="ss-quiz-feedback show wrong",a.innerHTML=`<strong>Prøv igen:</strong> Det rigtige er <em>"${e.correct}"</em>. ${e.expl}`),g.style.display="inline-flex"}}),g.onclick=()=>{h++,S()}}S(),u.appendChild(n);const v=document.createElement("div");v.className="ss-tab-panel",v.id="panel-dimensions",v.innerHTML=`
        <div style="background: rgba(15, 23, 42, 0.9); border: 1.5px solid rgba(139, 92, 246, 0.35); border-radius: 20px; padding: 1.8rem; box-shadow: 0 12px 32px rgba(0,0,0,0.4);">
            <div style="text-align: center; margin-bottom: 1.5rem;">
                <h2 style="font-size: 1.6rem; color: #ffffff; margin: 0 0 0.4rem;">
                    Tærskel-reglen: det magiske bogstav -e
                </h2>
                <p style="color: #cbd5e1; max-width: 720px; margin: 0 auto; line-height: 1.5;">
                    Når danskere taler om rum og bevægelse, afgøres hele sætningens betydning af, 
                    om ordet slutter på <strong>-e</strong> (ro) eller ej (bevægelse over en tærskel).
                </p>
            </div>

            <div class="ss-dimensions-grid">
                <div class="ss-dim-card">
                    <div class="ss-dim-head">1. Bopælen</div>
                    <p style="font-size: 0.9rem; color: #cbd5e1; margin-bottom: 0.5rem;">
                        <strong>Hjemme:</strong> Vi spiser aftensmad <em>hjemme</em> (ro på matriklen).<br>
                        <strong>Hjem:</strong> Vi kører <em>hjem</em> nu (på farten mod tærsklen).
                    </p>
                    <div style="font-size: 0.8rem; color: #c4b5fd;">Hjemme = du er der allerede!</div>
                </div>

                <div class="ss-dim-card">
                    <div class="ss-dim-head">2. Huset og værelset</div>
                    <p style="font-size: 0.9rem; color: #cbd5e1; margin-bottom: 0.5rem;">
                        <strong>Inde:</strong> Børnene er <em>inde</em> i varmen (afskærmet af vægge).<br>
                        <strong>Ind:</strong> Kom <em>ind</em> og få en kop kaffe (kryds døren).
                    </p>
                    <div style="font-size: 0.8rem; color: #c4b5fd;">Ind = foden løftes og træder over dørtrinnet.</div>
                </div>

                <div class="ss-dim-card">
                    <div class="ss-dim-head">3. Den fri natur</div>
                    <p style="font-size: 0.9rem; color: #cbd5e1; margin-bottom: 0.5rem;">
                        <strong>Ude:</strong> Vi sidder <em>ude</em> på terrassen (opholde sig i luften).<br>
                        <strong>Ud:</strong> Gå <em>ud</em> med skraldeposen (forlade stuen).
                    </p>
                    <div style="font-size: 0.8rem; color: #c4b5fd;">Ud = åbne døren og træde ud i vejret.</div>
                </div>

                <div class="ss-dim-card">
                    <div class="ss-dim-head">4. Den lodrette akse (op)</div>
                    <p style="font-size: 0.9rem; color: #cbd5e1; margin-bottom: 0.5rem;">
                        <strong>Oppe:</strong> Kontoret er <em>oppe</em> på 2. sal (befinder sig højt).<br>
                        <strong>Op:</strong> Han løber <em>op</em> ad trappen (bevægelse mod toppen).
                    </p>
                    <div style="font-size: 0.8rem; color: #c4b5fd;">Op = trin for trin mod himlen.</div>
                </div>

                <div class="ss-dim-card">
                    <div class="ss-dim-head">5. Den lodrette akse (ned)</div>
                    <p style="font-size: 0.9rem; color: #cbd5e1; margin-bottom: 0.5rem;">
                        <strong>Nede:</strong> Kartoflerne ligger <em>nede</em> i kælderen (i hvile).<br>
                        <strong>Ned:</strong> Gå <em>ned</em> i gården med cyklen (bevægelse mod bunden).
                    </p>
                    <div style="font-size: 0.8rem; color: #c4b5fd;">Ned = retningen ned mod jorden.</div>
                </div>
                    </p>
                    <div style="font-size: 0.8rem; color: #c4b5fd;">Ned = retningen ned mod jorden.</div>
                </div>
            </div>
        </div>
    `,u.appendChild(v),p.appendChild(u);const C=s.querySelector("#split-stage"),V=s.querySelector("#hotspots-left"),B=s.querySelector("#hotspots-right"),D=s.querySelector("#hotspots-strip"),R=s.querySelector("#detail-card"),T=s.querySelector("#pure-toggle-btn");T.onclick=()=>{q=!q;const e=s.querySelector("#pure-status-label");q?(C.classList.add("pure-mode"),T.classList.add("active"),e&&(e.textContent="Til")):(C.classList.remove("pure-mode"),T.classList.remove("active"),e&&(e.textContent="Fra"))};function x(){V.innerHTML="",B.innerHTML="",L.forEach((r,c)=>{const o=c===b,i=document.createElement("button");i.className="ss-hotspot",o&&t==="left"&&i.classList.add("active"),o&&t==="right"&&i.classList.add("partner-active"),i.style.left=`${r.left.x}%`,i.style.top=`${r.left.y}%`,i.innerHTML=r.icon,i.title=`${r.left.word} (${r.title})`,i.onclick=E=>{E.stopPropagation(),b=c,t="left",x()},V.appendChild(i);const d=document.createElement("button");d.className="ss-hotspot",o&&t==="right"&&d.classList.add("active"),o&&t==="left"&&d.classList.add("partner-active"),d.style.left=`${r.right.x}%`,d.style.top=`${r.right.y}%`,d.innerHTML=r.icon,d.title=`${r.right.word} (${r.title})`,d.onclick=E=>{E.stopPropagation(),b=c,t="right",x()},B.appendChild(d)}),D.innerHTML="",L.forEach((r,c)=>{const o=document.createElement("button");o.className=`ss-strip-btn ${c===b?"active":""}`,o.innerHTML=`${r.icon} ${r.left.word} / ${r.right.word}`,o.onclick=()=>{b=c,x()},D.appendChild(o)});const e=L[b],a=t==="left"?e.left:e.right,g=t==="left"?"right":"left";t==="left"?e.right:e.left;const m=t==="left"?`Skift til: ${e.right.word} (forvandling / retning)`:`Skift til: ${e.left.word} (stilstand / ro)`;R.innerHTML=`
            <div class="adj-detail-header">
                <div class="adj-title-group">
                    <span class="adj-main-word">${a.word}</span>
                    <span style="color: #94a3b8; font-size: 0.9rem;">(${e.title})</span>
                </div>
                <button class="adj-modpol-pill" id="card-swap-btn">
                    <span>⇄</span>
                    <span>${m}</span>
                </button>
            </div>

            <div class="adj-congruence-grid">
                <div class="adj-box left ${t==="left"?"active-side":""}">
                    <span class="adj-box-badge">Venstre: Stilstand i rummet (-e)</span>
                    <div class="adj-box-sent-row">
                        <div class="adj-box-sent">
                            "${e.left.sent.replace(e.left.word,`<span class="adj-highlight">${e.left.word}</span>`)}"
                        </div>
                    </div>
                    <div class="adj-box-exp">${e.left.exp}</div>
                </div>

                <div class="adj-box right ${t==="right"?"active-side":""}">
                    <span class="adj-box-badge">Højre: Forvandling og retning (uden -e)</span>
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
        `,R.querySelector("#card-swap-btn").onclick=()=>{t=g,x()}}x(),f.querySelectorAll(".ss-tab-btn").forEach(e=>{e.onclick=()=>{f.querySelectorAll(".ss-tab-btn").forEach(g=>g.classList.remove("active")),e.classList.add("active");const a=e.getAttribute("data-tab");u.querySelectorAll(".ss-tab-panel").forEach(g=>g.classList.remove("active")),a==="tab_vrimmel"&&s.classList.add("active"),a==="tab_quiz"&&n.classList.add("active"),a==="tab_dimensions"&&v.classList.add("active")}}),N.appendChild(p)}export{O as renderSansningRummetTaersklenView};
