import"./translations-bundle-YTSO-kTR.js";import{b as I}from"./index-e03Q-tNX.js";function W(V,H,_={}){const E=_.mode||"feedback",f=document.createElement("div");f.className="view-container ai-conversation-container";const u=document.createElement("div");u.className="top-bar",u.style.display="flex",u.style.justifyContent="space-between",u.style.width="100%";const T=document.createElement("button");if(T.className="back-btn",T.innerHTML="← Tilbage",T.onclick=()=>{window.speechSynthesis.cancel(),H("samtale_traening")},u.appendChild(T),E==="feedback"){const e=document.createElement("button");e.className="back-btn",e.style.color="#4caf50",e.style.border="2px solid #4caf50",e.style.borderRadius="20px",e.style.padding="4px 12px",e.innerHTML="Vis feedback",e.onclick=()=>{window.speechSynthesis.cancel(),N()},u.appendChild(e)}f.appendChild(u);const S=document.createElement("h1");S.textContent="Samtale med Anna",f.appendChild(S);const $=document.createElement("p");$.className="subtitle",$.textContent="Anna lytter til dig og svarer. Snak med hende om din bolig!",f.appendChild($);const a=document.createElement("div");a.className="ai-chat-container",f.appendChild(a);const x=document.createElement("div");x.className="ai-control-area";const o=document.createElement("div");o.className="ai-status-text",o.textContent="Tryk på mikrofonen for at svare";const l=document.createElement("button");l.className="ai-mic-btn",l.innerHTML="🎤",x.appendChild(o),x.appendChild(l),f.appendChild(x),V.appendChild(f);const D=window.SpeechRecognition||window.webkitSpeechRecognition;let c=null;D&&(c=new D,c.lang="da-DK",c.interimResults=!0,c.maxAlternatives=1,c.continuous=!1);const y=window.speechSynthesis;let j=null;function L(){const e=y.getVoices();j=e.filter(n=>n.lang==="da-DK"||n.lang==="da_DK")[0]||e[0]}L(),y.onvoiceschanged!==void 0&&(y.onvoiceschanged=L);let d=0,p=[],v=!1;function A(e,t){const n=document.createElement("div");if(n.className=`ai-chat-wrapper ${t}`,t==="anna"){const r=document.createElement("img");r.src=I+"assets/anna_shopping_vector.png",r.className="ai-avatar",n.appendChild(r)}const s=document.createElement("div");s.className=`ai-chat-bubble ${t}`,s.innerHTML=e,n.appendChild(s),a.appendChild(n),setTimeout(()=>{a.scrollTo({top:a.scrollHeight,behavior:"smooth"})},100)}function z(){const e=document.createElement("div");e.className="ai-chat-wrapper anna typing-indicator-wrapper",e.id="typing-indicator";const t=document.createElement("img");t.src=I+"assets/anna_shopping_vector.png",t.className="ai-avatar",e.appendChild(t);const n=document.createElement("div");n.className="ai-chat-bubble anna typing-indicator",n.innerHTML='<span class="dot">.</span><span class="dot">.</span><span class="dot">.</span>',e.appendChild(n),a.appendChild(e),a.scrollTo({top:a.scrollHeight,behavior:"smooth"})}function K(){const e=document.getElementById("typing-indicator");e&&e.remove()}let M=!1;function R(e){j||L(),v=!0,l.classList.add("disabled"),o.textContent="Anna taler...";const t=new SpeechSynthesisUtterance(e);window.activeUtterance=t,j&&(t.voice=j),t.lang="da-DK",t.rate=.9,t.pitch=1,t.onend=()=>{v&&(v=!1,M=!0,o.textContent="Gør mikrofonen klar...",setTimeout(()=>{M=!1,l.classList.remove("disabled"),o.textContent="Tryk på mikrofonen for at svare",d===10&&(E==="feedback"?N():(o.textContent="Samtalen er slut.",l.style.display="none",setTimeout(()=>H("samtale_traening"),3e3)))},1500))},y.speak(t),setTimeout(()=>{const n=setInterval(()=>{if(!v){clearInterval(n);return}y.speaking||(clearInterval(n),t.onend())},500)},1e3)}function m(e){z(),setTimeout(()=>{K(),A(`<strong>Anna:</strong> ${e}`,"anna"),R(e)},1500+Math.random()*1e3)}function F(e){const t=e.toLowerCase(),n=t.match(/\bjeg (have|køre|løbe|spise|drikke|sove|arbejde|tale|læse|skrive|høre|se|købe|cykle|tage|møde|gå)\b/);n&&p.push({priority:2,text:`Du sagde 'jeg ${n[1]}', men udsagnsord i nutid ender på r. Husk at sige 'jeg ${n[1]}<b>r</b>'.`});const s=t.match(/\bjeg er\s+([a-zæøå\s]*?)(arbejder|har|spiser|kører|taler|sover|læser|møder|tager|cykler|går)\b/);if(s){const B=s[1].trim();B.split(" ").length<=4&&!B.includes("når")&&!B.includes("fordi")&&p.push({priority:2,text:`På dansk siger man normalt bare 'jeg ${s[2]}'. Man bruger ikke 'er' foran et andet udsagnsord som på engelsk.`})}t.match(/\bmed cykel\b/)&&p.push({priority:4,text:"Husk at det hedder '<b>på</b> cykel', ikke 'med cykel'."}),t.match(/\bmed bil\b/)&&p.push({priority:4,text:"Husk at det hedder '<b>i</b> bil', ikke 'med bil'."}),t.match(/\bmed tog\b/)||t.match(/\bmed bus\b/);const r=t.match(/^(i|på)\s+([a-zæøå]+)\s+(arbejder|har|er|taler|spiser|drikker|sover|læser|møder|tager|cykler|går)$/);r&&p.push({priority:1,text:`<strong>Manglende grundled:</strong> Du sagde '${r[0]}'. Her mangler du et grundled (f.eks. 'jeg'). Det mest naturlige er at starte med personen: '<b>Jeg ${r[3]} ${r[1]} (en/et) ${r[2]}</b>'.`});const g=t.match(/^(jeg|han|hun|vi|de)\s+(i|på|ved|tæt på|sammen med)\b/);g&&p.push({priority:2,text:`Du sagde '${g[0]}...'. Der mangler et udsagnsord! Sig f.eks. 'jeg <b>arbejder</b> ${g[2]}...' eller 'jeg <b>er</b> ${g[2]}...'.`});const C=t.match(/(?:^|\s)(kolleger|kunder)(?:$|\s)/);C&&!t.match(/\b(mine|vores|mange|nogle|nye|gode)\s+(kolleger|kunder)\b/)&&p.push({priority:3,text:`Når du taler om dine ${C[1]}, skal du ofte bruge ejestedord eller bestemt form: Sig f.eks. '<b>mine</b> ${C[1]}' eller '${C[1]}<b>ne</b>'.`});const i=t.match(/^(nu|her|i dag|i går|ofte|tit|nogle gange|altid|klokken [0-9]+)\s+(jeg|han|hun|vi|de|den|det)\s+(arbejder|har|er|taler|spiser|drikker|sover|læser|møder|tager|cykler|går)\b/);i&&p.push({priority:1,text:`<strong>Ordstilling:</strong> Du sagde '${i[1]} ${i[2]} ${i[3]}'. Husk V2-reglen! Når en sætning starter med tid, skal udsagnsord og grundled bytte plads: '<b>${i[1]} ${i[3]} ${i[2]}</b>'.`});const b=t.match(/\b(jeg|han|hun|vi|de|den|det)\s+ikke\s+(arbejder|har|er|taler|spiser|drikker|sover|læser|kan|vil|skal|må|møder|tager|cykler|går)\b/);b&&p.push({priority:1,text:`<strong>Ordstilling:</strong> Du sagde '${b[1]} ikke ${b[2]}'. På dansk skal 'ikke' stå <em>efter</em> udsagnsordet i hovedsætninger: '<b>${b[1]} ${b[2]} ikke</b>'.`})}function O(e){switch(A(e,"user"),E==="feedback"&&F(e),e.toLowerCase(),d){case 0:d=1,m("Okay. Hvor mange timer arbejder du om ugen?");break;case 1:d=2,m("Det lyder spændende. Hvad laver du på dit arbejde?");break;case 2:d=3,m("Ah, okay. Hvor mange kolleger har du?");break;case 3:d=4,m("Det er dejligt. Hvor kommer dine kolleger fra?");break;case 4:d=5,m("Spændende. Hvad laver du i dine pauser?");break;case 5:d=6,m("Det lyder hyggeligt. Hvor mange pauser har du om dagen?");break;case 6:d=7,m("Okay. Hvordan kommer du på arbejde?");break;case 7:d=8,m("Fint. Kan du lide dit arbejde?");break;case 8:d=9,m("Hvorfor kan du lide eller ikke lide det?");break;case 9:d=10,m("Det giver god mening. Tusind tak for snakken. Det var rigtig hyggeligt!");break}}function N(){x.style.display="none",u.querySelectorAll("button").forEach(r=>{r.textContent==="Vis feedback"&&r.remove()});const t=document.createElement("div");t.className="card udtale-card",t.style.marginTop="2rem",t.style.textAlign="left";const n=document.createElement("h2");n.textContent="Feedback på samtalen 💡",n.style.marginBottom="1rem",t.appendChild(n);const s=document.createElement("p");if(s.textContent="Super flot klaret! At føre en spontan samtale er svært, men du gjorde det godt.",t.appendChild(s),p.length>0){const r=document.createElement("ul");r.style.marginTop="1rem",r.style.paddingLeft="1.5rem",r.style.lineHeight="1.5";const g=new Map;p.forEach(i=>{g.has(i.text)?i.priority<g.get(i.text).priority&&g.set(i.text,i):g.set(i.text,i)}),Array.from(g.values()).sort((i,b)=>i.priority-b.priority).slice(0,3).forEach(i=>{const b=document.createElement("li");b.innerHTML=i.text,b.style.marginBottom="0.5rem",r.appendChild(b)}),t.appendChild(r)}else{const r=document.createElement("p");r.style.color="#4caf50",r.style.marginTop="1rem",r.style.fontWeight="bold",r.textContent="Vi lagde ikke mærke til nogen typiske grammatikfejl i din tale!",t.appendChild(r)}a.appendChild(t),a.scrollTo({top:a.scrollHeight,behavior:"smooth"})}setTimeout(()=>{m("Hej! Jeg hedder Anna. Jeg vil gerne høre lidt om dit arbejde. Hvornår møder du på arbejde?")},500);let k=!1,w="",h=null;if(l.onclick=()=>{if(!M){if(v&&(y.cancel(),v=!1,l.classList.remove("disabled"),d===10)){E==="feedback"?N():(o.textContent="Samtalen er slut.",l.style.display="none",setTimeout(()=>H("samtale_traening"),3e3));return}if(k){k=!1,c.stop();return}try{c.start(),k=!0,l.classList.add("listening"),o.textContent="Lytter... Tal nu (tryk igen for at sende)",o.style.color="#ffeb3b",w="",h=document.createElement("div"),h.className="ai-chat-bubble user live-recording",h.innerHTML='<span class="recording-dot"></span> <em>Lytter...</em>';const e=document.createElement("div");e.className="ai-chat-wrapper user",e.id="live-recording-wrapper",e.appendChild(h),a.appendChild(e),a.scrollTo({top:a.scrollHeight,behavior:"smooth"})}catch{o.textContent="Kunne ikke starte mikrofonen.",k=!1}}},c?(c.onresult=e=>{let t="";for(let s=e.resultIndex;s<e.results.length;++s)e.results[s].isFinal?w+=e.results[s][0].transcript:t+=e.results[s][0].transcript;const n=(w+" "+t).trim();o.textContent="Hører: "+n,h&&(h.innerHTML='<span class="recording-dot"></span> '+(n||"<em>Lytter...</em>"),a.scrollTo({top:a.scrollHeight,behavior:"smooth"}))},c.onerror=e=>{if(e.error==="no-speech")return;l.classList.remove("listening"),k=!1,o.textContent="Fejl: "+e.error,o.style.color="#ff5e5b";const t=document.createElement("div");t.className="ai-chat-bubble anna",t.style.backgroundColor="rgba(255, 0, 0, 0.2)",t.style.border="1px solid red",t.innerHTML=`<em>System-info: Mikrofonen blev afbrudt af browseren (fejlkode: <strong>${e.error}</strong>).<br><br>Hvis du lige har trykket "Tillad", så er dette helt normalt for Apple-enheder. Tryk på mikrofonen én gang til for at starte optagelsen.</em>`,a.appendChild(t),a.scrollTo({top:a.scrollHeight,behavior:"smooth"});const n=document.getElementById("live-recording-wrapper");n&&n.remove(),h=null},c.onend=()=>{if(!k)return;l.classList.remove("listening"),k=!1,o.textContent="Behandler...",o.style.color="var(--text-muted)";const e=document.getElementById("live-recording-wrapper");e&&e.remove(),h=null,w.trim()!==""?O(w.trim()):o.textContent="Tryk på mikrofonen for at svare"}):(l.style.display="none",o.textContent="Din browser understøtter desværre ikke tale-genkendelse."),!document.getElementById("ai-chat-styles")){const e=document.createElement("style");e.id="ai-chat-styles",e.textContent=`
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
        `,document.head.appendChild(e)}}export{W as renderAiConversationArbejdeView};
