import{b as Ke}from"./index-DuJGEV1B.js";import{z as ro,A as so,C as no,D as ao}from"./app-data-1KLk-g_G.js";import"./translations-bundle-YTSO-kTR.js";const W=[...no,...ao],Ze="polsk_ord_sansning_done_v1",Ve="polsk_sansning_da_support_v1",Be='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>',io='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>',V='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',me='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',He='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',lo='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',We='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',qe='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',Ie='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',co='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>';function Qe(){try{const i=sessionStorage.getItem(Ze);return new Set(i?JSON.parse(i):[])}catch{return new Set}}function Je(i){const z=Qe();z.add(i);try{sessionStorage.setItem(Ze,JSON.stringify([...z]))}catch{}}function po(){try{const i=localStorage.getItem(Ve);return i===null?!0:i==="true"}catch{return!0}}function bo(i){try{localStorage.setItem(Ve,i?"true":"false")}catch{}}function d(i){return String(i??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function M(i){return String(i??"").replace(/\*\*(.*?)\*\*/g,"<strong>$1</strong>").replace(/\*(.*?)\*/g,"<em>$1</em>")}function _e(i){return M(i||"").replace(/_{3,}/g,'<span class="pos-blank">____</span>')}function Pe(i){const z=Array.isArray(i.ord)?i.ord:[];if(Array.isArray(i.skalaOrder)&&i.skalaOrder.length){const a=new Map(z.map(P=>[P.lemma,P])),e=i.skalaOrder.map(P=>a.get(P)).filter(Boolean);return z.forEach(P=>{e.includes(P)||e.push(P)}),e}return[...z].sort((a,e)=>(a.kraft||0)-(e.kraft||0))}function mo(i){return(i.roedder||i.roots||[]).map(a=>typeof a=="string"?{id:a,labelDa:a,labelPl:a,da:"",combos:null}:{id:a.key||a.id||a.root||a.label,labelDa:a.label||a.pl||a.key||a.id,labelPl:a.labelPl||a.label||a.key||a.id,da:a.baseDa||a.da||a.glossDa||"",combos:a.combos||null})}function fo(i){return(i.praefikser||i.prefixes||[]).map(a=>typeof a=="string"?{id:a,label:a,da:"",pl:""}:{id:a.key||a.id||a.prefix||a.label,label:a.label||a.pl||a.key||a.id,da:a.daMeaning||a.da||a.vectorDescDa||"",pl:a.plMeaning||a.pl||""})}function Ce(i){const z=String(i||"").toLowerCase().replace(/[^a-z]/g,"");return z.startsWith("przy")?"przy":z.startsWith("prze")?"prze":z.startsWith("wy")?"wy":z.startsWith("od")?"od":z.startsWith("do")?"do":z.startsWith("w")?"w":z}function go(i,z,a){if(!i)return null;const e=Ce(a),g=(i.roedder||i.roots||[]).find(N=>(N.key||N.id)===z);if(g&&g.combos){if(g.combos[a])return g.combos[a];if(g.combos[e])return g.combos[e]}const S=i.kombinationer||i.matrix||i.combos||{};return Array.isArray(S)?S.find(N=>(N.root===z||N.rod===z||N.rootId===z)&&(N.prefix===a||N.praefiks===a||N.prefixId===a||Ce(N.prefix||N.praefiks)===e))||null:S[z]&&S[z][a]?S[z][a]:S[z]&&S[z][e]?S[z][e]:S[`${z}_${a}`]||S[`${z}-${a}`]||null}function uo(i,z){const a={ind:'<line x1="18" y1="24" x2="62" y2="24" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round"/><polyline points="54,17 63,24 54,31" fill="none" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="78" cy="24" r="9" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="2"/>',ud:'<circle cx="24" cy="24" r="9" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" stroke-width="2"/><line x1="36" y1="24" x2="82" y2="24" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round"/><polyline points="74,17 83,24 74,31" fill="none" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',neutral:'<circle cx="52" cy="24" r="14" fill="rgba(94,234,212,0.12)" stroke="#5eead4" stroke-width="2" stroke-dasharray="4 3"/><circle cx="52" cy="24" r="4" fill="#5eead4"/>',ro:'<circle cx="52" cy="24" r="14" fill="rgba(94,234,212,0.12)" stroke="#5eead4" stroke-width="2" stroke-dasharray="4 3"/><circle cx="52" cy="24" r="4" fill="#5eead4"/>',frem:'<line x1="16" y1="24" x2="84" y2="24" stroke="#5eead4" stroke-width="2.6" stroke-linecap="round"/><polyline points="75,17 85,24 75,31" fill="none" stroke="#5eead4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',op:'<line x1="52" y1="40" x2="52" y2="10" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round"/><polyline points="44,18 52,9 60,18" fill="none" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',ned:'<line x1="52" y1="8" x2="52" y2="38" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round"/><polyline points="44,30 52,39 60,30" fill="none" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',vaek:'<circle cx="28" cy="24" r="8" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/><line x1="40" y1="24" x2="78" y2="14" stroke="#fbbf24" stroke-width="2.5" stroke-dasharray="4 3"/><polyline points="71,10 80,13 74,20" fill="none" stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'},e={ind:"Ind mod dig",ud:"Ud fra dig / kilden",neutral:"Ro på stedet",ro:"Ro på stedet",frem:"Fremad i rummet",op:"Opad",ned:"Nedad",vaek:"Slip / væk"},P={ind:"Do wewnątrz (do ciebie)",ud:"Na zewnątrz (od ciebie)",neutral:"Spokój w miejscu",ro:"Spokój w miejscu",frem:"Naprzód",op:"W górę",ned:"W dół",vaek:"Odejście / puszczenie"},g=a[i]?i:"neutral",S=z?e[g]||"Ro på stedet":P[g]||"W miejscu";return`
        <svg viewBox="0 0 104 48" width="104" height="48" style="display:block;" aria-hidden="true">${a[g]}</svg>
        <div class="pos-meter-sub">${d(S)}</div>
    `}function ko(i,z,a){let e=i||"bred";const P=String(z||"").toLowerCase();P==="pachnieć"?e="behagelig_lugt":P==="śmierdzieć"?e="ubehagelig_lugt":P==="czuć"?e="neutral_lugt":P==="wyczuwać"&&(e="svag_anelse");const g={bred:'<circle cx="18" cy="24" r="6" fill="#38bdf8"/><polygon points="26,24 90,6 90,42" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="1.5"/>',smal:'<circle cx="18" cy="24" r="6" fill="#fbbf24"/><polygon points="26,24 90,15 90,33" fill="rgba(251,191,36,0.2)" stroke="#fbbf24" stroke-width="1.5"/>',punkt:'<circle cx="18" cy="24" r="6" fill="#fbbf24"/><line x1="26" y1="24" x2="82" y2="24" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="4 3"/><circle cx="86" cy="24" r="5" fill="#fbbf24"/>',lukket:'<rect x="26" y="10" width="52" height="28" rx="8" fill="rgba(148,163,184,0.14)" stroke="#94a3b8" stroke-width="2"/>',neutral_lugt:'<circle cx="18" cy="24" r="6.5" fill="rgba(148,163,184,0.22)" stroke="#94a3b8" stroke-width="2"/><line x1="30" y1="15" x2="68" y2="15" stroke="#94a3b8" stroke-width="2.1" stroke-linecap="round"/><line x1="30" y1="24" x2="72" y2="24" stroke="#cbd5e1" stroke-width="2.1" stroke-linecap="round"/><line x1="30" y1="33" x2="68" y2="33" stroke="#94a3b8" stroke-width="2.1" stroke-linecap="round"/><circle cx="86" cy="24" r="8" fill="rgba(148,163,184,0.14)" stroke="#94a3b8" stroke-width="1.8"/><line x1="82" y1="24" x2="90" y2="24" stroke="#cbd5e1" stroke-width="1.8" stroke-linecap="round"/>',behagelig_lugt:'<circle cx="18" cy="24" r="6.5" fill="rgba(94,234,212,0.22)" stroke="#5eead4" stroke-width="2"/><path d="M30 16 Q42 10 52 16 T72 15" fill="none" stroke="#5eead4" stroke-width="2.1" stroke-linecap="round"/><path d="M30 25 Q42 19 52 25 T72 24" fill="none" stroke="#4ade80" stroke-width="2.2" stroke-linecap="round"/><path d="M30 34 Q42 28 52 34 T72 33" fill="none" stroke="#5eead4" stroke-width="2.1" stroke-linecap="round"/><circle cx="87" cy="24" r="9" fill="rgba(74,222,128,0.16)" stroke="#4ade80" stroke-width="1.8"/><line x1="87" y1="19" x2="87" y2="29" stroke="#4ade80" stroke-width="2" stroke-linecap="round"/><line x1="82" y1="24" x2="92" y2="24" stroke="#4ade80" stroke-width="2" stroke-linecap="round"/>',ubehagelig_lugt:'<circle cx="18" cy="24" r="6.5" fill="rgba(248,113,113,0.22)" stroke="#f87171" stroke-width="2"/><polyline points="30,15 39,10 47,18 56,10 65,18 72,13" fill="none" stroke="#f87171" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><polyline points="30,24 39,19 47,27 56,19 65,27 72,22" fill="none" stroke="#f87171" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><polyline points="30,33 39,28 47,36 56,28 65,36 72,31" fill="none" stroke="#fb923c" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><circle cx="87" cy="24" r="9" fill="rgba(248,113,113,0.16)" stroke="#f87171" stroke-width="1.8"/><line x1="82" y1="24" x2="92" y2="24" stroke="#f87171" stroke-width="2.2" stroke-linecap="round"/>',svag_anelse:'<path d="M18 28 Q34 18 48 26 T76 22" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="3 4" stroke-linecap="round"/><circle cx="84" cy="22" r="5" fill="rgba(56,189,248,0.18)" stroke="#7dd3fc" stroke-width="1.6" stroke-dasharray="2 2"/>'},F=a?{bred:"Bredt overblik",smal:"Smal fokusstråle",punkt:"Skarpt punkt",lukket:"Afgrænset ramme",neutral_lugt:"Neutral karakter (mærker lugt)",behagelig_lugt:"Behagelig (+)",ubehagelig_lugt:"Ubehagelig (−)",svag_anelse:"Svag antydning"}[e]||"Bredt overblik":{bred:"Szerokie pole",smal:"Wąskie skupienie",punkt:"Ostry punkt",lukket:"Zamknięta rama",neutral_lugt:"Neutralny zapach",behagelig_lugt:"Przyjemny (+)",ubehagelig_lugt:"Nieprzyjemny (−)",svag_anelse:"Słaby ślad"}[e]||"Szerokie pole";return`
        <svg viewBox="0 0 104 48" width="104" height="48" style="display:block;" aria-hidden="true">${g[e]||g.bred}</svg>
        <div class="pos-meter-sub">${d(F)}</div>
    `}function ho(i,z,a,e){if(!i)return"";const P=Math.max(1,Math.min(5,Number(i.kraft)||1)),g=e?i.ikonLabelDa||i.ikonLabelPl||"":i.ikonLabelPl||i.ikonLabelDa||"",S=a?" is-mirror-amber":"";return`
        <div class="pos-meters-head">
            <span class="pos-meters-verb">${d(i.lemma)}</span>
            ${i.aspektPar?`<span class="pos-aspect-badge">${d(i.aspektPar)}</span>`:""}
            ${e&&i.daGloss?`<span class="pos-meters-gloss">${d(i.daGloss)}</span>`:""}
        </div>
        <div class="pos-meters-grid">
            <div class="pos-meter-box${S}">
                <div class="pos-meter-label">${e?"Retning &amp; rum":"Kierunek i przestrzeń"}</div>
                ${uo(i.retning,e)}
            </div>
            <div class="pos-meter-box${S}">
                <div class="pos-meter-label">${e?`Kraft-barometer (${P} / 5)`:`Siła i intensywność (${P} / 5)`}</div>
                <div class="pos-bar-row">
                    ${[1,2,3,4,5].map(N=>`<div class="pos-bar-seg ${N<=P?"lit":""}" style="height:${14+N*6}px;"></div>`).join("")}
                </div>
                <div class="pos-meter-sub">${d(g)}</div>
            </div>
            <div class="pos-meter-box${S}">
                <div class="pos-meter-label">${e?"Linse &amp; perspektiv":"Soczewka i fokus"}</div>
                ${ko(i.linse,i.lemma,e)}
            </div>
        </div>
    `}function yo(i,z,a,e){const P=Ce(i),g=a?"#fbbf24":"#7ec4ce",S=a?"rgba(251, 191, 36, 0.22)":"rgba(126, 196, 206, 0.18)",N="#475569",F="#161e28";let K="",q="";P==="w"?(q=e?"w- / we- · ind over tærsklen":"w- / we- · do środka",K=`
            <!-- Room box on right with open doorway on left wall -->
            <rect x="236" y="34" width="154" height="84" rx="8" fill="${F}" stroke="${N}" stroke-width="2"/>
            <!-- Doorway gap cover on left wall -->
            <rect x="233" y="61" width="6" height="30" fill="#101419"/>
            <line x1="236" y1="61" x2="226" y2="54" stroke="#7ec4ce" stroke-width="1.6" stroke-dasharray="3 2"/>
            <line x1="236" y1="91" x2="226" y2="98" stroke="#7ec4ce" stroke-width="1.6" stroke-dasharray="3 2"/>
            <!-- Origin dot outside -->
            <circle cx="88" cy="76" r="6" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
            <!-- Bold arrow entering room -->
            <line x1="98" y1="76" x2="306" y2="76" stroke="${g}" stroke-width="4" stroke-linecap="round"/>
            <polygon points="304,68 320,76 304,84" fill="${g}"/>
            <circle cx="332" cy="76" r="8" fill="${S}" stroke="${g}" stroke-width="2"/>
            <circle cx="332" cy="76" r="3" fill="${g}"/>
        `):P==="wy"?(q=e?"wy- · ud over tærsklen":"wy- · na zewnątrz",K=`
            <!-- Room box on left with open doorway on right wall -->
            <rect x="70" y="34" width="154" height="84" rx="8" fill="${F}" stroke="${N}" stroke-width="2"/>
            <rect x="221" y="61" width="6" height="30" fill="#101419"/>
            <line x1="224" y1="61" x2="234" y2="54" stroke="#7ec4ce" stroke-width="1.6" stroke-dasharray="3 2"/>
            <line x1="224" y1="91" x2="234" y2="98" stroke="#7ec4ce" stroke-width="1.6" stroke-dasharray="3 2"/>
            <!-- Origin dot inside -->
            <circle cx="136" cy="76" r="6" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
            <!-- Bold arrow exiting room -->
            <line x1="146" y1="76" x2="352" y2="76" stroke="${g}" stroke-width="4" stroke-linecap="round"/>
            <polygon points="350,68 366,76 350,84" fill="${g}"/>
            <circle cx="378" cy="76" r="7" fill="${S}" stroke="${g}" stroke-width="1.8"/>
        `):P==="przy"?(q=e?"przy- · ankomst helt hen til målet":"przy- · dotarcie do celu",K=`
            <!-- Origin dot on left -->
            <circle cx="88" cy="76" r="6" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
            <!-- Target beacon on right -->
            <circle cx="352" cy="76" r="22" fill="${S}" stroke="${g}" stroke-width="1.4" stroke-dasharray="4 3"/>
            <circle cx="352" cy="76" r="11" fill="${F}" stroke="${g}" stroke-width="2.2"/>
            <circle cx="352" cy="76" r="4" fill="#fbbf24"/>
            <!-- Arrival trajectory -->
            <line x1="98" y1="76" x2="318" y2="76" stroke="${g}" stroke-width="4" stroke-linecap="round"/>
            <polygon points="316,68 332,76 316,84" fill="${g}"/>
        `):P==="od"?(q=e?"od- / ode- · væk fra udgangspunktet":"od- / ode- · oddalenie od punktu",K=`
            <!-- Origin landmark on left -->
            <rect x="76" y="42" width="46" height="68" rx="7" fill="${F}" stroke="${N}" stroke-width="2"/>
            <circle cx="99" cy="76" r="7" fill="#1e293b" stroke="#fbbf24" stroke-width="2"/>
            <!-- Dashed wake + bold departure arrow -->
            <line x1="128" y1="76" x2="176" y2="76" stroke="${g}" stroke-width="2.5" stroke-dasharray="5 5"/>
            <line x1="182" y1="76" x2="356" y2="76" stroke="${g}" stroke-width="4" stroke-linecap="round"/>
            <polygon points="354,68 370,76 354,84" fill="${g}"/>
            <circle cx="382" cy="76" r="4.5" fill="${g}"/>
        `):P==="prze"?(q=e?"prze- · tværs over / igennem grænsen":"prze- · przez granicę / na drugą stronę",K=`
            <!-- Center barrier / threshold pillar -->
            <rect x="218" y="34" width="24" height="84" rx="5" fill="${F}" stroke="#64748b" stroke-width="2"/>
            <line x1="222" y1="46" x2="238" y2="56" stroke="#475569" stroke-width="1.4"/>
            <line x1="222" y1="62" x2="238" y2="72" stroke="#475569" stroke-width="1.4"/>
            <line x1="222" y1="78" x2="238" y2="88" stroke="#475569" stroke-width="1.4"/>
            <line x1="222" y1="94" x2="238" y2="104" stroke="#475569" stroke-width="1.4"/>
            <!-- Origin dot on left -->
            <circle cx="88" cy="78" r="6" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
            <!-- Arching crossing trajectory over/through barrier -->
            <path d="M 96 78 Q 230 34 356 76" fill="none" stroke="${g}" stroke-width="4" stroke-linecap="round"/>
            <circle cx="230" cy="56" r="6" fill="${S}" stroke="#fbbf24" stroke-width="1.8"/>
            <polygon points="352,67 368,78 350,83" fill="${g}"/>
            <circle cx="378" cy="78" r="5" fill="${g}"/>
        `):(q=e?"do- · helt frem til grænsen / målet":"do- · aż do granicy / końca",K=`
            <!-- Finish wall / boundary line on right -->
            <line x1="358" y1="34" x2="358" y2="118" stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round"/>
            <rect x="358" y="34" width="24" height="84" rx="4" fill="rgba(251,191,36,0.08)" stroke="rgba(251,191,36,0.28)" stroke-width="1.2"/>
            <!-- Origin dot on left -->
            <circle cx="88" cy="76" r="6" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
            <!-- Trajectory touching the finish line -->
            <line x1="98" y1="76" x2="338" y2="76" stroke="${g}" stroke-width="4" stroke-linecap="round"/>
            <polygon points="336,68 352,76 336,84" fill="${g}"/>
            <!-- Contact spark at finish line -->
            <circle cx="358" cy="76" r="7" fill="rgba(251,191,36,0.26)" stroke="#fbbf24" stroke-width="2"/>
        `);const se=d(z||"");return`
        <svg viewBox="0 0 460 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${d(q)}">
            <rect x="0" y="0" width="460" height="148" rx="10" fill="#101419"/>
            <!-- Ground baseline -->
            <line x1="36" y1="120" x2="424" y2="120" stroke="rgba(203,213,225,0.16)" stroke-width="1.2"/>
            <!-- Top verb pill -->
            <rect x="164" y="8" width="132" height="22" rx="11" fill="#1a212b" stroke="${a?"#fbbf24":"#3d8b96"}" stroke-width="1.3"/>
            <text x="230" y="23" text-anchor="middle" font-size="12.5" font-weight="800" fill="#fbbf24">${se}</text>
            ${K}
            <!-- Bottom caption -->
            <text x="230" y="138" text-anchor="middle" font-size="10.5" font-weight="700" fill="#94a3b8">${d(q)}</text>
        </svg>
    `}function vo(){if(document.getElementById("polsk-ord-sansning-styles"))return;const i=document.createElement("style");i.id="polsk-ord-sansning-styles",i.textContent=`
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

        /* Danish-style 3-box force-dynamics meters */
        .pos-meters-head {
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin-bottom: 0.7rem;
        }
        .pos-meters-verb {
            font-size: 1.08rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .pos-meters-gloss {
            font-size: 0.85rem;
            color: #94a3b8;
            font-weight: 600;
        }
        .pos-meters-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 0.7rem;
        }
        .pos-meter-box {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 12px;
            padding: 0.78rem 0.9rem;
            transition: border-color 0.2s ease, background 0.2s ease;
        }
        .pos-meter-box.is-mirror-amber {
            border-color: #fbbf24;
            background: rgba(251, 191, 36, 0.08);
        }
        .pos-meter-label {
            font-size: 0.72rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #94a3b8;
            margin-bottom: 0.45rem;
        }
        .pos-meter-sub {
            font-size: 0.82rem;
            color: #cbd5e1;
            font-weight: 700;
            margin-top: 0.25rem;
        }
        .pos-bar-row {
            display: flex;
            gap: 0.3rem;
            align-items: flex-end;
            height: 46px;
            margin: 0.35rem 0;
        }
        .pos-bar-seg {
            flex: 1;
            border-radius: 5px;
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.14);
            transition: background 0.2s ease, border-color 0.2s ease;
        }
        .pos-bar-seg.lit {
            background: rgba(251, 191, 36, 0.3);
            border-color: #fbbf24;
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
    `,document.head.appendChild(i)}function zo(i,z,a={}){vo();let e=po(),P="felter",g=null,S="udforsk",N=null,F=!1,K=0,q=null,se=!1,ne=!1,Q="udforsk",ae=!1,ie=!1,te=["","","","",""],Y=!1;const G=so||{},Le=mo(G),De=fo(G);let Se=Le[0]?.id||"-jść",ve=De[0]?.id||"w",fe=!1,we=0,ee=null,xe=!1,le=!1;const _=ro||{};let I="udforsk",ge=!1,ue="all",de=null,pe=0,ce=0,X=null,ke=0,$e=!1;const Ee=new Set;let he=0,oe=null,je=0,Me=!1,ye=0,re=null,Te=0,Ae=!1;const Re=String(a?.subRoute||a?.subPath||"").trim();if(Re){const A=Re.split("/").filter(Boolean).map(E=>{try{return decodeURIComponent(E)}catch{return E}}),y=(A[0]||"").toLowerCase(),c=(A[1]||"").toLowerCase(),T=A[2]||"";if(y==="praefiks"||y==="prefiks"||y==="trin2")P="praefiks";else if(y==="ordbog"||y==="trin3")if(P="ordbog",c==="banea"||c==="kraft"){if(I="baneA",T&&Array.isArray(_.kraftOrd)){const E=_.kraftOrd.findIndex($=>String($.id||"").toLowerCase()===T.toLowerCase()||String($.ord||"").toLowerCase()===T.toLowerCase());E>=0&&(pe=E)}}else c==="baneb"?I="baneB":c==="banec"?I="baneC":(I="udforsk",T&&(de=T));else{const E=y.match(/felt[-_]?(\d+)/);if(E){const $=Number(E[1]);$>=1&&$<=W.length&&(P="felter",g=$-1,c==="sporjagt"&&(S="sporjagt"))}}}function ze(A){P="felter",g=A;const y=W[A];N=Pe(y)[0]?.lemma||null,S="udforsk",F=!1,K=0,q=null,se=!1,ne=!1,Q="udforsk",ae=!1,ie=!1,te=["","","","",""],Y=!1,h()}function Ge(){P="praefiks",fe=!1,le=!1,h()}function Ue(A=null){P="ordbog",A&&(I=A),ge=!1,h()}function Fe(A){const y=document.getElementById(A);y&&(y.classList.add("pos-mirror-flash"),setTimeout(()=>y.classList.remove("pos-mirror-flash"),1250))}function h(){const A=Qe();i.innerHTML="";const y=document.createElement("div");y.className="pos-wrap";const c=document.createElement("div");c.className="pos-topbar";const T=document.createElement("div");T.className="pos-topbar-left";const E=document.createElement("button");E.type="button",E.className="pos-btn-ghost",E.innerHTML=`${Be}<span>${e?"Træn polsk":"Kurs polskiego"}</span>`,E.onclick=()=>z("polsk_hub"),T.appendChild(E);const $=document.createElement("div");$.className="pos-sister-group";const v=document.createElement("button");v.type="button",v.className="pos-sister-pill",v.textContent=e?"Grammatik og min sansning (polsk)":"Gramatyka i zmysły (Polski)",v.onclick=()=>z("polsk_grammatik_sansning"),$.appendChild(v);const O=document.createElement("button");O.type="button",O.className="pos-sister-pill is-active",O.textContent=e?"Ord og min sansning (polsk)":"Słowa i zmysły (Polski)",$.appendChild(O),T.appendChild($);const R=document.createElement("a");R.className="pos-btn-ghost",R.href="polsk_ord_vejledning.html",R.target="_blank",R.rel="noopener",R.style.textDecoration="none",R.title="Åbn brugervejledningen i en ny fane",R.innerHTML=`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg><span>${e?"Brugervejledning":"Instrukcja"}</span>`,T.appendChild(R);const m=document.createElement("button");m.type="button",m.className=`pos-support-toggle ${e?"is-on":""}`,m.innerHTML=`${lo}<span>${e?"Dansk støtte: til":"Tylko po polsku"}</span>`,m.onclick=()=>{e=!e,bo(e),h()},c.appendChild(T),c.appendChild(m),y.appendChild(c);const o=document.createElement("div");o.className="pos-mode-tabs",o.setAttribute("role","tablist");const C=document.createElement("button");C.type="button",C.className=`pos-mode-tab ${P==="felter"?"is-active":""}`,C.innerHTML=`${Ie}<span>${e?"Trin 1 · De 12 sansefelter (60 ord)":"Etap 1 · 12 pól zmysłowych (60 słów)"}</span>`,C.onclick=()=>{P="felter",h()};const u=document.createElement("button");u.type="button",u.className=`pos-mode-tab ${P==="praefiks"?"is-active":""}`,u.innerHTML=`${co}<span>${e?"Trin 2 · Præfiks-værksted":"Etap 2 · Warsztat przedrostków"}</span>`,u.onclick=()=>Ge();const n=document.createElement("button");n.type="button",n.className=`pos-mode-tab ${P==="ordbog"?"is-active":""}`,n.innerHTML=`${We}<span>${e?"Trin 3 · Ordbogs-grenen (WSJP)":"Etap 3 · Gałąź słownikowa (WSJP)"}</span>`,n.onclick=()=>Ue(),o.appendChild(C),o.appendChild(u),o.appendChild(n),y.appendChild(o),P==="praefiks"?eo(y,A):P==="ordbog"?oo(y):g===null?Ye(y,A):Xe(y,A),i.appendChild(y)}function Ye(A,y){const c=W.filter(v=>y.has(v.id||`felt-${v.num}`)).length,T=W.reduce((v,O)=>v+(Array.isArray(O.ord)?O.ord.length:0),0),E=document.createElement("div");E.className="pos-hero",E.innerHTML=`
            <div class="pos-kicker">${e?`POLSK · ${W.length} SANSEFELTER · ${T} VERBER · ${c} / ${W.length} FULDFØRT`:`POLSKI · ${W.length} PÓL · ${T} CZASOWNIKÓW · ${c} / ${W.length}`}</div>
            <h1>${e?"Ord og min sansning af verden - polsk":"Słowa i moje zmysły - polski"}</h1>
            <p>${e?"Udforsk 60 højfrekvente polske verber fordelt på 12 sansefelter fra kraft 1 til 5 - med aspektpar, retning, linse, ordbogs-gren (metafor, metonymi, meronymi, WSJP) og sporjagt.":"Odkryj 60 polskich czasowników w 12 polach zmysłowych w skali od 1 do 5 - z parami aspektowymi, kierunkiem, soczewką i zadaniami w kontekście."}</p>
        `,A.appendChild(E);const $=document.createElement("div");$.className="pos-grid",W.forEach((v,O)=>{const R=v.id||`felt-${v.num}`,m=y.has(R),o=Pe(v),C=e?v.titelDa||v.titelPl:v.titelPl||v.titelDa,u=e?v.undertitelDa||v.subtitleDa||v.undertitelPl||"":v.undertitelPl||v.subtitlePl||v.undertitelDa||"",n=document.createElement("div");n.className=`pos-card ${m?"is-done":""}`;const k=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 340"><rect width="1000" height="340" fill="#0f141b"/>${o.map((l,s)=>`<g><rect x="${s*200+8}" y="12" width="184" height="316" rx="14" fill="#151a21" stroke="rgba(203,213,225,0.18)" stroke-width="1.5"/><rect x="${s*200+76}" y="${220-l.kraft*24}" width="48" height="${l.kraft*24}" rx="6" fill="${s<2?"#38bdf8":s===2?"#5eead4":"#fbbf24"}" opacity="0.78"/><text x="${s*200+100}" y="270" text-anchor="middle" fill="#f1f5f9" font-family="system-ui,sans-serif" font-size="22" font-weight="700">${l.lemma}</text></g>`).join("")}</svg>`)}`;n.innerHTML=`
                ${v.vrimmelImg?`<img class="pos-card-thumb" src="${d(`${Ke}${v.vrimmelImg}`)}" alt="${d(C)}" loading="lazy" onerror="this.onerror=null; this.src='${k}';" />`:""}
                <div class="pos-card-head">
                    <span class="pos-felt-num">${e?`Felt ${v.num}`:`Pole ${v.num}`}</span>
                    ${m?`<span class="pos-done-badge">${me}<span>${e?"Fuldført":"Ukończono"}</span></span>`:`<span class="pos-pending-badge">${o.length} ${e?"verber":"słów"}</span>`}
                </div>
                <h2 class="pos-card-title">${d(C)}</h2>
                <p class="pos-card-sub">${d(u)}</p>
                <div class="pos-verb-chips">
                    ${o.map(l=>`<span class="pos-verb-chip">${d(l.lemma)}</span>`).join("")}
                </div>
                <div class="pos-card-foot">
                    <button type="button" class="pos-btn-primary">
                        <span>${e?"Åbn felt":"Otwórz"}</span>${V}
                    </button>
                </div>
            `,n.onclick=()=>ze(O),$.appendChild(n)}),A.appendChild($)}function Xe(A,y){const c=W[g];if(!c){g=null,h();return}const T=c.id||`felt-${c.num}`,E=Pe(c);(!N||!E.some(t=>t.lemma===N))&&(N=E[0]?.lemma||null);const $=E.find(t=>t.lemma===N)||E[0],v=document.createElement("div");v.className="pos-felt-nav";const O=document.createElement("button");O.type="button",O.className="pos-btn-ghost",O.innerHTML=`${Be}<span>${e?"Alle 12 sansefelter":"Wszystkie 12 pól"}</span>`,O.onclick=()=>{g=null,h()};const R=document.createElement("div");R.className="pos-felt-nav-arrows";const m=document.createElement("button");m.type="button",m.className="pos-btn-ghost",m.disabled=g<=0,m.innerHTML=`${Be}<span>${e?"Forrige":"Poprzednie"}</span>`,m.onclick=()=>{g>0&&ze(g-1)};const o=document.createElement("button");o.type="button",o.className="pos-btn-ghost",o.disabled=g>=W.length-1,o.innerHTML=`<span>${e?"Næste":"Następne"}</span>${io}`,o.onclick=()=>{g<W.length-1&&ze(g+1)},R.appendChild(m),R.appendChild(o),v.appendChild(O),v.appendChild(R),A.appendChild(v);const C=document.createElement("div");C.className="pos-felt-pills",W.forEach((t,r)=>{const f=t.id||`felt-${t.num}`,b=document.createElement("button");b.type="button",b.className=`pos-felt-pill ${r===g?"is-active":""} ${y.has(f)?"is-done":""}`,b.textContent=`${t.num}. ${e?t.titelDa||t.titelPl:t.titelPl||t.titelDa}`,b.onclick=()=>ze(r),C.appendChild(b)}),A.appendChild(C);const u=document.createElement("div");u.className="pos-lab-card";const n=e?c.titelDa||c.titelPl:c.titelPl||c.titelDa,k=e?c.undertitelDa||c.subtitleDa||c.undertitelPl||"":c.undertitelPl||c.subtitlePl||c.undertitelDa||"",l=document.createElement("div");if(l.className="pos-lab-head",l.innerHTML=`
            <div>
                <span class="pos-lab-badge">${e?`Felt ${c.num} af ${W.length}`:`Pole ${c.num} z ${W.length}`}</span>
                <h2 class="pos-lab-title">${d(n)}</h2>
                <p class="pos-lab-sub">${d(k)}</p>
            </div>
            <button type="button" class="pos-btn-ghost" id="pos-felt-why-btn">
                ${He}<span>${e?F?"Skjul forklaring":"Hvorfor?":F?"Ukryj":"Dlaczego?"}</span>
            </button>
        `,l.querySelector("#pos-felt-why-btn").onclick=()=>{F=!F,h()},u.appendChild(l),F){const t=document.createElement("div");t.className="pos-why-box",t.innerHTML=M(e?c.hvorforDa||c.hvorforPl:c.hvorforPl||c.hvorforDa),u.appendChild(t)}const s=document.createElement("div");s.className="pos-tabs",s.setAttribute("role","tablist");const j=Array.isArray(c.sporjagt)?c.sporjagt.length:5;if([{id:"udforsk",label:e?"1. Udforsk (Panorama & spektrum)":"1. Odkrywaj (Obraz i spektrum)"},{id:"sporjagt",label:e?`2. Sporjagt (${j} opgaver)`:`2. Zadania w kontekście (${j})`}].forEach(t=>{const r=document.createElement("button");r.type="button",r.className=`pos-tab ${S===t.id?"is-active":""}`,r.textContent=t.label,r.onclick=()=>{S=t.id,h()},s.appendChild(r)}),u.appendChild(s),S==="udforsk"&&c.vrimmelImg&&Array.isArray(c.vrimmelZones)&&c.vrimmelZones.length){const t=c.vrimmelZones,r=[...E].map(x=>x.lemma).sort((x,w)=>x.localeCompare(w,"pl")),f=t.every((x,w)=>!!te[w]),b=t.reduce((x,w,H)=>x+(te[H]===w.lemma?1:0),0),p=document.createElement("div");p.className="pos-vrimmel-card",p.innerHTML=`
                <div class="pos-vrimmel-toolbar">
                    <div class="pos-vrimmel-bar-group">
                        <button type="button" class="pos-vr-pill ${Q==="udforsk"?"is-active":""}" data-pos-vr-mode="udforsk">
                            ${e?"Udforsk billedet":"Odkrywaj obraz"}
                        </button>
                        <button type="button" class="pos-vr-pill ${Q==="gaet"?"is-active":""}" data-pos-vr-mode="gaet">
                            ${e?"Gæt på billedet (Rullemenu)":"Zgadnij na obrazie"}
                        </button>
                    </div>
                    <div class="pos-vrimmel-bar-group">
                        ${Q==="gaet"?`
                            <button type="button" class="pos-vr-pill ${ie?"is-active":""}" id="pos-vr-help">
                                ${e?ie?"Skjul kraft-hjælp":"Vis kraft-hjælp":ie?"Ukryj siłę":"Pokaż siłę"}
                            </button>
                        `:`
                            <button type="button" class="pos-vr-pill ${ae?"is-active":""}" id="pos-vr-pure">
                                ${e?ae?"Vis felter":"Rent billede":ae?"Pokaż pola":"Czysty obraz"}
                            </button>
                        `}
                    </div>
                </div>

                <div class="pos-vrimmel-frame">
                    <img src="${d(`${Ke}${c.vrimmelImg}`)}" alt="${d(n)}" onerror="this.onerror=null; this.src='data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 340"><rect width="1000" height="340" fill="#0f141b"/>${t.map((x,w)=>{const H=E.find(Z=>Z.lemma===x.lemma)||{kraft:w+1};return`<g><rect x="${w*200+8}" y="12" width="184" height="316" rx="14" fill="#151a21" stroke="rgba(203,213,225,0.18)" stroke-width="1.5"/><rect x="${w*200+76}" y="${230-H.kraft*24}" width="48" height="${H.kraft*24}" rx="6" fill="${w<2?"#38bdf8":w===2?"#5eead4":"#fbbf24"}" opacity="0.75"/></g>`}).join("")}</svg>`)}';" />
                    ${ae?"":t.map((x,w)=>{const H=E.find(to=>to.lemma===x.lemma);let Ne=Q==="udforsk"&&x.lemma===N?"is-active":"";Q==="gaet"&&Y&&(Ne=te[w]===x.lemma?"is-ok":"is-no");const Oe=Q==="udforsk"?`${w+1}. ${x.lemma}`:ie&&H?`${w+1} · ${H.kraft}/5`:`${w+1}`,be=Q==="udforsk"?x.lemma:e?`Felt ${w+1}`:`Pole ${w+1}`;return`
                            <button type="button" class="pos-vrimmel-zone ${Ne}" data-pos-vr-zone="${w}"
                                style="left:${x.leftPct}%; width:${x.widthPct}%;" title="${d(be)}">
                                <span class="pos-vz-badge">${d(Oe)}</span>
                                <span></span>
                            </button>
                        `}).join("")}
                </div>

                ${Q==="gaet"?`
                    <div class="pos-vrimmel-dropdowns">
                        ${t.map((x,w)=>{const H=E.find(be=>be.lemma===x.lemma),Z=Y&&te[w]===x.lemma,Ne=Y&&te[w]!==x.lemma,Oe=e?x.cueDa||x.cuePl||"":x.cuePl||x.cueDa||"";return`
                                <div class="pos-vd-cell ${Z?"is-ok":""} ${Ne?"is-no":""}">
                                    <div class="pos-vd-head">
                                        <span>${e?`Felt ${w+1}`:`Pole ${w+1}`}</span>
                                        ${ie&&H?`<span style="color:#fbbf24;">${e?"Kraft":"Siła"} ${H.kraft}/5</span>`:""}
                                    </div>
                                    <select class="pos-vd-select" data-pos-vr-select="${w}" aria-label="${d(e?`Vælg verbum til felt ${w+1}`:`Wybierz czasownik dla pola ${w+1}`)}">
                                        <option value="">${e?"Vælg ord...":"Wybierz słowo..."}</option>
                                        ${r.map(be=>`<option value="${d(be)}" ${te[w]===be?"selected":""}>${d(be)}</option>`).join("")}
                                    </select>
                                    ${Y?`
                                        <div class="pos-vd-fb ${Z?"is-ok":"is-no"}">
                                            ${Z?`<span style="flex-shrink:0; margin-top:1px;">${me}</span><span>${d(Oe)}</span>`:`<span>${e?"Rigtigt:":"Poprawnie:"} <strong>${d(x.lemma)}</strong></span>`}
                                        </div>
                                    `:""}
                                </div>
                            `}).join("")}
                    </div>

                    <div class="pos-vrimmel-foot">
                        <span style="font-size:0.84rem; color:${Y?b===t.length?"#86efac":"#fde68a":"#94a3b8"};">
                            ${Y?e?`${b} / ${t.length} rigtige${b===t.length?" - alle fem scener sidder i skabet!":" - ret de røde felter eller tjek i Udforsk billedet."}`:`${b} / ${t.length} poprawnych${b===t.length?" - wszystkie pięć scen dopasowanych!":" - popraw czerwone pola lub sprawdź w trybie Odkrywaj obraz."}`:e?"Vælg et polsk verbum i hver af de 5 rullemenuer - brug billedets scener som holdepunkter.":"Wybierz czasownik w każdej z 5 list - dopasuj słowa do scen na obrazie."}
                        </span>
                        <div class="pos-vrimmel-bar-group">
                            ${Y?`<button type="button" class="pos-vr-pill" id="pos-vr-reset">${e?"Prøv igen":"Spróbuj ponownie"}</button>`:""}
                            <button type="button" class="pos-vr-pill is-primary" id="pos-vr-check" ${f?"":"disabled"}>
                                ${e?"Tjek svar":"Sprawdź"}
                            </button>
                        </div>
                    </div>
                `:""}
            `,p.querySelectorAll("[data-pos-vr-mode]").forEach(x=>{x.onclick=()=>{Q=x.getAttribute("data-pos-vr-mode"),ae=!1,h()}});const L=p.querySelector("#pos-vr-pure");L&&(L.onclick=()=>{ae=!ae,h()});const U=p.querySelector("#pos-vr-help");U&&(U.onclick=()=>{ie=!ie,h()}),p.querySelectorAll("[data-pos-vr-zone]").forEach(x=>{x.onclick=()=>{const w=parseInt(x.getAttribute("data-pos-vr-zone"),10),H=t[w];if(H)if(Q==="udforsk")N=H.lemma,ne=!1,h();else{const Z=p.querySelector(`[data-pos-vr-select="${w}"]`);Z&&Z.focus()}}}),p.querySelectorAll("[data-pos-vr-select]").forEach(x=>{x.onchange=()=>{const w=parseInt(x.getAttribute("data-pos-vr-select"),10);te[w]=x.value,Y=!1,h()}});const B=p.querySelector("#pos-vr-check");B&&(B.onclick=()=>{Y=!0,h()});const J=p.querySelector("#pos-vr-reset");J&&(J.onclick=()=>{te=["","","","",""],Y=!1,h()}),u.appendChild(p)}if(S==="udforsk"){const t=document.createElement("div");t.className="pos-verb-strip",E.forEach(r=>{const f=document.createElement("button");f.type="button",f.className=`pos-verb-btn ${r.lemma===N?"is-active":""}`,f.textContent=`${r.kraft||""} · ${r.lemma}`,f.onclick=()=>{N=r.lemma,ne=!1,h()},t.appendChild(f)}),u.appendChild(t)}if(S==="udforsk"||S==="sporjagt"){const t=document.createElement("div");t.className="pos-svg-stage",t.id="pos-spectrum-stage",t.innerHTML=ho($,c,ne,e),u.appendChild(t)}if(S==="udforsk"&&$){const t=document.createElement("div");t.className="pos-inspector",t.innerHTML=`
                <div class="pos-insp-top">
                    <div class="pos-insp-lemma-wrap">
                        <span class="pos-insp-lemma">${d($.lemma)}</span>
                        ${$.aspektPar?`<span class="pos-aspect-badge">${d($.aspektPar)}</span>`:""}
                    </div>
                    ${e&&$.daGloss?`<span class="pos-insp-gloss">${d($.daGloss)}</span>`:""}
                </div>
                <div class="pos-insp-cue">
                    ${d(e?$.ikonLabelDa||$.ikonLabelPl||"":$.ikonLabelPl||$.ikonLabelDa||"")}
                    ${$.kraft?` · ${e?"Kraft":"Siła"} ${$.kraft}/5`:""}
                    ${$.retning?` · ${e?"Retning":"Kierunek"}: ${d($.retning)}`:""}
                    ${$.linse?` · ${e?"Linse":"Soczewka"}: ${d($.linse)}`:""}
                </div>
                <p class="pos-anker-pl">${M($.ankerPl||"")}</p>
                ${e&&$.ankerDa?`<p class="pos-anker-da">${M($.ankerDa)}</p>`:""}
            `,u.appendChild(t)}if(S==="sporjagt"){const t=Array.isArray(c.sporjagt)?c.sporjagt:[],r=t[K],f=document.createElement("div");if(f.className="pos-quiz-box",!se&&r){const b=e?r.promptDa||r.promptPl||"":r.promptPl||r.promptDa||"",p=r.sentencePl||r.saetningPl||r.saetning||"";f.innerHTML=`
                <div class="pos-quiz-head">
                    <span class="pos-quiz-tag">${e?"Sporjagt":"Zadanie w kontekście"}</span>
                    <span class="pos-quiz-count">${K+1} / ${t.length}</span>
                </div>
                ${b?`<p class="pos-quiz-prompt">${M(b)}</p>`:""}
                <div class="pos-quiz-sentence">${_e(p)}</div>
                <div class="pos-options" id="pos-felt-options"></div>
                <div id="pos-felt-fb"></div>
            `;const L=f.querySelector("#pos-felt-options"),U=f.querySelector("#pos-felt-fb"),B=Array.isArray(r.options)?r.options:[];if(B.forEach((J,x)=>{const w=document.createElement("button");w.type="button",w.className="pos-opt-btn",w.textContent=J;const H=typeof r.correct=="number"?r.correct:B.indexOf(r.correct);q&&(w.disabled=!0,x===H?w.classList.add("is-correct"):x===q.selectedIdx&&w.classList.add("is-wrong")),w.onclick=()=>{if(q)return;const Z=x===H;q={selectedIdx:x,isCorrect:Z},r.targetLemma&&(N=r.targetLemma),ne=!Z,h(),Z||Fe("pos-spectrum-stage")},L.appendChild(w)}),q){const J=document.createElement("div");J.className=`pos-feedback ${q.isCorrect?"is-ok":"is-err"}`;const x=e?r.feedbackDa||r.feedbackPl||"":r.feedbackPl||r.feedbackDa||"";J.innerHTML=`
                    <div>${M(x)}</div>
                    ${q.isCorrect?"":`<div class="pos-mirror-cue">↑ ${e?"Se målverbet fremhævet i spektrum-diagrammet ovenfor":"Zobacz właściwy czasownik podświetlony na spektrum powyżej"}</div>`}
                `,U.appendChild(J);const w=K>=t.length-1,H=document.createElement("button");H.type="button",H.className="pos-btn-primary",H.innerHTML=`<span>${w?e?"Fuldfør felt":"Zakończ pole":e?"Næste opgave":"Następne zadanie"}</span>${V}`,H.onclick=()=>{w?(Je(T),se=!0,q=null,ne=!1):(K++,q=null,ne=!1),h()},U.appendChild(H)}}u.appendChild(f)}if(se||y.has(T)){const t=g<W.length-1,r=document.createElement("div");r.className="pos-complete-card",r.innerHTML=`
                <h3 class="pos-complete-title">${me}<span>${e?`Felt ${c.num} fuldført: ${n}`:`Pole ${c.num} ukończone: ${n}`}</span></h3>
                <p class="pos-complete-text">${e?t?"Du har arbejdet dig gennem alle fem verber i feltet. Gå videre til næste sansefelt, eller gentag sporjagten.":"Du har gennemført alle 12 sansefelter! Prøv nu Præfiks-værkstedet og kombiner rødder med rumlige præfikser.":t?"Ukończyłeś wszystkie pięć czasowników w tym polu. Przejdź do następnego pola lub powtórz zadania.":"Ukończyłeś wszystkie 12 pól! Wypróbuj teraz Warsztat przedrostków."}</p>
                <div class="pos-complete-actions" id="pos-felt-comp-actions"></div>
            `;const f=r.querySelector("#pos-felt-comp-actions");if(t){const b=W[g+1],p=document.createElement("button");p.type="button",p.className="pos-btn-primary",p.innerHTML=`<span>${e?`Næste felt: ${b.num}. ${b.titelDa||b.titelPl}`:`Następne pole: ${b.num}. ${b.titelPl||b.titelDa}`}</span>${V}`,p.onclick=()=>ze(g+1),f.appendChild(p)}else{const b=document.createElement("button");b.type="button",b.className="pos-btn-primary",b.innerHTML=`<span>${e?"Videre til Præfiks-værkstedet":"Przejdź do Warsztatu przedrostków"}</span>${V}`,b.onclick=()=>Ge(),f.appendChild(b)}if(se){const b=document.createElement("button");b.type="button",b.className="pos-btn-ghost",b.textContent=e?"Prøv sporjagten igen":"Powtórz zadania",b.onclick=()=>{K=0,q=null,se=!1,ne=!1,h()},f.appendChild(b)}u.appendChild(r)}A.appendChild(u)}function eo(A,y){const c=go(G,Se,ve),T=document.createElement("div");T.className="pos-lab-card";const E=e?G.titelDa||"Præfiks-værksted: Rumlige vektorer":G.titelPl||"Warsztat przedrostków: Wektory przestrzenne",$=e?G.undertitelDa||G.subtitleDa||"Kombinér 4 kernerødder med 6 rumlige præfikser og se bevægelsen i rummet.":G.undertitelPl||G.subtitlePl||"Połącz 4 rdzenie z 6 przedrostkami przestrzennymi i zobacz wektor ruchu.",v=document.createElement("div");if(v.className="pos-lab-head",v.innerHTML=`
            <div>
                <span class="pos-lab-badge">${e?"4 × 6 PRÆFIKS-LAB · 24 KOMBINATIONER":"4 × 6 LABORATORIUM · 24 KOMBINACJE"}</span>
                <h2 class="pos-lab-title">${d(E)}</h2>
                <p class="pos-lab-sub">${d($)}</p>
            </div>
            <button type="button" class="pos-btn-ghost" id="pos-prefix-why-btn">
                ${He}<span>${e?fe?"Skjul forklaring":"Hvorfor?":fe?"Ukryj":"Dlaczego?"}</span>
            </button>
        `,v.querySelector("#pos-prefix-why-btn").onclick=()=>{fe=!fe,h()},T.appendChild(v),fe){const l=document.createElement("div");l.className="pos-why-box",l.innerHTML=M(e?G.hvorforDa||G.hvorforPl||"":G.hvorforPl||G.hvorforDa||""),T.appendChild(l)}const O=document.createElement("div");O.className="pos-matrix-row",O.innerHTML=`<div class="pos-matrix-label">${e?"1. Vælg verberod (4 rødder)":"1. Wybierz rdzeń (4 rdzenie)"}</div><div class="pos-matrix-btns" id="pos-root-btns"></div>`;const R=O.querySelector("#pos-root-btns");Le.forEach(l=>{const s=document.createElement("button");s.type="button",s.className=`pos-matrix-btn ${l.id===Se?"is-active":""}`,s.innerHTML=`<span>${d(e?l.labelDa:l.labelPl)}</span>`,s.onclick=()=>{Se=l.id,le=!1,h()},R.appendChild(s)}),T.appendChild(O);const m=document.createElement("div");m.className="pos-matrix-row",m.innerHTML=`<div class="pos-matrix-label">${e?"2. Vælg rumligt præfiks (6 vektorer)":"2. Wybierz przedrostek (6 wektorów)"}</div><div class="pos-matrix-btns" id="pos-pref-btns"></div>`;const o=m.querySelector("#pos-pref-btns");De.forEach(l=>{const s=document.createElement("button");s.type="button",s.className=`pos-matrix-btn ${l.id===ve?"is-active":""}`,s.innerHTML=`<span>${d(l.label)}</span>${e&&l.da?`<span class="pos-matrix-btn-sub">${d(l.da)}</span>`:""}`,s.onclick=()=>{ve=l.id,le=!1,h()},o.appendChild(s)}),T.appendChild(m);const C=document.createElement("div");if(C.className="pos-svg-stage is-prefix",C.id="pos-prefix-stage",C.innerHTML=yo(ve,c?.verb||"",le,e),T.appendChild(C),c){const l=document.createElement("div");l.className="pos-inspector",l.innerHTML=`
                <div class="pos-insp-top">
                    <div class="pos-insp-lemma-wrap">
                        <span class="pos-insp-lemma">${d(c.verb||"")}</span>
                        <span class="pos-aspect-badge">dk${c.ndk?` · ndk: ${d(c.ndk)}`:""}</span>
                    </div>
                    ${e&&c.da?`<span class="pos-insp-gloss">${d(c.da)}</span>`:""}
                </div>
                <p class="pos-anker-pl">${M(c.ankerPl||"")}</p>
                ${e&&c.ankerDa?`<p class="pos-anker-da">${M(c.ankerDa)}</p>`:""}
            `,T.appendChild(l)}const u=Array.isArray(G.opgaver)?G.opgaver:[],n=u[we],k=document.createElement("div");if(k.className="pos-quiz-box",!xe&&n){const l=e?n.promptDa||n.promptPl||"":n.promptPl||n.promptDa||"",s=n.sentencePl||n.saetningPl||n.saetning||"";k.innerHTML=`
                <div class="pos-quiz-head">
                    <span class="pos-quiz-tag">${e?"Præfiks-test i kontekst":"Test przedrostków w kontekście"}</span>
                    <span class="pos-quiz-count">${we+1} / ${u.length}</span>
                </div>
                ${l?`<p class="pos-quiz-prompt">${M(l)}</p>`:""}
                <div class="pos-quiz-sentence">${_e(s)}</div>
                <div class="pos-options" id="pos-prefix-options"></div>
                <div id="pos-prefix-fb"></div>
            `;const j=k.querySelector("#pos-prefix-options"),D=k.querySelector("#pos-prefix-fb"),t=Array.isArray(n.options)?n.options:[],r=typeof n.correct=="number"?n.correct:t.indexOf(n.correct);if(t.forEach((f,b)=>{const p=document.createElement("button");p.type="button",p.className="pos-opt-btn",p.textContent=f,ee&&(p.disabled=!0,b===r?p.classList.add("is-correct"):b===ee.selectedIdx&&p.classList.add("is-wrong")),p.onclick=()=>{if(ee)return;const L=b===r;if(ee={selectedIdx:b,isCorrect:L},n.targetRoot){const U=Le.find(B=>B.id===n.targetRoot||B.labelDa===n.targetRoot||B.labelPl===n.targetRoot);Se=U?U.id:n.targetRoot}if(n.targetPrefix){const U=De.find(B=>B.id===n.targetPrefix||Ce(B.id)===Ce(n.targetPrefix));ve=U?U.id:n.targetPrefix}le=!L,h(),L||Fe("pos-prefix-stage")},j.appendChild(p)}),ee){const f=document.createElement("div");f.className=`pos-feedback ${ee.isCorrect?"is-ok":"is-err"}`;const b=e?n.feedbackDa||n.feedbackPl||"":n.feedbackPl||n.feedbackDa||"";f.innerHTML=`
                    <div>${M(b)}</div>
                    ${ee.isCorrect?"":`<div class="pos-mirror-cue">↑ ${e?"Se den rumlige vektor fremhævet i diagrammet ovenfor":"Zobacz wektor przestrzenny na diagramie powyżej"}</div>`}
                `,D.appendChild(f);const p=we>=u.length-1,L=document.createElement("button");L.type="button",L.className="pos-btn-primary",L.innerHTML=`<span>${p?e?"Fuldfør værksted":"Zakończ warsztat":e?"Næste opgave":"Następne zadanie"}</span>${V}`,L.onclick=()=>{p?(Je("praefiks_vaerksted"),xe=!0,ee=null,le=!1):(we++,ee=null,le=!1),h()},D.appendChild(L)}}if(T.appendChild(k),xe||y.has("praefiks_vaerksted")){const l=document.createElement("div");l.className="pos-complete-card",l.innerHTML=`
                <h3 class="pos-complete-title">${me}<span>${e?"Præfiks-værksted fuldført!":"Warsztat przedrostków ukończony!"}</span></h3>
                <p class="pos-complete-text">${e?"Du har testet alle 10 rumlige præfiks-opgaver. Udforsk frit 4 × 6-matricen ovenfor, eller gå tilbage til de 12 sansefelter.":"Rozwiązałeś wszystkie 10 zadań z przedrostkami. Eksploruj dowolnie matrycę 4 × 6 powyżej lub wróć do 12 pól."}</p>
                <div class="pos-complete-actions" id="pos-pref-comp-actions"></div>
            `;const s=l.querySelector("#pos-pref-comp-actions"),j=document.createElement("button");j.type="button",j.className="pos-btn-primary",j.innerHTML=`${We}<span>${e?"Videre til Trin 3 · Ordbogs-grenen":"Przejdź do Etapu 3 · Gałąź słownikowa"}</span>${V}`,j.onclick=()=>Ue("udforsk"),s.appendChild(j);const D=document.createElement("button");if(D.type="button",D.className="pos-btn-ghost",D.innerHTML=`${Ie}<span>${e?"Til 12 Sansefelter":"Do 12 Pól zmysłowych"}</span>`,D.onclick=()=>{P="felter",g=null,h()},s.appendChild(D),xe){const t=document.createElement("button");t.type="button",t.className="pos-btn-ghost",t.textContent=e?"Prøv de 10 opgaver igen":"Powtórz 10 zadań",t.onclick=()=>{we=0,ee=null,xe=!1,le=!1,h()},s.appendChild(t)}T.appendChild(l)}A.appendChild(T)}function oo(A){const y=document.createElement("div");y.className="pos-lab-card";const c=document.createElement("div");if(c.className="pos-lab-head",c.innerHTML=`
            <div>
                <span class="pos-lab-badge">${e?"TRIN 3 · ORDBOGS-GRENEN (WSJP)":"ETAP 3 · GAŁĄŹ SŁOWNIKOWA (WSJP)"}</span>
                <h2 class="pos-lab-title">${e?"Ordbogs-grenen · Betydnings-værksted (WSJP)":"Gałąź słownikowa · Warsztat znaczeń (WSJP)"}</h2>
                <p class="pos-lab-sub">${e?"Træn øjet i at se, hvordan konkrete kropsverber vokser til metaforer, metonymier og faste udtryk i Wielki słownik języka polskiego.":"Zobacz, jak konkretne czasowniki cielesne rozrastają się w metafory, metonimie i stałe związki w Wielkim słowniku języka polskiego."}</p>
            </div>
            <button type="button" class="pos-btn-ghost" id="pos-ob-why-btn">
                ${He}<span>${e?ge?"Skjul forklaring":"Hvorfor?":ge?"Ukryj":"Dlaczego?"}</span>
            </button>
        `,c.querySelector("#pos-ob-why-btn").onclick=()=>{ge=!ge,h()},y.appendChild(c),ge){const m=document.createElement("div");m.className="pos-why-box",m.innerHTML=M(e?_.hvorforDa||_.hvorforPl||"":_.hvorforPl||_.hvorforDa||""),y.appendChild(m)}const T=Array.isArray(_.kraftOrd)?_.kraftOrd.length:8,E=Array.isArray(_.baneB)?_.baneB.length:8,$=Array.isArray(_.baneC)?_.baneC.length:5,v=W.reduce((m,o)=>m+(Array.isArray(o.ord)?o.ord.length:0),0),O=document.createElement("div");if(O.className="pos-tabs",O.setAttribute("role","tablist"),[{id:"udforsk",label:e?`1. Udforsk alle ${v} ord`:`1. Odkrywaj wszystkie ${v} słów`},{id:"baneA",label:e?`2. Mærk kraften i ordet (${T} ord)`:`2. Poczuj siłę w słowie (${T} słów)`},{id:"baneB",label:e?`3. Byg broen (${E})`:`3. Zbuduj most (${E})`},{id:"baneC",label:e?`4. Ordbogs-detektiv (${$})`:`4. Detektyw słownikowy (${$})`}].forEach(m=>{const o=document.createElement("button");o.type="button",o.className=`pos-tab ${I===m.id?"is-active":""}`,o.textContent=m.label,o.onclick=()=>{I=m.id,h()},O.appendChild(o)}),y.appendChild(O),I==="udforsk"){const m=document.createElement("div");m.className="pos-ob-filter-strip";const o=document.createElement("button");o.type="button",o.className=`pos-ob-filter-pill ${ue==="all"?"is-active":""}`,o.textContent=e?`Alle ${W.length} felter (${v})`:`Wszystkie ${W.length} pól (${v})`,o.onclick=()=>{ue="all",h()},m.appendChild(o),W.forEach((k,l)=>{const s=document.createElement("button");s.type="button",s.className=`pos-ob-filter-pill ${ue===l?"is-active":""}`,s.textContent=`${k.num}. ${e?k.titelDa||k.titelPl:k.titelPl||k.titelDa}`,s.onclick=()=>{ue=l;const j=Pe(k);j.length&&!j.some(D=>D.lemma===de)&&(de=j[0].lemma),h()},m.appendChild(s)}),y.appendChild(m);const C=[];W.forEach((k,l)=>{ue!=="all"&&ue!==l||Pe(k).forEach(s=>{C.push({verb:s,felt:k})})}),(!de||!C.some(k=>k.verb.lemma===de))&&(de=C[0]?.verb?.lemma||null);const u=C.find(k=>k.verb.lemma===de)||C[0],n=document.createElement("div");if(n.className="pos-ob-word-grid",C.forEach(({verb:k,felt:l})=>{const s=u&&k.lemma===u.verb.lemma,j=document.createElement("button");j.type="button",j.className=`pos-ob-word-chip ${s?"is-active":""}`,j.innerHTML=`
                    <span class="pos-ob-word-lemma">${d(k.lemma)}</span>
                    <span class="pos-ob-word-meta">${e?k.daGloss||`Felt ${l.num}`:`Pole ${l.num}`}</span>
                `,j.onclick=()=>{de=k.lemma,h()},n.appendChild(j)}),y.appendChild(n),u){const k=u.verb,l=u.felt,s=k.ordbog||{},j=e?s.metaforDa||s.metafor||s.metaforPl||"":s.metaforPl||s.metafor||s.metaforDa||"",D=e?s.metonymiDa||s.metonymi||s.metonymiPl||"":s.metonymiPl||s.metonymi||s.metonymiDa||"",t=e?s.meronymiDa||s.meronymi||s.meronymiPl||"":s.meronymiPl||s.meronymi||s.meronymiDa||"",r=s.wsjpUrl||`https://wsjp.pl/szukaj/podstawowe/wyniki?szukaj=${encodeURIComponent(k.lemma)}`,f=e?`Felt ${l.num} · ${l.titelDa||l.titelPl}`:`Pole ${l.num} · ${l.titelPl||l.titelDa}`,b=document.createElement("div");b.className="pos-inspector",b.style.marginBottom="0",b.innerHTML=`
                    <div class="pos-insp-top">
                        <div class="pos-insp-lemma-wrap">
                            <span class="pos-insp-lemma">${d(k.lemma)}</span>
                            ${k.aspektPar?`<span class="pos-aspect-badge">${d(k.aspektPar)}</span>`:""}
                            <span class="pos-verb-chip">${d(f)}</span>
                        </div>
                        ${e&&k.daGloss?`<span class="pos-insp-gloss">${d(k.daGloss)}</span>`:""}
                    </div>
                    <p class="pos-anker-pl">${M(k.ankerPl||"")}</p>
                    ${e&&k.ankerDa?`<p class="pos-anker-da">${M(k.ankerDa)}</p>`:""}
                    <div class="pos-ordbog-grid">
                        ${j?`<div class="pos-ordbog-cell"><span class="pos-ordbog-label">${e?"Metafor":"Metafora"}</span>${M(j)}</div>`:""}
                        ${D?`<div class="pos-ordbog-cell"><span class="pos-ordbog-label">${e?"Metonymi":"Metonimia"}</span>${M(D)}</div>`:""}
                        ${t?`<div class="pos-ordbog-cell"><span class="pos-ordbog-label">${e?"Meronymi":"Meronimia"}</span>${M(t)}</div>`:""}
                    </div>
                    <div class="pos-ordbog-foot">
                        <a class="pos-ob-wsjp-btn" href="${d(r)}" target="_blank" rel="noopener noreferrer">
                            ${qe}<span>${e?`Slå «${k.lemma}» op i WSJP`:`Sprawdź «${k.lemma}» w WSJP`}</span>
                        </a>
                    </div>
                `,y.appendChild(b)}}if(I==="baneA"){const m=Array.isArray(_.kraftOrd)?_.kraftOrd:[],o=m[pe]||m[0];if(o){const C=(pe+1)%m.length,u=m[C],n=Array.isArray(o.opgaver)?o.opgaver:[],k=Array.isArray(o.kraefter)?o.kraefter:[],l=o.wsjpUrl||`https://wsjp.pl/szukaj/podstawowe/wyniki?szukaj=${encodeURIComponent(o.ord)}`,s=document.createElement("div");s.className="pos-kicker",s.style.marginBottom="0.5rem",s.textContent=e?`VÆLG ET KERNEVERBUM · ${Ee.size} / ${m.length} FULDFØRT`:`WYBIERZ CZASOWNIK · ${Ee.size} / ${m.length} UKOŃCZONO`,y.appendChild(s);const j=document.createElement("div");j.className="pos-ob-word-pills",m.forEach((t,r)=>{const f=r===pe,b=Ee.has(t.id||t.ord),p=document.createElement("button");p.type="button",p.className=`pos-ob-word-pill ${f?"is-active":""}`,p.innerHTML=`<span>${d(t.ord)}</span><span class="pos-ob-dot ${b?"is-done":""}"></span>`,p.onclick=()=>{r!==pe&&(pe=r,ce=0,X=null,ke=0,$e=!1,h())},j.appendChild(p)}),y.appendChild(j);const D=document.createElement("div");if(D.className="pos-ob-stage",D.innerHTML=`
                    <div class="pos-insp-top" style="margin-bottom:0.5rem;">
                        <div>
                            <div class="pos-insp-lemma-wrap">
                                <span class="pos-insp-lemma">${d(o.ord)}</span>
                                ${e&&o.daGloss?`<span class="pos-insp-gloss">${d(o.daGloss)}</span>`:""}
                                ${o.wsjpRange?`<span class="pos-aspect-badge">${d(o.wsjpRange)}</span>`:""}
                            </div>
                            <p class="pos-anker-pl" style="margin-top:0.35rem;">${M(o.ankerPl||"")}</p>
                            ${e&&o.ankerDa?`<p class="pos-anker-da">${M(o.ankerDa)}</p>`:""}
                        </div>
                        <a class="pos-ob-wsjp-btn" href="${d(l)}" target="_blank" rel="noopener noreferrer">
                            ${qe}<span>${e?`Åbn «${o.ord}» i WSJP`:`Otwórz «${o.ord}» w WSJP`}</span>
                        </a>
                    </div>
                    <div class="pos-ob-force-grid">
                        ${k.map(t=>{const r=e?t.titleDa||t.title||t.titlePl||"":t.titlePl||t.title||t.titleDa||"";return`
                                <div class="pos-ob-force-card" style="border-left-color:${d(t.color||"#7ec4ce")};">
                                    <div class="pos-ob-force-title" style="color:${d(t.color||"#f8fafc")};">${d(r)}</div>
                                    <div class="pos-ob-force-ex">${d(t.ex||"")}</div>
                                </div>
                            `}).join("")}
                    </div>
                `,y.appendChild(D),$e){const t=document.createElement("div");t.className="pos-complete-card",t.style.marginTop="0",t.innerHTML=`
                        <h3 class="pos-complete-title">${me}<span>${e?`«${o.ord}» fuldført · ${ke} / ${n.length} rigtige`:`«${o.ord}» ukończono · ${ke} / ${n.length} poprawnych`}</span></h3>
                        <p class="pos-complete-text">${e?`Du mærkede den fysiske kraft bag alle fire betydninger af <strong>${d(o.ord)}</strong> i WSJP.`:`Rozpoznałeś fizyczną siłę we wszystkich czterech użyciach czasownika <strong>${d(o.ord)}</strong>.`}</p>
                        <div class="pos-complete-actions" id="pos-ba-comp-actions"></div>
                    `;const r=t.querySelector("#pos-ba-comp-actions"),f=document.createElement("button");if(f.type="button",f.className="pos-btn-ghost",f.textContent=e?`Prøv «${o.ord}» igen`:`Powtórz «${o.ord}»`,f.onclick=()=>{ce=0,X=null,ke=0,$e=!1,h()},r.appendChild(f),u){const p=document.createElement("button");p.type="button",p.className="pos-btn-primary",p.innerHTML=`<span>${e?`Næste ord: «${u.ord}»`:`Następne słowo: «${u.ord}»`}</span>${V}`,p.onclick=()=>{pe=C,ce=0,X=null,ke=0,$e=!1,h()},r.appendChild(p)}const b=document.createElement("button");b.type="button",b.className="pos-btn-ghost",b.innerHTML=`<span>${e?"Videre til: Byg broen":"Przejdź do: Zbuduj most"}</span>${V}`,b.onclick=()=>{I="baneB",h()},r.appendChild(b),y.appendChild(t)}else if(n[ce]){const t=n[ce],r=X===t.svar,f=document.createElement("div");f.className="pos-quiz-box",f.style.marginTop="0",f.style.paddingTop="0.2rem",f.style.borderTop="none",f.innerHTML=`
                        <div class="pos-quiz-head">
                            <span class="pos-quiz-tag">${e?`Hvilken kraft i «${o.ord}» kan du mærke?`:`Jaką siłę czujesz w słowie «${o.ord}»?`}</span>
                            <span class="pos-quiz-count">${ce+1} / ${n.length}</span>
                        </div>
                        <div class="pos-ob-quote">
                            <p class="pos-ob-quote-pl">${M(t.citatPl||t.citat||"")}</p>
                            ${e&&t.citatDa?`<p class="pos-ob-quote-da">${M(t.citatDa)}</p>`:""}
                        </div>
                        <div class="pos-ob-force-opts" id="pos-ba-opts"></div>
                        <div id="pos-ba-fb"></div>
                    `;const b=f.querySelector("#pos-ba-opts"),p=f.querySelector("#pos-ba-fb");if(k.forEach(L=>{const U=e?L.titleDa||L.title||L.titlePl||"":L.titlePl||L.title||L.titleDa||"",B=document.createElement("button");B.type="button",B.className="pos-ob-force-btn",B.style.borderLeftColor=L.color||"#7ec4ce",B.innerHTML=`
                            <span style="font-size:0.88rem; font-weight:800; color:#f8fafc;">${d(U)}</span>
                            <span style="font-size:0.76rem; color:#94a3b8;">${d(L.ex||"")}</span>
                        `,X!==null&&(B.disabled=!0,L.id===t.svar?B.classList.add("is-correct"):L.id===X&&B.classList.add("is-wrong")),B.onclick=()=>{X===null&&(X=L.id,X===t.svar&&ke++,h())},b.appendChild(B)}),X!==null){const L=document.createElement("div");L.className=`pos-feedback ${r?"is-ok":"is-err"}`;const U=e?t.feedbackDa||t.feedbackPl||"":t.feedbackPl||t.feedbackDa||"";L.innerHTML=`<div>${M(U)}</div>`,p.appendChild(L);const B=ce>=n.length-1,J=document.createElement("button");J.type="button",J.className="pos-btn-primary",J.innerHTML=`<span>${B?e?"Se resultat":"Zobacz wynik":e?"Næste opgave":"Następne zadanie"}</span>${V}`,J.onclick=()=>{B?($e=!0,Ee.add(o.id||o.ord)):(ce++,X=null),h()},p.appendChild(J)}y.appendChild(f)}}}if(I==="baneB"){const m=Array.isArray(_.baneB)?_.baneB:[];if(Me){const o=document.createElement("div");o.className="pos-complete-card",o.style.marginTop="0",o.innerHTML=`
                    <h3 class="pos-complete-title">${me}<span>${e?`Byg broen fuldført · ${je} / ${m.length} rigtige`:`Zbuduj most ukończono · ${je} / ${m.length} poprawnych`}</span></h3>
                    <p class="pos-complete-text">${e?"Godt gået! Du kan nu koble fysiske handlinger til overførte udtryk på polsk.":"Świetna robota! Potrafisz już łączyć fizyczne czynności z przenośnymi wyrażeniami po polsku."}</p>
                    <div class="pos-complete-actions" id="pos-bb-comp-actions"></div>
                `;const C=o.querySelector("#pos-bb-comp-actions"),u=document.createElement("button");u.type="button",u.className="pos-btn-ghost",u.textContent=e?"Prøv igen":"Spróbuj ponownie",u.onclick=()=>{he=0,oe=null,je=0,Me=!1,h()},C.appendChild(u);const n=document.createElement("button");n.type="button",n.className="pos-btn-primary",n.innerHTML=`<span>${e?"Videre til: Ordbogs-detektiv":"Przejdź do: Detektyw słownikowy"}</span>${V}`,n.onclick=()=>{I="baneC",h()},C.appendChild(n),y.appendChild(o)}else if(m[he]){const o=m[he],C=oe===o.correct,u=e?o.feltDa||o.felt||o.feltPl||"":o.feltPl||o.felt||o.feltDa||"",n=o.saetningPl||o.saetning||"",k=o.valg&&o.valg[o.correct]?o.valg[o.correct].ord:"",l=oe!==null?M(n).replace(/_{3,}/g,`<strong style="color:#4ade80; text-decoration:underline; text-underline-offset:3px;">${d(k)}</strong>`):_e(n),s=document.createElement("div");s.className="pos-quiz-box",s.style.marginTop="0",s.style.paddingTop="0.2rem",s.style.borderTop="none",s.innerHTML=`
                    <div class="pos-quiz-head">
                        <span class="pos-quiz-tag">${e?"Byg broen":"Zbuduj most"}${u?` · ${d(u)}`:""}</span>
                        <span class="pos-quiz-count">${he+1} / ${m.length}</span>
                    </div>
                    <div class="pos-quiz-sentence" style="border-left-color:#38bdf8;">
                        <div>${l}</div>
                        ${e&&o.saetningDa?`<div class="pos-ob-quote-da">${M(o.saetningDa)}</div>`:""}
                    </div>
                    <p class="pos-quiz-prompt">${e?"Hvilket kropsverbum passer ind i hullet - ud fra den fysiske kraft?":"Który czasownik cielesny pasuje w lukę - na podstawie jego fizycznej siły?"}</p>
                    <div class="pos-ob-bridge-list" id="pos-bb-opts"></div>
                    <div id="pos-bb-fb"></div>
                `;const j=s.querySelector("#pos-bb-opts"),D=s.querySelector("#pos-bb-fb");if((Array.isArray(o.valg)?o.valg:[]).forEach((r,f)=>{const b=e?r.kraftDa||r.kraft||r.kraftPl||"":r.kraftPl||r.kraft||r.kraftDa||"",p=document.createElement("button");p.type="button",p.className="pos-ob-bridge-btn",p.innerHTML=`
                        <span class="pos-ob-bridge-ord">${d(r.ord||"")}</span>
                        <span class="pos-ob-bridge-kraft">${d(b)}</span>
                    `,oe!==null&&(p.disabled=!0,f===o.correct?p.classList.add("is-correct"):f===oe&&p.classList.add("is-wrong")),p.onclick=()=>{oe===null&&(oe=f,oe===o.correct&&je++,h())},j.appendChild(p)}),oe!==null){const r=document.createElement("div");r.className=`pos-feedback ${C?"is-ok":"is-err"}`;const f=e?o.feedbackDa||o.feedbackPl||"":o.feedbackPl||o.feedbackDa||"";r.innerHTML=`<div>${M(f)}</div>`,D.appendChild(r);const b=he>=m.length-1,p=document.createElement("button");p.type="button",p.className="pos-btn-primary",p.innerHTML=`<span>${b?e?"Se resultat":"Zobacz wynik":e?"Næste":"Następne"}</span>${V}`,p.onclick=()=>{b?Me=!0:(he++,oe=null),h()},D.appendChild(p)}y.appendChild(s)}}if(I==="baneC"){const m=Array.isArray(_.baneC)?_.baneC:[];if(Ae){const o=document.createElement("div");o.className="pos-complete-card",o.style.marginTop="0",o.innerHTML=`
                    <h3 class="pos-complete-title">${me}<span>${e?`Alle WSJP-missioner klaret · ${Te} / ${m.length} rigtige`:`Wszystkie misje WSJP ukończone · ${Te} / ${m.length} poprawnych`}</span></h3>
                    <p class="pos-complete-text">${e?"Du er nu fortrolig med at slå polske kerneverber op i WSJP og se forbindelsen mellem grundbetydning og faste vendinger.":"Potrafisz już wyszukiwać czasowniki w WSJP i rozpoznawać związek między znaczeniem dosłownym a frazeologizmami."}</p>
                    <div class="pos-complete-actions" id="pos-bc-comp-actions"></div>
                `;const C=o.querySelector("#pos-bc-comp-actions"),u=document.createElement("button");u.type="button",u.className="pos-btn-ghost",u.textContent=e?"Prøv missionerne igen":"Powtórz misje",u.onclick=()=>{ye=0,re=null,Te=0,Ae=!1,h()},C.appendChild(u);const n=document.createElement("button");n.type="button",n.className="pos-btn-primary",n.innerHTML=`${We}<span>${e?`Udforsk alle ${v} ord`:`Odkrywaj wszystkie ${v} słów`}</span>`,n.onclick=()=>{I="udforsk",h()},C.appendChild(n),y.appendChild(o)}else if(m[ye]){const o=m[ye],C=re===o.correct,u=o.wsjpUrl||`https://wsjp.pl/szukaj/podstawowe/wyniki?szukaj=${encodeURIComponent(o.ord||"")}`,n=e?o.missionDa||o.mission||o.missionPl||"":o.missionPl||o.mission||o.missionDa||"",k=e?o.valgDa||o.valg||o.valgPl||[]:o.valgPl||o.valg||o.valgDa||[],l=document.createElement("div");l.className="pos-quiz-box",l.style.marginTop="0",l.style.paddingTop="0.2rem",l.style.borderTop="none",l.innerHTML=`
                    <div class="pos-quiz-head">
                        <span class="pos-quiz-tag">${e?"Ordbogs-detektiv · WSJP-mission":"Detektyw słownikowy · Misja WSJP"}</span>
                        <span class="pos-quiz-count">${ye+1} / ${m.length}</span>
                    </div>
                    <div style="display:flex; align-items:flex-start; justify-content:space-between; flex-wrap:wrap; gap:0.75rem; margin-bottom:0.9rem;">
                        <p class="pos-quiz-prompt" style="margin:0; flex:1; min-width:220px; font-size:0.98rem; color:#f1f5f9;">${M(n)}</p>
                        <a class="pos-ob-wsjp-btn" href="${d(u)}" target="_blank" rel="noopener noreferrer">
                            ${qe}<span>${e?`Slå «${o.ord}» op i WSJP`:`Sprawdź «${o.ord}» w WSJP`}</span>
                        </a>
                    </div>
                    <div class="pos-ob-bridge-list" id="pos-bc-opts"></div>
                    <div id="pos-bc-fb"></div>
                `;const s=l.querySelector("#pos-bc-opts"),j=l.querySelector("#pos-bc-fb");if(k.forEach((D,t)=>{const r=document.createElement("button");r.type="button",r.className="pos-ob-bridge-btn",r.innerHTML=`<span style="font-size:0.92rem; font-weight:700;">${d(D)}</span>`,re!==null&&(r.disabled=!0,t===o.correct?r.classList.add("is-correct"):t===re&&r.classList.add("is-wrong")),r.onclick=()=>{re===null&&(re=t,re===o.correct&&Te++,h())},s.appendChild(r)}),re!==null){const D=document.createElement("div");D.className=`pos-feedback ${C?"is-ok":"is-err"}`;const t=e?o.feedbackDa||o.feedbackPl||"":o.feedbackPl||o.feedbackDa||"";D.innerHTML=`<div>${M(t)}</div>`,j.appendChild(D);const r=ye>=m.length-1,f=document.createElement("button");f.type="button",f.className="pos-btn-primary",f.innerHTML=`<span>${r?e?"Se resultat":"Zobacz wynik":e?"Næste mission":"Następna misja"}</span>${V}`,f.onclick=()=>{r?Ae=!0:(ye++,re=null),h()},j.appendChild(f)}y.appendChild(l)}}A.appendChild(y)}h()}export{zo as renderPolskOrdSansningView};
