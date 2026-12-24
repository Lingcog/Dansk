import{g as v}from"./translations-bundle-YTSO-kTR.js";function G(j,B,O={}){j.innerHTML="";function V(){if(typeof B=="function")B("main");else{const t=v()||"pt";window.location.hash=`#/${t}/main`}}function K(){if(typeof B=="function")B("mit_sprog_sammenlignet");else{const t=v()||"pt";window.location.hash=`#/${t}/mit_sprog_sammenlignet`}}function M(t){let e=document.querySelector("#vlpt-copy-toast");e||(e=document.createElement("div"),e.id="vlpt-copy-toast",e.style.cssText=`
                position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%);
                background: linear-gradient(135deg, #0284c7, #0369a1); color: #ffffff;
                padding: 0.75rem 1.4rem; border-radius: 9999px; font-weight: 800;
                font-size: 0.92rem; box-shadow: 0 10px 25px rgba(0,0,0,0.45);
                z-index: 10000; display: flex; align-items: center; gap: 0.5rem;
                pointer-events: none; transition: all 0.25s ease;
            `,document.body.appendChild(e)),e.textContent=t,e.style.opacity="1",e.style.transform="translateX(-50%) translateY(0)",clearTimeout(e._timer),e._timer=setTimeout(()=>{e.style.opacity="0",e.style.transform="translateX(-50%) translateY(12px)"},3200)}function Y(t,e="Lektie-link"){navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(t).then(()=>{M(`📋 ${e} kopieret (copiado)!`)}).catch(()=>C(t,e)):C(t,e)}function C(t,e){const a=document.createElement("input");a.value=t,document.body.appendChild(a),a.select();try{document.execCommand("copy")}catch{}document.body.removeChild(a),M(`📋 ${e} kopieret (copiado)!`)}const H=["bloedt_d","p_t_k_pust","dansk_r_og_h","y_og_oe","klynger_og_slutl"],q=["principles","pairs","speech"];let L="bloedt_d",E="principles";const R=O.subPath||"";if(R){const t=R.split("/").filter(Boolean);t[0]&&H.includes(t[0])&&(L=t[0]),t[1]&&q.includes(t[1])&&(E=t[1])}else try{const e=window.location.hash.replace(/^#\/?/,"").split("?")[0].split("/"),a=e.findIndex(c=>c==="vanskelige_lyde_portugisisk"||c==="portugisiske_lyde");a!==-1&&(e[a+1]&&H.includes(e[a+1])&&(L=e[a+1]),e[a+2]&&q.includes(e[a+2])&&(E=e[a+2]))}catch{}let $=L,p="a",h=E,d=0,S=0,N=0,x=!1,k=0;function U(t=!1){const a=`#/${v()||"pt"}/vanskelige_lyde_portugisisk/${$}/${h}`;window.location.hash!==a&&(t?history.replaceState(null,"",a):history.pushState(null,"",a))}function z(t,e=.85){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const a=new SpeechSynthesisUtterance(t);a.lang="da-DK",a.rate=e,window.speechSynthesis.speak(a)}const l=document.createElement("div");l.className="vlpt-wrapper";const D=document.createElement("style");D.textContent=`
        .vlpt-wrapper {
            max-width: 1040px;
            margin: 0 auto;
            padding: 1.25rem 1rem 3.5rem;
            color: #f8fafc;
            box-sizing: border-box;
        }
        .vlpt-top-bar {
            display: flex; justify-content: space-between; align-items: center;
            flex-wrap: wrap; gap: 0.75rem; margin-bottom: 1.35rem;
            padding-bottom: 0.85rem; border-bottom: 1px solid rgba(255,255,255,0.12);
        }
        .vlpt-btn {
            display: inline-flex; align-items: center; gap: 0.4rem;
            background: rgba(30,41,59,0.86); border: 1px solid rgba(148,163,184,0.35);
            color: #f8fafc; padding: 0.52rem 1rem; border-radius: 11px;
            font-weight: 800; font-size: 0.86rem; cursor: pointer; transition: all 0.16s ease;
        }
        .vlpt-btn:hover { border-color: #38bdf8; transform: translateY(-1px); }
        .vlpt-hero { text-align: center; margin-bottom: 1.5rem; }
        .vlpt-hero-kicker {
            display: inline-flex; align-items: center; gap: 0.4rem;
            background: rgba(250,204,21,0.14); border: 1px solid rgba(250,204,21,0.45);
            color: #fde047; padding: 0.35rem 0.95rem; border-radius: 999px;
            font-size: 0.8rem; font-weight: 800; margin-bottom: 0.6rem;
        }
        .vlpt-hero h1 { margin: 0 0 0.45rem; font-size: 1.85rem; font-weight: 900; color: #fff; }
        .vlpt-hero p { margin: 0 auto; max-width: 720px; color: #cbd5e1; font-size: 0.94rem; line-height: 1.5; }
        .vlpt-mod-nav {
            display: flex; flex-wrap: wrap; gap: 0.5rem; justify-content: center; margin-bottom: 1.1rem;
        }
        .vlpt-mod-pill {
            padding: 0.58rem 0.95rem; border-radius: 12px;
            border: 1.5px solid rgba(255,255,255,0.16); background: rgba(15,23,42,0.78);
            color: #e2e8f0; font-weight: 800; font-size: 0.84rem; cursor: pointer;
            transition: all 0.16s ease; text-align: left;
        }
        .vlpt-mod-pill.active {
            background: linear-gradient(135deg, #0284c7, #0369a1);
            border-color: #7dd3fc; color: #ffffff; box-shadow: 0 6px 18px rgba(56,189,248,0.28);
        }
        .vlpt-subtabs {
            display: flex; flex-wrap: wrap; gap: 0.5rem; justify-content: center; margin-bottom: 1.35rem;
        }
        .vlpt-subtab {
            padding: 0.55rem 1.05rem; border-radius: 10px;
            border: 1.5px solid rgba(148,163,184,0.28); background: rgba(30,41,59,0.72);
            color: #cbd5e1; font-weight: 800; font-size: 0.85rem; cursor: pointer;
        }
        .vlpt-subtab.active {
            border-color: #fde047; background: rgba(250,204,21,0.18); color: #fef08a;
        }
        .vlpt-card {
            background: rgba(15,23,42,0.9); border: 1.5px solid rgba(148,163,184,0.26);
            border-radius: 18px; padding: 1.25rem 1.35rem; margin-bottom: 1.15rem;
            box-shadow: 0 10px 26px rgba(0,0,0,0.32);
        }
        .vlpt-diag-grid {
            display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 1rem; margin: 1rem 0;
        }
        .vlpt-svg-box {
            background: #070d19; border: 1px solid rgba(255,255,255,0.08);
            border-radius: 12px; padding: 0.75rem; min-height: 165px;
            display: flex; align-items: center; justify-content: center;
        }
        .vlpt-pair-grid {
            display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 0.85rem; margin: 1.1rem 0;
        }
        .vlpt-pair-btn {
            background: rgba(30,41,59,0.88); border: 2px solid rgba(148,163,184,0.32);
            border-radius: 14px; padding: 1.05rem; cursor: pointer; text-align: center;
            color: #f8fafc; transition: all 0.16s ease;
        }
        .vlpt-pair-btn:hover:not(:disabled) { border-color: #38bdf8; transform: translateY(-2px); }
        .vlpt-listen-big {
            background: linear-gradient(135deg, #0284c7, #0369a1);
            border: 1.5px solid #38bdf8; color: #fff; font-size: 1.05rem; font-weight: 900;
            padding: 0.8rem 1.6rem; border-radius: 14px; cursor: pointer;
            display: inline-flex; align-items: center; gap: 0.5rem; margin: 0.75rem 0;
        }
        .vlpt-modal-overlay {
            position: fixed; inset: 0; background: rgba(0,0,0,0.8); backdrop-filter: blur(8px);
            z-index: 9999; display: flex; align-items: center; justify-content: center; padding: 1rem;
        }
        .vlpt-modal-card {
            background: #0f172a; border: 2px solid #38bdf8; border-radius: 18px;
            max-width: 680px; width: 100%; max-height: 86vh; overflow-y: auto; padding: 1.25rem;
        }
        @media (max-width: 600px) {
            .vlpt-hero h1 { font-size: 1.45rem; }
            .vlpt-card { padding: 1rem; }
        }
    `,l.appendChild(D);const A=[{id:"bloedt_d",badge:"Foco 1",titleDa:'1. Blødt d – "Ånde på brillerne"',titlePt:"1. O «d» suave dinamarquês - «Baforar nos óculos»",descDa:"Portugisisk har hårdt dental-d (eller brasiliansk [dʒ] før i), men mangler dansk blødt d (brød, mad, gade). Læg tungespidsen fladt bag undertænderne og lad varm luft strømme blødt ud uden kontakt opad.",descPt:"Em português, o «d» é sempre uma batida firme da língua (ou um som de «dj» no Brasil antes de «i», como em <em>dia</em>). Mas o <strong>d suave dinamarquês</strong> (<em>mad, brød, gade</em>) nunca toca o céu da boca! Deixe a ponta da língua relaxada e plana atrás dos dentes de baixo e solte um sopro morno de ar, exatamente como quando você bafora nos óculos para limpá-los!",optA:{label:"🇩🇰 d suave (brød, mad)",ex:"brød, mad, gade",words:["brød","mad","sød","gade"]},optB:{label:"🇵🇹 Armadilha: «d» duro ou «dj/t»",ex:"dag (d duro só no início!)",words:["dag","dør","dansk"]},trickPt:"<strong>Regra de ouro:</strong> No início da palavra (<em><strong>d</strong>ag, <strong>d</strong>ansk</em>), o d dinamarquês é firme (e nunca «dj» antes de i: <em>tid</em> não é *tidji!). No meio ou no fim (<em>ma<strong>d</strong>, brø<strong>d</strong>, sø<strong>d</strong></em>), relaxe a língua embaixo e sopre ar morno!",diagTitleA:"d suave (fim da palavra: mad, brød): língua baixa e solta, fluxo de ar morno",diagTitleB:"Armadilha: a língua bloqueia atrás dos dentes superiores [d/t]!",diagSvg:t=>t?`
                <svg viewBox="0 0 240 155" width="100%" height="155">
                    <path d="M 45 28 Q 95 16 145 28 Q 180 48 185 110" fill="none" stroke="#475569" stroke-width="3"/>
                    <rect x="64" y="96" width="8" height="16" rx="2" fill="#e2e8f0"/>
                    <path d="M 155 115 Q 112 108 75 112" fill="none" stroke="#22c55e" stroke-width="7" stroke-linecap="round"/>
                    <path d="M 110 86 Q 72 86 32 82" fill="none" stroke="#38bdf8" stroke-width="3" stroke-dasharray="5,4"/>
                    <text x="120" y="62" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="bold">Ar morno (baforar nos óculos)</text>
                    <text x="120" y="138" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="bold">Língua plana atrás dos dentes de baixo!</text>
                </svg>`:`
                <svg viewBox="0 0 240 155" width="100%" height="155">
                    <path d="M 45 28 Q 95 16 145 28 Q 180 48 185 110" fill="none" stroke="#475569" stroke-width="3"/>
                    <rect x="64" y="66" width="8" height="16" rx="2" fill="#e2e8f0"/>
                    <path d="M 155 110 Q 112 95 72 78" fill="none" stroke="#ef4444" stroke-width="7" stroke-linecap="round"/>
                    <line x1="56" y1="68" x2="56" y2="95" stroke="#fde047" stroke-width="3"/>
                    <text x="120" y="48" text-anchor="middle" fill="#fca5a5" font-size="11" font-weight="bold">Língua subiu e travou o ar [d/t]!</text>
                </svg>`,minimalPairs:[{a:"mad",b:"mat",meanA:"comida (d suave)",meanB:"fosco / opaco (t seco)",ctxA:"Vi laver mad i køkkenet.",ctxB:"Farven er helt mat."},{a:"glad",b:"glat",meanA:"feliz (d suave)",meanB:"escorregadio / liso (t seco)",ctxA:"Jeg er meget glad i dag.",ctxB:"Vejen er glat af is."},{a:"bad",b:"bat",meanA:"banho (d suave)",meanB:"taco / raquete (t seco)",ctxA:"Jeg tager et varmt bad.",ctxB:"Han spiller med et rødt bat."},{a:"sød",b:"sæt",meanA:"doce / simpático (d suave)",meanB:"coloque / frase (t seco)",ctxA:"Kagen er meget sød.",ctxB:"Sæt dig ned her."}],speechExercises:[{text:"Jeg spiser godt brød og sød mad.",targetWords:["godt","brød","sød","mad"],hintDa:"Hold tungen fladt bag undertænderne ved brød, sød, mad.",hintPt:"Mantenha a língua baixa atrás dos dentes inferiores em brød, sød e mad."},{text:"Gaden er bred og flad.",targetWords:["gaden","bred","flad"],hintDa:'Ånd blødt ud i "gaden", "bred", "flad".',hintPt:"Bafore suavemente o d em gaden, bred e flad - sem bater a língua no céu da boca."}]},{id:"p_t_k_pust",badge:"Foco 2",titleDa:'2. P / T / K med pust ("Papirtesten") vs. B / D / G',titlePt:"2. Explosão de ar em P / T / K («Teste do Papel») vs. B / D / G",descDa:'Portugisisk P, T og K (pão, tudo, café) er helt upustede - derfor hører danskere dem som B, D og G! Derudover må T ikke blive til [tʃ] før i (som brasiliansk "tia"). Brug tydeligt pust foran pære, tale, kaffe.',descPt:"Em português, <strong>P, T, K</strong> saem quase sem sopro de ar (<em>pão, tudo, café</em>). Já no dinamarquês, <strong>B, D, G</strong> no início da palavra NÃO vibram na garganta - a única diferença para P, T, K é o <strong>sopro forte de ar</strong>! Se você falar <em>pære, tale, kaffe</em> sem soltar ar, os dinamarqueses ouvem <em>bære, dale, gaffe</em>! (E atenção no Brasil: «ti» dinamarquês como <em>tid, til</em> nunca vira «tchi»!)",optA:{label:"💨 Sopro forte: P, T, K",ex:"pære, pande, tale, kaffe",words:["pære","pande","tale","kaffe"]},optB:{label:"🤫 Sem sopro: B, D, G",ex:"bære, bande, dale, gade",words:["bære","bande","dale","gade"]},trickPt:"<strong>Teste do papel:</strong> Segure uma folha de papel a 3 cm da boca. Ao dizer <em><strong>p</strong>ære, <strong>t</strong>ale, <strong>k</strong>old</em>, o jato de ar deve balançar o papel! Ao dizer <em><strong>b</strong>ære, <strong>d</strong>ale, <strong>g</strong>ade</em>, o papel fica parado.",diagTitleA:"P, T, K no início: explosão forte de ar faz o papel balançar!",diagTitleB:"B, D, G: calmos e sem sopro - o papel fica imóvel",diagSvg:t=>t?`
                <svg viewBox="0 0 240 155" width="100%" height="155">
                    <circle cx="80" cy="82" r="22" fill="none" stroke="#475569" stroke-width="3"/>
                    <ellipse cx="56" cy="84" rx="8" ry="6" fill="#ef4444"/>
                    <path d="M 45 84 L 18 70 M 45 84 L 14 84 M 45 84 L 18 98" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/>
                    <path d="M 10 45 Q 2 84 22 122" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
                    <text x="155" y="75" text-anchor="middle" fill="#fde047" font-size="11" font-weight="bold">Sopro forte empurra o papel!</text>
                    <text x="155" y="95" text-anchor="middle" fill="#cbd5e1" font-size="11">pære • tale • kaffe</text>
                </svg>`:`
                <svg viewBox="0 0 240 155" width="100%" height="155">
                    <circle cx="80" cy="82" r="22" fill="none" stroke="#475569" stroke-width="3"/>
                    <ellipse cx="56" cy="84" rx="7" ry="5" fill="#38bdf8"/>
                    <line x1="16" y1="45" x2="16" y2="120" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
                    <text x="155" y="75" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="bold">Sem sopro - papel imóvel</text>
                    <text x="155" y="95" text-anchor="middle" fill="#cbd5e1" font-size="11">bære • dale • gade</text>
                </svg>`,minimalPairs:[{a:"pære",b:"bære",meanA:"pera / lâmpada (P com sopro)",meanB:"carregar (B calmo)",ctxA:"Jeg spiser en sød pære.",ctxB:"Kan du bære tasken?"},{a:"pande",b:"bande",meanA:"frigideira / testa (P forte)",meanB:"gangue / xingar (B sem sopro)",ctxA:"Steg æg på en varm pande.",ctxB:"Man må ikke bande her."},{a:"tale",b:"dale",meanA:"falar / discurso (T com sopro)",meanB:"vales / cair (D sem sopro)",ctxA:"Vi skal tale dansk i dag.",ctxB:"Priserne kan dale lidt."},{a:"kold",b:"gold",meanA:"frio (K com sopro)",meanB:"árido / estéril (G sem sopro)",ctxA:"Vinteren er meget kold.",ctxB:"Jorden er helt gold."}],speechExercises:[{text:"Pigen køber kold kaffe og en pære.",targetWords:["pigen","køber","kold","kaffe","pære"],hintDa:"Lav tydeligt pust på alle P- og K-ord!",hintPt:"Faça um sopro forte em todas as palavras com P e K!"},{text:"Taler du tit med venner på torvet?",targetWords:["taler","tit","torvet"],hintDa:'Skub tydeligt luft ud på taler, tit, torvet (ikke "tchit"!).',hintPt:'Solte ar firme no T (sem dizer "tchit" em tit!).'}]},{id:"dansk_r_og_h",badge:"Foco 3",titleDa:"3. Dansk svælg-R (ikke [h] eller tap) & rent dansk H (aldrig stumt)",titlePt:"3. O «R» fundo da garganta (não [h]) e o «H» pronunciado (não mudo!)",descDa:'I brasiliansk portugisisk lyder for-R/RR ofte som blødt [h] ("rato" ≈ "hato"), mens portugisisk H altid er stumt ("hora", "hoje"). På dansk er det omvendt: H i hej/hus skal pustes tydeligt, mens R i rød/ris laves dybt i svælget (som en krage) - og slut-r i mor/spiser smelter væk!',descPt:"Atenção redobrada para evitar confusão entre R e H!<br>1) <strong>R dinamarquês inicial (<em>rød, ris</em>):</strong> No Brasil, o «r» inicial (como <em>rato</em>) muitas vezes soa suave como um [h]. Em dinamarquês NÃO é [h], nem o «r» vibrante de <em>caro</em>: é uma fricção bem no fundo da garganta (como um gargarejo suave). Já no final (<em>mor, spiser</em>), ele desaparece em uma vogal aberta!<br>2) <strong>H dinamarquês (<em>hej, hus, have</em>):</strong> Em português o H é sempre mudo (<em>hoje, hora</em>). Em dinamarquês, o H no início deve ser soprado claramente (exceto antes de v/j: <em>hvad, hjerte</em>)!",optA:{label:"🦅 R na garganta (rød, ris) & H soprado (hej)",ex:"rød, ris, hej, hus",words:["rød","ris","hej","hus"]},optB:{label:"🌊 R final derretido (mor, spiser) & hv- mudo",ex:"mor, spiser, hvad, hvor",words:["mor","bror","spiser","hvad"]},trickPt:"<strong>Dica prática:</strong> Em <em>hej</em> e <em>hus</em>, sopre o ar como no início do «r» de <em>rato</em> brasileiro! Mas em <em>rød</em> e <em>ris</em>, vá mais fundo na garganta (atrás da úvula). E nunca ponha som de R no fim de <em>spise<strong>r</strong></em> ou <em>mo<strong>r</strong></em>!",diagTitleA:"R inicial: lá atrás na garganta (a ponta da língua fica parada embaixo)",diagTitleB:"R final (mor, spiser): não vira [h] nem [ɾ] - termina em vogal aberta",diagSvg:t=>t?`
                <svg viewBox="0 0 240 155" width="100%" height="155">
                    <path d="M 45 28 Q 95 16 145 28 Q 180 48 185 120" fill="none" stroke="#475569" stroke-width="3"/>
                    <path d="M 162 125 Q 152 80 120 82 Q 85 95 72 110" fill="none" stroke="#f472b6" stroke-width="7" stroke-linecap="round"/>
                    <circle cx="152" cy="76" r="14" fill="rgba(239,68,68,0.28)" stroke="#ef4444" stroke-width="2" stroke-dasharray="3,2"/>
                    <text x="105" y="48" text-anchor="middle" fill="#fca5a5" font-size="11" font-weight="bold">Som fundo na garganta (rød, ris)!</text>
                    <text x="105" y="138" text-anchor="middle" fill="#94a3b8" font-size="10">Ponta da língua quieta atrás dos dentes</text>
                </svg>`:`
                <svg viewBox="0 0 240 155" width="100%" height="155">
                    <path d="M 45 28 Q 95 16 145 28 Q 180 48 185 120" fill="none" stroke="#475569" stroke-width="3"/>
                    <path d="M 155 118 Q 115 112 75 112" fill="none" stroke="#38bdf8" stroke-width="7" stroke-linecap="round"/>
                    <path d="M 110 85 Q 75 88 35 88" fill="none" stroke="#4ade80" stroke-width="3.5" stroke-linecap="round"/>
                    <text x="115" y="55" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="bold">mor ← o R final se funde suavemente na vogal!</text>
                </svg>`,minimalPairs:[{a:"rød",b:"hød",meanA:"vermelho (R fundo na garganta)",meanB:"com H soprado leve",ctxA:"Jeg køber en rød cykel.",ctxB:"R vibra na garganta; H é só ar puro."},{a:"ris",b:"is",meanA:"arroz (R da garganta)",meanB:"gelo / sorvete",ctxA:"Vi spiser ris til aftensmad.",ctxB:"Der er glat is på vejen."},{a:"hus",b:"us",meanA:"casa (H soprado - não é mudo!)",meanB:"sem o H inicial",ctxA:"Vi bor i et stort hus.",ctxB:"Em dinamarquês, o H de hus sempre tem som."}],speechExercises:[{text:"Hej mor, vi spiser rød frugt og ris i vores hus.",targetWords:["hej","mor","spiser","rød","ris","hus"],hintDa:"Tydeligt pust på H i hej/hus, svælg-r i rød/ris, og blødt slut-r i mor/spiser.",hintPt:"Sopre o H de hej/hus, faça R na garganta em rød/ris, e suavize o fim de mor/spiser."}]},{id:"y_og_oe",badge:"Foco 4",titleDa:"4. Kyssemund Y & Ø vs. flade I & E",titlePt:"4. Vogais de biquinho Y e Ø vs. I e E abertos",descDa:"Portugisisk har nasale vokaler (ão, õe), men mangler spidsede fortungevokaler (Y, Ø). Undgå at flade dem ud til I/E (lys → Lis) eller trække dem bagud til U/O (brød → brod).",descPt:"O português tem muitas vogais nasais (<em>pão, limões</em>), mas não possui as vogais anteriores com <strong>lábios arredondados Y e Ø</strong>! O erro mais comum é dizer <em>lys</em> (luz) como se fosse o nome <em>Lis</em>, ou trocar <em>ø</em> por «o/ô». O segredo: deixe a língua exatamente no lugar de «i» ou «ê», mas faça um <strong>biquinho firme para a frente</strong>!",optA:{label:"💋 Biquinho firme: Y, Ø",ex:"lys, ny, brød, dør",words:["lys","ny","brød","dør"]},optB:{label:"😊 Sorriso aberto: I, E",ex:"lis, ni, bred, der",words:["lis","ni","bred","der"]},trickPt:"<strong>Truque de 2 passos:</strong> Diga um «iiii...» bem longo e, sem mexer a língua, faça biquinho como para assobiar ➔ sai um <strong>Y</strong> perfeito! Faça o mesmo começando por «êêêê...» e arredondando os lábios ➔ sai o <strong>Ø</strong> dinamarquês!",diagTitleA:"Y & Ø: língua na frente e lábios projetados num biquinho redondo",diagTitleB:"I & E: lábios esticados para os lados como um sorriso",diagSvg:t=>t?`
                <svg viewBox="0 0 240 155" width="100%" height="155">
                    <circle cx="120" cy="78" r="34" fill="none" stroke="#f59e0b" stroke-width="4"/>
                    <circle cx="120" cy="78" r="14" fill="#ef4444" opacity="0.85"/>
                    <text x="120" y="30" text-anchor="middle" fill="#fde047" font-size="11" font-weight="bold">Y & Ø: Faça um biquinho firme!</text>
                    <text x="120" y="138" text-anchor="middle" fill="#cbd5e1" font-size="11">lys • ny • brød • møde</text>
                </svg>`:`
                <svg viewBox="0 0 240 155" width="100%" height="155">
                    <ellipse cx="120" cy="78" rx="52" ry="18" fill="none" stroke="#38bdf8" stroke-width="4"/>
                    <line x1="80" y1="78" x2="160" y2="78" stroke="#7dd3fc" stroke-width="3"/>
                    <text x="120" y="30" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="bold">I & E: Lábios esticados (sorriso)</text>
                    <text x="120" y="138" text-anchor="middle" fill="#cbd5e1" font-size="11">Lis • ni • bred • der</text>
                </svg>`,minimalPairs:[{a:"lys",b:"lis",meanA:"luz / vela (Y redondo)",meanB:"nome Lis (I plano)",ctxA:"Vi tænder stearinlys i stuen.",ctxB:"Min veninde hedder Lis."},{a:"ny",b:"ni",meanA:"novo (Y redondo)",meanB:"número 9 (I plano)",ctxA:"Hun har en ny cykel.",ctxB:"Klokken er ni nu."},{a:"brød",b:"bred",meanA:"pão (Ø redondo)",meanB:"largo (E plano)",ctxA:"Jeg køber frisk brød.",ctxB:"Vejen er meget bred."},{a:"dør",b:"der",meanA:"porta (Ø redondo)",meanB:"lá / ali (E plano)",ctxA:"Luk venligst den hvide dør.",ctxB:"Der sidder en ven."}],speechExercises:[{text:"Vi har et nyt lyst køkken med ny dør.",targetWords:["nyt","lyst","køkken","ny","dør"],hintDa:"Spids læberne fast ved nyt, lyst, køkken, ny og dør!",hintPt:"Mantenha os lábios bem arredondados em nyt, lyst, køkken, ny e dør!"}]},{id:"klynger_og_slutl",badge:"Foco 5",titleDa:'5. Klynger (sk-, sp-) uden "es-" & rent slut-L / -S',titlePt:"5. Sem «es-» antes de sk-/sp-/st- + L e S limpos no final",descDa:'Portugisisk sætter automatisk "e-" eller "i-" foran s + konsonant (skole → "eskole", spiser → "espiser"). Desuden bliver slut-L i brasiliansk portugisisk til [u/w] ("sol" → "sou"), og slut-S i europæisk portugisisk til "sh" ("lys" → "lysh")!',descPt:"Três armadilhas clássicas de quem fala português:<br>1) <strong>Sem «e-» no começo (<em>skole, spiser, stor</em>):</strong> Em português não existem palavras começando por <em>sk-, sp-, st-</em> (dizemos <em>escola, esporte</em>). Nunca diga *<em>eskole</em> nem *<em>espiser</em> - comece direto com o som da cobra <strong>sss-kole</strong>!<br>2) <strong>L no final (<em>kold, sol, sal</em>):</strong> No Brasil, o L final vira «u» (<em>Brasil → Brasiu</em>). Em dinamarquês, toque a ponta da língua atrás dos dentes de cima para o L existir!<br>3) <strong>S no final (<em>lys, spiser</em>):</strong> Em Portugal, o S final vira «sh» (<em>dois → doish</em>). Em dinamarquês, é sempre um «s» fino e limpo!",optA:{label:"🐍 Direto sss- + L/S limpos",ex:"skole, spiser, kold, lys",words:["skole","spiser","kold","lys"]},optB:{label:'🚫 Armadilha: "es-" / slut-[w] / slut-[ʃ]',ex:"stor, stol, sol, hus",words:["stor","stol","sol","hus"]},trickPt:"<strong>Treino em 3 segundos:</strong> Antes de dizer <em><strong>s</strong>kole</em>, segure o «sssss» por 2 segundos e emende direto no «kole» (<em>ssss-kole</em> - zero «e» na frente!). Em <em>ko<strong>ld</strong> / so<strong>l</strong></em>, leve a língua ao céu da boca para não virar «kou / sou»!",diagTitleA:"sk-, sp- direto no S + ponta da língua tocando o céu da boca no L final",diagTitleB:'Armadilha: inserir "e-" na frente (*eskole) ou virar o L em "u" (*sou)',diagSvg:t=>t?`
                <svg viewBox="0 0 240 155" width="100%" height="155">
                    <path d="M 45 28 Q 95 16 145 28 Q 180 48 185 110" fill="none" stroke="#475569" stroke-width="3"/>
                    <path d="M 155 112 Q 112 94 74 62" fill="none" stroke="#4ade80" stroke-width="7" stroke-linecap="round"/>
                    <circle cx="72" cy="60" r="6" fill="#fde047"/>
                    <text x="125" y="34" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="bold">L final (sol, stol): língua toca em cima!</text>
                    <text x="120" y="138" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="bold">e sss-kole direto sem «e-» antes!</text>
                </svg>`:`
                <svg viewBox="0 0 240 155" width="100%" height="155">
                    <circle cx="120" cy="76" r="24" fill="none" stroke="#ef4444" stroke-width="5"/>
                    <text x="120" y="30" text-anchor="middle" fill="#fca5a5" font-size="11" font-weight="bold">Armadilha: *eskole, *sou (em vez de sol) ou *lysh!</text>
                    <text x="120" y="134" text-anchor="middle" fill="#94a3b8" font-size="11">Não insira vogal antes nem transforme L em U</text>
                </svg>`,minimalPairs:[{a:"skole",b:"kole",meanA:'escola (direto sss-kole, sem "e-")',meanB:"sem o S inicial",ctxA:"Børnene går i skole.",ctxB:'Nunca comece dizendo "eskole"!'},{a:"sol",b:"sov",meanA:"sol (L firme com a língua em cima)",meanB:"dormiu (termina em V/U suave)",ctxA:"Solen skinner i dag.",ctxB:'Em sol, não transforme o L em "u" (*sou)!'},{a:"spis",b:"is",meanA:"coma! (direto sss-pis)",meanB:"gelo / sorvete",ctxA:"Spis nu din mad!",ctxB:'Comece logo no S, sem "espis"!'}],speechExercises:[{text:"Vi spiser i en stor skole med sol og kold vand.",targetWords:["spiser","stor","skole","sol","kold"],hintDa:"Start direkte på sss- i spiser/stor/skole, og udtal L tydeligt i skole/sol/kold!",hintPt:'Comece direto com sss- em spiser, stor e skole (zero "e-"!) e marque bem o L em sol e kold.'}]}];function W(){const t=document.querySelector("#vlpt-hw-modal");t&&t.remove();const e=document.createElement("div");e.id="vlpt-hw-modal",e.className="vlpt-modal-overlay";const a=v()==="da",c={principles:a?"1. Posição da boca & regras (Teori)":"1. Posição da boca & regras",pairs:a?"2. Quiz de audição (Lyttequiz)":"2. Quiz de audição",speech:a?"3. Treino de microfone (Udtale)":"3. Treino de microfone"};e.innerHTML=`
            <div class="vlpt-modal-card">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:1rem; padding-bottom:0.75rem; border-bottom:1px solid rgba(255,255,255,0.12);">
                    <div>
                        <div style="font-size:0.74rem; font-weight:900; color:#38bdf8; text-transform:uppercase;">📚 Links de lição de casa • Português</div>
                        <h2 style="margin:0.15rem 0 0; font-size:1.2rem; color:#fff;">${a?"Direkte links til alle 5 fokuslyde":"Links diretos para todos os 5 sons principais"}</h2>
                    </div>
                    <button type="button" class="vlpt-btn" id="vlpt-hw-close">✕ Fechar</button>
                </div>
                <div style="display:flex; flex-direction:column; gap:0.9rem;">
                    ${A.map(n=>`
                        <div style="background:rgba(30,41,59,0.75); border:1px solid rgba(148,163,184,0.25); border-radius:12px; padding:0.85rem;">
                            <div style="font-weight:800; color:#fde047; margin-bottom:0.5rem;">${n.titlePt}${a?` <span style="color:#94a3b8; font-size:0.82rem;">(${n.titleDa})</span>`:""}</div>
                            <div style="display:flex; flex-direction:column; gap:0.4rem;">
                                ${q.map(b=>{const f=`${window.location.origin}${window.location.pathname}#/${v()||"pt"}/vanskelige_lyde_portugisisk/${n.id}/${b}`;return`
                                        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap; background:rgba(15,23,42,0.7); padding:0.45rem 0.7rem; border-radius:8px;">
                                            <span style="font-size:0.82rem; color:#e2e8f0;">${c[b]}</span>
                                            <button type="button" class="vlpt-btn" data-copy-url="${f}" style="padding:0.3rem 0.7rem; font-size:0.78rem; border-color:#38bdf8;">📋 Copiar</button>
                                        </div>
                                    `}).join("")}
                            </div>
                        </div>
                    `).join("")}
                </div>
            </div>
        `,e.querySelector("#vlpt-hw-close").onclick=()=>e.remove(),e.onclick=n=>{n.target===e&&e.remove()},e.querySelectorAll("[data-copy-url]").forEach(n=>{n.onclick=()=>Y(n.dataset.copyUrl,a?"Lektie-link":"Link de exercício")}),document.body.appendChild(e)}function u(){U(!0);const t=v()==="da",e=A.find(o=>o.id===$)||A[0];l.innerHTML="",l.appendChild(D);const a=document.createElement("div");a.className="vlpt-top-bar",a.innerHTML=`
            <div style="display:flex; gap:0.55rem; flex-wrap:wrap;">
                <button type="button" class="vlpt-btn" id="vlpt-back-main">${t?"← Início (Forside)":"← Início"}</button>
                <button type="button" class="vlpt-btn" id="vlpt-back-mss" style="border-color:#38bdf8; color:#7dd3fc;">🇵🇹 Voltar para «O meu idioma vs. dinamarquês»</button>
            </div>
            <button type="button" class="vlpt-btn" id="vlpt-hw-btn" style="border-color:#fde047; color:#fde047;">${t?"📋 Links de exercício (Lektier)":"📋 Links de exercício"}</button>
        `,a.querySelector("#vlpt-back-main").onclick=V,a.querySelector("#vlpt-back-mss").onclick=K,a.querySelector("#vlpt-hw-btn").onclick=W,l.appendChild(a);const c=document.createElement("div");c.className="vlpt-hero",c.innerHTML=`
            <div class="vlpt-hero-kicker">${t?"🇵🇹 Treino especial de pronúncia dinamarquesa para falantes de português • Nível 2 (Trin 2)":"🇵🇹 Treino especial de pronúncia dinamarquesa para falantes de português • Nível 2"}</div>
            <h1>${e.titlePt}</h1>
            <p>${t?`${e.titleDa} - `:""}Posição da boca e da língua, contraste auditivo e treino de fala no microfone</p>
        `,l.appendChild(c);const n=document.createElement("div");n.className="vlpt-mod-nav",A.forEach(o=>{const r=document.createElement("button");r.type="button",r.className=`vlpt-mod-pill ${o.id===$?"active":""}`,r.textContent=t?`${o.badge}: ${o.titleDa.replace(/^\d+\.\s*/,"")}`:`${o.badge}: ${o.titlePt.replace(/^\d+\.\s*/,"")}`,r.onclick=()=>{$=o.id,p="a",d=0,S=0,N=0,k=0,u()},n.appendChild(r)}),l.appendChild(n);const b=document.createElement("div");b.className="vlpt-subtabs",[{id:"principles",label:t?"1. Boca & regras (Teori)":"1. Boca & regras"},{id:"pairs",label:t?"2. Pares mínimos (Lyttequiz)":"2. Pares mínimos"},{id:"speech",label:t?"3. Treino de fala (Udtale)":"3. Treino de fala"}].forEach(o=>{const r=document.createElement("button");r.type="button",r.className=`vlpt-subtab ${o.id===h?"active":""}`,r.textContent=o.label,r.onclick=()=>{h=o.id,u()},b.appendChild(r)}),l.appendChild(b);const f=document.createElement("div");if(l.appendChild(f),h==="principles"){const o=document.createElement("div");o.className="vlpt-card";const r=p==="a"?e.optA:e.optB;o.innerHTML=`
                <div style="display:flex; gap:0.6rem; flex-wrap:wrap; margin-bottom:1rem;">
                    <button type="button" class="vlpt-btn" id="vlpt-tog-a" style="${p==="a"?"background:#0284c7; border-color:#7dd3fc;":""}">${e.optA.label}</button>
                    <button type="button" class="vlpt-btn" id="vlpt-tog-b" style="${p==="b"?"background:#be123c; border-color:#fda4af;":""}">${e.optB.label}</button>
                </div>
                <div class="vlpt-diag-grid">
                    <div>
                        <div style="font-weight:800; color:#7dd3fc; margin-bottom:0.45rem;">${p==="a"?e.diagTitleA:e.diagTitleB}</div>
                        <div class="vlpt-svg-box">${e.diagSvg(p==="a")}</div>
                    </div>
                    <div style="display:flex; flex-direction:column; justify-content:space-between; gap:0.75rem;">
                        <div style="font-size:0.93rem; color:#e2e8f0; line-height:1.62;">${e.descPt}</div>
                        ${t?`<div style="font-size:0.86rem; color:#94a3b8; line-height:1.5; padding-top:0.5rem; border-top:1px solid rgba(255,255,255,0.08);"><strong style="color:#cbd5e1;">Dansk lærer-note:</strong> ${e.descDa}</div>`:""}
                        <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
                            ${r.words.map(i=>`<button type="button" class="vlpt-btn" data-say="${i}" style="border-color:#38bdf8;">🔊 ${i}</button>`).join("")}
                        </div>
                    </div>
                </div>
                <div style="background:rgba(234,179,8,0.14); border:1px solid rgba(250,204,21,0.45); border-radius:12px; padding:0.85rem 1rem; color:#fef08a; font-size:0.9rem; line-height:1.6;">
                    ${e.trickPt}
                </div>
            `,o.querySelector("#vlpt-tog-a").onclick=()=>{p="a",u()},o.querySelector("#vlpt-tog-b").onclick=()=>{p="b",u()},o.querySelectorAll("[data-say]").forEach(i=>{i.onclick=()=>z(i.dataset.say,.8)}),f.appendChild(o)}else if(h==="pairs"){let w=function(s){g.disabled=!0,P.disabled=!0;const m=s===o._target;m&&S++,y.innerHTML=`<div style="padding:0.75rem; border-radius:10px; font-weight:800; background:${m?"rgba(34,197,94,0.2)":"rgba(239,68,68,0.2)"}; color:${m?"#4ade80":"#f87171"};">
                    ${m?`🎉 Muito bem! A palavra correta é "${r}".`:`❌ Quase! A palavra correta é "${r}".`}
                </div>`,z(r,.75)};const o=e.minimalPairs[d];o._target||(o._target=Math.random()<.5?"a":"b");const r=o._target==="a"?o.a:o.b,i=document.createElement("div");i.className="vlpt-card",i.style.textAlign="center",i.innerHTML=`
                <div style="display:flex; justify-content:space-between; color:#94a3b8; font-weight:800; font-size:0.86rem; margin-bottom:0.8rem;">
                    <span>Par ${d+1} de ${e.minimalPairs.length}</span>
                    <span style="color:#4ade80;">Pontuação: ${S} / ${e.minimalPairs.length}</span>
                </div>
                <p style="color:#cbd5e1; margin:0 0 0.5rem;">Ouça a palavra em dinamarquês e escolha a opção correta:</p>
                <button type="button" class="vlpt-listen-big" id="vlpt-play-pair">${t?"🔊 Ouvir pronúncia dinamarquesa (Lyt)":"🔊 Ouvir pronúncia dinamarquesa"}</button>
                <div class="vlpt-pair-grid">
                    <button type="button" class="vlpt-pair-btn" id="vlpt-choice-a">
                        <div style="font-size:1.5rem; font-weight:900; color:#38bdf8;">${o.a}</div>
                        <div style="font-size:0.88rem; color:#e2e8f0; margin-top:0.25rem;">${o.meanA}</div>
                        <div style="font-size:0.78rem; color:#94a3b8; margin-top:0.35rem;">"${o.ctxA}"</div>
                    </button>
                    <button type="button" class="vlpt-pair-btn" id="vlpt-choice-b">
                        <div style="font-size:1.5rem; font-weight:900; color:#f472b6;">${o.b}</div>
                        <div style="font-size:0.88rem; color:#e2e8f0; margin-top:0.25rem;">${o.meanB}</div>
                        <div style="font-size:0.78rem; color:#94a3b8; margin-top:0.35rem;">"${o.ctxB}"</div>
                    </button>
                </div>
                <div id="vlpt-pair-fb" style="margin-top:0.75rem;"></div>
                <div style="display:flex; justify-content:space-between; margin-top:1.1rem; gap:0.5rem; flex-wrap:wrap;">
                    <button type="button" class="vlpt-btn" id="vlpt-prev-p" ${d===0?"disabled":""}>← Anterior</button>
                    <button type="button" class="vlpt-btn" id="vlpt-next-p">${d===e.minimalPairs.length-1?"Recomeçar ↺":"Próximo par →"}</button>
                </div>
            `,i.querySelector("#vlpt-play-pair").onclick=()=>z(r,.78);const y=i.querySelector("#vlpt-pair-fb"),g=i.querySelector("#vlpt-choice-a"),P=i.querySelector("#vlpt-choice-b");g.onclick=()=>w("a"),P.onclick=()=>w("b"),i.querySelector("#vlpt-prev-p").onclick=()=>{d>0&&(d--,u())},i.querySelector("#vlpt-next-p").onclick=()=>{o._target=void 0,d<e.minimalPairs.length-1?d++:(d=0,S=0),u()},f.appendChild(i)}else{const o=e.speechExercises[N]||e.speechExercises[0],r=document.createElement("div");r.className="vlpt-card",r.style.textAlign="center";const i=o.text.split(" ").map(s=>{const m=s.toLowerCase().replace(/[.,!?]/g,"");return o.targetWords.includes(m)?`<span style="color:#38bdf8; text-decoration:underline;">${s}</span>`:`<span>${s}</span>`}).join(" ");r.innerHTML=`
                <div style="font-size:1.45rem; font-weight:900; margin:0.4rem 0 0.65rem;">${i}</div>
                <p style="color:#cbd5e1; margin:0 0 0.85rem;">Leia esta frase em voz alta, prestando atenção especial às palavras sublinhadas em azul!</p>
                ${k>0?`<div style="color:#fde047; font-weight:800; margin-bottom:0.7rem;">🔥 Acertos seguidos: ${k}</div>`:""}
                <div style="display:flex; gap:0.75rem; justify-content:center; flex-wrap:wrap; margin:0.65rem 0;">
                    <button type="button" class="vlpt-listen-big" id="vlpt-say-ex" style="margin:0;">🔊 Ouvir modelo</button>
                    <button type="button" class="vlpt-btn" id="vlpt-mic-btn" style="background:#dc2626; border-color:#f87171; padding:0.8rem 1.4rem; font-size:1rem;">🎙️ Falar agora</button>
                </div>
                <div id="vlpt-speech-status" style="color:#94a3b8; font-size:0.9rem; margin-top:0.7rem;">Clique em «Falar agora» e leia em voz clara.</div>
                <div id="vlpt-speech-fb" style="margin-top:0.7rem;"></div>
                <div style="text-align:left; background:rgba(30,41,59,0.7); border-radius:10px; padding:0.8rem; margin-top:1rem; font-size:0.86rem; color:#cbd5e1;">
                    <strong>Dica:</strong> ${o.hintPt}${t?`<br><span style="color:#94a3b8;"><strong>Dansk:</strong> ${o.hintDa}</span>`:""}
                </div>
            `,r.querySelector("#vlpt-say-ex").onclick=()=>z(o.text,.84);const y=r.querySelector("#vlpt-mic-btn"),g=r.querySelector("#vlpt-speech-status"),P=r.querySelector("#vlpt-speech-fb"),w=window.SpeechRecognition||window.webkitSpeechRecognition;if(!w)g.textContent="O seu navegador não suporta reconhecimento de voz (tente Chrome ou Safari).",y.disabled=!0,y.style.opacity="0.5";else{const s=new w;s.lang="da-DK",s.continuous=!1,s.interimResults=!1,y.onclick=()=>{if(x){s.stop();return}try{s.start(),x=!0,g.textContent="🎙️ Ouvindo... fale agora em dinamarquês!",g.style.color="#4ade80"}catch{}},s.onresult=m=>{x=!1;const Q=m.results[0][0].transcript.trim();g.textContent=`Reconhecido: "${Q}"`;const F=Q.toLowerCase().split(/\s+/).map(_=>_.replace(/[.,!?]/g,"")),I=o.targetWords.filter(_=>F.includes(_)),T=I.length===o.targetWords.length;T?k++:k=0,P.innerHTML=`<div style="padding:0.75rem; border-radius:10px; font-weight:800; background:${T?"rgba(34,197,94,0.2)":"rgba(239,68,68,0.2)"}; color:${T?"#4ade80":"#f87171"};">
                        ${T?`🌟 Excelente pronúncia! Todas as palavras-alvo (${I.join(", ")}) foram reconhecidas.`:`💡 Boa tentativa! Tente novamente focando nestas palavras: ${o.targetWords.join(", ")}`}
                    </div>`},s.onerror=()=>{x=!1,g.textContent="Não foi possível ouvir claramente. Tente novamente."},s.onend=()=>{x=!1}}f.appendChild(r)}}u(),j.appendChild(l)}export{G as renderVanskeligeLydePortugisiskView};
