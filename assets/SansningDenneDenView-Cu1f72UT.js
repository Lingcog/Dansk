import{b as T}from"./index-CfYM68Hl.js";import"./translations-bundle-YTSO-kTR.js";function j(E,A,S={}){E.innerHTML="";const i=document.createElement("div");i.className="view-container sansning-station-view";const f=[{id:"bog",icon:"📘",shortTitle:"Denne bog vs. den bil",wordTitle:"Denne / den (fælleskøn)",category:"Fælleskøn (n-ord)",leftLabel:"I hånden: denne bog",rightLabel:"På afstand: den bil",leftPos:{x:27,y:42},rightPos:{x:82,y:40},leftSent:'Jeg holder <span class="ss-box-verb-highlight">denne</span> bog i mine hænder.',rightSent:'Se på <span class="ss-box-verb-highlight">den</span> røde bil derovre.',leftExp:"Bogen rører ved din krop. Når tingen er inden for din rækkevidde, bruger dansk <strong>denne</strong>.",rightExp:"Bilen står ude på gaden uden for rækkevidde. Så strækker dansk pegefingeren med <strong>den</strong>.",aha:"På dansk er <strong>denne</strong> altid gribekroppens ord (her), mens <strong>den</strong> er kikkertens og pegefingerens ord (der).",langs:{en:"this book vs. that car",de:"dieses Buch vs. jenes Auto / das Auto dort",ar:"هذا الكتاب (قريب) مقابل تلك السيارة (بعيد)",es:"este libro vs. ese/aquel coche"}},{id:"aeble",icon:"🍎",shortTitle:"Dette æble vs. det hus",wordTitle:"Dette / det (intetkøn)",category:"Intetkøn (t-ord)",leftLabel:"I hånden: dette æble",rightLabel:"På afstand: det hus",leftPos:{x:71,y:54},rightPos:{x:77,y:24},leftSent:'Pigen holder <span class="ss-box-verb-highlight">dette</span> røde æble i hånden.',rightSent:'Kvinden peger på <span class="ss-box-verb-highlight">det</span> gule hus derovre.',leftExp:"Æblet hviler direkte i pigens håndflade. Intetkøn i nærhed bliver til <strong>dette</strong>.",rightExp:"Huset ligger langt væk på den anden side af gaden. Intetkøn på afstand bliver til <strong>det</strong>.",aha:"Husk t-reglen i nærhed: et hus → <strong>dette</strong> hus (lige her) / <strong>det</strong> hus (derhenne).",langs:{en:"this apple vs. that house",de:"dieser Apfel vs. jenes Haus",ar:"هذه التفاحة مقابل ذلك البيت",es:"esta manzana vs. aquella casa"}},{id:"ark",icon:"📄",shortTitle:"Dette ark vs. det bord",wordTitle:"Dette / det (berøring vs. afstand)",category:"Intetkøn (berøring vs. afstand)",leftLabel:"Under hænderne: dette ark",rightLabel:"Længere væk: det æble og den bog",leftPos:{x:56,y:57},rightPos:{x:64,y:53},leftSent:'Hun har hænderne direkte på <span class="ss-box-verb-highlight">dette</span> ark papir.',rightSent:'Hun har sluppet <span class="ss-box-verb-highlight">den</span> bog og <span class="ss-box-verb-highlight">det</span> æble på bordet.',leftExp:"Så længe hænderne rører ved papiret foran hende, er det stadig <strong>dette</strong> ark.",rightExp:"Så snart hænderne trækkes tilbage og peger på afstand, skifter kameraet til <strong>den</strong> og <strong>det</strong>.",aha:"Grænsen mellem <strong>dette</strong> og <strong>det</strong> går lige ved spidsen af dine fingre.",langs:{en:"this sheet vs. that book and that apple",de:"dieses Blatt vs. jenes Buch und jener Apfel",ar:"هذه الورقة تحت اليد مقابل ذلك الكتاب",es:"esta hoja vs. aquel libro"}},{id:"kop",icon:"☕",shortTitle:"Denne kop vs. den kop",wordTitle:"Denne / den (førstepersons-blik)",category:"Fælleskøn (jeg-perspektiv)",leftLabel:"Mellem hænderne: denne kop",rightLabel:"På bordkanten: den kop",leftPos:{x:21,y:78},rightPos:{x:9,y:74},leftSent:'Jeg holder om <span class="ss-box-verb-highlight">denne</span> varme kop.',rightSent:'Jeg peger over på <span class="ss-box-verb-highlight">den</span> kop derhenne.',leftExp:"Begge hænder slutter sig om kruset. Varmen og kontakten giver naturligt ordet <strong>denne</strong>.",rightExp:"Hånden peger med strakt finger hen mod kruset på bordet: afstanden kalder på <strong>den</strong>.",aha:"Efter <strong>denne / dette / disse</strong> står navneordet altid i ubestemt form (<em>denne kop</em>, aldrig <em>*denne koppen</em>).",langs:{en:"this mug in my hands vs. that mug over there",de:"diese Tasse vs. jene Tasse dort",ar:"هذا الكوب في يدي مقابل ذلك الكوب هناك",es:"esta taza vs. esa taza"}},{id:"tulipaner",icon:"🌷",shortTitle:"Disse tulipaner vs. de blomster",wordTitle:"Disse / de (flertal)",category:"Flertal",leftLabel:"I hænderne: disse tulipaner",rightLabel:"I vindueskarmen: de tulipaner",leftPos:{x:85,y:74},rightPos:{x:85,y:48},leftSent:'Jeg har <span class="ss-box-verb-highlight">disse</span> gule tulipaner i hånden.',rightSent:'Pigen peger hen mod <span class="ss-box-verb-highlight">de</span> gule tulipaner i karmen.',leftExp:"Flere ting tæt i favnen eller hånden hedder altid <strong>disse</strong> på dansk.",rightExp:"Flere ting længere væk, som man peger over mod, hedder altid <strong>de</strong>.",aha:"I talt dansk forstærkes forskellen ofte med små stedsord: <strong>denne her</strong> (tæt) vs. <strong>den der</strong> (fjernt).",langs:{en:"these tulips vs. those flowers",de:"diese Tulpen vs. jene Blumen dort",ar:"هذه الأزهار مقابل تلك الأزهار هناك",es:"estos tulipanes vs. aquellas flores"}}],m=[{prompt:'Du holder en ny billet lige mellem tommel- og pegefinger og siger: "... billet gælder i dag."',options:["Denne","Den"],correct:"Denne",expl:'Billetten er fysisk i din hånd (gribekroppen), så kameraet står i nærhed: "Denne billet".'},{prompt:'I står på perronen og kigger over på et tog på spor 4: "Skal vi nå ... tog derovre?"',options:["dette","det"],correct:"det",expl:'Toget (intetkøn) holder langt væk på afstand. Derfor bruger dansk "det tog".'},{prompt:'Du rækker en skål med friske bær frem mod din ven: "Smag lige på ... bær!"',options:["disse","de"],correct:"disse",expl:'Bærrene (flertal) står lige i din hånd mellem jer i den nære zone, så det er "disse bær".'},{prompt:"Hvilken form er grammatisk rigtig på dansk?",options:["denne opgave","denne opgaven"],correct:"denne opgave",expl:"Efter påpegende stedord (denne, dette, disse, den, det, de) står navneordet altid i ubestemt form uden endelse."},{prompt:'Du peger op på et skilt højt oppe på den modsatte husmur: "Kan du læse ... skilt deroppe?"',options:["dette","det"],correct:"det",expl:'Skiltet hænger på afstand uden for gribekroppens rækkevidde, så man peger med "det skilt".'}],D=document.createElement("style");D.textContent=`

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
        .ss-tab-btn:hover {
            color: #ffffff;
            background: rgba(255, 255, 255, 0.08);
        }
        .ss-tab-btn.active {
            background: #FF4D5E;
            color: #ffffff;
        }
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
        .contrast-instruction {
            color: #FFC9CD;
            font-size: 0.88rem;
        }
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
        .pure-toggle-btn.active {
            background: #FF4D5E;
            border-color: #FF4D5E;
            color: #ffffff;
        }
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
        .stage-half img {
            width: 100%;
            height: auto;
            display: block;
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
            box-shadow: 0 4px 14px rgba(0, 0, 0, 0.55);
            transition: all 0.22s cubic-bezier(0.34, 1.56, 0.64, 1);
            z-index: 5;
        }
        .stage-half.left-half .ss-hotspot { background: #0284c7; }
        .stage-half.right-half .ss-hotspot { background: #ea580c; }
        .ss-hotspot:hover {
            transform: translate(-50%, -50%) scale(1.22);
            z-index: 8;
        }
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
        .ss-strip-btn.active {
            background: #FF4D5E;
            border-color: #FF4D5E;
            color: #ffffff;
        }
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
        .ss-main-word {
            font-size: 1.45rem;
            font-weight: 900;
            color: #ffffff;
        }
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
        .ss-box-badge {
            font-size: 0.78rem;
            font-weight: 900;
            letter-spacing: 0.04em;
        }
        .ss-contrast-box.naerhed .ss-box-badge { color: #7dd3fc; }
        .ss-contrast-box.afstand .ss-box-badge { color: #fdba74; }
        .ss-box-sent {
            font-size: 1.1rem;
            font-weight: 800;
            color: #ffffff;
            line-height: 1.4;
        }
        .ss-box-verb-highlight {
            padding: 0.08rem 0.4rem;
            border-radius: 6px;
        }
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
        .ss-box-exp {
            font-size: 0.9rem;
            color: #FFC9CD;
            line-height: 1.5;
        }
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
            background: #5C0812;
            border-radius: 20px;
            border: 1.5px solid #851825;
            padding: 1.8rem;
            box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
            max-width: 780px;
            margin: 0 auto;
        }
        .ss-quiz-progress {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.4rem;
            font-size: 0.86rem;
            color: #FFC9CD;
            font-weight: 700;
        }
        .ss-quiz-question-box {
            font-size: 1.22rem;
            font-weight: 800;
            color: #ffffff;
            margin-bottom: 1.4rem;
            text-align: center;
            line-height: 1.45;
            background: #4A040B;
            padding: 1.2rem;
            border-radius: 14px;
            border: 1px solid #851825;
        }
        .ss-quiz-options {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1rem;
            margin-bottom: 1.4rem;
        }
        @media (max-width: 540px) {
            .ss-quiz-options { grid-template-columns: 1fr; }
        }
        .ss-quiz-opt-btn {
            background: #4A040B;
            border: 2px solid #851825;
            border-radius: 14px;
            padding: 1rem 1.2rem;
            font-size: 1.05rem;
            font-weight: 800;
            color: #ffffff;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .ss-quiz-opt-btn:hover:not(:disabled) {
            border-color: #FFC9CD;
            background: #73101C;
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
            font-size: 0.94rem;
            margin-bottom: 1.2rem;
            display: none;
            line-height: 1.5;
        }
        .ss-quiz-feedback.show { display: block; }
        .ss-quiz-feedback.correct {
            background: rgba(16, 185, 129, 0.16);
            border: 1px solid rgba(16, 185, 129, 0.45);
            color: #a7f3d0;
        }
        .ss-quiz-feedback.wrong {
            background: rgba(239, 68, 68, 0.16);
            border: 1px solid rgba(239, 68, 68, 0.45);
            color: #fecaca;
        }
        .ss-quiz-next-btn {
            display: none;
            background: #FF4D5E;
            border: none;
            color: #ffffff;
            padding: 0.75rem 1.5rem;
            border-radius: 12px;
            font-weight: 800;
            cursor: pointer;
            margin: 0 auto;
        }
    `,i.appendChild(D);const h=document.createElement("div");h.className="ss-top-bar";const u=document.createElement("button");u.className="ss-back-btn",u.textContent=S.from==="overview"?"← Tilbage til sansningsoversigten":"← Tilbage til hovedflade 2",u.onclick=()=>A(S.from==="overview"?"grammatik_sansning":"sansning_flade2"),h.appendChild(u);const z=document.createElement("span");z.className="ss-station-badge",z.textContent="Station 3.3 • Pronominal deiksis",h.appendChild(z),i.appendChild(h);const w=document.createElement("div");w.className="ss-hero",w.innerHTML=`
        <h1>Pronominal deiksis: denne (her) vs. den (der)</h1>
        <p>
            Står kameraet ved gribekroppen, hvor du holder eller rører ved tingen (<strong>denne / dette / disse</strong>),
            eller peger du ud over afstand med strakt finger (<strong>den / det / de</strong>)?
        </p>
    `,i.appendChild(w);const l=document.createElement("div");l.className="ss-tabs-nav",l.innerHTML=`
        <button class="ss-tab-btn active" data-tab="stage">1. Gribekroppen vs. pegefingeren</button>
        <button class="ss-tab-btn" data-tab="quiz">2. Afstandsprøven</button>
    `,i.appendChild(l);const g=document.createElement("div");i.appendChild(g);const p=document.createElement("div");p.className="ss-tab-panel active",p.id="panel-stage";let C=f[0].id,c=!1;const a=document.createElement("div");a.className="contrast-canvas-card",a.innerHTML=`
        <div class="contrast-control-bar">
            <div class="contrast-instruction">
                Klik på en markering for at se skiftet mellem berøring og pegen på afstand.
            </div>
            <button class="pure-toggle-btn" id="btn-pure-mode">Vis rene billeder</button>
        </div>
        <div class="contrast-split-stage" id="split-stage-container">
            <div class="stage-half left-half" id="stage-left">
                <div class="stage-half-header cool">Nærhed: denne / dette / disse (her)</div>
                <img src="${T}assets/sansning_denne_venstre.jpg" alt="Gribekroppen: ting holdt direkte i hånden" />
            </div>
            <div class="stage-half right-half" id="stage-right">
                <div class="stage-half-header warm">Afstand: den / det / de (derovre)</div>
                <img src="${T}assets/sansning_den_hoejre.jpg" alt="Pegefingeren: pegen mod ting på afstand" />
            </div>
        </div>
        <div class="ss-hotspots-strip" id="hotspots-strip"></div>
    `,p.appendChild(a);const v=document.createElement("div");v.className="ss-detail-card",v.id="detail-inspector-card",p.appendChild(v);function $(){const e=a.querySelector("#stage-left"),r=a.querySelector("#stage-right"),o=a.querySelector("#hotspots-strip");e.querySelectorAll(".ss-hotspot").forEach(t=>t.remove()),r.querySelectorAll(".ss-hotspot").forEach(t=>t.remove()),o.innerHTML="",f.forEach(t=>{const k=t.id===C,s=document.createElement("button");s.className=`ss-hotspot ${k?"active":""}`,s.style.left=`${t.leftPos.x}%`,s.style.top=`${t.leftPos.y}%`,s.textContent=t.icon,s.title=t.leftLabel,s.onclick=()=>q(t.id),e.appendChild(s);const d=document.createElement("button");d.className=`ss-hotspot ${k?"partner-active":""}`,d.style.left=`${t.rightPos.x}%`,d.style.top=`${t.rightPos.y}%`,d.textContent=t.icon,d.title=t.rightLabel,d.onclick=()=>q(t.id),r.appendChild(d);const y=document.createElement("button");y.className=`ss-strip-btn ${k?"active":""}`,y.textContent=t.shortTitle,y.onclick=()=>q(t.id),o.appendChild(y)})}function L(){const e=f.find(r=>r.id===C)||f[0];v.innerHTML=`
            <div class="ss-detail-header">
                <span class="ss-main-word">${e.wordTitle}</span>
                <span class="ss-cat-pill">${e.category}</span>
            </div>
            <div class="ss-congruence-grid">
                <div class="ss-contrast-box naerhed">
                    <span class="ss-box-badge">Gribekroppen (i hånden): ${e.leftLabel}</span>
                    <div class="ss-box-sent">${e.leftSent}</div>
                    <div class="ss-box-exp">${e.leftExp}</div>
                </div>
                <div class="ss-contrast-box afstand">
                    <span class="ss-box-badge">Pegefingeren (på afstand): ${e.rightLabel}</span>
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
        `}function q(e){C=e,$(),L()}a.querySelector("#btn-pure-mode").onclick=e=>{c=!c,a.querySelector("#split-stage-container").classList.toggle("pure-mode",c),e.target.classList.toggle("active",c),e.target.textContent=c?"Vis markeringer igen":"Vis rene billeder"},$(),L(),g.appendChild(p);const n=document.createElement("div");n.className="ss-tab-panel",n.id="panel-quiz";let b=0,x=0;function F(){if(b>=m.length){n.innerHTML=`
                <div class="ss-quiz-card" style="text-align: center;">
                    <h2 style="font-size: 1.75rem; margin: 0.4rem 0 0.9rem; color: #fde68a;">
                        Afstandsprøven gennemført!
                    </h2>
                    <p style="font-size: 1.08rem; color: #FFC9CD; margin-bottom: 1.5rem;">
                        Du fik <strong>${x} af ${m.length}</strong> rigtige.
                    </p>
                    <button class="ss-back-btn" id="btn-restart-quiz" style="margin: 0 auto; background: #FF4D5E; border-color: #FF4D5E;">
                        Tag prøven igen
                    </button>
                </div>
            `,n.querySelector("#btn-restart-quiz").onclick=()=>{b=0,x=0,F()};return}const e=m[b];n.innerHTML=`
            <div class="ss-quiz-card">
                <div class="ss-quiz-progress">
                    <span>Opgave ${b+1} af ${m.length}</span>
                    <span>Score: ${x} rigtige</span>
                </div>
                <div class="ss-quiz-question-box">${e.prompt}</div>
                <div class="ss-quiz-options">
                    ${e.options.map(t=>`<button class="ss-quiz-opt-btn" data-val="${t}">${t}</button>`).join("")}
                </div>
                <div class="ss-quiz-feedback" id="quiz-feedback"></div>
                <button class="ss-quiz-next-btn" id="quiz-next-btn">Næste opgave →</button>
            </div>
        `;const r=n.querySelector("#quiz-feedback"),o=n.querySelector("#quiz-next-btn");n.querySelectorAll(".ss-quiz-opt-btn").forEach(t=>{t.onclick=()=>{if(n.querySelectorAll(".ss-quiz-opt-btn").forEach(s=>{s.disabled=!0}),t.getAttribute("data-val")===e.correct)x++,t.classList.add("correct"),r.className="ss-quiz-feedback show correct",r.innerHTML=`<strong>Rigtigt!</strong> ${e.expl}`;else{t.classList.add("wrong");const s=n.querySelector(`[data-val="${e.correct}"]`);s&&s.classList.add("correct"),r.className="ss-quiz-feedback show wrong",r.innerHTML=`<strong>Se efter kameraets placering:</strong> Det rigtige svar er <em>"${e.correct}"</em>. ${e.expl}`}o.style.display="inline-flex"}}),o.onclick=()=>{b++,F()}}F(),g.appendChild(n),l.querySelectorAll(".ss-tab-btn").forEach(e=>{e.onclick=()=>{l.querySelectorAll(".ss-tab-btn").forEach(o=>o.classList.remove("active")),g.querySelectorAll(".ss-tab-panel").forEach(o=>o.classList.remove("active")),e.classList.add("active");const r=`panel-${e.getAttribute("data-tab")}`;g.querySelector(`#${r}`).classList.add("active")}}),E.appendChild(i)}export{j as renderSansningDenneDenView};
