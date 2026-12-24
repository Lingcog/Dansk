import{b as G}from"./index-BMjHLzf7.js";import"./SansningIntegration-h7w8PLTH.js";import"./translations-bundle-YTSO-kTR.js";function X(P,J,R={}){P.innerHTML="";const p=document.createElement("div");p.className="view-container sansning-station-view";const E=[{id:"noegler",icon:"🔑",shortTitle:"I tasken vs. på bordet",wordTitle:"I tasken / på bordet",category:"Omslutning vs. overflade",leftLabel:"Indrammet: i tasken",rightLabel:"Eksponeret: på bordet",leftPos:{x:28,y:29},rightPos:{x:34,y:41},leftSent:'Nøglerne ligger dybt <span class="ss-box-verb-highlight">i</span> tasken.',rightSent:'Nøglerne ligger synligt <span class="ss-box-verb-highlight">på</span> bordet.',leftExp:"Taskens vægge omslutter nøglerne fra flere sider som en lille hule. Derfor siger dansk <strong>i tasken</strong>.",rightExp:"Nu ligger nøglerne frit fremme oven på den åbne træplade uden vægge omkring sig: <strong>på bordet</strong>.",aha:"<strong>I</strong> ser rummets omsluttende vægge og trygge rum. <strong>På</strong> ser kun den åbne, flade overflade.",langs:{en:"in the bag vs. on the table",de:"in der Tasche vs. auf dem Tisch",ar:"في الحقيبة (داخل) مقابل على الطاولة (سطح)",es:"en el bolso vs. sobre la mesa"}},{id:"hule",icon:"⛺",shortTitle:"I hulen vs. på stolen",wordTitle:"I hulen / på stolen",category:"Hule vs. åben plads",leftLabel:"Omsluttet: i hulen",rightLabel:"Frit fremme: på stolen",leftPos:{x:24,y:74},rightPos:{x:22,y:65},leftSent:'Drengen sidder trygt inde <span class="ss-box-verb-highlight">i</span> hulen.',rightSent:'Drengen sidder åbent oppe <span class="ss-box-verb-highlight">på</span> stolen.',leftExp:"Tæpperne danner tag og sider omkring ham. Rummet omfavner kroppen, præcis som når vi siger <strong>i stuen</strong> eller <strong>i Danmark</strong>.",rightExp:"Uden hulen sidder han frit oven på stolesædet under åbent loft, ligesom vi færdes <strong>på gaden</strong> eller bor <strong>på Fyn</strong>.",aha:"På dansk ligger faste lande med grænser <strong>i</strong> (<em>i Danmark</em>), mens mange danske øer opleves som en flade ude i havet: <strong>på</strong> (<em>på Fyn, på Sjælland, på Bornholm</em>).",langs:{en:"in the fort / in Denmark vs. on the chair / on Funen",de:"in der Höhle / in Dänemark vs. auf dem Stuhl / auf Fünen",ar:"في الخيمة / في الدنمارك مقابل على الكرسي",es:"en la cueva / en Dinamarca vs. en la silla / en Fionia"}},{id:"kat",icon:"🐱",shortTitle:"I kassen vs. på kassen",wordTitle:"I kassen / på kassen",category:"Beholder vs. låg",leftLabel:"Nede i: i kassen",rightLabel:"Ovenpå: på kassen",leftPos:{x:54,y:74},rightPos:{x:54,y:73},leftSent:'Katten sover nede <span class="ss-box-verb-highlight">i</span> papkassen.',rightSent:'Katten ligger oppe <span class="ss-box-verb-highlight">på</span> papkassen.',leftExp:"Når lågene er åbne, er kassen en dyb skål med fire vægge om katten: den hviler <strong>i kassen</strong>.",rightExp:"Så snart låget foldes sammen, forvandles kassen til en flade uden vægge. Nu ligger katten <strong>på kassen</strong>.",aha:"Det er den samme papkasse, men kameraet mærker om du er inde mellem væggene (<strong>i</strong>) eller oven på låget (<strong>på</strong>).",langs:{en:"inside the box vs. on top of the box",de:"in der Kiste vs. auf der Kiste",ar:"داخل الصندوق مقابل فوق الصندوق",es:"dentro de la caja vs. encima de la caja"}},{id:"aebler",icon:"🍎",shortTitle:"I skålen vs. på tallerkenen",wordTitle:"I skålen / på tallerkenen",category:"Dybde vs. flade",leftLabel:"Dyb beholder: i skålen",rightLabel:"Flad overflade: på tallerkenen",leftPos:{x:70,y:47},rightPos:{x:73,y:51},leftSent:'Æblerne ligger samlet <span class="ss-box-verb-highlight">i</span> skålen.',rightSent:'Æblerne ligger spredt <span class="ss-box-verb-highlight">på</span> tallerkenen.',leftExp:"En dyb skål har høje sider, der holder frugten inde i et rum: derfor siger dansk altid <strong>i skålen</strong>.",rightExp:"En flad tallerken eller et fad mangler omsluttende sider. Maden ligger eksponeret <strong>på tallerkenen</strong>.",aha:"Forskellen på en dyb tallerken (suppe <strong>i</strong> skålen) og en flad tallerken (mad <strong>på</strong> tallerkenen) afgøres af dybden.",langs:{en:"in the bowl vs. on the plate",de:"in der Schüssel vs. auf dem Teller",ar:"في الوعاء العميق مقابل على الطبق المسطح",es:"en el cuenco vs. en el plato"}},{id:"kopper",icon:"☕",shortTitle:"I skabet vs. på hylden",wordTitle:"I skabet / på hylden",category:"Lukket rum vs. åben hylde",leftLabel:"Bag døre: i skabet",rightLabel:"Åben række: på hylden",leftPos:{x:84,y:24},rightPos:{x:83,y:15},leftSent:'Kopperne står gemt <span class="ss-box-verb-highlight">i</span> skabet.',rightSent:'Kopperne står fremme <span class="ss-box-verb-highlight">på</span> hylden.',leftExp:"Skabet er en trækasse med sider, top, bund og låge. Kopperne er beskyttet inde <strong>i skabet</strong>.",rightExp:"En hylde har kun én vandret flade og intet rum omkring sig. Kopperne står frit fremme <strong>på hylden</strong>.",aha:"Tjek om du kan lukke en dør om tingen: kan du det, er den <strong>i</strong>; står den kun støttet nedefra, er den <strong>på</strong>.",langs:{en:"in the cupboard vs. on the shelf",de:"im Schrank vs. auf dem Regal",ar:"في الخزانة مقابل على الرف",es:"en el armario vs. en la estantería"}}],$=[{prompt:"Min søster bor i København, og min bror bor i Odense ... Fyn.",options:["i","på"],correct:"på",expl:'Danske øer (Fyn, Sjælland, Bornholm, Samsø) opleves som eksponerede flader i vandet og får "på". Lande og byer får "i" (i Danmark, i Odense).'},{prompt:"Du kan ikke finde din mobil, men opdager den ligger synligt fremme ... køkkenbordet.",options:["i","på"],correct:"på",expl:'Et bord er en flad overflade uden omsluttende vægge, så mobilen ligger "på bordet".'},{prompt:"Vi serverer varm tomatsuppe ... en dyb skål.",options:["i","på"],correct:"i",expl:'En dyb skål omslutter suppen med sine høje sider - derfor bruges "i skålen".'},{prompt:"Alle mine vinterhandsker ligger samlet nede ... tasken.",options:["i","på"],correct:"i",expl:'Taskens stof og sider omslutter handskerne som et beskyttet rum: "i tasken".'},{prompt:"Om søndagen er der næsten ingen biler ude ... gaden.",options:["i","på"],correct:"på",expl:'Gaden, torvet og fortovet opleves som åbne færdselsflader: "på gaden" og "på torvet".'},{prompt:"Jeg mangler mælk til kaffen, så jeg går lige ... supermarkedet.",options:["i","på"],correct:"i",expl:'Dagligdagslokaler og butikker opleves som omsluttende rum, vi træder ind i: "går i supermarkedet", "går i biografen", "går i banken".'},{prompt:"Skal vi ikke gå ... biografen på fredag og se den nye danske film?",options:["i","på"],correct:"i",expl:'Biografen, teatret og svømmehallen opleves som mørke/lukkede oplevelsesrum omkring os: "går i biografen".'},{prompt:"Min søn er otte år og går ... skole hvert år fra august til juni.",options:["i","på"],correct:"i",expl:'Når vi taler generelt om selve skolegangen, bruges "i": "han går i skole". (Men nævner du skolens eget navn, skifter det til "på"!)'},{prompt:"Min nevø går ... Vesterbroskole lige her i nærheden.",options:["i","på"],correct:"på",expl:'Så snart en skole har et præcist egennavn eller er en videregående uddannelse, skifter dansk til "på": "han går på Vesterbroskole", "på gymnasiet", "på universitetet".'},{prompt:"Efter gymnasiet vil hun gerne læse jura og gå ... universitetet.",options:["i","på"],correct:"på",expl:'Offentlige uddannelses- og samfundsinstitutioner bruger "på": "går på universitetet", "går på biblioteket", "tager på hospitalet".'},{prompt:"Han slog foden slemt i fodboldkampen og måtte tage ... hospitalet.",options:["i","på"],correct:"på",expl:'Offentlige institutioner og servicebygninger opleves som steder i samfundet man opsøger udefra: "tager på hospitalet", "går på biblioteket", "på rådhuset".'},{prompt:"I aften skal vi fejre vores årsdag, så vi går ... restaurant.",options:["i","på"],correct:"på",expl:'Alle steder hvor man spiser og får serveret mad eller drikke tager "på": "går på restaurant", "på café", "på pizzeria", "på kro".'}],M=document.createElement("style");M.textContent=`
        /* Skjul vrimlebillede på 3.1 I vs. på */
        .contrast-split-stage, .split-stage, .stage-split-wrapper, .vrimmel-split-stage { display: none !important; }
        .sansning-station-view {
            max-width: 1200px;
            margin: 0 auto;
            padding: 1rem 1.25rem 5rem;
            color: #ffffff;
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
            background: #5C0812;
            border: 1.5px solid #851825;
            color: #ffffff;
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
            border-color: #FFC9CD;
            background: #73101C;
            transform: translateX(-2px);
        }
        .ss-station-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            background: rgba(92, 8, 18, 0.9);
            border: 1px solid #851825;
            border-radius: 999px;
            padding: 0.35rem 0.95rem;
            font-size: 0.82rem;
            font-weight: 800;
            color: #FFC9CD;
            letter-spacing: 0.04em;
        }
        .ss-hero {
            text-align: center;
            margin-bottom: 1.5rem;
        }
        .ss-hero h1 {
            font-size: 2.15rem;
            font-weight: 900;
            margin: 0 0 0.45rem;
            letter-spacing: -0.02em;
            color: #ffffff;
        }
        .ss-hero p {
            color: #FFC9CD;
            font-size: 1.02rem;
            max-width: 820px;
            margin: 0 auto;
            line-height: 1.55;
        }
        .ss-tabs-nav {
            display: flex;
            justify-content: center;
            flex-wrap: wrap;
            gap: 0.6rem;
            margin-bottom: 1.8rem;
            background: #5C0812;
            border: 1.5px solid #851825;
            padding: 0.45rem;
            border-radius: 16px;
        }
        .ss-tab-btn {
            background: transparent;
            border: none;
            color: #FFC9CD;
            padding: 0.6rem 1.2rem;
            border-radius: 12px;
            font-size: 0.88rem;
            font-weight: 800;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .ss-tab-btn:hover { color: #ffffff; background: rgba(255, 255, 255, 0.08); }
        .ss-tab-btn.active { background: #FF4D5E; color: #ffffff; }
        .ss-tab-panel { display: none; }
        .ss-tab-panel.active { display: block; animation: ssFade 0.25s ease; }
        @keyframes ssFade {
            from { opacity: 0; transform: translateY(5px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .contrast-canvas-card {
            background: #5C0812;
            border: 1.5px solid #851825;
            border-radius: 20px;
            overflow: hidden;
            box-shadow: 0 16px 40px rgba(0, 0, 0, 0.45);
            margin-bottom: 1.5rem;
        }
        .contrast-control-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 0.75rem 1.25rem;
            background: #4A040B;
            border-bottom: 1px solid #851825;
            flex-wrap: wrap;
            gap: 0.75rem;
        }
        .contrast-instruction { color: #FFC9CD; font-size: 0.88rem; }
        .pure-toggle-btn {
            background: #5C0812;
            border: 1px solid #851825;
            color: #FFC9CD;
            padding: 0.4rem 0.85rem;
            border-radius: 10px;
            font-size: 0.82rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.18s ease;
        }
        .pure-toggle-btn:hover { border-color: #FFC9CD; color: #ffffff; }
        .pure-toggle-btn.active { background: #FF4D5E; border-color: #FF4D5E; color: #ffffff; }
        .contrast-split-stage {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 2px;
            background: #090d16;
        }
        @media (max-width: 820px) {
            .contrast-split-stage { grid-template-columns: 1fr; }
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
            backdrop-filter: blur(8px);
            padding: 0.4rem 0.9rem;
            border-radius: 20px;
            font-size: 0.8rem;
            font-weight: 800;
            letter-spacing: 0.03em;
            pointer-events: none;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.45);
            line-height: 1.4;
        }
        .stage-half-header.cool {
            color: #7dd3fc;
            border: 1.5px solid rgba(56, 189, 248, 0.65);
            background: rgba(12, 74, 110, 0.88);
        }
        .stage-half-header.warm {
            color: #fed7aa;
            border: 1.5px solid rgba(251, 146, 60, 0.65);
            background: rgba(154, 52, 18, 0.88);
        }
        .stage-half img { width: 100%; height: auto; display: block; }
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
            box-shadow: 0 4px 14px rgba(0, 0, 0, 0.55);
            transition: all 0.22s cubic-bezier(0.34, 1.56, 0.64, 1);
            z-index: 5;
        }
        .stage-half.left-half .ss-hotspot { background: #0284c7; }
        .stage-half.right-half .ss-hotspot { background: #ea580c; }
        .ss-hotspot:hover { transform: translate(-50%, -50%) scale(1.22); z-index: 8; }
        .ss-hotspot.active {
            background: #10b981 !important;
            border-color: #ffffff !important;
            transform: translate(-50%, -50%) scale(1.28);
            box-shadow: 0 0 22px rgba(16, 185, 129, 0.9);
            z-index: 10;
        }
        .ss-hotspot.partner-active {
            border-color: #fde68a !important;
            transform: translate(-50%, -50%) scale(1.2);
            z-index: 9;
        }
        .pure-mode .ss-hotspot { display: none !important; }
        .ss-hotspots-strip {
            display: flex;
            gap: 0.5rem;
            overflow-x: auto;
            padding: 0.75rem 1.25rem;
            background: #4A040B;
            border-top: 1px solid #851825;
        }
        .ss-strip-btn {
            flex-shrink: 0;
            background: #5C0812;
            border: 1px solid #851825;
            border-radius: 10px;
            padding: 0.45rem 0.85rem;
            color: #FFC9CD;
            font-size: 0.82rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.18s ease;
        }
        .ss-strip-btn:hover { border-color: #FFC9CD; color: #ffffff; }
        .ss-strip-btn.active { background: #FF4D5E; border-color: #FF4D5E; color: #ffffff; }
        .ss-detail-card {
            background: #5C0812;
            border-radius: 20px;
            border: 1.5px solid #851825;
            padding: 1.4rem 1.6rem;
            box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
            display: flex;
            flex-direction: column;
            gap: 1.1rem;
        }
        .ss-detail-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 0.8rem;
            border-bottom: 1px solid #851825;
            padding-bottom: 0.8rem;
        }
        .ss-main-word { font-size: 1.45rem; font-weight: 900; color: #ffffff; }
        .ss-cat-pill {
            background: #4A040B;
            border: 1px solid #851825;
            color: #FFC9CD;
            padding: 0.35rem 0.85rem;
            border-radius: 999px;
            font-size: 0.82rem;
            font-weight: 800;
        }
        .ss-congruence-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1rem;
        }
        @media (max-width: 720px) {
            .ss-congruence-grid { grid-template-columns: 1fr; }
        }
        .ss-contrast-box {
            border-radius: 14px;
            padding: 1.1rem 1.2rem;
            display: flex;
            flex-direction: column;
            gap: 0.55rem;
            background: #4A040B;
        }
        .ss-contrast-box.naerhed { border: 1.5px solid rgba(56, 189, 248, 0.55); }
        .ss-contrast-box.afstand { border: 1.5px solid rgba(251, 146, 60, 0.55); }
        .ss-box-badge { font-size: 0.78rem; font-weight: 900; letter-spacing: 0.04em; }
        .ss-contrast-box.naerhed .ss-box-badge { color: #7dd3fc; }
        .ss-contrast-box.afstand .ss-box-badge { color: #fdba74; }
        .ss-box-sent { font-size: 1.1rem; font-weight: 800; color: #ffffff; line-height: 1.4; }
        .ss-box-verb-highlight { padding: 0.08rem 0.4rem; border-radius: 6px; }
        .ss-contrast-box.naerhed .ss-box-verb-highlight {
            background: rgba(56, 189, 248, 0.25);
            color: #38bdf8;
            border-bottom: 2px solid #38bdf8;
        }
        .ss-contrast-box.afstand .ss-box-verb-highlight {
            background: rgba(251, 146, 60, 0.25);
            color: #fb923c;
            border-bottom: 2px solid #fb923c;
        }
        .ss-box-exp { font-size: 0.9rem; color: #FFC9CD; line-height: 1.5; }
        .ss-insp-aha {
            background: #4A040B;
            border: 1px dashed #851825;
            border-radius: 12px;
            padding: 0.85rem 1.15rem;
            font-size: 0.92rem;
            color: #fde68a;
            line-height: 1.5;
        }
        .ss-insp-languages {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
            gap: 0.6rem;
            background: #4A040B;
            border-radius: 10px;
            padding: 0.75rem 0.95rem;
            font-size: 0.84rem;
            color: #FFC9CD;
            border: 1px solid #851825;
        }
        .ss-quiz-card {
            background: #151a21;
            border-radius: 16px;
            border: 1px solid rgba(203, 213, 225, 0.14);
            padding: 1.5rem 1.6rem;
            box-shadow: none;
            max-width: 780px;
            margin: 0 auto;
        }
        .ss-quiz-progress {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.1rem;
            font-size: 0.84rem;
            color: #94a3b8;
            font-weight: 700;
        }
        .ss-quiz-question-box {
            font-size: 1.15rem;
            font-weight: 800;
            color: #f8fafc;
            margin-bottom: 1.25rem;
            text-align: center;
            line-height: 1.45;
            background: #0f141b;
            padding: 1.15rem 1.25rem;
            border-radius: 13px;
            border: 1px solid rgba(203, 213, 225, 0.14);
        }
        .ss-quiz-options {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 0.85rem;
            margin-bottom: 1.2rem;
        }
        @media (max-width: 540px) {
            .ss-quiz-options { grid-template-columns: 1fr; }
        }
        .ss-quiz-opt-btn {
            background: #1a212b;
            border: 1.5px solid rgba(203, 213, 225, 0.22);
            border-radius: 12px;
            padding: 0.9rem 1.1rem;
            font-size: 1.02rem;
            font-weight: 800;
            color: #f8fafc;
            cursor: pointer;
            transition: border-color 0.15s ease, background 0.15s ease;
        }
        .ss-quiz-opt-btn:hover:not(:disabled) { border-color: rgba(203, 213, 225, 0.48); background: #232c38; }
        .ss-quiz-opt-btn.correct {
            background: rgba(22, 163, 74, 0.22);
            border-color: #4ade80;
            color: #bbf7d0;
        }
        .ss-quiz-opt-btn.wrong {
            background: rgba(220, 38, 38, 0.2);
            border-color: #f87171;
            color: #fecaca;
        }
        .ss-quiz-feedback {
            padding: 0.9rem 1.1rem;
            border-radius: 12px;
            font-size: 0.92rem;
            margin-bottom: 1.1rem;
            display: none;
            line-height: 1.5;
        }
        .ss-quiz-feedback.show { display: block; }
        .ss-quiz-feedback.correct {
            background: rgba(22, 163, 74, 0.14);
            border: 1px solid rgba(74, 222, 128, 0.38);
            color: #bbf7d0;
        }
        .ss-quiz-feedback.wrong {
            background: rgba(251, 191, 36, 0.12);
            border: 1px solid rgba(251, 191, 36, 0.38);
            color: #fde68a;
        }
        .ss-quiz-next-btn {
            display: none;
            background: #2b6e78;
            border: 1px solid #3d8b96;
            color: #ffffff;
            padding: 0.68rem 1.4rem;
            border-radius: 999px;
            font-weight: 800;
            cursor: pointer;
            margin: 0 auto;
        }
        .ss-quiz-next-btn:hover { background: #35838f; }
        /* Bygninger & institutioner panel */
        .ss-bld-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 1.15rem;
            margin-bottom: 1.4rem;
        }
        @media (max-width: 780px) {
            .ss-bld-grid { grid-template-columns: 1fr; }
        }
        .ss-bld-card {
            background: #5C0812;
            border: 1.5px solid #851825;
            border-radius: 18px;
            padding: 1.25rem 1.35rem;
            box-shadow: 0 10px 28px rgba(0, 0, 0, 0.35);
            display: flex;
            flex-direction: column;
            gap: 0.85rem;
        }
        .ss-bld-card.naerhed { border-color: rgba(56, 189, 248, 0.5); }
        .ss-bld-card.afstand { border-color: rgba(251, 146, 60, 0.5); }
        .ss-bld-title {
            font-size: 1.15rem;
            font-weight: 900;
            color: #ffffff;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            flex-wrap: wrap;
        }
        .ss-bld-pill {
            font-size: 0.74rem;
            font-weight: 900;
            padding: 0.2rem 0.65rem;
            border-radius: 999px;
            text-transform: uppercase;
            letter-spacing: 0.04em;
        }
        .ss-bld-card.naerhed .ss-bld-pill {
            background: rgba(56, 189, 248, 0.2);
            color: #7dd3fc;
            border: 1px solid rgba(56, 189, 248, 0.45);
        }
        .ss-bld-card.afstand .ss-bld-pill {
            background: rgba(251, 146, 60, 0.2);
            color: #fdba74;
            border: 1px solid rgba(251, 146, 60, 0.45);
        }
        .ss-bld-list {
            display: flex;
            flex-direction: column;
            gap: 0.55rem;
        }
        .ss-bld-item {
            background: #4A040B;
            border: 1px solid #851825;
            border-radius: 12px;
            padding: 0.7rem 0.9rem;
            display: flex;
            flex-direction: column;
            gap: 0.22rem;
        }
        .ss-bld-phrase {
            font-size: 1.02rem;
            font-weight: 800;
            color: #ffffff;
        }
        .ss-bld-note {
            font-size: 0.85rem;
            color: #FFC9CD;
            line-height: 1.45;
        }
        .ss-bld-card.naerhed .ss-bld-prep {
            color: #38bdf8;
            background: rgba(56, 189, 248, 0.22);
            padding: 0.05rem 0.38rem;
            border-radius: 6px;
            border-bottom: 2px solid #38bdf8;
        }
        .ss-bld-card.afstand .ss-bld-prep {
            color: #fb923c;
            background: rgba(251, 146, 60, 0.22);
            padding: 0.05rem 0.38rem;
            border-radius: 6px;
            border-bottom: 2px solid #fb923c;
        }
        .ss-school-contrast {
            background: linear-gradient(135deg, rgba(12, 74, 110, 0.45), rgba(154, 52, 18, 0.4));
            border: 1.5px solid #851825;
            border-radius: 18px;
            padding: 1.25rem 1.4rem;
            margin-bottom: 1.4rem;
        }
        .ss-school-contrast h3 {
            margin: 0 0 0.75rem;
            font-size: 1.15rem;
            font-weight: 900;
            color: #fde68a;
        }
        .ss-school-pair {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 0.9rem;
        }
        @media (max-width: 720px) {
            .ss-school-pair { grid-template-columns: 1fr; }
        }
    `,p.appendChild(M);const C=document.createElement("div");C.className="ss-top-bar";const L=document.createElement("button");L.className="ss-back-btn",L.textContent=R.from==="overview"?"← Tilbage til sansningsoversigten":"← Tilbage til 3. Rum, Tid & relationer",L.onclick=()=>J(R.from==="overview"?"grammatik_sansning":"sansning_flade3"),C.appendChild(L);const D=document.createElement("span");D.className="ss-station-badge",D.textContent="Station 3.1 • Præpositioner: i vs. på",C.appendChild(D),p.appendChild(C);const F=document.createElement("div");F.className="ss-hero",F.innerHTML=`
        <h1>Hulen vs. overfladen: i vs. på</h1>
        <p>
            <strong>I</strong> lukker verden inde i hulens og rummets trygge favn (<em>i tasken, i stuen, i Danmark, i bilen</em>),
            mens <strong>på</strong> peger på flader, funktionsrum, arbejdssteder, gader, øer og åbent dæk (<em>på bordet, på badeværelset, på arbejde, på Fyn, på cyklen</em>).
        </p>
    `,p.appendChild(F);const k=document.createElement("div");k.className="ss-tabs-nav",k.innerHTML=`
        <button class="ss-tab-btn active" data-tab="stage">1. Hulens rum vs. den åbne flade</button>
        <button class="ss-tab-btn" data-tab="domains">2. Hverdagskontraster (4 områder)</button>
        <button class="ss-tab-btn" data-tab="buildings">3. Bygninger, institutioner & spisesteder</button>
        <button class="ss-tab-btn" data-tab="quiz">4. Stedsprøven</button>
    `,p.appendChild(k);const c=document.createElement("div");p.appendChild(c);const u=document.createElement("div");u.className="ss-tab-panel active",u.id="panel-stage";let A=E[0].id,x=!1;const g=document.createElement("div");g.className="contrast-canvas-card",g.innerHTML=`
        <div class="contrast-control-bar">
            <div class="contrast-instruction">
                Klik på en markering i stuen for at mærke forskellen mellem at være omsluttet (i) og ligge på en flade (på).
            </div>
            <button class="pure-toggle-btn" id="btn-pure-mode">Vis rene billeder</button>
        </div>
        <div class="contrast-split-stage" id="split-stage-container">
            <div class="stage-half left-half" id="stage-left">
                <div class="stage-half-header cool">Nærhed: i (omsluttet af rum)</div>
                <img src="${G}assets/sansning_i_venstre.jpg" alt="Hulens tryghed: nøgler i taske, dreng i hule, kat i kasse, æbler i skål, kopper i skab" />
            </div>
            <div class="stage-half right-half" id="stage-right">
                <div class="stage-half-header warm">Afstand: på (eksponeret på flade)</div>
                <img src="${G}assets/sansning_paa_hoejre.jpg" alt="Åben overflade: nøgler på bord, dreng på stol, kat på kasse, æbler på tallerken, kopper på hylde" />
            </div>
        </div>
        <div class="ss-hotspots-strip" id="hotspots-strip"></div>
    `,u.appendChild(g);const q=document.createElement("div");q.className="ss-detail-card",q.id="detail-inspector-card",u.appendChild(q);function H(){const e=g.querySelector("#stage-left"),s=g.querySelector("#stage-right"),o=g.querySelector("#hotspots-strip");e.querySelectorAll(".ss-hotspot").forEach(r=>r.remove()),s.querySelectorAll(".ss-hotspot").forEach(r=>r.remove()),o.innerHTML="",E.forEach(r=>{const t=r.id===A,i=document.createElement("button");i.className=`ss-hotspot ${t?"active":""}`,i.style.left=`${r.leftPos.x}%`,i.style.top=`${r.leftPos.y}%`,i.textContent=r.icon,i.title=r.leftLabel,i.onclick=()=>I(r.id),e.appendChild(i);const n=document.createElement("button");n.className=`ss-hotspot ${t?"partner-active":""}`,n.style.left=`${r.rightPos.x}%`,n.style.top=`${r.rightPos.y}%`,n.textContent=r.icon,n.title=r.rightLabel,n.onclick=()=>I(r.id),s.appendChild(n);const j=document.createElement("button");j.className=`ss-strip-btn ${t?"active":""}`,j.textContent=r.shortTitle,j.onclick=()=>I(r.id),o.appendChild(j)})}function O(){const e=E.find(s=>s.id===A)||E[0];q.innerHTML=`
            <div class="ss-detail-header">
                <span class="ss-main-word">${e.wordTitle}</span>
                <span class="ss-cat-pill">${e.category}</span>
            </div>
            <div class="ss-congruence-grid">
                <div class="ss-contrast-box naerhed">
                    <span class="ss-box-badge">Omsluttet: ${e.leftLabel}</span>
                    <div class="ss-box-sent">${e.leftSent}</div>
                    <div class="ss-box-exp">${e.leftExp}</div>
                </div>
                <div class="ss-contrast-box afstand">
                    <span class="ss-box-badge">Overflade: ${e.rightLabel}</span>
                    <div class="ss-box-sent">${e.rightSent}</div>
                    <div class="ss-box-exp">${e.rightExp}</div>
                </div>
            </div>
            <div class="ss-insp-aha">
                <strong>Aha-indsigt:</strong> ${e.aha}
            </div>
            <div class="ss-insp-languages">
                <div><strong>Engelsk:</strong> ${e.langs.en}</div>
                <div><strong>Tysk:</strong> ${e.langs.de}</div>
                <div><strong>Spansk:</strong> ${e.langs.es}</div>
                <div><strong>Arabisk:</strong> ${e.langs.ar}</div>
            </div>
        `}function I(e){A=e,H(),O()}g.querySelector("#btn-pure-mode").onclick=e=>{x=!x,g.querySelector("#split-stage-container").classList.toggle("pure-mode",x),e.target.classList.toggle("active",x),e.target.textContent=x?"Vis markeringer igen":"Vis rene billeder"},H(),O(),c.appendChild(u);const f=document.createElement("div");f.className="ss-tab-panel",f.id="panel-domains";const V=document.createElement("style");V.textContent=`
        .ip-dom-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 16px;
            padding: 1.2rem 1.3rem;
        }
        .ip-dom-subtabs {
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
            margin-bottom: 1rem;
        }
        .ip-dom-subtab {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.18);
            color: #94a3b8;
            border-radius: 999px;
            padding: 0.44rem 0.9rem;
            font-size: 0.85rem;
            font-weight: 700;
            cursor: pointer;
        }
        .ip-dom-subtab:hover { color: #f1f5f9; border-color: rgba(203, 213, 225, 0.38); }
        .ip-dom-subtab.active {
            background: #e2e8f0;
            border-color: #e2e8f0;
            color: #0f172a;
        }
        .ip-dom-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.6rem;
            margin-bottom: 0.85rem;
        }
        .ip-dom-title {
            margin: 0;
            font-size: 1.22rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .ip-dom-why-btn {
            background: #1a212b;
            border: 1px solid rgba(251, 191, 36, 0.45);
            color: #fde68a;
            border-radius: 999px;
            padding: 0.34rem 0.78rem;
            font-size: 0.8rem;
            font-weight: 700;
            cursor: pointer;
        }
        .ip-dom-why-box {
            margin-bottom: 0.9rem;
            padding: 0.68rem 0.9rem;
            border-left: 3px solid #fbbf24;
            background: #0f141b;
            border-radius: 8px;
            font-size: 0.88rem;
            color: #cbd5e1;
            line-height: 1.5;
        }
        .ip-dom-svg-box {
            background: #0f141b;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 14px;
            padding: 0.85rem;
            margin-bottom: 0.95rem;
        }
        .ip-dom-cols {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
            gap: 0.75rem;
            margin-bottom: 1rem;
        }
        .ip-dom-col {
            background: #0f141b;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 13px;
            padding: 0.85rem 0.95rem;
        }
        .ip-dom-col.i-col { border-top: 3px solid #38bdf8; }
        .ip-dom-col.paa-col { border-top: 3px solid #fbbf24; }
        .ip-dom-col-label {
            font-size: 0.75rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            margin-bottom: 0.55rem;
        }
        .ip-dom-col.i-col .ip-dom-col-label { color: #7dd3fc; }
        .ip-dom-col.paa-col .ip-dom-col-label { color: #fde68a; }
        .ip-dom-chips {
            display: flex;
            flex-wrap: wrap;
            gap: 0.4rem;
        }
        .ip-dom-chip {
            display: inline-flex;
            align-items: center;
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.14);
            color: #e2e8f0;
            border-radius: 8px;
            padding: 0.28rem 0.6rem;
            font-size: 0.84rem;
            font-weight: 600;
            cursor: default;
        }
        .ip-dom-quiz {
            background: #0f141b;
            border: 1px solid rgba(203, 213, 225, 0.16);
            border-radius: 13px;
            padding: 0.88rem 1rem;
        }
        .ip-dom-q-meta {
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 0.76rem;
            font-weight: 800;
            color: #94a3b8;
            margin-bottom: 0.4rem;
        }
        .ip-dom-q-prompt {
            font-size: 0.98rem;
            font-weight: 700;
            color: #f8fafc;
            margin-bottom: 0.6rem;
        }
        .ip-dom-q-opts {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
        }
        .ip-dom-q-btn {
            background: #1a212b;
            border: 1.5px solid rgba(203, 213, 225, 0.22);
            color: #f8fafc;
            border-radius: 10px;
            padding: 0.48rem 0.95rem;
            font-size: 0.9rem;
            font-weight: 800;
            cursor: pointer;
        }
        .ip-dom-q-btn.ok { background: rgba(22, 163, 74, 0.22); border-color: #4ade80; color: #bbf7d0; }
        .ip-dom-q-btn.no { background: rgba(220, 38, 38, 0.2); border-color: #f87171; color: #fecaca; }
        .ip-dom-q-fb {
            margin-top: 0.6rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.5rem;
            font-size: 0.86rem;
        }
    `,p.appendChild(V);const K=[{id:"hjem",tabLabel:"1. Hjemmets rum",title:"Hjemmets rum: Opholdsrum (i) vs. funktionsrum (på)",why:"I en almindelig lejlighed bruger dansk <strong>i</strong> om de store fælles- og opholdsrum (<em>i stuen, i køkkenet, i entreen, i kælderen</em>), men <strong>på</strong> om funktionsrum, enkelte værelser, altan og etager (<em>på badeværelset, på toilettet, på værelset, på kontoret, på loftet, på altanen, på 2. sal</em>).",iLabel:"I - Fællesrum & opholdsrum",iChips:["i stuen","i køkkenet","i entreen","i kælderen"],paaLabel:"PÅ - Funktionsrum, værelser & etager",paaChips:["på badeværelset","på toilettet","på værelset","på kontoret","på loftet","på altanen","på 2. sal"],svg:`
                <svg viewBox="0 0 460 140" width="100%" style="max-width:520px; display:block; margin:0 auto;">
                    <!-- Venstre: I (Opholdsrum) -->
                    <rect x="12" y="12" width="206" height="116" rx="12" fill="#151a21" stroke="#38bdf8" stroke-width="2"/>
                    <text x="115" y="33" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="800">I · FÆLLES- & OPHOLDSRUM</text>
                    <rect x="28" y="44" width="84" height="34" rx="6" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="1.4"/>
                    <text x="70" y="65" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-weight="700">i stuen</text>
                    <rect x="120" y="44" width="84" height="34" rx="6" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="1.4"/>
                    <text x="162" y="65" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-weight="700">i køkkenet</text>
                    <rect x="28" y="84" width="84" height="32" rx="6" fill="rgba(56,189,248,0.09)" stroke="#38bdf8" stroke-width="1.2"/>
                    <text x="70" y="104" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="700">i entreen</text>
                    <rect x="120" y="84" width="84" height="32" rx="6" fill="rgba(56,189,248,0.09)" stroke="#38bdf8" stroke-width="1.2"/>
                    <text x="162" y="104" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="700">i kælderen</text>

                    <!-- Højre: PÅ (Funktionsrum & etager) -->
                    <rect x="242" y="12" width="206" height="116" rx="12" fill="#151a21" stroke="#fbbf24" stroke-width="2"/>
                    <text x="345" y="33" text-anchor="middle" fill="#fde68a" font-size="11.5" font-weight="800">PÅ · FUNKTIONSRUM & ETAGER</text>
                    <rect x="256" y="44" width="88" height="34" rx="6" fill="rgba(251,191,36,0.14)" stroke="#fbbf24" stroke-width="1.4"/>
                    <text x="300" y="65" text-anchor="middle" fill="#fef3c7" font-size="10" font-weight="700">på badeværelset</text>
                    <rect x="350" y="44" width="86" height="34" rx="6" fill="rgba(251,191,36,0.14)" stroke="#fbbf24" stroke-width="1.4"/>
                    <text x="393" y="65" text-anchor="middle" fill="#fef3c7" font-size="10" font-weight="700">på værelset</text>
                    <rect x="256" y="84" width="88" height="32" rx="6" fill="rgba(251,191,36,0.09)" stroke="#fbbf24" stroke-width="1.2"/>
                    <text x="300" y="104" text-anchor="middle" fill="#fde68a" font-size="10" font-weight="700">på loftet / altanen</text>
                    <rect x="350" y="84" width="86" height="32" rx="6" fill="rgba(251,191,36,0.09)" stroke="#fbbf24" stroke-width="1.2"/>
                    <text x="393" y="104" text-anchor="middle" fill="#fde68a" font-size="10" font-weight="700">på 2. sal</text>
                </svg>
            `,tasks:[{prompt:"Mads børster tænder ___ badeværelset.",options:["i","på"],correct:1,ok:"Rigtigt - badeværelse og toilet er funktionsrum → »på badeværelset«.",no:"Badeværelset er et funktionsrum i boligen → brug »på«."},{prompt:"Vi spiser aftensmad ___ køkkenet.",options:["i","på"],correct:0,ok:"Rigtigt - køkkenet og stuen er fælles opholdsrum → »i køkkenet«.",no:"Køkkenet er et fælles opholdsrum → brug »i«."}]},{id:"arbejde",tabLabel:"2. Arbejdspladser",title:"Arbejdspladser: Organisation (i) vs. arbejdssted & funktion (på)",why:"Når du peger på <strong>organisationen</strong> som helhed, bruger dansk <strong>i</strong> (<em>i et firma, i en virksomhed, i en afdeling</em>). Når du peger på selve <strong>arbejdsstedet eller funktionen</strong>, bruges <strong>på</strong> (<em>på arbejde, på kontoret, på fabrikken, på værkstedet, på lageret</em>).",iLabel:"I - Selve organisationen",iChips:["i et firma","i en virksomhed","i en afdeling"],paaLabel:"PÅ - Arbejdssted & funktion",paaChips:["på arbejde","på kontoret","på fabrikken","på værkstedet","på lageret"],svg:`
                <svg viewBox="0 0 460 140" width="100%" style="max-width:520px; display:block; margin:0 auto;">
                    <rect x="12" y="12" width="206" height="116" rx="12" fill="#151a21" stroke="#38bdf8" stroke-width="2"/>
                    <text x="115" y="33" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="800">I · ORGANISATIONEN (RAMME)</text>
                    <rect x="34" y="46" width="162" height="68" rx="10" fill="rgba(56,189,248,0.1)" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="5 3"/>
                    <text x="115" y="72" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="800">i et firma / en virksomhed</text>
                    <text x="115" y="96" text-anchor="middle" fill="#7dd3fc" font-size="10.5" font-weight="700">i en afdeling</text>

                    <rect x="242" y="12" width="206" height="116" rx="12" fill="#151a21" stroke="#fbbf24" stroke-width="2"/>
                    <text x="345" y="33" text-anchor="middle" fill="#fde68a" font-size="11.5" font-weight="800">PÅ · ARBEJDSSTED & FUNKTION</text>
                    <line x1="262" y1="98" x2="428" y2="98" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>
                    <rect x="274" y="54" width="64" height="36" rx="6" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="1.5"/>
                    <text x="306" y="76" text-anchor="middle" fill="#fef3c7" font-size="10" font-weight="800">på arbejde</text>
                    <rect x="348" y="54" width="70" height="36" rx="6" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="1.5"/>
                    <text x="383" y="76" text-anchor="middle" fill="#fef3c7" font-size="10" font-weight="800">på kontoret</text>
                    <text x="345" y="116" text-anchor="middle" fill="#fde68a" font-size="9.8" font-weight="700">på fabrikken · på værkstedet · på lageret</text>
                </svg>
            `,tasks:[{prompt:"Jeg tager bussen ___ arbejde hver morgen.",options:["i","på"],correct:1,ok:"Rigtigt - »på arbejde« er fast hverdagsudtryk for arbejdssted og funktion.",no:"Arbejdssted og funktion tager »på«: »på arbejde«."},{prompt:"Hun arbejder ___ en stor virksomhed i Aarhus.",options:["i","på"],correct:0,ok:"Rigtigt - når du nævner selve organisationen (et firma, en virksomhed), bruges »i«.",no:"Selve organisationen (firma, virksomhed, afdeling) tager »i«."}]},{id:"geografi",tabLabel:"3. By & verden",title:"By & verden: Lande/byer/ø-lande (i) vs. gader/bydele/øer (på)",why:"<strong>Lande, byer og store ø-lande</strong> tager <strong>i</strong> (<em>i Danmark, i København, i Jylland, i England, i Japan, i Australien</em>). <strong>Gader, veje, pladser, brokvarterer og mindre øer</strong> tager <strong>på</strong> (<em>på Strøget, på Rådhuspladsen, på Vesterbro, på Frederiksberg, på Fyn, på Sjælland, på Bornholm, på Amager</em>).",iLabel:"I - Lande, byer & store ø-lande",iChips:["i Danmark","i København","i Aarhus","i Jylland","i England","i Japan","i Australien"],paaLabel:"PÅ - Gader, pladser, brokvarterer & øer",paaChips:["på Strøget","på Nørrebrogade","på Rådhuspladsen","på Vesterbro","på Frederiksberg","på Fyn","på Sjælland","på Bornholm","på Amager"],svg:`
                <svg viewBox="0 0 460 140" width="100%" style="max-width:520px; display:block; margin:0 auto;">
                    <rect x="12" y="12" width="206" height="116" rx="12" fill="#151a21" stroke="#38bdf8" stroke-width="2"/>
                    <text x="115" y="33" text-anchor="middle" fill="#7dd3fc" font-size="11.2" font-weight="800">I · LANDE, BYER & Ø-LANDE</text>
                    <circle cx="115" cy="76" r="34" fill="rgba(56,189,248,0.13)" stroke="#38bdf8" stroke-width="2"/>
                    <text x="115" y="72" text-anchor="middle" fill="#f8fafc" font-size="10.5" font-weight="800">i Danmark · i Aarhus</text>
                    <text x="115" y="88" text-anchor="middle" fill="#7dd3fc" font-size="9.8" font-weight="700">i England · i Japan</text>

                    <rect x="242" y="12" width="206" height="116" rx="12" fill="#151a21" stroke="#fbbf24" stroke-width="2"/>
                    <text x="345" y="33" text-anchor="middle" fill="#fde68a" font-size="11.2" font-weight="800">PÅ · GADER, BYDELE & ØER</text>
                    <line x1="262" y1="68" x2="428" y2="68" stroke="#fbbf24" stroke-width="2.5" stroke-dasharray="6 4"/>
                    <text x="345" y="60" text-anchor="middle" fill="#fef3c7" font-size="10" font-weight="800">på Strøget · på Vesterbro</text>
                    <ellipse cx="345" cy="99" rx="70" ry="16" fill="rgba(251,191,36,0.14)" stroke="#fbbf24" stroke-width="1.6"/>
                    <text x="345" y="103" text-anchor="middle" fill="#fde68a" font-size="10" font-weight="800">på Fyn · på Sjælland</text>
                </svg>
            `,tasks:[{prompt:"Min ven bor ___ Vesterbro, tæt på hovedbanegården.",options:["i","på"],correct:1,ok:"Rigtigt - brokvarterer og Frederiksberg tager »på« (på Vesterbro).",no:"Gader, pladser og brokvarterer tager »på« → »på Vesterbro«."},{prompt:"De har boet tre år ___ Japan.",options:["i","på"],correct:0,ok:"Rigtigt - store øer, der opfattes som hele lande (England, Japan, Australien), tager »i«.",no:"Store ø-lande som Japan, England og Australien tager »i«."}]},{id:"transport",tabLabel:"4. Transportmidler",title:"Transportmidler: Lukket kabine (i) vs. oven på / åbent dæk (på)",why:"Her passer grundmetaforen næsten 100 %: Sidder du inde i en <strong>lukket kabine</strong>, bruger dansk <strong>i</strong> (<em>i bilen, i bussen, i toget, i flyet</em>). Sidder du <strong>oven på</strong> eller går rundt på et <strong>åbent dæk</strong>, bruges <strong>på</strong> (<em>på cyklen, på motorcyklen, på skibet, på færgen</em>).",iLabel:"I - Lukket kabine",iChips:["i bilen","i bussen","i toget","i flyet"],paaLabel:"PÅ - Oven på / åbent dæk",paaChips:["på cyklen","på motorcyklen","på skibet","på færgen"],svg:`
                <svg viewBox="0 0 460 140" width="100%" style="max-width:520px; display:block; margin:0 auto;">
                    <rect x="12" y="12" width="206" height="116" rx="12" fill="#151a21" stroke="#38bdf8" stroke-width="2"/>
                    <text x="115" y="33" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="800">I · LUKKET KABINE</text>
                    <rect x="46" y="48" width="138" height="44" rx="10" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="2"/>
                    <circle cx="80" cy="96" r="8" fill="#1e293b" stroke="#7dd3fc" stroke-width="2"/>
                    <circle cx="150" cy="96" r="8" fill="#1e293b" stroke="#7dd3fc" stroke-width="2"/>
                    <text x="115" y="74" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="800">i bilen · i bussen · i toget</text>

                    <rect x="242" y="12" width="206" height="116" rx="12" fill="#151a21" stroke="#fbbf24" stroke-width="2"/>
                    <text x="345" y="33" text-anchor="middle" fill="#fde68a" font-size="11.5" font-weight="800">PÅ · OVEN PÅ / ÅBENT DÆK</text>
                    <line x1="274" y1="84" x2="416" y2="84" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>
                    <circle cx="304" cy="94" r="9" fill="none" stroke="#fbbf24" stroke-width="2"/>
                    <circle cx="386" cy="94" r="9" fill="none" stroke="#fbbf24" stroke-width="2"/>
                    <circle cx="345" cy="64" r="9" fill="rgba(251,191,36,0.22)" stroke="#fbbf24" stroke-width="2"/>
                    <text x="345" y="117" text-anchor="middle" fill="#fef3c7" font-size="10.2" font-weight="800">på cyklen · på færgen · på skibet</text>
                </svg>
            `,tasks:[{prompt:"Vi drak kaffe oppe ___ færgen mod Bornholm.",options:["i","på"],correct:1,ok:"Rigtigt - skibe og færger opleves som et dæk → »på færgen«.",no:"Færgen og skibet tager »på« (åbent dæk)."},{prompt:"Han glemte sin taske ___ toget.",options:["i","på"],correct:0,ok:"Rigtigt - toget er en lukket kabine → »i toget«.",no:"Toget, bussen, bilen og flyet er lukkede kabiner → »i«."}]}];let _=0,v=!1,m=0,l=null;function y(){const e=K[_],s=e.tasks[m];f.innerHTML=`
            <div class="ip-dom-card">
                <div class="ip-dom-subtabs" role="tablist">
                    ${K.map((t,i)=>`
                        <button type="button" class="ip-dom-subtab ${i===_?"active":""}" data-dom-idx="${i}">
                            ${t.tabLabel}
                        </button>
                    `).join("")}
                </div>

                <div class="ip-dom-head">
                    <h2 class="ip-dom-title">${e.title}</h2>
                    <button type="button" class="ip-dom-why-btn" id="ip-dom-why-btn">
                        ${v?"Skjul regel":"? Hvorfor?"}
                    </button>
                </div>

                ${v?`<div class="ip-dom-why-box">${e.why}</div>`:""}

                <div class="ip-dom-svg-box">${e.svg}</div>

                ${e.id==="geografi"?`
                    <div class="ip-dom-cols">
                        <div class="ip-dom-col i-col">
                            <div class="ip-dom-col-label">${e.iLabel}</div>
                            <div class="ip-dom-chips">
                                ${e.iChips.map(t=>`<span class="ip-dom-chip">${t}</span>`).join("")}
                            </div>
                        </div>
                        <div class="ip-dom-col paa-col">
                            <div class="ip-dom-col-label">${e.paaLabel}</div>
                            <div class="ip-dom-chips">
                                ${e.paaChips.map(t=>`<span class="ip-dom-chip">${t}</span>`).join("")}
                            </div>
                        </div>
                    </div>
                `:""}

                <div class="ip-dom-quiz">
                    <div class="ip-dom-q-meta">
                        <span style="color:#fbbf24; text-transform:uppercase; letter-spacing:0.05em;">Prøv selv</span>
                        <span>${m+1} / ${e.tasks.length}</span>
                    </div>
                    <div class="ip-dom-q-prompt">${s.prompt}</div>
                    <div class="ip-dom-q-opts">
                        ${s.options.map((t,i)=>{let n="ip-dom-q-btn";return l!==null&&(i===s.correct?n+=" ok":i===l&&(n+=" no")),`<button type="button" class="${n}" data-dom-opt="${i}" ${l!==null?"disabled":""}>${t}</button>`}).join("")}
                    </div>
                    ${l!==null?`
                        <div class="ip-dom-q-fb" style="color:${l===s.correct?"#86efac":"#fde68a"};">
                            <span>${l===s.correct?"✓ "+s.ok:s.no}</span>
                            <button type="button" class="ip-dom-subtab active" id="ip-dom-q-next" style="padding:0.3rem 0.75rem; font-size:0.8rem;">
                                ${m<e.tasks.length-1?"Næste →":"Prøv igen ↻"}
                            </button>
                        </div>
                    `:""}
                </div>
            </div>
        `,f.querySelectorAll("[data-dom-idx]").forEach(t=>{t.onclick=()=>{_=parseInt(t.getAttribute("data-dom-idx"),10),v=!1,m=0,l=null,y()}});const o=f.querySelector("#ip-dom-why-btn");o&&(o.onclick=()=>{v=!v,y()}),f.querySelectorAll("[data-dom-opt]").forEach(t=>{t.onclick=()=>{l===null&&(l=parseInt(t.getAttribute("data-dom-opt"),10),y())}});const r=f.querySelector("#ip-dom-q-next");r&&(r.onclick=()=>{m=(m+1)%e.tasks.length,l=null,y()})}y(),c.appendChild(f);const b=document.createElement("div");b.className="ss-tab-panel",b.id="panel-buildings";const U=[{id:"uddannelse",tabLabel:"1. Uddannelse",title:"Uddannelse: Daglig ramme (i) vs. konkret institution (på)",why:"Når du taler om barnets faste, generelle hverdagsramme uden et bestemt navn, bruger dansk <strong>i</strong> (<em>i vuggestue, i børnehave, i skole</em>). Så snart du peger på en <strong>navngiven adresse</strong> eller et <strong>videregående trin</strong>, skifter fokus til institutionen på samfundets kort med <strong>på</strong> (<em>på Vesterbroskole, på efterskole, på gymnasiet, på universitetet</em>).",iLabel:"I - Den generelle hverdagsramme",iNote:"Du befinder dig inde i barnets faste daglige ramme uden at pege på et bestemt navn.",iChips:["i vuggestue","i børnehave","i skole"],paaLabel:"PÅ - Konkret navn eller højere trin",paaNote:"Så snart du peger på en navngiven adresse eller et videregående trin, skifter fokus til institutionen.",paaChips:["på Vesterbroskole","på efterskole","på gymnasiet","på universitetet"],svg:`
                <svg viewBox="0 0 460 140" width="100%" style="max-width:520px; display:block; margin:0 auto;">
                    <rect x="12" y="12" width="206" height="116" rx="12" fill="#151a21" stroke="#38bdf8" stroke-width="2"/>
                    <text x="115" y="33" text-anchor="middle" fill="#7dd3fc" font-size="11.2" font-weight="800">I · DAGLIG RAMME (UDEN NAVN)</text>
                    <rect x="34" y="46" width="162" height="68" rx="10" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="1.6"/>
                    <text x="115" y="72" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="800">i skole</text>
                    <text x="115" y="96" text-anchor="middle" fill="#7dd3fc" font-size="10.2" font-weight="700">i vuggestue · i børnehave</text>

                    <rect x="242" y="12" width="206" height="116" rx="12" fill="#151a21" stroke="#fbbf24" stroke-width="2"/>
                    <text x="345" y="33" text-anchor="middle" fill="#fde68a" font-size="11.2" font-weight="800">PÅ · NAVN / HØJERE TRIN</text>
                    <polygon points="345,45 278,66 412,66" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="1.6"/>
                    <rect x="286" y="66" width="118" height="44" rx="4" fill="#1e293b" stroke="#fbbf24" stroke-width="1.5"/>
                    <text x="345" y="84" text-anchor="middle" fill="#fef3c7" font-size="10.2" font-weight="800">på Vesterbroskole</text>
                    <text x="345" y="100" text-anchor="middle" fill="#fde68a" font-size="9.5" font-weight="700">på gymnasiet · på universitetet</text>
                </svg>
            `,tasks:[{prompt:"Min søn begynder ___ skole til august.",options:["i","på"],correct:0,ok:"Rigtigt - den generelle hverdagsramme uden navn bruger »i skole«.",no:"Uden et konkret skolenavn bruges den generelle ramme: »i skole«."},{prompt:"Min storesøster går ___ Vesterbroskole.",options:["i","på"],correct:1,ok:"Rigtigt - en konkret navngiven skole tager »på«.",no:"Når skolens navn nævnes, skifter dansk til »på«."}]},{id:"arbejde_bld",tabLabel:"2. Arbejde",title:"Arbejde: Organisation (i) vs. arbejdsfunktion (på)",why:"Når du er en del af <strong>selve organisationen</strong> og fællesskabet indefra, bruges <strong>i</strong> (<em>i et firma, i en virksomhed, i en afdeling</em>). Når fokus ligger på <strong>arbejdsstedet og din funktion</strong>, bruges <strong>på</strong> (<em>på arbejde, på kontoret, på fabrikken, på værkstedet, på lageret</em>).",iLabel:"I - Selve organisationen",iNote:"Du er en del af fællesskabet og rammen indefra.",iChips:["i et firma","i en virksomhed","i en afdeling"],paaLabel:"PÅ - Arbejdssted & funktion",paaNote:"Fokus ligger på selve stedet, hvor du udfører din opgave.",paaChips:["på arbejde","på kontoret","på fabrikken","på værkstedet","på lageret"],svg:`
                <svg viewBox="0 0 460 140" width="100%" style="max-width:520px; display:block; margin:0 auto;">
                    <rect x="12" y="12" width="206" height="116" rx="12" fill="#151a21" stroke="#38bdf8" stroke-width="2"/>
                    <text x="115" y="33" text-anchor="middle" fill="#7dd3fc" font-size="11.2" font-weight="800">I · ORGANISATIONEN</text>
                    <rect x="34" y="46" width="162" height="68" rx="10" fill="rgba(56,189,248,0.1)" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="5 3"/>
                    <text x="115" y="74" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="800">i et firma · i en virksomhed</text>
                    <text x="115" y="96" text-anchor="middle" fill="#7dd3fc" font-size="10.2" font-weight="700">i en afdeling</text>

                    <rect x="242" y="12" width="206" height="116" rx="12" fill="#151a21" stroke="#fbbf24" stroke-width="2"/>
                    <text x="345" y="33" text-anchor="middle" fill="#fde68a" font-size="11.2" font-weight="800">PÅ · ARBEJDSFUNKTION</text>
                    <line x1="262" y1="98" x2="428" y2="98" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>
                    <rect x="272" y="54" width="66" height="36" rx="6" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="1.5"/>
                    <text x="305" y="76" text-anchor="middle" fill="#fef3c7" font-size="10" font-weight="800">på arbejde</text>
                    <rect x="346" y="54" width="74" height="36" rx="6" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="1.5"/>
                    <text x="383" y="76" text-anchor="middle" fill="#fef3c7" font-size="10" font-weight="800">på værkstedet</text>
                    <text x="345" y="116" text-anchor="middle" fill="#fde68a" font-size="9.6" font-weight="700">på kontoret · på fabrikken · på lageret</text>
                </svg>
            `,tasks:[{prompt:"Han arbejder ___ lageret hver eftermiddag.",options:["i","på"],correct:1,ok:"Rigtigt - lageret, værkstedet og kontoret er arbejdssteder → »på lageret«.",no:"Arbejdssted og funktion bruger »på« → »på lageret«."},{prompt:"Hun er ansat ___ en ny afdeling.",options:["i","på"],correct:0,ok:"Rigtigt - en afdeling, et firma og en virksomhed er organisationsrammer → »i«.",no:"Selve organisationen (firma, virksomhed, afdeling) bruger »i«."}]},{id:"byens_bygninger",tabLabel:"3. Byens bygninger",title:"Byens bygninger: Oplevelsesrum (i) vs. offentlig service (på)",why:"Indkøbs- og oplevelsesrum har vægge, hylder, vand eller mørke, der omslutter dig - derfor bruges <strong>i</strong> (<em>i supermarkedet, i Netto, i bageriet, i tøjbutikken, i biografen, i teatret, i svømmehallen, i fitnesscenteret</em>). Når du opsøger en <strong>offentlig institution eller samfundsydelse</strong>, bruges <strong>på</strong> (<em>på biblioteket, på hospitalet, på rådhuset, på politistationen, på apoteket, på posthuset</em>).",iLabel:"I - Indkøbs- & oplevelsesrum",iNote:"Rum med vægge, hylder, vand eller mørke, der omslutter dig.",iChips:["i supermarkedet","i Netto","i bageriet","i tøjbutikken","i biografen","i teatret","i svømmehallen","i fitnesscenteret"],paaLabel:"PÅ - Offentlige institutioner & service",paaNote:"Du opsøger en bestemt samfundsfunktion eller ydelse.",paaChips:["på biblioteket","på hospitalet","på rådhuset","på politistationen","på apoteket","på posthuset"],svg:`
                <svg viewBox="0 0 460 140" width="100%" style="max-width:520px; display:block; margin:0 auto;">
                    <rect x="12" y="12" width="206" height="116" rx="12" fill="#151a21" stroke="#38bdf8" stroke-width="2"/>
                    <text x="115" y="33" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="800">I · INDKØB & OPLEVELSESRUM</text>
                    <path d="M40 46 L40 108 L190 108 L190 46" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/>
                    <text x="115" y="72" text-anchor="middle" fill="#f8fafc" font-size="10.5" font-weight="800">i supermarkedet · i biografen</text>
                    <text x="115" y="94" text-anchor="middle" fill="#7dd3fc" font-size="10" font-weight="700">i svømmehallen · i Netto</text>

                    <rect x="242" y="12" width="206" height="116" rx="12" fill="#151a21" stroke="#fbbf24" stroke-width="2"/>
                    <text x="345" y="33" text-anchor="middle" fill="#fde68a" font-size="11" font-weight="800">PÅ · OFFENTLIG SERVICE</text>
                    <polygon points="345,45 274,64 416,64" fill="rgba(251,191,36,0.15)" stroke="#fbbf24" stroke-width="1.6"/>
                    <line x1="286" y1="64" x2="286" y2="104" stroke="#fbbf24" stroke-width="2.2"/>
                    <line x1="345" y1="64" x2="345" y2="104" stroke="#fbbf24" stroke-width="2.2"/>
                    <line x1="404" y1="64" x2="404" y2="104" stroke="#fbbf24" stroke-width="2.2"/>
                    <line x1="270" y1="104" x2="420" y2="104" stroke="#fbbf24" stroke-width="2.5"/>
                    <text x="345" y="120" text-anchor="middle" fill="#fef3c7" font-size="9.8" font-weight="800">på biblioteket · på hospitalet · på apoteket</text>
                </svg>
            `,tasks:[{prompt:"Jeg skal hente medicin ___ apoteket.",options:["i","på"],correct:1,ok:"Rigtigt - apoteket, biblioteket og hospitalet er offentlig service → »på apoteket«.",no:"Offentlige institutioner og service bruger »på« → »på apoteket«."},{prompt:"Vi skal ___ svømmehallen i eftermiddag.",options:["i","på"],correct:0,ok:"Rigtigt - svømmehallen, biografen og supermarkedet er omsluttende rum → »i svømmehallen«.",no:"Indkøbs- og oplevelsesrum (svømmehal, biograf, Netto) bruger »i«."}]},{id:"mad_ophold",tabLabel:"4. Mad & ophold",title:"Mad og ophold: Dit eget rum (i) vs. serveringsfladen (på)",why:"Hjemme sidder du i <strong>dit eget lukkede rum</strong> omkring dig (<em>i køkkenet, i stuen</em>). Når du tager ud til et <strong>spisested eller hotel</strong>, opsøger du en ydelse og sidder ved et dækket bord - en serveringsflade - derfor bruges <strong>på</strong> (<em>på restaurant, på café, på pizzeria, på kro, på bodega, på McDonald's, på hotel</em>).",iLabel:"I - Hjemmets opholdsrum",iNote:"Dit eget lukkede rum omkring dig.",iChips:["i køkkenet","i stuen"],paaLabel:"PÅ - Spisesteder & hoteller",paaNote:"Du tager ud til en ydelse og sidder ved et dækket bord – en serveringsflade.",paaChips:["på restaurant","på café","på pizzeria","på kro","på bodega","på McDonald's","på hotel"],svg:`
                <svg viewBox="0 0 460 140" width="100%" style="max-width:520px; display:block; margin:0 auto;">
                    <rect x="12" y="12" width="206" height="116" rx="12" fill="#151a21" stroke="#38bdf8" stroke-width="2"/>
                    <text x="115" y="33" text-anchor="middle" fill="#7dd3fc" font-size="11.2" font-weight="800">I · DIT EGET OPHOLDSRUM</text>
                    <rect x="44" y="48" width="142" height="64" rx="10" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="2"/>
                    <text x="115" y="76" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="800">i køkkenet · i stuen</text>
                    <text x="115" y="96" text-anchor="middle" fill="#7dd3fc" font-size="9.8" font-weight="700">lukket rum hjemme</text>

                    <rect x="242" y="12" width="206" height="116" rx="12" fill="#151a21" stroke="#fbbf24" stroke-width="2"/>
                    <text x="345" y="33" text-anchor="middle" fill="#fde68a" font-size="11.2" font-weight="800">PÅ · SERVERINGSFLADEN</text>
                    <!-- Dækket bord / serveringsflade -->
                    <line x1="274" y1="84" x2="416" y2="84" stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round"/>
                    <line x1="296" y1="84" x2="296" y2="108" stroke="#94a3b8" stroke-width="2.2"/>
                    <line x1="394" y1="84" x2="394" y2="108" stroke="#94a3b8" stroke-width="2.2"/>
                    <ellipse cx="345" cy="76" rx="22" ry="6" fill="rgba(251,191,36,0.22)" stroke="#fbbf24" stroke-width="1.6"/>
                    <text x="345" y="60" text-anchor="middle" fill="#fef3c7" font-size="10.2" font-weight="800">på restaurant · på café</text>
                    <text x="345" y="120" text-anchor="middle" fill="#fde68a" font-size="9.6" font-weight="700">på pizzeria · på kro · på hotel</text>
                </svg>
            `,tasks:[{prompt:"Skal vi mødes ___ en café i centrum?",options:["i","på"],correct:1,ok:"Rigtigt - alle spisesteder og caféer bruger »på« (serveringsflade).",no:"Spisesteder, caféer og hoteller bruger altid »på«."},{prompt:"I aften spiser vi hjemme ___ stuen.",options:["i","på"],correct:0,ok:"Rigtigt - hjemmets opholdsrum (stuen, køkkenet) bruger »i«.",no:"Dit eget opholdsrum hjemme (stuen, køkkenet) bruger »i«."}]}];let T=0,w=!1,h=0,d=null;function z(){const e=U[T],s=e.tasks[h];b.innerHTML=`
            <div class="ip-dom-card">
                <div class="ip-dom-subtabs" role="tablist">
                    ${U.map((t,i)=>`
                        <button type="button" class="ip-dom-subtab ${i===T?"active":""}" data-bld-idx="${i}">
                            ${t.tabLabel}
                        </button>
                    `).join("")}
                </div>

                <div class="ip-dom-head">
                    <h2 class="ip-dom-title">${e.title}</h2>
                    <button type="button" class="ip-dom-why-btn" id="ip-bld-why-btn">
                        ${w?"Skjul regel":"? Hvorfor?"}
                    </button>
                </div>

                ${w?`<div class="ip-dom-why-box">${e.why}</div>`:""}

                <div class="ip-dom-svg-box">${e.svg}</div>

                <div class="ip-dom-cols">
                    <div class="ip-dom-col i-col">
                        <div class="ip-dom-col-label">${e.iLabel}</div>
                        <div class="ip-dom-chips">
                            ${e.iChips.map(t=>`<span class="ip-dom-chip">${t}</span>`).join("")}
                        </div>
                        <div style="margin-top:0.5rem; font-size:0.8rem; color:#94a3b8; line-height:1.4;">${e.iNote}</div>
                    </div>
                    <div class="ip-dom-col paa-col">
                        <div class="ip-dom-col-label">${e.paaLabel}</div>
                        <div class="ip-dom-chips">
                            ${e.paaChips.map(t=>`<span class="ip-dom-chip">${t}</span>`).join("")}
                        </div>
                        <div style="margin-top:0.5rem; font-size:0.8rem; color:#94a3b8; line-height:1.4;">${e.paaNote}</div>
                    </div>
                </div>

                <div class="ip-dom-quiz">
                    <div class="ip-dom-q-meta">
                        <span style="color:#fbbf24; text-transform:uppercase; letter-spacing:0.05em;">Prøv selv</span>
                        <span>${h+1} / ${e.tasks.length}</span>
                    </div>
                    <div class="ip-dom-q-prompt">${s.prompt}</div>
                    <div class="ip-dom-q-opts">
                        ${s.options.map((t,i)=>{let n="ip-dom-q-btn";return d!==null&&(i===s.correct?n+=" ok":i===d&&(n+=" no")),`<button type="button" class="${n}" data-bld-opt="${i}" ${d!==null?"disabled":""}>${t}</button>`}).join("")}
                    </div>
                    ${d!==null?`
                        <div class="ip-dom-q-fb" style="color:${d===s.correct?"#86efac":"#fde68a"};">
                            <span>${d===s.correct?"✓ "+s.ok:s.no}</span>
                            <button type="button" class="ip-dom-subtab active" id="ip-bld-q-next" style="padding:0.3rem 0.75rem; font-size:0.8rem;">
                                ${h<e.tasks.length-1?"Næste →":"Prøv igen ↻"}
                            </button>
                        </div>
                    `:""}
                </div>
            </div>
        `,b.querySelectorAll("[data-bld-idx]").forEach(t=>{t.onclick=()=>{T=parseInt(t.getAttribute("data-bld-idx"),10),w=!1,h=0,d=null,z()}});const o=b.querySelector("#ip-bld-why-btn");o&&(o.onclick=()=>{w=!w,z()}),b.querySelectorAll("[data-bld-opt]").forEach(t=>{t.onclick=()=>{d===null&&(d=parseInt(t.getAttribute("data-bld-opt"),10),z())}});const r=b.querySelector("#ip-bld-q-next");r&&(r.onclick=()=>{h=(h+1)%e.tasks.length,d=null,z()})}z(),c.appendChild(b);const a=document.createElement("div");a.className="ss-tab-panel",a.id="panel-quiz";let S=0,N=0;function B(){if(S>=$.length){a.innerHTML=`
                <div class="ss-quiz-card" style="text-align: center;">
                    <h2 style="font-size: 1.75rem; margin: 0.4rem 0 0.9rem; color: #fde68a;">
                        Stedsprøven gennemført!
                    </h2>
                    <p style="font-size: 1.05rem; color: #cbd5e1; margin-bottom: 1.5rem;">
                        Du fik <strong>${N} af ${$.length}</strong> rigtige.
                    </p>
                    <button class="ss-back-btn" id="btn-restart-quiz" style="margin: 0 auto; background: #2b6e78; border-color: #3d8b96; color: #ffffff;">
                        Tag prøven igen
                    </button>
                </div>
            `,a.querySelector("#btn-restart-quiz").onclick=()=>{S=0,N=0,B()};return}const e=$[S];a.innerHTML=`
            <div class="ss-quiz-card">
                <div class="ss-quiz-progress">
                    <span>Opgave ${S+1} af ${$.length}</span>
                    <span>Score: ${N} rigtige</span>
                </div>
                <div class="ss-quiz-question-box">${e.prompt}</div>
                <div class="ss-quiz-options">
                    ${e.options.map(r=>`<button class="ss-quiz-opt-btn" data-val="${r}">${r}</button>`).join("")}
                </div>
                <div class="ss-quiz-feedback" id="quiz-feedback"></div>
                <button class="ss-quiz-next-btn" id="quiz-next-btn">Næste opgave →</button>
            </div>
        `;const s=a.querySelector("#quiz-feedback"),o=a.querySelector("#quiz-next-btn");a.querySelectorAll(".ss-quiz-opt-btn").forEach(r=>{r.onclick=()=>{if(a.querySelectorAll(".ss-quiz-opt-btn").forEach(i=>{i.disabled=!0}),r.getAttribute("data-val")===e.correct)N++,r.classList.add("correct"),s.className="ss-quiz-feedback show correct",s.innerHTML=`<strong>Rigtigt!</strong> ${e.expl}`;else{r.classList.add("wrong");const i=a.querySelector(`[data-val="${e.correct}"]`);i&&i.classList.add("correct"),s.className="ss-quiz-feedback show wrong",s.innerHTML=`<strong>Se på formen af rummet:</strong> Det rigtige svar er <em>"${e.correct}"</em>. ${e.expl}`}o.style.display="inline-flex"}}),o.onclick=()=>{S++,B()}}B(),c.appendChild(a),k.querySelectorAll(".ss-tab-btn").forEach(e=>{e.onclick=()=>{k.querySelectorAll(".ss-tab-btn").forEach(o=>o.classList.remove("active")),c.querySelectorAll(".ss-tab-panel").forEach(o=>o.classList.remove("active")),e.classList.add("active");const s=`panel-${e.getAttribute("data-tab")}`;c.querySelector(`#${s}`).classList.add("active")}}),P.appendChild(p)}export{X as renderSansningIPaaView};
