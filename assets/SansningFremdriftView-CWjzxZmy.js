import{b as L}from"./index-e03Q-tNX.js";import"./translations-bundle-YTSO-kTR.js";function H(n,t=.92){if(!window.speechSynthesis)return;window.speechSynthesis.cancel();const g=new SpeechSynthesisUtterance(n);g.lang="da-DK",g.rate=t;const y=window.speechSynthesis.getVoices().find(a=>a.lang&&a.lang.toLowerCase().startsWith("da"));y&&(g.voice=y),window.speechSynthesis.speak(g)}const k=[{id:"og_by",side:"left",x:37,y:48,badge:"Fremad • Jævn sideordning",word:"og (grøn bølge)",title:"Og - grønt lys og jævn fremadskriden",sentence:"Lyset var grønt på boulevarden, og cyklisterne trillede roligt videre.",translation:{en:"and (smooth forward addition)",de:"und",es:"y",ar:"و (استمرار متدفق دون انقطاع)"},mechDesc:"Som en grøn trafikbølge: sætning A og sætning B ruller i samme retning uden at ændre ordstilling eller tryk.",contrastDesc:'Ingen inversion efter "og": "og cyklisterne [subjekt] trillede [verbum]" bevarer rolig lige-frem ordstilling.',aha:'"Og" sidder på plads 0 mellem to hele sætninger. Husk at sætte subjektet lige efter "og", medmindre det er præcis samme person som før!'},{id:"og_natur",side:"left",x:54,y:67,badge:"Fremad • Vandring i natur",word:"og (vandresti)",title:"Og - skridt for skridt ad samme sti",sentence:"Solen skinnede langs bækken, og vi gik en lang tur i skoven.",translation:{en:"and (side by side along the trail)",de:"und",es:"y",ar:"و (خطوة تلو الأخرى في نفس الاتجاه)"},mechDesc:"To ligeværdige billeder lægges efter hinanden: først solskinnet, så vandreturen.",contrastDesc:'Hvis solskinnet var selve ÅRSAGEN til turen, ville man i stedet skubbe kraften frem med "så" eller "derfor".',aha:'Brug "og", når du bare lægger næste naturlige scene på stien til.'},{id:"derfor_bus",side:"left",x:83,y:55,badge:"Trykbølge fremad • Årsag → følge",word:"derfor",title:"Derfor - trykbølgen der skubber næste handling frem",sentence:"Bybussen punkterede på broen. Derfor kom Jonas ti minutter for sent.",translation:{en:"therefore / that is why (pushes into result + V2)",de:"deshalb / darum",es:"por eso / por lo tanto",ar:"لذلك (يدفع النتيجة للأمام مع قلب الفعل والفاعل)"},mechDesc:"Årsagen rammer først (punkteringen), og energien skyder næste sætning frem i konsekvensen.",contrastDesc:'Vigtigt skifte: "Derfor" er et adverbium (ikke bare et passivt bindeord), så verbet SKAL stå lige efter: "Derfor kom Jonas..."',aha:'Lægge-mærke-regel: "Derfor + verbum + subjekt"! Man siger aldrig *"Derfor Jonas kom for sent".'},{id:"saa_kryds",side:"left",x:91,y:71,badge:"Fremad • Blød konsekvens",word:"så",title:"Så - let skridt ind i resultatet (uden inversion)",sentence:"Trafikken holdt stille ved overgangen, så hun gik rask over vejen.",translation:{en:"so (result without inversion)",de:"so dass / also",es:"así que / entonces",ar:"لذا / فـ (نتيجة طبيعية بدون قلب)"},mechDesc:'Ligesom "derfor" peger "så" frem mod følgen - men med meget blødere hverdagsflow.',contrastDesc:'Kæmpe forskel på "så" og "derfor": Efter bindeordet "så" står subjektet FØRST ("... så hun gik"), aldrig omvendt!',aha:'Sammenlign: "Bussen punkterede, SÅ jeg gik." (ingen inversion) vs. "Bussen punkterede. DERFOR gik jeg." (inversion!).'},{id:"fordi_spejl",side:"right",x:27,y:19,badge:"Bakspejlet • Årsag (ledsætning)",word:"fordi (bakspejlet)",title:"Fordi - kig i bakspejlet efter hvorfor",sentence:"Bilisten kigger i bakspejlet, fordi han vil forstå køen bag sig.",translation:{en:"because (looking back at the cause)",de:"weil",es:"porque",ar:"لأن (النظر في المرآة الخلفية لمعرفة السبب)"},mechDesc:'Hvor "derfor" skubber fremad (Årsag → Følge), ser "fordi" bagud (Følge ← Årsag).',contrastDesc:'Fordi åbner en ledsætning: eventuelle småord som "ikke", "altid" eller "aldrig" hopper FØR verbet!',aha:'Husk ledsætnings-reglen: "Vi kørte langsomt, fordi bussen IKKE holdt ind til siden."'},{id:"fordi_bus",side:"right",x:40,y:56,badge:"Bakspejlet • Trafik-årsag",word:"fordi (punkteret dæk)",title:"Fordi - forklaringen bag forsinkelsen",sentence:"Vi måtte gå resten af ruten, fordi linje 42 punkterede ved kantstenen.",translation:{en:"because (subordinate clause cause)",de:"weil der Bus eine Panne hatte",es:"porque el autobús pinchó",ar:"لأن الحافلة تعطلت"},mechDesc:"Vi starter med resultatet (vi måtte gå) og peger bagefter tilbage på årsagen bag os.",contrastDesc:'"Fordi" kan også starte hele sætningen, hvis du spænder bakspejlet forrest: "Fordi bussen punkterede, måtte vi gå."',aha:'Start-regel: Når du sætter "Fordi..." forrest, bliver hele fordi-sætningen til Plads 1 - og så kommer hovedsætningens verbum lige efter kommaet!'},{id:"for_sti",side:"right",x:61,y:75,badge:"Bakspejlet • Hverdagstale (helsætning)",word:"for (mudret sti)",title:"For - let forklaring bagefter i tale",sentence:"Vandreren tog gummistøvler på, for stien i skoven var helt mudret.",translation:{en:"for / because (coordinating explanation)",de:"denn",es:"pues / ya que",ar:"فإن / لأن (جملة رئيسية تشرح السبب)"},mechDesc:'Også et blik bagud, men "for" forbinder to ligeværdige helsætninger i stedet for en ledsætning.',contrastDesc:'To forskelle fra "fordi": 1) "For" kan ALDRIG stå først i en sætning. 2) "Ikke" bliver stående EFTER verbet ("for han så ikke pytterne").',aha:'Prøv spørgsmålstesten: Svarer du på "Hvorfor?" - sig altid "Fordi...", aldrig *"For..."!'},{id:"for_baenk",side:"right",x:85,y:58,badge:"Bakspejlet • Pause efter årsag",word:"fordi / for",title:"Fordi vs. for - mærk forskellen på farten",sentence:"Han hviler benene på bænken, for han har gået langt, fordi bussen ikke kørte.",translation:{en:"for (main clause) vs. because (subordinate clause)",de:"denn vs. weil",es:"pues vs. porque",ar:"الفرق بين جملة السبب الرئيسية والثانوية"},mechDesc:'Begge peger bagud i tid/årsag, men "for" føles som en ekstra kommentar undervejs, mens "fordi" låser svaret stramt fast.',contrastDesc:'I "for" -> ikke EFTER verbet. I "fordi" -> ikke FØR verbet.',aha:"Det er den sikreste genvej til at skelne dem på skrift og i tale!"}],j=[{id:"bus",label:"Bybussen punkterede",causePos:"bussen punkterede i myldretiden",causeNeg:"bussen ikke kørte videre",effectPos:"vi gik gennem byen til fods",effectNeg:"vi ikke nåede mødet klokken ni"},{id:"skov",label:"Mudret skovsti",causePos:"regnen gjorde stien helt glat",causeNeg:"stien ikke var tørret efter regnen",effectPos:"vandrerne gik forsigtigt langs bækken",effectNeg:"de ikke løb ned ad bakken"},{id:"lys",label:"Grøn bølge på cykelstien",causePos:"alle lyskryds viste grønt i træk",causeNeg:"trafikken ikke bremsede cyklisterne",effectPos:"hun fløj ubesværet hele vejen til havnen",effectNeg:"hun ikke behøvede at sætte foden på jorden"}],D=[{id:"og",label:"og",ruleBadge:"Normal ordstilling · ikke efter verbet",build:(n,t)=>n.id==="bus"?t?"Bussen kørte ikke videre, og vi nåede ikke mødet.":"Bussen punkterede i myldretiden, og vi gik gennem byen til fods.":n.id==="skov"?t?"Stien var ikke tørret efter regnen, og de løb ikke ned ad bakken.":"Regnen gjorde stien helt glat, og vandrerne gik forsigtigt langs bækken.":t?"Trafikken bremsede ikke cyklisterne, og hun behøvede ikke sætte foden på jorden.":"Alle lyskryds viste grønt i træk, og hun cyklede let hele vejen til havnen.",explain:"To ting på samme linje. Subjektet står lige efter »og«, og »ikke« står efter verbet."},{id:"saa",label:"så →",ruleBadge:"Resultat · ingen inversion · ikke efter verbet",build:(n,t)=>n.id==="bus"?t?"Bussen kørte ikke videre, så vi nåede ikke mødet.":"Bussen punkterede i myldretiden, så vi gik gennem byen til fods.":n.id==="skov"?t?"Stien var ikke tørret efter regnen, så de løb ikke ned ad bakken.":"Regnen gjorde stien helt glat, så vandrerne gik forsigtigt langs bækken.":t?"Trafikken bremsede ikke cyklisterne, så hun behøvede ikke sætte foden på jorden.":"Alle lyskryds viste grønt i træk, så hun cyklede let hele vejen til havnen.",explain:"Grunden først, resultatet bagefter. Efter »så« står subjektet først (ikke inversion)."},{id:"derfor",label:"derfor →",ruleBadge:"Resultat · verbet kommer før subjektet (V2)",build:(n,t)=>n.id==="bus"?t?"Bussen kørte ikke videre. Derfor nåede vi ikke mødet.":"Bussen punkterede i myldretiden. Derfor gik vi gennem byen til fods.":n.id==="skov"?t?"Stien var ikke tørret efter regnen. Derfor løb de ikke ned ad bakken.":"Regnen gjorde stien helt glat. Derfor gik vandrerne forsigtigt langs bækken.":t?"Trafikken bremsede ikke cyklisterne. Derfor behøvede hun ikke sætte foden på jorden.":"Alle lyskryds viste grønt i træk. Derfor cyklede hun let hele vejen til havnen.",explain:"Efter »Derfor« står verbet altid først: Derfor + verbum + subjekt (Derfor gik vi)."},{id:"fordi",label:"← fordi",ruleBadge:"Grunden bagefter · ikke står FØR verbet",build:(n,t)=>n.id==="bus"?t?"Vi nåede ikke mødet, fordi bussen ikke kørte videre.":"Vi gik gennem byen til fods, fordi bussen punkterede i myldretiden.":n.id==="skov"?t?"De løb ikke ned ad bakken, fordi stien ikke var tørret efter regnen.":"Vandrerne gik forsigtigt langs bækken, fordi regnen gjorde stien helt glat.":t?"Hun behøvede ikke sætte foden på jorden, fordi trafikken ikke bremsede cyklisterne.":"Hun cyklede let hele vejen til havnen, fordi alle lyskryds viste grønt i træk.",explain:"Handlingen først, grunden bagefter. Efter »fordi« hopper »ikke« ind FØR verbet (fordi bussen ikke kørte)."},{id:"for",label:"← for",ruleBadge:"Grunden bagefter · ikke står EFTER verbet",build:(n,t)=>n.id==="bus"?t?"Vi nåede ikke mødet, for bussen kørte ikke videre.":"Vi gik gennem byen til fods, for bussen punkterede i myldretiden.":n.id==="skov"?t?"De løb ikke ned ad bakken, for stien var ikke tørret efter regnen.":"Vandrerne gik forsigtigt langs bækken, for regnen gjorde stien helt glat.":t?"Hun behøvede ikke sætte foden på jorden, for trafikken bremsede ikke cyklisterne.":"Hun cyklede let hele vejen til havnen, for alle lyskryds viste grønt i træk.",explain:"Samme betydning som »fordi«, men »for« kan ikke stå først - og »ikke« bliver EFTER verbet (bussen kørte ikke)."}],p=[{prompt:"Vælg det ord, der bare lægger næste ting til:",sentencePrefix:"Fuglene sang i træerne,",sentenceSuffix:"vi spiste vores madpakke ved bækken.",options:["og","derfor","fordi","for"],correct:"og",explanation:"»og« binder to ting sammen på samme linje."},{prompt:"Grunden står først, og verbet »måtte« står lige efter hullet. Hvilket ord passer?",sentencePrefix:"Cykelstien var spærret.",sentenceSuffix:"måtte vi køre en omvej gennem parken.",options:["Derfor","Fordi","For","Og"],correct:"Derfor",explanation:"Grunden står først → »Derfor« peger frem mod resultatet og sætter verbet (måtte) før »vi«."},{prompt:"En ven spørger: »Hvorfor har du mudder på støvlerne?« Hvordan starter dit svar?",sentencePrefix:"",sentenceSuffix:"stien gennem skoven var helt våd!",options:["Fordi","For","Derfor","Så"],correct:"Fordi",explanation:"Man svarer altid på »Hvorfor?« med »Fordi …« - aldrig med »For …«."},{prompt:"Grunden står først, og subjektet »hun« står før verbet. Hvilken fortsættelse passer?",sentencePrefix:"Bussen holdt i kø på broen,",sentenceSuffix:"af bussen og gik langs vandet.",options:["så hun steg","derfor hun steg","fordi hun steg","for hun steg"],correct:"så hun steg",explanation:"Efter »så« kommer subjektet først (så hun steg). Efter »derfor« skal verbet stå først (derfor steg hun)."},{prompt:"Find sætningen med rigtig ordstilling efter punktum:",sentencePrefix:"Broen var lukket for biler.",sentenceSuffix:"",options:["Derfor valgte mange cyklen i dag.","Derfor mange valgte cyklen i dag.","Derfor cyklen valgte mange i dag.","Derfor ikke mange valgte cyklen i dag."],correct:"Derfor valgte mange cyklen i dag.",explanation:"Efter »Derfor« står verbet (valgte) altid før subjektet (mange)."},{prompt:"Hvor står »ikke« i en ledsætning med grunden bagefter?",sentencePrefix:"Vi gik tilbage til bilen,",sentenceSuffix:"den dag.",options:["fordi solen ikke skinnede","fordi solen skinnede ikke","for solen ikke skinnede","derfor solen ikke skinnede"],correct:"fordi solen ikke skinnede",explanation:"Efter »fordi« står »ikke« altid FØR verbet: fordi solen ikke skinnede."},{prompt:"Sammenlign »for« og »fordi« med nægtelse. Hvilken sætning er rigtig?",sentencePrefix:"Vi blev indenfor,",sentenceSuffix:"til at bade.",options:["for vandet var ikke varmt nok","for vandet ikke var varmt nok","derfor vandet var ikke varmt nok","fordi vandet var ikke varmt nok"],correct:"for vandet var ikke varmt nok",explanation:"Efter »for« er det en helsætning, så »ikke« bliver EFTER verbet (vandet var ikke)."},{prompt:"Hele bisætningen står forrest (plads 1). Hvad skal komme lige efter kommaet?",sentencePrefix:"Fordi toget var forsinket,",sentenceSuffix:"hele vejen til skolen.",options:["løb Maya","Maya løb","så løb Maya","fordi Maya løb"],correct:"løb Maya",explanation:"Hele »Fordi toget var forsinket« er plads 1 - derfor står verbet (løb) på plads 2 lige efter kommaet."},{prompt:"Hvilket par viser rigtig brug af både »derfor« og »fordi«?",sentencePrefix:"Vælg det rigtige par:",sentenceSuffix:"",options:["Det regner, derfor tager jeg jakke på. / Jeg tager jakke på, fordi det regner.","Det regner, fordi tager jeg jakke på. / Jeg tager jakke på, derfor det regner.","Det regner, derfor jeg tager jakke på. / Jeg tager jakke på, fordi regner det.","Det regner, for tager jeg jakke på. / Jeg tager jakke på, så det regner."],correct:"Det regner, derfor tager jeg jakke på. / Jeg tager jakke på, fordi det regner.",explanation:"Grund → derfor + verbum. Handling ← fordi + subjekt."}];function J(n,t,g={}){n.innerHTML="";const A=g.from==="flade4"?"sansning_flade4":"grammatik_sansning",y=g.from==="flade4"?"← Tilbage til Hovedflade 5":"← Tilbage til oversigt";let a="lab",f=!1,x=!1,u=k[0].id,$=j[0].id,S=D[0].id,m=!1,b=0,w=0,d=!1,c=null;const z='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:0.3rem;" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',F=document.createElement("div");F.className="sansning-station-view";const P=document.createElement("style");P.textContent=`
        .sansning-station-view {
            min-height: 100vh;
            background: radial-gradient(circle at top center, #5C0812 0%, #3E050B 55%, #240206 100%);
            color: #FFF5F5;
            padding: 1.5rem 1.25rem 4rem;
            font-family: 'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif;
        }
        .ss-inner { max-width: 1120px; margin: 0 auto; }
        .ss-top-bar { display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.75rem; margin-bottom:1.5rem; }
        .ss-back-btn {
            background: rgba(255,255,255,0.08); border: 1px solid rgba(255,190,198,0.28);
            color: #FFE4E6; padding: 0.5rem 1rem; border-radius: 999px; font-size: 0.88rem; font-weight: 700; cursor: pointer;
        }
        .ss-back-btn:hover { background: rgba(255,255,255,0.16); transform: translateX(-2px); }
        .ss-station-badge {
            background: rgba(56,189,248,0.16); border: 1px solid rgba(56,189,248,0.4);
            color: #BAE6FD; padding: 0.42rem 0.95rem; border-radius: 999px; font-size: 0.82rem; font-weight: 800;
        }
        .ss-hero { text-align: center; margin-bottom: 1.75rem; }
        .ss-hero h1 { margin: 0 0 0.5rem; font-size: clamp(1.75rem, 4vw, 2.5rem); font-weight: 900; color: #FFF; }
        .ss-hero p { margin: 0 auto; max-width: 720px; color: #FBD5D9; font-size: 1rem; line-height: 1.55; }
        .ss-tabs-nav { display: flex; justify-content: center; flex-wrap: wrap; gap: 0.6rem; margin-bottom: 1.75rem; }
        .ss-tab-btn {
            background: rgba(255,255,255,0.07); border: 1px solid rgba(255,190,198,0.2);
            color: #FBD5D9; padding: 0.65rem 1.2rem; border-radius: 12px; font-size: 0.92rem; font-weight: 800; cursor: pointer;
        }
        .ss-tab-btn.active { background: #FF4D5E; border-color: #FF8A95; color: #FFF; box-shadow: 0 8px 20px rgba(255,77,94,0.3); }
        .contrast-canvas-card {
            background: rgba(34, 4, 8, 0.72); border: 1px solid rgba(255,190,198,0.2);
            border-radius: 22px; padding: 1.25rem; margin-bottom: 1.25rem;
        }
        .contrast-control-bar { display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; margin-bottom:1rem; }
        .contrast-hint { font-size: 0.9rem; color: #FBD5D9; font-weight: 600; }
        .pure-toggle-btn {
            background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.25);
            color: #FFF; padding: 0.45rem 0.95rem; border-radius: 999px; font-size: 0.84rem; font-weight: 700; cursor: pointer;
        }
        .pure-toggle-btn.active { background: rgba(56,189,248,0.25); border-color: #38bdf8; color: #BAE6FD; }
        .contrast-split-stage { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; }
        @media (max-width: 820px) { .contrast-split-stage { grid-template-columns: 1fr; } }
        .stage-half { border-radius: 16px; overflow: hidden; border: 1px solid rgba(255,255,255,0.14); background: #1A0306; }
        .stage-half-header { padding: 0.65rem 1rem; font-size: 0.88rem; font-weight: 800; display:flex; justify-content:space-between; }
        .stage-half-header.cool { background: rgba(56,189,248,0.18); color: #BAE6FD; border-bottom: 1px solid rgba(56,189,248,0.3); }
        .stage-half-header.warm { background: rgba(251,146,60,0.18); color: #FED7AA; border-bottom: 1px solid rgba(251,146,60,0.3); }
        .stage-img-wrap { position: relative; aspect-ratio: 4 / 3; width: 100%; overflow: hidden; }
        .stage-img-wrap img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .ss-hotspot {
            position: absolute; transform: translate(-50%, -50%); background: rgba(34,4,8,0.9); color: #FFF;
            border: 2px solid #FFF; border-radius: 999px; padding: 0.32rem 0.72rem; font-size: 0.78rem;
            font-weight: 800; cursor: pointer; white-space: nowrap; box-shadow: 0 6px 16px rgba(0,0,0,0.45);
        }
        .ss-hotspot.cool { border-color: #38bdf8; }
        .ss-hotspot.warm { border-color: #fb923c; }
        .ss-hotspot.selected, .ss-hotspot:hover { transform: translate(-50%, -50%) scale(1.1); background: #FF4D5E; border-color: #FFF; z-index: 4; }
        .ss-hotspots-strip { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 1rem; }
        .ss-strip-btn {
            background: rgba(255,255,255,0.08); border: 1px solid rgba(255,190,198,0.22);
            color: #FFE4E6; padding: 0.42rem 0.85rem; border-radius: 999px; font-size: 0.83rem; font-weight: 700; cursor: pointer;
        }
        .ss-strip-btn.selected { background: #FF4D5E; border-color: #FF8A95; color: #FFF; }
        .ss-detail-card {
            background: rgba(255,255,255,0.06); border: 1px solid rgba(255,190,198,0.22);
            border-radius: 20px; padding: 1.5rem; margin-bottom: 1.5rem;
        }
        .ss-detail-top { display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.75rem; margin-bottom:0.75rem; }
        .ss-detail-badge {
            font-size: 0.78rem; font-weight: 800; padding: 0.3rem 0.75rem; border-radius: 999px;
            background: rgba(56,189,248,0.18); color: #BAE6FD; border: 1px solid rgba(56,189,248,0.35);
        }
        .ss-detail-badge.warm { background: rgba(251,146,60,0.18); color: #FED7AA; border-color: rgba(251,146,60,0.35); }
        .ss-tts-btn {
            background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.28);
            color: #FFF; padding: 0.42rem 0.9rem; border-radius: 999px; font-size: 0.84rem; font-weight: 700; cursor: pointer;
        }
        .ss-detail-sentence {
            font-size: 1.15rem; font-weight: 700; color: #FFF; background: rgba(0,0,0,0.24);
            padding: 0.9rem 1.1rem; border-radius: 12px; margin: 0.75rem 0 1rem; border-left: 4px solid #38bdf8;
        }
        .ss-detail-sentence.warm { border-left-color: #fb923c; }
        .ss-congruence-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; margin-bottom: 1rem; }
        @media (max-width: 720px) { .ss-congruence-grid { grid-template-columns: 1fr; } }
        .ss-contrast-box { border-radius: 14px; padding: 1rem; font-size: 0.92rem; line-height: 1.5; }
        .ss-contrast-box.naerhed { background: rgba(56,189,248,0.1); border: 1px solid rgba(56,189,248,0.28); }
        .ss-contrast-box.afstand { background: rgba(251,146,60,0.1); border: 1px solid rgba(251,146,60,0.28); }
        .ss-contrast-box strong { display:block; margin-bottom:0.35rem; font-size:0.85rem; text-transform:uppercase; letter-spacing:0.04em; }
        .ss-insp-aha {
            background: rgba(255,77,94,0.14); border: 1px solid rgba(255,138,149,0.35);
            border-radius: 14px; padding: 0.95rem 1.1rem; color: #FFE4E6; font-size: 0.93rem; line-height: 1.5; margin-bottom: 0.9rem;
        }
        .ss-insp-languages { display: flex; flex-wrap: wrap; gap: 0.5rem; }
        .ss-lang-pill {
            background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.14);
            border-radius: 8px; padding: 0.35rem 0.7rem; font-size: 0.82rem; color: #FBD5D9;
        }
        /* Lab */
        .flow-lab-card {
            background: rgba(34, 4, 8, 0.76); border: 1px solid rgba(255,190,198,0.24);
            border-radius: 22px; padding: 1.6rem;
        }
        .flow-chip-row { display:flex; flex-wrap:wrap; gap:0.55rem; margin-bottom:1rem; }
        .flow-chip {
            background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.2);
            color: #FFE4E6; padding: 0.45rem 0.95rem; border-radius: 999px; font-size: 0.86rem; font-weight: 700; cursor: pointer;
        }
        .flow-chip.active { background: #38bdf8; border-color: #7dd3fc; color: #082f49; }
        .flow-hinge-btn {
            background: rgba(255,255,255,0.08); border: 1px solid rgba(255,190,198,0.25);
            color: #FFF; padding: 0.65rem 1rem; border-radius: 12px; font-size: 0.9rem; font-weight: 800; cursor: pointer;
        }
        .flow-hinge-btn.active { background: #FF4D5E; border-color: #FF8A95; }
        .flow-result-box {
            background: rgba(0,0,0,0.34); border: 1px solid rgba(255,255,255,0.16);
            border-radius: 16px; padding: 1.3rem; margin-top: 0.75rem;
        }
        .flow-sentence { font-size: 1.25rem; font-weight: 800; color: #FFF; margin: 0.65rem 0; line-height: 1.45; }
        /* Quiz */
        .ss-quiz-card {
            background: rgba(34, 4, 8, 0.78); border: 1px solid rgba(255,190,198,0.24);
            border-radius: 22px; padding: 1.75rem; max-width: 780px; margin: 0 auto;
        }
        .ss-quiz-progress { display:flex; justify-content:space-between; font-size:0.85rem; font-weight:700; color:#FBD5D9; margin-bottom:1rem; }
        .ss-quiz-prompt { font-size: 1.05rem; color: #FFE4E6; margin-bottom: 0.85rem; line-height: 1.5; }
        .ss-quiz-target { font-size: 1.2rem; font-weight: 800; background: rgba(0,0,0,0.3); padding: 0.95rem 1.1rem; border-radius: 12px; margin-bottom: 1.1rem; color: #FFF; }
        .ss-quiz-options { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.75rem; }
        @media (max-width: 600px) { .ss-quiz-options { grid-template-columns: 1fr; } }
        .ss-quiz-opt-btn {
            background: rgba(255,255,255,0.08); border: 1px solid rgba(255,190,198,0.25); color: #FFF;
            padding: 0.85rem 1rem; border-radius: 12px; font-size: 0.98rem; font-weight: 700; cursor: pointer; text-align: left;
        }
        .ss-quiz-opt-btn.correct { background: rgba(34,197,94,0.25); border-color: #4ade80; color: #dcfce7; }
        .ss-quiz-opt-btn.wrong { background: rgba(239,68,68,0.28); border-color: #f87171; color: #fee2e2; }
        .ss-quiz-feedback {
            margin-top: 1.1rem; padding: 1rem 1.1rem; border-radius: 12px;
            background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.18); font-size: 0.94rem; line-height: 1.5;
        }
        .ss-quiz-next-btn {
            margin-top: 1rem; background: #FF4D5E; border: none; color: #FFF;
            padding: 0.72rem 1.35rem; border-radius: 10px; font-size: 0.92rem; font-weight: 800; cursor: pointer;
        }
    `,F.appendChild(P);const s=document.createElement("div");s.className="ss-inner",F.appendChild(s),n.appendChild(F);function i(){const l=k.find(e=>e.id===u)||k[0],N=j.find(e=>e.id===$)||j[0],v=D.find(e=>e.id===S)||D[0];let h="";if(a==="vrimmel"){const e=k.filter(r=>r.side==="left"),o=k.filter(r=>r.side==="right");h=`
                <div class="contrast-canvas-card">
                    <div class="contrast-control-bar">
                        <span class="contrast-hint">Klik på et ord i billederne for at se forskellen.</span>
                        <button type="button" class="pure-toggle-btn ${f?"active":""}" id="btn-pure-mode">
                            ${f?"Vis ord":"Skjul ord"}
                        </button>
                    </div>
                    <div class="contrast-split-stage">
                        <div class="stage-half">
                            <div class="stage-half-header cool">
                                <span>Fremad →</span>
                                <span>og · derfor · så</span>
                            </div>
                            <div class="stage-img-wrap">
                                <img src="${L}assets/sansning_fremdrift_venstre.jpg" alt="Grøn bølge på cykelsti, vandrere langs bækken og gul bybus" />
                                ${f?"":e.map(r=>`
                                    <button type="button" class="ss-hotspot cool ${r.id===u?"selected":""}"
                                        style="left:${r.x}%; top:${r.y}%;" data-hotspot="${r.id}">
                                        ${r.word}
                                    </button>
                                `).join("")}
                            </div>
                        </div>
                        <div class="stage-half">
                            <div class="stage-half-header warm">
                                <span>← Tilbage til grunden</span>
                                <span>fordi · for</span>
                            </div>
                            <div class="stage-img-wrap">
                                <img src="${L}assets/sansning_fremdrift_hoejre.jpg" alt="Bilist der kigger i bakspejlet mod punkteret bybus og mudret skovsti" />
                                ${f?"":o.map(r=>`
                                    <button type="button" class="ss-hotspot warm ${r.id===u?"selected":""}"
                                        style="left:${r.x}%; top:${r.y}%;" data-hotspot="${r.id}">
                                        ${r.word}
                                    </button>
                                `).join("")}
                            </div>
                        </div>
                    </div>
                    <div class="ss-hotspots-strip">
                        ${k.map(r=>`
                            <button type="button" class="ss-strip-btn ${r.id===u?"selected":""}" data-hotspot="${r.id}">
                                ${r.word}
                            </button>
                        `).join("")}
                    </div>
                </div>

                <div class="ss-detail-card">
                    <div class="ss-detail-top">
                        <span class="ss-detail-badge ${l.side==="right"?"warm":""}">${l.word}</span>
                        <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
                            <button type="button" class="ss-tts-btn" id="btn-tts-hotspot">${z}Lyt</button>
                            <button type="button" class="pure-toggle-btn" id="btn-more-detail">${x?"Skjul regel":"? Hvorfor?"}</button>
                        </div>
                    </div>
                    <div class="ss-detail-sentence ${l.side==="right"?"warm":""}">
                        »${l.sentence}«
                    </div>
                    <div class="ss-insp-aha">
                        ${l.aha}
                    </div>
                    ${x?`
                        <div class="ss-congruence-grid" style="margin-top:0.75rem;">
                            <div class="ss-contrast-box naerhed">
                                <strong>Retning</strong>
                                ${l.mechDesc}
                            </div>
                            <div class="ss-contrast-box afstand">
                                <strong>Ordstilling</strong>
                                ${l.contrastDesc}
                            </div>
                        </div>
                    `:""}
                </div>
            `}else if(a==="lab"){const e=v.build(N,m);h=`
                <div class="flow-lab-card">
                    <h2 style="margin:0 0 0.35rem; font-size:1.3rem; font-weight:800;">Prøv sætningen med og uden »ikke«</h2>
                    <p style="margin:0 0 1rem; color:#FBD5D9; font-size:0.9rem;">
                        Vælg situation og bindeord - og slå <strong>»ikke«</strong> til for at se, hvor »ikke« står.
                    </p>

                    <div class="flow-chip-row">
                        ${j.map(o=>`
                            <button type="button" class="flow-chip ${o.id===$?"active":""}" data-sc="${o.id}">
                                ${o.label}
                            </button>
                        `).join("")}
                        <button type="button" class="flow-chip ${m?"active":""}" id="btn-toggle-neg">
                            ${m?"Med »ikke«: Til":"Med »ikke«: Fra"}
                        </button>
                    </div>

                    <div class="flow-chip-row">
                        ${D.map(o=>`
                            <button type="button" class="flow-hinge-btn ${o.id===S?"active":""}" data-hinge="${o.id}">
                                ${o.label}
                            </button>
                        `).join("")}
                    </div>

                    <div class="flow-result-box">
                        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;">
                            <span class="ss-detail-badge ${v.id==="fordi"||v.id==="for"?"warm":""}">${v.ruleBadge}</span>
                            <button type="button" class="ss-tts-btn" id="btn-tts-lab" data-say="${e.replace(/"/g,"&quot;")}">${z}Lyt</button>
                        </div>
                        <div class="flow-sentence">»${e}«</div>
                        <p style="margin:0;color:#FFE4E6;font-size:0.92rem;line-height:1.5;">${v.explain}</p>
                    </div>
                </div>
            `}else if(b>=p.length)h=`
                    <div class="ss-quiz-card" style="text-align:center;">
                        <h2 style="margin:0 0 0.6rem;font-size:1.5rem;font-weight:800;">Flot klaret!</h2>
                        <p style="font-size:1.1rem;color:#FFE4E6;margin:0 0 1.2rem;">
                            Du fik <strong>${w} ud af ${p.length}</strong> rigtige.
                        </p>
                        <button type="button" class="ss-quiz-next-btn" id="btn-quiz-restart">Prøv igen</button>
                    </div>
                `;else{const e=p[b],o=e.sentenceSuffix?`${e.sentencePrefix?e.sentencePrefix+" ":""}${e.correct} ${e.sentenceSuffix}`.trim():`${e.sentencePrefix} ${e.correct}`.trim();h=`
                    <div class="ss-quiz-card">
                        <div class="ss-quiz-progress">
                            <span>${b+1} / ${p.length}</span>
                            <span>✓ ${w}</span>
                        </div>
                        <p class="ss-quiz-prompt">${e.prompt}</p>
                        <div class="ss-quiz-target">
                            ${e.sentencePrefix} <span style="color:#7dd3fc;">[ ${d?c:"_____"} ]</span> ${e.sentenceSuffix}
                        </div>
                        <div class="ss-quiz-options">
                            ${e.options.map(r=>{let B="ss-quiz-opt-btn";return d&&(r===e.correct?B+=" correct":r===c&&(B+=" wrong")),`<button type="button" class="${B}" data-opt="${r}" ${d?"disabled":""}>${r}</button>`}).join("")}
                        </div>
                        ${d?`
                            <div class="ss-quiz-feedback">
                                <strong>${c===e.correct?"✓ Rigtigt!":"Ikke helt:"}</strong>
                                ${e.explanation}
                                <div style="margin-top:0.75rem;display:flex;gap:0.6rem;flex-wrap:wrap;align-items:center;">
                                    <button type="button" class="ss-tts-btn" id="btn-tts-quiz" data-say="${o.replace(/"/g,"&quot;")}">${z}Lyt</button>
                                    <button type="button" class="ss-quiz-next-btn" style="margin-top:0;" id="btn-quiz-next">
                                        ${b+1===p.length?"Se resultat →":"Næste →"}
                                    </button>
                                </div>
                            </div>
                        `:""}
                    </div>
                `}s.innerHTML=`
            <div class="ss-top-bar">
                <button type="button" class="ss-back-btn" id="btn-back-fremdrift">${y}</button>
                <span class="ss-station-badge">5.2 · Derfor eller fordi?</span>
            </div>

            <div class="ss-hero">
                <h1>Derfor eller fordi?</h1>
                <p>Grunden først (<em>derfor / så</em>) eller grunden bagefter (<em>fordi / for</em>).</p>
            </div>

            <div class="ss-tabs-nav">
                <button type="button" class="ss-tab-btn ${a==="lab"?"active":""}" data-tab="lab">1. Byg &amp; test »ikke«</button>
                <button type="button" class="ss-tab-btn ${a==="quiz"?"active":""}" data-tab="quiz">2. Øv selv</button>
                <button type="button" class="ss-tab-btn ${a==="vrimmel"?"active":""}" data-tab="vrimmel">3. Billeder</button>
            </div>

            ${h}
        `,s.querySelector("#btn-back-fremdrift").onclick=()=>t(A),s.querySelectorAll(".ss-tab-btn").forEach(e=>{e.onclick=()=>{a=e.dataset.tab,i()}});const T=s.querySelector("#btn-pure-mode");T&&(T.onclick=()=>{f=!f,i()});const R=s.querySelector("#btn-more-detail");R&&(R.onclick=()=>{x=!x,i()}),s.querySelectorAll("[data-hotspot]").forEach(e=>{e.onclick=()=>{u=e.dataset.hotspot,i()}});const V=s.querySelector("#btn-tts-hotspot");V&&(V.onclick=()=>H(l.sentence)),s.querySelectorAll("[data-sc]").forEach(e=>{e.onclick=()=>{$=e.dataset.sc,i()}}),s.querySelectorAll("[data-hinge]").forEach(e=>{e.onclick=()=>{S=e.dataset.hinge,i()}});const _=s.querySelector("#btn-toggle-neg");_&&(_.onclick=()=>{m=!m,i()});const E=s.querySelector("#btn-tts-lab");E&&(E.onclick=()=>H(E.dataset.say)),s.querySelectorAll("[data-opt]").forEach(e=>{e.onclick=()=>{d||(c=e.dataset.opt,d=!0,c===p[b].correct&&(w+=1),i())}});const q=s.querySelector("#btn-tts-quiz");q&&(q.onclick=()=>H(q.dataset.say));const M=s.querySelector("#btn-quiz-next");M&&(M.onclick=()=>{b+=1,d=!1,c=null,i()});const I=s.querySelector("#btn-quiz-restart");I&&(I.onclick=()=>{b=0,w=0,d=!1,c=null,i()})}i()}export{J as renderSansningFremdriftView};
