import{b as Ve}from"./index-Dxd-nDON.js";import{z as ro,A as so,C as no,D as ao}from"./app-data-1KLk-g_G.js";import"./translations-bundle-YTSO-kTR.js";const _=[...no,...ao],Je="polsk_ord_sansning_done_v1",Ze="polsk_sansning_da_support_v1",Be='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>',io='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>',re='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',ke='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',He='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',lo='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',qe='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',We='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',Ke='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',co='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>';function Ye(){try{const g=sessionStorage.getItem(Je);return new Set(g?JSON.parse(g):[])}catch{return new Set}}function Ie(g){const z=Ye();z.add(g);try{sessionStorage.setItem(Je,JSON.stringify([...z]))}catch{}}function po(){try{const g=localStorage.getItem(Ze);return g===null?!0:g==="true"}catch{return!0}}function bo(g){try{localStorage.setItem(Ze,g?"true":"false")}catch{}}function p(g){return String(g??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function B(g){return String(g??"").replace(/\*\*(.*?)\*\*/g,"<strong>$1</strong>").replace(/\*(.*?)\*/g,"<em>$1</em>")}function Re(g){return B(g||"").replace(/_{3,}/g,'<span class="pos-blank">____</span>')}function Ee(g){const z=Array.isArray(g.ord)?g.ord:[];if(Array.isArray(g.skalaOrder)&&g.skalaOrder.length){const a=new Map(z.map(j=>[j.lemma,j])),e=g.skalaOrder.map(j=>a.get(j)).filter(Boolean);return z.forEach(j=>{e.includes(j)||e.push(j)}),e}return[...z].sort((a,e)=>(a.kraft||0)-(e.kraft||0))}function mo(g){return(g.roedder||g.roots||[]).map(a=>typeof a=="string"?{id:a,labelDa:a,labelPl:a,da:"",combos:null}:{id:a.key||a.id||a.root||a.label,labelDa:a.label||a.pl||a.key||a.id,labelPl:a.labelPl||a.label||a.key||a.id,da:a.baseDa||a.da||a.glossDa||"",combos:a.combos||null})}function fo(g){return(g.praefikser||g.prefixes||[]).map(a=>typeof a=="string"?{id:a,label:a,da:"",pl:""}:{id:a.key||a.id||a.prefix||a.label,label:a.label||a.pl||a.key||a.id,da:a.daMeaning||a.da||a.vectorDescDa||"",pl:a.plMeaning||a.pl||""})}function Te(g){const z=String(g||"").toLowerCase().replace(/[^a-z]/g,"");return z.startsWith("przy")?"przy":z.startsWith("prze")?"prze":z.startsWith("wy")?"wy":z.startsWith("od")?"od":z.startsWith("do")?"do":z.startsWith("w")?"w":z}function go(g,z,a){if(!g)return null;const e=Te(a),u=(g.roedder||g.roots||[]).find(N=>(N.key||N.id)===z);if(u&&u.combos){if(u.combos[a])return u.combos[a];if(u.combos[e])return u.combos[e]}const O=g.kombinationer||g.matrix||g.combos||{};return Array.isArray(O)?O.find(N=>(N.root===z||N.rod===z||N.rootId===z)&&(N.prefix===a||N.praefiks===a||N.prefixId===a||Te(N.prefix||N.praefiks)===e))||null:O[z]&&O[z][a]?O[z][a]:O[z]&&O[z][e]?O[z][e]:O[`${z}_${a}`]||O[`${z}-${a}`]||null}function uo(g,z,a,e){const j=Math.max(g.length,1),u=76,N=j>1?(680-u-76)/(j-1):0,G=114,K=g.map((E,se)=>{const C=Math.round(u+se*N),L=E.lemma===z,ne=Math.max(1,Math.min(5,Number(E.kraft)||se+1)),ae=14+ne*11,oe=G-ae,Y=46,V=L?a?"rgba(251, 191, 36, 0.32)":"rgba(43, 110, 120, 0.55)":"#1e2733",ze=L?a?"#fbbf24":"#7ec4ce":"#334155",Pe=L?a?"rgba(251, 191, 36, 0.11)":"rgba(43, 110, 120, 0.16)":"transparent",he=L?a?"#fbbf24":"#3d8b96":"transparent",U=oe-16;let ie="";E.retning==="ind"?ie=`
                <line x1="${C}" y1="${U-9}" x2="${C}" y2="${U+2}" stroke="${L?"#fbbf24":"#7ec4ce"}" stroke-width="2" stroke-linecap="round"/>
                <polygon points="${C-4.5},${U+1} ${C+4.5},${U+1} ${C},${U+7}" fill="${L?"#fbbf24":"#7ec4ce"}"/>
            `:E.retning==="ud"?ie=`
                <line x1="${C}" y1="${U+6}" x2="${C}" y2="${U-5}" stroke="${L?"#fbbf24":"#7ec4ce"}" stroke-width="2" stroke-linecap="round"/>
                <polygon points="${C-4.5},${U-4} ${C+4.5},${U-4} ${C},${U-10}" fill="${L?"#fbbf24":"#7ec4ce"}"/>
            `:ie=`
                <circle cx="${C}" cy="${U-1}" r="4.5" fill="none" stroke="${L?"#fbbf24":"#94a3b8"}" stroke-width="1.8"/>
                <circle cx="${C}" cy="${U-1}" r="1.8" fill="${L?"#fbbf24":"#94a3b8"}"/>
            `;const X=oe+13,I=L?"#f8fafc":"#94a3b8";let de="";E.linse==="bred"?de=`<path d="M ${C-12} ${X+3} Q ${C} ${X-6} ${C+12} ${X+3}" fill="none" stroke="${I}" stroke-width="1.8" stroke-linecap="round"/>`:E.linse==="smal"?de=`<path d="M ${C-7} ${X-3} L ${C} ${X+5} L ${C+7} ${X-3}" fill="none" stroke="${I}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`:de=`
                <circle cx="${C}" cy="${X}" r="4.2" fill="none" stroke="${I}" stroke-width="1.5"/>
                <circle cx="${C}" cy="${X}" r="1.7" fill="${I}"/>
            `;const le=p(E.lemma),F=E.lemma.length>12?11:12.5;return`
            <g class="pos-spec-node ${L?"is-selected":""}" data-lemma="${p(E.lemma)}" role="button" tabindex="0" aria-label="${le}">
                <rect x="${C-58}" y="6" width="116" height="144" rx="10" fill="${Pe}" stroke="${he}" stroke-width="${L?1.6:1}"/>
                ${ie}
                <rect x="${C-Y/2}" y="${oe}" width="${Y}" height="${ae}" rx="6" fill="${V}" stroke="${ze}" stroke-width="${L?2:1.3}"/>
                ${de}
                <text x="${C}" y="${G-5}" text-anchor="middle" font-size="10" font-weight="700" fill="${L?"#fbbf24":"#64748b"}">${ne}</text>
                <text x="${C}" y="133" text-anchor="middle" font-size="${F}" font-weight="${L?800:600}" fill="${L?"#fbbf24":"#e2e8f0"}">${le}</text>
                <text x="${C}" y="146" text-anchor="middle" font-size="9.5" fill="${L?"#cbd5e1":"#64748b"}">${p(e?E.retning||"":E.retning==="ind"?"do wewn.":E.retning==="ud"?"na zewn.":"środek")}</text>
            </g>
        `}).join("");return`
        <svg viewBox="0 0 680 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${e?"Sanse-spektrum fra 1 til 5":"Spektrum zmysłów od 1 do 5"}">
            <rect x="0" y="0" width="680" height="156" rx="10" fill="#101419"/>
            <line x1="28" y1="${G}" x2="652" y2="${G}" stroke="rgba(203,213,225,0.22)" stroke-width="1.2"/>
            <polygon points="648,${G-3.5} 656,${G} 648,${G+3.5}" fill="rgba(203,213,225,0.35)"/>
            ${K}
        </svg>
    `}function ko(g,z,a,e){const j=Te(g),u=a?"#fbbf24":"#7ec4ce",O=a?"rgba(251, 191, 36, 0.22)":"rgba(126, 196, 206, 0.18)",N="#475569",G="#161e28";let K="",E="";j==="w"?(E=e?"w- / we- · ind over tærsklen":"w- / we- · do środka",K=`
            <!-- Room box on right with open doorway on left wall -->
            <rect x="236" y="34" width="154" height="84" rx="8" fill="${G}" stroke="${N}" stroke-width="2"/>
            <!-- Doorway gap cover on left wall -->
            <rect x="233" y="61" width="6" height="30" fill="#101419"/>
            <line x1="236" y1="61" x2="226" y2="54" stroke="#7ec4ce" stroke-width="1.6" stroke-dasharray="3 2"/>
            <line x1="236" y1="91" x2="226" y2="98" stroke="#7ec4ce" stroke-width="1.6" stroke-dasharray="3 2"/>
            <!-- Origin dot outside -->
            <circle cx="88" cy="76" r="6" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
            <!-- Bold arrow entering room -->
            <line x1="98" y1="76" x2="306" y2="76" stroke="${u}" stroke-width="4" stroke-linecap="round"/>
            <polygon points="304,68 320,76 304,84" fill="${u}"/>
            <circle cx="332" cy="76" r="8" fill="${O}" stroke="${u}" stroke-width="2"/>
            <circle cx="332" cy="76" r="3" fill="${u}"/>
        `):j==="wy"?(E=e?"wy- · ud over tærsklen":"wy- · na zewnątrz",K=`
            <!-- Room box on left with open doorway on right wall -->
            <rect x="70" y="34" width="154" height="84" rx="8" fill="${G}" stroke="${N}" stroke-width="2"/>
            <rect x="221" y="61" width="6" height="30" fill="#101419"/>
            <line x1="224" y1="61" x2="234" y2="54" stroke="#7ec4ce" stroke-width="1.6" stroke-dasharray="3 2"/>
            <line x1="224" y1="91" x2="234" y2="98" stroke="#7ec4ce" stroke-width="1.6" stroke-dasharray="3 2"/>
            <!-- Origin dot inside -->
            <circle cx="136" cy="76" r="6" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
            <!-- Bold arrow exiting room -->
            <line x1="146" y1="76" x2="352" y2="76" stroke="${u}" stroke-width="4" stroke-linecap="round"/>
            <polygon points="350,68 366,76 350,84" fill="${u}"/>
            <circle cx="378" cy="76" r="7" fill="${O}" stroke="${u}" stroke-width="1.8"/>
        `):j==="przy"?(E=e?"przy- · ankomst helt hen til målet":"przy- · dotarcie do celu",K=`
            <!-- Origin dot on left -->
            <circle cx="88" cy="76" r="6" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
            <!-- Target beacon on right -->
            <circle cx="352" cy="76" r="22" fill="${O}" stroke="${u}" stroke-width="1.4" stroke-dasharray="4 3"/>
            <circle cx="352" cy="76" r="11" fill="${G}" stroke="${u}" stroke-width="2.2"/>
            <circle cx="352" cy="76" r="4" fill="#fbbf24"/>
            <!-- Arrival trajectory -->
            <line x1="98" y1="76" x2="318" y2="76" stroke="${u}" stroke-width="4" stroke-linecap="round"/>
            <polygon points="316,68 332,76 316,84" fill="${u}"/>
        `):j==="od"?(E=e?"od- / ode- · væk fra udgangspunktet":"od- / ode- · oddalenie od punktu",K=`
            <!-- Origin landmark on left -->
            <rect x="76" y="42" width="46" height="68" rx="7" fill="${G}" stroke="${N}" stroke-width="2"/>
            <circle cx="99" cy="76" r="7" fill="#1e293b" stroke="#fbbf24" stroke-width="2"/>
            <!-- Dashed wake + bold departure arrow -->
            <line x1="128" y1="76" x2="176" y2="76" stroke="${u}" stroke-width="2.5" stroke-dasharray="5 5"/>
            <line x1="182" y1="76" x2="356" y2="76" stroke="${u}" stroke-width="4" stroke-linecap="round"/>
            <polygon points="354,68 370,76 354,84" fill="${u}"/>
            <circle cx="382" cy="76" r="4.5" fill="${u}"/>
        `):j==="prze"?(E=e?"prze- · tværs over / igennem grænsen":"prze- · przez granicę / na drugą stronę",K=`
            <!-- Center barrier / threshold pillar -->
            <rect x="218" y="34" width="24" height="84" rx="5" fill="${G}" stroke="#64748b" stroke-width="2"/>
            <line x1="222" y1="46" x2="238" y2="56" stroke="#475569" stroke-width="1.4"/>
            <line x1="222" y1="62" x2="238" y2="72" stroke="#475569" stroke-width="1.4"/>
            <line x1="222" y1="78" x2="238" y2="88" stroke="#475569" stroke-width="1.4"/>
            <line x1="222" y1="94" x2="238" y2="104" stroke="#475569" stroke-width="1.4"/>
            <!-- Origin dot on left -->
            <circle cx="88" cy="78" r="6" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
            <!-- Arching crossing trajectory over/through barrier -->
            <path d="M 96 78 Q 230 34 356 76" fill="none" stroke="${u}" stroke-width="4" stroke-linecap="round"/>
            <circle cx="230" cy="56" r="6" fill="${O}" stroke="#fbbf24" stroke-width="1.8"/>
            <polygon points="352,67 368,78 350,83" fill="${u}"/>
            <circle cx="378" cy="78" r="5" fill="${u}"/>
        `):(E=e?"do- · helt frem til grænsen / målet":"do- · aż do granicy / końca",K=`
            <!-- Finish wall / boundary line on right -->
            <line x1="358" y1="34" x2="358" y2="118" stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round"/>
            <rect x="358" y="34" width="24" height="84" rx="4" fill="rgba(251,191,36,0.08)" stroke="rgba(251,191,36,0.28)" stroke-width="1.2"/>
            <!-- Origin dot on left -->
            <circle cx="88" cy="76" r="6" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
            <!-- Trajectory touching the finish line -->
            <line x1="98" y1="76" x2="338" y2="76" stroke="${u}" stroke-width="4" stroke-linecap="round"/>
            <polygon points="336,68 352,76 336,84" fill="${u}"/>
            <!-- Contact spark at finish line -->
            <circle cx="358" cy="76" r="7" fill="rgba(251,191,36,0.26)" stroke="#fbbf24" stroke-width="2"/>
        `);const se=p(z||"");return`
        <svg viewBox="0 0 460 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${p(E)}">
            <rect x="0" y="0" width="460" height="148" rx="10" fill="#101419"/>
            <!-- Ground baseline -->
            <line x1="36" y1="120" x2="424" y2="120" stroke="rgba(203,213,225,0.16)" stroke-width="1.2"/>
            <!-- Top verb pill -->
            <rect x="164" y="8" width="132" height="22" rx="11" fill="#1a212b" stroke="${a?"#fbbf24":"#3d8b96"}" stroke-width="1.3"/>
            <text x="230" y="23" text-anchor="middle" font-size="12.5" font-weight="800" fill="#fbbf24">${se}</text>
            ${K}
            <!-- Bottom caption -->
            <text x="230" y="138" text-anchor="middle" font-size="10.5" font-weight="700" fill="#94a3b8">${p(E)}</text>
        </svg>
    `}function ho(){if(document.getElementById("polsk-ord-sansning-styles"))return;const g=document.createElement("style");g.id="polsk-ord-sansning-styles",g.textContent=`
        .pos-wrap {
            max-width: 980px;
            margin: 0 auto;
            padding: 1.25rem 1rem 3.5rem;
            color: #e2e8f0;
            font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }
        .pos-topbar {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.65rem;
            margin-bottom: 1rem;
            padding-bottom: 0.85rem;
            border-bottom: 1px solid rgba(203, 213, 225, 0.13);
        }
        .pos-topbar-left {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.5rem;
        }
        .pos-btn-ghost {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            background: #1a212b;
            color: #cbd5e1;
            border: 1px solid rgba(203, 213, 225, 0.16);
            border-radius: 8px;
            padding: 0.46rem 0.82rem;
            font-size: 0.85rem;
            font-weight: 600;
            cursor: pointer;
            text-decoration: none;
            transition: background 0.15s, border-color 0.15s, color 0.15s;
        }
        .pos-btn-ghost:hover:not(:disabled) {
            background: #232d3b;
            border-color: rgba(203, 213, 225, 0.32);
            color: #f8fafc;
        }
        .pos-btn-ghost:disabled {
            opacity: 0.42;
            cursor: default;
        }
        .pos-sister-group {
            display: inline-flex;
            align-items: center;
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.15);
            border-radius: 999px;
            padding: 0.18rem;
            gap: 0.2rem;
        }
        .pos-sister-pill {
            background: transparent;
            color: #94a3b8;
            border: none;
            border-radius: 999px;
            padding: 0.34rem 0.78rem;
            font-size: 0.8rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.15s;
        }
        .pos-sister-pill:hover {
            color: #f8fafc;
        }
        .pos-sister-pill.is-active {
            background: #2b6e78;
            color: #ffffff;
        }
        .pos-support-toggle {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            background: #1a212b;
            color: #94a3b8;
            border: 1px solid rgba(203, 213, 225, 0.18);
            border-radius: 999px;
            padding: 0.42rem 0.9rem;
            font-size: 0.82rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.15s;
        }
        .pos-support-toggle.is-on {
            background: rgba(43, 110, 120, 0.24);
            border-color: #3d8b96;
            color: #7ec4ce;
        }

        /* Mode Tabs */
        .pos-mode-tabs {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin-bottom: 1.15rem;
        }
        .pos-mode-tab {
            display: inline-flex;
            align-items: center;
            gap: 0.48rem;
            background: #151a21;
            color: #94a3b8;
            border: 1px solid rgba(203, 213, 225, 0.15);
            border-radius: 10px;
            padding: 0.58rem 1rem;
            font-size: 0.88rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.15s;
        }
        .pos-mode-tab:hover {
            background: #1a212b;
            color: #e2e8f0;
        }
        .pos-mode-tab.is-active {
            background: #2b6e78;
            border-color: #4c9ba6;
            color: #ffffff;
        }
        .pos-tab-sub {
            font-size: 0.76rem;
            font-weight: 600;
            opacity: 0.82;
        }

        /* Hero */
        .pos-hero {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 14px;
            padding: 1.3rem 1.45rem;
            margin-bottom: 1.2rem;
        }
        .pos-kicker {
            font-size: 0.75rem;
            font-weight: 700;
            letter-spacing: 0.06em;
            text-transform: uppercase;
            color: #7ec4ce;
            margin-bottom: 0.4rem;
        }
        .pos-hero h1 {
            margin: 0 0 0.4rem;
            font-size: 1.5rem;
            font-weight: 800;
            color: #f8fafc;
            letter-spacing: -0.01em;
        }
        .pos-hero p {
            margin: 0;
            color: #94a3b8;
            font-size: 0.93rem;
            line-height: 1.55;
            max-width: 72ch;
        }

        /* 12-card Overview Grid */
        .pos-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(275px, 1fr));
            gap: 0.95rem;
        }
        .pos-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 13px;
            padding: 1.1rem 1.15rem;
            display: flex;
            flex-direction: column;
            gap: 0.55rem;
            cursor: pointer;
            transition: border-color 0.15s, transform 0.15s;
        }
        .pos-card:hover {
            border-color: #3d8b96;
            transform: translateY(-1px);
        }
        .pos-card.is-done {
            border-color: rgba(74, 222, 128, 0.35);
        }
        .pos-card-thumb {
            width: 100%;
            aspect-ratio: 16 / 9;
            object-fit: cover;
            border-radius: 9px;
            display: block;
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.12);
            margin-bottom: 0.15rem;
        }
        .pos-card-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.5rem;
        }
        .pos-felt-num {
            font-size: 0.74rem;
            font-weight: 800;
            color: #fbbf24;
            background: rgba(251, 191, 36, 0.12);
            border: 1px solid rgba(251, 191, 36, 0.28);
            border-radius: 6px;
            padding: 0.15rem 0.5rem;
        }
        .pos-done-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.28rem;
            font-size: 0.74rem;
            font-weight: 700;
            color: #4ade80;
            background: rgba(74, 222, 128, 0.12);
            border: 1px solid rgba(74, 222, 128, 0.32);
            border-radius: 999px;
            padding: 0.14rem 0.52rem;
        }
        .pos-pending-badge {
            font-size: 0.74rem;
            font-weight: 700;
            color: #64748b;
        }
        .pos-card-title {
            margin: 0;
            font-size: 1.06rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .pos-card-sub {
            margin: 0;
            font-size: 0.84rem;
            color: #94a3b8;
            line-height: 1.4;
        }
        .pos-verb-chips {
            display: flex;
            flex-wrap: wrap;
            gap: 0.3rem;
            margin-top: 0.2rem;
        }
        .pos-verb-chip {
            font-size: 0.73rem;
            font-weight: 600;
            color: #cbd5e1;
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.12);
            border-radius: 6px;
            padding: 0.16rem 0.45rem;
        }
        .pos-card-foot {
            margin-top: auto;
            padding-top: 0.55rem;
            display: flex;
            align-items: center;
            justify-content: flex-end;
            border-top: 1px solid rgba(203, 213, 225, 0.08);
        }

        /* Primary Button */
        .pos-btn-primary {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            background: #2b6e78;
            color: #f8fafc;
            border: 1px solid #3d8b96;
            border-radius: 8px;
            padding: 0.48rem 0.92rem;
            font-size: 0.85rem;
            font-weight: 700;
            cursor: pointer;
            transition: background 0.15s;
        }
        .pos-btn-primary:hover {
            background: #35838f;
        }

        /* Felt Workspace */
        .pos-felt-nav {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.55rem;
            margin-bottom: 0.85rem;
        }
        .pos-felt-nav-arrows {
            display: flex;
            align-items: center;
            gap: 0.4rem;
        }
        .pos-felt-pills {
            display: flex;
            flex-wrap: wrap;
            gap: 0.32rem;
            margin-bottom: 1rem;
        }
        .pos-felt-pill {
            background: #1a212b;
            color: #94a3b8;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 7px;
            padding: 0.3rem 0.62rem;
            font-size: 0.77rem;
            font-weight: 700;
            cursor: pointer;
        }
        .pos-felt-pill.is-done {
            border-color: rgba(74, 222, 128, 0.4);
            color: #86efac;
        }
        .pos-felt-pill.is-active {
            background: #e2e8f0;
            color: #0f172a;
            border-color: #e2e8f0;
        }
        .pos-lab-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 14px;
            padding: 1.3rem 1.35rem;
        }
        .pos-lab-head {
            display: flex;
            flex-wrap: wrap;
            align-items: flex-start;
            justify-content: space-between;
            gap: 0.75rem;
            margin-bottom: 0.9rem;
        }
        .pos-lab-badge {
            display: inline-block;
            font-size: 0.74rem;
            font-weight: 800;
            color: #fbbf24;
            letter-spacing: 0.04em;
            text-transform: uppercase;
            margin-bottom: 0.2rem;
        }
        .pos-lab-title {
            margin: 0 0 0.25rem;
            font-size: 1.3rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .pos-lab-sub {
            margin: 0;
            font-size: 0.88rem;
            color: #94a3b8;
        }
        .pos-why-box {
            background: rgba(16, 20, 25, 0.8);
            border: 1px solid rgba(126, 196, 206, 0.28);
            border-radius: 9px;
            padding: 0.78rem 0.95rem;
            margin-bottom: 1rem;
            font-size: 0.88rem;
            color: #cbd5e1;
            line-height: 1.52;
        }
        .pos-why-box strong {
            color: #fde68a;
        }

        /* SVG Stage */
        .pos-svg-stage {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 11px;
            padding: 0.55rem;
            margin-bottom: 0.75rem;
            transition: border-color 0.25s, box-shadow 0.25s;
        }
        .pos-svg-stage svg {
            display: block;
            width: 100%;
            height: auto;
            margin: 0 auto;
        }
        .pos-svg-stage.is-prefix svg {
            max-width: 500px;
        }
        .pos-svg-stage.pos-mirror-flash {
            border-color: #fbbf24;
            box-shadow: 0 0 0 3px rgba(251, 191, 36, 0.26);
        }
        .pos-spec-node {
            cursor: pointer;
            outline: none;
        }
        .pos-spec-node:hover rect:first-child {
            stroke: rgba(126, 196, 206, 0.55);
        }
        .pos-verb-strip {
            display: flex;
            flex-wrap: wrap;
            gap: 0.42rem;
            margin-bottom: 0.95rem;
        }
        .pos-verb-btn {
            background: #1a212b;
            color: #cbd5e1;
            border: 1px solid rgba(203, 213, 225, 0.16);
            border-radius: 8px;
            padding: 0.42rem 0.78rem;
            font-size: 0.84rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.15s;
        }
        .pos-verb-btn:hover {
            border-color: #7ec4ce;
            color: #f8fafc;
        }
        .pos-verb-btn.is-active {
            background: #2b6e78;
            border-color: #fbbf24;
            color: #ffffff;
        }

        /* Selected Verb Inspector Card */
        .pos-inspector {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.15);
            border-left: 3px solid #2b6e78;
            border-radius: 11px;
            padding: 1rem 1.1rem;
            margin-bottom: 1.1rem;
        }
        .pos-insp-top {
            display: flex;
            flex-wrap: wrap;
            align-items: baseline;
            justify-content: space-between;
            gap: 0.5rem;
            margin-bottom: 0.45rem;
        }
        .pos-insp-lemma-wrap {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.5rem;
        }
        .pos-insp-lemma {
            font-size: 1.24rem;
            font-weight: 800;
            color: #fbbf24;
        }
        .pos-aspect-badge {
            font-size: 0.76rem;
            font-weight: 700;
            color: #7ec4ce;
            background: rgba(43, 110, 120, 0.22);
            border: 1px solid rgba(126, 196, 206, 0.35);
            border-radius: 999px;
            padding: 0.16rem 0.58rem;
        }
        .pos-insp-gloss {
            font-size: 0.88rem;
            font-weight: 700;
            color: #e2e8f0;
        }
        .pos-insp-cue {
            font-size: 0.82rem;
            color: #94a3b8;
            margin-bottom: 0.55rem;
        }
        .pos-anker-pl {
            font-size: 1.02rem;
            font-weight: 600;
            color: #f8fafc;
            line-height: 1.45;
            margin: 0 0 0.22rem;
        }
        .pos-anker-da {
            font-size: 0.87rem;
            color: #94a3b8;
            margin: 0;
        }

        /* Sub-tabs (used in Trin 1 felt workspace & trin 3 Ordbogs-grenen) */
        .pos-tabs {
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
            margin-bottom: 1rem;
        }
        .pos-tab {
            display: inline-flex;
            align-items: center;
            gap: 0.35rem;
            background: #1a212b;
            color: #94a3b8;
            border: 1px solid rgba(203, 213, 225, 0.16);
            border-radius: 999px;
            padding: 0.42rem 0.9rem;
            font-size: 0.83rem;
            font-weight: 700;
            cursor: pointer;
            transition: background 0.15s, border-color 0.15s, color 0.15s;
        }
        .pos-tab:hover {
            background: #232d3b;
            border-color: rgba(203, 213, 225, 0.34);
            color: #f8fafc;
        }
        .pos-tab.is-active {
            background: #e2e8f0;
            border-color: #e2e8f0;
            color: #0f172a;
        }

        /* Ordbogs-grenen (Trin 3 · WSJP) */
        .pos-ordbog-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
            gap: 0.6rem;
            margin-top: 0.7rem;
        }
        .pos-ordbog-cell {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.12);
            border-radius: 8px;
            padding: 0.62rem 0.78rem;
            font-size: 0.83rem;
            color: #cbd5e1;
            line-height: 1.48;
        }
        .pos-ordbog-label {
            display: block;
            font-size: 0.7rem;
            font-weight: 800;
            letter-spacing: 0.05em;
            text-transform: uppercase;
            color: #fbbf24;
            margin-bottom: 0.24rem;
        }
        .pos-ordbog-foot {
            margin-top: 0.75rem;
            display: flex;
            align-items: center;
            justify-content: flex-end;
            gap: 0.5rem;
            flex-wrap: wrap;
        }
        .pos-ob-filter-strip {
            display: flex;
            flex-wrap: wrap;
            gap: 0.32rem;
            margin-bottom: 0.9rem;
        }
        .pos-ob-filter-pill {
            background: #1a212b;
            color: #94a3b8;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 7px;
            padding: 0.28rem 0.62rem;
            font-size: 0.76rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.15s;
        }
        .pos-ob-filter-pill:hover {
            border-color: #7ec4ce;
            color: #f8fafc;
        }
        .pos-ob-filter-pill.is-active {
            background: #2b6e78;
            border-color: #4c9ba6;
            color: #ffffff;
        }
        .pos-ob-word-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(136px, 1fr));
            gap: 0.42rem;
            margin-bottom: 1rem;
        }
        .pos-ob-word-chip {
            background: #1a212b;
            color: #e2e8f0;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 9px;
            padding: 0.48rem 0.68rem;
            text-align: left;
            cursor: pointer;
            display: flex;
            flex-direction: column;
            gap: 0.12rem;
            transition: border-color 0.15s, background 0.15s;
        }
        .pos-ob-word-chip:hover {
            border-color: #7ec4ce;
            background: #202a36;
        }
        .pos-ob-word-chip.is-active {
            background: rgba(43, 110, 120, 0.32);
            border-color: #fbbf24;
            color: #ffffff;
        }
        .pos-ob-word-lemma {
            font-size: 0.88rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .pos-ob-word-chip.is-active .pos-ob-word-lemma {
            color: #fbbf24;
        }
        .pos-ob-word-meta {
            font-size: 0.71rem;
            color: #94a3b8;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        .pos-ob-wsjp-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.42rem;
            background: #2b6e78;
            color: #ffffff;
            border: 1px solid #4c9ba6;
            border-radius: 8px;
            padding: 0.48rem 0.92rem;
            font-size: 0.84rem;
            font-weight: 700;
            text-decoration: none;
            cursor: pointer;
            transition: background 0.15s, border-color 0.15s;
        }
        .pos-ob-wsjp-btn:hover {
            background: #35838f;
            border-color: #7ec4ce;
            color: #ffffff;
        }
        .pos-ob-word-pills {
            display: flex;
            flex-wrap: wrap;
            gap: 0.42rem;
            margin-bottom: 1rem;
        }
        .pos-ob-word-pill {
            display: inline-flex;
            align-items: center;
            gap: 0.42rem;
            background: #1a212b;
            color: #cbd5e1;
            border: 1px solid rgba(203, 213, 225, 0.16);
            border-radius: 999px;
            padding: 0.4rem 0.85rem;
            font-size: 0.85rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.15s;
        }
        .pos-ob-word-pill:hover {
            border-color: #7ec4ce;
            color: #f8fafc;
        }
        .pos-ob-word-pill.is-active {
            background: #e2e8f0;
            border-color: #e2e8f0;
            color: #0f172a;
        }
        .pos-ob-dot {
            width: 7px;
            height: 7px;
            border-radius: 50%;
            display: inline-block;
            background: rgba(148, 163, 184, 0.35);
        }
        .pos-ob-dot.is-done {
            background: #4ade80;
        }
        .pos-ob-stage {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 12px;
            padding: 1rem 1.05rem;
            margin-bottom: 1rem;
        }
        .pos-ob-force-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(205px, 1fr));
            gap: 0.6rem;
            margin-top: 0.75rem;
        }
        .pos-ob-force-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-left-width: 3px;
            border-radius: 10px;
            padding: 0.7rem 0.82rem;
        }
        .pos-ob-force-title {
            font-size: 0.88rem;
            font-weight: 800;
            color: #f8fafc;
            margin-bottom: 0.25rem;
        }
        .pos-ob-force-ex {
            font-size: 0.8rem;
            color: #94a3b8;
            line-height: 1.42;
        }
        .pos-ob-quote {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-left: 3px solid #7ec4ce;
            border-radius: 9px;
            padding: 0.85rem 1rem;
            margin-bottom: 0.85rem;
        }
        .pos-ob-quote-pl {
            font-size: 1.06rem;
            font-weight: 700;
            color: #f8fafc;
            line-height: 1.48;
            margin: 0;
        }
        .pos-ob-quote-da {
            font-size: 0.86rem;
            color: #94a3b8;
            margin: 0.28rem 0 0;
            line-height: 1.42;
        }
        .pos-ob-force-opts {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(205px, 1fr));
            gap: 0.55rem;
            margin-bottom: 0.85rem;
        }
        .pos-ob-force-btn {
            background: #1a212b;
            color: #f8fafc;
            border: 1.5px solid rgba(203, 213, 225, 0.18);
            border-left-width: 4px;
            border-radius: 10px;
            padding: 0.68rem 0.82rem;
            text-align: left;
            cursor: pointer;
            display: flex;
            flex-direction: column;
            gap: 0.18rem;
            transition: background 0.15s, border-color 0.15s;
        }
        .pos-ob-force-btn:hover:not(:disabled) {
            background: #232d3b;
            border-color: #7ec4ce;
        }
        .pos-ob-force-btn:disabled {
            cursor: default;
        }
        .pos-ob-force-btn.is-correct {
            background: rgba(34, 197, 94, 0.18);
            border-color: #4ade80;
        }
        .pos-ob-force-btn.is-wrong {
            background: rgba(239, 68, 68, 0.16);
            border-color: #f87171;
        }
        .pos-ob-bridge-list {
            display: flex;
            flex-direction: column;
            gap: 0.55rem;
            margin-bottom: 0.85rem;
        }
        .pos-ob-bridge-btn {
            background: #1a212b;
            color: #f1f5f9;
            border: 1.5px solid rgba(203, 213, 225, 0.18);
            border-radius: 10px;
            padding: 0.68rem 0.95rem;
            text-align: left;
            cursor: pointer;
            display: flex;
            align-items: baseline;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.45rem;
            transition: background 0.15s, border-color 0.15s;
        }
        .pos-ob-bridge-btn:hover:not(:disabled) {
            background: #243040;
            border-color: #7ec4ce;
        }
        .pos-ob-bridge-btn:disabled {
            cursor: default;
        }
        .pos-ob-bridge-btn.is-correct {
            background: rgba(34, 197, 94, 0.18);
            border-color: #4ade80;
            color: #bbf7d0;
        }
        .pos-ob-bridge-btn.is-wrong {
            background: rgba(239, 68, 68, 0.16);
            border-color: #f87171;
            color: #fecaca;
        }
        .pos-ob-bridge-ord {
            font-size: 0.98rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .pos-ob-bridge-kraft {
            font-size: 0.83rem;
            color: #94a3b8;
            font-weight: 500;
        }

        /* Sporjagt / Context Tasks */
        .pos-quiz-box {
            margin-top: 1.15rem;
            padding-top: 1.05rem;
            border-top: 1px solid rgba(203, 213, 225, 0.12);
        }
        .pos-quiz-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 0.55rem;
        }
        .pos-quiz-tag {
            font-size: 0.76rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #fbbf24;
        }
        .pos-quiz-count {
            font-size: 0.8rem;
            font-weight: 700;
            color: #94a3b8;
        }
        .pos-quiz-prompt {
            font-size: 0.92rem;
            color: #cbd5e1;
            margin: 0 0 0.5rem;
            line-height: 1.45;
        }
        .pos-quiz-sentence {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-left: 3px solid #fbbf24;
            border-radius: 8px;
            padding: 0.72rem 0.95rem;
            font-size: 1.04rem;
            font-weight: 600;
            color: #f8fafc;
            margin-bottom: 0.8rem;
        }
        .pos-blank {
            display: inline-block;
            min-width: 56px;
            text-align: center;
            color: #fbbf24;
            border-bottom: 2px solid #fbbf24;
            padding: 0 0.25rem;
            font-weight: 800;
        }
        .pos-options {
            display: flex;
            flex-wrap: wrap;
            gap: 0.55rem;
            margin-bottom: 0.8rem;
        }
        .pos-opt-btn {
            background: #1a212b;
            color: #f1f5f9;
            border: 1px solid rgba(203, 213, 225, 0.18);
            border-radius: 9px;
            padding: 0.55rem 1rem;
            font-size: 0.94rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.15s;
        }
        .pos-opt-btn:hover:not(:disabled) {
            background: #243040;
            border-color: #7ec4ce;
        }
        .pos-opt-btn.is-correct {
            background: rgba(34, 197, 94, 0.2);
            border-color: #4ade80;
            color: #bbf7d0;
        }
        .pos-opt-btn.is-wrong {
            background: rgba(239, 68, 68, 0.18);
            border-color: #f87171;
            color: #fecaca;
        }
        .pos-feedback {
            border-radius: 9px;
            padding: 0.78rem 0.95rem;
            font-size: 0.89rem;
            line-height: 1.5;
            margin-bottom: 0.75rem;
        }
        .pos-feedback.is-ok {
            background: rgba(34, 197, 94, 0.12);
            border: 1px solid rgba(74, 222, 128, 0.35);
            color: #dcfce7;
        }
        .pos-feedback.is-err {
            background: rgba(239, 68, 68, 0.12);
            border: 1px solid rgba(248, 113, 113, 0.35);
            color: #fee2e2;
        }
        .pos-mirror-cue {
            margin-top: 0.35rem;
            font-size: 0.81rem;
            font-weight: 700;
            color: #fbbf24;
        }

        /* Completion Card */
        .pos-complete-card {
            margin-top: 1rem;
            background: rgba(34, 197, 94, 0.1);
            border: 1px solid rgba(74, 222, 128, 0.4);
            border-radius: 12px;
            padding: 1.05rem 1.2rem;
        }
        .pos-complete-title {
            display: flex;
            align-items: center;
            gap: 0.45rem;
            font-size: 1.02rem;
            font-weight: 800;
            color: #86efac;
            margin: 0 0 0.35rem;
        }
        .pos-complete-text {
            margin: 0 0 0.85rem;
            font-size: 0.9rem;
            color: #e2e8f0;
            line-height: 1.48;
        }
        .pos-complete-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 0.55rem;
        }

        /* Prefix Lab 4x6 */
        .pos-matrix-row {
            margin-bottom: 0.8rem;
        }
        .pos-matrix-label {
            font-size: 0.74rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #94a3b8;
            margin-bottom: 0.4rem;
        }
        .pos-matrix-btns {
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
        }
        .pos-matrix-btn {
            background: #1a212b;
            color: #cbd5e1;
            border: 1px solid rgba(203, 213, 225, 0.16);
            border-radius: 8px;
            padding: 0.48rem 0.85rem;
            font-size: 0.88rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.15s;
        }
        .pos-matrix-btn:hover {
            border-color: #7ec4ce;
            color: #f8fafc;
        }
        .pos-matrix-btn.is-active {
            background: #2b6e78;
            border-color: #fbbf24;
            color: #ffffff;
        }
        .pos-matrix-btn-sub {
            font-size: 0.74rem;
            font-weight: 500;
            opacity: 0.8;
            margin-left: 0.35rem;
        }

        /* 5-Zone Panorama Vrimmelbillede */
        .pos-vrimmel-card {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 12px;
            padding: 0.8rem;
            margin-bottom: 0.9rem;
        }
        .pos-vrimmel-toolbar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.45rem;
            margin-bottom: 0.65rem;
        }
        .pos-vrimmel-bar-group {
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            gap: 0.4rem;
        }
        .pos-vr-pill {
            display: inline-flex;
            align-items: center;
            gap: 0.35rem;
            background: #1a212b;
            color: #94a3b8;
            border: 1px solid rgba(203, 213, 225, 0.16);
            border-radius: 999px;
            padding: 0.32rem 0.75rem;
            font-size: 0.79rem;
            font-weight: 700;
            cursor: pointer;
            transition: background 0.15s, border-color 0.15s, color 0.15s;
        }
        .pos-vr-pill:hover:not(:disabled) {
            background: #232d3b;
            border-color: rgba(203, 213, 225, 0.34);
            color: #f8fafc;
        }
        .pos-vr-pill.is-active {
            background: #e2e8f0;
            border-color: #e2e8f0;
            color: #0f172a;
        }
        .pos-vr-pill.is-primary {
            background: #2b6e78;
            border-color: #3d8b96;
            color: #ffffff;
        }
        .pos-vr-pill.is-primary:hover:not(:disabled) {
            background: #35838f;
            border-color: #4c9ba6;
        }
        .pos-vr-pill:disabled {
            opacity: 0.48;
            cursor: not-allowed;
        }
        .pos-vrimmel-frame {
            position: relative;
            width: 100%;
            border-radius: 10px;
            overflow: hidden;
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.14);
        }
        .pos-vrimmel-frame img {
            width: 100%;
            height: auto;
            display: block;
        }
        .pos-vrimmel-zone {
            position: absolute;
            top: 0;
            bottom: 0;
            border: 2px solid transparent;
            background: rgba(15, 20, 27, 0.08);
            cursor: pointer;
            transition: background 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            align-items: center;
            padding: 0.42rem 0.2rem;
            box-sizing: border-box;
        }
        .pos-vrimmel-zone:hover {
            background: rgba(251, 191, 36, 0.08);
            border-color: rgba(251, 191, 36, 0.55);
        }
        .pos-vrimmel-zone.is-active {
            background: rgba(251, 191, 36, 0.13);
            border-color: #fbbf24;
            box-shadow: inset 0 0 0 1px rgba(251, 191, 36, 0.5);
        }
        .pos-vrimmel-zone.is-ok {
            border-color: #4ade80;
            background: rgba(22, 163, 74, 0.15);
        }
        .pos-vrimmel-zone.is-no {
            border-color: #f87171;
            background: rgba(220, 38, 38, 0.15);
        }
        .pos-vz-badge {
            background: rgba(15, 20, 27, 0.88);
            border: 1px solid rgba(203, 213, 225, 0.28);
            color: #f8fafc;
            font-size: 0.72rem;
            font-weight: 800;
            padding: 0.18rem 0.5rem;
            border-radius: 999px;
            max-width: 96%;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            backdrop-filter: blur(4px);
        }
        .pos-vrimmel-zone.is-active .pos-vz-badge {
            background: #fbbf24;
            border-color: #fbbf24;
            color: #0f172a;
        }
        .pos-vrimmel-dropdowns {
            display: grid;
            grid-template-columns: repeat(5, 1fr);
            gap: 0.5rem;
            margin-top: 0.72rem;
        }
        @media (max-width: 720px) {
            .pos-vrimmel-dropdowns { grid-template-columns: 1fr; }
        }
        .pos-vd-cell {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.15);
            border-radius: 10px;
            padding: 0.52rem 0.58rem;
            display: flex;
            flex-direction: column;
            gap: 0.32rem;
        }
        .pos-vd-cell.is-ok { border-color: #4ade80; }
        .pos-vd-cell.is-no { border-color: #f87171; }
        .pos-vd-head {
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 0.73rem;
            font-weight: 800;
            color: #94a3b8;
        }
        .pos-vd-select {
            width: 100%;
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.24);
            color: #f8fafc;
            border-radius: 8px;
            padding: 0.42rem 0.48rem;
            font-size: 0.84rem;
            font-weight: 700;
            cursor: pointer;
        }
        .pos-vd-fb {
            font-size: 0.74rem;
            line-height: 1.32;
            display: flex;
            align-items: flex-start;
            gap: 0.25rem;
        }
        .pos-vd-fb.is-ok { color: #86efac; }
        .pos-vd-fb.is-no { color: #fde68a; }
        .pos-vrimmel-foot {
            margin-top: 0.72rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.5rem;
        }
    `,document.head.appendChild(g)}function wo(g,z,a={}){ho();let e=po(),j="felter",u=null,O="udforsk",N=null,G=!1,K=0,E=null,se=!1,C=!1,L="udforsk",ne=!1,ae=!1,oe=["","","","",""],Y=!1;const V=so||{},ze=mo(V),Pe=fo(V);let he=ze[0]?.id||"-jść",U=Pe[0]?.id||"w",ie=!1,X=0,I=null,de=!1,le=!1;const F=ro||{};let Q="udforsk",ye=!1,ve="all",me=null,ge=0,fe=0,ce=null,$e=0,Ce=!1;const je=new Set;let we=0,pe=null,Ne=0,Me=!1,xe=0,be=null,Le=0,Oe=!1;const _e=String(a?.subRoute||a?.subPath||"").trim();if(_e){const H=_e.split("/").filter(Boolean).map(S=>{try{return decodeURIComponent(S)}catch{return S}}),y=(H[0]||"").toLowerCase(),c=(H[1]||"").toLowerCase(),D=H[2]||"";if(y==="praefiks"||y==="prefiks"||y==="trin2")j="praefiks";else if(y==="ordbog"||y==="trin3")if(j="ordbog",c==="banea"||c==="kraft"){if(Q="baneA",D&&Array.isArray(F.kraftOrd)){const S=F.kraftOrd.findIndex(x=>String(x.id||"").toLowerCase()===D.toLowerCase()||String(x.ord||"").toLowerCase()===D.toLowerCase());S>=0&&(ge=S)}}else c==="baneb"?Q="baneB":c==="banec"?Q="baneC":(Q="udforsk",D&&(me=D));else{const S=y.match(/felt[-_]?(\d+)/);if(S){const x=Number(S[1]);x>=1&&x<=_.length&&(j="felter",u=x-1,c==="sporjagt"&&(O="sporjagt"))}}}function Se(H){j="felter",u=H;const y=_[H];N=Ee(y)[0]?.lemma||null,O="udforsk",G=!1,K=0,E=null,se=!1,C=!1,L="udforsk",ne=!1,ae=!1,oe=["","","","",""],Y=!1,k()}function Ge(){j="praefiks",ie=!1,le=!1,k()}function Fe(H=null){j="ordbog",H&&(Q=H),ye=!1,k()}function Ue(H){const y=document.getElementById(H);y&&(y.classList.add("pos-mirror-flash"),setTimeout(()=>y.classList.remove("pos-mirror-flash"),1250))}function k(){const H=Ye();g.innerHTML="";const y=document.createElement("div");y.className="pos-wrap";const c=document.createElement("div");c.className="pos-topbar";const D=document.createElement("div");D.className="pos-topbar-left";const S=document.createElement("button");S.type="button",S.className="pos-btn-ghost",S.innerHTML=`${Be}<span>${e?"Træn polsk":"Kurs polskiego"}</span>`,S.onclick=()=>z("polsk_hub"),D.appendChild(S);const x=document.createElement("div");x.className="pos-sister-group";const v=document.createElement("button");v.type="button",v.className="pos-sister-pill",v.textContent=e?"Grammatik og min sansning (polsk)":"Gramatyka i zmysły (Polski)",v.onclick=()=>z("polsk_grammatik_sansning"),x.appendChild(v);const q=document.createElement("button");q.type="button",q.className="pos-sister-pill is-active",q.textContent=e?"Ord og min sansning (polsk)":"Słowa i zmysły (Polski)",x.appendChild(q),D.appendChild(x);const J=document.createElement("button");J.type="button",J.className=`pos-support-toggle ${e?"is-on":""}`,J.innerHTML=`${lo}<span>${e?"Dansk støtte: Til":"Tylko po polsku"}</span>`,J.onclick=()=>{e=!e,bo(e),k()},c.appendChild(D),c.appendChild(J),y.appendChild(c);const m=document.createElement("div");m.className="pos-mode-tabs",m.setAttribute("role","tablist");const o=document.createElement("button");o.type="button",o.className=`pos-mode-tab ${j==="felter"?"is-active":""}`,o.innerHTML=`${Ke}<span>${e?"Trin 1 · De 12 sansefelter (60 ord)":"Etap 1 · 12 pól zmysłowych (60 słów)"}</span>`,o.onclick=()=>{j="felter",k()};const P=document.createElement("button");P.type="button",P.className=`pos-mode-tab ${j==="praefiks"?"is-active":""}`,P.innerHTML=`${co}<span>${e?"Trin 2 · Præfiks-værksted":"Etap 2 · Warsztat przedrostków"}</span>`,P.onclick=()=>Ge();const f=document.createElement("button");f.type="button",f.className=`pos-mode-tab ${j==="ordbog"?"is-active":""}`,f.innerHTML=`${qe}<span>${e?"Trin 3 · Ordbogs-grenen (WSJP)":"Etap 3 · Gałąź słownikowa (WSJP)"}</span>`,f.onclick=()=>Fe(),m.appendChild(o),m.appendChild(P),m.appendChild(f),y.appendChild(m),j==="praefiks"?eo(y,H):j==="ordbog"?oo(y):u===null?Xe(y,H):Qe(y,H),g.appendChild(y)}function Xe(H,y){const c=_.filter(v=>y.has(v.id||`felt-${v.num}`)).length,D=_.reduce((v,q)=>v+(Array.isArray(q.ord)?q.ord.length:0),0),S=document.createElement("div");S.className="pos-hero",S.innerHTML=`
            <div class="pos-kicker">${e?`POLSK · ${_.length} SANSEFELTER · ${D} VERBER · ${c} / ${_.length} FULDFØRT`:`POLSKI · ${_.length} PÓL · ${D} CZASOWNIKÓW · ${c} / ${_.length}`}</div>
            <h1>${e?"Ord og min sansning af verden - polsk":"Słowa i moje zmysły - polski"}</h1>
            <p>${e?"Udforsk 60 højfrekvente polske verber fordelt på 12 sansefelter fra kraft 1 til 5 - med aspektpar, retning, linse, ordbogs-gren (metafor, metonymi, meronymi, WSJP) og sporjagt.":"Odkryj 60 polskich czasowników w 12 polach zmysłowych w skali od 1 do 5 - z parami aspektowymi, kierunkiem, soczewką i zadaniami w kontekście."}</p>
        `,H.appendChild(S);const x=document.createElement("div");x.className="pos-grid",_.forEach((v,q)=>{const J=v.id||`felt-${v.num}`,m=y.has(J),o=Ee(v),P=e?v.titelDa||v.titelPl:v.titelPl||v.titelDa,f=e?v.undertitelDa||v.subtitleDa||v.undertitelPl||"":v.undertitelPl||v.subtitlePl||v.undertitelDa||"",i=document.createElement("div");i.className=`pos-card ${m?"is-done":""}`;const h=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 340"><rect width="1000" height="340" fill="#0f141b"/>${o.map((n,s)=>`<g><rect x="${s*200+8}" y="12" width="184" height="316" rx="14" fill="#151a21" stroke="rgba(203,213,225,0.18)" stroke-width="1.5"/><rect x="${s*200+76}" y="${220-n.kraft*24}" width="48" height="${n.kraft*24}" rx="6" fill="${s<2?"#38bdf8":s===2?"#5eead4":"#fbbf24"}" opacity="0.78"/><text x="${s*200+100}" y="270" text-anchor="middle" fill="#f1f5f9" font-family="system-ui,sans-serif" font-size="22" font-weight="700">${n.lemma}</text></g>`).join("")}</svg>`)}`;i.innerHTML=`
                ${v.vrimmelImg?`<img class="pos-card-thumb" src="${p(`${Ve}${v.vrimmelImg}`)}" alt="${p(P)}" loading="lazy" onerror="this.onerror=null; this.src='${h}';" />`:""}
                <div class="pos-card-head">
                    <span class="pos-felt-num">${e?`Felt ${v.num}`:`Pole ${v.num}`}</span>
                    ${m?`<span class="pos-done-badge">${ke}<span>${e?"Fuldført":"Ukończono"}</span></span>`:`<span class="pos-pending-badge">${o.length} ${e?"verber":"słów"}</span>`}
                </div>
                <h2 class="pos-card-title">${p(P)}</h2>
                <p class="pos-card-sub">${p(f)}</p>
                <div class="pos-verb-chips">
                    ${o.map(n=>`<span class="pos-verb-chip">${p(n.lemma)}</span>`).join("")}
                </div>
                <div class="pos-card-foot">
                    <button type="button" class="pos-btn-primary">
                        <span>${e?"Åbn felt":"Otwórz"}</span>${re}
                    </button>
                </div>
            `,i.onclick=()=>Se(q),x.appendChild(i)}),H.appendChild(x)}function Qe(H,y){const c=_[u];if(!c){u=null,k();return}const D=c.id||`felt-${c.num}`,S=Ee(c);(!N||!S.some(t=>t.lemma===N))&&(N=S[0]?.lemma||null);const x=S.find(t=>t.lemma===N)||S[0],v=document.createElement("div");v.className="pos-felt-nav";const q=document.createElement("button");q.type="button",q.className="pos-btn-ghost",q.innerHTML=`${Be}<span>${e?"Alle 12 sansefelter":"Wszystkie 12 pól"}</span>`,q.onclick=()=>{u=null,k()};const J=document.createElement("div");J.className="pos-felt-nav-arrows";const m=document.createElement("button");m.type="button",m.className="pos-btn-ghost",m.disabled=u<=0,m.innerHTML=`${Be}<span>${e?"Forrige":"Poprzednie"}</span>`,m.onclick=()=>{u>0&&Se(u-1)};const o=document.createElement("button");o.type="button",o.className="pos-btn-ghost",o.disabled=u>=_.length-1,o.innerHTML=`<span>${e?"Næste":"Następne"}</span>${io}`,o.onclick=()=>{u<_.length-1&&Se(u+1)},J.appendChild(m),J.appendChild(o),v.appendChild(q),v.appendChild(J),H.appendChild(v);const P=document.createElement("div");P.className="pos-felt-pills",_.forEach((t,r)=>{const b=t.id||`felt-${t.num}`,l=document.createElement("button");l.type="button",l.className=`pos-felt-pill ${r===u?"is-active":""} ${y.has(b)?"is-done":""}`,l.textContent=`${t.num}. ${e?t.titelDa||t.titelPl:t.titelPl||t.titelDa}`,l.onclick=()=>Se(r),P.appendChild(l)}),H.appendChild(P);const f=document.createElement("div");f.className="pos-lab-card";const i=e?c.titelDa||c.titelPl:c.titelPl||c.titelDa,h=e?c.undertitelDa||c.subtitleDa||c.undertitelPl||"":c.undertitelPl||c.subtitlePl||c.undertitelDa||"",n=document.createElement("div");if(n.className="pos-lab-head",n.innerHTML=`
            <div>
                <span class="pos-lab-badge">${e?`Felt ${c.num} af ${_.length}`:`Pole ${c.num} z ${_.length}`}</span>
                <h2 class="pos-lab-title">${p(i)}</h2>
                <p class="pos-lab-sub">${p(h)}</p>
            </div>
            <button type="button" class="pos-btn-ghost" id="pos-felt-why-btn">
                ${He}<span>${e?G?"Skjul forklaring":"Hvorfor?":G?"Ukryj":"Dlaczego?"}</span>
            </button>
        `,n.querySelector("#pos-felt-why-btn").onclick=()=>{G=!G,k()},f.appendChild(n),G){const t=document.createElement("div");t.className="pos-why-box",t.innerHTML=B(e?c.hvorforDa||c.hvorforPl:c.hvorforPl||c.hvorforDa),f.appendChild(t)}const s=document.createElement("div");s.className="pos-tabs",s.setAttribute("role","tablist");const T=Array.isArray(c.sporjagt)?c.sporjagt.length:5;if([{id:"udforsk",label:e?"1. Udforsk (Panorama & spektrum)":"1. Odkrywaj (Obraz i spektrum)"},{id:"sporjagt",label:e?`2. Sporjagt (${T} opgaver)`:`2. Zadania w kontekście (${T})`}].forEach(t=>{const r=document.createElement("button");r.type="button",r.className=`pos-tab ${O===t.id?"is-active":""}`,r.textContent=t.label,r.onclick=()=>{O=t.id,k()},s.appendChild(r)}),f.appendChild(s),O==="udforsk"&&c.vrimmelImg&&Array.isArray(c.vrimmelZones)&&c.vrimmelZones.length){const t=c.vrimmelZones,r=[...S].map(w=>w.lemma).sort((w,$)=>w.localeCompare($,"pl")),b=t.every((w,$)=>!!oe[$]),l=t.reduce((w,$,R)=>w+(oe[R]===$.lemma?1:0),0),d=document.createElement("div");d.className="pos-vrimmel-card",d.innerHTML=`
                <div class="pos-vrimmel-toolbar">
                    <div class="pos-vrimmel-bar-group">
                        <button type="button" class="pos-vr-pill ${L==="udforsk"?"is-active":""}" data-pos-vr-mode="udforsk">
                            ${e?"Udforsk billedet":"Odkrywaj obraz"}
                        </button>
                        <button type="button" class="pos-vr-pill ${L==="gaet"?"is-active":""}" data-pos-vr-mode="gaet">
                            ${e?"Gæt på billedet (Rullemenu)":"Zgadnij na obrazie"}
                        </button>
                    </div>
                    <div class="pos-vrimmel-bar-group">
                        ${L==="gaet"?`
                            <button type="button" class="pos-vr-pill ${ae?"is-active":""}" id="pos-vr-help">
                                ${e?ae?"Skjul kraft-hjælp":"Vis kraft-hjælp":ae?"Ukryj siłę":"Pokaż siłę"}
                            </button>
                        `:`
                            <button type="button" class="pos-vr-pill ${ne?"is-active":""}" id="pos-vr-pure">
                                ${e?ne?"Vis felter":"Rent billede":ne?"Pokaż pola":"Czysty obraz"}
                            </button>
                        `}
                    </div>
                </div>

                <div class="pos-vrimmel-frame">
                    <img src="${p(`${Ve}${c.vrimmelImg}`)}" alt="${p(i)}" onerror="this.onerror=null; this.src='data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 340"><rect width="1000" height="340" fill="#0f141b"/>${t.map((w,$)=>{const R=S.find(te=>te.lemma===w.lemma)||{kraft:$+1};return`<g><rect x="${$*200+8}" y="12" width="184" height="316" rx="14" fill="#151a21" stroke="rgba(203,213,225,0.18)" stroke-width="1.5"/><rect x="${$*200+76}" y="${230-R.kraft*24}" width="48" height="${R.kraft*24}" rx="6" fill="${$<2?"#38bdf8":$===2?"#5eead4":"#fbbf24"}" opacity="0.75"/></g>`}).join("")}</svg>`)}';" />
                    ${ne?"":t.map((w,$)=>{const R=S.find(to=>to.lemma===w.lemma);let De=L==="udforsk"&&w.lemma===N?"is-active":"";L==="gaet"&&Y&&(De=oe[$]===w.lemma?"is-ok":"is-no");const Ae=L==="udforsk"?`${$+1}. ${w.lemma}`:ae&&R?`${$+1} · ${R.kraft}/5`:`${$+1}`,ue=L==="udforsk"?w.lemma:e?`Felt ${$+1}`:`Pole ${$+1}`;return`
                            <button type="button" class="pos-vrimmel-zone ${De}" data-pos-vr-zone="${$}"
                                style="left:${w.leftPct}%; width:${w.widthPct}%;" title="${p(ue)}">
                                <span class="pos-vz-badge">${p(Ae)}</span>
                                <span></span>
                            </button>
                        `}).join("")}
                </div>

                ${L==="gaet"?`
                    <div class="pos-vrimmel-dropdowns">
                        ${t.map((w,$)=>{const R=S.find(ue=>ue.lemma===w.lemma),te=Y&&oe[$]===w.lemma,De=Y&&oe[$]!==w.lemma,Ae=e?w.cueDa||w.cuePl||"":w.cuePl||w.cueDa||"";return`
                                <div class="pos-vd-cell ${te?"is-ok":""} ${De?"is-no":""}">
                                    <div class="pos-vd-head">
                                        <span>${e?`Felt ${$+1}`:`Pole ${$+1}`}</span>
                                        ${ae&&R?`<span style="color:#fbbf24;">${e?"Kraft":"Siła"} ${R.kraft}/5</span>`:""}
                                    </div>
                                    <select class="pos-vd-select" data-pos-vr-select="${$}" aria-label="${p(e?`Vælg verbum til felt ${$+1}`:`Wybierz czasownik dla pola ${$+1}`)}">
                                        <option value="">${e?"Vælg ord...":"Wybierz słowo..."}</option>
                                        ${r.map(ue=>`<option value="${p(ue)}" ${oe[$]===ue?"selected":""}>${p(ue)}</option>`).join("")}
                                    </select>
                                    ${Y?`
                                        <div class="pos-vd-fb ${te?"is-ok":"is-no"}">
                                            ${te?`<span style="flex-shrink:0; margin-top:1px;">${ke}</span><span>${p(Ae)}</span>`:`<span>${e?"Rigtigt:":"Poprawnie:"} <strong>${p(w.lemma)}</strong></span>`}
                                        </div>
                                    `:""}
                                </div>
                            `}).join("")}
                    </div>

                    <div class="pos-vrimmel-foot">
                        <span style="font-size:0.84rem; color:${Y?l===t.length?"#86efac":"#fde68a":"#94a3b8"};">
                            ${Y?e?`${l} / ${t.length} rigtige${l===t.length?" - alle fem scener sidder i skabet!":" - ret de røde felter eller tjek i Udforsk billedet."}`:`${l} / ${t.length} poprawnych${l===t.length?" - wszystkie pięć scen dopasowanych!":" - popraw czerwone pola lub sprawdź w trybie Odkrywaj obraz."}`:e?"Vælg et polsk verbum i hver af de 5 rullemenuer - brug billedets scener som holdepunkter.":"Wybierz czasownik w każdej z 5 list - dopasuj słowa do scen na obrazie."}
                        </span>
                        <div class="pos-vrimmel-bar-group">
                            ${Y?`<button type="button" class="pos-vr-pill" id="pos-vr-reset">${e?"Prøv igen":"Spróbuj ponownie"}</button>`:""}
                            <button type="button" class="pos-vr-pill is-primary" id="pos-vr-check" ${b?"":"disabled"}>
                                ${e?"Tjek svar":"Sprawdź"}
                            </button>
                        </div>
                    </div>
                `:""}
            `,d.querySelectorAll("[data-pos-vr-mode]").forEach(w=>{w.onclick=()=>{L=w.getAttribute("data-pos-vr-mode"),ne=!1,k()}});const M=d.querySelector("#pos-vr-pure");M&&(M.onclick=()=>{ne=!ne,k()});const Z=d.querySelector("#pos-vr-help");Z&&(Z.onclick=()=>{ae=!ae,k()}),d.querySelectorAll("[data-pos-vr-zone]").forEach(w=>{w.onclick=()=>{const $=parseInt(w.getAttribute("data-pos-vr-zone"),10),R=t[$];if(R)if(L==="udforsk")N=R.lemma,C=!1,k();else{const te=d.querySelector(`[data-pos-vr-select="${$}"]`);te&&te.focus()}}}),d.querySelectorAll("[data-pos-vr-select]").forEach(w=>{w.onchange=()=>{const $=parseInt(w.getAttribute("data-pos-vr-select"),10);oe[$]=w.value,Y=!1,k()}});const W=d.querySelector("#pos-vr-check");W&&(W.onclick=()=>{Y=!0,k()});const ee=d.querySelector("#pos-vr-reset");ee&&(ee.onclick=()=>{oe=["","","","",""],Y=!1,k()}),f.appendChild(d)}if(O==="udforsk"||O==="sporjagt"){const t=document.createElement("div");t.className="pos-svg-stage",t.id="pos-spectrum-stage",t.innerHTML=uo(S,N,C,e),t.querySelectorAll(".pos-spec-node").forEach(r=>{const b=()=>{N=r.getAttribute("data-lemma"),C=!1,k()};r.addEventListener("click",b),r.addEventListener("keydown",l=>{(l.key==="Enter"||l.key===" ")&&(l.preventDefault(),b())})}),f.appendChild(t)}if(O==="udforsk"){const t=document.createElement("div");t.className="pos-verb-strip",S.forEach(r=>{const b=document.createElement("button");b.type="button",b.className=`pos-verb-btn ${r.lemma===N?"is-active":""}`,b.textContent=`${r.kraft||""} · ${r.lemma}`,b.onclick=()=>{N=r.lemma,C=!1,k()},t.appendChild(b)}),f.appendChild(t)}if(O==="udforsk"&&x){const t=document.createElement("div");t.className="pos-inspector",t.innerHTML=`
                <div class="pos-insp-top">
                    <div class="pos-insp-lemma-wrap">
                        <span class="pos-insp-lemma">${p(x.lemma)}</span>
                        ${x.aspektPar?`<span class="pos-aspect-badge">${p(x.aspektPar)}</span>`:""}
                    </div>
                    ${e&&x.daGloss?`<span class="pos-insp-gloss">${p(x.daGloss)}</span>`:""}
                </div>
                <div class="pos-insp-cue">
                    ${p(e?x.ikonLabelDa||x.ikonLabelPl||"":x.ikonLabelPl||x.ikonLabelDa||"")}
                    ${x.kraft?` · ${e?"Kraft":"Siła"} ${x.kraft}/5`:""}
                    ${x.retning?` · ${e?"Retning":"Kierunek"}: ${p(x.retning)}`:""}
                    ${x.linse?` · ${e?"Linse":"Soczewka"}: ${p(x.linse)}`:""}
                </div>
                <p class="pos-anker-pl">${B(x.ankerPl||"")}</p>
                ${e&&x.ankerDa?`<p class="pos-anker-da">${B(x.ankerDa)}</p>`:""}
            `,f.appendChild(t)}if(O==="sporjagt"){const t=Array.isArray(c.sporjagt)?c.sporjagt:[],r=t[K],b=document.createElement("div");if(b.className="pos-quiz-box",!se&&r){const l=e?r.promptDa||r.promptPl||"":r.promptPl||r.promptDa||"",d=r.sentencePl||r.saetningPl||r.saetning||"";b.innerHTML=`
                <div class="pos-quiz-head">
                    <span class="pos-quiz-tag">${e?"Sporjagt":"Zadanie w kontekście"}</span>
                    <span class="pos-quiz-count">${K+1} / ${t.length}</span>
                </div>
                ${l?`<p class="pos-quiz-prompt">${B(l)}</p>`:""}
                <div class="pos-quiz-sentence">${Re(d)}</div>
                <div class="pos-options" id="pos-felt-options"></div>
                <div id="pos-felt-fb"></div>
            `;const M=b.querySelector("#pos-felt-options"),Z=b.querySelector("#pos-felt-fb"),W=Array.isArray(r.options)?r.options:[];if(W.forEach((ee,w)=>{const $=document.createElement("button");$.type="button",$.className="pos-opt-btn",$.textContent=ee;const R=typeof r.correct=="number"?r.correct:W.indexOf(r.correct);E&&($.disabled=!0,w===R?$.classList.add("is-correct"):w===E.selectedIdx&&$.classList.add("is-wrong")),$.onclick=()=>{if(E)return;const te=w===R;E={selectedIdx:w,isCorrect:te},r.targetLemma&&(N=r.targetLemma),C=!te,k(),te||Ue("pos-spectrum-stage")},M.appendChild($)}),E){const ee=document.createElement("div");ee.className=`pos-feedback ${E.isCorrect?"is-ok":"is-err"}`;const w=e?r.feedbackDa||r.feedbackPl||"":r.feedbackPl||r.feedbackDa||"";ee.innerHTML=`
                    <div>${B(w)}</div>
                    ${E.isCorrect?"":`<div class="pos-mirror-cue">↑ ${e?"Se målverbet fremhævet i spektrum-diagrammet ovenfor":"Zobacz właściwy czasownik podświetlony na spektrum powyżej"}</div>`}
                `,Z.appendChild(ee);const $=K>=t.length-1,R=document.createElement("button");R.type="button",R.className="pos-btn-primary",R.innerHTML=`<span>${$?e?"Fuldfør felt":"Zakończ pole":e?"Næste opgave":"Następne zadanie"}</span>${re}`,R.onclick=()=>{$?(Ie(D),se=!0,E=null,C=!1):(K++,E=null,C=!1),k()},Z.appendChild(R)}}f.appendChild(b)}if(se||y.has(D)){const t=u<_.length-1,r=document.createElement("div");r.className="pos-complete-card",r.innerHTML=`
                <h3 class="pos-complete-title">${ke}<span>${e?`Felt ${c.num} fuldført: ${i}`:`Pole ${c.num} ukończone: ${i}`}</span></h3>
                <p class="pos-complete-text">${e?t?"Du har arbejdet dig gennem alle fem verber i feltet. Gå videre til næste sansefelt, eller gentag sporjagten.":"Du har gennemført alle 12 sansefelter! Prøv nu Præfiks-værkstedet og kombiner rødder med rumlige præfikser.":t?"Ukończyłeś wszystkie pięć czasowników w tym polu. Przejdź do następnego pola lub powtórz zadania.":"Ukończyłeś wszystkie 12 pól! Wypróbuj teraz Warsztat przedrostków."}</p>
                <div class="pos-complete-actions" id="pos-felt-comp-actions"></div>
            `;const b=r.querySelector("#pos-felt-comp-actions");if(t){const l=_[u+1],d=document.createElement("button");d.type="button",d.className="pos-btn-primary",d.innerHTML=`<span>${e?`Næste felt: ${l.num}. ${l.titelDa||l.titelPl}`:`Następne pole: ${l.num}. ${l.titelPl||l.titelDa}`}</span>${re}`,d.onclick=()=>Se(u+1),b.appendChild(d)}else{const l=document.createElement("button");l.type="button",l.className="pos-btn-primary",l.innerHTML=`<span>${e?"Videre til Præfiks-værkstedet":"Przejdź do Warsztatu przedrostków"}</span>${re}`,l.onclick=()=>Ge(),b.appendChild(l)}if(se){const l=document.createElement("button");l.type="button",l.className="pos-btn-ghost",l.textContent=e?"Prøv sporjagten igen":"Powtórz zadania",l.onclick=()=>{K=0,E=null,se=!1,C=!1,k()},b.appendChild(l)}f.appendChild(r)}H.appendChild(f)}function eo(H,y){const c=go(V,he,U),D=document.createElement("div");D.className="pos-lab-card";const S=e?V.titelDa||"Præfiks-værksted: Rumlige vektorer":V.titelPl||"Warsztat przedrostków: Wektory przestrzenne",x=e?V.undertitelDa||V.subtitleDa||"Kombinér 4 kernerødder med 6 rumlige præfikser og se bevægelsen i rummet.":V.undertitelPl||V.subtitlePl||"Połącz 4 rdzenie z 6 przedrostkami przestrzennymi i zobacz wektor ruchu.",v=document.createElement("div");if(v.className="pos-lab-head",v.innerHTML=`
            <div>
                <span class="pos-lab-badge">${e?"4 × 6 PRÆFIKS-LAB · 24 KOMBINATIONER":"4 × 6 LABORATORIUM · 24 KOMBINACJE"}</span>
                <h2 class="pos-lab-title">${p(S)}</h2>
                <p class="pos-lab-sub">${p(x)}</p>
            </div>
            <button type="button" class="pos-btn-ghost" id="pos-prefix-why-btn">
                ${He}<span>${e?ie?"Skjul forklaring":"Hvorfor?":ie?"Ukryj":"Dlaczego?"}</span>
            </button>
        `,v.querySelector("#pos-prefix-why-btn").onclick=()=>{ie=!ie,k()},D.appendChild(v),ie){const n=document.createElement("div");n.className="pos-why-box",n.innerHTML=B(e?V.hvorforDa||V.hvorforPl||"":V.hvorforPl||V.hvorforDa||""),D.appendChild(n)}const q=document.createElement("div");q.className="pos-matrix-row",q.innerHTML=`<div class="pos-matrix-label">${e?"1. Vælg verberod (4 rødder)":"1. Wybierz rdzeń (4 rdzenie)"}</div><div class="pos-matrix-btns" id="pos-root-btns"></div>`;const J=q.querySelector("#pos-root-btns");ze.forEach(n=>{const s=document.createElement("button");s.type="button",s.className=`pos-matrix-btn ${n.id===he?"is-active":""}`,s.innerHTML=`<span>${p(e?n.labelDa:n.labelPl)}</span>`,s.onclick=()=>{he=n.id,le=!1,k()},J.appendChild(s)}),D.appendChild(q);const m=document.createElement("div");m.className="pos-matrix-row",m.innerHTML=`<div class="pos-matrix-label">${e?"2. Vælg rumligt præfiks (6 vektorer)":"2. Wybierz przedrostek (6 wektorów)"}</div><div class="pos-matrix-btns" id="pos-pref-btns"></div>`;const o=m.querySelector("#pos-pref-btns");Pe.forEach(n=>{const s=document.createElement("button");s.type="button",s.className=`pos-matrix-btn ${n.id===U?"is-active":""}`,s.innerHTML=`<span>${p(n.label)}</span>${e&&n.da?`<span class="pos-matrix-btn-sub">${p(n.da)}</span>`:""}`,s.onclick=()=>{U=n.id,le=!1,k()},o.appendChild(s)}),D.appendChild(m);const P=document.createElement("div");if(P.className="pos-svg-stage is-prefix",P.id="pos-prefix-stage",P.innerHTML=ko(U,c?.verb||"",le,e),D.appendChild(P),c){const n=document.createElement("div");n.className="pos-inspector",n.innerHTML=`
                <div class="pos-insp-top">
                    <div class="pos-insp-lemma-wrap">
                        <span class="pos-insp-lemma">${p(c.verb||"")}</span>
                        <span class="pos-aspect-badge">dk${c.ndk?` · ndk: ${p(c.ndk)}`:""}</span>
                    </div>
                    ${e&&c.da?`<span class="pos-insp-gloss">${p(c.da)}</span>`:""}
                </div>
                <p class="pos-anker-pl">${B(c.ankerPl||"")}</p>
                ${e&&c.ankerDa?`<p class="pos-anker-da">${B(c.ankerDa)}</p>`:""}
            `,D.appendChild(n)}const f=Array.isArray(V.opgaver)?V.opgaver:[],i=f[X],h=document.createElement("div");if(h.className="pos-quiz-box",!de&&i){const n=e?i.promptDa||i.promptPl||"":i.promptPl||i.promptDa||"",s=i.sentencePl||i.saetningPl||i.saetning||"";h.innerHTML=`
                <div class="pos-quiz-head">
                    <span class="pos-quiz-tag">${e?"Præfiks-test i kontekst":"Test przedrostków w kontekście"}</span>
                    <span class="pos-quiz-count">${X+1} / ${f.length}</span>
                </div>
                ${n?`<p class="pos-quiz-prompt">${B(n)}</p>`:""}
                <div class="pos-quiz-sentence">${Re(s)}</div>
                <div class="pos-options" id="pos-prefix-options"></div>
                <div id="pos-prefix-fb"></div>
            `;const T=h.querySelector("#pos-prefix-options"),A=h.querySelector("#pos-prefix-fb"),t=Array.isArray(i.options)?i.options:[],r=typeof i.correct=="number"?i.correct:t.indexOf(i.correct);if(t.forEach((b,l)=>{const d=document.createElement("button");d.type="button",d.className="pos-opt-btn",d.textContent=b,I&&(d.disabled=!0,l===r?d.classList.add("is-correct"):l===I.selectedIdx&&d.classList.add("is-wrong")),d.onclick=()=>{if(I)return;const M=l===r;if(I={selectedIdx:l,isCorrect:M},i.targetRoot){const Z=ze.find(W=>W.id===i.targetRoot||W.labelDa===i.targetRoot||W.labelPl===i.targetRoot);he=Z?Z.id:i.targetRoot}if(i.targetPrefix){const Z=Pe.find(W=>W.id===i.targetPrefix||Te(W.id)===Te(i.targetPrefix));U=Z?Z.id:i.targetPrefix}le=!M,k(),M||Ue("pos-prefix-stage")},T.appendChild(d)}),I){const b=document.createElement("div");b.className=`pos-feedback ${I.isCorrect?"is-ok":"is-err"}`;const l=e?i.feedbackDa||i.feedbackPl||"":i.feedbackPl||i.feedbackDa||"";b.innerHTML=`
                    <div>${B(l)}</div>
                    ${I.isCorrect?"":`<div class="pos-mirror-cue">↑ ${e?"Se den rumlige vektor fremhævet i diagrammet ovenfor":"Zobacz wektor przestrzenny na diagramie powyżej"}</div>`}
                `,A.appendChild(b);const d=X>=f.length-1,M=document.createElement("button");M.type="button",M.className="pos-btn-primary",M.innerHTML=`<span>${d?e?"Fuldfør værksted":"Zakończ warsztat":e?"Næste opgave":"Następne zadanie"}</span>${re}`,M.onclick=()=>{d?(Ie("praefiks_vaerksted"),de=!0,I=null,le=!1):(X++,I=null,le=!1),k()},A.appendChild(M)}}if(D.appendChild(h),de||y.has("praefiks_vaerksted")){const n=document.createElement("div");n.className="pos-complete-card",n.innerHTML=`
                <h3 class="pos-complete-title">${ke}<span>${e?"Præfiks-værksted fuldført!":"Warsztat przedrostków ukończony!"}</span></h3>
                <p class="pos-complete-text">${e?"Du har testet alle 10 rumlige præfiks-opgaver. Udforsk frit 4 × 6-matricen ovenfor, eller gå tilbage til de 12 sansefelter.":"Rozwiązałeś wszystkie 10 zadań z przedrostkami. Eksploruj dowolnie matrycę 4 × 6 powyżej lub wróć do 12 pól."}</p>
                <div class="pos-complete-actions" id="pos-pref-comp-actions"></div>
            `;const s=n.querySelector("#pos-pref-comp-actions"),T=document.createElement("button");T.type="button",T.className="pos-btn-primary",T.innerHTML=`${qe}<span>${e?"Videre til Trin 3 · Ordbogs-grenen":"Przejdź do Etapu 3 · Gałąź słownikowa"}</span>${re}`,T.onclick=()=>Fe("udforsk"),s.appendChild(T);const A=document.createElement("button");if(A.type="button",A.className="pos-btn-ghost",A.innerHTML=`${Ke}<span>${e?"Til 12 Sansefelter":"Do 12 Pól zmysłowych"}</span>`,A.onclick=()=>{j="felter",u=null,k()},s.appendChild(A),de){const t=document.createElement("button");t.type="button",t.className="pos-btn-ghost",t.textContent=e?"Prøv de 10 opgaver igen":"Powtórz 10 zadań",t.onclick=()=>{X=0,I=null,de=!1,le=!1,k()},s.appendChild(t)}D.appendChild(n)}H.appendChild(D)}function oo(H){const y=document.createElement("div");y.className="pos-lab-card";const c=document.createElement("div");if(c.className="pos-lab-head",c.innerHTML=`
            <div>
                <span class="pos-lab-badge">${e?"TRIN 3 · ORDBOGS-GRENEN (WSJP)":"ETAP 3 · GAŁĄŹ SŁOWNIKOWA (WSJP)"}</span>
                <h2 class="pos-lab-title">${e?"Ordbogs-grenen · Betydnings-værksted (WSJP)":"Gałąź słownikowa · Warsztat znaczeń (WSJP)"}</h2>
                <p class="pos-lab-sub">${e?"Træn øjet i at se, hvordan konkrete kropsverber vokser til metaforer, metonymier og faste udtryk i Wielki słownik języka polskiego.":"Zobacz, jak konkretne czasowniki cielesne rozrastają się w metafory, metonimie i stałe związki w Wielkim słowniku języka polskiego."}</p>
            </div>
            <button type="button" class="pos-btn-ghost" id="pos-ob-why-btn">
                ${He}<span>${e?ye?"Skjul forklaring":"Hvorfor?":ye?"Ukryj":"Dlaczego?"}</span>
            </button>
        `,c.querySelector("#pos-ob-why-btn").onclick=()=>{ye=!ye,k()},y.appendChild(c),ye){const m=document.createElement("div");m.className="pos-why-box",m.innerHTML=B(e?F.hvorforDa||F.hvorforPl||"":F.hvorforPl||F.hvorforDa||""),y.appendChild(m)}const D=Array.isArray(F.kraftOrd)?F.kraftOrd.length:8,S=Array.isArray(F.baneB)?F.baneB.length:8,x=Array.isArray(F.baneC)?F.baneC.length:5,v=_.reduce((m,o)=>m+(Array.isArray(o.ord)?o.ord.length:0),0),q=document.createElement("div");if(q.className="pos-tabs",q.setAttribute("role","tablist"),[{id:"udforsk",label:e?`1. Udforsk alle ${v} ord`:`1. Odkrywaj wszystkie ${v} słów`},{id:"baneA",label:e?`2. Mærk kraften i ordet (${D} ord)`:`2. Poczuj siłę w słowie (${D} słów)`},{id:"baneB",label:e?`3. Byg broen (${S})`:`3. Zbuduj most (${S})`},{id:"baneC",label:e?`4. Ordbogs-detektiv (${x})`:`4. Detektyw słownikowy (${x})`}].forEach(m=>{const o=document.createElement("button");o.type="button",o.className=`pos-tab ${Q===m.id?"is-active":""}`,o.textContent=m.label,o.onclick=()=>{Q=m.id,k()},q.appendChild(o)}),y.appendChild(q),Q==="udforsk"){const m=document.createElement("div");m.className="pos-ob-filter-strip";const o=document.createElement("button");o.type="button",o.className=`pos-ob-filter-pill ${ve==="all"?"is-active":""}`,o.textContent=e?`Alle ${_.length} felter (${v})`:`Wszystkie ${_.length} pól (${v})`,o.onclick=()=>{ve="all",k()},m.appendChild(o),_.forEach((h,n)=>{const s=document.createElement("button");s.type="button",s.className=`pos-ob-filter-pill ${ve===n?"is-active":""}`,s.textContent=`${h.num}. ${e?h.titelDa||h.titelPl:h.titelPl||h.titelDa}`,s.onclick=()=>{ve=n;const T=Ee(h);T.length&&!T.some(A=>A.lemma===me)&&(me=T[0].lemma),k()},m.appendChild(s)}),y.appendChild(m);const P=[];_.forEach((h,n)=>{ve!=="all"&&ve!==n||Ee(h).forEach(s=>{P.push({verb:s,felt:h})})}),(!me||!P.some(h=>h.verb.lemma===me))&&(me=P[0]?.verb?.lemma||null);const f=P.find(h=>h.verb.lemma===me)||P[0],i=document.createElement("div");if(i.className="pos-ob-word-grid",P.forEach(({verb:h,felt:n})=>{const s=f&&h.lemma===f.verb.lemma,T=document.createElement("button");T.type="button",T.className=`pos-ob-word-chip ${s?"is-active":""}`,T.innerHTML=`
                    <span class="pos-ob-word-lemma">${p(h.lemma)}</span>
                    <span class="pos-ob-word-meta">${e?h.daGloss||`Felt ${n.num}`:`Pole ${n.num}`}</span>
                `,T.onclick=()=>{me=h.lemma,k()},i.appendChild(T)}),y.appendChild(i),f){const h=f.verb,n=f.felt,s=h.ordbog||{},T=e?s.metaforDa||s.metafor||s.metaforPl||"":s.metaforPl||s.metafor||s.metaforDa||"",A=e?s.metonymiDa||s.metonymi||s.metonymiPl||"":s.metonymiPl||s.metonymi||s.metonymiDa||"",t=e?s.meronymiDa||s.meronymi||s.meronymiPl||"":s.meronymiPl||s.meronymi||s.meronymiDa||"",r=s.wsjpUrl||`https://wsjp.pl/szukaj/podstawowe/wyniki?szukaj=${encodeURIComponent(h.lemma)}`,b=e?`Felt ${n.num} · ${n.titelDa||n.titelPl}`:`Pole ${n.num} · ${n.titelPl||n.titelDa}`,l=document.createElement("div");l.className="pos-inspector",l.style.marginBottom="0",l.innerHTML=`
                    <div class="pos-insp-top">
                        <div class="pos-insp-lemma-wrap">
                            <span class="pos-insp-lemma">${p(h.lemma)}</span>
                            ${h.aspektPar?`<span class="pos-aspect-badge">${p(h.aspektPar)}</span>`:""}
                            <span class="pos-verb-chip">${p(b)}</span>
                        </div>
                        ${e&&h.daGloss?`<span class="pos-insp-gloss">${p(h.daGloss)}</span>`:""}
                    </div>
                    <p class="pos-anker-pl">${B(h.ankerPl||"")}</p>
                    ${e&&h.ankerDa?`<p class="pos-anker-da">${B(h.ankerDa)}</p>`:""}
                    <div class="pos-ordbog-grid">
                        ${T?`<div class="pos-ordbog-cell"><span class="pos-ordbog-label">${e?"Metafor":"Metafora"}</span>${B(T)}</div>`:""}
                        ${A?`<div class="pos-ordbog-cell"><span class="pos-ordbog-label">${e?"Metonymi":"Metonimia"}</span>${B(A)}</div>`:""}
                        ${t?`<div class="pos-ordbog-cell"><span class="pos-ordbog-label">${e?"Meronymi":"Meronimia"}</span>${B(t)}</div>`:""}
                    </div>
                    <div class="pos-ordbog-foot">
                        <a class="pos-ob-wsjp-btn" href="${p(r)}" target="_blank" rel="noopener noreferrer">
                            ${We}<span>${e?`Slå «${h.lemma}» op i WSJP`:`Sprawdź «${h.lemma}» w WSJP`}</span>
                        </a>
                    </div>
                `,y.appendChild(l)}}if(Q==="baneA"){const m=Array.isArray(F.kraftOrd)?F.kraftOrd:[],o=m[ge]||m[0];if(o){const P=(ge+1)%m.length,f=m[P],i=Array.isArray(o.opgaver)?o.opgaver:[],h=Array.isArray(o.kraefter)?o.kraefter:[],n=o.wsjpUrl||`https://wsjp.pl/szukaj/podstawowe/wyniki?szukaj=${encodeURIComponent(o.ord)}`,s=document.createElement("div");s.className="pos-kicker",s.style.marginBottom="0.5rem",s.textContent=e?`VÆLG ET KERNEVERBUM · ${je.size} / ${m.length} FULDFØRT`:`WYBIERZ CZASOWNIK · ${je.size} / ${m.length} UKOŃCZONO`,y.appendChild(s);const T=document.createElement("div");T.className="pos-ob-word-pills",m.forEach((t,r)=>{const b=r===ge,l=je.has(t.id||t.ord),d=document.createElement("button");d.type="button",d.className=`pos-ob-word-pill ${b?"is-active":""}`,d.innerHTML=`<span>${p(t.ord)}</span><span class="pos-ob-dot ${l?"is-done":""}"></span>`,d.onclick=()=>{r!==ge&&(ge=r,fe=0,ce=null,$e=0,Ce=!1,k())},T.appendChild(d)}),y.appendChild(T);const A=document.createElement("div");if(A.className="pos-ob-stage",A.innerHTML=`
                    <div class="pos-insp-top" style="margin-bottom:0.5rem;">
                        <div>
                            <div class="pos-insp-lemma-wrap">
                                <span class="pos-insp-lemma">${p(o.ord)}</span>
                                ${e&&o.daGloss?`<span class="pos-insp-gloss">${p(o.daGloss)}</span>`:""}
                                ${o.wsjpRange?`<span class="pos-aspect-badge">${p(o.wsjpRange)}</span>`:""}
                            </div>
                            <p class="pos-anker-pl" style="margin-top:0.35rem;">${B(o.ankerPl||"")}</p>
                            ${e&&o.ankerDa?`<p class="pos-anker-da">${B(o.ankerDa)}</p>`:""}
                        </div>
                        <a class="pos-ob-wsjp-btn" href="${p(n)}" target="_blank" rel="noopener noreferrer">
                            ${We}<span>${e?`Åbn «${o.ord}» i WSJP`:`Otwórz «${o.ord}» w WSJP`}</span>
                        </a>
                    </div>
                    <div class="pos-ob-force-grid">
                        ${h.map(t=>{const r=e?t.titleDa||t.title||t.titlePl||"":t.titlePl||t.title||t.titleDa||"";return`
                                <div class="pos-ob-force-card" style="border-left-color:${p(t.color||"#7ec4ce")};">
                                    <div class="pos-ob-force-title" style="color:${p(t.color||"#f8fafc")};">${p(r)}</div>
                                    <div class="pos-ob-force-ex">${p(t.ex||"")}</div>
                                </div>
                            `}).join("")}
                    </div>
                `,y.appendChild(A),Ce){const t=document.createElement("div");t.className="pos-complete-card",t.style.marginTop="0",t.innerHTML=`
                        <h3 class="pos-complete-title">${ke}<span>${e?`«${o.ord}» fuldført · ${$e} / ${i.length} rigtige`:`«${o.ord}» ukończono · ${$e} / ${i.length} poprawnych`}</span></h3>
                        <p class="pos-complete-text">${e?`Du mærkede den fysiske kraft bag alle fire betydninger af <strong>${p(o.ord)}</strong> i WSJP.`:`Rozpoznałeś fizyczną siłę we wszystkich czterech użyciach czasownika <strong>${p(o.ord)}</strong>.`}</p>
                        <div class="pos-complete-actions" id="pos-ba-comp-actions"></div>
                    `;const r=t.querySelector("#pos-ba-comp-actions"),b=document.createElement("button");if(b.type="button",b.className="pos-btn-ghost",b.textContent=e?`Prøv «${o.ord}» igen`:`Powtórz «${o.ord}»`,b.onclick=()=>{fe=0,ce=null,$e=0,Ce=!1,k()},r.appendChild(b),f){const d=document.createElement("button");d.type="button",d.className="pos-btn-primary",d.innerHTML=`<span>${e?`Næste ord: «${f.ord}»`:`Następne słowo: «${f.ord}»`}</span>${re}`,d.onclick=()=>{ge=P,fe=0,ce=null,$e=0,Ce=!1,k()},r.appendChild(d)}const l=document.createElement("button");l.type="button",l.className="pos-btn-ghost",l.innerHTML=`<span>${e?"Videre til: Byg broen":"Przejdź do: Zbuduj most"}</span>${re}`,l.onclick=()=>{Q="baneB",k()},r.appendChild(l),y.appendChild(t)}else if(i[fe]){const t=i[fe],r=ce===t.svar,b=document.createElement("div");b.className="pos-quiz-box",b.style.marginTop="0",b.style.paddingTop="0.2rem",b.style.borderTop="none",b.innerHTML=`
                        <div class="pos-quiz-head">
                            <span class="pos-quiz-tag">${e?`Hvilken kraft i «${o.ord}» kan du mærke?`:`Jaką siłę czujesz w słowie «${o.ord}»?`}</span>
                            <span class="pos-quiz-count">${fe+1} / ${i.length}</span>
                        </div>
                        <div class="pos-ob-quote">
                            <p class="pos-ob-quote-pl">${B(t.citatPl||t.citat||"")}</p>
                            ${e&&t.citatDa?`<p class="pos-ob-quote-da">${B(t.citatDa)}</p>`:""}
                        </div>
                        <div class="pos-ob-force-opts" id="pos-ba-opts"></div>
                        <div id="pos-ba-fb"></div>
                    `;const l=b.querySelector("#pos-ba-opts"),d=b.querySelector("#pos-ba-fb");if(h.forEach(M=>{const Z=e?M.titleDa||M.title||M.titlePl||"":M.titlePl||M.title||M.titleDa||"",W=document.createElement("button");W.type="button",W.className="pos-ob-force-btn",W.style.borderLeftColor=M.color||"#7ec4ce",W.innerHTML=`
                            <span style="font-size:0.88rem; font-weight:800; color:#f8fafc;">${p(Z)}</span>
                            <span style="font-size:0.76rem; color:#94a3b8;">${p(M.ex||"")}</span>
                        `,ce!==null&&(W.disabled=!0,M.id===t.svar?W.classList.add("is-correct"):M.id===ce&&W.classList.add("is-wrong")),W.onclick=()=>{ce===null&&(ce=M.id,ce===t.svar&&$e++,k())},l.appendChild(W)}),ce!==null){const M=document.createElement("div");M.className=`pos-feedback ${r?"is-ok":"is-err"}`;const Z=e?t.feedbackDa||t.feedbackPl||"":t.feedbackPl||t.feedbackDa||"";M.innerHTML=`<div>${B(Z)}</div>`,d.appendChild(M);const W=fe>=i.length-1,ee=document.createElement("button");ee.type="button",ee.className="pos-btn-primary",ee.innerHTML=`<span>${W?e?"Se resultat":"Zobacz wynik":e?"Næste opgave":"Następne zadanie"}</span>${re}`,ee.onclick=()=>{W?(Ce=!0,je.add(o.id||o.ord)):(fe++,ce=null),k()},d.appendChild(ee)}y.appendChild(b)}}}if(Q==="baneB"){const m=Array.isArray(F.baneB)?F.baneB:[];if(Me){const o=document.createElement("div");o.className="pos-complete-card",o.style.marginTop="0",o.innerHTML=`
                    <h3 class="pos-complete-title">${ke}<span>${e?`Byg broen fuldført · ${Ne} / ${m.length} rigtige`:`Zbuduj most ukończono · ${Ne} / ${m.length} poprawnych`}</span></h3>
                    <p class="pos-complete-text">${e?"Godt gået! Du kan nu koble fysiske handlinger til overførte udtryk på polsk.":"Świetna robota! Potrafisz już łączyć fizyczne czynności z przenośnymi wyrażeniami po polsku."}</p>
                    <div class="pos-complete-actions" id="pos-bb-comp-actions"></div>
                `;const P=o.querySelector("#pos-bb-comp-actions"),f=document.createElement("button");f.type="button",f.className="pos-btn-ghost",f.textContent=e?"Prøv igen":"Spróbuj ponownie",f.onclick=()=>{we=0,pe=null,Ne=0,Me=!1,k()},P.appendChild(f);const i=document.createElement("button");i.type="button",i.className="pos-btn-primary",i.innerHTML=`<span>${e?"Videre til: Ordbogs-detektiv":"Przejdź do: Detektyw słownikowy"}</span>${re}`,i.onclick=()=>{Q="baneC",k()},P.appendChild(i),y.appendChild(o)}else if(m[we]){const o=m[we],P=pe===o.correct,f=e?o.feltDa||o.felt||o.feltPl||"":o.feltPl||o.felt||o.feltDa||"",i=o.saetningPl||o.saetning||"",h=o.valg&&o.valg[o.correct]?o.valg[o.correct].ord:"",n=pe!==null?B(i).replace(/_{3,}/g,`<strong style="color:#4ade80; text-decoration:underline; text-underline-offset:3px;">${p(h)}</strong>`):Re(i),s=document.createElement("div");s.className="pos-quiz-box",s.style.marginTop="0",s.style.paddingTop="0.2rem",s.style.borderTop="none",s.innerHTML=`
                    <div class="pos-quiz-head">
                        <span class="pos-quiz-tag">${e?"Byg broen":"Zbuduj most"}${f?` · ${p(f)}`:""}</span>
                        <span class="pos-quiz-count">${we+1} / ${m.length}</span>
                    </div>
                    <div class="pos-quiz-sentence" style="border-left-color:#38bdf8;">
                        <div>${n}</div>
                        ${e&&o.saetningDa?`<div class="pos-ob-quote-da">${B(o.saetningDa)}</div>`:""}
                    </div>
                    <p class="pos-quiz-prompt">${e?"Hvilket kropsverbum passer ind i hullet - ud fra den fysiske kraft?":"Który czasownik cielesny pasuje w lukę - na podstawie jego fizycznej siły?"}</p>
                    <div class="pos-ob-bridge-list" id="pos-bb-opts"></div>
                    <div id="pos-bb-fb"></div>
                `;const T=s.querySelector("#pos-bb-opts"),A=s.querySelector("#pos-bb-fb");if((Array.isArray(o.valg)?o.valg:[]).forEach((r,b)=>{const l=e?r.kraftDa||r.kraft||r.kraftPl||"":r.kraftPl||r.kraft||r.kraftDa||"",d=document.createElement("button");d.type="button",d.className="pos-ob-bridge-btn",d.innerHTML=`
                        <span class="pos-ob-bridge-ord">${p(r.ord||"")}</span>
                        <span class="pos-ob-bridge-kraft">${p(l)}</span>
                    `,pe!==null&&(d.disabled=!0,b===o.correct?d.classList.add("is-correct"):b===pe&&d.classList.add("is-wrong")),d.onclick=()=>{pe===null&&(pe=b,pe===o.correct&&Ne++,k())},T.appendChild(d)}),pe!==null){const r=document.createElement("div");r.className=`pos-feedback ${P?"is-ok":"is-err"}`;const b=e?o.feedbackDa||o.feedbackPl||"":o.feedbackPl||o.feedbackDa||"";r.innerHTML=`<div>${B(b)}</div>`,A.appendChild(r);const l=we>=m.length-1,d=document.createElement("button");d.type="button",d.className="pos-btn-primary",d.innerHTML=`<span>${l?e?"Se resultat":"Zobacz wynik":e?"Næste":"Następne"}</span>${re}`,d.onclick=()=>{l?Me=!0:(we++,pe=null),k()},A.appendChild(d)}y.appendChild(s)}}if(Q==="baneC"){const m=Array.isArray(F.baneC)?F.baneC:[];if(Oe){const o=document.createElement("div");o.className="pos-complete-card",o.style.marginTop="0",o.innerHTML=`
                    <h3 class="pos-complete-title">${ke}<span>${e?`Alle WSJP-missioner klaret · ${Le} / ${m.length} rigtige`:`Wszystkie misje WSJP ukończone · ${Le} / ${m.length} poprawnych`}</span></h3>
                    <p class="pos-complete-text">${e?"Du er nu fortrolig med at slå polske kerneverber op i WSJP og se forbindelsen mellem grundbetydning og faste vendinger.":"Potrafisz już wyszukiwać czasowniki w WSJP i rozpoznawać związek między znaczeniem dosłownym a frazeologizmami."}</p>
                    <div class="pos-complete-actions" id="pos-bc-comp-actions"></div>
                `;const P=o.querySelector("#pos-bc-comp-actions"),f=document.createElement("button");f.type="button",f.className="pos-btn-ghost",f.textContent=e?"Prøv missionerne igen":"Powtórz misje",f.onclick=()=>{xe=0,be=null,Le=0,Oe=!1,k()},P.appendChild(f);const i=document.createElement("button");i.type="button",i.className="pos-btn-primary",i.innerHTML=`${qe}<span>${e?`Udforsk alle ${v} ord`:`Odkrywaj wszystkie ${v} słów`}</span>`,i.onclick=()=>{Q="udforsk",k()},P.appendChild(i),y.appendChild(o)}else if(m[xe]){const o=m[xe],P=be===o.correct,f=o.wsjpUrl||`https://wsjp.pl/szukaj/podstawowe/wyniki?szukaj=${encodeURIComponent(o.ord||"")}`,i=e?o.missionDa||o.mission||o.missionPl||"":o.missionPl||o.mission||o.missionDa||"",h=e?o.valgDa||o.valg||o.valgPl||[]:o.valgPl||o.valg||o.valgDa||[],n=document.createElement("div");n.className="pos-quiz-box",n.style.marginTop="0",n.style.paddingTop="0.2rem",n.style.borderTop="none",n.innerHTML=`
                    <div class="pos-quiz-head">
                        <span class="pos-quiz-tag">${e?"Ordbogs-detektiv · WSJP-mission":"Detektyw słownikowy · Misja WSJP"}</span>
                        <span class="pos-quiz-count">${xe+1} / ${m.length}</span>
                    </div>
                    <div style="display:flex; align-items:flex-start; justify-content:space-between; flex-wrap:wrap; gap:0.75rem; margin-bottom:0.9rem;">
                        <p class="pos-quiz-prompt" style="margin:0; flex:1; min-width:220px; font-size:0.98rem; color:#f1f5f9;">${B(i)}</p>
                        <a class="pos-ob-wsjp-btn" href="${p(f)}" target="_blank" rel="noopener noreferrer">
                            ${We}<span>${e?`Slå «${o.ord}» op i WSJP`:`Sprawdź «${o.ord}» w WSJP`}</span>
                        </a>
                    </div>
                    <div class="pos-ob-bridge-list" id="pos-bc-opts"></div>
                    <div id="pos-bc-fb"></div>
                `;const s=n.querySelector("#pos-bc-opts"),T=n.querySelector("#pos-bc-fb");if(h.forEach((A,t)=>{const r=document.createElement("button");r.type="button",r.className="pos-ob-bridge-btn",r.innerHTML=`<span style="font-size:0.92rem; font-weight:700;">${p(A)}</span>`,be!==null&&(r.disabled=!0,t===o.correct?r.classList.add("is-correct"):t===be&&r.classList.add("is-wrong")),r.onclick=()=>{be===null&&(be=t,be===o.correct&&Le++,k())},s.appendChild(r)}),be!==null){const A=document.createElement("div");A.className=`pos-feedback ${P?"is-ok":"is-err"}`;const t=e?o.feedbackDa||o.feedbackPl||"":o.feedbackPl||o.feedbackDa||"";A.innerHTML=`<div>${B(t)}</div>`,T.appendChild(A);const r=xe>=m.length-1,b=document.createElement("button");b.type="button",b.className="pos-btn-primary",b.innerHTML=`<span>${r?e?"Se resultat":"Zobacz wynik":e?"Næste mission":"Następna misja"}</span>${re}`,b.onclick=()=>{r?Oe=!0:(xe++,be=null),k()},T.appendChild(b)}y.appendChild(n)}}H.appendChild(y)}k()}export{wo as renderPolskOrdSansningView};
