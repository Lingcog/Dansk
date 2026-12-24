import"./translations-bundle-YTSO-kTR.js";import{b as K}from"./index-CfYM68Hl.js";function ae(U,N,B={}){const p=document.createElement("div");if(p.className="view-container vokaler-container",!document.getElementById("vokaler-styles")){const e=document.createElement("style");e.id="vokaler-styles",e.textContent=`
            .vokaler-container {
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
            .vokaler-top-bar {
                padding: 1rem;
                display: flex;
                align-items: center;
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                z-index: 10;
            }
            .vokaler-back-btn {
                background: none;
                border: none;
                color: #e0e0e0;
                font-size: 1.2rem;
                cursor: pointer;
            }
            .vokaler-progress-text {
                position: absolute;
                top: 1.2rem;
                right: 1rem;
                font-size: 1rem;
                color: #a0b0a8;
                font-weight: bold;
            }

            /* MENU STYLES */
            .vokaler-menu {
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 1.5rem;
                width: 90%;
                max-width: 400px;
                margin-top: 2rem;
            }
            .vokaler-menu-title {
                font-size: 2rem;
                color: white;
                margin-bottom: 1rem;
            }
            .vokaler-level-btn {
                width: 100%;
                background-color: #233b31;
                border: 2px solid #3a5c4d;
                border-radius: 12px;
                padding: 1.5rem;
                font-size: 1.2rem;
                color: white;
                cursor: pointer;
                transition: transform 0.2s, background-color 0.2s;
                text-align: left;
                display: flex;
                flex-direction: column;
            }
            .vokaler-level-btn:hover {
                background-color: #2a473a;
            }
            .vokaler-level-btn:active {
                transform: scale(0.98);
            }
            .vokaler-level-title {
                font-weight: bold;
                font-size: 1.3rem;
                margin-bottom: 0.3rem;
            }
            .vokaler-level-desc {
                font-size: 0.9rem;
                color: #a0b0a8;
            }

            /* EXERCISE STYLES */
            .vokaler-header-text {
                font-size: 2.5rem;
                font-weight: bold;
                margin-bottom: 2rem;
                color: #ffffff;
                text-align: center;
                max-width: 90%;
            }
            
            .vokaler-action-area {
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 2rem;
                width: 100%;
            }

            .vokaler-listen-btn {
                background-color: #64b5f6;
                color: white;
                border: none;
                border-radius: 20px;
                padding: 1rem 2.5rem;
                font-size: 1.2rem;
                font-weight: bold;
                cursor: pointer;
                display: flex;
                align-items: center;
                gap: 0.5rem;
                box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            }
            .vokaler-listen-btn:active {
                transform: scale(0.95);
            }

            .vokaler-btn-mic {
                width: 90px;
                height: 90px;
                border-radius: 50%;
                border: none;
                background-color: #4caf50;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 3rem;
                cursor: pointer;
                color: white;
                box-shadow: 0 4px 15px rgba(0,0,0,0.2);
                transition: transform 0.2s;
            }
            .vokaler-btn-mic:active {
                transform: scale(0.9);
            }
            .vokaler-btn-mic.listening {
                background-color: #f44336;
                animation: pulse-red 1.5s infinite;
            }

            .vokaler-bottom-buttons {
                display: flex;
                gap: 1rem;
                margin-top: 2rem;
                justify-content: center;
                width: 100%;
            }
            .vokaler-action-btn {
                background-color: #3e5248;
                color: #b0c4ba;
                border: none;
                border-radius: 20px;
                padding: 0.8rem 1.5rem;
                font-size: 1.1rem;
                font-weight: bold;
                cursor: pointer;
                transition: background-color 0.2s;
            }
            .vokaler-action-btn:hover {
                background-color: #4a6356;
            }
            .vokaler-action-btn:active {
                transform: scale(0.95);
            }
            .vokaler-action-btn.primary {
                background-color: #4caf50;
                color: white;
            }
            .vokaler-action-btn.primary:hover {
                background-color: #45a049;
            }

            .vokaler-feedback {
                margin-top: 1rem;
                font-size: 1.2rem;
                font-weight: bold;
                min-height: 1.5rem;
                text-align: center;
                max-width: 90%;
            }

            /* COMPLETION STYLES */
            .vokaler-completion {
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                text-align: center;
                flex: 1;
                width: 90%;
            }
            .vokaler-star {
                font-size: 5rem;
                margin-bottom: 1rem;
                animation: popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            }
        `,document.head.appendChild(e)}const C={haardt_r:{title:"Hårdt 'r'",sentences:[{text:"Rulle en rotte",audioFile:"vokaler_r_1_rulle_en_rotte.m4a"},{text:"Røve en ræv",audioFile:"vokaler_r_2_roeve_en_raev.m4a"},{text:"Riste en rose",audioFile:"vokaler_r_3_riste_en_rose.m4a"},{text:"Rense en reje",audioFile:"vokaler_r_4_rense_en_reje.m4a"},{text:"Rive min ryg",audioFile:"vokaler_r_5_rive_min_ryg.m4a"},{text:"Ryste din rust",audioFile:"vokaler_r_6_ryste_din_rust.m4a"},{text:"Råbe på Rom",audioFile:"vokaler_r_7_raabe_paa_rom.m4a"}]},vokalisk_r:{title:"Vokalisk 'r'",sentences:[{text:"En bager der smager",audioFile:"vokaler_r_8_en_bager_der_smager.m4a"},{text:"En lærer der bærer",audioFile:"vokaler_r_9_en_laerer_der_baerer.m4a"},{text:"En køber der løber",audioFile:"vokaler_r_10_en_koeber_der_loeber.m4a"},{text:"En murer der skurer",audioFile:"vokaler_r_11_en_murer_der_skurer.m4a"},{text:"En svømmer der drømmer",audioFile:"vokaler_r_12_en_svoemmer_der_droemmer.m4a"},{text:"En maler der taler",audioFile:"vokaler_r_13_en_maler_der_taler.m4a"}]},haardt_d:{title:"Hårdt 'd'",sentences:[{text:"Danse med en dåse",audioFile:"vokaler_d_1_danse_med_en_daase.m4a"},{text:"Dyppe en due",audioFile:"vokaler_d_2_dyppe_en_due.m4a"},{text:"Dele din dyne",audioFile:"vokaler_d_3_dele_din_dyne.m4a"},{text:"Drille en drage",audioFile:"vokaler_d_4_drille_en_drage.m4a"},{text:"Dække en dør",audioFile:"vokaler_d_5_daekke_en_doer.m4a"},{text:"Dreje en dal",audioFile:"vokaler_d_6_dreje_en_dal.m4a"},{text:"Dømme en dukke",audioFile:"vokaler_d_7_doemme_en_dukke.m4a"},{text:"Drikke en dam",audioFile:"vokaler_d_8_drikke_en_dam.m4a"},{text:"Døbe en dolk",audioFile:"vokaler_d_9_doebe_en_dolk.m4a"},{text:"Dampe din dug",audioFile:"vokaler_d_10_dampe_din_dug.m4a"}]},bloedt_d:{title:"Blødt 'd'",sentences:[{text:"Bade i en flod",audioFile:"vokaler_d_11_bade_i_en_flod.m4a"},{text:"Bide i et brød",audioFile:"vokaler_d_12_bide_i_et_broed.m4a"},{text:"Møde en smed",audioFile:"vokaler_d_13_moede_en_smed.m4a"},{text:"Skyde med et spyd",audioFile:"vokaler_d_14_skyde_med_et_spyd.m4a"},{text:"Svede i et bad",audioFile:"vokaler_d_15_svede_i_et_bad.m4a"},{text:"Træde på et blad",audioFile:"vokaler_d_16_traede_paa_et_blad.m4a"}]},haardt_g:{title:"Hårdt 'g'",sentences:[{text:"Gribe en ged",audioFile:"vokaler_g_1_gribe_en_ged.m4a"},{text:"Gemme en gås",audioFile:"vokaler_g_2_gemme_en_gaas.m4a"},{text:"Gætte en gris",audioFile:"vokaler_g_3_gaette_en_gris.m4a"},{text:"Gnide en gren",audioFile:"vokaler_g_4_gnide_en_gren.m4a"},{text:"Grave en gaffel",audioFile:"vokaler_g_5_grave_en_gaffel.m4a"},{text:"Grille en gryde",audioFile:"vokaler_g_6_grille_en_gryde.m4a"},{text:"Glemme en gade",audioFile:"vokaler_g_7_glemme_en_gade.m4a"},{text:"Guffe en globus",audioFile:"vokaler_g_8_guffe_en_globus.m4a"},{text:"Give en gople",audioFile:"vokaler_g_9_give_en_gople.m4a"},{text:"Gø ad en gæst",audioFile:"vokaler_g_10_goe_ad_en_gaest.m4a"}]},stumt_g:{title:"Stumt 'g'",sentences:[{text:"Sælge en bolig",audioFile:"vokaler_g_11_saelge_en_bolig.m4a"},{text:"Stryge et flag",audioFile:"vokaler_g_12_stryge_et_flag.m4a"},{text:"Søge en læge",audioFile:"vokaler_g_13_soege_en_laege.m4a"},{text:"Bage en kage",audioFile:"vokaler_g_14_bage_en_kage.m4a"},{text:"Ryge en smøg",audioFile:"vokaler_g_15_ryge_en_smoeg.m4a"},{text:"Jage en måge",audioFile:"vokaler_g_16_jage_en_maage.m4a"}]}};let f=B.subPath&&C[B.subPath]?B.subPath:null,E=0,V=0;const v=window.speechSynthesis;let z=null;function D(){const e=v.getVoices();z=e.filter(a=>a.lang==="da-DK"||a.lang==="da_DK")[0]||e[0]}D(),v.onvoiceschanged!==void 0&&(v.onvoiceschanged=D);const $=window.SpeechRecognition||window.webkitSpeechRecognition;let i=null;$&&(i=new $,i.lang="da-DK",i.interimResults=!1,i.maxAlternatives=1);function M(){p.innerHTML="";const e=document.createElement("div");e.className="vokaler-top-bar";const n=document.createElement("button");if(n.className="vokaler-back-btn",n.innerHTML="← Tilbage",n.onclick=()=>{v.cancel(),i&&i.abort(),N(f!==null?"leg_med_vokaler":"traen_udtale")},e.appendChild(n),f!==null){const a=document.createElement("div");a.className="vokaler-progress-text",a.textContent=`${E+1} / ${C[f].sentences.length}`,e.appendChild(a)}p.appendChild(e),f===null?W():E<C[f].sentences.length?Y():J()}function W(){const e=document.createElement("div");e.className="vokaler-menu";const n=document.createElement("div");n.className="vokaler-menu-title",n.textContent="Leg med vokaler",e.appendChild(n);const a=document.createElement("div");a.className="vokaler-illustration-container",a.style.width="100%",a.style.maxWidth="380px",a.style.textAlign="center",a.style.margin="0 auto 0.5rem auto";const s=document.createElement("img");s.src=`${K}dansk_vokaltrappe_trans.png`,s.alt="Dansk Vokaltrappe",s.style.width="100%",s.style.height="auto",s.style.display="block",a.appendChild(s),e.appendChild(a),[{title:"Træn R-lyden",subs:[{id:"haardt_r",label:'Hårdt "r"'},{id:"vokalisk_r",label:'Vokalisk "r"'}]},{title:"Træn D-lyden",subs:[{id:"haardt_d",label:'Hårdt "d"'},{id:"bloedt_d",label:'Blødt "d"'}]},{title:"Træn G-lyden",subs:[{id:"haardt_g",label:'Hårdt "g"'},{id:"stumt_g",label:'Stumt "g"'}]}].forEach(_=>{const d=document.createElement("div");d.className="vokaler-level-btn",d.style.cursor="default",d.style.display="flex",d.style.flexDirection="column",d.style.gap="1rem";const c=document.createElement("div");c.className="vokaler-level-title",c.textContent=_.title,d.appendChild(c);const l=document.createElement("div");l.style.display="flex",l.style.gap="0.8rem",l.style.width="100%",_.subs.forEach(b=>{const t=document.createElement("button");t.textContent=b.label,t.style.flex="1",t.style.padding="0.8rem",t.style.backgroundColor="#ff9800",t.style.color="white",t.style.border="none",t.style.borderRadius="8px",t.style.fontWeight="bold",t.style.fontSize="1.1rem",t.style.cursor="pointer",t.style.boxShadow="0 2px 4px rgba(0,0,0,0.2)",t.onmouseover=()=>t.style.backgroundColor="#f57c00",t.onmouseout=()=>t.style.backgroundColor="#ff9800",t.onclick=()=>{N("leg_med_vokaler",{subPath:b.id})},l.appendChild(t)}),d.appendChild(l),e.appendChild(d)}),p.appendChild(e)}function Y(){const e=C[f].sentences[E],n=typeof e=="string"?e:e.text,a=typeof e=="object"?e.audioFile:null,s=document.createElement("div");s.className="vokaler-header-text",s.textContent=n,p.appendChild(s);const o=document.createElement("div");o.className="vokaler-circular-container",o.style.display="none",o.style.flexDirection="column",o.style.alignItems="center",o.style.margin="0.5rem 0 1.5rem 0",o.style.width="100%",o.innerHTML=`
            <div style="position: relative; width: 150px; height: 150px; display: flex; align-items: center; justify-content: center;">
                <svg style="transform: rotate(-90deg); width: 100%; height: 100%;" viewBox="0 0 140 140">
                    <circle cx="70" cy="70" r="56" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="11" />
                    <circle id="vokaler-circle-arc" cx="70" cy="70" r="56" fill="none" stroke="#eab308" stroke-width="11"
                            stroke-dasharray="351.86" stroke-dashoffset="351.86" stroke-linecap="round"
                            style="transition: stroke-dashoffset 0.6s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.3s ease, filter 0.3s ease;" />
                </svg>
                <div style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; pointer-events: none;">
                    <span id="vokaler-circle-score" style="font-size: 2.3rem; font-weight: 800; color: #ffffff; letter-spacing: -0.02em;">0%</span>
                </div>
            </div>
            <div id="vokaler-word-chips" style="display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; margin-top: 14px; width: 100%; max-width: 440px;"></div>
            <div id="vokaler-heard-box" style="margin-top: 14px; padding: 6px 20px; border-radius: 12px; background: rgba(0,0,0,0.25); border: 1px solid rgba(255,255,255,0.08); text-align: center; max-width: 90%; display: none;">
                <span id="vokaler-heard-text" style="font-size: 1.35rem; color: #ffffff; font-style: italic; font-weight: 600; letter-spacing: 0.01em;">""</span>
            </div>
        `,p.appendChild(o);const _=document.createElement("div");_.className="vokaler-action-area";const d=document.createElement("button");d.className="vokaler-listen-btn",d.innerHTML="🔊 Lyt til sætning",d.onclick=()=>{if(a){v.cancel(),new Audio(K+"assets/audio/"+a).play().catch(F=>console.error(F));return}v.cancel(),z||D();const m=new SpeechSynthesisUtterance(n);z&&(m.voice=z),m.lang="da-DK",m.rate=.85,v.speak(m)},_.appendChild(d);const c=document.createElement("button");c.className="vokaler-btn-mic",c.innerHTML="🎤",_.appendChild(c),p.appendChild(_);const l=document.createElement("div");l.className="vokaler-feedback",p.appendChild(l);const b=document.createElement("div");b.className="vokaler-bottom-buttons";const t=document.createElement("button");t.className="vokaler-action-btn",t.textContent="Spring over",t.onclick=()=>{y&&i&&i.stop(),E++,M()};const x=document.createElement("button");x.className="vokaler-action-btn primary",x.textContent="Næste",x.style.display="none",x.onclick=()=>{E++,M()},b.appendChild(t),b.appendChild(x),p.appendChild(b);let y=!1,I=0;const L=m=>m.toLowerCase().replace(/[^a-zæøå0-9]/g,""),R=L(n);i?(i.onresult=m=>{const h=m.results[0][0].transcript,F=L(h);I++;const O=n.split(" "),X=h.toLowerCase().replace(/[.,!?]/g,"").split(/\s+/).filter(Boolean),T=O.map(g=>{const r=L(g);let k=0;for(const S of X){const u=L(S);if(u===r){k=100;break}else if(r.length>2&&(u.includes(r)||r.includes(u))){const te=Math.min(u.length,r.length)/Math.max(u.length,r.length);k=Math.max(k,Math.round(te*90))}}return{word:g,score:k}});let w=Math.round(T.reduce((g,r)=>g+r.score,0)/T.length);(F.includes(R)||R.includes(F)&&F.length>R.length-3)&&(w=100,T.forEach(g=>g.score=100)),o.style.display="flex";const j=o.querySelector("#vokaler-circle-arc"),Q=o.querySelector("#vokaler-circle-score"),P=o.querySelector("#vokaler-word-chips");let H="#ef4444",G="drop-shadow(0 0 12px rgba(239, 68, 68, 0.75))";w>=80?(H="#22c55e",G="drop-shadow(0 0 12px rgba(34, 197, 94, 0.75))"):w>30&&(H="#eab308",G="drop-shadow(0 0 12px rgba(234, 179, 8, 0.75))");const q=351.86,Z=q-w/100*q;j.style.strokeDashoffset=Z,j.style.stroke=H,j.style.filter=G,Q.textContent=w+"%",P.innerHTML="",T.forEach(g=>{const r=document.createElement("div");r.style.display="flex",r.style.flexDirection="column",r.style.alignItems="center",r.style.padding="6px 14px",r.style.borderRadius="8px",r.style.minWidth="75px",r.style.transition="all 0.3s ease";let k="rgba(239, 68, 68, 0.15)",S="rgba(239, 68, 68, 0.5)",u="#fca5a5";g.score>=80?(k="rgba(34, 197, 94, 0.18)",S="rgba(34, 197, 94, 0.6)",u="#86efac"):g.score>30&&(k="rgba(234, 179, 8, 0.18)",S="rgba(234, 179, 8, 0.6)",u="#fde047"),r.style.background=k,r.style.border=`1px solid ${S}`,r.innerHTML=`
                        <span style="font-size: 0.95rem; font-weight: 600; color: #ffffff;">${g.word}</span>
                        <span style="font-size: 0.75rem; font-weight: 700; color: ${u}; margin-top: 2px;">${g.score}%</span>
                    `,P.appendChild(r)});const A=o.querySelector("#vokaler-heard-box"),ee=o.querySelector("#vokaler-heard-text");h&&h.trim()?(A.style.display="block",ee.textContent=`"${h}"`):A.style.display="none",w>=80?(I===1&&V++,l.style.display="none",t.style.display="none",x.style.display="block"):(l.style.display="none",t.style.display="block",x.style.display="none")},i.onerror=m=>{l.style.display="block",l.style.color="#f44336",m.error==="no-speech"?l.textContent="Jeg hørte ikke noget. Prøv at tale tættere på mikrofonen.":l.textContent=`Mikrofon fejl: ${m.error}`,c.classList.remove("listening"),y=!1},i.onend=()=>{c.classList.remove("listening"),y=!1},c.onclick=()=>{if(y){i.stop();return}try{i.start(),y=!0,c.classList.add("listening"),o.style.display="none",l.style.display="block",l.style.color="#ffffff",l.textContent="Lytter..."}catch(m){console.error(m),y=!1,c.classList.remove("listening")}}):(c.style.display="none",l.textContent="Stemmegenkendelse understøttes ikke i din browser.")}function J(){const e=C[f].sentences.length,n=document.createElement("div");n.className="vokaler-completion";const a=document.createElement("div");a.className="vokaler-star",a.textContent="⭐",n.appendChild(a);const s=document.createElement("h2");s.textContent="Niveau Gennemført!",n.appendChild(s);const o=document.createElement("p");o.style.fontSize="1.2rem",o.style.color="#b0c4ba",o.style.marginBottom="2rem",o.textContent=`Du fik ${V} ud af ${e} rigtige i første forsøg.`,n.appendChild(o);const _=document.createElement("button");_.className="vokaler-action-btn primary",_.textContent="Vælg et andet niveau",_.onclick=()=>{N("leg_med_vokaler")},n.appendChild(_),p.appendChild(n)}U.appendChild(p),M()}export{ae as renderLegMedVokalerView};
