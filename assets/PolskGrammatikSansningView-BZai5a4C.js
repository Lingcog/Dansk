import{P as Z,y as X}from"./app-data-1KLk-g_G.js";const t={bg:"#0f151d",card:"#17202b",cardDim:"#131b25",border:"#263344",borderMuted:"#1e293b",petrol:"#2b6e78",petrolLight:"#7ec4ce",amber:"#fbbf24",green:"#4ade80",red:"#f87171",sky:"#38bdf8",purple:"#c4b5fd",text:"#f1f5f9",sub:"#94a3b8",muted:"#64748b"},q="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";function d(p,s="Grammatisk diagram"){return`<svg viewBox="0 0 460 148" width="100%" height="148" role="img" aria-label="${s}" style="display:block;width:100%;height:auto;font-family:${q};">
  <rect x="0.5" y="0.5" width="459" height="147" rx="12" fill="${t.bg}" stroke="${t.border}" stroke-width="1"/>
  ${p}
</svg>`}function c(p,s,e=""){return`
  <rect x="14" y="10" width="5" height="14" rx="2.5" fill="${s}"/>
  <text x="25" y="21" fill="${s}" font-size="10.5" font-weight="800" letter-spacing="0.6">${p}</text>
  ${e?`<text x="444" y="21" text-anchor="end" fill="${t.sub}" font-size="10" font-weight="600">${e}</text>`:""}`}function tt(p,s){switch(p){case"gender":{const e=s||"masc",r=[{key:"masc",x:16,color:t.sky,stem:"zame",end:"k",rule:"konsonant",dk:"hankøn",icon:`<rect x="65" y="47" width="32" height="16" rx="2" fill="none" stroke="${t.sky}" stroke-width="1.8"/>
                           <rect x="65" y="42" width="7" height="5" fill="${t.sky}"/>
                           <rect x="77.5" y="42" width="7" height="5" fill="${t.sky}"/>
                           <rect x="90" y="42" width="7" height="5" fill="${t.sky}"/>`},{key:"fem",x:164,color:t.amber,stem:"jaskini",end:"a",rule:"ender på -a",dk:"hunkøn",icon:`<path d="M 212 63 C 212 45, 246 45, 246 63" fill="none" stroke="${t.amber}" stroke-width="2"/>
                           <path d="M 221 63 C 221 53, 237 53, 237 63" fill="none" stroke="${t.amber}" stroke-width="1.5" opacity="0.65"/>`},{key:"neut",x:312,color:t.purple,stem:"miast",end:"o",rule:"ender på -o / -e",dk:"intetkøn",icon:`<circle cx="377" cy="54" r="10" fill="none" stroke="${t.purple}" stroke-width="1.8"/>
                           <circle cx="377" cy="54" r="3.5" fill="${t.purple}"/>`}],i=r.find(o=>o.key===e)||r[0],n=r.map(o=>{const l=o.key===i.key,x=o.x+66;return`
  <g opacity="${l?"1":"0.35"}">
    <rect x="${o.x}" y="34" width="132" height="100" rx="10" fill="${l?t.card:t.cardDim}" stroke="${l?o.color:t.border}" stroke-width="${l?"2.2":"1.2"}"/>
    ${l?`<rect x="${o.x+14}" y="34" width="104" height="3.5" rx="1.75" fill="${o.color}"/>`:""}
    ${o.icon}
    <text x="${x}" y="89" text-anchor="middle" font-size="16" font-weight="800" fill="${t.text}">${o.stem}<tspan fill="${o.color}">${o.end}</tspan></text>
    <rect x="${o.x+18}" y="98" width="96" height="18" rx="9" fill="${l?o.color:t.borderMuted}" fill-opacity="${l?"0.18":"0.6"}"/>
    <text x="${x}" y="110.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="${l?o.color:t.sub}">${o.rule}</text>
    <text x="${x}" y="128" text-anchor="middle" font-size="9.5" font-weight="600" fill="${t.sub}">${o.dk}</text>
  </g>`}).join("");return d(`${c("SUBSTANTIVETS KØN · ENDELSEN VISER VEJ",i.color,i.dk)}${n}`,"Polsk grammatisk køn: hankøn, hunkøn, intetkøn")}case"magnet":{const e=s||"nom",r={nom:{color:t.sky,title:"NOMINATIV · MAGNETISK ENIGHED",note:"hvem handler?",prep:"",tiles:[{role:"pron",stem:"te",end:"n"},{role:"adj",stem:"wielk",end:"i"},{role:"sub",stem:"smo",end:"k"}]},acc:{color:t.amber,title:"AKKUSATIV · ALLE TRE SKIFTER SAMMEN",note:"mål for handlingen",prep:"",tiles:[{role:"pron",stem:"t",end:"ego"},{role:"adj",stem:"wielk",end:"iego"},{role:"sub",stem:"smok",end:"a"}]},loc:{color:t.petrolLight,title:"LOKATIV · PRÆPOSITIONEN TRÆKKER KÆDEN",note:"hvor indeni?",prep:"w",tiles:[{role:"pron",stem:"t",end:"ej"},{role:"adj",stem:"ciemn",end:"ej"},{role:"sub",stem:"piwnic",end:"y"}]}},i=r[e]||r.nom,n=i.prep?64:26,o=i.prep?116:126,l=i.prep?14:15,x=i.prep?`<rect x="16" y="54" width="36" height="44" rx="8" fill="${t.petrol}" fill-opacity="0.35" stroke="${i.color}" stroke-width="1.8"/>
                   <text x="34" y="81" text-anchor="middle" fill="${i.color}" font-size="16" font-weight="800">${i.prep}</text>`:"",m=i.tiles.map((P,B)=>{const L=n+B*(o+l),H=L+o/2;return`
  <rect x="${L}" y="48" width="${o}" height="56" rx="10" fill="${t.card}" stroke="${i.color}" stroke-width="2"/>
  <text x="${H}" y="63" text-anchor="middle" fill="${t.sub}" font-size="9" font-weight="700" letter-spacing="0.5">${P.role.toUpperCase()}</text>
  <text x="${H}" y="87" text-anchor="middle" fill="${t.text}" font-size="15.5" font-weight="800">${P.stem}<tspan fill="${i.color}">${P.end}</tspan></text>`}).join(""),g=n+o,h=n+o*2+l,A=`
  <path d="M ${g-4} 106 Q ${g+l/2} 126 ${g+l+4} 106" fill="none" stroke="${i.color}" stroke-width="2.2" stroke-dasharray="4,3"/>
  <path d="M ${h-4} 106 Q ${h+l/2} 126 ${h+l+4} 106" fill="none" stroke="${i.color}" stroke-width="2.2" stroke-dasharray="4,3"/>
  <circle cx="${g+l/2}" cy="116" r="3" fill="${i.color}"/>
  <circle cx="${h+l/2}" cy="116" r="3" fill="${i.color}"/>
  <text x="230" y="137" text-anchor="middle" fill="${t.sub}" font-size="10" font-weight="600">Endelserne låser hinanden som magneter i samme kasus</text>`;return d(`${c(i.title,i.color,i.note)}${x}${m}${A}`,"Magnetisk kongruens mellem pronomen, adjektiv og substantiv")}case"virile":{const e=(s||"virile")==="virile",r=t.sky,i=t.green,n=e?r:i,o=e?"MANDLIG PERSON-FLERTAL · -LI":"IKKE-MANDLIG FLERTAL · -ŁY",l=(m,g,h,A=!1)=>`
  <circle cx="${m}" cy="${g-10}" r="6" fill="${A?h:"none"}" fill-opacity="${A?"0.28":"0"}" stroke="${h}" stroke-width="2"/>
  <path d="M ${m-9} ${g+10} C ${m-9} ${g}, ${m+9} ${g}, ${m+9} ${g+10}" fill="none" stroke="${h}" stroke-width="2" stroke-linecap="round"/>`,x=(m,g,h)=>`
  <rect x="${m-10}" y="${g-6}" width="20" height="12" rx="6" fill="none" stroke="${h}" stroke-width="1.8"/>
  <circle cx="${m+11}" cy="${g-3}" r="3.5" fill="${h}"/>
  <line x1="${m-5}" y1="${g+6}" x2="${m-5}" y2="${g+12}" stroke="${h}" stroke-width="1.6"/>
  <line x1="${m+5}" y1="${g+6}" x2="${m+5}" y2="${g+12}" stroke="${h}" stroke-width="1.6"/>`;return d(`${c(o,n,e?"mindst én mand":"dyr · ting · kvinder")}
  <g opacity="${e?"1":"0.32"}">
    <rect x="16" y="34" width="206" height="100" rx="10" fill="${e?t.card:t.cardDim}" stroke="${e?r:t.border}" stroke-width="${e?"2.2":"1.2"}"/>
    ${l(68,63,r,!0)}
    ${l(118,63,r,!0)}
    ${l(168,63,r,!1)}
    <text x="119" y="96" text-anchor="middle" fill="${t.text}" font-size="14" font-weight="800">trzej bracia · sz<tspan fill="${r}">li</tspan></text>
    <rect x="65" y="106" width="108" height="19" rx="9.5" fill="${r}" fill-opacity="0.18"/>
    <text x="119" y="119" text-anchor="middle" fill="${r}" font-size="10" font-weight="800">-li · gruppe med mand</text>
  </g>
  <g opacity="${e?"0.32":"1"}">
    <rect x="238" y="34" width="206" height="100" rx="10" fill="${e?t.cardDim:t.card}" stroke="${e?t.border:i}" stroke-width="${e?"1.2":"2.2"}"/>
    ${x(290,62,i)}
    ${x(340,62,i)}
    ${x(390,62,i)}
    <text x="341" y="96" text-anchor="middle" fill="${t.text}" font-size="14" font-weight="800">białe owce · sz<tspan fill="${i}">ły</tspan></text>
    <rect x="287" y="106" width="108" height="19" rx="9.5" fill="${i}" fill-opacity="0.18"/>
    <text x="341" y="119" text-anchor="middle" fill="${i}" font-size="10" font-weight="800">-ły · dyr &amp; ting</text>
  </g>`,"Virile vs. ikke-virile flertal på polsk")}case"adj_pos":{const e=(s||"before")==="before",r=e?t.amber:t.petrolLight;return d(`${c(e?"ADJEKTIV FØR · VURDERING + TING":"ADJEKTIV EFTER · TING + TYPE",r,e?"subjektivt blik":"fast kategori")}
  ${e?`
  <rect x="34" y="48" width="192" height="54" rx="10" fill="${t.card}" stroke="${t.amber}" stroke-width="2.2"/>
  <text x="130" y="64" text-anchor="middle" fill="${t.amber}" font-size="9.5" font-weight="800" letter-spacing="0.5">VURDERING (FØR)</text>
  <text x="130" y="88" text-anchor="middle" fill="${t.text}" font-size="17" font-weight="800">nowoczesny</text>
  <text x="242" y="80" text-anchor="middle" fill="${t.amber}" font-size="18" font-weight="800">+</text>
  <rect x="258" y="48" width="168" height="54" rx="10" fill="${t.cardDim}" stroke="${t.border}" stroke-width="1.6"/>
  <text x="342" y="64" text-anchor="middle" fill="${t.sub}" font-size="9.5" font-weight="700" letter-spacing="0.5">TING</text>
  <text x="342" y="88" text-anchor="middle" fill="${t.text}" font-size="17" font-weight="800">dom</text>
  <text x="230" y="127" text-anchor="middle" fill="${t.sub}" font-size="10.5" font-weight="600">Egenskab du tilskriver tingen: "et moderne hus"</text>`:`
  <rect x="34" y="48" width="168" height="54" rx="10" fill="${t.cardDim}" stroke="${t.border}" stroke-width="1.6"/>
  <text x="118" y="64" text-anchor="middle" fill="${t.sub}" font-size="9.5" font-weight="700" letter-spacing="0.5">TING</text>
  <text x="118" y="88" text-anchor="middle" fill="${t.text}" font-size="17" font-weight="800">budynek</text>
  <text x="218" y="80" text-anchor="middle" fill="${t.petrolLight}" font-size="18" font-weight="800">+</text>
  <rect x="234" y="48" width="192" height="54" rx="10" fill="${t.card}" stroke="${t.petrolLight}" stroke-width="2.2"/>
  <text x="330" y="64" text-anchor="middle" fill="${t.petrolLight}" font-size="9.5" font-weight="800" letter-spacing="0.5">TYPE / KATEGORI (EFTER)</text>
  <text x="330" y="88" text-anchor="middle" fill="${t.text}" font-size="17" font-weight="800">mieszkalny</text>
  <text x="230" y="127" text-anchor="middle" fill="${t.sub}" font-size="10.5" font-weight="600">Fast funktion eller art: "en beboelsesbygning"</text>`}`,"Adjektivets placering før eller efter substantivet")}case"acc":{const e=s||"inanim",r=[{key:"inanim",y:35,color:t.petrolLight,text:"zamek → zamek",tag:"ting · uændret"},{key:"anim",y:71,color:t.amber,text:"smok → smoka",tag:"levende! · +a"},{key:"fem_e",y:107,color:t.purple,text:"owca → owcę",tag:"hunkøn · -ę"}],i=r.find(l=>l.key===e)||r[0],n=i.y+15,o=r.map(l=>{const x=l.key===i.key;return`
  <g opacity="${x?"1":"0.32"}">
    <rect x="210" y="${l.y}" width="232" height="30" rx="8" fill="${x?t.card:t.cardDim}" stroke="${x?l.color:t.border}" stroke-width="${x?"2":"1.1"}"/>
    <text x="224" y="${l.y+19}" fill="${t.text}" font-size="13" font-weight="800">${l.text}</text>
    <text x="432" y="${l.y+18.5}" text-anchor="end" fill="${x?l.color:t.sub}" font-size="9.5" font-weight="700">${l.tag}</text>
  </g>`}).join("");return d(`${c("AKKUSATIV · HÅNDEN GRIBER OBJEKTET",i.color,i.tag)}
  <rect x="18" y="58" width="110" height="50" rx="10" fill="${t.card}" stroke="${i.color}" stroke-width="1.8"/>
  <text x="73" y="79" text-anchor="middle" fill="${t.sub}" font-size="9.5" font-weight="700">HANDLING</text>
  <text x="73" y="97" text-anchor="middle" fill="${t.text}" font-size="14" font-weight="800">widzę ...</text>
  <path d="M 128 83 C 164 83, 166 ${n}, 198 ${n}" fill="none" stroke="${i.color}" stroke-width="2.6" stroke-linecap="round"/>
  <polygon points="196,${n-5.5} 207,${n} 196,${n+5.5}" fill="${i.color}"/>
  ${o}`,"Akkusativ for ulevende hankøn, levende hankøn og hunkøn")}case"gen_neg":{const e=(s||"has")==="has",r=e?t.green:t.red;return d(`${c(e?"POSITIV · TINGEN ER TIL STEDE":"NÆGTELSE · TOM PLADS → GENITIV",r,e?"akkusativ":"nie + genitiv")}
  <g opacity="${e?"1":"0.3"}">
    <rect x="20" y="38" width="198" height="94" rx="10" fill="${e?t.card:t.cardDim}" stroke="${t.green}" stroke-width="${e?"2.2":"1.2"}"/>
    <rect x="44" y="54" width="38" height="38" rx="8" fill="${t.green}" fill-opacity="0.22" stroke="${t.green}" stroke-width="2"/>
    <polyline points="54,73 61,80 73,65" fill="none" stroke="${t.green}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="96" y="71" fill="${t.text}" font-size="15.5" font-weight="800">mam czas</text>
    <text x="96" y="88" fill="${t.green}" font-size="10" font-weight="700">solid · til stede</text>
    <text x="119" y="116" text-anchor="middle" fill="${t.sub}" font-size="9.5">Grundform / akkusativ</text>
  </g>
  <g opacity="${e?"0.3":"1"}">
    <rect x="242" y="38" width="198" height="94" rx="10" fill="${e?t.cardDim:t.card}" stroke="${t.red}" stroke-width="${e?"1.2":"2.2"}" stroke-dasharray="6,4"/>
    <rect x="262" y="54" width="38" height="38" rx="8" fill="none" stroke="${t.red}" stroke-width="2" stroke-dasharray="4,3"/>
    <line x1="273" y1="65" x2="289" y2="81" stroke="${t.red}" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="289" y1="65" x2="273" y2="81" stroke="${t.red}" stroke-width="2.5" stroke-linecap="round"/>
    <text x="312" y="71" fill="${t.text}" font-size="14.5" font-weight="800">nie mam czas<tspan fill="${t.red}">u</tspan></text>
    <text x="312" y="88" fill="${t.red}" font-size="10" font-weight="700">mangler · fravær</text>
    <text x="341" y="116" text-anchor="middle" fill="${t.sub}" font-size="9.5">Nægtelse skifter til genitiv</text>
  </g>`,"Positiv tilstedeværelse vs. nægtelse med genitiv")}case"dative":{const e=(s||"masc_owi")==="masc_owi",r=e?t.sky:t.amber,i=e?"szewczyk":"siost",n=e?"owi":"rze",o=e?"szewczyk":"siostra",l=e?"hankøn → -owi":"hunkøn → -e / -rze";return d(`${c("DATIV · GIVER → GAVE → MODTAGER",r,l)}
  <rect x="20" y="54" width="96" height="58" rx="10" fill="${t.card}" stroke="${t.border}" stroke-width="1.6"/>
  <circle cx="68" cy="72" r="7" fill="none" stroke="${t.sub}" stroke-width="1.8"/>
  <path d="M 57 90 C 57 81, 79 81, 79 90" fill="none" stroke="${t.sub}" stroke-width="1.8"/>
  <text x="68" y="104" text-anchor="middle" fill="${t.sub}" font-size="9.5" font-weight="700">GIVER (daję)</text>

  <path d="M 122 68 Q 204 22 280 66" fill="none" stroke="${r}" stroke-width="2.5" stroke-dasharray="5,4"/>
  <polygon points="274,60 286,69 273,71" fill="${r}"/>
  <rect x="184" y="37" width="34" height="22" rx="5" fill="${t.card}" stroke="${r}" stroke-width="1.8"/>
  <line x1="201" y1="37" x2="201" y2="59" stroke="${r}" stroke-width="1.4"/>
  <line x1="184" y1="48" x2="218" y2="48" stroke="${r}" stroke-width="1.4"/>
  <text x="201" y="77" text-anchor="middle" fill="${r}" font-size="9.5" font-weight="700">til hvem?</text>

  <rect x="288" y="44" width="154" height="78" rx="10" fill="${t.card}" stroke="${r}" stroke-width="2.2"/>
  <text x="365" y="62" text-anchor="middle" fill="${t.sub}" font-size="9.5" font-weight="700">MODTAGER (${o})</text>
  <text x="365" y="88" text-anchor="middle" fill="${t.text}" font-size="16" font-weight="800">${i}<tspan fill="${r}">${n}</tspan></text>
  <text x="365" y="110" text-anchor="middle" fill="${r}" font-size="10" font-weight="700">${l}</text>`,"Dativ: modtager på hankøn (-owi) og hunkøn (-e)")}case"instr":{const e=(s||"tool")==="tool",r=e?t.amber:t.purple;return d(`${c(e?"INSTRUMENTALIS · REDSKAB I HÅNDEN":"INSTRUMENTALIS · ROLLE & FORVANDLING",r,e?"med hvad?":"blive til hvem?")}
  ${e?`
  <rect x="24" y="42" width="166" height="84" rx="10" fill="${t.card}" stroke="${t.amber}" stroke-width="2"/>
  <line x1="56" y1="98" x2="146" y2="60" stroke="${t.amber}" stroke-width="4" stroke-linecap="round"/>
  <polygon points="144,54 162,53 151,67" fill="${t.amber}"/>
  <line x1="72" y1="80" x2="84" y2="104" stroke="${t.text}" stroke-width="3" stroke-linecap="round"/>
  <text x="107" y="116" text-anchor="middle" fill="${t.sub}" font-size="9.5" font-weight="700">HÅND + REDSKAB</text>

  <rect x="212" y="42" width="224" height="84" rx="10" fill="${t.card}" stroke="${t.border}" stroke-width="1.6"/>
  <text x="324" y="72" text-anchor="middle" fill="${t.text}" font-size="15.5" font-weight="800">miecz<tspan fill="${t.amber}">em</tspan> · długopis<tspan fill="${t.amber}">em</tspan></text>
  <rect x="246" y="86" width="156" height="22" rx="11" fill="${t.amber}" fill-opacity="0.16"/>
  <text x="324" y="100.5" text-anchor="middle" fill="${t.amber}" font-size="10" font-weight="800">med sværd · med kuglepen</text>`:`
  <rect x="24" y="46" width="108" height="76" rx="10" fill="${t.cardDim}" stroke="${t.border}" stroke-width="1.5"/>
  <circle cx="78" cy="70" r="9" fill="none" stroke="${t.sub}" stroke-width="2"/>
  <path d="M 62 98 C 62 84, 94 84, 94 98" fill="none" stroke="${t.sub}" stroke-width="2"/>
  <text x="78" y="113" text-anchor="middle" fill="${t.sub}" font-size="9.5" font-weight="700">PERSON</text>

  <line x1="142" y1="84" x2="196" y2="84" stroke="${t.purple}" stroke-width="3" stroke-linecap="round"/>
  <polygon points="194,77 208,84 194,91" fill="${t.purple}"/>
  <text x="174" y="72" text-anchor="middle" fill="${t.purple}" font-size="9.5" font-weight="800">bliver</text>

  <rect x="216" y="46" width="220" height="76" rx="10" fill="${t.card}" stroke="${t.purple}" stroke-width="2.2"/>
  <text x="326" y="75" text-anchor="middle" fill="${t.text}" font-size="15" font-weight="800">została architektk<tspan fill="${t.purple}">ą</tspan></text>
  <rect x="248" y="88" width="156" height="21" rx="10.5" fill="${t.purple}" fill-opacity="0.16"/>
  <text x="326" y="102" text-anchor="middle" fill="${t.purple}" font-size="10" font-weight="800">ny rolle / identitet (-ą)</text>`}`,"Instrumentalis for redskab eller rolle")}case"aspect_past":{const e=(s||"ndk")==="ndk",r=e?t.sky:t.green;return d(`${c(e?"ASPEKT (NDK) · ÅBEN FILMSTRIMMEL":"ASPEKT (DK) · AFSLUTTET SNAPSHOT",r,e?"proces i gang":"færdigt resultat")}
  ${e?`
  <rect x="22" y="40" width="416" height="66" rx="8" fill="${t.card}" stroke="${t.sky}" stroke-width="2"/>
  <line x1="22" y1="50" x2="438" y2="50" stroke="${t.border}" stroke-width="1"/>
  <line x1="22" y1="96" x2="438" y2="96" stroke="${t.border}" stroke-width="1"/>
  ${[34,68,102,136,170,204,238,272,306,340,374,408].map(i=>`<rect x="${i}" y="43" width="12" height="4.5" rx="1.5" fill="${t.sky}" fill-opacity="0.45"/>
               <rect x="${i}" y="98.5" width="12" height="4.5" rx="1.5" fill="${t.sky}" fill-opacity="0.45"/>`).join("")}
  <path d="M 38 73 Q 68 56, 98 73 T 158 73 T 218 73 T 278 73 T 338 73 T 398 73" fill="none" stroke="${t.sky}" stroke-width="3" stroke-linecap="round"/>
  <polygon points="396,67 408,73 396,79" fill="${t.sky}"/>
  <text x="230" y="128" text-anchor="middle" fill="${t.text}" font-size="14" font-weight="800">pił i pił <tspan fill="${t.sky}" font-size="11" font-weight="700">(NDK · drak og drak - ingen lukning)</tspan></text>`:`
  <rect x="130" y="38" width="200" height="72" rx="10" fill="${t.card}" stroke="${t.green}" stroke-width="2.2"/>
  <path d="M 144 52 L 144 46 L 152 46 M 316 52 L 316 46 L 308 46 M 144 96 L 144 102 L 152 102 M 316 96 L 316 102 L 308 102" fill="none" stroke="${t.green}" stroke-width="2.2" stroke-linecap="round"/>
  <circle cx="195" cy="74" r="15" fill="${t.green}" fill-opacity="0.18" stroke="${t.green}" stroke-width="2"/>
  <polyline points="188,74 193,79 203,68" fill="none" stroke="${t.green}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="224" y="79" fill="${t.text}" font-size="18" font-weight="800"><tspan fill="${t.green}">wy</tspan>pił</text>
  <text x="230" y="130" text-anchor="middle" fill="${t.sub}" font-size="11" font-weight="700">DK · drak op - afsluttet resultat i ét billede</text>`}`,"Datidsaspekt: imperfektiv filmstrimmel vs. perfektivt snapshot")}case"bg_event":{const e=(s||"bg")==="bg",r=e?t.sky:t.amber;return d(`${c(e?"BAGGRUND (NDK) · LANG LØBENDE LINJE":"HÆNDELSE (DK) · SKARPT NEDSLAG",r,e?"mens det stod på":"pludselig skete det")}
  <line x1="24" y1="112" x2="436" y2="112" stroke="${t.border}" stroke-width="1.5"/>
  <g opacity="${e?"1":"0.32"}">
    <path d="M 28 84 Q 58 68, 88 84 T 148 84 T 208 84 T 268 84 T 328 84 T 388 84 T 432 84" fill="none" stroke="${t.sky}" stroke-width="${e?"3.5":"2"}" stroke-linecap="round"/>
    <rect x="30" y="42" width="166" height="24" rx="7" fill="${t.card}" stroke="${t.sky}" stroke-width="1.5"/>
    <text x="113" y="58" text-anchor="middle" fill="${t.text}" font-size="11.5" font-weight="800">gdy ustawał <tspan fill="${t.sky}">(NDK)</tspan></text>
  </g>
  <g opacity="${e?"0.32":"1"}">
    <line x1="296" y1="42" x2="296" y2="112" stroke="${t.amber}" stroke-width="${e?"1.8":"3"}" stroke-dasharray="4,3"/>
    <circle cx="296" cy="84" r="${e?"6":"11"}" fill="${t.amber}" fill-opacity="0.22" stroke="${t.amber}" stroke-width="2.2"/>
    <circle cx="296" cy="84" r="4" fill="${t.amber}"/>
    <rect x="312" y="42" width="126" height="24" rx="7" fill="${t.card}" stroke="${t.amber}" stroke-width="1.5"/>
    <text x="375" y="58" text-anchor="middle" fill="${t.text}" font-size="11.5" font-weight="800">dotarła <tspan fill="${t.amber}">(DK)</tspan></text>
  </g>
  <text x="230" y="134" text-anchor="middle" fill="${t.sub}" font-size="10" font-weight="600">${e?"Baggrunden løber roligt i imperfektiv (NDK)":"Den pludselige begivenhed skærer ind i perfektiv (DK)"}</text>`,"Baggrundsforløb (NDK) krydset af pludselig hændelse (DK)")}case"aspect_fut":{const e=(s||"ndk_fut")==="ndk_fut",r=e?t.sky:t.green;return d(`${c(e?"FREMTID (NDK) · IGANGVÆRENDE PROCES":"FREMTID (DK) · FÆRDIG MÅLSTREG",r,e?"będzie + proces":"præfiks + nutidsform")}
  <line x1="38" y1="98" x2="430" y2="98" stroke="${t.border}" stroke-width="2"/>
  <polygon points="428,93 438,98 428,103" fill="${t.muted}"/>
  <circle cx="52" cy="98" r="6" fill="${t.card}" stroke="${t.sub}" stroke-width="2"/>
  <text x="52" y="118" text-anchor="middle" fill="${t.sub}" font-size="9.5" font-weight="800">NU</text>
  ${e?`
  <path d="M 88 76 Q 118 58, 148 76 T 208 76 T 268 76 T 328 76 T 388 76" fill="none" stroke="${t.sky}" stroke-width="3.2" stroke-linecap="round"/>
  <rect x="148" y="36" width="164" height="28" rx="8" fill="${t.card}" stroke="${t.sky}" stroke-width="1.8"/>
  <text x="230" y="54.5" text-anchor="middle" fill="${t.text}" font-size="13.5" font-weight="800"><tspan fill="${t.sky}">będzie</tspan> pisał</text>
  <text x="245" y="128" text-anchor="middle" fill="${t.sub}" font-size="10" font-weight="600">Vil være i gang med at skrive (åben proces i fremtiden)</text>`:`
  <path d="M 62 94 Q 200 44, 336 94" fill="none" stroke="${t.green}" stroke-width="2.6" stroke-dasharray="5,4"/>
  <line x1="342" y1="42" x2="342" y2="98" stroke="${t.green}" stroke-width="2.6"/>
  <polygon points="342,42 376,52 342,62" fill="${t.green}"/>
  <circle cx="342" cy="98" r="5" fill="${t.green}"/>
  <rect x="132" y="38" width="144" height="28" rx="8" fill="${t.card}" stroke="${t.green}" stroke-width="1.8"/>
  <text x="204" y="56.5" text-anchor="middle" fill="${t.text}" font-size="14" font-weight="800"><tspan fill="${t.green}">na</tspan>pisze</text>
  <text x="245" y="128" text-anchor="middle" fill="${t.sub}" font-size="10" font-weight="600">Vil skrive færdig - skarpt resultat ved målstregen</text>`}`,"Fremtid i imperfektiv proces vs. perfektivt resultat")}case"motion_2way":{const e=(s||"oneway")==="oneway",r=e?t.amber:t.petrolLight;return d(`${c(e?"ÉNVES-BEVÆGELSE · LIGE NU (A → B)":"FREM OG TILBAGE · VANE (A ⇄ B)",r,e?"bestemt retning":"gentaget / flere retninger")}
  <circle cx="64" cy="82" r="22" fill="${t.card}" stroke="${r}" stroke-width="2"/>
  <text x="64" y="87" text-anchor="middle" fill="${t.text}" font-size="15" font-weight="800">A</text>
  <circle cx="396" cy="82" r="22" fill="${t.card}" stroke="${r}" stroke-width="2"/>
  <text x="396" y="87" text-anchor="middle" fill="${t.text}" font-size="15" font-weight="800">B</text>
  ${e?`
  <line x1="94" y1="82" x2="358" y2="82" stroke="${t.amber}" stroke-width="3.5" stroke-linecap="round"/>
  <polygon points="354,74 370,82 354,90" fill="${t.amber}"/>
  <rect x="176" y="42" width="108" height="28" rx="14" fill="${t.card}" stroke="${t.amber}" stroke-width="1.8"/>
  <text x="230" y="60.5" text-anchor="middle" fill="${t.amber}" font-size="14" font-weight="800">idzie</text>
  <text x="230" y="128" text-anchor="middle" fill="${t.sub}" font-size="10.5" font-weight="600">Lige nu på vej fra A til B i én bestemt retning</text>`:`
  <path d="M 92 70 Q 230 34, 362 70" fill="none" stroke="${t.petrolLight}" stroke-width="2.8" stroke-linecap="round"/>
  <polygon points="358,63 370,72 356,75" fill="${t.petrolLight}"/>
  <path d="M 368 94 Q 230 130, 98 94" fill="none" stroke="${t.petrolLight}" stroke-width="2.8" stroke-linecap="round"/>
  <polygon points="102,101 90,92 104,89" fill="${t.petrolLight}"/>
  <rect x="172" y="68" width="116" height="28" rx="14" fill="${t.card}" stroke="${t.petrolLight}" stroke-width="1.8"/>
  <text x="230" y="86.5" text-anchor="middle" fill="${t.petrolLight}" font-size="14" font-weight="800">chodzi</text>
  <text x="230" y="134" text-anchor="middle" fill="${t.sub}" font-size="10" font-weight="600">Går ofte / frem og tilbage mellem A og B</text>`}`,"Bevægelsesverber: én retning (idzie) vs. vane frem og tilbage (chodzi)")}case"loc_dir":{const e=(s||"loc")==="loc",r=e?t.sky:t.amber;return d(`${c(e?"STED (HVOR?) · I RO INDENI RUMMET":"RETNING (HVORHEN?) · IND OVER GRÆNSEN",r,e?"lokativ":"genitiv / akkusativ")}
  <rect x="206" y="38" width="228" height="78" rx="12" fill="${t.card}" stroke="${r}" stroke-width="2.2"/>
  <text x="320" y="55" text-anchor="middle" fill="${t.sub}" font-size="9" font-weight="700" letter-spacing="0.6">RUM / OMRÅDE</text>
  ${e?`
  <circle cx="320" cy="84" r="18" fill="${t.sky}" fill-opacity="0.14" stroke="${t.sky}" stroke-width="1.4" stroke-dasharray="3,3"/>
  <circle cx="320" cy="84" r="7" fill="${t.sky}"/>
  <rect x="22" y="54" width="164" height="46" rx="10" fill="${t.cardDim}" stroke="${t.sky}" stroke-width="1.6"/>
  <text x="104" y="75" text-anchor="middle" fill="${t.text}" font-size="13" font-weight="800">w biurz<tspan fill="${t.sky}">e</tspan></text>
  <text x="104" y="92" text-anchor="middle" fill="${t.sky}" font-size="11" font-weight="700">na północ<tspan fill="${t.text}">y</tspan></text>
  <text x="230" y="135" text-anchor="middle" fill="${t.sub}" font-size="10" font-weight="600">Prikken hviler stille indeni - ingen grænse krydses</text>`:`
  <line x1="170" y1="78" x2="292" y2="78" stroke="${t.amber}" stroke-width="3.2" stroke-linecap="round"/>
  <polygon points="290,71 304,78 290,85" fill="${t.amber}"/>
  <circle cx="318" cy="78" r="6" fill="${t.amber}" fill-opacity="0.3" stroke="${t.amber}" stroke-width="1.8"/>
  <rect x="22" y="54" width="144" height="46" rx="10" fill="${t.cardDim}" stroke="${t.amber}" stroke-width="1.6"/>
  <text x="94" y="75" text-anchor="middle" fill="${t.text}" font-size="13" font-weight="800"><tspan fill="${t.amber}">do</tspan> biura</text>
  <text x="94" y="92" text-anchor="middle" fill="${t.text}" font-size="11" font-weight="700"><tspan fill="${t.amber}">na</tspan> północ</text>
  <text x="230" y="135" text-anchor="middle" fill="${t.sub}" font-size="10" font-weight="600">Pilen krydser væggen ind i rummet eller mod målet</text>`}`,"Sted (hvor?) i ro indeni vs. retning (hvorhen?) ind i rummet")}case"place_pairs":{const e=(s||"static")==="static",r=e?t.petrolLight:t.amber;return d(`${c(e?"STATISK STED · GDZIE? (HVOR?)":"RETNING IND/NED · DOKĄD? (HVORHEN?)",r,e?"i ro":"bevægelse")}
  <!-- Venstre boks: oppe / nede -->
  <rect x="20" y="38" width="136" height="92" rx="10" fill="${t.card}" stroke="${r}" stroke-width="1.8"/>
  <line x1="20" y1="82" x2="156" y2="82" stroke="${t.border}" stroke-width="1.5" stroke-dasharray="4,3"/>
  ${e?`<circle cx="88" cy="102" r="10" fill="${t.petrolLight}" fill-opacity="0.2" stroke="${t.petrolLight}" stroke-width="1.6"/>
             <circle cx="88" cy="102" r="4.5" fill="${t.petrolLight}"/>
             <text x="88" y="64" text-anchor="middle" fill="${t.text}" font-size="13" font-weight="800">na dol<tspan fill="${t.petrolLight}">e</tspan></text>`:`<line x1="88" y1="50" x2="88" y2="96" stroke="${t.amber}" stroke-width="3" stroke-linecap="round"/>
             <polygon points="81,94 88,107 95,94" fill="${t.amber}"/>
             <text x="88" y="122" text-anchor="middle" fill="${t.text}" font-size="13" font-weight="800">na d<tspan fill="${t.amber}">ół</tspan></text>`}

  <!-- Midterboks: i midten / ind i midten -->
  <rect x="170" y="38" width="144" height="92" rx="10" fill="${t.card}" stroke="${r}" stroke-width="1.8"/>
  <rect x="206" y="54" width="72" height="44" rx="8" fill="${t.bg}" stroke="${t.border}" stroke-width="1.6"/>
  ${e?`<circle cx="242" cy="76" r="6" fill="${t.petrolLight}"/>
             <text x="242" y="118" text-anchor="middle" fill="${t.text}" font-size="12.5" font-weight="800">w środk<tspan fill="${t.petrolLight}">u</tspan></text>`:`<line x1="176" y1="76" x2="226" y2="76" stroke="${t.amber}" stroke-width="3" stroke-linecap="round"/>
             <polygon points="224,70 236,76 224,82" fill="${t.amber}"/>
             <text x="242" y="118" text-anchor="middle" fill="${t.text}" font-size="12.5" font-weight="800"><tspan fill="${t.amber}">do</tspan> środka</text>`}

  <!-- Højre boks: spørgeord -->
  <rect x="328" y="38" width="114" height="92" rx="10" fill="${t.card}" stroke="${r}" stroke-width="2"/>
  <text x="385" y="68" text-anchor="middle" fill="${t.sub}" font-size="9.5" font-weight="700">SPØRGEORD</text>
  <text x="385" y="94" text-anchor="middle" fill="${r}" font-size="17" font-weight="800">${e?"gdzie?":"dokąd?"}</text>
  <text x="385" y="114" text-anchor="middle" fill="${t.sub}" font-size="10">${e?"hvor?":"hvorhen?"}</text>`,"Stedspar: na dole/na dół, w środku/do środka, gdzie/dokąd")}case"reflexive":{const e=(s||"own")==="own",r=e?t.green:t.amber;return d(`${c(e?"REFLEKSIV · SWÓJ PEGER HJEM TIL SUBJEKTET":"ANDEN PERSON · JEGO / JEJ PEGER UD",r,e?"sin egen":"en andens")}
  <!-- Subjekt -->
  <rect x="20" y="64" width="96" height="58" rx="10" fill="${t.card}" stroke="${e?t.green:t.border}" stroke-width="${e?"2.2":"1.5"}"/>
  <circle cx="68" cy="83" r="7" fill="${e?t.green:"none"}" fill-opacity="0.25" stroke="${e?t.green:t.sub}" stroke-width="2"/>
  <text x="68" y="109" text-anchor="middle" fill="${t.text}" font-size="11.5" font-weight="800">SUBJEKT</text>

  <!-- Objekt -->
  <rect x="176" y="68" width="108" height="50" rx="10" fill="${t.card}" stroke="${r}" stroke-width="2"/>
  <text x="230" y="91" text-anchor="middle" fill="${r}" font-size="14" font-weight="800">${e?"swój":"jego / jej"}</text>
  <text x="230" y="107" text-anchor="middle" fill="${t.sub}" font-size="9.5" font-weight="700">dom · czas</text>

  <!-- Anden person -->
  <rect x="344" y="64" width="96" height="58" rx="10" fill="${t.card}" stroke="${e?t.border:t.amber}" stroke-width="${e?"1.5":"2.2"}" opacity="${e?"0.35":"1"}"/>
  <circle cx="392" cy="83" r="7" fill="${e?"none":t.amber}" fill-opacity="0.25" stroke="${e?t.sub:t.amber}" stroke-width="2"/>
  <text x="392" y="109" text-anchor="middle" fill="${t.text}" font-size="11" font-weight="800">EN ANDEN</text>

  ${e?`<path d="M 218 66 Q 146 24, 78 58" fill="none" stroke="${t.green}" stroke-width="2.8" stroke-linecap="round"/>
             <polygon points="84,61 70,62 78,51" fill="${t.green}"/>`:`<path d="M 284 93 L 332 93" fill="none" stroke="${t.amber}" stroke-width="3" stroke-linecap="round"/>
             <polygon points="330,87 342,93 330,99" fill="${t.amber}"/>`}`,"Refleksivt pronomen swój vs. jego/jej")}case"past_sam":{const e=(s||"point")==="point",r=e?t.amber:t.purple;return d(`${c(e?"SAM = SELVE PUNKTET · HELT TIL TOPPEN":"SAM = ALENE · UDEN ANDRE",r,e?"før substantiv":"om personen")}
  ${e?`
  <polygon points="40,124 146,44 252,124" fill="${t.card}" stroke="${t.border}" stroke-width="2"/>
  <polygon points="118,65 146,44 174,65" fill="${t.amber}" fill-opacity="0.22" stroke="${t.amber}" stroke-width="2"/>
  <circle cx="146" cy="44" r="6" fill="${t.amber}"/>
  <circle cx="146" cy="44" r="12" fill="none" stroke="${t.amber}" stroke-width="1.5" stroke-dasharray="3,3"/>
  <rect x="266" y="48" width="172" height="66" rx="10" fill="${t.card}" stroke="${t.amber}" stroke-width="2"/>
  <text x="352" y="75" text-anchor="middle" fill="${t.text}" font-size="14.5" font-weight="800">na <tspan fill="${t.amber}">sam</tspan> szczyt</text>
  <text x="352" y="96" text-anchor="middle" fill="${t.amber}" font-size="10.5" font-weight="700">helt op på selve toppen</text>`:`
  <g>
    <polygon points="58,64 136,38 214,64" fill="none" stroke="${t.purple}" stroke-width="2" stroke-linejoin="round"/>
    <rect x="74" y="64" width="124" height="60" rx="4" fill="${t.card}" stroke="${t.purple}" stroke-width="2"/>
    <circle cx="136" cy="84" r="8" fill="${t.purple}" fill-opacity="0.25" stroke="${t.purple}" stroke-width="2"/>
    <path d="M 122 112 C 122 98, 150 98, 150 112" fill="none" stroke="${t.purple}" stroke-width="2" stroke-linecap="round"/>
  </g>
  <rect x="242" y="48" width="196" height="66" rx="10" fill="${t.card}" stroke="${t.purple}" stroke-width="2"/>
  <text x="340" y="75" text-anchor="middle" fill="${t.text}" font-size="15" font-weight="800">mieszka <tspan fill="${t.purple}">sam</tspan></text>
  <text x="340" y="96" text-anchor="middle" fill="${t.purple}" font-size="10.5" font-weight="700">bor alene (uden selskab)</text>`}`,"Ordet sam som selve punktet vs. alene")}case"irrealis":{const e=(s||"real")==="real",r=e?t.green:t.purple;return d(`${c(e?"VIRKELIGHED · FAST JORD (JEŚLI)":"TÆNKT VERDEN · DRØMMESKY (GDYBY ... -ŁBY)",r,e?"åben betingelse":"irrealis / hypotese")}
  ${e?`
  <line x1="28" y1="108" x2="432" y2="108" stroke="${t.green}" stroke-width="3.5" stroke-linecap="round"/>
  <rect x="44" y="54" width="154" height="42" rx="9" fill="${t.card}" stroke="${t.green}" stroke-width="2"/>
  <text x="121" y="79" text-anchor="middle" fill="${t.text}" font-size="14" font-weight="800"><tspan fill="${t.green}">jeśli</tspan> ma czas</text>
  <line x1="208" y1="75" x2="252" y2="75" stroke="${t.green}" stroke-width="2.8"/>
  <polygon points="250,69 262,75 250,81" fill="${t.green}"/>
  <rect x="266" y="54" width="150" height="42" rx="9" fill="${t.card}" stroke="${t.green}" stroke-width="2"/>
  <text x="341" y="79" text-anchor="middle" fill="${t.text}" font-size="14" font-weight="800">przyjdzie</text>
  <text x="230" y="131" text-anchor="middle" fill="${t.sub}" font-size="10" font-weight="600">Realistisk sti - det kan sagtens ske i virkeligheden</text>`:`
  <path d="M 88 96 C 60 96, 56 64, 84 58 C 92 38, 134 36, 150 50 C 174 34, 232 34, 256 50 C 284 36, 336 42, 344 60 C 374 62, 376 96, 344 96 Z" fill="${t.card}" stroke="${t.purple}" stroke-width="2.2" stroke-dasharray="6,4"/>
  <text x="216" y="73" text-anchor="middle" fill="${t.text}" font-size="14.5" font-weight="800"><tspan fill="${t.purple}">gdyby</tspan> miał czas, przyszedł<tspan fill="${t.purple}">by</tspan></text>
  <text x="216" y="90" text-anchor="middle" fill="${t.purple}" font-size="10" font-weight="700">hvis blot ... ville han komme</text>
  <line x1="60" y1="114" x2="400" y2="114" stroke="${t.border}" stroke-width="1.5" stroke-dasharray="3,4"/>
  <text x="230" y="133" text-anchor="middle" fill="${t.sub}" font-size="10" font-weight="600">Svævende drømmesky - -by markerer den tænkte verden</text>`}`,"Real betingelse (jeśli) vs. irrealis (gdyby ... -łby)")}case"threshold":{const e=(s||"high")==="high",r=e?t.green:t.red,i=e?232:356;return d(`${c(e?"HØJ GRAD · INDEN FOR GRÆNSEN (BARDZO)":"OVER GRÆNSEN · FOR MEGET (ZBYT)",r,e?"stadig okay":"grænse brudt!")}
  <!-- Gauge track -->
  <rect x="34" y="62" width="392" height="30" rx="15" fill="${t.card}" stroke="${t.border}" stroke-width="1.8"/>
  <rect x="38" y="66" width="${i}" height="22" rx="11" fill="${r}" fill-opacity="${e?"0.82":"0.85"}"/>

  <!-- Red limit line -->
  <line x1="302" y1="44" x2="302" y2="108" stroke="${t.red}" stroke-width="2.6" stroke-dasharray="4,3"/>
  <text x="302" y="39" text-anchor="middle" fill="${t.red}" font-size="9.5" font-weight="800">GRÆNSE</text>

  <text x="${e?154:210}" y="81" text-anchor="middle" fill="${t.bg}" font-size="13" font-weight="900">${e?"bardzo":"zbyt"}</text>
  <text x="230" y="128" text-anchor="middle" fill="${t.sub}" font-size="10.5" font-weight="600">${e?"bardzo = meget (høj værdi, men stadig inden for grænsen)":"zbyt = for meget (bryder forbi den røde grænse!)"}</text>`,"Gradsmåler: bardzo (meget) vs. zbyt (for meget)")}case"phase":{const e=s||"juz",r={juz:{color:t.green,title:"FASE · JUŻ (ALLEREDE KRYDSET)",note:"forbi punktet",barW:256,dotX:294,label:"już",desc:"Grænsen er allerede passeret tidligere end ventet"},jeszcze:{color:t.sky,title:"FASE · JESZCZE NIE / WCIĄŻ (VENTER STADIG)",note:"før punktet",barW:112,dotX:150,label:"jeszcze nie · wciąż",desc:"Stadig på vej - grænsen er endnu ikke nået"},dopiero:{color:t.amber,title:"FASE · DOPIERO (FØRST NU / LIGE BEGYNDT)",note:"sent / lige startet",barW:204,dotX:242,label:"dopiero",desc:"Først lige passeret - senere eller mindre end ventet"}},i=r[e]||r.juz;return d(`${c(i.title,i.color,i.note)}
  <line x1="38" y1="82" x2="422" y2="82" stroke="${t.border}" stroke-width="6" stroke-linecap="round"/>
  <line x1="38" y1="82" x2="${38+i.barW}" y2="82" stroke="${i.color}" stroke-width="6" stroke-linecap="round"/>

  <!-- Expected threshold -->
  <line x1="230" y1="48" x2="230" y2="108" stroke="${t.muted}" stroke-width="2" stroke-dasharray="4,3"/>
  <text x="230" y="42" text-anchor="middle" fill="${t.sub}" font-size="9" font-weight="700">FORVENTET PUNKT</text>

  <!-- Active marker -->
  <circle cx="${i.dotX}" cy="82" r="10" fill="${i.color}" fill-opacity="0.25" stroke="${i.color}" stroke-width="2.4"/>
  <circle cx="${i.dotX}" cy="82" r="4" fill="${i.color}"/>
  <rect x="${Math.max(24,Math.min(286,i.dotX-75))}" y="96" width="150" height="22" rx="11" fill="${t.card}" stroke="${i.color}" stroke-width="1.6"/>
  <text x="${Math.max(99,Math.min(361,i.dotX))}" y="110.5" text-anchor="middle" fill="${i.color}" font-size="11.5" font-weight="800">${i.label}</text>
  <text x="230" y="136" text-anchor="middle" fill="${t.sub}" font-size="9.5" font-weight="600">${i.desc}</text>`,"Fasetidslinje for już, jeszcze og dopiero")}case"tempo":{const e=s||"soon";return e==="instant"?d(`${c("TEMPO · NATYCHMIAST (NUL FORSINKELSE)",t.amber,"med det samme")}
  <rect x="44" y="54" width="110" height="48" rx="10" fill="${t.card}" stroke="${t.border}" stroke-width="1.6"/>
  <text x="99" y="83" text-anchor="middle" fill="${t.text}" font-size="14" font-weight="800">NU</text>

  <polygon points="228,42 204,80 226,80 214,116 256,72 232,72" fill="${t.amber}"/>

  <rect x="306" y="54" width="110" height="48" rx="10" fill="${t.card}" stroke="${t.amber}" stroke-width="2.2"/>
  <text x="361" y="83" text-anchor="middle" fill="${t.amber}" font-size="13.5" font-weight="800">HANDLING</text>
  <text x="230" y="132" text-anchor="middle" fill="${t.sub}" font-size="10.5" font-weight="600">natychmiast = lynhurtigt, 0 sekunders pause</text>`,"Tempo: natychmiast (nul forsinkelse)"):e==="even"?d(`${c("FOKUS · NAWET (SPOTLIGHT PÅ YDERPUNKTET)",t.purple,"selv / endda")}
  <polygon points="354,34 304,112 404,112" fill="${t.purple}" fill-opacity="0.14"/>
  <circle cx="88" cy="86" r="12" fill="${t.card}" stroke="${t.border}" stroke-width="1.8"/>
  <circle cx="164" cy="86" r="12" fill="${t.card}" stroke="${t.border}" stroke-width="1.8"/>
  <circle cx="240" cy="86" r="12" fill="${t.card}" stroke="${t.border}" stroke-width="1.8"/>
  <circle cx="354" cy="86" r="16" fill="${t.purple}" fill-opacity="0.25" stroke="${t.purple}" stroke-width="2.5"/>
  <circle cx="354" cy="86" r="6" fill="${t.purple}"/>
  <text x="354" y="56" text-anchor="middle" fill="${t.purple}" font-size="13" font-weight="800">nawet</text>
  <text x="230" y="132" text-anchor="middle" fill="${t.sub}" font-size="10.5" font-weight="600">nawet = retter projektørlyset mod det mest uventede led</text>`,"Fokuspartikel: nawet (selv / endda)"):d(`${c("TEMPO · WKRÓTCE (KORT AFSTAND I TID)",t.petrolLight,"snart")}
  <line x1="60" y1="80" x2="400" y2="80" stroke="${t.border}" stroke-width="2"/>
  <circle cx="110" cy="80" r="8" fill="${t.card}" stroke="${t.sub}" stroke-width="2"/>
  <text x="110" y="106" text-anchor="middle" fill="${t.sub}" font-size="10" font-weight="700">NU</text>

  <line x1="122" y1="80" x2="210" y2="80" stroke="${t.petrolLight}" stroke-width="3" stroke-dasharray="5,4"/>
  <polygon points="208,74 220,80 208,86" fill="${t.petrolLight}"/>
  <circle cx="232" cy="80" r="10" fill="${t.petrolLight}" fill-opacity="0.24" stroke="${t.petrolLight}" stroke-width="2.2"/>
  <circle cx="232" cy="80" r="4" fill="${t.petrolLight}"/>
  <rect x="176" y="38" width="112" height="26" rx="13" fill="${t.card}" stroke="${t.petrolLight}" stroke-width="1.8"/>
  <text x="232" y="55" text-anchor="middle" fill="${t.petrolLight}" font-size="13" font-weight="800">wkrótce</text>
  <text x="230" y="132" text-anchor="middle" fill="${t.sub}" font-size="10.5" font-weight="600">wkrótce = kun et kort hop frem på tidslinjen</text>`,"Tempo: wkrótce (snart)")}case"info_flow":{const e=(s||"neutral")==="neutral",i=(e?[{x:20,w:132,word:"Smok",tag:"NOM · kendt",color:t.petrolLight,focus:!1},{x:168,w:112,word:"zjadł",tag:"VERBUM",color:t.sub,focus:!1},{x:296,w:144,word:"owcę",tag:"AKK · NYT FOKUS",color:t.amber,focus:!0}]:[{x:20,w:132,word:"Owcę",tag:"AKK · kendt",color:t.petrolLight,focus:!1},{x:168,w:112,word:"zjadł",tag:"VERBUM",color:t.sub,focus:!1},{x:296,w:144,word:"SMOK",tag:"NOM · NYT FOKUS",color:t.amber,focus:!0}]).map(n=>`
  <rect x="${n.x}" y="44" width="${n.w}" height="62" rx="10" fill="${n.focus?t.card:t.cardDim}" stroke="${n.focus?t.amber:n.color}" stroke-width="${n.focus?"2.4":"1.5"}"/>
  <text x="${n.x+n.w/2}" y="61" text-anchor="middle" fill="${n.focus?t.amber:n.color}" font-size="9" font-weight="800" letter-spacing="0.4">${n.tag}</text>
  <text x="${n.x+n.w/2}" y="89" text-anchor="middle" fill="${t.text}" font-size="17" font-weight="800">${n.word}</text>`).join("");return d(`${c(e?"ORDSTILLING · KENDT (START) → NYT FOKUS (SLUT)":"FOKUSFLYT · KASUS HOLDER ROLLERNE FAST!",t.amber,e?"neutral rækkefølge":"nyt fokus sidst")}
  ${i}
  <line x1="154" y1="75" x2="164" y2="75" stroke="${t.muted}" stroke-width="2"/>
  <line x1="282" y1="75" x2="292" y2="75" stroke="${t.amber}" stroke-width="2.2"/>
  <text x="230" y="130" text-anchor="middle" fill="${t.sub}" font-size="10" font-weight="600">${e?"Kendt udgangspunkt først - det nye fokus lander i slutningen":"Owcę (-ę) er stadig offeret - slutpladsen fremhæver HVEM der gjorde det"}</text>`,"Informationsflow i polsk ordstilling med kasus")}case"premise":{const e=(s||"known")==="known",r=e?t.sky:t.amber;return d(`${c(e?"SKORO · FÆLLES KENDT FAKTUM → KONKLUSION":"PONIEWAŻ · RESULTAT ← NY SKJULT ÅRSAG",r,e?"da vi jo ved...":"fordi (ny info)")}
  ${e?`
  <circle cx="104" cy="82" r="34" fill="${t.card}" stroke="${t.sky}" stroke-width="2.2"/>
  <text x="104" y="79" text-anchor="middle" fill="${t.sky}" font-size="12" font-weight="800">skoro</text>
  <text x="104" y="94" text-anchor="middle" fill="${t.sub}" font-size="9" font-weight="700">kendt faktum</text>

  <line x1="146" y1="82" x2="226" y2="82" stroke="${t.sky}" stroke-width="3" stroke-linecap="round"/>
  <polygon points="224,75 238,82 224,89" fill="${t.sky}"/>

  <rect x="246" y="54" width="188" height="56" rx="10" fill="${t.card}" stroke="${t.sky}" stroke-width="1.8"/>
  <text x="340" y="78" text-anchor="middle" fill="${t.text}" font-size="13.5" font-weight="800">KONKLUSION</text>
  <text x="340" y="96" text-anchor="middle" fill="${t.sub}" font-size="10">naturlig følge</text>
  <text x="230" y="134" text-anchor="middle" fill="${t.sub}" font-size="10" font-weight="600">Bygger på en præmis begge parter allerede kender</text>`:`
  <rect x="26" y="54" width="166" height="56" rx="10" fill="${t.cardDim}" stroke="${t.border}" stroke-width="1.6"/>
  <text x="109" y="78" text-anchor="middle" fill="${t.text}" font-size="13.5" font-weight="800">RESULTAT</text>
  <text x="109" y="96" text-anchor="middle" fill="${t.sub}" font-size="10">det synlige</text>

  <line x1="258" y1="82" x2="206" y2="82" stroke="${t.amber}" stroke-width="3" stroke-linecap="round"/>
  <polygon points="208,75 194,82 208,89" fill="${t.amber}"/>

  <rect x="264" y="54" width="172" height="56" rx="10" fill="${t.card}" stroke="${t.amber}" stroke-width="2.2"/>
  <text x="350" y="78" text-anchor="middle" fill="${t.amber}" font-size="13.5" font-weight="800">ponieważ ...</text>
  <text x="350" y="96" text-anchor="middle" fill="${t.text}" font-size="10" font-weight="700">ny skjult årsag</text>
  <text x="230" y="134" text-anchor="middle" fill="${t.sub}" font-size="10" font-weight="600">Afslører en ny forklaring som modtageren ikke kendte</text>`}`,"Præmis (skoro) vs. ny årsag (ponieważ)")}case"concession":{const e=(s||"contrast")==="contrast",r=e?t.sky:t.green;return d(`${c(e?"MODSÆTNING · ALE (TO MODSATTE RETNINGER)":"INDLØSNING · CHOCIAŻ / MIMO ŻE (GENNEM MUREN)",r,e?"men":"selvom / på trods af")}
  ${e?`
  <line x1="184" y1="78" x2="66" y2="78" stroke="${t.sky}" stroke-width="3.2" stroke-linecap="round"/>
  <polygon points="68,71 54,78 68,85" fill="${t.sky}"/>
  <line x1="276" y1="78" x2="394" y2="78" stroke="${t.amber}" stroke-width="3.2" stroke-linecap="round"/>
  <polygon points="392,71 406,78 392,85" fill="${t.amber}"/>
  <rect x="194" y="56" width="72" height="44" rx="10" fill="${t.card}" stroke="${t.sky}" stroke-width="2"/>
  <text x="230" y="83" text-anchor="middle" fill="${t.text}" font-size="16" font-weight="800">ale</text>
  <text x="230" y="130" text-anchor="middle" fill="${t.sub}" font-size="10.5" font-weight="600">To sider sættes direkte op mod hinanden</text>`:`
  <rect x="218" y="40" width="24" height="72" rx="4" fill="${t.red}" fill-opacity="0.22" stroke="${t.red}" stroke-width="2"/>
  <line x1="50" y1="76" x2="386" y2="76" stroke="${t.green}" stroke-width="3.6" stroke-linecap="round"/>
  <polygon points="384,68 402,76 384,84" fill="${t.green}"/>
  <rect x="64" y="42" width="136" height="24" rx="12" fill="${t.card}" stroke="${t.green}" stroke-width="1.6"/>
  <text x="132" y="58" text-anchor="middle" fill="${t.green}" font-size="11.5" font-weight="800">chociaż · mimo że</text>
  <text x="230" y="130" text-anchor="middle" fill="${t.sub}" font-size="10.5" font-weight="600">Forhindringen står der - men handlingen bryder igennem!</text>`}`,"Modsætning (ale) vs. indrømmelse gennem barriere (chociaż / mimo że)")}case"time_bound":{const e=s||"before";return e==="while"?d(`${c("TIDSGRÆNSE · DOPÓKI (PARALLELT FORLØB)",t.petrolLight,"så længe")}
  <line x1="54" y1="64" x2="386" y2="64" stroke="${t.petrolLight}" stroke-width="4" stroke-linecap="round"/>
  <line x1="54" y1="94" x2="386" y2="94" stroke="${t.sky}" stroke-width="4" stroke-linecap="round"/>
  <rect x="172" y="68" width="116" height="22" rx="11" fill="${t.bg}" stroke="${t.petrolLight}" stroke-width="1.5"/>
  <text x="230" y="82.5" text-anchor="middle" fill="${t.petrolLight}" font-size="11.5" font-weight="800">dopóki</text>
  <text x="230" y="130" text-anchor="middle" fill="${t.sub}" font-size="10.5" font-weight="600">To tilstande løber side om side i samme tidsrum</text>`,"Tidsgrænse: dopóki (så længe, parallelt forløb)"):e==="until"?d(`${c("TIDSGRÆNSE · DOPÓKI NIE (STOPPER VED MUREN)",t.amber,"indtil")}
  <line x1="48" y1="80" x2="314" y2="80" stroke="${t.amber}" stroke-width="4.5" stroke-linecap="round"/>
  <rect x="318" y="42" width="16" height="72" rx="4" fill="${t.red}" fill-opacity="0.28" stroke="${t.red}" stroke-width="2"/>
  <rect x="108" y="46" width="144" height="24" rx="12" fill="${t.card}" stroke="${t.amber}" stroke-width="1.6"/>
  <text x="180" y="62" text-anchor="middle" fill="${t.amber}" font-size="12" font-weight="800">dopóki nie</text>
  <text x="326" y="128" text-anchor="middle" fill="${t.red}" font-size="9.5" font-weight="800">STOP</text>
  <text x="180" y="130" text-anchor="middle" fill="${t.sub}" font-size="10" font-weight="600">Varer ved helt frem til muren stopper forløbet</text>`,"Tidsgrænse: dopóki nie (indtil, stopper ved muren)"):d(`${c("TIDSGRÆNSE · ZANIM (HANDLING FØR MUREN)",t.sky,"før / inden")}
  <rect x="52" y="62" width="170" height="34" rx="10" fill="${t.card}" stroke="${t.sky}" stroke-width="2.2"/>
  <text x="137" y="83" text-anchor="middle" fill="${t.text}" font-size="13.5" font-weight="800"><tspan fill="${t.sky}">zanim</tspan> ... (før)</text>
  <line x1="230" y1="79" x2="294" y2="79" stroke="${t.sky}" stroke-width="2" stroke-dasharray="4,3"/>
  <rect x="308" y="42" width="16" height="72" rx="4" fill="${t.border}" stroke="${t.sub}" stroke-width="1.8"/>
  <text x="316" y="128" text-anchor="middle" fill="${t.sub}" font-size="9.5" font-weight="700">GRÆNSE</text>
  <text x="168" y="130" text-anchor="middle" fill="${t.sub}" font-size="10" font-weight="600">Handlingen når at ske inden grænsen indtræffer</text>`,"Tidsgrænse: zanim (før muren)")}case"count_mass":{const e=s||"mass_gen",r=[{key:"mass_gen",x:16,color:t.sky,title:"MÆNGDE · DUŻO + GENITIV",note:"utællelig masse",phrase:`dużo wod<tspan fill="${t.sky}">y</tspan>`,pill:"dużo + Genitiv",sub:"vand · stof · mængde",icon:`<rect x="54" y="46" width="56" height="22" rx="6" fill="${t.sky}" fill-opacity="0.12" stroke="${t.sky}" stroke-width="1.6"/>
                           <path d="M 58 58 Q 67 52, 76 58 T 94 58 T 106 58" fill="none" stroke="${t.sky}" stroke-width="2" stroke-linecap="round"/>
                           <path d="M 60 63 Q 69 59, 78 63 T 96 63 T 104 63" fill="none" stroke="${t.sky}" stroke-width="1.4" opacity="0.6" stroke-linecap="round"/>`},{key:"count_2_4",x:164,color:t.green,title:"TÆLLELIG · 2–4 (ENKELTE TING)",note:"flertal nominativ",phrase:`trzy kaw<tspan fill="${t.green}">y</tspan>`,pill:"2–4 · tællelig",sub:"3 adskilte kopper",icon:`<circle cx="206" cy="57" r="7.5" fill="${t.green}" fill-opacity="0.22" stroke="${t.green}" stroke-width="1.8"/>
                           <circle cx="230" cy="57" r="7.5" fill="${t.green}" fill-opacity="0.22" stroke="${t.green}" stroke-width="1.8"/>
                           <circle cx="254" cy="57" r="7.5" fill="${t.green}" fill-opacity="0.22" stroke="${t.green}" stroke-width="1.8"/>`},{key:"count_5plus",x:312,color:t.amber,title:"5+ · BLIVER TIL MASSE (GENITIV FLERTAL)",note:"fra 5 skifter kasus",phrase:`pięć <tspan fill="${t.amber}">kaw</tspan>`,pill:"5+ · Genitiv flertal",sub:"klynge / mængde",icon:`<rect x="348" y="45" width="60" height="24" rx="12" fill="${t.amber}" fill-opacity="0.1" stroke="${t.amber}" stroke-width="1.4" stroke-dasharray="3,2"/>
                           <circle cx="364" cy="53" r="4" fill="${t.amber}"/>
                           <circle cx="375" cy="53" r="4" fill="${t.amber}" opacity="0.85"/>
                           <circle cx="386" cy="53" r="4" fill="${t.amber}"/>
                           <circle cx="369" cy="61" r="4" fill="${t.amber}" opacity="0.85"/>
                           <circle cx="381" cy="61" r="4" fill="${t.amber}"/>
                           <circle cx="392" cy="61" r="4" fill="${t.amber}" opacity="0.75"/>`}],i=r.find(o=>o.key===e)||r[0],n=r.map(o=>{const l=o.key===i.key,x=o.x+66;return`
  <g opacity="${l?"1":"0.32"}">
    <rect x="${o.x}" y="34" width="132" height="100" rx="10" fill="${l?t.card:t.cardDim}" stroke="${l?o.color:t.border}" stroke-width="${l?"2.2":"1.2"}"/>
    ${l?`<rect x="${o.x+14}" y="34" width="104" height="3.5" rx="1.75" fill="${o.color}"/>`:""}
    ${o.icon}
    <text x="${x}" y="90" text-anchor="middle" font-size="14.5" font-weight="800" fill="${t.text}">${o.phrase}</text>
    <rect x="${o.x+12}" y="98" width="108" height="18" rx="9" fill="${l?o.color:t.borderMuted}" fill-opacity="${l?"0.18":"0.6"}"/>
    <text x="${x}" y="110.5" text-anchor="middle" font-size="9" font-weight="700" fill="${l?o.color:t.sub}">${o.pill}</text>
    <text x="${x}" y="128" text-anchor="middle" font-size="9" font-weight="600" fill="${t.sub}">${o.sub}</text>
  </g>`}).join("");return d(`${c(i.title,i.color,i.note)}${n}`,"Mængde og tællelighed på polsk: dużo + genitiv, 2–4 og 5+ i genitiv flertal")}case"pro_drop":{const e=(s||"hidden")==="hidden",r=e?t.petrolLight:t.amber;return d(`${c(e?"PRO-DROP · ENDELSEN BÆRER PERSONEN":'KONTRAST · EKSPLICIT "JA" I SPOTLIGHT',r,e?"neutral tale":"betoning & modsætning")}
  ${e?`
  <rect x="22" y="50" width="84" height="54" rx="10" fill="${t.cardDim}" stroke="${t.border}" stroke-width="1.6" stroke-dasharray="5,4"/>
  <text x="64" y="69" text-anchor="middle" fill="${t.muted}" font-size="9" font-weight="700" letter-spacing="0.5">SKJULT</text>
  <text x="64" y="90" text-anchor="middle" fill="${t.muted}" font-size="16" font-weight="800">(ja)</text>

  <path d="M 108 62 Q 168 28, 224 54" fill="none" stroke="${t.petrolLight}" stroke-width="2.2" stroke-dasharray="4,3"/>
  <polygon points="218,56 229,57 223,48" fill="${t.petrolLight}"/>

  <rect x="132" y="50" width="154" height="54" rx="10" fill="${t.card}" stroke="${t.petrolLight}" stroke-width="2.2"/>
  <text x="209" y="67" text-anchor="middle" fill="${t.petrolLight}" font-size="9" font-weight="800">ENDELSEN = JEG</text>
  <text x="209" y="91" text-anchor="middle" fill="${t.text}" font-size="18" font-weight="800">pij<tspan fill="${t.petrolLight}">ę</tspan></text>

  <rect x="302" y="50" width="134" height="54" rx="10" fill="${t.cardDim}" stroke="${t.border}" stroke-width="1.5"/>
  <text x="369" y="67" text-anchor="middle" fill="${t.sub}" font-size="9" font-weight="700">OBJEKT</text>
  <text x="369" y="91" text-anchor="middle" fill="${t.text}" font-size="17" font-weight="800">kawę</text>

  <text x="230" y="130" text-anchor="middle" fill="${t.sub}" font-size="10" font-weight="600">Verbets endelse -ę bærer allerede personen - (ja) udelades</text>`:`
  <polygon points="74,30 20,114 128,114" fill="${t.amber}" fill-opacity="0.14"/>
  <rect x="24" y="50" width="100" height="54" rx="10" fill="${t.card}" stroke="${t.amber}" stroke-width="2.5"/>
  <text x="74" y="67" text-anchor="middle" fill="${t.amber}" font-size="9" font-weight="800" letter-spacing="0.5">SPOTLIGHT</text>
  <text x="74" y="92" text-anchor="middle" fill="${t.amber}" font-size="20" font-weight="900">JA</text>

  <rect x="140" y="50" width="124" height="54" rx="10" fill="${t.card}" stroke="${t.border}" stroke-width="1.6"/>
  <text x="202" y="67" text-anchor="middle" fill="${t.sub}" font-size="9" font-weight="700">VERBUM</text>
  <text x="202" y="91" text-anchor="middle" fill="${t.text}" font-size="17" font-weight="800">pij<tspan fill="${t.amber}">ę</tspan></text>

  <rect x="280" y="50" width="156" height="54" rx="10" fill="${t.cardDim}" stroke="${t.red}" stroke-width="1.8" stroke-dasharray="5,3"/>
  <text x="358" y="67" text-anchor="middle" fill="${t.red}" font-size="9" font-weight="800">KONTRAST</text>
  <text x="358" y="91" text-anchor="middle" fill="${t.text}" font-size="16" font-weight="800">, <tspan fill="${t.red}">nie</tspan> ty</text>

  <text x="230" y="130" text-anchor="middle" fill="${t.sub}" font-size="10" font-weight="600">JA siges højt når personen fremhæves mod en anden</text>`}`,"Skjult pronomen i verbets endelse vs. eksplicit kontrast med JA")}case"sie_3roles":{const e=s||"self",r=[{key:"self",x:16,color:t.green,title:"SIĘ · TILBAGE TIL SIG SELV",note:"refleksiv",phrase:`myję <tspan fill="${t.green}">się</tspan>`,pill:"sig selv",sub:"handling vender hjem",icon:`<circle cx="72" cy="51" r="6" fill="${t.green}" fill-opacity="0.25" stroke="${t.green}" stroke-width="1.8"/>
                           <path d="M 62 67 C 62 59, 82 59, 82 67" fill="none" stroke="${t.green}" stroke-width="1.8" stroke-linecap="round"/>
                           <path d="M 85 50 C 107 43, 107 69, 88 63" fill="none" stroke="${t.green}" stroke-width="2" stroke-linecap="round"/>
                           <polygon points="90,58 82,62 89,67" fill="${t.green}"/>`},{key:"mutual",x:164,color:t.sky,title:"SIĘ · HINANDEN (A ⇄ B)",note:"gensidig",phrase:`spotykamy <tspan fill="${t.sky}">się</tspan>`,pill:"hinanden",sub:"to parter mødes",icon:`<circle cx="196" cy="51" r="5.5" fill="${t.sky}" fill-opacity="0.22" stroke="${t.sky}" stroke-width="1.7"/>
                           <path d="M 188 67 C 188 59, 204 59, 204 67" fill="none" stroke="${t.sky}" stroke-width="1.7" stroke-linecap="round"/>
                           <circle cx="264" cy="51" r="5.5" fill="${t.sky}" fill-opacity="0.22" stroke="${t.sky}" stroke-width="1.7"/>
                           <path d="M 256 67 C 256 59, 272 59, 272 67" fill="none" stroke="${t.sky}" stroke-width="1.7" stroke-linecap="round"/>
                           <line x1="211" y1="53" x2="245" y2="53" stroke="${t.sky}" stroke-width="1.8"/>
                           <polygon points="243,49 250,53 243,57" fill="${t.sky}"/>
                           <line x1="249" y1="62" x2="215" y2="62" stroke="${t.sky}" stroke-width="1.8"/>
                           <polygon points="217,58 210,62 217,66" fill="${t.sky}"/>`},{key:"impersonal",x:312,color:t.purple,title:'SIĘ · ANONYMT "MAN"',note:"upersonlig",phrase:`tu <tspan fill="${t.purple}">się</tspan> mówi`,pill:"man / generelt",sub:"ingen bestemt person",icon:`<circle cx="378" cy="56" r="13" fill="${t.purple}" fill-opacity="0.1" stroke="${t.purple}" stroke-width="2" stroke-dasharray="4,3"/>
                           <circle cx="378" cy="56" r="4" fill="none" stroke="${t.purple}" stroke-width="1.6"/>`}],i=r.find(o=>o.key===e)||r[0],n=r.map(o=>{const l=o.key===i.key,x=o.x+66;return`
  <g opacity="${l?"1":"0.32"}">
    <rect x="${o.x}" y="34" width="132" height="100" rx="10" fill="${l?t.card:t.cardDim}" stroke="${l?o.color:t.border}" stroke-width="${l?"2.2":"1.2"}"/>
    ${l?`<rect x="${o.x+14}" y="34" width="104" height="3.5" rx="1.75" fill="${o.color}"/>`:""}
    ${o.icon}
    <text x="${x}" y="90" text-anchor="middle" font-size="13.5" font-weight="800" fill="${t.text}">${o.phrase}</text>
    <rect x="${o.x+16}" y="98" width="100" height="18" rx="9" fill="${l?o.color:t.borderMuted}" fill-opacity="${l?"0.18":"0.6"}"/>
    <text x="${x}" y="110.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="${l?o.color:t.sub}">${o.pill}</text>
    <text x="${x}" y="128" text-anchor="middle" font-size="9" font-weight="600" fill="${t.sub}">${o.sub}</text>
  </g>`}).join("");return d(`${c(i.title,i.color,i.note)}${n}`,"Tre roller for się: sig selv, hinanden og upersonligt man")}case"passive_state":{const e=(s||"state")==="state",r=e?t.sky:t.amber;return d(`${c(e?"TILSTAND · SĄ ZAMKNIĘTE (ER LUKKEDE)":"HÆNDELSE · ZOSTAŁY ZAMKNIĘTE (BLEV LUKKET)",r,e?"statisk billede":"selve skiftet")}
  <g opacity="${e?"1":"0.30"}">
    <rect x="18" y="36" width="206" height="98" rx="10" fill="${e?t.card:t.cardDim}" stroke="${e?t.sky:t.border}" stroke-width="${e?"2.2":"1.2"}"/>
    <!-- Lukket dør i ro -->
    <rect x="34" y="48" width="40" height="58" rx="3" fill="${t.sky}" fill-opacity="0.16" stroke="${t.sky}" stroke-width="2"/>
    <rect x="40" y="54" width="28" height="20" rx="2" fill="none" stroke="${t.sky}" stroke-width="1.2" opacity="0.6"/>
    <circle cx="67" cy="80" r="2.6" fill="${t.sky}"/>
    <line x1="30" y1="106" x2="78" y2="106" stroke="${t.border}" stroke-width="2"/>

    <text x="148" y="66" text-anchor="middle" fill="${t.sky}" font-size="13" font-weight="800">są</text>
    <text x="148" y="84" text-anchor="middle" fill="${t.text}" font-size="14" font-weight="800">zamknięt<tspan fill="${t.sky}">e</tspan></text>
    <rect x="88" y="94" width="120" height="19" rx="9.5" fill="${t.sky}" fill-opacity="0.18"/>
    <text x="148" y="107" text-anchor="middle" fill="${t.sky}" font-size="9.5" font-weight="800">TILSTAND (być)</text>
    <text x="121" y="126" text-anchor="middle" fill="${t.sub}" font-size="9">Døren står lukket i ro</text>
  </g>

  <g opacity="${e?"0.30":"1"}">
    <rect x="236" y="36" width="206" height="98" rx="10" fill="${e?t.cardDim:t.card}" stroke="${e?t.border:t.amber}" stroke-width="${e?"1.2":"2.2"}"/>
    <!-- Dør der lukker med bevægelsespil -->
    <rect x="252" y="48" width="40" height="58" rx="3" fill="none" stroke="${t.border}" stroke-width="1.6" stroke-dasharray="3,2"/>
    <polygon points="252,48 282,55 282,99 252,106" fill="${t.amber}" fill-opacity="0.22" stroke="${t.amber}" stroke-width="2"/>
    <path d="M 304 60 Q 300 76, 286 78" fill="none" stroke="${t.amber}" stroke-width="2.4" stroke-linecap="round"/>
    <polygon points="289,73 280,78 289,83" fill="${t.amber}"/>
    <line x1="248" y1="106" x2="296" y2="106" stroke="${t.border}" stroke-width="2"/>

    <text x="369" y="66" text-anchor="middle" fill="${t.amber}" font-size="13" font-weight="800">zostały</text>
    <text x="369" y="84" text-anchor="middle" fill="${t.text}" font-size="14" font-weight="800">zamknięt<tspan fill="${t.amber}">e</tspan></text>
    <rect x="309" y="94" width="120" height="19" rx="9.5" fill="${t.amber}" fill-opacity="0.18"/>
    <text x="369" y="107" text-anchor="middle" fill="${t.amber}" font-size="9.5" font-weight="800">HÆNDELSE (zostać)</text>
    <text x="339" y="126" text-anchor="middle" fill="${t.sub}" font-size="9">Selve øjeblikket den blev lukket</text>
  </g>`,"Passiv tilstand (są zamknięte) vs. hændelse (zostały zamknięte)")}case"near_far":{const e=(s||"near")==="near",r=e?t.green:t.amber;return d(`${c(e?"NÆR · PEGER TÆT PÅ (TEN / TA / TO)":"FJERN · PEGER OVER AFSTAND (TAMTEN / TAMTA / TAMTO)",r,e?"lige her":"derovre")}
  <!-- Grundlinje -->
  <line x1="28" y1="112" x2="432" y2="112" stroke="${t.border}" stroke-width="1.5"/>

  <!-- Taler (venstre) -->
  <circle cx="52" cy="66" r="8" fill="${t.card}" stroke="${r}" stroke-width="2"/>
  <path d="M 39 98 C 39 80, 65 80, 65 98" fill="${t.card}" stroke="${r}" stroke-width="2"/>
  <line x1="60" y1="84" x2="80" y2="78" stroke="${r}" stroke-width="2.6" stroke-linecap="round"/>
  <text x="52" y="109" text-anchor="middle" fill="${t.sub}" font-size="8.5" font-weight="700">TALER</text>

  ${e?`
  <!-- Kort pil til nær boks -->
  <line x1="84" y1="77" x2="118" y2="77" stroke="${t.green}" stroke-width="3" stroke-linecap="round"/>
  <polygon points="116,71 128,77 116,83" fill="${t.green}"/>

  <rect x="132" y="44" width="146" height="62" rx="10" fill="${t.card}" stroke="${t.green}" stroke-width="2.2"/>
  <text x="205" y="61" text-anchor="middle" fill="${t.green}" font-size="9.5" font-weight="800">NÆR (HER)</text>
  <text x="205" y="83" text-anchor="middle" fill="${t.text}" font-size="16" font-weight="800">ten / ta / to</text>
  <text x="205" y="99" text-anchor="middle" fill="${t.sub}" font-size="9.5">denne / dette</text>

  <g opacity="0.26">
    <rect x="306" y="50" width="130" height="52" rx="10" fill="${t.cardDim}" stroke="${t.border}" stroke-width="1.4" stroke-dasharray="4,3"/>
    <text x="371" y="80" text-anchor="middle" fill="${t.sub}" font-size="12.5" font-weight="700">tamten ...</text>
  </g>
  <text x="230" y="133" text-anchor="middle" fill="${t.sub}" font-size="10" font-weight="600">Kort afstand - tingen er lige inden for rækkevidde</text>`:`
  <g opacity="0.26">
    <rect x="122" y="56" width="108" height="48" rx="10" fill="${t.cardDim}" stroke="${t.border}" stroke-width="1.4"/>
    <text x="176" y="84" text-anchor="middle" fill="${t.sub}" font-size="12.5" font-weight="700">ten / ta / to</text>
  </g>

  <!-- Lang bue over afstanden til fjern boks -->
  <path d="M 82 74 Q 186 24, 266 64" fill="none" stroke="${t.amber}" stroke-width="2.8" stroke-dasharray="6,4" stroke-linecap="round"/>
  <polygon points="260,68 274,69 266,57" fill="${t.amber}"/>

  <rect x="276" y="44" width="162" height="62" rx="10" fill="${t.card}" stroke="${t.amber}" stroke-width="2.2"/>
  <text x="357" y="61" text-anchor="middle" fill="${t.amber}" font-size="9.5" font-weight="800">FJERN (DEROVRE)</text>
  <text x="357" y="83" text-anchor="middle" fill="${t.text}" font-size="13.5" font-weight="800"><tspan fill="${t.amber}">tam</tspan>ten / <tspan fill="${t.amber}">tam</tspan>ta / <tspan fill="${t.amber}">tam</tspan>to</text>
  <text x="357" y="99" text-anchor="middle" fill="${t.sub}" font-size="9.5">den derovre</text>
  <text x="230" y="133" text-anchor="middle" fill="${t.sub}" font-size="10" font-weight="600">Præfikset tam- ("der") forlænger pegefingeren over afstanden</text>`}`,"Påpegende pronominer: nær (ten/ta/to) vs. fjern (tamten/tamta/tamto)")}case"social_pan":{const e=(s||"ty")==="ty",r=e?t.green:t.purple,i=(n,o,l)=>`
  <circle cx="${n}" cy="${o-8}" r="6.5" fill="${l}" fill-opacity="0.2" stroke="${l}" stroke-width="1.9"/>
  <path d="M ${n-10} ${o+12} C ${n-10} ${o+1}, ${n+10} ${o+1}, ${n+10} ${o+12}" fill="none" stroke="${l}" stroke-width="1.9" stroke-linecap="round"/>`;return d(`${c(e?"UFORMEL NÆRHED · TY (2. PERSON)":"HØFLIG AFSTAND · PAN / PANI (3. PERSON)",r,e?"venner & familie":"formel tiltale")}
  ${e?`
  <!-- Tæt fælles cirkel -->
  <rect x="28" y="42" width="154" height="72" rx="36" fill="${t.green}" fill-opacity="0.10" stroke="${t.green}" stroke-width="2"/>
  ${i(82,77,t.green)}
  ${i(128,77,t.green)}
  <text x="105" y="106" text-anchor="middle" fill="${t.green}" font-size="9" font-weight="800">TÆT CIRKEL</text>

  <rect x="206" y="42" width="232" height="72" rx="10" fill="${t.card}" stroke="${t.green}" stroke-width="2.2"/>
  <text x="322" y="61" text-anchor="middle" fill="${t.green}" font-size="9.5" font-weight="800" letter-spacing="0.5">TY · 2. PERSON</text>
  <text x="322" y="85" text-anchor="middle" fill="${t.text}" font-size="16.5" font-weight="800">Co pij<tspan fill="${t.green}">esz</tspan>?</text>
  <text x="322" y="103" text-anchor="middle" fill="${t.sub}" font-size="9.5">Direkte du-form uden afstand</text>
  <text x="230" y="134" text-anchor="middle" fill="${t.sub}" font-size="10" font-weight="600">Uformel tiltale bruger 2. person ental (-sz)</text>`:`
  <!-- Adskilte cirkler med høflig afstand -->
  <circle cx="52" cy="76" r="24" fill="${t.card}" stroke="${t.purple}" stroke-width="1.8"/>
  ${i(52,76,t.purple)}
  <line x1="82" y1="76" x2="144" y2="76" stroke="${t.purple}" stroke-width="1.8" stroke-dasharray="4,3"/>
  <polygon points="86,72 78,76 86,80" fill="${t.purple}"/>
  <polygon points="140,72 148,76 140,80" fill="${t.purple}"/>
  <text x="113" y="68" text-anchor="middle" fill="${t.purple}" font-size="8.5" font-weight="800">AFSTAND</text>
  <circle cx="174" cy="76" r="24" fill="${t.card}" stroke="${t.purple}" stroke-width="1.8"/>
  ${i(174,76,t.purple)}

  <rect x="214" y="42" width="224" height="72" rx="10" fill="${t.card}" stroke="${t.purple}" stroke-width="2.2"/>
  <text x="326" y="61" text-anchor="middle" fill="${t.purple}" font-size="9.5" font-weight="800" letter-spacing="0.5">PAN / PANI · 3. PERSON</text>
  <text x="326" y="85" text-anchor="middle" fill="${t.text}" font-size="15.5" font-weight="800">Co Pani pij<tspan fill="${t.purple}">e</tspan>?</text>
  <text x="326" y="103" text-anchor="middle" fill="${t.sub}" font-size="9.5">Verbet bøjes som han/hun</text>
  <text x="230" y="134" text-anchor="middle" fill="${t.sub}" font-size="10" font-weight="600">Høflig tiltale holder respektfuld afstand med 3. person</text>`}`,"Social tiltale: uformel ty (2. person) vs. høflig Pan/Pani (3. person)")}case"modals_pl":{const e=(s||"must_can")==="must_can",r=e?t.amber:t.purple,i=[{y:40,word:"muszę",label:"skal (pres)",w:214,col:t.red},{y:69,word:"mogę",label:"kan (evne)",w:168,col:t.sky},{y:98,word:"chcę",label:"vil (vilje)",w:136,col:t.green}];return d(`${c(e?"MODALVERBER · PRES, EVNE & VILJE":"HØFLIG BØN · BLØD KONJUNKTIV-BRO (-BY)",r,e?"direkte kraft":"blødt & respektfuldt")}
  ${e?`
  ${i.map(n=>`
  <text x="86" y="${n.y+15}" text-anchor="end" fill="${t.text}" font-size="13.5" font-weight="800">${n.word}</text>
  <rect x="98" y="${n.y}" width="234" height="22" rx="11" fill="${t.card}" stroke="${t.border}" stroke-width="1.4"/>
  <rect x="101" y="${n.y+3}" width="${n.w}" height="16" rx="8" fill="${n.col}" fill-opacity="0.82"/>
  <text x="344" y="${n.y+14.5}" fill="${n.col}" font-size="10.5" font-weight="700">${n.label}</text>`).join("")}
  <text x="230" y="136" text-anchor="middle" fill="${t.sub}" font-size="10" font-weight="600">Direkte indre motorer + infinitiv: muszę / mogę / chcę</text>`:`
  <rect x="24" y="68" width="76" height="44" rx="10" fill="${t.card}" stroke="${t.border}" stroke-width="1.6"/>
  <text x="62" y="94" text-anchor="middle" fill="${t.text}" font-size="13" font-weight="800">JEG</text>

  <rect x="360" y="68" width="76" height="44" rx="10" fill="${t.card}" stroke="${t.purple}" stroke-width="1.8"/>
  <text x="398" y="94" text-anchor="middle" fill="${t.purple}" font-size="11.5" font-weight="800">PAN / PANI</text>

  <path d="M 102 78 Q 230 20, 354 78" fill="none" stroke="${t.purple}" stroke-width="3" stroke-dasharray="6,4" stroke-linecap="round"/>
  <polygon points="348,82 360,81 353,71" fill="${t.purple}"/>

  <rect x="128" y="48" width="204" height="32" rx="16" fill="${t.card}" stroke="${t.purple}" stroke-width="2"/>
  <text x="230" y="68.5" text-anchor="middle" fill="${t.text}" font-size="14" font-weight="800">Czy mógł<tspan fill="${t.purple}">by</tspan> Pan…?</text>

  <text x="230" y="132" text-anchor="middle" fill="${t.sub}" font-size="10" font-weight="600">Endelsen -by bøjer kravet til en blød, høflig anmodning</text>`}`,"Polske modalverber (muszę, mogę, chcę) vs. høflig bøn (Czy mógłby Pan…?)")}case"neg_rel":{const e=(s||"double_neg")==="double_neg",r=e?t.red:t.amber;return d(`${c(e?"DOBBELT NÆGTELSE · LEDDENE FORSTÆRKER HINANDEN":"RELATIVBRO · KTÓRY MATCHER KØN & KASUS",r,e?"nikt + nic + nie":"bro mellem sætninger")}
  ${e?`
  <!-- Kæde af forbundne røde nægtelsespiller -->
  <line x1="134" y1="74" x2="170" y2="74" stroke="${t.red}" stroke-width="3"/>
  <circle cx="152" cy="74" r="9" fill="${t.bg}" stroke="${t.red}" stroke-width="1.8"/>
  <text x="152" y="78" text-anchor="middle" fill="${t.red}" font-size="12" font-weight="900">+</text>

  <line x1="286" y1="74" x2="322" y2="74" stroke="${t.red}" stroke-width="3"/>
  <circle cx="304" cy="74" r="9" fill="${t.bg}" stroke="${t.red}" stroke-width="1.8"/>
  <text x="304" y="78" text-anchor="middle" fill="${t.red}" font-size="12" font-weight="900">+</text>

  <rect x="22" y="50" width="114" height="48" rx="24" fill="${t.card}" stroke="${t.red}" stroke-width="2.2"/>
  <text x="79" y="73" text-anchor="middle" fill="${t.red}" font-size="16" font-weight="800">nikt</text>
  <text x="79" y="89" text-anchor="middle" fill="${t.sub}" font-size="9.5">ingen</text>

  <rect x="172" y="50" width="114" height="48" rx="24" fill="${t.card}" stroke="${t.red}" stroke-width="2.2"/>
  <text x="229" y="73" text-anchor="middle" fill="${t.red}" font-size="16" font-weight="800">nic</text>
  <text x="229" y="89" text-anchor="middle" fill="${t.sub}" font-size="9.5">intet</text>

  <rect x="322" y="50" width="116" height="48" rx="24" fill="${t.card}" stroke="${t.red}" stroke-width="2.2"/>
  <text x="380" y="73" text-anchor="middle" fill="${t.text}" font-size="15" font-weight="800"><tspan fill="${t.red}">nie</tspan> wie</text>
  <text x="380" y="89" text-anchor="middle" fill="${t.sub}" font-size="9.5">ved ikke</text>

  <path d="M 79 102 Q 230 120, 380 102" fill="none" stroke="${t.red}" stroke-width="1.8" stroke-dasharray="4,3"/>
  <text x="230" y="134" text-anchor="middle" fill="${t.sub}" font-size="10" font-weight="600">Nægtelser ophæver ikke hinanden - de forstærker samme nej</text>`:`
  <!-- Række 1: Hankøn (sky) -->
  <rect x="24" y="38" width="144" height="34" rx="8" fill="${t.card}" stroke="${t.sky}" stroke-width="2"/>
  <text x="96" y="59" text-anchor="middle" fill="${t.text}" font-size="13.5" font-weight="800">dom <tspan fill="${t.sky}" font-size="10">(hankøn)</tspan></text>

  <path d="M 172 55 Q 222 36, 268 55" fill="none" stroke="${t.sky}" stroke-width="2.5"/>
  <polygon points="264,50 274,56 263,59" fill="${t.sky}"/>

  <rect x="276" y="38" width="160" height="34" rx="8" fill="${t.card}" stroke="${t.sky}" stroke-width="2"/>
  <text x="356" y="59" text-anchor="middle" fill="${t.text}" font-size="14" font-weight="800">któr<tspan fill="${t.sky}">y</tspan> <tspan fill="${t.sub}" font-size="10">· NOM</tspan></text>

  <!-- Række 2: Hunkøn (amber) -->
  <rect x="24" y="82" width="144" height="34" rx="8" fill="${t.card}" stroke="${t.amber}" stroke-width="2"/>
  <text x="96" y="103" text-anchor="middle" fill="${t.text}" font-size="13.5" font-weight="800">kawa <tspan fill="${t.amber}" font-size="10">(hunkøn)</tspan></text>

  <path d="M 172 99 Q 222 80, 268 99" fill="none" stroke="${t.amber}" stroke-width="2.5"/>
  <polygon points="264,94 274,100 263,103" fill="${t.amber}"/>

  <rect x="276" y="82" width="160" height="34" rx="8" fill="${t.card}" stroke="${t.amber}" stroke-width="2"/>
  <text x="356" y="103" text-anchor="middle" fill="${t.text}" font-size="14" font-weight="800">któr<tspan fill="${t.amber}">ą</tspan> <tspan fill="${t.sub}" font-size="10">· AKK</tspan></text>

  <text x="230" y="135" text-anchor="middle" fill="${t.sub}" font-size="10" font-weight="600">który / którą arver substantivets køn og tager ledsætningens kasus</text>`}`,"Dobbelt nægtelse (nikt + nic + nie) vs. relativbro (który / którą)")}default:{const e=String(p||"diagram").replace(/[<>&"]/g,"");return d(`${c("POLSK SANSNING · DIAGRAM",t.petrolLight,e)}
  <rect x="130" y="48" width="200" height="58" rx="10" fill="${t.card}" stroke="${t.petrolLight}" stroke-width="1.8"/>
  <circle cx="164" cy="77" r="10" fill="${t.petrolLight}" fill-opacity="0.22" stroke="${t.petrolLight}" stroke-width="2"/>
  <text x="242" y="74" text-anchor="middle" fill="${t.text}" font-size="13" font-weight="800">Visuel kontrast</text>
  <text x="242" y="92" text-anchor="middle" fill="${t.sub}" font-size="10">${e}</text>`,"Polsk grammatikdiagram")}}}const j=[...Z,...X],J="polsk_sansning_completed_v1",Y="polsk_sansning_da_support_v1",U='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>',et='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',rt='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',F='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',it='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',V='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>';function Q(){try{const p=sessionStorage.getItem(J);return new Set(p?JSON.parse(p):[])}catch{return new Set}}function ot(p){const s=Q();s.add(p);try{sessionStorage.setItem(J,JSON.stringify([...s]))}catch{}}function lt(){try{const p=localStorage.getItem(Y);return p===null?!0:p==="true"}catch{return!0}}function nt(p){try{localStorage.setItem(Y,p?"true":"false")}catch{}}function C(p){return(p||"").replace(/\*\*(.*?)\*\*/g,"<strong>$1</strong>").replace(/\*(.*?)\*/g,"<em>$1</em>")}function st(){if(document.getElementById("polsk-sansning-styles"))return;const p=document.createElement("style");p.id="polsk-sansning-styles",p.textContent=`
        .pls-wrap {
            max-width: 960px;
            margin: 0 auto;
            padding: 1.25rem 1rem 3.5rem;
            color: #e2e8f0;
            font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }
        .pls-topbar {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.75rem;
            margin-bottom: 1.25rem;
            padding-bottom: 0.85rem;
            border-bottom: 1px solid rgba(203, 213, 225, 0.13);
        }
        .pls-btn-ghost {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            background: #1a212b;
            color: #cbd5e1;
            border: 1px solid rgba(203, 213, 225, 0.16);
            border-radius: 8px;
            padding: 0.48rem 0.85rem;
            font-size: 0.86rem;
            font-weight: 600;
            cursor: pointer;
            transition: background 0.15s, border-color 0.15s;
        }
        .pls-btn-ghost:hover {
            background: #232d3b;
            border-color: rgba(203, 213, 225, 0.3);
        }
        .pls-support-toggle {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            background: #1a212b;
            color: #94a3b8;
            border: 1px solid rgba(203, 213, 225, 0.18);
            border-radius: 999px;
            padding: 0.42rem 0.9rem;
            font-size: 0.83rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.15s;
        }
        .pls-support-toggle.is-on {
            background: rgba(43, 110, 120, 0.24);
            border-color: #3d8b96;
            color: #7ec4ce;
        }
        .pls-hero {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 14px;
            padding: 1.35rem 1.5rem;
            margin-bottom: 1.25rem;
        }
        .pls-kicker {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            font-size: 0.76rem;
            font-weight: 700;
            letter-spacing: 0.06em;
            text-transform: uppercase;
            color: #7ec4ce;
            margin-bottom: 0.45rem;
        }
        .pls-hero h1 {
            margin: 0 0 0.4rem;
            font-size: 1.55rem;
            font-weight: 800;
            color: #f8fafc;
            letter-spacing: -0.01em;
        }
        .pls-hero p {
            margin: 0;
            color: #94a3b8;
            font-size: 0.94rem;
            line-height: 1.55;
            max-width: 68ch;
        }
        .pls-realms-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
            gap: 1rem;
        }
        .pls-realm-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 13px;
            padding: 1.15rem 1.2rem;
            display: flex;
            flex-direction: column;
            gap: 0.65rem;
            transition: border-color 0.15s, transform 0.15s;
        }
        .pls-realm-card:hover {
            border-color: #3d8b96;
            transform: translateY(-1px);
        }
        .pls-realm-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.5rem;
        }
        .pls-realm-num {
            font-size: 0.75rem;
            font-weight: 800;
            color: #fbbf24;
            background: rgba(251, 191, 36, 0.12);
            border: 1px solid rgba(251, 191, 36, 0.28);
            border-radius: 6px;
            padding: 0.16rem 0.5rem;
        }
        .pls-realm-progress {
            font-size: 0.76rem;
            font-weight: 700;
            color: #94a3b8;
        }
        .pls-realm-progress.is-done {
            color: #4ade80;
        }
        .pls-realm-title {
            margin: 0;
            font-size: 1.08rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .pls-realm-sub {
            margin: 0;
            font-size: 0.85rem;
            color: #94a3b8;
        }
        .pls-realm-steps {
            display: flex;
            flex-wrap: wrap;
            gap: 0.32rem;
            margin-top: 0.15rem;
        }
        .pls-step-chip {
            font-size: 0.73rem;
            color: #cbd5e1;
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.12);
            border-radius: 6px;
            padding: 0.18rem 0.48rem;
        }
        .pls-step-chip.is-done {
            border-color: rgba(74, 222, 128, 0.4);
            color: #86efac;
        }
        .pls-realm-foot {
            margin-top: auto;
            padding-top: 0.55rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.5rem;
            border-top: 1px solid rgba(203, 213, 225, 0.09);
        }
        .pls-story-pill {
            display: inline-flex;
            align-items: center;
            gap: 0.35rem;
            background: transparent;
            border: none;
            color: #94a3b8;
            font-size: 0.77rem;
            font-weight: 600;
            cursor: pointer;
            padding: 0.2rem 0;
        }
        .pls-story-pill:hover {
            color: #7ec4ce;
        }
        .pls-btn-primary {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            background: #2b6e78;
            color: #f8fafc;
            border: 1px solid #3d8b96;
            border-radius: 8px;
            padding: 0.48rem 0.9rem;
            font-size: 0.85rem;
            font-weight: 700;
            cursor: pointer;
            transition: background 0.15s;
        }
        .pls-btn-primary:hover {
            background: #35838f;
        }

        /* Slim Realm Lab */
        .pls-realm-nav {
            display: flex;
            flex-wrap: wrap;
            gap: 0.4rem;
            margin-bottom: 1rem;
        }
        .pls-realm-tab {
            background: #1a212b;
            color: #94a3b8;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 8px;
            padding: 0.38rem 0.72rem;
            font-size: 0.8rem;
            font-weight: 700;
            cursor: pointer;
        }
        .pls-realm-tab.is-active {
            background: #e2e8f0;
            color: #0f172a;
            border-color: #e2e8f0;
        }
        .pls-lab-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 14px;
            padding: 1.35rem;
        }
        .pls-visual-path {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.4rem;
            margin-bottom: 1.15rem;
            padding-bottom: 0.9rem;
            border-bottom: 1px solid rgba(203, 213, 225, 0.11);
        }
        .pls-path-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.35rem;
            background: #1a212b;
            color: #94a3b8;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 999px;
            padding: 0.34rem 0.78rem;
            font-size: 0.8rem;
            font-weight: 700;
            cursor: pointer;
        }
        .pls-path-btn.is-active {
            background: rgba(43, 110, 120, 0.28);
            border-color: #4c9ba6;
            color: #f8fafc;
        }
        .pls-path-btn.is-done {
            border-color: rgba(74, 222, 128, 0.45);
            color: #86efac;
        }
        .pls-path-arrow {
            color: #475569;
            font-size: 0.85rem;
            user-select: none;
        }
        .pls-station-head {
            margin-bottom: 0.9rem;
        }
        .pls-station-badge {
            display: inline-block;
            font-size: 0.74rem;
            font-weight: 800;
            color: #fbbf24;
            letter-spacing: 0.04em;
            text-transform: uppercase;
            margin-bottom: 0.25rem;
        }
        .pls-station-title {
            margin: 0;
            font-size: 1.25rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .pls-mode-row {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin-bottom: 0.95rem;
        }
        .pls-mode-btn {
            background: #1a212b;
            color: #cbd5e1;
            border: 1px solid rgba(203, 213, 225, 0.18);
            border-radius: 9px;
            padding: 0.5rem 0.95rem;
            font-size: 0.88rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.15s;
        }
        .pls-mode-btn.is-active {
            background: #2b6e78;
            border-color: #4c9ba6;
            color: #ffffff;
        }
        .pls-svg-stage {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 11px;
            padding: 0.65rem;
            margin-bottom: 0.85rem;
            transition: box-shadow 0.25s, border-color 0.25s;
        }
        .pls-svg-stage svg {
            display: block;
            width: 100%;
            max-width: 520px;
            height: auto;
            margin: 0 auto;
        }
        .pls-svg-stage.pls-mirror-flash {
            border-color: #fbbf24;
            box-shadow: 0 0 0 3px rgba(251, 191, 36, 0.22);
        }
        .pls-example-bar {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.65rem;
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.12);
            border-left: 3px solid #2b6e78;
            border-radius: 9px;
            padding: 0.72rem 0.95rem;
            margin-bottom: 0.75rem;
        }
        .pls-example-sentence {
            font-size: 1.02rem;
            color: #f8fafc;
            line-height: 1.45;
        }
        .pls-example-sentence strong {
            color: #7ec4ce;
        }
        .pls-why-box {
            background: rgba(16, 20, 25, 0.75);
            border: 1px solid rgba(126, 196, 206, 0.28);
            border-radius: 9px;
            padding: 0.75rem 0.95rem;
            margin-bottom: 1rem;
            font-size: 0.88rem;
            color: #cbd5e1;
            line-height: 1.5;
        }
        .pls-why-box strong {
            color: #fde68a;
        }

        /* Prøv selv */
        .pls-try-box {
            margin-top: 1.15rem;
            padding-top: 1.05rem;
            border-top: 1px solid rgba(203, 213, 225, 0.12);
        }
        .pls-try-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 0.65rem;
        }
        .pls-try-tag {
            font-size: 0.76rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #fbbf24;
        }
        .pls-try-count {
            font-size: 0.8rem;
            font-weight: 700;
            color: #94a3b8;
        }
        .pls-try-prompt {
            font-size: 0.93rem;
            color: #cbd5e1;
            margin: 0 0 0.5rem;
            line-height: 1.45;
        }
        .pls-try-sentence {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-left: 3px solid #fbbf24;
            border-radius: 8px;
            padding: 0.7rem 0.95rem;
            font-size: 1.02rem;
            font-weight: 600;
            color: #f8fafc;
            margin-bottom: 0.8rem;
        }
        .pls-options {
            display: flex;
            flex-wrap: wrap;
            gap: 0.55rem;
            margin-bottom: 0.8rem;
        }
        .pls-opt-btn {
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
        .pls-opt-btn:hover:not(:disabled) {
            background: #243040;
            border-color: #7ec4ce;
        }
        .pls-opt-btn.is-correct {
            background: rgba(34, 197, 94, 0.2);
            border-color: #4ade80;
            color: #bbf7d0;
        }
        .pls-opt-btn.is-wrong {
            background: rgba(239, 68, 68, 0.18);
            border-color: #f87171;
            color: #fecaca;
        }
        .pls-feedback {
            border-radius: 9px;
            padding: 0.78rem 0.95rem;
            font-size: 0.89rem;
            line-height: 1.5;
            margin-bottom: 0.75rem;
        }
        .pls-feedback.is-ok {
            background: rgba(34, 197, 94, 0.12);
            border: 1px solid rgba(74, 222, 128, 0.35);
            color: #dcfce7;
        }
        .pls-feedback.is-err {
            background: rgba(239, 68, 68, 0.12);
            border: 1px solid rgba(248, 113, 113, 0.35);
            color: #fee2e2;
        }
        .pls-mirror-cue {
            margin-top: 0.35rem;
            font-size: 0.81rem;
            font-weight: 700;
            color: #fbbf24;
        }
        .pls-bridge-reveal {
            margin-top: 1.1rem;
            background: rgba(43, 110, 120, 0.16);
            border: 1px solid #3d8b96;
            border-radius: 11px;
            padding: 1rem 1.15rem;
        }
        .pls-bridge-reveal.is-ending {
            background: rgba(34, 197, 94, 0.11);
            border-color: rgba(74, 222, 128, 0.45);
        }
        .pls-bridge-lines p {
            margin: 0 0 0.35rem;
            font-size: 0.91rem;
            color: #e2e8f0;
            line-height: 1.48;
        }
        .pls-bridge-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 0.6rem;
            margin-top: 0.8rem;
        }
    `,document.head.appendChild(p)}function dt(p,s,e={}){st();let r=lt(),i=null,n=0;const l=(e&&e.subPath?String(e.subPath).toLowerCase():"").match(/flade[-_]?([1-6])/);l&&(i=Number(l[1])-1);let x=null,m=!1,g=0,h=null,A=!1;function P(S,v=0){i=S,n=v,x=j[S].stations[v].modes[0].key,m=!1,g=0,h=null,A=!1,L()}function B(S){n=S,x=j[i].stations[S].modes[0].key,m=!1,g=0,h=null,A=!1,L()}function L(){const S=Q();p.innerHTML="";const v=document.createElement("div");v.className="pls-wrap";const b=document.createElement("div");b.className="pls-topbar";const $=document.createElement("div");$.style.cssText="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;";const R=document.createElement("button");if(R.type="button",R.className="pls-btn-ghost",R.innerHTML=i===null?`${U}<span>${r?"Tilbage":"Powrót"}</span>`:`${U}<span>${r?"Alle 6 polske flader":"Wszystkie 6 obszarów"}</span>`,R.onclick=()=>{i===null?s("polsk_hub"):(i=null,L())},$.appendChild(R),i===null){const a=document.createElement("button");a.type="button",a.className="pls-btn-ghost",a.innerHTML=`<span>${r?"Ord og min sansning (polsk) →":"Słowa i zmysły (PL) →"}</span>`,a.onclick=()=>s("polsk_ord_sansning"),$.appendChild(a);const u=document.createElement("button");u.type="button",u.className="pls-btn-ghost",u.innerHTML=`<span>${r?"Dansk udgave →":"Wersja duńska →"}</span>`,u.onclick=()=>s("grammatik_sansning"),$.appendChild(u);const z=document.createElement("a");z.className="pls-btn-ghost",z.href="polsk_grammatik_vejledning.html",z.target="_blank",z.rel="noopener",z.style.textDecoration="none",z.title="Åbn brugervejledningen i en ny fane",z.innerHTML=`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg><span>${r?"Brugervejledning":"Instrukcja"}</span>`,$.appendChild(z)}const D=document.createElement("button");D.type="button",D.className=`pls-support-toggle ${r?"is-on":""}`,D.innerHTML=`${it}<span>${r?"Dansk støtte: til":"Tylko po polsku"}</span>`,D.onclick=()=>{r=!r,nt(r),L()},b.appendChild($),b.appendChild(D),v.appendChild(b),i===null?H(v,S):W(v,S),p.appendChild(v)}function H(S,v){const b=j.reduce((a,u)=>a+u.stations.length,0),$=j.reduce((a,u)=>a+u.stations.filter(z=>v.has(z.id)).length,0),R=document.createElement("div");R.className="pls-hero",R.innerHTML=`
            <div class="pls-kicker">POLSK · 6 HOVEDFLADER · ${$} / ${b} STATIONER</div>
            <h1>${r?"Grammatik og min sansning af verden - polsk":"Gramatyka i moje zmysły - polski"}</h1>
            <p>${r?"Mærk hvordan polsk grammatik giver mening i rum, bevægelse og roller - fra køn, magnet-pakker og kasus til aspekt (film vs. foto), lokativ og nuancer. Et kognitivt supplement til de tre polske eventyr.":"Poczuj sens polskiej gramatyki w przestrzeni, ruchu i rolach - od rodzaju i przypadków po aspekt, miejscownik i niuanse."}</p>
        `,S.appendChild(R);const D=document.createElement("div");D.className="pls-realms-grid",j.forEach((a,u)=>{const z=a.stations.filter(O=>v.has(O.id)).length,I=document.createElement("div");I.className="pls-realm-card",I.innerHTML=`
                <div class="pls-realm-head">
                    <span class="pls-realm-num">${r?`Flade ${a.num}`:`Obszar ${a.num}`}</span>
                    <span class="pls-realm-progress ${z===a.stations.length?"is-done":""}">${z} / ${a.stations.length}</span>
                </div>
                <h2 class="pls-realm-title">${r?a.titleDa:a.titlePl}</h2>
                <p class="pls-realm-sub">${r?a.subtitleDa:a.titlePl}</p>
                <div class="pls-realm-steps">
                    ${a.stations.map((O,G)=>`
                        <span class="pls-step-chip ${v.has(O.id)?"is-done":""}">${O.num} ${a.pathLabels[G]}</span>
                    `).join("")}
                </div>
                <div class="pls-realm-foot">
                    <button type="button" class="pls-story-pill" data-open-story="${a.storyRef.id}" data-story-step="${a.storyRef.step}">
                        ${F}<span>${a.storyRef.label}</span>
                    </button>
                    <button type="button" class="pls-btn-primary" data-open-realm="${u}">
                        <span>${r?"Åbn bane":"Otwórz"}</span>${V}
                    </button>
                </div>
            `,I.querySelector("[data-open-realm]").onclick=()=>P(u,0),I.querySelector("[data-open-story]").onclick=()=>{s("hc_andersen_eventyr",{subPath:`${a.storyRef.id}/${a.storyRef.step}`})},D.appendChild(I)}),S.appendChild(D)}function W(S,v){const b=j[i],$=b.stations[n];(!x||!$.modes.some(f=>f.key===x))&&(x=$.modes[0].key);const R=$.modes.find(f=>f.key===x)||$.modes[0],D=document.createElement("div");D.className="pls-realm-nav",j.forEach((f,w)=>{const N=document.createElement("button");N.type="button",N.className=`pls-realm-tab ${w===i?"is-active":""}`,N.textContent=`${f.num}. ${r?f.titleDa:f.titlePl}`,N.onclick=()=>P(w,0),D.appendChild(N)}),S.appendChild(D);const a=document.createElement("div");a.className="pls-lab-card";const u=document.createElement("div");u.className="pls-visual-path",b.stations.forEach((f,w)=>{if(w>0){const k=document.createElement("span");k.className="pls-path-arrow",k.textContent="→",u.appendChild(k)}const N=v.has(f.id),E=document.createElement("button");E.type="button",E.className=`pls-path-btn ${w===n?"is-active":""} ${N?"is-done":""}`,E.innerHTML=`${N?et:""}<span>${f.num} ${b.pathLabels[w]}</span>`,E.onclick=()=>B(w),u.appendChild(E)}),a.appendChild(u);const z=document.createElement("div");z.className="pls-station-head",z.innerHTML=`
            <span class="pls-station-badge">Station ${$.num} · ${r?b.titleDa:b.titlePl}</span>
            <h2 class="pls-station-title">${r?$.titleDa:$.titlePl}</h2>
        `,a.appendChild(z);const I=document.createElement("div");I.className="pls-mode-row",$.modes.forEach(f=>{const w=document.createElement("button");w.type="button",w.className=`pls-mode-btn ${f.key===x?"is-active":""}`,w.textContent=r?f.labelDa:f.labelPl,w.onclick=()=>{x=f.key,L()},I.appendChild(w)}),a.appendChild(I);const O=document.createElement("div");O.className="pls-svg-stage",O.id="pls-svg-stage",O.innerHTML=tt($.svgType,x),a.appendChild(O);const G=document.createElement("div");if(G.className="pls-example-bar",G.innerHTML=`
            <div class="pls-example-sentence">${C(R.sentencePl)}</div>
            <button type="button" class="pls-btn-ghost" id="pls-why-btn">
                ${rt}<span>${r?m?"Skjul forklaring":"Hvorfor?":m?"Ukryj":"Dlaczego?"}</span>
            </button>
        `,G.querySelector("#pls-why-btn").onclick=()=>{m=!m,L()},a.appendChild(G),m){const f=document.createElement("div");f.className="pls-why-box",f.innerHTML=C(r?R.whyDa:R.whyPl),a.appendChild(f)}const _=$.quickTasks||[],M=_[g],K=document.createElement("div");if(K.className="pls-try-box",!A&&M){K.innerHTML=`
                <div class="pls-try-head">
                    <span class="pls-try-tag">${r?"Prøv selv":"Spróbuj sam"}</span>
                    <span class="pls-try-count">${g+1} / ${_.length}</span>
                </div>
                <p class="pls-try-prompt">${C(r?M.promptDa:M.promptPl)}</p>
                <div class="pls-try-sentence">${C(M.sentencePl)}</div>
                <div class="pls-options" id="pls-options"></div>
                <div id="pls-fb-slot"></div>
            `;const f=K.querySelector("#pls-options"),w=K.querySelector("#pls-fb-slot");if(M.options.forEach((N,E)=>{const k=document.createElement("button");k.type="button",k.className="pls-opt-btn",k.textContent=N,h&&(k.disabled=!0,E===M.correct?k.classList.add("is-correct"):E===h.selectedIdx&&k.classList.add("is-wrong")),k.onclick=()=>{if(h)return;const y=E===M.correct;if(h={selectedIdx:E,isCorrect:y},!y&&M.targetMode&&(x=M.targetMode),L(),!y&&M.targetMode){const T=document.getElementById("pls-svg-stage");T&&(T.classList.add("pls-mirror-flash"),setTimeout(()=>T.classList.remove("pls-mirror-flash"),1200))}},f.appendChild(k)}),h){const N=document.createElement("div");N.className=`pls-feedback ${h.isCorrect?"is-ok":"is-err"}`;const E=r?M.feedbackDa:M.feedbackPl;N.innerHTML=`
                    <div>${C(E)}</div>
                    ${h.isCorrect?"":`<div class="pls-mirror-cue">↑ ${r?"Se mønstret fremhævet i diagrammet ovenfor":"Zobacz wzór na diagramie powyżej"}</div>`}
                `,w.appendChild(N);const k=document.createElement("button");k.type="button",k.className="pls-btn-primary";const y=g>=_.length-1;k.innerHTML=`<span>${y?r?"Fuldfør station":"Zakończ stację":r?"Næste opgave":"Następne zadanie"}</span>${V}`,k.onclick=()=>{y?(ot($.id),A=!0,h=null):(g++,h=null),L()},w.appendChild(k)}}if(a.appendChild(K),A||v.has($.id)){const f=document.createElement("div");f.className=`pls-bridge-reveal ${$.isEnding?"is-ending":""}`;const w=n<b.stations.length-1,N=i<j.length-1;f.innerHTML=`
                <div class="pls-bridge-lines">
                    ${($.bridgeLines||[]).map(y=>`<p>${C(y)}</p>`).join("")}
                </div>
                <div class="pls-bridge-actions" id="pls-bridge-actions"></div>
            `;const E=f.querySelector("#pls-bridge-actions");if(w){const y=b.stations[n+1],T=document.createElement("button");T.type="button",T.className="pls-btn-primary",T.innerHTML=`<span>${r?`Næste station: ${y.num} ${y.titleDa}`:`Następna stacja: ${y.num}`}</span>${V}`,T.onclick=()=>B(n+1),E.appendChild(T)}else if(N){const y=j[i+1],T=document.createElement("button");T.type="button",T.className="pls-btn-primary",T.innerHTML=`<span>${r?`Videre til Flade ${y.num}: ${y.titleDa}`:`Dalej: Obszar ${y.num}`}</span>${V}`,T.onclick=()=>P(i+1,0),E.appendChild(T)}if(A){const y=document.createElement("button");y.type="button",y.className="pls-btn-ghost",y.textContent=r?"Prøv stationen igen":"Powtórz stację",y.onclick=()=>{g=0,h=null,A=!1,L()},E.appendChild(y)}const k=document.createElement("button");k.type="button",k.className="pls-btn-ghost",k.innerHTML=`${F}<span>${r?`Se i eventyret: ${b.storyRef.label}`:b.storyRef.label}</span>`,k.onclick=()=>{s("hc_andersen_eventyr",{subPath:`${b.storyRef.id}/${b.storyRef.step}`})},E.appendChild(k),a.appendChild(f)}S.appendChild(a)}L()}export{dt as renderPolskGrammatikSansningView};
