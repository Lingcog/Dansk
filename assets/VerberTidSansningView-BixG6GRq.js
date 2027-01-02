import{h as N,g as P}from"./translations-bundle-D79NwlJG.js";const e={bg:"#0f151d",card:"#151a21",line:"rgba(203, 213, 225, 0.28)",muted:"#94a3b8",petrol:"#4c9ba6",petrolLight:"#7ec4ce",petrolDark:"#2b6e78",verbRed:"#c94a57",verbRedBg:"rgba(143, 36, 50, 0.35)",err:"#f87171",errBg:"rgba(239, 68, 68, 0.16)"};function V(o="nutid",m=""){const s=o==="nutid",i=o==="datid",n=o==="foernutid",t=o==="foerdatid",k=o==="hoeflig";return`
    <svg viewBox="0 0 640 205" width="100%" style="display:block; max-height:220px;" role="img" aria-label="Tidslinje med de 4 tider">
      <defs>
        <marker id="vtArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="${e.line}"/>
        </marker>
        <marker id="vtArrowPetrol" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="${e.petrolLight}"/>
        </marker>
      </defs>

      <!-- Hovedtidslinje -->
      <line x1="36" y1="138" x2="604" y2="138" stroke="${e.line}" stroke-width="2.5" marker-end="url(#vtArrow)" />
      <text x="40" y="164" fill="${e.muted}" font-size="11" font-weight="700">FORTID</text>
      <text x="546" y="164" fill="${e.muted}" font-size="11" font-weight="700">FREMTID</text>

      <!-- NU-søjle (referencepunkt) -->
      <line x1="450" y1="32" x2="450" y2="152" stroke="${s?e.petrolLight:"rgba(203,213,225,0.22)"}" stroke-width="${s?3:1.5}" stroke-dasharray="${s?"none":"4 4"}" />
      <circle cx="450" cy="138" r="${s?11:7}" fill="${s?e.petrolDark:e.bg}" stroke="${s?e.petrolLight:e.muted}" stroke-width="2.5" />
      <text x="450" y="24" text-anchor="middle" fill="${s?e.petrolLight:e.muted}" font-size="12" font-weight="800">NU</text>
      ${s?`
        <rect x="394" y="42" width="112" height="28" rx="8" fill="${e.petrolDark}" stroke="${e.petrolLight}" stroke-width="1.5" />
        <text x="450" y="60" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">kører</text>
      `:""}

      <!-- 2. DATID: Lukket punkt i fortiden -->
      <g opacity="${i?1:.35}">
        <circle cx="245" cy="138" r="${i?11:7}" fill="${i?e.verbRed:e.bg}" stroke="${i?"#fff":e.muted}" stroke-width="2.5" />
        <line x1="318" y1="112" x2="318" y2="154" stroke="${i?e.verbRed:e.muted}" stroke-width="2" stroke-dasharray="3 3" />
        <rect x="195" y="78" width="100" height="28" rx="8" fill="${i?e.verbRedBg:e.card}" stroke="${i?e.verbRed:e.line}" stroke-width="1.5" />
        <text x="245" y="96" text-anchor="middle" fill="${i?"#fff":e.muted}" font-size="12" font-weight="800">kørte</text>
        <text x="245" y="164" text-anchor="middle" fill="${i?"#fecaca":e.muted}" font-size="10.5" font-weight="700">Afsluttet punkt</text>
      </g>

      <!-- 3. FØRNUTID: Bro fra fortid ind i NU -->
      <g opacity="${n?1:.3}">
        <path d="M 270 132 Q 360 66 440 130" fill="none" stroke="${n?e.petrolLight:e.muted}" stroke-width="${n?3.5:2}" marker-end="url(#vtArrowPetrol)" />
        <rect x="305" y="48" width="110" height="28" rx="8" fill="${n?e.petrolDark:e.card}" stroke="${n?e.petrolLight:e.line}" stroke-width="1.5" />
        <text x="360" y="66" text-anchor="middle" fill="${n?"#fff":e.muted}" font-size="12" font-weight="800">har kørt</text>
      </g>

      <!-- 4. FØRDATID: Før et andet punkt i fortiden -->
      <g opacity="${t?1:.3}">
        <circle cx="105" cy="138" r="${t?10:6}" fill="${t?e.petrolDark:e.bg}" stroke="${t?e.petrolLight:e.muted}" stroke-width="2" />
        <path d="M 115 132 Q 175 88 234 131" fill="none" stroke="${t?e.petrolLight:e.muted}" stroke-width="${t?3:1.8}" stroke-dasharray="6 4" marker-end="url(#vtArrowPetrol)" />
        <rect x="64" y="54" width="118" height="28" rx="8" fill="${t?e.petrolDark:e.card}" stroke="${t?e.petrolLight:e.line}" stroke-width="1.5" />
        <text x="123" y="72" text-anchor="middle" fill="${t?"#fff":e.muted}" font-size="12" font-weight="800">havde kørt</text>
        <text x="105" y="164" text-anchor="middle" fill="${t?e.petrolLight:e.muted}" font-size="10.5" font-weight="700">Før-før</text>
      </g>

      <!-- HØFLIG DATID: Blød social afstand ved NU -->
      ${k?`
        <path d="M 450 132 Q 495 72 548 110" fill="none" stroke="${e.petrolLight}" stroke-width="2.5" stroke-dasharray="5 4" />
        <rect x="468" y="44" width="150" height="30" rx="9" fill="${e.petrolDark}" stroke="${e.petrolLight}" stroke-width="1.5" />
        <text x="543" y="63" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="800">Jeg ville lige spørge...</text>
        <text x="543" y="92" text-anchor="middle" fill="${e.petrolLight}" font-size="10.5" font-weight="700">Blød høflig afstand nu</text>
      `:""}

      ${m?`
        <rect x="40" y="175" width="560" height="24" rx="7" fill="${e.errBg}" stroke="${e.err}" stroke-width="1" />
        <text x="320" y="191" text-anchor="middle" fill="${e.err}" font-size="11" font-weight="700">${m}</text>
      `:""}
    </svg>
  `}function U(o="punkt",m=""){const s=o==="punkt",i=o==="bro";return`
    <svg viewBox="0 0 640 198" width="100%" style="display:block; max-height:215px;" role="img" aria-label="Punktet mod broen">
      <!-- Tidslinje -->
      <line x1="40" y1="132" x2="600" y2="132" stroke="${e.line}" stroke-width="2.5" />
      <circle cx="485" cy="132" r="9" fill="${i?e.petrolDark:e.bg}" stroke="${i?e.petrolLight:e.muted}" stroke-width="2.5" />
      <text x="485" y="158" text-anchor="middle" fill="${i?e.petrolLight:e.muted}" font-size="12" font-weight="800">NU</text>

      <!-- PUNKTET (Datid) -->
      <g opacity="${s?1:.28}">
        <circle cx="175" cy="132" r="14" fill="${e.verbRed}" stroke="#fff" stroke-width="2.5" />
        <!-- Mur mellem fortid og nu -->
        <line x1="330" y1="68" x2="330" y2="150" stroke="${e.verbRed}" stroke-width="3" stroke-dasharray="6 4" />
        <rect x="85" y="42" width="180" height="44" rx="10" fill="${e.verbRedBg}" stroke="${e.verbRed}" stroke-width="1.5" />
        <text x="175" y="61" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="800">PUNKTET · Datid</text>
        <text x="175" y="77" text-anchor="middle" fill="#fecaca" font-size="10.5" font-weight="600">i går · i 2022 · lukket tid</text>
      </g>

      <!-- BROEN (Førnutid) -->
      <g opacity="${i?1:.28}">
        <circle cx="215" cy="132" r="7" fill="${e.petrolDark}" stroke="${e.petrolLight}" stroke-width="2" />
        <path d="M 222 128 Q 350 48 475 126" fill="none" stroke="${e.petrolLight}" stroke-width="4" />
        <line x1="295" y1="132" x2="295" y2="96" stroke="${e.petrol}" stroke-width="2" />
        <line x1="350" y1="132" x2="350" y2="88" stroke="${e.petrol}" stroke-width="2" />
        <line x1="405" y1="132" x2="405" y2="96" stroke="${e.petrol}" stroke-width="2" />
        <rect x="260" y="24" width="210" height="44" rx="10" fill="${e.petrolDark}" stroke="${e.petrolLight}" stroke-width="1.5" />
        <text x="365" y="43" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="800">BROEN · Førnutid (har/er)</text>
        <text x="365" y="59" text-anchor="middle" fill="#e2f5f7" font-size="10.5" font-weight="600">i dag · i 3 år · stadig gyldigt nu</text>
      </g>

      ${m?`
        <rect x="40" y="168" width="560" height="24" rx="7" fill="${e.errBg}" stroke="${e.err}" stroke-width="1" />
        <text x="320" y="184" text-anchor="middle" fill="${e.err}" font-size="11" font-weight="700">${m}</text>
      `:""}
    </svg>
  `}function J(o="bagud",m=""){const s=o==="bagud",i=o==="fremad",n=o==="nutid_fremtid";return`
    <svg viewBox="0 0 640 198" width="100%" style="display:block; max-height:215px;" role="img" aria-label="Ugespejl og fremtidspil">
      <defs>
        <marker id="vtArrL" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="${e.verbRed}"/>
        </marker>
        <marker id="vtArrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="${e.petrolLight}"/>
        </marker>
      </defs>

      <!-- Midterlinje NU -->
      <line x1="320" y1="24" x2="320" y2="152" stroke="${e.line}" stroke-width="2" stroke-dasharray="4 4" />
      <circle cx="320" cy="122" r="10" fill="${e.card}" stroke="#fff" stroke-width="2.5" />
      <text x="320" y="150" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="800">NU (i dag)</text>

      <!-- BAGUD: i + -s (datid) -->
      <g opacity="${s?1:.28}">
        <path d="M 304 122 L 130 122" stroke="${e.verbRed}" stroke-width="3.5" marker-end="url(#vtArrL)" />
        <rect x="44" y="42" width="212" height="52" rx="11" fill="${e.verbRedBg}" stroke="${e.verbRed}" stroke-width="1.5" />
        <text x="150" y="64" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">i mandags (-s)</text>
        <text x="150" y="82" text-anchor="middle" fill="#fecaca" font-size="11" font-weight="600">Fortid → kræver DATID</text>
      </g>

      <!-- FREMAD: på + ugedag (nutid/fremtid) -->
      <g opacity="${i?1:.28}">
        <path d="M 336 122 L 510 122" stroke="${e.petrolLight}" stroke-width="3.5" marker-end="url(#vtArrR)" />
        <rect x="384" y="42" width="212" height="52" rx="11" fill="${e.petrolDark}" stroke="${e.petrolLight}" stroke-width="1.5" />
        <text x="490" y="64" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">på mandag</text>
        <text x="490" y="82" text-anchor="middle" fill="#e2f5f7" font-size="11" font-weight="600">Fremtid → NUTID (rejser / mødes)</text>
      </g>

      <!-- NUTID SOM FREMTID -->
      ${n?`
        <rect x="148" y="34" width="344" height="58" rx="12" fill="${e.petrolDark}" stroke="${e.petrolLight}" stroke-width="1.8" />
        <text x="320" y="58" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="800">Jeg rejser (nutid)  +  i morgen (fremtid)</text>
        <text x="320" y="78" text-anchor="middle" fill="#e2f5f7" font-size="11" font-weight="600">Tidsmarkøren bærer fremtiden — verbet bliver i nutid</text>
        <path d="M 336 122 L 510 122" stroke="${e.petrolLight}" stroke-width="3.5" marker-end="url(#vtArrR)" />
      `:""}

      ${m?`
        <rect x="40" y="168" width="560" height="24" rx="7" fill="${e.errBg}" stroke="${e.err}" stroke-width="1" />
        <text x="320" y="184" text-anchor="middle" fill="${e.err}" font-size="11" font-weight="700">${m}</text>
      `:""}
    </svg>
  `}function C(o="har",m=""){const s=o==="har",i=o==="er";return`
    <svg viewBox="0 0 640 198" width="100%" style="display:block; max-height:215px;" role="img" aria-label="Har mod er">
      <defs>
        <marker id="vtArrEr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="${e.petrolLight}"/>
        </marker>
      </defs>

      <!-- VENSTRE: HAR (Handling på stedet) -->
      <g opacity="${s?1:.28}">
        <rect x="42" y="28" width="256" height="126" rx="14" fill="${s?e.verbRedBg:e.card}" stroke="${s?e.verbRed:e.line}" stroke-width="1.8" />
        <text x="170" y="54" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="800">HAR · Handling på stedet</text>
        <!-- Cirkel-loop på stedet -->
        <circle cx="170" cy="100" r="24" fill="none" stroke="${e.verbRed}" stroke-width="3" stroke-dasharray="115 24" />
        <circle cx="170" cy="100" r="6" fill="#fff" />
        <text x="170" y="142" text-anchor="middle" fill="#fecaca" font-size="11" font-weight="600">har spist · har læst · har sovet</text>
      </g>

      <!-- HØJRE: ER (Bevægelse / skift A -> B) -->
      <g opacity="${i?1:.28}">
        <rect x="342" y="28" width="256" height="126" rx="14" fill="${i?e.petrolDark:e.card}" stroke="${i?e.petrolLight:e.line}" stroke-width="1.8" />
        <text x="470" y="54" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="800">ER · Flytning / skift (A → B)</text>
        <circle cx="392" cy="100" r="11" fill="${e.bg}" stroke="${e.petrolLight}" stroke-width="2" />
        <text x="392" y="104" text-anchor="middle" fill="#fff" font-size="10" font-weight="800">A</text>
        <line x1="470" y1="74" x2="470" y2="124" stroke="rgba(255,255,255,0.35)" stroke-width="2" stroke-dasharray="4 4" />
        <path d="M 408 100 L 526 100" stroke="${e.petrolLight}" stroke-width="3.5" marker-end="url(#vtArrEr)" />
        <circle cx="548" cy="100" r="11" fill="${e.petrolLight}" />
        <text x="548" y="104" text-anchor="middle" fill="${e.bg}" font-size="10" font-weight="900">B</text>
        <text x="470" y="142" text-anchor="middle" fill="#e2f5f7" font-size="11" font-weight="600">er gået · er kommet · er blevet</text>
      </g>

      ${m?`
        <rect x="40" y="168" width="560" height="24" rx="7" fill="${e.errBg}" stroke="${e.err}" stroke-width="1" />
        <text x="320" y="184" text-anchor="middle" fill="${e.err}" font-size="11" font-weight="700">${m}</text>
      `:""}
    </svg>
  `}function K(o="sidder",m=""){const s=[{id:"sidder",x:90,label:"sidder og...",sub:"læser / spiser"},{id:"staar",x:245,label:"står og...",sub:"venter / laver mad"},{id:"ligger",x:400,label:"ligger og...",sub:"sover / hviler"},{id:"gaar",x:550,label:"går og...",sub:"tænker / rydder op"}],i=(n,t,k)=>{const a=k?"#ffffff":"#64748b",h=k?e.petrolLight:"#475569";return n==="sidder"?`
        <line x1="${t-24}" y1="116" x2="${t+24}" y2="116" stroke="${h}" stroke-width="2" />
        <line x1="${t-16}" y1="92" x2="${t-16}" y2="116" stroke="${h}" stroke-width="2.5" />
        <line x1="${t-16}" y1="98" x2="${t+6}" y2="98" stroke="${h}" stroke-width="2.5" />
        <circle cx="${t-4}" cy="64" r="7.5" fill="none" stroke="${a}" stroke-width="2.3" />
        <path d="M ${t-4} 72 L ${t-4} 95 L ${t+12} 95 L ${t+12} 114" fill="none" stroke="${a}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
      `:n==="staar"?`
        <line x1="${t-24}" y1="116" x2="${t+24}" y2="116" stroke="${h}" stroke-width="2" />
        <circle cx="${t}" cy="56" r="7.5" fill="none" stroke="${a}" stroke-width="2.3" />
        <line x1="${t}" y1="64" x2="${t}" y2="94" stroke="${a}" stroke-width="2.5" stroke-linecap="round" />
        <line x1="${t}" y1="94" x2="${t-7}" y2="115" stroke="${a}" stroke-width="2.5" stroke-linecap="round" />
        <line x1="${t}" y1="94" x2="${t+7}" y2="115" stroke="${a}" stroke-width="2.5" stroke-linecap="round" />
      `:n==="ligger"?`
        <line x1="${t-34}" y1="112" x2="${t+34}" y2="112" stroke="${h}" stroke-width="2.5" />
        <circle cx="${t-24}" cy="100" r="7" fill="none" stroke="${a}" stroke-width="2.3" />
        <line x1="${t-16}" y1="104" x2="${t+28}" y2="104" stroke="${a}" stroke-width="2.5" stroke-linecap="round" />
      `:`
      <line x1="${t-24}" y1="116" x2="${t+24}" y2="116" stroke="${h}" stroke-width="2" />
      <circle cx="${t}" cy="58" r="7.5" fill="none" stroke="${a}" stroke-width="2.3" />
      <line x1="${t}" y1="66" x2="${t-2}" y2="92" stroke="${a}" stroke-width="2.5" stroke-linecap="round" />
      <line x1="${t-2}" y1="92" x2="${t-14}" y2="114" stroke="${a}" stroke-width="2.5" stroke-linecap="round" />
      <line x1="${t-2}" y1="92" x2="${t+14}" y2="114" stroke="${a}" stroke-width="2.5" stroke-linecap="round" />
    `};return`
    <svg viewBox="0 0 640 198" width="100%" style="display:block; max-height:215px;" role="img" aria-label="Kroppen i nuet">
      ${s.map(n=>{const t=o===n.id;return`
          <g opacity="${t?1:.34}">
            <rect x="${n.x-66}" y="24" width="132" height="132" rx="12" fill="${t?e.petrolDark:e.card}" stroke="${t?e.petrolLight:e.line}" stroke-width="${t?2:1}" />
            ${i(n.id,n.x,t)}
            <text x="${n.x}" y="136" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="800">${n.label}</text>
            <text x="${n.x}" y="150" text-anchor="middle" fill="${t?"#e2f5f7":e.muted}" font-size="9.5" font-weight="600">${n.sub}</text>
          </g>
        `}).join("")}

      ${m?`
        <rect x="40" y="168" width="560" height="24" rx="7" fill="${e.errBg}" stroke="${e.err}" stroke-width="1" />
        <text x="320" y="184" text-anchor="middle" fill="${e.err}" font-size="11" font-weight="700">${m}</text>
      `:""}
    </svg>
  `}const R="lingcog_verber_tid_done_v1";function O(){try{const o=localStorage.getItem(R);return new Set(o?JSON.parse(o):[])}catch{return new Set}}function q(o){try{localStorage.setItem(R,JSON.stringify([...o]))}catch{}}const y=[{id:"trin1",num:1,shortTitle:"1. De 4 tider",title:"De 4 tider på én linje",subtitle:"Se hvordan én og samme handling flytter sig på tidslinjen — fra nuet tilbage i fortiden.",defaultMode:"nutid",modes:[{id:"nutid",label:"Nu (kører)",example:"Bussen <strong>kører</strong> lige nu gennem byen."},{id:"datid",label:"Før (kørte)",example:"I går <strong>kørte</strong> bussen forbi klokken otte."},{id:"foernutid",label:"Bro til nu (har kørt)",example:"Han <strong>har kørt</strong> bus i fem år (og gør det stadig)."},{id:"foerdatid",label:"Før-før (havde kørt)",example:"Da vi kom, <strong>havde</strong> bussen allerede <strong>kørt</strong>."},{id:"hoeflig",label:"Høflig afstand (ville)",example:"Undskyld, jeg <strong>ville</strong> lige spørge om noget."}],why:"På dansk vælger man tid ud fra, <strong>hvor man står med kameraet</strong>: <em>Nutid</em> er her og nu eller en fast vane. <em>Datid</em> er et afsluttet punkt før nu (eller en blød, høflig afstand lige nu). <em>Førnutid</em> bygger en bro fra fortiden ind i nuet. <em>Førdatid</em> viser, hvad der skete før et andet punkt i fortiden.",renderSvg:V,tasks:[{prompt:"Hver morgen ___ jeg en kop kaffe, før jeg tager på arbejde.",options:["drikker","drak","har drukket"],answer:"drikker",mode:"nutid",errorHint:'"Hver morgen" er en fast vane i nuet → vælg nutid (drikker).'},{prompt:"I går aftes ___ vi en rigtig god film i biografen.",options:["ser","så","har set"],answer:"så",mode:"datid",errorHint:'"I går aftes" er et afsluttet punkt i fortiden → vælg datid (så).'},{prompt:"Jeg ___ aldrig ___ i Japan, men jeg vil meget gerne derhen.",options:["var","er","har ... været"],answer:"har ... været",mode:"foernutid",errorHint:'"Aldrig" ser på hele dit liv helt frem til nu → broen (har været).'},{prompt:"Da jeg nåede frem til stationen, ___ toget allerede ___.",options:["kører","kørte","var ... kørt"],answer:"var ... kørt",mode:"foerdatid",errorHint:"Toget kørte FØR du nåede frem i fortiden → før-før (var kørt)."},{prompt:"Undskyld, jeg ___ bare lige høre, om butikken har åbent i morgen.",options:["vil","ville","har villet"],answer:"ville",mode:"hoeflig",errorHint:"Høflig datid (ville) skaber venlig afstand, når man spørger om en tjeneste."},{prompt:"Hun ___ i København siden 2021, og hun elsker byen.",options:["boede","bor","har boet"],answer:"har boet",mode:"foernutid",errorHint:'"Siden 2021" forbinder fortid med nuet → broen (har boet).'},{prompt:"Lige nu ___ det udenfor, så tag en paraply med.",options:["regner","regnede","havde regnet"],answer:"regner",mode:"nutid",errorHint:'"Lige nu" sker her og nu i nutiden → vælg nutid (regner).'},{prompt:"Sidste sommer ___ vi tre uger i Norge med telt.",options:["er","var","har været"],answer:"var",mode:"datid",errorHint:'"Sidste sommer" er en afsluttet periode i fortiden → vælg datid (var).'},{prompt:"Før gæsterne kom, ___ han allerede ___ al maden.",options:["laver","lavede","havde ... lavet"],answer:"havde ... lavet",mode:"foerdatid",errorHint:"Maden blev lavet FØR gæsterne kom i fortiden → før-før (havde lavet)."},{prompt:"Jeg ___ lige ___ en ny cykel — kom ud og se den!",options:["købte","køber","har ... købt"],answer:"har ... købt",mode:"foernutid",errorHint:'"Lige" + fokus på cyklen lige nu → broen (har købt).'},{prompt:"Undskyld, ___ du måske et øjeblik til at hjælpe mig?",options:["har","havde","har haft"],answer:"havde",mode:"hoeflig",errorHint:"Høflig datid (havde) gør et spørgsmål blødere og mere forsigtigt."},{prompt:"Vand ___ ved 100 grader.",options:["koger","kogte","har kogt"],answer:"koger",mode:"nutid",errorHint:"En generel sandhed, der altid gælder → vælg nutid (koger)."},{prompt:"I morges ___ jeg bussen, fordi jeg sov over mig.",options:["misser","missede","har misset"],answer:"missede",mode:"datid",errorHint:'"I morges" er et lukket tidspunkt tidligere på dagen → vælg datid (missede).'},{prompt:"Da hun åbnede døren, ___ katten allerede ___ ud i haven.",options:["løber","løb","var ... løbet"],answer:"var ... løbet",mode:"foerdatid",errorHint:"Katten løb ud FØR hun åbnede døren → før-før (var løbet)."},{prompt:"Vi ___ allerede ___ opgaven, så nu kan vi holde pause.",options:["lavede","laver","har ... lavet"],answer:"har ... lavet",mode:"foernutid",errorHint:'Resultatet gælder lige nu ("nu kan vi holde pause") → broen (har lavet).'}]},{id:"trin2",num:2,shortTitle:"2. Punktet & broen",title:"Punktet eller broen? (Datid vs. førnutid)",subtitle:"Den vigtigste forskel på dansk: Er tiden lukket som et punkt — eller når den ind i nuet som en bro?",defaultMode:"punkt",modes:[{id:"punkt",label:"Punktet (datid)",example:"Jeg <strong>boede</strong> i Aarhus i 2020. <em>(Jeg bor der ikke mere.)</em>"},{id:"bro",label:"Broen (førnutid)",example:"Jeg <strong>har boet</strong> i Aarhus i 4 år. <em>(Jeg bor der stadig nu.)</em>"}],why:"Stiller sætningen et <strong>lukket tidspunkt</strong> i fortiden (<em>i går, i 2020, sidste uge, da jeg var barn</em>), skal du altid bruge <strong>datid</strong>. Er fokus derimod på <strong>resultatet eller erfaringen lige nu</strong> (<em>i dag, nogensinde, lige, i 3 år, allerede</em>), bygger du <strong>broen</strong> med <em>har/er + kort tillægsform</em>.",renderSvg:U,tasks:[{prompt:"I går ___ jeg min gamle ven på gaden.",options:["mødte","har mødt"],answer:"mødte",mode:"punkt",errorHint:'"I går" er et afsluttet punkt bag muren → datid (mødte).'},{prompt:"Jeg ___ lige ___ min nøgle — kan du hjælpe mig med at lede?",options:["mistede","har ... mistet"],answer:"har ... mistet",mode:"bro",errorHint:"Resultatet gælder lige nu (nøglen er væk nu) → broen (har mistet)."},{prompt:"I 2019 ___ vi en fantastisk sommer i Italien.",options:["havde","har haft"],answer:"havde",mode:"punkt",errorHint:'"I 2019" er et lukket årstal i fortiden → punktet (havde).'},{prompt:"___ du nogensinde ___ smørrebrød med sild?",options:["Spiste","Har ... spist"],answer:"Har ... spist",mode:"bro",errorHint:'"Nogensinde" rækker helt frem til i dag → broen (Har spist).'},{prompt:"Da jeg var barn, ___ jeg fodbold hver lørdag.",options:["spillede","har spillet"],answer:"spillede",mode:"punkt",errorHint:'"Da jeg var barn" er en afsluttet periode → punktet (spillede).'},{prompt:"Jeg ___ allerede ___ tre kopper kaffe i dag.",options:["drak","har ... drukket"],answer:"har ... drukket",mode:"bro",errorHint:'"I dag" er ikke slut endnu — vi står midt i dagen → broen (har drukket).'},{prompt:"Sidste weekend ___ hele familien i skoven.",options:["gik","har gået"],answer:"gik",mode:"punkt",errorHint:'"Sidste weekend" er forbi og lukket → punktet (gik).'},{prompt:"Vi ___ her i byen i seks måneder nu.",options:["boede","har boet"],answer:"har boet",mode:"bro",errorHint:'"I seks måneder nu" trækker en direkte bro til nutiden → har boet.'},{prompt:"I morges ___ bussen ti minutter for sent.",options:["kom","er kommet"],answer:"kom",mode:"punkt",errorHint:'"I morges" peger på et afsluttet tidspunkt tidligere på dagen → datid (kom).'},{prompt:"Se! Det ___ endelig ___ med at regne, så vi kan gå ud nu.",options:["stoppede","er ... stoppet"],answer:"er ... stoppet",mode:"bro",errorHint:'Fokus er på tilstanden lige nu ("vi kan gå ud nu") → broen (er stoppet).'},{prompt:"For to år siden ___ jeg på et lille kontor i Roskilde.",options:["arbejdede","har arbejdet"],answer:"arbejdede",mode:"punkt",errorHint:'"For to år siden" placerer handlingen på et lukket punkt i fortiden → datid (arbejdede).'},{prompt:"Jeg ___ endnu ikke ___ den nye serie, men alle taler om den.",options:["så","har ... set"],answer:"har ... set",mode:"bro",errorHint:'"Endnu ikke" ser fra fortiden helt frem til nu → broen (har set).'},{prompt:"I fredags ___ vi pandekager til aftensmad.",options:["lavede","har lavet"],answer:"lavede",mode:"punkt",errorHint:'"I fredags" er en afsluttet dag i fortiden → punktet (lavede).'},{prompt:"Hun ___ sin telefon i bussen — hun kan ikke finde den nu.",options:["glemte","har glemt"],answer:"har glemt",mode:"bro",errorHint:"Konsekvensen mærkes lige nu (telefonen er væk nu) → broen (har glemt)."},{prompt:"Under ferien i sommer ___ vi i havet hver eneste dag.",options:["badede","har badet"],answer:"badede",mode:"punkt",errorHint:'"Under ferien i sommer" er en lukket periode i fortiden → punktet (badede).'}],sortLab:{title:"Hurtig sortering: Punktet (datid) eller Broen (førnutid)?",bins:[{id:"punkt",label:"Punktet (datid)"},{id:"bro",label:"Broen (førnutid)"}],items:[{text:"i går",target:"punkt"},{text:"i 2021",target:"punkt"},{text:"nogensinde",target:"bro"},{text:"sidste uge",target:"punkt"},{text:"i dag (indtil nu)",target:"bro"},{text:"da jeg var ung",target:"punkt"},{text:"siden januar",target:"bro"},{text:"allerede",target:"bro"}]}},{id:"trin3",num:3,shortTitle:"3. Tidsudtryk",title:"Tidsudtryk der styrer tiden",subtitle:"Tidsmarkøren viser vejen: bagud med i + -s, fremad med på — og nutid som fremtid.",defaultMode:"bagud",modes:[{id:"bagud",label:"Bagud (i mandags)",example:"<strong>I mandags</strong> besøgte jeg min søster. <em>(i + ugedag + s → datid)</em>"},{id:"fremad",label:"Fremad (på mandag)",example:"<strong>På mandag</strong> starter jeg på nyt arbejde. <em>(på + ugedag → fremtid)</em>"},{id:"nutid_fremtid",label:"Nutid som fremtid",example:"Jeg <strong>rejser</strong> til Berlin <strong>i morgen</strong>. <em>(nutidsverbum + fremtidsmarkør)</em>"}],why:'På dansk spejler ugedagene sig omkring <strong>nu</strong>: kigger du <strong>bagud</strong>, siger du <em>i + -s</em> (<em>i mandags, i fredags</em>) og bruger datid. Kigger du <strong>fremad</strong>, siger du <em>på</em> (<em>på mandag, på fredag</em>). Og når der står en klar fremtidsmarkør (<em>i morgen, næste uge, om lidt</em>), behøver dansk ofte ikke "vil/skal" — verbet står bare i <strong>nutid</strong>.',renderSvg:J,tasks:[{prompt:"___ var vi til koncert i byen, og det var fantastisk.",options:["I lørdags","På lørdag"],answer:"I lørdags",mode:"bagud",errorHint:'"Var" er datid (fortid) → bagud hedder altid i + -s (I lørdags).'},{prompt:"Vi ses ___ klokken ti foran stationen!",options:["i onsdags","på onsdag"],answer:"på onsdag",mode:"fremad",errorHint:"En aftale frem i tiden bruger altid på + ugedag uden -s (på onsdag)."},{prompt:"I morgen ___ jeg et nyt kursus på sprogskolen.",options:["starter","startede","har startet"],answer:"starter",mode:"nutid_fremtid",errorHint:'"I morgen" peger fremad — på dansk bruges nutid (starter) ved faste planer.'},{prompt:"___ regnede det hele eftermiddagen.",options:["I tirsdags","På tirsdag"],answer:"I tirsdags",mode:"bagud",errorHint:'"Regnede" er fortid → bagud i ugen hedder i tirsdags.'},{prompt:"Om lidt ___ toget fra spor 4.",options:["kører","kørte","har kørt"],answer:"kører",mode:"nutid_fremtid",errorHint:'"Om lidt" peger lige ind i fremtiden → nutidsformen (kører).'},{prompt:"Jeg har ferie ___, så jeg rejser sydpå.",options:["i næste uge","i sidste uge"],answer:"i næste uge",mode:"fremad",errorHint:'"Rejser" som fremtidsplan passer til "i næste uge", ikke fortid.'},{prompt:"___ købte hun nye vinterstøvler.",options:["I fredags","På fredag"],answer:"I fredags",mode:"bagud",errorHint:'"Købte" er afsluttet i fortiden → i fredags.'},{prompt:"Næste sommer ___ familien et hus ved havet.",options:["lejer","lejede","har lejet"],answer:"lejer",mode:"nutid_fremtid",errorHint:'Planlagt fremtid med klar tidsmarkør ("Næste sommer") → nutid (lejer).'},{prompt:"___ holdt vi fødselsdag for min mor, og alle kom.",options:["I søndags","På søndag"],answer:"I søndags",mode:"bagud",errorHint:'"Holdt" og "kom" er datid → bagud i ugen hedder altid i + -s (I søndags).'},{prompt:"___ får vi besøg af mine forældre fra Jylland.",options:["I torsdags","På torsdag"],answer:"På torsdag",mode:"fremad",errorHint:'"Får besøg" peger fremad mod en kommende dag → på + ugedag uden -s (På torsdag).'},{prompt:"I aften ___ jeg middag til hele familien.",options:["laver","lavede","har lavet"],answer:"laver",mode:"nutid_fremtid",errorHint:'"I aften" er en nær fremtidsplan → dansk bruger nutid (laver).'},{prompt:"___ var der helt stille i gaden, fordi det sneede.",options:["I mandags","På mandag"],answer:"I mandags",mode:"bagud",errorHint:'"Var" og "sneede" er fortid → bagud hedder i mandags.'},{prompt:"Kan vi mødes ___ efter arbejde?",options:["i tirsdags","på tirsdag"],answer:"på tirsdag",mode:"fremad",errorHint:"En plan for fremtiden bruger altid på + ugedag (på tirsdag)."},{prompt:"Om en uge ___ vi nøglerne til vores nye lejlighed.",options:["får","fik","har fået"],answer:"får",mode:"nutid_fremtid",errorHint:'"Om en uge" peger fremad — fast fremtidsbegivenhed står i nutid (får).'},{prompt:"___ mødte jeg min gamle lærer i supermarkedet.",options:["I onsdags","På onsdag"],answer:"I onsdags",mode:"bagud",errorHint:'"Mødte" er datid → bagud i ugen er i onsdags.'}],sortLab:{title:"Hurtig sortering: Fortid, Nu eller Fremtid?",bins:[{id:"past",label:"Fortid (datid)"},{id:"now",label:"Lige nu (nutid)"},{id:"future",label:"Fremtid (plan)"}],items:[{text:"i mandags",target:"past"},{text:"på fredag",target:"future"},{text:"lige nu",target:"now"},{text:"i forgårs",target:"past"},{text:"i morgen",target:"future"},{text:"i dette øjeblik",target:"now"},{text:"sidste måned",target:"past"},{text:"om lidt",target:"future"}]}},{id:"trin4",num:4,shortTitle:"4. har eller er?",title:"har eller er? (På stedet vs. fra A til B)",subtitle:"De fleste verber bruger har — men når noget flytter sig eller skifter tilstand, bruger dansk er.",defaultMode:"har",modes:[{id:"har",label:"har (på stedet)",example:"Jeg <strong>har spist</strong> morgenmad og <strong>har læst</strong> avisen."},{id:"er",label:"er (flytning / skift)",example:"Gæsterne <strong>er kommet</strong>, og kaffen <strong>er blevet</strong> kold."}],why:"Tænk i <strong>bevægelse og forandring</strong>: <em>har</em> bruges ved handlinger, der foregår på stedet eller har et objekt (<em>har spist, har arbejdet, har købt</em>). <em>er</em> bruges, når subjektet <strong>flytter sig fra A til B</strong> (<em>er gået, er kommet, er rejst, er flyttet</em>) eller <strong>skifter tilstand</strong> (<em>er blevet, er vokset, er stoppet, er faldet</em>).",renderSvg:C,tasks:[{prompt:"Min søster ___ lige ___ hjem fra Spanien.",options:["har ... kommet","er ... kommet"],answer:"er ... kommet",mode:"er",errorHint:'"At komme" er en flytning fra A (Spanien) til B (hjem) → brug er.'},{prompt:"Vi ___ allerede ___ aftensmad i køkkenet.",options:["har ... spist","er ... spist"],answer:"har ... spist",mode:"har",errorHint:'"At spise" er en handling på stedet med et objekt → brug har.'},{prompt:"Vejret ___ pludselig ___ meget varmere i dag.",options:["har ... blevet","er ... blevet"],answer:"er ... blevet",mode:"er",errorHint:'"At blive" er et tilstandsskift (fra kold til varm) → brug altid er.'},{prompt:"Han ___ til en ny lejlighed i Odense.",options:["har flyttet","er flyttet"],answer:"er flyttet",mode:"er",errorHint:"Her flytter personen selv fra ét sted til et nyt (A → B) → er flyttet."},{prompt:"Jeg ___ på den samme bog hele weekenden.",options:["har læst","er læst"],answer:"har læst",mode:"har",errorHint:'"At læse" er en aktivitet på stedet uden stedskift → har læst.'},{prompt:"Børnene ___ ud i haven for at lege.",options:["har gået","er gået"],answer:"er gået",mode:"er",errorHint:"De krydser en grænse (fra inde → ud i haven) → er gået."},{prompt:"Jeg ___ mange timer på kontoret i denne uge.",options:["har arbejdet","er arbejdet"],answer:"har arbejdet",mode:"har",errorHint:'"At arbejde" er en aktivitet på stedet uden flytning A → B → har arbejdet.'},{prompt:"Min nabo ___ til Italien på ferie i to uger.",options:["har rejst","er rejst"],answer:"er rejst",mode:"er",errorHint:'"At rejse til Italien" er en flytning fra A til B → er rejst.'},{prompt:"Kaffen ___ helt ___ kold, mens vi snakkede.",options:["har ... blevet","er ... blevet"],answer:"er ... blevet",mode:"er",errorHint:'"At blive kold" er et tilstandsskift → brug altid er.'},{prompt:"De ___ et nyt spisebord til stuen.",options:["har købt","er købt"],answer:"har købt",mode:"har",errorHint:'"At købe" har et objekt (et nyt spisebord) → brug har.'},{prompt:"Babyen ___ endelig ___ efter en lang lur.",options:["har ... vågnet","er ... vågnet"],answer:"er ... vågnet",mode:"er",errorHint:'"At vågne" er et tilstandsskift (fra søvn til vågen) → er vågnet.'},{prompt:"Han ___ 20 kilometer i skoven i morges.",options:["har løbet","er løbet"],answer:"har løbet",mode:"har",errorHint:"Fokus er på selve aktiviteten/distancen (ikke et nyt mål A → B) → har løbet."},{prompt:"Bladene ___ ned fra træerne efter stormen.",options:["har faldet","er faldet"],answer:"er faldet",mode:"er",errorHint:'"At falde ned" er en bevægelse fra oppe til nede (A → B) → er faldet.'},{prompt:"Vi ___ en god film sammen i stuen.",options:["har set","er set"],answer:"har set",mode:"har",errorHint:'"At se en film" er en handling på stedet med et objekt → har set.'},{prompt:"Vores søn ___ fem centimeter det sidste år.",options:["har vokset","er vokset"],answer:"er vokset",mode:"er",errorHint:'"At vokse" er en forandring/tilstandsændring → brug er (er vokset).'}]},{id:"trin5",num:5,shortTitle:"5. Kroppen i nuet",title:"Kroppen i nuet (sidder og · står og · ligger og · går og)",subtitle:"Dansk har ingen -ing-form som på engelsk — i stedet fortæller vi, hvordan kroppen befinder sig lige nu.",defaultMode:"sidder",modes:[{id:"sidder",label:"sidder og...",example:"Hun <strong>sidder og læser</strong> en bog i sofaen."},{id:"staar",label:"står og...",example:"De <strong>står og venter</strong> på bussen i regnen."},{id:"ligger",label:"ligger og...",example:"Hunden <strong>ligger og sover</strong> på gulvtæppet."},{id:"gaar",label:"går og...",example:"Han <strong>går og tænker</strong> over det nye job."}],why:"Når noget sker <strong>lige nu og varer ved</strong>, sætter dansk et kropsverbum foran handlingen: <em>sidder og…</em> (ved bord/sofa), <em>står og…</em> (oprejst ved komfur/busstoppested), <em>ligger og…</em> (vandret i seng/græs) og <em>går og…</em> (i bevægelse eller noget der fylder tankerne i en periode). Begge verber bøjes i samme tid!",renderSvg:K,tasks:[{prompt:"Manden er i køkkenet ved komfuret. Han ___ og laver suppe.",options:["sidder","står","ligger"],answer:"står",mode:"staar",errorHint:"Ved et komfur er kroppen oprejst → står og laver suppe."},{prompt:"Barnet er under dynen i sengen. Det ___ og sover.",options:["sidder","står","ligger"],answer:"ligger",mode:"ligger",errorHint:"I sengen er kroppen vandret → ligger og sover."},{prompt:"Vi er ved spisebordet med kaffe. Vi ___ og snakker.",options:["sidder","ligger","går"],answer:"sidder",mode:"sidder",errorHint:"Ved et bord sidder man ned → sidder og snakker."},{prompt:"Hun har tænkt på det hele ugen. Hun ___ og overvejer at skifte arbejde.",options:["ligger","står","går"],answer:"går",mode:"gaar",errorHint:"En tanke man bærer med sig over tid i hverdagen → går og overvejer."},{prompt:"To naboer mødes på fortovet. De ___ og taler om vejret.",options:["står","ligger","sidder"],answer:"står",mode:"staar",errorHint:"På fortovet står man oprejst → står og taler."},{prompt:"Husk samme tid i begge verber: I går ___ jeg og læste hele aftenen.",options:["sidder","sad","har siddet"],answer:"sad",mode:"sidder",errorHint:'"I går" + "læste" er datid → kropsverbet skal også stå i datid (sad).'},{prompt:"Han er på stranden på et håndklæde i solen. Han ___ og lytter til musik.",options:["står","ligger","går"],answer:"ligger",mode:"ligger",errorHint:"På et håndklæde i solen er kroppen vandret → ligger og lytter."},{prompt:"De er ved busstoppestedet med paraplyer. De ___ og venter på bussen.",options:["sidder","står","ligger"],answer:"står",mode:"staar",errorHint:"Ved busstoppestedet står man oprejst → står og venter."},{prompt:"Hun har haft en god idé i hovedet i flere dage. Hun ___ og drømmer om sin egen café.",options:["går","ligger","står"],answer:"går",mode:"gaar",errorHint:"En tanke eller drøm man bærer med sig over tid → går og drømmer."},{prompt:"Drengen er ved sit skrivebord med sin computer. Han ___ og skriver en mail.",options:["sidder","står","ligger"],answer:"sidder",mode:"sidder",errorHint:"Ved et skrivebord sidder kroppen ned → sidder og skriver."},{prompt:"Husk samme tid i begge verber: I morges ___ de og ventede på toget i ti minutter.",options:["står","stod","har stået"],answer:"stod",mode:"staar",errorHint:'"I morges" + "ventede" er datid → begge verber står i datid (stod og ventede).'},{prompt:"Katten er strakt ud på det varme gulvtæppe. Den ___ og spinder.",options:["står","sidder","ligger"],answer:"ligger",mode:"ligger",errorHint:"Strakt ud på gulvtæppet er kroppen vandret → ligger og spinder."},{prompt:"Vi har en mærkelig fornemmelse for tiden. Vi ___ og spekulerer på, hvad der skete.",options:["går","ligger","står"],answer:"går",mode:"gaar",errorHint:"Noget der optager tankerne gennem hverdagen → går og spekulerer."},{prompt:"Kvinden er i en lang kø i supermarkedet. Hun ___ og kigger på sin telefon.",options:["ligger","står","sidder"],answer:"står",mode:"staar",errorHint:"I en kø i supermarkedet er kroppen oprejst → står og kigger."},{prompt:"Husk samme tid i begge verber: I søndags ___ hun i sofaen og så en hel sæson.",options:["ligger","lå","har ligget"],answer:"lå",mode:"ligger",errorHint:'"I søndags" + "så" er datid → kropsverbet skal også stå i datid (lå og så).'}]}];function G(o,m,s={}){o.innerHTML="",document.body&&document.body.removeAttribute("data-verb-nuance"),document.documentElement&&document.documentElement.removeAttribute("data-verb-nuance");const i=O();let n="trin1";const t=(s?.subPath||s?.step||"").toLowerCase();if(y.some(r=>r.id===t))n=t;else try{const r=window.location.hash.replace(/^#\/?/,"").split("?")[0].split("/"),p=r.indexOf("verber_tid");p!==-1&&r[p+1]&&y.some(f=>f.id===r[p+1])&&(n=r[p+1])}catch{}let k=n;const a=document.createElement("div");a.className="view-container verber-tid-sansning-view";const h=document.createElement("style");h.textContent=`
    #app:has(.verber-tid-sansning-view) { max-width: 1040px; }
    .verber-tid-sansning-view {
      max-width: 980px;
      margin: 0 auto;
      padding: 1rem 1rem 4rem;
      color: #f8fafc;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    }
    .vts-topbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 1rem;
      flex-wrap: wrap;
    }
    .vts-back-btn {
      background: #1a212b;
      border: 1px solid rgba(203, 213, 225, 0.16);
      color: #e2e8f0;
      padding: 0.48rem 0.95rem;
      border-radius: 9px;
      font-size: 0.86rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.16s ease;
    }
    .vts-back-btn:hover {
      background: #232d3b;
      border-color: #4c9ba6;
      color: #ffffff;
    }
    .vts-hero {
      background: #151a21;
      border: 1px solid rgba(203, 213, 225, 0.14);
      border-left: 6px solid #8f2432;
      border-radius: 14px;
      padding: 1.2rem 1.4rem;
      margin-bottom: 1rem;
    }
    .vts-hero h1 {
      margin: 0 0 0.3rem;
      font-size: clamp(1.35rem, 2.3vw, 1.75rem);
      font-weight: 800;
      color: #ffffff;
      letter-spacing: -0.02em;
    }
    .vts-hero p {
      margin: 0;
      color: #cbd5e1;
      font-size: 0.94rem;
      line-height: 1.48;
      max-width: 720px;
    }
    .vts-stepper {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
      background: #151a21;
      border: 1px solid rgba(203, 213, 225, 0.14);
      border-radius: 12px;
      padding: 0.42rem;
      margin-bottom: 1.15rem;
    }
    .vts-step-btn {
      flex: 1 1 150px;
      background: transparent;
      border: 1px solid transparent;
      color: #94a3b8;
      padding: 0.52rem 0.78rem;
      border-radius: 9px;
      font-size: 0.84rem;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.4rem;
      transition: all 0.16s ease;
    }
    .vts-step-btn:hover {
      background: #1a212b;
      color: #f8fafc;
    }
    .vts-step-btn.active {
      background: #2b6e78;
      border-color: #3d8b96;
      color: #ffffff;
    }
    .vts-step-check {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background: rgba(34, 197, 94, 0.22);
      color: #4ade80;
      font-size: 0.7rem;
      font-weight: 900;
    }

    .vts-card {
      background: #151a21;
      border: 1px solid rgba(203, 213, 225, 0.14);
      border-left: 6px solid #8f2432;
      border-radius: 14px;
      padding: 1.25rem 1.35rem;
      margin-bottom: 1.1rem;
    }
    .vts-card-head {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 0.8rem;
      flex-wrap: wrap;
      margin-bottom: 0.85rem;
    }
    .vts-card-head h2 {
      margin: 0 0 0.25rem;
      font-size: 1.22rem;
      font-weight: 800;
      color: #ffffff;
    }
    .vts-card-head p {
      margin: 0;
      font-size: 0.9rem;
      color: #cbd5e1;
      line-height: 1.45;
    }

    .vts-diagram-box {
      background: #0f151d;
      border: 1px solid rgba(203, 213, 225, 0.14);
      border-radius: 12px;
      padding: 0.85rem 0.9rem;
      margin-bottom: 0.9rem;
    }
    .vts-mode-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
      margin-bottom: 0.85rem;
    }
    .vts-mode-btn {
      background: #0f151d;
      border: 1px solid rgba(203, 213, 225, 0.16);
      color: #cbd5e1;
      padding: 0.42rem 0.85rem;
      border-radius: 999px;
      font-size: 0.82rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.16s ease;
    }
    .vts-mode-btn:hover {
      background: #232d3b;
      border-color: #4c9ba6;
      color: #ffffff;
    }
    .vts-mode-btn.active {
      background: #2b6e78;
      border-color: #7ec4ce;
      color: #ffffff;
    }

    .vts-example-line {
      background: #0f151d;
      border: 1px solid rgba(203, 213, 225, 0.14);
      border-left: 3px solid #4c9ba6;
      border-radius: 9px;
      padding: 0.72rem 0.95rem;
      font-size: 1rem;
      color: #f8fafc;
      line-height: 1.5;
      margin-bottom: 0.75rem;
    }
    .vts-example-line em {
      color: #94a3b8;
      font-size: 0.88rem;
      margin-left: 0.35rem;
    }

    .vts-why-btn {
      background: transparent;
      border: 1px solid rgba(203, 213, 225, 0.2);
      color: #94a3b8;
      padding: 0.32rem 0.75rem;
      border-radius: 999px;
      font-size: 0.78rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .vts-why-btn:hover,
    .vts-why-btn.open {
      background: #1f535b;
      border-color: #4c9ba6;
      color: #e2f5f7;
    }
    .vts-why-drawer {
      margin-top: 0.7rem;
      background: #0f151d;
      border: 1px solid rgba(76, 155, 166, 0.35);
      border-radius: 10px;
      padding: 0.85rem 1rem;
      color: #cbd5e1;
      font-size: 0.9rem;
      line-height: 1.55;
    }

    /* Task box */
    .vts-task-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.6rem;
      margin-bottom: 0.85rem;
      flex-wrap: wrap;
    }
    .vts-task-pill {
      background: rgba(143, 36, 50, 0.25);
      border: 1px solid rgba(176, 46, 63, 0.65);
      color: #f5d0d5;
      padding: 0.26rem 0.75rem;
      border-radius: 999px;
      font-size: 0.76rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }
    .vts-score-pill {
      background: #1f535b;
      border: 1px solid #4c9ba6;
      color: #e2f5f7;
      padding: 0.26rem 0.75rem;
      border-radius: 999px;
      font-size: 0.78rem;
      font-weight: 700;
    }
    .vts-prompt {
      background: #0f151d;
      border: 1px solid rgba(203, 213, 225, 0.14);
      border-radius: 10px;
      padding: 1rem 1.15rem;
      font-size: 1.12rem;
      font-weight: 600;
      color: #ffffff;
      line-height: 1.5;
      margin-bottom: 0.95rem;
    }
    .vts-opts {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
      gap: 0.65rem;
    }
    .vts-opt-btn {
      background: #0f151d;
      border: 1px solid rgba(203, 213, 225, 0.18);
      color: #f8fafc;
      padding: 0.82rem 1rem;
      border-radius: 10px;
      font-size: 0.98rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .vts-opt-btn:hover:not(:disabled) {
      background: #232d3b;
      border-color: #4c9ba6;
    }
    .vts-opt-btn.correct {
      background: rgba(34, 197, 94, 0.20) !important;
      border: 1.5px solid #22c55e !important;
      color: #4ade80 !important;
    }
    .vts-opt-btn.wrong {
      background: rgba(239, 68, 68, 0.20) !important;
      border: 1.5px solid #ef4444 !important;
      color: #f87171 !important;
    }
    .vts-feedback {
      margin-top: 0.9rem;
      padding: 0.8rem 1rem;
      border-radius: 10px;
      font-size: 0.92rem;
      line-height: 1.48;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.8rem;
      flex-wrap: wrap;
    }
    .vts-feedback.ok {
      background: rgba(34, 197, 94, 0.12);
      border: 1px solid rgba(34, 197, 94, 0.45);
      color: #bbf7d0;
    }
    .vts-feedback.err {
      background: rgba(239, 68, 68, 0.12);
      border: 1px solid rgba(239, 68, 68, 0.45);
      color: #fecaca;
    }
    .vts-next-btn {
      background: #2b6e78;
      border: 1px solid #3d8b96;
      color: #ffffff;
      padding: 0.55rem 1.15rem;
      border-radius: 9px;
      font-size: 0.88rem;
      font-weight: 700;
      cursor: pointer;
    }
    .vts-next-btn:hover {
      background: #35838f;
    }

    /* Quick sort lab */
    .vts-sort-card {
      background: #0f151d;
      border: 1px solid rgba(203, 213, 225, 0.14);
      border-radius: 12px;
      padding: 1rem 1.1rem;
      margin-top: 0.95rem;
    }
    .vts-sort-word {
      display: inline-block;
      background: #1a212b;
      border: 1px solid #4c9ba6;
      color: #ffffff;
      padding: 0.55rem 1.2rem;
      border-radius: 10px;
      font-size: 1.12rem;
      font-weight: 800;
      margin: 0.6rem 0 0.85rem;
    }
    .vts-sort-bins {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
      gap: 0.6rem;
    }
  `,a.appendChild(h);const H=document.createElement("div");H.className="vts-topbar";const F=s.from||"dagens_opgave";H.innerHTML=`
    <button type="button" class="vts-back-btn" id="vts-back">← ${N("back")||"Tilbage"}</button>
    <button type="button" class="vts-back-btn" id="vts-top100">Top 100 Verber →</button>
  `,H.querySelector("#vts-back").onclick=()=>m(F),H.querySelector("#vts-top100").onclick=()=>m("top100_verber"),a.appendChild(H);const B=document.createElement("div");B.className="vts-hero",B.innerHTML=`
    <h1>Er / var / har været? (Verber)</h1>
    <p>Forstå de danske verbumstider gennem visuelle billedskemaer — fra tidslinjen og punktet/broen til tidsudtryk, har/er og kroppen i nuet.</p>
  `,a.appendChild(B);const z=document.createElement("div");z.className="vts-stepper",a.appendChild(z);const j=document.createElement("div");a.appendChild(j);function A(r){const f=`#/${P()||"da"}/verber_tid/${r}`;window.location.hash!==f&&history.replaceState(null,"",f)}function I(){z.innerHTML="",y.forEach(r=>{const p=document.createElement("button");p.type="button",p.className=`vts-step-btn ${r.id===k?"active":""}`;const f=i.has(r.id);p.innerHTML=`
        <span>${r.shortTitle}</span>
        ${f?'<span class="vts-step-check" aria-label="Gennemført">✓</span>':""}
      `,p.onclick=()=>{k=r.id,A(r.id),I(),M()},z.appendChild(p)})}function M(){const r=y.find(l=>l.id===k)||y[0];j.innerHTML="";let p=r.defaultMode,f="",S=!1,x=0,D=0,T=!1;const L=document.createElement("div");L.className="vts-card";function w(){const l=r.modes.find(g=>g.id===p)||r.modes[0];L.innerHTML=`
        <div class="vts-card-head">
          <div>
            <h2>${r.title}</h2>
            <p>${r.subtitle}</p>
          </div>
          <button type="button" class="vts-why-btn ${S?"open":""}" id="vts-why-toggle">? Hvorfor?</button>
        </div>
        <div class="vts-mode-row">
          ${r.modes.map(g=>`
            <button type="button" class="vts-mode-btn ${g.id===p?"active":""}" data-mode="${g.id}">
              ${g.label}
            </button>
          `).join("")}
        </div>
        <div class="vts-diagram-box" id="vts-svg-wrap">
          ${r.renderSvg(p,f)}
        </div>
        <div class="vts-example-line">${l.example}</div>
        ${S?`<div class="vts-why-drawer">${r.why}</div>`:""}
      `,L.querySelector("#vts-why-toggle").onclick=()=>{S=!S,w()},L.querySelectorAll(".vts-mode-btn").forEach(g=>{g.onclick=()=>{p=g.dataset.mode,f="",w()}})}w(),j.appendChild(L);const u=document.createElement("div");u.className="vts-card";function E(){if(x>=r.tasks.length){i.add(r.id),q(i),I();const d=y[y.findIndex(c=>c.id===r.id)+1];u.innerHTML=`
          <div style="text-align:center; padding: 0.75rem 0;">
            <div class="vts-task-pill" style="display:inline-block; margin-bottom:0.65rem;">Trin ${r.num} gennemført</div>
            <h2 style="margin:0 0 0.4rem; color:#ffffff; font-size:1.35rem;">Godt klaret — ${D} af ${r.tasks.length} rigtige</h2>
            <p style="margin:0 0 1.2rem; color:#cbd5e1; font-size:0.95rem;">
              ${d?`Klar til næste billede: ${d.title}?`:"Du har gennemført alle 5 trin i Verber og tid."}
            </p>
            <div style="display:flex; justify-content:center; gap:0.65rem; flex-wrap:wrap;">
              <button type="button" class="vts-back-btn" id="vts-retry">Prøv igen</button>
              ${d?`<button type="button" class="vts-next-btn" id="vts-go-next">Næste: ${d.shortTitle} →</button>`:""}
            </div>
          </div>
        `,u.querySelector("#vts-retry").onclick=()=>{x=0,D=0,T=!1,f="",w(),E()};const b=u.querySelector("#vts-go-next");b&&d&&(b.onclick=()=>{k=d.id,A(d.id),I(),M(),window.scrollTo({top:0,behavior:"smooth"})});return}const l=r.tasks[x];T=!1,u.innerHTML=`
        <div class="vts-task-head">
          <span class="vts-task-pill">Opgave ${x+1} af ${r.tasks.length}</span>
          <span class="vts-score-pill">Score: ${D}</span>
        </div>
        <div class="vts-prompt">${l.prompt}</div>
        <div class="vts-opts">
          ${l.options.map(d=>`<button type="button" class="vts-opt-btn" data-opt="${d}">${d}</button>`).join("")}
        </div>
        <div id="vts-fb-slot"></div>
      `;const g=u.querySelector("#vts-fb-slot"),$=u.querySelectorAll(".vts-opt-btn");$.forEach(d=>{d.onclick=()=>{if(T)return;T=!0;const c=d.dataset.opt===l.answer;$.forEach(v=>{v.disabled=!0,v.dataset.opt===l.answer&&v.classList.add("correct")}),p=l.mode,c?(D++,f="",w(),g.innerHTML=`
              <div class="vts-feedback ok">
                <span><strong>Rigtigt!</strong> ${l.errorHint}</span>
                <button type="button" class="vts-next-btn" id="vts-next-q">${x+1<r.tasks.length?"Næste opgave →":"Se resultat →"}</button>
              </div>
            `):(d.classList.add("wrong"),f=`Fejl-spejling: ${l.errorHint}`,w(),g.innerHTML=`
              <div class="vts-feedback err">
                <span><strong>Ikke helt:</strong> ${l.errorHint}</span>
                <button type="button" class="vts-next-btn" id="vts-next-q">${x+1<r.tasks.length?"Næste opgave →":"Se resultat →"}</button>
              </div>
            `),g.querySelector("#vts-next-q").onclick=()=>{x++,f="",w(),E()}}})}if(E(),j.appendChild(u),r.sortLab){let b=function(){const c=r.sortLab.items;if(g>=c.length){l.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
              <div>
                <h2 style="margin:0 0 0.2rem; font-size:1.05rem; color:#ffffff;">${r.sortLab.title}</h2>
                <p style="margin:0; color:#4ade80; font-size:0.9rem; font-weight:700;">Færdig — ${$} af ${c.length} rigtige i første forsøg.</p>
              </div>
              <button type="button" class="vts-back-btn" id="vts-sort-reset">Sortér igen</button>
            </div>
          `,l.querySelector("#vts-sort-reset").onclick=()=>{g=0,$=0,d="",b()};return}const v=c[g];l.innerHTML=`
          <div class="vts-task-head" style="margin-bottom:0.4rem;">
            <span class="vts-task-pill">${r.sortLab.title}</span>
            <span class="vts-score-pill">${g+1} / ${c.length}</span>
          </div>
          <div class="vts-sort-card" style="text-align:center;">
            <div style="color:#94a3b8; font-size:0.84rem;">Hvor hører dette tidsudtryk hjemme?</div>
            <div class="vts-sort-word">${v.text}</div>
            <div class="vts-sort-bins">
              ${r.sortLab.bins.map(_=>`<button type="button" class="vts-opt-btn" data-bin="${_.id}">${_.label}</button>`).join("")}
            </div>
            ${d?`<div style="margin-top:0.7rem; font-size:0.86rem; color:${d.startsWith("Rigtigt")?"#4ade80":"#f87171"}; font-weight:700;">${d}</div>`:""}
          </div>
        `,l.querySelectorAll("[data-bin]").forEach(_=>{_.onclick=()=>{_.dataset.bin===v.target?(_.classList.add("correct"),$++,d=`Rigtigt: "${v.text}" hører til her.`,setTimeout(()=>{g++,d="",b()},420)):(_.classList.add("wrong"),d=`Prøv igen: Tænk på hvor "${v.text}" ligger i forhold til NU.`,setTimeout(()=>b(),650))}})};const l=document.createElement("div");l.className="vts-card";let g=0,$=0,d="";b(),j.appendChild(l)}}A(k),I(),M(),o.appendChild(a)}export{G as renderVerberTidSansningView};
