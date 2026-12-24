import{h as t}from"./translations-bundle-YTSO-kTR.js";import{b as j}from"./index-DuJGEV1B.js";import{p as z,g as J,s as B}from"./app-data-1KLk-g_G.js";function R(D,S,I={}){let _=I.package||"pkg1",x=I.subView||"overview",C=null,T=null,H=!1;function G(){_&&z[_]&&(C=z[_],T=J(_),H=T.mod1&&T.mod2&&T.mod3&&T.mod4)}G();const M=document.createElement("div");M.className="toast",document.body.appendChild(M);function L(r,p=!1){M.textContent=r,M.className="toast show"+(p?" error":""),setTimeout(()=>{M.className="toast"},3e3)}function P(r){const p=document.createElement("h1");p.textContent=t("faelles_tanker_title"),r.appendChild(p);const f=document.createElement("p");f.className="subtitle",f.textContent=t("faelles_tanker_desc"),r.appendChild(f);const s=document.createElement("button");s.className="back-btn",s.innerHTML='<i class="fas fa-arrow-left"></i> Tilbage',s.onclick=()=>{x="overview",E()},r.appendChild(s);const a=document.createElement("div");a.className="module-grid",a.style.marginTop="30px";const u=document.createElement("div");u.className="module-card",u.style.borderColor="#38bdf8",u.onclick=()=>S("idiom_mader_medicin"),u.innerHTML=`<div class="module-title">${t("mader_medicin_card_title")}</div><div class="module-desc">${t("mader_medicin_card_desc")}</div><button class="module-action-btn" style="background:#38bdf8;color:white;">${t("mader_medicin_btn")}</button>`,a.appendChild(u);const n=document.createElement("div");n.className="module-card",n.style.borderColor="#fbbf24",n.onclick=()=>S("idiom_hjerterum"),n.innerHTML=`<div class="module-title">${t("hjerterum_card_title")||"Gæstfrihed..."}</div><div class="module-desc">${t("hjerterum_idiom")||"Hvor der er hjerterum, er der husrum."}</div><button class="module-action-btn" style="background:#fbbf24;color:white;">Prøv nu</button>`,a.appendChild(n);const l=document.createElement("div");l.className="module-card",l.style.borderColor="#4f46e5",l.onclick=()=>S("idiom_ugler_i_mosen"),l.innerHTML=`<div class="module-title">${t("ugler_card_title")||"Ting er ikke altid som de ser ud"}</div><div class="module-desc">${t("ugler_card_desc")||"- Der er ugler i mosen"}</div><button class="module-action-btn" style="background:#4f46e5;color:white; margin-top: 10px;">Prøv nu</button>`,a.appendChild(l);const v=document.createElement("div");v.className="module-card",v.style.borderColor="#d946ef",v.onclick=()=>S("idiom_armene_ned"),v.innerHTML=`<div class="module-title">${t("armene_card_title")||"Begejstring er svær at skjule"}</div><div class="module-desc">${t("armene_card_desc")||"- At have svært ved at få armene ned"}</div><button class="module-action-btn" style="background:#d946ef;color:white; margin-top: 10px;">Prøv nu</button>`,a.appendChild(v),r.appendChild(a)}function E(){D.innerHTML="";const r=document.createElement("div");r.className="talemaader-view";const p=document.createElement("style");p.textContent=`
      .talemaader-dashboard {
        max-width: 900px;
        margin: 0 auto;
      }
      .module-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 1.5rem;
        margin-top: 2rem;
      }
      .module-card {
        background: var(--card-bg, rgba(255,255,255,0.05));
        border: 2px solid rgba(255,255,255,0.1);
        border-radius: 16px;
        padding: 1.5rem;
        cursor: pointer;
        transition: all 0.3s ease;
        position: relative;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }
      .module-card:hover:not(.locked) {
        transform: translateY(-5px);
        border-color: var(--primary-color, #ffc107);
        box-shadow: 0 10px 20px rgba(0,0,0,0.3);
      }
      .module-card.locked {
        opacity: 0.5;
        cursor: not-allowed;
      }
      .module-card.completed {
        border-color: #2e7d32;
      }
      .completion-badge {
        position: absolute;
        top: 15px;
        right: 15px;
        background: #2e7d32;
        color: white;
        border-radius: 50%;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 0.8rem;
      }
      .lock-icon {
        position: absolute;
        top: 15px;
        right: 15px;
        font-size: 1.2rem;
      }
      .module-action-btn {
        background: var(--primary-color, #ffc107);
        color: black;
        border: none;
        border-radius: 8px;
        padding: 0.6rem 1.2rem;
        font-weight: 700;
        cursor: pointer;
        text-align: center;
        width: 100%;
        margin-top: auto;
      }
      .locked .module-action-btn {
        background: #555;
        color: #aaa;
      }
      .module-icon {
        font-size: 3rem;
        margin-bottom: 1rem;
      }
      .module-title {
        font-size: 1.4rem;
        font-weight: 600;
        margin-bottom: 0.5rem;
        color: var(--text-color, #ffffff);
      }
      .module-desc {
        font-size: 0.95rem;
        color: rgba(255,255,255,0.7);
        line-height: 1.4;
      }
      .module-status {
        margin-top: 1rem;
        font-weight: 600;
        display: flex;
        align-items: center;
        gap: 0.5rem;
      }
      .status-done {
        color: #4caf50;
      }
      .status-locked {
        color: #ff9800;
      }
      .top-bar {
        display: flex;
        justify-content: space-between;
        margin-bottom: 2rem;
        padding-bottom: 1rem;
        border-bottom: 1px solid rgba(255,255,255,0.1);
      }
      .back-btn {
        background: transparent;
        color: var(--primary-color, #ffc107);
        border: 1px solid var(--primary-color, #ffc107);
        padding: 0.5rem 1rem;
        border-radius: 8px;
        cursor: pointer;
        font-weight: 600;
        transition: all 0.2s;
      }
      .back-btn:hover {
        background: var(--primary-color, #ffc107);
        color: #121212;
      }
      .worksheet-outer {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 100%;
        margin-top: 1rem;
        border-radius: 12px;
        overflow: hidden;
      }
      .worksheet-container {
        position: relative;
        width: 100%;
        max-width: 1000px; /* Big enough for desktop */
      }
      .worksheet-img {
        width: 100%;
        height: auto;
        display: block;
        border-radius: 12px;
        box-shadow: 0 8px 30px rgba(0,0,0,0.4);
      }
      .hotspot-mask {
        position: absolute;
        background: rgba(0, 0, 0, 0.6);
        border: 2px dashed rgba(255, 255, 255, 0.4);
        border-radius: 8px;
        cursor: pointer;
        transition: all 0.2s ease;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-weight: bold;
        font-size: 0.9rem;
        text-align: center;
        padding: 5px;
      }
      .hotspot-mask:hover {
        background: rgba(255, 193, 7, 0.3);
        border-color: #ffc107;
      }
      .hotspot-mask.answered {
        background: rgba(0, 0, 0, 0.9);
        border-color: #4caf50;
        border-style: solid;
        color: white;
        font-size: 0.75rem;
        line-height: 1.2;
        padding: 4px;
        overflow-y: auto;
        cursor: default;
      }
      
      /* Overemne Guessing Input */
      .overemne-overlay {
        position: absolute;
        top: 2%;
        left: 35%;
        width: 60%;
        height: 10%;
        display: flex;
        align-items: center;
        justify-content: flex-end;
      }
      .overemne-btn {
        background: rgba(0,0,0,0.8);
        border: 2px dashed #ffc107;
        color: white;
        padding: 8px 16px;
        border-radius: 8px;
        cursor: pointer;
        font-weight: bold;
        transition: all 0.2s;
        box-shadow: 0 4px 10px rgba(0,0,0,0.5);
      }
      .overemne-btn:hover {
        background: #ffc107;
        color: #000;
      }
      .overemne-btn.answered {
        background: rgba(0, 0, 0, 0.9);
        border-color: #4caf50;
        border-style: solid;
        color: white;
        cursor: default;
      }

      /* Drawer Menu */
      .drawer-overlay {
        position: fixed;
        top: 0; left: 0; width: 100%; height: 100%;
        background: rgba(0,0,0,0.6);
        display: none;
        align-items: flex-end;
        z-index: 2000;
      }
      .drawer-overlay.active {
        display: flex;
      }
      .drawer-content {
        background: var(--bg-color, #1a1a2e);
        width: 100%;
        max-height: 55vh;
        overflow-y: auto;
        border-top-left-radius: 20px;
        border-top-right-radius: 20px;
        padding: 2rem;
        box-shadow: 0 -10px 40px rgba(0,0,0,0.7);
        animation: slideUp 0.3s ease-out;
        position: relative;
      }
      @keyframes slideUp {
        from { transform: translateY(100%); }
        to { transform: translateY(0); }
      }
      .drawer-title {
        font-size: 1.2rem;
        font-weight: 600;
        margin-bottom: 1.5rem;
        color: white;
      }
      .options-list {
        display: flex;
        flex-direction: column;
        gap: 0.8rem;
      }
      .option-item {
        background: rgba(255,255,255,0.05);
        border: 1px solid rgba(255,255,255,0.1);
        padding: 1rem;
        border-radius: 12px;
        cursor: pointer;
        transition: all 0.2s;
        color: white;
        font-size: 1rem;
      }
      .option-item:hover {
        background: rgba(255, 193, 7, 0.1);
        border-color: #ffc107;
      }
      .close-drawer {
        position: absolute;
        top: 1rem;
        right: 1.5rem;
        font-size: 1.5rem;
        color: white;
        cursor: pointer;
        background: none;
        border: none;
        opacity: 0.7;
      }
      .close-drawer:hover {
        opacity: 1;
      }

      /* Arcade section */
      .arcade-section {
        margin-top: 3rem;
        background: rgba(255, 255, 255, 0.03);
        border-radius: 16px;
        padding: 2rem;
        border: 1px solid rgba(255, 255, 255, 0.05);
      }
      .arcade-frame-container {
        display: flex;
        flex-direction: column;
        gap: 2rem;
        margin-top: 1.5rem;
      }
      .arcade-wrapper {
        border-radius: 12px;
        overflow: hidden;
        border: 2px solid rgba(255, 255, 255, 0.1);
        box-shadow: 0 8px 24px rgba(0,0,0,0.3);
      }
      .arcade-title {
        font-size: 1.2rem;
        font-weight: 700;
        margin-bottom: 0.5rem;
        color: white;
      }
      .arcade-iframe {
        width: 100%;
        height: 550px;
        border: none;
        display: block;
      }

      /* Final view nodes coordinates */
      .node-final {
        position: absolute;
        background: rgba(0, 0, 0, 0.6);
        border: 2px dashed rgba(255, 255, 255, 0.4);
        border-radius: 8px;
        cursor: pointer;
        padding: 0.3rem 0.5rem;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        color: white;
        transition: all 0.2s ease;
        text-align: center;
        overflow-y: auto;
      }
      .node-final:hover {
        background: rgba(255, 193, 7, 0.3);
        border-color: #ffc107;
      }
      .node-final.answered {
        background: rgba(0, 0, 0, 0.9);
        border: 2px solid #4caf50;
        color: white;
      }
      .node-final .label-title {
        font-size: 0.65rem;
        opacity: 0.7;
        text-transform: uppercase;
        margin-bottom: 2px;
        color: #ffc107;
      }
      .node-final .label-value {
        font-size: 0.75rem;
        font-weight: 700;
        color: white;
      }
      .node-final.answered .label-title {
        color: #4caf50;
      }
      .node-final.answered .label-value {
        color: white;
      }

      /* Master-ark / Finale Selects */
      .finale-select {
        position: absolute;
        background: rgba(0, 0, 0, 0.85);
        color: white;
        border: 2px solid rgba(255, 255, 255, 0.5);
        border-radius: 6px;
        padding: 4px;
        font-size: 0.85rem;
        cursor: pointer;
        width: 100%;
        height: 100%;
        outline: none;
        box-shadow: 0 4px 10px rgba(0,0,0,0.3);
      }
      .finale-select:focus {
        border-color: #ffc107;
      }
      .finale-select.correct {
        border-color: #4caf50;
        background: rgba(76, 175, 80, 0.2);
        color: #4caf50;
        font-weight: bold;
        pointer-events: none;
      }

      .final-overemne-overlay {
        position: absolute;
        top: 2%;
        left: 20%;
        width: 60%;
        height: 8%;
      }
      .final-overemne-select {
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        color: #ffc107;
        border: 2px dashed #ffc107;
        border-radius: 8px;
        font-size: 1rem;
        font-weight: bold;
        padding: 5px 10px;
        cursor: pointer;
        outline: none;
        text-align: center;
      }
      .final-overemne-select.correct {
        border-color: #4caf50;
        color: #4caf50;
        pointer-events: none;
      }

      .toast {
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: #333;
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.3s ease;
        z-index: 10000;
        font-weight: 500;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      }
      .toast.show {
        opacity: 1;
      }
      .toast.error {
        background: #d32f2f;
      }
    `,r.appendChild(p);const f=document.createElement("div");f.className="top-bar";const s=document.createElement("button");if(s.className="back-btn",s.textContent="← "+t("back"),s.onclick=()=>{x==="overview"?S("main"):x==="dashboard"?(x="overview",E()):(x="dashboard",E())},f.appendChild(s),r.appendChild(f),x==="overview")F(r);else if(x==="dashboard")A(r);else if(x.startsWith("module")&&x!=="module5"){const a=x.replace("module","mod");K(r,C.modules[a])}else x==="module5"?W(r):x==="faelles_tanker"&&P(r);D.appendChild(r)}function F(r){const p=document.createElement("h1");p.textContent=t("talemaader_title")||"Talemåder & mønstre",r.appendChild(p);const f=document.createElement("p");f.className="subtitle",f.textContent=t("talemaader_subtitle")||"Lær danske talemåder trin-for-trin og find de overordnede mønstre",r.appendChild(f);const s=document.createElement("div");s.className="talemaader-dashboard";const a=document.createElement("div");a.className="module-grid",Object.keys(z).forEach(l=>{const v=z[l],k=document.createElement("div");k.className="module-card",k.onclick=()=>{_=l,G(),x="dashboard",E()};const w=document.createElement("div");w.className="module-title",w.textContent=t(v.title),k.appendChild(w);const o=document.createElement("div");o.className="module-desc",o.textContent="Lær talemåder omkring "+t(v.finale.expectedOveremne),k.appendChild(o);const b=document.createElement("button");b.className="module-action-btn",b.textContent="Åbn pakke",k.appendChild(b),a.appendChild(k)});const u=document.createElement("div");u.className="module-card",u.style.borderColor="#10b981",u.onclick=()=>{x="faelles_tanker",E()},u.innerHTML=`<div class="module-title">${t("faelles_tanker_title")}</div><div class="module-desc">${t("faelles_tanker_subtitle")}</div><button class="module-action-btn" style="background:#10b981;color:white;">${t("mader_medicin_btn")}</button>`,a.appendChild(u);const n=document.createElement("div");n.className="module-card",n.style.borderColor="#3b82f6",n.style.background="linear-gradient(135deg, rgba(59, 130, 246, 0.12), rgba(14, 165, 233, 0.06))",n.innerHTML=`
      <div style="font-size: 1.8rem; margin-bottom: 0.5rem;">📄 🎓</div>
      <div class="module-title" style="color: #60a5fa;">Workshop: Livets gang med talemåder</div>
      <div class="module-desc" style="margin-bottom: 1.2rem; line-height: 1.4;">
        Printklart undervisningsmateriale (.docx) til DU3: Makker-arbejdsark med 20 talemåder, svarmuligheder, livssituationer og A/B rollespil.
      </div>
      <a href="${j}downloads/Workshop_Livets_Gang_Danske_Talemaader.docx" download="Workshop_Livets_Gang_Danske_Talemaader.docx" class="module-action-btn" style="background:#2563eb;color:white;text-align:center;text-decoration:none;display:block;padding:10px 14px;border-radius:8px;font-weight:bold;margin-top:auto;">
        <i class="fas fa-file-word"></i> Hent Word-dokument (.docx)
      </a>
    `,a.appendChild(n),s.appendChild(a),r.appendChild(s)}function A(r){const p=document.createElement("h1");p.textContent=t(C.title),r.appendChild(p);const f=document.createElement("p");f.className="subtitle",f.textContent='Gennemfør kapitlerne for at låse op for finalen ("Erfaringens Kredsløb").',r.appendChild(f);const s=document.createElement("div");s.className="talemaader-dashboard";const a=document.createElement("div");a.className="module-grid";const u=C.modules;Object.keys(u).forEach((o,b)=>{const y=u[o],c=document.createElement("div"),g=T[o];if(c.className="module-card"+(g?" completed":""),c.onclick=()=>{x=`module${b+1}`,E()},g){const e=document.createElement("div");e.className="completion-badge",e.textContent="✓",c.appendChild(e)}const i=document.createElement("h3");i.className="module-title",i.textContent=`Kapitel ${b+1}`,c.appendChild(i);const $=document.createElement("p");$.className="module-desc",$.textContent=t(y.desc),c.appendChild($);const m=document.createElement("button");m.className="module-action-btn",m.textContent=g?"Øv igen":"Start kapitel",c.appendChild(m),a.appendChild(c)});const n=document.createElement("div");n.className="module-card",n.style.borderColor="#10b981",n.onclick=()=>{x="faelles_tanker",E()},n.innerHTML=`<div class="module-title">${t("faelles_tanker_title")}</div><div class="module-desc">${t("faelles_tanker_subtitle")}</div><button class="module-action-btn" style="background:#10b981;color:white;">${t("mader_medicin_btn")}</button>`,a.appendChild(n);const l=document.createElement("div");if(l.className="module-card"+(H?"":" locked")+(T.mod5?" completed":""),l.onclick=()=>{H?(x="module5",E()):L("Du skal fuldføre kapitel 1-4 for at låse op for finalen!",!0)},T.mod5){const o=document.createElement("div");o.className="completion-badge",o.textContent="🏆",l.appendChild(o)}else if(!H){const o=document.createElement("div");o.className="lock-icon",o.textContent="🔒",l.appendChild(o)}const v=document.createElement("div");v.className="module-title",v.textContent="🏆 Finale: Erfaringens Kredsløb",l.appendChild(v);const k=document.createElement("div");k.className="module-desc",k.textContent="Saml alle emnerne og talemåderne i det store, overordnede kredsløb og gæt mønsteret.",l.appendChild(k);const w=document.createElement("button");if(w.className="module-action-btn",w.textContent=T.mod5?"Gennemført (Spil igen)":H?"Start finalen!":"Låst",l.appendChild(w),a.appendChild(l),s.appendChild(a),C.arcadeGames&&C.arcadeGames.length>0){const o=document.createElement("div");o.className="arcade-section";const b=document.createElement("h2");b.textContent="🕹️ Arcade Træningsrummet",b.style.marginBottom="0.5rem",o.appendChild(b);const y=document.createElement("p");y.className="subtitle",y.style.fontSize="0.95rem",y.textContent="Træn dine talemåder med interaktive onlinespil. Spillene åbner i en ny fane, så alle tegninger indlæses fejlfrit.",o.appendChild(y);const c=document.createElement("div");c.className="arcade-frame-container",c.style.display="grid",c.style.gridTemplateColumns="repeat(auto-fit, minmax(280px, 1fr))",c.style.gap="1.5rem",c.style.marginTop="1.5rem",C.arcadeGames.forEach(g=>{const i=document.createElement("div");i.className="arcade-wrapper",i.style.padding="2rem",i.style.background="rgba(255,255,255,0.03)",i.style.border="2px solid rgba(255,255,255,0.08)",i.style.borderRadius="16px",i.style.display="flex",i.style.flexDirection="column",i.style.alignItems="center",i.style.textAlign="center",i.style.transition="all 0.3s ease",i.onmouseenter=()=>{i.style.borderColor="#ffc107",i.style.transform="translateY(-3px)"},i.onmouseleave=()=>{i.style.borderColor="rgba(255,255,255,0.08)",i.style.transform="none"};const $=document.createElement("div");$.style.fontSize="3rem",$.style.marginBottom="1rem",$.textContent=g.icon||"🕹️",i.appendChild($);const m=document.createElement("h4");m.style.cssText="margin-bottom: 0.5rem; color: #fff; font-size: 1.1rem;",m.textContent=t(g.title),i.appendChild(m);const e=document.createElement("p");e.style.cssText="font-size: 0.9rem; color: #ccc; flex: 1;",e.textContent=t(g.desc)||t("Kan du matche de fine illustrationer med de rigtige danske talemåder?"),i.appendChild(e);const h=document.createElement("a");h.href=g.url,h.target="_blank",h.className="module-action-btn",h.textContent="Start spillet ➜",h.style.textDecoration="none",h.style.display="inline-block",i.appendChild(h),c.appendChild(i)}),o.appendChild(c),s.appendChild(o)}r.appendChild(s)}function K(r,p){const f=document.createElement("h1");f.textContent="Kapitel "+p.id.replace("mod",""),r.appendChild(f);const s=document.createElement("p");s.className="subtitle",s.textContent="Tryk på de stiplede områder på arket for at gætte talemåderne og overemnet.",r.appendChild(s);const a=document.createElement("div");a.className="worksheet-outer";const u=document.createElement("div");u.className="worksheet-container";const n=document.createElement("img");n.className="worksheet-img",n.src=`${j}images/talemaader/${p.image}`,u.appendChild(n);const l=JSON.parse(localStorage.getItem(`danskTalemaader_${_}_${p.id}`)||"{}");p.items.forEach(m=>{const e=document.createElement("div");e.className="hotspot-mask",e.style.left=`${m.coords.left}%`,e.style.top=`${m.coords.top}%`,e.style.width=`${m.coords.width}%`,e.style.height=`${m.coords.height}%`,l[m.id]?(e.classList.add("answered"),e.textContent=t(l[m.id])):(e.textContent="?",e.onclick=()=>i(m,e)),u.appendChild(e)});const v=l.overemne!==void 0,k=document.createElement("div");k.className="overemne-overlay";const w=document.createElement("button");w.className="overemne-btn"+(v?" answered":""),w.textContent=v?`Overemne: ${t(l.overemne)}`:t("Tryk for at gætte Overemnet"),v||(w.onclick=()=>{const m={id:"overemne",name:p.overemne,options:Object.values(C.modules).map(e=>e.overemne)};i(m,w,!0)}),k.appendChild(w),u.appendChild(k),a.appendChild(u),r.appendChild(a);const o=document.createElement("div");o.className="drawer-overlay";const b=document.createElement("div");b.className="drawer-content";const y=document.createElement("button");y.className="drawer-close",y.textContent="×",y.onclick=()=>o.classList.remove("active"),b.appendChild(y);const c=document.createElement("div");c.className="drawer-title",b.appendChild(c);const g=document.createElement("div");g.className="options-list",b.appendChild(g),o.appendChild(b),r.appendChild(o);function i(m,e,h=!1){if(h)c.textContent=t("Gæt Overemnet:");else{const d=C.id==="pkg2"||C.id==="pkg1";c.textContent=d?t("Hvad betyder denne talemåde?"):t("Hvilken talemåde passer her?")}g.innerHTML="",[...m.options].sort(()=>Math.random()-.5).forEach(d=>{const N=document.createElement("div");N.className="option-item",N.textContent=t(d),N.onclick=()=>{d===m.name?(o.classList.remove("active"),L("✓ Helt rigtigt!"),h?(l.overemne=d,e.textContent=`Overemne: ${t(d)}`,e.classList.add("answered"),e.onclick=null):(l[m.id]=d,e.textContent=t(d),e.classList.add("answered"),e.onclick=null),localStorage.setItem(`danskTalemaader_${_}_${p.id}`,JSON.stringify(l)),$()):L("❌ Prøv igen!",!0)},g.appendChild(N)}),o.classList.add("active")}function $(){const m=p.items.length;Object.keys(l).filter(O=>O!=="overemne").length===m&&l.overemne!==void 0&&(T[p.id]=!0,B(_,T),setTimeout(()=>{L("🏆 Kapitel gennemført! Flot klaret!"),x="dashboard",E()},1200))}}function W(r){const p=document.createElement("h1");p.textContent="🏆 Finale: Erfaringens Kredsløb",r.appendChild(p);const f=document.createElement("p");f.className="subtitle",f.textContent="Gæt de overordnede emner og talemåder for at samle mønsteret.",r.appendChild(f);const s=document.createElement("div");s.className="worksheet-outer";const a=document.createElement("div");a.className="worksheet-container";const u=document.createElement("img");u.className="worksheet-img",u.src=`${j}images/talemaader/${C.finale.image}`,a.appendChild(u);const n=JSON.parse(localStorage.getItem(`danskTalemaader_${_}_final`)||"{}"),l=C.finale.nodes;l.forEach(e=>{const h=n[`${e.id}_emne`]===e.correctEmne,O=n[`${e.id}_idiom`]===e.correctIdiom,d=document.createElement("div");d.className="node-final"+(h&&O?" answered":""),d.style.left=`${e.coords.left}%`,d.style.top=`${e.coords.top}%`,d.style.width=`${e.coords.width}%`,d.style.height=`${e.coords.height}%`,h&&O?d.innerHTML=`
          <div class="label-title">${e.correctEmne}</div>
          <div class="label-value">${e.correctIdiom}</div>
        `:(d.innerHTML=`
          <div class="label-title">${h?e.correctEmne:"Tryk for Emne"}</div>
          <div class="label-value">${O?e.correctIdiom:"Tryk for Talemåde"}</div>
        `,d.onclick=()=>i(e)),a.appendChild(d)});const v=n.overemne===C.finale.expectedOveremne,k=document.createElement("div");k.className="overemne-overlay",k.style.top="10%";const w=document.createElement("button");w.className="overemne-btn"+(v?" answered":""),w.textContent=v?`Overemne: ${t(C.finale.expectedOveremne)}`:t("Gæt Overemnet for kredsløbet"),v||(w.onclick=()=>{$()}),k.appendChild(w),a.appendChild(k),s.appendChild(a),r.appendChild(s);const o=document.createElement("div");o.className="drawer-overlay";const b=document.createElement("div");b.className="drawer-content";const y=document.createElement("button");y.className="drawer-close",y.textContent="×",y.onclick=()=>o.classList.remove("active"),b.appendChild(y);const c=document.createElement("div");c.className="drawer-title",b.appendChild(c);const g=document.createElement("div");g.className="options-list",b.appendChild(g),o.appendChild(b),r.appendChild(o);function i(e,h){n[`${e.id}_emne`]===e.correctEmne?(c.textContent=t("Hvilken talemåde passer til")+' "'+t(e.title)+'"?',g.innerHTML="",e.idiomOptions.forEach(d=>{const N=document.createElement("div");N.className="option-item",N.textContent=t(d),N.onclick=()=>{d===e.correctIdiom?(n[`${e.id}_idiom`]=d,localStorage.setItem(`danskTalemaader_${_}_final`,JSON.stringify(n)),L("✓ Talemåde korrekt!"),o.classList.remove("active"),E(),m()):L("❌ Forkert talemåde!",!0)},g.appendChild(N)})):(c.textContent=t("Hvilket emne passer til")+' "'+t(e.title)+'"?',g.innerHTML="",e.emneOptions.forEach(d=>{const N=document.createElement("div");N.className="option-item",N.textContent=t(d),N.onclick=()=>{d===e.correctEmne?(n[`${e.id}_emne`]=d,localStorage.setItem(`danskTalemaader_${_}_final`,JSON.stringify(n)),L("✓ Emne korrekt!"),o.classList.remove("active"),E()):L("❌ Forkert emne!",!0)},g.appendChild(N)})),o.classList.add("active")}function $(e){c.textContent=t("Gæt kredsløbets samlede mønster / overemne:"),g.innerHTML="",C.finale.overemneOptions.forEach(O=>{const d=document.createElement("div");d.className="option-item",d.textContent=t(O),d.onclick=()=>{O===C.finale.expectedOveremne?(n.overemne=O,localStorage.setItem(`danskTalemaader_${_}_final`,JSON.stringify(n)),L(t("✓ Helt rigtigt! Det samlede mønster er")+" "+t(C.finale.expectedOveremne)+"."),o.classList.remove("active"),E(),m()):L("❌ Forkert overemne!",!0)},g.appendChild(d)}),o.classList.add("active")}function m(){l.every(h=>n[`${h.id}_emne`]===h.correctEmne&&n[`${h.id}_idiom`]===h.correctIdiom)&&n.overemne===C.finale.expectedOveremne&&(T.mod5=!0,B(_,T),setTimeout(()=>{L("🏆 TILLYKKE! Du har gennemført hele mønsteret og mestret talemåderne!"),x="dashboard",E()},1200))}}E()}export{R as renderTalemaaderView};
