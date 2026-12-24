import"./translations-bundle-YTSO-kTR.js";import{r as R}from"./designSystemIcons-BbycS5p3.js";function F(y,c,G={}){y.innerHTML="",document.body&&document.body.removeAttribute("data-verb-nuance");const n=document.createElement("div");n.className="view-container verber-gram-hub";const w='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';function k(t){if(!("speechSynthesis"in window)||!t)return;window.speechSynthesis.cancel();const e=new SpeechSynthesisUtterance(t);e.lang="da-DK",e.rate=.92,window.speechSynthesis.speak(e)}const u=document.createElement("style");u.textContent=`
        .verber-gram-hub {
            max-width: 1020px;
            margin: 0 auto;
            padding: 1.25rem 1rem 4.5rem;
            color: #e2e8f0;
            font-family: -apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', sans-serif;
            -webkit-font-smoothing: antialiased;
        }
        .vg-nav-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 14px;
            padding: 0.6rem 0.85rem;
            margin-bottom: 1rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.5rem;
        }
        .vg-pill {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.16);
            color: #cbd5e1;
            border-radius: 999px;
            padding: 0.4rem 0.88rem;
            font-size: 0.82rem;
            font-weight: 700;
            cursor: pointer;
            transition: border-color 0.16s ease, background 0.16s ease, color 0.16s ease;
        }
        .vg-pill:hover { border-color: #4c9ba6; color: #f8fafc; }
        .vg-pill.active {
            background: #f8fafc;
            color: #0f172a;
            border-color: #f8fafc;
        }
        .vg-pill.primary {
            background: #2b6e78;
            border-color: #4c9ba6;
            color: #ffffff;
        }
        .vg-pill.primary:hover { background: #35838f; }
        .vg-path-bar {
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            gap: 0.4rem;
            margin-bottom: 1rem;
        }
        .vg-path-arrow { color: #64748b; font-size: 0.82rem; font-weight: 700; }
        .vg-hero-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 16px;
            padding: 1.35rem 1.45rem;
            margin-bottom: 1rem;
        }
        .vg-hero-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            padding: 0.22rem 0.7rem;
            border-radius: 999px;
            background: rgba(43, 110, 120, 0.24);
            border: 1px solid rgba(76, 155, 166, 0.45);
            color: #7ec4ce;
            font-size: 0.72rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.06em;
            margin-bottom: 0.55rem;
        }
        .vg-hero-card h1 {
            font-size: clamp(1.45rem, 2.8vw, 1.9rem);
            font-weight: 800;
            color: #f8fafc;
            margin: 0 0 0.35rem;
            letter-spacing: -0.02em;
        }
        .vg-hero-card p {
            color: #94a3b8;
            font-size: 0.94rem;
            max-width: 68ch;
            margin: 0;
            line-height: 1.5;
        }
        .vg-stage-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 16px;
            padding: 1.2rem 1.3rem;
            margin-bottom: 1rem;
        }
        .vg-svg-viewport {
            width: 100%;
            background: #0f141b;
            border: 1px solid rgba(203, 213, 225, 0.12);
            border-radius: 12px;
            overflow: hidden;
            margin-bottom: 0.85rem;
        }
        .vg-svg-viewport svg {
            width: 100%;
            height: auto;
            display: block;
        }
        .vg-sent-btn {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 11px;
            padding: 0.62rem 0.85rem;
            color: #cbd5e1;
            text-align: left;
            cursor: pointer;
            transition: border-color 0.16s ease, background 0.16s ease;
            display: flex;
            flex-direction: column;
            gap: 0.15rem;
        }
        .vg-sent-btn:hover {
            border-color: rgba(126, 196, 206, 0.45);
            color: #f8fafc;
        }
        .vg-sent-btn.active {
            background: #0f141b;
            border-color: var(--btn-color, #4c9ba6);
            color: #f8fafc;
        }
        .vg-tense-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(205px, 1fr));
            gap: 0.55rem;
        }
        .vg-m-cell {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-left: 3px solid var(--cell-color, #4c9ba6);
            border-radius: 11px;
            padding: 0.72rem 0.85rem;
            cursor: pointer;
            transition: border-color 0.16s ease, background 0.16s ease;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            gap: 0.25rem;
        }
        .vg-m-cell:hover {
            border-color: rgba(126, 196, 206, 0.45);
        }
        .vg-m-cell.active {
            background: #0f141b;
            border-color: var(--cell-color, #5eead4);
        }
        .vg-sub-btn {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.18);
            color: #cbd5e1;
            padding: 0.24rem 0.55rem;
            border-radius: 8px;
            font-size: 0.73rem;
            font-weight: 700;
            cursor: pointer;
        }
        .vg-sub-btn.active {
            border-color: #fbbf24;
            color: #fde68a;
            background: rgba(251, 191, 36, 0.1);
        }
    `,n.appendChild(u);const d=document.createElement("div");d.className="vg-nav-card",d.innerHTML=`
        <div style="display:flex; gap:0.45rem; flex-wrap:wrap; align-items:center;">
            <button type="button" class="vg-pill" id="vg-nav-back">← Dagens opgave</button>
            <button type="button" class="vg-pill active">Verbernes tider</button>
        </div>
        <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
            <button type="button" class="vg-pill" id="vg-nav-pob">Punktet &amp; broen →</button>
            <button type="button" class="vg-pill" id="vg-nav-top100">Top 100 Verber →</button>
        </div>
    `,d.querySelector("#vg-nav-back").onclick=()=>c("dagens_opgave"),d.querySelector("#vg-nav-pob").onclick=()=>c("punktet_og_broen",{from:"verber_grammatik"}),d.querySelector("#vg-nav-top100").onclick=()=>c("top100_verber"),n.appendChild(d);const b=document.createElement("div");b.className="vg-hero-card",b.innerHTML=`
        <span class="vg-hero-badge">${R("activity","",{size:14})} Verber i hverdagen · 4 trin</span>
        <h1>Verbernes tider</h1>
        <p>
            Mærk forskellen på <strong>nu</strong>, <strong>før</strong> og <strong>broen til nu</strong> - og se hvornår dansk bruger <em>har/er</em>, <em>ligger/lægger</em> og <em>ligger og læser</em>.
        </p>
    `,n.appendChild(b);const p=document.createElement("div");p.className="vg-path-bar",p.innerHTML=`
        <button type="button" class="vg-pill primary" data-path-route="verber_tider_4">1. De 4 tider</button>
        <span class="vg-path-arrow">→</span>
        <button type="button" class="vg-pill" data-path-route="verber_har_er">2. Har eller er?</button>
        <span class="vg-path-arrow">→</span>
        <button type="button" class="vg-pill" data-path-route="verber_kraft_hvile">3. Ro eller handling?</button>
        <span class="vg-path-arrow">→</span>
        <button type="button" class="vg-pill" data-path-route="verber_ligger_og_laeser">4. I gang (ligger og …)</button>
    `,p.querySelectorAll("[data-path-route]").forEach(t=>{t.onclick=()=>c(t.dataset.pathRoute)}),n.appendChild(p);const l=document.createElement("div");n.appendChild(l);function z(t){const e=t==="nutid",i=t==="datid"||t==="datid_hoeflig",o=t==="foernutid",r=t==="foerdatid";return`
            <svg viewBox="0 0 680 215">
                <defs>
                    <filter id="lineGlow" x="-25%" y="-25%" width="150%" height="150%">
                        <feGaussianBlur stdDeviation="4" result="blur"/>
                        <feMerge>
                            <feMergeNode in="blur"/>
                            <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                    </filter>
                </defs>

                <!-- Baggrunds-zoner: PÅ AFSTAND (Venstre) vs. TÆT PÅ (Højre) -->
                <rect x="16" y="12" width="370" height="190" rx="12" fill="rgba(248, 113, 113, 0.05)" stroke="rgba(248, 113, 113, 0.22)" stroke-dasharray="5 5"/>
                <text x="201" y="29" fill="#fca5a5" font-size="10" font-weight="900" text-anchor="middle" letter-spacing="0.6">PÅ AFSTAND (Fortid eller høflig afstand)</text>

                <rect x="398" y="12" width="266" height="190" rx="12" fill="rgba(56, 189, 248, 0.06)" stroke="rgba(56, 189, 248, 0.25)" stroke-dasharray="5 5"/>
                <text x="531" y="29" fill="#7dd3fc" font-size="10" font-weight="900" text-anchor="middle" letter-spacing="0.6">TÆT PÅ (Her og nu)</text>

                <!-- Hoved-tidsakse i bunden -->
                <line x1="36" y1="172" x2="644" y2="172" stroke="#475569" stroke-width="2.5"/>
                <polygon points="644,167 654,172 644,177" fill="#475569"/>

                <!-- Lodret Anker 1: FØR DET (x=85) -->
                <line x1="85" y1="52" x2="85" y2="178" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 4"/>
                <text x="85" y="192" fill="#94a3b8" font-size="9.5" font-weight="800" text-anchor="middle">FØR DET</text>

                <!-- Lodret Anker 2: DENGANG (x=255) -->
                <line x1="255" y1="42" x2="255" y2="178" stroke="${i||r?"#f87171":"#64748b"}" stroke-width="${i||r?"2.5":"1.5"}" stroke-dasharray="4 4"/>
                <text x="255" y="192" fill="${i||r?"#fca5a5":"#cbd5e1"}" font-size="10" font-weight="900" text-anchor="middle">DENGANG (Fortid)</text>

                <!-- Lodret Anker 3: LIGE NU (x=545) -->
                <line x1="545" y1="42" x2="545" y2="178" stroke="${e||o?"#38bdf8":"#64748b"}" stroke-width="${e||o?"2.5":"1.5"}"/>
                <text x="545" y="192" fill="${e||o?"#38bdf8":"#cbd5e1"}" font-size="10.5" font-weight="900" text-anchor="middle">NU (Her står vi)</text>

                <!-- LINJE 1: NUTID -->
                <g opacity="${e?"1":"0.25"}" style="cursor:pointer;" data-svg-tense="nutid">
                    <line x1="505" y1="74" x2="585" y2="74" stroke="#38bdf8" stroke-width="${e?"6":"3"}" stroke-linecap="round" ${e?'filter="url(#lineGlow)"':""}/>
                    <circle cx="545" cy="74" r="${e?"10":"6"}" fill="#38bdf8" ${e?'filter="url(#lineGlow)"':""}/>
                    <rect x="478" y="42" width="134" height="22" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="${e?"2":"1"}"/>
                    <text x="545" y="57" fill="#38bdf8" font-size="10" font-weight="900" text-anchor="middle">1. NUTID (maler / vil)</text>
                </g>

                <!-- LINJE 2: DATID -->
                <g opacity="${i?"1":"0.25"}" style="cursor:pointer;" data-svg-tense="datid">
                    <path d="M 540 86 Q 400 62 265 86" fill="none" stroke="#f87171" stroke-width="${i?"2.5":"1.5"}" stroke-dasharray="6 5"/>
                    <line x1="210" y1="88" x2="300" y2="88" stroke="#f87171" stroke-width="${i?"6":"3"}" stroke-linecap="round" ${i?'filter="url(#lineGlow)"':""}/>
                    <circle cx="255" cy="88" r="${i?"10":"6"}" fill="#f87171" ${i?'filter="url(#lineGlow)"':""}/>
                    <rect x="175" y="54" width="160" height="22" rx="6" fill="#0f172a" stroke="#f87171" stroke-width="${i?"2":"1"}"/>
                    <text x="255" y="69" fill="#f87171" font-size="10" font-weight="900" text-anchor="middle">2. DATID (tabte / ville)</text>
                </g>

                <!-- LINJE 3: FØRNUTID -->
                <g opacity="${o?"1":"0.25"}" style="cursor:pointer;" data-svg-tense="foernutid">
                    <circle cx="340" cy="128" r="5" fill="#fbbf24"/>
                    <line x1="340" y1="128" x2="533" y2="128" stroke="#fbbf24" stroke-width="${o?"6":"3"}" stroke-linecap="round" ${o?'filter="url(#lineGlow)"':""}/>
                    <polygon points="533,120 547,128 533,136" fill="#fbbf24" ${o?'filter="url(#lineGlow)"':""}/>
                    <circle cx="545" cy="128" r="${o?"9":"5"}" fill="#fde68a"/>
                    <rect x="362" y="98" width="166" height="22" rx="6" fill="#0f172a" stroke="#fbbf24" stroke-width="${o?"2":"1"}"/>
                    <text x="445" y="113" fill="#fbbf24" font-size="10" font-weight="900" text-anchor="middle">3. FØRNUTID (har/er malet)</text>
                </g>

                <!-- LINJE 4: FØRDATID -->
                <g opacity="${r?"1":"0.25"}" style="cursor:pointer;" data-svg-tense="foerdatid">
                    <circle cx="85" cy="144" r="5" fill="#c084fc"/>
                    <line x1="85" y1="144" x2="243" y2="144" stroke="#c084fc" stroke-width="${r?"6":"3"}" stroke-linecap="round" ${r?'filter="url(#lineGlow)"':""}/>
                    <polygon points="243,136 257,144 243,152" fill="#c084fc" ${r?'filter="url(#lineGlow)"':""}/>
                    <circle cx="255" cy="144" r="${r?"9":"5"}" fill="#e9d5ff"/>
                    <rect x="82" y="114" width="164" height="22" rx="6" fill="#0f172a" stroke="#c084fc" stroke-width="${r?"2":"1"}"/>
                    <text x="164" y="129" fill="#c084fc" font-size="10" font-weight="900" text-anchor="middle">4. FØRDATID (havde/var kørt)</text>
                </g>
            </svg>
        `}function $(t){const e=t===0,i=t===1,o=t===2;return`
            <svg viewBox="0 0 440 120">
                <defs>
                    <filter id="glow2" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
                    </filter>
                </defs>
                <line x1="20" y1="102" x2="420" y2="102" stroke="#334155" stroke-width="2"/>

                <g opacity="${e?"1":"0.28"}" style="cursor:pointer;" data-svg-harer="0">
                    <rect x="22" y="24" width="110" height="64" rx="10" fill="rgba(56,189,248,0.15)" stroke="#38bdf8" stroke-width="${e?"3":"1.5"}" ${e?'filter="url(#glow2)"':""}/>
                    <text x="77" y="46" fill="#38bdf8" font-size="10" font-weight="900" text-anchor="middle">1. HAR (Aktivitet)</text>
                    <line x1="40" y1="62" x2="114" y2="62" stroke="#38bdf8" stroke-width="${e?"5":"2.5"}" stroke-dasharray="8 4"/>
                    <text x="77" y="79" fill="#ffffff" font-size="9" font-weight="800" text-anchor="middle">Det man laver</text>
                </g>

                <g opacity="${i?"1":"0.28"}" style="cursor:pointer;" data-svg-harer="1">
                    <rect x="165" y="24" width="110" height="64" rx="10" fill="rgba(251,191,36,0.15)" stroke="#fbbf24" stroke-width="${i?"3":"1.5"}" ${i?'filter="url(#glow2)"':""}/>
                    <text x="220" y="46" fill="#fbbf24" font-size="10" font-weight="900" text-anchor="middle">2. ER (Skift)</text>
                    <line x1="220" y1="52" x2="220" y2="82" stroke="#fde68a" stroke-width="3"/>
                    <line x1="188" y1="66" x2="252" y2="66" stroke="#fbbf24" stroke-width="${i?"5":"2.5"}"/>
                    <text x="220" y="79" fill="#ffffff" font-size="9" font-weight="800" text-anchor="middle">Ny tilstand / sted</text>
                </g>

                <g opacity="${o?"1":"0.28"}" style="cursor:pointer;" data-svg-harer="2">
                    <rect x="308" y="24" width="110" height="64" rx="10" fill="rgba(74,222,128,0.15)" stroke="#4ade80" stroke-width="${o?"3":"1.5"}" ${o?'filter="url(#glow2)"':""}/>
                    <text x="363" y="46" fill="#4ade80" font-size="10" font-weight="900" text-anchor="middle">3. FORAN ORDET</text>
                    <circle cx="363" cy="63" r="8" fill="#4ade80"/>
                    <text x="363" y="81" fill="#ffffff" font-size="9" font-weight="800" text-anchor="middle">"et malet hus"</text>
                </g>
            </svg>
        `}function N(t){return`
            <svg viewBox="0 0 440 120">
                <defs>
                    <filter id="glow3" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
                    </filter>
                </defs>
                <line x1="20" y1="98" x2="420" y2="98" stroke="#475569" stroke-width="2.5"/>

                <g opacity="${t?"1":"0.25"}" style="cursor:pointer;" data-svg-force="1">
                    <circle cx="55" cy="56" r="12" fill="#f87171"/>
                    <text x="55" y="34" fill="#fca5a5" font-size="9.5" font-weight="900" text-anchor="middle">HÅND</text>
                    <line x1="72" y1="56" x2="185" y2="56" stroke="#f87171" stroke-width="${t?"6":"3"}" stroke-linecap="round" ${t?'filter="url(#glow3)"':""}/>
                    <polygon points="185,48 200,56 185,64" fill="#f87171"/>
                    <text x="132" y="45" fill="#fde68a" font-size="9.5" font-weight="900" text-anchor="middle">lægger / sætter / stiller</text>
                    <text x="132" y="75" fill="#fca5a5" font-size="8.5" font-weight="800" text-anchor="middle">(Man flytter en ting)</text>
                </g>

                <g opacity="${t?"0.25":"1"}" style="cursor:pointer;" data-svg-force="0">
                    <line x1="255" y1="74" x2="395" y2="74" stroke="#38bdf8" stroke-width="${t?"3":"6"}" stroke-linecap="round" ${t?"":'filter="url(#glow3)"'}/>
                    <rect x="290" y="44" width="70" height="24" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
                    <text x="325" y="60" fill="#ffffff" font-size="9.5" font-weight="900" text-anchor="middle">ligger / står</text>
                    <text x="325" y="34" fill="#38bdf8" font-size="9.5" font-weight="900" text-anchor="middle">I RO</text>
                    <text x="325" y="91" fill="#7dd3fc" font-size="8.5" font-weight="800" text-anchor="middle">(Tingen er på plads)</text>
                </g>
            </svg>
        `}function E(t){return`
            <svg viewBox="0 0 440 120">
                <defs>
                    <filter id="glow4" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
                    </filter>
                </defs>

                <g opacity="${t?"1":"0.25"}" style="cursor:pointer;" data-svg-aspect="1">
                    <rect x="28" y="16" width="384" height="40" rx="20" fill="rgba(74,222,128,0.12)" stroke="#4ade80" stroke-width="${t?"3":"1.5"}" stroke-dasharray="8 4" ${t?'filter="url(#glow4)"':""}/>
                    <line x1="60" y1="36" x2="380" y2="36" stroke="#4ade80" stroke-width="${t?"5":"2.5"}" stroke-linecap="round"/>
                    <text x="220" y="31" fill="#ffffff" font-size="10" font-weight="900" text-anchor="middle">I GANG LIGE NU: "Jeg ligger og læser"</text>
                </g>

                <g opacity="${t?"0.25":"1"}" style="cursor:pointer;" data-svg-aspect="0">
                    <line x1="80" y1="88" x2="360" y2="88" stroke="#38bdf8" stroke-width="${t?"2.5":"5"}" stroke-linecap="round" ${t?"":'filter="url(#glow4)"'}/>
                    <circle cx="80" cy="88" r="6" fill="#38bdf8"/>
                    <circle cx="360" cy="88" r="6" fill="#38bdf8"/>
                    <rect x="125" y="68" width="190" height="22" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/>
                    <text x="220" y="83" fill="#38bdf8" font-size="9.5" font-weight="900" text-anchor="middle">KORT INFO: "Jeg læser en bog"</text>
                </g>
            </svg>
        `}function D(t){if(t==="nutid")return`
                <svg viewBox="0 0 600 175">
                    <defs>
                        <radialGradient id="liveGlowAnim" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.35"/>
                            <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
                        </radialGradient>
                    </defs>
                    <line x1="30" y1="145" x2="570" y2="145" stroke="#334155" stroke-width="2.5"/>
                    <ellipse cx="300" cy="92" rx="215" ry="62" fill="url(#liveGlowAnim)" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="10 6">
                        <animate attributeName="stroke-dashoffset" from="32" to="0" dur="1.2s" repeatCount="infinite"/>
                    </ellipse>
                    <rect x="200" y="10" width="200" height="22" rx="11" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/>
                    <text x="300" y="25" fill="#38bdf8" font-size="11" font-weight="900" text-anchor="middle">TÆT PÅ • SKER LIGE NU</text>

                    <g transform="translate(150, 78)">
                        <circle cx="0" cy="10" r="12" fill="#38bdf8"/>
                        <path d="M -12 36 Q 0 22 12 36 L 12 65 L -12 65 Z" fill="#0284c7"/>
                        <text x="0" y="82" fill="#cbd5e1" font-size="11" font-weight="800" text-anchor="middle">Taleren (NU)</text>
                    </g>

                    <polygon points="170,92 375,58 375,126" fill="rgba(56, 189, 248, 0.24)">
                        <animate attributeName="opacity" values="0.45;0.95;0.45" dur="1.6s" repeatCount="infinite"/>
                    </polygon>
                    <line x1="172" y1="92" x2="368" y2="92" stroke="#38bdf8" stroke-width="3.5" stroke-dasharray="8 5">
                        <animate attributeName="stroke-dashoffset" from="26" to="0" dur="0.7s" repeatCount="infinite"/>
                    </line>

                    <g transform="translate(425, 62)">
                        <rect x="-46" y="4" width="92" height="62" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2.5"/>
                        <text x="0" y="32" fill="#ffffff" font-size="12" font-weight="900" text-anchor="middle">NUTID</text>
                        <text x="0" y="50" fill="#4ade80" font-size="10.5" font-weight="800" text-anchor="middle">Lige nu / vane</text>
                    </g>
                </svg>
            `;if(t==="datid"||t==="datid_hoeflig"){const e=t==="datid_hoeflig";return`
                <svg viewBox="0 0 600 175">
                    <line x1="30" y1="145" x2="570" y2="145" stroke="#334155" stroke-width="2.5"/>

                    <g transform="translate(95, 78)">
                        <circle cx="0" cy="10" r="11" fill="#94a3b8"/>
                        <path d="M -11 36 Q 0 22 11 36 L 11 65 L -11 65 Z" fill="#64748b"/>
                        <text x="0" y="82" fill="#94a3b8" font-size="11" font-weight="800" text-anchor="middle">Taleren (NU)</text>
                    </g>

                    <line x1="125" y1="94" x2="315" y2="94" stroke="#f87171" stroke-width="3" stroke-dasharray="8 6">
                        <animate attributeName="stroke-dashoffset" from="28" to="0" dur="1.1s" repeatCount="infinite"/>
                    </line>
                    <rect x="142" y="62" width="156" height="22" rx="11" fill="#0f172a" stroke="#f87171" stroke-width="1.5"/>
                    <text x="220" y="77" fill="#fca5a5" font-size="10" font-weight="900" text-anchor="middle">
                        ${e?"HØFLIG AFSTAND ➔":"AFSTAND I TID ➔"}
                    </text>

                    <g transform="translate(330, 26)">
                        <rect x="0" y="0" width="225" height="110" rx="12" fill="rgba(239, 68, 68, 0.14)" stroke="#f87171" stroke-width="2.5"/>
                        <line x1="12" y1="12" x2="213" y2="12" stroke="#f87171" stroke-width="3.5" stroke-dasharray="8 7" opacity="0.65"/>
                        <line x1="12" y1="98" x2="213" y2="98" stroke="#f87171" stroke-width="3.5" stroke-dasharray="8 7" opacity="0.65"/>
                        <text x="112" y="45" fill="#fca5a5" font-size="11" font-weight="900" text-anchor="middle">
                            ${e?"HØFLIG SPØRGEFORM":"DATID (FORTIDS-FILM)"}
                        </text>
                        <text x="112" y="68" fill="#ffffff" font-size="13" font-weight="900" text-anchor="middle">
                            ${e?'"Var der andet?" / "Ville du..."':"Afsluttet i fortiden"}
                        </text>
                    </g>
                </svg>
            `}else return t==="foernutid"?`
                <svg viewBox="0 0 600 175">
                    <line x1="30" y1="145" x2="570" y2="145" stroke="#334155" stroke-width="2.5"/>

                    <g transform="translate(465, 62)" opacity="0.5">
                        <circle cx="0" cy="30" r="32" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 5"/>
                        <text x="0" y="27" fill="#cbd5e1" font-size="10" font-weight="800" text-anchor="middle">Skete før</text>
                        <text x="0" y="41" fill="#94a3b8" font-size="9.5" text-anchor="middle">(Fortid)</text>
                    </g>

                    <path d="M 428 92 Q 335 58 252 88" fill="none" stroke="#fbbf24" stroke-width="4" stroke-dasharray="10 6">
                        <animate attributeName="stroke-dashoffset" from="0" to="32" dur="0.8s" repeatCount="infinite"/>
                    </path>
                    <polygon points="252,82 238,90 254,95" fill="#fbbf24"/>

                    <g transform="translate(95, 74)">
                        <circle cx="0" cy="12" r="12" fill="#fbbf24"/>
                        <path d="M -12 38 Q 0 24 12 38 L 12 68 L -12 68 Z" fill="#d97706"/>
                        <text x="0" y="86" fill="#fde68a" font-size="11" font-weight="900" text-anchor="middle">Taleren i NU</text>
                    </g>

                    <g transform="translate(142, 28)">
                        <rect x="0" y="0" width="96" height="102" rx="8" fill="#f8fafc" stroke="#fbbf24" stroke-width="3">
                            <animate attributeName="stroke-width" values="2.5;4.5;2.5" dur="1.5s" repeatCount="infinite"/>
                        </rect>
                        <rect x="8" y="9" width="80" height="62" rx="4" fill="#0f172a"/>
                        <text x="48" y="36" fill="#fbbf24" font-size="10" font-weight="900" text-anchor="middle">RESULTAT</text>
                        <text x="48" y="54" fill="#4ade80" font-size="10" font-weight="900" text-anchor="middle">LIGE NU!</text>
                        <text x="48" y="88" fill="#0f172a" font-size="10.5" font-weight="900" text-anchor="middle">HAR / ER</text>
                    </g>
                </svg>
            `:`
                <svg viewBox="0 0 600 175">
                    <line x1="30" y1="145" x2="570" y2="145" stroke="#334155" stroke-width="2.5"/>

                    <g transform="translate(75, 80)" opacity="0.55">
                        <circle cx="0" cy="10" r="10" fill="#94a3b8"/>
                        <path d="M -10 34 Q 0 22 10 34 L 10 62 L -10 62 Z" fill="#64748b"/>
                        <text x="0" y="78" fill="#94a3b8" font-size="10" font-weight="700" text-anchor="middle">NU</text>
                    </g>

                    <g transform="translate(300, 48)">
                        <rect x="-68" y="0" width="136" height="84" rx="12" fill="rgba(192, 132, 252, 0.16)" stroke="#c084fc" stroke-width="2.5"/>
                        <text x="0" y="28" fill="#e9d5ff" font-size="10" font-weight="900" text-anchor="middle">FORTID (DATID)</text>
                        <text x="0" y="50" fill="#ffffff" font-size="11.5" font-weight="900" text-anchor="middle">"Da jeg kom..."</text>
                        <text x="0" y="70" fill="#c084fc" font-size="9.5" font-weight="800" text-anchor="middle">(Allerede sket)</text>
                    </g>

                    <path d="M 495 92 Q 430 55 372 86" fill="none" stroke="#c084fc" stroke-width="3.5" stroke-dasharray="9 5">
                        <animate attributeName="stroke-dashoffset" from="0" to="28" dur="0.85s" repeatCount="infinite"/>
                    </path>
                    <g transform="translate(510, 62)">
                        <circle cx="0" cy="30" r="34" fill="rgba(192,132,252,0.12)" stroke="#c084fc" stroke-width="2" stroke-dasharray="5 4"/>
                        <text x="0" y="26" fill="#e9d5ff" font-size="10" font-weight="900" text-anchor="middle">FØR DET:</text>
                        <text x="0" y="42" fill="#ffffff" font-size="10" font-weight="800" text-anchor="middle">havde / var</text>
                    </g>
                </svg>
            `}function T(t){return t===0?`
                <svg viewBox="0 0 420 124">
                    <line x1="20" y1="104" x2="400" y2="104" stroke="#334155" stroke-width="2"/>
                    <g transform="translate(75, 42)">
                        <circle cx="0" cy="12" r="14" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="2">
                            <animate attributeName="r" values="13;17;13" dur="1s" repeatCount="infinite"/>
                        </circle>
                        <circle cx="0" cy="12" r="8" fill="#38bdf8"/>
                        <path d="M -10 34 Q 0 24 10 34 L 10 60 L -10 60 Z" fill="#0284c7"/>
                        <text x="0" y="-8" fill="#38bdf8" font-size="9.5" font-weight="900" text-anchor="middle">PERSONEN</text>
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
                        <text x="0" y="43" fill="#cbd5e1" font-size="9" font-weight="800" text-anchor="middle">Fokus på arbejdet</text>
                    </g>
                </svg>
            `:t===1?`
                <svg viewBox="0 0 420 124">
                    <line x1="20" y1="104" x2="400" y2="104" stroke="#334155" stroke-width="2"/>
                    <g transform="translate(80, 52)" opacity="0.45">
                        <rect x="-28" y="8" width="56" height="42" rx="6" fill="#1e293b" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>
                        <text x="0" y="33" fill="#94a3b8" font-size="9" font-weight="700" text-anchor="middle">Før</text>
                    </g>

                    <g transform="translate(205, 18)">
                        <rect x="-24" y="0" width="48" height="86" rx="6" fill="rgba(251, 191, 36, 0.2)" stroke="#fbbf24" stroke-width="3">
                            <animate attributeName="stroke-width" values="2.5;4.5;2.5" dur="1.2s" repeatCount="infinite"/>
                        </rect>
                        <text x="0" y="-5" fill="#fbbf24" font-size="9.5" font-weight="900" text-anchor="middle">SKIFT / DØR</text>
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
                <svg viewBox="0 0 420 124">
                    <line x1="20" y1="104" x2="400" y2="104" stroke="#334155" stroke-width="2"/>
                    <g transform="translate(210, 38)">
                        <ellipse cx="0" cy="30" rx="88" ry="42" fill="rgba(74, 222, 128, 0.14)" stroke="#4ade80" stroke-width="2" stroke-dasharray="7 4">
                            <animate attributeName="stroke-dashoffset" from="22" to="0" dur="1.4s" repeatCount="infinite"/>
                        </ellipse>
                        <polygon points="-38,16 0,-10 38,16" fill="#16a34a" stroke="#86efac" stroke-width="2"/>
                        <rect x="-32" y="16" width="64" height="48" fill="#15803d" stroke="#4ade80" stroke-width="2.5"/>
                        <text x="0" y="38" fill="#ffffff" font-size="10.5" font-weight="900" text-anchor="middle">ET MALET HUS</text>
                        <text x="0" y="52" fill="#bbf7d0" font-size="8.5" font-weight="800" text-anchor="middle">(Beskriver huset)</text>
                    </g>
                </svg>
            `}function S(t){return t?`
                <svg viewBox="0 0 420 120">
                    <rect x="190" y="88" width="180" height="8" rx="4" fill="#64748b"/>
                    <g transform="translate(75, 46)">
                        <circle cx="0" cy="8" r="10" fill="#f87171"/>
                        <path d="M -10 28 Q 0 18 10 28 L 10 52 L -10 52 Z" fill="#dc2626"/>
                        <text x="0" y="-6" fill="#fca5a5" font-size="9.5" font-weight="900" text-anchor="middle">PERSON / HÅND</text>
                    </g>
                    <path d="M 95 62 Q 175 42 248 66" fill="none" stroke="#f87171" stroke-width="4" stroke-dasharray="9 5">
                        <animate attributeName="stroke-dashoffset" from="28" to="0" dur="0.55s" repeatCount="infinite"/>
                    </path>
                    <polygon points="248,61 258,68 246,71" fill="#f87171"/>
                    <text x="175" y="42" fill="#fde68a" font-size="9.5" font-weight="900" text-anchor="middle">FLYTTER EN TING</text>

                    <g transform="translate(285, 58)">
                        <rect x="-34" y="0" width="68" height="28" rx="6" fill="#ef4444" stroke="#fde68a" stroke-width="2">
                            <animate attributeName="y" values="-6;2;-6" dur="1.1s" repeatCount="infinite"/>
                        </rect>
                        <text x="0" y="18" fill="#ffffff" font-size="9" font-weight="900" text-anchor="middle">lægger / sætter</text>
                    </g>
                </svg>
            `:`
                <svg viewBox="0 0 420 120">
                    <rect x="120" y="88" width="220" height="8" rx="4" fill="#64748b"/>
                    <g transform="translate(75, 56)" opacity="0.35">
                        <circle cx="0" cy="12" r="18" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 4"/>
                        <text x="0" y="15" fill="#94a3b8" font-size="8" font-weight="800" text-anchor="middle">Ingen hånd</text>
                    </g>

                    <g transform="translate(230, 60)">
                        <ellipse cx="0" cy="28" rx="46" ry="8" fill="none" stroke="#38bdf8" stroke-width="2">
                            <animate attributeName="rx" values="36;58;36" dur="2.2s" repeatCount="infinite"/>
                            <animate attributeName="opacity" values="0.85;0.15;0.85" dur="2.2s" repeatCount="infinite"/>
                        </ellipse>
                        <rect x="-34" y="0" width="68" height="28" rx="6" fill="#0284c7" stroke="#7dd3fc" stroke-width="2"/>
                        <text x="0" y="18" fill="#ffffff" font-size="9.5" font-weight="900" text-anchor="middle">ligger / står</text>
                        <text x="0" y="-10" fill="#38bdf8" font-size="9.5" font-weight="900" text-anchor="middle">TINGEN ER I RO</text>
                    </g>
                </svg>
            `}function A(t){return t?`
                <svg viewBox="0 0 420 120">
                    <ellipse cx="210" cy="64" rx="135" ry="42" fill="rgba(74, 222, 128, 0.14)" stroke="#4ade80" stroke-width="2.5" stroke-dasharray="9 5">
                        <animate attributeName="stroke-dashoffset" from="28" to="0" dur="1.1s" repeatCount="infinite"/>
                    </ellipse>
                    <rect x="135" y="76" width="150" height="12" rx="5" fill="#334155"/>
                    <circle cx="162" cy="64" r="8" fill="#4ade80"/>
                    <line x1="172" y1="68" x2="235" y2="68" stroke="#4ade80" stroke-width="6" stroke-linecap="round"/>
                    <rect x="208" y="48" width="22" height="16" rx="3" fill="#fde68a"/>
                    <text x="210" y="28" fill="#4ade80" font-size="10" font-weight="900" text-anchor="middle">I GANG LIGE NU: "Jeg ligger og læser"</text>
                </svg>
            `:`
                <svg viewBox="0 0 420 120">
                    <g transform="translate(105, 42)">
                        <rect x="-45" y="0" width="90" height="44" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
                        <text x="0" y="26" fill="#ffffff" font-size="10.5" font-weight="900" text-anchor="middle">Jeg læser</text>
                    </g>
                    <line x1="155" y1="64" x2="245" y2="64" stroke="#38bdf8" stroke-width="3"/>
                    <polygon points="245,59 255,64 245,69" fill="#38bdf8"/>
                    <g transform="translate(305, 42)">
                        <rect x="-48" y="0" width="96" height="44" rx="8" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="2"/>
                        <text x="0" y="26" fill="#fde68a" font-size="10.5" font-weight="900" text-anchor="middle">en bog</text>
                    </g>
                    <text x="210" y="22" fill="#7dd3fc" font-size="9.5" font-weight="900" text-anchor="middle">KORT INFO / VANE</text>
                </svg>
            `}let m="lines",a="foernutid",g=!1,f=0,h=!0,x=!0;const v={nutid:{title:"1. Nu (Nutid) · Sker lige nu eller som vane",color:"#38bdf8",ex:"»Malerne maler huset nu.« / »Hvad vil du have?«",desc:"Vi er midt i situationen lige nu - eller taler om en fast vane."},datid:{title:"2. Før (Datid) · Afsluttet i fortiden",color:"#f87171",ex:"»Han tabte sine briller i går.« / »Helle boede i Kbh i 10 år.«",desc:"Tiden er helt forbi (f.eks. i går eller for 10 år siden)."},datid_hoeflig:{title:"2. Høflig afstand (Datid) · Venlig spørgeform lige nu",color:"#f87171",ex:"»Var der andet?« / »Hvad ville du have?«",desc:"På dansk bruger man ofte datid for at skabe venlig, høflig afstand."},foernutid:{title:"3. Bro til nu (Førnutid · har / er)",color:"#fbbf24",ex:"»Han har tabt sine briller!« / »Bussen er kørt!«",desc:"Det skete før, men resultatet gælder LIGE NU."},foerdatid:{title:"4. Før-før (Førdatid · havde / var)",color:"#c084fc",ex:"»Da jeg kom til stoppestedet, var bussen kørt.«",desc:"Bussen kørte, FØR jeg kom derhen i går."}};function s(){const t=v[a]||v.foernutid,e=m==="scenes";l.innerHTML=`
            <!-- DEL 1 (FULD BREDDE): DE 4 TIDER -->
            <div class="vg-stage-card">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.8rem;">
                    <div>
                        <span style="font-size:0.72rem; font-weight:800; color:${t.color}; text-transform:uppercase; letter-spacing:0.06em;">
                            Del 1 · De 4 tider (Klik på en tid herunder)
                        </span>
                        <h2 style="margin:0.15rem 0 0; font-size:1.22rem; font-weight:800; color:#f8fafc;">${t.title}</h2>
                    </div>
                    <div style="display:flex; gap:0.45rem; flex-wrap:wrap; align-items:center;">
                        <button type="button" class="vg-pill" data-toggle-vmode="1" style="padding:0.32rem 0.72rem; font-size:0.76rem;">
                            ${e?"Vis linjer":"Vis animation"}
                        </button>
                        <button type="button" class="vg-pill" id="vg-tense-why" style="padding:0.32rem 0.72rem; font-size:0.76rem; border-color:rgba(251,191,36,0.4); color:#fde68a;">
                            ${g?"Skjul regel":"? Hvorfor?"}
                        </button>
                        <button type="button" class="vg-pill primary" data-route="verber_tider_4">
                            Åbn De 4 tider &amp; øvelser →
                        </button>
                    </div>
                </div>

                <div class="vg-svg-viewport">
                    ${e?D(a):z(a)}
                </div>

                <div style="background:#0f141b; border:1px solid rgba(203,213,225,0.12); border-left:3px solid ${t.color}; padding:0.7rem 0.95rem; border-radius:10px; margin-bottom:${g?"0.6rem":"0.85rem"}; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
                    <div style="font-size:0.98rem; font-weight:800; color:#f8fafc;">${t.ex}</div>
                    <button type="button" class="vg-pill" id="vg-speak-tense" style="padding:0.3rem 0.7rem; font-size:0.78rem;">${w} <span>Lyt</span></button>
                </div>

                ${g?`
                    <div style="background:#0f141b; border-left:3px solid #fbbf24; border-radius:8px; padding:0.6rem 0.9rem; margin-bottom:0.85rem; font-size:0.86rem; color:#cbd5e1;">
                        ${t.desc}
                    </div>
                `:""}

                <!-- 4 KORT MED HVERDAGS-KONTRASTER -->
                <div class="vg-tense-grid">
                    <div class="vg-m-cell ${a==="nutid"?"active":""}" style="--cell-color:#38bdf8;" data-tense="nutid">
                        <div style="font-weight:800; color:#7dd3fc; font-size:0.88rem;">1. Nu (Nutid)</div>
                        <div style="font-size:0.8rem; color:#94a3b8;">Sker lige nu: <em>»Malerne maler huset«</em></div>
                    </div>
                    <div class="vg-m-cell ${a==="datid"||a==="datid_hoeflig"?"active":""}" style="--cell-color:#f87171;" data-tense="datid">
                        <div style="font-weight:800; color:#fca5a5; font-size:0.88rem;">2. Før (Datid)</div>
                        <div style="display:flex; gap:0.35rem; flex-wrap:wrap; margin-top:0.2rem;">
                            <button type="button" class="vg-sub-btn ${a==="datid"?"active":""}" data-tense="datid">Fortid</button>
                            <button type="button" class="vg-sub-btn ${a==="datid_hoeflig"?"active":""}" data-tense="datid_hoeflig">Høflig form</button>
                        </div>
                    </div>
                    <div class="vg-m-cell ${a==="foernutid"?"active":""}" style="--cell-color:#fbbf24;" data-tense="foernutid">
                        <div style="font-weight:800; color:#fde68a; font-size:0.88rem;">3. Bro til nu (har / er)</div>
                        <div style="font-size:0.8rem; color:#94a3b8;">Resultat nu: <em>»Han har tabt brillerne«</em></div>
                    </div>
                    <div class="vg-m-cell ${a==="foerdatid"?"active":""}" style="--cell-color:#c084fc;" data-tense="foerdatid">
                        <div style="font-weight:800; color:#d8b4fe; font-size:0.88rem;">4. Før-før (havde / var)</div>
                        <div style="font-size:0.8rem; color:#94a3b8;">Før datid: <em>»Da jeg kom, var bussen kørt«</em></div>
                    </div>
                </div>
            </div>

            <!-- DE 3 ØVRIGE EMNER -->
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(300px, 1fr)); gap:1rem;">
                <!-- DEL 2: HAR ELLER ER? -->
                <div class="vg-stage-card" style="margin-bottom:0;">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem; flex-wrap:wrap; margin-bottom:0.6rem;">
                        <strong style="color:#f8fafc; font-size:0.95rem;">2. Har eller er?</strong>
                        <div style="display:flex; gap:0.35rem;">
                            <button type="button" class="vg-pill" data-toggle-vmode="1" style="padding:0.26rem 0.6rem; font-size:0.74rem;">${e?"Linjer":"Animation"}</button>
                            <button type="button" class="vg-pill primary" data-route="verber_har_er" style="padding:0.28rem 0.72rem; font-size:0.76rem;">Øvelser →</button>
                        </div>
                    </div>
                    <div class="vg-svg-viewport">${e?T(f):$(f)}</div>
                    <div style="display:flex; flex-direction:column; gap:0.4rem;">
                        <button type="button" class="vg-sent-btn ${f===0?"active":""}" style="--btn-color:#38bdf8;" data-c2="0">
                            <span style="font-size:0.7rem; color:#7dd3fc; font-weight:800; text-transform:uppercase;">Har · Aktivitet</span>
                            <span style="font-size:0.84rem; font-weight:700;">»Malerne har malet huset«</span>
                        </button>
                        <button type="button" class="vg-sent-btn ${f===1?"active":""}" style="--btn-color:#fbbf24;" data-c2="1">
                            <span style="font-size:0.7rem; color:#fde68a; font-weight:800; text-transform:uppercase;">Er · Skift / nyt sted</span>
                            <span style="font-size:0.84rem; font-weight:700;">»Huset er malet« / »Jeg er kørt hjem«</span>
                        </button>
                        <button type="button" class="vg-sent-btn ${f===2?"active":""}" style="--btn-color:#4ade80;" data-c2="2">
                            <span style="font-size:0.7rem; color:#86efac; font-weight:800; text-transform:uppercase;">Foran navneordet</span>
                            <span style="font-size:0.84rem; font-weight:700;">»Et malet hus«</span>
                        </button>
                    </div>
                </div>

                <!-- DEL 3: LÆGGER/LIGGER, SÆTTER/SIDDER, STILLER/STÅR -->
                <div class="vg-stage-card" style="margin-bottom:0;">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem; flex-wrap:wrap; margin-bottom:0.6rem;">
                        <strong style="color:#f8fafc; font-size:0.95rem;">3. Ro eller handling?</strong>
                        <div style="display:flex; gap:0.35rem;">
                            <button type="button" class="vg-pill" data-toggle-vmode="1" style="padding:0.26rem 0.6rem; font-size:0.74rem;">${e?"Linjer":"Animation"}</button>
                            <button type="button" class="vg-pill primary" data-route="verber_kraft_hvile" style="padding:0.28rem 0.72rem; font-size:0.76rem;">Øvelser →</button>
                        </div>
                    </div>
                    <div class="vg-svg-viewport">${e?S(h):N(h)}</div>
                    <div style="display:flex; flex-direction:column; gap:0.4rem;">
                        <button type="button" class="vg-sent-btn ${h?"active":""}" style="--btn-color:#f87171;" data-c3="1">
                            <span style="font-size:0.7rem; color:#fca5a5; font-weight:800; text-transform:uppercase;">Handling · Du flytter en ting</span>
                            <span style="font-size:0.84rem; font-weight:700;">»Jeg lægger bogen / sætter koppen«</span>
                        </button>
                        <button type="button" class="vg-sent-btn ${h?"":"active"}" style="--btn-color:#38bdf8;" data-c3="0">
                            <span style="font-size:0.7rem; color:#7dd3fc; font-weight:800; text-transform:uppercase;">I ro · Tingen er på plads</span>
                            <span style="font-size:0.84rem; font-weight:700;">»Bogen ligger / koppen står«</span>
                        </button>
                    </div>
                </div>

                <!-- DEL 4: JEG LIGGER OG LÆSER vs. JEG LÆSER EN BOG -->
                <div class="vg-stage-card" style="margin-bottom:0;">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem; flex-wrap:wrap; margin-bottom:0.6rem;">
                        <strong style="color:#f8fafc; font-size:0.95rem;">4. I gang (ligger og …)</strong>
                        <div style="display:flex; gap:0.35rem;">
                            <button type="button" class="vg-pill" data-toggle-vmode="1" style="padding:0.26rem 0.6rem; font-size:0.74rem;">${e?"Linjer":"Animation"}</button>
                            <button type="button" class="vg-pill primary" data-route="verber_ligger_og_laeser" style="padding:0.28rem 0.72rem; font-size:0.76rem;">Øvelser →</button>
                        </div>
                    </div>
                    <div class="vg-svg-viewport">${e?A(x):E(x)}</div>
                    <div style="display:flex; flex-direction:column; gap:0.4rem;">
                        <button type="button" class="vg-sent-btn ${x?"active":""}" style="--btn-color:#4ade80;" data-c4="1">
                            <span style="font-size:0.7rem; color:#86efac; font-weight:800; text-transform:uppercase;">I gang lige nu · Krop + handling</span>
                            <span style="font-size:0.84rem; font-weight:700;">»Jeg ligger og læser« / »sidder og spiser«</span>
                        </button>
                        <button type="button" class="vg-sent-btn ${x?"":"active"}" style="--btn-color:#38bdf8;" data-c4="0">
                            <span style="font-size:0.7rem; color:#7dd3fc; font-weight:800; text-transform:uppercase;">Kort info / vane</span>
                            <span style="font-size:0.84rem; font-weight:700;">»Jeg læser en bog«</span>
                        </button>
                    </div>
                </div>
            </div>
        `,l.querySelectorAll("[data-toggle-vmode]").forEach(r=>{r.onclick=()=>{m=m==="lines"?"scenes":"lines",s()}});const i=l.querySelector("#vg-tense-why");i&&(i.onclick=()=>{g=!g,s()}),l.querySelectorAll("[data-tense], [data-svg-tense]").forEach(r=>{r.onclick=I=>{I.stopPropagation(),a=r.dataset.tense||r.dataset.svgTense,s()}});const o=l.querySelector("#vg-speak-tense");o&&(o.onclick=()=>k(t.ex.replace(/[»«]/g,""))),l.querySelectorAll("[data-c2], [data-svg-harer]").forEach(r=>{r.onclick=()=>{f=Number(r.dataset.c2??r.dataset.svgHarer),s()}}),l.querySelectorAll("[data-c3], [data-svg-force]").forEach(r=>{r.onclick=()=>{h=(r.dataset.c3??r.dataset.svgForce)==="1",s()}}),l.querySelectorAll("[data-c4], [data-svg-aspect]").forEach(r=>{r.onclick=()=>{x=(r.dataset.c4??r.dataset.svgAspect)==="1",s()}}),l.querySelectorAll("[data-route]").forEach(r=>{r.onclick=()=>c(r.dataset.route)})}s(),y.appendChild(n)}export{F as renderVerberGrammatikHubView};
