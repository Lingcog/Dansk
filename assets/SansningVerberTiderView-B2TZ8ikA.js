import"./translations-bundle-YTSO-kTR.js";import{a as A,g as V}from"./index-CfYM68Hl.js";import{renderVerberTider4View as I}from"./VerberTider4View-BGVI-efc.js";import{renderVerberGrammatikHubView as F}from"./VerberGrammatikHubView-DTyE1Kw8.js";import"./designSystemIcons-BbycS5p3.js";function Q(S,l,o={}){S.innerHTML="",A(V());const d=document.createElement("div");d.className="view-container sansning-station-view";let H="indkoersel_sne",g=!1;const $=[{key:"indkoersel_sne",title:"Indkørslen og bilen",icon:"🚗",left:{x:42,y:84,word:"har ryddet",sent:"Vi har ryddet indkørslen for sne.",exp:"Førnutid peger tæt ind mod nutiden: se de rene mursten lige foran kameraet her og nu."},right:{x:37,y:74,word:"kørte",sent:"Bilen kørte ind i indkørslen i går aftes.",exp:'Datid sætter kikkerten på et afsluttet tidspunkt ("i går aftes"), som er adskilt fra vores nu.'},aha:"<strong>Har ryddet</strong> (førnutid) zoomer ind på resultatet, der gælder lige nu. <strong>Kørte</strong> (datid) flytter blikket ud til et fjernt, afsluttet tidspunkt."},{key:"varme_te",title:"Ilden i pejsen og aftenens te",icon:"🫖",left:{x:52,y:12,word:"har tændt",sent:"Vi har tændt op, så her er varmt nu.",exp:"Røgen stiger stadig op af skorstenen lige nu. Handlingen rækker direkte ind i vores nutid."},right:{x:59,y:47,word:"lavede",sent:"De lavede varm te, da han kom hjem i går.",exp:"Scenen hører hjemme i den lukkede kikkert fra i går aftes – uden tråd til nuet."},aha:"Når virkningen stadig kan ses eller mærkes i rummet nu, bruger dansk førnutid (<strong>har tændt</strong>). Når et tidsrum er lukket, bruger vi datid (<strong>lavede</strong>)."},{key:"sne_vejr",title:"Sneen og vejret",icon:"❄️",left:{x:24,y:60,word:"har sneet",sent:"Det har sneet i nat – se istapperne nu!",exp:"Førnutid forbinder nattens snefald med den hvide have, der ligger foran os lige nu."},right:{x:36,y:24,word:"sneede",sent:"Det sneede voldsomt i stormen i går aftes.",exp:'Tidsudtryk som "i går aftes" eller "sidste vinter" lukker scenen bagud i datid.'},aha:"Tidsord med afstand (<em>i går, sidste år, dengang</em>) kræver datid. Når fokus er på sporet lige her og nu, bruges førnutid."},{key:"kat_ankomst",title:"Katten i karmen og gæsten ved døren",icon:"🐱",left:{x:41,y:51,word:"har lagt sig",sent:"Katten har lagt sig til at sove i vinduet.",exp:"Den ligger der stadig foran os nu: førnutid holder kameraet tæt på nutiden."},right:{x:76,y:50,word:"ankom",sent:"Han ankom sent til huset den aften.",exp:'"Den aften" er en tydelig afstandsmarkør. Kikkerten er rettet mod en afsluttet aften.'},aha:"Førnutid svarer til kameraet i din egen stue lige nu; datid svarer til at bladre i et fotoalbum fra en bestemt aften."},{key:"post_lygter",title:"Posten i dag vs. lygterne i mørket",icon:"📮",left:{x:91,y:69,word:"har været",sent:"Postbuddet har allerede været her i dag.",exp:"I dag er et tidsrum, som vi stadig befinder os inde i: derfor bruger dansk nærhedsformen førnutid."},right:{x:49,y:74,word:"lyste",sent:"Bilens lygter lyste gennem mørket dengang.",exp:'"Dengang" peger langt tilbage fra nuet ind i et helt afsluttet tidsrum i datid.'},aha:"En god tommelfingerregel for tids-deiksis: Er du stadig inde i tidsrummet (<em>i dag, i år</em>) = <strong>har været</strong>. Er tidsrummet lukket ude på afstand (<em>i går, sidste år, dengang</em>) = <strong>var / lyste</strong>."}],m=[{prompt:'Du kigger på din rene cykel i indkørslen lige nu og siger: "Jeg ... lige min cykel!"',options:["har vasket","vaskede"],correct:"har vasket",expl:'Ordet "lige" og resultatet lige foran dig viser nærhed til nutiden: førnutid ("har vasket").'},{prompt:'Du fortæller om sidste sommerferie på Bornholm: "Vi ... hver dag på stranden sidste år."',options:["har badet","badede"],correct:"badede",expl:'"Sidste år" er et helt afsluttet tidsrum langt fra nutiden, så kameraet kigger i datid ("badede").'},{prompt:'Din ven træder ind ad døren i stuen nu: "Er du sulten?" – "Nej tak, jeg ... allerede!"',options:["har spist","spiste"],correct:"har spist",expl:'Førnutid ("har spist") har direkte relevans for situationen lige nu: du er mæt i dette øjeblik.'},{prompt:'Klokken er 15 nu. Du møder en ven, I aftaler biograf i aften: "Jeg ... filmen klokken 19 i går."',options:["har set","så"],correct:"så",expl:'Et præcist lukket tidspunkt i fortiden ("klokken 19 i går") kræver datid ("så") på dansk.'},{prompt:'Dagen i dag er stadig i gang, og du tjekker indbakken: "Hun ... mig tre beskeder i dag."',options:["har sendt","sendte"],correct:"har sendt",expl:'Da "i dag" stadig er vores åbne nutidsrum, bruges førnutid ("har sendt") til at holde oplevelsen tæt på nuet.'},{prompt:'Når du læser et eventyr op, starter tiden i en lukket kikkert langt væk: "Der ... engang en konge."',options:["har boet","boede"],correct:"boede",expl:'"Engang" placerer hele scenen fjernt fra nutiden i fortidens lukkede kikkert (datid: "boede").'}],N=document.createElement("style");N.textContent=`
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
            border-color: #f59e0b;
            background: rgba(30, 41, 59, 0.9);
            transform: translateX(-2px);
        }

        .ss-station-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            background: rgba(245, 158, 11, 0.15);
            border: 1px solid rgba(245, 158, 11, 0.45);
            border-radius: 999px;
            padding: 0.35rem 0.85rem;
            font-size: 0.8rem;
            font-weight: 800;
            color: #fde68a;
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
            background: linear-gradient(135deg, #f59e0b 20%, #ffffff 60%, #38bdf8 100%);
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
            background: linear-gradient(135deg, #d97706, #b45309);
            color: #ffffff;
            box-shadow: 0 0 16px rgba(217, 119, 6, 0.4);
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
            border: 1.5px solid rgba(245, 158, 11, 0.35);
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
            border-color: #f59e0b;
            color: #ffffff;
        }
        .pure-toggle-btn.active {
            background: rgba(217, 119, 6, 0.3);
            border-color: #f59e0b;
            color: #fde68a;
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
            border: 1.5px solid rgba(245, 158, 11, 0.6);
            background: rgba(180, 83, 9, 0.85);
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
        .stage-half.left-half .ss-hotspot {
            background: #0284c7;
        }
        .stage-half.right-half .ss-hotspot {
            background: #d97706;
        }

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
            background: #fbbf24 !important;
            box-shadow: 0 0 20px rgba(251, 191, 36, 0.9);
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
            border-color: #f59e0b;
            color: #ffffff;
        }
        .ss-strip-btn.active {
            background: rgba(217, 119, 6, 0.35);
            border-color: #f59e0b;
            color: #ffffff;
            box-shadow: 0 0 12px rgba(245, 158, 11, 0.3);
        }

        /* Detail Inspector Card */
        .adj-detail-card {
            background: linear-gradient(145deg, rgba(30, 41, 59, 0.95), rgba(15, 23, 42, 0.98));
            border-radius: 20px;
            border: 1.5px solid rgba(245, 158, 11, 0.4);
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
            border: 1.5px solid rgba(245, 158, 11, 0.5);
            color: #fde68a;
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
            background: rgba(245, 158, 11, 0.2);
            border-color: #fbbf24;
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
        .ss-contrast-box.tilstand {
            background: linear-gradient(145deg, rgba(12, 74, 110, 0.25), rgba(15, 23, 42, 0.85));
            border: 1.5px solid rgba(56, 189, 248, 0.45);
        }
        .ss-contrast-box.forvandling {
            background: linear-gradient(145deg, rgba(180, 83, 9, 0.25), rgba(15, 23, 42, 0.85));
            border: 1.5px solid rgba(245, 158, 11, 0.45);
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
        .ss-contrast-box.tilstand .ss-box-badge {
            background: rgba(56, 189, 248, 0.2);
            color: #7dd3fc;
        }
        .ss-contrast-box.forvandling .ss-box-badge {
            background: rgba(245, 158, 11, 0.2);
            color: #fde68a;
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
        .ss-contrast-box.tilstand .ss-box-verb-highlight {
            background: rgba(56, 189, 248, 0.25);
            color: #38bdf8;
            border-bottom: 2px solid #38bdf8;
        }
        .ss-contrast-box.forvandling .ss-box-verb-highlight {
            background: rgba(245, 158, 11, 0.25);
            color: #fbbf24;
            border-bottom: 2px solid #fbbf24;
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
            border: 1px dashed rgba(245, 158, 11, 0.45);
            border-radius: 12px;
            padding: 0.85rem 1.15rem;
            font-size: 0.92rem;
            color: #fde68a;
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
            border: 1.5px solid rgba(245, 158, 11, 0.4);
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
            border-color: #f59e0b;
            background: rgba(245, 158, 11, 0.15);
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
            background: linear-gradient(135deg, #d97706, #b45309);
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
    `,d.appendChild(N);const u=document.createElement("div");u.className="ss-top-bar";const h=document.createElement("button");h.className="ss-back-btn",h.innerHTML=o&&o.from==="overview"?"← Tilbage til sansningsoversigten":o&&o.from==="flade1"?"← Tilbage til hovedflade 1":"← Tilbage til hovedflade 2",h.onclick=()=>{o&&o.from==="overview"?l("grammatik_sansning"):o&&o.from==="flade1"?l("sansning_flade1"):l("sansning_flade2")},u.appendChild(h);const x=document.createElement("span");x.className="ss-station-badge",x.innerHTML="Station 3.5 • Tempus og tidens rum",u.appendChild(x),d.appendChild(u);const y=document.createElement("div");y.className="ss-hero",y.innerHTML=`
        <h1>Tempus og tidens rum: nærhed (førnutid) vs. afstand (datid)</h1>
        <p>
            Her sammenligner du ikke ro mod bevægelse, men <strong>kameraets tidsafstand</strong>:
            <strong>Nutid og førnutid</strong> holder blikket tæt på nuet (resultatet står lige foran dig), mens
            <strong>datid og førdatid</strong> placerer scenen fjernt i fortidens lukkede kikkert (<em>i går, dengang, sidste år</em>).
        </p>
        <div style="max-width: 860px; margin: 1rem auto 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 0.85rem; text-align: left;">
            <div style="background: #5C0812; border: 1.5px solid #38bdf8; border-radius: 14px; padding: 0.9rem 1.1rem;">
                <div style="font-size: 0.78rem; font-weight: 800; color: #38bdf8; text-transform: uppercase; margin-bottom: 0.25rem;">Nærhed: Tæt på nutiden</div>
                <div style="color: #ffffff; font-weight: 700; font-size: 0.96rem;">Nutid og førnutid ("Jeg spiser" / "Jeg har ryddet")</div>
                <div style="color: #FFC9CD; font-size: 0.84rem; margin-top: 0.25rem;">Tidsrummet er stadig åbent, eller resultatet rækker direkte ind i vores nu lige nu.</div>
            </div>
            <div style="background: #5C0812; border: 1.5px solid #fb923c; border-radius: 14px; padding: 0.9rem 1.1rem;">
                <div style="font-size: 0.78rem; font-weight: 800; color: #fb923c; text-transform: uppercase; margin-bottom: 0.25rem;">Afstand: Fjernt fra nutiden</div>
                <div style="color: #ffffff; font-weight: 700; font-size: 0.96rem;">Datid og førdatid ("Jeg spiste" / "Bilen kørte i går")</div>
                <div style="color: #FFC9CD; font-size: 0.84rem; margin-top: 0.25rem;">Tidsklokken er lukket. Du kigger gennem kikkerten ind i en afsluttet fortid på afstand.</div>
            </div>
        </div>
    `,d.appendChild(y);const c=document.createElement("div");c.className="ss-tabs-nav",c.innerHTML=`
        <button class="ss-tab-btn active" data-tab="tab_kontrast">
            1. Førnutid (nærhed) vs. datid (afstand)
        </button>
        <button class="ss-tab-btn" data-tab="tab_quiz">
            2. Træningsbane: førnutid vs. datid
        </button>
        <button class="ss-tab-btn" data-tab="tab_engine">
            3. Det store tidslinje-værksted
        </button>
    `,d.appendChild(c);const f=document.createElement("div"),n=document.createElement("div");n.className="ss-tab-panel active",n.id="panel-kontrast",n.innerHTML=`
        <div class="contrast-canvas-card">
            <div class="contrast-control-bar">
                <div class="contrast-instruction">
                    Klik på et motiv på venstre side (tæt på nuet i førnutid) for at sammenligne med højre side (fjernt i datid).
                </div>
                <button class="pure-toggle-btn" id="pure-toggle-btn">
                    Ren visning: <strong id="pure-status-label">Fra</strong>
                </button>
            </div>

            <div class="contrast-split-stage" id="split-stage">
                <!-- VENSTRE HALVDEL: FØRNUTID (TÆT PÅ NUTIDEN) -->
                <div class="stage-half left-half">
                    <div class="stage-half-header cool">Venstre: Førnutid (tæt på nuet)</div>
                    <img src="assets/sansning_verber_tider_venstre.jpg" alt="Dagslysscenen nu: indkørslen er ryddet og resultatet ses her og nu (førnutid)" class="stage-half-img" />
                    <div id="left-hotspots-container"></div>
                </div>

                <!-- HØJRE HALVDEL: DATID (FJERNT I KIKKERTEN) -->
                <div class="stage-half right-half">
                    <div class="stage-half-header warm">Højre: Datid (fjernt i kikkerten)</div>
                    <img src="assets/sansning_verber_tider_hoejre.jpg" alt="Bilen kørte ind i stormen i går aftes som lukket fortid på afstand (datid)" class="stage-half-img" />
                    <div id="right-hotspots-container"></div>
                </div>
            </div>

            <div class="ss-hotspots-strip" id="hotspots-strip"></div>
        </div>

        <div class="adj-detail-card" id="detail-card"></div>
    `,f.appendChild(n);const a=document.createElement("div");a.className="ss-tab-panel",a.id="panel-quiz";let b=0,k=0;function w(){const e=m[b];if(b>=m.length){a.innerHTML=`
                <div class="ss-quiz-card" style="text-align: center;">
                    <h2 style="font-size: 1.8rem; margin: 0.5rem 0 1rem; color: #fde68a;">
                        Træningsbane gennemført!
                    </h2>
                    <p style="font-size: 1.1rem; color: #cbd5e1; margin-bottom: 1.5rem;">
                        Du fik <strong>${k} af ${m.length}</strong> rigtige!
                    </p>
                    <button class="ss-back-btn" id="btn-restart-quiz" style="margin: 0 auto; background: #d97706;">
                        Tag træningsbanen igen
                    </button>
                </div>
            `,a.querySelector("#btn-restart-quiz").onclick=()=>{b=0,k=0,w()};return}a.innerHTML=`
            <div class="ss-quiz-card">
                <div class="ss-quiz-progress">
                    <span>Opgave ${b+1} af ${m.length}</span>
                    <span>Score: ${k} rigtige</span>
                </div>
                
                <div class="ss-quiz-question-box">
                    "${e.prompt}"
                </div>

                <div class="ss-quiz-options">
                    ${e.options.map(t=>{let v=t;return t==="havde været"&&(v="havde været (stabil tilstand i fortid)"),t==="var blevet"&&(v="var blevet (selve forvandlingen/omslaget)"),`<button class="ss-quiz-opt-btn" data-val="${t}">${v}</button>`}).join("")}
                </div>

                <div class="ss-quiz-feedback" id="quiz-feedback"></div>

                <button class="ss-quiz-next-btn" id="quiz-next-btn">
                    Næste opgave →
                </button>
            </div>
        `;const s=a.querySelector("#quiz-feedback"),r=a.querySelector("#quiz-next-btn");a.querySelectorAll(".ss-quiz-opt-btn").forEach(t=>{t.onclick=()=>{a.querySelectorAll(".ss-quiz-opt-btn").forEach(_=>_.disabled=!0),t.getAttribute("data-val")===e.correct?(k++,t.classList.add("correct"),s.className="ss-quiz-feedback show correct",s.innerHTML=`<strong>Fremragende!</strong> ${e.expl}`):(t.classList.add("wrong"),a.querySelector(`[data-val="${e.correct}"]`).classList.add("correct"),s.className="ss-quiz-feedback show wrong",s.innerHTML=`<strong>Prøv at mærke forskellen:</strong> Det rigtige er <em>"${e.correct}"</em>. ${e.expl}`),r.style.display="inline-flex"}}),r.onclick=()=>{b++,w()}}w(),f.appendChild(a);const i=document.createElement("div");i.className="ss-tab-panel",i.id="panel-engine",i.innerHTML=`
        <div class="ss-embedded-wrapper">
            <div style="text-align: center; margin-bottom: 1.2rem;">
                <span style="font-size: 0.85rem; font-weight: 800; color: #fde68a; text-transform: uppercase;">
                    Det komplette grammatik-værksted (100% bevaret)
                </span>
                <h2 style="font-size: 1.6rem; margin: 0.3rem 0; color: #ffffff;">
                    De 4 tider og interaktive tidslinjer
                </h2>
                <p style="color: #cbd5e1; font-size: 0.95rem; max-width: 720px; margin: 0 auto;">
                    Herunder finder du alle vores detaljerede diagrammer, sporhunde-øvelser og kameravinkler.
                </p>
            </div>
            
            <div class="ss-embedded-subnav">
                <button class="ss-strip-btn active" id="btn-sub-tider4">
                    De 4 tider (nutid, datid, førnutid, førdatid)
                </button>
                <button class="ss-strip-btn" id="btn-sub-hub">
                    Verber grammatik-hub (statisk linje vs. animerede scener)
                </button>
            </div>

            <div id="embedded-module-mount"></div>
        </div>
    `;const z=i.querySelector("#embedded-module-mount");function q(e){z.innerHTML="",e==="tider4"?I(z,l,{isEmbedded:!0}):F(z,l,{})}i.querySelector("#btn-sub-tider4").onclick=e=>{i.querySelectorAll(".ss-embedded-subnav .ss-strip-btn").forEach(s=>s.classList.remove("active")),e.target.classList.add("active"),q("tider4")},i.querySelector("#btn-sub-hub").onclick=e=>{i.querySelectorAll(".ss-embedded-subnav .ss-strip-btn").forEach(s=>s.classList.remove("active")),e.target.classList.add("active"),q("hub")},q("tider4"),f.appendChild(i),d.appendChild(f);const j=n.querySelector("#left-hotspots-container"),L=n.querySelector("#right-hotspots-container"),T=n.querySelector("#hotspots-strip"),C=n.querySelector("#detail-card"),E=n.querySelector("#pure-toggle-btn"),D=n.querySelector("#split-stage");E.onclick=()=>{g=!g,D.classList.toggle("pure-mode",g),E.classList.toggle("active",g),E.querySelector("#pure-status-label").textContent=g?"TIL":"FRA"};function p(e,s="left"){H=e;const r=$.find(t=>t.key===e);r&&(j.querySelectorAll(".ss-hotspot").forEach(t=>{t.classList.remove("active","partner-active"),t.dataset.key===e&&(s==="left"?t.classList.add("active"):t.classList.add("partner-active"))}),L.querySelectorAll(".ss-hotspot").forEach(t=>{t.classList.remove("active","partner-active"),t.dataset.key===e&&(s==="right"?t.classList.add("active"):t.classList.add("partner-active"))}),T.querySelectorAll(".ss-strip-btn").forEach(t=>{t.classList.toggle("active",t.dataset.key===e)}),C.innerHTML=`
            <div class="adj-detail-header">
                <div class="adj-title-group">
                    <span class="adj-main-word">${r.title}</span>
                </div>
                <div class="adj-modpol-pill" id="card-swap-btn" title="Klik for at skifte tidsperspektiv">
                    <span>${s==="left"?"Skift til afstand (datid)":"Skift til nærhed (førnutid)"}</span>
                    <strong>${s==="left"?r.right.word+" ➔":r.left.word+" ➔"}</strong>
                </div>
            </div>

            <div class="adj-congruence-grid">
                <!-- Venstre halvdel: førnutid (nærhed / tæt på nutiden) -->
                <div class="ss-contrast-box tilstand">
                    <span class="ss-box-badge">Venstre: Førnutid (nærhed til nutiden)</span>
                    <div class="ss-box-sent-row">
                        <span class="ss-box-sent">
                            ${r.left.sent.replace(r.left.word,`<span class="ss-box-verb-highlight">${r.left.word}</span>`)}
                        </span>
                    </div>
                    <div class="ss-box-exp">${r.left.exp}</div>
                </div>

                <!-- Højre halvdel: datid (afstand / lukket kikkert) -->
                <div class="ss-contrast-box forvandling">
                    <span class="ss-box-badge">Højre: Datid (fjernt i kikkerten)</span>
                    <div class="ss-box-sent-row">
                        <span class="ss-box-sent">
                            ${r.right.sent.replace(r.right.word,`<span class="ss-box-verb-highlight">${r.right.word}</span>`)}
                        </span>
                    </div>
                    <div class="ss-box-exp">${r.right.exp}</div>
                </div>
            </div>

            <div class="ss-insp-aha">
                <span><strong>Tids-nøglen:</strong> ${r.aha}</span>
            </div>
        `,C.querySelector("#card-swap-btn").onclick=()=>{p(e,s==="left"?"right":"left")})}function M(){j.innerHTML="",L.innerHTML="",T.innerHTML="",$.forEach(e=>{const s=document.createElement("button");s.className="ss-hotspot",s.style.left=`${e.left.x}%`,s.style.top=`${e.left.y}%`,s.dataset.key=e.key,s.innerHTML=e.icon,s.title=`${e.title} (Førnutid / nærhed: ${e.left.word})`,s.onclick=()=>p(e.key,"left"),j.appendChild(s);const r=document.createElement("button");r.className="ss-hotspot",r.style.left=`${e.right.x}%`,r.style.top=`${e.right.y}%`,r.dataset.key=e.key,r.innerHTML=e.icon,r.title=`${e.title} (Datid / afstand: ${e.right.word})`,r.onclick=()=>p(e.key,"right"),L.appendChild(r);const t=document.createElement("button");t.className="ss-strip-btn",t.dataset.key=e.key,t.innerHTML=`${e.icon} ${e.title.split(" ")[0]}`,t.onclick=()=>p(e.key,"left"),T.appendChild(t)}),p(H,"left")}M(),c.querySelectorAll(".ss-tab-btn").forEach(e=>{e.onclick=()=>{c.querySelectorAll(".ss-tab-btn").forEach(r=>r.classList.remove("active")),e.classList.add("active");const s=e.getAttribute("data-tab");f.querySelectorAll(".ss-tab-panel").forEach(r=>r.classList.remove("active")),s==="tab_kontrast"?n.classList.add("active"):s==="tab_quiz"?a.classList.add("active"):s==="tab_engine"&&i.classList.add("active")}}),S.appendChild(d)}export{Q as renderSansningVerberTiderView};
