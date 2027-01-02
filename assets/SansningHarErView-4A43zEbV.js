import{g as B}from"./translations-bundle-D79NwlJG.js";import{n as L,p as R}from"./index-3k8s5oVd.js";function D(N,M,x={}){N.innerHTML="",L(R());const f=document.createElement("div");f.className="view-container verber-harer-view";const q=document.createElement("style");q.textContent=`
        .verber-harer-view {
            max-width: 1120px;
            margin: 0 auto;
            padding: 1rem 1.15rem 4.5rem;
            color: #f8fafc;
            font-family: var(--vp-font-family, 'Outfit', sans-serif);
        }
        .vhe-top-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.1rem;
        }
        .vhe-back-btn {
            background: rgba(21, 6, 8, 0.88);
            border: 1.5px solid #6B1F26;
            color: #ffffff;
            padding: 0.5rem 1rem;
            border-radius: 10px;
            font-weight: 700;
            font-size: 0.88rem;
            cursor: pointer;
            transition: all 0.18s ease;
        }
        .vhe-back-btn:hover {
            border-color: #f87171;
        }
        .vhe-hero {
            text-align: center;
            margin-bottom: 1.4rem;
        }
        .vhe-hero h1 {
            font-size: 2.05rem;
            font-weight: 900;
            color: #ffffff !important;
            margin: 0.3rem 0 0.45rem;
        }
        .vhe-hero p {
            color: #fecaca;
            font-size: 0.98rem;
            max-width: 760px;
            margin: 0 auto;
            line-height: 1.5;
        }
        .vhe-tabs-nav {
            display: flex;
            gap: 0.55rem;
            flex-wrap: wrap;
            justify-content: center;
            margin-bottom: 1.5rem;
        }
        .vhe-tab-btn {
            background: rgba(24, 10, 13, 0.88);
            border: 1.5px solid #6B1F26;
            color: #fecaca;
            padding: 0.65rem 1.15rem;
            border-radius: 12px;
            font-weight: 800;
            font-size: 0.9rem;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .vhe-tab-btn.active {
            background: linear-gradient(135deg, #ef4444, #b91c1c);
            border-color: #fde68a;
            color: #ffffff;
            box-shadow: 0 6px 18px rgba(239, 68, 68, 0.35);
        }
        .vhe-card {
            background: rgba(15, 23, 42, 0.92);
            border: 1.5px solid rgba(248, 113, 113, 0.3);
            border-radius: 20px;
            padding: 1.35rem;
            margin-bottom: 1.35rem;
            box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
        }
        .vhe-opt-btn {
            background: rgba(30, 41, 59, 0.85);
            border: 1.5px solid rgba(148, 163, 184, 0.32);
            color: #f8fafc;
            padding: 0.68rem 1rem;
            border-radius: 11px;
            font-weight: 800;
            font-size: 0.9rem;
            cursor: pointer;
            transition: all 0.18s ease;
            text-align: left;
        }
        .vhe-opt-btn:hover:not(:disabled) {
            border-color: #fde68a;
        }
        .vhe-opt-btn.correct {
            background: rgba(22, 163, 74, 0.28);
            border-color: #4ade80;
            color: #ffffff;
        }
        .vhe-opt-btn.wrong {
            background: rgba(220, 38, 38, 0.28);
            border-color: #f87171;
            color: #fecaca;
        }
    `,f.appendChild(q);const k=document.createElement("div");k.className="vhe-top-bar";const E=document.createElement("button");E.className="vhe-back-btn",E.innerHTML="← Tilbage til Verber-oversigten",E.onclick=()=>M("verber_grammatik"),k.appendChild(E),f.appendChild(k);const w=document.createElement("div");w.className="vhe-hero",w.innerHTML=`
        <div style="display:inline-flex; align-items:center; gap:0.4rem; padding:0.28rem 0.85rem; border-radius:999px; background:rgba(56,189,248,0.16); border:1px solid rgba(56,189,248,0.45); color:#7dd3fc; font-size:0.76rem; font-weight:900; text-transform:uppercase;">
            Del 2 • Har eller Er i førnutid?
        </div>
        <h1>Har malet • Er malet • Et malet hus</h1>
        <p>
            Lær hvornår du bruger <strong>har</strong> (fokus på aktiviteten), <strong>er</strong> (ny tilstand eller nyt sted) og <strong>ordet foran</strong> (et malet hus).
        </p>
    `,f.appendChild(w);function T(r){const o=r===0,t=r===1,a=r===2;return`
            <svg viewBox="0 0 680 155" style="width:100%; height:auto; display:block; background:radial-gradient(circle at 50% 20%, rgba(30,41,59,0.92), rgba(9,13,26,0.98)); border-radius:14px; border:1px solid rgba(148,163,184,0.2);">
                <defs>
                    <filter id="heGlow" x="-25%" y="-25%" width="150%" height="150%">
                        <feGaussianBlur stdDeviation="4" result="blur"/>
                        <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                    </filter>
                </defs>
                <line x1="35" y1="128" x2="645" y2="128" stroke="#475569" stroke-width="2.5"/>

                <!-- TRIN 1: HAR (AKTIVITET) -->
                <g opacity="${o?"1":"0.25"}" style="cursor:pointer;" data-step-click="0">
                    <rect x="28" y="20" width="188" height="88" rx="12" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="${o?"3":"1.5"}" ${o?'filter="url(#heGlow)"':""}/>
                    <text x="122" y="42" fill="#38bdf8" font-size="10.5" font-weight="900" text-anchor="middle">1. HAR = AKTIVITET</text>
                    <line x1="52" y1="64" x2="192" y2="64" stroke="#38bdf8" stroke-width="${o?"6":"3"}" stroke-dasharray="10 5" stroke-linecap="round"/>
                    <text x="122" y="84" fill="#ffffff" font-size="9.5" font-weight="800" text-anchor="middle">Fokus på det, man gør</text>
                    <text x="122" y="99" fill="#7dd3fc" font-size="8.5" font-weight="700" text-anchor="middle">"har malet" • "har kørt i 2 timer"</text>
                </g>

                <path d="M 222 64 L 242 64" stroke="#64748b" stroke-width="2"/>

                <!-- TRIN 2: ER (NY TILSTAND / NYT STED) -->
                <g opacity="${t?"1":"0.25"}" style="cursor:pointer;" data-step-click="1">
                    <rect x="246" y="20" width="188" height="88" rx="12" fill="rgba(251,191,36,0.12)" stroke="#fbbf24" stroke-width="${t?"3":"1.5"}" ${t?'filter="url(#heGlow)"':""}/>
                    <text x="340" y="42" fill="#fbbf24" font-size="10.5" font-weight="900" text-anchor="middle">2. ER = NY TILSTAND / STED</text>
                    <line x1="340" y1="48" x2="340" y2="78" stroke="#fde68a" stroke-width="3"/>
                    <line x1="278" y1="64" x2="402" y2="64" stroke="#fbbf24" stroke-width="${t?"6":"3"}" stroke-linecap="round"/>
                    <text x="340" y="84" fill="#ffffff" font-size="9.5" font-weight="800" text-anchor="middle">Skift til ny tilstand eller nyt sted</text>
                    <text x="340" y="99" fill="#fde68a" font-size="8.5" font-weight="700" text-anchor="middle">"Huset er malet" • "Bussen er kørt"</text>
                </g>

                <path d="M 440 64 L 460 64" stroke="#64748b" stroke-width="2"/>

                <!-- TRIN 3: BESKRIVENDE ORD -->
                <g opacity="${a?"1":"0.25"}" style="cursor:pointer;" data-step-click="2">
                    <rect x="464" y="20" width="188" height="88" rx="12" fill="rgba(74,222,128,0.12)" stroke="#4ade80" stroke-width="${a?"3":"1.5"}" ${a?'filter="url(#heGlow)"':""}/>
                    <text x="558" y="42" fill="#4ade80" font-size="10.5" font-weight="900" text-anchor="middle">3. BESKRIVENDE ORD</text>
                    <circle cx="558" cy="63" r="10" fill="#4ade80"/>
                    <text x="558" y="84" fill="#ffffff" font-size="9.5" font-weight="800" text-anchor="middle">Står foran navneordet</text>
                    <text x="558" y="99" fill="#86efac" font-size="8.5" font-weight="700" text-anchor="middle">"Et malet hus" • "De malede huse"</text>
                </g>
            </svg>
        `}let y="lines";function H(r){const o="width:100%; height:auto; display:block; background:radial-gradient(circle at 50% 20%, rgba(30,41,59,0.92), rgba(9,13,26,0.98)); border-radius:14px; border:1px solid rgba(148,163,184,0.2);";return r===0?`
                <svg viewBox="0 0 420 124" style="${o}">
                    <line x1="20" y1="104" x2="400" y2="104" stroke="#334155" stroke-width="2"/>
                    <g transform="translate(75, 42)">
                        <circle cx="0" cy="12" r="14" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="2">
                            <animate attributeName="r" values="13;17;13" dur="1s" repeatCount="infinite"/>
                        </circle>
                        <circle cx="0" cy="12" r="8" fill="#38bdf8"/>
                        <path d="M -10 34 Q 0 24 10 34 L 10 60 L -10 60 Z" fill="#0284c7"/>
                        <text x="0" y="-8" fill="#38bdf8" font-size="9.5" font-weight="900" text-anchor="middle">PERSONEN GØR DET</text>
                    </g>
                    <path d="M 98 62 Q 185 44 268 62" fill="none" stroke="#38bdf8" stroke-width="4" stroke-dasharray="10 5">
                        <animate attributeName="stroke-dashoffset" from="30" to="0" dur="0.65s" repeatCount="infinite"/>
                    </path>
                    <path d="M 98 74 Q 185 90 268 74" fill="none" stroke="#7dd3fc" stroke-width="3" stroke-dasharray="8 5">
                        <animate attributeName="stroke-dashoffset" from="26" to="0" dur="0.75s" repeatCount="infinite"/>
                    </path>
                    <rect x="135" y="20" width="115" height="20" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="1.2"/>
                    <text x="192" y="33" fill="#38bdf8" font-size="9.5" font-weight="900" text-anchor="middle">HAR + AKTIVITET</text>
                    <g transform="translate(310, 44)">
                        <polygon points="-32,18 0,-6 32,18" fill="#475569" stroke="#94a3b8" stroke-width="1.5"/>
                        <rect x="-26" y="18" width="52" height="42" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
                        <text x="0" y="43" fill="#cbd5e1" font-size="9.5" font-weight="800" text-anchor="middle">Arbejdet står på</text>
                    </g>
                </svg>
            `:r===1?`
                <svg viewBox="0 0 420 124" style="${o}">
                    <line x1="20" y1="104" x2="400" y2="104" stroke="#334155" stroke-width="2"/>
                    <g transform="translate(80, 52)" opacity="0.45">
                        <rect x="-28" y="8" width="56" height="42" rx="6" fill="#1e293b" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>
                        <text x="0" y="33" fill="#94a3b8" font-size="9" font-weight="700" text-anchor="middle">Før</text>
                    </g>
                    <g transform="translate(205, 18)">
                        <rect x="-24" y="0" width="48" height="86" rx="6" fill="rgba(251, 191, 36, 0.2)" stroke="#fbbf24" stroke-width="3">
                            <animate attributeName="stroke-width" values="2.5;4.5;2.5" dur="1.2s" repeatCount="infinite"/>
                        </rect>
                        <text x="0" y="-5" fill="#fbbf24" font-size="9.5" font-weight="900" text-anchor="middle">SKIFT / OVERGANG</text>
                        <text x="0" y="46" fill="#fde68a" font-size="11" font-weight="900" text-anchor="middle">ER</text>
                    </g>
                    <path d="M 118 72 L 282 72" stroke="#fbbf24" stroke-width="4" stroke-dasharray="10 5">
                        <animate attributeName="stroke-dashoffset" from="30" to="0" dur="0.7s" repeatCount="infinite"/>
                    </path>
                    <polygon points="282,66 294,72 282,78" fill="#fbbf24"/>
                    <g transform="translate(335, 42)">
                        <polygon points="-32,18 0,-6 32,18" fill="#d97706" stroke="#fde68a" stroke-width="1.5"/>
                        <rect x="-26" y="18" width="52" height="44" fill="rgba(245, 158, 11, 0.3)" stroke="#fbbf24" stroke-width="2.5"/>
                        <text x="0" y="42" fill="#ffffff" font-size="9.5" font-weight="900" text-anchor="middle">NY TILSTAND!</text>
                    </g>
                </svg>
            `:`
                <svg viewBox="0 0 420 124" style="${o}">
                    <line x1="20" y1="104" x2="400" y2="104" stroke="#334155" stroke-width="2"/>
                    <g transform="translate(210, 38)">
                        <ellipse cx="0" cy="30" rx="88" ry="42" fill="rgba(74, 222, 128, 0.14)" stroke="#4ade80" stroke-width="2" stroke-dasharray="7 4">
                            <animate attributeName="stroke-dashoffset" from="22" to="0" dur="1.4s" repeatCount="infinite"/>
                        </ellipse>
                        <polygon points="-38,16 0,-10 38,16" fill="#16a34a" stroke="#86efac" stroke-width="2"/>
                        <rect x="-32" y="16" width="64" height="48" fill="#15803d" stroke="#4ade80" stroke-width="2.5"/>
                        <text x="0" y="38" fill="#ffffff" font-size="10.5" font-weight="900" text-anchor="middle">ET MALET HUS</text>
                        <text x="0" y="52" fill="#bbf7d0" font-size="8.5" font-weight="800" text-anchor="middle">(Beskrivende ord)</text>
                    </g>
                </svg>
            `}const S=[{id:"aha",label:"1. Overblik: Har eller Er?"},{id:"traening",label:"2. Øvelse 1: Vælg har eller er"},{id:"stadier",label:"3. Øvelse 2: De 3 trin"},{id:"builder",label:"4. Øvelse 3: Byg sætninger"}];let z=x&&x.subPath&&S.some(r=>r.id===x.subPath)?x.subPath:"aha";const v=document.createElement("div");v.className="vhe-tabs-nav",f.appendChild(v);const h=document.createElement("div");f.appendChild(h);function b(r){z=r;const o=B();x&&x.isEmbedded||history.pushState(null,"",`#/${o}/verber_har_er/${r}`),v.innerHTML="",S.forEach(t=>{const a=document.createElement("button");a.className=`vhe-tab-btn ${z===t.id?"active":""}`,a.textContent=t.label,a.onclick=()=>b(t.id),v.appendChild(a)}),h.innerHTML="",r==="aha"?p(h):r==="traening"?$(h):r==="stadier"?j(h):r==="builder"&&A(h)}function p(r){let o=0;const t=[{title:"Trin 1: HAR (Fokus på det, man laver)",color:"#38bdf8",ex1:"Malerne har malet huset.",ex2:"Jeg har kørt / gået i to timer.",desc:'Med HAR kigger vi på selve arbejdet eller aktiviteten. Ved "har gået / har kørt" handler det om, hvor længe eller hvor langt man har gået/kørt.'},{title:"Trin 2: ER (Ny tilstand eller nyt sted)",color:"#fbbf24",ex1:"Huset er malet.",ex2:"Jeg er kørt / gået hjem. (Bussen er kørt)",desc:'Med ER er der sket en forandring: Huset er færdigmalet, eller personen/bussen er flyttet fra ét sted til et andet ("er gået hjem / er rejst").'},{title:"Trin 3: FORAN ORDET (Beskriver tingen)",color:"#4ade80",ex1:"Et malet hus (Det malede hus / De malede huse).",ex2:"En lukket dør.",desc:'Når ordet står foran "hus" eller "dør", beskriver det tingen. Husk -e i bestemt form og flertal ("det malede hus").'}],a=document.createElement("div");r.appendChild(a);function c(){const i=t[o];a.innerHTML=`
                <div class="vhe-card">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.8rem;">
                        <span style="font-size:0.76rem; font-weight:900; color:#fde68a; text-transform:uppercase;">Klik på de 3 trin herunder:</span>
                        <div style="display:flex; gap:0.45rem; flex-wrap:wrap; align-items:center;">
                            <button class="vhe-back-btn" id="vhe-toggle-vmode" style="border-color:#fde68a; color:#fde68a; background:rgba(30,41,59,0.95);">
                                ${y==="scenes"?"📐 Vis linjer":"🎬 Vis animation"}
                            </button>
                            <button class="vhe-back-btn" data-step-click="0" style="border-color:${o===0?"#38bdf8":"#475569"};">1. Har (Aktivitet)</button>
                            <button class="vhe-back-btn" data-step-click="1" style="border-color:${o===1?"#fbbf24":"#475569"};">2. Er (Ny tilstand / sted)</button>
                            <button class="vhe-back-btn" data-step-click="2" style="border-color:${o===2?"#4ade80":"#475569"};">3. Foran ordet</button>
                        </div>
                    </div>

                    ${y==="scenes"?H(o):T(o)}

                    <div style="margin-top:0.95rem; background:rgba(30,41,59,0.88); border-left:4px solid ${i.color}; border-radius:12px; padding:1rem 1.2rem;">
                        <h3 style="margin:0 0 0.45rem; font-size:1.18rem; color:${i.color}; font-weight:900;">${i.title}</h3>
                        <div style="display:flex; gap:0.65rem; flex-wrap:wrap; margin-bottom:0.55rem;">
                            <span style="background:rgba(15,23,42,0.9); border:1px solid ${i.color}; padding:0.35rem 0.75rem; border-radius:8px; font-weight:800;">"${i.ex1}"</span>
                            <span style="background:rgba(15,23,42,0.9); border:1px solid ${i.color}; padding:0.35rem 0.75rem; border-radius:8px; font-weight:800;">"${i.ex2}"</span>
                        </div>
                        <div style="font-size:0.92rem; color:#e2e8f0; line-height:1.5;">${i.desc}</div>
                    </div>
                </div>

                <!-- SKEMA: BEVÆGELSESVERBER MED BÅDE HAR OG ER -->
                <div class="vhe-card" style="margin-bottom:0;">
                    <span style="font-size:0.75rem; font-weight:900; color:#38bdf8; text-transform:uppercase;">Overblik • Samme verbum med HAR og ER</span>
                    <h2 style="margin:0.2rem 0 0.9rem; font-size:1.3rem; font-weight:900;">Hvornår siger man "har gået" og "er gået"?</h2>
                    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(310px, 1fr)); gap:0.9rem;">
                        <div style="background:rgba(56,189,248,0.1); border:1.5px solid #38bdf8; border-radius:14px; padding:1rem;">
                            <div style="font-size:0.78rem; font-weight:900; color:#38bdf8;">HAR = Fokus på selve aktiviteten</div>
                            <ul style="margin:0.5rem 0 0; padding-left:1.15rem; color:#f8fafc; line-height:1.65; font-size:0.92rem;">
                                <li>"Jeg <strong>har gået</strong> 10.000 skridt i dag."</li>
                                <li>"Vi <strong>har kørt</strong> rundt i to timer."</li>
                                <li>"Malerne <strong>har malet</strong> hele dagen."</li>
                                <li>"Bageren <strong>har bagt</strong> boller."</li>
                            </ul>
                        </div>
                        <div style="background:rgba(251,191,36,0.1); border:1.5px solid #fbbf24; border-radius:14px; padding:1rem;">
                            <div style="font-size:0.78rem; font-weight:900; color:#fbbf24;">ER = Ny tilstand eller nyt sted</div>
                            <ul style="margin:0.5rem 0 0; padding-left:1.15rem; color:#f8fafc; line-height:1.65; font-size:0.92rem;">
                                <li>"Jeg <strong>er gået</strong> hjem fra arbejde."</li>
                                <li>"Bussen <strong>er kørt</strong> (den er væk!)."</li>
                                <li>"Huset <strong>er malet</strong> (nu er det færdigt)."</li>
                                <li>"Bollerne <strong>er bagt</strong> (de er klar nu)."</li>
                            </ul>
                        </div>
                    </div>
                </div>
            `;const l=a.querySelector("#vhe-toggle-vmode");l&&(l.onclick=()=>{y=y==="lines"?"scenes":"lines",c()}),a.querySelectorAll("[data-step-click]").forEach(m=>{m.onclick=()=>{o=Number(m.dataset.stepClick),c()}})}c()}function $(r){const o=[{sent:"1. Malerne arbejder stadig: De ___ på huset siden kl. 7 i morges.",opts:["har malet (Fokus på arbejdet)","er malet (Ny tilstand)"],correct:0,step:0,why:"Det handler om malernes arbejde = HAR malet."},{sent:"2. Se hvor flot huset er nu! Hele huset ___ endelig.",opts:["har malet","er malet (Færdig / ny tilstand)"],correct:1,step:1,why:"Huset er færdigt nu (ny tilstand) = ER malet."},{sent:"3. Mine ben er trætte, fordi jeg ___ i skoven i tre timer.",opts:["har gået (Aktivitet / hvor længe)","er gået (Nyt sted)"],correct:0,step:0,why:'"I tre timer" handler om selve gåturen = HAR gået.'},{sent:"4. Chefen er ikke på sit kontor mere. Han ___ hjem.",opts:["har gået","er gået (Flyttet til et nyt sted)"],correct:1,step:1,why:"Han har skiftet sted (fra kontoret og hjem) = ER gået."},{sent:"5. Vi ___ i bil i mange timer på vores ferie.",opts:["har kørt (Selve kørslen)","er kørt"],correct:0,step:0,why:"Det handler om selve kørslen i mange timer = HAR kørt."},{sent:"6. Øv, vi kom 2 minutter for sent! Bussen ___.",opts:["har kørt","er kørt (Bussen er væk nu)"],correct:1,step:1,why:"Bussen er kørt væk fra stoppestedet = ER kørt."}];let t=0;const a={},c=document.createElement("div");r.appendChild(c);function i(){c.innerHTML=`
                <div class="vhe-card">
                    <div style="font-size:0.75rem; font-weight:900; color:#fde68a; text-transform:uppercase; margin-bottom:0.4rem;">
                        Live-Diagram • Se om opgaven aktiverer MOTOREN (har) eller DØREN (er):
                    </div>
                    ${T(t)}
                </div>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(460px, 1fr)); gap:1rem;">
                    ${o.map((l,m)=>{const u=a[m];return`
                            <div class="vhe-card" style="margin-bottom:0;">
                                <div style="font-size:1.08rem; font-weight:900; color:#ffffff; margin-bottom:0.75rem;">${l.sent}</div>
                                <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.55rem;">
                                    ${l.opts.map((g,e)=>{let s="vhe-opt-btn";return u!==void 0&&(e===l.correct?s+=" correct":u===e&&(s+=" wrong")),`<button class="${s}" data-ti="${m}" data-to="${e}">${g}</button>`}).join("")}
                                </div>
                                ${u!==void 0?`<div style="margin-top:0.65rem; font-size:0.85rem; color:#cbd5e1;">${l.why}</div>`:""}
                            </div>
                        `}).join("")}
                </div>
            `,c.querySelectorAll("[data-ti]").forEach(l=>{l.onclick=()=>{const m=Number(l.dataset.ti);a[m]=Number(l.dataset.to),t=o[m].step,i()}})}i()}function j(r){const o=[{theme:"1. Malerne & huset",s0:"Malerne har malet huset.",s1:"Huset er malet.",s2:"Et malet hus (Det malede hus)."},{theme:"2. Bageren & brødet",s0:"Bageren har bagt brødet.",s1:"Brødet er bagt.",s2:"Et nybagt brød (Det nybagte brød)."},{theme:"3. Viceværten & døren",s0:"Viceværten har låst døren.",s1:"Døren er låst.",s2:"En låst dør (Den låste dør)."},{theme:"4. Mekanikeren & bilen",s0:"Mekanikeren har repareret bilen.",s1:"Bilen er repareret.",s2:"En repareret bil (Den reparerede bil)."}];let t=0;const a=document.createElement("div");r.appendChild(a);function c(){a.innerHTML=`
                <div class="vhe-card">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.75rem;">
                        <span style="font-size:0.76rem; font-weight:900; color:#fde68a; text-transform:uppercase;">Klik mellem Trin 1, 2 og 3 for at se forskellen:</span>
                        <div style="display:flex; gap:0.45rem;">
                            <button class="vhe-back-btn" data-st="0" style="border-color:${t===0?"#38bdf8":"#475569"};">1. Har (Aktivitet)</button>
                            <button class="vhe-back-btn" data-st="1" style="border-color:${t===1?"#fbbf24":"#475569"};">2. Er (Ny tilstand)</button>
                            <button class="vhe-back-btn" data-st="2" style="border-color:${t===2?"#4ade80":"#475569"};">3. Beskrivende ord</button>
                        </div>
                    </div>
                    ${T(t)}
                </div>

                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(460px, 1fr)); gap:1rem;">
                    ${o.map(i=>`
                        <div class="vhe-card" style="margin-bottom:0;">
                            <div style="font-weight:900; color:#fde68a; margin-bottom:0.65rem;">${i.theme}</div>
                            <div style="display:flex; flex-direction:column; gap:0.5rem;">
                                <div style="padding:0.65rem 0.9rem; border-radius:10px; background:${t===0?"rgba(56,189,248,0.18)":"rgba(15,23,42,0.6)"}; border:1.5px solid ${t===0?"#38bdf8":"rgba(148,163,184,0.2)"};">
                                    <span style="font-size:0.7rem; font-weight:900; color:#38bdf8;">1. HAR (AKTIVITET):</span>
                                    <div style="font-size:1rem; font-weight:800; color:#ffffff;">"${i.s0}"</div>
                                </div>
                                <div style="padding:0.65rem 0.9rem; border-radius:10px; background:${t===1?"rgba(251,191,36,0.18)":"rgba(15,23,42,0.6)"}; border:1.5px solid ${t===1?"#fbbf24":"rgba(148,163,184,0.2)"};">
                                    <span style="font-size:0.7rem; font-weight:900; color:#fbbf24;">2. ER (NY TILSTAND):</span>
                                    <div style="font-size:1rem; font-weight:800; color:#ffffff;">"${i.s1}"</div>
                                </div>
                                <div style="padding:0.65rem 0.9rem; border-radius:10px; background:${t===2?"rgba(74,222,128,0.18)":"rgba(15,23,42,0.6)"}; border:1.5px solid ${t===2?"#4ade80":"rgba(148,163,184,0.2)"};">
                                    <span style="font-size:0.7rem; font-weight:900; color:#4ade80;">3. BESKRIVENDE ORD:</span>
                                    <div style="font-size:1rem; font-weight:800; color:#ffffff;">"${i.s2}"</div>
                                </div>
                            </div>
                        </div>
                    `).join("")}
                </div>
            `,a.querySelectorAll("[data-st], [data-step-click]").forEach(i=>{i.onclick=()=>{t=Number(i.dataset.st??i.dataset.stepClick),c()}})}c()}function A(r){const o=[{hint:"1. Byg sætningen med HAR (hvad malerne har lavet):",correct:["Malerne","har","malet","huset"]},{hint:"2. Byg sætningen med ER (huset er færdigt nu):",correct:["Huset","er","malet","nu"]},{hint:'3. Sæt ordet ind FORAN "hus":',correct:["Et","malet","hus"]},{hint:"4. Byg sætningen om at tage hjem (nyt sted = er):",correct:["Jeg","er","kørt","hjem"]}],t=document.createElement("div");r.appendChild(t),o.forEach(a=>{const c=document.createElement("div");c.className="vhe-card";const i=[...a.correct].sort(()=>Math.random()-.5);let l=[];function m(){const u=l.length===a.correct.length&&l.every((g,e)=>g===a.correct[e]);c.innerHTML=`
                    <div style="font-weight:900; color:#fde68a; margin-bottom:0.6rem;">${a.hint}</div>
                    <div style="min-height:48px; background:rgba(15,23,42,0.85); border:1.5px dashed ${u?"#4ade80":"#64748b"}; border-radius:12px; padding:0.65rem; display:flex; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.75rem;">
                        ${l.map((g,e)=>`<button class="vhe-opt-btn" data-rm="${e}" style="padding:0.4rem 0.8rem;">${g}</button>`).join("")}
                    </div>
                    <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                        ${i.map((g,e)=>{const s=l.includes(g);return`<button class="vhe-opt-btn" data-add="${e}" ${s?'disabled style="opacity:0.3;"':'style="padding:0.45rem 0.85rem;"'}>${g}</button>`}).join("")}
                    </div>
                    ${u?`<div style="margin-top:0.65rem; color:#4ade80; font-weight:900;">✓ Perfekt: "${a.correct.join(" ")}"</div>`:""}
                `,c.querySelectorAll("[data-add]").forEach(g=>{g.onclick=()=>{l.push(i[Number(g.dataset.add)]),m()}}),c.querySelectorAll("[data-rm]").forEach(g=>{g.onclick=()=>{l.splice(Number(g.dataset.rm),1),m()}})}m(),t.appendChild(c)})}b(z),N.appendChild(f)}function K(N,M,x={}){N.innerHTML="",L(R());const f=document.createElement("div");f.className="view-container sansning-station-view";let q="cykel",k=!1;const E=[{key:"cykel",title:"Cyklisten (I skoven vs. På arbejde)",icon:"🚴",left:{x:35,y:65,word:"har cyklet",sent:"Hun har cyklet i skoven i 2 timer.",exp:"Motoren i benene kørte rundt i cirkler. Ren fysisk aktivitet uden skift fra A til B."},right:{x:35,y:65,word:"er cyklet",sent:"Hun er cyklet på arbejde.",exp:"Hun krydsede bygrænsen og flyttede sin fysiske position fra hjemmet til kontoret."},aha:"Cyklet rundt på stien = HAR (motoren kører). Cyklet hen til et nyt sted = ER (skift af sted)."},{key:"maler",title:"Malerne og huset",icon:"🎨",left:{x:75,y:35,word:"har malet",sent:"Malerne har malet facaden i dag.",exp:"Fokus på håndværkerne og deres arbejde med pensler og malerspande."},right:{x:75,y:35,word:"er malet",sent:"Huset er malet nu.",exp:"Arbejdet er fuldført, og huset står i en ny, flot tilstand."},aha:"Handlingen der udføres = HAR malet. Den nye egenskab ved tingen = ER malet."},{key:"tog",title:"Toget ved stationen",icon:"🚆",left:{x:52,y:50,word:"har kørt",sent:"Toget har kørt 120 km/t.",exp:"Fokus på togets motorkraft og fart igennem landskabet."},right:{x:52,y:50,word:"er kørt",sent:"Toget er kørt fra perronen.",exp:"Perronen er nu tom! Toget har forladt stedet og er ikke længere til stede."},aha:"Har kørt stærkt = motoren. Er kørt = toget er væk fra perronen."},{key:"kage",title:"Bageriet og kagen",icon:"🥐",left:{x:20,y:40,word:"har bagt",sent:"Bageren har bagt kanelsnegle i morges.",exp:"Mennesket der æltede dejen og arbejdede ved den varme ovn."},right:{x:20,y:40,word:"er bagt",sent:"Kagen er bagt og klar til kaffen.",exp:"Kagen er færdig forvandlet og står som et sprødt resultat."},aha:"Bageren HAR bagt (aktivitet) -> Kagen ER bagt (tilstand/resultat)."},{key:"blomst",title:"Blomsterne i krukken",icon:"🌸",left:{x:82,y:65,word:"har vandet",sent:"Gartneren har vandet blomsterne.",exp:"Den aktive pleje og handling udført af gartneren."},right:{x:82,y:65,word:"er sprunget ud",sent:"Blomsterne er sprunget ud i fuldt flor.",exp:"Blomsterne gennemgik den biologiske forvandling til en ny tilstand."},aha:"Aktiv handling (har vandet) vs. biologisk tilstandsændring (er sprunget ud)."}],w=[{prompt:"Mads er ikke på kontoret længere. Han ... gået hjem.",options:["har","er"],correct:"er",expl:"Han har flyttet sig fra kontoret til hjemmet - et stedskift."},{prompt:"Vi trænede i fitness i dag. Vi ... svømmet 1000 meter.",options:["har","er"],correct:"har",expl:"Svømning frem og tilbage i bassinet er en ren fysisk aktivitet."},{prompt:"Maden dufter fantastisk! Mor ... lavet lasagne.",options:["har","er"],correct:"har",expl:"Mor er motoren, der udførte madlavningen."},{prompt:"Vinteren er slut, og sneen på plænen ... smeltet.",options:["har","er"],correct:"er",expl:"Sneen gennemgik en forvandling fra fast form til vand - tilstandsændring!"}],T=document.createElement("style");T.textContent=`
        /* Skjul vrimlebillede på abstrakt station */
        .contrast-split-stage, .split-stage, .stage-split-wrapper, .vrimmel-split-stage { display: none !important; }

        .sansning-station-view {
            max-width: 1200px;
            margin: 0 auto;
            padding: 1rem 1.25rem 5rem;
            color: #f8fafc;
            font-family: var(--vp-font-family, 'Outfit', sans-serif);
        }

        .ss-top-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.2rem;
            flex-wrap: wrap;
            gap: 0.75rem;
        }

        .ss-back-btn {
            background: rgba(15, 23, 42, 0.85);
            border: 1.5px solid rgba(148, 163, 184, 0.25);
            color: #f8fafc;
            padding: 0.55rem 1.1rem;
            border-radius: 12px;
            font-weight: 700;
            font-size: 0.9rem;
            cursor: pointer;
            transition: all 0.2s ease;
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
        }
        .ss-back-btn:hover {
            border-color: #10b981;
            background: rgba(30, 41, 59, 0.9);
            transform: translateX(-2px);
        }

        .ss-station-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            background: rgba(16, 185, 129, 0.15);
            border: 1px solid rgba(16, 185, 129, 0.45);
            border-radius: 999px;
            padding: 0.35rem 0.85rem;
            font-size: 0.8rem;
            font-weight: 800;
            color: #6ee7b7;
            text-transform: uppercase;
            letter-spacing: 0.05em;
        }

        .ss-hero {
            text-align: center;
            margin-bottom: 1.5rem;
        }
        .ss-hero h1 {
            font-size: 2.2rem;
            font-weight: 900;
            margin: 0 0 0.4rem;
            letter-spacing: -0.02em;
            background: linear-gradient(135deg, #10b981 20%, #ffffff 60%, #38bdf8 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .ss-hero p {
            color: #cbd5e1;
            font-size: 1.02rem;
            max-width: 820px;
            margin: 0 auto;
            line-height: 1.5;
        }

        .ss-tabs-nav {
            display: flex;
            justify-content: center;
            flex-wrap: wrap;
            gap: 0.6rem;
            margin-bottom: 1.8rem;
            background: rgba(15, 23, 42, 0.8);
            border: 1.5px solid rgba(148, 163, 184, 0.22);
            padding: 0.45rem;
            border-radius: 16px;
        }
        .ss-tab-btn {
            background: transparent;
            border: none;
            color: #94a3b8;
            padding: 0.6rem 1.15rem;
            border-radius: 12px;
            font-size: 0.88rem;
            font-weight: 800;
            cursor: pointer;
            transition: all 0.2s ease;
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
        }
        .ss-tab-btn:hover {
            color: #ffffff;
            background: rgba(255, 255, 255, 0.06);
        }
        .ss-tab-btn.active {
            background: linear-gradient(135deg, #059669, #047857);
            color: #ffffff;
            box-shadow: 0 0 16px rgba(16, 185, 129, 0.4);
        }

        .ss-tab-panel {
            display: none;
            animation: fadeIn 0.25s ease;
        }
        .ss-tab-panel.active {
            display: block;
        }

        /* Diktomisk Split-Stage */
        .contrast-canvas-card {
            background: linear-gradient(180deg, rgba(15, 23, 42, 0.95), rgba(9, 14, 28, 0.98));
            border: 1.5px solid rgba(16, 185, 129, 0.35);
            border-radius: 20px;
            overflow: hidden;
            box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5);
            margin-bottom: 1.5rem;
        }
        .contrast-control-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 0.75rem 1.25rem;
            background: rgba(15, 23, 42, 0.9);
            border-bottom: 1px solid rgba(148, 163, 184, 0.18);
            flex-wrap: wrap;
            gap: 0.75rem;
        }
        .contrast-instruction {
            color: #cbd5e1;
            font-size: 0.88rem;
            display: flex;
            align-items: center;
            gap: 0.45rem;
        }
        .pure-toggle-btn {
            background: rgba(30, 41, 59, 0.85);
            border: 1px solid rgba(148, 163, 184, 0.25);
            color: #cbd5e1;
            padding: 0.4rem 0.85rem;
            border-radius: 10px;
            font-size: 0.8rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.18s ease;
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
        }
        .pure-toggle-btn:hover {
            border-color: #10b981;
            color: #ffffff;
        }
        .pure-toggle-btn.active {
            background: rgba(16, 185, 129, 0.3);
            border-color: #10b981;
            color: #6ee7b7;
        }

        .contrast-split-stage {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 2px;
            background: #090d16;
            position: relative;
        }
        @media (max-width: 820px) {
            .contrast-split-stage {
                grid-template-columns: 1fr;
            }
        }

        .stage-half {
            position: relative;
            overflow: hidden;
            background: #090d16;
            line-height: 0;
        }
        .stage-half-header {
            position: absolute;
            top: 12px;
            left: 12px;
            z-index: 10;
            background: rgba(15, 23, 42, 0.9);
            backdrop-filter: blur(8px);
            padding: 0.4rem 0.9rem;
            border-radius: 20px;
            font-size: 0.82rem;
            font-weight: 800;
            letter-spacing: 0.04em;
            pointer-events: none;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
            line-height: 1.4;
        }
        .stage-half-header.warm {
            color: #fed7aa;
            border: 1.5px solid rgba(251, 146, 60, 0.6);
            background: rgba(154, 52, 18, 0.85);
        }
        .stage-half-header.cool {
            color: #7dd3fc;
            border: 1.5px solid rgba(56, 189, 248, 0.6);
            background: rgba(12, 74, 110, 0.85);
        }

        .stage-half img,
        .stage-half-img,
        .stage-half svg {
            width: 100%;
            height: auto;
            display: block;
            filter: brightness(0.98);
        }

        .ss-hotspot {
            position: absolute;
            transform: translate(-50%, -50%);
            width: 38px;
            height: 38px;
            border-radius: 50%;
            border: 2px solid #ffffff;
            color: #ffffff;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.1rem;
            cursor: pointer;
            box-shadow: 0 4px 14px rgba(0, 0, 0, 0.5);
            transition: all 0.22s cubic-bezier(0.34, 1.56, 0.64, 1);
            z-index: 5;
        }
        .stage-half.left-half .ss-hotspot { background: #ea580c; }
        .stage-half.right-half .ss-hotspot { background: #0284c7; }

        .ss-hotspot:hover {
            transform: translate(-50%, -50%) scale(1.22);
            box-shadow: 0 0 20px rgba(255, 255, 255, 0.8);
            z-index: 8;
        }
        .ss-hotspot.active {
            background: #10b981 !important;
            border-color: #ffffff !important;
            transform: translate(-50%, -50%) scale(1.3);
            box-shadow: 0 0 24px rgba(16, 185, 129, 0.95);
            z-index: 10;
        }
        .ss-hotspot.partner-active {
            border-color: #fde68a !important;
            transform: translate(-50%, -50%) scale(1.22);
            animation: pulsePartner 1.5s infinite ease-in-out;
            z-index: 9;
        }
        .stage-half.left-half .ss-hotspot.partner-active {
            background: #fb923c !important;
            box-shadow: 0 0 20px rgba(251, 146, 60, 0.9);
        }
        .stage-half.right-half .ss-hotspot.partner-active {
            background: #38bdf8 !important;
            box-shadow: 0 0 20px rgba(56, 189, 248, 0.9);
        }

        .pure-mode .ss-hotspot {
            display: none !important;
        }

        .ss-hotspots-strip {
            display: flex;
            gap: 0.5rem;
            overflow-x: auto;
            padding: 0.75rem 1.25rem;
            background: rgba(15, 23, 42, 0.8);
            border-top: 1px solid rgba(148, 163, 184, 0.15);
        }
        .ss-strip-btn {
            flex-shrink: 0;
            background: rgba(30, 41, 59, 0.7);
            border: 1px solid rgba(148, 163, 184, 0.25);
            border-radius: 10px;
            padding: 0.45rem 0.85rem;
            color: #cbd5e1;
            font-size: 0.82rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.18s ease;
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
        }
        .ss-strip-btn:hover {
            border-color: #10b981;
            color: #ffffff;
        }
        .ss-strip-btn.active {
            background: rgba(16, 185, 129, 0.35);
            border-color: #10b981;
            color: #ffffff;
            box-shadow: 0 0 12px rgba(16, 185, 129, 0.3);
        }

        .adj-detail-card {
            background: linear-gradient(145deg, rgba(30, 41, 59, 0.95), rgba(15, 23, 42, 0.98));
            border-radius: 20px;
            border: 1.5px solid rgba(16, 185, 129, 0.4);
            padding: 1.5rem 1.6rem;
            margin-top: 1.5rem;
            box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
            display: flex;
            flex-direction: column;
            gap: 1.1rem;
        }
        .adj-detail-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 0.8rem;
            border-bottom: 1px solid rgba(148, 163, 184, 0.18);
            padding-bottom: 0.8rem;
        }
        .adj-title-group {
            display: flex;
            align-items: center;
            gap: 0.6rem;
            flex-wrap: wrap;
        }
        .adj-main-word {
            font-size: 1.5rem;
            font-weight: 900;
            color: #ffffff;
        }
        .adj-modpol-pill {
            background: rgba(15, 23, 42, 0.85);
            border: 1.5px solid rgba(16, 185, 129, 0.5);
            color: #6ee7b7;
            padding: 0.4rem 0.9rem;
            border-radius: 999px;
            font-size: 0.84rem;
            font-weight: 800;
            cursor: pointer;
            transition: all 0.2s ease;
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
        }
        .adj-modpol-pill:hover {
            background: rgba(16, 185, 129, 0.2);
            border-color: #34d399;
            color: #ffffff;
            transform: scale(1.04);
        }

        .adj-congruence-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1.15rem;
        }
        @media (max-width: 768px) {
            .adj-congruence-grid { grid-template-columns: 1fr; }
        }

        .ss-contrast-box {
            border-radius: 14px;
            padding: 1.15rem 1.25rem;
            display: flex;
            flex-direction: column;
            gap: 0.55rem;
        }
        .ss-contrast-box.motoren {
            background: linear-gradient(145deg, rgba(154, 52, 18, 0.25), rgba(15, 23, 42, 0.85));
            border: 1.5px solid rgba(251, 146, 60, 0.45);
        }
        .ss-contrast-box.doeren {
            background: linear-gradient(145deg, rgba(12, 74, 110, 0.25), rgba(15, 23, 42, 0.85));
            border: 1.5px solid rgba(56, 189, 248, 0.45);
        }
        .ss-box-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.35rem;
            font-size: 0.76rem;
            font-weight: 800;
            text-transform: uppercase;
            padding: 0.25rem 0.65rem;
            border-radius: 6px;
            width: fit-content;
        }
        .ss-contrast-box.motoren .ss-box-badge {
            background: rgba(251, 146, 60, 0.2);
            color: #fdba74;
        }
        .ss-contrast-box.doeren .ss-box-badge {
            background: rgba(56, 189, 248, 0.2);
            color: #7dd3fc;
        }
        .ss-box-sent-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 0.6rem;
        }
        .ss-box-sent {
            font-size: 1.1rem;
            font-weight: 800;
            color: #ffffff;
            line-height: 1.4;
        }
        .ss-box-verb-highlight {
            padding: 0.1rem 0.45rem;
            border-radius: 6px;
        }
        .ss-contrast-box.motoren .ss-box-verb-highlight {
            background: rgba(251, 146, 60, 0.25);
            color: #fb923c;
            border-bottom: 2px solid #fb923c;
        }
        .ss-contrast-box.doeren .ss-box-verb-highlight {
            background: rgba(56, 189, 248, 0.25);
            color: #38bdf8;
            border-bottom: 2px solid #38bdf8;
        }
        .ss-tts-audio-btn {
            background: rgba(255, 255, 255, 0.1);
            border: 1px solid rgba(255, 255, 255, 0.2);
            color: #ffffff;
            border-radius: 8px;
            width: 34px;
            height: 34px;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            transition: all 0.18s ease;
        }
        .ss-tts-audio-btn:hover {
            background: rgba(255, 255, 255, 0.25);
            transform: scale(1.08);
        }
        .ss-box-exp {
            font-size: 0.9rem;
            color: #cbd5e1;
            line-height: 1.5;
        }

        .ss-insp-aha {
            background: rgba(15, 23, 42, 0.7);
            border: 1px dashed rgba(16, 185, 129, 0.45);
            border-radius: 12px;
            padding: 0.85rem 1.15rem;
            font-size: 0.92rem;
            color: #a7f3d0;
            display: flex;
            align-items: center;
            gap: 0.65rem;
        }

        .ss-embedded-wrapper {
            background: rgba(15, 23, 42, 0.85);
            border: 1.5px solid rgba(148, 163, 184, 0.22);
            border-radius: 20px;
            padding: 1rem;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
        }

        /* Quiz styles */
        .ss-quiz-card {
            background: linear-gradient(145deg, rgba(30, 41, 59, 0.9), rgba(15, 23, 42, 0.95));
            border: 1.5px solid rgba(16, 185, 129, 0.4);
            border-radius: 20px;
            padding: 1.75rem 1.85rem;
            max-width: 780px;
            margin: 0 auto;
            box-shadow: 0 14px 36px rgba(0, 0, 0, 0.45);
        }
        .ss-quiz-progress {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.25rem;
            font-size: 0.86rem;
            font-weight: 800;
            color: #94a3b8;
        }
        .ss-quiz-question-box {
            background: rgba(15, 23, 42, 0.7);
            border: 1px solid rgba(148, 163, 184, 0.2);
            border-radius: 14px;
            padding: 1.25rem 1.4rem;
            margin-bottom: 1.35rem;
            font-size: 1.15rem;
            font-weight: 700;
            color: #ffffff;
            line-height: 1.5;
        }
        .ss-quiz-options {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1rem;
            margin-bottom: 1.25rem;
        }
        @media (max-width: 540px) {
            .ss-quiz-options { grid-template-columns: 1fr; }
        }
        .ss-quiz-opt-btn {
            background: rgba(30, 41, 59, 0.85);
            border: 2px solid rgba(148, 163, 184, 0.25);
            border-radius: 14px;
            padding: 1rem 1.25rem;
            font-size: 1.08rem;
            font-weight: 800;
            color: #ffffff;
            cursor: pointer;
            transition: all 0.2s ease;
            text-align: center;
        }
        .ss-quiz-opt-btn:hover:not(:disabled) {
            border-color: #10b981;
            background: rgba(16, 185, 129, 0.15);
            transform: translateY(-2px);
        }
        .ss-quiz-opt-btn.correct {
            background: rgba(16, 185, 129, 0.25);
            border-color: #10b981;
            color: #34d399;
        }
        .ss-quiz-opt-btn.wrong {
            background: rgba(239, 68, 68, 0.25);
            border-color: #ef4444;
            color: #fca5a5;
        }
        .ss-quiz-feedback {
            padding: 1rem 1.2rem;
            border-radius: 12px;
            font-size: 0.95rem;
            margin-bottom: 1.25rem;
            display: none;
            line-height: 1.5;
        }
        .ss-quiz-feedback.show { display: block; }
        .ss-quiz-feedback.correct {
            background: rgba(16, 185, 129, 0.15);
            border: 1px solid rgba(16, 185, 129, 0.4);
            color: #a7f3d0;
        }
        .ss-quiz-feedback.wrong {
            background: rgba(239, 68, 68, 0.15);
            border: 1px solid rgba(239, 68, 68, 0.4);
            color: #fecaca;
        }
        .ss-quiz-next-btn {
            background: linear-gradient(135deg, #059669, #047857);
            border: none;
            color: #ffffff;
            padding: 0.75rem 1.5rem;
            border-radius: 12px;
            font-weight: 800;
            font-size: 0.95rem;
            cursor: pointer;
            display: none;
            margin-left: auto;
            transition: all 0.2s ease;
        }
    `,f.appendChild(T);const y=document.createElement("div");y.className="ss-top-bar";const H=document.createElement("button");H.className="ss-back-btn",H.innerHTML=x&&x.from==="overview"?"← Tilbage til sansningsoversigten":"← Tilbage til hovedflade 1",H.onclick=()=>{x&&x.from==="overview"?M("grammatik_sansning"):M("sansning_flade1")},y.appendChild(H);const S=document.createElement("span");S.className="ss-station-badge",S.innerHTML="Station 2.6 • Aktivitet vs. resultat (har vs. er)",y.appendChild(S),f.appendChild(y);const z=document.createElement("div");z.className="ss-hero",z.innerHTML=`
        <h1>Aktivitet (har) vs. tilstandsskift (er)</h1>
        <p>
            Se modpolerne side om side: 
            <strong>Venstre side</strong> viser motoren der arbejder (<em>"Hun har cyklet i skoven"</em>), 
            mens <strong>højre side</strong> viser det fuldførte skift til et nyt sted eller resultat (<em>"Hun er cyklet på arbejde"</em>).
        </p>
    `,f.appendChild(z);const v=document.createElement("div");v.className="ss-tabs-nav",v.innerHTML=`
        <button class="ss-tab-btn active" data-tab="tab_kontrast">
            1. Diktomisk vrimlebillede
        </button>
        <button class="ss-tab-btn" data-tab="tab_quiz">
            2. Træningsbane: har eller er?
        </button>
        <button class="ss-tab-btn" data-tab="tab_engine">
            3. Det originale har/er-værksted
        </button>
    `,f.appendChild(v);const h=document.createElement("div"),b=document.createElement("div");b.className="ss-tab-panel active",b.id="panel-kontrast",b.innerHTML=`
        <div class="contrast-canvas-card">
            <div class="contrast-control-bar">
                <div class="contrast-instruction">
                    <em>Klik på et motiv på venstre side (har) for at se dets modpol på højre side (er).</em>
                </div>
                <button class="pure-toggle-btn" id="pure-toggle-btn">
                    Ren visning: <strong id="pure-status-label">FRA</strong>
                </button>
            </div>

            <div class="contrast-split-stage" id="split-stage">
                <!-- VENSTRE HALVDEL: HAR (MOTOREN / AKTIVITET) -->
                <div class="stage-half left-half">
                    <div class="stage-half-header warm">Venstre: Motoren (har) - aktiviteten i arbejde</div>
                    <img src="assets/sansning_har_er_venstre.jpg" alt="Har - Motoren og aktiviteten i gang" class="stage-half-img" />
                    <div id="left-hotspots-container"></div>
                </div>

                <!-- HØJRE HALVDEL: ER (DØREN / RESULTATET) -->
                <div class="stage-half right-half">
                    <div class="stage-half-header cool">Højre: Døren og skiftet (er) - ny tilstand og sted</div>
                    <img src="assets/sansning_har_er_hoejre.jpg" alt="Er - Resultatet og det nye sted" class="stage-half-img" />
                    <div id="right-hotspots-container"></div>
                </div>
            </div>

            <div class="ss-hotspots-strip" id="hotspots-strip"></div>
        </div>

        <div class="adj-detail-card" id="detail-card"></div>
    `,h.appendChild(b);const p=document.createElement("div");p.className="ss-tab-panel",p.id="panel-quiz";let $=0,j=0;function A(){const e=w[$];if($>=w.length){p.innerHTML=`
                <div class="ss-quiz-card" style="text-align: center;">
                    <h2 style="font-size: 1.8rem; margin: 0.5rem 0 1rem; color: #a7f3d0;">
                        Træningsbane gennemført!
                    </h2>
                    <p style="font-size: 1.1rem; color: #cbd5e1; margin-bottom: 1.5rem;">
                        Du fik <strong>${j} af ${w.length}</strong> rigtige!
                    </p>
                    <button class="ss-back-btn" id="btn-restart-quiz" style="margin: 0 auto; background: #059669;">
                        Tag træningsbanen igen
                    </button>
                </div>
            `,p.querySelector("#btn-restart-quiz").onclick=()=>{$=0,j=0,A()};return}p.innerHTML=`
            <div class="ss-quiz-card">
                <div class="ss-quiz-progress">
                    <span>Opgave ${$+1} af ${w.length}</span>
                    <span>Score: ${j} rigtige</span>
                </div>
                
                <div class="ss-quiz-question-box">
                    "${e.prompt}"
                </div>

                <div class="ss-quiz-options">
                    <button class="ss-quiz-opt-btn" data-val="har">
                        har (motoren i arbejde)
                    </button>
                    <button class="ss-quiz-opt-btn" data-val="er">
                        er (tilstandsskift / ny placering)
                    </button>
                </div>

                <div class="ss-quiz-feedback" id="quiz-feedback"></div>

                <button class="ss-quiz-next-btn" id="quiz-next-btn">
                    Næste opgave →
                </button>
            </div>
        `;const s=p.querySelector("#quiz-feedback"),n=p.querySelector("#quiz-next-btn");p.querySelectorAll(".ss-quiz-opt-btn").forEach(d=>{d.onclick=()=>{p.querySelectorAll(".ss-quiz-opt-btn").forEach(C=>C.disabled=!0),d.getAttribute("data-val")===e.correct?(j++,d.classList.add("correct"),s.className="ss-quiz-feedback show correct",s.innerHTML=`<strong>Rigtigt!</strong> ${e.expl}`):(d.classList.add("wrong"),p.querySelector(`[data-val="${e.correct}"]`).classList.add("correct"),s.className="ss-quiz-feedback show wrong",s.innerHTML=`<strong>Prøv igen:</strong> Det rigtige er <em>"${e.correct}"</em>. ${e.expl}`),n.style.display="inline-flex"}}),n.onclick=()=>{$++,A()}}A(),h.appendChild(p);const r=document.createElement("div");r.className="ss-tab-panel",r.id="panel-engine",r.innerHTML=`
        <div class="ss-embedded-wrapper">
            <div style="text-align: center; margin-bottom: 1.2rem;">
                <span style="font-size: 0.85rem; font-weight: 800; color: #a7f3d0; letter-spacing: 0.04em;">
                    Det komplette har/er-værksted
                </span>
                <h2 style="font-size: 1.6rem; margin: 0.3rem 0; color: #ffffff;">
                    De 3 stadier: proces <-> tilstand <-> adjektiv
                </h2>
                <p style="color: #FFC9CD; font-size: 0.95rem; max-width: 720px; margin: 0 auto;">
                    Herunder finder du det fulde originale har/er-modul med aha-værksted og de 3 træningsbaner.
                </p>
            </div>
            <div id="embedded-harer-mount"></div>
        </div>
    `;const o=r.querySelector("#embedded-harer-mount");D(o,M,{isEmbedded:!0}),h.appendChild(r),f.appendChild(h);const t=b.querySelector("#left-hotspots-container"),a=b.querySelector("#right-hotspots-container"),c=b.querySelector("#hotspots-strip"),i=b.querySelector("#detail-card"),l=b.querySelector("#pure-toggle-btn"),m=b.querySelector("#split-stage");l.onclick=()=>{k=!k,m.classList.toggle("pure-mode",k),l.classList.toggle("active",k),l.querySelector("#pure-status-label").textContent=k?"TIL":"FRA"};function u(e,s="left"){q=e;const n=E.find(d=>d.key===e);n&&(t.querySelectorAll(".ss-hotspot").forEach(d=>{d.classList.remove("active","partner-active"),d.dataset.key===e&&(s==="left"?d.classList.add("active"):d.classList.add("partner-active"))}),a.querySelectorAll(".ss-hotspot").forEach(d=>{d.classList.remove("active","partner-active"),d.dataset.key===e&&(s==="right"?d.classList.add("active"):d.classList.add("partner-active"))}),c.querySelectorAll(".ss-strip-btn").forEach(d=>{d.classList.toggle("active",d.dataset.key===e)}),i.innerHTML=`
            <div class="adj-detail-header">
                <div class="adj-title-group">
                    <span class="adj-main-word">${n.title}</span>
                </div>
                <div class="adj-modpol-pill" id="card-swap-btn" title="Klik for at skifte fokus">
                    <span>${s==="left"?"Skift til skiftet":"Skift til motoren"}</span>
                    <strong>${s==="left"?"er ➔":"har ➔"}</strong>
                </div>
            </div>

            <div class="adj-congruence-grid">
                <!-- Venstre: Motoren (har) -->
                <div class="ss-contrast-box motoren">
                    <span class="ss-box-badge">Venstre: Motoren i arbejde (har)</span>
                    <div class="ss-box-sent-row">
                        <span class="ss-box-sent">
                            ${n.left.sent.replace(n.left.word,`<span class="ss-box-verb-highlight">${n.left.word}</span>`)}
                        </span>
                    </div>
                    <div class="ss-box-exp">${n.left.exp}</div>
                </div>

                <!-- Højre: Døren (er) -->
                <div class="ss-contrast-box doeren">
                    <span class="ss-box-badge">Højre: Skiftet til ny tilstand (er)</span>
                    <div class="ss-box-sent-row">
                        <span class="ss-box-sent">
                            ${n.right.sent.replace(n.right.word,`<span class="ss-box-verb-highlight">${n.right.word}</span>`)}
                        </span>
                    </div>
                    <div class="ss-box-exp">${n.right.exp}</div>
                </div>
            </div>

            <div class="ss-insp-aha">
                <span><strong>Sanse-nøglen:</strong> ${n.aha}</span>
            </div>
        `,i.querySelector("#card-swap-btn").onclick=()=>{u(e,s==="left"?"right":"left")})}function g(){t.innerHTML="",a.innerHTML="",c.innerHTML="",E.forEach(e=>{const s=document.createElement("button");s.className="ss-hotspot",s.style.left=`${e.left.x}%`,s.style.top=`${e.left.y}%`,s.dataset.key=e.key,s.innerHTML=e.icon,s.title=`${e.title} (Motoren: ${e.left.word})`,s.onclick=()=>u(e.key,"left"),t.appendChild(s);const n=document.createElement("button");n.className="ss-hotspot",n.style.left=`${e.right.x}%`,n.style.top=`${e.right.y}%`,n.dataset.key=e.key,n.innerHTML=e.icon,n.title=`${e.title} (Skiftet: ${e.right.word})`,n.onclick=()=>u(e.key,"right"),a.appendChild(n);const d=document.createElement("button");d.className="ss-strip-btn",d.dataset.key=e.key,d.innerHTML=`${e.icon} ${e.title.split(" ")[0]}`,d.onclick=()=>u(e.key,"left"),c.appendChild(d)}),u(q,"left")}g(),v.querySelectorAll(".ss-tab-btn").forEach(e=>{e.onclick=()=>{v.querySelectorAll(".ss-tab-btn").forEach(n=>n.classList.remove("active")),e.classList.add("active");const s=e.getAttribute("data-tab");h.querySelectorAll(".ss-tab-panel").forEach(n=>n.classList.remove("active")),s==="tab_kontrast"?b.classList.add("active"):s==="tab_quiz"?p.classList.add("active"):s==="tab_engine"&&r.classList.add("active")}}),N.appendChild(f)}export{K as renderSansningHarErView};
