import{h as r,g as H,$ as B}from"./translations-bundle-fVTytiEd.js";import{c as T}from"./grammarToggle-QZILpqN5.js";import{c as N}from"./cleanIllustrationToggle-B7Y0veAJ.js";import{r as x}from"./designSystemIcons-BbycS5p3.js";import{b as _,a as j}from"./puzzle_slot_hints-D3OhLS_D.js";function ee(f,p,e="tid"){if(e==="tid"){F(f,p);return}if(e==="konjunktion"){W(f,p);return}if(e==="sted"){M(f,p);return}if(e==="holdning"){K(f,p);return}X(f,p)}function E(f){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const p=new SpeechSynthesisUtterance(f);p.lang="da-DK",p.rate=.9,window.speechSynthesis.speak(p)}function L(f,p){const e=document.createElement("div");return e.className="intro-tabs-nav",[{type:"tid",label:r("tid_page_title")||"1. Fokus på tid",sub:"Tidsadverbium forrest"},{type:"konjunktion",label:r("konj_page_title")||"2. Fokus på konjunktion",sub:"Ledsætning forrest"},{type:"holdning",label:r("alt_holdning_title")||"3. Fokus på holdning",sub:"Holdningsadverbium forrest"},{type:"sted",label:r("alt_sted_title")||"4. Fokus på sted",sub:"Sted forrest"}].forEach(a=>{const i=document.createElement("button");i.className=`intro-tab-btn ${f===a.type?"active":""}`,i.innerHTML=`<strong>${a.label}</strong> <span>${a.sub}</span>`,i.onclick=()=>{p("ordstilling_alt_intro",{subPath:a.type})},e.appendChild(i)}),e}function M(f,p){const e=document.createElement("div");e.className="view-container ordstilling-intro-view";const l=document.createElement("div");l.className="top-bar";const a=document.createElement("button");a.className="back-btn",a.innerHTML=`← ${r("back")}`,a.onclick=()=>p("ordstilling"),l.appendChild(a),e.appendChild(l);const i=document.createElement("h1");i.textContent=r("alt_sted_title")||"Fokus på sted",e.appendChild(i);const k=T(e);e.appendChild(k);const c=document.createElement("div");c.className="grammar-system-banner",c.innerHTML=`
        <div class="grammar-system-item"><span class="grammar-dot" style="background: #22c55e;"></span> <strong style="color: #4ade80;">Substantiv / Pronomen</strong></div>
        <div class="grammar-system-item"><span class="grammar-dot" style="background: #ef4444;"></span> <strong style="color: #f87171;">Verbum</strong></div>
        <div class="grammar-system-item"><span class="grammar-dot" style="background: #f97316;"></span> <strong style="color: #fb923c;">Adjektiv</strong></div>
        <div class="grammar-system-item"><span class="grammar-dot" style="background: #eab308;"></span> <strong style="color: #fde047;">Sted (Præposition)</strong></div>
        <div class="grammar-system-item"><span class="grammar-dot" style="background: #94a3b8;"></span> <strong style="color: #cbd5e1;">Tid (Tidsadverbium)</strong></div>
    `,e.appendChild(c),e.appendChild(L("sted",p));const m=document.createElement("div");m.className="intro-hero-card",m.innerHTML=`
        <h2>Når stedet kommer først i sætningen</h2>
        <p class="hero-desc">
            Ligesom før beskriver vi fotografiet ved at svare på 4 enkle spørgsmål.
            Når vi vælger at starte med <strong>stedet</strong>, gælder den vigtigste grundregel på dansk:<br>
            <strong>Handlingen (hvad laver personen?) skal ALTID stå på 2. plads!</strong><br>
            Derfor bytter handlingen og personen plads:
        </p>
    `,e.appendChild(m);const d=document.createElement("div");d.className="hero-image-wrapper photo-overlay-container",d.innerHTML=`
        <div class="photo-overlay-wrap">
            <img src="assets/foto_metafor_clean.jpg" alt="Fokus på sted: På gaden cykler en kvinde om morgenen" class="hero-image">
            <svg class="photo-overlay-svg" viewBox="0 0 1376 768" preserveAspectRatio="none">
                <defs>
                    <marker id="arrowhead-sted-yellow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#eab308" />
                    </marker>
                    <marker id="arrowhead-sted-red" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#ef4444" />
                    </marker>
                    <marker id="arrowhead-sted-green" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#22c55e" />
                    </marker>
                    <marker id="arrowhead-sted-gray" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
                    </marker>
                </defs>
                <!-- Arrow 1: Fra Boks 1 (Sted) til gaden -->
                <line x1="300" y1="600" x2="520" y2="610" stroke="#eab308" stroke-width="4" marker-end="url(#arrowhead-sted-yellow)" />
                <!-- Arrow 2: Fra Boks 2 (Handling) til cykel/pedaler -->
                <line x1="880" y1="450" x2="740" y2="480" stroke="#ef4444" stroke-width="4" marker-end="url(#arrowhead-sted-red)" />
                <!-- Arrow 3: Fra Boks 3 (Hvem/hvad - Subjekt) til kvinde -->
                <line x1="430" y1="130" x2="620" y2="340" stroke="#22c55e" stroke-width="4" marker-end="url(#arrowhead-sted-green)" />
                <!-- Arrow 4: Fra Boks 4 (Hvornår - tid) til himmel/bygning -->
                <line x1="1130" y1="120" x2="1180" y2="150" stroke="#94a3b8" stroke-width="4" marker-end="url(#arrowhead-sted-gray)" />
            </svg>
            <!-- Box 1: Hvor sker det? (Sted forrest) -->
            <div class="photo-bubble bubble-3">
                <div class="bubble-q">1. Hvor sker det?</div>
                <div class="bubble-ans ans-yellow">På gaden</div>
            </div>
            <!-- Box 2: Hvad laver personen eller tingen? (Handlingen nr. 2!) -->
            <div class="photo-bubble bubble-2">
                <div class="bubble-q">2. Hvad laver personen?</div>
                <div class="bubble-ans ans-red">cykler</div>
            </div>
            <!-- Box 3: Hvem eller hvad taler vi om? (Subjekt nr. 3) -->
            <div class="photo-bubble bubble-1">
                <div class="bubble-q">3. Hvem taler vi om?</div>
                <div class="bubble-ans ans-green">en kvinde</div>
            </div>
            <!-- Box 4: Hvornår sker det? -->
            <div class="photo-bubble bubble-4">
                <div class="bubble-q">4. Hvornår sker det?</div>
                <div class="bubble-ans ans-gray">om morgenen</div>
            </div>
        </div>
    `;const v=d.querySelector(".photo-overlay-wrap"),y=N(v);d.insertBefore(y,v),e.appendChild(d);const u=document.createElement("div");u.className="simple-steps-grid",[{num:"1",q:"Hvor sker det?",ans:"På gaden",colorClass:"step-yellow",icon:x("mapPin","📍",{size:16}),note:"Stedet sættes forrest",grammar:"Præposition (sted)"},{num:"2",q:"Hvad laver personen eller tingen?",ans:"cykler",colorClass:"step-red",icon:x("bicycle","🚲",{size:16}),note:"Handlingen SKAL være nr. 2!",grammar:"Verbum (inversion: 2. plads!)"},{num:"3",q:"Hvad eller hvem taler vi om?",ans:"en kvinde",colorClass:"step-green",icon:x("user","👤",{size:16}),note:"Personen rykker om bagved",grammar:"Substantiv / Pronomen (subjekt)"},{num:"4",q:"Hvornår sker det?",ans:"om morgenen",colorClass:"step-gray",icon:x("clock","⏰",{size:16}),note:"Tiden kommer til sidst",grammar:"Tidsadverbium"}].forEach(s=>{const $=document.createElement("div");$.className=`simple-step-card ${s.colorClass}`,$.innerHTML=`
            <div class="step-badge">${s.num}</div>
            <div class="step-card-content">
                <div class="step-q">${s.icon} ${s.q}</div>
                <div class="step-ans">${s.ans}</div>
                <small style="color: #94a3b8; font-size: 0.8rem;">${s.note}</small>
                <div class="grammar-badge">${x("tag","🏷️",{size:13})} ${s.grammar}</div>
            </div>
        `,u.appendChild($)}),e.appendChild(u);const h=document.createElement("div");h.className="finished-sentence-banner",h.innerHTML=`
        <div class="banner-label">Den færdige sætning:</div>
        <div class="banner-sentence">
            <span class="word-yellow">På gaden</span> 
            <span class="word-red">cykler</span> 
            <span class="word-green">en kvinde</span> 
            <span class="word-gray">om morgenen</span>.
        </div>
        <button class="listen-btn" title="Hør udtale">
            <span>${x("volume","🔊",{size:16})}</span> Hør sætningen
        </button>
    `;const C=h.querySelector(".listen-btn");C.onclick=()=>E("På gaden cykler en kvinde om morgenen"),e.appendChild(h);const b=document.createElement("div");b.className="section-divider",b.innerHTML=`
        <h2>Prøv selv at lave en sætning med fokus på sted</h2>
        <p>Husk: Stedet kommer først, og handlingen er ALTID nummer 2!</p>
    `,e.appendChild(b);const z=document.createElement("div");z.className="exercise-sub-tabs";const w=document.createElement("button");w.className="ex-sub-tab active",w.textContent="Trin-for-trin bygger";const o=document.createElement("button");o.className="ex-sub-tab",o.textContent="Puslespil: Rigtig rækkefølge",z.appendChild(w),z.appendChild(o),e.appendChild(z);const t=document.createElement("div");t.className="exercise-panel active";const n=document.createElement("div");n.className="exercise-panel",n.style.display="none",e.appendChild(t),e.appendChild(n),w.onclick=()=>{w.classList.add("active"),o.classList.remove("active"),t.style.display="block",n.style.display="none"},o.onclick=()=>{o.classList.add("active"),w.classList.remove("active"),n.style.display="block",t.style.display="none"},A(t),P(n),f.appendChild(e),S()}function A(f){const p=[{q:"1. Hvor sker det? (Stedet forrest)",colorClass:"step-yellow",grammar:"Præposition (sted)",options:["På gaden","I parken","På skolen","Derhjemme","I haven","På caféen"]},{q:"2. Hvad laver personen eller tingen? (Handlingen er altid nr. 2!)",colorClass:"step-red",grammar:"Verbum (inversion)",options:["cykler","løber","arbejder","sover","kører","sidder"]},{q:"3. Hvad eller hvem taler vi om? (Personen/tingen)",colorClass:"step-green",grammar:"Substantiv / Pronomen",options:["en kvinde","en mand","læreren","katten","bussen","folk"]},{q:"4. Hvornår sker det? (Tiden til sidst)",colorClass:"step-gray",grammar:"Tidsadverbium",options:["om morgenen","om aftenen","hver dag","lige nu","i dag","om natten"]}];let e=["På gaden","cykler","en kvinde","om morgenen"];const l=document.createElement("div");l.className="step-builder-card";const a=document.createElement("div");a.className="builder-live-sentence";function i(){a.innerHTML=`
            <div class="live-label">Din sætning med fokus på sted:</div>
            <div class="live-text">
                <span class="word-yellow">${e[0]}</span> 
                <span class="word-red">${e[1]}</span> 
                <span class="word-green">${e[2]}</span> 
                <span class="word-gray">${e[3]}</span>.
            </div>
            <button class="listen-btn-small" title="Lyt"><span>${x("volume","🔊",{size:14})}</span> Hør udtale</button>
        `;const c=a.querySelector(".listen-btn-small");c.onclick=()=>E(`${e[0]} ${e[1]} ${e[2]} ${e[3]}`)}const k=document.createElement("div");k.className="builder-questions-list",p.forEach((c,m)=>{const d=document.createElement("div");d.className=`builder-q-row ${c.colorClass}`;const v=document.createElement("div");v.className="builder-q-title",v.innerHTML=`${c.q} <span class="grammar-badge-inline">${c.grammar}</span>`,d.appendChild(v);const y=document.createElement("div");y.className="builder-btn-grid",c.options.forEach(u=>{const g=document.createElement("button");g.className=`chip-btn ${e[m]===u?"selected":""}`,g.textContent=u,g.onclick=()=>{e[m]=u,d.querySelectorAll(".chip-btn").forEach(h=>h.classList.remove("selected")),g.classList.add("selected"),i()},y.appendChild(g)}),d.appendChild(y),k.appendChild(d)}),l.appendChild(k),l.appendChild(a),f.appendChild(l),i()}function P(f){const p=[{correct:["På gaden","cykler","en kvinde","om morgenen"],scrambled:["om morgenen","På gaden","en kvinde","cykler"]},{correct:["I parken","løber","en mand","hver dag"],scrambled:["løber","hver dag","I parken","en mand"]},{correct:["På skolen","arbejder","læreren","i dag"],scrambled:["læreren","På skolen","i dag","arbejder"]},{correct:["I sengen","sover","babyen","lige nu"],scrambled:["lige nu","sover","I sengen","babyen"]},{correct:["I sofaen","sover","katten","om natten"],scrambled:["katten","om natten","sover","I sofaen"]},{correct:["På stationen","ankommer","toget","klokken otte"],scrambled:["klokken otte","På stationen","ankommer","toget"]},{correct:["I haven","leger","børnene","om eftermiddagen"],scrambled:["om eftermiddagen","børnene","I haven","leger"]},{correct:["På vejen","kører","bussen","lige nu"],scrambled:["bussen","På vejen","lige nu","kører"]},{correct:["I svømmehallen","svømmer","pigen","i dag"],scrambled:["i dag","svømmer","pigen","I svømmehallen"]},{correct:["På caféen","sidder","folk","om morgenen"],scrambled:["folk","sidder","om morgenen","På caféen"]}];let e=0,l=[null,null,null,null];const a=new Set,i=document.createElement("div");i.className="puzzle-wrapper";function k(){i.innerHTML="",l=[null,null,null,null];const c=p[e],m=document.createElement("div");m.className="puzzle-header";const d=document.createElement("div");d.className="puzzle-pills-row",p.forEach((o,t)=>{const n=document.createElement("button");n.className=`puzzle-pill ${t===e?"active":""} ${a.has(t)?"completed":""}`,n.textContent=t+1,n.title=`Gå til opgave ${t+1}`,n.onclick=()=>{e=t,k()},d.appendChild(n)}),m.appendChild(d);const v=document.createElement("div");v.className="puzzle-counter",v.textContent=`Opgave ${e+1} af ${p.length}`,m.appendChild(v);const y=document.createElement("div");y.className="puzzle-guide",y.innerHTML=`
            Klik på ordene i den rigtige rækkefølge med fokus på sted:
            <br><small>1. Hvor? → 2. Hvad sker der? → 3. Hvem/hvad? → 4. Hvornår?</small>
        `,m.appendChild(y),i.appendChild(m);const u=document.createElement("div");u.className="puzzle-slots";const g=H(),h=[_("hvor","1. ","[STED]",g),_("hvad_laver","2. ","[VERBUM - V2]",g),_("hvem_hvad","3. ","[SUBJEKT]",g),_("hvornaar","4. ","[TID]",g)];h.forEach((o,t)=>{const n=document.createElement("div"),s=t===0?"sted-slot-yellow":t===1?"sted-slot-red":t===2?"sted-slot-green":"sted-slot-gray";n.className=`puzzle-slot ${s}`,n.innerHTML=`
                <span class="slot-hint">${o.danish}</span>
                <span class="slot-trans">${o.translation}</span>
                <span class="slot-role">${o.role}</span>
            `,n.dataset.idx=t,n.onclick=()=>{l[t]&&(l[t]=null,z())},u.appendChild(n)}),i.appendChild(u);const C=document.createElement("div");C.className="puzzle-bank",i.appendChild(C);const b=document.createElement("div");b.className="puzzle-feedback",i.appendChild(b);function z(){u.querySelectorAll(".puzzle-slot").forEach((o,t)=>{const n=l[t],s=h[t];n?(o.classList.add("filled"),o.innerHTML=j(n,s.role,t+1)):(o.classList.remove("filled"),o.innerHTML=`
                        <span class="slot-hint">${s.danish}</span>
                        <span class="slot-trans">${s.translation}</span>
                        <span class="slot-role">${s.role}</span>
                    `)}),C.innerHTML="",c.scrambled.forEach(o=>{const t=l.includes(o),n=document.createElement("button");n.className=`puzzle-word-btn ${t?"placed":""}`,n.textContent=o,n.disabled=t,n.onclick=()=>{const s=l.indexOf(null);s!==-1&&(l[s]=o,z(),w())},C.appendChild(n)})}function w(){if(l.includes(null)){b.innerHTML="";return}const o=l.every((n,s)=>n===c.correct[s]),t=`${l[0]} ${l[1]} ${l[2]} ${l[3]}.`;o?(a.add(e),d.querySelectorAll(".puzzle-pill").forEach((n,s)=>{a.has(s)&&n.classList.add("completed")}),b.innerHTML=`
                    <div class="feedback-msg success">
                        Rigtigt! "<strong>${t}</strong>"
                    </div>
                    <div class="puzzle-action-row">
                        <button class="listen-btn-small" id="puzzle-listen-btn"><span>${x("volume","🔊",{size:14})}</span> Hør udtale</button>
                        <button class="next-task-btn" id="puzzle-next-btn">
                            ${e<p.length-1?"Næste opgave →":"Start forfra"}
                        </button>
                    </div>
                `,b.querySelector("#puzzle-listen-btn").onclick=()=>E(t),b.querySelector("#puzzle-next-btn").onclick=()=>{e=(e+1)%p.length,k()}):(b.innerHTML=`
                    <div class="feedback-msg error">
                        Ikke helt rigtigt endnu. Husk rækkefølgen: Stedet først (1) → Handlingen ALTID som nr. 2!
                    </div>
                    <button class="retry-task-btn" id="puzzle-retry-btn">Prøv igen</button>
                `,b.querySelector("#puzzle-retry-btn").onclick=()=>{l=[null,null,null,null],b.innerHTML="",z()})}z()}k(),f.appendChild(i)}function F(f,p){const e=document.createElement("div");e.className="view-container ordstilling-intro-view";const l=document.createElement("div");l.className="top-bar";const a=document.createElement("button");a.className="back-btn",a.innerHTML=`← ${r("back")}`,a.onclick=()=>p("ordstilling"),l.appendChild(a),e.appendChild(l);const i=document.createElement("h1");i.textContent=r("tid_page_title"),e.appendChild(i);const k=T(e);e.appendChild(k);const c=document.createElement("div");c.className="grammar-system-banner",c.innerHTML=`
        <div class="grammar-system-item"><span class="grammar-dot" style="background: #22c55e;"></span> <strong style="color: #4ade80;">Substantiv / Pronomen</strong></div>
        <div class="grammar-system-item"><span class="grammar-dot" style="background: #ef4444;"></span> <strong style="color: #f87171;">Verbum</strong></div>
        <div class="grammar-system-item"><span class="grammar-dot" style="background: #f97316;"></span> <strong style="color: #fb923c;">Adjektiv</strong></div>
        <div class="grammar-system-item"><span class="grammar-dot" style="background: #eab308;"></span> <strong style="color: #fde047;">Sted (Præposition)</strong></div>
        <div class="grammar-system-item"><span class="grammar-dot" style="background: #94a3b8;"></span> <strong style="color: #cbd5e1;">Tid (Tidsadverbium)</strong></div>
    `,e.appendChild(c),e.appendChild(L("tid",p));const m=document.createElement("div");m.className="intro-hero-card",m.innerHTML=`
        <h2>${r("tid_hero_title")}</h2>
        <p class="hero-desc">
            ${r("tid_hero_desc")}
        </p>
    `,e.appendChild(m);const d=document.createElement("div");d.className="hero-image-wrapper photo-overlay-container",d.innerHTML=`
        <div class="photo-overlay-wrap">
            <img src="assets/foto_metafor_clean.jpg" alt="${r("tid_hero_img_alt")}" class="hero-image">
            <svg class="photo-overlay-svg" viewBox="0 0 1376 768" preserveAspectRatio="none">
                <defs>
                    <marker id="arrowhead-tid-gray" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
                    </marker>
                    <marker id="arrowhead-tid-red" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#ef4444" />
                    </marker>
                    <marker id="arrowhead-tid-green" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#22c55e" />
                    </marker>
                    <marker id="arrowhead-tid-yellow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#eab308" />
                    </marker>
                </defs>
                <!-- Arrow 1: Fra Boks 1 (Hvornår - tid) til himmel/bygning -->
                <line x1="1130" y1="120" x2="1180" y2="150" stroke="#94a3b8" stroke-width="4" marker-end="url(#arrowhead-tid-gray)" />
                <!-- Arrow 2: Fra Boks 2 (Handling) til cykel/pedaler -->
                <line x1="880" y1="450" x2="740" y2="480" stroke="#ef4444" stroke-width="4" marker-end="url(#arrowhead-tid-red)" />
                <!-- Arrow 3: Fra Boks 3 (Hvem/hvad - Subjekt) til kvinde -->
                <line x1="430" y1="130" x2="620" y2="340" stroke="#22c55e" stroke-width="4" marker-end="url(#arrowhead-tid-green)" />
                <!-- Arrow 4: Fra Boks 4 (Sted) til gaden -->
                <line x1="300" y1="600" x2="520" y2="610" stroke="#eab308" stroke-width="4" marker-end="url(#arrowhead-tid-yellow)" />
            </svg>
            <!-- Box 1: Hvornår sker det? (Tid forrest) -->
            <div class="photo-bubble bubble-4">
                <div class="bubble-q">1. ${r("tid_q1")}</div>
                <div class="bubble-ans ans-gray">Om morgenen</div>
            </div>
            <!-- Box 2: Hvad laver personen eller tingen? (Handlingen er altid nr. 2!) -->
            <div class="photo-bubble bubble-2">
                <div class="bubble-q">2. ${r("tid_q2")}</div>
                <div class="bubble-ans ans-red">cykler</div>
            </div>
            <!-- Box 3: Hvad eller hvem taler vi om? (Personen rykker bagved) -->
            <div class="photo-bubble bubble-1">
                <div class="bubble-q">3. ${r("tid_q3")}</div>
                <div class="bubble-ans ans-green">en kvinde</div>
            </div>
            <!-- Box 4: Hvor sker det? (Stedet til sidst) -->
            <div class="photo-bubble bubble-3">
                <div class="bubble-q">4. ${r("tid_q4")}</div>
                <div class="bubble-ans ans-yellow">på gaden</div>
            </div>
        </div>
    `;const v=d.querySelector(".photo-overlay-wrap"),y=N(v);d.insertBefore(y,v),e.appendChild(d);const u=document.createElement("div");u.className="simple-steps-grid",[{num:"1",q:r("tid_q1"),ans:"Om morgenen",colorClass:"step-gray",icon:x("clock","⏰",{size:16}),note:r("tid_note_1"),grammar:r("tid_g1")},{num:"2",q:r("tid_q2"),ans:"cykler",colorClass:"step-red",icon:x("bicycle","🚲",{size:16}),note:r("tid_note_2"),grammar:r("tid_g2")},{num:"3",q:r("tid_q3"),ans:"en kvinde",colorClass:"step-green",icon:x("user","👤",{size:16}),note:r("tid_note_3"),grammar:r("tid_g3")},{num:"4",q:r("tid_q4"),ans:"på gaden",colorClass:"step-yellow",icon:x("mapPin","📍",{size:16}),note:r("tid_note_4"),grammar:r("tid_g4")}].forEach(s=>{const $=document.createElement("div");$.className=`simple-step-card ${s.colorClass}`,$.innerHTML=`
            <div class="step-badge">${s.num}</div>
            <div class="step-card-content">
                <div class="step-q">${s.icon} ${s.q}</div>
                <div class="step-ans">${s.ans}</div>
                <small style="color: #94a3b8; font-size: 0.8rem;">${s.note}</small>
                <div class="grammar-badge">${x("tag","🏷️",{size:13})} ${s.grammar}</div>
            </div>
        `,u.appendChild($)}),e.appendChild(u);const h=document.createElement("div");h.className="finished-sentence-banner",h.innerHTML=`
        <div class="banner-label">${r("tid_finished_label")}</div>
        <div class="banner-sentence">
            <span class="word-gray">Om morgenen</span> 
            <span class="word-red">cykler</span> 
            <span class="word-green">en kvinde</span> 
            <span class="word-yellow">på gaden</span>.
        </div>
        ${H()!=="da"?`<div class="banner-sentence-trans" style="font-size: 1.05rem; color: #cbd5e1; font-style: italic; margin-top: 0.4rem; margin-bottom: 0.8rem;">"${r("tid_s0")}"</div>`:""}
        <button class="listen-btn" title="${r("tid_listen_btn")}">
            <span>${x("volume","🔊",{size:16})}</span> ${r("tid_listen_btn")}
        </button>
    `;const C=h.querySelector(".listen-btn");C.onclick=()=>E("Om morgenen cykler en kvinde på gaden"),e.appendChild(h);const b=document.createElement("div");b.className="section-divider",b.innerHTML=`
        <h2>${r("tid_try_title")}</h2>
        <p>${r("tid_try_desc")}</p>
    `,e.appendChild(b);const z=document.createElement("div");z.className="exercise-sub-tabs";const w=document.createElement("button");w.className="ex-sub-tab active",w.textContent=r("tid_tab_builder");const o=document.createElement("button");o.className="ex-sub-tab",o.textContent=r("tid_tab_puzzle"),z.appendChild(w),z.appendChild(o),e.appendChild(z);const t=document.createElement("div");t.className="exercise-panel active";const n=document.createElement("div");n.className="exercise-panel",n.style.display="none",e.appendChild(t),e.appendChild(n),w.onclick=()=>{w.classList.add("active"),o.classList.remove("active"),t.style.display="block",n.style.display="none"},o.onclick=()=>{o.classList.add("active"),w.classList.remove("active"),n.style.display="block",t.style.display="none"},D(t),I(n),f.appendChild(e),S()}function D(f){const p=[{q:`1. ${r("tid_q1")} (${r("tid_builder_hint_1")})`,colorClass:"step-gray",grammar:r("tid_g1"),options:["Om morgenen","Om aftenen","Hver dag","Lige nu","I dag","Om eftermiddagen"]},{q:`2. ${r("tid_q2")} (${r("tid_builder_hint_2")})`,colorClass:"step-red",grammar:r("tid_g2"),options:["cykler","løber","arbejder","sover","kører","venter"]},{q:`3. ${r("tid_q3")} (${r("tid_builder_hint_3")})`,colorClass:"step-green",grammar:r("tid_g3"),options:["en kvinde","en mand","en hund","læreren","bussen","folk"]},{q:`4. ${r("tid_q4")} (${r("tid_builder_hint_4")})`,colorClass:"step-yellow",grammar:r("tid_g4"),options:["på gaden","i parken","på skolen","derhjemme","i haven","på vejen"]}];let e=["Om morgenen","cykler","en kvinde","på gaden"];const l=document.createElement("div");l.className="step-builder-card";const a=document.createElement("div");a.className="builder-live-sentence";function i(){a.innerHTML=`
            <div class="live-label">${r("tid_builder_live_label")}</div>
            <div class="live-text">
                <span class="word-gray">${e[0]}</span> 
                <span class="word-red">${e[1]}</span> 
                <span class="word-green">${e[2]}</span> 
                <span class="word-yellow">${e[3]}</span>.
            </div>
            <button class="listen-btn-small" title="${r("tid_listen_pronunciation")}"><span>${x("volume","🔊",{size:14})}</span> ${r("tid_listen_pronunciation")}</button>
        `;const c=a.querySelector(".listen-btn-small");c.onclick=()=>E(`${e[0]} ${e[1]} ${e[2]} ${e[3]}`)}const k=document.createElement("div");k.className="builder-questions-list",p.forEach((c,m)=>{const d=document.createElement("div");d.className=`builder-q-row ${c.colorClass}`;const v=document.createElement("div");v.className="builder-q-title",v.innerHTML=`${c.q} <span class="grammar-badge-inline">${c.grammar}</span>`,d.appendChild(v);const y=document.createElement("div");y.className="builder-btn-grid",c.options.forEach(u=>{const g=document.createElement("button");g.className=`chip-btn ${e[m]===u?"selected":""}`,g.textContent=u;const h=B[H()]?.[u];h&&H()!=="da"&&(g.title=h),g.onclick=()=>{e[m]=u,d.querySelectorAll(".chip-btn").forEach(C=>C.classList.remove("selected")),g.classList.add("selected"),i()},y.appendChild(g)}),d.appendChild(y),k.appendChild(d)}),l.appendChild(k),l.appendChild(a),f.appendChild(l),i()}function I(f){const p=[{correct:["Om morgenen","cykler","en kvinde","på gaden"],scrambled:["på gaden","Om morgenen","en kvinde","cykler"]},{correct:["Hver dag","løber","en mand","i parken"],scrambled:["en mand","Hver dag","i parken","løber"]},{correct:["I dag","arbejder","læreren","på skolen"],scrambled:["læreren","på skolen","I dag","arbejder"]},{correct:["Lige nu","sover","babyen","i sengen"],scrambled:["i sengen","Lige nu","sover","babyen"]},{correct:["Om natten","sover","katten","i sofaen"],scrambled:["katten","Om natten","sover","i sofaen"]},{correct:["Klokken otte","ankommer","toget","på stationen"],scrambled:["ankommer","på stationen","Klokken otte","toget"]},{correct:["Om eftermiddagen","leger","børnene","i haven"],scrambled:["børnene","Om eftermiddagen","i haven","leger"]},{correct:["Lige nu","kører","bussen","på vejen"],scrambled:["på vejen","bussen","Lige nu","kører"]},{correct:["I dag","svømmer","pigen","i svømmehallen"],scrambled:["svømmer","pigen","i svømmehallen","I dag"]},{correct:["Hver morgen","venter","folk","på gaden"],scrambled:["venter","folk","på gaden","Hver morgen"]}];let e=0,l=[null,null,null,null];const a=new Set,i=document.createElement("div");i.className="puzzle-wrapper";function k(){i.innerHTML="",l=[null,null,null,null];const c=p[e],m=document.createElement("div");m.className="puzzle-header";const d=document.createElement("div");d.className="puzzle-pills-row",p.forEach((o,t)=>{const n=document.createElement("button");n.className=`puzzle-pill ${t===e?"active":""} ${a.has(t)?"completed":""}`,n.textContent=t+1,n.title=`${r("tid_puzzle_pill_title")} ${t+1}`,n.onclick=()=>{e=t,k()},d.appendChild(n)}),m.appendChild(d);const v=document.createElement("div");v.className="puzzle-counter",v.textContent=r("tid_puzzle_counter",{current:e+1,total:p.length}),m.appendChild(v);const y=document.createElement("div");y.className="puzzle-guide",y.innerHTML=`
            ${r("tid_puzzle_guide")}
            <br><small>${r("tid_puzzle_guide_sub")}</small>
        `,m.appendChild(y),i.appendChild(m);const u=document.createElement("div");u.className="puzzle-slots";const g=H(),h=[_("hvornaar","1. ",`[${r("tid_g1")||"TID"}]`,g),_("hvad_laver","2. ",`[${r("tid_g2")||"VERBUM - V2"}]`,g),_("hvem_hvad","3. ",`[${r("tid_g3")||"SUBJEKT"}]`,g),_("hvor","4. ",`[${r("tid_g4")||"STED"}]`,g)];h.forEach((o,t)=>{const n=document.createElement("div"),s=t===0?"tid-slot-gray":t===1?"tid-slot-red":t===2?"tid-slot-green":"tid-slot-yellow";n.className=`puzzle-slot ${s}`,n.innerHTML=`
                <span class="slot-hint">${o.danish}</span>
                <span class="slot-trans">${o.translation}</span>
                <span class="slot-role">${o.role}</span>
            `,n.dataset.idx=t,n.onclick=()=>{l[t]&&(l[t]=null,z())},u.appendChild(n)}),i.appendChild(u);const C=document.createElement("div");C.className="puzzle-bank",i.appendChild(C);const b=document.createElement("div");b.className="puzzle-feedback",i.appendChild(b);function z(){u.querySelectorAll(".puzzle-slot").forEach((o,t)=>{const n=l[t],s=h[t];n?(o.classList.add("filled"),o.innerHTML=j(n,s.role,t+1)):(o.classList.remove("filled"),o.innerHTML=`
                        <span class="slot-hint">${s.danish}</span>
                        <span class="slot-trans">${s.translation}</span>
                        <span class="slot-role">${s.role}</span>
                    `)}),C.innerHTML="",c.scrambled.forEach(o=>{const t=l.includes(o),n=document.createElement("button");n.className=`puzzle-word-btn ${t?"placed":""}`,n.textContent=o,n.disabled=t,n.onclick=()=>{const s=l.indexOf(null);s!==-1&&(l[s]=o,z(),w())},C.appendChild(n)})}function w(){if(l.includes(null)){b.innerHTML="";return}const o=l.every((n,s)=>n===c.correct[s]),t=`${l[0]} ${l[1]} ${l[2]} ${l[3]}.`;if(o){a.add(e),d.querySelectorAll(".puzzle-pill").forEach(($,q)=>{a.has(q)&&$.classList.add("completed")});const n=`tid_s${e+1}`,s=H()!=="da"?r(n):"";b.innerHTML=`
                    <div class="feedback-msg success">
                        ${r("tid_puzzle_correct")} "<strong>${t}</strong>"
                        ${s?`<div class="puzzle-trans-text" style="font-size: 1rem; color: #cbd5e1; font-style: italic; margin-top: 0.4rem;">"${s}"</div>`:""}
                    </div>
                    <div class="puzzle-action-row">
                        <button class="listen-btn-small" id="puzzle-listen-btn"><span>${x("volume","🔊",{size:14})}</span> ${r("tid_listen_pronunciation")}</button>
                        <button class="next-task-btn" id="puzzle-next-btn">
                            ${e<p.length-1?r("tid_next_task"):r("tid_start_over")}
                        </button>
                    </div>
                `,b.querySelector("#puzzle-listen-btn").onclick=()=>E(t),b.querySelector("#puzzle-next-btn").onclick=()=>{e=(e+1)%p.length,k()}}else b.innerHTML=`
                    <div class="feedback-msg error">
                        ${r("tid_puzzle_error")}
                    </div>
                    <button class="retry-task-btn" id="puzzle-retry-btn">${r("tid_retry")}</button>
                `,b.querySelector("#puzzle-retry-btn").onclick=()=>{l=[null,null,null,null],b.innerHTML="",z()}}z()}k(),f.appendChild(i)}function W(f,p){const e=document.createElement("div");e.className="view-container ordstilling-intro-view";const l=document.createElement("div");l.className="top-bar";const a=document.createElement("button");a.className="back-btn",a.innerHTML=`← ${r("back")}`,a.onclick=()=>p("ordstilling"),l.appendChild(a),e.appendChild(l);const i=document.createElement("h1");i.textContent=r("konj_page_title"),e.appendChild(i);const k=T(e);e.appendChild(k);const c=document.createElement("div");c.className="grammar-system-banner",c.innerHTML=`
        <div class="grammar-system-item"><span class="grammar-dot" style="background: #8b5cf6;"></span> <strong style="color: #c084fc;">Konjunktion + ledsætning</strong></div>
        <div class="grammar-system-item"><span class="grammar-dot" style="background: #ef4444;"></span> <strong style="color: #f87171;">Verbum</strong></div>
        <div class="grammar-system-item"><span class="grammar-dot" style="background: #22c55e;"></span> <strong style="color: #4ade80;">Substantiv / Pronomen</strong></div>
        <div class="grammar-system-item"><span class="grammar-dot" style="background: #eab308;"></span> <strong style="color: #fde047;">Sted (Præposition)</strong></div>
        <div class="grammar-system-item"><span class="grammar-dot" style="background: #94a3b8;"></span> <strong style="color: #cbd5e1;">Tid (Tidsadverbium)</strong></div>
    `,e.appendChild(c),e.appendChild(L("konjunktion",p));const m=document.createElement("div");m.className="intro-hero-card",m.innerHTML=`
        <h2>${r("konj_hero_title")}</h2>
        <p class="hero-desc">
            ${r("konj_hero_desc")}
        </p>
    `,e.appendChild(m);const d=document.createElement("div");d.className="hero-image-wrapper photo-overlay-container",d.innerHTML=`
        <div class="photo-overlay-wrap">
            <img src="assets/foto_metafor_clean.jpg" alt="${r("konj_hero_img_alt")}" class="hero-image">
            <svg class="photo-overlay-svg" viewBox="0 0 1376 768" preserveAspectRatio="none">
                <defs>
                    <marker id="arrowhead-konj-purple" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#8b5cf6" />
                    </marker>
                    <marker id="arrowhead-konj-red" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#ef4444" />
                    </marker>
                    <marker id="arrowhead-konj-green" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#22c55e" />
                    </marker>
                    <marker id="arrowhead-konj-yellow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#eab308" />
                    </marker>
                </defs>
                <!-- Arrow 1: Fra Boks 1 (Ledsætning) til himmel/baggrund -->
                <line x1="1130" y1="120" x2="1180" y2="150" stroke="#8b5cf6" stroke-width="4" marker-end="url(#arrowhead-konj-purple)" />
                <!-- Arrow 2: Fra Boks 2 (Handling) til cykel/pedaler -->
                <line x1="880" y1="450" x2="740" y2="480" stroke="#ef4444" stroke-width="4" marker-end="url(#arrowhead-konj-red)" />
                <!-- Arrow 3: Fra Boks 3 (Hvem/hvad - Subjekt) til kvinde -->
                <line x1="430" y1="130" x2="620" y2="340" stroke="#22c55e" stroke-width="4" marker-end="url(#arrowhead-konj-green)" />
                <!-- Arrow 4: Fra Boks 4 (Sted) til gaden -->
                <line x1="300" y1="600" x2="520" y2="610" stroke="#eab308" stroke-width="4" marker-end="url(#arrowhead-konj-yellow)" />
            </svg>
            <!-- Box 1: Hvornår eller hvorfor? (Ledsætning forrest = 1. plads!) -->
            <div class="photo-bubble bubble-4">
                <div class="bubble-q">1. ${r("konj_q1")}</div>
                <div class="bubble-ans ans-purple">Da det regnede,</div>
            </div>
            <!-- Box 2: Hvad laver personen eller tingen? (Handlingen er altid nr. 2!) -->
            <div class="photo-bubble bubble-2">
                <div class="bubble-q">2. ${r("konj_q2")}</div>
                <div class="bubble-ans ans-red">cyklede</div>
            </div>
            <!-- Box 3: Hvad eller hvem taler vi om? (Personen rykker om bagved) -->
            <div class="photo-bubble bubble-1">
                <div class="bubble-q">3. ${r("konj_q3")}</div>
                <div class="bubble-ans ans-green">en kvinde</div>
            </div>
            <!-- Box 4: Hvor sker det? (Stedet til sidst) -->
            <div class="photo-bubble bubble-3">
                <div class="bubble-q">4. ${r("konj_q4")}</div>
                <div class="bubble-ans ans-yellow">på gaden</div>
            </div>
        </div>
    `;const v=d.querySelector(".photo-overlay-wrap"),y=N(v);d.insertBefore(y,v),e.appendChild(d);const u=document.createElement("div");u.className="simple-steps-grid",[{num:"1",q:r("konj_q1"),ans:"Da det regnede,",colorClass:"step-purple",icon:x("link","🔗",{size:16}),note:r("konj_note_1"),grammar:r("konj_g1")},{num:"2",q:r("konj_q2"),ans:"cyklede",colorClass:"step-red",icon:x("bicycle","🚲",{size:16}),note:r("konj_note_2"),grammar:r("konj_g2")},{num:"3",q:r("konj_q3"),ans:"en kvinde",colorClass:"step-green",icon:x("user","👤",{size:16}),note:r("konj_note_3"),grammar:r("konj_g3")},{num:"4",q:r("konj_q4"),ans:"på gaden",colorClass:"step-yellow",icon:x("mapPin","📍",{size:16}),note:r("konj_note_4"),grammar:r("konj_g4")}].forEach(s=>{const $=document.createElement("div");$.className=`simple-step-card ${s.colorClass}`,$.innerHTML=`
            <div class="step-badge">${s.num}</div>
            <div class="step-card-content">
                <div class="step-q">${s.icon} ${s.q}</div>
                <div class="step-ans">${s.ans}</div>
                <small style="color: #94a3b8; font-size: 0.8rem;">${s.note}</small>
                <div class="grammar-badge">${x("tag","🏷️",{size:13})} ${s.grammar}</div>
            </div>
        `,u.appendChild($)}),e.appendChild(u);const h=document.createElement("div");h.className="finished-sentence-banner",h.innerHTML=`
        <div class="banner-label">${r("konj_finished_label")}</div>
        <div class="banner-sentence">
            <span class="word-purple">Da det regnede,</span> 
            <span class="word-red">cyklede</span> 
            <span class="word-green">en kvinde</span> 
            <span class="word-yellow">på gaden</span>.
        </div>
        ${H()!=="da"?`<div class="banner-sentence-trans" style="font-size: 1.05rem; color: #cbd5e1; font-style: italic; margin-top: 0.4rem; margin-bottom: 0.8rem;">"${r("konj_s0")}"</div>`:""}
        <button class="listen-btn" title="${r("konj_listen_btn")}">
            <span>${x("volume","🔊",{size:16})}</span> ${r("konj_listen_btn")}
        </button>
    `;const C=h.querySelector(".listen-btn");C.onclick=()=>E("Da det regnede, cyklede en kvinde på gaden"),e.appendChild(h);const b=document.createElement("div");b.className="section-divider",b.innerHTML=`
        <h2>${r("konj_try_title")}</h2>
        <p>${r("konj_try_desc")}</p>
    `,e.appendChild(b);const z=document.createElement("div");z.className="exercise-sub-tabs";const w=document.createElement("button");w.className="ex-sub-tab active",w.textContent=r("konj_tab_builder");const o=document.createElement("button");o.className="ex-sub-tab",o.textContent=r("konj_tab_puzzle"),z.appendChild(w),z.appendChild(o),e.appendChild(z);const t=document.createElement("div");t.className="exercise-panel active";const n=document.createElement("div");n.className="exercise-panel",n.style.display="none",e.appendChild(t),e.appendChild(n),w.onclick=()=>{w.classList.add("active"),o.classList.remove("active"),t.style.display="block",n.style.display="none"},o.onclick=()=>{o.classList.add("active"),w.classList.remove("active"),n.style.display="block",t.style.display="none"},O(t),R(n),f.appendChild(e),S()}function O(f){const p=[{q:`1. ${r("konj_q1")} (${r("konj_builder_hint_1")})`,colorClass:"step-purple",grammar:r("konj_g1"),options:["Da det regnede,","Når solen skinner,","Selvom det var koldt,","Fordi hun havde travlt,","Hvis vejret er godt,","Mens det sneede,"]},{q:`2. ${r("konj_q2")} (${r("konj_builder_hint_2")})`,colorClass:"step-red",grammar:r("konj_g2"),options:["cykler","løber","arbejder","kører","venter","sover"]},{q:`3. ${r("konj_q3")} (${r("konj_builder_hint_3")})`,colorClass:"step-green",grammar:r("konj_g3"),options:["en kvinde","en mand","en hund","læreren","bussen","folk"]},{q:`4. ${r("konj_q4")} (${r("konj_builder_hint_4")})`,colorClass:"step-yellow",grammar:r("konj_g4"),options:["på gaden","i parken","på skolen","på stationen","derhjemme","i haven"]}];let e=["Da det regnede,","cykler","en kvinde","på gaden"];const l=document.createElement("div");l.className="step-builder-card";const a=document.createElement("div");a.className="builder-live-sentence";function i(){a.innerHTML=`
            <div class="live-label">${r("konj_builder_live_label")}</div>
            <div class="live-text">
                <span class="word-purple">${e[0]}</span> 
                <span class="word-red">${e[1]}</span> 
                <span class="word-green">${e[2]}</span> 
                <span class="word-yellow">${e[3]}</span>.
            </div>
            <button class="listen-btn-small" title="${r("konj_listen_pronunciation")}"><span>${x("volume","🔊",{size:14})}</span> ${r("konj_listen_pronunciation")}</button>
        `;const c=a.querySelector(".listen-btn-small");c.onclick=()=>E(`${e[0]} ${e[1]} ${e[2]} ${e[3]}`)}const k=document.createElement("div");k.className="builder-questions-list",p.forEach((c,m)=>{const d=document.createElement("div");d.className=`builder-q-row ${c.colorClass}`;const v=document.createElement("div");v.className="builder-q-title",v.innerHTML=`${c.q} <span class="grammar-badge-inline">${c.grammar}</span>`,d.appendChild(v);const y=document.createElement("div");y.className="builder-btn-grid",c.options.forEach(u=>{const g=document.createElement("button");g.className=`chip-btn ${e[m]===u?"selected":""}`,g.textContent=u;const h=B[H()]?.[u];h&&H()!=="da"&&(g.title=h),g.onclick=()=>{e[m]=u,d.querySelectorAll(".chip-btn").forEach(C=>C.classList.remove("selected")),g.classList.add("selected"),i()},y.appendChild(g)}),d.appendChild(y),k.appendChild(d)}),l.appendChild(k),l.appendChild(a),f.appendChild(l),i()}function R(f){const p=[{correct:["Da det regnede,","cyklede","en kvinde","på gaden"],scrambled:["på gaden","Da det regnede,","en kvinde","cyklede"]},{correct:["Når solen skinner,","løber","en mand","i parken"],scrambled:["en mand","Når solen skinner,","i parken","løber"]},{correct:["Selvom det var koldt,","arbejdede","læreren","i haven"],scrambled:["læreren","i haven","Selvom det var koldt,","arbejdede"]},{correct:["Fordi bussen var forsinket,","ventede","folk","på stationen"],scrambled:["på stationen","ventede","Fordi bussen var forsinket,","folk"]},{correct:["Hvis det sner,","kører","bussen","forsigtigt på vejen"],scrambled:["forsigtigt på vejen","bussen","Hvis det sner,","kører"]},{correct:["Da klokken blev otte,","ankom","toget","på perronen"],scrambled:["ankom","på perronen","Da klokken blev otte,","toget"]},{correct:["Mens forældrene lavede mad,","legede","børnene","i stuen"],scrambled:["børnene","Mens forældrene lavede mad,","i stuen","legede"]},{correct:["Selvom hun var træt,","læste","pigen","en bog i sengen"],scrambled:["en bog i sengen","læste","Selvom hun var træt,","pigen"]},{correct:["Fordi det var weekend,","sov","familien","længe derhjemme"],scrambled:["længe derhjemme","familien","Fordi det var weekend,","sov"]},{correct:["Når timerne er slut,","cykler","eleverne","hjem fra skolen"],scrambled:["eleverne","hjem fra skolen","Når timerne er slut,","cykler"]}];let e=0,l=[null,null,null,null];const a=new Set,i=document.createElement("div");i.className="puzzle-wrapper";function k(){i.innerHTML="",l=[null,null,null,null];const c=p[e],m=document.createElement("div");m.className="puzzle-header";const d=document.createElement("div");d.className="puzzle-pills-row",p.forEach((o,t)=>{const n=document.createElement("button");n.className=`puzzle-pill ${t===e?"active":""} ${a.has(t)?"completed":""}`,n.textContent=t+1,n.title=`${r("konj_puzzle_pill_title")} ${t+1}`,n.onclick=()=>{e=t,k()},d.appendChild(n)}),m.appendChild(d);const v=document.createElement("div");v.className="puzzle-counter",v.textContent=r("konj_puzzle_counter",{current:e+1,total:p.length}),m.appendChild(v);const y=document.createElement("div");y.className="puzzle-guide",y.innerHTML=`
            ${r("konj_puzzle_guide")}
            <br><small>${r("konj_puzzle_guide_sub")}</small>
        `,m.appendChild(y),i.appendChild(m);const u=document.createElement("div");u.className="puzzle-slots";const g=H(),h=[_("ledsaetning","1. ",`[${r("konj_g1")||"LEDSÆTNING"}]`,g),_("hvad_laver","2. ",`[${r("konj_g2")||"VERBUM - V2"}]`,g),_("hvem_hvad","3. ",`[${r("konj_g3")||"SUBJEKT"}]`,g),_("slutfelt","4. ",`[${r("konj_g4")||"SLUTFELT"}]`,g)];h.forEach((o,t)=>{const n=document.createElement("div"),s=t===0?"konj-slot-purple":t===1?"konj-slot-red":t===2?"konj-slot-green":"konj-slot-yellow";n.className=`puzzle-slot ${s}`,n.innerHTML=`
                <span class="slot-hint">${o.danish}</span>
                <span class="slot-trans">${o.translation}</span>
                <span class="slot-role">${o.role}</span>
            `,n.dataset.idx=t,n.onclick=()=>{l[t]&&(l[t]=null,z())},u.appendChild(n)}),i.appendChild(u);const C=document.createElement("div");C.className="puzzle-bank",i.appendChild(C);const b=document.createElement("div");b.className="puzzle-feedback",i.appendChild(b);function z(){u.querySelectorAll(".puzzle-slot").forEach((n,s)=>{const $=l[s],q=h[s];$?(n.classList.add("filled"),n.innerHTML=j($,q.role,s+1)):(n.classList.remove("filled"),n.innerHTML=`
                        <span class="slot-hint">${q.danish}</span>
                        <span class="slot-trans">${q.translation}</span>
                        <span class="slot-role">${q.role}</span>
                    `)}),C.innerHTML="";const o=[...l].filter(Boolean),t={};c.scrambled.forEach(n=>t[n]=(t[n]||0)+1),o.forEach(n=>{t[n]&&t[n]--}),c.scrambled.forEach(n=>{const s=document.createElement("button");s.className="puzzle-word-btn",s.textContent=n,(t[n]||0)>0||(s.disabled=!0,s.classList.add("placed")),s.onclick=()=>{const q=l.indexOf(null);q!==-1&&(l[q]=n,z())},C.appendChild(s)}),l.includes(null)?b.innerHTML="":w()}function w(){const o=l.every((n,s)=>n===c.correct[s]),t=`${l[0]} ${l[1]} ${l[2]} ${l[3]}.`;if(o){a.add(e),d.querySelectorAll(".puzzle-pill").forEach(($,q)=>{a.has(q)&&$.classList.add("completed")});const n=`konj_s${e+1}`,s=H()!=="da"?r(n):"";b.innerHTML=`
                    <div class="feedback-msg success">
                        ${r("konj_puzzle_correct")} "<strong>${t}</strong>"
                        ${s?`<div class="puzzle-trans-text" style="font-size: 1rem; color: #cbd5e1; font-style: italic; margin-top: 0.4rem;">"${s}"</div>`:""}
                    </div>
                    <div class="puzzle-action-row">
                        <button class="listen-btn-small" id="puzzle-listen-btn"><span>${x("volume","🔊",{size:14})}</span> ${r("konj_listen_pronunciation")}</button>
                        <button class="next-task-btn" id="puzzle-next-btn">
                            ${e<p.length-1?r("konj_next_task"):r("konj_start_over")}
                        </button>
                    </div>
                `,b.querySelector("#puzzle-listen-btn").onclick=()=>E(t),b.querySelector("#puzzle-next-btn").onclick=()=>{e=(e+1)%p.length,k()}}else b.innerHTML=`
                    <div class="feedback-msg error">
                        ${r("konj_puzzle_error")}
                    </div>
                    <button class="retry-task-btn" id="puzzle-retry-btn">${r("konj_retry")}</button>
                `,b.querySelector("#puzzle-retry-btn").onclick=()=>{l=[null,null,null,null],b.innerHTML="",z()}}z()}k(),f.appendChild(i)}function K(f,p){const e=document.createElement("div");e.className="view-container ordstilling-intro-view";const l=document.createElement("div");l.className="top-bar";const a=document.createElement("button");a.className="back-btn",a.innerHTML=`← ${r("back")}`,a.onclick=()=>p("ordstilling"),l.appendChild(a),e.appendChild(l);const i=document.createElement("h1");i.textContent=r("alt_holdning_title")||"Fokus på holdning",e.appendChild(i);const k=T(e);e.appendChild(k);const c=document.createElement("div");c.className="grammar-system-banner",c.innerHTML=`
        <div class="grammar-system-item"><span class="grammar-dot" style="background: #0284c7;"></span> <strong style="color: #60a5fa;">Centraladverbium (holdning)</strong></div>
        <div class="grammar-system-item"><span class="grammar-dot" style="background: #ef4444;"></span> <strong style="color: #f87171;">Verbum</strong></div>
        <div class="grammar-system-item"><span class="grammar-dot" style="background: #22c55e;"></span> <strong style="color: #4ade80;">Substantiv / Pronomen</strong></div>
        <div class="grammar-system-item"><span class="grammar-dot" style="background: #eab308;"></span> <strong style="color: #fde047;">Sted (Præposition)</strong></div>
    `,e.appendChild(c),e.appendChild(L("holdning",p));const m=document.createElement("div");m.className="intro-hero-card",m.innerHTML=`
        <h2>Når holdningen (centraladverbiet) kommer først i sætningen</h2>
        <p class="hero-desc">
            Ligesom før beskriver vi fotografiet ved at svare på 4 enkle spørgsmål.<br>
            Når vi vælger at starte med <strong>holdningen</strong> (hvad vi mener eller føler om situationen), gælder den vigtigste grundregel på dansk:<br>
            <strong>Handlingen (hvad laver personen?) skal ALTID stå på 2. plads!</strong><br>
            Derfor bytter handlingen og personen plads (inversion):
        </p>
    `,e.appendChild(m);const d=document.createElement("div");d.className="hero-image-wrapper photo-overlay-container",d.innerHTML=`
        <div class="photo-overlay-wrap">
            <img src="assets/foto_metafor_clean.jpg" alt="Fokus på holdning: Heldigvis cykler en kvinde på gaden" class="hero-image">
            <svg class="photo-overlay-svg" viewBox="0 0 1376 768" preserveAspectRatio="none">
                <defs>
                    <marker id="arrowhead-holdning-yellow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#eab308" />
                    </marker>
                    <marker id="arrowhead-holdning-red" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#ef4444" />
                    </marker>
                    <marker id="arrowhead-holdning-green" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#22c55e" />
                    </marker>
                    <marker id="arrowhead-holdning-blue" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#0284c7" />
                    </marker>
                </defs>
                <!-- Arrow 1: Fra Boks 1 (Holdning) til himmel/sol -->
                <line x1="200" y1="110" x2="310" y2="160" stroke="#0284c7" stroke-width="4" marker-end="url(#arrowhead-holdning-blue)" />
                <!-- Arrow 2: Fra Boks 2 (Handling) til cykel/pedaler -->
                <line x1="880" y1="450" x2="740" y2="480" stroke="#ef4444" stroke-width="4" marker-end="url(#arrowhead-holdning-red)" />
                <!-- Arrow 3: Fra Boks 3 (Hvem/hvad - Subjekt) til kvinde -->
                <line x1="580" y1="130" x2="620" y2="340" stroke="#22c55e" stroke-width="4" marker-end="url(#arrowhead-holdning-green)" />
                <!-- Arrow 4: Fra Boks 4 (Sted) til gaden -->
                <line x1="300" y1="600" x2="520" y2="610" stroke="#eab308" stroke-width="4" marker-end="url(#arrowhead-holdning-yellow)" />
            </svg>
            <!-- Box 1: Hvad mener eller føler du om det? (Holdning forrest) -->
            <div class="photo-bubble bubble-7-holdning">
                <div class="bubble-q">1. Hvad mener eller føler du?</div>
                <div class="bubble-ans ans-blue">Heldigvis</div>
            </div>
            <!-- Box 2: Hvad laver personen eller tingen? (Handlingen er altid nr. 2!) -->
            <div class="photo-bubble bubble-2">
                <div class="bubble-q">2. Hvad laver personen?</div>
                <div class="bubble-ans ans-red">cykler</div>
            </div>
            <!-- Box 3: Hvad eller hvem taler vi om? (Personen rykker bagved) -->
            <div class="photo-bubble bubble-holdning-subjekt">
                <div class="bubble-q">3. Hvem taler vi om?</div>
                <div class="bubble-ans ans-green">en kvinde</div>
            </div>
            <!-- Box 4: Hvor sker det? -->
            <div class="photo-bubble bubble-3">
                <div class="bubble-q">4. Hvor sker det?</div>
                <div class="bubble-ans ans-yellow">på gaden</div>
            </div>
        </div>
    `;const v=d.querySelector(".photo-overlay-wrap"),y=N(v);d.insertBefore(y,v),e.appendChild(d);const u=document.createElement("div");u.className="simple-steps-grid",[{num:"1",q:"Hvad mener eller føler du om det?",ans:"Heldigvis",colorClass:"step-blue",icon:x("thought","🌤️",{size:16}),note:"Holdningen sættes forrest",grammar:"Centraladverbium"},{num:"2",q:"Hvad laver personen eller tingen?",ans:"cykler",colorClass:"step-red",icon:x("bicycle","🚲",{size:16}),note:"Handlingen SKAL være nr. 2!",grammar:"Verbum (inversion: 2. plads!)"},{num:"3",q:"Hvad eller hvem taler vi om?",ans:"en kvinde",colorClass:"step-green",icon:x("user","👤",{size:16}),note:"Personen rykker om bagved",grammar:"Substantiv / Pronomen (subjekt)"},{num:"4",q:"Hvor sker det?",ans:"på gaden",colorClass:"step-yellow",icon:x("mapPin","📍",{size:16}),note:"Stedet til sidst",grammar:"Præposition (sted)"}].forEach(s=>{const $=document.createElement("div");$.className=`simple-step-card ${s.colorClass}`,$.innerHTML=`
            <div class="step-badge">${s.num}</div>
            <div class="step-card-content">
                <div class="step-q">${s.icon} ${s.q}</div>
                <div class="step-ans">${s.ans}</div>
                <small style="color: #94a3b8; font-size: 0.8rem;">${s.note}</small>
                <div class="grammar-badge">${x("tag","🏷️",{size:13})} ${s.grammar}</div>
            </div>
        `,u.appendChild($)}),e.appendChild(u);const h=document.createElement("div");h.className="finished-sentence-banner",h.innerHTML=`
        <div class="banner-label">Den færdige sætning:</div>
        <div class="banner-sentence">
            <span class="word-blue">Heldigvis</span> 
            <span class="word-red">cykler</span> 
            <span class="word-green">en kvinde</span> 
            <span class="word-yellow">på gaden</span>.
        </div>
        <button class="listen-btn" title="Hør udtale">
            <span>${x("volume","🔊",{size:16})}</span> Hør sætningen
        </button>
    `;const C=h.querySelector(".listen-btn");C.onclick=()=>E("Heldigvis cykler en kvinde på gaden"),e.appendChild(h);const b=document.createElement("div");b.className="section-divider",b.innerHTML=`
        <h2>Prøv selv at lave en sætning med fokus på holdning</h2>
        <p>Husk: Holdningen kommer først, og handlingen er ALTID nummer 2!</p>
    `,e.appendChild(b);const z=document.createElement("div");z.className="exercise-sub-tabs";const w=document.createElement("button");w.className="ex-sub-tab active",w.textContent="Trin-for-trin bygger";const o=document.createElement("button");o.className="ex-sub-tab",o.textContent="Puslespil: Rigtig rækkefølge",z.appendChild(w),z.appendChild(o),e.appendChild(z);const t=document.createElement("div");t.className="exercise-panel active";const n=document.createElement("div");n.className="exercise-panel",n.style.display="none",e.appendChild(t),e.appendChild(n),w.onclick=()=>{w.classList.add("active"),o.classList.remove("active"),t.style.display="block",n.style.display="none"},o.onclick=()=>{o.classList.add("active"),w.classList.remove("active"),n.style.display="block",t.style.display="none"},V(t),Y(n),f.appendChild(e),S()}function V(f){const p=[{q:"1. Hvad mener eller føler du? (Holdningen forrest)",colorClass:"step-blue",grammar:"Centraladverbium",options:["Heldigvis","Desværre","Faktisk","Forhåbentlig","Sandsynligvis","Måske"]},{q:"2. Hvad laver personen eller tingen? (Handlingen er altid nr. 2!)",colorClass:"step-red",grammar:"Verbum (inversion)",options:["cykler","løber","arbejder","sover","kører","sidder"]},{q:"3. Hvad eller hvem taler vi om? (Personen/tingen)",colorClass:"step-green",grammar:"Substantiv / Pronomen",options:["en kvinde","en mand","læreren","katten","bussen","folk"]},{q:"4. Hvor sker det? (Stedet til sidst)",colorClass:"step-yellow",grammar:"Præposition (sted)",options:["på gaden","i parken","på skolen","derhjemme","i haven","på caféen"]}];let e=["Heldigvis","cykler","en kvinde","på gaden"];const l=document.createElement("div");l.className="step-builder-card";const a=document.createElement("div");a.className="builder-live-sentence";function i(){a.innerHTML=`
            <div class="live-label">Din sætning med fokus på holdning:</div>
            <div class="live-text">
                <span class="word-blue">${e[0]}</span> 
                <span class="word-red">${e[1]}</span> 
                <span class="word-green">${e[2]}</span> 
                <span class="word-yellow">${e[3]}</span>.
            </div>
            <button class="listen-btn-small" title="Lyt"><span>${x("volume","🔊",{size:14})}</span> Hør udtale</button>
        `;const c=a.querySelector(".listen-btn-small");c.onclick=()=>E(`${e[0]} ${e[1]} ${e[2]} ${e[3]}`)}const k=document.createElement("div");k.className="builder-questions-list",p.forEach((c,m)=>{const d=document.createElement("div");d.className=`builder-q-row ${c.colorClass}`;const v=document.createElement("div");v.className="builder-q-title",v.innerHTML=`${c.q} <span class="grammar-badge-inline">${c.grammar}</span>`,d.appendChild(v);const y=document.createElement("div");y.className="builder-btn-grid",c.options.forEach(u=>{const g=document.createElement("button");g.className=`chip-btn ${e[m]===u?"selected":""}`,g.textContent=u,g.onclick=()=>{e[m]=u,d.querySelectorAll(".chip-btn").forEach(h=>h.classList.remove("selected")),g.classList.add("selected"),i()},y.appendChild(g)}),d.appendChild(y),k.appendChild(d)}),l.appendChild(k),l.appendChild(a),f.appendChild(l),i()}function Y(f){const p=[{correct:["Heldigvis","cykler","en kvinde","på gaden"],scrambled:["på gaden","Heldigvis","en kvinde","cykler"]},{correct:["Desværre","venter","manden","på bussen"],scrambled:["venter","på bussen","Desværre","manden"]},{correct:["Faktisk","arbejder","læreren","på skolen"],scrambled:["læreren","Faktisk","på skolen","arbejder"]},{correct:["Heldigvis","sover","babyen","i sengen"],scrambled:["i sengen","sover","Heldigvis","babyen"]},{correct:["Desværre","sidder","katten","på taget"],scrambled:["katten","på taget","sidder","Desværre"]},{correct:["Sandsynligvis","kører","bussen","på motorvejen"],scrambled:["på motorvejen","Sandsynligvis","kører","bussen"]},{correct:["Forhåbentlig","venter","vennerne","på caféen"],scrambled:["på caféen","vennerne","Forhåbentlig","venter"]},{correct:["Måske","løber","drengen","i parken"],scrambled:["drengen","Måske","i parken","løber"]},{correct:["Heldigvis","svømmer","pigen","i svømmehallen"],scrambled:["i svømmehallen","svømmer","pigen","Heldigvis"]},{correct:["Faktisk","bor","familien","i byen"],scrambled:["familien","bor","i byen","Faktisk"]}];let e=0,l=[null,null,null,null];const a=new Set,i=document.createElement("div");i.className="puzzle-wrapper";function k(){i.innerHTML="",l=[null,null,null,null];const c=p[e],m=document.createElement("div");m.className="puzzle-header";const d=document.createElement("div");d.className="puzzle-pills-row",p.forEach((o,t)=>{const n=document.createElement("button");n.className=`puzzle-pill ${t===e?"active":""} ${a.has(t)?"completed":""}`,n.textContent=t+1,n.title=`Gå til opgave ${t+1}`,n.onclick=()=>{e=t,k()},d.appendChild(n)}),m.appendChild(d);const v=document.createElement("div");v.className="puzzle-counter",v.textContent=`Opgave ${e+1} af ${p.length}`,m.appendChild(v);const y=document.createElement("div");y.className="puzzle-guide",y.innerHTML=`
            Klik på ordene i den rigtige rækkefølge med fokus på holdning:
            <br><small>1. Hvad mener du? → 2. Hvad sker der? → 3. Hvem/hvad? → 4. Hvor?</small>
        `,m.appendChild(y),i.appendChild(m);const u=document.createElement("div");u.className="puzzle-slots";const g=H(),h=[_("holdning","1. ","[HOLDNING]",g),_("hvad_laver","2. ","[VERBUM - V2]",g),_("hvem_hvad","3. ","[SUBJEKT]",g),_("hvor","4. ","[STED]",g)];h.forEach((o,t)=>{const n=document.createElement("div"),s=t===0?"holdning-slot-blue":t===1?"holdning-slot-red":t===2?"holdning-slot-green":"holdning-slot-yellow";n.className=`puzzle-slot ${s}`,n.innerHTML=`
                <span class="slot-hint">${o.danish}</span>
                <span class="slot-trans">${o.translation}</span>
                <span class="slot-role">${o.role}</span>
            `,n.dataset.idx=t,n.onclick=()=>{l[t]&&(l[t]=null,z())},u.appendChild(n)}),i.appendChild(u);const C=document.createElement("div");C.className="puzzle-bank",i.appendChild(C);const b=document.createElement("div");b.className="puzzle-feedback",i.appendChild(b);function z(){u.querySelectorAll(".puzzle-slot").forEach((o,t)=>{const n=l[t],s=h[t];n?(o.classList.add("filled"),o.innerHTML=j(n,s.role,t+1)):(o.classList.remove("filled"),o.innerHTML=`
                        <span class="slot-hint">${s.danish}</span>
                        <span class="slot-trans">${s.translation}</span>
                        <span class="slot-role">${s.role}</span>
                    `)}),C.innerHTML="",c.scrambled.forEach(o=>{const t=l.includes(o),n=document.createElement("button");n.className=`puzzle-word-btn ${t?"placed":""}`,n.textContent=o,n.disabled=t,n.onclick=()=>{const s=l.indexOf(null);s!==-1&&(l[s]=o,z(),w())},C.appendChild(n)})}function w(){if(l.includes(null)){b.innerHTML="";return}const o=l.every((n,s)=>n===c.correct[s]),t=`${l[0]} ${l[1]} ${l[2]} ${l[3]}.`;o?(a.add(e),d.querySelectorAll(".puzzle-pill").forEach((n,s)=>{a.has(s)&&n.classList.add("completed")}),b.innerHTML=`
                    <div class="feedback-msg success">
                        Rigtigt! "<strong>${t}</strong>"
                    </div>
                    <div class="puzzle-action-row">
                        <button class="listen-btn-small" id="puzzle-listen-btn"><span>${x("volume","🔊",{size:14})}</span> Hør udtale</button>
                        <button class="next-task-btn" id="puzzle-next-btn">
                            ${e<p.length-1?"Næste opgave →":"Start forfra"}
                        </button>
                    </div>
                `,b.querySelector("#puzzle-listen-btn").onclick=()=>E(t),b.querySelector("#puzzle-next-btn").onclick=()=>{e=(e+1)%p.length,k()}):(b.innerHTML=`
                    <div class="feedback-msg error">
                        Ikke helt rigtigt endnu. Husk rækkefølgen: Holdningen først (1) → Handlingen ALTID som nr. 2!
                    </div>
                    <button class="retry-task-btn" id="puzzle-retry-btn">Prøv igen</button>
                `,b.querySelector("#puzzle-retry-btn").onclick=()=>{l=[null,null,null,null],b.innerHTML="",z()})}z()}k(),f.appendChild(i)}function X(f,p,e){const l=document.createElement("div");l.className="ordstilling-intro-view fade-in",l.style.padding="1rem",l.style.maxWidth="800px",l.style.margin="0 auto";const a=document.createElement("div");a.style.display="flex",a.style.justifyContent="space-between",a.style.alignItems="center",a.style.marginBottom="2rem";const i=document.createElement("button");i.className="gemini-btn",i.innerHTML=`← ${r("back")}`,i.onclick=()=>p("ordstilling"),a.appendChild(i),l.appendChild(a);const k=document.createElement("h1");k.textContent="Fokus på holdning",l.appendChild(k);const c=T(l);l.appendChild(c);const m=document.createElement("p");m.className="subtitle",m.innerHTML="Verbet står <strong>altid</strong> på 2. plads, når man begynder en sætning med noget andet end subjektet.",l.appendChild(m),f.appendChild(l)}function S(){if(document.getElementById("ordstilling-intro-styles"))return;const f=document.createElement("style");f.id="ordstilling-intro-styles",f.textContent=`
        .intro-hero-card {
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.12);
            border-radius: 16px;
            padding: 1.5rem;
            margin-bottom: 1.5rem;
            text-align: center;
        }
        .intro-hero-card h2 {
            margin: 0 0 0.8rem 0;
            color: #FFD54F;
            font-size: 1.5rem;
        }
        .intro-hero-card .hero-desc {
            font-size: 1.1rem;
            line-height: 1.6;
            color: #e0e0e0;
            max-width: 720px;
            margin: 0 auto;
        }
        .hero-image-wrapper {
            text-align: center;
            margin: 1.5rem 0;
        }
        .hero-image {
            width: 100%;
            max-width: 820px;
            border-radius: 16px;
            box-shadow: 0 6px 20px rgba(0,0,0,0.35);
            border: 2px solid rgba(255, 255, 255, 0.15);
            display: block;
            margin: 0 auto;
        }

        .photo-overlay-container {
            margin: 1.5rem 0;
            display: flex;
            justify-content: center;
        }
        .photo-overlay-wrap {
            position: relative;
            display: inline-block;
            width: 100%;
            max-width: 820px;
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 6px 20px rgba(0,0,0,0.35);
            border: 2px solid rgba(255, 255, 255, 0.15);
        }
        .photo-overlay-wrap .hero-image {
            width: 100%;
            height: auto;
            display: block;
            border-radius: 0;
            border: none;
            box-shadow: none;
            margin: 0;
        }
        .photo-overlay-svg {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 2;
        }
        .photo-bubble {
            position: absolute;
            background: rgba(255, 255, 255, 0.96);
            border: 2px solid #222;
            border-radius: 8px;
            padding: 5px 10px;
            box-shadow: 0 4px 14px rgba(0,0,0,0.35);
            display: flex;
            flex-direction: column;
            gap: 4px;
            max-width: 44%;
            z-index: 3;
            pointer-events: auto;
            text-align: left;
        }
        .bubble-q {
            font-size: clamp(0.68rem, 1.3vw, 0.92rem);
            color: #111;
            font-weight: 600;
            line-height: 1.25;
        }
        .bubble-ans {
            display: inline-block;
            align-self: flex-start;
            padding: 2px 8px;
            border-radius: 5px;
            font-size: clamp(0.72rem, 1.35vw, 0.98rem);
            font-weight: 700;
        }
        .grammar-system-banner {
            display: none;
            flex-wrap: wrap;
            gap: 1rem 1.5rem;
            justify-content: center;
            align-items: center;
            background: rgba(0, 0, 0, 0.35);
            border: 1px solid rgba(255, 255, 255, 0.12);
            border-radius: 12px;
            padding: 0.8rem 1.2rem;
            margin: 1rem auto 1.5rem auto;
            max-width: 820px;
        }
        .grammar-mode-active .grammar-system-banner {
            display: flex;
            animation: fadeInGrammar 0.25s ease;
        }
        .grammar-system-item {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            font-size: 0.95rem;
        }
        .grammar-dot {
            width: 12px;
            height: 12px;
            border-radius: 50%;
            display: inline-block;
            flex-shrink: 0;
        }

        .ans-green { background: rgba(34, 197, 94, 0.15); color: #4ade80; border: 1px solid #22c55e; }
        .ans-red { background: rgba(239, 68, 68, 0.15); color: #f87171; border: 1px solid #ef4444; }
        .ans-orange { background: rgba(249, 115, 22, 0.15); color: #fb923c; border: 1px solid #f97316; }
        .ans-blue { background: rgba(2, 132, 199, 0.15); color: #60a5fa; border: 1px solid #0284c7; }
        .ans-purple { background: rgba(139, 92, 246, 0.15); color: #c084fc; border: 1px solid #8b5cf6; }
        .ans-yellow { background: rgba(234, 179, 8, 0.15); color: #fde047; border: 1px solid #eab308; }
        .ans-gray { background: rgba(148, 163, 184, 0.18); color: #cbd5e1; border: 1px solid #94a3b8; }
        .ans-pink { background: rgba(6, 182, 212, 0.15); color: #38bdf8; border: 1px solid #06b6d4; }
        .ans-cyan { background: rgba(6, 182, 212, 0.15); color: #38bdf8; border: 1px solid #06b6d4; }

        .bubble-1 { top: 9%; left: 16%; }
        .bubble-4 { top: 9%; right: 18%; }
        .bubble-2 { top: 48%; right: 5%; }
        .bubble-3 { bottom: 12%; left: 6%; }
        .bubble-7-holdning { top: 6%; left: 3%; }
        .bubble-holdning-subjekt { top: 9%; left: 29%; }

        @media (max-width: 600px) {
            .photo-bubble { padding: 3px 6px; border-width: 1.5px; }
            .bubble-1 { top: 6%; left: 6%; }
            .bubble-4 { top: 6%; right: 6%; }
            .bubble-2 { top: 45%; right: 2%; }
            .bubble-3 { bottom: 8%; left: 2%; }
            .bubble-7-holdning { top: 4%; left: 2%; }
            .bubble-holdning-subjekt { top: 6%; left: 24%; }
        }

        .simple-steps-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 1rem;
            margin: 1.5rem 0;
        }
        .simple-step-card {
            background: rgba(0, 0, 0, 0.3);
            border-radius: 14px;
            padding: 1.2rem;
            border: 2px solid rgba(255, 255, 255, 0.1);
            display: flex;
            align-items: flex-start;
            gap: 0.9rem;
            transition: transform 0.2s ease;
        }
        .simple-step-card:hover { transform: translateY(-2px); }
        .simple-step-card.step-green { border-color: #22c55e; background: rgba(34, 197, 94, 0.1); }
        .simple-step-card.step-red { border-color: #ef4444; background: rgba(239, 68, 68, 0.1); }
        .simple-step-card.step-orange { border-color: #f97316; background: rgba(249, 115, 22, 0.1); }
        .simple-step-card.step-blue { border-color: #0284c7; background: rgba(2, 132, 199, 0.1); }
        .simple-step-card.step-purple { border-color: #8b5cf6; background: rgba(139, 92, 246, 0.1); }
        .simple-step-card.step-yellow { border-color: #eab308; background: rgba(234, 179, 8, 0.1); }
        .simple-step-card.step-gray { border-color: #94a3b8; background: rgba(148, 163, 184, 0.1); }
        .simple-step-card.step-pink { border-color: #06b6d4; background: rgba(6, 182, 212, 0.1); }
        .simple-step-card.step-cyan { border-color: #06b6d4; background: rgba(6, 182, 212, 0.1); }

        .step-badge {
            width: 32px;
            height: 32px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            font-size: 1.1rem;
            color: #fff;
            flex-shrink: 0;
        }
        .step-green .step-badge { background: #22c55e; }
        .step-red .step-badge { background: #ef4444; }
        .step-orange .step-badge { background: #f97316; }
        .step-blue .step-badge { background: #0284c7; }
        .step-purple .step-badge { background: #8b5cf6; }
        .step-yellow .step-badge { background: #eab308; }
        .step-gray .step-badge { background: #94a3b8; color: #0f172a; }
        .step-pink .step-badge { background: #06b6d4; }
        .step-cyan .step-badge { background: #06b6d4; }

        .step-card-content { display: flex; flex-direction: column; gap: 0.4rem; }
        .step-q { font-size: 0.95rem; color: #b0c4ba; line-height: 1.3; }
        .step-ans { font-size: 1.25rem; font-weight: bold; color: #fff; }

        .finished-sentence-banner {
            background: linear-gradient(135deg, rgba(30, 59, 37, 0.9) 0%, rgba(20, 40, 25, 0.9) 100%);
            border: 2px solid #22c55e;
            border-radius: 16px;
            padding: 1.5rem;
            text-align: center;
            margin: 2rem 0;
            box-shadow: 0 6px 20px rgba(0,0,0,0.3);
        }
        .banner-label {
            font-size: 0.9rem;
            text-transform: uppercase;
            letter-spacing: 1.5px;
            color: #4ade80;
            font-weight: bold;
            margin-bottom: 0.5rem;
        }
        .banner-sentence {
            font-size: 1.65rem;
            font-weight: bold;
            color: #fff;
            margin-bottom: 1.2rem;
            line-height: 1.4;
        }
        .word-green { color: #4ade80; }
        .word-red { color: #f87171; }
        .word-orange { color: #fb923c; }
        .word-blue { color: #60a5fa; }
        .word-purple { color: #c084fc; }
        .word-yellow { color: #fde047; }
        .word-gray { color: #cbd5e1; }
        .word-pink { color: #38bdf8; }
        .word-cyan { color: #38bdf8; }

        .listen-btn {
            background: #4CAF50;
            border: none;
            color: #fff;
            padding: 0.7rem 1.4rem;
            border-radius: 25px;
            font-size: 1.05rem;
            font-weight: bold;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            box-shadow: 0 4px 10px rgba(0,0,0,0.2);
            transition: all 0.2s ease;
        }
        .listen-btn:hover { background: #43A047; transform: scale(1.03); }
        .listen-btn-small {
            background: rgba(255, 255, 255, 0.15);
            border: 1px solid rgba(255, 255, 255, 0.3);
            color: #fff;
            padding: 0.45rem 1rem;
            border-radius: 20px;
            font-size: 0.9rem;
            font-weight: 600;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            transition: all 0.2s;
        }
        .listen-btn-small:hover { background: rgba(255, 255, 255, 0.25); }

        .section-divider { text-align: center; margin: 3rem 0 1.5rem 0; }
        .section-divider h2 { color: #FFD54F; font-size: 1.6rem; margin-bottom: 0.5rem; }
        .section-divider p { color: #b0c4ba; font-size: 1.05rem; }

        .exercise-sub-tabs { display: flex; gap: 0.5rem; margin-bottom: 1.5rem; justify-content: center; }
        .ex-sub-tab {
            background: rgba(255, 255, 255, 0.08);
            border: 1px solid rgba(255, 255, 255, 0.15);
            color: #b0c4ba;
            padding: 0.6rem 1.2rem;
            border-radius: 20px;
            font-size: 0.95rem;
            cursor: pointer;
            transition: all 0.2s;
        }
        .ex-sub-tab:hover { color: #fff; background: rgba(255, 255, 255, 0.12); }
        .ex-sub-tab.active { background: #2196F3; border-color: #2196F3; color: #fff; font-weight: bold; }

        .step-builder-card {
            background: rgba(255, 255, 255, 0.03);
            border: 1px solid rgba(255, 255, 255, 0.12);
            border-radius: 16px;
            padding: 1.5rem;
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
        }
        .builder-questions-list { display: flex; flex-direction: column; gap: 1.2rem; }
        .builder-q-row {
            background: rgba(0, 0, 0, 0.2);
            padding: 1rem;
            border-radius: 12px;
            border-left: 4px solid #fff;
        }
        .builder-q-row.step-green { border-left-color: #22c55e; }
        .builder-q-row.step-red { border-left-color: #ef4444; }
        .builder-q-row.step-orange { border-left-color: #f97316; }
        .builder-q-row.step-blue { border-left-color: #0284c7; }
        .builder-q-row.step-purple { border-left-color: #8b5cf6; }
        .builder-q-row.step-yellow { border-left-color: #eab308; }
        .builder-q-row.step-gray { border-left-color: #94a3b8; }
        .builder-q-row.step-pink { border-left-color: #06b6d4; }
        .builder-q-row.step-cyan { border-left-color: #06b6d4; }

        .builder-q-title { font-size: 1rem; font-weight: 600; color: #e0e0e0; margin-bottom: 0.75rem; }
        .builder-btn-grid { display: flex; flex-wrap: wrap; gap: 0.6rem; }
        .chip-btn {
            background: rgba(255, 255, 255, 0.08);
            border: 1px solid rgba(255, 255, 255, 0.2);
            color: #e0e0e0;
            padding: 0.5rem 1rem;
            border-radius: 18px;
            font-size: 0.95rem;
            cursor: pointer;
            transition: all 0.2s;
        }
        .chip-btn:hover { background: rgba(255, 255, 255, 0.18); }
        .chip-btn.selected { background: #4CAF50; border-color: #4CAF50; color: #fff; font-weight: bold; transform: scale(1.04); }

        .builder-live-sentence {
            background: #1e3b25;
            border: 2px solid #4CAF50;
            border-radius: 14px;
            padding: 1.4rem;
            text-align: center;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 0.6rem;
        }
        .live-label { font-size: 0.85rem; text-transform: uppercase; letter-spacing: 1px; color: #81C784; font-weight: bold; }
        .live-text { font-size: 1.5rem; font-weight: bold; color: #fff; }

        .puzzle-wrapper {
            background: rgba(255, 255, 255, 0.03);
            border: 1px solid rgba(255, 255, 255, 0.12);
            border-radius: 16px;
            padding: 1.5rem;
        }
        .puzzle-header { text-align: center; margin-bottom: 1.5rem; }
        .puzzle-pills-row { display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap; margin-bottom: 1rem; }
        .puzzle-pill {
            width: 34px;
            height: 34px;
            border-radius: 50%;
            border: 1px solid rgba(255, 255, 255, 0.2);
            background: rgba(255, 255, 255, 0.08);
            color: #e0e0e0;
            font-size: 0.95rem;
            font-weight: bold;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.2s;
        }
        .puzzle-pill:hover { background: rgba(255, 255, 255, 0.2); transform: scale(1.08); }
        .puzzle-pill.active {
            border-color: #2196F3;
            background: #2196F3;
            color: #fff;
            transform: scale(1.12);
            box-shadow: 0 2px 8px rgba(33, 150, 243, 0.4);
        }
        .puzzle-pill.completed { border-color: #4CAF50; background: #2E7D32; color: #fff; }
        .puzzle-pill.completed.active { border-color: #81C784; background: #4CAF50; box-shadow: 0 2px 8px rgba(76, 175, 80, 0.4); }

        .puzzle-counter { font-size: 0.9rem; color: #FFD54F; font-weight: bold; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 0.3rem; }
        .puzzle-guide { font-size: 1.15rem; color: #e0e0e0; }
        .puzzle-guide small { color: #b0c4ba; font-size: 0.95rem; }

        .puzzle-slots { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 0.9rem; margin-bottom: 1.8rem; }
        .puzzle-slot {
            background: linear-gradient(180deg, rgba(255, 255, 255, 0.04) 0%, rgba(15, 23, 42, 0.95) 100%);
            border: 2px dashed rgba(255, 255, 255, 0.25);
            border-radius: 14px;
            min-height: 104px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 4px;
            padding: 0.8rem 0.6rem;
            text-align: center;
            transition: all 0.25s ease;
            position: relative;
            box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.25);
        }
        .puzzle-slot.filled {
            background: #1e293b;
            border-style: solid;
            cursor: pointer;
            box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
        }

        /* Tid slot colors */
        .puzzle-slot.tid-slot-gray { border-color: rgba(148, 163, 184, 0.55); background: linear-gradient(180deg, rgba(148, 163, 184, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
        .puzzle-slot.tid-slot-gray .slot-trans { color: #cbd5e1; }
        .puzzle-slot.tid-slot-gray .slot-role { color: #94a3b8; }
        .puzzle-slot.tid-slot-gray.filled { border-color: #94a3b8; }

        .puzzle-slot.tid-slot-red { border-color: rgba(239, 68, 68, 0.55); background: linear-gradient(180deg, rgba(239, 68, 68, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
        .puzzle-slot.tid-slot-red .slot-trans { color: #fca5a5; }
        .puzzle-slot.tid-slot-red .slot-role { color: #f87171; }
        .puzzle-slot.tid-slot-red.filled { border-color: #ef4444; }

        .puzzle-slot.tid-slot-green { border-color: rgba(34, 197, 94, 0.55); background: linear-gradient(180deg, rgba(34, 197, 94, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
        .puzzle-slot.tid-slot-green .slot-trans { color: #86efac; }
        .puzzle-slot.tid-slot-green .slot-role { color: #4ade80; }
        .puzzle-slot.tid-slot-green.filled { border-color: #22c55e; }

        .puzzle-slot.tid-slot-yellow { border-color: rgba(234, 179, 8, 0.55); background: linear-gradient(180deg, rgba(234, 179, 8, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
        .puzzle-slot.tid-slot-yellow .slot-trans { color: #fde047; }
        .puzzle-slot.tid-slot-yellow .slot-role { color: #facc15; }
        .puzzle-slot.tid-slot-yellow.filled { border-color: #eab308; }

        /* Konjunktion slot colors */
        .puzzle-slot.konj-slot-purple { border-color: rgba(139, 92, 246, 0.55); background: linear-gradient(180deg, rgba(139, 92, 246, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
        .puzzle-slot.konj-slot-purple .slot-trans { color: #e9d5ff; }
        .puzzle-slot.konj-slot-purple .slot-role { color: #c084fc; }
        .puzzle-slot.konj-slot-purple.filled { border-color: #8b5cf6; }

        .puzzle-slot.konj-slot-red { border-color: rgba(239, 68, 68, 0.55); background: linear-gradient(180deg, rgba(239, 68, 68, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
        .puzzle-slot.konj-slot-red .slot-trans { color: #fca5a5; }
        .puzzle-slot.konj-slot-red .slot-role { color: #f87171; }
        .puzzle-slot.konj-slot-red.filled { border-color: #ef4444; }

        .puzzle-slot.konj-slot-green { border-color: rgba(34, 197, 94, 0.55); background: linear-gradient(180deg, rgba(34, 197, 94, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
        .puzzle-slot.konj-slot-green .slot-trans { color: #86efac; }
        .puzzle-slot.konj-slot-green .slot-role { color: #4ade80; }
        .puzzle-slot.konj-slot-green.filled { border-color: #22c55e; }

        .puzzle-slot.konj-slot-yellow { border-color: rgba(234, 179, 8, 0.55); background: linear-gradient(180deg, rgba(234, 179, 8, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
        .puzzle-slot.konj-slot-yellow .slot-trans { color: #fde047; }
        .puzzle-slot.konj-slot-yellow .slot-role { color: #facc15; }
        .puzzle-slot.konj-slot-yellow.filled { border-color: #eab308; }

        /* Sted slot colors */
        .puzzle-slot.sted-slot-yellow { border-color: rgba(234, 179, 8, 0.55); background: linear-gradient(180deg, rgba(234, 179, 8, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
        .puzzle-slot.sted-slot-yellow .slot-trans { color: #fde047; }
        .puzzle-slot.sted-slot-yellow .slot-role { color: #facc15; }
        .puzzle-slot.sted-slot-yellow.filled { border-color: #eab308; }

        .puzzle-slot.sted-slot-red { border-color: rgba(239, 68, 68, 0.55); background: linear-gradient(180deg, rgba(239, 68, 68, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
        .puzzle-slot.sted-slot-red .slot-trans { color: #fca5a5; }
        .puzzle-slot.sted-slot-red .slot-role { color: #f87171; }
        .puzzle-slot.sted-slot-red.filled { border-color: #ef4444; }

        .puzzle-slot.sted-slot-green { border-color: rgba(34, 197, 94, 0.55); background: linear-gradient(180deg, rgba(34, 197, 94, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
        .puzzle-slot.sted-slot-green .slot-trans { color: #86efac; }
        .puzzle-slot.sted-slot-green .slot-role { color: #4ade80; }
        .puzzle-slot.sted-slot-green.filled { border-color: #22c55e; }

        .puzzle-slot.sted-slot-gray { border-color: rgba(148, 163, 184, 0.55); background: linear-gradient(180deg, rgba(148, 163, 184, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
        .puzzle-slot.sted-slot-gray .slot-trans { color: #cbd5e1; }
        .puzzle-slot.sted-slot-gray .slot-role { color: #94a3b8; }
        .puzzle-slot.sted-slot-gray.filled { border-color: #94a3b8; }

        /* Holdning slot colors */
        .puzzle-slot.holdning-slot-blue { border-color: rgba(2, 132, 199, 0.55); background: linear-gradient(180deg, rgba(2, 132, 199, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
        .puzzle-slot.holdning-slot-blue .slot-trans { color: #7dd3fc; }
        .puzzle-slot.holdning-slot-blue .slot-role { color: #38bdf8; }
        .puzzle-slot.holdning-slot-blue.filled { border-color: #0284c7; }

        .puzzle-slot.holdning-slot-red { border-color: rgba(239, 68, 68, 0.55); background: linear-gradient(180deg, rgba(239, 68, 68, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
        .puzzle-slot.holdning-slot-red .slot-trans { color: #fca5a5; }
        .puzzle-slot.holdning-slot-red .slot-role { color: #f87171; }
        .puzzle-slot.holdning-slot-red.filled { border-color: #ef4444; }

        .puzzle-slot.holdning-slot-green { border-color: rgba(34, 197, 94, 0.55); background: linear-gradient(180deg, rgba(34, 197, 94, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
        .puzzle-slot.holdning-slot-green .slot-trans { color: #86efac; }
        .puzzle-slot.holdning-slot-green .slot-role { color: #4ade80; }
        .puzzle-slot.holdning-slot-green.filled { border-color: #22c55e; }

        .puzzle-slot.holdning-slot-yellow { border-color: rgba(234, 179, 8, 0.55); background: linear-gradient(180deg, rgba(234, 179, 8, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
        .puzzle-slot.holdning-slot-yellow .slot-trans { color: #fde047; }
        .puzzle-slot.holdning-slot-yellow .slot-role { color: #facc15; }
        .puzzle-slot.holdning-slot-yellow.filled { border-color: #eab308; }

        .slot-hint {
            font-size: 1.15rem;
            color: #ffffff;
            font-weight: 800;
            line-height: 1.25;
            letter-spacing: -0.2px;
            text-shadow: 0 1px 3px rgba(0, 0, 0, 0.6);
        }
        .slot-trans {
            font-size: 0.92rem;
            font-weight: 600;
            line-height: 1.25;
            margin-top: 0.2rem;
            letter-spacing: 0.2px;
        }
        .slot-role {
            font-size: 0.78rem;
            text-transform: uppercase;
            letter-spacing: 0.8px;
            margin-top: 0.35rem;
            font-weight: 800;
            opacity: 0.9;
        }
        .slot-number {
            position: absolute;
            top: 6px;
            left: 8px;
            font-size: 0.8rem;
            font-weight: 800;
            opacity: 0.75;
            color: #94a3b8;
        }
        .slot-filled-word, .slot-text {
            font-weight: 800;
            font-size: 1.25rem;
            line-height: 1.2;
            color: #ffffff;
            margin-bottom: 0.15rem;
        }
        .slot-remove {
            position: absolute;
            top: 6px;
            right: 8px;
            font-size: 0.85rem;
            color: #94a3b8;
            transition: color 0.2s;
        }
        .puzzle-slot.filled:hover .slot-remove {
            color: #f87171;
        }

        .puzzle-bank { display: flex; flex-wrap: wrap; gap: 0.8rem; justify-content: center; margin-bottom: 1.5rem; }
        .puzzle-word-btn {
            background: #37474F;
            border: 2px solid #546E7A;
            color: #fff;
            padding: 0.7rem 1.4rem;
            border-radius: 25px;
            font-size: 1.1rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s;
        }
        .puzzle-word-btn:hover:not(:disabled) { background: #455A64; transform: scale(1.05); }
        .puzzle-word-btn:disabled { opacity: 0.3; cursor: not-allowed; border-style: dashed; }

        .puzzle-feedback { text-align: center; min-height: 60px; display: flex; flex-direction: column; align-items: center; gap: 0.8rem; }
        .feedback-msg { font-size: 1.25rem; padding: 0.8rem 1.5rem; border-radius: 12px; line-height: 1.4; }
        .feedback-msg.success { background: rgba(76, 175, 80, 0.2); border: 1px solid #4CAF50; color: #81C784; }
        .feedback-msg.error { background: rgba(244, 67, 54, 0.2); border: 1px solid #F44336; color: #EF9A9A; }
        .puzzle-action-row { display: flex; gap: 0.8rem; align-items: center; }
        .next-task-btn, .retry-task-btn {
            background: #2196F3;
            border: none;
            color: #fff;
            padding: 0.6rem 1.3rem;
            border-radius: 20px;
            font-size: 1rem;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.2s;
        }
        .next-task-btn:hover { background: #1976D2; }
        .retry-task-btn { background: #FF9800; }
        .retry-task-btn:hover { background: #F57C00; }
    `,document.head.appendChild(f)}export{ee as renderOrdstillingAltIntroView};
