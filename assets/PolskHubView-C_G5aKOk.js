const m="polsk_sansning_da_support_v1";function u(){try{const r=localStorage.getItem(m);return r===null?!0:r==="true"}catch{return!0}}function f(r){try{localStorage.setItem(m,r?"true":"false")}catch{}}const k='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>',c='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',y='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',x='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',v='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',w='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',z='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="7" height="6" rx="1.5"/><rect x="14" y="4" width="7" height="6" rx="1.5"/><rect x="3" y="14" width="10" height="6" rx="1.5"/><rect x="16" y="14" width="5" height="6" rx="1.5"/></svg>',$='<svg width="20" height="14" viewBox="0 0 28 20" aria-hidden="true" style="border-radius:2px;display:block;"><rect width="28" height="20" fill="#c8102e"/><rect x="8" y="0" width="3.5" height="20" fill="#ffffff"/><rect x="0" y="8.25" width="28" height="3.5" fill="#ffffff"/></svg>',C='<svg width="20" height="14" viewBox="0 0 28 20" aria-hidden="true" style="border-radius:2px;display:block;border:1px solid rgba(255,255,255,0.2);"><rect width="28" height="10" fill="#ffffff"/><rect y="10" width="28" height="10" fill="#dc143c"/></svg>';function S(){if(document.getElementById("polsk-hub-styles"))return;const r=document.createElement("style");r.id="polsk-hub-styles",r.textContent=`
        .plh-wrap {
            max-width: 1020px;
            margin: 0 auto;
            padding: 1.1rem 1rem 3.5rem;
            color: #f1f5f9;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        }
        .plh-topbar {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 14px;
            padding: 0.7rem 1rem;
            margin-bottom: 1.35rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.65rem;
        }
        .plh-left {
            display: flex;
            align-items: center;
            gap: 0.65rem;
            flex-wrap: wrap;
        }
        .plh-btn-ghost {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.18);
            color: #cbd5e1;
            border-radius: 999px;
            padding: 0.42rem 0.9rem;
            font-size: 0.84rem;
            font-weight: 700;
            cursor: pointer;
            transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
        }
        .plh-btn-ghost:hover {
            background: #232d3b;
            border-color: rgba(203, 213, 225, 0.36);
            color: #ffffff;
        }
        .plh-dir-pill {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            padding: 0.36rem 0.8rem;
            border-radius: 999px;
            background: rgba(43, 110, 120, 0.22);
            border: 1px solid rgba(61, 139, 150, 0.5);
            color: #e2e8f0;
            font-size: 0.8rem;
            font-weight: 700;
        }
        .plh-support-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.2);
            color: #94a3b8;
            border-radius: 999px;
            padding: 0.4rem 0.85rem;
            font-size: 0.82rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.15s ease;
        }
        .plh-support-btn.is-on {
            background: rgba(43, 110, 120, 0.28);
            border-color: #3d8b96;
            color: #f1f5f9;
        }
        .plh-hero {
            background: linear-gradient(135deg, #151a21 0%, #1a2430 100%);
            border: 1px solid rgba(203, 213, 225, 0.15);
            border-radius: 18px;
            padding: 1.6rem 1.75rem;
            margin-bottom: 1.5rem;
        }
        .plh-kicker {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            font-size: 0.76rem;
            font-weight: 800;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            color: #fbbf24;
            margin-bottom: 0.5rem;
        }
        .plh-title {
            margin: 0 0 0.5rem;
            font-size: clamp(1.5rem, 3vw, 2.05rem);
            font-weight: 800;
            color: #f8fafc;
            letter-spacing: -0.02em;
        }
        .plh-sub {
            margin: 0;
            color: #cbd5e1;
            font-size: 0.98rem;
            line-height: 1.55;
            max-width: 72ch;
        }
        .plh-grid {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 1.1rem;
            margin-bottom: 1.2rem;
        }
        @media (max-width: 740px) {
            .plh-grid {
                grid-template-columns: 1fr;
            }
        }
        .plh-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 16px;
            padding: 1.35rem 1.4rem;
            display: flex;
            flex-direction: column;
            gap: 0.7rem;
            transition: border-color 0.18s ease, transform 0.18s ease, background 0.18s ease;
        }
        .plh-card.is-clickable {
            cursor: pointer;
        }
        .plh-card.is-clickable:hover {
            border-color: #3d8b96;
            background: #18202a;
            transform: translateY(-2px);
        }
        .plh-card-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.75rem;
        }
        .plh-icon-box {
            width: 42px;
            height: 42px;
            border-radius: 12px;
            background: rgba(43, 110, 120, 0.24);
            border: 1px solid rgba(61, 139, 150, 0.45);
            color: #5eead4;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
        }
        .plh-stat-pill {
            font-size: 0.75rem;
            font-weight: 700;
            color: #fbbf24;
            background: rgba(251, 191, 36, 0.12);
            border: 1px solid rgba(251, 191, 36, 0.3);
            padding: 0.24rem 0.65rem;
            border-radius: 999px;
        }
        .plh-card-title {
            margin: 0;
            font-size: 1.18rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .plh-card-desc {
            margin: 0;
            font-size: 0.91rem;
            color: #94a3b8;
            line-height: 1.5;
            flex: 1;
        }
        .plh-card-cta {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            color: #5eead4;
            font-size: 0.88rem;
            font-weight: 700;
            margin-top: 0.2rem;
        }
        .plh-stories-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 16px;
            padding: 1.35rem 1.4rem;
        }
        .plh-stories-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 0.8rem;
            margin-top: 1rem;
        }
        @media (max-width: 740px) {
            .plh-stories-grid {
                grid-template-columns: 1fr;
            }
        }
        .plh-story-btn {
            text-align: left;
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 12px;
            padding: 0.95rem 1rem;
            color: #f1f5f9;
            cursor: pointer;
            display: flex;
            flex-direction: column;
            gap: 0.35rem;
            transition: border-color 0.15s ease, background 0.15s ease, transform 0.15s ease;
        }
        .plh-story-btn:hover {
            border-color: #fbbf24;
            background: #202a37;
            transform: translateY(-1px);
        }
        .plh-story-level {
            font-size: 0.72rem;
            font-weight: 800;
            letter-spacing: 0.05em;
            text-transform: uppercase;
            color: #38bdf8;
        }
        .plh-story-name {
            font-size: 1rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .plh-story-sub {
            font-size: 0.82rem;
            color: #94a3b8;
            line-height: 1.4;
        }
    `,document.head.appendChild(r)}function B(r,s){S();let e=u();function h(){r.innerHTML="";const t=document.createElement("div");t.className="plh-wrap";const a=document.createElement("div");a.className="plh-topbar",a.innerHTML=`
            <div class="plh-left">
                <button type="button" class="plh-btn-ghost" id="plh-back">
                    ${k}<span>${e?"Tilbage til dansk-appen":"Powrót do wersji duńskiej"}</span>
                </button>
                <span class="plh-dir-pill" title="Dansk til polsk">
                    ${$}<span>→</span>${C}
                    <span>${e?"Dansk → polsk":"Duński → polski"}</span>
                </span>
            </div>
            <button type="button" class="plh-support-btn ${e?"is-on":""}" id="plh-support">
                ${y}<span>${e?"Dansk støtte: til":"Tylko po polsku"}</span>
            </button>
        `,a.querySelector("#plh-back").onclick=()=>s("main"),a.querySelector("#plh-support").onclick=()=>{e=!e,f(e),h()},t.appendChild(a);const p=document.createElement("section");p.className="plh-hero",p.innerHTML=`
            <h1 class="plh-title" style="margin-bottom:0;">${e?"Træn polsk gennem sansning og billeder":"Ucz się polskiego przez zmysły i obrazy"}</h1>
        `,t.appendChild(p);const i=document.createElement("section");i.className="plh-stories-card",i.style.marginBottom="1.2rem",i.innerHTML=`
            <div class="plh-card-head">
                <div style="display:flex;align-items:center;gap:0.75rem;">
                    <div class="plh-icon-box">${w}</div>
                    <div>
                        <h2 class="plh-card-title">${e?"Polske eventyr":"Polskie legendy"}</h2>
                        <p class="plh-card-desc" style="margin-top:0.15rem;">${e?"Læs klassiske polske sagn uden oversættelse med forklaringsbokse og grammatikøvelser.":"Czytaj polskie legendy bez tłumaczenia z objaśnieniami i ćwiczeniami gramatycznymi."}</p>
                    </div>
                </div>
            </div>
            <div class="plh-stories-grid">
                <button type="button" class="plh-story-btn" data-story="smok_wawelski">
                    <span class="plh-story-level">${e?"Begynder · A1–A2":"Poziom A1–A2"}</span>
                    <span class="plh-story-name">Smok Wawelski</span>
                    <span class="plh-story-sub">${e?"Dragen under Wawel-slottet i Kraków - 3 dele med akvarel-vrimlebilleder.":"Legenda o smoku spod Wawelu - 3 części z ilustracjami."}</span>
                </button>
                <button type="button" class="plh-story-btn" data-story="bazyliszek">
                    <span class="plh-story-level">${e?"Mellemniveau · B1–B2":"Poziom B1–B2"}</span>
                    <span class="plh-story-name">Bazyliszek</span>
                    <span class="plh-story-sub">${e?"Basilisken i Warszawas gamle bydel - spejl-scener og udvidet grammatik.":"Legenda o Bazyliszku ze Starego Miasta w Warszawie."}</span>
                </button>
                <button type="button" class="plh-story-btn" data-story="lech_czech_rus">
                    <span class="plh-story-level">${e?"Avanceret · B2–C1":"Poziom B2–C1"}</span>
                    <span class="plh-story-name">Lech, Czech i Rus</span>
                    <span class="plh-story-sub">${e?"De tre brødre og den hvide ørn i Gniezno - nuanceret polsk og syntaks.":"Legenda o trzech braciach i białym orle w Gnieźnie."}</span>
                </button>
            </div>
        `,i.querySelectorAll("[data-story]").forEach(g=>{g.onclick=()=>{const b=g.getAttribute("data-story");s("hc_andersen_eventyr",{subPath:b})}}),t.appendChild(i);const o=document.createElement("div");o.className="plh-grid";const l=document.createElement("div");l.className="plh-card is-clickable",l.innerHTML=`
            <div class="plh-card-head">
                <div class="plh-icon-box">${x}</div>
                <span class="plh-stat-pill">${e?"6 flader · 32 stationer · 160 opgaver":"6 obszarów · 32 stacje · 160 zadań"}</span>
            </div>
            <h2 class="plh-card-title">${e?"Grammatik og min sansning af verden - polsk":"Gramatyka i moje zmysły - polski"}</h2>
            <div class="plh-card-cta"><span>${e?"Åbn grammatikfladen":"Otwórz gramatykę"}</span>${c}</div>
        `,l.onclick=()=>s("polsk_grammatik_sansning"),o.appendChild(l);const d=document.createElement("div");d.className="plh-card is-clickable",d.innerHTML=`
            <div class="plh-card-head">
                <div class="plh-icon-box">${v}</div>
                <span class="plh-stat-pill">${e?"Trin 1–3 · 60 verber · Præfikser · WSJP":"Etap 1–3 · 60 słów · Przedrostki · WSJP"}</span>
            </div>
            <h2 class="plh-card-title">${e?"Ord og min sansning af verden - polsk":"Słowa i moje zmysły - polski"}</h2>
            <div class="plh-card-cta"><span>${e?"Åbn ordfladen":"Otwórz słowa i przedrostki"}</span>${c}</div>
        `,d.onclick=()=>s("polsk_ord_sansning"),o.appendChild(d);const n=document.createElement("div");n.className="plh-card is-clickable",n.style.gridColumn="1 / -1",n.innerHTML=`
            <div class="plh-card-head">
                <div class="plh-icon-box">${z}</div>
                <span class="plh-stat-pill">${e?"Intro · 6 brik-baner · Zoom ind & ud":"Wstęp · 6 tras · Zbliżenie części zdania"}</span>
            </div>
            <h2 class="plh-card-title">${e?"Ordstilling & sætningsbygning - polsk":"Szyk zdania i budowa zdań - polski"}</h2>
            <div class="plh-card-cta"><span>${e?"Åbn ordstillingsfladen":"Otwórz szyk zdania"}</span>${c}</div>
        `,n.onclick=()=>s("polsk_ordstilling"),o.appendChild(n),t.appendChild(o),r.appendChild(t)}h()}export{B as renderPolskHubView};
