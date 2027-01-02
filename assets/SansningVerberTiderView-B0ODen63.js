import{g as B}from"./translations-bundle-D79NwlJG.js";import{n as V,p as U}from"./index-3k8s5oVd.js";import{r as O}from"./designSystemIcons-BbycS5p3.js";function K(q,y,x={}){q.innerHTML="",document.body&&document.body.removeAttribute("data-verb-nuance");const b=document.createElement("div");b.className="view-container verber-tider4-view";const F='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';function T(f){if(!("speechSynthesis"in window)||!f)return;window.speechSynthesis.cancel();const a=new SpeechSynthesisUtterance(f);a.lang="da-DK",a.rate=.92,window.speechSynthesis.speak(a)}const I=document.createElement("style");I.textContent=`
        .verber-tider4-view {
            max-width: 1020px;
            margin: 0 auto;
            padding: 1.25rem 1rem 4.5rem;
            color: #e2e8f0;
            font-family: -apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', sans-serif;
            -webkit-font-smoothing: antialiased;
        }
        .vt4-nav-card {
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
        .vt4-pill {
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
        .vt4-pill:hover { border-color: #4c9ba6; color: #f8fafc; }
        .vt4-pill.active {
            background: #f8fafc;
            color: #0f172a;
            border-color: #f8fafc;
        }
        .vt4-pill.primary {
            background: #2b6e78;
            border-color: #4c9ba6;
            color: #ffffff;
        }
        .vt4-pill.primary:hover { background: #35838f; }
        .vt4-hero {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 16px;
            padding: 1.25rem 1.4rem;
            margin-bottom: 1rem;
        }
        .vt4-hero-badge {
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
            margin-bottom: 0.5rem;
        }
        .vt4-hero h1 {
            font-size: clamp(1.4rem, 2.6vw, 1.85rem);
            font-weight: 800;
            color: #f8fafc;
            margin: 0 0 0.3rem;
            letter-spacing: -0.02em;
        }
        .vt4-hero p {
            color: #94a3b8;
            font-size: 0.93rem;
            max-width: 68ch;
            margin: 0;
            line-height: 1.5;
        }
        .vt4-tabs-nav {
            display: flex;
            gap: 0.45rem;
            flex-wrap: wrap;
            margin-bottom: 1rem;
        }
        .vt4-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 16px;
            padding: 1.25rem 1.35rem;
            margin-bottom: 1rem;
        }
        .vt4-diagram-wrap {
            background: #0f141b;
            border: 1px solid rgba(203, 213, 225, 0.12);
            border-radius: 12px;
            overflow: hidden;
            transition: border-color 0.22s ease, box-shadow 0.22s ease;
        }
        .vt4-diagram-wrap.vt4-flash {
            border-color: #fbbf24;
            box-shadow: 0 0 0 3px rgba(251, 191, 36, 0.22);
        }
        .vt4-q-box {
            background: #0f141b;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 14px;
            padding: 1.15rem 1.25rem;
        }
        .vt4-q-meta {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 0.45rem;
            font-size: 0.76rem;
            font-weight: 800;
            color: #94a3b8;
            margin-bottom: 0.55rem;
        }
        .vt4-opt-btn {
            background: #1a212b;
            border: 1.5px solid rgba(203, 213, 225, 0.18);
            color: #f8fafc;
            padding: 0.78rem 1rem;
            border-radius: 11px;
            font-weight: 700;
            font-size: 0.94rem;
            cursor: pointer;
            transition: border-color 0.16s ease, background 0.16s ease;
            text-align: left;
            width: 100%;
        }
        .vt4-opt-btn:hover:not(:disabled) {
            border-color: #4c9ba6;
            background: #1f2937;
        }
        .vt4-opt-btn:disabled { cursor: default; }
        .vt4-opt-btn.correct {
            background: rgba(22, 163, 74, 0.22);
            border-color: #4ade80;
            color: #ffffff;
        }
        .vt4-opt-btn.wrong {
            background: rgba(220, 38, 38, 0.18);
            border-color: #f87171;
            color: #fecaca;
        }
    `,b.appendChild(I);const v=document.createElement("div");v.className="vt4-nav-card",v.innerHTML=`
        <div style="display:flex; gap:0.4rem; flex-wrap:wrap; align-items:center;">
            <button type="button" class="vt4-pill" data-nav="verber_grammatik">← Oversigt</button>
            <button type="button" class="vt4-pill active">1. De 4 tider</button>
            <span style="color:#64748b; font-size:0.8rem;">→</span>
            <button type="button" class="vt4-pill" data-nav="verber_har_er">2. Har eller er?</button>
            <span style="color:#64748b; font-size:0.8rem;">→</span>
            <button type="button" class="vt4-pill" data-nav="verber_kraft_hvile">3. Ro eller handling?</button>
            <span style="color:#64748b; font-size:0.8rem;">→</span>
            <button type="button" class="vt4-pill" data-nav="verber_ligger_og_laeser">4. I gang</button>
        </div>
    `,v.querySelectorAll("[data-nav]").forEach(f=>{f.onclick=()=>y(f.dataset.nav)}),b.appendChild(v);const _=document.createElement("div");_.className="vt4-hero",_.innerHTML=`
        <span class="vt4-hero-badge">Del 1 · De 4 tider på dansk</span>
        <h1>Nu · Før · Bro til nu · Før-før</h1>
        <p>
            Mærk forskellen på <strong>nutid</strong>, <strong>datid</strong>, <strong>førnutid</strong> og <strong>førdatid</strong> - gennem tidsdiagrammet, tidsord og korte hverdagssituationer.
        </p>
    `,b.appendChild(_);function k(f){const a=f==="nutid",l=f==="datid",n=f==="foernutid",g=f==="foerdatid";return`
            <svg viewBox="0 0 680 198" style="width:100%; height:auto; display:block; background:radial-gradient(circle at 50% 20%, rgba(30,41,59,0.92), rgba(9,13,26,0.98)); border-radius:14px; border:1px solid rgba(148,163,184,0.2);">
                <defs>
                    <filter id="t4Glow" x="-25%" y="-25%" width="150%" height="150%">
                        <feGaussianBlur stdDeviation="4" result="blur"/>
                        <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                    </filter>
                </defs>
                <rect x="16" y="10" width="370" height="178" rx="12" fill="rgba(248, 113, 113, 0.05)" stroke="rgba(248, 113, 113, 0.22)" stroke-dasharray="5 5"/>
                <text x="201" y="27" fill="#fca5a5" font-size="9.5" font-weight="900" text-anchor="middle">AFSTANDS-RAMME (Datidsramme: Fortid / Fiktion / Høflighed)</text>

                <rect x="398" y="10" width="266" height="178" rx="12" fill="rgba(56, 189, 248, 0.06)" stroke="rgba(56, 189, 248, 0.25)" stroke-dasharray="5 5"/>
                <text x="531" y="27" fill="#7dd3fc" font-size="9.5" font-weight="900" text-anchor="middle">NÆRHEDS-RAMME (Nutidsramme: HER & NU)</text>

                <line x1="36" y1="162" x2="644" y2="162" stroke="#475569" stroke-width="2.5"/>
                <polygon points="644,157 654,162 644,167" fill="#475569"/>

                <line x1="85" y1="45" x2="85" y2="168" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 4"/>
                <text x="85" y="181" fill="#94a3b8" font-size="9" font-weight="800" text-anchor="middle">FØR-DA</text>

                <line x1="255" y1="38" x2="255" y2="168" stroke="${l||g?"#f87171":"#64748b"}" stroke-width="${l||g?"2.5":"1.5"}" stroke-dasharray="4 4"/>
                <text x="255" y="181" fill="${l||g?"#fca5a5":"#cbd5e1"}" font-size="9.5" font-weight="900" text-anchor="middle">DA (Biograffilm / Afstand)</text>

                <line x1="545" y1="38" x2="545" y2="168" stroke="${a||n?"#38bdf8":"#64748b"}" stroke-width="${a||n?"2.5":"1.5"}"/>
                <text x="545" y="181" fill="${a||n?"#38bdf8":"#cbd5e1"}" font-size="10" font-weight="900" text-anchor="middle">NU (Taleren står her)</text>

                <!-- 1. NUTID -->
                <g opacity="${a?"1":"0.25"}" style="cursor:pointer;" data-tense-click="nutid">
                    <line x1="505" y1="68" x2="585" y2="68" stroke="#38bdf8" stroke-width="${a?"6":"3"}" stroke-linecap="round" ${a?'filter="url(#t4Glow)"':""}/>
                    <circle cx="545" cy="68" r="${a?"9":"5.5"}" fill="#38bdf8" ${a?'filter="url(#t4Glow)"':""}/>
                    <rect x="478" y="38" width="134" height="20" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="${a?"2":"1"}"/>
                    <text x="545" y="52" fill="#38bdf8" font-size="9.5" font-weight="900" text-anchor="middle">1. NUTID (maler / vil)</text>
                </g>

                <!-- 2. DATID -->
                <g opacity="${l?"1":"0.25"}" style="cursor:pointer;" data-tense-click="datid">
                    <path d="M 540 80 Q 400 58 265 80" fill="none" stroke="#f87171" stroke-width="${l?"2.5":"1.5"}" stroke-dasharray="6 5"/>
                    <line x1="210" y1="82" x2="300" y2="82" stroke="#f87171" stroke-width="${l?"6":"3"}" stroke-linecap="round" ${l?'filter="url(#t4Glow)"':""}/>
                    <circle cx="255" cy="82" r="${l?"9":"5.5"}" fill="#f87171" ${l?'filter="url(#t4Glow)"':""}/>
                    <rect x="175" y="50" width="160" height="20" rx="6" fill="#0f172a" stroke="#f87171" stroke-width="${l?"2":"1"}"/>
                    <text x="255" y="64" fill="#f87171" font-size="9.5" font-weight="900" text-anchor="middle">2. DATID (tabte / boede / ville)</text>
                </g>

                <!-- 3. FØRNUTID -->
                <g opacity="${n?"1":"0.25"}" style="cursor:pointer;" data-tense-click="foernutid">
                    <circle cx="340" cy="120" r="5" fill="#fbbf24"/>
                    <line x1="340" y1="120" x2="533" y2="120" stroke="#fbbf24" stroke-width="${n?"6":"3"}" stroke-linecap="round" ${n?'filter="url(#t4Glow)"':""}/>
                    <polygon points="533,112 547,120 533,128" fill="#fbbf24" ${n?'filter="url(#t4Glow)"':""}/>
                    <rect x="358" y="92" width="170" height="20" rx="6" fill="#0f172a" stroke="#fbbf24" stroke-width="${n?"2":"1"}"/>
                    <text x="443" y="106" fill="#fbbf24" font-size="9.5" font-weight="900" text-anchor="middle">3. FØRNUTID (har tabt / er kørt)</text>
                </g>

                <!-- 4. FØRDATID -->
                <g opacity="${g?"1":"0.25"}" style="cursor:pointer;" data-tense-click="foerdatid">
                    <circle cx="85" cy="136" r="5" fill="#c084fc"/>
                    <line x1="85" y1="136" x2="243" y2="136" stroke="#c084fc" stroke-width="${g?"6":"3"}" stroke-linecap="round" ${g?'filter="url(#t4Glow)"':""}/>
                    <polygon points="243,128 257,136 243,144" fill="#c084fc" ${g?'filter="url(#t4Glow)"':""}/>
                    <rect x="82" y="108" width="164" height="20" rx="6" fill="#0f172a" stroke="#c084fc" stroke-width="${g?"2":"1"}"/>
                    <text x="164" y="122" fill="#c084fc" font-size="9.5" font-weight="900" text-anchor="middle">4. FØRDATID (havde/var kørt)</text>
                </g>
            </svg>
        `}function h(f){const a="width:100%; height:auto; display:block; background:radial-gradient(circle at 50% 20%, rgba(30,41,59,0.92), rgba(9,13,26,0.98)); border-radius:14px; border:1px solid rgba(148,163,184,0.2);";return f==="nutid"?`
                <svg viewBox="0 0 600 175" style="${a}">
                    <defs>
                        <radialGradient id="t4LiveGlow" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.35"/>
                            <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
                        </radialGradient>
                    </defs>
                    <line x1="30" y1="145" x2="570" y2="145" stroke="#334155" stroke-width="2.5"/>
                    <ellipse cx="300" cy="92" rx="215" ry="62" fill="url(#t4LiveGlow)" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="10 6">
                        <animate attributeName="stroke-dashoffset" from="32" to="0" dur="1.2s" repeatCount="infinite"/>
                    </ellipse>
                    <rect x="200" y="10" width="200" height="22" rx="11" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/>
                    <text x="300" y="25" fill="#38bdf8" font-size="11" font-weight="900" text-anchor="middle">NÆRHED • LIVE-SCENE HER OG NU</text>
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
                        <text x="0" y="32" fill="#ffffff" font-size="12" font-weight="900" text-anchor="middle">HANDLING</text>
                        <text x="0" y="50" fill="#4ade80" font-size="10.5" font-weight="800" text-anchor="middle">I GANG NU</text>
                    </g>
                </svg>
            `:f==="datid"?`
                <svg viewBox="0 0 600 175" style="${a}">
                    <line x1="30" y1="145" x2="570" y2="145" stroke="#334155" stroke-width="2.5"/>
                    <g transform="translate(95, 78)">
                        <circle cx="0" cy="10" r="11" fill="#94a3b8"/>
                        <path d="M -11 36 Q 0 22 11 36 L 11 65 L -11 65 Z" fill="#64748b"/>
                        <text x="0" y="82" fill="#94a3b8" font-size="11" font-weight="800" text-anchor="middle">Taleren (NU)</text>
                    </g>
                    <line x1="125" y1="94" x2="315" y2="94" stroke="#f87171" stroke-width="3" stroke-dasharray="8 6">
                        <animate attributeName="stroke-dashoffset" from="28" to="0" dur="1.1s" repeatCount="infinite"/>
                    </line>
                    <rect x="135" y="62" width="170" height="22" rx="11" fill="#0f172a" stroke="#f87171" stroke-width="1.5"/>
                    <text x="220" y="77" fill="#fca5a5" font-size="10" font-weight="900" text-anchor="middle">MENTAL / HØFLIG AFSTAND ➔</text>
                    <g transform="translate(330, 26)">
                        <rect x="0" y="0" width="225" height="110" rx="12" fill="rgba(239, 68, 68, 0.14)" stroke="#f87171" stroke-width="2.5"/>
                        <line x1="12" y1="12" x2="213" y2="12" stroke="#f87171" stroke-width="3.5" stroke-dasharray="8 7" opacity="0.65"/>
                        <line x1="12" y1="98" x2="213" y2="98" stroke="#f87171" stroke-width="3.5" stroke-dasharray="8 7" opacity="0.65"/>
                        <text x="112" y="45" fill="#fca5a5" font-size="11" font-weight="900" text-anchor="middle">BIOGRAFFILM & HØFLIGHED</text>
                        <text x="112" y="68" fill="#ffffff" font-size="12" font-weight="900" text-anchor="middle">"tabte brillerne" / "Var der andet?"</text>
                    </g>
                </svg>
            `:f==="foernutid"?`
                <svg viewBox="0 0 600 175" style="${a}">
                    <line x1="30" y1="145" x2="570" y2="145" stroke="#334155" stroke-width="2.5"/>
                    <g transform="translate(465, 62)" opacity="0.5">
                        <circle cx="0" cy="30" r="32" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 5"/>
                        <text x="0" y="27" fill="#cbd5e1" font-size="10" font-weight="800" text-anchor="middle">Førhen</text>
                        <text x="0" y="41" fill="#94a3b8" font-size="9.5" text-anchor="middle">(Handling)</text>
                    </g>
                    <path d="M 428 92 Q 335 58 252 88" fill="none" stroke="#fbbf24" stroke-width="4" stroke-dasharray="10 6">
                        <animate attributeName="stroke-dashoffset" from="0" to="32" dur="0.8s" repeatCount="infinite"/>
                    </path>
                    <polygon points="252,82 238,90 254,95" fill="#fbbf24"/>
                    <g transform="translate(95, 74)">
                        <circle cx="0" cy="12" r="12" fill="#fbbf24"/>
                        <path d="M -12 38 Q 0 24 12 38 L 12 68 L -12 68 Z" fill="#d97706"/>
                        <text x="0" y="86" fill="#fde68a" font-size="11" font-weight="900" text-anchor="middle">Taleren står i NU</text>
                    </g>
                    <g transform="translate(142, 28)">
                        <rect x="0" y="0" width="92" height="102" rx="8" fill="#f8fafc" stroke="#fbbf24" stroke-width="3">
                            <animate attributeName="stroke-width" values="2.5;4.5;2.5" dur="1.5s" repeatCount="infinite"/>
                        </rect>
                        <rect x="8" y="9" width="76" height="62" rx="4" fill="#0f172a"/>
                        <text x="46" y="36" fill="#fbbf24" font-size="10.5" font-weight="900" text-anchor="middle">POLAROID</text>
                        <text x="46" y="54" fill="#4ade80" font-size="10.5" font-weight="900" text-anchor="middle">STATUS NU!</text>
                        <text x="46" y="88" fill="#0f172a" font-size="10.5" font-weight="900" text-anchor="middle">HAR / ER</text>
                    </g>
                </svg>
            `:`
                <svg viewBox="0 0 600 175" style="${a}">
                    <line x1="30" y1="145" x2="570" y2="145" stroke="#334155" stroke-width="2.5"/>
                    <g transform="translate(75, 80)" opacity="0.55">
                        <circle cx="0" cy="10" r="10" fill="#94a3b8"/>
                        <path d="M -10 34 Q 0 22 10 34 L 10 62 L -10 62 Z" fill="#64748b"/>
                        <text x="0" y="78" fill="#94a3b8" font-size="10" font-weight="700" text-anchor="middle">NU</text>
                    </g>
                    <g transform="translate(300, 48)">
                        <rect x="-68" y="0" width="136" height="84" rx="12" fill="rgba(192, 132, 252, 0.16)" stroke="#c084fc" stroke-width="2.5"/>
                        <text x="0" y="28" fill="#e9d5ff" font-size="10.5" font-weight="900" text-anchor="middle">DATIDS-ANKER</text>
                        <text x="0" y="50" fill="#ffffff" font-size="11.5" font-weight="900" text-anchor="middle">"Da jeg kom..."</text>
                        <text x="0" y="70" fill="#c084fc" font-size="10" font-weight="800" text-anchor="middle">(Polaroid dengang)</text>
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
            `}let H="lines";function G(f){return H==="scenes"?h(f):k(f)}const j=[{id:"aha",label:"1. Overblik & eksempler"},{id:"kamera",label:"2. Vælg den rigtige tid (6)"},{id:"sporhunde",label:"3. Find tidsordet (6)"},{id:"duel",label:"4. Se forskellen (4)"}];let D=x&&x.subPath&&j.some(f=>f.id===x.subPath)?x.subPath:"aha";const u=document.createElement("div");u.className="vt4-tabs-nav",b.appendChild(u);const m=document.createElement("div");b.appendChild(m);function $(f){D=f;const a=B();x&&x.isEmbedded||history.pushState(null,"",`#/${a}/verber_tider_4/${f}`),u.innerHTML="",j.forEach(l=>{const n=document.createElement("button");n.type="button",n.className=`vt4-pill ${D===l.id?"active":""}`,n.textContent=l.label,n.onclick=()=>$(l.id),u.appendChild(n)}),m.innerHTML="",f==="aha"?R(m):f==="kamera"?A(m):f==="sporhunde"?p(m):f==="duel"&&E(m)}function R(f){let a="foernutid",l=!1,n=0;const g={nutid:{badge:"1. Nu (Nutid) · Sker lige nu eller som vane",color:"#38bdf8",metaphor:"Tæt på her og nu",rule:"Brug nutid om det, der sker lige nu, eller noget du plejer at gøre. I en butik kan nutid (»Hvad vil du have?«) dog lyde lidt hårdt.",examples:["Malerne maler huset lige nu.","Jeg bor i Danmark.","Hvad vil du have? (Meget direkte)"]},datid:{badge:"2. Før (Datid) · Fortid eller høflig afstand",color:"#f87171",metaphor:"Fortids-film eller høflig form",rule:"Brug datid: 1) Når du fortæller om noget i fortiden (»i går«), 2) Når noget er slut (»boede i 10 år«), eller 3) Når du vil spørge høfligt (»Var der andet?«).",examples:["Først gik han ind, og så så han et brev.","Helle boede i København i 10 år.","Var der andet? / Hvad ville du have?"]},foernutid:{badge:"3. Bro til nu (Førnutid · har / er)",color:"#fbbf24",metaphor:"Vigtigt for situationen lige nu",rule:"Brug førnutid, når noget skete før, men resultatet gælder LIGE NU - eller når noget startede før og stadig fortsætter i dag.",examples:["Jeg har tabt mine nøgler!","Bussen er kørt!","Helle har boet i København i 10 år."]},foerdatid:{badge:"4. Før-før (Førdatid · havde / var)",color:"#c084fc",metaphor:"Før fortiden",rule:"Brug førdatid, når noget allerede var sket FØR et tidspunkt i fortiden (»Da jeg kom, var bussen kørt«).",examples:["Da jeg nåede stoppestedet, var bussen kørt.","Han kunne ikke komme ind, for han havde tabt sine nøgler."]}},t=[{title:"1. Brillerne",a:"Han har tabt sine briller.",aTag:"Bro til nu (Førnutid)",aDesc:"Han mangler dem lige nu!",b:"Han tabte sine briller.",bTag:"Afsluttet før (Datid)",bDesc:"Det skete dengang - måske fandt han dem igen."},{title:"2. Bopæl i 10 år",a:"Helle har boet i København i 10 år.",aTag:"Bro til nu (Førnutid)",aDesc:"Hun bor stadig i København i dag.",b:"Helle boede i København i 10 år.",bTag:"Afsluttet før (Datid)",bDesc:"Det er slut - nu bor hun i en anden by."},{title:"3. I butikken",a:"Hvad vil du have?",aTag:"Nu (Direkte)",aDesc:"Meget direkte - kan lyde lidt hårdt.",b:"Hvad ville du have? / Var der andet?",bTag:"Afstand (Høflig datid)",bDesc:"Venligt og høfligt over for kunden."}],d=document.createElement("div");f.appendChild(d);function c(){const o=g[a],e=t[n];d.innerHTML=`
                <!-- TRIN 1: DIAGRAM -->
                <div class="vt4-card">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.8rem;">
                        <div>
                            <span style="font-size:0.72rem; font-weight:800; color:${o.color}; text-transform:uppercase; letter-spacing:0.06em;">Trin 1 · Klik på de 4 tider</span>
                            <h2 style="margin:0.15rem 0 0; font-size:1.22rem; font-weight:800; color:#f8fafc;">${o.badge}</h2>
                        </div>
                        <div style="display:flex; gap:0.4rem; flex-wrap:wrap; align-items:center;">
                            <button type="button" class="vt4-pill" id="vt4-toggle-vmode" style="padding:0.32rem 0.72rem; font-size:0.76rem;">
                                ${H==="scenes"?"Vis linjer":"Vis animation"}
                            </button>
                            <button type="button" class="vt4-pill" id="vt4-aha-why" style="padding:0.32rem 0.72rem; font-size:0.76rem; border-color:rgba(251,191,36,0.4); color:#fde68a;">
                                ${l?"Skjul regel":"? Hvorfor?"}
                            </button>
                        </div>
                    </div>

                    <div style="display:flex; gap:0.4rem; flex-wrap:wrap; margin-bottom:0.8rem;">
                        ${[{k:"nutid",l:"1. Nu (Nutid)",c:"#38bdf8"},{k:"datid",l:"2. Før (Datid)",c:"#f87171"},{k:"foernutid",l:"3. Bro til nu (har/er)",c:"#fbbf24"},{k:"foerdatid",l:"4. Før-før (havde/var)",c:"#c084fc"}].map(i=>`
                            <button type="button" class="vt4-pill ${a===i.k?"active":""}" data-tense-click="${i.k}">
                                ${i.l}
                            </button>
                        `).join("")}
                    </div>

                    <div class="vt4-diagram-wrap">
                        ${G(a)}
                    </div>

                    <div style="margin-top:0.85rem; background:#0f141b; border:1px solid rgba(203,213,225,0.12); border-left:3px solid ${o.color}; border-radius:10px; padding:0.75rem 0.95rem;">
                        <div style="display:flex; gap:0.45rem; flex-wrap:wrap; align-items:center;">
                            ${o.examples.map(i=>`
                                <button type="button" class="vt4-pill" data-speak-ex="${i}" style="padding:0.32rem 0.72rem; font-size:0.84rem;">
                                    ${F} <span>»${i}«</span>
                                </button>
                            `).join("")}
                        </div>
                        ${l?`
                            <div style="margin-top:0.7rem; padding-top:0.65rem; border-top:1px solid rgba(203,213,225,0.12); font-size:0.88rem; color:#cbd5e1; line-height:1.5;">
                                <strong style="color:${o.color};">${o.metaphor}:</strong> ${o.rule}
                            </div>
                        `:""}
                    </div>
                </div>

                <!-- TRIN 2: TIDSORD SOM HJÆLPER -->
                <div class="vt4-card">
                    <span style="font-size:0.72rem; font-weight:800; color:#7ec4ce; text-transform:uppercase; letter-spacing:0.06em;">Trin 2 · Tidsordene i sætningen</span>
                    <h2 style="margin:0.15rem 0 0.8rem; font-size:1.2rem; font-weight:800; color:#f8fafc;">Hvilke tidsord hører til Før (Datid) og Bro til nu (Førnutid)?</h2>
                    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(290px, 1fr)); gap:0.85rem;">
                        <div style="background:#0f141b; border:1px solid rgba(203,213,225,0.12); border-left:3px solid #f87171; border-radius:12px; padding:0.9rem 1rem;">
                            <div style="font-size:0.76rem; font-weight:800; color:#fca5a5; text-transform:uppercase;">Fast tid i fortiden → Datid</div>
                            <p style="font-size:0.83rem; color:#94a3b8; margin:0.25rem 0 0.6rem;">Tiden er helt afsluttet:</p>
                            <div style="display:flex; gap:0.38rem; flex-wrap:wrap;">
                                ${["i går","i morges","da jeg var barn","for tre dage siden","i 1998","kl. 14.00"].map(i=>`
                                    <span style="background:#1a212b; border:1px solid rgba(248,113,113,0.3); color:#e2e8f0; padding:0.25rem 0.6rem; border-radius:8px; font-size:0.8rem; font-weight:700;">${i}</span>
                                `).join("")}
                            </div>
                        </div>
                        <div style="background:#0f141b; border:1px solid rgba(203,213,225,0.12); border-left:3px solid #fbbf24; border-radius:12px; padding:0.9rem 1rem;">
                            <div style="font-size:0.76rem; font-weight:800; color:#fde68a; text-transform:uppercase;">Rækker op til nu → Førnutid (har / er)</div>
                            <p style="font-size:0.83rem; color:#94a3b8; margin:0.25rem 0 0.6rem;">Det handler om i dag eller indtil nu:</p>
                            <div style="display:flex; gap:0.38rem; flex-wrap:wrap;">
                                ${["i dag","i år","allerede","lige","i mange år (og stadig)","aldrig / nogensinde"].map(i=>`
                                    <span style="background:#1a212b; border:1px solid rgba(251,191,36,0.3); color:#e2e8f0; padding:0.25rem 0.6rem; border-radius:8px; font-size:0.8rem; font-weight:700;">${i}</span>
                                `).join("")}
                            </div>
                        </div>
                    </div>
                </div>

                <!-- TRIN 3: SAMMENLIGN TO SÆTNINGER -->
                <div class="vt4-card" style="margin-bottom:0;">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.8rem;">
                        <div>
                            <span style="font-size:0.72rem; font-weight:800; color:#4ade80; text-transform:uppercase; letter-spacing:0.06em;">Trin 3 · Se forskellen på betydningen</span>
                            <h2 style="margin:0.15rem 0 0; font-size:1.2rem; font-weight:800; color:#f8fafc;">To næsten ens sætninger - forskellig betydning</h2>
                        </div>
                        <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
                            ${t.map((i,w)=>`
                                <button type="button" class="vt4-pill ${n===w?"active":""}" data-pair-idx="${w}" style="padding:0.32rem 0.72rem; font-size:0.78rem;">
                                    ${i.title}
                                </button>
                            `).join("")}
                        </div>
                    </div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(290px, 1fr)); gap:0.85rem;">
                        <div style="background:#0f141b; border:1px solid rgba(203,213,225,0.12); border-left:3px solid #fbbf24; border-radius:12px; padding:0.9rem 1rem;">
                            <div style="font-size:0.72rem; font-weight:800; color:#fde68a; text-transform:uppercase;">${e.aTag}</div>
                            <div style="font-size:1.06rem; font-weight:800; color:#f8fafc; margin:0.28rem 0;">»${e.a}«</div>
                            <div style="font-size:0.85rem; color:#94a3b8;">→ ${e.aDesc}</div>
                        </div>
                        <div style="background:#0f141b; border:1px solid rgba(203,213,225,0.12); border-left:3px solid #f87171; border-radius:12px; padding:0.9rem 1rem;">
                            <div style="font-size:0.72rem; font-weight:800; color:#fca5a5; text-transform:uppercase;">${e.bTag}</div>
                            <div style="font-size:1.06rem; font-weight:800; color:#f8fafc; margin:0.28rem 0;">»${e.b}«</div>
                            <div style="font-size:0.85rem; color:#94a3b8;">→ ${e.bDesc}</div>
                        </div>
                    </div>
                </div>
            `;const r=d.querySelector("#vt4-toggle-vmode");r&&(r.onclick=()=>{H=H==="lines"?"scenes":"lines",c()});const s=d.querySelector("#vt4-aha-why");s&&(s.onclick=()=>{l=!l,c()}),d.querySelectorAll("[data-tense-click]").forEach(i=>{i.onclick=()=>{a=i.dataset.tenseClick,c()}}),d.querySelectorAll("[data-pair-idx]").forEach(i=>{i.onclick=()=>{n=Number(i.dataset.pairIdx),c()}}),d.querySelectorAll("[data-speak-ex]").forEach(i=>{i.onclick=()=>T(i.dataset.speakEx)})}c()}function A(f){const a=[{situation:"Du står foran din låste dør og kan ikke finde dine nøgler:",sentence:"Jeg kan ikke komme ind, for jeg ____ mine nøgler!",speak:"Jeg kan ikke komme ind, for jeg har tabt mine nøgler!",options:[{text:"har tabt",tense:"foernutid",correct:!0},{text:"tabte",tense:"datid",correct:!1}],targetTense:"foernutid",explain:"Du står ved døren LIGE NU uden nøgler - resultatet gælder nu → førnutid (har tabt)."},{situation:"Du arbejder i et bageri og vil spørge kunden høfligt:",sentence:"Værsgo, her er rugbrødet. ____ der andet?",speak:"Værsgo, her er rugbrødet. Var der andet?",options:[{text:"Er",tense:"nutid",correct:!1},{text:"Var",tense:"datid",correct:!0}],targetTense:"datid",explain:"På dansk bruger vi datid (»Var der andet? / Hvad ville du have?«) for at lyde venlige og høflige."},{situation:"Du fortæller om noget, der skete i går på gaden:",sentence:"Først åbnede han døren, så kiggede han ud, og pludselig ____ han en mand.",speak:"Først åbnede han døren, så kiggede han ud, og pludselig så han en mand.",options:[{text:"har set",tense:"foernutid",correct:!1},{text:"så",tense:"datid",correct:!0}],targetTense:"datid",explain:"Når du fortæller en afsluttet historie i fortiden (»Først…, så…«), bruger du datid (så)."},{situation:"En kollega spørger, om du vil have kaffe. Du siger pænt nej tak:",sentence:"Nej tak, jeg ____ lige kaffe.",speak:"Nej tak, jeg har lige drukket kaffe.",options:[{text:"har drukket",tense:"foernutid",correct:!0},{text:"drak",tense:"datid",correct:!1}],targetTense:"foernutid",explain:"Det betyder: »Jeg behøver ikke kaffe lige nu« - bro til nutiden → førnutid (har drukket)."},{situation:"Du kom for sent til toget i morges:",sentence:"Da jeg kom ned på perronen, ____ toget allerede.",speak:"Da jeg kom ned på perronen, var toget allerede kørt.",options:[{text:"er kørt",tense:"foernutid",correct:!1},{text:"var kørt",tense:"foerdatid",correct:!0}],targetTense:"foerdatid",explain:"Toget kørte FØR du kom derhen i morges → før-før / førdatid (var kørt)."},{situation:"Du kigger ud ad vinduet lige nu:",sentence:"Se! Naboen ____ sin nye bil ude på vejen.",speak:"Se! Naboen vasker sin nye bil ude på vejen.",options:[{text:"vasker",tense:"nutid",correct:!0},{text:"har vasket",tense:"foernutid",correct:!1}],targetTense:"nutid",explain:"»Se!« viser, at han er midt i det lige nu → nutid (vasker)."}];let l=0,n=null,g=0,t=!1,d="foernutid",c=!1;const o=document.createElement("div");f.appendChild(o);function e(){if(t){o.innerHTML=`
                    <div class="vt4-card" style="border-color:rgba(74,222,128,0.4);">
                        <div class="vt4-q-meta">
                            <span style="color:#86efac; text-transform:uppercase;">Øvelse gennemført</span>
                            <span>${g} / ${a.length} rigtige</span>
                        </div>
                        <p style="margin:0 0 0.85rem; color:#e2e8f0; font-size:0.94rem;">Godt gået! Du kan nu mærke forskellen på de 4 tider ud fra selve situationen.</p>
                        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                            <button type="button" class="vt4-pill" id="vt4-k-retry">Prøv igen ↻</button>
                            <button type="button" class="vt4-pill primary" id="vt4-k-next-tab">Videre til: Find tidsordet →</button>
                        </div>
                    </div>
                `,o.querySelector("#vt4-k-retry").onclick=()=>{l=0,n=null,g=0,t=!1,e()},o.querySelector("#vt4-k-next-tab").onclick=()=>$("sporhunde");return}const r=a[l],s=n!==null,i=s&&r.options[n].correct,w=r.options.find(z=>z.correct),N=s?r.sentence.replace("____",`<strong style="color:#4ade80; text-decoration:underline; text-underline-offset:3px;">${w.text}</strong>`):r.sentence.replace("____",'<span style="display:inline-block; min-width:4.5rem; border-bottom:2px solid #38bdf8; color:#7dd3fc; text-align:center;">____</span>');o.innerHTML=`
                <div class="vt4-card">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem; margin-bottom:0.55rem;">
                        <span style="font-size:0.72rem; font-weight:800; color:#7ec4ce; text-transform:uppercase; letter-spacing:0.06em;">
                            ${s?i?"Tidsdiagrammet bekræfter dit valg":"Se den rigtige tidslinje i diagrammet":"Tidsdiagram · Svar herunder for at se tidslinjen"}
                        </span>
                    </div>
                    <div class="vt4-diagram-wrap ${c?"vt4-flash":""}" id="vt4-k-diag">
                        ${k(d)}
                    </div>
                </div>

                <div class="vt4-card" style="margin-bottom:0;">
                    <div class="vt4-q-box">
                        <div class="vt4-q-meta">
                            <span style="color:#fbbf24; text-transform:uppercase; letter-spacing:0.05em;">Vælg den rigtige tid</span>
                            <span>${l+1} / ${a.length}</span>
                        </div>
                        <div style="font-size:0.88rem; color:#94a3b8; margin-bottom:0.4rem;">${r.situation}</div>
                        <div style="font-size:1.12rem; font-weight:800; color:#f8fafc; margin-bottom:0.9rem; line-height:1.5;">»${N}«</div>
                        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:0.55rem;">
                            ${r.options.map((z,M)=>{let C="vt4-opt-btn";return s&&(z.correct?C+=" correct":n===M&&(C+=" wrong")),`<button type="button" class="${C}" data-k-opt="${M}" ${s?"disabled":""}>${z.text}</button>`}).join("")}
                        </div>
                        ${s?`
                            <div style="margin-top:0.85rem; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.55rem; font-size:0.88rem; color:${i?"#86efac":"#fde68a"};">
                                <span>${i?"✓ Præcis! ":""}${r.explain}</span>
                                <div style="display:flex; gap:0.45rem; align-items:center;">
                                    <button type="button" class="vt4-pill" id="vt4-k-speak">${F} <span>Lyt</span></button>
                                    <button type="button" class="vt4-pill primary" id="vt4-k-next">${l<a.length-1?"Næste →":"Se resultat →"}</button>
                                </div>
                            </div>
                        `:""}
                    </div>
                </div>
            `,c=!1,o.querySelectorAll("[data-k-opt]").forEach(z=>{z.onclick=()=>{if(n!==null)return;n=Number(z.dataset.kOpt);const M=r.options[n].correct;M&&g++,d=r.targetTense,c=!M,e()}});const S=o.querySelector("#vt4-k-speak");S&&(S.onclick=()=>T(r.speak));const L=o.querySelector("#vt4-k-next");L&&(L.onclick=()=>{l<a.length-1?(l++,n=null):t=!0,e()})}e()}function p(f){const a=[{sent:"Jeg ____ en ny cykel i går.",speak:"Jeg købte en ny cykel i går.",clue:"i går",opts:["købte","har købt"],correct:0,tense:"datid",note:"»I går« er helt afsluttet → brug datid (købte)."},{sent:"Jeg ____ allerede tre kopper kaffe i dag.",speak:"Jeg har allerede drukket tre kopper kaffe i dag.",clue:"allerede … i dag",opts:["drak","har drukket"],correct:1,tense:"foernutid",note:"»Allerede« og »i dag« tæller op til lige nu → brug førnutid (har drukket)."},{sent:"Familien ____ til Odense i 1998.",speak:"Familien flyttede til Odense i 1998.",clue:"i 1998",opts:["flyttede","er flyttet"],correct:0,tense:"datid",note:"»I 1998« er et fast årstal i fortiden → brug datid (flyttede)."},{sent:"Bussen ____ lige - vi nåede den ikke.",speak:"Bussen er lige kørt - vi nåede den ikke.",clue:"lige",opts:["kørte","er kørt"],correct:1,tense:"foernutid",note:"»Er lige kørt« viser resultatet her og nu (bussen er væk)."},{sent:"Da jeg var barn, ____ vi altid ved stranden.",speak:"Da jeg var barn, badede vi altid ved stranden.",clue:"Da jeg var barn",opts:["badede","har badet"],correct:0,tense:"datid",note:"»Da jeg var barn« er afsluttet fortid → brug datid (badede)."},{sent:"Jeg ____ aldrig i Japan, men jeg vil gerne derhen.",speak:"Jeg har aldrig været i Japan, men jeg vil gerne derhen.",clue:"aldrig",opts:["var","har været"],correct:1,tense:"foernutid",note:"»Aldrig« handler om hele dit liv indtil i dag → brug førnutid (har været)."}];let l=0,n=null,g=0,t=!1,d="datid",c=!1;const o=document.createElement("div");f.appendChild(o);function e(){if(t){o.innerHTML=`
                    <div class="vt4-card" style="border-color:rgba(74,222,128,0.4);">
                        <div class="vt4-q-meta">
                            <span style="color:#86efac; text-transform:uppercase;">Tidsord-banen gennemført</span>
                            <span>${g} / ${a.length} rigtige</span>
                        </div>
                        <p style="margin:0 0 0.85rem; color:#e2e8f0; font-size:0.94rem;">Du kan nu bruge tidsordene som sikker ledetråd mellem datid og førnutid.</p>
                        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                            <button type="button" class="vt4-pill" id="vt4-s-retry">Prøv igen ↻</button>
                            <button type="button" class="vt4-pill primary" id="vt4-s-next-tab">Videre til: Se forskellen →</button>
                        </div>
                    </div>
                `,o.querySelector("#vt4-s-retry").onclick=()=>{l=0,n=null,g=0,t=!1,e()},o.querySelector("#vt4-s-next-tab").onclick=()=>$("duel");return}const r=a[l],s=n!==null,i=s&&n===r.correct,w=s?r.sent.replace("____",`<strong style="color:#4ade80; text-decoration:underline; text-underline-offset:3px;">${r.opts[r.correct]}</strong>`):r.sent.replace("____",'<span style="display:inline-block; min-width:4.5rem; border-bottom:2px solid #38bdf8; color:#7dd3fc; text-align:center;">____</span>');o.innerHTML=`
                <div class="vt4-card">
                    <div style="font-size:0.72rem; font-weight:800; color:#7ec4ce; text-transform:uppercase; letter-spacing:0.06em; margin-bottom:0.5rem;">
                        ${s?i?"Tidsdiagrammet bekræfter dit valg":"Se den rigtige tidslinje i diagrammet":"Kig på tidsordet i sætningen"}
                    </div>
                    <div class="vt4-diagram-wrap ${c?"vt4-flash":""}">
                        ${k(d)}
                    </div>
                </div>

                <div class="vt4-card" style="margin-bottom:0;">
                    <div class="vt4-q-box">
                        <div class="vt4-q-meta">
                            <span style="background:rgba(251,191,36,0.14); border:1px solid rgba(251,191,36,0.4); color:#fde68a; padding:0.18rem 0.6rem; border-radius:999px;">
                                Tidsord: »${r.clue}«
                            </span>
                            <span>${l+1} / ${a.length}</span>
                        </div>
                        <div style="font-size:1.12rem; font-weight:800; color:#f8fafc; margin-bottom:0.9rem; line-height:1.5;">»${w}«</div>
                        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:0.55rem;">
                            ${r.opts.map((L,z)=>{let M="vt4-opt-btn";return s&&(z===r.correct?M+=" correct":n===z&&(M+=" wrong")),`<button type="button" class="${M}" data-so="${z}" ${s?"disabled":""}>${L}</button>`}).join("")}
                        </div>
                        ${s?`
                            <div style="margin-top:0.85rem; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.55rem; font-size:0.88rem; color:${i?"#86efac":"#fde68a"};">
                                <span>${i?"✓ Præcis! ":""}${r.note}</span>
                                <div style="display:flex; gap:0.45rem; align-items:center;">
                                    <button type="button" class="vt4-pill" id="vt4-s-speak">${F} <span>Lyt</span></button>
                                    <button type="button" class="vt4-pill primary" id="vt4-s-next">${l<a.length-1?"Næste →":"Se resultat →"}</button>
                                </div>
                            </div>
                        `:""}
                    </div>
                </div>
            `,c=!1,o.querySelectorAll("[data-so]").forEach(L=>{L.onclick=()=>{if(n!==null)return;n=Number(L.dataset.so);const z=n===r.correct;z&&g++,d=r.tense,c=!z,e()}});const N=o.querySelector("#vt4-s-speak");N&&(N.onclick=()=>T(r.speak));const S=o.querySelector("#vt4-s-next");S&&(S.onclick=()=>{l<a.length-1?(l++,n=null):t=!0,e()})}e()}function E(f){const a=[{prompt:"Hvilken sætning betyder, at Helle STADIG bor i København i dag?",targetTense:"foernutid",opts:[{text:"»Helle boede i København i 10 år.«",ok:!1,why:"Datid = det er slut (hun bor der ikke længere)."},{text:"»Helle har boet i København i 10 år.«",ok:!0,why:"Førnutid (har boet) bygger bro til nu - hun bor der stadig."}]},{prompt:"Hvilken sætning betyder, at manden mangler sine briller LIGE NU?",targetTense:"foernutid",opts:[{text:"»Han har tabt sine briller.«",ok:!0,why:"Førnutid viser resultatet lige nu (han kan ikke se)."},{text:"»Han tabte sine briller.«",ok:!1,why:"Datid fortæller kun om dengang - måske fandt han dem igen."}]},{prompt:"Hvilken sætning lyder mest HØFLIG i en butik?",targetTense:"datid",opts:[{text:"»Hvad vil du have?«",ok:!1,why:"Nutid lyder her meget direkte og lidt hårdt."},{text:"»Hvad ville du have? / Var der andet?«",ok:!0,why:"Datid skaber venlig, høflig afstand på dansk."}]},{prompt:"Hvilken sætning betyder, at han allerede var VÆK, da jeg kom?",targetTense:"foerdatid",opts:[{text:"»Da jeg kom, gik han.«",ok:!1,why:"Her gik han i samme øjeblik, som jeg kom."},{text:"»Da jeg kom, var han gået.«",ok:!0,why:"Førdatid (var gået) betyder, at han gik FØR jeg kom."}]}];let l=0,n=null,g=0,t=!1,d="foernutid",c=!1;const o=document.createElement("div");f.appendChild(o);function e(){if(t){o.innerHTML=`
                    <div class="vt4-card" style="border-color:rgba(74,222,128,0.4);">
                        <div class="vt4-q-meta">
                            <span style="color:#86efac; text-transform:uppercase;">Del 1 gennemført · De 4 tider</span>
                            <span>${g} / ${a.length} rigtige</span>
                        </div>
                        <p style="margin:0 0 0.85rem; color:#e2e8f0; font-size:0.94rem;">
                            Du kan nu se, hvordan tiden ændrer betydningen. Næste skridt er at mærke forskellen på <strong>har</strong> og <strong>er</strong> i førnutid.
                        </p>
                        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                            <button type="button" class="vt4-pill" id="vt4-d-retry">Prøv igen ↻</button>
                            <button type="button" class="vt4-pill primary" id="vt4-d-next-part">Næste del: 2. Har eller er? →</button>
                        </div>
                    </div>
                `,o.querySelector("#vt4-d-retry").onclick=()=>{l=0,n=null,g=0,t=!1,e()},o.querySelector("#vt4-d-next-part").onclick=()=>y("verber_har_er");return}const r=a[l],s=n!==null,i=s&&r.opts[n].ok;o.innerHTML=`
                <div class="vt4-card">
                    <div class="vt4-diagram-wrap ${c?"vt4-flash":""}">
                        ${k(d)}
                    </div>
                </div>

                <div class="vt4-card" style="margin-bottom:0;">
                    <div class="vt4-q-box">
                        <div class="vt4-q-meta">
                            <span style="color:#4ade80; text-transform:uppercase; letter-spacing:0.05em;">Se forskellen · Vælg sætningen der passer</span>
                            <span>${l+1} / ${a.length}</span>
                        </div>
                        <div style="font-size:1.06rem; font-weight:800; color:#f8fafc; margin-bottom:0.9rem;">${r.prompt}</div>
                        <div style="display:flex; flex-direction:column; gap:0.55rem;">
                            ${r.opts.map((N,S)=>{let L="vt4-opt-btn";return s&&(N.ok?L+=" correct":n===S&&(L+=" wrong")),`<button type="button" class="${L}" data-do="${S}" ${s?"disabled":""}>${N.text}</button>`}).join("")}
                        </div>
                        ${s?`
                            <div style="margin-top:0.85rem; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.55rem; font-size:0.88rem; color:${i?"#86efac":"#fde68a"};">
                                <span>${i?"✓ Præcis! ":""}${r.opts[n].why}</span>
                                <button type="button" class="vt4-pill primary" id="vt4-d-next">${l<a.length-1?"Næste →":"Se resultat →"}</button>
                            </div>
                        `:""}
                    </div>
                </div>
            `,c=!1,o.querySelectorAll("[data-do]").forEach(N=>{N.onclick=()=>{if(n!==null)return;n=Number(N.dataset.do);const S=r.opts[n].ok;S&&g++,d=r.targetTense,c=!S,e()}});const w=o.querySelector("#vt4-d-next");w&&(w.onclick=()=>{l<a.length-1?(l++,n=null):t=!0,e()})}e()}$(D),q.appendChild(b)}function J(q,y,x={}){q.innerHTML="",document.body&&document.body.removeAttribute("data-verb-nuance");const b=document.createElement("div");b.className="view-container verber-gram-hub";const F='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';function T(t){if(!("speechSynthesis"in window)||!t)return;window.speechSynthesis.cancel();const d=new SpeechSynthesisUtterance(t);d.lang="da-DK",d.rate=.92,window.speechSynthesis.speak(d)}const I=document.createElement("style");I.textContent=`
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
    `,b.appendChild(I);const v=document.createElement("div");v.className="vg-nav-card",v.innerHTML=`
        <div style="display:flex; gap:0.45rem; flex-wrap:wrap; align-items:center;">
            <button type="button" class="vg-pill" id="vg-nav-back">← Dagens opgave</button>
            <button type="button" class="vg-pill active">Verbernes tider</button>
        </div>
        <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
            <button type="button" class="vg-pill" id="vg-nav-pob">Punktet &amp; broen →</button>
            <button type="button" class="vg-pill" id="vg-nav-top100">Top 100 Verber →</button>
        </div>
    `,v.querySelector("#vg-nav-back").onclick=()=>y("dagens_opgave"),v.querySelector("#vg-nav-pob").onclick=()=>y("punktet_og_broen",{from:"verber_grammatik"}),v.querySelector("#vg-nav-top100").onclick=()=>y("top100_verber"),b.appendChild(v);const _=document.createElement("div");_.className="vg-hero-card",_.innerHTML=`
        <span class="vg-hero-badge">${O("activity","",{size:14})} Verber i hverdagen · 4 trin</span>
        <h1>Verbernes tider</h1>
        <p>
            Mærk forskellen på <strong>nu</strong>, <strong>før</strong> og <strong>broen til nu</strong> - og se hvornår dansk bruger <em>har/er</em>, <em>ligger/lægger</em> og <em>ligger og læser</em>.
        </p>
    `,b.appendChild(_);const k=document.createElement("div");k.className="vg-path-bar",k.innerHTML=`
        <button type="button" class="vg-pill primary" data-path-route="verber_tider_4">1. De 4 tider</button>
        <span class="vg-path-arrow">→</span>
        <button type="button" class="vg-pill" data-path-route="verber_har_er">2. Har eller er?</button>
        <span class="vg-path-arrow">→</span>
        <button type="button" class="vg-pill" data-path-route="verber_kraft_hvile">3. Ro eller handling?</button>
        <span class="vg-path-arrow">→</span>
        <button type="button" class="vg-pill" data-path-route="verber_ligger_og_laeser">4. I gang (ligger og …)</button>
    `,k.querySelectorAll("[data-path-route]").forEach(t=>{t.onclick=()=>y(t.dataset.pathRoute)}),b.appendChild(k);const h=document.createElement("div");b.appendChild(h);function H(t){const d=t==="nutid",c=t==="datid"||t==="datid_hoeflig",o=t==="foernutid",e=t==="foerdatid";return`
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
                <line x1="255" y1="42" x2="255" y2="178" stroke="${c||e?"#f87171":"#64748b"}" stroke-width="${c||e?"2.5":"1.5"}" stroke-dasharray="4 4"/>
                <text x="255" y="192" fill="${c||e?"#fca5a5":"#cbd5e1"}" font-size="10" font-weight="900" text-anchor="middle">DENGANG (Fortid)</text>

                <!-- Lodret Anker 3: LIGE NU (x=545) -->
                <line x1="545" y1="42" x2="545" y2="178" stroke="${d||o?"#38bdf8":"#64748b"}" stroke-width="${d||o?"2.5":"1.5"}"/>
                <text x="545" y="192" fill="${d||o?"#38bdf8":"#cbd5e1"}" font-size="10.5" font-weight="900" text-anchor="middle">NU (Her står vi)</text>

                <!-- LINJE 1: NUTID -->
                <g opacity="${d?"1":"0.25"}" style="cursor:pointer;" data-svg-tense="nutid">
                    <line x1="505" y1="74" x2="585" y2="74" stroke="#38bdf8" stroke-width="${d?"6":"3"}" stroke-linecap="round" ${d?'filter="url(#lineGlow)"':""}/>
                    <circle cx="545" cy="74" r="${d?"10":"6"}" fill="#38bdf8" ${d?'filter="url(#lineGlow)"':""}/>
                    <rect x="478" y="42" width="134" height="22" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="${d?"2":"1"}"/>
                    <text x="545" y="57" fill="#38bdf8" font-size="10" font-weight="900" text-anchor="middle">1. NUTID (maler / vil)</text>
                </g>

                <!-- LINJE 2: DATID -->
                <g opacity="${c?"1":"0.25"}" style="cursor:pointer;" data-svg-tense="datid">
                    <path d="M 540 86 Q 400 62 265 86" fill="none" stroke="#f87171" stroke-width="${c?"2.5":"1.5"}" stroke-dasharray="6 5"/>
                    <line x1="210" y1="88" x2="300" y2="88" stroke="#f87171" stroke-width="${c?"6":"3"}" stroke-linecap="round" ${c?'filter="url(#lineGlow)"':""}/>
                    <circle cx="255" cy="88" r="${c?"10":"6"}" fill="#f87171" ${c?'filter="url(#lineGlow)"':""}/>
                    <rect x="175" y="54" width="160" height="22" rx="6" fill="#0f172a" stroke="#f87171" stroke-width="${c?"2":"1"}"/>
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
                <g opacity="${e?"1":"0.25"}" style="cursor:pointer;" data-svg-tense="foerdatid">
                    <circle cx="85" cy="144" r="5" fill="#c084fc"/>
                    <line x1="85" y1="144" x2="243" y2="144" stroke="#c084fc" stroke-width="${e?"6":"3"}" stroke-linecap="round" ${e?'filter="url(#lineGlow)"':""}/>
                    <polygon points="243,136 257,144 243,152" fill="#c084fc" ${e?'filter="url(#lineGlow)"':""}/>
                    <circle cx="255" cy="144" r="${e?"9":"5"}" fill="#e9d5ff"/>
                    <rect x="82" y="114" width="164" height="22" rx="6" fill="#0f172a" stroke="#c084fc" stroke-width="${e?"2":"1"}"/>
                    <text x="164" y="129" fill="#c084fc" font-size="10" font-weight="900" text-anchor="middle">4. FØRDATID (havde/var kørt)</text>
                </g>
            </svg>
        `}function G(t){const d=t===0,c=t===1,o=t===2;return`
            <svg viewBox="0 0 440 120">
                <defs>
                    <filter id="glow2" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
                    </filter>
                </defs>
                <line x1="20" y1="102" x2="420" y2="102" stroke="#334155" stroke-width="2"/>

                <g opacity="${d?"1":"0.28"}" style="cursor:pointer;" data-svg-harer="0">
                    <rect x="22" y="24" width="110" height="64" rx="10" fill="rgba(56,189,248,0.15)" stroke="#38bdf8" stroke-width="${d?"3":"1.5"}" ${d?'filter="url(#glow2)"':""}/>
                    <text x="77" y="46" fill="#38bdf8" font-size="10" font-weight="900" text-anchor="middle">1. HAR (Aktivitet)</text>
                    <line x1="40" y1="62" x2="114" y2="62" stroke="#38bdf8" stroke-width="${d?"5":"2.5"}" stroke-dasharray="8 4"/>
                    <text x="77" y="79" fill="#ffffff" font-size="9" font-weight="800" text-anchor="middle">Det man laver</text>
                </g>

                <g opacity="${c?"1":"0.28"}" style="cursor:pointer;" data-svg-harer="1">
                    <rect x="165" y="24" width="110" height="64" rx="10" fill="rgba(251,191,36,0.15)" stroke="#fbbf24" stroke-width="${c?"3":"1.5"}" ${c?'filter="url(#glow2)"':""}/>
                    <text x="220" y="46" fill="#fbbf24" font-size="10" font-weight="900" text-anchor="middle">2. ER (Skift)</text>
                    <line x1="220" y1="52" x2="220" y2="82" stroke="#fde68a" stroke-width="3"/>
                    <line x1="188" y1="66" x2="252" y2="66" stroke="#fbbf24" stroke-width="${c?"5":"2.5"}"/>
                    <text x="220" y="79" fill="#ffffff" font-size="9" font-weight="800" text-anchor="middle">Ny tilstand / sted</text>
                </g>

                <g opacity="${o?"1":"0.28"}" style="cursor:pointer;" data-svg-harer="2">
                    <rect x="308" y="24" width="110" height="64" rx="10" fill="rgba(74,222,128,0.15)" stroke="#4ade80" stroke-width="${o?"3":"1.5"}" ${o?'filter="url(#glow2)"':""}/>
                    <text x="363" y="46" fill="#4ade80" font-size="10" font-weight="900" text-anchor="middle">3. FORAN ORDET</text>
                    <circle cx="363" cy="63" r="8" fill="#4ade80"/>
                    <text x="363" y="81" fill="#ffffff" font-size="9" font-weight="800" text-anchor="middle">"et malet hus"</text>
                </g>
            </svg>
        `}function j(t){return`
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
        `}function D(t){return`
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
        `}function u(t){if(t==="nutid")return`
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
            `;if(t==="datid"||t==="datid_hoeflig"){const d=t==="datid_hoeflig";return`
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
                        ${d?"HØFLIG AFSTAND ➔":"AFSTAND I TID ➔"}
                    </text>

                    <g transform="translate(330, 26)">
                        <rect x="0" y="0" width="225" height="110" rx="12" fill="rgba(239, 68, 68, 0.14)" stroke="#f87171" stroke-width="2.5"/>
                        <line x1="12" y1="12" x2="213" y2="12" stroke="#f87171" stroke-width="3.5" stroke-dasharray="8 7" opacity="0.65"/>
                        <line x1="12" y1="98" x2="213" y2="98" stroke="#f87171" stroke-width="3.5" stroke-dasharray="8 7" opacity="0.65"/>
                        <text x="112" y="45" fill="#fca5a5" font-size="11" font-weight="900" text-anchor="middle">
                            ${d?"HØFLIG SPØRGEFORM":"DATID (FORTIDS-FILM)"}
                        </text>
                        <text x="112" y="68" fill="#ffffff" font-size="13" font-weight="900" text-anchor="middle">
                            ${d?'"Var der andet?" / "Ville du..."':"Afsluttet i fortiden"}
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
            `}function m(t){return t===0?`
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
            `}function $(t){return t?`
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
            `}function R(t){return t?`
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
            `}let A="lines",p="foernutid",E=!1,f=0,a=!0,l=!0;const n={nutid:{title:"1. Nu (Nutid) · Sker lige nu eller som vane",color:"#38bdf8",ex:"»Malerne maler huset nu.« / »Hvad vil du have?«",desc:"Vi er midt i situationen lige nu - eller taler om en fast vane."},datid:{title:"2. Før (Datid) · Afsluttet i fortiden",color:"#f87171",ex:"»Han tabte sine briller i går.« / »Helle boede i Kbh i 10 år.«",desc:"Tiden er helt forbi (f.eks. i går eller for 10 år siden)."},datid_hoeflig:{title:"2. Høflig afstand (Datid) · Venlig spørgeform lige nu",color:"#f87171",ex:"»Var der andet?« / »Hvad ville du have?«",desc:"På dansk bruger man ofte datid for at skabe venlig, høflig afstand."},foernutid:{title:"3. Bro til nu (Førnutid · har / er)",color:"#fbbf24",ex:"»Han har tabt sine briller!« / »Bussen er kørt!«",desc:"Det skete før, men resultatet gælder LIGE NU."},foerdatid:{title:"4. Før-før (Førdatid · havde / var)",color:"#c084fc",ex:"»Da jeg kom til stoppestedet, var bussen kørt.«",desc:"Bussen kørte, FØR jeg kom derhen i går."}};function g(){const t=n[p]||n.foernutid,d=A==="scenes";h.innerHTML=`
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
                            ${d?"Vis linjer":"Vis animation"}
                        </button>
                        <button type="button" class="vg-pill" id="vg-tense-why" style="padding:0.32rem 0.72rem; font-size:0.76rem; border-color:rgba(251,191,36,0.4); color:#fde68a;">
                            ${E?"Skjul regel":"? Hvorfor?"}
                        </button>
                        <button type="button" class="vg-pill primary" data-route="verber_tider_4">
                            Åbn De 4 tider &amp; øvelser →
                        </button>
                    </div>
                </div>

                <div class="vg-svg-viewport">
                    ${d?u(p):H(p)}
                </div>

                <div style="background:#0f141b; border:1px solid rgba(203,213,225,0.12); border-left:3px solid ${t.color}; padding:0.7rem 0.95rem; border-radius:10px; margin-bottom:${E?"0.6rem":"0.85rem"}; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
                    <div style="font-size:0.98rem; font-weight:800; color:#f8fafc;">${t.ex}</div>
                    <button type="button" class="vg-pill" id="vg-speak-tense" style="padding:0.3rem 0.7rem; font-size:0.78rem;">${F} <span>Lyt</span></button>
                </div>

                ${E?`
                    <div style="background:#0f141b; border-left:3px solid #fbbf24; border-radius:8px; padding:0.6rem 0.9rem; margin-bottom:0.85rem; font-size:0.86rem; color:#cbd5e1;">
                        ${t.desc}
                    </div>
                `:""}

                <!-- 4 KORT MED HVERDAGS-KONTRASTER -->
                <div class="vg-tense-grid">
                    <div class="vg-m-cell ${p==="nutid"?"active":""}" style="--cell-color:#38bdf8;" data-tense="nutid">
                        <div style="font-weight:800; color:#7dd3fc; font-size:0.88rem;">1. Nu (Nutid)</div>
                        <div style="font-size:0.8rem; color:#94a3b8;">Sker lige nu: <em>»Malerne maler huset«</em></div>
                    </div>
                    <div class="vg-m-cell ${p==="datid"||p==="datid_hoeflig"?"active":""}" style="--cell-color:#f87171;" data-tense="datid">
                        <div style="font-weight:800; color:#fca5a5; font-size:0.88rem;">2. Før (Datid)</div>
                        <div style="display:flex; gap:0.35rem; flex-wrap:wrap; margin-top:0.2rem;">
                            <button type="button" class="vg-sub-btn ${p==="datid"?"active":""}" data-tense="datid">Fortid</button>
                            <button type="button" class="vg-sub-btn ${p==="datid_hoeflig"?"active":""}" data-tense="datid_hoeflig">Høflig form</button>
                        </div>
                    </div>
                    <div class="vg-m-cell ${p==="foernutid"?"active":""}" style="--cell-color:#fbbf24;" data-tense="foernutid">
                        <div style="font-weight:800; color:#fde68a; font-size:0.88rem;">3. Bro til nu (har / er)</div>
                        <div style="font-size:0.8rem; color:#94a3b8;">Resultat nu: <em>»Han har tabt brillerne«</em></div>
                    </div>
                    <div class="vg-m-cell ${p==="foerdatid"?"active":""}" style="--cell-color:#c084fc;" data-tense="foerdatid">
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
                            <button type="button" class="vg-pill" data-toggle-vmode="1" style="padding:0.26rem 0.6rem; font-size:0.74rem;">${d?"Linjer":"Animation"}</button>
                            <button type="button" class="vg-pill primary" data-route="verber_har_er" style="padding:0.28rem 0.72rem; font-size:0.76rem;">Øvelser →</button>
                        </div>
                    </div>
                    <div class="vg-svg-viewport">${d?m(f):G(f)}</div>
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
                            <button type="button" class="vg-pill" data-toggle-vmode="1" style="padding:0.26rem 0.6rem; font-size:0.74rem;">${d?"Linjer":"Animation"}</button>
                            <button type="button" class="vg-pill primary" data-route="verber_kraft_hvile" style="padding:0.28rem 0.72rem; font-size:0.76rem;">Øvelser →</button>
                        </div>
                    </div>
                    <div class="vg-svg-viewport">${d?$(a):j(a)}</div>
                    <div style="display:flex; flex-direction:column; gap:0.4rem;">
                        <button type="button" class="vg-sent-btn ${a?"active":""}" style="--btn-color:#f87171;" data-c3="1">
                            <span style="font-size:0.7rem; color:#fca5a5; font-weight:800; text-transform:uppercase;">Handling · Du flytter en ting</span>
                            <span style="font-size:0.84rem; font-weight:700;">»Jeg lægger bogen / sætter koppen«</span>
                        </button>
                        <button type="button" class="vg-sent-btn ${a?"":"active"}" style="--btn-color:#38bdf8;" data-c3="0">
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
                            <button type="button" class="vg-pill" data-toggle-vmode="1" style="padding:0.26rem 0.6rem; font-size:0.74rem;">${d?"Linjer":"Animation"}</button>
                            <button type="button" class="vg-pill primary" data-route="verber_ligger_og_laeser" style="padding:0.28rem 0.72rem; font-size:0.76rem;">Øvelser →</button>
                        </div>
                    </div>
                    <div class="vg-svg-viewport">${d?R(l):D(l)}</div>
                    <div style="display:flex; flex-direction:column; gap:0.4rem;">
                        <button type="button" class="vg-sent-btn ${l?"active":""}" style="--btn-color:#4ade80;" data-c4="1">
                            <span style="font-size:0.7rem; color:#86efac; font-weight:800; text-transform:uppercase;">I gang lige nu · Krop + handling</span>
                            <span style="font-size:0.84rem; font-weight:700;">»Jeg ligger og læser« / »sidder og spiser«</span>
                        </button>
                        <button type="button" class="vg-sent-btn ${l?"":"active"}" style="--btn-color:#38bdf8;" data-c4="0">
                            <span style="font-size:0.7rem; color:#7dd3fc; font-weight:800; text-transform:uppercase;">Kort info / vane</span>
                            <span style="font-size:0.84rem; font-weight:700;">»Jeg læser en bog«</span>
                        </button>
                    </div>
                </div>
            </div>
        `,h.querySelectorAll("[data-toggle-vmode]").forEach(e=>{e.onclick=()=>{A=A==="lines"?"scenes":"lines",g()}});const c=h.querySelector("#vg-tense-why");c&&(c.onclick=()=>{E=!E,g()}),h.querySelectorAll("[data-tense], [data-svg-tense]").forEach(e=>{e.onclick=r=>{r.stopPropagation(),p=e.dataset.tense||e.dataset.svgTense,g()}});const o=h.querySelector("#vg-speak-tense");o&&(o.onclick=()=>T(t.ex.replace(/[»«]/g,""))),h.querySelectorAll("[data-c2], [data-svg-harer]").forEach(e=>{e.onclick=()=>{f=Number(e.dataset.c2??e.dataset.svgHarer),g()}}),h.querySelectorAll("[data-c3], [data-svg-force]").forEach(e=>{e.onclick=()=>{a=(e.dataset.c3??e.dataset.svgForce)==="1",g()}}),h.querySelectorAll("[data-c4], [data-svg-aspect]").forEach(e=>{e.onclick=()=>{l=(e.dataset.c4??e.dataset.svgAspect)==="1",g()}}),h.querySelectorAll("[data-route]").forEach(e=>{e.onclick=()=>y(e.dataset.route)})}g(),q.appendChild(b)}function Y(q,y,x={}){q.innerHTML="",V(U());const b=document.createElement("div");b.className="view-container sansning-station-view";let F="indkoersel_sne",T=!1;const I=[{key:"indkoersel_sne",title:"Indkørslen og bilen",icon:"🚗",left:{x:42,y:84,word:"har ryddet",sent:"Vi har ryddet indkørslen for sne.",exp:"Førnutid peger tæt ind mod nutiden: se de rene mursten lige foran kameraet her og nu."},right:{x:37,y:74,word:"kørte",sent:"Bilen kørte ind i indkørslen i går aftes.",exp:'Datid sætter kikkerten på et afsluttet tidspunkt ("i går aftes"), som er adskilt fra vores nu.'},aha:"<strong>Har ryddet</strong> (førnutid) zoomer ind på resultatet, der gælder lige nu. <strong>Kørte</strong> (datid) flytter blikket ud til et fjernt, afsluttet tidspunkt."},{key:"varme_te",title:"Ilden i pejsen og aftenens te",icon:"🫖",left:{x:52,y:12,word:"har tændt",sent:"Vi har tændt op, så her er varmt nu.",exp:"Røgen stiger stadig op af skorstenen lige nu. Handlingen rækker direkte ind i vores nutid."},right:{x:59,y:47,word:"lavede",sent:"De lavede varm te, da han kom hjem i går.",exp:"Scenen hører hjemme i den lukkede kikkert fra i går aftes – uden tråd til nuet."},aha:"Når virkningen stadig kan ses eller mærkes i rummet nu, bruger dansk førnutid (<strong>har tændt</strong>). Når et tidsrum er lukket, bruger vi datid (<strong>lavede</strong>)."},{key:"sne_vejr",title:"Sneen og vejret",icon:"❄️",left:{x:24,y:60,word:"har sneet",sent:"Det har sneet i nat – se istapperne nu!",exp:"Førnutid forbinder nattens snefald med den hvide have, der ligger foran os lige nu."},right:{x:36,y:24,word:"sneede",sent:"Det sneede voldsomt i stormen i går aftes.",exp:'Tidsudtryk som "i går aftes" eller "sidste vinter" lukker scenen bagud i datid.'},aha:"Tidsord med afstand (<em>i går, sidste år, dengang</em>) kræver datid. Når fokus er på sporet lige her og nu, bruges førnutid."},{key:"kat_ankomst",title:"Katten i karmen og gæsten ved døren",icon:"🐱",left:{x:41,y:51,word:"har lagt sig",sent:"Katten har lagt sig til at sove i vinduet.",exp:"Den ligger der stadig foran os nu: førnutid holder kameraet tæt på nutiden."},right:{x:76,y:50,word:"ankom",sent:"Han ankom sent til huset den aften.",exp:'"Den aften" er en tydelig afstandsmarkør. Kikkerten er rettet mod en afsluttet aften.'},aha:"Førnutid svarer til kameraet i din egen stue lige nu; datid svarer til at bladre i et fotoalbum fra en bestemt aften."},{key:"post_lygter",title:"Posten i dag vs. lygterne i mørket",icon:"📮",left:{x:91,y:69,word:"har været",sent:"Postbuddet har allerede været her i dag.",exp:"I dag er et tidsrum, som vi stadig befinder os inde i: derfor bruger dansk nærhedsformen førnutid."},right:{x:49,y:74,word:"lyste",sent:"Bilens lygter lyste gennem mørket dengang.",exp:'"Dengang" peger langt tilbage fra nuet ind i et helt afsluttet tidsrum i datid.'},aha:"En god tommelfingerregel for tids-deiksis: Er du stadig inde i tidsrummet (<em>i dag, i år</em>) = <strong>har været</strong>. Er tidsrummet lukket ude på afstand (<em>i går, sidste år, dengang</em>) = <strong>var / lyste</strong>."}],v=[{prompt:'Du kigger på din rene cykel i indkørslen lige nu og siger: "Jeg ... lige min cykel!"',options:["har vasket","vaskede"],correct:"har vasket",expl:'Ordet "lige" og resultatet lige foran dig viser nærhed til nutiden: førnutid ("har vasket").'},{prompt:'Du fortæller om sidste sommerferie på Bornholm: "Vi ... hver dag på stranden sidste år."',options:["har badet","badede"],correct:"badede",expl:'"Sidste år" er et helt afsluttet tidsrum langt fra nutiden, så kameraet kigger i datid ("badede").'},{prompt:'Din ven træder ind ad døren i stuen nu: "Er du sulten?" – "Nej tak, jeg ... allerede!"',options:["har spist","spiste"],correct:"har spist",expl:'Førnutid ("har spist") har direkte relevans for situationen lige nu: du er mæt i dette øjeblik.'},{prompt:'Klokken er 15 nu. Du møder en ven, I aftaler biograf i aften: "Jeg ... filmen klokken 19 i går."',options:["har set","så"],correct:"så",expl:'Et præcist lukket tidspunkt i fortiden ("klokken 19 i går") kræver datid ("så") på dansk.'},{prompt:'Dagen i dag er stadig i gang, og du tjekker indbakken: "Hun ... mig tre beskeder i dag."',options:["har sendt","sendte"],correct:"har sendt",expl:'Da "i dag" stadig er vores åbne nutidsrum, bruges førnutid ("har sendt") til at holde oplevelsen tæt på nuet.'},{prompt:'Når du læser et eventyr op, starter tiden i en lukket kikkert langt væk: "Der ... engang en konge."',options:["har boet","boede"],correct:"boede",expl:'"Engang" placerer hele scenen fjernt fra nutiden i fortidens lukkede kikkert (datid: "boede").'}],_=document.createElement("style");_.textContent=`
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
            border-color: #f59e0b;
            background: rgba(30, 41, 59, 0.9);
            transform: translateX(-2px);
        }

        .ss-station-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            background: rgba(245, 158, 11, 0.15);
            border: 1px solid rgba(245, 158, 11, 0.45);
            border-radius: 999px;
            padding: 0.35rem 0.85rem;
            font-size: 0.8rem;
            font-weight: 800;
            color: #fde68a;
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
            background: linear-gradient(135deg, #f59e0b 20%, #ffffff 60%, #38bdf8 100%);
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
            background: linear-gradient(135deg, #d97706, #b45309);
            color: #ffffff;
            box-shadow: 0 0 16px rgba(217, 119, 6, 0.4);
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
            border: 1.5px solid rgba(245, 158, 11, 0.35);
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
            border-color: #f59e0b;
            color: #ffffff;
        }
        .pure-toggle-btn.active {
            background: rgba(217, 119, 6, 0.3);
            border-color: #f59e0b;
            color: #fde68a;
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
        .stage-half-header.cool {
            color: #7dd3fc;
            border: 1.5px solid rgba(56, 189, 248, 0.6);
            background: rgba(12, 74, 110, 0.85);
        }
        .stage-half-header.warm {
            color: #fed7aa;
            border: 1.5px solid rgba(245, 158, 11, 0.6);
            background: rgba(180, 83, 9, 0.85);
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
        .stage-half.left-half .ss-hotspot {
            background: #0284c7;
        }
        .stage-half.right-half .ss-hotspot {
            background: #d97706;
        }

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
            background: #38bdf8 !important;
            box-shadow: 0 0 20px rgba(56, 189, 248, 0.9);
        }
        .stage-half.right-half .ss-hotspot.partner-active {
            background: #fbbf24 !important;
            box-shadow: 0 0 20px rgba(251, 191, 36, 0.9);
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
            border-color: #f59e0b;
            color: #ffffff;
        }
        .ss-strip-btn.active {
            background: rgba(217, 119, 6, 0.35);
            border-color: #f59e0b;
            color: #ffffff;
            box-shadow: 0 0 12px rgba(245, 158, 11, 0.3);
        }

        /* Detail Inspector Card */
        .adj-detail-card {
            background: linear-gradient(145deg, rgba(30, 41, 59, 0.95), rgba(15, 23, 42, 0.98));
            border-radius: 20px;
            border: 1.5px solid rgba(245, 158, 11, 0.4);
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
            border: 1.5px solid rgba(245, 158, 11, 0.5);
            color: #fde68a;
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
            background: rgba(245, 158, 11, 0.2);
            border-color: #fbbf24;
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
        .ss-contrast-box.tilstand {
            background: linear-gradient(145deg, rgba(12, 74, 110, 0.25), rgba(15, 23, 42, 0.85));
            border: 1.5px solid rgba(56, 189, 248, 0.45);
        }
        .ss-contrast-box.forvandling {
            background: linear-gradient(145deg, rgba(180, 83, 9, 0.25), rgba(15, 23, 42, 0.85));
            border: 1.5px solid rgba(245, 158, 11, 0.45);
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
        .ss-contrast-box.tilstand .ss-box-badge {
            background: rgba(56, 189, 248, 0.2);
            color: #7dd3fc;
        }
        .ss-contrast-box.forvandling .ss-box-badge {
            background: rgba(245, 158, 11, 0.2);
            color: #fde68a;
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
        .ss-contrast-box.tilstand .ss-box-verb-highlight {
            background: rgba(56, 189, 248, 0.25);
            color: #38bdf8;
            border-bottom: 2px solid #38bdf8;
        }
        .ss-contrast-box.forvandling .ss-box-verb-highlight {
            background: rgba(245, 158, 11, 0.25);
            color: #fbbf24;
            border-bottom: 2px solid #fbbf24;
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
            border: 1px dashed rgba(245, 158, 11, 0.45);
            border-radius: 12px;
            padding: 0.85rem 1.15rem;
            font-size: 0.92rem;
            color: #fde68a;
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
        .ss-embedded-subnav {
            display: flex;
            gap: 0.6rem;
            margin-bottom: 1.2rem;
            justify-content: center;
            flex-wrap: wrap;
        }

        /* Quiz styles */
        .ss-quiz-card {
            background: linear-gradient(145deg, rgba(30, 41, 59, 0.9), rgba(15, 23, 42, 0.95));
            border: 1.5px solid rgba(245, 158, 11, 0.4);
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
            border-color: #f59e0b;
            background: rgba(245, 158, 11, 0.15);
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
            background: linear-gradient(135deg, #d97706, #b45309);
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
    `,b.appendChild(_);const k=document.createElement("div");k.className="ss-top-bar";const h=document.createElement("button");h.className="ss-back-btn",h.innerHTML=x&&x.from==="overview"?"← Tilbage til sansningsoversigten":x&&x.from==="flade1"?"← Tilbage til hovedflade 1":"← Tilbage til hovedflade 2",h.onclick=()=>{x&&x.from==="overview"?y("grammatik_sansning"):x&&x.from==="flade1"?y("sansning_flade1"):y("sansning_flade2")},k.appendChild(h);const H=document.createElement("span");H.className="ss-station-badge",H.innerHTML="Station 3.5 • Tempus og tidens rum",k.appendChild(H),b.appendChild(k);const G=document.createElement("div");G.className="ss-hero",G.innerHTML=`
        <h1>Tempus og tidens rum: nærhed (førnutid) vs. afstand (datid)</h1>
        <p>
            Her sammenligner du ikke ro mod bevægelse, men <strong>kameraets tidsafstand</strong>:
            <strong>Nutid og førnutid</strong> holder blikket tæt på nuet (resultatet står lige foran dig), mens
            <strong>datid og førdatid</strong> placerer scenen fjernt i fortidens lukkede kikkert (<em>i går, dengang, sidste år</em>).
        </p>
        <div style="max-width: 860px; margin: 1rem auto 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 0.85rem; text-align: left;">
            <div style="background: #5C0812; border: 1.5px solid #38bdf8; border-radius: 14px; padding: 0.9rem 1.1rem;">
                <div style="font-size: 0.78rem; font-weight: 800; color: #38bdf8; text-transform: uppercase; margin-bottom: 0.25rem;">Nærhed: Tæt på nutiden</div>
                <div style="color: #ffffff; font-weight: 700; font-size: 0.96rem;">Nutid og førnutid ("Jeg spiser" / "Jeg har ryddet")</div>
                <div style="color: #FFC9CD; font-size: 0.84rem; margin-top: 0.25rem;">Tidsrummet er stadig åbent, eller resultatet rækker direkte ind i vores nu lige nu.</div>
            </div>
            <div style="background: #5C0812; border: 1.5px solid #fb923c; border-radius: 14px; padding: 0.9rem 1.1rem;">
                <div style="font-size: 0.78rem; font-weight: 800; color: #fb923c; text-transform: uppercase; margin-bottom: 0.25rem;">Afstand: Fjernt fra nutiden</div>
                <div style="color: #ffffff; font-weight: 700; font-size: 0.96rem;">Datid og førdatid ("Jeg spiste" / "Bilen kørte i går")</div>
                <div style="color: #FFC9CD; font-size: 0.84rem; margin-top: 0.25rem;">Tidsklokken er lukket. Du kigger gennem kikkerten ind i en afsluttet fortid på afstand.</div>
            </div>
        </div>
    `,b.appendChild(G);const j=document.createElement("div");j.className="ss-tabs-nav",j.innerHTML=`
        <button class="ss-tab-btn active" data-tab="tab_kontrast">
            1. Førnutid (nærhed) vs. datid (afstand)
        </button>
        <button class="ss-tab-btn" data-tab="tab_quiz">
            2. Træningsbane: førnutid vs. datid
        </button>
        <button class="ss-tab-btn" data-tab="tab_engine">
            3. Det store tidslinje-værksted
        </button>
    `,b.appendChild(j);const D=document.createElement("div"),u=document.createElement("div");u.className="ss-tab-panel active",u.id="panel-kontrast",u.innerHTML=`
        <div class="contrast-canvas-card">
            <div class="contrast-control-bar">
                <div class="contrast-instruction">
                    Klik på et motiv på venstre side (tæt på nuet i førnutid) for at sammenligne med højre side (fjernt i datid).
                </div>
                <button class="pure-toggle-btn" id="pure-toggle-btn">
                    Ren visning: <strong id="pure-status-label">Fra</strong>
                </button>
            </div>

            <div class="contrast-split-stage" id="split-stage">
                <!-- VENSTRE HALVDEL: FØRNUTID (TÆT PÅ NUTIDEN) -->
                <div class="stage-half left-half">
                    <div class="stage-half-header cool">Venstre: Førnutid (tæt på nuet)</div>
                    <img src="assets/sansning_verber_tider_venstre.jpg" alt="Dagslysscenen nu: indkørslen er ryddet og resultatet ses her og nu (førnutid)" class="stage-half-img" />
                    <div id="left-hotspots-container"></div>
                </div>

                <!-- HØJRE HALVDEL: DATID (FJERNT I KIKKERTEN) -->
                <div class="stage-half right-half">
                    <div class="stage-half-header warm">Højre: Datid (fjernt i kikkerten)</div>
                    <img src="assets/sansning_verber_tider_hoejre.jpg" alt="Bilen kørte ind i stormen i går aftes som lukket fortid på afstand (datid)" class="stage-half-img" />
                    <div id="right-hotspots-container"></div>
                </div>
            </div>

            <div class="ss-hotspots-strip" id="hotspots-strip"></div>
        </div>

        <div class="adj-detail-card" id="detail-card"></div>
    `,D.appendChild(u);const m=document.createElement("div");m.className="ss-tab-panel",m.id="panel-quiz";let $=0,R=0;function A(){const e=v[$];if($>=v.length){m.innerHTML=`
                <div class="ss-quiz-card" style="text-align: center;">
                    <h2 style="font-size: 1.8rem; margin: 0.5rem 0 1rem; color: #fde68a;">
                        Træningsbane gennemført!
                    </h2>
                    <p style="font-size: 1.1rem; color: #cbd5e1; margin-bottom: 1.5rem;">
                        Du fik <strong>${R} af ${v.length}</strong> rigtige!
                    </p>
                    <button class="ss-back-btn" id="btn-restart-quiz" style="margin: 0 auto; background: #d97706;">
                        Tag træningsbanen igen
                    </button>
                </div>
            `,m.querySelector("#btn-restart-quiz").onclick=()=>{$=0,R=0,A()};return}m.innerHTML=`
            <div class="ss-quiz-card">
                <div class="ss-quiz-progress">
                    <span>Opgave ${$+1} af ${v.length}</span>
                    <span>Score: ${R} rigtige</span>
                </div>
                
                <div class="ss-quiz-question-box">
                    "${e.prompt}"
                </div>

                <div class="ss-quiz-options">
                    ${e.options.map(i=>{let w=i;return i==="havde været"&&(w="havde været (stabil tilstand i fortid)"),i==="var blevet"&&(w="var blevet (selve forvandlingen/omslaget)"),`<button class="ss-quiz-opt-btn" data-val="${i}">${w}</button>`}).join("")}
                </div>

                <div class="ss-quiz-feedback" id="quiz-feedback"></div>

                <button class="ss-quiz-next-btn" id="quiz-next-btn">
                    Næste opgave →
                </button>
            </div>
        `;const r=m.querySelector("#quiz-feedback"),s=m.querySelector("#quiz-next-btn");m.querySelectorAll(".ss-quiz-opt-btn").forEach(i=>{i.onclick=()=>{m.querySelectorAll(".ss-quiz-opt-btn").forEach(N=>N.disabled=!0),i.getAttribute("data-val")===e.correct?(R++,i.classList.add("correct"),r.className="ss-quiz-feedback show correct",r.innerHTML=`<strong>Fremragende!</strong> ${e.expl}`):(i.classList.add("wrong"),m.querySelector(`[data-val="${e.correct}"]`).classList.add("correct"),r.className="ss-quiz-feedback show wrong",r.innerHTML=`<strong>Prøv at mærke forskellen:</strong> Det rigtige er <em>"${e.correct}"</em>. ${e.expl}`),s.style.display="inline-flex"}}),s.onclick=()=>{$++,A()}}A(),D.appendChild(m);const p=document.createElement("div");p.className="ss-tab-panel",p.id="panel-engine",p.innerHTML=`
        <div class="ss-embedded-wrapper">
            <div style="text-align: center; margin-bottom: 1.2rem;">
                <span style="font-size: 0.85rem; font-weight: 800; color: #fde68a; text-transform: uppercase;">
                    Det komplette grammatik-værksted (100% bevaret)
                </span>
                <h2 style="font-size: 1.6rem; margin: 0.3rem 0; color: #ffffff;">
                    De 4 tider og interaktive tidslinjer
                </h2>
                <p style="color: #cbd5e1; font-size: 0.95rem; max-width: 720px; margin: 0 auto;">
                    Herunder finder du alle vores detaljerede diagrammer, sporhunde-øvelser og kameravinkler.
                </p>
            </div>
            
            <div class="ss-embedded-subnav">
                <button class="ss-strip-btn active" id="btn-sub-tider4">
                    De 4 tider (nutid, datid, førnutid, førdatid)
                </button>
                <button class="ss-strip-btn" id="btn-sub-hub">
                    Verber grammatik-hub (statisk linje vs. animerede scener)
                </button>
            </div>

            <div id="embedded-module-mount"></div>
        </div>
    `;const E=p.querySelector("#embedded-module-mount");function f(e){E.innerHTML="",e==="tider4"?K(E,y,{isEmbedded:!0}):J(E,y,{})}p.querySelector("#btn-sub-tider4").onclick=e=>{p.querySelectorAll(".ss-embedded-subnav .ss-strip-btn").forEach(r=>r.classList.remove("active")),e.target.classList.add("active"),f("tider4")},p.querySelector("#btn-sub-hub").onclick=e=>{p.querySelectorAll(".ss-embedded-subnav .ss-strip-btn").forEach(r=>r.classList.remove("active")),e.target.classList.add("active"),f("hub")},f("tider4"),D.appendChild(p),b.appendChild(D);const a=u.querySelector("#left-hotspots-container"),l=u.querySelector("#right-hotspots-container"),n=u.querySelector("#hotspots-strip"),g=u.querySelector("#detail-card"),t=u.querySelector("#pure-toggle-btn"),d=u.querySelector("#split-stage");t.onclick=()=>{T=!T,d.classList.toggle("pure-mode",T),t.classList.toggle("active",T),t.querySelector("#pure-status-label").textContent=T?"TIL":"FRA"};function c(e,r="left"){F=e;const s=I.find(i=>i.key===e);s&&(a.querySelectorAll(".ss-hotspot").forEach(i=>{i.classList.remove("active","partner-active"),i.dataset.key===e&&(r==="left"?i.classList.add("active"):i.classList.add("partner-active"))}),l.querySelectorAll(".ss-hotspot").forEach(i=>{i.classList.remove("active","partner-active"),i.dataset.key===e&&(r==="right"?i.classList.add("active"):i.classList.add("partner-active"))}),n.querySelectorAll(".ss-strip-btn").forEach(i=>{i.classList.toggle("active",i.dataset.key===e)}),g.innerHTML=`
            <div class="adj-detail-header">
                <div class="adj-title-group">
                    <span class="adj-main-word">${s.title}</span>
                </div>
                <div class="adj-modpol-pill" id="card-swap-btn" title="Klik for at skifte tidsperspektiv">
                    <span>${r==="left"?"Skift til afstand (datid)":"Skift til nærhed (førnutid)"}</span>
                    <strong>${r==="left"?s.right.word+" ➔":s.left.word+" ➔"}</strong>
                </div>
            </div>

            <div class="adj-congruence-grid">
                <!-- Venstre halvdel: førnutid (nærhed / tæt på nutiden) -->
                <div class="ss-contrast-box tilstand">
                    <span class="ss-box-badge">Venstre: Førnutid (nærhed til nutiden)</span>
                    <div class="ss-box-sent-row">
                        <span class="ss-box-sent">
                            ${s.left.sent.replace(s.left.word,`<span class="ss-box-verb-highlight">${s.left.word}</span>`)}
                        </span>
                    </div>
                    <div class="ss-box-exp">${s.left.exp}</div>
                </div>

                <!-- Højre halvdel: datid (afstand / lukket kikkert) -->
                <div class="ss-contrast-box forvandling">
                    <span class="ss-box-badge">Højre: Datid (fjernt i kikkerten)</span>
                    <div class="ss-box-sent-row">
                        <span class="ss-box-sent">
                            ${s.right.sent.replace(s.right.word,`<span class="ss-box-verb-highlight">${s.right.word}</span>`)}
                        </span>
                    </div>
                    <div class="ss-box-exp">${s.right.exp}</div>
                </div>
            </div>

            <div class="ss-insp-aha">
                <span><strong>Tids-nøglen:</strong> ${s.aha}</span>
            </div>
        `,g.querySelector("#card-swap-btn").onclick=()=>{c(e,r==="left"?"right":"left")})}function o(){a.innerHTML="",l.innerHTML="",n.innerHTML="",I.forEach(e=>{const r=document.createElement("button");r.className="ss-hotspot",r.style.left=`${e.left.x}%`,r.style.top=`${e.left.y}%`,r.dataset.key=e.key,r.innerHTML=e.icon,r.title=`${e.title} (Førnutid / nærhed: ${e.left.word})`,r.onclick=()=>c(e.key,"left"),a.appendChild(r);const s=document.createElement("button");s.className="ss-hotspot",s.style.left=`${e.right.x}%`,s.style.top=`${e.right.y}%`,s.dataset.key=e.key,s.innerHTML=e.icon,s.title=`${e.title} (Datid / afstand: ${e.right.word})`,s.onclick=()=>c(e.key,"right"),l.appendChild(s);const i=document.createElement("button");i.className="ss-strip-btn",i.dataset.key=e.key,i.innerHTML=`${e.icon} ${e.title.split(" ")[0]}`,i.onclick=()=>c(e.key,"left"),n.appendChild(i)}),c(F,"left")}o(),j.querySelectorAll(".ss-tab-btn").forEach(e=>{e.onclick=()=>{j.querySelectorAll(".ss-tab-btn").forEach(s=>s.classList.remove("active")),e.classList.add("active");const r=e.getAttribute("data-tab");D.querySelectorAll(".ss-tab-panel").forEach(s=>s.classList.remove("active")),r==="tab_kontrast"?u.classList.add("active"):r==="tab_quiz"?m.classList.add("active"):r==="tab_engine"&&p.classList.add("active")}}),q.appendChild(b)}export{Y as renderSansningVerberTiderView};
