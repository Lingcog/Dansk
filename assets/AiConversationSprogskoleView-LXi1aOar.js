import"./translations-bundle-YTSO-kTR.js";import{b as I}from"./index-C44V90x8.js";function q(V,j,_={}){const v=_.mode||"feedback",h=document.createElement("div");h.className="view-container ai-conversation-container";const b=document.createElement("div");b.className="top-bar",b.style.display="flex",b.style.justifyContent="space-between",b.style.width="100%";const E=document.createElement("button");if(E.className="back-btn",E.innerHTML="← Tilbage",E.onclick=()=>{window.speechSynthesis.cancel(),j("samtale_traening")},b.appendChild(E),v==="feedback"){const e=document.createElement("button");e.className="back-btn",e.style.color="#4caf50",e.style.border="2px solid #4caf50",e.style.borderRadius="20px",e.style.padding="4px 12px",e.innerHTML="Vis feedback",e.onclick=()=>{window.speechSynthesis.cancel(),$()},b.appendChild(e)}h.appendChild(b);const B=document.createElement("h1");B.textContent="Samtale med Anna",h.appendChild(B);const N=document.createElement("p");N.className="subtitle",N.textContent="Anna lytter til dig og svarer. Snak med hende om din sprogskole!",h.appendChild(N);const a=document.createElement("div");a.className="ai-chat-container",h.appendChild(a);const w=document.createElement("div");w.className="ai-control-area";const i=document.createElement("div");i.className="ai-status-text",i.textContent="Tryk på mikrofonen for at svare";const l=document.createElement("button");l.className="ai-mic-btn",l.innerHTML="🎤",w.appendChild(i),w.appendChild(l),h.appendChild(w),V.appendChild(h);const A=window.SpeechRecognition||window.webkitSpeechRecognition;let d=null;A&&(d=new A,d.lang="da-DK",d.interimResults=!0,d.maxAlternatives=1,d.continuous=!1);const y=window.speechSynthesis;let H=null;function L(){const e=y.getVoices();H=e.filter(n=>n.lang==="da-DK"||n.lang==="da_DK")[0]||e[0]}L(),y.onvoiceschanged!==void 0&&(y.onvoiceschanged=L);let g=0,c=[],x=!1;function D(e,t){const n=document.createElement("div");if(n.className=`ai-chat-wrapper ${t}`,t==="anna"){const r=document.createElement("img");r.src=I+"assets/anna_shopping_vector.png",r.className="ai-avatar",n.appendChild(r)}const s=document.createElement("div");s.className=`ai-chat-bubble ${t}`,s.innerHTML=e,n.appendChild(s),a.appendChild(n),setTimeout(()=>{a.scrollTo({top:a.scrollHeight,behavior:"smooth"})},100)}function z(){const e=document.createElement("div");e.className="ai-chat-wrapper anna typing-indicator-wrapper",e.id="typing-indicator";const t=document.createElement("img");t.src=I+"assets/anna_shopping_vector.png",t.className="ai-avatar",e.appendChild(t);const n=document.createElement("div");n.className="ai-chat-bubble anna typing-indicator",n.innerHTML='<span class="dot">.</span><span class="dot">.</span><span class="dot">.</span>',e.appendChild(n),a.appendChild(e),a.scrollTo({top:a.scrollHeight,behavior:"smooth"})}function R(){const e=document.getElementById("typing-indicator");e&&e.remove()}let M=!1;function K(e){H||L(),x=!0,l.classList.add("disabled"),i.textContent="Anna taler...";const t=new SpeechSynthesisUtterance(e);window.activeUtterance=t,H&&(t.voice=H),t.lang="da-DK",t.rate=.9,t.pitch=1,t.onend=()=>{x&&(x=!1,M=!0,i.textContent="Gør mikrofonen klar...",setTimeout(()=>{M=!1,l.classList.remove("disabled"),i.textContent="Tryk på mikrofonen for at svare",g===10&&(v==="feedback"?$():(i.textContent="Samtalen er slut.",l.style.display="none",setTimeout(()=>j("samtale_traening"),3e3)))},1500))},y.speak(t),setTimeout(()=>{const n=setInterval(()=>{if(!x){clearInterval(n);return}y.speaking||(clearInterval(n),t.onend())},500)},1e3)}function f(e){z(),setTimeout(()=>{R(),D(`<strong>Anna:</strong> ${e}`,"anna"),K(e)},1500+Math.random()*1e3)}function U(e){const t=e.toLowerCase(),n=t.match(/\bjeg (have|køre|løbe|spise|drikke|sove|sprogskole|tale|læse|skrive|høre|se|købe|cykle|tage|møde|gå)\b/);n&&c.push({priority:2,text:`Du sagde 'jeg ${n[1]}', men udsagnsord i nutid ender på r. Husk at sige 'jeg ${n[1]}<b>r</b>'.`});const s=t.match(/\bjeg er\s+([a-zæøå\s]*?)(sprogskoler|har|spiser|kører|taler|sover|læser|møder|tager|cykler|går)\b/);if(s){const S=s[1].trim();S.split(" ").length<=4&&!S.includes("når")&&!S.includes("fordi")&&c.push({priority:2,text:`På dansk siger man normalt bare 'jeg ${s[2]}'. Man bruger ikke 'er' foran et andet udsagnsord som på engelsk.`})}t.match(/\bmed cykel\b/)&&c.push({priority:4,text:"Husk at det hedder '<b>på</b> cykel', ikke 'med cykel'."}),t.match(/\bmed bil\b/)&&c.push({priority:4,text:"Husk at det hedder '<b>i</b> bil', ikke 'med bil'."}),t.match(/\bmed tog\b/)||t.match(/\bmed bus\b/);const r=t.match(/^(i|på)\s+([a-zæøå]+)\s+(sprogskoler|har|er|taler|spiser|drikker|sover|læser|møder|tager|cykler|går)$/);r&&c.push({priority:1,text:`<strong>Manglende grundled:</strong> Du sagde '${r[0]}'. Her mangler du et grundled (f.eks. 'jeg'). Det mest naturlige er at starte med personen: '<b>Jeg ${r[3]} ${r[1]} (en/et) ${r[2]}</b>'.`});const m=t.match(/^(jeg|han|hun|vi|de)\s+(i|på|ved|tæt på|sammen med)\b/);m&&c.push({priority:2,text:`Du sagde '${m[0]}...'. Der mangler et udsagnsord! Sig f.eks. 'jeg <b>sprogskoler</b> ${m[2]}...' eller 'jeg <b>er</b> ${m[2]}...'.`});const T=t.match(/(?:^|\s)(kolleger|kunder)(?:$|\s)/);T&&!t.match(/\b(mine|vores|mange|nogle|nye|gode)\s+(kolleger|kunder)\b/)&&c.push({priority:3,text:`Når du taler om dine ${T[1]}, skal du ofte bruge ejestedord eller bestemt form: Sig f.eks. '<b>mine</b> ${T[1]}' eller '${T[1]}<b>ne</b>'.`});const o=t.match(/^(nu|her|i dag|i går|ofte|tit|nogle gange|altid|klokken [0-9]+)\s+(jeg|han|hun|vi|de|den|det)\s+(sprogskoler|har|er|taler|spiser|drikker|sover|læser|møder|tager|cykler|går)\b/);o&&c.push({priority:1,text:`<strong>Ordstilling:</strong> Du sagde '${o[1]} ${o[2]} ${o[3]}'. Husk V2-reglen! Når en sætning starter med tid, skal udsagnsord og grundled bytte plads: '<b>${o[1]} ${o[3]} ${o[2]}</b>'.`});const p=t.match(/\b(jeg|han|hun|vi|de|den|det)\s+ikke\s+(sprogskoler|har|er|taler|spiser|drikker|sover|læser|kan|vil|skal|må|møder|tager|cykler|går)\b/);p&&c.push({priority:1,text:`<strong>Ordstilling:</strong> Du sagde '${p[1]} ikke ${p[2]}'. På dansk skal 'ikke' stå <em>efter</em> udsagnsordet i hovedsætninger: '<b>${p[1]} ${p[2]} ikke</b>'.`})}function F(e){switch(D(e,"user"),v==="feedback"&&U(e),e.toLowerCase(),g){case 0:g=1,f("Spændende! Hvornår går du på sprogskole?");break;case 1:g=2,f("Det lyder godt. Hvad laver du på sprogskole?");break;case 2:g=3,f("Ah, okay. Hvor mange kursister går du sammen med?");break;case 3:g=4,f("Så er I mange! Hvad laver du i pausen?");break;case 4:g=5,f("Hyggeligt! Hvordan kommer du til sprogskole?");break;case 5:g=6,f("Det lyder dejligt. Tusind tak for snakken. Nu kender jeg din sprogskole bedre!"),v==="feedback"&&setTimeout(()=>{$()},4e3);break}}function $(){w.style.display="none",b.querySelectorAll("button").forEach(r=>{r.textContent==="Vis feedback"&&r.remove()});const t=document.createElement("div");t.className="card udtale-card",t.style.marginTop="2rem",t.style.textAlign="left";const n=document.createElement("h2");n.textContent="Feedback på samtalen 💡",n.style.marginBottom="1rem",t.appendChild(n);const s=document.createElement("p");if(s.textContent="Super flot klaret! At føre en spontan samtale er svært, men du gjorde det godt.",t.appendChild(s),c.length>0){const r=document.createElement("ul");r.style.marginTop="1rem",r.style.paddingLeft="1.5rem",r.style.lineHeight="1.5";const m=new Map;c.forEach(o=>{m.has(o.text)?o.priority<m.get(o.text).priority&&m.set(o.text,o):m.set(o.text,o)}),Array.from(m.values()).sort((o,p)=>o.priority-p.priority).slice(0,3).forEach(o=>{const p=document.createElement("li");p.innerHTML=o.text,p.style.marginBottom="0.5rem",r.appendChild(p)}),t.appendChild(r)}else{const r=document.createElement("p");r.style.color="#4caf50",r.style.marginTop="1rem",r.style.fontWeight="bold",r.textContent="Vi lagde ikke mærke til nogen typiske grammatikfejl i din tale!",t.appendChild(r)}a.appendChild(t),a.scrollTo({top:a.scrollHeight,behavior:"smooth"})}setTimeout(()=>{f("Hej! Jeg hedder Anna. Jeg vil gerne høre lidt om dit sprogskole. Hvornår møder du på sprogskole?")},500);let k=!1,C="",u=null;if(l.onclick=()=>{if(!M){if(x&&(y.cancel(),x=!1,l.classList.remove("disabled"),g===10)){v==="feedback"?$():(i.textContent="Samtalen er slut.",l.style.display="none",setTimeout(()=>j("samtale_traening"),3e3));return}if(k){k=!1,d.stop();return}try{d.start(),k=!0,l.classList.add("listening"),i.textContent="Lytter... Tal nu (tryk igen for at sende)",i.style.color="#ffeb3b",C="",u=document.createElement("div"),u.className="ai-chat-bubble user live-recording",u.innerHTML='<span class="recording-dot"></span> <em>Lytter...</em>';const e=document.createElement("div");e.className="ai-chat-wrapper user",e.id="live-recording-wrapper",e.appendChild(u),a.appendChild(e),a.scrollTo({top:a.scrollHeight,behavior:"smooth"})}catch{i.textContent="Kunne ikke starte mikrofonen.",k=!1}}},d?(d.onresult=e=>{let t="";for(let s=e.resultIndex;s<e.results.length;++s)e.results[s].isFinal?C+=e.results[s][0].transcript:t+=e.results[s][0].transcript;const n=(C+" "+t).trim();i.textContent="Hører: "+n,u&&(u.innerHTML='<span class="recording-dot"></span> '+(n||"<em>Lytter...</em>"),a.scrollTo({top:a.scrollHeight,behavior:"smooth"}))},d.onerror=e=>{if(e.error==="no-speech")return;l.classList.remove("listening"),k=!1,i.textContent="Fejl: "+e.error,i.style.color="#ff5e5b";const t=document.createElement("div");t.className="ai-chat-bubble anna",t.style.backgroundColor="rgba(255, 0, 0, 0.2)",t.style.border="1px solid red",t.innerHTML=`<em>System-info: Mikrofonen blev afbrudt af browseren (fejlkode: <strong>${e.error}</strong>).<br><br>Hvis du lige har trykket "Tillad", så er dette helt normalt for Apple-enheder. Tryk på mikrofonen én gang til for at starte optagelsen.</em>`,a.appendChild(t),a.scrollTo({top:a.scrollHeight,behavior:"smooth"});const n=document.getElementById("live-recording-wrapper");n&&n.remove(),u=null},d.onend=()=>{if(!k)return;l.classList.remove("listening"),k=!1,i.textContent="Behandler...",i.style.color="var(--text-muted)";const e=document.getElementById("live-recording-wrapper");e&&e.remove(),u=null,C.trim()!==""?F(C.trim()):i.textContent="Tryk på mikrofonen for at svare"}):(l.style.display="none",i.textContent="Din browser understøtter desværre ikke tale-genkendelse."),!document.getElementById("ai-chat-styles")){const e=document.createElement("style");e.id="ai-chat-styles",e.textContent=`
            .ai-conversation-container {
                display: flex;
                flex-direction: column;
                height: 100vh;
                padding-bottom: 20px;
            }
            .ai-chat-container {
                flex: 1;
                overflow-y: auto;
                padding: 1rem;
                display: flex;
                flex-direction: column;
                gap: 1rem;
                margin-bottom: 120px;
            }
            .ai-chat-bubble {
                max-width: 80%;
                padding: 1rem;
                border-radius: 16px;
                font-size: 1.1rem;
                line-height: 1.4;
                animation: fadeIn 0.3s ease-out forwards;
            }
            .ai-chat-wrapper {
                display: flex;
                align-items: flex-end;
                gap: 0.5rem;
                width: 100%;
            }
            .ai-chat-wrapper.anna {
                justify-content: flex-start;
            }
            .ai-chat-wrapper.user {
                justify-content: flex-end;
            }
            .ai-avatar {
                width: 40px;
                height: 40px;
                border-radius: 50%;
                object-fit: cover;
                border: 2px solid rgba(255,255,255,0.2);
                background-color: white;
            }
            .ai-chat-bubble.anna {
                background: rgba(255,255,255,0.15);
                color: #fff;
                border-bottom-left-radius: 4px;
                border: 1px solid rgba(255,255,255,0.2);
            }
            .ai-chat-bubble.user {
                background: rgba(76, 175, 80, 0.2);
                color: #fff;
                border-bottom-right-radius: 4px;
                border: 1px solid rgba(76, 175, 80, 0.4);
            }
            .ai-chat-bubble.live-recording {
                background: rgba(255, 255, 255, 0.1);
                border: 1px dashed rgba(255, 255, 255, 0.5);
                color: var(--text-muted);
            }
            .recording-dot {
                display: inline-block;
                width: 10px;
                height: 10px;
                background-color: #ff5e5b;
                border-radius: 50%;
                margin-right: 8px;
                animation: blink 1.5s infinite;
            }
            .typing-indicator {
                font-size: 1.5rem;
                letter-spacing: 2px;
                padding: 0.5rem 1rem;
            }
            .typing-indicator .dot {
                animation: blink 1.4s infinite both;
            }
            .typing-indicator .dot:nth-child(2) { animation-delay: 0.2s; }
            .typing-indicator .dot:nth-child(3) { animation-delay: 0.4s; }
            
            @keyframes blink {
                0% { opacity: 0.2; }
                20% { opacity: 1; }
                100% { opacity: 0.2; }
            }
            .ai-control-area {
                position: fixed;
                bottom: 20px;
                left: 50%;
                transform: translateX(-50%);
                width: 90%;
                max-width: 600px;
                background: rgba(0,0,0,0.8);
                backdrop-filter: blur(10px);
                border: 1px solid rgba(255,255,255,0.1);
                border-radius: 24px;
                padding: 1rem;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 0.5rem;
                z-index: 100;
            }
            .ai-status-text {
                font-size: 0.9rem;
                color: var(--text-muted);
            }
            .ai-mic-btn {
                width: 70px;
                height: 70px;
                border-radius: 50%;
                border: none;
                background: linear-gradient(135deg, #ff5e5b, #ffcc00);
                color: white;
                font-size: 2rem;
                cursor: pointer;
                box-shadow: 0 4px 15px rgba(255, 94, 91, 0.4);
                transition: transform 0.2s, box-shadow 0.2s, filter 0.2s;
            }
            .ai-mic-btn.disabled {
                filter: grayscale(100%);
                cursor: not-allowed;
            }
            .ai-mic-btn:active:not(.disabled) {
                transform: scale(0.95);
            }
            .ai-mic-btn.listening {
                animation: pulse 1.5s infinite;
            }
            @keyframes pulse {
                0% { box-shadow: 0 0 0 0 rgba(255, 94, 91, 0.7); }
                70% { box-shadow: 0 0 0 20px rgba(255, 94, 91, 0); }
                100% { box-shadow: 0 0 0 0 rgba(255, 94, 91, 0); }
            }
        `,document.head.appendChild(e)}}export{q as renderAiConversationSprogskoleView};
