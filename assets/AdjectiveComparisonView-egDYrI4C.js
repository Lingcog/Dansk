import{g as X,h as e}from"./translations-bundle-YTSO-kTR.js";import{c as Z,d as ee,i as de,k as oe,b as ie}from"./index-BMjHLzf7.js";import{r as m}from"./designSystemIcons-BbycS5p3.js";function pe(re,J,S={}){Z(ee());const f=document.createElement("div");f.className="view-container adj-comparison-view",X();function C(s){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const n=new SpeechSynthesisUtterance(s);n.lang="da-DK",n.rate=.9,window.speechSynthesis.speak(n)}const x=document.createElement("div");x.className="top-bar",x.style.display="flex",x.style.justifyContent="space-between",x.style.alignItems="center",x.style.flexWrap="wrap",x.style.gap="0.8rem";const D=document.createElement("button");D.className="back-btn",D.innerHTML=`← ${e("adj_back")}`,D.onclick=()=>J(S.from||"top100_adjektiver"),x.appendChild(D);const T=document.createElement("button");if(T.className="back-btn",T.style.background="var(--adj-surface-input, #1C0B03)",T.style.borderColor="var(--adj-border-focus, #fb923c)",T.style.color="#FFFFFF",T.innerHTML=e("adj_hub_btn"),T.onclick=()=>J("top100_adjektiver"),x.appendChild(T),f.appendChild(x),de()){const s=ee(),n=document.createElement("div");n.className="adj-localhost-toggle-bar",n.innerHTML=`
            <div class="adj-toggle-label">
                <span class="adj-pulse-dot"></span>
                <strong>Localhost Nuance-vælger:</strong>
                <span class="adj-toggle-hint">Vælg mellem 4 mørke orange nuancer live:</span>
            </div>
            <div class="adj-toggle-buttons">
                ${Object.values(oe).map(l=>`
                    <button class="adj-nuance-btn ${l.id===s?"active":""}" 
                            data-nuance="${l.id}" 
                            title="${l.desc}">
                        ${l.name}
                    </button>
                `).join("")}
            </div>
        `,n.querySelectorAll(".adj-nuance-btn").forEach(l=>{l.onclick=()=>{const E=l.dataset.nuance;Z(E),n.querySelectorAll(".adj-nuance-btn").forEach(b=>{b.classList.toggle("active",b.dataset.nuance===E)})}}),f.appendChild(n)}const U=document.createElement("h1");U.textContent=e("adj_page_title"),f.appendChild(U);const I=document.createElement("p");I.className="subtitle",I.textContent=e("adj_page_subtitle"),f.appendChild(I);let V=!0;const G=document.createElement("div");G.className="adj-grammar-toggle-bar";const $=document.createElement("button");$.className="adj-grammar-toggle-btn",$.id="adj-grammar-toggle-btn";function Q(){V?(f.classList.remove("hide-grammar-terms"),$.innerHTML=`<span class="toggle-icon">${m("tag","",{size:16})}</span> <span class="toggle-main">${e("adj_toggle_grammar_active")}</span> <span class="toggle-hint">${e("adj_toggle_grammar_hint_hide")}</span>`,$.classList.remove("everyday-mode")):(f.classList.add("hide-grammar-terms"),$.innerHTML=`<span class="toggle-icon">${m("messageSquare","",{size:16})}</span> <span class="toggle-main">${e("adj_toggle_everyday_active")}</span> <span class="toggle-hint">${e("adj_toggle_everyday_hint_show")}</span>`,$.classList.add("everyday-mode"))}$.onclick=()=>{V=!V,Q()},Q(),G.appendChild($),f.appendChild(G);const O=document.createElement("div");O.className="adj-grammar-banner",O.innerHTML=`
        <div class="grammar-system-item">
            <span class="grammar-dot" style="background: #f59e0b;"></span>
            <strong style="color: #fbbf24;">
                <span class="term-fagterm">${e("adj_legend_pos_fagterm")}</span>
                <span class="term-everyday">${e("adj_legend_pos_everyday")}</span>
            </strong>
            <span style="opacity: 0.85; margin-left: 0.3rem;">➔ ${e("adj_legend_pos_desc")}</span>
        </div>
        <div class="grammar-system-item">
            <span class="grammar-dot" style="background: #3b82f6;"></span>
            <strong style="color: #60a5fa;">
                <span class="term-fagterm">${e("adj_legend_komp_fagterm")}</span>
                <span class="term-everyday">${e("adj_legend_komp_everyday")}</span>
            </strong>
            <span style="opacity: 0.85; margin-left: 0.3rem;">➔ ${e("adj_legend_komp_desc")}</span>
        </div>
        <div class="grammar-system-item">
            <span class="grammar-dot" style="background: #10b981;"></span>
            <strong style="color: #34d399;">
                <span class="term-fagterm">${e("adj_legend_sup_fagterm")}</span>
                <span class="term-everyday">${e("adj_legend_sup_everyday")}</span>
            </strong>
            <span style="opacity: 0.85; margin-left: 0.3rem;">➔ ${e("adj_legend_sup_desc")}</span>
        </div>
        <div class="grammar-system-item">
            <span class="grammar-dot" style="background: #ec4899;"></span>
            <strong style="color: #f472b6;">
                <span class="term-fagterm">${e("adj_legend_def_fagterm")}</span>
                <span class="term-everyday">${e("adj_legend_def_everyday")}</span>
            </strong>
            <span style="opacity: 0.85; margin-left: 0.3rem;">➔ ${e("adj_legend_def_desc")}</span>
        </div>
    `,f.appendChild(O);const q=document.createElement("div");q.className="adj-tabs-nav";const B=document.createElement("button");B.className="adj-tab-btn active",B.innerHTML=`<strong>${e("adj_tab1_title")}</strong> <span>${e("adj_tab1_sub")}</span>`;const P=document.createElement("button");P.className="adj-tab-btn",P.innerHTML=`<strong>${e("adj_tab2_title")}</strong> <span>${e("adj_tab2_sub")}</span>`;const N=document.createElement("button");N.className="adj-tab-btn",N.innerHTML=`<strong>${e("adj_tab3_title")}</strong> <span>${e("adj_tab3_sub")}</span>`,q.appendChild(B),q.appendChild(P),q.appendChild(N),f.appendChild(q);const F=document.createElement("div");F.className="adj-part-container active";const z=document.createElement("div");z.className="adj-part-container",z.style.display="none";const L=document.createElement("div");L.className="adj-part-container",L.style.display="none",f.appendChild(F),f.appendChild(z),f.appendChild(L);function A(s){const n=X();history.pushState(null,"","#/"+n+"/adjective_comparison/part"+s),B.classList.toggle("active",s===1),P.classList.toggle("active",s===2),N.classList.toggle("active",s===3),F.style.display=s===1?"block":"none",z.style.display=s===2?"block":"none",L.style.display=s===3?"block":"none"}B.onclick=()=>A(1),P.onclick=()=>A(2),N.onclick=()=>A(3);function ae(){const s=document.createElement("div");s.className="adj-hero-card",s.innerHTML=`
            <h2>${e("adj_p1_hero_title")}</h2>
            <p class="hero-desc">
                ${e("adj_p1_hero_desc")}
            </p>
        `,F.appendChild(s);const n=document.createElement("div");n.className="adj-image-wrapper",n.innerHTML=`
            <img src="${ie}adjektiver_comparison_guide.jpg" alt="${e("adj_p1_hero_title")}" class="hero-image">
            <div class="image-caption">
                <span>${m("lightbulb","",{size:16})} <strong>${e("adj_p1_rule_thumb_label")}</strong></span> 
                ${e("adj_p1_rule_thumb_text")}
            </div>
        `,F.appendChild(n);const l=document.createElement("div");l.className="step-grid-3col",[{num:"1",titleFagterm:e("adj_p1_s1_title_fagterm"),titleEveryday:e("adj_p1_s1_title_everyday"),q:e("adj_p1_s1_q"),ans:e("adj_p1_s1_ans"),example:'Bilen er <strong style="color: #fbbf24;">stor</strong>.',badgeFagterm:e("adj_p1_s1_badge_fagterm"),badgeEveryday:e("adj_p1_s1_badge_everyday"),colorClass:"step-orange"},{num:"2",titleFagterm:e("adj_p1_s2_title_fagterm"),titleEveryday:e("adj_p1_s2_title_everyday"),q:e("adj_p1_s2_q"),ans:e("adj_p1_s2_ans"),example:'Bilen er <strong style="color: #60a5fa;">større end</strong> cyklen.',badgeFagterm:e("adj_p1_s2_badge_fagterm"),badgeEveryday:e("adj_p1_s2_badge_everyday"),colorClass:"step-blue"},{num:"3",titleFagterm:e("adj_p1_s3_title_fagterm"),titleEveryday:e("adj_p1_s3_title_everyday"),q:e("adj_p1_s3_q"),ans:e("adj_p1_s3_ans"),example:'Lastbilen er <strong style="color: #34d399;">størst</strong> af alle.',badgeFagterm:e("adj_p1_s3_badge_fagterm"),badgeEveryday:e("adj_p1_s3_badge_everyday"),colorClass:"step-green"}].forEach(t=>{const u=document.createElement("div");u.className=`simple-step-card ${t.colorClass}`,u.innerHTML=`
                <div class="step-badge">${t.num}</div>
                <div class="step-card-content">
                    <div class="step-title-row">
                        <strong>
                            <span class="term-fagterm">${t.titleFagterm}</span>
                            <span class="term-everyday">${t.titleEveryday}</span>
                        </strong>
                    </div>
                    <div class="step-q">${t.q}</div>
                    <div class="step-ans">${t.ans}</div>
                    <div class="step-example-box">
                        <div class="example-text">${t.example}</div>
                        <button class="listen-btn-mini" title="${e("adj_listen_btn_short")}">${m("volume","",{size:16})}</button>
                    </div>
                    <div class="grammar-badge">
                        ${m("tag","",{size:14})} 
                        <span class="term-fagterm">${t.badgeFagterm}</span>
                        <span class="term-everyday">${t.badgeEveryday}</span>
                    </div>
                </div>
            `;const a=u.querySelector(".listen-btn-mini");a.onclick=()=>{const i=t.example.replace(/<[^>]+>/g,"");C(i)},l.appendChild(u)}),F.appendChild(l);const b=document.createElement("div");b.className="finished-sentence-banner",b.innerHTML=`
            <div class="banner-label">${e("adj_p1_flow_label")}</div>
            <div class="banner-sentence">
                "Bilen er <span class="word-orange">stor</span>. Men varevognen er <span class="word-blue">større end</span> bilen. Og lastbilen er den <span class="word-green">største</span>!"
            </div>
            <button class="listen-btn" title="${e("adj_p1_flow_btn")}">
                ${m("volume","",{size:16})} ${e("adj_p1_flow_btn")}
            </button>
        `;const M=b.querySelector(".listen-btn");M.onclick=()=>C("Bilen er stor. Men varevognen er større end bilen. Og lastbilen er den største!"),F.appendChild(b);const g=document.createElement("div");g.className="adj-playground-card",g.innerHTML=`
            <h3>${e("adj_p1_explorer_title")}</h3>
            <p style="opacity: 0.85; margin-bottom: 1.2rem;">
                ${e("adj_p1_explorer_desc")}
            </p>
            <div class="adj-pill-selector" id="adj-pills-row"></div>
            <div class="adj-interactive-display" id="adj-interactive-display"></div>
        `,F.appendChild(g);const h=[{id:"stor",pos:"stor",komp:"større",sup:"størst",exPos:"Min bil er stor.",exKomp:"Min bil er større end cyklen.",exSup:"Denne lastbil er størst af alle."},{id:"hurtig",pos:"hurtig",komp:"hurtigere",sup:"hurtigst",exPos:"Cyklen er hurtig.",exKomp:"Bilen er hurtigere end cyklen.",exSup:"Flyet er hurtigst."},{id:"hoej",pos:"høj",komp:"højere",sup:"højest",exPos:"Træet er højt.",exKomp:"Rundetårn er højere end træet.",exSup:"Mount Everest er højest i verden."},{id:"kold",pos:"kold",komp:"koldere",sup:"koldest",exPos:"Vinteren er kold.",exKomp:"I dag er koldere end i går.",exSup:"Nordpolen er koldest."},{id:"god",pos:"god",komp:"bedre",sup:"bedst",exPos:"Kagen er god.",exKomp:"Kagen her er bedre end den anden.",exSup:"Mormors kage er absolut bedst!"},{id:"lille",pos:"lille",komp:"mindre",sup:"mindst",exPos:"Musen er lille.",exKomp:"Musen er mindre end katten.",exSup:"Myren er mindst."},{id:"gammel",pos:"gammel",komp:"ældre",sup:"ældst",exPos:"Bogen er gammel.",exKomp:"Peter er ældre end Mads.",exSup:"Bedstefar er ældst i familien."},{id:"varm",pos:"varm",komp:"varmere",sup:"varmest",exPos:"Solen er varm.",exKomp:"Sommeren er varmere end foråret.",exSup:"Ørkenen er varmest."}];let w="stor";function _(){const t=h.find(i=>i.id===w)||h[0],u=g.querySelector("#adj-pills-row"),a=g.querySelector("#adj-interactive-display");u.innerHTML=h.map(i=>`
                <button class="adj-pill-btn ${i.id===w?"active":""}" data-id="${i.id}">
                    ${i.pos}
                </button>
            `).join(""),u.querySelectorAll(".adj-pill-btn").forEach(i=>{i.onclick=()=>{w=i.dataset.id,_()}}),a.innerHTML=`
                <div class="display-columns">
                    <!-- Column 1: Positiv -->
                    <div class="display-col col-pos">
                        <div class="col-tier-label">
                            <span class="term-fagterm">${e("adj_legend_pos_fagterm")}</span>
                            <span class="term-everyday">${e("adj_legend_pos_everyday")}</span>
                        </div>
                        <div class="col-word">${t.pos}</div>
                        <div class="col-meter"><div class="meter-fill" style="width: 35%;"></div></div>
                        <div class="col-example">"${t.exPos}"</div>
                        <button class="listen-btn-mini col-audio-btn" data-text="${t.exPos}">${m("volume","",{size:14})} ${e("adj_listen_btn_short")}</button>
                    </div>

                    <!-- Column 2: Komparativ -->
                    <div class="display-col col-komp">
                        <div class="col-tier-label">
                            <span class="term-fagterm">${e("adj_legend_komp_fagterm")}</span>
                            <span class="term-everyday">${e("adj_legend_komp_everyday")}</span>
                        </div>
                        <div class="col-word">${t.komp}</div>
                        <div class="col-meter"><div class="meter-fill" style="width: 65%;"></div></div>
                        <div class="col-example">"${t.exKomp}"</div>
                        <button class="listen-btn-mini col-audio-btn" data-text="${t.exKomp}">${m("volume","",{size:14})} ${e("adj_listen_btn_short")}</button>
                    </div>

                    <!-- Column 3: Superlativ -->
                    <div class="display-col col-sup">
                        <div class="col-tier-label">
                            <span class="term-fagterm">${e("adj_legend_sup_fagterm")}</span>
                            <span class="term-everyday">${e("adj_legend_sup_everyday")}</span>
                        </div>
                        <div class="col-word">${t.sup}</div>
                        <div class="col-meter"><div class="meter-fill" style="width: 100%;"></div></div>
                        <div class="col-example">"${t.exSup}"</div>
                        <button class="listen-btn-mini col-audio-btn" data-text="${t.exSup}">${m("volume","",{size:14})} ${e("adj_listen_btn_short")}</button>
                    </div>
                </div>
            `,a.querySelectorAll(".col-audio-btn").forEach(i=>{i.onclick=()=>C(i.dataset.text)})}_()}function te(){const s=document.createElement("div");s.className="adj-hero-card",s.innerHTML=`
            <h2>${e("adj_p2_hero_title")}</h2>
            <p class="hero-desc">
                ${e("adj_p2_hero_desc")}
            </p>
        `,z.appendChild(s);const n=document.createElement("div");n.className="adj-formula-box",n.innerHTML=`
            <div class="formula-title">
                ${e("adj_p2_formula_title")}
            </div>
            <div class="formula-components">
                <div class="formula-chip chip-marker">
                    <span class="chip-type">
                        <span class="term-fagterm">${e("adj_p2_chip_marker_fagterm")}</span>
                        <span class="term-everyday">${e("adj_p2_chip_marker_everyday")}</span>
                    </span>
                    <span class="chip-val">den / min / denne / Peters</span>
                </div>
                <div class="formula-plus">+</div>
                <div class="formula-chip chip-adj">
                    <span class="chip-type">
                        <span class="term-fagterm">${e("adj_p2_chip_adj_fagterm")}</span>
                        <span class="term-everyday">${e("adj_p2_chip_adj_everyday")}</span>
                    </span>
                    <span class="chip-val">stor<strong>e</strong> / ny<strong>e</strong> / flot<strong>te</strong></span>
                </div>
                <div class="formula-plus">+</div>
                <div class="formula-chip chip-noun">
                    <span class="chip-type">
                        <span class="term-fagterm">${e("adj_p2_chip_noun_fagterm")}</span>
                        <span class="term-everyday">${e("adj_p2_chip_noun_everyday")}</span>
                    </span>
                    <span class="chip-val">bil / hus / cykel</span>
                </div>
            </div>
            <div class="formula-rule-note">
                ${e("adj_p2_formula_note")}
            </div>
        `,z.appendChild(n);const l=document.createElement("div");l.className="scenarios-grid-4",[{titleFagterm:e("adj_p2_sc1_title_fagterm"),titleEveryday:e("adj_p2_sc1_title_everyday"),determiners:"den / det / de",examples:['Hvor er <strong style="color: #f472b6;">den store</strong> bil?','Vi bor i <strong style="color: #f472b6;">det store</strong> hus.','Se <strong style="color: #f472b6;">de store</strong> træer.'],fullSentence:"Hvor er den store bil? Vi bor i det store hus. Se de store træer.",badgeFagterm:e("adj_p2_sc1_badge_fagterm"),badgeEveryday:e("adj_p2_sc1_badge_everyday"),icon:m("tag","",{size:20})},{titleFagterm:e("adj_p2_sc2_title_fagterm"),titleEveryday:e("adj_p2_sc2_title_everyday"),determiners:"min / din / hans / hendes / vores / deres",examples:['Det er <strong style="color: #f472b6;">min store</strong> bil.','Har du set <strong style="color: #f472b6;">hendes nye</strong> cykel?','Vi elsker <strong style="color: #f472b6;">vores gamle</strong> have.'],fullSentence:"Det er min store bil. Har du set hendes nye cykel? Vi elsker vores gamle have.",badgeFagterm:e("adj_p2_sc2_badge_fagterm"),badgeEveryday:e("adj_p2_sc2_badge_everyday"),icon:m("user","",{size:20})},{titleFagterm:e("adj_p2_sc3_title_fagterm"),titleEveryday:e("adj_p2_sc3_title_everyday"),determiners:"denne / dette / disse",examples:['Jeg vil købe <strong style="color: #f472b6;">denne flotte</strong> trøje.','Kender du <strong style="color: #f472b6;">dette gamle</strong> sagn?','Hvem ejer <strong style="color: #f472b6;">disse hurtige</strong> biler?'],fullSentence:"Jeg vil købe denne flotte trøje. Kender du dette gamle sagn? Hvem ejer disse hurtige biler?",badgeFagterm:e("adj_p2_sc3_badge_fagterm"),badgeEveryday:e("adj_p2_sc3_badge_everyday"),icon:m("mapPin","",{size:20})},{titleFagterm:e("adj_p2_sc4_title_fagterm"),titleEveryday:e("adj_p2_sc4_title_everyday"),determiners:"Peters / Marias / Lærerens",examples:['Det er <strong style="color: #f472b6;">Peters store</strong> computer.','Vi besøger <strong style="color: #f472b6;">Marias hyggelige</strong> lejlighed.','Hvor er <strong style="color: #f472b6;">lærerens røde</strong> kuglepen?'],fullSentence:"Det er Peters store computer. Vi besøger Marias hyggelige lejlighed.",badgeFagterm:e("adj_p2_sc4_badge_fagterm"),badgeEveryday:e("adj_p2_sc4_badge_everyday"),icon:m("users","",{size:20})}].forEach(a=>{const i=document.createElement("div");i.className="scenario-card",i.innerHTML=`
                <div class="scenario-header">
                    <span class="sc-icon">${a.icon}</span>
                    <div class="sc-title">
                        <span class="term-fagterm">${a.titleFagterm}</span>
                        <span class="term-everyday">${a.titleEveryday}</span>
                    </div>
                </div>
                <div class="sc-determiners">
                    <code>${a.determiners}</code>
                </div>
                <ul class="sc-examples-list">
                    ${a.examples.map(j=>`<li>${j}</li>`).join("")}
                </ul>
                <div class="sc-footer">
                    <button class="listen-btn-mini sc-listen-btn" title="${e("adj_p2_sc_listen")}">${m("volume","",{size:14})} ${e("adj_p2_sc_listen")}</button>
                    <div class="grammar-badge">
                        ${m("tag","",{size:14})} 
                        <span class="term-fagterm">${a.badgeFagterm}</span>
                        <span class="term-everyday">${a.badgeEveryday}</span>
                    </div>
                </div>
            `;const y=i.querySelector(".sc-listen-btn");y.onclick=()=>C(a.fullSentence),l.appendChild(i)}),z.appendChild(l);const b=document.createElement("div");b.className="super-definite-card",b.innerHTML=`
            <div class="super-def-content">
                <div class="super-def-badge">${e("adj_p2_super_def_badge")}</div>
                <h3>${e("adj_p2_super_def_title")}</h3>
                <p>
                    ${e("adj_p2_super_def_text")}
                </p>
                <button class="listen-btn-mini super-def-listen" style="margin-top: 0.5rem;">
                    ${m("volume","",{size:14})} ${e("adj_p2_super_def_listen")}
                </button>
            </div>
        `;const M=b.querySelector(".super-def-listen");M.onclick=()=>C("Lastbilen er størst. Det er den største lastbil på vejen. Peter er min bedste ven."),z.appendChild(b);const g=document.createElement("div");g.className="adj-simulator-card",g.innerHTML=`
            <h3>${e("adj_p2_sim_title")}</h3>
            <p style="opacity: 0.85; margin-bottom: 1.2rem;">
                ${e("adj_p2_sim_desc")}
            </p>
            <div class="sim-selector-row" id="sim-noun-row"></div>
            <div class="sim-modes-row" id="sim-modes-row"></div>
            <div class="sim-result-box" id="sim-result-box"></div>
        `,z.appendChild(g);const h=[{id:"bil",base:"bil",gender:"en",adj:"stor",adjDef:"store",intet:!1},{id:"hus",base:"hus",gender:"et",adj:"stort",adjDef:"store",intet:!0},{id:"cykel",base:"cykel",gender:"en",adj:"hurtig",adjDef:"hurtige",intet:!1},{id:"barn",base:"barn",gender:"et",adj:"lille",adjDef:"lille",intet:!0}],w=[{id:"ubestemt",labelFagterm:e("adj_p2_mode_ubestemt_fagterm"),labelEveryday:e("adj_p2_mode_ubestemt_everyday")},{id:"artikel",labelFagterm:e("adj_p2_mode_artikel_fagterm"),labelEveryday:e("adj_p2_mode_artikel_everyday")},{id:"possessiv",labelFagterm:e("adj_p2_mode_possessiv_fagterm"),labelEveryday:e("adj_p2_mode_possessiv_everyday")},{id:"demonstrativ",labelFagterm:e("adj_p2_mode_demonstrativ_fagterm"),labelEveryday:e("adj_p2_mode_demonstrativ_everyday")},{id:"superlativ",labelFagterm:e("adj_p2_mode_superlativ_fagterm"),labelEveryday:e("adj_p2_mode_superlativ_everyday")}];let _="bil",t="artikel";function u(){const a=h.find(r=>r.id===_)||h[0],i=g.querySelector("#sim-noun-row"),y=g.querySelector("#sim-modes-row"),j=g.querySelector("#sim-result-box");i.innerHTML=h.map(r=>`
                <button class="sim-pill-btn ${r.id===_?"active":""}" data-id="${r.id}">
                    ${r.gender} ${r.base}
                </button>
            `).join(""),i.querySelectorAll(".sim-pill-btn").forEach(r=>{r.onclick=()=>{_=r.dataset.id,u()}}),y.innerHTML=w.map(r=>`
                <button class="sim-mode-btn ${r.id===t?"active":""}" data-id="${r.id}">
                    <span class="term-fagterm">${r.labelFagterm}</span>
                    <span class="term-everyday">${r.labelEveryday}</span>
                </button>
            `).join(""),y.querySelectorAll(".sim-mode-btn").forEach(r=>{r.onclick=()=>{t=r.dataset.id,u()}});let o="",p="",d="";t==="ubestemt"?(o=a.gender,p=a.adj,d=a.intet?e("adj_p2_sim_exp_ubestemt_intet").replace("{adj}",p).replace("{noun}",a.base):e("adj_p2_sim_exp_ubestemt_faelles").replace("{adj}",p).replace("{noun}",a.base)):t==="artikel"?(o=a.intet?"det":"den",p=a.adjDef,d=e("adj_p2_sim_exp_artikel").replace(/{marker}/g,o).replace("{adj}",p).replace("{noun}",a.base)):t==="possessiv"?(o=a.intet?"mit":"min",p=a.adjDef,d=e("adj_p2_sim_exp_possessiv").replace(/{marker}/g,o).replace("{adj}",p).replace("{noun}",a.base)):t==="demonstrativ"?(o=a.intet?"dette":"denne",p=a.adjDef,d=e("adj_p2_sim_exp_demonstrativ").replace(/{marker}/g,o).replace("{adj}",p).replace("{noun}",a.base)):t==="superlativ"&&(o=a.intet?"det":"den",p=a.id==="bil"||a.id==="hus"?"største":a.id==="cykel"?"hurtigste":"mindste",d=e("adj_p2_sim_exp_superlativ").replace("{marker}",o).replace("{adj}",p));const v=`${o} ${p} ${a.base}`;j.innerHTML=`
                <div class="sim-phrase-display">
                    <span class="sim-marker">${o}</span> 
                    <span class="sim-adj">${p}</span> 
                    <span class="sim-noun">${a.base}</span>
                </div>
                <div class="sim-explanation">${d}</div>
                <button class="listen-btn-mini sim-listen-btn">
                    ${m("volume","",{size:14})} ${e("adj_p2_sim_listen_btn")}
                </button>
            `,j.querySelector(".sim-listen-btn").onclick=()=>C(v)}u()}function se(){const s=document.createElement("div");s.className="adj-subtabs-row",s.innerHTML=`
            <button class="subtab-btn active" id="subtab-btn-choice">
                ${e("adj_p3_subtab_choice")}
            </button>
            <button class="subtab-btn" id="subtab-btn-builder">
                ${e("adj_p3_subtab_builder")}
            </button>
        `,L.appendChild(s);const n=document.createElement("div");n.className="adj-subtab-content active";const l=document.createElement("div");l.className="adj-subtab-content",l.style.display="none",L.appendChild(n),L.appendChild(l);const E=s.querySelector("#subtab-btn-choice"),b=s.querySelector("#subtab-btn-builder");E.onclick=()=>{E.classList.add("active"),b.classList.remove("active"),n.style.display="block",l.style.display="none"},b.onclick=()=>{b.classList.add("active"),E.classList.remove("active"),n.style.display="none",l.style.display="block"};const M=[[{text:"Min bil er [blank_0] end din cykel.",options:["hurtig","hurtigere","hurtigst"],answer:"hurtigere",ruleType:"komparativ",feedback:"Korrekt! Ordet 'end' viser at to ting sammenlignes ➔ brug komparativ (hurtigere).",hints:{hurtig:"Husk: Ordet 'end' viser at to ting sammenlignes. Så skal vi bruge komparativ form.",hurtigst:"Vi sammenligner kun to ting her. Superlativ bruges når noget overgår alle andre."}},{text:"Peter vasker sin [blank_1] bil hver lørdag.",options:["ny","nyt","nye"],answer:"nye",ruleType:"e_regel",feedback:"Korrekt! Ordet 'sin' er et possessivt pronomen (ejestedord) ➔ adjektivet skal have -e på!",hints:{ny:"Her står 'sin' (ejestedord). Når tingen er ejet eller bestemt, skal adjektivet altid have -e.",nyt:"'En bil' er fælleskøn, men vigtigst: Med 'sin' tilføjes altid -e (den nye bil / sin nye bil)."}},{text:"Mount Everest er det [blank_2] bjerg i verden.",options:["høj","højere","højeste"],answer:"højeste",ruleType:"superlativ",feedback:"Korrekt! Mount Everest overgår alle andre bjerge ➔ vinderen får superlativ i bestemt form (-este).",hints:{høj:"Vi taler om hele verdens bjerge, så det er det allerhøjeste bjerg af alle.",højere:"Vi sammenligner ikke kun to bjerge. Mount Everest er nummer 1 blandt alle."}},{text:"Hvor bor den [blank_3] dame henne?",options:["gammel","gammelt","gamle"],answer:"gamle",ruleType:"e_regel",feedback:"Korrekt! 'Den' er en bestemt artikel ➔ adjektivet skal altid ende på -e (gamle).",hints:{gammel:"Her står kendeordet 'den'. I bestemt form skal adjektivet have -e på.",gammelt:"-t bruges ved ubestemt intetkøn (et gammelt hus), ikke ved 'den dame'."}},{text:"I dag er vejret [blank_4] end i går.",options:["kold","koldere","koldest"],answer:"koldere",ruleType:"komparativ",feedback:"Korrekt! To dage sammenlignes med 'end' ➔ komparativ (koldere).",hints:{kold:"Der står 'end' i sætningen, så vi sammenligner vejret i dag med i går.",koldest:"Vi sammenligner to dage. Superlativ bruges hvis det var årets koldeste dag."}}],[{text:"Hun købte en meget [blank_0] taske i butikken.",options:["dyr","dyrt","dyre"],answer:"dyr",ruleType:"positiv",feedback:"Korrekt! 'En taske' er ubestemt fælleskøn ➔ adjektivet har grundform (dyr).",hints:{dyrt:"'En taske' er fælleskøn (en), så det tager ikke -t.",dyre:"Der er kun tale om én ubestemt taske, så der skal ikke -e på."}},{text:"Hvem ejer denne [blank_1] cykel?",options:["flot","flottere","flotte"],answer:"flotte",ruleType:"e_regel",feedback:"Korrekt! 'Denne' er et påpegende ord (demonstrativt pronomen) ➔ adjektivet skal have -e (flotte).",hints:{flot:"Når vi bruger 'denne/dette', er emnet bestemt, og adjektivet skal altid have -e.",flottere:"Vi sammenligner ikke to cykler her, vi udpeger blot denne flotte cykel."}},{text:"Min hund er [blank_2] end din kat.",options:["stor","større","størst"],answer:"større",ruleType:"komparativ",feedback:"Korrekt! Sammenligning af to dyr med 'end' ➔ brug komparativ (større).",hints:{stor:"Der står 'end', så de to dyr sammenlignes.",størst:"Vi sammenligner kun to dyr. Størst bruges om vinderen i en hel gruppe."}},{text:"Peter er min [blank_3] ven.",options:["god","bedre","bedste"],answer:"bedste",ruleType:"superlativ",feedback:"Korrekt! 'Min bedste ven' er bestemt superlativ (den ven der overgår alle andre).",hints:{god:"Her kårer vi den ven der er nummer 1 blandt alle.",bedre:"'Bedre' bruges kun ved direkte sammenligning med 'end'."}},{text:"Vi bor i det [blank_4] hus for enden af vejen.",options:["hvid","hvidt","hvide"],answer:"hvide",ruleType:"e_regel",feedback:"Korrekt! 'Det' er en bestemt artikel ➔ adjektivet skal altid have -e på (det hvide hus).",hints:{hvid:"Kendeordet 'det' gør substantivet bestemt, så adjektivet skal have -e.",hvidt:"Ubestemt hedder 'et hvidt hus', men i bestemt form med 'det' forsvinder -t og bliver til -e."}}],[{text:"Geparden er det [blank_0] landdyr på jorden.",options:["hurtig","hurtigere","hurtigste"],answer:"hurtigste",ruleType:"superlativ",feedback:"Korrekt! Geparden overgår alle andre landdyr på jorden ➔ vinderen skal have superlativ i bestemt form (-este).",hints:{hurtig:"Geparden er den absolut hurtigste af alle landdyr.",hurtigere:"Vi sammenligner den ikke kun med ét andet dyr, men kårer vinderen på jorden."}},{text:"Hvor har du lagt min [blank_1] jakke?",options:["varm","varmt","varme"],answer:"varme",ruleType:"e_regel",feedback:"Korrekt! 'Min' er et possessivt pronomen (ejestedord) ➔ adjektivet skal altid have -e!",hints:{varm:"Der står 'min' (ejestedord). Når tingen er ejet, skal adjektivet have -e.",varmt:"'Jakke' er en en-ord, og 'min' kræver -e (min varme jakke)."}},{text:"Dette æble er [blank_2] end pæren.",options:["sød","sødere","sødest"],answer:"sødere",ruleType:"komparativ",feedback:"Korrekt! Æblet og pæren sammenlignes med 'end' ➔ komparativ (sødere).",hints:{sød:"Ordet 'end' signalerer direkte sammenligning af to frugter.",sødest:"Superlativ bruges når noget er det sødeste af alt."}},{text:"Det er et [blank_3] barn.",options:["glad","gladt","glade"],answer:"gladt",ruleType:"positiv",feedback:"Korrekt! 'Et barn' er ubestemt intetkøn ➔ adjektivet får -t (gladt).",hints:{glad:"'Et barn' er intetkøn, så adjektivet skal have -t i ubestemt form.",glade:"-e bruges ved bestemt form (det glade barn) eller flertal (glade børn)."}},{text:"Det er Peters [blank_4] computer.",options:["hurtig","hurtigt","hurtige"],answer:"hurtige",ruleType:"e_regel",feedback:"Korrekt! 'Peters' er genitiv (ejefald) ➔ adjektivet skal altid have -e på!",hints:{hurtig:"Ved navne i ejefald (Peters) gælder e-reglen altid.",hurtigt:"-t bortfalder ved bestemt form og ejerskab ➔ der skal -e på."}}],[{text:"I dag er den [blank_0] dag på hele året.",options:["varm","varmere","varmeste"],answer:"varmeste",ruleType:"superlativ",feedback:"Korrekt! Dagen overgår alle andre 364 dage ➔ superlativ i bestemt form (-este).",hints:{varm:"Dagen kåres blandt hele årets dage som den absolut højeste temperatur.",varmere:"Vi sammenligner ikke to dage her, men kårer årets absolutte vinder."}},{text:"Sofie elsker vores [blank_1] havemøbler.",options:["gammel","gammelt","gamle"],answer:"gamle",ruleType:"e_regel",feedback:"Korrekt! 'Vores' er et possessivt pronomen ➔ adjektivet skal have -e på (gamle).",hints:{gammel:"Her står 'vores' (ejestedord). Der skal altid -e på adjektivet.",gammelt:"Intetkøns-t bruges kun ubestemt ('et gammelt bord'), ikke med 'vores'."}},{text:"Bogen er [blank_2] end hæftet.",options:["tung","tungere","tungest"],answer:"tungere",ruleType:"komparativ",feedback:"Korrekt! To genstande sammenlignes med 'end' ➔ brug komparativ (tungere).",hints:{tung:"Ordet 'end' viser at bog og hæfte sammenlignes.",tungest:"Vi sammenligner kun to ting her."}},{text:"Må jeg låne den [blank_3] blyant?",options:["rød","rødt","røde"],answer:"røde",ruleType:"e_regel",feedback:"Korrekt! Bestemt artikel 'den' kræver altid -e på adjektivet (den røde blyant).",hints:{rød:"Der står 'den' (bestemt artikel), så adjektivet skal have -e.",rødt:"'Blyant' er fælleskøn, og 'den' kræver altid -e."}},{text:"Dette er det [blank_4] stykke kage.",options:["lille","mindre","mindste"],answer:"mindste",ruleType:"superlativ",feedback:"Korrekt! Stykket overgår alle andre stykker på fadet ➔ bestemt superlativ (mindste).",hints:{lille:"Vi taler om kagen i forhold til alle de andre stykker på fadet.",mindre:"Mindre bruges ved sammenligning af to stykker med 'end'."}}]];let g=0;function h(){const a=M[g];n.innerHTML=`
                <div class="exercise-header-card">
                    <div class="set-indicator">
                        ${e("adj_p3_set_indicator",{current:g+1,total:M.length})}
                    </div>
                    <p style="margin: 0.4rem 0 0; opacity: 0.9;">
                        ${e("adj_p3_instruction")}
                    </p>
                </div>
                <div class="questions-list" id="questions-list"></div>
                <div class="exercise-summary-bar" id="exercise-summary-bar"></div>
                <div style="text-align: center; margin-top: 1.5rem;">
                    <button class="next-set-btn" id="next-set-btn" style="display: none;">
                        ${e("adj_p3_next_set_btn")}
                    </button>
                </div>
            `;const i=n.querySelector("#questions-list"),y=n.querySelector("#exercise-summary-bar"),j=n.querySelector("#next-set-btn");a.forEach((d,v)=>{const r=document.createElement("div");r.className="practice-row";const c=d.text.replace(/\[blank_\d+\]/,`
                    <select class="adj-select" data-qidx="${v}">
                        <option value="">...</option>
                        ${d.options.map(k=>`<option value="${k}">${k}</option>`).join("")}
                    </select>
                `);r.innerHTML=`
                    <div class="q-num-badge">${v+1}</div>
                    <div class="q-content">
                        <div class="question-sentence">${c}</div>
                        <div class="feedback-msg" id="q-feedback-${v}" style="display: none;"></div>
                    </div>
                `,i.appendChild(r)});const o=i.querySelectorAll(".adj-select");function p(){const d=Array.from(o).filter(c=>c.value!=="").length,v=Array.from(o).filter(c=>c.classList.contains("correct")).length,r=o.length;d===0?(y.innerHTML="",j.style.display="none"):v===r?(y.innerHTML=`
                        <div class="summary-success">
                            <strong>${e("adj_p3_summary_success")}</strong>
                        </div>
                    `,j.style.display="inline-block"):(y.innerHTML=`
                        <div class="summary-progress">
                            ${e("adj_p3_summary_progress",{filled:d,total:r,correct:v})}
                        </div>
                    `,j.style.display="none")}o.forEach(d=>{d.onchange=()=>{const v=parseInt(d.dataset.qidx),r=a[v],c=n.querySelector(`#q-feedback-${v}`),k=`adj_q_s${g+1}_q${v+1}`;if(d.value===r.answer){d.classList.add("correct"),d.classList.remove("wrong"),c.className="feedback-msg correct";const H=e(`${k}_feedback`)||r.feedback;c.innerHTML=`✓ ${H}`,c.style.display="block"}else if(d.value==="")d.classList.remove("correct","wrong"),c.style.display="none";else{d.classList.add("wrong"),d.classList.remove("correct"),c.className="feedback-msg wrong";const H=e(`${k}_hint_${d.value}`)||r.hints[d.value]||e("adj_p3_default_hint");c.innerHTML=`${m("alertTriangle","",{size:14})} ${H}`,c.style.display="block"}p()}}),j.onclick=()=>{g=(g+1)%M.length,h()}}h();const w=[{id:"puz_1",title:e("adj_p3_puz1_title"),meaning:e("adj_p3_puz1_meaning"),words:["Min","nye","bil","er","hurtigere","end","din","gamle","cykel."],hint:e("adj_p3_puz1_hint")},{id:"puz_2",title:e("adj_p3_puz2_title"),meaning:e("adj_p3_puz2_meaning"),words:["Den","store","lastbil","er","den","tungeste","på","vejen."],hint:e("adj_p3_puz2_hint")},{id:"puz_3",title:e("adj_p3_puz3_title"),meaning:e("adj_p3_puz3_meaning"),words:["Peters","lille","hund","er","mindre","end","katten."],hint:e("adj_p3_puz3_hint")},{id:"puz_4",title:e("adj_p3_puz4_title"),meaning:e("adj_p3_puz4_meaning"),words:["Denne","smukke","blomst","dufter","bedst","i","haven."],hint:e("adj_p3_puz4_hint")}];let _=0,t=[];function u(){const a=w[_];t=[];const i=[...a.words].sort(()=>Math.random()-.5);l.innerHTML=`
                <div class="puzzle-header-card">
                    <div class="puzzle-pills-row">
                        ${w.map((r,c)=>`
                            <button class="puzzle-pill ${c===_?"active":""}" data-idx="${c}">
                                ${c+1}
                            </button>
                        `).join("")}
                    </div>
                    <div class="puzzle-task-title">${a.title}</div>
                    <div class="puzzle-meaning-hint">${m("lightbulb","",{size:15})} <em>"${a.meaning}"</em></div>
                    <div class="puzzle-rule-reminder">${a.hint}</div>
                </div>

                <div class="puzzle-target-area">
                    <div class="puzzle-slots-container" id="puzzle-slots-container">
                        <span class="puzzle-placeholder-text">${e("adj_p3_puz_placeholder")}</span>
                    </div>
                </div>

                <div class="puzzle-bank-area">
                    <div class="puzzle-words-bank" id="puzzle-words-bank"></div>
                </div>

                <div class="puzzle-feedback-area" id="puzzle-feedback-area" style="display: none;"></div>
            `;const y=l.querySelector("#puzzle-slots-container"),j=l.querySelector("#puzzle-words-bank"),o=l.querySelector("#puzzle-feedback-area");l.querySelectorAll(".puzzle-pill").forEach(r=>{r.onclick=()=>{_=parseInt(r.dataset.idx),u()}});function p(){t.length===0?y.innerHTML=`<span class="puzzle-placeholder-text">${e("adj_p3_puz_placeholder")}</span>`:(y.innerHTML=t.map((r,c)=>`
                        <div class="puzzle-slot filled" data-placed-idx="${c}">
                            ${r} <span class="slot-remove">✕</span>
                        </div>
                    `).join(""),y.querySelectorAll(".puzzle-slot.filled").forEach(r=>{r.onclick=()=>{const c=parseInt(r.dataset.placedIdx);t.splice(c,1)[0],p(),d(),v()}}))}function d(){j.innerHTML="",i.forEach((r,c)=>{const k=i.filter((Y,ne)=>Y===r&&ne<=c).length,W=t.filter(Y=>Y===r).length>=k,K=document.createElement("button");K.className=`puzzle-word-btn ${W?"placed":""}`,K.textContent=r,K.disabled=W,K.onclick=()=>{W||(t.push(r),p(),d(),v())},j.appendChild(K)})}function v(){if(t.length===a.words.length){const r=a.words.join(" ");if(t.join(" ")===r){o.className="puzzle-feedback-area success",o.style.display="block",o.innerHTML=`
                            <div class="feedback-msg success">
                                <strong>${e("adj_p3_puz_success")}</strong>
                            </div>
                            <div class="puzzle-action-row">
                                <button class="listen-btn-small" id="puzzle-listen-btn">
                                    ${m("volume","",{size:14})} ${e("adj_p3_puz_listen")}
                                </button>
                                ${_<w.length-1?`
                                    <button class="next-task-btn" id="puzzle-next-task-btn">
                                        ${e("adj_p3_next_task")}
                                    </button>
                                `:""}
                            </div>
                        `;const k=o.querySelector("#puzzle-listen-btn");k&&(k.onclick=()=>C(r));const H=o.querySelector("#puzzle-next-task-btn");H&&(H.onclick=()=>{_++,u()})}else o.className="puzzle-feedback-area error",o.style.display="block",o.innerHTML=`
                            <div class="feedback-msg error">
                                ${m("alertTriangle","",{size:14})} <strong>${e("adj_p3_puz_error_title")}</strong> ${e("adj_p3_puz_error_hint")}
                            </div>
                            <div class="puzzle-action-row">
                                <button class="retry-task-btn" id="puzzle-retry-btn">
                                    ${m("refresh","",{size:14})} ${e("adj_p3_puz_retry_btn")}
                                </button>
                            </div>
                        `,o.querySelector("#puzzle-retry-btn").onclick=()=>{t=[],p(),d(),o.style.display="none"}}else o.style.display="none"}p(),d()}u()}ae(),te(),se();let R=1;if(S&&S.subPath&&(S.subPath==="part2"||S.subPath==="2"?R=2:(S.subPath==="part3"||S.subPath==="3")&&(R=3)),A(R),re.appendChild(f),!document.getElementById("adj-comp-v2-styles")){const s=document.createElement("style");s.id="adj-comp-v2-styles",s.textContent=`
            :root {
                --adj-bg: #4A040B;
                --adj-bg-glow: #6B0F1A;
                --adj-surface: #341808;
                --adj-surface-hover: #48230D;
                --adj-surface-input: #1C0B03;
                --adj-border: #6E3311;
                --adj-border-focus: #fb923c;
                --adj-primary: #ea580c;
                --adj-primary-hover: #f97316;
                --adj-text: #FFFFFF;
                --adj-text-muted: #fed7aa;
                --adj-text-subtle: #fdba74;
            }

            .adj-comparison-view {
                max-width: 960px;
                margin: 0 auto;
                padding: 1.5rem 1rem 4rem;
                color: var(--adj-text, #FFFFFF);
            }

            .adj-comparison-view h1 {
                color: #FFFFFF !important;
                font-weight: 700;
                margin-top: 0.5rem;
                margin-bottom: 0.4rem;
            }

            .adj-comparison-view .subtitle {
                color: var(--adj-text-muted, #fed7aa);
                font-size: 1.05rem;
                margin-bottom: 1.5rem;
            }

            /* Grammar Toggle Bar */
            .adj-grammar-toggle-bar {
                display: flex;
                justify-content: center;
                margin: 1rem 0 1.5rem;
            }

            .adj-grammar-toggle-btn {
                background: var(--adj-surface, #341808);
                border: 1px solid var(--adj-border, #6E3311);
                color: var(--adj-text-muted, #fed7aa);
                padding: 0.65rem 1.4rem;
                border-radius: 30px;
                font-size: 0.95rem;
                cursor: pointer;
                transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
                display: inline-flex;
                align-items: center;
                gap: 0.5rem;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
            }

            .adj-grammar-toggle-btn:hover {
                background: var(--adj-surface-hover, #48230D);
                border-color: var(--adj-border-focus, #fb923c);
                transform: translateY(-1px);
            }

            .adj-grammar-toggle-btn.everyday-mode {
                background: rgba(234, 88, 12, 0.25);
                border-color: var(--adj-primary, #ea580c);
                color: #FFFFFF;
            }

            .adj-grammar-toggle-btn .toggle-icon {
                font-size: 1.2rem;
                display: inline-flex;
                align-items: center;
            }

            .adj-grammar-toggle-btn .toggle-hint {
                opacity: 0.75;
                font-size: 0.85rem;
            }

            /* CSS Rule for Grammar Terms Switch */
            .hide-grammar-terms .term-fagterm {
                display: none !important;
            }
            .hide-grammar-terms .term-everyday {
                display: inline !important;
            }
            :not(.hide-grammar-terms) .term-fagterm {
                display: inline !important;
            }
            :not(.hide-grammar-terms) .term-everyday {
                display: none !important;
            }

            /* Grammar Banner */
            .adj-grammar-banner {
                display: flex;
                flex-wrap: wrap;
                gap: 1.2rem;
                justify-content: center;
                background: var(--adj-surface, #341808);
                border: 1px solid var(--adj-border, #6E3311);
                border-radius: 14px;
                padding: 0.8rem 1.4rem;
                margin-bottom: 2rem;
                font-size: 0.92rem;
                color: var(--adj-text-muted, #fed7aa);
            }

            .grammar-system-item {
                display: flex;
                align-items: center;
            }

            .grammar-dot {
                width: 11px;
                height: 11px;
                border-radius: 50%;
                margin-right: 0.5rem;
                display: inline-block;
            }

            /* Navigation Tabs */
            .adj-tabs-nav {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 0.75rem;
                margin-bottom: 2rem;
            }

            @media (max-width: 768px) {
                .adj-tabs-nav {
                    grid-template-columns: 1fr;
                }
            }

            .adj-tab-btn {
                background: var(--adj-surface, #341808);
                border: 1px solid var(--adj-border, #6E3311);
                border-radius: 12px;
                padding: 1rem;
                color: var(--adj-text-muted, #fed7aa);
                cursor: pointer;
                transition: all 0.2s ease;
                display: flex;
                flex-direction: column;
                text-align: left;
                gap: 0.3rem;
            }

            .adj-tab-btn strong {
                color: #FFFFFF;
                font-size: 1.05rem;
            }

            .adj-tab-btn span {
                font-size: 0.82rem;
                opacity: 0.85;
            }

            .adj-tab-btn:hover {
                background: var(--adj-surface-hover, #48230D);
                border-color: var(--adj-border-focus, #fb923c);
            }

            .adj-tab-btn.active {
                background: linear-gradient(135deg, rgba(234, 88, 12, 0.4), rgba(194, 65, 12, 0.5));
                border-color: var(--adj-primary, #ea580c);
                box-shadow: 0 4px 16px rgba(234, 88, 12, 0.3);
            }

            .adj-tab-btn.active strong {
                color: #FFFFFF;
            }

            /* Hero Cards */
            .adj-hero-card {
                background: var(--adj-surface, #341808);
                border: 1px solid var(--adj-border, #6E3311);
                border-radius: 16px;
                padding: 1.8rem;
                margin-bottom: 2rem;
                box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25);
            }

            .adj-hero-card h2 {
                color: #FFFFFF;
                margin-top: 0;
                margin-bottom: 1rem;
                font-size: 1.45rem;
            }

            .hero-desc {
                font-size: 1.08rem;
                line-height: 1.65;
                color: var(--adj-text-muted, #fed7aa);
                margin: 0;
            }

            /* Image Wrapper */
            .adj-image-wrapper {
                background: var(--adj-surface, #341808);
                border: 1px solid var(--adj-border, #6E3311);
                border-radius: 16px;
                overflow: hidden;
                margin-bottom: 2.2rem;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
            }

            .adj-image-wrapper .hero-image {
                width: 100%;
                height: auto;
                display: block;
            }

            .image-caption {
                padding: 1rem 1.4rem;
                background: rgba(0, 0, 0, 0.3);
                font-size: 1rem;
                color: var(--adj-text-muted, #fed7aa);
                border-top: 1px solid var(--adj-border, #6E3311);
                display: flex;
                align-items: center;
                gap: 0.5rem;
            }

            /* Step Grid 3 Columns */
            .step-grid-3col {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 1.2rem;
                margin-bottom: 2rem;
            }

            @media (max-width: 820px) {
                .step-grid-3col {
                    grid-template-columns: 1fr;
                }
            }

            .simple-step-card {
                background: var(--adj-surface, #341808);
                border-radius: 16px;
                padding: 1.5rem;
                display: flex;
                flex-direction: column;
                position: relative;
                transition: transform 0.2s ease;
                border: 1px solid var(--adj-border, #6E3311);
            }

            .simple-step-card:hover {
                transform: translateY(-2px);
                border-color: var(--adj-border-focus, #fb923c);
            }

            .simple-step-card.step-orange {
                border-top: 3px solid #fbbf24;
            }
            .simple-step-card.step-blue {
                border-top: 3px solid #60a5fa;
            }
            .simple-step-card.step-green {
                border-top: 3px solid #34d399;
            }

            .step-badge {
                position: absolute;
                top: 1rem;
                right: 1.2rem;
                width: 28px;
                height: 28px;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.1);
                color: var(--adj-text-muted, #fed7aa);
                display: flex;
                align-items: center;
                justify-content: center;
                font-weight: 700;
                font-size: 0.9rem;
            }

            .step-title-row {
                display: flex;
                align-items: center;
                gap: 0.5rem;
                font-size: 1.15rem;
                margin-bottom: 0.8rem;
                padding-right: 2rem;
            }

            .step-orange .step-title-row strong { color: #fbbf24; }
            .step-blue .step-title-row strong { color: #60a5fa; }
            .step-green .step-title-row strong { color: #34d399; }

            .step-q {
                font-size: 0.95rem;
                color: var(--adj-text-muted, #fed7aa);
                margin-bottom: 0.5rem;
                font-style: italic;
            }

            .step-ans {
                font-size: 0.95rem;
                font-weight: 600;
                color: #FFFFFF;
                margin-bottom: 1.2rem;
            }

            .step-example-box {
                background: var(--adj-surface-input, #1C0B03);
                border-radius: 10px;
                padding: 0.9rem;
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 1rem;
                border: 1px solid var(--adj-border, #6E3311);
            }

            .step-example-box .example-text {
                font-size: 1.12rem;
                font-weight: 600;
                color: #FFFFFF;
            }

            .listen-btn-mini {
                background: rgba(255, 255, 255, 0.12);
                border: 1px solid var(--adj-border, #6E3311);
                color: #fff;
                border-radius: 8px;
                padding: 0.35rem 0.7rem;
                cursor: pointer;
                font-size: 0.9rem;
                transition: background 0.2s;
                display: inline-flex;
                align-items: center;
                gap: 0.4rem;
            }

            .listen-btn-mini:hover {
                background: rgba(255, 255, 255, 0.22);
            }

            .grammar-badge {
                font-size: 0.82rem;
                color: var(--adj-text-muted, #fed7aa);
                margin-top: auto;
                padding-top: 0.5rem;
                border-top: 1px solid var(--adj-border, #6E3311);
                display: inline-flex;
                align-items: center;
                gap: 0.35rem;
            }

            /* Finished Sentence Banner */
            .finished-sentence-banner {
                background: linear-gradient(135deg, #341808, #220d04);
                border: 1px solid var(--adj-border, #6E3311);
                border-radius: 16px;
                padding: 1.6rem;
                text-align: center;
                margin-bottom: 2.5rem;
                box-shadow: 0 6px 24px rgba(0, 0, 0, 0.3);
            }

            .banner-label {
                font-size: 0.95rem;
                text-transform: uppercase;
                letter-spacing: 1px;
                color: var(--adj-text-muted, #fed7aa);
                margin-bottom: 0.8rem;
            }

            .banner-sentence {
                font-size: 1.35rem;
                font-weight: 600;
                line-height: 1.5;
                margin-bottom: 1.2rem;
                color: #FFFFFF;
            }

            .word-orange { color: #fbbf24; font-weight: 700; text-decoration: underline; }
            .word-blue { color: #60a5fa; font-weight: 700; text-decoration: underline; }
            .word-green { color: #34d399; font-weight: 700; text-decoration: underline; }

            .listen-btn {
                background: var(--adj-primary, #ea580c);
                border: none;
                color: #fff;
                padding: 0.75rem 1.6rem;
                border-radius: 10px;
                font-size: 1.05rem;
                font-weight: 600;
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                gap: 0.6rem;
                box-shadow: 0 4px 14px rgba(234, 88, 12, 0.35);
                transition: all 0.2s;
            }

            .listen-btn:hover {
                background: var(--adj-primary-hover, #f97316);
                transform: translateY(-1px);
            }

            /* Adjective Playground Card */
            .adj-playground-card {
                background: var(--adj-surface, #341808);
                border: 1px solid var(--adj-border, #6E3311);
                border-radius: 16px;
                padding: 1.8rem;
                margin-bottom: 2rem;
            }

            .adj-playground-card h3 {
                color: #FFFFFF;
                margin-top: 0;
                margin-bottom: 0.6rem;
                font-size: 1.3rem;
            }

            .adj-pill-selector {
                display: flex;
                flex-wrap: wrap;
                gap: 0.5rem;
                margin-bottom: 1.5rem;
            }

            .adj-pill-btn {
                background: var(--adj-surface-input, #1C0B03);
                border: 1px solid var(--adj-border, #6E3311);
                color: var(--adj-text-muted, #fed7aa);
                padding: 0.5rem 1rem;
                border-radius: 20px;
                cursor: pointer;
                font-size: 0.95rem;
                font-weight: 600;
                display: inline-flex;
                align-items: center;
                gap: 0.4rem;
                transition: all 0.2s;
            }

            .adj-pill-btn:hover {
                background: var(--adj-surface-hover, #48230D);
                border-color: var(--adj-border-focus, #fb923c);
            }

            .adj-pill-btn.active {
                background: var(--adj-primary, #ea580c);
                color: #fff;
                border-color: var(--adj-border-focus, #fb923c);
                box-shadow: 0 2px 10px rgba(234, 88, 12, 0.35);
            }

            .display-columns {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 1.2rem;
            }

            @media (max-width: 768px) {
                .display-columns {
                    grid-template-columns: 1fr;
                }
            }

            .display-col {
                background: var(--adj-surface, #341808);
                border: 1px solid var(--adj-border, #6E3311);
                border-radius: 12px;
                padding: 1.4rem;
                display: flex;
                flex-direction: column;
                align-items: center;
                text-align: center;
            }

            .display-col.col-pos { border-top: 3px solid #f59e0b; }
            .display-col.col-komp { border-top: 3px solid #3b82f6; }
            .display-col.col-sup { border-top: 3px solid #10b981; }

            .col-tier-label {
                font-size: 0.85rem;
                text-transform: uppercase;
                letter-spacing: 1px;
                margin-bottom: 0.4rem;
                opacity: 0.75;
                color: var(--adj-text-muted, #fed7aa);
            }

            .col-word {
                font-size: 1.55rem;
                font-weight: 800;
                margin-bottom: 0.8rem;
            }

            .col-pos .col-word { color: #fbbf24; }
            .col-komp .col-word { color: #60a5fa; }
            .col-sup .col-word { color: #34d399; }

            .col-meter {
                width: 100%;
                height: 8px;
                background: rgba(255, 255, 255, 0.1);
                border-radius: 4px;
                overflow: hidden;
                margin-bottom: 1rem;
            }

            .col-pos .meter-fill { height: 100%; background: #f59e0b; }
            .col-komp .meter-fill { height: 100%; background: #3b82f6; }
            .col-sup .meter-fill { height: 100%; background: #10b981; }

            .col-example {
                font-size: 1rem;
                font-style: italic;
                margin-bottom: 1rem;
                color: var(--adj-text-muted, #fed7aa);
                min-height: 44px;
            }

            /* Part 2: Formula Box */
            .adj-formula-box {
                background: var(--adj-surface, #341808);
                border: 1px solid var(--adj-border, #6E3311);
                border-radius: 16px;
                padding: 1.6rem;
                margin-bottom: 2.2rem;
            }

            .formula-title {
                font-size: 1.15rem;
                font-weight: 700;
                color: #FFFFFF;
                margin-bottom: 1.2rem;
            }

            .formula-components {
                display: flex;
                flex-wrap: wrap;
                gap: 0.8rem;
                align-items: center;
                justify-content: center;
                margin-bottom: 1.2rem;
            }

            .formula-chip {
                background: var(--adj-surface-input, #1C0B03);
                border: 1px solid var(--adj-border, #6E3311);
                border-radius: 12px;
                padding: 0.8rem 1.2rem;
                text-align: center;
                min-width: 140px;
            }

            .chip-type {
                display: block;
                font-size: 0.8rem;
                text-transform: uppercase;
                letter-spacing: 0.5px;
                opacity: 0.75;
                margin-bottom: 0.3rem;
                color: var(--adj-text-muted, #fed7aa);
            }

            .chip-val {
                font-size: 1.15rem;
                font-weight: 700;
            }

            .chip-marker { border: 1px solid #38bdf8; color: #38bdf8; }
            .chip-adj { border: 2px solid var(--adj-primary, #ea580c); color: #fed7aa; background: rgba(234, 88, 12, 0.15); }
            .chip-noun { border: 1px solid #10b981; color: #34d399; }

            .formula-plus {
                font-size: 1.5rem;
                font-weight: 800;
                color: var(--adj-text-muted, #fed7aa);
            }

            .formula-rule-note {
                background: var(--adj-surface-input, #1C0B03);
                border-radius: 8px;
                padding: 0.8rem 1rem;
                font-size: 0.95rem;
                color: var(--adj-text-muted, #fed7aa);
                border-left: 3px solid var(--adj-primary, #ea580c);
            }

            /* Scenarios Grid 4 */
            .scenarios-grid-4 {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 1.2rem;
                margin-bottom: 2rem;
            }

            @media (max-width: 768px) {
                .scenarios-grid-4 {
                    grid-template-columns: 1fr;
                }
            }

            .scenario-card {
                background: var(--adj-surface, #341808);
                border: 1px solid var(--adj-border, #6E3311);
                border-radius: 14px;
                padding: 1.4rem;
                display: flex;
                flex-direction: column;
            }

            .scenario-header {
                display: flex;
                align-items: center;
                gap: 0.6rem;
                font-size: 1.15rem;
                font-weight: 700;
                color: #FFFFFF;
                margin-bottom: 0.6rem;
            }

            .sc-icon {
                display: inline-flex;
                align-items: center;
                color: var(--adj-border-focus, #fb923c);
            }

            .sc-determiners code {
                background: var(--adj-surface-input, #1C0B03);
                padding: 0.25rem 0.6rem;
                border-radius: 6px;
                color: var(--adj-border-focus, #fb923c);
                border: 1px solid var(--adj-border, #6E3311);
                font-size: 0.92rem;
                display: inline-block;
                margin-bottom: 0.9rem;
            }

            .sc-examples-list {
                margin: 0 0 1.2rem 1.2rem;
                padding: 0;
                font-size: 1.05rem;
                line-height: 1.6;
                color: var(--adj-text-muted, #fed7aa);
            }

            .sc-footer {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-top: auto;
                padding-top: 0.6rem;
                border-top: 1px solid var(--adj-border, #6E3311);
            }

            /* Super Definite Card */
            .super-definite-card {
                background: linear-gradient(135deg, rgba(234, 88, 12, 0.15), var(--adj-surface, #341808));
                border: 1px solid var(--adj-border, #6E3311);
                border-radius: 16px;
                padding: 1.6rem;
                margin-bottom: 2.2rem;
            }

            .super-def-badge {
                font-size: 0.85rem;
                text-transform: uppercase;
                letter-spacing: 1px;
                color: var(--adj-border-focus, #fb923c);
                font-weight: 700;
                margin-bottom: 0.4rem;
            }

            .super-def-content h3 {
                margin-top: 0;
                margin-bottom: 0.6rem;
                color: #FFFFFF;
            }

            .super-def-content p {
                line-height: 1.6;
                color: var(--adj-text-muted, #fed7aa);
                font-size: 1.02rem;
            }

            /* Simulator Card */
            .adj-simulator-card {
                background: var(--adj-surface, #341808);
                border: 1px solid var(--adj-border, #6E3311);
                border-radius: 16px;
                padding: 1.8rem;
                margin-bottom: 2rem;
            }

            .adj-simulator-card h3 {
                color: #FFFFFF;
                margin-top: 0;
                margin-bottom: 0.5rem;
                font-size: 1.3rem;
            }

            .sim-selector-row, .sim-modes-row {
                display: flex;
                flex-wrap: wrap;
                gap: 0.5rem;
                margin-bottom: 1.2rem;
            }

            .sim-pill-btn, .sim-mode-btn {
                background: var(--adj-surface-input, #1C0B03);
                border: 1px solid var(--adj-border, #6E3311);
                color: var(--adj-text-muted, #fed7aa);
                padding: 0.5rem 0.9rem;
                border-radius: 10px;
                cursor: pointer;
                font-size: 0.95rem;
                font-weight: 600;
                transition: all 0.2s;
            }

            .sim-pill-btn.active, .sim-mode-btn.active {
                background: var(--adj-primary, #ea580c);
                color: #fff;
                border-color: var(--adj-border-focus, #fb923c);
                box-shadow: 0 2px 10px rgba(234, 88, 12, 0.35);
            }

            .sim-result-box {
                background: var(--adj-surface-input, #1C0B03);
                border: 1px solid var(--adj-border, #6E3311);
                border-radius: 14px;
                padding: 1.5rem;
                text-align: center;
            }

            .sim-phrase-display {
                font-size: 1.8rem;
                font-weight: 800;
                margin-bottom: 0.8rem;
                letter-spacing: 0.5px;
            }

            .sim-marker { color: #38bdf8; }
            .sim-adj { color: var(--adj-border-focus, #fb923c); border-bottom: 3px solid var(--adj-primary, #ea580c); padding-bottom: 2px; }
            .sim-noun { color: #34d399; }

            .sim-explanation {
                font-size: 1.05rem;
                color: var(--adj-text-muted, #fed7aa);
                margin-bottom: 1rem;
            }

            /* Part 3: Subtabs */
            .adj-subtabs-row {
                display: flex;
                gap: 0.8rem;
                margin-bottom: 2rem;
                justify-content: center;
                flex-wrap: wrap;
            }

            .subtab-btn {
                background: var(--adj-surface, #341808);
                border: 1px solid var(--adj-border, #6E3311);
                color: var(--adj-text-muted, #fed7aa);
                padding: 0.8rem 1.6rem;
                border-radius: 12px;
                font-size: 1.05rem;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.2s;
            }

            .subtab-btn.active {
                background: var(--adj-primary, #ea580c);
                color: #fff;
                border-color: var(--adj-border-focus, #fb923c);
                box-shadow: 0 4px 14px rgba(234, 88, 12, 0.35);
            }

            .exercise-header-card, .puzzle-header-card {
                background: var(--adj-surface, #341808);
                border: 1px solid var(--adj-border, #6E3311);
                border-radius: 14px;
                padding: 1.4rem;
                margin-bottom: 1.8rem;
            }

            .set-indicator, .puzzle-task-title {
                font-size: 1.2rem;
                font-weight: 700;
                color: #FFFFFF;
            }

            /* Practice Row */
            .practice-row {
                background: var(--adj-surface, #341808);
                border: 1px solid var(--adj-border, #6E3311);
                border-radius: 14px;
                padding: 1.3rem;
                margin-bottom: 1.2rem;
                display: flex;
                gap: 1.2rem;
                align-items: flex-start;
            }

            .q-num-badge {
                width: 32px;
                height: 32px;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.1);
                display: flex;
                align-items: center;
                justify-content: center;
                font-weight: 700;
                color: var(--adj-text-muted, #fed7aa);
                flex-shrink: 0;
            }

            .q-content {
                flex-grow: 1;
            }

            .question-sentence {
                font-size: 1.25rem;
                font-weight: 600;
                line-height: 1.6;
                margin-bottom: 0.6rem;
                color: #FFFFFF;
            }

            .adj-select {
                background: var(--adj-surface-input, #1C0B03);
                border: 2px solid var(--adj-border, #6E3311);
                color: #fff;
                padding: 0.4rem 0.8rem;
                border-radius: 8px;
                font-size: 1.15rem;
                font-weight: 700;
                cursor: pointer;
                outline: none;
                transition: all 0.2s;
            }

            .adj-select.correct {
                border-color: #10b981;
                background: rgba(16, 185, 129, 0.2);
                color: #34d399;
            }

            .adj-select.wrong {
                border-color: #ef4444;
                background: rgba(239, 68, 68, 0.2);
                color: #fca5a5;
            }

            .feedback-msg {
                padding: 0.75rem 1rem;
                border-radius: 8px;
                font-size: 1.02rem;
                line-height: 1.45;
                margin-top: 0.5rem;
                display: flex;
                align-items: center;
                gap: 0.5rem;
            }

            .feedback-msg.correct {
                background: rgba(16, 185, 129, 0.15);
                border-left: 4px solid #10b981;
                color: #34d399;
            }

            .feedback-msg.wrong {
                background: rgba(239, 68, 68, 0.15);
                border-left: 4px solid #ef4444;
                color: #fca5a5;
            }

            .summary-success {
                background: rgba(16, 185, 129, 0.2);
                border: 1px solid #10b981;
                color: #34d399;
                padding: 1rem;
                border-radius: 12px;
                text-align: center;
                font-size: 1.15rem;
            }

            .summary-progress {
                text-align: center;
                color: var(--adj-text-muted, #fed7aa);
                font-size: 1.05rem;
            }

            .next-set-btn, .next-task-btn {
                background: var(--adj-primary, #ea580c);
                border: none;
                color: #fff;
                padding: 0.85rem 1.8rem;
                border-radius: 10px;
                font-size: 1.1rem;
                font-weight: 700;
                cursor: pointer;
                box-shadow: 0 4px 14px rgba(234, 88, 12, 0.35);
                transition: all 0.2s;
            }

            .next-set-btn:hover, .next-task-btn:hover {
                background: var(--adj-primary-hover, #f97316);
                transform: translateY(-1px);
            }

            /* Puzzle / Sætningsbygger styles */
            .puzzle-pills-row {
                display: flex;
                gap: 0.5rem;
                margin-bottom: 0.9rem;
            }

            .puzzle-pill {
                width: 34px;
                height: 34px;
                border-radius: 50%;
                background: var(--adj-surface-input, #1C0B03);
                border: 1px solid var(--adj-border, #6E3311);
                color: var(--adj-text-muted, #fed7aa);
                font-weight: 700;
                cursor: pointer;
                transition: all 0.2s;
            }

            .puzzle-pill.active {
                background: var(--adj-primary, #ea580c);
                color: #fff;
                border-color: var(--adj-border-focus, #fb923c);
            }

            .puzzle-meaning-hint {
                font-size: 1.1rem;
                color: #FFFFFF;
                margin: 0.5rem 0;
                display: flex;
                align-items: center;
                gap: 0.5rem;
            }

            .puzzle-rule-reminder {
                font-size: 0.95rem;
                color: var(--adj-text-muted, #fed7aa);
            }

            .puzzle-slots-container {
                display: flex;
                flex-wrap: wrap;
                gap: 0.6rem;
                min-height: 64px;
                padding: 1.1rem;
                background: var(--adj-surface-input, #1C0B03);
                border: 2px dashed var(--adj-border, #6E3311);
                border-radius: 14px;
                margin-bottom: 1.5rem;
                align-items: center;
            }

            .puzzle-placeholder-text {
                color: var(--adj-text-muted, #fed7aa);
                opacity: 0.7;
                font-style: italic;
                font-size: 1.05rem;
            }

            .puzzle-slot.filled {
                background: var(--adj-primary, #ea580c);
                color: #fff;
                padding: 0.55rem 1rem;
                border-radius: 8px;
                font-size: 1.15rem;
                font-weight: 600;
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                gap: 0.4rem;
                box-shadow: 0 2px 8px rgba(234, 88, 12, 0.35);
                transition: all 0.2s;
            }

            .puzzle-slot.filled:hover {
                background: var(--adj-primary-hover, #f97316);
            }

            .slot-remove {
                font-size: 0.8rem;
                opacity: 0.7;
            }

            .puzzle-words-bank {
                display: flex;
                flex-wrap: wrap;
                gap: 0.6rem;
                margin-bottom: 1.5rem;
            }

            .puzzle-word-btn {
                background: var(--adj-surface, #341808);
                border: 1px solid var(--adj-border, #6E3311);
                color: #fff;
                padding: 0.55rem 1.1rem;
                border-radius: 8px;
                font-size: 1.15rem;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.2s;
            }

            .puzzle-word-btn:hover:not(:disabled) {
                background: var(--adj-surface-hover, #48230D);
                border-color: var(--adj-border-focus, #fb923c);
                transform: translateY(-1px);
            }

            .puzzle-word-btn.placed {
                opacity: 0.3;
                cursor: not-allowed;
            }

            .puzzle-feedback-area {
                margin-top: 1.2rem;
                text-align: center;
            }

            .puzzle-action-row {
                display: flex;
                gap: 1rem;
                justify-content: center;
                align-items: center;
                margin-top: 1rem;
            }

            .listen-btn-small {
                background: var(--adj-surface, #341808);
                border: 1px solid var(--adj-border, #6E3311);
                color: #fff;
                padding: 0.65rem 1.4rem;
                border-radius: 8px;
                font-size: 1.05rem;
                cursor: pointer;
                font-weight: 600;
                display: inline-flex;
                align-items: center;
                gap: 0.4rem;
            }

            .retry-task-btn {
                background: var(--adj-surface, #341808);
                border: 1px solid var(--adj-border, #6E3311);
                color: #fff;
                padding: 0.65rem 1.4rem;
                border-radius: 8px;
                font-size: 1.05rem;
                cursor: pointer;
                font-weight: 600;
                display: inline-flex;
                align-items: center;
                gap: 0.4rem;
            }
        `,document.head.appendChild(s)}}export{pe as renderAdjectiveComparisonView};
