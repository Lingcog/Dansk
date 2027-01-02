import{h as s,g as K}from"./translations-bundle-D79NwlJG.js";import{b as w}from"./index-D0wa0l8n.js";function O(j,$,p={}){document.body&&document.body.removeAttribute("data-konj-nuance"),document.documentElement&&document.documentElement.removeAttribute("data-konj-nuance"),j.innerHTML="";const g=document.createElement("div");g.className="view-container fordi-derfor-view";const m=document.createElement("div");m.className="top-bar",m.style.display="flex",m.style.justifyContent="space-between",m.style.alignItems="center",m.style.flexWrap="wrap",m.style.gap="0.8rem";const k=document.createElement("button");k.className="back-btn",k.innerHTML="← Tilbage til Konjunktioner-fladen",k.onclick=()=>$(p.from||"top_konjunktioner"),m.appendChild(k),g.appendChild(m);const D=document.createElement("style");D.textContent=`
        .fordi-derfor-view {
            max-width: 960px;
            margin: 0 auto;
            padding: 1rem 1rem 3.5rem;
            color: #f8fafc;
        }
        .fd-hero { text-align: center; margin-bottom: 1.8rem; }
        .fd-hero-tag {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            background: rgba(56, 189, 248, 0.2);
            border: 1px solid #38bdf8;
            color: #7dd3fc;
            padding: 0.45rem 1.1rem;
            border-radius: 20px;
            font-size: 0.9rem;
            font-weight: 800;
            text-transform: uppercase;
            margin-bottom: 0.8rem;
        }
        .fd-hero h1 {
            font-size: 1.85rem;
            font-weight: 900;
            margin: 0 0 0.7rem;
            background: linear-gradient(135deg, #7dd3fc, #38bdf8, #fb923c);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .fd-hero p { color: #cbd5e1; font-size: 1.1rem; max-width: 850px; margin: 0 auto; line-height: 1.6; }

        .cognitive-guide-banner {
            background: linear-gradient(135deg, rgba(15, 23, 42, 0.95), rgba(30, 41, 59, 0.95));
            border: 2px solid #38bdf8;
            border-radius: 22px;
            padding: 1.5rem 1.8rem;
            margin-bottom: 2rem;
            display: grid;
            grid-template-columns: 400px 1fr;
            gap: 1.8rem;
            align-items: center;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
        }
        @media (max-width: 860px) { .cognitive-guide-banner { grid-template-columns: 1fr; text-align: center; } }
        .guide-img-thumb {
            width: 100%;
            border-radius: 16px;
            border: 2px solid rgba(255, 255, 255, 0.15);
            background: white;
        }
        .guide-symbols-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 1rem;
            margin-top: 1rem;
        }
        @media (max-width: 650px) { .guide-symbols-grid { grid-template-columns: 1fr; } }
        .guide-sym-card {
            background: #0f172a;
            border-radius: 14px;
            padding: 1rem;
            border-top: 4px solid;
        }

        .adv-tabs-nav {
            display: flex;
            flex-wrap: wrap;
            gap: 0.6rem;
            justify-content: center;
            margin-bottom: 2rem;
            background: rgba(15, 23, 42, 0.6);
            padding: 0.6rem;
            border-radius: 18px;
            border: 1px solid rgba(255, 255, 255, 0.08);
        }
        .adv-tab-btn {
            background: transparent;
            color: #94a3b8;
            border: none;
            padding: 0.75rem 1.2rem;
            border-radius: 12px;
            font-size: 0.95rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.25s ease;
            display: flex;
            align-items: center;
            gap: 0.45rem;
        }
        .adv-tab-btn:hover { color: #f1f5f9; background: rgba(255, 255, 255, 0.05); }
        .adv-tab-btn.active {
            background: #0284c7;
            color: white;
            box-shadow: 0 4px 15px rgba(56, 189, 248, 0.4);
        }

        .vrimmel-layout { max-width: 860px; margin: 0 auto; }
        .vrimmel-stage-card {
            background: #1e293b;
            border-radius: 20px;
            overflow: hidden;
            border: 2px solid rgba(255, 255, 255, 0.1);
        }
        .vrimmel-controls-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1rem 1.5rem;
            background: rgba(15, 23, 42, 0.85);
            flex-wrap: wrap;
            gap: 1rem;
        }
        .vrimmel-filters { display: flex; gap: 0.5rem; flex-wrap: wrap; }
        .filter-btn {
            background: #334155;
            color: #cbd5e1;
            border: 1px solid rgba(255, 255, 255, 0.1);
            padding: 0.45rem 0.9rem;
            border-radius: 10px;
            font-size: 0.86rem;
            font-weight: 700;
            cursor: pointer;
        }
        .filter-btn.active { background: #0284c7; color: white; border-color: #38bdf8; }
        .pure-toggle-btn {
            background: rgba(56, 189, 248, 0.15);
            border: 1px solid #38bdf8;
            color: #7dd3fc;
            padding: 0.45rem 1rem;
            border-radius: 10px;
            font-weight: 700;
            cursor: pointer;
        }
        .vrimmel-stage { position: relative; width: 100%; line-height: 0; overflow: hidden; background: #0f172a; }
        .vrimmel-img { width: 100%; height: auto; display: block; }
        .hotspot-pin {
            position: absolute;
            transform: translate(-50%, -50%);
            width: 32px;
            height: 32px;
            border-radius: 50%;
            border: 2.5px solid #ffffff;
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 900;
            font-size: 0.85rem;
            cursor: pointer;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.6);
            transition: all 0.25s ease;
            z-index: 10;
        }
        .hotspot-pin.pin-fordi { background: #0284c7; }
        .hotspot-pin.pin-derfor { background: #ea580c; }
        .hotspot-pin:hover, .hotspot-pin.active {
            transform: translate(-50%, -50%) scale(1.35);
            z-index: 30;
            box-shadow: 0 0 25px #fde047;
        }
        .hotspot-label {
            position: absolute;
            top: 100%;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(15, 23, 42, 0.95);
            color: #f8fafc;
            border: 1px solid rgba(255,255,255,0.3);
            padding: 0.2rem 0.55rem;
            border-radius: 6px;
            font-size: 0.75rem;
            font-weight: 800;
            white-space: nowrap;
            margin-top: 4px;
            pointer-events: none;
        }

        .vrimmel-inspector {
            background: #1e293b;
            border: 2px solid #38bdf8;
            border-radius: 20px;
            margin-top: 1.5rem;
            padding: 1.8rem;
            display: grid;
            grid-template-columns: 1.1fr 1fr;
            gap: 2rem;
            align-items: start;
        }
        @media (max-width: 850px) { .vrimmel-inspector { grid-template-columns: 1fr; } }
        .inspector-left, .inspector-right { display: flex; flex-direction: column; gap: 1rem; }
        .inspector-badge {
            background: rgba(56, 189, 248, 0.2);
            border: 1px solid #38bdf8;
            color: #7dd3fc;
            padding: 0.25rem 0.75rem;
            border-radius: 8px;
            font-size: 0.8rem;
            font-weight: 800;
        }
        .inspector-word-title { font-size: 1.9rem; font-weight: 900; color: white; margin: 0; }
        .inspector-trans-box {
            background: #0f172a;
            border-radius: 12px;
            padding: 1rem 1.2rem;
            border-left: 4px solid #38bdf8;
        }
        .inspector-scene-box {
            background: rgba(15, 23, 42, 0.6);
            border-radius: 12px;
            padding: 1rem 1.2rem;
            border: 1px solid rgba(255, 255, 255, 0.06);
        }
        .inspector-sentence-card {
            background: #0f172a;
            border-radius: 14px;
            padding: 1.2rem;
            border: 1.5px solid rgba(56, 189, 248, 0.35);
        }
        .inspector-speak-btn {
            background: rgba(56, 189, 248, 0.15);
            border: 1px solid #38bdf8;
            color: #7dd3fc;
            padding: 0.5rem 1rem;
            border-radius: 10px;
            font-weight: 700;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
        }
        .inspector-btn-action {
            flex: 1;
            background: #334155;
            color: white;
            border: none;
            padding: 0.75rem;
            border-radius: 10px;
            font-weight: 700;
            cursor: pointer;
        }

        .vaerksted-card, .detektiv-container {
            background: #1e293b;
            border-radius: 20px;
            padding: 2rem;
            border: 2px solid rgba(255, 255, 255, 0.1);
            max-width: 960px;
            margin: 0 auto 2rem;
        }
        .detektiv-card {
            background: #0f172a;
            border-radius: 16px;
            padding: 1.8rem;
            border: 1px solid rgba(255, 255, 255, 0.08);
            margin-bottom: 1.2rem;
        }
        .detektiv-opt-btn {
            background: #1e293b;
            color: #f8fafc;
            border: 2px solid rgba(255, 255, 255, 0.15);
            padding: 1rem 1.4rem;
            border-radius: 14px;
            font-size: 1.15rem;
            font-weight: 800;
            cursor: pointer;
            transition: all 0.2s;
        }
        .detektiv-opt-btn:hover { border-color: #38bdf8; background: #334155; }
        .detektiv-opt-btn.correct { background: rgba(34, 197, 94, 0.25) !important; border-color: #22c55e !important; color: #4ade80 !important; }
        .detektiv-opt-btn.wrong { background: rgba(239, 68, 68, 0.25) !important; border-color: #ef4444 !important; color: #fca5a5 !important; }
    `,g.appendChild(D);const v=document.createElement("div");v.className="fd-hero",v.innerHTML=`
        <h1>${s("fordiderf_hero_title")}</h1>
        <p>${s("fordiderf_hero_desc")}</p>
    `,g.appendChild(v);const h=document.createElement("div");h.className="cognitive-guide-banner",h.innerHTML=`
        <div>
            <img src="${w}fordi_derfor_guide.png" alt="Fordi vs Derfor kognitiv guide" class="guide-img-thumb" />
        </div>
        <div>
            <h3 style="margin:0 0 0.4rem; color:#7dd3fc; font-size:1.35rem;">${s("fordiderf_guide_title")}</h3>
            <p style="margin:0; color:#cbd5e1; line-height:1.55;">
                ${s("fordiderf_guide_desc")}
            </p>
            <div class="guide-symbols-grid">
                <div class="guide-sym-card" style="border-color:#0284c7;">
                    <div style="font-weight:900; color:#7dd3fc; font-size:1.05rem;">${s("fordiderf_sym1_title")}</div>
                    <div style="font-size:0.86rem; color:#cbd5e1; margin-top:0.3rem;">
                        ${s("fordiderf_sym1_desc")}
                    </div>
                </div>
                <div class="guide-sym-card" style="border-color:#ea580c;">
                    <div style="font-weight:900; color:#fdba74; font-size:1.05rem;">${s("fordiderf_sym2_title")}</div>
                    <div style="font-size:0.86rem; color:#cbd5e1; margin-top:0.3rem;">
                        ${s("fordiderf_sym2_desc")}
                    </div>
                </div>
            </div>
        </div>
    `,g.appendChild(h);const b=document.createElement("div");b.className="adv-tabs-nav";const y=[{id:"kognitiv",label:"1. Kognitiv model & ordstilling"},{id:"vendemaskine",label:"2. Sætnings-vendemaskinen (fordi ↔ derfor)"},{id:"traening2",label:"3. Træning i kontekst"},{id:"detektiv",label:"4. Fordi/Derfor-Detektiven"},{id:"builder",label:"5. Sætningsbyggeren og puslespillet"}];let x=p&&(p.subPath||p.tab)?p.subPath||p.tab:"kognitiv",_=x==="vrimmel"||!y.some(r=>r.id===x)?"kognitiv":x;y.forEach(r=>{const e=document.createElement("button");e.className=`adv-tab-btn ${_===r.id?"active":""}`,e.id=`fd-tab-${r.id}`,e.textContent=r.label,e.onclick=()=>S(r.id),b.appendChild(e)}),g.appendChild(b);const f=document.createElement("div");g.appendChild(f);function S(r){(r==="vrimmel"||!y.some(t=>t.id===r))&&(r="kognitiv"),_=r;const e=K();history.pushState(null,"","#/"+e+"/konjunktioner_fordi_derfor/"+r),b.querySelectorAll(".adv-tab-btn").forEach(t=>t.classList.remove("active"));const l=b.querySelector(`#fd-tab-${r}`);l&&l.classList.add("active"),f.innerHTML="",r==="kognitiv"?F(f):r==="traening2"?T(f):r==="detektiv"?L(f):r==="vendemaskine"?N(f):r==="builder"&&V(f)}function F(r){const e=document.createElement("div");e.className="vaerksted-card",e.innerHTML=`
            <h2 style="text-align:center; color:#7dd3fc; margin-top:0;">${s("fordiderf_kognitiv_title")}</h2>
            <div style="text-align:center; margin:1.2rem 0;">
                <img src="${w}fordi_derfor_guide.png" alt="Fordi vs Derfor" style="max-width:680px; width:100%; border-radius:18px; border:2px solid #38bdf8; background:white;" />
            </div>

            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(300px, 1fr)); gap:1.3rem; margin:1.8rem 0;">
                <div style="background:#0f172a; padding:1.5rem; border-radius:16px; border:2px solid #0284c7;">
                    <h4 style="color:#7dd3fc; margin-top:0;">${s("fordiderf_fordi_rule_title")}</h4>
                    <p style="color:#cbd5e1; line-height:1.55;">
                        ${s("fordiderf_fordi_rule_desc")}
                    </p>
                    <ul style="color:#cbd5e1; line-height:1.6; padding-left:1.2rem;">
                        <li><strong>Ordstilling:</strong> Subjekt + <span style="color:#22d3ee; font-weight:800;">ikke</span> + Verbum!</li>
                        <li><em>"Han er træt, <strong>fordi</strong> <span style="color:#86efac;">han</span> <span style="color:#22d3ee;">ikke</span> <span style="color:#fca5a5;">sov</span> i nat."</em></li>
                    </ul>
                </div>

                <div style="background:#0f172a; padding:1.5rem; border-radius:16px; border:2px solid #ea580c;">
                    <h4 style="color:#fdba74; margin-top:0;">${s("fordiderf_derfor_rule_title")}</h4>
                    <p style="color:#cbd5e1; line-height:1.55;">
                        ${s("fordiderf_derfor_rule_desc")}
                    </p>
                    <ul style="color:#cbd5e1; line-height:1.6; padding-left:1.2rem;">
                        <li><strong>Ordstilling i front:</strong> Derfor + <span style="color:#fca5a5; font-weight:800;">Verbum</span> + <span style="color:#86efac; font-weight:800;">Subjekt</span>!</li>
                        <li><em>"Han sov ikke i nat. <strong>Derfor</strong> <span style="color:#fca5a5;">er</span> <span style="color:#86efac;">han</span> træt."</em></li>
                    </ul>
                </div>
            </div>
        `,r.appendChild(e)}const E=[{quote:'"Jeg har en paraply med, ______ det regner."',options:["fordi","derfor"],correct:"fordi",explanation:"Korrekt! Regnen er selve årsagen til, at du har paraply med (Virkning + FORDI ➔ Årsag)."},{quote:'"Det regner, ______ har jeg en paraply med."',options:["derfor","fordi"],correct:"derfor",explanation:'Korrekt! Regnen er årsagen, og "derfor" skubber frem mod virkningen (med inversion: "har jeg")!'},{quote:'"Han er træt, ______ han ikke sov i nat."',options:["fordi","derfor"],correct:"fordi",explanation:'Korrekt! Søvnmanglen ("han ikke sov i nat") er årsagen, og "ikke" står før verbet i ledsætningen!'},{quote:'"Han sov ikke i nat, ______ er han træt."',options:["derfor","fordi"],correct:"derfor",explanation:'Korrekt! Søvnmanglen er nævnt først – nu følger konsekvensen med "derfor er han træt"!'},{quote:'"Vi bliver hjemme, ______ vi vil slappe af."',options:["fordi","derfor"],correct:"fordi",explanation:"Korrekt! Ønsket om at slappe af er årsagen til, at vi bliver hjemme."},{quote:'"Jeg kom for sent, ______ bussen var aflyst."',options:["fordi","derfor"],correct:"fordi",explanation:'Korrekt! At bussen var aflyst er årsagen, der kommer efter "fordi".'},{quote:'"Bussen var aflyst. ______ kom jeg for sent."',options:["Derfor","Fordi"],correct:"Derfor",explanation:'Korrekt! "Derfor" konkluderer på det, vi lige har hørt, og udløser inversion ("kom jeg").'},{quote:'"I dag sner det meget i byen. ______ cykler Peter langsomt."',options:["Derfor","Fordi"],correct:"Derfor",explanation:'Korrekt! Sneen er årsagen – at han cykler langsomt er virkningen ("Derfor cykler Peter...").'}];function T(r){const e=document.createElement("div");e.className="detektiv-container",e.innerHTML=`
            <div style="text-align:center; margin-bottom:1.5rem;">
                <h2 style="color:#7dd3fc; margin:0 0 0.5rem;">Træning 2: Fordi eller Derfor? (Med Kognitiv Illustration)</h2>
                <img src="${w}fordi_derfor_guide.png" alt="Fordi vs Derfor guide" style="max-width:600px; width:100%; border-radius:16px; border:2px solid #38bdf8; margin:0.6rem auto; display:block; background:white;" />
                <p style="color:#cbd5e1; max-width:720px; margin:0.5rem auto 0;">
                    <em><strong>'Fordi'</strong> introducerer årsagen til det skete. <strong>'Derfor'</strong> skubber handlingen frem mod virkningen/konsekvensen.</em>
                </p>
            </div>
            <div id="fd-t2-list"></div>
        `,r.appendChild(e);const l=e.querySelector("#fd-t2-list");E.forEach((t,i)=>{const d=document.createElement("div");d.className="detektiv-card",d.innerHTML=`
                <div style="font-size:0.82rem; font-weight:800; color:#7dd3fc; margin-bottom:0.4rem;">OPGAVE ${i+1} AF ${E.length}</div>
                <div style="font-size:1.3rem; font-weight:800; color:white; margin-bottom:1rem;">${t.quote}</div>
                <div style="display:flex; gap:0.8rem; flex-wrap:wrap;">
                    ${t.options.map(n=>`<button class="detektiv-opt-btn" data-o="${n}">${n}</button>`).join("")}
                </div>
                <div class="fb" style="display:none; margin-top:1rem; padding:0.9rem; border-radius:12px; font-weight:700;"></div>
            `;const o=d.querySelector(".fb");d.querySelectorAll(".detektiv-opt-btn").forEach(n=>{n.onclick=()=>{const c=n.dataset.o===t.correct;d.querySelectorAll(".detektiv-opt-btn").forEach(a=>a.classList.remove("correct","wrong")),n.classList.add(c?"correct":"wrong"),o.style.display="block",o.style.background=c?"rgba(34,197,94,0.15)":"rgba(239,68,68,0.15)",o.style.color=c?"#86efac":"#fca5a5",o.textContent=c?t.explanation:"Se på illustrationen: Kommer ÅRSAGEN efter hullet (➔ fordi), eller kommer VIRKNINGEN efter hullet (➔ derfor)?"}}),l.appendChild(d)})}const H=[{tag:'Gåde 1 • Kig på placeringen af "ikke"!',quote:'"Hun kunne ikke klippe græsset i parken, ______ jorden ikke var tør endnu."',options:["fordi","derfor","for"],correct:"fordi",explanation:'Skarpt set! Både betydningen (årsag) og ordstillingen ("jorden ikke var" = "ikke" FØR verbet) viser, at det SKAL være "fordi"!'},{tag:"Gåde 2 • Kig på Inversionen efter hullet!",quote:'"Jorden var alt for blød og våd efter regnen. ______ arbejdede Anna inde i drivhuset."',options:["Derfor","Fordi","Så"],correct:"Derfor",explanation:'Lige i øjet! Her kommer virkningen, og verbet står FØR subjektet ("arbejdede Anna" = Inversion) ➔ "Derfor"!'},{tag:'Gåde 3 • Ordstilling efter "fordi"',quote:'"Peter er meget kold på cyklen, fordi han ______ sine varme handsker."',options:["ikke har husket","har ikke husket"],correct:"ikke har husket",explanation:'Korrekt! I en "fordi"-ledsætning står "ikke" altid FØR det bøjede verbum ("ikke har husket")!'},{tag:'Gåde 4 • Ordstilling efter "Derfor"',quote:'"Det er sommer og solskin i dag. Derfor ______ ekstra travlt på caféen."',options:["har Lars","Lars har"],correct:"har Lars",explanation:'Fuldstændig rigtigt! Efter "Derfor" i starten af sætningen kommer verbet FØR subjektet ("Derfor har Lars...")!'},{tag:"Gåde 5 • Fordi (ledsætning) vs. For (helsætning)",quote:'"Jeg tager en tyk trøje på, ______ varmen virker ikke på kontoret i dag."',options:["for (helsætning: virker ikke)","fordi (ledsætning: ikke virker)"],correct:"for (helsætning: virker ikke)",explanation:'Mester-detalje! Fordi der står "virker ikke" (verbum FØR ikke), er det en helsætning med "for"! Med "fordi" skulle det hedde "... fordi varmen ikke virker".'},{tag:"Gåde 6 • Derfor (med inversion) vs. Så (uden inversion)",quote:'"Køleskabet var helt tomt, ______ jeg gik ned i supermarkedet."',options:["så (+ Subjekt + Verbum)","derfor (+ Verbum + Subjekt)"],correct:"så (+ Subjekt + Verbum)",explanation:'Gennemskuet! Fordi der står "jeg gik" (Subjekt før Verbum), er det helsætningskonjunktionen "så". Med "derfor" skulle det hedde "... derfor gik jeg"!'}];function L(r){const e=document.createElement("div");e.className="detektiv-container",e.innerHTML='<h2 style="text-align:center; color:#7dd3fc; margin-top:0;">Årsag/Virkning-Detektiven & ordstillings-Spor</h2><div id="fd-det-list"></div>',r.appendChild(e);const l=e.querySelector("#fd-det-list");H.forEach(t=>{const i=document.createElement("div");i.className="detektiv-card",i.innerHTML=`
                <div style="font-size:0.8rem; font-weight:800; color:#fdba74; margin-bottom:0.4rem;">${t.tag}</div>
                <div style="font-size:1.25rem; font-weight:800; color:white; margin-bottom:1rem;">${t.quote}</div>
                <div style="display:flex; gap:0.8rem; flex-wrap:wrap;">
                    ${t.options.map(o=>`<button class="detektiv-opt-btn" data-o="${o}">${o}</button>`).join("")}
                </div>
                <div class="fb" style="display:none; margin-top:1rem; padding:0.9rem; border-radius:12px; font-weight:700;"></div>
            `;const d=i.querySelector(".fb");i.querySelectorAll(".detektiv-opt-btn").forEach(o=>{o.onclick=()=>{const n=o.dataset.o===t.correct;i.querySelectorAll(".detektiv-opt-btn").forEach(c=>c.classList.remove("correct","wrong")),o.classList.add(n?"correct":"wrong"),d.style.display="block",d.style.background=n?"rgba(34,197,94,0.15)":"rgba(239,68,68,0.15)",d.style.color=n?"#86efac":"#fca5a5",d.textContent=n?t.explanation:"Prøv igen!"}}),l.appendChild(i)})}const z=[{original:'Original med FORDI: "Jeg kom for sent, fordi bussen var aflyst."',prompt:"Vend nu sætningen om, så vi bruger DERFOR (Årsag først ➔ Derfor + Virkning med Inversion):",options:["Bussen var aflyst. Derfor kom jeg for sent.","Bussen var aflyst. Derfor jeg kom for sent.","Jeg kom for sent. Derfor bussen var aflyst."],correct:"Bussen var aflyst. Derfor kom jeg for sent.",explanation:'Perfekt vendt! Årsagen ("Bussen var aflyst") kommer først, og derefter følger virkningen med inversion ("Derfor kom jeg for sent")!'},{original:'Original med DERFOR: "Han sov ikke i nat. Derfor er han træt."',prompt:'Vend nu sætningen om til én sætning med FORDI (og pas på placeringen af "ikke"!):',options:["Han er træt, fordi han ikke sov i nat.","Han er træt, fordi han sov ikke i nat.","Han sov ikke i nat, fordi han er træt."],correct:"Han er træt, fordi han ikke sov i nat.",explanation:'Lige i øjet! Virkningen ("Han er træt") står først, og i "fordi"-ledsætningen rykker "ikke" frem FØR verbet ("fordi han ikke sov")!'},{original:'Original med FORDI: "Vi bliver hjemme i aften, fordi det regner."',prompt:"Vend sætningen om, så den bruger DERFOR:",options:["Det regner. Derfor bliver vi hjemme i aften.","Det regner. Derfor vi bliver hjemme i aften.","Vi bliver hjemme i aften. Derfor regner det."],correct:"Det regner. Derfor bliver vi hjemme i aften.",explanation:'Mesterligt! Regnen er årsagen, og "Derfor bliver vi hjemme" er virkningen med korrekt inversion!'}];function N(r){const e=document.createElement("div");e.className="detektiv-container",e.innerHTML=`
            <h2 style="text-align:center; color:#fdba74; margin-top:0;">Sætnings-Vendemaskinen: Vend mellem Fordi og derfor</h2>
            <p style="text-align:center; color:#cbd5e1; max-width:740px; margin:0 auto 1.5rem;">
                Når du vender en <strong><em>fordi</em></strong>-sætning til en <strong><em>derfor</em></strong>-sætning, bytter <strong>Årsag</strong> og <strong>Virkning</strong> plads – og ordstillingen skifter fra ledsætning til inversion!
            </p>
            <div id="flip-list"></div>
        `,r.appendChild(e);const l=e.querySelector("#flip-list");z.forEach(t=>{const i=document.createElement("div");i.className="detektiv-card",i.innerHTML=`
                <div style="font-size:1.1rem; font-weight:800; color:#7dd3fc; margin-bottom:0.5rem;">${t.original}</div>
                <div style="color:#cbd5e1; margin-bottom:1rem;">${t.prompt}</div>
                <div style="display:grid; gap:0.7rem;">
                    ${t.options.map(o=>`<button class="detektiv-opt-btn" data-o="${o}" style="text-align:left;">${o}</button>`).join("")}
                </div>
                <div class="fb" style="display:none; margin-top:1rem; padding:0.9rem; border-radius:12px; font-weight:700;"></div>
            `;const d=i.querySelector(".fb");i.querySelectorAll(".detektiv-opt-btn").forEach(o=>{o.onclick=()=>{const n=o.dataset.o===t.correct;i.querySelectorAll(".detektiv-opt-btn").forEach(c=>c.classList.remove("correct","wrong")),o.classList.add(n?"correct":"wrong"),d.style.display="block",d.style.background=n?"rgba(34,197,94,0.15)":"rgba(239,68,68,0.15)",d.style.color=n?"#86efac":"#fca5a5",d.textContent=n?t.explanation:"Tjek både hvad der er årsag/virkning OG ordstillingen!"}}),l.appendChild(i)})}const C=[{title:'Puslespil 1 • Fordi-ledsætning med "ikke" før verbet',hint:'Start med virkningen ("Han er træt,"), og byg derefter årsagen med "fordi" (Husk: Subjekt + ikke + Verbum!):',correct:["Han er træt,","fordi","han","ikke sov i nat."]},{title:"Puslespil 2 • Derfor-sætning med inversion",hint:'Start med årsagen ("Han sov ikke i nat."), og byg derefter virkningen med "Derfor" (Husk: Verbum FØR Subjekt!):',correct:["Han sov ikke i nat.","Derfor","er","han træt."]},{title:"Puslespil 3 • Derfor ved aflyst bus",hint:'Start med "Bussen var aflyst. Derfor", og sæt verbet før subjektet:',correct:["Bussen var aflyst.","Derfor","kom","jeg for sent."]}];function V(r){const e=document.createElement("div");e.className="detektiv-container",e.innerHTML='<h2 style="text-align:center; color:#7dd3fc; margin-top:0;">Sætningsbyggeren: Fordi vs. Derfor</h2><div id="fd-puz-list"></div>',r.appendChild(e);const l=e.querySelector("#fd-puz-list");C.forEach(t=>{let i=[];const d=[...t.correct].sort(()=>Math.random()-.5),o=document.createElement("div");o.className="detektiv-card";function n(){const c=i.length===t.correct.length&&i.every((a,u)=>a===t.correct[u]);o.innerHTML=`
                    <div style="font-weight:800; color:#fde68a; margin-bottom:0.3rem;">${t.title}</div>
                    <p style="color:#cbd5e1; font-size:0.95rem; margin:0 0 1rem;">${t.hint}</p>
                    <div style="min-height:56px; background:#1e293b; border:2px dashed #38bdf8; border-radius:12px; padding:0.8rem; display:flex; gap:0.5rem; flex-wrap:wrap; align-items:center; margin-bottom:1rem;">
                        ${i.length===0?'<span style="color:#64748b;">Klik på brikkerne herunder i den rigtige rækkefølge...</span>':i.map((a,u)=>`<button class="detektiv-opt-btn" data-rm="${u}" style="padding:0.5rem 0.9rem; font-size:1rem; background:#0284c7;">${a}</button>`).join("")}
                    </div>
                    <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
                        ${d.map((a,u)=>{const q=i.includes(a);return`<button class="detektiv-opt-btn" data-add="${u}" ${q?'disabled style="opacity:0.3;"':'style="padding:0.55rem 1rem; font-size:1rem;"'}>${a}</button>`}).join("")}
                        <button class="detektiv-opt-btn" id="reset-puz" style="padding:0.55rem 1rem; font-size:0.9rem; background:#334155;">Nulstil</button>
                    </div>
                    ${c?`<div style="margin-top:1rem; color:#4ade80; font-weight:800;">Perfekt ordstilling! "${t.correct.join(" ")}"</div>`:""}
                `,o.querySelectorAll("[data-add]").forEach(a=>{a.onclick=()=>{i.push(d[Number(a.dataset.add)]),n()}}),o.querySelectorAll("[data-rm]").forEach(a=>{a.onclick=()=>{i.splice(Number(a.dataset.rm),1),n()}}),o.querySelector("#reset-puz").onclick=()=>{i=[],n()}}n(),l.appendChild(o)})}S(_),j.appendChild(g)}export{O as renderKonjunktionerFordiDerforView};
