import{g as xe,h as ke}from"./translations-bundle-YTSO-kTR.js";import{x as ve}from"./app-data-1KLk-g_G.js";import{b as se}from"./index-CfYM68Hl.js";function Te(ie,V,ce){const l=xe()==="en",le=ce?.storyId||"anna_rat",T=ve,N=`branching_story_progress_${le}`,I=`${N}_task`,$=`${N}_narrative`,q="anna_grammar_toggle",Y="anna_unlocked_endings";let M=localStorage.getItem(N)||T.startNode,C=localStorage.getItem(q)==="true";function J(){try{return JSON.parse(localStorage.getItem(Y)||"[]")}catch{return[]}}function de(o){const e=J();e.includes(o)||(e.push(o),localStorage.setItem(Y,JSON.stringify(e)))}const L=document.createElement("div");L.className="view-container branching-story-container";function me(o){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const e=new SpeechSynthesisUtterance(o);e.lang="da-DK",e.rate=.9,window.speechSynthesis.speak(e)}if(!document.getElementById("anna-comic-styles")){const o=document.createElement("style");o.id="anna-comic-styles",o.textContent=`
            .branching-story-container {
                max-width: 820px;
                margin: 0 auto;
                padding: 1rem 1.2rem 4rem;
                color: #f8fafc;
            }
            .anna-header {
                text-align: center;
                margin-bottom: 1.5rem;
            }
            .anna-header h1 {
                font-size: 2.2rem;
                font-weight: 800;
                margin-bottom: 0.4rem;
                background: linear-gradient(135deg, #facc15, #fb923c, #f43f5e);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
            }
            .anna-header .subtitle {
                color: #94a3b8;
                font-size: 1.05rem;
                max-width: 650px;
                margin: 0 auto;
            }

            /* TROPHY / BADGES BAR */
            .trophy-section {
                background: rgba(15, 23, 42, 0.7);
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 18px;
                padding: 1rem 1.2rem;
                margin-bottom: 2rem;
                box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
            }
            .trophy-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 0.8rem;
                font-size: 0.95rem;
                font-weight: 700;
            }
            .trophy-title-badge {
                display: inline-flex;
                align-items: center;
                gap: 0.4rem;
                color: #facc15;
            }
            .trophy-counter {
                color: #38bdf8;
                background: rgba(56, 189, 248, 0.15);
                padding: 0.2rem 0.6rem;
                border-radius: 12px;
                font-size: 0.85rem;
            }
            .trophy-grid {
                display: grid;
                grid-template-columns: repeat(4, 1fr);
                gap: 0.6rem;
            }
            @media (max-width: 600px) {
                .trophy-grid {
                    grid-template-columns: repeat(2, 1fr);
                }
            }
            .trophy-card {
                background: rgba(255, 255, 255, 0.04);
                border: 1px solid rgba(255, 255, 255, 0.08);
                border-radius: 14px;
                padding: 0.6rem 0.5rem;
                text-align: center;
                transition: all 0.25s ease;
                cursor: default;
            }
            .trophy-card.unlocked {
                background: linear-gradient(135deg, rgba(234, 179, 8, 0.15), rgba(249, 115, 22, 0.15));
                border-color: rgba(234, 179, 8, 0.4);
                box-shadow: 0 0 15px rgba(234, 179, 8, 0.2);
                cursor: pointer;
            }
            .trophy-card.unlocked:hover {
                transform: translateY(-2px);
                border-color: #facc15;
            }
            .trophy-card.locked {
                opacity: 0.45;
                filter: grayscale(1);
            }
            .trophy-card .t-icon {
                font-size: 1.5rem;
                display: block;
                margin-bottom: 0.2rem;
            }
            .trophy-card .t-name {
                font-size: 0.8rem;
                font-weight: 600;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }

            /* TOOLBAR: TOGGLE & ACTIONS */
            .controls-bar {
                display: flex;
                justify-content: space-between;
                align-items: center;
                flex-wrap: wrap;
                gap: 0.8rem;
                margin-bottom: 1.5rem;
            }
            .grammar-btn-toggle {
                background: rgba(255, 255, 255, 0.08);
                border: 1px solid rgba(255, 255, 255, 0.15);
                color: #e2e8f0;
                padding: 0.45rem 0.9rem;
                border-radius: 20px;
                font-size: 0.85rem;
                font-weight: 600;
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                gap: 0.4rem;
                transition: all 0.2s;
            }
            .grammar-btn-toggle:hover {
                background: rgba(255, 255, 255, 0.15);
            }
            .grammar-btn-toggle.active {
                background: rgba(34, 197, 94, 0.2);
                border-color: #22c55e;
                color: #4ade80;
            }

            /* HERO SCENE CARD */
            .scene-card {
                background: rgba(30, 41, 59, 0.7);
                border: 1px solid rgba(255, 255, 255, 0.12);
                border-radius: 24px;
                overflow: hidden;
                margin-bottom: 2rem;
                box-shadow: 0 8px 30px rgba(0, 0, 0, 0.35);
                transition: all 0.3s ease;
            }
            .scene-image-wrap {
                position: relative;
                width: 100%;
                overflow: hidden;
                background: #0f172a;
            }
            .scene-image {
                width: 100%;
                height: auto;
                display: block;
                object-fit: cover;
                transition: transform 0.4s ease;
            }
            .scene-image:hover {
                transform: scale(1.015);
            }
            .scene-audio-btn {
                position: absolute;
                bottom: 1rem;
                right: 1rem;
                background: rgba(15, 23, 42, 0.85);
                backdrop-filter: blur(8px);
                border: 1px solid rgba(255, 255, 255, 0.25);
                color: #f8fafc;
                padding: 0.5rem 1rem;
                border-radius: 30px;
                font-size: 0.9rem;
                font-weight: 700;
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                gap: 0.4rem;
                box-shadow: 0 4px 12px rgba(0,0,0,0.4);
                transition: transform 0.2s, background 0.2s;
            }
            .scene-audio-btn:hover {
                background: #3b82f6;
                color: white;
                transform: scale(1.05);
            }
            .scene-text-content {
                padding: 1.5rem 1.8rem;
            }
            .scene-narrative {
                font-size: 1.35rem;
                font-weight: 600;
                line-height: 1.55;
                color: #ffffff;
                margin-bottom: 0.4rem;
            }
            .scene-sub-en {
                color: #94a3b8;
                font-size: 1.05rem;
                font-style: italic;
                margin-top: 0.3rem;
            }

            /* CHOICE BUTTONS */
            .comic-choice-btn {
                width: 100%;
                background: linear-gradient(135deg, rgba(30, 41, 59, 0.8), rgba(15, 23, 42, 0.9));
                border: 2px solid rgba(255, 255, 255, 0.12);
                border-radius: 18px;
                padding: 1.2rem 1.5rem;
                display: flex;
                align-items: center;
                gap: 1.2rem;
                color: white;
                font-size: 1.2rem;
                font-weight: 700;
                text-align: left;
                cursor: pointer;
                transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
                box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
            }
            .comic-choice-btn:hover {
                transform: translateY(-3px) scale(1.01);
                border-color: #facc15;
                background: linear-gradient(135deg, rgba(234, 179, 8, 0.2), rgba(30, 41, 59, 0.95));
                box-shadow: 0 8px 25px rgba(234, 179, 8, 0.25);
            }
            .comic-choice-btn .choice-icon {
                font-size: 2.2rem;
                min-width: 48px;
                text-align: center;
            }
            .comic-choice-btn .choice-text-wrap {
                display: flex;
                flex-direction: column;
            }
            .comic-choice-btn .choice-text-en {
                font-size: 0.95rem;
                color: #94a3b8;
                font-weight: 500;
                font-style: italic;
                margin-top: 0.2rem;
            }

            /* GRAMMAR WORD HIGHLIGHTING */
            .op-word.gram-subst {
                border-color: #22c55e !important;
                color: #4ade80 !important;
                background: rgba(34, 197, 94, 0.2) !important;
            }
            .op-word.gram-verb {
                border-color: #ef4444 !important;
                color: #f87171 !important;
                background: rgba(239, 68, 68, 0.2) !important;
            }
            .op-word.gram-adv {
                border-color: #a855f7 !important;
                color: #c084fc !important;
                background: rgba(168, 85, 247, 0.2) !important;
            }
            .op-word.gram-prep {
                border-color: #0284c7 !important;
                color: #60a5fa !important;
                background: rgba(2, 132, 199, 0.2) !important;
            }

            /* ENDING CARD */
            .ending-banner {
                background: linear-gradient(135deg, rgba(234, 179, 8, 0.25), rgba(244, 63, 94, 0.25));
                border: 2px solid #facc15;
                border-radius: 20px;
                padding: 1.2rem;
                text-align: center;
                margin-bottom: 1.5rem;
                animation: popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            }
            .ending-banner h2 {
                font-size: 1.8rem;
                color: #facc15;
                margin-bottom: 0.3rem;
            }
            .ending-banner p {
                font-size: 1.05rem;
                color: #e2e8f0;
            }

            /* MODAL PREVIEW */
            .anna-modal-backdrop {
                position: fixed;
                top: 0; left: 0; right: 0; bottom: 0;
                background: rgba(0, 0, 0, 0.8);
                backdrop-filter: blur(6px);
                z-index: 1000;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 1.5rem;
            }
            .anna-modal-card {
                background: #1e293b;
                border: 2px solid #facc15;
                border-radius: 24px;
                max-width: 650px;
                width: 100%;
                overflow: hidden;
                box-shadow: 0 10px 40px rgba(0,0,0,0.6);
                animation: popIn 0.3s ease;
            }
        `,document.head.appendChild(o)}const W=document.createElement("div");W.className="top-bar";const R=document.createElement("button");R.className="back-btn",R.innerHTML=`← ${ke("back")||(l?"Back":"Tilbage")}`,R.onclick=()=>V("historier_menu"),W.appendChild(R);const z=document.createElement("button");z.className="back-btn",z.style.color="#ff5e5b",z.innerHTML=l?"↻ Restart story":"↻ Start forfra",z.onclick=()=>{confirm(l?"Are you sure you want to restart the story?":"Er du sikker på, at du vil starte historien forfra?")&&(localStorage.removeItem(N),localStorage.removeItem(I),localStorage.removeItem($),M=T.startNode,j(!0))},W.appendChild(z),L.appendChild(W);const _=document.createElement("div");_.className="anna-header",_.innerHTML=`
        <h1>${l?"Anna's Fun Day at Netto":"Annas sjove dag i Netto"}</h1>
        <p class="subtitle">${l?"An interactive branching comic • Practice pronunciation, word order, and find all 4 endings!":"En interaktiv forgreningstegneserie • Træn udtale, ordstilling og find alle 4 slutninger!"}</p>
    `,L.appendChild(_);const A=document.createElement("div");A.className="trophy-section",L.appendChild(A);function Q(){A.innerHTML="";const o=J(),e=document.createElement("div");e.className="trophy-header",e.innerHTML=`
            <div class="trophy-title-badge">
                <span>🏆</span> <span>${l?"Trophy Gallery (4 Endings):":"Trofæ-galleri (4 slutninger):"}</span>
            </div>
            <div class="trophy-counter">${l?"Found":"Fundet"}: ${o.length} / 4</div>
        `,A.appendChild(e);const c=document.createElement("div");c.className="trophy-grid",T.endings.forEach(n=>{const t=o.includes(n.id),d=document.createElement("div");d.className=`trophy-card ${t?"unlocked":"locked"}`;const a=document.createElement("span");a.className="t-icon",a.textContent=t?n.icon:"🔒";const s=document.createElement("div");s.className="t-name",s.textContent=t?l?n.titleEn:n.title:l?"Locked":"Låst",d.appendChild(a),d.appendChild(s),t&&(d.title=l?"Click to view trophy":"Klik for at se trofæ",d.onclick=()=>pe(n)),c.appendChild(d)}),A.appendChild(c)}function pe(o){const e=document.createElement("div");e.className="anna-modal-backdrop";const c=document.createElement("div");c.className="anna-modal-card";const n=document.createElement("img");n.src=`${se}${o.image}`,n.style.width="100%",n.style.display="block";const t=document.createElement("div");t.style.padding="1.5rem",t.innerHTML=`
            <h2 style="color: #facc15; font-size: 1.6rem; margin-bottom: 0.5rem;">${o.icon} ${l?o.titleEn:o.title}</h2>
            <p style="font-size: 1.1rem; line-height: 1.6; color: #f8fafc; margin-bottom: 1.2rem;">${l?T.nodes[o.id].narrativeEn:T.nodes[o.id].narrative}</p>
            <div style="text-align: right;">
                <button class="gemini-btn" style="padding: 0.6rem 1.4rem;">${l?"Close":"Luk"}</button>
            </div>
        `,t.querySelector("button").onclick=()=>e.remove(),e.onclick=d=>{d.target===e&&e.remove()},c.appendChild(n),c.appendChild(t),e.appendChild(c),document.body.appendChild(e)}Q();const D=document.createElement("div");D.className="controls-bar";const H=document.createElement("button");H.className=`grammar-btn-toggle ${C?"active":""}`,H.innerHTML=`<span>🎨</span> <span>${C?l?"Hide Word Classes":"Skjul ordklasser":l?"Show Word Classes":"Vis ordklasser"}</span>`,H.onclick=()=>{C=!C,localStorage.setItem(q,C?"true":"false"),H.className=`grammar-btn-toggle ${C?"active":""}`,H.innerHTML=`<span>🎨</span> <span>${C?l?"Hide Word Classes":"Skjul ordklasser":l?"Show Word Classes":"Vis ordklasser"}</span>`,ge()},D.appendChild(H),L.appendChild(D);const b=document.createElement("div");b.className="story-content-area",L.appendChild(b);function X(o){if(!C)return"";const e=o.toLowerCase().replace(/[.,!?]/g,"").trim(),c=["er","løb","så","laver","ødelægger","kaster","ser","beder","falder","lukker","griner","klapper","bukker","smiler","vil","købe","tænker","råber","rammer","vælter","peger","støder","taber","fanger"],n=["anna","jeg","du","hun","han","det","hvad","en","rotte","æble","chefen","kaffe","kunden","kunder","hjælp","dåserne","butikken","frugtafdelingen","hovedet","tomater","pyramide","kassen","brag","kurv"],t=["i","på","efter","til","ud","ind","væk"],d=["fordi","ikke","hurtigt","nu","pludselig","hele","meget","sjovt"];return c.includes(e)?"gram-verb":n.includes(e)?"gram-subst":t.includes(e)?"gram-prep":d.includes(e)?"gram-adv":""}function ge(){document.querySelectorAll(".op-word").forEach(o=>{o.classList.remove("gram-verb","gram-subst","gram-prep","gram-adv");const e=X(o.textContent);e&&o.classList.add(e)})}function j(o=!1){o&&(localStorage.removeItem(I),localStorage.removeItem($)),b.innerHTML="",localStorage.setItem(N,M);const e=T.nodes[M];if(!e){b.innerHTML="<h2>Fejl: Node ikke fundet.</h2>";return}e.isEnding&&(de(e.id),Q());const c=document.createElement("div");if(c.className="scene-card fade-in",e.image){const a=document.createElement("div");a.className="scene-image-wrap";const s=document.createElement("img");s.className="scene-image",s.src=`${se}${e.image}`,s.alt=e.title||"Scene";const i=document.createElement("button");i.className="scene-audio-btn",i.innerHTML=`<span>🔊</span> <span>${l?"Listen":"Lyt til scenen"}</span>`,i.onclick=()=>{const r=localStorage.getItem($)||e.narrative;me(r)},a.appendChild(s),a.appendChild(i),c.appendChild(a)}const n=document.createElement("div");n.className="scene-text-content";const t=document.createElement("div");if(t.className="scene-narrative",t.textContent=localStorage.getItem($)||e.narrative,n.appendChild(t),e.narrativeEn){const a=document.createElement("div");a.className="scene-sub-en",a.textContent=e.narrativeEn,n.appendChild(a)}c.appendChild(n),b.appendChild(c);let d=[];if(e.tasks?d=e.tasks:e.task&&(d=[e.task]),d.length>0){let s=function(){if(localStorage.setItem(I,a.toString()),localStorage.setItem($,t.textContent),a>=d.length){e.choices&&e.choices.length>0&&Z(e.choices);return}const i=d[a],r=document.createElement("div");r.className="task-container fade-in",r.style.marginTop="1.5rem",r.style.background="rgba(15, 23, 42, 0.7)",r.style.border="1px solid rgba(255, 255, 255, 0.12)",r.style.borderRadius="20px",r.style.padding="1.5rem",r.style.boxShadow="0 6px 20px rgba(0,0,0,0.25)",r.style.transition="opacity 0.3s ease-out";const m=document.createElement("div");m.className="trps-box",m.innerHTML=`💭 <strong>${l&&i.instructionEn||i.instruction}</strong>`,r.appendChild(m);const g=w=>{r.style.opacity="0",setTimeout(()=>{if(r.style.display="none",w){const k=t.textContent.endsWith(" ")?"":" ";t.textContent+=k+w,t.classList.add("bounce-in"),setTimeout(()=>t.classList.remove("bounce-in"),500)}a++,s()},300)};i.type==="phonetics"?he(i,r,g):i.type==="syntax"?fe(i,r,g):i.type==="semantics"&&be(i,r,g),b.appendChild(r),setTimeout(()=>{r.scrollIntoView({behavior:"smooth",block:"center"})},100)},a=parseInt(localStorage.getItem(I)||"0",10);s()}else e.choices&&e.choices.length>0?Z(e.choices):e.isEnding&&ue(e)}function Z(o){if(!o||o.length===0)return;const e=document.createElement("div");e.className="choices-container fade-in",e.style.marginTop="2rem",e.style.display="flex",e.style.flexDirection="column",e.style.gap="1.2rem";const c=document.createElement("h3");c.textContent=l?"What does Anna do next?":"Hvad gør Anna nu?",c.style.textAlign="center",c.style.fontSize="1.6rem",c.style.fontWeight="800",c.style.color="#facc15",e.appendChild(c),o.forEach(n=>{const t=document.createElement("button");t.className="comic-choice-btn";const d=document.createElement("span");d.className="choice-icon",d.textContent=n.icon||"👉";const a=document.createElement("div");a.className="choice-text-wrap";const s=document.createElement("span");if(s.textContent=n.text,a.appendChild(s),n.textEn){const i=document.createElement("span");i.className="choice-text-en",i.textContent=n.textEn,a.appendChild(i)}t.appendChild(d),t.appendChild(a),t.onclick=()=>{M=n.nextNode,j(!0)},e.appendChild(t)}),b.appendChild(e),setTimeout(()=>{e.scrollIntoView({behavior:"smooth",block:"start"})},100)}function ue(o){const e=document.createElement("div");e.className="ending-banner",e.innerHTML=`
            <h2>${o.badgeIcon||"🎉"} ${l?o.badgeTitleEn:o.badgeTitle}</h2>
            <p>${l?"Congratulations! You unlocked this ending in your trophy gallery.":"Tillykke! Du har låst denne slutning op i dit trofæ-galleri."}</p>
        `,b.insertBefore(e,b.firstChild);const c=document.createElement("div");c.style.display="flex",c.style.justifyContent="center",c.style.gap="1.2rem",c.style.flexWrap="wrap",c.style.marginTop="2rem";const n=document.createElement("button");n.className="gemini-btn",n.style.padding="0.9rem 1.8rem",n.style.fontSize="1.1rem",n.style.display="inline-flex",n.style.alignItems="center",n.style.gap="0.5rem",n.innerHTML=`<span>🔄</span> <span>${l?"Try other paths to find all 4 endings!":"Prøv andre valg for at finde alle 4 slutninger!"}</span>`,n.onclick=()=>{localStorage.removeItem(N),localStorage.removeItem(I),localStorage.removeItem($),M=T.startNode,j(!0)};const t=document.createElement("button");t.className="back-btn",t.style.padding="0.9rem 1.5rem",t.style.fontSize="1.1rem",t.innerHTML=`← ${l?"Back to Stories":"Tilbage til Historier"}`,t.onclick=()=>V("historier_menu"),c.appendChild(n),c.appendChild(t),b.appendChild(c)}function he(o,e,c){let n=0;const t=document.createElement("div");t.style.display="flex",t.style.flexDirection="column",t.style.alignItems="center",t.style.gap="1rem",t.style.padding="1.5rem",t.style.background="rgba(0,0,0,0.2)",t.style.borderRadius="16px",t.style.marginTop="1rem",t.style.width="100%";const d=document.createElement("div");d.innerHTML=`<strong>${l?"Pronunciation task:":"Udtale-test:"}</strong> ${l?"Press the microphone and say the sentence aloud.":"Tryk på mikrofonen og læs din sætning højt."}`,d.style.marginBottom="1rem",d.style.color="var(--text-muted)",t.appendChild(d);const a=document.createElement("div");a.className="udtale-sentence",a.style.fontSize="1.5rem",a.style.fontWeight="bold",a.style.textAlign="center",a.style.marginBottom="1rem";const s=document.createElement("div");s.style.width="100%",s.style.maxWidth="400px",s.style.display="none",s.style.alignItems="center",s.style.gap="1rem",s.style.margin="1rem 0";const i=document.createElement("span");i.textContent=l?"Accuracy:":"Mestring:",i.style.fontWeight="bold";const r=document.createElement("div");r.style.flex="1",r.style.height="12px",r.style.background="rgba(255,255,255,0.1)",r.style.borderRadius="6px",r.style.overflow="hidden";const m=document.createElement("div");m.style.height="100%",m.style.width="0%",m.style.background="linear-gradient(90deg, #ff5e5b, #4caf50)",m.style.transition="width 0.5s cubic-bezier(0.4, 0, 0.2, 1)";const g=document.createElement("span");g.textContent="0%",g.style.fontWeight="bold",g.style.minWidth="45px",r.appendChild(m),s.appendChild(i),s.appendChild(r),s.appendChild(g);const w=o.target.split(" "),k=o.focus||[];a.innerHTML=w.map(E=>{const B=E.toLowerCase().replace(/[.,!?]/g,"");return`<span class="udtale-word ${(k.length>0?k.some(v=>B.includes(v.toLowerCase())):!0)?"target-focus":""}">${E}</span>`}).join(" "),t.appendChild(a),t.appendChild(s);const u=document.createElement("button");u.className="mic-btn",u.innerHTML="🎤",t.appendChild(u);let ee=l?"Tap and speak":"Tryk og tal";const p=document.createElement("div");p.style.color="var(--text-muted)",p.style.textAlign="center",p.style.marginTop="1rem",p.style.fontSize="1.1rem",p.textContent=ee,t.appendChild(p);const y=document.createElement("button");y.className="gemini-btn",y.textContent=l?"Continue story ➔":"Videre i historien ➔",y.style.display="none",y.style.padding="0.6rem 1.2rem",y.style.fontSize="1rem",y.style.marginTop="1rem",y.onclick=()=>c(),t.appendChild(y),e.appendChild(t);const te=window.SpeechRecognition||window.webkitSpeechRecognition;if(!te)p.textContent=l?"Browser does not support speech recognition. Tap to proceed.":"Browser understøtter ikke mikrofon. Tryk videre.",u.style.display="none",y.style.display="inline-block";else{let ne=function(v){const x=v.toLowerCase().replace(/[.,!?]/g,"").split(" ").filter(S=>S);let P=0,re=0;const O=a.querySelectorAll(".udtale-word");w.forEach((S,U)=>{const f=S.toLowerCase().replace(/[.,!?]/g,""),oe=k.length>0?k.some(h=>f.includes(h.toLowerCase())):!0;let ae=!1;for(let h=P;h<Math.min(P+3,x.length);h++){const ye=["hvad","hvor","hvordan","hvornår","hvem","hvilken"];let G=!1;if(ye.includes(f)?G=x[h]===f:f==="anna"?G=x[h]==="anna"||x[h]==="hun":G=x[h]===f||f.length>3&&x[h].length>3&&(x[h].includes(f)||f.includes(x[h])),G){ae=!0,P=h+1;break}}ae?(oe&&re++,O[U].classList.add("correct")):oe&&O[U].classList.add("incorrect")});let K=w.length;K===0&&(K=1);let F=Math.round(re/K*100);s.style.display="flex",setTimeout(()=>{m.style.width=F+"%",g.textContent=F+"%";const S=`<div style="margin-top: 1rem; padding: 1rem; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); border-radius: 12px; font-size: 1.1rem; color: #ffffff; text-align: center;">${l?"You said:":"Du sagde:"}<br/><span style="color: #ffcc00; font-size: 1.3rem; font-weight: bold; line-height: 1.8;">"${v}"</span></div>`;F>=70?(m.style.background="#4caf50",p.innerHTML=`<span style="color:#4caf50; font-weight: bold;">${l?"Well spoken!":"Flot udtalt!"}</span>${S}`,w.forEach((U,f)=>{O[f].classList.add("correct"),O[f].classList.remove("incorrect")}),u.style.display="none",setTimeout(()=>{c()},2200)):(m.style.background="#ff5e5b",n++,n>=3?(m.style.background="#ffcc00",p.innerHTML=`<span style="color:#ffcc00; font-weight: bold;">${l?"Let's continue anyway!":"Lad os bare gå videre!"}</span>${S}`,u.style.display="none",y.style.display="inline-block"):p.innerHTML=`<span style="color:#ff5e5b; font-weight: bold;">${l?`Almost! Try again (${n}/3)`:`Næsten! Prøv igen (${n}/3)`}</span>${S}`)},100)};const E=new te;E.lang="da-DK";let B=!1;u.onclick=()=>{if(B){E.stop();return}try{E.start(),B=!0,u.classList.add("listening"),p.innerHTML=l?"🔴 Listening... Speak now":"🔴 Lytter... Tal nu (stopper af sig selv)",s.style.display="none",m.style.width="0%",g.textContent="0%",Array.from(a.querySelectorAll(".udtale-word")).forEach(v=>v.classList.remove("correct","incorrect"))}catch{}},E.onresult=v=>{const x=v.results[0][0].transcript;p.innerHTML=l?"Evaluating...":"Behandler...",ne(x)},E.onend=()=>{u.classList.remove("listening"),B=!1,(p.innerHTML.includes("Lytter")||p.innerHTML.includes("Listening"))&&(p.textContent=ee)}}}function fe(o,e,c){const n=document.createElement("div");n.className="op-dropzone",n.id="branching-result-zone",n.style.minHeight="60px",n.style.border="2px dashed rgba(255,255,255,0.2)",e.appendChild(n);const t=document.createElement("div");t.className="op-poolzone",t.id="branching-pool-zone";const d=()=>{const s=Array.from(n.children).map(m=>m.textContent).join(" "),i=o.words.join(" "),r=m=>m.replace(/[.,!?]/g,"").toLowerCase().trim();Array.from(n.children).forEach(m=>m.classList.replace("pool","selected")),Array.from(t.children).forEach(m=>m.classList.replace("selected","pool")),t.children.length===0?r(s)===r(i)?(n.style.border="2px solid #4caf50",setTimeout(()=>{c(i)},500)):n.style.border="2px solid #ff5e5b":n.style.border="2px dashed rgba(255,255,255,0.2)"};let a=[...o.words];if(a.length>1){let s=!0,i=0;for(;s&&i<10;){for(let r=a.length-1;r>0;r--){const m=Math.floor(Math.random()*(r+1));[a[r],a[m]]=[a[m],a[r]]}s=a.join(" ")===o.words.join(" "),i++}}a.forEach(s=>{const i=document.createElement("div");i.className="op-word pool";const r=X(s);r&&i.classList.add(r),i.textContent=s,i.onclick=()=>{i.parentElement===t?(n.appendChild(i),i.classList.replace("pool","selected")):(t.appendChild(i),i.classList.replace("selected","pool")),d()},t.appendChild(i)}),e.appendChild(t),window.Sortable&&(new Sortable(t,{group:"branching",animation:150,onEnd:d}),new Sortable(n,{group:"branching",animation:150,onEnd:d}))}function be(o,e,c){const n=document.createElement("div");n.className="grammatik-text-container",n.style.margin="1rem 0",n.style.fontSize="1.25rem",n.style.lineHeight="2";const t=[];o.textSegments.forEach((a,s)=>{const i=document.createElement("span");if(i.textContent=a,n.appendChild(i),s<o.blanks.length){const r=document.createElement("select");r.className="grammatik-select";const m=document.createElement("option");m.value="",m.textContent="...",r.appendChild(m);const g=o.blanks[s];[...g.options].sort(()=>Math.random()-.5).forEach(k=>{const u=document.createElement("option");u.value=k,u.textContent=k,r.appendChild(u)}),r.dataset.correct=g.correct,t.push(r),r.onchange=()=>{r.value===g.correct?(r.classList.add("correct"),r.classList.remove("wrong"),r.disabled=!0,d()):r.value!==""?r.classList.add("wrong"):r.classList.remove("wrong","correct")},n.appendChild(r)}}),e.appendChild(n);function d(){if(t.every(s=>s.classList.contains("correct"))){let s="";o.textSegments.forEach((i,r)=>{s+=i,r<o.blanks.length&&(s+=o.blanks[r].correct)}),setTimeout(()=>{c(s)},500)}}}ie.appendChild(L),j()}export{Te as renderBranchingStoryView};
