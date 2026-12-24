import{b as Re}from"./index-CcpUiu8l.js";import{E as Ne,F as ze,H as ve,I as fe,J as Ee}from"./app-data-1KLk-g_G.js";import"./translations-bundle-YTSO-kTR.js";const je={subj:{qDa:"Hvem?",shortDa:"Subjekt",qPl:"Kto?",shortPl:"Podmiot"},verb:{qDa:"Hvad gør?",shortDa:"Verbum",qPl:"Co robi?",shortPl:"Orzeczenie"},obj:{qDa:"Hvad / hvem?",shortDa:"Objekt",qPl:"Co / kogo?",shortPl:"Dopełnienie"},frame:{qDa:"Hvornår / Hvor?",shortDa:"Tid & sted",qPl:"Kiedy / Gdzie?",shortPl:"Czas i miejsce"},neg:{qDa:"Ikke?",shortDa:"Nægtelse",qPl:"Nie?",shortPl:"Przeczenie"},clitic:{qDa:"Spørger / Småord",shortDa:"Czy / się",qPl:"Pytanie / Enklityki",shortPl:"Czy / się"},adj:{qDa:"Hvilken?",shortDa:"Adjektiv",qPl:"Jaki?",shortPl:"Przymiotnik"}},se=[{id:"who",role:"subj",qDa:"Hvem?",qPl:"Kto?",pl:"Kobieta",da:"Kvinden",noteDa:'Svarer på "Hvem?" - subjektet står i nominativ.',notePl:"Odpowiada na „Kto?” - podmiot w mianowniku."},{id:"verb",role:"verb",qDa:"Hvad gør?",qPl:"Co robi?",pl:"jedzie",da:"cykler",noteDa:'Svarer på "Hvad gør?" - selve handlingen (verbet).',notePl:"Odpowiada na „Co robi?” - czynność (orzeczenie)."},{id:"how",role:"obj",qDa:"Med hvad?",qPl:"Czym?",pl:"rowerem",da:"på cykel",noteDa:'Svarer på "Med hvad?" - transportmiddel i instrumental uden præposition.',notePl:"Odpowiada na „Czym?” - środek transportu w narzędniku."},{id:"where",role:"frame",qDa:"Hvor?",qPl:"Gdzie?",pl:"po ulicy",da:"hen ad gaden",noteDa:'Svarer på "Hvor?" - sted og rute i sætningen.',notePl:"Odpowiada na „Gdzie?” - miejsce i trasa ruchu."},{id:"when",role:"frame",qDa:"Hvornår?",qPl:"Kiedy?",pl:"rano",da:"om morgenen",noteDa:'Svarer på "Hvornår?" - kan stå sidst eller først (uden dansk V2!).',notePl:"Odpowiada na „Kiedy?” - może stać na końcu lub na początku."}],Se="polsk_ordstilling_done_v1",Te="polsk_sansning_da_support_v1",Ke='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>',de='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',ce='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',Ze='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',De='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',be='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>',He='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>',Ge='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="11" x2="14" y2="11"/></svg>',qe={intro:{da:"Intro · dansk vs. polsk",pl:"Intro · duński vs. polski"},"bane-1":{da:"1. Ingen V2",pl:"1. Bez V2"},"bane-2":{da:"2. Kendt → Nyt",pl:"2. Znane → Nowe"},"bane-3":{da:"3. Nægtelse (nie)",pl:"3. Przeczenie (nie)"},"bane-4":{da:"4. Småord (się / go)",pl:"4. Enklityki (się / go)"},"bane-5":{da:"5. Spørgsmål & adj.",pl:"5. Pytania i przym."},"bane-6":{da:"6. Ledsætninger",pl:"6. Zdania podrzędne"},zoom:{da:"7. Sætningsdele (Zoom)",pl:"7. Części zdania (Zoom)"}};function Ce(){try{const n=sessionStorage.getItem(Se);return new Set(n?JSON.parse(n):[])}catch{return new Set}}function me(n){const l=Ce();l.add(n);try{sessionStorage.setItem(Se,JSON.stringify([...l]))}catch{}}function _e(){try{const n=localStorage.getItem(Te);return n===null?!0:n==="true"}catch{return!0}}function Ve(n){try{localStorage.setItem(Te,n?"true":"false")}catch{}}function r(n){return String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ae(n){return r(n).replace(/\*\*(.*?)\*\*/g,"<strong>$1</strong>").replace(/\*(.*?)\*/g,"<em>$1</em>")}function J(n){const l=Ne||{};return n&&l[n]?l[n]:{labelDa:n||"Led",labelPl:n||"Część",color:"#cbd5e1",bg:"rgba(203, 213, 225, 0.12)",border:"rgba(203, 213, 225, 0.35)"}}function ee(n,l){return n?l?n.labelDa||n.da||n.nameDa||n.label||"":n.labelPl||n.pl||n.namePl||n.labelDa||n.label||"":""}function Ue(n,l,O){const B=je[n],M=O?l?.qDa||l?.questionDa||B?.qDa||"":l?.qPl||l?.questionPl||B?.qPl||"",u=O?B?.shortDa||l?.labelDa||"":B?.shortPl||l?.labelPl||l?.labelDa||"";return M&&u&&M.toLowerCase()!==u.toLowerCase()?`<span class="plo-role-q">${r(M)}</span><span class="plo-role-sep" aria-hidden="true">&middot;</span><span class="plo-role-name">${r(u)}</span>`:`<span>${r(M||u||ee(l,O))}</span>`}function te(n){return typeof n=="string"?n:String(n?.text??n?.t??n?.word??n?.pl??"")}function he(n){return!n||typeof n=="string"?"":n.role||n.r||n.type||""}function pe(n){return n.map(l=>String(l??"").trim()).filter(Boolean).join(" ").replace(/\s+([?.!,;:])/g,"$1")}function $e(n){return String(n??"").trim().replace(/\s+([?.!,;:])/g,"$1").replace(/\s+/g," ").toLowerCase()}function Ae(n,l){const O=$e(pe(n)),B=O.replace(/[?.!,;:]+$/g,"").trim();return(Array.isArray(l)?l:[]).some(u=>{const t=Array.isArray(u)?pe(u):String(u??""),L=$e(t),H=L.replace(/[?.!,;:]+$/g,"").trim();return O===L||B===H})}function We(n){const l=Array.isArray(n?.acceptedOrders)?n.acceptedOrders:[];if(l.length>0)return Array.isArray(l[0])?pe(l[0]):String(l[0]);const O=Array.isArray(n?.tiles)?n.tiles:[];return pe(O.map(te))}function Ye(n,l,O,B){const M=Array.from({length:n},(_,Z)=>Z);if(n<=1)return M;let u=(l+1)*2654435761>>>0;const t=()=>(u=Math.imul(u,1664525)+1013904223>>>0,u/4294967296),L=_=>{if(_.every((G,oe)=>G===oe))return!0;const U=_.map(G=>te(O[G]));return Ae(U,B)};for(let _=0;_<20;_++){const Z=[...M];for(let U=Z.length-1;U>0;U--){const G=Math.floor(t()*(U+1));[Z[U],Z[G]]=[Z[G],Z[U]]}if(!L(Z))return Z}const H=[...M].reverse();return L(H)?[...M.slice(1),M[0]]:H}function Je(n){const l=["intro","bane-1","bane-2","bane-3","bane-4","bane-5","bane-6","zoom"];if(typeof n=="string"){const O=n.trim().toLowerCase();if(l.includes(O))return O}return"intro"}function Fe(n,l){const O=String(n||"no_v2");let B="";if(O==="no_v2"){const M=l?"DANSK · V2-LÅS":"DUŃSKI · BLOKADA V2",u=l?"POLSK · INGEN V2":"POLSKI · BEZ V2",t=l?"Tid":"Czas",L=l?"Subjekt":"Podmiot",H=l?"Verbum":"Czasownik",_=l?"2: LÅST":"2: STAŁE";B=`
            <!-- Danish V2 Lane -->
            <text x="20" y="24" font-size="9.5" font-weight="800" fill="#94a3b8" letter-spacing="0.06em">${r(M)}</text>
            <rect x="20" y="32" width="98" height="32" rx="7" fill="rgba(45,212,191,0.16)" stroke="#2dd4bf" stroke-width="1.5"/>
            <text x="69" y="52" text-anchor="middle" font-size="11.5" font-weight="700" fill="#5eead4">1. ${r(t)}</text>

            <line x1="122" y1="48" x2="146" y2="48" stroke="#64748b" stroke-width="1.8"/>
            <polygon points="145,44 153,48 145,52" fill="#64748b"/>

            <rect x="156" y="30" width="128" height="36" rx="7" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4 2"/>
            <text x="220" y="47" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fde68a">${r(H)}</text>
            <text x="220" y="60" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fbbf24">${r(_)}</text>

            <line x1="288" y1="48" x2="312" y2="48" stroke="#64748b" stroke-width="1.8"/>
            <polygon points="311,44 319,48 311,52" fill="#64748b"/>

            <rect x="322" y="32" width="118" height="32" rx="7" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="1.5"/>
            <text x="381" y="52" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7dd3fc">3. ${r(L)}</text>

            <!-- Divider -->
            <line x1="20" y1="79" x2="440" y2="79" stroke="rgba(203,213,225,0.12)" stroke-width="1"/>

            <!-- Polish Free Flow Lane -->
            <text x="20" y="96" font-size="9.5" font-weight="800" fill="#7ec4ce" letter-spacing="0.06em">${r(u)}</text>
            <rect x="20" y="104" width="98" height="32" rx="7" fill="rgba(45,212,191,0.16)" stroke="#2dd4bf" stroke-width="1.5"/>
            <text x="69" y="124" text-anchor="middle" font-size="11.5" font-weight="700" fill="#5eead4">${r(t)}</text>

            <line x1="122" y1="120" x2="146" y2="120" stroke="#7ec4ce" stroke-width="2"/>
            <polygon points="145,116 153,120 145,124" fill="#7ec4ce"/>

            <rect x="156" y="104" width="128" height="32" rx="7" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="1.8"/>
            <text x="220" y="124" text-anchor="middle" font-size="11.5" font-weight="800" fill="#bae6fd">${r(L)}</text>

            <line x1="288" y1="120" x2="312" y2="120" stroke="#7ec4ce" stroke-width="2"/>
            <polygon points="311,116 319,120 311,124" fill="#7ec4ce"/>

            <rect x="322" y="104" width="118" height="32" rx="7" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" stroke-width="1.8"/>
            <text x="381" y="124" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fde68a">${r(H)}</text>
        `}else if(O==="known_new"){const M=l?"KENDT · SCENE":"ZNANE · TŁO",u=l?"BRO · VERBUM":"MOST · AKCJA",t=l?"NYT · FOKUS":"NOWE · FOKUS";B=`
            <text x="230" y="22" text-anchor="middle" font-size="10" font-weight="700" fill="#94a3b8">${r(l?"Informationsflow: fra kendt scene til nyt fokus sidst":"Przepływ informacji: najważniejsze na końcu")}</text>

            <!-- Spotlight cone over right slot -->
            <polygon points="364,28 296,104 432,104" fill="rgba(56,189,248,0.12)"/>
            <circle cx="364" cy="30" r="4" fill="#fbbf24"/>

            <!-- Three slots -->
            <rect x="26" y="54" width="118" height="46" rx="9" fill="rgba(45,212,191,0.14)" stroke="#2dd4bf" stroke-width="1.5"/>
            <text x="85" y="75" text-anchor="middle" font-size="11" font-weight="800" fill="#5eead4">${r(M)}</text>
            <text x="85" y="90" text-anchor="middle" font-size="9.5" fill="#94a3b8">${l?"udgangspunkt":"punkt wyjścia"}</text>

            <line x1="149" y1="77" x2="173" y2="77" stroke="#7ec4ce" stroke-width="2.2"/>
            <polygon points="172,72.5 181,77 172,81.5" fill="#7ec4ce"/>

            <rect x="184" y="54" width="96" height="46" rx="9" fill="rgba(251,191,36,0.14)" stroke="#fbbf24" stroke-width="1.5"/>
            <text x="232" y="75" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fde68a">${r(u)}</text>
            <text x="232" y="90" text-anchor="middle" font-size="9.5" fill="#94a3b8">${l?"handling":"czasownik"}</text>

            <line x1="285" y1="77" x2="309" y2="77" stroke="#fbbf24" stroke-width="2.6"/>
            <polygon points="308,72 318,77 308,82" fill="#fbbf24"/>

            <rect x="320" y="50" width="116" height="54" rx="9" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="2.2"/>
            <text x="378" y="74" text-anchor="middle" font-size="11.5" font-weight="800" fill="#bae6fd">${r(t)}</text>
            <text x="378" y="91" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fbbf24">${l?"stærkest tryk":"główny akcent"}</text>

            <!-- Bottom progression bar -->
            <line x1="36" y1="124" x2="420" y2="124" stroke="#334155" stroke-width="2"/>
            <line x1="250" y1="124" x2="420" y2="124" stroke="#fbbf24" stroke-width="2.5"/>
            <polygon points="418,119.5 428,124 418,128.5" fill="#fbbf24"/>
            <text x="36" y="139" font-size="9" fill="#64748b">${l?"Kendt":"Znane"}</text>
            <text x="428" y="139" text-anchor="end" font-size="9" font-weight="700" fill="#fbbf24">${l?"Nyt":"Nowe"}</text>
        `}else if(O==="neg_magnet"){const M=l?"DANSK · EFTER VERBET":"DUŃSKI · PO CZASOWNIKU",u=l?"POLSK · NIE-MAGNET FORAN VERBET":"POLSKI · MAGNES NIE PRZED CZASOWNIKIEM",t=l?"Verbum":"Czasownik";B=`
            <!-- Danish -->
            <text x="24" y="23" font-size="9.5" font-weight="800" fill="#94a3b8" letter-spacing="0.06em">${r(M)}</text>
            <rect x="24" y="31" width="118" height="32" rx="7" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="1.5"/>
            <text x="83" y="51" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fde68a">${r(t)}</text>

            <line x1="147" y1="47" x2="177" y2="47" stroke="#64748b" stroke-width="1.8"/>
            <polygon points="176,43 184,47 176,51" fill="#64748b"/>

            <rect x="188" y="31" width="90" height="32" rx="7" fill="rgba(248,113,113,0.16)" stroke="#f87171" stroke-width="1.5"/>
            <text x="233" y="51" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fca5a5">ikke</text>

            <!-- Divider -->
            <line x1="24" y1="77" x2="436" y2="77" stroke="rgba(203,213,225,0.12)" stroke-width="1"/>

            <!-- Polish magnet pair -->
            <text x="24" y="94" font-size="9.5" font-weight="800" fill="#f87171" letter-spacing="0.06em">${r(u)}</text>

            <rect x="92" y="100" width="276" height="40" rx="10" fill="rgba(248,113,113,0.07)" stroke="rgba(248,113,113,0.45)" stroke-width="1.4" stroke-dasharray="4 3"/>

            <rect x="104" y="106" width="84" height="28" rx="7" fill="rgba(248,113,113,0.22)" stroke="#f87171" stroke-width="2"/>
            <text x="146" y="124" text-anchor="middle" font-size="12.5" font-weight="800" fill="#fecaca">nie</text>

            <!-- Magnetic attraction arcs + arrow -->
            <path d="M 196 112 Q 204 120 196 128" fill="none" stroke="#fbbf24" stroke-width="1.8" stroke-linecap="round"/>
            <path d="M 203 109 Q 213 120 203 131" fill="none" stroke="#fbbf24" stroke-width="1.5" stroke-linecap="round" opacity="0.75"/>
            <line x1="212" y1="120" x2="229" y2="120" stroke="#fbbf24" stroke-width="2.2"/>
            <polygon points="228,115.5 236,120 228,124.5" fill="#fbbf24"/>

            <rect x="240" y="106" width="116" height="28" rx="7" fill="rgba(251,191,36,0.2)" stroke="#fbbf24" stroke-width="2"/>
            <text x="298" y="124" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fde68a">${r(t)}</text>
        `}else{const M=l?"DANSK · OMVENDE VERBUM + SUBJEKT":"DUŃSKI · INWERSJA CZASOWNIK + PODMIOT",u=l?"POLSK · CZY-PORTAL + NORMAL RÆKKEFØLGE":"POLSKI · CZY + NORMALNY SZYK",t=l?"Subjekt":"Podmiot",L=l?"Verbum":"Czasownik",H=l?"Objekt":"Dopełnienie";B=`
            <!-- Danish inversion -->
            <text x="20" y="23" font-size="9.5" font-weight="800" fill="#94a3b8" letter-spacing="0.06em">${r(M)}</text>
            <rect x="20" y="31" width="96" height="30" rx="7" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="1.5"/>
            <text x="68" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="#fde68a">${r(L)}</text>

            <line x1="121" y1="46" x2="145" y2="46" stroke="#c084fc" stroke-width="1.8"/>
            <polygon points="144,42 152,46 144,50" fill="#c084fc"/>

            <rect x="156" y="31" width="96" height="30" rx="7" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="1.5"/>
            <text x="204" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="#7dd3fc">${r(t)}</text>

            <rect x="266" y="31" width="96" height="30" rx="7" fill="rgba(74,222,128,0.16)" stroke="#4ade80" stroke-width="1.4"/>
            <text x="314" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="#86efac">${r(H)}</text>
            <text x="378" y="51" font-size="16" font-weight="800" fill="#94a3b8">?</text>

            <!-- Divider -->
            <line x1="20" y1="75" x2="440" y2="75" stroke="rgba(203,213,225,0.12)" stroke-width="1"/>

            <!-- Polish Czy portal -->
            <text x="20" y="92" font-size="9.5" font-weight="800" fill="#c084fc" letter-spacing="0.06em">${r(u)}</text>

            <rect x="20" y="102" width="66" height="34" rx="8" fill="rgba(192,132,252,0.22)" stroke="#c084fc" stroke-width="2"/>
            <text x="53" y="123" text-anchor="middle" font-size="13" font-weight="800" fill="#e9d5ff">Czy</text>

            <line x1="91" y1="119" x2="112" y2="119" stroke="#c084fc" stroke-width="2.2"/>
            <polygon points="111,114.5 119,119 111,123.5" fill="#c084fc"/>

            <!-- Intact SVO frame -->
            <rect x="122" y="99" width="292" height="40" rx="9" fill="rgba(43,110,120,0.16)" stroke="#3d8b96" stroke-width="1.4"/>
            <rect x="130" y="105" width="84" height="28" rx="6" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="1.5"/>
            <text x="172" y="123" text-anchor="middle" font-size="10.5" font-weight="700" fill="#bae6fd">${r(t)}</text>

            <rect x="222" y="105" width="86" height="28" rx="6" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" stroke-width="1.5"/>
            <text x="265" y="123" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fde68a">${r(L)}</text>

            <rect x="316" y="105" width="90" height="28" rx="6" fill="rgba(74,222,128,0.16)" stroke="#4ade80" stroke-width="1.4"/>
            <text x="361" y="123" text-anchor="middle" font-size="10.5" font-weight="700" fill="#bbf7d0">${r(H)}</text>

            <text x="426" y="125" font-size="17" font-weight="800" fill="#c084fc">?</text>
        `}return`
        <svg viewBox="0 0 460 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${r(O)}">
            <rect x="0" y="0" width="460" height="148" rx="10" fill="#101419"/>
            ${B}
        </svg>
    `}function Qe(){if(document.getElementById("polsk-ordstilling-styles"))return;const n=document.createElement("style");n.id="polsk-ordstilling-styles",n.textContent=`
        .plo-wrap {
            max-width: 1020px;
            margin: 0 auto;
            padding: 1.1rem 1rem 3.5rem;
            color: #f1f5f9;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        }
        .plo-wrap * {
            box-sizing: border-box;
        }

        /* Top Navigation Bar */
        .plo-topbar {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.65rem;
            margin-bottom: 1rem;
            padding-bottom: 0.85rem;
            border-bottom: 1px solid rgba(203, 213, 225, 0.13);
        }
        .plo-topbar-left {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.5rem;
        }
        .plo-btn-ghost {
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
        .plo-btn-ghost:hover:not(:disabled) {
            background: #232d3b;
            border-color: rgba(203, 213, 225, 0.34);
            color: #f8fafc;
        }
        .plo-btn-ghost:disabled {
            opacity: 0.42;
            cursor: default;
        }
        .plo-btn-primary {
            display: inline-flex;
            align-items: center;
            gap: 0.42rem;
            background: #2b6e78;
            color: #f8fafc;
            border: 1px solid #3d8b96;
            border-radius: 8px;
            padding: 0.5rem 0.98rem;
            font-size: 0.86rem;
            font-weight: 700;
            cursor: pointer;
            transition: background 0.15s, border-color 0.15s, opacity 0.15s;
        }
        .plo-btn-primary:hover:not(:disabled) {
            background: #35838f;
            border-color: #52a6b3;
        }
        .plo-btn-primary:disabled {
            opacity: 0.42;
            cursor: default;
        }
        .plo-sister-group {
            display: inline-flex;
            align-items: center;
            flex-wrap: wrap;
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.15);
            border-radius: 999px;
            padding: 0.18rem;
            gap: 0.2rem;
        }
        .plo-sister-pill {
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
        .plo-sister-pill:hover {
            color: #f8fafc;
        }
        .plo-sister-pill.is-active {
            background: #2b6e78;
            color: #ffffff;
        }
        .plo-support-toggle {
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
        .plo-support-toggle.is-on {
            background: rgba(43, 110, 120, 0.24);
            border-color: #3d8b96;
            color: #7ec4ce;
        }

        /* Hero + Legend */
        .plo-hero {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 14px;
            padding: 1.15rem 1.35rem 1.05rem;
            margin-bottom: 1rem;
        }
        .plo-kicker {
            font-size: 0.73rem;
            font-weight: 800;
            letter-spacing: 0.06em;
            text-transform: uppercase;
            color: #7ec4ce;
            margin-bottom: 0.3rem;
        }
        .plo-hero h1 {
            margin: 0 0 0.35rem;
            font-size: 1.42rem;
            font-weight: 800;
            color: #f8fafc;
            letter-spacing: -0.01em;
        }
        .plo-hero p {
            margin: 0 0 0.85rem;
            color: #94a3b8;
            font-size: 0.9rem;
            line-height: 1.5;
            max-width: 74ch;
        }
        .plo-legend {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.4rem;
            padding-top: 0.75rem;
            border-top: 1px solid rgba(203, 213, 225, 0.1);
        }
        .plo-legend-label {
            font-size: 0.72rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #64748b;
            margin-right: 0.25rem;
        }
        .plo-role-pill {
            display: inline-flex;
            align-items: center;
            gap: 0.36rem;
            border-radius: 999px;
            padding: 0.2rem 0.62rem;
            font-size: 0.75rem;
            font-weight: 700;
            border: 1px solid transparent;
            line-height: 1.2;
        }
        .plo-role-dot {
            width: 7px;
            height: 7px;
            border-radius: 50%;
            flex-shrink: 0;
        }

        /* 7-Tab Bar */
        .plo-tabs {
            display: flex;
            flex-wrap: wrap;
            gap: 0.42rem;
            margin-bottom: 1.05rem;
        }
        .plo-tab {
            display: inline-flex;
            align-items: center;
            gap: 0.38rem;
            background: #151a21;
            color: #94a3b8;
            border: 1px solid rgba(203, 213, 225, 0.15);
            border-radius: 9px;
            padding: 0.48rem 0.82rem;
            font-size: 0.82rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.15s;
        }
        .plo-tab:hover {
            background: #1a212b;
            border-color: rgba(203, 213, 225, 0.32);
            color: #e2e8f0;
        }
        .plo-tab.is-done {
            border-color: rgba(74, 222, 128, 0.38);
            color: #cbd5e1;
        }
        .plo-tab.is-active {
            background: #2b6e78;
            border-color: #4c9ba6;
            color: #ffffff;
        }
        .plo-tab-check {
            display: inline-flex;
            color: #4ade80;
        }
        .plo-tab.is-active .plo-tab-check {
            color: #bbf7d0;
        }

        /* Workspace Card */
        .plo-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 14px;
            padding: 1.3rem 1.35rem;
        }
        .plo-card-head {
            display: flex;
            flex-wrap: wrap;
            align-items: flex-start;
            justify-content: space-between;
            gap: 0.75rem;
            margin-bottom: 0.9rem;
        }
        .plo-badge {
            display: inline-block;
            font-size: 0.73rem;
            font-weight: 800;
            color: #fbbf24;
            letter-spacing: 0.05em;
            text-transform: uppercase;
            margin-bottom: 0.2rem;
        }
        .plo-title {
            margin: 0 0 0.22rem;
            font-size: 1.24rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .plo-sub {
            margin: 0;
            font-size: 0.88rem;
            color: #94a3b8;
            line-height: 1.45;
        }
        .plo-why-box {
            background: #101419;
            border: 1px solid rgba(126, 196, 206, 0.3);
            border-left: 3px solid #2b6e78;
            border-radius: 9px;
            padding: 0.8rem 0.98rem;
            margin-bottom: 1rem;
            font-size: 0.88rem;
            color: #cbd5e1;
            line-height: 1.54;
        }
        .plo-why-box strong {
            color: #fde68a;
        }

        /* Intro Tab */
        .plo-contrast-strip {
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
            margin-bottom: 0.95rem;
        }
        .plo-contrast-btn {
            background: #1a212b;
            color: #cbd5e1;
            border: 1px solid rgba(203, 213, 225, 0.16);
            border-radius: 9px;
            padding: 0.48rem 0.88rem;
            font-size: 0.84rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.15s;
        }
        .plo-contrast-btn:hover {
            border-color: #7ec4ce;
            color: #f8fafc;
        }
        .plo-contrast-btn.is-active {
            background: #2b6e78;
            border-color: #fbbf24;
            color: #ffffff;
        }
        .plo-svg-stage {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 11px;
            padding: 0.55rem;
            margin-bottom: 1rem;
        }
        .plo-svg-stage svg {
            display: block;
            width: 100%;
            max-width: 560px;
            height: auto;
            margin: 0 auto;
        }
        .plo-compare-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
            gap: 0.8rem;
            margin-bottom: 0.95rem;
        }
        .plo-compare-box {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 11px;
            padding: 0.85rem 0.95rem;
        }
        .plo-compare-box.is-pl {
            border-color: rgba(61, 139, 150, 0.45);
        }
        .plo-compare-lang {
            font-size: 0.72rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.06em;
            color: #94a3b8;
            margin-bottom: 0.55rem;
        }
        .plo-compare-box.is-pl .plo-compare-lang {
            color: #7ec4ce;
        }
        .plo-token-row {
            display: flex;
            flex-wrap: wrap;
            gap: 0.42rem;
            align-items: center;
        }
        .plo-token {
            display: inline-flex;
            align-items: center;
            border-radius: 8px;
            padding: 0.36rem 0.68rem;
            font-size: 0.92rem;
            font-weight: 700;
            border: 1.5px solid transparent;
        }
        .plo-point-box {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-left: 3px solid #fbbf24;
            border-radius: 10px;
            padding: 0.85rem 1rem;
            font-size: 0.91rem;
            color: #e2e8f0;
            line-height: 1.55;
            margin-bottom: 1.05rem;
        }
        .plo-intro-foot {
            display: flex;
            justify-content: flex-end;
        }

        /* Sentence Builder (Bane 1-5) */
        .plo-progress-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.65rem;
            margin-bottom: 0.75rem;
        }
        .plo-progress-dots {
            display: flex;
            align-items: center;
            gap: 0.32rem;
        }
        .plo-dot {
            width: 24px;
            height: 6px;
            border-radius: 999px;
            background: #1e2733;
            border: 1px solid rgba(203, 213, 225, 0.12);
            transition: background 0.15s;
        }
        .plo-dot.is-done {
            background: #4ade80;
            border-color: #4ade80;
        }
        .plo-dot.is-current {
            background: #fbbf24;
            border-color: #fbbf24;
        }
        .plo-progress-count {
            font-size: 0.82rem;
            font-weight: 800;
            color: #94a3b8;
        }
        .plo-cue-box {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-left: 3px solid #fbbf24;
            border-radius: 10px;
            padding: 0.8rem 1rem;
            margin-bottom: 0.95rem;
        }
        .plo-cue-label {
            font-size: 0.71rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #fbbf24;
            margin-bottom: 0.25rem;
        }
        .plo-cue-text {
            margin: 0;
            font-size: 1.02rem;
            font-weight: 700;
            color: #f8fafc;
            line-height: 1.45;
        }
        .plo-zone-label {
            font-size: 0.73rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #94a3b8;
            margin-bottom: 0.42rem;
        }
        .plo-dropzone {
            min-height: 68px;
            background: #101419;
            border: 1.5px dashed rgba(203, 213, 225, 0.25);
            border-radius: 11px;
            padding: 0.68rem 0.78rem;
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.48rem;
            margin-bottom: 0.95rem;
            transition: border-color 0.2s, background 0.2s;
        }
        .plo-dropzone.has-tiles {
            border-style: solid;
            border-color: rgba(126, 196, 206, 0.35);
        }
        .plo-dropzone.is-ok {
            border-style: solid;
            border-color: #4ade80;
            background: rgba(34, 197, 94, 0.08);
        }
        .plo-dropzone.is-err {
            border-style: solid;
            border-color: #f87171;
            background: rgba(239, 68, 68, 0.08);
        }
        .plo-placeholder {
            font-size: 0.86rem;
            color: #64748b;
            font-style: italic;
        }
        .plo-bank {
            min-height: 58px;
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.5rem;
            margin-bottom: 1rem;
        }
        .plo-tile {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            border-radius: 9px;
            padding: 0.52rem 0.88rem;
            font-size: 0.96rem;
            font-weight: 700;
            border: 1.5px solid transparent;
            cursor: pointer;
            transition: transform 0.12s ease, box-shadow 0.12s ease, opacity 0.15s ease;
            user-select: none;
        }
        .plo-tile:hover:not(:disabled) {
            transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.28);
        }
        .plo-tile:disabled {
            cursor: default;
        }
        .plo-tile-dot {
            width: 7px;
            height: 7px;
            border-radius: 50%;
            flex-shrink: 0;
        }
        .plo-actions {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.6rem;
            margin-bottom: 0.85rem;
        }
        .plo-actions-left,
        .plo-actions-right {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.5rem;
        }
        .plo-feedback {
            border-radius: 10px;
            padding: 0.85rem 1rem;
            font-size: 0.9rem;
            line-height: 1.5;
            margin-bottom: 0.85rem;
        }
        .plo-feedback.is-ok {
            background: rgba(34, 197, 94, 0.12);
            border: 1px solid rgba(74, 222, 128, 0.4);
            color: #dcfce7;
        }
        .plo-feedback.is-err {
            background: rgba(239, 68, 68, 0.12);
            border: 1px solid rgba(248, 113, 113, 0.4);
            color: #fee2e2;
        }
        .plo-feedback-head {
            display: flex;
            align-items: center;
            gap: 0.42rem;
            font-weight: 800;
            margin-bottom: 0.3rem;
        }
        .plo-feedback.is-ok .plo-feedback-head {
            color: #4ade80;
        }
        .plo-feedback.is-err .plo-feedback-head {
            color: #f87171;
        }
        .plo-target-hint {
            margin-top: 0.45rem;
            padding-top: 0.45rem;
            border-top: 1px solid rgba(248, 113, 113, 0.25);
            font-size: 0.88rem;
            color: #fde68a;
            font-weight: 700;
        }

        /* Completion Card */
        .plo-complete-card {
            background: rgba(34, 197, 94, 0.1);
            border: 1px solid rgba(74, 222, 128, 0.42);
            border-radius: 12px;
            padding: 1.2rem 1.3rem;
        }
        .plo-complete-title {
            display: flex;
            align-items: center;
            gap: 0.45rem;
            font-size: 1.08rem;
            font-weight: 800;
            color: #86efac;
            margin: 0 0 0.4rem;
        }
        .plo-complete-text {
            margin: 0 0 0.95rem;
            font-size: 0.92rem;
            color: #e2e8f0;
            line-height: 1.5;
        }
        .plo-complete-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 0.55rem;
        }

        /* Bane 6: Zoom Tab */
        .plo-zoom-toolbar {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.65rem;
            margin-bottom: 1rem;
        }
        .plo-zoom-sentences {
            display: flex;
            flex-wrap: wrap;
            gap: 0.42rem;
        }
        .plo-zoom-quick {
            display: flex;
            flex-wrap: wrap;
            gap: 0.42rem;
        }
        .plo-zoom-blocks {
            display: flex;
            flex-wrap: wrap;
            gap: 0.65rem;
            margin-bottom: 1.05rem;
            align-items: stretch;
        }
        .plo-zoom-block {
            flex: 1 1 170px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            gap: 0.45rem;
            border-radius: 12px;
            padding: 0.85rem 1rem;
            border: 1.5px solid transparent;
            text-align: left;
            cursor: pointer;
            transition: transform 0.14s ease, box-shadow 0.14s ease;
        }
        .plo-zoom-block:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 18px rgba(0, 0, 0, 0.3);
        }
        .plo-zoom-block.is-selected {
            box-shadow: 0 0 0 2px #fbbf24;
        }
        .plo-zoom-block-top {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.4rem;
        }
        .plo-zoom-role {
            font-size: 0.7rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            opacity: 0.92;
        }
        .plo-zoom-lvl {
            font-size: 0.72rem;
            font-weight: 800;
            background: rgba(16, 20, 25, 0.55);
            border: 1px solid rgba(255, 255, 255, 0.16);
            border-radius: 999px;
            padding: 0.12rem 0.48rem;
            color: #f8fafc;
        }
        .plo-zoom-text {
            font-size: 1.06rem;
            font-weight: 800;
            color: #f8fafc;
            line-height: 1.35;
        }
        .plo-zoom-hint {
            font-size: 0.74rem;
            color: rgba(241, 245, 249, 0.72);
        }
        .plo-inspector {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.15);
            border-left: 3px solid #2b6e78;
            border-radius: 11px;
            padding: 1rem 1.1rem;
        }
        .plo-insp-label {
            font-size: 0.71rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.06em;
            color: #7ec4ce;
            margin-bottom: 0.32rem;
        }
        .plo-insp-sentence {
            font-size: 1.12rem;
            font-weight: 700;
            color: #f8fafc;
            line-height: 1.5;
            margin: 0 0 0.75rem;
        }
        .plo-insp-chunk {
            display: inline;
            padding: 0.08rem 0.25rem;
            border-radius: 5px;
            transition: background 0.15s;
        }
        .plo-insp-detail {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 0.65rem;
            padding-top: 0.7rem;
            border-top: 1px solid rgba(203, 213, 225, 0.12);
        }
        .plo-insp-cell {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.11);
            border-radius: 8px;
            padding: 0.62rem 0.78rem;
            font-size: 0.85rem;
            color: #cbd5e1;
            line-height: 1.48;
        }
        .plo-insp-cell-tag {
            display: block;
            font-size: 0.69rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #fbbf24;
            margin-bottom: 0.22rem;
        }

        /* Question-driven Color Legend */
        .plo-role-q {
            font-weight: 800;
        }
        .plo-role-sep {
            opacity: 0.55;
        }
        .plo-role-name {
            opacity: 0.85;
            font-weight: 600;
        }

        /* Recurring Bicycle Anchor Card */
        .plo-anchor-card {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 12px;
            padding: 0.9rem 0.95rem;
            margin-bottom: 1.05rem;
        }
        .plo-anchor-card.is-compact {
            padding: 0.78rem 0.88rem;
            margin-bottom: 0.95rem;
        }
        .plo-anchor-head {
            display: flex;
            flex-wrap: wrap;
            align-items: baseline;
            justify-content: space-between;
            gap: 0.4rem;
            margin-bottom: 0.6rem;
        }
        .plo-anchor-kicker {
            font-size: 0.72rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.06em;
            color: #7ec4ce;
        }
        .plo-anchor-caption {
            font-size: 0.8rem;
            color: #94a3b8;
        }
        .plo-anchor-img-wrap {
            border-radius: 10px;
            overflow: hidden;
            border: 1px solid rgba(203, 213, 225, 0.14);
            background: #151a21;
            margin-bottom: 0.72rem;
        }
        .plo-anchor-img {
            display: block;
            width: 100%;
            max-height: 265px;
            object-fit: cover;
            border-radius: 10px;
        }
        .plo-anchor-card.is-compact .plo-anchor-img {
            max-height: 210px;
            object-fit: cover;
            border-radius: 10px;
        }
        .plo-anchor-pills {
            display: flex;
            flex-wrap: wrap;
            gap: 0.42rem;
        }
        .plo-anchor-pill {
            flex: 1 1 135px;
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            gap: 0.16rem;
            border-radius: 9px;
            padding: 0.46rem 0.68rem;
            border: 1.5px solid transparent;
            cursor: pointer;
            text-align: left;
            transition: transform 0.12s ease, box-shadow 0.12s ease, border-color 0.15s ease;
        }
        .plo-anchor-pill:hover {
            transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
        }
        .plo-anchor-pill.is-active {
            box-shadow: 0 0 0 2px #fbbf24;
        }
        .plo-anchor-pill-q {
            font-size: 0.69rem;
            font-weight: 800;
            letter-spacing: 0.03em;
            opacity: 0.9;
        }
        .plo-anchor-pill-a {
            font-size: 0.94rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .plo-anchor-readout {
            margin-top: 0.65rem;
            padding: 0.6rem 0.78rem;
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.11);
            border-left: 3px solid #2b6e78;
            border-radius: 8px;
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.45rem 0.85rem;
            font-size: 0.84rem;
            color: #cbd5e1;
        }
        .plo-anchor-sentence {
            font-size: 0.92rem;
            font-weight: 700;
            color: #f8fafc;
        }
        .plo-anchor-chunk-hl {
            padding: 0.06rem 0.28rem;
            border-radius: 5px;
            font-weight: 800;
        }
        .plo-anchor-note {
            color: #94a3b8;
            font-size: 0.82rem;
        }

        /* Two-step Sub-mode Switcher inside Bane 1-5 */
        .plo-submode-bar {
            display: inline-flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.26rem;
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.16);
            border-radius: 10px;
            padding: 0.24rem;
            margin-bottom: 1rem;
        }
        .plo-submode-pill {
            background: transparent;
            color: #94a3b8;
            border: 1px solid transparent;
            border-radius: 8px;
            padding: 0.44rem 0.86rem;
            font-size: 0.83rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.15s;
        }
        .plo-submode-pill:hover {
            color: #f8fafc;
            background: rgba(255, 255, 255, 0.04);
        }
        .plo-submode-pill.is-active {
            background: #2b6e78;
            border-color: #4c9ba6;
            color: #ffffff;
        }

        /* Trin 1 · Sæt-sammen Question-Slot Builder */
        .plo-builder-stage {
            background: #101419;
            border: 1px solid rgba(126, 196, 206, 0.3);
            border-radius: 11px;
            padding: 0.92rem 1rem;
            margin-bottom: 0.95rem;
        }
        .plo-builder-stage-label {
            font-size: 0.71rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.06em;
            color: #7ec4ce;
            margin-bottom: 0.5rem;
        }
        .plo-builder-live-pills {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.45rem;
            margin-bottom: 0.52rem;
        }
        .plo-builder-live-pill {
            display: inline-flex;
            align-items: center;
            gap: 0.38rem;
            border-radius: 9px;
            padding: 0.44rem 0.78rem;
            font-size: 1rem;
            font-weight: 800;
            border: 1.5px solid transparent;
        }
        .plo-builder-live-da {
            font-size: 0.92rem;
            color: #cbd5e1;
            padding-top: 0.45rem;
            border-top: 1px solid rgba(203, 213, 225, 0.1);
        }
        .plo-builder-live-da strong {
            color: #fde68a;
            font-weight: 700;
        }
        .plo-builder-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(158px, 1fr));
            gap: 0.65rem;
            margin-bottom: 0.95rem;
        }
        .plo-slot-col {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 10px;
            padding: 0.68rem;
            display: flex;
            flex-direction: column;
            gap: 0.46rem;
        }
        .plo-slot-head {
            display: flex;
            align-items: center;
            gap: 0.38rem;
            border-radius: 7px;
            padding: 0.36rem 0.55rem;
            font-size: 0.76rem;
            font-weight: 800;
            border: 1px solid transparent;
            line-height: 1.25;
        }
        .plo-slot-opts {
            display: flex;
            flex-direction: column;
            gap: 0.36rem;
        }
        .plo-slot-opt {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            gap: 0.1rem;
            width: 100%;
            background: #101419;
            color: #e2e8f0;
            border: 1.5px solid rgba(203, 213, 225, 0.14);
            border-radius: 8px;
            padding: 0.46rem 0.62rem;
            cursor: pointer;
            text-align: left;
            transition: background 0.14s, border-color 0.14s, transform 0.12s;
        }
        .plo-slot-opt:hover {
            background: #161d26;
            border-color: rgba(203, 213, 225, 0.34);
        }
        .plo-slot-opt.is-selected {
            transform: translateY(-1px);
        }
        .plo-slot-opt-pl {
            font-size: 0.92rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .plo-slot-opt-da {
            font-size: 0.76rem;
            color: #94a3b8;
        }
        .plo-builder-foot {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: flex-end;
            gap: 0.6rem;
            margin-top: 0.85rem;
        }
    `,document.head.appendChild(n)}function ot(n,l,O={}){Qe();const B=Array.isArray(ze)?ze:[],M=Array.isArray(Ee)?Ee:[],u=Array.isArray(ve)?ve:[];let t=_e(),L=Je(O?.subPath),H=0,_=0;const Z={};let U=0;const G={};let oe=0;function ge(a){const i=/^bane-(\d+)$/.exec(a);if(!i)return null;const e=Number(i[1]);return M.find((s,o)=>s.id===a||Number(s.num)===e||o===e-1)||null}function xe(a){const i=/^bane-(\d+)$/.exec(a);return i?Math.max(0,Number(i[1])-1):0}function Pe(a){return Z[a]||(Z[a]={subMode:"builder",builderSelections:[],taskIdx:0,placed:[],checked:null,showWhy:!1,completed:!1}),Z[a]}function ke(a){return a?Array.isArray(a.blocks)?a.blocks:Array.isArray(a.parts)?a.parts:Array.isArray(a.chunks)?a.chunks:[]:[]}function Me(a){const i=u[a],e=ke(i);return(!G[a]||G[a].length!==e.length)&&(G[a]=e.map(()=>0)),G[a]}function re(a){const i=ge(a);if(i){const s=t?i.shortDa||i.tabDa||i.shortTitleDa:i.shortPl||i.tabPl||i.shortTitlePl;if(s)return`${i.num||xe(a)+1}. ${s}`}const e=qe[a];return e?t?e.da:e.pl:a}function N(){const a=Ce();n.innerHTML="";const i=document.createElement("div");i.className="plo-wrap";const e=document.createElement("div");e.className="plo-topbar";const s=document.createElement("div");s.className="plo-topbar-left";const o=document.createElement("button");o.type="button",o.className="plo-btn-ghost",o.innerHTML=`${Ke}<span>${t?"Træn polsk":"Kurs polskiego"}</span>`,o.onclick=()=>l("polsk_hub"),s.appendChild(o);const p=document.createElement("div");p.className="plo-sister-group";const g=document.createElement("button");g.type="button",g.className="plo-sister-pill",g.textContent=t?"Grammatik":"Gramatyka",g.onclick=()=>l("polsk_grammatik_sansning"),p.appendChild(g);const w=document.createElement("button");w.type="button",w.className="plo-sister-pill",w.textContent=t?"Ord & præfikser":"Słowa i przedrostki",w.onclick=()=>l("polsk_ord_sansning"),p.appendChild(w);const E=document.createElement("button");E.type="button",E.className="plo-sister-pill is-active",E.textContent=t?"Ordstilling":"Szyk zdania",p.appendChild(E),s.appendChild(p);const S=document.createElement("button");S.type="button",S.className=`plo-support-toggle ${t?"is-on":""}`,S.innerHTML=`${De}<span>${t?"Dansk støtte: Til":"Tylko po polsku"}</span>`,S.onclick=()=>{t=!t,Ve(t),N()},e.appendChild(s),e.appendChild(S),i.appendChild(e);const z=["bane-1","bane-2","bane-3","bane-4","bane-5","bane-6"].filter(d=>a.has(d)).length,T=document.createElement("div");T.className="plo-hero";const $=Object.entries(Ne||{}).map(([d,m])=>{const h=Ue(d,m,t),C=m.color||"#cbd5e1",F=m.bg||"rgba(203, 213, 225, 0.12)",W=m.border||"rgba(203, 213, 225, 0.35)";return`
                <span class="plo-role-pill" style="color:${r(C)};background:${r(F)};border-color:${r(W)};">
                    <span class="plo-role-dot" style="background:${r(C)};"></span>
                    ${h}
                </span>
            `}).join("");T.innerHTML=`
            <div class="plo-kicker">${t?`POLSK · ORDSTILLING · 6 BYGGEBANER + ZOOM · ${z} / 6 FULDFØRT`:`POLSKI · SZYK ZDANIA · 6 TORÓW + ZOOM · ${z} / 6 UKOŃCZONO`}</div>
            <h1>${t?"Polsk ordstilling - fra dansk V2 til polsk flow":"Polski szyk zdania - rytm i akcent"}</h1>
            <p>${t?"Byg polske sætninger med farvekodede sætningsled: slip den danske V2-lås, sæt nyt fokus sidst, klæb nie foran verbet, og zoom ind på hele sætningsdele.":"Układaj polskie zdania z kolorowych części zdania: bez duńskiego V2, z nowym akcentem na końcu, z nie przed czasownikiem i z rozbudową części zdania."}</p>
            <div class="plo-legend">
                <span class="plo-legend-label">${t?"Spørgsmål & farver:":"Pytania i kolory:"}</span>
                ${$}
            </div>
        `,i.appendChild(T);const c=["intro","bane-1","bane-2","bane-3","bane-4","bane-5","bane-6","zoom"],b=document.createElement("div");b.className="plo-tabs",b.setAttribute("role","tablist"),c.forEach(d=>{const m=a.has(d),h=document.createElement("button");h.type="button",h.setAttribute("role","tab"),h.setAttribute("aria-selected",L===d?"true":"false"),h.className=`plo-tab ${L===d?"is-active":""} ${m?"is-done":""}`,h.innerHTML=`
                <span>${r(re(d))}</span>
                ${m?`<span class="plo-tab-check" aria-hidden="true">${ce}</span>`:""}
            `,h.onclick=()=>{L=d,N()},b.appendChild(h)}),i.appendChild(b),L==="intro"?Le(i):L==="zoom"?Be(i):Ie(i,L),n.appendChild(i)}function ye({compact:a=!1}={}){const i=document.createElement("div");i.className=`plo-anchor-card ${a?"is-compact":""}`;const e=document.createElement("div");e.className="plo-anchor-head",e.innerHTML=`
            <span class="plo-anchor-kicker">${t?"ANKERSCENE · STIL SPØRGSMÅL TIL BILLEDET":"SCENA KLUCZOWA · ZADAJ PYTANIA DO OBRAZKA"}</span>
            <span class="plo-anchor-caption">${t?"Klik på spørgsmålene under billedet og se hvert sætningsled":"Kliknij pytania pod obrazkiem i zobacz każdą część zdania"}</span>
        `,i.appendChild(e);const s=document.createElement("div");s.className="plo-anchor-img-wrap";const o=`${Re}assets/polsk_cykel_anker.jpg`;s.innerHTML=`
            <img
                class="plo-anchor-img"
                src="${r(o)}"
                alt="${r(t?"Kvinde på cykel hen ad gaden om morgenen - Kobieta jedzie rowerem po ulicy rano":"Kobieta jedzie rowerem po ulicy rano")}"
                loading="lazy"
            />
        `,i.appendChild(s);const p=Math.max(0,Math.min(_,se.length-1)),g=document.createElement("div");g.className="plo-anchor-pills",se.forEach((z,T)=>{const k=J(z.role),$=T===p,c=t?`${z.qDa} · ${z.qPl}`:z.qPl,b=document.createElement("button");b.type="button",b.className=`plo-anchor-pill ${$?"is-active":""}`,b.style.background=k.bg,b.style.borderColor=k.border,b.innerHTML=`
                <span class="plo-anchor-pill-q" style="color:${r(k.color)};">${r(c)}</span>
                <span class="plo-anchor-pill-a">${r(z.pl)}</span>
            `,b.onclick=()=>{_=T,N()},g.appendChild(b)}),i.appendChild(g);const w=se[p],E=se.map((z,T)=>{if(T!==p)return r(z.pl);const k=J(z.role);return`<span class="plo-anchor-chunk-hl" style="color:${r(k.color)};background:${r(k.bg)};border:1px solid ${r(k.border)};">${r(z.pl)}</span>`}).join(" "),S=document.createElement("div");return S.className="plo-anchor-readout",S.innerHTML=`
            <div class="plo-anchor-sentence">${E}.</div>
            <div class="plo-anchor-note">${t?`${r(w.da)} - ${r(w.noteDa)}`:r(w.notePl)}</div>
        `,i.appendChild(S),i}function Le(a){const i=document.createElement("div");if(i.className="plo-card",!B.length){i.innerHTML=`<p class="plo-sub">${t?"Ingen intro-kontraster fundet.":"Brak danych."}</p>`,a.appendChild(i);return}const e=Math.max(0,Math.min(H,B.length-1)),s=B[e],o=document.createElement("div");o.className="plo-card-head",o.innerHTML=`
            <div>
                <div class="plo-badge">${t?"INTRO · 4 NØGLEKONTRASTER":"INTRO · 4 KLUCZOWE RÓŻNICE"}</div>
                <h2 class="plo-title">${t?"Dansk vs. polsk ordstilling":"Duński a polski szyk zdania"}</h2>
                <p class="plo-sub">${t?"Klik på de fire kontraster og se direkte i farverne, hvor polsk bevæger sig anderledes end dansk.":"Kliknij cztery kontrasty i zobacz na kolorach, czym różni się polski szyk zdania od duńskiego."}</p>
            </div>
        `,i.appendChild(o),i.appendChild(ye({compact:!1}));const p=document.createElement("div");p.className="plo-contrast-strip",B.forEach((c,b)=>{const d=document.createElement("button");d.type="button",d.className=`plo-contrast-btn ${b===e?"is-active":""}`;const m=t?c.titleDa||c.titelDa||c.labelDa||c.id:c.titlePl||c.titelPl||c.labelPl||c.titleDa||c.id;d.textContent=m,d.onclick=()=>{H=b,N()},p.appendChild(d)}),i.appendChild(p);const g=document.createElement("div");g.className="plo-svg-stage",g.innerHTML=Fe(s.id,t),i.appendChild(g);const w=s.daTokens||s.dkTokens||s.dansk||[],E=s.plTokens||s.polsk||[],S=c=>c.map(b=>{const d=J(he(b)),m=te(b),h=ee(d,t);return`<span class="plo-token" title="${r(h)}" style="color:${r(d.color)};background:${r(d.bg)};border-color:${r(d.border)};">${r(m)}</span>`}).join(""),z=document.createElement("div");z.className="plo-compare-grid",z.innerHTML=`
            <div class="plo-compare-box">
                <div class="plo-compare-lang">${t?"Dansk":"Duński"}</div>
                <div class="plo-token-row">${S(w)}</div>
            </div>
            <div class="plo-compare-box is-pl">
                <div class="plo-compare-lang">${t?"Polsk":"Polski"}</div>
                <div class="plo-token-row">${S(E)}</div>
            </div>
        `,i.appendChild(z);const T=t?s.pointDa||s.descDa||s.pointPl||"":s.pointPl||s.descPl||s.pointDa||"";if(T){const c=document.createElement("div");c.className="plo-point-box",c.innerHTML=ae(T),i.appendChild(c)}const k=document.createElement("div");k.className="plo-intro-foot";const $=document.createElement("button");$.type="button",$.className="plo-btn-primary",$.innerHTML=`<span>${t?"Start Bane 1":"Zacznij Tor 1"}</span>${de}`,$.onclick=()=>{L="bane-1",N()},k.appendChild($),i.appendChild(k),a.appendChild(i)}function ue(a,i,e){const s=Array.isArray(i?.tiles)?i.tiles:[],o=s[0]?.role||"",p=s.filter(w=>w.role==="neg").length,g=s.some(w=>w.role==="clitic");return a==="ingen_v2"?`
                <svg viewBox="0 0 460 118" width="100%" style="max-width:520px;display:block;margin:0 auto;" role="img" aria-label="Ingen dansk V2-ombytning">
                    <rect x="4" y="4" width="452" height="110" rx="12" fill="#10151c" stroke="rgba(203,213,225,0.14)" stroke-width="1.2"/>
                    <text x="230" y="23" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-weight="800" letter-spacing="0.06em">${e?"POLSK MØNSTER · INGEN DANSK V2-OMBYTNING":"SZYK POLSKI · BEZ INWERSJI V2"}</text>
                    <rect x="18" y="38" width="96" height="44" rx="9" fill="rgba(45,212,191,0.16)" stroke="#2dd4bf" stroke-width="1.6"/>
                    <text x="66" y="57" text-anchor="middle" fill="#2dd4bf" font-size="10.5" font-weight="800">${e?"TID / STED":"CZAS / MIEJSCE"}</text>
                    <text x="66" y="73" text-anchor="middle" fill="#cbd5e1" font-size="9">Jutro · Rano</text>
                    <line x1="118" y1="60" x2="134" y2="60" stroke="#64748b" stroke-width="2"/>
                    <polygon points="132,55 141,60 132,65" fill="#64748b"/>
                    <rect x="144" y="38" width="92" height="44" rx="9" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="1.6"/>
                    <text x="190" y="57" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="800">${e?"SUBJEKT":"PODMIOT"}</text>
                    <text x="190" y="73" text-anchor="middle" fill="#cbd5e1" font-size="9">${e?"før verbet":"przed czas."}</text>
                    <line x1="240" y1="60" x2="256" y2="60" stroke="#fbbf24" stroke-width="2.2"/>
                    <polygon points="254,55 263,60 254,65" fill="#fbbf24"/>
                    <rect x="266" y="38" width="84" height="44" rx="9" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="1.8"/>
                    <text x="308" y="57" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="800">${e?"VERBUM":"ORZECZENIE"}</text>
                    <text x="308" y="73" text-anchor="middle" fill="#fef08a" font-size="9">jedzie · pije</text>
                    <line x1="354" y1="60" x2="368" y2="60" stroke="#64748b" stroke-width="2"/>
                    <polygon points="366,55 375,60 366,65" fill="#64748b"/>
                    <rect x="378" y="38" width="66" height="44" rx="9" fill="rgba(74,222,128,0.14)" stroke="#4ade80" stroke-width="1.4"/>
                    <text x="411" y="64" text-anchor="middle" fill="#4ade80" font-size="10" font-weight="800">${e?"MÅL":"CEL"}</text>
                    <text x="230" y="102" text-anchor="middle" fill="#7ec4ce" font-size="9.5" font-weight="700">${e?"Lige linje: Subjektet bliver stående foran verbet - selv når tid/sted står først":"Prosta linia: podmiot zostaje przed czasownikiem nawet po okoliczniku"}</text>
                </svg>
            `:a==="kendt_nyt"?o==="frame"?`
                    <svg viewBox="0 0 460 128" width="100%" style="max-width:520px;display:block;margin:0 auto;" role="img" aria-label="Kendt sted først, ny ting i projektøren til sidst">
                        <rect x="4" y="4" width="452" height="120" rx="12" fill="#10151c" stroke="rgba(203,213,225,0.14)" stroke-width="1.2"/>
                        <text x="230" y="22" text-anchor="middle" fill="#fbbf24" font-size="9.5" font-weight="800" letter-spacing="0.06em">${e?"PROJEKTØREN PEGER PÅ DET NYE (»EN …«) TIL SIDST":"REFLEKTOR NA NOWEJ INFORMACJI NA KOŃCU"}</text>
                        <!-- Spotlight beam onto slot 3 -->
                        <polygon points="368,26 302,94 434,94" fill="rgba(251,191,36,0.14)"/>
                        <circle cx="368" cy="29" r="4" fill="#fbbf24"/>
                        <!-- Slot 1: Kendt sted -->
                        <rect x="18" y="42" width="118" height="46" rx="9" fill="rgba(45,212,191,0.16)" stroke="#2dd4bf" stroke-width="1.6"/>
                        <text x="77" y="61" text-anchor="middle" fill="#2dd4bf" font-size="10.5" font-weight="800">${e?"1. KENDT STED":"1. ZNANE MIEJSCE"}</text>
                        <text x="77" y="78" text-anchor="middle" fill="#cbd5e1" font-size="9">${e?"på bordet · i rummet":"Na stole · W pokoju"}</text>
                        <line x1="142" y1="65" x2="164" y2="65" stroke="#64748b" stroke-width="2"/>
                        <polygon points="162,60 171,65 162,70" fill="#64748b"/>
                        <!-- Slot 2: Verbum -->
                        <rect x="174" y="42" width="104" height="46" rx="9" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="1.6"/>
                        <text x="226" y="61" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="800">${e?"2. VERBUM":"2. CZASOWNIK"}</text>
                        <text x="226" y="78" text-anchor="middle" fill="#fef08a" font-size="9">leży · stoi · siedzi</text>
                        <line x1="284" y1="65" x2="306" y2="65" stroke="#fbbf24" stroke-width="2.4"/>
                        <polygon points="304,60 313,65 304,70" fill="#fbbf24"/>
                        <!-- Slot 3: NY TING in spotlight -->
                        <rect x="316" y="40" width="126" height="50" rx="10" fill="rgba(56,189,248,0.22)" stroke="#fbbf24" stroke-width="2.2"/>
                        <text x="379" y="60" text-anchor="middle" fill="#fde047" font-size="10.5" font-weight="900">${e?"3. NY TING (»EN …«)":"3. NOWA RZECZ"}</text>
                        <text x="379" y="78" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="700">książka · kot · auto</text>
                        <text x="230" y="112" text-anchor="middle" fill="#94a3b8" font-size="9.2">${e?"Polsk har ikke »en/et« - derfor sætter man det NYE til sidst i projektøren":"Nowa informacja stoi na końcu zdania w świetle reflektora"}</text>
                    </svg>
                `:`
                <svg viewBox="0 0 460 128" width="100%" style="max-width:520px;display:block;margin:0 auto;" role="img" aria-label="Kendt ting først, sted i projektøren til sidst">
                    <rect x="4" y="4" width="452" height="120" rx="12" fill="#10151c" stroke="rgba(203,213,225,0.14)" stroke-width="1.2"/>
                    <text x="230" y="22" text-anchor="middle" fill="#38bdf8" font-size="9.5" font-weight="800" letter-spacing="0.06em">${e?"KENDT TING (»…-EN«) FØRST → STEDET I PROJEKTØREN TIL SIDST":"ZNANA RZECZ NA POCZĄTKU → MIEJSCE NA KOŃCU"}</text>
                    <!-- Spotlight beam onto slot 3 -->
                    <polygon points="376,26 310,94 442,94" fill="rgba(45,212,191,0.14)"/>
                    <circle cx="376" cy="29" r="4" fill="#2dd4bf"/>
                    <!-- Slot 1: Kendt ting -->
                    <rect x="18" y="42" width="124" height="46" rx="9" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="1.8"/>
                    <text x="80" y="61" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="800">${e?"1. KENDT (»…-EN«)":"1. ZNANE"}</text>
                    <text x="80" y="78" text-anchor="middle" fill="#f1f5f9" font-size="9">Książka · Kot</text>
                    <line x1="148" y1="65" x2="170" y2="65" stroke="#64748b" stroke-width="2"/>
                    <polygon points="168,60 177,65 168,70" fill="#64748b"/>
                    <!-- Slot 2: Verbum -->
                    <rect x="180" y="42" width="104" height="46" rx="9" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="1.6"/>
                    <text x="232" y="61" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="800">${e?"2. VERBUM":"2. CZASOWNIK"}</text>
                    <text x="232" y="78" text-anchor="middle" fill="#fef08a" font-size="9">leży · siedzi</text>
                    <line x1="290" y1="65" x2="312" y2="65" stroke="#2dd4bf" stroke-width="2.4"/>
                    <polygon points="310,60 319,65 310,70" fill="#2dd4bf"/>
                    <!-- Slot 3: Stedet i fokus -->
                    <rect x="322" y="40" width="120" height="50" rx="10" fill="rgba(45,212,191,0.2)" stroke="#2dd4bf" stroke-width="2.2"/>
                    <text x="382" y="60" text-anchor="middle" fill="#5eead4" font-size="10.5" font-weight="900">${e?"3. HVOR? (NYT)":"3. GDZIE?"}</text>
                    <text x="382" y="78" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="700">na stole · w pokoju</text>
                    <text x="230" y="112" text-anchor="middle" fill="#94a3b8" font-size="9.2">${e?"Når vi allerede kender tingen (bogen / katten), står den først i sætningen":"Gdy rzecz jest już znana, otwiera zdanie jako temat"}</text>
                </svg>
            `:a==="naegtelse"?`
                <svg viewBox="0 0 460 118" width="100%" style="max-width:520px;display:block;margin:0 auto;" role="img" aria-label="Nægtelsens magnet: nie lige foran verbet">
                    <rect x="4" y="4" width="452" height="110" rx="12" fill="#10151c" stroke="rgba(203,213,225,0.14)" stroke-width="1.2"/>
                    <text x="230" y="23" text-anchor="middle" fill="#fca5a5" font-size="9.5" font-weight="800" letter-spacing="0.06em">${p>=2?e?"DOBBELT NÆGTELSE · BEGGE SKAL MED!":"PODWÓJNE PRZECZENIE":e?"NÆGTELSENS MAGNET · NIE SIDDER FAST FORAN VERBET":"MAGNES PRZECZENIA · NIE ZAWSZE PRZED CZASOWNIKIEM"}</text>
                    <rect x="20" y="38" width="96" height="44" rx="9" fill="${p>=2?"rgba(248,113,113,0.18)":"rgba(56,189,248,0.16)"}" stroke="${p>=2?"#f87171":"#38bdf8"}" stroke-width="1.6"/>
                    <text x="68" y="57" text-anchor="middle" fill="${p>=2?"#fca5a5":"#38bdf8"}" font-size="10.5" font-weight="800">${p>=2?"NIKT / NIGDY":e?"SUBJEKT":"PODMIOT"}</text>
                    <text x="68" y="73" text-anchor="middle" fill="#cbd5e1" font-size="9">${p>=2?e?"ingen / aldrig":"przeczenie 1":"Marek · Anna"}</text>
                    <line x1="120" y1="60" x2="140" y2="60" stroke="#f87171" stroke-width="2.2"/>
                    <polygon points="138,55 147,60 138,65" fill="#f87171"/>
                    <!-- Locked magnet pair: nie + verbum -->
                    <rect x="150" y="34" width="166" height="52" rx="11" fill="rgba(248,113,113,0.1)" stroke="#f87171" stroke-width="2" stroke-dasharray="5 3"/>
                    <rect x="158" y="42" width="54" height="36" rx="7" fill="rgba(248,113,113,0.26)" stroke="#f87171" stroke-width="1.6"/>
                    <text x="185" y="64" text-anchor="middle" fill="#fecaca" font-size="12" font-weight="900">nie</text>
                    <rect x="218" y="42" width="90" height="36" rx="7" fill="rgba(251,191,36,0.2)" stroke="#fbbf24" stroke-width="1.6"/>
                    <text x="263" y="64" text-anchor="middle" fill="#fde047" font-size="11" font-weight="800">${e?"VERBUM":"CZASOWNIK"}</text>
                    <line x1="322" y1="60" x2="342" y2="60" stroke="#64748b" stroke-width="2"/>
                    <polygon points="340,55 349,60 340,65" fill="#64748b"/>
                    <rect x="352" y="38" width="90" height="44" rx="9" fill="rgba(74,222,128,0.14)" stroke="#4ade80" stroke-width="1.5"/>
                    <text x="397" y="57" text-anchor="middle" fill="#4ade80" font-size="10" font-weight="800">${e?"OBJEKT":"DOPEŁNIENIE"}</text>
                    <text x="397" y="73" text-anchor="middle" fill="#cbd5e1" font-size="9">${e?"ofte i Genitiv":"Dopełniacz"}</text>
                    <text x="230" y="103" text-anchor="middle" fill="#94a3b8" font-size="9.2">${e?"Modsat dansk står »nie« ALTID lige foran verbet - aldrig bagefter":"Słowo „nie” stoi zawsze bezpośrednio przed czasownikiem"}</text>
                </svg>
            `:a==="klitika"?`
                <svg viewBox="0 0 460 118" width="100%" style="max-width:520px;display:block;margin:0 auto;" role="img" aria-label="Småord må aldrig stå først">
                    <rect x="4" y="4" width="452" height="110" rx="12" fill="#10151c" stroke="rgba(203,213,225,0.14)" stroke-width="1.2"/>
                    <text x="230" y="23" text-anchor="middle" fill="#d8b4fe" font-size="9.5" font-weight="800" letter-spacing="0.06em">${e?"SMÅORD (SIĘ · GO · MI · CI) · ALDRIG PÅ PLADS 1":"ENKLITYKI (SIĘ · GO · MI · CI) · NIGDY NA POCZĄTKU"}</text>
                    <!-- Slot 1: Anchor word + forbidden badge -->
                    <rect x="18" y="38" width="116" height="44" rx="9" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="1.6"/>
                    <text x="76" y="57" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="800">${e?"1. ANKERORD":"1. SŁOWO OTWARCIA"}</text>
                    <text x="76" y="73" text-anchor="middle" fill="#fef08a" font-size="9">${e?"Verbum / Subjekt":"Czasownik / Podmiot"}</text>
                    <line x1="138" y1="60" x2="158" y2="60" stroke="#c084fc" stroke-width="2.4"/>
                    <polygon points="156,55 165,60 156,65" fill="#c084fc"/>
                    <!-- Slot 2: Safe clitic spot -->
                    <rect x="168" y="34" width="132" height="52" rx="10" fill="rgba(192,132,252,0.22)" stroke="#c084fc" stroke-width="2.2"/>
                    <text x="234" y="55" text-anchor="middle" fill="#e9d5ff" font-size="11.5" font-weight="900">się · go · mi · ci</text>
                    <text x="234" y="74" text-anchor="middle" fill="#c084fc" font-size="9" font-weight="700">${e?"Læner sig op ad plads 1":"Opiera się o pozycję 1"}</text>
                    <line x1="304" y1="60" x2="324" y2="60" stroke="#64748b" stroke-width="2"/>
                    <polygon points="322,55 331,60 322,65" fill="#64748b"/>
                    <!-- Slot 3: Rest -->
                    <rect x="334" y="38" width="108" height="44" rx="9" fill="rgba(45,212,191,0.14)" stroke="#2dd4bf" stroke-width="1.4"/>
                    <text x="388" y="57" text-anchor="middle" fill="#2dd4bf" font-size="10" font-weight="800">${e?"3. RESTEN":"3. RESZTA"}</text>
                    <text x="388" y="73" text-anchor="middle" fill="#cbd5e1" font-size="9">${e?"tid · sted · objekt":"czas · miejsce"}</text>
                    <text x="230" y="103" text-anchor="middle" fill="#94a3b8" font-size="9.2">${e?"Småord har intet eget tryk - de læner sig altid ind i sætningen efter første ord":"Krótkie zaimki bez akcentu zawsze potrzebują oparcia przed sobą"}</text>
                </svg>
            `:a==="ledsaetninger"?s.some(E=>E.role==="clitic"&&(E.text==="że"||E.text==="czy"))?`
                    <svg viewBox="0 0 460 118" width="100%" style="max-width:520px;display:block;margin:0 auto;" role="img" aria-label="Ledsætning med obligatorisk że eller czy efter kommaet">
                        <rect x="4" y="4" width="452" height="110" rx="12" fill="#10151c" stroke="rgba(203,213,225,0.14)" stroke-width="1.2"/>
                        <text x="230" y="23" text-anchor="middle" fill="#d8b4fe" font-size="9.5" font-weight="800" letter-spacing="0.06em">${e?"KOMMA + ŻE (AT) / CZY (OM) · ALDRIG UDELADT":"PRZECINEK + ŻE / CZY · ZAWSZE OBOWIĄZKOWE"}</text>
                        <rect x="18" y="38" width="104" height="44" rx="9" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="1.6"/>
                        <text x="70" y="57" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="800">Myślę / Nie wiem,</text>
                        <text x="70" y="73" text-anchor="middle" fill="#fef08a" font-size="9">${e?"hovedsætning ,":"zdanie główne ,"}</text>
                        <line x1="126" y1="60" x2="144" y2="60" stroke="#c084fc" stroke-width="2.2"/>
                        <polygon points="142,55 151,60 142,65" fill="#c084fc"/>
                        <rect x="154" y="36" width="66" height="48" rx="9" fill="rgba(192,132,252,0.24)" stroke="#c084fc" stroke-width="2.2"/>
                        <text x="187" y="57" text-anchor="middle" fill="#e9d5ff" font-size="12" font-weight="900">że / czy</text>
                        <text x="187" y="74" text-anchor="middle" fill="#c084fc" font-size="8.5">${e?"skal med!":"wymagane"}</text>
                        <line x1="224" y1="60" x2="242" y2="60" stroke="#38bdf8" stroke-width="2.2"/>
                        <polygon points="240,55 249,60 240,65" fill="#38bdf8"/>
                        <rect x="252" y="38" width="90" height="44" rx="9" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="1.6"/>
                        <text x="297" y="64" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="800">${e?"SUBJEKT":"PODMIOT"}</text>
                        <line x1="346" y1="60" x2="362" y2="60" stroke="#fbbf24" stroke-width="2"/>
                        <polygon points="360,55 369,60 360,65" fill="#fbbf24"/>
                        <rect x="372" y="38" width="72" height="44" rx="9" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="1.6"/>
                        <text x="408" y="64" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="800">${e?"VERBUM":"ORZECZ."}</text>
                        <text x="230" y="103" text-anchor="middle" fill="#94a3b8" font-size="9.2">${e?"Sæt altid komma + »że« (at) eller »czy« (om) - derefter helt normal ordstilling":"Zawsze stawiaj przecinek przed „że” lub „czy” i zachowaj zwykły szyk"}</text>
                    </svg>
                `:`
                <svg viewBox="0 0 460 118" width="100%" style="max-width:520px;display:block;margin:0 auto;" role="img" aria-label="Ledsætning forrest uden dansk inversion efter kommaet">
                    <rect x="4" y="4" width="452" height="110" rx="12" fill="#10151c" stroke="rgba(203,213,225,0.14)" stroke-width="1.2"/>
                    <text x="230" y="23" text-anchor="middle" fill="#5eead4" font-size="9.5" font-weight="800" letter-spacing="0.06em">${e?"LEDSÆTNING FORREST · INGEN INVERSION EFTER KOMMAET":"ZDANIE PODRZĘDNE NA POCZĄTKU · BEZ INWERSJI PO PRZECINKU"}</text>
                    <rect x="18" y="36" width="150" height="48" rx="9" fill="rgba(45,212,191,0.16)" stroke="#2dd4bf" stroke-width="1.8"/>
                    <text x="93" y="55" text-anchor="middle" fill="#2dd4bf" font-size="10.5" font-weight="800">Kiedy · Jeśli · Chociaż</text>
                    <text x="93" y="73" text-anchor="middle" fill="#cbd5e1" font-size="9">${e?"hele ledsætningen ,":"całe zdanie podrzędne ,"}</text>
                    <line x1="172" y1="60" x2="192" y2="60" stroke="#38bdf8" stroke-width="2.4"/>
                    <polygon points="190,55 199,60 190,65" fill="#38bdf8"/>
                    <rect x="202" y="38" width="104" height="44" rx="9" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="1.8"/>
                    <text x="254" y="57" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="900">${e?"SUBJEKT":"PODMIOT"}</text>
                    <text x="254" y="73" text-anchor="middle" fill="#e0f2fe" font-size="9">${e?"før verbet!":"przed czas.!"}</text>
                    <line x1="310" y1="60" x2="330" y2="60" stroke="#fbbf24" stroke-width="2.4"/>
                    <polygon points="328,55 337,60 328,65" fill="#fbbf24"/>
                    <rect x="340" y="38" width="102" height="44" rx="9" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" stroke-width="1.8"/>
                    <text x="391" y="57" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="800">${e?"VERBUM":"ORZECZENIE"}</text>
                    <text x="391" y="73" text-anchor="middle" fill="#fef08a" font-size="9">jedzie · pracuje</text>
                    <text x="230" y="103" text-anchor="middle" fill="#94a3b8" font-size="9.2">${e?"Modsat dansk bytter subjekt og verbum IKKE plads efter kommaet på polsk":"W przeciwieństwie do duńskiego podmiot zostaje przed czasownikiem po przecinku"}</text>
                </svg>
            `:g?`
                <svg viewBox="0 0 460 118" width="100%" style="max-width:520px;display:block;margin:0 auto;" role="img" aria-label="Spørgsmål med Czy uden inversion">
                    <rect x="4" y="4" width="452" height="110" rx="12" fill="#10151c" stroke="rgba(203,213,225,0.14)" stroke-width="1.2"/>
                    <text x="230" y="23" text-anchor="middle" fill="#d8b4fe" font-size="9.5" font-weight="800" letter-spacing="0.06em">${e?"SPØRGSMÅL MED CZY · INGEN INVERSION":"PYTANIE Z CZY · BEZ INWERSJI"}</text>
                    <rect x="20" y="38" width="84" height="44" rx="9" fill="rgba(192,132,252,0.22)" stroke="#c084fc" stroke-width="2"/>
                    <text x="62" y="58" text-anchor="middle" fill="#e9d5ff" font-size="12" font-weight="900">Czy / Gdzie</text>
                    <text x="62" y="74" text-anchor="middle" fill="#c084fc" font-size="8.5">${e?"spørge-åbner":"otwiera pytanie"}</text>
                    <line x1="108" y1="60" x2="128" y2="60" stroke="#c084fc" stroke-width="2.2"/>
                    <polygon points="126,55 135,60 126,65" fill="#c084fc"/>
                    <rect x="138" y="38" width="96" height="44" rx="9" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="1.6"/>
                    <text x="186" y="64" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="800">${e?"SUBJEKT":"PODMIOT"}</text>
                    <line x1="238" y1="60" x2="256" y2="60" stroke="#fbbf24" stroke-width="2.2"/>
                    <polygon points="254,55 263,60 254,65" fill="#fbbf24"/>
                    <rect x="266" y="38" width="84" height="44" rx="9" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="1.6"/>
                    <text x="308" y="64" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="800">${e?"VERBUM":"ORZECZENIE"}</text>
                    <line x1="354" y1="60" x2="368" y2="60" stroke="#64748b" stroke-width="2"/>
                    <polygon points="366,55 375,60 366,65" fill="#64748b"/>
                    <rect x="378" y="38" width="66" height="44" rx="9" fill="rgba(74,222,128,0.14)" stroke="#4ade80" stroke-width="1.4"/>
                    <text x="411" y="64" text-anchor="middle" fill="#4ade80" font-size="10" font-weight="800">${e?"RESTEN?":"RESZTA?"}</text>
                    <text x="230" y="103" text-anchor="middle" fill="#94a3b8" font-size="9.2">${e?"Sæt »Czy« foran en helt almindelig sætning - rækkefølgen bagefter ændres ikke":"Postaw „Czy” na początku - reszta zdania zachowuje zwykły szyk"}</text>
                </svg>
            `:`
            <svg viewBox="0 0 460 118" width="100%" style="max-width:520px;display:block;margin:0 auto;" role="img" aria-label="Adjektiv før ved smag, efter ved fast type">
                <rect x="4" y="4" width="452" height="110" rx="12" fill="#10151c" stroke="rgba(203,213,225,0.14)" stroke-width="1.2"/>
                <text x="230" y="23" text-anchor="middle" fill="#fdba74" font-size="9.5" font-weight="800" letter-spacing="0.06em">${e?"ADJEKTIVETS PLADS · SMAG (FØR) VS. FAST TYPE (EFTER)":"MIEJSCE PRZYMIOTNIKA · CECHA (PRZED) VS. GATUNEK (PO)"}</text>
                <!-- Left: Egenskab FØR -->
                <rect x="18" y="36" width="200" height="50" rx="10" fill="#151a21" stroke="rgba(251,146,60,0.4)" stroke-width="1.4"/>
                <rect x="28" y="46" width="84" height="30" rx="6" fill="rgba(251,146,60,0.22)" stroke="#fb923c" stroke-width="1.5"/>
                <text x="70" y="65" text-anchor="middle" fill="#fdba74" font-size="10.5" font-weight="800">gorąca</text>
                <rect x="120" y="46" width="88" height="30" rx="6" fill="rgba(74,222,128,0.16)" stroke="#4ade80" stroke-width="1.5"/>
                <text x="164" y="65" text-anchor="middle" fill="#86efac" font-size="10.5" font-weight="800">herbata</text>
                <text x="118" y="102" text-anchor="middle" fill="#94a3b8" font-size="9">${e?"Egenskab / vurdering: FØR":"Cecha chwilowa: PRZED"}</text>
                <!-- Right: Fast type EFTER -->
                <rect x="242" y="36" width="200" height="50" rx="10" fill="#151a21" stroke="rgba(251,191,36,0.5)" stroke-width="1.6"/>
                <rect x="252" y="46" width="88" height="30" rx="6" fill="rgba(74,222,128,0.16)" stroke="#4ade80" stroke-width="1.5"/>
                <text x="296" y="65" text-anchor="middle" fill="#86efac" font-size="10.5" font-weight="800">język / kawa</text>
                <rect x="348" y="46" width="84" height="30" rx="6" fill="rgba(251,146,60,0.26)" stroke="#fb923c" stroke-width="1.8"/>
                <text x="390" y="65" text-anchor="middle" fill="#fed7aa" font-size="10.5" font-weight="900">polski / czarna</text>
                <text x="342" y="102" text-anchor="middle" fill="#fde047" font-size="9" font-weight="700">${e?"Fast kategori / type: EFTER":"Stała kategoria / typ: PO"}</text>
            </svg>
        `}function Oe(a,i,e){const s=fe?.[i.id],o=Array.isArray(s?.slots)?s.slots:[];if(a.appendChild(ye({compact:!0})),!s||!o.length)return;(!Array.isArray(e.builderSelections)||e.builderSelections.length!==o.length)&&(e.builderSelections=o.map(()=>0));const p=o.map((d,m)=>{const h=Array.isArray(d.options)?d.options:[],C=Math.max(0,Math.min(e.builderSelections[m]||0,Math.max(0,h.length-1))),F=h[C]||{pl:"",da:""};return{slot:d,opt:F,selIdx:C}}),g=document.createElement("div");g.className="plo-svg-stage";const w={tiles:o.map(d=>({role:d.role}))};g.innerHTML=ue(i.id,w,t),a.appendChild(g);const E=document.createElement("div");E.className="plo-builder-stage";const S=t?s.titleDa||"Sæt-sammen lige nu":s.titlePl||s.titleDa||"Twoje zdanie teraz",z=p.map(({slot:d,opt:m})=>{const h=J(m.role||d.role),C=t?`${d.qDa||""}${d.qPl?` · ${d.qPl}`:""}`:d.qPl||d.qDa||"";return`
                <span class="plo-builder-live-pill" title="${r(C)}" style="color:${r(h.color)};background:${r(h.bg)};border-color:${r(h.border)};">
                    <span class="plo-tile-dot" style="background:${r(h.color)};"></span>
                    <span>${r(m.pl||"")}</span>
                </span>
            `}).join(""),T=p.map(({opt:d})=>{const m=String(d.da??"").trim();return m?m.startsWith("(")&&m.endsWith(")")?`<span style="color:#64748b;font-size:0.84rem;">${r(m)}</span>`:r(m):""}).filter(Boolean).join(" ");E.innerHTML=`
            <div class="plo-builder-stage-label">${r(S)}</div>
            <div class="plo-builder-live-pills">${z}</div>
            ${t&&T?`<div class="plo-builder-live-da"><strong>Dansk:</strong> ${T}</div>`:""}
        `,a.appendChild(E);const k=document.createElement("div");k.className="plo-builder-grid",o.forEach((d,m)=>{const h=J(d.role),C=Array.isArray(d.options)?d.options:[],F=Math.max(0,Math.min(e.builderSelections[m]||0,Math.max(0,C.length-1))),W=t?`${d.qDa||""}${d.qPl&&d.qPl!==d.qDa?` · ${d.qPl}`:""}`:d.qPl||d.qDa||"",V=document.createElement("div");V.className="plo-slot-col";const K=document.createElement("div");K.className="plo-slot-head",K.style.color=h.color,K.style.background=h.bg,K.style.borderColor=h.border,K.innerHTML=`<span class="plo-role-dot" style="background:${r(h.color)};"></span><span>${r(W)}</span>`,V.appendChild(K);const x=document.createElement("div");x.className="plo-slot-opts",C.forEach((R,A)=>{const q=A===F,I=document.createElement("button");I.type="button",I.className=`plo-slot-opt ${q?"is-selected":""}`,q&&(I.style.background=h.bg,I.style.borderColor=h.border),I.innerHTML=`
                    <span class="plo-slot-opt-pl" style="${q?`color:${r(h.color)};`:""}">${r(R.pl||"")}</span>
                    ${t&&R.da?`<span class="plo-slot-opt-da">${r(R.da)}</span>`:""}
                `,I.onclick=()=>{e.builderSelections[m]=A,N()},x.appendChild(I)}),V.appendChild(x),k.appendChild(V)}),a.appendChild(k);const $=t?s.noteDa||s.notePl||"":s.notePl||s.noteDa||"";if($){const d=document.createElement("div");d.className="plo-point-box",d.innerHTML=$,a.appendChild(d)}const c=document.createElement("div");c.className="plo-builder-foot";const b=document.createElement("button");b.type="button",b.className="plo-btn-primary",b.innerHTML=`<span>${t?"Videre til 2. Puslebane":"Dalej: 2. Układanka"}</span>${de}`,b.onclick=()=>{e.subMode="puzzle",N()},c.appendChild(b),a.appendChild(c)}function Ie(a,i){const e=ge(i),s=xe(i),o=Pe(i),p=document.createElement("div");if(p.className="plo-card",!e||!Array.isArray(e.tasks)||!e.tasks.length){p.innerHTML=`<p class="plo-sub">${t?"Ingen opgaver fundet for denne bane.":"Brak zadań dla tego toru."}</p>`,a.appendChild(p);return}const g=t?e.titleDa||e.titelDa||re(i):e.titlePl||e.titelPl||e.titleDa||re(i),w=t?e.subtitleDa||e.undertitelDa||"":e.subtitlePl||e.undertitelPl||e.subtitleDa||"",E=t?e.hvorforDa||e.whyDa||"":e.hvorforPl||e.whyPl||e.hvorforDa||"",S=document.createElement("div");S.className="plo-card-head";const z=document.createElement("div");if(z.innerHTML=`
            <div class="plo-badge">${t?`BANE ${s+1} AF 6`:`TOR ${s+1} Z 6`}</div>
            <h2 class="plo-title">${r(g)}</h2>
            ${w?`<p class="plo-sub">${r(w)}</p>`:""}
        `,S.appendChild(z),E){const f=document.createElement("button");f.type="button",f.className="plo-btn-ghost",f.setAttribute("aria-expanded",o.showWhy?"true":"false"),f.innerHTML=`${Ze}<span>${t?"Hvorfor?":"Dlaczego?"}</span>`,f.onclick=()=>{o.showWhy=!o.showWhy,N()},S.appendChild(f)}if(p.appendChild(S),E&&o.showWhy){const f=document.createElement("div");f.className="plo-why-box",f.innerHTML=ae(E),p.appendChild(f)}const T=!!(fe&&fe[e.id]);if(T){const f=document.createElement("div");f.className="plo-submode-bar",f.setAttribute("role","tablist");const P=document.createElement("button");P.type="button",P.setAttribute("role","tab"),P.setAttribute("aria-selected",o.subMode==="builder"?"true":"false"),P.className=`plo-submode-pill ${o.subMode==="builder"?"is-active":""}`,P.textContent=t?"1. Sæt-sammen (Stil spørgsmål)":"1. Ułóż z pytaniami",P.onclick=()=>{o.subMode="builder",N()};const y=document.createElement("button");y.type="button",y.setAttribute("role","tab"),y.setAttribute("aria-selected",o.subMode==="puzzle"?"true":"false"),y.className=`plo-submode-pill ${o.subMode==="puzzle"?"is-active":""}`,y.textContent=t?`2. Puslebane (${e.tasks.length} blandede opgaver)`:`2. Układanka (${e.tasks.length} zadań)`,y.onclick=()=>{o.subMode="puzzle",N()},f.appendChild(P),f.appendChild(y),p.appendChild(f)}if(T&&o.subMode==="builder"){Oe(p,e,o),a.appendChild(p);return}if(o.completed){const f=s<5?`bane-${s+2}`:"zoom",P=s<5?t?`Næste: ${re(f)}`:`Dalej: ${re(f)}`:t?"Næste: 7. Sætningsdele (Zoom)":"Dalej: 7. Części zdania (Zoom)",y=document.createElement("div");y.className="plo-complete-card",y.innerHTML=`
                <h3 class="plo-complete-title">${ce}<span>${t?`Bane ${s+1} fuldført`:`Tor ${s+1} ukończony`}</span></h3>
                <p class="plo-complete-text">${t?`Du har bygget alle ${e.tasks.length} sætninger i "${g}". Mønsteret sidder nu i fingrene.`:`Ułożyłeś wszystkie ${e.tasks.length} zdań w torze „${g}”.`}</p>
            `;const v=document.createElement("div");v.className="plo-complete-actions";const j=document.createElement("button");j.type="button",j.className="plo-btn-ghost",j.innerHTML=`${be}<span>${t?"Gentag bane":"Powtórz tor"}</span>`,j.onclick=()=>{o.taskIdx=0,o.placed=[],o.checked=null,o.completed=!1,N()};const Y=document.createElement("button");Y.type="button",Y.className="plo-btn-primary",Y.innerHTML=`<span>${r(P)}</span>${de}`,Y.onclick=()=>{L=f,N()},v.appendChild(j),v.appendChild(Y),y.appendChild(v),p.appendChild(y),a.appendChild(p);return}const k=e.tasks.length,$=Math.max(0,Math.min(o.taskIdx,k-1)),c=e.tasks[$],b=Array.isArray(c.tiles)?c.tiles:[],d=Ye(b.length,s*31+$*7+3,b,c.acceptedOrders),m=document.createElement("div");m.className="plo-progress-row";const h=Array.from({length:k},(f,P)=>`<span class="plo-dot ${P<$?"is-done":P===$?"is-current":""}"></span>`).join("");m.innerHTML=`
            <div class="plo-progress-dots" aria-hidden="true">${h}</div>
            <div class="plo-progress-count">${$+1} / ${k}</div>
        `,p.appendChild(m);const C=document.createElement("div");C.className="plo-svg-stage",o.checked&&!o.checked.ok&&(C.style.borderColor="#fbbf24",C.style.boxShadow="0 0 0 2px rgba(251, 191, 36, 0.25)"),C.innerHTML=ue(e.id,c,t),p.appendChild(C);const F=t?c.cueDa||c.promptDa||c.cuePl||"":c.cuePl||c.promptPl||c.cueDa||"",W=document.createElement("div");W.className="plo-cue-box",W.innerHTML=`
            <div class="plo-cue-label">${t?"Byg denne sætning på polsk":"Ułóż to zdanie po polsku"}</div>
            <p class="plo-cue-text">${ae(F)}</p>
        `,p.appendChild(W);const V=document.createElement("div");V.className="plo-zone-label",V.textContent=t?"Din sætning (klik på en brik for at fjerne den)":"Twoje zdanie (kliknij kafelek, aby go cofnąć)",p.appendChild(V);const K=document.createElement("div");if(K.className=`plo-dropzone ${o.placed.length?"has-tiles":""} ${o.checked?o.checked.ok?"is-ok":"is-err":""}`,o.placed.length===0){const f=document.createElement("span");f.className="plo-placeholder",f.textContent=t?"Klik på farvebrikkerne nedenfor i den rigtige polske rækkefølge...":"Kliknij kolorowe kafelki poniżej we właściwej kolejności...",K.appendChild(f)}else o.placed.forEach((f,P)=>{const y=b[f],v=J(he(y)),j=document.createElement("button");j.type="button",j.className="plo-tile",j.disabled=!!(o.checked&&o.checked.ok),j.title=ee(v,t),j.style.color=v.color,j.style.background=v.bg,j.style.borderColor=v.border,j.innerHTML=`<span class="plo-tile-dot" style="background:${r(v.color)};"></span><span>${r(te(y))}</span>`,j.onclick=()=>{o.checked&&o.checked.ok||(o.placed.splice(P,1),o.checked=null,N())},K.appendChild(j)});p.appendChild(K);const x=document.createElement("div");x.className="plo-zone-label",x.textContent=t?"Ordbrikker":"Kafelki",p.appendChild(x);const R=new Set(o.placed),A=document.createElement("div");A.className="plo-bank";const q=d.filter(f=>!R.has(f));if(q.length===0){const f=document.createElement("span");f.className="plo-placeholder",f.textContent=t?"Alle brikker er placeret.":"Wszystkie kafelki zostały użyte.",A.appendChild(f)}else q.forEach(f=>{const P=b[f],y=J(he(P)),v=document.createElement("button");v.type="button",v.className="plo-tile",v.disabled=!!(o.checked&&o.checked.ok),v.title=ee(y,t),v.style.color=y.color,v.style.background=y.bg,v.style.borderColor=y.border,v.innerHTML=`<span class="plo-tile-dot" style="background:${r(y.color)};"></span><span>${r(te(P))}</span>`,v.onclick=()=>{o.checked&&o.checked.ok||(o.placed.push(f),o.checked=null,N())},A.appendChild(v)});p.appendChild(A);const I=document.createElement("div");I.className="plo-actions";const Q=document.createElement("div");Q.className="plo-actions-left";const X=document.createElement("button");X.type="button",X.className="plo-btn-ghost",X.disabled=o.placed.length===0||!!(o.checked&&o.checked.ok),X.innerHTML=`${be}<span>${t?"Ryd":"Wyczyść"}</span>`,X.onclick=()=>{o.placed=[],o.checked=null,N()},Q.appendChild(X);const ne=document.createElement("div");ne.className="plo-actions-right";const D=document.createElement("button");if(D.type="button",D.className="plo-btn-primary",D.disabled=o.placed.length!==b.length||!!(o.checked&&o.checked.ok),D.innerHTML=`${ce}<span>${t?"Tjek sætning":"Sprawdź"}</span>`,D.onclick=()=>{const f=o.placed.map(y=>te(b[y])),P=Ae(f,c.acceptedOrders);o.checked={ok:P},N()},ne.appendChild(D),I.appendChild(Q),I.appendChild(ne),p.appendChild(I),o.checked){const f=document.createElement("div");f.className=`plo-feedback ${o.checked.ok?"is-ok":"is-err"}`;const P=t?c.feedbackDa||c.feedbackPl||"":c.feedbackPl||c.feedbackDa||"",y=We(c);f.innerHTML=`
                <div class="plo-feedback-head">
                    ${o.checked.ok?ce:""}
                    <span>${o.checked.ok?t?"Helt rigtigt!":"Świetnie!":t?"Ikke helt - prøv igen eller se løsningen:":"Jeszcze nie całkiem - zobacz wzór:"}</span>
                </div>
                ${P?`<div>${ae(P)}</div>`:""}
                ${!o.checked.ok&&y?`<div class="plo-target-hint">${t?"Målsætning: ":"Poprawnie: "}${r(y)}</div>`:""}
            `,p.appendChild(f);const v=document.createElement("div");v.className="plo-actions";const j=document.createElement("div"),Y=document.createElement("div");if(Y.className="plo-actions-right",!o.checked.ok){const le=document.createElement("button");le.type="button",le.className="plo-btn-ghost",le.innerHTML=`${be}<span>${t?"Prøv igen":"Spróbuj ponownie"}</span>`,le.onclick=()=>{o.placed=[],o.checked=null,N()},Y.appendChild(le)}const we=$>=k-1,ie=document.createElement("button");ie.type="button",ie.className="plo-btn-primary",ie.innerHTML=`<span>${we?t?"Afslut bane":"Zakończ tor":t?"Næste opgave":"Następne zadanie"}</span>${de}`,ie.onclick=()=>{we?(me(i),o.completed=!0):(o.taskIdx=$+1,o.placed=[],o.checked=null),N()},Y.appendChild(ie),v.appendChild(j),v.appendChild(Y),p.appendChild(v)}a.appendChild(p)}function Be(a){const i=document.createElement("div");if(i.className="plo-card",!u.length){i.innerHTML=`<p class="plo-sub">${t?"Ingen zoom-sætninger fundet.":"Brak zdań do rozbudowy."}</p>`,a.appendChild(i);return}const e=Math.max(0,Math.min(U,u.length-1)),s=u[e],o=ke(s),p=Me(e),g=Math.max(0,Math.min(oe,Math.max(0,o.length-1))),w=document.createElement("div");w.className="plo-card-head",w.innerHTML=`
            <div>
                <div class="plo-badge">${t?"BANE 6 · SÆTNINGSDELE":"TOR 6 · CZĘŚCI ZDANIA"}</div>
                <h2 class="plo-title">${t?"Zoom ind & zoom ud på sætningsled":"Przybliżaj i oddalaj części zdania"}</h2>
                <p class="plo-sub">${t?"Et sætningsled kan være ét ord eller en hel gruppe. Klik på hver farveblok for at zoome ind i detaljer og se kasus og kongruens følge med.":"Część zdania może być jednym słowem lub całą grupą. Kliknij każdy kolorowy blok, aby go rozbudować i zobaczyć odmianę."}</p>
            </div>
        `,i.appendChild(w);const E=document.createElement("div");E.className="plo-zoom-toolbar";const S=document.createElement("div");S.className="plo-zoom-sentences",u.forEach((x,R)=>{const A=document.createElement("button");A.type="button",A.className=`plo-contrast-btn ${R===e?"is-active":""}`;const q=t?x.titleDa||x.titelDa||x.labelDa||`Sætning ${R+1}`:x.titlePl||x.titelPl||x.labelPl||x.titleDa||`Zdanie ${R+1}`;A.textContent=q,A.onclick=()=>{U=R,oe=0,N()},S.appendChild(A)});const z=document.createElement("div");z.className="plo-zoom-quick";const T=document.createElement("button");T.type="button",T.className="plo-btn-ghost",T.innerHTML=`${Ge}<span>${t?"Zoom alt ud (simpel)":"Oddal wszystko (prosto)"}</span>`,T.onclick=()=>{G[e]=o.map(()=>0),N()};const k=document.createElement("button");k.type="button",k.className="plo-btn-ghost",k.innerHTML=`${He}<span>${t?"Zoom alt ind (fuld sætning)":"Przybliż wszystko (pełne zdanie)"}</span>`,k.onclick=()=>{G[e]=o.map(x=>Math.max(0,(x.levels?.length||1)-1)),me("zoom"),N()},z.appendChild(T),z.appendChild(k),E.appendChild(S),E.appendChild(z),i.appendChild(E);const $=document.createElement("div");$.className="plo-zoom-blocks",o.forEach((x,R)=>{const A=J(x.role),q=t?x.labelDa||ee(A,!0):x.labelPl||x.labelDa||ee(A,!1),I=Array.isArray(x.levels)?x.levels:[],Q=Math.max(0,Math.min(p[R]||0,Math.max(0,I.length-1))),X=I[Q]||{pl:""},ne=R===g,D=document.createElement("button");D.type="button",D.className=`plo-zoom-block ${ne?"is-selected":""}`,D.style.background=A.bg,D.style.borderColor=A.border,D.innerHTML=`
                <div class="plo-zoom-block-top">
                    <span class="plo-zoom-role" style="color:${r(A.color)};">${r(q)}</span>
                    <span class="plo-zoom-lvl">${Q+1}/${Math.max(1,I.length)}</span>
                </div>
                <div class="plo-zoom-text">${r(X.pl||"")}</div>
                <div class="plo-zoom-hint">${t?"Klik for at zoome":"Kliknij, aby zmienić"}</div>
            `,D.onclick=()=>{const f=I.length>0?(Q+1)%I.length:0;p[R]=f,oe=R,me("zoom"),N()},$.appendChild(D)}),i.appendChild($);const c=o[g],b=J(c?.role),d=t?c?.labelDa||ee(b,!0):c?.labelPl||c?.labelDa||ee(b,!1),m=Array.isArray(c?.levels)?c.levels:[],h=Math.max(0,Math.min(p[g]||0,Math.max(0,m.length-1))),C=m[h]||{},F=o.map((x,R)=>{const A=J(x.role),q=Array.isArray(x.levels)?x.levels:[],I=Math.max(0,Math.min(p[R]||0,Math.max(0,q.length-1))),Q=q[I]?.pl||"";return`<span class="plo-insp-chunk" style="${R===g?`background:${r(A.bg)};color:${r(A.color)};outline:1px solid ${r(A.border)};`:""}">${r(Q)}</span>`}).join(" "),W=C.da||"",V=t?C.noteDa||c?.noteDa||C.notePl||c?.notePl||"":C.notePl||c?.notePl||C.noteDa||c?.noteDa||"",K=document.createElement("div");K.className="plo-inspector",K.innerHTML=`
            <div class="plo-insp-label">${t?"Samlet polsk sætning lige nu":"Całe polskie zdanie teraz"}</div>
            <div class="plo-insp-sentence">${F}.</div>
            <div class="plo-insp-detail">
                <div class="plo-insp-cell">
                    <span class="plo-insp-cell-tag">${r(d)} · ${t?`Trin ${h+1}/${Math.max(1,m.length)}`:`Poziom ${h+1}/${Math.max(1,m.length)}`}</span>
                    <strong>${r(C.pl||"")}</strong>
                    ${t&&W?`<div style="color:#94a3b8;margin-top:0.2rem;">${r(W)}</div>`:""}
                </div>
                <div class="plo-insp-cell">
                    <span class="plo-insp-cell-tag">${t?"Kasus & kongruens":"Przypadek i zgoda"}</span>
                    <div>${V?ae(V):t?"Klik på blokken for at udvide leddet.":"Kliknij blok, aby rozbudować grupę."}</div>
                </div>
            </div>
        `,i.appendChild(K),a.appendChild(i)}N()}export{ot as renderPolskOrdstillingView};
