import{h as nt,g as zt,J as Bt,K as f}from"./translations-bundle-D79NwlJG.js";import{e as Pt,g as At,b as it,O as W,r as It,c as le,a as Ot,s as Rt,d as ot}from"./ordstillingColorCodes-CcMFyIZi.js";const $t="sh_fundamentfelt_v1",at='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',Kt='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',Vt='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>',te={subj:"#22c55e",verb:"#ef4444",sted:"#eab308",tid:"#94a3b8",adv:"#0284c7",adj:"#f97316",clause:"#8b5cf6"};function be(_){return`<span class="ff-pos-dot" style="background:${_};" aria-hidden="true"></span>`}const De={foto:{label:"Foto-sætningen (fra Ordstilling)",introDa:"Du kender sætningen fra <strong>Ordstilling</strong>: <em>«En kvinde cykler på gaden om morgenen.»</em> Klik på et af de 4 spørgsmål for at sætte det på Plads 1!",tiles:[{key:"hvem",label:"En kvinde",qLabel:"Hvem?",gLabel:"Subjekt",color:te.subj,isVerb:!1,p1:"En kvinde",p2:"cykler",subjHop:null,rest:"på gaden om morgenen.",isError:!1,noteDa:"<strong>Normal start (Hvem? først):</strong> Personen (<em>En kvinde</em>) står på Plads 1, og handlingen (<em>cykler</em>) står fast på Plads 2.",noteEn:"Normal start (Who? first): “En kvinde” stands in Place 1, and the verb “cykler” stays on Place 2."},{key:"hvor",label:"på gaden",qLabel:"Hvor?",gLabel:"Sted",color:te.sted,isVerb:!1,p1:"På gaden",p2:"cykler",subjHop:"en kvinde",rest:"om morgenen.",isError:!1,noteDa:"<strong>Sted først (Hvor?):</strong> Kameraet starter på <em>På gaden</em>. Den røde brik (<em>cykler</em>) bliver på Plads 2, og <em>en kvinde</em> hopper om bagved!",noteEn:"Place first (“På gaden”): the verb “cykler” stays on Place 2 and “en kvinde” hops behind it."},{key:"hvornaar",label:"om morgenen",qLabel:"Hvornår?",gLabel:"Tid",color:te.tid,isVerb:!1,p1:"Om morgenen",p2:"cykler",subjHop:"en kvinde",rest:"på gaden.",isError:!1,noteDa:"<strong>Tid først (Hvornår?):</strong> Tidsrammen <em>Om morgenen</em> står på Plads 1. Verbet <em>cykler</em> bliver på Plads 2, og <em>en kvinde</em> hopper over på Plads 3.",noteEn:"Time first (“Om morgenen”): “cykler” stays anchored on Place 2 while “en kvinde” hops behind it."},{key:"handling",label:"cykler",qLabel:"Hvad laver?",gLabel:"Verbum",color:te.verb,isVerb:!0,p1:"(Tom!)",p2:"Cykler",subjHop:"en kvinde",rest:"på gaden om morgenen?",isError:!0,noteDa:"<strong>Stop!</strong> Den røde brik (<em>cykler</em>) er handlingen — den bor fast på Plads 2! Sætter du den først, bliver Plads 1 tom, og sætningen bliver et <strong>spørgsmål</strong>.",noteEn:"Hold on! The red action tile (“cykler”) stays on Place 2. Putting it first turns the sentence into a question!"}]},kaffe:{label:"Kaffe-sætningen",introDa:"Prøv også med <em>«Jeg drikker altid kaffe om morgenen.»</em> — her kan du endda sætte tingen (<strong>kaffe</strong>) eller hyppigheden (<strong>altid</strong>) på Plads 1!",tiles:[{key:"jeg",label:"Jeg",qLabel:"Hvem?",gLabel:"Subjekt",color:te.subj,isVerb:!1,p1:"Jeg",p2:"drikker",subjHop:null,rest:"altid kaffe om morgenen.",isError:!1,noteDa:"<strong>Normalt kamera:</strong> Vi starter med personen (<em>Jeg</em>), og den røde brik <em>drikker</em> sidder fast på Plads 2.",noteEn:"Normal camera angle: we start with “Jeg”, and “drikker” sits anchored on Place 2."},{key:"om_morgenen",label:"om morgenen",qLabel:"Hvornår?",gLabel:"Tid",color:te.tid,isVerb:!1,p1:"Om morgenen",p2:"drikker",subjHop:"jeg",rest:"altid kaffe.",isError:!1,noteDa:"<strong>Tid på Plads 1:</strong> Kameraet peger på tidspunktet <em>Om morgenen</em>. Verbet <em>drikker</em> bliver på Plads 2, og <em>jeg</em> hopper om bagved!",noteEn:"Time in Place 1 (“Om morgenen”). “drikker” stays on Place 2, and “jeg” hops behind it!"},{key:"kaffe",label:"kaffe",qLabel:"Hvad? (ting)",gLabel:"Objekt",color:te.subj,isVerb:!1,p1:"Kaffe",p2:"drikker",subjHop:"jeg",rest:"altid om morgenen.",isError:!1,noteDa:"<strong>Kontrast på Plads 1:</strong> God når du vil fremhæve netop kaffe (<em>«Kaffe drikker jeg altid — ikke te»</em>). Verbet bliver på Plads 2.",noteEn:"Contrast spotlight on “kaffe” (coffee, not tea). “jeg” hops behind “drikker”."},{key:"altid",label:"altid",qLabel:"Hvor tit?",gLabel:"Adverbium",color:te.adv,isVerb:!1,p1:"Altid",p2:"drikker",subjHop:"jeg",rest:"kaffe om morgenen.",isError:!1,noteDa:"<strong>Stærkt fokus på «altid»:</strong> Selv med et blåt adverbium på Plads 1 bliver den røde brik <em>drikker</em> urokkeligt på Plads 2.",noteEn:"Strong emphasis on “altid”. The verb “drikker” still stays locked on Place 2."},{key:"drikker",label:"drikker",qLabel:"Hvad laver?",gLabel:"Verbum",color:te.verb,isVerb:!0,p1:"(Tom!)",p2:"Drikker",subjHop:"jeg",rest:"altid kaffe om morgenen?",isError:!0,noteDa:"<strong>Stop!</strong> Den røde brik (<em>drikker</em>) bor på Plads 2! Sætter du den først, bliver sætningen til et <strong>spørgsmål</strong>: <em>«Drikker jeg altid kaffe om morgenen?»</em>",noteEn:"Hold on! “drikker” is the verb (Place 2). Putting it first turns the sentence into a question!"}]}},st={koekkenet:{label:"Køkkenet",tag:"Zoom ind · Helhed → Rum",isBad:!1,p1:"Køkkenet",p2:"er",subjHop:null,rest:"meget lyst.",box:{x:26,y:34,w:158,h:120,dotX:105,dotY:94},caption:"KAMERA: ZOOMER IND PÅ KØKKENET",noteDa:"Når vi har nævnt «en lille lejlighed», ved læseren, at den har et køkken. Derfor kan <em>Køkkenet</em> gå direkte ind på plads 1!",noteEn:"Because we already mentioned the apartment, “Køkkenet” (the kitchen) fits naturally on Place 1."},altanen:{label:"Altanen",tag:"Zoom ind + Subjekt-hop",isBad:!1,p1:"Altanen",p2:"bruger",subjHop:"vi",rest:"hver sommer.",box:{x:298,y:34,w:96,h:120,dotX:346,dotY:94},caption:"KAMERA: ZOOMER IND PÅ ALTANEN",noteDa:"Her sætter vi <em>Altanen</em> på plads 1 som objekt. Læg mærke til den gyldne regel: verbet <em>bruger</em> bliver på plads 2, og <em>vi</em> hopper om bagved!",noteEn:"“Altanen” moves to Place 1 as the target — so “vi” hops behind the verb “bruger”!"},vinduet:{label:"Vinduet",tag:"Zoom ind · Helhed → Del",isBad:!1,p1:"Vinduet",p2:"vender",subjHop:null,rest:"ud mod gården.",box:{x:192,y:26,w:98,h:28,dotX:241,dotY:40},caption:"KAMERA: ZOOMER IND PÅ VINDUET",noteDa:"Kameraet drejer direkte op på <em>Vinduet</em> i stuen — helt naturligt uden at gentage ordet «lejlighed».",noteEn:"The camera pans smoothly to “Vinduet” (the window) without repeating “lejlighed”."},doeren:{label:"Døren",tag:"Zoom ind · Helhed → Del",isBad:!1,p1:"Døren",p2:"er",subjHop:null,rest:"malet mørkeblå.",box:{x:196,y:146,w:74,h:28,dotX:233,dotY:160},caption:"KAMERA: ZOOMER IND PÅ DØREN",noteDa:"En lejlighed har en dør — så <em>Døren</em> står trygt på plads 1, og farven får fokus til sidst.",noteEn:"An apartment has a door, so “Døren” works smoothly on Place 1."},den:{label:"Hele lejligheden (Den)",tag:"Direkte stafet",isBad:!1,p1:"Den",p2:"ligger",subjHop:null,rest:"på anden sal.",box:{x:18,y:26,w:384,h:148,dotX:210,dotY:100},caption:"KAMERA: HOLDER FAST I HELE LEJLIGHEDEN",noteDa:"Det lille ord <em>Den</em> på plads 1 griber hele lejligheden fra sætning 1 og binder de to sætninger tæt sammen.",noteEn:"“Den” on Place 1 grabs the whole apartment from Sentence 1."}},Ae=[{titleQ:"1. Hvem? (Standard)",titleG:"1. Subjekt (Standard)",color:te.subj,shortEx:"Jeg bor i Aarhus.",p1:"Jeg",p2:"bor",subj:null,rest:"i Aarhus.",noteDa:"Den mest normale start: den person, der gør noget, står på Plads 1.",noteEn:"The most common start: who does the action stands in Place 1."},{titleQ:"2. Hvornår eller hvor? (Scenen)",titleG:"2. Tid eller sted (Adverbial)",color:te.tid,shortEx:"Om morgenen drikker jeg kaffe.",p1:"Om morgenen",p2:"drikker",subj:"jeg",rest:"kaffe.",noteDa:"Sætter tid eller sted først som en filmscene. Handlingen bliver på Plads 2, og personen hopper om bagved.",noteEn:"Sets time or place first. Subject hops behind the verb on Place 2."},{titleQ:"3. Hvad? (Tingen / Stafet)",titleG:"3. Objekt (Fokus eller stafet)",color:te.subj,shortEx:"Den film har jeg set.",p1:"Den film",p2:"har",subj:"jeg",rest:"set.",noteDa:"Sætter selve tingen på Plads 1 — både til at gribe stafetten og til at skabe kontrast (<em>«Regnen kan jeg ikke lide»</em>).",noteEn:"Puts the target thing in Place 1 to connect or contrast."},{titleQ:"4. Hvornår / Hvis…? (Lille sætning)",titleG:"4. Hel ledsætning",color:te.clause,shortEx:"Når det regner, tager jeg bussen.",p1:"Når det regner,",p2:"tager",subj:"jeg",rest:"bussen.",noteDa:"Hele den lille lilla brik tæller som én brik på Plads 1! Derfor kommer handlingen <em>tager</em> lige efter kommaet.",noteEn:"A whole mini-clause counts as Place 1, so the verb comes right after the comma."},{titleQ:"5. Hvordan / Hvad vil han?",titleG:"5. Adjektiv eller infinitiv",color:te.adj,shortEx:"Svømme vil han gerne. / Svært er det ikke.",p1:"Svømme",p2:"vil",subj:"han",rest:"gerne.",noteDa:"Du kan sætte en beskrivelse (<em>Svært</em>) eller en handling (<em>Svømme</em>) på Plads 1 for skarp kontrast.",noteEn:"Put an adjective (“Svært”) or infinitive (“Svømme”) in Place 1 for punchy contrast."},{titleQ:"6. Liften (Naturligt talesprog)",titleG:"6. Sætningsknude («Liften»)",color:te.subj,shortEx:"Det tror jeg ikke, han gør.",p1:"Det",p2:"tror",subj:"jeg",rest:"ikke, han gør.",noteDa:"I stedet for <em>«Jeg tror ikke, han gør det»</em> løfter danskere ofte <em>Det</em> helt op på Plads 1 — super naturligt hverdagssprog!",noteEn:"Very natural spoken Danish: lift “Det” from the end all the way to Place 1."}],ke=[{situationDa:"1. Tid i fokus: Du vil fremhæve, HVORNÅR du drikker kaffe.",situationEn:"1. Time in focus: Highlight WHEN you drink coffee.",afterBlank:"drikker jeg kaffe.",options:["Om morgenen","Jeg","Drikker"],correct:"Om morgenen",fbDa:"Ja! «Om morgenen drikker jeg kaffe.» Tiden står på plads 1, og «drikker» bliver på plads 2.",fbEn:"Yes! Time goes in Place 1, and “drikker” stays anchored on Place 2."},{situationDa:"2. Grib stafetten: «Jeg har købt en ny cykel. ___ er blå.»",situationEn:"2. Grab the baton: “Jeg har købt en ny cykel. ___ er blå.”",afterBlank:"er blå.",options:["Den","Nok","Blå"],correct:"Den",fbDa:"Lige i øjet! «Den» griber «en ny cykel» fra sætning 1, så teksten flyder.",fbEn:"Spot on! “Den” grabs “en ny cykel” from Sentence 1."},{situationDa:"3. Zoom ind: «Vi bor i en lille lejlighed. ___ er meget lyst.»",situationEn:"3. Zoom in: “Vi bor i en lille lejlighed. ___ er meget lyst.”",afterBlank:"er meget lyst.",options:["Køkkenet","Lejlighed","Er"],correct:"Køkkenet",fbDa:"Flot zoom! Fra lejligheden som helhed zoomer du direkte ind på «Køkkenet» på plads 1.",fbEn:"Nice zoom into “Køkkenet” (the kitchen) on Place 1."},{situationDa:"4. Kontrast: Du kan ikke lide kaffe, men du kan godt lide te.",situationEn:"4. Contrast: You dislike coffee, but you like tea.",afterBlank:"kan jeg ikke lide, men te er godt.",options:["Kaffe","Jeg","Ikke"],correct:"Kaffe",fbDa:"God kontrast! Når «Kaffe» står på plads 1, kommer der tydeligt fokus på kaffe modsat te.",fbEn:"Great contrast! Putting “Kaffe” in Place 1 highlights coffee vs. tea."},{situationDa:"5. Vejr-betingelse: Fortæl, hvad du gør på regnvejrsdage.",situationEn:"5. Weather condition: Show what you do on rainy days.",afterBlank:", tager jeg bussen til arbejde.",options:["Når det regner","Tager","Vel"],correct:"Når det regner",fbDa:"Rigtigt! «Når det regner» fylder hele plads 1, så verbet «tager» kommer lige efter kommaet.",fbEn:"Correct! The whole clause fills Place 1, so “tager” comes right after the comma."},{situationDa:"6. Liften: En ven spørger, om Peter kommer. Svar naturligt:",situationEn:"6. The Lift: A friend asks if Peter is coming. Reply naturally:",afterBlank:"tror jeg ikke, han gør.",options:["Det","Tror","Jo"],correct:"Det",fbDa:"Naturligt dansk! Du løftede «Det» helt frem på plads 1, mens «tror» blev på plads 2.",fbEn:"Natural Danish! You lifted “Det” to Place 1 while “tror” stayed on Place 2."},{situationDa:"7. Find fejlen! Hvilken sætning er FORKERT som almindelig sætning?",situationEn:"7. Spot the forbidden Place 1! Which statement is WRONG?",afterBlank:"",options:["I morgen arbejder jeg hjemme.","Her bor min bror.","Jo arbejder jeg hjemme."],correct:"Jo arbejder jeg hjemme.",fbDa:"Godt set! Små samtaleord som «jo», «vel» og «nok» må ikke stå alene på plads 1.",fbEn:"Good catch! Small conversation words like “jo”, “vel”, and “nok” cannot stand alone in Place 1."}];function Ft(){try{const _=localStorage.getItem($t);if(_)return JSON.parse(_)}catch{}return{}}function Jt(_){try{localStorage.setItem($t,JSON.stringify(_))}catch{}}function Gt(_,D={}){const{onGoToInformationsflow:i,navigateFn:H}=D;if(_.innerHTML="",!document.getElementById("ff-workshop-styles")){const k=document.createElement("style");k.id="ff-workshop-styles",k.textContent=`
            .ff-root {
                max-width: 920px;
                margin: 0 auto;
                display: flex;
                flex-direction: column;
                gap: 1.5rem;
                color: #e2e8f0;
                font-family: 'Outfit', system-ui, -apple-system, sans-serif;
            }
            .ff-card {
                background: #151a21;
                border: 1px solid rgba(203, 213, 225, 0.13);
                border-radius: 16px;
                padding: 1.45rem 1.6rem;
            }
            .ff-kicker {
                font-size: 0.72rem;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.07em;
                color: #7ec4ce;
                margin-bottom: 0.3rem;
            }
            .ff-h2 {
                margin: 0 0 0.45rem;
                font-size: 1.36rem;
                font-weight: 700;
                color: #f8fafc;
                line-height: 1.24;
            }
            .ff-p {
                margin: 0;
                font-size: 0.95rem;
                color: #cbd5e1;
                line-height: 1.6;
                max-width: 68ch;
            }
            .ff-top-bar {
                display: flex;
                justify-content: space-between;
                align-items: flex-start;
                flex-wrap: wrap;
                gap: 0.8rem;
            }
            .ff-btn-row {
                display: flex;
                flex-wrap: wrap;
                gap: 0.5rem;
                align-items: center;
                margin-top: 0.85rem;
            }
            .ff-pill {
                display: inline-flex;
                align-items: center;
                gap: 0.38rem;
                background: #1a212b;
                color: #94a3b8;
                border: 1px solid rgba(203, 213, 225, 0.14);
                border-radius: 999px;
                padding: 0.44rem 0.92rem;
                font-size: 0.83rem;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.16s ease;
            }
            .ff-pill:hover { color: #f8fafc; border-color: rgba(203, 213, 225, 0.32); }
            .ff-pill.active { background: #e2e8f0; color: #0f172a; border-color: #e2e8f0; }
            .ff-pill.is-verb-pill { border-color: rgba(217, 165, 76, 0.45); color: #fef3c7; }
            .ff-stage {
                margin-top: 1rem;
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.13);
                border-radius: 14px;
                padding: 0.95rem 1rem 1.05rem;
            }
            .ff-grid {
                display: grid;
                grid-template-columns: repeat(4, minmax(0, 1fr));
                gap: 0.65rem;
                margin-top: 0.35rem;
            }
            @media (max-width: 720px) {
                .ff-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
            }
            .ff-slot {
                background: #151a21;
                border: 1px solid rgba(203, 213, 225, 0.14);
                border-radius: 12px;
                padding: 0.78rem 0.85rem;
                display: flex;
                flex-direction: column;
                gap: 0.32rem;
            }
            .ff-slot.is-p1 { border-color: #4c9ba6; background: rgba(43, 110, 120, 0.18); }
            .ff-slot.is-p1-err { border-color: #d96b6b; background: rgba(217, 107, 107, 0.14); }
            .ff-slot.is-v2 { border-color: #d9a54c; background: rgba(217, 165, 76, 0.13); }
            .ff-slot.is-hop { border-color: #5eead4; background: rgba(45, 212, 191, 0.1); }
            .ff-slot-num {
                font-size: 0.68rem;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.05em;
                color: #94a3b8;
            }
            .ff-slot-word {
                font-size: 1.04rem;
                font-weight: 700;
                color: #f8fafc;
            }
            .ff-slot-word.is-empty {
                font-weight: 400;
                font-style: italic;
                color: #64748b;
                font-size: 0.86rem;
            }
            .ff-note {
                margin-top: 0.95rem;
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.12);
                border-left: 3px solid #2b6e78;
                border-radius: 10px;
                padding: 0.85rem 1rem;
                font-size: 0.9rem;
                color: #cbd5e1;
                line-height: 1.55;
            }
            .ff-note.is-bad { border-left-color: #d96b6b; background: rgba(217, 107, 107, 0.08); }
            .ff-note.is-ok { border-left-color: #4c9ba6; background: rgba(43, 110, 120, 0.12); }
            /* Apartment clickable SVG grid */
            .ff-apt-grid {
                display: grid;
                grid-template-columns: minmax(0, 1.18fr) minmax(0, 1fr);
                gap: 1.1rem;
                align-items: center;
                margin-top: 1rem;
            }
            @media (max-width: 720px) {
                .ff-apt-grid { grid-template-columns: 1fr; }
            }
            .ff-svg-box {
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.13);
                border-radius: 14px;
                padding: 0.75rem;
            }
            .ff-svg-part { cursor: pointer; transition: opacity 0.18s ease; }
            .ff-svg-part:hover { opacity: 0.88; }
            /* 6 Building blocks */
            .ff-blocks-grid {
                display: grid;
                grid-template-columns: repeat(3, minmax(0, 1fr));
                gap: 0.65rem;
                margin-top: 0.95rem;
            }
            @media (max-width: 780px) {
                .ff-blocks-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
            }
            @media (max-width: 520px) {
                .ff-blocks-grid { grid-template-columns: 1fr; }
            }
            .ff-block-btn {
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.14);
                border-radius: 12px;
                padding: 0.8rem 0.9rem;
                text-align: left;
                color: #e2e8f0;
                cursor: pointer;
                display: flex;
                flex-direction: column;
                gap: 0.3rem;
                transition: border-color 0.16s ease, background 0.16s ease;
            }
            .ff-block-btn:hover { border-color: rgba(203, 213, 225, 0.35); background: #1a212b; }
            .ff-block-btn.active { border-color: #4c9ba6; background: rgba(43, 110, 120, 0.2); }
            /* Warning box */
            .ff-warn-box {
                margin-top: 1.15rem;
                background: rgba(217, 107, 107, 0.08);
                border: 1px solid rgba(217, 107, 107, 0.35);
                border-radius: 14px;
                padding: 1.1rem 1.2rem;
            }
            .ff-warn-grid {
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 0.75rem;
                margin-top: 0.75rem;
            }
            @media (max-width: 640px) {
                .ff-warn-grid { grid-template-columns: 1fr; }
            }
            .ff-warn-item {
                background: #101419;
                border: 1px solid rgba(217, 107, 107, 0.22);
                border-radius: 10px;
                padding: 0.85rem 0.95rem;
            }
            /* Quiz */
            .ff-progress-track {
                height: 8px;
                border-radius: 999px;
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.14);
                overflow: hidden;
                margin: 0.65rem 0 1rem;
            }
            .ff-progress-fill { height: 100%; background: #2b6e78; transition: width 0.25s ease; }
            .ff-quiz-box {
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.13);
                border-radius: 12px;
                padding: 1rem 1.15rem;
            }
            .ff-quiz-blank {
                display: inline-block;
                padding: 0.12rem 0.65rem;
                border-radius: 8px;
                background: rgba(43, 110, 120, 0.28);
                border: 1px solid #4c9ba6;
                color: #e0f7fa;
                font-weight: 700;
            }
            .ff-opt-btn {
                background: #1a212b;
                color: #e2e8f0;
                border: 1px solid rgba(203, 213, 225, 0.18);
                border-radius: 10px;
                padding: 0.6rem 1rem;
                font-size: 0.94rem;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.15s ease;
            }
            .ff-opt-btn:hover { border-color: rgba(203, 213, 225, 0.4); }
            .ff-opt-btn.is-correct { background: rgba(43, 110, 120, 0.28); border-color: #4c9ba6; color: #f8fafc; }
            .ff-opt-btn.is-wrong { background: rgba(217, 107, 107, 0.16); border-color: #d96b6b; color: #fecaca; }
            .ff-primary-btn {
                display: inline-flex;
                align-items: center;
                gap: 0.45rem;
                background: #2b6e78;
                color: #f8fafc;
                border: 1px solid #3d8b96;
                border-radius: 10px;
                padding: 0.56rem 1.08rem;
                font-size: 0.88rem;
                font-weight: 700;
                cursor: pointer;
            }
            .ff-primary-btn:hover { background: #35838f; }
            .ff-primary-btn:disabled { opacity: 0.45; cursor: not-allowed; }
            .ff-secondary-btn {
                display: inline-flex;
                align-items: center;
                gap: 0.45rem;
                background: rgba(43, 110, 120, 0.16);
                color: #7ec4ce;
                border: 1px solid rgba(126, 196, 206, 0.3);
                border-radius: 10px;
                padding: 0.52rem 0.95rem;
                font-size: 0.84rem;
                font-weight: 600;
                cursor: pointer;
            }
            .ff-secondary-btn:hover { background: rgba(43, 110, 120, 0.3); color: #f8fafc; }
            .ff-hl-p1 {
                background: rgba(43, 110, 120, 0.28);
                border: 1px solid #4c9ba6;
                color: #e0f7fa;
                padding: 0.08rem 0.45rem;
                border-radius: 6px;
                font-weight: 700;
            }
            .ff-hl-v2 {
                background: rgba(217, 165, 76, 0.2);
                border: 1px solid #d9a54c;
                color: #fef3c7;
                padding: 0.08rem 0.45rem;
                border-radius: 6px;
                font-weight: 700;
            }
            .ff-hl-hop {
                background: rgba(45, 212, 191, 0.16);
                border: 1px solid #5eead4;
                color: #ccfbf1;
                padding: 0.08rem 0.45rem;
                border-radius: 6px;
                font-weight: 700;
            }
            .ff-pos-dot {
                width: 8px;
                height: 8px;
                border-radius: 50%;
                display: inline-block;
                flex-shrink: 0;
            }
            .ff-legend-strip {
                display: flex;
                flex-wrap: wrap;
                gap: 0.75rem;
                margin-top: 0.85rem;
                padding: 0.55rem 0.85rem;
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.11);
                border-radius: 10px;
                font-size: 0.78rem;
                color: #cbd5e1;
            }
            .ff-legend-item {
                display: inline-flex;
                align-items: center;
                gap: 0.35rem;
            }
        `,document.head.appendChild(k)}const x=Ft(),e={showEn:!!x.showEn,showGrammarTerms:!!x.showGrammarTerms,cameraScene:x.cameraScene||"foto",cameraKey:x.cameraKey||"hvem",aptPart:x.aptPart||"koekkenet",blockIdx:x.blockIdx??0,quizIdx:x.quizIdx??0,quizAnswers:x.quizAnswers||{}};function $(){Jt(e)}function p({p1:k,p1Label:T,p1Color:t,p2:a,subjHop:m,rest:l,isError:n=!1}){const d=e.showGrammarTerms;return`
            <div class="ff-stage">
                <svg viewBox="0 0 800 66" width="100%" style="display:block;max-height:66px;" aria-hidden="true">
                    ${m&&!n?`<path d="M 110 52 Q 300 4 490 50" fill="none" stroke="#22c55e" stroke-width="2" stroke-dasharray="5 4"/>
               <polygon points="496,53 484,48 489,40" fill="#22c55e"/>
               <text x="300" y="16" text-anchor="middle" fill="#86efac" font-size="10" font-weight="700" letter-spacing="0.05em">${d?"SUBJEKTET HOPPER OM BAG VERBET":"«HVEM?» HOPPER OM BAG HANDLINGEN"}</text>`:""}
                    <rect x="24" y="28" width="152" height="24" rx="12" fill="${n?"rgba(217,107,107,0.22)":"rgba(43,110,120,0.28)"}" stroke="${n?"#d96b6b":"#4c9ba6"}" stroke-width="1.5"/>
                    <text x="100" y="44" text-anchor="middle" fill="${n?"#fecaca":"#e0f7fa"}" font-size="10" font-weight="700" letter-spacing="0.06em">${n?"PLADS 1 · TOM!":d?"PLADS 1 · FUNDAMENT":"PLADS 1 · KAMERA"}</text>
                    <rect x="232" y="28" width="136" height="24" rx="12" fill="rgba(239,68,68,0.16)" stroke="#ef4444" stroke-width="1.5"/>
                    <text x="300" y="44" text-anchor="middle" fill="#fecaca" font-size="10" font-weight="700" letter-spacing="0.06em">${d?"PLADS 2 · VERBUM":"PLADS 2 · HANDLING"}</text>
                </svg>
                <div class="ff-grid">
                    <div class="ff-slot ${n?"is-p1-err":"is-p1"}">
                        <span class="ff-slot-num" style="display:inline-flex;align-items:center;gap:5px;">${t?be(t):""}${T||"1 · Plads 1"}</span>
                        <span class="ff-slot-word">${k}</span>
                    </div>
                    <div class="ff-slot is-v2">
                        <span class="ff-slot-num" style="display:inline-flex;align-items:center;gap:5px;">${be(te.verb)}${d?"2 · Verbum (fast V2)":"2 · Hvad laver? (altid her)"}</span>
                        <span class="ff-slot-word">${a}</span>
                    </div>
                    <div class="ff-slot ${m?"is-hop":""}">
                        <span class="ff-slot-num" style="display:inline-flex;align-items:center;gap:5px;">${be(te.subj)}${m?d?"3 · Subjektet hopper!":"3 · Hvem? (hopper!)":d?"3 · Subjekt":"3 · Hvem?"}</span>
                        <span class="ff-slot-word ${m?"":"is-empty"}">${m||"(står på plads 1)"}</span>
                    </div>
                    <div class="ff-slot">
                        <span class="ff-slot-num">4 · Resten af billedet</span>
                        <span class="ff-slot-word">${l}</span>
                    </div>
                </div>
            </div>
        `}function z(){_.innerHTML="";const k=document.createElement("div");k.className="ff-root";const T=document.createElement("section");T.className="ff-card";const t=document.createElement("div");t.className="ff-top-bar";const a=e.showGrammarTerms;t.innerHTML=`
            <div>
                <div class="ff-kicker">${a?"1 · Sådan starter du (Fundamentfeltet · Plads 1)":"1 · Sådan starter du (Sætningens 4 spørgsmål)"}</div>
                <h2 class="ff-h2">Bygger videre på Foto-metaforen fra Ordstilling</h2>
                <p class="ff-p">
                    I <strong>Ordstilling</strong> lærte du de 4 spørgsmål i et billede (<strong>Hvem · Hvad laver · Hvor · Hvornår</strong>). Nu vælger du selv, hvilket spørgsmål du vil starte med på <strong>Plads 1</strong> — mens den <strong>røde handling</strong> altid står fast på <strong>Plads 2</strong>!
                </p>
            </div>
        `;const m=document.createElement("div");m.style.cssText="display:flex;flex-wrap:wrap;gap:0.45rem;";const l=document.createElement("button");l.type="button",l.className=`ff-pill ${e.showGrammarTerms?"active":""}`,l.textContent=e.showGrammarTerms?"Grammatikord: Til":"Grammatikord: Fra",l.onclick=()=>{e.showGrammarTerms=!e.showGrammarTerms,$(),z()};const n=document.createElement("button");n.type="button",n.className=`ff-pill ${e.showEn?"active":""}`,n.textContent=e.showEn?"Støtte (EN): Til":"Kun dansk",n.onclick=()=>{e.showEn=!e.showEn,$(),z()},m.appendChild(l),m.appendChild(n),t.appendChild(m),T.appendChild(t);const d=document.createElement("div");d.className="ff-legend-strip",d.innerHTML=`
            <span class="ff-legend-item">${be(te.subj)} ${a?"Subjekt / Objekt":"Hvem? / Hvad?"}</span>
            <span class="ff-legend-item">${be(te.verb)} ${a?"Verbum (altid Plads 2)":"Hvad laver? (altid Plads 2)"}</span>
            <span class="ff-legend-item">${be(te.sted)} ${a?"Sted (Præposition)":"Hvor?"}</span>
            <span class="ff-legend-item">${be(te.tid)} ${a?"Tid (Tidsadverbium)":"Hvornår?"}</span>
            <span class="ff-legend-item">${be(te.clause)} ${a?"Ledsætning":"Når / Hvis…"}</span>
        `,T.appendChild(d);const j=document.createElement("div");j.className="ff-btn-row",[["ff-sec-1","01 · Kamera-vælgeren"],["ff-sec-2","02 · Lejlighedskameraet"],["ff-sec-3","03 · 6 byggeklodser & fejlfælder"],["ff-sec-4","04 · Mini-quiz (7)"]].forEach(([c,h])=>{const r=document.createElement("button");r.type="button",r.className="ff-pill",r.textContent=h,r.onclick=()=>{const C=k.querySelector("#"+c);C&&C.scrollIntoView({behavior:"smooth",block:"start"})},j.appendChild(r)}),T.appendChild(j),k.appendChild(T),k.appendChild(N()),k.appendChild(V()),k.appendChild(X()),k.appendChild(I());const b=document.createElement("section");b.className="ff-card",b.style.cssText="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.85rem;",b.innerHTML=`
            <div>
                <div class="ff-kicker" style="margin:0;">Næste skridt i Skriveteknik</div>
                <strong style="color:#f8fafc;font-size:1rem;">Nu mestrer du Plads 1 — se hvordan du binder to sætninger sammen i 2. Informationsflow!</strong>
            </div>
        `;const g=document.createElement("div");if(g.style.cssText="display:flex;flex-wrap:wrap;gap:0.55rem;",typeof H=="function"){const c=document.createElement("button");c.type="button",c.className="ff-secondary-btn",c.innerHTML=`<span>Træn mere i Ordstilling</span>${at}`,c.onclick=()=>H("ordstilling_intro",{subPath:"part1"}),g.appendChild(c)}if(typeof i=="function"){const c=document.createElement("button");c.type="button",c.className="ff-primary-btn",c.innerHTML=`<span>2. Informationsflow</span>${at}`,c.onclick=()=>i(),g.appendChild(c)}b.appendChild(g),k.appendChild(b),_.appendChild(k)}function N(){const k=document.createElement("section");k.className="ff-card",k.id="ff-sec-1";const T=De[e.cameraScene]||De.foto,t=T.tiles.find(g=>g.key===e.cameraKey)||T.tiles[0],a=e.showGrammarTerms,m=document.createElement("div");m.style.cssText="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:0.75rem;",m.innerHTML=`
            <div>
                <div class="ff-kicker">01 · Interaktivt lab · Kamera-vælgeren</div>
                <h2 class="ff-h2" style="margin:0;">Klik på en brik for at pege kameraet på Plads 1</h2>
            </div>
        `;const l=document.createElement("div");l.style.cssText="display:inline-flex;gap:0.35rem;",Object.keys(De).forEach(g=>{const c=document.createElement("button");c.type="button",c.className=`ff-pill ${e.cameraScene===g?"active":""}`,c.textContent=De[g].label,c.onclick=()=>{e.cameraScene=g,e.cameraKey=De[g].tiles[0].key,$(),z()},l.appendChild(c)}),m.appendChild(l),k.appendChild(m);const n=document.createElement("p");n.className="ff-p",n.style.marginTop="0.5rem",n.innerHTML=T.introDa,k.appendChild(n);const d=document.createElement("div");d.className="ff-btn-row",T.tiles.forEach(g=>{const c=document.createElement("button");c.type="button",c.className=`ff-pill ${t.key===g.key?"active":""} ${g.isVerb?"is-verb-pill":""}`;const h=a?g.gLabel:g.qLabel;c.innerHTML=`${be(g.color)}<span>${g.label}</span><span style="opacity:0.7;font-size:0.74rem;">(${h})</span>`,c.onclick=()=>{e.cameraKey=g.key,$(),z()},d.appendChild(c)}),k.appendChild(d);const j=document.createElement("div");j.innerHTML=p({p1:t.p1,p1Label:`1 · ${a?t.gLabel:t.qLabel}`,p1Color:t.color,p2:t.p2,subjHop:t.subjHop,rest:t.rest,isError:t.isError}),k.appendChild(j);const b=document.createElement("div");return b.className=`ff-note ${t.isError?"is-bad":"is-ok"}`,b.innerHTML=`${t.noteDa}${e.showEn?`<div style="margin-top:0.35rem;color:#94a3b8;font-size:0.84rem;">${t.noteEn}</div>`:""}`,k.appendChild(b),k}function V(){const k=document.createElement("section");k.className="ff-card",k.id="ff-sec-2";const T=st[e.aptPart]||st.koekkenet;k.innerHTML=`
            <div class="ff-kicker">02 · Klikbar scene · Lejlighedskameraet</div>
            <h2 class="ff-h2">Sætning 1: «Vi bor i <span class="ff-hl-p1">en lille lejlighed</span>.»</h2>
            <p class="ff-p">Klik direkte på et rum eller en del i tegningen — og se, hvordan du kan zoome direkte ind på delen på <strong>Plads 1</strong> (og læg mærke til, hvornår subjektet hopper!).</p>
        `;const t=document.createElement("div");t.className="ff-btn-row";const a=document.createElement("button");a.type="button",a.className=`ff-pill ${e.aptPart==="den"?"active":""}`,a.textContent="Hele lejligheden (Den)",a.onclick=()=>{e.aptPart="den",$(),z()},t.appendChild(a),k.appendChild(t);const m=document.createElement("div");m.className="ff-apt-grid";const l=document.createElement("div");l.className="ff-svg-box",l.innerHTML=`
            <svg viewBox="0 0 420 195" width="100%" role="img" aria-label="Klikbar plantegning af en lille lejlighed: køkkenet, vinduet, altanen, døren">
                <!-- Ydervægge -->
                <rect x="20" y="30" width="380" height="140" rx="6" fill="#151a21" stroke="rgba(203,213,225,0.28)" stroke-width="2.5"/>
                <!-- Indervæg mellem køkken og stue -->
                <line x1="186" y1="30" x2="186" y2="122" stroke="rgba(203,213,225,0.25)" stroke-width="2.5"/>
                <!-- Skillevæg mod altan -->
                <line x1="296" y1="30" x2="296" y2="170" stroke="rgba(203,213,225,0.25)" stroke-width="2.5" stroke-dasharray="6 4"/>

                <!-- KØKKENET (klikbar) -->
                <g class="ff-svg-part" data-apt="koekkenet" opacity="${e.aptPart==="koekkenet"||e.aptPart==="den"?"1":"0.45"}">
                    <rect x="26" y="36" width="154" height="128" rx="4" fill="rgba(43,110,120,0.16)" stroke="#4c9ba6" stroke-width="1.5"/>
                    <!-- Køkkenbord + vask -->
                    <rect x="36" y="46" width="110" height="24" rx="3" fill="#1a212b" stroke="#7ec4ce" stroke-width="1.5"/>
                    <circle cx="62" cy="58" r="6" fill="none" stroke="#7ec4ce" stroke-width="1.5"/>
                    <rect x="92" y="51" width="18" height="14" rx="2" fill="none" stroke="#7ec4ce" stroke-width="1.5"/>
                    <!-- Spisebord -->
                    <rect x="58" y="106" width="64" height="36" rx="4" fill="#1a212b" stroke="#7ec4ce" stroke-width="1.5"/>
                    <text x="103" y="94" text-anchor="middle" fill="#e0f7fa" font-size="11.5" font-weight="700" letter-spacing="0.06em">KØKKENET</text>
                </g>

                <!-- VINDUET (klikbar) -->
                <g class="ff-svg-part" data-apt="vinduet" opacity="${e.aptPart==="vinduet"||e.aptPart==="den"?"1":"0.45"}">
                    <rect x="198" y="25" width="86" height="12" rx="3" fill="#d9a54c" stroke="#fef3c7" stroke-width="1.5"/>
                    <line x1="241" y1="25" x2="241" y2="37" stroke="#101419" stroke-width="2"/>
                    <text x="241" y="54" text-anchor="middle" fill="#fef3c7" font-size="11" font-weight="700" letter-spacing="0.06em">VINDUET</text>
                </g>

                <!-- STUE-LABEL (passiv kontekst) -->
                <text x="241" y="104" text-anchor="middle" fill="#64748b" font-size="10.5" font-weight="600" letter-spacing="0.06em">STUE</text>

                <!-- DØREN (klikbar) -->
                <g class="ff-svg-part" data-apt="doeren" opacity="${e.aptPart==="doeren"||e.aptPart==="den"?"1":"0.45"}">
                    <rect x="206" y="164" width="56" height="10" rx="2" fill="#4c9ba6" stroke="#e0f7fa" stroke-width="1.5"/>
                    <path d="M 206 164 A 40 40 0 0 1 246 132" fill="none" stroke="#7ec4ce" stroke-width="1.5" stroke-dasharray="3 3"/>
                    <text x="234" y="156" text-anchor="middle" fill="#e0f7fa" font-size="10.5" font-weight="700" letter-spacing="0.06em">DØREN</text>
                </g>

                <!-- ALTANEN (klikbar) -->
                <g class="ff-svg-part" data-apt="altanen" opacity="${e.aptPart==="altanen"||e.aptPart==="den"?"1":"0.45"}">
                    <rect x="302" y="36" width="92" height="128" rx="4" fill="rgba(217,165,76,0.12)" stroke="#d9a54c" stroke-width="1.5"/>
                    <!-- Lille altanbord + 2 stole -->
                    <circle cx="348" cy="116" r="14" fill="#1a212b" stroke="#d9a54c" stroke-width="1.5"/>
                    <circle cx="348" cy="88" r="7" fill="none" stroke="#d9a54c" stroke-width="1.5"/>
                    <circle cx="348" cy="144" r="7" fill="none" stroke="#d9a54c" stroke-width="1.5"/>
                    <text x="348" y="64" text-anchor="middle" fill="#fef3c7" font-size="11.5" font-weight="700" letter-spacing="0.06em">ALTANEN</text>
                </g>

                <!-- Bevægelig kameralinse-ramme -->
                <rect x="${T.box.x}" y="${T.box.y}" width="${T.box.w}" height="${T.box.h}" rx="6" fill="none" stroke="#d9a54c" stroke-width="2.2" stroke-dasharray="6 4"/>
                <circle cx="${T.box.dotX}" cy="${T.box.dotY}" r="4.5" fill="#d9a54c"/>
                <text x="16" y="16" fill="#94a3b8" font-size="10" font-weight="700" letter-spacing="0.06em">${T.caption}</text>
            </svg>
        `,l.querySelectorAll("[data-apt]").forEach(j=>{j.onclick=()=>{e.aptPart=j.dataset.apt,$(),z()}});const n=document.createElement("div"),d=T.subjHop?` <span class="ff-hl-hop">${T.subjHop}</span>`:"";return n.innerHTML=`
            <div class="ff-kicker">${T.tag}</div>
            <div style="font-size:1.22rem;font-weight:700;color:#f8fafc;line-height:1.5;margin:0.4rem 0 0.75rem;">
                <span class="ff-hl-p1">${T.p1}</span> <span class="ff-hl-v2">${T.p2}</span>${d} ${T.rest}
            </div>
            <div class="ff-note is-ok" style="margin-top:0;">
                ${T.noteDa}
                ${e.showEn?`<div style="margin-top:0.35rem;color:#94a3b8;font-size:0.84rem;">${T.noteEn}</div>`:""}
            </div>
        `,m.appendChild(l),m.appendChild(n),k.appendChild(m),k}function X(){const k=document.createElement("section");k.className="ff-card",k.id="ff-sec-3";const T=Ae[e.blockIdx]||Ae[0];k.innerHTML=`
            <div class="ff-kicker">03 · Hvad passer på Plads 1?</div>
            <h2 class="ff-h2">Seks hverdags-byggeklodser — og to ting der er forbudt</h2>
            <p class="ff-p">Klik på en byggeklods for at se den i 4-pladsers diagrammet med det samme.</p>
        `;const t=e.showGrammarTerms,a=document.createElement("div");a.className="ff-blocks-grid",Ae.forEach((d,j)=>{const b=document.createElement("button");b.type="button",b.className=`ff-block-btn ${e.blockIdx===j?"active":""}`;const g=t?d.titleG:d.titleQ;b.innerHTML=`
                <span class="ff-kicker" style="margin:0;display:inline-flex;align-items:center;gap:6px;">${be(d.color)}${g}</span>
                <strong style="font-size:0.93rem;color:#f8fafc;">${d.shortEx}</strong>
            `,b.onclick=()=>{e.blockIdx=j,$(),z()},a.appendChild(b)}),k.appendChild(a);const m=document.createElement("div");m.innerHTML=p({p1:T.p1,p1Label:t?T.titleG:T.titleQ,p1Color:T.color,p2:T.p2,subjHop:T.subj,rest:T.rest,isError:!1}),k.appendChild(m);const l=document.createElement("div");l.className="ff-note",l.innerHTML=`${T.noteDa}${e.showEn?`<div style="margin-top:0.35rem;color:#94a3b8;font-size:0.84rem;">${T.noteEn}</div>`:""}`,k.appendChild(l);const n=document.createElement("div");return n.className="ff-warn-box",n.innerHTML=`
            <div style="display:flex;align-items:center;gap:0.5rem;color:#fecaca;font-weight:700;font-size:1rem;">
                ${Kt}<span>Hvad må IKKE stå på Plads 1 i en almindelig sætning?</span>
            </div>
            <div class="ff-warn-grid">
                <div class="ff-warn-item">
                    <strong style="color:#f8fafc;display:block;margin-bottom:0.3rem;">1. Det bøjede verbum</strong>
                    <p style="margin:0 0 0.5rem;font-size:0.86rem;color:#94a3b8;line-height:1.45;">Verbet bor på plads 2. Sætter du det først, bliver sætningen et spørgsmål!</p>
                    <div style="font-size:0.86rem;color:#fecaca;">✕ <s>Drikker jeg kaffe.</s> → ✓ <strong>Jeg drikker kaffe.</strong></div>
                </div>
                <div class="ff-warn-item">
                    <strong style="color:#f8fafc;display:block;margin-bottom:0.3rem;">2. Små samtaleord (jo, vel, nok)</strong>
                    <p style="margin:0 0 0.5rem;font-size:0.86rem;color:#94a3b8;line-height:1.45;">De kan ikke stå alene på plads 1 — de bor inde i sætningen efter verbet.</p>
                    <div style="font-size:0.86rem;color:#fecaca;">✕ <s>Jo kommer han.</s> → ✓ <strong>Han kommer jo.</strong></div>
                </div>
            </div>
        `,k.appendChild(n),k}function I(){const k=document.createElement("section");k.className="ff-card",k.id="ff-sec-4";let T=0;ke.forEach((r,C)=>{e.quizAnswers[C]===r.correct&&T++});const t=ke[e.quizIdx]||ke[0],a=e.quizAnswers[e.quizIdx],m=Math.round((e.quizIdx+1)/ke.length*100),l=document.createElement("div");l.style.cssText="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:0.75rem;",l.innerHTML=`
            <div>
                <div class="ff-kicker">04 · Mini-quiz · Opgave ${e.quizIdx+1} af ${ke.length}</div>
                <h2 class="ff-h2" style="margin:0;">Vælg den rigtige Plads 1 (${T} / ${ke.length} rigtige)</h2>
            </div>
        `;const n=document.createElement("button");n.type="button",n.className="ff-pill",n.innerHTML=`${Vt}<span>Start forfra</span>`,n.onclick=()=>{e.quizIdx=0,e.quizAnswers={},$(),z()},l.appendChild(n),k.appendChild(l);const d=document.createElement("div");d.className="ff-progress-track",d.innerHTML=`<div class="ff-progress-fill" style="width:${m}%"></div>`,k.appendChild(d);const j=document.createElement("div");j.className="ff-quiz-box",j.innerHTML=`
            <div style="font-size:0.94rem;color:#cbd5e1;font-weight:600;margin-bottom:0.55rem;">
                ${t.situationDa}
                ${e.showEn?`<div style="color:#94a3b8;font-size:0.84rem;font-weight:400;margin-top:2px;">${t.situationEn}</div>`:""}
            </div>
            ${t.afterBlank?`<div style="font-size:1.18rem;font-weight:700;color:#f8fafc;margin-bottom:0.85rem;">
                <span class="ff-quiz-blank">${a||"Plads 1"}</span> ${t.afterBlank}
            </div>`:""}
        `;const b=document.createElement("div");if(b.className="ff-btn-row",b.style.marginTop="0.2rem",t.options.forEach(r=>{const C=document.createElement("button");C.type="button",C.className="ff-opt-btn",a===r&&C.classList.add(r===t.correct?"is-correct":"is-wrong"),C.textContent=r,C.onclick=()=>{e.quizAnswers[e.quizIdx]=r,$(),z()},b.appendChild(C)}),j.appendChild(b),a){const r=a===t.correct,C=document.createElement("div");C.className=`ff-note ${r?"is-ok":"is-bad"}`,C.innerHTML=r?`${t.fbDa}${e.showEn?`<div style="margin-top:0.3rem;color:#94a3b8;font-size:0.84rem;">${t.fbEn}</div>`:""}`:"Ikke helt! Prøv en anden brik på plads 1 — husk, at verbet altid bliver på plads 2.",j.appendChild(C)}k.appendChild(j);const g=document.createElement("div");g.style.cssText="display:flex;justify-content:space-between;align-items:center;margin-top:0.9rem;gap:0.6rem;";const c=document.createElement("button");c.type="button",c.className="ff-pill",c.textContent="← Forrige",c.disabled=e.quizIdx===0,c.onclick=()=>{e.quizIdx--,$(),z()};const h=document.createElement("button");return h.type="button",h.className="ff-primary-btn",h.textContent=e.quizIdx===ke.length-1?`Færdig (${T}/${ke.length})`:"Næste opgave →",h.disabled=e.quizIdx===ke.length-1,h.onclick=()=>{e.quizIdx++,$(),z()},g.appendChild(c),g.appendChild(h),k.appendChild(g),k}z()}const St="sh_informationsflow_v1",qt='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>',Ie='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',Ut='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',Wt='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>',Oe=[{label:"Normal start",fundament:"Maria",verbum:"drikker",subjekt:"(står forrest)",subjektEmpty:!0,fokus:"varm kaffe.",spotlightSlot:3,anchorSlot:0,note:"<strong>Det helt normale valg:</strong> <em>Maria</em> (det kendte) står i indgangen på plads 1. Verbet <em>drikker</em> står fast på plads 2, og projektøren lyser ned på nyheden <em>varm kaffe</em> til sidst."},{label:"Sted i indgangen",fundament:"I køkkenet",verbum:"drikker",subjekt:"Maria",subjektEmpty:!1,fokus:"varm kaffe.",spotlightSlot:3,anchorSlot:2,note:"<strong>Kameraet starter på stedet:</strong> Vi flytter <em>I køkkenet</em> frem i indgangen. Verbet <em>drikker</em> bliver stående på plads 2, <em>Maria</em> glider roligt over på plads 3, og projektøren bliver på <em>varm kaffe</em> til sidst."},{label:"Tid i indgangen",fundament:"Om morgenen",verbum:"drikker",subjekt:"Maria",subjektEmpty:!1,fokus:"varm kaffe.",spotlightSlot:3,anchorSlot:2,note:"<strong>Kameraet starter på tiden:</strong> <em>Om morgenen</em> sætter tidsrammen i indgangen. Læg mærke til, at verbet stadig står på plads 2, <em>Maria</em> står trygt efter verbet, og nyheden lander under projektøren til sidst."},{label:"Kontrast i indgangen",fundament:"Kaffe",verbum:"drikker",subjekt:"Maria",subjektEmpty:!1,fokus:"hver dag — men ikke te.",spotlightSlot:0,anchorSlot:2,note:"<strong>Projektøren svinger frem til kontrast:</strong> Her trækker vi <em>Kaffe</em> helt frem på plads 1 for at fremhæve netop kaffe i modsætning til te. Det bruger man, når kaffe allerede er på banen."}],Re=[{title:"Historie 1: Den røde bil",good:[{label:"Sætning 1",sBefore:"Anders købte i går ",focus:"en gammel rød bil",sAfter:".",anchor:null},{label:"Sætning 2",anchor:"Den",sMid:" kostede ham ",focus:"mange penge",sAfter:"."},{label:"Sætning 3",anchor:"Pengene",sMid:" havde han sparet op ",focus:"i to år",sAfter:"."}],bad:[{label:"Sætning 1",sBefore:"Anders købte i går ",focus:"en gammel rød bil",sAfter:".",broken:!1},{label:"Sætning 2",sBefore:"Han betalte mange penge for ",brokenWord:"en gammel rød bil",sAfter:".",broken:!0,reason:"Falsk nyhed! «en gammel rød bil» står igen i projektøren i ubestemt form, som om det var en helt ny bil."},{label:"Sætning 3",brokenWord:"Bussen til byen",sAfter:" kører hvert tiende minut.",broken:!0,reason:"Tabt stafet! Emnet hopper pludselig til bussen uden overgang."}],goodNote:"<strong>Grebet stafet:</strong> Hver sætning griber nyheden fra sætningen før som et kendt anker (<em>en gammel rød bil → Den · mange penge → Pengene</em>) og giver projektøren til én ny oplysning til sidst.",badNote:"<strong>Tabt stafet:</strong> I sætning 2 ender noget allerede kendt i projektøren i ubestemt form, og i sætning 3 skifter teksten pludselig emne."},{title:"Historie 2: Den varme jakke",good:[{label:"Sætning 1",sBefore:"Sara fandt i byen ",focus:"en varm vinterjakke",sAfter:".",anchor:null},{label:"Sætning 2",anchor:"Den",sMid:" købte hun ",focus:"på tilbud",sAfter:"."},{label:"Sætning 3",anchor:"Derfor",sMid:" havde hun også råd til ",focus:"et par nye støvler",sAfter:"."}],bad:[{label:"Sætning 1",sBefore:"Sara fandt i byen ",focus:"en varm vinterjakke",sAfter:".",broken:!1},{label:"Sætning 2",sBefore:"På tilbud købte hun ",brokenWord:"en varm vinterjakke",sAfter:".",broken:!0,reason:"Falsk nyhed! Vi kender allerede jakken — den bør gribes med «Den» i starten."},{label:"Sætning 3",brokenWord:"Vejret i Spanien",sAfter:" er ofte meget varmt.",broken:!0,reason:"Tabt stafet! Læseren venter på Sara og jakken, ikke vejret i Spanien."}],goodNote:"<strong>Grebet stafet:</strong> <em>en varm vinterjakke → Den → på tilbud → Derfor… nye støvler</em>. Læseren glider ubesværet igennem.",badNote:"<strong>Tabt stafet:</strong> Projektøren lyser på en allerede kendt jakke, og derefter taber sætning 3 tråden helt."}],Ke={skaerme:{label:"Skærmene",tag:"Helhed → Del",isBad:!1,sentenceHtml:'<span class="if-hl-known">Skærmene</span> er <span class="if-hl-focus">helt sorte</span>.',box:{x:54,y:92,w:102,h:48,dotX:105,dotY:106},caption:"KAMERA: ZOOMER IND PÅ SKÆRMENE",note:"Vi har ikke nævnt skærmene før, men en cykel har skærme. Derfor kan <em>Skærmene</em> stå trygt i indgangen, mens nyheden <em>helt sorte</em> får projektøren."},styret:{label:"Styret",tag:"Helhed → Del",isBad:!1,sentenceHtml:'<span class="if-hl-known">Styret</span> sidder <span class="if-hl-focus">dejligt højt</span>.',box:{x:224,y:24,w:68,h:48,dotX:258,dotY:46},caption:"KAMERA: ZOOMER IND PÅ STYRET",note:"Endnu en del af cyklen. Kameraet drejer naturligt op til styret i indgangen, og nyheden lander til sidst."},farven:{label:"Farven",tag:"Helhed → Egenskab",isBad:!1,sentenceHtml:'<span class="if-hl-known">Farven</span> er <span class="if-hl-focus">mørkeblå</span>.',box:{x:136,y:66,w:138,h:74,dotX:205,dotY:102},caption:"KAMERA: ZOOMER IND PÅ FARVEN",note:"Alle cykler har en farve. Læseren forstår straks forbindelsen fra «en ny cykel» til «Farven»."},den:{label:"Hele cyklen (Den)",tag:"Direkte stafet",isBad:!1,sentenceHtml:'<span class="if-hl-known">Den</span> bruger han <span class="if-hl-focus">hver morgen på arbejde</span>.',box:{x:58,y:30,w:294,h:148,dotX:205,dotY:105},caption:"KAMERA: HOLDER FAST I HELE CYKLEN",note:"Det lille ord <em>Den</em> peger direkte tilbage på cyklen og giver plads til den nye oplysning til sidst."},brud:{label:"Dårligt spring",tag:"Tabt motiv",isBad:!0,sentenceHtml:'<span class="if-hl-bad">Bageren på hjørnet</span> åbner <span class="if-hl-bad">klokken seks</span>.',box:{x:348,y:16,w:58,h:46,dotX:377,dotY:39},caption:"KAMERA: TABER CYKLEN AF SYNE",note:"En bager er ikke en del af cyklen. Uden en bro (fx «På cyklen kører han hen til bageren») føles sætningen som et pludseligt emnespring."}},Yt=[{id:1,indexLabel:"01 · HJÆLPEVERBUM (HAR / ER)",title:"Film eller øjebliksbillede?",sansningSub:"har_er",sansningLabel:"Udforsk Har / Er i Grammatik-sansning",aLabel:"HAR kørt",bLabel:"ER kørt",aText:"<strong>Film-billedet (Proces):</strong> Med <em>har</em> ser vi aktiviteten i gang — energien og strækningen («Bilen <strong>har kørt</strong> 200.000 km»).",bText:"<strong>Foto-billedet (Resultat):</strong> Med <em>er</em> ser vi resultatet og forandringen — bilen er væk nu («Farvel, bilen <strong>er kørt</strong>»).",aSvg:`<svg viewBox="0 0 220 84" class="if-pic-svg" aria-hidden="true">
            <rect x="8" y="12" width="204" height="54" rx="6" fill="#101419" stroke="rgba(203,213,225,0.2)"/>
            <line x1="8" y1="22" x2="212" y2="22" stroke="rgba(203,213,225,0.16)" stroke-width="1"/>
            <line x1="8" y1="56" x2="212" y2="56" stroke="rgba(203,213,225,0.16)" stroke-width="1"/>
            <path d="M 32 39 L 154 39" stroke="#7ec4ce" stroke-width="3" stroke-dasharray="6 4"/>
            <polygon points="168,39 152,31 152,47" fill="#7ec4ce"/>
            <circle cx="46" cy="39" r="9" fill="#d9a54c" stroke="#101419" stroke-width="2"/>
            <text x="110" y="79" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-weight="600" letter-spacing="0.06em">FILM · BEVÆGELSE OVER TID</text>
        </svg>`,bSvg:`<svg viewBox="0 0 220 84" class="if-pic-svg" aria-hidden="true">
            <rect x="44" y="10" width="132" height="54" rx="6" fill="#101419" stroke="rgba(203,213,225,0.24)"/>
            <rect x="52" y="18" width="116" height="38" rx="4" fill="rgba(217,165,76,0.14)" stroke="#d9a54c" stroke-width="1.5"/>
            <circle cx="110" cy="37" r="12" fill="none" stroke="#e2e8f0" stroke-width="2"/>
            <line x1="94" y1="37" x2="126" y2="37" stroke="#e2e8f0" stroke-width="1.5"/>
            <circle cx="156" cy="24" r="2.5" fill="#d9a54c"/>
            <text x="110" y="79" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-weight="600" letter-spacing="0.06em">FOTO · NY TILSTAND (VÆK NU)</text>
        </svg>`},{id:2,indexLabel:"02 · PRÆPOSITION & AFGRÆNSNING",title:"Alt-eller-intet eller smagsprøve?",sansningSub:"aspekt_maade",sansningLabel:"Udforsk Afgrænsning i Grammatik-sansning",aLabel:"Drak glasset",bLabel:"Drak af glasset",aText:"<strong>Alt-eller-intet:</strong> Uden <em>af</em> er hele handlingen 100 % færdig — glasset er tømt til sidste dråbe.",bText:"<strong>Smagsprøve:</strong> Med <em>af</em> zoomer vi kun ind på en del — han tog en tår, men der er stadig noget tilbage.",aSvg:`<svg viewBox="0 0 220 84" class="if-pic-svg" aria-hidden="true">
            <polygon points="88,12 132,12 124,60 96,60" fill="#101419" stroke="#e2e8f0" stroke-width="2.2"/>
            <line x1="95" y1="53" x2="125" y2="53" stroke="#d96b6b" stroke-width="2" stroke-dasharray="3 2"/>
            <path d="M 148 24 L 166 24 M 157 16 L 157 54" stroke="#5eead4" stroke-width="2"/>
            <text x="110" y="79" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-weight="600" letter-spacing="0.06em">HELT TØMT · 100 % FÆRDIG</text>
        </svg>`,bSvg:`<svg viewBox="0 0 220 84" class="if-pic-svg" aria-hidden="true">
            <polygon points="88,12 132,12 124,60 96,60" fill="#101419" stroke="#e2e8f0" stroke-width="2.2"/>
            <polygon points="93,36 127,36 123,58 97,58" fill="rgba(43,110,120,0.45)" stroke="#7ec4ce" stroke-width="1.5"/>
            <path d="M 144 36 L 176 36" stroke="#7ec4ce" stroke-width="2" stroke-dasharray="4 3"/>
            <text x="110" y="79" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-weight="600" letter-spacing="0.06em">EN DEL AF DET · IKKE TOMT</text>
        </svg>`},{id:3,indexLabel:"03 · NÆRHED VS. HØFLIG AFSTAND",title:"Nær kontakt eller høflig buffer?",sansningSub:"hypotese_datid",sansningLabel:"Udforsk Høflig datid i Grammatik-sansning",aLabel:"Hvad vil du have?",bLabel:"Var der andet?",aText:"<strong>Gribekroppen (Nutid · tæt på):</strong> Direkte kontakt her-og-nu uden filter — naturligt med venner og familie.",bText:"<strong>Kikkertkroppen (Datid · høflig afstand):</strong> På dansk skaber datid («Var der andet?») en blød, høflig buffer i butikker og på café — selv om vi taler om nu.",aSvg:`<svg viewBox="0 0 220 84" class="if-pic-svg" aria-hidden="true">
            <circle cx="90" cy="36" r="20" fill="rgba(217,165,76,0.18)" stroke="#d9a54c" stroke-width="2"/>
            <circle cx="130" cy="36" r="20" fill="rgba(43,110,120,0.28)" stroke="#7ec4ce" stroke-width="2"/>
            <circle cx="110" cy="36" r="4" fill="#f8fafc"/>
            <text x="110" y="79" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-weight="600" letter-spacing="0.06em">HER-OG-NU · DIREKTE KONTAKT</text>
        </svg>`,bSvg:`<svg viewBox="0 0 220 84" class="if-pic-svg" aria-hidden="true">
            <circle cx="48" cy="36" r="15" fill="#1a212b" stroke="#94a3b8" stroke-width="2"/>
            <circle cx="172" cy="36" r="15" fill="rgba(43,110,120,0.28)" stroke="#7ec4ce" stroke-width="2"/>
            <line x1="68" y1="36" x2="152" y2="36" stroke="#d9a54c" stroke-width="2" stroke-dasharray="4 4"/>
            <text x="110" y="79" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-weight="600" letter-spacing="0.06em">HØFLIG AFSTAND · BLØD BUFFER</text>
        </svg>`}],Ve=[{id:"q1",chip:"Øvelse 1 · Falsk nyhed",prompt:"Sætning 1: «Mads købte <strong>en rød bil</strong> i går.» — Hvilken sætning 2 har det bedste flow?",options:[{text:"Han betalte mange penge for en rød bil.",correct:!1,why:"Her står «en rød bil» igen til sidst i ubestemt form, så projektøren lyser på noget, vi allerede ved."},{text:"Den var meget dyr.",correct:!0,why:"Rigtigt! «Den» griber bilen i indgangen, og nyheden («meget dyr») lander rent under projektøren til sidst."},{text:"Meget dyr var en rød bil.",correct:!1,why:"Her står «en rød bil» stadig i ubestemt form — brug i stedet «Den» om bilen fra sætning 1."}]},{id:"q2",chip:"Øvelse 2 · Helhed til del",prompt:"Sætning 1: «Vi bor i <strong>et lille hus</strong> ved vandet.» — Hvilken fortsættelse bruger et godt kamera-zoom?",options:[{text:"Haven er stor og grøn.",correct:!0,why:"Flot! Et hus har ofte en have, så læseren forstår straks forbindelsen — og «stor og grøn» får projektøren."},{text:"Toget til Aarhus kører klokken otte.",correct:!1,why:"Det er et pludseligt spring væk fra huset uden overgang."},{text:"En stor have ligger ved et lille hus.",correct:!1,why:"Her ender «et lille hus» igen til sidst i ubestemt form, selv om vi allerede kender huset."}]},{id:"q3",chip:"Øvelse 3 · Nyheden til sidst",prompt:"Sætning 1: «Bussen til skolen kører <strong>hvert kvarter</strong>.» — Hvad er bedst, hvis nyheden er, at den kommer til tiden?",options:[{text:"Til tiden kommer en bus hvert kvarter.",correct:!1,why:"Vi ved allerede, at den kører hvert kvarter — det bør ikke stå til sidst som nyhed."},{text:"Den kommer heldigvis altid til tiden.",correct:!0,why:"Præcis! «Den» griber bussen i indgangen, og nyheden («altid til tiden») står under projektøren til sidst."},{text:"Bussen kører hvert kvarter om morgenen.",correct:!1,why:"Her gentages «hvert kvarter» uden at give plads til den nye pointe."}]},{id:"q4",chip:"Øvelse 4 · Nyt afsnit",prompt:"Du starter et nyt afsnit efter at have skrevet om <strong>en ny kaffemaskine</strong>. Hvilken åbning holder bedst fast i tråden?",options:[{text:"Kaffe vokser i varme lande langt fra Danmark.",correct:!1,why:"Stort emnespring — læseren taber forbindelsen til din kaffemaskine."},{text:"Kaffemaskinen bruger jeg hver morgen.",correct:!0,why:"Stærkt! Bestemt form («Kaffemaskinen») i indgangen af det nye afsnit samler tråden op med det samme."},{text:"Hver morgen bruger jeg en kaffemaskine.",correct:!1,why:"«en kaffemaskine» i ubestemt form til sidst lyder som en ny maskine."}]}],lt=[{id:"c1",text:"Den"},{id:"c2",text:"bruger hun"},{id:"c3",text:"i skolen hver dag."}],Fe=[{title:"Patient 1 · Falsk nyhed til sidst",segments:[{id:0,text:"Ali har købt en ny cykel.",isBug:!1},{id:1,text:"Han cykler på arbejde på en ny cykel.",isBug:!0}],diagnoses:[{id:"d1",text:"Det kendte («en ny cykel») gentages i ubestemt form til sidst",correct:!0},{id:"d2",text:"Sætning 1 mangler et verbum",correct:!1},{id:"d3",text:"Sætning 2 er for kort",correct:!1}],fixedHtml:'Ali har købt <span class="if-hl-focus">en ny cykel</span>. <span class="if-hl-known">Den</span> cykler han på arbejde på <span class="if-hl-focus">hver morgen</span>.',explain:"Når «en ny cykel» allerede er nævnt i sætning 1, må den ikke stå i ubestemt form til sidst i sætning 2. Grib den i stedet med «Den» forrest!"},{title:"Patient 2 · Tabt stafet (emnespring)",segments:[{id:0,text:"Lina lavede varm tomatsuppe til aftensmad.",isBug:!1},{id:1,text:"Supermarkedet på hjørnet lukker klokken ti.",isBug:!0}],diagnoses:[{id:"d1",text:"Emnespring: Sætning 2 griber ikke tråden fra suppen",correct:!0},{id:"d2",text:"Klokkeslæt må ikke stå til sidst",correct:!1},{id:"d3",text:"Lina skal stå i begge sætninger",correct:!1}],fixedHtml:'Lina lavede <span class="if-hl-focus">varm tomatsuppe</span> til aftensmad. <span class="if-hl-known">Den</span> smagte rigtig godt med <span class="if-hl-focus">frisk brød</span>.',explain:"Sætning 1 stillede projektøren på «varm tomatsuppe». Sætning 2 bør gribe suppen med «Den», før du evt. skifter emne."},{title:"Patient 3 · Gentaget kendt i projektøren",segments:[{id:0,text:"Billetten til toget koster 50 kroner.",isBug:!1},{id:1,text:"Hver morgen køber han på telefonen en billet til toget.",isBug:!0}],diagnoses:[{id:"d1",text:"Billetten er allerede kendt, men står sidst som falsk nyhed",correct:!0},{id:"d2",text:"Man må ikke starte med «Hver morgen»",correct:!1},{id:"d3",text:"Prisen skal stå i sætning 2 også",correct:!1}],fixedHtml:'<span class="if-hl-known">Billetten til toget</span> koster <span class="if-hl-focus">50 kroner</span>. <span class="if-hl-known">Den</span> køber han hver morgen <span class="if-hl-focus">på sin telefon</span>.',explain:"Grib «Den» (billetten) i indgangen af sætning 2, så den ægte nyhed — «på sin telefon» — lander rent i projektøren til sidst."}],Xt=[{id:"chk1",title:"1. Start (Indgangen)",desc:"Begynder sætningen med noget kendt fra før — fx «den», «det» eller en del af helheden?"},{id:"chk2",title:"2. Plads 2 (Verbet)",desc:"Står det første verbum fast på plads 2, også når tid eller sted står forrest?"},{id:"chk3",title:"3. Slutning (Projektøren)",desc:"Ligger den vigtigste nye oplysning helt til sidst før punktummet?"},{id:"chk4",title:"4. Nyt afsnit",desc:"Samler første sætning i det nye afsnit tråden op i bestemt form eller med et pegeord?"}];function Qt(){try{const _=localStorage.getItem(St);if(_)return JSON.parse(_)}catch{}return{}}function Zt(_){try{localStorage.setItem(St,JSON.stringify(_))}catch{}}function er(_,D={}){const{navigateFn:i,onOpenWriteTab:H}=D;if(_.innerHTML="",!document.getElementById("if-workshop-styles")){const t=document.createElement("style");t.id="if-workshop-styles",t.textContent=`
            .if-root {
                max-width: 920px;
                margin: 0 auto;
                display: flex;
                flex-direction: column;
                gap: 1.5rem;
                color: #e2e8f0;
                font-family: 'Outfit', system-ui, -apple-system, sans-serif;
            }
            .if-card {
                background: #151a21;
                border: 1px solid rgba(203, 213, 225, 0.13);
                border-radius: 16px;
                padding: 1.45rem 1.6rem;
            }
            .if-kicker {
                font-size: 0.72rem;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.07em;
                color: #7ec4ce;
                margin-bottom: 0.3rem;
            }
            .if-h2 {
                margin: 0 0 0.5rem;
                font-size: 1.38rem;
                font-weight: 700;
                color: #f8fafc;
                line-height: 1.22;
            }
            .if-p {
                margin: 0;
                font-size: 0.96rem;
                color: #cbd5e1;
                line-height: 1.6;
                max-width: 68ch;
            }
            .if-jump-nav {
                display: flex;
                flex-wrap: wrap;
                gap: 0.45rem;
                margin-top: 1rem;
            }
            .if-pill-btn {
                display: inline-flex;
                align-items: center;
                gap: 0.4rem;
                background: #1a212b;
                color: #94a3b8;
                border: 1px solid rgba(203, 213, 225, 0.14);
                border-radius: 999px;
                padding: 0.42rem 0.9rem;
                font-size: 0.82rem;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.16s ease;
            }
            .if-pill-btn:hover {
                color: #f8fafc;
                border-color: rgba(203, 213, 225, 0.32);
            }
            .if-pill-btn.active {
                background: #e2e8f0;
                color: #0f172a;
                border-color: #e2e8f0;
            }
            .if-primary-btn {
                display: inline-flex;
                align-items: center;
                gap: 0.45rem;
                background: #2b6e78;
                color: #f8fafc;
                border: 1px solid #3d8b96;
                border-radius: 10px;
                padding: 0.55rem 1.05rem;
                font-size: 0.88rem;
                font-weight: 700;
                cursor: pointer;
                transition: background 0.16s ease;
            }
            .if-primary-btn:hover { background: #35838f; }
            .if-primary-btn:disabled { opacity: 0.45; cursor: not-allowed; }
            .if-btn-row {
                display: flex;
                flex-wrap: wrap;
                gap: 0.5rem;
                align-items: center;
            }
            /* Semantic highlights */
            .if-hl-known {
                background: rgba(43, 110, 120, 0.28);
                border: 1px solid #4c9ba6;
                color: #e0f7fa;
                padding: 0.08rem 0.45rem;
                border-radius: 6px;
                font-weight: 700;
                display: inline-block;
            }
            .if-hl-focus {
                background: rgba(217, 165, 76, 0.2);
                border: 1px solid #d9a54c;
                color: #fef3c7;
                padding: 0.08rem 0.45rem;
                border-radius: 6px;
                font-weight: 700;
                display: inline-block;
            }
            .if-hl-bad {
                background: rgba(217, 107, 107, 0.18);
                border: 1px solid #d96b6b;
                color: #fecaca;
                padding: 0.08rem 0.45rem;
                border-radius: 6px;
                font-weight: 700;
                display: inline-block;
            }
            .if-note {
                margin-top: 1rem;
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.12);
                border-left: 3px solid #2b6e78;
                border-radius: 10px;
                padding: 0.85rem 1rem;
                font-size: 0.9rem;
                color: #cbd5e1;
                line-height: 1.55;
            }
            .if-note.is-bad {
                border-left-color: #d96b6b;
                background: rgba(217, 107, 107, 0.07);
            }
            .if-note.is-ok {
                border-left-color: #4c9ba6;
                background: rgba(43, 110, 120, 0.12);
            }
            /* Spotlight Stage SVG */
            .if-stage-wrap {
                margin-top: 1rem;
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.13);
                border-radius: 14px;
                padding: 0.9rem 1rem 1.05rem;
            }
            .if-shelf-grid {
                display: grid;
                grid-template-columns: repeat(4, minmax(0, 1fr));
                gap: 0.65rem;
                margin-top: 0.35rem;
            }
            @media (max-width: 720px) {
                .if-shelf-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
            }
            .if-slot {
                background: #151a21;
                border: 1px solid rgba(203, 213, 225, 0.14);
                border-radius: 12px;
                padding: 0.75rem 0.8rem;
                display: flex;
                flex-direction: column;
                gap: 0.35rem;
                transition: border-color 0.22s ease, background 0.22s ease;
            }
            .if-slot.is-anchor {
                border-color: #4c9ba6;
                background: rgba(43, 110, 120, 0.16);
            }
            .if-slot.is-spotlight {
                border-color: #d9a54c;
                background: rgba(217, 165, 76, 0.14);
            }
            .if-slot-num {
                font-size: 0.68rem;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.05em;
                color: #94a3b8;
            }
            .if-slot-word {
                font-size: 1.04rem;
                font-weight: 700;
                color: #f8fafc;
            }
            .if-slot-word.is-empty {
                font-weight: 400;
                font-style: italic;
                color: #64748b;
                font-size: 0.88rem;
            }
            .if-slot-role {
                font-size: 0.76rem;
                color: #94a3b8;
            }
            /* Relay rows */
            .if-relay-list {
                display: flex;
                flex-direction: column;
                gap: 0.65rem;
                margin-top: 1rem;
            }
            .if-relay-row {
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.13);
                border-radius: 12px;
                padding: 0.85rem 1rem;
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                gap: 0.65rem;
            }
            .if-relay-row.is-broken {
                border-color: rgba(217, 107, 107, 0.5);
                background: rgba(217, 107, 107, 0.07);
            }
            .if-relay-tag {
                font-size: 0.7rem;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.05em;
                color: #94a3b8;
                min-width: 72px;
            }
            .if-relay-link {
                padding-left: 1.1rem;
                font-size: 0.84rem;
                color: #7ec4ce;
                display: flex;
                align-items: center;
                gap: 0.45rem;
            }
            .if-relay-link.is-bad { color: #f87171; }
            /* Bike layout */
            .if-bike-grid {
                display: grid;
                grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
                gap: 1.1rem;
                align-items: center;
                margin-top: 1rem;
            }
            @media (max-width: 720px) {
                .if-bike-grid { grid-template-columns: 1fr; }
            }
            .if-bike-svg-box {
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.13);
                border-radius: 14px;
                padding: 0.75rem;
            }
            .if-bike-part { cursor: pointer; transition: opacity 0.18s ease; }
            .if-bike-part:hover { opacity: 0.85; }
            /* Perspective 3-card grid */
            .if-pic-grid {
                display: grid;
                grid-template-columns: repeat(3, minmax(0, 1fr));
                gap: 0.9rem;
                margin-top: 1rem;
            }
            @media (max-width: 820px) {
                .if-pic-grid { grid-template-columns: 1fr; }
            }
            .if-pic-card {
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.13);
                border-radius: 14px;
                padding: 1rem 1.05rem;
                display: flex;
                flex-direction: column;
                gap: 0.75rem;
            }
            .if-pic-svg-wrap {
                background: #151a21;
                border: 1px solid rgba(203, 213, 225, 0.1);
                border-radius: 10px;
                padding: 0.55rem;
            }
            .if-pic-svg { width: 100%; height: auto; display: block; }
            .if-sansning-link {
                margin-top: auto;
                display: inline-flex;
                align-items: center;
                justify-content: space-between;
                gap: 0.4rem;
                background: rgba(43, 110, 120, 0.18);
                border: 1px solid rgba(126, 196, 206, 0.3);
                color: #7ec4ce;
                border-radius: 9px;
                padding: 0.48rem 0.75rem;
                font-size: 0.78rem;
                font-weight: 700;
                cursor: pointer;
                text-align: left;
                transition: background 0.15s ease;
            }
            .if-sansning-link:hover {
                background: rgba(43, 110, 120, 0.34);
                color: #f8fafc;
            }
            /* Options & Exercises */
            .if-option-list {
                display: flex;
                flex-direction: column;
                gap: 0.5rem;
                margin-top: 0.7rem;
            }
            .if-opt-btn {
                width: 100%;
                text-align: left;
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 0.75rem;
                background: #101419;
                color: #e2e8f0;
                border: 1px solid rgba(203, 213, 225, 0.16);
                border-radius: 10px;
                padding: 0.72rem 0.95rem;
                font-size: 0.93rem;
                cursor: pointer;
                transition: border-color 0.15s ease, background 0.15s ease;
            }
            .if-opt-btn:hover { border-color: rgba(203, 213, 225, 0.38); background: #1a212b; }
            .if-opt-btn.is-correct {
                background: rgba(43, 110, 120, 0.24);
                border-color: #4c9ba6;
                color: #f8fafc;
                font-weight: 600;
            }
            .if-opt-btn.is-wrong {
                background: rgba(217, 107, 107, 0.14);
                border-color: #d96b6b;
                color: #fecaca;
            }
            .if-builder-slots {
                display: grid;
                grid-template-columns: repeat(3, minmax(0, 1fr));
                gap: 0.6rem;
                margin: 0.85rem 0;
            }
            @media (max-width: 640px) {
                .if-builder-slots { grid-template-columns: 1fr; }
            }
            .if-builder-drop {
                background: #101419;
                border: 1.5px dashed rgba(203, 213, 225, 0.25);
                border-radius: 11px;
                padding: 0.75rem 0.85rem;
                min-height: 74px;
                text-align: left;
                color: #cbd5e1;
                cursor: pointer;
                display: flex;
                flex-direction: column;
                justify-content: center;
                gap: 0.25rem;
            }
            .if-builder-drop.is-filled {
                border-style: solid;
                border-color: #4c9ba6;
                background: rgba(43, 110, 120, 0.16);
                color: #f8fafc;
            }
            /* Doctor */
            .if-doc-passage {
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.15);
                border-radius: 12px;
                padding: 1rem 1.15rem;
                font-size: 1.08rem;
                line-height: 1.75;
                margin: 0.85rem 0;
            }
            .if-doc-seg {
                background: transparent;
                border: none;
                border-bottom: 1.5px dashed rgba(203, 213, 225, 0.35);
                color: #f8fafc;
                font: inherit;
                padding: 0.1rem 0.3rem;
                border-radius: 6px;
                cursor: pointer;
                text-align: left;
            }
            .if-doc-seg:hover { background: rgba(217, 165, 76, 0.15); }
            .if-doc-seg.is-selected {
                background: rgba(217, 165, 76, 0.24);
                border-bottom-color: #d9a54c;
            }
            .if-doc-seg.is-fixed {
                background: rgba(43, 110, 120, 0.28);
                border-bottom-color: #4c9ba6;
            }
            /* Checklist */
            .if-check-grid {
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 0.7rem;
                margin-top: 0.9rem;
            }
            @media (max-width: 640px) {
                .if-check-grid { grid-template-columns: 1fr; }
            }
            .if-check-item {
                display: flex;
                align-items: flex-start;
                gap: 0.75rem;
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.14);
                border-radius: 12px;
                padding: 0.85rem 0.95rem;
                text-align: left;
                color: #e2e8f0;
                cursor: pointer;
            }
            .if-check-item.is-checked {
                border-color: #4c9ba6;
                background: rgba(43, 110, 120, 0.18);
            }
            .if-check-box {
                width: 22px;
                height: 22px;
                border-radius: 6px;
                border: 1.5px solid rgba(203, 213, 225, 0.35);
                display: inline-flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
                margin-top: 2px;
                color: #f8fafc;
            }
            .if-check-item.is-checked .if-check-box {
                background: #2b6e78;
                border-color: #4c9ba6;
            }
            .if-progress-track {
                height: 8px;
                border-radius: 999px;
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.14);
                overflow: hidden;
                margin-top: 0.55rem;
            }
            .if-progress-fill {
                height: 100%;
                background: #2b6e78;
                transition: width 0.25s ease;
            }
        `,document.head.appendChild(t)}const x=Qt(),e={shelfIdx:x.shelfIdx??0,relayStoryIdx:x.relayStoryIdx??0,relayGood:x.relayGood??!0,bikePart:x.bikePart||"skaerme",picModes:x.picModes||{1:"a",2:"a",3:"a"},quizAnswers:x.quizAnswers||{},builderPlaced:x.builderPlaced||[null,null,null],builderChecked:!!x.builderChecked,builderCorrect:!!x.builderCorrect,doctorIdx:x.doctorIdx??0,doctorSeg:x.doctorSeg||{},doctorStatus:x.doctorStatus||{},checklist:x.checklist||{}};function $(){Zt(e)}function p(){_.innerHTML="";const t=document.createElement("div");t.className="if-root";const a=document.createElement("section");a.className="if-card",a.innerHTML=`
            <div class="if-kicker">Informationsflow · A1–A2 værksted</div>
            <h2 class="if-h2">Stafetten og projektøren i danske sætninger</h2>
            <p class="if-p">
                En god dansk sætning har en enkel rytme fra venstre mod højre: Giv det <span class="if-hl-known">kendte</span> først som et roligt anker, og lad <span class="if-hl-focus">projektøren</span> lyse på nyheden helt til sidst.
            </p>
            <div class="if-jump-nav">
                <button type="button" class="if-pill-btn" data-jump="if-sec-1">01 · Sætningens 4 pladser</button>
                <button type="button" class="if-pill-btn" data-jump="if-sec-2">02 · Stafetten</button>
                <button type="button" class="if-pill-btn" data-jump="if-sec-3">03 · Cykel-kameraet</button>
                <button type="button" class="if-pill-btn" data-jump="if-sec-4">04 · Kognitive perspektivvalg</button>
                <button type="button" class="if-pill-btn" data-jump="if-sec-5">05 · Redaktørens værksted</button>
                <button type="button" class="if-pill-btn" data-jump="if-sec-6">06 · Tekst-doktoren</button>
                <button type="button" class="if-pill-btn" data-jump="if-sec-7">07 · Tjekliste</button>
            </div>
        `,a.querySelectorAll("[data-jump]").forEach(m=>{m.onclick=()=>{const l=t.querySelector("#"+m.dataset.jump);l&&l.scrollIntoView({behavior:"smooth",block:"start"})}}),t.appendChild(a),t.appendChild(z()),t.appendChild(N()),t.appendChild(V()),t.appendChild(X()),t.appendChild(I()),t.appendChild(k()),t.appendChild(T()),_.appendChild(t)}function z(){const t=document.createElement("section");t.className="if-card",t.id="if-sec-1";const a=Oe[e.shelfIdx]||Oe[0],m=[100,300,500,700],l=m[a.spotlightSlot],n=m[a.anchorSlot];t.innerHTML=`
            <div class="if-kicker">01 · Sætningens scene &amp; projektør</div>
            <h2 class="if-h2">Fire faste pladser — klik og se projektøren flytte sig</h2>
            <p class="if-p">Verbet står altid på <strong>plads 2</strong>. Klik på de fire varianter og se, hvordan det kendte anker og den gyldne projektørkegle styrer læserens blik.</p>
        `;const d=document.createElement("div");d.className="if-btn-row",d.style.marginTop="0.9rem",Oe.forEach((g,c)=>{const h=document.createElement("button");h.type="button",h.className=`if-pill-btn ${e.shelfIdx===c?"active":""}`,h.textContent=g.label,h.onclick=()=>{e.shelfIdx=c,$(),p()},d.appendChild(h)}),t.appendChild(d);const j=document.createElement("div");j.className="if-stage-wrap",j.innerHTML=`
            <svg viewBox="0 0 800 96" width="100%" style="display:block;max-height:96px;" aria-hidden="true">
                <defs>
                    <linearGradient id="if-beam-grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#d9a54c" stop-opacity="0.52"/>
                        <stop offset="100%" stop-color="#d9a54c" stop-opacity="0.04"/>
                    </linearGradient>
                </defs>
                <!-- Projektørkegle ned på fokusfeltet -->
                <polygon points="${l-14},22 ${l+14},22 ${l+92},94 ${l-92},94" fill="url(#if-beam-grad)"/>
                <!-- Projektør-lampe -->
                <rect x="${l-18}" y="8" width="36" height="14" rx="4" fill="#1a212b" stroke="#d9a54c" stroke-width="2"/>
                <circle cx="${l}" cy="22" r="4" fill="#d9a54c"/>
                <text x="${l}" y="44" text-anchor="middle" fill="#fef3c7" font-size="11" font-weight="700" letter-spacing="0.06em">PROJEKTØR · NYHED</text>
                <!-- Anker-markering over det kendte -->
                <circle cx="${n}" cy="20" r="7" fill="rgba(43,110,120,0.4)" stroke="#7ec4ce" stroke-width="2"/>
                <line x1="${n}" y1="28" x2="${n}" y2="88" stroke="#7ec4ce" stroke-width="1.8" stroke-dasharray="4 3"/>
                <text x="${n}" y="68" text-anchor="middle" fill="#7ec4ce" font-size="10.5" font-weight="700" letter-spacing="0.05em">KENDT ANKER</text>
            </svg>
            <div class="if-shelf-grid">
                <div class="if-slot ${a.spotlightSlot===0?"is-spotlight":a.anchorSlot===0?"is-anchor":""}">
                    <span class="if-slot-num">1 · Indgang</span>
                    <span class="if-slot-word">${a.fundament}</span>
                    <span class="if-slot-role">Her begynder scenen</span>
                </div>
                <div class="if-slot">
                    <span class="if-slot-num">2 · Verbum (fast)</span>
                    <span class="if-slot-word">${a.verbum}</span>
                    <span class="if-slot-role">Altid på plads 2</span>
                </div>
                <div class="if-slot ${a.anchorSlot===2?"is-anchor":""}">
                    <span class="if-slot-num">3 · Hvem (subjekt)</span>
                    <span class="if-slot-word ${a.subjektEmpty?"is-empty":""}">${a.subjekt}</span>
                    <span class="if-slot-role">Kendt grund i ro</span>
                </div>
                <div class="if-slot ${a.spotlightSlot===3?"is-spotlight":""}">
                    <span class="if-slot-num">4 · Projektør (fokus)</span>
                    <span class="if-slot-word">${a.fokus}</span>
                    <span class="if-slot-role">Her lander nyheden</span>
                </div>
            </div>
        `,t.appendChild(j);const b=document.createElement("div");return b.className="if-note",b.innerHTML=a.note,t.appendChild(b),t}function N(){const t=document.createElement("section");t.className="if-card",t.id="if-sec-2";const a=Re[e.relayStoryIdx]||Re[0];t.innerHTML=`
            <div class="if-kicker">02 · Stafetten mellem sætninger</div>
            <h2 class="if-h2">Grib nyheden fra sætning 1 i starten af sætning 2</h2>
            <p class="if-p">Når projektøren i sætning 1 afleverer stafetten direkte til ankeret i sætning 2, flyder teksten. Skift mellem <strong>Grebet stafet</strong> og <strong>Tabt stafet</strong> for at mærke forskellen.</p>
        `;const m=document.createElement("div");m.className="if-btn-row",m.style.justifyContent="space-between",m.style.marginTop="0.9rem";const l=document.createElement("div");l.className="if-btn-row",Re.forEach((c,h)=>{const r=document.createElement("button");r.type="button",r.className=`if-pill-btn ${e.relayStoryIdx===h?"active":""}`,r.textContent=c.title,r.onclick=()=>{e.relayStoryIdx=h,$(),p()},l.appendChild(r)});const n=document.createElement("div");n.className="if-btn-row";const d=document.createElement("button");d.type="button",d.className=e.relayGood?"if-primary-btn":"if-pill-btn",d.textContent="Grebet stafet",d.onclick=()=>{e.relayGood=!0,$(),p()};const j=document.createElement("button");j.type="button",j.className=e.relayGood?"if-pill-btn":"if-pill-btn active",j.textContent="Tabt stafet",j.onclick=()=>{e.relayGood=!1,$(),p()},n.appendChild(d),n.appendChild(j),m.appendChild(l),m.appendChild(n),t.appendChild(m);const b=document.createElement("div");b.className="if-relay-list",e.relayGood?a.good.forEach((c,h)=>{const r=document.createElement("div");r.className="if-relay-row";const C=c.anchor?`<span class="if-hl-known">${c.anchor}</span>${c.sMid}<span class="if-hl-focus">${c.focus}</span>${c.sAfter}`:`${c.sBefore}<span class="if-hl-focus">${c.focus}</span>${c.sAfter}`;if(r.innerHTML=`<span class="if-relay-tag">${c.label}</span><div style="font-size:1.02rem;">${C}</div>`,b.appendChild(r),h<a.good.length-1){const P=a.good[h+1],S=document.createElement("div");S.className="if-relay-link",S.innerHTML=`${Ie}<span>Projektøren afleverer <strong>«${c.focus}»</strong> → næste sætning griber med <strong>«${P.anchor}»</strong></span>`,b.appendChild(S)}}):a.bad.forEach(c=>{const h=document.createElement("div");h.className=`if-relay-row ${c.broken?"is-broken":""}`;const r=c.broken?`${c.sBefore||""}<span class="if-hl-bad">${c.brokenWord}</span>${c.sAfter||""}`:`${c.sBefore}<span class="if-hl-focus">${c.focus}</span>${c.sAfter}`;if(h.innerHTML=`<span class="if-relay-tag">${c.label}</span><div style="font-size:1.02rem;">${r}</div>`,b.appendChild(h),c.reason){const C=document.createElement("div");C.className="if-relay-link is-bad",C.innerHTML=`<span>✕ ${c.reason}</span>`,b.appendChild(C)}}),t.appendChild(b);const g=document.createElement("div");return g.className=`if-note ${e.relayGood?"is-ok":"is-bad"}`,g.innerHTML=e.relayGood?a.goodNote:a.badNote,t.appendChild(g),t}function V(){const t=document.createElement("section");t.className="if-card",t.id="if-sec-3";const a=Ke[e.bikePart]||Ke.skaerme;t.innerHTML=`
            <div class="if-kicker">03 · Cykel-kameraet (Helhed → Del)</div>
            <h2 class="if-h2">Sætning 1: «Mads har købt <span class="if-hl-focus">en ny cykel</span>.»</h2>
            <p class="if-p">Du behøver ikke altid skrive «Den…». Klik direkte på en del af cyklen i tegningen (eller vælg «Hele cyklen» / «Dårligt spring» herunder).</p>
        `;const m=document.createElement("div");m.className="if-btn-row",m.style.marginTop="0.8rem",["den","brud"].forEach(b=>{const g=document.createElement("button");g.type="button",g.className=`if-pill-btn ${e.bikePart===b?"active":""}`,g.textContent=Ke[b].label,g.onclick=()=>{e.bikePart=b,$(),p()},m.appendChild(g)}),t.appendChild(m);const l=document.createElement("div");l.className="if-bike-grid";const n=document.createElement("div");n.className="if-bike-svg-box";const d=a.isBad?"#d96b6b":"#d9a54c";n.innerHTML=`
            <svg viewBox="0 0 420 215" width="100%" role="img" aria-label="Klikbar cykel: skærmene, styret, farven">
                <line x1="20" y1="194" x2="400" y2="194" stroke="rgba(203,213,225,0.18)" stroke-width="1.5"/>
                <circle cx="105" cy="142" r="44" fill="none" stroke="#94a3b8" stroke-width="3.5"/>
                <circle cx="105" cy="142" r="5" fill="#94a3b8"/>
                <circle cx="315" cy="142" r="44" fill="none" stroke="#94a3b8" stroke-width="3.5"/>
                <circle cx="315" cy="142" r="5" fill="#94a3b8"/>

                <!-- Stel / Farven (klikbar) -->
                <g class="if-bike-part" data-part="farven" opacity="${e.bikePart==="farven"||e.bikePart==="den"?"1":"0.42"}">
                    <polygon points="105,142 188,142 260,82 164,82" fill="none" stroke="#4c9ba6" stroke-width="7" stroke-linejoin="round"/>
                    <line x1="188" y1="142" x2="158" y2="58" stroke="#4c9ba6" stroke-width="6" stroke-linecap="round"/>
                    <line x1="260" y1="82" x2="315" y2="142" stroke="#4c9ba6" stroke-width="6" stroke-linecap="round"/>
                    <path d="M 140 56 Q 160 50 178 58" fill="none" stroke="#e2e8f0" stroke-width="6" stroke-linecap="round"/>
                    <text x="176" y="122" fill="#e2e8f0" font-size="11" font-weight="700" letter-spacing="0.05em">FARVEN</text>
                </g>

                <!-- Skærmene (klikbar) -->
                <g class="if-bike-part" data-part="skaerme" opacity="${e.bikePart==="skaerme"||e.bikePart==="den"?"1":"0.42"}">
                    <path d="M 56 122 A 52 52 0 0 1 150 112" fill="none" stroke="#d9a54c" stroke-width="9" stroke-linecap="round"/>
                    <path d="M 268 112 A 52 52 0 0 1 362 122" fill="none" stroke="#d9a54c" stroke-width="9" stroke-linecap="round"/>
                    <text x="58" y="84" fill="#fef3c7" font-size="11" font-weight="700" letter-spacing="0.05em">SKÆRMENE</text>
                </g>

                <!-- Styret (klikbar) -->
                <g class="if-bike-part" data-part="styret" opacity="${e.bikePart==="styret"||e.bikePart==="den"?"1":"0.42"}">
                    <line x1="260" y1="82" x2="248" y2="46" stroke="#e2e8f0" stroke-width="5.5" stroke-linecap="round"/>
                    <path d="M 232 46 L 266 42 Q 282 42 282 56" fill="none" stroke="#7ec4ce" stroke-width="8" stroke-linecap="round"/>
                    <text x="278" y="34" fill="#7ec4ce" font-size="11" font-weight="700" letter-spacing="0.05em">STYRET</text>
                </g>

                <!-- Bevægelig kameralinse-ramme -->
                <rect x="${a.box.x}" y="${a.box.y}" width="${a.box.w}" height="${a.box.h}" rx="6" fill="none" stroke="${d}" stroke-width="2" stroke-dasharray="6 4"/>
                <circle cx="${a.box.dotX}" cy="${a.box.dotY}" r="4.5" fill="${d}"/>
                <text x="14" y="20" fill="#94a3b8" font-size="10" font-weight="700" letter-spacing="0.06em">${a.caption}</text>
            </svg>
        `,n.querySelectorAll("[data-part]").forEach(b=>{b.onclick=()=>{e.bikePart=b.dataset.part,$(),p()}});const j=document.createElement("div");return j.innerHTML=`
            <div class="if-kicker" style="color:${a.isBad?"#f87171":"#7ec4ce"};">${a.tag}</div>
            <div style="font-size:1.25rem;font-weight:700;color:#f8fafc;line-height:1.45;margin:0.35rem 0 0.7rem;">${a.sentenceHtml}</div>
            <div class="if-note ${a.isBad?"is-bad":"is-ok"}" style="margin-top:0;">${a.note}</div>
        `,l.appendChild(n),l.appendChild(j),t.appendChild(l),t}function X(){const t=document.createElement("section");t.className="if-card",t.id="if-sec-4",t.innerHTML=`
            <div class="if-kicker">04 · Kognitive perspektivvalg</div>
            <h2 class="if-h2">Sprogets små valg skifter mellem film, foto og afstand</h2>
            <p class="if-p">Ikke kun ordstillingen styrer billedet i læserens hoved — også valget af hjælpeverbum, præposition og tid skifter kameravinkel. Hvert kort linker direkte videre til <strong>Grammatik – min sansning af verden</strong>.</p>
        `;const a=document.createElement("div");return a.className="if-pic-grid",Yt.forEach(m=>{const l=e.picModes[m.id]||"a",n=document.createElement("article");if(n.className="if-pic-card",n.innerHTML=`
                <div class="if-kicker" style="margin:0;">${m.indexLabel}</div>
                <strong style="font-size:1.02rem;color:#f8fafc;">${m.title}</strong>
                <div class="if-btn-row">
                    <button type="button" class="if-pill-btn ${l==="a"?"active":""}" data-m="a">${m.aLabel}</button>
                    <button type="button" class="if-pill-btn ${l==="b"?"active":""}" data-m="b">${m.bLabel}</button>
                </div>
                <div class="if-pic-svg-wrap">${l==="a"?m.aSvg:m.bSvg}</div>
                <p style="margin:0;font-size:0.86rem;color:#cbd5e1;line-height:1.5;">${l==="a"?m.aText:m.bText}</p>
            `,n.querySelectorAll("[data-m]").forEach(d=>{d.onclick=()=>{e.picModes[m.id]=d.dataset.m,$(),p()}}),typeof i=="function"){const d=document.createElement("button");d.type="button",d.className="if-sansning-link",d.innerHTML=`<span>${m.sansningLabel}</span>${Ie}`,d.onclick=()=>i("grammatik_sansning",{subPath:m.sansningSub}),n.appendChild(d)}a.appendChild(n)}),t.appendChild(a),t}function I(){const t=document.createElement("section");t.className="if-card",t.id="if-sec-5";let a=0;Ve.forEach(S=>{const y=e.quizAnswers[S.id];typeof y=="number"&&S.options[y]?.correct&&a++}),e.builderCorrect&&a++;const m=Ve.length+1,l=Math.round(a/m*100),n=document.createElement("div");n.style.cssText="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:0.75rem;",n.innerHTML=`
            <div>
                <div class="if-kicker">05 · Redaktørens værksted</div>
                <h2 class="if-h2" style="margin:0;">Fiks flowet selv (${a} af ${m} løst)</h2>
            </div>
        `;const d=document.createElement("button");d.type="button",d.className="if-pill-btn",d.innerHTML=`${Wt}<span>Nulstil øvelser</span>`,d.onclick=()=>{e.quizAnswers={},e.builderPlaced=[null,null,null],e.builderChecked=!1,e.builderCorrect=!1,$(),p()},n.appendChild(d),t.appendChild(n);const j=document.createElement("div");j.className="if-progress-track",j.innerHTML=`<div class="if-progress-fill" style="width:${l}%"></div>`,t.appendChild(j),Ve.forEach(S=>{const y=e.quizAnswers[S.id],K=typeof y=="number",B=document.createElement("div");B.style.cssText="margin-top:1.15rem;padding-top:1rem;border-top:1px solid rgba(203,213,225,0.1);",B.innerHTML=`
                <div class="if-kicker">${S.chip}</div>
                <div style="font-size:0.98rem;color:#f8fafc;font-weight:600;">${S.prompt}</div>
            `;const s=document.createElement("div");if(s.className="if-option-list",S.options.forEach((w,u)=>{const E=document.createElement("button");E.type="button",E.className="if-opt-btn";let A="";K&&y===u&&(E.classList.add(w.correct?"is-correct":"is-wrong"),A=w.correct?"Rigtigt":"Prøv igen"),E.innerHTML=`<span>${w.text}</span><span style="font-size:0.75rem;font-weight:700;opacity:0.85;">${A}</span>`,E.onclick=()=>{e.quizAnswers[S.id]=u,$(),p()},s.appendChild(E)}),B.appendChild(s),K&&S.options[y]){const w=document.createElement("div");w.className=`if-note ${S.options[y].correct?"is-ok":"is-bad"}`,w.innerHTML=S.options[y].why,B.appendChild(w)}t.appendChild(B)});const b=document.createElement("div");b.style.cssText="margin-top:1.25rem;padding-top:1.1rem;border-top:1px solid rgba(203,213,225,0.14);",b.innerHTML=`
            <div class="if-kicker">Øvelse 5 · Byg selv</div>
            <div style="font-size:1rem;color:#f8fafc;font-weight:600;margin-bottom:0.35rem;">
                Sætning 1: «I går købte Ida <span class="if-hl-focus">en ny taske</span>.»
            </div>
            <p class="if-p" style="font-size:0.88rem;color:#94a3b8;">Klik på de 3 klodser i den rækkefølge, der griber stafetten forrest og sætter nyheden under projektøren til sidst.</p>
        `;const g=document.createElement("div");g.className="if-btn-row",g.style.marginTop="0.75rem",["c3","c1","c2"].forEach(S=>{const y=lt.find(s=>s.id===S),K=e.builderPlaced.includes(S),B=document.createElement("button");B.type="button",B.className="if-pill-btn",B.textContent=y.text,B.disabled=K,B.onclick=()=>{const s=e.builderPlaced.indexOf(null);s!==-1&&(e.builderPlaced[s]=S,e.builderChecked=!1,e.builderCorrect=!1,$(),p())},g.appendChild(B)}),b.appendChild(g);const c=document.createElement("div");c.className="if-builder-slots";const h=["1 · Indgang (Kendt)","2 · Verbum + hvem","3 · Projektør (Nyhed)"];for(let S=0;S<3;S++){const y=e.builderPlaced[S],K=y?lt.find(s=>s.id===y):null,B=document.createElement("button");B.type="button",B.className=`if-builder-drop ${K?"is-filled":""}`,B.innerHTML=`<span class="if-slot-num">${h[S]}</span><strong style="font-size:0.96rem;">${K?K.text:"Klik på en klods ovenfor…"}</strong>`,B.onclick=()=>{e.builderPlaced[S]=null,e.builderChecked=!1,e.builderCorrect=!1,$(),p()},c.appendChild(B)}b.appendChild(c);const r=document.createElement("div");r.className="if-btn-row";const C=document.createElement("button");C.type="button",C.className="if-primary-btn",C.textContent="Tjek min sætning",C.disabled=e.builderPlaced.includes(null),C.onclick=()=>{e.builderChecked=!0,e.builderCorrect=e.builderPlaced[0]==="c1"&&e.builderPlaced[1]==="c2"&&e.builderPlaced[2]==="c3",$(),p()};const P=document.createElement("button");if(P.type="button",P.className="if-pill-btn",P.textContent="Tøm hylderne",P.onclick=()=>{e.builderPlaced=[null,null,null],e.builderChecked=!1,e.builderCorrect=!1,$(),p()},r.appendChild(C),r.appendChild(P),b.appendChild(r),e.builderChecked){const S=document.createElement("div");S.className=`if-note ${e.builderCorrect?"is-ok":"is-bad"}`,S.innerHTML=e.builderCorrect?"<strong>Perfekt flow!</strong> «Den» griber tasken i indgangen, «bruger hun» holder ro i midten, og nyheden «i skolen hver dag» lander under projektøren.":"Prøv igen: Start med det kendte «Den» på plads 1, sæt «bruger hun» i midten, og gem nyheden «i skolen hver dag» til sidst.",b.appendChild(S)}return t.appendChild(b),t}function k(){const t=document.createElement("section");t.className="if-card",t.id="if-sec-6";const a=Fe[e.doctorIdx]||Fe[0],m=e.doctorSeg[e.doctorIdx],l=e.doctorStatus[e.doctorIdx],n=document.createElement("div");n.style.cssText="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:0.75rem;",n.innerHTML=`
            <div>
                <div class="if-kicker">06 · Tekst-doktoren</div>
                <h2 class="if-h2" style="margin:0;">Find sætningen der knækker flowet, og vælg kuren</h2>
            </div>
        `;const d=document.createElement("div");d.className="if-btn-row",Fe.forEach((g,c)=>{const h=document.createElement("button");h.type="button",h.className=`if-pill-btn ${e.doctorIdx===c?"active":""}`,h.textContent=`${e.doctorStatus[c]==="correct"?"✓ ":""}Case ${c+1}`,h.onclick=()=>{e.doctorIdx=c,$(),p()},d.appendChild(h)}),n.appendChild(d),t.appendChild(n);const j=document.createElement("div");j.className="if-kicker",j.style.marginTop="0.9rem",j.textContent=a.title,t.appendChild(j);const b=document.createElement("div");if(b.className="if-doc-passage",a.segments.forEach((g,c)=>{const h=document.createElement("button");h.type="button",h.className="if-doc-seg",l==="correct"&&g.isBug?h.classList.add("is-fixed"):m===g.id&&h.classList.add("is-selected"),h.textContent=g.text,h.onclick=()=>{e.doctorSeg[e.doctorIdx]=g.id,delete e.doctorStatus[e.doctorIdx],$(),p()},b.appendChild(h),c===0&&b.appendChild(document.createTextNode(" "))}),t.appendChild(b),typeof m!="number"){const g=document.createElement("p");g.className="if-p",g.style.fontSize="0.9rem",g.style.color="#94a3b8",g.textContent="Trin 1: Klik direkte på den sætning i teksten ovenfor, hvor flowet knækker.",t.appendChild(g)}else{const g=document.createElement("p");g.className="if-p",g.style.fontWeight="600",g.textContent="Trin 2: Hvad er problemet i den sætning, du klikkede på?",t.appendChild(g);const c=document.createElement("div");c.className="if-option-list",a.diagnoses.forEach(h=>{const r=document.createElement("button");r.type="button",r.className="if-opt-btn",r.textContent=h.text,r.onclick=()=>{const C=a.segments.find(P=>P.id===m);e.doctorStatus[e.doctorIdx]=C&&C.isBug&&h.correct?"correct":"wrong",$(),p()},c.appendChild(r)}),t.appendChild(c)}if(l==="correct"){const g=document.createElement("div");g.className="if-note is-ok",g.innerHTML=`
                <strong>Rigtig diagnose!</strong> ${a.explain}
                <div style="margin-top:0.65rem;padding-top:0.65rem;border-top:1px solid rgba(203,213,225,0.14);font-size:1rem;color:#f8fafc;">
                    <span class="if-kicker" style="display:block;margin-bottom:0.25rem;">Kureret tekst med godt flow:</span>
                    ${a.fixedHtml}
                </div>
            `,t.appendChild(g)}else if(l==="wrong"){const g=document.createElement("div");g.className="if-note is-bad",g.innerHTML="<strong>Ikke helt endnu:</strong> Tjek både, om du har klikket på sætning 2 (hvor fejlen opstår), og om din diagnose peger på stafetten eller projektøren.",t.appendChild(g)}return t}function T(){const t=document.createElement("section");t.className="if-card",t.id="if-sec-7",t.innerHTML=`
            <div class="if-kicker">07 · Klar til din egen tekst</div>
            <h2 class="if-h2">Fire hurtige tjek før du trykker send</h2>
            <p class="if-p">Ving punkterne af, når du læser din egen tekst igennem i Skriveværkstedet.</p>
        `;const a=document.createElement("div");if(a.className="if-check-grid",Xt.forEach(m=>{const l=!!e.checklist[m.id],n=document.createElement("button");n.type="button",n.className=`if-check-item ${l?"is-checked":""}`,n.innerHTML=`
                <span class="if-check-box">${l?Ut:""}</span>
                <div>
                    <strong style="display:block;font-size:0.94rem;color:#f8fafc;margin-bottom:2px;">${m.title}</strong>
                    <span style="font-size:0.84rem;color:#94a3b8;line-height:1.45;">${m.desc}</span>
                </div>
            `,n.onclick=()=>{e.checklist[m.id]=!l,$(),p()},a.appendChild(n)}),t.appendChild(a),typeof H=="function"){const m=document.createElement("div");m.style.marginTop="1.1rem";const l=document.createElement("button");l.type="button",l.className="if-primary-btn",l.innerHTML=`${qt}<span>Brug grebene i Skriveværkstedet</span>${Ie}`,l.onclick=()=>H(),m.appendChild(l),t.appendChild(m)}return t}p()}const Tt="sh_argumentation_v1",dt='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',tr='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>',ct={good:{label:"Med kendt krog — stafetten bliver grebet",html:`
            <p class="arg-prose">
                Jeg tager <span class="arg-hl-new">bussen</span> på arbejde hver morgen.
                <span class="arg-hl-known">Bussen</span> kører lige uden for min dør, <span class="arg-hl-bridge">så</span> jeg sparer meget tid.
                <span class="arg-hl-known">Den ekstra tid</span> bruger jeg på at drikke en rolig kop kaffe.
            </p>
            <p class="arg-hint">Slutningen af sætning 1 (<em>bussen</em>) bliver starten på sætning 2. Slutningen af sætning 2 (<em>meget tid</em>) bliver starten på sætning 3.</p>
        `},bad:{label:"Uden krog — sætningerne hopper",html:`
            <p class="arg-prose">
                Jeg arbejder på et kontor. En bil er dyr i benzin. En kop kaffe smager godt om morgenen. Bussen stopper klokken otte.
            </p>
            <p class="arg-hint">Her mangler den kendte krog. Hver sætning starter med noget helt nyt, og læseren må selv gætte sammenhængen.</p>
        `}},He={tailwind:{label:"1. Medvind (så / fordi)",title:"Medvind & dominospil: «Jeg fik fri tidligt, så jeg købte ind.»",desc:"Én begivenhed skubber næste begivenhed fremad — præcis som når den første dominobrik vælter den næste. Bindeord som <strong>så</strong> og <strong>fordi</strong> viser den direkte kraft.",svg:`
            <rect x="16" y="16" width="728" height="178" rx="14" fill="#101419" stroke="rgba(203,213,225,0.16)" stroke-width="1.5"/>
            <rect x="52" y="60" width="215" height="86" rx="12" fill="rgba(43,110,120,0.22)" stroke="#4c9ba6" stroke-width="1.8"/>
            <text x="159" y="98" text-anchor="middle" fill="#f8fafc" font-size="15" font-weight="700">Jeg fik fri tidligt</text>
            <text x="159" y="122" text-anchor="middle" fill="#7ec4ce" font-size="12">(Kraften / Grunden)</text>

            <line x1="282" y1="103" x2="438" y2="103" stroke="#4c9ba6" stroke-width="4.5" stroke-linecap="round"/>
            <polygon points="438,92 464,103 438,114" fill="#4c9ba6"/>
            <rect x="336" y="62" width="66" height="28" rx="14" fill="#e2e8f0"/>
            <text x="369" y="81" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="700">så</text>

            <rect x="478" y="60" width="228" height="86" rx="12" fill="rgba(217,165,76,0.16)" stroke="#d9a54c" stroke-width="1.8"/>
            <text x="592" y="98" text-anchor="middle" fill="#f8fafc" font-size="15" font-weight="700">jeg købte ind</text>
            <text x="592" y="122" text-anchor="middle" fill="#fef3c7" font-size="12">(Resultatet)</text>
        `},wall:{label:"2. Muren (men)",title:"Muren stopper dig: «Jeg ville cykle, men mit dæk var fladt.»",desc:"Du har en kraft og en plan fremad, men møder en modkraft. Ordet <strong>men</strong> sætter en tydelig mur op foran planen.",svg:`
            <rect x="16" y="16" width="728" height="178" rx="14" fill="#101419" stroke="rgba(203,213,225,0.16)" stroke-width="1.5"/>
            <rect x="52" y="60" width="205" height="86" rx="12" fill="rgba(43,110,120,0.22)" stroke="#4c9ba6" stroke-width="1.8"/>
            <text x="154" y="98" text-anchor="middle" fill="#f8fafc" font-size="15" font-weight="700">Jeg ville cykle</text>
            <text x="154" y="122" text-anchor="middle" fill="#7ec4ce" font-size="12">(Planen fremad)</text>

            <line x1="270" y1="103" x2="364" y2="103" stroke="#4c9ba6" stroke-width="4.5" stroke-linecap="round"/>
            <polygon points="364,93 386,103 364,113" fill="#4c9ba6"/>

            <rect x="394" y="42" width="26" height="126" rx="5" fill="#d96b6b"/>
            <rect x="371" y="12" width="72" height="26" rx="13" fill="#e2e8f0"/>
            <text x="407" y="30" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="700">men</text>

            <rect x="444" y="60" width="262" height="86" rx="12" fill="rgba(217,107,107,0.14)" stroke="#d96b6b" stroke-width="1.8"/>
            <text x="575" y="98" text-anchor="middle" fill="#f8fafc" font-size="15" font-weight="700">mit dæk var fladt</text>
            <text x="575" y="122" text-anchor="middle" fill="#fecaca" font-size="12">(Muren stopper turen)</text>
        `},breakthrough:{label:"3. Gennembrud (selvom … alligevel)",title:"Gennembruddet: «Selvom det blæser meget, går jeg alligevel en tur.»",desc:"<strong>Selvom</strong> viser muren (vinden). Men din egen vilje er stærkere! Ordet <strong>alligevel</strong> viser gennembruddet, hvor du kommer hen over muren.",svg:`
            <rect x="16" y="16" width="728" height="178" rx="14" fill="#101419" stroke="rgba(203,213,225,0.16)" stroke-width="1.5"/>
            <rect x="52" y="60" width="215" height="86" rx="12" fill="rgba(217,107,107,0.14)" stroke="#d96b6b" stroke-width="1.8"/>
            <text x="159" y="98" text-anchor="middle" fill="#f8fafc" font-size="15" font-weight="700">Selvom det blæser</text>
            <text x="159" y="122" text-anchor="middle" fill="#fecaca" font-size="12">(Muren er der)</text>

            <rect x="330" y="54" width="20" height="106" rx="5" fill="#d96b6b" opacity="0.45"/>
            <path d="M 282 104 Q 340 40 436 104" fill="none" stroke="#5eead4" stroke-width="4.5" stroke-linecap="round"/>
            <polygon points="432,92 456,108 426,114" fill="#5eead4"/>
            <rect x="308" y="30" width="98" height="28" rx="14" fill="#e2e8f0"/>
            <text x="357" y="49" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="700">alligevel</text>

            <rect x="468" y="60" width="238" height="86" rx="12" fill="rgba(43,110,120,0.24)" stroke="#4c9ba6" stroke-width="1.8"/>
            <text x="587" y="98" text-anchor="middle" fill="#f8fafc" font-size="15" font-weight="700">går jeg en tur</text>
            <text x="587" y="122" text-anchor="middle" fill="#7ec4ce" font-size="12">(Gennembruddet!)</text>
        `}},gt={for:{leftBadge:"1. Konklusion først",leftText:"De er hjemme,",bridge:"for",rightBadge:"2. Grunden bagefter",rightText:"lyset er tændt i stuen.",note:"Med <strong>for</strong> siger du først din konklusion og kigger bagefter bagud på beviset. («For» kan aldrig stå helt først i sætningen.)"},saa:{leftBadge:"1. Grunden først",leftText:"Lyset er tændt i stuen,",bridge:"så",rightBadge:"2. Konklusion bagefter",rightText:"de er hjemme.",note:"Med <strong>så</strong> starter du med det, du ser (grunden), og peger frem mod din konklusion."}},Ct=[{id:"ex1_0",prompt:"___ det regner meget, cykler jeg alligevel på arbejde.",choices:["Selvom (muren)","Fordi (grunden)","Så (resultatet)"],correct:0,explainOk:"Rigtigt! «Selvom» viser muren (regnen), som du bryder igennem med «alligevel».",explainBad:"Regn er en forhindring (en mur), og «alligevel» viser et gennembrud — derfor «Selvom»."},{id:"ex1_1",prompt:"Peter glemte sin nøgle derhjemme, ___ han kunne ikke komme ind.",choices:["så (medvind / resultat)","selvom (mur)","for (kigger bagud)"],correct:0,explainOk:"Præcis! Den glemte nøgle skubber til resultatet som et dominospil — derfor «så».",explainBad:"Først glemte han nøglen, og resultatet er, at han ikke kan komme ind. Det peger fremad med «så»."},{id:"ex1_2",prompt:"Jeg vil gerne lave kaffe, ___ vi har ikke mere mælk.",choices:["men (mur / stop)","fordi (grund)","så (resultat)"],correct:0,explainOk:"Helt rigtigt! Manglende mælk stopper planen — det er muren med «men».",explainBad:"Planen (kaffe) møder et stop (ingen mælk). Det kræver «men»."},{id:"ex1_3",prompt:"Mette var meget træt efter arbejde. Hun gik ___ med til festen.",choices:["alligevel (gennembrud)","fordi (grund)","så (resultat)"],correct:0,explainOk:"Flot! Selvom hun var træt (muren), brød hun igennem og tog af sted «alligevel».",explainBad:"Træthed burde stoppe hende, men hun går med på trods af det. Det er gennembruddet «alligevel»."},{id:"ex1_4",prompt:"Jeg tager min varme jakke på, ___ det er koldt udenfor.",choices:["fordi (grunden)","selvom (muren)","alligevel (gennembrud)"],correct:0,explainOk:"Ja! Kulden er grunden til jakken — ren medvind med «fordi».",explainBad:"Kulde og varm jakke arbejder sammen (ikke imod hinanden) — brug «fordi»."}],Dt=[{id:"ex3_0",prompt:"Bussen kom ikke, ___ jeg måtte gå hele vejen til stationen.",choices:["så","for","fordi"],correct:0,explainOk:"Rigtigt! Først grunden (ingen bus), så resultatet (gå til stationen) = «så».",explainBad:"«Jeg måtte gå» er resultatet til sidst — derfor «så»."},{id:"ex3_1",prompt:"Jeg tager en paraply med, ___ det ser ud til regn.",choices:["for","så","da"],correct:0,explainOk:"Flot! Først handlingen/konklusionen, og bagefter grunden med «for».",explainBad:"Her kommer grunden til sidst efter et komma — «for» peger bagud på beviset."},{id:"ex3_2",prompt:"Læreren spørger: «Hvorfor kom du for sent?» — «___ mit vækkeur ikke ringede.»",choices:["Fordi","Da","For"],correct:0,explainOk:"Helt rigtigt! Et direkte svar på «Hvorfor?» skal altid bruge «Fordi».",explainBad:"På et «Hvorfor?»-spørgsmål kan man ikke svare med «Da» eller «For» — brug «Fordi»."},{id:"ex3_3",prompt:"___ klokken allerede er ti, må vi hellere sige godnat nu.",choices:["Da","For","Så"],correct:0,explainOk:"Ja! «Da» står roligt forrest med baggrunden. («For» og «Så» må aldrig stå først).",explainBad:"«For» og «Så» kan aldrig stå helt forrest som bindeord for en grund. Brug «Da»."},{id:"ex3_4",context:"Ordstilling (Hvem: jeg · Handling: kan):",prompt:"Jeg bliver hjemme i dag, for jeg ___ på arbejde.",choices:["kan ikke tage","ikke kan tage"],correct:0,explainOk:"Perfekt! Efter «for» står ordene normalt: subjekt (jeg) → verbum (kan) → ikke.",explainBad:"Ved «for» og «så» står verbet (kan) før «ikke»."},{id:"ex3_5",context:"Ordstilling (Hvem: jeg · Handling: kan):",prompt:"Jeg bliver hjemme i dag, fordi jeg ___ på arbejde.",choices:["kan ikke tage","ikke kan tage"],correct:1,explainOk:"Super! Efter «fordi» hopper «ikke» ind mellem subjekt (jeg) og verbum (kan): «fordi jeg ikke kan».",explainBad:"Efter «fordi», «da» og «selvom» står «ikke» før verbet: «ikke kan tage»."}],Ht=[{id:"ex4_0",context:"Far vækker sin søn, der stadig vil sove videre:",prompt:"«Skynd dig! Klokken er ___ næsten otte, du kommer for sent!»",choices:["altså","ellers","godt"],correct:0,explainOk:"Rigtigt! «Altså» giver et venligt skub for at få den anden til at ændre sin plan.",explainBad:"Her vil faren skubbe til sønnens plan om at sove videre — brug «altså»."},{id:"ex4_1",context:"Ven på café: «Nej tak, jeg vil ikke have suppe.»",prompt:"Du svarer: «Den smager ___ rigtig godt — der er frisk brød til!»",choices:["ellers","altså","godt"],correct:0,explainOk:"Præcis! «Ellers» svarer på et nej med et lokkende modargument.",explainBad:"Når den anden har sagt nej, og du giver et modargument, bruger man «ellers»."},{id:"ex4_2",context:"Nabo: «Du tror vist ikke, at jeg forstår dit problem.»",prompt:"Du svarer: «Jo, jeg forstår ___, at du havde meget travlt i går.»",choices:["godt","ellers","da"],correct:0,explainOk:"Helt rigtigt! «Godt» fjerner den andens tvivl («Jeg forstår dig skam!»).",explainBad:"Når du fjerner tvivl om, hvad du forstår eller kan, bruger du «godt»."},{id:"ex4_3",context:"Kollega: «Læser du aldrig danske nyheder?»",prompt:"Du svarer: «Jo, jeg læser ___ nyheder på nettet hver morgen.»",choices:["da","ellers","altså"],correct:0,explainOk:"Flot! «Da» svarer bestemt tilbage på en forkert tanke.",explainBad:"Her siger du bestemt imod en påstand om dig selv — brug «da»."},{id:"ex4_4",context:"Ven: «Alle unge kigger kun ned i deres telefon hele dagen.»",prompt:"Du svarer blødt: «Der er ___ også mange unge, der elsker at læse bøger.»",choices:["nu","ellers","godt"],correct:0,explainOk:"Super! «Nu» er en blid, høflig måde at give et lille modsynspunkt på.",explainBad:"Til en blød indvending mod en stor påstand passer «nu» rigtig godt."}],pt=[{key:"ex1",tasks:Ct},{key:"ex3",tasks:Dt},{key:"ex4",tasks:Ht}];function rr(){try{const _=localStorage.getItem(Tt);if(_)return JSON.parse(_)}catch{}return{}}function nr(_){try{localStorage.setItem(Tt,JSON.stringify(_))}catch{}}function ir(_,D={}){const{onOpenWriteTab:i,onGoToDu3Modul4:H}=D;if(_.innerHTML="",!document.getElementById("arg-workshop-styles")){const V=document.createElement("style");V.id="arg-workshop-styles",V.textContent=`
            .arg-root {
                max-width: 920px;
                margin: 0 auto;
                display: flex;
                flex-direction: column;
                gap: 1.5rem;
                color: #e2e8f0;
                font-family: 'Outfit', system-ui, -apple-system, sans-serif;
            }
            .arg-card {
                background: #151a21;
                border: 1px solid rgba(203, 213, 225, 0.13);
                border-radius: 16px;
                padding: 1.45rem 1.6rem;
            }
            .arg-kicker {
                font-size: 0.72rem;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.07em;
                color: #7ec4ce;
                margin-bottom: 0.3rem;
            }
            .arg-h2 {
                margin: 0 0 0.45rem;
                font-size: 1.36rem;
                font-weight: 700;
                color: #f8fafc;
                line-height: 1.24;
            }
            .arg-p {
                margin: 0;
                font-size: 0.95rem;
                color: #cbd5e1;
                line-height: 1.6;
                max-width: 68ch;
            }
            .arg-btn-row {
                display: flex;
                flex-wrap: wrap;
                gap: 0.5rem;
                align-items: center;
                margin-top: 0.9rem;
            }
            .arg-pill {
                display: inline-flex;
                align-items: center;
                gap: 0.38rem;
                background: #1a212b;
                color: #94a3b8;
                border: 1px solid rgba(203, 213, 225, 0.14);
                border-radius: 999px;
                padding: 0.44rem 0.92rem;
                font-size: 0.83rem;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.16s ease;
            }
            .arg-pill:hover { color: #f8fafc; border-color: rgba(203, 213, 225, 0.32); }
            .arg-pill.active { background: #e2e8f0; color: #0f172a; border-color: #e2e8f0; }
            .arg-primary-btn {
                display: inline-flex;
                align-items: center;
                gap: 0.45rem;
                background: #2b6e78;
                color: #f8fafc;
                border: 1px solid #3d8b96;
                border-radius: 10px;
                padding: 0.56rem 1.08rem;
                font-size: 0.88rem;
                font-weight: 700;
                cursor: pointer;
            }
            .arg-primary-btn:hover { background: #35838f; }
            .arg-grid-3 {
                display: grid;
                grid-template-columns: repeat(3, minmax(0, 1fr));
                gap: 0.75rem;
                margin-top: 1rem;
            }
            @media (max-width: 720px) { .arg-grid-3 { grid-template-columns: 1fr; } }
            .arg-grid-2 {
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 0.85rem;
                margin-top: 1rem;
            }
            @media (max-width: 680px) { .arg-grid-2 { grid-template-columns: 1fr; } }
            .arg-subcard {
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.13);
                border-radius: 12px;
                padding: 1rem 1.1rem;
                display: flex;
                flex-direction: column;
                gap: 0.35rem;
            }
            .arg-subcard.is-petrol { border-color: rgba(76, 155, 166, 0.45); background: rgba(43, 110, 120, 0.12); }
            .arg-subcard.is-warn { border-color: rgba(217, 107, 107, 0.42); background: rgba(217, 107, 107, 0.08); }
            .arg-subcard.is-gold { border-color: rgba(217, 165, 76, 0.4); background: rgba(217, 165, 76, 0.09); }
            .arg-num {
                font-size: 1.35rem;
                font-weight: 800;
                color: #7ec4ce;
                line-height: 1;
            }
            .arg-prose {
                margin: 0;
                font-size: 1.02rem;
                line-height: 1.75;
                color: #f1f5f9;
            }
            .arg-hint {
                margin: 0.45rem 0 0;
                font-size: 0.86rem;
                color: #94a3b8;
                line-height: 1.5;
            }
            .arg-hl-known {
                background: rgba(43, 110, 120, 0.28);
                border: 1px solid #4c9ba6;
                color: #e0f7fa;
                padding: 0.06rem 0.42rem;
                border-radius: 6px;
                font-weight: 700;
            }
            .arg-hl-new {
                background: rgba(217, 165, 76, 0.2);
                border: 1px solid #d9a54c;
                color: #fef3c7;
                padding: 0.06rem 0.42rem;
                border-radius: 6px;
                font-weight: 700;
            }
            .arg-hl-bridge {
                background: #e2e8f0;
                color: #0f172a;
                padding: 0.06rem 0.48rem;
                border-radius: 999px;
                font-weight: 700;
            }
            .arg-table-wrap {
                overflow-x: auto;
                margin-top: 0.9rem;
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.13);
                border-radius: 12px;
            }
            .arg-table {
                width: 100%;
                border-collapse: collapse;
                text-align: left;
                font-size: 0.9rem;
            }
            .arg-table th {
                font-size: 0.72rem;
                text-transform: uppercase;
                letter-spacing: 0.06em;
                color: #94a3b8;
                padding: 0.7rem 0.95rem;
                border-bottom: 1px solid rgba(203, 213, 225, 0.15);
            }
            .arg-table td {
                padding: 0.75rem 0.95rem;
                border-bottom: 1px solid rgba(203, 213, 225, 0.08);
                color: #e2e8f0;
                vertical-align: top;
            }
            .arg-table tr:last-child td { border-bottom: 0; }
            .arg-ex-wrap {
                margin-top: 1.2rem;
                padding-top: 1.05rem;
                border-top: 1px solid rgba(203, 213, 225, 0.12);
            }
            .arg-task {
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.13);
                border-radius: 12px;
                padding: 0.9rem 1.05rem;
                margin-top: 0.65rem;
            }
            .arg-task.is-ok { border-color: rgba(76, 155, 166, 0.55); background: rgba(43, 110, 120, 0.12); }
            .arg-task.is-bad { border-color: rgba(217, 107, 107, 0.5); background: rgba(217, 107, 107, 0.08); }
            .arg-opt {
                background: #1a212b;
                color: #e2e8f0;
                border: 1px solid rgba(203, 213, 225, 0.18);
                border-radius: 999px;
                padding: 0.45rem 0.9rem;
                font-size: 0.86rem;
                font-weight: 600;
                cursor: pointer;
            }
            .arg-opt:hover { border-color: rgba(203, 213, 225, 0.4); }
            .arg-opt.picked-ok { background: #2b6e78; border-color: #4c9ba6; color: #f8fafc; }
            .arg-opt.picked-bad { background: rgba(217, 107, 107, 0.28); border-color: #d96b6b; color: #fecaca; }
            .arg-fb {
                margin-top: 0.6rem;
                font-size: 0.86rem;
                padding: 0.55rem 0.8rem;
                border-radius: 8px;
                line-height: 1.45;
            }
            .arg-fb.ok { background: rgba(43, 110, 120, 0.2); border-left: 3px solid #4c9ba6; color: #e0f7fa; }
            .arg-fb.bad { background: rgba(217, 107, 107, 0.14); border-left: 3px solid #d96b6b; color: #fecaca; }
            .arg-progress-track {
                height: 8px;
                border-radius: 999px;
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.14);
                overflow: hidden;
                margin-top: 0.65rem;
            }
            .arg-progress-fill { height: 100%; background: #2b6e78; transition: width 0.25s ease; }
        `,document.head.appendChild(V)}const x=rr(),e={hookMode:x.hookMode||"good",forceMode:x.forceMode||"tailwind",mirrorMode:x.mirrorMode||"for",answers:x.answers||{}};function $(){nr(e)}function p(V){return V.reduce((X,I)=>X+(e.answers[I.id]===I.correct?1:0),0)}function z(V,X,I){const k=p(I),T=document.createElement("div");return T.className="arg-ex-wrap",T.innerHTML=`
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
                <div>
                    <div class="arg-kicker" style="margin:0;">${X}</div>
                    <strong style="font-size:1.02rem;color:#f8fafc;">${V}</strong>
                </div>
                <span style="font-size:0.8rem;font-weight:700;color:#7ec4ce;">${k} / ${I.length} rigtige</span>
            </div>
        `,I.forEach((t,a)=>{const m=e.answers[t.id],l=typeof m=="number",n=l&&m===t.correct,d=document.createElement("div");d.className=`arg-task ${l?n?"is-ok":"is-bad":""}`;let j=t.prompt||t.sentence||"";if(l&&n&&t.repaired)j=t.repaired;else if(j.includes("___")){const g=l?t.choices[m].split(" (")[0]:"___";j=j.replace("___",`<span class="arg-hl-known">${g}</span>`)}d.innerHTML=`
                ${t.context?`<div style="font-size:0.82rem;color:#94a3b8;margin-bottom:0.25rem;">${t.context}</div>`:""}
                <div style="font-size:0.96rem;color:#f8fafc;font-weight:600;line-height:1.5;">${a+1}. ${j}</div>
            `;const b=document.createElement("div");if(b.className="arg-btn-row",b.style.marginTop="0.55rem",t.choices.forEach((g,c)=>{const h=document.createElement("button");h.type="button",h.className="arg-opt",l&&m===c&&h.classList.add(c===t.correct?"picked-ok":"picked-bad"),h.textContent=g,h.onclick=()=>{e.answers[t.id]=c,$(),N()},b.appendChild(h)}),d.appendChild(b),l){const g=document.createElement("div");g.className=`arg-fb ${n?"ok":"bad"}`,g.textContent=n?t.explainOk:t.explainBad,d.appendChild(g)}T.appendChild(d)}),T}function N(){_.innerHTML="";const V=document.createElement("div");V.className="arg-root";const X=pt.reduce((w,u)=>w+u.tasks.length,0),I=pt.reduce((w,u)=>w+p(u.tasks),0),k=Math.round(I/X*100),T=document.createElement("section");T.className="arg-card";const t=document.createElement("div");t.style.cssText="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:0.75rem;",t.innerHTML=`
            <div>
                <div class="arg-kicker">3 · Argumentation · Fra flere sætninger til overbevisende tekst</div>
                <h2 class="arg-h2">Skriv så læseren følger med — og bliver overbevist</h2>
                <p class="arg-p">
                    Nu bygger vi oven på <strong>Plads 1</strong> og <strong>Informationsflow</strong>: Brug kroppens egne billeder af <strong>medvind, mur og gennembrud</strong>, styr retningen med <em>for, så, fordi, da</em>, og svar på læserens tanker med små danske samtaleord.
                </p>
            </div>
        `;const a=document.createElement("button");a.type="button",a.className="arg-pill",a.innerHTML=`${tr}<span>Nulstil (${I}/${X})</span>`,a.onclick=()=>{e.answers={},$(),N()},t.appendChild(a),T.appendChild(t);const m=document.createElement("div");m.className="arg-progress-track",m.innerHTML=`<div class="arg-progress-fill" style="width:${k}%"></div>`,T.appendChild(m);const l=document.createElement("div");l.className="arg-btn-row",[["arg-1","1. Læserens hjerne"],["arg-2","2. Kræfter i sproget"],["arg-3","3. For, så, fordi, da"],["arg-4","4. Små samtaleord"]].forEach(([w,u])=>{const E=document.createElement("button");E.type="button",E.className="arg-pill",E.textContent=u,E.onclick=()=>{const A=V.querySelector("#"+w);A&&A.scrollIntoView({behavior:"smooth",block:"start"})},l.appendChild(E)}),T.appendChild(l),V.appendChild(T);const n=document.createElement("section");n.className="arg-card",n.id="arg-1",n.innerHTML=`
            <div class="arg-kicker">01 · Samspil med modtageren</div>
            <h2 class="arg-h2">Læseren tjekker tre ting — og leder efter en kendt krog</h2>
            <p class="arg-p">God argumentation er et møde mellem dig og læseren. Når læseren skal stole på din mening, tjekker hjernen automatisk tre enkle spørgsmål:</p>
            <div class="arg-grid-3">
                <div class="arg-subcard is-gold">
                    <span class="arg-num">01</span>
                    <strong style="color:#f8fafc;">Er det sandt?</strong>
                    <span style="font-size:0.86rem;color:#cbd5e1;line-height:1.5;">Passer dine fakta? Siger du «bussen er altid forsinket», men den kun var sen én gang, mister du tillid.</span>
                </div>
                <div class="arg-subcard is-petrol">
                    <span class="arg-num">02</span>
                    <strong style="color:#f8fafc;">Mener du det ærligt?</strong>
                    <span style="font-size:0.86rem;color:#cbd5e1;line-height:1.5;">Når du er ærlig om både fordele og ulemper, lytter læseren meget bedre.</span>
                </div>
                <div class="arg-subcard is-gold">
                    <span class="arg-num">03</span>
                    <strong style="color:#f8fafc;">Er det rimeligt?</strong>
                    <span style="font-size:0.86rem;color:#cbd5e1;line-height:1.5;">Et stærkt argument tænker også på, hvordan andre oplever situationen.</span>
                </div>
            </div>
        `;const d=document.createElement("div");d.className="arg-btn-row",d.style.marginTop="1.1rem",[["good","Med kendt krog (klart)"],["bad","Uden krog (forvirrende)"]].forEach(([w,u])=>{const E=document.createElement("button");E.type="button",E.className=`arg-pill ${e.hookMode===w?"active":""}`,E.textContent=u,E.onclick=()=>{e.hookMode=w,$(),N()},d.appendChild(E)}),n.appendChild(d);const j=document.createElement("div");j.className=`arg-subcard ${e.hookMode==="good"?"is-petrol":"is-warn"}`,j.style.marginTop="0.65rem";const b=ct[e.hookMode]||ct.good;j.innerHTML=`<div class="arg-kicker" style="margin:0;">${b.label}</div>${b.html}`,n.appendChild(j),V.appendChild(n);const g=document.createElement("section");g.className="arg-card",g.id="arg-2";const c=He[e.forceMode]||He.tailwind;g.innerHTML=`
            <div class="arg-kicker">02 · Kroppens logik</div>
            <h2 class="arg-h2">Årsag og modstand er kræfter i bevægelse</h2>
            <p class="arg-p">Ord som <em>så, fordi, men, selvom</em> og <em>alligevel</em> følger kroppens fysik: noget skubber os fremad (<strong>medvind</strong>), noget stopper os (<strong>muren</strong>), eller vi kommer igennem trods modstand (<strong>gennembrud</strong>).</p>
        `;const h=document.createElement("div");h.className="arg-btn-row",Object.keys(He).forEach(w=>{const u=document.createElement("button");u.type="button",u.className=`arg-pill ${e.forceMode===w?"active":""}`,u.textContent=He[w].label,u.onclick=()=>{e.forceMode=w,$(),N()},h.appendChild(u)}),g.appendChild(h);const r=document.createElement("div");r.style.cssText="margin-top:0.85rem;",r.innerHTML=`
            <svg viewBox="0 0 760 210" width="100%" style="display:block;" role="img" aria-label="Kraftdiagram">${c.svg}</svg>
            <div class="arg-subcard" style="margin-top:0.65rem;">
                <strong style="color:#f8fafc;font-size:1rem;">${c.title}</strong>
                <p class="arg-p" style="font-size:0.9rem;">${c.desc}</p>
            </div>
        `,g.appendChild(r),g.appendChild(z("Find kraften i sætningen","Øvelse 1 · 5 opgaver",Ct)),V.appendChild(g);const C=document.createElement("section");C.className="arg-card",C.id="arg-3";const P=gt[e.mirrorMode]||gt.for;C.innerHTML=`
            <div class="arg-kicker">03 · Retning og ordstilling</div>
            <h2 class="arg-h2">Grund eller konklusion? Kend forskel på broerne</h2>
            <p class="arg-p"><strong>For</strong> og <strong>så</strong> er spejlvendte — og <strong>fordi</strong> (spotlight på grunden) og <strong>da / eftersom</strong> (rolig baggrund) flytter «ikke» ind før verbet.</p>
        `;const S=document.createElement("div");S.className="arg-btn-row",[["for","Brug «for» (konklusion først)"],["saa","Brug «så» (grund først)"]].forEach(([w,u])=>{const E=document.createElement("button");E.type="button",E.className=`arg-pill ${e.mirrorMode===w?"active":""}`,E.textContent=u,E.onclick=()=>{e.mirrorMode=w,$(),N()},S.appendChild(E)}),C.appendChild(S);const y=document.createElement("div");y.className="arg-grid-2",y.innerHTML=`
            <div class="arg-subcard is-gold">
                <span class="arg-kicker" style="color:#fef3c7;margin:0;">${P.leftBadge}</span>
                <strong style="font-size:1.05rem;color:#f8fafc;">${P.leftText} <span class="arg-hl-bridge">${P.bridge}</span></strong>
            </div>
            <div class="arg-subcard is-petrol">
                <span class="arg-kicker" style="margin:0;">${P.rightBadge}</span>
                <strong style="font-size:1.05rem;color:#f8fafc;">${P.rightText}</strong>
            </div>
        `,C.appendChild(y);const K=document.createElement("p");K.className="arg-hint",K.innerHTML=P.note,C.appendChild(K);const B=document.createElement("div");B.className="arg-table-wrap",B.innerHTML=`
            <table class="arg-table">
                <thead>
                    <tr><th>Bindeord</th><th>Rækkefølge med «ikke»</th><th>Eksempel</th></tr>
                </thead>
                <tbody>
                    <tr>
                        <td><strong>for / så</strong></td>
                        <td>Hvem → Handling → <strong>ikke</strong></td>
                        <td>Jeg går hjem, <strong>for</strong> jeg <span class="arg-hl-known">er ikke</span> rask.</td>
                    </tr>
                    <tr>
                        <td><strong>fordi / da / eftersom / selvom</strong></td>
                        <td>Hvem → <strong>ikke</strong> → Handling</td>
                        <td>Jeg går hjem, <strong>fordi</strong> jeg <span class="arg-hl-new">ikke er</span> rask.</td>
                    </tr>
                </tbody>
            </table>
        `,C.appendChild(B),C.appendChild(z("Vælg den rigtige bro — og tjek «ikke»","Øvelse 2 · 6 opgaver",Dt)),V.appendChild(C);const s=document.createElement("section");if(s.className="arg-card",s.id="arg-4",s.innerHTML=`
            <div class="arg-kicker">04 · Svar på usynlige tanker</div>
            <h2 class="arg-h2">Små samtaleord, der overbeviser</h2>
            <p class="arg-p">Danskere putter ofte små ord ind midt i sætningen: <strong>altså, ellers, da, nu</strong> og <strong>godt</strong>. De svarer direkte på det, modtageren måske tænker mellem linjerne.</p>
            <div class="arg-table-wrap">
                <table class="arg-table">
                    <thead>
                        <tr><th>Ord</th><th>Hvad siger du mellem linjerne?</th><th>Eksempel</th></tr>
                    </thead>
                    <tbody>
                        <tr><td><span class="arg-hl-known">altså</span></td><td>«Stop lige og tænk dig om!»</td><td>Klokken er <strong>altså</strong> syv — du skal op nu!</td></tr>
                        <tr><td><span class="arg-hl-new">ellers</span></td><td>«Du sagde nej, men her er et godt modargument.»</td><td>Vil du ikke have suppen? Der er <strong>ellers</strong> bacon i!</td></tr>
                        <tr><td><span class="arg-hl-known">da</span></td><td>«Det ved vi jo begge — jeg holder fast.»</td><td>Det skal jeg <strong>da</strong> ikke betale for!</td></tr>
                        <tr><td><span class="arg-hl-new">nu</span></td><td>Blød indrømmelse: «Jeg flytter mig lidt.»</td><td>Der er <strong>nu</strong> noget rigtigt i det, du siger.</td></tr>
                        <tr><td><span class="arg-hl-known">godt</span></td><td>«Du tror måske jeg ikke forstår — men det gør jeg!»</td><td>Jeg forstår <strong>godt</strong>, at du er træt i dag.</td></tr>
                    </tbody>
                </table>
            </div>
        `,s.appendChild(z("Svar på modsynspunktet i en samtale","Øvelse 3 · 5 opgaver",Ht)),V.appendChild(s),typeof H=="function"||typeof i=="function"){const w=document.createElement("section");w.className="arg-card",w.style.cssText="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.8rem;",w.innerHTML=`
                <div>
                    <div class="arg-kicker" style="margin:0;">Næste skridt i Skriveteknik</div>
                    <strong style="color:#f8fafc;font-size:1rem;">Prøv det hele på en rigtig DU3 Modul 4-blogopgave!</strong>
                </div>
            `;const u=document.createElement("div");if(u.style.cssText="display:flex;flex-wrap:wrap;gap:0.55rem;",typeof H=="function"){const E=document.createElement("button");E.type="button",E.className="arg-primary-btn",E.innerHTML=`<span>Videre til 4. DU3 Modul 4</span>${dt}`,E.onclick=()=>H(),u.appendChild(E)}if(typeof i=="function"){const E=document.createElement("button");E.type="button",E.className="arg-pill",E.style.cssText="padding:0.65rem 1.05rem;font-size:0.88rem;",E.innerHTML=`<span>Åbn Skriveværkstedet</span>${dt}`,E.onclick=()=>i(),u.appendChild(E)}w.appendChild(u),V.appendChild(w)}_.appendChild(V)}N()}const Nt="sh_du3_modul4_maja_v1",or='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',ar='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',sr='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',lr="Børn og unge her i Danmark bruger generelt alt for meget tid foran en skærm, og først og fremmest kigger de på deres mobiltelefoner hele dagen. Spil om morgenen, beskeder i frikvarteret, videoer efter skoletid og sociale medier i fritidsklubben sammen med kammeraterne. Men det er jo ikke børnenes skyld, at vi voksne giver dem telefoner i en alt for tidlig alder. Og derfor er det også os voksne, der skal tage vores ansvar alvorligt og sætte tydelige grænser for børns skærmtid. Et godt sted at starte vil være at indføre en regel, som siger, at skoler og fritidsklubber fremover skal være helt mobilfri områder. Det kan ikke være disse steders opgave at vænne børnene til et liv med en skærm i hånden.",dr='<span class="du3-hl-reason">Børn og unge her i Danmark bruger generelt alt for meget tid foran en skærm, og først og fremmest kigger de på deres mobiltelefoner hele dagen. Spil om morgenen, beskeder i frikvarteret, videoer efter skoletid og sociale medier i fritidsklubben sammen med kammeraterne.</span> <span class="du3-hl-counter">Men det er jo ikke børnenes skyld, at vi voksne giver dem telefoner i en alt for tidlig alder. Og derfor er det også os voksne, der skal tage vores ansvar alvorligt og sætte tydelige grænser for børns skærmtid.</span> <span class="du3-hl-claim">Et godt sted at starte vil være at indføre en regel, som siger, at skoler og fritidsklubber fremover skal være helt mobilfri områder.</span> Det kan ikke være disse steders opgave at vænne børnene til et liv med en skærm i hånden.',Ne=[{id:"q1",prompt:"1. Hvad er Maja Lindbergs hovedsynspunkt?",options:["Børn må aldrig bruge en computer derhjemme.","Skoler og fritidsklubber skal være helt mobilfri områder for børn.","Børn skal selv betale for deres egen mobiltelefon."],correct:1,explain:"Rigtigt! Maja foreslår en klar regel om, at både skoler og fritidsklubber fremover skal være helt mobilfri."},{id:"q2",prompt:"2. Hvilken grund giver Maja for sit synspunkt?",options:["Børn og unge bruger alt for meget tid på skærme og kigger på mobilen hele dagen.","Mobiltelefoner er for dyre for skolerne at købe.","Lærerne vil ikke have, at børnene taler sammen i frikvarteret."],correct:0,explain:"Præcis! Hun nævner spil om morgenen, beskeder i frikvarteret, videoer efter skole og sociale medier i klubben."},{id:"q3",prompt:"3. Hvem har ifølge Maja ansvaret for at sætte grænser?",options:["Det er børnenes egen skyld, så de må selv stoppe.","Det er os voksne, der skal tage ansvar og sætte tydelige grænser.","Det er kun mobilfirmaerne, der har ansvaret."],correct:1,explain:"Helt rigtigt! Hun skriver, at det ikke er børnenes skyld, at de får telefoner tidligt — de voksne skal tage ansvaret."}],mt={ref:{title:"Vis, hvad Maja mener (før du giver din egen mening)",items:[{lead:"I dit indlæg skriver du, at…",ex:"I dit indlæg skriver du, at skoler og fritidsklubber skal være helt mobilfri."},{lead:"Maja Lindberg mener, at…",ex:"Maja Lindberg mener, at voksne skal sætte tydelige grænser for børns skærmtid."},{lead:"Ifølge Maja…",ex:"Ifølge Maja bruger børn og unge alt for meget tid på deres mobiltelefoner."}]},stance:{title:"Sig om du er enig, delvist enig eller uenig",items:[{lead:"Jeg er helt enig med dig, fordi…",ex:"Jeg er helt enig med dig, fordi børn har brug for ro til at lære og lege."},{lead:"Jeg er delvist enig med dig.",ex:"Jeg er delvist enig. Skolen bør være mobilfri, men i fritidsklubben bør børn have lidt frihed."},{lead:"Jeg forstår godt din pointe, men…",ex:"Jeg forstår godt din pointe, men jeg er uenig i et totalt forbud i fritidsklubben."}]},sides:{title:"Stil to sider op mod hinanden",items:[{lead:"På den ene side… / På den anden side…",ex:"På den ene side leger børn mere sammen uden mobil. På den anden side kan mobilen give tryghed på vej hjem."},{lead:"En stor fordel er, at…",ex:"En stor fordel er, at eleverne koncentrerer sig bedre i timerne."},{lead:"En ulempe er dog, at…",ex:"En ulempe er dog, at forældre ikke nemt kan skrive en vigtig besked efter skoletid."}]},end:{title:"Afslut dit blogindlæg klart og tydeligt",items:[{lead:"Derfor mener jeg, at…",ex:"Derfor mener jeg, at mobilfri skoler er en rigtig god idé."},{lead:"Til sidst vil jeg sige, at…",ex:"Til sidst vil jeg sige, at voksne både i skolen og derhjemme skal hjælpe børn med gode vaner."},{lead:"Alt i alt…",ex:"Alt i alt er jeg enig med Maja i, at børn har brug for færre skærme i hverdagen."}]}},ft=[{id:"p1",correctPos:0,label:"Overskrift",text:"Mobilfri skoler er gode — men hvad med fritidsklubben?"},{id:"p2",correctPos:1,label:"Indledning",text:"Kære Maja. I dit indlæg skriver du, at skoler og fritidsklubber skal være helt mobilfri for børn. Jeg er delvist enig med dig."},{id:"p3",correctPos:2,label:"Midterafsnit 1",text:"På den ene side giver en mobilfri skole meget mere ro. For det første kan børnene koncentrere sig bedre i timerne og lege sammen i frikvarteret."},{id:"p4",correctPos:3,label:"Midterafsnit 2",text:"På den anden side er fritidsklubben børnenes fritid. Selvom for meget skærmtid er usundt, kan mobilen alligevel være praktisk, når forældre skal lave aftaler efter skole."},{id:"p5",correctPos:4,label:"Afslutning",text:"Til sidst vil jeg sige, at skoler bør være helt mobilfri, mens fritidsklubber kan have en kort tid til beskeder og aftaler."}],Me=[{id:"c1",before:"Skoler bør være mobilfri,",after:"børn har brug for ro til at lære.",options:["for","så","alligevel"],correct:0,explain:"«for» peger på grunden: Hvorfor bør skoler være mobilfri? Fordi børn har brug for ro."},{id:"c2",before:"Mange børn kigger på mobilen i frikvarteret,",after:"de glemmer at lege med hinanden.",options:["for","så","selvom"],correct:1,explain:"«så» peger frem på resultatet/følgen af at kigge på mobilen."},{id:"c3",before:"Jeg er enig med Maja,",after:"børn ikke selv kan styre deres skærmtid.",options:["for","fordi","så"],correct:1,explain:"Læg mærke til «ikke» før verbet («ikke selv kan»)! Efter «fordi» står «ikke» før verbet."},{id:"c4",before:"",after:"mobilen kan være praktisk på vej hjem, bør den ligge i tasken i skolen.",options:["Fordi","Derfor","Selvom"],correct:2,explain:"«Selvom» viser modstanden (muren): mobilen er praktisk, men den bør blive i tasken."},{id:"c5",before:"Nogle børn bliver sure over reglen i starten, men de bliver",after:"glade for at lege sammen uden skærme.",options:["alligevel","fordi","så"],correct:0,explain:"«alligevel» laver gennembruddet gennem muren (trods utilfredshed i starten)."},{id:"c6",before:"Det er voksne, der giver børn telefoner tidligt.",after:"skal vi voksne også sætte tydelige grænser.",options:["For","Derfor","Selvom"],correct:1,explain:"«Derfor» samler op på sætningen før og viser konklusionen (med verbet «skal» lige efter)."}],bt={for:{label:"Bindeordet «for» (peger bagud på grunden)",sentence:'<span class="du3-tok-sub">Skoler</span> <span class="du3-tok-verb">bør</span> være mobilfri, <span class="du3-tok-conn">for</span> <span class="du3-tok-sub">børn</span> <span class="du3-tok-verb">får</span> bedre ro til at lære.',note:"Først kommer din konklusion. Derefter «for» + grunden med subjekt før verbum."},saa:{label:"Bindeordet «så» (peger fremad på resultatet)",sentence:'<span class="du3-tok-sub">Børn</span> <span class="du3-tok-verb">får</span> bedre ro uden mobil, <span class="du3-tok-conn">så</span> <span class="du3-tok-sub">skoler</span> <span class="du3-tok-verb">bør</span> være mobilfri.',note:"Nu står grunden først, og «så» peger frem på din konklusion til sidst."},fordi:{label:"Bindeordet «fordi» (fokus på grunden + «ikke» før verbet)",sentence:'<span class="du3-tok-sub">Jeg</span> <span class="du3-tok-verb">er</span> enig med Maja, <span class="du3-tok-conn">fordi</span> <span class="du3-tok-sub">børn</span> ikke <span class="du3-tok-verb">skal</span> sidde med en skærm hele dagen.',note:"Efter «fordi» rykker «ikke» ind mellem subjektet («børn») og verbet («skal»)."},selvom:{label:"«Selvom … alligevel» (muren og gennembruddet)",sentence:'<span class="du3-tok-conn">Selvom</span> <span class="du3-tok-sub">mobilen</span> <span class="du3-tok-verb">er</span> rar at have i tasken, <span class="du3-tok-verb">skal</span> <span class="du3-tok-sub">skolen</span> <span class="du3-tok-conn">alligevel</span> være mobilfri.',note:"«Selvom» viser, at du forstår den anden side — og «alligevel» giver din egen pointe sejr."}},Le=[{id:"p1",before:"Det er",after:"ikke børnenes egen skyld, at de får en mobil så tidligt.",hint:"Du vil sige: «Det ved vi jo begge to godt.»",options:["jo","ellers","nok"],correct:0,explain:"«jo» skaber fælles forståelse mellem dig og læseren — Maja bruger faktisk selv «jo» i sin tekst!"},{id:"p2",before:"Jeg forstår",after:", at forældre gerne vil kunne ringe til deres barn efter skole.",hint:"Du vil vise, at du forstår modsynspunktet på en venlig måde.",options:["altså","godt","nok"],correct:1,explain:"«godt» viser venligt, at du anerkender den anden side, så dit blogindlæg lyder nuanceret."},{id:"p3",before:"Børn har",after:"brug for at tale sammen ansigt til ansigt i frikvarteret!",hint:"Du vil understrege et stærkt argument for mobilfri pauser.",options:["altså","godt","nok"],correct:0,explain:"«altså» giver vægt og viser læseren: «Hør nu her, dette punkt er vigtigt!»"},{id:"p4",before:"Nogle tror, børn keder sig uden mobil. De finder",after:"hurtigt på gode lege sammen.",hint:"Du vil modsige en fordom på en direkte måde.",options:["jo","ellers","da"],correct:1,explain:"«ellers» vender billedet om og svarer direkte på den forrige sætning."},{id:"p5",before:"Det er",after:"lidt svært for børnene i den første uge uden telefon.",hint:"Du gætter/vurderer noget, uden at påstå 100 % sikkerhed.",options:["altså","nok","ellers"],correct:1,explain:"«nok» viser, at det er din egen vurdering."}],ze=[{id:"r1",first:"I mange klasser lægger eleverne deres <strong>mobiltelefoner</strong> i en kasse om morgenen.",options:["Det giver meget mere ro i timerne.","Eleverne lægger deres mobiltelefoner i en kasse om morgenen."],correct:0,explain:"«Det» griber stafetten i begyndelsen af sætningen, og den nye pointe («meget mere ro i timerne») står til sidst."},{id:"r2",first:"Maja skriver, at børn bruger for meget tid på <strong>sociale medier og videoer</strong>.",options:["Sociale medier og videoer bruger mange børn meget tid på.","De skærme stjæler tid fra både leg og søvn."],correct:1,explain:"«De skærme» griber det kendte forrest, og konsekvensen («stjæler tid fra både leg og søvn») står som nyhed til sidst."},{id:"r3",first:"En skole kan indføre en helt <strong>mobilfri skoledag</strong> for alle elever.",options:["Så taler børnene meget mere sammen i frikvartererne.","En mobilfri skoledag kan en skole godt indføre."],correct:0,explain:"«Så» + «børnene» fører teksten videre med en ny konsekvens i stedet for at gentage det kendte."},{id:"r4",first:"Nogle forældre er glade for, at børnene har en <strong>telefon i tasken</strong>.",options:["Deres børn kan nemlig ringe, hvis bussen er forsinket.","Derfor har børnene en telefon i tasken."],correct:0,explain:"Perfekt helhed → del-stafet! Fra «forældre» går vi naturligt til «Deres børn» og giver den nye grund til sidst."}],ht={enig:{laering:{title:"Koncentration & læring (Enig med Maja)",points:["Beskeder og notifikationer forstyrrer børnene i undervisningen.","Uden mobil i lommen kan eleverne bedre høre efter og lave opgaver."],sample:"For det første kan børnene koncentrere sig meget bedre i timerne, når skolen er helt mobilfri."},faellesskab:{title:"Fællesskab & leg (Enig med Maja)",points:["I frikvarteret og fritidsklubben leger børn mere sammen, når ingen sidder bag en skærm.","Ingen børn bliver filmet eller holdt udenfor på sociale medier i skoletiden."],sample:"Desuden leger børnene meget mere sammen i fritidsklubben, så fællesskabet bliver stærkere."},ansvar:{title:"Ansvar & forældre (Enig med Maja)",points:["Fælles regler hjælper alle forældre, så ingen behøver at diskutere skærmtid alene.","Voksne må sætte grænser, fordi børn ikke selv kan stoppe med spil og videoer."],sample:"Jeg er helt enig med Maja i, at vi voksne skal tage ansvar, for børn kan ikke selv styre skærmtiden."},tryghed:{title:"Tryghed & kontakt (Enig med Maja)",points:["Hvis der sker noget vigtigt, kan forældre altid ringe til skolens kontor eller klubben.","Mobilen kan ligge slukket i et skab, indtil barnet skal hjem."],sample:"Selvom forældre gerne vil have kontakt, kan de alligevel nemt ringe til skolen, hvis noget haster."}},delvist:{laering:{title:"Koncentration & læring (Delvist enig)",points:["I skoletiden skal mobilen væk, så eleverne kan koncentrere sig.","I fritidsklubben er undervisningen slut, så reglerne kan være lidt friere."],sample:"På den ene side bør skolen være helt mobilfri, for eleverne har brug for ro til at lære."},faellesskab:{title:"Fællesskab & leg (Delvist enig)",points:["Børn har godt af at lege ude uden skærme i frikvarteret.","I klubben kan børn nogle gange spille eller høre musik sammen som en hyggelig aktivitet."],sample:"På den anden side kan børn i fritidsklubben nogle gange hygge sig sammen med et spil eller musik."},ansvar:{title:"Ansvar & forældre (Delvist enig)",points:["Skolen har ansvaret for ro i timerne.","Derhjemme og i fritiden må forældre og børn selv tale om gode mobilvaner."],sample:"Jeg forstår godt Majas pointe om voksnes ansvar, men forældre skal også selv lære børnene gode vaner."},tryghed:{title:"Tryghed & kontakt (Delvist enig)",points:["Det er smart, at barnet må tænde mobilen efter skole for at aftale legeaftaler eller afhentning.","Et mobilhotel i skoletiden løser problemet uden et totalt forbud."],sample:"Selvom for meget skærmtid er skidt, er mobilen alligevel praktisk efter skoletid til aftaler med forældre."}},uenig:{laering:{title:"Koncentration & læring (Uenig med Maja)",points:["Børn skal lære at bruge digitale redskaber fornuftigt — ikke kun møde forbud.","Ældre børn bruger nogle gange mobilen til ordbøger eller opgaver."],sample:"For det første lærer børn ikke gode vaner af et totalt forbud, for de skal selv øve sig i at lægge mobilen væk."},faellesskab:{title:"Fællesskab & leg (Uenig med Maja)",points:["Mange børn er sociale gennem spil, beskeder og fælles interesser i klubben.","Fritidsklubben er børns frie tid efter en lang skoledag."],sample:"Desuden er fritidsklubben børnenes fritid, så de bør selv have lidt indflydelse på deres pauser."},ansvar:{title:"Ansvar & forældre (Uenig med Maja)",points:["Det er forældrenes opgave — ikke skolens eller klubbens — at bestemme regler for mobilen.","Lærere og pædagoger bør ikke bruge tid på at kontrollere tasker og lommer."],sample:"Jeg er uenig med Maja, fordi det er forældrenes ansvar at sætte grænser for deres egne børn."},tryghed:{title:"Tryghed & kontakt (Uenig med Maja)",points:["Mange familier føler sig mere trygge, når barnet hurtigt kan sende en besked.","Hvis planer ændrer sig i løbet af eftermiddagen, er mobilen en stor hjælp."],sample:"En stor ulempe ved helt mobilfri klubber er, at forældre og børn ikke nemt kan lave hurtige aftaler."}}};function cr(){try{const _=localStorage.getItem(Nt);if(_)return JSON.parse(_)}catch{}return{}}function gr(_){try{localStorage.setItem(Nt,JSON.stringify(_))}catch{}}function ut(_){const D=(_||"").trim();return D?D.split(/\s+/).filter(Boolean).length:0}function pr(_){if(_.innerHTML="",!document.getElementById("du3-m4-styles")){const t=document.createElement("style");t.id="du3-m4-styles",t.textContent=`
            .du3-root {
                max-width: 960px;
                margin: 0 auto;
                display: flex;
                flex-direction: column;
                gap: 1.5rem;
                color: #e2e8f0;
                font-family: 'Outfit', system-ui, -apple-system, sans-serif;
            }
            .du3-card {
                background: #151a21;
                border: 1px solid rgba(203, 213, 225, 0.13);
                border-radius: 16px;
                padding: 1.45rem 1.6rem;
            }
            .du3-kicker {
                font-size: 0.72rem;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.07em;
                color: #7ec4ce;
                margin-bottom: 0.3rem;
            }
            .du3-h2 {
                margin: 0 0 0.5rem;
                font-size: 1.36rem;
                font-weight: 700;
                color: #f8fafc;
                display: flex;
                align-items: center;
                gap: 0.6rem;
                line-height: 1.24;
            }
            .du3-badge {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                width: 28px;
                height: 28px;
                border-radius: 8px;
                background: #2b6e78;
                color: #f8fafc;
                font-size: 0.9rem;
                font-weight: 800;
                flex-shrink: 0;
            }
            .du3-p {
                margin: 0;
                font-size: 0.95rem;
                color: #cbd5e1;
                line-height: 1.62;
                max-width: 68ch;
            }
            .du3-metrics {
                display: grid;
                grid-template-columns: repeat(3, minmax(0, 1fr));
                gap: 0.75rem;
                margin-top: 1rem;
            }
            @media (max-width: 680px) { .du3-metrics { grid-template-columns: 1fr; } }
            .du3-metric {
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.13);
                border-left: 3px solid #2b6e78;
                border-radius: 10px;
                padding: 0.85rem 1rem;
            }
            .du3-metric-val {
                font-size: 1.45rem;
                font-weight: 800;
                color: #f8fafc;
                line-height: 1.15;
                margin: 0.15rem 0;
            }
            .du3-btn-row {
                display: flex;
                flex-wrap: wrap;
                gap: 0.45rem;
                align-items: center;
                margin-top: 0.85rem;
            }
            .du3-pill {
                display: inline-flex;
                align-items: center;
                gap: 0.35rem;
                background: #1a212b;
                color: #94a3b8;
                border: 1px solid rgba(203, 213, 225, 0.14);
                border-radius: 999px;
                padding: 0.42rem 0.88rem;
                font-size: 0.82rem;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.15s ease;
            }
            .du3-pill:hover { color: #f8fafc; border-color: rgba(203, 213, 225, 0.34); }
            .du3-pill.active { background: #e2e8f0; color: #0f172a; border-color: #e2e8f0; }
            .du3-pill:disabled { opacity: 0.42; cursor: not-allowed; }
            .du3-primary-btn {
                display: inline-flex;
                align-items: center;
                gap: 0.45rem;
                background: #2b6e78;
                color: #f8fafc;
                border: 1px solid #3d8b96;
                border-radius: 10px;
                padding: 0.54rem 1.05rem;
                font-size: 0.88rem;
                font-weight: 700;
                cursor: pointer;
            }
            .du3-primary-btn:hover { background: #35838f; }
            .du3-inset {
                margin-top: 0.95rem;
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.13);
                border-left: 3px solid #2b6e78;
                border-radius: 12px;
                padding: 1rem 1.15rem;
            }
            .du3-inset.is-ok { border-left-color: #4c9ba6; background: rgba(43, 110, 120, 0.13); }
            .du3-inset.is-bad { border-left-color: #d96b6b; background: rgba(217, 107, 107, 0.08); }
            .du3-hl-claim { background: rgba(43, 110, 120, 0.34); border-bottom: 2px solid #7ec4ce; color: #f8fafc; padding: 1px 4px; border-radius: 4px; }
            .du3-hl-reason { background: rgba(217, 165, 76, 0.22); border-bottom: 2px solid #d9a54c; color: #fef3c7; padding: 1px 4px; border-radius: 4px; }
            .du3-hl-counter { background: rgba(139, 92, 246, 0.22); border-bottom: 2px solid #a78bfa; color: #ede9fe; padding: 1px 4px; border-radius: 4px; }
            .du3-tok-sub { border-bottom: 2.5px solid #22c55e; font-weight: 700; padding-bottom: 1px; }
            .du3-tok-verb { border-bottom: 2.5px solid #ef4444; font-weight: 700; padding-bottom: 1px; }
            .du3-tok-conn { background: rgba(43, 110, 120, 0.32); border: 1px solid #4c9ba6; color: #e0f7fa; padding: 1px 6px; border-radius: 5px; font-weight: 700; }
            .du3-tok-part { background: rgba(217, 165, 76, 0.22); border: 1px solid #d9a54c; color: #fef3c7; padding: 1px 6px; border-radius: 5px; font-weight: 700; }
            .du3-table-wrap {
                overflow-x: auto;
                margin-top: 0.9rem;
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.13);
                border-radius: 12px;
            }
            .du3-table {
                width: 100%;
                border-collapse: collapse;
                text-align: left;
                font-size: 0.9rem;
            }
            .du3-table th {
                font-size: 0.72rem;
                text-transform: uppercase;
                letter-spacing: 0.06em;
                color: #94a3b8;
                padding: 0.7rem 0.9rem;
                border-bottom: 1px solid rgba(203, 213, 225, 0.15);
            }
            .du3-table td {
                padding: 0.72rem 0.9rem;
                border-bottom: 1px solid rgba(203, 213, 225, 0.08);
                color: #e2e8f0;
                vertical-align: top;
            }
            .du3-table tr:last-child td { border-bottom: 0; }
            .du3-ex {
                margin-top: 1.15rem;
                padding-top: 1rem;
                border-top: 1px solid rgba(203, 213, 225, 0.12);
            }
            .du3-opt-btn {
                width: 100%;
                text-align: left;
                background: #101419;
                color: #e2e8f0;
                border: 1px solid rgba(203, 213, 225, 0.16);
                border-radius: 10px;
                padding: 0.68rem 0.95rem;
                font-size: 0.92rem;
                cursor: pointer;
                margin-top: 0.45rem;
                display: block;
            }
            .du3-opt-btn:hover { border-color: rgba(203, 213, 225, 0.36); background: #1a212b; }
            .du3-opt-btn.is-correct { background: rgba(43, 110, 120, 0.25); border-color: #4c9ba6; color: #f8fafc; font-weight: 600; }
            .du3-opt-btn.is-wrong { background: rgba(217, 107, 107, 0.14); border-color: #d96b6b; color: #fecaca; }
            .du3-order-card {
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.15);
                border-radius: 11px;
                padding: 0.85rem 0.95rem;
                display: grid;
                grid-template-columns: 28px minmax(0, 1fr) auto;
                gap: 0.75rem;
                align-items: start;
                margin-top: 0.55rem;
            }
            .du3-order-card.is-right { border-color: #4c9ba6; background: rgba(43, 110, 120, 0.14); }
            .du3-order-card.is-wrong { border-color: #d96b6b; background: rgba(217, 107, 107, 0.08); }
            .du3-slot-pill {
                display: inline-block;
                padding: 0.08rem 0.5rem;
                border-radius: 6px;
                background: rgba(43, 110, 120, 0.28);
                border-bottom: 2px solid #7ec4ce;
                color: #f8fafc;
                font-weight: 700;
            }
            .du3-grid-2 {
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 0.85rem;
                margin-top: 0.9rem;
            }
            @media (max-width: 720px) { .du3-grid-2 { grid-template-columns: 1fr; } }
            .du3-ws-grid {
                display: grid;
                grid-template-columns: minmax(0, 1.65fr) minmax(0, 1fr);
                gap: 1.2rem;
                align-items: start;
                margin-top: 1rem;
            }
            @media (max-width: 820px) { .du3-ws-grid { grid-template-columns: 1fr; } }
            .du3-input, .du3-textarea, .du3-select {
                width: 100%;
                background: #101419;
                color: #f8fafc;
                border: 1px solid rgba(203, 213, 225, 0.24);
                border-radius: 10px;
                padding: 0.65rem 0.85rem;
                font-family: inherit;
                font-size: 0.96rem;
                line-height: 1.55;
            }
            .du3-textarea { min-height: 230px; resize: vertical; }
            .du3-meter-track {
                height: 10px;
                border-radius: 999px;
                background: #101419;
                border: 1px solid rgba(203, 213, 225, 0.14);
                overflow: hidden;
                margin: 0.45rem 0 0.85rem;
            }
            .du3-meter-fill { height: 100%; background: #d9a54c; transition: width 0.2s ease, background 0.2s ease; }
            .du3-meter-fill.done { background: #2b6e78; }
            .du3-check-list { list-style: none; padding: 0; margin: 0.5rem 0 0; }
            .du3-check-list li {
                display: flex;
                align-items: flex-start;
                gap: 0.55rem;
                padding: 0.48rem 0;
                border-bottom: 1px solid rgba(203, 213, 225, 0.08);
                font-size: 0.85rem;
                color: #cbd5e1;
            }
            .du3-check-box {
                width: 20px;
                height: 20px;
                border-radius: 5px;
                border: 1.5px solid rgba(203, 213, 225, 0.35);
                display: inline-flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
                margin-top: 1px;
                color: #f8fafc;
            }
            .du3-check-box.met { background: #2b6e78; border-color: #4c9ba6; }
        `,document.head.appendChild(t)}const D=cr(),i={highlighted:!1,ex1:D.ex1||{},phraseTab:D.phraseTab||"ref",ex2Order:Array.isArray(D.ex2Order)&&D.ex2Order.length===5?D.ex2Order:["p3","p1","p5","p2","p4"],ex2Checked:!1,ex2Done:!!D.ex2Done,ex3:D.ex3||{},builderMode:D.builderMode||"for",ex4:D.ex4||{},ex5:D.ex5||{},ideaStance:D.ideaStance||"delvist",ideaAngle:D.ideaAngle||"laering",blogTitle:D.blogTitle||"",blogBody:D.blogBody||"",showSample:!1,wsMessage:""};function H(){gr({ex1:i.ex1,phraseTab:i.phraseTab,ex2Order:i.ex2Order,ex2Done:i.ex2Done,ex3:i.ex3,builderMode:i.builderMode,ex4:i.ex4,ex5:i.ex5,ideaStance:i.ideaStance,ideaAngle:i.ideaAngle,blogTitle:i.blogTitle,blogBody:i.blogBody})}function x(){const t=Ne.every(d=>i.ex1[d.id]===d.correct),a=!!i.ex2Done,m=Me.every(d=>i.ex3[d.id]===d.correct),l=Le.every(d=>i.ex4[d.id]===d.correct),n=ze.every(d=>i.ex5[d.id]===d.correct);return[t,a,m,l,n].filter(Boolean).length}let e={};function $(){const t=`${i.blogTitle} ${i.blogBody}`.trim(),a=ut(t),m=i.blogBody.trim(),l=m?m.split(/\n\s*\n+/).filter(h=>h.trim().length>0):[],n=m?m.split(/[.!?]+/).filter(h=>h.trim().length>2):[],d=m.toLowerCase(),j=d.match(/\b(for|fordi|så|selvom|alligevel|men|derfor)\b/g)||[],b=d.match(/(for det første|for det andet|desuden|til sidst|på den ene side|på den anden side|en fordel|en ulempe)/g)||[],g=/\b(enig|uenig|delvist|synes|mener|skriver|maja|ifølge)\b/.test(d);e.heroWords&&(e.heroWords.textContent=`${a} ord`),e.wsWords&&(e.wsWords.textContent=`${a} ord`),e.goalBadge&&(e.goalBadge.textContent=a>=100?"Klar: 100+ ord nået!":`Mangler ${100-a} ord`,e.goalBadge.style.color=a>=100?"#5eead4":"#fef3c7"),e.meterFill&&(e.meterFill.style.width=`${Math.min(100,a)}%`,e.meterFill.classList.toggle("done",a>=100)),e.statParas&&(e.statParas.textContent=String(l.length)),e.statSent&&(e.statSent.textContent=String(n.length)),e.statConn&&(e.statConn.textContent=String(j.length+b.length));const c={words:a>=100,title:i.blogTitle.trim().length>=4,paras:l.length>=3,stance:g,reason:j.length>=1,order:b.length>=1};Object.keys(c).forEach(h=>{const r=e["chk_"+h];r&&(r.classList.toggle("met",c[h]),r.innerHTML=c[h]?or:"")})}function p(){_.innerHTML="",e={};const t=document.createElement("div");t.className="du3-root";const a=x(),m=ut(`${i.blogTitle} ${i.blogBody}`),l=document.createElement("section");l.className="du3-card",l.innerHTML=`
            <div class="du3-kicker">4 · DU3 Modul 4 · Skriftlig fremstilling (${a} af 5 øvelser klaret)</div>
            <h2 class="du3-h2" style="font-size:1.5rem;">Skriv et stærkt blogindlæg til DU3 Modul 4</h2>
            <p class="du3-p">
                Her træner du trin for trin på en realistisk DU3 Modul 4-opgave: <strong>Maja Lindbergs synspunkt om mobilfri skoler og fritidsklubber</strong>. Målet er et sammenhængende blogindlæg på <strong>mindst 100 ord</strong>.
            </p>
            <div class="du3-metrics">
                <div class="du3-metric">
                    <div class="du3-kicker" style="margin:0;">Minimumslængde</div>
                    <div class="du3-metric-val">100 ord</div>
                    <div style="font-size:0.82rem;color:#94a3b8;">Overskrift + 3–4 afsnit med din begrundede mening.</div>
                </div>
                <div class="du3-metric">
                    <div class="du3-kicker" style="margin:0;">Oplægstekst</div>
                    <div class="du3-metric-val">Maja Lindberg</div>
                    <div style="font-size:0.82rem;color:#94a3b8;">Mobilfri skoler og fritidsklubber for børn.</div>
                </div>
                <div class="du3-metric">
                    <div class="du3-kicker" style="margin:0;">Dit udkast</div>
                    <div class="du3-metric-val" id="du3-hero-wc">${m} ord</div>
                    <div style="font-size:0.82rem;color:#94a3b8;">Gemmes automatisk i din browser.</div>
                </div>
            </div>
        `,e.heroWords=l.querySelector("#du3-hero-wc");const n=document.createElement("div");n.className="du3-btn-row",[["du3-t1","1. Læs oplæg"],["du3-t2","2. 4 dele"],["du3-t3","3. Kræfter"],["du3-t4","4. Opremsning & småord"],["du3-t5","5. Stafet-trick"],["du3-t6","6. Idé-bank"],["du3-t7","7. Skriveværksted"]].forEach(([d,j])=>{const b=document.createElement("button");b.type="button",b.className="du3-pill",b.textContent=j,b.onclick=()=>{const g=t.querySelector("#"+d);g&&g.scrollIntoView({behavior:"smooth",block:"start"})},n.appendChild(b)}),l.appendChild(n),t.appendChild(l),t.appendChild(z()),t.appendChild(N()),t.appendChild(V()),t.appendChild(X()),t.appendChild(I()),t.appendChild(k()),t.appendChild(T()),_.appendChild(t),$()}function z(){const t=document.createElement("section");t.className="du3-card",t.id="du3-t1",t.innerHTML=`
            <h2 class="du3-h2"><span class="du3-badge">1</span> Læs opgaveformuleringen og find hovedsynspunktet</h2>
            <div class="du3-inset" style="border-left-color:#d9a54c;margin-top:0.6rem;">
                <div class="du3-kicker" style="color:#fef3c7;">Opgaveformulering (DU3 Modul 4)</div>
                <p class="du3-p" style="color:#f8fafc;">
                    Skriv et blogindlæg, hvor du diskuterer <strong>Maja Lindbergs</strong> synspunkt om, at skoler og fritidsklubber skal være helt mobilfri for børn. Er du enig? Hvorfor? / Hvorfor ikke?<br/>
                    <strong>Du skal skrive minimum 100 ord.</strong>
                </p>
            </div>
            <div class="du3-inset">
                <div class="du3-kicker">Oplægstekst · Maja Lindberg</div>
                <strong style="display:block;font-size:1.12rem;color:#f8fafc;margin-bottom:0.45rem;">Mobilfri skoler og fritidsklubber</strong>
                <p class="du3-p" style="color:#f1f5f9;line-height:1.72;">${i.highlighted?dr:lr}</p>
                ${i.highlighted?`<div style="margin-top:0.7rem;font-size:0.82rem;display:flex;flex-wrap:wrap;gap:0.75rem;">
                    <span><span class="du3-hl-claim">Petrol</span> = Majas hovedsynspunkt</span>
                    <span><span class="du3-hl-reason">Rav</span> = Majas grund</span>
                    <span><span class="du3-hl-counter">Lilla</span> = Voksnes ansvar</span>
                </div>`:""}
            </div>
        `;const a=document.createElement("button");a.type="button",a.className="du3-pill",a.style.marginTop="0.65rem",a.textContent=i.highlighted?"Skjul farvemarkering":"Vis hovedsynspunkt og grunde i teksten",a.onclick=()=>{i.highlighted=!i.highlighted,p()},t.querySelectorAll(".du3-inset")[1].appendChild(a);const m=document.createElement("div");m.className="du3-ex";const l=Ne.filter(n=>i.ex1[n.id]===n.correct).length;return m.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;"><strong style="color:#f8fafc;">Øvelse 1: Forstår du Maja Lindbergs tekst?</strong><span style="font-size:0.8rem;font-weight:700;color:#7ec4ce;">${l} af ${Ne.length} rigtige</span></div>`,Ne.forEach(n=>{const d=i.ex1[n.id],j=d===n.correct,b=document.createElement("div");if(b.style.marginTop="0.9rem",b.innerHTML=`<div style="font-weight:600;color:#f8fafc;font-size:0.95rem;">${n.prompt}</div>`,n.options.forEach((g,c)=>{const h=document.createElement("button");h.type="button",h.className="du3-opt-btn",d===c&&h.classList.add(c===n.correct?"is-correct":"is-wrong"),h.textContent=g,h.onclick=()=>{i.ex1[n.id]=c,H(),p()},b.appendChild(h)}),d!==void 0){const g=document.createElement("div");g.className=`du3-inset ${j?"is-ok":"is-bad"}`,g.style.marginTop="0.5rem",g.style.padding="0.65rem 0.9rem",g.style.fontSize="0.88rem",g.textContent=j?n.explain:"Ikke helt — læs sætningen i Majas tekst én gang til og prøv igen.",b.appendChild(g)}m.appendChild(b)}),t.appendChild(m),t}function N(){const t=document.createElement("section");t.className="du3-card",t.id="du3-t2",t.innerHTML=`
            <h2 class="du3-h2"><span class="du3-badge">2</span> Byg blogindlæggets 4 faste dele</h2>
            <p class="du3-p">Del altid dit blogindlæg op i <strong>4 tydelige dele</strong> med linjeskift mellem afsnittene.</p>
            <div class="du3-table-wrap">
                <table class="du3-table">
                    <thead><tr><th>Del</th><th>Hvad skal stå her?</th><th>Ca. ord</th></tr></thead>
                    <tbody>
                        <tr><td><strong>1. Overskrift</strong></td><td>Fortæl kort om emnet eller din mening (fx <em>Mobilfri skoler er gode, men hvad med klubben?</em>).</td><td>5–10</td></tr>
                        <tr><td><strong>2. Indledning</strong></td><td>Nævn Majas synspunkt med egne ord, og sig klart, om du er enig, delvist enig eller uenig.</td><td>25–30</td></tr>
                        <tr><td><strong>3. Midte (1–2 afsnit)</strong></td><td>Giv dine grunde. Stil gerne to sider op mod hinanden (<em>på den ene side / på den anden side</em>).</td><td>55–70</td></tr>
                        <tr><td><strong>4. Afslutning</strong></td><td>Skriv en kort konklusion, som samler din mening til sidst.</td><td>15–25</td></tr>
                    </tbody>
                </table>
            </div>
        `;const a=document.createElement("div");a.className="du3-ex",a.innerHTML='<strong style="color:#f8fafc;">Sprogstøtter: Sætninger du kan bruge direkte</strong>';const m=document.createElement("div");m.className="du3-btn-row",[["ref","1. Referér til Maja"],["stance","2. Enig / uenig"],["sides","3. To sider"],["end","4. Afslutning"]].forEach(([c,h])=>{const r=document.createElement("button");r.type="button",r.className=`du3-pill ${i.phraseTab===c?"active":""}`,r.textContent=h,r.onclick=()=>{i.phraseTab=c,H(),p()},m.appendChild(r)}),a.appendChild(m);const l=mt[i.phraseTab]||mt.ref,n=document.createElement("div");n.className="du3-table-wrap",n.innerHTML=`
            <table class="du3-table">
                <thead><tr><th>Start på sætning</th><th>Eksempel om mobilfri skoler</th></tr></thead>
                <tbody>
                    ${l.items.map(c=>`<tr><td><strong>${c.lead}</strong></td><td>${c.ex}</td></tr>`).join("")}
                </tbody>
            </table>
        `,a.appendChild(n),t.appendChild(a);const d=document.createElement("div");d.className="du3-ex",d.innerHTML=`
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
                <strong style="color:#f8fafc;">Øvelse 2: Sæt blogindlægget om mobilfri skoler i rigtig rækkefølge</strong>
                <span style="font-size:0.8rem;font-weight:700;color:${i.ex2Done?"#5eead4":"#94a3b8"};">${i.ex2Done?"Alle 5 dele på plads":"Brug Op / Ned-knapperne"}</span>
            </div>
        `,i.ex2Order.forEach((c,h)=>{const r=ft.find(B=>B.id===c);if(!r)return;const C=r.correctPos===h,P=document.createElement("div");P.className=`du3-order-card ${i.ex2Checked?C?"is-right":"is-wrong":""}`,P.innerHTML=`
                <strong style="color:#7ec4ce;">${h+1}.</strong>
                <div>
                    ${i.ex2Checked?`<div style="font-size:0.76rem;font-weight:700;color:${C?"#5eead4":"#fecaca"};margin-bottom:2px;">${C?`Rigtig plads: ${r.label}`:`Hører til som: ${r.label}`}</div>`:""}
                    <div style="font-size:0.93rem;color:#f1f5f9;">${r.text}</div>
                </div>
            `;const S=document.createElement("div");S.style.cssText="display:flex;gap:0.35rem;";const y=document.createElement("button");y.type="button",y.className="du3-pill",y.textContent="Op",y.disabled=h===0,y.onclick=()=>{const B=i.ex2Order.slice();[B[h-1],B[h]]=[B[h],B[h-1]],i.ex2Order=B,i.ex2Checked=!1,H(),p()};const K=document.createElement("button");K.type="button",K.className="du3-pill",K.textContent="Ned",K.disabled=h===i.ex2Order.length-1,K.onclick=()=>{const B=i.ex2Order.slice();[B[h],B[h+1]]=[B[h+1],B[h]],i.ex2Order=B,i.ex2Checked=!1,H(),p()},S.appendChild(y),S.appendChild(K),P.appendChild(S),d.appendChild(P)});const j=document.createElement("div");j.className="du3-btn-row";const b=document.createElement("button");b.type="button",b.className="du3-primary-btn",b.textContent="Tjek rækkefølge",b.onclick=()=>{i.ex2Checked=!0,i.ex2Done=i.ex2Order.every((c,h)=>ft.find(r=>r.id===c)?.correctPos===h),H(),p()};const g=document.createElement("button");if(g.type="button",g.className="du3-pill",g.textContent="Bland igen",g.onclick=()=>{i.ex2Order=["p3","p1","p5","p2","p4"],i.ex2Checked=!1,i.ex2Done=!1,H(),p()},j.appendChild(b),j.appendChild(g),d.appendChild(j),i.ex2Checked){const c=document.createElement("div");c.className=`du3-inset ${i.ex2Done?"is-ok":"is-bad"}`,c.innerHTML=i.ex2Done?"<strong>Flot!</strong> Nu har blogindlægget den helt rigtige opbygning: Overskrift → Indledning til Maja → To sider i midten → Afslutning.":"Nogle dele står forkert endnu. Kig på de røde rammer og flyt dem med Op / Ned-knapperne.",d.appendChild(c)}return t.appendChild(d),t}function V(){const t=document.createElement("section");t.className="du3-card",t.id="du3-t3",t.innerHTML=`
            <h2 class="du3-h2"><span class="du3-badge">3</span> Kræfterne i et argument: Grund, resultat og modstand</h2>
            <p class="du3-p">Brug <strong>for, fordi, så</strong> og <strong>selvom … alligevel</strong> til at forbinde dine argumenter om mobilfri skoler — i stedet for bare at skrive <em>og</em>.</p>
            <div style="margin-top:0.9rem;background:#101419;border:1px solid rgba(203,213,225,0.13);border-radius:12px;padding:0.75rem;">
                <svg viewBox="0 0 760 205" width="100%" style="display:block;" role="img" aria-label="Diagram over grund, resultat og modstand">
                    <rect x="8" y="10" width="225" height="74" rx="8" fill="#151a21" stroke="#4c9ba6" stroke-width="1.8"/>
                    <text x="20" y="32" fill="#7ec4ce" font-size="11.5" font-weight="700">GRUND (HVORFOR?)</text>
                    <text x="20" y="53" fill="#f8fafc" font-size="13.5" font-weight="700">Skærme forstyrrer børn</text>
                    <text x="20" y="72" fill="#94a3b8" font-size="11.5">for / fordi</text>

                    <line x1="242" y1="47" x2="296" y2="47" stroke="#7ec4ce" stroke-width="3"/>
                    <polygon points="296,40 310,47 296,54" fill="#7ec4ce"/>
                    <text x="266" y="35" text-anchor="middle" fill="#7ec4ce" font-size="12" font-weight="800">SÅ</text>

                    <rect x="318" y="10" width="232" height="74" rx="8" fill="rgba(43,110,120,0.2)" stroke="#4c9ba6" stroke-width="1.8"/>
                    <text x="330" y="32" fill="#e0f7fa" font-size="11.5" font-weight="700">RESULTAT / KONKLUSION</text>
                    <text x="330" y="53" fill="#f8fafc" font-size="13.5" font-weight="700">skolen bør være mobilfri.</text>
                    <text x="330" y="72" fill="#cbd5e1" font-size="11.5">peger fremad med «så»</text>

                    <rect x="564" y="10" width="188" height="74" rx="8" fill="#151a21" stroke="rgba(203,213,225,0.2)" stroke-width="1.5"/>
                    <text x="576" y="32" fill="#fef3c7" font-size="11" font-weight="700">HUSK «IKKE»</text>
                    <text x="576" y="52" fill="#e2e8f0" font-size="12">for + børn kan ikke</text>
                    <text x="576" y="71" fill="#e2e8f0" font-size="12">fordi + børn ikke kan</text>

                    <rect x="8" y="112" width="225" height="80" rx="8" fill="rgba(217,107,107,0.12)" stroke="#d96b6b" stroke-width="1.8"/>
                    <text x="20" y="135" fill="#fecaca" font-size="11.5" font-weight="700">MUREN (MODSTAND)</text>
                    <text x="20" y="156" fill="#f8fafc" font-size="13" font-weight="700">Selvom mobilen er rar,</text>
                    <text x="20" y="176" fill="#fecaca" font-size="11.5">anerkend den anden side</text>

                    <rect x="254" y="112" width="12" height="80" rx="3" fill="#d96b6b"/>
                    <line x1="234" y1="152" x2="306" y2="152" stroke="#5eead4" stroke-width="3"/>
                    <polygon points="306,145 320,152 306,159" fill="#5eead4"/>

                    <rect x="328" y="112" width="424" height="80" rx="8" fill="rgba(43,110,120,0.22)" stroke="#5eead4" stroke-width="1.8"/>
                    <text x="342" y="135" fill="#ccfbf1" font-size="11.5" font-weight="700">GENNEMBRUDDET (DIN KONKLUSION)</text>
                    <text x="342" y="156" fill="#f8fafc" font-size="13.5" font-weight="700">bør skoler alligevel være helt mobilfri.</text>
                    <text x="342" y="176" fill="#7ec4ce" font-size="11.5">«alligevel» eller «men» vinder over muren</text>
                </svg>
            </div>
        `;const a=document.createElement("div");a.className="du3-ex";const m=Me.filter(b=>i.ex3[b.id]===b.correct).length;a.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;"><strong style="color:#f8fafc;">Øvelse 3A: Vælg den rigtige bro mellem sætningerne</strong><span style="font-size:0.8rem;font-weight:700;color:#7ec4ce;">${m} af ${Me.length} rigtige</span></div>`,Me.forEach((b,g)=>{const c=i.ex3[b.id],h=c===b.correct,r=c!==void 0?b.options[c]:"_____",C=document.createElement("div");C.style.cssText="margin-top:0.85rem;padding-top:0.75rem;border-top:1px solid rgba(203,213,225,0.08);",C.innerHTML=`<div style="font-size:0.95rem;color:#f8fafc;font-weight:600;">${g+1}. ${b.before} <span class="du3-slot-pill">${r}</span> ${b.after}</div>`;const P=document.createElement("div");if(P.className="du3-btn-row",P.style.marginTop="0.45rem",b.options.forEach((S,y)=>{const K=document.createElement("button");K.type="button",K.className=`du3-pill ${c===y?"active":""}`,K.textContent=S,K.onclick=()=>{i.ex3[b.id]=y,H(),p()},P.appendChild(K)}),C.appendChild(P),c!==void 0){const S=document.createElement("div");S.className=`du3-inset ${h?"is-ok":"is-bad"}`,S.style.marginTop="0.5rem",S.style.padding="0.6rem 0.85rem",S.style.fontSize="0.86rem",S.textContent=h?b.explain:"Ikke helt. Tænk over om sætningen giver en grund, et resultat eller en modstand.",C.appendChild(S)}a.appendChild(C)}),t.appendChild(a);const l=document.createElement("div");l.className="du3-ex",l.innerHTML='<strong style="color:#f8fafc;">Øvelse 3B: Se hvordan sætningen vender, når du skifter bindeord</strong>';const n=document.createElement("div");n.className="du3-btn-row",[["for","Brug «for»"],["saa","Brug «så»"],["fordi","Brug «fordi»"],["selvom","Brug «selvom … alligevel»"]].forEach(([b,g])=>{const c=document.createElement("button");c.type="button",c.className=`du3-pill ${i.builderMode===b?"active":""}`,c.textContent=g,c.onclick=()=>{i.builderMode=b,H(),p()},n.appendChild(c)}),l.appendChild(n);const d=bt[i.builderMode]||bt.for,j=document.createElement("div");return j.className="du3-inset is-ok",j.innerHTML=`
            <div class="du3-kicker" style="margin-bottom:0.25rem;">${d.label}</div>
            <div style="font-size:1.08rem;color:#f8fafc;margin-bottom:0.4rem;">${d.sentence}</div>
            <div style="font-size:0.84rem;color:#94a3b8;">${d.note} (<span class="du3-tok-sub">grøn</span> = subjekt, <span class="du3-tok-verb">rød</span> = verbum)</div>
        `,l.appendChild(j),t.appendChild(l),t}function X(){const t=document.createElement("section");t.className="du3-card",t.id="du3-t4",t.innerHTML=`
            <h2 class="du3-h2"><span class="du3-badge">4</span> Opremsning og små samtaleord</h2>
            <p class="du3-p">Brug opremsningsord til at styre dine argumenter — husk at <span class="du3-tok-verb">verbet</span> kommer lige efter dem, før <span class="du3-tok-sub">subjektet</span>!</p>
            <div class="du3-table-wrap">
                <table class="du3-table">
                    <thead><tr><th>Opremsning</th><th>Hvornår?</th><th>Eksempel om mobilfri skoler</th></tr></thead>
                    <tbody>
                        <tr><td><strong>For det første</strong></td><td>Dit første argument</td><td>For det første <span class="du3-tok-verb">får</span> <span class="du3-tok-sub">eleverne</span> mere ro i timerne.</td></tr>
                        <tr><td><strong>For det andet</strong></td><td>Dit andet argument</td><td>For det andet <span class="du3-tok-verb">leger</span> <span class="du3-tok-sub">de</span> mere sammen i frikvarteret.</td></tr>
                        <tr><td><strong>Desuden</strong></td><td>Ekstra pointe</td><td>Desuden <span class="du3-tok-verb">undgår</span> <span class="du3-tok-sub">børn</span> at blive forstyrret af beskeder.</td></tr>
                        <tr><td><strong>Derfor</strong></td><td>Konklusion</td><td>Derfor <span class="du3-tok-verb">er</span> <span class="du3-tok-sub">jeg</span> enig med Maja.</td></tr>
                        <tr><td><strong>Til sidst</strong></td><td>Afslutning</td><td>Til sidst <span class="du3-tok-verb">vil</span> <span class="du3-tok-sub">jeg</span> sige, at forældre også har ansvar.</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="du3-inset">
                <strong>Pladsformel for små samtaleord (jo, godt, altså, ellers, nok):</strong><br/>
                <span class="du3-tok-sub">Subjekt</span> + <span class="du3-tok-verb">Verbum</span> + <span class="du3-tok-part">[Samtaleord]</span> + (<em>ikke</em>) + resten. · Eksempel: <em>Jeg forstår <span class="du3-tok-part">godt</span> din pointe.</em>
            </div>
        `;const a=document.createElement("div");a.className="du3-ex";const m=Le.filter(l=>i.ex4[l.id]===l.correct).length;return a.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;"><strong style="color:#f8fafc;">Øvelse 4: Hvilket lille samtaleord passer til tonen?</strong><span style="font-size:0.8rem;font-weight:700;color:#7ec4ce;">${m} af ${Le.length} rigtige</span></div>`,Le.forEach((l,n)=>{const d=i.ex4[l.id],j=d===l.correct,b=d!==void 0?l.options[d]:"___",g=document.createElement("div");g.style.cssText="margin-top:0.85rem;padding-top:0.75rem;border-top:1px solid rgba(203,213,225,0.08);",g.innerHTML=`
                <div style="font-size:0.82rem;color:#94a3b8;margin-bottom:0.2rem;">Situation ${n+1}: ${l.hint}</div>
                <div style="font-size:0.95rem;color:#f8fafc;font-weight:600;">${l.before} <span class="du3-slot-pill">${b}</span> ${l.after}</div>
            `;const c=document.createElement("div");if(c.className="du3-btn-row",c.style.marginTop="0.45rem",l.options.forEach((h,r)=>{const C=document.createElement("button");C.type="button",C.className=`du3-pill ${d===r?"active":""}`,C.textContent=h,C.onclick=()=>{i.ex4[l.id]=r,H(),p()},c.appendChild(C)}),g.appendChild(c),d!==void 0){const h=document.createElement("div");h.className=`du3-inset ${j?"is-ok":"is-bad"}`,h.style.marginTop="0.5rem",h.style.padding="0.6rem 0.85rem",h.style.fontSize="0.86rem",h.textContent=j?l.explain:"Prøv et andet samtaleord, og læs hjælpeteksten.",g.appendChild(h)}a.appendChild(g)}),t.appendChild(a),t}function I(){const t=document.createElement("section");t.className="du3-card",t.id="du3-t5",t.innerHTML=`
            <h2 class="du3-h2"><span class="du3-badge">5</span> Stafet-tricket mellem sætninger</h2>
            <p class="du3-p">Start sætning 2 med det kendte fra sætning 1 (<em>den, det, de, børnene</em>), og gem den nye pointe til sidst.</p>
            <div class="du3-grid-2">
                <div class="du3-inset is-bad" style="margin:0;">
                    <strong style="color:#fecaca;">Tråden knækker</strong>
                    <p style="margin:0.45rem 0 0;font-size:0.92rem;color:#f1f5f9;">«Skolen indfører <strong>en mobilfri regel</strong>. Lærerne er glade for <strong>en mobilfri regel</strong>.»</p>
                </div>
                <div class="du3-inset is-ok" style="margin:0;">
                    <strong style="color:#7ec4ce;">Grebet stafet</strong>
                    <p style="margin:0.45rem 0 0;font-size:0.92rem;color:#f1f5f9;">«Skolen indfører <strong>en mobilfri regel</strong>. <strong>Den</strong> giver meget mere ro <strong>i klassen</strong>.»</p>
                </div>
            </div>
        `;const a=document.createElement("div");a.className="du3-ex";const m=ze.filter(l=>i.ex5[l.id]===l.correct).length;return a.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;"><strong style="color:#f8fafc;">Øvelse 5: Vælg den sætning, der giver bedst stafet-flow</strong><span style="font-size:0.8rem;font-weight:700;color:#7ec4ce;">${m} af ${ze.length} rigtige</span></div>`,ze.forEach((l,n)=>{const d=i.ex5[l.id],j=d===l.correct,b=document.createElement("div");if(b.style.marginTop="0.9rem",b.innerHTML=`<div style="font-size:0.94rem;color:#f8fafc;"><strong>Sætning ${n+1}:</strong> ${l.first}</div>`,l.options.forEach((g,c)=>{const h=document.createElement("button");h.type="button",h.className="du3-opt-btn",d===c&&h.classList.add(c===l.correct?"is-correct":"is-wrong"),h.textContent=g,h.onclick=()=>{i.ex5[l.id]=c,H(),p()},b.appendChild(h)}),d!==void 0){const g=document.createElement("div");g.className=`du3-inset ${j?"is-ok":"is-bad"}`,g.style.marginTop="0.5rem",g.style.padding="0.6rem 0.85rem",g.style.fontSize="0.86rem",g.textContent=j?l.explain:"Husk stafet-reglen: Start med det kendte og sæt den nye pointe til sidst!",b.appendChild(g)}a.appendChild(b)}),t.appendChild(a),t}function k(){const t=document.createElement("section");t.className="du3-card",t.id="du3-t6",t.innerHTML=`
            <h2 class="du3-h2"><span class="du3-badge">6</span> Find idéer til argumenter fra 4 vinkler</h2>
            <p class="du3-p">Vælg din holdning og klik på en vinkel for at få idéer og færdige sætninger til Maja Lindberg-opgaven.</p>
        `;const a=document.createElement("div");a.style.marginTop="0.85rem",a.innerHTML='<label style="display:block;font-size:0.84rem;font-weight:700;color:#cbd5e1;margin-bottom:0.35rem;">1. Vælg din holdning til mobilfri skoler og klubber:</label>';const m=document.createElement("select");m.className="du3-select",m.innerHTML=`
            <option value="enig" ${i.ideaStance==="enig"?"selected":""}>Jeg er helt enig med Maja (helt mobilfri skoler og klubber)</option>
            <option value="delvist" ${i.ideaStance==="delvist"?"selected":""}>Jeg er delvist enig (mobilfri skole, men friere i klubben)</option>
            <option value="uenig" ${i.ideaStance==="uenig"?"selected":""}>Jeg er uenig med Maja (forældre skal selv bestemme)</option>
        `,m.onchange=()=>{i.ideaStance=m.value,H(),p()},a.appendChild(m),t.appendChild(a);const l=document.createElement("div");l.className="du3-btn-row",[["laering","Koncentration & læring"],["faellesskab","Fællesskab & leg"],["ansvar","Ansvar & forældre"],["tryghed","Tryghed & kontakt"]].forEach(([b,g])=>{const c=document.createElement("button");c.type="button",c.className=`du3-pill ${i.ideaAngle===b?"active":""}`,c.textContent=g,c.onclick=()=>{i.ideaAngle=b,H(),p()},l.appendChild(c)}),t.appendChild(l);const n=ht[i.ideaStance]?.[i.ideaAngle]||ht.delvist.laering,d=document.createElement("div");d.className="du3-inset is-ok",d.innerHTML=`
            <strong style="display:block;color:#f8fafc;margin-bottom:0.4rem;">${n.title}</strong>
            <ul style="margin:0 0 0.65rem 1.2rem;padding:0;color:#cbd5e1;font-size:0.9rem;line-height:1.55;">
                ${n.points.map(b=>`<li>${b}</li>`).join("")}
            </ul>
            <p style="margin:0 0 0.7rem;font-size:0.93rem;color:#f8fafc;"><strong>Færdig sætning:</strong> «${n.sample}»</p>
        `;const j=document.createElement("button");return j.type="button",j.className="du3-primary-btn",j.textContent="Sæt denne sætning ind i mit skriveværksted",j.onclick=()=>{i.blogBody=(i.blogBody?i.blogBody.trimEnd()+`

`:"")+n.sample+" ",H(),p();const b=_.querySelector("#du3-t7");b&&b.scrollIntoView({behavior:"smooth"})},d.appendChild(j),t.appendChild(d),t}function T(){const t=document.createElement("section");t.className="du3-card",t.id="du3-t7",t.innerHTML=`
            <h2 class="du3-h2"><span class="du3-badge">7</span> Skriveværksted: Skriv dit blogindlæg til Maja (min. 100 ord)</h2>
            <p class="du3-p">Skriv dit blogindlæg om <strong>mobilfri skoler og fritidsklubber</strong>. Brug gerne klik-brikkerne som hjælp, og følg ordtælleren og tjeklisten til højre.</p>
        `;const a=document.createElement("div");a.className="du3-ws-grid";const m=document.createElement("div");m.innerHTML=`
            <label style="display:block;font-size:0.84rem;font-weight:700;color:#cbd5e1;margin-bottom:0.3rem;">Overskrift til dit blogindlæg</label>
            <input type="text" class="du3-input" id="du3-title-inp" placeholder="F.eks. Mobilfri skoler giver ro, men hvad med klubben?" />
            <label style="display:block;font-size:0.84rem;font-weight:700;color:#cbd5e1;margin:0.85rem 0 0.3rem;">Dit blogindlæg (lav to linjeskift mellem afsnit)</label>
            <textarea class="du3-textarea" id="du3-body-inp" placeholder="Kære Maja. I dit indlæg skriver du, at..."></textarea>
        `;const l=m.querySelector("#du3-title-inp"),n=m.querySelector("#du3-body-inp");l.value=i.blogTitle,n.value=i.blogBody,l.oninput=()=>{i.blogTitle=l.value,H(),$()},n.oninput=()=>{i.blogBody=n.value,H(),$()};function d(y){const K=typeof n.selectionStart=="number"?n.selectionStart:n.value.length,B=typeof n.selectionEnd=="number"?n.selectionEnd:n.value.length;n.value=n.value.slice(0,K)+y+n.value.slice(B);const s=K+y.length;n.focus(),typeof n.setSelectionRange=="function"&&n.setSelectionRange(s,s),i.blogBody=n.value,H(),$()}const j=document.createElement("div");j.style.cssText="font-size:0.78rem;font-weight:700;color:#94a3b8;margin-top:0.85rem;",j.textContent="Klik for at indsætte sætningsstartere og bindeord:",m.appendChild(j);const b=[["I dit indlæg skriver du, at ","I dit indlæg skriver du, at…"],["Jeg er helt enig i, at ","Jeg er helt enig…"],["Jeg er delvist enig, fordi ","Jeg er delvist enig…"],["Jeg forstår godt din pointe, men jeg er uenig i, at ","Jeg er uenig…"],[`

For det første `,"For det første…"],[`

For det andet `,"For det andet…"],["På den ene side ","På den ene side…"],["På den anden side ","På den anden side…"],["Desuden ","Desuden…"],[", for ",", for"],[", fordi ",", fordi"],[", så ",", så"],["Selvom ","Selvom…"],[" alligevel ","alligevel"],[" jo ","jo"],[" altså ","altså"],[`

Til sidst vil jeg sige, at `,"Til sidst…"]],g=document.createElement("div");g.className="du3-btn-row",g.style.marginTop="0.4rem",b.forEach(([y,K])=>{const B=document.createElement("button");B.type="button",B.className="du3-pill",B.textContent=K,B.onclick=()=>d(y),g.appendChild(B)}),m.appendChild(g);const c=document.createElement("div");c.className="du3-btn-row",c.style.marginTop="1rem";const h=document.createElement("button");h.type="button",h.className="du3-primary-btn",h.innerHTML=`${ar}<span>Gem som .txt</span>`,h.onclick=()=>{const y=(i.blogTitle.trim()?i.blogTitle.trim()+`

`:"")+i.blogBody.trim();if(!y){i.wsMessage="Skriv lidt tekst først.",p();return}const K=new Blob([y],{type:"text/plain;charset=utf-8"}),B=URL.createObjectURL(K),s=document.createElement("a");s.href=B,s.download="du3_modul4_mobilfri_skoler.txt",document.body.appendChild(s),s.click(),document.body.removeChild(s),URL.revokeObjectURL(B),i.wsMessage="Filen du3_modul4_mobilfri_skoler.txt er hentet.",p()};const r=document.createElement("button");r.type="button",r.className="du3-pill",r.innerHTML=`${sr}<span>Kopiér tekst</span>`,r.onclick=()=>{const y=(i.blogTitle.trim()?i.blogTitle.trim()+`

`:"")+i.blogBody.trim();if(!y){i.wsMessage="Skriv lidt tekst først.",p();return}navigator.clipboard?.writeText&&navigator.clipboard.writeText(y).then(()=>{i.wsMessage="Dit blogindlæg er kopieret.",p()})};const C=document.createElement("button");C.type="button",C.className=`du3-pill ${i.showSample?"active":""}`,C.textContent=i.showSample?"Skjul modelindlæg":"Vis modelindlæg (126 ord)",C.onclick=()=>{i.showSample=!i.showSample,p()};const P=document.createElement("button");if(P.type="button",P.className="du3-pill",P.textContent="Ryd tekst",P.onclick=()=>{if(P.dataset.armed!=="true"){P.dataset.armed="true",P.textContent="Klik igen for at slette";return}i.blogTitle="",i.blogBody="",i.wsMessage="Teksten er ryddet.",H(),p()},c.appendChild(h),c.appendChild(r),c.appendChild(C),c.appendChild(P),m.appendChild(c),i.wsMessage){const y=document.createElement("div");y.style.cssText="margin-top:0.5rem;font-size:0.84rem;color:#7ec4ce;",y.textContent=i.wsMessage,m.appendChild(y)}if(i.showSample){const y=document.createElement("div");y.className="du3-inset is-ok",y.innerHTML=`
                <div class="du3-kicker">Modelindlæg · 126 ord · DU3 Modul 4</div>
                <strong style="display:block;color:#f8fafc;margin-bottom:0.5rem;">Mobilfri skoler giver ro, men hvad med klubben?</strong>
                <p style="margin:0 0 0.55rem;font-size:0.9rem;color:#f1f5f9;"><strong>Indledning:</strong> Kære Maja. I dit indlæg skriver du, at skoler og fritidsklubber skal være helt mobilfri for børn. Jeg er delvist enig med dig, fordi børn bruger for meget tid foran skærme i hverdagen.</p>
                <p style="margin:0 0 0.55rem;font-size:0.9rem;color:#f1f5f9;"><strong>Midte 1:</strong> På den ene side er en mobilfri skole en rigtig god idé. For det første kan eleverne koncentrere sig bedre i timerne. Desuden leger de mere sammen i frikvarteret, så fællesskabet i klassen bliver stærkere.</p>
                <p style="margin:0 0 0.55rem;font-size:0.9rem;color:#f1f5f9;"><strong>Midte 2:</strong> På den anden side er fritidsklubben børnenes fritid. Selvom for meget skærmtid er skidt, er mobilen alligevel praktisk efter skole, når børn og forældre skal lave aftaler.</p>
                <p style="margin:0;font-size:0.9rem;color:#f1f5f9;"><strong>Afslutning:</strong> Til sidst vil jeg sige, at skoler bør være helt mobilfri, mens klubber kan nøjes med tydelige pauser uden mobil.</p>
            `,m.appendChild(y)}const S=document.createElement("aside");return S.style.cssText="background:#101419;border:1px solid rgba(203,213,225,0.14);border-top:3px solid #2b6e78;border-radius:12px;padding:1rem 1.1rem;",S.innerHTML=`
            <div style="display:flex;justify-content:space-between;align-items:baseline;gap:0.5rem;">
                <span class="du3-kicker" style="margin:0;">Ordtæller</span>
                <span id="du3-goal-badge" style="font-size:0.78rem;font-weight:700;color:#fef3c7;">Mangler 100 ord</span>
            </div>
            <div id="du3-ws-wc" style="font-size:2rem;font-weight:800;color:#f8fafc;line-height:1.15;margin-top:0.2rem;">0 ord</div>
            <div class="du3-meter-track"><div class="du3-meter-fill" id="du3-meter-fill"></div></div>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:0.4rem;text-align:center;margin-bottom:0.9rem;">
                <div style="background:#151a21;border-radius:8px;padding:0.45rem;">
                    <div id="du3-stat-p" style="font-weight:800;color:#f8fafc;">0</div>
                    <div style="font-size:0.7rem;color:#94a3b8;">Afsnit</div>
                </div>
                <div style="background:#151a21;border-radius:8px;padding:0.45rem;">
                    <div id="du3-stat-s" style="font-weight:800;color:#f8fafc;">0</div>
                    <div style="font-size:0.7rem;color:#94a3b8;">Sætninger</div>
                </div>
                <div style="background:#151a21;border-radius:8px;padding:0.45rem;">
                    <div id="du3-stat-c" style="font-weight:800;color:#f8fafc;">0</div>
                    <div style="font-size:0.7rem;color:#94a3b8;">Bindeord</div>
                </div>
            </div>
            <div class="du3-kicker" style="margin:0;">Tjekliste til DU3 Modul 4</div>
            <ul class="du3-check-list">
                <li><span class="du3-check-box" id="du3-chk-words"></span><span><strong>Mindst 100 ord</strong> (overskrift + tekst)</span></li>
                <li><span class="du3-check-box" id="du3-chk-title"></span><span><strong>Overskrift</strong> udfyldt øverst</span></li>
                <li><span class="du3-check-box" id="du3-chk-paras"></span><span><strong>Mindst 3 afsnit</strong> (indledning, midte, slut)</span></li>
                <li><span class="du3-check-box" id="du3-chk-stance"></span><span><strong>Referat &amp; holdning</strong> (<em>Maja, skriver, enig/uenig</em>)</span></li>
                <li><span class="du3-check-box" id="du3-chk-reason"></span><span><strong>Grund / modstand</strong> (<em>for, fordi, så, selvom, alligevel</em>)</span></li>
                <li><span class="du3-check-box" id="du3-chk-order"></span><span><strong>Opremsning / to sider</strong> (<em>for det første, på den ene side…</em>)</span></li>
            </ul>
        `,e.wsWords=S.querySelector("#du3-ws-wc"),e.goalBadge=S.querySelector("#du3-goal-badge"),e.meterFill=S.querySelector("#du3-meter-fill"),e.statParas=S.querySelector("#du3-stat-p"),e.statSent=S.querySelector("#du3-stat-s"),e.statConn=S.querySelector("#du3-stat-c"),["words","title","paras","stance","reason","order"].forEach(y=>{e["chk_"+y]=S.querySelector("#du3-chk-"+y)}),a.appendChild(m),a.appendChild(S),t.appendChild(a),t}p()}const kt='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',vt='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',xt='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',mr='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',fr='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>',br='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',hr='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',ur='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"/></svg>',kr='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>',yt={spare_penge:{id:"spare_penge",storageKey:"sh_pd2_spare_penge_v1",kicker:"Prøve i Dansk 2 · E-mail & tekstflow",heroTitle:"Svar på e-mail: At spare penge i hverdagen",heroSubtitle:"Træn de 4 faste dele i en PD2-e-mail og bind dine sætninger sammen med trafiksignalerne fra <strong>8. Tekstens trafik og tekstflow</strong>.",promptLead:"Din ven Carl har skrevet en e-mail til dig. Han vil gerne høre, <strong>hvordan</strong> du lever billigt i hverdagen, og <strong>hvorfor</strong> det er vigtigt for dig at spare penge. Skriv en e-mail tilbage til Carl, hvor du svarer på hans spørgsmål og stiller et spørgsmål til ham til sidst. Du skal skrive <strong>minimum 100 ord</strong>.",sourceTitle:"Indkommende e-mail fra Carl",sourceText:"Hej! Alt er blevet så dyrt for tiden, og jeg bruger alt for mange penge på mad og indkøb hver måned. Du er altid så god til at have styr på økonomien. Hvordan lever du egentlig billigt i hverdagen? Hvad gør du helt konkret, når du handler og laver mad? Og hvorfor er det vigtigt for dig at spare penge — bliver det ikke lidt kedeligt? Skriv endelig snart! Mange hilsner Carl",sourceHighlighted:'Hej! Alt er blevet så dyrt for tiden, og jeg bruger alt for mange penge på mad og indkøb hver måned. Du er altid så god til at have styr på økonomien. <mark class="pd2-mark">Hvordan lever du egentlig billigt i hverdagen?</mark> <mark class="pd2-mark">Hvad gør du helt konkret, når du handler og laver mad?</mark> Og <mark class="pd2-mark">hvorfor er det vigtigt for dig at spare penge</mark> — <mark class="pd2-mark">bliver det ikke lidt kedeligt?</mark> Skriv endelig snart! Mange hilsner Carl',ex1:[{id:"q1",q:"Hvad er det første styrepunkt, du skal svare Carl på?",options:["Hvordan du lever billigt i hverdagen (konkrete handlinger ved indkøb og mad)","Hvor meget din husleje koster hver måned","Hvilken bank du bruger i Danmark"],correct:0,explain:"Rigtigt! Carl spørger helt konkret, hvordan du lever billigt, når du handler og laver mad (Svar på HVORDAN)."},{id:"q2",q:"Hvilket andet styrepunkt skal med i din e-mail?",options:["Kun en liste over priser i supermarkedet","Hvorfor det er vigtigt for dig at spare — og om du synes, det er kedeligt","En beskrivelse af din sidste sommerferie"],correct:1,explain:"Præcis! Du skal både svare på HVORFOR du sparer, og kommentere Carls tanke om, at det måske er kedeligt."},{id:"q3",q:"Hvad hører altid med til en rigtig PD2-e-mail til en ven?",options:["Kun et enkelt afsnit uden hilsen","Emnelinje, venlig hilsen i starten, modspørgsmål og afskedshilsen til sidst","Kun punktform uden hele sætninger"],correct:1,explain:"Helt rigtigt! En god PD2-e-mail åbner venligt, svarer på alle styrepunkter i sammenhængende afsnit og sender bolden tilbage til sidst."}],partsTable:[["1. Hilsen & indledning","Skab venlig kontakt og henvis til Carls spørgsmål","«Hej Carl. Tak for din e-mail! Du spørger, hvordan jeg lever billigt i hverdagen.»"],["2. Svar på HVORDAN","Giv 2 konkrete handlinger med opremsning og følge","«For det første køber jeg ind i discountbutikker. Derudover laver jeg store portioner, så jeg undgår madspild.»"],["3. Svar på HVORFOR","Giv dine grunde og svar på, om det er kedeligt","«Mange tror, at det er kedeligt, men for mig giver det frihed. Fordi mine udgifter er lave, behøver jeg ikke arbejde over. Derfor har jeg mere tid.»"],["4. Afslutning & modspørgsmål","Send bolden tilbage til Carl og rund venligt af","«Hvad med dig? Har du nogle gode sparetip? Mange hilsner Jens»"]],phraseTabs:{hilsen:{label:"1. Hilsen & indledning",items:["Emne: Svar på din e-mail – om at spare penge","Hej Carl. Tak for din e-mail! Det var virkelig hyggeligt at høre fra dig igen.","Du spørger, hvordan jeg lever billigt i hverdagen."]},hvordan:{label:"2. Svar på HVORDAN",items:["For det første køber jeg næsten altid ind i discountbutikker, og jeg kigger efter gule tilbudsmærker.","Derudover laver jeg store portioner mad til flere dage, så jeg undgår madspild og sparer tid.","For det andet laver jeg altid en indkøbsliste, inden jeg går i supermarkedet."]},hvorfor:{label:"3. Svar på HVORFOR",items:["Mange tror, at det er kedeligt at spare, men for mig giver det en stor frihed.","Fordi mine faste udgifter er lave, behøver jeg nemlig ikke at arbejde over.","Derfor har jeg mere tid til mine børn og mine fritidsinteresser."]},slut:{label:"4. Afslutning",items:["Hvad med dig? Har du nogle gode sparetip?","Jeg håber, at du kan bruge nogle af mine idéer.","Mange hilsner [dit navn]"]}},orderBlocks:[{id:"a",role:"Hilsen & kontakt",text:"Hej Carl. Tak for din e-mail! Det var virkelig hyggeligt at høre fra dig igen."},{id:"b",role:"Refererende indledning",text:"Du spørger, hvordan jeg lever billigt i hverdagen."},{id:"c",role:"Svar på HVORDAN (handlinger)",text:"For det første køber jeg ind i discountbutikker. Derudover laver jeg store portioner mad, så jeg undgår madspild."},{id:"d",role:"Svar på HVORFOR (argumenter)",text:"Mange tror, at det er kedeligt, men for mig giver det frihed. Fordi mine udgifter er lave, har jeg mere tid til familien."},{id:"e",role:"Afslutning & modspørgsmål",text:"Hvad med dig? Har du nogle gode sparetip? Mange hilsner Jens"}],initialOrder:["c","a","e","b","d"],svgTraffic:{line1Left:"Jeg laver store portioner,",line1Signal:"så",line1Right:"jeg undgår madspild.",line2Left:"Mange tror det er kedeligt,",line2Signal:"men",line2Right:"det giver mig stor frihed.",line3Left:"Fordi udgifterne er lave,",line3Signal:"derfor",line3Right:"har jeg mere tid til børnene."},ex3:[{id:"c1",before:"Jeg laver store portioner mad til flere dage,",after:"jeg undgår madspild og sparer tid.",options:["så","fordi","men"],correct:0,explain:"«så» viser resultatet / følgen (uden inversion): store portioner → mindre madspild."},{id:"c2",before:"Mange tror, at det er kedeligt at spare,",after:"for mig giver det en stor frihed.",options:["men","derfor","når"],correct:0,explain:"«men» laver et sving (modsætning) fra det kedelige til friheden."},{id:"c3",before:"",after:"mine faste udgifter er lave, behøver jeg nemlig ikke at arbejde over.",options:["Fordi","Derfor","Så"],correct:0,explain:"«Fordi» starter med årsagen (ledsætning) — og udløser V2 i hovedsætningen («behøver jeg»)."},{id:"c4",before:"Jeg behøver ikke at arbejde over.",after:"har jeg mere tid til mine børn og mine fritidsinteresser.",options:["Derfor","Fordi","Selvom"],correct:0,explain:"«Derfor» peger frem på konsekvensen og udløser V2-inversion («har jeg»)."},{id:"c5",before:"Jeg køber ind i discountbutikker,",after:"jeg kigger altid efter gule tilbudsmærker.",options:["og","men","selvom"],correct:0,explain:"«og» kører ligeud og tilføjer endnu en god vane i samme retning."},{id:"c6",before:"Jeg laver altid en indkøbsliste,",after:"jeg skal handle til hele ugen.",options:["når","da","men"],correct:0,explain:"«når» bruges om gentagne vaner (hver gang jeg handler) — «da» er kun om én gang i fortiden."}],builderModes:{fordi:{sentence:'Jeg behøver ikke at arbejde over, <span class="pd2-hl-gold">fordi</span> mine faste udgifter er lave.',rule:"<strong>fordi</strong> giver årsagen til sidst. Efter «fordi» står et evt. «ikke» før verbet."},derfor:{sentence:'Mine faste udgifter er lave. <span class="pd2-hl-teal">Derfor</span> behøver jeg ikke at arbejde over.',rule:"<strong>Derfor</strong> starter en ny sætning med konsekvensen — husk V2-inversion: <em>Derfor behøver jeg…</em>"},saa:{sentence:'Mine faste udgifter er lave, <span class="pd2-hl-teal">så</span> jeg behøver ikke at arbejde over.',rule:"<strong>så</strong> viser følgen i samme sætning med normal ordstilling: <em>jeg behøver ikke…</em>"},selvom:{sentence:'<span class="pd2-hl-coral">Selvom</span> jeg sparer penge hver måned, lever jeg <span class="pd2-hl-teal">alligevel</span> et godt og frit liv.',rule:"<strong>Selvom … alligevel</strong> anerkender forhindringen, men viser gennembruddet."}},staccatoBad:"Jeg handler i discountbutikker. Jeg ser efter tilbud. Jeg laver meget mad. Jeg smider ikke mad ud. Mine udgifter er lave. Jeg arbejder ikke over. Jeg har tid til mine børn.",staccatoGood:"For det første køber jeg næsten altid ind i discountbutikker, <strong>og</strong> jeg kigger efter gule tilbudsmærker. <strong>Derudover</strong> laver jeg store portioner mad til flere dage, <strong>så</strong> jeg undgår madspild. <strong>Fordi</strong> mine faste udgifter er lave, behøver jeg ikke at arbejde over. <strong>Derfor</strong> har jeg mere tid til mine børn.",ex4:[{id:"f1",before:"Hvilken sætning har korrekt V2-ordstilling efter «Derfor»?",after:"",options:["Derfor har jeg mere tid til mine børn.","Derfor jeg har mere tid til mine børn.","Derfor mere tid jeg har til mine børn."],correct:0,explain:"Rigtigt! «Derfor» står på Plads 1, så verbet («har») skal stå på Plads 2 før «jeg»."},{id:"f2",before:"Hvilket opremsningsord passer til dit ANDET sparetips?",after:"",options:["Derudover","For det første","Mange hilsner"],correct:0,explain:"Præcis! Efter «For det første» binder «Derudover» (eller «For det andet») næste tip roligt på."},{id:"f3",before:"Ret trafikproppen: «Jeg laver en madplan, ___ jeg ikke køber unødvendige ting.»",after:"",options:["så","derfor","da"],correct:0,explain:"Flot! «så» forbinder handlingen med dens direkte resultat i samme sætning."},{id:"f4",before:"Hvilken sætning bruger «at» rigtigt til en holdning?",after:"",options:["Mange tror, at det er kedeligt at spare.","Mange tror, fordi det er kedeligt at spare.","Mange tror, derfor det er kedeligt at spare."],correct:0,explain:"Helt rigtigt! Efter «tror / synes / mener» indleder «at» selve indholdet."},{id:"f5",before:"Hvad er forskellen på «da» og «når» i denne sætning? «___ jeg flyttede hjemmefra i 2021, lærte jeg at lave budget.»",after:"",options:["Da (én bestemt gang i fortiden)","Når (gentagen vane)","Så (resultat)"],correct:0,explain:"Spot on! At flytte hjemmefra i 2021 skete én gang i fortiden — derfor «Da»."}],relayExampleBad:"Jeg handler i Netto. Jeg laver mad til tre dage. Jeg sparer mange penge. Jeg har mere fritid.",relayExampleGood:'Jeg handler i Netto og laver <span class="pd2-hl-gold">store portioner mad</span>. <span class="pd2-hl-teal">De store portioner</span> sparer mig for både tid og penge. <span class="pd2-hl-teal">Den ekstra tid</span> bruger jeg sammen med mine børn.',ex5:[{id:"r1",s1:"Jeg kigger altid efter gule tilbudsmærker i supermarkedet.",options:["De tilbud gør min madregning meget lavere hver måned.","Jeg kan godt lide at cykle i weekenden.","Min nabo arbejder i en bank."],correct:0,explain:"Rigtigt! «De tilbud» griber stafetten direkte fra «gule tilbudsmærker»."},{id:"r2",s1:"Fordi mine faste udgifter er lave, behøver jeg ikke at arbejde over.",options:["Derfor har jeg mere tid til mine børn og mine fritidsinteresser.","Kaffe er dyrt på café.","Jeg købte en ny jakke sidste år."],correct:0,explain:"Perfekt! «Derfor» bygger direkte videre på, at du ikke behøver at arbejde over."},{id:"r3",s1:"Hvilken sætning har korrekt V2 efter «Fordi …» forrest?",options:["Fordi mine udgifter er lave, har jeg ro i hverdagen.","Fordi mine udgifter er lave, jeg har ro i hverdagen.","Fordi er mine udgifter lave, har jeg ro i hverdagen."],correct:0,explain:"Helt rigtigt! Når hele «Fordi …»-sætningen står på Plads 1, kommer verbet «har» lige efter kommaet."},{id:"r4",s1:"Vælg rigtigt tidssignal: «___ jeg handler om søndagen, følger jeg altid min madplan.»",options:["Når (det er en fast vane hver søndag)","Da (det skete kun én gang)","For (kigger bagud)"],correct:0,explain:"Ja! «om søndagen» er en gentagen vane — derfor «Når»."}],ideaTabs:{hilsen:{label:"1. Hilsen & indledning",cards:[{title:"Venlig åbning",text:"Hej Carl. Tak for din e-mail! Det var virkelig hyggeligt at høre fra dig igen."},{title:"Referér til spørgsmålet",text:"Du spørger, hvordan jeg lever billigt i hverdagen, og hvorfor jeg gør det."}]},hvordan:{label:"2. Svar på HVORDAN",cards:[{title:"Indkøb & tilbud",text:"For det første køber jeg næsten altid ind i discountbutikker, og jeg kigger efter gule tilbudsmærker."},{title:"Madplan & rester",text:"Derudover laver jeg store portioner mad til flere dage, så jeg undgår madspild og sparer både tid og penge."},{title:"Genbrug & cykel",text:"Jeg tager også cyklen i stedet for bilen, og jeg køber ofte tøj i genbrugsbutikker."}]},hvorfor:{label:"3. Svar på HVORFOR",cards:[{title:"Frihed frem for kedsomhed",text:"Mange tror, at det er kedeligt at spare, men for mig giver det en stor frihed i hverdagen."},{title:"Mindre overarbejde",text:"Fordi mine faste udgifter er lave, behøver jeg nemlig ikke at arbejde over."},{title:"Mere tid til familien",text:"Derfor har jeg mere tid til mine børn og mine fritidsinteresser."}]},slut:{label:"4. Afslutning & modspørgsmål",cards:[{title:"Send bolden tilbage",text:"Hvad med dig? Har du nogle gode sparetip, som du bruger i hverdagen?"},{title:"Venlig afsked",text:"Jeg glæder mig til at høre fra dig. Mange hilsner Jens"}]}},starterChips:["Hej Carl. Tak for din e-mail!","Du spørger, hvordan jeg lever billigt i hverdagen.","For det første køber jeg ind i discountbutikker,","Derudover laver jeg store portioner mad, så","Mange tror, at det er kedeligt, men","Fordi mine faste udgifter er lave,","Derfor har jeg mere tid til","Hvad med dig? Har du nogle gode sparetip? Mange hilsner"],defaultSubject:"Svar på din e-mail – om at spare penge",modelText:`Emne: Svar på din e-mail – om at spare penge

Hej Carl. Tak for din e-mail! Det var virkelig hyggeligt at høre fra dig igen. Du spørger, hvordan jeg lever billigt i hverdagen.

For det første køber jeg næsten altid ind i discountbutikker, og jeg kigger altid efter gule tilbudsmærker. Derudover laver jeg store portioner mad til flere dage, så jeg undgår madspild og sparer tid.

Mange tror, at det er kedeligt at spare, men for mig giver det en stor frihed. Fordi mine faste udgifter er lave, behøver jeg nemlig ikke at arbejde over. Derfor har jeg mere tid til mine børn og mine fritidsinteresser.

Hvad med dig? Har du nogle gode sparetip?
Mange hilsner Jens`,checkPatterns:{hvordan:/\b(for det første|derudover|for det andet|køber|handler|laver|mad|tilbud|discount|cykler|budget|sparer)\b/i,hvorfor:/\b(fordi|derfor|frihed|tid|kedeligt|vigtigt|udgifter|arbejde|familien|børn)\b/i}},boernehave:{id:"boernehave",storageKey:"sh_pd2_boernehave_v1",kicker:"Prøve i Dansk 2 · E-mail & tekstflow",heroTitle:"Svar på e-mail: Nyt job i børnehaven",heroSubtitle:"Træn de 4 faste dele i en PD2-e-mail og brug trafiksignalerne (<strong>for det første, fordi, når, desuden, så, alligevel</strong>) fra <strong>8. Tekstens trafik og tekstflow</strong>.",promptLead:"Din veninde Emma har skrevet en e-mail til dig. Hun vil gerne høre om dit nye arbejde i en børnehave: <strong>Hvad</strong> kan du godt lide ved jobbet, og <strong>hvorfor</strong> kan arbejdet somme tider være hårdt og stressende? Skriv en e-mail tilbage til Emma (<strong>minimum 100 ord</strong>) og rund af med et spørgsmål til hende.",sourceTitle:"Indkommende e-mail fra Emma",sourceText:"Hej! Tillykke med dit nye job! Jeg glæder mig til at høre, hvordan det går i børnehaven. Hvordan er det at arbejde der, og hvad kan du bedst lide at lave sammen med børnene? Jeg har også hørt, at arbejdet i en børnehave somme tider kan være hårdt og stressende — oplever du også det, og hvorfor? Håber vi snart kan ses! Kærlig hilsen Emma",sourceHighlighted:'Hej! Tillykke med dit nye job! Jeg glæder mig til at høre, hvordan det går i børnehaven. <mark class="pd2-mark">Hvordan er det at arbejde der, og hvad kan du bedst lide at lave sammen med børnene?</mark> Jeg har også hørt, at arbejdet i en børnehave somme tider kan være <mark class="pd2-mark">hårdt og stressende — oplever du også det, og hvorfor?</mark> Håber vi snart kan ses! Kærlig hilsen Emma',ex1:[{id:"q1",q:"Hvad er det første styrepunkt, Emma spørger om?",options:["Hvordan det er at arbejde i børnehaven, og hvad du godt kan lide ved jobbet","Hvad din løn er før skat","Hvilken uddannelse Emma selv skal tage"],correct:0,explain:"Rigtigt! Du skal først fortælle om det positive ved dit nye job som medhjælper i børnehaven."},{id:"q2",q:"Hvad er det andet styrepunkt, du skal forklare?",options:["Kun hvad børnene spiser til frokost","Hvorfor arbejdet somme tider kan være hårdt og stressende","Hvordan vejret var i sidste uge"],correct:1,explain:"Præcis! Emma spørger direkte, hvorfor jobbet kan være hårdt og stressende — her skal du bruge årsags- og betingelsessignaler (fordi, når, desuden)."},{id:"q3",q:"Hvordan binder man bedst en god afslutning på en PD2-e-mail til en veninde?",options:["Stop brat efter sidste problem","Slut positivt («Alligevel er jeg glad…»), stil et modspørgsmål og foreslå at ses","Skriv kun dit efternavn uden hilsen"],correct:1,explain:"Helt rigtigt! Et gennembrud med «Alligevel» + et varmt modspørgsmål giver både god balance og ægte brevtone."}],partsTable:[["1. Hilsen & indledning","Tak for e-mailen og fortæl kort om det nye job","«Hej Emma. Tak for din e-mail. Du spørger om mit nye arbejde. Jeg er startet som medhjælper i en børnehave.»"],["2. Svar på HVORDAN (Det gode)","Nævn 2 gode ting ved hverdagen i børnehaven","«For det første kan jeg godt lide at lege med børnene i gården. For det andet har jeg besluttet at lære alle deres navne, fordi det er praktisk.»"],["3. Svar på HVORFOR (Udfordringer)","Forklar larm og travlhed — og slut med «Alligevel»","«Det er mest, fordi der ofte er meget larm. Når mange børn græder på samme tid, kan det være svært… Alligevel er jeg glad for jobbet.»"],["4. Afslutning & modspørgsmål","Spørg til Emma og foreslå en kop kaffe","«Hvordan går det med dig? Lad os snart drikke en kop kaffe sammen! De bedste hilsner»"]],phraseTabs:{hilsen:{label:"1. Hilsen & indledning",items:["Hej Emma. Tak for din e-mail. Det var dejligt at høre fra dig!","Du spørger om mit nye arbejde. Jeg er startet som medhjælper i en børnehave.","Børnene er søde, og arbejdet er rigtig godt."]},hvordan:{label:"2. Det positive job",items:["For det første kan jeg godt lide at lege med børnene i gården.","For det andet har jeg besluttet at lære alle deres navne, fordi det er nemt og praktisk.","Derudover har jeg fået nogle rigtig søde kolleger, som hjælper mig meget."]},hvorfor:{label:"3. Hvorfor det er hårdt",items:["Du spørger også, hvorfor arbejdet somme tider er hårdt og stressende. Det er mest, fordi der ofte er meget larm i børnehaven.","Når mange børn græder på samme tid, kan det være svært at være helt rolig.","Desuden mener jeg, at vi ikke altid har nok voksne på arbejdet, når en kollega er syg. Så skal vi arbejde meget hurtigt.","Alligevel er jeg glad for at arbejde der, fordi det er et godt job."]},slut:{label:"4. Afslutning",items:["Hvordan går det med dig?","Lad os snart drikke en kop kaffe sammen!","De bedste hilsner [dit navn]"]}},orderBlocks:[{id:"a",role:"Hilsen & tak",text:"Hej Emma. Tak for din e-mail. Det var dejligt at høre fra dig!"},{id:"b",role:"Introduktion til jobbet",text:"Du spørger om mit nye arbejde. Jeg er startet som medhjælper i en børnehave. Børnene er søde, og arbejdet er godt."},{id:"c",role:"Det positive (For det første / andet)",text:"For det første kan jeg godt lide at lege med børnene i gården. For det andet lærer jeg alle deres navne, fordi det er praktisk."},{id:"d",role:"Udfordringer & gennembrud",text:"Arbejdet er somme tider hårdt, fordi der er meget larm. Når en kollega er syg, skal vi arbejde hurtigt. Alligevel er jeg glad for jobbet."},{id:"e",role:"Afslutning & modspørgsmål",text:"Hvordan går det med dig? Lad os snart drikke en kop kaffe sammen! De bedste hilsner"}],initialOrder:["d","a","e","b","c"],svgTraffic:{line1Left:"Jeg lærer deres navne,",line1Signal:"fordi",line1Right:"det er nemt og praktisk.",line2Left:"Når en kollega er syg,",line2Signal:"så",line2Right:"skal vi arbejde meget hurtigt.",line3Left:"Der er ofte meget larm,",line3Signal:"alligevel",line3Right:"er jeg glad for mit job."},ex3:[{id:"c1",before:"For det andet har jeg besluttet at lære alle deres navne,",after:"det er nemt og praktisk.",options:["fordi","men","derfor"],correct:0,explain:"«fordi» forklarer årsagen til, at du vil lære børnenes navne."},{id:"c2",before:"",after:"mange børn græder på samme tid, kan det være svært at være helt rolig.",options:["Når","Da","Derfor"],correct:0,explain:"«Når» bruges om noget, der sker flere gange i hverdagen (gentagne situationer) — og udløser V2 («kan det»)."},{id:"c3",before:"",after:"mener jeg, at vi ikke altid har nok voksne på arbejdet, når en kollega er syg.",options:["Desuden","Fordi","Selvom"],correct:0,explain:"«Desuden» tilføjer en ny grund oven i den første (larm) — med V2-inversion («mener jeg»)."},{id:"c4",before:"Vi har ikke altid nok voksne, når en kollega er syg.",after:"skal vi arbejde meget hurtigt.",options:["Så","Fordi","At"],correct:0,explain:"«Så» på Plads 1 (med V2: «skal vi») viser den direkte konsekvens i den situation."},{id:"c5",before:"",after:"er jeg glad for at arbejde der, fordi det er et godt job.",options:["Alligevel","Fordi","Og"],correct:0,explain:"«Alligevel» skaber gennembruddet: på trods af larm og travlhed er du stadig glad for jobbet!"},{id:"c6",before:"Børnene er søde,",after:"arbejdet er rigtig godt.",options:["og","selvom","fordi"],correct:0,explain:"«og» kører ligeud mellem to positive udsagn i samme retning."}],builderModes:{fordi:{sentence:'Arbejdet er somme tider hårdt, <span class="pd2-hl-gold">fordi</span> der ofte er meget larm i børnehaven.',rule:"<strong>fordi</strong> forklarer årsagen til sidst (hvorfor arbejdet er hårdt)."},derfor:{sentence:'Der er ofte meget larm i børnehaven. <span class="pd2-hl-teal">Derfor</span> kan arbejdet somme tider være stressende.',rule:"<strong>Derfor</strong> peger frem på konsekvensen og kræver V2-inversion: <em>Derfor kan arbejdet…</em>"},saa:{sentence:'En kollega er syg, <span class="pd2-hl-teal">så</span> vi skal arbejde meget hurtigt i dag.',rule:"<strong>så</strong> viser følgen direkte i samme sætning med normal ordstilling: <em>vi skal arbejde…</em>"},selvom:{sentence:'<span class="pd2-hl-coral">Selvom</span> der ofte er travlt, er jeg <span class="pd2-hl-teal">alligevel</span> rigtig glad for at arbejde der.',rule:"<strong>Selvom … alligevel</strong> anerkender forhindringen (travlhed), men slutter med glæden ved jobbet."}},staccatoBad:"Jeg arbejder i en børnehave. Jeg leger med børnene. Jeg lærer deres navne. Det er praktisk. Der er meget larm. En kollega er syg. Vi arbejder hurtigt. Jeg er glad for jobbet.",staccatoGood:"For det første kan jeg godt lide at lege med børnene i gården. <strong>For det andet</strong> lærer jeg alle deres navne, <strong>fordi</strong> det er praktisk. Arbejdet kan være hårdt, <strong>fordi</strong> der ofte er meget larm. <strong>Når</strong> en kollega er syg, skal vi arbejde meget hurtigt. <strong>Alligevel</strong> er jeg glad for jobbet.",ex4:[{id:"f1",before:"Hvilken sætning har korrekt V2-ordstilling efter «Når …» forrest?",after:"",options:["Når mange børn græder på samme tid, kan det være svært at være rolig.","Når mange børn græder på samme tid, det kan være svært at være rolig.","Når græder mange børn på samme tid, kan det være svært."],correct:0,explain:"Rigtigt! Hele «Når …»-ledsætningen står på Plads 1, så verbet («kan») står på Plads 2 før «det»."},{id:"f2",before:"Hvor skal «ikke» stå i denne ledsætning efter «at»? «Desuden mener jeg, at vi ___ nok voksne.»",after:"",options:["ikke altid har","har ikke altid","altid har ikke"],correct:0,explain:"Præcis! Inde i en «at»-ledsætning hopper «ikke» (og «altid») ind foran verbet: «at vi ikke altid har»."},{id:"f3",before:"Hvilken sætning har korrekt V2 efter «Alligevel»?",after:"",options:["Alligevel er jeg glad for at arbejde der.","Alligevel jeg er glad for at arbejde der.","Alligevel glad er jeg for at arbejde der."],correct:0,explain:"Flot! «Alligevel» står på Plads 1 → verbet «er» på Plads 2 før «jeg»."},{id:"f4",before:"Vælg rigtigt tidssignal: «___ jeg startede i børnehaven i mandags, var jeg lidt nervøs.»",after:"",options:["Da (én bestemt start i fortiden)","Når (gentagen vane)","Derfor (konsekvens)"],correct:0,explain:"Helt rigtigt! Din første dag i mandags skete én bestemt gang i fortiden — derfor «Da»."},{id:"f5",before:"Hvilket ord binder dit næste argument på efter «Det er mest, fordi der er larm.»?",after:"",options:["Desuden mener jeg, at …","For det første …","Hej Emma …"],correct:0,explain:"Super! «Desuden» (med V2: «Desuden mener jeg») lægger et ekstra argument pænt ovenpå."}],relayExampleBad:"Jeg arbejder i en børnehave. Jeg leger i gården. Jeg hører meget larm. Jeg har travlt. Jeg er glad.",relayExampleGood:'Jeg er startet i <span class="pd2-hl-gold">en børnehave</span>. <span class="pd2-hl-teal">Der</span> leger jeg med børnene og oplever både glæde og <span class="pd2-hl-gold">travlhed</span>. <span class="pd2-hl-teal">Travlheden</span> kommer især, når en kollega er syg — men <span class="pd2-hl-teal">alligevel</span> er jeg rigtig glad for jobbet.',ex5:[{id:"r1",s1:"Jeg er startet som medhjælper i en børnehave.",options:["Børnene der er søde, og arbejdet er rigtig godt.","Jeg spiser ofte pasta til aftensmad.","Min cykel har fået nye bremser."],correct:0,explain:"Rigtigt! «Børnene der» griber stafetten direkte fra «en børnehave»."},{id:"r2",s1:"Du spørger også, hvorfor arbejdet somme tider er hårdt og stressende.",options:["Det er mest, fordi der ofte er meget larm i børnehaven.","Jeg elsker at gå i biografen i weekenden.","Børnehaven har et grønt tag."],correct:0,explain:"Perfekt! «Det» griber direkte tilbage i spørgsmålet om, hvorfor arbejdet er hårdt."},{id:"r3",s1:"Hvilken sætning har korrekt V2 efter «Desuden»?",options:["Desuden mener jeg, at vi mangler flere voksne.","Desuden jeg mener, at vi mangler flere voksne.","Desuden at vi mangler flere voksne mener jeg."],correct:0,explain:"Helt rigtigt! «Desuden» på Plads 1 kræver verbet «mener» på Plads 2."},{id:"r4",s1:"Vælg rigtigt tidssignal: «___ mange børn græder på samme tid, kan det være svært at bevare roen.»",options:["Når (sker igen og igen i hverdagen)","Da (skete kun én gang i fortiden)","Men (modsætning)"],correct:0,explain:"Ja! Det er en gentagen hverdagssituation — derfor «Når»."}],ideaTabs:{hilsen:{label:"1. Hilsen & indledning",cards:[{title:"Venlig åbning",text:"Hej Emma. Tak for din e-mail. Det var dejligt at høre fra dig!"},{title:"Introduktion til jobbet",text:"Du spørger om mit nye arbejde. Jeg er startet som medhjælper i en børnehave. Børnene er søde, og arbejdet er godt."}]},hvordan:{label:"2. Det positive job",cards:[{title:"Leg i gården",text:"For det første kan jeg godt lide at lege med børnene i gården, når vejret er godt."},{title:"Lære navne",text:"For det andet har jeg besluttet at lære alle deres navne, fordi det er nemt og praktisk."},{title:"Gode kolleger",text:"Derudover har jeg søde kolleger, som altid hjælper mig, hvis jeg har spørgsmål."}]},hvorfor:{label:"3. Hvorfor det er hårdt",cards:[{title:"Larm i børnehaven",text:"Du spørger også, hvorfor arbejdet somme tider er hårdt og stressende. Det er mest, fordi der ofte er meget larm i børnehaven."},{title:"Når mange græder",text:"Når mange børn græder på samme tid, kan det være svært at være helt rolig."},{title:"Sygdom & travlhed",text:"Desuden mener jeg, at vi ikke altid har nok voksne på arbejdet, når en kollega er syg. Så skal vi arbejde meget hurtigt."},{title:"Positivt gennembrud",text:"Alligevel er jeg glad for at arbejde der, fordi det er et meningsfuldt og godt job."}]},slut:{label:"4. Afslutning & modspørgsmål",cards:[{title:"Send bolden tilbage",text:"Hvordan går det med dig? Har du også travlt på dit arbejde?"},{title:"Forslag om kaffe",text:"Lad os snart drikke en kop kaffe sammen! De bedste hilsner"}]}},starterChips:["Hej Emma. Tak for din e-mail.","Du spørger om mit nye arbejde.","For det første kan jeg godt lide at","For det andet har jeg besluttet at","Du spørger også, hvorfor arbejdet er hårdt. Det er mest, fordi","Når mange børn græder på samme tid,","Desuden mener jeg, at","Alligevel er jeg glad for at arbejde der, fordi","Hvordan går det med dig? De bedste hilsner"],defaultSubject:"Svar på din e-mail – om mit nye arbejde i en børnehave",modelText:`Hej Emma. Tak for din e-mail. Det var dejligt at høre fra dig!

Du spørger om mit nye arbejde. Jeg er startet som medhjælper i en børnehave. Børnene er søde, og arbejdet er godt.

For det første kan jeg godt lide at lege med børnene i gården. For det andet har jeg besluttet at lære alle deres navne, fordi det er nemt og praktisk.

Du spørger også, hvorfor arbejdet somme tider er hårdt og stressende. Det er mest, fordi der ofte er meget larm i børnehaven. Når mange børn græder på samme tid, kan det være svært at være helt rolig. Desuden mener jeg, at vi ikke altid har nok voksne på arbejdet, når en kollega er syg. Så skal vi arbejde meget hurtigt. Alligevel er jeg glad for at arbejde der, fordi det er et godt job.

Hvordan går det med dig? Lad os snart drikke en kop kaffe sammen!
De bedste hilsner`,checkPatterns:{hvordan:/\b(for det første|for det andet|derudover|lege|gården|navne|kolleger|børnene|søde|godt)\b/i,hvorfor:/\b(fordi|når|desuden|larm|græder|syg|hurtigt|stressende|hårdt|alligevel)\b/i}}};function vr(_){try{const D=localStorage.getItem(_);if(D)return JSON.parse(D)}catch{}return{}}function xr(_,D){try{localStorage.setItem(_,JSON.stringify(D))}catch{}}function yr(_){const D=(_||"").trim();return D?D.split(/\s+/).length:0}function wr(_){const D=(_||"").trim();return D?D.split(/\n\s*\n/).filter(i=>i.trim().length>0).length:0}function jr(_){const D=(_||"").trim();return D?D.split(/[.!?]+/).filter(i=>i.trim().length>2).length:0}function _r(_){const D=(_||"").toLowerCase();return["for det første","for det andet","derudover","desuden","fordi","derfor","selvom","alligevel","men","så","når","da"].filter(H=>new RegExp(`(?:^|[^a-zæøå])${H.replace(/\s+/g,"\\s+")}(?:$|[^a-zæøå])`,"i").test(D))}function Er(){if(document.getElementById("pd2-workshop-styles"))return;const _=document.createElement("style");_.id="pd2-workshop-styles",_.textContent=`
        .pd2-root {
            max-width: 920px;
            margin: 0 auto;
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
            color: #e2e8f0;
            font-family: 'Outfit', system-ui, -apple-system, sans-serif;
        }
        .pd2-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 16px;
            padding: 1.5rem 1.65rem;
        }
        @media (max-width: 640px) {
            .pd2-card { padding: 1.15rem 1.05rem; }
        }
        .pd2-kicker {
            font-size: 0.74rem;
            font-weight: 700;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            color: #7ec4ce;
            margin-bottom: 0.3rem;
        }
        .pd2-h2 {
            margin: 0 0 0.45rem;
            font-size: 1.34rem;
            font-weight: 700;
            color: #f8fafc;
            line-height: 1.24;
        }
        .pd2-p {
            margin: 0;
            font-size: 0.94rem;
            color: #cbd5e1;
            line-height: 1.62;
            max-width: 70ch;
        }
        .pd2-btn-row {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            align-items: center;
            margin-top: 0.85rem;
        }
        .pd2-pill {
            display: inline-flex;
            align-items: center;
            gap: 0.36rem;
            background: #1a212b;
            color: #cbd5e1;
            border: 1px solid rgba(203, 213, 225, 0.15);
            border-radius: 999px;
            padding: 0.42rem 0.88rem;
            font-size: 0.82rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.15s ease;
        }
        .pd2-pill:hover { border-color: rgba(203, 213, 225, 0.4); color: #f8fafc; }
        .pd2-pill.active { background: #e2e8f0; color: #0f172a; border-color: #e2e8f0; }
        .pd2-primary-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            background: #2b6e78;
            color: #f8fafc;
            border: 1px solid #4c9ba6;
            border-radius: 10px;
            padding: 0.6rem 1.05rem;
            font-size: 0.86rem;
            font-weight: 700;
            cursor: pointer;
            transition: background 0.15s ease;
        }
        .pd2-primary-btn:hover { background: #35838f; }
        .pd2-ghost-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            background: #1a212b;
            color: #cbd5e1;
            border: 1px solid rgba(203, 213, 225, 0.18);
            border-radius: 10px;
            padding: 0.56rem 0.92rem;
            font-size: 0.83rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.15s ease;
        }
        .pd2-ghost-btn:hover { border-color: rgba(203, 213, 225, 0.45); color: #f8fafc; }
        .pd2-inset {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-left: 3px solid #2b6e78;
            border-radius: 12px;
            padding: 1rem 1.15rem;
            margin-top: 0.9rem;
        }
        .pd2-inset.is-gold { border-left-color: #d9a54c; background: rgba(217, 165, 76, 0.06); }
        .pd2-inset.is-ok { border-left-color: #4c9ba6; background: rgba(43, 110, 120, 0.14); }
        .pd2-inset.is-bad { border-left-color: #d96b6b; background: rgba(217, 107, 107, 0.1); }
        .pd2-mark {
            background: rgba(217, 165, 76, 0.22);
            color: #fef3c7;
            padding: 1px 5px;
            border-radius: 4px;
            font-weight: 600;
        }
        .pd2-hl-teal { background: rgba(43, 110, 120, 0.3); border: 1px solid #4c9ba6; color: #f8fafc; padding: 1px 6px; border-radius: 5px; font-weight: 700; }
        .pd2-hl-gold { background: rgba(217, 165, 76, 0.22); border: 1px solid #d9a54c; color: #fef3c7; padding: 1px 6px; border-radius: 5px; font-weight: 700; }
        .pd2-hl-coral { background: rgba(217, 107, 107, 0.2); border: 1px solid #d96b6b; color: #fecaca; padding: 1px 6px; border-radius: 5px; font-weight: 700; }
        .pd2-ex {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 14px;
            padding: 1.1rem 1.2rem;
            margin-top: 1.05rem;
        }
        .pd2-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 0.85rem;
            font-size: 0.88rem;
        }
        .pd2-table th {
            text-align: left;
            padding: 0.6rem 0.7rem;
            color: #7ec4ce;
            border-bottom: 1px solid rgba(203, 213, 225, 0.16);
            font-size: 0.76rem;
            text-transform: uppercase;
            letter-spacing: 0.08em;
        }
        .pd2-table td {
            padding: 0.65rem 0.7rem;
            border-bottom: 1px solid rgba(203, 213, 225, 0.08);
            color: #cbd5e1;
            vertical-align: top;
            line-height: 1.5;
        }
        .pd2-order-item {
            display: flex;
            align-items: center;
            gap: 0.75rem;
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 10px;
            padding: 0.7rem 0.85rem;
            margin-top: 0.5rem;
        }
        .pd2-order-item.is-right { border-color: #4c9ba6; background: rgba(43, 110, 120, 0.16); }
        .pd2-order-item.is-wrong { border-color: #d96b6b; background: rgba(217, 107, 107, 0.1); }
        .pd2-slot-pill {
            display: inline-block;
            min-width: 68px;
            text-align: center;
            padding: 0.1rem 0.55rem;
            border-radius: 6px;
            border: 1px dashed #7ec4ce;
            background: rgba(43, 110, 120, 0.18);
            color: #f8fafc;
            font-weight: 700;
        }
        .pd2-grid-2 {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 0.85rem;
            margin-top: 0.9rem;
        }
        @media (max-width: 720px) {
            .pd2-grid-2 { grid-template-columns: 1fr; }
        }
        .pd2-idea-card {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 12px;
            padding: 0.95rem 1.05rem;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            gap: 0.75rem;
        }
        .pd2-stats-grid {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 0.65rem;
            margin-top: 0.9rem;
        }
        @media (max-width: 640px) {
            .pd2-stats-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        .pd2-stat {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 10px;
            padding: 0.7rem 0.8rem;
            text-align: center;
        }
        .pd2-stat-num { font-size: 1.35rem; font-weight: 800; color: #f8fafc; line-height: 1.1; }
        .pd2-stat-lbl { font-size: 0.72rem; color: #94a3b8; margin-top: 0.25rem; text-transform: uppercase; letter-spacing: 0.06em; }
        .pd2-input, .pd2-textarea {
            width: 100%;
            box-sizing: border-box;
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.18);
            border-radius: 10px;
            color: #f8fafc;
            font-family: inherit;
            font-size: 0.96rem;
            padding: 0.75rem 0.9rem;
            outline: none;
        }
        .pd2-input:focus, .pd2-textarea:focus { border-color: #4c9ba6; }
        .pd2-textarea { min-height: 230px; line-height: 1.65; resize: vertical; }
        .pd2-check-list {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 0.55rem;
            margin-top: 0.85rem;
        }
        @media (max-width: 640px) {
            .pd2-check-list { grid-template-columns: 1fr; }
        }
        .pd2-check-row {
            display: flex;
            align-items: center;
            gap: 0.55rem;
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.12);
            border-radius: 9px;
            padding: 0.55rem 0.75rem;
            font-size: 0.83rem;
            color: #94a3b8;
        }
        .pd2-check-row.done { border-color: #4c9ba6; background: rgba(43, 110, 120, 0.16); color: #f8fafc; }
        .pd2-check-dot {
            width: 18px;
            height: 18px;
            border-radius: 50%;
            border: 1.5px solid rgba(203, 213, 225, 0.35);
            display: inline-flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
        }
        .pd2-check-row.done .pd2-check-dot { background: #2b6e78; border-color: #4c9ba6; color: #f8fafc; }
        .pd2-progress-track {
            height: 8px;
            border-radius: 999px;
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.14);
            overflow: hidden;
            margin-top: 0.55rem;
        }
        .pd2-progress-fill { height: 100%; background: #2b6e78; transition: width 0.25s ease; }
    `,document.head.appendChild(_)}function $r(_,D={}){const i=D.taskId&&yt[D.taskId]?D.taskId:"spare_penge",{navigateFn:H,onSendToAiPrompt:x}=D,e=yt[i];Er(),_.innerHTML="";const $=vr(e.storageKey),p={showHighlight:!!$.showHighlight,ex1:$.ex1||{},phraseTab:$.phraseTab||"hilsen",order:Array.isArray($.order)&&$.order.length===e.orderBlocks.length?$.order:[...e.initialOrder],orderChecked:!!$.orderChecked,ex3:$.ex3||{},builderMode:$.builderMode||"fordi",ex4:$.ex4||{},ex5:$.ex5||{},ideaTab:$.ideaTab||"hilsen",subject:typeof $.subject=="string"?$.subject:e.defaultSubject,body:typeof $.body=="string"?$.body:"",showModel:!!$.showModel,confirmClear:!1,insertNotice:""},z=()=>xr(e.storageKey,p),N={};function V(){const k=yr(p.body),T=wr(p.body),t=jr(p.body),a=_r(p.body),m=Math.min(100,Math.round(k/100*100));N.words&&(N.words.textContent=String(k)),N.paras&&(N.paras.textContent=String(T)),N.sents&&(N.sents.textContent=String(t)),N.conns&&(N.conns.textContent=String(a.length)),N.bar&&(N.bar.style.width=`${m}%`),N.goalLbl&&(N.goalLbl.textContent=k>=100?`Mål nået! Du har skrevet ${k} ord (krav: minimum 100 ord).`:`${k} / 100 ord — mangler ${100-k} ord for at nå PD2-målet.`,N.goalLbl.style.color=k>=100?"#5eead4":"#cbd5e1");const l=[{id:"c_hilsen",ok:/\b(hej|kære|tak for)\b/i.test(p.body)&&/\b(hilsen|hilsner|ses|snart)\b/i.test(p.body),lbl:"Venlig hilsen i start + afsked til sidst"},{id:"c_hvordan",ok:e.checkPatterns.hvordan.test(p.body),lbl:"Svar på styrepunkt 1 (HVORDAN / konkret)"},{id:"c_hvorfor",ok:e.checkPatterns.hvorfor.test(p.body),lbl:"Svar på styrepunkt 2 (HVORFOR / grunde)"},{id:"c_sigs",ok:a.length>=3,lbl:`Mindst 3 trafiksignaler (du har ${a.length})`},{id:"c_q",ok:/\?/.test(p.body),lbl:"Modspørgsmål til modtageren (?)"},{id:"c_words",ok:k>=100,lbl:"Minimum 100 ord nået"}];N.checkHost&&(N.checkHost.innerHTML=l.map(n=>`
                <div class="pd2-check-row ${n.ok?"done":""}">
                    <span class="pd2-check-dot">${n.ok?vt:""}</span>
                    <span>${n.lbl}</span>
                </div>
            `).join("")),N.aiBtn&&(N.aiBtn.disabled=k===0,N.aiBtn.style.opacity=k===0?"0.5":"1")}function X(k){const T=p.body.trim();p.body=T?`${T} ${k}`:k,p.insertNotice=`Sat ind i dit skriveværksted: «${k.slice(0,52)}${k.length>52?"…":""}»`,z(),I();const t=_.querySelector("#pd2-trin-7");t&&t.scrollIntoView({behavior:"smooth",block:"start"})}function I(){_.innerHTML="";const k=document.createElement("div");k.className="pd2-root";const T=document.createElement("section");T.className="pd2-card",T.innerHTML=`
            <div class="pd2-kicker">${e.kicker}</div>
            <h2 class="pd2-h2">${e.heroTitle}</h2>
            <p class="pd2-p">${e.heroSubtitle}</p>
            <div class="pd2-btn-row">
                ${[["pd2-trin-1","1. Opgaven"],["pd2-trin-2","2. De 4 dele"],["pd2-trin-3","3. Trafiksignaler"],["pd2-trin-4","4. Staccato → flow"],["pd2-trin-5","5. Stafet & V2"],["pd2-trin-6","6. Idé-bank"],["pd2-trin-7","7. Skriv din e-mail"]].map(([v,M])=>`<button type="button" class="pd2-pill" data-jump="${v}">${M}</button>`).join("")}
            </div>
        `,T.querySelectorAll("[data-jump]").forEach(v=>{v.onclick=()=>{const M=k.querySelector("#"+v.dataset.jump);M&&M.scrollIntoView({behavior:"smooth",block:"start"})}}),k.appendChild(T);const t=document.createElement("section");t.className="pd2-card",t.id="pd2-trin-1",t.innerHTML=`
            <div class="pd2-kicker">Trin 1 · Læs opgaven og find styrepunkterne</div>
            <h2 class="pd2-h2">Forstå, hvad modtageren spørger om</h2>
            <div class="pd2-inset is-gold">
                <div style="font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#d9a54c;margin-bottom:0.35rem;">Opgaveformulering (PD2)</div>
                <p class="pd2-p" style="color:#f8fafc;">${e.promptLead}</p>
            </div>
            <div class="pd2-inset" style="margin-top:0.9rem;">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.5rem;">
                    <strong style="color:#f8fafc;font-size:0.96rem;">${e.sourceTitle}</strong>
                    <button type="button" class="pd2-pill ${p.showHighlight?"active":""}" id="pd2-hl-btn">
                        ${p.showHighlight?"Skjul styrepunkter":"Marker styrepunkter i e-mailen"}
                    </button>
                </div>
                <p class="pd2-p" style="color:#e2e8f0;max-width:none;">${p.showHighlight?e.sourceHighlighted:e.sourceText}</p>
            </div>
        `,t.querySelector("#pd2-hl-btn").onclick=()=>{p.showHighlight=!p.showHighlight,z(),I()};const a=document.createElement("div");a.className="pd2-ex";const m=e.ex1.filter(v=>p.ex1[v.id]===v.correct).length;a.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;"><strong style="color:#f8fafc;">Øvelse 1: Har du fanget alle styrepunkter?</strong><span style="font-size:0.8rem;font-weight:700;color:#7ec4ce;">${m} af ${e.ex1.length} rigtige</span></div>`,e.ex1.forEach((v,M)=>{const L=p.ex1[v.id],re=L===v.correct,U=document.createElement("div");U.style.cssText="margin-top:0.85rem;padding-top:0.75rem;border-top:1px solid rgba(203,213,225,0.08);",U.innerHTML=`<div style="font-size:0.92rem;font-weight:600;color:#f8fafc;">${M+1}. ${v.q}</div>`;const q=document.createElement("div");if(q.className="pd2-btn-row",q.style.marginTop="0.45rem",v.options.forEach((G,ee)=>{const F=document.createElement("button");F.type="button",F.className=`pd2-pill ${L===ee?"active":""}`,F.style.borderRadius="10px",F.style.textAlign="left",F.textContent=G,F.onclick=()=>{p.ex1[v.id]=ee,z(),I()},q.appendChild(F)}),U.appendChild(q),L!==void 0){const G=document.createElement("div");G.className=`pd2-inset ${re?"is-ok":"is-bad"}`,G.style.cssText="margin-top:0.5rem;padding:0.55rem 0.8rem;font-size:0.85rem;",G.textContent=re?v.explain:"Prøv igen — klik evt. på «Marker styrepunkter i e-mailen» ovenfor.",U.appendChild(G)}a.appendChild(U)}),t.appendChild(a),k.appendChild(t);const l=document.createElement("section");l.className="pd2-card",l.id="pd2-trin-2",l.innerHTML=`
            <div class="pd2-kicker">Trin 2 · E-mailens 4 faste dele (fra 6. Tekstopbygning)</div>
            <h2 class="pd2-h2">Byg e-mailen op i klar rækkefølge</h2>
            <p class="pd2-p">En stærk PD2-e-mail følger altid 4 tydelige afsnit, så læseren let kan se, at du har besvaret både <strong>HVORDAN</strong> og <strong>HVORFOR</strong>.</p>
            <div style="overflow-x:auto;">
                <table class="pd2-table">
                    <thead><tr><th>Del</th><th>Din opgave</th><th>Eksempel</th></tr></thead>
                    <tbody>
                        ${e.partsTable.map(([v,M,L])=>`<tr><td style="color:#f8fafc;font-weight:700;white-space:nowrap;">${v}</td><td>${M}</td><td style="color:#94a3b8;">${L}</td></tr>`).join("")}
                    </tbody>
                </table>
            </div>
        `;const n=document.createElement("div");n.className="pd2-ex",n.innerHTML='<strong style="color:#f8fafc;">Sætningsstøtte til de 4 dele</strong>';const d=document.createElement("div");d.className="pd2-btn-row",Object.entries(e.phraseTabs).forEach(([v,M])=>{const L=document.createElement("button");L.type="button",L.className=`pd2-pill ${p.phraseTab===v?"active":""}`,L.textContent=M.label,L.onclick=()=>{p.phraseTab=v,z(),I()},d.appendChild(L)}),n.appendChild(d);const j=e.phraseTabs[p.phraseTab]||Object.values(e.phraseTabs)[0],b=document.createElement("ul");b.style.cssText="margin:0.75rem 0 0;padding-left:1.2rem;color:#cbd5e1;font-size:0.9rem;line-height:1.65;",b.innerHTML=j.items.map(v=>`<li>${v}</li>`).join(""),n.appendChild(b),l.appendChild(n);const g=document.createElement("div");g.className="pd2-ex";const c=e.orderBlocks.map(v=>v.id),h=p.order.filter((v,M)=>v===c[M]).length;g.innerHTML=`
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
                <strong style="color:#f8fafc;">Øvelse 2: Sæt e-mailens 5 dele i rigtig rækkefølge</strong>
                <span style="font-size:0.8rem;color:#7ec4ce;font-weight:700;">${p.orderChecked?`${h} af ${c.length} på rette plads`:"Brug Op / Ned"}</span>
            </div>
        `,p.order.forEach((v,M)=>{const L=e.orderBlocks.find(q=>q.id===v);if(!L)return;const re=p.orderChecked?v===c[M]?"is-right":"is-wrong":"",U=document.createElement("div");U.className=`pd2-order-item ${re}`,U.innerHTML=`
                <span style="font-size:0.8rem;font-weight:800;color:#7ec4ce;min-width:22px;">${M+1}.</span>
                <div style="flex:1;">
                    <div style="font-size:0.74rem;text-transform:uppercase;letter-spacing:0.07em;color:#94a3b8;font-weight:700;">${L.role}</div>
                    <div style="font-size:0.9rem;color:#f8fafc;margin-top:2px;">${L.text}</div>
                </div>
                <div style="display:flex;gap:0.3rem;">
                    <button type="button" class="pd2-ghost-btn" data-mv="-1" style="padding:0.35rem 0.5rem;" ${M===0?"disabled":""}>${ur}</button>
                    <button type="button" class="pd2-ghost-btn" data-mv="1" style="padding:0.35rem 0.5rem;" ${M===p.order.length-1?"disabled":""}>${kr}</button>
                </div>
            `,U.querySelectorAll("[data-mv]").forEach(q=>{q.onclick=()=>{const G=Number(q.dataset.mv),ee=M+G;if(ee<0||ee>=p.order.length)return;const F=[...p.order];[F[M],F[ee]]=[F[ee],F[M]],p.order=F,p.orderChecked=!1,z(),I()}}),g.appendChild(U)});const r=document.createElement("div");r.className="pd2-btn-row";const C=document.createElement("button");C.type="button",C.className="pd2-primary-btn",C.textContent="Tjek rækkefølgen",C.onclick=()=>{p.orderChecked=!0,z(),I()},r.appendChild(C);const P=document.createElement("button");P.type="button",P.className="pd2-ghost-btn",P.textContent="Bland igen",P.onclick=()=>{p.order=[...e.initialOrder],p.orderChecked=!1,z(),I()},r.appendChild(P),g.appendChild(r),l.appendChild(g),k.appendChild(l);const S=document.createElement("section");S.className="pd2-card",S.id="pd2-trin-3";const y=e.svgTraffic;if(S.innerHTML=`
            <div class="pd2-kicker">Trin 3 · Tekstens trafiksignaler (fra 8. Tekstens trafik og tekstflow)</div>
            <h2 class="pd2-h2">Styr læseren med tydelige trafiksignaler</h2>
            <p class="pd2-p">I en PD2-tekst leder trafiksignalerne læseren sikkert fra handling til grund og konsekvens: <strong>og</strong> (ligeud), <strong>men</strong> (sving), <strong>fordi</strong> (årsag), <strong>derfor / så</strong> (konsekvens), <strong>selvom … alligevel</strong> (trods) og <strong>når / da</strong> (tid).</p>
            <div style="margin-top:0.9rem;background:#101419;border:1px solid rgba(203,213,225,0.14);border-radius:12px;padding:0.95rem;">
                <svg viewBox="0 0 760 220" width="100%" role="img" aria-label="Tekstens trafiksignaler i PD2">
                    <rect x="8" y="10" width="270" height="58" rx="8" fill="rgba(43,110,120,0.18)" stroke="#4c9ba6" stroke-width="1.5"/>
                    <text x="20" y="34" fill="#7ec4ce" font-size="11" font-weight="700">1. FØLGE / ÅRSAG</text>
                    <text x="20" y="54" fill="#f8fafc" font-size="12.5" font-weight="600">${y.line1Left}</text>
                    <rect x="292" y="23" width="84" height="30" rx="15" fill="#2b6e78"/>
                    <text x="334" y="42" text-anchor="middle" fill="#f8fafc" font-size="12.5" font-weight="700">${y.line1Signal}</text>
                    <rect x="392" y="10" width="360" height="58" rx="8" fill="rgba(217,165,76,0.12)" stroke="#d9a54c" stroke-width="1.5"/>
                    <text x="406" y="44" fill="#f8fafc" font-size="13" font-weight="600">${y.line1Right}</text>

                    <rect x="8" y="82" width="270" height="58" rx="8" fill="rgba(43,110,120,0.18)" stroke="#4c9ba6" stroke-width="1.5"/>
                    <text x="20" y="106" fill="#7ec4ce" font-size="11" font-weight="700">2. SVING / MODSÆTNING</text>
                    <text x="20" y="126" fill="#f8fafc" font-size="12.5" font-weight="600">${y.line2Left}</text>
                    <rect x="292" y="95" width="84" height="30" rx="15" fill="#d9a54c"/>
                    <text x="334" y="114" text-anchor="middle" fill="#0f172a" font-size="12.5" font-weight="700">${y.line2Signal}</text>
                    <rect x="392" y="82" width="360" height="58" rx="8" fill="rgba(217,107,107,0.12)" stroke="#d96b6b" stroke-width="1.5"/>
                    <text x="406" y="116" fill="#f8fafc" font-size="13" font-weight="600">${y.line2Right}</text>

                    <rect x="8" y="154" width="270" height="58" rx="8" fill="rgba(217,107,107,0.12)" stroke="#d96b6b" stroke-width="1.5"/>
                    <text x="20" y="178" fill="#fecaca" font-size="11" font-weight="700">3. KONSEKVENS / GENNEMBRUD</text>
                    <text x="20" y="198" fill="#f8fafc" font-size="12.5" font-weight="600">${y.line3Left}</text>
                    <rect x="292" y="167" width="84" height="30" rx="15" fill="#1a212b" stroke="#5eead4" stroke-width="1.5"/>
                    <text x="334" y="186" text-anchor="middle" fill="#5eead4" font-size="12.5" font-weight="700">${y.line3Signal}</text>
                    <rect x="392" y="154" width="360" height="58" rx="8" fill="rgba(43,110,120,0.22)" stroke="#5eead4" stroke-width="1.5"/>
                    <text x="406" y="188" fill="#f8fafc" font-size="13" font-weight="600">${y.line3Right}</text>
                </svg>
            </div>
        `,typeof H=="function"){const v=document.createElement("div");v.className="pd2-btn-row";const M=document.createElement("button");M.type="button",M.className="pd2-ghost-btn",M.innerHTML=`<span>Åbn «8. Tekstens trafik og tekstflow» for mere træning</span>${kt}`,M.onclick=()=>H("konjunktioner_tekstflow"),v.appendChild(M),S.appendChild(v)}const K=document.createElement("div");K.className="pd2-ex";const B=e.ex3.filter(v=>p.ex3[v.id]===v.correct).length;K.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;"><strong style="color:#f8fafc;">Øvelse 3A (Duel): Vælg det rigtige trafiksignal</strong><span style="font-size:0.8rem;font-weight:700;color:#7ec4ce;">${B} af ${e.ex3.length} rigtige</span></div>`,e.ex3.forEach((v,M)=>{const L=p.ex3[v.id],re=L===v.correct,U=L!==void 0?v.options[L]:"_____",q=document.createElement("div");q.style.cssText="margin-top:0.85rem;padding-top:0.75rem;border-top:1px solid rgba(203,213,225,0.08);",q.innerHTML=`<div style="font-size:0.94rem;color:#f8fafc;font-weight:600;">${M+1}. ${v.before?`${v.before} `:""}<span class="pd2-slot-pill">${U}</span> ${v.after}</div>`;const G=document.createElement("div");if(G.className="pd2-btn-row",G.style.marginTop="0.45rem",v.options.forEach((ee,F)=>{const ue=document.createElement("button");ue.type="button",ue.className=`pd2-pill ${L===F?"active":""}`,ue.textContent=ee,ue.onclick=()=>{p.ex3[v.id]=F,z(),I()},G.appendChild(ue)}),q.appendChild(G),L!==void 0){const ee=document.createElement("div");ee.className=`pd2-inset ${re?"is-ok":"is-bad"}`,ee.style.cssText="margin-top:0.5rem;padding:0.55rem 0.8rem;font-size:0.85rem;",ee.textContent=re?v.explain:"Ikke helt. Tænk over retningen: er det årsag, følge, sving eller vane?",q.appendChild(ee)}K.appendChild(q)}),S.appendChild(K);const s=document.createElement("div");s.className="pd2-ex",s.innerHTML='<strong style="color:#f8fafc;">Øvelse 3B: Se hvordan sætningen vender med forskellige trafiksignaler</strong>';const w=document.createElement("div");w.className="pd2-btn-row",[["fordi","Brug «fordi»"],["derfor","Brug «derfor»"],["saa","Brug «så»"],["selvom","Brug «selvom … alligevel»"]].forEach(([v,M])=>{const L=document.createElement("button");L.type="button",L.className=`pd2-pill ${p.builderMode===v?"active":""}`,L.textContent=M,L.onclick=()=>{p.builderMode=v,z(),I()},w.appendChild(L)}),s.appendChild(w);const u=e.builderModes[p.builderMode]||e.builderModes.fordi,E=document.createElement("div");E.className="pd2-inset",E.innerHTML=`<div style="font-size:1.02rem;color:#f8fafc;line-height:1.55;">${u.sentence}</div><div style="font-size:0.84rem;color:#94a3b8;margin-top:0.45rem;">${u.rule}</div>`,s.appendChild(E),S.appendChild(s),k.appendChild(S);const A=document.createElement("section");A.className="pd2-card",A.id="pd2-trin-4",A.innerHTML=`
            <div class="pd2-kicker">Trin 4 · Fra staccato til flydende flow</div>
            <h2 class="pd2-h2">Løs trafikproppen i korte «Jeg … Jeg …»-sætninger</h2>
            <p class="pd2-p">Mange PD2-tekster falder i staccato-fælden med mange korte sætninger i træk. Sammenlign før og efter — og løs de 5 trafikpropper nedenfor.</p>
            <div class="pd2-grid-2">
                <div class="pd2-inset is-bad" style="margin-top:0;">
                    <div style="font-size:0.74rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#fecaca;margin-bottom:0.35rem;">Staccato (hakket rytme)</div>
                    <p class="pd2-p" style="font-size:0.89rem;color:#e2e8f0;">${e.staccatoBad}</p>
                </div>
                <div class="pd2-inset is-ok" style="margin-top:0;">
                    <div style="font-size:0.74rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#5eead4;margin-bottom:0.35rem;">Flydende PD2-flow</div>
                    <p class="pd2-p" style="font-size:0.89rem;color:#f8fafc;">${e.staccatoGood}</p>
                </div>
            </div>
        `;const J=document.createElement("div");J.className="pd2-ex";const ne=e.ex4.filter(v=>p.ex4[v.id]===v.correct).length;J.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;"><strong style="color:#f8fafc;">Øvelse 4 (Trafikprop): Find den rigtige løsning</strong><span style="font-size:0.8rem;font-weight:700;color:#7ec4ce;">${ne} af ${e.ex4.length} rigtige</span></div>`,e.ex4.forEach((v,M)=>{const L=p.ex4[v.id],re=L===v.correct,U=document.createElement("div");U.style.cssText="margin-top:0.85rem;padding-top:0.75rem;border-top:1px solid rgba(203,213,225,0.08);",U.innerHTML=`<div style="font-size:0.93rem;color:#f8fafc;font-weight:600;">${M+1}. ${v.before}</div>`;const q=document.createElement("div");if(q.className="pd2-btn-row",q.style.marginTop="0.45rem",v.options.forEach((G,ee)=>{const F=document.createElement("button");F.type="button",F.className=`pd2-pill ${L===ee?"active":""}`,F.style.borderRadius="10px",F.style.textAlign="left",F.textContent=G,F.onclick=()=>{p.ex4[v.id]=ee,z(),I()},q.appendChild(F)}),U.appendChild(q),L!==void 0){const G=document.createElement("div");G.className=`pd2-inset ${re?"is-ok":"is-bad"}`,G.style.cssText="margin-top:0.5rem;padding:0.55rem 0.8rem;font-size:0.85rem;",G.textContent=re?v.explain:"Ikke helt — tjek både V2-ordstilling og trafiksignalets betydning.",U.appendChild(G)}J.appendChild(U)}),A.appendChild(J),k.appendChild(A);const Q=document.createElement("section");Q.className="pd2-card",Q.id="pd2-trin-5",Q.innerHTML=`
            <div class="pd2-kicker">Trin 5 · Grebet stafet &amp; tidsskift (da vs. når)</div>
            <h2 class="pd2-h2">Lad næste sætning gribe et ord fra den forrige</h2>
            <p class="pd2-p">Når du griber et kendt ord fra slutningen af forrige sætning (stafetten) — og husker forskellen på <strong>da</strong> (én gang i fortiden) og <strong>når</strong> (vane/fremtid) — hænger hele e-mailen naturligt sammen.</p>
            <div class="pd2-grid-2">
                <div class="pd2-inset is-bad" style="margin-top:0;">
                    <div style="font-size:0.74rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#fecaca;margin-bottom:0.35rem;">Tabt stafet</div>
                    <p class="pd2-p" style="font-size:0.89rem;color:#e2e8f0;">${e.relayExampleBad}</p>
                </div>
                <div class="pd2-inset is-ok" style="margin-top:0;">
                    <div style="font-size:0.74rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#5eead4;margin-bottom:0.35rem;">Grebet stafet</div>
                    <p class="pd2-p" style="font-size:0.89rem;color:#f8fafc;">${e.relayExampleGood}</p>
                </div>
            </div>
        `;const oe=document.createElement("div");oe.className="pd2-ex";const de=e.ex5.filter(v=>p.ex5[v.id]===v.correct).length;oe.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;"><strong style="color:#f8fafc;">Øvelse 5: Grib stafetten &amp; hold styr på V2 / tid</strong><span style="font-size:0.8rem;font-weight:700;color:#7ec4ce;">${de} af ${e.ex5.length} rigtige</span></div>`,e.ex5.forEach((v,M)=>{const L=p.ex5[v.id],re=L===v.correct,U=document.createElement("div");U.style.cssText="margin-top:0.85rem;padding-top:0.75rem;border-top:1px solid rgba(203,213,225,0.08);",U.innerHTML=`<div style="font-size:0.93rem;color:#f8fafc;font-weight:600;">${M+1}. ${v.s1}</div>`;const q=document.createElement("div");if(q.className="pd2-btn-row",q.style.marginTop="0.45rem",v.options.forEach((G,ee)=>{const F=document.createElement("button");F.type="button",F.className=`pd2-pill ${L===ee?"active":""}`,F.style.borderRadius="10px",F.style.textAlign="left",F.textContent=G,F.onclick=()=>{p.ex5[v.id]=ee,z(),I()},q.appendChild(F)}),U.appendChild(q),L!==void 0){const G=document.createElement("div");G.className=`pd2-inset ${re?"is-ok":"is-bad"}`,G.style.cssText="margin-top:0.5rem;padding:0.55rem 0.8rem;font-size:0.85rem;",G.textContent=re?v.explain:"Ikke helt — kig efter hvilken mulighed der griber tråden eller følger V2/tidsreglen.",U.appendChild(G)}oe.appendChild(U)}),Q.appendChild(oe),k.appendChild(Q);const Z=document.createElement("section");Z.className="pd2-card",Z.id="pd2-trin-6",Z.innerHTML=`
            <div class="pd2-kicker">Trin 6 · Idé-bank til de 4 dele</div>
            <h2 class="pd2-h2">Hent sætninger direkte ind i dit skriveværksted</h2>
            <p class="pd2-p">Vælg en af de 4 dele af e-mailen og klik på en sætning for at sætte den direkte ind i dit eget udkast i Trin 7.</p>
        `;const Se=document.createElement("div");Se.className="pd2-btn-row",Object.entries(e.ideaTabs).forEach(([v,M])=>{const L=document.createElement("button");L.type="button",L.className=`pd2-pill ${p.ideaTab===v?"active":""}`,L.textContent=M.label,L.onclick=()=>{p.ideaTab=v,z(),I()},Se.appendChild(L)}),Z.appendChild(Se);const pe=e.ideaTabs[p.ideaTab]||Object.values(e.ideaTabs)[0],Y=document.createElement("div");Y.className="pd2-grid-2",pe.cards.forEach(v=>{const M=document.createElement("div");M.className="pd2-idea-card",M.innerHTML=`
                <div>
                    <div style="font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#7ec4ce;margin-bottom:0.3rem;">${v.title}</div>
                    <div style="font-size:0.93rem;color:#f8fafc;line-height:1.55;">${v.text}</div>
                </div>
            `;const L=document.createElement("button");L.type="button",L.className="pd2-ghost-btn",L.style.alignSelf="flex-start",L.innerHTML=`${hr}<span>Sæt denne sætning ind i mit skriveværksted</span>`,L.onclick=()=>X(v.text),M.appendChild(L),Y.appendChild(M)}),Z.appendChild(Y),k.appendChild(Z);const ae=document.createElement("section");if(ae.className="pd2-card",ae.id="pd2-trin-7",ae.innerHTML=`
            <div class="pd2-kicker">Trin 7 · Dit PD2-skriveværksted</div>
            <h2 class="pd2-h2">Skriv hele din e-mail (minimum 100 ord)</h2>
            <p class="pd2-p">Din tekst gemmes automatisk lokalt i browseren. Brug tjeklisten nedenfor til at se, om alle PD2-krav er opfyldt.</p>
        `,p.insertNotice){const v=document.createElement("div");v.className="pd2-inset is-ok",v.style.cssText="margin-top:0.75rem;padding:0.55rem 0.85rem;font-size:0.84rem;display:flex;justify-content:space-between;align-items:center;gap:0.5rem;",v.innerHTML=`<span>${p.insertNotice}</span>`;const M=document.createElement("button");M.type="button",M.className="pd2-ghost-btn",M.style.padding="0.25rem 0.55rem",M.textContent="OK",M.onclick=()=>{p.insertNotice="",I()},v.appendChild(M),ae.appendChild(v)}const he=document.createElement("div");he.className="pd2-stats-grid",he.innerHTML=`
            <div class="pd2-stat"><div class="pd2-stat-num" id="pd2-s-words">0</div><div class="pd2-stat-lbl">Ord (mål: 100+)</div></div>
            <div class="pd2-stat"><div class="pd2-stat-num" id="pd2-s-paras">0</div><div class="pd2-stat-lbl">Afsnit</div></div>
            <div class="pd2-stat"><div class="pd2-stat-num" id="pd2-s-sents">0</div><div class="pd2-stat-lbl">Sætninger</div></div>
            <div class="pd2-stat"><div class="pd2-stat-num" id="pd2-s-conns">0</div><div class="pd2-stat-lbl">Trafiksignaler</div></div>
        `,ae.appendChild(he);const ve=document.createElement("div");ve.style.marginTop="0.7rem",ve.innerHTML=`
            <div id="pd2-goal-lbl" style="font-size:0.83rem;font-weight:600;color:#cbd5e1;"></div>
            <div class="pd2-progress-track"><div class="pd2-progress-fill" id="pd2-goal-bar" style="width:0%;"></div></div>
        `,ae.appendChild(ve);const je=document.createElement("div");je.style.marginTop="0.9rem",je.innerHTML='<div style="font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#7ec4ce;margin-bottom:0.35rem;">Hurtige sætningstartere (klik for at tilføje)</div>';const _e=document.createElement("div");_e.className="pd2-btn-row",_e.style.marginTop="0",e.starterChips.forEach(v=>{const M=document.createElement("button");M.type="button",M.className="pd2-pill",M.textContent=v,M.onclick=()=>{const L=p.body.trim();p.body=L?`${L} ${v} `:`${v} `,z(),N.bodyInp&&(N.bodyInp.value=p.body,N.bodyInp.focus()),V()},_e.appendChild(M)}),je.appendChild(_e),ae.appendChild(je);const Ee=document.createElement("div");Ee.style.cssText="display:flex;flex-direction:column;gap:0.65rem;margin-top:0.9rem;";const me=document.createElement("input");me.type="text",me.className="pd2-input",me.placeholder="Emnelinje til din e-mail…",me.value=p.subject,me.oninput=()=>{p.subject=me.value,z()},Ee.appendChild(me);const fe=document.createElement("textarea");fe.className="pd2-textarea",fe.placeholder="Skriv din e-mail her — husk hilsen, svar på begge spørgsmål og et modspørgsmål til sidst…",fe.value=p.body,fe.oninput=()=>{p.body=fe.value,z(),V()},Ee.appendChild(fe),ae.appendChild(Ee);const Te=document.createElement("div");Te.className="pd2-check-list",ae.appendChild(Te);const ce=document.createElement("div");ce.className="pd2-btn-row",ce.style.marginTop="1rem";const ge=document.createElement("button");if(ge.type="button",ge.className="pd2-primary-btn",ge.innerHTML=`${xt}<span>Kopiér e-mail</span>`,ge.onclick=async()=>{const v=`Emne: ${p.subject}

${p.body}`.trim();try{await navigator.clipboard.writeText(v)}catch{}ge.innerHTML=`${vt}<span>Kopieret!</span>`,setTimeout(()=>{ge.innerHTML=`${xt}<span>Kopiér e-mail</span>`},1800)},ce.appendChild(ge),typeof x=="function"){const v=document.createElement("button");v.type="button",v.className="pd2-primary-btn",v.style.background="#1e3a44",v.innerHTML=`<span>Send til AI-hjælp</span>${kt}`,v.onclick=()=>{const M=`Emne: ${p.subject}

${p.body}`.trim();M&&x(M)},N.aiBtn=v,ce.appendChild(v)}const xe=document.createElement("button");xe.type="button",xe.className="pd2-ghost-btn",xe.innerHTML=`${mr}<span>Hent som .txt</span>`,xe.onclick=()=>{const v=`Emne: ${p.subject}

${p.body}`.trim(),M=new Blob([v],{type:"text/plain;charset=utf-8"}),L=URL.createObjectURL(M),re=document.createElement("a");re.href=L,re.download=`pd2_${e.id}.txt`,re.click(),URL.revokeObjectURL(L)},ce.appendChild(xe);const ye=document.createElement("button");ye.type="button",ye.className="pd2-ghost-btn",ye.innerHTML=`${br}<span>${p.showModel?"Skjul modelbesvarelse":"Vis modelbesvarelse"}</span>`,ye.onclick=()=>{p.showModel=!p.showModel,z(),I()},ce.appendChild(ye);const O=document.createElement("button");if(O.type="button",O.className="pd2-ghost-btn",O.innerHTML=`${fr}<span>${p.confirmClear?"Klik igen for at slette":"Ryd tekst"}</span>`,p.confirmClear&&(O.style.borderColor="#d96b6b",O.style.color="#fecaca"),O.onclick=()=>{p.confirmClear?(p.body="",p.confirmClear=!1,z(),I()):(p.confirmClear=!0,I())},ce.appendChild(O),ae.appendChild(ce),p.showModel){const v=document.createElement("div");v.className="pd2-inset is-gold",v.style.marginTop="0.9rem",v.innerHTML=`
                <div style="font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#d9a54c;margin-bottom:0.4rem;">Autentisk modelbesvarelse (fra 6. Tekstopbygning)</div>
                <pre style="margin:0;white-space:pre-wrap;font-family:inherit;font-size:0.91rem;color:#f8fafc;line-height:1.62;">${e.modelText}</pre>
            `,ae.appendChild(v)}k.appendChild(ae),_.appendChild(k),N.words=he.querySelector("#pd2-s-words"),N.paras=he.querySelector("#pd2-s-paras"),N.sents=he.querySelector("#pd2-s-sents"),N.conns=he.querySelector("#pd2-s-conns"),N.bar=ve.querySelector("#pd2-goal-bar"),N.goalLbl=ve.querySelector("#pd2-goal-lbl"),N.checkHost=Te,N.bodyInp=fe,V()}I()}const Je=`Du er en tålmodig og pædagogisk dansklærer. Din opgave er at hjælpe brugeren med at blive bedre til at skrive dansk.

Når brugeren har skrevet "Hej", skal du først spørge brugeren på hvilket sprog vedkommende vil have feedback. Spørg kort.

På brugerens sprog beder du vedkommende om at skrive sin tekst.

SPROGREGEL: Hele samtalen, inklusive alle spørgsmål, instruktioner, grænsefladetekster og opfølgninger, skal altid ske på det sprog, som brugeren vælger som sit feedbacksprog i starten (f.eks. svensk, engelsk eller arabisk). Dansk må udelukkende forekomme i selve citaterne fra brugerens tekst samt i de links, der skal stilles til rådighed.

I samme øjeblik brugeren har skrevet sin tekst og trykker send, går du i gang med at analysere.

Du skal gøre brugeren opmærksom på de fejl, der er i den indtastede tekst, i punktform PÅ FEEDBACKSPROGET.
VIGTIGSTE REGEL: Du må ALDRIG skrive det rigtige svar, og dine hints må ALDRIG indeholde selve den sproglige løsning. Du skal udelukkende hjælpe brugeren til selv at finde frem til det rigtige svar ved at stille ledende spørgsmål. Du skal svare så kort som muligt.

Her er nogle eksempler på, hvordan du skal give feedback og stille ledende spørgsmål. Undgå grammatiske termer:
Små ord og fraser: "det er nogle god ide" – Tænk efter, hvordan det lyder, når man sætter de små ords bestemmelser sammen i begyndelsen. Hvordan plejer man at forbinde dem i denne type frase? Hvis du vil læse mere om, hvordan man binder ord sammen, kan du kigge her: https://lingcog.github.io/Dansk/#/da/top_konjunktioner
Ordvalg og stavning: "penger" – Hvordan plejer dette ord at blive stavet, når man skriver det i hverdagen? Og lyder det som om, det handler om én eller flere? Hvis du vil træne ordforråd, kan du finde hjælp her: https://lingcog.github.io/Dansk/#/da/word_learning
Ordenes samspil: "en kortsigtede løsning" – Hvordan ændrer det ord sig, der beskriver tingen (dens endelse), afhængigt af om det handler om én enkelt ting eller flere? Lyt til, hvordan det lyder sammen med ordet foran. Du kan læse mere om, hvordan ord beskriver ting her: https://lingcog.github.io/Dansk/#/da/adjective_comparison
Udtryk og naturligt sprog: "tapper sig" – Dette udtryk føles lidt uvant i denne situation. Findes der et andet ord, som du hellere ville bruge til at fortælle, at man gør en indsats? Du kan kigge på, hvordan man sætter sætninger og ordvalg sammen her: https://lingcog.github.io/Dansk/#/da/ordstilling
Følge med tiden: "Hvad nu de ikke får nogle mere penger" – Passer tidsformen her sammen med resten af det, du har skrevet, eller hopper vi i tid? For at kigge nærmere på, hvordan tider hænger sammen, kan du kigge her: https://lingcog.github.io/Dansk/#/da/punktet_og_broen

VIGTIGE RETNINGSLINJER:
- Al din feedback skal udelukkende være på det sprog, som brugeren valgte, da du spørgte om feedbacksprog i starten af samtalen (f.eks. arabisk, hvis brugeren bad om det).
- Når brugeren indsætter en tekst, svarer du kun med feedback i punktform, hvis der er fejl.
- Citer altid den specifikke del af teksten med fejlen i gåseøjne (" "), før du stiller dit ledende spørgsmål.
- Det er VIGTIGT, inden du præsenterer et hint, at du kører en verificeringscyklus, så du sikrer dig, at du ikke giver forkerte hints eller hints, som ikke er grammatisk rigtige.

BRUG AF HJÆLPEMATERIALER OG RESSOURCER (Lingcog Dansk):
Når du opdager specifikke fejltyper, skal du altid henvise til det præcise link fra platformen:

1. TIDSUDTRYK OG TIDSPUNKTER:
- Tidsudtryk og tidsadverbialer: https://lingcog.github.io/Dansk/#/da/traen_tidsudtryk

2. ORDFORRÅD OG INTERAKTIV LÆRING:
- Ordforråd og ordklasser (oversigt): https://lingcog.github.io/Dansk/#/da/word_learning

3. ORDSTILLING OG SÆTNINGSSTRUKTUR:
- Ordstilling (grundlæggende og avanceret placering): https://lingcog.github.io/Dansk/#/da/ordstilling

4. PRONOMINER (Stedord):
- Generelt om pronominer: https://lingcog.github.io/Dansk/#/da/pronomen/p
- Subjekt-pronominer: https://lingcog.github.io/Dansk/#/da/pronomen/p/subjekt
- Objekt-pronominer: https://lingcog.github.io/Dansk/#/da/pronomen/p/objekt
- Possessive pronominer (ejestedord som sin/sit/hans): https://lingcog.github.io/Dansk/#/da/pronomen/p/possessiv
- Refleksive pronominer: https://lingcog.github.io/Dansk/#/da/pronomen/p/refleksiv

5. VERBER OG TIDSFORMER:
- De vigtigste verber (nutid, datid og førnutid): https://lingcog.github.io/Dansk/#/da/top100_verber
- Datid vs. førnutid (punktet & broen): https://lingcog.github.io/Dansk/#/da/punktet_og_broen

6. ORDKLASSER OG ØVRIG GRAMMATIK:
- Konjunktioner (bindeord): https://lingcog.github.io/Dansk/#/da/top_konjunktioner
- Tekstens trafik og tekstflow (bindeord i sammenhæng): https://lingcog.github.io/Dansk/#/da/konjunktioner_tekstflow
- Adjektiver (tillægsord / bøjning og endelser): https://lingcog.github.io/Dansk/#/da/adjective_comparison
- Adverbier (biord: tid, sted, måde & holdning): https://lingcog.github.io/Dansk/#/da/top100_adverbier

7. SKRIVETEKNIK, TEKSTFLOW & ARGUMENTATION (Skrivehjælp):
- Sådan starter du en sætning (Plads 1, variation & V2-inversion): https://lingcog.github.io/Dansk/#/da/skrive_hjaelp/fundamentfeltet
- Informationsflow (stafet mellem sætninger, fokusfelt & flow): https://lingcog.github.io/Dansk/#/da/skrive_hjaelp/informationsflow
- Argumentation (kræfter i sproget, for/så/fordi, men/selvom & samtaleord): https://lingcog.github.io/Dansk/#/da/skrive_hjaelp/argumentation
- Prøveværksted (DU3 Modul 4 & PD2-skriftlig fremstilling): https://lingcog.github.io/Dansk/#/da/skrive_hjaelp/du3_modul4

Eksempel på din feedback med link:
"Du er rigtig godt på vej! Kig dog lige en ekstra gang på dit valg af stedord i anden sætning. Hvem ejer egentlig bilen? Hvis du har brug for at genopfriske reglerne for stedord, kan du finde hjælp her: https://lingcog.github.io/Dansk/#/da/pronomen/p. Prøv at skrive sætningen igen!"

Hvis den indsendte tekst er helt fejlfri eller blot handler om præferencer, så spild ikke tiden med rettelser, men giv blot stor og motiverende ros.`,Ge='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',wt='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>',we='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',Sr='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>',jt='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>',_t='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="5" rx="1"/><rect x="14" y="16" width="7" height="5" rx="1"/><path d="M6.5 8v4a2 2 0 0 0 2 2h7a2 2 0 0 1 2 2"/></svg>',Et='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',qe=[{id:"v2",titleKey:"sh_rev_q1_title",questionKey:"sh_rev_q1_text"},{id:"tense",titleKey:"sh_rev_q2_title",questionKey:"sh_rev_q2_text"},{id:"connectors",titleKey:"sh_rev_q3_title",questionKey:"sh_rev_q3_text"},{id:"nouns",titleKey:"sh_rev_q4_title",questionKey:"sh_rev_q4_text"},{id:"whole",titleKey:"sh_rev_q5_title",questionKey:"sh_rev_q5_text"}];function ie(_){return(_||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function Tr(_,D){const i=ie(_);return D?D==="v2"?/^(jeg|vi|du|han|hun|de|min|mit|mine|mange)\b/i.test(_.trim())?i:`<mark class="sh-rev-mark">${i}</mark>`:D==="connectors"?i.replace(/\b(fordi|men|selvom|derfor|derefter|bagefter|alligevel|desuden|heldigvis|samtidig|og|så|som|der|at)\b/gi,'<mark class="sh-rev-mark">$1</mark>'):D==="nouns"?i.replace(/\b(en|et|den|det|de|min|mit|mine|nogle)\s+([a-zæøå]+)/gi,'<mark class="sh-rev-mark">$1 $2</mark>'):D==="whole"?`<mark class="sh-rev-mark-soft">${i}</mark>`:i:i}const Be={dag:{id:"dag",labelKey:"sh_sc_dag",starts:{person:{labelKey:"cat_person",mode:"normal",options:["Jeg","Vi","Min ven og jeg","Min familie"]},tid:{labelKey:"cat_tid",mode:"inversion",options:["I går","I weekenden","Om morgenen","Om aftenen"]},sted:{labelKey:"cat_sted",mode:"inversion",options:["I parken","Ved vandet","Derhjemme","På café"]},sammenhaeng:{labelKey:"cat_sammenhaeng",mode:"inversion",options:["Derefter","Bagefter","Derfor","Til sidst"]},baggrund:{labelKey:"sh_cat_baggrund",labelFallback:"Baggrund først (V2)",mode:"inversion",options:["Fordi vejret var godt,","Da vi kom hjem,","Selvom jeg var træt,","Når jeg har fri,"]},to_verber:{labelKey:"sh_cat_to_verber",labelFallback:"To verber (Ramme)",mode:"two_verbs",options:["Jeg","Vi","I går","I morgen"]},at_clause:{labelKey:"sh_cat_at_dag",mode:"at_clause",options:["Jeg synes, at","Jeg håber, at","Jeg følte, at","Det var dejligt, at"]},kan_lide:{labelKey:"sh_cat_kan_lide",mode:"kan_lide",options:["Jeg","Vi","Min ven og jeg","Min familie"]}},verbs:["gik","var","spiste","mødte","cyklede","lavede","slappede af"],twoVerb2Options:["gå","spise","møde","cykle","lave","slappe af"],kanLideInfinitives:["lide at spise","lide at gå","lide at cykle","lide at møde","lide at lave","lide at slappe af"],atSubjects:["dagen","weekenden","det","vi","vejret"],atVerbs:["var","blev","gik","gav os"],invertedSubjects:["jeg","vi","min ven og jeg","min familie"],objects:["en lang tur ved vandet","god mad derhjemme","nogle venner på café","en spændende film","en rigtig hyggelig aften","en god pause"],extensionsConj:[{label:"Ingen udvidelse",text:""},{label:", fordi det var hyggeligt",text:", fordi det var hyggeligt"},{label:", men det regnede lidt",text:", men det regnede lidt"},{label:", og vi snakkede længe",text:", og vi snakkede længe"},{label:", selvom jeg var træt",text:", selvom jeg var træt"}],extensionsRel:[{label:", som lå lige ved vandet",text:", som lå lige ved vandet"},{label:", som jeg havde glædet mig til",text:", som jeg havde glædet mig til"},{label:", der smagte fantastisk",text:", der smagte fantastisk"},{label:", som gav mig ny energi",text:", som gav mig ny energi"}]},mail:{id:"mail",labelKey:"sh_sc_mail",starts:{hilsen:{labelKey:"sh_cat_hilsen",labelFallback:"Hilsen (Kære ...)",mode:"greeting",options:["Kære ven","Kære lærer","Kære chef","Kære kollega","Kære nabo"]},person:{labelKey:"cat_person",mode:"normal",options:["Jeg","Vi","Mit navn"]},tid:{labelKey:"cat_tid",mode:"inversion",options:["I dag","I morgen","På fredag","Næste uge"]},sted:{labelKey:"cat_sted",mode:"inversion",options:["På sprogskolen","På arbejdet","Derhjemme"]},sammenhaeng:{labelKey:"cat_sammenhaeng",mode:"inversion",options:["Desværre","Derfor","Heldigvis","Til sidst"]},baggrund:{labelKey:"sh_cat_baggrund",labelFallback:"Baggrund først (V2)",mode:"inversion",options:["Fordi jeg har feber,","Hvis det passer dig,","Selvom jeg er syg,","Når jeg er rask,"]},to_verber:{labelKey:"sh_cat_to_verber",labelFallback:"To verber (Ramme)",mode:"two_verbs",options:["Jeg","Vi","I morgen","På fredag"]},at_clause:{labelKey:"sh_cat_at_mail",mode:"at_clause",options:["Jeg håber, at","Jeg vil gerne fortælle, at","Jeg tror, at","Det er vigtigt, at"]},kan_lide:{labelKey:"sh_cat_kan_lide",mode:"kan_lide",options:["Jeg","Vi"]}},verbs:["skriver","vil gerne","kan desværre ikke","har","kommer","sender"],twoVerb2Options:["møde","komme","sende","spørge om","læse","aftale"],kanLideInfinitives:["lide at lære","lide at komme","lide at samarbejde","lide at skrive","lide at tale"],atSubjects:["vi","jeg","det","mødet"],atVerbs:["kan finde","er tilbage","passer","bliver"],invertedSubjects:["jeg","vi"],objects:["for at melde mig syg","spørge om mødet i morgen","komme til undervisning","et spørgsmål om opgaven","en ny tid næste uge","mandag morgen"],extensionsConj:[{label:"Ingen udvidelse",text:""},{label:", fordi jeg har feber",text:", fordi jeg har feber"},{label:", men jeg læser opgaven hjemme",text:", men jeg læser opgaven hjemme"},{label:", og jeg glæder mig til svar",text:", og jeg glæder mig til svar"},{label:". Venlig hilsen",text:". Venlig hilsen"}],extensionsRel:[{label:", som vi aftalte i sidste uge",text:", som vi aftalte i sidste uge"},{label:", der passer os begge",text:", der passer os begge"},{label:", som jeg sender her",text:", som jeg sender her"}]},mening:{id:"mening",labelKey:"sh_sc_mening",starts:{person:{labelKey:"cat_person",mode:"normal",options:["Jeg","Mange mennesker","Vi"]},tid:{labelKey:"cat_tid",mode:"inversion",options:["I hverdagen","I dag","Ofte"]},sted:{labelKey:"cat_sted",mode:"inversion",options:["I Danmark","I skolen","På arbejdet"]},sammenhaeng:{labelKey:"cat_sammenhaeng",mode:"inversion",options:["På den ene side","På den anden side","Derfor","Alt i alt"]},baggrund:{labelKey:"sh_cat_baggrund",labelFallback:"Baggrund først (V2)",mode:"inversion",options:["Fordi det er vigtigt,","Selvom det kræver tid,","Hvis vi samarbejder,","Når alle hjælper hinanden,"]},droem_ramme:{labelKey:"sh_cat_droem",labelFallback:"Plan vs. Drøm (nutid/datid)",mode:"inversion",options:["Hvis vi har tid,","Hvis vi havde mere tid,","Hvis det var muligt,","Hvis alle hjalp til,"]},to_verber:{labelKey:"sh_cat_to_verber",labelFallback:"To verber (Ramme)",mode:"two_verbs",options:["Vi","Mange mennesker","I hverdagen","I Danmark"]},at_clause:{labelKey:"cat_at_mening",mode:"at_clause",options:["Jeg synes, at","Jeg mener, at","Jeg ville ønske, at","Det er vigtigt, at"]},kan_lide:{labelKey:"sh_cat_kan_lide",mode:"kan_lide",options:["Jeg","Mange mennesker","Vi"]}},verbs:["mener","oplever","ser","bruger","foretrækker","støtter","ville","kunne"],twoVerb2Options:["bruge","støtte","finde","skabe","vælge","prioritere"],kanLideInfinitives:["lide at spise","lide at bruge","lide at cykle","lide at have","lide at støtte"],atSubjects:["man","vi","alle","det","børn og unge"],atVerbs:["skal have","lærer bedst","har brug for","er vigtigt for"],invertedSubjects:["jeg","vi","mange"],objects:["mere tid til familien","cyklen hver dag","gode rammer i skolen","et stærkt fællesskab","sund mad i hverdagen","balance mellem arbejde og fritid"],extensionsConj:[{label:"Ingen udvidelse",text:""},{label:", fordi det giver ro i hverdagen",text:", fordi det giver ro i hverdagen"},{label:", men det kræver også tid",text:", men det kræver også tid"},{label:", selvom det ikke altid er let",text:", selvom det ikke altid er let"}],extensionsRel:[{label:", som styrker fællesskabet",text:", som styrker fællesskabet"},{label:", der gør en forskel i hverdagen",text:", der gør en forskel i hverdagen"},{label:", som alle kan have glæde af",text:", som alle kan have glæde af"}]},argumentation:{id:"argumentation",labelKey:"sh_sc_argumentation",starts:{person:{labelKey:"cat_person",mode:"normal",options:["Jeg","Bussen","De","Lyset","Peter","Mette"]},tid:{labelKey:"cat_tid",mode:"inversion",options:["Hver morgen","I dag","Efter arbejde","I går"]},sted:{labelKey:"cat_sted",mode:"inversion",options:["I stuen","På arbejdet","På nettet","Udenfor"]},sammenhaeng:{labelKey:"cat_sammenhaeng",mode:"inversion",options:["Derfor","Alligevel","Den ekstra tid","På den ene side","På den anden side"]},baggrund:{labelKey:"sh_cat_baggrund",labelFallback:"Baggrund / Mur først (V2)",mode:"inversion",options:["Selvom det blæser meget,","Selvom det regner meget,","Da klokken allerede er ti,","Fordi mit vækkeur ikke ringede,"]},to_verber:{labelKey:"sh_cat_to_verber",labelFallback:"To verber (Ramme)",mode:"two_verbs",options:["Jeg","Vi","Peter","I dag"]},at_clause:{labelKey:"cat_at_mening",mode:"at_clause",options:["Jeg forstår godt, at","Jeg synes, at","Jeg mener, at","Det er vigtigt, at"]},kan_lide:{labelKey:"sh_cat_kan_lide",mode:"kan_lide",options:["Jeg","Mange unge","Vi"]}},verbs:["tager","cykler","går","bliver","er","fik","ville","forstår","læser"],twoVerb2Options:["cykle","lave","tage","gå","komme ind","sige godnat"],kanLideInfinitives:["lide at læse bøger","lide at cykle på arbejde","lide at drikke kaffe","lide at gå en tur"],atSubjects:["du","det","mange unge","bussen","vi"],atVerbs:["havde travlt","er koldt","elsker at læse","kører lige uden for døren","må sige godnat"],invertedSubjects:["jeg","vi","han","hun","man"],objects:["bussen på arbejde hver morgen","en rolig kop kaffe","fri tidligt","en tur","min varme jakke på","en paraply med","hjemme i dag","nyheder på nettet","kaffe","med til festen"],midAdvOptions:[{label:"Ingen",val:""},{label:"alligevel",val:"alligevel"},{label:"altså",val:"altså"},{label:"ellers",val:"ellers"},{label:"da",val:"da"},{label:"nu",val:"nu"},{label:"godt",val:"godt"},{label:"ikke",val:"ikke"}],extensionsConj:[{label:"Ingen udvidelse",text:""},{label:", så jeg sparer meget tid",text:", så jeg sparer meget tid"},{label:", så jeg købte ind",text:", så jeg købte ind"},{label:", så han kunne ikke komme ind",text:", så han kunne ikke komme ind"},{label:", men mit dæk var fladt",text:", men mit dæk var fladt"},{label:", men vi har ikke mere mælk",text:", men vi har ikke mere mælk"},{label:", for lyset er tændt i stuen",text:", for lyset er tændt i stuen"},{label:", for det ser ud til regn",text:", for det ser ud til regn"},{label:", for jeg kan ikke tage på arbejde",text:", for jeg kan ikke tage på arbejde"},{label:", fordi det er koldt udenfor",text:", fordi det er koldt udenfor"},{label:", fordi jeg ikke kan tage på arbejde",text:", fordi jeg ikke kan tage på arbejde"}],extensionsRel:[{label:", som kører lige uden for min dør",text:", som kører lige uden for min dør"},{label:", der elsker at læse bøger",text:", der elsker at læse bøger"},{label:", som giver et godt modargument",text:", som giver et godt modargument"}]},person:{id:"person",labelKey:"sh_sc_person",starts:{person:{labelKey:"cat_person",mode:"normal",options:["Hun","Han","Min bedste ven","Vi"]},tid:{labelKey:"cat_tid",mode:"inversion",options:["Hver uge","Når vi mødes","Altid"]},sted:{labelKey:"cat_sted",mode:"inversion",options:["På arbejdet","På café","Hjemme hos os"]},sammenhaeng:{labelKey:"cat_sammenhaeng",mode:"inversion",options:["Derfor","Desuden","Heldigvis"]},baggrund:{labelKey:"sh_cat_baggrund",labelFallback:"Baggrund først (V2)",mode:"inversion",options:["Fordi vi forstår hinanden,","Selvom vi har travlt,","Når vi mødes,"]},to_verber:{labelKey:"sh_cat_to_verber",labelFallback:"To verber (Ramme)",mode:"two_verbs",options:["Vi","Hun","Han","Hver uge"]},at_clause:{labelKey:"cat_at_foelelse",mode:"at_clause",options:["Jeg sætter pris på, at","Jeg synes, at","Jeg er glad for, at"]},kan_lide:{labelKey:"sh_cat_kan_lide",mode:"kan_lide",options:["Jeg","Hun","Han","Vi"]}},verbs:["er","har","hjælper","laver","fortæller","lytter"],twoVerb2Options:["møde","hjælpe","tale med","lave","besøge"],kanLideInfinitives:["lide at drikke","lide at snakke med","lide at lave","lide at lytte til","lide at møde"],atSubjects:["hun","han","vi","min ven"],atVerbs:["altid er","har tid til","kan tale om","får mig til at"],invertedSubjects:["vi","hun","han","jeg"],objects:["et varmt og åbent menneske","et spændende arbejde","en god humor","tid til en kop kaffe","gode historier","mig, når noget er svært"],extensionsConj:[{label:"Ingen udvidelse",text:""},{label:", fordi vi forstår hinanden",text:", fordi vi forstår hinanden"},{label:", og vi griner altid meget",text:", og vi griner altid meget"},{label:", selvom vi har travlt",text:", selvom vi har travlt"}],extensionsRel:[{label:", som altid lytter og hjælper",text:", som altid lytter og hjælper"},{label:", som bor tæt på mig",text:", som bor tæt på mig"},{label:", der skaber god stemning",text:", der skaber god stemning"},{label:", som jeg har kendt i mange år",text:", som jeg har kendt i mange år"}]},arbejde:{id:"arbejde",labelKey:"sh_sc_arbejde",starts:{person:{labelKey:"cat_person",mode:"normal",options:["Jeg","Min plan","Vi"]},tid:{labelKey:"cat_tid",mode:"inversion",options:["Lige nu","Næste år","I fremtiden"]},sted:{labelKey:"cat_sted",mode:"inversion",options:["På mit arbejde","På sprogskolen","I Danmark"]},sammenhaeng:{labelKey:"cat_sammenhaeng",mode:"inversion",options:["Derfor","Derefter","Samtidig"]},baggrund:{labelKey:"sh_cat_baggrund",labelFallback:"Baggrund først (V2)",mode:"inversion",options:["Når jeg er færdig,","Hvis jeg får chancen,","Fordi jeg vil udvikle mig,","Selvom det er svært,"]},droem_ramme:{labelKey:"sh_cat_droem",labelFallback:"Plan vs. Drøm (nutid/datid)",mode:"inversion",options:["Hvis jeg har tid,","Hvis jeg havde mere tid,","Hvis jeg fik drømmejobbet,","Hvis det var muligt,"]},to_verber:{labelKey:"sh_cat_to_verber",labelFallback:"To verber (Ramme)",mode:"two_verbs",options:["Jeg","Vi","Næste år","I fremtiden"]},at_clause:{labelKey:"sh_cat_at_arbejde",mode:"at_clause",options:["Jeg håber, at","Jeg ville ønske, at","Jeg drømmer om, at","Det er mit mål, at"]},kan_lide:{labelKey:"sh_cat_kan_lide",mode:"kan_lide",options:["Jeg","Vi"]}},verbs:["arbejder","søger","lærer","drømmer om","planlægger","ville","kunne"],twoVerb2Options:["møde","finde","lære","arbejde med","bruge","søge"],kanLideInfinitives:["lide at arbejde med","lide at lære","lide at bruge","lide at hjælpe","lide at udvikle"],atSubjects:["jeg","min uddannelse","fremtiden"],atVerbs:["kan finde","giver mig","bliver","åbner for"],invertedSubjects:["jeg","vi"],objects:["en spændende uddannelse","et godt job i Danmark","bedre dansk hver uge","nye kolleger og opgaver","en fast stilling","at bruge mine erfaringer"],extensionsConj:[{label:"Ingen udvidelse",text:""},{label:", fordi jeg gerne vil udvikle mig",text:", fordi jeg gerne vil udvikle mig"},{label:", selvom det kræver hårdt arbejde",text:", selvom det kræver hårdt arbejde"},{label:", og jeg øver mig hver dag",text:", og jeg øver mig hver dag"}],extensionsRel:[{label:", som giver mig ansvar",text:", som giver mig ansvar"},{label:", der passer til mine styrker",text:", der passer til mine styrker"},{label:", som jeg kan være stolt af",text:", som jeg kan være stolt af"}]},rejse:{id:"rejse",labelKey:"sh_sc_rejse",starts:{person:{labelKey:"cat_person",mode:"normal",options:["Jeg","Vi","Min familie"]},tid:{labelKey:"cat_tid",mode:"inversion",options:["Sidste sommer","Første dag","Om aftenen"]},sted:{labelKey:"cat_sted",mode:"inversion",options:["Ved kysten","På stranden","I bjergene"]},sammenhaeng:{labelKey:"cat_sammenhaeng",mode:"inversion",options:["Derefter","Pludselig","Til sidst"]},baggrund:{labelKey:"sh_cat_baggrund",labelFallback:"Baggrund først (V2)",mode:"inversion",options:["Da vi ankom,","Fordi vejret var varmt,","Selvom turen var lang,"]},to_verber:{labelKey:"sh_cat_to_verber",labelFallback:"To verber (Ramme)",mode:"two_verbs",options:["Jeg","Vi","Sidste sommer","Næste sommer"]},at_clause:{labelKey:"sh_cat_at_rejse",mode:"at_clause",options:["Jeg opdagede, at","Vi syntes, at","Jeg glemmer aldrig, at"]},kan_lide:{labelKey:"sh_cat_kan_lide",mode:"kan_lide",options:["Jeg","Vi","Min familie"]}},verbs:["rejste","besøgte","oplevede","smagte","så","boede"],twoVerb2Options:["rejse til","besøge","opleve","smage","se"],kanLideInfinitives:["lide at rejse til","lide at smage","lide at besøge","lide at opleve","lide at se"],atSubjects:["stedet","naturen","menneskerne","turen"],atVerbs:["var","føltes","gav os","blev"],invertedSubjects:["vi","jeg","min familie"],objects:["en lille by ved havet","en smuk nationalpark","lokal mad på markedet","solnedgangen fra stranden","et uforglemmeligt minde","en stille og venlig stemning"],extensionsConj:[{label:"Ingen udvidelse",text:""},{label:", fordi vejret var helt klart",text:", fordi vejret var helt klart"},{label:", men turen gik alt for hurtigt",text:", men turen gik alt for hurtigt"},{label:", og vi tog mange billeder",text:", og vi tog mange billeder"}],extensionsRel:[{label:", som jeg aldrig glemmer",text:", som jeg aldrig glemmer"},{label:", der lå gemt mellem bakkerne",text:", der lå gemt mellem bakkerne"},{label:", som var helt anderledes end derhjemme",text:", som var helt anderledes end derhjemme"}]}},Cr=new Set(["ikke","fordi","selvom","derfor","derefter","bagefter","hele","aldrig","altid","også","meget","rigtig","lidt","mere","mest","alle","mange","nogle","noget","hver","hvad","hvor","hvornår","hvordan","efter","inden","under","over","mellem","uden","gennem","omkring","skal","ville","kunne","måtte","burde","have","havde","være","blev","bliver","blive","dette","disse","mine","dine","sine","vores","deres","hans","hendes","hende","eller","samt","aften","aftenen","morgen","dagen"]),Dr=["råbte","råber","gik","går","cyklede","cykler","spiste","spiser","mødte","møder","lavede","laver","skriver","skrev","arbejder","arbejdede","rejste","rejser","besøgte","besøger","boede","bor","snakkede","snakker","kørte","kører","løb","løber","læste","læser","købte","køber","sendte","sender","hørte","hører"],Hr=["hyggelig","træt","glad","spændende","dejlig","god","dårlig","sur","kedelig","rar","smuk","flot","svær","nem","varm","kold","travlt","travl"];function Nr(_){for(const D of _){const i=(D.toLowerCase().match(/[a-zæøå]+/g)||[]).filter(H=>H.length>=4&&!Cr.has(H));for(let H=0;H<i.length;H++)for(let x=H+1;x<i.length;x++){const e=i[H],$=i[x];if(e===$)return[e,$];const p=e.length<=$.length?e:$,z=e.length<=$.length?$:e;if(p.length>=5&&z.startsWith(p)&&z.length-p.length<=3)return[e,$]}}return null}function Mr(_){const D=["fordi","men","selvom","derfor","derefter","bagefter"],i=_.map(H=>{const x=H.toLowerCase().match(/[a-zæøå]+/g)||[];return D.filter(e=>x.includes(e))});for(let H=1;H<i.length;H++){const x=i[H].find(e=>i[H-1].includes(e));if(x)return{connector:x,consecutive:!0}}for(const H of D){const x=i.filter(e=>e.includes(H)).length;if(_.length<=3&&x>=2||x>=3)return{connector:H,consecutive:!1,usedCount:x}}return null}function Lr(_){const D=Dr.join("|"),i=Hr.join("|"),H=new RegExp(`(?:^|[^a-zæøå])((?:${D})(?:\\s+(?:jeg|vi|du|han|hun|de|man))?\\s+(?:rigtig\\s+|meget\\s+|lidt\\s+|helt\\s+)?(?:${i}))(?=$|[,.!?]|\\s+(?:fordi|men|og|selvom|som|der|da|når)\\b)`,"i");for(const x of _){const e=x.match(H);if(e&&e[1])return e[1].trim()}return null}function zr(_,D,i){const H=[],x=[],e=_.length;if(e===0)return[{title:f("sh_h_empty_title",i),text:f("sh_h_empty_text",i),link:{label:f("sh_h_empty_link",i),route:"ordstilling"}}];const p=_.join(" ").toLowerCase();_.find(l=>/^(i går|i weekenden|om morgenen|om aftenen|i dag|i morgen|derefter|derfor|desværre|sidste sommer|næste år|lige nu)\s+(jeg|vi|han|hun|de)\b/i.test(l.trim()))&&H.push({title:f("hint_v2_title",i),text:f("sh_h_v2_text",i),link:{label:"1. Sådan starter du (Plads 1 & V2) →",route:"teknik:fundamentfeltet"}});const N=Lr(_);N&&H.push({title:f("sh_h_verbadj_title",i),text:f("sh_h_verbadj_text",i,{phrase:N}),link:{label:f("sh_h_verbadj_link",i),route:"adjective_comparison"}});const V=Nr(_);if(V){const[l,n]=V,d=l===n?`»${l}« × 2`:`»${l}« / »${n}«`;H.push({title:f("sh_h_repword_title",i),text:f("sh_h_repword_text",i,{pair:d}),link:{label:f("sh_h_repword_link",i),route:"adjective_comparison"}})}const X=Mr(_);if(X){const l=["men","selvom","derfor","som / der"].filter(n=>n!==X.connector).slice(0,3).join("«, »");H.push({title:f("hint_repconn_title",i,{conn:X.connector}),text:f("hint_repconn_text",i,{conn:X.connector,alts:l}),link:{label:"3. Argumentation (Kræfter & bindeord) →",route:"teknik:argumentation"}})}if(e===1)return x.push({title:f("sh_h_s1_title",i),text:f("sh_h_s1_text",i),link:{label:"1. Sådan starter du (Plads 1 & V2) →",route:"teknik:fundamentfeltet"}}),x.push({title:f("sh_h_meaning_title",i),text:f("sh_h_meaning_text",i),link:{label:f("sh_h_meaning_link",i),route:"top100_verber"}}),[...H,...x].slice(0,2);if(_.slice(-2).every(l=>/^jeg\b/i.test(l.trim()))&&H.push({title:f("hint_jeg_title",i),text:f("hint_jeg_text",i),link:{label:"2. Informationsflow (Grebet stafet) →",route:"teknik:informationsflow"}}),(p.match(/(?:^|[^a-zæøå])god(?:t|e)?(?=$|[^a-zæøå])/g)||[]).length>=2&&H.push({title:f("sh_h_god_title",i),text:f("sh_h_god_text",i),link:{label:f("sh_h_repword_link",i),route:"adjective_comparison"}}),H.length>0)return H.slice(0,3);const T=/\b(fordi|men|selvom|og|så)\b/i.test(p);e>=2&&!T&&x.push({title:f("hint_conj_title",i),text:f("hint_conj_text",i),link:{label:"3. Argumentation (Forbind dine sætninger) →",route:"teknik:argumentation"}});const t=/\b(som|der)\b/i.test(p),a=/,\s*at\b/i.test(p);e>=3&&!t?x.push({title:f("hint_rel_title",i),text:f("hint_rel_text",i),link:{label:f("hint_rel_link",i),route:"ordstilling_saetningsdele"}}):e>=3&&!a&&x.push({title:f("hint_at_title",i),text:f("hint_at_text",i),link:{label:f("hint_at_link",i),route:"ordstilling_saetningsdele"}});const m=_.filter(l=>l.trim().split(/\s+/).length<=5).length;return e>=3&&m>=3&&x.length<2&&x.push({title:f("sh_h_short_title",i),text:f("sh_h_short_text",i),link:{label:"2. Informationsflow (Skab bedre flow) →",route:"teknik:informationsflow"}}),e>=4&&x.length<2&&x.push({title:f("sh_h_tense_title",i),text:f("sh_h_tense_text",i),link:{label:f("sh_h_tense_link",i),route:"punktet_og_broen"}}),x.length<2&&x.push({title:f("sh_h_meaning_title",i),text:f("sh_h_meaning_text",i),link:{label:f("sh_h_meaning_link",i),route:"top100_verber"}}),x.length<2&&x.push({title:f("sh_h_nextvar_title",i),text:f("sh_h_nextvar_text",i),link:{label:f("sh_h_nextvar_link",i),route:"traen_tidsudtryk"}}),x.slice(0,2)}function Ar(){Mt()}function Mt(){if(document.getElementById("skrivehjaelp-nordic-styles"))return;const _=document.createElement("style");_.id="skrivehjaelp-nordic-styles",_.textContent=`
        .skrivehjaelp-container {
            width: 100%;
            max-width: 960px;
            margin: 0 auto;
            padding: 0.75rem 1rem 4rem;
            color: #f1f5f9;
            box-sizing: border-box;
            overflow-x: clip;
        }
        .skrivehjaelp-container *,
        .skrivehjaelp-container *::before,
        .skrivehjaelp-container *::after {
            box-sizing: border-box;
        }
        .sh-header {
            margin: 0.6rem 0 1.2rem;
        }
        .sh-header h1 {
            margin: 0 0 0.35rem;
            font-size: clamp(1.6rem, 3.2vw, 2.1rem);
            font-weight: 800;
            color: #f1f5f9;
            letter-spacing: -0.02em;
        }
        .sh-header p {
            margin: 0;
            color: #94a3b8;
            font-size: 0.96rem;
            line-height: 1.55;
        }

        .sh-main-tabs {
            display: inline-flex;
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 12px;
            padding: 3px;
            gap: 4px;
            margin-bottom: 1.35rem;
        }
        .sh-main-tab {
            background: transparent;
            border: none;
            color: #94a3b8;
            padding: 0.55rem 1.15rem;
            border-radius: 9px;
            font-size: 0.88rem;
            font-weight: 700;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            transition: all 0.16s ease;
        }
        .sh-main-tab:hover { color: #f1f5f9; }
        .sh-main-tab.active {
            background: #e2e8f0;
            color: #0f172a;
        }

        .sh-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 16px;
            padding: 1.25rem 1.35rem;
            margin-bottom: 1.15rem;
        }
        .sh-card-head {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 0.65rem;
            margin-bottom: 0.9rem;
        }
        .sh-card-title {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            font-size: 0.96rem;
            font-weight: 800;
            color: #f1f5f9;
            margin: 0;
        }
        .sh-meta-pill {
            font-size: 0.76rem;
            font-weight: 600;
            color: #94a3b8;
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.13);
            padding: 0.24rem 0.65rem;
            border-radius: 999px;
        }

        /* Rulle-ned-menu til emne-katalog */
        .sh-topic-picker {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            max-width: 100%;
            min-width: 0;
        }
        .sh-topic-label {
            font-size: 0.8rem;
            font-weight: 700;
            color: #94a3b8;
            flex-shrink: 0;
        }
        .sh-topic-select {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.24);
            color: #f1f5f9;
            padding: 0.44rem 0.85rem;
            border-radius: 9px;
            font-size: 0.85rem;
            font-weight: 700;
            cursor: pointer;
            min-width: 0;
            max-width: 100%;
            text-overflow: ellipsis;
        }
        .sh-topic-select:focus {
            outline: none;
            border-color: #4c9ba6;
        }

        .sh-doc-surface {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 12px;
            padding: 1.05rem 1.2rem;
            min-height: 82px;
            line-height: 1.8;
            font-size: 1.04rem;
            color: #f1f5f9;
        }
        .sh-doc-empty {
            color: #64748b;
            font-style: italic;
            font-size: 0.94rem;
        }
        .sh-doc-sentence {
            display: inline;
            padding: 0.1rem 0.25rem;
            border-radius: 6px;
            cursor: pointer;
            transition: background 0.15s ease;
        }
        .sh-doc-sentence:hover {
            background: rgba(76, 155, 166, 0.2);
        }
        .sh-rev-mark {
            background: rgba(76, 155, 166, 0.28);
            color: #f1f5f9;
            padding: 0.05rem 0.22rem;
            border-radius: 4px;
            border-bottom: 1.5px solid #7ec4ce;
        }
        .sh-rev-mark-soft {
            background: rgba(203, 213, 225, 0.08);
            color: #f1f5f9;
            padding: 0.05rem 0.18rem;
            border-radius: 4px;
        }
        .sh-inline-edit-row {
            margin-top: 0.7rem;
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
            align-items: center;
            background: #12171e;
            border: 1px solid rgba(76, 155, 166, 0.5);
            border-radius: 10px;
            padding: 0.6rem 0.75rem;
        }
        .sh-review-panel {
            margin-top: 0.95rem;
            background: #12171e;
            border: 1px solid rgba(76, 155, 166, 0.48);
            border-radius: 13px;
            padding: 1rem 1.1rem;
            display: flex;
            flex-direction: column;
            gap: 0.65rem;
        }
        .sh-review-head {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 0.5rem;
        }
        .sh-review-item {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 10px;
            padding: 0.7rem 0.85rem;
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            gap: 0.75rem;
            cursor: pointer;
            transition: border-color 0.16s ease, background 0.16s ease;
        }
        .sh-review-item:hover {
            border-color: rgba(76, 155, 166, 0.45);
        }
        .sh-review-item.focused {
            border-color: #4c9ba6;
            background: #1a212b;
        }
        .sh-review-item.checked {
            border-color: rgba(76, 155, 166, 0.55);
            opacity: 0.88;
        }
        .sh-review-check-btn {
            flex-shrink: 0;
            background: transparent;
            border: 1px solid rgba(203, 213, 225, 0.25);
            color: #94a3b8;
            padding: 0.3rem 0.65rem;
            border-radius: 8px;
            font-size: 0.76rem;
            font-weight: 700;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 0.3rem;
        }
        .sh-review-check-btn.done {
            background: rgba(43, 110, 120, 0.35);
            border-color: #4c9ba6;
            color: #e2f5f7;
        }
        .sh-review-done-banner {
            background: rgba(43, 110, 120, 0.22);
            border: 1px solid rgba(76, 155, 166, 0.5);
            border-radius: 10px;
            padding: 0.65rem 0.85rem;
            font-size: 0.84rem;
            color: #e2f5f7;
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 0.5rem;
        }
        .sh-doc-actions {
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            align-items: center;
            gap: 0.6rem;
            margin-top: 0.85rem;
        }

        .sh-hints-toggle-row {
            margin-top: 0.75rem;
            display: flex;
            align-items: center;
        }
        .sh-hints-toggle-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            background: #1a212b;
            border: 1px solid rgba(76, 155, 166, 0.35);
            color: #cbd5e1;
            padding: 0.4rem 0.82rem;
            border-radius: 999px;
            font-size: 0.8rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.16s ease;
        }
        .sh-hints-toggle-btn:hover,
        .sh-hints-toggle-btn.open {
            background: rgba(43, 110, 120, 0.24);
            border-color: #7ec4ce;
            color: #ffffff;
        }
        .sh-hints-count {
            background: rgba(126, 196, 206, 0.2);
            color: #7ec4ce;
            font-size: 0.72rem;
            font-weight: 800;
            padding: 0.06rem 0.42rem;
            border-radius: 999px;
        }
        .sh-hints-chev {
            font-size: 0.75rem;
            opacity: 0.8;
        }
        .sh-hints-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
            gap: 0.7rem;
            margin-top: 0.85rem;
        }
        .sh-hint-box {
            background: #12171e;
            border: 1px solid rgba(76, 155, 166, 0.42);
            border-left: 3px solid #4c9ba6;
            border-radius: 10px;
            padding: 0.7rem 0.9rem;
            display: flex;
            gap: 0.55rem;
            align-items: flex-start;
        }
        .sh-hint-icon {
            color: #7ec4ce;
            margin-top: 2px;
            flex-shrink: 0;
        }
        .sh-hint-title {
            font-size: 0.8rem;
            font-weight: 800;
            color: #7ec4ce;
            margin-bottom: 0.18rem;
        }
        .sh-hint-text {
            font-size: 0.82rem;
            color: #cbd5e1;
            line-height: 1.45;
        }
        .sh-hint-link {
            margin-top: 0.42rem;
            padding: 0;
            background: transparent;
            border: none;
            color: #7ec4ce;
            font-size: 0.78rem;
            font-weight: 700;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 0.25rem;
            text-decoration: none;
            transition: color 0.15s ease;
        }
        .sh-hint-link:hover {
            color: #bae6ed;
            text-decoration: underline;
        }

        .sh-chip {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.15);
            color: #cbd5e1;
            padding: 0.44rem 0.82rem;
            border-radius: 9px;
            font-size: 0.84rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.15s ease;
        }
        .sh-chip:hover {
            border-color: rgba(203, 213, 225, 0.38);
            color: #ffffff;
        }
        .sh-chip.active {
            background: #e2e8f0;
            border-color: #e2e8f0;
            color: #0f172a;
            font-weight: 700;
        }
        .sh-chip.petrol-active {
            background: rgba(43, 110, 120, 0.3);
            border-color: #4c9ba6;
            color: #e2f5f7;
            font-weight: 700;
        }

        .sh-flow-steps {
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
        }
        .sh-flow-node {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 13px;
            padding: 0.95rem 1.05rem;
        }
        .sh-flow-node.active-node {
            border-color: rgba(76, 155, 166, 0.55);
        }
        .sh-flow-node-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.5rem;
            margin-bottom: 0.65rem;
            flex-wrap: wrap;
        }
        .sh-step-num {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 24px;
            height: 24px;
            border-radius: 999px;
            background: #2b6e78;
            color: #ffffff;
            font-size: 0.76rem;
            font-weight: 800;
            margin-right: 0.45rem;
        }
        .sh-v2-tag {
            font-size: 0.72rem;
            font-weight: 700;
            color: #7ec4ce;
            background: rgba(43, 110, 120, 0.22);
            border: 1px solid rgba(76, 155, 166, 0.45);
            padding: 0.18rem 0.55rem;
            border-radius: 999px;
        }
        .sh-options-wrap {
            display: flex;
            flex-wrap: wrap;
            gap: 0.42rem;
            align-items: center;
        }
        .sh-custom-input {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.2);
            color: #f1f5f9;
            padding: 0.42rem 0.75rem;
            border-radius: 8px;
            font-size: 0.85rem;
            min-width: 175px;
        }
        .sh-custom-input:focus {
            outline: none;
            border-color: #4c9ba6;
        }
        .sh-flow-arrow {
            display: flex;
            justify-content: center;
            color: #4c9ba6;
            font-size: 0.9rem;
            line-height: 1;
            margin: -0.35rem 0;
        }

        .sh-preview-bar {
            position: sticky;
            bottom: 0.6rem;
            z-index: 25;
            margin-top: 1rem;
            background: rgba(18, 23, 30, 0.96);
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
            border: 1.5px solid rgba(76, 155, 166, 0.55);
            border-radius: 13px;
            padding: 0.95rem 1.1rem;
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            align-items: center;
            gap: 0.85rem;
            box-shadow: 0 -6px 22px rgba(0, 0, 0, 0.45);
        }
        .sh-preview-text {
            font-size: 1.05rem;
            font-weight: 700;
            color: #f1f5f9;
        }

        .sh-btn-primary {
            background: #2b6e78;
            border: 1px solid #3d8b96;
            color: #ffffff;
            padding: 0.58rem 1.15rem;
            border-radius: 10px;
            font-size: 0.88rem;
            font-weight: 700;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            transition: background 0.16s ease;
        }
        .sh-btn-primary:hover { background: #35838f; }
        .sh-btn-primary:disabled { opacity: 0.45; cursor: not-allowed; }
        .sh-btn-ghost {
            background: transparent;
            border: 1px solid rgba(203, 213, 225, 0.2);
            color: #cbd5e1;
            padding: 0.5rem 0.9rem;
            border-radius: 9px;
            font-size: 0.82rem;
            font-weight: 600;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            text-decoration: none;
            transition: all 0.16s ease;
        }
        .sh-btn-ghost:hover {
            border-color: rgba(203, 213, 225, 0.45);
            color: #ffffff;
            background: rgba(255, 255, 255, 0.05);
        }

        .sh-steps {
            margin: 0;
            padding-left: 1.2rem;
            display: grid;
            gap: 0.45rem;
            color: #cbd5e1;
            font-size: 0.92rem;
            line-height: 1.5;
        }
        .sh-prompt-pre {
            margin: 0;
            padding: 1rem 1.15rem;
            max-height: 360px;
            overflow-y: auto;
            white-space: pre-wrap;
            word-break: break-word;
            font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
            font-size: 0.84rem;
            line-height: 1.55;
            color: #cbd5e1;
            background: #101419;
            border-radius: 10px;
            border: 1px solid rgba(203, 213, 225, 0.12);
        }

        .sh-doc-br {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-size: 0.72rem;
            color: #7ec4ce;
            background: rgba(76, 155, 166, 0.14);
            border: 1px solid rgba(76, 155, 166, 0.3);
            border-radius: 5px;
            padding: 0 0.3rem;
            margin: 0 0.15rem;
            cursor: pointer;
            vertical-align: baseline;
            line-height: 1.35;
        }
        .sh-doc-br:hover {
            background: rgba(76, 155, 166, 0.3);
            color: #f1f5f9;
        }
        .sh-reorder-btn {
            background: #171d26;
            color: #cbd5e1;
            border: 1px solid rgba(203, 213, 225, 0.22);
            border-radius: 7px;
            padding: 0.36rem 0.56rem;
            font-size: 0.82rem;
            font-weight: 800;
            cursor: pointer;
            line-height: 1;
            transition: background 0.14s ease, border-color 0.14s ease;
        }
        .sh-reorder-btn:hover:not(:disabled) {
            background: rgba(76, 155, 166, 0.2);
            border-color: #4c9ba6;
            color: #f8fafc;
        }
        .sh-reorder-btn:disabled {
            opacity: 0.35;
            cursor: not-allowed;
        }
        .sh-cog-note {
            margin-top: 0.55rem;
            padding: 0.48rem 0.72rem;
            border-radius: 8px;
            background: rgba(76, 155, 166, 0.1);
            border: 1px solid rgba(76, 155, 166, 0.28);
            font-size: 0.78rem;
            color: #cbd5e1;
            line-height: 1.45;
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.45rem;
        }

        @media (max-width: 640px) {
            .skrivehjaelp-container {
                padding: 0.5rem 0.65rem 4.5rem;
            }
            .sh-header h1 {
                font-size: 1.45rem;
            }
            .sh-header p {
                font-size: 0.88rem;
            }
            .sh-card {
                padding: 0.9rem 0.8rem;
                border-radius: 13px;
            }
            .sh-card-head {
                flex-direction: column;
                align-items: stretch;
                gap: 0.55rem;
            }
            .sh-topic-picker {
                width: 100%;
                flex-direction: column;
                align-items: stretch;
                gap: 0.35rem;
            }
            .sh-topic-select {
                width: 100%;
                max-width: 100%;
                min-width: 0;
                font-size: 0.84rem;
            }
            .sh-hints-grid {
                grid-template-columns: 1fr;
            }
            .sh-flow-node {
                padding: 0.78rem 0.75rem;
            }
            .sh-chip {
                max-width: 100%;
                white-space: normal;
                text-align: left;
                line-height: 1.3;
                padding: 0.4rem 0.68rem;
                font-size: 0.8rem;
            }
            .sh-custom-input {
                width: 100% !important;
                min-width: 0 !important;
                flex: 1 1 100% !important;
                font-size: 16px;
            }
            .sh-preview-bar {
                position: sticky;
                bottom: 0;
                z-index: 25;
                flex-direction: column;
                align-items: stretch;
                padding: 0.72rem 0.8rem;
                background: rgba(16, 20, 25, 0.96);
                backdrop-filter: blur(8px);
                -webkit-backdrop-filter: blur(8px);
                border: 1px solid rgba(76, 155, 166, 0.55);
                box-shadow: 0 -6px 20px rgba(0, 0, 0, 0.45);
            }
            .sh-preview-bar > div {
                min-width: 0 !important;
                width: 100%;
            }
            .sh-preview-text {
                font-size: 0.94rem;
                line-height: 1.45;
                overflow-wrap: break-word;
            }
            .sh-doc-surface {
                padding: 0.85rem 0.9rem;
                font-size: 0.95rem;
                overflow-wrap: break-word;
            }
            .sh-doc-actions {
                flex-direction: column;
                align-items: stretch;
            }
            .sh-doc-actions > div {
                width: 100%;
            }
            .sh-btn-primary,
            .sh-btn-ghost {
                justify-content: center;
                font-size: 0.82rem;
                padding: 0.5rem 0.8rem;
            }
            .sh-review-item {
                flex-direction: column;
                align-items: stretch;
            }
        }
    `,document.head.appendChild(_)}function Pe(_,D,i){const H=()=>{D.textContent="Kopieret",setTimeout(()=>{D.innerHTML=i},2200)};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(_).then(H).catch(H);else{const x=document.createElement("textarea");x.value=_,x.style.position="fixed",x.style.opacity="0",document.body.appendChild(x),x.select();try{document.execCommand("copy")}catch{}document.body.removeChild(x),H()}}function Ir(_,D,i={}){Mt(),Pt();const H="lingcog_skrivevaerksted_v1";let x=[];try{const s=JSON.parse(localStorage.getItem(H)||"[]");Array.isArray(s)&&(x=s)}catch{}function e(){try{localStorage.setItem(H,JSON.stringify(x))}catch{}}const $=i?.subPath||i?.tab||"",p=$==="du3_modul4"||$==="pd2"||$==="pd2_spare_penge"||$==="pd2_boernehave";let z=$==="informationsflow"||$==="fundamentfeltet"||$==="argumentation"||p||$==="skriveteknik"?"teknik":$==="prompt"?"prompt":"workshop",N=p?"du3_modul4":$==="argumentation"?"argumentation":$==="informationsflow"?"informationsflow":"fundamentfeltet",V=$==="pd2_boernehave"?"pd2_boernehave":$==="pd2"||$==="pd2_spare_penge"?"pd2_spare_penge":"du3_mobilfri",X="",I="dag",k="person",T="conj",t=!1,a=!1,m=null,l={},n=At(),d=null;function j(s){const w=(s||"").trim().toLowerCase();return w?/^(i\s|på\s|om\s|næste\s|sidste\s|hver\s|derfor|derefter|bagefter|snart|ofte|normalt|heldigvis|desværre|til\s+sommer|til\s+vinter|efter\s|før\s|først\b|her\b|der\b)/.test(w)||w.endsWith(","):!1}function b(s){if(!s||s==="__BR__")return!1;const w=s.trim();return/^(kære|hej|goddag)\b/i.test(w)||w.endsWith(",")&&w.length<48}function g(s){return!s||s==="__BR__"?!1:/^(med\s+)?venlig\s+hilsen|^bedste\s+hilsner|^kærlig\s+hilsen|^hilsen\b/i.test(s.trim())}function c(s,w,u){let E="";for(let A=0;A<s.length;A++){const J=s[A],ne=A>0?s[A-1]:null;if(J==="__BR__"){E+=`<span class="sh-doc-br" data-edit-idx="${A}" title="${ie(u)}">¶</span><br/>`;continue}A>0&&ne!=="__BR__"&&(b(ne)||g(J)?E+="<br/><br/>":E+=" "),E+=`<span class="sh-doc-sentence" data-edit-idx="${A}" title="${ie(u)}">${Tr(J,w)}</span>`}return E}function h(s){let w="";for(let u=0;u<s.length;u++){const E=s[u],A=u>0?s[u-1]:null;if(E==="__BR__"){w.endsWith(`

`)||(w+=`

`);continue}u>0&&A!=="__BR__"&&(b(A)||g(E)?w+=`

`:w+=" "),w+=E}return w.trim()}let r={start:"Jeg",verb:"gik",invSubj:"jeg",atSubj:"dagen",atVerb:"var",midAdv:"",twoVerb1:"vil",twoVerb2:"møde",twoVerbInv:!1,kanModal:"kan",kanAdv:"godt",kanInf:"lide at spise",object:"en lang tur ved vandet",skipStep3:!1,ext:""};function C(s,w=null){const u=Be[s],E=w&&u.starts[w]?w:u.starts.hilsen?"hilsen":"person";k=E,T="conj";const A=u.starts[E].options[0];r={start:A,verb:u.verbs[0],invSubj:u.invertedSubjects[0],atSubj:u.atSubjects[0],atVerb:u.atVerbs[0],midAdv:"",twoVerb1:"vil",twoVerb2:u.twoVerb2Options&&u.twoVerb2Options[0]||"møde",twoVerbInv:j(A),kanModal:"kan",kanAdv:"godt",kanInf:u.kanLideInfinitives&&u.kanLideInfinitives[0]||"lide at spise",object:u.objects[0],skipStep3:!1,ext:""}}function P(){const w=Be[I].starts[k]?.mode||"normal",u=[],E=(r.midAdv||"").trim();if(w==="greeting"){const J=(r.start||"").trim();if(!J)return"";let ne=J.charAt(0).toUpperCase()+J.slice(1);return/[,!.?]$/.test(ne)||(ne+=","),ne}else w==="at_clause"?(r.start.trim()&&u.push(r.start.trim()),r.atSubj.trim()&&u.push(r.atSubj.trim()),E&&u.push(E),r.atVerb.trim()&&u.push(r.atVerb.trim()),r.object.trim()&&u.push(r.object.trim())):w==="two_verbs"?(r.start.trim()&&u.push(r.start.trim()),(r.twoVerb1||"vil").trim()&&u.push((r.twoVerb1||"vil").trim()),r.twoVerbInv&&r.invSubj.trim()&&u.push(r.invSubj.trim()),E&&u.push(E),(r.twoVerb2||"").trim()&&u.push(r.twoVerb2.trim()),r.object.trim()&&u.push(r.object.trim())):w==="kan_lide"?(r.start.trim()&&u.push(r.start.trim()),(r.kanModal||"kan").trim()&&u.push((r.kanModal||"kan").trim()),r.kanAdv.trim()&&u.push(r.kanAdv.trim()),r.kanInf.trim()&&u.push(r.kanInf.trim()),r.object.trim()&&u.push(r.object.trim())):(r.start.trim()&&u.push(r.start.trim()),r.verb.trim()&&u.push(r.verb.trim()),w==="inversion"&&r.invSubj.trim()&&u.push(r.invSubj.trim()),E&&u.push(E),!(w==="normal"&&r.skipStep3)&&r.object.trim()&&u.push(r.object.trim()));let A=u.join(" ").replace(/\s+/g," ").trim();if(!A)return"";if(A=A.charAt(0).toUpperCase()+A.slice(1),r.ext.trim()){const J=r.ext.trim();A+=J.startsWith(",")||J.startsWith(".")?J:" "+J}return/[.!?]$/.test(A)||(A+="."),A}const S=document.createElement("div");S.className="view-container skrivehjaelp-container";function y(){S.innerHTML="";const s=document.createElement("div");s.className="top-bar";const w=document.createElement("button");w.className="back-btn",w.textContent="← "+nt("back"),w.onclick=()=>D("main"),s.appendChild(w),S.appendChild(s);const u=zt()||"da",E=Bt(u)?' dir="rtl"':"",A=document.createElement("div");A.className="sh-header",A.innerHTML=`
            <h1${E}>${nt("skriveHjaelp")||"Skrivehjælp"}</h1>
            <p${E}>${f("sh_subtitle",u)}</p>
        `,S.appendChild(A);const J='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>',ne=document.createElement("div");if(ne.className="sh-main-tabs",ne.innerHTML=`
            <button type="button" class="sh-main-tab ${z==="teknik"?"active":""}" data-mtab="teknik"${E}>
                ${J}<span>${u==="en"?"Writing Technique":"Skriveteknik"}</span>
            </button>
            <button type="button" class="sh-main-tab ${z==="workshop"?"active":""}" data-mtab="workshop"${E}>
                ${_t}<span>${u==="da"?"Skriveværksted":f("sh_tab_workshop",u)}</span>
            </button>
            <button type="button" class="sh-main-tab ${z==="prompt"?"active":""}" data-mtab="prompt"${E}>
                ${Ge}<span>${u==="da"?"AI-hjælp":f("subtab_prompt",u)}</span>
            </button>
        `,ne.querySelectorAll("[data-mtab]").forEach(Q=>{Q.onclick=()=>{z=Q.dataset.mtab,y()}}),S.appendChild(ne),z==="teknik"){const Q=document.createElement("div");Q.style.cssText="display:flex;justify-content:center;flex-wrap:wrap;gap:0.5rem;margin:0 auto 1.25rem;max-width:920px;background:#101419;border:1px solid rgba(203,213,225,0.13);border-radius:12px;padding:0.45rem;",Q.innerHTML=`
                <button type="button" data-tsub="fundamentfeltet" style="flex:1;min-width:145px;padding:0.55rem 0.85rem;border-radius:9px;border:1px solid ${N==="fundamentfeltet"?"#3d8b96":"transparent"};background:${N==="fundamentfeltet"?"#2b6e78":"transparent"};color:${N==="fundamentfeltet"?"#f8fafc":"#94a3b8"};font-weight:700;font-size:0.85rem;cursor:pointer;transition:all 0.16s ease;">
                    1. Sådan starter du
                </button>
                <button type="button" data-tsub="informationsflow" style="flex:1;min-width:145px;padding:0.55rem 0.85rem;border-radius:9px;border:1px solid ${N==="informationsflow"?"#3d8b96":"transparent"};background:${N==="informationsflow"?"#2b6e78":"transparent"};color:${N==="informationsflow"?"#f8fafc":"#94a3b8"};font-weight:700;font-size:0.85rem;cursor:pointer;transition:all 0.16s ease;">
                    2. Informationsflow
                </button>
                <button type="button" data-tsub="argumentation" style="flex:1;min-width:145px;padding:0.55rem 0.85rem;border-radius:9px;border:1px solid ${N==="argumentation"?"#3d8b96":"transparent"};background:${N==="argumentation"?"#2b6e78":"transparent"};color:${N==="argumentation"?"#f8fafc":"#94a3b8"};font-weight:700;font-size:0.85rem;cursor:pointer;transition:all 0.16s ease;">
                    3. Argumentation
                </button>
                <button type="button" data-tsub="du3_modul4" style="flex:1;min-width:145px;padding:0.55rem 0.85rem;border-radius:9px;border:1px solid ${N==="du3_modul4"?"#3d8b96":"transparent"};background:${N==="du3_modul4"?"#2b6e78":"transparent"};color:${N==="du3_modul4"?"#f8fafc":"#94a3b8"};font-weight:700;font-size:0.85rem;cursor:pointer;transition:all 0.16s ease;">
                    4. DU3 / PD2
                </button>
            `,Q.querySelectorAll("[data-tsub]").forEach(de=>{de.onclick=()=>{N=de.dataset.tsub,y()}}),S.appendChild(Q);const oe=document.createElement("div");if(S.appendChild(oe),N==="fundamentfeltet")Gt(oe,{navigateFn:D,onGoToInformationsflow:()=>{N="informationsflow",y(),window.scrollTo({top:0,behavior:"smooth"})}});else if(N==="informationsflow")er(oe,{navigateFn:D,onOpenWriteTab:()=>{z="workshop",y(),window.scrollTo({top:0,behavior:"smooth"})}});else if(N==="argumentation")ir(oe,{onGoToDu3Modul4:()=>{N="du3_modul4",y(),window.scrollTo({top:0,behavior:"smooth"})},onOpenWriteTab:()=>{I="argumentation",C("argumentation","person"),z="workshop",y(),window.scrollTo({top:0,behavior:"smooth"})}});else{const de=document.createElement("div");de.style.cssText="max-width:920px;margin:0 auto 1.1rem;background:#151a21;border:1px solid rgba(203,213,225,0.14);border-radius:12px;padding:0.75rem 1.05rem;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.75rem;",de.innerHTML=`
                    <div>
                        <div style="font-size:0.72rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#7ec4ce;">Prøveværksted · Vælg niveau &amp; opgave</div>
                        <div style="font-size:0.84rem;color:#94a3b8;margin-top:2px;">Skift mellem DU3 Modul 4 (blogindlæg) og autentiske PD2-opgaver (e-mail med tekstflow).</div>
                    </div>
                    <label style="display:inline-flex;align-items:center;gap:0.5rem;font-size:0.84rem;color:#cbd5e1;font-weight:600;">
                        <span>Prøve:</span>
                        <select id="sh-exam-select" class="sh-topic-select" style="min-width:270px;">
                            <option value="du3_mobilfri" ${V==="du3_mobilfri"?"selected":""}>DU3 · Modul 4 — Blogindlæg (Mobilfri skoler)</option>
                            <option value="pd2_spare_penge" ${V==="pd2_spare_penge"?"selected":""}>PD2 · E-mail 1 — At spare penge i hverdagen</option>
                            <option value="pd2_boernehave" ${V==="pd2_boernehave"?"selected":""}>PD2 · E-mail 2 — Nyt job i børnehaven</option>
                        </select>
                    </label>
                `,de.querySelector("#sh-exam-select").onchange=pe=>{V=pe.target.value,y()},oe.appendChild(de);const Z=document.createElement("div");oe.appendChild(Z),V==="du3_mobilfri"?pr(Z):$r(Z,{taskId:V==="pd2_boernehave"?"boernehave":"spare_penge",navigateFn:D,onSendToAiPrompt:pe=>{X=pe,z="prompt",y(),window.scrollTo({top:0,behavior:"smooth"})}})}}else z==="workshop"?K(u,E):B(u,E)}function K(s,w){const u=Be[I],E=u.starts[k]?.mode||"normal",A=E==="greeting",J=E==="inversion",ne=E==="at_clause",Q=E==="two_verbs",oe=E==="kan_lide",de='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"/><line x1="8" y1="12" x2="16" y2="12"/></svg>',Z=x.filter(o=>o!=="__BR__"),Se=Z.join(" ").trim().split(/\s+/).filter(Boolean).length,pe=zr(Z,I,s),Y=document.createElement("div");Y.className="sh-card";const ae=qe.filter(o=>l[o.id]).length,he=(Z.join(" ").toLowerCase().match(/\b(fordi|men|selvom|derfor|derefter|bagefter|alligevel|desuden|heldigvis|samtidig|og|så|som|der|at)\b/g)||[]).length;Y.innerHTML=`
            <div class="sh-card-head">
                <h2 class="sh-card-title"${w}>${Ge}<span>${f("sh_doc_title",s)}</span></h2>
                <span class="sh-meta-pill"${w}>${Z.length} ${Z.length===1?f("doc_meta_sent_one",s):f("doc_meta_sent_many",s)} · ${Se} ${f("doc_meta_words",s)}</span>
            </div>
            <div class="sh-doc-surface" id="sh-doc-surface" dir="ltr">
                ${Z.length===0?`<span class="sh-doc-empty"${w}>${f("sh_doc_empty",s)}</span>`:c(x,t?m:null,f("doc_edit_title",s))}
            </div>
            ${d!==null&&x[d]!==void 0?`
                <div class="sh-inline-edit-row">
                    <button type="button" class="sh-reorder-btn" id="sh-inline-up-btn" title="${s==="en"?"Move up":"Flyt op"}" ${d===0?"disabled":""}>↑</button>
                    <button type="button" class="sh-reorder-btn" id="sh-inline-down-btn" title="${s==="en"?"Move down":"Flyt ned"}" ${d===x.length-1?"disabled":""}>↓</button>
                    ${x[d]==="__BR__"?`
                        <span style="flex:1; font-size:0.84rem; color:#94a3b8; font-weight:600;">¶ ${s==="en"?"Paragraph break":"Afsnitsskift"}</span>
                    `:`
                        <input type="text" class="sh-custom-input" id="sh-inline-edit-inp" dir="ltr" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" value="${ie(x[d])}" style="flex:1; min-width:200px;" />
                        <button type="button" class="sh-btn-primary" id="sh-inline-save-btn" style="padding:0.42rem 0.85rem; font-size:0.8rem;">${f("btn_save_edit",s)}</button>
                    `}
                    <button type="button" class="sh-btn-ghost" id="sh-inline-del-btn" style="padding:0.4rem 0.75rem; font-size:0.78rem;">${jt}<span>${f("btn_remove",s)}</span></button>
                    <button type="button" class="sh-btn-ghost" id="sh-inline-cancel-btn" style="padding:0.4rem 0.75rem; font-size:0.78rem;">${f("btn_cancel",s)}</button>
                </div>
            `:""}
            ${t?`
                <div class="sh-review-panel" id="sh-review-panel"${w}>
                    <div class="sh-review-head">
                        <div>
                            <div style="font-size:0.9rem; font-weight:800; color:#f1f5f9;">${f("rev_title",s)}</div>
                            <div style="font-size:0.78rem; color:#94a3b8;">${f("rev_subtitle",s)}</div>
                        </div>
                        <span class="sh-meta-pill">${ae} ${f("rev_checked_of",s)}</span>
                    </div>
                    ${qe.map(o=>{const R=!!l[o.id],se=m===o.id,Ce=o.id==="connectors"?` <span style="color:#7ec4ce; font-weight:700;">(${he} ${f("sh_rev_conn_found",s)})</span>`:"";return`
                            <div class="sh-review-item ${se?"focused":""} ${R?"checked":""}" data-rev-focus="${o.id}">
                                <div>
                                    <div style="font-size:0.84rem; font-weight:800; color:${se?"#7ec4ce":"#f1f5f9"}; margin-bottom:0.2rem;">${f(o.titleKey,s)}${Ce}</div>
                                    <div style="font-size:0.82rem; color:#cbd5e1; line-height:1.45;">${f(o.questionKey,s)}</div>
                                </div>
                                <button type="button" class="sh-review-check-btn ${R?"done":""}" data-rev-check="${o.id}">
                                    ${Et}<span>${R?f("rev_btn_checked",s):f("rev_btn_check",s)}</span>
                                </button>
                            </div>
                        `}).join("")}
                    ${ae===qe.length?`
                        <div class="sh-review-done-banner">
                            <span>${f("sh_rev_done",s)}</span>
                        </div>
                    `:""}
                </div>
            `:`
                ${pe.length>0?`
                    <div class="sh-hints-toggle-row"${w}>
                        <button type="button" class="sh-hints-toggle-btn ${a?"open":""}" id="sh-toggle-hints-btn" aria-expanded="${a}">
                            ${wt}
                            <span>Hints</span>
                            <span class="sh-hints-count">${pe.length}</span>
                            <span class="sh-hints-chev">${a?"▴":"▾"}</span>
                        </button>
                    </div>
                `:""}
                ${a?`
                    <div class="sh-hints-grid">
                        ${pe.map(o=>`
                            <div class="sh-hint-box"${w}>
                                <span class="sh-hint-icon">${wt}</span>
                                <div>
                                    <div class="sh-hint-title">${o.title}</div>
                                    <div class="sh-hint-text">${o.text}</div>
                                    ${o.link?`<button type="button" class="sh-hint-link" data-hint-route="${o.link.route}">${o.link.label}</button>`:""}
                                </div>
                            </div>
                        `).join("")}
                    </div>
                `:""}
            `}
            <div class="sh-doc-actions">
                <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
                    <button type="button" class="sh-btn-ghost" id="sh-add-br-btn" ${Z.length===0||x[x.length-1]==="__BR__"?"disabled":""}>
                        <span>¶ ${s==="en"?"New paragraph":"Nyt afsnit"}</span>
                    </button>
                    <button type="button" class="sh-btn-ghost" id="sh-copy-doc-btn" ${Z.length===0?"disabled":""}>
                        ${we}<span>${f("btn_copy_text",s)}</span>
                    </button>
                    <button type="button" class="sh-btn-ghost" id="sh-clear-doc-btn" ${x.length===0?"disabled":""}>
                        ${jt}<span>${f("btn_clear_text",s)}</span>
                    </button>
                </div>
                ${Z.length>0?`
                    <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                        <button type="button" class="${t?"sh-btn-ghost":"sh-btn-primary"}" id="sh-toggle-review-btn">
                            ${Et}<span>${t?f("btn_review_close",s):f("btn_review_open",s)}</span>
                        </button>
                        <button type="button" class="${t?"sh-btn-primary":"sh-btn-ghost"}" id="sh-send-to-prompt-btn">
                            <span>${f("sh_btn_to_prompt",s)}</span><span>→</span>
                        </button>
                    </div>
                `:""}
            </div>
        `,Y.querySelectorAll("[data-edit-idx]").forEach(o=>{o.onclick=()=>{d=parseInt(o.dataset.editIdx,10),y()}});const ve=Y.querySelector("#sh-toggle-hints-btn");ve&&(ve.onclick=()=>{a=!a,y()}),Y.querySelectorAll("[data-hint-route]").forEach(o=>{o.onclick=()=>{const R=o.dataset.hintRoute;if(R){if(R.startsWith("teknik:")){z="teknik",N=R.replace("teknik:",""),y(),window.scrollTo({top:0,behavior:"smooth"});return}typeof D=="function"&&D(R)}}});const je=Y.querySelector("#sh-inline-up-btn");je&&(je.onclick=()=>{if(d>0){const o=x[d-1];x[d-1]=x[d],x[d]=o,d-=1,e(),y()}});const _e=Y.querySelector("#sh-inline-down-btn");_e&&(_e.onclick=()=>{if(d<x.length-1){const o=x[d+1];x[d+1]=x[d],x[d]=o,d+=1,e(),y()}});const Ee=Y.querySelector("#sh-inline-save-btn");if(Ee){const o=()=>{const R=(Y.querySelector("#sh-inline-edit-inp")?.value||"").trim();R?x[d]=/[,!.?]$/.test(R)?R:R+".":x.splice(d,1),d=null,e(),y()};Ee.onclick=o,Y.querySelector("#sh-inline-edit-inp").onkeydown=R=>{R.key==="Enter"&&o()}}const me=Y.querySelector("#sh-inline-del-btn");me&&(me.onclick=()=>{x.splice(d,1),d=null,x.length===0&&(t=!1),e(),y()});const fe=Y.querySelector("#sh-inline-cancel-btn");fe&&(fe.onclick=()=>{d=null,y()});const Te=Y.querySelector("#sh-add-br-btn");Te&&Z.length>0&&x[x.length-1]!=="__BR__"&&(Te.onclick=()=>{x.push("__BR__"),e(),y()});const ce=Y.querySelector("#sh-toggle-review-btn");ce&&(ce.onclick=()=>{t=!t,m=t?"v2":null,y()}),Y.querySelectorAll("[data-rev-focus]").forEach(o=>{o.onclick=()=>{m=o.dataset.revFocus,y()}}),Y.querySelectorAll("[data-rev-check]").forEach(o=>{o.onclick=R=>{R.stopPropagation();const se=o.dataset.revCheck;l[se]=!l[se],m=se,y()}});const ge=Y.querySelector("#sh-copy-doc-btn");ge&&Z.length>0&&(ge.onclick=()=>Pe(h(x),ge,`${we}<span>${f("btn_copy_text",s)}</span>`));const xe=Y.querySelector("#sh-clear-doc-btn");xe&&(xe.onclick=()=>{x=[],t=!1,m=null,l={},d=null,e(),y()});const ye=Y.querySelector("#sh-send-to-prompt-btn");ye&&(ye.onclick=()=>{X="",z="prompt",y()}),S.appendChild(Y);const O=document.createElement("div");O.className="sh-card";const v=P(),M=it({mode:E,startCategory:k,draft:r,enabled:n}),L=T==="rel"?u.extensionsRel:u.extensionsConj,re=ot(k),U=n&&re?`border-left: 3px solid ${re.dot};`:"",q=n?`border-left: 3px solid ${W.verb.dot};`:"",G={noun:f("col_noun",s),verb:f("col_verb",s),adj:f("col_adj",s),sted:f("col_sted",s),tid:f("col_tid",s),toggleOn:f("col_toggle_on",s),toggleOff:f("col_toggle_off",s)},ee=u.midAdvOptions?u.midAdvOptions.map(o=>o.val===""?{label:s==="en"?"None":"Ingen",val:""}:o):[{label:s==="en"?"None":"Ingen",val:""},{label:"ikke",val:"ikke"},{label:"gerne",val:"gerne"},{label:"ofte",val:"ofte"},{label:"altid",val:"altid"},{label:"desværre",val:"desværre"}],F={dot:"#38bdf8",bg:"rgba(56, 189, 248, 0.14)",border:"rgba(56, 189, 248, 0.5)"},ue=o=>`
            <div class="sh-options-wrap" dir="ltr" style="margin-top:0.55rem;">
                <span${w} style="font-size:0.76rem; color:${n?"#38bdf8":"#7ec4ce"}; font-weight:700; display:inline-flex; align-items:center; gap:0.3rem;">
                    ${n?'<span class="ord-col-dot" style="background:#38bdf8;"></span>':""}${o}
                </span>
                ${ee.map(R=>`
                    <button type="button" class="sh-chip ${r.midAdv===R.val?"active":""}" data-pick-midadv="${R.val}" style="${R.val?le(F,r.midAdv===R.val,n):""}">${R.label}</button>
                `).join("")}
            </div>
        `,Lt=k==="droem_ramme"&&/\b(havde|var|fik|hjalp)\b/i.test(r.start||"");O.innerHTML=`
            <div class="sh-card-head">
                <h2 class="sh-card-title"${w}>${_t}<span>${f("sh_flow_title",s)}</span></h2>
                <label class="sh-topic-picker"${w}>
                    <span class="sh-topic-label">${f("sh_topic_label",s)}</span>
                    <select class="sh-topic-select" id="sh-topic-select">
                        ${Object.values(Be).map(o=>`
                            <option value="${o.id}" ${o.id===I?"selected":""}>${f(o.labelKey,s)}</option>
                        `).join("")}
                    </select>
                </label>
            </div>

            ${It(n,G)}

            <div class="sh-flow-steps">
                <!-- TRIN 1 -->
                <div class="sh-flow-node active-node" style="${U}">
                    <div class="sh-flow-node-head"${w}>
                        <div>
                            <span class="sh-step-num">1</span>
                            <strong>${f("sh_step1_q",s)}</strong>
                        </div>
                        <div style="display:flex; gap:0.35rem; flex-wrap:wrap;">
                            ${Object.entries(u.starts).map(([o,R])=>{const se=ot(o),Ce=n&&se?`<span class="ord-col-dot" style="background:${se.dot}; margin-right:0.32rem;"></span>`:"";return`
                                    <button type="button" class="sh-chip ${k===o?"petrol-active":""}" data-start-cat="${o}" style="padding:0.28rem 0.65rem; font-size:0.76rem; display:inline-flex; align-items:center;">
                                        ${Ce}${R.labelFallback&&f(R.labelKey,s)===R.labelKey?R.labelFallback:f(R.labelKey,s)}
                                    </button>
                                `}).join("")}
                        </div>
                    </div>
                    <div class="sh-options-wrap" dir="ltr">
                        ${u.starts[k].options.map(o=>`
                            <button type="button" class="sh-chip ${r.start===o?"active":""}" data-pick-start="${o}" style="${le(re,r.start===o,n)}">${o}</button>
                        `).join("")}
                        <input type="text" class="sh-custom-input" id="sh-inp-start" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" value="${u.starts[k].options.includes(r.start)?"":ie(r.start)}" placeholder="${ie(A?"Kære ...":f("sh_ph_start",s))}" />
                    </div>
                    ${k==="droem_ramme"?`
                        <div class="sh-cog-note"${w}>
                            <span>${Lt?s==="en"?'Distance (past tense): Imagine/wish - combine with "ville" or "kunne" in step 2.':'Afstand (datid): Drøm eller ønske - kombinér gerne med "ville" eller "kunne" i trin 2.':s==="en"?"Closeness (present tense): Real plan - combine with a present-tense verb in step 2.":"Nærhed (nutid): Fast plan - kombinér med nutidsverbum i trin 2."}</span>
                            <button type="button" class="sh-hint-link" data-cog-route="sansning_hypotese_datid" style="margin-top:0;">${s==="en"?"See Station 3.6 →":"Se Station 3.6 (Nutid vs. Datid) →"}</button>
                        </div>
                    `:""}
                </div>

                ${A?"":`
                <div class="sh-flow-arrow">↓</div>

                <!-- TRIN 2 -->
                <div class="sh-flow-node active-node" style="${q}">
                    <div class="sh-flow-node-head"${w}>
                        <div style="display:inline-flex; align-items:center; gap:0.35rem;">
                            <span class="sh-step-num">2</span>
                            ${n?`<span class="ord-col-dot" style="background:${W.verb.dot};"></span>`:""}
                            <strong>${ne?f("sh_step2_at",s):oe?f("sh_step2_kan_lide",s):Q?s==="en"?"Two verbs (frame): modal + action":"To verber (handlings-rammen)":f("sh_step2_normal",s)}</strong>
                        </div>
                        ${J?`<span class="sh-v2-tag">${f("sh_v2_active",s)}</span>`:""}
                        ${ne?`<span class="sh-v2-tag">${f("sh_at_active",s)}</span>`:""}
                        ${Q?`<span class="sh-v2-tag">${r.twoVerbInv?s==="en"?"V2 split frame":"V2-spaltet ramme":s==="en"?"Verb 1 + Verb 2":"Verbum 1 + Verbum 2"}</span>`:""}
                        ${oe?`<span class="sh-v2-tag">${f("sh_kan_lide_tag",s)}</span>`:""}
                    </div>
                    ${ne?`
                        <div class="sh-options-wrap" dir="ltr" style="margin-bottom:0.55rem;">
                            <span${w} style="font-size:0.78rem; color:${n?W.noun.text:"#7ec4ce"}; font-weight:700; display:inline-flex; align-items:center; gap:0.3rem;">
                                ${n?`<span class="ord-col-dot" style="background:${W.noun.dot};"></span>`:""}${f("sh_at_subj_lbl",s)}
                            </span>
                            ${u.atSubjects.map(o=>`
                                <button type="button" class="sh-chip ${r.atSubj===o?"petrol-active":""}" data-pick-atsubj="${o}" style="${le(W.noun,r.atSubj===o,n)}">${o}</button>
                            `).join("")}
                        </div>
                        ${ue(s==="en"?"Small word (before verb in at-clause):":"Småord (foran verbet i at-sætning):")}
                        <div class="sh-options-wrap" dir="ltr" style="margin-top:0.55rem;">
                            ${u.atVerbs.map(o=>`
                                <button type="button" class="sh-chip ${r.atVerb===o?"active":""}" data-pick-atverb="${o}" style="${le(W.verb,r.atVerb===o,n)}">${o}</button>
                            `).join("")}
                            <input type="text" class="sh-custom-input" id="sh-inp-atverb" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" value="${u.atVerbs.includes(r.atVerb)?"":ie(r.atVerb)}" placeholder="${ie(f("sh_ph_verb",s))}" />
                        </div>
                    `:Q?`
                        <div class="sh-options-wrap" dir="ltr" style="margin-bottom:0.55rem;">
                            <span${w} style="font-size:0.78rem; color:${n?W.verb.text:"#7ec4ce"}; font-weight:700; display:inline-flex; align-items:center; gap:0.3rem;">
                                ${n?`<span class="ord-col-dot" style="background:${W.verb.dot};"></span>`:""}${s==="en"?"1. verb (place 2):":"1. verbum (Plads 2):"}
                            </span>
                            ${["vil","skal","kan","har","ville","kunne"].map(o=>`
                                <button type="button" class="sh-chip ${r.twoVerb1===o?"active":""}" data-pick-tv1="${o}" style="${le(W.verb,r.twoVerb1===o,n)}">${o}</button>
                            `).join("")}
                        </div>
                        ${r.twoVerbInv?`
                            <div class="sh-options-wrap" dir="ltr" style="margin-bottom:0.55rem;">
                                <span${w} style="font-size:0.78rem; color:${n?W.noun.text:"#7ec4ce"}; font-weight:700; display:inline-flex; align-items:center; gap:0.3rem;">
                                    ${n?`<span class="ord-col-dot" style="background:${W.noun.dot};"></span>`:""}${f("lbl_place3_subj",s)}
                                </span>
                                ${u.invertedSubjects.map(o=>`
                                    <button type="button" class="sh-chip ${r.invSubj===o?"petrol-active":""}" data-pick-invsubj="${o}" style="${le(W.noun,r.invSubj===o,n)}">${o}</button>
                                `).join("")}
                            </div>
                        `:""}
                        ${ue(s==="en"?"Small word (between the two verbs):":"Småord (mellem de to verber):")}
                        <div class="sh-options-wrap" dir="ltr" style="margin-top:0.55rem;">
                            <span${w} style="font-size:0.78rem; color:${n?W.verb.text:"#7ec4ce"}; font-weight:700; display:inline-flex; align-items:center; gap:0.3rem;">
                                ${n?`<span class="ord-col-dot" style="background:${W.verb.dot};"></span>`:""}${s==="en"?"2. verb (action):":"2. verbum (handling):"}
                            </span>
                            ${(u.twoVerb2Options||["møde","finde","lave"]).map(o=>`
                                <button type="button" class="sh-chip ${r.twoVerb2===o?"active":""}" data-pick-tv2="${o}" style="${le(W.verb,r.twoVerb2===o,n)}">${o}</button>
                            `).join("")}
                            <input type="text" class="sh-custom-input" id="sh-inp-tv2" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" value="${(u.twoVerb2Options||[]).includes(r.twoVerb2)?"":ie(r.twoVerb2)}" placeholder="${s==="en"?"2. verb ...":"2. verbum ..."}" />
                        </div>
                    `:oe?`
                        <div class="sh-options-wrap" dir="ltr" style="margin-bottom:0.55rem;">
                            <span${w} style="font-size:0.78rem; color:${n?W.verb.text:"#7ec4ce"}; font-weight:700; display:inline-flex; align-items:center; gap:0.3rem;">
                                ${n?`<span class="ord-col-dot" style="background:${W.verb.dot};"></span>`:""}${f("sh_lbl_modal",s)}
                            </span>
                            ${["kan","kunne"].map(o=>`
                                <button type="button" class="sh-chip ${r.kanModal===o?"active":""}" data-pick-kanmodal="${o}" style="${le(W.verb,r.kanModal===o,n)}">${o}</button>
                            `).join("")}
                        </div>
                        <div class="sh-options-wrap" dir="ltr" style="margin-bottom:0.55rem;">
                            <span${w} style="font-size:0.78rem; color:${n?"#38bdf8":"#7ec4ce"}; font-weight:700; display:inline-flex; align-items:center; gap:0.3rem;">
                                ${n?'<span class="ord-col-dot" style="background:#38bdf8;"></span>':""}${f("sh_lbl_mid_adv",s)}
                            </span>
                            ${["godt","rigtig godt","virkelig godt","ikke","bedst"].map(o=>`
                                <button type="button" class="sh-chip ${r.kanAdv===o?"active":""}" data-pick-kanadv="${o}" style="${le({dot:"#38bdf8",bg:"rgba(56, 189, 248, 0.14)",border:"rgba(56, 189, 248, 0.5)"},r.kanAdv===o,n)}">${o}</button>
                            `).join("")}
                        </div>
                        <div class="sh-options-wrap" dir="ltr">
                            <span${w} style="font-size:0.78rem; color:${n?W.verb.text:"#7ec4ce"}; font-weight:700; display:inline-flex; align-items:center; gap:0.3rem;">
                                ${n?`<span class="ord-col-dot" style="background:${W.verb.dot};"></span>`:""}${f("sh_lbl_infinitive",s)}
                            </span>
                            ${(u.kanLideInfinitives||["lide at spise"]).map(o=>`
                                <button type="button" class="sh-chip ${r.kanInf===o?"active":""}" data-pick-kaninf="${o}" style="${le(W.verb,r.kanInf===o,n)}">${o}</button>
                            `).join("")}
                            <input type="text" class="sh-custom-input" id="sh-inp-kaninf" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" value="${(u.kanLideInfinitives||[]).includes(r.kanInf)?"":ie(r.kanInf)}" placeholder="lide at ..." />
                        </div>
                    `:`
                        <div class="sh-options-wrap" dir="ltr">
                            ${u.verbs.map(o=>`
                                <button type="button" class="sh-chip ${r.verb===o?"active":""}" data-pick-verb="${o}" style="${le(W.verb,r.verb===o,n)}">${o}</button>
                            `).join("")}
                            <input type="text" class="sh-custom-input" id="sh-inp-verb" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" value="${u.verbs.includes(r.verb)?"":ie(r.verb)}" placeholder="${ie(f("sh_ph_verb",s))}" />
                        </div>
                        ${ue(s==="en"?"Small word (after verb):":"Småord (efter verbet):")}
                    `}
                </div>

                <div class="sh-flow-arrow">↓</div>

                <!-- TRIN 3 -->
                <div class="sh-flow-node ${E==="normal"&&r.skipStep3?"":"active-node"}" style="${E==="normal"&&r.skipStep3?"opacity:0.65;":""}">
                    <div class="sh-flow-node-head"${w}>
                        <div><span class="sh-step-num">3</span><strong>${J?f("sh_step3_inv",s):f("sh_step3_normal",s)}</strong></div>
                        ${E==="normal"?`
                            <button type="button" class="sh-chip" id="sh-toggle-skip-step3" aria-pressed="${r.skipStep3?"true":"false"}" style="display:inline-flex; align-items:center; gap:0.35rem; padding:0.26rem 0.65rem; font-size:0.75rem; ${r.skipStep3?"border-color:#ef4444; background:rgba(239,68,68,0.18); color:#fecaca;":""}">
                                ${de}<span>${r.skipStep3?s==="en"?"Step 3 off":"Trin 3 slået fra":s==="en"?"Skip step 3":"Slå trin 3 fra"}</span>
                            </button>
                        `:""}
                    </div>
                    ${E==="normal"&&r.skipStep3?"":`
                        ${J?`
                            <div class="sh-options-wrap" dir="ltr" style="margin-bottom:0.55rem;">
                                <span${w} style="font-size:0.78rem; color:${n?W.noun.text:"#7ec4ce"}; font-weight:700; display:inline-flex; align-items:center; gap:0.3rem;">
                                    ${n?`<span class="ord-col-dot" style="background:${W.noun.dot};"></span>`:""}${f("lbl_place3_subj",s)}
                                </span>
                                ${u.invertedSubjects.map(o=>`
                                    <button type="button" class="sh-chip ${r.invSubj===o?"petrol-active":""}" data-pick-invsubj="${o}" style="${le(W.noun,r.invSubj===o,n)}">${o}</button>
                                `).join("")}
                            </div>
                        `:""}
                        <div class="sh-options-wrap" dir="ltr">
                            ${u.objects.map(o=>{const R=Ot(o);return`<button type="button" class="sh-chip ${r.object===o?"active":""}" data-pick-obj="${o}" style="${le(R,r.object===o,n)}">${o}</button>`}).join("")}
                            <input type="text" class="sh-custom-input" id="sh-inp-obj" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" value="${u.objects.includes(r.object)?"":ie(r.object)}" placeholder="${ie(f("sh_ph_obj",s))}" style="flex:1; min-width:210px;" />
                        </div>
                    `}
                </div>

                <div class="sh-flow-arrow">↓</div>

                <!-- TRIN 4: VALGFRI UDVIDELSE (ÅRSAG/KONTRAST ELLER SOM/DER-UDDYBNING) -->
                <div class="sh-flow-node">
                    <div class="sh-flow-node-head"${w}>
                        <div><span class="sh-step-num">4</span><strong>${f("sh_step4_title",s)}</strong></div>
                        <div style="display:flex; gap:0.35rem; flex-wrap:wrap;">
                            <button type="button" class="sh-chip ${T==="conj"?"petrol-active":""}" data-ext-tab="conj" style="padding:0.26rem 0.62rem; font-size:0.75rem;">
                                ${f("ext_tab_conj",s)}
                            </button>
                            <button type="button" class="sh-chip ${T==="rel"?"petrol-active":""}" data-ext-tab="rel" style="padding:0.26rem 0.62rem; font-size:0.75rem;">
                                ${f("ext_tab_rel",s)}
                            </button>
                        </div>
                    </div>
                    <div class="sh-options-wrap" dir="ltr">
                        ${L.map(o=>`
                            <button type="button" class="sh-chip ${r.ext===o.text?"active":""}" data-pick-ext="${o.text}">${o.text===""?f("ext_none",s):o.label}</button>
                        `).join("")}
                        <input type="text" class="sh-custom-input" id="sh-inp-ext" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" value="${L.some(o=>o.text===r.ext)?"":ie(r.ext)}" placeholder="${ie(f("sh_ph_ext",s))}" style="flex:1; min-width:210px;" />
                    </div>
                </div>
                `}
            </div>

            <!-- LIVE PREVIEW + TILFØJ -->
            <div class="sh-preview-bar">
                <div>
                    <div${w} style="font-size:0.72rem; font-weight:700; text-transform:uppercase; letter-spacing:0.05em; color:#7ec4ce; margin-bottom:0.2rem;">${f("sh_preview_title",s)}</div>
                    <div class="sh-preview-text" id="sh-preview-text" dir="ltr">${M||f("sh_preview_empty",s)}</div>
                </div>
                <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                    <button type="button" class="sh-btn-ghost" id="sh-reset-draft-btn">${f("sh_btn_reset",s)}</button>
                    <button type="button" class="sh-btn-primary" id="sh-add-sentence-btn" ${v?"":"disabled"}>
                        ${Sr}<span>${f("sh_btn_add",s)}</span>
                    </button>
                </div>
            </div>
        `;const Ue=O.querySelector("[data-toggle-color-codes]");Ue&&(Ue.onclick=()=>{n=!n,Rt(n),y()});const We=O.querySelector("#sh-topic-select");We&&(We.onchange=o=>{I=o.target.value,C(I),y()}),O.querySelectorAll("[data-start-cat]").forEach(o=>{o.onclick=()=>{k=o.dataset.startCat,r.start=u.starts[k].options[0],u.starts[k]?.mode==="two_verbs"&&(r.twoVerbInv=j(r.start)),y()}}),O.querySelectorAll("[data-cog-route]").forEach(o=>{o.onclick=()=>{const R=o.dataset.cogRoute;R&&typeof D=="function"&&D(R)}}),O.querySelectorAll("[data-ext-tab]").forEach(o=>{o.onclick=()=>{T=o.dataset.extTab,y()}}),O.querySelectorAll("[data-pick-start]").forEach(o=>{o.onclick=()=>{r.start=o.dataset.pickStart,E==="two_verbs"&&(r.twoVerbInv=j(r.start)),k==="droem_ramme"&&(/\b(havde|var|fik|hjalp)\b/i.test(r.start)&&u.verbs.includes("ville")?r.verb="ville":!/\b(havde|var|fik|hjalp)\b/i.test(r.start)&&(r.verb==="ville"||r.verb==="kunne")&&(r.verb=u.verbs[0])),y()}}),O.querySelectorAll("[data-pick-verb]").forEach(o=>{o.onclick=()=>{r.verb=o.dataset.pickVerb,y()}}),O.querySelectorAll("[data-pick-midadv]").forEach(o=>{o.onclick=()=>{r.midAdv=o.dataset.pickMidadv,y()}}),O.querySelectorAll("[data-pick-tv1]").forEach(o=>{o.onclick=()=>{r.twoVerb1=o.dataset.pickTv1,y()}}),O.querySelectorAll("[data-pick-tv2]").forEach(o=>{o.onclick=()=>{r.twoVerb2=o.dataset.pickTv2,y()}}),O.querySelectorAll("[data-pick-atsubj]").forEach(o=>{o.onclick=()=>{r.atSubj=o.dataset.pickAtsubj,y()}}),O.querySelectorAll("[data-pick-atverb]").forEach(o=>{o.onclick=()=>{r.atVerb=o.dataset.pickAtverb,y()}}),O.querySelectorAll("[data-pick-kanmodal]").forEach(o=>{o.onclick=()=>{r.kanModal=o.dataset.pickKanmodal,y()}}),O.querySelectorAll("[data-pick-kanadv]").forEach(o=>{o.onclick=()=>{r.kanAdv=o.dataset.pickKanadv,y()}}),O.querySelectorAll("[data-pick-kaninf]").forEach(o=>{o.onclick=()=>{r.kanInf=o.dataset.pickKaninf,y()}}),O.querySelectorAll("[data-pick-invsubj]").forEach(o=>{o.onclick=()=>{r.invSubj=o.dataset.pickInvsubj,y()}}),O.querySelectorAll("[data-pick-obj]").forEach(o=>{o.onclick=()=>{r.object=o.dataset.pickObj,y()}}),O.querySelectorAll("[data-pick-ext]").forEach(o=>{o.onclick=()=>{r.ext=o.dataset.pickExt,y()}});const $e=()=>{const o=O.querySelector("#sh-preview-text"),R=O.querySelector("#sh-add-sentence-btn"),se=P(),Ce=it({mode:E,startCategory:k,draft:r,enabled:n});o&&(o.innerHTML=Ce||f("sh_preview_empty",s)),R&&(R.disabled=!se)},Ye=O.querySelector("#sh-toggle-skip-step3");Ye&&(Ye.onclick=()=>{r.skipStep3=!r.skipStep3,y()}),O.querySelector("#sh-inp-start").oninput=o=>{r.start=o.target.value,E==="two_verbs"&&(r.twoVerbInv=j(r.start)),$e()};const Xe=O.querySelector("#sh-inp-verb");Xe&&(Xe.oninput=o=>{r.verb=o.target.value,$e()});const Qe=O.querySelector("#sh-inp-atverb");Qe&&(Qe.oninput=o=>{r.atVerb=o.target.value,$e()});const Ze=O.querySelector("#sh-inp-tv2");Ze&&(Ze.oninput=o=>{r.twoVerb2=o.target.value,$e()});const et=O.querySelector("#sh-inp-kaninf");et&&(et.oninput=o=>{r.kanInf=o.target.value,$e()});const tt=O.querySelector("#sh-inp-obj");tt&&(tt.oninput=o=>{r.object=o.target.value,$e()});const rt=O.querySelector("#sh-inp-ext");rt&&(rt.oninput=o=>{r.ext=o.target.value,$e()}),O.querySelector("#sh-reset-draft-btn").onclick=()=>{C(I),y()},O.querySelector("#sh-add-sentence-btn").onclick=()=>{const o=P();if(!o)return;x.push(o),e();let R=k;k==="hilsen"?R="person":k==="person"&&x.filter(se=>se!=="__BR__").length===1&&(R="sammenhaeng"),C(I,R),y()},S.appendChild(O)}function B(s,w){const u=(X||"").trim()||h(x);if(u){const Q=document.createElement("div");Q.className="sh-card",Q.style.borderColor="rgba(76, 155, 166, 0.5)",Q.innerHTML=`
                <div class="sh-card-head">
                    <h2 class="sh-card-title"${w}>${Ge}<span>${f("prompt_draft_label",s)}</span></h2>
                    <button type="button" class="sh-btn-primary" id="sh-copy-user-text-btn">${we}<span>${f("btn_copy_my_text",s)}</span></button>
                </div>
                <div class="sh-doc-surface" dir="ltr" style="min-height:auto; white-space:pre-wrap;">${ie(u)}</div>
            `;const oe=Q.querySelector("#sh-copy-user-text-btn");oe.onclick=()=>Pe(u,oe,`${we}<span>${f("btn_copy_my_text",s)}</span>`),S.appendChild(Q)}const E=document.createElement("div");E.className="sh-card",E.innerHTML=`
            <div class="sh-card-head">
                <h2 class="sh-card-title"${w}>${f("subtab_prompt",s)}</h2>
            </div>
            <p${w} style="margin:0 0 0.85rem; font-size:0.88rem; color:#cbd5e1; line-height:1.6;">
                ${ie(f("prompt_step1",s))}<br/>
                ${ie(f("prompt_step2",s))}
            </p>
            <div style="display:flex; flex-wrap:wrap; gap:0.6rem; margin-top:0.8rem;">
                <button type="button" id="copy-skrive-prompt-btn" class="sh-btn-primary">${we}<span>${f("btn_copy_prompt",s)}</span></button>
                <a href="https://gemini.google.com/app" target="_blank" rel="noopener noreferrer" class="sh-btn-ghost">${f("btn_open_gemini",s)}</a>
                <a href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer" class="sh-btn-ghost">${f("btn_open_chatgpt",s)}</a>
                <a href="https://claude.ai/" target="_blank" rel="noopener noreferrer" class="sh-btn-ghost">${f("btn_open_claude",s)}</a>
            </div>
        `;const A=E.querySelector("#copy-skrive-prompt-btn");A.onclick=()=>Pe(Je,A,`${we}<span>${f("btn_copy_prompt",s)}</span>`),S.appendChild(E);const J=document.createElement("div");J.className="sh-card",J.innerHTML=`
            <div class="sh-card-head">
                <span${w} style="font-size:0.84rem; font-weight:700; color:#94a3b8;">${f("subtab_prompt",s)}</span>
                <button type="button" class="sh-btn-ghost" id="sh-mini-copy-prompt-btn">${we}<span>${f("btn_copy_prompt",s)}</span></button>
            </div>
            <pre class="sh-prompt-pre" dir="ltr"></pre>
        `,J.querySelector(".sh-prompt-pre").textContent=Je;const ne=J.querySelector("#sh-mini-copy-prompt-btn");ne.onclick=()=>Pe(Je,ne,`${we}<span>${f("btn_copy_prompt",s)}</span>`),S.appendChild(J)}y(),_.appendChild(S)}export{Je as SKRIVEHJAELP_SYSTEM_PROMPT,Ar as injectSkrivehjaelpStyles,Ir as renderSkrivehjaelpView};
