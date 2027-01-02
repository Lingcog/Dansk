import{h as o,g as A}from"./translations-bundle-D79NwlJG.js";import{b as w}from"./index-D0wa0l8n.js";function F(N,T,b={}){N.innerHTML="",document.body&&document.body.removeAttribute("data-konj-nuance"),document.documentElement&&document.documentElement.removeAttribute("data-konj-nuance");const g=document.createElement("div");g.className="view-container da-naar-view";const c=document.createElement("div");c.className="top-bar",c.style.display="flex",c.style.justifyContent="space-between",c.style.alignItems="center",c.style.flexWrap="wrap",c.style.gap="0.8rem";const v=document.createElement("button");v.className="back-btn",v.innerHTML="← Tilbage til Konjunktioner-fladen",v.onclick=()=>T(b.from||"top_konjunktioner"),c.appendChild(v),g.appendChild(c);const j=document.createElement("style");j.textContent=`
        .da-naar-view {
            max-width: 960px;
            margin: 0 auto;
            padding: 1rem 1rem 3.5rem;
            color: #f8fafc;
        }
        .dn-hero {
            text-align: center;
            margin-bottom: 1.8rem;
        }
        .dn-hero-tag {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            background: rgba(16, 185, 129, 0.2);
            border: 1px solid #10b981;
            color: #6ee7b7;
            padding: 0.45rem 1.1rem;
            border-radius: 20px;
            font-size: 0.9rem;
            font-weight: 800;
            text-transform: uppercase;
            margin-bottom: 0.8rem;
        }
        .dn-hero h1 {
            font-size: 1.85rem;
            font-weight: 900;
            margin: 0 0 0.7rem;
            background: linear-gradient(135deg, #fca5a5, #6ee7b7, #fde68a);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .dn-hero p {
            color: #cbd5e1;
            font-size: 1.1rem;
            max-width: 850px;
            margin: 0 auto;
            line-height: 1.6;
        }

        /* Visual Guide Card (da_naar_guide_future.jpg) */
        .cognitive-guide-banner {
            background: linear-gradient(135deg, rgba(15, 23, 42, 0.95), rgba(30, 41, 59, 0.95));
            border: 2px solid #10b981;
            border-radius: 22px;
            padding: 1.5rem 1.8rem;
            margin-bottom: 2rem;
            display: grid;
            grid-template-columns: 320px 1fr;
            gap: 1.8rem;
            align-items: center;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
        }
        @media (max-width: 820px) {
            .cognitive-guide-banner { grid-template-columns: 1fr; text-align: center; }
        }
        .guide-img-thumb {
            width: 100%;
            border-radius: 16px;
            border: 2px solid rgba(255, 255, 255, 0.15);
            box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4);
            background: white;
        }
        .guide-symbols-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 0.9rem;
            margin-top: 1rem;
        }
        @media (max-width: 650px) {
            .guide-symbols-grid { grid-template-columns: 1fr; }
        }
        .guide-sym-card {
            background: #0f172a;
            border-radius: 14px;
            padding: 0.9rem 1rem;
            border-top: 4px solid;
        }

        /* Tabs */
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
            background: #059669;
            color: white;
            box-shadow: 0 4px 15px rgba(16, 185, 129, 0.4);
        }

        /* Vrimmel */
        .vrimmel-layout { max-width: 860px; margin: 0 auto; }
        .vrimmel-stage-card {
            background: #1e293b;
            border-radius: 20px;
            overflow: hidden;
            border: 2px solid rgba(255, 255, 255, 0.1);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
        }
        .vrimmel-controls-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1rem 1.5rem;
            background: rgba(15, 23, 42, 0.85);
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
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
            transition: all 0.2s;
        }
        .filter-btn.active {
            background: #059669;
            color: white;
            border-color: #10b981;
        }
        .pure-toggle-btn {
            background: rgba(16, 185, 129, 0.15);
            border: 1px solid #10b981;
            color: #6ee7b7;
            padding: 0.45rem 1rem;
            border-radius: 10px;
            font-weight: 700;
            font-size: 0.88rem;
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
            background: #059669;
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
        .hotspot-pin.pin-da { background: #ef4444; }
        .hotspot-pin.pin-vane { background: #10b981; }
        .hotspot-pin.pin-fremtid { background: #f59e0b; }
        .hotspot-pin:hover, .hotspot-pin.active {
            transform: translate(-50%, -50%) scale(1.35);
            z-index: 30;
            box-shadow: 0 0 25px #38bdf8;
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

        /* Inspector */
        .vrimmel-inspector {
            background: #1e293b;
            border: 2px solid #10b981;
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
            background: rgba(16, 185, 129, 0.2);
            border: 1px solid #10b981;
            color: #6ee7b7;
            padding: 0.25rem 0.75rem;
            border-radius: 8px;
            font-size: 0.8rem;
            font-weight: 800;
        }
        .inspector-word-title { font-size: 2rem; font-weight: 900; color: white; margin: 0; }
        .inspector-trans-box {
            background: #0f172a;
            border-radius: 12px;
            padding: 1rem 1.2rem;
            border-left: 4px solid #10b981;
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
            border: 1.5px solid rgba(16, 185, 129, 0.35);
        }
        .inspector-speak-btn {
            background: rgba(16, 185, 129, 0.15);
            border: 1px solid #10b981;
            color: #6ee7b7;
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

        /* Cards & quiz */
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
        .detektiv-opt-btn:hover { border-color: #10b981; background: #334155; }
        .detektiv-opt-btn.correct { background: rgba(34, 197, 94, 0.25) !important; border-color: #22c55e !important; color: #4ade80 !important; }
        .detektiv-opt-btn.wrong { background: rgba(239, 68, 68, 0.25) !important; border-color: #ef4444 !important; color: #fca5a5 !important; }
        .action-btn-primary {
            background: #059669;
            color: white;
            border: none;
            padding: 0.9rem 1.8rem;
            border-radius: 12px;
            font-weight: 800;
            font-size: 1rem;
            cursor: pointer;
        }
    `,g.appendChild(j);const k=document.createElement("div");k.className="dn-hero",k.innerHTML=`
        <h1>${o("danaar_hero_title")}</h1>
        <p>${o("danaar_hero_desc")}</p>
    `,g.appendChild(k);const h=document.createElement("div");h.className="cognitive-guide-banner",h.innerHTML=`
        <div>
            <img src="${w}da_naar_guide_future.jpg" alt="Da vs. Når kognitiv guide" class="guide-img-thumb" />
        </div>
        <div>
            <h3 style="margin:0 0 0.4rem; color:#6ee7b7; font-size:1.35rem;">${o("danaar_guide_title")}</h3>
            <p style="margin:0; color:#cbd5e1; line-height:1.55;">
                ${o("danaar_guide_desc")}
            </p>
            <div class="guide-symbols-grid">
                <div class="guide-sym-card" style="border-color:#ef4444;">
                    <div style="font-weight:900; color:#fca5a5; font-size:1.05rem;">${o("danaar_sym1_title")}</div>
                    <div style="font-size:0.84rem; color:#cbd5e1; margin-top:0.25rem;">
                        ${o("danaar_sym1_desc")}
                    </div>
                </div>
                <div class="guide-sym-card" style="border-color:#10b981;">
                    <div style="font-weight:900; color:#6ee7b7; font-size:1.05rem;">${o("danaar_sym2_title")}</div>
                    <div style="font-size:0.84rem; color:#cbd5e1; margin-top:0.25rem;">
                        ${o("danaar_sym2_desc")}
                    </div>
                </div>
                <div class="guide-sym-card" style="border-color:#f59e0b;">
                    <div style="font-weight:900; color:#fde68a; font-size:1.05rem;">${o("danaar_sym3_title")}</div>
                    <div style="font-size:0.84rem; color:#cbd5e1; margin-top:0.25rem;">
                        ${o("danaar_sym3_desc")}
                    </div>
                </div>
            </div>
        </div>
    `,g.appendChild(h);const f=document.createElement("div");f.className="adv-tabs-nav";const _=[{id:"kognitiv",label:"1. Kognitiv model (1 gang vs. mange gange)"},{id:"fortidsduel",label:"2. Fortids-Duellen (Enkeltpunkt vs. Vane)"},{id:"traening2",label:"3. Træning i kontekst"},{id:"detektiv",label:"4. Da/Når-Detektiven"},{id:"builder",label:"5. Sætningsbyggeren og puslespillet"}];let x=b&&(b.subPath||b.tab)?b.subPath||b.tab:"kognitiv",y=x==="vrimmel"||!_.some(r=>r.id===x)?"kognitiv":x;_.forEach(r=>{const e=document.createElement("button");e.className=`adv-tab-btn ${y===r.id?"active":""}`,e.id=`dn-tab-${r.id}`,e.textContent=r.label,e.onclick=()=>$(r.id),f.appendChild(e)}),g.appendChild(f);const m=document.createElement("div");g.appendChild(m);function $(r){(r==="vrimmel"||!_.some(t=>t.id===r))&&(r="kognitiv"),y=r;const e=A();history.pushState(null,"","#/"+e+"/konjunktioner_da_naar/"+r),f.querySelectorAll(".adv-tab-btn").forEach(t=>t.classList.remove("active"));const l=f.querySelector(`#dn-tab-${r}`);l&&l.classList.add("active"),m.innerHTML="",r==="kognitiv"?S(m):r==="traening2"?z(m):r==="detektiv"?q(m):r==="fortidsduel"?L(m):r==="builder"&&M(m)}function S(r){const e=document.createElement("div");e.className="vaerksted-card",e.innerHTML=`
            <h2 style="text-align:center; color:#6ee7b7; margin-top:0;">${o("danaar_kognitiv_title")}</h2>
            <div style="text-align:center; margin:1.2rem 0;">
                <img src="${w}da_naar_guide_future.jpg" alt="Da vs Når illustration" style="max-width:560px; width:100%; border-radius:18px; border:2px solid #10b981; background:white;" />
            </div>

            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:1.2rem; margin:1.8rem 0;">
                <div style="background:#0f172a; padding:1.4rem; border-radius:16px; border:2px solid #ef4444;">
                    <h4 style="color:#fca5a5; margin-top:0;">${o("danaar_kognitiv_when_da_title")}</h4>
                    <ul style="color:#cbd5e1; line-height:1.6; padding-left:1.2rem;">
                        <li>${o("danaar_kognitiv_when_da_p1")}</li>
                        <li>${o("danaar_kognitiv_when_da_p2")}</li>
                        <li>${o("danaar_kognitiv_when_da_p3")}</li>
                    </ul>
                    <div style="background:#1e293b; padding:0.8rem; border-radius:10px; color:white; font-weight:700;">
                        "<strong>Da</strong> jeg kom hjem i går, lavede jeg mad."
                    </div>
                </div>

                <div style="background:#0f172a; padding:1.4rem; border-radius:16px; border:2px solid #10b981;">
                    <h4 style="color:#6ee7b7; margin-top:0;">${o("danaar_kognitiv_when_naar_title")}</h4>
                    <ul style="color:#cbd5e1; line-height:1.6; padding-left:1.2rem;">
                        <li>${o("danaar_kognitiv_when_naar_p1")}</li>
                        <li>${o("danaar_kognitiv_when_naar_p2")}</li>
                    </ul>
                    <div style="background:#1e293b; padding:0.8rem; border-radius:10px; color:white; font-weight:700;">
                        "<strong>Når</strong> det regner, tager jeg altid bussen."
                    </div>
                </div>
            </div>

            <div style="background:#0f172a; padding:1.6rem; border-radius:16px; border-left:5px solid #06b6d4;">
                <h3 style="color:#67e8f9; margin-top:0;">${o("danaar_rules_title")}</h3>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:1rem;">
                    <div style="background:#1e293b; padding:1.1rem; border-radius:12px;">
                        <div style="color:#fde68a; font-weight:800; margin-bottom:0.4rem;">${o("danaar_rule1_title")}</div>
                        <div style="color:white; font-size:1.1rem; font-weight:800;">"... <strong>da / når</strong> han <span style="color:#22d3ee;">ikke</span> <span style="color:#fca5a5;">kommer</span>"</div>
                        <div style="color:#94a3b8; font-size:0.86rem; margin-top:0.3rem;">${o("danaar_rule1_desc")}</div>
                    </div>
                    <div style="background:#1e293b; padding:1.1rem; border-radius:12px;">
                        <div style="color:#fde68a; font-weight:800; margin-bottom:0.4rem;">${o("danaar_rule2_title")}</div>
                        <div style="color:white; font-size:1.1rem; font-weight:800;">"[<strong>Når</strong> jeg kommer hjem], <span style="color:#fca5a5;">ringer</span> <span style="color:#86efac;">jeg</span>."</div>
                        <div style="color:#94a3b8; font-size:0.86rem; margin-top:0.3rem;">${o("danaar_rule2_desc")}</div>
                    </div>
                </div>
            </div>
        `,r.appendChild(e)}const E=[{quote:'"Jeg var i Italien, ______ jeg var barn."',options:["da","når"],correct:"da",explanation:'Korrekt! Vi sætter tegnestiften "da" i en specifik, afsluttet periode i fortiden ("da jeg var barn").'},{quote:'"______ jeg kommer hjem, ringer jeg til dig."',options:["Når","Da"],correct:"Når",explanation:'Korrekt! "Når" bruges, fordi vi kigger fremad i tiden (den lysende fremtidspil).'},{quote:'"Jeg blev meget glad, ______ jeg så min karakter."',options:["da","når"],correct:"da",explanation:'Korrekt! At se sin karakter skete på ét bestemt tidspunkt i fortiden – det kræver tegnestiften "da".'},{quote:'"______ det regner, tager jeg altid paraply med."',options:["Når","Da"],correct:"Når",explanation:'Korrekt! Ordet "altid" viser, at det er en vane, der gentager sig igen og igen (den grønne cirkel).'},{quote:'"Vi spiste is, ______ vi var på stranden i går."',options:["da","når"],correct:"da",explanation:'Korrekt! Strandturen skete "i går", som er en enkeltstående, afsluttet begivenhed i fortiden (tegnestiften).'},{quote:'"Peter bringer mad ud på cykel. ______ det sner, er det svært at cykle."',options:["Når","Da"],correct:"Når",explanation:'Korrekt! Det sner flere gange om vinteren – en tilbagevendende situation kræver cirklen "Når".'},{quote:'"______ Peter kørte hjemmefra klokken 16 i går, var det stadig lyst."',options:["Da","Når"],correct:"Da",explanation:"Korrekt! Klokken 16 i går er ét præcist punktnedslag i fortiden (tegnestiften)."},{quote:'"Anna er gartner i parken. Hun klipper kun græsset, ______ det er tørvejr."',options:["når","da"],correct:"når",explanation:'Korrekt! En fast arbejdsrutine (hver gang det er tørvejr) kræver "når".'}];function z(r){const e=document.createElement("div");e.className="detektiv-container",e.innerHTML=`
            <div style="text-align:center; margin-bottom:1.5rem;">
                <h2 style="color:#6ee7b7; margin:0 0 0.5rem;">Træning 2: Da eller Når? (Med Kognitiv Illustration)</h2>
                <img src="${w}da_naar_guide_future.jpg" alt="Da eller Når guide" style="max-width:460px; width:100%; border-radius:16px; border:2px solid #10b981; margin:0.6rem auto; display:block; background:white;" />
                <p style="color:#cbd5e1; max-width:700px; margin:0.5rem auto 0;">
                    <em><strong>'Da'</strong> peger på et enkeltstående punkt i fortiden (tegnestiften). <strong>'Når'</strong> bruges om gentagne vaner (cirklen) eller begivenheder i fremtiden (pilen).</em>
                </p>
            </div>
            <div id="t2-list"></div>
        `,r.appendChild(e);const l=e.querySelector("#t2-list");E.forEach((t,i)=>{const d=document.createElement("div");d.className="detektiv-card",d.innerHTML=`
                <div style="font-size:0.82rem; font-weight:800; color:#6ee7b7; margin-bottom:0.4rem;">OPGAVE ${i+1} AF ${E.length}</div>
                <div style="font-size:1.3rem; font-weight:800; color:white; margin-bottom:1rem;">${t.quote}</div>
                <div style="display:flex; gap:0.8rem; flex-wrap:wrap;">
                    ${t.options.map(a=>`<button class="detektiv-opt-btn" data-opt="${a}">${a}</button>`).join("")}
                </div>
                <div class="feedback-msg" style="display:none; margin-top:1rem; padding:0.9rem 1.2rem; border-radius:12px; font-weight:700;"></div>
            `;const n=d.querySelector(".feedback-msg");d.querySelectorAll(".detektiv-opt-btn").forEach(a=>{a.onclick=()=>{const s=a.dataset.opt===t.correct;d.querySelectorAll(".detektiv-opt-btn").forEach(p=>p.classList.remove("correct","wrong")),a.classList.add(s?"correct":"wrong"),n.style.display="block",n.style.background=s?"rgba(34,197,94,0.15)":"rgba(239,68,68,0.15)",n.style.border=`1px solid ${s?"#22c55e":"#ef4444"}`,n.style.color=s?"#86efac":"#fca5a5",n.innerHTML=s?`${t.explanation}`:"Ikke helt – tænk på om det er Tegnestiften (1 gang i fortiden = da), Cirklen (vane = når) eller Pilen (fremtid = når)."}}),l.appendChild(d)})}const C=[{tag:"Gåde 1 • Tegnestift, Cirkel eller Pil?",quote:'"______ jeg fyldte 25 år i 2022, holdt vi en stor fest i haven."',options:["Da (Tegnestift i fortid)","Når (Cirkel / Vane)","Når (Fremtidspil)"],correct:"Da (Tegnestift i fortid)",explanation:'Lige i øjet! Man fylder kun 25 år én gang, og 2022 er i fortiden ➔ Tegnestiften "Da"!'},{tag:"Gåde 2 • Tegnestift, Cirkel eller Pil?",quote:'"______ jeg fylder 30 år til næste år, vil jeg invitere alle mine venner."',options:["Når (Fremtidspil)","Da (Tegnestift i fortid)","Når (Cirkel / Vane)"],correct:"Når (Fremtidspil)",explanation:'Præcis! Selvom man kun fylder 30 år én gang, ligger det i FREMTIDEN ("til næste år") – og i fremtiden bruger man ALTID "Når"!'},{tag:"Gåde 3 • Hverdags-rutine",quote:'"Jeg hører altid dansk podcast i toget, ______ jeg kører på arbejde om morgenen."',options:["når (Cirkel / Vane)","da (Tegnestift i fortid)"],correct:"når (Cirkel / Vane)",explanation:'Rigtigt! "Altid" og "om morgenen" viser en fast gentagen rutine ➔ Cirklen "når".'},{tag:"Gåde 4 • Pludselig hændelse i morges",quote:'"Jeg tabte desværre min kaffekop på gulvet, ______ telefonen pludselig ringede i morges."',options:["da (Tegnestift i fortid)","når (Cirkel / Vane)"],correct:"da (Tegnestift i fortid)",explanation:'Korrekt! "Pludselig" og "i morges" udpeger én konkret episode i fortiden ➔ "da".'},{tag:'Gåde 5 • Ordstilling efter "da"',quote:'"Vi gik ind på en hyggelig café, da det ______ at regne mere."',options:["ikke så ud til","så ikke ud til"],correct:"ikke så ud til",explanation:'Skarpt! Efter ledsætningskonjunktionen "da" står "ikke" FØR verbet ("da det ikke så...").'},{tag:'Gåde 6 • Ordstilling efter "Når"-ledsætning i front',quote:'"Når undervisningen slutter klokken 12, ______ sammen i kantinen."',options:["spiser vi frokost","vi spiser frokost"],correct:"spiser vi frokost",explanation:'Perfekt! Når ledsætningen ("Når undervisningen slutter kl. 12,") står forrest, kommer der INVERSION i hovedsætningen: "spiser vi"!'}];function q(r){const e=document.createElement("div");e.className="detektiv-container",e.innerHTML='<h2 style="text-align:center; color:#6ee7b7; margin-top:0;">Da/Når-Detektiven: Symboler & ordstilling</h2><div id="det-list"></div>',r.appendChild(e);const l=e.querySelector("#det-list");C.forEach(t=>{const i=document.createElement("div");i.className="detektiv-card",i.innerHTML=`
                <div style="font-size:0.8rem; font-weight:800; color:#fde68a; margin-bottom:0.4rem;">${t.tag}</div>
                <div style="font-size:1.25rem; font-weight:800; color:white; margin-bottom:1rem;">${t.quote}</div>
                <div style="display:flex; gap:0.8rem; flex-wrap:wrap;">
                    ${t.options.map(n=>`<button class="detektiv-opt-btn" data-o="${n}">${n}</button>`).join("")}
                </div>
                <div class="fb" style="display:none; margin-top:1rem; padding:0.9rem; border-radius:12px; font-weight:700;"></div>
            `;const d=i.querySelector(".fb");i.querySelectorAll(".detektiv-opt-btn").forEach(n=>{n.onclick=()=>{const a=n.dataset.o===t.correct;i.querySelectorAll(".detektiv-opt-btn").forEach(u=>u.classList.remove("correct","wrong")),n.classList.add(a?"correct":"wrong"),d.style.display="block",d.style.background=a?"rgba(34,197,94,0.15)":"rgba(239,68,68,0.15)",d.style.color=a?"#86efac":"#fca5a5",d.textContent=a?t.explanation:"Prøv igen!"}}),l.appendChild(i)})}const D=[{context:"1/6 • Barndommens sommerhus (Mange gange i fortiden!)",quote:'"Da jeg var barn, badede vi altid ved stranden, ______ solen skinnede."',options:["når","da"],correct:"når",explanation:'MESTER-DETALJEN: Selvom verbet er i datid ("skinnede"), skete det HVER GANG solen skinnede ("altid")! Gentagne vaner i fortiden bruger cirklen "når"!'},{context:"2/6 • En konkret dag sidste sommer (1 gang i fortiden)",quote:'"Vi badede ved stranden i går, ______ solen endelig kom frem kl. 14."',options:["da","når"],correct:"da",explanation:'Her handler det om én bestemt gang i går kl. 14 ➔ tegnestiften "da"!'},{context:"3/6 • Bedstefars besøg (Hver søndag i gamle dage)",quote:'"I gamle dage fik vi altid varm kakao, ______ vi besøgte vores bedsteforældre om søndagen."',options:["når","da"],correct:"når",explanation:'"Altid" og "om søndagen" = en gentagen vane i fortiden ("hver gang vi besøgte dem") ➔ "når"!'},{context:"4/6 • Første møde (Kun én gang!)",quote:'"Jeg boede i Aarhus, ______ jeg mødte min mand for første gang."',options:["da","når"],correct:"da",explanation:'Man møder kun nogen "for første gang" én gang i fortiden ➔ "da"!'},{context:"5/6 • Vane på det gamle arbejde",quote:'"På mit gamle arbejde holdt vi altid en kort kaffepause, ______ klokken blev ti."',options:["når","da"],correct:"når",explanation:'"Altid" viser, at kaffepausen gentog sig hver eneste dag kl. 10 ➔ "når"!'},{context:"6/6 • Strømafbrydelsen i fredags",quote:'"Vi sad midt i aftensmaden i fredags, ______ lyset pludselig gik ud."',options:["da","når"],correct:"da",explanation:'"I fredags" og "pludselig" = én enkeltstående hændelse i fortiden ➔ "da"!'}];function L(r){const e=document.createElement("div");e.className="detektiv-container",e.innerHTML=`
            <h2 style="text-align:center; color:#fde68a; margin-top:0;">Fortids-Duellen: Én gang i fortiden (da) vs. Vane i fortiden (når)</h2>
            <p style="text-align:center; color:#cbd5e1; max-width:760px; margin:0 auto 1.5rem;">
                Mange tror, at al datid hedder <em>da</em>. Men husk <strong>Cirklen</strong>: Hvis noget skete <strong>mange gange som en vane i fortiden</strong> (<em>"Hver gang det regnede..."</em>), skal du stadig bruge <strong><em>når</em></strong>!
            </p>
            <div id="duel-list"></div>
        `,r.appendChild(e);const l=e.querySelector("#duel-list");D.forEach(t=>{const i=document.createElement("div");i.className="detektiv-card",i.innerHTML=`
                <div style="font-size:0.8rem; font-weight:800; color:#6ee7b7; margin-bottom:0.4rem;">${t.context}</div>
                <div style="font-size:1.25rem; font-weight:800; color:white; margin-bottom:1rem;">${t.quote}</div>
                <div style="display:flex; gap:0.8rem;">
                    ${t.options.map(n=>`<button class="detektiv-opt-btn" data-o="${n}">${n}</button>`).join("")}
                </div>
                <div class="fb" style="display:none; margin-top:1rem; padding:0.9rem; border-radius:12px; font-weight:700;"></div>
            `;const d=i.querySelector(".fb");i.querySelectorAll(".detektiv-opt-btn").forEach(n=>{n.onclick=()=>{const a=n.dataset.o===t.correct;i.querySelectorAll(".detektiv-opt-btn").forEach(u=>u.classList.remove("correct","wrong")),n.classList.add(a?"correct":"wrong"),d.style.display="block",d.style.background=a?"rgba(34,197,94,0.15)":"rgba(239,68,68,0.15)",d.style.color=a?"#86efac":"#fca5a5",d.textContent=a?t.explanation:"Prøv igen: Skete det kun ÉN gang (da) eller HVER gang som en vane (når)?"}}),l.appendChild(i)})}const H=[{title:'Puslespil 1 • Da-ledsætning med "ikke" før verbet',hint:'Start med hovedsætningen "Vi blev hjemme,", og sæt derefter "da"-ledsætningen sammen (Husk: Subjekt + ikke + Verbum!):',correct:["Vi blev hjemme,","da","bussen","ikke kom."]},{title:"Puslespil 2 • Når-ledsætning i front udløser inversion!",hint:'Start med ledsætningen "Når jeg kommer hjem,", og husk at bytte om på verbum og subjekt i hovedsætningen:',correct:["Når jeg kommer hjem,","ringer","jeg","til dig."]},{title:"Puslespil 3 • Når-vane i front med inversion",hint:'Start med "Når det regner,", og sæt derefter verbet FØR subjektet:',correct:["Når det regner,","tager","jeg altid","paraply med."]}];function M(r){const e=document.createElement("div");e.className="detektiv-container",e.innerHTML='<h2 style="text-align:center; color:#6ee7b7; margin-top:0;">Sætningsbyggeren: Ordstilling med Da & når</h2><div id="puz-list"></div>',r.appendChild(e);const l=e.querySelector("#puz-list");H.forEach(t=>{let i=[];const d=[...t.correct].sort(()=>Math.random()-.5),n=document.createElement("div");n.className="detektiv-card";function a(){const u=i.length===t.correct.length&&i.every((s,p)=>s===t.correct[p]);n.innerHTML=`
                    <div style="font-weight:800; color:#fde68a; margin-bottom:0.3rem;">${t.title}</div>
                    <p style="color:#cbd5e1; font-size:0.95rem; margin:0 0 1rem;">${t.hint}</p>
                    <div style="min-height:56px; background:#1e293b; border:2px dashed #10b981; border-radius:12px; padding:0.8rem; display:flex; gap:0.5rem; flex-wrap:wrap; align-items:center; margin-bottom:1rem;">
                        ${i.length===0?'<span style="color:#64748b;">Klik på brikkerne herunder i den rigtige rækkefølge...</span>':i.map((s,p)=>`<button class="detektiv-opt-btn" data-rm="${p}" style="padding:0.5rem 0.9rem; font-size:1rem; background:#059669;">${s}</button>`).join("")}
                    </div>
                    <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
                        ${d.map((s,p)=>{const V=i.includes(s);return`<button class="detektiv-opt-btn" data-add="${p}" ${V?'disabled style="opacity:0.3;"':'style="padding:0.55rem 1rem; font-size:1rem;"'}>${s}</button>`}).join("")}
                        <button class="detektiv-opt-btn" id="reset-puz" style="padding:0.55rem 1rem; font-size:0.9rem; background:#334155;">Nulstil</button>
                    </div>
                    ${u?`<div style="margin-top:1rem; color:#4ade80; font-weight:800;">Perfekt ordstilling! "${t.correct.join(" ")}"</div>`:""}
                `,n.querySelectorAll("[data-add]").forEach(s=>{s.onclick=()=>{i.push(d[Number(s.dataset.add)]),a()}}),n.querySelectorAll("[data-rm]").forEach(s=>{s.onclick=()=>{i.splice(Number(s.dataset.rm),1),a()}}),n.querySelector("#reset-puz").onclick=()=>{i=[],a()}}a(),l.appendChild(n)})}$(y),N.appendChild(g)}export{F as renderKonjunktionerDaNaarView};
