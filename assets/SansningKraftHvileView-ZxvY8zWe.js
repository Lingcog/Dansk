import{g as B}from"./translations-bundle-D79NwlJG.js";import{n as C,p as V}from"./index-3k8s5oVd.js";function G(S,L,v={}){S.innerHTML="",C(V());const b=document.createElement("div");b.className="view-container verber-krafthvile-view";const _=document.createElement("style");_.textContent=`
        .verber-krafthvile-view {
            max-width: 1120px;
            margin: 0 auto;
            padding: 1rem 1.15rem 4.5rem;
            color: #f8fafc;
            font-family: var(--vp-font-family, 'Outfit', sans-serif);
        }
        .vkh-top-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.1rem;
        }
        .vkh-back-btn {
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
        .vkh-back-btn:hover {
            border-color: #f87171;
        }
        .vkh-hero {
            text-align: center;
            margin-bottom: 1.4rem;
        }
        .vkh-hero h1 {
            font-size: 2.05rem;
            font-weight: 900;
            color: #ffffff !important;
            margin: 0.3rem 0 0.45rem;
        }
        .vkh-hero p {
            color: #fecaca;
            font-size: 0.98rem;
            max-width: 760px;
            margin: 0 auto;
            line-height: 1.5;
        }
        .vkh-tabs-nav {
            display: flex;
            gap: 0.55rem;
            flex-wrap: wrap;
            justify-content: center;
            margin-bottom: 1.5rem;
        }
        .vkh-tab-btn {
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
        .vkh-tab-btn.active {
            background: linear-gradient(135deg, #ef4444, #b91c1c);
            border-color: #fde68a;
            color: #ffffff;
            box-shadow: 0 6px 18px rgba(239, 68, 68, 0.35);
        }
        .vkh-card {
            background: rgba(15, 23, 42, 0.92);
            border: 1.5px solid rgba(248, 113, 113, 0.3);
            border-radius: 20px;
            padding: 1.35rem;
            margin-bottom: 1.35rem;
            box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
        }
        .vkh-opt-btn {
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
        .vkh-opt-btn:hover:not(:disabled) {
            border-color: #fde68a;
        }
        .vkh-opt-btn.correct {
            background: rgba(22, 163, 74, 0.28);
            border-color: #4ade80;
            color: #ffffff;
        }
        .vkh-opt-btn.wrong {
            background: rgba(220, 38, 38, 0.28);
            border-color: #f87171;
            color: #fecaca;
        }
    `,b.appendChild(_);const w=document.createElement("div");w.className="vkh-top-bar";const E=document.createElement("button");E.className="vkh-back-btn",E.innerHTML="← Tilbage til Verber-oversigten",E.onclick=()=>L("verber_grammatik"),w.appendChild(E),b.appendChild(w);const z=document.createElement("div");z.className="vkh-hero",z.innerHTML=`
        <div style="display:inline-flex; align-items:center; gap:0.4rem; padding:0.28rem 0.85rem; border-radius:999px; background:rgba(248,113,113,0.16); border:1px solid rgba(248,113,113,0.45); color:#fca5a5; font-size:0.76rem; font-weight:900; text-transform:uppercase;">
            Del 3 • Bevægelse eller i ro?
        </div>
        <h1>Lægger / ligger • Sætter / sidder • Stiller / står</h1>
        <p>
            Lær forskellen på når <strong>man flytter noget</strong> (lægger, sætter, stiller), og når <strong>tingen er i ro</strong> (ligger, sidder, står).
        </p>
    `,b.appendChild(z);function q(e){return`
            <svg viewBox="0 0 680 148" style="width:100%; height:auto; display:block; background:radial-gradient(circle at 50% 20%, rgba(30,41,59,0.92), rgba(9,13,26,0.98)); border-radius:14px; border:1px solid rgba(148,163,184,0.2);">
                <defs>
                    <filter id="khGlow" x="-25%" y="-25%" width="150%" height="150%">
                        <feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
                    </filter>
                </defs>
                <line x1="35" y1="120" x2="645" y2="120" stroke="#475569" stroke-width="2.5"/>

                <!-- VENSTRE SIDE: BEVÆGELSE (MAN FLYTTER NOGET) -->
                <g opacity="${e?"1":"0.25"}" style="cursor:pointer;" data-force-click="1">
                    <rect x="30" y="18" width="285" height="86" rx="12" fill="rgba(248,113,113,0.12)" stroke="#f87171" stroke-width="${e?"3":"1.5"}" ${e?'filter="url(#khGlow)"':""}/>
                    <text x="172" y="38" fill="#fca5a5" font-size="10.5" font-weight="900" text-anchor="middle">1. BEVÆGELSE (Man flytter en ting)</text>
                    <circle cx="68" cy="68" r="10" fill="#f87171"/>
                    <line x1="84" y1="68" x2="255" y2="68" stroke="#f87171" stroke-width="${e?"6":"3"}" stroke-linecap="round"/>
                    <polygon points="255,60 272,68 255,76" fill="#f87171"/>
                    <text x="172" y="92" fill="#ffffff" font-size="9.5" font-weight="800" text-anchor="middle">lægger • sætter • stiller • væltede vasen</text>
                </g>

                <!-- HØJRE SIDE: I RO (TINGEN ER PÅ PLADS) -->
                <g opacity="${e?"0.25":"1"}" style="cursor:pointer;" data-force-click="0">
                    <rect x="365" y="18" width="285" height="86" rx="12" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="${e?"1.5":"3"}" ${e?"":'filter="url(#khGlow)"'}/>
                    <text x="507" y="38" fill="#7dd3fc" font-size="10.5" font-weight="900" text-anchor="middle">2. I RO (Tingen er på plads)</text>
                    <line x1="415" y1="72" x2="600" y2="72" stroke="#38bdf8" stroke-width="${e?"3":"6"}" stroke-linecap="round"/>
                    <circle cx="507" cy="72" r="9" fill="#38bdf8"/>
                    <text x="507" y="92" fill="#ffffff" font-size="9.5" font-weight="800" text-anchor="middle">ligger • sidder • står • vasen væltede</text>
                </g>
            </svg>
        `}let k="lines";function H(e){const i="width:100%; height:auto; display:block; background:radial-gradient(circle at 50% 20%, rgba(30,41,59,0.92), rgba(9,13,26,0.98)); border-radius:14px; border:1px solid rgba(148,163,184,0.2);";return e?`
                <svg viewBox="0 0 420 120" style="${i}">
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
                <svg viewBox="0 0 420 120" style="${i}">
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
            `}const T=[{id:"aha",label:"1. Overblik: Flytter noget vs. I ro"},{id:"nutid",label:"2. Øvelse 1: Nutid (lægger/ligger m.fl.)"},{id:"datid",label:"3. Øvelse 2: Datid & førnutid (lagde/lå m.fl.)"},{id:"builder",label:"4. Øvelse 3: Byg sætninger"}];let $=v&&v.subPath&&T.some(e=>e.id===v.subPath)?v.subPath:"aha";const y=document.createElement("div");y.className="vkh-tabs-nav",b.appendChild(y);const m=document.createElement("div");b.appendChild(m);function h(e){$=e;const i=B();v&&v.isEmbedded||history.pushState(null,"",`#/${i}/verber_kraft_hvile/${e}`),y.innerHTML="",T.forEach(a=>{const r=document.createElement("button");r.className=`vkh-tab-btn ${$===a.id?"active":""}`,r.textContent=a.label,r.onclick=()=>h(a.id),y.appendChild(r)}),m.innerHTML="",e==="aha"?x(m):e==="nutid"?N(m):e==="datid"?j(m):e==="builder"&&M(m)}function x(e){let i=!0;const a=document.createElement("div");e.appendChild(a);function r(){a.innerHTML=`
                <div class="vkh-card">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.75rem;">
                        <span style="font-size:0.76rem; font-weight:900; color:#fde68a; text-transform:uppercase;">Klik på Bevægelse eller I ro i diagrammet:</span>
                        <div style="display:flex; gap:0.45rem; flex-wrap:wrap; align-items:center;">
                            <button class="vkh-back-btn" id="vkh-toggle-vmode" style="border-color:#fde68a; color:#fde68a; background:rgba(30,41,59,0.95);">
                                ${k==="scenes"?"📐 Vis linjer":"🎬 Vis animation"}
                            </button>
                            <button class="vkh-back-btn" data-force-click="1" style="border-color:${i?"#f87171":"#475569"};">1. Bevægelse (Man flytter en ting)</button>
                            <button class="vkh-back-btn" data-force-click="0" style="border-color:${i?"#475569":"#38bdf8"};">2. I ro (Tingen er på plads)</button>
                        </div>
                    </div>
                    ${k==="scenes"?H(i):q(i)}
                </div>

                <!-- DET STORE PAR-SKEMA -->
                <div class="vkh-card">
                    <span style="font-size:0.75rem; font-weight:900; color:#f87171; text-transform:uppercase;">De 3 vigtige par</span>
                    <h2 style="margin:0.2rem 0 0.85rem; font-size:1.3rem; font-weight:900;">Man flytter noget (lægger/sætter/stiller) vs. Tingen er i ro (ligger/sidder/står)</h2>
                    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(310px, 1fr)); gap:0.9rem;">
                        <div style="background:rgba(248,113,113,0.1); border:1.5px solid #f87171; border-radius:14px; padding:1rem;">
                            <div style="font-size:0.78rem; font-weight:900; color:#fca5a5;">BEVÆGELSE (Man flytter NOGET)</div>
                            <div style="margin-top:0.55rem; display:flex; flex-direction:column; gap:0.55rem; font-size:0.9rem;">
                                <div><strong style="color:#ffffff;">1. Vandret: at lægge</strong> (lægger – <u>lagde</u> – <u>har lagt</u>)<br><em>"Jeg lægger bogen på bordet."</em></div>
                                <div><strong style="color:#ffffff;">2. På plads: at sætte</strong> (sætter – <u>satte</u> – <u>har sat</u>)<br><em>"Han sætter koppen på bakken."</em></div>
                                <div><strong style="color:#ffffff;">3. Oprejst: at stille</strong> (stiller – <u>stillede</u> – <u>har stillet</u>)<br><em>"Hun stiller cyklen op ad muren."</em></div>
                            </div>
                        </div>
                        <div style="background:rgba(56,189,248,0.1); border:1.5px solid #38bdf8; border-radius:14px; padding:1rem;">
                            <div style="font-size:0.78rem; font-weight:900; color:#7dd3fc;">I RO (Tingen er allerede på plads)</div>
                            <div style="margin-top:0.55rem; display:flex; flex-direction:column; gap:0.55rem; font-size:0.9rem;">
                                <div><strong style="color:#ffffff;">1. Vandret: at ligge</strong> (ligger – <u>lå</u> – <u>har ligget</u>)<br><em>"Bogen ligger på bordet."</em></div>
                                <div><strong style="color:#ffffff;">2. På plads: at sidde</strong> (sidder – <u>sad</u> – <u>har siddet</u>)<br><em>"Han sidder i sofaen / Nøglen sidder i døren."</em></div>
                                <div><strong style="color:#ffffff;">3. Oprejst: at stå</strong> (står – <u>stod</u> – <u>har stået</u>)<br><em>"Cyklen står op ad muren."</em></div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- VÆLTEDE VASEN VS. VASEN VÆLTEDE -->
                <div class="vkh-card" style="margin-bottom:0;">
                    <span style="font-size:0.75rem; font-weight:900; color:#fbbf24; text-transform:uppercase;">Samme ord - to betydninger (Vælte og knække)</span>
                    <h2 style="margin:0.2rem 0 0.85rem; font-size:1.3rem; font-weight:900;">"Katten væltede vasen (har væltet)" vs. "Vasen væltede (er væltet)"</h2>
                    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(310px, 1fr)); gap:0.9rem;">
                        <div style="background:rgba(30,41,59,0.85); border-left:4px solid #f87171; border-radius:12px; padding:1rem;">
                            <div style="font-size:0.78rem; font-weight:900; color:#f87171;">NÅR NOGEN VÆLTER EN TING (Brug HAR)</div>
                            <div style="font-size:1.05rem; font-weight:800; color:#ffffff; margin:0.35rem 0;">"Katten væltede vasen." → "Katten <u>har</u> væltet vasen."</div>
                            <div style="font-size:0.86rem; color:#cbd5e1;">"Drengen knækkede grenen." → "Drengen <u>har</u> knækket grenen."</div>
                        </div>
                        <div style="background:rgba(30,41,59,0.85); border-left:4px solid #fbbf24; border-radius:12px; padding:1rem;">
                            <div style="font-size:0.78rem; font-weight:900; color:#fbbf24;">NÅR TINGEN SELV VÆLTER (Brug ER)</div>
                            <div style="font-size:1.05rem; font-weight:800; color:#ffffff; margin:0.35rem 0;">"Vasen væltede." → "Vasen <u>er</u> væltet."</div>
                            <div style="font-size:0.86rem; color:#cbd5e1;">"Grenen knækkede." → "Grenen <u>er</u> knækket."</div>
                        </div>
                    </div>
                </div>
            `;const l=a.querySelector("#vkh-toggle-vmode");l&&(l.onclick=()=>{k=k==="lines"?"scenes":"lines",r()}),a.querySelectorAll("[data-force-click]").forEach(s=>{s.onclick=()=>{i=s.dataset.forceClick==="1",r()}})}r()}function N(e){const i=[{sent:"1. Jeg ___ altid mine nøgler på bordet.",opts:["lægger (Man flytter noget)","ligger (I ro)"],correct:0,caus:!0,why:"Du flytter nøglerne → lægger."},{sent:"2. Mine nøgler ___ på bordet.",opts:["lægger","ligger (I ro på plads)"],correct:1,caus:!1,why:"Nøglerne er i ro på bordet → ligger."},{sent:"3. Tjeneren ___ to glas vand på bordet.",opts:["sætter / stiller (Flytter noget)","sidder / står"],correct:0,caus:!0,why:"Tjeneren flytter de to glas vand → sætter/stiller."},{sent:"4. Der ___ to glas vand på bordet.",opts:["stiller","står (I ro)"],correct:1,caus:!1,why:"Glassene er i ro på bordet → står."},{sent:"5. Hvor ___ du din cykel, når du er i skole?",opts:["stiller / sætter (Flytter noget)","står / sidder"],correct:0,caus:!0,why:"Du sætter/stiller din cykel et sted."},{sent:"6. Børnene ___ stille på stolene og lytter.",opts:["sætter","sidder (I ro)"],correct:1,caus:!1,why:"Børnene er i ro på stolene → sidder."}];let a=!0;const r={},l=document.createElement("div");e.appendChild(l);function s(){l.innerHTML=`
                <div class="vkh-card">
                    ${q(a)}
                </div>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(460px, 1fr)); gap:1rem;">
                    ${i.map((o,d)=>{const u=r[d];return`
                            <div class="vkh-card" style="margin-bottom:0;">
                                <div style="font-size:1.08rem; font-weight:900; color:#ffffff; margin-bottom:0.75rem;">${o.sent}</div>
                                <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.55rem;">
                                    ${o.opts.map((n,c)=>{let t="vkh-opt-btn";return u!==void 0&&(c===o.correct?t+=" correct":u===c&&(t+=" wrong")),`<button class="${t}" data-ni="${d}" data-no="${c}">${n}</button>`}).join("")}
                                </div>
                                ${u!==void 0?`<div style="margin-top:0.65rem; font-size:0.85rem; color:#cbd5e1;">${o.why}</div>`:""}
                            </div>
                        `}).join("")}
                </div>
            `,l.querySelectorAll("[data-ni]").forEach(o=>{o.onclick=()=>{const d=Number(o.dataset.ni);r[d]=Number(o.dataset.no),a=i[d].caus,s()}})}s()}function j(e){const i=[{sent:"1. I går ___ jeg mig tidligt i seng.",opts:['lagde (af at lægge + "mig")',"lå (af at ligge)"],correct:0,why:'Når der står "mig" efter verbet, bruges lægge → lagde mig.'},{sent:"2. Jeg ___ i sengen og læste indtil kl. 23.",opts:["lagde","lå (af at ligge – i ro)"],correct:1,why:"Du er i ro i sengen → lå."},{sent:"3. Hvor har du ___ bilnøglerne?",opts:["lagt (af at lægge)","ligget (af at ligge)"],correct:0,why:"Du har flyttet bilnøglerne → har lagt."},{sent:"4. Hundens legetøj har ___ ude i haven hele natten.",opts:["lagt","ligget (af at ligge – i ro)"],correct:1,why:"Legetøjet har været i ro i haven → har ligget."},{sent:"5. Pas på gulvet! Vasen ___ på bordet, og vandet løb ud.",opts:["har væltet","er væltet (Vasen væltede selv)"],correct:1,why:"Når vasen selv vælter (ny tilstand) → Vasen ER væltet."},{sent:"6. Hunden løb ind i stuen og ___ blomstervasen!",opts:["har væltet (Hunden væltede vasen)","er væltet"],correct:0,why:"Når hunden vælter en ting → Hunden HAR væltet vasen."}],a={},r=document.createElement("div");e.appendChild(r);function l(){r.innerHTML=`
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(460px, 1fr)); gap:1rem;">
                    ${i.map((s,o)=>{const d=a[o];return`
                            <div class="vkh-card" style="margin-bottom:0;">
                                <div style="font-size:1.08rem; font-weight:900; color:#ffffff; margin-bottom:0.75rem;">${s.sent}</div>
                                <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.55rem;">
                                    ${s.opts.map((u,n)=>{let c="vkh-opt-btn";return d!==void 0&&(n===s.correct?c+=" correct":d===n&&(c+=" wrong")),`<button class="${c}" data-di="${o}" data-do="${n}">${u}</button>`}).join("")}
                                </div>
                                ${d!==void 0?`<div style="margin-top:0.65rem; font-size:0.85rem; color:#cbd5e1;">${s.why}</div>`:""}
                            </div>
                        `}).join("")}
                </div>
            `,r.querySelectorAll("[data-di]").forEach(s=>{s.onclick=()=>{a[Number(s.dataset.di)]=Number(s.dataset.do),l()}})}l()}function M(e){const i=[{hint:"1. Man lægger en ting på bordet:",correct:["Jeg","lægger","bogen","på","bordet"]},{hint:"2. Bogen er i ro på bordet:",correct:["Bogen","ligger","på","bordet"]},{hint:"3. Katten vælter vasen (brug har):",correct:["Katten","har","væltet","vasen"]},{hint:"4. Vasen er væltet (brug er):",correct:["Vasen","er","væltet","på","gulvet"]}],a=document.createElement("div");e.appendChild(a),i.forEach(r=>{const l=document.createElement("div");l.className="vkh-card";const s=[...r.correct].sort(()=>Math.random()-.5);let o=[];function d(){const u=o.length===r.correct.length&&o.every((n,c)=>n===r.correct[c]);l.innerHTML=`
                    <div style="font-weight:900; color:#fde68a; margin-bottom:0.6rem;">${r.hint}</div>
                    <div style="min-height:48px; background:rgba(15,23,42,0.85); border:1.5px dashed ${u?"#4ade80":"#64748b"}; border-radius:12px; padding:0.65rem; display:flex; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.75rem;">
                        ${o.map((n,c)=>`<button class="vkh-opt-btn" data-rm="${c}" style="padding:0.4rem 0.8rem;">${n}</button>`).join("")}
                    </div>
                    <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                        ${s.map((n,c)=>{const t=o.includes(n);return`<button class="vkh-opt-btn" data-add="${c}" ${t?'disabled style="opacity:0.3;"':'style="padding:0.45rem 0.85rem;"'}>${n}</button>`}).join("")}
                    </div>
                    ${u?`<div style="margin-top:0.65rem; color:#4ade80; font-weight:900;">✓ Perfekt: "${r.correct.join(" ")}"</div>`:""}
                `,l.querySelectorAll("[data-add]").forEach(n=>{n.onclick=()=>{o.push(s[Number(n.dataset.add)]),d()}}),l.querySelectorAll("[data-rm]").forEach(n=>{n.onclick=()=>{o.splice(Number(n.dataset.rm),1),d()}})}d(),a.appendChild(l)})}h($),S.appendChild(b)}function I(S,L,v={}){S.innerHTML="",C(V());const b=document.createElement("div");b.className="view-container verber-liggerlaeser-view";const _=document.createElement("style");_.textContent=`
        .verber-liggerlaeser-view {
            max-width: 1120px;
            margin: 0 auto;
            padding: 1rem 1.15rem 4.5rem;
            color: #f8fafc;
            font-family: var(--vp-font-family, 'Outfit', sans-serif);
        }
        .vll-top-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.1rem;
        }
        .vll-back-btn {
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
        .vll-back-btn:hover {
            border-color: #f87171;
        }
        .vll-hero {
            text-align: center;
            margin-bottom: 1.4rem;
        }
        .vll-hero h1 {
            font-size: 2.05rem;
            font-weight: 900;
            color: #ffffff !important;
            margin: 0.3rem 0 0.45rem;
        }
        .vll-hero p {
            color: #fecaca;
            font-size: 0.98rem;
            max-width: 760px;
            margin: 0 auto;
            line-height: 1.5;
        }
        .vll-tabs-nav {
            display: flex;
            gap: 0.55rem;
            flex-wrap: wrap;
            justify-content: center;
            margin-bottom: 1.5rem;
        }
        .vll-tab-btn {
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
        .vll-tab-btn.active {
            background: linear-gradient(135deg, #ef4444, #b91c1c);
            border-color: #fde68a;
            color: #ffffff;
            box-shadow: 0 6px 18px rgba(239, 68, 68, 0.35);
        }
        .vll-card {
            background: rgba(15, 23, 42, 0.92);
            border: 1.5px solid rgba(248, 113, 113, 0.3);
            border-radius: 20px;
            padding: 1.35rem;
            margin-bottom: 1.35rem;
            box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
        }
        .vll-opt-btn {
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
        .vll-opt-btn:hover:not(:disabled) {
            border-color: #fde68a;
        }
        .vll-opt-btn.correct {
            background: rgba(22, 163, 74, 0.28);
            border-color: #4ade80;
            color: #ffffff;
        }
        .vll-opt-btn.wrong {
            background: rgba(220, 38, 38, 0.28);
            border-color: #f87171;
            color: #fecaca;
        }
    `,b.appendChild(_);const w=document.createElement("div");w.className="vll-top-bar";const E=document.createElement("button");E.className="vll-back-btn",E.innerHTML="← Tilbage til Verber-oversigten",E.onclick=()=>L("verber_grammatik"),w.appendChild(E),b.appendChild(w);const z=document.createElement("div");z.className="vll-hero",z.innerHTML=`
        <div style="display:inline-flex; align-items:center; gap:0.4rem; padding:0.28rem 0.85rem; border-radius:999px; background:rgba(74,222,128,0.16); border:1px solid rgba(74,222,128,0.45); color:#86efac; font-size:0.76rem; font-weight:900; text-transform:uppercase;">
            Trin 4 • I gang lige nu vs. Kort info
        </div>
        <h1>"Jeg ligger og læser" vs. "Jeg læser en bog"</h1>
        <p>
            På dansk bruger vi <strong>ligger / sidder / står / går + og + verbum</strong>, når vi vil vise, hvad vi er i gang med lige nu.
        </p>
    `,b.appendChild(z);function q(e){return`
            <svg viewBox="0 0 680 142" style="width:100%; height:auto; display:block; background:radial-gradient(circle at 50% 20%, rgba(30,41,59,0.92), rgba(9,13,26,0.98)); border-radius:14px; border:1px solid rgba(148,163,184,0.2);">
                <defs>
                    <filter id="llGlow" x="-25%" y="-25%" width="150%" height="150%">
                        <feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
                    </filter>
                </defs>

                <!-- ØVERSTE LINJE: I GANG LIGE NU -->
                <g opacity="${e?"1":"0.25"}" style="cursor:pointer;" data-asp-click="1">
                    <rect x="35" y="16" width="610" height="48" rx="24" fill="rgba(74,222,128,0.12)" stroke="#4ade80" stroke-width="${e?"3":"1.5"}" stroke-dasharray="9 5" ${e?'filter="url(#llGlow)"':""}/>
                    <line x1="75" y1="40" x2="605" y2="40" stroke="#4ade80" stroke-width="${e?"6":"3"}" stroke-linecap="round"/>
                    <rect x="155" y="26" width="370" height="26" rx="8" fill="#0f172a" stroke="#4ade80" stroke-width="1.5"/>
                    <text x="340" y="43" fill="#4ade80" font-size="10.5" font-weight="900" text-anchor="middle">1. I GANG LIGE NU: "Jeg ligger og læser" (Krop + handling)</text>
                </g>

                <!-- NEDERSTE LINJE: KORT INFO / VANE -->
                <g opacity="${e?"0.25":"1"}" style="cursor:pointer;" data-asp-click="0">
                    <line x1="120" y1="102" x2="560" y2="102" stroke="#38bdf8" stroke-width="${e?"3":"6"}" stroke-linecap="round" ${e?"":'filter="url(#llGlow)"'}/>
                    <circle cx="120" cy="102" r="8" fill="#38bdf8"/>
                    <circle cx="560" cy="102" r="8" fill="#38bdf8"/>
                    <rect x="180" y="88" width="320" height="26" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/>
                    <text x="340" y="105" fill="#38bdf8" font-size="10.5" font-weight="900" text-anchor="middle">2. KORT INFO / VANE: "Jeg læser en bog" (Generel info)</text>
                </g>
            </svg>
        `}let k="lines";function H(e){const i="width:100%; height:auto; display:block; background:radial-gradient(circle at 50% 20%, rgba(30,41,59,0.92), rgba(9,13,26,0.98)); border-radius:14px; border:1px solid rgba(148,163,184,0.2);";return e?`
                <svg viewBox="0 0 420 120" style="${i}">
                    <ellipse cx="210" cy="64" rx="135" ry="42" fill="rgba(74, 222, 128, 0.14)" stroke="#4ade80" stroke-width="2.5" stroke-dasharray="9 5">
                        <animate attributeName="stroke-dashoffset" from="28" to="0" dur="1.1s" repeatCount="infinite"/>
                    </ellipse>
                    <rect x="135" y="76" width="150" height="12" rx="5" fill="#334155"/>
                    <circle cx="162" cy="64" r="8" fill="#4ade80"/>
                    <line x1="172" y1="68" x2="235" y2="68" stroke="#4ade80" stroke-width="6" stroke-linecap="round"/>
                    <rect x="208" y="48" width="22" height="16" rx="3" fill="#fde68a"/>
                    <text x="210" y="28" fill="#4ade80" font-size="10" font-weight="900" text-anchor="middle">I GANG LIGE NU: LIGGER + OG + LÆSER</text>
                </svg>
            `:`
                <svg viewBox="0 0 420 120" style="${i}">
                    <g transform="translate(105, 42)">
                        <rect x="-45" y="0" width="90" height="44" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
                        <text x="0" y="26" fill="#ffffff" font-size="10.5" font-weight="900" text-anchor="middle">Jeg læser</text>
                    </g>
                    <line x1="155" y1="64" x2="245" y2="64" stroke="#38bdf8" stroke-width="3"/>
                    <polygon points="245,59 255,64 245,69" fill="#38bdf8"/>
                    <g transform="translate(305, 42)">
                        <rect x="-48" y="0" width="96" height="44" rx="8" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="2"/>
                        <text x="0" y="26" fill="#fde68a" font-size="10.5" font-weight="900" text-anchor="middle">en bog (Info)</text>
                    </g>
                    <text x="210" y="22" fill="#7dd3fc" font-size="9.5" font-weight="900" text-anchor="middle">KORT INFO / VANE</text>
                </svg>
            `}const T=[{id:"aha",label:"1. Overblik: Ligger og læser"},{id:"zoom",label:"2. Øvelse 1: Lige nu eller generelt?"},{id:"position",label:"3. Øvelse 2: Ligger, sidder, står eller går?"},{id:"builder",label:"4. Øvelse 3: Byg sætninger"}];let $=v&&v.subPath&&T.some(e=>e.id===v.subPath)?v.subPath:"aha";const y=document.createElement("div");y.className="vll-tabs-nav",b.appendChild(y);const m=document.createElement("div");b.appendChild(m);function h(e){$=e;const i=B();v&&v.isEmbedded||history.pushState(null,"",`#/${i}/verber_ligger_og_laeser/${e}`),y.innerHTML="",T.forEach(a=>{const r=document.createElement("button");r.className=`vll-tab-btn ${$===a.id?"active":""}`,r.textContent=a.label,r.onclick=()=>h(a.id),y.appendChild(r)}),m.innerHTML="",e==="aha"?x(m):e==="zoom"?N(m):e==="position"?j(m):e==="builder"&&M(m)}function x(e){let i=!0;const a=document.createElement("div");e.appendChild(a);function r(){a.innerHTML=`
                <div class="vll-card">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.75rem;">
                        <span style="font-size:0.76rem; font-weight:900; color:#fde68a; text-transform:uppercase;">Klik på linjerne i diagrammet for at skifte mellem "i gang lige nu" og "kort info":</span>
                        <div style="display:flex; gap:0.45rem; flex-wrap:wrap; align-items:center;">
                            <button class="vll-back-btn" id="vll-toggle-vmode" style="border-color:#fde68a; color:#fde68a; background:rgba(30,41,59,0.95);">
                                ${k==="scenes"?"📐 Vis linjer":"🎬 Vis animation"}
                            </button>
                            <button class="vll-back-btn" data-asp-click="1" style="border-color:${i?"#4ade80":"#475569"};">1. I gang lige nu (ligger og læser)</button>
                            <button class="vll-back-btn" data-asp-click="0" style="border-color:${i?"#475569":"#38bdf8"};">2. Kort info / vane (læser en bog)</button>
                        </div>
                    </div>
                    ${k==="scenes"?H(i):q(i)}
                </div>

                <div class="vll-card" style="margin-bottom:0;">
                    <span style="font-size:0.75rem; font-weight:900; color:#4ade80; text-transform:uppercase;">De 4 ord for kroppen + "og"</span>
                    <h2 style="margin:0.2rem 0 0.85rem; font-size:1.35rem; font-weight:900;">Sådan viser du, at noget er i gang lige nu</h2>
                    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:0.85rem; margin-bottom:1rem;">
                        <div style="background:rgba(30,41,59,0.85); border:1px solid #4ade80; border-radius:12px; padding:0.9rem;">
                            <strong style="color:#4ade80;">1. LIGGER og ... (I sengen / på sofaen)</strong>
                            <div style="font-size:0.88rem; color:#e2e8f0; margin-top:0.3rem;">"Jeg <u>ligger og læser</u> på sofaen."<br>"Han <u>lå og sov</u>, da jeg ringede."</div>
                        </div>
                        <div style="background:rgba(30,41,59,0.85); border:1px solid #38bdf8; border-radius:12px; padding:0.9rem;">
                            <strong style="color:#38bdf8;">2. SIDDER og ... (På en stol / ved bordet)</strong>
                            <div style="font-size:0.88rem; color:#e2e8f0; margin-top:0.3rem;">"Vi <u>sidder og spiser</u> aftensmad."<br>"Hun <u>sad og arbejdede</u> ved bordet."</div>
                        </div>
                        <div style="background:rgba(30,41,59,0.85); border:1px solid #fbbf24; border-radius:12px; padding:0.9rem;">
                            <strong style="color:#fbbf24;">3. STÅR og ... (Oprejst på benene)</strong>
                            <div style="font-size:0.88rem; color:#e2e8f0; margin-top:0.3rem;">"De <u>står og venter</u> på bussen."<br>"Jeg <u>stod og lavede</u> mad i køkkenet."</div>
                        </div>
                        <div style="background:rgba(30,41,59,0.85); border:1px solid #c084fc; border-radius:12px; padding:0.9rem;">
                            <strong style="color:#c084fc;">4. GÅR og ... (I bevægelse / gennem længere tid)</strong>
                            <div style="font-size:0.88rem; color:#e2e8f0; margin-top:0.3rem;">"Jeg <u>går og tænker</u> på at skifte job."<br>"Han <u>gik og drømte</u> om ferien."</div>
                        </div>
                    </div>
                    <div style="background:rgba(251,191,36,0.12); border-left:4px solid #fbbf24; padding:0.85rem 1.1rem; border-radius:10px; font-size:0.9rem; color:#fde68a;">
                        <strong>Vigtig regel:</strong> Begge verber på hver side af <strong>"og"</strong> skal have <strong>samme tid</strong>! (Nutid: <em>ligger og læser</em> • Datid: <em>lå og læste</em> • Førnutid: <em>har ligget og læst</em>).
                    </div>
                </div>
            `;const l=a.querySelector("#vll-toggle-vmode");l&&(l.onclick=()=>{k=k==="lines"?"scenes":"lines",r()}),a.querySelectorAll("[data-asp-click]").forEach(s=>{s.onclick=()=>{i=s.dataset.aspClick==="1",r()}})}r()}function N(e){const i=[{sent:"1. Schh! Vær stille - babyen ___ inde i soveværelset lige nu.",opts:["ligger og sover (I gang lige nu)","sover 10 timer (Generel info)"],correct:0,live:!0,why:'"Schh ... lige nu" handler om det, babyen er i gang med i sengen lige nu → ligger og sover.'},{sent:"2. Hvor meget sover en voksen normalt? En voksen ___ omkring 7–8 timer om natten.",opts:["ligger og sover","sover (Generel info / vane)"],correct:1,live:!1,why:"Her taler vi om en generel vane, ikke en situation lige nu → sover."},{sent:"3. Kan jeg ringe tilbage om 10 minutter? Vi ___ aftensmad ved bordet lige nu.",opts:["sidder og spiser (I gang lige nu)","spiser aftensmad kl. 18 (Vane)"],correct:0,live:!0,why:"Vi er midt i maden ved bordet lige nu → sidder og spiser."},{sent:"4. Hvilken bog læser du i denne måned? Jeg ___ en spændende krimi.",opts:["ligger og læser","læser (Kort info)"],correct:1,live:!1,why:"Når du bare giver kort info om, hvilken bog du læser i denne måned → Jeg læser en krimi."}];let a=!0;const r={},l=document.createElement("div");e.appendChild(l);function s(){l.innerHTML=`
                <div class="vll-card">${q(a)}</div>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(460px, 1fr)); gap:1rem;">
                    ${i.map((o,d)=>{const u=r[d];return`
                            <div class="vll-card" style="margin-bottom:0;">
                                <div style="font-size:1.08rem; font-weight:900; color:#ffffff; margin-bottom:0.75rem;">${o.sent}</div>
                                <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.55rem;">
                                    ${o.opts.map((n,c)=>{let t="vll-opt-btn";return u!==void 0&&(c===o.correct?t+=" correct":u===c&&(t+=" wrong")),`<button class="${t}" data-zi="${d}" data-zo="${c}">${n}</button>`}).join("")}
                                </div>
                                ${u!==void 0?`<div style="margin-top:0.65rem; font-size:0.85rem; color:#cbd5e1;">${o.why}</div>`:""}
                            </div>
                        `}).join("")}
                </div>
            `,l.querySelectorAll("[data-zi]").forEach(o=>{o.onclick=()=>{const d=Number(o.dataset.zi);r[d]=Number(o.dataset.zo),a=i[d].live,s()}})}s()}function j(e){const i=[{sent:"1. Han ___ på sofaen med et tæppe over sig og ser fjernsyn.",opts:["ligger og ser","står og ser"],correct:0,why:"På sofaen under et tæppe = ligger og ser."},{sent:"2. Passagererne ___ ude i regnen ved stoppestedet og venter på bussen.",opts:["står og venter","ligger og venter"],correct:0,why:"Ved et stoppested på benene = står og venter."},{sent:"3. Kursisterne ___ ved deres borde og skriver en opgave.",opts:["sidder og skriver","går og skriver"],correct:0,why:"På stole ved bordet = sidder og skriver."},{sent:"4. I går ___ jeg i sengen og læste, da lyset pludselig gik ud.",opts:["lå ... og læste (Begge verber i datid!)","lå ... og læse"],correct:0,why:"Begge verber skal være i datid: lå og læste!"}],a={},r=document.createElement("div");e.appendChild(r);function l(){r.innerHTML=`
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(460px, 1fr)); gap:1rem;">
                    ${i.map((s,o)=>{const d=a[o];return`
                            <div class="vll-card" style="margin-bottom:0;">
                                <div style="font-size:1.08rem; font-weight:900; color:#ffffff; margin-bottom:0.75rem;">${s.sent}</div>
                                <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.55rem;">
                                    ${s.opts.map((u,n)=>{let c="vll-opt-btn";return d!==void 0&&(n===s.correct?c+=" correct":d===n&&(c+=" wrong")),`<button class="${c}" data-pi="${o}" data-po="${n}">${u}</button>`}).join("")}
                                </div>
                                ${d!==void 0?`<div style="margin-top:0.65rem; font-size:0.85rem; color:#cbd5e1;">${s.why}</div>`:""}
                            </div>
                        `}).join("")}
                </div>
            `,r.querySelectorAll("[data-pi]").forEach(s=>{s.onclick=()=>{a[Number(s.dataset.pi)]=Number(s.dataset.po),l()}})}l()}function M(e){const i=[{hint:"1. Byg en sætning om noget, der er i gang lige nu på sofaen:",correct:["Jeg","ligger","og","læser"]},{hint:"2. Byg en sætning med kort info:",correct:["Jeg","læser","en","bog"]},{hint:"3. Byg sætningen i datid (husk samme tid på begge verber!):",correct:["Han","sad","og","arbejdede"]}],a=document.createElement("div");e.appendChild(a),i.forEach(r=>{const l=document.createElement("div");l.className="vll-card";const s=[...r.correct].sort(()=>Math.random()-.5);let o=[];function d(){const u=o.length===r.correct.length&&o.every((n,c)=>n===r.correct[c]);l.innerHTML=`
                    <div style="font-weight:900; color:#fde68a; margin-bottom:0.6rem;">${r.hint}</div>
                    <div style="min-height:48px; background:rgba(15,23,42,0.85); border:1.5px dashed ${u?"#4ade80":"#64748b"}; border-radius:12px; padding:0.65rem; display:flex; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.75rem;">
                        ${o.map((n,c)=>`<button class="vll-opt-btn" data-rm="${c}" style="padding:0.4rem 0.8rem;">${n}</button>`).join("")}
                    </div>
                    <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                        ${s.map((n,c)=>{const t=o.includes(n);return`<button class="vll-opt-btn" data-add="${c}" ${t?'disabled style="opacity:0.3;"':'style="padding:0.45rem 0.85rem;"'}>${n}</button>`}).join("")}
                    </div>
                    ${u?`<div style="margin-top:0.65rem; color:#4ade80; font-weight:900;">✓ Perfekt: "${r.correct.join(" ")}"</div>`:""}
                `,l.querySelectorAll("[data-add]").forEach(n=>{n.onclick=()=>{o.push(s[Number(n.dataset.add)]),d()}}),l.querySelectorAll("[data-rm]").forEach(n=>{n.onclick=()=>{o.splice(Number(n.dataset.rm),1),d()}})}d(),a.appendChild(l)})}h($),S.appendChild(b)}function D(S,L,v={}){S.innerHTML="",C(V());const b=document.createElement("div");b.className="view-container sansning-station-view";let _="bog",w=!1;const E=[{key:"bog",title:"Bogen og bordet (lægge / ligge)",icon:"📖",left:{x:49,y:78,word:"lægger",sent:"Hun lægger bogen på bordet.",exp:"Hånden griber om bogen, fører den gennem luften og anbringer den (kroppens kraft)."},right:{x:50,y:78,word:"ligger",sent:"Bogen ligger på bordet.",exp:"Bogen hviler vandret i fuldstændig ro uden menneskelig berøring."},aha:"Æ i lÆgge = bevÆgelse/håndkraft. I i lIgge = stIlstand/hvIle."},{key:"kop",title:"Koppen og hylden (stille / stå)",icon:"☕",left:{x:16,y:38,word:"stiller",sent:"Han stiller koppen op på hylden.",exp:"Armen løfter koppen opad og placerer den oprejst på hylden."},right:{x:16,y:37,word:"står",sent:"Koppen står på hylden.",exp:"Koppen befinder sig lodret i ro på hylden."},aha:"Stiller = hånden anbringer tingen oprejst. Står = tingen hviler lodret."},{key:"bamse",title:"Bamsen i sofaen (sætte / sidde)",icon:"🧸",left:{x:80,y:73,word:"sætter",sent:"Pigen sætter bamsen til rette i sofaen.",exp:"Barnets hænder flytter bamsen og anbringer den i sofahjørnet."},right:{x:80,y:72,word:"sidder",sent:"Bamsen sidder i sofaen.",exp:"Bamsen hviler med bunden i puden i ro."},aha:"Sætter = bevæger mod en stilling. Sidder = hviler i stillingen."},{key:"vase",title:"Katten og blomstervasen (vælte)",icon:"🏺",left:{x:69,y:49,word:"væltede",sent:"Katten væltede vasen med halen.",exp:"Kattens krop udøvede en ydre kraft på vasen, der fik den til at falde."},right:{x:38,y:74,word:"ligger væltet",sent:"Vasen væltede og ligger nu på gulvet.",exp:"Vasen hviler nu vandret på gulvtæppet."},aha:"Nogen vælter tingen (kraft) vs. tingen vælter af sig selv (hændelse)."},{key:"avis",title:"Mads med avisen (kropsrammen)",icon:"📰",left:{x:89,y:44,word:"sætter sig",sent:"Han sætter sig i lænestolen.",exp:"Kroppen udfører bevægelsen ned i stolen."},right:{x:88,y:46,word:"sidder og læser",sent:"Han sidder og læser dagens avis.",exp:"Kroppen danner en stabil fysisk ramme om læsningen."},aha:"Sætter sig = selve bevægelsen. Sidder og læser = den rolige kropsramme."}],z=[{prompt:"Jeg er træt i armene, så jeg ... tasken på gulvet.",options:["lægger","ligger"],correct:"lægger",expl:"Hånden og armen udfører en aktiv bevægelse for at anbringe tasken."},{prompt:"Hvor er mine nøgler? De ... henne på køkkenbordet.",options:["lægger","ligger"],correct:"ligger",expl:"Nøglerne befinder sig i ro på bordet uden nogen, der rører ved dem."},{prompt:"Kom indenfor og ... dig i den bløde stol.",options:["sæt","sid"],correct:"sæt",expl:"Du skal flytte din krop ned i stolen (aktiv handling: sæt dig)."},{prompt:"Gæsterne ... allerede ved bordet og venter på maden.",options:["sætter","sidder"],correct:"sidder",expl:"Gæsterne befinder sig i hvilestillingen på stolene."}],q=document.createElement("style");q.textContent=`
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
            border-color: #ec4899;
            background: rgba(30, 41, 59, 0.9);
            transform: translateX(-2px);
        }

        .ss-station-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            background: rgba(236, 72, 153, 0.15);
            border: 1px solid rgba(236, 72, 153, 0.45);
            border-radius: 999px;
            padding: 0.35rem 0.85rem;
            font-size: 0.8rem;
            font-weight: 800;
            color: #f472b6;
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
            background: linear-gradient(135deg, #ec4899 20%, #ffffff 60%, #38bdf8 100%);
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
            background: linear-gradient(135deg, #db2777, #be185d);
            color: #ffffff;
            box-shadow: 0 0 16px rgba(236, 72, 153, 0.4);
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
            border: 1.5px solid rgba(236, 72, 153, 0.35);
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
            border-color: #ec4899;
            color: #ffffff;
        }
        .pure-toggle-btn.active {
            background: rgba(236, 72, 153, 0.3);
            border-color: #ec4899;
            color: #f472b6;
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
            color: #fbcfe8;
            border: 1.5px solid rgba(236, 72, 153, 0.6);
            background: rgba(131, 24, 67, 0.85);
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
        .stage-half.left-half .ss-hotspot { background: #db2777; }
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
            background: #f472b6 !important;
            box-shadow: 0 0 20px rgba(244, 114, 182, 0.9);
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
            border-color: #ec4899;
            color: #ffffff;
        }
        .ss-strip-btn.active {
            background: rgba(236, 72, 153, 0.35);
            border-color: #ec4899;
            color: #ffffff;
            box-shadow: 0 0 12px rgba(236, 72, 153, 0.3);
        }

        .adj-detail-card {
            background: linear-gradient(145deg, rgba(30, 41, 59, 0.95), rgba(15, 23, 42, 0.98));
            border-radius: 20px;
            border: 1.5px solid rgba(236, 72, 153, 0.4);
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
            border: 1.5px solid rgba(236, 72, 153, 0.5);
            color: #f472b6;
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
            background: rgba(236, 72, 153, 0.2);
            border-color: #f472b6;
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
        .ss-contrast-box.kraft {
            background: linear-gradient(145deg, rgba(131, 24, 67, 0.25), rgba(15, 23, 42, 0.85));
            border: 1.5px solid rgba(236, 72, 153, 0.45);
        }
        .ss-contrast-box.hvile {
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
        .ss-contrast-box.kraft .ss-box-badge {
            background: rgba(236, 72, 153, 0.2);
            color: #f472b6;
        }
        .ss-contrast-box.hvile .ss-box-badge {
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
        .ss-contrast-box.kraft .ss-box-verb-highlight {
            background: rgba(236, 72, 153, 0.25);
            color: #f472b6;
            border-bottom: 2px solid #ec4899;
        }
        .ss-contrast-box.hvile .ss-box-verb-highlight {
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
            border: 1px dashed rgba(236, 72, 153, 0.45);
            border-radius: 12px;
            padding: 0.85rem 1.15rem;
            font-size: 0.92rem;
            color: #fbcfe8;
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
            border: 1.5px solid rgba(236, 72, 153, 0.4);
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
            border-color: #ec4899;
            background: rgba(236, 72, 153, 0.15);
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
            background: linear-gradient(135deg, #db2777, #be185d);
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
    `,b.appendChild(q);const k=document.createElement("div");k.className="ss-top-bar";const H=document.createElement("button");H.className="ss-back-btn",H.innerHTML=v&&v.from==="overview"?"← Tilbage til sansningsoversigten":"← Tilbage til hovedflade 1",H.onclick=()=>{v&&v.from==="overview"?L("grammatik_sansning"):L("sansning_flade1")},k.appendChild(H);const T=document.createElement("span");T.className="ss-station-badge",T.innerHTML="Station 2.2 • Kroppens kraft vs. tingens hvile",k.appendChild(T),b.appendChild(k);const $=document.createElement("div");$.className="ss-hero",$.innerHTML=`
        <h1>Kroppens kraft (lægge) vs. tingens hvile (ligge)</h1>
        <p>
            Oplev kausative par side om side: 
            <strong>Venstre side</strong> viser håndens aktive kraft (<em>"lægger, sætter, stiller"</em>), 
            mens <strong>højre side</strong> viser tingens rolige hvileposition (<em>"ligger, sidder, står"</em>).
        </p>
    `,b.appendChild($);const y=document.createElement("div");y.className="ss-tabs-nav",y.innerHTML=`
        <button class="ss-tab-btn active" data-tab="tab_kontrast">
            1. Diktomisk vrimlebillede
        </button>
        <button class="ss-tab-btn" data-tab="tab_quiz">
            2. Træningsbane: kraft eller hvile?
        </button>
        <button class="ss-tab-btn" data-tab="tab_engine">
            3. De originale grammatikflader
        </button>
    `,b.appendChild(y);const m=document.createElement("div"),h=document.createElement("div");h.className="ss-tab-panel active",h.id="panel-kontrast",h.innerHTML=`
        <div class="contrast-canvas-card">
            <div class="contrast-control-bar">
                <div class="contrast-instruction">
                    <em>Klik på et motiv på venstre side (kraft) for at se dets modpol på højre side (hvile).</em>
                </div>
                <button class="pure-toggle-btn" id="pure-toggle-btn">
                    Ren visning: <strong id="pure-status-label">FRA</strong>
                </button>
            </div>

            <div class="contrast-split-stage" id="split-stage">
                <!-- VENSTRE HALVDEL: KROPPENS KRAFT (LÆGGE, SÆTTE, STILLE) -->
                <div class="stage-half left-half">
                    <div class="stage-half-header warm">Venstre: Kroppens kraft - hånden flytter tingen</div>
                    <img src="assets/sansning_kraft_hvile_venstre.jpg" alt="Kroppens kraft - Lægger, sætter, stiller" class="stage-half-img" />
                    <div id="left-hotspots-container"></div>
                </div>

                <!-- HØJRE HALVDEL: TINGENS HVILE (LIGGE, SIDDE, STÅ) -->
                <div class="stage-half right-half">
                    <div class="stage-half-header cool">Højre: Tingens hvile - tingen hviler i ro</div>
                    <img src="assets/sansning_kraft_hvile_hoejre.jpg" alt="Tingens hvile - Ligger, sidder, står" class="stage-half-img" />
                    <div id="right-hotspots-container"></div>
                </div>
            </div>

            <div class="ss-hotspots-strip" id="hotspots-strip"></div>
        </div>

        <div class="adj-detail-card" id="detail-card"></div>
    `,m.appendChild(h);const x=document.createElement("div");x.className="ss-tab-panel",x.id="panel-quiz";let N=0,j=0;function M(){const t=z[N];if(N>=z.length){x.innerHTML=`
                <div class="ss-quiz-card" style="text-align: center;">
                    <h2 style="font-size: 1.8rem; margin: 0.5rem 0 1rem; color: #f472b6;">
                        Træningsbane gennemført!
                    </h2>
                    <p style="font-size: 1.1rem; color: #cbd5e1; margin-bottom: 1.5rem;">
                        Du fik <strong>${j} af ${z.length}</strong> rigtige!
                    </p>
                    <button class="ss-back-btn" id="btn-restart-quiz" style="margin: 0 auto; background: #db2777;">
                        Tag træningsbanen igen
                    </button>
                </div>
            `,x.querySelector("#btn-restart-quiz").onclick=()=>{N=0,j=0,M()};return}x.innerHTML=`
            <div class="ss-quiz-card">
                <div class="ss-quiz-progress">
                    <span>Opgave ${N+1} af ${z.length}</span>
                    <span>Score: ${j} rigtige</span>
                </div>
                
                <div class="ss-quiz-question-box">
                    "${t.prompt}"
                </div>

                <div class="ss-quiz-options">
                    <button class="ss-quiz-opt-btn" data-val="${t.options[0]}">
                        ${t.options[0]} (kroppens kraft)
                    </button>
                    <button class="ss-quiz-opt-btn" data-val="${t.options[1]}">
                        ${t.options[1]} (tingens hvile)
                    </button>
                </div>

                <div class="ss-quiz-feedback" id="quiz-feedback"></div>

                <button class="ss-quiz-next-btn" id="quiz-next-btn">
                    Næste opgave →
                </button>
            </div>
        `;const f=x.querySelector("#quiz-feedback"),g=x.querySelector("#quiz-next-btn");x.querySelectorAll(".ss-quiz-opt-btn").forEach(p=>{p.onclick=()=>{x.querySelectorAll(".ss-quiz-opt-btn").forEach(A=>A.disabled=!0),p.getAttribute("data-val")===t.correct?(j++,p.classList.add("correct"),f.className="ss-quiz-feedback show correct",f.innerHTML=`<strong>Rigtigt!</strong> ${t.expl}`):(p.classList.add("wrong"),x.querySelector(`[data-val="${t.correct}"]`).classList.add("correct"),f.className="ss-quiz-feedback show wrong",f.innerHTML=`<strong>Prøv igen:</strong> Det rigtige er <em>"${t.correct}"</em>. ${t.expl}`),g.style.display="inline-flex"}}),g.onclick=()=>{N++,M()}}M(),m.appendChild(x);const e=document.createElement("div");e.className="ss-tab-panel",e.id="panel-engine",e.innerHTML=`
        <div class="ss-embedded-wrapper">
            <div style="text-align: center; margin-bottom: 1.2rem;">
                <span style="font-size: 0.85rem; font-weight: 800; color: #f472b6; letter-spacing: 0.04em;">
                    De originale moduler
                </span>
                <h2 style="font-size: 1.6rem; margin: 0.3rem 0; color: #ffffff;">
                    Kausative verber og kropsrammen
                </h2>
                <p style="color: #FFC9CD; font-size: 0.95rem; max-width: 720px; margin: 0 auto;">
                    Skift mellem modulet for lægge/ligge (kausative par) og modulet for kropsrammen ("ligger og læser").
                </p>
            </div>
            
            <div class="ss-embedded-subnav">
                <button class="ss-strip-btn active" id="btn-sub-krafthvile">
                    Kausative par (lægge/ligge, sætte/sidde, stille/stå)
                </button>
                <button class="ss-strip-btn" id="btn-sub-liggerlaeser">
                    Kropsrammen ("ligger og læser" vs. "læser")
                </button>
            </div>

            <div id="embedded-module-mount"></div>
        </div>
    `;const i=e.querySelector("#embedded-module-mount");function a(t){i.innerHTML="",t==="krafthvile"?G(i,L,{isEmbedded:!0}):I(i,L,{isEmbedded:!0})}e.querySelector("#btn-sub-krafthvile").onclick=t=>{e.querySelectorAll(".ss-embedded-subnav .ss-strip-btn").forEach(f=>f.classList.remove("active")),t.target.classList.add("active"),a("krafthvile")},e.querySelector("#btn-sub-liggerlaeser").onclick=t=>{e.querySelectorAll(".ss-embedded-subnav .ss-strip-btn").forEach(f=>f.classList.remove("active")),t.target.classList.add("active"),a("liggerlaeser")},a("krafthvile"),m.appendChild(e),b.appendChild(m);const r=h.querySelector("#left-hotspots-container"),l=h.querySelector("#right-hotspots-container"),s=h.querySelector("#hotspots-strip"),o=h.querySelector("#detail-card"),d=h.querySelector("#pure-toggle-btn"),u=h.querySelector("#split-stage");d.onclick=()=>{w=!w,u.classList.toggle("pure-mode",w),d.classList.toggle("active",w),d.querySelector("#pure-status-label").textContent=w?"TIL":"FRA"};function n(t,f="left"){_=t;const g=E.find(p=>p.key===t);g&&(r.querySelectorAll(".ss-hotspot").forEach(p=>{p.classList.remove("active","partner-active"),p.dataset.key===t&&(f==="left"?p.classList.add("active"):p.classList.add("partner-active"))}),l.querySelectorAll(".ss-hotspot").forEach(p=>{p.classList.remove("active","partner-active"),p.dataset.key===t&&(f==="right"?p.classList.add("active"):p.classList.add("partner-active"))}),s.querySelectorAll(".ss-strip-btn").forEach(p=>{p.classList.toggle("active",p.dataset.key===t)}),o.innerHTML=`
            <div class="adj-detail-header">
                <div class="adj-title-group">
                    <span class="adj-main-word">${g.title}</span>
                </div>
                <div class="adj-modpol-pill" id="card-swap-btn" title="Klik for at skifte fokus">
                    <span>${f==="left"?"Skift til hvile":"Skift til kraft"}</span>
                    <strong>${f==="left"?g.right.word+" ➔":g.left.word+" ➔"}</strong>
                </div>
            </div>

            <div class="adj-congruence-grid">
                <!-- Venstre: Håndens kraft -->
                <div class="ss-contrast-box kraft">
                    <span class="ss-box-badge">Venstre: Kroppens kraft (${g.left.word})</span>
                    <div class="ss-box-sent-row">
                        <span class="ss-box-sent">
                            ${g.left.sent.replace(g.left.word,`<span class="ss-box-verb-highlight">${g.left.word}</span>`)}
                        </span>
                    </div>
                    <div class="ss-box-exp">${g.left.exp}</div>
                </div>

                <!-- Højre: Tingens hvile -->
                <div class="ss-contrast-box hvile">
                    <span class="ss-box-badge">Højre: Tingens hvile (${g.right.word})</span>
                    <div class="ss-box-sent-row">
                        <span class="ss-box-sent">
                            ${g.right.sent.replace(g.right.word,`<span class="ss-box-verb-highlight">${g.right.word}</span>`)}
                        </span>
                    </div>
                    <div class="ss-box-exp">${g.right.exp}</div>
                </div>
            </div>

            <div class="ss-insp-aha">
                <span><strong>Sanse-nøglen:</strong> ${g.aha}</span>
            </div>
        `,o.querySelector("#card-swap-btn").onclick=()=>{n(t,f==="left"?"right":"left")})}function c(){r.innerHTML="",l.innerHTML="",s.innerHTML="",E.forEach(t=>{const f=document.createElement("button");f.className="ss-hotspot",f.style.left=`${t.left.x}%`,f.style.top=`${t.left.y}%`,f.dataset.key=t.key,f.innerHTML=t.icon,f.title=`${t.title} (Kraft: ${t.left.word})`,f.onclick=()=>n(t.key,"left"),r.appendChild(f);const g=document.createElement("button");g.className="ss-hotspot",g.style.left=`${t.right.x}%`,g.style.top=`${t.right.y}%`,g.dataset.key=t.key,g.innerHTML=t.icon,g.title=`${t.title} (Hvile: ${t.right.word})`,g.onclick=()=>n(t.key,"right"),l.appendChild(g);const p=document.createElement("button");p.className="ss-strip-btn",p.dataset.key=t.key,p.innerHTML=`${t.icon} ${t.title.split(" ")[0]}`,p.onclick=()=>n(t.key,"left"),s.appendChild(p)}),n(_,"left")}c(),y.querySelectorAll(".ss-tab-btn").forEach(t=>{t.onclick=()=>{y.querySelectorAll(".ss-tab-btn").forEach(g=>g.classList.remove("active")),t.classList.add("active");const f=t.getAttribute("data-tab");m.querySelectorAll(".ss-tab-panel").forEach(g=>g.classList.remove("active")),f==="tab_kontrast"?h.classList.add("active"):f==="tab_quiz"?x.classList.add("active"):f==="tab_engine"&&e.classList.add("active")}}),S.appendChild(b)}export{D as renderSansningKraftHvileView};
