import{h as e}from"./translations-bundle-DDsdKZFE.js";import{r as d}from"./designSystemIcons-BbycS5p3.js";function r(i){return i?i.replace(/^[\p{Extended_Pictographic}\s\uFE0F]+/u,"").trim():""}function u(i,l){i.innerHTML="",document.body&&document.body.removeAttribute("data-adv-nuance"),document.documentElement&&document.documentElement.removeAttribute("data-adv-nuance");const t=document.createElement("div");t.className="view-container top100-adverbier-hub";const s=document.createElement("div");s.className="top-bar";const o=document.createElement("button");o.className="back-btn",o.innerHTML=`← ${e("back")}`,o.onclick=()=>l("word_learning"),s.appendChild(o),t.appendChild(s);const v=document.createElement("style");v.textContent=`
        :root {
            --adv-bg: #4A040B;
            --adv-bg-glow: #6B0F1A;
            --adv-surface: #0A192F;
            --adv-surface-hover: #112240;
            --adv-surface-input: #050E1A;
            --adv-border: #1E3A66;
            --adv-border-focus: #93C5FD;
            --adv-primary: #3B82F6;
            --adv-primary-hover: #1D4ED8;
            --adv-glow: rgba(59, 130, 246, 0.7);
            --adv-text: #FFFFFF;
            --adv-text-muted: #BFDBFE;
            --adv-text-subtle: #93C5FD;
        }

        body[data-adv-nuance] {
            background-color: var(--adv-bg, #4A040B) !important;
            background-image: radial-gradient(circle at top right, var(--adv-bg-glow, #6B0F1A), var(--adv-bg, #4A040B)) !important;
        }

        .top100-adverbier-hub {
            max-width: 1200px;
            margin: 0 auto;
            padding: 1.5rem 1.5rem 4rem;
            color: #FFFFFF;
            font-family: var(--vp-font-family, 'Outfit', sans-serif);
        }

        .top100-adverbier-hub .ds-icon-emoji {
            display: none !important;
        }
        .top100-adverbier-hub .ds-icon-svg {
            display: inline-flex !important;
            align-items: center;
            justify-content: center;
            vertical-align: -0.15em;
            color: currentColor;
        }
        .top100-adverbier-hub .ds-icon-svg svg {
            display: inline-block;
            vertical-align: middle;
            stroke: currentColor;
        }

        .top100-adverbier-hub .top-bar {
            margin-bottom: 1.2rem;
        }
        .top100-adverbier-hub .back-btn {
            background: var(--adv-surface-input, #050E1A);
            border: 1.5px solid var(--adv-border, #1E3A66);
            color: #FFFFFF;
            padding: 0.5rem 1rem;
            border-radius: 10px;
            font-weight: 700;
            font-size: 0.9rem;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .top100-adverbier-hub .back-btn:hover {
            background: var(--adv-surface-hover, #112240);
            border-color: var(--adv-primary, #3B82F6);
        }

        .hub-hero {
            text-align: center;
            margin-bottom: 2.5rem;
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
            color: var(--adv-text-muted, #BFDBFE);
            font-size: 1.15rem;
            max-width: 750px;
            margin: 0 auto 1.5rem;
            line-height: 1.6;
        }

        .hub-scenes-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
            gap: 2rem;
            margin-bottom: 3rem;
        }
        .scene-card {
            background: var(--adv-surface, #0A192F);
            border: 1.5px solid var(--adv-border, #1E3A66);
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
            border-color: var(--adv-border-focus, #93C5FD);
            background: var(--adv-surface-hover, #112240);
            box-shadow: 0 16px 36px rgba(0, 0, 0, 0.55), 0 0 20px var(--adv-glow, rgba(59, 130, 246, 0.5));
        }
        .scene-card-img-wrap {
            position: relative;
            width: 100%;
            height: 200px;
            overflow: hidden;
            background: var(--adv-surface-input, #050E1A);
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
            padding: 1.5rem;
            display: flex;
            flex-direction: column;
            flex-grow: 1;
        }
        .scene-card-badge {
            align-self: flex-start;
            font-size: 0.8rem;
            font-weight: 700;
            padding: 0.3rem 0.75rem;
            border-radius: 9999px;
            background: rgba(59, 130, 246, 0.16);
            color: var(--adv-text-subtle, #93C5FD);
            border: 1px solid var(--adv-border, #1E3A66);
            margin-bottom: 0.75rem;
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
        }
        .scene-card-content h3 {
            font-size: 1.35rem;
            font-weight: 800;
            margin-bottom: 0.5rem;
            color: #FFFFFF;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .scene-card-content p {
            color: var(--adv-text-muted, #BFDBFE);
            font-size: 0.95rem;
            line-height: 1.5;
            margin-bottom: 1.2rem;
            flex-grow: 1;
        }
        .scene-action-btn {
            background: var(--adv-primary, #3B82F6);
            color: white;
            border: none;
            padding: 0.8rem 1.4rem;
            border-radius: 12px;
            font-weight: 700;
            font-size: 1rem;
            text-align: center;
            transition: all 0.2s ease;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            box-shadow: 0 4px 14px var(--adv-glow, rgba(59, 130, 246, 0.35));
        }
        .scene-card:hover .scene-action-btn {
            background: var(--adv-primary-hover, #1D4ED8);
            box-shadow: 0 6px 18px var(--adv-glow, rgba(59, 130, 246, 0.55));
        }

        /* Pedagogical Advice Box */
        .adv-pedagogical-box {
            background: var(--adv-surface, #0A192F);
            border: 1.5px solid var(--adv-border, #1E3A66);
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
        }
        .adv-pedagogical-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 1.5rem;
            margin-top: 1.2rem;
        }
        .adv-pedagogical-item {
            background: var(--adv-surface-input, #050E1A);
            border: 1px solid var(--adv-border, #1E3A66);
            border-radius: 14px;
            padding: 1.2rem;
        }
        .adv-pedagogical-item h3 {
            font-size: 1.05rem;
            font-weight: 700;
            color: var(--adv-text-subtle, #93C5FD);
            margin-bottom: 0.5rem;
            display: flex;
            align-items: center;
            gap: 0.4rem;
        }
        .adv-pedagogical-item p {
            color: var(--adv-text-muted, #BFDBFE);
            font-size: 0.92rem;
            line-height: 1.5;
            margin: 0;
        }
    `,t.appendChild(v);const c=document.createElement("div");c.className="hub-hero",c.innerHTML=`
        <h1>${e("top100_adv_hub_title")}</h1>
        <p>${e("top100_adv_hub_desc")}</p>
    `,t.appendChild(c);const p=document.createElement("div");p.className="hub-scenes-grid",[{id:"adverbier_sted",icon:"mapPin",badge:e("top100_adv_f1_badge"),img:"assets/adverbier_sted_vrimmel.jpg",title:e("top100_adv_f1_title"),desc:e("top100_adv_f1_desc"),btnText:e("top100_adv_f1_btn")},{id:"adverbier_tid",icon:"clock",badge:e("top100_adv_f2_badge"),img:"assets/adverbier_tid_vrimmel.jpg",title:e("top100_adv_f2_title"),desc:e("top100_adv_f2_desc"),btnText:e("top100_adv_f2_btn")},{id:"adverbier_maade",icon:"zap",badge:e("top100_adv_f3_badge"),img:"assets/adverbier_maade_vrimmel.jpg",title:e("top100_adv_f3_title"),desc:e("top100_adv_f3_desc"),btnText:e("top100_adv_f3_btn")},{id:"adverbier_grad",icon:"thermometer",badge:e("top100_adv_f4_badge"),img:"assets/adverbier_grad_vrimmel.jpg",title:e("top100_adv_f4_title"),desc:e("top100_adv_f4_desc"),btnText:e("top100_adv_f4_btn")},{id:"adverbier_smaaord",icon:"messageSquare",badge:e("top100_adv_f5_badge"),img:"assets/adverbier_smaaord_vrimmel.jpg",title:e("top100_adv_f5_title"),desc:e("top100_adv_f5_desc"),btnText:e("top100_adv_f5_btn")},{id:"adverbier_holdning",icon:"compass",badge:e("top100_adv_f6_badge"),img:"assets/adverbier_holdning_vrimmel.jpg",title:e("top100_adv_f6_title"),desc:e("top100_adv_f6_desc"),btnText:e("top100_adv_f6_btn")},{id:"adverbier_konnektion",icon:"bridge",badge:e("top100_adv_f7_badge"),img:"assets/adverbier_konnektion_vrimmel.jpg",title:e("top100_adv_f7_title"),desc:e("top100_adv_f7_desc"),btnText:e("top100_adv_f7_btn")}].forEach(a=>{const n=document.createElement("div");n.className="scene-card",n.innerHTML=`
            <div class="scene-card-img-wrap">
                <img src="${a.img}" alt="${a.title}" class="scene-card-img">
            </div>
            <div class="scene-card-content">
                <span class="scene-card-badge">${d(a.icon,"",{size:14})} <span>${r(a.badge)}</span></span>
                <h3>${d(a.icon,"",{size:22})} <span>${r(a.title)}</span></h3>
                <p>${a.desc}</p>
                <button class="scene-action-btn">${r(a.btnText)}</button>
            </div>
        `,n.onclick=()=>l(a.id),p.appendChild(n)}),t.appendChild(p);const m=document.createElement("div");m.className="adv-pedagogical-box",m.innerHTML=`
        <h2>${d("lightbulb","",{size:22})} <span>${r(e("top100_adv_ped_title"))}</span></h2>
        <div class="adv-pedagogical-grid">
            <div class="adv-pedagogical-item">
                <h3>${d("refresh","",{size:18})} <span>${r(e("top100_adv_ped_item1_title"))}</span></h3>
                <p>${e("top100_adv_ped_item1_desc")}</p>
            </div>
            <div class="adv-pedagogical-item">
                <h3>${d("scale","",{size:18})} <span>${r(e("top100_adv_ped_item2_title"))}</span></h3>
                <p>${e("top100_adv_ped_item2_desc")}</p>
            </div>
            <div class="adv-pedagogical-item">
                <h3>${d("messageSquare","",{size:18})} <span>${r(e("top100_adv_ped_item3_title"))}</span></h3>
                <p>${e("top100_adv_ped_item3_desc")}</p>
            </div>
        </div>
    `,t.appendChild(m),i.appendChild(t)}export{u as renderTop100AdverbierMenuView};
