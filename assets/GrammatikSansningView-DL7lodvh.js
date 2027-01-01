import{b as te}from"./index-6Q-r9DTG.js";import{h as oe}from"./translations-bundle-CjXnIrsw.js";import{R as ie,S as _,T as Q}from"./app-data-NRg2-GpC.js";const e={bg:"#0f151d",card:"#17202b",cardDim:"#131b25",border:"#263344",petrolLight:"#7ec4ce",amber:"#fbbf24",green:"#4ade80",red:"#f87171",sky:"#38bdf8",purple:"#c4b5fd",text:"#f1f5f9",sub:"#94a3b8"},ne="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";function n(b,r="Kognitivt grammatikdiagram"){return`<svg viewBox="0 0 460 148" width="100%" height="148" role="img" aria-label="${r}" style="display:block;width:100%;height:auto;font-family:${ne};">
  <rect x="0.5" y="0.5" width="459" height="147" rx="12" fill="${e.bg}" stroke="${e.border}" stroke-width="1"/>
  ${b}
</svg>`}function l(b,r,s){const h=s===b.key,t=s===r.key;return`
  <g opacity="${h?"1":"0.32"}">
    <rect x="16" y="16" width="206" height="116" rx="11" fill="${h?e.card:e.cardDim}" stroke="${h?b.color:e.border}" stroke-width="${h?"2.2":"1.2"}"/>
    ${h?`<rect x="34" y="16" width="170" height="3.5" rx="1.75" fill="${b.color}"/>`:""}
    ${b.art}
    <text x="119" y="118" text-anchor="middle" fill="${h?e.text:e.sub}" font-size="13" font-weight="800">${b.label}</text>
  </g>
  <g opacity="${t?"1":"0.32"}">
    <rect x="238" y="16" width="206" height="116" rx="11" fill="${t?e.card:e.cardDim}" stroke="${t?r.color:e.border}" stroke-width="${t?"2.2":"1.2"}"/>
    ${t?`<rect x="256" y="16" width="170" height="3.5" rx="1.75" fill="${r.color}"/>`:""}
    ${r.art}
    <text x="341" y="118" text-anchor="middle" fill="${t?e.text:e.sub}" font-size="13" font-weight="800">${r.label}</text>
  </g>`}function se(b,r){switch(b){case"mass_unit":return n(l({key:"mass",label:"kaffe (stof)",color:e.sky,art:`<path d="M 52 56 Q 74 44 96 56 T 140 56 T 186 56" fill="none" stroke="${e.sky}" stroke-width="3" stroke-linecap="round"/>
                          <path d="M 52 72 Q 74 60 96 72 T 140 72 T 186 72" fill="none" stroke="${e.sky}" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>
                          <path d="M 52 88 Q 74 76 96 88 T 140 88 T 186 88" fill="none" stroke="${e.sky}" stroke-width="2" stroke-linecap="round" opacity="0.45"/>`},{key:"unit",label:"en kop (1 ting)",color:e.amber,art:`<rect x="314" y="42" width="46" height="48" rx="8" fill="rgba(251,191,36,0.14)" stroke="${e.amber}" stroke-width="2.4"/>
                          <path d="M 360 52 C 376 52 376 76 360 76" fill="none" stroke="${e.amber}" stroke-width="2.4"/>
                          <line x1="306" y1="94" x2="374" y2="94" stroke="${e.amber}" stroke-width="2" opacity="0.6"/>`},r||"mass"),"Stof eller tællelig ting");case"amount":return n(l({key:"meget",label:"meget (masse)",color:e.sky,art:`<rect x="78" y="38" width="82" height="54" rx="8" fill="rgba(56,189,248,0.1)" stroke="${e.border}" stroke-width="1.6"/>
                          <rect x="82" y="54" width="74" height="34" rx="5" fill="rgba(56,189,248,0.38)" stroke="${e.sky}" stroke-width="2"/>
                          <path d="M 84 54 Q 102 48 119 54 T 154 54" fill="none" stroke="${e.sky}" stroke-width="2"/>`},{key:"mange",label:"mange (antal)",color:e.amber,art:`<circle cx="296" cy="54" r="10" fill="rgba(251,191,36,0.2)" stroke="${e.amber}" stroke-width="2"/>
                          <circle cx="326" cy="54" r="10" fill="rgba(251,191,36,0.2)" stroke="${e.amber}" stroke-width="2"/>
                          <circle cx="356" cy="54" r="10" fill="rgba(251,191,36,0.2)" stroke="${e.amber}" stroke-width="2"/>
                          <circle cx="386" cy="54" r="10" fill="rgba(251,191,36,0.2)" stroke="${e.amber}" stroke-width="2"/>
                          <circle cx="311" cy="80" r="10" fill="rgba(251,191,36,0.2)" stroke="${e.amber}" stroke-width="2"/>
                          <circle cx="341" cy="80" r="10" fill="rgba(251,191,36,0.2)" stroke="${e.amber}" stroke-width="2"/>
                          <circle cx="371" cy="80" r="10" fill="rgba(251,191,36,0.2)" stroke="${e.amber}" stroke-width="2"/>`},r||"meget"),"Meget eller mange");case"new_known":return n(l({key:"new",label:"en kop (ny)",color:e.sky,art:`<circle cx="76" cy="64" r="13" fill="none" stroke="${e.sub}" stroke-width="1.6" stroke-dasharray="3 3"/>
                          <circle cx="119" cy="64" r="13" fill="rgba(56,189,248,0.18)" stroke="${e.sky}" stroke-width="2.2"/>
                          <circle cx="162" cy="64" r="13" fill="none" stroke="${e.sub}" stroke-width="1.6" stroke-dasharray="3 3"/>`},{key:"known",label:"koppen (kendt)",color:e.amber,art:`<polygon points="341,26 306,86 376,86" fill="rgba(251,191,36,0.12)"/>
                          <circle cx="341" cy="68" r="16" fill="rgba(251,191,36,0.28)" stroke="${e.amber}" stroke-width="2.5"/>
                          <circle cx="341" cy="68" r="5" fill="${e.amber}"/>`},r||"new"),"Nyt eller kendt");case"adj_frame":return n(l({key:"bare",label:"huset",color:e.sky,art:`<polygon points="119,38 86,62 152,62" fill="none" stroke="${e.sky}" stroke-width="2.2"/>
                          <rect x="94" y="62" width="50" height="32" rx="3" fill="rgba(56,189,248,0.16)" stroke="${e.sky}" stroke-width="2.2"/>`},{key:"adj",label:"det røde hus",color:e.red,art:`<rect x="266" y="42" width="44" height="44" rx="8" fill="rgba(251,191,36,0.15)" stroke="${e.amber}" stroke-width="2"/>
                          <text x="288" y="69" text-anchor="middle" fill="${e.amber}" font-size="12" font-weight="800">det</text>
                          <polygon points="366,38 334,62 398,62" fill="rgba(248,113,113,0.22)" stroke="${e.red}" stroke-width="2.2"/>
                          <rect x="342" y="62" width="48" height="32" rx="3" fill="rgba(248,113,113,0.28)" stroke="${e.red}" stroke-width="2.2"/>`},r||"bare"),"Huset eller det røde hus");case"action_thing":return n(l({key:"verb",label:"at træne (handling)",color:e.green,art:`<path d="M 56 66 L 166 66" stroke="${e.green}" stroke-width="3.2" stroke-linecap="round"/>
                          <polyline points="154,54 170,66 154,78" fill="none" stroke="${e.green}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
                          <circle cx="78" cy="66" r="5" fill="${e.green}"/>`},{key:"noun",label:"en træning (ting)",color:e.amber,art:`<rect x="292" y="44" width="98" height="46" rx="10" fill="rgba(251,191,36,0.16)" stroke="${e.amber}" stroke-width="2.4"/>
                          <circle cx="341" cy="67" r="10" fill="${e.amber}" opacity="0.85"/>`},r||"verb"),"Handling eller ting");case"compound_word":return n(l({key:"one",label:"ét ord (1 ting · 1 tryk)",color:e.amber,art:`<rect x="54" y="44" width="130" height="46" rx="10" fill="rgba(251,191,36,0.18)" stroke="${e.amber}" stroke-width="2.5"/>
                          <circle cx="96" cy="67" r="9" fill="${e.amber}"/>
                          <circle cx="142" cy="67" r="6" fill="${e.amber}" opacity="0.65"/>
                          <line x1="105" y1="67" x2="136" y2="67" stroke="${e.amber}" stroke-width="2.4"/>`},{key:"two",label:"to ord (2 tryk)",color:e.sky,art:`<rect x="268" y="44" width="60" height="46" rx="9" fill="rgba(56,189,248,0.16)" stroke="${e.sky}" stroke-width="2.2"/>
                          <rect x="354" y="44" width="60" height="46" rx="9" fill="rgba(56,189,248,0.16)" stroke="${e.sky}" stroke-width="2.2"/>
                          <circle cx="298" cy="67" r="7" fill="${e.sky}"/>
                          <circle cx="384" cy="67" r="7" fill="${e.sky}"/>`},r||"one"),"Ét eller to ord");case"nogen_nogle":return n(l({key:"nogen",label:"nogen (åben søgning)",color:e.sky,art:`<circle cx="119" cy="64" r="22" fill="rgba(56,189,248,0.1)" stroke="${e.sky}" stroke-width="2.2" stroke-dasharray="5 4"/>
                          <text x="119" y="72" text-anchor="middle" fill="${e.sky}" font-size="20" font-weight="800">?</text>`},{key:"nogle",label:"nogle (et par stykker)",color:e.green,art:`<circle cx="308" cy="66" r="10" fill="rgba(74,222,128,0.28)" stroke="${e.green}" stroke-width="2.2"/>
                          <circle cx="341" cy="54" r="10" fill="rgba(74,222,128,0.28)" stroke="${e.green}" stroke-width="2.2"/>
                          <circle cx="374" cy="66" r="10" fill="rgba(74,222,128,0.28)" stroke="${e.green}" stroke-width="2.2"/>`},r||"nogen"),"Nogen eller nogle");case"ad_af":return n(l({key:"ad",label:"ad (gennem / langs)",color:e.green,art:`<line x1="119" y1="34" x2="119" y2="50" stroke="${e.sub}" stroke-width="3" stroke-linecap="round"/>
                          <line x1="119" y1="80" x2="119" y2="96" stroke="${e.sub}" stroke-width="3" stroke-linecap="round"/>
                          <path d="M 56 65 L 176 65" stroke="${e.green}" stroke-width="3.2" stroke-linecap="round"/>
                          <polyline points="164,54 179,65 164,76" fill="none" stroke="${e.green}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`},{key:"af",label:"af (væk fra / kilde)",color:e.amber,art:`<rect x="274" y="44" width="38" height="44" rx="7" fill="rgba(251,191,36,0.22)" stroke="${e.amber}" stroke-width="2.2"/>
                          <path d="M 318 66 L 392 66" stroke="${e.amber}" stroke-width="3.2" stroke-linecap="round"/>
                          <polyline points="380,55 395,66 380,77" fill="none" stroke="${e.amber}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`},r||"ad"),"Ad eller af");case"da_naar":return n(l({key:"da",label:"da (1 gang i fortiden)",color:e.amber,art:`<line x1="48" y1="70" x2="190" y2="70" stroke="${e.border}" stroke-width="2.2"/>
                          <circle cx="96" cy="70" r="12" fill="rgba(251,191,36,0.3)" stroke="${e.amber}" stroke-width="2.5"/>
                          <line x1="154" y1="50" x2="154" y2="90" stroke="${e.sub}" stroke-width="2" stroke-dasharray="3 3"/>`},{key:"naar",label:"når (vane / fremtid)",color:e.sky,art:`<path d="M 268 70 Q 288 46 308 70 T 348 70 T 388 70 T 414 70" fill="none" stroke="${e.sky}" stroke-width="3" stroke-linecap="round"/>
                          <circle cx="288" cy="58" r="4" fill="${e.sky}"/>
                          <circle cx="328" cy="58" r="4" fill="${e.sky}"/>
                          <circle cx="368" cy="58" r="4" fill="${e.sky}"/>`},r||"da"),"Da eller når");case"nutids_r":return n(l({key:"nutid",label:"kører (-r = motor tændt)",color:e.green,art:`<circle cx="119" cy="64" r="20" fill="rgba(74,222,128,0.2)" stroke="${e.green}" stroke-width="2.5"/>
                          <polygon points="113,54 131,64 113,74" fill="${e.green}"/>
                          <text x="156" y="70" fill="${e.green}" font-size="18" font-weight="900">-r</text>`},{key:"inf",label:"at / vil køre (ren idé)",color:e.sky,art:`<circle cx="341" cy="64" r="20" fill="rgba(56,189,248,0.1)" stroke="${e.sky}" stroke-width="2.2" stroke-dasharray="5 4"/>
                          <circle cx="341" cy="64" r="6" fill="${e.sky}" opacity="0.75"/>`},r||"nutid"),"Nutids-r eller navneform");case"foer_inden":return n(l({key:"foer",label:"før (rækkefølge A → B)",color:e.sky,art:`<line x1="48" y1="66" x2="190" y2="66" stroke="${e.border}" stroke-width="2.2"/>
                          <circle cx="88" cy="66" r="11" fill="rgba(56,189,248,0.3)" stroke="${e.sky}" stroke-width="2.4"/>
                          <text x="88" y="70" text-anchor="middle" fill="${e.text}" font-size="11" font-weight="800">A</text>
                          <circle cx="152" cy="66" r="11" fill="${e.card}" stroke="${e.sub}" stroke-width="2"/>
                          <text x="152" y="70" text-anchor="middle" fill="${e.sub}" font-size="11" font-weight="800">B</text>`},{key:"inden",label:"inden (deadline-ramme)",color:e.amber,art:`<rect x="272" y="42" width="114" height="48" rx="8" fill="rgba(251,191,36,0.12)" stroke="${e.amber}" stroke-width="1.8" stroke-dasharray="4 3"/>
                          <line x1="386" y1="34" x2="386" y2="96" stroke="${e.red}" stroke-width="3.2" stroke-linecap="round"/>
                          <path d="M 288 66 L 368 66" stroke="${e.amber}" stroke-width="3" stroke-linecap="round"/>
                          <polyline points="358,57 371,66 358,75" fill="none" stroke="${e.amber}" stroke-width="2.6" stroke-linecap="round"/>`},r||"foer"),"Før eller inden");case"state_change":return n(l({key:"er",label:"er (tilstand)",color:e.sky,art:`<line x1="48" y1="68" x2="190" y2="68" stroke="${e.sky}" stroke-width="3" stroke-linecap="round"/>
                          <circle cx="119" cy="68" r="11" fill="rgba(56,189,248,0.28)" stroke="${e.sky}" stroke-width="2.4"/>`},{key:"bliver",label:"bliver (skift)",color:e.amber,art:`<circle cx="286" cy="82" r="9" fill="rgba(56,189,248,0.2)" stroke="${e.sky}" stroke-width="2"/>
                          <path d="M 300 78 Q 338 72 374 48" fill="none" stroke="${e.amber}" stroke-width="3" stroke-linecap="round"/>
                          <polyline points="362,46 376,47 371,60" fill="none" stroke="${e.amber}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
                          <circle cx="390" cy="44" r="11" fill="rgba(251,191,36,0.3)" stroke="${e.amber}" stroke-width="2.4"/>`},r||"er"),"Er eller bliver");case"rest_place":return n(l({key:"ligger",label:"ligger (i ro)",color:e.sky,art:`<line x1="54" y1="84" x2="184" y2="84" stroke="${e.sub}" stroke-width="2.5" stroke-linecap="round"/>
                          <rect x="88" y="66" width="62" height="14" rx="4" fill="rgba(56,189,248,0.28)" stroke="${e.sky}" stroke-width="2.2"/>`},{key:"laegger",label:"lægger (bevægelse)",color:e.amber,art:`<line x1="276" y1="84" x2="406" y2="84" stroke="${e.sub}" stroke-width="2.5" stroke-linecap="round"/>
                          <rect x="310" y="34" width="54" height="12" rx="4" fill="rgba(251,191,36,0.22)" stroke="${e.amber}" stroke-width="2" stroke-dasharray="3 2"/>
                          <path d="M 337 50 L 337 74" stroke="${e.amber}" stroke-width="3" stroke-linecap="round"/>
                          <polyline points="328,66 337,77 346,66" fill="none" stroke="${e.amber}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`},r||"ligger"),"Ligger eller lægger");case"ongoing_start":return n(l({key:"ongoing",label:"sidder og … (i gang)",color:e.sky,art:`<path d="M 52 66 Q 70 54 88 66 T 124 66 T 160 66 T 188 66" fill="none" stroke="${e.sky}" stroke-width="3.2" stroke-linecap="round"/>
                          <circle cx="119" cy="66" r="6" fill="${e.sky}"/>`},{key:"start",label:"sætter sig (start)",color:e.amber,art:`<circle cx="294" cy="46" r="8" fill="none" stroke="${e.amber}" stroke-width="2" stroke-dasharray="3 2"/>
                          <path d="M 304 52 Q 332 54 344 76" fill="none" stroke="${e.amber}" stroke-width="3" stroke-linecap="round"/>
                          <polyline points="334,74 345,79 348,66" fill="none" stroke="${e.amber}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
                          <line x1="330" y1="86" x2="386" y2="86" stroke="${e.amber}" stroke-width="3" stroke-linecap="round"/>`},r||"ongoing"),"I gang eller start");case"threshold":return n(l({key:"static",label:"hjemme (-e = ro)",color:e.sky,art:`<rect x="74" y="40" width="90" height="52" rx="8" fill="rgba(56,189,248,0.12)" stroke="${e.sky}" stroke-width="2.2"/>
                          <circle cx="119" cy="66" r="10" fill="${e.sky}"/>`},{key:"motion",label:"hjem (bevægelse)",color:e.amber,art:`<line x1="340" y1="36" x2="340" y2="94" stroke="${e.amber}" stroke-width="2.6" stroke-dasharray="5 4"/>
                          <path d="M 284 65 L 382 65" stroke="${e.amber}" stroke-width="3.2" stroke-linecap="round"/>
                          <polyline points="370,54 385,65 370,76" fill="none" stroke="${e.amber}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`},r||"static"),"Hjemme eller hjem");case"particle_stress":return n(l({key:"op",label:"lukke 'op / skrue 'op",color:e.green,art:`<line x1="119" y1="86" x2="119" y2="44" stroke="${e.green}" stroke-width="3.2" stroke-linecap="round"/>
                          <polyline points="105,56 119,40 133,56" fill="none" stroke="${e.green}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
                          <circle cx="119" cy="40" r="14" fill="none" stroke="${e.green}" stroke-width="1.4" opacity="0.45"/>`},{key:"ned",label:"skrue 'ned / stå 'af",color:e.amber,art:`<line x1="341" y1="42" x2="341" y2="84" stroke="${e.amber}" stroke-width="3.2" stroke-linecap="round"/>
                          <polyline points="327,72 341,88 355,72" fill="none" stroke="${e.amber}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
                          <circle cx="341" cy="88" r="14" fill="none" stroke="${e.amber}" stroke-width="1.4" opacity="0.45"/>`},r||"op"),"Partikelverber og tryk");case"har_er":return n(l({key:"har",label:"har (handling)",color:e.sky,art:`<rect x="74" y="42" width="90" height="48" rx="10" fill="rgba(56,189,248,0.16)" stroke="${e.sky}" stroke-width="2.2"/>
                          <polyline points="104,66 115,77 137,54" fill="none" stroke="${e.sky}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`},{key:"er",label:"er (bevægelse / skift)",color:e.amber,art:`<circle cx="288" cy="66" r="7" fill="none" stroke="${e.sub}" stroke-width="2"/>
                          <path d="M 298 66 L 372 66" stroke="${e.amber}" stroke-width="3.2" stroke-linecap="round"/>
                          <polyline points="362,56 376,66 362,76" fill="none" stroke="${e.amber}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                          <circle cx="392" cy="66" r="10" fill="${e.amber}"/>`},r||"har"),"Har eller er i førnutid");case"prefix_direct":return n(l({key:"prep",label:"arbejde på (afstand)",color:e.sky,art:`<line x1="56" y1="66" x2="112" y2="66" stroke="${e.sky}" stroke-width="2.6" stroke-dasharray="4 4"/>
                          <polyline points="104,58 114,66 104,74" fill="none" stroke="${e.sky}" stroke-width="2.4" stroke-linecap="round"/>
                          <rect x="132" y="48" width="44" height="36" rx="7" fill="none" stroke="${e.sky}" stroke-width="2"/>`},{key:"be",label:"bearbejde (direkte)",color:e.amber,art:`<line x1="274" y1="66" x2="342" y2="66" stroke="${e.amber}" stroke-width="3.4" stroke-linecap="round"/>
                          <polyline points="332,56 346,66 332,76" fill="none" stroke="${e.amber}" stroke-width="3" stroke-linecap="round"/>
                          <rect x="348" y="46" width="48" height="40" rx="8" fill="rgba(251,191,36,0.28)" stroke="${e.amber}" stroke-width="2.4"/>`},r||"prep"),"Afstand eller direkte træffer");case"in_on":return n(l({key:"i",label:"i (inden i)",color:e.sky,art:`<rect x="82" y="40" width="74" height="52" rx="9" fill="rgba(56,189,248,0.12)" stroke="${e.sky}" stroke-width="2.4"/>
                          <circle cx="119" cy="66" r="11" fill="${e.sky}"/>`},{key:"paa",label:"på (oven på)",color:e.amber,art:`<line x1="282" y1="78" x2="400" y2="78" stroke="${e.amber}" stroke-width="3.2" stroke-linecap="round"/>
                          <circle cx="341" cy="62" r="12" fill="${e.amber}"/>`},r||"i"),"I eller på");case"focus_contact":return n(l({key:"direct",label:"direkte greb",color:e.sky,art:`<circle cx="119" cy="66" r="24" fill="rgba(56,189,248,0.22)" stroke="${e.sky}" stroke-width="2.4"/>
                          <circle cx="119" cy="66" r="7" fill="${e.sky}"/>`},{key:"focus",label:"rettet fokus (på / til)",color:e.amber,art:`<circle cx="288" cy="66" r="8" fill="${e.amber}"/>
                          <polygon points="298,66 376,42 376,90" fill="rgba(251,191,36,0.16)"/>
                          <line x1="298" y1="66" x2="372" y2="66" stroke="${e.amber}" stroke-width="2.6" stroke-dasharray="4 3"/>
                          <circle cx="386" cy="66" r="11" fill="none" stroke="${e.amber}" stroke-width="2.4"/>`},r||"direct"),"Direkte greb eller rettet fokus");case"near_far":return n(l({key:"denne",label:"denne (tæt på)",color:e.green,art:`<circle cx="88" cy="66" r="9" fill="${e.sub}"/>
                          <line x1="100" y1="66" x2="128" y2="66" stroke="${e.green}" stroke-width="3"/>
                          <circle cx="144" cy="66" r="13" fill="rgba(74,222,128,0.28)" stroke="${e.green}" stroke-width="2.4"/>`},{key:"den",label:"den (længere væk)",color:e.amber,art:`<circle cx="272" cy="66" r="8" fill="${e.sub}"/>
                          <line x1="286" y1="66" x2="380" y2="66" stroke="${e.amber}" stroke-width="2.2" stroke-dasharray="5 4"/>
                          <circle cx="396" cy="66" r="10" fill="rgba(251,191,36,0.28)" stroke="${e.amber}" stroke-width="2.2"/>`},r||"denne"),"Denne eller den");case"sin_hans":return n(l({key:"sin",label:"sin (egen)",color:e.green,art:`<circle cx="94" cy="66" r="12" fill="rgba(74,222,128,0.25)" stroke="${e.green}" stroke-width="2.4"/>
                          <path d="M 106 54 C 154 34 154 98 106 78" fill="none" stroke="${e.green}" stroke-width="2.8"/>
                          <polyline points="114,72 104,78 112,86" fill="none" stroke="${e.green}" stroke-width="2.4" stroke-linecap="round"/>`},{key:"hans",label:"hans (en andens)",color:e.amber,art:`<circle cx="288" cy="66" r="11" fill="rgba(56,189,248,0.2)" stroke="${e.sky}" stroke-width="2"/>
                          <line x1="304" y1="66" x2="372" y2="66" stroke="${e.amber}" stroke-width="2.8"/>
                          <polyline points="362,57 375,66 362,75" fill="none" stroke="${e.amber}" stroke-width="2.6" stroke-linecap="round"/>
                          <circle cx="392" cy="66" r="12" fill="rgba(251,191,36,0.28)" stroke="${e.amber}" stroke-width="2.4"/>`},r||"sin"),"Sin eller hans");case"tense_bridge":return n(l({key:"bro",label:"førnutid (bro til nu)",color:e.green,art:`<line x1="48" y1="78" x2="190" y2="78" stroke="${e.border}" stroke-width="2"/>
                          <circle cx="72" cy="78" r="7" fill="${e.green}"/>
                          <path d="M 78 74 Q 124 34 166 74" fill="none" stroke="${e.green}" stroke-width="3"/>
                          <circle cx="170" cy="78" r="9" fill="${e.green}"/>`},{key:"punkt",label:"datid (lukket punkt)",color:e.amber,art:`<line x1="270" y1="78" x2="412" y2="78" stroke="${e.border}" stroke-width="2"/>
                          <circle cx="308" cy="78" r="11" fill="rgba(251,191,36,0.3)" stroke="${e.amber}" stroke-width="2.4"/>
                          <line x1="344" y1="52" x2="344" y2="92" stroke="${e.red}" stroke-width="2.4" stroke-dasharray="4 3"/>
                          <circle cx="388" cy="78" r="7" fill="none" stroke="${e.sub}" stroke-width="2"/>`},r||"bro"),"Førnutid eller datid");case"politeness":return n(l({key:"direkte",label:"kan du … (direkte)",color:e.sky,art:`<line x1="60" y1="66" x2="174" y2="66" stroke="${e.sky}" stroke-width="3.2" stroke-linecap="round"/>
                          <polyline points="162,55 177,66 162,77" fill="none" stroke="${e.sky}" stroke-width="3" stroke-linecap="round"/>`},{key:"hoeflig",label:"kunne du … (blød bue)",color:e.purple,art:`<path d="M 278 76 Q 341 32 400 72" fill="none" stroke="${e.purple}" stroke-width="3" stroke-linecap="round"/>
                          <polyline points="388,73 402,73 396,60" fill="none" stroke="${e.purple}" stroke-width="2.8" stroke-linecap="round"/>`},r||"direkte"),"Direkte eller ekstra høflig");case"real_dream":return n(l({key:"real",label:"hvis jeg har (plan)",color:e.green,art:`<line x1="54" y1="80" x2="184" y2="80" stroke="${e.green}" stroke-width="3.2" stroke-linecap="round"/>
                          <circle cx="119" cy="64" r="12" fill="rgba(74,222,128,0.28)" stroke="${e.green}" stroke-width="2.4"/>`},{key:"dream",label:"hvis jeg havde (drøm)",color:e.purple,art:`<line x1="276" y1="88" x2="406" y2="88" stroke="${e.border}" stroke-width="2" stroke-dasharray="4 4"/>
                          <path d="M 304 64 C 304 50 322 44 334 50 C 344 40 368 44 370 58 C 382 60 382 74 368 74 L 310 74 C 298 74 296 64 304 64 Z" fill="rgba(196,181,253,0.18)" stroke="${e.purple}" stroke-width="2.2"/>`},r||"real"),"Virkelighed eller drøm");case"taste_guess":return n(l({key:"synes",label:"synes (oplevet mening)",color:e.green,art:`<circle cx="119" cy="64" r="18" fill="rgba(74,222,128,0.2)" stroke="${e.green}" stroke-width="2.4"/>
                          <path d="M 109 64 Q 119 75 129 64" fill="none" stroke="${e.green}" stroke-width="2.6" stroke-linecap="round"/>`},{key:"tror",label:"tror (gæt i hovedet)",color:e.amber,art:`<circle cx="341" cy="64" r="20" fill="rgba(251,191,36,0.12)" stroke="${e.amber}" stroke-width="2.2" stroke-dasharray="5 4"/>
                          <text x="341" y="72" text-anchor="middle" fill="${e.amber}" font-size="22" font-weight="800">?</text>`},r||"synes"),"Synes eller tror");case"modal_force":{const s=r||"skal",h=[{k:"skal",lbl:"skal",sub:"pligt",x:16,col:e.red,art:`<line x1="36" y1="64" x2="88" y2="64" stroke="${e.red}" stroke-width="3"/><polyline points="78,55 90,64 78,73" fill="none" stroke="${e.red}" stroke-width="2.6"/>`},{k:"vil",lbl:"vil",sub:"ønske",x:126,col:e.amber,art:`<circle cx="177" cy="64" r="12" fill="rgba(251,191,36,0.25)" stroke="${e.amber}" stroke-width="2.4"/><circle cx="177" cy="64" r="4" fill="${e.amber}"/>`},{k:"maa",lbl:"må",sub:"lov",x:236,col:e.green,art:`<rect x="262" y="48" width="50" height="32" rx="6" fill="none" stroke="${e.green}" stroke-width="2.2" stroke-dasharray="6 3"/><polyline points="278,64 285,71 299,57" fill="none" stroke="${e.green}" stroke-width="2.6"/>`},{k:"kan",lbl:"kan",sub:"evne",x:346,col:e.sky,art:`<polygon points="397,46 384,66 396,66 392,84 410,61 398,61" fill="rgba(56,189,248,0.3)" stroke="${e.sky}" stroke-width="2"/>`}];return n(h.map(t=>{const g=t.k===s;return`<g opacity="${g?"1":"0.32"}">
                    <rect x="${t.x}" y="16" width="98" height="116" rx="10" fill="${g?e.card:e.cardDim}" stroke="${g?t.col:e.border}" stroke-width="${g?"2.2":"1.2"}"/>
                    ${g?`<rect x="${t.x+12}" y="16" width="74" height="3.5" rx="1.75" fill="${t.col}"/>`:""}
                    ${t.art}
                    <text x="${t.x+49}" y="106" text-anchor="middle" fill="${g?e.text:e.sub}" font-size="13" font-weight="800">${t.lbl}</text>
                    <text x="${t.x+49}" y="122" text-anchor="middle" fill="${e.sub}" font-size="10">${t.sub}</text>
                </g>`}).join(""),"Skal, vil, må og kan")}case"certainty_scale":{const s=r||"sikkert",h=s==="sikkert"?88:s==="formentlig"?230:372,t=s==="sikkert"?e.green:s==="formentlig"?e.amber:e.sky;return n(`
                <line x1="64" y1="68" x2="396" y2="68" stroke="${e.border}" stroke-width="6" stroke-linecap="round"/>
                <line x1="64" y1="68" x2="${h}" y2="68" stroke="${t}" stroke-width="6" stroke-linecap="round"/>
                <circle cx="88" cy="68" r="${s==="sikkert"?14:8}" fill="${s==="sikkert"?e.green:e.card}" stroke="${e.green}" stroke-width="2.4"/>
                <circle cx="230" cy="68" r="${s==="formentlig"?14:8}" fill="${s==="formentlig"?e.amber:e.card}" stroke="${e.amber}" stroke-width="2.4"/>
                <circle cx="372" cy="68" r="${s==="maaske"?14:8}" fill="${s==="maaske"?e.sky:e.card}" stroke="${e.sky}" stroke-width="2.4"/>
                <text x="88" y="108" text-anchor="middle" fill="${s==="sikkert"?e.text:e.sub}" font-size="12.5" font-weight="800">sikkert (fast)</text>
                <text x="230" y="108" text-anchor="middle" fill="${s==="formentlig"?e.text:e.sub}" font-size="12.5" font-weight="800">formentlig</text>
                <text x="372" y="108" text-anchor="middle" fill="${s==="maaske"?e.text:e.sub}" font-size="12.5" font-weight="800">måske (åben)</text>
            `,"Sikkerhedsskala")}case"particles":{const s=r||"jo",h=[{k:"jo",lbl:"jo",sub:"ved vi",x:16,col:e.green},{k:"nok",lbl:"nok",sub:"ro på",x:126,col:e.amber},{k:"vel",lbl:"vel",sub:"enig?",x:236,col:e.sky},{k:"vist",lbl:"vist",sub:"usikkert",x:346,col:e.purple}];return n(h.map(t=>{const g=t.k===s;return`<g opacity="${g?"1":"0.32"}">
                    <rect x="${t.x}" y="20" width="98" height="108" rx="10" fill="${g?e.card:e.cardDim}" stroke="${g?t.col:e.border}" stroke-width="${g?"2.2":"1.2"}"/>
                    ${g?`<rect x="${t.x+12}" y="20" width="74" height="3.5" rx="1.75" fill="${t.col}"/>`:""}
                    <circle cx="${t.x+49}" cy="58" r="14" fill="none" stroke="${t.col}" stroke-width="2.2"/>
                    <text x="${t.x+49}" y="63" text-anchor="middle" fill="${t.col}" font-size="13" font-weight="800">${t.lbl}</text>
                    <text x="${t.x+49}" y="106" text-anchor="middle" fill="${g?e.text:e.sub}" font-size="11.5" font-weight="700">${t.sub}</text>
                </g>`}).join(""),"Småord: jo, nok, vel og vist")}case"v2_anchor":{const s=r==="inv",h=s?"I dag":"Jeg",t=s?"jeg":"i dag";return n(`
                <rect x="20" y="34" width="122" height="72" rx="10" fill="${e.card}" stroke="${e.petrolLight}" stroke-width="2"/>
                <text x="81" y="56" text-anchor="middle" fill="${e.petrolLight}" font-size="10" font-weight="800">PLADS 1</text>
                <text x="81" y="84" text-anchor="middle" fill="${e.text}" font-size="16" font-weight="800">${h}</text>

                <rect x="160" y="26" width="140" height="88" rx="10" fill="rgba(248,113,113,0.14)" stroke="${e.red}" stroke-width="2.4"/>
                <text x="230" y="48" text-anchor="middle" fill="${e.red}" font-size="10" font-weight="800">PLADS 2 · ANKER</text>
                <text x="230" y="82" text-anchor="middle" fill="${e.text}" font-size="18" font-weight="900">cykler</text>

                <rect x="318" y="34" width="122" height="72" rx="10" fill="${e.card}" stroke="${s?e.green:e.border}" stroke-width="${s?"2":"1.4"}"/>
                <text x="379" y="56" text-anchor="middle" fill="${s?e.green:e.sub}" font-size="10" font-weight="800">PLADS 3</text>
                <text x="379" y="84" text-anchor="middle" fill="${e.text}" font-size="16" font-weight="800">${t}</text>
            `,"Verbet på plads 2")}case"cause_effect":return n(l({key:"derfor",label:"derfor → følge",color:e.green,art:`<rect x="40" y="52" width="46" height="28" rx="6" fill="rgba(56,189,248,0.18)" stroke="${e.sky}" stroke-width="1.8"/>
                          <line x1="94" y1="66" x2="144" y2="66" stroke="${e.green}" stroke-width="3"/>
                          <polyline points="134,57 146,66 134,75" fill="none" stroke="${e.green}" stroke-width="2.8"/>
                          <rect x="152" y="52" width="46" height="28" rx="6" fill="rgba(74,222,128,0.24)" stroke="${e.green}" stroke-width="2.2"/>`},{key:"fordi",label:"fordi ← grund",color:e.amber,art:`<rect x="262" y="52" width="46" height="28" rx="6" fill="rgba(251,191,36,0.24)" stroke="${e.amber}" stroke-width="2.2"/>
                          <line x1="366" y1="66" x2="316" y2="66" stroke="${e.amber}" stroke-width="3"/>
                          <polyline points="326,57 314,66 326,75" fill="none" stroke="${e.amber}" stroke-width="2.8"/>
                          <rect x="374" y="52" width="46" height="28" rx="6" fill="rgba(56,189,248,0.18)" stroke="${e.sky}" stroke-width="1.8"/>`},r||"derfor"),"Derfor eller fordi");case"wall_breakthrough":return n(l({key:"men",label:"men (muren)",color:e.red,art:`<line x1="52" y1="66" x2="122" y2="66" stroke="${e.sky}" stroke-width="3"/>
                          <polyline points="112,58 124,66 112,74" fill="none" stroke="${e.sky}" stroke-width="2.6"/>
                          <rect x="134" y="38" width="14" height="56" rx="3" fill="${e.red}"/>`},{key:"selvom",label:"selvom … alligevel",color:e.green,art:`<rect x="334" y="48" width="12" height="44" rx="3" fill="${e.red}" opacity="0.5"/>
                          <path d="M 278 72 Q 340 24 398 70" fill="none" stroke="${e.green}" stroke-width="3.2" stroke-linecap="round"/>
                          <polyline points="386,70 400,72 395,58" fill="none" stroke="${e.green}" stroke-width="2.8" stroke-linecap="round"/>`},r||"men"),"Men eller selvom og alligevel");default:return n(l({key:"hvis",label:"hvis … så …",color:e.amber,art:`<polygon points="88,46 112,66 88,86 64,66" fill="rgba(251,191,36,0.2)" stroke="${e.amber}" stroke-width="2.2"/>
                          <line x1="114" y1="66" x2="172" y2="66" stroke="${e.amber}" stroke-width="3"/>
                          <polyline points="162,57 174,66 162,75" fill="none" stroke="${e.amber}" stroke-width="2.8"/>`},{key:"eller",label:"eller (skillevej)",color:e.sky,art:`<line x1="274" y1="66" x2="322" y2="66" stroke="${e.sky}" stroke-width="3"/>
                          <path d="M 322 66 L 388 44" stroke="${e.sky}" stroke-width="2.8" stroke-linecap="round"/>
                          <path d="M 322 66 L 388 88" stroke="${e.amber}" stroke-width="2.8" stroke-linecap="round"/>
                          <circle cx="394" cy="42" r="5" fill="${e.sky}"/>
                          <circle cx="394" cy="90" r="5" fill="${e.amber}"/>`},r||"hvis"),"Hvis eller eller")}}const Z="dansk_sansning_completed_v2",W='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>',le='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',ae='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',q='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',Y='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>';function X(){try{const b=localStorage.getItem(Z);return new Set(b?JSON.parse(b):[])}catch{return new Set}}function de(b){const r=X();r.add(b);try{localStorage.setItem(Z,JSON.stringify([...r]))}catch{}}function H(b){return(b||"").replace(/\*\*(.*?)\*\*/g,"<strong>$1</strong>").replace(/\*(.*?)\*/g,"<em>$1</em>")}function ce(){if(document.getElementById("dansk-sansning-styles"))return;const b=document.createElement("style");b.id="dansk-sansning-styles",b.textContent=`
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
    `,document.head.appendChild(b)}function ge(b,r,s={}){ce(),b.innerHTML="";const h=ie(s?.subPath||s?.target||"");let t=h?h.realmIdx:null,g=h?h.stationIdx:0,z=null,j=!1,E=0,M=null,A=!1,B=!1,O=0,G={};const V=_.reduce((x,$)=>x+$.stations.length,0);function R(x,$=0){t=x,g=$,z=null,j=!1,E=0,M=null,A=!1,w(),window.scrollTo({top:0,behavior:"smooth"})}function F(x){g=x,z=null,j=!1,E=0,M=null,A=!1,w()}function w(){b.innerHTML="";const x=X(),$=document.createElement("div");$.className="dks-wrap";const y=document.createElement("div");y.className="dks-topbar";const a=document.createElement("button");a.type="button",a.className="dks-btn-ghost",t===null?(a.innerHTML=`${W}<span>${oe("back")||"Tilbage"}</span>`,a.onclick=()=>r("dagens_opgave")):(a.innerHTML=`${W}<span>Alle 5 flader</span>`,a.onclick=()=>{t=null,w(),window.scrollTo({top:0,behavior:"smooth"})}),y.appendChild(a);const f=document.createElement("div");f.className="dks-topbar-right",f.innerHTML=`<span class="dks-pill-meta">${x.size} / ${V} stationer</span>`;const v=document.createElement("button");v.type="button",v.className="dks-btn-ghost",v.innerHTML=`${Y}<span>Ord &amp; sansning</span>`,v.onclick=()=>r("ord_sansning"),f.appendChild(v),y.appendChild(f),$.appendChild(y),t===null?K($,x):ee($,x),b.appendChild($)}function K(x,$){const y=document.createElement("section");y.className="dks-hero",y.innerHTML=`
            <div class="dks-kicker">Sansegrammatik · 5 kognitive flader · ${V} stationer</div>
            <h1>Grammatik og min sansning af verden</h1>
            <p>Glem tørre regler og udenadslære. Her mærker du dansk grammatik i kroppen — fra ro og bevægelse til nærhed, sikkerhed og sammenhæng — gennem levende akvareller, rene billedskemaer og korte hverdagsøvelser.</p>
        `,x.appendChild(y);const a=document.createElement("div");a.className="dks-wc-gallery",_.forEach((f,v)=>{const u=f.stations.filter(L=>$.has(L.id)).length,N=u===f.stations.length,T=document.createElement("article");T.className=`dks-wc-card${v<2?" is-wide":""}`,T.innerHTML=`
                <div class="dks-wc-media">
                    <img src="${te}${f.image}" alt="${f.badge} — ${f.title}" loading="lazy" />
                    <span class="dks-wc-badge">${f.badge}</span>
                    <span class="dks-wc-prog ${N?"is-done":""}">${u} / ${f.stations.length}</span>
                </div>
                <div class="dks-wc-body">
                    <h2 class="dks-wc-title">${f.title}</h2>
                    <p class="dks-wc-teaser">${f.teaser}</p>
                    <div class="dks-wc-chips">
                        ${f.chips.map(L=>`<span class="dks-wc-chip">${L}</span>`).join("")}
                    </div>
                    <div class="dks-wc-foot">
                        <span>${f.stations.length} stationer</span>
                        <span>Åbn bane →</span>
                    </div>
                </div>
            `,T.onclick=()=>R(v,0),a.appendChild(T)}),x.appendChild(a)}function ee(x,$){const y=_[t],a=y.stations[g];(!z||!a.modes.some(i=>i.key===z))&&(z=a.modes[0].key);const f=a.modes.find(i=>i.key===z)||a.modes[0],v=document.createElement("div");v.className="dks-realm-nav",_.forEach((i,p)=>{const d=document.createElement("button");d.type="button",d.className=`dks-realm-tab ${p===t?"is-active":""}`,d.textContent=`${i.num}. ${i.title}`,d.onclick=()=>R(p,0),v.appendChild(d)}),x.appendChild(v);const u=document.createElement("div");u.className="dks-lab-card";const N=document.createElement("div");N.className="dks-visual-path",y.stations.forEach((i,p)=>{if(p>0){const o=document.createElement("span");o.className="dks-path-arrow",o.textContent="→",N.appendChild(o)}const d=$.has(i.id),m=document.createElement("button");m.type="button",m.className=`dks-path-btn ${p===g?"is-active":""} ${d?"is-done":""}`,m.innerHTML=`${d?le:""}<span>${i.num} ${y.pathLabels[p]||i.num}</span>`,m.onclick=()=>F(p),N.appendChild(m)}),u.appendChild(N);const T=document.createElement("div");T.innerHTML=`
            <span class="dks-station-badge">Station ${a.num} · ${y.badge}</span>
            <h2 class="dks-station-title">${a.title}</h2>
        `,u.appendChild(T);const L=document.createElement("div");L.className="dks-mode-row",a.modes.forEach(i=>{const p=document.createElement("button");p.type="button",p.className=`dks-mode-btn ${i.key===z?"is-active":""}`,p.textContent=i.label,p.onclick=()=>{z=i.key,w()},L.appendChild(p)}),u.appendChild(L);const I=document.createElement("div");I.className="dks-svg-stage",I.innerHTML=se(a.svgType,z),u.appendChild(I);const D=document.createElement("div");if(D.className="dks-example-bar",D.innerHTML=`
            <div class="dks-example-sentence">${H(f.sentence)}</div>
            <button type="button" class="dks-btn-ghost" id="dks-why-btn">
                ${ae}<span>${j?"Skjul forklaring":"Hvorfor?"}</span>
            </button>
        `,D.querySelector("#dks-why-btn").onclick=()=>{j=!j,w()},u.appendChild(D),j){const i=document.createElement("div");i.className="dks-why-box",i.innerHTML=H(f.why),u.appendChild(i)}if(a.id==="i_paa"){const i=document.createElement("div");i.style.cssText="margin-bottom:0.85rem;";const p=document.createElement("button");if(p.type="button",p.className=B?"dks-btn-primary":"dks-btn-ghost",p.innerHTML=`${Y}<span>${B?"Skjul: I og på i overført betydning":"I og på i overført betydning"}</span>`,p.onclick=()=>{B=!B,w()},i.appendChild(p),u.appendChild(i),B){const d=Q[O]||Q[0],m=document.createElement("div");m.style.cssText="background:#0f151d;border:1px solid rgba(126,196,206,0.3);border-radius:12px;padding:1.1rem 1.2rem;margin-bottom:1rem;",m.innerHTML=`
                    <div style="font-size:0.74rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#7ec4ce;margin-bottom:0.55rem;">I og på i overført &amp; abstrakt betydning (7 domæner)</div>
                    <div class="dks-mode-row" style="margin-bottom:0.85rem;">
                        ${Q.map((o,c)=>`
                            <button type="button" class="dks-path-btn ${c===O?"is-active":""}" data-ipaa-dom="${c}">${o.tabLabel}</button>
                        `).join("")}
                    </div>
                    <h3 style="margin:0 0 0.45rem;font-size:1.05rem;font-weight:800;color:#f8fafc;">${d.title}</h3>
                    <p style="margin:0 0 0.85rem;font-size:0.9rem;color:#cbd5e1;line-height:1.58;">${d.why}</p>
                    <div style="margin-bottom:0.85rem;">${d.svg}</div>
                    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:0.75rem;margin-bottom:0.95rem;">
                        <div style="background:#151a21;border:1px solid rgba(56,189,248,0.28);border-radius:9px;padding:0.7rem 0.85rem;">
                            <div style="font-size:0.74rem;font-weight:800;color:#7dd3fc;margin-bottom:0.4rem;">${d.iLabel}</div>
                            <div class="dks-wc-chips">${d.iChips.map(o=>`<span class="dks-wc-chip">${o}</span>`).join("")}</div>
                        </div>
                        <div style="background:#151a21;border:1px solid rgba(251,191,36,0.28);border-radius:9px;padding:0.7rem 0.85rem;">
                            <div style="font-size:0.74rem;font-weight:800;color:#fde68a;margin-bottom:0.4rem;">${d.paaLabel}</div>
                            <div class="dks-wc-chips">${d.paaChips.map(o=>`<span class="dks-wc-chip">${o}</span>`).join("")}</div>
                        </div>
                    </div>
                    <div style="border-top:1px solid rgba(203,213,225,0.1);padding-top:0.8rem;">
                        <div style="font-size:0.74rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#7ec4ce;margin-bottom:0.55rem;">Hurtigt tjek (${d.tabLabel})</div>
                        ${d.tasks.map((o,c)=>{const k=`${d.id}_${c}`,C=G[k],J=C!==void 0,U=C===o.correct;return`
                                <div style="margin-bottom:0.7rem;">
                                    <div style="font-size:0.92rem;font-weight:600;color:#f8fafc;margin-bottom:0.4rem;">${c+1}. ${o.prompt}</div>
                                    <div class="dks-opt-row">
                                        ${o.options.map((re,P)=>`
                                            <button type="button" class="dks-opt-btn ${J?P===o.correct?"is-correct":P===C?"is-wrong":"":""}" data-ipaa-q="${k}" data-ipaa-o="${P}" style="padding:0.38rem 0.85rem;font-size:0.85rem;">${re}</button>
                                        `).join("")}
                                    </div>
                                    ${J?`<div class="dks-fb ${U?"ok":"bad"}" style="margin-top:0.45rem;padding:0.5rem 0.75rem;font-size:0.84rem;">${H(U?o.ok:o.no)}</div>`:""}
                                </div>
                            `}).join("")}
                    </div>
                `,m.querySelectorAll("[data-ipaa-dom]").forEach(o=>{o.onclick=()=>{O=Number(o.dataset.ipaaDom),w()}}),m.querySelectorAll("[data-ipaa-q]").forEach(o=>{o.onclick=()=>{G[o.dataset.ipaaQ]=Number(o.dataset.ipaaO),w()}}),u.appendChild(m)}}const S=document.createElement("div");if(S.className="dks-quiz",A){const i=g+1<y.stations.length,p=t+1<_.length,d=document.createElement("div");d.className="dks-done-box",d.innerHTML=`
                <div>
                    <div class="dks-quiz-kicker" style="color:#4ade80;">Station ${a.num} klaret</div>
                    <strong style="color:#f8fafc;font-size:0.98rem;">Godt gået — du har gennemført alle ${a.tasks.length} øvelser.</strong>
                </div>
            `;const m=document.createElement("div");m.style.cssText="display:flex;gap:0.5rem;flex-wrap:wrap;";const o=document.createElement("button");if(o.type="button",o.className="dks-btn-ghost",o.textContent="Prøv igen",o.onclick=()=>{E=0,M=null,A=!1,w()},m.appendChild(o),i){const c=y.stations[g+1],k=document.createElement("button");k.type="button",k.className="dks-btn-primary",k.innerHTML=`<span>Næste: ${c.num} ${y.pathLabels[g+1]}</span>${q}`,k.onclick=()=>F(g+1),m.appendChild(k)}else if(p){const c=_[t+1],k=document.createElement("button");k.type="button",k.className="dks-btn-primary",k.innerHTML=`<span>Videre til Flade ${c.num}: ${c.title}</span>${q}`,k.onclick=()=>R(t+1,0),m.appendChild(k)}else{const c=document.createElement("button");c.type="button",c.className="dks-btn-primary",c.innerHTML=`<span>Tilbage til alle 5 flader</span>${q}`,c.onclick=()=>{t=null,w()},m.appendChild(c)}d.appendChild(m),S.appendChild(d)}else{const i=a.tasks[E];S.innerHTML=`
                <div class="dks-quiz-head">
                    <span class="dks-quiz-kicker">Prøv selv</span>
                    <span class="dks-quiz-count">Opgave ${E+1} / ${a.tasks.length}</span>
                </div>
                <p class="dks-quiz-prompt">${H(i.prompt)}</p>
            `;const p=document.createElement("div");p.className="dks-opt-row";const d=M!==null,m=M===i.correct;if(i.options.forEach((o,c)=>{const k=document.createElement("button");k.type="button";let C="dks-opt-btn";d&&(c===i.correct?C+=" is-correct":c===M&&(C+=" is-wrong")),k.className=C,k.textContent=o,k.onclick=()=>{M=c,Array.isArray(i.optionModes)&&i.optionModes[c]&&(z=i.optionModes[c]),w()},p.appendChild(k)}),S.appendChild(p),d){const o=document.createElement("div");if(o.className=`dks-fb ${m?"ok":"bad"}`,o.innerHTML=m?H(i.feedback):`Se diagrammet ovenfor — prøv igen eller se svaret: ${H(i.feedback)}`,S.appendChild(o),m){const c=document.createElement("div");c.style.marginTop="0.75rem";const k=document.createElement("button");k.type="button",k.className="dks-btn-primary";const C=E+1>=a.tasks.length;k.innerHTML=`<span>${C?"Afslut station":"Næste opgave"}</span>${q}`,k.onclick=()=>{C?(de(a.id),A=!0):(E+=1,M=null),w()},c.appendChild(k),S.appendChild(c)}}}u.appendChild(S),x.appendChild(u)}w()}export{ge as renderGrammatikSansningView};
