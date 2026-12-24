import{g as Ne,T as tt,U as rt,W as nt,h as it,X as t,Y as at,Z as T}from"./translations-bundle-YTSO-kTR.js";import{s as lt}from"./shuffle-X2-kEKJo.js";import{h as G,s as ie}from"./samtaleIcons-CYp9sdGj.js";import{p as Xe}from"./index-CcpUiu8l.js";const Ze='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',st='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="3" x2="12" y2="21"/><line x1="4" y1="7" x2="20" y2="7"/><path d="M4 7l-2 7h4l-2-7Z"/><path d="M20 7l-2 7h4l-2-7Z"/><line x1="8" y1="21" x2="16" y2="21"/></svg>',dt='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';function Me(k){if(!("speechSynthesis"in window)||!k)return;window.speechSynthesis.cancel();const b=new SpeechSynthesisUtterance(k);b.lang="da-DK",b.rate=.9,window.speechSynthesis.speak(b)}const ot=[{num:1,title:"Sig kun det nødvendige",desc:"Hverken for meget eller for lidt i forhold til samtalens formål.",example:'Effektivt: "Klokken er to." · Høfligt omsvøb: "Undskyld, jeg ville bare lige høre, om du måske ved, hvad klokken er?"'},{num:2,title:"Sig kun det, du mener er sandt",desc:"Lad være med at sige noget, du selv tror er falsk.",example:'Vi bøjer tit reglen for høflighedens skyld: "Åh, kagen var helt nem at lave!" (selvom den tog to timer).'},{num:3,title:"Vær relevant",desc:"Hold dig til emnet i samtalen.",example:'Ved bløde afslag kan man skifte fokus: "Hvor er det hyggeligt! Hvordan går det forresten med..."'},{num:4,title:"Udtryk dig klart og direkte",desc:"Uden flertydighed og omsvøb.",example:'Direkte: "Luk vinduet!" - er 100 % klart, men føles ofte for hårdt på dansk.'}],gt=[{num:1,title:"Vær hensynsfuld",desc:"Vær mindst muligt til besvær, og giv den anden handlefrihed.",example:'"Kunne du måske lukke vinduet, hvis det ikke er til besvær?"'},{num:2,title:"Vær gavmild",desc:"Vis, at du gerne vil opfylde andres ønsker - pålæg dig selv besværet.",example:'"Vil du ikke have en kop kaffe? Det tager mig kun et øjeblik!"'},{num:3,title:"Vær positiv",desc:"Undgå hård kritik; giv ros og vis sympati først.",example:'"Jeg kan rigtig godt lide starten - måske kunne slutningen bare være lidt kortere?"'},{num:4,title:"Vær beskeden",desc:"Undgå at rose dig selv, og tag imod ros på en afdæmpet måde.",example:'"Hvor er din mad lækker!" → "Åh, tak - det var nu bare en helt enkel opskrift."'},{num:5,title:"Vær enig (jo – men)",desc:'Søg fælles forståelse og blødgør uenighed med "jo – men".',example:'"Jo, det er en god pointe – men måske har vi ikke helt tid nok?"'}],Ye=[{id:"vindue",label:"Vinduet står åbent",situation:"Du sidder i et lokale, og det trækker fra et åbent vindue.",levels:[{badge:"Trin 1 · Direkte (Effektivitet)",tilt:-14,effPct:90,polPct:15,text:"Luk vinduet!",analysis:"Følger Effektivitetsregel 1 og 4 (kort og direkte), men bryder Høflighedsregel 1 (indskrænker den andens handlefrihed)."},{badge:"Trin 2 · Blød dansk (Balance)",tilt:4,effPct:55,polPct:75,text:"Kunne du måske lukke vinduet?",analysis:'Spørgsmål + datid ("kunne") + "måske" giver den anden et frit valg (Høflighedsregel 1: hensynsfuld).'},{badge:"Trin 3 · Ekstra hensynsfuld (Høflighed)",tilt:14,effPct:25,polPct:95,text:"Undskyld, fryser du også lidt – er det okay, hvis vi lukker vinduet?",analysis:"Flere ord og omsvøb (bryder Effektivitet 1 & 4), men skaber fælles forståelse og mindst muligt besvær (Høflighed 1 & 5)."}]},{id:"kuglepen",label:"Låne en kuglepen",situation:"Du skal skrive noget ned og mangler en kuglepen.",levels:[{badge:"Trin 1 · Direkte (Effektivitet)",tilt:-14,effPct:90,polPct:15,text:"Giv mig din kuglepen!",analysis:"Kort og tydeligt (Effektivitet 4), men lyder som en ordre og bryder Høflighedsregel 1."},{badge:"Trin 2 · Blød dansk (Balance)",tilt:4,effPct:55,polPct:75,text:"Må jeg lige låne din kuglepen?",analysis:'Småordet "lige" gør tjenesten mindre, så du er mindst muligt til besvær (Høflighedsregel 1).'},{badge:"Trin 3 · Ekstra hensynsfuld (Høflighed)",tilt:14,effPct:25,polPct:95,text:"Undskyld, må jeg låne din kuglepen et øjeblik, hvis du ikke lige bruger den?",analysis:'Giver en nem udvej ("hvis du ikke lige bruger den") - klassisk dansk Høflighedsregel 1.'}]},{id:"uenig",label:"Uenig på et møde",situation:"En kollega foreslår en plan, som du tror tager for lang tid.",levels:[{badge:"Trin 1 · Direkte (Effektivitet)",tilt:-14,effPct:90,polPct:15,text:"Nej, det er en dårlig idé. Vi har ikke tid.",analysis:"Direkte og ærligt (Effektivitet 2 & 4), men bryder Høflighedsregel 3 (kritik) og 5 (uenighed)."},{badge:"Trin 2 · Blød dansk (Balance)",tilt:4,effPct:55,polPct:75,text:"Jeg er ikke helt sikker på, at vi har tid nok.",analysis:'Nedtoner kritikken med "ikke helt sikker på" - beskytter relationen (Høflighed 3).'},{badge:"Trin 3 · Ekstra hensynsfuld (Høflighed)",tilt:14,effPct:25,polPct:95,text:"Jo, det er en rigtig god tanke – men måske mangler vi lidt tid til det?",analysis:'Ros + "jo – men"-konstruktion: du erklærer dig delvist enig først (Høflighed 3 & 5).'}]},{id:"ros",label:"Få ros for mad",situation:'En gæst siger: "Hvor smager din kage fantastisk!"',levels:[{badge:"Trin 1 · Direkte (Effektivitet)",tilt:-14,effPct:85,polPct:20,text:"Ja, jeg er også virkelig god til at bage.",analysis:"Måske 100 % sandt (Effektivitet 2), men bryder Høflighedsregel 4 (beskedenhed) i dansk samtalekultur."},{badge:"Trin 2 · Blød dansk (Balance)",tilt:4,effPct:55,polPct:80,text:"Tak! Det er jeg rigtig glad for, at du kan lide.",analysis:"Venlig og varm modtagelse uden selvros (Høflighed 3 & 4)."},{badge:"Trin 3 · Ekstra beskeden (Høflighed)",tilt:14,effPct:25,polPct:95,text:"Åh, tusind tak - den var nu heldigvis helt nem at lave!",analysis:"Klassisk dansk beskedenhed (Høflighedsregel 4): man nedtoner sin egen indsats, selvom den tog tid."}]},{id:"afslag",label:"Sige nej til invitation",situation:"En ven inviterer dig til middag på lørdag, men du kan ikke.",levels:[{badge:"Trin 1 · Direkte (Effektivitet)",tilt:-14,effPct:90,polPct:15,text:"Nej, jeg kan ikke komme.",analysis:"Kort og sandt (Effektivitet 1 & 2), men virker brat og mangler varme (Høflighed 3)."},{badge:"Trin 2 · Blød dansk (Balance)",tilt:4,effPct:55,polPct:75,text:"Jeg kan desværre ikke på lørdag, men tak for invitationen!",analysis:'"Desværre" + tak viser sympati og bevarer den gode tone (Høflighed 3).'},{badge:"Trin 3 · Ekstra hensynsfuld (Høflighed)",tilt:14,effPct:25,polPct:95,text:"Hvor er det sødt af dig at spørge! Jeg kan desværre ikke på lørdag, men kan vi ikke finde en anden dag?",analysis:"Starter positivt og viser vilje (Høflighed 2 & 3), selvom svaret stadig er nej."}]},{id:"kritik",label:"Give feedback på tekst",situation:"En studiekammerat beder dig læse en tekst, hvor slutningen er for lang.",levels:[{badge:"Trin 1 · Direkte (Effektivitet)",tilt:-14,effPct:90,polPct:15,text:"Slutningen er alt for lang og kedelig.",analysis:"Klart og direkte (Effektivitet 4), men direkte utilfredshed bryder Høflighedsregel 3."},{badge:"Trin 2 · Blød dansk (Balance)",tilt:4,effPct:55,polPct:75,text:"Måske kunne slutningen være lidt kortere?",analysis:'Blødgjort forslag ("måske", "kunne", "lidt") giver skribenten handlefrihed (Høflighed 1).'},{badge:"Trin 3 · Ekstra positiv (Høflighed)",tilt:14,effPct:25,polPct:95,text:"Jeg kan rigtig godt lide starten - måske kunne slutningen bare strammes lidt op?",analysis:'Ros før forslag (Høflighed 3: vær positiv) + lille blødgører ("bare", "lidt").'}]}],Ee=[{ruleTag:"Høflighedsregel 1 · Hensynsfuld",prompt:"Du vil gerne have din nabo til at passe dine planter i weekenden. Hvad er mest naturligt på dansk?",options:[{text:"Du skal vande mine planter i weekenden.",ok:!1,why:"For direkte - indskrænker naboens handlefrihed (bryder Høflighedsregel 1)."},{text:"Undskyld, har du måske mulighed for at vande mine planter i weekenden, hvis det ikke er til besvær?",ok:!0,why:"Spot on! Du giver naboen frihed til at sige nej og viser, at du ikke vil være til besvær (Høflighedsregel 1)."},{text:"Mine planter dør snart, hvis ingen gør noget.",ok:!1,why:"For uklart og indirekte - bryder Effektivitet 4 uden at stille et pænt spørgsmål."}]},{ruleTag:"Høflighedsregel 2 · Gavmild",prompt:"En kollega spørger tøvende, om du har tid til at vise et program på computeren. Hvordan svarer du gavmildt?",options:[{text:"Okay, men kun i to minutter, jeg har travlt.",ok:!1,why:"Får kollegaen til at føle sig til besvær (modsat Høflighedsregel 2)."},{text:"Ja, selvfølgelig! Det tager kun et øjeblik - lad os kigge på det sammen.",ok:!0,why:"Helt rigtigt! Du viser villighed og nedtoner dit eget besvær (Høflighedsregel 2: vær gavmild)."},{text:"Det står i manualen på side 14.",ok:!1,why:"Effektivt faktasvar, men afvisende i en kollegial samtale."}]},{ruleTag:"Høflighedsregel 3 · Positiv",prompt:"Din ven viser stolt sin nye jakke, men farven er ikke lige din smag. Hvordan passer du på stemningen?",options:[{text:"Den farve klæder dig slet ikke.",ok:!1,why:"Direkte kritik bryder Høflighedsregel 3 (vær positiv)."},{text:"Den sidder virkelig godt på dig! Og den ser dejlig varm ud.",ok:!0,why:"Du finder noget ægte positivt at rose i stedet for at kritisere (Høflighedsregel 3)."},{text:"Hvor meget kostede den?",ok:!1,why:"Skifter emne (bryder Effektivitet 3) og kan virke som om du ikke kan lide jakken."}]},{ruleTag:"Høflighedsregel 4 · Beskeden",prompt:'Din lærer siger foran klassen: "Hvor har du lavet en flot præsentation i dag!" Hvad lyder mest dansk?',options:[{text:"Ja, den var virkelig bedre end de andres.",ok:!1,why:"Selvros bryder Høflighedsregel 4 (vær beskeden) på dansk."},{text:"Tusind tak! Jeg var ellers lidt nervøs, men det var sjovt at lave den.",ok:!0,why:"Naturlig dansk balance: du siger tak, men holder tonen beskeden og nede på jorden (Høflighedsregel 4)."},{text:"Nej, den var faktisk rigtig dårlig.",ok:!1,why:"Overdreven selvkritik kan virke akavet - let beskedenhed + tak fungerer bedst."}]},{ruleTag:"Høflighedsregel 5 · Enig (jo – men)",prompt:'En kollega siger: "Vi burde holde alle møder om morgenen kl. 8." Du foretrækker kl. 10. Hvad siger du?',options:[{text:"Nej, kl. 8 er et forfærdeligt tidspunkt.",ok:!1,why:"Direkte uenighed skaber modstand og bryder Høflighedsregel 5."},{text:"Jo, man er jo frisk om morgenen – men kl. 10 passer måske bedre for dem, der afleverer børn?",ok:!0,why:'Perfekt "jo – men"! Du starter med delvis enighed og bringer derefter dit eget synspunkt ind (Høflighedsregel 5).'},{text:"Det bestemmer du selv.",ok:!1,why:"Afslutter samtalen uden at dele dit behov (bryder Effektivitet 1)."}]}],Qe=[{statement:"«Vi burde starte mødet kl. 8 hver dag.»",agreeOpts:["Jo, man når meget om morgenen","Ja, på den ene side er det effektivt","Det har du da egentlig ret i"],butOpts:["men kl. 10 er måske nemmere for flere.","men nogle har lidt lang transport.","men jeg tænker lidt på dem, der afleverer børn."]},{statement:"«Dansk vinter er alt for mørk og kedelig.»",agreeOpts:["Jo, det er virkelig mørkt i november","Det kan jeg godt forstå, du synes","Ja, man savner helt klart solen"],butOpts:["men stearinlys og hygge indendørs er nu også rart.","men foråret føles til gengæld ekstra dejligt.","men sneen kan faktisk gøre det meget lyst."]},{statement:"«Det er altid bedre at bo i hus end i lejlighed.»",agreeOpts:["Jo, det er dejligt med egen have","Det er en god pointe, man har mere plads","Ja, på den ene side er et hus skønt"],butOpts:["men en lejlighed kræver mindre arbejde.","men i byen er man tættere på bus og indkøb.","men det kommer måske også an på prisen."]},{statement:"«Man skal altid svare på beskeder med det samme.»",agreeOpts:["Jo, det er rart med hurtige svar","Det har du da ret i, hvis det haster","Ja, det viser helt klart interesse"],butOpts:["men nogle gange har man brug for lidt ro.","men på arbejdet kan man ikke altid tjekke telefonen.","men et par timer senere er vel også okay."]}];function pt(){if(document.getElementById("sh-principper-styles"))return;const k=document.createElement("style");k.id="sh-principper-styles",k.textContent=`
        .shp-card {
            background: rgba(15, 23, 42, 0.88);
            border: 1px solid rgba(148, 163, 184, 0.22);
            border-radius: 16px;
            padding: 1.25rem 1.35rem;
            margin-bottom: 1.1rem;
            color: #f1f5f9;
        }
        .shp-card h3 {
            margin: 0 0 0.35rem;
            font-size: 1.08rem;
            font-weight: 800;
            display: flex;
            align-items: center;
            gap: 0.45rem;
            color: #f8fafc;
        }
        .shp-sub {
            margin: 0 0 0.9rem;
            font-size: 0.88rem;
            color: #94a3b8;
            line-height: 1.5;
        }
        .shp-chip-row {
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
            margin-bottom: 0.9rem;
        }
        .shp-chip {
            background: rgba(30, 41, 59, 0.9);
            border: 1px solid rgba(148, 163, 184, 0.26);
            color: #cbd5e1;
            padding: 0.38rem 0.78rem;
            border-radius: 999px;
            font-size: 0.82rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.15s ease;
        }
        .shp-chip:hover {
            border-color: #38bdf8;
            color: #ffffff;
        }
        .shp-chip.active {
            background: #2b6e78;
            border-color: #4c9ba6;
            color: #ffffff;
        }
        .shp-scale-box {
            background: rgba(7, 13, 25, 0.78);
            border: 1px solid rgba(148, 163, 184, 0.18);
            border-radius: 14px;
            padding: 1rem 1.1rem;
            margin-bottom: 0.85rem;
        }
        .shp-beam-wrap {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.75rem;
            margin-bottom: 0.75rem;
        }
        .shp-meter {
            flex: 1;
            display: flex;
            flex-direction: column;
            gap: 0.3rem;
        }
        .shp-meter-label {
            font-size: 0.76rem;
            font-weight: 700;
            display: flex;
            justify-content: space-between;
        }
        .shp-bar-track {
            height: 7px;
            border-radius: 999px;
            background: rgba(148, 163, 184, 0.16);
            overflow: hidden;
        }
        .shp-bar-fill {
            height: 100%;
            border-radius: 999px;
            transition: width 0.25s ease;
        }
        .shp-slider-tabs {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 0.45rem;
            margin-bottom: 0.9rem;
        }
        .shp-level-btn {
            background: rgba(30, 41, 59, 0.85);
            border: 1px solid rgba(148, 163, 184, 0.24);
            color: #cbd5e1;
            padding: 0.5rem 0.6rem;
            border-radius: 10px;
            font-size: 0.8rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.15s ease;
        }
        .shp-level-btn.active {
            background: rgba(56, 189, 248, 0.18);
            border-color: #38bdf8;
            color: #f8fafc;
        }
        .shp-sentence-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.75rem;
            flex-wrap: wrap;
            padding: 0.85rem 1rem;
            border-radius: 12px;
            background: rgba(30, 41, 59, 0.65);
            border-left: 3px solid #38bdf8;
            margin-bottom: 0.65rem;
        }
        .shp-sentence-text {
            font-size: 1.05rem;
            font-weight: 800;
            color: #ffffff;
            line-height: 1.45;
        }
        .shp-speak-btn {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.2);
            color: #e2e8f0;
            padding: 0.35rem 0.7rem;
            border-radius: 999px;
            font-size: 0.78rem;
            font-weight: 700;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 0.35rem;
            flex-shrink: 0;
        }
        .shp-speak-btn:hover {
            border-color: #4c9ba6;
            background: rgba(76, 155, 166, 0.14);
        }
        .shp-analysis {
            font-size: 0.86rem;
            color: #cbd5e1;
            line-height: 1.5;
        }
        .shp-two-col {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
            gap: 0.85rem;
        }
        .shp-col-box {
            background: rgba(7, 13, 25, 0.68);
            border: 1px solid rgba(148, 163, 184, 0.18);
            border-radius: 14px;
            padding: 0.9rem 1rem;
        }
        .shp-col-title {
            font-size: 0.88rem;
            font-weight: 800;
            margin: 0 0 0.65rem;
            display: flex;
            align-items: center;
            gap: 0.4rem;
        }
        .shp-rule-item {
            width: 100%;
            text-align: left;
            background: rgba(30, 41, 59, 0.55);
            border: 1px solid rgba(148, 163, 184, 0.16);
            border-radius: 10px;
            padding: 0.6rem 0.75rem;
            margin-bottom: 0.45rem;
            color: #e2e8f0;
            cursor: pointer;
            transition: border-color 0.15s ease;
        }
        .shp-rule-item:hover {
            border-color: rgba(148, 163, 184, 0.42);
        }
        .shp-rule-head {
            font-size: 0.86rem;
            font-weight: 700;
            color: #f8fafc;
        }
        .shp-rule-desc {
            font-size: 0.8rem;
            color: #94a3b8;
            margin-top: 0.18rem;
            line-height: 1.4;
        }
        .shp-rule-ex {
            margin-top: 0.45rem;
            padding-top: 0.45rem;
            border-top: 1px solid rgba(148, 163, 184, 0.16);
            font-size: 0.8rem;
            color: #7dd3fc;
            line-height: 1.45;
        }
        .shp-opt-btn {
            width: 100%;
            text-align: left;
            background: rgba(30, 41, 59, 0.72);
            border: 1px solid rgba(148, 163, 184, 0.22);
            border-radius: 11px;
            padding: 0.7rem 0.9rem;
            margin-bottom: 0.5rem;
            color: #f1f5f9;
            font-size: 0.9rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.15s ease;
        }
        .shp-opt-btn:hover {
            border-color: #38bdf8;
        }
        .shp-opt-btn.ok {
            background: rgba(34, 197, 94, 0.16);
            border-color: #22c55e;
        }
        .shp-opt-btn.err {
            background: rgba(239, 68, 68, 0.14);
            border-color: #ef4444;
        }
        .shp-fb {
            margin-top: 0.55rem;
            padding: 0.7rem 0.9rem;
            border-radius: 10px;
            font-size: 0.86rem;
            line-height: 1.45;
        }
        .shp-fb.ok {
            background: rgba(34, 197, 94, 0.14);
            border: 1px solid rgba(34, 197, 94, 0.45);
            color: #dcfce7;
        }
        .shp-fb.err {
            background: rgba(239, 68, 68, 0.14);
            border: 1px solid rgba(239, 68, 68, 0.45);
            color: #fee2e2;
        }
        .shp-input {
            width: 100%;
            box-sizing: border-box;
            background: rgba(7, 13, 25, 0.85);
            border: 1px solid rgba(148, 163, 184, 0.28);
            border-radius: 10px;
            padding: 0.55rem 0.8rem;
            color: #f8fafc;
            font-size: 0.88rem;
            margin-top: 0.35rem;
        }
        .shp-input:focus {
            outline: none;
            border-color: #38bdf8;
        }
        @media (max-width: 640px) {
            .shp-slider-tabs { grid-template-columns: 1fr; }
        }
    `,document.head.appendChild(k)}function mt(){pt();const k=document.createElement("div"),b=document.createElement("div");b.className="shp-card";let N=0,e=1;function d(){const s=Ye[N],g=s.levels[e];b.innerHTML=`
            <h3>${st} <span>A. Vægtskålen: Skru op for høfligheden</span></h3>
            <p class="shp-sub">Vælg en hverdagssituation og mærk forskellen, når du skruer fra ren <strong>effektivitet</strong> (direkte) mod dansk <strong>høflighed</strong>.</p>
            <div class="shp-chip-row">
                ${Ye.map((p,x)=>`
                    <button type="button" class="shp-chip ${x===N?"active":""}" data-ci="${x}">${p.label}</button>
                `).join("")}
            </div>
            <div style="font-size:0.86rem; color:#cbd5e1; margin-bottom:0.65rem;"><strong>Situation:</strong> ${s.situation}</div>
            <div class="shp-slider-tabs">
                <button type="button" class="shp-level-btn ${e===0?"active":""}" data-li="0">1. Direkte (Effektiv)</button>
                <button type="button" class="shp-level-btn ${e===1?"active":""}" data-li="1">2. Blød dansk</button>
                <button type="button" class="shp-level-btn ${e===2?"active":""}" data-li="2">3. Ekstra hensynsfuld</button>
            </div>
            <div class="shp-scale-box">
                <div class="shp-beam-wrap">
                    <div class="shp-meter">
                        <div class="shp-meter-label" style="color:#fbbf24;"><span>Effektivitet (kort & direkte)</span><span>${g.effPct}%</span></div>
                        <div class="shp-bar-track"><div class="shp-bar-fill" style="width:${g.effPct}%; background:#f59e0b;"></div></div>
                    </div>
                    <div class="shp-meter">
                        <div class="shp-meter-label" style="color:#7dd3fc;"><span>Høflighed (relation & hensyn)</span><span>${g.polPct}%</span></div>
                        <div class="shp-bar-track"><div class="shp-bar-fill" style="width:${g.polPct}%; background:#38bdf8;"></div></div>
                    </div>
                </div>
                <div class="shp-sentence-row">
                    <div class="shp-sentence-text">»${g.text}«</div>
                    <button type="button" class="shp-speak-btn" id="shp-slider-speak">${Ze}<span>Lyt</span></button>
                </div>
                <div class="shp-analysis"><strong>Pragmatik-røntgen (${g.badge}):</strong> ${g.analysis}</div>
            </div>
        `,b.querySelectorAll(".shp-chip[data-ci]").forEach(p=>{p.onclick=()=>{N=Number(p.dataset.ci),d()}}),b.querySelectorAll(".shp-level-btn[data-li]").forEach(p=>{p.onclick=()=>{e=Number(p.dataset.li),d()}}),b.querySelector("#shp-slider-speak").onclick=()=>Me(g.text)}d(),k.appendChild(b);const S=document.createElement("div");S.className="shp-card";let $="pol_1";function Y(){S.innerHTML=`
            <h3>B. De to principper i samtalens kunst</h3>
            <p class="shp-sub">Klik på en regel for at se, hvordan den virker i dansk hverdagssprog.</p>
            <div class="shp-two-col">
                <div class="shp-col-box">
                    <div class="shp-col-title" style="color:#fbbf24;">Effektivitetsreglerne (1–4)</div>
                    ${ot.map(s=>{const g=`eff_${s.num}`,p=$===g;return`
                            <button type="button" class="shp-rule-item" data-rk="${g}">
                                <div class="shp-rule-head">${s.num}. ${s.title}</div>
                                <div class="shp-rule-desc">${s.desc}</div>
                                ${p?`<div class="shp-rule-ex">${s.example}</div>`:""}
                            </button>
                        `}).join("")}
                </div>
                <div class="shp-col-box">
                    <div class="shp-col-title" style="color:#7dd3fc;">Høflighedsreglerne (1–5)</div>
                    ${gt.map(s=>{const g=`pol_${s.num}`,p=$===g;return`
                            <button type="button" class="shp-rule-item" data-rk="${g}">
                                <div class="shp-rule-head">${s.num}. ${s.title}</div>
                                <div class="shp-rule-desc">${s.desc}</div>
                                ${p?`<div class="shp-rule-ex">${s.example}</div>`:""}
                            </button>
                        `}).join("")}
                </div>
            </div>
        `,S.querySelectorAll(".shp-rule-item").forEach(s=>{s.onclick=()=>{const g=s.dataset.rk;$=$===g?"":g,Y()}})}Y(),k.appendChild(S);const w=document.createElement("div");w.className="shp-card";let E=0,v=null;const F=new Set;function P(){const s=Ee[E];w.innerHTML=`
            <h3>C. De 5 høflighedsregler i praksis (${F.size}/${Ee.length})</h3>
            <p class="shp-sub">Vælg det svar, der rammer dansk høflighed bedst, og se hvilken regel der er på spil.</p>
            <div class="shp-chip-row">
                ${Ee.map((p,x)=>`
                    <button type="button" class="shp-chip ${x===E?"active":""}" data-qi="${x}">
                        ${F.has(x)?`${dt} `:""}Regel ${x+1}
                    </button>
                `).join("")}
            </div>
            <div style="font-size:0.78rem; font-weight:700; color:#7dd3fc; margin-bottom:0.3rem;">${s.ruleTag}</div>
            <div style="font-size:0.96rem; font-weight:700; color:#f8fafc; margin-bottom:0.75rem; line-height:1.45;">${s.prompt}</div>
            <div id="shp-q-opts">
                ${s.options.map((p,x)=>`<button type="button" class="shp-opt-btn ${v===x?p.ok?"ok":"err":""}" data-oi="${x}">»${p.text}«</button>`).join("")}
            </div>
            ${v!==null?`
                <div class="shp-fb ${s.options[v].ok?"ok":"err"}">
                    <strong>${s.options[v].ok?"Rigtigt!":"Ikke helt:"}</strong> ${s.options[v].why}
                </div>
                ${s.options[v].ok&&E<Ee.length-1?`
                    <div style="margin-top:0.65rem;">
                        <button type="button" class="shp-chip active" id="shp-q-next">Næste regel →</button>
                    </div>
                `:""}
            `:""}
        `,w.querySelectorAll(".shp-chip[data-qi]").forEach(p=>{p.onclick=()=>{E=Number(p.dataset.qi),v=null,P()}}),w.querySelectorAll(".shp-opt-btn").forEach(p=>{p.onclick=()=>{v=Number(p.dataset.oi),s.options[v].ok&&(F.add(E),Me(s.options[v].text)),P()}});const g=w.querySelector("#shp-q-next");g&&(g.onclick=()=>{E++,v=null,P()})}P(),k.appendChild(w);const H=document.createElement("div");H.className="shp-card";let Q=0,L=0,h=0,u="";function D(){const s=Qe[Q],g=s.agreeOpts[L],p=u.trim()?u.trim().toLowerCase().startsWith("men")?u.trim():`men ${u.trim()}`:s.butOpts[h];H.innerHTML=`
            <h3>D. Byg en «jo – men»-sætning (Høflighedsregel 5)</h3>
            <p class="shp-sub">Når du er uenig på dansk, starter du ofte med <strong>delvis enighed</strong> og tilføjer derefter dit eget synspunkt med <strong>men</strong>.</p>
            <div class="shp-chip-row">
                ${Qe.map((m,_)=>`
                    <button type="button" class="shp-chip ${_===Q?"active":""}" data-jmi="${_}">Påstand ${_+1}</button>
                `).join("")}
            </div>
            <div style="padding:0.75rem 0.95rem; border-radius:10px; background:rgba(30,41,59,0.55); margin-bottom:0.85rem; font-size:0.95rem; font-weight:700; color:#f8fafc;">
                Samtalepartner siger: ${s.statement}
            </div>
            <div style="margin-bottom:0.75rem;">
                <div style="font-size:0.8rem; font-weight:800; color:#4ade80; margin-bottom:0.35rem;">1. Delvis enighed (blød start):</div>
                <div class="shp-chip-row" style="margin-bottom:0;">
                    ${s.agreeOpts.map((m,_)=>`
                        <button type="button" class="shp-chip ${_===L?"active":""}" data-ai="${_}">${m}</button>
                    `).join("")}
                </div>
            </div>
            <div style="margin-bottom:0.85rem;">
                <div style="font-size:0.8rem; font-weight:800; color:#7dd3fc; margin-bottom:0.35rem;">2. Dit eget synspunkt (blød uenighed):</div>
                <div class="shp-chip-row" style="margin-bottom:0.35rem;">
                    ${s.butOpts.map((m,_)=>`
                        <button type="button" class="shp-chip ${!u.trim()&&_===h?"active":""}" data-bi="${_}">${m}</button>
                    `).join("")}
                </div>
                <input type="text" id="shp-jm-custom" class="shp-input" value="${u.replace(/"/g,"&quot;")}" placeholder="Eller skriv din egen fortsættelse efter 'men'..." autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" />
            </div>
            <div class="shp-sentence-row" style="margin-bottom:0;">
                <div class="shp-sentence-text"><span style="color:#86efac;">${g}</span> – <span style="color:#7dd3fc;">${p}</span></div>
                <button type="button" class="shp-speak-btn" id="shp-jm-speak">${Ze}<span>Lyt</span></button>
            </div>
        `,H.querySelectorAll(".shp-chip[data-jmi]").forEach(m=>{m.onclick=()=>{Q=Number(m.dataset.jmi),L=0,h=0,u="",D()}}),H.querySelectorAll(".shp-chip[data-ai]").forEach(m=>{m.onclick=()=>{L=Number(m.dataset.ai),D()}}),H.querySelectorAll(".shp-chip[data-bi]").forEach(m=>{m.onclick=()=>{h=Number(m.dataset.bi),u="",D()}});const x=H.querySelector("#shp-jm-custom");x.oninput=m=>{u=m.target.value;const _=H.querySelector(".shp-sentence-text"),le=u.trim()?u.trim().toLowerCase().startsWith("men")?u.trim():`men ${u.trim()}`:s.butOpts[h];_&&(_.innerHTML=`<span style="color:#86efac;">${g}</span> – <span style="color:#7dd3fc;">${le}</span>`)},H.querySelector("#shp-jm-speak").onclick=()=>{const m=u.trim()?u.trim().toLowerCase().startsWith("men")?u.trim():`men ${u.trim()}`:s.butOpts[h];Me(`${g} – ${m}`)}}return D(),k.appendChild(H),k}const _e={kontakt:{id:"kontakt",label:"Kontakt & bøn",short:"KONTAKT & BØN",subtitle:"Undskyld (til fremmede), modalverber, gerne & bede om",color:"#f59e0b",border:"rgba(245, 158, 11, 0.8)",bg:"rgba(245, 158, 11, 0.16)",count:6},bloedgoer:{id:"bloedgoer",label:"Blødgør & hjælp",short:"BLØDGØR & HJÆLP",subtitle:"Bare, lige, være sød at, tilbyde hjælp & byde velkommen",color:"#06b6d4",border:"rgba(6, 182, 212, 0.82)",bg:"rgba(6, 182, 212, 0.16)",count:5},tak:{id:"tak",label:"Tak & svar",short:"TAK & SVAR",subtitle:"Tak for..., Mange/Tusind tak, Det var så lidt & velbekomme",color:"#10b981",border:"rgba(16, 185, 129, 0.82)",bg:"rgba(16, 185, 129, 0.16)",count:6},afslag:{id:"afslag",label:"Afslag & takt",short:"AFSLAG & TAKT",subtitle:"Ellers tak, springe over, undskylde uheld & punktlighed",color:"#c084fc",border:"rgba(192, 132, 252, 0.82)",bg:"rgba(168, 85, 247, 0.16)",count:3}},je=[{num:1,id:"p1_undskyld_fremmed",phrase:"Undskyld, må jeg spørge dig om noget?",shortLabel:"Undskyld, må jeg...",pillar:"kontakt",socialContext:"Til fremmede på gaden, i bussen eller i butikken",intonation:'Blødt, venligt "Undskyld" + stigende spørgetone ↗ og smil',x:11.5,y:36,pointerDir:"down",bodyCue:"Rejsende med blå rygsæk ved busstoppestedet til venstre, der hilser høfligt på en fremmed.",definition:'Når du henvender dig til en person, du IKKE kender, åbner du altid med "Undskyld..." efterfulgt af et høfligt spørgsmål ("...må jeg spørge dig om noget?" / "...ved du hvor bussen holder?").',dialogueA:"<strong>Undskyld, må jeg spørge dig om noget?</strong> Ved du, hvor bussen til Aarhus C holder?",dialogueB:"Ja da! Den holder lige rundt om hjørnet derovre.",trapTip:'Brug KUN "Undskyld..." som samtalestarter til fremmede. Til kolleger og venner lyder "Undskyld" for formelt og stift!',videoRef:"Video 1: At være høflig på dansk (7n3b8G1ZeC4 • 00:43–02:00) & Short (souhu5MhU28)",videoTab:"tab_video_please",ttsText:"Undskyld, må jeg spørge dig om noget? Ved du, hvor toilettet er?",ttsRate:.9,ttsPitch:1.03},{num:2,id:"p2_forstyrre_kollega",phrase:"Må jeg (lige) forstyrre dig et øjeblik?",shortLabel:"Må jeg forstyrre...?",pillar:"kontakt",socialContext:"Til kolleger, undervisere eller folk du allerede kender",intonation:'Varmt smil + blødt tryk på "forstyrre" og "øjeblik" ↗',x:45,y:13,pointerDir:"down",bodyCue:"Kvinden i orange blazer øverst midt-venstre, der smiler varmt til sin kollega ved laptoppen.",definition:'Når du kender personen (fx en kollega på kontoret eller læreren på sprogskolen), dropper du ordet "Undskyld" og går direkte til et smil + "Må jeg lige forstyrre dig et øjeblik?".',dialogueA:"(Smiler ved skrivebordet) <strong>Må jeg lige forstyrre dig et øjeblik?</strong>",dialogueB:"Ja, selvfølgelig! Hvad tænker du på?",trapTip:'Småordet "lige" gør spørgsmålet ekstra blødt og signalerer, at det kun tager kort tid.',videoRef:"Video 1: At være høflig på dansk (7n3b8G1ZeC4 • 02:01–02:47)",videoTab:"tab_video_please",ttsText:"Må jeg lige forstyrre dig et øjeblik?",ttsRate:.92,ttsPitch:1.04},{num:3,id:"p3_gerne_bede_om",phrase:"Jeg vil gerne bede om...",shortLabel:"Jeg vil gerne bede om...",pillar:"kontakt",socialContext:"Når du bestiller i bageren, på café eller i en butik",intonation:'Tydeligt tryk på "gerne" og blødt "bede om" [be’ om]',x:21.5,y:18,pointerDir:"down",bodyCue:"Kunden ved bagermontren øverst til venstre, der peger på to croissanter med et smil.",definition:'Danskernes vigtigste erstatning for "please", når man køber eller bestiller noget. Kombinationen af "vil gerne" + "bede om" gør bestillingen varm, respektfuld og 100 % naturlig på dansk.',dialogueA:"Hej! <strong>Jeg vil gerne bede om</strong> to croissanter og en kop filterkaffe.",dialogueB:"Det kan du tro! Skal det være til at tage med?",trapTip:'Sig ALDRIG "Jeg vil have..." i en butik eller café på dansk – det lyder krævende og uhøfligt som et lille barn!',videoRef:"Video 3: At være høflig på dansk (crsbmifVWuU • 00:22)",videoTab:"tab_video_please",ttsText:"Jeg vil gerne bede om to croissanter.",ttsRate:.9,ttsPitch:1.02},{num:4,id:"p4_maa_jeg_bede_om",phrase:"Må jeg bede om kvitteringen / bonen?",shortLabel:"Må jeg bede om...?",pillar:"kontakt",socialContext:'Ved kassen i supermarkedet, bageren eller ved middagsbordet ("Må jeg bede om saltet?")',intonation:'Venlig spørgetone ↗ med blødt d i "bede" [må jeg be’ om]',x:30.5,y:31,pointerDir:"down",bodyCue:"Kunden i grøn trøje med bonen i hånden foran kasseapparatet til venstre.",definition:'"Må jeg bede om..." bruges både i butikker ("Må jeg bede om bonen/kvitteringen?") og ved spisebordet ("Må jeg bede om vandet?"). Det fungerer præcis som "May I please have...".',dialogueA:"Tak! <strong>Må jeg bede om kvitteringen?</strong>",dialogueB:"Ja, værsgo – den er lige her.",trapTip:'På dansk hedder kvitteringen i supermarkedet og bageren ofte "bonen" [bʌnən].',videoRef:"Video 3: At være høflig på dansk (crsbmifVWuU • 00:45)",videoTab:"tab_video_please",ttsText:"Må jeg bede om kvitteringen?",ttsRate:.9,ttsPitch:1.03},{num:5,id:"p5_skulle_tilfaeldigvis",phrase:"Skulle du tilfældigvis have en..., jeg må låne?",shortLabel:"Skulle du tilfældigvis...",pillar:"kontakt",socialContext:"Når du ekstra høfligt vil låne noget af en kollega, klassekammerat eller nabo",intonation:'"Skulle" udtales i talesprog kort som [sku’] + venligt stigende tone ↗',x:37.5,y:37,pointerDir:"down",bodyCue:"Manden i blå trøje ved arbejdsbordet i midten, der rækker hånden høfligt frem mod kuglepennene.",definition:`Når danskere vil gøre et spørgsmål ekstra høfligt, bruger vi datids-modalverbet "skulle" (udtalt "sku'") sammen med "tilfældigvis". Det giver modtageren en nem udvej, hvis de ikke har tingen.`,dialogueA:"<strong>Skulle du tilfældigvis have en kuglepen, jeg må låne?</strong>",dialogueB:"Ja da, du kan bare tage den blå her på bordet!",trapTip:'Almindeligt høfligt: "Må jeg låne din kuglepen?" - Ekstra høfligt: "Skulle du tilfældigvis have en kuglepen, jeg må låne?".',videoRef:"Video 2: At være høflig på dansk (oOC-HES6Hk4 • 01:14–01:45)",videoTab:"tab_video_please",ttsText:"Skulle du tilfældigvis have en kuglepen, jeg må låne?",ttsRate:.9,ttsPitch:1.02},{num:6,id:"p6_skulle_vel_ikke",phrase:"Du skulle vel ikke have set mine briller?",shortLabel:"Du skulle vel ikke...?",pillar:"kontakt",socialContext:"Når du høfligt spørger efter noget, du leder efter eller håber, den anden ved",intonation:`Blødt "sku' vel ik'" med spørgende slutning ↗`,x:48.5,y:39,pointerDir:"down",bodyCue:"Kollegaen ved bordet i midten, der klapper sine lommer og leder efter brillerne på bordet.",definition:'En ægte dansk høflighedsklassiker! Ved at spørge negativt med "skulle + vel ikke" lægger du nul pres på den anden. Fordi spørgsmålet indeholder "ikke", svarer man "Nej" eller "Jo!" (aldrig "Ja").',dialogueA:"<strong>Du skulle vel ikke have set mine briller?</strong>",dialogueB:"<strong>Jo!</strong> De ligger lige der på bordet foran dig.",trapTip:'Husk reglen fra Ja/Jo-videoen: Fordi der er "ikke" i "Du skulle vel ikke...", skal et positivt svar altid starte med "Jo!".',videoRef:"Video 2: At være høflig på dansk (oOC-HES6Hk4 • 01:46–02:06)",videoTab:"tab_video_please",ttsText:"Du skulle vel ikke have set mine briller?",ttsRate:.9,ttsPitch:1.03},{num:7,id:"p7_vaere_soed_at",phrase:"Vil du være sød at hjælpe mig med...?",shortLabel:"Vil du være sød at...?",pillar:"bloedgoer",socialContext:"Når du beder en kollega, ven eller medarbejder om en konkret tjeneste",intonation:'Varmt tonefald med tryk på "sød" og "hjælpe" ↗',x:50.5,y:24,pointerDir:"up",bodyCue:"Kollegaen ved den bærbare computer øverst midt-venstre, der hjælper med et dokument.",definition:'"Vil du være sød at..." (eller lidt kortere: "Vil du hjælpe mig med en ting?") er en varm og anerkendende måde at bede om hjælp på – både på arbejdspladsen og derhjemme.',dialogueA:"<strong>Vil du være sød at hjælpe mig med</strong> at tjekke den her mail på dansk?",dialogueB:"Ja, selvfølgelig! Lad mig lige se på den.",trapTip:'Til tætte venner og familie kan du også bare sige "Kan du lukke vinduet?", men på jobbet er "Vil du..." eller "Vil du være sød at..." meget bedre.',videoRef:"Video 2: At være høflig på dansk (oOC-HES6Hk4 • 00:48 & 02:07)",videoTab:"tab_video_please",ttsText:"Vil du være sød at hjælpe mig med en ting?",ttsRate:.9,ttsPitch:1.04},{num:8,id:"p8_bare_lige_spoergsmaal",phrase:"Jeg har bare / lige et spørgsmål til",shortLabel:"Bare / lige et spørgsmål",pillar:"bloedgoer",socialContext:"Til møder, i undervisningen eller hos lægen/kommunen, når du vil spørge om én ting mere",intonation:'Blødt, afdæmpet tonefald hvor "bare" eller "lige" beroliger lytteren →',x:44.5,y:61,pointerDir:"down",bodyCue:"Kvinden i hvid skjorte ved flipover-tavlen i midten, der løfter én finger venligt.",definition:'Småordene "bare" og "lige" fungerer som dansk høfligheds-balsam: De viser, at du ikke vil tage hele mødet, men kun har et hurtigt, lille ekstraspørgsmål.',dialogueA:"Inden vi slutter – <strong>jeg har bare lige et spørgsmål til!</strong>",dialogueB:"Ja, endelig! Spørg bare.",trapTip:'Du kan bruge enten "bare", "lige" eller begge to sammen ("bare lige") til at gøre sætningen ubesværet.',videoRef:"Video 3: At være høflig på dansk (crsbmifVWuU • 01:33)",videoTab:"tab_video_please",ttsText:"Jeg har bare lige et spørgsmål til.",ttsRate:.92,ttsPitch:1.02},{num:9,id:"p9_hvad_kan_jeg_hjaelpe",phrase:"Hvad kan jeg hjælpe dig med? / Hvad kan jeg gøre for dig?",shortLabel:"Hvad kan jeg hjælpe med?",pillar:"bloedgoer",socialContext:"Når du arbejder i service/butik, tager telefonen eller tager imod en kollega ved dit bord",intonation:'Åbent, imødekommende tonefald med tryk på "hjælpe" eller "gøre" ↘',x:29.5,y:8,pointerDir:"down",bodyCue:"Bageren i forklæde bag disken øverst til venstre, der tager smilende imod kunden.",definition:"Den klassiske høflige åbning, når nogen henvender sig til dig i en butik, i receptionen eller på kontoret. Viser med det samme, at du er klar og imødekommende.",dialogueA:"Hej og velkommen! <strong>Hvad kan jeg hjælpe dig med i dag?</strong>",dialogueB:"Hej! Jeg vil gerne bede om to rundstykker med ost.",trapTip:'Både "Hvad kan jeg hjælpe (dig) med?" og "Hvad kan jeg gøre for dig?" er lige høflige og almindelige.',videoRef:"Video 3: At være høflig på dansk (crsbmifVWuU • 01:03–01:32)",videoTab:"tab_video_please",ttsText:"Hvad kan jeg hjælpe dig med?",ttsRate:.92,ttsPitch:1.05},{num:10,id:"p10_du_siger_bare_til",phrase:"Du siger bare til, hvis du har brug for hjælp (en hånd)!",shortLabel:"Du siger bare til!",pillar:"bloedgoer",socialContext:"Når du tilbyder din hjælp til en ven (fx ved flytning) eller en ny kollega",intonation:'Varmt, uformelt og opmuntrende med tryk på "siger bare til" ↗',x:88,y:64,pointerDir:"down",bodyCue:"Vennen i orange trøje nederst til højre, der rækker hænderne frem for at hjælpe med flyttekassen.",definition:'På dansk elsker vi at tilbyde hjælp med udtrykket "Du siger bare til..." eller "Sig til, hvis du har brug for en hånd!". Det viser omsorg uden at presse hjælpen ned over hovedet på den anden.',dialogueA:"Jeg skal flytte i ny lejlighed på lørdag.",dialogueB:"Fedt! <strong>Du siger bare til, hvis du har brug for en ekstra hånd med flytningen!</strong>",trapTip:'"En hånd" eller "en ekstra hånd" er det mest brugte hverdagsudtryk for praktisk hjælp på dansk.',videoRef:"Video 3 (crsbmifVWuU • 02:13) & Short: At tilbyde sin hjælp (OsSuUzENs4U)",videoTab:"tab_video_shorts",ttsText:"Du siger bare til, hvis du har brug for en ekstra hånd!",ttsRate:.92,ttsPitch:1.04},{num:11,id:"p11_kom_bare_ind",phrase:"Kom bare ind, det er jo koldt!",shortLabel:"Kom bare ind!",pillar:"bloedgoer",socialContext:"Når du byder gæster velkommen ved hoveddøren eller inviterer en kollega ind på kontoret",intonation:'Varmt og gæstfrit med tryk på "Kom bare ind"',x:87.5,y:11,pointerDir:"down",bodyCue:"Værten i gul trøje ved den åbne hoveddør øverst til højre, der byder den frysende gæst indenfor.",definition:'Når man giver lov eller inviterer nogen indenfor på dansk, gør småordet "bare" invitationen varm og afslappet ("Kom bare ind!", "Sæt dig bare ned!"), mens "jo" skaber fælles forståelse.',dialogueA:"(Ringer på døren i blæsevejr) Hej!",dialogueB:"Hej! <strong>Kom bare ind, det er jo koldt derude!</strong>",trapTip:'Uden "bare" kan bydeformen ("Kom ind!") lyde som en ordre – med "bare" ("Kom bare ind!") bliver det en varm invitation!',videoRef:"Video 3: At være høflig på dansk (crsbmifVWuU • 01:51)",videoTab:"tab_video_please",ttsText:"Kom bare ind, det er jo koldt!",ttsRate:.92,ttsPitch:1.05},{num:12,id:"p12_tusind_tak_hjaelpen",phrase:"Tusind tak for hjælpen! (Mange tak for din tid / oplysningen)",shortLabel:"Tusind tak for hjælpen!",pillar:"tak",socialContext:"Når nogen har hjulpet dig, givet dig svar i telefonen eller brugt tid på et møde",intonation:'Begejstret tryk på "Tusind" (eller "Mange") + "hjælpen"',x:43,y:92,pointerDir:"up",bodyCue:"Kollegaen i mørkeblå trøje nederst midt-venstre, der modtager mappen med et taknemmeligt smil.",definition:'Danskere siger sjældent kun et kort "Tak" – vi sætter næsten altid "for + det vi takker for" bagefter (fx "Tak for hjælpen", "Tak for oplysningen", "Tak for din tid") og forstærker med "Mange tak" eller "Tusind tak".',dialogueA:"Værsgo, nu har jeg rettet tallene i rapporten for dig.",dialogueB:"<strong>Tusind tak for hjælpen!</strong> Det reddede virkelig min dag.",trapTip:'I telefonen med kundeservice eller receptionen siger danskere næsten altid: "Tak for oplysningen!" eller "Tak for hjælpen!".',videoRef:"Video 4: At være høflig på dansk (vuepGzOIN9M • 00:55–02:15)",videoTab:"tab_video_tak",ttsText:"Tusind tak for hjælpen!",ttsRate:.92,ttsPitch:1.06},{num:13,id:"p13_det_var_saa_lidt",phrase:"Det var så lidt! / Selv tak! (Ingen årsag)",shortLabel:"Det var så lidt! / Selv tak!",pillar:"tak",socialContext:'Dit høflige svar, hver gang nogen siger "Tak for hjælpen" til dig',intonation:"Venligt, let og afvæbnende tonefald ↗",x:13.5,y:29,pointerDir:"down",bodyCue:"Den lokale i brun jakke ved busstoppestedet til venstre, der smilende har vist vej.",definition:'En samtale fungerer først, når man også kan svare på et tak! Når du har hjulpet nogen, svarer du "Det var så lidt" (eller kort: "Så lidt"), "Selv tak", "Det var ikke noget" eller lidt mere formelt "Ingen årsag".',dialogueA:"Mange tak for hjælpen med at finde bussen!",dialogueB:"<strong>Det var så lidt!</strong> God tur til Aarhus.",trapTip:'"Selv tak" bruges især, når begge parter har haft glæde af samtalen eller mødet!',videoRef:"Video 5: Tak på dansk (CgTKqch-38c • 00:02–00:43 & 02:19–02:59)",videoTab:"tab_video_tak",ttsText:"Det var så lidt! Selv tak!",ttsRate:.92,ttsPitch:1.05},{num:14,id:"p14_tak_for_mad",phrase:"Tak for mad! ↔ Velbekomme!",shortLabel:"Tak for mad! ↔ Velbekomme!",pillar:"tak",socialContext:"Efter hvert fælles måltid i Danmark (hjemme, hos venner og i kantinen)",intonation:'Varmt "Tak for mad!" efterfulgt af værtens "Velbekomme!"',x:61,y:20,pointerDir:"down",bodyCue:"Gæsterne ved det opdækkede middagsbord med stearinlys øverst midt-højre.",definition:'En fast dansk høflighedstradition efter måltidet: Gæsterne (eller familien) siger altid "Tak for mad – det smagte rigtig godt!", og den, der har lavet eller serveret maden, svarer "Velbekomme!".',dialogueA:"<strong>Tak for mad!</strong> Det smagte virkelig dejligt.",dialogueB:"<strong>Velbekomme!</strong> Hvor er jeg glad for, at I kunne lide det.",trapTip:'Glemmer man at sige "Tak for mad", når man rejser sig fra bordet i et dansk hjem, bemærkes det med det samme!',videoRef:"Video 4 (vuepGzOIN9M • 00:38) & Short: Tak for mad (MIRp8lGdOgc)",videoTab:"tab_video_tak",ttsText:"Tak for mad, det smagte rigtig godt! Velbekomme!",ttsRate:.9,ttsPitch:1.04},{num:15,id:"p15_tak_for_i_aften",phrase:"Tak for i aften! ↔ Tak for besøget! (Tak fordi I kunne komme)",shortLabel:"Tak for i aften / besøget",pillar:"tak",socialContext:"I entréen ved hoveddøren, når gæsterne tager hjem fra middag eller besøg",intonation:"Hjerteligt afskedstonefald med gensidig tak ↗",x:88,y:39,pointerDir:"down",bodyCue:"Gæsterne i frakker ved stumtjeneren i entréen til højre, der vinker farvel.",definition:'Den danske afskeds-duet i døren! GÆSTEN siger "Tak for i aften!" (eller om dagen: "Tak for i dag!"), og VÆRTEN svarer "Tak for besøget!" eller "Tak fordi du/I kunne komme!".',dialogueA:"Gæst: <strong>Tusind tak for i aften!</strong> Det har været så hyggeligt.",dialogueB:"Vært: <strong>Selv tak – og tak for besøget!</strong> Kom godt hjem.",trapTip:'Husk rollefordelingen: Gæsten siger "Tak for i aften", og værten siger "Tak for besøget"!',videoRef:"Video 4 (vuepGzOIN9M • 00:17–00:37) & Tak på dansk (CgTKqch-38c • 00:44–01:20)",videoTab:"tab_video_tak",ttsText:"Tusind tak for i aften! Tak for besøget, og tak fordi I kunne komme!",ttsRate:.9,ttsPitch:1.04},{num:16,id:"p16_tak_for_i_aftes_sidst",phrase:'Tak for i aftes! / Tak for sidst! (ALDRIG "Tak for i nat!")',shortLabel:"Tak for i aftes / sidst!",pillar:"tak",socialContext:"Når du møder en kollega eller ven dagen efter en fest – eller næste gang I ses",intonation:"Glædeligt gensyns-tonefald ved kaffemaskinen ↗",x:36,y:70,pointerDir:"down",bodyCue:"Kollegaen med den gule kaffekop ved espressomaskinen nederst midt-venstre.",definition:'En unik dansk høflighedsskik: Når du ser eller skriver til folk dagen efter en fest eller middag, siger du "Tak for i aftes!" eller "Tak for i går!". Og næste gang I mødes (efter dage, uger eller måneder), indleder man altid med "Tak for sidst!".',dialogueA:"Godmorgen! <strong>Tak for i aftes (Tak for sidst)!</strong> Det var en rigtig sjov fest.",dialogueB:"<strong>Selv tak!</strong> Ja, det var super hyggeligt.",trapTip:'KÆMPE FÆLDE: Sig ALDRIG "Tak for i nat!" til en kollega! På dansk betyder "Tak for i nat" kun, at man har sovet sammen i samme seng!',videoRef:"Video 6: Tak for i aftes - ikke tak for i nat! (2mamV0pAl1c • 00:00–01:49)",videoTab:"tab_video_tak",ttsText:"Godmorgen og tak for i aftes! Tak for sidst, det var rigtig hyggeligt!",ttsRate:.9,ttsPitch:1.05},{num:17,id:"p17_tak_for_laan_skal_du_have",phrase:"Tak for lån! / Tak skal du have! (Ej, hvor er du sød!)",shortLabel:"Tak for lån / skal du have",pillar:"tak",socialContext:"Når du afleverer noget lånt tilbage, modtager en ting/gave eller får en kompliment",intonation:'Varmt tryk på "lån" eller "Tak skal du have" [tak ska’ du ha’]',x:64,y:67,pointerDir:"down",bodyCue:"De to venner i den grønne sofa nederst midt-højre, der afleverer en lånt bog tilbage.",definition:'Når du afleverer en bog, kuglepen eller cykel tilbage, siger du altid "Tak for lån!". Når nogen rækker dig noget, giver dig en gave eller en kompliment, siger du "Tak skal du have!" eller "Ej, tusind tak – hvor er du sød!".',dialogueA:"Her er din bog tilbage – <strong>tusind tak for lån!</strong>",dialogueB:"Selv tak! Håber du kunne bruge den.",trapTip:'Ved en kompliment ("Sikke en flot trøje!") er "Tak skal du have!" eller "Ej, tusind tak – hvor er du sød!" det mest naturlige svar.',videoRef:"Video 4 (vuepGzOIN9M • 00:45 & 01:18), Tak på dansk (CgTKqch-38c • 01:58) & Short (rg1F1LrX4Og)",videoTab:"tab_video_tak",ttsText:"Her er bogen tilbage, tusind tak for lån! Tak skal du have!",ttsRate:.9,ttsPitch:1.04},{num:18,id:"p18_ellers_tak_springer_over",phrase:"Nej tak / Ellers tak! (Uformelt: Der springer jeg lige over!)",shortLabel:"Ellers tak! / Springer over",pillar:"afslag",socialContext:"Når du høfligt siger nej tak til mere kaffe/mad eller afslår et forslag blandt venner/kolleger",intonation:'Varmt, venligt "Ellers tak!" med smil og flad hånd over koppen',x:74,y:31,pointerDir:"down",bodyCue:"Gæsten i grøn trøje til højre ved middagsbordet, der løfter hånden venligt, da værten tilbyder mere kaffe.",definition:'"Ellers tak" er danskernes ekstra høflige måde at sige "Nej tak" på, når nogen tilbyder noget godt ("Vil du have en kop kaffe mere?" → "Ellers tak, jeg har fint!"). Blandt kolleger og venner bruges også de lune afslag "Der springer jeg lige over!" eller "Den melder jeg lige pas på!".',dialogueA:"Skal du have en kop kaffe mere – eller måske en snaps?",dialogueB:"<strong>Ellers tak!</strong> (Eller med et grin:) <strong>Der springer jeg lige over</strong> i dag!",trapTip:'"Ellers tak" betyder "Nej tak, men tak fordi du spurgte!" – et nøgent "Nej" uden "tak" lyder meget hårdt ved et dansk bord.',videoRef:"Video 7: Nej på forskellige måder på dansk (KMxHfOnstys • 00:05–00:54)",videoTab:"tab_video_afslag",ttsText:"Ellers tak, jeg har fint! Der springer jeg lige over i dag.",ttsRate:.9,ttsPitch:1.03},{num:19,id:"p19_det_maa_du_undskylde",phrase:"Årh nej, undskyld! Det må du undskylde – skal jeg ikke hente en ny?",shortLabel:"Det må du undskylde!",pillar:"afslag",socialContext:"Når du kommer til at vælte noget, støde ind i nogen eller lave en fejl",intonation:'Medfølende "Årh nej!" + opreklamerende "Skal jeg ikke...?" ↗',x:13.5,y:63,pointerDir:"down",bodyCue:"Personen ved det runde cafébord nederst til venstre, der er kommet til at vælte den gule kaffekop.",definition:'Når der sker et uheld (fx du vælter en vens kaffekop), kombinerer danskere dialoglyden "Årh nej, undskyld!" med den helhjertede undskyldning "Det må du undskylde!" og tilbyder straks at gøre det godt igen: "Skal jeg ikke købe/hente noget nyt til dig?".',dialogueA:"<strong>Årh nej, undskyld! Det må du virkelig undskylde! Skal jeg ikke hente en ny kop kaffe til dig?</strong>",dialogueB:"Det gør slet ikke noget – bare rolig, vi tørrer det lige op.",trapTip:'Læg mærke til konstruktionen "Skal jeg ikke hente...?" – på dansk bruges "Skal jeg ikke...?" som et ekstra høfligt tilbud!',videoRef:"Short: At vælte nogens ting (Ao5qVV11oRw • 00:00–00:35)",videoTab:"tab_video_shorts",ttsText:"Årh nej, undskyld! Det må du undskylde. Skal jeg ikke hente noget nyt til dig?",ttsRate:.92,ttsPitch:1.04},{num:20,id:"p20_forsinket_du_maa_hilse",phrase:"Undskyld, jeg bliver 5 minutter forsinket! (+ Afsked: Du må hilse!)",shortLabel:"Forsinket & Du må hilse!",pillar:"afslag",socialContext:"Dansk tid- og aftalehøflighed (giv altid besked ved forsinkelse!) samt varm hilsen ved afsked",intonation:'Respektfuld besked ved forsinkelse + varmt "Du må hilse derhjemme!" ved farvel',x:86.5,y:77,pointerDir:"down",bodyCue:"Pendleren i blå jakke nederst til højre, der kigger på sit armbåndsur og sender en hurtig besked.",definition:'I Danmark er punktlighed en grundpille i høflighed: Kommer du bare 5–10 minutter for sent, forventes det altid, at du skriver eller ringer ("Undskyld, jeg er 5 minutter forsinket!"). Og når man skilles, slutter man ofte varmt med "Du må hilse (derhjemme)!".',dialogueA:"(På SMS kl. 13:58 til en kl. 14:00-aftale) <strong>Undskyld, bussen driller – jeg bliver 5 minutter forsinket!</strong>",dialogueB:"Helt i orden, tak fordi du giver besked! Vi ses lige om lidt.",trapTip:"I Danmark dukker man heller ikke uanmeldt op ved folks hoveddør – det er høflig skik altid at lave en aftale på forhånd.",videoRef:"Video 8: Hvad er uhøfligt i Danmark? (TsJvoWA6AdU) & Short: At sende en hilsen (UFjPoZKgJR0)",videoTab:"tab_video_afslag",ttsText:"Undskyld, jeg bliver fem minutter forsinket! Og du må hilse derhjemme!",ttsRate:.9,ttsPitch:1.03}],fe=[{num:1,pillar:"kontakt",setting:"På gaden i en ny by (Til en fremmed)",contextDesc:"Du står ved busstoppestedet og er i tvivl om, hvor bussen til Aarhus C holder. Du henvender dig til en fremmed person, du aldrig har mødt før.",speakerA:'Dig (til fremmed): "[ ___ ] Ved du, hvor bussen til Aarhus C holder?"',speakerB:'Fremmed: "Ja, den holder lige derovre på den anden side af gaden!"',answerId:"p1_undskyld_fremmed",options:[{id:"p1_undskyld_fremmed",text:"Undskyld, må jeg spørge dig om noget?"},{id:"p2_forstyrre_kollega",text:"Du siger bare til, hvis du har brug for en hånd!"},{id:"p18_ellers_tak_springer_over",text:"Der springer jeg lige over!"},{id:"p16_tak_for_i_aftes_sidst",text:"Tak for i aftes!"}],explanation:'Til en fremmed person på gaden åbner man altid høfligt med "Undskyld..." efterfulgt af et spørgsmål med modalverbum ("...må jeg spørge dig om noget?").'},{num:2,pillar:"kontakt",setting:"På kontoret / sprogskolen (Til en kollega du kender)",contextDesc:"Din kollega Mette sidder ved sin computer. I kender hinanden godt, og du vil høfligt stille hende et hurtigt fagligt spørgsmål.",speakerA:'Dig (smiler til kollega): "[ ___ ]"',speakerB:'Mette: "Ja, selvfølgelig! Hvad kan jeg hjælpe med?"',answerId:"p2_forstyrre_kollega",options:[{id:"p2_forstyrre_kollega",text:"Må jeg lige forstyrre dig et øjeblik?"},{id:"p1_undskyld_fremmed",text:"Undskyld, ved du hvor toilettet er?"},{id:"p14_tak_for_mad",text:"Tak for mad!"},{id:"p13_det_var_saa_lidt",text:"Ingen årsag!"}],explanation:'Som Mette forklarer i Video 1: Til kolleger og folk, du kender, bruger man IKKE "Undskyld" først (det lyder for stift/formelt). Man smiler og går direkte til "Må jeg lige forstyrre dig et øjeblik?".'},{num:3,pillar:"kontakt",setting:"Hos bageren søndag morgen",contextDesc:'Det er din tur ved disken hos bageren, og du vil bestille to croissanter på naturligt, høfligt dansk (i stedet for engelsk "please").',speakerA:'Bageren: "Godmorgen! Hvad skulle det være?"',speakerB:'Dig: "Godmorgen! [ ___ ] to croissanter."',answerId:"p3_gerne_bede_om",options:[{id:"p3_gerne_bede_om",text:"Jeg vil gerne bede om"},{id:"w_vil_have",text:"Jeg vil have"},{id:"p6_skulle_vel_ikke",text:"Du skulle vel ikke have set"},{id:"p18_ellers_tak_springer_over",text:"Ellers tak til"}],explanation:'"Jeg vil gerne bede om..." er danskernes faste, høflige bestillingsfrase i bageren og caféen. "Jeg vil have..." opleves som uhøfligt og krævende!'},{num:4,pillar:"kontakt",setting:"Ved kassen i supermarkedet",contextDesc:"Du har lige betalt med kort i butikken, og du har brug for bonen til dit regnskab.",speakerA:'Ekspedienten: "Så er betalingen gået igennem."',speakerB:'Dig: "Tak! [ ___ ]"',answerId:"p4_maa_jeg_bede_om",options:[{id:"p4_maa_jeg_bede_om",text:"Må jeg bede om kvitteringen / bonen?"},{id:"p11_kom_bare_ind",text:"Kom bare ind, det er jo koldt!"},{id:"p15_tak_for_i_aften",text:"Tak for besøget!"},{id:"p10_du_siger_bare_til",text:"Du siger bare til!"}],explanation:'"Må jeg bede om kvitteringen (eller bonen)?" bruger det høflige udtryk "bede om" som dansk ækvivalent til "May I please have the receipt?".'},{num:5,pillar:"kontakt",setting:"Til møde med nye samarbejdspartnere (Ekstra høfligt lån)",contextDesc:"Du sidder til et møde og opdager, at du har glemt en kuglepen. Du vil spørge personen ved siden af dig på en ekstra høflig og blød måde.",speakerA:'Dig: "[ ___ ]"',speakerB:'Sidemand: "Ja da, værsgo – jeg har to i tasken!"',answerId:"p5_skulle_tilfaeldigvis",options:[{id:"p5_skulle_tilfaeldigvis",text:"Skulle du tilfældigvis have en kuglepen, jeg må låne?"},{id:"w_giv_mig",text:"Giv mig lige din kuglepen nu."},{id:"p14_tak_for_mad",text:"Velbekomme med kuglepennen!"},{id:"p16_tak_for_i_aftes_sidst",text:"Tak for i nat!"}],explanation:'Datidsformen "Skulle du..." [sku’ du] kombineret med "tilfældigvis" gør låne-spørgsmålet ekstra høfligt og uforpligtende.'},{num:6,pillar:"kontakt",setting:"I frokoststuen – når du leder efter noget",contextDesc:"Du leder efter dine briller på fællesbordet og vil høfligt høre, om din kollega måske har lagt mærke til dem.",speakerA:'Dig: "[ ___ ]"',speakerB:'Kollega: "Jo! De ligger lige ved siden af kaffemaskinen."',answerId:"p6_skulle_vel_ikke",options:[{id:"p6_skulle_vel_ikke",text:"Du skulle vel ikke have set mine briller?"},{id:"p3_gerne_bede_om",text:"Jeg vil gerne bede om dine briller."},{id:"p12_tusind_tak_hjaelpen",text:"Tak for oplysningen om mine briller!"},{id:"p18_ellers_tak_springer_over",text:"Den melder jeg lige pas på!"}],explanation:'"Du skulle vel ikke have set...?" er den klassiske ekstra høflige spørgeform på dansk (og læg mærke til, at kollegaen svarer "Jo!", fordi spørgsmålet indeholder "ikke").'},{num:7,pillar:"bloedgoer",setting:"På arbejdspladsen – når du beder om en tjeneste",contextDesc:"Du har brug for, at din kollega Anders hjælper dig i 2 minutter med at løfte en tung kasse printerpapir.",speakerA:'Dig: "Hej Anders! [ ___ ] at flytte den her kasse?"',speakerB:'Anders: "Ja, selvfølgelig – jeg tager fat i den ene ende!"',answerId:"p7_vaere_soed_at",options:[{id:"p7_vaere_soed_at",text:"Vil du være sød at hjælpe mig med"},{id:"p17_tak_for_laan_skal_du_have",text:"Tusind tak for lån af"},{id:"p18_ellers_tak_springer_over",text:"Ellers tak til"},{id:"p13_det_var_saa_lidt",text:"Det var så lidt med"}],explanation:'"Vil du være sød at hjælpe mig med..." er en varm, anerkendende og høflig måde at bede om en tjeneste på.'},{num:8,pillar:"bloedgoer",setting:"Ved slutningen af en samtale eller et møde",contextDesc:"Underviseren eller mødelederen er næsten færdig med at forklare noget, og du vil blødt skyde ét sidste lille spørgsmål ind.",speakerA:'Dig (løfter en finger med et smil): "[ ___ ]"',speakerB:'Underviser: "Ja, endelig – hvad tænker du på?"',answerId:"p8_bare_lige_spoergsmaal",options:[{id:"p8_bare_lige_spoergsmaal",text:"Jeg har bare / lige et spørgsmål til."},{id:"p14_tak_for_mad",text:"Tak for mad, det smagte godt!"},{id:"p15_tak_for_i_aften",text:"Tak for besøget i dag!"},{id:"p18_ellers_tak_springer_over",text:"Der springer jeg lige over!"}],explanation:'Småordene "bare" og "lige" nedtoner spørgsmålet, så det lyder venligt, hurtigt og ubesværet.'},{num:9,pillar:"bloedgoer",setting:"I receptionen eller butikken (Når du tilbyder service)",contextDesc:"En kunde eller gæst træder hen til din skranke på arbejdet. Hvad siger du høfligt for at tage imod personen?",speakerA:'Dig: "Hej og velkommen! [ ___ ]"',speakerB:'Gæst: "Hej! Jeg har en aftale med Henrik klokken 10."',answerId:"p9_hvad_kan_jeg_hjaelpe",options:[{id:"p9_hvad_kan_jeg_hjaelpe",text:"Hvad kan jeg hjælpe dig med? (Hvad kan jeg gøre for dig?)"},{id:"p6_skulle_vel_ikke",text:"Du skulle vel ikke have set mine briller?"},{id:"p17_tak_for_laan_skal_du_have",text:"Tak for lån!"},{id:"p18_ellers_tak_springer_over",text:"Ellers tak!"}],explanation:'"Hvad kan jeg hjælpe (dig) med?" eller "Hvad kan jeg gøre for dig?" er de to faste høflige åbninger i dansk service- og arbejdskultur.'},{num:10,pillar:"bloedgoer",setting:"En god ven fortæller, at han skal flytte",contextDesc:"Din ven fortæller på parkeringspladsen, at han skal flytte i næste weekend. Du vil gerne tilbyde din hjælp på ægte dansk manér.",speakerA:'Din ven: "Puha, vi skal flytte alle kasserne på lørdag."',speakerB:'Dig: "[ ___ ]"',answerId:"p10_du_siger_bare_til",options:[{id:"p10_du_siger_bare_til",text:"Du siger bare til, hvis du har brug for en ekstra hånd med flytningen!"},{id:"p4_maa_jeg_bede_om",text:"Må jeg bede om kvitteringen på flytningen?"},{id:"p14_tak_for_mad",text:"Velbekomme med flytningen!"},{id:"p16_tak_for_i_aftes_sidst",text:"Tak for i aftes!"}],explanation:'"Du siger bare til, hvis du har brug for hjælp / en ekstra hånd!" (eller "Skal jeg hjælpe dig med at flytte?") er den mest naturlige måde at tilbyde sin hjælp på.'},{num:11,pillar:"bloedgoer",setting:"Ved hoveddøren en kold efterårsaften",contextDesc:"Din gæst ringer på døren og står ude i kulden med halstørklæde på. Du åbner døren på vid gab.",speakerA:'Gæst: "Hej! Dejligt at se dig."',speakerB:'Dig (holder døren åben): "Hej! [ ___ ]"',answerId:"p11_kom_bare_ind",options:[{id:"p11_kom_bare_ind",text:"Kom bare ind, det er jo koldt!"},{id:"p18_ellers_tak_springer_over",text:"Ellers tak, jeg springer lige over!"},{id:"p4_maa_jeg_bede_om",text:"Må jeg bede om bonen?"},{id:"p20_forsinket_du_maa_hilse",text:"Undskyld, jeg bliver 5 minutter forsinket!"}],explanation:'Småordet "bare" forvandler bydeformen "Kom ind" til en varm, gæstfri invitation, og "jo" skaber fælles bånd om, at det er koldt udenfor.'},{num:12,pillar:"tak",setting:"Når en kollega eller kundeservice har hjulpet dig",contextDesc:"Du har ringet til borgerservice eller spurgt en kollega til råds, og personen har lige brugt 5 minutter på at give dig et grundigt svar.",speakerA:'Medarbejder: "...så du skal bare uploade skemaet inden fredag."',speakerB:'Dig: "[ ___ ]"',answerId:"p12_tusind_tak_hjaelpen",options:[{id:"p12_tusind_tak_hjaelpen",text:"Tusind tak for hjælpen! (Mange tak for oplysningen / din tid!)"},{id:"p14_tak_for_mad",text:"Tak for mad!"},{id:"p17_tak_for_laan_skal_du_have",text:"Tak for lån!"},{id:"p13_det_var_saa_lidt",text:"Det var så lidt!"}],explanation:'Som Video 4 viser, tilføjer danskere næsten altid HVAD de takker for efter "tak": "Tusind tak for hjælpen!", "Tak for oplysningen!" eller "Tak for din tid!".'},{num:13,pillar:"tak",setting:"Når nogen takker DIG for hjælpen",contextDesc:'Du har lige hjulpet en ny kollega med at finde det rigtige mødelokale. Kollegaen siger: "Tusind tak for hjælpen!". Hvad svarer du?',speakerA:'Kollega: "Tusind tak for hjælpen!"',speakerB:'Dig: "[ ___ ]"',answerId:"p13_det_var_saa_lidt",options:[{id:"p13_det_var_saa_lidt",text:"Det var så lidt! / Selv tak! (Du siger bare til en anden gang)"},{id:"p14_tak_for_mad",text:"Velbekomme!"},{id:"p17_tak_for_laan_skal_du_have",text:"Tak for lån!"},{id:"p3_gerne_bede_om",text:"Jeg vil gerne bede om det!"}],explanation:'Når nogen takker dig for hjælp, fuldender du høflighedsudvekslingen ved at svare "Det var så lidt!", "Selv tak!", "Det var ikke noget" eller "Ingen årsag".'},{num:14,pillar:"tak",setting:"Ved middagsbordet hos danske venner",contextDesc:"I er lige blevet færdige med at spise aftensmad hjemme hos en dansk ven. Hvad siger du som gæst – og hvad svarer værten?",speakerA:'Dig (som gæst): "[ ___ ]"',speakerB:'Værten: "Velbekomme! Dejligt at det smagte."',answerId:"p14_tak_for_mad",options:[{id:"p14_tak_for_mad",text:"Tak for mad, det smagte rigtig godt!"},{id:"p16_tak_for_i_aftes_sidst",text:"Tak for sidst!"},{id:"p17_tak_for_laan_skal_du_have",text:"Tak for lån af maden!"},{id:"p12_tusind_tak_hjaelpen",text:"Tak for oplysningen!"}],explanation:'"Tak for mad!" (fra gæsten) og "Velbekomme!" (fra værten) er et uundværligt makkerpar ved ethvert dansk måltid.'},{num:15,pillar:"tak",setting:"I entréen når gæsterne tager hjem (Værtens replik)",contextDesc:'Du har haft gæster til middag. Nu står de i entréen med overtøjet på og siger: "Tusind tak for i aften!". Hvad svarer du som VÆRT?',speakerA:'Gæsterne: "Tusind tak for i aften! Det har været så hyggeligt."',speakerB:'Dig (som vært): "[ ___ ]"',answerId:"p15_tak_for_i_aften",options:[{id:"p15_tak_for_i_aften",text:"Tak for besøget! Og tak fordi I kunne komme!"},{id:"p14_tak_for_mad",text:"Tak for mad!"},{id:"p19_det_maa_du_undskylde",text:"Det må I virkelig undskylde!"},{id:"p4_maa_jeg_bede_om",text:"Må jeg bede om kvitteringen?"}],explanation:'Husk rollefordelingen i Video 4 & 5: Gæsten siger "Tak for i aften", og værten svarer "Tak for besøget!" eller "Tak fordi du/I kunne komme!".'},{num:16,pillar:"tak",setting:"Ved kaffemaskinen på jobbet dagen efter firmafesten",contextDesc:"I går aftes var du til middag og fest med dine kolleger. Nu møder du din kollega Søren ved kaffemaskinen næste morgen. Pas på den berømte danske fælde!",speakerA:'Dig (smiler med kaffekoppen): "Godmorgen Søren! [ ___ ]"',speakerB:'Søren: "Selv tak! Ja, det var en rigtig sjov aften."',answerId:"p16_tak_for_i_aftes_sidst",options:[{id:"p16_tak_for_i_aftes_sidst",text:"Tak for i aftes! / Tak for i går! (Eller senere: Tak for sidst!)"},{id:"w_tak_for_i_nat",text:"Tak for i nat!"},{id:"p14_tak_for_mad",text:"Velbekomme i nat!"},{id:"p18_ellers_tak_springer_over",text:"Ellers tak for i går!"}],explanation:'Dagen efter en aften sammen siger man "Tak for i aftes!" eller "Tak for i går!" (og næste gang man ses: "Tak for sidst!"). Sig ALDRIG "Tak for i nat!" til en kollega!'},{num:17,pillar:"tak",setting:"Når du afleverer noget tilbage, du har lånt",contextDesc:"Du har lånt en dansk roman af din veninde i en uge. Nu sidder I i sofaen, og du rækker bogen tilbage til hende.",speakerA:'Dig (rækker bogen frem): "Værsgo, her er din bog – [ ___ ]"',speakerB:'Veninde: "Det var så lidt! Hvad syntes du om den?"',answerId:"p17_tak_for_laan_skal_du_have",options:[{id:"p17_tak_for_laan_skal_du_have",text:"tusind tak for lån!"},{id:"p15_tak_for_i_aften",text:"tak for besøget!"},{id:"p12_tusind_tak_hjaelpen",text:"tak for oplysningen!"},{id:"p14_tak_for_mad",text:"tak for mad!"}],explanation:'På dansk har vi det faste udtryk "Tak for lån!", som bruges hver eneste gang man afleverer en lånt ting (en bog, en kuglepen, en trailer) tilbage.'},{num:18,pillar:"afslag",setting:"Når værten tilbyder dig en tredje kop kaffe (Høfligt afslag)",contextDesc:'I sidder omkring bordet efter middagen. Værten kommer med termokanden og spørger: "Skal du have en kop kaffe mere?". Du har allerede drukket to kopper og vil høfligt sige nej.',speakerA:'Værten: "Skal du have en lille tår kaffe mere?"',speakerB:'Dig (smiler og holder en flad hånd let over koppen): "[ ___ ]"',answerId:"p18_ellers_tak_springer_over",options:[{id:"p18_ellers_tak_springer_over",text:"Ellers tak! (Eller kollegialt: Der springer jeg lige over!)"},{id:"w_aldrig",text:"Nej, jeg vil ikke have din kaffe."},{id:"p3_gerne_bede_om",text:"Jeg vil gerne bede om to croissanter."},{id:"p17_tak_for_laan_skal_du_have",text:"Tak for lån!"}],explanation:'"Ellers tak!" er danskernes varmeste og mest høflige afslag ved bordet. Til uformelle forslag blandt kolleger/venner er "Der springer jeg lige over!" eller "Den melder jeg lige pas på!" også super naturligt.'},{num:19,pillar:"afslag",setting:"Uheld ved cafébordet – du vælter din vens kaffe!",contextDesc:"Du rækker ud efter en serviet og kommer ved et uheld til at vælte din vens gule kaffekop ud over bordet. Hvad siger du med det samme?",speakerA:'Dig (tager en klud med det samme): "[ ___ ]"',speakerB:'Din ven: "Ej, bare rolig – det kan ske for alle!"',answerId:"p19_det_maa_du_undskylde",options:[{id:"p19_det_maa_du_undskylde",text:"Årh nej, undskyld! Det må du undskylde – skal jeg ikke hente en ny til dig?"},{id:"p13_det_var_saa_lidt",text:"Det var så lidt! Ingen årsag!"},{id:"p14_tak_for_mad",text:"Tak for mad og velbekomme!"},{id:"p6_skulle_vel_ikke",text:"Du skulle vel ikke have set min kaffe?"}],explanation:'Ved uheld kombinerer man udbruddet "Årh nej, undskyld!" med "Det må du undskylde!" og det høflige tilbud "Skal jeg ikke købe/hente noget nyt til dig?".'},{num:20,pillar:"afslag",setting:"Du er på vej til en aftale kl. 14:00, men bliver 6 minutter forsinket",contextDesc:"Du har en kaffeaftale med en dansk ven eller et møde på jobbet kl. 14:00. Klokken er 13:55, og du kan se, at du først er fremme kl. 14:06. Hvad kræver dansk høflighedskultur?",speakerA:'Dig (sender straks en SMS): "[ ___ ]"',speakerB:'Modtager: "Helt i orden – tusind tak fordi du lige giver besked!"',answerId:"p20_forsinket_du_maa_hilse",options:[{id:"p20_forsinket_du_maa_hilse",text:"Undskyld, jeg bliver 5–6 minutter forsinket!"},{id:"w_intet",text:"Jeg skriver ingenting – 6 minutter betyder jo ikke noget i Danmark."},{id:"p18_ellers_tak_springer_over",text:"Ellers tak, jeg springer lige over!"},{id:"p17_tak_for_laan_skal_du_have",text:"Tak for lån af tiden!"}],explanation:'Som Mette understreger i videoen "Hvad er uhøfligt i Danmark?": I Danmark går man meget op i tid. Selv ved 5–10 minutters forsinkelse er det god skik altid at sende en kort besked og sige "Undskyld, jeg er lidt forsinket!".'}],Te=[{title:"1. Hos bageren: Bestilling + Kvittering",setting:"I bagerbutikken",rawHint:'Fra rå tanke: "Giv mig 2 croissanter" + "Giv mig bonen"',slotsText:'Kunde: "Hej! [1] to croissanter." - Bager: "Værsgo!" - Kunde: "Tak, [2]?"',slot1Options:["Jeg vil gerne bede om","Jeg vil have","Du skulle vel ikke"],slot1Answer:"Jeg vil gerne bede om",slot2Options:["må jeg bede om bonen","tak for besøget","ellers tak"],slot2Answer:"må jeg bede om bonen",explanation:'"Jeg vil gerne bede om..." og "Må jeg bede om bonen/kvitteringen?" er de to vigtigste høflighedsfraser i danske butikker.'},{title:"2. Afsked i døren efter middag: Gæst ↔ Vært",setting:"I entréen kl. 22:30",rawHint:"Begge parter takker hinanden i døren",slotsText:'Gæst: "Tusind [1]! Det var så hyggeligt." - Vært: "Selv tak, og [2]!"',slot1Options:["tak for i aften","tak for besøget","tak for i nat"],slot1Answer:"tak for i aften",slot2Options:["tak for besøget","tak for lån","velbekomme"],slot2Answer:"tak for besøget",explanation:'Gæsten siger altid "Tak for i aften!", og værten svarer "Tak for besøget!" (eller "Tak fordi I kunne komme!").'},{title:"3. Efter måltidet: Gæst ↔ Vært",setting:"Ved spisebordet",rawHint:"Når alle er færdige med at spise",slotsText:'Gæst: "[1], det smagte rigtig godt!" - Vært: "[2]!"',slot1Options:["Tak for mad","Tak for sidst","Tak for lån"],slot1Answer:"Tak for mad",slot2Options:["Velbekomme","Ingen årsag","Ellers tak"],slot2Answer:"Velbekomme",explanation:'"Tak for mad!" besvares altid med "Velbekomme!" på dansk.'},{title:"4. Ekstra høfligt spørgsmål + Svar på negativt spørgsmål",setting:"På kontoret",rawHint:'Spørgsmål med "skulle + vel ikke" kræver "Jo!" ved positivt svar',slotsText:'Kollega A: "Du [1] have set mine briller?" - Kollega B: "[2], de ligger lige her på printeren!"',slot1Options:["skulle vel ikke","vil gerne bede om","springer lige over"],slot1Answer:"skulle vel ikke",slot2Options:["Jo","Ja","Ellers tak"],slot2Answer:"Jo",explanation:'"Du skulle vel ikke have set...?" er ekstra høfligt – og fordi der er "ikke" i spørgsmålet, svarer B med "Jo!".'},{title:"5. Dagen efter firmafesten + Næste gang man ses",setting:"Ved kaffemaskinen",rawHint:'Pas på "i nat"-fælden!',slotsText:'Dagen efter festen: "Godmorgen og [1]!" - To uger senere på gangen: "Hej igen, og [2]!"',slot1Options:["tak for i aftes","tak for i nat","tak for lån"],slot1Answer:"tak for i aftes",slot2Options:["tak for sidst","velbekomme","ellers tak"],slot2Answer:"tak for sidst",explanation:'Dagen efter siger man "Tak for i aftes / Tak for i går", og næste gang man mødes senere, siger man "Tak for sidst!".'},{title:"6. Hjælp mellem kolleger: Tak ↔ Svar på tak",setting:"Ved skrivebordet",rawHint:"Begge sider af en høflig tak-udveksling",slotsText:'Kollega A: "Tusind [1] med rapporten!" - Kollega B: "[2]! Du siger bare til en anden gang."',slot1Options:["tak for hjælpen","tak for mad","tak for besøget"],slot1Answer:"tak for hjælpen",slot2Options:["Det var så lidt","Velbekomme","Ellers tak"],slot2Answer:"Det var så lidt",explanation:'"Tusind tak for hjælpen!" besvares naturligt med "Det var så lidt!" eller "Selv tak!".'},{title:"7. Fremmed på gaden vs. Kollega på kontoret",setting:"vs. Kontrast mellem fremmed og kendt",rawHint:'Hvornår bruger man "Undskyld" som døråbner?',slotsText:'Til fremmed på gaden: "[1], må jeg spørge dig om noget?" - Til kollega du kender: "(Smiler) [2] forstyrre dig et øjeblik?"',slot1Options:["Undskyld","Velbekomme","Ellers tak"],slot1Answer:"Undskyld",slot2Options:["Må jeg lige","Undskyld, jeg vil have","Tak for sidst"],slot2Answer:"Må jeg lige",explanation:'Til fremmede åbner man med "Undskyld...", mens man til folk, man kender, smiler og spørger direkte: "Må jeg lige forstyrre dig et øjeblik?".'},{title:"8. To typer høflige afslag: Ved kaffebordet vs. Frisk løbetur",setting:"& Høfligt nej i to forskellige registre",rawHint:"Klassisk ved bordet vs. lunt blandt kolleger",slotsText:'Værten tilbyder en 3. kop kaffe: "[1], jeg har fint!" - Kollegaen spørger, om du vil med ud at vinterbade kl. 06: "Haha, [2]!"',slot1Options:["Ellers tak","Aldrig i livet","Tak for lån"],slot1Answer:["Ellers tak"][0],slot2Options:["der springer jeg lige over","velbekomme","må jeg bede om bonen"],slot2Answer:"der springer jeg lige over",explanation:'"Ellers tak" er det klassiske høflige afslag ved bordet, mens "Der springer jeg lige over!" (eller "Den melder jeg lige pas på!") er perfekt og lunt blandt kolleger og venner.'},{title:"9. Uheld ved bordet: Undskyldning + Høfligt tilbud",setting:"Når du vælter en vens kaffekop",rawHint:'Fra Short-videoen "At vælte nogens ting"',slotsText:'Dig: "Årh nej, [1]! [2] hente en ny kop kaffe til dig?"',slot1Options:["det må du undskylde","det var så lidt","ellers tak"],slot1Answer:"det må du undskylde",slot2Options:["Skal jeg ikke","Du skulle vel ikke","Tak for lån"],slot2Answer:"Skal jeg ikke",explanation:'"Det må du undskylde!" efterfulgt af "Skal jeg ikke købe/hente noget nyt til dig?" viser ægte omtanke.'},{title:"10. Låne en bog + Sende en hilsen ved afsked",setting:"& Hos en god ven",rawHint:"Aflevering af lånt bog + afskedshilsen til familien",slotsText:'Dig: "Her er din bog tilbage – tusind [1]! Vi ses i næste uge, og [2] derhjemme!"',slot1Options:["tak for lån","tak for mad","tak for oplysningen"],slot1Answer:"tak for lån",slot2Options:["du må hilse","ellers tak","det var så lidt"],slot2Answer:"du må hilse",explanation:'"Tak for lån!" bruges ved aflevering af lånte ting, og "Du må hilse (derhjemme)!" er en varm dansk afskedshilsen.'}],kt=[{id:"7n3b8G1ZeC4",badge:"Video 1 af 4 • 2:47",title:"At være høflig på dansk (Video 1): »Undskyld« & kontakt til fremmede vs. kendte",summary:'Forklarer hvorfor dansk ikke har et ord som "please", hvornår du åbner med "Undskyld..." (til fremmede), og hvorfor du IKKE siger "Undskyld" først til kolleger og folk, du kender.',phrases:[{time:"00:54",text:"Undskyld, må jeg forstyrre dig et øjeblik?",note:"Til fremmede – høflig døråbner"},{time:"01:13",text:"Undskyld, må jeg spørge dig om noget?",note:"Til fremmede på gaden/i bussen"},{time:"01:28",text:"Undskyld, må jeg bede om lidt hjælp?",note:"Til fremmede / personale"},{time:"01:44",text:"Undskyld, ved du hvor toilettet er?",note:"Konkret spørgsmål til fremmed"},{time:"02:05",text:"(Smil) Må jeg forstyrre dig et øjeblik?",note:'Til kolleger/kendte – UDEN "undskyld"!'}]},{id:"oOC-HES6Hk4",badge:"Video 2 af 4 • 2:56",title:"At være høflig på dansk (Video 2): Høflige spørgsmål med modalverber (må, vil, kan, skulle)",summary:`Gennemgår 8 høflige spørgsmål fra almindeligt høfligt ("Må jeg...", "Vil du...") til ekstra høfligt med datidsformen "skulle" [sku'] + "tilfældigvis" og "vel ikke".`,phrases:[{time:"00:30",text:"Må jeg spørge dig om noget?",note:'Høfligt med "må"'},{time:"00:48",text:"Vil du hjælpe mig med en ting?",note:'Høfligt med "vil"'},{time:"01:02",text:"Kan du sige mig, hvad klokken er?",note:'Høfligt med "kan"'},{time:"01:14",text:"Må jeg låne din kuglepen?",note:"Almindeligt høfligt lån"},{time:"01:26",text:"Skulle du tilfældigvis have en kuglepen, jeg må låne?",note:"Ekstra høfligt (skulle → [sku'])"},{time:"01:46",text:"Du skulle vel ikke have set mine briller?",note:"Ekstra høfligt (Svar: Nej / Jo!)"},{time:"02:07",text:"Vil du være sød at hjælpe mig med...",note:"Varmt & høfligt ønske"},{time:"02:24",text:"Kan du lukke vinduet?",note:"Uformelt til venner & familie"}]},{id:"crsbmifVWuU",badge:"Video 3 af 4 • 2:39",title:"At være høflig på dansk (Video 3): Småordene »gerne«, »bede om«, »bare« & »lige«",summary:'Viser de 7 nøglefraser der erstatter "please" i bageren, ved kassen, på kontoret og ved hoveddøren.',phrases:[{time:"00:22",text:"Jeg vil gerne bede om 2 croissanter",note:'I bageren/caféen (aldrig "Jeg vil have")'},{time:"00:45",text:"Må jeg bede om kvitteringen / bonen?",note:"Ved kassen i butikken"},{time:"01:03",text:"Hvad kan jeg hjælpe (dig) med?",note:"Når du tilbyder hjælp/service"},{time:"01:19",text:"Hvad kan jeg gøre for dig?",note:"Høflig modtagelse af kunde/kollega"},{time:"01:33",text:"Jeg har bare / lige et spørgsmål til",note:'Småordene "bare/lige" blødgør'},{time:"01:51",text:"Kom bare ind, det er jo koldt",note:'Varm invitation med "bare" + "jo"'},{time:"02:13",text:"Du siger bare til, hvis du har brug for hjælp",note:"Åbent, varmt tilbud om hjælp"}]}],ft=[{situation:"1. Du står på hovedbanegården og vil spørge en ukendt pendler, hvilket spor toget til Odense kører fra.",prompt:"Hvilken åbning passer til den sociale kontekst (fremmed person)?",options:[{text:"Undskyld, må jeg spørge dig om noget? Ved du, hvilket spor toget til Odense kører fra?",correct:!0},{text:"Sig mig lige, hvor toget til Odense er!",correct:!1},{text:"Jeg vil have sporet til Odense.",correct:!1}],explanation:'Til en fremmed på stationen starter man altid med "Undskyld..." efterfulgt af et høfligt spørgsmål.'},{situation:"2. Du går hen til din faste sidemand på kontoret, som du taler med hver dag, for at spørge om et link.",prompt:"Hvordan åbner du samtalen mest naturligt på dansk (person du kender)?",options:[{text:"(Smiler) Må jeg lige forstyrre dig et øjeblik?",correct:!0},{text:"Undskyld, undskyld hr., må jeg tillade mig at henvende mig?",correct:!1},{text:"Giv mig linket nu.",correct:!1}],explanation:'Til en kollega, du kender, dropper du "Undskyld" som samtalestarter – et smil + "Må jeg lige forstyrre dig et øjeblik?" er varmt og naturligt.'},{situation:"3. Du står i kaffebaren og vil bestille en cappuccino.",prompt:'Hvordan siger du "Can I please have a cappuccino?" på naturligt dansk?',options:[{text:"Jeg vil gerne bede om en cappuccino.",correct:!0},{text:"Jeg vil have en cappuccino, please.",correct:!1},{text:"Giv mig en cappuccino.",correct:!1}],explanation:'"Jeg vil gerne bede om..." er danskernes faste, høflige bestillingsfrase.'},{situation:"4. Du mangler en oplader til din telefon i undervisningen og vil spørge sidemanden ekstra høfligt.",prompt:'Hvilken sætning bruger datids-modalverbet "skulle" + "tilfældigvis" rigtigt?',options:[{text:"Skulle du tilfældigvis have en oplader, jeg må låne?",correct:!0},{text:"Skal du tilfældigvis låne mig din oplader nu?",correct:!1},{text:"Jeg vil gerne bede om din private oplader.",correct:!1}],explanation:`"Skulle du tilfældigvis have en..., jeg må låne?" (udtalt "Sku' du tilfældigvis...") er ekstra høfligt og uforpligtende.`},{situation:'5. Din kollega spørger dig: "Du skulle vel ikke have set min blå mappe?" – og du HAR set den på mødebordet!',prompt:'Hvad svarer du på et høfligt spørgsmål med "skulle vel ikke"?',options:[{text:"Jo! Den ligger inde på mødebordet.",correct:!0},{text:"Ja! Den ligger inde på mødebordet.",correct:!1},{text:"Ellers tak, den ligger på mødebordet.",correct:!1}],explanation:'Fordi spørgsmålet indeholder "ikke" ("Du skulle vel ikke..."), skal et positivt svar altid indledes med "Jo!".'},{situation:"6. Et møde er lige ved at slutte, men du er i tvivl om én lille detalje.",prompt:"Hvilke småord bruger du til at blødgøre dit ekstraspørgsmål?",options:[{text:"Jeg har bare lige et spørgsmål til.",correct:!0},{text:"Jeg kræver et spørgsmål mere nu.",correct:!1},{text:"Tak for besøget, jeg har et spørgsmål.",correct:!1}],explanation:'Småordene "bare" og "lige" gør dit spørgsmål blødt, hurtigt og høfligt.'},{situation:"7. En ny kollega er lige startet i afdelingen. Du vil vise, at personen altid kan spørge dig.",prompt:"Hvilket udtryk fra Video 3 passer perfekt her?",options:[{text:"Du siger bare til, hvis du har brug for hjælp!",correct:!0},{text:"Må jeg bede om kvitteringen, hvis du har brug for hjælp!",correct:!1},{text:"Du skulle vel ikke have brug for mine briller?",correct:!1}],explanation:'"Du siger bare til, hvis du har brug for hjælp!" er varmt, uformelt og imødekommende.'},{situation:"8. Dine gæster står udenfor hoveddøren i regn og blæst.",prompt:'Hvordan bruger du småordene "bare" og "jo" til at byde dem varmt indenfor?',options:[{text:"Kom bare ind, det er jo koldt!",correct:!0},{text:"Gå ind nu, det er koldt!",correct:!1},{text:"Ellers tak, kom ind!",correct:!1}],explanation:'"Kom bare ind, det er jo koldt!" bruger "bare" til at gøre invitationen gæstfri og "jo" til at skabe fælles hygge.'}],ut=[{id:"vuepGzOIN9M",badge:"Video 4 af 4 • 2:24",title:"At være høflig på dansk (Video 4): »Tak + mere!« (Mange / Tusind tak for...)",summary:'Viser hvorfor et alene "Tak" ofte er for kort på dansk – og gennemgår de 8 vigtigste "Tak for..."-udtryk samt forstærkerne "Mange tak" og "Tusind tak".',phrases:[{time:"00:17",text:"Tak for i aften",note:"Gæsten siger det, når man går hjem"},{time:"00:28",text:"Tak for besøget",note:"Værten siger det til gæsterne!"},{time:"00:38",text:"Tak for mad",note:"Efter måltidet (Svar: Velbekomme!)"},{time:"00:45",text:"Tak skal du have",note:"Når nogen rækker dig noget / gør en tjeneste"},{time:"00:55",text:"Tak for oplysningen",note:"I telefonen / kundeservice når du har fået svar"},{time:"01:05",text:"Tak for hjælpen / Tak for din hjælp",note:"Efter praktisk eller faglig hjælp"},{time:"01:18",text:"Tak for lån",note:"Når du afleverer noget tilbage, du har lånt"},{time:"01:28",text:"Tak for din tid",note:"Efter et møde, en jobsamtale eller rådgivning"},{time:"01:44",text:"Mange tak... / Tusind tak...",note:"Sættes foran for at gøre takket ekstra varmt"}]},{id:"CgTKqch-38c",badge:"Tak-dialogerne • 3:01",title:"Tak på dansk: Begge sider af samtalen (Tak ↔ Hvad svarer den anden?)",summary:'Gennemgår alle de vigtigste svar på "Tak": "Det var så lidt", "Selv tak", "Så lidt", "Det var ikke noget", "Ingen årsag", "Tak fordi I kunne komme" og svar på komplimenter.',phrases:[{time:"00:15",text:"Det var så lidt / Så lidt",note:'Det mest almindelige svar på "Tak for hjælpen"'},{time:"00:28",text:"Selv tak!",note:"Når begge parter har haft glæde af hjælpen/samværet"},{time:"01:05",text:"Tak fordi du / I kunne komme!",note:"Værtens varme svar ved afsked"},{time:"01:25",text:"Tak for i går / Tak for sidst! → Selv tak, det var hyggeligt!",note:"Næste gang man ses eller skriver sammen"},{time:"02:06",text:"Tak skal du have! / Ej, tusind tak – hvor er du sød!",note:"Når man får en kompliment"},{time:"02:49",text:"Det var ikke noget / Ingen årsag",note:"Høfligt svar efter hjælp på arbejdet"},{time:"02:58",text:"Du siger bare til en anden gang!",note:"Varm afslutning efter du har hjulpet nogen"}]},{id:"2mamV0pAl1c",badge:"Kultur-fælden • 1:49",title:"»Tak for i aftes – IKKE tak for i nat!« (+ »Tak for sidst!«)",summary:'Forklarer forskellen på "Tak for i aftes / Tak for i går" (dagen efter), "Tak for sidst!" (næste gang man ses) – og hvorfor du aldrig må sige "Tak for i nat!" til en kollega.',phrases:[{time:"00:16",text:"Tak for i aftes! / Tak for i går!",note:"Sig dette dagen efter en middag eller fest"},{time:"00:29",text:"Tak for sidst!",note:"Sig dette næste gang I mødes (dage/uger/måneder efter)"},{time:"01:00",text:'ALDRIG: "Tak for i nat!" (til kolleger/venner)',note:"Betyder kun, at man har sovet i samme seng!"}]}],bt=[{situation:"1. Du har ringet til dit forsikringsselskab og fået svar på, hvornår pengene udbetales.",prompt:'Hvilket "Tak for..."-udtryk fra Video 4 passer bedst, inden du lægger røret på?',options:[{text:"Mange tak for oplysningen (og tak for hjælpen)!",correct:!0},{text:"Mange tak for besøget!",correct:!1},{text:"Tusind tak for lån!",correct:!1}],explanation:'I telefonen, når du har fået et svar eller en information, siger danskere meget ofte "Tak for oplysningen!" eller "Tak for hjælpen!".'},{situation:'2. Du er vært til en fødselsdagsmiddag. Klokken 23 siger dine gæster i døren: "Tusind tak for i aften!".',prompt:"Hvad siger du som VÆRT tilbage til gæsterne?",options:[{text:"Tak for besøget! Og tak fordi I kunne komme!",correct:!0},{text:"Tak for mad, det smagte godt!",correct:!1},{text:"Tak for lån i aften!",correct:!1}],explanation:'Værten siger altid "Tak for besøget!" og/eller "Tak fordi du/I kunne komme!".'},{situation:"3. Fredag aften var du til julefrokost med dine kolleger. Mandag morgen møder du din chef i kantinen.",prompt:"Hvad siger du til chefen mandag morgen?",options:[{text:"Godmorgen – og tak for sidst! (Eller dagen efter: Tak for i aftes!)",correct:!0},{text:"Godmorgen – og tusind tak for i nat!",correct:!1},{text:"Godmorgen – og velbekomme!",correct:!1}],explanation:'"Tak for sidst!" (eller dagen efter: "Tak for i aftes! / Tak for i går!") er den helt rigtige hilsen. "Tak for i nat!" må kun bruges til en romantisk partner!'},{situation:'4. En kollega siger til dig i frokostpausen: "Ej, hvor er det en flot jakke, du har på i dag!".',prompt:"Hvad er det mest naturlige, varme svar på en kompliment på dansk?",options:[{text:"Tak skal du have! / Ej, tusind tak – hvor er du sød!",correct:!0},{text:"Ingen årsag, det var så lidt!",correct:!1},{text:"Velbekomme med jakken!",correct:!1}],explanation:'Som Mette viser ved 01:58 i "Tak på dansk": Ved en kompliment svarer man "Tak skal du have!" eller "Ej, tusind tak – hvor er du sød!".'},{situation:"5. Du har lånt din nabos boremaskine i weekenden og ringer nu på for at aflevere den tilbage.",prompt:"Hvad siger du, når du rækker boremaskinen til naboen?",options:[{text:"Her er boremaskinen tilbage – tusind tak for lån!",correct:!0},{text:"Her er boremaskinen – tak for besøget!",correct:!1},{text:"Her er boremaskinen – velbekomme!",correct:!1}],explanation:'"Tak for lån!" (eller "Tusind tak for lån!") er det faste danske udtryk, når man leverer en lånt ting tilbage.'},{situation:"6. Du har været til et 30 minutters kaffemøde med en travl afdelingsleder, som har givet dig gode råd.",prompt:"Hvad er det mest respektfulde at sige, når du rejser dig og giver hånd til sidst?",options:[{text:"Mange tak for din tid – og tak for hjælpen!",correct:!0},{text:"Tak for mad – og det var så lidt!",correct:!1},{text:"Tak for lån af mødelokalet!",correct:!1}],explanation:'"Tak for din tid" viser stor respekt for, at den anden har sat tid af i sin kalender til dig.'},{situation:'7. Din kollega siger til dig: "Tusind tak fordi du hjalp mig med regnearket!".',prompt:"Hvilket svar lukker samtalen varmt og høfligt?",options:[{text:"Det var så lidt! Du siger bare til en anden gang.",correct:!0},{text:"Tak for oplysningen!",correct:!1},{text:"Ellers tak!",correct:!1}],explanation:'"Det var så lidt! Du siger bare til en anden gang" er den perfekte kombination fra slutningen af videoen "Tak på dansk".'},{situation:"8. Du møder en ven på gaden 3 uger efter, at I var til koncert sammen.",prompt:'Hvilke tre små ord siger danskere næsten altid lige efter "Hej!"?',options:[{text:"Tak for sidst!",correct:!0},{text:"Tak for i nat!",correct:!1},{text:"Tak for lån!",correct:!1}],explanation:'"Tak for sidst!" binder venskaber og kollegaskaber sammen på dansk, uanset om det er 2 dage eller 2 måneder siden, I sås sidst.'}],vt=[{id:"KMxHfOnstys",badge:"Høflige afslag • 0:54",title:"Nej på forskellige måder på dansk (Fra »Ellers tak« til »Der springer jeg lige over«)",summary:'Gennemgår 8 måder at sige nej på i en dansk samtale – fra de høflige standard-afslag ved bordet til de lune, kollegiale afslag med småordet "lige".',phrases:[{time:"00:05",text:"Nej / Nej tak",note:"Direkte og almindeligt høfligt afslag"},{time:"00:15",text:"Ellers tak!",note:'Ekstra høfligt afslag ("Nej tak, men tak fordi du spurgte!")'},{time:"00:22",text:"Det tror jeg så ik'",note:"Uformelt, lunt afslag til venner/kolleger"},{time:"00:28",text:"Der må jeg skuffe dig",note:"Høfligt-humoristisk når man ikke kan opfylde et ønske"},{time:"00:34",text:"Der springer jeg lige over",note:'Klassisk dansk afslag med "lige" (fx til kage, druk eller løbetur)'},{time:"00:40",text:"Den melder jeg lige pas på",note:"Kollegialt afslag når man ikke vil deltage i noget"},{time:"00:46",text:"Aldrig i livet!",note:"Stærkt, følelsesladet uformelt afslag til tætte venner"}]},{id:"TsJvoWA6AdU",badge:"Dansk høflighedskultur • 2:44",title:"Hvad er uhøfligt i Danmark? (Tid, 5 minutters forsinkelse & uanmeldt besøg)",summary:"Gennemgår de to vigtigste uskrevne høflighedsregler i Danmark: At komme til tiden (og altid give besked ved selv 5–10 minutters forsinkelse) og altid at lave en aftale, før man besøger folk.",phrases:[{time:"00:25",text:"Kom til tiden (gerne 5 minutter før til møder)",note:"At komme for sent opleves som respektløst over for andres tid"},{time:"00:55",text:"Undskyld, jeg er / bliver 5–10 minutter forsinket!",note:"Send altid en besked eller ring, så snart du ved, du er forsinket"},{time:"01:30",text:"Skriv/ring altid og lav en aftale før et besøg",note:"I Danmark dukker man sjældent uanmeldt op ved folks hoveddør"}]}],ht=[{situation:'1. Du er til møde hos en kunde, og receptionisten spørger: "Vil du have lidt mere kaffe i koppen?". Du har rigeligt.',prompt:"Hvad er det mest høflige afslag i denne situation?",options:[{text:"Ellers tak! (Eller: Nej tak, jeg har fint!)",correct:!0},{text:"Aldrig i livet!",correct:!1},{text:"Nej.",correct:!1}],explanation:'"Ellers tak!" er danskernes høfligste måde at sige nej tak til et venligt tilbud.'},{situation:"2. Fredag eftermiddag spørger en kollega med et glimt i øjet, om du vil med i styrketræningscenteret kl. 06:00 lørdag morgen.",prompt:'Hvilket lunt, kollegialt afslag med småordet "lige" passer perfekt her?',options:[{text:"Haha, der springer jeg lige over! (Eller: Den melder jeg lige pas på!)",correct:!0},{text:"Jeg vil gerne bede om kvitteringen.",correct:!1},{text:"Velbekomme!",correct:!1}],explanation:'"Der springer jeg lige over!" og "Den melder jeg lige pas på!" er varme, humoristiske måder at sige nej tak til en uformel invitation uden at ødelægge den gode stemning.'},{situation:"3. En kollega spørger, om du kan tage hans vagt søndag aften, men du har allerede planer med familien.",prompt:"Hvilket høfligt afslag fra videoen kan du bruge med et venligt smil?",options:[{text:"Årh, der må jeg desværre skuffe dig – vi har familiebesøg på søndag.",correct:!0},{text:"Aldrig i livet, luk røven!",correct:!1},{text:"Tak for lån på søndag!",correct:!1}],explanation:'"Der må jeg (desværre) skuffe dig..." efterfulgt af en kort forklaring er et høfligt og blødt afslag.'},{situation:"4. Du er inviteret til middag hos en dansk kollega kl. 18:00. Toget holder stille, så du kan se, at du først er der kl. 18:08.",prompt:"Hvad forventes der i dansk høflighedskultur?",options:[{text:'Du sender straks en besked: "Undskyld, toget holder stille – jeg bliver ca. 8 minutter forsinket!"',correct:!0},{text:"Du venter bare til du ankommer kl. 18:08 uden at skrive, for under 15 minutter tæller ikke.",correct:!1},{text:'Du skriver "Tak for sidst!" og bliver hjemme.',correct:!1}],explanation:"I Danmark giver man besked med det samme – selv ved 5–10 minutters forsinkelse!"},{situation:"5. Du går en tur søndag eftermiddag og kommer forbi en dansk kollegas hus. Du har ikke nogen aftale med kollegaen.",prompt:'Hvad siger videoen "Hvad er uhøfligt i Danmark?" om uanmeldte besøg?',options:[{text:"I Danmark ringer eller skriver man altid først og laver en aftale i stedet for bare at ringe på døren uanmeldt.",correct:!0},{text:"I Danmark går man bare direkte ind i folks stue uden at ringe på.",correct:!1},{text:"I Danmark må man kun besøge folk om natten.",correct:!1}],explanation:"Danskere planlægger deres fritid nøje, så det anses for god høflighed altid at skrive eller ringe og aftale et besøg på forhånd."},{situation:"6. Din bedste ven spørger i sjov, om du vil sælge din elskede hund for 100 kroner.",prompt:"Hvilket stærkt, uformelt afslag fra slutningen af videoen kan du bruge til en tæt ven i sjov?",options:[{text:"Aldrig i livet!",correct:!0},{text:"Ellers tak, må jeg bede om bonen?",correct:!1},{text:"Tak for oplysningen!",correct:!1}],explanation:'"Aldrig i livet!" er det stærkeste, mest følelsesladede afslag og bruges uformelt til tætte venner.'}],et=[{id:"OsSuUzENs4U",badge:"Short 1 • 0:52",title:"At tilbyde sin hjælp (Din ven skal flytte)",situation:"Din ven skal flytte, og du vil gerne hjælpe ham. Hvad siger du?",phrases:["»Sig til, hvis du har brug for en hånd med flytningen«","»Skal jeg hjælpe dig med at flytte?«","»Har du brug for hjælp med at flytte?«","»Du siger bare til, hvis du har brug for en ekstra hånd«"]},{id:"Ao5qVV11oRw",badge:"Short 2 • 0:35",title:"At vælte nogens ting (Du vælter din vens kaffekop)",situation:"Du kommer til at vælte din vens kop med kaffe i. Hvad siger du straks?",phrases:["»Årh nej, undskyld!«","»Det må du undskylde!«","»Skal jeg ikke købe noget nyt til dig?«","»Skal jeg ikke hente noget nyt (kaffe) til dig?«"]},{id:"MIRp8lGdOgc",badge:"Short 3 • 0:15",title:"Tak for mad ↔ Velbekomme!",situation:"Du har spist hos en dansk ven, og I er færdige. Hvad siger I?",phrases:["Gæst: »Tak for mad, det smagte rigtig godt!«","Vært: »Velbekomme!«"]},{id:"souhu5MhU28",badge:"Short 4 • 0:19",title:"At spørge fremmede om noget (Bussen til Aarhus C)",situation:"Du skal med bussen til Aarhus C, men ved ikke hvor den holder.",phrases:["Dig: »Undskyld, ved du hvor bussen holder til Aarhus C?«","Dig (efter svaret): »Tak!«"]},{id:"rg1F1LrX4Og",badge:"Short 5 • 0:47",title:"Du får en gave – hvad siger du?",situation:"En ven eller kollega giver dig en gave. Hvordan reagerer du varmt på dansk?",phrases:["»Ej, tusind tak! Hvor er du sød!«","»Mange tak skal du have – det skulle du da slet ikke have gjort!«"]},{id:"UFjPoZKgJR0",badge:"Short 6 • 0:59",title:"At sende en hilsen på dansk (»Du må hilse!«)",situation:"Du siger farvel til en ven eller kollega og vil sende en høflig tanke hjem til deres partner/familie.",phrases:["»Du må hilse derhjemme!«","»Hils din kone / mand / familie mange gange!«","Når du overbringer hilsenen hjemme: »Jeg skulle hilse fra Mette!«"]}],$e=[{prompt:"1. Du kommer til at støde til din kollegas vandglas, så det vælter ud over bordet. Hvilken sætning tilbyder høfligt at gøre skaden god igen?",options:[{text:"Årh nej, det må du undskylde! Skal jeg ikke hente et nyt glas vand til dig?",correct:!0},{text:"Det var så lidt! Du siger bare til en anden gang.",correct:!1},{text:"Ellers tak, jeg springer lige over!",correct:!1}],explanation:'Som Mette viser i Short-videoen "At vælte nogens ting": "Årh nej, undskyld! Det må du undskylde – skal jeg ikke hente noget nyt til dig?".'},{prompt:"2. Din nabo fortæller over hækken, at de skal male hele carporten i weekenden. Hvordan tilbyder du uforpligtende din hjælp?",options:[{text:"Du siger bare til, hvis du har brug for en ekstra hånd!",correct:!0},{text:"Må jeg bede om kvitteringen på malingen?",correct:!1},{text:"Tak for lån af carporten!",correct:!1}],explanation:'"Du siger bare til, hvis du har brug for en ekstra hånd!" er det mest naturlige tilbud om praktisk hjælp.'},{prompt:"3. Du siger farvel til din kollega Anders på parkeringspladsen. Du kender også hans kone Sara. Hvad siger du som en varm afslutning?",options:[{text:"God weekend – og du må hilse Sara mange gange!",correct:!0},{text:"God weekend – og tak for mad til Sara!",correct:!1},{text:"God weekend – og der må jeg skuffe Sara!",correct:!1}],explanation:'"Du må hilse (derhjemme)!" eller "Hils [navn] mange gange!" er en varm, klassisk dansk høflighedshilsen ved afsked.'},{prompt:"4. Da Anders kommer hjem til Sara, hvordan giver han din hilsen videre på dansk?",options:[{text:"Jeg skulle hilse mange gange fra din kollega!",correct:!0},{text:"Jeg vil gerne bede om en hilsen!",correct:!1},{text:"Du skulle vel ikke hilse?",correct:!1}],explanation:'Når man afleverer en hilsen fra en anden på dansk, siger man altid: "Jeg skulle hilse (mange gange) fra...".'},{prompt:"5. Dine kolleger har købt en æske chokolade til dig på din fødselsdag. Hvad siger du, når du tager imod gaven?",options:[{text:"Ej, tusind tak skal I have – hvor er I søde!",correct:!0},{text:"Det var så lidt, ingen årsag!",correct:!1},{text:"Der springer jeg lige over!",correct:!1}],explanation:'Dialoglyden "Ej!" + "Tusind tak skal I have – hvor er I søde!" udtrykker spontan glæde og taknemmelighed.'},{prompt:"6. Du er færdig med frokosten hjemme hos en dansk familie, og værten begynder at tage tallerkenerne ud. Hvad siger du?",options:[{text:"Tak for mad, det smagte rigtig godt!",correct:!0},{text:"Velbekomme, det smagte rigtig godt!",correct:!1},{text:"Tak for lån af maden!",correct:!1}],explanation:'Den, der har spist, siger altid "Tak for mad!", hvorefter værten svarer "Velbekomme!".'}],ue=[{prompt:"1. Find den rejsende med rygsæk ved busstoppestedet til venstre, der henvender sig til en FREMMED med døråbneren »Undskyld, må jeg spørge dig om noget?«.",answerId:"p1_undskyld_fremmed",hint:"Kig helt til venstre ved busstoppestedet (pegefelt #1)."},{prompt:"2. Find den lokale borger ved busstoppestedet, der smilende har hjulpet med at vise vej og svarer »Det var så lidt! / Selv tak!«.",answerId:"p13_det_var_saa_lidt",hint:"Kig på personen i brun jakke ved busstoppestedet (pegefelt #13)."},{prompt:"3. Find kunden ved bagermontren øverst til venstre, der bestiller to croissanter på høfligt dansk med »Jeg vil gerne bede om...«.",answerId:"p3_gerne_bede_om",hint:"Kig ved glasmontren med croissanter øverst til venstre (pegefelt #3)."},{prompt:"4. Find bageren bag disken, der tager smilende imod kunden med »Hvad kan jeg hjælpe dig med?«.",answerId:"p9_hvad_kan_jeg_hjaelpe",hint:"Kig bag bagerdisken øverst til venstre (pegefelt #9)."},{prompt:"5. Find kunden i grøn trøje ved kasseapparatet, der høfligt spørger »Må jeg bede om kvitteringen / bonen?«.",answerId:"p4_maa_jeg_bede_om",hint:"Kig til højre for bagermontren ved kassen (pegefelt #4)."},{prompt:"6. Find personen ved cafébordet nederst til venstre, der er kommet til at vælte en gul kaffekop og udbryder »Årh nej, det må du undskylde! Skal jeg ikke hente en ny?«.",answerId:"p19_det_maa_du_undskylde",hint:"Kig ved det lille runde bord nederst til venstre (pegefelt #19)."},{prompt:'7. Find kvinden på kontoret øverst midt-venstre, der smiler til en KOLLEGA (uden at sige "undskyld"!) og spørger »Må jeg lige forstyrre dig et øjeblik?«.',answerId:"p2_forstyrre_kollega",hint:"Kig på kvinden i orange blazer ved skrivebordet øverst midt-venstre (pegefelt #2)."},{prompt:"8. Find kollegaen i blå trøje ved arbejdsbordet i midten, der ekstra høfligt spørger »Skulle du tilfældigvis have en kuglepen, jeg må låne?«.",answerId:"p5_skulle_tilfaeldigvis",hint:"Kig til venstre ved arbejdsbordet i midten (pegefelt #5)."},{prompt:"9. Find kollegaen ved samme bord, der klapper sine lommer og spørger »Du skulle vel ikke have set mine briller?«.",answerId:"p6_skulle_vel_ikke",hint:"Kig til højre ved arbejdsbordet i midten, hvor brillerne ligger på bordet (pegefelt #6)."},{prompt:"10. Find kvinden ved flipover-tavlen i midten, der løfter én finger blødt og siger »Jeg har bare / lige et spørgsmål til«.",answerId:"p8_bare_lige_spoergsmaal",hint:"Kig ved tavlen med søjlediagrammet i midten (pegefelt #8)."},{prompt:'11. Find kollegaen med den gule kaffekop ved espressomaskinen, der hilser dagen efter firmafesten med »Tak for i aftes! / Tak for sidst!« (og aldrig "Tak for i nat!").',answerId:"p16_tak_for_i_aftes_sidst",hint:"Kig ved kaffemaskinen nederst midt-venstre (pegefelt #16)."},{prompt:"12. Find gæsten ved middagsbordet med stearinlys, der løfter hånden venligt og siger »Ellers tak!« til en ekstra kop kaffe.",answerId:"p18_ellers_tak_springer_over",hint:"Kig til højre ved middagsbordet, hvor værten hælder fra termokanden (pegefelt #18)."},{prompt:"13. Find vennerne i den grønne sofa nederst midt-højre, hvor en lånt bog afleveres tilbage med »Tusind tak for lån!«.",answerId:"p17_tak_for_laan_skal_du_have",hint:"Kig på den grønne sofa nederst til højre for midten (pegefelt #17)."},{prompt:"14. Find pendleren nederst i højre hjørne, der kigger på sit armbåndsur og sender en høflig besked: »Undskyld, jeg bliver 5 minutter forsinket!«.",answerId:"p20_forsinket_du_maa_hilse",hint:"Kig helt nederst i højre hjørne på brostenene (pegefelt #20)."}];function ae(k,b=.9,N=1.02){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const e=new SpeechSynthesisUtterance(k);e.lang="da-DK",e.rate=b,e.pitch=N,window.speechSynthesis.speak(e)}function ct(){if(document.getElementById("samtale-hoeflighed-styles"))return;const k=document.createElement("style");k.id="samtale-hoeflighed-styles",k.textContent=`
        #app:has(.samtale-hoeflighed-view) {
            max-width: 1200px;
        }
        .samtale-hoeflighed-view {
            width: 100%;
            max-width: 1160px;
            margin: 0 auto;
            padding: 1rem 1rem 3.5rem;
            color: #f8fafc;
            box-sizing: border-box;
        }
        ${at}
        .sh-hero {
            background: linear-gradient(135deg, rgba(15, 23, 42, 0.97) 0%, rgba(30, 41, 59, 0.96) 52%, rgba(16, 185, 129, 0.28) 100%);
            border: 1.5px solid rgba(16, 185, 129, 0.45);
            border-radius: 22px;
            padding: 1.35rem 1.5rem;
            margin-bottom: 1.15rem;
            box-shadow: 0 16px 38px rgba(0, 0, 0, 0.42);
        }
        .sh-hero-kicker {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            padding: 0.28rem 0.85rem;
            border-radius: 999px;
            background: rgba(16, 185, 129, 0.18);
            border: 1px solid rgba(16, 185, 129, 0.55);
            color: #6ee7b7;
            font-size: 0.76rem;
            font-weight: 900;
            letter-spacing: 0.05em;
            text-transform: uppercase;
            margin-bottom: 0.55rem;
        }
        .sh-hero h1 {
            margin: 0 0 0.4rem;
            font-size: clamp(1.45rem, 2.6vw, 2.1rem);
            font-weight: 900;
            color: #ffffff;
        }
        .sh-hero p {
            margin: 0 0 0.95rem;
            color: #cbd5e1;
            font-size: 0.96rem;
            line-height: 1.55;
            max-width: 940px;
        }
        .sh-pillar-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(235px, 1fr));
            gap: 0.75rem;
        }
        .sh-pillar-box {
            border-radius: 15px;
            padding: 0.8rem 0.95rem;
            background: rgba(15, 23, 42, 0.86);
        }
        .sh-tabs {
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
            margin-bottom: 1.15rem;
        }
        .sh-tab-btn {
            background: rgba(15, 23, 42, 0.9);
            border: 1.5px solid rgba(148, 163, 184, 0.3);
            color: #cbd5e1;
            padding: 0.58rem 0.92rem;
            border-radius: 12px;
            font-weight: 800;
            font-size: 0.83rem;
            cursor: pointer;
            transition: all 0.18s ease;
        }
        .sh-tab-btn:hover {
            border-color: #34d399;
            color: #ffffff;
            transform: translateY(-1px);
        }
        .sh-tab-btn.active {
            background: linear-gradient(135deg, #059669, #0284c7);
            border-color: #6ee7b7;
            color: #ffffff;
            box-shadow: 0 6px 18px rgba(5, 150, 105, 0.38);
        }
        .sh-panel {
            display: none;
        }
        .sh-panel.active {
            display: block;
        }
        .sh-card {
            background: rgba(15, 23, 42, 0.92);
            border: 1.5px solid rgba(148, 163, 184, 0.24);
            border-radius: 20px;
            padding: 1.25rem;
            margin-bottom: 1.15rem;
            box-shadow: 0 12px 30px rgba(0, 0, 0, 0.35);
        }
        .sh-toolbar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 0.65rem;
            margin-bottom: 0.9rem;
        }
        .sh-filters {
            display: flex;
            flex-wrap: wrap;
            gap: 0.42rem;
        }
        .sh-filter-btn {
            background: rgba(30, 41, 59, 0.85);
            border: 1.5px solid rgba(148, 163, 184, 0.32);
            color: #e2e8f0;
            padding: 0.44rem 0.82rem;
            border-radius: 999px;
            font-weight: 800;
            font-size: 0.8rem;
            cursor: pointer;
            transition: all 0.15s ease;
        }
        .sh-filter-btn.active {
            background: rgba(16, 185, 129, 0.24);
            border-color: #34d399;
            color: #ffffff;
            box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.22);
        }

        /* Vrimlebillede Stage & pegefelter */
        .sh-stage-wrap {
            position: relative;
            width: 100%;
            border-radius: 16px;
            overflow: hidden;
            border: 2px solid rgba(148, 163, 184, 0.35);
            background: #090d16;
            margin-bottom: 1rem;
        }
        .sh-stage-inner {
            position: relative;
            width: 100%;
            transform-origin: center center;
            transition: transform 0.25s ease;
        }
        .sh-stage-img {
            width: 100%;
            height: auto;
            display: block;
            user-select: none;
        }
        .sh-pegefelt {
            position: absolute;
            transform: translate(-50%, -100%);
            padding: 0.25rem 0.54rem;
            border-radius: 10px;
            color: #ffffff;
            font-weight: 900;
            font-size: 0.73rem;
            line-height: 1.15;
            white-space: nowrap;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 0.26rem;
            box-shadow: 0 6px 16px rgba(0, 0, 0, 0.62);
            transition: transform 0.16s ease, box-shadow 0.16s ease, opacity 0.16s ease;
            z-index: 4;
        }
        .sh-pegefelt::after {
            content: '';
            position: absolute;
            left: 50%;
            bottom: -7px;
            transform: translateX(-50%);
            border-width: 7px 6px 0 6px;
            border-style: solid;
        }
        .sh-pegefelt.dir-up {
            transform: translate(-50%, 0%);
        }
        .sh-pegefelt.dir-up::after {
            bottom: auto;
            top: -7px;
            border-width: 0 6px 7px 6px;
        }
        .sh-pegefelt.pillar-kontakt {
            background: linear-gradient(135deg, #d97706, #b45309);
            border: 1.5px solid #fde68a;
        }
        .sh-pegefelt.pillar-kontakt::after {
            border-color: #b45309 transparent transparent transparent;
        }
        .sh-pegefelt.pillar-kontakt.dir-up::after {
            border-color: transparent transparent #d97706 transparent;
        }
        .sh-pegefelt.pillar-bloedgoer {
            background: linear-gradient(135deg, #0891b2, #0e7490);
            border: 1.5px solid #a5f3fc;
        }
        .sh-pegefelt.pillar-bloedgoer::after {
            border-color: #0e7490 transparent transparent transparent;
        }
        .sh-pegefelt.pillar-bloedgoer.dir-up::after {
            border-color: transparent transparent #0891b2 transparent;
        }
        .sh-pegefelt.pillar-tak {
            background: linear-gradient(135deg, #059669, #047857);
            border: 1.5px solid #a7f3d0;
        }
        .sh-pegefelt.pillar-tak::after {
            border-color: #047857 transparent transparent transparent;
        }
        .sh-pegefelt.pillar-tak.dir-up::after {
            border-color: transparent transparent #059669 transparent;
        }
        .sh-pegefelt.pillar-afslag {
            background: linear-gradient(135deg, #9333ea, #6b21a8);
            border: 1.5px solid #e9d5ff;
        }
        .sh-pegefelt.pillar-afslag::after {
            border-color: #6b21a8 transparent transparent transparent;
        }
        .sh-pegefelt.pillar-afslag.dir-up::after {
            border-color: transparent transparent #9333ea transparent;
        }
        .sh-pegefelt:hover,
        .sh-pegefelt.active {
            transform: translate(-50%, -106%) scale(1.08);
            box-shadow: 0 0 0 3px #ffffff, 0 8px 22px rgba(0, 0, 0, 0.8);
            z-index: 15;
        }
        .sh-pegefelt.dir-up:hover,
        .sh-pegefelt.dir-up.active {
            transform: translate(-50%, 5%) scale(1.08);
        }
        .sh-pegefelt.compact-mode .sh-pegefelt-label {
            display: none;
        }
        .sh-pegefelt.hidden-pin {
            opacity: 0.14;
            pointer-events: none;
        }
        .sh-pegefelt-num {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            min-width: 18px;
            height: 18px;
            padding: 0 4px;
            border-radius: 999px;
            background: rgba(0, 0, 0, 0.38);
            font-size: 0.68rem;
            font-weight: 900;
        }

        .sh-detail-box {
            border-radius: 16px;
            padding: 1.15rem 1.25rem;
            background: rgba(9, 14, 26, 0.94);
            border: 1.5px solid rgba(148, 163, 184, 0.32);
        }
        .sh-pill-tag {
            display: inline-flex;
            align-items: center;
            gap: 0.35rem;
            padding: 0.25rem 0.7rem;
            border-radius: 999px;
            font-size: 0.75rem;
            font-weight: 900;
            text-transform: uppercase;
            letter-spacing: 0.04em;
        }
        .sh-btn-primary {
            background: linear-gradient(135deg, #059669, #0284c7);
            border: 1px solid #6ee7b7;
            color: #ffffff;
            padding: 0.55rem 1.05rem;
            border-radius: 11px;
            font-weight: 800;
            font-size: 0.85rem;
            cursor: pointer;
            transition: all 0.15s ease;
        }
        .sh-btn-primary:hover {
            filter: brightness(1.1);
        }
        .sh-btn-secondary {
            background: rgba(30, 41, 59, 0.9);
            border: 1.5px solid rgba(148, 163, 184, 0.35);
            color: #e2e8f0;
            padding: 0.5rem 0.92rem;
            border-radius: 10px;
            font-weight: 800;
            font-size: 0.82rem;
            cursor: pointer;
        }
        .sh-btn-secondary:hover {
            border-color: #6ee7b7;
            color: #ffffff;
        }
        .sh-two-cols {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
            gap: 0.95rem;
        }
        .sh-option-btn {
            width: 100%;
            text-align: left;
            background: rgba(30, 41, 59, 0.82);
            border: 1.5px solid rgba(148, 163, 184, 0.3);
            color: #f8fafc;
            padding: 0.78rem 1rem;
            border-radius: 13px;
            font-weight: 800;
            font-size: 0.92rem;
            cursor: pointer;
            transition: all 0.15s ease;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.6rem;
        }
        .sh-option-btn:hover:not(:disabled) {
            border-color: #34d399;
            background: rgba(16, 185, 129, 0.14);
        }
        .sh-option-btn.correct {
            background: rgba(34, 197, 94, 0.22);
            border-color: #4ade80;
            color: #bbf7d0;
        }
        .sh-option-btn.wrong {
            background: rgba(239, 68, 68, 0.2);
            border-color: #f87171;
            color: #fecaca;
        }
        .sh-feedback {
            margin-top: 0.8rem;
            padding: 0.82rem 1rem;
            border-radius: 12px;
            font-size: 0.9rem;
            font-weight: 700;
            line-height: 1.5;
        }
        .sh-feedback.ok {
            background: rgba(34, 197, 94, 0.16);
            border: 1.5px solid rgba(74, 222, 128, 0.55);
            color: #bbf7d0;
        }
        .sh-feedback.err {
            background: rgba(239, 68, 68, 0.16);
            border: 1.5px solid rgba(248, 113, 113, 0.55);
            color: #fecaca;
        }
        @media (max-width: 720px) {
            .sh-pegefelt {
                padding: 0.18rem 0.38rem;
                font-size: 0.64rem;
            }
            .sh-pegefelt-label {
                display: none;
            }
            .sh-pegefelt.show-mobile-label .sh-pegefelt-label {
                display: inline;
            }
            .sh-card {
                padding: 0.95rem;
            }
        }
    `,document.head.appendChild(k)}function yt(k,b,N={}){const e=Ne()||"da",d=tt(e);if(e!=="da"&&!rt(e)){k.innerHTML='<div class="view-container samtale-hoeflighed-view" style="padding:2.5rem 1rem; text-align:center; color:#cbd5e1; font-weight:700;">...</div>',nt(e).then(()=>{(Ne()||"da")===e&&k.isConnected&&yt(k,b,N)});return}k.innerHTML="",ct();const S=document.createElement("div");S.className="view-container samtale-hoeflighed-view";const $=document.createElement("div");$.className="top-bar",$.style.display="flex",$.style.justifyContent="space-between",$.style.alignItems="center",$.style.flexWrap="wrap",$.style.gap="0.5rem";const Y=document.createElement("button");Y.className="back-btn",Y.textContent="← "+(it("back")||t("Tilbage til Samtaletræning",e)),Y.onclick=()=>b("samtale_traening"),$.appendChild(Y);const w=document.createElement("div");w.style.display="flex",w.style.flexWrap="wrap",w.style.gap="0.45rem";const E=document.createElement("button");E.type="button",E.className="sh-btn-secondary",E.innerHTML=t("Små lyde →",e),E.onclick=()=>b("samtale_smaalyde"),w.appendChild(E);const v=document.createElement("button");v.type="button",v.className="sh-btn-secondary",v.innerHTML=t("Små ord →",e),v.onclick=()=>b("samtale_smaaord"),w.appendChild(v),$.appendChild(w),S.appendChild($);const F=document.createElement("div");F.className="sh-hero",F.style.padding="1rem 1.35rem",F.innerHTML=`
        <h1${d} style="margin:0 0 0.25rem; font-size:clamp(1.35rem, 2.4vw, 1.85rem); font-weight:900; text-align:start;">${t("Høflighed på dansk",e)}</h1>
        <p${d} style="margin:0; font-size:0.92rem; line-height:1.45;">
            ${t('20 centrale udtryk til at bede pænt, blødgøre, takke og afslå uden ordet "please".',e)}
        </p>
    `,S.appendChild(F);const P=document.createElement("div");P.style.cssText="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.6rem; margin:0 0 0.85rem; padding:0.65rem 1rem; border-radius:12px; background:rgba(15,23,42,0.72); border:1px solid rgba(148,163,184,0.2); font-size:0.84rem; color:#cbd5e1; line-height:1.45;",P.innerHTML=`
        <div style="flex:1; min-width:220px;">
            <strong style="color:#f8fafc;">To regler i samtalens kunst:</strong>
            <span style="color:#fbbf24; font-weight:700;">Effektivitet</span> (kort, sandt, direkte) og
            <span style="color:#7dd3fc; font-weight:700;">Høflighed</span> (hensynsfuld, gavmild, positiv, beskeden, enig).
            På dansk bøjer vi ofte effektiviteten for at passe på relationen.
        </div>
        <button type="button" id="sh-open-principper" style="background:#151a21; border:1px solid rgba(203,213,225,0.2); color:#e2e8f0; padding:0.32rem 0.72rem; border-radius:999px; font-size:0.76rem; font-weight:700; cursor:pointer; white-space:nowrap;">
            8. Effektivitet vs. Høflighed →
        </button>
    `,P.querySelector("#sh-open-principper").onclick=()=>u("tab_principper"),S.appendChild(P);const H=[{id:"tab_vrimmel",label:t("1. Vrimlebillede (20)",e)},{id:"tab_kontekst",label:t("2. Social kontekst (30)",e)},{id:"tab_video_please",label:t('3. Video: Uden "please"',e)},{id:"tab_video_tak",label:t("4. Video: Tak & svar",e)},{id:"tab_video_afslag",label:t("5. Video: Afslag & tid",e)},{id:"tab_video_shorts",label:t("6. Video: 6 hverdags-klip",e)},{id:"tab_detektiv",label:t("7. Detektiv",e)},{id:"tab_principper",label:t("8. Effektivitet vs. Høflighed",e)}];let Q=N?.subPath&&H.some(r=>r.id===N.subPath)?N.subPath:"tab_vrimmel";const L=document.createElement("div");L.className="sh-tabs",H.forEach(r=>{const i=document.createElement("button");i.type="button",i.className=`sh-tab-btn ${r.id===Q?"active":""}`,i.dataset.tab=r.id,i.textContent=r.label,i.onclick=()=>u(r.id),L.appendChild(i)}),S.appendChild(L);const h=document.createElement("div");S.appendChild(h);function u(r){Q=r;const i=Ne()||"da";history.pushState(null,"",`#/${i}/samtale_hoeflighed/${r}`),L.querySelectorAll(".sh-tab-btn").forEach(l=>{l.classList.toggle("active",l.dataset.tab===r)}),h.querySelectorAll(".sh-panel").forEach(l=>{l.classList.toggle("active",l.dataset.panel===r)})}function D(r){const i=document.createElement("div");return i.className=`sh-panel ${Q===r?"active":""}`,i.dataset.panel=r,i}const s=D("tab_vrimmel");let g="alle",p=je[0],x=!1;const m=document.createElement("div");m.className="sh-card",m.innerHTML=`
        <div class="sh-toolbar">
            <div class="sh-filters">
                <button type="button" class="sh-filter-btn active" data-pfilter="alle">${t("Alle (20)",e)}</button>
                <button type="button" class="sh-filter-btn" data-pfilter="kontakt" style="border-color:rgba(245,158,11,0.65); color:#fde68a;">${G("kontakt",14)} ${t("Kontakt & bøn (6)",e)}</button>
                <button type="button" class="sh-filter-btn" data-pfilter="bloedgoer" style="border-color:rgba(6,182,212,0.65); color:#67e8f9;">${G("bloedgoer",14)} ${t("Blødgør & hjælp (5)",e)}</button>
                <button type="button" class="sh-filter-btn" data-pfilter="tak" style="border-color:rgba(16,185,129,0.65); color:#6ee7b7;">${G("tak",14)} ${t("Tak & svar (6)",e)}</button>
                <button type="button" class="sh-filter-btn" data-pfilter="afslag" style="border-color:rgba(192,132,252,0.75); color:#e9d5ff;">${G("afslag",14)} ${t("Afslag & takt (3)",e)}</button>
            </div>
        </div>

        <div class="sh-stage-wrap">
            <div class="sh-stage-inner" id="sh-stage-inner">
                <img src="assets/samtale_hoeflighed_vrimmel.jpg" onerror="this.src= 'assets/samtale_smaaord_vrimmel.jpg'" alt="Vrimlebillede med de 20 mest almindelige danske høflighedsudtryk" class="sh-stage-img" />
                <div id="sh-pegefelter-layer"></div>
            </div>
        </div>

        <div class="sh-detail-box" id="sh-detail-box"></div>
    `;const _=m.querySelector("#sh-pegefelter-layer"),le=m.querySelector("#sh-detail-box");Xe(m.querySelector(".sh-stage-wrap"),_,{lang:e});function Be(r){const i=_e[r.pillar];le.style.borderColor=i.border,le.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:0.65rem; margin-bottom:0.55rem;">
                <div>
                    <div style="display:flex; align-items:center; gap:0.55rem; flex-wrap:wrap;">
                        <span style="font-size:1.25rem; font-weight:900; color:#ffffff;">#${r.num}. »${r.phrase}«</span>
                        <span class="sh-pill-tag" style="background:${i.bg}; color:${i.color}; border:1.5px solid ${i.border};">
                            ${G(r.pillar,13)} ${t(i.short,e)}
                        </span>
                    </div>
                    ${T(r.phrase,"st-tr-sent",e)}
                </div>
                <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
                    <button type="button" class="sh-btn-secondary" id="sh-goto-video-tab" style="display:inline-flex; align-items:center; gap:0.35rem;">
                        ${ie.play(12)} ${t("Video →",e)}
                    </button>
                    <button type="button" class="sh-btn-primary" id="sh-play-detail-audio" style="display:inline-flex; align-items:center; gap:0.35rem;">
                        ${ie.audio(15)} ${t("Lyt",e)}
                    </button>
                </div>
            </div>

            <div${d} style="font-size:0.84rem; color:#94a3b8; margin-bottom:0.55rem; display:flex; flex-wrap:wrap; gap:0.85rem;">
                <span><strong>${t("Kontekst:",e)}</strong> ${t(r.socialContext,e)}</span>
                <span><strong>${t("Tone:",e)}</strong> ${t(r.intonation,e)}</span>
            </div>

            <p${d} style="margin:0 0 0.65rem; color:#e2e8f0; font-size:0.92rem; line-height:1.5;">
                ${t(r.definition,e)}
            </p>

            <div style="background:rgba(15,23,42,0.95); border-left:4px solid ${i.color}; border-radius:12px; padding:0.7rem 0.95rem; margin-bottom:0.6rem;">
                <div style="margin-bottom:0.35rem;">
                    <div style="font-size:0.91rem; color:#e2e8f0;">A: "${r.dialogueA}"</div>
                    ${T(r.dialogueA,"st-tr",e)}
                </div>
                <div>
                    <div style="font-size:0.92rem; color:#ffffff; font-weight:700;">B: "${r.dialogueB}"</div>
                    ${T(r.dialogueB,"st-tr-sent",e)}
                </div>
            </div>

            <div${d} style="font-size:0.83rem; color:#fde68a; background:rgba(245,158,11,0.09); border:1px solid rgba(245,158,11,0.28); border-radius:10px; padding:0.48rem 0.8rem;">
                <strong>${t("Pas på:",e)}</strong> ${t(r.trapTip,e)}
            </div>
        `;const l=le.querySelector("#sh-play-detail-audio");l&&(l.onclick=()=>ae(r.ttsText,r.ttsRate,r.ttsPitch));const a=le.querySelector("#sh-goto-video-tab");a&&(a.onclick=()=>u(r.videoTab))}function He(){_.innerHTML="",je.forEach(r=>{const i=g!=="alle"&&r.pillar!==g,l=r.id===p.id,a=document.createElement("button");a.type="button",a.className=`sh-pegefelt pillar-${r.pillar} ${r.pointerDir==="up"?"dir-up":""} ${l?"active show-mobile-label":""} compact-mode ${i?"hidden-pin":""}`,a.style.left=`${r.x}%`,a.style.top=`${r.y}%`,a.dataset.exprId=r.id,a.title=`#${r.num} ${r.phrase}`;const o=G(r.pillar,12);a.innerHTML=`${o}<span>${r.num}</span>`,a.onclick=()=>{p=r,Be(r),He()},_.appendChild(a)})}m.querySelectorAll(".sh-filter-btn").forEach(r=>{r.onclick=()=>{g=r.dataset.pfilter,m.querySelectorAll(".sh-filter-btn").forEach(i=>i.classList.remove("active")),r.classList.add("active"),He()}}),Be(p),He(),s.appendChild(m);const z=document.createElement("div");z.className="sh-card";const ee=lt([...je]),M={kontakt:[],bloedgoer:[],tak:[],afslag:[]};let B=0,te="";function se(){const r=new Set([...M.kontakt,...M.bloedgoer,...M.tak,...M.afslag]);r.has(B)&&(B=ee.findIndex((l,a)=>!r.has(a)));const i=B>=0?ee[B]:null;if(!x){z.innerHTML=`
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem;">
                    <div${d} style="font-size:0.96rem; font-weight:800; color:#e2e8f0;">
                        ${t("Sorteringsøvelse: Placér de 20 udtryk i de 4 kategorier",e)} (${r.size}/${ee.length})
                    </div>
                    <button type="button" class="sh-btn-secondary" id="sh-sort-toggle">${t("Åbn øvelse",e)}</button>
                </div>
            `,z.querySelector("#sh-sort-toggle").onclick=()=>{x=!0,se()};return}z.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.75rem;">
                <h3${d} style="margin:0; font-size:1.05rem; font-weight:900;">${t("Sortér efter funktion",e)} (${r.size}/${ee.length})</h3>
                <div style="display:flex; gap:0.4rem;">
                    <button type="button" class="sh-btn-secondary" id="sh-sort-reset">${t("Nulstil",e)}</button>
                    <button type="button" class="sh-btn-secondary" id="sh-sort-toggle">${t("Skjul",e)}</button>
                </div>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:0.4rem; padding:0.75rem; border-radius:14px; background:rgba(9,14,26,0.85); border:1px solid rgba(148,163,184,0.22); margin-bottom:0.75rem;">
                ${ee.map((l,a)=>{const o=r.has(a);return`
                        <button type="button" class="sh-btn-secondary" data-sort-item="${a}" ${o?"disabled":""} style="${o?"opacity:0.3; text-decoration:line-through;":""}${a===B?"background:#10b981; color:#0f172a; border-color:#a7f3d0; font-weight:900;":""}">
                            ${l.shortLabel}
                        </button>
                    `}).join("")}
            </div>

            ${i?`
                <div style="margin-bottom:0.75rem; padding:0.65rem 0.9rem; border-radius:12px; background:rgba(16,185,129,0.12); border:1px solid #34d399; font-size:0.9rem;">
                    <div><strong style="color:#ffffff;">»${i.phrase}«</strong> <span${d} style="color:#cbd5e1;"> - ${t(i.socialContext,e)}</span></div>
                    ${T(i.phrase,"st-tr-sent",e)}
                </div>
            `:`
                <div class="sh-feedback ok"${d} style="margin-bottom:0.75rem;">
                    ${t("Flot! Alle 20 høflighedsudtryk er sorteret.",e)}
                </div>
            `}

            <div class="sh-pillar-grid">
                ${Object.values(_e).map(l=>{const a=M[l.id].map(o=>ee[o]);return`
                        <button type="button" data-sort-bucket="${l.id}" style="text-align:left; padding:0.85rem; border-radius:14px; background:${l.bg}; border:2px dashed ${l.border}; color:#ffffff; cursor:pointer;">
                            <div style="font-size:0.9rem; font-weight:900; color:${l.color}; margin-bottom:0.45rem; display:flex; align-items:center; gap:0.35rem;">
                                ${G(l.id,14)} ${t(l.label,e)} (${a.length}/${l.count})
                            </div>
                            <div style="display:flex; flex-wrap:wrap; gap:0.3rem;">
                                ${a.length?a.map(o=>`<span style="padding:0.18rem 0.48rem; border-radius:999px; background:rgba(15,23,42,0.88); border:1px solid ${l.border}; font-size:0.75rem; font-weight:800;">${o.shortLabel}</span>`).join(""):`<span style="font-size:0.8rem; color:#94a3b8;">${t("Klik for at placere",e)}</span>`}
                            </div>
                        </button>
                    `}).join("")}
            </div>
            ${te?`<div class="sh-feedback ${te.startsWith("✓")?"ok":"err"}"${d}>${te}</div>`:""}
        `,z.querySelector("#sh-sort-toggle").onclick=()=>{x=!1,se()},z.querySelector("#sh-sort-reset").onclick=()=>{M.kontakt=[],M.bloedgoer=[],M.tak=[],M.afslag=[],B=0,te="",se()},z.querySelectorAll("[data-sort-item]").forEach(l=>{l.onclick=()=>{B=Number(l.dataset.sortItem),te="",se()}}),z.querySelectorAll("[data-sort-bucket]").forEach(l=>{l.onclick=()=>{if(B<0)return;const a=l.dataset.sortBucket,o=ee[B];o.pillar===a?(M[a].push(B),te=`✓ ${t("Rigtigt!",e)} »${o.phrase}« ${t("hører under",e)} ${t(_e[a].label,e)}.`):te=`✗ ${t("Ikke helt –",e)} »${o.phrase}« ${t("hører under",e)} ${t(_e[o.pillar].label,e)}.`,se()}})}se(),s.appendChild(z),h.appendChild(s);const we=D("tab_kontekst");let be="single",A=0,V=null;const Pe=new Set,ve=document.createElement("div");ve.className="sh-filters",ve.style.marginBottom="0.9rem";const K=document.createElement("div");K.className="sh-card";const J=document.createElement("div");J.className="sh-card";function Le(){ve.innerHTML=`
            <button type="button" class="sh-filter-btn ${be==="single"?"active":""}" data-kmode="single">
                ${t("Del 1: Vælg udtryk (20)",e)}
            </button>
            <button type="button" class="sh-filter-btn ${be==="dual"?"active":""}" data-kmode="dual">
                ${t("Del 2: Dialog-bygger (10)",e)}
            </button>
        `,ve.querySelectorAll("[data-kmode]").forEach(r=>{r.onclick=()=>{be=r.dataset.kmode,Le()}}),K.style.display=be==="single"?"block":"none",J.style.display=be==="dual"?"block":"none"}function he(){const r=fe[A],i=_e[r.pillar];K.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.8rem;">
                <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
                    <span class="sh-pill-tag" style="background:${i.bg}; color:${i.color}; border:1.5px solid ${i.border};">
                        ${G(r.pillar,13)} ${t(i.short,e)}
                    </span>
                    <span style="font-size:0.85rem; color:#94a3b8; font-weight:800;">
                        ${t("Scenarie",e)} ${A+1}/${fe.length} • ${t("Løst:",e)} ${Pe.size}/${fe.length}
                    </span>
                </div>
                <div style="display:flex; gap:0.4rem;">
                    <button type="button" class="sh-btn-secondary" id="sh-ctx-prev" ${A===0?"disabled":""}>${t("← Forrige",e)}</button>
                    <button type="button" class="sh-btn-secondary" id="sh-ctx-next" ${A===fe.length-1?"disabled":""}>${t("Næste →",e)}</button>
                </div>
            </div>

            <div${d} style="padding:0.8rem 0.95rem; border-radius:14px; background:rgba(30,41,59,0.75); border:1px solid rgba(148,163,184,0.25); margin-bottom:0.8rem;">
                <div style="font-size:0.8rem; font-weight:900; color:#6ee7b7; text-transform:uppercase; margin-bottom:0.2rem;">
                    ${t(r.setting,e)}
                </div>
                <div style="font-size:0.92rem; color:#e2e8f0; line-height:1.45;">
                    ${t(r.contextDesc,e)}
                </div>
            </div>

            <div style="padding:0.95rem 1.1rem; border-radius:15px; background:rgba(9,14,26,0.95); border-left:4px solid ${i.color}; margin-bottom:0.9rem;">
                <div style="margin-bottom:0.4rem;">
                    <div style="font-size:0.96rem; color:#fde68a; font-weight:800;">${r.speakerA}</div>
                    ${T(r.speakerA,"st-tr-sent",e)}
                </div>
                <div>
                    <div style="font-size:0.94rem; color:#cbd5e1;">${r.speakerB}</div>
                    ${T(r.speakerB,"st-tr",e)}
                </div>
            </div>

            <div style="display:grid; gap:0.5rem;">
                ${r.options.map(n=>{let f="sh-option-btn";return V!==null&&(n.id===r.answerId?f+=" correct":n.id===V&&(f+=" wrong")),`
                        <button type="button" class="${f}" data-ctx-opt="${n.id}">
                            <div>
                                <div>»${n.text}«</div>
                                ${T(n.text,"st-tr-opt",e)}
                            </div>
                            <span>${V!==null&&n.id===r.answerId?"✓":""}</span>
                        </button>
                    `}).join("")}
            </div>

            ${V!==null?`
                <div class="sh-feedback ${V===r.answerId?"ok":"err"}"${d}>
                    <div><strong>${V===r.answerId?`✓ ${t("Rigtigt!",e)}`:`✗ ${t("Ikke det bedste match:",e)}`}</strong> ${t(r.explanation,e)}</div>
                    <div style="margin-top:0.55rem; display:flex; gap:0.5rem; flex-wrap:wrap;">
                        <button type="button" class="sh-btn-secondary" id="sh-ctx-speak" style="display:inline-flex; align-items:center; gap:0.35rem;">${ie.audio(14)} ${t("Lyt",e)}</button>
                        ${A<fe.length-1?`<button type="button" class="sh-btn-primary" id="sh-ctx-advance">${t("Næste →",e)}</button>`:""}
                    </div>
                </div>
            `:""}
        `;const l=K.querySelector("#sh-ctx-prev");l&&(l.onclick=()=>{A>0&&(A--,V=null,he())});const a=K.querySelector("#sh-ctx-next");a&&(a.onclick=()=>{A<fe.length-1&&(A++,V=null,he())}),K.querySelectorAll("[data-ctx-opt]").forEach(n=>{n.onclick=()=>{V=n.dataset.ctxOpt,V===r.answerId&&Pe.add(A),he()}});const o=K.querySelector("#sh-ctx-speak");o&&(o.onclick=()=>{const n=je.find(f=>f.id===r.answerId);n&&ae(n.ttsText,n.ttsRate,n.ttsPitch)});const c=K.querySelector("#sh-ctx-advance");c&&(c.onclick=()=>{A++,V=null,he()})}let O=0,W=null,X=null,de=!1;const ze=new Set;function oe(){const r=Te[O],i=r.slotsText.replace("[1]",`<strong style="padding:0.15rem 0.5rem; border-radius:7px; background:rgba(16,185,129,0.22); border:1px solid #34d399; color:#a7f3d0;">${W||"[ 1 ]"}</strong>`).replace("[2]",`<strong style="padding:0.15rem 0.5rem; border-radius:7px; background:rgba(56,189,248,0.22); border:1px solid #38bdf8; color:#bae6fd;">${X||"[ 2 ]"}</strong>`),l=W===r.slot1Answer&&X===r.slot2Answer;J.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.75rem;">
                <div>
                    <h3${d} style="margin:0; font-size:1.08rem; font-weight:900;">${t(r.title,e)}</h3>
                    <div style="font-size:0.83rem; color:#94a3b8;">${t("Dialog",e)} ${O+1}/${Te.length} • ${t("Løst:",e)} ${ze.size}/${Te.length}</div>
                </div>
                <div style="display:flex; gap:0.4rem;">
                    <button type="button" class="sh-btn-secondary" id="sh-dual-prev" ${O===0?"disabled":""}>${t("← Forrige",e)}</button>
                    <button type="button" class="sh-btn-secondary" id="sh-dual-next" ${O===Te.length-1?"disabled":""}>${t("Næste →",e)}</button>
                </div>
            </div>

            <div${d} style="font-size:0.84rem; color:#94a3b8; margin-bottom:0.7rem;">${t(r.setting,e)} • ${t(r.rawHint,e)}</div>

            <div style="padding:0.95rem 1.1rem; border-radius:14px; background:rgba(9,14,26,0.94); border:1.5px solid rgba(16,185,129,0.4); font-size:0.96rem; line-height:1.55; color:#f8fafc; margin-bottom:0.9rem;">
                <div>${i}</div>
                ${T(r.slotsText,"st-tr-sent",e)}
            </div>

            <div class="sh-two-cols" style="margin-bottom:0.85rem;">
                <div style="padding:0.8rem; border-radius:14px; background:rgba(30,41,59,0.7); border:1px solid rgba(16,185,129,0.35);">
                    <div style="font-size:0.78rem; font-weight:900; color:#6ee7b7; text-transform:uppercase; margin-bottom:0.45rem;">${t("Hul [1]",e)}</div>
                    <div style="display:grid; gap:0.4rem;">
                        ${r.slot1Options.map(n=>`
                            <button type="button" class="sh-btn-secondary" data-dslot1="${n}" style="text-align:left; ${W===n?"background:#059669; color:#ffffff; border-color:#a7f3d0;":""}">
                                <div>»${n}«</div>
                                ${T(n,"st-tr-opt",e)}
                            </button>
                        `).join("")}
                    </div>
                </div>
                <div style="padding:0.8rem; border-radius:14px; background:rgba(30,41,59,0.7); border:1px solid rgba(56,189,248,0.35);">
                    <div style="font-size:0.78rem; font-weight:900; color:#7dd3fc; text-transform:uppercase; margin-bottom:0.45rem;">${t("Hul [2]",e)}</div>
                    <div style="display:grid; gap:0.4rem;">
                        ${r.slot2Options.map(n=>`
                            <button type="button" class="sh-btn-secondary" data-dslot2="${n}" style="text-align:left; ${X===n?"background:#0284c7; color:#ffffff; border-color:#bae6fd;":""}">
                                <div>»${n}«</div>
                                ${T(n,"st-tr-opt",e)}
                            </button>
                        `).join("")}
                    </div>
                </div>
            </div>

            <button type="button" class="sh-btn-primary" id="sh-dual-check" ${!W||!X?'disabled style="opacity:0.5;"':""}>
                ✓ ${t("Tjek dialogen",e)}
            </button>

            ${de?`
                <div class="sh-feedback ${l?"ok":"err"}"${d}>
                    <strong>${l?`✓ ${t("Rigtigt!",e)}`:`✗ ${t("Rigtig kombination:",e)} [1] »${r.slot1Answer}« ${t("og",e)} [2] »${r.slot2Answer}«.`}</strong>
                    <div style="margin-top:0.25rem;">${t(r.explanation,e)}</div>
                </div>
            `:""}
        `;const a=J.querySelector("#sh-dual-prev");a&&(a.onclick=()=>{O>0&&(O--,W=null,X=null,de=!1,oe())});const o=J.querySelector("#sh-dual-next");o&&(o.onclick=()=>{O<Te.length-1&&(O++,W=null,X=null,de=!1,oe())}),J.querySelectorAll("[data-dslot1]").forEach(n=>{n.onclick=()=>{W=n.dataset.dslot1,de=!1,oe()}}),J.querySelectorAll("[data-dslot2]").forEach(n=>{n.onclick=()=>{X=n.dataset.dslot2,de=!1,oe()}});const c=J.querySelector("#sh-dual-check");c&&(c.onclick=()=>{de=!0,W===r.slot1Answer&&X===r.slot2Answer&&ze.add(O),oe()})}he(),oe(),we.appendChild(ve),we.appendChild(K),we.appendChild(J),Le(),h.appendChild(we);function Ae(r,i,l,a,o="#10b981"){let c=0,n=0,f=null;const ye=new Set,Z=document.createElement("div");Z.className="sh-card";function We(){const j=l[c];Z.innerHTML=`
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.65rem; margin-bottom:0.8rem;">
                    <h3${d} style="margin:0; font-size:1.15rem; font-weight:900; color:#ffffff;">${t(i,e)}</h3>
                    <a href="https://www.youtube.com/watch?v=${j.id}" target="_blank" rel="noopener noreferrer" class="sh-btn-secondary" style="text-decoration:none;">
                        YouTube ↗
                    </a>
                </div>

                <div style="display:flex; flex-wrap:wrap; gap:0.45rem; margin-bottom:0.95rem;">
                    ${l.map((y,xe)=>`
                        <button type="button" class="sh-btn-secondary" data-vid-switch="${xe}" style="display:inline-flex; align-items:center; gap:0.35rem; ${xe===c?"background:linear-gradient(135deg, #059669, #0284c7); color:#ffffff; border-color:#6ee7b7; font-weight:900;":""}">
                            ${ie.play(11)} ${t(y.badge,e)}: ${t(y.title.split(":")[0],e)}
                        </button>
                    `).join("")}
                </div>

                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(310px, 1fr)); gap:1rem; align-items:start;">
                    <div>
                        <div style="position:relative; width:100%; padding-bottom:56.25%; border-radius:16px; overflow:hidden; border:2px solid rgba(16,185,129,0.5); background:#000;">
                            <iframe
                                src="https://www.youtube.com/embed/${j.id}?rel=0"
                                title="${j.title}"
                                style="position:absolute; inset:0; width:100%; height:100%; border:0;"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowfullscreen>
                            </iframe>
                        </div>
                    </div>

                    <div style="background:rgba(9,14,26,0.92); border:1.5px solid rgba(148,163,184,0.25); border-radius:16px; padding:0.95rem;">
                        <div${d} style="font-size:1rem; font-weight:900; color:#ffffff; margin-bottom:0.3rem;">
                            ${t(j.title,e)}
                        </div>
                        <p${d} style="margin:0 0 0.7rem; font-size:0.84rem; color:#cbd5e1; line-height:1.45;">
                            ${t(j.summary,e)}
                        </p>
                        <div style="display:grid; gap:0.4rem;">
                            ${j.phrases.map(y=>`
                                <button type="button" class="sh-btn-secondary" data-phrase-tts="${y.text.replace(/"/g,"&quot;")}" style="text-align:left; display:flex; justify-content:space-between; align-items:center; gap:0.5rem; padding:0.48rem 0.72rem;">
                                    <div>
                                        <div>
                                            <span style="font-size:0.73rem; font-weight:900; color:#6ee7b7; margin-right:0.35rem;">[${y.time}]</span>
                                            <strong style="color:#ffffff; font-size:0.85rem;">»${y.text}«</strong>
                                        </div>
                                        ${T(y.text,"st-tr-sent",e)}
                                        <div${d} style="font-size:0.75rem; color:#94a3b8; margin-top:0.1rem;">${t(y.note,e)}</div>
                                    </div>
                                    <span style="color:#6ee7b7;">${ie.audio(14)}</span>
                                </button>
                            `).join("")}
                        </div>
                    </div>
                </div>
            `,Z.querySelectorAll("[data-vid-switch]").forEach(y=>{y.onclick=()=>{c=Number(y.dataset.vidSwitch),We()}}),Z.querySelectorAll("[data-phrase-tts]").forEach(y=>{y.onclick=()=>{ae(y.dataset.phraseTts,.9,1.03)}})}We(),r.appendChild(Z);const me=document.createElement("div");me.className="sh-card";function Se(){const j=a[n];me.innerHTML=`
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.7rem;">
                    <div>
                        <h3${d} style="margin:0; font-size:1.05rem; font-weight:900;">${t("Øvelser til videoen",e)}</h3>
                        <div style="font-size:0.83rem; color:#94a3b8;">${t("Opgave",e)} ${n+1}/${a.length} • ${t("Score:",e)} ${ye.size}/${a.length}</div>
                    </div>
                    <div style="display:flex; gap:0.4rem;">
                        <button type="button" class="sh-btn-secondary" data-vex-prev ${n===0?"disabled":""}>${t("← Forrige",e)}</button>
                        <button type="button" class="sh-btn-secondary" data-vex-next ${n===a.length-1?"disabled":""}>${t("Næste →",e)}</button>
                    </div>
                </div>

                <div${d} style="padding:0.85rem 1rem; border-radius:14px; background:rgba(30,41,59,0.78); border-left:4px solid ${o}; margin-bottom:0.75rem;">
                    <div style="font-size:0.93rem; font-weight:800; color:#ffffff; margin-bottom:0.2rem;">${t(j.situation,e)}</div>
                    <div style="font-size:0.86rem; color:#fde68a; font-weight:700;">${t(j.prompt,e)}</div>
                </div>

                <div style="display:grid; gap:0.48rem;">
                    ${j.options.map((ne,ke)=>{let Ce="sh-option-btn";return f!==null&&(ne.correct?Ce+=" correct":ke===f&&(Ce+=" wrong")),`
                            <button type="button" class="${Ce}" data-vex-opt="${ke}">
                                <div>
                                    <div>»${ne.text}«</div>
                                    ${T(ne.text,"st-tr-opt",e)}
                                </div>
                                <span>${f!==null&&ne.correct?"✓":""}</span>
                            </button>
                        `}).join("")}
                </div>

                ${f!==null?`
                    <div class="sh-feedback ${j.options[f]?.correct?"ok":"err"}"${d}>
                        <strong>${j.options[f]?.correct?`✓ ${t("Rigtigt!",e)}`:`✗ ${t("Forklaring:",e)}`}</strong> ${t(j.explanation,e)}
                    </div>
                `:""}
            `;const y=me.querySelector("[data-vex-prev]");y&&(y.onclick=()=>{n>0&&(n--,f=null,Se())});const xe=me.querySelector("[data-vex-next]");xe&&(xe.onclick=()=>{n<a.length-1&&(n++,f=null,Se())}),me.querySelectorAll("[data-vex-opt]").forEach(ne=>{ne.onclick=()=>{const ke=Number(ne.dataset.vexOpt);f=ke,j.options[ke]?.correct&&(ye.add(n),ae(j.options[ke].text,.9,1.03)),Se()}})}Se(),r.appendChild(me)}const Ke=D("tab_video_please");Ae(Ke,'Høflig på dansk uden "please" (Video 1–3)',kt,ft,"#f59e0b"),h.appendChild(Ke);const Je=D("tab_video_tak");Ae(Je,'Tak, svar på tak & "Tak for sidst"',ut,bt,"#10b981"),h.appendChild(Je);const Oe=D("tab_video_afslag");Ae(Oe,"Høflige afslag & dansk tidskultur",vt,ht,"#c084fc"),h.appendChild(Oe);const Ve=D("tab_video_shorts");let Ie=0,R=0,U=null;const Re=new Set,ce=document.createElement("div");ce.className="sh-card";function Ue(){const r=et[Ie];ce.innerHTML=`
            <h3${d} style="margin:0 0 0.75rem; font-size:1.15rem; font-weight:900;">${t("6 hverdags-situationer (Shorts)",e)}</h3>

            <div style="display:flex; flex-wrap:wrap; gap:0.45rem; margin-bottom:0.95rem;">
                ${et.map((i,l)=>`
                    <button type="button" class="sh-btn-secondary" data-short-switch="${l}" style="display:inline-flex; align-items:center; gap:0.35rem; ${l===Ie?"background:linear-gradient(135deg, #0891b2, #059669); color:#ffffff; border-color:#a5f3fc; font-weight:900;":""}">
                        ${ie.play(11)} ${t(i.title.split("(")[0].trim(),e)}
                    </button>
                `).join("")}
            </div>

            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(290px, 1fr)); gap:1rem; align-items:start;">
                <div>
                    <div style="position:relative; width:100%; max-width:340px; margin:0 auto; padding-bottom:110%; border-radius:16px; overflow:hidden; border:2px solid rgba(6,182,212,0.55); background:#000;">
                        <iframe
                            src="https://www.youtube.com/embed/${r.id}?rel=0"
                            title="${r.title}"
                            style="position:absolute; inset:0; width:100%; height:100%; border:0;"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowfullscreen>
                        </iframe>
                    </div>
                </div>
                <div style="background:rgba(9,14,26,0.92); border:1.5px solid rgba(148,163,184,0.25); border-radius:16px; padding:1rem;">
                    <div${d} style="font-size:1.05rem; font-weight:900; color:#ffffff; margin-bottom:0.3rem;">${t(r.title,e)}</div>
                    <p${d} style="margin:0 0 0.7rem; font-size:0.88rem; color:#fde68a; font-weight:700;">${t(r.situation,e)}</p>
                    <div style="display:grid; gap:0.42rem;">
                        ${r.phrases.map(i=>`
                            <button type="button" class="sh-btn-secondary" data-short-tts="${i.replace(/[»«]/g,"").replace(/"/g,"&quot;")}" style="text-align:left; display:flex; justify-content:space-between; align-items:center; gap:0.5rem; padding:0.55rem 0.8rem;">
                                <div>
                                    <div style="font-weight:800; color:#ffffff;">${i}</div>
                                    ${T(i,"st-tr-sent",e)}
                                </div>
                                <span style="color:#67e8f9;">${ie.audio(14)}</span>
                            </button>
                        `).join("")}
                    </div>
                </div>
            </div>
        `,ce.querySelectorAll("[data-short-switch]").forEach(i=>{i.onclick=()=>{Ie=Number(i.dataset.shortSwitch),Ue()}}),ce.querySelectorAll("[data-short-tts]").forEach(i=>{i.onclick=()=>ae(i.dataset.shortTts,.9,1.03)})}Ue(),Ve.appendChild(ce);const ge=document.createElement("div");ge.className="sh-card";function De(){const r=$e[R];ge.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.7rem;">
                <div>
                    <h3${d} style="margin:0; font-size:1.05rem; font-weight:900;">${t("Hurtig-træning",e)}</h3>
                    <div style="font-size:0.83rem; color:#94a3b8;">${t("Situation",e)} ${R+1}/${$e.length} • ${t("Løst:",e)} ${Re.size}/${$e.length}</div>
                </div>
                <div style="display:flex; gap:0.4rem;">
                    <button type="button" class="sh-btn-secondary" id="sh-sex-prev" ${R===0?"disabled":""}>${t("← Forrige",e)}</button>
                    <button type="button" class="sh-btn-secondary" id="sh-sex-next" ${R===$e.length-1?"disabled":""}>${t("Næste →",e)}</button>
                </div>
            </div>

            <div${d} style="padding:0.85rem 1rem; border-radius:14px; background:rgba(30,41,59,0.78); border-left:4px solid #06b6d4; margin-bottom:0.75rem; font-size:0.94rem; font-weight:800; color:#ffffff;">
                ${t(r.prompt,e)}
            </div>

            <div style="display:grid; gap:0.48rem;">
                ${r.options.map((a,o)=>{let c="sh-option-btn";return U!==null&&(a.correct?c+=" correct":o===U&&(c+=" wrong")),`
                        <button type="button" class="${c}" data-sex-opt="${o}">
                            <div>
                                <div>»${a.text}«</div>
                                ${T(a.text,"st-tr-opt",e)}
                            </div>
                            <span>${U!==null&&a.correct?"✓":""}</span>
                        </button>
                    `}).join("")}
            </div>

            ${U!==null?`
                <div class="sh-feedback ${r.options[U]?.correct?"ok":"err"}"${d}>
                    <strong>${r.options[U]?.correct?`✓ ${t("Rigtigt!",e)}`:`✗ ${t("Forklaring:",e)}`}</strong> ${t(r.explanation,e)}
                </div>
            `:""}
        `;const i=ge.querySelector("#sh-sex-prev");i&&(i.onclick=()=>{R>0&&(R--,U=null,De())});const l=ge.querySelector("#sh-sex-next");l&&(l.onclick=()=>{R<$e.length-1&&(R++,U=null,De())}),ge.querySelectorAll("[data-sex-opt]").forEach(a=>{a.onclick=()=>{const o=Number(a.dataset.sexOpt);U=o,r.options[o]?.correct&&(Re.add(R),ae(r.options[o].text,.9,1.03)),De()}})}De(),Ve.appendChild(ge),h.appendChild(Ve);const qe=D("tab_detektiv");let I=0,C=null,re=!1;const Ge=new Set,q=document.createElement("div");q.className="sh-card";function pe(){const r=ue[I];q.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.75rem;">
                <div>
                    <h3${d} style="margin:0; font-size:1.1rem; font-weight:900;">${t("Høfligheds-detektiven",e)}</h3>
                    <div style="font-size:0.83rem; color:#94a3b8;">${t("Mission",e)} ${I+1}/${ue.length} • ${t("Fundet:",e)} ${Ge.size}/${ue.length}</div>
                </div>
                <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
                    <button type="button" class="sh-btn-secondary" id="sh-det-hint">${re?t("Skjul spor",e):t("Vis spor",e)}</button>
                    <button type="button" class="sh-btn-secondary" id="sh-det-prev" ${I===0?"disabled":""}>${t("← Forrige",e)}</button>
                    <button type="button" class="sh-btn-secondary" id="sh-det-next" ${I===ue.length-1?"disabled":""}>${t("Næste →",e)}</button>
                </div>
            </div>

            <div${d} style="padding:0.85rem 1.05rem; border-radius:14px; background:rgba(30,41,59,0.85); border-left:4px solid #10b981; margin-bottom:0.8rem;">
                <div style="font-size:0.98rem; font-weight:900; color:#ffffff;">${t(r.prompt,e)}</div>
                ${re?`<div style="margin-top:0.35rem; font-size:0.84rem; color:#fde68a;">${t("Spor:",e)} ${t(r.hint,e)}</div>`:""}
            </div>

            ${C?`
                <div class="sh-feedback ${C.ok?"ok":"err"}" style="margin-bottom:0.8rem;">
                    <div${d}>${C.text}</div>
                    ${C.subHtml||""}
                    ${C.ok&&I<ue.length-1?`
                        <button type="button" class="sh-btn-primary" id="sh-det-advance" style="margin-top:0.5rem;">${t("Næste mission →",e)}</button>
                    `:""}
                </div>
            `:""}

            <div class="sh-stage-wrap">
                <div class="sh-stage-inner">
                    <img src="assets/samtale_hoeflighed_vrimmel.jpg" onerror="this.src= 'assets/samtale_smaaord_vrimmel.jpg'" alt="Detektiv-vrimlebillede" class="sh-stage-img" />
                    <div id="sh-det-layer"></div>
                </div>
            </div>
        `;const i=q.querySelector("#sh-det-layer");Xe(q.querySelector(".sh-stage-wrap"),i,{lang:e}),je.forEach(n=>{const f=document.createElement("button");f.type="button";const ye=C?.ok&&n.id===r.answerId;f.className=`sh-pegefelt pillar-${n.pillar} ${n.pointerDir==="up"?"dir-up":""} ${ye?"active show-mobile-label":"compact-mode"}`,f.style.left=`${n.x}%`,f.style.top=`${n.y}%`;const Z=G(n.pillar,12);f.innerHTML=ye?`<span class="sh-pegefelt-num">${n.num}</span>${Z}<span class="sh-pegefelt-label">${n.shortLabel}</span>`:`${Z}<span>${n.num}</span>`,f.onclick=()=>{n.id===r.answerId?(Ge.add(I),C={ok:!0,text:`✓ ${t("Fundet!",e)} #${n.num} »${n.phrase}« (${t(n.socialContext,e)}).`,subHtml:T(n.phrase,"st-tr-sent",e)},ae(n.ttsText,n.ttsRate,n.ttsPitch)):C={ok:!1,text:`✗ ${t("Det var",e)} #${n.num} (»${n.shortLabel}«). ${t("Prøv igen.",e)}`},pe()},i.appendChild(f)});const l=q.querySelector("#sh-det-hint");l&&(l.onclick=()=>{re=!re,pe()});const a=q.querySelector("#sh-det-prev");a&&(a.onclick=()=>{I>0&&(I--,C=null,re=!1,pe())});const o=q.querySelector("#sh-det-next");o&&(o.onclick=()=>{I<ue.length-1&&(I++,C=null,re=!1,pe())});const c=q.querySelector("#sh-det-advance");c&&(c.onclick=()=>{I++,C=null,re=!1,pe()})}pe(),qe.appendChild(q),h.appendChild(qe);const Fe=D("tab_principper");Fe.appendChild(mt()),h.appendChild(Fe),k.appendChild(S)}export{je as POLITENESS_EXPRESSIONS,yt as renderSamtaleHoeflighedView};
