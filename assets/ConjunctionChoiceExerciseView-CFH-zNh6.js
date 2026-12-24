import{h as e,i as O}from"./translations-bundle-YTSO-kTR.js";import{c as u}from"./conjunctionData-BwAmgS3q.js";import{b as N}from"./index-CcpUiu8l.js";function J(w,d,l={}){let _="menu";l.subPath&&(l.subPath==="traening1"?_="exercise":l.subPath==="traening2"?_="traening2_menu":(l.subPath.startsWith("traening2/")||l.subPath==="traening3")&&(_="exercise"));let x=l.subPath&&l.subPath.startsWith("traening2")?"traening2":l.subPath==="traening1"?"traening1":l.subPath==="traening3"?"traening3":null,m=0,v=[null,null,null,null,null],g=[],c=null;if(_==="exercise")if(x==="traening1")g=u.traening1[m];else if(x==="traening2"){const i=l.subPath.split("/")[1];u.traening2[i]?(c=u.traening2[i],Array.isArray(c.questions[0])?g=JSON.parse(JSON.stringify(c.questions[m])):g=JSON.parse(JSON.stringify(c.questions))):_="traening2_menu"}else x==="traening3"&&(g=u.traening3);function E(){if(!document.getElementById("conj-choice-styles")){const i=document.createElement("style");i.id="conj-choice-styles",i.textContent=`
                .conj-choice-container { max-width: 800px; margin: 2rem auto; padding: 2.5rem; }
                .conj-choice-header { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 2.5rem; flex-wrap: wrap; gap: 0.5rem; }
                .conj-choice-set-counter { font-weight: bold; color: var(--primary-color); }
                .questions-list { display: flex; flex-direction: column; gap: 0.5rem; }
                .question-wrapper { margin-bottom: 2rem; animation: slideIn 0.3s ease-out; }
                .question-row { display: flex; align-items: center; gap: 0.6rem; font-size: 1.2rem; line-height: 1.4; flex-wrap: wrap; }
                .row-feedback {
                    margin-top: 0.8rem;
                    padding: 0.8rem 1.2rem;
                    border-radius: 12px;
                    font-size: 1rem;
                    animation: fadeIn 0.3s ease;
                    display: flex;
                    align-items: center;
                    gap: 0.8rem;
                }
                .conj-choice-controls { margin-top: 3rem; display: flex; justify-content: space-between; align-items: center; gap: 1rem; }
                
                .conj-illustration { max-width: 100%; border-radius: 12px; margin-bottom: 1rem; }
                .conj-expl-bubble { background: rgba(var(--primary-rgb), 0.1); padding: 1.5rem; border-radius: 12px; margin-bottom: 2rem; border-left: 4px solid var(--primary-color); }
                
                @keyframes slideIn { from { opacity: 0; transform: translateX(-10px); } to { opacity: 1; transform: translateX(0); } }
                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

                @media (max-width: 600px) {
                    .conj-choice-container { margin: 1rem; padding: 1.5rem; }
                    .question-row { font-size: 1.05rem; gap: 0.4rem; }
                    .conj-choice-controls { flex-direction: column; align-items: stretch; }
                    .conj-choice-controls button { width: 100%; }
                }
            `,document.head.appendChild(i)}_==="menu"?C():_==="traening2_menu"?A():_==="exercise"&&P()}function C(){w.innerHTML=`
            <div class="exercise-container premium-card animate-fade-in conj-choice-container">
                <button id="conj-back-btn" class="back-btn" style="margin-bottom: 1.5rem;">
                    <i class="fas fa-arrow-left"></i> ${e("back")}
                </button>
                <div class="conj-choice-header">
                    <h2 style="color: var(--primary-color); margin: 0;">${e("conjunctionChoiceTitle")!=="conjunctionChoiceTitle"?e("conjunctionChoiceTitle"):"Vælg det rigtige ord"}</h2>
                </div>
                <div class="menu-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 1.5rem;">
                    <div class="card" id="btn-t1">
                        <div class="card-icon">🧠</div>
                        <h3 class="card-title">Træning 1</h3>
                        <p class="card-desc">Klassisk træning med og, men, fordi, når, da</p>
                    </div>
                    <div class="card" id="btn-t2">
                        <div class="card-icon">🧩</div>
                        <h3 class="card-title">Træning 2</h3>
                        <p class="card-desc">Parrede bindeord & kognitiv forståelse</p>
                    </div>
                    <div class="card" id="btn-t3">
                        <div class="card-icon">📖</div>
                        <h3 class="card-title">${e("traening3Title")!=="traening3Title"?e("traening3Title"):"Træning 3"}</h3>
                        <p class="card-desc">${e("traening3Desc")!=="traening3Desc"?e("traening3Desc"):"Tekstflow og historier"}</p>
                    </div>
                </div>
            </div>
        `,document.getElementById("conj-back-btn").addEventListener("click",()=>{const i=l.from||"top_konjunktioner";d?d(i,l.fromTab?{tab:l.fromTab}:{}):window.location.hash=`/${O.lang}/${i}`}),document.getElementById("btn-t1").addEventListener("click",()=>{d("conjunction_choice",{subPath:"traening1"})}),document.getElementById("btn-t2").addEventListener("click",()=>{d("conjunction_choice",{subPath:"traening2"})}),document.getElementById("btn-t3").addEventListener("click",()=>{d("conjunction_choice",{subPath:"traening3"})})}function A(){w.innerHTML=`
            <div class="exercise-container premium-card animate-fade-in conj-choice-container">
                <button id="conj-back-btn" class="back-btn" style="margin-bottom: 1.5rem;">
                    <i class="fas fa-arrow-left"></i> Tilbage
                </button>
                <div class="conj-choice-header">
                    <h2 style="color: var(--primary-color); margin: 0;">Træning 2: Parrede bindeord</h2>
                </div>
                <div class="menu-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 1.5rem;">
                    <div class="card" id="btn-da-naar">
                        <div class="card-icon">📅</div>
                        <h3 class="card-title">Da / når</h3>
                        <p class="card-desc">Klassisk Træning 2 (3 sæt)</p>
                    </div>
                    <div class="card" id="btn-fordi-derfor">
                        <div class="card-icon">➡️</div>
                        <h3 class="card-title">Fordi / derfor</h3>
                        <p class="card-desc">Klassisk Træning 2</p>
                    </div>
                    <div class="card" id="btn-selvom-alligevel">
                        <div class="card-icon">🧱</div>
                        <h3 class="card-title">Selvom / alligevel</h3>
                        <p class="card-desc">Klassisk Træning 2</p>
                    </div>
                </div>

                <div style="margin-top: 2.2rem; padding-top: 1.5rem; border-top: 2px dashed rgba(99, 102, 241, 0.25);">
                    <h3 style="margin: 0 0 0.8rem 0; color: #312e81; font-size: 1.15rem;">✨ Nye selvstændige Vrimlebillede-flader (inkl. disse illustrationer + 6 interaktive værksteder)</h3>
                    <div class="menu-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 1rem;">
                        <div class="card" id="btn-vrimmel-da-naar" style="border: 2px solid #0284c7; background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);">
                            <div class="card-icon">📌🔁</div>
                            <h3 class="card-title" style="color: #0369a1;">Da & når (Fuld Flade)</h3>
                            <p class="card-desc" style="color: #075985;">Vrimlebillede + Tegnestiften & cirklen + Fortids-Duellen</p>
                        </div>
                        <div class="card" id="btn-vrimmel-fordi-derfor" style="border: 2px solid #d97706; background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%);">
                            <div class="card-icon">⛽➡️</div>
                            <h3 class="card-title" style="color: #92400e;">Fordi & derfor (Fuld Flade)</h3>
                            <p class="card-desc" style="color: #78350f;">Vrimlebillede + Årsag & virkning + Sætnings-Vendemaskinen</p>
                        </div>
                        <div class="card" id="btn-vrimmel-selvom-alligevel" style="border: 2px solid #dc2626; background: linear-gradient(135deg, #fef2f2 0%, #f5f3ff 100%);">
                            <div class="card-icon">🧱☄️</div>
                            <h3 class="card-title" style="color: #991b1b;">Selvom & alligevel (Fuld Flade)</h3>
                            <p class="card-desc" style="color: #7f1d1d;">Vrimlebillede + Muren & bolden + Sætnings-Transformeren</p>
                        </div>
                    </div>
                </div>
            </div>
        `,document.getElementById("conj-back-btn").addEventListener("click",()=>{d("conjunction_choice")});const i=$=>{d("conjunction_choice",{subPath:`traening2/${$}`})};document.getElementById("btn-da-naar").addEventListener("click",()=>i("da_naar")),document.getElementById("btn-fordi-derfor").addEventListener("click",()=>i("fordi_derfor")),document.getElementById("btn-selvom-alligevel").addEventListener("click",()=>i("selvom_alligevel")),document.getElementById("btn-vrimmel-da-naar").addEventListener("click",()=>d("konjunktioner_da_naar")),document.getElementById("btn-vrimmel-fordi-derfor").addEventListener("click",()=>d("konjunktioner_fordi_derfor")),document.getElementById("btn-vrimmel-selvom-alligevel").addEventListener("click",()=>d("konjunktioner_selvom_alligevel"))}function P(){const i=x==="traening1",$=x==="traening2",y=x==="traening3",k=l.subPath&&l.subPath.split("/")[1],S=y?e("traening3Title")!=="traening3Title"?e("traening3Title"):"Træning 3: Tekstflow":i?"Træning 1: Bindeord":e(`t2_${k}_title`).startsWith("t2_")?c.title:e(`t2_${k}_title`),j=i?u.traening1.length:y?u.traening3.length:$&&c&&Array.isArray(c.questions[0])?c.questions.length:1;let T="";c&&c.illustration?T=`
                <div style="text-align: center;">
                    <img src="${N}${c.illustration}" class="conj-illustration" alt="${S}" />
                    <div class="conj-expl-bubble">${e(`t2_${k}_explanation`).startsWith("t2_")?c.explanation:e(`t2_${k}_explanation`)}</div>
                </div>
            `:(i||y)&&(T=`
                <div class="flow-accordion-container" style="margin-bottom: 20px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 10px;">
                    <button id="toggle-flow-btn" style="width: 100%; display: flex; justify-content: space-between; align-items: center; padding: 10px; border: none; background: transparent; cursor: pointer; font-weight: bold; font-size: 1.1rem; color: #334155;">
                        <span>🚥 ${e("flow_title")!=="flow_title"?e("flow_title"):"Tekstens Trafik"}</span>
                        <i class="fas fa-chevron-down" id="flow-chevron" style="transition: transform 0.3s;"></i>
                    </button>
                    <div id="flow-content" style="display: none; padding-top: 15px;">
                        <p style="text-align: center; color: #64748b; margin-bottom: 20px; font-size: 0.95rem;">${e("flow_desc")!=="flow_desc"?e("flow_desc"):"Hvordan bindeord styrer flowet og retningen, når vi læser."}</p>
                        
                        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px;">
                            <!-- DA -->
                            <div style="background: white; padding: 12px; border-radius: 10px; text-align: center; border-bottom: 4px solid #ef4444; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
                                <span style="font-size: 2rem; display: block; margin-bottom: 8px;">📍</span>
                                <h4 style="margin: 0; color: #ef4444; font-size: 1.1rem;">${e("flow_da_word")!=="flow_da_word"?e("flow_da_word"):"Da"}</h4>
                                <div style="font-size: 0.75rem; font-weight: bold; color: #ef4444; text-transform: uppercase; margin-bottom: 6px;">${e("flow_da_role")!=="flow_da_role"?e("flow_da_role"):"Tegnestiften"}</div>
                                <p style="margin: 0; font-size: 0.8rem; color: #475569; line-height: 1.3;">${e("flow_da_desc")!=="flow_da_desc"?e("flow_da_desc"):"Et fast punkt på kortet."}</p>
                            </div>
                            <!-- NAAR -->
                            <div style="background: white; padding: 12px; border-radius: 10px; text-align: center; border-bottom: 4px solid #10b981; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
                                <span style="font-size: 2rem; display: block; margin-bottom: 8px;">🔁</span>
                                <h4 style="margin: 0; color: #10b981; font-size: 1.1rem;">${e("flow_naar_word")!=="flow_naar_word"?e("flow_naar_word"):"Når"}</h4>
                                <div style="font-size: 0.75rem; font-weight: bold; color: #10b981; text-transform: uppercase; margin-bottom: 6px;">${e("flow_naar_role")!=="flow_naar_role"?e("flow_naar_role"):"Rundkørslen"}</div>
                                <p style="margin: 0; font-size: 0.8rem; color: #475569; line-height: 1.3;">${e("flow_naar_desc")!=="flow_naar_desc"?e("flow_naar_desc"):"Noget der sker igen og igen."}</p>
                            </div>
                            <!-- FORDI -->
                            <div style="background: white; padding: 12px; border-radius: 10px; text-align: center; border-bottom: 4px solid #f59e0b; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
                                <span style="font-size: 2rem; display: block; margin-bottom: 8px;">⛽</span>
                                <h4 style="margin: 0; color: #f59e0b; font-size: 1.1rem;">${e("flow_fordi_word")!=="flow_fordi_word"?e("flow_fordi_word"):"Fordi"}</h4>
                                <div style="font-size: 0.75rem; font-weight: bold; color: #f59e0b; text-transform: uppercase; margin-bottom: 6px;">${e("flow_fordi_role")!=="flow_fordi_role"?e("flow_fordi_role"):"Motoren"}</div>
                                <p style="margin: 0; font-size: 0.8rem; color: #475569; line-height: 1.3;">${e("flow_fordi_desc")!=="flow_fordi_desc"?e("flow_fordi_desc"):"Viser hvorfor vi bevæger os."}</p>
                            </div>
                            <!-- DERFOR -->
                            <div style="background: white; padding: 12px; border-radius: 10px; text-align: center; border-bottom: 4px solid #8b5cf6; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
                                <span style="font-size: 2rem; display: block; margin-bottom: 8px;">➡️</span>
                                <h4 style="margin: 0; color: #8b5cf6; font-size: 1.1rem;">${e("flow_derfor_word")!=="flow_derfor_word"?e("flow_derfor_word"):"Derfor"}</h4>
                                <div style="font-size: 0.75rem; font-weight: bold; color: #8b5cf6; text-transform: uppercase; margin-bottom: 6px;">${e("flow_derfor_role")!=="flow_derfor_role"?e("flow_derfor_role"):"Pilen fremad"}</div>
                                <p style="margin: 0; font-size: 0.8rem; color: #475569; line-height: 1.3;">${e("flow_derfor_desc")!=="flow_derfor_desc"?e("flow_derfor_desc"):"Fører frem mod resultatet."}</p>
                            </div>
                            <!-- OG/SAMT -->
                            <div style="background: white; padding: 12px; border-radius: 10px; text-align: center; border-bottom: 4px solid #14b8a6; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
                                <span style="font-size: 2rem; display: block; margin-bottom: 8px;">🛣️</span>
                                <h4 style="margin: 0; color: #14b8a6; font-size: 1.1rem;">${e("flow_og_word")!=="flow_og_word"?e("flow_og_word"):"Og / Samt"}</h4>
                                <div style="font-size: 0.75rem; font-weight: bold; color: #14b8a6; text-transform: uppercase; margin-bottom: 6px;">${e("flow_og_role")!=="flow_og_role"?e("flow_og_role"):"Den lige vej"}</div>
                                <p style="margin: 0; font-size: 0.8rem; color: #475569; line-height: 1.3;">${e("flow_og_desc")!=="flow_og_desc"?e("flow_og_desc"):"Vejen fortsætter bare ligeud."}</p>
                            </div>
                            <!-- MEN -->
                            <div style="background: white; padding: 12px; border-radius: 10px; text-align: center; border-bottom: 4px solid #ec4899; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
                                <span style="font-size: 2rem; display: block; margin-bottom: 8px;">↩️</span>
                                <h4 style="margin: 0; color: #ec4899; font-size: 1.1rem;">${e("flow_men_word")!=="flow_men_word"?e("flow_men_word"):"Men"}</h4>
                                <div style="font-size: 0.75rem; font-weight: bold; color: #ec4899; text-transform: uppercase; margin-bottom: 6px;">${e("flow_men_role")!=="flow_men_role"?e("flow_men_role"):"Skarpt sving"}</div>
                                <p style="margin: 0; font-size: 0.8rem; color: #475569; line-height: 1.3;">${e("flow_men_desc")!=="flow_men_desc"?e("flow_men_desc"):"Retningen skifter pludseligt."}</p>
                            </div>
                            <!-- SELVOM -->
                            <div style="background: white; padding: 12px; border-radius: 10px; text-align: center; border-bottom: 4px solid #64748b; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
                                <span style="font-size: 2rem; display: block; margin-bottom: 8px;">🚧</span>
                                <h4 style="margin: 0; color: #64748b; font-size: 1.1rem;">${e("flow_selvom_word")!=="flow_selvom_word"?e("flow_selvom_word"):"Selvom"}</h4>
                                <div style="font-size: 0.75rem; font-weight: bold; color: #64748b; text-transform: uppercase; margin-bottom: 6px;">${e("flow_selvom_role")!=="flow_selvom_role"?e("flow_selvom_role"):"Vejspærring"}</div>
                                <p style="margin: 0; font-size: 0.8rem; color: #475569; line-height: 1.3;">${e("flow_selvom_desc")!=="flow_selvom_desc"?e("flow_selvom_desc"):"En mur på vejen."}</p>
                            </div>
                            <!-- ALLIGEVEL -->
                            <div style="background: white; padding: 12px; border-radius: 10px; text-align: center; border-bottom: 4px solid #0ea5e9; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
                                <span style="font-size: 2rem; display: block; margin-bottom: 8px;">☄️</span>
                                <h4 style="margin: 0; color: #0ea5e9; font-size: 1.1rem;">${e("flow_alligevel_word")!=="flow_alligevel_word"?e("flow_alligevel_word"):"Alligevel"}</h4>
                                <div style="font-size: 0.75rem; font-weight: bold; color: #0ea5e9; text-transform: uppercase; margin-bottom: 6px;">${e("flow_alligevel_role")!=="flow_alligevel_role"?e("flow_alligevel_role"):"Gennembrud"}</div>
                                <p style="margin: 0; font-size: 0.8rem; color: #475569; line-height: 1.3;">${e("flow_alligevel_desc")!=="flow_alligevel_desc"?e("flow_alligevel_desc"):"Vi kører igennem muren."}</p>
                            </div>
                        </div>
                        
                        <div style="margin-top: 20px; padding: 15px; background: white; border-radius: 10px; border-left: 4px solid #3b82f6; font-size: 0.95rem; color: #334155; line-height: 1.6; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
                            ${e("flow_story")!=="flow_story"?e("flow_story"):""}
                        </div>
                    </div>
                </div>
            `),w.innerHTML=`
            <div class="exercise-container premium-card animate-fade-in conj-choice-container">
                <button id="conj-back-btn" class="back-btn" style="margin-bottom: 1.5rem;">
                    <i class="fas fa-arrow-left"></i> Tilbage
                </button>
                
                <div class="conj-choice-header">
                    <h2 style="color: var(--primary-color); margin: 0;">${S}</h2>
                    ${j>1?`<span class="conj-choice-set-counter">Sæt ${m+1} af ${j}</span>`:""}
                </div>
                
                ${T}
  
                <div class="questions-list grammatik-text-container" style="display: flex; flex-direction: column; gap: 1.5rem;">
                    ${y?M():g.map((t,o)=>{const r=m*5+o,s=Array.isArray(t.sentence)?t.sentence:t.sentence.split("____"),a=v[o]===!0,b=v[o]===!1,n=a?"correct":b?"wrong":"";let p="";if(v[o]!==null)if(a)p="✓ "+(i?e(`conj_${r}_feedback`)||t.feedback:e(`t2_${k}_${r}_feedback`)||t.feedback),(p.includes("conj_")||p.includes("t2_"))&&(p="✓ "+t.feedback);else{const f=t.selectedValue?t.selectedValue.replace(/[^a-zA-ZæøåÆØÅ]/g,""):"",h=i?e(`conj_${r}_hint_${f}`):e(`t2_${k}_${r}_hint_${f}`);p="⚠ "+((h&&!h.startsWith("conj_")&&!h.startsWith("t2_")?h:t.hints[t.selectedValue])||"Prøv igen. Tænk på forbindelsen mellem sætningerne.")}return`
                            <div class="question-wrapper">
                                <div class="question-row" style="font-size: 1.3rem; line-height: 1.8;">
                                    <span>${s[0]}</span>
                                    <span class="select-wrapper">
                                        <select class="grammatik-select ${n}" data-index="${o}" ${a?"disabled":""}>
                                            <option value="">...</option>
                                            ${t.options.map(f=>`<option value="${f}" ${t.selectedValue===f?"selected":""}>${f}</option>`).join("")}
                                        </select>
                                    </span>
                                    <span>${s[1]||""}</span>
                                </div>
                                ${v[o]!==null?`
                                    <div class="row-feedback" style="background: ${a?"rgba(76, 175, 80, 0.1)":"rgba(244, 67, 54, 0.1)"}; border: 1px solid ${a?"#4CAF50":"#F44336"}; color: ${a?"#81C784":"#E57373"};">
                                        <span>${p}</span>
                                    </div>
                                `:""}
                            </div>
                        `}).join("")}
                </div>
  
                <div class="conj-choice-controls">
                    ${(i||$||y)&&m<j-1?`
                        <button id="next-set-btn" class="secondary-button" style="display: none; padding: 0.8rem 2rem; border-radius: 50px;">
                            Næste historie <i class="fas fa-arrow-right"></i>
                        </button>
                    `:`
                        <div id="final-success" style="display: none; color: #4CAF50; font-weight: bold; text-align: center; font-size: 1.2rem; background: rgba(76, 175, 80, 0.1); padding: 1rem; border-radius: 12px; width: 100%;">
                            <i class="fas fa-star"></i> Alle rigtige!
                        </div>
                    `}
                </div>
            </div>
        `;function M(){const t=u.traening3[m],o=t.text.split(/(\[blank_\d+\])/);let r='<div class="question-wrapper"><div class="question-row" style="font-size: 1.3rem; line-height: 1.8; display: block;">';return o.forEach(s=>{const a=s.match(/\[blank_(\d+)\]/);if(a){const b=a[1],n=t.blanks[b],p=n.selectedValue||"",f=p===n.answer;r+=`
                        <span class="select-wrapper">
                            <select class="grammatik-select t3-select ${f?"correct":p!==""&&!f?"wrong":""}" data-blank="${b}" ${f?"disabled":""}>
                                <option value="">...</option>
                                ${n.options.map(L=>`<option value="${L}" ${p===L?"selected":""}>${L}</option>`).join("")}
                            </select>
                        </span>
                    `}else r+=`<span>${s}</span>`}),r+="</div></div>",r+='<div id="t3-feedback-area" class="row-feedback" style="display: none; font-size: 1.1rem; line-height: 1.5; margin-top: 1.5rem;"></div>',r}document.getElementById("conj-back-btn").addEventListener("click",()=>{if(l&&l.from){d(l.from,l.fromTab?{tab:l.fromTab}:{});return}i||y?d("conjunction_choice"):d("conjunction_choice",{subPath:"traening2"})});const I=w.querySelector("#toggle-flow-btn");I&&I.addEventListener("click",()=>{const t=w.querySelector("#flow-content"),o=w.querySelector("#flow-chevron");t.style.display==="none"?(t.style.display="block",o.style.transform="rotate(180deg)"):(t.style.display="none",o.style.transform="rotate(0deg)")}),w.querySelectorAll(".grammatik-select:not(.t3-select)").forEach((t,o)=>{t.addEventListener("change",()=>{const r=t.value;if(r==="")v[o]=null,g[o].selectedValue=void 0;else{const s=g[o].correct;v[o]=r.toLowerCase()===s.toLowerCase(),g[o].selectedValue=r}E()})}),w.querySelectorAll(".t3-select").forEach(t=>{const o=t.dataset.blank,r=u.traening3[m];r.blanks[o].selectedValue,r.blanks[o].answer,t.addEventListener("change",()=>{const s=t.value,a=r.blanks[o];a.selectedValue=s;const b=s===a.answer,n=document.getElementById("t3-feedback-area");if(s&&!b){const p=a.feedback[s],f=`traening3_${r.id}_${o}_${s}`,h=e(f),z=h&&h!==f?h:p;n.innerHTML=`⚠ ${z}`,n.style.display="block",n.style.background="rgba(244, 67, 54, 0.1)",n.style.border="1px solid #F44336",n.style.color="#E57373"}else b?(n.innerHTML="✓ Rigtigt!",n.style.display="block",n.style.background="rgba(76, 175, 80, 0.1)",n.style.border="1px solid #4CAF50",n.style.color="#81C784",setTimeout(()=>{n.innerHTML==="✓ Rigtigt!"&&(n.style.display="none")},1500)):n.style.display="none";s===""?t.classList.remove("correct","wrong"):b?(t.classList.add("correct"),t.classList.remove("wrong"),t.disabled=!0):(t.classList.add("wrong"),t.classList.remove("correct")),V()})});function V(){let t=!1;if(y){const s=u.traening3[m],a=Object.keys(s.blanks).length;let b=0;for(let n=0;n<a;n++)s.blanks[n].selectedValue===s.blanks[n].answer&&b++;t=b===a}else t=v.length===g.length&&v.every(s=>s===!0);const o=document.getElementById("next-set-btn"),r=document.getElementById("final-success");o&&(o.style.display=t?"block":"none"),r&&t&&m===j-1&&(r.style.display="block")}V();const B=document.getElementById("next-set-btn");B&&B.addEventListener("click",()=>{m++,v=[null,null,null,null,null],y?g=u.traening3:i?g=u.traening1[m]:$&&(g=JSON.parse(JSON.stringify(c.questions[m]))),E()})}E()}export{J as initConjunctionChoiceExerciseView};
