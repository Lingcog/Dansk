import{h as C,g as Ce,l as je,m as D,o as Be}from"./translations-bundle-fVTytiEd.js";import{e as ke,f as ye,i as Le,A as $e}from"./index-C_coYxuu.js";import{r as Y}from"./designSystemIcons-BbycS5p3.js";function N(K){return K?K.replace(/[\p{Extended_Pictographic}\uFE0F]/gu,"").trim():""}function Ne(K,be,I={}){K.innerHTML="",ke(ye());const $=document.createElement("div");$.className="view-container adverbier-sted-view";const ie=document.createElement("div");ie.className="top-bar";const U=document.createElement("button");if(U.className="back-btn",U.innerHTML=`← ${C("back")}`,U.onclick=()=>be("top100_adverbier"),ie.appendChild(U),$.appendChild(ie),Le()){const r=ye(),e=document.createElement("div");e.className="adv-localhost-toggle-bar",e.innerHTML=`
            <div class="adv-toggle-label">
                <span class="adv-pulse-dot"></span>
                <strong>Localhost Adverbium-nuance:</strong>
                <span class="adv-toggle-hint">Vælg mellem 4 dybblå nuancer live mod vinrød bund:</span>
            </div>
            <div class="adv-toggle-buttons">
                ${Object.values($e).map(n=>`
                    <button class="adv-nuance-btn ${n.id===r?"active":""}" 
                            data-nuance="${n.id}" 
                            title="${n.desc}">
                        <span>${n.name}</span>
                    </button>
                `).join("")}
            </div>
        `,e.querySelectorAll(".adv-nuance-btn").forEach(n=>{n.onclick=()=>{const p=n.dataset.nuance;ke(p),e.querySelectorAll(".adv-nuance-btn").forEach(d=>{d.classList.toggle("active",d.dataset.nuance===p)})}}),$.appendChild(e)}function H(r){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const e=new SpeechSynthesisUtterance(r);e.lang="da-DK",e.rate=.9,window.speechSynthesis.speak(e)}const J=[{id:"hjem",word:"hjem",type:"retning",typeLabel:"Retning (bevægelse)",pairId:"hjemme",pairWord:"hjemme",pairType:"hvile",x:20,y:54,sceneDesc:"Cyklisten på stien er på vej hjemad mod huset.",meaning:"Bevægelse mod sit eget hjem / bolig",sentence:"Mette cykler hurtigt hjem efter arbejde.",ruleHint:"Kort form uden -e: bruges ved bevægelse mod hjemmet (gå hjem, køre hjem, tage hjem)."},{id:"hjemme",word:"hjemme",type:"hvile",typeLabel:"Hvile (placering / ro)",pairId:"hjem",pairWord:"hjem",pairType:"retning",x:68,y:58,sceneDesc:"Far sidder i lænestolen i stuen og læser en god bog.",meaning:"Placering i sit eget hjem i ro",sentence:"Far sidder hjemme i stuen og læser en god bog.",ruleHint:"Lang form med -e: bruges når man befinder sig i hjemmet i ro (være hjemme, blive hjemme)."},{id:"ind",word:"ind",type:"retning",typeLabel:"Retning (bevægelse)",pairId:"inde",pairWord:"inde",pairType:"hvile",x:50,y:59,sceneDesc:"Børnene løber ind gennem døren ind i huset.",meaning:"Bevægelse ind i et rum eller bygning",sentence:"Børnene skynder sig ind, fordi det begynder at regne.",ruleHint:"Kort form uden -e: bevægelse ind i et afgrænset rum (komme ind, gå ind)."},{id:"inde",word:"inde",type:"hvile",typeLabel:"Hvile (placering / ro)",pairId:"ind",pairWord:"ind",pairType:"retning",x:61,y:67,sceneDesc:"Katten ligger trygt og sover inde i den varme stue.",meaning:"Placering indendørs på ét sted",sentence:"Katten sover trygt inde i den varme stue.",ruleHint:"Lang form med -e: placering indendørs uden bevægelse mod nyt rum (være inde, sidde inde)."},{id:"ud",word:"ud",type:"retning",typeLabel:"Retning (bevægelse)",pairId:"ude",pairWord:"ude",pairType:"hvile",x:83,y:65,sceneDesc:"Hunden springer ivrigt ud ad terrassedøren mod haven.",meaning:"Bevægelse ud i det fri eller ud af et rum",sentence:"Hunden løber glad ud i den grønne have.",ruleHint:"Kort form uden -e: bevægelse udad (gå ud, kigge ud, løbe ud)."},{id:"ude",word:"ude",type:"hvile",typeLabel:"Hvile (placering / ro)",pairId:"ud",pairWord:"ud",pairType:"retning",x:94,y:69,sceneDesc:"Kvinden solbader i liggestolen ude på græsplænen.",meaning:"Placering udendørs på ét sted",sentence:"Mor solbader og slapper af ude på græsplænen.",ruleHint:"Lang form med -e: placering udendørs i ro (være ude, ligge ude, sidde ude)."},{id:"op",word:"op",type:"retning",typeLabel:"Retning (bevægelse)",pairId:"oppe",pairWord:"oppe",pairType:"hvile",x:60,y:48,sceneDesc:"Drengen går op ad trappen mod første sal.",meaning:"Bevægelse opad mod en højere etage / position",sentence:"Lucas går op ad trappen til sit værelse.",ruleHint:"Kort form uden -e: bevægelse opad (gå op, kravle op, kigge op)."},{id:"oppe",word:"oppe",type:"hvile",typeLabel:"Hvile (placering / ro)",pairId:"op",pairWord:"op",pairType:"retning",x:38,y:26,sceneDesc:"Pigen står oppe ved kvistvinduet og vinker glad.",meaning:"Placering i en høj position / overetage",sentence:"Emma kigger ud af vinduet oppe på førstesalen.",ruleHint:"Lang form med -e: stilstand på en høj plads (være oppe, stå oppe, sove oppe)."},{id:"ned",word:"ned",type:"retning",typeLabel:"Retning (bevægelse)",pairId:"nede",pairWord:"nede",pairType:"hvile",x:61,y:82,sceneDesc:"Kvinden bærer vasketøjskurven ned ad kældertrappen.",meaning:"Bevægelse nedad mod et lavere niveau",sentence:"Hun bærer vasketøjet ned i den kølige kælder.",ruleHint:"Kort form uden -e: bevægelse nedad (gå ned, falde ned, kigge ned)."},{id:"nede",word:"nede",type:"hvile",typeLabel:"Hvile (placering / ro)",pairId:"ned",pairWord:"ned",pairType:"retning",x:69,y:86,sceneDesc:"Vaskemaskinen står nede i det kølige kælderrum.",meaning:"Placering på et lavt niveau / i kælderen",sentence:"Vaskemaskinen står nede i kælderen og vasker tøj.",ruleHint:"Lang form med -e: placering på et lavt niveau i ro (være nede, ligge nede)."},{id:"frem",word:"frem",type:"retning",typeLabel:"Retning (bevægelse)",pairId:"fremme",pairWord:"fremme",pairType:"hvile",x:21,y:81,sceneDesc:"Postbuddet cykler frem mod havelågen for at aflevere et brev.",meaning:"Bevægelse fremad mod et mål eller synligt sted",sentence:"Postbuddet cykler frem mod husets havelåge.",ruleHint:"Kort form uden -e: bevægelse fremad mod målet (køre frem, træde frem, gå frem)."},{id:"fremme",word:"fremme",type:"hvile",typeLabel:"Hvile (placering / ro)",pairId:"frem",pairWord:"frem",pairType:"retning",x:39,y:56,sceneDesc:"Gæsten i den grønne frakke er fremme og trykker på dørklokken.",meaning:"At have nået sit mål / ankommet til stedet",sentence:"Gæsten er endelig fremme ved huset og ringer på.",ruleHint:"Lang form med -e: målet er nået, stilstand ved ankomst (være fremme)."},{id:"hen",word:"hen",type:"retning",typeLabel:"Retning (bevægelse)",pairId:"henne",pairWord:"henne",pairType:"hvile",x:91,y:52,sceneDesc:"Børnene løber hen over græsset mod gyngestativet.",meaning:"Vandret bevægelse mod en genstand eller person",sentence:"Børnene løber hen til det store gyngestativ.",ruleHint:"Kort form uden -e: bevægelse hen mod noget i nærheden (gå hen, kigge hen)."},{id:"henne",word:"henne",type:"hvile",typeLabel:"Hvile (placering / ro)",pairId:"hen",pairWord:"hen",pairType:"retning",x:93,y:38,sceneDesc:"Gyngestativet henne i det bagerste havehjørne.",meaning:"Placering i en vis afstand på stedet",sentence:"Gyngestativet står henne i det bagerste hjørne.",ruleHint:"Lang form med -e: stilstand i en vis afstand (være henne, stå henne)."},{id:"tilbage",word:"tilbage",type:"retning",typeLabel:"Retning (bevægelse)",pairId:null,pairWord:null,pairType:null,x:9,y:57,sceneDesc:"Løberen på fortovet vender om og løber tilbage.",meaning:"Bevægelse tilbage mod udgangspunktet",sentence:"Løberen vender om og løber hurtigt tilbage.",ruleHint:"Viser bevægelse mod det oprindelige udgangspunkt (køre tilbage, vende tilbage)."},{id:"væk",word:"væk",type:"retning",typeLabel:"Retning (bevægelse)",pairId:null,pairWord:null,pairType:null,x:85,y:9,sceneDesc:"En fugl letter fra taget og flyver hurtigt væk mod himlen.",meaning:"Bevægelse bort fra et sted / forsvinde",sentence:"Fuglen letter fra taget og flyver hurtigt væk.",ruleHint:"Viser fjernelse fra stedet (flyve væk, køre væk, gå væk)."},{id:"her",word:"her",type:"hvile",typeLabel:"Hvile (placering)",pairId:"der",pairWord:"der",pairType:"hvile",x:40,y:83,sceneDesc:"Postkassen og havelågen lige her tæt ved indkørslen.",meaning:"Tæt på taleren (på dette sted / hos mig)",sentence:"Postkassen står lige her ved havelågen.",ruleHint:"Angiver et sted tæt på taleren eller her i nutiden (her hos mig)."},{id:"der",word:"der",type:"hvile",typeLabel:"Hvile (placering)",pairId:"her",pairWord:"her",pairType:"hvile",x:9,y:30,sceneDesc:"Nabohuset derovre på den modsatte side af villavejen.",meaning:"Længere væk fra taleren (på det sted / derovre)",sentence:"Nabohuset ligger derovre på den anden side.",ruleHint:"Angiver et sted længere væk fra taleren (derovre, derinde, derude)."}];let L=I&&(I.subPath||I.tab)?I.subPath||I.tab:"tab_vrimmel",Q="hjem",X="all",Z=!0;const me=document.createElement("style");me.textContent=`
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

        .adverbier-sted-view {
            max-width: 1240px;
            margin: 0 auto;
            padding: 1rem 1.5rem 4rem;
            color: #f8fafc;
        }

        .adverbier-sted-view .ds-icon-emoji {
            display: none !important;
        }
        .adverbier-sted-view .ds-icon-svg {
            display: inline-flex !important;
            align-items: center;
            justify-content: center;
            vertical-align: -0.15em;
            color: currentColor;
        }
        .adverbier-sted-view .ds-icon-svg svg {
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
        .rule-retning {
            background: rgba(14, 165, 233, 0.15);
            border: 1.5px solid #0ea5e9;
            color: var(--adv-border-focus, #93C5FD);
        }
        .rule-hvile {
            background: rgba(245, 158, 11, 0.15);
            border: 1.5px solid #f59e0b;
            color: #fbbf24;
        }

        /* Tabs Nav - Oversigtsrammen med opgaver i Dyb safirblå */
        html[data-theme] .adverbier-sted-view .adv-tabs-nav,
        body[data-adv-nuance] .adv-tabs-nav,
        .adverbier-sted-view .adv-tabs-nav {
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
        html[data-theme] .adverbier-sted-view .adv-tab-btn,
        body[data-adv-nuance] .adv-tab-btn,
        .adverbier-sted-view .adv-tab-btn {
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
        html[data-theme] .adverbier-sted-view .adv-tab-btn:hover,
        body[data-adv-nuance] .adv-tab-btn:hover,
        .adverbier-sted-view .adv-tab-btn:hover {
            color: #FFFFFF !important;
            background: var(--adv-surface-hover, #112240) !important;
            border-color: var(--adv-border, #1E3A66) !important;
        }
        html[data-theme] .adverbier-sted-view .adv-tab-btn.active,
        body[data-adv-nuance] .adv-tab-btn.active,
        .adverbier-sted-view .adv-tab-btn.active {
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
            background: var(--adv-surface, #0A192F);
            padding: 0.8rem 1.2rem;
            border-radius: 14px;
            border: 1px solid var(--adv-border, #1E3A66);
        }
        .filter-group {
            display: flex;
            gap: 0.5rem;
            flex-wrap: wrap;
        }
        .filter-btn {
            background: var(--adv-surface-hover, #112240);
            color: #cbd5e1;
            border: 1px solid var(--adv-border, #1E3A66);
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
            background: var(--adv-primary, #3B82F6);
            color: white;
            border-color: var(--adv-border-focus, #60A5FA);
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
            border: 2px solid var(--adv-border, #1E3A66);
            background: var(--adv-surface-input, #050E1A);
            margin-bottom: 2rem;
        }
        .vrimmel-bg-img {
            width: 100%;
            height: auto;
            display: block;
            user-select: none;
            transition: transform 0.5s ease;
        }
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
        .pin-retning {
            background: linear-gradient(135deg, #1D4ED8, #3B82F6);
            color: white;
            border-color: #93C5FD;
        }
        .pin-hvile {
            background: linear-gradient(135deg, #0369A1, #0284C7);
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
            background: var(--adv-surface, #0A192F);
            border-radius: 20px;
            padding: 1.8rem;
            border: 2px solid var(--adv-border, #1E3A66);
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
        .badge-retning {
            background: rgba(14, 165, 233, 0.2);
            border: 1.5px solid #38bdf8;
            color: var(--adv-border-focus, #60A5FA);
        }
        .badge-hvile {
            background: rgba(245, 158, 11, 0.2);
            border: 1.5px solid #f59e0b;
            color: #fbbf24;
        }
        .inspector-speak-btn {
            background: var(--adv-surface-hover, #112240);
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
            background: var(--adv-primary, #3B82F6);
            transform: scale(1.1);
        }
        .inspector-scene-desc {
            background: var(--adv-surface-input, #050E1A);
            border-left: 4px solid var(--adv-primary, #3B82F6);
            padding: 0.8rem 1rem;
            border-radius: 0 12px 12px 0;
            font-size: 0.95rem;
            color: #cbd5e1;
            line-height: 1.5;
        }
        .inspector-sentence-box {
            background: rgba(2, 132, 199, 0.1);
            border: 1px solid rgba(56, 189, 248, 0.25);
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
            color: var(--adv-border-focus, #60A5FA);
        }
        .inspector-right {
            display: flex;
            flex-direction: column;
            gap: 1.2rem;
            background: var(--adv-surface-input, #050E1A);
            padding: 1.4rem;
            border-radius: 16px;
            border: 1px solid var(--adv-border, #1E3A66);
        }
        .pair-switch-card {
            background: var(--adv-surface, #0A192F);
            border-radius: 12px;
            padding: 1rem;
            border: 1px solid var(--adv-border, #1E3A66);
            display: flex;
            flex-direction: column;
            gap: 0.6rem;
        }
        .pair-switch-header {
            font-size: 0.85rem;
            color: var(--adv-text-muted, #BFDBFE);
            font-weight: 700;
            text-transform: uppercase;
        }
        .pair-action-btn {
            background: linear-gradient(135deg, #0284c7, #0369a1);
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
            background: linear-gradient(135deg, #0369a1, #075985);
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
            color: #f59e0b;
        }

        /* Tab 2: Detektiv Viewfinder */
        .detektiv-container {
            background: var(--adv-surface, #0A192F);
            border-radius: 20px;
            padding: 2rem;
            border: 2px solid var(--adv-border, #1E3A66);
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
            background: var(--adv-primary, #3B82F6);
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
            border: 3px solid #38bdf8;
            box-shadow: 0 0 30px rgba(56, 189, 248, 0.3), inset 0 0 30px rgba(0,0,0,0.8);
            margin-bottom: 1.5rem;
            background: var(--adv-surface-input, #050E1A);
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
            border: 2px dashed rgba(56, 189, 248, 0.8);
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
            background: #38bdf8;
            box-shadow: 0 0 10px #38bdf8;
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
            color: var(--adv-border-focus, #60A5FA);
            font-weight: 700;
        }
        .detektiv-prompt-box {
            background: var(--adv-surface-input, #050E1A);
            padding: 1.3rem;
            border-radius: 14px;
            margin-bottom: 1.5rem;
            border: 1px solid var(--adv-border, #1E3A66);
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
            background: var(--adv-surface-hover, #112240);
            color: white;
            border: 2px solid var(--adv-border, #1E3A66);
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
            background: rgba(30, 58, 102, 0.85);
            border-color: #60A5FA;
            box-shadow: 0 0 18px rgba(59, 130, 246, 0.6);
            transform: translateY(-2px);
        }
        .detektiv-choice-btn.correct {
            background: linear-gradient(135deg, #15803D 0%, #22C55E 100%) !important;
            border-color: #86EFAC !important;
            color: white !important;
            box-shadow: 0 0 22px rgba(34, 197, 94, 0.85), inset 0 1px 2px rgba(255, 255, 255, 0.5) !important;
        }
        .detektiv-choice-btn.wrong {
            background: linear-gradient(135deg, #991B1B 0%, #DC2626 100%) !important;
            border-color: #FCA5A5 !important;
            color: white !important;
            box-shadow: 0 0 16px rgba(239, 68, 68, 0.6) !important;
            opacity: 0.75;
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
            background: var(--adv-primary, #3B82F6);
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
            background: #0284c7;
            transform: translateY(-2px);
        }

        /* Tab 3: Retnings-Vippen (Sorteringsspil) */
        .vippe-container {
            background: var(--adv-surface, #0A192F);
            border-radius: 20px;
            padding: 2rem;
            border: 2px solid var(--adv-border, #1E3A66);
            max-width: 1000px;
            margin: 0 auto;
        }
        .vippe-intro {
            text-align: center;
            margin-bottom: 2rem;
        }
        .vippe-intro h2 {
            font-size: 1.8rem;
            font-weight: 800;
            color: white;
            margin-bottom: 0.5rem;
        }
        .vippe-intro p {
            color: var(--adv-text-muted, #BFDBFE);
            font-size: 1.05rem;
        }
        .vippe-zones-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1.5rem;
            margin-bottom: 2rem;
        }
        @media (max-width: 700px) {
            .vippe-zones-grid { grid-template-columns: 1fr; }
        }
        .vippe-drop-zone {
            background: var(--adv-surface-input, #050E1A);
            border-radius: 18px;
            padding: 1.5rem;
            min-height: 240px;
            display: flex;
            flex-direction: column;
            border: 2px dashed rgba(255, 255, 255, 0.15);
            transition: all 0.3s ease;
        }
        .zone-retning {
            border-color: rgba(14, 165, 233, 0.5);
        }
        .zone-retning.highlight {
            border-color: var(--adv-border-focus, #60A5FA);
            background: rgba(14, 165, 233, 0.08);
        }
        .zone-hvile {
            border-color: rgba(245, 158, 11, 0.5);
        }
        .zone-hvile.highlight {
            border-color: #fbbf24;
            background: rgba(245, 158, 11, 0.08);
        }
        .zone-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 1rem;
            padding-bottom: 0.8rem;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }
        .zone-title {
            font-size: 1.2rem;
            font-weight: 800;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .zone-chips-container {
            display: flex;
            flex-wrap: wrap;
            gap: 0.6rem;
            flex-grow: 1;
            align-content: flex-start;
        }
        .vippe-unassigned-pool {
            background: var(--adv-surface-input, #050E1A);
            border-radius: 16px;
            padding: 1.4rem;
            margin-bottom: 1.5rem;
            border: 1px solid var(--adv-border, #1E3A66);
        }
        .pool-header {
            font-size: 0.95rem;
            color: var(--adv-text-muted, #BFDBFE);
            font-weight: 700;
            margin-bottom: 1rem;
            text-transform: uppercase;
        }
        .pool-chips {
            display: flex;
            flex-wrap: wrap;
            gap: 0.7rem;
            justify-content: center;
        }
        .vippe-chip {
            background: var(--adv-surface-hover, #112240);
            color: white;
            border: 1px solid rgba(255, 255, 255, 0.15);
            padding: 0.6rem 1.1rem;
            border-radius: 20px;
            font-size: 1rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s;
            user-select: none;
            display: flex;
            align-items: center;
            gap: 0.4rem;
        }
        .vippe-chip:hover {
            transform: translateY(-2px);
            background: #475569;
            border-color: var(--adv-border-focus, #60A5FA);
        }
        .vippe-chip.selected {
            background: linear-gradient(135deg, #1D4ED8 0%, #3B82F6 100%) !important;
            border: 2px solid #BAE6FD !important;
            color: #FFFFFF !important;
            box-shadow: 0 0 22px rgba(59, 130, 246, 0.95), 0 0 38px rgba(59, 130, 246, 0.55), inset 0 1px 2px rgba(255, 255, 255, 0.6) !important;
            transform: scale(1.08) !important;
            font-weight: 800 !important;
        }
        .vippe-feedback {
            text-align: center;
            min-height: 48px;
            font-size: 1.05rem;
            font-weight: 600;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 0.8rem;
            border-radius: 12px;
            margin-bottom: 1.5rem;
        }

        /* Tab 4: Sætningsbyggeren (Fuld to-trins model som i verberne) */
        .sentence-builder-card {
            max-width: 960px;
            margin: 0 auto;
            background: var(--adv-surface-input, #050E1A);
            border: 1px solid var(--adv-border, #1E3A66);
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
            color: var(--adv-text-muted, #BFDBFE);
            border: 1px solid var(--adv-border, #1E3A66);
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
            border-color: var(--adv-border-focus, #60A5FA);
            background: rgba(14, 165, 233, 0.1);
        }
        .sb-sub-btn.active {
            background: linear-gradient(135deg, #0284c7, #0ea5e9);
            color: white;
            border-color: var(--adv-border-focus, #60A5FA);
            box-shadow: 0 4px 15px rgba(14, 165, 233, 0.4);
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
            border: 1px solid var(--adv-border, #1E3A66);
            font-size: 0.85rem;
        }
        .grammar-legend-item { display: flex; align-items: center; gap: 0.4rem; }
        .legend-chip { width: 12px; height: 12px; border-radius: 3px; display: inline-block; }
        .chip-substantiv { background: #22c55e; box-shadow: 0 0 6px rgba(34, 197, 94, 0.6); }
        .chip-verbum { background: #ef4444; box-shadow: 0 0 6px rgba(239, 68, 68, 0.6); }
        .chip-sted { background: var(--adv-primary, #3B82F6); box-shadow: 0 0 10px rgba(59, 130, 246, 0.9); }
        .chip-rest { background: #a855f7; box-shadow: 0 0 6px rgba(168, 85, 247, 0.6); }

        .sb-category-row {
            margin-bottom: 1.3rem;
            background: rgba(10, 25, 47, 0.65);
            border-radius: 14px;
            padding: 1.1rem 1.3rem;
            border: 1px solid var(--adv-border, #1E3A66);
            border-left: 5px solid #475569;
            box-shadow: 0 4px 18px rgba(0, 0, 0, 0.25);
            transition: all 0.25s ease;
        }
        .sb-cat-subjekt { 
            border-left-color: #22c55e; 
            box-shadow: -3px 0 12px rgba(34, 197, 94, 0.25), 0 4px 18px rgba(0, 0, 0, 0.25); 
        }
        .sb-cat-verbum { 
            border-left-color: #ef4444; 
            box-shadow: -3px 0 12px rgba(239, 68, 68, 0.25), 0 4px 18px rgba(0, 0, 0, 0.25); 
        }
        .sb-cat-sted { 
            border-left-color: var(--adv-primary, #3B82F6) !important; 
            background: rgba(10, 25, 47, 0.88) !important;
            border-color: rgba(59, 130, 246, 0.35) !important;
            box-shadow: -4px 0 18px rgba(59, 130, 246, 0.45), 0 6px 24px rgba(0, 0, 0, 0.35) !important; 
        }
        .sb-cat-rest { 
            border-left-color: #a855f7; 
            box-shadow: -3px 0 12px rgba(168, 85, 247, 0.25), 0 4px 18px rgba(0, 0, 0, 0.25); 
        }

        .sb-category-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 0.8rem;
            flex-wrap: wrap;
            gap: 0.4rem;
        }
        .sb-category-title {
            font-size: 0.98rem;
            font-weight: 700;
            color: #FFFFFF;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .sb-category-badge {
            font-size: 0.75rem;
            font-weight: 800;
            text-transform: uppercase;
            padding: 0.25rem 0.65rem;
            border-radius: 8px;
            letter-spacing: 0.5px;
        }
        .badge-cat-subjekt { 
            background: rgba(34, 197, 94, 0.18); 
            color: #86efac; 
            border: 1.5px solid #22c55e; 
            box-shadow: 0 0 10px rgba(34, 197, 94, 0.3); 
        }
        .badge-cat-verbum { 
            background: rgba(239, 68, 68, 0.18); 
            color: #fca5a5; 
            border: 1.5px solid #ef4444; 
            box-shadow: 0 0 10px rgba(239, 68, 68, 0.3); 
        }
        .badge-cat-sted { 
            background: rgba(59, 130, 246, 0.28); 
            color: #FFFFFF; 
            border: 1.5px solid #60A5FA; 
            box-shadow: 0 0 14px rgba(59, 130, 246, 0.6); 
            text-shadow: 0 0 8px rgba(96, 165, 250, 0.6);
        }
        .badge-cat-rest { 
            background: rgba(168, 85, 247, 0.18); 
            color: #e9d5ff; 
            border: 1.5px solid #a855f7; 
            box-shadow: 0 0 10px rgba(168, 85, 247, 0.3); 
        }

        .sb-chips-grid {
            display: flex;
            flex-wrap: wrap;
            gap: 0.6rem;
        }
        .sb-chip-btn {
            background: rgba(10, 25, 47, 0.75);
            color: #e2e8f0;
            border: 1.5px solid rgba(255, 255, 255, 0.16);
            padding: 0.6rem 1.1rem;
            border-radius: 12px;
            font-size: 0.96rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.22s cubic-bezier(0.16, 1, 0.3, 1);
            user-select: none;
        }
        .sb-chip-btn:hover:not(.selected) {
            color: #FFFFFF;
            transform: translateY(-2px);
        }
        .sb-cat-subjekt .sb-chip-btn:hover:not(.selected) {
            background: rgba(20, 83, 45, 0.45);
            border-color: #4ade80;
            box-shadow: 0 0 12px rgba(34, 197, 94, 0.35);
        }
        .sb-cat-verbum .sb-chip-btn:hover:not(.selected) {
            background: rgba(127, 29, 29, 0.45);
            border-color: #f87171;
            box-shadow: 0 0 12px rgba(239, 68, 68, 0.35);
        }
        .sb-cat-sted .sb-chip-btn:hover:not(.selected) {
            background: rgba(30, 58, 102, 0.55);
            border-color: #60a5fa;
            box-shadow: 0 0 14px rgba(59, 130, 246, 0.45);
        }
        .sb-cat-rest .sb-chip-btn:hover:not(.selected) {
            background: rgba(88, 28, 135, 0.45);
            border-color: #c084fc;
            box-shadow: 0 0 12px rgba(168, 85, 247, 0.35);
        }

        .sb-chip-btn.selected {
            font-weight: 800;
            transform: translateY(-2px) scale(1.05);
        }
        .sb-cat-subjekt .sb-chip-btn.selected {
            background: linear-gradient(135deg, #15803D 0%, #22C55E 100%) !important;
            color: #FFFFFF !important;
            border: 2px solid #BBF7D0 !important;
            box-shadow: 0 0 18px rgba(34, 197, 94, 0.85), 0 0 32px rgba(34, 197, 94, 0.4), inset 0 1px 2px rgba(255, 255, 255, 0.5) !important;
            text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
        }
        .sb-cat-verbum .sb-chip-btn.selected {
            background: linear-gradient(135deg, #B91C1C 0%, #EF4444 100%) !important;
            color: #FFFFFF !important;
            border: 2px solid #FECACA !important;
            box-shadow: 0 0 18px rgba(239, 68, 68, 0.85), 0 0 32px rgba(239, 68, 68, 0.4), inset 0 1px 2px rgba(255, 255, 255, 0.5) !important;
            text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
        }
        .sb-cat-sted .sb-chip-btn.selected {
            background: linear-gradient(135deg, #1D4ED8 0%, #3B82F6 100%) !important;
            color: #FFFFFF !important;
            border: 2px solid #BAE6FD !important;
            box-shadow: 0 0 22px rgba(59, 130, 246, 0.95), 0 0 38px rgba(59, 130, 246, 0.6), inset 0 1px 2px rgba(255, 255, 255, 0.6) !important;
            text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
            letter-spacing: 0.3px;
        }
        .sb-cat-rest .sb-chip-btn.selected {
            background: linear-gradient(135deg, #7E22CE 0%, #A855F7 100%) !important;
            color: #FFFFFF !important;
            border: 2px solid #F3E8FF !important;
            box-shadow: 0 0 18px rgba(168, 85, 247, 0.85), 0 0 32px rgba(168, 85, 247, 0.4), inset 0 1px 2px rgba(255, 255, 255, 0.5) !important;
            text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
        }

        .sb-live-box {
            background: var(--adv-surface-input, #050E1A);
            border: 2px solid var(--adv-border, #1E3A66);
            border-radius: 16px;
            padding: 1.4rem;
            margin-top: 1.8rem;
            text-align: center;
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
        }
        .sb-live-label {
            font-size: 0.82rem;
            color: var(--adv-text-muted, #BFDBFE);
            text-transform: uppercase;
            letter-spacing: 0.6px;
            margin-bottom: 0.7rem;
            font-weight: 800;
        }
        .sb-live-sentence {
            font-size: 1.4rem;
            font-weight: 800;
            margin-bottom: 1.1rem;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.6rem;
            flex-wrap: wrap;
        }
        .grammar-word { font-weight: 800; }
        .word-substantiv { color: #86efac; text-shadow: 0 0 10px rgba(34, 197, 94, 0.4); }
        .word-verbum { color: #fca5a5; text-shadow: 0 0 10px rgba(239, 68, 68, 0.4); }
        .word-sted { 
            color: #FFFFFF; 
            background: linear-gradient(135deg, rgba(29, 78, 216, 0.45), rgba(59, 130, 246, 0.55));
            border: 1.5px solid #60A5FA;
            padding: 0.15rem 0.65rem;
            border-radius: 8px;
            box-shadow: 0 0 16px rgba(59, 130, 246, 0.65);
            text-shadow: 0 0 10px rgba(147, 197, 253, 0.9);
            font-size: 1.45rem;
        }
        .word-rest { color: #e9d5ff; text-shadow: 0 0 10px rgba(168, 85, 247, 0.4); }

        .sb-listen-btn {
            background: var(--adv-surface, #0A192F);
            color: #f8fafc;
            border: 1px solid #0ea5e9;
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
            background: rgba(14, 165, 233, 0.15);
            box-shadow: 0 0 15px rgba(14, 165, 233, 0.3);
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
            background: var(--adv-surface, #0A192F);
            color: var(--adv-text-muted, #BFDBFE);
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
            border-color: var(--adv-border-focus, #60A5FA);
            color: white;
            background: #0284c7;
        }
        .sb-task-pill.done {
            background: #22c55e;
            color: #0f172a;
            border-color: #22c55e;
        }

        .sb-context-card {
            background: rgba(15, 23, 42, 0.6);
            border: 1px solid var(--adv-border, #1E3A66);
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
        .sb-context-chip.sted { background: rgba(14, 165, 233, 0.15); color: #7dd3fc; border: 1px solid rgba(14, 165, 233, 0.3); }
        .sb-context-chip.rest { background: rgba(168, 85, 247, 0.15); color: #d8b4fe; border: 1px solid rgba(168, 85, 247, 0.3); }
        .sb-context-chip.target-placeholder {
            background: rgba(56, 189, 248, 0.15);
            border: 2px dashed #38bdf8;
            color: var(--adv-border-focus, #60A5FA);
            box-shadow: 0 0 12px rgba(56, 189, 248, 0.25);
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
            border: 2px solid rgba(56, 189, 248, 0.45);
            border-radius: 14px;
            padding: 1.1rem 1.4rem;
            margin: 0.9rem 0 1.2rem 0;
            text-align: center;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.35);
        }
        .sb-target-sentence-label {
            font-size: 0.82rem;
            font-weight: 800;
            color: var(--adv-border-focus, #60A5FA);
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
            min-width: 110px;
            padding: 0.25rem 1.1rem;
            border: 2px dashed #60A5FA;
            background: rgba(59, 130, 246, 0.22);
            border-radius: 10px;
            color: #BAE6FD;
            font-weight: 800;
            letter-spacing: 2px;
            transition: all 0.3s ease;
            box-shadow: 0 0 18px rgba(59, 130, 246, 0.55);
        }
        .sb-sentence-blank.filled {
            border: 2px solid #86EFAC;
            background: linear-gradient(135deg, rgba(21, 128, 61, 0.85), rgba(34, 197, 94, 0.85));
            color: #FFFFFF;
            letter-spacing: normal;
            box-shadow: 0 0 22px rgba(34, 197, 94, 0.8);
            transform: scale(1.05);
        }

        .sb-question-box {
            background: rgba(14, 165, 233, 0.08);
            border: 1px solid rgba(14, 165, 233, 0.25);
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
            background: rgba(10, 25, 47, 0.85);
            color: white;
            border: 2px solid rgba(255, 255, 255, 0.18);
            padding: 0.95rem 1.3rem;
            border-radius: 14px;
            font-size: 1.15rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
            text-align: center;
            box-shadow: 0 4px 14px rgba(0, 0, 0, 0.3);
        }
        .sb-option-btn:hover {
            border-color: #60A5FA;
            background: rgba(30, 58, 102, 0.85);
            box-shadow: 0 0 20px rgba(59, 130, 246, 0.6);
            transform: translateY(-2px) scale(1.03);
        }
        .sb-option-btn.correct {
            background: linear-gradient(135deg, #15803D 0%, #22C55E 100%) !important;
            border-color: #86EFAC !important;
            color: #FFFFFF !important;
            box-shadow: 0 0 22px rgba(34, 197, 94, 0.85), inset 0 1px 2px rgba(255, 255, 255, 0.5) !important;
            font-weight: 800 !important;
        }
        .sb-option-btn.incorrect {
            background: linear-gradient(135deg, #991B1B 0%, #DC2626 100%) !important;
            border-color: #FCA5A5 !important;
            color: #FFFFFF !important;
            box-shadow: 0 0 18px rgba(239, 68, 68, 0.6) !important;
        }

        .sb-puzzle-section {
            background: rgba(15, 23, 42, 0.7);
            border: 1px solid var(--adv-border, #1E3A66);
            border-radius: 16px;
            padding: 1.5rem;
            margin-top: 1.5rem;
            animation: fadeIn 0.35s ease;
        }
        .sb-puzzle-title {
            font-size: 1.15rem;
            font-weight: 800;
            color: #f8fafc;
            margin-bottom: 0.4rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .sb-puzzle-desc {
            font-size: 0.9rem;
            color: var(--adv-text-muted, #BFDBFE);
            margin-bottom: 1.2rem;
        }
        .sb-puzzle-slots {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
            gap: 0.8rem;
            margin-bottom: 1.5rem;
        }
        .sb-puzzle-slot {
            background: var(--adv-surface-input, #050E1A);
            border: 2px dashed #475569;
            border-radius: 12px;
            padding: 0.9rem;
            min-height: 76px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            cursor: pointer;
            transition: all 0.2s ease;
            text-align: center;
            position: relative;
        }
        .sb-puzzle-slot .slot-hint {
            font-size: 0.8rem;
            color: var(--adv-text-muted, #BFDBFE);
            font-weight: 700;
        }
        .sb-puzzle-slot .slot-role {
            font-size: 0.7rem;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-top: 0.2rem;
            opacity: 0.8;
        }
        .sb-puzzle-slot.filled {
            border-style: solid;
            background: linear-gradient(135deg, rgba(29, 78, 216, 0.85), rgba(59, 130, 246, 0.95));
            border: 2px solid #BAE6FD;
            color: white;
            font-size: 1.15rem;
            font-weight: 800;
            box-shadow: 0 0 18px rgba(59, 130, 246, 0.8), inset 0 1px 2px rgba(255, 255, 255, 0.5);
        }
        .sb-puzzle-chips {
            display: flex;
            gap: 0.6rem;
            flex-wrap: wrap;
            justify-content: center;
            margin-bottom: 1.5rem;
        }
        .sb-puzzle-chip {
            background: rgba(10, 25, 47, 0.85);
            color: white;
            border: 1.5px solid rgba(255, 255, 255, 0.2);
            padding: 0.65rem 1.2rem;
            border-radius: 12px;
            font-size: 1.05rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s;
            box-shadow: 0 3px 12px rgba(0, 0, 0, 0.3);
        }
        .sb-puzzle-chip:hover {
            background: rgba(30, 58, 102, 0.85);
            border-color: #60A5FA;
            box-shadow: 0 0 16px rgba(59, 130, 246, 0.6);
            transform: translateY(-2px) scale(1.03);
        }
        .sb-puzzle-chip.used {
            opacity: 0.25;
            pointer-events: none;
        }
        .reset-slots-btn {
            background: transparent;
            color: var(--adv-text-muted, #BFDBFE);
            border: 1px solid var(--adv-border, #1E3A66);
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
        .check-saetning-btn {
            background: var(--adv-primary, #3B82F6);
            color: white;
            border: none;
            padding: 0.8rem 1.8rem;
            border-radius: 12px;
            font-size: 1rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s;
        }
        .check-saetning-btn:hover {
            background: #0284c7;
            transform: translateY(-2px);
        }

        /* Tab 5: Kontekst-testen (Model C Cloze) */
        .kontekst-container {
            background: var(--adv-surface, #0A192F);
            border-radius: 20px;
            padding: 2rem;
            border: 2px solid var(--adv-border, #1E3A66);
            max-width: 900px;
            margin: 0 auto;
        }
        .cloze-card {
            background: var(--adv-surface-input, #050E1A);
            border-radius: 16px;
            padding: 2rem;
            border: 1px solid var(--adv-border, #1E3A66);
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
            border-bottom: 3px solid #60A5FA;
            color: #93C5FD;
            font-weight: 800;
            text-align: center;
            text-shadow: 0 0 12px rgba(59, 130, 246, 0.8);
        }
        .cloze-options-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1.2rem;
            margin-bottom: 2rem;
            max-width: 500px;
            margin-left: auto;
            margin-right: auto;
        }
        .cloze-option-btn {
            background: rgba(10, 25, 47, 0.85);
            color: white;
            border: 2px solid rgba(255, 255, 255, 0.18);
            padding: 1.15rem;
            border-radius: 14px;
            font-size: 1.25rem;
            font-weight: 800;
            cursor: pointer;
            transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
            text-align: center;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.35);
        }
        .cloze-option-btn:hover:not(:disabled) {
            background: rgba(30, 58, 102, 0.85);
            border-color: #60A5FA;
            box-shadow: 0 0 20px rgba(59, 130, 246, 0.6);
            transform: translateY(-3px) scale(1.03);
        }
        .cloze-option-btn.correct {
            background: linear-gradient(135deg, #15803D 0%, #22C55E 100%) !important;
            border-color: #86EFAC !important;
            box-shadow: 0 0 22px rgba(34, 197, 94, 0.85), inset 0 1px 2px rgba(255, 255, 255, 0.5) !important;
            color: #FFFFFF !important;
        }
        .cloze-option-btn.wrong {
            background: linear-gradient(135deg, #991B1B 0%, #DC2626 100%) !important;
            border-color: #FCA5A5 !important;
            box-shadow: 0 0 18px rgba(239, 68, 68, 0.6) !important;
            color: #FFFFFF !important;
            opacity: 0.75;
        }
        .cloze-didactic-feedback {
            background: rgba(59, 130, 246, 0.15);
            border: 1.5px solid var(--adv-primary, #3B82F6);
            padding: 1.2rem 1.5rem;
            border-radius: 14px;
            font-size: 1.05rem;
            line-height: 1.6;
            color: #e0f2fe;
            margin-bottom: 1.5rem;
            animation: fadeIn 0.3s ease;
            box-shadow: 0 0 15px rgba(59, 130, 246, 0.3);
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(6px); }
            to { opacity: 1; transform: translateY(0); }
        }
    `,$.appendChild(me);const ee=document.createElement("div");ee.className="adv-hero",ee.innerHTML=`
        <h1>${N(C("adv_f1_hero_title"))}</h1>
        <p>${N(C("adv_f1_hero_desc"))}</p>
        <div class="adv-rule-banner">
            <div class="rule-card-mini rule-retning">
                <span><strong>${N(C("adv_filter_direction"))}:</strong> ${N(C("adv_f1_rule_retning"))}</span>
            </div>
            <div class="rule-card-mini rule-hvile">
                <span><strong>${N(C("adv_filter_rest"))}:</strong> ${N(C("adv_f1_rule_hvile"))}</span>
            </div>
        </div>
    `,$.appendChild(ee);const se=document.createElement("div");se.className="adv-tabs-nav";const we=[{id:"tab_vrimmel",label:`1. ${C("adv_tab_vrimmel")} (18)`,icon:Y("image","",{size:16})},{id:"tab_detektiv",label:`2. ${C("adv_tab_detektiv")}`,icon:Y("search","",{size:16})},{id:"tab_vippe",label:`3. ${C("adv_tab_vippe")}`,icon:Y("balance","",{size:16})},{id:"tab_saetning",label:`4. ${C("adv_tab_saetning")}`,icon:Y("bricks","",{size:16})},{id:"tab_kontekst",label:`5. ${C("adv_tab_kontekst")}`,icon:Y("target","",{size:16})}],de={};we.forEach(r=>{const e=document.createElement("button");e.className=`adv-tab-btn ${r.id===L?"active":""}`,e.innerHTML=`${r.icon} <span>${N(r.label)}</span>`,e.onclick=()=>ve(r.id),de[r.id]=e,se.appendChild(e)}),$.appendChild(se);const T=document.createElement("div");T.className="adv-tab-content",$.appendChild(T);function ve(r){L=r;const e=Ce();history.pushState(null,"","#/"+e+"/adverbier_sted/"+r),Object.keys(de).forEach(n=>{de[n].classList.toggle("active",n===r)}),Fe()}function Fe(){T.innerHTML="";const r=ee.querySelector(".adv-rule-banner");r&&(r.style.display=L==="tab_vippe"?"none":"grid"),L==="tab_vrimmel"?V(T):L==="tab_detektiv"?le(T):L==="tab_vippe"?ae(T):L==="tab_saetning"?Ae(T):L==="tab_kontekst"&&ce(T)}function V(r){const e=document.createElement("div");e.className="tab-vrimmel-wrapper";const n=document.createElement("div");n.className="vrimmel-toolbar";const p=document.createElement("div");p.className="filter-group",[{id:"all",label:"Vis alle (18)"},{id:"retning",label:"Kun retning (10)"},{id:"hvile",label:"Kun hvile (8)"}].forEach(x=>{const m=document.createElement("button");m.className=`filter-btn ${X===x.id?"active":""}`,m.textContent=x.label,m.onclick=()=>{X=x.id,V(r)},p.appendChild(m)}),n.appendChild(p);const l=document.createElement("button");l.className="toggle-pins-btn",l.innerHTML=`<span>${Z?"Skjul markører":"Vis markører"}</span>`,l.onclick=()=>{Z=!Z,V(r)},n.appendChild(l),e.appendChild(n);const c=document.createElement("div");c.className="vrimmel-stage-container";const w=document.createElement("img");w.className="vrimmel-bg-img",w.src="assets/adverbier_sted_vrimmel.jpg",w.alt="Tværsnit af dansk hus med stedsadverbier i aktion",c.appendChild(w),Z&&J.forEach(x=>{if(X==="retning"&&x.type!=="retning"||X==="hvile"&&x.type!=="hvile")return;const m=document.createElement("div");m.className=`hotspot-pin ${x.type==="retning"?"pin-retning":"pin-hvile"} ${x.id===Q?"active":""}`,m.style.left=`${x.x}%`,m.style.top=`${x.y}%`;const h=x.type==="retning"?"→":"•";m.innerHTML=`<span class="pin-icon">${h}</span><span class="pin-text">${x.word}</span>`,m.onclick=A=>{A.stopPropagation(),Q=x.id,H(x.word),V(r)},c.appendChild(m)}),e.appendChild(c);const a=J.find(x=>x.id===Q)||J[0],y=je(a.id,1),o=y?.meaning,i=y?.sentence,t=document.createElement("div");t.className="inspector-card";const s=document.createElement("div");s.className="inspector-left";const g=document.createElement("div");g.className="inspector-word-header",g.innerHTML=`
            <div class="inspector-word-title" style="display: flex; align-items: baseline; gap: 0.5rem; flex-wrap: wrap;">
                <span>${a.word}</span>
                ${o?`<span class="inspector-trans-meaning" style="font-size: 1.15rem; color: #cbd5e1; font-weight: 600;">(${o})</span>`:""}
            </div>
            <div class="adv-type-badge ${a.type==="retning"?"badge-retning":"badge-hvile"}">
                ${a.typeLabel}
            </div>
        `;const f=document.createElement("button");f.className="inspector-speak-btn",f.title=C("adv_listen_word"),f.innerHTML=`
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
            </svg>
        `,f.onclick=()=>H(a.word),g.appendChild(f),s.appendChild(g);const b=document.createElement("div");b.className="inspector-scene-desc",b.innerHTML=`<strong>I huset:</strong> ${a.sceneDesc}`,s.appendChild(b);const z=document.createElement("div");z.className="inspector-sentence-box",z.innerHTML=`
            <div class="inspector-sentence-text">
                "${a.sentence.replace(new RegExp(`\\b${a.word}\\b`,"gi"),`<strong>${a.word}</strong>`)}"
                ${i?`<div class="inspector-trans-sentence" style="font-size: 0.95rem; color: var(--adv-text-muted, #BFDBFE); font-style: italic; margin-top: 0.35rem;">"${i}"</div>`:""}
            </div>
        `;const k=document.createElement("button");k.className="inspector-speak-btn",k.title=C("adv_listen_sentence"),k.innerHTML=`
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
            </svg>
        `,k.onclick=()=>H(a.sentence),z.appendChild(k),s.appendChild(z),t.appendChild(s);const v=document.createElement("div");if(v.className="inspector-right",a.pairId){const x=document.createElement("div");x.className="pair-switch-card",x.innerHTML=`
                <div class="pair-switch-header">Modstykke (${a.pairType==="hvile"?"Hvile":"Retning"}):</div>
            `;const m=document.createElement("button");m.className="pair-action-btn",m.innerHTML=`
                <span>Se og sammenlign med: <strong>"${a.pairWord}"</strong></span>
                <span>→</span>
            `,m.onclick=()=>{Q=a.pairId,H(a.pairWord),V(r)},x.appendChild(m),v.appendChild(x)}const u=J.indexOf(a)+1,F=document.createElement("div");F.className="rule-explanation-box",F.innerHTML=`
            <div style="font-weight: 800; margin-bottom: 0.4rem; color: var(--adv-border-focus, #93C5FD);">Betydning & regel:</div>
            <p style="margin-bottom: 0.5rem;">${a.meaning}. ${D(a.meaning,`sted_m_${u}`)}</p>
            <p>${a.ruleHint} ${D(a.ruleHint,`sted_r_${u}`)}</p>
        `,v.appendChild(F),t.appendChild(v),e.appendChild(t),r.innerHTML="",r.appendChild(e)}let S=0,q=0,re=!1;const R=[{x:15,y:57,scale:2.4,prompt:"Mette tramper i pedalerne på stien mod sit eget hus. Hvad gør hun?",tag:"Cyklisten på stien",options:[{text:"A) Hun cykler hjem",correct:!0,explain:'Korrekt! Mette er på vej mod huset (i bevægelse), så vi bruger den korte retningsform "hjem".'},{text:"B) Hun cykler hjemme",correct:!1,explain:'Ikke helt. "Hjemme" bruges kun, når man allerede er i huset i ro (f.eks. "Hun arbejder hjemme").'}]},{x:81,y:64,scale:2.5,prompt:"Hunden ser en kat i græsset og springer gennem terrassedøren. Hvor løber den hen?",tag:"Hunden ved terrassedøren",options:[{text:"A) Den løber ude i haven",correct:!1,explain:"Husk reglen: Hunden krydser dørtærsklen i bevægelse mod det fri. Derfor er det retning!"},{text:"B) Den løber ud i haven",correct:!0,explain:'Rigtigt! Der er bevægelse ud af stuen mod haven, så vi bruger den korte form "ud".'}]},{x:58,y:66,scale:2.6,prompt:"Manden sidder mageligt i lænestolen med sin kaffe og avis. Hvor slapper han af?",tag:"Manden i lænestolen",options:[{text:"A) Han slapper af hjem",correct:!1,explain:'"Hjem" er kun til bevægelse (gå hjem, køre hjem). I lænestolen sidder han stille.'},{text:"B) Han slapper af hjemme",correct:!0,explain:'Korrekt! Manden befinder sig allerede inde i sin bolig i ro, så vi bruger formen med -e: "hjemme".'}]},{x:39,y:29,scale:2.6,prompt:"Emma står ved kvistvinduet på øverste etage og vinker ned til gæsterne. Hvor står hun?",tag:"Pigen i kvistvinduet",options:[{text:"A) Hun står oppe på værelset",correct:!0,explain:'Flot! Emma står stille på den øverste etage i ro, så vi tilføjer -e: "oppe".'},{text:"B) Hun står op på værelset",correct:!1,explain:'"Op" viser bevægelse opad (f.eks. gå op). Når hun befinder sig deroppe, hedder det "oppe".'}]},{x:63,y:55,scale:2.5,prompt:"Lucas tager trappetrinnene to ad gangen for at nå sit værelse. Hvad gør han?",tag:"Drengen på trappen",options:[{text:"A) Han går oppe ad trappen",correct:!1,explain:"Han er i fuld gang med at flytte sig mod en højere etage. Det er bevægelse!"},{text:"B) Han går op ad trappen",correct:!0,explain:'Rigtigt! Lucas bevæger sig opad mod sit værelse, så det er den korte form "op".'}]},{x:73,y:85,scale:2.4,prompt:"Vaskemaskinen centrifugerer håndklæder i det nederste kælderrum. Hvor står maskinen?",tag:"Kælderen og vaskemaskinen",options:[{text:"A) Den står nede i kælderen",correct:!0,explain:'Korrekt! Vaskemaskinen har sin faste plads i kælderen og flytter sig ikke. Derfor form med -e: "nede".'},{text:"B) Den står ned i kælderen",correct:!1,explain:'"Ned" bruges ved bevægelse (f.eks. bære vasketøjet ned). Fast placering hedder "nede".'}]},{x:37,y:62,scale:2.5,prompt:"Gæsten i den grønne frakke har gået hele vejen og står nu ved ringeklokken. Hvad siger han?",tag:"Gæsten foran hoveddøren",options:[{text:'A) "Jeg er fremme nu!"',correct:!0,explain:'Lige præcis! Turen er slut, målet er nået, og han venter ved døren: "fremme".'},{text:'B) "Jeg er frem nu!"',correct:!1,explain:'"Frem" bruges om bevægelsen hen mod målet (f.eks. cykle frem mod lågen).'}]},{x:81,y:9,scale:2.3,prompt:"Fuglen spreder vingerne, forlader tagryggen og flyver mod skyerne. Hvad gør den?",tag:"Fuglen på tagryggen",options:[{text:"A) Den flyver væk fra taget",correct:!0,explain:'Korrekt! Fuglen fjerner sig fra huset og flyver bort: "væk".'},{text:"B) Den flyver tilbage til taget",correct:!1,explain:'"Tilbage" ville betyde, at den vendte om til det sted, den kom fra.'}]}];function le(r){const e=document.createElement("div");e.className="detektiv-container";const n=R[S],p=document.createElement("div");p.className="detektiv-header",p.innerHTML=`
            <div class="detektiv-progress-badge">Mission ${S+1} af ${R.length}</div>
            <div class="detektiv-score-badge">Score: ${q} point</div>
        `,e.appendChild(p);const d=document.createElement("div");d.className="viewfinder-frame";const l=document.createElement("img");l.className="viewfinder-inner-img",l.src="assets/adverbier_sted_vrimmel.jpg";const c=n.x,w=n.y;l.style.transformOrigin=`${c}% ${w}%`,l.style.transform=`scale(${n.scale})`,d.appendChild(l);const a=document.createElement("div");a.className="viewfinder-crosshair",d.appendChild(a);const y=document.createElement("div");y.className="viewfinder-tag",y.textContent=n.tag,d.appendChild(y),e.appendChild(d);const o=document.createElement("div");o.className="detektiv-prompt-box",o.innerHTML=`
            <div class="detektiv-prompt-text"><strong>Situation:</strong> ${n.prompt} ${D(n.prompt,`sted_det_${S+1}`)}</div>
        `,e.appendChild(o);const i=document.createElement("div");i.className="detektiv-choices";const t=document.createElement("div");t.className="detektiv-feedback-box",t.style.display="none";const s=document.createElement("button");s.className="detektiv-next-btn",s.textContent=S<R.length-1?"Næste mission →":"Se resultat",s.style.display="none",n.options.forEach(g=>{const f=document.createElement("button");f.className="detektiv-choice-btn",f.textContent=g.text,f.onclick=()=>{if(re)return;re=!0;const b=i.querySelectorAll(".detektiv-choice-btn");b.forEach(z=>z.disabled=!0),g.correct?(f.classList.add("correct"),q+=10,t.className="detektiv-feedback-box correct",t.innerHTML=`<strong>Rigtigt!</strong> ${g.explain}`,H(g.text.replace(/^[A-B]\)\s*/,""))):(f.classList.add("wrong"),n.options.forEach((z,k)=>{z.correct&&b[k].classList.add("correct")}),t.className="detektiv-feedback-box wrong",t.innerHTML=`<strong>Pædagogisk forklaring:</strong> ${g.explain}`),t.style.display="block",s.style.display="block",p.querySelector(".detektiv-score-badge").textContent=`Score: ${q} point`},i.appendChild(f)}),e.appendChild(i),e.appendChild(t),s.onclick=()=>{re=!1,S<R.length-1?(S++,le(r)):Ee(e,r)},e.appendChild(s),r.innerHTML="",r.appendChild(e)}function Ee(r,e){r.innerHTML=`
            <div style="text-align: center; padding: 2rem;">
                <div style="font-size: 1.5rem; font-weight: 800; color: #4ade80; margin-bottom: 1rem;">Gennemført!</div>
                <h2 style="font-size: 2.2rem; margin-bottom: 0.8rem; color: white;">Fantastisk detektiv-arbejde!</h2>
                <p style="font-size: 1.2rem; color: var(--adv-text-muted, #BFDBFE); margin-bottom: 1.5rem;">
                    Du gennemførte alle 8 missioner og opnåede <strong>${q} af ${R.length*10} point</strong>!
                </p>
                <div style="background: rgba(14, 165, 233, 0.15); border: 1px solid #0ea5e9; border-radius: 14px; padding: 1.2rem; max-width: 600px; margin: 0 auto 2rem; color: #e0f2fe; text-align: left; line-height: 1.6;">
                    <strong>Hovedregel du har mestret:</strong><br>
                    • Bevægelse mod mål bruger kort form: <em>hjem, ind, ud, op, ned, frem, hen, væk</em>.<br>
                    • Stilstand på stedet tilføjer <strong>-e</strong>: <em>hjemme, inde, ude, oppe, nede, fremme, henne</em>.
                </div>
                <button class="detektiv-next-btn" style="margin: 0 auto; display: inline-block;" id="restart-detektiv">
                    Prøv igen
                </button>
            </div>
        `,r.querySelector("#restart-detektiv").onclick=()=>{S=0,q=0,re=!1,le(e)}}const ue=[{word:"hjem",type:"retning",hint:"Gå hjem"},{word:"hjemme",type:"hvile",hint:"Være hjemme"},{word:"ind",type:"retning",hint:"Løbe ind"},{word:"inde",type:"hvile",hint:"Sidde inde"},{word:"ud",type:"retning",hint:"Gå ud"},{word:"ude",type:"hvile",hint:"Solbade ude"},{word:"op",type:"retning",hint:"Klatre op"},{word:"oppe",type:"hvile",hint:"Stå oppe"},{word:"ned",type:"retning",hint:"Gå ned"},{word:"nede",type:"hvile",hint:"Være nede"},{word:"frem",type:"retning",hint:"Cykle frem"},{word:"fremme",type:"hvile",hint:"Være fremme"},{word:"hen",type:"retning",hint:"Løbe hen"},{word:"henne",type:"hvile",hint:"Stå henne"},{word:"tilbage",type:"retning",hint:"Løbe tilbage"},{word:"væk",type:"retning",hint:"Flyve væk"}];let _=[...ue],te=[],ne=[],E=null;function ae(r){const e=document.createElement("div");e.className="vippe-container";const n=document.createElement("div");n.className="vippe-intro",n.innerHTML=`
            <h2>Retnings-vippen</h2>
            <p>Klik på et adverbium nedenfor og vælg den rigtige kurv: Er ordet en <strong>retning</strong> eller <strong>hvile</strong>? ${D("sted_vippe_instr")}</p>
        `,e.appendChild(n);const p=document.createElement("div");p.className="vippe-zones-grid";const d=document.createElement("div");d.className=`vippe-drop-zone zone-retning ${E?"highlight":""}`,d.innerHTML=`
            <div class="zone-header">
                <span class="zone-title" style="color: var(--adv-border-focus, #93C5FD);">Retning</span>
                <span style="font-weight: 800; font-size: 0.9rem; color: var(--adv-border-focus, #93C5FD);">${te.length} ord</span>
            </div>
        `;const l=document.createElement("div");l.className="zone-chips-container",te.forEach(i=>{const t=document.createElement("div");t.className="vippe-chip",t.style.borderColor="#38bdf8",t.style.background="rgba(14, 165, 233, 0.2)",t.innerHTML=`<span>→</span> <span>${i.word}</span>`,l.appendChild(t)}),d.appendChild(l),d.onclick=()=>{E&&o("retning")},p.appendChild(d);const c=document.createElement("div");c.className=`vippe-drop-zone zone-hvile ${E?"highlight":""}`,c.innerHTML=`
            <div class="zone-header">
                <span class="zone-title" style="color: #fbbf24;">Hvile</span>
                <span style="font-weight: 800; font-size: 0.9rem; color: #fbbf24;">${ne.length} ord</span>
            </div>
        `;const w=document.createElement("div");w.className="zone-chips-container",ne.forEach(i=>{const t=document.createElement("div");t.className="vippe-chip",t.style.borderColor="#f59e0b",t.style.background="rgba(245, 158, 11, 0.2)",t.innerHTML=`<span>•</span> <span>${i.word}</span>`,w.appendChild(t)}),c.appendChild(w),c.onclick=()=>{E&&o("hvile")},p.appendChild(c),e.appendChild(p);const a=document.createElement("div");a.className="vippe-feedback",a.innerHTML=E?`<span style="color: var(--adv-border-focus, #93C5FD);">Valgt ord: <strong>"${E.word}"</strong>. Klik nu på retning eller hvile ovenfor!</span>`:'<span style="color: var(--adv-text-muted, #BFDBFE);">Vælg et ord i puljen nedenfor for at placere det.</span>',e.appendChild(a);const y=document.createElement("div");if(y.className="vippe-unassigned-pool",_.length>0){y.innerHTML=`<div class="pool-header">Ord der skal sorteres (${_.length} tilbage):</div>`;const i=document.createElement("div");i.className="pool-chips",_.forEach(t=>{const s=document.createElement("div");s.className=`vippe-chip ${E?.word===t.word?"selected":""}`,s.textContent=t.word,s.onclick=()=>{E=t,H(t.word),ae(r)},i.appendChild(s)}),y.appendChild(i)}else y.innerHTML=`
                <div style="text-align: center; padding: 1.5rem;">
                    <h3 style="color: #22c55e; font-size: 1.5rem; margin-bottom: 0.5rem;">Perfekt sorteret!</h3>
                    <p style="color: #cbd5e1; margin-bottom: 1rem;">Du har mestret alle 16 stedsadverbier og deres retnings-/hvile-former!</p>
                    <button class="detektiv-next-btn" style="margin: 0 auto; display: inline-block;" id="reset-vippe-btn">
                        Start forfra
                    </button>
                </div>
            `,setTimeout(()=>{const i=y.querySelector("#reset-vippe-btn");i&&(i.onclick=()=>{_=[...ue],te=[],ne=[],E=null,ae(r)})},50);e.appendChild(y);function o(i){if(E.type===i){i==="retning"?te.push(E):ne.push(E);const t=E;_=_.filter(s=>s.word!==t.word),E=null,a.style.background="rgba(34, 197, 94, 0.15)",a.style.color="#22c55e",a.innerHTML=`<strong>Rigtigt!</strong> <strong>"${t.word}"</strong> er ${i==="retning"?"retning (f.eks. "+t.hint+")":"hvile (f.eks. "+t.hint+")"}.`,ae(r)}else a.style.background="rgba(239, 68, 68, 0.15)",a.style.color="#ef4444",a.innerHTML=`<strong>Prøv igen:</strong> <strong>"${E.word}"</strong> ${E.word.endsWith("e")?"har -e og angiver ro på stedet (hvile)!":"er kort form uden -e og angiver bevægelse mod mål (retning)!"}`}r.innerHTML="",r.appendChild(e)}let M="free",j=0;const he=new Set,ze=[{id:"subjekt",title:"1. Hvem eller hvad taler vi om?",role:"Subjekt",catClass:"sb-cat-subjekt",badgeClass:"badge-cat-subjekt",options:["Manden","Børnene","Hunden","Lucas","Emma","Mor","Postbuddet","Katten"]},{id:"verbum",title:"2. Hvad laver personen eller dyret?",role:"Verbum (handling)",catClass:"sb-cat-verbum",badgeClass:"badge-cat-verbum",options:["går","cykler","løber","slapper af","solbader","springer","vinker","bærer vasketøj"]},{id:"sted",title:"3. Hvorhen (retning) eller hvor (hvile)?",role:"Stedsadverbium",catClass:"sb-cat-sted",badgeClass:"badge-cat-sted",options:["hjem","hjemme","ind","inde","ud","ude","op","oppe","ned","nede"]},{id:"rest",title:"4. Hvad er resten af situationen?",role:"Restled / præposition",catClass:"sb-cat-rest",badgeClass:"badge-cat-rest",options:["i haven","i stuen","på sit værelse","i kælderen","ad trappen","efter arbejde","ved huset","på vejen"]}],W=[{context:"Morgensolen skinner, og Lucas skal hente en bog på sit værelse.",subjekt:"Lucas",verbum:"går",rest:"ad trappen",questionPrompt:"Hvilket stedsadverbium viser retningen op mod 1. sal?",correctAdv:"op",distractors:["oppe","ned","nede"],pedagogyNote:'Lucas er i bevægelse opad mod værelset, så vi bruger den korte retningsform "op".',slots:["1. Hvem?","2. Handling?","3. Retning?","4. Hvorhen?"],roles:["[Subjekt]","[Verbum]","[Stedsadverbium]","[Præposition]"],chips:["Lucas","går","op","ad trappen"],correctSentence:["Lucas","går","op","ad trappen"]},{context:"Far sidder med en god bog og drikker varm kaffe i stuen.",subjekt:"Far",verbum:"slapper af",rest:"i stuen",questionPrompt:"Far befinder sig i sit eget hjem i ro. Hvilket hvileadverbium passer?",correctAdv:"hjemme",distractors:["hjem","ud","ude"],pedagogyNote:'Far befinder sig allerede inde i boligen i ro, så vi bruger formen med -e: "hjemme".',slots:["1. Hvem?","2. Handling?","3. Hvile?","4. Hvor?"],roles:["[Subjekt]","[Verbum]","[Stedsadverbium]","[Præposition]"],chips:["Far","slapper af","hjemme","i stuen"],correctSentence:["Far","slapper af","hjemme","i stuen"]},{context:"Hunden ser en kat i haven og farer ud gennem havedøren.",subjekt:"Hunden",verbum:"springer",rest:"i haven",questionPrompt:"Hunden krydser dørtærsklen i bevægelse mod haven. Hvilket ord passer?",correctAdv:"ud",distractors:["ude","ind","inde"],pedagogyNote:'Der er bevægelse ud af stuen og ud i det fri, så vi bruger den korte form "ud".',slots:["1. Hvem?","2. Handling?","3. Retning?","4. Hvorhen?"],roles:["[Subjekt]","[Verbum]","[Stedsadverbium]","[Præposition]"],chips:["Hunden","springer","ud","i haven"],correctSentence:["Hunden","springer","ud","i haven"]},{context:"Emma står ved kvistvinduet på øverste etage og vinker.",subjekt:"Emma",verbum:"kigger ud",rest:"fra vinduet",questionPrompt:"Emma står stille på 1. sal i overetagen. Hvilket hvileadverbium passer?",correctAdv:"oppe",distractors:["op","ned","nede"],pedagogyNote:'Stilstand på en høj etage eller position hedder "oppe".',slots:["1. Hvem?","2. Handling?","3. Hvile?","4. Hvorfra?"],roles:["[Subjekt]","[Verbum]","[Stedsadverbium]","[Præposition]"],chips:["Emma","kigger ud","oppe","fra vinduet"],correctSentence:["Emma","kigger ud","oppe","fra vinduet"]},{context:"Kvinden tager vasketøjskurven for at gå mod kælderen.",subjekt:"Kvinden",verbum:"går",rest:"i kælderen",questionPrompt:"Kvinden bevæger sig ned mod kælderen. Hvilket retningsadverbium passer?",correctAdv:"ned",distractors:["nede","op","oppe"],pedagogyNote:'Bevægelse nedad mod et lavere niveau er den korte form "ned".',slots:["1. Hvem?","2. Handling?","3. Retning?","4. Hvorhen?"],roles:["[Subjekt]","[Verbum]","[Stedsadverbium]","[Præposition]"],chips:["Kvinden","går","ned","i kælderen"],correctSentence:["Kvinden","går","ned","i kælderen"]},{context:"Børnene har det sjovt på græsplænen i det gode vejr.",subjekt:"børnene",verbum:"leger",rest:"i haven",questionPrompt:'Vi starter sætningen med stedsadverbiet "Ude". Hvilket verbum passer på 2. pladsen?',correctAdv:"leger",distractors:["sover","bager","koger"],pedagogyNote:'Når stedsadverbiet "Ude" står forrest, skal verbet "leger" rykke ind på 2. pladsen (inversion).',slots:["1. Sted (fokus)","2. Handling (V2)","3. Hvem?","4. Hvor?"],roles:["[Stedsadverbium]","[Verbum - V2]","[Subjekt]","[Præposition]"],chips:["Ude","leger","børnene","i haven"],correctSentence:["Ude","leger","børnene","i haven"]}];let B=["Lucas","går","op","ad trappen"];function Ae(r){const e=document.createElement("div");e.className="sentence-builder-card";const n=document.createElement("div");n.className="sb-sub-nav";const p=document.createElement("button");p.className=`sb-sub-btn ${M==="free"?"active":""}`,p.innerHTML="1. Udforsk & byg selv";const d=document.createElement("button");d.className=`sb-sub-btn ${M==="challenge"?"active":""}`,d.innerHTML="2. Opgave & puslespil",n.appendChild(p),n.appendChild(d),e.appendChild(n);const l=document.createElement("div");l.style.display=M==="free"?"block":"none";const c=document.createElement("div");c.style.display=M==="challenge"?"block":"none",e.appendChild(l),e.appendChild(c),p.onclick=()=>{M="free",p.classList.add("active"),d.classList.remove("active"),l.style.display="block",c.style.display="none"},d.onclick=()=>{M="challenge",d.classList.add("active"),p.classList.remove("active"),l.style.display="none",c.style.display="block",a()};function w(){l.innerHTML=`
                <div style="text-align: center; margin-bottom: 1.5rem;">
                    <h3 style="font-size: 1.7rem; color: white; margin-bottom: 0.4rem;">Byg dine egne sætninger med stedsadverbier</h3>
                    <p style="color: var(--adv-text-muted, #BFDBFE); font-size: 1.05rem; max-width: 650px; margin: 0 auto;">
                        Vælg ét element fra hver række herunder. Læg mærke til spørgsmålene, og lyt til hvordan sætningen lyder!
                        ${D("free_builder_instr")}
                    </p>
                </div>

                <div class="grammar-legend-bar">
                    <div class="grammar-legend-item"><span class="legend-chip chip-substantiv"></span> 1. Hvem (subjekt)</div>
                    <div class="grammar-legend-item"><span class="legend-chip chip-verbum"></span> 2. Handling (verbum)</div>
                    <div class="grammar-legend-item"><span class="legend-chip chip-sted"></span> 3. Retning/hvile (sted)</div>
                    <div class="grammar-legend-item"><span class="legend-chip chip-rest"></span> 4. Hvor (restled)</div>
                </div>

                <div id="sted-free-builder-rows"></div>

                <div class="sb-live-box">
                    <div class="sb-live-label">Din samlede sætning</div>
                    <div class="sb-live-sentence" id="sted-free-live-sentence"></div>
                    <button class="sb-listen-btn" id="sted-free-listen-btn">
                        Hør udtale
                    </button>
                </div>
            `;const o=l.querySelector("#sted-free-free-rows")||l.querySelector("#sted-free-builder-rows"),i=l.querySelector("#sted-free-live-sentence"),t=l.querySelector("#sted-free-listen-btn");function s(){i.innerHTML=`
                    <span class="grammar-word word-substantiv">${B[0]}</span>
                    <span class="grammar-word word-verbum">${B[1]}</span>
                    <span class="grammar-word word-sted">${B[2]}</span>
                    <span class="grammar-word word-rest">${B[3]}</span>.
                `}t.onclick=()=>{H(`${B[0]} ${B[1]} ${B[2]} ${B[3]}`)},ze.forEach((g,f)=>{const b=document.createElement("div");b.className=`sb-category-row ${g.catClass}`,b.innerHTML=`
                    <div class="sb-category-header">
                        <div class="sb-category-title">${g.title} ${Be(g.title)}</div>
                        <span class="sb-category-badge ${g.badgeClass}">${g.role}</span>
                    </div>
                    <div class="sb-chips-grid"></div>
                `;const z=b.querySelector(".sb-chips-grid");g.options.forEach(k=>{const v=document.createElement("button");v.className=`sb-chip-btn ${B[f]===k?"selected":""}`,v.textContent=k,v.onclick=()=>{B[f]=k,z.querySelectorAll(".sb-chip-btn").forEach(u=>u.classList.remove("selected")),v.classList.add("selected"),s(),H(k)},z.appendChild(v)}),o.appendChild(b)}),s()}function a(){c.innerHTML="";const o=W[j],i=document.createElement("div");i.className="sb-task-header";const t=document.createElement("div");t.innerHTML=`
                <div style="font-size: 0.85rem; color: var(--adv-border-focus, #60A5FA); font-weight: 800; text-transform: uppercase;">
                    Udfordring ${j+1} af ${W.length}
                </div>
                <h3 style="font-size: 1.5rem; color: white; margin: 0.2rem 0;">Vælg adverbiet & saml puslespillet</h3>
            `,i.appendChild(t);const s=document.createElement("div");s.className="sb-task-pills",W.forEach((m,h)=>{const A=document.createElement("div");A.className=`sb-task-pill ${h===j?"active":""} ${he.has(h)?"done":""}`,A.textContent=h+1,A.onclick=()=>{j=h,a()},s.appendChild(A)}),i.appendChild(s),c.appendChild(i);const g=document.createElement("div");g.className="sb-context-card";const f=typeof o.advSlotIndex=="number"?o.advSlotIndex:2,b=o.correctSentence.map((m,h)=>{if(h===f)return'<span class="sb-sentence-blank" id="sb-live-adv-blank">________</span>';const A=h===o.correctSentence.length-1;return`<span class="sb-sentence-word">${m}${A?".":""}</span>`}).join(" "),z=o.correctSentence.map((m,h)=>{const A=o.slots[h];return h===f?`
                        <div class="sb-context-chip sted target-placeholder" id="sb-context-chip-adv">
                            <span class="sb-chip-role">${A}</span>
                            <span id="sb-chip-adv-val" style="font-weight: 800; letter-spacing: 2px;">________</span>
                        </div>
                    `:`
                    <div class="sb-context-chip ${h===0?"subjekt":h===1?"verbum":"rest"}">
                        <span class="sb-chip-role">${A}</span>
                        <span>${m}</span>
                    </div>
                `}).join("");g.innerHTML=`
                <div class="sb-context-title"><em>${o.context}</em> ${D(o.context,`sted_sb_c_${j+1}`)}</div>
                <div class="sb-context-elements" style="margin-bottom: 1rem;">
                    ${z}
                </div>
                <div class="sb-target-sentence-card">
                    <div class="sb-target-sentence-label">Sætning med tom plads til stedsadverbiet:</div>
                    <div class="sb-target-sentence-display" id="sb-target-sentence-display">
                        ${b}
                    </div>
                </div>
            `,c.appendChild(g);const k=document.createElement("div");k.className="sb-question-box",k.innerHTML=`
                <div style="font-size: 0.85rem; color: var(--adv-border-focus, #93C5FD); font-weight: 700; text-transform: uppercase; margin-bottom: 0.3rem;">
                    Trin 1: Vælg det rigtige stedsadverbium
                </div>
                <div class="sb-question-text">${o.questionPrompt} ${D(o.questionPrompt,`sted_sb_q_${j+1}`)}</div>
            `,c.appendChild(k);const v=document.createElement("div");v.className="sb-options-grid";const u=document.createElement("div");u.className="sb-pedagogy-feedback-container",u.style.display="none";const F=document.createElement("div");F.className="sb-puzzle-section",F.style.display="none",[o.correctAdv,...o.distractors].sort(()=>Math.random()-.5).forEach(m=>{const h=document.createElement("button");h.className="sb-option-btn",h.textContent=m,h.onclick=()=>{if(!h.classList.contains("correct"))if(m===o.correctAdv){h.classList.add("correct"),v.querySelectorAll(".sb-option-btn").forEach(ge=>{ge!==h&&(ge.style.opacity="0.4"),ge.style.pointerEvents="none"});const A=g.querySelector("#sb-live-adv-blank");A&&(A.textContent=o.correctAdv,A.classList.add("filled"));const pe=g.querySelector("#sb-chip-adv-val");pe&&(pe.innerHTML=`${o.correctAdv} <span style="color: #4ade80;">&#10003;</span>`);const fe=g.querySelector("#sb-context-chip-adv");fe&&fe.classList.add("chip-filled"),u.innerHTML=`
                            <div class="sb-pedagogy-alert" style="margin-bottom: 1.2rem; padding: 1rem 1.4rem; background: rgba(34, 197, 94, 0.15); border: 2px solid #22c55e; border-radius: 12px; color: #f8fafc; font-size: 1.05rem; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 0.8rem;">
                                <div>
                                    <strong style="color: #4ade80; font-size: 1.15rem;">Rigtigt stedsadverbium!</strong>
                                    <div style="margin-top: 0.25rem; color: #cbd5e1;">${o.pedagogyNote}</div>
                                </div>
                                <button class="sb-listen-btn" style="padding: 0.5rem 1rem; font-size: 0.9rem;" id="sb-speak-target-btn">
                                    Hør sætning
                                </button>
                            </div>
                        `,u.style.display="block";const xe=u.querySelector("#sb-speak-target-btn");xe&&(xe.onclick=()=>H(o.correctSentence.join(" "))),H(m),y(F,o),F.style.display="block",setTimeout(()=>{typeof F.scrollIntoView=="function"&&F.scrollIntoView({behavior:"smooth",block:"nearest"})},150)}else h.classList.add("incorrect"),H("Prøv igen"),setTimeout(()=>h.classList.remove("incorrect"),600)},v.appendChild(h)}),c.appendChild(v),c.appendChild(u),c.appendChild(F)}function y(o,i){o.innerHTML=`
                <div class="sb-puzzle-title">
                    Trin 2: Puslespillet – Saml hele sætningen!
                </div>
                <div class="sb-puzzle-desc">
                    Klik på brikkerne i den rigtige rækkefølge for at udfylde pladserne:
                </div>

                <div class="sb-puzzle-slots" id="sted-puzzle-slots-grid"></div>
                <div class="sb-puzzle-chips" id="sted-puzzle-chips-pool"></div>

                <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: gap;">
                    <button class="reset-slots-btn" id="sted-puzzle-reset-btn">↺ Nulstil brikker</button>
                    <div id="sted-puzzle-status" style="font-weight: 700; color: #22c55e;"></div>
                </div>
            `;const t=o.querySelector("#sted-puzzle-slots-grid"),s=o.querySelector("#sted-puzzle-chips-pool"),g=o.querySelector("#sted-puzzle-reset-btn"),f=o.querySelector("#sted-puzzle-status");let b=[];const z=[...i.chips].sort(()=>Math.random()-.5);function k(){t.innerHTML="",i.slots.forEach((v,u)=>{const F=document.createElement("div");F.className=`sb-puzzle-slot ${b[u]?"filled":""}`,b[u]?(F.innerHTML=`<span>${b[u]}</span>`,F.onclick=()=>{b.splice(u,1),k()}):F.innerHTML=`
                            <span class="slot-hint">${v}</span>
                            <span class="slot-role">${i.roles[u]}</span>
                        `,t.appendChild(F)}),s.innerHTML="",z.forEach(v=>{const u=document.createElement("button");u.className=`sb-puzzle-chip ${b.includes(v)?"used":""}`,u.textContent=v,u.onclick=()=>{b.length<i.slots.length&&!b.includes(v)&&(b.push(v),H(v),k())},s.appendChild(u)}),b.length===i.correctSentence.length?b.every((u,F)=>u===i.correctSentence[F])?(he.add(j),f.innerHTML=`
                            <span style="color: #22c55e; margin-right: 1rem;">Perfekt samlet!</span>
                            <button class="detektiv-next-btn" style="display: inline-block; padding: 0.6rem 1.4rem;" id="sted-task-next-btn">
                                ${j<W.length-1?"Næste opgave →":"Afslut puslespil"}
                            </button>
                        `,H(b.join(" ")),o.querySelector("#sted-task-next-btn").onclick=()=>{j<W.length-1?(j++,a()):f.innerHTML='<span style="color: var(--adv-border-focus, #93C5FD);">Alle 6 udfordringer gennemført flot!</span>'}):f.innerHTML='<span style="color: #ef4444;">Ikke helt rigtig rækkefølge – prøv igen!</span>':f.innerHTML=""}g.onclick=()=>{b=[],k()},k()}w(),r.innerHTML="",r.appendChild(e)}let P=0,G=0,oe=!1;const O=[{sentenceBefore:"Klokken er 17, og jeg er træt. Jeg tager",sentenceAfter:"nu.",options:["hjem","hjemme"],correct:"hjem",feedback:'Korrekt! Verbet "tager" udtrykker bevægelse mod boligen. Derfor bruger vi den korte retningsform "hjem" (og ikke "hjemme").'},{sentenceBefore:"Er du på kontoret i dag? – Nej, jeg arbejder",sentenceAfter:"i dag.",options:["hjem","hjemme"],correct:"hjemme",feedback:'Korrekt! Man befinder sig i huset i ro, mens man arbejder. Derfor bruger vi formen med -e: "hjemme".'},{sentenceBefore:"Det begynder pludselig at hagle! Kom hurtigt",sentenceAfter:"i stuen!",options:["ind","inde"],correct:"ind",feedback:'Rigtigt! "Kom" er en bevægelse ind i huset. Derfor kort retningsform "ind".'},{sentenceBefore:"Hvor har du lagt nøglerne? – De ligger",sentenceAfter:"på spisebordet.",options:["ind","inde"],correct:"inde",feedback:'Korrekt! Nøglerne ligger stille på bordet indendørs i ro. Derfor form med -e: "inde".'},{sentenceBefore:"Solen skinner fantastisk, vi vil gerne",sentenceAfter:"og gå en tur.",options:["ud","ude"],correct:"ud",feedback:'Korrekt! "Vil gerne ud" udtrykker et ønske om bevægelse ud i det fri: "ud".'},{sentenceBefore:"Det er for koldt til at spise frokost",sentenceAfter:"på terrassen.",options:["ud","ude"],correct:"ude",feedback:'Korrekt! Man sidder stille på terrassen og spiser. Derfor hvileform med -e: "ude".'},{sentenceBefore:"Jeg henter lige en varm trøje, jeg går",sentenceAfter:"på værelset.",options:["op","oppe"],correct:"op",feedback:'Rigtigt! "Går" er en bevægelse op ad trappen mod første sal: "op".'},{sentenceBefore:"Hvor er far? – Han står",sentenceAfter:"på stigen og maler huset.",options:["op","oppe"],correct:"oppe",feedback:'Korrekt! Far står stille på stigen i en høj position. Derfor: "oppe".'},{sentenceBefore:"Toget var meget forsinket, men nu er vi endelig",sentenceAfter:"ved hotellet.",options:["frem","fremme"],correct:"fremme",feedback:'Flot! Rejsen er slut, målet er nået, og man er ankommet: "fremme".'},{sentenceBefore:"Gider du lige gå",sentenceAfter:"til bageren og købe kaffe?",options:["hen","henne"],correct:"hen",feedback:'Korrekt! "Gå hen til" udtrykker bevægelse hen mod butikken: "hen".'},{sentenceBefore:"Apoteket ligger lige",sentenceAfter:"om hjørnet på venstre hånd.",options:["hen","henne"],correct:"henne",feedback:'Korrekt! Butikken har sin faste placering og flytter sig ikke: "henne".'},{sentenceBefore:"Bussen kører stærkt forbi, tag lige et skridt",sentenceAfter:"fra kantstenen!",options:["tilbage","væk"],correct:"tilbage",feedback:'Korrekt! "Et skridt tilbage" viser bevægelse mod udgangspunktet væk fra kanten.'}];function ce(r){const e=document.createElement("div");e.className="kontekst-container";const n=O[P],p=document.createElement("div");p.className="detektiv-header",p.innerHTML=`
            <div class="detektiv-progress-badge">Spørgsmål ${P+1} af ${O.length}</div>
            <div class="detektiv-score-badge">Score: ${G} point</div>
        `,e.appendChild(p);const d=document.createElement("div");d.className="cloze-card";const l=document.createElement("div");l.className="cloze-sentence-display",l.innerHTML=`
            ${n.sentenceBefore} <span class="cloze-blank" id="cloze-target-blank">_____</span> ${n.sentenceAfter}
        `,d.appendChild(l);const c=document.createElement("div");c.className="cloze-options-grid";const w=document.createElement("div");w.className="cloze-didactic-feedback",w.style.display="none";const a=document.createElement("button");a.className="detektiv-next-btn",a.textContent=P<O.length-1?"Næste sætning →":"Afslut opgaven",a.style.display="none",n.options.forEach(y=>{const o=document.createElement("button");o.className="cloze-option-btn",o.textContent=y,o.onclick=()=>{if(oe)return;oe=!0;const i=c.querySelectorAll(".cloze-option-btn");i.forEach(s=>s.disabled=!0);const t=l.querySelector("#cloze-target-blank");t.textContent=y,y===n.correct?(o.classList.add("correct"),G+=10,w.innerHTML=`<strong>Rigtigt!</strong> ${n.feedback}`,H(`${n.sentenceBefore} ${y} ${n.sentenceAfter}`)):(o.classList.add("wrong"),n.options.forEach((s,g)=>{s===n.correct&&i[g].classList.add("correct")}),w.innerHTML=`<strong>Pædagogisk forklaring:</strong> ${n.feedback}`),w.style.display="block",a.style.display="block",p.querySelector(".detektiv-score-badge").textContent=`Score: ${G} point`},c.appendChild(o)}),d.appendChild(c),d.appendChild(w),a.onclick=()=>{oe=!1,P<O.length-1?(P++,ce(r)):He(e,r)},d.appendChild(a),e.appendChild(d),r.innerHTML="",r.appendChild(e)}function He(r,e){r.innerHTML=`
            <div style="text-align: center; padding: 2.5rem;">
                <div style="font-size: 1.5rem; font-weight: 800; color: #4ade80; margin-bottom: 1rem;">Gennemført!</div>
                <h2 style="font-size: 2.2rem; margin-bottom: 0.8rem; color: white;">Superflot klaret!</h2>
                <p style="font-size: 1.2rem; color: var(--adv-text-muted, #BFDBFE); margin-bottom: 1.5rem;">
                    Du gennemførte kontekst-testen med <strong>${G} af ${O.length*10} point</strong>!
                </p>
                <div style="background: rgba(14, 165, 233, 0.15); border: 1px solid #0ea5e9; border-radius: 14px; padding: 1.4rem; max-width: 650px; margin: 0 auto 2rem; color: #e0f2fe; text-align: left; line-height: 1.6;">
                    <strong>Husk de 3 gyldne huskeregler:</strong><br>
                    1. <strong>Tjek verbet:</strong> Bevæger subjektet sig (gå, cykle, køre, løbe, flyve)? → Kort form (<em>hjem, ind, ud, op, ned</em>).<br>
                    2. <strong>Er der ro på stedet?</strong> (sidde, stå, ligge, være, sove)? → Lang form med <strong>-e</strong> (<em>hjemme, inde, ude, oppe, nede</em>).<br>
                    3. <strong>Målet nået:</strong> Når rejsen er slut og du er ankommet, er du <em>fremme</em>!
                </div>
                <div style="display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap;">
                    <button class="detektiv-next-btn" id="restart-cloze-btn">
                        Tag testen igen
                    </button>
                    <button class="detektiv-next-btn" style="background: var(--adv-surface-hover, #112240);" id="back-to-hub-btn">
                        ← Tilbage til Adverbier-oversigten
                    </button>
                </div>
            </div>
        `,r.querySelector("#restart-cloze-btn").onclick=()=>{P=0,G=0,oe=!1,ce(e)},r.querySelector("#back-to-hub-btn").onclick=()=>{be("top100_adverbier")}}ve(L),K.appendChild($)}export{Ne as renderAdverbierStedView};
