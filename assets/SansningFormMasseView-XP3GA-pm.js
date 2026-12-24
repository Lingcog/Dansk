import"./translations-bundle-YTSO-kTR.js";import{a as V,g as N}from"./index-CcpUiu8l.js";function D(j,$,f={}){j.innerHTML="",V(N());const o=document.createElement("div");o.className="view-container sansning-station-view";const v=[{key:"vand",title:"Vandet i køkkenet",icon:"💧",left:{x:20,y:42,word:"vand",sent:"Vandet i hanen er frisk og koldt.",exp:'Vand er en flydende, uafgrænset masse. Man kan ikke tælle det direkte eller sige "to vande".'},right:{x:20,y:42,word:"en flaske vand",sent:"Hun åbner en flaske koldt vand.",exp:"Flasken omslutter vandet og skaber en klar, afgrænset genstand. Nu kan vi tælle: én flaske vand, to flasker vand."},aha:"Vand flyder uendeligt. Beholderen (flasken/glasset) giver massen form, så den kan tælles.",lang:{en:"water vs. a bottle of water",ar:"ماء vs. زجاجة ماء",zh:"水 vs. 一瓶水"}},{key:"kaffe",title:"Kaffen på bordet",icon:"☕",left:{x:78,y:52,word:"kaffe",sent:"Han elsker at drikke varm kaffe om morgenen.",exp:'Kaffe er den mørke, duftende væske og bønnerne som masse. Vi bruger ikke "en" foran ("en kaffe" er uformelt for en kop).'},right:{x:78,y:52,word:"en kop kaffe",sent:"Tjeneren serverer en kop kaffe med underkop.",exp:"Koppen danner en skarp ydre form for den varme væske: én kop, to kopper, tre kopper kaffe."},aha:'Uden beholder: "Vil du have kaffe?" / Med beholder: "Vil du have en kop kaffe?"',lang:{en:"coffee vs. a cup of coffee",ar:"قهوة vs. فنجان قهوة",zh:"咖啡 vs. 一杯咖啡"}},{key:"mel_boller",title:"Melet og de nybagte boller",icon:"🥖",left:{x:50,y:48,word:"mel",sent:"Bageren hælder hvedemel ud på bordet.",exp:'Mel er et fint pulver i løs masse. Du kan have "meget mel" eller "lidt mel", men aldrig "tre mele".'},right:{x:50,y:48,word:"tre boller",sent:"I kurven ligger der tre lune boller.",exp:"Bagerens hænder og ovnens varme forvandler melet til tre faste, afgrænsede genstande med skorpe."},aha:"Melet er massen der æltes. Bollen er den færdige form med fast omkreds.",lang:{en:"flour vs. three buns",ar:"طحين vs. ثلاث خبزات / فطائر",zh:"面粉 vs. 三个面包"}},{key:"sukker",title:"Sukkeret og sødmen",icon:"🍬",left:{x:62,y:35,word:"sukker",sent:"Der er meget sukker i marmeladen.",exp:'Sukker er utælleligt som substans. Vi måler det i kilo eller skeer: "lidt sukker", "mere sukker".'},right:{x:62,y:35,word:"to sukkerknalde",sent:"Hun putter to sukkerknalde i sin te.",exp:"Fabrikken har presset sukkeret sammen i to terninger. Nu har massen fået en tællelig enhed."},aha:"Sukker = uformelig masse / Sukkerknald = fast formstøbt terning.",lang:{en:"sugar vs. two sugar cubes",ar:"سكر vs. قطعتين من السكر",zh:"糖 vs. 两块方糖"}},{key:"maelk",title:"Mælken i kanden",icon:"🥛",left:{x:35,y:60,word:"mælk",sent:"Katten drikker kold mælk af skålen.",exp:'Mælk er en uafbrudt hvid væske. Vi spørger: "Hvor meget mælk har vi tilbage?"'},right:{x:35,y:60,word:"en karton mælk",sent:"Han stiller en hel karton mælk på køkkenbordet.",exp:"Kartonens pap og geometri låser mælken inde i en afgrænset pakke: to kartoner mælk."},aha:'Uendelig væske ("mælk") vs. afgrænset container ("en karton mælk").',lang:{en:"milk vs. a carton of milk",ar:"حليب vs. علبة حليب",zh:"牛奶 vs. 一盒牛奶"}},{key:"frugt_aeble",title:"Frugten og det enkelte æble",icon:"🍎",left:{x:88,y:38,word:"frugt",sent:"Vi spiser masser af frisk frugt til frokost.",exp:'"Frugt" kan fungere som en samlet kategori og masse. "Der er masser af frugt i kurven."'},right:{x:88,y:38,word:"to æbler",sent:"Der ligger to røde æbler ved siden af kniven.",exp:"Æbler er skabt af naturen med en individuel skræl og form. De tælles direkte: et æble, to æbler."},aha:"Frugt = samlet masse og kategori / Æble = individuel genstand med egen kontur.",lang:{en:"fruit vs. two apples",ar:"فاكهة vs. تفاحتان",zh:"水果 vs. 两个苹果"}}],b=[{prompt:"Vil du have ... sukker i din kaffe?",options:["lidt","en"],correct:"lidt",expl:'Sukker er en utællelig masse, så vi bruger "lidt", ikke det ubestemte kendeord "en".'},{prompt:"Gæsterne er tørstige. Vi skal åbne ... vand.",options:["en flaske","et"],correct:"en flaske",expl:'For at tælle vand skal vi bruge en container: "en flaske vand" eller "et glas vand".'},{prompt:"Bageren har bagt ... i nat.",options:["ti sprøde boller","ti sprødt mel"],correct:"ti sprøde boller",expl:'Boller har fast form og kan tælles i flertal. Mel kan ikke tælles med tal som "ti".'},{prompt:"Hvor ... mælk skal der i pandekagedejen?",options:["meget","mange"],correct:"meget",expl:'Til utællelige masser (mælk, vand, tid, mel) spørger vi med "hvor meget", ikke "hvor mange".'},{prompt:"Drengen spiste ... på vej hjem fra skole.",options:["to æbler","to frugt"],correct:"to æbler",expl:'Æbler har fast form og tælles i flertal ("to æbler"). "Frugt" tælles ikke med talord direkte.'},{prompt:"Mangler vi ... kaffe på hylden?",options:["mere","flere"],correct:"mere",expl:'Utællelige masser tager "mere" (mere kaffe, mere vand), mens tællelige genstande tager "flere" (flere kopper).'}],H=document.createElement("style");H.textContent=`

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
            border-color: #38bdf8;
            background: rgba(30, 41, 59, 0.9);
            transform: translateX(-2px);
        }

        .ss-station-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            background: rgba(56, 189, 248, 0.15);
            border: 1px solid rgba(56, 189, 248, 0.45);
            border-radius: 999px;
            padding: 0.35rem 0.85rem;
            font-size: 0.8rem;
            font-weight: 800;
            color: #7dd3fc;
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
            background: linear-gradient(135deg, #38bdf8 20%, #ffffff 60%, #fb923c 100%);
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

        /* Tabs */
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
            background: linear-gradient(135deg, #0284c7, #0369a1);
            color: #ffffff;
            box-shadow: 0 0 16px rgba(2, 132, 199, 0.4);
        }

        .ss-tab-panel {
            display: none;
            animation: fadeIn 0.25s ease;
        }
        .ss-tab-panel.active {
            display: block;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(5px); }
            to { opacity: 1; transform: translateY(0); }
        }

        /* Split-Stage */
        .contrast-canvas-card {
            background: linear-gradient(180deg, rgba(15, 23, 42, 0.95), rgba(9, 14, 28, 0.98));
            border: 1.5px solid rgba(56, 189, 248, 0.35);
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
            border-color: #38bdf8;
            color: #ffffff;
        }
        .pure-toggle-btn.active {
            background: rgba(2, 132, 199, 0.3);
            border-color: #38bdf8;
            color: #7dd3fc;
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
        .stage-half-img {
            width: 100%;
            height: auto;
            display: block;
            filter: brightness(0.98);
        }

        /* Hotspots */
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
            background: #ea580c;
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
            background: #fb923c !important;
            box-shadow: 0 0 20px rgba(251, 146, 60, 0.9);
        }

        @keyframes pulsePartner {
            0%, 100% { box-shadow: 0 0 10px rgba(253, 230, 138, 0.5); }
            50% { box-shadow: 0 0 24px rgba(253, 230, 138, 0.95); }
        }

        .pure-mode .ss-hotspot {
            display: none !important;
        }

        /* Hotspot Strip */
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
            border-color: #38bdf8;
            color: #ffffff;
        }
        .ss-strip-btn.active {
            background: rgba(2, 132, 199, 0.35);
            border-color: #38bdf8;
            color: #ffffff;
            box-shadow: 0 0 12px rgba(56, 189, 248, 0.3);
        }

        /* Detail Inspector Card */
        .adj-detail-card {
            background: linear-gradient(145deg, rgba(30, 41, 59, 0.95), rgba(15, 23, 42, 0.98));
            border-radius: 20px;
            border: 1.5px solid rgba(56, 189, 248, 0.4);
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
            border: 1.5px solid rgba(56, 189, 248, 0.5);
            color: #7dd3fc;
            padding: 0.45rem 1rem;
            border-radius: 999px;
            font-size: 0.86rem;
            font-weight: 800;
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .adj-modpol-pill:hover {
            background: rgba(56, 189, 248, 0.2);
            border-color: #38bdf8;
            transform: scale(1.03);
        }

        .adj-congruence-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1rem;
        }
        @media (max-width: 720px) {
            .adj-congruence-grid { grid-template-columns: 1fr; }
        }

        .ss-contrast-box {
            border-radius: 14px;
            padding: 1.1rem 1.2rem;
            display: flex;
            flex-direction: column;
            gap: 0.6rem;
            transition: all 0.2s ease;
        }
        .ss-contrast-box.tilstand {
            background: rgba(12, 74, 110, 0.25);
            border: 1.5px solid rgba(56, 189, 248, 0.35);
        }
        .ss-contrast-box.forvandling {
            background: rgba(154, 52, 18, 0.25);
            border: 1.5px solid rgba(251, 146, 60, 0.35);
        }
        .ss-box-badge {
            font-size: 0.76rem;
            font-weight: 900;
            text-transform: uppercase;
            letter-spacing: 0.05em;
        }
        .ss-contrast-box.tilstand .ss-box-badge { color: #7dd3fc; }
        .ss-contrast-box.forvandling .ss-box-badge { color: #fdba74; }

        .ss-box-sent-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.5rem;
        }
        .ss-box-sent {
            font-size: 1.12rem;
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
            background: rgba(251, 146, 60, 0.25);
            color: #fb923c;
            border-bottom: 2px solid #fb923c;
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
            border: 1px dashed rgba(251, 191, 36, 0.45);
            border-radius: 12px;
            padding: 0.85rem 1.15rem;
            font-size: 0.92rem;
            color: #fde68a;
            display: flex;
            align-items: center;
            gap: 0.65rem;
        }

        .ss-insp-languages {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 0.6rem;
            background: rgba(15, 23, 42, 0.5);
            border-radius: 10px;
            padding: 0.65rem 0.9rem;
            font-size: 0.82rem;
            color: #cbd5e1;
        }

        /* Quiz styles */
        .ss-quiz-card {
            background: linear-gradient(145deg, rgba(30, 41, 59, 0.95), rgba(15, 23, 42, 0.98));
            border-radius: 20px;
            border: 1.5px solid rgba(56, 189, 248, 0.35);
            padding: 1.8rem;
            box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
            max-width: 780px;
            margin: 0 auto;
        }
        .ss-quiz-progress {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.5rem;
            font-size: 0.85rem;
            color: #94a3b8;
            font-weight: 700;
        }
        .ss-quiz-prompt {
            font-size: 1.35rem;
            font-weight: 800;
            color: #ffffff;
            margin-bottom: 1.5rem;
            text-align: center;
            line-height: 1.4;
        }
        .ss-quiz-options {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1rem;
            margin-bottom: 1.5rem;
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
            border-color: #38bdf8;
            background: rgba(56, 189, 248, 0.15);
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
            background: linear-gradient(135deg, #0284c7, #0369a1);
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
        .ss-quiz-next-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 14px rgba(2, 132, 199, 0.4);
        }
    `,o.appendChild(H);const m=document.createElement("div");m.className="ss-top-bar";const u=document.createElement("button");u.className="ss-back-btn",u.innerHTML=f&&f.from==="overview"?"← Tilbage til sansningsoversigten":"← Tilbage til hovedflade 1",u.onclick=()=>{f&&f.from==="overview"?$("grammatik_sansning"):$("sansning_flade1")},m.appendChild(u);const x=document.createElement("span");x.className="ss-station-badge",x.innerHTML="Station 1.1 • Form og masse",m.appendChild(x),o.appendChild(m);const y=document.createElement("div");y.className="ss-hero",y.innerHTML=`
        <h1>Form og masse: utællelig vs. tællelig</h1>
        <p>
            På dansk har substansen to tilstande: 
            <strong>Venstre side</strong> viser den flydende, uafgrænsede masse (<em>"vand", "kaffe", "mel"</em>), 
            mens <strong>højre side</strong> viser den afgrænsede form (<em>"en flaske vand", "en kop kaffe", "tre boller"</em>).
            Klik på et motiv for at se modpolen lyse op.
        </p>
    `,o.appendChild(y);const l=document.createElement("div");l.className="ss-tabs-nav",l.innerHTML=`
        <button class="ss-tab-btn active" data-tab="tab_kontrast">
            1. Diktomisk vrimlebillede
        </button>
        <button class="ss-tab-btn" data-tab="tab_quiz">
            2. Træningsbane: masse eller form?
        </button>
    `,o.appendChild(l);const d=document.createElement("div"),a=document.createElement("div");a.className="ss-tab-panel active",a.id="panel-kontrast",a.innerHTML=`
        <div class="contrast-canvas-card">
            <!-- Control bar -->
            <div class="contrast-control-bar">
                <div class="contrast-instruction">
                    <em>Klik på et motiv på venstre side (masse) for at se dets spejlbillede på højre side (form).</em>
                </div>
                <button class="pure-toggle-btn" id="pure-toggle-btn">
                    Ren visning: <strong id="pure-status-label">FRA</strong>
                </button>
            </div>

            <!-- Split Stage -->
            <div class="contrast-split-stage" id="split-stage">
                <!-- VENSTRE HALVDEL: UTÆLLELIG MASSE -->
                <div class="stage-half left-half">
                    <div class="stage-half-header cool">Venstre: Utællelig masse - uafgrænset substans</div>
                    <img src="assets/sansning_masse_venstre.jpg" alt="Utællelig masse i køkkenet" class="stage-half-img" />
                    <div id="left-hotspots-container"></div>
                </div>

                <!-- HØJRE HALVDEL: TÆLLELIG FORM -->
                <div class="stage-half right-half">
                    <div class="stage-half-header warm">Højre: Tællelig form - afgrænset genstand</div>
                    <img src="assets/sansning_form_hoejre.jpg" alt="Tællelige genstande med form" class="stage-half-img" />
                    <div id="right-hotspots-container"></div>
                </div>
            </div>

            <!-- Hotspots Strip -->
            <div class="ss-hotspots-strip" id="hotspots-strip"></div>
        </div>

        <!-- Detail Inspector Card (Modpol-kort) -->
        <div class="adj-detail-card" id="detail-card"></div>
    `,d.appendChild(a);const n=document.createElement("div");n.className="ss-tab-panel",n.id="panel-quiz";let c=0,k=0;function w(){const e=b[c];if(c>=b.length){n.innerHTML=`
                <div class="ss-quiz-card" style="text-align: center;">
                    <h2 style="font-size: 1.8rem; margin: 0.5rem 0 1rem; color: #38bdf8;">
                        Træningsbane gennemført!
                    </h2>
                    <p style="font-size: 1.1rem; color: #cbd5e1; margin-bottom: 1.5rem;">
                        Du fik <strong>${k}</strong> ud af <strong>${b.length}</strong> rigtige!
                    </p>
                    <button class="ss-quiz-opt-btn" id="restart-quiz-btn" style="display: inline-block; width: auto; padding: 0.8rem 2rem;">
                        Prøv igen
                    </button>
                </div>
            `,n.querySelector("#restart-quiz-btn").onclick=()=>{c=0,k=0,w()};return}n.innerHTML=`
            <div class="ss-quiz-card">
                <div class="ss-quiz-progress">
                    <span>Spørgsmål ${c+1} af ${b.length}</span>
                    <span>Score: ${k}</span>
                </div>
                <div class="ss-quiz-prompt">${e.prompt}</div>
                <div class="ss-quiz-options">
                    ${e.options.map(i=>`
                        <button class="ss-quiz-opt-btn" data-val="${i}">${i}</button>
                    `).join("")}
                </div>
                <div class="ss-quiz-feedback" id="quiz-feedback"></div>
                <button class="ss-quiz-next-btn" id="quiz-next-btn">Næste spørgsmål →</button>
            </div>
        `;const s=n.querySelectorAll(".ss-quiz-opt-btn"),t=n.querySelector("#quiz-feedback"),r=n.querySelector("#quiz-next-btn");s.forEach(i=>{i.onclick=()=>{s.forEach(h=>h.disabled=!0),i.dataset.val===e.correct?(i.classList.add("correct"),t.className="ss-quiz-feedback show correct",t.innerHTML=`<strong>Rigtigt!</strong> ${e.expl}`,k++):(i.classList.add("wrong"),t.className="ss-quiz-feedback show wrong",t.innerHTML=`<strong>Ikke helt:</strong> Det rigtige svar er <em>${e.correct}</em>. ${e.expl}`,s.forEach(h=>{h.dataset.val===e.correct&&h.classList.add("correct")})),r.style.display="block"}}),r.onclick=()=>{c++,w()}}w(),d.appendChild(n),o.appendChild(d);const z=a.querySelector("#left-hotspots-container"),q=a.querySelector("#right-hotspots-container"),L=a.querySelector("#hotspots-strip"),M=a.querySelector("#detail-card"),S=a.querySelector("#pure-toggle-btn"),T=a.querySelector("#split-stage");let E=v[0].key,g=!1;S.onclick=()=>{g=!g,T.classList.toggle("pure-mode",g),S.classList.toggle("active",g),S.querySelector("#pure-status-label").textContent=g?"TIL":"FRA"};function p(e,s="left"){E=e;const t=v.find(r=>r.key===e);t&&(z.querySelectorAll(".ss-hotspot").forEach(r=>{r.classList.remove("active","partner-active"),r.dataset.key===e&&(s==="left"?r.classList.add("active"):r.classList.add("partner-active"))}),q.querySelectorAll(".ss-hotspot").forEach(r=>{r.classList.remove("active","partner-active"),r.dataset.key===e&&(s==="right"?r.classList.add("active"):r.classList.add("partner-active"))}),L.querySelectorAll(".ss-strip-btn").forEach(r=>{r.classList.toggle("active",r.dataset.key===e)}),M.innerHTML=`
            <div class="adj-detail-header">
                <div class="adj-title-group">
                    <span class="adj-main-word">${t.title}</span>
                </div>
                <div class="adj-modpol-pill" id="card-swap-btn" title="Klik for at skifte fokus">
                    <span>${s==="left"?"Skift til tællelig form":"Skift til utællelig masse"}</span>
                    <strong>${s==="left"?t.right.word+" ➔":t.left.word+" ➔"}</strong>
                </div>
            </div>

            <div class="adj-congruence-grid">
                <!-- Venstre Halvdel: Masse -->
                <div class="ss-contrast-box tilstand">
                    <span class="ss-box-badge">Venstre: Utællelig masse</span>
                    <div class="ss-box-sent-row">
                        <span class="ss-box-sent">
                            ${t.left.sent.replace(t.left.word,`<span class="ss-box-verb-highlight">${t.left.word}</span>`)}
                        </span>
                    </div>
                    <div class="ss-box-exp">${t.left.exp}</div>
                </div>

                <!-- Højre Halvdel: Form -->
                <div class="ss-contrast-box forvandling">
                    <span class="ss-box-badge">Højre: Tællelig form</span>
                    <div class="ss-box-sent-row">
                        <span class="ss-box-sent">
                            ${t.right.sent.replace(t.right.word,`<span class="ss-box-verb-highlight">${t.right.word}</span>`)}
                        </span>
                    </div>
                    <div class="ss-box-exp">${t.right.exp}</div>
                </div>
            </div>

            <div class="ss-insp-aha">
                <span><strong>Aha-oplevelsen:</strong> ${t.aha}</span>
            </div>

            <div class="ss-insp-languages">
                <div class="ss-lang-item"><strong>Engelsk:</strong> ${t.lang.en}</div>
                <div class="ss-lang-item"><strong>Arabisk:</strong> ${t.lang.ar}</div>
                <div class="ss-lang-item"><strong>Kinesisk:</strong> ${t.lang.zh}</div>
            </div>
        `,M.querySelector("#card-swap-btn").onclick=()=>{p(e,s==="left"?"right":"left")})}function C(){z.innerHTML="",q.innerHTML="",L.innerHTML="",v.forEach(e=>{const s=document.createElement("button");s.className="ss-hotspot",s.style.left=`${e.left.x}%`,s.style.top=`${e.left.y}%`,s.dataset.key=e.key,s.innerHTML=e.icon,s.title=`${e.title} (Masse: ${e.left.word})`,s.onclick=()=>p(e.key,"left"),z.appendChild(s);const t=document.createElement("button");t.className="ss-hotspot",t.style.left=`${e.right.x}%`,t.style.top=`${e.right.y}%`,t.dataset.key=e.key,t.innerHTML=e.icon,t.title=`${e.title} (Form: ${e.right.word})`,t.onclick=()=>p(e.key,"right"),q.appendChild(t);const r=document.createElement("button");r.className="ss-strip-btn",r.dataset.key=e.key,r.innerHTML=`${e.icon} ${e.title.split(" ")[0]}`,r.onclick=()=>p(e.key,"left"),L.appendChild(r)}),p(E,"left")}C(),l.querySelectorAll(".ss-tab-btn").forEach(e=>{e.onclick=()=>{l.querySelectorAll(".ss-tab-btn").forEach(r=>r.classList.remove("active")),d.querySelectorAll(".ss-tab-panel").forEach(r=>r.classList.remove("active")),e.classList.add("active");const s=e.dataset.tab==="tab_kontrast"?"panel-kontrast":"panel-quiz",t=d.querySelector(`#${s}`);t&&t.classList.add("active")}}),j.appendChild(o)}export{D as renderSansningFormMasseView};
