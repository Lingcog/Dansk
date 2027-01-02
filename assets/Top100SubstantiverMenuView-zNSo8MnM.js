import{h as e}from"./translations-bundle-DDsdKZFE.js";import{r as c}from"./designSystemIcons-BbycS5p3.js";function t(a){return a?a.replace(/^[\p{Extended_Pictographic}\s\uFE0F]+/u,"").trim():""}function v(a,r){a.innerHTML="";const o=document.createElement("div");o.className="view-container top100-substantiver-hub";const b=document.createElement("div");b.className="top-bar";const s=document.createElement("button");s.className="back-btn",s.innerHTML=`← ${e("back")}`,s.onclick=()=>r("word_learning"),b.appendChild(s),o.appendChild(b);const g=document.createElement("style");g.textContent=`
        .top100-substantiver-hub {
            --by-bg: #0f151d;
            --by-surface: #151a21;
            --by-surface-hover: #232d3b;
            --by-surface-input: #1a212b;
            --by-border: rgba(203, 213, 225, 0.14);
            --by-border-light: rgba(203, 213, 225, 0.22);
            --by-primary: #2b6e78;
            --by-green-line: #1f6b4e;
            --by-green-line-hover: #2c8a66;
            --by-text: #f8fafc;
            --by-text-muted: #cbd5e1;
            --by-text-subtle: #94a3b8;

            max-width: 1040px;
            margin: 0 auto;
            padding: 1.25rem 1.25rem 4rem;
            color: var(--by-text);
            font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }
        .top100-substantiver-hub .ds-icon-emoji {
            display: none !important;
        }
        .top100-substantiver-hub .ds-icon-svg {
            display: inline-flex !important;
            align-items: center;
            justify-content: center;
            vertical-align: -0.15em;
            color: #7ec4ce;
        }
        .top100-substantiver-hub .ds-icon-svg svg {
            display: inline-block;
            vertical-align: middle;
            stroke: currentColor;
        }
        .top100-substantiver-hub .hub-hero {
            text-align: left;
            background: #151a21 !important;
            border: 1px solid rgba(203, 213, 225, 0.14) !important;
            border-left: 6px solid #1f6b4e !important;
            border-radius: 14px !important;
            padding: 1.25rem 1.4rem;
            margin-bottom: 1.45rem;
            box-shadow: none !important;
        }
        .top100-substantiver-hub .hub-hero h1 {
            font-size: 1.65rem;
            font-weight: 800;
            letter-spacing: -0.02em;
            margin: 0 0 0.45rem;
            color: #f8fafc !important;
            background: none !important;
            -webkit-background-clip: unset !important;
            -webkit-text-fill-color: #f8fafc !important;
        }
        .top100-substantiver-hub .hub-hero p {
            color: #cbd5e1 !important;
            opacity: 1 !important;
            font-size: 0.96rem;
            max-width: 740px;
            margin: 0;
            line-height: 1.58;
        }
        .top100-substantiver-hub .hub-scenes-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 1.15rem;
            margin-bottom: 2.5rem;
        }
        .top100-substantiver-hub .scene-card {
            background: #151a21 !important;
            border: 1px solid rgba(203, 213, 225, 0.14) !important;
            border-left: 6px solid #1f6b4e !important;
            border-radius: 14px !important;
            box-shadow: none !important;
            overflow: hidden;
            cursor: pointer;
            transition: transform 0.18s ease, border-color 0.18s ease, background 0.18s ease;
            display: flex;
            flex-direction: column;
            text-decoration: none;
            color: #f8fafc !important;
        }
        .top100-substantiver-hub .scene-card:hover {
            transform: translateY(-3px);
            border-color: rgba(126, 196, 206, 0.35) !important;
            border-left-color: #2c8a66 !important;
            background: #18202a !important;
        }
        .scene-card-img-wrap {
            position: relative;
            width: 100%;
            height: 188px;
            overflow: hidden;
            background: var(--by-bg);
            border-bottom: 1px solid var(--by-border);
        }
        .scene-card-img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.3s ease;
        }
        .scene-card:hover .scene-card-img {
            transform: scale(1.03);
        }
        .scene-card-content {
            padding: 1.15rem 1.25rem 1.25rem;
            display: flex;
            flex-direction: column;
            flex-grow: 1;
        }
        .scene-card-content h3 {
            font-size: 1.12rem;
            font-weight: 800;
            letter-spacing: -0.015em;
            margin: 0 0 0.45rem;
            color: #f8fafc;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .scene-card-content p {
            color: var(--by-text-muted);
            font-size: 0.9rem;
            line-height: 1.55;
            margin: 0 0 1.05rem;
            flex-grow: 1;
        }
        .scene-card-content p em {
            color: #f8fafc;
            font-style: normal;
            font-weight: 700;
        }
        .scene-action-btn {
            background: var(--by-primary);
            color: #f8fafc;
            border: 1px solid #3d8b96;
            padding: 0.55rem 1rem;
            border-radius: 9px;
            font-weight: 700;
            font-size: 0.88rem;
            text-align: center;
            transition: background 0.16s ease;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.45rem;
            cursor: pointer;
        }
        .scene-card:hover .scene-action-btn {
            background: #35838f;
        }
        .scene-card.coming-soon {
            cursor: default;
            opacity: 0.7;
        }
        .scene-card.coming-soon:hover {
            transform: none;
            border-color: var(--by-border);
            border-left-color: var(--by-green-line);
            background: var(--by-surface);
        }
        .scene-card.coming-soon .scene-action-btn {
            background: #1a212b;
            border-color: var(--by-border);
            color: #94a3b8;
        }
    `,o.appendChild(g);const u=document.createElement("div");u.className="hub-hero",u.innerHTML=`
        <h1>${e("top100_hub_title")}</h1>
        <p>${e("top100_hub_desc")}</p>
    `,o.appendChild(u);const n=document.createElement("div");n.className="hub-scenes-grid";const i=document.createElement("div");i.className="scene-card",i.innerHTML=`
        <div class="scene-card-img-wrap">
            <img src="assets/byrum_vrimmel.jpg" alt="Byen vrimlebillede" class="scene-card-img">
        </div>
        <div class="scene-card-content">
            <h3>${c("city","",{size:24})} <span>${t(e("top100_scene1_title"))}</span></h3>
            <p>${e("top100_scene1_desc")}</p>
            <button class="scene-action-btn">${t(e("top100_scene1_btn"))} →</button>
        </div>
    `,i.onclick=()=>r("byrummet_vrimmel"),n.appendChild(i);const d=document.createElement("div");d.className="scene-card",d.innerHTML=`
        <div class="scene-card-img-wrap">
            <img src="assets/koekken_vrimmel.jpg" alt="Hjemmet og køkkenet vrimlebillede" class="scene-card-img">
        </div>
        <div class="scene-card-content">
            <h3>${c("coffee","",{size:24})} <span>${t(e("top100_scene2_title"))}</span></h3>
            <p>${e("top100_scene2_desc")}</p>
            <button class="scene-action-btn">${t(e("top100_scene2_btn"))} →</button>
        </div>
    `,d.onclick=()=>r("koekken_hjemmet"),n.appendChild(d);const l=document.createElement("div");l.className="scene-card",l.innerHTML=`
        <div class="scene-card-img-wrap">
            <img src="assets/klasse_kontor_vrimmel.jpg" alt="Undervisningslokalet og kontoret vrimlebillede" class="scene-card-img">
        </div>
        <div class="scene-card-content">
            <h3>${c("graduationCap","",{size:24})} <span>${t(e("top100_scene3_title"))}</span></h3>
            <p>${e("top100_scene3_desc")}</p>
            <button class="scene-action-btn">${t(e("top100_scene3_btn"))} →</button>
        </div>
    `,l.onclick=()=>r("klasse_kontor"),n.appendChild(l);const m=document.createElement("div");m.className="scene-card",m.innerHTML=`
        <div class="scene-card-img-wrap">
            <img src="assets/natur_fritid_vrimmel.jpg" alt="Naturen og fritiden vrimlebillede" class="scene-card-img">
        </div>
        <div class="scene-card-content">
            <h3>${c("compass","",{size:24})} <span>${t(e("top100_scene4_title"))}</span></h3>
            <p>${e("top100_scene4_desc")}</p>
            <button class="scene-action-btn">${t(e("top100_scene4_btn"))} →</button>
        </div>
    `,m.onclick=()=>r("natur_fritid"),n.appendChild(m);const p=document.createElement("div");p.className="scene-card",p.innerHTML=`
        <div class="scene-card-img-wrap">
            <img src="assets/station_indkoeb_vrimmel.jpg" alt="Stationen, indkøb og tiden vrimlebillede" class="scene-card-img">
        </div>
        <div class="scene-card-content">
            <h3>${c("clock","",{size:24})} <span>${t(e("top100_scene5_title"))}</span></h3>
            <p>${e("top100_scene5_desc")}</p>
            <button class="scene-action-btn">${t(e("top100_scene5_btn"))} →</button>
        </div>
    `,p.onclick=()=>r("station_indkoeb"),n.appendChild(p),o.appendChild(n),a.appendChild(o)}export{v as renderTop100SubstantiverMenuView};
