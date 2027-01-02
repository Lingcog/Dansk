import{h as y,g as oe,r as ie}from"./translations-bundle-D79NwlJG.js";import{b as me}from"./index-D0wa0l8n.js";function pe(Z,ae,j={}){document.body&&document.body.removeAttribute("data-konj-nuance"),document.documentElement&&document.documentElement.removeAttribute("data-konj-nuance"),Z.innerHTML="";const x=document.createElement("div");x.className="view-container tekstflow-view";const M=document.createElement("div");M.className="top-bar tf-top-bar",M.innerHTML=`
        <button class="back-btn tf-back-btn">${y("konj_btn_back")}</button>
    `,M.querySelector(".tf-back-btn").onclick=()=>ae(j.from||"top_konjunktioner"),x.appendChild(M);const B=[{id:"og",word:"og",role:"Ligeud (forbindelse)",category:"sideordning",color:"#38bdf8",x:26,y:49,desc:"Forbinder to sætninger i samme retning.",example:"Solen skinner, og fuglene synger.",example_en:"The sun is shining, and the birds are singing.",translations:{en:"and",de:"und",es:"y",ar:"وَ",tr:"ve",uk:"і"}},{id:"men",word:"men",role:"Sving (modsætning)",category:"kontrast",color:"#f97316",x:53,y:47,desc:"Viser en modsætning eller kontrast.",example:"Jeg ville gerne med, men jeg har travlt.",example_en:"I would like to come, but I am busy.",translations:{en:"but",de:"aber",es:"pero",ar:"لَكِنْ",tr:"ama",uk:"але"}},{id:"fordi",word:"fordi",role:"Årsag (hvorfor)",category:"aarsag",color:"#06b6d4",x:81,y:38,desc:"Forklarer årsagen bag handlingen.",example:"Han kom for sent, fordi bussen punkterede.",example_en:"He was late because the bus had a flat tire.",translations:{en:"because",de:"weil",es:"porque",ar:"لِأَنَّ",tr:"çünkü",uk:"тому що"}},{id:"derfor",word:"derfor",role:"Konsekvens (resultat)",category:"virkning",color:"#8b5cf6",x:66,y:30,desc:"Viser resultatet eller handlingen der følger.",example:"Bussen var aflyst. Derfor tog jeg cyklen.",example_en:"The bus was cancelled. Therefore I took my bike.",translations:{en:"therefore",de:"deshalb",es:"por eso",ar:"لِذَلِكَ",tr:"bu yüzden",uk:"тому"}},{id:"selvom",word:"selvom",role:"Forhindring",category:"trods",color:"#ec4899",x:84,y:75,desc:"Viser en forhindring eller indrømmelse.",example:"Selvom det regnede, gik vi en tur.",example_en:"Even though it was raining, we went for a walk.",translations:{en:"even though",de:"obwohl",es:"aunque",ar:"رَغْمَ أَنَّ",tr:"-e rağmen",uk:"хоча"}},{id:"alligevel",word:"alligevel",role:"Trods forhindringen",category:"trods",color:"#3b82f6",x:63,y:65,desc:"Handlingen gennemføres på trods af forhindringen.",example:"Det regnede kraftigt, men vi gik alligevel.",example_en:"It rained heavily, but we went anyway.",translations:{en:"anyway",de:"trotzdem",es:"aun así",ar:"مَعَ ذَلِكَ",tr:"yine de",uk:"все одно"}},{id:"når",word:"når",role:"Vane og fremtid",category:"tid",color:"#10b981",x:44,y:56,desc:"Gentagne vaner eller noget der sker i fremtiden.",example:"Når vækkeuret ringer, står jeg op.",example_en:"When the alarm rings, I get up.",translations:{en:"when / whenever",de:"wenn",es:"cuando",ar:"عِنْدَمَا",tr:"zaman",uk:"коли"}},{id:"da",word:"da",role:"Fortid",category:"tid",color:"#ef4444",x:36,y:22,desc:"Én bestemt begivenhed eller periode i fortiden.",example:"Da jeg boede i Aarhus, cyklede jeg hver dag.",example_en:"When I lived in Aarhus, I cycled every day.",translations:{en:"when (past)",de:"als",es:"cuando (pasado)",ar:"عِنْدَمَا",tr:"-diğinde",uk:"коли"}},{id:"saa",word:"så",role:"Følge / resultat",category:"virkning",color:"#f59e0b",x:18,y:68,desc:"Viser den direkte følge eller næste handling (uden inversion).",example:"Bussen var kørt, så hun tog en taxa for at nå frem.",example_en:"The bus had left, so she took a taxi to get there.",translations:{en:"so",de:"also / so",es:"así que",ar:"لِذَلِكَ / إِذَنْ",tr:"bu yüzden",uk:"тож / тому"}},{id:"at",word:"at",role:"Udsagn og indhold",category:"indhold",color:"#14b8a6",x:48,y:22,desc:"Forbinder en hovedsætning med en ledsætning om viden, udsagn eller fakta.",example:"Hun vidste godt, at det var vigtigt at komme til tiden.",example_en:"She knew very well that it was important to be on time.",translations:{en:"that",de:"dass",es:"que",ar:"أَنَّ",tr:"-diğini / ki",uk:"що"}}],Q=document.createElement("style");Q.textContent=`
        .tekstflow-view {
            width: 100%;
            max-width: 760px;
            min-width: 0;
            margin: 0 auto;
            padding: 0 0.2rem 2rem;
            box-sizing: border-box;
            overflow-x: hidden;
            color: #f8fafc;
        }
        .tf-top-bar {
            margin-bottom: 0.4rem !important;
        }
        .tf-back-btn {
            font-size: 0.88rem !important;
            padding: 0.25rem 0.5rem !important;
        }
        .tf-hero {
            text-align: center;
            margin-bottom: 0.7rem;
            width: 100%;
            min-width: 0;
            box-sizing: border-box;
        }
        .tf-hero h1 {
            font-size: 1.35rem;
            font-weight: 800;
            margin: 0 0 0.15rem;
            color: #f8fafc;
            line-height: 1.25;
        }
        .tf-hero p {
            color: #94a3b8;
            font-size: 0.85rem;
            margin: 0;
            line-height: 1.35;
        }

        /* Tabs Nav (fast ombrudt menu – ingen vandret rullemenu) */
        .tf-tabs-nav {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 0.4rem;
            overflow: visible;
            width: 100%;
            max-width: 100%;
            min-width: 0;
            padding: 0.4rem;
            margin-bottom: 1rem;
            box-sizing: border-box;
        }
        .tf-tabs-nav::-webkit-scrollbar {
            display: none;
        }
        .tf-tab-btn {
            background: #1e293b;
            color: #94a3b8;
            border: 1px solid rgba(255, 255, 255, 0.08);
            padding: 0.4rem 0.75rem;
            border-radius: 8px;
            font-size: 0.84rem;
            font-weight: 700;
            cursor: pointer;
            white-space: nowrap;
            flex-shrink: 0;
            transition: all 0.2s ease;
        }
        .tf-tab-btn:hover {
            color: #f8fafc;
            border-color: #38bdf8;
            background: #334155;
        }
        .tf-tab-btn.active {
            background: #0284c7;
            color: white;
            border-color: #38bdf8;
        }

        /* Trafik-kort stage */
        .tf-stage-wrap {
            background: #0f172a;
            border: 1px solid rgba(255, 255, 255, 0.15);
            border-radius: 12px;
            overflow: hidden;
            margin-bottom: 0.7rem;
            width: 100%;
            max-width: 100%;
            box-sizing: border-box;
        }
        .tf-stage-header {
            display: flex;
            flex-direction: column;
            gap: 0.35rem;
            padding: 0.5rem 0.75rem;
            background: #1e293b;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
            box-sizing: border-box;
        }
        #tf-filter-btns {
            display: flex;
            gap: 0.25rem;
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
            width: 100%;
            min-width: 0;
            box-sizing: border-box;
        }
        #tf-filter-btns::-webkit-scrollbar {
            display: none;
        }
        .tf-stage-body {
            position: relative;
            width: 100%;
            line-height: 0;
            overflow: hidden;
        }
        .tf-stage-img {
            width: 100%;
            height: auto;
            display: block;
        }
        .tf-pin {
            position: absolute;
            transform: translate(-50%, -50%);
            width: 26px;
            height: 26px;
            border-radius: 50%;
            border: 2px solid #ffffff;
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 0.75rem;
            font-weight: 800;
            cursor: pointer;
            box-shadow: 0 3px 8px rgba(0, 0, 0, 0.5);
            transition: transform 0.2s ease, box-shadow 0.2s ease;
            z-index: 10;
        }
        .tf-pin:hover, .tf-pin.active {
            transform: translate(-50%, -50%) scale(1.25);
            z-index: 30;
            box-shadow: 0 0 12px #38bdf8;
            border-color: #fde047;
        }
        .tf-pin-label {
            position: absolute;
            top: 100%;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(15, 23, 42, 0.95);
            color: #f8fafc;
            border: 1px solid rgba(255,255,255,0.25);
            padding: 0.15rem 0.4rem;
            border-radius: 4px;
            font-size: 0.68rem;
            font-weight: 800;
            white-space: nowrap;
            margin-top: 3px;
            pointer-events: none;
        }

        /* Inspector Panel */
        .tf-inspector {
            background: #1e293b;
            border: 1.5px solid #38bdf8;
            border-radius: 12px;
            padding: 0.75rem 0.9rem;
            margin-top: 0.6rem;
            width: 100%;
            max-width: 100%;
            box-sizing: border-box;
            animation: fadeIn 0.2s ease;
        }

        /* Story Container */
        .tf-story-card {
            background: #1e293b;
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 12px;
            padding: 0.85rem;
            margin-bottom: 0.8rem;
            width: 100%;
            max-width: 100%;
            box-sizing: border-box;
        }
        .tf-select {
            display: inline-block;
            padding: 0.2rem 0.45rem;
            border-radius: 6px;
            font-weight: 800;
            font-size: 0.96rem;
            cursor: pointer;
            transition: all 0.2s ease;
            margin: 0 0.15rem;
            outline: none;
            max-width: 100%;
        }
        .tf-select.unanswered {
            background: #0f172a;
            border: 1.5px dashed #38bdf8;
            color: #38bdf8;
        }
        .tf-select.correct {
            background: rgba(34, 197, 94, 0.2);
            border: 1.5px solid #22c55e;
            color: #4ade80;
        }
        .tf-select.wrong {
            background: rgba(239, 68, 68, 0.2);
            border: 1.5px solid #ef4444;
            color: #f87171;
        }

        /* Action Buttons */
        .action-btn-primary {
            background: #059669;
            color: white;
            border: none;
            padding: 0.45rem 0.9rem;
            border-radius: 8px;
            font-weight: 700;
            font-size: 0.86rem;
            cursor: pointer;
            transition: all 0.2s;
            display: inline-flex;
            align-items: center;
            gap: 0.3rem;
            white-space: nowrap;
        }
        .action-btn-primary:hover {
            background: #10b981;
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(3px); }
            to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 600px) {
            .tekstflow-view { padding: 0 0.1rem 1.8rem; }
            .tf-hero h1 { font-size: 1.25rem; }
            .tf-hero p { font-size: 0.82rem; }
            .tf-tab-btn { padding: 0.35rem 0.65rem; font-size: 0.8rem; }
            .tf-pin { width: 22px; height: 22px; font-size: 0.68rem; }
            .tf-pin-label { font-size: 0.62rem; padding: 0.1rem 0.35rem; }
            .tf-story-card { padding: 0.75rem; }
        }

        /* Model A & B: Tekstopbygning Styles */
        .opbygning-subnav {
            display: flex;
            gap: 0.35rem;
            margin-bottom: 0.75rem;
            flex-wrap: wrap;
        }
        .opbygning-subnav-btn {
            background: #1e293b;
            color: #94a3b8;
            border: 1px solid rgba(255, 255, 255, 0.1);
            padding: 0.35rem 0.75rem;
            border-radius: 8px;
            font-size: 0.82rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .opbygning-subnav-btn:hover {
            color: #f8fafc;
            border-color: #38bdf8;
            background: #334155;
        }
        .opbygning-subnav-btn.active {
            background: #0284c7;
            color: #ffffff;
            border-color: #38bdf8;
        }
        .opbygning-card {
            background: #1e293b;
            border: 1.5px solid rgba(255, 255, 255, 0.1);
            border-radius: 10px;
            padding: 0.7rem 0.85rem;
            margin-bottom: 0.5rem;
            transition: all 0.2s ease;
            position: relative;
            user-select: none;
            touch-action: manipulation;
        }
        .opbygning-card.selected {
            border-color: #38bdf8;
            background: #1e3a5f;
            box-shadow: 0 0 0 2px rgba(56, 189, 248, 0.4);
            transform: scale(1.01);
        }
        .opbygning-card.is-correct {
            border-color: #22c55e;
            background: rgba(34, 197, 94, 0.08);
        }
        .opbygning-card.is-wrong {
            border-color: #f59e0b;
            border-style: dashed;
            background: rgba(245, 158, 11, 0.08);
        }
        .opbygning-arrow-btn {
            background: #334155;
            color: #f8fafc;
            border: 1px solid rgba(255, 255, 255, 0.15);
            border-radius: 6px;
            width: 32px;
            height: 32px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-size: 0.85rem;
            font-weight: 800;
            cursor: pointer;
            transition: all 0.15s ease;
            touch-action: manipulation;
        }
        .opbygning-arrow-btn:hover:not(:disabled) {
            background: #0284c7;
            border-color: #38bdf8;
        }
        .opbygning-arrow-btn:disabled {
            opacity: 0.25;
            cursor: not-allowed;
        }
        .byggeklods-block {
            background: #1e293b;
            border-radius: 10px;
            padding: 0.75rem 0.9rem;
            margin-bottom: 0.7rem;
            border-left: 4px solid;
            box-sizing: border-box;
        }
        .print-only {
            display: none;
        }
        @media print {
            body * {
                visibility: hidden;
            }
            .print-area, .print-area * {
                visibility: visible;
            }
            .print-area {
                position: absolute;
                left: 0;
                top: 0;
                width: 100%;
                color: #000000 !important;
                background: #ffffff !important;
                padding: 1.5cm;
                font-family: Arial, sans-serif;
            }
            .print-only {
                display: block !important;
            }
            .no-print {
                display: none !important;
            }
        }
    `,x.appendChild(Q);const P=document.createElement("div");P.className="tf-hero",P.innerHTML=`
        <h1>${y("top_konj_f8_title")}</h1>
        <p>${y("top_konj_f8_desc")}</p>
    `,x.appendChild(P);const se=[{id:"kort",label:y("flow_tab_kort")},{id:"historier",label:y("flow_tab_historier")},{id:"trafikprop",label:y("flow_tab_trafikprop")},{id:"staccato",label:y("flow_tab_staccato")},{id:"duel",label:y("flow_tab_duel")},{id:"opbygning",label:y("flow_tab_opbygning")&&y("flow_tab_opbygning")!=="flow_tab_opbygning"?y("flow_tab_opbygning"):"6. Tekstopbygning"}],$=document.createElement("div");$.className="tf-tabs-nav";let w=j&&(j.subPath||j.tab)?j.subPath||j.tab:"kort";(w==="traening3"||w==="tekstflow"||w==="ordstilling")&&(w="kort"),se.forEach(o=>{const t=document.createElement("button");t.className=`tf-tab-btn ${w===o.id?"active":""}`,t.id=`tf-tab-${o.id}`,t.innerText=o.label,t.onclick=()=>ee(o.id),$.appendChild(t)}),x.appendChild($);const v=document.createElement("div");v.style.width="100%",v.style.minWidth="0",v.style.boxSizing="border-box",x.appendChild(v);function ee(o){w=o;const t=oe();history.pushState(null,"","#/"+t+"/konjunktioner_tekstflow/"+o),$.querySelectorAll(".tf-tab-btn").forEach(i=>i.classList.remove("active"));const e=$.querySelector(`#tf-tab-${o}`);e&&e.classList.add("active"),v.innerHTML="",o==="kort"?de(v):o==="historier"?K(v):o==="trafikprop"?U(v):o==="staccato"?re(v):o==="duel"?J(v):o==="opbygning"&&I(v)}function de(o){const t=document.createElement("div");t.className="tf-stage-wrap";const e=document.createElement("div");e.className="tf-stage-header",e.innerHTML=`
            <div style="font-weight: 700; font-size: 0.88rem; color: #f8fafc;">
                Trafikcentralen: 10 centrale signaler
            </div>
            <div id="tf-filter-btns" style="display:flex;gap:0.4rem;flex-wrap:wrap;">
                <button class="filter-btn active" data-filter="all" style="padding: 0.28rem 0.65rem; font-size: 0.78rem; flex-shrink: 0;">Alle (10)</button>
                <button class="filter-btn" data-filter="sideordning" style="padding: 0.28rem 0.65rem; font-size: 0.78rem; flex-shrink: 0;">og, men</button>
                <button class="filter-btn" data-filter="aarsag" style="padding: 0.28rem 0.65rem; font-size: 0.78rem; flex-shrink: 0;">fordi, derfor, så</button>
                <button class="filter-btn" data-filter="trods" style="padding: 0.28rem 0.65rem; font-size: 0.78rem; flex-shrink: 0;">selvom, alligevel</button>
                <button class="filter-btn" data-filter="tid" style="padding: 0.28rem 0.65rem; font-size: 0.78rem; flex-shrink: 0;">da, når</button>
                <button class="filter-btn" data-filter="indhold" style="padding: 0.28rem 0.65rem; font-size: 0.78rem; flex-shrink: 0;">at</button>
            </div>
        `,t.appendChild(e);const i=document.createElement("div");i.className="tf-stage-body",i.innerHTML=`
            <img src="${me}assets/tekstens_trafik_vrimmel.jpg" alt="Naturligt trafik-vrimlebillede" class="tf-stage-img" />
        `;let l=B[0];B.forEach(r=>{const a=document.createElement("div");a.className=`tf-pin tf-pin-${r.id} ${r.id===l.id?"active":""}`,a.style.left=`${r.x}%`,a.style.top=`${r.y}%`,a.style.background=r.color,a.setAttribute("data-category",r.category),a.textContent="?",a.title=r.word,a.onclick=c=>{c.stopPropagation(),i.querySelectorAll(".tf-pin").forEach(g=>g.classList.remove("active")),a.classList.add("active"),l=r,V(s,r)},i.appendChild(a)}),t.appendChild(i),o.appendChild(t);const n=(r,a)=>a==="all"?!0:a==="sideordning"?r==="sideordning"||r==="kontrast":a==="aarsag"?r==="aarsag"||r==="virkning":r===a,d=e.querySelectorAll("#tf-filter-btns button");d.forEach(r=>{r.onclick=()=>{d.forEach(g=>g.classList.remove("active")),r.classList.add("active");const a=r.getAttribute("data-filter");i.querySelectorAll(".tf-pin").forEach(g=>{const b=g.getAttribute("data-category");g.style.display=n(b,a)?"flex":"none"});const c=B.find(g=>n(g.category,a));c&&(l=c,i.querySelectorAll(".tf-pin").forEach(g=>{g.classList.toggle("active",g.classList.contains(`tf-pin-${c.id}`))}),V(s,c))}});const s=document.createElement("div");s.id="tf-signal-inspector",o.appendChild(s),V(s,l)}function V(o,t){const e=oe(),i=ie("flow_"+t.id,e)||ie(t.id,e),l=i&&i.sentence?i.sentence:t.example_en||"",n=i&&i.meaning?i.meaning:t.desc;o.innerHTML=`
            <div class="tf-inspector">
                <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 0.5rem;">
                    <div>
                        <span style="font-size: 1.35rem; font-weight: 800; color: #ffffff;">${t.word}</span>
                        <span style="font-size: 0.88rem; color: #94a3b8; font-weight: 700; margin-left: 0.4rem;">– ${t.role}</span>
                        <div style="font-size: 0.88rem; color: #cbd5e1; margin-top: 0.1rem;">${n}</div>
                    </div>
                </div>

                <div style="background: rgba(15, 23, 42, 0.7); padding: 0.65rem 0.85rem; border-radius: 8px; border-left: 3px solid #6d3fa0; margin-bottom: 0.5rem;">
                    <div style="font-size: 1.05rem; font-weight: 700; color: #ffffff; line-height: 1.45;">
                        "${t.example}"
                    </div>
                    <div style="font-size: 0.88rem; color: #94a3b8; margin-top: 0.2rem;">
                        "${l}"
                    </div>
                </div>

                <div style="display: flex; gap: 0.3rem; flex-wrap: wrap; font-size: 0.78rem; color: #94a3b8;">
                    <span style="background: rgba(255, 255, 255, 0.08); padding: 0.15rem 0.45rem; border-radius: 4px;">EN: ${t.translations.en}</span>
                    <span style="background: rgba(255, 255, 255, 0.08); padding: 0.15rem 0.45rem; border-radius: 4px;">DE: ${t.translations.de}</span>
                    <span style="background: rgba(255, 255, 255, 0.08); padding: 0.15rem 0.45rem; border-radius: 4px;">ES: ${t.translations.es}</span>
                    <span style="background: rgba(255, 255, 255, 0.08); padding: 0.15rem 0.45rem; border-radius: 4px;">AR: ${t.translations.ar}</span>
                    <span style="background: rgba(255, 255, 255, 0.08); padding: 0.15rem 0.45rem; border-radius: 4px;">TR: ${t.translations.tr}</span>
                    <span style="background: rgba(255, 255, 255, 0.08); padding: 0.15rem 0.45rem; border-radius: 4px;">UK: ${t.translations.uk}</span>
                </div>
            </div>
        `}const E=[{id:"historie1",title:"1. Mathias på cykel",desc:"Cykelbuddet i snevejr.",text:"Mathias er cykelbud. [blank_0] det sner, er det hårdt at cykle. I dag vælter sneen ned. [blank_1] kører han forsigtigt. Han fryser om fingrene, [blank_2] han glemte sine handsker. [blank_3] det er koldt, smiler han til kunderne. Han er træt, men han fortsætter [blank_4] med pakkerne. [blank_5] klokken slog 16 i går, var cyklen flad. Mathias vidste godt, [blank_6] sikkerheden var vigtigst, [blank_7] han tændte cykellygten i mørket.",blanks:{0:{options:["Når","Da","Fordi"],answer:"Når",hint:"'Når' bruges om gentagne vaner."},1:{options:["Derfor","Fordi","Men"],answer:"Derfor",hint:"Den forsigtige kørsel er resultatet: 'Derfor'."},2:{options:["fordi","derfor","selvom"],answer:"fordi",hint:"De glemte handsker er årsagen til kulden: 'fordi'."},3:{options:["Selvom","Alligevel","Da"],answer:"Selvom",hint:"Kulden er en forhindring: 'Selvom'."},4:{options:["alligevel","selvom","fordi"],answer:"alligevel",hint:"Han fortsætter på trods: 'alligevel'."},5:{options:["Da","Når","Derfor"],answer:"Da",hint:"Én bestemt begivenhed i fortiden: 'Da'."},6:{options:["at","om","hvis"],answer:"at",hint:"Udsagn om viden i ledsætning: 'at'."},7:{options:["så","fordi","selvom"],answer:"så",hint:"Direkte handling og følge: 'så'."}}},{id:"historie2",title:"2. Anna i drivhuset",desc:"Gartneren mod frosten.",text:"Anna er gartner. Hun klipper kun græsset, [blank_0] det er tørvejr. I går regnede det hele dagen. [blank_1] hun mødte på arbejde, var alting vådt. Hun klippede ikke græs, [blank_2] jorden var for blød. [blank_3] arbejdede hun i drivhuset i stedet. [blank_4] det regnede udenfor, var der lunt i drivhuset. Hun svedte, men hun fortsatte [blank_5].",blanks:{0:{options:["når","da","derfor"],answer:"når",hint:"En fast vane i tørvejr: 'når'."},1:{options:["Da","Når","Fordi"],answer:"Da",hint:"Tidspunkt i fortiden i går: 'Da'."},2:{options:["fordi","derfor","alligevel"],answer:"fordi",hint:"Den bløde jord er årsagen: 'fordi'."},3:{options:["Derfor","Fordi","Selvom"],answer:"Derfor",hint:"Løsningen og konsekvensen: 'Derfor'."},4:{options:["Selvom","Alligevel","Da"],answer:"Selvom",hint:"Kontrasten mellem ude og inde: 'Selvom'."},5:{options:["alligevel","selvom","derfor"],answer:"alligevel",hint:"Hun fortsætter på trods: 'alligevel'."}}},{id:"historie3",title:"3. Lars på caféen",desc:"Fredag aften i byen.",text:"Lars er tjener. [blank_0] solen skinner, vil gæsterne sidde udenfor. I dag er det sommer og varmt. [blank_1] har Lars ekstra travlt. Han løber hurtigt, [blank_2] mange venter på maden. [blank_3] han har ondt i fødderne, smiler han til alle. Han tager en ekstra vagt [blank_4]. [blank_5] caféen lukkede klokken 23 i går, drak personalet en sodavand sammen.",blanks:{0:{options:["Når","Da","Derfor"],answer:"Når",hint:"Gentagen vane hver gang solen skinner: 'Når'."},1:{options:["Derfor","Fordi","Men"],answer:"Derfor",hint:"Travlheden er resultatet: 'Derfor'."},2:{options:["fordi","derfor","alligevel"],answer:"fordi",hint:"Gæsternes ventetid er grunden: 'fordi'."},3:{options:["Selvom","Alligevel","Da"],answer:"Selvom",hint:"Smerten er en forhindring han overvinder: 'Selvom'."},4:{options:["alligevel","selvom","fordi"],answer:"alligevel",hint:"Han tager vagten på trods: 'alligevel'."},5:{options:["Da","Når","Fordi"],answer:"Da",hint:"Lukketid i går var en bestemt fortidig hændelse: 'Da'."}}},{id:"historie4",title:"4. Amina til samtale",desc:"Den vigtige jobsamtale.",text:"Amina søger job. [blank_0] hun skal til en vigtig samtale, forbereder hun sig grundigt. I går morges var hun spændt. [blank_1] hun trådte ind ad døren, bankede hendes hjerte. Hun var nervøs, [blank_2] hun gerne ville gøre et godt indtryk. [blank_3] øvede hun sin præsentation en ekstra gang. [blank_4] spørgsmålene var svære, svarede hun roligt. Da samtalen sluttede, fik hun jobbet [blank_5]! Lederen sagde, [blank_6] Amina passede perfekt til teamet, [blank_7] hun fejrede nyheden med familien.",blanks:{0:{options:["Når","Da","Derfor"],answer:"Når",hint:"Hendes faste forberedelsesvane: 'Når'."},1:{options:["Da","Når","Fordi"],answer:"Da",hint:"Tidspunktet i går da hun trådte ind: 'Da'."},2:{options:["fordi","derfor","alligevel"],answer:"fordi",hint:"Ønsket om et godt indtryk er årsagen: 'fordi'."},3:{options:["Derfor","Fordi","Selvom"],answer:"Derfor",hint:"Handlingen der følger af nervøsiteten: 'Derfor'."},4:{options:["Selvom","Alligevel","Da"],answer:"Selvom",hint:"De svære spørgsmål var forhindringen: 'Selvom'."},5:{options:["med det samme","alligevel","fordi"],answer:"med det samme",hint:"Succesen kom lige efter samtalen."},6:{options:["at","om","hvorfor"],answer:"at",hint:"Udsagn fra lederen i ledsætning: 'at'."},7:{options:["så","men","da"],answer:"så",hint:"Følge og fejring: 'så'."}}}];let k=0,H={};function K(o){const t=E[k];H[k]||(H[k]={});const e=document.createElement("div");e.className="tf-story-card";const i=document.createElement("div");i.style.display="flex",i.style.gap="0.3rem",i.style.overflowX="auto",i.style.webkitOverflowScrolling="touch",i.style.scrollbarWidth="none",i.style.width="100%",i.style.minWidth="0",i.style.boxSizing="border-box",i.style.marginBottom="0.7rem",E.forEach((p,u)=>{const f=document.createElement("button");f.className="action-btn-primary",f.style.background=u===k?"#0284c7":"#334155",f.style.padding="0.3rem 0.6rem",f.style.fontSize="0.78rem",f.style.flexShrink="0",f.innerText=p.title,f.onclick=()=>{k=u,K(o)},i.appendChild(f)}),e.appendChild(i);const l=document.createElement("div");l.style.display="flex",l.style.justifyContent="space-between",l.style.alignItems="center",l.style.flexWrap="wrap",l.style.gap="0.4rem",l.style.marginBottom="0.6rem",l.innerHTML=`
            <div>
                <h2 style="margin: 0; font-size: 1.15rem; color: #f8fafc;">${t.title}</h2>
                <p style="margin: 0.1rem 0 0; color: #94a3b8; font-size: 0.82rem;">${t.desc}</p>
            </div>
        `,e.appendChild(l);const n=document.createElement("div");n.style.fontSize="1.02rem",n.style.lineHeight="1.7",n.style.color="#f8fafc",n.style.background="#0f172a",n.style.padding="0.8rem 0.95rem",n.style.borderRadius="10px",n.style.border="1px solid rgba(255, 255, 255, 0.1)",n.style.marginBottom="0.7rem",n.style.width="100%",n.style.boxSizing="border-box";const d=t.text.split(/(\[blank_\d+\])/);let s="";d.forEach(p=>{const u=p.match(/\[blank_(\d+)\]/);if(u){const f=u[1],C=t.blanks[f],W=H[k][f]||"",ce=W===C.answer;let ne="unanswered";W&&(ne=ce?"correct":"wrong"),s+=`
                    <select class="tf-select ${ne}" data-blank="${f}">
                        <option value="">${W||"..."}</option>
                        ${C.options.map(Y=>`<option value="${Y}" ${W===Y?"selected":""}>${Y}</option>`).join("")}
                    </select>
                `}else s+=`<span>${p}</span>`}),n.innerHTML=s,e.appendChild(n);const r=document.createElement("div");r.id="tf-live-feedback",r.style.display="none",r.style.padding="0.5rem 0.75rem",r.style.borderRadius="8px",r.style.marginBottom="0.7rem",r.style.fontSize="0.88rem",e.appendChild(r);const a=document.createElement("div");a.style.display="flex",a.style.justifyContent="space-between",a.style.alignItems="center",a.style.flexWrap="wrap",a.style.gap="0.5rem";const c=document.createElement("div");c.style.fontWeight="700",c.style.color="#94a3b8",c.style.fontSize="0.84rem";const g=document.createElement("button");g.className="action-btn-primary",g.style.padding="0.35rem 0.75rem",g.style.fontSize="0.82rem",g.innerText=k<E.length-1?"Næste historie ➔":"Historie 1",g.onclick=()=>{k=(k+1)%E.length,K(o)},a.appendChild(c),a.appendChild(g),e.appendChild(a);const b=n.querySelectorAll(".tf-select");function m(){const p=Object.keys(t.blanks).length;let u=0;for(let f=0;f<p;f++)H[k][f]===t.blanks[f].answer&&u++;c.innerHTML=`Fremgang: <span style="color:#4ade80; font-weight:800;">${u}</span> af ${p}`}b.forEach(p=>{p.onchange=()=>{const u=p.getAttribute("data-blank"),f=p.value,C=t.blanks[u];H[k][u]=f,f?f===C.answer?(p.className="tf-select correct",r.style.display="block",r.style.background="rgba(34, 197, 94, 0.15)",r.style.border="1px solid #22c55e",r.style.color="#4ade80",r.innerHTML=`✓ Rigtigt! "${f}" passer perfekt.`):(p.className="tf-select wrong",r.style.display="block",r.style.background="rgba(239, 68, 68, 0.15)",r.style.border="1px solid #ef4444",r.style.color="#f87171",r.innerHTML=`Prøv igen. ${C.hint}`):(p.className="tf-select unanswered",r.style.display="none"),m()}}),m(),o.appendChild(e)}const T=[{id:1,badText:"Kasper tog paraplyen med, DERFOR det regnede voldsomt.",wrongWord:"DERFOR",correctWord:"fordi",options:["fordi","derfor","men","selvom"],reason:"Regnen er årsagen: 'fordi'."},{id:2,badText:"DA jeg bliver færdig næste sommer, vil jeg rejse til Japan.",wrongWord:"DA",correctWord:"når",options:["da","når","fordi","hvis"],reason:"Fremtid kræver 'når'."},{id:3,badText:"Jeg elsker kaffe, OG jeg må ikke drikke det om aftenen.",wrongWord:"OG",correctWord:"men",options:["og","men","derfor","da"],reason:"Modsætning kræver 'men'."},{id:4,badText:"Hun cyklede på arbejde, FORDI cyklen var punkteret.",wrongWord:"FORDI",correctWord:"selvom",options:["fordi","selvom","derfor","når"],reason:"Forhindring kræver 'selvom'."},{id:5,badText:"Der var frostvejr, SELVOM tog han den tykke jakke på.",wrongWord:"SELVOM",correctWord:"derfor",options:["selvom","derfor","fordi","alligevel"],reason:"Logisk resultat: 'derfor'."},{id:6,badText:"NÅR jeg var barn i 1995, klatrede jeg i æbletræerne.",wrongWord:"NÅR",correctWord:"da",options:["når","da","derfor","fordi"],reason:"Afsluttet tid i fortiden: 'da'."},{id:7,badText:"Toget var aflyst, FORDI kom vi for sent til mødet.",wrongWord:"FORDI",correctWord:"derfor",options:["fordi","derfor","men","da"],reason:"Forsinkelsen er resultatet: 'derfor'."},{id:8,badText:"Kagen smagte godt, ALLIGEVEL bunden var lidt brændt.",wrongWord:"ALLIGEVEL",correctWord:"selvom",options:["alligevel","selvom","derfor","og"],reason:"Indleder forhindringen: 'selvom'."},{id:9,badText:"DA solen skinner, spiser vi altid frokost i haven.",wrongWord:"DA",correctWord:"når",options:["da","når","fordi","men"],reason:"Gentagen vane ('altid'): 'når'."},{id:10,badText:"Jonas taler flydende dansk, MEN han har boet her i 15 år.",wrongWord:"MEN",correctWord:"fordi",options:["men","fordi","selvom","derfor"],reason:"Forklaring og årsag: 'fordi'."},{id:11,badText:"Bussen kørte lige foran hende, FORDI tog hun en taxa for at nå frem.",wrongWord:"FORDI",correctWord:"så",options:["fordi","så","men","selvom"],reason:"Taxaturen er den direkte handling og følge: 'så'."},{id:12,badText:"Chefen lovede, HVAD han ville ringe tilbage inden klokken 15.",wrongWord:"HVAD",correctWord:"at",options:["hvad","at","om","fordi"],reason:"Udsagn og løfte i ledsætning kræver 'at'."}];let _=0,O=0;function U(o){const t=T[_],e=document.createElement("div");e.className="tf-story-card",e.innerHTML=`
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.6rem; flex-wrap: wrap; gap: 0.4rem;">
                <div>
                    <h2 style="margin: 0; color: #f8fafc; font-size: 1.15rem;">Find fejlen i sætningen</h2>
                    <p style="margin: 0.1rem 0 0; color: #94a3b8; font-size: 0.82rem;">Opgave ${_+1} af ${T.length}</p>
                </div>
                <div style="font-weight: 700; color: #4ade80; font-size: 0.88rem;">
                    Point: ${O} / ${_}
                </div>
            </div>

            <div style="background: rgba(239, 68, 68, 0.1); border: 1.5px dashed #ef4444; padding: 0.75rem 0.9rem; border-radius: 10px; margin-bottom: 0.7rem;">
                <div style="font-size: 1.1rem; font-weight: 700; color: #ffffff; line-height: 1.45;">
                    "${t.badText.replace(t.wrongWord,`<span style="background: rgba(239, 68, 68, 0.4); text-decoration: line-through; padding: 0 3px; border-radius: 4px;">${t.wrongWord}</span>`)}"
                </div>
            </div>

            <div style="font-size: 0.9rem; font-weight: 700; color: #cbd5e1; margin-bottom: 0.5rem;">
                Vælg det rigtige ord i stedet:
            </div>

            <div id="pz-options" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.45rem; margin-bottom: 0.7rem; width: 100%; box-sizing: border-box;">
                ${t.options.map(d=>`
                    <button class="action-btn-primary pz-opt-btn" data-val="${d}" style="background: #334155; justify-content: center; font-size: 0.98rem; padding: 0.55rem; width: 100%; border-radius: 8px;">
                        ${d}
                    </button>
                `).join("")}
            </div>

            <div id="pz-feedback" style="display: none; padding: 0.6rem 0.8rem; border-radius: 8px; font-size: 0.88rem; margin-bottom: 0.7rem;"></div>

            <div style="display: flex; justify-content: flex-end;">
                <button id="btn-next-puzzle" class="action-btn-primary" style="display: none; padding: 0.4rem 0.9rem; font-size: 0.85rem;">
                    ${_<T.length-1?"Næste sætning ➔":"Se resultat"}
                </button>
            </div>
        `;const i=e.querySelector("#pz-feedback"),l=e.querySelector("#btn-next-puzzle"),n=e.querySelectorAll(".pz-opt-btn");n.forEach(d=>{d.onclick=()=>{const s=d.getAttribute("data-val");n.forEach(r=>r.disabled=!0),s.toLowerCase()===t.correctWord.toLowerCase()?(O++,d.style.background="#059669",i.style.display="block",i.style.background="rgba(34, 197, 94, 0.15)",i.style.border="1px solid #22c55e",i.style.color="#4ade80",i.innerHTML=`✓ <strong>Rigtigt!</strong> "${t.correctWord}" er korrekt. ${t.reason}`):(d.style.background="#dc2626",n.forEach(r=>{r.getAttribute("data-val").toLowerCase()===t.correctWord.toLowerCase()&&(r.style.background="#059669")}),i.style.display="block",i.style.background="rgba(239, 68, 68, 0.15)",i.style.border="1px solid #ef4444",i.style.color="#f87171",i.innerHTML=`Det rigtige ord er "${t.correctWord}". ${t.reason}`),l.style.display="inline-flex"}}),l.onclick=()=>{_<T.length-1?(_++,U(o)):(e.innerHTML=`
                    <div style="text-align: center; padding: 1.2rem;">
                        <h2 style="font-size: 1.35rem; color: #4ade80; margin: 0 0 0.4rem;">Færdig!</h2>
                        <p style="font-size: 1rem; color: #cbd5e1; margin: 0 0 0.8rem;">Du fik <strong style="color:#38bdf8;">${O}</strong> ud af ${T.length} rigtige.</p>
                        <button class="action-btn-primary" id="btn-restart-prop" style="padding: 0.45rem 1rem;">Prøv igen</button>
                    </div>
                `,e.querySelector("#btn-restart-prop").onclick=()=>{_=0,O=0,U(o)})},o.appendChild(e)}const G=[{title:"Morgen på vej til job",staccatoSummary:"1. Uret ringede ikke klokken 7. 2. Mette vågnede sent. 3. Bussen kørte foran hende. 4. Hun tog en taxa for at nå frem.",staccato:["Vækkeuret ringede ikke klokken 7.","Mette vågnede først klokken 8.","Hun skyndte sig ud til bussen i regnvejr.","Bussen kørte lige foran næsen på hende.","Hun tog en taxa for at nå frem til tiden."],flowStory:"I morges ringede vækkeuret ikke klokken 7. [blank_0] vågnede Mette først klokken 8. Hun skyndte sig ud til bussen, [blank_1] det regnede voldsomt. [blank_2] hun nåede stoppestedet, kørte bussen desværre lige foran hende. [blank_3] hun tog en taxa for at nå frem.",blanks:{0:{options:["Derfor","Fordi","Men"],answer:"Derfor"},1:{options:["selvom","fordi","hvis"],answer:"selvom"},2:{options:["Da","Når","Derfor"],answer:"Da"},3:{options:["Så","Alligevel","Men"],answer:"Så"}}},{title:"Søndagsturen i skoven",staccatoSummary:"1. Det var koldt udenfor. 2. Familien tog flyverdragter på. 3. Forældrene huskede at skoven var glat. 4. Børnene legede gemmeleg. 5. De kørte hjem da solen gik ned.",staccato:["Det var koldt udenfor i søndags.","Familien tog varme flyverdragter på.","Forældrene huskede, at stierne var glatte.","De kom ud til den store skov.","Børnene legede gemmeleg, selvom kulden bed.","Solen gik ned, så de kørte hjem."],flowStory:"Det var koldt udenfor i søndags. [blank_0] tog familien varme flyverdragter på. Forældrene huskede, [blank_1] stierne i skoven var glatte. [blank_2] de kom frem til skoven, legede børnene gemmeleg, [blank_3] kulden bed i kinderne. Solen gik hurtigt ned, [blank_4] de kørte glade hjem.",blanks:{0:{options:["Derfor","Fordi","Men"],answer:"Derfor"},1:{options:["at","om","hvis"],answer:"at"},2:{options:["Da","Når","Selvom"],answer:"Da"},3:{options:["selvom","fordi","hvis"],answer:"selvom"},4:{options:["så","men","da"],answer:"så"}}},{title:"Aftensmad og lektielæsning",staccatoSummary:"1. Sofie kom træt hjem. 2. Hun fortalte sin far om lektierne. 3. De spiste aftensmad tidligt. 4. Hun kunne få god tid.",staccato:["Sofie kom træt hjem fra skole.","Hun fortalte sin far noget.","Hun havde mange lektier for til i morgen.","De spiste aftensmad tidligt.","Hun fik god tid til matematikken."],flowStory:"Sofie kom træt hjem fra skole i dag. Hun fortalte sin far, [blank_0] hun havde mange lektier for til i morgen. [blank_1] hun satte sig til bordet, var maden allerede færdig. De spiste aftensmad tidligt, [blank_2] hun kunne få god tid til lektierne, [blank_3] matematikken var ret svær.",blanks:{0:{options:["at","så","om"],answer:"at"},1:{options:["Da","Hvis","Fordi"],answer:"Da"},2:{options:["så","men","da"],answer:"så"},3:{options:["fordi","selvom","hvis"],answer:"fordi"}}},{title:"Et uventet opkald fra mekanikeren",staccatoSummary:"1. Peter håbede bilen blev klar. 2. Mekanikeren ringede. 3. Reservedelen var forsinket. 4. Peter måtte tage toget.",staccato:["Peter håbede bilen snart blev klar.","Mekanikeren ringede over middag.","Reservedelen var desværre forsinket.","Peter tog toget på arbejde resten af ugen."],flowStory:"Peter håbede inderligt, [blank_0] bilen snart blev klar til syn. [blank_1] mekanikeren ringede over middag, forklarede han, [blank_2] reservedelen desværre var forsinket. [blank_3] Peter måtte tage toget på arbejde resten af ugen.",blanks:{0:{options:["at","hvis","når"],answer:"at"},1:{options:["Da","Fordi","Selvom"],answer:"Da"},2:{options:["at","så","om"],answer:"at"},3:{options:["Så","Men","Fordi"],answer:"Så"}}},{title:"Jobsamtalen i kantinen",staccatoSummary:"1. Hassan var nervøs før samtalen. 2. Han vidste han havde erfaring. 3. Chefen var imponeret. 4. Hassan fik jobbet.",staccato:["Hassan var lidt nervøs før samtalen.","Han vidste han havde gode erfaringer.","Køkkenchefen hørte om hans erfaring.","Hassan fik tilbudt stillingen straks."],flowStory:"Hassan var lidt nervøs før samtalen, [blank_0] han vidste godt, [blank_1] han havde gode erfaringer fra et storkøkken. [blank_2] chefen hørte om hans erfaring, blev hun meget imponeret. [blank_3] Hassan fik tilbudt stillingen med det samme!",blanks:{0:{options:["men","så","da"],answer:"men"},1:{options:["at","om","hvis"],answer:"at"},2:{options:["Da","Hvis","Fordi"],answer:"Da"},3:{options:["Så","Selvom","Fordi"],answer:"Så"}}}];let h=0,A={};function re(o){const t=G[h];A[h]||(A[h]={});const e=document.createElement("div");e.className="tf-story-card",e.innerHTML=`
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.6rem; flex-wrap: wrap; gap: 0.4rem;">
                <div>
                    <h2 style="margin: 0; color: #f8fafc; font-size: 1.15rem;">Fra staccato til flydende flow</h2>
                    <p style="margin: 0.1rem 0 0; color: #94a3b8; font-size: 0.82rem;">Forbind sætningerne med de rette bindeord</p>
                </div>
                <div style="display: flex; gap: 0.3rem;">
                    ${G.map((a,c)=>`
                        <button class="action-btn-primary" id="btn-stac-${c}" style="background: ${c===h?"#0284c7":"#334155"}; padding: 0.3rem 0.6rem; font-size: 0.78rem;">
                            Tekst ${c+1}
                        </button>
                    `).join("")}
                </div>
            </div>

            <!-- Kompakt sammenligning: Uden bindeord øverst -->
            <div style="background: rgba(239, 68, 68, 0.08); border: 1px solid rgba(239, 68, 68, 0.2); border-radius: 8px; padding: 0.55rem 0.75rem; margin-bottom: 0.6rem;">
                <div style="margin-bottom: 0.25rem;">
                    <span style="font-weight: 700; font-size: 0.8rem; color: #f87171;">Uden bindeord (hakkende):</span>
                </div>
                <div style="color: #cbd5e1; font-size: 0.88rem; line-height: 1.45;">
                    ${t.staccatoSummary}
                </div>
            </div>

            <!-- Med bindeord: Den interaktive opgave -->
            <div style="background: rgba(16, 185, 129, 0.08); border: 1px solid rgba(16, 185, 129, 0.25); border-radius: 8px; padding: 0.75rem 0.85rem; margin-bottom: 0.6rem;">
                <div style="margin-bottom: 0.4rem;">
                    <span style="font-weight: 700; font-size: 0.82rem; color: #4ade80;">Med bindeord (flydende sprog):</span>
                </div>
                <div id="stac-flow-text" style="font-size: 1.02rem; line-height: 1.75; color: #ffffff;">
                </div>
            </div>

            <div id="stac-status-banner" style="background: #0f172a; border: 1px solid rgba(255, 255, 255, 0.1); padding: 0.5rem 0.75rem; border-radius: 8px; font-weight: 700; color: #cbd5e1; font-size: 0.84rem;"></div>
        `;const i=e.querySelector("#stac-flow-text"),l=t.flowStory.split(/(\[blank_\d+\])/);let n="";l.forEach(a=>{const c=a.match(/\[blank_(\d+)\]/);if(c){const g=c[1],b=t.blanks[g],m=A[h][g]||"",p=m===b.answer;let u="unanswered";m&&(u=p?"correct":"wrong"),n+=`
                    <select class="tf-select ${u}" data-blank="${g}">
                        <option value="">${m||"..."}</option>
                        ${b.options.map(f=>`<option value="${f}" ${m===f?"selected":""}>${f}</option>`).join("")}
                    </select>
                `}else n+=`<span>${a}</span>`}),i.innerHTML=n,G.forEach((a,c)=>{e.querySelector(`#btn-stac-${c}`).onclick=()=>{h=c,re(o)}});const d=i.querySelectorAll(".tf-select"),s=e.querySelector("#stac-status-banner");function r(){const a=Object.keys(t.blanks).length;let c=0;for(let g=0;g<a;g++)A[h][g]===t.blanks[g].answer&&c++;c===a?s.innerHTML='✓ <strong style="color:#4ade80;">Perfekt!</strong> Sætningen flyder naturligt.':s.innerHTML=`Fremgang: <span style="color:#38bdf8;">${c}</span> af ${a} korrekt.`}d.forEach(a=>{a.onchange=()=>{const c=a.getAttribute("data-blank"),g=a.value,b=t.blanks[c];A[h][c]=g,g?g===b.answer?a.className="tf-select correct":a.className="tf-select wrong":a.className="tf-select unanswered",r()}}),r(),o.appendChild(e)}const N=[{q:"Jeg spiser frokost, ____ jeg er sulten.",pair:["fordi","derfor"],ans:"fordi",expl:"Sulten er årsagen: 'fordi'."},{q:"Jeg var meget sulten. ____ spiste jeg en pizza.",pair:["Fordi","Derfor"],ans:"Derfor",expl:"Pizzaen er resultatet: 'Derfor'."},{q:"____ jeg boede i Spanien i 2018, talte jeg spansk.",pair:["Da","Når"],ans:"Da",expl:"Enkeltstående tid i fortiden: 'Da'."},{q:"____ det bliver sommer, skal vi på ferie.",pair:["Da","Når"],ans:"Når",expl:"Fremtid kræver altid 'Når'."},{q:"____ det regnede kraftigt, løb hun en tur.",pair:["Selvom","Alligevel"],ans:"Selvom",expl:"Indleder forhindringen: 'Selvom'."},{q:"Det regnede kraftigt, men hun løb ____ en tur.",pair:["selvom","alligevel"],ans:"alligevel",expl:"Handling på trods: 'alligevel'."},{q:"Han ville gerne med, ____ han havde ikke råd.",pair:["og","men"],ans:"men",expl:"Kontrast og modsætning: 'men'."},{q:"Hun købte en kjole, ____ hun købte også sko.",pair:["og","men"],ans:"og",expl:"Tilføjer information: 'og'."},{q:"____ vækkeuret ringer, vågner jeg med det samme.",pair:["Da","Når"],ans:"Når",expl:"Gentagen hverdagsrutine: 'Når'."},{q:"Han var syg. ____ gik han glip af festen.",pair:["Fordi","Derfor"],ans:"Derfor",expl:"Resultatet af sygdommen: 'Derfor'."},{q:"Han bestod, ____ han havde læst grundigt.",pair:["fordi","derfor"],ans:"fordi",expl:"Læsningen var årsagen: 'fordi'."},{q:"____ jeg var barn, troede jeg på julemanden.",pair:["Da","Når"],ans:"Da",expl:"Afsluttet tid i fortiden: 'Da'."},{q:"Det regnede kraftigt, ____ hun tog en taxa for at nå frem.",pair:["så","fordi"],ans:"så",expl:"Handling og konsekvens: 'så' ('fordi' ville give grunden til regnen)."},{q:"Hun tog en taxa, ____ det regnede kraftigt.",pair:["fordi","så"],ans:"fordi",expl:"Årsagen til taxaturen: 'fordi'."},{q:"Lars forklarede læreren, ____ han havde glemt sin bog.",pair:["at","om"],ans:"at",expl:"Udsagn om en faktisk hændelse: 'at'."},{q:"Læreren spurgte Lars, ____ han havde husket sine lektier.",pair:["om","at"],ans:"om",expl:"Spørgsmål med ja/nej-valg: 'om' ('at' bruges til konstateringer)."},{q:"Køkkenet manglede brød, ____ Hassan løb hen til bageren.",pair:["så","derfor"],ans:"så",expl:"Forbinder sætninger uden omvendt ordstilling ('så Hassan løb...')."}];let S=0,q=0;function J(o){const t=N[S],e=document.createElement("div");e.className="tf-story-card",e.innerHTML=`
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.6rem; flex-wrap: wrap; gap: 0.4rem;">
                <div>
                    <h2 style="margin: 0; color: #f8fafc; font-size: 1.15rem;">Vælg det rigtige ord</h2>
                    <p style="margin: 0.1rem 0 0; color: #94a3b8; font-size: 0.82rem;">Spørgsmål ${S+1} af ${N.length}</p>
                </div>
                <div style="font-weight: 700; color: #4ade80; font-size: 0.88rem;">
                    Score: ${q} / ${S}
                </div>
            </div>

            <div style="background: #0f172a; border: 1px solid rgba(255, 255, 255, 0.12); border-radius: 10px; padding: 0.75rem 0.9rem; margin-bottom: 0.75rem; text-align: center;">
                <div style="font-size: 1.1rem; font-weight: 700; color: #f8fafc; line-height: 1.5;">
                    "${t.q.replace("____",'<span style="background: rgba(56, 189, 248, 0.2); border-bottom: 2px solid #38bdf8; padding: 0.1rem 0.6rem; border-radius: 4px; color:#38bdf8;">?</span>')}"
                </div>
            </div>

            <div style="display: flex; justify-content: center; gap: 0.6rem; margin-bottom: 0.75rem; width: 100%; box-sizing: border-box;">
                ${t.pair.map(d=>`
                    <button class="action-btn-primary duel-btn" data-opt="${d}" style="font-size: 1rem; padding: 0.6rem 1.2rem; border-radius: 8px; background: #334155; flex: 1; max-width: 160px; justify-content: center;">
                        ${d}
                    </button>
                `).join("")}
            </div>

            <div id="duel-feedback" style="display: none; padding: 0.55rem 0.75rem; border-radius: 8px; font-size: 0.88rem; margin-bottom: 0.75rem; text-align: center;"></div>

            <div style="display: flex; justify-content: center;">
                <button id="btn-next-duel" class="action-btn-primary" style="display: none; padding: 0.4rem 1.1rem; font-size: 0.85rem;">
                    ${S<N.length-1?"Næste spørgsmål ➔":"Se resultat"}
                </button>
            </div>
        `;const i=e.querySelector("#duel-feedback"),l=e.querySelector("#btn-next-duel"),n=e.querySelectorAll(".duel-btn");n.forEach(d=>{d.onclick=()=>{const s=d.getAttribute("data-opt");n.forEach(r=>r.disabled=!0),s.toLowerCase()===t.ans.toLowerCase()?(q++,d.style.background="#059669",i.style.display="block",i.style.background="rgba(34, 197, 94, 0.15)",i.style.border="1px solid #22c55e",i.style.color="#4ade80",i.innerHTML=`✓ <strong>Rigtigt!</strong> "${t.ans}" er korrekt. ${t.expl}`):(d.style.background="#dc2626",n.forEach(r=>{r.getAttribute("data-opt").toLowerCase()===t.ans.toLowerCase()&&(r.style.background="#059669")}),i.style.display="block",i.style.background="rgba(239, 68, 68, 0.15)",i.style.border="1px solid #ef4444",i.style.color="#f87171",i.innerHTML=`Det rigtige ord er "${t.ans}". ${t.expl}`),l.style.display="inline-flex"}}),l.onclick=()=>{S<N.length-1?(S++,J(o)):(e.innerHTML=`
                    <div style="text-align: center; padding: 1.2rem;">
                        <h2 style="font-size: 1.35rem; color: #4ade80; margin: 0 0 0.4rem;">Duellen er fuldført!</h2>
                        <p style="font-size: 1rem; color: #cbd5e1; margin: 0 0 0.8rem;">Du fik <strong style="color:#38bdf8;">${q}</strong> ud af ${N.length} rigtige.</p>
                        <button class="action-btn-primary" id="btn-restart-duel" style="padding: 0.45rem 1rem;">Prøv igen</button>
                    </div>
                `,e.querySelector("#btn-restart-duel").onclick=()=>{S=0,q=0,J(o)})},o.appendChild(e)}const L=[{id:"spare_penge",title:"1. Spare penge",topic:"Svar på din e-mail – om at spare penge",data:[{id:1,text:"Emne: Svar på din e-mail – om at spare penge",category:"indledning",color:"#38bdf8",catName:"Hilsen & indledning",preview:"Emne: Svar på din e-mail – om at spare penge",connector:"Emne",roleDesc:"Præsenterer e-mailens emne direkte."},{id:2,text:"Hej Carl. Tak for din e-mail! Det var virkelig hyggeligt at høre fra dig igen.",category:"indledning",color:"#38bdf8",catName:"Hilsen & indledning",preview:"Hej Carl. Tak for din e-mail!...",connector:"Hilsen",roleDesc:"Skaber venlig kontakt til modtageren."},{id:3,text:"Du spørger, hvordan jeg lever billigt i hverdagen.",category:"indledning",color:"#38bdf8",catName:"Hilsen & indledning",preview:"Du spørger, hvordan jeg lever billigt...",connector:"Refererende indledning",roleDesc:"Refererer til spørgsmålet og slår emnet fast."},{id:4,text:"For det første køber jeg næsten altid ind i discountbutikker, og jeg kigger altid efter gule tilbudsmærker.",category:"handlinger",color:"#22c55e",catName:'Svar på "HVORDAN" (Handlinger)',preview:"For det første køber jeg næsten altid ind...",connector:"For det første ... og",roleDesc:"Første praktiske handling (opremsende bindeled)."},{id:5,text:"Derudover laver jeg store portioner mad til flere dage, så jeg undgår madspild og sparer tid.",category:"handlinger",color:"#22c55e",catName:'Svar på "HVORDAN" (Handlinger)',preview:"Derudover laver jeg store portioner mad...",connector:"Derudover ... så",roleDesc:"Næste praktiske handling med konsekvens (så)."},{id:6,text:"Mange tror, at det er kedeligt at spare, men for mig giver det en stor frihed.",category:"argumenter",color:"#f97316",catName:'Svar på "HVORFOR" (Argumenter)',preview:"Mange tror, at det er kedeligt..., men...",connector:"Mange tror, at ... men",roleDesc:"Skifter til argumenter via kontrast (men)."},{id:7,text:"Fordi mine faste udgifter er lave, behøver jeg nemlig ikke at arbejde over.",category:"argumenter",color:"#f97316",catName:'Svar på "HVORFOR" (Argumenter)',preview:"Fordi mine faste udgifter er lave...",connector:"Fordi ... nemlig",roleDesc:"Begrundelse bag friheden (fordi + ledsætning)."},{id:8,text:"Derfor har jeg mere tid til mine børn og mine fritidsinteresser.",category:"argumenter",color:"#f97316",catName:'Svar på "HVORFOR" (Argumenter)',preview:"Derfor har jeg mere tid til mine børn...",connector:"Derfor",roleDesc:"Konkluderende konsekvens (derfor + V2)."},{id:9,text:"Hvad med dig? Har du nogle gode sparetip? Mange hilsner Jens",category:"afslutning",color:"#a855f7",catName:"Afslutning & modspørgsmål",preview:"Hvad med dig? Har du nogle gode sparetip?...",connector:"Modspørgsmål & hilsen",roleDesc:"Sender bolden tilbage til modtageren og runder af."}],categories:[{id:"indledning",label:"Blå: Hilsen & indledning",color:"#38bdf8",desc:"Skaber kontakt og præsenterer emnet",strips:[1,2,3]},{id:"handlinger",label:'Grøn: Svar på "HVORDAN"',color:"#22c55e",desc:"Praktiske handlinger (discount, madspild)",strips:[4,5]},{id:"argumenter",label:'Orange: Svar på "HVORFOR"',color:"#f97316",desc:"Argumenter og begrundelser (frihed, tid)",strips:[6,7,8]},{id:"afslutning",label:"Lilla: Afslutning & modspørgsmål",color:"#a855f7",desc:"Sender bolden tilbage og runder af",strips:[9]}]},{id:"boernehave",title:"2. Nyt job i børnehaven",topic:"Svar på din e-mail – om mit nye arbejde i en børnehave",data:[{id:1,text:"Hej Emma. Tak for din e-mail. Det var dejligt at høre fra dig!",category:"indledning",color:"#38bdf8",catName:"Hilsen & indledning",preview:"Hej Emma. Tak for din e-mail...",connector:"Hilsen & tak",roleDesc:"Skaber venlig kontakt til modtageren."},{id:2,text:"Du spørger om mit nye arbejde. Jeg er startet som medhjælper i en børnehave. Børnene er søde, og arbejdet er godt.",category:"indledning",color:"#38bdf8",catName:"Hilsen & indledning",preview:"Du spørger om mit nye arbejde...",connector:"Refererende indledning",roleDesc:"Refererer til spørgsmålet og introducerer det nye job."},{id:3,text:"For det første kan jeg godt lide at lege med børnene i gården.",category:"handlinger",color:"#22c55e",catName:'Svar på "HVORDAN" (Det positive job)',preview:"For det første kan jeg godt lide...",connector:"For det første",roleDesc:"Første positive handling i hverdagen."},{id:4,text:"For det andet har jeg besluttet at lære alle deres navne, fordi det er nemt og praktisk.",category:"handlinger",color:"#22c55e",catName:'Svar på "HVORDAN" (Det positive job)',preview:"For det andet har jeg besluttet...",connector:"For det andet ... fordi",roleDesc:"Anden positive handling med begrundelse (fordi)."},{id:5,text:"Du spørger også, hvorfor arbejdet somme tider er hårdt og stressende. Det er mest, fordi der ofte er meget larm i børnehaven.",category:"argumenter",color:"#f97316",catName:'Svar på "HVORFOR" (Udfordringer & begrundelser)',preview:"Du spørger også, hvorfor arbejdet...",connector:"Du spørger også ... fordi",roleDesc:"Skifter til udfordringer og angiver den første årsag (larm)."},{id:6,text:"Når mange børn græder på samme tid, kan det være svært at være helt rolig.",category:"argumenter",color:"#f97316",catName:'Svar på "HVORFOR" (Udfordringer & begrundelser)',preview:"Når mange børn græder på samme tid...",connector:"Når ... (inversion: kan det)",roleDesc:"Uddyber årsagen med betingelse (når) og inversion."},{id:7,text:"Desuden mener jeg, at vi ikke altid har nok voksne på arbejdet, når en kollega er syg. Så skal vi arbejde meget hurtigt.",category:"argumenter",color:"#f97316",catName:'Svar på "HVORFOR" (Udfordringer & begrundelser)',preview:"Desuden mener jeg, at vi ikke...",connector:"Desuden ... at ... Så",roleDesc:"Tilføjer nyt argument med holdning (at) og konsekvens (Så)."},{id:8,text:"Alligevel er jeg glad for at arbejde der, fordi det er et godt job.",category:"argumenter",color:"#f97316",catName:'Svar på "HVORFOR" (Udfordringer & begrundelser)',preview:"Alligevel er jeg glad for at arbejde der...",connector:"Alligevel ... fordi",roleDesc:"Gennembrud: Trods udfordringerne opretholdes glæden."},{id:9,text:"Hvordan går det med dig? Lad os snart drikke en kop kaffe sammen! De bedste hilsner",category:"afslutning",color:"#a855f7",catName:"Afslutning & modspørgsmål",preview:"Hvordan går det med dig? Lad os snart...",connector:"Modspørgsmål & afsked",roleDesc:"Sender bolden tilbage til modtageren og runder e-mailen af."}],categories:[{id:"indledning",label:"Blå: Hilsen & indledning",color:"#38bdf8",desc:"Skaber kontakt og præsenterer emnet",strips:[1,2]},{id:"handlinger",label:'Grøn: Svar på "HVORDAN"',color:"#22c55e",desc:"Det positive ved jobbet: lege, lære navne",strips:[3,4]},{id:"argumenter",label:'Orange: Svar på "HVORFOR"',color:"#f97316",desc:"Udfordringer & begrundelser: larm, sygdom, alligevel glad",strips:[5,6,7,8]},{id:"afslutning",label:"Lilla: Afslutning & modspørgsmål",color:"#a855f7",desc:"Sender bolden tilbage: kaffe og hilsen",strips:[9]}]}];let z="spare_penge",D="model_a",R=!1,F="anatomi";const le={spare_penge:{userOrder:[4,2,8,1,7,3,9,5,6].map(o=>L[0].data.find(t=>t.id===o)),selectedIdx:null,checked:!1,userCatSelections:{},userCatChecked:!1},boernehave:{userOrder:[5,2,7,1,8,3,9,4,6].map(o=>L[1].data.find(t=>t.id===o)),selectedIdx:null,checked:!1,userCatSelections:{},userCatChecked:!1}};function I(o){o.innerHTML="";const t=document.createElement("div");t.style.width="100%",t.style.boxSizing="border-box";const e=L.find(s=>s.id===z)||L[0],i=le[z],l=document.createElement("div");l.className="no-print",l.style.cssText="display: flex; gap: 0.4rem; align-items: center; margin-bottom: 0.65rem; flex-wrap: wrap; background: #0f172a; padding: 0.4rem 0.6rem; border-radius: 10px; border: 1px solid rgba(255, 255, 255, 0.08);",l.innerHTML=`
            <span style="font-size: 0.78rem; font-weight: 700; color: #94a3b8; margin-right: 0.2rem;">Vælg tekst:</span>
            ${L.map(s=>`
                <button class="opbygning-subnav-btn ${z===s.id?"active":""}" data-ex="${s.id}" style="${z===s.id?"background: #059669; border-color: #10b981; color: white;":""}">
                    ${s.title}
                </button>
            `).join("")}
        `,l.querySelectorAll(".opbygning-subnav-btn").forEach(s=>{s.onclick=()=>{const r=s.getAttribute("data-ex");r!==z&&(z=r,I(o))}}),t.appendChild(l);const n=document.createElement("div");n.className="opbygning-subnav no-print",n.innerHTML=`
            <button class="opbygning-subnav-btn ${D==="model_a"?"active":""}" data-sub="model_a">
                Model A: Puslespil
            </button>
            <button class="opbygning-subnav-btn ${D==="model_b"?"active":""}" data-sub="model_b">
                Model B: Byggeklodser
            </button>
            <button class="opbygning-subnav-btn ${D==="klippeark"?"active":""}" data-sub="klippeark">
                Klippeark (Print)
            </button>
        `,n.querySelectorAll(".opbygning-subnav-btn").forEach(s=>{s.onclick=()=>{D=s.getAttribute("data-sub"),I(o)}}),t.appendChild(n);const d=document.createElement("div");d.style.width="100%",d.style.boxSizing="border-box",t.appendChild(d),D==="model_a"?te(d,e,i,o):D==="model_b"?X(d,e,i):ge(d,e),o.appendChild(t)}function te(o,t,e,i){o.innerHTML=`
            <div style="background: #1e293b; border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 12px; padding: 0.85rem; margin-bottom: 0.75rem;">
                <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 0.45rem;">
                    <div>
                        <h2 style="font-size: 1.15rem; font-weight: 800; color: #f8fafc; margin: 0;">
                            Model A: Puslespil – ${t.title}
                        </h2>
                        <p style="margin: 0.15rem 0 0; color: #94a3b8; font-size: 0.82rem;">
                            Genskab e-mailens logiske rækkefølge. Brug <strong>▲ / ▼</strong> eller tryk på to strimler for at bytte plads.
                        </p>
                    </div>
                    <button id="btn-toggle-compact" class="opbygning-subnav-btn" style="padding: 0.25rem 0.6rem; font-size: 0.78rem;">
                        ${R?"Fuld tekst":"Kompakt overblik"}
                    </button>
                </div>
            </div>

            <div id="opbygning-strips-list" style="margin-bottom: 0.75rem;"></div>

            <div id="opbygning-feedback-box" style="display: none; padding: 0.75rem 0.9rem; border-radius: 10px; margin-bottom: 0.75rem; text-align: center;"></div>

            <div style="display: flex; gap: 0.4rem; flex-wrap: wrap; justify-content: center;">
                <button id="btn-check-order" class="action-btn-primary" style="padding: 0.5rem 1.1rem; font-size: 0.9rem;">
                    ✓ Tjek rækkefølge
                </button>
                <button id="btn-shuffle-order" class="opbygning-subnav-btn" style="padding: 0.5rem 0.9rem; font-size: 0.86rem;">
                    Bland igen
                </button>
                <button id="btn-show-solution" class="opbygning-subnav-btn" style="padding: 0.5rem 0.9rem; font-size: 0.86rem;">
                    Se facit
                </button>
            </div>
        `,o.querySelector("#btn-toggle-compact").onclick=()=>{R=!R,te(o,t,e,i)};const l=o.querySelector("#opbygning-strips-list"),n=o.querySelector("#opbygning-feedback-box");function d(){l.innerHTML="",e.userOrder.forEach((s,r)=>{const a=e.checked&&s.id===r+1,c=e.checked&&s.id!==r+1,g=e.selectedIdx===r,b=document.createElement("div");b.className=`opbygning-card ${g?"selected":""} ${a?"is-correct":""} ${c?"is-wrong":""}`,b.style.cursor="pointer";let m="";g?m='<span style="background: #0284c7; color: white; padding: 0.1rem 0.45rem; border-radius: 4px; font-size: 0.72rem; font-weight: 700;">Valgt – tryk på en anden for at bytte</span>':a?m='<span style="background: rgba(34, 197, 94, 0.2); color: #4ade80; padding: 0.1rem 0.45rem; border-radius: 4px; font-size: 0.72rem; font-weight: 700;">✓ Rigtig plads</span>':c&&(m='<span style="background: rgba(245, 158, 11, 0.2); color: #fbbf24; padding: 0.1rem 0.45rem; border-radius: 4px; font-size: 0.72rem; font-weight: 700;">Flyt denne</span>'),R?b.innerHTML=`
                        <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.4rem;">
                            <div style="display: flex; align-items: center; gap: 0.5rem; flex: 1; min-width: 0;">
                                <span style="background: #334155; color: #f8fafc; font-weight: 800; font-size: 0.78rem; padding: 0.2rem 0.45rem; border-radius: 6px; flex-shrink: 0;">
                                    #${r+1}
                                </span>
                                <div style="min-width: 0; flex: 1;">
                                    <div style="font-weight: 700; color: #f8fafc; font-size: 0.88rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                                        ${s.preview}
                                    </div>
                                    <div style="display: flex; align-items: center; gap: 0.35rem; margin-top: 0.1rem;">
                                        <span style="font-size: 0.72rem; color: #38bdf8; font-weight: 700;">${s.connector}</span>
                                        ${m}
                                    </div>
                                </div>
                            </div>
                            <div style="display: flex; gap: 0.25rem; flex-shrink: 0;" onclick="event.stopPropagation();">
                                <button class="opbygning-arrow-btn btn-up" ${r===0?"disabled":""} title="Flyt op">▲</button>
                                <button class="opbygning-arrow-btn btn-down" ${r===e.userOrder.length-1?"disabled":""} title="Flyt ned">▼</button>
                            </div>
                        </div>
                    `:b.innerHTML=`
                        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 0.5rem;">
                            <div style="flex: 1; min-width: 0;">
                                <div style="display: flex; align-items: center; gap: 0.4rem; margin-bottom: 0.3rem;">
                                    <span style="background: #334155; color: #f8fafc; font-weight: 800; font-size: 0.78rem; padding: 0.15rem 0.45rem; border-radius: 6px;">
                                        Plads #${r+1}
                                    </span>
                                    <span style="background: rgba(56, 189, 248, 0.15); color: #38bdf8; font-size: 0.72rem; font-weight: 700; padding: 0.15rem 0.45rem; border-radius: 4px;">
                                        ${s.connector}
                                    </span>
                                    ${m}
                                </div>
                                <div style="color: #f8fafc; font-size: 0.94rem; line-height: 1.45; font-weight: 500;">
                                    ${s.text}
                                </div>
                            </div>
                            <div style="display: flex; flex-direction: column; gap: 0.25rem; flex-shrink: 0;" onclick="event.stopPropagation();">
                                <button class="opbygning-arrow-btn btn-up" ${r===0?"disabled":""} title="Flyt op">▲</button>
                                <button class="opbygning-arrow-btn btn-down" ${r===e.userOrder.length-1?"disabled":""} title="Flyt ned">▼</button>
                            </div>
                        </div>
                    `,b.onclick=()=>{if(e.selectedIdx===null)e.selectedIdx=r;else if(e.selectedIdx===r)e.selectedIdx=null;else{const p=e.userOrder[e.selectedIdx];e.userOrder[e.selectedIdx]=e.userOrder[r],e.userOrder[r]=p,e.selectedIdx=null,e.checked=!1,n.style.display="none"}d()},b.querySelector(".btn-up").onclick=p=>{if(p.stopPropagation(),r>0){const u=e.userOrder[r-1];e.userOrder[r-1]=e.userOrder[r],e.userOrder[r]=u,e.selectedIdx=null,e.checked=!1,n.style.display="none",d()}},b.querySelector(".btn-down").onclick=p=>{if(p.stopPropagation(),r<e.userOrder.length-1){const u=e.userOrder[r+1];e.userOrder[r+1]=e.userOrder[r],e.userOrder[r]=u,e.selectedIdx=null,e.checked=!1,n.style.display="none",d()}},l.appendChild(b)})}d(),o.querySelector("#btn-check-order").onclick=()=>{e.checked=!0,e.selectedIdx=null;let s=0;e.userOrder.forEach((r,a)=>{r.id===a+1&&s++}),n.style.display="block",s===9?(n.style.background="rgba(34, 197, 94, 0.15)",n.style.border="1.5px solid #22c55e",n.style.color="#4ade80",n.innerHTML=`
                    <div style="font-size: 1.15rem; font-weight: 800; margin-bottom: 0.3rem;">Perfekt klaret!</div>
                    <div style="font-size: 0.88rem; color: #f8fafc; margin-bottom: 0.6rem;">
                        Alle 9 strimler står i den logiske rækkefølge. Tekstflowet hænger nu fuldstændigt sammen.
                    </div>
                    <div style="display: flex; gap: 0.4rem; justify-content: center; flex-wrap: wrap;">
                        <button id="btn-go-model-b" class="action-btn-primary" style="background: #8b5cf6; padding: 0.35rem 0.8rem; font-size: 0.82rem;">
                            Se byggeklodserne (Model B) ➔
                        </button>
                    </div>
                `,n.querySelector("#btn-go-model-b").onclick=()=>{D="model_b",I(i)}):(n.style.background="rgba(245, 158, 11, 0.12)",n.style.border="1.5px solid #f59e0b",n.style.color="#fbbf24",n.innerHTML=`
                    <div style="font-weight: 700; font-size: 0.95rem;">
                        ${s} af 9 strimler er på rette plads.
                    </div>
                    <div style="font-size: 0.82rem; color: #cbd5e1; margin-top: 0.2rem;">
                        Kig efter brobyggerne og logiske overgange, og prøv igen.
                    </div>
                `),d()},o.querySelector("#btn-shuffle-order").onclick=()=>{e.checked=!1,e.selectedIdx=null,n.style.display="none",e.userOrder=[...t.data].sort(()=>Math.random()-.5),d()},o.querySelector("#btn-show-solution").onclick=()=>{e.checked=!0,e.selectedIdx=null,e.userOrder=[...t.data],n.style.display="block",n.style.background="rgba(56, 189, 248, 0.15)",n.style.border="1.5px solid #38bdf8",n.style.color="#38bdf8",n.innerHTML=`
                <div style="font-weight: 700; font-size: 0.92rem;">Facit vist: Logisk tekstflow</div>
                <div style="font-size: 0.82rem; color: #cbd5e1; margin-top: 0.2rem;">
                    Hilsen ➔ Handlinger (Hvordan) ➔ Argumenter (Hvorfor) ➔ Afslutning.
                </div>
            `,d()}}function X(o,t,e,i){o.innerHTML=`
            <div style="background: #1e293b; border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 12px; padding: 0.85rem; margin-bottom: 0.75rem;">
                <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 0.45rem;">
                    <div>
                        <h2 style="font-size: 1.15rem; font-weight: 800; color: #f8fafc; margin: 0;">
                            Model B: Byggeklodser – ${t.title}
                        </h2>
                        <p style="margin: 0.15rem 0 0; color: #94a3b8; font-size: 0.82rem;">
                            En stærk tekst er bygget af 4 funktioner: Indledning ➔ Handlinger ➔ Argumenter ➔ Afslutning.
                        </p>
                    </div>
                    <div style="display: flex; gap: 0.3rem;">
                        <button id="btn-mode-anatomi" class="opbygning-subnav-btn ${F==="anatomi"?"active":""}">
                            Tekstens anatomi
                        </button>
                        <button id="btn-mode-traening" class="opbygning-subnav-btn ${F==="traening"?"active":""}">
                            Farvelæg selv
                        </button>
                    </div>
                </div>
            </div>

            <div id="byggeklods-content"></div>
        `,o.querySelector("#btn-mode-anatomi").onclick=()=>{F="anatomi",X(o,t,e)},o.querySelector("#btn-mode-traening").onclick=()=>{F="traening",X(o,t,e)};const l=o.querySelector("#byggeklods-content");if(F==="anatomi")l.innerHTML=`
                ${t.categories.map(n=>{const d=t.data.filter(s=>n.strips.includes(s.id));return`
                        <div class="byggeklods-block" style="border-left-color: ${n.color};">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.45rem;">
                                <div>
                                    <span style="font-weight: 800; color: ${n.color}; font-size: 0.95rem;">${n.label}</span>
                                    <span style="color: #94a3b8; font-size: 0.8rem; margin-left: 0.35rem;">(${n.desc})</span>
                                </div>
                            </div>
                            <div style="display: flex; flex-direction: column; gap: 0.4rem;">
                                ${d.map(s=>`
                                    <div style="background: rgba(15, 23, 42, 0.6); padding: 0.5rem 0.65rem; border-radius: 8px;">
                                        <div style="display: flex; align-items: center; gap: 0.3rem; margin-bottom: 0.2rem;">
                                            <span style="font-size: 0.72rem; color: #94a3b8; font-weight: 700;">Strimmel ${s.id}:</span>
                                            <span style="font-size: 0.72rem; color: ${n.color}; font-weight: 700;">${s.connector}</span>
                                            <span style="font-size: 0.72rem; color: #64748b;">• ${s.roleDesc}</span>
                                        </div>
                                        <div style="color: #f8fafc; font-size: 0.9rem; line-height: 1.4;">${s.text}</div>
                                    </div>
                                `).join("")}
                            </div>
                        </div>
                    `}).join("")}
            `;else{let s=function(){n.innerHTML="",t.data.forEach(r=>{const a=e.userCatSelections[r.id],c=e.userCatChecked&&a===r.category,g=e.userCatChecked&&a!==r.category,b=document.createElement("div");b.className=`opbygning-card ${c?"is-correct":""} ${g?"is-wrong":""}`,b.style.borderColor=a&&t.categories.find(m=>m.id===a)?.color||"rgba(255,255,255,0.1)",b.innerHTML=`
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.35rem; flex-wrap: wrap; gap: 0.3rem;">
                            <span style="font-size: 0.75rem; color: #94a3b8; font-weight: 700;">Strimmel ${r.id}</span>
                            <div style="display: flex; gap: 0.25rem;">
                                ${t.categories.map(m=>`
                                    <button class="cat-select-btn" data-cat="${m.id}" style="
                                        background: ${a===m.id?m.color:"#334155"};
                                        color: ${a===m.id?"#ffffff":"#cbd5e1"};
                                        border: 1px solid ${m.color};
                                        padding: 0.15rem 0.45rem;
                                        border-radius: 4px;
                                        font-size: 0.72rem;
                                        font-weight: 700;
                                        cursor: pointer;
                                    ">
                                        ${m.id==="indledning"?"Indledning":m.id==="handlinger"?"Handlinger":m.id==="argumenter"?"Argumenter":"Afslutning"}
                                    </button>
                                `).join("")}
                            </div>
                        </div>
                        <div style="color: #f8fafc; font-size: 0.9rem; line-height: 1.4;">${r.text}</div>
                    `,b.querySelectorAll(".cat-select-btn").forEach(m=>{m.onclick=()=>{e.userCatSelections[r.id]=m.getAttribute("data-cat"),e.userCatChecked=!1,d.style.display="none",s()}}),n.appendChild(b)})};l.innerHTML=`
                <div style="background: rgba(15, 23, 42, 0.7); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 10px; padding: 0.65rem 0.8rem; margin-bottom: 0.65rem;">
                    <div style="font-size: 0.8rem; color: #94a3b8; margin-bottom: 0.35rem; font-weight: 700;">4 farvekoder:</div>
                    <div style="display: flex; gap: 0.35rem; flex-wrap: wrap;">
                        ${t.categories.map(r=>`
                            <span style="background: rgba(255, 255, 255, 0.05); border: 1px solid ${r.color}; color: ${r.color}; padding: 0.2rem 0.5rem; border-radius: 6px; font-size: 0.75rem; font-weight: 700;">
                                ${r.label}
                            </span>
                        `).join("")}
                    </div>
                </div>

                <div id="traening-strips-list" style="margin-bottom: 0.75rem;"></div>

                <div id="traening-feedback" style="display: none; padding: 0.65rem 0.85rem; border-radius: 8px; margin-bottom: 0.75rem; text-align: center;"></div>

                <div style="display: flex; gap: 0.4rem; justify-content: center;">
                    <button id="btn-check-colors" class="action-btn-primary" style="padding: 0.45rem 1rem;">
                        ✓ Tjek farvekoder
                    </button>
                    <button id="btn-reset-colors" class="opbygning-subnav-btn" style="padding: 0.45rem 0.85rem;">
                        Nulstil
                    </button>
                </div>
            `;const n=l.querySelector("#traening-strips-list"),d=l.querySelector("#traening-feedback");s(),l.querySelector("#btn-check-colors").onclick=()=>{e.userCatChecked=!0;let r=0;t.data.forEach(a=>{e.userCatSelections[a.id]===a.category&&r++}),d.style.display="block",r===9?(d.style.background="rgba(34, 197, 94, 0.15)",d.style.border="1px solid #22c55e",d.style.color="#4ade80",d.innerHTML="✓ <strong>Perfekt!</strong> Alle 9 strimler er placeret i deres rigtige byggeklods."):(d.style.background="rgba(245, 158, 11, 0.15)",d.style.border="1px solid #f59e0b",d.style.color="#fbbf24",d.innerHTML=`${r} af 9 rigtige. Tjek om strimlen hører til <em>Hilsen</em>, <em>Handlinger</em>, <em>Argumenter</em> eller <em>Afslutning</em>.`),s()},l.querySelector("#btn-reset-colors").onclick=()=>{e.userCatSelections={},e.userCatChecked=!1,d.style.display="none",s()}}}function ge(o,t){o.innerHTML=`
            <div class="no-print" style="background: #1e293b; border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 12px; padding: 0.85rem; margin-bottom: 0.75rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem;">
                <div>
                    <h2 style="font-size: 1.15rem; font-weight: 800; color: #f8fafc; margin: 0;">
                        Klippeark til parøvelse – ${t.title}
                    </h2>
                    <p style="margin: 0.15rem 0 0; color: #94a3b8; font-size: 0.82rem;">
                        Print arket og klip strimlerne ud langs de stiplede linjer.
                    </p>
                </div>
                <button id="btn-print-sheet" class="action-btn-primary" style="padding: 0.45rem 1rem;">
                    Udskriv klippeark
                </button>
            </div>

            <div class="print-area" style="background: #0f172a; border: 1px solid rgba(255, 255, 255, 0.12); border-radius: 12px; padding: 1rem; color: #f8fafc;">
                <div style="border-bottom: 2px solid #38bdf8; padding-bottom: 0.5rem; margin-bottom: 0.8rem;">
                    <div style="font-size: 1.1rem; font-weight: 800; color: #38bdf8;">
                        Model A: "Det argumenterende puslespil" – ${t.title}
                    </div>
                    <div style="font-size: 0.85rem; color: #cbd5e1; margin-top: 0.2rem; font-style: italic;">
                        Instruks til læreren: Kursisterne arbejder sammen i par om at genskabe den rigtige rækkefølge ud fra tekstens logiske opbygning.
                    </div>
                </div>

                <div style="display: flex; flex-direction: column; gap: 0.4rem; font-family: monospace;">
                    ${t.data.map(e=>`
                        <div>
                            <div style="color: #64748b; font-size: 0.8rem; letter-spacing: 2px;">
                                ----------------------------------------------------------------------------------
                            </div>
                            <div style="background: rgba(30, 41, 59, 0.7); border: 1px dashed rgba(255, 255, 255, 0.2); padding: 0.55rem 0.75rem; border-radius: 6px; margin: 0.2rem 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
                                <span style="font-weight: 800; color: #38bdf8; font-size: 0.85rem;">[ STRIMMEL ${e.id} ]</span>
                                <span style="color: #f8fafc; font-size: 0.92rem; margin-left: 0.4rem;">${e.text}</span>
                            </div>
                        </div>
                    `).join("")}
                    <div style="color: #64748b; font-size: 0.8rem; letter-spacing: 2px;">
                        ----------------------------------------------------------------------------------
                    </div>
                </div>
            </div>
        `,o.querySelector("#btn-print-sheet").onclick=()=>{window.print()}}ee(w),Z.appendChild(x)}export{pe as renderKonjunktionerTekstflowView};
