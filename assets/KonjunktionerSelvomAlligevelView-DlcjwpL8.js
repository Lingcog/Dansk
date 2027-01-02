import{h as d,g as B}from"./translations-bundle-D79NwlJG.js";import{b as w}from"./index-3k8s5oVd.js";function D(S,j,v={}){document.body&&document.body.removeAttribute("data-konj-nuance"),document.documentElement&&document.documentElement.removeAttribute("data-konj-nuance"),S.innerHTML="";const m=document.createElement("div");m.className="view-container selvom-alligevel-view";const c=document.createElement("div");c.className="top-bar",c.style.display="flex",c.style.justifyContent="space-between",c.style.alignItems="center",c.style.flexWrap="wrap",c.style.gap="0.8rem";const f=document.createElement("button");f.className="back-btn",f.innerHTML="← Tilbage til Konjunktioner-fladen",f.onclick=()=>j(v.from||"top_konjunktioner"),c.appendChild(f),m.appendChild(c);const E=document.createElement("style");E.textContent=`
        .selvom-alligevel-view {
            max-width: 960px;
            margin: 0 auto;
            padding: 1rem 1rem 3.5rem;
            color: #f8fafc;
        }
        .sa-hero { text-align: center; margin-bottom: 1.8rem; }
        .sa-hero-tag {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            background: rgba(249, 115, 22, 0.2);
            border: 1px solid #f97316;
            color: #fdba74;
            padding: 0.45rem 1.1rem;
            border-radius: 20px;
            font-size: 0.9rem;
            font-weight: 800;
            text-transform: uppercase;
            margin-bottom: 0.8rem;
        }
        .sa-hero h1 {
            font-size: 1.85rem;
            font-weight: 900;
            margin: 0 0 0.7rem;
            background: linear-gradient(135deg, #fdba74, #f97316, #38bdf8);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .sa-hero p { color: #cbd5e1; font-size: 1.1rem; max-width: 850px; margin: 0 auto; line-height: 1.6; }

        .cognitive-guide-banner {
            background: linear-gradient(135deg, rgba(15, 23, 42, 0.95), rgba(30, 41, 59, 0.95));
            border: 2px solid #f97316;
            border-radius: 22px;
            padding: 1.5rem 1.8rem;
            margin-bottom: 2rem;
            display: grid;
            grid-template-columns: 380px 1fr;
            gap: 1.8rem;
            align-items: center;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
        }
        @media (max-width: 850px) { .cognitive-guide-banner { grid-template-columns: 1fr; text-align: center; } }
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
            background: #ea580c;
            color: white;
            box-shadow: 0 4px 15px rgba(249, 115, 22, 0.4);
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
        .filter-btn.active { background: #ea580c; color: white; border-color: #f97316; }
        .pure-toggle-btn {
            background: rgba(249, 115, 22, 0.15);
            border: 1px solid #f97316;
            color: #fdba74;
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
        .hotspot-pin.pin-selvom { background: #f97316; }
        .hotspot-pin.pin-alligevel { background: #0ea5e9; }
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
            border: 2px solid #f97316;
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
            background: rgba(249, 115, 22, 0.2);
            border: 1px solid #f97316;
            color: #fdba74;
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
            border-left: 4px solid #f97316;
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
            border: 1.5px solid rgba(249, 115, 22, 0.35);
        }
        .inspector-speak-btn {
            background: rgba(249, 115, 22, 0.15);
            border: 1px solid #f97316;
            color: #fdba74;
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
        .detektiv-opt-btn:hover { border-color: #f97316; background: #334155; }
        .detektiv-opt-btn.correct { background: rgba(34, 197, 94, 0.25) !important; border-color: #22c55e !important; color: #4ade80 !important; }
        .detektiv-opt-btn.wrong { background: rgba(239, 68, 68, 0.25) !important; border-color: #ef4444 !important; color: #fca5a5 !important; }
    `,m.appendChild(E);const k=document.createElement("div");k.className="sa-hero",k.innerHTML=`
        <h1>${d("selvall_hero_title")}</h1>
        <p>${d("selvall_hero_desc")}</p>
    `,m.appendChild(k);const h=document.createElement("div");h.className="cognitive-guide-banner",h.innerHTML=`
        <div>
            <img src="${w}selvom_alligevel_guide.png" alt="Selvom vs Alligevel kognitiv guide" class="guide-img-thumb" />
        </div>
        <div>
            <h3 style="margin:0 0 0.4rem; color:#fdba74; font-size:1.35rem;">${d("selvall_guide_title")}</h3>
            <p style="margin:0; color:#cbd5e1; line-height:1.55;">
                ${d("selvall_guide_desc")}
            </p>
            <div class="guide-symbols-grid">
                <div class="guide-sym-card" style="border-color:#f97316;">
                    <div style="font-weight:900; color:#fdba74; font-size:1.05rem;">${d("selvall_sym1_title")}</div>
                    <div style="font-size:0.86rem; color:#cbd5e1; margin-top:0.3rem;">
                        ${d("selvall_sym1_desc")}
                    </div>
                </div>
                <div class="guide-sym-card" style="border-color:#38bdf8;">
                    <div style="font-weight:900; color:#7dd3fc; font-size:1.05rem;">${d("selvall_sym2_title")}</div>
                    <div style="font-size:0.86rem; color:#cbd5e1; margin-top:0.3rem;">
                        ${d("selvall_sym2_desc")}
                    </div>
                </div>
            </div>
        </div>
    `,m.appendChild(h);const b=document.createElement("div");b.className="adv-tabs-nav";const y=[{id:"kognitiv",label:"1. Kognitiv model & ordstilling"},{id:"transformer",label:"2. Sætnings-transformeren (selvom ↔ alligevel)"},{id:"traening2",label:"3. Træning i kontekst"},{id:"detektiv",label:"4. Kontrast-Detektiven"},{id:"builder",label:"5. Sætningsbyggeren og puslespillet"}];let x=v&&(v.subPath||v.tab)?v.subPath||v.tab:"kognitiv",_=x==="vrimmel"||!y.some(r=>r.id===x)?"kognitiv":x;y.forEach(r=>{const e=document.createElement("button");e.className=`adv-tab-btn ${_===r.id?"active":""}`,e.id=`sa-tab-${r.id}`,e.textContent=r.label,e.onclick=()=>A(r.id),b.appendChild(e)}),m.appendChild(b);const p=document.createElement("div");m.appendChild(p);function A(r){(r==="vrimmel"||!y.some(t=>t.id===r))&&(r="kognitiv"),_=r;const e=B();history.pushState(null,"","#/"+e+"/konjunktioner_selvom_alligevel/"+r),b.querySelectorAll(".adv-tab-btn").forEach(t=>t.classList.remove("active"));const s=b.querySelector(`#sa-tab-${r}`);s&&s.classList.add("active"),p.innerHTML="",r==="kognitiv"?L(p):r==="traening2"?T(p):r==="detektiv"?z(p):r==="transformer"?C(p):r==="builder"&&q(p)}function L(r){const e=document.createElement("div");e.className="vaerksted-card",e.innerHTML=`
            <h2 style="text-align:center; color:#fdba74; margin-top:0;">${d("selvall_kognitiv_title")}</h2>
            <div style="text-align:center; margin:1.2rem 0;">
                <img src="${w}selvom_alligevel_guide.png" alt="Selvom vs Alligevel" style="max-width:650px; width:100%; border-radius:18px; border:2px solid #f97316; background:white;" />
            </div>

            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(300px, 1fr)); gap:1.3rem; margin:1.8rem 0;">
                <div style="background:#0f172a; padding:1.5rem; border-radius:16px; border:2px solid #f97316;">
                    <h4 style="color:#fdba74; margin-top:0;">${d("selvall_selvom_rule_title")}</h4>
                    <p style="color:#cbd5e1; line-height:1.55;">
                        ${d("selvall_selvom_rule_desc")}
                    </p>
                    <ul style="color:#cbd5e1; line-height:1.6; padding-left:1.2rem;">
                        <li><strong>"Ikke"-magneten:</strong> <em>"... selvom han <span style="color:#22d3ee;">ikke</span> <span style="color:#fca5a5;">er</span> rask."</em></li>
                        <li><strong>Ledsætning i front = Inversion:</strong> <em>"[<strong>Selvom</strong> det regner], <span style="color:#fca5a5;">går</span> <span style="color:#86efac;">vi</span> en tur."</em></li>
                    </ul>
                </div>

                <div style="background:#0f172a; padding:1.5rem; border-radius:16px; border:2px solid #38bdf8;">
                    <h4 style="color:#7dd3fc; margin-top:0;">${d("selvall_alligevel_rule_title")}</h4>
                    <p style="color:#cbd5e1; line-height:1.55;">
                        ${d("selvall_alligevel_rule_desc")}
                    </p>
                    <ul style="color:#cbd5e1; line-height:1.6; padding-left:1.2rem;">
                        <li><strong>Midterplads (efter men + subjekt + verbum):</strong> <em>"Det regner, men vi <span style="color:#fca5a5;">går</span> <strong>alligevel</strong> en tur."</em></li>
                        <li><strong>Frontplads = Inversion:</strong> <em>"Det regner. <strong>Alligevel</strong> <span style="color:#fca5a5;">går</span> <span style="color:#86efac;">vi</span> en tur."</em></li>
                    </ul>
                </div>
            </div>
        `,r.appendChild(e)}const $=[{quote:'"Det regner, men vi går ______ en tur."',options:["alligevel","selvom"],correct:"alligevel",explanation:'Korrekt! Regnen (muren) kender vi allerede – nu bryder bolden igennem muren med "alligevel"!'},{quote:'"______ det regner, går vi en tur."',options:["Selvom","Alligevel"],correct:"Selvom",explanation:'Korrekt! Før bolden kan bryde igennem, bygger vi muren/forhindringen ("det regner") op med "Selvom"!'},{quote:'"Han er syg, men han tager ______ på arbejde."',options:["alligevel","selvom"],correct:"alligevel",explanation:'Korrekt! Sygdommen er muren, og han bryder igennem den og tager på arbejde "alligevel".'},{quote:'"______ han er syg, tager han på arbejde."',options:["Selvom","Alligevel"],correct:"Selvom",explanation:'Korrekt! Her præsenterer vi selve forhindringen ("han er syg") først – det kræver muren "Selvom".'},{quote:'"Bilen er gammel, men den kører ______ godt."',options:["alligevel","selvom"],correct:"alligevel",explanation:"Korrekt! Bilen kører godt PÅ TRODS AF alderen (bolden bryder gennem muren = alligevel)."},{quote:'"______ bilen er meget gammel, kører den rigtig godt."',options:["Selvom","Alligevel"],correct:"Selvom",explanation:'Korrekt! Her står forhindringen ("bilen er meget gammel") lige efter hullet ➔ "Selvom".'},{quote:'"______ Peter fryser i snevejret, smiler han til kunderne."',options:["Selvom","Alligevel"],correct:"Selvom",explanation:'Korrekt! Kulden ("Peter fryser") er muren, som vi starter med at bygge op.'},{quote:'"Det er en hård vagt i snevejret, men Peter fortsætter ______."',options:["alligevel","selvom"],correct:"alligevel",explanation:'Korrekt! Han bryder igennem den hårde vagt og fortsætter "alligevel".'}];function T(r){const e=document.createElement("div");e.className="detektiv-container",e.innerHTML=`
            <div style="text-align:center; margin-bottom:1.5rem;">
                <h2 style="color:#fdba74; margin:0 0 0.5rem;">Træning 2: Selvom eller Alligevel? (Med Kognitiv Illustration)</h2>
                <img src="${w}selvom_alligevel_guide.png" alt="Selvom vs Alligevel guide" style="max-width:560px; width:100%; border-radius:16px; border:2px solid #f97316; margin:0.6rem auto; display:block; background:white;" />
                <p style="color:#cbd5e1; max-width:720px; margin:0.5rem auto 0;">
                    <em><strong>'Selvom'</strong> er muren / forhindringen. <strong>'Alligevel'</strong> er bolden, der kommer igennem muren (handlingen gennemføres trods forhindringen).</em>
                </p>
            </div>
            <div id="sa-t2-list"></div>
        `,r.appendChild(e);const s=e.querySelector("#sa-t2-list");$.forEach((t,i)=>{const l=document.createElement("div");l.className="detektiv-card",l.innerHTML=`
                <div style="font-size:0.82rem; font-weight:800; color:#fdba74; margin-bottom:0.4rem;">OPGAVE ${i+1} AF ${$.length}</div>
                <div style="font-size:1.3rem; font-weight:800; color:white; margin-bottom:1rem;">${t.quote}</div>
                <div style="display:flex; gap:0.8rem; flex-wrap:wrap;">
                    ${t.options.map(o=>`<button class="detektiv-opt-btn" data-o="${o}">${o}</button>`).join("")}
                </div>
                <div class="fb" style="display:none; margin-top:1rem; padding:0.9rem; border-radius:12px; font-weight:700;"></div>
            `;const n=l.querySelector(".fb");l.querySelectorAll(".detektiv-opt-btn").forEach(o=>{o.onclick=()=>{const g=o.dataset.o===t.correct;l.querySelectorAll(".detektiv-opt-btn").forEach(a=>a.classList.remove("correct","wrong")),o.classList.add(g?"correct":"wrong"),n.style.display="block",n.style.background=g?"rgba(34,197,94,0.15)":"rgba(239,68,68,0.15)",n.style.color=g?"#86efac":"#fca5a5",n.textContent=g?t.explanation:"Tænk på illustrationen: Bygger vi muren/forhindringen op (selvom), eller bryder bolden igennem muren (alligevel)?"}}),s.appendChild(l)})}const N=[{tag:'Gåde 1 • Ordstilling efter "selvom"',quote:'"Vi hyggede os rigtig meget til havefesten, selvom solen ______."',options:["ikke skinnede","skinnede ikke"],correct:"ikke skinnede",explanation:'Præcis! "Selvom" er en ledsætningskonjunktion, så "ikke" står FØR verbet ("ikke skinnede")!'},{tag:'Gåde 2 • Ordstilling når "Alligevel" står forrest efter punktum',quote:'"Solen skinnede slet ikke til havefesten. Alligevel ______ rigtig meget!"',options:["hyggede vi os","vi hyggede os"],correct:"hyggede vi os",explanation:'Fuldstændig rigtigt! "Alligevel" er et konnektivt adverbium. Når det står på Plads 1 efter punktum, udløser det INVERSION: "Alligevel hyggede vi os"!'},{tag:"Gåde 3 • Mur eller Bold?",quote:'"Jakken var egentlig alt for dyr. ______ købte han den, fordi han elskede farven."',options:["Alligevel (Bolden)","Selvom (Muren)"],correct:"Alligevel (Bolden)",explanation:'Rigtigt! Muren ("Jakken var alt for dyr") er allerede nævnt i første sætning. Nu bryder han igennem og køber den "Alligevel"!'},{tag:"Gåde 4 • Mur eller Bold?",quote:'"Han købte jakken, ______ den egentlig var alt for dyr."',options:["selvom (Muren)","alligevel (Bolden)"],correct:"selvom (Muren)",explanation:'Lige i øjet! Her kommer selve forhindringen ("den var alt for dyr") efter kommaet ➔ muren "selvom"!'},{tag:'Gåde 5 • Ledsætning med "Selvom" i front',quote:'"Selvom kaffen er blevet lunken, ______ med et smil."',options:["drikker hun den","hun drikker den"],correct:"drikker hun den",explanation:'Perfekt! Hele "Selvom"-ledsætningen fylder Forfeltet (Plads 1), så der kommer inversion i hovedsætningen: "drikker hun den"!'},{tag:"Gåde 6 • Pas på dobbelt-konjunktion!",quote:'"Selvom jeg var meget træt efter rejsen, ______."',options:["gik jeg ud at spise med mine venner","men jeg gik ud at spise med mine venner"],correct:"gik jeg ud at spise med mine venner",explanation:'Vigtig regel! Når du allerede har brugt "Selvom", må du IKKE sætte "men" foran hovedsætningen – hovedsætningen starter direkte med verbet ("gik jeg...")!'}];function z(r){const e=document.createElement("div");e.className="detektiv-container",e.innerHTML='<h2 style="text-align:center; color:#fdba74; margin-top:0;">Mur- eller Bold-Detektiven & ordstilling</h2><div id="sa-det-list"></div>',r.appendChild(e);const s=e.querySelector("#sa-det-list");N.forEach(t=>{const i=document.createElement("div");i.className="detektiv-card",i.innerHTML=`
                <div style="font-size:0.8rem; font-weight:800; color:#7dd3fc; margin-bottom:0.4rem;">${t.tag}</div>
                <div style="font-size:1.25rem; font-weight:800; color:white; margin-bottom:1rem;">${t.quote}</div>
                <div style="display:flex; gap:0.8rem; flex-wrap:wrap;">
                    ${t.options.map(n=>`<button class="detektiv-opt-btn" data-o="${n}">${n}</button>`).join("")}
                </div>
                <div class="fb" style="display:none; margin-top:1rem; padding:0.9rem; border-radius:12px; font-weight:700;"></div>
            `;const l=i.querySelector(".fb");i.querySelectorAll(".detektiv-opt-btn").forEach(n=>{n.onclick=()=>{const o=n.dataset.o===t.correct;i.querySelectorAll(".detektiv-opt-btn").forEach(g=>g.classList.remove("correct","wrong")),n.classList.add(o?"correct":"wrong"),l.style.display="block",l.style.background=o?"rgba(34,197,94,0.15)":"rgba(239,68,68,0.15)",l.style.color=o?"#86efac":"#fca5a5",l.textContent=o?t.explanation:"Prøv igen!"}}),s.appendChild(i)})}const M=[{original:'Original med SELVOM: "Selvom det regner, går vi en tur."',prompt:"Omskriv nu den samme situation til en sætning med ALLIGEVEL:",options:["Det regner, men vi går alligevel en tur.","Alligevel det regner, går vi en tur.","Det regner, selvom vi går alligevel en tur."],correct:"Det regner, men vi går alligevel en tur.",explanation:'Perfekt! Først nævnes regnen ("Det regner"), og i næste sætning bryder vi igennem med "... men vi går alligevel en tur"!'},{original:'Original med ALLIGEVEL: "Han er ikke rask, men han tager alligevel på arbejde."',prompt:'Omskriv nu sætningen, så den bruger SELVOM (og pas på placeringen af "ikke"!):',options:["Han tager på arbejde, selvom han ikke er rask.","Han tager på arbejde, selvom han er ikke rask.","Selvom han tager på arbejde, er han ikke rask."],correct:"Han tager på arbejde, selvom han ikke er rask.",explanation:'Skarpt! Forhindringen ("han ikke er rask") skal stå efter "selvom", og i ledsætningen rykker "ikke" frem FØR verbet ("ikke er")!'},{original:'Original med SELVOM: "Bilen kører godt, selvom den er meget gammel."',prompt:"Omskriv til to sætninger, hvor ALLIGEVEL står allerforrest i sætning 2 (Husk Inversion!):",options:["Bilen er meget gammel. Alligevel kører den godt.","Bilen er meget gammel. Alligevel den kører godt.","Alligevel bilen er meget gammel, kører den godt."],correct:"Bilen er meget gammel. Alligevel kører den godt.",explanation:'Mesterligt! Først muren ("Bilen er meget gammel."), og derefter "Alligevel kører den godt" med INVERSION (kører den)!'}];function C(r){const e=document.createElement("div");e.className="detektiv-container",e.innerHTML=`
            <h2 style="text-align:center; color:#7dd3fc; margin-top:0;">Sætnings-Transformeren: Omskriv mellem Selvom og alligevel</h2>
            <p style="text-align:center; color:#cbd5e1; max-width:740px; margin:0 auto 1.5rem;">
                Når du kan omskrive en <strong><em>selvom</em></strong>-sætning til en <strong><em>alligevel</em></strong>-sætning (og omvendt), mestrer du både den kognitive forskel og ordstillingen!
            </p>
            <div id="tr-list"></div>
        `,r.appendChild(e);const s=e.querySelector("#tr-list");M.forEach(t=>{const i=document.createElement("div");i.className="detektiv-card",i.innerHTML=`
                <div style="font-size:1.1rem; font-weight:800; color:#fde68a; margin-bottom:0.5rem;">${t.original}</div>
                <div style="color:#cbd5e1; margin-bottom:1rem;">${t.prompt}</div>
                <div style="display:grid; gap:0.7rem;">
                    ${t.options.map(n=>`<button class="detektiv-opt-btn" data-o="${n}" style="text-align:left;">${n}</button>`).join("")}
                </div>
                <div class="fb" style="display:none; margin-top:1rem; padding:0.9rem; border-radius:12px; font-weight:700;"></div>
            `;const l=i.querySelector(".fb");i.querySelectorAll(".detektiv-opt-btn").forEach(n=>{n.onclick=()=>{const o=n.dataset.o===t.correct;i.querySelectorAll(".detektiv-opt-btn").forEach(g=>g.classList.remove("correct","wrong")),n.classList.add(o?"correct":"wrong"),l.style.display="block",l.style.background=o?"rgba(34,197,94,0.15)":"rgba(239,68,68,0.15)",l.style.color=o?"#86efac":"#fca5a5",l.textContent=o?t.explanation:"Tjek både hvem der er muren/bolden OG ordstillingen!"}}),s.appendChild(i)})}const H=[{title:"Puslespil 1 • Selvom-ledsætning i front med inversion",hint:'Start med muren ("Selvom det regner,"), og husk at sætte verbet FØR subjektet i hovedsætningen:',correct:["Selvom det regner,","går","vi","en tur."]},{title:'Puslespil 2 • Alligevel efter "men" i hovedsætning',hint:'Start med muren ("Det regner, men"), og sæt derefter "alligevel" efter verbet:',correct:["Det regner, men","vi","går","alligevel en tur."]},{title:"Puslespil 3 • Alligevel i front med inversion",hint:'Start med "Det regner. Alligevel", og husk at bytte om på verbum og subjekt:',correct:["Det regner.","Alligevel","går","vi en tur."]}];function q(r){const e=document.createElement("div");e.className="detektiv-container",e.innerHTML='<h2 style="text-align:center; color:#fdba74; margin-top:0;">Sætningsbyggeren: Selvom vs. Alligevel</h2><div id="sa-puz-list"></div>',r.appendChild(e);const s=e.querySelector("#sa-puz-list");H.forEach(t=>{let i=[];const l=[...t.correct].sort(()=>Math.random()-.5),n=document.createElement("div");n.className="detektiv-card";function o(){const g=i.length===t.correct.length&&i.every((a,u)=>a===t.correct[u]);n.innerHTML=`
                    <div style="font-weight:800; color:#fde68a; margin-bottom:0.3rem;">${t.title}</div>
                    <p style="color:#cbd5e1; font-size:0.95rem; margin:0 0 1rem;">${t.hint}</p>
                    <div style="min-height:56px; background:#1e293b; border:2px dashed #f97316; border-radius:12px; padding:0.8rem; display:flex; gap:0.5rem; flex-wrap:wrap; align-items:center; margin-bottom:1rem;">
                        ${i.length===0?'<span style="color:#64748b;">Klik på brikkerne herunder i den rigtige rækkefølge...</span>':i.map((a,u)=>`<button class="detektiv-opt-btn" data-rm="${u}" style="padding:0.5rem 0.9rem; font-size:1rem; background:#ea580c;">${a}</button>`).join("")}
                    </div>
                    <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
                        ${l.map((a,u)=>{const O=i.includes(a);return`<button class="detektiv-opt-btn" data-add="${u}" ${O?'disabled style="opacity:0.3;"':'style="padding:0.55rem 1rem; font-size:1rem;"'}>${a}</button>`}).join("")}
                        <button class="detektiv-opt-btn" id="reset-puz" style="padding:0.55rem 1rem; font-size:0.9rem; background:#334155;">Nulstil</button>
                    </div>
                    ${g?`<div style="margin-top:1rem; color:#4ade80; font-weight:800;">Perfekt ordstilling! "${t.correct.join(" ")}"</div>`:""}
                `,n.querySelectorAll("[data-add]").forEach(a=>{a.onclick=()=>{i.push(l[Number(a.dataset.add)]),o()}}),n.querySelectorAll("[data-rm]").forEach(a=>{a.onclick=()=>{i.splice(Number(a.dataset.rm),1),o()}}),n.querySelector("#reset-puz").onclick=()=>{i=[],o()}}o(),s.appendChild(n)})}A(_),S.appendChild(m)}export{D as renderKonjunktionerSelvomAlligevelView};
