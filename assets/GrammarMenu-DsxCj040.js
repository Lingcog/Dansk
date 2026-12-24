import{h as e}from"./translations-bundle-fVTytiEd.js";function b(d,i){const a=document.createElement("div");a.className="grammar-nav-menu";const l=[{id:"intro",label:e("menu_intro")||"Intro",route:"grounding"},{id:"modalverber",label:e("menu_modalverber")||"Modalverber",route:"modal_force"},{id:"adjektiver",label:e("menu_adjektiver")||"Adjektiver",route:"adjective_bridge"},{id:"adverbier",label:e("menu_adverbier")||"Adverbier",route:"adverb_bridge"},{id:"konjunktioner",label:e("menu_konjunktioner")||"Konjunktioner",route:"conjunction_bridge"}],t=document.createElement("div");t.className="grammar-nav-scroll",l.forEach(r=>{const n=document.createElement("button");n.className="grammar-nav-btn"+(r.id===d?" active":""),n.textContent=r.label,n.onclick=()=>{r.id!==d&&i(r.route)},t.appendChild(n)}),a.appendChild(t);const m=document.getElementById("grammar-menu-styles");m&&m.remove();const o=document.createElement("style");return o.id="grammar-menu-styles",o.textContent=`
        .grammar-nav-menu {
            width: 100%;
            margin-bottom: 1.25rem;
            background: rgba(0, 0, 0, 0.15);
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
            border-top: 1px solid rgba(255, 255, 255, 0.1);
            padding: 0.4rem 0;
        }
        .grammar-nav-scroll {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 0.35rem;
            padding: 0 1rem;
        }
        .grammar-nav-btn {
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.1);
            color: rgba(255, 255, 255, 0.8);
            padding: 0.28rem 0.85rem;
            border-radius: 16px;
            font-size: 0.74rem;
            font-weight: 600;
            cursor: pointer;
            white-space: nowrap;
            text-align: center;
            min-width: 125px;
            transition: all 0.2s;
        }
        .grammar-nav-btn:hover {
            background: rgba(255, 255, 255, 0.15);
            color: white;
        }
        .grammar-nav-btn.active {
            background: rgba(2, 132, 199, 0.25);
            color: #38bdf8;
            border-color: #38bdf8;
            font-weight: 700;
            box-shadow: 0 0 10px rgba(56, 189, 248, 0.2);
        }
    `,document.head.appendChild(o),a}export{b as r};
