import{g as Y,h as o}from"./translations-bundle-YTSO-kTR.js";import{b as R}from"./index-e03Q-tNX.js";function X(B,P,x={}){const g=document.createElement("div");if(g.className="view-container laesetraening-container",!document.getElementById("laesetraening-styles")){const e=document.createElement("style");e.id="laesetraening-styles",e.textContent=`
            .laesetraening-container {
                display: flex;
                flex-direction: column;
                min-height: 85vh;
                background-color: #152A24;
                color: #e0e0e0;
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                position: relative;
                align-items: center;
                padding: 1rem 0.8rem 3rem;
                box-sizing: border-box;
                width: 100%;
                max-width: 700px;
                margin: 0 auto;
                border-radius: 16px;
            }
            .laese-top-bar {
                width: 100%;
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 1.2rem;
                padding-bottom: 0.5rem;
                border-bottom: 1px solid rgba(255, 255, 255, 0.1);
            }
            .laese-back-btn {
                background: none;
                border: none;
                color: #a0b0a8;
                font-size: 0.95rem;
                font-weight: 700;
                cursor: pointer;
                display: flex;
                align-items: center;
                gap: 0.3rem;
                padding: 0.3rem 0.6rem;
                border-radius: 8px;
            }
            .laese-back-btn:hover {
                color: white;
                background: rgba(255, 255, 255, 0.08);
            }
            .laese-progress-text {
                font-size: 0.9rem;
                color: #a0b0a8;
                font-weight: bold;
            }

            /* MAIN MENU */
            .laese-main-menu {
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 1.2rem;
                width: 100%;
                max-width: 420px;
                margin-top: 1rem;
            }
            .laese-main-title {
                font-size: 2rem;
                font-weight: 800;
                color: #FFC107;
                text-align: center;
                margin-bottom: 0.2rem;
            }
            .laese-main-subtitle {
                font-size: 1.05rem;
                color: rgba(255, 255, 255, 0.7);
                text-align: center;
                margin-bottom: 1.2rem;
            }
            .laese-mode-btn {
                width: 100%;
                background-color: rgba(30, 58, 47, 0.85);
                border: 2px solid;
                border-radius: 16px;
                padding: 1.4rem 1.5rem;
                font-size: 1.35rem;
                font-weight: 800;
                cursor: pointer;
                transition: transform 0.2s, background-color 0.2s, box-shadow 0.2s;
                text-align: center;
                box-shadow: 0 6px 16px rgba(0,0,0,0.3);
            }
            .laese-mode-btn:hover {
                transform: translateY(-2px);
                background-color: #234739;
            }
            .laese-mode-btn:active {
                transform: scale(0.98);
            }

            /* SET SELECTION MENU */
            .laese-set-menu {
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 1rem;
                width: 100%;
                max-width: 440px;
            }
            .laese-set-btn {
                width: 100%;
                background-color: #1E3A2F;
                border: 2px solid;
                border-radius: 14px;
                padding: 1rem 1.2rem;
                cursor: pointer;
                transition: all 0.2s;
                text-align: left;
                display: flex;
                flex-direction: column;
                box-shadow: 0 4px 12px rgba(0,0,0,0.25);
            }
            .laese-set-btn:hover {
                transform: translateY(-2px);
                background-color: #264b3c;
            }
            .laese-set-title {
                font-weight: 800;
                font-size: 1.25rem;
                margin-bottom: 0.2rem;
            }
            .laese-set-desc {
                font-size: 0.88rem;
                color: rgba(255, 255, 255, 0.7);
            }

            /* BYG ET ORD (PYRAMIDE) */
            .build-pyramid-box {
                background: #1E3A2F;
                border: 1px solid rgba(255, 255, 255, 0.15);
                border-radius: 14px;
                padding: 1.5rem 1.8rem;
                min-width: 260px;
                max-width: 90%;
                text-align: center;
                margin-bottom: 1.5rem;
                box-shadow: 0 8px 24px rgba(0,0,0,0.3);
            }
            .build-pyramid-line {
                font-weight: 800;
                letter-spacing: 6px;
                margin-bottom: 0.8rem;
                transition: all 0.2s;
            }
            .build-pyramid-line.active {
                color: #FF9800;
                font-size: 2.2rem;
                letter-spacing: 4px;
            }
            .build-pyramid-line.past {
                color: rgba(255, 255, 255, 0.4);
                font-size: 1.6rem;
            }
            .build-pyramid-line.final {
                color: #4CAF50;
                font-size: 2.6rem;
                letter-spacing: 3px;
            }

            /* KAN DU HØRE FORSKEL */
            .minpairs-audio-btn {
                width: 90px;
                height: 90px;
                border-radius: 50%;
                background: #FF9800;
                color: white;
                border: none;
                font-size: 2.4rem;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                box-shadow: 0 6px 20px rgba(255, 152, 0, 0.4);
                transition: transform 0.2s, background-color 0.2s;
                margin: 0 auto 1.8rem;
            }
            .minpairs-audio-btn:hover {
                transform: scale(1.06);
                background: #f57c00;
            }
            .minpairs-audio-btn:active {
                transform: scale(0.95);
            }
            .minpairs-cards-row {
                display: flex;
                gap: 1rem;
                width: 100%;
                max-width: 440px;
                justify-content: center;
                margin-bottom: 1.5rem;
            }
            .minpair-card {
                flex: 1;
                background: #1E3A2F;
                border: 2px solid rgba(255, 255, 255, 0.15);
                border-radius: 14px;
                padding: 1.4rem 1rem;
                font-size: 1.6rem;
                font-weight: 800;
                color: white;
                text-align: center;
                cursor: pointer;
                transition: all 0.2s;
                box-shadow: 0 4px 12px rgba(0,0,0,0.2);
            }
            .minpair-card:hover:not(:disabled) {
                background: #264b3c;
                border-color: #FF9800;
                transform: translateY(-2px);
            }
            .minpair-card.correct {
                background: rgba(76, 175, 80, 0.25) !important;
                border-color: #4CAF50 !important;
                color: #81c784 !important;
            }
            .minpair-card.wrong {
                background: rgba(244, 67, 54, 0.25) !important;
                border-color: #f44336 !important;
                color: #e57373 !important;
            }

            /* TÆL LYDE (SOUND BOXES) */
            .laese-token {
                background-color: #4caf50;
                color: white;
                width: 52px;
                height: 52px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-weight: bold;
                font-size: 1rem;
                cursor: pointer;
                user-select: none;
                box-shadow: 0 4px 8px rgba(0,0,0,0.3);
                transition: transform 0.15s;
            }
            .laese-token:hover {
                transform: scale(1.05);
            }
            .laese-dropzone {
                width: 95%;
                max-width: 440px;
                min-height: 100px;
                border: 2px solid #3a5c4d;
                border-radius: 12px;
                background-color: #1E3A2F;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 8px;
                margin-bottom: 1.5rem;
                position: relative;
                flex-wrap: wrap;
                padding: 10px;
                box-sizing: border-box;
            }
            .laese-dropzone-placeholder {
                color: #6a8c7d;
                position: absolute;
                pointer-events: none;
                font-size: 0.95rem;
            }

            /* ACTION BUTTONS */
            .laese-action-btn {
                background-color: #3e5248;
                color: #b0c4ba;
                border: none;
                border-radius: 10px;
                padding: 0.65rem 1.4rem;
                font-size: 1rem;
                font-weight: 700;
                cursor: pointer;
                transition: background-color 0.2s, transform 0.1s;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 0.4rem;
            }
            .laese-action-btn:hover {
                background-color: #4a6356;
                color: white;
            }
            .laese-action-btn:active {
                transform: scale(0.96);
            }
            .laese-action-btn.primary {
                background-color: #FF9800;
                color: white;
            }
            .laese-action-btn.primary:hover {
                background-color: #f57c00;
            }
            .laese-action-btn.green {
                background-color: #4caf50;
                color: white;
            }
            .laese-action-btn.green:hover {
                background-color: #43a047;
            }

            /* MIC BUTTON */
            .laese-btn-mic {
                width: 65px;
                height: 65px;
                border-radius: 50%;
                border: none;
                background-color: #4caf50;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 1.8rem;
                cursor: pointer;
                color: white;
                box-shadow: 0 4px 12px rgba(0,0,0,0.3);
                transition: transform 0.2s;
            }
            .laese-btn-mic:active {
                transform: scale(0.92);
            }
            .laese-btn-mic.listening {
                background-color: #f44336;
                animation: pulse-red 1.2s infinite;
            }
            @keyframes pulse-red {
                0% { box-shadow: 0 0 0 0 rgba(244, 67, 54, 0.7); }
                70% { box-shadow: 0 0 0 16px rgba(244, 67, 54, 0); }
                100% { box-shadow: 0 0 0 0 rgba(244, 67, 54, 0); }
            }
        `,document.head.appendChild(e)}const F=new Set(["banan_1.wav","banan_2.wav","banan_3.wav","banan_4.wav","banan_5.wav","ben_1.wav","ben_2.wav","ben_3.wav","blomst_1.wav","blomst_2.wav","blomst_3.wav","blomst_4.wav","blomst_5.wav","blomst_6.wav","bus_1.wav","bus_2.wav","bus_3.wav","frisk_1.wav","frisk_2.wav","frisk_3.wav","frisk_4.wav","frisk_5.wav","glas_1.wav","glas_2.wav","glas_3.wav","glas_4.wav","hus_1.wav","hus_2.wav","hus_3.wav","kat_1.wav","kat_2.wav","kat_3.wav","lys_1.wav","lys_2.wav","lys_3.wav","mad_1.wav","mad_2.wav","mad_3.wav","maelk_1.wav","maelk_2.wav","maelk_3.wav","maelk_4.wav","pen_1.wav","pen_2.wav","pen_3.wav","plakat_1.wav","plakat_2.wav","plakat_3.wav","plakat_4.wav","plakat_5.wav","plakat_6.wav","prins_1.wav","prins_2.wav","prins_3.wav","prins_4.wav","prins_5.wav","sko_1.wav","sko_2.wav","sko_3.wav","slik_1.wav","slik_2.wav","slik_3.wav","slik_4.wav","sol_1.wav","sol_2.wav","sol_3.wav","stol_1.wav","stol_2.wav","stol_3.wav","stol_4.wav","stroem_1.wav","stroem_2.wav","stroem_3.wav","stroem_4.wav","stroem_5.wav","vin_1.wav","vin_2.wav","vin_3.wav"]);function E(e){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const t=new SpeechSynthesisUtterance(e);t.lang="da-DK",t.rate=.85,window.speechSynthesis.speak(t)}let k=null;function N(e,t){if(k){try{k.pause()}catch{}k=null}const r=e.replace(/æ/g,"ae").replace(/ø/g,"oe").replace(/å/g,"aa");if(F.has(r)||F.has(e)){const n=F.has(r)?r:e;k=new Audio(`${R}assets/audio/${n}`),k.play().catch(()=>E(t))}else E(t)}const T={1:{title:"Sæt 1",subtitle:"Fundamentet (Korte ord)",color:"#FFC107",countWords:[{word:"sol",count:3,audioFile:"laese_set1_sol.m4a"},{word:"bus",count:3,audioFile:"laese_set1_bus.m4a"},{word:"mad",count:3,audioFile:"laese_set1_mad.m4a"},{word:"hus",count:3,audioFile:"laese_set1_hus.m4a"},{word:"banan",count:5,audioFile:"laese_set1_banan.m4a"},{word:"pen",count:3,audioFile:"laese_set1_pen.m4a"},{word:"vin",count:3,audioFile:"laese_set1_vin.m4a"},{word:"ben",count:3,audioFile:"laese_set1_ben.m4a"},{word:"kat",count:3,audioFile:"laese_set1_kat.m4a"},{word:"lys",count:3,audioFile:"laese_set1_lys.m4a"}],buildWords:[{word:"SOL",segments:["s","so","sol"]},{word:"BUS",segments:["b","bu","bus"]},{word:"MAD",segments:["m","ma","mad"]},{word:"HUS",segments:["h","hu","hus"]},{word:"BANAN",segments:["b","ba","ban","bana","banan"]},{word:"PEN",segments:["p","pe","pen"]},{word:"VIN",segments:["v","vi","vin"]},{word:"BEN",segments:["b","be","ben"]},{word:"KAT",segments:["k","ka","kat"]},{word:"LYS",segments:["l","ly","lys"]}],minimalPairs:[{word1:"SOL",word2:"SAL",correct:"SOL"},{word1:"BUS",word2:"HUS",correct:"BUS"},{word1:"MAD",word2:"MØD",correct:"MAD"},{word1:"HUS",word2:"MUS",correct:"MUS"},{word1:"BANAN",word2:"BANAL",correct:"BANAN"},{word1:"PEN",word2:"BEN",correct:"BEN"},{word1:"VIN",word2:"FIN",correct:"VIN"},{word1:"BEN",word2:"BØN",correct:"BØN"},{word1:"KAT",word2:"NAT",correct:"KAT"},{word1:"LYS",word2:"LÅS",correct:"LYS"}]},2:{title:"Sæt 2",subtitle:"Konsonantklynger",color:"#FF9800",countWords:[{word:"sko",count:3,audioFile:"laese_set2_sko.m4a"},{word:"stol",count:4,audioFile:"laese_set2_stol.m4a"},{word:"mælk",count:4,audioFile:"laese_set2_maelk.m4a"},{word:"plakat",count:6,audioFile:"laese_set2_plakat.m4a"},{word:"slik",count:4,audioFile:"laese_set2_slik.m4a"},{word:"prins",count:5,audioFile:"laese_set2_prins.m4a"},{word:"glas",count:4,audioFile:"laese_set2_glas.m4a"},{word:"strøm",count:5,audioFile:"laese_set2_stroem.m4a"},{word:"frisk",count:5,audioFile:"laese_set2_frisk.m4a"},{word:"blomst",count:6,audioFile:"laese_set2_blomst.m4a"}],buildWords:[{word:"SKO",segments:["s","sk","sko"]},{word:"STOL",segments:["s","st","sto","stol"]},{word:"MÆLK",segments:["m","mæ","mæl","mælk"]},{word:"PLAKAT",segments:["p","pl","pla","plak","plaka","plakat"]},{word:"SLIK",segments:["s","sl","sli","slik"]},{word:"PRINS",segments:["p","pr","pri","prin","prins"]},{word:"GLAS",segments:["g","gl","gla","glas"]},{word:"STRØM",segments:["s","st","str","strø","strøm"]},{word:"FRISK",segments:["f","fr","fri","fris","frisk"]},{word:"BLOMST",segments:["b","bl","blo","blom","bloms","blomst"]}],minimalPairs:[{word1:"SKO",word2:"SNO",correct:"SKO"},{word1:"STOL",word2:"STÅL",correct:"STOL"},{word1:"MÆLK",word2:"MÆRK",correct:"MÆLK"},{word1:"PLAKAT",word2:"PRAKAT",correct:"PLAKAT"},{word1:"SLIK",word2:"STIK",correct:"SLIK"},{word1:"PRINS",word2:"PRINT",correct:"PRINS"},{word1:"GLAS",word2:"GLAT",correct:"GLAS"},{word1:"STRØM",word2:"STRAM",correct:"STRØM"},{word1:"FRISK",word2:"FRIST",correct:"FRISK"},{word1:"BLOMST",word2:"KLOMST",correct:"BLOMST"}]},3:{title:"Sæt 3",subtitle:"Vokalkombinationer (Hiatus)",color:"#2196F3",countWords:[{word:"kaos",count:4,audioFile:"laese_set3_kaos.m4a"},{word:"kiosk",count:5,audioFile:"laese_set3_kiosk.m4a"},{word:"ruin",count:4,audioFile:"laese_set3_ruin.m4a"},{word:"viol",count:4,audioFile:"laese_set3_viol.m4a"},{word:"oase",count:4,audioFile:"laese_set3_oase.m4a"},{word:"poet",count:4,audioFile:"laese_set3_poet.m4a"},{word:"radio",count:5,audioFile:"laese_set3_radio.m4a"},{word:"piano",count:5,audioFile:"laese_set3_piano.m4a"},{word:"koala",count:5,audioFile:"laese_set3_koala.m4a"},{word:"fias",count:4,audioFile:"laese_set3_fias.m4a"}],buildWords:[{word:"KAOS",segments:["k","ka","kao","kaos"]},{word:"KIOSK",segments:["k","ki","kio","kios","kiosk"]},{word:"RUIN",segments:["r","ru","rui","ruin"]},{word:"VIOL",segments:["v","vi","vio","viol"]},{word:"OASE",segments:["o","oa","oas","oase"]},{word:"POET",segments:["p","po","poe","poet"]},{word:"RADIO",segments:["r","ra","rad","radi","radio"]},{word:"PIANO",segments:["p","pi","pia","pian","piano"]},{word:"KOALA",segments:["k","ko","koa","koal","koala"]},{word:"FIAS",segments:["f","fi","fia","fias"]}],minimalPairs:[{word1:"KAOS",word2:"KOAS",correct:"KAOS"},{word1:"KIOSK",word2:"KUOSK",correct:"KIOSK"},{word1:"RUIN",word2:"ROIN",correct:"RUIN"},{word1:"VIOL",word2:"VEOL",correct:"VIOL"},{word1:"OASE",word2:"UASE",correct:"OASE"},{word1:"POET",word2:"PUET",correct:"POET"},{word1:"RADIO",word2:"RADEA",correct:"RADIO"},{word1:"PIANO",word2:"PEANO",correct:"PIANO"},{word1:"KOALA",word2:"KAOLA",correct:"KOALA"},{word1:"FIAS",word2:"FEAS",correct:"FIAS"}]},4:{title:"Modultest",subtitle:"Vrøvleord (Fonetisk test)",color:"#E91E63",countWords:[{word:"mys",count:3,audioFile:"laese_set4_mys.m4a"},{word:"bøt",count:3,audioFile:"laese_set4_boet.m4a"},{word:"dul",count:3,audioFile:"laese_set4_dul.m4a"},{word:"sæn",count:3,audioFile:"laese_set4_saen.m4a"},{word:"epi",count:3,audioFile:"laese_set4_epi.m4a"},{word:"flæ",count:3,audioFile:"laese_set4_flae.m4a"},{word:"smø",count:3,audioFile:"laese_set4_smoe.m4a"},{word:"prå",count:3,audioFile:"laese_set4_praa.m4a"},{word:"klu",count:3,audioFile:"laese_set4_klu.m4a"},{word:"vri",count:3,audioFile:"laese_set4_vri.m4a"}],buildWords:[{word:"MYS",segments:["m","my","mys"]},{word:"BØT",segments:["b","bø","bøt"]},{word:"DUL",segments:["d","du","dul"]},{word:"SÆN",segments:["s","sæ","sæn"]},{word:"EPI",segments:["e","ep","epi"]},{word:"FLÆ",segments:["f","fl","flæ"]},{word:"SMØ",segments:["s","sm","smø"]},{word:"PRÅ",segments:["p","pr","prå"]},{word:"KLU",segments:["k","kl","klu"]},{word:"VRI",segments:["v","vr","vri"]}],minimalPairs:[{word1:"MYS",word2:"MOS",correct:"MYS"},{word1:"BØT",word2:"BAT",correct:"BØT"},{word1:"DUL",word2:"DAL",correct:"DUL"},{word1:"SÆN",word2:"SON",correct:"SÆN"},{word1:"EPI",word2:"API",correct:"EPI"},{word1:"FLÆ",word2:"FLÅ",correct:"FLÆ"},{word1:"SMØ",word2:"SMÅ",correct:"SMØ"},{word1:"PRÅ",word2:"PRI",correct:"PRÅ"},{word1:"KLU",word2:"KLO",correct:"KLU"},{word1:"VRI",word2:"VRE",correct:"VRI"}]}},I={count_sounds:"tael_lyde",build_word:"byg_et_ord",minimal_pairs:"hoer_forskel"},O={count_sounds:"count_sounds",tael_lyde:"count_sounds","tael-lyde":"count_sounds",tael:"count_sounds",taellyde:"count_sounds",tæl_lyde:"count_sounds","tæl-lyde":"count_sounds",tæl:"count_sounds",build_word:"build_word",byg_et_ord:"build_word","byg-et-ord":"build_word",byg:"build_word",bygord:"build_word",bygetord:"build_word",minimal_pairs:"minimal_pairs",hoer_forskel:"minimal_pairs","hoer-forskel":"minimal_pairs",hør_forskel:"minimal_pairs","hør-forskel":"minimal_pairs",kan_du_hoere_forskel:"minimal_pairs","kan-du-hoere-forskel":"minimal_pairs",kan_du_høre_forskel:"minimal_pairs","kan-du-høre-forskel":"minimal_pairs",minpair:"minimal_pairs",minpairs:"minimal_pairs"},$={1:"saet1",2:"saet2",3:"saet3",4:"modultest"},M={1:1,saet1:1,"saet-1":1,saet_1:1,sæt1:1,"sæt-1":1,sæt_1:1,fundamentet:1,2:2,saet2:2,"saet-2":2,saet_2:2,sæt2:2,"sæt-2":2,sæt_2:2,konsonanter:2,3:3,saet3:3,"saet-3":3,saet_3:3,sæt3:3,"sæt-3":3,sæt_3:3,vokaler:3,hiatus:3,4:4,modultest:4,"modul-test":4,modul_test:4,test:4,vroevleord:4,vrøvleord:4};function U(e){if(!e)return{mode:null,setId:null};const t=String(e).split("/").filter(Boolean);let r=null,n=null;for(const a of t){let _=a;try{_=decodeURIComponent(a)}catch{}const c=_.toLowerCase().trim().replace(/[\s\-]+/g,"_");!r&&O[c]?r=O[c]:!n&&M[c]&&(n=M[c])}return!r&&n&&(r="count_sounds"),{mode:r,setId:n}}function v(e=!1){let r=`#/${Y()}/laesetraening`;l&&I[l]&&(r+=`/${I[l]}`,m&&$[m]&&(r+=`/${$[m]}`)),e?history.replaceState(null,"",r):window.location.hash!==r&&history.pushState(null,"",r)}const K=U(x.subPath);let l=K.mode,m=K.setId,d=0,f=0;if(x.q||x.item){const e=parseInt(x.q||x.item,10);!isNaN(e)&&e>=1&&(d=e-1)}x&&x.subPath&&v(!0);const z=window.SpeechRecognition||window.webkitSpeechRecognition;let b=null;z&&(b=new z,b.lang="da-DK",b.interimResults=!1,b.maxAlternatives=1);function p(){g.innerHTML="";const e=document.createElement("div");e.className="laese-top-bar";const t=document.createElement("button");if(t.className="laese-back-btn",t.innerHTML=o("laese_back","← Tilbage"),t.onclick=()=>{window.speechSynthesis.cancel(),k&&(k.pause(),k=null),b&&b.abort(),m!==null?(m=null,d=0,f=0,v(),p()):l!==null?(l=null,v(),p()):P("traen_udtale")},e.appendChild(t),l!==null&&m!==null){const r=C();if(r&&d<r.length){const n=document.createElement("div");n.className="laese-progress-text",n.textContent=`${d+1} / ${r.length}`,e.appendChild(n)}}if(g.appendChild(e),l===null)q();else if(m===null)V();else{const r=C();d<r.length?l==="count_sounds"?D(r[d]):l==="build_word"?H(r[d]):l==="minimal_pairs"&&j(r[d]):W(r.length)}}function C(){return!m||!T[m]?[]:l==="count_sounds"?T[m].countWords:l==="build_word"?T[m].buildWords:l==="minimal_pairs"?T[m].minimalPairs:[]}function q(){const e=document.createElement("div");e.className="laese-main-menu",e.innerHTML=`
            <div>
                <div class="laese-main-title">${o("laese_main_title","Lyd for Lyd")}</div>
                <div class="laese-main-subtitle">${o("laese_main_subtitle","Vælg en øvelse")}</div>
            </div>

            <button class="laese-mode-btn" id="btn-mode-count" style="color: #FFC107; border-color: rgba(255, 193, 7, 0.4);">
                ${o("laese_mode_count","Tæl lyde")}
            </button>

            <button class="laese-mode-btn" id="btn-mode-build" style="color: #FF9800; border-color: rgba(255, 152, 0, 0.4);">
                ${o("laese_mode_build","Byg et ord")}
            </button>

            <button class="laese-mode-btn" id="btn-mode-minpair" style="color: #FF5722; border-color: rgba(255, 87, 34, 0.4);">
                ${o("laese_mode_minpair","Kan du høre forskel?")}
            </button>
        `,e.querySelector("#btn-mode-count").onclick=()=>{l="count_sounds",m=null,d=0,f=0,v(),p()},e.querySelector("#btn-mode-build").onclick=()=>{l="build_word",m=null,d=0,f=0,v(),p()},e.querySelector("#btn-mode-minpair").onclick=()=>{l="minimal_pairs",m=null,d=0,f=0,v(),p()},g.appendChild(e)}function V(){const e=document.createElement("div");e.className="laese-set-menu";let t=o("laese_set_menu_default","Vælg Sværhedsgrad");l==="count_sounds"&&(t=o("laese_set_menu_count","Tæl lyde – Vælg Sæt")),l==="build_word"&&(t=o("laese_set_menu_build","Byg et ord – Vælg Sæt")),l==="minimal_pairs"&&(t=o("laese_set_menu_minpair","Hør forskel – Vælg Sæt")),e.innerHTML=`
            <div style="text-align: center; margin-bottom: 0.8rem;">
                <h2 style="font-size: 1.5rem; font-weight: 800; color: #f8fafc; margin: 0 0 0.3rem;">${t}</h2>
                <p style="font-size: 0.9rem; color: #94a3b8; margin: 0;">${o("laese_choose_set_desc","Vælg et sæt for at starte øvelsen")}</p>
            </div>
        `,[1,2,3,4].forEach(r=>{const n=T[r],a=o(`laese_set${r}_title`,n.title),_=o(`laese_set${r}_sub`,n.subtitle),c=document.createElement("button");c.className="laese-set-btn",c.style.borderColor=n.color+"66",c.innerHTML=`
                <div class="laese-set-title" style="color: ${n.color};">${a}</div>
                <div class="laese-set-desc">${_}</div>
            `,c.onclick=()=>{m=r,d=0,f=0,v(),p()},e.appendChild(c)}),g.appendChild(e)}function H(e){let t=0;const r=e.segments,n=e.word,a=document.createElement("div");a.style.display="flex",a.style.flexDirection="column",a.style.alignItems="center",a.style.width="100%",a.style.maxWidth="460px",a.innerHTML=`
            <div style="font-size: 1.15rem; color: rgba(255,255,255,0.7); margin-bottom: 1.2rem; text-align: center;">
                ${o("laese_build_instruction","Lyt og læs med: Byg ordet lyd for lyd")}
            </div>

            <!-- Pyramide Boks -->
            <div class="build-pyramid-box" id="pyramid-box">
                <div id="pyramid-content" style="display: flex; flex-direction: column; align-items: center; min-height: 120px; justify-content: center;">
                    <div style="color: rgba(255,255,255,0.4); font-size: 0.95rem;">${o("laese_build_start_prompt","Tryk på knappen for at starte")}</div>
                </div>
            </div>

            <!-- Kontrolknapper -->
            <div id="build-controls" style="display: flex; gap: 0.8rem; align-items: center; justify-content: center; margin-bottom: 1.2rem;">
                <button id="btn-replay-step" class="action-btn-primary" style="background: rgba(255,255,255,0.15); display: none; padding: 0.55rem 0.8rem; font-size: 1.2rem;">
                    🔊
                </button>
                <button id="btn-next-step" class="laese-action-btn primary" style="padding: 0.75rem 1.6rem; font-size: 1.1rem;">
                    ${o("laese_build_btn_start","Start ➔")}
                </button>
            </div>

            <!-- Færdig Boks (Vises når hele ordet er bygget) -->
            <div id="build-done-box" style="display: none; width: 100%; background: #264D3F; border: 2px solid #FF9800; border-radius: 14px; padding: 1.2rem; text-align: center; box-sizing: border-box;">
                <div style="font-size: 1.15rem; font-weight: 700; color: white; margin-bottom: 0.3rem;">${o("laese_build_done_title","Flot! Nu er ordet bygget.")}</div>
                <div style="font-size: 0.9rem; color: rgba(255,255,255,0.7); margin-bottom: 1rem;">${o("laese_build_done_sub","Lyt til hele ordet, eller optag dig selv.")}</div>
                
                <div style="display: flex; justify-content: center; align-items: center; gap: 1rem; margin-bottom: 1rem;">
                    <button id="btn-speak-whole" class="action-btn-primary" style="background: #0284c7; padding: 0.6rem 1rem; font-size: 1rem;">
                        ${o("laese_build_btn_listen_again","🔊 Lyt igen")}
                    </button>
                    ${b?`
                        <button id="btn-mic-build" class="laese-btn-mic" style="width: 55px; height: 55px; font-size: 1.5rem;">
                            🎤
                        </button>
                    `:""}
                </div>

                <div id="build-mic-feedback" style="min-height: 1.2rem; font-size: 0.95rem; font-weight: 700; margin-bottom: 1rem;"></div>

                <div style="display: flex; justify-content: center; gap: 0.8rem;">
                    <button id="btn-retry-word" class="laese-action-btn" style="padding: 0.5rem 1rem; font-size: 0.9rem;">${o("laese_btn_retry","Prøv igen")}</button>
                    <button id="btn-next-word" class="laese-action-btn primary" style="padding: 0.5rem 1.4rem; font-size: 0.95rem;">
                        ${d<C().length-1?o("laese_btn_next_word","Næste ord ➔"):o("laese_btn_finish","Afslut 🏆")}
                    </button>
                </div>
            </div>
        `;const _=a.querySelector("#pyramid-content"),c=a.querySelector("#btn-replay-step"),u=a.querySelector("#btn-next-step"),h=a.querySelector("#build-done-box"),i=a.querySelector("#build-mic-feedback");function y(){_.innerHTML="";for(let s=0;s<t;s++){const w=document.createElement("div"),A=s===r.length-1,L=s===t-1;A&&L?w.className="build-pyramid-line final":L?w.className="build-pyramid-line active":w.className="build-pyramid-line past",w.textContent=r[s].toUpperCase(),_.appendChild(w)}t>0&&(c.style.display="inline-flex"),t<r.length?u.textContent=t===0?o("laese_build_btn_start","Start ➔"):o("laese_build_btn_reveal","Afslør næste lyd ➔"):(u.style.display="none",c.style.display="none",h.style.display="block")}function S(s){const A=`${n.toLowerCase().trim()}_${s}.wav`;N(A,r[s-1])}if(u.onclick=()=>{t<r.length&&(t++,y(),S(t))},c.onclick=()=>{t>0&&S(t)},a.querySelector("#btn-speak-whole").onclick=()=>{S(r.length)},a.querySelector("#btn-retry-word").onclick=()=>{t=0,h.style.display="none",u.style.display="inline-flex",u.textContent=o("laese_build_btn_start","Start ➔"),y(),i&&(i.textContent="")},a.querySelector("#btn-next-word").onclick=()=>{d++,p()},b){const s=a.querySelector("#btn-mic-build");let w=!1;b.onresult=A=>{const L=A.results[0][0].transcript.toLowerCase();L.includes(n.toLowerCase())?(i.style.color="#4CAF50",i.textContent=o("laese_mic_success",{word:n},`✓ Fantastisk udtalt! "${n}"`)):(i.style.color="#FF9800",i.textContent=o("laese_mic_retry",{text:L},`Jeg hørte "${L}". Prøv igen!`))},b.onerror=()=>{s.classList.remove("listening"),w=!1,i.style.color="#f44336",i.textContent=o("laese_mic_error","Kunne ikke høre mikrofonen. Prøv igen.")},b.onend=()=>{s.classList.remove("listening"),w=!1},s.onclick=()=>{if(w){b.stop();return}try{b.start(),w=!0,s.classList.add("listening"),i.style.color="white",i.textContent=o("laese_mic_listening","Lytter... tal nu!")}catch{w=!1,s.classList.remove("listening")}}}g.appendChild(a)}function j(e){let t=!1;const r=[e.word1,e.word2].sort(()=>Math.random()-.5),n=document.createElement("div");n.style.display="flex",n.style.flexDirection="column",n.style.alignItems="center",n.style.width="100%",n.style.maxWidth="460px",n.innerHTML=`
            <div style="font-size: 1.25rem; font-weight: 700; color: #f8fafc; margin-bottom: 1.2rem; text-align: center;">
                ${o("laese_minpair_question","Hvilket ord hører du?")}
            </div>

            <!-- Big Audio Button -->
            <button class="minpairs-audio-btn" id="btn-play-pair" title="${o("laese_minpair_play_title","Afspil ord")}">
                🔊
            </button>

            <!-- 2 Word Cards -->
            <div class="minpairs-cards-row">
                <button class="minpair-card" id="card-0">${r[0]}</button>
                <button class="minpair-card" id="card-1">${r[1]}</button>
            </div>

            <!-- Live Feedback -->
            <div id="pair-feedback" style="min-height: 2rem; font-size: 1.35rem; font-weight: 800; text-align: center; margin-bottom: 1.2rem;"></div>

            <!-- Next Button -->
            <button id="btn-next-pair" class="laese-action-btn primary" style="display: none; padding: 0.75rem 2rem; font-size: 1.05rem;">
                ${d<C().length-1?o("laese_btn_next","Næste ➔"):o("laese_btn_see_result","Se resultat 🏆")}
            </button>
        `;function a(){const i=e.correct.toLowerCase().trim(),y=`${i}_3.wav`,S=`laese_set1_${i}.m4a`,s=y.replace(/æ/g,"ae").replace(/ø/g,"oe").replace(/å/g,"aa");F.has(s)||F.has(y)?N(F.has(s)?s:y,e.correct):N(S,e.correct)}n.querySelector("#btn-play-pair").onclick=()=>a();const _=n.querySelector("#card-0"),c=n.querySelector("#card-1"),u=n.querySelector("#pair-feedback"),h=n.querySelector("#btn-next-pair");[_,c].forEach(i=>{i.onclick=()=>{if(t)return;i.textContent.trim().toUpperCase()===e.correct.toUpperCase()?(t=!0,f++,i.classList.add("correct"),u.style.color="#4CAF50",u.innerHTML=o("laese_correct_with_word",{word:e.correct},`Rigtigt! 🎉 (${e.correct})`),h.style.display="inline-flex"):(i.classList.add("wrong"),u.style.color="#f44336",u.innerHTML=o("laese_wrong_try_again","Prøv igen 😕"),setTimeout(()=>{i.classList.remove("wrong")},1e3))}}),h.onclick=()=>{d++,p()},g.appendChild(n),setTimeout(()=>a(),250)}function D(e){const t=document.createElement("div");t.style.display="flex",t.style.flexDirection="column",t.style.alignItems="center",t.style.width="100%",t.innerHTML=`
            <div id="count-header-text" style="font-size: 2.4rem; font-weight: 800; color: white; margin-bottom: 0.8rem; text-align: center;">
                ?
            </div>

            <button id="btn-count-listen" class="laese-action-btn primary" style="background: #2196F3; font-size: 1.05rem; padding: 0.6rem 1.4rem; border-radius: 20px; margin-bottom: 1.2rem;">
                ${o("laese_count_btn_listen","🔊 Lyt til ordet")}
            </button>

            <div id="count-instruction" style="font-size: 1rem; color: #b0c4ba; margin-bottom: 1.2rem; text-align: center;">
                ${o("laese_count_instruction","Hvor mange lyde hører du? Tryk på brikken for at tælle:")}
            </div>

            <div style="display: flex; justify-content: center; margin-bottom: 1.2rem;">
                <div class="laese-token" id="token-generator" title="${o("laese_count_token_tooltip","Tryk for at tilføje en lyd")}">${o("laese_count_token","Lyd")}</div>
            </div>

            <div class="laese-dropzone" id="count-dropzone">
                <div class="laese-dropzone-placeholder" id="drop-placeholder">${o("laese_count_placeholder","Tryk på den grønne cirkel for at tilføje brikker")}</div>
            </div>

            <div id="count-feedback" style="min-height: 1.4rem; font-size: 1.1rem; font-weight: 800; margin-bottom: 1rem; text-align: center;"></div>

            <div style="display: flex; gap: 0.8rem; justify-content: center; margin-bottom: 1rem;">
                <button id="btn-clear-tokens" class="laese-action-btn">${o("laese_btn_clear","Ryd")}</button>
                <button id="btn-check-tokens" class="laese-action-btn green">${o("laese_btn_check","Tjek svar")}</button>
                <button id="btn-next-count" class="laese-action-btn primary" style="display: none;">${o("laese_btn_next_word","Næste ord ➔")}</button>
            </div>
        `;function r(){e.audioFile?new Audio(R+"assets/audio/"+e.audioFile).play().catch(()=>E(e.word)):E(e.word)}t.querySelector("#btn-count-listen").onclick=()=>r();const n=t.querySelector("#count-dropzone"),a=t.querySelector("#drop-placeholder"),_=t.querySelector("#token-generator"),c=t.querySelector("#btn-clear-tokens"),u=t.querySelector("#btn-check-tokens"),h=t.querySelector("#btn-next-count"),i=t.querySelector("#count-feedback"),y=t.querySelector("#count-header-text");function S(){a.style.display="none";const s=document.createElement("div");s.className="laese-token",s.textContent=o("laese_count_token","Lyd"),s.onclick=()=>{s.remove(),n.querySelectorAll(".laese-token").length===0&&(a.style.display="block")},n.appendChild(s)}_.onclick=()=>S(),c.onclick=()=>{n.querySelectorAll(".laese-token").forEach(s=>s.remove()),a.style.display="block",i.textContent=""},u.onclick=()=>{const s=n.querySelectorAll(".laese-token").length;s===e.count?(f++,y.textContent=e.word.toUpperCase(),y.style.color="#4CAF50",i.style.color="#4CAF50",i.textContent=o("laese_count_feedback_correct",{word:e.word,count:e.count},`✓ Rigtigt! "${e.word}" har ${e.count} lyde.`),u.style.display="none",c.style.display="none",h.style.display="inline-flex"):(i.style.color="#FF9800",i.textContent=o("laese_count_feedback_wrong",{count:s},`Ikke helt (${s} brikker). Lyt igen og prøv en gang til!`))},h.onclick=()=>{d++,p()},g.appendChild(t),setTimeout(()=>r(),250)}function W(e){const t=document.createElement("div");t.style.textAlign="center",t.style.padding="2rem 1rem";const r=`<strong style="color: #FFC107;">${f}</strong>`,n=o("laese_completion_desc",{score:r},`Du har gennemført sættet med ${r} rigtige svar!`);t.innerHTML=`
            <div style="font-size: 4rem; margin-bottom: 0.5rem;">⭐</div>
            <h2 style="font-size: 1.8rem; font-weight: 800; color: #4CAF50; margin: 0 0 0.5rem;">${o("laese_completion_title","Flot klaret!")}</h2>
            <p style="font-size: 1.15rem; color: #cbd5e1; margin: 0 0 1.5rem;">
                ${n}
            </p>
            <div style="display: flex; gap: 0.8rem; justify-content: center; flex-wrap: wrap;">
                <button id="btn-replay-set" class="laese-action-btn">${o("laese_btn_replay_set","Prøv sættet igen 🔄")}</button>
                <button id="btn-other-set" class="laese-action-btn primary">${o("laese_btn_other_set","Vælg et andet sæt ➔")}</button>
            </div>
        `,t.querySelector("#btn-replay-set").onclick=()=>{d=0,f=0,p()},t.querySelector("#btn-other-set").onclick=()=>{m=null,d=0,f=0,v(),p()},g.appendChild(t)}B.appendChild(g),p()}export{X as renderLaesetraeningView};
