import{g as _e,S as $e,h as xe,R as n,K as q}from"./translations-bundle-fVTytiEd.js";import{injectSkrivehjaelpStyles as je}from"./SkrivehjaelpView-pTWR5u4b.js";import{e as we,g as Se,b as re,O as k,r as Ie,c as S,a as Ce,s as Ke,d as oe}from"./ordstillingColorCodes-CcMFyIZi.js";const le='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',qe='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',Ee='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>',de='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',Ae='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>',ce='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>',Te='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="5" rx="1"/><rect x="14" y="16" width="7" height="5" rx="1"/><path d="M6.5 8v4a2 2 0 0 0 2 2h7a2 2 0 0 1 2 2"/></svg>',pe='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',Ve='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"/><line x1="8" y1="12" x2="16" y2="12"/></svg>';function s(g){return(g||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function he(g){if(!g||!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(g);u.lang="da-DK",u.rate=.92,window.speechSynthesis.speak(u)}function Be(g,u,a,v){const r=()=>{u.textContent=v,setTimeout(()=>{u.innerHTML=a},2e3)};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(g).then(r).catch(r);else{const o=document.createElement("textarea");o.value=g,o.style.position="fixed",o.style.opacity="0",document.body.appendChild(o),o.select();try{document.execCommand("copy")}catch{}document.body.removeChild(o),r()}}const A={beskriv:{id:"beskriv",labelKey:"genre_beskriv_label",promptTipKey:"genre_beskriv_tip",starts:{sted:{labelKey:"cat_overblik",mode:"inversion",options:["På billedet","I forgrunden","I baggrunden","Til venstre","Til højre","I midten"]},person:{labelKey:"cat_personer",mode:"normal",options:["Nogle børn","Drengene","Pigerne","De","En dreng","Billedet"]},sammenhaeng:{labelKey:"cat_sammenhaeng",mode:"inversion",options:["Samtidig","Desuden","Her","Bagved"]},at_clause:{labelKey:"cat_stemning",mode:"at_clause",options:["Det ser ud til, at","Jeg kan se, at","Jeg tror, at","Det virker som om, at"]},kan_lide:{labelKey:"cat_kan_lide",mode:"kan_lide",options:["Børnene","De","Drengene"]}},verbs:["ser","er","spiller","dyrker","sidder","står","viser","laver"],kanLideInfinitives:["lide at spille","lide at dyrke sport","lide at være sammen","lide at konkurrere","lide at hygge sig"],atSubjects:["de","børnene","drengene","stemningen","det"],atVerbs:["er","har","hygger sig","koncentrerer sig","glæder sig"],invertedSubjects:["jeg","man","der","nogle børn","de"],objects:["nogle børn, der spiller fodbold","nogle børn, der spiller computerspil","en flok unge i en stue","forældre, der hepper på sidelinjen","glade og meget koncentrerede","sammen på en grøn fodboldbane","foran en stor skærm"],extensionsConj:[{label:"Ingen udvidelse",text:""},{label:", og de ser meget glade ud",text:", og de ser meget glade ud"},{label:", mens andre kigger på",text:", mens andre kigger på"},{label:", fordi de har det sjovt sammen",text:", fordi de har det sjovt sammen"},{label:", selvom det ser lidt hektisk ud",text:", selvom det ser lidt hektisk ud"}],extensionsRel:[{label:", som smiler og jubler",text:", som smiler og jubler"},{label:", der løber efter bolden",text:", der løber efter bolden"},{label:", som sidder tæt sammen",text:", som sidder tæt sammen"},{label:", der foregår i fritiden",text:", der foregår i fritiden"}]},mening:{id:"mening",labelKey:"genre_mening_label",promptTipKey:"genre_mening_tip",starts:{at_clause:{labelKey:"cat_min_mening",mode:"at_clause",options:["Jeg synes, at","Jeg mener, at","Jeg tror, at","Det er en god idé, at","Det er vigtigt, at"]},person:{labelKey:"cat_generelt",mode:"normal",options:["Man","Børn og unge","Forældre","Mange familier","Det"]},sammenhaeng:{labelKey:"cat_argument",mode:"inversion",options:["På den ene side","På den anden side","Derfor","Alligevel","Samtidig","Alt i alt"]},sted:{labelKey:"cat_kontekst",mode:"inversion",options:["I fritiden","I Danmark","I skolen","Derhjemme","I en forening"]},tid:{labelKey:"cat_tid_idag",mode:"inversion",options:["I dag","I hverdagen","Ofte","Nogle gange"]},kan_lide:{labelKey:"cat_kan_lide",mode:"kan_lide",options:["Mange børn","De fleste unge","Jeg","Man"]}},verbs:["giver","er","lærer","har brug for","skal","kan","skaber"],kanLideInfinitives:["lide at dyrke sport","lide at spille computerspil","lide at være sammen med venner","lide at slappe af","lide at bevæge sig"],atSubjects:["børn","unge","man","forældre","det"],atVerbs:["har brug for","får","skal have","lærer meget af","er vigtigt med","er en god idé med"],invertedSubjects:["det","man","børn","jeg","forældre"],objects:["en god balance mellem sport og skærm","energi og godt helbred","stærke venskaber og samarbejde","for meget tid foran skærmen","faste rammer i hverdagen","både bevægelse og afslapning"],extensionsConj:[{label:"Ingen udvidelse",text:""},{label:", fordi det er sundt for kroppen",text:", fordi det er sundt for kroppen"},{label:", fordi man lærer at samarbejde",text:", fordi man lærer at samarbejde"},{label:", men det må ikke tage al tiden",text:", men det må ikke tage al tiden"},{label:", selvom det også kan være socialt",text:", selvom det også kan være socialt"},{label:", så børnene også får frisk luft",text:", så børnene også får frisk luft"}],extensionsRel:[{label:", som styrker fællesskabet",text:", som styrker fællesskabet"},{label:", der giver gode vaner",text:", der giver gode vaner"},{label:", som hjælper dem senere i livet",text:", som hjælper dem senere i livet"},{label:", der kan være svært at styre",text:", der kan være svært at styre"}]},erfaring:{id:"erfaring",labelKey:"genre_erfaring_label",promptTipKey:"genre_erfaring_tip",starts:{person:{labelKey:"cat_person",mode:"normal",options:["Jeg","Mine børn","Vi","Min søn","Min datter","Min familie"]},tid:{labelKey:"cat_tid_barn",mode:"inversion",options:["Da jeg var barn","I min fritid","I weekenden","Før i tiden","Nu om dage","Hver uge"]},sted:{labelKey:"cat_sted",mode:"inversion",options:["I mit hjemland","I Danmark","Udenfor","Derhjemme","I en sportsklub"]},sammenhaeng:{labelKey:"cat_sammenhaeng",mode:"inversion",options:["Derfor","Bagefter","Ofte","Heldigvis","Desuden"]},at_clause:{labelKey:"cat_erfaring_minde",mode:"at_clause",options:["Jeg husker, at","Jeg oplever, at","Jeg synes, at","Jeg håber, at"]},kan_lide:{labelKey:"cat_kan_lide",mode:"kan_lide",options:["Jeg","Mine børn","Vi"]}},verbs:["spillede","lavede","gik til","var","har","spiller","dyrker","bruger"],kanLideInfinitives:["lide at spille fodbold","lide at lege udenfor","lide at svømme","lide at cykle","lide at spille spil"],atSubjects:["vi","jeg","mine børn","det","mine venner og jeg"],atVerbs:["altid var","spillede","hyggede os","havde det sjovt","lærte meget"],invertedSubjects:["jeg","vi","mine børn","min familie"],objects:["fodbold med mine venner","svømning to gange om ugen","meget tid udenfor i gården","computerspil i weekenden","forskellige fritidsaktiviteter","gode minder fra min barndom"],extensionsConj:[{label:"Ingen udvidelse",text:""},{label:", fordi det var rigtig sjovt",text:", fordi det var rigtig sjovt"},{label:", når vi havde fri fra skole",text:", når vi havde fri fra skole"},{label:", men i dag har vi mere travlt",text:", men i dag har vi mere travlt"},{label:", og vi lærte mange nye mennesker at kende",text:", og vi lærte mange nye mennesker at kende"}],extensionsRel:[{label:", som jeg stadig husker tydeligt",text:", som jeg stadig husker tydeligt"},{label:", der gav mig mange gode venner",text:", der gav mig mange gode venner"},{label:", som ligger tæt på hvor vi bor",text:", som ligger tæt på hvor vi bor"}]}},N=[{id:"v2",titleKey:"rev_q1_title",textKey:"rev_q1_text"},{id:"reason",titleKey:"rev_q2_title",textKey:"rev_q2_text"},{id:"nuance",titleKey:"rev_q3_title",textKey:"rev_q3_text"},{id:"tense",titleKey:"rev_q4_title",textKey:"rev_q4_text"},{id:"speak",titleKey:"rev_q5_title",textKey:"rev_q5_text"}];function Me(g,u,a){const r=g.join(" ").trim().toLowerCase(),o=[];if(g.length===0)return u==="beskriv"?(o.push({title:n("hint_beskriv_1_title",a),text:n("hint_beskriv_1_text",a)}),o.push({title:n("hint_beskriv_2_title",a),text:n("hint_beskriv_2_text",a),link:{label:n("hint_beskriv_2_link",a),route:"ordstilling"}})):u==="mening"?(o.push({title:n("hint_mening_1_title",a),text:n("hint_mening_1_text",a)}),o.push({title:n("hint_mening_2_title",a),text:n("hint_mening_2_text",a),link:{label:n("hint_mening_2_link",a),route:"top_konjunktioner"}})):(o.push({title:n("hint_erfaring_1_title",a),text:n("hint_erfaring_1_text",a),link:{label:n("hint_erfaring_1_link",a),route:"punktet_og_broen"}}),o.push({title:n("hint_erfaring_2_title",a),text:n("hint_erfaring_2_text",a)})),o;/\b(fordi|men|selvom|så)\b/i.test(r)||o.push({title:n("hint_dyn_reason_title",a),text:n("hint_dyn_reason_text",a),link:{label:n("hint_dyn_reason_link",a),route:"top_konjunktioner"}});const I=g.slice(-2);I.length>=2&&I.every(l=>/^jeg\b/i.test(l.trim()))&&o.push({title:n("hint_dyn_jeg_title",a),text:n("hint_dyn_jeg_text",a),link:{label:n("hint_dyn_jeg_link",a),route:"ordstilling"}});const $=/\b(som|der)\b/i.test(r);return g.length>=2&&!$&&o.length<2&&o.push({title:n("hint_dyn_rel_title",a),text:n("hint_dyn_rel_text",a)}),o.length<2&&o.push({title:n("hint_dyn_rhythm_title",a),text:n("hint_dyn_rhythm_text",a)}),o.slice(0,2)}function De(g,u){const a=s(g);return u?u==="v2"?/^(jeg|vi|du|han|hun|de|min|mit|mine|man|børn|nogle|drengene|pigerne|forældre)\b/i.test(g.trim())?a:`<mark class="sh-rev-mark">${a}</mark>`:u==="reason"||u==="nuance"?a.replace(/\b(fordi|men|selvom|derfor|samtidig|alligevel|desuden|på den ene side|på den anden side|og|så|som|der|at)\b/gi,'<mark class="sh-rev-mark">$1</mark>'):u==="speak"?`<mark class="sh-rev-mark-soft">${a}</mark>`:a:a}function ze(g,u){je(),we();const a="lingcog_samtalehjaelp_v1";let v="beskriv",r=[],o=!1,C=null,I={},$=null,l=Se();try{const i=JSON.parse(localStorage.getItem(a)||"{}");Array.isArray(i.sentences)&&(r=i.sentences),i.genreId&&A[i.genreId]&&(v=i.genreId)}catch{}function T(){try{localStorage.setItem(a,JSON.stringify({genreId:v,sentences:r}))}catch{}}let y=Object.keys(A[v].starts)[0],V="conj",t={};function B(i,c){const p=A[i],_=Object.keys(p.starts),j=c&&p.starts[c]?c:_[0];y=j,V="conj",t={start:p.starts[j].options[0],verb:p.verbs[0],invSubj:p.invertedSubjects[0],atSubj:p.atSubjects[0],atVerb:p.atVerbs[0],kanModal:"kan",kanAdv:"godt",kanInf:p.kanLideInfinitives&&p.kanLideInfinitives[0]||"lide at spille",object:p.objects[0],skipStep3:!1,ext:""}}B(v);function M(){const c=A[v].starts[y]?.mode||"normal",p=[];c==="at_clause"?(t.start.trim()&&p.push(t.start.trim()),t.atSubj.trim()&&p.push(t.atSubj.trim()),t.atVerb.trim()&&p.push(t.atVerb.trim()),t.object.trim()&&p.push(t.object.trim())):c==="kan_lide"?(t.start.trim()&&p.push(t.start.trim()),(t.kanModal||"kan").trim()&&p.push((t.kanModal||"kan").trim()),t.kanAdv.trim()&&p.push(t.kanAdv.trim()),t.kanInf.trim()&&p.push(t.kanInf.trim()),t.object.trim()&&p.push(t.object.trim())):(t.start.trim()&&p.push(t.start.trim()),t.verb.trim()&&p.push(t.verb.trim()),c==="inversion"&&t.invSubj.trim()&&p.push(t.invSubj.trim()),!(c==="normal"&&t.skipStep3)&&t.object.trim()&&p.push(t.object.trim()));let _=p.join(" ").replace(/\s+/g," ").trim();if(!_)return"";if(_=_.charAt(0).toUpperCase()+_.slice(1),t.ext.trim()){const j=t.ext.trim();_+=j.startsWith(",")||j.startsWith(".")?j:" "+j}return/[.!?]$/.test(_)||(_+="."),_}const K=document.createElement("div");K.className="view-container skrivehjaelp-container";function b(){K.innerHTML="";const i=_e()||"da",c=$e(i)?' dir="rtl"':"",p=document.createElement("div");p.className="top-bar";const _=document.createElement("button");_.className="back-btn",_.textContent="← "+(xe("back")||"Tilbage"),_.onclick=()=>{"speechSynthesis"in window&&window.speechSynthesis.cancel(),u("samtale_traening")},p.appendChild(_),K.appendChild(p);const j=document.createElement("div");j.className="sh-header",j.innerHTML=`
            <h1${c}>${s(n("page_title",i))}</h1>
            <p${c}>${s(n("page_subtitle",i))}</p>
        `,K.appendChild(j);const m=A[v],w=m.starts[y]?.mode||"normal",O=w==="inversion",L=w==="at_clause",R=w==="kan_lide",be=r.join(" ").trim().split(/\s+/).filter(Boolean).length,ue=Me(r,v,i),ve=N.filter(e=>I[e.id]).length,f=document.createElement("div");f.className="sh-card",f.innerHTML=`
            <div class="sh-card-head">
                <h2 class="sh-card-title"${c}>${qe}<span>${s(n("doc_title",i))}</span></h2>
                <span class="sh-meta-pill"${c}>${r.length} ${s(r.length===1?n("meta_sent_one",i):n("meta_sent_many",i))} · ${be} ${s(n("meta_words",i))}</span>
            </div>
            <div class="sh-doc-surface" id="sh-doc-surface" dir="ltr">
                ${r.length===0?`<span class="sh-doc-empty"${c}>${s(n("doc_empty",i))}</span>`:r.map((e,h)=>`<span class="sh-doc-sentence" data-edit-idx="${h}" title="${s(n("doc_edit_title",i))}">${De(e,o?C:null)}</span>`).join(" ")}
            </div>
            ${$!==null&&r[$]!==void 0?`
                <div class="sh-inline-edit-row">
                    <input type="text" class="sh-custom-input" id="sh-inline-edit-inp" dir="ltr" value="${s(r[$])}" style="flex:1; min-width:220px;" />
                    <button type="button" class="sh-btn-primary" id="sh-inline-save-btn" style="padding:0.42rem 0.85rem; font-size:0.8rem;">${s(n("btn_save",i))}</button>
                    <button type="button" class="sh-btn-ghost" id="sh-inline-del-btn" style="padding:0.4rem 0.75rem; font-size:0.78rem;">${ce}<span>${s(n("btn_remove",i))}</span></button>
                    <button type="button" class="sh-btn-ghost" id="sh-inline-cancel-btn" style="padding:0.4rem 0.75rem; font-size:0.78rem;">${s(n("btn_cancel",i))}</button>
                </div>
            `:""}
            ${o?`
                <div class="sh-review-panel" id="sh-review-panel"${c}>
                    <div class="sh-review-head">
                        <div>
                            <div style="font-size:0.9rem; font-weight:800; color:#f1f5f9;">${s(n("rev_title",i))}</div>
                            <div style="font-size:0.78rem; color:#94a3b8;">${s(n("rev_subtitle",i))}</div>
                        </div>
                        <span class="sh-meta-pill">${ve} / ${N.length} ${s(n("rev_checked_of",i))}</span>
                    </div>
                    ${N.map(e=>{const h=!!I[e.id],x=C===e.id;return`
                            <div class="sh-review-item ${x?"focused":""} ${h?"checked":""}" data-rev-focus="${e.id}">
                                <div>
                                    <div style="font-size:0.84rem; font-weight:800; color:${x?"#7ec4ce":"#f1f5f9"}; margin-bottom:0.2rem;">${s(n(e.titleKey,i))}</div>
                                    <div style="font-size:0.82rem; color:#cbd5e1; line-height:1.45;">${s(n(e.textKey,i))}</div>
                                </div>
                                <button type="button" class="sh-review-check-btn ${h?"done":""}" data-rev-check="${e.id}">
                                    ${pe}<span>${s(h?n("rev_btn_checked",i):n("rev_btn_check",i))}</span>
                                </button>
                            </div>
                        `}).join("")}
                </div>
            `:`
                <div class="sh-hints-grid">
                    ${ue.map(e=>`
                        <div class="sh-hint-box"${c}>
                            <span class="sh-hint-icon">${Ee}</span>
                            <div>
                                <div class="sh-hint-title">${s(e.title)}</div>
                                <div class="sh-hint-text">${s(e.text)}</div>
                                ${e.link?`<button type="button" class="sh-hint-link" data-hint-route="${e.link.route}">${s(e.link.label)}</button>`:""}
                            </div>
                        </div>
                    `).join("")}
                </div>
            `}
            <div class="sh-doc-actions">
                <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
                    <button type="button" class="sh-btn-primary" id="sh-speak-all-btn" ${r.length===0?"disabled":""}>
                        ${le}<span>${s(n("btn_speak_all",i))}</span>
                    </button>
                    <button type="button" class="sh-btn-ghost" id="sh-copy-doc-btn" ${r.length===0?"disabled":""}>
                        ${de}<span>${s(n("btn_copy",i))}</span>
                    </button>
                    <button type="button" class="sh-btn-ghost" id="sh-clear-doc-btn" ${r.length===0?"disabled":""}>
                        ${ce}<span>${s(n("btn_clear",i))}</span>
                    </button>
                </div>
                ${r.length>0?`
                    <button type="button" class="${o?"sh-btn-ghost":"sh-btn-primary"}" id="sh-toggle-review-btn">
                        ${pe}<span>${s(o?n("btn_review_close",i):n("btn_review_open",i))}</span>
                    </button>
                `:""}
            </div>
        `,f.querySelectorAll("[data-edit-idx]").forEach(e=>{e.onclick=()=>{$=parseInt(e.dataset.editIdx,10),b()}}),f.querySelectorAll("[data-hint-route]").forEach(e=>{e.onclick=()=>{const h=e.dataset.hintRoute;h&&typeof u=="function"&&u(h)}});const G=f.querySelector("#sh-inline-save-btn");if(G){const e=()=>{const h=(f.querySelector("#sh-inline-edit-inp")?.value||"").trim();h?r[$]=/[.!?]$/.test(h)?h:h+".":r.splice($,1),$=null,T(),b()};G.onclick=e,f.querySelector("#sh-inline-edit-inp").onkeydown=h=>{h.key==="Enter"&&e()}}const J=f.querySelector("#sh-inline-del-btn");J&&(J.onclick=()=>{r.splice($,1),$=null,r.length===0&&(o=!1),T(),b()});const P=f.querySelector("#sh-inline-cancel-btn");P&&(P.onclick=()=>{$=null,b()});const W=f.querySelector("#sh-speak-all-btn");W&&r.length>0&&(W.onclick=()=>he(r.join(" ")));const z=f.querySelector("#sh-copy-doc-btn");z&&r.length>0&&(z.onclick=()=>Be(r.join(" "),z,`${de}<span>${s(n("btn_copy",i))}</span>`,n("btn_copied",i)));const F=f.querySelector("#sh-clear-doc-btn");F&&(F.onclick=()=>{r=[],o=!1,C=null,I={},$=null,T(),b()});const U=f.querySelector("#sh-toggle-review-btn");U&&(U.onclick=()=>{o=!o,C=o?"v2":null,b()}),f.querySelectorAll("[data-rev-focus]").forEach(e=>{e.onclick=()=>{C=e.dataset.revFocus,b()}}),f.querySelectorAll("[data-rev-check]").forEach(e=>{e.onclick=h=>{h.stopPropagation();const x=e.dataset.revCheck;I[x]=!I[x],C=x,b()}}),K.appendChild(f);const d=document.createElement("div");d.className="sh-card";const Y=M(),me=re({mode:w,startCategory:y,draft:t,enabled:l}),Q=V==="rel"?m.extensionsRel:m.extensionsConj,H=oe(y),ge=l&&H?`border-left: 3px solid ${H.dot};`:"",fe=l?`border-left: 3px solid ${k.verb.dot};`:"",ke={noun:q("col_noun",i),verb:q("col_verb",i),adj:q("col_adj",i),sted:q("col_sted",i),tid:q("col_tid",i),toggleOn:q("col_toggle_on",i),toggleOff:q("col_toggle_off",i)};d.innerHTML=`
            <div class="sh-card-head">
                <h2 class="sh-card-title"${c}>${Te}<span>${s(n("flow_title",i))}</span></h2>
                <label class="sh-topic-picker"${c}>
                    <span class="sh-topic-label">${s(n("genre_label",i))}</span>
                    <select class="sh-topic-select" id="sh-genre-select">
                        ${Object.values(A).map(e=>`
                            <option value="${e.id}" ${e.id===v?"selected":""}>${s(n(e.labelKey,i))}</option>
                        `).join("")}
                    </select>
                </label>
            </div>

            <div${c} style="background:#101419; border:1px solid rgba(76, 155, 166, 0.35); border-left:3px solid #4c9ba6; border-radius:10px; padding:0.7rem 0.95rem; margin-bottom:0.95rem; font-size:0.84rem; color:#cbd5e1; line-height:1.5;">
                ${s(n(m.promptTipKey,i))}
            </div>

            ${Ie(l,ke)}

            <div class="sh-flow-steps">
                <!-- TRIN 1 -->
                <div class="sh-flow-node active-node" style="${ge}">
                    <div class="sh-flow-node-head"${c}>
                        <div>
                            <span class="sh-step-num">1</span>
                            <strong>${s(n("step1_q",i))}</strong>
                        </div>
                        <div style="display:flex; gap:0.35rem; flex-wrap:wrap;">
                            ${Object.entries(m.starts).map(([e,h])=>{const x=oe(e),D=l&&x?`<span class="ord-col-dot" style="background:${x.dot}; margin-right:0.32rem;"></span>`:"";return`
                                    <button type="button" class="sh-chip ${y===e?"petrol-active":""}" data-start-cat="${e}" style="padding:0.28rem 0.65rem; font-size:0.76rem; display:inline-flex; align-items:center;">
                                        ${D}${s(n(h.labelKey,i))}
                                    </button>
                                `}).join("")}
                        </div>
                    </div>
                    <div class="sh-options-wrap" dir="ltr">
                        ${m.starts[y].options.map(e=>`
                            <button type="button" class="sh-chip ${t.start===e?"active":""}" data-pick-start="${e}" style="${S(H,t.start===e,l)}">${e}</button>
                        `).join("")}
                        <input type="text" class="sh-custom-input" id="sh-inp-start" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" value="${m.starts[y].options.includes(t.start)?"":s(t.start)}" placeholder="${s(n("ph_start",i))}" />
                    </div>
                </div>

                <div class="sh-flow-arrow">↓</div>

                <!-- TRIN 2 -->
                <div class="sh-flow-node active-node" style="${fe}">
                    <div class="sh-flow-node-head"${c}>
                        <div style="display:inline-flex; align-items:center; gap:0.35rem;">
                            <span class="sh-step-num">2</span>
                            ${l?`<span class="ord-col-dot" style="background:${k.verb.dot};"></span>`:""}
                            <strong>${s(L?n("step2_at",i):R?n("step2_kan_lide",i):n("step2_normal",i))}</strong>
                        </div>
                        ${O?`<span class="sh-v2-tag">${s(n("tag_v2",i))}</span>`:""}
                        ${L?`<span class="sh-v2-tag">${s(n("tag_at",i))}</span>`:""}
                        ${R?`<span class="sh-v2-tag">${s(n("tag_kan_lide",i))}</span>`:""}
                    </div>
                    ${L?`
                        <div class="sh-options-wrap" dir="ltr" style="margin-bottom:0.55rem;">
                            <span${c} style="font-size:0.78rem; color:${l?k.noun.text:"#7ec4ce"}; font-weight:700; display:inline-flex; align-items:center; gap:0.3rem;">
                                ${l?`<span class="ord-col-dot" style="background:${k.noun.dot};"></span>`:""}${s(n("lbl_at_subj",i))}
                            </span>
                            ${m.atSubjects.map(e=>`
                                <button type="button" class="sh-chip ${t.atSubj===e?"petrol-active":""}" data-pick-atsubj="${e}" style="${S(k.noun,t.atSubj===e,l)}">${e}</button>
                            `).join("")}
                        </div>
                        <div class="sh-options-wrap" dir="ltr">
                            ${m.atVerbs.map(e=>`
                                <button type="button" class="sh-chip ${t.atVerb===e?"active":""}" data-pick-atverb="${e}" style="${S(k.verb,t.atVerb===e,l)}">${e}</button>
                            `).join("")}
                            <input type="text" class="sh-custom-input" id="sh-inp-atverb" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" value="${m.atVerbs.includes(t.atVerb)?"":s(t.atVerb)}" placeholder="${s(n("ph_verb",i))}" />
                        </div>
                    `:R?`
                        <div class="sh-options-wrap" dir="ltr" style="margin-bottom:0.55rem;">
                            <span${c} style="font-size:0.78rem; color:${l?k.verb.text:"#7ec4ce"}; font-weight:700; display:inline-flex; align-items:center; gap:0.3rem;">
                                ${l?`<span class="ord-col-dot" style="background:${k.verb.dot};"></span>`:""}${s(n("lbl_modal",i))}
                            </span>
                            ${["kan","kunne"].map(e=>`
                                <button type="button" class="sh-chip ${t.kanModal===e?"active":""}" data-pick-kanmodal="${e}" style="${S(k.verb,t.kanModal===e,l)}">${e}</button>
                            `).join("")}
                        </div>
                        <div class="sh-options-wrap" dir="ltr" style="margin-bottom:0.55rem;">
                            <span${c} style="font-size:0.78rem; color:${l?"#38bdf8":"#7ec4ce"}; font-weight:700; display:inline-flex; align-items:center; gap:0.3rem;">
                                ${l?'<span class="ord-col-dot" style="background:#38bdf8;"></span>':""}${s(n("lbl_mid_adv",i))}
                            </span>
                            ${["godt","rigtig godt","virkelig godt","ikke","bedst"].map(e=>`
                                <button type="button" class="sh-chip ${t.kanAdv===e?"active":""}" data-pick-kanadv="${e}" style="${S({dot:"#38bdf8",bg:"rgba(56, 189, 248, 0.14)",border:"rgba(56, 189, 248, 0.5)"},t.kanAdv===e,l)}">${e}</button>
                            `).join("")}
                        </div>
                        <div class="sh-options-wrap" dir="ltr">
                            <span${c} style="font-size:0.78rem; color:${l?k.verb.text:"#7ec4ce"}; font-weight:700; display:inline-flex; align-items:center; gap:0.3rem;">
                                ${l?`<span class="ord-col-dot" style="background:${k.verb.dot};"></span>`:""}${s(n("lbl_infinitive",i))}
                            </span>
                            ${(m.kanLideInfinitives||[]).map(e=>`
                                <button type="button" class="sh-chip ${t.kanInf===e?"active":""}" data-pick-kaninf="${e}" style="${S(k.verb,t.kanInf===e,l)}">${e}</button>
                            `).join("")}
                            <input type="text" class="sh-custom-input" id="sh-inp-kaninf" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" value="${(m.kanLideInfinitives||[]).includes(t.kanInf)?"":s(t.kanInf)}" placeholder="lide at ..." />
                        </div>
                    `:`
                        <div class="sh-options-wrap" dir="ltr">
                            ${m.verbs.map(e=>`
                                <button type="button" class="sh-chip ${t.verb===e?"active":""}" data-pick-verb="${e}" style="${S(k.verb,t.verb===e,l)}">${e}</button>
                            `).join("")}
                            <input type="text" class="sh-custom-input" id="sh-inp-verb" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" value="${m.verbs.includes(t.verb)?"":s(t.verb)}" placeholder="${s(n("ph_verb",i))}" />
                        </div>
                    `}
                </div>

                <div class="sh-flow-arrow">↓</div>

                <!-- TRIN 3 -->
                <div class="sh-flow-node ${w==="normal"&&t.skipStep3?"":"active-node"}" style="${w==="normal"&&t.skipStep3?"opacity:0.65;":""}">
                    <div class="sh-flow-node-head"${c}>
                        <div><span class="sh-step-num">3</span><strong>${s(O?n("step3_inv",i):n("step3_normal",i))}</strong></div>
                        ${w==="normal"?`
                            <button type="button" class="sh-chip" id="sh-toggle-skip-step3" aria-pressed="${t.skipStep3?"true":"false"}" style="display:inline-flex; align-items:center; gap:0.35rem; padding:0.26rem 0.65rem; font-size:0.75rem; ${t.skipStep3?"border-color:#ef4444; background:rgba(239,68,68,0.18); color:#fecaca;":""}">
                                ${Ve}<span>${s(t.skipStep3?n("btn_step3_off",i):n("btn_skip_step3",i))}</span>
                            </button>
                        `:""}
                    </div>
                    ${w==="normal"&&t.skipStep3?"":`
                        ${O?`
                            <div class="sh-options-wrap" dir="ltr" style="margin-bottom:0.55rem;">
                                <span${c} style="font-size:0.78rem; color:${l?k.noun.text:"#7ec4ce"}; font-weight:700; display:inline-flex; align-items:center; gap:0.3rem;">
                                    ${l?`<span class="ord-col-dot" style="background:${k.noun.dot};"></span>`:""}${s(n("lbl_place3_subj",i))}
                                </span>
                                ${m.invertedSubjects.map(e=>`
                                    <button type="button" class="sh-chip ${t.invSubj===e?"petrol-active":""}" data-pick-invsubj="${e}" style="${S(k.noun,t.invSubj===e,l)}">${e}</button>
                                `).join("")}
                            </div>
                        `:""}
                        <div class="sh-options-wrap" dir="ltr">
                            ${m.objects.map(e=>{const h=Ce(e);return`<button type="button" class="sh-chip ${t.object===e?"active":""}" data-pick-obj="${e}" style="${S(h,t.object===e,l)}">${e}</button>`}).join("")}
                            <input type="text" class="sh-custom-input" id="sh-inp-obj" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" value="${m.objects.includes(t.object)?"":s(t.object)}" placeholder="${s(n("ph_obj",i))}" style="flex:1; min-width:210px;" />
                        </div>
                    `}
                </div>

                <div class="sh-flow-arrow">↓</div>

                <!-- TRIN 4 -->
                <div class="sh-flow-node">
                    <div class="sh-flow-node-head"${c}>
                        <div><span class="sh-step-num">4</span><strong>${s(n("step4_title",i))}</strong></div>
                        <div style="display:flex; gap:0.35rem; flex-wrap:wrap;">
                            <button type="button" class="sh-chip ${V==="conj"?"petrol-active":""}" data-ext-tab="conj" style="padding:0.26rem 0.62rem; font-size:0.75rem;">
                                ${s(n("ext_tab_conj",i))}
                            </button>
                            <button type="button" class="sh-chip ${V==="rel"?"petrol-active":""}" data-ext-tab="rel" style="padding:0.26rem 0.62rem; font-size:0.75rem;">
                                ${s(n("ext_tab_rel",i))}
                            </button>
                        </div>
                    </div>
                    <div class="sh-options-wrap" dir="ltr">
                        ${Q.map(e=>`
                            <button type="button" class="sh-chip ${t.ext===e.text?"active":""}" data-pick-ext="${e.text}">${e.text===""?s(n("ext_none",i)):e.label}</button>
                        `).join("")}
                        <input type="text" class="sh-custom-input" id="sh-inp-ext" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" value="${Q.some(e=>e.text===t.ext)?"":s(t.ext)}" placeholder="${s(n("ph_ext",i))}" style="flex:1; min-width:210px;" />
                    </div>
                </div>
            </div>

            <!-- LIVE PREVIEW + LYT + INDSÆT -->
            <div class="sh-preview-bar">
                <div style="flex:1; min-width:240px;">
                    <div${c} style="font-size:0.72rem; font-weight:700; text-transform:uppercase; letter-spacing:0.05em; color:#7ec4ce; margin-bottom:0.2rem;">${s(n("preview_title",i))}</div>
                    <div class="sh-preview-text" id="sh-preview-text" dir="ltr">${me||s(n("preview_empty",i))}</div>
                </div>
                <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                    <button type="button" class="sh-btn-ghost" id="sh-speak-draft-btn" ${Y?"":"disabled"}>
                        ${le}<span>${s(n("btn_speak_draft",i))}</span>
                    </button>
                    <button type="button" class="sh-btn-ghost" id="sh-reset-draft-btn">${s(n("btn_reset",i))}</button>
                    <button type="button" class="sh-btn-primary" id="sh-add-sentence-btn" ${Y?"":"disabled"}>
                        ${Ae}<span>${s(n("btn_add",i))}</span>
                    </button>
                </div>
            </div>
        `;const X=d.querySelector("[data-toggle-color-codes]");X&&(X.onclick=()=>{l=!l,Ke(l),b()});const Z=d.querySelector("#sh-genre-select");Z&&(Z.onchange=e=>{v=e.target.value,T(),B(v),b()}),d.querySelectorAll("[data-start-cat]").forEach(e=>{e.onclick=()=>{y=e.dataset.startCat,t.start=m.starts[y].options[0],b()}}),d.querySelectorAll("[data-ext-tab]").forEach(e=>{e.onclick=()=>{V=e.dataset.extTab,b()}}),d.querySelectorAll("[data-pick-start]").forEach(e=>{e.onclick=()=>{t.start=e.dataset.pickStart,b()}}),d.querySelectorAll("[data-pick-verb]").forEach(e=>{e.onclick=()=>{t.verb=e.dataset.pickVerb,b()}}),d.querySelectorAll("[data-pick-atsubj]").forEach(e=>{e.onclick=()=>{t.atSubj=e.dataset.pickAtsubj,b()}}),d.querySelectorAll("[data-pick-atverb]").forEach(e=>{e.onclick=()=>{t.atVerb=e.dataset.pickAtverb,b()}}),d.querySelectorAll("[data-pick-kanmodal]").forEach(e=>{e.onclick=()=>{t.kanModal=e.dataset.pickKanmodal,b()}}),d.querySelectorAll("[data-pick-kanadv]").forEach(e=>{e.onclick=()=>{t.kanAdv=e.dataset.pickKanadv,b()}}),d.querySelectorAll("[data-pick-kaninf]").forEach(e=>{e.onclick=()=>{t.kanInf=e.dataset.pickKaninf,b()}}),d.querySelectorAll("[data-pick-invsubj]").forEach(e=>{e.onclick=()=>{t.invSubj=e.dataset.pickInvsubj,b()}}),d.querySelectorAll("[data-pick-obj]").forEach(e=>{e.onclick=()=>{t.object=e.dataset.pickObj,b()}}),d.querySelectorAll("[data-pick-ext]").forEach(e=>{e.onclick=()=>{t.ext=e.dataset.pickExt,b()}});const E=()=>{const e=d.querySelector("#sh-preview-text"),h=d.querySelector("#sh-add-sentence-btn"),x=d.querySelector("#sh-speak-draft-btn"),D=M(),ye=re({mode:w,startCategory:y,draft:t,enabled:l});e&&(e.innerHTML=ye||s(n("preview_empty",i))),h&&(h.disabled=!D),x&&(x.disabled=!D)},ee=d.querySelector("#sh-toggle-skip-step3");ee&&(ee.onclick=()=>{t.skipStep3=!t.skipStep3,b()}),d.querySelector("#sh-inp-start").oninput=e=>{t.start=e.target.value,E()};const te=d.querySelector("#sh-inp-verb");te&&(te.oninput=e=>{t.verb=e.target.value,E()});const ne=d.querySelector("#sh-inp-atverb");ne&&(ne.oninput=e=>{t.atVerb=e.target.value,E()});const ie=d.querySelector("#sh-inp-kaninf");ie&&(ie.oninput=e=>{t.kanInf=e.target.value,E()});const se=d.querySelector("#sh-inp-obj");se&&(se.oninput=e=>{t.object=e.target.value,E()});const ae=d.querySelector("#sh-inp-ext");ae&&(ae.oninput=e=>{t.ext=e.target.value,E()}),d.querySelector("#sh-speak-draft-btn").onclick=()=>{const e=M();e&&he(e)},d.querySelector("#sh-reset-draft-btn").onclick=()=>{B(v),b()},d.querySelector("#sh-add-sentence-btn").onclick=()=>{const e=M();if(!e)return;r.push(e),T();let h=y;v==="beskriv"&&y==="sted"&&r.length===1?h="person":v==="mening"&&y==="at_clause"&&r.length===1?h="sammenhaeng":v==="erfaring"&&y==="person"&&r.length===1&&(h="tid"),B(v,h),b()},K.appendChild(d)}b(),g.appendChild(K)}export{ze as renderSamtalehjaelpView};
