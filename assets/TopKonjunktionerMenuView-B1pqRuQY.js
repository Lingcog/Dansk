import{h as o}from"./translations-bundle-D79NwlJG.js";import{r as i}from"./designSystemIcons-BbycS5p3.js";function s(a){return a?a.replace(/^[\p{Extended_Pictographic}\s\uFE0F]+/u,"").trim():""}function x(a,n){a.innerHTML="",document.body&&document.body.removeAttribute("data-konj-nuance"),document.documentElement&&document.documentElement.removeAttribute("data-konj-nuance");const r=document.createElement("div");r.className="view-container top100-konjunktioner-hub";const l=document.createElement("div");l.className="top-bar";const d=document.createElement("button");d.className="back-btn",d.innerHTML=`← ${o("back")}`,d.onclick=()=>n("word_learning"),l.appendChild(d),r.appendChild(l);const b=document.createElement("style");b.textContent=`
        :root {
            --konj-bg: #4A040B;
            --konj-bg-glow: #6B0F1A;
            --konj-surface: #160C28;
            --konj-surface-hover: #22123D;
            --konj-surface-input: #0D061A;
            --konj-border: #3B1E6D;
            --konj-border-focus: #A78BFA;
            --konj-primary: #8B5CF6;
            --konj-primary-hover: #7C3AED;
            --konj-glow: rgba(139, 92, 246, 0.6);
            --konj-text: #FFFFFF;
            --konj-text-muted: #DDD6FE;
            --konj-text-subtle: #A78BFA;
        }

        body[data-konj-nuance] {
            background-color: var(--konj-bg, #4A040B) !important;
            background-image: radial-gradient(circle at top right, var(--konj-bg-glow, #6B0F1A), var(--konj-bg, #4A040B)) !important;
        }

        .top100-konjunktioner-hub {
            max-width: 1200px;
            margin: 0 auto;
            padding: 1.5rem 1.5rem 4rem;
            color: #FFFFFF;
            font-family: var(--vp-font-family, 'Outfit', sans-serif);
        }

        .top100-konjunktioner-hub .ds-icon-emoji {
            display: none !important;
        }
        .top100-konjunktioner-hub .ds-icon-svg {
            display: inline-flex !important;
            align-items: center;
            justify-content: center;
            vertical-align: -0.15em;
            color: currentColor;
        }
        .top100-konjunktioner-hub .ds-icon-svg svg {
            display: inline-block;
            vertical-align: middle;
            stroke: currentColor;
        }

        .top100-konjunktioner-hub .top-bar {
            margin-bottom: 1.2rem;
        }
        .top100-konjunktioner-hub .back-btn {
            background: var(--konj-surface-input, #0D061A);
            border: 1.5px solid var(--konj-border, #3B1E6D);
            color: #FFFFFF;
            padding: 0.5rem 1rem;
            border-radius: 10px;
            font-weight: 700;
            font-size: 0.9rem;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .top100-konjunktioner-hub .back-btn:hover {
            background: var(--konj-surface-hover, #22123D);
            border-color: var(--konj-primary, #8B5CF6);
            box-shadow: 0 0 12px var(--konj-glow);
        }

        .hub-hero {
            text-align: center;
            margin-bottom: 2.2rem;
        }
        .hub-hero h1 {
            font-size: 2.5rem;
            font-weight: 800;
            margin-bottom: 0.8rem;
            color: #FFFFFF !important;
            background: none !important;
            -webkit-background-clip: unset !important;
            -webkit-text-fill-color: #FFFFFF !important;
            letter-spacing: -0.02em;
        }
        .hub-hero p {
            color: var(--konj-text-muted, #DDD6FE);
            font-size: 1.12rem;
            max-width: 800px;
            margin: 0 auto;
            line-height: 1.6;
        }

        .hub-section-header {
            margin: 0 0 1.4rem;
            padding-bottom: 0.8rem;
            border-bottom: 1.5px solid rgba(167, 139, 250, 0.25);
            display: flex;
            flex-direction: column;
            gap: 0.35rem;
        }
        .hub-section-title {
            font-size: 1.5rem;
            font-weight: 900;
            color: #FFFFFF;
            margin: 0;
            display: flex;
            align-items: center;
            gap: 0.6rem;
        }
        .hub-section-subtitle {
            color: var(--konj-text-muted, #DDD6FE);
            font-size: 0.96rem;
            margin: 0;
            line-height: 1.5;
        }

        .hub-scenes-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(330px, 1fr));
            gap: 1.75rem;
            margin-bottom: 3.2rem;
        }
        .scene-card {
            background: var(--konj-surface, #160C28);
            border: 1.5px solid var(--konj-border, #3B1E6D);
            border-radius: 20px;
            overflow: hidden;
            cursor: pointer;
            transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
            display: flex;
            flex-direction: column;
            color: inherit;
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
            position: relative;
        }
        .scene-card:hover {
            transform: translateY(-4px);
            border-color: var(--konj-border-focus, #A78BFA);
            background: var(--konj-surface-hover, #22123D);
            box-shadow: 0 16px 36px rgba(0, 0, 0, 0.55), 0 0 20px var(--konj-glow);
        }
        .scene-card-img-wrap {
            position: relative;
            width: 100%;
            height: 185px;
            overflow: hidden;
            background: #090410;
        }
        .scene-card-img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.4s ease;
        }
        .scene-card:hover .scene-card-img {
            transform: scale(1.05);
        }
        .scene-card-content {
            padding: 1.4rem;
            display: flex;
            flex-direction: column;
            flex-grow: 1;
        }
        .scene-card-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            background: var(--konj-surface-input, #0D061A);
            border: 1px solid var(--konj-border, #3B1E6D);
            color: var(--konj-text-subtle, #A78BFA);
            font-size: 0.8rem;
            font-weight: 700;
            padding: 0.28rem 0.8rem;
            border-radius: 9999px;
            margin-bottom: 0.7rem;
            width: fit-content;
            text-transform: uppercase;
            letter-spacing: 0.05em;
        }
        .scene-card-title {
            font-size: 1.3rem;
            font-weight: 800;
            margin-bottom: 0.55rem;
            color: #FFFFFF;
        }
        .scene-card-desc {
            color: var(--konj-text-muted, #DDD6FE);
            font-size: 0.94rem;
            line-height: 1.55;
            margin-bottom: 1.25rem;
            flex-grow: 1;
        }
        .scene-action-btn {
            background: var(--konj-primary, #8B5CF6);
            color: #FFFFFF;
            border: none;
            padding: 0.75rem 1.3rem;
            border-radius: 12px;
            font-weight: 800;
            font-size: 0.96rem;
            text-align: center;
            transition: all 0.2s ease;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            cursor: pointer;
            box-shadow: 0 4px 14px var(--konj-glow);
        }
        .scene-card:hover .scene-action-btn {
            background: var(--konj-primary-hover, #7C3AED);
            box-shadow: 0 6px 18px var(--konj-glow);
            transform: translateY(-1px);
        }

        /* Compact Duel Cards (No Wimmelbild, Formula-driven) */
        .duel-cards-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(270px, 1fr));
            gap: 1.4rem;
            margin-bottom: 3rem;
        }
        .duel-card {
            background: linear-gradient(155deg, var(--konj-surface, #160C28) 0%, #0D061A 100%);
            border: 1.5px solid var(--konj-border, #3B1E6D);
            border-top: 4px solid var(--konj-border-focus, #A78BFA);
            border-radius: 18px;
            padding: 1.4rem;
            cursor: pointer;
            transition: all 0.25s ease;
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
            box-shadow: 0 8px 22px rgba(0, 0, 0, 0.45);
        }
        .duel-card:hover {
            transform: translateY(-4px);
            border-color: var(--konj-border-focus, #A78BFA);
            background: var(--konj-surface-hover, #22123D);
            box-shadow: 0 14px 32px rgba(0, 0, 0, 0.55), 0 0 18px var(--konj-glow);
        }
        .duel-formula-pill {
            background: rgba(13, 6, 26, 0.85);
            border: 1px solid var(--konj-border, #3B1E6D);
            border-radius: 10px;
            padding: 0.55rem 0.75rem;
            font-size: 0.82rem;
            font-weight: 800;
            color: #FDE68A;
            line-height: 1.4;
        }
        .duel-card-btn {
            margin-top: auto;
            background: rgba(139, 92, 246, 0.2);
            border: 1.5px solid var(--konj-primary, #8B5CF6);
            color: #FFFFFF;
            padding: 0.65rem 1rem;
            border-radius: 10px;
            font-weight: 800;
            font-size: 0.92rem;
            cursor: pointer;
            transition: all 0.2s;
            text-align: center;
        }
        .duel-card:hover .duel-card-btn {
            background: var(--konj-primary, #8B5CF6);
        }

        /* Pedagogical Advice Box */
        .adv-pedagogical-box {
            background: var(--konj-surface, #160C28);
            border: 1.5px solid var(--konj-border, #3B1E6D);
            border-radius: 20px;
            padding: 2rem;
            margin-top: 1rem;
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
        }
        .adv-pedagogical-box h2 {
            font-size: 1.4rem;
            color: #FFFFFF;
            margin-bottom: 1rem;
            display: flex;
            align-items: center;
            gap: 0.6rem;
            font-weight: 800;
        }
        .adv-pedagogical-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 1.5rem;
            margin-top: 1.2rem;
        }
        .adv-pedagogical-item {
            background: var(--konj-surface-input, #0D061A);
            border: 1px solid var(--konj-border, #3B1E6D);
            border-radius: 14px;
            padding: 1.3rem;
        }
        .adv-pedagogical-item h3 {
            font-size: 1.05rem;
            font-weight: 800;
            color: var(--konj-border-focus, #A78BFA);
            margin-bottom: 0.5rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .adv-pedagogical-item p {
            color: var(--konj-text-muted, #DDD6FE);
            font-size: 0.92rem;
            line-height: 1.55;
            margin: 0;
        }
    `,r.appendChild(b);const c=document.createElement("div");c.className="hub-hero",c.innerHTML=`
        <h1>${o("top_konj_hub_title")}</h1>
        <p>${o("top_konj_hub_desc")}</p>
    `,r.appendChild(c);const m=document.createElement("div");m.className="hub-section-header",m.innerHTML=`
        <h2 class="hub-section-title">${i("bridge","",{size:22})} <span>1. De 4 Konjunktions-Familier & tekstflow</span></h2>
        <p class="hub-section-subtitle">Hvert bindeord præsenteres kun ét sted efter sin grammatiske familie (sideordnende helsætningskonjunktioner vs. underordnende ledsætningskonjunktioner).</p>
    `,r.appendChild(m);const g=document.createElement("div");g.className="hub-scenes-grid",[{id:"konj_felt_1",badge:"Felt 1 • Sideordnende (Helsætning)",icon:"bridge",img:"assets/konjunktioner_vrimmel.jpg",title:"1. De 5 helsætningskonjunktioner (og, men, eller, for, så)",desc:'Står i forbinderfeltet (F0) mellem to ligeværdige helsætninger: Ændrer ikke ordstillingen, og "ikke" står altid EFTER verbet.',btnText:"Åbn Felt 1 (Helsætning) →",action:()=>n("konjunktioner_helsaetning",{felt:1,filter:"helsaetning",tab:"vrimmel",from:"top_konjunktioner"})},{id:"konj_felt_2",badge:"Felt 2 • Underordnende (Logik)",icon:"compare",img:"assets/konjunktioner_vrimmel.jpg",title:"2. Ledsætningskonjunktioner: Årsag, betingelse og kontrast",desc:'De logiske ledsætningsbindeord (fordi, selvom, hvis): Her trækker "ikke"-magneten altid "ikke" ind FØR verbet i ledsætningen.',btnText:"Åbn Felt 2 (Logik) →",action:()=>n("konjunktioner_logik",{felt:2,filter:"ledsaetning_logik",tab:"vrimmel",from:"top_konjunktioner"})},{id:"konj_felt_3",badge:"Felt 3 • Underordnende (Tid)",icon:"clock",img:"assets/konjunktioner_vrimmel.jpg",title:"3. Ledsætningskonjunktioner: Tid og rækkefølge",desc:"Placér handlinger på tidslinjen (da, når, mens, inden, efter at, siden, indtil, så snart) – og træn inversion, når tids-ledsætningen står forrest.",btnText:"Åbn Felt 3 (Tid) →",action:()=>n("konjunktioner_tid",{felt:3,filter:"ledsaetning_tid",tab:"vrimmel",from:"top_konjunktioner"})},{id:"konj_felt_4_at",badge:'Felt 4 • Tankeboblen ("at" & "om")',icon:"thought",img:"assets/konjunktioner_at_vrimmel.jpg",title:'4. Indholds-konjunktioner & infinitiv ("at" og "om")',desc:'Mestr forskellen på "at" (fakta/tankeboble) og "om" (tvivl/spørgsmål) samt alle 5 sætningskonstruktioner med "at" (for at, ved at, uden at).',btnText:'Åbn Felt 4 ("at" & "om") →',action:()=>n("konjunktioner_at",{from:"top_konjunktioner"})},{id:"konj_felt_5_tekstflow",badge:"Felt 5 • Helhed & tekstbygning",icon:"compass",img:"assets/tekstens_trafik_vrimmel.jpg",title:"5. Tekstens trafik og tekstflow",desc:'Saml trådene i sammenhængende tekster: Se bindeord som sprogets trafiksignaler, reparér "trafikpropper" og byg flydende historier.',btnText:"Åbn Felt 5 (Tekstflow) →",action:()=>n("konjunktioner_tekstflow",{from:"top_konjunktioner"})}].forEach(e=>{const t=document.createElement("div");t.className="scene-card",t.innerHTML=`
            <div class="scene-card-img-wrap">
                <img src="${e.img}" alt="${e.title}" class="scene-card-img">
            </div>
            <div class="scene-card-content">
                <span class="scene-card-badge">
                    ${i(e.icon,"",{size:16})}
                    <span>${e.badge}</span>
                </span>
                <div class="scene-card-title">${e.title}</div>
                <div class="scene-card-desc">${e.desc}</div>
                <button class="scene-action-btn">${e.btnText}</button>
            </div>
        `,t.onclick=e.action,g.appendChild(t)}),r.appendChild(g);const p=document.createElement("div");p.className="hub-section-header",p.innerHTML=`
        <h2 class="hub-section-title">${i("zap","",{size:22})} <span>2. Tværgående Ordstillings-Dueller (Konjunktion vs. Adverbium & tvillinger)</span></h2>
        <p class="hub-section-subtitle">Kompakte kontrast-værksteder uden vrimlebilleder: Træn direkte forskellen på konjunktioner og adverbier, der ligner hinanden i betydning eller stavning, men kræver vidt forskellig ordstilling.</p>
    `,r.appendChild(p);const k=document.createElement("div");k.className="duel-cards-grid",[{badge:"Duel 1 • Årsag & virkning",icon:"zap",title:'"fordi" vs. "derfor" (og "for" / "så")',formula:"fordi + Subjekt + ikke + Verbum  ↔  Derfor + Verbum + Subjekt",desc:"Kognitiv vendemaskine: Skift sikkert mellem årsag i ledsætning (fordi), årsag i helsætning (for) og virkning med inversion (derfor).",btnText:"Start Duel 1: Fordi ↔ Derfor →",action:()=>n("konjunktioner_fordi_derfor",{tab:"kognitiv",from:"top_konjunktioner"})},{badge:"Duel 2 • Modstand & gennembrud",icon:"prohibited",title:'"selvom" vs. "alligevel" (og "men")',formula:"Selvom + Subjekt + ikke + Verbum  ↔  Alligevel + Verbum + Subjekt",desc:'Muren (ledsætningskonjunktionen "selvom") over for bolden, der bryder igennem forhindringen (adverbiet "alligevel" med inversion).',btnText:"Start Duel 2: Selvom ↔ Alligevel →",action:()=>n("konjunktioner_selvom_alligevel",{tab:"kognitiv",from:"top_konjunktioner"})},{badge:"Duel 3 • Fortid vs. Vane & fremtid",icon:"pointInTime",title:'"da" vs. "når"',formula:"da = 1 gang i fortiden (Tegnestift)  ↔  når = hver gang / fremtid (Cirkel)",desc:'Træn den klassiske tidsduel mellem et fastlåst punkt i fortiden ("da") og gentagne vaner eller fremtidige begivenheder ("når").',btnText:"Start Duel 3: Da ↔ Når →",action:()=>n("konjunktioner_da_naar",{tab:"kognitiv",from:"top_konjunktioner"})},{badge:"Duel 4 • Konsekvens vs. Rækkefølge",icon:"compare",title:'"så" (konsekvens) vs. "så" (senere i rækkefølge)',formula:", så + Subjekt + Verbum (Konsekvens)  ↔  (og) så + Verbum + Subjekt (Derefter)",desc:'To ansigter af ordet "så": Konjunktionen "så" (= resultat, ingen inversion: "så jeg gik") mod tidsadverbiet "så" (= bagefter i en rækkefølge: "og så gik jeg" med inversion!).',btnText:'Start Duel 4: "Så" ↔ "Så" →',action:()=>n("konjunktioner_saa_duel",{tab:"kognitiv",from:"top_konjunktioner"})}].forEach(e=>{const t=document.createElement("div");t.className="duel-card",t.innerHTML=`
            <span class="scene-card-badge" style="margin-bottom:0.2rem;">
                ${i(e.icon,"",{size:15})}
                <span>${e.badge}</span>
            </span>
            <div class="scene-card-title" style="margin-bottom:0.15rem; font-size:1.22rem;">${e.title}</div>
            <div class="duel-formula-pill">${e.formula}</div>
            <div class="scene-card-desc" style="margin-bottom:0.6rem; font-size:0.9rem;">${e.desc}</div>
            <button class="duel-card-btn">${e.btnText}</button>
        `,t.onclick=e.action,k.appendChild(t)}),r.appendChild(k);const u=document.createElement("div");u.className="adv-pedagogical-box",u.innerHTML=`
        <h2>${i("lightbulb","💡",{size:22})} <span>${s(o("top_konj_ped_title"))}</span></h2>
        <div class="adv-pedagogical-grid">
            <div class="adv-pedagogical-item">
                <h3>${i("refresh","🔄",{size:18})} <span>${s(o("top_konj_ped_item1_title"))}</span></h3>
                <p>${o("top_konj_ped_item1_desc")}</p>
            </div>
            <div class="adv-pedagogical-item">
                <h3>${i("compare","⚖️",{size:18})} <span>${s(o("top_konj_ped_item2_title"))}</span></h3>
                <p>${o("top_konj_ped_item2_desc")}</p>
            </div>
            <div class="adv-pedagogical-item">
                <h3>${i("thought","💬",{size:18})} <span>${s(o("top_konj_ped_item3_title"))}</span></h3>
                <p>${o("top_konj_ped_item3_desc")}</p>
            </div>
        </div>
    `,r.appendChild(u),a.appendChild(r)}export{x as renderTopKonjunktionerMenuView};
