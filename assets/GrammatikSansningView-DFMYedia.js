import{b as he}from"./index-CQX9KAn1.js";import{h as ue,g as ie}from"./translations-bundle-D79NwlJG.js";import{D as ye,E as Q,I as oe}from"./app-data-6CA9loOM.js";const e={bg:"#0f151d",card:"#17202b",cardDim:"#131b25",border:"#263344",petrolLight:"#7ec4ce",amber:"#fbbf24",green:"#4ade80",red:"#f87171",sky:"#38bdf8",purple:"#c4b5fd",text:"#f1f5f9",sub:"#94a3b8"},we="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";function f(k,t="Kognitivt grammatikdiagram"){return`<svg viewBox="0 0 460 148" width="100%" height="148" role="img" aria-label="${t}" style="display:block;width:100%;height:auto;font-family:${we};">
  <rect x="0.5" y="0.5" width="459" height="147" rx="12" fill="${e.bg}" stroke="${e.border}" stroke-width="1"/>
  ${k}
</svg>`}function w(k,t,a){const m=a===k.key,r=a===t.key;return`
  <g opacity="${m?"1":"0.32"}">
    <rect x="16" y="16" width="206" height="116" rx="11" fill="${m?e.card:e.cardDim}" stroke="${m?k.color:e.border}" stroke-width="${m?"2.2":"1.2"}"/>
    ${m?`<rect x="34" y="16" width="170" height="3.5" rx="1.75" fill="${k.color}"/>`:""}
    ${k.art}
    <text x="119" y="118" text-anchor="middle" fill="${m?e.text:e.sub}" font-size="13" font-weight="800">${k.label}</text>
  </g>
  <g opacity="${r?"1":"0.32"}">
    <rect x="238" y="16" width="206" height="116" rx="11" fill="${r?e.card:e.cardDim}" stroke="${r?t.color:e.border}" stroke-width="${r?"2.2":"1.2"}"/>
    ${r?`<rect x="256" y="16" width="170" height="3.5" rx="1.75" fill="${t.color}"/>`:""}
    ${t.art}
    <text x="341" y="118" text-anchor="middle" fill="${r?e.text:e.sub}" font-size="13" font-weight="800">${t.label}</text>
  </g>`}function xe(k,t){switch(k){case"mass_unit":return f(w({key:"mass",label:"kaffe (stof)",color:e.sky,art:`<path d="M 52 56 Q 74 44 96 56 T 140 56 T 186 56" fill="none" stroke="${e.sky}" stroke-width="3" stroke-linecap="round"/>
                          <path d="M 52 72 Q 74 60 96 72 T 140 72 T 186 72" fill="none" stroke="${e.sky}" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>
                          <path d="M 52 88 Q 74 76 96 88 T 140 88 T 186 88" fill="none" stroke="${e.sky}" stroke-width="2" stroke-linecap="round" opacity="0.45"/>`},{key:"unit",label:"en kop (1 ting)",color:e.amber,art:`<rect x="314" y="42" width="46" height="48" rx="8" fill="rgba(251,191,36,0.14)" stroke="${e.amber}" stroke-width="2.4"/>
                          <path d="M 360 52 C 376 52 376 76 360 76" fill="none" stroke="${e.amber}" stroke-width="2.4"/>
                          <line x1="306" y1="94" x2="374" y2="94" stroke="${e.amber}" stroke-width="2" opacity="0.6"/>`},t||"mass"),"Stof eller tællelig ting");case"amount":return f(w({key:"meget",label:"meget (masse)",color:e.sky,art:`<rect x="78" y="38" width="82" height="54" rx="8" fill="rgba(56,189,248,0.1)" stroke="${e.border}" stroke-width="1.6"/>
                          <rect x="82" y="54" width="74" height="34" rx="5" fill="rgba(56,189,248,0.38)" stroke="${e.sky}" stroke-width="2"/>
                          <path d="M 84 54 Q 102 48 119 54 T 154 54" fill="none" stroke="${e.sky}" stroke-width="2"/>`},{key:"mange",label:"mange (antal)",color:e.amber,art:`<circle cx="296" cy="54" r="10" fill="rgba(251,191,36,0.2)" stroke="${e.amber}" stroke-width="2"/>
                          <circle cx="326" cy="54" r="10" fill="rgba(251,191,36,0.2)" stroke="${e.amber}" stroke-width="2"/>
                          <circle cx="356" cy="54" r="10" fill="rgba(251,191,36,0.2)" stroke="${e.amber}" stroke-width="2"/>
                          <circle cx="386" cy="54" r="10" fill="rgba(251,191,36,0.2)" stroke="${e.amber}" stroke-width="2"/>
                          <circle cx="311" cy="80" r="10" fill="rgba(251,191,36,0.2)" stroke="${e.amber}" stroke-width="2"/>
                          <circle cx="341" cy="80" r="10" fill="rgba(251,191,36,0.2)" stroke="${e.amber}" stroke-width="2"/>
                          <circle cx="371" cy="80" r="10" fill="rgba(251,191,36,0.2)" stroke="${e.amber}" stroke-width="2"/>`},t||"meget"),"Meget eller mange");case"new_known":return f(w({key:"new",label:"en kop (ny)",color:e.sky,art:`<circle cx="76" cy="64" r="13" fill="none" stroke="${e.sub}" stroke-width="1.6" stroke-dasharray="3 3"/>
                          <circle cx="119" cy="64" r="13" fill="rgba(56,189,248,0.18)" stroke="${e.sky}" stroke-width="2.2"/>
                          <circle cx="162" cy="64" r="13" fill="none" stroke="${e.sub}" stroke-width="1.6" stroke-dasharray="3 3"/>`},{key:"known",label:"koppen (kendt)",color:e.amber,art:`<polygon points="341,26 306,86 376,86" fill="rgba(251,191,36,0.12)"/>
                          <circle cx="341" cy="68" r="16" fill="rgba(251,191,36,0.28)" stroke="${e.amber}" stroke-width="2.5"/>
                          <circle cx="341" cy="68" r="5" fill="${e.amber}"/>`},t||"new"),"Nyt eller kendt");case"adj_frame":return f(w({key:"bare",label:"huset",color:e.sky,art:`<polygon points="119,38 86,62 152,62" fill="none" stroke="${e.sky}" stroke-width="2.2"/>
                          <rect x="94" y="62" width="50" height="32" rx="3" fill="rgba(56,189,248,0.16)" stroke="${e.sky}" stroke-width="2.2"/>`},{key:"adj",label:"det røde hus",color:e.red,art:`<rect x="266" y="42" width="44" height="44" rx="8" fill="rgba(251,191,36,0.15)" stroke="${e.amber}" stroke-width="2"/>
                          <text x="288" y="69" text-anchor="middle" fill="${e.amber}" font-size="12" font-weight="800">det</text>
                          <polygon points="366,38 334,62 398,62" fill="rgba(248,113,113,0.22)" stroke="${e.red}" stroke-width="2.2"/>
                          <rect x="342" y="62" width="48" height="32" rx="3" fill="rgba(248,113,113,0.28)" stroke="${e.red}" stroke-width="2.2"/>`},t||"bare"),"Huset eller det røde hus");case"action_thing":return f(w({key:"verb",label:"at træne (handling)",color:e.green,art:`<path d="M 56 66 L 166 66" stroke="${e.green}" stroke-width="3.2" stroke-linecap="round"/>
                          <polyline points="154,54 170,66 154,78" fill="none" stroke="${e.green}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
                          <circle cx="78" cy="66" r="5" fill="${e.green}"/>`},{key:"noun",label:"en træning (ting)",color:e.amber,art:`<rect x="292" y="44" width="98" height="46" rx="10" fill="rgba(251,191,36,0.16)" stroke="${e.amber}" stroke-width="2.4"/>
                          <circle cx="341" cy="67" r="10" fill="${e.amber}" opacity="0.85"/>`},t||"verb"),"Handling eller ting");case"compound_word":return f(w({key:"one",label:"ét ord (1 ting · 1 tryk)",color:e.amber,art:`<rect x="54" y="44" width="130" height="46" rx="10" fill="rgba(251,191,36,0.18)" stroke="${e.amber}" stroke-width="2.5"/>
                          <circle cx="96" cy="67" r="9" fill="${e.amber}"/>
                          <circle cx="142" cy="67" r="6" fill="${e.amber}" opacity="0.65"/>
                          <line x1="105" y1="67" x2="136" y2="67" stroke="${e.amber}" stroke-width="2.4"/>`},{key:"two",label:"to ord (2 tryk)",color:e.sky,art:`<rect x="268" y="44" width="60" height="46" rx="9" fill="rgba(56,189,248,0.16)" stroke="${e.sky}" stroke-width="2.2"/>
                          <rect x="354" y="44" width="60" height="46" rx="9" fill="rgba(56,189,248,0.16)" stroke="${e.sky}" stroke-width="2.2"/>
                          <circle cx="298" cy="67" r="7" fill="${e.sky}"/>
                          <circle cx="384" cy="67" r="7" fill="${e.sky}"/>`},t||"one"),"Ét eller to ord");case"nogen_nogle":return f(w({key:"nogen",label:"nogen (åben søgning)",color:e.sky,art:`<circle cx="119" cy="64" r="22" fill="rgba(56,189,248,0.1)" stroke="${e.sky}" stroke-width="2.2" stroke-dasharray="5 4"/>
                          <text x="119" y="72" text-anchor="middle" fill="${e.sky}" font-size="20" font-weight="800">?</text>`},{key:"nogle",label:"nogle (et par stykker)",color:e.green,art:`<circle cx="308" cy="66" r="10" fill="rgba(74,222,128,0.28)" stroke="${e.green}" stroke-width="2.2"/>
                          <circle cx="341" cy="54" r="10" fill="rgba(74,222,128,0.28)" stroke="${e.green}" stroke-width="2.2"/>
                          <circle cx="374" cy="66" r="10" fill="rgba(74,222,128,0.28)" stroke="${e.green}" stroke-width="2.2"/>`},t||"nogen"),"Nogen eller nogle");case"ad_af":return f(w({key:"ad",label:"ad (gennem / langs)",color:e.green,art:`<line x1="119" y1="34" x2="119" y2="50" stroke="${e.sub}" stroke-width="3" stroke-linecap="round"/>
                          <line x1="119" y1="80" x2="119" y2="96" stroke="${e.sub}" stroke-width="3" stroke-linecap="round"/>
                          <path d="M 56 65 L 176 65" stroke="${e.green}" stroke-width="3.2" stroke-linecap="round"/>
                          <polyline points="164,54 179,65 164,76" fill="none" stroke="${e.green}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`},{key:"af",label:"af (væk fra / kilde)",color:e.amber,art:`<rect x="274" y="44" width="38" height="44" rx="7" fill="rgba(251,191,36,0.22)" stroke="${e.amber}" stroke-width="2.2"/>
                          <path d="M 318 66 L 392 66" stroke="${e.amber}" stroke-width="3.2" stroke-linecap="round"/>
                          <polyline points="380,55 395,66 380,77" fill="none" stroke="${e.amber}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`},t||"ad"),"Ad eller af");case"da_naar":return f(w({key:"da",label:"da (1 gang i fortiden)",color:e.amber,art:`<line x1="48" y1="70" x2="190" y2="70" stroke="${e.border}" stroke-width="2.2"/>
                          <circle cx="96" cy="70" r="12" fill="rgba(251,191,36,0.3)" stroke="${e.amber}" stroke-width="2.5"/>
                          <line x1="154" y1="50" x2="154" y2="90" stroke="${e.sub}" stroke-width="2" stroke-dasharray="3 3"/>`},{key:"naar",label:"når (vane / fremtid)",color:e.sky,art:`<path d="M 268 70 Q 288 46 308 70 T 348 70 T 388 70 T 414 70" fill="none" stroke="${e.sky}" stroke-width="3" stroke-linecap="round"/>
                          <circle cx="288" cy="58" r="4" fill="${e.sky}"/>
                          <circle cx="328" cy="58" r="4" fill="${e.sky}"/>
                          <circle cx="368" cy="58" r="4" fill="${e.sky}"/>`},t||"da"),"Da eller når");case"nutids_r":return f(w({key:"nutid",label:"kører (-r = motor tændt)",color:e.green,art:`<circle cx="119" cy="64" r="20" fill="rgba(74,222,128,0.2)" stroke="${e.green}" stroke-width="2.5"/>
                          <polygon points="113,54 131,64 113,74" fill="${e.green}"/>
                          <text x="156" y="70" fill="${e.green}" font-size="18" font-weight="900">-r</text>`},{key:"inf",label:"at / vil køre (ren idé)",color:e.sky,art:`<circle cx="341" cy="64" r="20" fill="rgba(56,189,248,0.1)" stroke="${e.sky}" stroke-width="2.2" stroke-dasharray="5 4"/>
                          <circle cx="341" cy="64" r="6" fill="${e.sky}" opacity="0.75"/>`},t||"nutid"),"Nutids-r eller navneform");case"foer_inden":return f(w({key:"foer",label:"før (rækkefølge A → B)",color:e.sky,art:`<line x1="48" y1="66" x2="190" y2="66" stroke="${e.border}" stroke-width="2.2"/>
                          <circle cx="88" cy="66" r="11" fill="rgba(56,189,248,0.3)" stroke="${e.sky}" stroke-width="2.4"/>
                          <text x="88" y="70" text-anchor="middle" fill="${e.text}" font-size="11" font-weight="800">A</text>
                          <circle cx="152" cy="66" r="11" fill="${e.card}" stroke="${e.sub}" stroke-width="2"/>
                          <text x="152" y="70" text-anchor="middle" fill="${e.sub}" font-size="11" font-weight="800">B</text>`},{key:"inden",label:"inden (deadline-ramme)",color:e.amber,art:`<rect x="272" y="42" width="114" height="48" rx="8" fill="rgba(251,191,36,0.12)" stroke="${e.amber}" stroke-width="1.8" stroke-dasharray="4 3"/>
                          <line x1="386" y1="34" x2="386" y2="96" stroke="${e.red}" stroke-width="3.2" stroke-linecap="round"/>
                          <path d="M 288 66 L 368 66" stroke="${e.amber}" stroke-width="3" stroke-linecap="round"/>
                          <polyline points="358,57 371,66 358,75" fill="none" stroke="${e.amber}" stroke-width="2.6" stroke-linecap="round"/>`},t||"foer"),"Før eller inden");case"state_change":return f(w({key:"er",label:"er (tilstand)",color:e.sky,art:`<line x1="48" y1="68" x2="190" y2="68" stroke="${e.sky}" stroke-width="3" stroke-linecap="round"/>
                          <circle cx="119" cy="68" r="11" fill="rgba(56,189,248,0.28)" stroke="${e.sky}" stroke-width="2.4"/>`},{key:"bliver",label:"bliver (skift)",color:e.amber,art:`<circle cx="286" cy="82" r="9" fill="rgba(56,189,248,0.2)" stroke="${e.sky}" stroke-width="2"/>
                          <path d="M 300 78 Q 338 72 374 48" fill="none" stroke="${e.amber}" stroke-width="3" stroke-linecap="round"/>
                          <polyline points="362,46 376,47 371,60" fill="none" stroke="${e.amber}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
                          <circle cx="390" cy="44" r="11" fill="rgba(251,191,36,0.3)" stroke="${e.amber}" stroke-width="2.4"/>`},t||"er"),"Er eller bliver");case"rest_place":return f(w({key:"ligger",label:"ligger (i ro)",color:e.sky,art:`<line x1="54" y1="84" x2="184" y2="84" stroke="${e.sub}" stroke-width="2.5" stroke-linecap="round"/>
                          <rect x="88" y="66" width="62" height="14" rx="4" fill="rgba(56,189,248,0.28)" stroke="${e.sky}" stroke-width="2.2"/>`},{key:"laegger",label:"lægger (bevægelse)",color:e.amber,art:`<line x1="276" y1="84" x2="406" y2="84" stroke="${e.sub}" stroke-width="2.5" stroke-linecap="round"/>
                          <rect x="310" y="34" width="54" height="12" rx="4" fill="rgba(251,191,36,0.22)" stroke="${e.amber}" stroke-width="2" stroke-dasharray="3 2"/>
                          <path d="M 337 50 L 337 74" stroke="${e.amber}" stroke-width="3" stroke-linecap="round"/>
                          <polyline points="328,66 337,77 346,66" fill="none" stroke="${e.amber}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`},t||"ligger"),"Ligger eller lægger");case"ongoing_start":return f(w({key:"ongoing",label:"sidder og … (i gang)",color:e.sky,art:`<path d="M 52 66 Q 70 54 88 66 T 124 66 T 160 66 T 188 66" fill="none" stroke="${e.sky}" stroke-width="3.2" stroke-linecap="round"/>
                          <circle cx="119" cy="66" r="6" fill="${e.sky}"/>`},{key:"start",label:"sætter sig (start)",color:e.amber,art:`<circle cx="294" cy="46" r="8" fill="none" stroke="${e.amber}" stroke-width="2" stroke-dasharray="3 2"/>
                          <path d="M 304 52 Q 332 54 344 76" fill="none" stroke="${e.amber}" stroke-width="3" stroke-linecap="round"/>
                          <polyline points="334,74 345,79 348,66" fill="none" stroke="${e.amber}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
                          <line x1="330" y1="86" x2="386" y2="86" stroke="${e.amber}" stroke-width="3" stroke-linecap="round"/>`},t||"ongoing"),"I gang eller start");case"threshold":return f(w({key:"static",label:"hjemme (-e = ro)",color:e.sky,art:`<rect x="74" y="40" width="90" height="52" rx="8" fill="rgba(56,189,248,0.12)" stroke="${e.sky}" stroke-width="2.2"/>
                          <circle cx="119" cy="66" r="10" fill="${e.sky}"/>`},{key:"motion",label:"hjem (bevægelse)",color:e.amber,art:`<line x1="340" y1="36" x2="340" y2="94" stroke="${e.amber}" stroke-width="2.6" stroke-dasharray="5 4"/>
                          <path d="M 284 65 L 382 65" stroke="${e.amber}" stroke-width="3.2" stroke-linecap="round"/>
                          <polyline points="370,54 385,65 370,76" fill="none" stroke="${e.amber}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`},t||"static"),"Hjemme eller hjem");case"particle_stress":return f(w({key:"op",label:"lukke 'op / skrue 'op",color:e.green,art:`<line x1="119" y1="86" x2="119" y2="44" stroke="${e.green}" stroke-width="3.2" stroke-linecap="round"/>
                          <polyline points="105,56 119,40 133,56" fill="none" stroke="${e.green}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
                          <circle cx="119" cy="40" r="14" fill="none" stroke="${e.green}" stroke-width="1.4" opacity="0.45"/>`},{key:"ned",label:"skrue 'ned / stå 'af",color:e.amber,art:`<line x1="341" y1="42" x2="341" y2="84" stroke="${e.amber}" stroke-width="3.2" stroke-linecap="round"/>
                          <polyline points="327,72 341,88 355,72" fill="none" stroke="${e.amber}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
                          <circle cx="341" cy="88" r="14" fill="none" stroke="${e.amber}" stroke-width="1.4" opacity="0.45"/>`},t||"op"),"Partikelverber og tryk");case"har_er":return f(w({key:"har",label:"har (handling)",color:e.sky,art:`<rect x="74" y="42" width="90" height="48" rx="10" fill="rgba(56,189,248,0.16)" stroke="${e.sky}" stroke-width="2.2"/>
                          <polyline points="104,66 115,77 137,54" fill="none" stroke="${e.sky}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`},{key:"er",label:"er (bevægelse / skift)",color:e.amber,art:`<circle cx="288" cy="66" r="7" fill="none" stroke="${e.sub}" stroke-width="2"/>
                          <path d="M 298 66 L 372 66" stroke="${e.amber}" stroke-width="3.2" stroke-linecap="round"/>
                          <polyline points="362,56 376,66 362,76" fill="none" stroke="${e.amber}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                          <circle cx="392" cy="66" r="10" fill="${e.amber}"/>`},t||"har"),"Har eller er i førnutid");case"prefix_direct":return f(w({key:"prep",label:"arbejde på (afstand)",color:e.sky,art:`<line x1="56" y1="66" x2="112" y2="66" stroke="${e.sky}" stroke-width="2.6" stroke-dasharray="4 4"/>
                          <polyline points="104,58 114,66 104,74" fill="none" stroke="${e.sky}" stroke-width="2.4" stroke-linecap="round"/>
                          <rect x="132" y="48" width="44" height="36" rx="7" fill="none" stroke="${e.sky}" stroke-width="2"/>`},{key:"be",label:"bearbejde (direkte)",color:e.amber,art:`<line x1="274" y1="66" x2="342" y2="66" stroke="${e.amber}" stroke-width="3.4" stroke-linecap="round"/>
                          <polyline points="332,56 346,66 332,76" fill="none" stroke="${e.amber}" stroke-width="3" stroke-linecap="round"/>
                          <rect x="348" y="46" width="48" height="40" rx="8" fill="rgba(251,191,36,0.28)" stroke="${e.amber}" stroke-width="2.4"/>`},t||"prep"),"Afstand eller direkte træffer");case"in_on":return f(w({key:"i",label:"i (inden i)",color:e.sky,art:`<rect x="82" y="40" width="74" height="52" rx="9" fill="rgba(56,189,248,0.12)" stroke="${e.sky}" stroke-width="2.4"/>
                          <circle cx="119" cy="66" r="11" fill="${e.sky}"/>`},{key:"paa",label:"på (oven på)",color:e.amber,art:`<line x1="282" y1="78" x2="400" y2="78" stroke="${e.amber}" stroke-width="3.2" stroke-linecap="round"/>
                          <circle cx="341" cy="62" r="12" fill="${e.amber}"/>`},t||"i"),"I eller på");case"focus_contact":return f(w({key:"direct",label:"direkte greb",color:e.sky,art:`<circle cx="119" cy="66" r="24" fill="rgba(56,189,248,0.22)" stroke="${e.sky}" stroke-width="2.4"/>
                          <circle cx="119" cy="66" r="7" fill="${e.sky}"/>`},{key:"focus",label:"rettet fokus (på / til)",color:e.amber,art:`<circle cx="288" cy="66" r="8" fill="${e.amber}"/>
                          <polygon points="298,66 376,42 376,90" fill="rgba(251,191,36,0.16)"/>
                          <line x1="298" y1="66" x2="372" y2="66" stroke="${e.amber}" stroke-width="2.6" stroke-dasharray="4 3"/>
                          <circle cx="386" cy="66" r="11" fill="none" stroke="${e.amber}" stroke-width="2.4"/>`},t||"direct"),"Direkte greb eller rettet fokus");case"near_far":return f(w({key:"denne",label:"denne (tæt på)",color:e.green,art:`<circle cx="88" cy="66" r="9" fill="${e.sub}"/>
                          <line x1="100" y1="66" x2="128" y2="66" stroke="${e.green}" stroke-width="3"/>
                          <circle cx="144" cy="66" r="13" fill="rgba(74,222,128,0.28)" stroke="${e.green}" stroke-width="2.4"/>`},{key:"den",label:"den (længere væk)",color:e.amber,art:`<circle cx="272" cy="66" r="8" fill="${e.sub}"/>
                          <line x1="286" y1="66" x2="380" y2="66" stroke="${e.amber}" stroke-width="2.2" stroke-dasharray="5 4"/>
                          <circle cx="396" cy="66" r="10" fill="rgba(251,191,36,0.28)" stroke="${e.amber}" stroke-width="2.2"/>`},t||"denne"),"Denne eller den");case"der_det":return f(w({key:"der",label:"der (Pilen · punkt på sted)",color:e.sky,art:`<line x1="62" y1="86" x2="176" y2="86" stroke="${e.border}" stroke-width="2.2" stroke-linecap="round"/>
                          <line x1="119" y1="32" x2="119" y2="56" stroke="${e.sky}" stroke-width="3" stroke-linecap="round"/>
                          <polyline points="110,49 119,59 128,49" fill="none" stroke="${e.sky}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
                          <rect x="103" y="64" width="32" height="20" rx="5" fill="rgba(56,189,248,0.26)" stroke="${e.sky}" stroke-width="2.2"/>`},{key:"det",label:"det (Paraplyen · tilstand)",color:e.amber,art:`<path d="M 296 64 Q 341 28 386 64 Z" fill="rgba(251,191,36,0.22)" stroke="${e.amber}" stroke-width="2.4" stroke-linejoin="round"/>
                          <line x1="341" y1="38" x2="341" y2="46" stroke="${e.amber}" stroke-width="2.2" stroke-linecap="round"/>
                          <path d="M 341 64 L 341 83 Q 341 89 334 89 Q 329 89 329 84" fill="none" stroke="${e.amber}" stroke-width="2.4" stroke-linecap="round"/>`},t||"der"),"Der eller det");case"sin_hans":return f(w({key:"sin",label:"sin (egen)",color:e.green,art:`<circle cx="94" cy="66" r="12" fill="rgba(74,222,128,0.25)" stroke="${e.green}" stroke-width="2.4"/>
                          <path d="M 106 54 C 154 34 154 98 106 78" fill="none" stroke="${e.green}" stroke-width="2.8"/>
                          <polyline points="114,72 104,78 112,86" fill="none" stroke="${e.green}" stroke-width="2.4" stroke-linecap="round"/>`},{key:"hans",label:"hans (en andens)",color:e.amber,art:`<circle cx="288" cy="66" r="11" fill="rgba(56,189,248,0.2)" stroke="${e.sky}" stroke-width="2"/>
                          <line x1="304" y1="66" x2="372" y2="66" stroke="${e.amber}" stroke-width="2.8"/>
                          <polyline points="362,57 375,66 362,75" fill="none" stroke="${e.amber}" stroke-width="2.6" stroke-linecap="round"/>
                          <circle cx="392" cy="66" r="12" fill="rgba(251,191,36,0.28)" stroke="${e.amber}" stroke-width="2.4"/>`},t||"sin"),"Sin eller hans");case"tense_bridge":return f(w({key:"bro",label:"førnutid (bro til nu)",color:e.green,art:`<line x1="48" y1="78" x2="190" y2="78" stroke="${e.border}" stroke-width="2"/>
                          <circle cx="72" cy="78" r="7" fill="${e.green}"/>
                          <path d="M 78 74 Q 124 34 166 74" fill="none" stroke="${e.green}" stroke-width="3"/>
                          <circle cx="170" cy="78" r="9" fill="${e.green}"/>`},{key:"punkt",label:"datid (lukket punkt)",color:e.amber,art:`<line x1="270" y1="78" x2="412" y2="78" stroke="${e.border}" stroke-width="2"/>
                          <circle cx="308" cy="78" r="11" fill="rgba(251,191,36,0.3)" stroke="${e.amber}" stroke-width="2.4"/>
                          <line x1="344" y1="52" x2="344" y2="92" stroke="${e.red}" stroke-width="2.4" stroke-dasharray="4 3"/>
                          <circle cx="388" cy="78" r="7" fill="none" stroke="${e.sub}" stroke-width="2"/>`},t||"bro"),"Førnutid eller datid");case"politeness":return f(w({key:"direkte",label:"kan du … (direkte)",color:e.sky,art:`<line x1="60" y1="66" x2="174" y2="66" stroke="${e.sky}" stroke-width="3.2" stroke-linecap="round"/>
                          <polyline points="162,55 177,66 162,77" fill="none" stroke="${e.sky}" stroke-width="3" stroke-linecap="round"/>`},{key:"hoeflig",label:"kunne du … (blød bue)",color:e.purple,art:`<path d="M 278 76 Q 341 32 400 72" fill="none" stroke="${e.purple}" stroke-width="3" stroke-linecap="round"/>
                          <polyline points="388,73 402,73 396,60" fill="none" stroke="${e.purple}" stroke-width="2.8" stroke-linecap="round"/>`},t||"direkte"),"Direkte eller ekstra høflig");case"real_dream":return f(w({key:"real",label:"hvis jeg har (plan)",color:e.green,art:`<line x1="54" y1="80" x2="184" y2="80" stroke="${e.green}" stroke-width="3.2" stroke-linecap="round"/>
                          <circle cx="119" cy="64" r="12" fill="rgba(74,222,128,0.28)" stroke="${e.green}" stroke-width="2.4"/>`},{key:"dream",label:"hvis jeg havde (drøm)",color:e.purple,art:`<line x1="276" y1="88" x2="406" y2="88" stroke="${e.border}" stroke-width="2" stroke-dasharray="4 4"/>
                          <path d="M 304 64 C 304 50 322 44 334 50 C 344 40 368 44 370 58 C 382 60 382 74 368 74 L 310 74 C 298 74 296 64 304 64 Z" fill="rgba(196,181,253,0.18)" stroke="${e.purple}" stroke-width="2.2"/>`},t||"real"),"Virkelighed eller drøm");case"taste_guess":return f(w({key:"synes",label:"synes (oplevet mening)",color:e.green,art:`<circle cx="119" cy="64" r="18" fill="rgba(74,222,128,0.2)" stroke="${e.green}" stroke-width="2.4"/>
                          <path d="M 109 64 Q 119 75 129 64" fill="none" stroke="${e.green}" stroke-width="2.6" stroke-linecap="round"/>`},{key:"tror",label:"tror (gæt i hovedet)",color:e.amber,art:`<circle cx="341" cy="64" r="20" fill="rgba(251,191,36,0.12)" stroke="${e.amber}" stroke-width="2.2" stroke-dasharray="5 4"/>
                          <text x="341" y="72" text-anchor="middle" fill="${e.amber}" font-size="22" font-weight="800">?</text>`},t||"synes"),"Synes eller tror");case"modal_force":{const a=t||"skal",m=[{k:"skal",lbl:"skal",sub:"pligt",x:16,col:e.red,art:`<line x1="36" y1="64" x2="88" y2="64" stroke="${e.red}" stroke-width="3"/><polyline points="78,55 90,64 78,73" fill="none" stroke="${e.red}" stroke-width="2.6"/>`},{k:"vil",lbl:"vil",sub:"ønske",x:126,col:e.amber,art:`<circle cx="177" cy="64" r="12" fill="rgba(251,191,36,0.25)" stroke="${e.amber}" stroke-width="2.4"/><circle cx="177" cy="64" r="4" fill="${e.amber}"/>`},{k:"maa",lbl:"må",sub:"lov",x:236,col:e.green,art:`<rect x="262" y="48" width="50" height="32" rx="6" fill="none" stroke="${e.green}" stroke-width="2.2" stroke-dasharray="6 3"/><polyline points="278,64 285,71 299,57" fill="none" stroke="${e.green}" stroke-width="2.6"/>`},{k:"kan",lbl:"kan",sub:"evne",x:346,col:e.sky,art:`<polygon points="397,46 384,66 396,66 392,84 410,61 398,61" fill="rgba(56,189,248,0.3)" stroke="${e.sky}" stroke-width="2"/>`}];return f(m.map(r=>{const o=r.k===a;return`<g opacity="${o?"1":"0.32"}">
                    <rect x="${r.x}" y="16" width="98" height="116" rx="10" fill="${o?e.card:e.cardDim}" stroke="${o?r.col:e.border}" stroke-width="${o?"2.2":"1.2"}"/>
                    ${o?`<rect x="${r.x+12}" y="16" width="74" height="3.5" rx="1.75" fill="${r.col}"/>`:""}
                    ${r.art}
                    <text x="${r.x+49}" y="106" text-anchor="middle" fill="${o?e.text:e.sub}" font-size="13" font-weight="800">${r.lbl}</text>
                    <text x="${r.x+49}" y="122" text-anchor="middle" fill="${e.sub}" font-size="10">${r.sub}</text>
                </g>`}).join(""),"Skal, vil, må og kan")}case"certainty_scale":{const a=t||"sikkert",m=a==="sikkert"?88:a==="formentlig"?230:372,r=a==="sikkert"?e.green:a==="formentlig"?e.amber:e.sky;return f(`
                <line x1="64" y1="68" x2="396" y2="68" stroke="${e.border}" stroke-width="6" stroke-linecap="round"/>
                <line x1="64" y1="68" x2="${m}" y2="68" stroke="${r}" stroke-width="6" stroke-linecap="round"/>
                <circle cx="88" cy="68" r="${a==="sikkert"?14:8}" fill="${a==="sikkert"?e.green:e.card}" stroke="${e.green}" stroke-width="2.4"/>
                <circle cx="230" cy="68" r="${a==="formentlig"?14:8}" fill="${a==="formentlig"?e.amber:e.card}" stroke="${e.amber}" stroke-width="2.4"/>
                <circle cx="372" cy="68" r="${a==="maaske"?14:8}" fill="${a==="maaske"?e.sky:e.card}" stroke="${e.sky}" stroke-width="2.4"/>
                <text x="88" y="108" text-anchor="middle" fill="${a==="sikkert"?e.text:e.sub}" font-size="12.5" font-weight="800">sikkert (fast)</text>
                <text x="230" y="108" text-anchor="middle" fill="${a==="formentlig"?e.text:e.sub}" font-size="12.5" font-weight="800">formentlig</text>
                <text x="372" y="108" text-anchor="middle" fill="${a==="maaske"?e.text:e.sub}" font-size="12.5" font-weight="800">måske (åben)</text>
            `,"Sikkerhedsskala")}case"particles":{const a=t||"jo",m=[{k:"jo",lbl:"jo",sub:"ved vi",x:16,col:e.green},{k:"nok",lbl:"nok",sub:"ro på",x:126,col:e.amber},{k:"vel",lbl:"vel",sub:"enig?",x:236,col:e.sky},{k:"vist",lbl:"vist",sub:"usikkert",x:346,col:e.purple}];return f(m.map(r=>{const o=r.k===a;return`<g opacity="${o?"1":"0.32"}">
                    <rect x="${r.x}" y="20" width="98" height="108" rx="10" fill="${o?e.card:e.cardDim}" stroke="${o?r.col:e.border}" stroke-width="${o?"2.2":"1.2"}"/>
                    ${o?`<rect x="${r.x+12}" y="20" width="74" height="3.5" rx="1.75" fill="${r.col}"/>`:""}
                    <circle cx="${r.x+49}" cy="58" r="14" fill="none" stroke="${r.col}" stroke-width="2.2"/>
                    <text x="${r.x+49}" y="63" text-anchor="middle" fill="${r.col}" font-size="13" font-weight="800">${r.lbl}</text>
                    <text x="${r.x+49}" y="106" text-anchor="middle" fill="${o?e.text:e.sub}" font-size="11.5" font-weight="700">${r.sub}</text>
                </g>`}).join(""),"Småord: jo, nok, vel og vist")}case"v2_anchor":{const a=t==="inv",m=a?"I dag":"Jeg",r=a?"jeg":"i dag";return f(`
                <rect x="20" y="34" width="122" height="72" rx="10" fill="${e.card}" stroke="${e.petrolLight}" stroke-width="2"/>
                <text x="81" y="56" text-anchor="middle" fill="${e.petrolLight}" font-size="10" font-weight="800">PLADS 1</text>
                <text x="81" y="84" text-anchor="middle" fill="${e.text}" font-size="16" font-weight="800">${m}</text>

                <rect x="160" y="26" width="140" height="88" rx="10" fill="rgba(248,113,113,0.14)" stroke="${e.red}" stroke-width="2.4"/>
                <text x="230" y="48" text-anchor="middle" fill="${e.red}" font-size="10" font-weight="800">PLADS 2 · ANKER</text>
                <text x="230" y="82" text-anchor="middle" fill="${e.text}" font-size="18" font-weight="900">cykler</text>

                <rect x="318" y="34" width="122" height="72" rx="10" fill="${e.card}" stroke="${a?e.green:e.border}" stroke-width="${a?"2":"1.4"}"/>
                <text x="379" y="56" text-anchor="middle" fill="${a?e.green:e.sub}" font-size="10" font-weight="800">PLADS 3</text>
                <text x="379" y="84" text-anchor="middle" fill="${e.text}" font-size="16" font-weight="800">${r}</text>
            `,"Verbet på plads 2")}case"cause_effect":return f(w({key:"derfor",label:"derfor → følge",color:e.green,art:`<rect x="40" y="52" width="46" height="28" rx="6" fill="rgba(56,189,248,0.18)" stroke="${e.sky}" stroke-width="1.8"/>
                          <line x1="94" y1="66" x2="144" y2="66" stroke="${e.green}" stroke-width="3"/>
                          <polyline points="134,57 146,66 134,75" fill="none" stroke="${e.green}" stroke-width="2.8"/>
                          <rect x="152" y="52" width="46" height="28" rx="6" fill="rgba(74,222,128,0.24)" stroke="${e.green}" stroke-width="2.2"/>`},{key:"fordi",label:"fordi ← grund",color:e.amber,art:`<rect x="262" y="52" width="46" height="28" rx="6" fill="rgba(251,191,36,0.24)" stroke="${e.amber}" stroke-width="2.2"/>
                          <line x1="366" y1="66" x2="316" y2="66" stroke="${e.amber}" stroke-width="3"/>
                          <polyline points="326,57 314,66 326,75" fill="none" stroke="${e.amber}" stroke-width="2.8"/>
                          <rect x="374" y="52" width="46" height="28" rx="6" fill="rgba(56,189,248,0.18)" stroke="${e.sky}" stroke-width="1.8"/>`},t||"derfor"),"Derfor eller fordi");case"wall_breakthrough":return f(w({key:"men",label:"men (muren)",color:e.red,art:`<line x1="52" y1="66" x2="122" y2="66" stroke="${e.sky}" stroke-width="3"/>
                          <polyline points="112,58 124,66 112,74" fill="none" stroke="${e.sky}" stroke-width="2.6"/>
                          <rect x="134" y="38" width="14" height="56" rx="3" fill="${e.red}"/>`},{key:"selvom",label:"selvom … alligevel",color:e.green,art:`<rect x="334" y="48" width="12" height="44" rx="3" fill="${e.red}" opacity="0.5"/>
                          <path d="M 278 72 Q 340 24 398 70" fill="none" stroke="${e.green}" stroke-width="3.2" stroke-linecap="round"/>
                          <polyline points="386,70 400,72 395,58" fill="none" stroke="${e.green}" stroke-width="2.8" stroke-linecap="round"/>`},t||"men"),"Men eller selvom og alligevel");default:return f(w({key:"hvis",label:"hvis … så …",color:e.amber,art:`<polygon points="88,46 112,66 88,86 64,66" fill="rgba(251,191,36,0.2)" stroke="${e.amber}" stroke-width="2.2"/>
                          <line x1="114" y1="66" x2="172" y2="66" stroke="${e.amber}" stroke-width="3"/>
                          <polyline points="162,57 174,66 162,75" fill="none" stroke="${e.amber}" stroke-width="2.8"/>`},{key:"eller",label:"eller (skillevej)",color:e.sky,art:`<line x1="274" y1="66" x2="322" y2="66" stroke="${e.sky}" stroke-width="3"/>
                          <path d="M 322 66 L 388 44" stroke="${e.sky}" stroke-width="2.8" stroke-linecap="round"/>
                          <path d="M 322 66 L 388 88" stroke="${e.amber}" stroke-width="2.8" stroke-linecap="round"/>
                          <circle cx="394" cy="42" r="5" fill="${e.sky}"/>
                          <circle cx="394" cy="90" r="5" fill="${e.amber}"/>`},t||"hvis"),"Hvis eller eller")}}const ne='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',ce='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',ke='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',$e='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>';function se(k){if(typeof window>"u"||!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const t=new SpeechSynthesisUtterance(k);t.lang="da-DK",t.rate=.9,window.speechSynthesis.speak(t)}const K=[{id:"kat_have",shortTitle:"1. Katten i haven",title:"Katten i haven",lines:[{pre:"I morges kiggede Peter ud af vinduet og så ",options:["en kat","katten"],correct:"en kat",post:" i haven.",rule:"Første gang emnet nævnes → ukendt for lytteren → ubestemt form (en kat)."},{pre:"",options:["En kat","Katten"],correct:"Katten",post:" listede forsigtigt rundt mellem buskene.",rule:"Nævnt igen → nu kendt for os begge → bestemt form (Katten)."},{pre:"Pludselig stoppede ",options:["en kat","katten"],correct:"katten",post:" op og fik øje på en mus.",rule:"Stadig den samme kendte kat → bestemt form (katten)."}],fullSentence:"I morges kiggede Peter ud af vinduet og så en kat i haven. Katten listede forsigtigt rundt mellem buskene. Pludselig stoppede katten op og fik øje på en mus."},{id:"ny_cykel",shortTitle:"2. Den nye cykel",title:"Den nye cykel",lines:[{pre:"Sofie har lige købt ",options:["en cykel","cyklen"],correct:"en cykel",post:" for at cykle i skole.",rule:"Nyt emne introduceres → ubestemt form (en cykel)."},{pre:"",options:["En cykel","Cyklen"],correct:"Cyklen",post:" er lysegrøn og har syv gear.",rule:"Genoptaget → kendt emne → bestemt form (Cyklen)."},{pre:"Hver morgen låser hun ",options:["en cykel","cyklen"],correct:"cyklen",post:" op med sin nøgle.",rule:"Den samme kendte cykel → bestemt form (cyklen)."}],fullSentence:"Sofie har lige købt en cykel for at cykle i skole. Cyklen er lysegrøn og har syv gear. Hver morgen låser hun cyklen op med sin nøgle."},{id:"kaffe_cafe",shortTitle:"3. Koppen på caféen",title:"En kop kaffe på caféen",lines:[{pre:"Morten sætter sig ved bordet og bestiller ",options:["en kop","koppen"],correct:"en kop",post:" kaffe.",rule:"Første bestilling → ukendt kop → ubestemt form (en kop)."},{pre:"",options:["En kop","Koppen"],correct:"Koppen",post:" er helt varm, og kaffen dufter dejligt.",rule:"Omtales igen → kendt kop → bestemt form (Koppen)."},{pre:"Han drikker ",options:["en kaffe","kaffen"],correct:"kaffen",post:" langsomt, mens han læser avis.",rule:"Den kendte kaffe foran ham → bestemt form (kaffen)."}],fullSentence:"Morten sætter sig ved bordet og bestiller en kop kaffe. Koppen er helt varm, og kaffen dufter dejligt. Han drikker kaffen langsomt, mens han læser avis."},{id:"hus_skov",shortTitle:"4. Huset ved skoven",title:"Huset ved skoven",lines:[{pre:"På vores gåtur kom vi forbi ",options:["et hus","huset"],correct:"et hus",post:" ude i skoven.",rule:"Nyt syn for første gang → ubestemt form (et hus)."},{pre:"",options:["Et hus","Huset"],correct:"Huset",post:" havde en rød dør og hvide vinduer.",rule:"Kendt hus → bestemt form (Huset)."},{pre:"Rundt om ",options:["et hus","huset"],correct:"huset",post:" voksede der vilde blomster.",rule:"Stadig det samme kendte hus → bestemt form (huset)."}],fullSentence:"På vores gåtur kom vi forbi et hus ude i skoven. Huset havde en rød dør og hvide vinduer. Rundt om huset voksede der vilde blomster."},{id:"brev_postkasse",shortTitle:"5. Brevet i postkassen",title:"Brevet i postkassen",lines:[{pre:"I eftermiddags fandt Lars ",options:["et brev","brevet"],correct:"et brev",post:" i postkassen.",rule:"Nyt brev fundet → ubestemt form (et brev)."},{pre:"Han åbnede forsigtigt ",options:["et brev","brevet"],correct:"brevet",post:" med en lille kniv.",rule:"Kendt brev → bestemt form (brevet)."},{pre:"",options:["Et brev","Brevet"],correct:"Brevet",post:" indeholdt en fin hilsen fra hans ven.",rule:"Kendt brev → bestemt form (Brevet)."}],fullSentence:"I eftermiddags fandt Lars et brev i postkassen. Han åbnede forsigtigt brevet med en lille kniv. Brevet indeholdt en fin hilsen fra hans ven."}],le=[{ubestemt:"en kat",bestemt:"Katten",follow:"er meget legesyg"},{ubestemt:"en hund",bestemt:"Hunden",follow:"logrer med halen"},{ubestemt:"en bil",bestemt:"Bilen",follow:"kører hurtigt"},{ubestemt:"et hus",bestemt:"Huset",follow:"har en stor have"},{ubestemt:"et æble",bestemt:"Æblet",follow:"smager rigtig sødt"},{ubestemt:"en cykel",bestemt:"Cyklen",follow:"står låst foran døren"}],ae=["Jeg har set","Der holder","Vi købte","Han fandt"],F=[{prompt:"Saml tekstflowet: Katten i haven",scrambled:["i haven.","Katten","en kat","Der sidder","er","meget sød."],correct:["Der sidder","en kat","i haven.","Katten","er","meget sød."]},{prompt:"Saml tekstflowet: Den røde bil",scrambled:["Bilen","en bil.","Vi så","er","helt rød."],correct:["Vi så","en bil.","Bilen","er","helt rød."]},{prompt:"Saml tekstflowet: Det lækre æble",scrambled:["Æblet","spiser","Han","et æble.","smager godt."],correct:["Han","spiser","et æble.","Æblet","smager godt."]},{prompt:"Saml tekstflowet: Den hurtige cykel",scrambled:["Cyklen","har lånt","Mette","kører hurtigt.","en cykel."],correct:["Mette","har lånt","en cykel.","Cyklen","kører hurtigt."]}];function pe(){if(document.getElementById("dks-bflow-styles"))return;const k=document.createElement("style");k.id="dks-bflow-styles",k.textContent=`
        .bfw-box {
            background:#0f151d; border:1px solid rgba(126,196,206,0.3);
            border-radius:12px; padding:1.1rem 1.2rem; margin-bottom:1rem;
        }
        .bfw-kicker { font-size:0.74rem; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; color:#7ec4ce; margin-bottom:0.55rem; }
        .bfw-row { display:flex; flex-wrap:wrap; gap:0.42rem; align-items:center; }
        .bfw-line {
            background:#151a21; border:1px solid rgba(203,213,225,0.12);
            border-radius:10px; padding:0.75rem 0.9rem; margin-bottom:0.55rem;
            font-size:0.97rem; color:#f1f5f9; line-height:1.75;
        }
        .bfw-inline-grp { display:inline-flex; gap:0.28rem; vertical-align:baseline; margin:0 0.2rem; }
        .bfw-inline-btn {
            background:#1a212b; color:#e2e8f0; border:1px solid rgba(203,213,225,0.22);
            border-radius:7px; padding:0.18rem 0.58rem; font-size:0.9rem; font-weight:700;
            cursor:pointer; transition:all 0.14s;
        }
        .bfw-inline-btn:hover { border-color:#7ec4ce; color:#ffffff; }
        .bfw-inline-btn.is-ok { background:rgba(74,222,128,0.2); border-color:#4ade80; color:#dcfce7; }
        .bfw-inline-btn.is-bad { background:rgba(248,113,113,0.2); border-color:#f87171; color:#fee2e2; }
        .bfw-rule { font-size:0.83rem; color:#94a3b8; margin-top:0.35rem; line-height:1.45; }
        .bfw-rule.is-ok { color:#86efac; }
        .bfw-rule.is-bad { color:#fca5a5; }
        .bfw-live-card {
            background:#151a21; border:1px solid rgba(126,196,206,0.25);
            border-radius:11px; padding:1rem 1.1rem; margin-top:0.85rem;
        }
        .bfw-live-sent { font-size:1.12rem; font-weight:700; color:#f8fafc; line-height:1.5; margin:0.35rem 0 0.7rem; }
        .bfw-amber { color:#fbbf24; }
        .bfw-green { color:#4ade80; }
        .bfw-tag {
            display:inline-block; padding:0.2rem 0.6rem; border-radius:999px;
            font-size:0.78rem; font-weight:700;
        }
        .bfw-tag.amber { background:rgba(251,191,36,0.14); border:1px solid rgba(251,191,36,0.35); color:#fde68a; }
        .bfw-tag.green { background:rgba(74,222,128,0.14); border:1px solid rgba(74,222,128,0.35); color:#86efac; }
        .bfw-slots {
            display:flex; flex-wrap:wrap; gap:0.42rem; min-height:46px;
            background:#151a21; border:1px dashed rgba(126,196,206,0.35);
            border-radius:10px; padding:0.65rem; margin:0.65rem 0;
        }
        .bfw-slot {
            min-width:44px; padding:0.38rem 0.72rem; border-radius:8px;
            font-size:0.88rem; font-weight:700; text-align:center;
            background:#1a212b; border:1px solid rgba(203,213,225,0.16); color:#64748b;
        }
        .bfw-slot.filled {
            background:#2b6e78; border-color:#3d8b96; color:#f8fafc; cursor:pointer;
        }
        .bfw-word {
            background:#1a212b; color:#f1f5f9; border:1px solid rgba(203,213,225,0.2);
            border-radius:8px; padding:0.42rem 0.82rem; font-size:0.88rem; font-weight:700; cursor:pointer;
        }
        .bfw-word:hover:not(:disabled) { border-color:#7ec4ce; background:#232d3b; }
        .bfw-word:disabled { opacity:0.32; cursor:default; }
    `,document.head.appendChild(k)}function ve(k){pe();let t=0;const a={};function m(){k.innerHTML="";const r=K[t],o=document.createElement("div");o.className="bfw-box",o.innerHTML=`<div class="bfw-kicker">Korte historier · Tekstflow i praksis (${t+1} / ${K.length})</div>`;const D=document.createElement("div");D.className="bfw-row",D.style.marginBottom="0.85rem",K.forEach((s,N)=>{const P=s.lines.every((H,j)=>a[`${s.id}_${j}`]===H.correct),$=document.createElement("button");$.type="button",$.className=`dks-path-btn ${N===t?"is-active":""} ${P?"is-done":""}`,$.innerHTML=`${P?ce:""}<span>${s.shortTitle}</span>`,$.onclick=()=>{t=N,m()},D.appendChild($)}),o.appendChild(D),r.lines.forEach((s,N)=>{const P=`${r.id}_${N}`,$=a[P],H=$===s.correct,j=document.createElement("div");j.className="bfw-line",j.innerHTML=`
                <span>${s.pre}</span><span class="bfw-inline-grp">${s.options.map(y=>{let M="bfw-inline-btn";return $&&(y===$?M+=H?" is-ok":" is-bad":!H&&y===s.correct&&(M+=" is-ok")),`<button type="button" class="${M}" data-opt="${y}">${y}</button>`}).join("")}</span><span>${s.post}</span>
                ${$?`<div class="bfw-rule ${H?"is-ok":"is-bad"}">${H?"Rigtigt: ":"Tjek reglen: "}${s.rule}</div>`:""}
            `,j.querySelectorAll("[data-opt]").forEach(y=>{y.onclick=()=>{a[P]=y.dataset.opt,m()}}),o.appendChild(j)});const v=document.createElement("div");v.className="bfw-row",v.style.marginTop="0.75rem",v.style.justifyContent="space-between";const z=document.createElement("button");if(z.type="button",z.className="dks-btn-ghost",z.innerHTML=`${ne}<span>Lyt til historien</span>`,z.onclick=()=>se(r.fullSentence),v.appendChild(z),t+1<K.length){const s=document.createElement("button");s.type="button",s.className="dks-btn-primary",s.innerHTML=`<span>Næste historie</span>${ke}`,s.onclick=()=>{t+=1,m()},v.appendChild(s)}o.appendChild(v),k.appendChild(o)}m()}function Ce(k){pe();let t="builder",a=ae[0],m=le[0],r=0,o=new Array(F[0].correct.length).fill(null);const D=new Set;function v(s){r=s,o=new Array(F[s].correct.length).fill(null),z()}function z(){k.innerHTML="";const s=document.createElement("div");s.className="bfw-box",s.innerHTML='<div class="bfw-kicker">Prøv selv · Bygger &amp; puslespil</div>';const N=document.createElement("div");N.className="bfw-row",N.style.marginBottom="0.9rem";const P=document.createElement("button");P.type="button",P.className=`dks-path-btn ${t==="builder"?"is-active":""}`,P.textContent="Trin-for-trin bygger",P.onclick=()=>{t="builder",z()};const $=document.createElement("button");if($.type="button",$.className=`dks-path-btn ${t==="puzzle"?"is-active":""}`,$.textContent=`Puslespil (${F.length} opgaver)`,$.onclick=()=>{t="puzzle",z()},N.appendChild(P),N.appendChild($),s.appendChild(N),t==="builder"){const H=document.createElement("div");H.style.marginBottom="0.7rem",H.innerHTML='<div style="font-size:0.84rem;font-weight:700;color:#cbd5e1;margin-bottom:0.4rem;">1. Vælg en start (1. gang → ubestemt):</div>';const j=document.createElement("div");j.className="bfw-row",ae.forEach(E=>{const i=document.createElement("button");i.type="button",i.className=`dks-mode-btn ${E===a?"is-active":""}`,i.style.padding="0.35rem 0.78rem",i.style.fontSize="0.84rem",i.textContent=E,i.onclick=()=>{a=E,z()},j.appendChild(i)}),H.appendChild(j),s.appendChild(H);const y=document.createElement("div");y.innerHTML='<div style="font-size:0.84rem;font-weight:700;color:#cbd5e1;margin-bottom:0.4rem;">2. Vælg et emne:</div>';const M=document.createElement("div");M.className="bfw-row",le.forEach(E=>{const i=document.createElement("button");i.type="button",i.className=`dks-mode-btn ${E.ubestemt===m.ubestemt?"is-active":""}`,i.style.padding="0.35rem 0.78rem",i.style.fontSize="0.84rem",i.textContent=E.ubestemt,i.onclick=()=>{m=E,z()},M.appendChild(i)}),y.appendChild(M),s.appendChild(y);const O=document.createElement("div");O.className="bfw-live-card",O.innerHTML=`
                <div style="font-size:0.74rem;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#94a3b8;">Dit tekstflow i praksis</div>
                <div class="bfw-live-sent">»${a} <span class="bfw-amber">${m.ubestemt}</span>. <span class="bfw-green">${m.bestemt}</span> ${m.follow}.«</div>
                <div class="bfw-row" style="margin-bottom:0.75rem;">
                    <span class="bfw-tag amber">1. gang: ${m.ubestemt} (ukendt)</span>
                    <span style="color:#64748b;">→</span>
                    <span class="bfw-tag green">2. gang: ${m.bestemt} (kendt)</span>
                </div>
            `;const C=document.createElement("button");C.type="button",C.className="dks-btn-ghost",C.innerHTML=`${ne}<span>Hør sætningsparret</span>`,C.onclick=()=>se(`${a} ${m.ubestemt}. ${m.bestemt} ${m.follow}.`),O.appendChild(C),s.appendChild(O)}else{const H=F[r],j=document.createElement("div");j.className="bfw-row",j.style.marginBottom="0.6rem",F.forEach((C,E)=>{const i=D.has(E),B=document.createElement("button");B.type="button",B.className=`dks-path-btn ${E===r?"is-active":""} ${i?"is-done":""}`,B.innerHTML=`${i?ce:""}<span>Opgave ${E+1}</span>`,B.onclick=()=>v(E),j.appendChild(B)}),s.appendChild(j);const y=document.createElement("div");y.style.cssText="font-size:0.95rem;font-weight:700;color:#f8fafc;margin-bottom:0.3rem;",y.textContent=H.prompt,s.appendChild(y);const M=document.createElement("div");M.className="bfw-slots",o.forEach((C,E)=>{const i=document.createElement("button");i.type="button",i.className=`bfw-slot ${C?"filled":""}`,i.textContent=C||`${E+1}`,C?(i.title="Klik for at fjerne",i.onclick=()=>{o[E]=null,z()}):i.disabled=!0,M.appendChild(i)}),s.appendChild(M);const O=document.createElement("div");if(O.className="bfw-row",H.scrambled.forEach(C=>{const E=o.includes(C),i=document.createElement("button");i.type="button",i.className="bfw-word",i.textContent=C,i.disabled=E,i.onclick=()=>{const B=o.indexOf(null);B!==-1&&(o[B]=C,z())},O.appendChild(i)}),s.appendChild(O),!o.includes(null)){const C=o.every((h,I)=>h===H.correct[I]),E=o.join(" ");C&&D.add(r);const i=document.createElement("div");i.className=`dks-fb ${C?"ok":"bad"}`,i.innerHTML=C?`<strong>Rigtigt!</strong> »${E}«`:"<strong>Ikke helt endnu.</strong> Husk rækkefølgen: først ukendt (en/et) → derefter kendt (-en/-et).",s.appendChild(i);const B=document.createElement("div");if(B.className="bfw-row",B.style.marginTop="0.65rem",C){const h=document.createElement("button");h.type="button",h.className="dks-btn-ghost",h.innerHTML=`${ne}<span>Hør udtale</span>`,h.onclick=()=>se(E),B.appendChild(h);const I=document.createElement("button");I.type="button",I.className="dks-btn-primary",I.innerHTML=`<span>${r+1<F.length?"Næste opgave":"Start forfra"}</span>${ke}`,I.onclick=()=>v((r+1)%F.length),B.appendChild(I)}else{const h=document.createElement("button");h.type="button",h.className="dks-btn-ghost",h.innerHTML=`${$e}<span>Prøv igen</span>`,h.onclick=()=>v(r),B.appendChild(h)}s.appendChild(B)}}k.appendChild(s)}z()}const me="dansk_sansning_completed_v2",de='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>',Ee='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',ze='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',Y='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',ee='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>';function be(){try{const k=localStorage.getItem(me);return new Set(k?JSON.parse(k):[])}catch{return new Set}}function Me(k){const t=be();t.add(k);try{localStorage.setItem(me,JSON.stringify([...t]))}catch{}}function U(k){return(k||"").replace(/\*\*(.*?)\*\*/g,"<strong>$1</strong>").replace(/\*(.*?)\*/g,"<em>$1</em>")}function Te(){if(document.getElementById("dansk-sansning-styles"))return;const k=document.createElement("style");k.id="dansk-sansning-styles",k.textContent=`
        .dks-wrap {
            max-width: 1040px;
            margin: 0 auto;
            padding: 1.25rem 1rem 4rem;
            color: #e2e8f0;
            font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }
        .dks-topbar {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.75rem;
            margin-bottom: 1.25rem;
            padding-bottom: 0.85rem;
            border-bottom: 1px solid rgba(203, 213, 225, 0.13);
        }
        .dks-topbar-right {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.5rem;
        }
        .dks-btn-ghost {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            background: #1a212b;
            color: #cbd5e1;
            border: 1px solid rgba(203, 213, 225, 0.16);
            border-radius: 8px;
            padding: 0.48rem 0.88rem;
            font-size: 0.85rem;
            font-weight: 600;
            cursor: pointer;
            transition: background 0.15s, border-color 0.15s, color 0.15s;
        }
        .dks-btn-ghost:hover {
            background: #232d3b;
            border-color: rgba(126, 196, 206, 0.45);
            color: #f8fafc;
        }
        .dks-btn-primary {
            display: inline-flex;
            align-items: center;
            gap: 0.42rem;
            background: #2b6e78;
            color: #f8fafc;
            border: 1px solid #3d8b96;
            border-radius: 8px;
            padding: 0.5rem 0.95rem;
            font-size: 0.86rem;
            font-weight: 700;
            cursor: pointer;
            transition: background 0.15s;
        }
        .dks-btn-primary:hover { background: #35838f; }
        .dks-pill-meta {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            background: rgba(43, 110, 120, 0.2);
            border: 1px solid rgba(126, 196, 206, 0.35);
            color: #7ec4ce;
            border-radius: 999px;
            padding: 0.38rem 0.85rem;
            font-size: 0.8rem;
            font-weight: 700;
        }
        .dks-hero {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 14px;
            padding: 1.35rem 1.5rem;
            margin-bottom: 1.35rem;
        }
        .dks-kicker {
            font-size: 0.74rem;
            font-weight: 700;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            color: #7ec4ce;
            margin-bottom: 0.35rem;
        }
        .dks-hero h1 {
            margin: 0 0 0.4rem;
            font-size: 1.6rem;
            font-weight: 800;
            color: #f8fafc;
            letter-spacing: -0.01em;
        }
        .dks-hero p {
            margin: 0;
            color: #94a3b8;
            font-size: 0.94rem;
            line-height: 1.55;
            max-width: 72ch;
        }

        /* 5-Akvarel Galleri (forside) */
        .dks-wc-gallery {
            display: grid;
            grid-template-columns: repeat(6, minmax(0, 1fr));
            gap: 1.2rem;
        }
        .dks-wc-card {
            grid-column: span 2;
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 16px;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            cursor: pointer;
            transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .dks-wc-card.is-wide { grid-column: span 3; }
        .dks-wc-card:hover {
            transform: translateY(-3px);
            border-color: #3d8b96;
            box-shadow: 0 14px 32px rgba(0, 0, 0, 0.4);
        }
        .dks-wc-media {
            position: relative;
            aspect-ratio: 16 / 9;
            overflow: hidden;
            background: #0f151d;
            border-bottom: 1px solid rgba(203, 213, 225, 0.1);
        }
        .dks-wc-media img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
            transition: transform 0.4s ease;
        }
        .dks-wc-card:hover .dks-wc-media img { transform: scale(1.03); }
        .dks-wc-badge {
            position: absolute;
            top: 0.7rem;
            left: 0.7rem;
            background: rgba(15, 21, 29, 0.86);
            backdrop-filter: blur(6px);
            border: 1px solid rgba(126, 196, 206, 0.4);
            color: #7ec4ce;
            font-size: 0.71rem;
            font-weight: 800;
            letter-spacing: 0.06em;
            text-transform: uppercase;
            padding: 0.24rem 0.62rem;
            border-radius: 999px;
        }
        .dks-wc-prog {
            position: absolute;
            top: 0.7rem;
            right: 0.7rem;
            background: rgba(15, 21, 29, 0.86);
            border: 1px solid rgba(203, 213, 225, 0.22);
            color: #cbd5e1;
            font-size: 0.72rem;
            font-weight: 700;
            padding: 0.22rem 0.56rem;
            border-radius: 999px;
        }
        .dks-wc-prog.is-done {
            border-color: rgba(74, 222, 128, 0.5);
            color: #4ade80;
        }
        .dks-wc-body {
            padding: 1.05rem 1.2rem 1.15rem;
            display: flex;
            flex-direction: column;
            flex: 1;
            gap: 0.5rem;
        }
        .dks-wc-title {
            margin: 0;
            font-size: 1.16rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .dks-wc-teaser {
            margin: 0;
            font-size: 0.88rem;
            color: #94a3b8;
            line-height: 1.5;
        }
        .dks-wc-chips {
            display: flex;
            flex-wrap: wrap;
            gap: 0.35rem;
            margin-top: 0.2rem;
        }
        .dks-wc-chip {
            font-size: 0.74rem;
            font-weight: 600;
            color: #cbd5e1;
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.12);
            padding: 0.18rem 0.54rem;
            border-radius: 6px;
        }
        .dks-wc-foot {
            margin-top: auto;
            padding-top: 0.7rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-top: 1px solid rgba(203, 213, 225, 0.08);
            font-size: 0.82rem;
            font-weight: 700;
            color: #7ec4ce;
        }
        .dks-wc-card:hover .dks-wc-foot { color: #f8fafc; }

        /* Lab / Station visning (PolskGrammatikSansningView-standard) */
        .dks-realm-nav {
            display: flex;
            flex-wrap: wrap;
            gap: 0.4rem;
            margin-bottom: 1rem;
        }
        .dks-realm-tab {
            background: #1a212b;
            color: #94a3b8;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 8px;
            padding: 0.42rem 0.78rem;
            font-size: 0.82rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.15s;
        }
        .dks-realm-tab:hover { border-color: rgba(126, 196, 206, 0.4); color: #e2e8f0; }
        .dks-realm-tab.is-active {
            background: #e2e8f0;
            color: #0f172a;
            border-color: #e2e8f0;
            font-weight: 700;
        }
        .dks-lab-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 14px;
            padding: 1.35rem 1.45rem;
            max-width: 920px;
            margin: 0 auto;
        }
        .dks-visual-path {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.35rem;
            padding-bottom: 0.95rem;
            margin-bottom: 1rem;
            border-bottom: 1px solid rgba(203, 213, 225, 0.1);
        }
        .dks-path-arrow { color: #475569; font-size: 0.8rem; }
        .dks-path-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.3rem;
            background: #1a212b;
            color: #94a3b8;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 999px;
            padding: 0.32rem 0.72rem;
            font-size: 0.78rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.15s;
        }
        .dks-path-btn:hover { color: #e2e8f0; border-color: rgba(126, 196, 206, 0.4); }
        .dks-path-btn.is-active {
            background: #2b6e78;
            border-color: #3d8b96;
            color: #f8fafc;
        }
        .dks-path-btn.is-done:not(.is-active) {
            border-color: rgba(74, 222, 128, 0.45);
            color: #86efac;
        }
        .dks-station-badge {
            display: inline-block;
            font-size: 0.74rem;
            font-weight: 700;
            letter-spacing: 0.06em;
            text-transform: uppercase;
            color: #7ec4ce;
            margin-bottom: 0.25rem;
        }
        .dks-station-title {
            margin: 0 0 0.9rem;
            font-size: 1.32rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .dks-mode-row {
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
            margin-bottom: 0.9rem;
        }
        .dks-mode-btn {
            background: #1a212b;
            color: #cbd5e1;
            border: 1px solid rgba(203, 213, 225, 0.16);
            border-radius: 8px;
            padding: 0.46rem 0.9rem;
            font-size: 0.86rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.15s;
        }
        .dks-mode-btn:hover { border-color: rgba(126, 196, 206, 0.45); }
        .dks-mode-btn.is-active {
            background: #e2e8f0;
            color: #0f172a;
            border-color: #e2e8f0;
        }
        .dks-svg-stage {
            max-width: 560px;
            margin: 0 auto 0.9rem;
        }
        .dks-example-bar {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.75rem;
            background: #0f151d;
            border: 1px solid rgba(203, 213, 225, 0.12);
            border-radius: 10px;
            padding: 0.75rem 1rem;
            margin-bottom: 0.75rem;
        }
        .dks-example-sentence {
            font-size: 1.02rem;
            color: #f8fafc;
            line-height: 1.45;
        }
        .dks-example-sentence strong { color: #fbbf24; }
        .dks-why-box {
            background: rgba(43, 110, 120, 0.14);
            border-left: 3px solid #3d8b96;
            border-radius: 8px;
            padding: 0.75rem 0.95rem;
            font-size: 0.9rem;
            color: #cbd5e1;
            line-height: 1.55;
            margin-bottom: 1rem;
        }

        /* Prøv selv */
        .dks-quiz {
            margin-top: 1.15rem;
            padding-top: 1.1rem;
            border-top: 1px solid rgba(203, 213, 225, 0.11);
        }
        .dks-quiz-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 0.65rem;
        }
        .dks-quiz-kicker {
            font-size: 0.75rem;
            font-weight: 700;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            color: #7ec4ce;
        }
        .dks-quiz-count {
            font-size: 0.8rem;
            font-weight: 700;
            color: #94a3b8;
        }
        .dks-quiz-prompt {
            font-size: 1.05rem;
            font-weight: 600;
            color: #f8fafc;
            margin: 0 0 0.85rem;
            line-height: 1.5;
        }
        .dks-opt-row {
            display: flex;
            flex-wrap: wrap;
            gap: 0.55rem;
        }
        .dks-opt-btn {
            background: #1a212b;
            color: #f1f5f9;
            border: 1px solid rgba(203, 213, 225, 0.18);
            border-radius: 9px;
            padding: 0.58rem 1.05rem;
            font-size: 0.92rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.15s;
        }
        .dks-opt-btn:hover:not(:disabled) {
            border-color: #7ec4ce;
            background: #222c3a;
        }
        .dks-opt-btn.is-correct {
            background: rgba(74, 222, 128, 0.18);
            border-color: #4ade80;
            color: #dcfce7;
        }
        .dks-opt-btn.is-wrong {
            background: rgba(248, 113, 113, 0.18);
            border-color: #f87171;
            color: #fee2e2;
        }
        .dks-fb {
            margin-top: 0.8rem;
            padding: 0.7rem 0.95rem;
            border-radius: 9px;
            font-size: 0.9rem;
            line-height: 1.5;
        }
        .dks-fb.ok {
            background: rgba(74, 222, 128, 0.12);
            border-left: 3px solid #4ade80;
            color: #dcfce7;
        }
        .dks-fb.bad {
            background: rgba(248, 113, 113, 0.12);
            border-left: 3px solid #f87171;
            color: #fee2e2;
        }
        .dks-done-box {
            background: rgba(43, 110, 120, 0.18);
            border: 1px solid rgba(126, 196, 206, 0.4);
            border-radius: 11px;
            padding: 1rem 1.15rem;
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.75rem;
        }
        @media (max-width: 960px) {
            .dks-wc-gallery { grid-template-columns: repeat(2, minmax(0, 1fr)); }
            .dks-wc-card, .dks-wc-card.is-wide { grid-column: span 1; }
        }
        @media (max-width: 640px) {
            .dks-wc-gallery { grid-template-columns: 1fr; }
            .dks-lab-card { padding: 1.05rem; }
        }
    `,document.head.appendChild(k)}function Le(k,t,a={}){Te(),k.innerHTML="";let m=a?.subPath||a?.target||"";if(!m&&typeof window<"u"){const T=window.location.hash.match(/grammatik_sansning\/([^?]+)/i);T&&(m=decodeURIComponent(T[1]))}const r=ye(m);let o=r?r.realmIdx:null,D=r?r.stationIdx:0,v=null,z=!1,s=0,N=null,P=!1,$=!!(r&&r.openOverfoert),H=0,j={},y=r&&r.bestemthedPanel||null,M=!!(r&&r.openDerDetBegge),O={};const C=Q.reduce((T,S)=>T+S.stations.length,0);function E(){if(typeof window>"u")return;const T=(typeof ie=="function"?ie():null)||"da";let S="";if(o!==null){const p=Q[o],x=p&&p.stations[D];S=`/flade${o+1}`,x&&x.id&&(S+=`/${encodeURIComponent(x.id)}`,x.id==="i_paa"&&$?S+="/overfoert":x.id==="bestemthed"&&y?S+=`/${y}`:x.id==="der_det"&&M&&(S+="/begge"))}const L=`#/${T}/grammatik_sansning${S}`;window.location.hash!==L&&window.history.replaceState(null,"",L)}function i(T,S=0){o=T,D=S,v=null,z=!1,$=!1,y=null,M=!1,s=0,N=null,P=!1,h(),window.scrollTo({top:0,behavior:"smooth"})}function B(T){D=T,v=null,z=!1,$=!1,y=null,M=!1,s=0,N=null,P=!1,h()}function h(){E(),k.innerHTML="";const T=be(),S=document.createElement("div");S.className="dks-wrap";const L=document.createElement("div");L.className="dks-topbar";const p=document.createElement("button");p.type="button",p.className="dks-btn-ghost",o===null?(p.innerHTML=`${de}<span>${ue("back")||"Tilbage"}</span>`,p.onclick=()=>t("dagens_opgave")):(p.innerHTML=`${de}<span>Alle 5 flader</span>`,p.onclick=()=>{o=null,h(),window.scrollTo({top:0,behavior:"smooth"})}),L.appendChild(p);const x=document.createElement("div");x.className="dks-topbar-right",x.innerHTML=`<span class="dks-pill-meta">${T.size} / ${C} stationer</span>`;const A=document.createElement("button");A.type="button",A.className="dks-btn-ghost",A.innerHTML=`${ee}<span>Ord &amp; sansning</span>`,A.onclick=()=>t("ord_sansning"),x.appendChild(A),L.appendChild(x),S.appendChild(L),o===null?I(S,T):ge(S,T),k.appendChild(S)}function I(T,S){const L=document.createElement("section");L.className="dks-hero",L.innerHTML=`
            <div class="dks-kicker">Sansegrammatik · 5 kognitive flader · ${C} stationer</div>
            <h1>Grammatik og min sansning af verden <span style="display:inline-block;font-size:0.74rem;font-weight:700;letter-spacing:0.02em;padding:0.18rem 0.6rem;border-radius:999px;margin-left:0.45rem;vertical-align:middle;background:rgba(43,110,120,0.22);border:1px solid rgba(126,196,206,0.45);color:#7ec4ce;">Beta-version</span></h1>
            <p>Glem tørre regler og udenadslære. Her mærker du dansk grammatik i kroppen — fra ro og bevægelse til nærhed, sikkerhed og sammenhæng — gennem levende akvareller, rene billedskemaer og korte hverdagsøvelser.</p>
        `,T.appendChild(L);const p=document.createElement("div");p.className="dks-wc-gallery",Q.forEach((x,A)=>{const _=x.stations.filter(q=>S.has(q.id)).length,W=_===x.stations.length,V=document.createElement("article");V.className=`dks-wc-card${A<2?" is-wide":""}`,V.innerHTML=`
                <div class="dks-wc-media">
                    <img src="${he}${x.image}" alt="${x.badge} — ${x.title}" loading="lazy" />
                    <span class="dks-wc-badge">${x.badge}</span>
                    <span class="dks-wc-prog ${W?"is-done":""}">${_} / ${x.stations.length}</span>
                </div>
                <div class="dks-wc-body">
                    <h2 class="dks-wc-title">${x.title}</h2>
                    <p class="dks-wc-teaser">${x.teaser}</p>
                    <div class="dks-wc-chips">
                        ${x.chips.map(q=>`<span class="dks-wc-chip">${q}</span>`).join("")}
                    </div>
                    <div class="dks-wc-foot">
                        <span>${x.stations.length} stationer</span>
                        <span>Åbn bane →</span>
                    </div>
                </div>
            `,V.onclick=()=>i(A,0),p.appendChild(V)}),T.appendChild(p)}function ge(T,S){const L=Q[o],p=L.stations[D];(!v||!p.modes.some(n=>n.key===v))&&(v=p.modes[0].key);const x=p.modes.find(n=>n.key===v)||p.modes[0],A=document.createElement("div");A.className="dks-realm-nav",Q.forEach((n,c)=>{const d=document.createElement("button");d.type="button",d.className=`dks-realm-tab ${c===o?"is-active":""}`,d.textContent=`${n.num}. ${n.title}`,d.onclick=()=>i(c,0),A.appendChild(d)}),T.appendChild(A);const _=document.createElement("div");_.className="dks-lab-card";const W=document.createElement("div");W.className="dks-visual-path",L.stations.forEach((n,c)=>{if(c>0){const l=document.createElement("span");l.className="dks-path-arrow",l.textContent="→",W.appendChild(l)}const d=S.has(n.id),b=document.createElement("button");b.type="button",b.className=`dks-path-btn ${c===D?"is-active":""} ${d?"is-done":""}`,b.innerHTML=`${d?Ee:""}<span>${n.num} ${L.pathLabels[c]||n.num}</span>`,b.onclick=()=>B(c),W.appendChild(b)}),_.appendChild(W);const V=document.createElement("div");V.innerHTML=`
            <span class="dks-station-badge">Station ${p.num} · ${L.badge}</span>
            <h2 class="dks-station-title">${p.title}</h2>
        `,_.appendChild(V);const q=document.createElement("div");q.className="dks-mode-row",p.modes.forEach(n=>{const c=document.createElement("button");c.type="button",c.className=`dks-mode-btn ${n.key===v?"is-active":""}`,c.textContent=n.label,c.onclick=()=>{v=n.key,h()},q.appendChild(c)}),_.appendChild(q);const te=document.createElement("div");te.className="dks-svg-stage",te.innerHTML=xe(p.svgType,v),_.appendChild(te);const X=document.createElement("div");if(X.className="dks-example-bar",X.innerHTML=`
            <div class="dks-example-sentence">${U(x.sentence)}</div>
            <button type="button" class="dks-btn-ghost" id="dks-why-btn">
                ${ze}<span>${z?"Skjul forklaring":"Hvorfor?"}</span>
            </button>
        `,X.querySelector("#dks-why-btn").onclick=()=>{z=!z,h()},_.appendChild(X),z){const n=document.createElement("div");n.className="dks-why-box",n.innerHTML=U(x.why),_.appendChild(n)}if(p.id==="bestemthed"){const n=document.createElement("div");n.style.cssText="display:flex;flex-wrap:wrap;gap:0.45rem;margin-bottom:0.85rem;";const c=document.createElement("button");c.type="button",c.className=y==="historier"?"dks-btn-primary":"dks-btn-ghost",c.innerHTML=`${ee}<span>${y==="historier"?"Skjul: Korte historier":"Korte historier · Tekstflow i praksis (5)"}</span>`,c.onclick=()=>{y=y==="historier"?null:"historier",h()};const d=document.createElement("button");if(d.type="button",d.className=y==="byg"?"dks-btn-primary":"dks-btn-ghost",d.innerHTML=`${Y}<span>${y==="byg"?"Skjul: Bygger & puslespil":"Prøv selv · Bygger & puslespil"}</span>`,d.onclick=()=>{y=y==="byg"?null:"byg",h()},n.appendChild(c),n.appendChild(d),_.appendChild(n),y==="historier"){const b=document.createElement("div");ve(b),_.appendChild(b)}else if(y==="byg"){const b=document.createElement("div");Ce(b),_.appendChild(b)}}if(p.id==="i_paa"){const n=document.createElement("div");n.style.cssText="margin-bottom:0.85rem;";const c=document.createElement("button");if(c.type="button",c.className=$?"dks-btn-primary":"dks-btn-ghost",c.innerHTML=`${ee}<span>${$?"Skjul: I og på i overført betydning":"I og på i overført betydning"}</span>`,c.onclick=()=>{$=!$,h()},n.appendChild(c),_.appendChild(n),$){const d=oe[H]||oe[0],b=document.createElement("div");b.style.cssText="background:#0f151d;border:1px solid rgba(126,196,206,0.3);border-radius:12px;padding:1.1rem 1.2rem;margin-bottom:1rem;",b.innerHTML=`
                    <div style="font-size:0.74rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#7ec4ce;margin-bottom:0.55rem;">I og på i overført &amp; abstrakt betydning (7 domæner)</div>
                    <div class="dks-mode-row" style="margin-bottom:0.85rem;">
                        ${oe.map((l,g)=>`
                            <button type="button" class="dks-path-btn ${g===H?"is-active":""}" data-ipaa-dom="${g}">${l.tabLabel}</button>
                        `).join("")}
                    </div>
                    <h3 style="margin:0 0 0.45rem;font-size:1.05rem;font-weight:800;color:#f8fafc;">${d.title}</h3>
                    <p style="margin:0 0 0.85rem;font-size:0.9rem;color:#cbd5e1;line-height:1.58;">${d.why}</p>
                    <div style="margin-bottom:0.85rem;">${d.svg}</div>
                    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:0.75rem;margin-bottom:0.95rem;">
                        <div style="background:#151a21;border:1px solid rgba(56,189,248,0.28);border-radius:9px;padding:0.7rem 0.85rem;">
                            <div style="font-size:0.74rem;font-weight:800;color:#7dd3fc;margin-bottom:0.4rem;">${d.iLabel}</div>
                            <div class="dks-wc-chips">${d.iChips.map(l=>`<span class="dks-wc-chip">${l}</span>`).join("")}</div>
                        </div>
                        <div style="background:#151a21;border:1px solid rgba(251,191,36,0.28);border-radius:9px;padding:0.7rem 0.85rem;">
                            <div style="font-size:0.74rem;font-weight:800;color:#fde68a;margin-bottom:0.4rem;">${d.paaLabel}</div>
                            <div class="dks-wc-chips">${d.paaChips.map(l=>`<span class="dks-wc-chip">${l}</span>`).join("")}</div>
                        </div>
                    </div>
                    <div style="border-top:1px solid rgba(203,213,225,0.1);padding-top:0.8rem;">
                        <div style="font-size:0.74rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#7ec4ce;margin-bottom:0.55rem;">Hurtigt tjek (${d.tabLabel})</div>
                        ${d.tasks.map((l,g)=>{const u=`${d.id}_${g}`,R=j[u],J=R!==void 0,Z=R===l.correct;return`
                                <div style="margin-bottom:0.7rem;">
                                    <div style="font-size:0.92rem;font-weight:600;color:#f8fafc;margin-bottom:0.4rem;">${g+1}. ${l.prompt}</div>
                                    <div class="dks-opt-row">
                                        ${l.options.map((fe,re)=>`
                                            <button type="button" class="dks-opt-btn ${J?re===l.correct?"is-correct":re===R?"is-wrong":"":""}" data-ipaa-q="${u}" data-ipaa-o="${re}" style="padding:0.38rem 0.85rem;font-size:0.85rem;">${fe}</button>
                                        `).join("")}
                                    </div>
                                    ${J?`<div class="dks-fb ${Z?"ok":"bad"}" style="margin-top:0.45rem;padding:0.5rem 0.75rem;font-size:0.84rem;">${U(Z?l.ok:l.no)}</div>`:""}
                                </div>
                            `}).join("")}
                    </div>
                `,b.querySelectorAll("[data-ipaa-dom]").forEach(l=>{l.onclick=()=>{H=Number(l.dataset.ipaaDom),h()}}),b.querySelectorAll("[data-ipaa-q]").forEach(l=>{l.onclick=()=>{j[l.dataset.ipaaQ]=Number(l.dataset.ipaaO),h()}}),_.appendChild(b)}}if(p.id==="der_det"&&Array.isArray(p.bothCases)){const n=document.createElement("div");n.style.cssText="margin-bottom:0.85rem;";const c=document.createElement("button");if(c.type="button",c.className=M?"dks-btn-primary":"dks-btn-ghost",c.innerHTML=`${ee}<span>${M?"Skjul: Når begge kan bruges":`Når begge kan bruges — flyt kameraet (${p.bothCases.length})`}</span>`,c.onclick=()=>{M=!M,h()},n.appendChild(c),_.appendChild(n),M){const d=document.createElement("div");d.style.cssText="background:#0f151d;border:1px solid rgba(126,196,206,0.3);border-radius:12px;padding:1.1rem 1.2rem;margin-bottom:1rem;",d.innerHTML=`
                    <div style="font-size:0.74rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#7ec4ce;margin-bottom:0.35rem;">Når både der og det virker — klik og se kameraet skifte</div>
                    <p style="margin:0 0 0.85rem;font-size:0.88rem;color:#94a3b8;line-height:1.5;">I disse 4 sætninger er begge ord rigtige på dansk, men de flytter fokus mellem <strong>stedet (Pilen: der)</strong> og <strong>hele tilstanden (Paraplyen: det)</strong>.</p>
                `,p.bothCases.forEach((b,l)=>{const g=O[l]||null,u=document.createElement("div");u.style.cssText="background:#151a21;border:1px solid rgba(203,213,225,0.12);border-radius:10px;padding:0.75rem 0.9rem;margin-bottom:0.55rem;";const R=g?b.prompt.replace("___",`<strong>${b.prompt.startsWith("___")?g==="der"?"Der":"Det":g}</strong>`):b.prompt;u.innerHTML=`
                        <div style="font-size:0.95rem;font-weight:600;color:#f8fafc;margin-bottom:0.45rem;">${l+1}. ${R}</div>
                        <div class="dks-opt-row">
                            <button type="button" class="dks-mode-btn ${g==="der"?"is-active":""}" data-dd-idx="${l}" data-dd-val="der" style="padding:0.3rem 0.78rem;font-size:0.83rem;">der (Pilen)</button>
                            <button type="button" class="dks-mode-btn ${g==="det"?"is-active":""}" data-dd-idx="${l}" data-dd-val="det" style="padding:0.3rem 0.78rem;font-size:0.83rem;">det (Paraplyen)</button>
                        </div>
                        ${g?`<div class="dks-fb ok" style="margin-top:0.45rem;padding:0.48rem 0.75rem;font-size:0.84rem;">${U(g==="der"?b.derExpl:b.detExpl)}</div>`:""}
                    `,u.querySelectorAll("[data-dd-idx]").forEach(J=>{J.onclick=()=>{const Z=J.dataset.ddVal;O[l]=Z,v=Z,h()}}),d.appendChild(u)}),_.appendChild(d)}}const G=document.createElement("div");if(G.className="dks-quiz",P){const n=D+1<L.stations.length,c=o+1<Q.length,d=document.createElement("div");d.className="dks-done-box",d.innerHTML=`
                <div>
                    <div class="dks-quiz-kicker" style="color:#4ade80;">Station ${p.num} klaret</div>
                    <strong style="color:#f8fafc;font-size:0.98rem;">Godt gået — du har gennemført alle ${p.tasks.length} øvelser.</strong>
                </div>
            `;const b=document.createElement("div");b.style.cssText="display:flex;gap:0.5rem;flex-wrap:wrap;";const l=document.createElement("button");if(l.type="button",l.className="dks-btn-ghost",l.textContent="Prøv igen",l.onclick=()=>{s=0,N=null,P=!1,h()},b.appendChild(l),n){const g=L.stations[D+1],u=document.createElement("button");u.type="button",u.className="dks-btn-primary",u.innerHTML=`<span>Næste: ${g.num} ${L.pathLabels[D+1]}</span>${Y}`,u.onclick=()=>B(D+1),b.appendChild(u)}else if(c){const g=Q[o+1],u=document.createElement("button");u.type="button",u.className="dks-btn-primary",u.innerHTML=`<span>Videre til Flade ${g.num}: ${g.title}</span>${Y}`,u.onclick=()=>i(o+1,0),b.appendChild(u)}else{const g=document.createElement("button");g.type="button",g.className="dks-btn-primary",g.innerHTML=`<span>Tilbage til alle 5 flader</span>${Y}`,g.onclick=()=>{o=null,h()},b.appendChild(g)}d.appendChild(b),G.appendChild(d)}else{const n=p.tasks[s];G.innerHTML=`
                <div class="dks-quiz-head">
                    <span class="dks-quiz-kicker">Prøv selv</span>
                    <span class="dks-quiz-count">Opgave ${s+1} / ${p.tasks.length}</span>
                </div>
                <p class="dks-quiz-prompt">${U(n.prompt)}</p>
            `;const c=document.createElement("div");c.className="dks-opt-row";const d=N!==null,b=N===n.correct;if(n.options.forEach((l,g)=>{const u=document.createElement("button");u.type="button";let R="dks-opt-btn";d&&(g===n.correct?R+=" is-correct":g===N&&(R+=" is-wrong")),u.className=R,u.textContent=l,u.onclick=()=>{N=g,Array.isArray(n.optionModes)&&n.optionModes[g]&&(v=n.optionModes[g]),h()},c.appendChild(u)}),G.appendChild(c),d){const l=document.createElement("div");if(l.className=`dks-fb ${b?"ok":"bad"}`,l.innerHTML=b?U(n.feedback):`Se diagrammet ovenfor — prøv igen eller se svaret: ${U(n.feedback)}`,G.appendChild(l),b){const g=document.createElement("div");g.style.marginTop="0.75rem";const u=document.createElement("button");u.type="button",u.className="dks-btn-primary";const R=s+1>=p.tasks.length;u.innerHTML=`<span>${R?"Afslut station":"Næste opgave"}</span>${Y}`,u.onclick=()=>{R?(Me(p.id),P=!0):(s+=1,N=null),h()},g.appendChild(u),G.appendChild(g)}}}_.appendChild(G),T.appendChild(_)}h()}export{Le as renderGrammatikSansningView};
