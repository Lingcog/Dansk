import"./translations-bundle-YTSO-kTR.js";import{b as I}from"./index-DuJGEV1B.js";function G(V,$,_={}){const u=_.mode||"feedback",k=document.createElement("div");k.className="view-container ai-conversation-container";const h=document.createElement("div");h.className="top-bar",h.style.display="flex",h.style.justifyContent="space-between",h.style.width="100%";const T=document.createElement("button");if(T.className="back-btn",T.innerHTML="← Tilbage",T.onclick=()=>{window.speechSynthesis.cancel(),$("samtale_traening")},h.appendChild(T),u==="feedback"){const t=document.createElement("button");t.className="back-btn",t.style.color="#4caf50",t.style.border="2px solid #4caf50",t.style.borderRadius="20px",t.style.padding="4px 12px",t.innerHTML="Vis feedback",t.onclick=()=>{window.speechSynthesis.cancel(),N()},h.appendChild(t)}k.appendChild(h);const D=document.createElement("h1");D.textContent="Samtale med Anna",k.appendChild(D);const M=document.createElement("p");M.className="subtitle",M.textContent="Anna lytter til dig og svarer. Snak med hende om din bolig!",k.appendChild(M);const a=document.createElement("div");a.className="ai-chat-container",k.appendChild(a);const w=document.createElement("div");w.className="ai-control-area";const o=document.createElement("div");o.className="ai-status-text",o.textContent="Tryk på mikrofonen for at svare";const c=document.createElement("button");c.className="ai-mic-btn",c.innerHTML="🎤",w.appendChild(o),w.appendChild(c),k.appendChild(w),V.appendChild(k);const S=window.SpeechRecognition||window.webkitSpeechRecognition;let p=null;S&&(p=new S,p.lang="da-DK",p.interimResults=!0,p.maxAlternatives=1,p.continuous=!1);const v=window.speechSynthesis;let H=null;function B(){const t=v.getVoices();H=t.filter(n=>n.lang==="da-DK"||n.lang==="da_DK")[0]||t[0]}B(),v.onvoiceschanged!==void 0&&(v.onvoiceschanged=B);let m=0,d=[],x=!1;function A(t,e){const n=document.createElement("div");if(n.className=`ai-chat-wrapper ${e}`,e==="anna"){const r=document.createElement("img");r.src=I+"assets/anna_shopping_vector.png",r.className="ai-avatar",n.appendChild(r)}const s=document.createElement("div");s.className=`ai-chat-bubble ${e}`,s.innerHTML=t,n.appendChild(s),a.appendChild(n),setTimeout(()=>{a.scrollTo({top:a.scrollHeight,behavior:"smooth"})},100)}function z(){const t=document.createElement("div");t.className="ai-chat-wrapper anna typing-indicator-wrapper",t.id="typing-indicator";const e=document.createElement("img");e.src=I+"assets/anna_shopping_vector.png",e.className="ai-avatar",t.appendChild(e);const n=document.createElement("div");n.className="ai-chat-bubble anna typing-indicator",n.innerHTML='<span class="dot">.</span><span class="dot">.</span><span class="dot">.</span>',t.appendChild(n),a.appendChild(t),a.scrollTo({top:a.scrollHeight,behavior:"smooth"})}function R(){const t=document.getElementById("typing-indicator");t&&t.remove()}let L=!1;function K(t){H||B(),x=!0,c.classList.add("disabled"),o.textContent="Anna taler...";const e=new SpeechSynthesisUtterance(t);window.activeUtterance=e,H&&(e.voice=H),e.lang="da-DK",e.rate=.9,e.pitch=1,e.onend=()=>{x&&(x=!1,L=!0,o.textContent="Gør mikrofonen klar...",setTimeout(()=>{L=!1,c.classList.remove("disabled"),o.textContent="Tryk på mikrofonen for at svare",m===8&&(u==="feedback"?N():(o.textContent="Samtalen er slut.",c.style.display="none",setTimeout(()=>$("samtale_traening"),3e3)))},1500))},v.speak(e),setTimeout(()=>{const n=setInterval(()=>{if(!x){clearInterval(n);return}v.speaking||(clearInterval(n),e.onend())},500)},1e3)}function l(t){z(),setTimeout(()=>{R(),A(`<strong>Anna:</strong> ${t}`,"anna"),K(t)},1500+Math.random()*1e3)}function O(t){const e=t.toLowerCase(),n=e.match(/\bjeg (bo|have|køre|løbe|spise|drikke|sove|arbejde|tale|læse|skrive|høre|se|købe|cykle)\b/);n&&d.push({priority:2,text:`Du sagde 'jeg ${n[1]}', men udsagnsord i nutid ender på r. Husk at sige 'jeg ${n[1]}<b>r</b>'.`}),e.match(/\b(en hus|en værelse|en køkken|en badeværelse|en vindue)\b/)&&d.push({priority:3,text:"Husk at nogle bolig-ord er intetkøn (t-ord). Det hedder '<b>et</b> hus/værelse/køkken/badeværelse/vindue'."}),e.match(/\b(et lejlighed|et altan|et have|et seng|et dør)\b/)&&d.push({priority:3,text:"Husk at 'lejlighed', 'altan', 'have', 'seng' og 'dør' er fælleskøn (n-ord). Det hedder f.eks. '<b>en</b> lejlighed'."});const s=e.match(/\bjeg er\s+([a-zæøå\s]*?)(bor|har|spiser|kører|arbejder|taler|sover|læser)\b/);if(s){const E=s[1].trim();E.split(" ").length<=4&&!E.includes("når")&&!E.includes("fordi")&&d.push({priority:2,text:`På dansk siger man normalt bare 'jeg ${s[2]}'. Man bruger ikke 'er' foran et andet udsagnsord som på engelsk.`})}const r=e.match(/(?:^|\s)(bolig|lejlighed|hus|værelse|køkken|badeværelse|altan)\s+(er|ligger|har)\b/);if(r){const E=e.indexOf(r[0]),F=e.substring(0,E).trim().split(" ").pop();["en","et","min","mit","din","dit","vores","hans","hendes","den","det"].includes(F)||d.push({priority:3,text:`Husk at sætte et lille ord foran '${r[1]}'. For eksempel '<b>min</b> ${r[1]}', '<b>en/et</b> ${r[1]}' eller '<b>den/det</b> ${r[1]}'.`})}e.match(/(?:^|\s)bolig\s+(tæt på|ved|i|på)/)&&d.push({priority:2,text:"Du sagde 'bolig tæt på/ved...'. Husk at der mangler både et udsagnsord og et lille ord foran bolig. Sig f.eks. '<b>min</b> bolig <b>ligger</b> tæt på...'."}),e.match(/\bsammen med familie\b/)&&d.push({priority:3,text:"Husk endelsen: Det hedder 'sammen med <b>min</b> familie' eller 'sammen med famili<b>en</b>'."}),e.match(/(?:^|\s)naboer(?:$|\s)/)&&!e.match(/\b(mine|vores)\s+naboer\b/)&&d.push({priority:3,text:"Når du taler om dine egne naboer, skal du huske bestemt form eller ejestedord: Sig '<b>mine</b> naboer' eller 'naboer<b>ne</b>'."});const b=e.match(/^(i|på)\s+([a-zæøå]+)\s+(bor|har|er|taler|arbejder|spiser|drikker|sover|læser)$/);b&&d.push({priority:1,text:`<strong>Manglende grundled:</strong> Du sagde '${b[0]}'. Her mangler du et grundled (f.eks. 'jeg'). Det mest naturlige er at starte med personen: '<b>Jeg ${b[3]} ${b[1]} (en/et) ${b[2]}</b>'.`});const j=e.match(/^(jeg|han|hun|vi|de)\s+(i|på|ved|tæt på|sammen med)\b/);j&&d.push({priority:2,text:`Du sagde '${j[0]}...'. Der mangler et udsagnsord! Sig f.eks. 'jeg <b>bor</b> ${j[2]}...' eller 'jeg <b>er</b> ${j[2]}...'.`});const i=e.match(/^(nu|her|i dag|i går|ofte|tit|nogle gange|altid)\s+(jeg|han|hun|vi|de|den|det)\s+(bor|har|er|taler|arbejder|spiser|drikker|sover|læser)\b/);i&&d.push({priority:1,text:`<strong>Ordstilling:</strong> Du sagde '${i[1]} ${i[2]} ${i[3]}'. Husk V2-reglen! Når en sætning starter med tid eller sted, skal udsagnsord og grundled bytte plads: '<b>${i[1]} ${i[3]} ${i[2]}</b>'.`});const g=e.match(/\b(jeg|han|hun|vi|de|den|det)\s+ikke\s+(bor|har|er|taler|arbejder|spiser|drikker|sover|læser|kan|vil|skal|må)\b/);g&&d.push({priority:1,text:`<strong>Ordstilling:</strong> Du sagde '${g[1]} ikke ${g[2]}'. På dansk skal 'ikke' stå <em>efter</em> udsagnsordet i hovedsætninger: '<b>${g[1]} ${g[2]} ikke</b>'.`})}function U(t){A(t,"user"),u==="feedback"&&O(t);const e=t.toLowerCase();switch(m){case 0:u==="forgiving"||e.includes("hus")?(m=1,l("Det lyder dejligt. Hvor stort er det, du bor i?")):e.includes("lejlighed")?(m=1,l("En lejlighed kan være rigtig hyggelig. Hvor stor er din lejlighed?")):l("Undskyld, der var lidt støj på linjen. Bor du i et hus eller en lejlighed?");break;case 1:m=2,l("Ah, okay. Bor du alene eller sammen med nogen?");break;case 2:u==="forgiving"||e.includes("alene")||e.includes("sammen")||e.includes("kone")||e.includes("mand")||e.includes("kæreste")||e.includes("børn")||e.includes("familie")||e.includes("ven")?(m=3,l("Det er dejligt. Har du naboer?")):l("Okay. Jeg forstod vist ikke helt. Bor du alene, eller bor du sammen med nogen?");break;case 3:u==="forgiving"||e.includes("ja")?(m=4,l("Er du glad for dine naboer?")):e.includes("nej")?(m=6,l("Okay. Men er du generelt glad for at bo der?")):l("Jeg hørte det ikke. Har du naboer, ja eller nej?");break;case 4:m=5,l("Hvorfor er du glad eller ikke glad for dine naboer?");break;case 5:m=6,l("Det forstår jeg godt. Er du generelt glad for din bolig?");break;case 6:u==="forgiving"||e.includes("ja")||e.includes("nej")||e.includes("meget")||e.includes("god")?(m=7,l("Hvorfor er du glad eller ikke glad for din bolig?")):l("Er du glad for din bolig?");break;case 7:m=8,l("Det giver god mening. Tusind tak for snakken. Det var rigtig hyggeligt!");break}}function N(){w.style.display="none",h.querySelectorAll("button").forEach(r=>{r.textContent==="Vis feedback"&&r.remove()});const e=document.createElement("div");e.className="card udtale-card",e.style.marginTop="2rem",e.style.textAlign="left";const n=document.createElement("h2");n.textContent="Feedback på samtalen 💡",n.style.marginBottom="1rem",e.appendChild(n);const s=document.createElement("p");if(s.textContent="Super flot klaret! At føre en spontan samtale er svært, men du gjorde det godt.",e.appendChild(s),d.length>0){const r=document.createElement("ul");r.style.marginTop="1rem",r.style.paddingLeft="1.5rem",r.style.lineHeight="1.5";const b=new Map;d.forEach(i=>{b.has(i.text)?i.priority<b.get(i.text).priority&&b.set(i.text,i):b.set(i.text,i)}),Array.from(b.values()).sort((i,g)=>i.priority-g.priority).slice(0,3).forEach(i=>{const g=document.createElement("li");g.innerHTML=i.text,g.style.marginBottom="0.5rem",r.appendChild(g)}),e.appendChild(r)}else{const r=document.createElement("p");r.style.color="#4caf50",r.style.marginTop="1rem",r.style.fontWeight="bold",r.textContent="Vi lagde ikke mærke til nogen typiske grammatikfejl i din tale!",e.appendChild(r)}a.appendChild(e),a.scrollTo({top:a.scrollHeight,behavior:"smooth"})}setTimeout(()=>{l("Hej! Jeg hedder Anna. Bor du i hus eller lejlighed?")},500);let y=!1,C="",f=null;if(c.onclick=()=>{if(!L){if(x&&(v.cancel(),x=!1,c.classList.remove("disabled"),m===8)){u==="feedback"?N():(o.textContent="Samtalen er slut.",c.style.display="none",setTimeout(()=>$("samtale_traening"),3e3));return}if(y){y=!1,p.stop();return}try{p.start(),y=!0,c.classList.add("listening"),o.textContent="Lytter... Tal nu (tryk igen for at sende)",o.style.color="#ffeb3b",C="",f=document.createElement("div"),f.className="ai-chat-bubble user live-recording",f.innerHTML='<span class="recording-dot"></span> <em>Lytter...</em>';const t=document.createElement("div");t.className="ai-chat-wrapper user",t.id="live-recording-wrapper",t.appendChild(f),a.appendChild(t),a.scrollTo({top:a.scrollHeight,behavior:"smooth"})}catch{o.textContent="Kunne ikke starte mikrofonen.",y=!1}}},p?(p.onresult=t=>{let e="";for(let s=t.resultIndex;s<t.results.length;++s)t.results[s].isFinal?C+=t.results[s][0].transcript:e+=t.results[s][0].transcript;const n=(C+" "+e).trim();o.textContent="Hører: "+n,f&&(f.innerHTML='<span class="recording-dot"></span> '+(n||"<em>Lytter...</em>"),a.scrollTo({top:a.scrollHeight,behavior:"smooth"}))},p.onerror=t=>{if(t.error==="no-speech")return;c.classList.remove("listening"),y=!1,o.textContent="Fejl: "+t.error,o.style.color="#ff5e5b";const e=document.createElement("div");e.className="ai-chat-bubble anna",e.style.backgroundColor="rgba(255, 0, 0, 0.2)",e.style.border="1px solid red",e.innerHTML=`<em>System-info: Mikrofonen blev afbrudt af browseren (fejlkode: <strong>${t.error}</strong>).<br><br>Hvis du lige har trykket "Tillad", så er dette helt normalt for Apple-enheder. Tryk på mikrofonen én gang til for at starte optagelsen.</em>`,a.appendChild(e),a.scrollTo({top:a.scrollHeight,behavior:"smooth"});const n=document.getElementById("live-recording-wrapper");n&&n.remove(),f=null},p.onend=()=>{if(!y)return;c.classList.remove("listening"),y=!1,o.textContent="Behandler...",o.style.color="var(--text-muted)";const t=document.getElementById("live-recording-wrapper");t&&t.remove(),f=null,C.trim()!==""?U(C.trim()):o.textContent="Tryk på mikrofonen for at svare"}):(c.style.display="none",o.textContent="Din browser understøtter desværre ikke tale-genkendelse."),!document.getElementById("ai-chat-styles")){const t=document.createElement("style");t.id="ai-chat-styles",t.textContent=`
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
        `,document.head.appendChild(t)}}export{G as renderAiConversationView};
