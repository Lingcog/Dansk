import{h as Q}from"./translations-bundle-fVTytiEd.js";function Y(q,B){const _=document.createElement("div");_.className="view-container story-view-container";const P=document.createElement("div");P.className="top-bar";const O=document.createElement("button");O.className="back-btn",O.innerHTML=`← ${Q("back")||"Tilbage"}`,O.onclick=()=>B("historier_menu"),P.appendChild(O);const w=document.createElement("button");w.className="back-btn",w.style.color="#ff5e5b",w.innerHTML="↻ Start forfra",w.onclick=()=>{confirm("Er du sikker på, at du vil starte historien forfra?")&&(localStorage.removeItem("story_progress"),f=0,a.currentPhase="trps",E())},w.style.display="none",P.appendChild(w),_.appendChild(P);let x=localStorage.getItem("story_username")||"",f=parseInt(localStorage.getItem("story_progress")||"0",10),L=[];const T=document.createElement("div");T.className="story-content-area",_.appendChild(T);function $(){L=[{type:"narrative",text:"📍 Scene 1: Sprogskolen. Et lyst klasselokale. Du sidder ved et bord. Mateo, en ny kursist, sætter sig ved siden af dig."},{type:"user_action",trps:"Præsenter dig selv og spørg, hvad han hedder.",construction:{type:"OP",words:["Hej,","jeg","hedder",`${x}.`,"Hvad","hedder","du?"]},pronunciation:{target:`Hej, jeg hedder ${x}. Hvad hedder du?`,focus:["hedder"]}},{type:"npc",name:"Mateo",text:`Hej ${x}. Jeg hedder Mateo. Jeg er ny her på holdet.`},{type:"user_action",trps:"Byd ham velkommen og spørg, hvor han kommer fra.",construction:{type:"OP",words:["Velkommen","til!","Hvor","kommer","du","fra?"]},pronunciation:{target:"Velkommen til! Hvor kommer du fra?",focus:[]}},{type:"npc",name:"Mateo",text:"Jeg kommer fra Spanien. Og hvad med dig? Hvor kommer du fra?"},{type:"user_action",trps:"Fortæl ham, hvilket land du kommer fra.",construction:{type:"OP",words:["Jeg","kommer","fra","[dit land]"]},pronunciation:{target:"Jeg kommer fra [dit land]",focus:["kommer","fra"]}},{type:"user_action",trps:"Spørg hvor længe han har boet her i Danmark.",construction:{type:"OP",words:["Hvor","længe","har","du","boet","her","i","Danmark?"]},pronunciation:{target:"Hvor længe har du boet her i Danmark?",focus:[]}},{type:"npc",name:"Mateo",text:"Jeg har boet her i syv måneder."},{type:"narrative",text:"📍 Scene 2: Grønthandleren. Du er hos den lokale grønthandler for at købe ind."},{type:"user_action",trps:"Du vil gerne vide, hvor tomaterne er. Hvordan spørger du?",construction:{type:"MO",text:"Hej. Undskyld, hvor er [blank_0]?",blanks:[{answer:"tomaterne",options:["tomater","tomaterne","tomat"],feedback:'Husk at bruge <b>bestemt form</b>, fordi du spørger til nogle specifikke tomater. (Se evt. fladen <a href="#" class="feedback-link" style="color: #ff9800; text-decoration: underline;">"En kat / katten?"</a>)'}]},pronunciation:{target:"Hej. Undskyld, hvor er tomaterne?",focus:["tomaterne"]}},{type:"npc",name:"Grønthandler",text:"De står lige derovre i den røde kasse."},{type:"user_action",trps:"Spørg om prisen på et kilo tomater.",construction:{type:"MO",text:"Hvad koster et kilo [blank_0]?",blanks:[{answer:"tomater",options:["tomater","tomaterne","tomat"],feedback:'Husk at bruge <b>ubestemt form</b>, fordi du spørger til prisen på tomater generelt og ikke nogle specifikke tomater. (Se evt. fladen <a href="#" class="feedback-link" style="color: #ff9800; text-decoration: underline;">"En kat / katten?"</a>)'}]},pronunciation:{target:"Hvad koster et kilo tomater?",focus:["kilo","tomater"]}},{type:"npc",name:"Grønthandler",text:"De koster 25 kroner for et kilo. De er meget friske i dag."},{type:"user_action",trps:"Bestil et kilo røde tomater og et kilo grønne agurker.",construction:{type:"MO",text:"Jeg vil gerne bede om et kilo af de [blank_0] tomater og et kilo af de [blank_1] agurker.",blanks:[{answer:"røde",options:["rød","røde","rødt"]},{answer:"grønne",options:["grøn","grønne","grønt"]}]},pronunciation:{target:"Jeg vil gerne bede om et kilo af de røde tomater og et kilo af de grønne agurker.",focus:["røde","grønne","agurker"]}},{type:"npc",name:"Grønthandler",text:"Værsgo. Det bliver 30 kroner i alt. Hav en god dag!"},{type:"narrative",text:"📍 Scene 3: Hjemme i køkkenet. Du står og laver aftensmad. Din veninde Sofie ringer."},{type:"npc",name:"Sofie",text:`Hej ${x}, det er Sofie! Hvad laver du?`},{type:"user_action",trps:"Fortæl, at du står i køkkenet og laver aftensmad.",construction:{type:"OP",words:["Jeg","står","i","køkkenet","og","laver","aftensmad."]},pronunciation:{target:"Jeg står i køkkenet og laver aftensmad.",focus:["aftensmad"]}},{type:"npc",name:"Sofie",text:"Uh, det lyder lækkert. Hvad laver du for noget mad?"},{type:"user_action",trps:"Fortæl, at du laver pasta med hjemmelavet tomatsovs og hvidløg.",construction:{type:"MO",text:"Jeg laver pasta med hjemmelavet tomatsovs og [blank_0].",blanks:[{answer:"hvidløg",options:["hvidløg","sortløg","rødløg"]}]},pronunciation:{target:"Jeg laver pasta med hjemmelavet tomatsovs og hvidløg.",focus:["hvidløg"]}},{type:"npc",name:"Sofie",text:"Mums! Jeg elsker pasta. Spiser du ofte pasta?"},{type:"user_action",trps:"Svar at du tit spiser det, og spørg hende.",construction:{type:"OP",words:["Ja,","jeg","spiser","det","ret","tit,","og","hvad","med","dig?"]},pronunciation:{target:"Ja, jeg spiser det ret tit, og hvad med dig?",focus:[]}},{type:"npc",name:"Sofie",text:"Jeg spiser nogle gange pasta. "},{type:"user_action",trps:"Inviter hende over til mad (ren mundtlig øvelse).",construction:{type:"HIDDEN_OP",words:["Vil","du","komme","over","og","spise","med?","Der","er","rigeligt","mad!"],fallbackLink:"lav_sporgsmal"},pronunciation:{target:"Vil du komme over og spise med? Der er rigeligt mad!",focus:["mad"]}},{type:"npc",name:"Sofie",text:"Ja tak! Jeg er der om ti minutter!"},{type:"narrative",text:"🏆 Historien er slut! Du klarede alle opgaver."}]}const a={currentPhase:"trps",selectedWords:[],pronunciationFails:0,opFails:0};function R(){T.innerHTML="";const o=document.createElement("div");o.className="exercise-card",o.style.textAlign="center";const n=document.createElement("h2");n.textContent="Velkommen til Historien",n.style.marginBottom="1rem";const e=document.createElement("p");e.textContent="Indtast dit navn for at starte. Du vil spille hovedrollen i historien.",e.style.marginBottom="2rem",e.style.color="var(--text-muted)";const r=document.createElement("input");r.type="text",r.placeholder="Dit navn...",r.className="story-input";const t=document.createElement("button");t.className="gemini-btn",t.textContent="Start Historien",t.style.marginTop="1.5rem",t.onclick=()=>{r.value.trim().length>0&&(x=r.value.trim(),localStorage.setItem("story_username",x),$(),E())},o.appendChild(n),o.appendChild(e),o.appendChild(r),o.appendChild(document.createElement("br")),o.appendChild(t),T.appendChild(o)}function E(){w.style.display="block",T.innerHTML="";const o=document.createElement("div");for(o.className="chat-container",T.appendChild(o);f<L.length&&L[f].type!=="user_action"&&f!==L.length-1;)f++;for(let n=0;n<=f&&!(n>=L.length);n++){const e=L[n];if(e.type==="narrative"){const r=document.createElement("div");r.className="chat-bubble narrative",r.textContent=e.text,o.appendChild(r)}else if(e.type==="npc"){const r=document.createElement("div");r.className="chat-bubble npc",r.innerHTML=`<strong>${e.name}:</strong> ${e.text}`,o.appendChild(r)}else if(e.type==="user_action")if(n<f){const r=document.createElement("div");r.className="chat-bubble user past",r.innerHTML=`<strong>${x}:</strong> ${e.pronunciation.target}`,o.appendChild(r)}else U(o,e)}setTimeout(()=>{window.scrollTo({top:document.body.scrollHeight,behavior:"smooth"})},100)}function U(o,n){const e=document.createElement("div");e.className="action-box";const r=document.createElement("div");r.className="trps-box",r.innerHTML=`💭 <em>${n.trps}</em>`,e.appendChild(r);const t=document.createElement("div");if(t.className="construct-box",a.currentPhase==="trps"||a.currentPhase==="construction"?n.construction.type==="HIDDEN_OP"?(a.currentPhase="pronunciation",t.style.display="none"):(a.currentPhase="construction",n.construction.type==="OP"?G(t,n):n.construction.type==="MO"&&K(t,n)):n.construction.type!=="HIDDEN_OP"&&(t.innerHTML='<div style="color: #4caf50; font-weight: bold; margin: 1rem 0;">✓ Sætning bygget!</div>'),e.appendChild(t),a.currentPhase==="pronunciation"){const s=document.createElement("div");s.className="pron-box",Z(s,n),e.appendChild(s)}o.appendChild(e)}function G(o,n){const e=n.construction.words;a.shuffledWords||(a.shuffledWords=[...e].sort(()=>Math.random()-.5),a.selectedWords=[]);const r=document.createElement("div");r.className="op-dropzone";const t=document.createElement("div");t.className="op-poolzone";const s=document.createElement("div");s.style.textAlign="center",s.style.marginTop="1rem",s.style.fontSize="1.1rem";function g(){r.innerHTML="",t.innerHTML="",a.selectedWords.forEach((c,i)=>{const l=document.createElement("button");l.className="op-word selected",l.textContent=c,l.onclick=()=>{a.selectedWords.splice(i,1),a.shuffledWords.push(c),g()},r.appendChild(l)}),a.shuffledWords.forEach((c,i)=>{const l=document.createElement("button");l.className="op-word pool",l.textContent=c,l.onclick=()=>{a.shuffledWords.splice(i,1),a.selectedWords.push(c),g()},t.appendChild(l)}),a.shuffledWords.length===0?a.selectedWords.join(" ")===e.join(" ")?(r.style.border="2px solid #4caf50",s.innerHTML="",setTimeout(()=>{a.currentPhase="pronunciation",a.shuffledWords=null,E()},500)):(r.style.border="2px solid #ff5e5b",a.opFails++,a.opFails>=2&&n.construction.fallbackLink&&(s.innerHTML='<span style="color:#ffcc00">Driller det? <a href="#" id="fb-link" style="color:white; text-decoration:underline;">Klik her for at træne ordstilling i spørgsmål</a>.</span>',setTimeout(()=>{document.getElementById("fb-link").onclick=c=>{c.preventDefault(),B(n.construction.fallbackLink)}},0))):r.style.border="2px dashed rgba(255,255,255,0.2)"}g(),o.appendChild(document.createElement("br")),o.appendChild(r),o.appendChild(t),o.appendChild(s)}function K(o,n){const e=document.createElement("div");e.className="grammatik-text-container",e.style.margin="1rem 0",e.style.fontSize="1.2rem",n.construction.text.split(/(\[blank_\d+\])/).forEach(g=>{const c=g.match(/\[blank_(\d+)\]/);if(c){const i=parseInt(c[1]),l=n.construction.blanks[i],d=document.createElement("select");d.className="grammatik-select",d.dataset.idx=i;const H=document.createElement("option");H.value="",H.textContent="...",d.appendChild(H),[...l.options].sort(()=>Math.random()-.5).forEach(p=>{const u=document.createElement("option");u.value=p,u.textContent=p,d.appendChild(u)}),d.onchange=()=>{if(d.value===l.answer)d.classList.add("correct"),d.classList.remove("wrong"),d.disabled=!0,t.textContent="",s();else if(d.value!=="")if(d.classList.add("wrong"),l.feedback){t.innerHTML=l.feedback;const p=t.querySelector(".feedback-link");p&&(p.onclick=u=>{u.preventDefault(),B("bestemthed")})}else t.textContent="Prøv igen.";else d.classList.remove("wrong","correct"),t.textContent=""},e.appendChild(d)}else{const i=document.createElement("span");i.textContent=g,e.appendChild(i)}});const t=document.createElement("div");t.className="mo-feedback",t.style.color="#ff9800",t.style.fontSize="0.95rem",t.style.marginTop="10px",t.style.minHeight="1.5rem";function s(){const g=e.querySelectorAll("select");Array.from(g).every(i=>i.classList.contains("correct"))&&(t.textContent="",setTimeout(()=>{a.currentPhase="pronunciation",E()},500))}o.appendChild(e),o.appendChild(t)}function Z(o,n){const e=document.createElement("div");e.style.display="flex",e.style.flexDirection="column",e.style.alignItems="center",e.style.gap="1rem",e.style.padding="1.5rem",e.style.background="rgba(0,0,0,0.1)",e.style.borderRadius="16px",e.style.marginTop="1rem";const r=document.createElement("div");r.innerHTML="<strong>Udtale-test:</strong> Tryk på mikrofonen og læs din sætning højt.";const t=document.createElement("div");t.className="udtale-sentence",t.style.fontSize="1.5rem",t.style.fontWeight="bold",t.style.textAlign="center";const s=document.createElement("div");s.style.width="100%",s.style.maxWidth="400px",s.style.display="none",s.style.alignItems="center",s.style.gap="1rem",s.style.margin="1rem 0";const g=document.createElement("span");g.textContent="Mestring:",g.style.fontWeight="bold";const c=document.createElement("div");c.style.flex="1",c.style.height="12px",c.style.background="rgba(255,255,255,0.1)",c.style.borderRadius="6px",c.style.overflow="hidden";const i=document.createElement("div");i.style.height="100%",i.style.width="0%",i.style.background="linear-gradient(90deg, #ff5e5b, #4caf50)",i.style.transition="width 0.5s cubic-bezier(0.4, 0, 0.2, 1)";const l=document.createElement("span");l.textContent="0%",l.style.fontWeight="bold",l.style.minWidth="45px",c.appendChild(i),s.appendChild(g),s.appendChild(c),s.appendChild(l);const d=n.pronunciation.target.split(" "),H=n.construction.type==="HIDDEN_OP";t.innerHTML=d.map(h=>{const N=h.toLowerCase().replace(/[.,!?]/g,""),W=n.pronunciation.focus.some(y=>N.includes(y.toLowerCase())),b=H?h.replace(/[a-zA-ZæøåÆØÅ0-9]/g,"_"):h;return`<span class="udtale-word ${W?"target-focus":""}">${b}</span>`}).join(" ");const C=document.createElement("button");C.className="mic-btn",C.innerHTML="🎤";const p=document.createElement("div");p.style.color="var(--text-muted)",p.textContent="Klar...";const u=document.createElement("button");u.className="gemini-btn",u.textContent="Videre i historien ➔",u.style.display="none",u.onclick=()=>{f++,localStorage.setItem("story_progress",f),a.currentPhase="trps",a.pronunciationFails=0,a.opFails=0,E()};const M=document.createElement("button");M.className="back-btn",M.textContent="Spring over (kun for test)",M.onclick=u.onclick;const A=window.SpeechRecognition||window.webkitSpeechRecognition;if(!A)p.textContent="Browser understøtter ikke mikrofon. Tryk Spring over.",M.style.display="block";else{let W=function(b){const y=b.toLowerCase().replace(/[.,!?]/g,"").split(" ").filter(m=>m).map(m=>m==="kr"?"kroner":m==="kg"?"kilo":m);let F=0,D=0;d.forEach(m=>{const S=m.toLowerCase().replace(/[.,!?]/g,"");n.pronunciation.focus.length>0?n.pronunciation.focus.some(k=>S.includes(k.toLowerCase()))&&D++:D++}),D===0&&(D=1);let j=0;const J=t.querySelectorAll(".udtale-word");d.forEach((m,S)=>{const k=m.toLowerCase().replace(/[.,!?]/g,""),I=n.pronunciation.focus.length>0?n.pronunciation.focus.some(v=>k.includes(v.toLowerCase())):!0;let V=!1;for(let v=j;v<Math.min(j+3,y.length);v++)if(y[v]===k||k.length>3&&y[v].length>3&&(y[v].includes(k)||k.includes(y[v]))){V=!0,j=v+1;break}V?(I&&F++,J[S].classList.add("correct"),H&&(J[S].textContent=m)):I&&J[S].classList.add("incorrect")});const z=D===0?100:Math.round(F/D*100);s.style.display="flex",setTimeout(()=>{i.style.width=z+"%",l.textContent=z+"%";const m=`<div style="margin-top: 1rem; padding: 1rem; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); border-radius: 12px; font-size: 1.1rem; color: #ffffff; text-align: center;">Du sagde:<br/><span style="color: #ffcc00; font-size: 1.3rem; font-weight: bold; line-height: 1.8;">"${b}"</span></div>`;if(z>=80){if(i.style.background="#4caf50",p.innerHTML=`<span style="color:#4caf50; font-weight: bold;">Flot udtalt!</span>${m}`,H){const S=t.querySelectorAll(".udtale-word");d.forEach((k,I)=>S[I].textContent=k)}C.style.display="none",M.style.display="none",u.style.display="inline-block"}else i.style.background="#ff5e5b",a.pronunciationFails++,a.pronunciationFails>=2&&n.construction.type==="HIDDEN_OP"?(i.style.background="#ffcc00",p.innerHTML=`<span style="color:#ffcc00; font-weight: bold;">Det var tæt på! Lad os prøve at bygge sætningen først som hjælp.</span>${m}`,setTimeout(()=>{n.construction.type="OP",a.currentPhase="construction",a.pronunciationFails=0,E()},3e3)):p.innerHTML=`<span style="color:#ff5e5b; font-weight: bold;">Næsten! Prøv igen.</span>${m}`},100)};const h=new A;h.lang="da-DK";let N=!1;C.onclick=()=>{if(N){h.stop();return}try{h.start(),N=!0,C.classList.add("listening"),p.innerHTML="Lytter... Tal nu (stopper af sig selv)",s.style.display="none",i.style.width="0%",l.textContent="0%",Array.from(t.querySelectorAll(".udtale-word")).forEach(b=>b.classList.remove("correct","incorrect"))}catch{}},h.onresult=b=>{const y=b.results[0][0].transcript;p.innerHTML="Behandler...",W(y)},h.onend=()=>{C.classList.remove("listening"),N=!1}}e.appendChild(r),e.appendChild(t),e.appendChild(s),e.appendChild(C),e.appendChild(p),e.appendChild(u),e.appendChild(M),o.appendChild(e)}if(!document.getElementById("story-styles")){const o=document.createElement("style");o.id="story-styles",o.textContent=`
            .story-input {
                padding: 1rem;
                font-size: 1.2rem;
                border-radius: 12px;
                border: 2px solid rgba(255,255,255,0.2);
                background: rgba(0,0,0,0.2);
                color: white;
                width: 80%;
                max-width: 300px;
                outline: none;
            }
            .story-input:focus {
                border-color: #ffcc00;
            }
            .chat-container {
                display: flex;
                flex-direction: column;
                gap: 1.5rem;
                padding-bottom: 5rem;
            }
            .chat-bubble {
                padding: 1rem 1.5rem;
                border-radius: 20px;
                max-width: 80%;
                font-size: 1.15rem;
                line-height: 1.5;
                animation: fadeIn 0.4s ease-out forwards;
            }
            .chat-bubble.narrative {
                background: rgba(255,255,255,0.1);
                color: #e0e0e0;
                align-self: center;
                font-style: italic;
                text-align: center;
                border: 1px solid rgba(255,255,255,0.15);
            }
            .chat-bubble.npc {
                background: rgba(255, 204, 0, 0.15);
                border: 1px solid rgba(255, 204, 0, 0.3);
                align-self: flex-start;
                border-bottom-left-radius: 4px;
            }
            .chat-bubble.user.past {
                background: rgba(76, 175, 80, 0.15);
                border: 1px solid rgba(76, 175, 80, 0.3);
                align-self: flex-end;
                border-bottom-right-radius: 4px;
            }
            .action-box {
                align-self: center;
                width: 100%;
                background: rgba(255,255,255,0.05);
                border: 2px solid rgba(255,255,255,0.1);
                border-radius: 24px;
                padding: 1.5rem;
                animation: fadeIn 0.5s ease;
            }
            .trps-box {
                font-size: 1.2rem;
                color: #ffcc00;
                margin-bottom: 1.5rem;
                text-align: center;
            }
            .op-dropzone {
                min-height: 60px;
                border: 2px dashed rgba(255,255,255,0.3);
                border-radius: 12px;
                padding: 1rem;
                display: flex;
                flex-wrap: wrap;
                gap: 0.5rem;
                margin-bottom: 1rem;
                transition: border-color 0.3s;
            }
            .op-poolzone {
                display: flex;
                flex-wrap: wrap;
                gap: 0.5rem;
                justify-content: center;
            }
            .op-word {
                padding: 0.6rem 1rem;
                font-size: 1.1rem;
                border-radius: 8px;
                border: none;
                cursor: pointer;
                font-family: inherit;
                transition: transform 0.1s;
            }
            .op-word:active { transform: scale(0.9); }
            .op-word.pool {
                background: var(--card-bg);
                color: white;
                border: 1px solid rgba(255,255,255,0.2);
            }
            .op-word.selected {
                background: #4caf50;
                color: white;
            }
        `,document.head.appendChild(o)}x?($(),E()):R(),q.appendChild(_)}export{Y as renderInteractiveStoryView};
