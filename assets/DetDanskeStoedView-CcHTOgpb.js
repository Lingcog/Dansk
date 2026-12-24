import"./translations-bundle-fVTytiEd.js";function z(v,y){const m=document.createElement("div");if(m.className="view-container stoed-container",!document.getElementById("stoed-styles")){const e=document.createElement("style");e.id="stoed-styles",e.textContent=`
            .stoed-container {
                display: flex;
                flex-direction: column;
                min-height: 100vh;
                background-color: #1a2f27;
                color: #e0e0e0;
                font-family: sans-serif;
                position: relative;
                align-items: center;
                padding-top: 4rem;
                padding-bottom: 2rem;
            }
            .stoed-top-bar {
                padding: 1rem;
                display: flex;
                align-items: center;
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                z-index: 10;
            }
            .stoed-back-btn {
                background: none;
                border: none;
                color: #e0e0e0;
                font-size: 1.2rem;
                cursor: pointer;
            }
            .stoed-progress-text {
                position: absolute;
                top: 1.2rem;
                right: 1rem;
                font-size: 1rem;
                color: #a0b0a8;
                font-weight: bold;
            }

            .stoed-header {
                text-align: center;
                margin-bottom: 2rem;
                width: 90%;
                max-width: 600px;
            }
            .stoed-title {
                font-size: 2rem;
                color: white;
                margin-bottom: 0.5rem;
            }
            .stoed-desc {
                font-size: 1rem;
                color: #a0b0a8;
            }

            .stoed-card {
                background-color: #233b31;
                border: 2px solid #3a5c4d;
                border-radius: 12px;
                padding: 2rem;
                width: 90%;
                max-width: 500px;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 1.5rem;
                box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            }
            .stoed-sentence {
                font-size: 2rem;
                font-weight: bold;
                color: #ffffff;
                text-align: center;
            }
            .stoed-target-word {
                color: #4caf50;
            }
            .stoed-hint {
                font-size: 1rem;
                color: #8fa89b;
                font-style: italic;
                text-align: center;
            }

            /* MIC BUTTON */
            .stoed-btn-mic {
                width: 80px;
                height: 80px;
                border-radius: 50%;
                border: none;
                background-color: #4caf50;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 2.5rem;
                cursor: pointer;
                color: white;
                box-shadow: 0 4px 15px rgba(0,0,0,0.2);
                transition: transform 0.2s;
            }
            .stoed-btn-mic:active {
                transform: scale(0.9);
            }
            .stoed-btn-mic.listening {
                background-color: #f44336;
                animation: pulse-red-stoed 1.5s infinite;
            }
            @keyframes pulse-red-stoed {
                0% { box-shadow: 0 0 0 0 rgba(244, 67, 54, 0.7); }
                70% { box-shadow: 0 0 0 20px rgba(244, 67, 54, 0); }
                100% { box-shadow: 0 0 0 0 rgba(244, 67, 54, 0); }
            }

            .stoed-feedback {
                margin-top: 1rem;
                font-size: 1.2rem;
                font-weight: bold;
                min-height: 3rem;
                text-align: center;
                width: 100%;
            }

            .stoed-action-btn {
                background-color: #4caf50;
                color: white;
                border: none;
                border-radius: 20px;
                padding: 0.8rem 1.5rem;
                font-size: 1.1rem;
                font-weight: bold;
                cursor: pointer;
                transition: background-color 0.2s;
                margin-top: 1rem;
            }
            .stoed-action-btn:hover {
                background-color: #45a049;
            }
            .stoed-action-btn:active {
                transform: scale(0.95);
            }

            /* COMPLETION STYLES */
            .stoed-completion {
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                text-align: center;
                flex: 1;
                width: 90%;
            }
            .stoed-star {
                font-size: 5rem;
                margin-bottom: 1rem;
                animation: popInStoed 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            }
            @keyframes popInStoed {
                0% { transform: scale(0); }
                100% { transform: scale(1); }
            }
        `,document.head.appendChild(e)}const u=[{text:"En flok køer.",target:"køer",errorTarget:"kører"},{text:"Tre små øer.",target:"øer",errorTarget:"ører"},{text:"Ringen er gul.",target:"gul",errorTarget:"guld"},{text:"Jeg ser to stier.",target:"stier",errorTarget:"stiger"},{text:"Det er et mord.",target:"mord",errorTarget:"mor"},{text:"Det skur.",target:"skur",errorTarget:"skurer"},{text:"Bønder bor på landet.",target:"Bønder",errorTarget:"Bønner"},{text:"Send et bur.",target:"bur",errorTarget:"bua"},{text:"Vi har et bær.",target:"bær",errorTarget:"bager"}];let p=0,a=0;const w=window.SpeechRecognition||window.webkitSpeechRecognition;let n=null;w&&(n=new w,n.lang="da-DK",n.interimResults=!1,n.maxAlternatives=1);function h(){m.innerHTML="";const e=document.createElement("div");e.className="stoed-top-bar";const r=document.createElement("button");if(r.className="stoed-back-btn",r.innerHTML="← Tilbage",r.onclick=()=>{n&&n.abort(),a=0,y("traen_udtale")},e.appendChild(r),p<u.length){const s=document.createElement("div");s.className="stoed-progress-text",s.textContent=`${p+1} / ${u.length}`,e.appendChild(s)}m.appendChild(e),p<u.length?T():E()}function T(){const e=u[p],r=document.createElement("div");r.className="stoed-header";const s=document.createElement("h1");s.className="stoed-title",s.textContent="Det danske stød ⚡";const d=document.createElement("div");d.className="stoed-desc",d.textContent="Læs sætningen højt. Husk stødet, ellers fanger maskinen et helt andet ord!",r.appendChild(s),r.appendChild(d),m.appendChild(r);const o=document.createElement("div");o.className="stoed-card";const k=document.createElement("div");k.className="stoed-sentence";const L=e.text.split(" ");k.innerHTML=L.map(c=>c.replace(/[.,!?]/g,"").toLowerCase()===e.target.toLowerCase()?`<span class="stoed-target-word">${c}</span>`:c).join(" "),o.appendChild(k);const C=document.createElement("div");C.className="stoed-hint",C.textContent=`(Tip: Uden stød bliver det til "${e.errorTarget}")`,o.appendChild(C);const i=document.createElement("button");i.className="stoed-btn-mic",i.innerHTML="🎤",o.appendChild(i);const t=document.createElement("div");t.className="stoed-feedback",o.appendChild(t);const l=document.createElement("div");l.style.marginTop="0.5rem",l.style.fontSize="1.2rem",l.style.fontWeight="bold",l.style.textAlign="center",l.innerHTML=`Krav: 2 i træk <br/><span style="color:#ff9800">${a}/2</span>`,o.appendChild(l);const g=document.createElement("button");g.className="stoed-action-btn",g.textContent="Næste",g.style.display="none",g.onclick=()=>{a=0,p++,h()};let b=!1;n?(n.onresult=c=>{const x=c.results[0][0].transcript.toLowerCase();x.includes(e.target.toLowerCase())?(a++,a===1?(t.style.color="#4caf50",t.textContent=`Flot! Du ramte stødet i "${e.target}". En gang til!`,l.innerHTML='Krav: 2 i træk <br/><span style="color:#4caf50">1/2</span>'):a>=2&&(t.style.color="#4caf50",t.textContent="Perfekt!",l.innerHTML='Krav: 2 i træk <br/><span style="font-size: 2rem">🏆</span> <span style="color:#4caf50">2/2</span>',i.style.display="none",setTimeout(()=>{a=0,p++,h()},2e3))):x.includes(e.errorTarget.toLowerCase())?(a=0,l.innerHTML='Krav: 2 i træk <br/><span style="color:#ff9800">0/2</span>',t.style.color="#ff9800",t.textContent=`Hov! Jeg hørte "${e.errorTarget}". Husk at lave stød.`):(a=0,l.innerHTML='Krav: 2 i træk <br/><span style="color:#ff9800">0/2</span>',t.style.color="#ff9800",t.textContent=`Jeg hørte: "${x}". Prøv igen!`)},n.onerror=c=>{t.style.color="#f44336",c.error==="no-speech"?t.textContent="Jeg hørte ikke noget. Prøv at tale tættere på mikrofonen.":t.textContent=`Mikrofon fejl: ${c.error}`,i.classList.remove("listening"),b=!1},n.onend=()=>{i.classList.remove("listening"),b=!1},i.onclick=()=>{if(b){n.stop();return}try{n.start(),b=!0,i.classList.add("listening"),t.style.color="#ffffff",t.textContent="Lytter..."}catch(c){console.error(c),b=!1,i.classList.remove("listening")}}):(t.style.color="#f44336",t.textContent="Din browser understøtter desværre ikke mikrofon.",g.style.display="block",i.style.display="none");const f=document.createElement("button");f.className="stoed-back-btn",f.style.marginTop="1rem",f.style.fontSize="0.9rem",f.style.textDecoration="underline",f.textContent="Spring over",f.onclick=()=>{b&&n&&n.stop(),a=0,p++,h()},o.appendChild(g),o.appendChild(f),m.appendChild(o)}function E(){const e=document.createElement("div");e.className="stoed-completion";const r=document.createElement("div");r.className="stoed-star",r.textContent="🏆",e.appendChild(r);const s=document.createElement("h2");s.style.color="white",s.textContent="Fantastisk!",e.appendChild(s);const d=document.createElement("p");d.style.color="#b0c4ba",d.style.fontSize="1.2rem",d.style.marginBottom="2rem",d.textContent="Du har nu trænet det danske stød!",e.appendChild(d);const o=document.createElement("button");o.className="stoed-action-btn",o.textContent="Tilbage til menuen",o.onclick=()=>{y("traen_udtale")},e.appendChild(o),m.appendChild(e)}v.appendChild(m),h()}export{z as renderDetDanskeStoedView};
