import{h as w,a9 as i,ab as v}from"./translations-bundle-YTSO-kTR.js";import{r as y}from"./GrammarMenu-D8hsaq71.js";import{r as d}from"./designSystemIcons-BbycS5p3.js";function E(k,l){const e=document.createElement("div");e.className="view-container artikler-view";const m=document.createElement("div");m.className="top-bar";const a=document.createElement("button");a.className="back-btn",a.textContent="← "+w("back"),a.onclick=()=>l("pronomen",{subPath:"artikler_menu"}),m.appendChild(a),e.appendChild(m),e.appendChild(y("kendeord",l));const f=document.createElement("h1");f.innerHTML=`En/et? (Artikler)${i("artikler_title")}`;const p=document.createElement("div");p.className="subtitle",p.innerHTML=`Lær at vælge det rigtige kendeord (artikel) til navneord.${i("artikler_subtitle")}`,e.appendChild(f),e.appendChild(p);const n=document.createElement("div");n.className="exercise-container",e.appendChild(n);const o=[{word:"bil",correct:"en",dsIcon:"car"},{word:"hus",correct:"et",dsIcon:"home"},{word:"barn",correct:"et",dsIcon:"baby"},{word:"kop",correct:"en",dsIcon:"coffee"},{word:"æble",correct:"et",dsIcon:"apple"},{word:"stol",correct:"en",dsIcon:"chair"}];let h=0,b=0;function u(){if(n.innerHTML="",h>=o.length){g();return}const t=o[h],r=document.createElement("div");r.className="step-content animate-in",r.innerHTML=`
            <div class="visual-cue">
                <div class="stickman-container">
                    <svg viewBox="0 0 100 100" class="mini-stickman">
                        <circle cx="50" cy="30" r="8" stroke="white" stroke-width="2" fill="none"/>
                        <line x1="50" y1="38" x2="50" y2="70" stroke="white" stroke-width="2"/>
                        <line x1="50" y1="45" x2="70" y2="35" stroke="white" stroke-width="2"/>
                        <line x1="50" y1="45" x2="30" y2="55" stroke="white" stroke-width="2"/>
                        <line x1="50" y1="70" x2="40" y2="90" stroke="white" stroke-width="2"/>
                        <line x1="50" y1="70" x2="60" y2="90" stroke="white" stroke-width="2"/>
                    </svg>
                    <div class="object-bubble">
                        <span style="color: #0f172a; display: flex; align-items: center; justify-content: center;">
                            ${d(t.dsIcon,"",{size:30})}
                        </span>
                    </div>
                </div>
            </div>
            <h3>Hvad hedder det?${i("artikler_question")}</h3>
            <div class="word-display">____ ${t.word}</div>
            <div class="options-grid">
                <button class="option-btn" data-val="en">En</button>
                <button class="option-btn" data-val="et">Et</button>
            </div>
            <div class="feedback-area" id="feedback"></div>
        `,n.appendChild(r),r.querySelectorAll(".option-btn").forEach(s=>{s.onclick=()=>{const x=s.dataset.val,c=r.querySelector("#feedback");x===t.correct?(c.innerHTML=`
                        <div class="feedback-correct-row" style="display: flex; flex-direction: column; align-items: center;">
                            <span style="display: inline-flex; align-items: center; gap: 0.35rem; color: #4ade80; font-weight: 700;">
                                ${d("check","",{size:18})} Korrekt!
                            </span>
                            ${i("artikler_correct")}
                        </div>
                    `,c.className="feedback-area success",b++,s.classList.add("correct"),setTimeout(()=>{h++,u()},1100)):(c.innerHTML=`
                        <div class="feedback-wrong-row" style="display: flex; flex-direction: column; align-items: center;">
                            <span style="display: inline-flex; align-items: center; gap: 0.35rem; color: #f87171; font-weight: 700;">
                                ${d("alertTriangle","",{size:18})} Prøv igen!
                            </span>
                            ${i("artikler_wrong")}
                        </div>
                    `,c.className="feedback-area error",s.classList.add("wrong"))}})}function g(){n.innerHTML=`
            <div class="step-content final-step animate-in">
                <div class="success-icon" style="color: #4ade80; display: flex; justify-content: center; margin-bottom: 0.75rem;">
                    ${d("check","",{size:48})}
                </div>
                <h2>Flot gået!${i("artikler_done_title")}</h2>
                <p>Du fik ${b} ud af ${o.length} rigtige.${i("artikler_done_desc",{score:b,total:o.length})}</p>
                <button class="gemini-btn" id="finish-btn">Afslut ${v("artikler_finish_btn")}</button>
            </div>
        `,n.querySelector("#finish-btn").onclick=()=>l("pronomen",{subPath:"artikler_menu"})}if(u(),!document.getElementById("artikler-styles")){const t=document.createElement("style");t.id="artikler-styles",t.textContent=`
            .artikler-view .visual-cue {
                display: flex;
                flex-direction: column;
                align-items: center;
                margin-bottom: 2rem;
            }
            .artikler-view .ds-icon-emoji {
                display: none !important;
            }
            .artikler-view .ds-icon-svg {
                display: inline-flex !important;
                align-items: center;
                justify-content: center;
                vertical-align: middle;
            }
            .stickman-container {
                position: relative;
                width: 150px;
                height: 150px;
            }
            @media (max-width: 600px) {
                .stickman-container { width: 120px; height: 120px; }
            }
            .mini-stickman {
                width: 100%;
                height: 100%;
            }
            .object-bubble {
                position: absolute;
                top: 5px;
                right: -10px;
                background: white;
                border-radius: 50%;
                width: 60px;
                height: 60px;
                display: flex;
                align-items: center;
                justify-content: center;
                box-shadow: 0 5px 15px rgba(0,0,0,0.3);
                animation: float 3s ease-in-out infinite;
            }
            @media (max-width: 600px) {
                .object-bubble { width: 50px; height: 50px; right: -5px; }
            }
            @keyframes float {
                0%, 100% { transform: translateY(0); }
                50% { transform: translateY(-10px); }
            }
            .word-display {
                font-size: 2.5rem;
                font-weight: 700;
                margin: 2rem 0;
                color: #fff;
            }
            @media (max-width: 600px) {
                .word-display { font-size: 1.8rem; margin: 1.5rem 0; }
            }
            .options-grid {
                display: flex;
                gap: 1.5rem;
                justify-content: center;
                margin-bottom: 2rem;
            }
            @media (max-width: 600px) {
                .options-grid { gap: 1rem; margin-bottom: 1.5rem; }
            }
            .option-btn {
                background: rgba(255,255,255,0.1);
                border: 2px solid rgba(255,255,255,0.2);
                color: white;
                padding: 1.5rem 3rem;
                font-size: 1.5rem;
                font-weight: 700;
                border-radius: 20px;
                cursor: pointer;
                transition: all 0.2s;
                min-width: 120px;
            }
            @media (max-width: 600px) {
                .option-btn { padding: 1rem 2rem; font-size: 1.2rem; border-radius: 16px; min-width: 100px; }
            }
            .option-btn:hover { background: rgba(255,255,255,0.2); }
            .option-btn.correct { background: #4CAF50; border-color: #4CAF50; }
            .option-btn.wrong { background: #F44336; border-color: #F44336; }
            
            .feedback-area {
                min-height: 48px;
                font-size: 1.15rem;
                font-weight: 600;
                margin-top: 1rem;
            }
            @media (max-width: 600px) {
                .feedback-area { font-size: 1rem; min-height: 40px; }
            }
            .feedback-area.success { color: #4CAF50; }
            .feedback-area.error { color: #F44336; }
        `,document.head.appendChild(t)}k.appendChild(e)}export{E as renderArtiklerView};
