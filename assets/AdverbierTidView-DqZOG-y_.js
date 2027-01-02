import{h as j,g as Se,l as He,m as L,o as je}from"./translations-bundle-DDsdKZFE.js";import{r as m}from"./designSystemIcons-BbycS5p3.js";function q(R){return R?R.replace(/[\p{Extended_Pictographic}\uFE0F]/gu,"").trim():""}function Ne(R,ue,G={}){R.innerHTML="",document.body&&document.body.removeAttribute("data-adv-nuance"),document.documentElement&&document.documentElement.removeAttribute("data-adv-nuance");const I=document.createElement("div");I.className="view-container adverbier-tid-view";const se=document.createElement("div");se.className="top-bar";const te=document.createElement("button");te.className="back-btn",te.innerHTML=`← ${j("back")}`,te.onclick=()=>ue("top100_adverbier"),se.appendChild(te),I.appendChild(se);function H(n){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const i=new SpeechSynthesisUtterance(n);i.lang="da-DK",i.rate=.9,window.speechSynthesis.speak(i)}const re=[{id:"nu",word:"nu",type:"tidspunkt",typeLabel:"Tidspunkt (lige nu)",pairId:"bagefter",pairWord:"bagefter",pairType:"tidspunkt",x:44,y:64,sceneDesc:"Manden kigger på sit ur lige i dette øjeblik.",meaning:"Lige i dette øjeblik / i nutiden",sentence:"Manden kigger på sit ur nu.",ruleHint:'"Nu" angiver nutid. Bruges ofte som 1. led i en sætning med inversion: "Nu har jeg travlt!"'},{id:"altid",word:"altid",type:"frekvens",typeLabel:"Frekvens (100%)",pairId:"aldrig",pairWord:"aldrig",pairType:"frekvens",x:17,y:53,sceneDesc:"Bageren smiler altid til kunderne.",meaning:"100% af gangene / hver evig eneste dag uden undtagelse",sentence:"Han smiler altid til mig.",ruleHint:'Det højeste frekvensadverbium (100%). Modsat "aldrig". Står ofte som centraladverbium efter verbet.'},{id:"aldrig",word:"aldrig",type:"frekvens",typeLabel:"Frekvens (0%)",pairId:"altid",pairWord:"altid",pairType:"frekvens",x:92,y:58,sceneDesc:"Familien på cyklen tager aldrig bilen.",meaning:"0% af gangene / på intet tidspunkt",sentence:"De kører aldrig i bil.",ruleHint:'Det laveste frekvensadverbium (0%). Fungerer som benægtelse på samme plads som "ikke".'},{id:"ofte",word:"ofte",type:"frekvens",typeLabel:"Frekvens (høj, ca. 70-80%)",pairId:"sjældent",pairWord:"sjældent",pairType:"frekvens",x:80,y:66,sceneDesc:"Manden cykler ofte gennem byen.",meaning:"Mange gange / med kort tidsinterval",sentence:"Vi cykler ofte på arbejde.",ruleHint:'Angiver høj hyppighed. Er synonym med "tit".'},{id:"tit",word:"tit",type:"frekvens",typeLabel:"Frekvens (høj, hverdagsdansk)",pairId:"sjældent",pairWord:"sjældent",pairType:"frekvens",x:28,y:62,sceneDesc:"Pakkebudet kommer tit forbi bageren.",meaning:"Ofte / mange gange i hverdagen",sentence:"Pakkebudet kommer tit forbi bageren.",ruleHint:'Kort hverdagsord for "ofte". Bruges ekstremt meget i mundtligt dansk.'},{id:"sjældent",word:"sjældent",type:"frekvens",typeLabel:"Frekvens (lav, ca. 10-20%)",pairId:"ofte",pairWord:"ofte",pairType:"frekvens",x:62,y:48,sceneDesc:"Den gule bybus kommer sjældent for sent.",meaning:"Få gange / næsten aldrig",sentence:"Han kommer sjældent for sent.",ruleHint:'Angiver lav hyppighed (ca. 10-20%). Det modsatte af "ofte" og "tit".'},{id:"snart",word:"snart",type:"tidspunkt",typeLabel:"Tidspunkt (nær fremtid)",pairId:"straks",pairWord:"straks",pairType:"tidspunkt",x:71,y:31,sceneDesc:"Toget er tæt på og kommer snart.",meaning:"Om kort tid / inden længe",sentence:"Toget kommer snart.",ruleHint:"Viser at noget vil ske om kort tid ud i fremtiden."},{id:"længe",word:"længe",type:"tidspunkt",typeLabel:"Varighed (lang tid)",pairId:"snart",pairWord:"snart",pairType:"tidspunkt",x:65,y:81,sceneDesc:"Kvinden har siddet på bænken længe.",meaning:"I lang tid / med stor varighed",sentence:"Hun har ventet længe på bænken.",ruleHint:'Beskriver tidsrummets længde (varighed): "Hvor længe venter du? – Jeg venter længe."'},{id:"allerede",word:"allerede",type:"tidspunkt",typeLabel:"Tidspunkt (før forventet)",pairId:"endnu",pairWord:"endnu",pairType:"tidspunkt",x:34,y:46,sceneDesc:"Bageren har allerede frisk brød klar.",meaning:"Tidligere end forventet",sentence:"Bageren åbner allerede klokken 6.",ruleHint:"Vigtig didaktisk nuance! Viser at noget sker FØR man forventede det."},{id:"endnu",word:"endnu",type:"tidspunkt",typeLabel:"Tidspunkt (forventes senere)",pairId:"allerede",pairWord:"allerede",pairType:"tidspunkt",x:96,y:47,sceneDesc:"Butikken er ikke åbnet endnu.",meaning:'Indtil dette tidspunkt (især: "ikke endnu")',sentence:"Butikken er ikke åben endnu.",ruleHint:'"Ikke endnu" = handlingen er ikke sket lige nu, men forventes snart.'},{id:"stadig",word:"stadig",type:"tidspunkt",typeLabel:"Tidspunkt (fortsat tilstand)",pairId:"allerede",pairWord:"allerede",pairType:"tidspunkt",x:59,y:77,sceneDesc:"Kvinden sidder stadig og læser.",meaning:"Fortsat / uændret uden stop",sentence:"Hun læser stadig i bogen.",ruleHint:"Viser kontinuitet: En handling startede før og fortsætter lige nu."},{id:"igen",word:"igen",type:"frekvens",typeLabel:"Gentagelse",pairId:null,pairWord:null,pairType:null,x:54,y:56,sceneDesc:"Kvinden tager paraplyen frem igen.",meaning:"En gang til / fornyet gentagelse",sentence:"Nu regner det igen.",ruleHint:'Viser gentagelse af noget, der allerede er sket før: "Prøv igen", "Det regner igen".'},{id:"straks",word:"straks",type:"tidspunkt",typeLabel:"Tidspunkt (med det samme)",pairId:"snart",pairWord:"snart",pairType:"tidspunkt",x:42,y:70,sceneDesc:"Manden skynder sig af sted straks.",meaning:"Lige med det samme / i dette sekund",sentence:"Jeg kommer straks!",ruleHint:'Hurtigere end "snart". Betyder "lige nu med det samme".'},{id:"før",word:"før",type:"tidspunkt",typeLabel:"Tidspunkt (fortid)",pairId:"bagefter",pairWord:"bagefter",pairType:"tidspunkt",x:88,y:84,sceneDesc:"Manden ser på et billede fra før.",meaning:"Tidligere i fortiden / førhen",sentence:"Jeg boede i Aarhus før.",ruleHint:'Henviser til et tidligere tidspunkt i fortiden. Modsat "bagefter" og "nu".'},{id:"siden",word:"siden",type:"tidspunkt",typeLabel:"Tidsforløb / startpunkt",pairId:null,pairWord:null,pairType:null,x:49,y:22,sceneDesc:"Tårnuret har gået siden år 1900.",meaning:"Fra et startpunkt i fortiden indtil nu",sentence:"Uret har gået siden 1900.",ruleHint:'Angiver startpunkt: "siden i morges", "siden 1900", eller tidsrum: "for længe siden".'},{id:"bagefter",word:"bagefter",type:"tidspunkt",typeLabel:"Tidspunkt (efterfølgende)",pairId:"før",pairWord:"før",pairType:"tidspunkt",x:9,y:74,sceneDesc:"Først køber han brød, og bagefter går han.",meaning:"Efter at noget andet er afsluttet",sentence:"Først spiser vi, og bagefter sover vi.",ruleHint:"Kronologisk rækkefølge: Trin 1 sker først, og trin 2 sker bagefter."},{id:"engang",word:"engang",type:"tidspunkt",typeLabel:"Tidspunkt (ubestemt tid)",pairId:null,pairWord:null,pairType:null,x:34,y:31,sceneDesc:"Byens huse viser, hvordan her var engang.",meaning:"På et ubestemt tidspunkt i fortiden",sentence:"Der var engang et gammelt slot her.",ruleHint:`Klassisk historisk tidsmarkør: "Der var engang...", "Det var engang i 90'erne".`},{id:"sommetider",word:"sommetider",type:"frekvens",typeLabel:"Frekvens (50%)",pairId:null,pairWord:null,pairType:null,x:67,y:13,sceneDesc:"Sommetider skinner solen over byen.",meaning:"Nogle gange / af og til (ca. 50% af tilfældene)",sentence:"Sommetider skinner solen.",ruleHint:'Mellemfrekvens (ca. 50%). Synonym med "nogle gange".'},{id:"foreløbig",word:"foreløbig",type:"tidspunkt",typeLabel:"Tidspunkt (indtil videre)",pairId:null,pairWord:null,pairType:null,x:79,y:46,sceneDesc:"Kiosken holder foreløbig åbent.",meaning:"Indtil videre / for nuværende",sentence:"Foreløbig bor jeg i København.",ruleHint:'Betyder "for nuværende, men det kan ændre sig senere".'}];let M=G&&(G.subPath||G.tab)?G.subPath||G.tab:"tab_vrimmel",ne="nu",ie="all",Y=!0;const fe=document.createElement("style");fe.textContent=`
        :root {
            --adv-bg: #4A040B;
            --adv-bg-glow: #6B0F1A;
            --adv-surface: #0A192F;
            --adv-surface-hover: #112240;
            --adv-surface-input: #050E1A;
            --adv-border: #1E3A66;
            --adv-border-focus: #60A5FA;
            --adv-primary: #3B82F6;
            --adv-primary-hover: #2563EB;
            --adv-glow: rgba(59, 130, 246, 0.45);
            --adv-text: #FFFFFF;
            --adv-text-muted: #BFDBFE;
            --adv-text-subtle: #93C5FD;
        }

        body[data-adv-nuance] {
            background-color: var(--adv-bg, #4A040B) !important;
            background-image: radial-gradient(circle at top right, var(--adv-bg-glow, #6B0F1A), var(--adv-bg, #4A040B)) !important;
        }

        /* Localhost Nuance Toggle Bar */
        .adv-localhost-toggle-bar {
            background: var(--adv-surface-input, #050E1A);
            border: 1.5px solid var(--adv-border, #1E3A66);
            border-radius: 16px;
            padding: 0.85rem 1.2rem;
            margin-bottom: 1.8rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
            flex-wrap: wrap;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
        }
        .adv-toggle-label {
            display: flex;
            align-items: center;
            gap: 0.6rem;
            font-size: 0.92rem;
            color: #FFFFFF;
        }
        .adv-pulse-dot {
            width: 10px;
            height: 10px;
            border-radius: 50%;
            background: var(--adv-primary, #3B82F6);
            box-shadow: 0 0 10px var(--adv-primary, #3B82F6);
            display: inline-block;
            animation: advPulse 1.8s infinite ease-in-out;
        }
        @keyframes advPulse {
            0%, 100% { opacity: 0.6; transform: scale(1); }
            50% { opacity: 1; transform: scale(1.3); }
        }
        .adv-toggle-hint {
            color: var(--adv-text-muted, #BFDBFE);
            font-size: 0.85rem;
        }
        .adv-toggle-buttons {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            flex-wrap: wrap;
        }
        .adv-nuance-btn {
            background: rgba(255, 255, 255, 0.05);
            border: 1.5px solid var(--adv-border, #1E3A66);
            color: var(--adv-text-muted, #BFDBFE);
            padding: 0.45rem 0.9rem;
            border-radius: 9999px;
            font-weight: 700;
            font-size: 0.84rem;
            cursor: pointer;
            transition: all 0.2s ease;
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
        }
        .adv-nuance-btn:hover {
            color: #FFFFFF;
            background: var(--adv-surface-hover, #112240);
            border-color: var(--adv-primary, #3B82F6);
            transform: translateY(-1px);
        }
        .adv-nuance-btn.active {
            background: var(--adv-primary, #3B82F6);
            color: #FFFFFF;
            border-color: var(--adv-border-focus, #60A5FA);
            box-shadow: 0 0 14px var(--adv-glow, rgba(59, 130, 246, 0.5));
        }

        .adverbier-tid-view {
            max-width: 1240px;
            margin: 0 auto;
            padding: 1rem 1.5rem 4rem;
            color: #f8fafc;
        }

        .adverbier-tid-view .ds-icon-emoji {
            display: none !important;
        }
        .adverbier-tid-view .ds-icon-svg {
            display: inline-flex !important;
            align-items: center;
            justify-content: center;
            vertical-align: -0.15em;
            color: currentColor;
        }
        .adverbier-tid-view .ds-icon-svg svg {
            display: inline-block;
            vertical-align: middle;
            stroke: currentColor;
        }
        .adv-hero {
            text-align: center;
            margin-bottom: 2rem;
        }
        .adv-hero h1 {
            font-size: 2.3rem;
            font-weight: 800;
            margin-bottom: 0.5rem;
            color: #FFFFFF !important;
            background: none !important;
            -webkit-background-clip: unset !important;
            -webkit-text-fill-color: #FFFFFF !important;
            letter-spacing: -0.01em;
        }
        .adv-hero p {
            color: #FFFFFF !important;
            font-size: 1.1rem;
            max-width: 820px;
            margin: 0 auto 1.2rem;
            line-height: 1.5;
            opacity: 0.95;
        }
        .adv-rule-banner {
            display: flex;
            justify-content: center;
            gap: 1.5rem;
            flex-wrap: wrap;
            margin-bottom: 1.5rem;
        }
        .rule-card-mini {
            display: flex;
            align-items: center;
            gap: 0.8rem;
            padding: 0.6rem 1.2rem;
            border-radius: 14px;
            font-size: 0.95rem;
            font-weight: 600;
        }
        .rule-frekvens {
            background: rgba(14, 165, 233, 0.15);
            border: 1.5px solid #0ea5e9;
            color: var(--adv-border-focus, #93C5FD);
        }
        .rule-tidspunkt {
            background: rgba(59, 130, 246, 0.15);
            border: 1.5px solid #3b82f6;
            color: #bfdbfe;
        }

        /* Tabs Nav - Oversigtsrammen med opgaver i Dyb safirblå */
        html[data-theme] .adverbier-tid-view .adv-tabs-nav,
        body[data-adv-nuance] .adv-tabs-nav,
        .adverbier-tid-view .adv-tabs-nav {
            display: flex !important;
            justify-content: center !important;
            flex-wrap: wrap !important;
            gap: 0.5rem !important;
            margin-bottom: 2rem !important;
            background: var(--adv-surface, #0A192F) !important;
            padding: 0.6rem !important;
            border-radius: 16px !important;
            border: 2px solid var(--adv-border, #1E3A66) !important;
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45) !important;
        }
        html[data-theme] .adverbier-tid-view .adv-tab-btn,
        body[data-adv-nuance] .adv-tab-btn,
        .adverbier-tid-view .adv-tab-btn {
            background: transparent !important;
            color: var(--adv-text-muted, #BFDBFE) !important;
            border: 1px solid transparent !important;
            padding: 0.65rem 1.15rem !important;
            border-radius: 12px !important;
            font-weight: 700 !important;
            font-size: 0.92rem !important;
            cursor: pointer !important;
            transition: all 0.25s ease !important;
            display: inline-flex !important;
            align-items: center !important;
            gap: 0.45rem !important;
        }
        html[data-theme] .adverbier-tid-view .adv-tab-btn:hover,
        body[data-adv-nuance] .adv-tab-btn:hover,
        .adverbier-tid-view .adv-tab-btn:hover {
            color: #FFFFFF !important;
            background: var(--adv-surface-hover, #112240) !important;
            border-color: var(--adv-border, #1E3A66) !important;
        }
        html[data-theme] .adverbier-tid-view .adv-tab-btn.active,
        body[data-adv-nuance] .adv-tab-btn.active,
        .adverbier-tid-view .adv-tab-btn.active {
            background: var(--adv-primary, #3B82F6) !important;
            color: #FFFFFF !important;
            border: 1.5px solid var(--adv-border-focus, #93C5FD) !important;
            box-shadow: 0 4px 15px var(--adv-glow, rgba(59, 130, 246, 0.5)) !important;
        }

        /* Tab 1: Vrimmel Styling */
        .vrimmel-toolbar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 1rem;
            margin-bottom: 1rem;
            background: #1e293b;
            padding: 0.8rem 1.2rem;
            border-radius: 14px;
            border: 1px solid rgba(255, 255, 255, 0.08);
        }
        .filter-group {
            display: flex;
            gap: 0.5rem;
            flex-wrap: wrap;
        }
        .filter-btn {
            background: #334155;
            color: #cbd5e1;
            border: 1px solid rgba(255, 255, 255, 0.1);
            padding: 0.4rem 0.9rem;
            border-radius: 20px;
            font-size: 0.85rem;
            cursor: pointer;
            transition: all 0.2s;
        }
        .filter-btn:hover {
            background: #475569;
            color: white;
        }
        .filter-btn.active {
            background: #f59e0b;
            color: white;
            border-color: #fbbf24;
            font-weight: 700;
        }
        .toggle-pins-btn {
            background: rgba(255, 255, 255, 0.08);
            border: 1px solid rgba(255, 255, 255, 0.15);
            color: #e2e8f0;
            padding: 0.4rem 0.9rem;
            border-radius: 20px;
            font-size: 0.85rem;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 0.4rem;
        }
        .toggle-pins-btn:hover {
            background: rgba(255, 255, 255, 0.15);
        }

        .vrimmel-stage-container {
            position: relative;
            width: 100%;
            border-radius: 20px;
            overflow: hidden;
            box-shadow: 0 15px 40px rgba(0, 0, 0, 0.5);
            border: 2px solid rgba(255, 255, 255, 0.12);
            background: #090d16;
            margin-bottom: 2rem;
        }
        .vrimmel-bg-img {
            width: 100%;
            height: auto;
            display: block;
            user-select: none;
            transition: transform 0.5s ease;
        }

        /* Slanke, proportionelle pins (samme som rettet i Felt 1) */
        .hotspot-pin {
            position: absolute;
            transform: translate(-50%, -50%);
            display: flex;
            align-items: center;
            gap: 0.25rem;
            padding: 0.18rem 0.45rem;
            border-radius: 12px;
            font-size: 0.72rem;
            font-weight: 700;
            cursor: pointer;
            border: 1.5px solid rgba(255, 255, 255, 0.9);
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.45);
            transition: all 0.2s ease;
            z-index: 10;
            white-space: nowrap;
            letter-spacing: 0.2px;
            backdrop-filter: blur(4px);
        }
        .hotspot-pin .pin-icon {
            font-size: 0.65rem;
            line-height: 1;
            display: inline-flex;
            align-items: center;
        }
        .hotspot-pin .pin-text {
            line-height: 1.1;
        }
        .hotspot-pin:hover {
            transform: translate(-50%, -50%) scale(1.1);
            z-index: 20;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.65);
        }
        .hotspot-pin.active {
            transform: translate(-50%, -50%) scale(1.18);
            z-index: 30;
            box-shadow: 0 0 20px rgba(59, 130, 246, 0.95), 0 0 35px rgba(59, 130, 246, 0.55), 0 4px 14px rgba(0, 0, 0, 0.85);
            border: 2px solid #BAE6FD !important;
        }
        .pin-frekvens {
            background: linear-gradient(135deg, #1E40AF, #2563EB);
            color: white;
            border-color: #93C5FD;
        }
        .pin-tidspunkt {
            background: linear-gradient(135deg, #0284C7, #38BDF8);
            color: white;
            border-color: #BAE6FD;
        }

        @media (max-width: 768px) {
            .hotspot-pin {
                padding: 0.12rem 0.35rem;
                font-size: 0.62rem;
                border-radius: 9px;
                border-width: 1px;
                gap: 0.18rem;
            }
            .hotspot-pin .pin-icon {
                font-size: 0.55rem;
            }
        }

        /* Inspector Card */
        .inspector-card {
            background: #1e293b;
            border-radius: 20px;
            padding: 1.8rem;
            border: 2px solid rgba(255, 255, 255, 0.1);
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            margin-bottom: 2rem;
        }
        @media (max-width: 800px) {
            .inspector-card {
                grid-template-columns: 1fr;
                gap: 1.5rem;
            }
        }
        .inspector-left {
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }
        .inspector-word-header {
            display: flex;
            align-items: center;
            gap: 1rem;
            flex-wrap: wrap;
        }
        .inspector-word-title {
            font-size: 2.2rem;
            font-weight: 900;
            color: white;
        }
        .adv-type-badge {
            padding: 0.35rem 0.85rem;
            border-radius: 20px;
            font-size: 0.82rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        .badge-frekvens {
            background: rgba(245, 158, 11, 0.2);
            border: 1.5px solid #f59e0b;
            color: #fbbf24;
        }
        .badge-tidspunkt {
            background: rgba(14, 165, 233, 0.2);
            border: 1.5px solid #38bdf8;
            color: #38bdf8;
        }
        .inspector-speak-btn {
            background: #334155;
            color: white;
            border: 1px solid rgba(255,255,255,0.2);
            width: 44px;
            height: 44px;
            border-radius: 50%;
            cursor: pointer;
            font-size: 1.2rem;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.2s;
        }
        .inspector-speak-btn:hover {
            background: #f59e0b;
            transform: scale(1.1);
        }
        .inspector-scene-desc {
            background: rgba(15, 23, 42, 0.6);
            border-left: 4px solid #f59e0b;
            padding: 0.8rem 1rem;
            border-radius: 0 12px 12px 0;
            font-size: 0.95rem;
            color: #cbd5e1;
            line-height: 1.5;
        }
        .inspector-sentence-box {
            background: rgba(245, 158, 11, 0.1);
            border: 1px solid rgba(251, 191, 36, 0.25);
            padding: 1rem;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
        }
        .inspector-sentence-text {
            font-size: 1.05rem;
            color: #f8fafc;
            line-height: 1.4;
        }
        .inspector-sentence-text strong {
            color: #fbbf24;
        }
        .inspector-right {
            display: flex;
            flex-direction: column;
            gap: 1.2rem;
            background: #0f172a;
            padding: 1.4rem;
            border-radius: 16px;
            border: 1px solid rgba(255, 255, 255, 0.05);
        }
        .pair-switch-card {
            background: #1e293b;
            border-radius: 12px;
            padding: 1rem;
            border: 1px solid rgba(255, 255, 255, 0.1);
            display: flex;
            flex-direction: column;
            gap: 0.6rem;
        }
        .pair-switch-header {
            font-size: 0.85rem;
            color: #94a3b8;
            font-weight: 700;
            text-transform: uppercase;
        }
        .pair-action-btn {
            background: linear-gradient(135deg, #d97706, #b45309);
            border: none;
            color: white;
            padding: 0.7rem 1.2rem;
            border-radius: 10px;
            font-weight: 700;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: space-between;
            transition: all 0.2s;
        }
        .pair-action-btn:hover {
            background: linear-gradient(135deg, #b45309, #92400e);
            transform: translateY(-2px);
        }
        .rule-explanation-box {
            font-size: 0.95rem;
            color: #e2e8f0;
            line-height: 1.5;
            background: rgba(255, 255, 255, 0.03);
            padding: 0.9rem;
            border-radius: 10px;
            border: 1px solid rgba(255, 255, 255, 0.06);
        }
        .rule-explanation-box strong {
            color: #38bdf8;
        }

        /* Tab 2: Detektiv Viewfinder */
        .detektiv-container {
            background: #1e293b;
            border-radius: 20px;
            padding: 2rem;
            border: 2px solid rgba(255, 255, 255, 0.1);
            box-shadow: 0 15px 40px rgba(0,0,0,0.4);
            max-width: 900px;
            margin: 0 auto;
        }
        .detektiv-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.5rem;
            flex-wrap: wrap;
            gap: 1rem;
        }
        .detektiv-progress-badge {
            background: #f59e0b;
            color: white;
            padding: 0.4rem 1rem;
            border-radius: 20px;
            font-weight: 800;
            font-size: 0.9rem;
        }
        .detektiv-score-badge {
            background: rgba(245, 158, 11, 0.2);
            border: 1px solid #f59e0b;
            color: #fbbf24;
            padding: 0.4rem 1rem;
            border-radius: 20px;
            font-weight: 800;
            font-size: 0.9rem;
        }
        .viewfinder-frame {
            position: relative;
            width: 100%;
            height: 380px;
            border-radius: 16px;
            overflow: hidden;
            border: 3px solid #fbbf24;
            box-shadow: 0 0 30px rgba(245, 158, 11, 0.3), inset 0 0 30px rgba(0,0,0,0.8);
            margin-bottom: 1.5rem;
            background: #0f172a;
        }
        .viewfinder-inner-img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: all 0.7s cubic-bezier(0.25, 1, 0.5, 1);
        }
        .viewfinder-crosshair {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 90px;
            height: 90px;
            border: 2px dashed rgba(251, 191, 36, 0.8);
            border-radius: 50%;
            pointer-events: none;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .viewfinder-crosshair::before {
            content: '';
            position: absolute;
            width: 12px;
            height: 12px;
            border-radius: 50%;
            background: #fbbf24;
            box-shadow: 0 0 10px #fbbf24;
        }
        .viewfinder-tag {
            position: absolute;
            bottom: 1rem;
            left: 1rem;
            background: rgba(15, 23, 42, 0.85);
            backdrop-filter: blur(8px);
            padding: 0.4rem 0.9rem;
            border-radius: 10px;
            border: 1px solid rgba(255, 255, 255, 0.2);
            font-size: 0.85rem;
            color: #fbbf24;
            font-weight: 700;
        }
        .detektiv-prompt-box {
            background: #0f172a;
            padding: 1.3rem;
            border-radius: 14px;
            margin-bottom: 1.5rem;
            border: 1px solid rgba(255, 255, 255, 0.08);
        }
        .detektiv-prompt-text {
            font-size: 1.15rem;
            color: #f8fafc;
            line-height: 1.5;
            font-weight: 500;
        }
        .detektiv-choices {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1rem;
            margin-bottom: 1.5rem;
        }
        @media (max-width: 600px) {
            .detektiv-choices { grid-template-columns: 1fr; }
        }
        .detektiv-choice-btn {
            background: #334155;
            color: white;
            border: 2px solid rgba(255, 255, 255, 0.12);
            padding: 1rem 1.4rem;
            border-radius: 14px;
            font-size: 1.1rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.6rem;
        }
        .detektiv-choice-btn:hover:not(:disabled) {
            background: #475569;
            border-color: #fbbf24;
            transform: translateY(-2px);
        }
        .detektiv-choice-btn.correct {
            background: #15803d !important;
            border-color: #22c55e !important;
            color: white !important;
        }
        .detektiv-choice-btn.wrong {
            background: #b91c1c !important;
            border-color: #ef4444 !important;
            color: white !important;
            opacity: 0.7;
        }
        .detektiv-feedback-box {
            padding: 1.2rem;
            border-radius: 14px;
            font-size: 1rem;
            line-height: 1.5;
            animation: fadeIn 0.3s ease;
            margin-bottom: 1.5rem;
        }
        .detektiv-feedback-box.correct {
            background: rgba(34, 197, 94, 0.15);
            border: 1.5px solid #22c55e;
            color: #dcfce7;
        }
        .detektiv-feedback-box.wrong {
            background: rgba(239, 68, 68, 0.15);
            border: 1.5px solid #ef4444;
            color: #fee2e2;
        }
        .detektiv-next-btn {
            background: #f59e0b;
            color: white;
            border: none;
            padding: 0.9rem 2rem;
            border-radius: 12px;
            font-size: 1.05rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s;
            display: block;
            margin-left: auto;
        }
        .detektiv-next-btn:hover {
            background: #d97706;
            transform: translateY(-2px);
        }

        /* Tab 3: Frekvens-Barometret & tidslinjen (Interaktive øvelser) */
        .barometer-container {
            background: #1e293b;
            border-radius: 20px;
            padding: 2rem;
            border: 2px solid rgba(255, 255, 255, 0.1);
            max-width: 950px;
            margin: 0 auto;
        }
        .barometer-intro {
            text-align: center;
            margin-bottom: 2rem;
        }
        .barometer-intro h2 {
            font-size: 1.8rem;
            font-weight: 800;
            color: white;
            margin-bottom: 0.5rem;
        }
        .barometer-intro p {
            color: #94a3b8;
            font-size: 1.05rem;
        }
        .barometer-exercise-card {
            background: #0f172a;
            border-radius: 16px;
            padding: 1.6rem;
            border: 1px solid rgba(255, 255, 255, 0.08);
            margin-bottom: 2rem;
        }
        .barometer-card-title {
            font-size: 1.25rem;
            font-weight: 800;
            color: #fbbf24;
            margin-bottom: 0.4rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .barometer-card-desc {
            font-size: 0.95rem;
            color: #94a3b8;
            margin-bottom: 1.2rem;
        }
        .frequency-ladder {
            display: flex;
            flex-direction: column;
            gap: 0.8rem;
            margin-bottom: 1.5rem;
        }
        .ladder-step {
            background: #1e293b;
            border-radius: 14px;
            padding: 0.9rem 1.3rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            border: 2px dashed rgba(255, 255, 255, 0.15);
            transition: all 0.2s ease;
            gap: 1rem;
        }
        .ladder-step.filled {
            border-style: solid;
            border-color: #f59e0b;
            background: rgba(245, 158, 11, 0.1);
        }
        .ladder-percent {
            font-size: 1.15rem;
            font-weight: 900;
            color: #fbbf24;
            min-width: 65px;
        }
        .ladder-label {
            font-size: 0.95rem;
            color: #cbd5e1;
            flex-grow: 1;
        }
        .ladder-target-slot {
            min-width: 140px;
            min-height: 42px;
            background: #0f172a;
            border-radius: 10px;
            border: 1.5px dashed rgba(255, 255, 255, 0.25);
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 800;
            font-size: 1rem;
            cursor: pointer;
            transition: all 0.2s;
            padding: 0.4rem 0.8rem;
        }
        .ladder-target-slot.empty {
            color: #64748b;
            font-style: italic;
            font-size: 0.85rem;
        }
        .ladder-target-slot.empty:hover {
            border-color: #fbbf24;
            background: rgba(245, 158, 11, 0.08);
            color: #cbd5e1;
        }
        .ladder-target-slot.filled {
            border-style: solid;
            border-color: #22c55e;
            background: rgba(34, 197, 94, 0.18);
            color: #4ade80;
        }
        .barometer-pool-box {
            background: #1e293b;
            border-radius: 12px;
            padding: 1.2rem;
            margin-bottom: 1rem;
            border: 1px solid rgba(255, 255, 255, 0.08);
        }
        .barometer-pool-title {
            font-size: 0.85rem;
            color: #94a3b8;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 0.8rem;
        }
        .barometer-chips-grid {
            display: flex;
            flex-wrap: wrap;
            gap: 0.6rem;
            justify-content: center;
        }
        .barometer-chip-btn {
            background: #334155;
            color: white;
            border: 1.5px solid rgba(255, 255, 255, 0.15);
            padding: 0.6rem 1.1rem;
            border-radius: 12px;
            font-size: 0.95rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
            user-select: none;
        }
        .barometer-chip-btn:hover {
            background: #475569;
            border-color: #fbbf24;
            transform: translateY(-2px);
        }
        .barometer-chip-btn.selected {
            background: #d97706;
            border-color: #fbbf24;
            color: white;
            box-shadow: 0 0 12px rgba(245, 158, 11, 0.5);
            transform: scale(1.05);
        }
        .barometer-chip-btn.used {
            opacity: 0.3;
            pointer-events: none;
        }
        .barometer-feedback-box {
            min-height: 44px;
            padding: 0.8rem 1.2rem;
            border-radius: 10px;
            font-size: 0.95rem;
            font-weight: 600;
            margin-top: 1rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
        }
        .barometer-feedback-box.correct {
            background: rgba(34, 197, 94, 0.15);
            border: 1.5px solid #22c55e;
            color: #dcfce7;
        }
        .barometer-feedback-box.wrong {
            background: rgba(239, 68, 68, 0.15);
            border: 1.5px solid #ef4444;
            color: #fee2e2;
        }

        /* Timeline exercise */
        .timeline-slots-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 1rem;
            margin-bottom: 1.5rem;
        }
        @media (max-width: 700px) {
            .timeline-slots-grid { grid-template-columns: 1fr; }
        }
        .timeline-slot-box {
            background: #1e293b;
            border-radius: 14px;
            padding: 1.2rem 1rem;
            text-align: center;
            border: 2px dashed rgba(255, 255, 255, 0.2);
            cursor: pointer;
            transition: all 0.2s ease;
            min-height: 90px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
        }
        .timeline-slot-box.filled {
            border-style: solid;
            border-color: #38bdf8;
            background: rgba(14, 165, 233, 0.15);
        }
        .timeline-slot-role {
            font-size: 0.8rem;
            color: #94a3b8;
            font-weight: 700;
            text-transform: uppercase;
            margin-bottom: 0.3rem;
        }
        .timeline-slot-value {
            font-size: 1.2rem;
            font-weight: 800;
            color: white;
        }

        /* Tab 4: Sætningsbyggeren (Fuld to-trins model som i verberne og Felt 1) */
        .sentence-builder-card {
            max-width: 960px;
            margin: 0 auto;
            background: rgba(30, 41, 59, 0.7);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 20px;
            padding: 2rem;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }
        .sb-sub-nav {
            display: flex;
            justify-content: center;
            gap: 1rem;
            margin-bottom: 2rem;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
            padding-bottom: 1rem;
            flex-wrap: wrap;
        }
        .sb-sub-btn {
            background: rgba(15, 23, 42, 0.6);
            color: #94a3b8;
            border: 1px solid rgba(255, 255, 255, 0.1);
            padding: 0.75rem 1.4rem;
            border-radius: 12px;
            font-size: 1rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.25s ease;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .sb-sub-btn:hover {
            color: white;
            border-color: #fbbf24;
            background: rgba(245, 158, 11, 0.1);
        }
        .sb-sub-btn.active {
            background: linear-gradient(135deg, #d97706, #f59e0b);
            color: white;
            border-color: #fbbf24;
            box-shadow: 0 4px 15px rgba(245, 158, 11, 0.4);
        }
        .grammar-legend-bar {
            display: flex;
            justify-content: center;
            flex-wrap: wrap;
            gap: 1.2rem;
            margin-bottom: 1.5rem;
            padding: 0.6rem 1rem;
            background: rgba(15, 23, 42, 0.7);
            border-radius: 12px;
            border: 1px solid rgba(255, 255, 255, 0.08);
            font-size: 0.85rem;
        }
        .grammar-legend-item { display: flex; align-items: center; gap: 0.4rem; }
        .legend-chip { width: 12px; height: 12px; border-radius: 3px; display: inline-block; }
        .chip-substantiv { background: #22c55e; box-shadow: 0 0 6px rgba(34, 197, 94, 0.6); }
        .chip-verbum { background: #ef4444; box-shadow: 0 0 6px rgba(239, 68, 68, 0.6); }
        .chip-tid { background: #f59e0b; box-shadow: 0 0 6px rgba(245, 158, 11, 0.6); }
        .chip-rest { background: #64748b; box-shadow: 0 0 6px rgba(100, 116, 139, 0.6); }

        .sb-category-row {
            margin-bottom: 1.3rem;
            background: rgba(15, 23, 42, 0.45);
            border-radius: 14px;
            padding: 1rem 1.2rem;
            border: 1px solid rgba(255, 255, 255, 0.06);
            border-left: 4px solid #64748b;
        }
        .sb-cat-subjekt { border-left-color: #22c55e; }
        .sb-cat-verbum { border-left-color: #ef4444; }
        .sb-cat-tid { border-left-color: #f59e0b; }
        .sb-cat-rest { border-left-color: #64748b; }

        .sb-category-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 0.7rem;
            flex-wrap: wrap;
            gap: 0.4rem;
        }
        .sb-category-title {
            font-size: 0.95rem;
            font-weight: 700;
            color: #e2e8f0;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .sb-category-badge {
            font-size: 0.75rem;
            font-weight: 800;
            text-transform: uppercase;
            padding: 0.2rem 0.5rem;
            border-radius: 6px;
        }
        .badge-cat-subjekt { background: rgba(34, 197, 94, 0.15); color: #4ade80; border: 1px solid rgba(34, 197, 94, 0.3); }
        .badge-cat-verbum { background: rgba(239, 68, 68, 0.15); color: #f87171; border: 1px solid rgba(239, 68, 68, 0.3); }
        .badge-cat-tid { background: rgba(245, 158, 11, 0.15); color: #fbbf24; border: 1px solid rgba(245, 158, 11, 0.3); }
        .badge-cat-rest { background: rgba(100, 116, 139, 0.2); color: #cbd5e1; border: 1px solid rgba(148, 163, 184, 0.3); }

        .sb-chips-grid {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
        }
        .sb-chip-btn {
            background: #1e293b;
            color: #cbd5e1;
            border: 1px solid #475569;
            padding: 0.55rem 1rem;
            border-radius: 10px;
            font-size: 0.95rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .sb-chip-btn:hover {
            color: white;
            border-color: #94a3b8;
            transform: translateY(-2px);
        }
        .sb-chip-btn.selected {
            font-weight: 800;
            transform: translateY(-2px);
        }
        .sb-cat-subjekt .sb-chip-btn.selected {
            background: rgba(34, 197, 94, 0.25);
            color: #4ade80;
            border-color: #22c55e;
            box-shadow: 0 0 12px rgba(34, 197, 94, 0.4);
        }
        .sb-cat-verbum .sb-chip-btn.selected {
            background: rgba(239, 68, 68, 0.25);
            color: #fca5a5;
            border-color: #ef4444;
            box-shadow: 0 0 12px rgba(239, 68, 68, 0.4);
        }
        .sb-cat-tid .sb-chip-btn.selected {
            background: rgba(245, 158, 11, 0.25);
            color: #fde68a;
            border-color: #f59e0b;
            box-shadow: 0 0 12px rgba(245, 158, 11, 0.4);
        }
        .sb-cat-rest .sb-chip-btn.selected {
            background: rgba(100, 116, 139, 0.3);
            color: #f1f5f9;
            border-color: #94a3b8;
            box-shadow: 0 0 12px rgba(100, 116, 139, 0.4);
        }

        .sb-live-box {
            background: #0f172a;
            border: 2px solid #334155;
            border-radius: 16px;
            padding: 1.4rem;
            margin-top: 1.5rem;
            text-align: center;
        }
        .sb-live-label {
            font-size: 0.8rem;
            color: #94a3b8;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 0.6rem;
            font-weight: 700;
        }
        .sb-live-sentence {
            font-size: 1.35rem;
            font-weight: 800;
            margin-bottom: 1rem;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            flex-wrap: wrap;
        }
        .grammar-word { font-weight: 800; }
        .word-substantiv { color: #4ade80; }
        .word-verbum { color: #f87171; }
        .word-tid { color: #fbbf24; }
        .word-rest { color: #cbd5e1; }

        .sb-listen-btn {
            background: #1e293b;
            color: #f8fafc;
            border: 1px solid #f59e0b;
            padding: 0.65rem 1.4rem;
            border-radius: 25px;
            font-size: 1rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
        }
        .sb-listen-btn:hover {
            background: rgba(245, 158, 11, 0.15);
            box-shadow: 0 0 15px rgba(245, 158, 11, 0.3);
            transform: scale(1.03);
        }

        /* Task & Puzzle Mode */
        .sb-task-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.5rem;
            flex-wrap: wrap;
            gap: 0.8rem;
        }
        .sb-task-pills {
            display: flex;
            gap: 0.35rem;
            flex-wrap: wrap;
        }
        .sb-task-pill {
            width: 30px;
            height: 30px;
            border-radius: 50%;
            background: #1e293b;
            color: #94a3b8;
            border: 1px solid #475569;
            font-size: 0.85rem;
            font-weight: 700;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.2s;
        }
        .sb-task-pill.active {
            border-color: #fbbf24;
            color: white;
            background: #d97706;
        }
        .sb-task-pill.done {
            background: #22c55e;
            color: #0f172a;
            border-color: #22c55e;
        }

        .sb-context-card {
            background: rgba(15, 23, 42, 0.6);
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 14px;
            padding: 1.2rem;
            margin-bottom: 1.5rem;
        }
        .sb-context-title {
            font-size: 1.05rem;
            color: #e2e8f0;
            margin-bottom: 0.8rem;
        }
        .sb-context-elements {
            display: flex;
            gap: 0.8rem;
            flex-wrap: wrap;
            margin-bottom: 0.5rem;
        }
        .sb-context-chip {
            padding: 0.5rem 0.9rem;
            border-radius: 8px;
            font-weight: 700;
            font-size: 0.95rem;
            display: flex;
            flex-direction: column;
            gap: 0.15rem;
        }
        .sb-context-chip.subjekt { background: rgba(34, 197, 94, 0.15); color: #4ade80; border: 1px solid rgba(34, 197, 94, 0.3); }
        .sb-context-chip.verbum { background: rgba(239, 68, 68, 0.15); color: #fca5a5; border: 1px solid rgba(239, 68, 68, 0.3); }
        .sb-context-chip.tid { background: rgba(245, 158, 11, 0.15); color: #fde68a; border: 1px solid rgba(245, 158, 11, 0.3); }
        .sb-context-chip.rest { background: rgba(168, 85, 247, 0.15); color: #d8b4fe; border: 1px solid rgba(168, 85, 247, 0.3); }
        .sb-context-chip.target-placeholder {
            background: rgba(251, 191, 36, 0.15);
            border: 2px dashed #fbbf24;
            color: #fbbf24;
            box-shadow: 0 0 12px rgba(251, 191, 36, 0.25);
        }
        .sb-context-chip.target-placeholder.chip-filled {
            background: rgba(34, 197, 94, 0.2);
            border: 2px solid #22c55e;
            color: #4ade80;
            box-shadow: 0 0 15px rgba(34, 197, 94, 0.35);
        }
        .sb-chip-role { font-size: 0.72rem; text-transform: uppercase; opacity: 0.85; }

        .sb-target-sentence-card {
            background: linear-gradient(135deg, rgba(30, 41, 59, 0.9), rgba(15, 23, 42, 0.95));
            border: 2px solid rgba(251, 191, 36, 0.45);
            border-radius: 14px;
            padding: 1.1rem 1.4rem;
            margin: 0.9rem 0 1.2rem 0;
            text-align: center;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.35);
        }
        .sb-target-sentence-label {
            font-size: 0.82rem;
            font-weight: 800;
            color: #fbbf24;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            margin-bottom: 0.5rem;
        }
        .sb-target-sentence-display {
            font-size: 1.4rem;
            font-weight: 700;
            color: #f8fafc;
            line-height: 1.6;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-wrap: wrap;
            gap: 0.5rem;
        }
        .sb-sentence-word {
            color: #f8fafc;
        }
        .sb-sentence-blank {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            min-width: 130px;
            padding: 0.2rem 1rem;
            border: 2px dashed #fbbf24;
            background: rgba(251, 191, 36, 0.16);
            border-radius: 8px;
            color: #fbbf24;
            font-weight: 800;
            letter-spacing: 2px;
            transition: all 0.3s ease;
            box-shadow: 0 0 14px rgba(251, 191, 36, 0.3);
        }
        .sb-sentence-blank.filled {
            border: 2px solid #22c55e;
            background: rgba(34, 197, 94, 0.22);
            color: #4ade80;
            letter-spacing: normal;
            box-shadow: 0 0 16px rgba(34, 197, 94, 0.45);
            transform: scale(1.04);
        }

        .sb-question-box {
            background: rgba(245, 158, 11, 0.08);
            border: 1px solid rgba(245, 158, 11, 0.25);
            border-radius: 12px;
            padding: 1rem 1.3rem;
            margin-bottom: 1.5rem;
            text-align: center;
        }
        .sb-question-text {
            font-size: 1.25rem;
            font-weight: 800;
            color: white;
        }
        .sb-options-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
            gap: 0.8rem;
            margin-bottom: 1.5rem;
        }
        .sb-option-btn {
            background: #1e293b;
            color: white;
            border: 2px solid #475569;
            padding: 0.9rem 1.2rem;
            border-radius: 14px;
            font-size: 1.1rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
            text-align: center;
        }
        .sb-option-btn:hover {
            border-color: #fbbf24;
            background: #334155;
            transform: translateY(-2px);
        }
        .sb-option-btn.correct {
            background: rgba(34, 197, 94, 0.25);
            border-color: #22c55e;
            color: #4ade80;
            box-shadow: 0 0 15px rgba(34, 197, 94, 0.4);
        }
        .sb-option-btn.incorrect {
            background: rgba(239, 68, 68, 0.2);
            border-color: #ef4444;
            color: #f87171;
        }

        .sb-puzzle-section {
            background: rgba(15, 23, 42, 0.7);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 16px;
            padding: 1.5rem;
            margin-top: 1.5rem;
            animation: fadeIn 0.35s ease;
        }
        .sb-puzzle-title {
            font-size: 1.25rem;
            font-weight: 800;
            color: #f8fafc;
            margin-bottom: 0.4rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .sb-puzzle-desc {
            font-size: 0.95rem;
            color: #cbd5e1;
            margin-bottom: 1.3rem;
            line-height: 1.5;
        }

        /* Ordstillings-diagram: Grafisk visning af hvor adverbiet skal stå */
        .sb-structure-diagram {
            background: rgba(15, 23, 42, 0.9);
            border-radius: 14px;
            padding: 1.1rem 1.3rem;
            margin-bottom: 1.6rem;
            border: 1.5px solid rgba(251, 191, 36, 0.3);
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
        }
        .structure-diagram-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.8rem;
            margin-bottom: 1rem;
            padding-bottom: 0.7rem;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }
        .structure-diagram-badge {
            font-size: 0.82rem;
            font-weight: 800;
            padding: 0.3rem 0.85rem;
            border-radius: 20px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        .badge-central {
            background: rgba(14, 165, 233, 0.15);
            color: #38bdf8;
            border: 1.5px solid #0ea5e9;
        }
        .badge-inversion {
            background: rgba(245, 158, 11, 0.15);
            color: #fbbf24;
            border: 1.5px solid #f59e0b;
        }
        .structure-diagram-hint {
            font-size: 0.92rem;
            color: #cbd5e1;
            font-weight: 500;
        }
        .structure-diagram-flow {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.5rem;
            flex-wrap: wrap;
        }
        .flow-step {
            flex: 1;
            min-width: 140px;
            background: #1e293b;
            border: 1.5px solid rgba(255, 255, 255, 0.12);
            border-radius: 12px;
            padding: 0.7rem 0.8rem;
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            gap: 0.2rem;
            transition: all 0.2s ease;
        }
        .flow-step.step-subjekt { border-color: rgba(34, 197, 94, 0.4); }
        .flow-step.step-verbum { border-color: rgba(239, 68, 68, 0.4); }
        .flow-step.step-rest { border-color: rgba(168, 85, 247, 0.4); }
        .flow-step.active-target {
            background: rgba(245, 158, 11, 0.18);
            border: 2px solid #fbbf24;
            box-shadow: 0 0 18px rgba(245, 158, 11, 0.45);
            transform: scale(1.03);
        }
        .flow-num {
            font-size: 0.72rem;
            text-transform: uppercase;
            color: #94a3b8;
            font-weight: 700;
        }
        .flow-title {
            font-size: 0.95rem;
            font-weight: 800;
            color: white;
        }
        .flow-step.active-target .flow-title {
            color: #fbbf24;
        }
        .flow-target-tag {
            background: linear-gradient(135deg, #d97706, #f59e0b);
            color: #0f172a;
            font-size: 0.65rem;
            font-weight: 900;
            padding: 0.15rem 0.5rem;
            border-radius: 6px;
            margin-top: 0.25rem;
            text-transform: uppercase;
            letter-spacing: 0.3px;
        }
        .flow-arrow {
            font-size: 1.3rem;
            color: #64748b;
            font-weight: 900;
        }

        .sb-puzzle-slots {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
            gap: 0.9rem;
            margin-bottom: 1.5rem;
            padding-top: 0.6rem;
        }
        .sb-puzzle-slot {
            background: #0f172a;
            border: 2px dashed #475569;
            border-radius: 14px;
            padding: 1.1rem 0.8rem 0.8rem;
            min-height: 82px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            cursor: pointer;
            transition: all 0.2s ease;
            text-align: center;
            position: relative;
        }
        .sb-puzzle-slot.slot-subjekt { border-color: rgba(34, 197, 94, 0.4); }
        .sb-puzzle-slot.slot-verbum { border-color: rgba(239, 68, 68, 0.4); }
        .sb-puzzle-slot.slot-rest { border-color: rgba(168, 85, 247, 0.4); }

        /* Tydeligt fremhævet adverbium-slot */
        .sb-puzzle-slot.target-adverbium-slot {
            border: 2.5px dashed #fbbf24;
            background: rgba(245, 158, 11, 0.12);
            box-shadow: 0 0 16px rgba(245, 158, 11, 0.35);
        }
        .sb-puzzle-slot.target-adverbium-slot.filled {
            border-style: solid;
            border-color: #fbbf24;
            background: rgba(245, 158, 11, 0.25);
            box-shadow: 0 0 22px rgba(245, 158, 11, 0.55);
        }
        .slot-target-callout {
            position: absolute;
            top: -12px;
            background: linear-gradient(135deg, #d97706, #f59e0b);
            color: #0f172a;
            font-size: 0.65rem;
            font-weight: 900;
            padding: 0.2rem 0.65rem;
            border-radius: 12px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
            white-space: nowrap;
            z-index: 2;
        }

        .sb-puzzle-slot .slot-hint {
            font-size: 0.85rem;
            color: #cbd5e1;
            font-weight: 700;
        }
        .sb-puzzle-slot .slot-role {
            font-size: 0.72rem;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-top: 0.2rem;
            opacity: 0.85;
            color: #94a3b8;
        }
        .sb-puzzle-slot.filled {
            border-style: solid;
            background: rgba(30, 41, 59, 0.9);
            border-color: #38bdf8;
            color: white;
            font-size: 1.15rem;
            font-weight: 800;
        }

        .sb-puzzle-chips {
            display: flex;
            gap: 0.7rem;
            flex-wrap: wrap;
            justify-content: center;
            margin-bottom: 1.5rem;
        }
        .sb-puzzle-chip {
            background: #1e293b;
            color: white;
            border: 1.5px solid rgba(255, 255, 255, 0.15);
            padding: 0.65rem 1.2rem;
            border-radius: 12px;
            font-size: 1.05rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
        }
        .sb-puzzle-chip:hover {
            background: #334155;
            border-color: #38bdf8;
            transform: translateY(-2px);
        }
        .sb-puzzle-chip.chip-is-adv {
            background: rgba(245, 158, 11, 0.18);
            border-color: #fbbf24;
            color: #fef08a;
            box-shadow: 0 0 12px rgba(245, 158, 11, 0.35);
        }
        .sb-puzzle-chip.chip-is-adv:hover {
            background: #d97706;
            color: white;
        }
        .sb-puzzle-chip.used {
            opacity: 0.25;
            pointer-events: none;
        }
        .reset-slots-btn {
            background: transparent;
            color: #94a3b8;
            border: 1px solid #475569;
            padding: 0.7rem 1.2rem;
            border-radius: 10px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s;
        }
        .reset-slots-btn:hover {
            color: white;
            border-color: white;
        }

        /* Tab 5: Kontekst-testen (Model B) */
        .kontekst-container {
            background: #1e293b;
            border-radius: 20px;
            padding: 2rem;
            border: 2px solid rgba(255, 255, 255, 0.1);
            max-width: 900px;
            margin: 0 auto;
        }
        .cloze-card {
            background: #0f172a;
            border-radius: 16px;
            padding: 2rem;
            border: 1px solid rgba(255, 255, 255, 0.08);
            margin-bottom: 1.5rem;
        }
        .cloze-sentence-display {
            font-size: 1.4rem;
            line-height: 1.8;
            color: #f8fafc;
            margin-bottom: 2rem;
            text-align: center;
        }
        .cloze-blank {
            display: inline-block;
            min-width: 130px;
            padding: 0.2rem 1rem;
            border-bottom: 3px solid #fbbf24;
            color: #fbbf24;
            font-weight: 800;
            text-align: center;
        }
        .cloze-options-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
            gap: 1.2rem;
            margin-bottom: 2rem;
            max-width: 500px;
            margin-left: auto;
            margin-right: auto;
        }
        .cloze-option-btn {
            background: #334155;
            color: white;
            border: 2px solid rgba(255, 255, 255, 0.15);
            padding: 1.1rem;
            border-radius: 14px;
            font-size: 1.2rem;
            font-weight: 800;
            cursor: pointer;
            transition: all 0.2s;
            text-align: center;
        }
        .cloze-option-btn:hover:not(:disabled) {
            background: #475569;
            border-color: #fbbf24;
            transform: translateY(-3px);
        }
        .cloze-option-btn.correct {
            background: #15803d !important;
            border-color: #22c55e !important;
        }
        .cloze-option-btn.wrong {
            background: #b91c1c !important;
            border-color: #ef4444 !important;
            opacity: 0.6;
        }
        .cloze-didactic-feedback {
            background: rgba(245, 158, 11, 0.1);
            border: 1.5px solid #f59e0b;
            padding: 1.2rem 1.5rem;
            border-radius: 14px;
            font-size: 1.05rem;
            line-height: 1.6;
            color: #fef3c7;
            margin-bottom: 1.5rem;
            animation: fadeIn 0.3s ease;
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(6px); }
            to { opacity: 1; transform: translateY(0); }
        }
    `,I.appendChild(fe);const de=document.createElement("div");de.className="adv-hero",de.innerHTML=`
        <h1>${q(j("adv_f2_hero_title"))}</h1>
        <p>${q(j("adv_f2_hero_desc"))}</p>
        <div class="adv-rule-banner">
            <div class="rule-card-mini rule-frekvens">
                <span><strong>${q(j("adv_filter_frequency"))}:</strong> ${q(j("adv_f2_rule_frekvens"))}</span>
            </div>
            <div class="rule-card-mini rule-tidspunkt">
                <span><strong>${q(j("adv_filter_time"))}:</strong> ${q(j("adv_f2_rule_nuance"))}</span>
            </div>
        </div>
    `,I.appendChild(de);const le=document.createElement("div");le.className="adv-tabs-nav";const xe=[{id:"tab_vrimmel",label:`1. ${j("adv_tab_vrimmel")} (19)`,icon:m("image","",{size:16})},{id:"tab_detektiv",label:`2. ${j("adv_tab_detektiv")}`,icon:m("search","",{size:16})},{id:"tab_barometer",label:`3. ${j("adv_tab_barometer")}`,icon:m("clock","",{size:16})},{id:"tab_saetning",label:`4. ${j("adv_tab_saetning")}`,icon:m("bricks","",{size:16})},{id:"tab_kontekst",label:`5. ${j("adv_tab_kontekst")}`,icon:m("target","",{size:16})}],ce={};xe.forEach(n=>{const i=document.createElement("button");i.className=`adv-tab-btn ${n.id===M?"active":""}`,i.innerHTML=`${n.icon} <span>${q(n.label)}</span>`,i.onclick=()=>ve(n.id),ce[n.id]=i,le.appendChild(i)}),I.appendChild(le);const A=document.createElement("div");A.className="adv-tab-content",I.appendChild(A);function ve(n){M=n;const i=Se();history.pushState(null,"","#/"+i+"/adverbier_tid/"+n),Object.keys(ce).forEach(s=>{ce[s].classList.toggle("active",s===n)}),ye()}function ye(){A.innerHTML="",M==="tab_vrimmel"?U(A):M==="tab_detektiv"?pe(A):M==="tab_barometer"?_(A):M==="tab_saetning"?ze(A):M==="tab_kontekst"&&ge(A)}function U(n){const i=document.createElement("div");i.className="tab-vrimmel-wrapper";const s=document.createElement("div");s.className="vrimmel-toolbar";const u=document.createElement("div");u.className="filter-group",[{id:"all",label:"Vis alle (19)"},{id:"frekvens",label:"⏳ Kun frekvens (7)"},{id:"tidspunkt",label:"⏰ Kun tidspunkt & forløb (12)"}].forEach(t=>{const r=document.createElement("button");r.className=`filter-btn ${ie===t.id?"active":""}`,r.textContent=t.label,r.onclick=()=>{ie=t.id,U(n)},u.appendChild(r)}),s.appendChild(u);const p=document.createElement("button");p.className=`toggle-pins-btn ${Y?"":"active"}`,p.innerHTML=Y?'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg><span>Skjul pegefelter</span>':'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg><span>Vis pegefelter</span>',p.onclick=()=>{Y=!Y,U(n)},s.appendChild(p),i.appendChild(s);const f=document.createElement("div");f.className="vrimmel-stage-container";const E=document.createElement("img");E.className="vrimmel-bg-img",E.src="assets/adverbier_tid_vrimmel.jpg",E.alt="Livligt dansk stationstorv med tidsadverbier i aktion",f.appendChild(E),Y&&re.forEach(t=>{if(ie==="frekvens"&&t.type!=="frekvens"||ie==="tidspunkt"&&t.type!=="tidspunkt")return;const r=document.createElement("div");r.className=`hotspot-pin ${t.type==="frekvens"?"pin-frekvens":"pin-tidspunkt"} ${t.id===ne?"active":""}`,r.style.left=`${t.x}%`,r.style.top=`${t.y}%`,r.textContent="?",r.title=t.word,r.onclick=T=>{T.stopPropagation(),ne=t.id,H(t.word),U(n)},f.appendChild(r)}),i.appendChild(f);const d=re.find(t=>t.id===ne)||re[0],x=He(d.id,2),a=x?.meaning,l=x?.sentence,v=document.createElement("div");v.className="inspector-card";const c=document.createElement("div");c.className="inspector-left";const b=document.createElement("div");b.className="inspector-word-header",b.innerHTML=`
            <div class="inspector-word-title" style="display: flex; align-items: baseline; gap: 0.5rem; flex-wrap: wrap;">
                <span>${d.word}</span>
                ${a?`<span class="inspector-trans-meaning" style="font-size: 1.15rem; color: #cbd5e1; font-weight: 600;">(${a})</span>`:""}
            </div>
            <div class="adv-type-badge ${d.type==="frekvens"?"badge-frekvens":"badge-tidspunkt"}">
                ${d.typeLabel}
            </div>
        `;const z=document.createElement("button");z.className="inspector-speak-btn",z.title=j("adv_listen_word"),z.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>',z.onclick=()=>H(d.word),b.appendChild(z),c.appendChild(b);const S=document.createElement("div");S.className="inspector-scene-desc",S.innerHTML=`<strong>På torvet:</strong> ${d.sceneDesc}`,c.appendChild(S);const k=document.createElement("div");k.className="inspector-sentence-box",k.innerHTML=`
            <div class="inspector-sentence-text">
                "${d.sentence.replace(new RegExp(`\\b${d.word}\\b`,"gi"),`<strong>${d.word}</strong>`)}"
                ${l?`<div class="inspector-trans-sentence" style="font-size: 0.95rem; color: #94a3b8; font-style: italic; margin-top: 0.35rem;">"${l}"</div>`:""}
            </div>
        `;const g=document.createElement("button");g.className="inspector-speak-btn",g.title=j("adv_listen_sentence"),g.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>',g.onclick=()=>H(d.sentence),k.appendChild(g),c.appendChild(k),v.appendChild(c);const w=document.createElement("div");if(w.className="inspector-right",d.pairId){const t=document.createElement("div");t.className="pair-switch-card",t.innerHTML=`
                <div class="pair-switch-header">Tids-modpol / sammenlign med:</div>
            `;const r=document.createElement("button");r.className="pair-action-btn",r.innerHTML=`
                <span>Se og sammenlign med: <strong>"${d.pairWord}"</strong></span>
                <span>&rarr;</span>
            `,r.onclick=()=>{ne=d.pairId,H(d.pairWord),U(n)},t.appendChild(r),w.appendChild(t)}const e=re.indexOf(d)+1,o=document.createElement("div");o.className="rule-explanation-box",o.innerHTML=`
            <div style="font-weight: 800; margin-bottom: 0.4rem; color: #fbbf24;">Betydning & grammatik:</div>
            <p style="margin-bottom: 0.5rem;">${d.meaning}. ${L(d.meaning,`tid_m_${e}`)}</p>
            <p>${d.ruleHint} ${L(d.ruleHint,`tid_r_${e}`)}</p>
        `,w.appendChild(o),v.appendChild(w),i.appendChild(v),n.innerHTML="",n.appendChild(i)}let D=0,J=0,ae=!1;const Q=[{x:44,y:64,scale:2.5,prompt:"Manden i jakkesættet løber febrilsk over brostenene og kigger i panik på sit ur. Hvornår sker handlingen?",tag:"Den travle mand i jakkesæt",options:[{text:"A) Han har travlt nu",correct:!0,explain:'Korrekt! Det sker i dette præcise sekund: "nu".'},{text:"B) Han har travlt før",correct:!1,explain:'"Før" refererer til fortiden. Manden løber og sveder lige i dette øjeblik!'}]},{x:34,y:46,scale:2.6,prompt:"Klokken er kun 6 om morgenen, men bagerens hylder bugner af lune rundstykker. Hvad er overraskende?",tag:"Bageriets vindue",options:[{text:"A) Bageren har allerede frisk brød klar",correct:!0,explain:'Helt rigtigt! "Allerede" bruges om noget, der sker før forventet tid.'},{text:"B) Bageren har endnu frisk brød klar",correct:!1,explain:'"Endnu" bruges primært med benægtelse ("ikke endnu") eller om noget der varer ved.'}]},{x:96,y:47,scale:2.5,prompt:'Butikken på hjørnet har et skilt med "Åbner kl. 9", og døren er låst. Hvad gælder for butikken?',tag:"Den lukkede butiksdør",options:[{text:"A) Butikken er ikke åbnet endnu",correct:!0,explain:'Lige præcis! "Ikke endnu" viser, at åbningen forventes lidt senere.'},{text:"B) Butikken er ikke åbnet allerede",correct:!1,explain:'På dansk siger man "ikke endnu" om det, man venter på.'}]},{x:59,y:77,scale:2.5,prompt:"Studinen har siddet over bøgerne siden den tidlige morgen, og hun fordyber sig fortsat. Hvad gør hun?",tag:"Studinen på bænken",options:[{text:"A) Hun læser stadig på bænken",correct:!0,explain:'Korrekt! "Stadig" udtrykker kontinuitet – handlingen fortsætter uden ophør.'},{text:"B) Hun læser snart på bænken",correct:!1,explain:'"Snart" peger frem i tiden mod noget, der ikke er begyndt endnu.'}]},{x:54,y:56,scale:2.6,prompt:"Vejret har lige været tørt, men nu mærker kvinden regndråber og slår paraplyen op. Hvad sker der?",tag:"Kvinden med paraplyen",options:[{text:"A) Det regner igen",correct:!0,explain:'Korrekt! En gentagelse af noget, der også skete tidligere: "igen".'},{text:"B) Det regner aldrig",correct:!1,explain:'"Aldrig" betyder 0% af gangene – og det regner jo lige nu!'}]},{x:71,y:31,scale:2.3,prompt:"DSB-toget ruller frem over viadukten og nærmer sig perronen. Hvornår stopper det?",tag:"Toget på viadukten",options:[{text:"A) Toget ankommer snart",correct:!0,explain:'Flot! "Snart" viser, at toget når perronen om ganske få øjeblikke.'},{text:"B) Toget ankommer længe",correct:!1,explain:'"Længe" angiver en tidslængde/varighed, ikke et tidspunkt.'}]},{x:88,y:84,scale:2.4,prompt:"Den ældre herre sidder roligt og mindes torvets udseende i 1950 med et gammelt foto. Hvad viser billedet?",tag:"Manden med fotografiet",options:[{text:"A) Billedet viser torvet, som det så ud før",correct:!0,explain:'Rigtigt! "Før" refererer til et tidligere tidspunkt i fortiden.'},{text:"B) Billedet viser torvet, som det ser ud bagefter",correct:!1,explain:'"Bagefter" peger frem mod efterfølgende trin i en rækkefølge.'}]},{x:80,y:66,scale:2.4,prompt:"Cyklisten i neontøj pendler på denne rute 4 ud af 5 hverdage hver uge. Hvor tit cykler han?",tag:"Cyklisten i neongul jakke",options:[{text:"A) Han cykler ofte på denne rute",correct:!0,explain:'Korrekt! 4 ud af 5 dage er høj hyppighed: "ofte" (eller "tit").'},{text:"B) Han cykler sjældent på denne rute",correct:!1,explain:'"Sjældent" ville betyde f.eks. kun én gang om måneden.'}]}];function pe(n){const i=document.createElement("div");i.className="detektiv-container";const s=Q[D],u=document.createElement("div");u.className="detektiv-header",u.innerHTML=`
            <div class="detektiv-progress-badge">Mission ${D+1} af ${Q.length}</div>
            <div class="detektiv-score-badge">⭐ Score: ${J} point</div>
        `,i.appendChild(u);const h=document.createElement("div");h.className="viewfinder-frame";const p=document.createElement("img");p.className="viewfinder-inner-img",p.src="assets/adverbier_tid_vrimmel.jpg",p.style.transformOrigin=`${s.x}% ${s.y}%`,p.style.transform=`scale(${s.scale})`,h.appendChild(p);const f=document.createElement("div");f.className="viewfinder-crosshair",h.appendChild(f);const E=document.createElement("div");E.className="viewfinder-tag",E.textContent=s.tag,h.appendChild(E),i.appendChild(h);const d=document.createElement("div");d.className="detektiv-prompt-box",d.innerHTML=`
            <div class="detektiv-prompt-text"><strong>Situation:</strong> ${s.prompt} ${L(s.prompt,`tid_det_${D+1}`)}</div>
        `,i.appendChild(d);const x=document.createElement("div");x.className="detektiv-choices";const a=document.createElement("div");a.className="detektiv-feedback-box",a.style.display="none";const l=document.createElement("button");l.className="detektiv-next-btn",l.textContent=D<Q.length-1?"Næste mission →":"Se resultat",l.style.display="none",s.options.forEach(v=>{const c=document.createElement("button");c.className="detektiv-choice-btn",c.textContent=v.text,c.onclick=()=>{if(ae)return;ae=!0;const b=x.querySelectorAll(".detektiv-choice-btn");b.forEach(z=>z.disabled=!0),v.correct?(c.classList.add("correct"),J+=10,a.className="detektiv-feedback-box correct",a.innerHTML=`<strong>Rigtigt!</strong> ${v.explain}`,H(v.text.replace(/^[A-B]\)\s*/,""))):(c.classList.add("wrong"),s.options.forEach((z,S)=>{z.correct&&b[S].classList.add("correct")}),a.className="detektiv-feedback-box wrong",a.innerHTML=`<strong>Pædagogisk forklaring:</strong> ${v.explain}`),a.style.display="block",l.style.display="block",u.querySelector(".detektiv-score-badge").textContent=`⭐ Score: ${J} point`},x.appendChild(c)}),i.appendChild(x),i.appendChild(a),l.onclick=()=>{ae=!1,D<Q.length-1?(D++,pe(n)):we(i,n)},i.appendChild(l),n.innerHTML="",n.appendChild(i)}function we(n,i){n.innerHTML=`
            <div style="text-align: center; padding: 2rem;">
                <div style="font-size: 2.5rem; margin-bottom: 1rem;">${m("trophy","",{size:48})}</div>
                <h2 style="font-size: 2.2rem; margin-bottom: 0.8rem; color: white;">Fremragende tids-detektiv!</h2>
                <p style="font-size: 1.2rem; color: #94a3b8; margin-bottom: 1.5rem;">
                    Du gennemførte alle 8 missioner og opnåede <strong>${J} af ${Q.length*10} point</strong>!
                </p>
                <div style="background: rgba(245, 158, 11, 0.15); border: 1px solid #f59e0b; border-radius: 14px; padding: 1.2rem; max-width: 600px; margin: 0 auto 2rem; color: #fef3c7; text-align: left; line-height: 1.6;">
                    <strong>Hovedpointer du har trænet:</strong><br>
                    • <em>Allerede</em> bruges om noget uventet tidligt.<br>
                    • <em>Ikke endnu</em> bruges når man stadig venter på handlingen.<br>
                    • <em>Stadig</em> viser at en handling fortsætter uden stop.<br>
                    • <em>Før</em> ser bagud i tiden, mens <em>bagefter</em> ser fremad i rækkefølgen.
                </div>
                <button class="detektiv-next-btn" style="margin: 0 auto; display: inline-block;" id="restart-detektiv">
                    Prøv igen
                </button>
            </div>
        `,n.querySelector("#restart-detektiv").onclick=()=>{D=0,J=0,ae=!1,pe(i)}}const be=[{percent:"100%",word:"altid",label:"Hver evig eneste gang uden undtagelse"},{percent:"75%",word:"ofte / tit",label:"Mange gange / stor hyppighed"},{percent:"50%",word:"sommetider",label:"Nogle gange / af og til"},{percent:"20%",word:"sjældent",label:"Få gange / næsten aldrig"},{percent:"0%",word:"aldrig",label:"På intet tidspunkt overhovedet"}];let P={"100%":null,"75%":null,"50%":null,"20%":null,"0%":null},C=null,V=[null,null,null],$=null;const ke=["Før","Nu","Bagefter"];function _(n){const i=document.createElement("div");i.className="barometer-container";const s=document.createElement("div");s.className="barometer-intro",s.innerHTML=`
            <h2>Frekvens-trappen & tidslinjen</h2>
            <p>Træn dine tidsadverbier med to interaktive øvelser: Frekvensskalaen fra 100% til 0% og den kronologiske tidslinje! ${L("tid_baro_intro")}</p>
        `,i.appendChild(s);const u=document.createElement("div");u.className="barometer-exercise-card",u.innerHTML=`
            <div class="barometer-card-title">
                Øvelse 1: Frekvens-trappen (100% til 0%)
            </div>
            <div class="barometer-card-desc">
                Klik på et ord i puljen nedenfor, og klik derefter på det matchende trin på trappen:
                ${L("tid_baro_ex1_instr")}
            </div>
        `;const h=document.createElement("div");h.className="frequency-ladder",be.forEach((e,o)=>{const t=document.createElement("div"),r=P[e.percent]!==null;t.className=`ladder-step ${r?"filled":""}`;const T=document.createElement("div");T.className="ladder-percent",T.textContent=e.percent,t.appendChild(T);const N=document.createElement("div");N.className="ladder-label",N.innerHTML=`${e.label} ${L(e.label,`tid_freq_${o+1}`)}`,t.appendChild(N);const y=document.createElement("div");y.className=`ladder-target-slot ${r?"filled":"empty"}`,y.innerHTML=r?`${P[e.percent]}`:"Klik for at placere",y.onclick=()=>{r?(P[e.percent]=null,_(n)):C&&l(e,x)},t.appendChild(y),h.appendChild(t)}),u.appendChild(h);const p=document.createElement("div");p.className="barometer-pool-box";const f=Object.values(P).filter(Boolean),E=be.map(e=>e.word).filter(e=>!f.includes(e));p.innerHTML=`
            <div class="barometer-pool-title">
                Ord der skal placeres (${E.length} tilbage):
            </div>
            <div class="barometer-chips-grid" id="ladder-chips-grid"></div>
        `;const d=p.querySelector("#ladder-chips-grid");be.forEach(e=>{const o=document.createElement("button"),t=f.includes(e.word),r=C===e.word;o.className=`barometer-chip-btn ${t?"used":""} ${r?"selected":""}`,o.textContent=e.word,o.onclick=()=>{t||(C=e.word,H(e.word),_(n))},d.appendChild(o)}),u.appendChild(p);const x=document.createElement("div");x.className="barometer-feedback-box",Object.values(P).every(Boolean)?(x.className="barometer-feedback-box correct",x.innerHTML=`
                <span>Fantastisk! Du har placeret alle 5 frekvenstrin 100% korrekt!</span>
                <button class="reset-slots-btn" id="reset-ladder-btn" style="color: white; border-color: white;">↺ Start forfra</button>
            `):C?x.innerHTML=`
                <span style="color: #fbbf24;">Valgt ord: <strong>"${C}"</strong>. Klik nu på det rigtige procent-trin ovenfor!</span>
            `:x.innerHTML=`
                <span style="color: #94a3b8;">Vælg et ord i puljen for at komme i gang.</span>
            `,u.appendChild(x),x.querySelector("#reset-ladder-btn")&&(x.querySelector("#reset-ladder-btn").onclick=()=>{P={"100%":null,"75%":null,"50%":null,"20%":null,"0%":null},C=null,_(n)}),i.appendChild(u);function l(e,o){C===e.word?(P[e.percent]=C,H(C),C=null,_(n)):(o.className="barometer-feedback-box wrong",o.innerHTML=`
                    <span>Prøv igen: <strong>"${C}"</strong> passer ikke til ${e.percent}. Læs beskrivelsen!</span>
                `)}const v=document.createElement("div");v.className="barometer-exercise-card",v.innerHTML=`
            <div class="barometer-card-title">
                <span>⏰</span> Øvelse 2: Tidslinjen – Kronologisk rækkefølge
            </div>
            <div class="barometer-card-desc">
                Sortér de tre tidsmarkører i den rigtige rækkefølge fra fortid til fremtid:
                ${L("tid_baro_ex2_instr")}
            </div>
            <div style="background: rgba(15, 23, 42, 0.6); padding: 0.9rem 1.2rem; border-radius: 12px; margin-bottom: 1.5rem; border-left: 4px solid #38bdf8; font-size: 1rem; color: #cbd5e1;">
                <em>"<strong>_____</strong> spiste vi morgenmad. Lige <strong>_____</strong> cykler vi, og <strong>_____</strong> skal vi arbejde."</em>
            </div>
        `;const c=document.createElement("div");c.className="timeline-slots-grid",[{idx:0,target:"Før",label:"1. Fortid (hvad skete tidligere?)"},{idx:1,target:"Nu",label:"2. Nutid (lige i dette øjeblik)"},{idx:2,target:"Bagefter",label:"3. Næste skridt (efterfølgende)"}].forEach(e=>{const o=document.createElement("div"),t=V[e.idx];o.className=`timeline-slot-box ${t?"filled":""}`,o.innerHTML=`
                <div class="timeline-slot-role">${e.label} ${L(e.label,`tid_tl_slot_${e.idx+1}`)}</div>
                <div class="timeline-slot-value">${t?`${t}`:'<span style="color: #64748b; font-style: italic; font-size: 0.9rem;">Klik for at placere</span>'}</div>
            `,o.onclick=()=>{t?(V[e.idx]=null,_(n)):$&&($===e.target?(V[e.idx]=$,H($),$=null,_(n)):(g.className="barometer-feedback-box wrong",g.innerHTML=`
                            <span>Prøv igen: <strong>"${$}"</strong> passer ikke til ${e.label}.</span>
                        `))},c.appendChild(o)}),v.appendChild(c);const z=document.createElement("div");z.className="barometer-pool-box";const S=ke.filter(e=>!V.includes(e));z.innerHTML=`
            <div class="barometer-pool-title">
                Tidsbrikker (${S.length} tilbage):
            </div>
            <div class="barometer-chips-grid" id="timeline-chips-grid"></div>
        `;const k=z.querySelector("#timeline-chips-grid");ke.forEach(e=>{const o=document.createElement("button"),t=V.includes(e),r=$===e;o.className=`barometer-chip-btn ${t?"used":""} ${r?"selected":""}`,o.textContent=e,o.onclick=()=>{t||($=e,H(e),_(n))},k.appendChild(o)}),v.appendChild(z);const g=document.createElement("div");g.className="barometer-feedback-box",V.every(Boolean)?(g.className="barometer-feedback-box correct",g.innerHTML=`
                <span>Rigtigt! "Før spiste vi morgenmad. Lige nu cykler vi, og bagefter skal vi arbejde."</span>
                <button class="reset-slots-btn" id="reset-timeline-btn" style="color: white; border-color: white;">↺ Start forfra</button>
            `,H("Før spiste vi morgenmad. Lige nu cykler vi, og bagefter skal vi arbejde.")):$?g.innerHTML=`
                <span style="color: #38bdf8;">Valgt ord: <strong>"${$}"</strong>. Klik på det rigtige trin på tidslinjen ovenfor!</span>
            `:g.innerHTML=`
                <span style="color: #94a3b8;">Vælg en tidsbrik for at placere den i kronologisk orden.</span>
            `,v.appendChild(g),g.querySelector("#reset-timeline-btn")&&(g.querySelector("#reset-timeline-btn").onclick=()=>{V=[null,null,null],$=null,_(n)}),i.appendChild(v),n.innerHTML="",n.appendChild(i)}let K="free",F=0;const he=new Set,Te=[{id:"subjekt",title:"1. Hvem eller hvad taler vi om?",role:"Subjekt",catClass:"sb-cat-subjekt",badgeClass:"badge-cat-subjekt",icon:m("user","",{size:16}),options:["Peter","Bussen","Toget","Vi","Manden","Hun","Bageren","Familien"]},{id:"verbum",title:"2. Hvad laver personen eller tingen?",role:"Verbum (handling)",catClass:"sb-cat-verbum",badgeClass:"badge-cat-verbum",icon:m("zap","",{size:16}),options:["spiser","ankommer","cykler","drikker kaffe","kører","arbejder","venter","smiler"]},{id:"tid",title:"3. Hvor tit eller hvornår sker det?",role:"Tidsadverbium",catClass:"sb-cat-tid",badgeClass:"badge-cat-tid",icon:"⏰",options:["nu","altid","aldrig","ofte","tit","snart","stadig","igen","straks","bagefter"]},{id:"rest",title:"4. Hvad er resten af situationen?",role:"Restled / objekt",catClass:"sb-cat-rest",badgeClass:"badge-cat-rest",icon:m("mapPin","",{size:16}),options:["frokost","til stationen","på arbejde","om morgenen","i byen","på bænken","i dag","med venner"]}],Z=[{context:"Bageren er glad og hilser på alle naboer hver evig eneste morgen.",subjekt:"Bageren",verbum:"smiler",rest:"til naboerne",questionPrompt:"Hvilket tidsadverbium betyder 100% af gangene (hver dag uden undtagelse)?",correctAdv:"altid",distractors:["aldrig","sjældent","nu"],pedagogyNote:'"Altid" angiver 100% frekvens og står lige efter verbet som centraladverbium.',advWord:"altid",advSlotIndex:2,structureType:"central",structureTitle:"Normal ordstilling: Adverbiet står som centraladverbium",structureNote:'I en almindelig sætning står tidsadverbiet "altid" som centraladverbium på plads 3 lige efter verbet.',flowSteps:[{num:"1. plads",title:"Subjekt",icon:m("user","",{size:16}),type:"subjekt",isTarget:!1},{num:"2. plads",title:"Verbum",icon:m("zap","",{size:16}),type:"verbum",isTarget:!1},{num:"3. plads",title:"Tidsadverbium",icon:"⭐",type:"adverbium",isTarget:!0,tag:"Her skal adverbiet stå!"},{num:"4. plads",title:"Restled",icon:m("mapPin","",{size:16}),type:"rest",isTarget:!1}],slots:["1. Hvem?","2. Handling?","3. Hvor tit? ⭐","4. Til hvem?"],roles:["[Subjekt]","[Verbum]","[Tidsadverbium]","[Restled]"],chips:["Bageren","smiler","altid","til naboerne"],correctSentence:["Bageren","smiler","altid","til naboerne"]},{context:"Klokken er 12, og Peter skal have mad i en fart.",subjekt:"Peter",verbum:"spiser",rest:"frokost",questionPrompt:'Hvilket tidsadverbium angiver "lige i dette øjeblik" og starter sætningen med fokus?',correctAdv:"Nu",distractors:["Aldrig","I går","Sjældent"],pedagogyNote:'Inversion (V2-reglen): Når tidsadverbiet "Nu" står forrest på 1. plads, rykker verbet "spiser" ind på 2. pladsen før subjektet "Peter"!',advWord:"Nu",advSlotIndex:0,structureType:"inversion",structureTitle:'Inversion: Tidsadverbiet "Nu" står forrest på 1. plads',structureNote:'Når tidsadverbiet "Nu" står på 1. plads, skal verbet stå på 2. pladsen før subjektet (V2-reglen)!',flowSteps:[{num:"1. plads",title:"Tidsadverbium (fokus)",icon:"⭐",type:"adverbium",isTarget:!0,tag:"Her skal adverbiet stå!"},{num:"2. plads",title:"Verbum (V2)",icon:m("zap","",{size:16}),type:"verbum",isTarget:!1},{num:"3. plads",title:"Subjekt",icon:m("user","",{size:16}),type:"subjekt",isTarget:!1},{num:"4. plads",title:"Objekt",icon:m("mapPin","",{size:16}),type:"rest",isTarget:!1}],slots:["1. Hvornår (fokus) ⭐","2. Handling (V2)","3. Hvem?","4. Hvad?"],roles:["[Tidsadverbium]","[Verbum - V2]","[Subjekt]","[Objekt]"],chips:["Nu","spiser","Peter","frokost"],correctSentence:["Nu","spiser","Peter","frokost"]},{context:"Familien elsker at cykle og har slet ikke nogen bil.",subjekt:"De",verbum:"kører",rest:"i bil",questionPrompt:"Hvilket tidsadverbium angiver 0% af gangene (på intet tidspunkt)?",correctAdv:"aldrig",distractors:["altid","ofte","snart"],pedagogyNote:'"Aldrig" angiver 0% frekvens og fungerer som benægtelse på centraladverbiets plads.',advWord:"aldrig",advSlotIndex:2,structureType:"central",structureTitle:'Normal ordstilling: "Aldrig" på centraladverbiets plads',structureNote:'"Aldrig" angiver 0% og har præcis samme faste plads som "ikke" (plads 3 lige efter verbet).',flowSteps:[{num:"1. plads",title:"Subjekt",icon:m("user","",{size:16}),type:"subjekt",isTarget:!1},{num:"2. plads",title:"Verbum",icon:m("zap","",{size:16}),type:"verbum",isTarget:!1},{num:"3. plads",title:"Tidsadverbium",icon:"⭐",type:"adverbium",isTarget:!0,tag:"Her skal adverbiet stå!"},{num:"4. plads",title:"Præposition",icon:m("mapPin","",{size:16}),type:"rest",isTarget:!1}],slots:["1. Hvem?","2. Handling?","3. Hvor tit? ⭐","4. Hvordan?"],roles:["[Subjekt]","[Verbum]","[Tidsadverbium]","[Præposition]"],chips:["De","kører","aldrig","i bil"],correctSentence:["De","kører","aldrig","i bil"]},{context:"Passagererne står på perronen, og toget ruller ind om et øjeblik.",subjekt:"Toget",verbum:"ankommer",rest:"til stationen",questionPrompt:"Hvilket tidsadverbium viser, at noget sker om ganske kort tid (nær fremtid)?",correctAdv:"snart",distractors:["længe","før","aldrig"],pedagogyNote:'"Snart" angiver nær fremtid (inden for kort tid).',advWord:"snart",advSlotIndex:2,structureType:"central",structureTitle:'Normal ordstilling: Tidsadverbiet "snart" på plads 3',structureNote:'"Snart" placeres som centraladverbium mellem verbet og præpositionsleddet.',flowSteps:[{num:"1. plads",title:"Subjekt",icon:m("user","",{size:16}),type:"subjekt",isTarget:!1},{num:"2. plads",title:"Verbum",icon:m("zap","",{size:16}),type:"verbum",isTarget:!1},{num:"3. plads",title:"Tidsadverbium",icon:"⭐",type:"adverbium",isTarget:!0,tag:"Her skal adverbiet stå!"},{num:"4. plads",title:"Hvorhen?",icon:m("mapPin","",{size:16}),type:"rest",isTarget:!1}],slots:["1. Hvad?","2. Handling?","3. Hvornår? ⭐","4. Hvorhen?"],roles:["[Subjekt]","[Verbum]","[Tidsadverbium]","[Præposition]"],chips:["Toget","ankommer","snart","til stationen"],correctSentence:["Toget","ankommer","snart","til stationen"]},{context:"Mette drikker kaffe først, og derefter skal hun cykle på arbejde.",subjekt:"Mette",verbum:"cykler",rest:"på arbejde",questionPrompt:'Hvilket tidsadverbium viser rækkefølgen ("efter kaffen") og starter sætningen med fokus?',correctAdv:"Bagefter",distractors:["Før","Aldrig","Altid"],pedagogyNote:'V2-reglen! Med tidsadverbiet "Bagefter" forrest på 1. plads SKAL verbet "cykler" stå på 2. pladsen før subjektet "Mette".',advWord:"Bagefter",advSlotIndex:0,structureType:"inversion",structureTitle:'Inversion: Tidsadverbiet "Bagefter" står forrest på 1. plads',structureNote:'Når tidsadverbiet "Bagefter" starter sætningen, rykker verbet "cykler" frem på 2. pladsen!',flowSteps:[{num:"1. plads",title:"Tidsadverbium (fokus)",icon:"⭐",type:"adverbium",isTarget:!0,tag:"Her skal adverbiet stå!"},{num:"2. plads",title:"Verbum (V2)",icon:m("zap","",{size:16}),type:"verbum",isTarget:!1},{num:"3. plads",title:"Subjekt",icon:m("user","",{size:16}),type:"subjekt",isTarget:!1},{num:"4. plads",title:"Præposition",icon:m("mapPin","",{size:16}),type:"rest",isTarget:!1}],slots:["1. Hvornår (fokus) ⭐","2. Handling (V2)","3. Hvem?","4. Hvorhen?"],roles:["[Tidsadverbium]","[Verbum - V2]","[Subjekt]","[Præposition]"],chips:["Bagefter","cykler","Mette","på arbejde"],correctSentence:["Bagefter","cykler","Mette","på arbejde"]},{context:"Klokken er 18, og Sara sidder ufortrødent med sin spændende bog.",subjekt:"Sara",verbum:"læser",rest:"i bogen",questionPrompt:"Hvilket tidsadverbium viser, at handlingen fortsætter uafbrudt fra før?",correctAdv:"stadig",distractors:["snart","før","endnu"],pedagogyNote:'"Stadig" udtrykker kontinuitet – handlingen startede i fortiden og fortsætter lige nu.',advWord:"stadig",advSlotIndex:2,structureType:"central",structureTitle:'Normal ordstilling: Tidsadverbiet "stadig" på plads 3',structureNote:'"Stadig" udtrykker fortsat handling og placeres som centraladverbium lige efter verbet.',flowSteps:[{num:"1. plads",title:"Subjekt",icon:m("user","",{size:16}),type:"subjekt",isTarget:!1},{num:"2. plads",title:"Verbum",icon:m("zap","",{size:16}),type:"verbum",isTarget:!1},{num:"3. plads",title:"Tidsadverbium",icon:"⭐",type:"adverbium",isTarget:!0,tag:"Her skal adverbiet stå!"},{num:"4. plads",title:"Hvad?",icon:m("mapPin","",{size:16}),type:"rest",isTarget:!1}],slots:["1. Hvem?","2. Handling?","3. Tidsnuance? ⭐","4. Hvad?"],roles:["[Subjekt]","[Verbum]","[Tidsadverbium]","[Præposition]"],chips:["Sara","læser","stadig","i bogen"],correctSentence:["Sara","læser","stadig","i bogen"]}];let B=["Peter","spiser","nu","frokost"];function ze(n){const i=document.createElement("div");i.className="sentence-builder-card";const s=document.createElement("div");s.className="sb-sub-nav";const u=document.createElement("button");u.className=`sb-sub-btn ${K==="free"?"active":""}`,u.innerHTML="<span>1. Udforsk & byg selv</span>";const h=document.createElement("button");h.className=`sb-sub-btn ${K==="challenge"?"active":""}`,h.innerHTML="<span>2. Opgave & puslespil</span>",s.appendChild(u),s.appendChild(h),i.appendChild(s);const p=document.createElement("div");p.style.display=K==="free"?"block":"none";const f=document.createElement("div");f.style.display=K==="challenge"?"block":"none",i.appendChild(p),i.appendChild(f),u.onclick=()=>{K="free",u.classList.add("active"),h.classList.remove("active"),p.style.display="block",f.style.display="none"},h.onclick=()=>{K="challenge",h.classList.add("active"),u.classList.remove("active"),p.style.display="none",f.style.display="block",d()};function E(){p.innerHTML=`
                <div style="text-align: center; margin-bottom: 1.5rem;">
                    <h3 style="font-size: 1.7rem; color: white; margin-bottom: 0.4rem;">Byg dine egne sætninger med tidsadverbier</h3>
                    <p style="color: #94a3b8; font-size: 1.05rem; max-width: 650px; margin: 0 auto;">
                        Vælg ét element fra hver række herunder. Læg mærke til hjælpespørgsmålene, og lyt til hvordan sætningen lyder!
                        ${L("tid_free_instr")}
                    </p>
                </div>

                <div class="grammar-legend-bar">
                    <div class="grammar-legend-item"><span class="legend-chip chip-substantiv"></span> 1. Hvem (subjekt)</div>
                    <div class="grammar-legend-item"><span class="legend-chip chip-verbum"></span> 2. Handling (verbum)</div>
                    <div class="grammar-legend-item"><span class="legend-chip chip-tid"></span> 3. Hvornår / hvor tit (tid)</div>
                    <div class="grammar-legend-item"><span class="legend-chip chip-rest"></span> 4. Resten (objekt / præposition)</div>
                </div>

                <div id="tid-free-builder-rows"></div>

                <div class="sb-live-box">
                    <div class="sb-live-label">Din samlede sætning</div>
                    <div class="sb-live-sentence" id="tid-free-live-sentence"></div>
                    <button class="sb-listen-btn" id="tid-free-listen-btn">
                        Hør udtale
                    </button>
                </div>
            `;const a=p.querySelector("#tid-free-builder-rows"),l=p.querySelector("#tid-free-live-sentence"),v=p.querySelector("#tid-free-listen-btn");function c(){l.innerHTML=`
                    <span class="grammar-word word-substantiv">${B[0]}</span>
                    <span class="grammar-word word-verbum">${B[1]}</span>
                    <span class="grammar-word word-tid">${B[2]}</span>
                    <span class="grammar-word word-rest">${B[3]}</span>.
                `}v.onclick=()=>{H(`${B[0]} ${B[1]} ${B[2]} ${B[3]}`)},Te.forEach((b,z)=>{const S=document.createElement("div");S.className=`sb-category-row ${b.catClass}`,S.innerHTML=`
                    <div class="sb-category-header">
                        <div class="sb-category-title">
                            <span>${b.icon}</span> ${b.title} ${je(b.title)}
                        </div>
                        <span class="sb-category-badge ${b.badgeClass}">${b.role}</span>
                    </div>
                    <div class="sb-chips-grid"></div>
                `;const k=S.querySelector(".sb-chips-grid");b.options.forEach(g=>{const w=document.createElement("button");w.className=`sb-chip-btn ${B[z]===g?"selected":""}`,w.textContent=g,w.onclick=()=>{B[z]=g,k.querySelectorAll(".sb-chip-btn").forEach(e=>e.classList.remove("selected")),w.classList.add("selected"),c(),H(g)},k.appendChild(w)}),a.appendChild(S)}),c()}function d(){f.innerHTML="";const a=Z[F],l=document.createElement("div");l.className="sb-task-header";const v=document.createElement("div");v.innerHTML=`
                <div style="font-size: 0.85rem; color: #fbbf24; font-weight: 800; text-transform: uppercase;">
                    Udfordring ${F+1} af ${Z.length}
                </div>
                <h3 style="font-size: 1.5rem; color: white; margin: 0.2rem 0;">Vælg adverbiet & saml puslespillet</h3>
            `,l.appendChild(v);const c=document.createElement("div");c.className="sb-task-pills",Z.forEach((t,r)=>{const T=document.createElement("div");T.className=`sb-task-pill ${r===F?"active":""} ${he.has(r)?"done":""}`,T.textContent=r+1,T.onclick=()=>{F=r,d()},c.appendChild(T)}),l.appendChild(c),f.appendChild(l);const b=document.createElement("div");b.className="sb-context-card";const z=a.correctSentence.map((t,r)=>{if(r===a.advSlotIndex)return'<span class="sb-sentence-blank" id="sb-live-adv-blank">________</span>';const T=r===a.correctSentence.length-1;return`<span class="sb-sentence-word">${t}${T?".":""}</span>`}).join(" "),S=a.correctSentence.map((t,r)=>{const T=a.flowSteps[r],N=a.slots[r];return r===a.advSlotIndex?`
                        <div class="sb-context-chip tid target-placeholder" id="sb-context-chip-adv">
                            <span class="sb-chip-role">${N}</span>
                            <span id="sb-chip-adv-val" style="font-weight: 800; letter-spacing: 2px;">________</span>
                        </div>
                    `:`
                    <div class="sb-context-chip ${T.type==="adverbium"?"tid":T.type}">
                        <span class="sb-chip-role">${N}</span>
                        <span>${t}</span>
                    </div>
                `}).join("");b.innerHTML=`
                <div class="sb-context-title"><em>${a.context}</em> ${L(a.context,`tid_sb_c_${F+1}`)}</div>
                <div class="sb-context-elements" style="margin-bottom: 1rem;">
                    ${S}
                </div>
                <div class="sb-target-sentence-card">
                    <div class="sb-target-sentence-label">Sætning med tom plads til tidsadverbiet:</div>
                    <div class="sb-target-sentence-display" id="sb-target-sentence-display">
                        ${z}
                    </div>
                </div>
            `,f.appendChild(b);const k=document.createElement("div");k.className="sb-question-box",k.innerHTML=`
                <div style="font-size: 0.85rem; color: #fbbf24; font-weight: 700; text-transform: uppercase; margin-bottom: 0.3rem;">
                    Trin 1: Vælg det rigtige tidsadverbium
                </div>
                <div class="sb-question-text">${a.questionPrompt} ${L(a.questionPrompt,`tid_sb_q_${F+1}`)}</div>
            `,f.appendChild(k);const g=document.createElement("div");g.className="sb-options-grid";const w=document.createElement("div");w.className="sb-pedagogy-feedback-container",w.style.display="none";const e=document.createElement("div");e.className="sb-puzzle-section",e.style.display="none",[a.correctAdv,...a.distractors].sort(()=>Math.random()-.5).forEach(t=>{const r=document.createElement("button");r.className="sb-option-btn",r.textContent=t,r.onclick=()=>{if(!r.classList.contains("correct"))if(t===a.correctAdv){r.classList.add("correct"),g.querySelectorAll(".sb-option-btn").forEach(me=>{me!==r&&(me.style.opacity="0.4"),me.style.pointerEvents="none"});const T=b.querySelector("#sb-live-adv-blank");T&&(T.textContent=a.correctAdv,T.classList.add("filled"));const N=b.querySelector("#sb-chip-adv-val");N&&(N.innerHTML=`${a.correctAdv} <span style="color: #4ade80;">&#10003;</span>`);const y=b.querySelector("#sb-context-chip-adv");y&&y.classList.add("chip-filled"),w.innerHTML=`
                            <div class="sb-pedagogy-alert" style="margin-bottom: 1.2rem; padding: 1rem 1.4rem; background: rgba(34, 197, 94, 0.15); border: 2px solid #22c55e; border-radius: 12px; color: #f8fafc; font-size: 1.05rem; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 0.8rem;">
                                <div>
                                    <strong style="color: #60a5fa; font-size: 1.15rem;">Rigtigt tidsadverbium!</strong>
                                    <div style="margin-top: 0.25rem; color: #cbd5e1;">${a.pedagogyNote}</div>
                                </div>
                                <button class="sb-listen-btn" style="padding: 0.5rem 1rem; font-size: 0.9rem;" id="sb-speak-target-btn">
                                    Hør sætning
                                </button>
                            </div>
                        `,w.style.display="block";const O=w.querySelector("#sb-speak-target-btn");O&&(O.onclick=()=>H(a.correctSentence.join(" "))),H(t),x(e,a),e.style.display="block",setTimeout(()=>{typeof e.scrollIntoView=="function"&&e.scrollIntoView({behavior:"smooth",block:"nearest"})},150)}else r.classList.add("incorrect"),H("Prøv igen"),setTimeout(()=>r.classList.remove("incorrect"),600)},g.appendChild(r)}),f.appendChild(g),f.appendChild(w),f.appendChild(e)}function x(a,l){const v=l.structureType==="inversion";a.innerHTML=`
                <div class="sb-puzzle-title">
                    Trin 2: Puslespillet – Saml hele sætningen!
                </div>
                <div class="sb-puzzle-desc">
                    Læg mærke til den fremhævede plads med <strong>⭐</strong> – der skal adverbiet placeres. Klik på brikkerne i den rigtige rækkefølge:
                </div>

                <!-- Grafisk ordstillings-guide: Viser præcis hvor i sætningen adverbiet står -->
                <div class="sb-structure-diagram">
                    <div class="structure-diagram-header">
                        <span class="structure-diagram-badge ${v?"badge-inversion":"badge-central"}">
                            ${v?"INVERSION (tidsadverbium forrest på 1. plads)":"NORMAL ORDSTILLING (centraladverbium på 3. plads)"}
                        </span>
                        <span class="structure-diagram-hint">${l.structureNote}</span>
                    </div>
                    <div class="structure-diagram-flow">
                        ${l.flowSteps.map((e,o)=>`
                            <div class="flow-step ${e.isTarget?"active-target":"step-"+e.type}">
                                <div style="font-size: 1.25rem;">${e.icon}</div>
                                <div class="flow-num">${e.num}</div>
                                <div class="flow-title">${e.title}</div>
                                ${e.isTarget?'<div class="flow-target-tag">HER STÅR ADVERBIET!</div>':""}
                            </div>
                            ${o<l.flowSteps.length-1?'<div class="flow-arrow">→</div>':""}
                        `).join("")}
                    </div>
                </div>

                <div class="sb-puzzle-slots" id="tid-puzzle-slots-grid"></div>
                <div class="sb-puzzle-chips" id="tid-puzzle-chips-pool"></div>

                <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
                    <button class="reset-slots-btn" id="tid-puzzle-reset-btn">↺ Nulstil brikker</button>
                    <div id="tid-puzzle-status" style="font-weight: 700; color: #22c55e;"></div>
                </div>
            `;const c=a.querySelector("#tid-puzzle-slots-grid"),b=a.querySelector("#tid-puzzle-chips-pool"),z=a.querySelector("#tid-puzzle-reset-btn"),S=a.querySelector("#tid-puzzle-status");let k=[];const g=[...l.chips].sort(()=>Math.random()-.5);function w(){c.innerHTML="",l.slots.forEach((e,o)=>{const t=document.createElement("div"),r=o===l.advSlotIndex,T=!!k[o],N=l.flowSteps[o].type;if(t.className=`sb-puzzle-slot ${T?"filled":""} ${r?"target-adverbium-slot":"slot-"+N}`,r){const y=document.createElement("div");y.className="slot-target-callout",y.innerHTML=T?"&#10003; Adverbium":"Adverbiets plads",t.appendChild(y)}if(T){const y=document.createElement("span");y.style.marginTop=r?"0.45rem":"0",y.style.fontWeight="800",r&&(y.style.color="#fbbf24"),y.textContent=k[o],t.appendChild(y),t.onclick=()=>{k.splice(o,1),w()}}else{const y=document.createElement("span");y.className="slot-hint",y.style.marginTop=r?"0.45rem":"0",r&&(y.style.color="#fbbf24"),y.textContent=e,t.appendChild(y);const O=document.createElement("span");O.className="slot-role",O.textContent=l.roles[o],t.appendChild(O)}c.appendChild(t)}),b.innerHTML="",g.forEach(e=>{const o=document.createElement("button"),t=e===l.advWord;o.className=`sb-puzzle-chip ${t?"chip-is-adv":""} ${k.includes(e)?"used":""}`,o.innerHTML=t?`<span>⭐</span> <span>${e}</span>`:`<span>${e}</span>`,o.onclick=()=>{k.length<l.slots.length&&!k.includes(e)&&(k.push(e),H(e),w())},b.appendChild(o)}),k.length===l.correctSentence.length?k.every((o,t)=>o===l.correctSentence[t])?(he.add(F),S.innerHTML=`
                            <span style="color: #60a5fa; margin-right: 1rem;">Perfekt samlet!</span>
                            <button class="detektiv-next-btn" style="display: inline-block; padding: 0.6rem 1.4rem;" id="tid-task-next-btn">
                                ${F<Z.length-1?"Næste opgave →":"Afslut puslespil"}
                            </button>
                        `,H(k.join(" ")),a.querySelector("#tid-task-next-btn").onclick=()=>{F<Z.length-1?(F++,d()):S.innerHTML='<span style="color: #fbbf24;">Alle 6 tids-udfordringer gennemført flot!</span>'}):S.innerHTML='<span style="color: #ef4444;">Ikke helt rigtig rækkefølge – prøv igen!</span>':S.innerHTML=""}z.onclick=()=>{k=[],w()},w()}E(),n.innerHTML="",n.appendChild(i)}let W=0,X=0,oe=!1;const ee=[{sentenceBefore:"Klokken er kun 6, men Peter er",sentenceAfter:"vågen og spiser morgenmad.",options:["allerede","endnu","før"],correct:"allerede",feedback:'Korrekt! "Allerede" bruges om noget, der sker før forventet tid.'},{sentenceBefore:"Butikken er ikke åben",sentenceAfter:"i dag.",options:["allerede","endnu","stadig"],correct:"endnu",feedback:'Korrekt! Sammen med "ikke" hedder det altid "ikke endnu".'},{sentenceBefore:"Er du",sentenceAfter:"på arbejde? Klokken er mange!",options:["stadig","snart","endnu"],correct:"stadig",feedback:'Rigtigt! "Stadig" viser, at en tilstand fortsætter uden stop.'},{sentenceBefore:"Vent lige på mig, jeg kommer",sentenceAfter:"!",options:["straks","længe","før"],correct:"straks",feedback:'Flot! "Straks" betyder lige med det samme uden forsinkelse.'},{sentenceBefore:"Vi ventede",sentenceAfter:"på bussen i regnvejret.",options:["længe","snart","straks"],correct:"længe",feedback:'Korrekt! "Længe" angiver en lang tidsmæssig varighed.'},{sentenceBefore:"Jeg drikker",sentenceAfter:"kaffe om morgenen, hver dag.",options:["altid","sommetider","sjældent"],correct:"altid",feedback:'Korrekt! 100% af gangene hedder "altid".'},{sentenceBefore:"Han spiser",sentenceAfter:"fisk, for han kan slet ikke lide det.",options:["aldrig","ofte","tit"],correct:"aldrig",feedback:'Korrekt! 0% af gangene hedder "aldrig".'},{sentenceBefore:"Først spiser vi, og",sentenceAfter:"går vi en tur.",options:["bagefter","før","siden"],correct:"bagefter",feedback:'Rigtigt! "Bagefter" viser det efterfølgende trin i rækkefølgen.'},{sentenceBefore:"Toget kommer",sentenceAfter:", se ud på sporet!",options:["snart","længe","før"],correct:"snart",feedback:'Korrekt! "Snart" viser at det sker om kort tid i fremtiden.'},{sentenceBefore:"Sommetider cykler jeg, og",sentenceAfter:"tager jeg bussen.",options:["sommetider","altid","aldrig"],correct:"sommetider",feedback:'Korrekt! "Sommetider" viser 50% frekvens (nogle gange).'},{sentenceBefore:"Uret har gået trofast",sentenceAfter:"år 1900.",options:["siden","før","bagefter"],correct:"siden",feedback:'Flot! "Siden" angiver et startpunkt i fortiden indtil nu.'},{sentenceBefore:"Nej, nu tabte jeg nøglerne",sentenceAfter:"! Det er anden gang i dag.",options:["igen","snart","endnu"],correct:"igen",feedback:'Korrekt! "Igen" bruges om gentagelse af en handling.'}];function ge(n){const i=document.createElement("div");i.className="kontekst-container";const s=ee[W],u=document.createElement("div");u.className="detektiv-header",u.innerHTML=`
            <div class="detektiv-progress-badge">Spørgsmål ${W+1} af ${ee.length}</div>
            <div class="detektiv-score-badge">⭐ Score: ${X} point</div>
        `,i.appendChild(u);const h=document.createElement("div");h.className="cloze-card";const p=document.createElement("div");p.className="cloze-sentence-display",p.innerHTML=`
            ${s.sentenceBefore} <span class="cloze-blank" id="cloze-target-blank">_____</span> ${s.sentenceAfter}
        `,h.appendChild(p);const f=document.createElement("div");f.className="cloze-options-grid";const E=document.createElement("div");E.className="cloze-didactic-feedback",E.style.display="none";const d=document.createElement("button");d.className="detektiv-next-btn",d.textContent=W<ee.length-1?"Næste sætning →":"Afslut opgaven",d.style.display="none",s.options.forEach(x=>{const a=document.createElement("button");a.className="cloze-option-btn",a.textContent=x,a.onclick=()=>{if(oe)return;oe=!0;const l=f.querySelectorAll(".cloze-option-btn");l.forEach(c=>c.disabled=!0);const v=p.querySelector("#cloze-target-blank");v.textContent=x,x===s.correct?(a.classList.add("correct"),X+=10,E.innerHTML=`<strong>Rigtigt!</strong> ${s.feedback}`,H(`${s.sentenceBefore} ${x} ${s.sentenceAfter}`)):(a.classList.add("wrong"),s.options.forEach((c,b)=>{c===s.correct&&l[b].classList.add("correct")}),E.innerHTML=`<strong>Pædagogisk forklaring:</strong> ${s.feedback}`),E.style.display="block",d.style.display="block",u.querySelector(".detektiv-score-badge").textContent=`⭐ Score: ${X} point`},f.appendChild(a)}),h.appendChild(f),h.appendChild(E),d.onclick=()=>{oe=!1,W<ee.length-1?(W++,ge(n)):Ee(i,n)},h.appendChild(d),i.appendChild(h),n.innerHTML="",n.appendChild(i)}function Ee(n,i){n.innerHTML=`
            <div style="text-align: center; padding: 2.5rem;">
                <div style="font-size: 2.5rem; margin-bottom: 1rem;">${m("trophy","",{size:48})}</div>
                <h2 style="font-size: 2.2rem; margin-bottom: 0.8rem; color: white;">Fantastisk klaret!</h2>
                <p style="font-size: 1.2rem; color: #94a3b8; margin-bottom: 1.5rem;">
                    Du gennemførte tids-nuancen med <strong>${X} af ${ee.length*10} point</strong>!
                </p>
                <div style="background: rgba(245, 158, 11, 0.15); border: 1px solid #f59e0b; border-radius: 14px; padding: 1.4rem; max-width: 650px; margin: 0 auto 2rem; color: #fef3c7; text-align: left; line-height: 1.6;">
                    <strong>Husk de 3 vigtigste tids-regler:</strong><br>
                    1. <strong>Allerede vs. endnu:</strong> <em>Allerede</em> er tidligere end forventet. <em>Ikke endnu</em> er forventet lidt senere.<br>
                    2. <strong>Stadig:</strong> Viser at noget fortsætter uafbrudt fra fortiden ind i nuet.<br>
                    3. <strong>V2-inversion:</strong> Sætter du tidsadverbiets ord forrest (<em>nu, bagefter, sommetider</em>), SKAL verbet stå på 2. pladsen!
                </div>
                <div style="display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap;">
                    <button class="detektiv-next-btn" id="restart-cloze-btn">
                        Tag testen igen
                    </button>
                    <button class="detektiv-next-btn" style="background: #334155;" id="back-to-hub-btn">
                        Tilbage til adverbie-oversigten
                    </button>
                </div>
            </div>
        `,n.querySelector("#restart-cloze-btn").onclick=()=>{W=0,X=0,oe=!1,ge(i)},n.querySelector("#back-to-hub-btn").onclick=()=>{ue("top100_adverbier")}}ve(M),R.appendChild(I)}export{Ne as renderAdverbierTidView};
