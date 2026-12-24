import"./index-e03Q-tNX.js";import{h as e,g as j,a0 as J}from"./translations-bundle-YTSO-kTR.js";import{c as ge}from"./grammarToggle-lVyv_1vr.js";import{c as R}from"./cleanIllustrationToggle-QkbcaRPi.js";import{r as x}from"./designSystemIcons-BbycS5p3.js";import{b as q,a as K}from"./puzzle_slot_hints-BscDLGg9.js";function ye(Z,ee,A={}){const S=document.createElement("div");S.className="view-container";const I=document.createElement("div");I.className="top-bar";const V=document.createElement("button");V.className="back-btn",V.innerHTML=`← ${e("back")}`,V.onclick=()=>ee("ordstilling"),I.appendChild(V),S.appendChild(I);const Q=document.createElement("h1");Q.textContent=e("ordstilling_intro_title")||"Introduktion - start her",S.appendChild(Q);const re=ge(S);S.appendChild(re);const U=document.createElement("div");U.className="grammar-system-banner",U.innerHTML=`
        <div class="grammar-system-item"><span class="grammar-dot" style="background: #22c55e;"></span> <strong style="color: #4ade80;">Substantiv / Pronomen</strong></div>
        <div class="grammar-system-item"><span class="grammar-dot" style="background: #ef4444;"></span> <strong style="color: #f87171;">Verbum</strong></div>
        <div class="grammar-system-item"><span class="grammar-dot" style="background: #0284c7;"></span> <strong style="color: #60a5fa;">Central- / Holdningsadverbium</strong></div>
        <div class="grammar-system-item"><span class="grammar-dot" style="background: #06b6d4;"></span> <strong style="color: #22d3ee;">Mådesadverbium</strong></div>
        <div class="grammar-system-item"><span class="grammar-dot" style="background: #f97316;"></span> <strong style="color: #fb923c;">Adjektiv</strong></div>
        <div class="grammar-system-item"><span class="grammar-dot" style="background: #eab308;"></span> <strong style="color: #fde047;">Sted (Præposition)</strong></div>
        <div class="grammar-system-item"><span class="grammar-dot" style="background: #94a3b8;"></span> <strong style="color: #cbd5e1;">Tid (Tidsadverbium)</strong></div>
        <div class="grammar-system-item"><span class="grammar-dot" style="background: #8b5cf6;"></span> <strong style="color: #c084fc;">Konjunktion / Ledsætning</strong></div>
    `,S.appendChild(U);const W=document.createElement("div");W.className="intro-tabs-nav";const F=document.createElement("button");F.className="intro-tab-btn active",F.innerHTML=`<strong>${e("intro_tab_part1")}</strong> <span>${e("intro_tab_part1_sub")}</span>`;const P=document.createElement("button");P.className="intro-tab-btn",P.innerHTML=`<strong>${e("intro_tab_part2")}</strong> <span>${e("intro_tab_part2_sub")}</span>`;const D=document.createElement("button");D.className="intro-tab-btn",D.innerHTML=`<strong>${e("intro_tab_part3")}</strong> <span>${e("intro_tab_part3_sub")}</span>`;const Y=document.createElement("button");Y.className="intro-tab-btn",Y.innerHTML=`<strong>${e("intro_tab_part4")}</strong> <span>${e("intro_tab_part4_sub")}</span>`,W.appendChild(F),W.appendChild(P),W.appendChild(D),W.appendChild(Y),S.appendChild(W);const B=document.createElement("div");B.className="intro-part-container active";const L=document.createElement("div");L.className="intro-part-container",L.style.display="none";const H=document.createElement("div");H.className="intro-part-container",H.style.display="none";const M=document.createElement("div");M.className="intro-part-container",M.style.display="none",S.appendChild(B),S.appendChild(L),S.appendChild(H),S.appendChild(M);function X(y){const i=j();history.pushState(null,"","#/"+i+"/ordstilling_intro/part"+y),F.classList.toggle("active",y===1),P.classList.toggle("active",y===2),D.classList.toggle("active",y===3),Y.classList.toggle("active",y===4),B.style.display=y===1?"block":"none",L.style.display=y===2?"block":"none",H.style.display=y===3?"block":"none",M.style.display=y===4?"block":"none"}F.onclick=()=>X(1),P.onclick=()=>X(2),D.onclick=()=>X(3),Y.onclick=()=>X(4);function N(y){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const i=new SpeechSynthesisUtterance(y);i.lang="da-DK",i.rate=.9,window.speechSynthesis.speak(i)}function ae(){const y=document.createElement("div");y.className="intro-hero-card",y.innerHTML=`
            <h2>${e("part1_hero_title")}</h2>
            <p class="hero-desc">
                ${e("part1_hero_desc")}
            </p>
        `,B.appendChild(y);const i=document.createElement("div");i.className="hero-image-wrapper photo-overlay-container",i.innerHTML=`
            <div class="photo-overlay-wrap">
                <img src="assets/foto_metafor_clean.jpg" alt="${e("part1_hero_img_alt")}" class="hero-image">
                <svg class="photo-overlay-svg" viewBox="0 0 1376 768" preserveAspectRatio="none">
                    <defs>
                        <marker id="arrowhead-green" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                            <polygon points="0 0, 8 3, 0 6" fill="#22c55e" />
                        </marker>
                        <marker id="arrowhead-red" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                            <polygon points="0 0, 8 3, 0 6" fill="#ef4444" />
                        </marker>
                        <marker id="arrowhead-yellow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                            <polygon points="0 0, 8 3, 0 6" fill="#eab308" />
                        </marker>
                        <marker id="arrowhead-blue" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                            <polygon points="0 0, 8 3, 0 6" fill="#0284c7" />
                        </marker>
                        <marker id="arrowhead-gray" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
                        </marker>
                    </defs>
                    <!-- Arrow 1: Fra Boks 1 (Hvem/hvad - Substantiv) til kvinde -->
                    <line x1="430" y1="130" x2="620" y2="340" stroke="#22c55e" stroke-width="4" marker-end="url(#arrowhead-green)" />
                    <!-- Arrow 4: Fra Boks 4 (Hvornår - Tid) til himmel/bygning -->
                    <line x1="1130" y1="120" x2="1180" y2="150" stroke="#94a3b8" stroke-width="4" marker-end="url(#arrowhead-gray)" />
                    <!-- Arrow 2: Fra Boks 2 (Handling - Verbum) til cykel/pedaler -->
                    <line x1="880" y1="450" x2="740" y2="480" stroke="#ef4444" stroke-width="4" marker-end="url(#arrowhead-red)" />
                    <!-- Arrow 3: Fra Boks 3 (Sted) til gaden -->
                    <line x1="300" y1="600" x2="520" y2="610" stroke="#eab308" stroke-width="4" marker-end="url(#arrowhead-yellow)" />
                </svg>
                <!-- Box 1: Hvem eller hvad taler vi om? -->
                <div class="photo-bubble bubble-1">
                    <div class="bubble-q">1. ${e("part1_q1")}</div>
                    <div class="bubble-ans ans-green">En kvinde</div>
                </div>
                <!-- Box 4: Hvornår sker det? -->
                <div class="photo-bubble bubble-4">
                    <div class="bubble-q">4. ${e("part1_q4")}</div>
                    <div class="bubble-ans ans-gray">om morgenen</div>
                </div>
                <!-- Box 2: Hvad laver personen eller tingen? -->
                <div class="photo-bubble bubble-2">
                    <div class="bubble-q">2. ${e("part1_q2")}</div>
                    <div class="bubble-ans ans-red">cykler</div>
                </div>
                <!-- Box 3: Hvor sker det? -->
                <div class="photo-bubble bubble-3">
                    <div class="bubble-q">3. ${e("part1_q3")}</div>
                    <div class="bubble-ans ans-yellow">på gaden</div>
                </div>
            </div>
        `;const r=i.querySelector(".photo-overlay-wrap"),l=R(r);i.insertBefore(l,r),B.appendChild(i);const o=document.createElement("div");o.className="simple-steps-grid",[{num:"1",q:e("part1_q1"),ans:"En kvinde",colorClass:"step-green",icon:x("user","👤",{size:16}),grammar:e("part1_g1")},{num:"2",q:e("part1_q2"),ans:"cykler",colorClass:"step-red",icon:x("bicycle","🚲",{size:16}),grammar:e("part1_g2")},{num:"3",q:e("part1_q3"),ans:"på gaden",colorClass:"step-yellow",icon:x("mapPin","📍",{size:16}),grammar:e("part1_g3")},{num:"4",q:e("part1_q4"),ans:"om morgenen",colorClass:"step-gray",icon:x("clock","⏰",{size:16}),grammar:e("part1_g4")}].forEach(a=>{const d=document.createElement("div");d.className=`simple-step-card ${a.colorClass}`,d.innerHTML=`
                <div class="step-badge">${a.num}</div>
                <div class="step-card-content">
                    <div class="step-q">${a.icon} ${a.q}</div>
                    <div class="step-ans">${a.ans}</div>
                    <div class="grammar-badge">${x("tag","🏷️",{size:13})} ${a.grammar}</div>
                </div>
            `,o.appendChild(d)}),B.appendChild(o);const u=document.createElement("div");u.className="grammar-extra-info";const g=(e("part1_grammar_box_title")||"").replace(/^🎓\s*/,""),v=(e("part1_grammar_box_note")||"").replace(/^💡\s*/,"");u.innerHTML=`
            <h4>${x("graduationCap","🎓",{size:18})} ${g}</h4>
            <p>${e("part1_grammar_box_substantiv")}</p>
            <p>${e("part1_grammar_box_verbum")}</p>
            <p>${e("part1_grammar_box_praeposition")}</p>
            <p>${e("part1_grammar_box_tidsadverbium")}</p>
            <p>${e("part1_grammar_box_adjektiv")}</p>
            <p>${e("part1_grammar_box_konjunktion")}</p>
            <small>${x("lightbulb","💡",{size:14})} ${v}</small>
        `,B.appendChild(u);const f=document.createElement("div");f.className="finished-sentence-banner",f.innerHTML=`
            <div class="banner-label">${e("part1_finished_sentence_label")}</div>
            <div class="banner-sentence">
                <span class="word-green">En kvinde</span> 
                <span class="word-red">cykler</span> 
                <span class="word-yellow">på gaden</span> 
                <span class="word-gray">om morgenen</span>.
            </div>
            <button class="listen-btn" title="Hør udtale">
                <span>${x("volume","🔊",{size:16})}</span> ${e("part1_listen_btn")}
            </button>
        `;const p=f.querySelector(".listen-btn");p.onclick=()=>N("En kvinde cykler på gaden om morgenen"),B.appendChild(f);const s=document.createElement("div");s.className="section-divider";const _=(e("part1_try_title")||"").replace(/^✍️\s*/,"");s.innerHTML=`
            <h2>${x("edit","✍️",{size:22})} ${_}</h2>
            <p>${e("part1_try_desc")}</p>
        `,B.appendChild(s);const n=document.createElement("div");n.className="exercise-sub-tabs";const b=document.createElement("button");b.className="ex-sub-tab active",b.textContent=e("part1_tab_builder");const C=document.createElement("button");C.className="ex-sub-tab",C.textContent=e("part1_tab_puzzle"),n.appendChild(b),n.appendChild(C),B.appendChild(n);const c=document.createElement("div");c.className="exercise-panel active";const t=document.createElement("div");t.className="exercise-panel",t.style.display="none",B.appendChild(c),B.appendChild(t),b.onclick=()=>{b.classList.add("active"),C.classList.remove("active"),c.style.display="block",t.style.display="none"},C.onclick=()=>{C.classList.add("active"),b.classList.remove("active"),t.style.display="block",c.style.display="none"},te(c),le(t)}function te(y){const i=[{q:e("part1_builder_q1"),colorClass:"step-green",grammar:e("part1_builder_g1"),options:["En kvinde","En mand","En hund","En dreng","En pige","Bussen"]},{q:e("part1_builder_q2"),colorClass:"step-red",grammar:e("part1_builder_g2"),options:["cykler","løber","drikker kaffe","spiser mad","læser en bog","kører"]},{q:e("part1_builder_q3"),colorClass:"step-yellow",grammar:e("part1_builder_g3"),options:["på gaden","i parken","på caféen","i skolen","i køkkenet"]},{q:e("part1_builder_q4"),colorClass:"step-gray",grammar:e("part1_builder_g4"),options:["om morgenen","om aftenen","hver dag","lige nu","i dag"]}];let r=["En kvinde","cykler","på gaden","om morgenen"];const l=document.createElement("div");l.className="step-builder-card";const o=document.createElement("div");o.className="builder-live-sentence";function k(){o.innerHTML=`
                <div class="live-label">${e("part1_live_label")}</div>
                <div class="live-text">
                    <span class="word-green">${r[0]}</span> 
                    <span class="word-red">${r[1]}</span> 
                    <span class="word-yellow">${r[2]}</span> 
                    <span class="word-gray">${r[3]}</span>.
                </div>
                <button class="listen-btn-small" title="Lyt"><span>${x("volume","🔊",{size:14})}</span> ${e("part1_listen_pronunciation")}</button>
            `;const m=o.querySelector(".listen-btn-small");m.onclick=()=>N(`${r[0]} ${r[1]} ${r[2]} ${r[3]}`)}const u=document.createElement("div");u.className="builder-questions-list",i.forEach((m,g)=>{const h=document.createElement("div");h.className=`builder-q-row ${m.colorClass}`;const v=document.createElement("div");v.className="builder-q-title",v.innerHTML=`${m.q} <span class="grammar-badge-inline">${m.grammar}</span>`,h.appendChild(v);const f=document.createElement("div");f.className="builder-btn-grid",m.options.forEach(p=>{const s=document.createElement("button");s.className=`chip-btn ${r[g]===p?"selected":""}`,s.textContent=p,s.onclick=()=>{r[g]=p,h.querySelectorAll(".chip-btn").forEach(w=>w.classList.remove("selected")),s.classList.add("selected"),k()},f.appendChild(s)}),h.appendChild(f),u.appendChild(h)}),l.appendChild(u),l.appendChild(o),y.appendChild(l),k()}function le(y){const i=[{correct:["En kvinde","cykler","på gaden","om morgenen"],scrambled:["på gaden","om morgenen","En kvinde","cykler"]},{correct:["En mand","drikker kaffe","på caféen","om morgenen"],scrambled:["drikker kaffe","på caféen","om morgenen","En mand"]},{correct:["En hund","løber","i parken","hver dag"],scrambled:["i parken","En hund","hver dag","løber"]},{correct:["En pige","læser en bog","i skolen","i dag"],scrambled:["i dag","læser en bog","i skolen","En pige"]},{correct:["Bussen","kører","på gaden","lige nu"],scrambled:["lige nu","på gaden","Bussen","kører"]},{correct:["En familie","spiser aftensmad","i køkkenet","om aftenen"],scrambled:["om aftenen","En familie","i køkkenet","spiser aftensmad"]},{correct:["En dreng","spiller fodbold","i haven","om eftermiddagen"],scrambled:["i haven","spiller fodbold","om eftermiddagen","En dreng"]},{correct:["Lægen","taler i telefon","på hospitalet","hele tiden"],scrambled:["på hospitalet","hele tiden","Lægen","taler i telefon"]},{correct:["En kat","sover","i sengen","om natten"],scrambled:["sover","om natten","i sengen","En kat"]},{correct:["Toget","ankommer","på stationen","klokken otte"],scrambled:["klokken otte","ankommer","på stationen","Toget"]}];let r=0,l=[null,null,null,null];const o=new Set,k=document.createElement("div");k.className="puzzle-wrapper";function u(){k.innerHTML="",l=[null,null,null,null];const m=i[r],g=document.createElement("div");g.className="puzzle-header";const h=document.createElement("div");h.className="puzzle-pills-row",i.forEach((c,t)=>{const a=document.createElement("button");a.className=`puzzle-pill ${t===r?"active":""} ${o.has(t)?"completed":""}`,a.textContent=t+1,a.title=`${e("part1_puzzle_pill_title")} ${t+1}`,a.onclick=()=>{r=t,u()},h.appendChild(a)}),g.appendChild(h);const v=document.createElement("div");v.className="puzzle-counter",v.textContent=e("part1_puzzle_counter",{current:r+1,total:i.length}),g.appendChild(v);const f=document.createElement("div");f.className="puzzle-guide",f.innerHTML=`
                ${e("part1_puzzle_guide")}
                <br><small>${e("part1_puzzle_guide_sub")}</small>
            `,g.appendChild(f),k.appendChild(g);const p=document.createElement("div");p.className="puzzle-slots";const s=j(),w=[q("hvem_hvad","1.","[Subjekt]",s),q("hvad_laver","2.","[Verbum - V2]",s),q("hvor","3.","[Sted]",s),q("hvornaar","4.","[Tid]",s)];w.forEach((c,t)=>{const a=document.createElement("div");a.className=`puzzle-slot slot-${t}`,a.innerHTML=`
                    <span class="slot-hint">${c.danish}</span>
                    <span class="slot-trans">${c.translation}</span>
                    <span class="slot-role">${c.role}</span>
                `,a.dataset.idx=t,a.onclick=()=>{l[t]&&(l[t]=null,b())},p.appendChild(a)}),k.appendChild(p);const _=document.createElement("div");_.className="puzzle-bank",k.appendChild(_);const n=document.createElement("div");n.className="puzzle-feedback",k.appendChild(n);function b(){p.querySelectorAll(".puzzle-slot").forEach((a,d)=>{const z=l[d],$=w[d];z?(a.classList.add("filled"),a.innerHTML=K(z,$.role,d+1)):(a.classList.remove("filled"),a.innerHTML=`
                            <span class="slot-hint">${$.danish}</span>
                            <span class="slot-trans">${$.translation}</span>
                            <span class="slot-role">${$.role}</span>
                        `)}),_.innerHTML="";const c=[...l].filter(Boolean),t={};m.scrambled.forEach(a=>t[a]=(t[a]||0)+1),c.forEach(a=>{t[a]&&t[a]--}),m.scrambled.forEach(a=>{const d=document.createElement("button");d.className="puzzle-word-btn",d.textContent=a,(t[a]||0)>0||(d.disabled=!0,d.classList.add("placed")),d.onclick=()=>{const $=l.indexOf(null);$!==-1&&(l[$]=a,b())},_.appendChild(d)}),l.includes(null)?n.innerHTML="":C()}function C(){const c=l.every((a,d)=>a===m.correct[d]),t=`${l[0]} ${l[1]} ${l[2]} ${l[3]}.`;c?(o.add(r),h.querySelectorAll(".puzzle-pill").forEach((a,d)=>{o.has(d)&&a.classList.add("completed")}),n.innerHTML=`
                        <div class="feedback-msg success">
                            ${e("part1_feedback_correct")} "<strong>${t}</strong>"
                        </div>
                        <div class="puzzle-action-row">
                            <button class="listen-btn-small" id="puzzle-listen-btn"><span>${x("volume","🔊",{size:14})}</span> ${e("part1_listen_pronunciation")}</button>
                            <button class="next-task-btn" id="puzzle-next-btn">
                                ${r<i.length-1?e("part1_next_task"):e("part1_start_over")}
                            </button>
                        </div>
                    `,n.querySelector("#puzzle-listen-btn").onclick=()=>N(t),n.querySelector("#puzzle-next-btn").onclick=()=>{r=(r+1)%i.length,u()}):(n.innerHTML=`
                        <div class="feedback-msg error">
                            ${e("part1_feedback_error")}
                        </div>
                        <button class="retry-task-btn" id="puzzle-retry-btn">${e("part1_retry")}</button>
                    `,n.querySelector("#puzzle-retry-btn").onclick=()=>{l=[null,null,null,null],n.innerHTML="",b()})}b()}u(),y.appendChild(k)}function ne(){const y=document.createElement("div");y.className="intro-hero-card",y.innerHTML=`
            <h2>${e("part2_adv_hero_title")}</h2>
            <p class="hero-desc">
                ${e("part2_adv_hero_desc")}
            </p>
        `,L.appendChild(y);const i=document.createElement("div");i.className="hero-image-wrapper photo-overlay-container",i.innerHTML=`
            <div class="photo-overlay-wrap">
                <img src="assets/foto_metafor_clean.jpg" alt="${e("part2_adv_hero_img_alt")}" class="hero-image">
                <svg class="photo-overlay-svg" viewBox="0 0 1376 768" preserveAspectRatio="none">
                    <defs>
                        <marker id="arrowhead-5-green" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                            <polygon points="0 0, 8 3, 0 6" fill="#22c55e" />
                        </marker>
                        <marker id="arrowhead-5-red" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                            <polygon points="0 0, 8 3, 0 6" fill="#ef4444" />
                        </marker>
                        <marker id="arrowhead-5-yellow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                            <polygon points="0 0, 8 3, 0 6" fill="#eab308" />
                        </marker>
                        <marker id="arrowhead-5-blue" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                            <polygon points="0 0, 8 3, 0 6" fill="#0284c7" />
                        </marker>
                        <marker id="arrowhead-5-gray" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
                        </marker>
                    </defs>
                    <!-- Arrow 1: Hvem (Substantiv) -> kvinde -->
                    <line x1="430" y1="130" x2="620" y2="330" stroke="#22c55e" stroke-width="4" marker-end="url(#arrowhead-5-green)" />
                    <!-- Arrow 5: Hvornår (Tid) -> himmel -->
                    <line x1="1130" y1="120" x2="1180" y2="150" stroke="#94a3b8" stroke-width="4" marker-end="url(#arrowhead-5-gray)" />
                    <!-- Arrow 2: Handling (Verbum) -> cykel/pedaler -->
                    <line x1="910" y1="350" x2="750" y2="430" stroke="#ef4444" stroke-width="4" marker-end="url(#arrowhead-5-red)" />
                    <!-- Arrow 3: Centraladverbium (modificerer verbet) -> handling/cykel -->
                    <line x1="910" y1="520" x2="780" y2="490" stroke="#0284c7" stroke-width="4" marker-end="url(#arrowhead-5-blue)" />
                    <!-- Arrow 4: Sted -> vejbanen -->
                    <line x1="300" y1="620" x2="520" y2="620" stroke="#eab308" stroke-width="4" marker-end="url(#arrowhead-5-yellow)" />
                </svg>
                <!-- Box 1: Subjekt -->
                <div class="photo-bubble bubble-5-subjekt">
                    <div class="bubble-q">1. ${e("part2_adv_q1")}</div>
                    <div class="bubble-ans ans-green">En kvinde</div>
                </div>
                <!-- Box 5: Tid -->
                <div class="photo-bubble bubble-5-tid">
                    <div class="bubble-q">5. ${e("part2_adv_q5")}</div>
                    <div class="bubble-ans ans-gray">om morgenen</div>
                </div>
                <!-- Box 2: Verbum -->
                <div class="photo-bubble bubble-5-verb">
                    <div class="bubble-q">2. ${e("part2_adv_q2")}</div>
                    <div class="bubble-ans ans-red">cykler</div>
                </div>
                <!-- Box 3: Centraladverbium (Modificerer verbet) -->
                <div class="photo-bubble bubble-5-adv">
                    <div class="bubble-q">3. ${e("part2_adv_q3")}</div>
                    <div class="bubble-ans ans-blue">ikke / faktisk / vist</div>
                </div>
                <!-- Box 4: Sted -->
                <div class="photo-bubble bubble-5-sted">
                    <div class="bubble-q">4. ${e("part2_adv_q4")}</div>
                    <div class="bubble-ans ans-yellow">på gaden</div>
                </div>
            </div>
        `;const r=i.querySelector(".photo-overlay-wrap"),l=R(r);i.insertBefore(l,r),L.appendChild(i);const o=document.createElement("div");o.className="simple-steps-grid steps-grid-5",[{num:"1",q:e("part2_adv_q1"),ans:"En kvinde",colorClass:"step-green",icon:x("user","👤",{size:16}),note:e("part2_adv_note_1"),grammar:e("part2_adv_g1")},{num:"2",q:e("part2_adv_q2"),ans:"cykler",colorClass:"step-red",icon:x("bicycle","🚲",{size:16}),note:e("part2_adv_note_2"),grammar:e("part2_adv_g2")},{num:"3",q:e("part2_adv_q3"),ans:"ikke / faktisk / vist",colorClass:"step-blue",icon:x("activity","⚡",{size:16}),note:e("part2_adv_note_3"),grammar:e("part2_adv_g3")},{num:"4",q:e("part2_adv_q4"),ans:"på gaden",colorClass:"step-yellow",icon:x("mapPin","📍",{size:16}),note:e("part2_adv_note_4"),grammar:e("part2_adv_g4")},{num:"5",q:e("part2_adv_q5"),ans:"om morgenen",colorClass:"step-gray",icon:x("clock","⏰",{size:16}),note:e("part2_adv_note_5"),grammar:e("part2_adv_g5")}].forEach(b=>{const C=document.createElement("div");C.className=`simple-step-card ${b.colorClass}`,C.innerHTML=`
                <div class="step-badge">${b.num}</div>
                <div class="step-card-content">
                    <div class="step-q">${b.icon} ${b.q}</div>
                    <div class="step-ans">${b.ans}</div>
                    <small style="color: #94a3b8; font-size: 0.8rem;">${b.note}</small>
                    <div class="grammar-badge">${x("tag","🏷️",{size:13})} ${b.grammar}</div>
                </div>
            `,o.appendChild(C)}),L.appendChild(o);const u=document.createElement("div");u.className="modifier-explanation-card",u.innerHTML=`
            <h3>${e("part2_adv_box_title")}</h3>
            <p>${e("part2_adv_box_desc")}</p>
            <div class="modifier-examples-list">
                <div class="mod-ex-item"><span class="mod-tag ans-blue">ikke</span> <span>${e("part2_adv_box_ikke")}</span></div>
                <div class="mod-ex-item"><span class="mod-tag ans-blue">faktisk</span> <span>${e("part2_adv_box_faktisk")}</span></div>
                <div class="mod-ex-item"><span class="mod-tag ans-blue">vist</span> <span>${e("part2_adv_box_vist")}</span></div>
                <div class="mod-ex-item"><span class="mod-tag ans-blue">altid / aldrig</span> <span>${e("part2_adv_box_altid")}</span></div>
                <div class="mod-ex-item"><span class="mod-tag ans-blue">gerne / måske</span> <span>${e("part2_adv_box_gerne")}</span></div>
            </div>
            <div class="modifier-rule-badge">
                ${e("part2_adv_box_rule")}
            </div>
        `,L.appendChild(u);const m=document.createElement("div");m.className="finished-sentence-banner";let g="ikke";const h=["ikke","faktisk","vist","altid","aldrig","gerne","ofte"];function v(){m.innerHTML=`
                <div class="banner-label">${e("part2_adv_finished_label")}</div>
                <div class="banner-sentence">
                    <span class="word-green">En kvinde</span> 
                    <span class="word-red">cykler</span> 
                    <strong class="word-blue adv-pulse">${g}</strong> 
                    <span class="word-yellow">på gaden</span> 
                    <span class="word-gray">om morgenen</span>.
                </div>
                <div class="adv-switcher-row">
                    <span class="adv-switcher-hint">${e("part2_adv_switch_label")}</span>
                    <div class="adv-chips-wrap"></div>
                </div>
                <button class="listen-btn" title="Lyt til sætningen">
                    <span>${x("volume","🔊",{size:16})}</span> ${e("part1_listen_btn")}
                </button>
            `;const b=m.querySelector(".adv-chips-wrap");h.forEach(c=>{const t=document.createElement("button");t.className=`adv-quick-chip ${c===g?"active":""}`,t.textContent=c;const a=J[j()]?.[c];a&&j()!=="da"&&(t.title=a),t.onclick=()=>{g=c,v()},b.appendChild(t)});const C=m.querySelector(".listen-btn");C.onclick=()=>N(`En kvinde cykler ${g} på gaden om morgenen`)}v(),L.appendChild(m);const f=document.createElement("div");f.className="section-divider",f.innerHTML=`
            <h2>${e("part2_adv_try_title")}</h2>
            <p>${e("part2_adv_try_desc")}</p>
        `,L.appendChild(f);const p=document.createElement("div");p.className="exercise-sub-tabs";const s=document.createElement("button");s.className="ex-sub-tab active",s.textContent=e("part2_adv_tab_builder");const w=document.createElement("button");w.className="ex-sub-tab",w.textContent=e("part2_adv_tab_puzzle"),p.appendChild(s),p.appendChild(w),L.appendChild(p);const _=document.createElement("div");_.className="exercise-panel active";const n=document.createElement("div");n.className="exercise-panel",n.style.display="none",L.appendChild(_),L.appendChild(n),s.onclick=()=>{s.classList.add("active"),w.classList.remove("active"),_.style.display="block",n.style.display="none"},w.onclick=()=>{w.classList.add("active"),s.classList.remove("active"),n.style.display="block",_.style.display="none"},oe(_),se(n)}function oe(y){const i={cykler:"",løber:"",kører:"",arbejder:"",drikker:"kaffe",spiser:"mad",læser:"en bog"},r={"":null,kaffe:"drikker",mad:"spiser",aftensmad:"spiser","en bog":"læser"},l=[{key:"subj",q:e("part2_adv_builder_q1"),colorClass:"step-green",grammar:e("part2_adv_g1"),options:["En kvinde","En mand","En hund","En dreng","En pige","Bussen","Lægen","Familien"]},{key:"verb",q:e("part2_adv_builder_q2"),colorClass:"step-red",grammar:e("part2_adv_g2"),options:["cykler","løber","drikker","spiser","læser","kører","arbejder"]},{key:"adv",q:e("part2_adv_builder_q3"),colorClass:"step-blue",grammar:e("part2_adv_g3"),options:["ikke","faktisk","vist","altid","aldrig","ofte","gerne","måske"]},{key:"obj",q:e("part2_adv_builder_q_obj")||"4. Hvad drikker/spiser/læser personen? (Objekt efter centraladverbiet)",colorClass:"step-green",grammar:e("part2_adv_g_obj")||"Substantiv (objekt)",options:["","kaffe","mad","aftensmad","en bog"]},{key:"place",q:e("part2_adv_builder_q4"),colorClass:"step-yellow",grammar:e("part2_adv_g4"),options:["på gaden","i parken","på caféen","i skolen","i haven","i køkkenet"]},{key:"time",q:e("part2_adv_builder_q5"),colorClass:"step-gray",grammar:e("part2_adv_g5"),options:["om morgenen","om aftenen","hver dag","lige nu","i dag","om natten"]}];let o=["En kvinde","cykler","ikke","","på gaden","om morgenen"];const k=document.createElement("div");k.className="step-builder-card";const u=document.createElement("div");u.className="builder-live-sentence";const m=document.createElement("div");m.className="builder-questions-list";function g(){m.querySelectorAll(".builder-q-row").forEach((f,p)=>{f.querySelectorAll(".chip-btn").forEach(s=>{s.classList.toggle("selected",s.dataset.val===o[p])})})}function h(){const v=!!o[3],f=v?` <span class="word-green">${o[3]}</span>`:"",p=v?`${o[0]} ${o[1]} ${o[2]} ${o[3]} ${o[4]} ${o[5]}`:`${o[0]} ${o[1]} ${o[2]} ${o[4]} ${o[5]}`;u.innerHTML=`
                <div class="live-label">${e("part2_adv_builder_live_label")}</div>
                <div class="live-text">
                    <span class="word-green">${o[0]}</span> 
                    <span class="word-red">${o[1]}</span> 
                    <span class="word-blue">${o[2]}</span>${f} 
                    <span class="word-yellow">${o[4]}</span> 
                    <span class="word-gray">${o[5]}</span>.
                </div>
                <button class="listen-btn-small" title="Lyt"><span>${x("volume","🔊",{size:14})}</span> ${e("part1_listen_pronunciation")}</button>
            `;const s=u.querySelector(".listen-btn-small");s.onclick=()=>N(p)}l.forEach((v,f)=>{const p=document.createElement("div");p.className=`builder-q-row ${v.colorClass}`;const s=document.createElement("div");s.className="builder-q-title",s.innerHTML=`${v.q} <span class="grammar-badge-inline">${v.grammar}</span>`,p.appendChild(s);const w=document.createElement("div");w.className="builder-btn-grid",v.options.forEach(_=>{const n=document.createElement("button");n.className=`chip-btn ${o[f]===_?"selected":""}`,n.dataset.val=_;const b=_===""?e("part2_adv_no_obj")||"- (intet objekt)":_;n.textContent=b;const C=_===""?"- (intet objekt)":_,c=J[j()]?.[C];c&&j()!=="da"&&(n.title=c),n.onclick=()=>{if(o[f]=_,v.key==="verb")o[3]=i[_]??"";else if(v.key==="obj"){const t=r[_];t?o[1]=t:_===""&&["drikker","spiser","læser"].includes(o[1])&&(o[1]="cykler")}g(),h()},w.appendChild(n)}),p.appendChild(w),m.appendChild(p)}),k.appendChild(m),k.appendChild(u),y.appendChild(k),h()}function se(y){const i=[{correct:["En kvinde","cykler","ikke","på gaden","om morgenen"],scrambled:["på gaden","ikke","En kvinde","om morgenen","cykler"]},{correct:["En mand","drikker","faktisk","kaffe","på caféen","om morgenen"],scrambled:["faktisk","kaffe","på caféen","drikker","om morgenen","En mand"]},{correct:["En hund","løber","altid","i parken","hver dag"],scrambled:["i parken","altid","En hund","hver dag","løber"]},{correct:["En pige","læser","gerne","en bog","i skolen","i dag"],scrambled:["gerne","i dag","en bog","En pige","læser","i skolen"]},{correct:["Bussen","kører","aldrig","på gaden","om natten"],scrambled:["om natten","aldrig","kører","på gaden","Bussen"]},{correct:["En familie","spiser","ofte","aftensmad","i køkkenet","om aftenen"],scrambled:["ofte","aftensmad","i køkkenet","spiser","En familie","om aftenen"]},{correct:["En dreng","spiller","vist","fodbold","i haven","om eftermiddagen"],scrambled:["i haven","vist","fodbold","En dreng","spiller","om eftermiddagen"]},{correct:["Lægen","taler","måske","i telefon","på hospitalet","lige nu"],scrambled:["måske","lige nu","i telefon","taler","på hospitalet","Lægen"]},{correct:["En kat","sover","altid","i sengen","om dagen"],scrambled:["sover","om dagen","altid","i sengen","En kat"]},{correct:["Toget","ankommer","faktisk","på stationen","til tiden"],scrambled:["til tiden","faktisk","Toget","ankommer","på stationen"]}];let r=0,l=[];const o=new Set,k=document.createElement("div");k.className="puzzle-wrapper";function u(){k.innerHTML="";const m=i[r],g=m.correct.length,h=g===6;l=Array(g).fill(null);const v=document.createElement("div");v.className="puzzle-header";const f=document.createElement("div");f.className="puzzle-pills-row",i.forEach((z,$)=>{const E=document.createElement("button");E.className=`puzzle-pill ${$===r?"active":""} ${o.has($)?"completed":""}`,E.textContent=$+1,E.title=`${e("part1_puzzle_pill_title")} ${$+1}`,E.onclick=()=>{r=$,u()},f.appendChild(E)}),v.appendChild(f);const p=document.createElement("div");p.className="puzzle-counter",p.textContent=e("part1_puzzle_counter",{current:r+1,total:i.length}),v.appendChild(p);const s=document.createElement("div");s.className="puzzle-guide";const w=h?e("part2_adv_puzzle_guide_sub_6")||"1. Hvem ➔ 2. Verbum ➔ 3. Centraladverbium ➔ 4. Objekt ➔ 5. Sted ➔ 6. Tid":e("part2_adv_puzzle_guide_sub");s.innerHTML=`
                <div>${e("part2_adv_puzzle_guide")}</div>
                <small>${w}</small>
            `,v.appendChild(s),k.appendChild(v);const _=document.createElement("div");_.className=`puzzle-slots ${h?"puzzle-slots-6":"puzzle-slots-5"}`;const n=j(),b=h?[q("hvem_hvad","1.","[Subjekt]",n),q("hvad_laver","2.","[Verbum - V2]",n),q("centraladverbium","3.","[Centraladverbium]",n),q("objekt","4.","[Objekt]",n),q("hvor","5.","[Sted]",n),q("hvornaar","6.","[Tid]",n)]:[q("hvem_hvad","1.","[Subjekt]",n),q("hvad_laver","2.","[Verbum - V2]",n),q("centraladverbium","3.","[Centraladverbium]",n),q("hvor","4.","[Sted]",n),q("hvornaar","5.","[Tid]",n)],C=h?["slot5-green","slot5-red","slot5-blue","slot5-green","slot5-yellow","slot5-gray"]:["slot5-green","slot5-red","slot5-blue","slot5-yellow","slot5-gray"];b.forEach((z,$)=>{const E=document.createElement("div");E.className=`puzzle-slot ${C[$]}`,E.innerHTML=`
                    <span class="slot-hint">${z.danish}</span>
                    <span class="slot-trans">${z.translation}</span>
                    <span class="slot-role">${z.role}</span>
                `,E.dataset.idx=$,E.onclick=()=>{l[$]&&(l[$]=null,a())},_.appendChild(E)}),k.appendChild(_);const c=document.createElement("div");c.className="puzzle-bank",k.appendChild(c);const t=document.createElement("div");t.className="puzzle-feedback",k.appendChild(t);function a(){_.querySelectorAll(".puzzle-slot").forEach((z,$)=>{const E=l[$],T=b[$];E?(z.classList.add("filled"),z.innerHTML=K(E,T.role,$+1)):(z.classList.remove("filled"),z.innerHTML=`
                            <span class="slot-hint">${T.danish}</span>
                            <span class="slot-trans">${T.translation}</span>
                            <span class="slot-role">${T.role}</span>
                        `)}),c.innerHTML="",m.scrambled.forEach(z=>{const $=l.includes(z),E=document.createElement("button");E.className=`puzzle-word-btn ${$?"placed":""}`,E.textContent=z,E.disabled=$;const T=J[j()]?.[z];T&&j()!=="da"&&(E.title=T),E.onclick=()=>{const G=l.indexOf(null);G!==-1&&(l[G]=z,a(),d())},c.appendChild(E)})}function d(){if(l.includes(null)){t.innerHTML="";return}const z=l.every((E,T)=>E===m.correct[T]),$=l.join(" ");if(z){o.add(r),f.querySelectorAll(".puzzle-pill").forEach((G,ue)=>{o.has(ue)&&G.classList.add("completed")});const E=`part2_puzzle_s${r+1}`,T=j()!=="da"?e(E):"";t.innerHTML=`
                        <div class="feedback-msg success">
                            ${e("part2_adv_puzzle_correct")} "<strong>${$}</strong>"
                            ${T?`<div class="puzzle-trans-text" style="font-size: 1rem; color: #cbd5e1; font-style: italic; margin-top: 0.4rem;">"${T}"</div>`:""}
                        </div>
                        <div class="puzzle-action-row">
                            <button class="listen-btn-small" id="puzzle-5-listen-btn"><span>${x("volume","🔊",{size:14})}</span> ${e("part1_listen_pronunciation")}</button>
                            <button class="next-task-btn" id="puzzle-5-next-btn">
                                ${r<i.length-1?e("part1_next_task"):e("part1_start_over")}
                            </button>
                        </div>
                    `,t.querySelector("#puzzle-5-listen-btn").onclick=()=>N($),t.querySelector("#puzzle-5-next-btn").onclick=()=>{r=(r+1)%i.length,u()}}else t.innerHTML=`
                        <div class="feedback-msg error">
                            ${e("part2_adv_puzzle_error")}
                        </div>
                        <button class="retry-task-btn" id="puzzle-5-retry-btn">${e("part1_retry")}</button>
                    `,t.querySelector("#puzzle-5-retry-btn").onclick=()=>{l=Array(g).fill(null),t.innerHTML="",a()}}a()}u(),y.appendChild(k)}function ie(){const y=document.createElement("div");y.className="intro-hero-card",y.innerHTML=`
            <h2>${e("part3_modal_hero_title")}</h2>
            <p class="hero-desc">
                ${e("part3_modal_hero_desc")}
            </p>
        `,H.appendChild(y);const i=document.createElement("div");i.className="hero-image-wrapper photo-overlay-container",i.innerHTML=`
            <div class="photo-overlay-wrap">
                <img src="assets/foto_metafor_clean.jpg" alt="${e("part3_modal_hero_img_alt")}" class="hero-image">
                <svg class="photo-overlay-svg" viewBox="0 0 1376 768" preserveAspectRatio="none">
                    <defs>
                        <marker id="arrowhead-6-green" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                            <polygon points="0 0, 8 3, 0 6" fill="#22c55e" />
                        </marker>
                        <marker id="arrowhead-6-pink" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                            <polygon points="0 0, 8 3, 0 6" fill="#f43f5e" />
                        </marker>
                        <marker id="arrowhead-6-yellow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                            <polygon points="0 0, 8 3, 0 6" fill="#eab308" />
                        </marker>
                        <marker id="arrowhead-6-red" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                            <polygon points="0 0, 8 3, 0 6" fill="#ef4444" />
                        </marker>
                        <marker id="arrowhead-6-blue" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                            <polygon points="0 0, 8 3, 0 6" fill="#0284c7" />
                        </marker>
                        <marker id="arrowhead-6-gray" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
                        </marker>
                    </defs>
                    <!-- Arrow 1: Hvem (Subjekt) -> kvinde -->
                    <line x1="430" y1="120" x2="600" y2="250" stroke="#22c55e" stroke-width="4" marker-end="url(#arrowhead-6-green)" />
                    <!-- Arrow 6: Hvornår (Tid) -> himmel -->
                    <line x1="1130" y1="120" x2="1180" y2="150" stroke="#94a3b8" stroke-width="4" marker-end="url(#arrowhead-6-gray)" />
                    <!-- Arrow 2: Hjælpeverbum (Kraft/styring) -> overkrop/styr -->
                    <line x1="930" y1="260" x2="710" y2="300" stroke="#f43f5e" stroke-width="4" marker-end="url(#arrowhead-6-pink)" />
                    <!-- Arrow 3: Centraladverbium (Modificerer) -> mellem styring og pedaler -->
                    <line x1="930" y1="410" x2="750" y2="400" stroke="#0284c7" stroke-width="4" marker-end="url(#arrowhead-6-blue)" />
                    <!-- Arrow 4: Hovedverbum (Handlingen i infinitiv) -> pedaler/hjul -->
                    <line x1="930" y1="560" x2="760" y2="490" stroke="#ef4444" stroke-width="4" marker-end="url(#arrowhead-6-red)" />
                    <!-- Arrow 5: Sted -> vejbanen -->
                    <line x1="300" y1="620" x2="520" y2="620" stroke="#eab308" stroke-width="4" marker-end="url(#arrowhead-6-yellow)" />
                </svg>
                <!-- Box 1: Subjekt -->
                <div class="photo-bubble bubble-6-subjekt">
                    <div class="bubble-q">1. ${e("part3_modal_q1")}</div>
                    <div class="bubble-ans ans-green">En kvinde</div>
                </div>
                <!-- Box 6: Tid -->
                <div class="photo-bubble bubble-6-tid">
                    <div class="bubble-q">6. ${e("part3_modal_q6")}</div>
                    <div class="bubble-ans ans-gray">om morgenen</div>
                </div>
                <!-- Box 2: Hjælpeverbum -->
                <div class="photo-bubble bubble-6-modal">
                    <div class="bubble-q">2. ${e("part3_modal_q2")}</div>
                    <div class="bubble-ans ans-pink">kan / skal / vil / må / bør</div>
                </div>
                <!-- Box 3: Centraladverbium -->
                <div class="photo-bubble bubble-6-adv">
                    <div class="bubble-q">3. ${e("part3_modal_q3")}</div>
                    <div class="bubble-ans ans-blue">ikke / faktisk / vist</div>
                </div>
                <!-- Box 4: Hovedverbum -->
                <div class="photo-bubble bubble-6-hovedverb">
                    <div class="bubble-q">4. ${e("part3_modal_q4")}</div>
                    <div class="bubble-ans ans-red">cykle</div>
                </div>
                <!-- Box 5: Sted -->
                <div class="photo-bubble bubble-6-sted">
                    <div class="bubble-q">5. ${e("part3_modal_q5")}</div>
                    <div class="bubble-ans ans-yellow">på gaden</div>
                </div>
            </div>
        `;const r=i.querySelector(".photo-overlay-wrap"),l=R(r);i.insertBefore(l,r),H.appendChild(i);const o=document.createElement("div");o.className="simple-steps-grid steps-grid-6",[{num:"1",q:e("part3_modal_q1"),ans:"En kvinde",colorClass:"step-green",icon:x("user","👤",{size:16}),note:"Hovedpersonen",grammar:e("part3_modal_g1")},{num:"2",q:e("part3_modal_q2"),ans:"kan / skal / vil / må / bør",colorClass:"step-pink",icon:x("activity","⚡",{size:16}),note:e("part3_modal_note_2"),grammar:e("part3_modal_g2")},{num:"3",q:e("part3_modal_q3"),ans:"ikke / altid / gerne",colorClass:"step-blue",icon:x("prohibited","🛡️",{size:16}),note:e("part3_modal_note_3"),grammar:e("part3_modal_g3")},{num:"4",q:e("part3_modal_q4"),ans:"cykle (infinitiv)",colorClass:"step-red",icon:x("bicycle","🚲",{size:16}),note:e("part3_modal_note_4"),grammar:e("part3_modal_g4")},{num:"5",q:e("part3_modal_q5"),ans:"på gaden",colorClass:"step-yellow",icon:x("mapPin","📍",{size:16}),note:"Baggrund / ramme",grammar:e("part3_modal_g5")},{num:"6",q:e("part3_modal_q6"),ans:"om morgenen",colorClass:"step-gray",icon:x("clock","⏰",{size:16}),note:"Tidspunkt",grammar:e("part3_modal_g6")}].forEach(c=>{const t=document.createElement("div");t.className=`simple-step-card ${c.colorClass}`,t.innerHTML=`
                <div class="step-badge">${c.num}</div>
                <div class="step-card-content">
                    <div class="step-q">${c.icon} ${c.q}</div>
                    <div class="step-ans">${c.ans}</div>
                    <small style="color: #94a3b8; font-size: 0.8rem;">${c.note}</small>
                    <div class="grammar-badge">${x("tag","🏷️",{size:13})} ${c.grammar}</div>
                </div>
            `,o.appendChild(t)}),H.appendChild(o);const u=document.createElement("div");u.className="modifier-explanation-card",u.innerHTML=`
            <h3>${e("part3_modal_box_title")}</h3>
            <p>${e("part3_modal_box_desc")}</p>
            <div class="modifier-examples-list">
                <div class="mod-ex-item"><span class="mod-tag ans-pink">kan</span> <span>${e("part3_modal_box_kan")}</span></div>
                <div class="mod-ex-item"><span class="mod-tag ans-pink">skal</span> <span>${e("part3_modal_box_skal")}</span></div>
                <div class="mod-ex-item"><span class="mod-tag ans-pink">vil</span> <span>${e("part3_modal_box_vil")}</span></div>
                <div class="mod-ex-item"><span class="mod-tag ans-pink">må</span> <span>${e("part3_modal_box_maa")}</span></div>
                <div class="mod-ex-item"><span class="mod-tag ans-pink">bør</span> <span>${e("part3_modal_box_boer")}</span></div>
            </div>
            <div class="modifier-rule-badge">
                ${e("part3_modal_box_rule")}
            </div>
        `,H.appendChild(u);const m=document.createElement("div");m.className="finished-sentence-banner";let g="kan",h="ikke";const v=["kan","skal","vil","må","bør"],f=["ikke","gerne","altid","aldrig","faktisk","vist"];function p(){m.innerHTML=`
                <div class="banner-label">${e("part3_modal_finished_label")}</div>
                <div class="banner-sentence">
                    <span class="word-green">En kvinde</span> 
                    <strong class="word-pink modal-pulse">${g}</strong> 
                    <strong class="word-blue adv-pulse">${h}</strong> 
                    <span class="word-red">cykle</span> 
                    <span class="word-yellow">på gaden</span> 
                    <span class="word-gray">om morgenen</span>.
                </div>
                <div class="adv-switcher-row">
                    <span class="adv-switcher-hint">${e("part3_modal_switch_label")}</span>
                    <div style="display: flex; flex-direction: column; gap: 0.6rem; align-items: center; width: 100%;">
                        <div class="modal-chips-wrap"></div>
                        <div class="adv-chips-wrap"></div>
                    </div>
                </div>
                <button class="listen-btn" title="Lyt til sætningen">
                    <span>${x("volume","🔊",{size:16})}</span> ${e("part1_listen_btn")}
                </button>
            `;const c=m.querySelector(".modal-chips-wrap");v.forEach(d=>{const z=document.createElement("button");z.className=`modal-quick-chip ${d===g?"active":""}`,z.textContent=d,z.onclick=()=>{g=d,p()},c.appendChild(z)});const t=m.querySelector(".adv-chips-wrap");f.forEach(d=>{const z=document.createElement("button");z.className=`adv-quick-chip ${d===h?"active":""}`,z.textContent=d,z.onclick=()=>{h=d,p()},t.appendChild(z)});const a=m.querySelector(".listen-btn");a.onclick=()=>N(`En kvinde ${g} ${h} cykle på gaden om morgenen`)}p(),H.appendChild(m);const s=document.createElement("div");s.className="section-divider",s.innerHTML=`
            <h2>${e("part3_modal_try_title")}</h2>
            <p>${e("part3_modal_try_desc")}</p>
        `,H.appendChild(s);const w=document.createElement("div");w.className="exercise-sub-tabs";const _=document.createElement("button");_.className="ex-sub-tab active",_.textContent=e("part3_modal_tab_builder");const n=document.createElement("button");n.className="ex-sub-tab",n.textContent=e("part3_modal_tab_puzzle"),w.appendChild(_),w.appendChild(n),H.appendChild(w);const b=document.createElement("div");b.className="exercise-panel active";const C=document.createElement("div");C.className="exercise-panel",C.style.display="none",H.appendChild(b),H.appendChild(C),_.onclick=()=>{_.classList.add("active"),n.classList.remove("active"),b.style.display="block",C.style.display="none"},n.onclick=()=>{n.classList.add("active"),_.classList.remove("active"),C.style.display="block",b.style.display="none"},de(b),ce(C)}function de(y){const i=[{q:e("part3_modal_builder_q1"),colorClass:"step-green",grammar:e("part3_modal_g1"),options:["En kvinde","En mand","En hund","En dreng","En pige","Bussen","Lægen","Familien"]},{q:e("part3_modal_builder_q2"),colorClass:"step-pink",grammar:e("part3_modal_g2"),options:["kan","skal","vil","må","bør"]},{q:e("part3_modal_builder_q3"),colorClass:"step-blue",grammar:e("part3_modal_g3"),options:["ikke","faktisk","vist","altid","aldrig","ofte","gerne"]},{q:e("part3_modal_builder_q4"),colorClass:"step-red",grammar:e("part3_modal_g4"),options:["cykle","løbe","drikke kaffe","spise mad","læse en bog","køre","arbejde"]},{q:e("part3_modal_builder_q5"),colorClass:"step-yellow",grammar:e("part3_modal_g5"),options:["på gaden","i parken","på caféen","i skolen","i haven","i køkkenet"]},{q:e("part3_modal_builder_q6"),colorClass:"step-gray",grammar:e("part3_modal_g6"),options:["om morgenen","om aftenen","hver dag","lige nu","i dag","om natten"]}];let r=["En kvinde","kan","ikke","cykle","på gaden","om morgenen"];const l=document.createElement("div");l.className="step-builder-card";const o=document.createElement("div");o.className="builder-live-sentence";function k(){o.innerHTML=`
                <div class="live-label">${e("part3_modal_builder_live_label")}</div>
                <div class="live-text">
                    <span class="word-green">${r[0]}</span> 
                    <span class="word-pink">${r[1]}</span> 
                    <span class="word-blue">${r[2]}</span> 
                    <span class="word-red">${r[3]}</span> 
                    <span class="word-yellow">${r[4]}</span> 
                    <span class="word-gray">${r[5]}</span>.
                </div>
                <button class="listen-btn-small" title="Lyt"><span>${x("volume","🔊",{size:14})}</span> ${e("part1_listen_pronunciation")}</button>
            `;const m=o.querySelector(".listen-btn-small");m.onclick=()=>N(`${r[0]} ${r[1]} ${r[2]} ${r[3]} ${r[4]} ${r[5]}`)}const u=document.createElement("div");u.className="builder-questions-list",i.forEach((m,g)=>{const h=document.createElement("div");h.className=`builder-q-row ${m.colorClass}`;const v=document.createElement("div");v.className="builder-q-title",v.innerHTML=`${m.q} <span class="grammar-badge-inline">${m.grammar}</span>`,h.appendChild(v);const f=document.createElement("div");f.className="builder-btn-grid",m.options.forEach(p=>{const s=document.createElement("button");s.className=`chip-btn ${r[g]===p?"selected":""}`,s.textContent=p,s.onclick=()=>{r[g]=p,h.querySelectorAll(".chip-btn").forEach(w=>w.classList.remove("selected")),s.classList.add("selected"),k()},f.appendChild(s)}),h.appendChild(f),u.appendChild(h)}),l.appendChild(u),l.appendChild(o),y.appendChild(l),k()}function ce(y){const i=[{correct:["En kvinde","kan","ikke","cykle","på gaden","om morgenen"],scrambled:["cykle","kan","En kvinde","på gaden","ikke","om morgenen"]},{correct:["En mand","skal","faktisk","drikke kaffe","på caféen","om morgenen"],scrambled:["på caféen","drikke kaffe","skal","faktisk","om morgenen","En mand"]},{correct:["En pige","vil","gerne","læse en bog","i skolen","i dag"],scrambled:["vil","i dag","læse en bog","En pige","gerne","i skolen"]},{correct:["Bussen","må","ikke","køre","på gaden","om natten"],scrambled:["ikke","om natten","Bussen","køre","må","på gaden"]},{correct:["En dreng","bør","altid","lave lektier","i stuen","om eftermiddagen"],scrambled:["lave lektier","altid","bør","i stuen","En dreng","om eftermiddagen"]},{correct:["Familien","vil","aldrig","spise mad","på restaurant","om aftenen"],scrambled:["aldrig","vil","Familien","om aftenen","spise mad","på restaurant"]},{correct:["Lægen","skal","vist","arbejde","på hospitalet","i dag"],scrambled:["arbejde","vist","på hospitalet","skal","Lægen","i dag"]},{correct:["En hund","må","gerne","løbe","i parken","hver dag"],scrambled:["løbe","hver dag","gerne","må","En hund","i parken"]},{correct:["Studenten","kan","ofte","studere","på biblioteket","om aftenen"],scrambled:["studere","på biblioteket","ofte","kan","om aftenen","Studenten"]},{correct:["Toget","vil","faktisk","ankomme","på stationen","til tiden"],scrambled:["ankomme","faktisk","til tiden","Toget","vil","på stationen"]}];let r=0,l=[null,null,null,null,null,null];const o=new Set,k=document.createElement("div");k.className="puzzle-wrapper";function u(){k.innerHTML="",l=[null,null,null,null,null,null];const m=i[r],g=document.createElement("div");g.className="puzzle-header";const h=document.createElement("div");h.className="puzzle-pills-row",i.forEach((t,a)=>{const d=document.createElement("button");d.className=`puzzle-pill ${a===r?"active":""} ${o.has(a)?"completed":""}`,d.textContent=a+1,d.title=`${e("part1_puzzle_pill_title")} ${a+1}`,d.onclick=()=>{r=a,u()},h.appendChild(d)}),g.appendChild(h);const v=document.createElement("div");v.className="puzzle-counter",v.textContent=e("part1_puzzle_counter",{current:r+1,total:i.length}),g.appendChild(v);const f=document.createElement("div");f.className="puzzle-guide",f.innerHTML=`
                <div>${e("part3_modal_puzzle_guide")}</div>
                <small>${e("part3_modal_puzzle_guide_sub")}</small>
            `,g.appendChild(f),k.appendChild(g);const p=document.createElement("div");p.className="puzzle-slots puzzle-slots-6";const s=j(),w=[q("hvem_hvad","1.","[Subjekt]",s),q("hjaelpeverbum","2.","[Hjælpeverbum - V1]",s),q("centraladverbium","3.","[Centraladverbium]",s),q("hovedverbum","4.","[Hovedverbum - V2]",s),q("hvor","5.","[Sted]",s),q("hvornaar","6.","[Tid]",s)],_=["slot6-green","slot6-modal","slot6-blue","slot6-verb","slot6-yellow","slot6-gray"];w.forEach((t,a)=>{const d=document.createElement("div");d.className=`puzzle-slot ${_[a]}`,d.innerHTML=`
                    <span class="slot-hint">${t.danish}</span>
                    <span class="slot-trans">${t.translation}</span>
                    <span class="slot-role">${t.role}</span>
                `,d.dataset.idx=a,d.onclick=()=>{l[a]&&(l[a]=null,C())},p.appendChild(d)}),k.appendChild(p);const n=document.createElement("div");n.className="puzzle-bank",k.appendChild(n);const b=document.createElement("div");b.className="puzzle-feedback",k.appendChild(b);function C(){p.querySelectorAll(".puzzle-slot").forEach((z,$)=>{const E=l[$],T=w[$];E?(z.innerHTML=K(E,T.role,$+1),z.classList.add("filled")):(z.innerHTML=`
                            <span class="slot-hint">${T.danish}</span>
                            <span class="slot-trans">${T.translation}</span>
                            <span class="slot-role">${T.role}</span>
                        `,z.classList.remove("filled"))}),n.innerHTML="";const a=[...l].filter(Boolean),d={};m.scrambled.forEach(z=>d[z]=(d[z]||0)+1),a.forEach(z=>{d[z]&&d[z]--}),m.scrambled.forEach(z=>{const $=document.createElement("button");$.className="puzzle-word-btn",$.textContent=z,(d[z]||0)>0||($.disabled=!0),$.onclick=()=>{const T=l.indexOf(null);T!==-1&&(l[T]=z,C())},n.appendChild($)}),l.includes(null)?b.innerHTML="":c()}function c(){const t=l.every((d,z)=>d===m.correct[z]),a=l.join(" ")+".";t?(o.add(r),h.querySelectorAll(".puzzle-pill").forEach((d,z)=>{o.has(z)&&d.classList.add("completed")}),b.innerHTML=`
                        <div class="feedback-msg success">
                            ${e("part3_modal_puzzle_correct")} "<strong>${a}</strong>"
                        </div>
                        <div class="puzzle-action-row">
                            <button class="listen-btn-small" id="puzzle-6-listen-btn"><span>${x("volume","🔊",{size:14})}</span> ${e("part1_listen_pronunciation")}</button>
                            <button class="next-task-btn" id="puzzle-6-next-btn">
                                ${r<i.length-1?e("part1_next_task"):e("part1_start_over")}
                            </button>
                        </div>
                    `,b.querySelector("#puzzle-6-listen-btn").onclick=()=>N(a),b.querySelector("#puzzle-6-next-btn").onclick=()=>{r=(r+1)%i.length,u()}):(b.innerHTML=`
                        <div class="feedback-msg error">
                            ${e("part3_modal_puzzle_error")}
                        </div>
                        <button class="retry-task-btn" id="puzzle-6-retry-btn">${e("part1_retry")}</button>
                    `,b.querySelector("#puzzle-6-retry-btn").onclick=()=>{l=[null,null,null,null,null,null],b.innerHTML="",C()})}C()}u(),y.appendChild(k)}function pe(){const y=document.createElement("div");y.className="intro-hero-card",y.innerHTML=`
            <h2>${e("part2_hero_title")}</h2>
            <p class="hero-desc">
                ${e("part2_hero_desc")}
            </p>
        `,M.appendChild(y);const i=document.createElement("div");i.className="hero-image-wrapper photo-overlay-container",i.innerHTML=`
            <div class="photo-overlay-wrap">
                <img src="assets/foto_metafor_clean.jpg" alt="${e("part2_hero_img_alt")}" class="hero-image">
                <svg class="photo-overlay-svg" viewBox="0 0 1376 768" preserveAspectRatio="none">
                    <defs>
                        <marker id="arrowhead-7-orange" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                            <polygon points="0 0, 8 3, 0 6" fill="#f97316" />
                        </marker>
                        <marker id="arrowhead-7-green" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                            <polygon points="0 0, 8 3, 0 6" fill="#22c55e" />
                        </marker>
                        <marker id="arrowhead-7-red" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                            <polygon points="0 0, 8 3, 0 6" fill="#ef4444" />
                        </marker>
                        <marker id="arrowhead-7-yellow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                            <polygon points="0 0, 8 3, 0 6" fill="#eab308" />
                        </marker>
                        <marker id="arrowhead-7-cyan" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                            <polygon points="0 0, 8 3, 0 6" fill="#06b6d4" />
                        </marker>
                        <marker id="arrowhead-7-blue" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                            <polygon points="0 0, 8 3, 0 6" fill="#0284c7" />
                        </marker>
                        <marker id="arrowhead-7-purple" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                            <polygon points="0 0, 8 3, 0 6" fill="#8b5cf6" />
                        </marker>
                    </defs>
                    <!-- Arrow 4: Heldigvis (Holdning) -> Sol/himmel -->
                    <line x1="200" y1="110" x2="310" y2="160" stroke="#0284c7" stroke-width="4" marker-end="url(#arrowhead-7-blue)" />
                    <!-- Arrow 1: Den travle (Adjektiv) -> Kvinde -->
                    <line x1="200" y1="260" x2="570" y2="280" stroke="#f97316" stroke-width="4" marker-end="url(#arrowhead-7-orange)" />
                    <!-- Arrow 2: kvinde (Substantiv) -> Hoved/ansigt -->
                    <line x1="580" y1="120" x2="650" y2="230" stroke="#22c55e" stroke-width="4" marker-end="url(#arrowhead-7-green)" />
                    <!-- Arrow 7: mens det sner (Tid/biled) -> Snevejr/himmel -->
                    <line x1="1080" y1="120" x2="1140" y2="170" stroke="#8b5cf6" stroke-width="4" marker-end="url(#arrowhead-7-purple)" />
                    <!-- Arrow 3: cykler (Verbum) -> Pedaler/hjul -->
                    <line x1="910" y1="440" x2="740" y2="480" stroke="#ef4444" stroke-width="4" marker-end="url(#arrowhead-7-red)" />
                    <!-- Arrow 5: forsigtigt (Måde) -> Cykelsti/fart -->
                    <line x1="910" y1="590" x2="840" y2="590" stroke="#06b6d4" stroke-width="4" marker-end="url(#arrowhead-7-cyan)" />
                    <!-- Arrow 6: på gaden (Sted) -> Vejbanen -->
                    <line x1="250" y1="670" x2="520" y2="670" stroke="#eab308" stroke-width="4" marker-end="url(#arrowhead-7-yellow)" />
                </svg>
                <!-- Box 4: Holdning -->
                <div class="photo-bubble bubble-7-holdning">
                    <div class="bubble-q">4. ${e("part2_q4")}</div>
                    <div class="bubble-ans ans-blue" id="hero-bubble-7-adv-text">heldigvis</div>
                </div>
                <!-- Box 1: Adjektiv -->
                <div class="photo-bubble bubble-7-adjektiv">
                    <div class="bubble-q">1. ${e("part2_q1")}</div>
                    <div class="bubble-ans ans-orange">Den travle</div>
                </div>
                <!-- Box 2: Substantiv -->
                <div class="photo-bubble bubble-7-substantiv">
                    <div class="bubble-q">2. ${e("part2_q2")}</div>
                    <div class="bubble-ans ans-green">kvinde</div>
                </div>
                <!-- Box 7: Ledsætning / Tid -->
                <div class="photo-bubble bubble-7-ledsaetning">
                    <div class="bubble-q">7. ${e("part2_q7")}</div>
                    <div class="bubble-ans ans-purple">mens det sner</div>
                </div>
                <!-- Box 3: Verbum -->
                <div class="photo-bubble bubble-7-verbum">
                    <div class="bubble-q">3. ${e("part2_q3")}</div>
                    <div class="bubble-ans ans-red">cykler</div>
                </div>
                <!-- Box 5: Måde -->
                <div class="photo-bubble bubble-7-maade">
                    <div class="bubble-q">5. ${e("part2_q5")}</div>
                    <div class="bubble-ans ans-cyan">forsigtigt</div>
                </div>
                <!-- Box 6: Sted -->
                <div class="photo-bubble bubble-7-sted">
                    <div class="bubble-q">6. ${e("part2_q6")}</div>
                    <div class="bubble-ans ans-yellow">på gaden</div>
                </div>
            </div>
        `;const r=i.querySelector(".photo-overlay-wrap"),l=R(r);i.insertBefore(l,r),M.appendChild(i);const o=document.createElement("div");o.className="simple-steps-grid",[{num:"1",q:e("part2_q1"),ans:"Den travle",colorClass:"step-orange",icon:x("tag","🎨",{size:16}),note:e("part2_note_1"),grammar:e("part2_g1")},{num:"2",q:e("part2_q2"),ans:"kvinde",colorClass:"step-green",icon:x("user","👤",{size:16}),note:e("part2_note_2"),grammar:e("part2_g2")},{num:"3",q:e("part2_q3"),ans:"cykler",colorClass:"step-red",icon:x("bicycle","🚲",{size:16}),note:e("part2_note_3"),grammar:e("part2_g3")},{num:"4",q:e("part2_q4"),ans:"heldigvis",colorClass:"step-blue",icon:x("thought","🌤️",{size:16}),note:e("part2_note_4"),grammar:e("part2_g4"),isHoldning:!0},{num:"5",q:e("part2_q5"),ans:"forsigtigt",colorClass:"step-cyan",icon:x("activity","⚡",{size:16}),note:e("part2_note_5"),grammar:e("part2_g5")},{num:"6",q:e("part2_q6"),ans:"på gaden",colorClass:"step-yellow",icon:x("mapPin","📍",{size:16}),note:e("part2_note_6"),grammar:e("part2_g6")},{num:"7",q:e("part2_q7"),ans:"mens det sner",colorClass:"step-purple",icon:x("clock","❄️",{size:16}),note:e("part2_note_7"),grammar:e("part2_g7")}].forEach(n=>{const b=document.createElement("div");b.className=`simple-step-card ${n.colorClass}`,b.innerHTML=`
                <div class="step-badge">${n.num}</div>
                <div class="step-card-content">
                    <div class="step-q">${n.icon} ${n.q}</div>
                    <div class="step-ans" ${n.isHoldning?'id="step-card-7-adv-ans"':""}>${n.ans}</div>
                    <small style="color: #94a3b8; font-size: 0.8rem;">${n.note}</small>
                    <div class="grammar-badge">${x("tag","🏷️",{size:13})} ${n.grammar}</div>
                </div>
            `,o.appendChild(b)}),M.appendChild(o);let u="heldigvis";const m=["heldigvis","desværre","faktisk","forhåbentlig","sandsynligvis","måske"],g=document.createElement("div");g.className="finished-sentence-banner",g.innerHTML=`
            <div class="banner-label">${e("part2_finished_label")}</div>
            <div class="banner-sentence">
                <span class="word-orange">Den travle</span> 
                <span class="word-green">kvinde</span> 
                <span class="word-red">cykler</span> 
                <span class="word-blue" id="banner-7-adv-word">heldigvis</span> 
                <span class="word-cyan">forsigtigt</span> 
                <span class="word-yellow">på gaden</span>, 
                <span class="word-purple">mens det sner</span>.
            </div>
            <div class="adv-switcher-row">
                <span class="adv-switcher-hint">${x("thought","🌤️",{size:14})} ${e("part1_5_adv_switcher_label")||"Prøv at skifte holdningsadverbium (trin 4):"}</span>
                <div class="adv-chips-wrap">
                    ${m.map(n=>`
                        <button class="adv-quick-chip ${n===u?"active":""}" data-adv="${n}">${n}</button>
                    `).join("")}
                </div>
            </div>
            <button class="listen-btn" title="${e("part2_listen_btn")}">
                <span>${x("volume","🔊",{size:16})}</span> ${e("part2_listen_btn")}
            </button>
        `;const h=g.querySelector(".listen-btn");h.onclick=()=>N(`Den travle kvinde cykler ${u} forsigtigt på gaden, mens det sner`),g.querySelectorAll(".adv-quick-chip").forEach(n=>{n.onclick=()=>{u=n.dataset.adv,g.querySelectorAll(".adv-quick-chip").forEach(t=>t.classList.remove("active")),n.classList.add("active");const b=g.querySelector("#banner-7-adv-word");b&&(b.textContent=u,b.classList.remove("adv-pulse"),b.offsetWidth,b.classList.add("adv-pulse"));const C=i.querySelector("#hero-bubble-7-adv-text");C&&(C.textContent=u);const c=o.querySelector("#step-card-7-adv-ans");c&&(c.textContent=u),N(`Den travle kvinde cykler ${u} forsigtigt på gaden, mens det sner`)}}),M.appendChild(g);const v=document.createElement("div");v.className="section-divider",v.innerHTML=`
            <h2>${e("part2_try_title")}</h2>
            <p>${e("part2_try_desc")}</p>
        `,M.appendChild(v);const f=document.createElement("div");f.className="exercise-sub-tabs";const p=document.createElement("button");p.className="ex-sub-tab active",p.textContent=e("part2_tab_builder");const s=document.createElement("button");s.className="ex-sub-tab",s.textContent=e("part2_tab_puzzle"),f.appendChild(p),f.appendChild(s),M.appendChild(f);const w=document.createElement("div");w.className="exercise-panel active";const _=document.createElement("div");_.className="exercise-panel",_.style.display="none",M.appendChild(w),M.appendChild(_),p.onclick=()=>{p.classList.add("active"),s.classList.remove("active"),w.style.display="block",_.style.display="none"},s.onclick=()=>{s.classList.add("active"),p.classList.remove("active"),_.style.display="block",w.style.display="none"},be(w),me(_)}function be(y){const i=[{q:`1. ${e("part2_q1")} (${e("part2_note_1")})`,colorClass:"step-orange",grammar:e("part2_g1"),options:["Den travle","En glad","Den lille","Den dygtige","En stor","Den unge"]},{q:`2. ${e("part2_q2")} (${e("part2_note_2")})`,colorClass:"step-green",grammar:e("part2_g2"),options:["kvinde","mand","dreng","lærer","hund","pige"]},{q:`3. ${e("part2_q3")} (${e("part2_note_3")})`,colorClass:"step-red",grammar:e("part2_g3"),options:["cykler","løber","arbejder","sover","leger","læser"]},{q:`4. ${e("part2_q4")} (${e("part2_note_4")})`,colorClass:"step-blue",grammar:e("part2_g4"),options:["heldigvis","desværre","faktisk","forhåbentlig","sandsynligvis","måske","altid","ofte"]},{q:`5. ${e("part2_q5")} (${e("part2_note_5")})`,colorClass:"step-cyan",grammar:e("part2_g5"),options:["forsigtigt","hurtigt","roligt","flittigt","vildt","stille"]},{q:`6. ${e("part2_q6")} (${e("part2_note_6")})`,colorClass:"step-yellow",grammar:e("part2_g6"),options:["på gaden","i parken","i skolen","derhjemme","i haven","på biblioteket"]},{q:`7. ${e("part2_q7")} (${e("part2_note_7")})`,colorClass:"step-purple",grammar:e("part2_g7"),options:["mens det sner","fordi solen skinner","selvom det regner","når eleverne har fri","mens gæsterne spiser","før timen starter"]}];let r=["Den travle","kvinde","cykler","heldigvis","forsigtigt","på gaden","mens det sner"];const l=document.createElement("div");l.className="step-builder-card";const o=document.createElement("div");o.className="builder-live-sentence";function k(){o.innerHTML=`
                <div class="live-label">${e("part2_builder_live_label")}</div>
                <div class="live-text">
                    <span class="word-orange">${r[0]}</span> 
                    <span class="word-green">${r[1]}</span> 
                    <span class="word-red">${r[2]}</span> 
                    <span class="word-blue">${r[3]}</span> 
                    <span class="word-cyan">${r[4]}</span> 
                    <span class="word-yellow">${r[5]}</span>, 
                    <span class="word-purple">${r[6]}</span>.
                </div>
                <button class="listen-btn-small" title="${e("part2_listen_pronunciation")}"><span>${x("volume","🔊",{size:14})}</span> ${e("part2_listen_pronunciation")}</button>
            `;const m=o.querySelector(".listen-btn-small");m.onclick=()=>N(`${r[0]} ${r[1]} ${r[2]} ${r[3]} ${r[4]} ${r[5]}, ${r[6]}`)}const u=document.createElement("div");u.className="builder-questions-list",i.forEach((m,g)=>{const h=document.createElement("div");h.className=`builder-q-row ${m.colorClass}`;const v=document.createElement("div");v.className="builder-q-title",v.innerHTML=`${m.q} <span class="grammar-badge-inline">${m.grammar}</span>`,h.appendChild(v);const f=document.createElement("div");f.className="builder-btn-grid",m.options.forEach(p=>{const s=document.createElement("button");s.className=`chip-btn ${r[g]===p?"selected":""}`,s.textContent=p,s.onclick=()=>{r[g]=p,h.querySelectorAll(".chip-btn").forEach(w=>w.classList.remove("selected")),s.classList.add("selected"),k()},f.appendChild(s)}),h.appendChild(f),u.appendChild(h)}),l.appendChild(u),l.appendChild(o),y.appendChild(l),k()}function me(y){const i=[{correct:["Den travle","kvinde","cykler","heldigvis","forsigtigt","på gaden","mens det sner"],scrambled:["på gaden","heldigvis","kvinde","mens det sner","cykler","Den travle","forsigtigt"]},{correct:["En glad","mand","løber","altid","hurtigt","i parken","fordi solen skinner"],scrambled:["hurtigt","i parken","mand","altid","fordi solen skinner","En glad","løber"]},{correct:["Det lille","barn","sover","ofte","roligt","derhjemme","selvom det regner"],scrambled:["ofte","barn","selvom det regner","sover","Det lille","derhjemme","roligt"]},{correct:["Den dygtige","lærer","arbejder","faktisk","flittigt","på skolen","når eleverne har fri"],scrambled:["arbejder","faktisk","på skolen","Den dygtige","flittigt","lærer","når eleverne har fri"]},{correct:["En stor","hund","leger","desværre","vildt","i haven","mens gæsterne spiser"],scrambled:["i haven","leger","hund","mens gæsterne spiser","En stor","vildt","desværre"]},{correct:["Den unge","pige","læser","altid","stille","på biblioteket","før timen starter"],scrambled:["læser","før timen starter","stille","Den unge","på biblioteket","pige","altid"]},{correct:["Den grønne","bus","kører","heldigvis","langsomt","i byen","fordi vejen er glat"],scrambled:["kører","fordi vejen er glat","Den grønne","langsomt","i byen","bus","heldigvis"]},{correct:["En træt","chauffør","hviler","forhåbentlig","roligt","på rastepladsen","når natten falder på"],scrambled:["hviler","på rastepladsen","chauffør","når natten falder på","forhåbentlig","En træt","roligt"]},{correct:["Den gamle","kat","ligger","faktisk","helt stille","i sofaen","mens radioen spiller"],scrambled:["kat","ligger","mens radioen spiller","Den gamle","i sofaen","helt stille","faktisk"]},{correct:["En flink","nabo","hjælper","heldigvis","venligt","i opgangen","hvis der er problemer"],scrambled:["heldigvis","i opgangen","hjælper","nabo","En flink","hvis der er problemer","venligt"]}];let r=0,l=[null,null,null,null,null,null,null];const o=new Set,k=document.createElement("div");k.className="puzzle-wrapper";function u(){k.innerHTML="",l=[null,null,null,null,null,null,null];const m=i[r],g=document.createElement("div");g.className="puzzle-header";const h=document.createElement("div");h.className="puzzle-pills-row",i.forEach((c,t)=>{const a=document.createElement("button");a.className=`puzzle-pill ${t===r?"active":""} ${o.has(t)?"completed":""}`,a.textContent=t+1,a.title=`${e("part2_puzzle_pill_title")} ${t+1}`,a.onclick=()=>{r=t,u()},h.appendChild(a)}),g.appendChild(h);const v=document.createElement("div");v.className="puzzle-counter",v.textContent=e("part2_puzzle_counter",{current:r+1,total:i.length}),g.appendChild(v);const f=document.createElement("div");f.className="puzzle-guide",f.innerHTML=`
                ${e("part2_puzzle_guide")}
                <br><small>${e("part2_puzzle_guide_sub")}</small>
            `,g.appendChild(f),k.appendChild(g);const p=document.createElement("div");p.className="puzzle-slots puzzle-slots-7",j();const s=[{danish:`1. ${e("part2_note_1")}`,translation:"Appearance & details",role:`[${e("part2_g1")}]`},{danish:`2. ${e("part2_note_2")}`,translation:"Subject / Person",role:`[${e("part2_g2")}]`},{danish:`3. ${e("part2_note_3")}`,translation:"Action & movement",role:`[${e("part2_g3")}]`},{danish:`4. ${e("part2_note_4")}`,translation:"Filter & attitude",role:`[${e("part2_g4")}]`},{danish:`5. ${e("part2_note_5")}`,translation:"Manner & pace",role:`[${e("part2_g5")}]`},{danish:`6. ${e("part2_note_6")}`,translation:"Place in background",role:`[${e("part2_g6")}]`},{danish:`7. ${e("part2_note_7")}`,translation:"Context & extra",role:`[${e("part2_g7")}]`}],w=["slot7-orange","slot7-green","slot7-red","slot7-blue","slot7-cyan","slot7-yellow","slot7-purple"];s.forEach((c,t)=>{const a=document.createElement("div");a.className=`puzzle-slot ${w[t]}`,a.innerHTML=`
                    <span class="slot-hint">${c.danish}</span>
                    <span class="slot-trans">${c.translation}</span>
                    <span class="slot-role">${c.role}</span>
                `,a.dataset.idx=t,a.onclick=()=>{l[t]&&(l[t]=null,b())},p.appendChild(a)}),k.appendChild(p);const _=document.createElement("div");_.className="puzzle-bank",k.appendChild(_);const n=document.createElement("div");n.className="puzzle-feedback",k.appendChild(n);function b(){p.querySelectorAll(".puzzle-slot").forEach((c,t)=>{const a=l[t],d=s[t];a?(c.classList.add("filled"),c.innerHTML=K(a,d.role,t+1)):(c.classList.remove("filled"),c.innerHTML=`
                            <span class="slot-hint">${d.danish}</span>
                            <span class="slot-trans">${d.translation}</span>
                            <span class="slot-role">${d.role}</span>
                        `)}),_.innerHTML="",m.scrambled.forEach(c=>{const t=l.includes(c),a=document.createElement("button");a.className=`puzzle-word-btn ${t?"placed":""}`,a.textContent=c,a.disabled=t,a.onclick=()=>{const d=l.indexOf(null);d!==-1&&(l[d]=c,b(),C())},_.appendChild(a)})}function C(){if(l.includes(null)){n.innerHTML="";return}const c=l.every((a,d)=>a===m.correct[d]),t=`${l[0]} ${l[1]} ${l[2]} ${l[3]} ${l[4]} ${l[5]}, ${l[6]}.`;c?(o.add(r),h.querySelectorAll(".puzzle-pill").forEach((a,d)=>{o.has(d)&&a.classList.add("completed")}),n.innerHTML=`
                        <div class="feedback-msg success">
                            ${e("part2_puzzle_correct")} "<strong>${t}</strong>"
                        </div>
                        <div class="puzzle-action-row">
                            <button class="listen-btn-small" id="puzzle-7-listen-btn"><span>${x("volume","🔊",{size:14})}</span> ${e("part2_listen_pronunciation")}</button>
                            <button class="next-task-btn" id="puzzle-7-next-btn">
                                ${r<i.length-1?e("part2_next_task"):e("part2_start_over")}
                            </button>
                        </div>
                    `,n.querySelector("#puzzle-7-listen-btn").onclick=()=>N(t),n.querySelector("#puzzle-7-next-btn").onclick=()=>{r=(r+1)%i.length,u()}):(n.innerHTML=`
                        <div class="feedback-msg error">
                            ${e("part2_puzzle_error")}
                        </div>
                        <button class="retry-task-btn" id="puzzle-7-retry-btn">${e("part2_retry")}</button>
                    `,n.querySelector("#puzzle-7-retry-btn").onclick=()=>{l=[null,null,null,null,null,null,null],n.innerHTML="",b()})}b()}u(),y.appendChild(k)}ae(),ne(),ie(),pe();let O=1;if(A&&A.subPath&&(A.subPath==="part2"||A.subPath==="2"?O=2:A.subPath==="part3"||A.subPath==="3"?O=3:(A.subPath==="part4"||A.subPath==="4")&&(O=4)),X(O),Z.appendChild(S),!document.getElementById("ordstilling-intro-styles")){const y=document.createElement("style");y.id="ordstilling-intro-styles",y.textContent=`
            /* Tab Navigation */
            .intro-tabs-nav {
                display: grid;
                grid-template-columns: repeat(4, 1fr);
                gap: 0.6rem;
                margin: 1.5rem 0 2rem 0;
                background: rgba(0, 0, 0, 0.25);
                padding: 0.45rem;
                border-radius: 14px;
                border: 1px solid rgba(255, 255, 255, 0.1);
            }
            .intro-tab-btn {
                min-width: 0;
                background: transparent;
                border: none;
                color: #b0c4ba;
                padding: 0.85rem 0.75rem;
                border-radius: 10px;
                cursor: pointer;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                text-align: center;
                gap: 0.25rem;
                transition: all 0.25s ease;
            }
            .intro-tab-btn strong {
                font-size: 1.1rem;
                color: #e0e0e0;
            }
            .intro-tab-btn span {
                font-size: 0.85rem;
                opacity: 0.85;
                line-height: 1.25;
            }
            @media (max-width: 768px) {
                .intro-tabs-nav {
                    grid-template-columns: repeat(2, 1fr);
                    gap: 0.5rem;
                }
                .intro-tab-btn {
                    padding: 0.7rem 0.5rem;
                }
                .intro-tab-btn strong {
                    font-size: 1.02rem;
                }
                .intro-tab-btn span {
                    font-size: 0.8rem;
                }
            }
            .intro-tab-btn:hover {
                background: rgba(255, 255, 255, 0.06);
                color: #fff;
            }
            .intro-tab-btn.active {
                background: #4CAF50;
                color: #fff;
                box-shadow: 0 4px 12px rgba(76, 175, 80, 0.35);
            }
            .intro-tab-btn.active strong {
                color: #fff;
            }

            /* Hero Card & Images */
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

            /* Dynamic Multilingual Photo Overlay */
            .photo-overlay-wrap {
                position: relative;
                max-width: 820px;
                margin: 0 auto;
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
            .ans-cyan { background: rgba(6, 182, 212, 0.15); color: #22d3ee; border: 1px solid #06b6d4; }
            .ans-pink { background: rgba(244, 63, 94, 0.15); color: #fda4af; border: 1px solid #f43f5e; }
            .word-pink { color: #f43f5e; }

            .bubble-1 { top: 9%; left: 16%; }
            .bubble-4 { top: 9%; right: 18%; }
            .bubble-2 { top: 48%; right: 5%; }
            .bubble-3 { bottom: 12%; left: 6%; }

            .bubble-5-subjekt { top: 8%; left: 14%; }
            .bubble-5-tid { top: 8%; right: 14%; }
            .bubble-5-verb { top: 38%; right: 5%; }
            .bubble-5-adv { top: 58%; right: 5%; }
            .bubble-5-sted { bottom: 10%; left: 6%; }

            .bubble-6-subjekt { top: 7%; left: 14%; }
            .bubble-6-tid { top: 7%; right: 14%; }
            .bubble-6-modal { top: 28%; right: 4%; }
            .bubble-6-adv { top: 48%; right: 4%; }
            .bubble-6-hovedverb { top: 68%; right: 4%; }
            .bubble-6-sted { bottom: 10%; left: 6%; }

            .bubble-7-holdning { top: 6%; left: 3%; }
            .bubble-7-adjektiv { top: 25%; left: 2%; }
            .bubble-7-substantiv { top: 6%; left: 36%; }
            .bubble-7-ledsaetning { top: 6%; right: 10%; }
            .bubble-7-verbum { top: 48%; right: 4%; }
            .bubble-7-maade { bottom: 18%; right: 8%; }
            .bubble-7-sted { bottom: 8%; left: 3%; }

            @media (max-width: 600px) {
                .photo-bubble { padding: 3px 6px; border-width: 1.5px; }
                .bubble-1 { top: 6%; left: 6%; }
                .bubble-4 { top: 6%; right: 6%; }
                .bubble-2 { top: 45%; right: 2%; }
                .bubble-3 { bottom: 8%; left: 2%; }
                .bubble-5-subjekt { top: 5%; left: 4%; }
                .bubble-5-tid { top: 5%; right: 4%; }
                .bubble-5-verb { top: 35%; right: 2%; }
                .bubble-5-adv { top: 54%; right: 2%; }
                .bubble-5-sted { bottom: 5%; left: 2%; }
                .bubble-6-subjekt { top: 4%; left: 3%; }
                .bubble-6-tid { top: 4%; right: 3%; }
                .bubble-6-modal { top: 25%; right: 2%; }
                .bubble-6-adv { top: 44%; right: 2%; }
                .bubble-6-hovedverb { top: 63%; right: 2%; }
                .bubble-6-sted { bottom: 4%; left: 2%; }
                .bubble-7-holdning { top: 4%; left: 2%; }
                .bubble-7-adjektiv { top: 22%; left: 2%; }
                .bubble-7-substantiv { top: 4%; left: 32%; }
                .bubble-7-ledsaetning { top: 4%; right: 2%; }
                .bubble-7-verbum { top: 44%; right: 2%; }
                .bubble-7-maade { bottom: 18%; right: 2%; }
                .bubble-7-sted { bottom: 4%; left: 2%; }
            }

            /* Simple Steps 4-Card Grid */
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
            .simple-step-card:hover {
                transform: translateY(-2px);
            }
            .simple-step-card.step-green { border-color: #22c55e; background: rgba(34, 197, 94, 0.1); }
            .simple-step-card.step-red { border-color: #ef4444; background: rgba(239, 68, 68, 0.1); }
            .simple-step-card.step-orange { border-color: #f97316; background: rgba(249, 115, 22, 0.1); }
            .simple-step-card.step-blue { border-color: #0284c7; background: rgba(2, 132, 199, 0.1); }
            .simple-step-card.step-purple { border-color: #8b5cf6; background: rgba(139, 92, 246, 0.1); }
            .simple-step-card.step-yellow { border-color: #eab308; background: rgba(234, 179, 8, 0.1); }
            .simple-step-card.step-gray { border-color: #94a3b8; background: rgba(148, 163, 184, 0.1); }
            .simple-step-card.step-pink { border-color: #f43f5e; background: rgba(244, 63, 94, 0.1); }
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
            .step-pink .step-badge { background: #f43f5e; }
            .step-cyan .step-badge { background: #06b6d4; }

            .step-card-content {
                display: flex;
                flex-direction: column;
                gap: 0.4rem;
            }
            .step-q {
                font-size: 0.95rem;
                color: #b0c4ba;
                line-height: 1.3;
            }
            .step-ans {
                font-size: 1.25rem;
                font-weight: bold;
                color: #fff;
            }

            /* Finished Sentence Banner */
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
            .word-cyan { color: #22d3ee; }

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
            .listen-btn:hover {
                background: #43A047;
                transform: scale(1.03);
            }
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
            .listen-btn-small:hover {
                background: rgba(255, 255, 255, 0.25);
            }

            /* Section Divider */
            .section-divider {
                text-align: center;
                margin: 3rem 0 1.5rem 0;
            }
            .section-divider h2 {
                color: #FFD54F;
                font-size: 1.6rem;
                margin-bottom: 0.5rem;
            }
            .section-divider p {
                color: #b0c4ba;
                font-size: 1.05rem;
            }

            /* Exercise Sub-Tabs */
            .exercise-sub-tabs {
                display: flex;
                gap: 0.5rem;
                margin-bottom: 1.5rem;
                justify-content: center;
            }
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
            .ex-sub-tab:hover {
                color: #fff;
                background: rgba(255, 255, 255, 0.12);
            }
            .ex-sub-tab.active {
                background: #2196F3;
                border-color: #2196F3;
                color: #fff;
                font-weight: bold;
            }

            /* Step Builder */
            .step-builder-card {
                background: rgba(255, 255, 255, 0.03);
                border: 1px solid rgba(255, 255, 255, 0.12);
                border-radius: 16px;
                padding: 1.5rem;
                display: flex;
                flex-direction: column;
                gap: 1.5rem;
            }
            .builder-questions-list {
                display: flex;
                flex-direction: column;
                gap: 1.2rem;
            }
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
            .builder-q-row.step-pink { border-left-color: #f43f5e; }
            .builder-q-row.step-cyan { border-left-color: #06b6d4; }

            .builder-q-title {
                font-size: 1rem;
                font-weight: 600;
                color: #e0e0e0;
                margin-bottom: 0.75rem;
            }
            .builder-btn-grid {
                display: flex;
                flex-wrap: wrap;
                gap: 0.6rem;
            }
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
            .chip-btn:hover {
                background: rgba(255, 255, 255, 0.18);
            }
            .chip-btn.selected {
                background: #4CAF50;
                border-color: #4CAF50;
                color: #fff;
                font-weight: bold;
                transform: scale(1.04);
            }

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
            .live-label {
                font-size: 0.85rem;
                text-transform: uppercase;
                letter-spacing: 1px;
                color: #81C784;
                font-weight: bold;
            }
            .live-text {
                font-size: 1.5rem;
                font-weight: bold;
                color: #fff;
            }

            /* Puzzle Exercise */
            .puzzle-wrapper {
                background: rgba(255, 255, 255, 0.03);
                border: 1px solid rgba(255, 255, 255, 0.12);
                border-radius: 16px;
                padding: 1.5rem;
            }
            .puzzle-header {
                text-align: center;
                margin-bottom: 1.5rem;
            }
            .puzzle-pills-row {
                display: flex;
                gap: 0.5rem;
                justify-content: center;
                flex-wrap: wrap;
                margin-bottom: 1rem;
            }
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
            .puzzle-pill:hover {
                background: rgba(255, 255, 255, 0.2);
                transform: scale(1.08);
            }
            .puzzle-pill.active {
                border-color: #2196F3;
                background: #2196F3;
                color: #fff;
                transform: scale(1.12);
                box-shadow: 0 2px 8px rgba(33, 150, 243, 0.4);
            }
            .puzzle-pill.completed {
                border-color: #4CAF50;
                background: #2E7D32;
                color: #fff;
            }
            .puzzle-pill.completed.active {
                border-color: #81C784;
                background: #4CAF50;
                box-shadow: 0 2px 8px rgba(76, 175, 80, 0.4);
            }
            .puzzle-counter {
                font-size: 0.9rem;
                color: #FFD54F;
                font-weight: bold;
                text-transform: uppercase;
                letter-spacing: 1px;
                margin-bottom: 0.3rem;
            }
            .puzzle-guide {
                font-size: 1.15rem;
                color: #e0e0e0;
            }
            .puzzle-guide small {
                color: #b0c4ba;
                font-size: 0.95rem;
            }

            .puzzle-slots {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
                gap: 0.9rem;
                margin-bottom: 1.8rem;
            }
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
            .puzzle-slot.slot-0 { border-color: rgba(34, 197, 94, 0.55); background: linear-gradient(180deg, rgba(34, 197, 94, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
            .puzzle-slot.slot-0 .slot-trans { color: #86efac; }
            .puzzle-slot.slot-0 .slot-role { color: #4ade80; }
            .puzzle-slot.slot-0.filled { border-color: #22c55e; }

            .puzzle-slot.slot-1 { border-color: rgba(239, 68, 68, 0.55); background: linear-gradient(180deg, rgba(239, 68, 68, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
            .puzzle-slot.slot-1 .slot-trans { color: #fca5a5; }
            .puzzle-slot.slot-1 .slot-role { color: #f87171; }
            .puzzle-slot.slot-1.filled { border-color: #ef4444; }

            .puzzle-slot.slot-2 { border-color: rgba(234, 179, 8, 0.55); background: linear-gradient(180deg, rgba(234, 179, 8, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
            .puzzle-slot.slot-2 .slot-trans { color: #fde047; }
            .puzzle-slot.slot-2 .slot-role { color: #facc15; }
            .puzzle-slot.slot-2.filled { border-color: #eab308; }

            .puzzle-slot.slot-3 { border-color: rgba(56, 189, 248, 0.55); background: linear-gradient(180deg, rgba(56, 189, 248, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
            .puzzle-slot.slot-3 .slot-trans { color: #7dd3fc; }
            .puzzle-slot.slot-3 .slot-role { color: #38bdf8; }
            .puzzle-slot.slot-3.filled { border-color: #0284c7; }

            .puzzle-slots-5 {
                grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
            }
            .puzzle-slot.slot5-green { border-color: rgba(34, 197, 94, 0.55); background: linear-gradient(180deg, rgba(34, 197, 94, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
            .puzzle-slot.slot5-green .slot-trans { color: #86efac; }
            .puzzle-slot.slot5-green .slot-role { color: #4ade80; }
            .puzzle-slot.slot5-green.filled { border-color: #22c55e; }

            .puzzle-slot.slot5-red { border-color: rgba(239, 68, 68, 0.55); background: linear-gradient(180deg, rgba(239, 68, 68, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
            .puzzle-slot.slot5-red .slot-trans { color: #fca5a5; }
            .puzzle-slot.slot5-red .slot-role { color: #f87171; }
            .puzzle-slot.slot5-red.filled { border-color: #ef4444; }

            .puzzle-slot.slot5-yellow { border-color: rgba(234, 179, 8, 0.55); background: linear-gradient(180deg, rgba(234, 179, 8, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
            .puzzle-slot.slot5-yellow .slot-trans { color: #fde047; }
            .puzzle-slot.slot5-yellow .slot-role { color: #facc15; }
            .puzzle-slot.slot5-yellow.filled { border-color: #eab308; }

            .puzzle-slot.slot5-blue { border-color: rgba(2, 132, 199, 0.55); background: linear-gradient(180deg, rgba(2, 132, 199, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
            .puzzle-slot.slot5-blue .slot-trans { color: #7dd3fc; }
            .puzzle-slot.slot5-blue .slot-role { color: #38bdf8; }
            .puzzle-slot.slot5-blue.filled { border-color: #0284c7; }

            .puzzle-slot.slot5-gray { border-color: rgba(148, 163, 184, 0.55); background: linear-gradient(180deg, rgba(148, 163, 184, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
            .puzzle-slot.slot5-gray .slot-trans { color: #cbd5e1; }
            .puzzle-slot.slot5-gray .slot-role { color: #94a3b8; }
            .puzzle-slot.slot5-gray.filled { border-color: #94a3b8; }

            .steps-grid-5 {
                grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)) !important;
            }

            .steps-grid-6 {
                grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)) !important;
            }

            .puzzle-slots-6 {
                grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
            }
            .puzzle-slot.slot6-green { border-color: rgba(34, 197, 94, 0.55); background: linear-gradient(180deg, rgba(34, 197, 94, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
            .puzzle-slot.slot6-green .slot-trans { color: #86efac; }
            .puzzle-slot.slot6-green .slot-role { color: #4ade80; }
            .puzzle-slot.slot6-green.filled { border-color: #22c55e; }

            .puzzle-slot.slot6-modal { border-color: rgba(244, 63, 94, 0.55); background: linear-gradient(180deg, rgba(244, 63, 94, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
            .puzzle-slot.slot6-modal .slot-trans { color: #fda4af; }
            .puzzle-slot.slot6-modal .slot-role { color: #fb7185; }
            .puzzle-slot.slot6-modal.filled { border-color: #f43f5e; }

            .puzzle-slot.slot6-yellow { border-color: rgba(234, 179, 8, 0.55); background: linear-gradient(180deg, rgba(234, 179, 8, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
            .puzzle-slot.slot6-yellow .slot-trans { color: #fde047; }
            .puzzle-slot.slot6-yellow .slot-role { color: #facc15; }
            .puzzle-slot.slot6-yellow.filled { border-color: #eab308; }

            .puzzle-slot.slot6-verb { border-color: rgba(239, 68, 68, 0.55); background: linear-gradient(180deg, rgba(239, 68, 68, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
            .puzzle-slot.slot6-verb .slot-trans { color: #fca5a5; }
            .puzzle-slot.slot6-verb .slot-role { color: #f87171; }
            .puzzle-slot.slot6-verb.filled { border-color: #ef4444; }

            .puzzle-slot.slot6-blue { border-color: rgba(2, 132, 199, 0.55); background: linear-gradient(180deg, rgba(2, 132, 199, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
            .puzzle-slot.slot6-blue .slot-trans { color: #7dd3fc; }
            .puzzle-slot.slot6-blue .slot-role { color: #38bdf8; }
            .puzzle-slot.slot6-blue.filled { border-color: #0284c7; }

            .puzzle-slot.slot6-gray { border-color: rgba(148, 163, 184, 0.55); background: linear-gradient(180deg, rgba(148, 163, 184, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
            .puzzle-slot.slot6-gray .slot-trans { color: #cbd5e1; }
            .puzzle-slot.slot6-gray .slot-role { color: #94a3b8; }
            .puzzle-slot.slot6-gray.filled { border-color: #94a3b8; }

            /* Modifier Explanation Card & adverb Switcher */
            .modifier-explanation-card {
                background: rgba(2, 132, 199, 0.08);
                border: 2px solid rgba(2, 132, 199, 0.35);
                border-radius: 16px;
                padding: 1.5rem 1.8rem;
                margin: 1.8rem 0;
                box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25);
            }
            .modifier-explanation-card h3 {
                margin: 0 0 0.75rem 0;
                color: #60a5fa;
                font-size: 1.3rem;
            }
            .modifier-explanation-card p {
                color: #e2e8f0;
                line-height: 1.6;
                margin: 0 0 1.2rem 0;
                font-size: 1.05rem;
            }
            .modifier-examples-list {
                display: flex;
                flex-direction: column;
                gap: 0.75rem;
                background: rgba(0, 0, 0, 0.25);
                padding: 1rem 1.25rem;
                border-radius: 12px;
                border: 1px solid rgba(255, 255, 255, 0.08);
            }
            .mod-ex-item {
                display: flex;
                align-items: center;
                gap: 1rem;
                font-size: 1rem;
                color: #f1f5f9;
            }
            .mod-tag {
                padding: 3px 10px;
                border-radius: 6px;
                font-weight: 700;
                font-size: 0.95rem;
                min-width: 110px;
                text-align: center;
                flex-shrink: 0;
            }
            .modifier-rule-badge {
                margin-top: 1.25rem;
                padding: 0.85rem 1.2rem;
                background: rgba(16, 185, 129, 0.15);
                border: 1px solid rgba(16, 185, 129, 0.4);
                border-radius: 10px;
                color: #6ee7b7;
                font-size: 1.05rem;
                font-weight: 600;
            }
            .adv-switcher-row {
                margin: 1.2rem 0 0.8rem 0;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 0.6rem;
            }
            .adv-switcher-hint {
                font-size: 0.95rem;
                color: #cbd5e1;
                font-weight: 600;
            }
            .adv-chips-wrap {
                display: flex;
                flex-wrap: wrap;
                gap: 0.5rem;
                justify-content: center;
            }
            .adv-quick-chip {
                background: rgba(255, 255, 255, 0.08);
                border: 1.5px solid rgba(2, 132, 199, 0.4);
                color: #60a5fa;
                padding: 0.35rem 0.9rem;
                border-radius: 20px;
                font-size: 0.95rem;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.2s ease;
            }
            .adv-quick-chip:hover {
                background: rgba(2, 132, 199, 0.2);
                transform: translateY(-1px);
            }
            .adv-quick-chip.active {
                background: #0284c7;
                color: #ffffff;
                border-color: #38bdf8;
                box-shadow: 0 0 12px rgba(2, 132, 199, 0.4);
            }
            .adv-pulse {
                display: inline-block;
                animation: advPulse 0.3s ease;
            }
            @keyframes advPulse {
                0% { transform: scale(0.9); }
                50% { transform: scale(1.15); }
                100% { transform: scale(1); }
            }

            .modal-chips-wrap {
                display: flex;
                flex-wrap: wrap;
                gap: 0.5rem;
                justify-content: center;
            }
            .modal-quick-chip {
                background: rgba(255, 255, 255, 0.08);
                border: 1.5px solid rgba(244, 63, 94, 0.4);
                color: #fda4af;
                padding: 0.35rem 0.9rem;
                border-radius: 20px;
                font-size: 0.95rem;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.2s ease;
            }
            .modal-quick-chip:hover {
                background: rgba(244, 63, 94, 0.2);
                transform: translateY(-1px);
            }
            .modal-quick-chip.active {
                background: #f43f5e;
                color: #ffffff;
                border-color: #fb7185;
                box-shadow: 0 0 12px rgba(244, 63, 94, 0.4);
            }
            .modal-pulse {
                display: inline-block;
                animation: modalPulse 0.3s ease;
            }
            @keyframes modalPulse {
                0% { transform: scale(0.9); }
                50% { transform: scale(1.15); }
                100% { transform: scale(1); }
            }

            .puzzle-slots-7 {
                grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
            }
            .puzzle-slot.slot7-orange { border-color: rgba(249, 115, 22, 0.55); background: linear-gradient(180deg, rgba(249, 115, 22, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
            .puzzle-slot.slot7-orange .slot-trans { color: #fed7aa; }
            .puzzle-slot.slot7-orange .slot-role { color: #fb923c; }
            .puzzle-slot.slot7-orange.filled { border-color: #f97316; }

            .puzzle-slot.slot7-green { border-color: rgba(34, 197, 94, 0.55); background: linear-gradient(180deg, rgba(34, 197, 94, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
            .puzzle-slot.slot7-green .slot-trans { color: #86efac; }
            .puzzle-slot.slot7-green .slot-role { color: #4ade80; }
            .puzzle-slot.slot7-green.filled { border-color: #22c55e; }

            .puzzle-slot.slot7-red { border-color: rgba(239, 68, 68, 0.55); background: linear-gradient(180deg, rgba(239, 68, 68, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
            .puzzle-slot.slot7-red .slot-trans { color: #fca5a5; }
            .puzzle-slot.slot7-red .slot-role { color: #f87171; }
            .puzzle-slot.slot7-red.filled { border-color: #ef4444; }

            .puzzle-slot.slot7-yellow { border-color: rgba(234, 179, 8, 0.55); background: linear-gradient(180deg, rgba(234, 179, 8, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
            .puzzle-slot.slot7-yellow .slot-trans { color: #fde047; }
            .puzzle-slot.slot7-yellow .slot-role { color: #facc15; }
            .puzzle-slot.slot7-yellow.filled { border-color: #eab308; }

            .puzzle-slot.slot7-pink { border-color: rgba(6, 182, 212, 0.55); background: linear-gradient(180deg, rgba(6, 182, 212, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
            .puzzle-slot.slot7-pink .slot-trans { color: #a5f3fc; }
            .puzzle-slot.slot7-pink .slot-role { color: #22d3ee; }
            .puzzle-slot.slot7-pink.filled { border-color: #06b6d4; }

            .puzzle-slot.slot7-cyan { border-color: rgba(6, 182, 212, 0.55); background: linear-gradient(180deg, rgba(6, 182, 212, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
            .puzzle-slot.slot7-cyan .slot-trans { color: #a5f3fc; }
            .puzzle-slot.slot7-cyan .slot-role { color: #22d3ee; }
            .puzzle-slot.slot7-cyan.filled { border-color: #06b6d4; }

            .puzzle-slot.slot7-blue { border-color: rgba(2, 132, 199, 0.55); background: linear-gradient(180deg, rgba(2, 132, 199, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
            .puzzle-slot.slot7-blue .slot-trans { color: #7dd3fc; }
            .puzzle-slot.slot7-blue .slot-role { color: #38bdf8; }
            .puzzle-slot.slot7-blue.filled { border-color: #0284c7; }

            .puzzle-slot.slot7-purple { border-color: rgba(139, 92, 246, 0.55); background: linear-gradient(180deg, rgba(139, 92, 246, 0.08) 0%, rgba(11, 19, 41, 0.95) 100%); }
            .puzzle-slot.slot7-purple .slot-trans { color: #e9d5ff; }
            .puzzle-slot.slot7-purple .slot-role { color: #c084fc; }
            .puzzle-slot.slot7-purple.filled { border-color: #8b5cf6; }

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

            .puzzle-bank {
                display: flex;
                flex-wrap: wrap;
                gap: 0.8rem;
                justify-content: center;
                margin-bottom: 1.5rem;
            }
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
            .puzzle-word-btn:hover:not(:disabled) {
                background: #455A64;
                transform: scale(1.05);
            }
            .puzzle-word-btn:disabled {
                opacity: 0.3;
                cursor: not-allowed;
                border-style: dashed;
            }

            .puzzle-feedback {
                text-align: center;
                min-height: 60px;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 0.8rem;
            }
            .feedback-msg {
                font-size: 1.25rem;
                padding: 0.8rem 1.5rem;
                border-radius: 12px;
                line-height: 1.4;
            }
            .feedback-msg.success {
                background: rgba(76, 175, 80, 0.2);
                border: 1px solid #4CAF50;
                color: #81C784;
            }
            .feedback-msg.error {
                background: rgba(244, 67, 54, 0.2);
                border: 1px solid #F44336;
                color: #EF9A9A;
            }
            .puzzle-action-row {
                display: flex;
                gap: 0.8rem;
                align-items: center;
            }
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

            /* 7-step Styles from Part 2 */
            .foto-timeline { display: flex; flex-direction: column; gap: 1.5rem; padding: 1rem 0 3rem 0; }
            .foto-card { background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 16px; padding: 1.5rem; display: flex; flex-direction: column; gap: 1rem; animation: slideUp 0.4s ease forwards; opacity: 0; transform: translateY(20px); box-shadow: 0 4px 15px rgba(0,0,0,0.2); }
            
            .foto-card:nth-child(1) { animation-delay: 0.1s; border-left: 4px solid #f97316; }
            .foto-card:nth-child(2) { animation-delay: 0.2s; border-left: 4px solid #22c55e; }
            .foto-card:nth-child(3) { animation-delay: 0.3s; border-left: 4px solid #ef4444; }
            .foto-card:nth-child(4) { animation-delay: 0.4s; border-left: 4px solid #eab308; }
            .foto-card:nth-child(5) { animation-delay: 0.5s; border-left: 4px solid #06b6d4; }
            .foto-card:nth-child(6) { animation-delay: 0.6s; border-left: 4px solid #0284c7; }
            .foto-card:nth-child(7) { animation-delay: 0.7s; border-left: 4px solid #8b5cf6; }

            .foto-card-header { display: flex; gap: 1.5rem; align-items: center; }
            .foto-icon { font-size: 3.5rem; min-width: 70px; text-align: center; background: rgba(255,255,255,0.1); border-radius: 50%; height: 70px; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
            @media (max-width: 600px) {
                .foto-icon { font-size: 2.5rem; min-width: 50px; height: 50px; }
                .foto-card-header { gap: 1rem; }
            }
            
            .foto-titles h2 { margin: 0 0 0.4rem 0; font-size: 1.3rem; color: #fff; }
            .foto-question { font-style: italic; color: #b0c4ba; font-size: 1.1rem; }
            
            .foto-body { background: rgba(0,0,0,0.2); padding: 1.2rem; border-radius: 12px; font-size: 1.05rem; line-height: 1.5; color: #e0e0e0; display: flex; flex-direction: column; gap: 0.8rem; }
            .foto-role strong, .foto-examples strong { color: #fff; font-weight: 600; }
            
            .foto-highlight { background: rgba(76, 175, 80, 0.1); border: 2px dashed rgba(76, 175, 80, 0.4); padding: 1rem; border-radius: 12px; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 0.5rem; }
            .foto-highlight-label { font-size: 0.85rem; text-transform: uppercase; letter-spacing: 1px; color: #4CAF50; font-weight: bold; }
            .foto-highlight-text { font-size: 1.5rem; font-weight: bold; color: #fff; }

            @keyframes slideUp { to { opacity: 1; transform: translateY(0); } }

            .interactive-foto-box { background: rgba(255,255,255,0.03); border: 2px solid rgba(255,255,255,0.1); border-radius: 16px; padding: 1.5rem; margin-top: 1rem; margin-bottom: 3rem; }
            .interactive-sentence { position: sticky; bottom: 1rem; z-index: 100; background: #1e3b25; border: 2px solid #4CAF50; border-radius: 12px; padding: 1.5rem; font-size: 1.6rem; font-weight: bold; color: #fff; text-align: center; margin-top: 1.5rem; margin-bottom: 0; min-height: 80px; display: flex; align-items: center; justify-content: center; box-shadow: 0 -4px 20px rgba(0,0,0,0.4); transition: all 0.3s; }
            .interactive-sentence.pop { animation: sentencePop 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
            .interactive-steps { display: flex; flex-direction: column; gap: 1rem; max-height: 500px; overflow-y: auto; padding-right: 0.5rem; }
            .builder-step { background: rgba(0,0,0,0.2); border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; padding: 1rem; opacity: 0.6; transition: all 0.3s; }
            .builder-step.active { opacity: 1; border-color: rgba(255,255,255,0.3); background: rgba(255,255,255,0.05); transform: scale(1.02); margin: 0.5rem 0; }
            .builder-step-header { display: flex; align-items: center; gap: 0.8rem; margin-bottom: 0.5rem; }
            .builder-icon { font-size: 1.5rem; }
            .builder-title { font-weight: bold; color: #fff; font-size: 1.1rem; }
            .builder-question { font-style: italic; color: #b0c4ba; margin-bottom: 1rem; font-size: 0.95rem; }
            .builder-options { display: flex; flex-wrap: wrap; gap: 0.8rem; }
            .builder-btn { background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); color: #e0e0e0; padding: 0.6rem 1.2rem; border-radius: 20px; font-size: 1rem; cursor: pointer; transition: all 0.2s; }
            .builder-btn:hover { background: rgba(255,255,255,0.2); }
            .builder-btn.selected { background: #4CAF50; border-color: #4CAF50; color: #fff; font-weight: bold; transform: scale(1.05); }
            @keyframes sentencePop { 0% { transform: scale(0.95); } 50% { transform: scale(1.02); } 100% { transform: scale(1); } }
        `,document.head.appendChild(y)}}export{ye as renderOrdstillingIntroView};
